/**
 * Mastery model — what the student is actually good and bad at.
 *
 * Computed from saved practice tests (users' `practiceTests` docs), which
 * already carry per-question results. Pure functions only: the caller fetches,
 * this file decides.
 *
 * Design rule: NEVER invent a weakness. An area needs MIN_SAMPLES answered
 * questions before it gets a verdict; below that it reports `insufficient` so
 * the UI can say "keep practicing" instead of guessing. (This replaces the
 * hardcoded strong/weak topic lists that used to show every user the same
 * fake "Basic Fundamentals" weakness.)
 */

import { subjectName } from '../constants/subjects';

const MIN_SAMPLES = 5;
const GREEN = 80;
const YELLOW = 60;

/** Human labels for the question-type keys used in a test's breakdown. */
const TYPE_LABELS = {
  mcq: 'Multiple choice',
  frq: 'Free response',
  saq: 'Short answer (SAQ)',
  dbq: 'Document-based (DBQ)',
  leq: 'Long essay (LEQ)',
  writing: 'Writing',
};

/**
 * A test the student opened and submitted without answering anything.
 *
 * Scoring it as 0% is arithmetically true but tells you nothing about what they
 * know — "you're weak at multiple choice" is the wrong conclusion from "you
 * didn't answer". Left in, a single abandoned test makes the app confidently
 * name a weakest area for someone who has never actually practiced.
 */
const hasValue = (v) => v !== null && v !== undefined && String(v).trim() !== '';

/**
 * Did the student actually attempt this question?
 *
 * `userAnswers` is keyed by question id. When a test has no answer map at all
 * (older docs) we fall back to counting everything, since we can't tell.
 */
export function wasAttempted(test, questionResult) {
  const answers = test && test.userAnswers;
  if (!answers || typeof answers !== 'object') return true;
  const id = questionResult && questionResult.questionId;
  if (id === undefined || id === null) return true;
  return hasValue(answers[id]) || hasValue(answers[String(id)]);
}

export function isAbandoned(test) {
  const answers = test && test.userAnswers;
  if (!answers || typeof answers !== 'object') return true;
  return !Object.values(answers).some(hasValue);
}

/** red / yellow / green, or 'insufficient' when there isn't enough evidence. */
export function levelFor(accuracy, samples, minSamples = MIN_SAMPLES) {
  if (!samples || samples < minSamples) return 'insufficient';
  if (accuracy >= GREEN) return 'green';
  if (accuracy >= YELLOW) return 'yellow';
  return 'red';
}

const pct = (correct, total) => (total ? Math.round((correct / total) * 100) : 0);

/**
 * Roll up one subject's tests into an accuracy profile.
 *
 * Areas are keyed by question type (always present) and by unit when the test
 * recorded which units it covered.
 */
/**
 * Topics with nothing right, most questions first, at most 5, as
 * "Topic (0 of 3)". A short diagnostic rarely clears MIN_SAMPLES on any one
 * topic, so weaknesses come back empty; 0 of 3 is still worth naming.
 */
export function missedTopics(topicScores = {}) {
  return Object.entries(topicScores)
    .filter(([, sc]) => sc.correct === 0 && sc.total > 0)
    .sort((a, b) => b[1].total - a[1].total)
    .map(([concept, sc]) => `${concept} (0 of ${sc.total})`)
    .slice(0, 5);
}

