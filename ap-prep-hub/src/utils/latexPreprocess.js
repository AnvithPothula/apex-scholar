/**
 * LaTeX preprocessing pipeline for AI-emitted markdown.
 *
 * Each stage targets one observed failure mode. The transformations are
 * conservative — they only act on patterns the AI is known to produce
 * incorrectly. If a transformation could be ambiguous (e.g. is `$` a math
 * delimiter or a currency sign?), the surrounding context disambiguates.
 *
 * Order matters:
 *   1. restoreEatenLatexEscapes — TAB+"imes" → \times etc. (JSON.parse damage)
 *      stripControlChars      — remove invisible bytes that hide commands
 *   2. unfenceMathBlocks      — unwrap ```latex / ```math fences
 *   3. normalizeDelimiters    — convert \(...\) and \[...\] to $...$ / $$...$$
 *   4. BARE_LATEX_RE wrap     — wrap bare commands like \theta
 *   5. BRACE_CMD_RE wrap      — wrap \frac{a}{b} etc., strip inner $
 *   6. balanceDollars         — close unbalanced trailing $
 *
 * Imported by MarkdownRenderer.jsx (the React renderer) and tested
 * independently. Keeping it pure-JS keeps Jest happy without needing
 * a transformIgnorePatterns override for react-markdown's ESM build.
 */

import { plainMathToTex } from './plainMath';
import { layOutCode, unescapeLineBreaks } from './codeLayout';

