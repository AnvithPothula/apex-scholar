/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import VerifyEmailBanner from './VerifyEmailBanner';
import { useAuth } from '../contexts/AuthContext';

jest.mock('../contexts/AuthContext', () => ({ useAuth: jest.fn() }));

let container;
let root;
beforeAll(() => { global.IS_REACT_ACT_ENVIRONMENT = true; });
beforeEach(() => {
  sessionStorage.clear();
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => { act(() => root.unmount()); container.remove(); });

const show = async (user, extra = {}) => {
  const fns = { sendVerificationEmail: jest.fn().mockResolvedValue(), refreshEmailVerified: jest.fn().mockResolvedValue(false), ...extra };
  useAuth.mockReturnValue({ user, ...fns });
  await act(async () => root.render(<VerifyEmailBanner />));
  return fns;
};
const click = async (label) => {
  const btn = [...container.querySelectorAll('button')].find((b) => b.textContent === label);
  await act(async () => { btn.click(); });
};

test('only unverified accounts see it', async () => {
  await show({ email: 'a@b.co', emailVerified: true });
  expect(container.textContent).toBe('');
  await show(null);
  expect(container.textContent).toBe('');
  await show({ email: 'a@b.co', emailVerified: false });
  expect(container.textContent).toMatch(/Confirm your email/);
});

test('Send link sends the email and says where it went', async () => {
  const { sendVerificationEmail } = await show({ email: 'a@b.co', emailVerified: false });
  await click('Send link');
  expect(sendVerificationEmail).toHaveBeenCalledTimes(1);
  expect(container.textContent).toMatch(/Sent\. Check a@b\.co/);
});

test("I've verified before opening the link says so", async () => {
  await show({ email: 'a@b.co', emailVerified: false });
  await click("I've verified");
  expect(container.textContent).toMatch(/Not verified yet/);
});

test('hiding it lasts for the tab session', async () => {
  await show({ email: 'a@b.co', emailVerified: false });
  await act(async () => { container.querySelector('[aria-label="Hide for now"]').click(); });
  expect(container.textContent).toBe('');
  expect(sessionStorage.getItem('apex.verifyEmailDismissed')).toBe('1');
});
