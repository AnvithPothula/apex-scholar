/**
 * "Why was I wrong?" — hands a missed question off to the AI tutor.
 *
 * Practice and tutoring were two disconnected products: a student who got a
 * question wrong could see the correct answer but had no way to ask *why*
 * without retyping the whole thing. This builds the prompt that carries the
 * question, their answer, and the correct answer into the tutor.
 *
 * The prompt deliberately asks for the misconception rather than the answer.
 * The student can already see the answer on the results/review screen; what
 * they can't see is which piece of their reasoning broke.
 */

// Keep the handoff well inside a sane request size. Cards already cap question
// at 1000 and explanation at 1500 (services/srs.js), but results-panel
// questions come straight from the generator and are unbounded.
const LIMITS = { question: 2500, answer: 800, explanation: 1200, stimulus: 1500 };

const clean = (v, max) => {
  if (v === null || v === undefined) return '';
  const s = String(v).trim();
  return s.length > max ? `${s.slice(0, max)}…` : s;
};

/** True when the student never answered (skipped), rather than answered wrongly. */
export function wasSkipped(userAnswer) {
  return clean(userAnswer, LIMITS.answer) === '';
}

/**
 * How a scored question went: 'correct' | 'partial' | 'wrong' | 'skipped' | 'ungraded'.
 * Skipping is not answering wrong, and an 8/9 FRQ is partial credit, not a miss.
 * Older saved results have no `skipped` flag, so it is re-derived from the answer.
 */
export function resultStatus(result = {}) {
  if (!result || result.ungraded) return 'ungraded';
  if (result.skipped || (wasSkipped(result.userAnswer) && !(result.photoCount > 0))) return 'skipped';
  const max = Number(result.maxPoints) || 0;
  const score = Number(result.score) || 0;
  if (max > 0 && score >= max) return 'correct';
  return score > 0 ? 'partial' : 'wrong';
}

/** The full question text: an FRQ's stem plus its labelled parts (a), (b)… */
export function questionWithParts(question = {}) {
  const stem = question.question || question.prompt || '';
  const parts = Array.isArray(question.parts) ? question.parts : [];
  return parts.length
    ? `${stem}\n${parts.map((p, i) => `(${String.fromCharCode(97 + i)}) ${typeof p === 'string' ? p : (p?.text || p?.question || '')}`).join('\n')}`
    : stem;
}

/**
 * Build the tutor prompt for a missed question.
 *
 * @param {object} miss { subject, question, userAnswer, correctAnswer, explanation, unit }
 * @returns {string} prompt, or '' when there is no question to ask about
 */
export function buildWhyWrongPrompt(miss = {}) {
  const question = clean(miss.question, LIMITS.question);
  if (!question) return '';

  const userAnswer = clean(miss.userAnswer, LIMITS.answer);
  const correctAnswer = clean(miss.correctAnswer, LIMITS.answer);
  const explanation = clean(miss.explanation, LIMITS.explanation);
  const subject = clean(miss.subject, 80);
  const unit = clean(miss.unit, 80);

  const stimulus = clean(miss.stimulus, LIMITS.stimulus);

  const lines = [];
  lines.push(
    wasSkipped(userAnswer)
      ? "I skipped this question on a practice test and I want to understand it."
      : "I got this question wrong on a practice test and I want to understand why."
  );
  lines.push('');
  if (subject) lines.push(`Subject: ${subject}${unit ? ` — ${unit}` : ''}`);
  // Without this, questions that say "described in the stimulus" reached the
  // tutor with the stimulus missing, and it had to guess what the source said.
  if (stimulus) lines.push(`Stimulus: ${stimulus}`);
  lines.push(`Question: ${question}`);
  if (userAnswer) lines.push(`My answer: ${userAnswer}`);
  if (correctAnswer) lines.push(`Correct answer: ${correctAnswer}`);
  if (explanation) lines.push(`Explanation I was given: ${explanation}`);
  lines.push('');
  lines.push(
    userAnswer
      ? "Don't just restate the correct answer — tell me what misconception would lead someone to pick my answer, then how to recognise this question type next time."
      : "Walk me through how to approach this question type from scratch, then tell me the one thing to check so I don't get stuck on it again."
  );
  // The key is AI-written and sometimes wrong; the tutor defended a wrong one
  // with made-up chemistry when nothing invited it to check.
  lines.push('If the correct answer or the explanation above is actually wrong, tell me that first.');

  return lines.join('\n');
}

/**
 * Normalise a PracticeTests `question` + `questionResults` entry into the shape
 * buildWhyWrongPrompt wants.
 *
 * MCQ answers are stored as option *indices*, which mean nothing to a tutor, so
 * they're rendered as "C) <option text>". Free-response questions have no single
 * correct answer, so the AI feedback carries the explanation instead.
 */
/**
 * MCQ options are normally plain strings, but the >900KB payload-trim path in
 * PracticeTests rewrites them as `{ text, correct }`. Coerce both, or a trimmed
 * test would render its choices as "[object Object]".
 */
export function optionText(o) {
  if (o === null || o === undefined) return '';
  if (typeof o === 'string') return o;
  if (typeof o === 'object') return String(o.text ?? o.label ?? o.value ?? '');
  return String(o);
}

