import katex from 'katex';
import { preprocessContent, repairInlineMath } from './latexPreprocess';

// Strings from real Practice MCQ sets (Nov 2026) where the model broke its $ pairs.
test.each([
  ['maintain a high $\\text{CO}_2$$ concentration around rubisco.', 'maintain a high $\\text{CO}_2$ concentration around rubisco.'],
  ['how $\\text{C}_4$$ and \\text{CAM}$ plants reduce photorespiration?$', 'how $\\text{C}_4$ and CAM plants reduce photorespiration?'],
  ['Both $\\text{ATP}$$ and \\text{NADPH}$ production will decrease.$', 'Both ATP and NADPH production will decrease.'],
  ['$\\text{Glucose}$ is reduced to $\\text{starch}', 'Glucose is reduced to starch'],
  ['a molecule of $\\text{3-PGA}$$ is converted into \\text{G3P}. Why?$', 'a molecule of 3-PGA is converted into G3P. Why?'],
  ['$2\\text{H}_2\\text{O} \\rightarrow \\text{O}_2$$', '2$\\text{H}_2\\text{O}$ → $\\text{O}_2$'],
  ['uses $\\text{ATP}$ and $\\text{CO}_2$', 'uses ATP and $\\text{CO}_2$'],
])('repairs %s', (input, out) => expect(repairInlineMath(input)).toBe(out));

test('well-formed maths and money are left alone', () => {
  for (const s of [
    '$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6$',
    'It costs $5 and $10',
    'plain text',
    '$$x^2$$',
  ]) expect(repairInlineMath(s)).toBe(s);
});

// A generated Calc AB question (2026-12-22) opened its $ and never closed it.
it('closes maths that was opened and never closed', () => {
  const body = '\\frac{d}{dx}\\left[\\int_{0}^{x^2} \\cos(t^2) dt\\right]';
  const fixed = `What is the derivative $${body}$?`;
  expect(preprocessContent(`What is the derivative $${body}?`)).toBe(fixed);
  expect(repairInlineMath(`What is the derivative $${body}?`)).toBe(fixed);
  expect(() => katex.renderToString(body)).not.toThrow();
  expect(preprocessContent('If $x = 2$, then $\\frac{1}{x} is positive. Why?')).toBe('If $x = 2$, then $\\frac{1}{x}$ is positive. Why?');
  expect(preprocessContent('So $f(x) = \\begin{cases} 1 & \\text{if this holds} \\end{cases}')).toBe('So $f(x) = \\begin{cases} 1 & \\text{if this holds} \\end{cases}$');
  // Well-formed text and money stay as they are.
  for (const t of ['Let $a \\le b$ and $c$.', 'It costs \\$5 and $\\frac{1}{2}$ more.']) expect(preprocessContent(t)).toBe(t);
});
