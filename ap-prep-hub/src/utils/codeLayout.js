/**
 * Java the AI wrote as prose. Questions arrive with a program on one line
 * ("int x = 5; x++; int y = x;"), with its line breaks double-escaped (a
 * visible \n), or on separate lines with no ``` fence, which markdown joins
 * into a paragraph. Everything here ends as a ```java block with real lines.
 */

const MODIFIER = '(?:public|private|protected|static|final|abstract)\\s';
const CONTROL = '(?:(?:for|while|if|switch|catch)\\s*\\(|(?:do|try|finally)\\s*\\{|else\\b\\s*(?:if\\b|\\{|[a-z]\\w*[^;]*;)|return\\b[^;]*;|(?:break|continue)\\s*;|throw\\s+new\\b)';
const DECLARE = '(?:(?:int|double|boolean|char|long|float|byte|short|void)|[A-Z]\\w*(?:<[\\w<>, ]*>)?)(?:\\[\\])*\\s+[a-z_]\\w*(?:\\[\\])*\\s*(?:=(?!=)|;|,\\s*\\w+\\s*[=;,]|:\\s*\\w+\\s*\\))';
const CALL_OR_ASSIGN = '[a-z_]\\w*(?:\\.\\w+|\\[[^\\]]*\\]|\\([^;]*?\\)(?=\\.))*\\s*(?:=(?!=)|[-+*/%]=|\\+\\+\\s*;|--\\s*;|\\([^;]*\\)\\s*;)';
/** Where a program can start in the middle of a sentence. */
const START = new RegExp(`(?:${MODIFIER}|(?:class|interface)\\s+[A-Z]\\w*(?:\\s+(?:extends|implements)\\s+[\\w<>, ]+)?\\s*\\{|${CONTROL}|System\\.out\\.|${DECLARE})`);
/** What can follow a finished statement. */
const NEXT = new RegExp(`^(?:${START.source}|\\}|@Override|\\+\\+\\w+;|--\\w+;|${CALL_OR_ASSIGN}|super\\(|this[.(]|[A-Z]\\w*\\.\\w+\\()`);

const indent = (depth) => '    '.repeat(Math.max(0, depth));

/**
 * The Java at the start of `s`, one statement per line, and how much of `s` it
 * used. Null when it isn't clearly at least two lines of Java.
 */
