/**
 * AP composite scoring engine.
 *
 * Pure and model-driven so every subject uses one code path — the previous
 * approach applied a single 75/50/40/30 percentage curve to all 36 subjects
 * (A6), which is systematically wrong wherever section weights differ.
 */

import { getScoreModel, curveRows } from '../constants/apScoreModels';

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/**
 * @param {object} model  from getScoreModel
 * @param {Record<string, number>} raws  section id -> raw points earned
 * @returns {{composite:number, compositeMax:number, sections:Array}}
 */
export function computeComposite(model, raws = {}) {
  let composite = 0;
  const sections = model.sections.map((s) => {
    const raw = clamp(Number(raws[s.id]) || 0, 0, s.maxRaw);
    // Guard against a malformed model: a zero maxRaw would divide by zero.
    const earned = s.maxRaw > 0 ? (raw / s.maxRaw) * s.weight : 0;
    composite += earned;
    return { ...s, raw, earned: Math.round(earned * 10) / 10 };
  });
  return {
    composite: Math.round(composite * 10) / 10,
    compositeMax: model.compositeMax,
    sections,
  };
}

/** Composite -> 1..5 using the model's cut points. */
export function compositeToScore(model, composite) {
  const c = Number(composite) || 0;
  if (c >= model.cutoffs[5]) return 5;
  if (c >= model.cutoffs[4]) return 4;
  if (c >= model.cutoffs[3]) return 3;
  if (c >= model.cutoffs[2]) return 2;
  return 1;
}

/** Composite points still needed for the next score up, or null at a 5. */
export function pointsToNextScore(model, composite) {
  const current = compositeToScore(model, composite);
  if (current >= 5) return null;
  const target = model.cutoffs[current + 1];
  return { nextScore: current + 1, pointsNeeded: Math.max(0, Math.ceil(target - composite)) };
}

/**
 * Full result for a subject.
 * @param {string} subject
 * @param {Record<string, number>} raws
 */
export function scoreFor(subject, raws) {
  const model = getScoreModel(subject);
  const { composite, compositeMax, sections } = computeComposite(model, raws);
  const score = compositeToScore(model, composite);
  return {
    model,
    sections,
    composite,
    compositeMax,
    percent: compositeMax > 0 ? Math.round((composite / compositeMax) * 100) : 0,
    score,
    next: pointsToNextScore(model, composite),
    isGeneric: Boolean(model.generic),
  };
}

/** Where each score starts and ends on the composite: [0, cut 2, 3, 4, 5, max]. */
export const bandEdges = (model) => [0, model.cutoffs[2], model.cutoffs[3], model.cutoffs[4], model.cutoffs[5], model.compositeMax];

const PART_UNIT = { 'Free response': 'free-response point', Essays: 'essay point', 'Short answer': 'short-answer point' };

/**
 * The next score in the student's own terms: "5 more multiple-choice questions",
 * "3 more free-response points". One way through multiple choice and the cheapest
 * way through another part, leaving out parts without enough points left.
 */
export function waysToNext(model, raws = {}) {
  const now = computeComposite(model, raws);
  const score = compositeToScore(model, now.composite);
  if (score >= 5) return [];
  const ways = now.sections.map((sec) => {
    // Counted with the calculator itself, so its rounding can't disagree.
    for (let n = 1; n <= sec.maxRaw - sec.raw; n += 1) {
      const then = computeComposite(model, { ...raws, [sec.id]: sec.raw + n });
      if (compositeToScore(model, then.composite) > score) return { sec, n };
    }
    return null;
  }).filter(Boolean);
  const s = (n) => (n === 1 ? '' : 's');
  const mc = ways.find((w) => /^Multiple/.test(w.sec.label));
  const other = ways.filter((w) => w !== mc && !/^Multiple/.test(w.sec.label)).sort((a, b) => a.n - b.n)[0];
  const out = [];
  if (mc) {
    // Spanish Literature has two multiple-choice parts, so say which one.
    const several = model.sections.filter((sec) => /^Multiple/.test(sec.label)).length > 1;
    const which = several ? ` on ${mc.sec.label.match(/\((.+)\)/)[1]}` : '';
    out.push(`${mc.n} more multiple-choice question${s(mc.n)}${which}`);
  }
  if (other) {
    const label = other.sec.label.replace(/ \(.*\)$/, '').replace(' + ', ' and ');
    const unit = PART_UNIT[label];
    const part = /^Q\d/.test(label) ? `question ${label[1]}` : `the ${label.replace(/^[A-Z](?=[^A-Z]+$)/, (c) => c.toLowerCase())}`;
    out.push(unit ? `${other.n} more ${unit}${s(other.n)}` : `${other.n} more point${s(other.n)} on ${part}`);
  }
  return out;
}

