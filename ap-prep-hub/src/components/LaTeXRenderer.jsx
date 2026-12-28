import React, { useEffect, useMemo, useState } from 'react';
import { PROGRAM, preprocessContent } from '../utils/latexPreprocess';
import CodeBlock from './markdown/CodeBlock';
import { KATEX_OPTIONS } from '../utils/katexOptions';
import { plainText } from '../utils/chatText';

// KaTeX loads only when a question has maths in it.
let katex = null;
const loadKaTeX = async () => {
  if (!katex) {
    const [mod] = await Promise.all([import('katex'), import('katex/dist/katex.min.css')]);
    katex = mod.default || mod;
  }
};

// Escape-aware: \$ is a literal dollar (money), never a delimiter.
const MATH = /\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\n\\])*\$/g;
// ***bold italic***, **bold**, *italic* and `code`. A lone * is multiplication:
// "0.5 * 10 * 2" lost its signs and went italic when any two would do.
const MARKDOWN = /\*\*\*(\S(?:.*?\S)?)\*\*\*|\*\*(\S(?:.*?\S)?)\*\*|(?<![\w)*])\*([^\s*](?:[^*]*[^\s*])?)\*(?![\w(*])|`([^`\n]+)`/g;
const SLOT = /\uE001(\d+)\uE002/;

/** Text with maths and bold; programs in it become code blocks. */
const LaTeXRenderer = ({ content, inline = false }) => {
  const processed = useMemo(() => preprocessContent(content), [content]);
  const programs = processed.match(PROGRAM);
  if (!programs) return <MathText processed={processed} inline={inline} />;
  return (
    <div>
      {processed.split(PROGRAM).map((text, i) => (
        <React.Fragment key={i}>
          {text.trim() && <MathText processed={text.trim()} />}
          {programs[i] && <CodeBlock language={/^```(\w*)/.exec(programs[i])[1]} code={programs[i].replace(/^```.*\n|\n?```$/g, '')} />}
        </React.Fragment>
      ))}
    </div>
  );
};

const MathText = ({ processed, inline = false }) => {
  const [, setLoads] = useState(0); // a counter, so a reload after a hot update still re-renders
  const hasMath = processed.search(MATH) !== -1;

  useEffect(() => {
    if (!hasMath || katex) return undefined;
    let on = true;
    loadKaTeX().then(() => on && setLoads((n) => n + 1)).catch((e) => console.error('Failed to load KaTeX:', e));
    return () => { on = false; };
  }, [hasMath, processed]);

  if (!processed) return null;
  const Tag = inline ? 'span' : 'div';
  // Until KaTeX arrives (or if it can't), the formula in plain characters beats a spinner.
  if (hasMath && !katex) return <Tag>{plainText(processed.replace(/\\\$/g, '\uE003')).replace(/\uE003/g, '$')}</Tag>;

  // Lift the maths out first, so **bold text with $x^2$ in it** is still bold
  // and a * inside a formula is never markdown.
  const maths = [];
  const text = processed.replace(MATH, (m) => `\uE001${maths.push(m) - 1}\uE002`).replace(/\\\$/g, '$');

  // Punctuation after inline maths goes inside the formula, or a lone "." can
  // wrap onto its own line (rehypeMathPunctuation does this for markdown).
  const markAt = (parts, i) => (i % 2 && !maths[Number(parts[i])].startsWith('$$') && /^[.,;:?!)]+(?=\s|$)/.exec(parts[i + 1])?.[0]) || '';
  const withMaths = (s, key) => s.split(new RegExp(SLOT, 'g')).map((part, i, parts) => {
    if (i % 2 === 0) {
      const rest = i ? part.slice(markAt(parts, i - 1).length) : part;
      return rest && <React.Fragment key={`${key}-${i}`}>{rest}</React.Fragment>;
    }
    const m = maths[Number(part)];
    const display = m.startsWith('$$');
    const mark = markAt(parts, i);
    const html = katex.renderToString(m.slice(display ? 2 : 1, display ? -2 : -1).trim() + (mark && `\\text{${mark}}`), { ...KATEX_OPTIONS, displayMode: display });
    // KaTeX's own markup; trust: false keeps links and attributes out of it.
    return <span key={`${key}-${i}`} className={display ? 'block' : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
  });

  const out = [];
  let last = 0;
  for (const m of text.matchAll(MARKDOWN)) {
    out.push(withMaths(text.slice(last, m.index), `t${last}`));
    const k = `m${m.index}`;
    if (m[1]) out.push(<strong key={k}><em>{withMaths(m[1], k)}</em></strong>);
    else if (m[2]) out.push(<strong key={k}>{withMaths(m[2], k)}</strong>);
    else if (m[3]) out.push(<em key={k}>{withMaths(m[3], k)}</em>);
    else out.push(<code key={k} className="font-mono text-[0.9em]">{m[4]}</code>);
    last = m.index + m[0].length;
  }
  out.push(withMaths(text.slice(last), `t${last}`));

  return <Tag className={maths.length ? 'latex-content' : undefined}>{out}</Tag>;
};

// Memoized: a playing simulation re-renders every frame while its formulas stay the same.
export default React.memo(LaTeXRenderer);
