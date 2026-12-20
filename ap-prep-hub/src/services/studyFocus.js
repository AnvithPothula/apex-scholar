/**
 * What to work on next, and what to fix before it.
 *
 * Two parts of docs/research/adaptive-learning-plan.md that need no response
 * data from other students:
 *
 *   - the prerequisite graph (idea 4): "Unit 5 is weak because Unit 2 never
 *     landed" instead of sending the student to drill Unit 5 again;
 *   - exam-weighted allocation (idea 5): gap x exam weight x time left, so a
 *     weak 20% unit outranks an equally weak 6% one.
 */
import { subjectName } from '../constants/subjects';
import { getCurriculumData, resolveSubjectKey } from '../constants/curriculum';
import { getCurrentYearExamDates, sittingFor } from '../constants/apExamDates';
import { focusArea } from './mastery';

/**
 * Unit -> the units it directly builds on. Taken from the "Developing
 * Understanding" and "Building the Practices" pages of each CED, plus the few
 * links the content itself forces (no derivative rules without limits).
 *
 * Courses whose units are periods, genres or themes (the histories, art
 * history, English, languages, government, CSP) are left out on purpose: you
 * can do well on the Cold War without the Reformation, and a made-up
 * dependency sends a student to the wrong place.
 */
const MECHANICS = { 2: [1], 3: [2], 4: [2], 5: [2], 6: [3, 4, 5], 7: [2, 3] };
const CALCULUS = { 2: [1], 3: [2], 4: [2, 3], 5: [2, 3], 6: [1, 3], 7: [3, 6], 8: [6] };
export const PREREQUISITES = {
  'AP Biology': { 2: [1], 3: [2], 4: [2], 5: [4], 6: [1], 7: [5] },
  'AP Calculus AB': CALCULUS,
  'AP Calculus BC': { ...CALCULUS, 9: [3, 6], 10: [1, 6] },
  'AP Chemistry': { 2: [1], 3: [2], 4: [3], 5: [4], 6: [4], 7: [4, 5], 8: [7], 9: [6, 7] },
  'AP Computer Science A': { 2: [1], 3: [1, 2], 4: [2] },
  'AP Cybersecurity': { 2: [1], 3: [2] },
  'AP Environmental Science': { 2: [1], 3: [1] },
  'AP Human Geography': { 4: [2, 3], 7: [5] },
  'AP Macroeconomics': { 2: [1], 3: [2], 4: [2], 5: [2, 3, 4], 6: [1, 4] },
  'AP Microeconomics': { 2: [1], 3: [2], 4: [3], 5: [3], 6: [2] },
  'AP Music Theory': { 2: [1], 3: [2], 4: [3], 5: [4], 6: [4], 7: [5], 8: [4] },
  'AP Physics 1: Algebra-Based': { ...MECHANICS, 8: [2, 3] },
  'AP Physics 2: Algebra-Based': { 11: [10], 12: [10, 11], 15: [14] },
  'AP Physics C: Mechanics': MECHANICS,
  'AP Physics C: Electricity and Magnetism': { 9: [8], 10: [8, 9], 11: [9, 10], 12: [8], 13: [11, 12] },
  'AP Precalculus': { 2: [1], 3: [1] },
  'AP Psychology': { 2: [1], 5: [1] },
  'AP Statistics': { 2: [1], 3: [2], 4: [3], 5: [4] },
};

const MIN_ANSWERS = 3; // same bar as a topic showing up on Progress
const WEAK_BELOW = 0.6; // same line focusArea uses

const unitNumber = (name) => Number(/^Unit (\d+)\b/.exec(name || '')?.[1]) || null;

/** The course unit a logged label belongs to: the unit itself, or the unit listing that topic. */
export function unitFor(label, units = []) {
  const n = unitNumber(label);
  return units.find((u) => u.name === label || (n && unitNumber(u.name) === n))
    || units.find((u) => (u.topics || []).includes(label)) || null;
}

