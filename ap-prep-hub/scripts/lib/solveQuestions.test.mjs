// Run with: npm run test:scripts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BudgetExhaustedError } from './geminiPool.mjs';
import { withCheckedKeys } from './solveQuestions.mjs';

const q = (n, correctAnswer) => ({ question: `Q${n}`, choices: ['a', 'b', 'c', 'd'], correctAnswer });
const reply = (text) => ({ json: { candidates: [{ content: { parts: [{ text }] } }] }, model: 'm' });
const verdicts = (...correct) => reply(JSON.stringify(correct.map((c, i) => ({ i, correct: c }))));

test('keeps only questions whose key a blind solve agrees with', async () => {
  const prompts = [];
  const replies = [verdicts([1], [2], [], [0, 3], [3]), reply('sorry'), verdicts([0])];
  const pool = { call: async (body) => { prompts.push(body.contents[0].parts[0].text); return replies.shift(); } };
  // agrees, wrong key, nothing correct, two correct, agrees, no verdict; then a second batch, garbled once
  const kept = await withCheckedKeys(pool, [q(0, 1), q(1, 0), q(2, 0), q(3, 0), q(4, 3), q(5, 0), q(6, 0)]);
  assert.deepEqual(kept.map((x) => x.question), ['Q0', 'Q4', 'Q6']);
  assert.equal(prompts.length, 3);
  assert.ok(prompts.every((p) => !/correctAnswer|stored/i.test(p)));
});

test('running out of quota stops the run instead of dropping questions', async () => {
  const pool = { call: async () => { throw new BudgetExhaustedError('spent'); } };
  await assert.rejects(withCheckedKeys(pool, [q(0, 0)]), BudgetExhaustedError);
});
