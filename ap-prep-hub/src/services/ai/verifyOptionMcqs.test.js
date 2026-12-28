import { parseMcqArray, verifyMcqs, verifyOptionMcqs } from './mcqGenerator';
import geminiService from '../geminiService';

jest.mock('../geminiService', () => ({ __esModule: true, default: {} }));

describe('verifyOptionMcqs', () => {
  const mcq = (key, extra = {}) => ({
    type: 'mcq', question: `Q${key}`,
    options: [0, 1, 2, 3].map((i) => ({ text: `opt${i}`, correct: i === key })), ...extra,
  });

  it('drops multiple-choice questions the checker disagrees with, keeps everything else', async () => {
    const qs = [mcq(1), { type: 'frq', question: 'essay' }, mcq(3, { stimulus: 'A long source passage' })];
    let seen;
    const verify = async ({ mcqs }) => { seen = mcqs; return mcqs.filter((m) => m.i !== 0); };
    const out = await verifyOptionMcqs({ subjectName: 'AP Biology', questions: qs, verify });
    expect(out).toEqual([qs[1], qs[2]]);
    expect(seen.map((m) => m.correctIndex)).toEqual([1, 3]);
    expect(seen[1].question).toContain('Source: A long source passage');
    expect(seen[1].choices).toEqual(['opt0', 'opt1', 'opt2', 'opt3']);
  });

  it('skips the call entirely when there is nothing to check', async () => {
    const verify = jest.fn();
    const qs = [{ type: 'saq', question: 'x' }];
    expect(await verifyOptionMcqs({ subjectName: 's', questions: qs, verify })).toBe(qs);
    expect(verify).not.toHaveBeenCalled();
  });

  it('checks the numeric key on string options and drops a question with no key', async () => {
    const qs = [
      { type: 'mcq', question: 'Q', options: ['a', 'b', 'c', 'd'], correctAnswer: 2 },
      { type: 'mcq', question: 'R', options: ['a', 'b', 'c', 'd'], correctAnswer: -1 },
    ];
    let seen;
    const verify = async ({ mcqs }) => { seen = mcqs; return mcqs; };
    const out = await verifyOptionMcqs({ subjectName: 'AP Biology', questions: qs, verify });
    expect(seen.map((m) => m.correctIndex)).toEqual([2]);
    expect(out).toEqual([qs[0]]);
  });
});

it('verifyMcqs drops a question with two true choices or a different answer', async () => {
  const mcqs = [0, 1, 2, 3].map((n) => ({ question: `Q${n}`, choices: ['a', 'b', 'c', 'd'], correctIndex: 2 }));
  const v = (i, verdicts, answer = 2) => ({ i, work: 'x', verdicts, answer, confident: true });
  geminiService.generateContent = async () => JSON.stringify([
    v(0, ['false', 'false', 'true', 'false']),
    v(1, ['false', 'true: IVT', 'true: MVT', 'false']),
    v(2, ['true', 'false', 'false', 'false'], 0),
    { i: 3, answer: 2, confident: true },
  ]);
  expect(await verifyMcqs({ subjectName: 'AP Calculus AB', mcqs })).toEqual([mcqs[0], mcqs[3]]);
});

it('shows the worked solution under the right choice and drops a question whose maths did not work out', () => {
  const q = { question: 'How fast is the water rising?', work: 'So $\\frac{dh}{dt} = \\frac{2}{\\pi}$.', choices: ['2/pi', '8/pi', 'pi/2', '4pi'], correctIndex: 0, explanations: ['Correct.', 'b', 'c', 'd'] };
  const [m] = parseMcqArray(JSON.stringify([q]));
  expect(m.choices[m.correctIndex]).toBe('2/pi');
  expect(m.explanations[m.correctIndex]).toBe(q.work);
  expect(parseMcqArray(JSON.stringify([{ ...q, work: '', explanations: ['It is 8/pi. Wait, checking math: 8/pi.', 'b', 'c', 'd'] }]))).toEqual([]);
});
