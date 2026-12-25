import { CHARTS, ROUNDS, marks } from './ChartMatchLab';
import { ASKED, CHECKS, KINDS, PLAN, SECONDS, part, score } from './QuestionLab';
import { SCRIPTS } from './listenScripts';

const SIX = ['es', 'fr', 'de', 'it', 'zh', 'ja'];
const FIVES = Array.from({ length: 21 }, (_, i) => i * 5);
const every = (n) => (n ? every(n - 1).flatMap((v) => FIVES.map((x) => [...v, x])) : [[]]);

test('each report fits one chart only, no bar starts right, and each language has a sentence per bar', () => {
  ROUNDS.forEach(({ fit }, r) => {
    expect(marks(r, fit)).toEqual(fit.map(() => true));
    expect(marks(r, fit.map(() => 60))).toEqual(fit.map(() => false));
    SIX.forEach((id) => {
      const { rows, say } = CHARTS[id].rounds[r];
      expect([rows.length, say.length]).toEqual([fit.length, fit.length]);
      say.forEach((s) => expect(s).toHaveLength(3));
    });
  });
  expect(every(4).filter((v) => marks(1, v).every(Boolean))).toEqual([ROUNDS[1].fit]);
});

test('a bar that compares is judged against the other bar', () => {
  expect(marks(0, [75, 30, 60, 50, 10])).toEqual([true, false, true, true, true]);
  expect(marks(1, [40, 30, 20, 15])).toEqual([true, true, true, false]);
});

test('the 40-second plan moves on at 8 and 28 seconds', () => {
  expect([0, 7, 8, 27, 28, SECONDS].map(part)).toEqual([0, 0, 1, 1, 2, 2]);
  expect(PLAN).toHaveLength(CHECKS.length);
});

test('points follow rows A and B of the Q&A scoring guidelines', () => {
  const no = [false, false, false];
  expect(score([no, no, no, no])).toEqual({ task: 0, culture: 0 });
  expect(score([[true, true, false], [true, false, false], no, no])).toEqual({ task: 1, culture: 1 });
  expect(score([[true, false, false], [true, false, false], [true, true, true], no])).toEqual({ task: 2, culture: 2 });
  SIX.forEach((id) => expect(ASKED[id].ask).toHaveLength(KINDS.length));
});

test('every language has a recipe to listen to, and the four European ones an interview about free time', () => {
  SIX.forEach((id) => expect(SCRIPTS[`${id}-recipe`].lines).toHaveLength(7));
  SIX.slice(0, 4).forEach((id) => { expect(SCRIPTS[`${id}-life`].who).toHaveLength(2); expect(SCRIPTS[`${id}-life`].lines).toHaveLength(8); });
});