/** Every unit `n` rests on, directly or not, earliest first. */
export function buildsOn(subject, n) {
  const graph = PREREQUISITES[subjectName(subject)] || {};
  const seen = new Set();
  const walk = (k) => (graph[k] || []).forEach((p) => { if (!seen.has(p)) { seen.add(p); walk(p); } });
  walk(n);
  return [...seen].sort((a, b) => a - b);
}

/**
 * The unit to fix before `focus`, or null when there's nothing to say: the
 * earliest one it rests on that the student is also weak in. With no weak one,
 * a direct prerequisite they've never been tested on (`untested`), since that
 * gap can't be ruled out.
 */
export function startWith(focus, responses = [], units = []) {
  const n = unitNumber(unitFor(focus?.label, units)?.name);
  if (!n) return null;
  const subject = subjectName(focus.subject);
  const tally = new Map();
  for (const r of responses) {
    // A skip says nothing about whether the earlier unit landed.
    if (!r || r.skipped || typeof r.correct !== 'boolean' || subjectName(r.subject) !== subject) continue;
    const u = unitNumber(unitFor(r.unit, units)?.name);
    if (!u) continue;
    const t = tally.get(u) || { right: 0, total: 0 };
    t.total += 1;
    if (r.correct) t.right += 1;
    tally.set(u, t);
  }
  const named = (k) => units.find((u) => unitNumber(u.name) === k)?.name;
  for (const k of buildsOn(subject, n)) {
    const t = tally.get(k);
    if (named(k) && t?.total >= MIN_ANSWERS && t.right / t.total < WEAK_BELOW) {
      return { subject, label: named(k), accuracy: Math.round((t.right / t.total) * 100), count: t.total };
    }
  }
  const untested = (PREREQUISITES[subject]?.[n] || []).find((k) => named(k) && !(tally.get(k)?.total >= MIN_ANSWERS));
  return untested ? { subject, label: named(untested), untested: true } : null;
}

/** Midpoint of "10-15%" or "~4%"; null for units the CED gives no share. */
export function examShare(weight) {
  const m = /^~?(\d+)(?:\s*[-–]\s*(\d+))?%$/.exec(String(weight || '').trim());
  return m ? (Number(m[1]) + Number(m[2] || m[1])) / 2 : null;
}

/**
 * How much an area matters: its unit's exam share against the course's average
 * unit, times how soon the exam is. 1 = average or unknown, before time.
 * In December every course is about equally far off; in May the next exam wins.
 */
export function importance(area, units = [], { late = false, now = new Date() } = {}) {
  const shares = units.map((u) => examShare(u.weight)).filter((x) => x !== null);
  const unit = unitFor(area.label, units);
  const share = examShare(unit?.weight);
  const average = shares.reduce((a, b) => a + b, 0) / (shares.length || 1);
  let w = share !== null ? share / average : 1;
  if (/not assessed/i.test(unit?.weight || '')) w = 0.1;
  const exam = getCurrentYearExamDates()[subjectName(area.subject)];
  if (!exam) return w / 150;
  const days = (new Date(`${sittingFor(exam, late).date}T23:59:59`) - now) / 86400000;
  return days < 0 ? w / 10000 : w / (14 + days);
}

/**
 * focusArea, weighted by the exam, with `start` (see startWith) attached.
 * Loads the curriculum of only the courses that could win.
 */
export async function studyFocus(masteries = [], subjects = [], responses = [], lateSubjects = []) {
  const names = [...new Set([
    ...masteries.filter((m) => m.weakAreas?.length).map((m) => m.subject),
    ...subjects.filter((s) => s.topics?.length).map((s) => s.name),
  ])];
  const units = new Map(await Promise.all(
    names.map(async (s) => [subjectName(s), (await getCurriculumData(s).catch(() => null))?.units || []]),
  ));
  const unitsOf = (s) => units.get(subjectName(s)) || [];
  const focus = focusArea(masteries, subjects, (a) => importance(a, unitsOf(a.subject), {
    late: lateSubjects.includes(resolveSubjectKey(a.subject)),
  }));
  return focus && { ...focus, start: startWith(focus, responses, unitsOf(focus.subject)) };
}
