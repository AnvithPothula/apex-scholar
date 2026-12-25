/** One set of KaTeX options, so a formula looks the same in the tutor, a test and a review. */
export const KATEX_OPTIONS = {
  strict: false,        // unknown commands render in errorColor instead of failing
  trust: false,         // SECURITY: no \href/\htmlClass from AI- or user-written LaTeX
  throwOnError: false,
  errorColor: '#f87171', // tailwind error-400
  // Commands the AI often writes that KaTeX lacks or names differently.
  macros: {
    '\\implies': '\\Rightarrow',
    '\\impliedby': '\\Leftarrow',
    '\\iff': '\\Leftrightarrow',
    '\\R': '\\mathbb{R}',
    '\\N': '\\mathbb{N}',
    '\\Z': '\\mathbb{Z}',
    '\\Q': '\\mathbb{Q}',
    '\\C': '\\mathbb{C}',
    '\\degree': '^{\\circ}',
    '\\arccot': '\\operatorname{arccot}',
    '\\arcsec': '\\operatorname{arcsec}',
    '\\arccsc': '\\operatorname{arccsc}',
  },
};

/**
 * rehype plugin, run after rehype-katex: moves punctuation that follows inline
 * maths into the formula's last box. That box is an inline-block, so the
 * browser may break the line right after it, and on phones a lone "." or ":"
 * dropped to its own line.
 */
export function rehypeMathPunctuation() {
  const lastBase = (node) => {
    const kids = node.children || [];
    for (let i = kids.length - 1; i >= 0; i--) {
      if (kids[i].properties?.className?.includes?.('base')) return kids[i];
      const inner = lastBase(kids[i]);
      if (inner) return inner;
    }
    return null;
  };
  const visit = (node) => {
    (node.children || []).forEach((kid, i) => {
      const next = node.children[i + 1];
      const isMath = kid.properties?.className?.includes?.('katex');
      if (!isMath) { visit(kid); return; }
      const mark = next?.type === 'text' && /^[.,;:?!)]+(?=\s|$)/.exec(next.value)?.[0];
      const base = mark && lastBase(kid);
      if (!base) return;
      base.children.push({ type: 'element', tagName: 'span', properties: { className: ['math-punct'] }, children: [{ type: 'text', value: mark }] });
      next.value = next.value.slice(mark.length);
    });
  };
  return visit;
}

const textOf = (node) => (node.type === 'text' ? node.value : (node.children || []).map(textOf).join(''));

/**
 * rehype plugin for language lessons. A suffix keeps its hyphen on the same
 * line ("-tion", not "-" and then "tion"), and Chinese or Japanese in *stars*
 * stays upright, because those scripts have no italic and a slanted one is faked.
 */
export function rehypeWordForms() {
  const visit = (node) => {
    (node.children || []).forEach((kid) => {
      if (kid.type === 'text') {
        kid.value = kid.value.replace(/(^|[\s(/])-(?=\p{L})/gu, '$1-\u2060');
        return;
      }
      if (kid.tagName === 'code' || kid.properties?.className?.includes?.('katex')) return;
      if (kid.tagName === 'em' && /[\u3040-\u30ff\u3400-\u9fff]/.test(textOf(kid))) {
        kid.properties = { ...kid.properties, className: ['not-italic'] };
      }
      visit(kid);
    });
  };
  return visit;
}
