import { historyContents, fileParts } from './tutorHistory';

const q = (n) => ({ question: `Stem ${n}`, choices: [`a${n}`, `b${n}`, `c${n}`, `d${n}`], correctIndex: 2 });
const user = (content, files) => ({ id: content, type: 'user', content, files });
const ai = (content) => ({ id: content, type: 'ai', content });
const set = { id: 's1', type: 'ai', content: 'Stem 1', responseType: 'mcq', mcqs: [q(1), q(2), q(3)] };
const textOf = (r) => r.contents.map((c) => c.parts.map((p) => p.text || '[data]').join('\n')).join('\n---\n');

test('a follow-up about question 3 carries its choices, key and the pick', () => {
  const t = textOf(historyContents([user('quiz'), set], { picksFor: () => ({ 2: 1 }) }));
  expect(t).toContain('Question 3: Stem 3\nA. a3\nB. b3');
  expect(t).toContain('Correct answer: C. The student picked B (wrong).');
  expect(t).toContain('has not answered this one yet');
});

test('the current set stays after a long talk about it', () => {
  const chat = Array.from({ length: 20 }, (_, i) => (i % 2 ? ai(`r${i}`) : user(`u${i}`)));
  const r = historyContents([set, ...chat]);
  expect(r.contents).toHaveLength(13);
  expect(r.contents[0].parts[0].text).toContain('Question 3');
});

test('the newest attachment is sent again, and a lost one is admitted', () => {
  const thread = [user('part a?', [{ id: 'f1', name: 'hw.png' }]), ai('ans')];
  const files = new Map([['f1', { name: 'hw.png', mimeType: 'image/png', data: 'AAAA' }]]);
  const r = historyContents(thread, { files });
  expect(r.reusedFiles).toBe(true);
  expect(r.contents[0].parts[1].inline_data).toEqual({ mime_type: 'image/png', data: 'AAAA' });
  const gone = historyContents(thread);
  expect(gone.reusedFiles).toBe(false);
  expect(textOf(gone)).toContain('Never guess what it says');
});

test('a PDF read as text says when it was cut short', () => {
  expect(fileParts({ name: 'n.pdf', content: 'abc', cutShort: 'Only pages 1-60 of 90 are included.' })[0].text)
    .toContain('Only pages 1-60 of 90');
});
