/**
 * Answer-choice order for every MCQ the app writes or gets from Gemini.
 * The author (a pack, Gemini, the bank) only says which choice is right; the
 * order students see is decided here, at random, so the key's position says
 * nothing. Gemini left to itself favours B and C.
 */

/** A uniform number in [0, 1) from the browser's CSPRNG (Math.random where there is none). */
export function randomUnit() {
  // eslint-disable-next-line no-undef -- globalThis: window in the app, Node in Jest
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
  if (c && typeof c.getRandomValues === 'function') return c.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  return Math.random();
}

/** A repeatable random sequence in [0, 1) from a 32-bit seed (mulberry32). */
export function seededRandom(seed) {
  let s = (Number(seed) >>> 0) || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Text that names a choice by its place: shuffling would make it wrong.
// Deliberately narrow: "P(A and B)" in statistics must not count.
const NAMES_A_POSITION = /\b(?:[Aa]ll|[Nn]one|[Bb]oth|[Nn]either) of the (?:above|preceding)\b|\b(?:[Oo]ptions?|[Cc]hoices?|[Aa]nswers?)\s+\(?[A-E]\)?(?![\w'])/;

/**
 * A random order for `n` choices (Fisher–Yates): order[k] is the original
 * index shown in position k. Unshuffled when any of `texts` (choices,
 * explanations) names a choice by position ("Choice B", "none of the above").
 */
export function choiceOrder(n, texts = [], rand = randomUnit) {
  const order = Array.from({ length: n }, (_, i) => i);
  if (texts.some((t) => NAMES_A_POSITION.test(String(t ?? '')))) return order;
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** `{ choices, explanations, answer }` (answer = index) in a random order. */
export function shuffleChoices({ choices, explanations, answer }, rand = randomUnit) {
  const order = choiceOrder(choices.length, [...choices, ...(explanations || [])], rand);
  return {
    choices: order.map((i) => choices[i]),
    explanations: Array.isArray(explanations) && explanations.length === choices.length ? order.map((i) => explanations[i]) : explanations,
    answer: order.indexOf(answer),
  };
}