// Common bare LaTeX commands that appear outside $...$ delimiters.
// We wrap them so remark-math / KaTeX can render properly.
//
// Lookbehinds:
//   (?<!\$)  — not already wrapped (avoid double-wrap)
//   (?<!\{)  — not inside a brace argument like \frac{\pi}{2} or
//              \sum_{n=0}^{\infty}; wrapping there would create nested
//              $...$ that KaTeX rejects.
const BARE_LATEX_RE = /(?<!\$)(?<!\{)\\(leftrightharpoons|rightleftharpoons|rightarrow|leftarrow|Rightarrow|Leftarrow|Leftrightarrow|leftrightarrow|uparrow|downarrow|int|iint|iiint|oint|sum|prod|lim|infty|partial|nabla|forall|exists|approx|neq|leq|geq|pm|mp|times|div|cdot|circ|bullet|alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Delta|Gamma|Theta|Lambda|Pi|Sigma|Phi|Psi|Omega)(?![a-zA-Z])(?:[_^](?:\{[^{}]*\}|[a-zA-Z0-9]))*(?!\$)/g;

// LaTeX commands that take some kind of argument:
//   - Brace arguments: \frac{}{}, \mathbf{}, \sqrt{}
//   - Subscript/superscript: \sum_{...}, \int_a^b, \lim_{x \to 0}
//   - Parenthesized arg: \sin(x), \cos(\theta), \log(x)
// All of these need to be wrapped in $...$ if they appear bare in prose.
const BRACE_COMMANDS = [
  // True brace commands (require {})
  'frac','sqrt','overline','underline','hat','bar','vec','dot','ddot','tilde',
  'mathbb','mathcal','mathrm','mathbf','mathit','text','textbf','textit','boldsymbol',
  'left','right','begin','end','binom','underbrace','overbrace',
  // Operators with sub/super arguments — usually followed by _ or ^
  'sum','prod','int','iint','iiint','oint','lim','sup','inf','max','min',
  // Trig & log functions — usually followed by ( or a single arg
  'sin','cos','tan','cot','sec','csc','arcsin','arccos','arctan',
  'sinh','cosh','tanh','log','ln','exp',
];
// Lookahead allows `{`, `(`, `\`, `_`, or `^` — captures \sum_{...}, \cos(x),
// \frac{a}{b}, and \int_a^b uniformly.
const BRACE_CMD_RE = new RegExp(`\\\\(${BRACE_COMMANDS.join('|')})(?=[{(\\\\_^])`, 'g');

/**
 * Find the end of a LaTeX expression starting at `pos` in `text`.
 *
 * Walks balanced braces, parens, sub/super scripts, and chained commands.
 * After a fully balanced group closes, only keeps going if the immediate
 * next character is itself a LaTeX continuation (`{`, `(`, `^`, `_`, `\`).
 * The previous version was too greedy — after `\frac{1}{2}` it would slurp
 * the following English (" please.") into the wrapped expression because
 * letters/spaces match the continuation character class.
 */
function findLatexExprEnd(text, pos) {
  let i = pos;
  // Track whether we've consumed at least one balanced group — once we
  // have, we require an explicit LaTeX continuation to keep extending.
  let justClosedGroup = false;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '{') {
      let depth = 1;
      i++;
      while (i < text.length && depth > 0) {
        if (text[i] === '{') depth++;
        else if (text[i] === '}') depth--;
        if (text[i] === '\\') i++; // skip escaped chars
        i++;
      }
      justClosedGroup = true;
    } else if (ch === '(') {
      let depth = 1;
      i++;
      while (i < text.length && depth > 0) {
        if (text[i] === '(') depth++;
        else if (text[i] === ')') depth--;
        if (text[i] === '\\') i++;
        i++;
      }
      justClosedGroup = true;
    } else if (ch === '^' || ch === '_') {
      i++;
      if (i < text.length && text[i] === '{') continue;
      if (i < text.length) i++;
      justClosedGroup = false;
    } else if (ch === '\\') {
      const remaining = text.slice(i);
      const cmdMatch = remaining.match(/^\\([a-zA-Z]+)/);
      if (cmdMatch) {
        i += cmdMatch[0].length;
        justClosedGroup = false;
        continue;
      }
      break;
    } else if (justClosedGroup) {
      // We just finished a balanced group — only keep extending if the
      // next char is itself a LaTeX continuation. This stops us from
      // eating trailing English prose.
      if (ch === '^' || ch === '_' || ch === '{' || ch === '(' || ch === '\\') {
        justClosedGroup = false;
        continue;
      }
      // Bridge a single span of whitespace if it leads into another
      // LaTeX command. Handles `\sum_{...}^{...} \frac{...}{...}` —
      // the AI usually intends both as one math expression.
      if (/\s/.test(ch)) {
        const rest = text.slice(i);
        const bridgeMatch = rest.match(/^\s+\\[a-zA-Z]/);
        if (bridgeMatch) {
          i += bridgeMatch[0].length - 2; // land on the `\` of the next cmd
          justClosedGroup = false;
          continue;
        }
      }
      break;
    } else if (/[a-zA-Z0-9+\-=,.\s]/.test(ch)) {
      if (/[.!?]/.test(ch) && i + 1 < text.length && /\s[A-Z]/.test(text.slice(i + 1, i + 3))) break;
      i++;
    } else {
      break;
    }
  }
  return i;
}

/**
 * Strip stray `$` characters that appear *inside* a LaTeX expression we're
 * about to wrap. The AI sometimes emits `\sum_{n=0}^{$\infty$}` — `\infty`
 * is already a LaTeX command and shouldn't have its own delimiters. Without
 * this cleanup, KaTeX throws "Can't use function '$' in math mode".
 */
function stripInnerDollars(expr) {
  return expr.replace(/\$+/g, '');
}

/**
 * Normalize alternate math delimiters to the dollar form remark-math expects.
 * AI models trained on traditional LaTeX often emit \(...\) for inline and
 * \[...\] for display. The system prompt forbids these, but defense in depth.
 */
function normalizeDelimiters(text) {
  return text
    .replace(/\\\[\s*([\s\S]+?)\s*\\\]/g, (_match, body) => `$$${body}$$`)
    .replace(/\\\(\s*([\s\S]+?)\s*\\\)/g, (_match, body) => `$${body}$`);
}

