/**
 * What a key does in study mode, or null. Space and Enter flip the card unless
 * a button or link has focus (it would also click itself); nothing fires while
 * typing in a field or with a modifier held, so browser shortcuts still work.
 * Rating and moving only work once the answer shows, as with the buttons.
 */
export function studyKey(e, showAnswer) {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return null;
  const el = e.target;
  const tag = el?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el?.isContentEditable) return null;
  if (e.key === 'Escape') return 'exit';
  if (!showAnswer) {
    return (e.key === ' ' || e.key === 'Enter') && tag !== 'BUTTON' && tag !== 'A' ? 'flip' : null;
  }
  return { 1: 'miss', 2: 'hit', ArrowLeft: 'prev', ArrowRight: 'next' }[e.key] || null;
}
