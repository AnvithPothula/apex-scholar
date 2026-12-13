/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import StepReveal from './StepReveal';

let container;
let root;
beforeEach(() => { container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container); });
afterEach(() => { act(() => root.unmount()); container.remove(); });
const show = (spec) => { act(() => root.render(<StepReveal spec={spec} />)); return container.textContent; };

it('shows a one-step solution as a still block, with no step controls', () => {
  const text = show('{"title": "Area", "steps": [{"title": "Multiply", "body": "3 by 4"}], "answer": "12"}');
  expect(text).toContain('3 by 4');
  expect(text).toContain('12');
  expect(text).not.toMatch(/Step 1 of 1|steps shown|Next step/);
});

it('reveals a multi-step solution one step at a time', () => {
  const text = show('{"steps": ["one", "two"]}');
  expect(text).toContain('Step 1 of 2');
  expect(text).not.toContain('two');
});
