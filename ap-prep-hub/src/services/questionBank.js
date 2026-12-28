/**
 * Pre-generated MCQ bank.
 *
 * Every diagnostic used to cost a live Gemini call — 15 questions generated
 * from scratch, per student, per attempt, for content that is identical for
 * everybody. On the free tier that is the single largest quota drain in the
 * app. The bank generates each question once, ever, and serves it from
 * Firestore.
 *
 * Storage shape, chosen so a diagnostic costs 2 reads instead of 200:
 *
 *   questionBankIndex/{subjectSlug}   { units: { [unitKey]: bundleCount } }
 *   questionBank/{subjectSlug}__{unitKey}__{i}
 *                                     { subject, unit, questions: [...] }
 *
 * Questions are stored in bundles of ~20 rather than one doc each, so picking a
 * random bundle is a single document read. Firestore's random-field sampling
 * trick would need a composite index and one read per question.
 *
 * WRITES ARE ADMIN-ONLY (see firestore.rules). The bank is world-readable and
 * shared by every student, so a client that could write to it could put a wrong
 * answer key in front of everyone. Seeding runs from scripts/seed-question-bank.mjs
 * with service-account credentials.
 */

// No static imports: scripts/seed-question-bank.mjs loads this file directly to
// share slugify/bundleId/isUsableQuestion, and it can only load import-free
// modules. Firestore and the logger are pulled in dynamically below, which this
// file was already doing to keep the SDK out of the eager bundle.

/** Bundle size used by the seeder. Exported so the reader can size its sampling. */
export const BUNDLE_SIZE = 20;

/** Diagnostics ask for a whole-course assessment rather than one unit. */
export const GENERAL_UNIT = 'general';

