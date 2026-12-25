/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import LaTeXRenderer from './LaTeXRenderer';

global.IS_REACT_ACT_ENVIRONMENT = true;

const show = async (content) => {
  const el = document.createElement('div');
  const root = createRoot(el);
  // A second pass gives the lazily loaded KaTeX time to arrive.
  await act(async () => { root.render(<LaTeXRenderer content={content} />); });
  await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
  return el;
};

it('typesets maths a question typed as plain text', async () => {
  const c = await show('What is the integral from 0 to pi of sqrt(1 + cos^2(x)) dx?');
  expect(c.querySelector('annotation').textContent).toBe('\\int_{0}^{\\pi} \\sqrt{1 + \\cos^{2}(x)}\\,dx\\text{?}'); // the ? sits in the formula so it can't wrap alone
  expect(c.querySelector('.katex-error')).toBeNull();
});

it('keeps bold around maths, and knows the shared macros', async () => {
  const c = await show('**For every $x \\in \\R$**, choose one.');
  expect(c.querySelector('strong .katex')).toBeTruthy();
  expect(c.innerHTML).not.toMatch(/f87171/);
});

it('does not read multiplication signs as italics', async () => {
  const c = await show('F = 0.5 * 10 * 2 = 10 and *really* 10, 2*3*4');
  expect(c.textContent).toBe('F = 0.5 * 10 * 2 = 10 and really 10, 2*3*4');
  expect(c.querySelectorAll('em')).toHaveLength(1);
});

it('shows money as money', async () => {
  expect((await show('It costs $5 and then $7 more.')).textContent).toBe('It costs $5 and then $7 more.');
});
