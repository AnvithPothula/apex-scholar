/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import OnboardingWalkthrough from './OnboardingWalkthrough';
import { getDoc, setDoc } from 'firebase/firestore';

jest.mock('../config/firestore', () => ({ db: {} }));
const mockAuth = { user: { uid: 'u1' } }; // one object, as the real context gives
jest.mock('../contexts/AuthContext', () => ({ useAuth: () => mockAuth }));
jest.mock('firebase/firestore', () => ({ doc: jest.fn(), getDoc: jest.fn(), setDoc: jest.fn() }));

beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  // jsdom has <dialog> but not its modal methods.
  HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
});

it('opens as a modal dialog and Escape skips it for good', async () => {
  localStorage.clear();
  // CRA resets mock implementations before each test, so set them here.
  getDoc.mockResolvedValue({ exists: () => true, data: () => ({ onboardingVersion: 1, subjects: [] }) });
  setDoc.mockResolvedValue();
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => { root.render(<OnboardingWalkthrough />); });
  // The tour waits 1.2 s so the page paints first.
  await act(async () => { await new Promise((r) => setTimeout(r, 1300)); });

  const dialog = container.querySelector('dialog');
  expect(dialog.open).toBe(true);
  expect(dialog.textContent).toMatch(/A few things are new/);

  await act(async () => { dialog.dispatchEvent(new Event('cancel', { cancelable: true })); });
  expect(container.querySelector('dialog')).toBeNull();
  expect(localStorage.getItem('apex.onboarding.v2')).toBe('2');
  expect(setDoc).toHaveBeenCalledWith(undefined, expect.objectContaining({ onboardingVersion: 2 }), { merge: true });

  act(() => root.unmount());
});
