/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import MCQSet from './MCQSet';

// react-markdown ships ESM that Jest here can't parse; the text is enough.
jest.mock('../MarkdownRenderer.jsx', () => ({ __esModule: true, default: ({ content }) => <span>{content}</span> }));

const mcqs = [
  { question: 'Q one', choices: ['a1', 'b1', 'c1', 'd1'], correctIndex: 0, topic: 'T1' },
  { question: 'Q two', choices: ['a2', 'b2', 'c2', 'd2'], correctIndex: 1, topic: 'T2' },
];

let container;
let root;
beforeEach(() => { localStorage.clear(); container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container); });
afterEach(() => { act(() => root.unmount()); container.remove(); });
const mount = (props) => act(() => root.render(<MCQSet mcqs={mcqs} {...props} />));
const choice = (label) => container.querySelector(`button[aria-label="${label}"]`);

it('keeps answers across a remount and reopens at the first unanswered question', () => {
  mount({ saveKey: 'm1' });
  act(() => choice('B. b1').click());
  act(() => root.unmount());
  root = createRoot(container);
  mount({ saveKey: 'm1' });
  expect(container.textContent).toContain('Question 2 of 2');
  expect(choice('B. b1').disabled).toBe(true);
});

it('stores nothing without a saveKey', () => {
  mount({});
  act(() => choice('A. a1').click());
  expect(localStorage.length).toBe(0);
});
