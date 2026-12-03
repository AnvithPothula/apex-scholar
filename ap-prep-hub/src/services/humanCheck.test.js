/**
 * netlify/functions/human-check.js: the only way to clear needsHumanCheck, so
 * it must fail closed and keep any other claims the account has.
 */
const mockSetClaims = jest.fn();
jest.mock('../../netlify/lib/firebaseAdmin', () => ({
  getAdminApp: () => ({ app: { auth: () => ({
    verifyIdToken: async (t) => {
      if (t === 'flagged') return { uid: 'f1', needsHumanCheck: true };
      if (t === 'student') return { uid: 's1' };
      throw new Error('bad token');
    },
    getUser: async () => ({ customClaims: { needsHumanCheck: true, teacher: true } }),
    setCustomUserClaims: mockSetClaims,
  }) } }),
}));

const { handler } = require('../../netlify/functions/human-check');

const call = (auth, body = { token: 'cf' }) => handler({
  httpMethod: 'POST',
  headers: { authorization: `Bearer ${auth}` },
  body: JSON.stringify(body),
});

beforeEach(() => {
  process.env.TURNSTILE_SECRET_KEY = 'test-secret';
  mockSetClaims.mockClear();
  global.fetch = jest.fn(async () => ({ json: async () => ({ success: true }) }));
});

test('clears only needsHumanCheck after Cloudflare says yes', async () => {
  const res = await call('flagged');
  expect(res.statusCode).toBe(200);
  expect(String(global.fetch.mock.calls[0][1].body)).toContain('secret=test-secret');
  expect(mockSetClaims).toHaveBeenCalledWith('f1', { teacher: true });
});

test('keeps the claim when Cloudflare says no', async () => {
  global.fetch = jest.fn(async () => ({ json: async () => ({ success: false }) }));
  expect((await call('flagged')).statusCode).toBe(403);
  expect(mockSetClaims).not.toHaveBeenCalled();
});

test('fails closed without a secret, a token or a valid sign-in', async () => {
  expect((await call('flagged', {})).statusCode).toBe(400);
  expect((await call('forged')).statusCode).toBe(401);
  delete process.env.TURNSTILE_SECRET_KEY;
  expect((await call('flagged')).statusCode).toBe(503);
  expect(mockSetClaims).not.toHaveBeenCalled();
});

test('an unflagged account passes without touching claims', async () => {
  expect((await call('student')).statusCode).toBe(200);
  expect(mockSetClaims).not.toHaveBeenCalled();
});