/**
 * Some models wrap math in fenced code blocks (```latex, ```math, ```tex).
 * Markdown renders those as code, defeating the math renderer. Unwrap them
 * into $$...$$ so KaTeX sees the math. Preserves all other code fences.
 */
function unfenceMathBlocks(text) {
  return text.replace(
    /```(?:latex|math|tex)\s*\n([\s\S]*?)\n```/gi,
    (_match, body) => `\n$$${body.trim()}$$\n`
  );
}

/**
 * The AI sometimes pre-wraps an expression in $$...$$ AND nests individual
 * symbols in their own $\command$ inside it, e.g.
 *   $$\sum_{n=0}^{$\infty$} \frac{x^n}{n!}$$
 * KaTeX rejects the inner $ with "Can't use function '$' in math mode".
 * Strip every $ inside a $$...$$ block. Same treatment for $...$ blocks
 * that already exist — if there's a nested $...$ inside, it's the AI's
 * mistake; remove the inner markers and keep the content.
 */
function stripNestedDollarsInExistingBlocks(text) {
  // Process $$...$$ first (greedy on outer markers, lazy on body so we
  // don't span across multiple display blocks).
  let out = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, body) => {
    return '$$' + body.replace(/\$+/g, '') + '$$';
  });
  // Then defensive: $\command$ patterns appearing inside a brace argument
  // are almost certainly the AI nesting an inline-math wrap inside a larger
  // expression (e.g. ^{$\infty$}). Drop the inner $ markers using a function
  // replacement so the `$` characters in the replacement string aren't
  // misinterpreted as backreferences.
  out = out.replace(
    /\{(\s*)\$(\\[a-zA-Z]+)\$(\s*)\}/g,
    (_match, lead, cmd, tail) => '{' + lead + cmd + tail + '}'
  );
  // Single-dollar nested case: AI wraps a whole line in $...$ AND wraps a
  // command inside it independently, producing 4-dollar lines like
  //   $e^x $\approx$ 1 + x + \frac{x^2}{2}...$
  // KaTeX rejects the inner $ with "Can't use function '$' in math mode".
  // Detect the pattern `$A$\cmd$B$` (where A and B are math-looking content)
  // and merge into a single block `$A \cmd B$`. Iterate because the AI may
  // have nested multiple commands; each pass collapses one level.
  let prev;
  let safety = 8;
  do {
    prev = out;
    // Pair dollars left to right, then merge only where the command sits
    // directly between two real pairs. A bare regex also matches starting at
    // a closing $ and swallows prose: "$A$ at angle $\theta$ above the $x$".
    const spans = [...out.matchAll(/\$[^$\n]+?\$/g)];
    for (let i = 0; i + 1 < spans.length; i++) {
      const [a, b] = [spans[i], spans[i + 1]];
      const gap = out.slice(a.index + a[0].length, b.index);
      if (/^\\[a-zA-Z]+$/.test(gap)) {
        out = out.slice(0, a.index) + a[0].slice(0, -1) + gap + b[0].slice(1) + out.slice(b.index + b[0].length);
        break;
      }
    }
    safety--;
  } while (out !== prev && safety > 0);
  return out;
}

/**
 * Tests saved before jsonParser's protectLatexEscapes fix hold LaTeX whose
 * backslash JSON.parse ate: TAB + "imes" for \times, BACKSPACE + "eta" for
 * \beta, FORMFEED + "rac" for \frac, CR + "ho" for \rho. Put the backslash
 * back. TAB and CR need an exact command tail so real whitespace survives;
 * backspace and form feed never mean anything in prose. Must run before
 * protectDollarSigns (see the call) and stripControlChars, which deletes \b
 * and \f outright.
 * ponytail: no newline case — LF + "eq" for \neq can't be told from a real
 * line break; add an inside-$...$ check if those turn up in saved data.
 */
