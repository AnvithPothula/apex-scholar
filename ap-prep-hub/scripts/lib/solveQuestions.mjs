/**
 * Solves multiple-choice questions without showing the stored key, to catch
 * wrong ones. audit-bank-keys uses it on the bank, seed-question-bank on new
 * questions before they are saved.
 */
import { BudgetExhaustedError } from './geminiPool.mjs';

export const SOLVERS = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-4-hydrogen', 'gemini-3-flash-preview', 'gemini-2.5-flash'];
export const BATCH = 6;

export async function solve(pool, items, avoid) {
  const prompt = `You are checking AP exam multiple-choice questions. Solve each one yourself, carefully and step by step, then judge every choice on its own, as if the others were not there. Two equal values, or two statements that both hold, are both correct. On a "best" or "most likely" question only the best choice is correct.

Return ONLY a JSON array, one object per question, in order:
[{"i": 0, "work": "<your solution in at most 25 words>", "correct": [<0-based index of every correct choice; empty if none is>], "correct_value": "<the right answer in a few words>"}]

${items.map((q, i) => `QUESTION ${i}: ${q.question}\n${q.choices.map((c, j) => `  ${j}) ${c}`).join('\n')}`).join('\n\n')}`;
  try {
    const { json, model } = await pool.call({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0, responseMimeType: 'application/json' },
    }, { avoid });
    const text = json?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    const arr = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1));
    return Array.isArray(arr) ? { model, verdicts: arr } : null;
  } catch (e) {
    if (e instanceof BudgetExhaustedError) throw e;
    return null; // a garbled reply
  }
}

/** The questions whose key a blind solve agrees with. Unsolved ones are left out too. */
export async function withCheckedKeys(pool, questions, avoid) {
  const kept = [];
  for (let b = 0; b < questions.length; b += BATCH) {
    const chunk = questions.slice(b, b + BATCH);
    const r = (await solve(pool, chunk, avoid)) || (await solve(pool, chunk, avoid)); // one more try after a garbled reply
    const answers = new Map((r?.verdicts || []).map((v) => [Number(v?.i), v?.correct]));
    kept.push(...chunk.filter((q, i) => {
      const correct = answers.get(i);
      return Array.isArray(correct) && correct.length === 1 && Number(correct[0]) === q.correctAnswer;
    }));
  }
  return kept;
}