/** Stable, filesystem-safe key for a subject or unit name. */
export function slugify(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Bank documents keep the name a subject was seeded under. Renaming a course
// in the app (2026-10-16) must not orphan its seeded questions.
const SEEDED_AS = {
  'AP Comparative Government and Politics': 'AP Government and Politics: Comparative',
};
const bankName = (subject) => SEEDED_AS[subject] || subject;

export function bundleId(subject, unit, index) {
  return `${slugify(bankName(subject))}__${slugify(unit) || GENERAL_UNIT}__${index}`;
}

export function indexId(subject) {
  return slugify(bankName(subject));
}

/**
 * Which bundles to read for `count` questions.
 *
 * Reads one more bundle than strictly needed so the sample is drawn from a
 * wider pool — otherwise a student retaking a diagnostic sees the same 15 of 20
 * questions every time. Capped at 3 so a large bank never turns into a big read.
 */
export function pickBundles(bundleCount, count, rand = Math.random) {
  if (!Number.isInteger(bundleCount) || bundleCount <= 0) return [];
  const needed = Math.min(bundleCount, Math.min(3, Math.ceil(count / BUNDLE_SIZE) + 1));
  const chosen = new Set();
  // Bounded: at most 3 distinct values from `bundleCount` slots, and the loop
  // exits on the size check rather than trusting rand() to stop colliding.
  for (let guard = 0; chosen.size < needed && guard < bundleCount * 4; guard++) {
    chosen.add(Math.floor(rand() * bundleCount) % bundleCount);
  }
  return [...chosen];
}

/**
 * The model thinking out loud inside an explanation ("Wait, let's re-check",
 * "None match", "might be rounded or a typo"). In the 2026-10-24 sweep of 989
 * banked items, 24 explanations did this, almost all in the maths subjects, and
 * every one checked by hand had a wrong or missing answer key: the model lost
 * track of the answer mid-explanation and wrote that down instead of fixing it.
 * No clean item matched. Kept in step with SELF_TALK in utils/itemFlaws.js.
 */
const SELF_TALK = [
  /\bwait\b\s*[,.!:]/i,
  /\blet'?s re-?(check|compute|calculate|evaluate)\b/i,
  /\bre-?eval(uating)?\b\s*[:,]/i,
  /\bcheck(ing)? (the )?math\b/i,
  /\bnone (of the (options|choices) )?match\b/i,
  /\bmight be rounded or\b/i,
  /\blet me (re-?)?(check|calculate|compute)\b/i,
  /\bhmm\b/i,
  /\bbut checking\b/i,
  /\brequires? checking\b/i,
];

export const hasSelfTalk = (q) =>
  [q.question, ...q.explanations].some((t) => SELF_TALK.some((re) => re.test(String(t || ''))));

/**
 * Choice-length rule for every prompt that writes multiple-choice questions.
 * The 2026-12-13 sweep of 8,622 banked items: picking the longest choice was
 * right 51% of the time (chance is 25%), and in several language and history
 * subjects a clearly longer choice was the key over 90% of the time. No prompt
 * asked for anything else, so the models padded the right answer.
 */
// The scope sentence: a 2026-12-14 Bio Unit 3 test served a Calvin-cycle
// intermediate and a Vmax/Km kinetics item, both of which the CED's exclusion
// statements put outside the exam.
export const MCQ_RULES =
  'Write the wrong choices at the same length and level of detail as the correct one, so the answer never stands out as the longest, most specific or most qualified choice. ' +
  'Test only what the current Course and Exam Description requires: nothing its exclusion statements put beyond the scope of the exam, such as memorized pathway intermediates, enzyme names or college-level formulas. ' +
  // A ladder "sliding down" offered both -5/6 and 5/6 ft/s: two defensible answers.
  'Never offer the same number with both signs unless the question says which direction is positive; "how fast" asks for a positive speed. ' +
  // ~1,200 banked questions typed their maths (utils/plainMath.js converts those when shown).
  'Write any maths as LaTeX inside $...$ (powers, fractions, roots, integrals, Greek letters), never as x^2 or sqrt(x). ' +
  // Told to double every backslash, 2 of 3 models doubled the line breaks in Java too (utils/codeLayout.js repairs those).
  'Put any program longer than one statement in a fenced block (```java) with a real line break after each statement and 4-space indents. In JSON a line break is \\n with ONE backslash, and { } and " in code are never written \\{ \\} \\\\": only LaTeX backslashes are doubled.';

/**
 * Two identical choices mean one copy of the right answer is marked wrong (a
 * banked precalculus item had "3/2" twice). Every MCQ path checks this.
 */
export const hasRepeatedChoices = (choices) => {
  const keys = choices.map((c) => String(c?.text ?? c ?? '').trim().toLowerCase().replace(/\s+/g, ' '));
  return new Set(keys).size !== keys.length;
};

/**
 * Reject anything the UI would render wrongly, or whose key can't be trusted.
 *
 * Bank content is shared and long-lived, so a malformed question written months
 * ago would keep surfacing. Cheaper to drop it here than to guess a repair.
 */
export function isUsableQuestion(q) {
  if (!q || typeof q.question !== 'string' || !q.question.trim()) return false;
  if (!Array.isArray(q.choices) || q.choices.length !== 4) return false;
  if (q.choices.some((c) => typeof c !== 'string' || !c.trim())) return false;
  if (hasRepeatedChoices(q.choices)) return false;
  if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) return false;
  if (!Array.isArray(q.explanations) || q.explanations.length !== 4) return false;
  if (hasSelfTalk(q)) return false;
  return true;
}

/**
 * Same pattern as LATEX_ESCAPE_COLLISION_RE in services/ai/jsonParser.js,
 * copied because this file must stay import-free (see the note above).
 * questionBank.test.js fails if the two drift apart.
 *
 * Without it JSON.parse turns "$50 \times 4$" into TAB + "imes", "\neq" into
 * a newline + "eq", and the broken text is written to the shared bank that
 * every student's diagnostic reads.
 */
export const BANK_LATEX_ESCAPE_RE =
  /(?<!\\)\\(?=[bf][a-zA-Z]|u(?![0-9a-fA-F]{4})|(?:text[a-z]*|theta|times|triangle|therefore|tfrac|tanh|tan|tau|tilde|top|to|neq|nabla|nonumber|notin|not|nu|rightarrow|right|rangle|rho|rfloor|rceil)(?![a-zA-Z]))/g;