// curveRows lives in apScoreModels.js so the prerender script can reach it.
export { curveRows };

/**
 * Compact description of a subject's scoring model, for an AI tutor prompt.
 *
 * Students constantly ask "how many can I miss and still get a 4?" and the
 * tutor had no idea — it knew the curriculum but nothing about the curve, so it
 * either refused or guessed. This hands it the same numbers the score
 * calculator uses, so both surfaces answer identically.
 *
 * Returns null for unmodelled subjects rather than describing the generic
 * 50/50 fallback as if it were that exam's real curve.
 */
export function scoringBriefFor(subject) {
  const model = getScoreModel(subject);
  if (!model || model.generic) return null;

  const sections = model.sections
    .map((sec) => `${sec.label}: ${sec.maxRaw} raw points${sec.items ? ` (${sec.items.map((i) => `${i.label}: ${i.max}`).join('; ')})` : ''}, weighted to ${sec.weight} of the composite`)
    .join('\n  ');

  const rows = curveRows(model)
    .map((r) => `Score ${r.score}: composite ${r.min}\u2013${r.max} (${r.percentMin}%+)`)
    .join('\n  ');

  return `SCORING MODEL for ${model.label} (composite out of ${model.compositeMax}):
  ${sections}
  ${rows}
Use these numbers when the student asks what they need for a given score, and
show the arithmetic. State plainly that cutoffs are estimates: College Board
does not publish the curve and it shifts year to year. Never invent a different
curve, and never promise a score.`;
}

/**
 * Clamp a bag of raw section scores to a model's sections.
 *
 * Shared by the tutor's inline calculator (which parses AI-authored JSON) and
 * the standalone page (which parses URL params). Both take numbers from a
 * source that can be wrong — an LLM, or a hand-edited query string — so both
 * need the same clamping, and having one copy means they cannot disagree.
 * Unknown keys and non-numbers are dropped rather than guessed at.
 */
export function clampRawsForModel(model, input = {}) {
  const out = {};
  if (!model || !Array.isArray(model.sections)) return out;
  model.sections.forEach((sec) => {
    const v = Number(input[sec.id]);
    if (Number.isFinite(v)) out[sec.id] = Math.max(0, Math.min(sec.maxRaw, Math.round(v)));
  });
  return out;
}

/**
 * Per-question sliders. A section with `items` (one per FRQ) keeps its
 * section total for the model, the tutor widget and practice-test links;
 * the calculator edits the items under keys like "frq.0".
 *
 * expandItems spreads a section total (from a practice-test link) across its
 * questions in proportion to their points; sumItems turns item values back
 * into section totals.
 */
export const itemKey = (sectionId, i) => `${sectionId}.${i}`;

export function expandItems(model, raws = {}) {
  const out = { ...raws };
  for (const sec of model?.sections || []) {
    if (!sec.items || out[sec.id] === undefined || out[sec.id] === '') continue;
    const total = Math.max(0, Math.min(sec.maxRaw, Math.round(Number(out[sec.id]) || 0)));
    const vals = sec.items.map((item) => Math.floor((total * item.max) / sec.maxRaw));
    // Hand the rounding remainder to questions with room, so the total is exact.
    let rem = total - vals.reduce((n, v) => n + v, 0);
    sec.items.forEach((item, i) => {
      const add = Math.min(rem, item.max - vals[i]);
      vals[i] += add; rem -= add;
      out[itemKey(sec.id, i)] = vals[i];
    });
    delete out[sec.id];
  }
  return out;
}

export function sumItems(model, raws = {}) {
  const out = { ...raws };
  for (const sec of model?.sections || []) {
    if (!sec.items) continue;
    const keys = sec.items.map((_, i) => itemKey(sec.id, i));
    if (keys.some((k) => raws[k] !== undefined && raws[k] !== '')) {
      out[sec.id] = keys.reduce((n, k) => n + (Number(raws[k]) || 0), 0);
    }
  }
  return out;
}

/**
 * The tutor's live score calculator belongs only in replies to a question about
 * scores; smaller models emit it after unrelated answers. Drop the block unless
 * the student's message is about scores, cut points or raw points.
 */
const SCORE_TALK = /\bscor|\bcurve|\bcut ?(point|score)|\braw\b|\bcomposite|\b(get|need|want|earn)( an?)? [1-5]\b|\bpass(ing)?\b|\bout of\b/i;
export function dropStrayScoreBlock(reply, userMessage) {
  if (typeof reply !== 'string' || SCORE_TALK.test(String(userMessage || ''))) return reply;
  return reply.replace(/\n*```apex-score[\s\S]*?```\n*/g, '\n\n').trim();
}
