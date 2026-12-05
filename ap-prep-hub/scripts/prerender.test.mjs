// npm run test:scripts  (Jest only covers src/)
import test from 'node:test';
import assert from 'node:assert/strict';
import { indexNow } from './prerender.mjs';

test('indexNow sends only pages changed in the last two days', async () => {
  const sent = [];
  globalThis.fetch = async (url, init) => { sent.push(JSON.parse(init.body)); return { status: 200 }; };
  const now = Date.parse('2026-12-05');
  await indexNow([
    { loc: 'https://apex-scholar.com/new', d: '2026-12-04' },
    { loc: 'https://apex-scholar.com/old', d: '2026-11-01' },
    { loc: 'https://apex-scholar.com/undated' },
  ], now);
  assert.deepEqual(sent[0].urlList, ['https://apex-scholar.com/new', 'https://apex-scholar.com/undated']);
  assert.equal(sent[0].keyLocation, `https://apex-scholar.com/${sent[0].key}.txt`);
});

test('indexNow never throws when the network fails', async () => {
  globalThis.fetch = async () => { throw new Error('offline'); };
  await indexNow([{ loc: 'https://apex-scholar.com/x', d: '2026-12-05' }], Date.parse('2026-12-05'));
});