export function subjectMastery(subject, tests = []) {
  // An area tracks TWO different things and they must not be conflated:
  //   correct/total — POINTS, so an FRQ scoring 4/6 counts as partial credit
  //                   rather than a flat "wrong".
  //   count         — QUESTIONS, the honest measure of how much evidence we
  //                   have. A 6-point FRQ is one question, not six.
  // The old version used the saved `breakdown`, whose totals are maxPoints, and
  // then described them as "questions" — so 6 essays were reported as 36.
  const areas = new Map();
  const bump = (key, label, correct, total, count) => {
    if (!total) return;
    const a = areas.get(key) || { key, label, correct: 0, total: 0, count: 0 };
    a.correct += correct;
    a.total += total;
    a.count += count;
    areas.set(key, a);
  };

  let correct = 0;
  let total = 0;
  const apScores = [];
  let lastAt = null;
  // Tracked by date, not array position: callers pass tests newest-first
  // (getUserPracticeTests orders by createdAt desc), so the last element was
  // the OLDEST score.
  let latestAPScore = null;

  for (const t of tests) {
    if (isAbandoned(t)) continue;
    const r = t.results || {};
    const all = Array.isArray(r.questionResults) ? r.questionResults : [];

    // Only questions the student ACTUALLY ATTEMPTED are evidence. Skipping a
    // question scores 0 on the exam, but it says nothing about what they know —
    // counting it as "wrong" is how answering 4 of 66 produced a confident
    // "you're weak at multiple choice, 0% across 60 questions".
    // Ungraded responses (the AI grader was down) are excluded for the same
    // reason: PracticeTests leaves them out of the score, and counting them
    // here as 0/1 turned a grader outage into a "weak at free response" verdict.
    const qrs = all.filter((q) => wasAttempted(t, q) && !q.ungraded);

    // Per-question truth is the most reliable signal; fall back to the summary
    // only when there are no per-question records at all.
    if (qrs.length) {
      const gotRight = qrs.filter((q) => q.correct).length;
      correct += gotRight;
      total += qrs.length;
    } else if (!all.length && typeof r.percentage === 'number') {
      correct += Math.round(r.percentage);
      total += 100;
    }

    const at = toMillis(t.createdAt);
    if (typeof r.apScore === 'number') {
      apScores.push(r.apScore);
      if (latestAPScore === null || (at && (!lastAt || at > lastAt))) latestAPScore = r.apScore;
    }
    if (at && (!lastAt || at > lastAt)) lastAt = at;

    // Prefer joining questionResults to questions: that yields a real per-type
    // QUESTION count. The saved breakdown only carries points.
    const typeById = new Map((Array.isArray(t.questions) ? t.questions : []).map((q) => [q.id, q.type]));
    if (qrs.length && typeById.size) {
      for (const r of qrs) {
        const raw = typeById.get(r.questionId);
        const type = TYPE_LABELS[raw] ? raw : 'writing';
        const max = Number(r.maxPoints) || 1;
        const got = Number(r.score) || 0;
        bump(`type:${type}`, TYPE_LABELS[type], got, max, 1);
      }
    } else if (!all.length) {
      // Fallback for older docs with no per-question records at all: points
      // only, and we cannot know the question count, so approximate it as the
      // point total. Guarded on `!all.length` so a test whose questions were
      // all filtered out as unattempted does NOT fall through to the raw
      // breakdown, which counts skipped questions as wrong.
      for (const [type, b] of Object.entries(r.breakdown || {})) {
        if (b && b.total) bump(`type:${type}`, TYPE_LABELS[type] || type.toUpperCase(), b.correct || 0, b.total, b.total);
      }
    }

    // Unit-level detail only exists on tests that recorded their unit filter.
    const units = Array.isArray(t.selectedUnits) ? t.selectedUnits : [];
    if (units.length === 1 && qrs.length) {
      const u = String(units[0]);
      bump(`unit:${u}`, u, qrs.filter((q) => q.correct).length, qrs.length, qrs.length);
    }
  }

  const scored = [...areas.values()].map((a) => {
    const accuracy = pct(a.correct, a.total);
    // Evidence is counted in questions, never points.
    return { ...a, accuracy, level: levelFor(accuracy, a.count) };
  });

  const accuracy = pct(correct, total);
  return {
    subject,
    attempts: tests.length,
    questionsAnswered: total,
    accuracy,
    level: levelFor(accuracy, total),
    latestAPScore,
    bestAPScore: apScores.length ? Math.max(...apScores) : null,
    lastStudied: lastAt,
    areas: scored.sort((a, b) => a.accuracy - b.accuracy),
    // Only areas with real evidence behind them.
    weakAreas: scored.filter((a) => a.level === 'red' || a.level === 'yellow').sort((a, b) => a.accuracy - b.accuracy),
    strongAreas: scored.filter((a) => a.level === 'green').sort((a, b) => b.accuracy - a.accuracy),
  };
}

/** Group raw practiceTests docs by subject and score each one. */
export function masteryBySubject(tests = []) {
  const bySubject = new Map();
  for (const t of tests) {
    // One entry per course even when older tests saved an older name.
    const s = subjectName((t && t.subject) || '');
    // Drop abandoned tests here too, so a subject whose only attempt was a blank
    // submission doesn't show up as a studied subject at all.
    if (!s || isAbandoned(t)) continue;
    if (!bySubject.has(s)) bySubject.set(s, []);
    bySubject.get(s).push(t);
  }
  return [...bySubject.entries()]
    .map(([subject, list]) => subjectMastery(subject, list))
    .sort((a, b) => (b.lastStudied || 0) - (a.lastStudied || 0));
}

/** How much there is to gain on an area: points missing times how much it matters. */
const gap = (a, importance) => (100 - a.accuracy) * importance(a);

/**
 * The one thing to fix next: the weakest area with enough evidence to trust,
 * across every subject. Drives the "Fix my weakest topic" flow.
 * `importance(area)` scales the gap (services/studyFocus.js: exam weight and time
 * left); by default every area counts the same, so the lowest accuracy wins.
 */
export function weakestArea(masteries = [], importance = () => 1) {
  // A unit is something to study; a question type ("Multiple choice") isn't,
  // so any weak unit outranks every weak question type.
  const isType = (a) => String(a.key || '').startsWith('type:');
  let worst = null;
  for (const m of masteries) {
    for (const a of m.weakAreas) {
      const candidate = { ...a, subject: m.subject };
      if (!worst) { worst = candidate; continue; }
      if (isType(candidate) !== isType(worst)) { if (isType(worst)) worst = candidate; continue; }
      const diff = gap(candidate, importance) - gap(worst, importance);
      if (diff > 0) { worst = candidate; continue; }
      // Ties are common early on (several areas sitting at 0%). Break them by
      // evidence so "Focus next" is stable across reloads instead of flipping
      // between equally-bad areas.
      if (diff === 0 && candidate.count > worst.count) worst = candidate;
    }
  }
  return worst;
}

