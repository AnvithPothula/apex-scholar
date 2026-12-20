import { PREREQUISITES, buildsOn, unitFor, startWith, examShare, importance, studyFocus } from './studyFocus';
import { getCurriculumData } from '../constants/curriculum';
import { subjectName } from '../constants/subjects';

const rows = (subject, unit, right, wrong) => [
  ...Array(right).fill({ subject, unit, correct: true }),
  ...Array(wrong).fill({ subject, unit, correct: false }),
];
const unitsOf = async (s) => (await getCurriculumData(s)).units;

describe('the prerequisite graph', () => {
  it.each(Object.entries(PREREQUISITES))('%s names real units and only points backwards', async (subject, graph) => {
    expect(subjectName(subject)).toBe(subject);
    const numbers = (await unitsOf(subject)).map((u) => Number(/^Unit (\d+)/.exec(u.name)[1]));
    for (const [unit, needs] of Object.entries(graph)) {
      expect(numbers).toContain(Number(unit));
      for (const n of needs) {
        expect(numbers).toContain(n);
        expect(n).toBeLessThan(Number(unit));
      }
    }
  });

  it('follows links all the way down', () => {
    expect(buildsOn('AP Chemistry', 4)).toEqual([1, 2, 3]);
    expect(buildsOn('AP U.S. History', 5)).toEqual([]);
  });
});

describe('startWith', () => {
  const chem = 'AP Chemistry';
  it('sends the student to the earliest weak unit underneath, counting topics toward their unit', async () => {
    const units = await unitsOf(chem);
    const focus = { subject: chem, label: 'Unit 4: Chemical Reactions' };
    const answers = [
      ...rows(chem, 'Unit 1: Atomic Structure and Properties', 9, 1),
      ...rows(chem, 'Lewis Diagrams', 1, 2), ...rows(chem, 'VSEPR and Hybridization', 0, 2), // Unit 2
      ...rows(chem, 'Unit 3: Properties of Substances and Mixtures', 1, 4),
    ];
    expect(startWith(focus, answers, units)).toEqual({
      subject: chem, label: 'Unit 2: Compound Structure and Properties', accuracy: 20, count: 5,
    });
  });

  it('names a direct prerequisite that was never tested; skips are not evidence', async () => {
    const units = await unitsOf(chem);
    const skipped = rows(chem, 'Unit 3: Properties of Substances and Mixtures', 0, 6).map((r) => ({ ...r, skipped: true }));
    expect(startWith({ subject: chem, label: 'Unit 4: Chemical Reactions' }, skipped, units))
      .toEqual({ subject: chem, label: 'Unit 3: Properties of Substances and Mixtures', untested: true });
  });

  it('stays quiet when the groundwork is solid, the course has no chain, or the label is unknown', async () => {
    const units = await unitsOf(chem);
    const solid = rows(chem, 'Unit 3: Properties of Substances and Mixtures', 5, 0);
    expect(startWith({ subject: chem, label: 'Unit 4: Chemical Reactions' }, solid, units)).toBeNull();
    expect(startWith({ subject: 'AP U.S. History', label: 'Period 5: 1844-1877' }, [], await unitsOf('AP U.S. History'))).toBeNull();
    expect(startWith({ subject: chem, label: 'Multiple choice' }, [], units)).toBeNull();
  });

  it('does not mistake Unit 1 for Unit 10', async () => {
    const units = await unitsOf('AP Calculus BC');
    expect(unitFor('Unit 10: Infinite Sequences and Series', units).name).toMatch(/^Unit 10/);
    expect(unitFor('Unit 1', units).name).toMatch(/^Unit 1:/);
  });
});

describe('exam weighting', () => {
  it('reads CED shares and ignores text that is not one', () => {
    expect(examShare('10-15%')).toBe(12.5);
    expect(examShare('~4%')).toBe(4);
    expect(examShare('no unit weighting')).toBeNull();
    expect(examShare('poetry units 2, 5, 8 together: 36-45%')).toBeNull();
  });

  it('puts the next exam first in May, and a finished one last', () => {
    const at = (subject, now) => importance({ subject, label: 'x' }, [], { now: new Date(now) });
    // Biology is May 3, 2027.
    expect(at('AP Biology', '2027-05-02')).toBeGreaterThan(at('AP Biology', '2027-04-01'));
    expect(at('AP Biology', '2027-05-06')).toBeLessThan(at('AP Biology', '2026-12-19') / 10);
  });

  it('picks the heavier of two similarly weak units, and attaches where to start', async () => {
    const chem = 'AP Chemistry';
    const topic = (unit, right, total) => ({ unit, right, total });
    const subjects = [{ name: chem, topics: [
      topic('Unit 1: Atomic Structure and Properties', 4, 10), // 8% of the exam
      topic('Unit 3: Properties of Substances and Mixtures', 5, 10), // 20%
    ] }];
    const focus = await studyFocus([], subjects, rows(chem, 'Unit 1: Atomic Structure and Properties', 4, 6));
    expect(focus.label).toBe('Unit 3: Properties of Substances and Mixtures');
    expect(focus.start.label).toBe('Unit 1: Atomic Structure and Properties');
    expect(await studyFocus([], [], [])).toBeNull();
  });
});
