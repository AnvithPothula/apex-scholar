import { courseGrade, letterFor, buildCourses } from './gradeCalc';

const it_ = (categoryId, score, max, exception = 0) => ({ categoryId, score, max, exception });

describe('courseGrade', () => {
  test('weights categories and skips empty ones (20/80 -> 98)', () => {
    const cats = [{ id: 'f', weight: 20 }, { id: 's', weight: 80 }, { id: 'x', weight: 10 }];
    const r = courseGrade(cats, [it_('f', 10, 10), it_('s', 39, 40)]);
    expect(r.pct).toBeCloseTo(98, 5); // x has no graded work, so 20/80 re-normalise
    expect(r.categories.find((c) => c.id === 's').pct).toBeCloseTo(97.5, 5);
  });

  test('no weights: total points; excused out, missing in as zero, ungraded out', () => {
    const cats = [{ id: 'a', weight: 0 }, { id: 'b', weight: 0 }];
    const items = [it_('a', 9, 10), it_('b', 5, 10, 1), it_('b', null, 10, 3), it_('a', null, 20)];
    expect(courseGrade(cats, items).pct).toBeCloseTo(45, 5); // 9 / 20
  });

  test('nothing graded -> null', () => {
    expect(courseGrade([{ id: 'a', weight: 50 }], []).pct).toBeNull();
  });
});

test('letterFor picks the highest cutoff reached', () => {
  const levels = [{ grade: 'F', cutoff: 0 }, { grade: 'B', cutoff: 83 }, { grade: 'A', cutoff: 93 }];
  expect(letterFor(95, levels)).toBe('A');
  expect(letterFor(92.9, levels)).toBe('B');
  expect(letterFor(10, levels)).toBe('F');
  expect(letterFor(null, levels)).toBeNull();
});

test('buildCourses uses the latest period and its Schoology grade', () => {
  const [c] = buildCourses([{
    section_id: '7',
    period: [
      { period_id: 'p1', period_title: 'Q1', assignment: [{ assignment_id: 1, grade: 5, max_points: 10, category_id: 3, timestamp: 100 }] },
      { period_id: 'p2', period_title: 'Q2', assignment: [{ assignment_id: 2, grade: 8, max_points: 10, category_id: 3, timestamp: 200, exception: 0 }] },
    ],
    final_grade: [{ period_id: 'p1', grade: 50 }, { period_id: 'p2', grade: 80, scale_id: 9 }],
    grading_category: [{ id: 3, title: 'All', weight: 0 }],
  }], { sectionNames: { 7: 'AP Bio' } });
  expect(c).toMatchObject({ id: '7', name: 'AP Bio', period: 'Q2', schoologyPct: 80, scaleId: '9' });
  expect(c.items).toEqual([{ id: '2', categoryId: '3', score: 8, max: 10, exception: 0 }]);
});