/**
 * Models fence their JSON; take the outermost array.
 *
 * Twenty questions with four explanations each sits near the output-token
 * ceiling, so a response is regularly cut off mid-object and the array never
 * closes. Rather than throw the whole call away, salvage back to the last
 * complete object. The seeder still rejects the bundle if too little survived.
 */
export function extractQuestionArray(raw) {
  if (typeof raw !== 'string') return null;
  // Double the backslash of LaTeX commands before any JSON.parse can eat it.
  const text = raw.replace(BANK_LATEX_ESCAPE_RE, '\\\\');
  const start = text.indexOf('[');
  if (start === -1) return null;

  const end = text.lastIndexOf(']');
  if (end > start) {
    try {
      return JSON.parse(text.slice(start, end + 1));
    } catch {
      // fall through to salvage
    }
  }

  // Walk the array tracking nesting, and remember where each top-level object
  // ended. String-aware, so a "]" or "}" inside a question doesn't fool it.
  let depth = 0;
  let inString = false;
  let escaped = false;
  let lastComplete = -1;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (escaped) { escaped = false; continue; }
    if (c === '\\') { escaped = true; continue; }
    if (c === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (c === '{' || c === '[') depth++;
    else if (c === '}' || c === ']') {
      depth--;
      if (depth === 1 && c === '}') lastComplete = i;
    }
  }
  if (lastComplete === -1) return null;
  try {
    return JSON.parse(`${text.slice(start, lastComplete + 1)}]`);
  } catch {
    return null;
  }
}

/** Shuffle + take, dropping unusable entries and duplicate stems. */
export function sampleQuestions(bundles, count, rand = Math.random) {
  const seen = new Set();
  const pool = [];
  for (const b of bundles || []) {
    ((b && b.questions) || []).forEach((q, i) => {
      if (!isUsableQuestion(q)) return;
      const key = q.question.trim().toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      // A stable item id (bundle doc + position) so the response log can tell
      // the same question apart across students. Banked items carry none.
      pool.push(q.id || !b.id ? q : { ...q, id: `${b.id}#${i}` });
    });
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

// The index rarely changes and every diagnostic reads it. One read per session
// per subject rather than one per attempt.
const indexCache = new Map();

/** Test seam — the cache would otherwise leak between cases. */
export function _clearIndexCache() {
  indexCache.clear();
}

async function readIndex(subject) {
  const key = indexId(subject);
  if (indexCache.has(key)) return indexCache.get(key);

  const { db } = await import('../config/firestore');
  const { doc, getDoc } = await import('firebase/firestore');
  const snap = await getDoc(doc(db, 'questionBankIndex', key));
  const data = snap.exists() ? snap.data() : null;
  indexCache.set(key, data);
  return data;
}

/**
 * Questions for `subject` from the bank. Returns [] whenever the bank can't
 * serve — an empty bank, a missing index, offline, a rules change. Callers fall
 * back to live generation, so a bank failure must never surface as an error.
 */
// Some networks never reach Firestore (China blocks Google). There the first
// read hangs for Firestore's 10 s before failing, on every diagnostic. So: give
// up after BANK_WAIT_MS, and once it has failed that way, skip the bank on this
// device for a day and go straight to live generation (Sentry APEX-SCHOLAR-A).
// Detected rather than guessed from country: plenty of students there use a VPN
// and reach Firestore fine, and a timezone says nothing about which.
export const BANK_WAIT_MS = 4000;
const UNREACHABLE_KEY = 'apex.firestoreUnreachableAt';
const UNREACHABLE_TTL = 24 * 60 * 60 * 1000;

const storage = () => { try { return window.localStorage; } catch { return null; } };
export function bankKnownUnreachable(now = Date.now()) {
  const at = Number(storage()?.getItem(UNREACHABLE_KEY));
  return Boolean(at) && now - at < UNREACHABLE_TTL;
}
const markUnreachable = (on) => {
  try { if (on) storage()?.setItem(UNREACHABLE_KEY, String(Date.now())); else storage()?.removeItem(UNREACHABLE_KEY); } catch { /* private mode */ }
};
const withinWait = (p) => Promise.race([
  p,
  new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error('bank read timed out'), { code: 'unavailable' })), BANK_WAIT_MS)),
]);

