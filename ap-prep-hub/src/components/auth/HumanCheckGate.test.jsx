/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import HumanCheckGate from './HumanCheckGate';

const mockUpdateDoc = jest.fn(async () => {});
jest.mock('../../config/firestoreLazy', () => ({
  loadFirestore: async () => ({ db: 'db', doc: (...p) => p.join('/'), updateDoc: mockUpdateDoc }),
}));
jest.mock('../../config/firebase', () => ({ auth: { currentUser: null } }));
// Stand-in widget: a button that "passes" the check.
jest.mock('./HumanCheck', () => function MockCheck({ onChange }) {
  return <button type="button" data-testid="pass" onClick={() => onChange(true, global.mockToken)}>pass</button>;
});

let container;
let root;
const realLocation = window.location;
beforeAll(() => { global.IS_REACT_ACT_ENVIRONMENT = true; });
beforeEach(() => {
  global.mockToken = 'tok';
  delete window.location;
  window.location = { reload: jest.fn() };
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  window.location = realLocation;
});

const continueBtn = () => [...container.querySelectorAll('button')].find((b) => b.textContent === 'Continue');

test('a new Google account must pass the check and accept the terms', async () => {
  await act(async () => root.render(<HumanCheckGate user={{ uid: 'g1', needsHumanCheck: true }} onSignOut={() => {}} />));
  expect(continueBtn().disabled).toBe(true);
  act(() => container.querySelector('[data-testid="pass"]').click());
  expect(continueBtn().disabled).toBe(true); // terms still unticked
  act(() => container.querySelector('input[type="checkbox"]').click());
  expect(continueBtn().disabled).toBe(false);
  await act(async () => continueBtn().click());
  expect(mockUpdateDoc).toHaveBeenCalledWith('db/users/g1', expect.objectContaining({ needsHumanCheck: false, termsAcceptedAt: expect.any(String) }));
  expect(window.location.reload).toHaveBeenCalled();
});

test('a flagged account whose widget failed is told why instead of passing', async () => {
  global.mockToken = undefined; // the real widget fails open as onChange(true) with no token
  await act(async () => root.render(<HumanCheckGate user={{ uid: 'f1', humanCheckRequired: true }} onSignOut={() => {}} />));
  expect(container.querySelector('input[type="checkbox"]')).toBeNull(); // no terms box on this path
  act(() => container.querySelector('[data-testid="pass"]').click());
  await act(async () => continueBtn().click());
  expect(container.querySelector('[role="alert"]').textContent).toMatch(/couldn't load/);
  expect(window.location.reload).not.toHaveBeenCalled();
});
