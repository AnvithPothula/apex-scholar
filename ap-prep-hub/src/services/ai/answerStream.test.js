/**
 * @jest-environment node
 */
import { ReadableStream } from 'stream/web';
import { TextEncoder, TextDecoder } from 'util';
import { readAnswerStream, anySignal, cutOffReason } from './answerStream';

// This Jest's environments predate the web stream globals the browser has.
global.TextDecoder = global.TextDecoder || TextDecoder;

const sse = (...chunks) => new ReadableStream({
  start(c) { chunks.forEach((x) => c.enqueue(new TextEncoder().encode(x))); c.close(); },
});
const ev = (text, finish) => `data: ${JSON.stringify({ candidates: [{ content: { parts: [{ text }] }, ...(finish ? { finishReason: finish } : {}) }] })}\r\n\r\n`;

test('reads an answer split across chunks, reporting progress', async () => {
  const seen = [];
  const whole = ev('Water is ') + ev('polar.', 'STOP');
  const data = await readAnswerStream(sse(whole.slice(0, 30), whole.slice(30)), { onDelta: (t) => seen.push(t) });
  expect(data.candidates[0].content.parts[0].text).toBe('Water is polar.');
  expect(data.candidates[0].finishReason).toBe('STOP');
  expect(seen[seen.length - 1]).toBe('Water is polar.');
});

test('a stop keeps what already arrived', async () => {
  const ctrl = new AbortController();
  let pull = 0;
  const body = new ReadableStream({
    pull(c) {
      pull += 1;
      if (pull === 1) c.enqueue(new TextEncoder().encode(ev('Half an ')));
      else { ctrl.abort(); c.error(Object.assign(new Error('aborted'), { name: 'AbortError' })); }
    },
  });
  const data = await readAnswerStream(body, { signal: ctrl.signal, onDelta: () => {} });
  expect(data.candidates[0].content.parts[0].text).toBe('Half an ');
  expect(data.candidates[0].finishReason).toBe('STOPPED');
});

test('anySignal aborts when either input does', () => {
  const a = new AbortController();
  const b = new AbortController();
  const s = anySignal([a.signal, b.signal]);
  b.abort();
  expect(s.aborted).toBe(true);
});

test('an answer that stops part way counts as cut off', async () => {
  const blocked = await readAnswerStream(sse(ev('To write', 'RECITATION')));
  expect(cutOffReason(blocked)).toBe('RECITATION');
  const dropped = await readAnswerStream(sse(ev('To write')));
  expect(cutOffReason(dropped)).toBe('ENDED');
  expect(cutOffReason(await readAnswerStream(sse(ev('Done.', 'STOP'))))).toBe('');
  expect(cutOffReason(await readAnswerStream(sse(ev('Long', 'MAX_TOKENS'))))).toBe('');
});
