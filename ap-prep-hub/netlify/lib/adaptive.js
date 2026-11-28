/**
 * The adaptive model: Elo-style ability and difficulty, updated one answer at a
 * time from the response log.
 *
 *   P(correct) = 1 / (1 + e^-(theta - b))
 *   theta (student, per subject and per unit) += K * (outcome - P)
 *   b     (item)                              -= K * (outcome - P)
 *
 * Why this and not IRT/BKT yet: it needs no training data, starts working from
 * the first answer, and its outputs (theta per unit, b per item) are exactly
 * what later models need as priors. K shrinks as evidence accumulates so early
 * answers move estimates a lot and later ones refine them.
 *
 * Pure (no Firebase): netlify/functions/adaptive-rollup.js feeds it rows, and
 * src/services/adaptive.test.js checks it.
 */
const K0 = 0.4;
const kFor = (n) => K0 / (1 + 0.05 * n);
const logistic = (x) => 1 / (1 + Math.exp(-x));

/** How the answer counts: 1/0 for right/wrong, a fraction for partial credit, null to skip. */
function outcomeOf(row) {
  if (!row || row.skipped) return null;
  if (Number.isFinite(row.points) && Number.isFinite(row.maxPoints) && row.maxPoints > 0) {
    return Math.max(0, Math.min(1, row.points / row.maxPoints));
  }
  return typeof row.correct === 'boolean' ? (row.correct ? 1 : 0) : null;
}

/** Fresh per-item statistics. */
const newItem = () => ({ attempts: 0, correct: 0, skips: 0, b: 0, n: 0, choiceCounts: {}, msSum: 0, msCount: 0, outcomeSum: 0 });
/** Fresh ability estimate. */
const newAbility = () => ({ theta: 0, n: 0 });

/**
 * Apply one answer. `items` maps itemId -> item stats; `mastery` maps
 * userId -> { subjects: { [subject]: { theta, n, units: { [unit]: { theta, n } } } } }.
 * Mutates both (they are the rollup's working copies) and returns the
 * predicted probability, for tests.
 */
function applyResponse(row, items, mastery) {
  if (!row || !row.itemId || !row.userId) return null;
  const item = items[row.itemId] || (items[row.itemId] = newItem());
  item.attempts += 1;
  if (row.skipped) { item.skips += 1; return null; }
  if (Number.isInteger(row.chosen)) item.choiceCounts[row.chosen] = (item.choiceCounts[row.chosen] || 0) + 1;
  if (Number.isFinite(row.msToAnswer) && row.msToAnswer > 0) { item.msSum += row.msToAnswer; item.msCount += 1; }
  const y = outcomeOf(row);
  if (y == null) return null;
  if (row.correct) item.correct += 1;
  item.outcomeSum += y;

  const user = mastery[row.userId] || (mastery[row.userId] = { subjects: {} });
  const subjectKey = row.subject || 'unknown';
  const subj = user.subjects[subjectKey] || (user.subjects[subjectKey] = { ...newAbility(), units: {} });
  const unit = row.unit ? (subj.units[row.unit] || (subj.units[row.unit] = newAbility())) : null;

  // Predict with the most specific ability we have.
  const ability = unit && unit.n >= 3 ? unit.theta : subj.theta;
  const p = logistic(ability - item.b);
  const err = y - p;
  subj.theta += kFor(subj.n) * err; subj.n += 1;
  if (unit) { unit.theta += kFor(unit.n) * err; unit.n += 1; }
  item.b -= kFor(item.n) * err; item.n += 1;
  return p;
}

/** The chance a student answers an item correctly, from stored estimates. */
const predict = (theta, b) => logistic((theta || 0) - (b || 0));

module.exports = { applyResponse, outcomeOf, predict, newItem, kFor };
