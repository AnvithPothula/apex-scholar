/**
 * @jest-environment node
 */
const { tooMany } = require('../../netlify/functions/feedback');

// A stand-in Firestore: one doc per id, transactions run inline.
const fakeDb = () => {
  const docs = new Map();
  return {
    docs,
    collection: () => ({ doc: (id) => ({ id }) }),
    runTransaction: async (fn) => fn({
      get: async (ref) => ({ exists: docs.has(ref.id), data: () => docs.get(ref.id) }),
      set: (ref, data) => docs.set(ref.id, data),
    }),
  };
};

test('allows twenty in ten minutes, refuses the next, and allows again later', async () => {
  const db = fakeDb();
  const t0 = 1_800_000_000_000;
  for (let i = 0; i < 20; i++) expect(await tooMany(db, '203.0.113.7', t0 + i)).toBe(false);
  expect(await tooMany(db, '203.0.113.7', t0 + 30)).toBe(true);
  expect(await tooMany(db, 'someone-else', t0 + 30)).toBe(false);
  expect(await tooMany(db, '203.0.113.7', t0 + 11 * 60 * 1000)).toBe(false);
});

test('stores a hash, never the IP, and fails open if the counter breaks', async () => {
  const db = fakeDb();
  await tooMany(db, '203.0.113.7');
  expect([...db.docs.keys()].join('')).not.toContain('203.0.113.7');
  expect(await tooMany({ collection: () => { throw new Error('down'); } }, 'x')).toBe(false);
});

test('refuses a request with no Origin header (not from a browser)', async () => {
  const { handler } = require('../../netlify/functions/feedback');
  const res = await handler({ httpMethod: 'POST', headers: {}, body: '{}' });
  expect(res.statusCode).toBe(403);
  const ok = await handler({ httpMethod: 'OPTIONS', headers: { origin: 'http://localhost:3000' } });
  expect(ok.statusCode).toBe(204);
});