/**
 * The one thing to work on next, shared by Progress and the Practice hub (they
 * disagreed: "Proteins" on one, "Multiple choice" on the other). A measured
 * weak unit wins; otherwise the lowest topic under 60% from the response log
 * (shown from 3 answers, before a unit counts as measured); otherwise a weak
 * question type. `subjects` is [{ name, topics }].
 */
export function focusArea(masteries = [], subjects = [], importance = () => 1) {
  const measured = weakestArea(masteries, importance);
  if (measured && !String(measured.key || '').startsWith('type:')) return measured;
  const early = subjects
    .flatMap((sub) => (sub.topics || []).map((t) => ({ ...t, subject: sub.name })))
    .filter((t) => t.total && t.right / t.total < 0.6)
    .map((t) => ({ ...t, gap: gap({ subject: t.subject, label: t.unit, accuracy: (t.right / t.total) * 100 }, importance) }))
    .sort((x, y) => y.gap - x.gap || y.total - x.total)[0];
  return early ? {
    label: early.unit, subject: early.subject, accuracy: Math.round((early.right / early.total) * 100),
    correct: early.right, total: early.total, count: early.total, early: true,
  } : measured;
}

/** The weak area in a sentence. FRQ areas are scored in points, so those get a percentage. */
export function focusSummary({ subject, correct, total, count, accuracy, early }) {
  const questions = count === 1 ? 'question' : 'questions';
  const soFar = early ? ' so far' : '';
  return total === count && Number.isInteger(correct)
    ? `${subject}. You have answered ${correct} of ${count} ${questions} correctly${soFar}.`
    : `${subject}. You scored ${accuracy}% across ${count} ${questions}${soFar}.`;
}

/** Practice-test setup opened on a weak area: its subject, and its unit unless it's a question type. */
export function practiceLink(area) {
  const q = new URLSearchParams({ subject: area.subject || '' });
  if (area.label && !String(area.key || '').startsWith('type:')) q.set('unit', area.label);
  return `/practice-tests?${q}`;
}

/**
 * Wilson score interval for k of n. z = 1.28 is an 80% interval: wide enough to
 * be honest about a handful of answers, narrow enough to still say something.
 */
export function wilson(k, n, z = 1.28) {
  if (!n) return [0, 1];
  const p = k / n;
  const z2 = z * z;
  const centre = (p + z2 / (2 * n)) / (1 + z2 / n);
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / (1 + z2 / n);
  return [Math.max(0, centre - half), Math.min(1, centre + half)];
}

/** A topic needs this many answers before it's shown at all. */
const MIN_TOPIC_ANSWERS = 3;

/**
 * Per-topic accuracy from the response log, with the range the answers can
 * actually support. "62% on Unit 4" off six questions is noise presented as
 * measurement; "likely 37–82%" is the honest version of the same data.
 *
 * @param {Array<{subject, unit, correct}>} responses rows from `responses`
 * @returns {Map<string, Array>} subject -> topics, weakest first
 */
export function topicsFromResponses(responses = []) {
  const bySubject = new Map();
  for (const r of responses) {
    if (!r || !r.subject || !r.unit || typeof r.correct !== 'boolean') continue;
    const subject = subjectName(r.subject);
    const topics = bySubject.get(subject) || new Map();
    const t = topics.get(r.unit) || { unit: r.unit, right: 0, total: 0 };
    t.total += 1;
    if (r.correct) t.right += 1;
    topics.set(r.unit, t);
    bySubject.set(subject, topics);
  }
  const out = new Map();
  bySubject.forEach((topics, subject) => {
    const list = [...topics.values()]
      .filter((t) => t.total >= MIN_TOPIC_ANSWERS)
      .map((t) => {
        const [lo, hi] = wilson(t.right, t.total);
        const accuracy = pct(t.right, t.total);
        return { ...t, accuracy, low: Math.round(lo * 100), high: Math.round(hi * 100), level: levelFor(accuracy, t.total) };
      })
      .sort((a, b) => a.high - b.high || b.total - a.total);
    if (list.length) out.set(subject, list);
  });
  return out;
}

/** Firestore Timestamp | Date | number -> epoch ms (or null). */
function toMillis(v) {
  if (!v) return null;
  if (typeof v === 'number') return v;
  if (typeof v.toMillis === 'function') return v.toMillis();
  if (typeof v.toDate === 'function') return v.toDate().getTime();
  const t = new Date(v).getTime();
  return Number.isNaN(t) ? null : t;
}

const mastery = { levelFor, subjectMastery, masteryBySubject, weakestArea, isAbandoned, topicsFromResponses, wilson, MIN_SAMPLES };
export default mastery;
