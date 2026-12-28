/**
 * Plain-text maths to LaTeX, for display only.
 *
 * About 1,200 banked questions (and some tutor replies) write maths the way
 * you would type it: "integral from 0 to pi of sqrt(1 + cos^2(x)) dx",
 * "(x^2 - 4) / (x - 2)", "log_4(8)". Students saw exactly that. This finds
 * each run of real maths in a sentence, parses it, and returns it as $...$.
 *
 * It only ever rewrites what it can parse. Words end a run, a run needs a
 * clear sign of maths (a power, a root, a subscript, a trig or log function,
 * pi...), and anything ambiguous ("e^2x", "1/2x") keeps the author's own
 * order or is left alone, so a wrong reading is never shown as typeset fact.
 */

/* eslint-disable no-loop-func -- every closure made in a loop here runs at once */
const GREEK = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'eta', 'theta', 'kappa', 'lambda', 'mu', 'nu', 'pi', 'rho', 'sigma', 'tau', 'phi', 'chi', 'psi', 'omega', 'Delta', 'Gamma', 'Theta', 'Lambda', 'Sigma', 'Phi', 'Omega'];
const GREEK_CHARS = { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', θ: 'theta', λ: 'lambda', μ: 'mu', π: 'pi', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'phi', χ: 'chi', ω: 'omega', Δ: 'Delta', Σ: 'Sigma', Ω: 'Omega' };
// The names that mean maths even on their own; "alpha particle" and "sigma bond" don't.
const LONE_GREEK = new Set(['pi', 'theta']);
const FUNCS = new Set(['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh', 'ln', 'log']);
const BIG = { lim: '\\lim', int: '\\int', integral: '\\int', sum: '\\sum' };
// Short words that are English or units, never a product of variables.
const WORDS = new Set('a an as at am and any all are be but by can cm did do does for from ft get had has he her him his hr how i if in is it its kg km let lb may me min mm mol my net new no nor not now of off old on one or our out per rad see set she so sum the to too try two up us use via was way we who why yes yet you'.split(' '));
const REL = { '=': '=', '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge', '!=': '\\ne', '->': '\\to', '=>': '\\Rightarrow', '≤': '\\le', '≥': '\\ge', '≠': '\\ne', '≈': '\\approx', '→': '\\to' };

// [NO2], [H+]: a concentration.
const CHEM = /\s*\[((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+(?:\^?\d?[+-])?)\]/y;
const chemTex = (f) => `\\mathrm{${f.replace(/\^?(\d?[+-])$/, '^{$1}').replace(/([A-Za-z)])(\d+)/g, '$1_{$2}')}}`;
const TOKEN = /\s*(?:(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+)|((?<![^\P{L}α-ωΑ-Ω])[A-Za-z]+(?![^\P{L}α-ωΑ-Ω])|[αβγδεθλμπρστφχωΔΣΩ])((?:'(?!s\b)){0,3})|(->|=>|<=(?!>)|>=|!=|[-+*/^_()[\]{}|,=<>±≤≥≠≈→−×·°!√]))/uy;

// 'f'(x) = 3x^2 - 6x': the last mark closes the quotation, it isn't a prime.
const QUOTED = /(?<![^\s([])'(?=\S).*?\S'(?=[\s.,;:!?)\]]|$)/g;

function tokenize(text) {
  const out = [];
  const closers = new Set([...text.matchAll(QUOTED)].map((q) => q.index + q[0].length - 1));
  let i = 0;
  while (i < text.length) {
    CHEM.lastIndex = i;
    const c = CHEM.exec(text);
    if (c && c[1].length > 1) {
      const end = CHEM.lastIndex;
      const at = end - c[1].length - 2;
      out.push({ t: 'chem', v: c[1], prime: '', at, end, sp: at > i });
      i = end;
      continue;
    }
    TOKEN.lastIndex = i;
    const m = TOKEN.exec(text);
    if (!m) { // not maths: a break, one character long
      const at = i + (/^\s*/.exec(text.slice(i))[0].length || 0);
      out.push({ t: 'stop', v: '', at, end: Math.min(text.length, at + 1), sp: at > i });
      i = Math.max(at + 1, i + 1);
      continue;
    }
    const v = m[1] || m[2] || m[4];
    let end = TOKEN.lastIndex;
    if (m[3] && closers.has(end - 1)) { m[3] = m[3].slice(0, -1); end -= 1; }
    const at = end - v.length - (m[3] || '').length;
    // 6xsin(x), Iomega: a variable glued to a name
    const glued = m[2] && /^([bce-zA-Z])(sin|cos|tan|sec|ln|sqrt|theta|omega|pi)$/.exec(v);
    if (glued) {
      out.push({ t: 'word', v: glued[1], prime: '', at, end: at + 1, sp: at > i }, { t: 'word', v: glued[2], prime: m[3], at: at + 1, end, sp: false });
      i = end;
      continue;
    }
    out.push({ t: m[1] ? 'num' : m[2] ? 'word' : 'op', v: GREEK_CHARS[v] || v, prime: m[3] || '', at, end, sp: at > i, uni: !!GREEK_CHARS[v] });
    i = end;
  }
  out.push({ t: 'stop', v: '', at: text.length, end: text.length, sp: true });
  return out;
}

class Bail extends Error {}

function parser(tokens, start) {
  let p = start;
  let strong = false; // seen a clear sign of maths
  let limits = false; // "integral from a to b": here a is a variable
  const tk = (k = 0) => tokens[Math.min(p + k, tokens.length - 1)];
  const op = (v, k = 0) => tk(k).t === 'op' && tk(k).v === v;
  const attempt = (fn) => { const [p0, s0] = [p, strong]; const r = fn(); if (r === null) { p = p0; strong = s0; } return r; };
  const CLOSE = { '(': ')', '[': ']', '{': '}' };

  // ( expr, expr ) -> { inner, tex }
  const group = () => attempt(() => {
    const open = tk().v;
    if (tk().t !== 'op' || !CLOSE[open]) return null;
    p += 1;
    const parts = [];
    for (;;) {
      const e = relation();
      if (e === null) return null;
      parts.push(e);
      if (!op(',')) break;
      p += 1;
    }
    if (!op(CLOSE[open])) return null;
    p += 1;
    const inner = parts.join(', ');
    const tall = /\\frac|\\int|\\sum|\\sqrt/.test(inner);
    const [l, r] = open === '{' ? ['\\{', '\\}'] : [open, CLOSE[open]];
    return { inner, tex: tall ? `\\left${l}${inner}\\right${r}` : `${l}${inner}${r}` };
  });

  const letterish = (t) => t.t === 'word' && (t.v.length === 1 || GREEK.includes(t.v));
  const name = (v) => (GREEK.includes(v) ? `\\${v}` : v);

  // What follows ^ or _ : a number, a name, or a group whose brackets go away.
  const script = (sup) => attempt(() => {
    if (tk().sp) return null;
    const minus = sup && (op('-') || op('−')) ? '-' : '';
    if (minus) p += 1;
    // x -> 0^+ : a side, or a charge
    if (sup && (minus || op('+')) && !(tk(minus ? 0 : 1).t !== 'op' && !tk(minus ? 0 : 1).sp && tk(minus ? 0 : 1).t !== 'stop') && !op('(')) {
      if (minus) return '-';
      p += 1;
      return '+';
    }
    const g = !minus && group();
    // A slash reads better than a small stacked fraction up there.
    if (g) return g.inner.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, b) => `${/[+-]/.test(a) ? `(${a})` : a}/${/[+-]|\w\w/.test(b) && !/^\d+$/.test(b) ? `(${b})` : b}`);
    const t = tk();
    if (!sup && /^[a-z][A-Z]$/.test(t.v)) { // M_aV_a
      tokens.splice(p, 1, { ...t, v: t.v[0], prime: '', end: t.at + 1 }, { ...t, v: t.v[1], at: t.at + 1, sp: false });
      return script(false);
    }
    if (t.t === 'num') { p += 1; return minus + t.v; }
    if (t.t !== 'word') return null;
    if (sup && !minus && FUNCS.has(t.v)) { const a = atom(); return a && a.tex; } // b^log_b(x)
    p += 1;
    if (t.v === 'infinity') return `${minus}\\infty`;
    if (letterish(t)) return minus + name(t.v) + t.prime;
    if (sup) return t.v.length <= 3 && !WORDS.has(t.v) ? minus + t.v : null;
    return `\\text{${t.v}}`;
  });

  const scripts = (base, canSub) => {
    let tex = base;
    if (canSub && op('_') && !tk().sp) {
      p += 1;
      if (/^(hat|bar)$/.test(tk().v)) { tex = `\\${tk().v}{${base}}`; p += 1; } else {
        const s = script(false);
        if (s === null) return null;
        tex += `_{${s}}`;
      }
      strong = true;
    }
    if (op('^') && !tk().sp) {
      p += 1;
      const loose = tk().t !== 'op';
      const s = script(true);
      if (s === null) return null;
      // "e^2x" could mean either thing: leave the whole run as typed.
      if (loose && /^(e|[\d.]+)$/.test(base) && !tk().sp && tk().t === 'word') throw new Bail();
      tex += `^{${s}}`;
      strong = true;
    }
    if (op('!') && !tk().sp && !op('=', 1)) { p += 1; tex += '!'; }
    if (op('°') && !tk().sp) { p += 1; tex += '^{\\circ}'; }
    return tex;
  };

  // One factor. Returns { tex, inner } where inner drops redundant brackets.
  const atom = () => attempt(() => {
    const t = tk();
    const prev = tokens[p - 1];
    if (t.t === 'num') {
      p += 1;
      const tex = scripts(t.v.replace(/,/g, '{,}'), false);
      return tex === null ? null : { tex, inner: tex };
    }
    if (t.t === 'op') {
      if (op('√')) {
        p += 1;
        const g = group() || atom();
        if (!g) return null;
        strong = true;
        return { tex: `\\sqrt{${g.inner}}`, inner: `\\sqrt{${g.inner}}` };
      }
      if (op('|')) {
        if (tk(1).sp) return null; // "| x |" is a table cell
        p += 1;
        const e = expr();
        if (e === null || !op('|') || tk().sp) return null;
        p += 1;
        const tex = scripts(`\\left|${e}\\right|`, false);
        return tex === null ? null : { tex, inner: tex };
      }
      const g = group();
      if (!g) return null;
      const tex = scripts(g.tex, false);
      return tex === null ? null : { tex, inner: tex === g.tex ? g.inner : tex };
    }
    const one = (tex) => (tex === null ? null : { tex, inner: tex });
    if (t.t === 'chem') { p += 1; strong = true; return one(scripts(`[${chemTex(t.v)}]`, false)); }
    if (t.t !== 'word') return null;
    if (/^(integral|sum)$/i.test(t.v) && tk(1).v === 'from') return one(spelled());

    if (t.v === 'sqrt' || t.v === 'cbrt') {
      p += 1;
      const g = !tk().sp && group();
      if (!g) return null;
      strong = true;
      return one(scripts(`\\sqrt${t.v === 'cbrt' ? '[3]' : ''}{${g.inner}}`, false));
    }
    if (FUNCS.has(t.v)) {
      p += 1;
      const f = scripts(`\\${t.v}`, t.v === 'log');
      if (f === null) return null;
      const g = !tk().sp && group();
      if (g) { strong = true; return one(scripts(f + g.tex, false)); }
      // sin x, ln 2, cos 2t
      const n = tk();
      if (n.t === 'num' || (letterish(n) && !article(p))) {
        strong = true;
        const arg = product();
        return arg && one(`${f} ${arg.tex}`);
      }
      return null;
    }
    if (BIG[t.v] && op('_', 1) && !tk(1).sp) {
      p += 1;
      const head = scripts(BIG[t.v], true);
      const body = head && expr();
      return head && one(body ? `${head} ${body}` : head);
    }
    if (t.v === 'infinity') {
      if (prev && /^[-−(,[]$/.test(prev.v)) strong = true; // (-infinity, 3)
      p += 1;
      return one('\\infty');
    }
    if (/^d([a-zA-Z]|theta)$/.test(t.v) && !WORDS.has(t.v)) { // dx, dt, dy
      p += 1;
      return one(scripts(t.v === 'dtheta' ? 'd\\theta' : t.v, false));
    }
    if (letterish(t)) {
      if (article(p)) return null;
      p += 1;
      // "pi" is waiting to be typeset; "π" already reads as π. "pi bond" is chemistry.
      if (LONE_GREEK.has(t.v) && !t.uni && !/^(bonds?|electrons?|orbitals?|systems?|day)$/i.test(tk().v)) strong = true;
      let tex = name(t.v);
      if (tk().t === 'num' && !tk().sp && /^\d$/.test(tk().v)) { tex += `_${tk().v}`; p += 1; } // p1, n2
      return one(scripts(tex + t.prime, true));
    }
    // mgh, kx, mr^2: letters multiplied together, when something mathy touches them.
    const joined = !tk(1).sp && (op('^', 1) || (op('_', 1) && !WORDS.has(t.v) && (/^(\d|[a-zA-Z]$|max|min|net|rms|avg|rot)/.test(tk(2).v) || /^[mkq]\w$/.test(t.v))));
    // e^(-at), (kt): brackets or signs tight on both sides
    const boxed = !t.sp && !tk(1).sp && prev && /^[-+*/({^]$/.test(prev.v) && /^[-+*/)}]$/.test(tk(1).v);
    if (t.v.length <= 3 && (joined || boxed || !WORDS.has(t.v.toLowerCase()))) {
      const near = (n, touching) => n && n.t === 'op' && /[-+*/^=<>()[\]]/.test(n.v[0]) && (!touching || /[-+*/=<>]/.test(n.v[0]));
      const next = tk(1);
      if (joined || boxed || (prev && prev.t === 'num' && !t.sp) || near(prev, t.sp) || near(next, next.sp)) {
        p += 1;
        return one(scripts(t.v + t.prime, joined));
      }
    }
    return null;
  });

  // "a parabola", "I think": the article, not a variable.
  function article(k) {
    const t = tokens[k];
    const n = tokens[k + 1];
    return !limits && /^[aAI]$/.test(t.v) && !t.prime && n.sp && (n.t === 'word' || n.t === 'num');
  }

  // With a space between, two things are one product only when the second can't
  // be a word: 2 cos(x), pi r^2, B e^(-t), ... dx
  function follows(sofar) {
    const t = tk();
    if (!t.sp) return !op('|');
    if (t.t !== 'word' || article(p)) return false;
    if (t.v === 'dB' && /\d$/.test(sofar)) return false; // 20 dB
    if (/^d([a-zA-Z]|theta)$/.test(t.v) && !WORDS.has(t.v)) return !op('/', 1);
    const next = tk(1);
    if (FUNCS.has(t.v) && next.sp) return letterish(next) || next.t === 'num'; // n log n
    if (FUNCS.has(t.v) || t.v === 'sqrt') return /^[(^_]$/.test(next.v);
    // 2 pi r h: a lone letter, once the product has already shown it is maths
    if (/^[b-zB-HJ-Z]$/.test(t.v) && /\\pi|\^\{|_/.test(sofar) && (next.t !== 'word' || next.v.length === 1)) return true;
    if (next.sp || next.t !== 'op') return LONE_GREEK.has(t.v);
    return /^[\^_]$/.test(next.v) && (letterish(t) || t.v.length <= 3);
  }

  // Factors written side by side: 2x, 3(x + 1), x sin(x) dx
  function product(spaced = true) {
    const first = atom();
    if (!first) return null;
    // (1/2)x^2: the brackets only kept the slash together, and a stacked fraction needs none.
    let tex = /^\\left\(\\frac\{[\w\\]+\}\{[\w\\]+\}\\right\)$/.test(first.tex) ? first.inner : first.tex;
    let count = 1;
    while (count < 40) {
      const t = tk();
      if (!follows(tex) || (t.sp && !spaced)) break;
      const a = atom();
      if (!a) break;
      tex += (t.sp ? (/^d/.test(t.v) ? '\\,' : ' ') : /[a-zA-Z]$/.test(tex) && /\\[a-zA-Z]+$/.test(tex) ? ' ' : '') + a.tex;
      count += 1;
    }
    return { tex, inner: count === 1 ? first.inner : tex, count };
  }

  function term() {
    let left = product();
    if (!left) return null;
    let { tex } = left;
    for (;;) {
      if (op('*') || op('·') || op('×')) {
        const sign = op('×') ? '\\times' : '\\cdot';
        const r = attempt(() => { p += 1; const neg = op('-') && !tk(1).sp; if (neg) p += 1; const f = product(); return f && { ...f, neg }; });
        if (!r) break;
        tex += ` ${sign} ${r.neg ? '(-' : ''}${r.tex}${r.neg ? ')' : ''}`;
        left = r.neg ? null : r;
      } else if (op('/')) {
        const isDiff = /^d([a-zA-Z]|theta)$/.test(tk(1).v) && !WORDS.has(tk(1).v);
        const r = attempt(() => {
          p += 1;
          const neg = op('-') && !tk(1).sp ? '-' : '';
          if (neg) p += 1;
          const f = isDiff ? { ...(atom() || {}), count: 1 } : product(false);
          return f && f.tex ? { ...f, neg } : null;
        });
        if (!r) break;
        if (left && r.count === 1) {
          if (isDiff || /[([]/.test(r.tex + left.tex)) strong = true;
          const frac = `\\frac{${left.inner}}{${r.neg}${r.inner}}`;
          tex = tex.slice(0, tex.length - left.tex.length) + frac;
          if (isDiff && !tk().sp) { const g = group(); if (g) tex += g.tex; }
        } else {
          tex += `/${r.neg}${r.tex}`; // more than one factor below: keep the author's slash
        }
        left = null;
        // 1/2 mv^2
        if (tk().sp && follows(tex)) { const more = product(); if (more) tex += ` ${more.tex}`; }
      } else break;
      if (/^\\frac/.test(tex) && !tk().sp && !left) { // (1/2)-style factor followed by more: x/2(y) stays as typed
        const more = tk().t === 'word' || op('(') ? product() : null;
        if (more) tex += more.tex;
      }
    }
    return tex;
  }

  function expr() {
    return attempt(() => {
      let sign = '';
      if (op('-') || op('−') || op('+') || op('±')) { sign = op('±') ? '\\pm ' : op('+') ? '+' : '-'; if (tk(1).sp) return null; p += 1; }
      const first = term();
      if (first === null) return null;
      let tex = sign + first;
      while (op('+') || op('-') || op('−') || op('±')) {
        const v = tk().v;
        const r = attempt(() => { p += 1; const neg = op('-') && !tk(1).sp; if (neg) p += 1; const x = term(); return x && (neg ? `(-${x})` : x); });
        if (r === null) break;
        tex += ` ${v === '±' ? '\\pm' : v === '+' ? '+' : '-'} ${r}`;
      }
      return tex;
    });
  }

  function relation() {
    let tex = expr();
    if (tex === null) return null;
    while (tk().t === 'op' && REL[tk().v]) {
      const rel = REL[tk().v];
      const r = attempt(() => { p += 1; return expr(); });
      if (r === null) break;
      tex += ` ${rel} ${r}`;
    }
    return tex;
  }

  // "integral from 0 to pi of sin(x) dx", "sum from n = 1 to infinity of 1/n^2"
  function spelled() {
    return attempt(() => {
    const w = tk().v.toLowerCase();
    if (!/^(integral|sum)$/.test(w) || tk(1).v !== 'from') return null;
    p += 2;
    limits = true;
    const lo = relation();
    const to = lo !== null && tk().v === 'to';
    if (to) p += 1;
    const hi = to ? expr() : null;
    limits = false;
    if (hi === null || tk().v !== 'of') return null;
    p += 1;
    const body = expr();
    if (body === null) return null;
    strong = true;
    return `\\${w === 'sum' ? 'sum' : 'int'}_{${lo}}^{${hi}} ${body}`;
    });
  }

  const tex = relation();
  return { tex, end: p, strong };
}

const UNIT = '(?:kg|km|cm|mm|nm|mol|rad|sec|atm|min|hr|ft|in|Hz|Pa|m|s|g|N|J|W|C|V|T|L|K|A|M|h)';
const UNITS = new RegExp(`((?<![\\w^.])(?:\\d[\\d.,]*|\\d*pi)\\s+|^)(${UNIT}(?:\\^-?\\d+)?(?:\\s?[*·/]\\s?\\(?${UNIT}(?:\\^-?\\d+)?\\)?)*)(?![\\w(^])`, 'g');
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const ION = /\b((?:[A-Z][a-z]?\d*)+)\^(\d?[+-])(?![\w(])/g;
// Java and pseudocode keep <= and ->; prose gets the real symbols.
const CODEY = /[;{}]|==|&&|\|\||\+\+|\b(?:for|if|while)\s*\(|\w\.\w+\(|\[\w+\]|\b(?:loop|array|index|variable|boolean|code)\b/i;

const SOURCE = /==|&&|\|\||\+\+|--|;\s*(\n|$)|\b(?:for|while|if) ?\((?:int|\w+ ?[<>=!])/;

function convert(text) {
  if (SOURCE.test(text)) return text;
  if (!/[\^_√]|sqrt|\b(?:pi|theta|sin|cos|tan|sec|csc|cot|ln|log|arc\w+|integral|sum|d[a-z]\/d[a-z])\b|\dpi|\/\s?\(|\)\s?\/|[<>]=|->|-(?:hat|bar)\b|[-(,] ?infinity|[πθ]/.test(text)) return text;
  // Written with real symbols already (x², −, √2, a₇) and nothing left in
  // typewriter form: half-converting it would only mix two styles.
  if (/[²³¹⁰⁴-⁹ⁿˣᵏ₀-₉−√]/.test(text) && !/\^|sqrt\(|[A-Za-z]_[A-Za-z0-9{]/.test(text)) return text;
  const s = text
    .replace(UNITS, (m, n, u) => (/\^/.test(u) ? n + u.replace(/\^(-?\d+)/g, (_, d) => [...d].map((c) => SUP[c]).join('')).replace(/\s?\*\s?/g, '·') : m))
    .replace(/\+\/-/g, '±')
    .replace(/\bd\((theta|[a-z])\)/g, 'd$1')
    .replace(/(\d)\s+x\s+(?=\d)/g, '$1 × ')
    .replace(/(\d)\s*[x*]\s*10\^/g, '$1 × 10^')
    .replace(/\b([ijkr])\^(?=[\s),.]|$)/g, '$1_hat')
    .replace(/\b([a-zA-Z])-(hat|bar)\b/g, '$1_$2')
    .replace(ION, (_, f, c) => `$\\mathrm{${f.replace(/(\d+)/g, '_{$1}')}^{${c}}}$`);
  if (s.includes('$')) return s.split(/(\$[^$]*\$)/).map((x) => (x[0] === '$' ? x : runs(x))).join('');
  return runs(s);
}

function runs(s) {
  const tokens = tokenize(s);
  let out = '';
  let last = 0;
  let i = 0;
  while (i < tokens.length - 1) {
    const t = tokens[i];
    const before = s[t.at - 1] || '';
    let r = null;
    if (t.t !== 'stop' && !/[\w.\\#@&^'’]/.test(before) && !(t.v === '|' && /(^|\n)\s*$/.test(s.slice(0, t.at)))) {
      try { r = parser(tokens, i); } catch (e) { if (!(e instanceof Bail)) throw e; }
    }
    if (r && r.tex !== null && r.end > i) {
      const end = tokens[r.end - 1].end;
      if (r.strong && !/[\p{L}\d_^¹²³⁰-⁹₀-₉]/u.test(s[end] || '')) {
        // "the integral from..." keeps its noun in front of the sign.
        const noun = /^(integral|sum)$/i.test(t.v) && /\b(the|an?|this|definite|improper|infinite)\s$/i.test(s.slice(0, t.at)) ? `${t.v} ` : '';
        out += `${s.slice(last, t.at)}${noun}$${r.tex}$`;
        last = end;
      }
      i = r.end;
    } else i += 1;
  }
  out += s.slice(last);
  // "i <= 5" may be Java, so the bare comparison signs change only beside real maths.
  if (CODEY.test(s) || !/\$|\bnp\b|\bn\(1/.test(out)) return out.replace(/(^|\s)->(?=\s)/g, '$1→').replace(/<=>/g, '⇌');
  return out.split(/(\$[^$]*\$)/).map((x) => (x[0] === '$' ? x
    : x.replace(/<=>/g, '⇌').replace(/(^|\s)=>(?=\s)/g, '$1⇒').replace(/(^|\s)<=(?=\s)/g, '$1≤').replace(/(^|\s)>=(?=\s)/g, '$1≥').replace(/(^|\s)->(?=\s)/g, '$1→'))).join('');
}

// ---- chemical formulas: H2O → $\mathrm{H_{2}O}$, Ca2+ → Ca²⁺ -----------------
// LaTeX, not ₂: Georgia, the test page's serif, draws ₂ on the baseline, like "H2O".
// Checked against every banked question. The traps: IV6 and II6 are chords, P2P is
// networking and N2 is a sleep stage. I2 and F2 may be a current or a generation of peas,
// which take a subscript as well, but not beside an I1 or F1 that has none.
const ELEMENTS = new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Ag Cd Sn Sb I Xe Cs Ba Pt Au Hg Pb U'.split(' '));
const NOT_FORMULA = /^(?:(?!I2$)[IVC\d]+|P2P|IP3|PS[12]|SN[12]|H\dN\d|HIV\d)$/;
const ALONE = new Set(['H2', 'O2', 'O3', 'Cl2', 'Br2', 'I2', 'F2', 'N2', 'S8']);
const METAL_ION = /^(?:Mg|Ca|Sr|Ba|Al|Cr|Mn|Fe|Co|Ni|Cu|Zn|Cd|Sn|Pb|Hg)[234]\+$/;
const PLAIN_ION = /^(?:(?:H|Li|Na|K|Ag|Cu)\+|(?:OH|Cl|Br|CN|ClO)-)$/;
const ANIONS = new Set('NO3 NO2 HCO3 CO3 HSO4 SO4 HSO3 SO3 PO4 HPO4 H2PO4 ClO2 ClO3 ClO4 MnO4 CrO4 Cr2O7 NH2 CH3COO C2H3O2 HS'.split(' '));
const CATIONS = new Set(['NH4', 'H3O']);
// A number in front is a coefficient (2H2O), unless it belongs to a word.
const FORMULA = /(?<![A-Za-z_\\^#@&$])(?<![A-Za-z]\d{1,3})((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+)([+-])?(?!\w)/g;

/** One word as a formula, or null if it isn't one. */
function formula(word, sign, skip) {
  const whole = word + (sign || '');
  const bare = word.replace(/[()]/g, '');
  const symbols = word.match(/[A-Z][a-z]?/g);
  if (!symbols.every((x) => ELEMENTS.has(x)) || NOT_FORMULA.test(bare)) return null;
  if (METAL_ION.test(whole)) return whole.replace(/\d/, (d) => SUP[d]).replace('+', '⁺');
  if (PLAIN_ION.test(whole)) return word + (sign === '+' ? '⁺' : '⁻');
  if (!/\d/.test(word) || /(?:^|\D)[01](?!\d)|\d{3}/.test(word)) return null;
  if (symbols.length === 1 && (!ALONE.has(bare) || skip.has(bare))) return null;
  let base = word;
  let charge = '';
  if (sign) {
    const last = word.slice(0, -1); // SO42-: the 2 belongs to the charge
    if ((sign === '-' ? ANIONS : CATIONS).has(word)) charge = sign;
    else if (sign === '-' && ANIONS.has(last)) { base = last; charge = `${word.slice(-1)}-`; }
  }
  const tex = `$\\mathrm{${base.replace(/\d+/g, '_{$&}')}${charge && `^{${charge}}`}}$`;
  return charge ? tex : tex + (sign || ''); // not an ion we know: leave the sign as typed
}

function formulas(text) {
  if (!/[A-Z][a-z]?\)?\d|[A-Za-z][+-](?!\w)/.test(text) || SOURCE.test(text)) return text;
  const skip = new Set(['I', 'F'].filter((x) => new RegExp(`\\b${x}[01]\\b`).test(text)).map((x) => `${x}2`));
  if (/sleep|spindle|\bN[13]\b/i.test(text)) skip.add('N2');
  return text.replace(FORMULA, (m, word, sign) => formula(word, sign, skip) ?? m);
}

// Code, links and existing maths are never touched.
const SKIP = /(```[\s\S]*?(?:```|$)|`[^`\n]*`|\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\n\\])*\$|https?:\/\/\S+|\]\([^)\s]*\))/g;

// convert() adds its own $...$, where a formula must stay as LaTeX wrote it.
const formulasOutsideMaths = (text) => text.split(/(\$[^$]*\$)/).map((x) => (x[0] === '$' ? x : formulas(x))).join('');

export function plainMathToTex(text) {
  if (typeof text !== 'string' || !text) return text;
  return text.split(SKIP).map((part, i) => (i % 2 ? part : formulasOutsideMaths(convert(part)))).join('');
}