function restoreEatenLatexEscapes(text) {
  return text
    .replace(/\t(?=(?:ext(?:bf|it|rm|sf|tt|dollar)?|heta|imes|riangle|herefore|frac|anh?|au|ilde|op|o)(?![a-zA-Z]))/g, '\\t')
    .replace(/\r(?=(?:ight(?:arrow)?|angle|ho|floor|ceil)(?![a-zA-Z]))/g, '\\r')
    .replace(/[\b](?=[a-zA-Z])/g, '\\b')
    .replace(/\f(?=[a-zA-Z])/g, '\\f');
}

/**
 * Strip C0 control bytes that occasionally appear in AI output. The worst
 * offender is \f (form-feed, 0x0C) which comes from tokenizer mishaps where
 * \frac becomes \f rac. Keep \t (0x09) and \n (0x0A) — those are legitimate.
 */
function stripControlChars(text) {
  // eslint-disable-next-line no-control-regex
  return text.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F]/g, '');
}

/**
 * Auto-close an unbalanced single $ at the end of a paragraph. AI sometimes
 * truncates mid-expression. Better to render a half-baked formula than to
 * swallow everything after the unmatched $.
 */
function balanceDollars(text) {
  return text.split('\n\n').map(paragraph => {
    const stripped = paragraph.replace(/\$\$[\s\S]*?\$\$/g, '');
    const singleDollars = (stripped.match(/(?<!\\)\$(?!\$)/g) || []).length;
    if (singleDollars % 2 === 1) {
      // The one left over is money when an amount and then a sentence follow it:
      // "($50 + 0.12 * 2000 = \$290 thousand), not the residual."
      const at = [...paragraph.matchAll(/\$\$[\s\S]*?\$\$|(?<!\\)\$/g)].filter((m) => m[0] === '$').pop().index;
      const rest = paragraph.slice(at + 1);
      if (/^\d[\d,.]*(?=[\s),;:]|$)/.test(rest) && !rest.includes('\\') && (rest.match(/[a-z]{3,}/g) || []).length > 1) {
        return paragraph.slice(0, at) + LITERAL_DOLLAR + rest;
      }
      return paragraph.replace(/\s*$/, '$');
    }
    return paragraph;
  }).join('\n\n');
}

/**
 * Pre-process content to fix common LaTeX rendering issues.
 * Exported for use by MarkdownRenderer and LaTeXRenderer.
 */
/**
 * Re-split a markdown table that arrived on a single line.
 *
 * The AI sometimes emits a whole table without newlines:
 *   | Score | Composite % | | :--- | :--- | | 5 | 70-100% | | 4 | 57-69% |
 * react-markdown needs one row per line, so that renders as raw pipe soup —
 * students saw literal "| :--- |" in a tutor answer.
 *
 * Only lines that contain a separator cell (---) AND other content are touched,
 * so a correctly formatted multi-line table is left completely alone. Inside
 * such a line, `| |` is always a row boundary, never an empty cell.
 */
export function repairInlineTables(text) {
  if (typeof text !== 'string' || text.indexOf('|') === -1) return text;
  return text.split('\n').map((line) => {
    const t = line.trim();
    if (!t.startsWith('|')) return line;
    // A separator cell somewhere other than the very start means the header row
    // and the separator row got joined together.
    if (!/\|\s*:?-{3,}:?\s*\|/.test(t)) return line;
    const cells = t.split(/\|\s*\|/);
    if (cells.length < 2) return line;
    return cells
      .map((seg, i) => {
        let row = seg.trim();
        if (!row.startsWith('|')) row = '| ' + row;
        if (!row.endsWith('|')) row = row + ' |';
        return row;
      })
      .join('\n');
  }).join('\n');
}

