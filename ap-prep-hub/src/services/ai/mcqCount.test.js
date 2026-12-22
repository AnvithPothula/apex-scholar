import { mcqCount, parseMcqArray, wantsNewQuestions } from './mcqGenerator';

jest.mock('../geminiService', () => ({}));
jest.mock('../../components/tutors/MCQCard.jsx', () => () => null); // its markdown deps are ESM

test('Practice MCQ asks for 10 unless the student names a number', () => {
  expect(mcqCount('give me practice questions on photosynthesis')).toBe(10);
  expect(mcqCount('unit 3 questions')).toBe(10);
  expect(mcqCount('APUSH period 5 questions')).toBe(10);
  expect(mcqCount('I want two hard unit questions')).toBe(2);
  expect(mcqCount('5 more MCQs on kinematics')).toBe(5);
  expect(mcqCount('give me 50 questions')).toBe(20);
});

test.each([
  ['give me another question', 1], ['one more', 1], ['a question on osmosis', 1], ['just one', 1],
  ['a harder one', 1], ['another on mitosis', 1], ['5 more', 5], ['two more please', 2],
  ['give me 5 on osmosis', 5], ['another 5', 5], ['another set', 10], ['more', 10], ['osmosis', 10],
  ['another set of questions on unit 2', 10], ['Create 10 questions on Unit 1: Chemistry of Life', 10],
])('"%s" asks for %i', (text, n) => expect(mcqCount(text)).toBe(n));

test.each([
  ['why is that the answer?', false], ['In question 3, why is choice B wrong?', false], ['explain question 3', false],
  ["I don't get number 2", false], ['how do you get question 3?', false], ['thanks', false],
  ['give me 5 more', true], ['another one', true], ['more', true], ['osmosis', true], ['quiz me on unit 2', true],
  ['can you give me more questions?', true], ['harder ones please', true], ['5 questions on glycolysis', true],
  ['next', true], ['I want 5 questions on enzymes', true], ['can I get 5 more?', true], ['Answer only part a, one line', false],
  ['why are there 2 more electrons?', false], ['I need help with this one', false], ['write out the question again', false], ['what about a harder one?', true],
])('after a set, "%s" wants new questions: %s', (text, want) => expect(wantsNewQuestions(text)).toBe(want));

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

describe('splitMcqReply', () => {
  const { splitMcqReply } = require('./mcqGenerator');
  const json = '[{"question":"Q?","choices":["a","b","c","d"],"correctIndex":0}]';
  it('finds the questions in a bare or fenced reply and keeps the prose', () => {
    expect(splitMcqReply(json)).toEqual({ json, prose: '' });
    expect(splitMcqReply(`Osmosis is...\n\n\`\`\`java\nint x;\n\`\`\`\n\n\`\`\`json\n${json}\n\`\`\`\nGood luck!`))
      .toEqual({ json, prose: 'Osmosis is...\n\n```java\nint x;\n```\n\n\nGood luck!' });
    expect(splitMcqReply(`\`\`\`json\n${json}`).json).toBe(json); // cut off before the closing fence
  });
  it('leaves other code alone', () => {
    expect(splitMcqReply('```json\n{"question": 1}\n```')).toBeNull();
    expect(splitMcqReply('Plain text')).toBeNull();
  });
});
