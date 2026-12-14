/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import ErrorBoundary from './ErrorBoundary';

jest.mock('../utils/errorLogger', () => ({ __esModule: true, default: { report: jest.fn() } }));

function Boom() { throw new Error('boom'); }

beforeAll(() => { global.IS_REACT_ACT_ENVIRONMENT = true; });

it('clears the crash screen when the page path changes', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  const container = document.createElement('div');
  const root = createRoot(container);
  const show = (path, child) => act(() => { root.render(<ErrorBoundary resetKey={path}>{child}</ErrorBoundary>); });

  show('/flashcards', <Boom />);
  expect(container.textContent).toMatch(/something went wrong/i);

  show('/flashcards', <p>Fine</p>);
  expect(container.textContent).toMatch(/something went wrong/i);

  show('/grader', <p>Fine</p>);
  expect(container.textContent).toBe('Fine');

  act(() => root.unmount());
  console.error.mockRestore();
});