// Money. The AI writes "$\$50$", and every $-pairing regex below (and both
// renderers) took the \$ as a delimiter, so prose between two amounts became
// garbled math. Pair delimiters escape-aware once, here: a math span that is
// only an amount becomes plain text, any other \$ inside math becomes
// \text{\textdollar}, and literal dollars are parked on a placeholder until the end,
// where they come back as \$ (remark-math reads that as a literal $, and
// LaTeXRenderer skips it).
const LITERAL_DOLLAR = '\uE000';
const ESCAPE_AWARE_MATH = /\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\n\\])*\$/g;
// Bare currency in prose ("$100 is the fixed cost"): a $ right before an amount
// that is followed by a word or punctuation, never by more maths or a closing $.
// A LaTeX command before the closing $ means it is maths after all: "$0, \lambda, 2\lambda$".
const BARE_CURRENCY = /(?<![\\$\w])\$(?![^$\n]*\\[a-zA-Z]+[^$\n]*\$)(?=\d[\d,]*(?:\.\d+)?(?![\d$])(?:\s+(?:[a-z]{2,}|[A-Z][a-z])|[.,;:!?)](?![\d$])|\s*$))/gm;
function protectDollarSigns(input) {
  const text = input.replace(BARE_CURRENCY, '\\$');
  if (text.indexOf('\\$') === -1) return text;
  let out = '';
  let last = 0;
  for (const m of text.matchAll(ESCAPE_AWARE_MATH)) {
    out += text.slice(last, m.index).replace(/\\\$/g, LITERAL_DOLLAR);
    const money = m[0].match(/^\$\s*\\\$\s*([\d.,]+(?:\s*(?:\\text\{\s*)?(?:thousand|million|billion|trillion)\}?)?)\s*\$$/);
    out += money
      ? LITERAL_DOLLAR + money[1].replace(/\\text\{\s*([a-z]+)\}/, ' $1').replace(/\s+/g, ' ')
      : m[0].replace(/\\\$/g, '\\text{\\textdollar}');
    last = m.index + m[0].length;
  }
  return out + text.slice(last).replace(/\\\$/g, LITERAL_DOLLAR);
}

/**
 * A line that is nothing but LaTeX, with no dollar signs at all
 * ("\oint \vec{B} \cdot d\vec{s} = \mu_0 I"): one formula, not a sentence with
 * commands in it. Wrapping it command by command broke it into pieces.
 */
function wrapWholeLatex(text) {
  if (/[$|\n]|\x60|\\begin/.test(text) || !/\\[a-zA-Z]{2,}/.test(text)) return text;
  const words = text.replace(/\\(?:text|mathrm|textbf|mathbf)\{[^{}]*\}/g, ' ').replace(/\\[a-zA-Z]+/g, ' ');
  return /[a-zA-Z]{3,}|[.?!:](?:\s|$)|\b(?:is|of|to|in|or|at|by|if|so|we)\b/.test(words) ? text : '$' + text.trim() + '$';
}

/**
 * A line whose last $ opens maths and never closes it ("the derivative
 * $\frac{d}{dx}\left[\int_0^{x^2} \cos(t^2) dt\right]?"). Close it where the
 * formula ends: at the first prose word or sentence end outside braces. Left
 * open, each command in it was wrapped on its own and the pieces came out red.
 */