export function layOutJava(s) {
  const lines = [];
  let depth = 0;
  let i = 0;
  let end = 0;
  while (i < s.length) {
    const rest = s.slice(i);
    const gap = /^\s*/.exec(rest)[0].length;
    i += gap;
    if (i >= s.length) break;
    if (!NEXT.test(s.slice(i))) { if (depth > 0) return null; break; }
    if (s[i] === '}') {
      if (depth === 0) break;
      depth -= 1;
      // } else {   } while (x);   } catch (...) {
      const joined = /^\}\s*(?=else\b|while\s*\([^;{]*\)\s*;|catch\b|finally\b)/.exec(s.slice(i));
      if (!joined) { lines.push(`${indent(depth)}}`); i += 1; if (depth === 0) end = i; continue; }
      i += joined[0].length;
      const stop = statementEnd(s, i);
      if (stop < 0) return null;
      lines.push(`${indent(depth)}} ${tidy(s.slice(i, stop))}`);
      if (s[stop - 1] === '{') depth += 1;
      i = stop;
      if (depth === 0) end = i;
      continue;
    }
    const stop = statementEnd(s, i);
    if (stop < 0) { if (depth > 0) return null; break; }
    const stmt = tidy(s.slice(i, stop));
    if (/\/\/|[.?!]\s+[A-Z][a-z]+ [a-z]/.test(stmt.replace(/"(?:\\.|[^"\\])*"/g, '""'))) { if (depth > 0) return null; break; }
    lines.push(indent(depth) + stmt);
    if (s[stop - 1] === '{') depth += 1;
    i = stop;
    if (depth === 0) end = i;
  }
  const code = lines.join('\n');
  if (depth !== 0 || lines.length < 2 || !/[={]|\+\+|--|\w\.\w+\(|return\b/.test(code)) return null;
  return { code, length: end };
}

const tidy = (s) => s.replace(/\s+/g, ' ').trim();

/** The index just past the `;` or `{` that ends the statement at i, or -1. Array braces and quotes don't count. */
function statementEnd(s, i) {
  let paren = 0;
  for (let k = i; k < s.length; k++) {
    const c = s[k];
    if (c === '"' || c === "'") {
      const q = /^(["'])(?:\\.|(?!\1)[^\\\n])*\1/.exec(s.slice(k));
      if (!q) return -1;
      k += q[0].length - 1;
    } else if (c === '(' || c === '[') paren += 1;
    else if (c === ')' || c === ']') paren -= 1;
    else if (c === ';' && paren <= 0) return k + 1;
    else if (c === '{') {
      if (/[=\],({]\s*$/.test(s.slice(i, k))) { // {1, 2, 3}
        let open = 0;
        let j = k;
        for (; j < s.length; j++) { if (s[j] === '{') open += 1; else if (s[j] === '}' && --open === 0) break; }
        if (open) return -1;
        k = j;
      } else if (paren <= 0) return k + 1;
    } else if (c === '}') return -1;
  }
  return -1;
}

const FENCE = /(```[\s\S]*?(?:```|$))/;
const NEXT_LINE = new RegExp(`^(?:${NEXT.source.slice(1)}|//|@\\w+|/\\*|\\*)`);
const isCodeLine = (l) => {
  const t = l.trim();
  return NEXT_LINE.test(t) && (/[;{})]\s*(?:\/\/.*)?$/.test(t) || /^(?:\/\/|@|\/\*|\*|else$|(?:public |abstract )*class )/.test(t));
};

/** Programs on one line of prose, pulled out of it. */
function fromSentence(line) {
  let out = '';
  let rest = line;
  while ((rest.match(/[;{]/g) || []).length > 1) {
    let found = null;
    const starts = new RegExp(`(^|[\\s:(\`])(?=${START.source})`, 'g');
    for (let m = starts.exec(rest); m; m = starts.exec(rest)) {
      const at = m.index + m[0].length;
      const java = layOutJava(rest.slice(at));
      if (java) { found = { at, ...java }; break; }
      if (!m[0]) starts.lastIndex += 1;
    }
    if (!found) break;
    const before = rest.slice(0, found.at).replace(/[\s`]+$/, '');
    out += `${before}\n\n\`\`\`java\n${found.code}\n\`\`\`\n\n`;
    rest = rest.slice(found.at + found.length).replace(/^[\s`]+/, '');
  }
  return out ? (out + rest).trim() : line;
}

/** Put a ```java fence round every multi-line program in `text`. Text already in a fence is left alone. */
export function layOutCode(text) {
  if (!/[;{]/.test(text) || !START.test(text)) return text;
  return text.split(FENCE).map((part, k) => {
    if (k % 2) return part;
    // "...the following code: int x = 5;" on the line where the program starts
    const lines = part.split('\n').flatMap((l) => {
      const m = new RegExp(`^(.*?:)\\s+(${START.source}.*)$`).exec(l);
      return m && !isCodeLine(l) && isCodeLine(m[2]) && (m[2].match(/[;{]/g) || []).length === 1 ? [m[1], m[2]] : [l];
    });
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      let j = i;
      let count = 0;
      for (let n = i; n < lines.length && (isCodeLine(lines[n]) || (count && !lines[n].trim())); n++) {
        if (lines[n].trim()) { count += 1; j = n + 1; }
      }
      const block = lines.slice(i, j);
      if (count > 1 && block.some((l) => /[;{]\s*$/.test(l))) {
        const margin = Math.min(...block.filter((l) => l.trim()).map((l) => /^\s*/.exec(l)[0].length));
        out.push('', '```java', ...block.map((l) => l.slice(margin)), '```', '');
        i = j - 1;
      } else out.push(fromSentence(lines[i]));
    }
    return out.length === lines.length && out.every((l, i) => l === lines[i]) ? part : out.join('\n').replace(/\n{3,}/g, '\n\n');
  }).join('').replace(/^\n+(?=```java)/, '');
}

const LATEX_N = /^(?:eq|e|u|abla|ot|otin|onumber|ewline|eg|i|leq|geq|mid|parallel|subseteq|supseteq|exists|less|gtr|vdash|rightarrow|leftarrow|Rightarrow|Leftarrow)(?![a-zA-Z])/;

/**
 * Some answers arrive with their line breaks double-escaped, all of them or
 * only the ones inside the code, so the page shows a literal backslash-n.
 * Kept: a "\n" inside a Java string or quoted in a sentence, and LaTeX that
 * starts with \n (\neq, \nu, \not...).
 */
export function unescapeLineBreaks(raw) {
  if (!raw.includes('\\n')) return raw;
  let text = raw;
  const allEscaped = !text.includes('\n') && /```|\\n\\n/.test(text);
  if (allEscaped) text = text.replace(/\\"/g, '"'); // its quotes are doubled too
  const isCode = /[;{]/.test(text) && !text.includes('$');
  let out = '';
  let last = 0;
  for (const m of text.matchAll(/\\+n/g)) {
    out += text.slice(last, m.index);
    last = m.index + m[0].length;
    const after = text.slice(last);
    const line = out.slice(out.lastIndexOf('\n') + 1);
    const quoted = (line.match(/(?<!\\)"/g) || []).length % 2 === 1 || /['`]$/.test(line.replace(/```\w*$/, ''));
    const latex = LATEX_N.test(after) && !(isCode && NEXT.test(after));
    const here = allEscaped || /(?:^|[;{}:.?!)\]>\n]|```\w*)\s*$/.test(out) || /^\s*```/.test(after) || (isCode && NEXT.test(after.trimStart()));
    out += !quoted && !latex && here ? '\n' : m[0];
  }
  out += text.slice(last);
  // The same replies escape the braces too: for (...) \{
  return out === raw ? raw : out.replace(/^([^$\n]*[;)\w ])?[ \t]*\\([{}])[ \t]*$/gm, (l) => l.replace(/\\([{}])/g, '$1'));
}
