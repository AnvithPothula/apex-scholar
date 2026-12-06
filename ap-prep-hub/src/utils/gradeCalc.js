/**
 * Grade math for the Schoology grade calculator.
 *
 * Schoology's default: each category is total points (earned / possible), and
 * the course grade is the weighted mean of the categories that have graded
 * work, re-normalised over those weights. A course with no category weights is
 * total points across everything. Excused work (exception 1) and ungraded work
 * don't count; missing work (exception 3) counts as zero.
 */

/** An item counts when it has a score (or is marked missing) and isn't excused. */
const counts = (it) => it.exception !== 1 && it.max > 0 && (it.score != null || it.exception === 3);
const earned = (it) => (it.score == null ? 0 : it.score);

/**
 * categories: [{ id, title, weight }]; items: [{ categoryId, score, max, exception }].
 * Returns { pct, categories: [{ id, title, weight, pct, earned, possible }] }, pct null when nothing is graded.
 */
export function courseGrade(categories, items) {
  const cats = categories.map((c) => {
    const mine = items.filter((it) => String(it.categoryId) === String(c.id) && counts(it));
    const possible = mine.reduce((n, it) => n + it.max, 0);
    const got = mine.reduce((n, it) => n + earned(it), 0);
    return { ...c, earned: got, possible, pct: possible ? (got / possible) * 100 : null };
  });
  const weighted = cats.some((c) => Number(c.weight) > 0);
  if (!weighted) {
    const all = items.filter(counts);
    const possible = all.reduce((n, it) => n + it.max, 0);
    return { pct: possible ? (all.reduce((n, it) => n + earned(it), 0) / possible) * 100 : null, categories: cats };
  }
  const graded = cats.filter((c) => c.pct != null && Number(c.weight) > 0);
  const w = graded.reduce((n, c) => n + Number(c.weight), 0);
  return { pct: w ? graded.reduce((n, c) => n + c.pct * Number(c.weight), 0) / w : null, categories: cats };
}

/** Letter for a percentage from a Schoology scale's levels ({ grade, cutoff }). */
export function letterFor(pct, levels) {
  if (pct == null || !Array.isArray(levels) || !levels.length) return null;
  const sorted = [...levels].sort((a, b) => Number(b.cutoff) - Number(a.cutoff));
  return (sorted.find((l) => pct >= Number(l.cutoff)) || sorted[sorted.length - 1]).grade;
}

/**
 * One course per section from Schoology's /users/me/grades, using its most
 * recent grading period. `sectionNames` maps section id -> course name.
 */
export function buildCourses(gradesSections, { sectionNames = {} } = {}) {
  return (gradesSections || []).map((s) => {
    const latest = (p) => Math.max(0, ...(p.assignment || []).map((a) => Number(a.timestamp) || 0));
    const period = [...(s.period || [])].sort((a, b) => latest(b) - latest(a))[0];
    if (!period) return null;
    const final = (s.final_grade || []).find((f) => f.period_id === period.period_id);
    const items = (period.assignment || []).map((a) => ({
      id: String(a.assignment_id),
      categoryId: String(a.category_id),
      score: a.grade == null || a.grade === '' ? null : Number(a.grade),
      max: Number(a.max_points) || 0,
      exception: Number(a.exception) || 0,
    }));
    return {
      id: String(s.section_id),
      name: sectionNames[s.section_id] || 'Class',
      period: period.period_title || '',
      schoologyPct: final?.grade != null && final.grade !== '' ? Number(final.grade) : null,
      scaleId: final?.scale_id != null ? String(final.scale_id) : null,
      categories: (s.grading_category || []).map((c) => ({ id: String(c.id), title: c.title, weight: Number(c.weight) || 0 })),
      items,
    };
  }).filter(Boolean);
}