const PROSE_AHEAD = /^(?:\s+(?:[a-zA-Z]{3,}|is|of|to|in|or|at|by|if|so|we|as|on|an|be|it)(?![a-zA-Z({])|[.?!,;:]*\s*$|[.?!;:]\s)/;
function closeOpenMath(text) {
  return text.split('\n').map((line) => {
    if (line.trimStart().startsWith('|')) return line;
    const singles = [...line.matchAll(/\$\$.*?\$\$|(?<![\\$])\$(?!\$)/g)].filter((m) => m[0] === '$');
    if (singles.length % 2 === 0) return line;
    const start = singles[singles.length - 1].index + 1;
    if (!/^[^$]*\\[a-zA-Z]{2,}/.test(line.slice(start))) return line;
    let depth = 0;
    let end = start;
    for (; end < line.length; end++) {
      if (line[end] === '{') depth++;
      else if (line[end] === '}') depth--;
      else if (depth <= 0 && PROSE_AHEAD.test(line.slice(end))) break;
    }
    return line.slice(0, end) + '$' + line.slice(end);
  }).join('\n');
}

/** A fenced program; ```apex-* widgets and ```math still need the repairs below. */
export const PROGRAM = /```(?:java|python|py|js|javascript|c|cpp|pseudocode|text)[ \t]*\n[\s\S]*?(?:```|$)/g;

export function preprocessContent(content) {
  // Always return a string — downstream renderers assume that.
  if (typeof content !== 'string') return '';
  if (content === '') return '';

  // Programs step out of the way first: $, *, _ and x^2 mean something else in code.
  const programs = [];
  const text = layOutCode(unescapeLineBreaks(content))
    .replace(PROGRAM, (block) => `\uE010${programs.push(block) - 1}\uE011`);
  const withPrograms = (s) => (programs.length ? s.replace(/\uE010(\d+)\uE011/g, (_m, i) => programs[i]) : s);

  // Restore first: protectDollarSigns reads "$50 <TAB>imes" as money followed by
  // the word "imes" and would turn the opening $ into a literal dollar.
  // \textdollar is text-mode only in KaTeX (red error inside $...$); as \$ it
  // takes the money path below.
  let processed = protectDollarSigns(restoreEatenLatexEscapes(repairInlineTables(text)).replace(/\\textdollar(?![a-zA-Z])\s*/g, '\\$'));

  // 0. Strip control chars + normalize alternate delimiters BEFORE wrapping.
  // We deliberately do NOT strip nested $ here — doing it before the wrap
  // step lets BARE_LATEX_RE re-wrap the freshly-unwrapped command back into
  // $cmd$, undoing the strip. We do the nested-dollar cleanup at the end.
  processed = stripControlChars(processed);
  processed = unfenceMathBlocks(processed);
  processed = normalizeDelimiters(processed);
  processed = wrapWholeLatex(closeOpenMath(processed));

  // 0b. A bare degree mark in prose ("85^{\circ}C") has no command step 1 or 2
  // can wrap (\circ sits inside braces), so it rendered as raw LaTeX.
  const degreeMath = [...processed.matchAll(/\$\$[\s\S]*?\$\$|\$[^$\n]*?\$/g)].map((r) => [r.index, r.index + r[0].length]);
  processed = processed.replace(/\^(?:\{\\circ\}|\\circ(?![a-zA-Z]))/g, (match, offset) =>
    (degreeMath.some(([s, e]) => offset > s && offset < e) ? match : '°'));

  // 1. Wrap bare standalone LaTeX commands in $...$, skipping any already
  // inside math: "$\tan\theta > 1$" must not become "$\tan$\theta$ > 1$".
  const mathRanges = [...processed.matchAll(/\$\$[\s\S]*?\$\$|\$[^$\n]*?\$/g)].map((r) => [r.index, r.index + r[0].length]);
  processed = processed.replace(BARE_LATEX_RE, (match, _cmd, offset) =>
    (mathRanges.some(([s, e]) => offset > s && offset < e) ? match : `$${match}$`));

  // 2. Find LaTeX expressions with brace commands outside $...$ and wrap them.
  // Build a set of positions already inside $...$ so we don't double-wrap.
  const dollarRanges = [];
  const dollarRe = /\$\$[\s\S]*?\$\$|\$[^$\n]*?\$/g;
  let dm;
  while ((dm = dollarRe.exec(processed)) !== null) {
    dollarRanges.push([dm.index, dm.index + dm[0].length]);
  }
  const isInsideDollar = (pos) => dollarRanges.some(([s, e]) => pos >= s && pos < e);

  let result = '';
  let lastEnd = 0;
  BRACE_CMD_RE.lastIndex = 0;
  let m;
  while ((m = BRACE_CMD_RE.exec(processed)) !== null) {
    if (isInsideDollar(m.index)) continue;
    const exprEnd = findLatexExprEnd(processed, m.index + m[0].length);
    const rawExpr = processed.slice(m.index, exprEnd).trim();
    const cleanedExpr = stripInnerDollars(rawExpr);
    result += processed.slice(lastEnd, m.index) + '$' + cleanedExpr + '$';
    lastEnd = exprEnd;
    BRACE_CMD_RE.lastIndex = exprEnd;
  }
  result += processed.slice(lastEnd);

  // 3. Now that wrapping is done, clean up any remaining nested $ inside
  // existing math blocks. This handles AI emissions like
  //   $e^x $\approx$ 1 + x + ...$
  // where the AI wrapped both the whole line AND an individual command,
  // leaving 4 dollars on one line that KaTeX rejects.
  result = stripNestedDollarsInExistingBlocks(result);

  // 4. Final safety net: close any unbalanced single $ at paragraph end.
  result = balanceDollars(result);

  // Maths typed as plain text: "sqrt(x^2 + 1)", "integral from 0 to pi of ..."
  result = plainMathToTex(result);

  // 5. A line that is only $$...$$ is meant as a displayed equation, but
  // remark-math treats one-line $$x$$ as inline maths (small fractions, no
  // centering). Split it onto fence lines so it renders as display maths.
  return withPrograms(result
    .replace(/^([ \t]*)\$\$([^$\n]+)\$\$[ \t]*$/gm, (_m, ind, body) => `${ind}$$\n${ind}${body.trim()}\n${ind}$$`)
    .split(LITERAL_DOLLAR).join('\\$'));
}

// \text{CO}_2, \text{H}_2\text{O}, \text{NADP}^+: a run of \text{} atoms with subscripts/superscripts.
const TEXT_ATOM = /(?:\\text\{[^{}$]*\}(?:\s*[_^](?:\{[^{}$]*\}|[A-Za-z0-9+-]))*)+/g;
const SYMBOLS = {
  rightarrow: '→', leftarrow: '←', leftrightarrow: '↔', rightleftharpoons: '⇌', to: '→',
  times: '×', cdot: '·', pm: '±', approx: '≈', Delta: 'Δ', ge: '≥', le: '≤', geq: '≥', leq: '≤',
};

/**
 * Repair the inline math in one short string (an MCQ stem, choice or
 * explanation) when the model got its $ delimiters wrong. Seen in Nov 2026:
 * "$\text{CO}_2$$ concentration", "how $\text{C}_4$$ and \text{CAM}$ plants
 * ...?$", "$\text{Glucose}$ is reduced to $\text{starch}". KaTeX then showed
 * raw LaTeX in red or swallowed the sentence into maths.
 *
 * Well-formed strings come back untouched. A broken one (odd $ count, a $$
 * mid-sentence, or a LaTeX command outside maths) loses every $; then each
 * \text{} run with a subscript or superscript is wrapped in $...$ again, plain
 * \text{ATP} becomes ATP, and arrows and operators become Unicode.
 * ponytail: rebuilds chemistry-style LaTeX only; a broken \frac stays raw.
 */
export function repairInlineMath(input) {
  if (typeof input !== 'string' || !input.includes('$')) return input;
  const s = closeOpenMath(input);
  const t = s.trim();
  const n = (s.match(/\$/g) || []).length;
  if (n === 4 && t.startsWith('$$') && t.endsWith('$$')) return s; // one display block
  const outside = s.split('$').filter((_, i) => i % 2 === 0).join(' ');
  if (n % 2 === 0 && !s.includes('$$') && !/\\[a-zA-Z]/.test(outside)) {
    // $\text{ATP}$ is just a word set in the maths font; show it as text.
    return s.replace(/\$\\text\{([^{}$\\]*)\}\$/g, '$1');
  }
  return s
    .replace(/\$/g, '')
    .replace(TEXT_ATOM, (m) => (/[_^]/.test(m) ? `$${m}$` : m.replace(/\\text\{([^{}]*)\}/g, '$1')))
    .replace(/\\([a-zA-Z]+)/g, (m, name) => SYMBOLS[name] || m);
}
