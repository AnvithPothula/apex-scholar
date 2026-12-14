import { mcqCount, parseMcqArray } from './mcqGenerator';

jest.mock('../geminiService', () => ({}));
jest.mock('../../components/tutors/MCQCard.jsx', () => () => null); // its markdown deps are ESM

test('Practice MCQ asks for 10 unless the student names a number', () => {
  expect(mcqCount('give me practice questions on photosynthesis')).toBe(10);
  expect(mcqCount('a question about unit 3 questions')).toBe(10);
  expect(mcqCount('I want two hard unit questions')).toBe(2);
  expect(mcqCount('5 more MCQs on kinematics')).toBe(5);
  expect(mcqCount('give me 50 questions')).toBe(20);
});

test('a set cut off mid-question keeps the finished ones', () => {
  const q = (i) => `{"question":"Q${i}","choices":["a","b","c","d"],"correctIndex":1,"explanations":["","","",""]}`;
  expect(parseMcqArray(`[${q(1)},${q(2)}]`)).toHaveLength(2);
  expect(parseMcqArray(`[${q(1)},${q(2)},{"question":"Q3","choi`).length).toBeGreaterThanOrEqual(2);
});

test('a finished set is scored and its weakest concept comes first', () => {
  // eslint-disable-next-line global-require
  const { summarizeSet } = require('../../components/tutors/MCQSet.jsx');
  const q = (topic) => ({ question: 'q', choices: ['a', 'b'], correctIndex: 0, explanations: [], topic });
  const s = summarizeSet([q('Glycolysis'), q('ETC'), q('ETC'), q('Glycolysis')], { 0: 0, 1: 1, 2: 0, 3: 0 });
  expect(s.correct).toBe(3);
  expect(s.weak.map((t) => [t.name, t.missed])).toEqual([['ETC', [1]]]);
  expect(s.topics[0].name).toBe('ETC');
});

test('a question listing the same choice twice is dropped, not served with half its key', () => {
  const dup = '{"question":"k?","choices":["-3/2","-2/3","3/2","3/2 "],"correctIndex":2,"explanations":["a","b","c","d"]}';
  const ok = '{"question":"k?","choices":["-3/2","-2/3","3/2","2/3"],"correctIndex":2,"explanations":["a","b","c","d"]}';
  expect(parseMcqArray(`[${dup},${ok}]`)).toHaveLength(1);
});