export function missFromResult(question = {}, result = {}, subject = '') {
  const options = (Array.isArray(question.options) ? question.options : []).map(optionText);
  const asChoice = (i) => {
    // Guard before Number(): Number(null) and Number('') are both 0, which would
    // report an unanswered question as "A)" — the same skipped-counted-as-wrong
    // bug class as A18, and worse here because it invents the student's answer.
    if (i === null || i === undefined || i === '') return '';
    const idx = Number(i);
    if (!Number.isInteger(idx) || idx < 0 || idx >= options.length) return '';
    return `${String.fromCharCode(65 + idx)}) ${options[idx]}`;
  };

  const isMcq = question.type === 'mcq' && options.length > 0;
  // result.correctAnswer wins — ResultsPanel treats it as authoritative — but
  // older saved tests only carry it on the question.
  const correctIdx = result.correctAnswer !== undefined && result.correctAnswer !== null
    ? result.correctAnswer
    : question.correctAnswer;

  return {
    subject,
    unit: question.unit || null,
    stimulus: question.stimulus || '',
    // Parts included: "why was part (c) wrong" is unanswerable from the stem alone.
    question: questionWithParts(question),
    userAnswer: isMcq ? asChoice(result.userAnswer) : result.userAnswer,
    correctAnswer: isMcq ? asChoice(correctIdx) : '',
    explanation: result.feedback || question.explanation || '',
  };
}

/**
 * Full answer-choice breakdown: why the right answer is right, and why each
 * other option is wrong.
 *
 * Distinct from buildWhyWrongPrompt, which diagnoses one specific mistake.
 * Knowing why B is wrong is what stops you picking B on the next question that
 * offers it — and that's worth knowing even when you got this one right, which
 * is why this is offered on correct answers too.
 */
export function buildExplainAllPrompt(card = {}) {
  const question = clean(card.question, LIMITS.question);
  if (!question) return '';

  const options = Array.isArray(card.options) ? card.options : [];
  if (!options.length) return buildWhyWrongPrompt(card);

  const stimulus = clean(card.stimulus, LIMITS.stimulus);
  const subject = clean(card.subject, 80);
  const correctIdx = Number.isInteger(card.correctIndex) ? card.correctIndex : null;
  const letter = (i) => String.fromCharCode(65 + i);

  const lines = [];
  lines.push('Break down every answer choice on this practice question.');
  lines.push('');
  if (subject) lines.push(`Subject: ${subject}`);
  if (stimulus) lines.push(`Stimulus: ${stimulus}`);
  lines.push(`Question: ${question}`);
  lines.push('');
  lines.push('Answer choices:');
  options.forEach((o, i) => {
    const mark = correctIdx === i ? '  [correct]' : '';
    lines.push(`${letter(i)}) ${clean(o, 300)}${mark}`);
  });
  const explanation = clean(card.explanation, LIMITS.explanation);
  if (explanation) {
    lines.push('');
    lines.push(`Explanation I was given: ${explanation}`);
  }
  lines.push('');
  lines.push(
    'For each choice, give one or two sentences: for the correct one say what makes it right, ' +
    'and for every wrong one say specifically what is wrong with it and what misconception would ' +
    'make someone pick it. Use the format "A) …" on its own line for each. Do not skip any choice.'
  );
  // Without this the model narrates its reasoning first — a real answer began
  // "Crucial Observation: ... Wait a minute. ... Conclusion:" and then hit the
  // token ceiling mid-thought, so the student got working-out and no answer.
  lines.push(
    'Start your reply with "A)". Do not restate the question, the choices, or your reasoning ' +
    'process — no "Let me think", no "Wait", no bullet summary of the setup.'
  );
  // The answer key is AI-generated and is sometimes wrong. When the model spots
  // that, saying so plainly is far more useful to the student than silently
  // explaining a wrong answer as if it were right.
  lines.push(
    'If the marked correct answer looks wrong to you, still explain every choice, then add a ' +
    'final line beginning "Note:" saying which choice you believe is correct and why.'
  );

  return lines.join('\n');
}

export default buildWhyWrongPrompt;

/**
 * Does this response restate the task instead of answering it?
 *
 * Gemma 4 does this reliably — measured 0/3 clean on this file's own
 * `buildExplainAllPrompt`, opening with `* Subject: AP Biology. * Question: ...`
 * instead of the explanation. It cannot be prompted out of it (Round 48 tried),
 * it ignores `responseSchema` and `responseJsonSchema` on the free tier, and
 * both thinking controls are rejected outright:
 *   thinkingConfig  -> 400 "Thinking budget is not supported for this model"
 *   thinkingLevel   -> 400 "Unknown name"
 *
 * So Gemma is the last resort in every chain rather than the lead, and when it
 * is reached anyway this catches the output before a student reads a plan.
 * Detects the shape, not the wording: a run of `* Label: value` lines, or an
 * opening that echoes the prompt's own field names.
 */
export function looksLikeReasoningLeak(text) {
  const t = String(text || '').trim();
  if (!t) return false;

  const head = t.slice(0, 400);
  // Two or more "* Label:" bullets in the opening is the signature.
  const labelled = (head.match(/(?:^|\s)\*\s*[A-Z][\w /-]{2,30}:/g) || []).length;
  if (labelled >= 2) return true;

  // Or it opens by echoing a field the prompt supplied.
  if (/^\s*[*-]?\s*(Subject|Question|Task|Role|Goal|Topic|Format|Output|Instructions?)\s*:/i.test(head)) {
    return true;
  }
  return false;
}
