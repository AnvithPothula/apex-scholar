/**
 * Plain text for places that can't render Markdown or LaTeX: conversation
 * titles and the one-line previews in the tutor sidebar, which used to show
 * "Calculate the water potential of a $0.2\,\text{M}$..." verbatim.
 */

const GREETING = /^Hello! I'm your specialized AI tutor/;

/** Strip LaTeX and Markdown down to readable text. */
export function plainText(s) {
  return String(s ?? '')
    .replace(/```[\s\S]*?(```|$)/g, ' ') // code and widget blocks
    .replace(/\\(?:text|mathrm|textbf|mathbf|operatorname)\{([^{}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\[,;:! ]/g, ' ') // LaTeX spacing
    .replace(/\\(rightarrow|to)\b/g, '→')
    .replace(/\\(times|cdot)\b/g, '×')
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
  const t = plainText(s).replace(/\.\.\.$/, '');
  if (!t || GREETING.test(t)) return '';
  return t.length > max ? `${t.slice(0, max).replace(/\s+\S*$/, '')}…` : t;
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
