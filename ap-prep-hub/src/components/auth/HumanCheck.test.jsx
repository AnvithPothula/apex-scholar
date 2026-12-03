/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import HumanCheck from './HumanCheck';

let container;
let root;
beforeAll(() => { global.IS_REACT_ACT_ENVIRONMENT = true; });
beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => { container.remove(); delete window.turnstile; });

test('passes only after the widget says so, expires, and resets on unmount', async () => {
  let opts;
  window.turnstile = { render: jest.fn((el, o) => { opts = o; return 'w1'; }), remove: jest.fn() };
  const onChange = jest.fn();
  await act(async () => root.render(<HumanCheck onChange={onChange} />));
  expect(onChange).toHaveBeenLastCalledWith(false);
  expect(opts.sitekey).toBe('1x00000000000000000000AA'); // Cloudflare's test key outside production
  act(() => opts.callback('token'));
  expect(onChange).toHaveBeenLastCalledWith(true, 'token');
  act(() => opts['expired-callback']());
  expect(onChange).toHaveBeenLastCalledWith(false);
  await act(async () => root.unmount());
  expect(window.turnstile.remove).toHaveBeenCalledWith('w1');
  expect(onChange).toHaveBeenLastCalledWith(false);
});

test('a widget error steps aside instead of blocking sign-up', async () => {
  let opts;
  window.turnstile = { render: (el, o) => { opts = o; return 'w2'; }, remove: () => {} };
  const onChange = jest.fn();
  await act(async () => root.render(<HumanCheck onChange={onChange} />));
  act(() => opts['error-callback']());
  expect(onChange).toHaveBeenLastCalledWith(true);
  expect(container.innerHTML).toBe('');
  await act(async () => root.unmount());
});
