/**
 * Shared MCQ generation + parsing.
 *
 * Centralizes the MCQ JSON shape, the parse/repair path (via JSONParser), and
 * the normalize/validate step that both the AI Tutor (single MCQ in chat) and
 * the Curriculum (batch MCQs from a unit's question bank) rely on. Extracted
 * from AITutors.js so the recently-hardened logic lives in one place.
 *
 * MCQ shape: { question, choices: string[], correctIndex: number, explanations: string[], topic?: string }
 */

import geminiService from '../geminiService';
import JSONParser from './jsonParser';
import { shuffleChoices } from '../../utils/choiceOrder';
import { hasRepeatedChoices } from '../questionBank';
import { cedExclusionsFor } from '../../constants/cedExclusions';

const parser = new JSONParser();

/**
 * Validate + normalize a raw MCQ-like object. Returns a clean MCQ or null if
 * it isn't a usable question (missing question / fewer than 2 choices). This
 * is the exact gate AITutors used inline — now reusable so a partial/garbled
 * object never renders as raw JSON.
 */
export function coerceMcq(mcq) {
  if (!mcq || !mcq.question || !Array.isArray(mcq.choices) || mcq.choices.length < 2) {
    return null;
  }
  // No usable key means no question: defaulting to 0 graded A as right.
  const ci = parseInt(mcq.correctIndex, 10);
  if (Number.isNaN(ci) || ci < 0 || ci >= mcq.choices.length) return null;
  if (hasRepeatedChoices(mcq.choices)) return null;
  const explanations = Array.isArray(mcq.explanations)
    ? mcq.explanations.map((e) => String(e ?? ''))
    : mcq.choices.map(() => '');
  // The tutor solves before it writes the choices (choices first gave keys that
  // matched no choice). That solution is the right answer's explanation.
  if (typeof mcq.work === 'string' && mcq.work.trim()) explanations[ci] = mcq.work.trim();
  // "(wait, recalculating...)": the numbers didn't work out, so neither does the key.
  if (explanations.some((e) => /\bwait\s*[,:]|\brecalculat|\blet me re-?(check|calculate|compute)/i.test(e))) return null;
  const topic = typeof mcq.topic === 'string' ? mcq.topic.trim().slice(0, 60) : '';
  // Gemini gives the choices and which is right; the order is ours (random).
  const shuffled = shuffleChoices({ choices: mcq.choices.map((c) => String(c)), explanations, answer: ci });
  return {
    question: String(mcq.question),
    choices: shuffled.choices,
    correctIndex: shuffled.answer,
    explanations: shuffled.explanations,
    ...(topic ? { topic } : {}),
  };
}

/**
 * Parse a single MCQ object from an AI response. Returns a clean MCQ or null.
 * Used by the AI Tutor's Practice MCQ mode.
 */
export function parseSingleMcq(raw) {
  const res = parser.parse(raw, false);
  if (!res.success || !res.data) return null;
  return coerceMcq(res.data);
}

/**
 * Parse an array of MCQs from an AI response (tolerates a single-object
 * response or an object wrapping a `questions`/`mcqs` array). Returns only the
 * valid, normalized MCQs.
 */
export function parseMcqArray(raw) {
  let data = null;
  const asArray = parser.parse(raw, true);
  if (asArray.success && Array.isArray(asArray.data)) {
    data = asArray.data;
  } else {
    const asObj = parser.parse(raw, false);
    if (asObj.success && asObj.data) {
      const d = asObj.data;
      if (Array.isArray(d)) data = d;
      else if (Array.isArray(d.questions)) data = d.questions;
      else if (Array.isArray(d.mcqs)) data = d.mcqs;
      else if (d.question) data = [d]; // single MCQ object
    }
  }
  if (!Array.isArray(data)) return [];
  return data.map(coerceMcq).filter(Boolean);
}

/**
 * Practice questions the tutor wrote as JSON inside another reply (asked for in
 * Explain mode, often in a code block after some prose): the JSON, and the prose
 * around it. Null when the reply holds none.
 */