export async function getBankQuestions(subject, { unit = GENERAL_UNIT, count = 15 } = {}) {
  if (bankKnownUnreachable()) return [];
  try {
    const index = await withinWait(readIndex(subject));
    markUnreachable(false);
    const bundleCount = index?.units?.[slugify(unit) || GENERAL_UNIT];
    const picks = pickBundles(bundleCount, count);
    if (!picks.length) return [];

    const { db } = await import('../config/firestore');
    const { doc, getDoc } = await import('firebase/firestore');
    const snaps = await withinWait(Promise.all(
      picks.map((i) => getDoc(doc(db, 'questionBank', bundleId(subject, unit, i))))
    ));
    const bundles = snaps.filter((s) => s.exists()).map((s) => ({ ...s.data(), id: s.id }));
    // The bank keeps whatever order Gemini wrote; students get a random one.
    const { shuffleChoices } = await import('../utils/choiceOrder');
    return sampleQuestions(bundles, count).map((q) => {
      const s = shuffleChoices({ choices: q.choices, explanations: q.explanations, answer: q.correctAnswer });
      return { ...q, choices: s.choices, explanations: s.explanations, correctAnswer: s.answer };
    });
  } catch (err) {
    // Offline also reports 'unavailable'; only a reachable-internet failure means
    // Firestore itself is blocked.
    if (err?.code === 'unavailable' && (typeof navigator === 'undefined' || navigator.onLine !== false)) { markUnreachable(true); return []; }
    const { default: errorLogger } = await import('../utils/errorLogger');
    errorLogger.warn('questionBank: falling back to live generation', err);
    return [];
  }
}

/**
 * A banked question in the practice-test shape: options as {text, correct},
 * with correctAnswer as the index. `bankId` survives so the response
 * log and the nightly rollup can tie every answer to this exact item.
 */
export function toPracticeMcq(q, id, { unit = null } = {}) {
  // Already in a random order: getBankQuestions shuffles every question it serves.
  const options = q.choices.map((text, i) => ({ text: String(text), correct: i === q.correctAnswer }));
  const right = Array.isArray(q.explanations) ? q.explanations[q.correctAnswer] : '';
  return {
    id,
    bankId: q.id || null,
    type: 'mcq',
    question: q.question,
    options,
    correctAnswer: options.findIndex((o) => o.correct),
    explanation: String(right || ''),
    unit: q.unit && q.unit !== GENERAL_UNIT ? q.unit : unit,
    concept: q.concept || null,
    difficulty: q.difficulty || null,
  };
}

// Subjects whose real MCQs are built on source excerpts. Bank items have none,
// so they make up a smaller share of those tests.
const STIMULUS_SUBJECTS = /history|government|english|psychology|geography|art|seminar|language|literature|latin|african|economics/i;

/** How many of a test's `count` multiple-choice questions may come from the bank. */
export function bankShare(subject, count) {
  return Math.floor(count * (STIMULUS_SUBJECTS.test(subject) ? 0.3 : 0.5));
}

/**
 * Up to `count` banked MCQs for a test, in practice-test shape. With units
 * chosen, only bundles seeded for those units qualify (the general pool can't
 * be filtered by unit). [] whenever the bank can't serve.
 */
export async function bankMcqsForTest(subject, units = [], count = 0, startId = 1) {
  if (count <= 0) return [];
  let picked = [];
  if (units.length) {
    const per = Math.ceil(count / units.length);
    const lists = await Promise.all(units.map((u) => getBankQuestions(subject, { unit: u, count: per }).then((qs) => qs.map((q) => ({ ...q, unit: u })))));
    picked = lists.flat();
  } else {
    picked = await getBankQuestions(subject, { count });
  }
  return picked.slice(0, count).map((q, i) => toPracticeMcq(q, startId + i));
}
