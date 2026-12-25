/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import FrqResult from './FrqResult';

jest.mock('../MarkdownRenderer', () => ({ __esModule: true, default: ({ content }) => <p>{content}</p> }));
global.IS_REACT_ACT_ENVIRONMENT = true;

// These two lists printed "$+C$" as typed while the rest of the result was typeset.
it('typesets maths in the strengths and improvements lists', async () => {
  const el = document.createElement('div');
  await act(async () => { createRoot(el).render(<FrqResult rubricLabel="x" result={{
    score: 1, maxPoints: 2, criteria: [], strengths: ['Found $x = 2$.'], improvements: ['Write $+C$ first.'],
  }} />); });
  // KaTeX is loaded on demand.
  await act(async () => { await new Promise((r) => setTimeout(r, 300)); });
  expect(el.querySelectorAll('li .katex')).toHaveLength(2);
  expect(el.querySelector('ul').textContent).not.toContain('$');
});
