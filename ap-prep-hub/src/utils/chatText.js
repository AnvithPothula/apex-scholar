/**
 * Plain text for places that can't render Markdown or LaTeX: conversation
 * titles and the one-line previews in the tutor sidebar, which used to show
 * "Calculate the water potential of a $0.2\,\text{M}$..." verbatim.
 */

const GREETING = /^Hello! I'm your specialized AI tutor/;

const SYMBOLS = {
  infty: '∞', int: '∫', sum: '∑', pm: '±', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', degree: '°', circ: '°',
  pi: 'π', theta: 'θ', alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', lambda: 'λ', mu: 'μ', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', omega: 'ω', Omega: 'Ω',
};
const SUPERSCRIPT = { '-': '⁻', '+': '⁺', n: 'ⁿ', x: 'ˣ', p: 'ᵖ', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

// \frac and \sqrt, whose arguments may hold one more pair of braces.
const ARG = '\\{((?:[^{}]|\\{[^{}]*\\})*)\\}';
const FRAC = new RegExp(`\\\\[dt]?frac${ARG}${ARG}`, 'g');
const ROOT = new RegExp(`\\\\sqrt(\\[3\\])?${ARG}`, 'g');
const root = (_, cube, x) => `${cube ? '∛' : '√'}${x.length > 1 ? `(${x})` : x}`;
// (x² − 4)/(x − 2) needs the parentheses that the fraction bar did without.
const term = (x) => (/.[-+−]/.test(x.replace(/\([^()]*\)|\{[^{}]*\}/g, '')) ? `(${x})` : x);
const over = (_, a, b) => `${term(a)}/${term(b)}`;

/** Strip LaTeX and Markdown down to readable text. */
export function plainText(s) {
  return String(s ?? '')
    .replace(/\\[()]/g, '') // \( … \) delimiters
    .replace(/```[\s\S]*?(```|$)/g, ' ') // code and widget blocks
    .replace(/\\(?:text|mathrm|textbf|mathbf|operatorname)\{([^{}]*)\}/g, '$1')
    .replace(ROOT, root)
    .replace(FRAC, over)
    .replace(ROOT, root).replace(FRAC, over) // one inside the other
    .replace(/\\[,;:! ]/g, ' ') // LaTeX spacing
    .replace(/\\(rightarrow|to)\b/g, '→')
    .replace(/\\(times|cdot)\b/g, '×')
    .replace(/\\(infty|int|sum|pm|leq?|geq?|neq?|approx|degree|circ|pi|theta|alpha|beta|gamma|delta|Delta|epsilon|lambda|mu|rho|sigma|Sigma|tau|phi|omega|Omega)(?![a-zA-Z])/g, (_, n) => SYMBOLS[n])
    // \ln, \sin, \lim: the name is the maths
    .replace(/\\(ln|log|exp|lim|max|min|(?:arc)?(?:sin|cos|tan)|sec|csc|cot|det)(?![a-zA-Z])/g, '$1')
    .replace(/\^(?:\{([-+\dnxp]+)\}|(-?[\dn]+|[xp](?![a-z])))/g, (_, a, b) => [...(a || b)].map((c) => SUPERSCRIPT[c]).join(''))
    .replace(/\\[a-zA-Z]+/g, '') // any other command
    .replace(/[$_^{}]/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links
    .replace(/[*#>`|~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** A sidebar preview, or '' for the old canned greeting (it says nothing about the chat). */
export function previewText(s, max = 60) {
  let t = plainText(s);
  // Older chats stored exactly 50 characters + "...", often half a word.
  if (/\S\.\.\.$/.test(t)) t = `${t.slice(0, -3).replace(/\s+\S*$/, '')}…`;
  if (!t || GREETING.test(t)) return '';
  return t.length > max ? `${t.slice(0, max).replace(/\s+\S*$/, '')}…` : t;
}

/** What a chat stores as `lastMessage` for the sidebar. */
export function lastMessageFor(content) {
  return previewText(content, 120) || (/```apex-/.test(content) ? 'A visual' : /```/.test(content) ? 'A code example' : '');
}

/** The sidebar line under a chat's name. */
export function chatPreview({ name, lastMessage }) {
  return previewText(lastMessage)
    // Stored before lastMessageFor existed: a reply that opened with a block.
    || (/^\s*```/.test(lastMessage || '') ? 'A visual or code example' : '')
    // Named after its first question, so something was asked.
    || (name && !isDefaultName(name) ? 'No answer yet' : 'No messages yet');
}

/**
 * Name a conversation after the student's first message:
 * "Can you explain the Krebs cycle?" -> "Explain the Krebs cycle".
 */
export function titleFromMessage(text, fallback = 'New chat', max = 48) {
  let t = plainText(text)
    .replace(/^(hi|hey|hello)[,!. ]+/i, '')
    .replace(/^(can|could|would) you (please )?/i, '')
    .replace(/^please /i, '')
    .replace(/[?.!]+$/, '')
    .trim();
  if (!t) return fallback;
  if (t.length > max) t = `${t.slice(0, max).replace(/\s+\S*$/, '')}…`;
  return t[0].toUpperCase() + t.slice(1);
}

/** True for the auto-generated "AP Biology - Session 3" style names. */
export const isDefaultName = (name) => /\s-\s(Session \d+|Guest session)$/.test(String(name || ''));

/**
 * What to show of an answer that is still streaming. An unfinished fenced
 * block (a visual's JSON, a code sample) would flash as raw text and then jump
 * into a widget, so it is held back until its closing fence arrives.
 * @returns {{ text: string, pendingBlock: string|null }} pendingBlock is the
 *   held-back block's language ('apex-chart', 'python', '') or null.
 */
export function streamingView(text) {
  const s = String(text ?? '');
  const fences = [...s.matchAll(/^```([\w-]*)/gm)];
  if (fences.length % 2 === 0) return { text: s, pendingBlock: null };
  const open = fences[fences.length - 1];
  return { text: s.slice(0, open.index).trimEnd(), pendingBlock: open[1] || '' };
}

/**
 * Which tutor to point an off-topic question at (the tutor's boundary line).
 * Keywords match at word starts: as substrings "excellent" read as cell and
 * "database" as base, so the line named the wrong tutor.
 */
export function suggestSubject(current, text) {
  const t = (text || '').toLowerCase();
  const mapping = [
    { name: 'Biology', kws: ['cell', 'photosynthesis', 'mitosis', 'dna', 'genetics', 'evolution', 'ecology'] },
    { name: 'Chemistry', kws: ['mole', 'stoichiometry', 'acid', 'base', 'equilibrium', 'bond', 'organic', 'enthalpy', 'redox'] },
    { name: 'Physics', kws: ['force', 'velocity', 'acceleration', 'electric', 'magnetic', 'momentum', 'energy', 'wave', 'optics', 'quantum'] },
    { name: 'Calculus', kws: ['derivative', 'integral', 'limit', 'series', 'differential', 'optimization'] },
    { name: 'Statistics', kws: ['probability', 'regression', 'confidence', 'p-value', 'hypothesis', 'normal distribution', 'anova'] },
    { name: 'Computer Science', kws: ['algorithm', 'data structure', 'runtime', 'recursion', 'binary', 'sorting', 'coding', 'program', 'compile'] },
    { name: 'English Language', kws: ['rhetoric', 'argument', 'syntax', 'diction', 'tone', 'appeal'] },
    { name: 'English Literature', kws: ['poem', 'novel', 'iambic', 'sonnet'] },
    { name: 'World History', kws: ['empire', 'revolution', 'industrial', 'imperialism', 'silk road'] },
    { name: 'US History', own: /u\.s\. history|united states history/, kws: ['constitution', 'civil war', 'new deal', 'reconstruction', 'federalist'] },
    { name: 'Government & Politics', own: /government and politics/, kws: ['congress', 'executive', 'judicial', 'federalism', 'policy'] },
    { name: 'Macroeconomics', kws: ['gdp', 'inflation', 'unemployment', 'fiscal', 'monetary', 'aggregate'] },
    { name: 'Microeconomics', kws: ['supply', 'demand', 'elasticity', 'utility', 'market', 'oligopoly'] },
    { name: 'Environmental Science', kws: ['ecosystem', 'biodiversity', 'sustainability', 'pollution', 'climate'] },
    { name: 'Psychology', kws: ['cognition', 'behavior', 'conditioning', 'memory', 'perception', 'personality'] },
    { name: 'Art History', kws: ['renaissance', 'baroque', 'impressionism', 'sculpture', 'architecture'] },
    { name: 'Music Theory', kws: ['chord', 'scale', 'harmony', 'interval', 'cadence', 'notation'] }
  ];
  const currentL = (current || '').toLowerCase();
  const has = (k) => new RegExp(`\\b${k}`).test(t); // the keywords hold no regex characters
  const hits = mapping.filter(m => m.kws.some(has));
  // A keyword from this tutor's own course means the question is on topic.
  if (hits.some(m => (m.own ? m.own.test(currentL) : currentL.includes(m.name.toLowerCase())))) return null;
  // Both English tutors discuss any text; never point one at the other.
  if (/english/.test(currentL)) return hits.find(m => !/^English/.test(m.name))?.name || null;
  return hits[0]?.name || null;
}