export function splitMcqReply(text) {
  const s = String(text || '').trim();
  const isMcq = (t) => /^\s*[[{]/.test(t) && /"question"\s*:/.test(t) && /"choices"\s*:/.test(t);
  if (isMcq(s)) return { json: s, prose: '' };
  for (const m of s.matchAll(/^```([\w-]*)[^\n]*\n([\s\S]*?)(?:\n```[ \t]*$|$(?![\s\S]))/gm)) {
    if (/^(json)?$/i.test(m[1]) && isMcq(m[2])) {
      return { json: m[2], prose: (s.slice(0, m.index) + s.slice(m.index + m[0].length)).trim() };
    }
  }
  return null;
}

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

/**
 * How many questions a Practice MCQ request asks for: the number the student
 * typed ("give me 5 questions", "two more", "a question on osmosis"), else 10.
 * Capped at 20 so the set fits in one response.
 */
export function mcqCount(text = '', cap = 20) {
  const t = String(text).toLowerCase();
  const num = `(\\d{1,3}|${NUMBER_WORDS.slice(1).join('|')})`;
  const notUnit = '(?<!(?:unit|topic|chapter|section|period|frq|question|part)\\s)';
  const m = [
    // Right before the noun, allowing a few words between ("5 hard unit 2
    // questions"); "unit 3 questions" is a unit, not a count.
    `${notUnit}\\b${num}\\s+(?:[\\w-]+\\s+){0,3}?(?:mcqs?|questions?|problems?|qs)\\b`,
    `${notUnit}\\b${num}\\s+more\\b`,
    `\\b(?:just|only|another|(?:give|ask|write|make)(?:\\s+me)?)\\s+${num}\\b`,
  ].map((re) => t.match(new RegExp(re))).find(Boolean);
  if (m) return Math.min(/^\d/.test(m[1]) ? parseInt(m[1], 10) || 10 : NUMBER_WORDS.indexOf(m[1]), cap);
  // "another question", "a harder one", "another on mitosis"
  const single = /\b(?:a|an|another)\s+(?:[\w-]+\s+){0,3}?(?:question|mcq|problem|one)\b/.test(t)
    || /\banother\b(?!\s+(?:[\w-]+\s+){0,2}(?:set|quiz|round|batch|questions|mcqs|problems)\b)/.test(t);
  return single ? 1 : 10;
}

/**
 * In Practice MCQ mode with a set already in the chat: is this message asking
 * for new questions, or asking about the set? "Why is B wrong?" used to return
 * ten more questions. A bare topic ("osmosis") still means new questions.
 */
export function wantsNewQuestions(text = '') {
  const t = String(text).toLowerCase().trim();
  if (/\b(quiz|test) me\b/.test(t)
    || /\b(give|ask|write|generate|create|make|want|need|like)\s+(?:me\s+)?(?:[\w-]+\s+){0,4}?(questions?|mcqs?|quiz|set|another|more|one)\b(?<!\b(?:this|that|the|last|first) \w+)(?!\s*#?\d)/.test(t)
    || /\b(another|more|new|harder|easier)\s+(?:[\w-]+\s+){0,2}?(questions?|mcqs?|set|quiz|one|ones)\b/.test(t)
    || /\b(\d+|two|three|four|five|ten|some|a few)\s+more\s*([.!?]|please|on\b|about\b|$)/.test(t)
    || /^(another|more|again|next|continue|keep going|one more|\w+ more)\b/.test(t)) return true;
  return !(/\?\s*$/.test(t)
    || /\b(question|q|number|#)\s*\d+\b|\b(this|that|the) (one|question)\b|\b(choice|option|answer)\s+[a-d]\b/.test(t)
    || /^(answer|solve|check|show|tell|define|part|why|how|what|when|where|who|which|explain|can you|could you|wait|but|so|i |i'm|im |ok|okay|thanks|thank you|huh|is |are |does |do |shouldn't|isn't)/.test(t));
}

/**
 * Build a prompt that turns source material (e.g. an extracted MCQ answer-key
 * PDF, or a unit's notes) into a JSON array of AP-style MCQs.
 */
export function buildBatchMcqPrompt({ subjectName, sourceText, count = 10, instruction = '' }) {
  return `You are an expert ${subjectName} teacher building AP exam practice.

${instruction || `From the SOURCE MATERIAL below, produce up to ${count} AP exam-style multiple-choice questions. Prefer faithfully reconstructing questions that already exist in the source (with their correct answers) over inventing new ones.`}

RESPOND WITH ONLY A JSON ARRAY. Start with [ and end with ]. No prose, no markdown, no code fences.
Each element is an object with EXACTLY these keys:
{"question": "stem text", "choices": ["A","B","C","D"], "correctIndex": 0, "explanations": ["why A", "why B", "why C", "why D"]}
Rules:
- "choices" has exactly 4 strings. "correctIndex" is the 0-based index of the correct choice per the source's answer key.
- "explanations" has 4 strings, one per choice, explaining why each is right/wrong (use the source's rationale when present).
- The choices are shown in a random order, so never refer to a choice by its letter or position ("B", "the first option", "none of the above").
- Produce at most ${count} questions. If the source has fewer, return only those.
- Write any maths as LaTeX inside $...$ (powers, fractions, roots, integrals, Greek letters), never as x^2 or sqrt(x). This is JSON, so double every LaTeX backslash (but a line break stays \\n): "$\\\\frac{1}{x^2}$".
- Output MUST be valid JSON. No trailing commas. No text outside the array.
${cedExclusionsFor(subjectName) ? `\n${cedExclusionsFor(subjectName)}\n` : ''}
SOURCE MATERIAL:
${sourceText}`;
}

/**
 * Generate a batch of MCQs from source text. Returns a normalized MCQ array
 * (possibly empty if generation/parse fails).
 */
export async function generateMcqs({
  subjectName,
  sourceText,
  count = 10,
  instruction = '',
  maxOutputTokens = 8000,
  verify = true,
}) {
  const prompt = buildBatchMcqPrompt({ subjectName, sourceText, count, instruction });
  const resp = await geminiService.generateContent(prompt, { temperature: 0.4, maxTokens: maxOutputTokens, task: 'mcqGenerate' });
  const mcqs = parseMcqArray(String(resp || ''));
  if (!verify || !mcqs.length) return mcqs;
  // Whatever wrote the questions must not also be the one checking them.
  const author = geminiService.getLastResolvedModel?.()?.model || null;
  return verifyMcqs({ subjectName, mcqs, avoidModel: author });
}

/**
 * Second-opinion pass: a DIFFERENT model re-answers each question blind and we
 * keep only the ones it agrees on.
 *
 * A wrong answer key is the worst failure this app can have — it teaches the
 * student the wrong thing and they trust it. The router is asked to avoid the
 * model that generated the batch (`avoidModel`), so an idiosyncratic mistake by
 * one model doesn't survive.
 *
 * The checker solves first and judges every choice. Asked only for an answer it
 * guessed: on 84 banked maths questions it dropped 7+ good ones and missed most
 * with two right choices; with working shown it dropped 1-2 and caught them.
 *
 * Cheap by design: one extra call per BATCH, not per question. Fails open — if
 * the check itself errors we return the unverified batch rather than blocking
 * content.
 */
export async function verifyMcqs({ subjectName, mcqs, avoidModel = null }) {
  try {
    const roster = mcqs
      .map((m, i) => `${i}. ${m.question}\n${m.choices.map((c, j) => `   ${j}) ${c}`).join('\n')}`)
      .join('\n\n');

    const prompt = `You are an expert ${subjectName} exam grader. Answer each multiple-choice question below independently and correctly. Do NOT be influenced by question order or answer position.

RESPOND WITH ONLY A JSON ARRAY of objects, one per question, in the same order:
[{"i": 0, "work": "f'(x) = 6x - 4 = 0, x = 2/3", "verdicts": ["false", "false: only if x > 0", "true", "false"], "answer": 2, "confident": true}]
- "i" is the question number shown.
- "work" is your own solution in at most 25 words, done before you look at the choices. Show the calculation when there is one. Plain text, no LaTeX.
- "verdicts" judges every choice on its own, in order, as an answer to the question asked: "true" or "false", plus a reason of at most 8 words where it helps. Judge each one as if the other three were not there: two equal values, or two statements that both hold, are both "true". On a "best" or "most likely" question, only the best choice is "true".
- "answer" is the 0-based index of the choice YOU believe is correct.
- "confident" is false if the question is ambiguous, has no "true" choice, or has more than one.
No prose, no markdown, no code fences.

QUESTIONS:
${roster}`;

    const resp = await geminiService.generateContent(prompt, {
      temperature: 0,
      // Measured at 60-120 output tokens a question with the working shown.
      maxTokens: Math.min(8000, Math.max(2000, mcqs.length * 250)),
      task: 'verifyMcq',
      // Exempt here: practice tests have a daily budget, and the tutor's
      // per-question cost (mcqQuestion) already includes this check.
      usageCategory: 'practiceTest',
      // Both chains lead with the same flash-lite models, so without this the
      // "second opinion" was usually the same model grading its own work.
      avoidModel,
    });

    const verdicts = parser.parse(String(resp || ''), true);
    if (!verdicts.success || !Array.isArray(verdicts.data)) return mcqs;

    const byIndex = new Map(
      verdicts.data
        .filter((v) => v && Number.isInteger(Number(v.i)))
        .map((v) => [Number(v.i), v])
    );

    const kept = mcqs.filter((m, i) => {
      const v = byIndex.get(i);
      // No verdict for this question — keep it; the checker simply didn't cover it.
      if (!v) return true;
      if (v.confident === false) return false;
      // Two true choices is a broken question even when the checker names ours.
      if (Array.isArray(v.verdicts) && v.verdicts.length === m.choices.length
        && v.verdicts.filter((t) => /^\s*true/i.test(String(t))).length !== 1) return false;
      return Number(v.answer) === m.correctIndex;
    });

    // If the checker rejected nearly everything it is more likely the checker
    // misbehaved than that every question is wrong. Trust the batch instead.
    if (kept.length < mcqs.length * 0.34) return mcqs;
    return kept;
  } catch (e) {
    console.error('[mcq] verification failed, using unverified batch', e);
    return mcqs;
  }
}

/**
 * Run practice-test questions (options: [{ text, correct }]) through the same
 * blind second-model check. Non-MCQ questions pass through untouched.
 *
 * Practice tests skipped this, so an answer key the generator got wrong went
 * straight to students: one marked "20.0 µmol/min" correct for
 * v = 100·2/(5+2) ≈ 28.6 while its own explanation said 28.6.
 *
 * The source passage goes in with the question (trimmed), or the checker can't
 * answer stimulus-based items and would drop them as "not confident".
 */
export async function verifyOptionMcqs({ subjectName, questions = [], avoidModel = null, verify = verifyMcqs }) {
  // Check the key that will be graded: the numeric correctAnswer when there is
  // one, else the option flagged correct. Reading only the flags gave -1 for
  // string options, so a checker that agreed with the key still dropped them.
  const keyOf = (q) => (Number.isInteger(q.correctAnswer) && q.correctAnswer >= 0 && q.correctAnswer < q.options.length
    ? q.correctAnswer
    : q.options.findIndex((o) => o && o.correct === true));
  const mcqs = questions
    .map((q, i) => (q && q.type === 'mcq' && Array.isArray(q.options) ? {
      i,
      question: `${q.stimulus ? `Source: ${String(q.stimulus).slice(0, 1200)}\n\n` : ''}${q.question}`,
      choices: q.options.map((o) => String(o?.text ?? o)),
      correctIndex: keyOf(q),
    } : null))
    .filter(Boolean);
  if (!mcqs.length) return questions;
  // No key at all: nothing to grade against, so never keep it (the checker
  // keeps everything when it fails, which used to let these through).
  const keyless = new Set(mcqs.filter((m) => m.correctIndex < 0).map((m) => m.i));
  const kept = new Set((await verify({ subjectName, mcqs: mcqs.filter((m) => !keyless.has(m.i)), avoidModel }))
    .map((m) => m.i).filter((i) => !keyless.has(i)));
  return questions.filter((q, i) => !(q && q.type === 'mcq' && Array.isArray(q.options)) || kept.has(i));
}

/**
 * FRQ answer keys get the same second opinion. Generated rubrics and sample
 * answers often carry wrong values (grading already re-derives them, but
 * students still saw the wrong numbers in the rubric box). A different model
 * solves each part and returns corrected text; nothing is dropped, and any
 * failure keeps the original key.
 */
const KEY_CHECK_TYPES = new Set(['frq', 'calculator-frq', 'no-calculator-frq', 'long-frq', 'short-frq']);
// Essay subjects have no values to recompute; a "fix" could only rewrite the sample.
const NO_KEY_CHECK = /Language and Culture|Literature|English|History|Government|Psychology|Geography|Art History|Latin|African American|Music Theory/;
export async function verifyFrqKeys({ subjectName, questions = [], avoidModel = null, ask = (prompt, opts) => geminiService.generateContent(prompt, opts) }) {
  if (NO_KEY_CHECK.test(subjectName)) return questions;
  const frqs = questions
    .map((q, i) => (q && KEY_CHECK_TYPES.has(q.type) && (q.sampleAnswer || q.rubric?.scoringGuidelines) ? { q, i } : null))
    .filter(Boolean);
  if (!frqs.length) return questions;
  try {
    const roster = frqs.map(({ q }, n) => {
      const parts = Array.isArray(q.parts) ? q.parts.map((p, j) => `(${String.fromCharCode(97 + j)}) ${typeof p === 'string' ? p : (p?.text || '')}`).join('\n') : '';
      return `${n}. ${q.stimulus ? `Source: ${String(q.stimulus).slice(0, 1500)}\n` : ''}${q.question}\n${parts}\nSAMPLE ANSWER: ${q.sampleAnswer || '(none)'}\nSCORING GUIDELINES: ${q.rubric?.scoringGuidelines || '(none)'}`;
    }).join('\n\n');
    const prompt = `You are an expert ${subjectName} exam writer checking answer keys. For each free-response question below, solve every part yourself, step by step, in radians unless degrees are stated. Then compare with the sample answer and scoring guidelines.

RESPOND WITH ONLY A JSON ARRAY, one object per question, in order:
[{"i": 0, "ok": true}] when every value and conclusion in the key is right, or
[{"i": 0, "ok": false, "sampleAnswer": "...", "scoringGuidelines": "..."}] with the FULL corrected text when anything is wrong.
Keep the original wording and format; change only wrong numbers, points, and conclusions. Use $...$ for maths. No prose, no code fences.

QUESTIONS:
${roster}`;
    const resp = await ask(prompt, { temperature: 0, maxTokens: 6000, task: 'frqGrade', usageCategory: 'practiceTest', avoidModel, timeoutMs: 180000 });
    const verdicts = parser.parse(String(resp || ''), true);
    if (!verdicts.success || !Array.isArray(verdicts.data)) return questions;
    const out = [...questions];
    for (const v of verdicts.data) {
      const hit = frqs[Number(v?.i)];
      if (!hit || v.ok !== false) continue;
      const q = { ...hit.q };
      if (typeof v.sampleAnswer === 'string' && v.sampleAnswer.trim()) q.sampleAnswer = v.sampleAnswer;
      if (typeof v.scoringGuidelines === 'string' && v.scoringGuidelines.trim() && q.rubric) q.rubric = { ...q.rubric, scoringGuidelines: v.scoringGuidelines };
      out[hit.i] = q;
    }
    return out;
  } catch (e) {
    console.error('[frq] key check failed, using unchecked key', e);
    return questions;
  }
}

const mcqGenerator = { mcqCount, coerceMcq, parseSingleMcq, parseMcqArray, buildBatchMcqPrompt, generateMcqs, verifyMcqs, verifyOptionMcqs, verifyFrqKeys };
export default mcqGenerator;
