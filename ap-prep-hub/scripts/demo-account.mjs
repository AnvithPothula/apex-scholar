/**
 * The demo-video account: one login with everything the script shows on screen.
 *
 *   node scripts/demo-account.mjs                  dry run, writes nothing
 *   node scripts/demo-account.mjs --write          create the account, or reset it to fresh data
 *   node scripts/demo-account.mjs --set-password   type its password (hidden)
 *   node scripts/demo-account.mjs --delete         remove the account, its data and its class
 *
 * Run --write again on the day of recording: due dates are counted from today,
 * and it clears whatever the last take left behind. The class keeps its code.
 *
 * It only touches the account with its own fixed id, and stops if the email
 * belongs to anyone else. Classmates are roster rows with made-up
 * names, not accounts. No made-up answers go into responseSets: the nightly
 * adaptive-rollup would use them to rate real questions.
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { completionRecord } from '../src/components/onboarding/onboardingState.js';
import { generateClassCode } from '../src/utils/classCode.js';

const UID = 'demo-video-account';
const EMAIL = 'demo@apex-scholar.com';
const NAME = 'Demo Account';
const CALC = 'AP Calculus AB';
const UNIT = {
  1: 'Unit 1: Limits and Continuity',
  2: 'Unit 2: Differentiation: Definition and Fundamental Properties',
  3: 'Unit 3: Differentiation: Composite, Implicit, and Inverse Functions',
  4: 'Unit 4: Contextual Applications of Differentiation',
};

// [name, questions answered, answered correctly, tests taken]
const CLASSMATES = [
  ['Maya R.', 84, 76, 4], ['Ethan K.', 112, 96, 5], ['Priya S.', 63, 53, 3], ['Lucas M.', 95, 76, 4],
  ['Hannah W.', 48, 37, 2], ['Omar D.', 71, 52, 3], ['Chloe T.', 57, 40, 3], ['Noah P.', 42, 28, 2],
  ['Zoe C.', 36, 22, 2], ['Ben A.', 6, 4, 1], ['Sofia L.', 0, 0, 0],
];

// Shared by the test and the class question set: section id + index into [precheck, ...checkpoints].
const TEST_MIXED = [[1, '1.5–1.7', 1], [1, '1.5–1.7', 2], [1, '1.8', 1], [1, '1.10–1.13', 2], [1, '1.14–1.15', 1], [1, '1.16', 1],
  [2, '2.1', 2], [2, '2.2', 2], [2, '2.3', 1], [2, '2.4', 1], [2, '2.5–2.6', 1], [2, '2.7', 1], [2, '2.8–2.10', 1], [2, '2.8–2.10', 2],
  [3, '3.1', 1], [3, '3.1', 2], [3, '3.2', 1], [3, '3.3', 1], [3, '3.4', 1], [3, '3.6', 1]];
const MIXED_WRONG = [3, 5, 8, 13, 14, 16, 17, 18]; // 12 of 20: a predicted 4
const TEST_UNIT4 = [[4, '4.1', 1], [4, '4.2', 1], [4, '4.2', 2], [4, '4.3', 1], [4, '4.3', 2], [4, '4.4', 0], [4, '4.5', 0], [4, '4.6', 1], [4, '4.6', 2], [4, '4.7', 1]];
const UNIT4_WRONG = [1, 2, 4, 6, 8, 9]; // 4 of 10: the weakest area
const CLASS_SET = [[4, '4.4', 0], [4, '4.4', 1], [4, '4.4', 2], [4, '4.5', 1], [4, '4.5', 2]];

const HOMEWORK = [
  // [title, course, minutes, type, difficulty, days until due, what it says]
  ['Related Rates Problem Set', CALC, 45, 'homework', 'Medium', 2, 'Problems 1–12. Show the equation before you substitute.'],
  ['Period 5 Reading Notes', 'AP U.S. History', 40, 'reading', 'Easy', 3, 'Manifest Destiny through the Compromise of 1850.'],
  ['Cellular Respiration Lab Report', 'AP Biology', 90, 'lab', 'Hard', 4, 'Include the graph and a claim, evidence and reasoning paragraph.'],
  ['FRQ Practice: Rates in Context', CALC, 30, 'homework', 'Medium', 5, 'One released free-response question, timed.'],
  ['Rhetorical Analysis Draft', 'AP English Language and Composition', 90, 'essay', 'Hard', 7, 'Full draft with a thesis and two body paragraphs.'],
  ['Study for Unit 4 Test', CALC, 120, 'test', 'Hard', 8, 'Related rates, linear approximation and L’Hospital’s rule.'],
  ['DBQ Outline: Causes of the Civil War', 'AP U.S. History', 60, 'essay', 'Medium', 9, 'Group the documents and write a thesis.'],
  ['Unit 3 Review Guide', 'AP Biology', 45, 'homework', 'Medium', 10, 'Enzymes, photosynthesis and respiration.'],
];

const DECKS = [
  ['Derivative Rules', CALC, 'Differentiation', 80, [
    ['Power rule: $\\frac{d}{dx}x^n$', '$nx^{n-1}$'],
    ['Product rule: $\\frac{d}{dx}[f(x)g(x)]$', "$f'(x)g(x) + f(x)g'(x)$"],
    ['Quotient rule: $\\frac{d}{dx}\\left[\\frac{f(x)}{g(x)}\\right]$', "$\\frac{f'(x)g(x) - f(x)g'(x)}{[g(x)]^2}$"],
    ['Chain rule: $\\frac{d}{dx}f(g(x))$', "$f'(g(x)) \\cdot g'(x)$"],
    ['$\\frac{d}{dx}\\sin x$', '$\\cos x$'],
    ['$\\frac{d}{dx}\\cos x$', '$-\\sin x$'],
    ['$\\frac{d}{dx}\\tan x$', '$\\sec^2 x$'],
    ['$\\frac{d}{dx}e^x$', '$e^x$'],
    ['$\\frac{d}{dx}\\ln x$', '$\\frac{1}{x}$, for $x > 0$'],
    ['$\\frac{d}{dx}\\arctan x$', '$\\frac{1}{1 + x^2}$'],
  ]],
  ['Cellular Energetics', 'AP Biology', 'Unit 3', 50, [
    ['What does an enzyme do to activation energy?', 'Lowers it, so the reaction goes faster.'],
    ['Where do the light-dependent reactions happen?', 'In the thylakoid membranes of the chloroplast.'],
    ['Where does the Calvin cycle happen?', 'In the stroma of the chloroplast.'],
    ['Where does glycolysis happen?', 'In the cytosol.'],
    ['What drives ATP synthase?', 'Protons flowing down their gradient across the membrane.'],
    ['What is the final electron acceptor in aerobic respiration?', 'Oxygen, which forms water.'],
  ]],
  ['Period 5 Key Terms', 'AP U.S. History', '1844–1877', 30, [
    ['Manifest Destiny', 'The belief that the United States was meant to expand across North America.'],
    ['Compromise of 1850', 'Admitted California as a free state and passed a stronger Fugitive Slave Act.'],
    ['Kansas–Nebraska Act (1854)', 'Let settlers vote on slavery, which undid the Missouri Compromise line.'],
    ['Dred Scott v. Sandford (1857)', 'Ruled that Black Americans were not citizens and that Congress could not ban slavery in the territories.'],
    ['Emancipation Proclamation (1863)', 'Declared enslaved people free in areas still in rebellion.'],
    ['Fourteenth Amendment (1868)', 'Birthright citizenship, due process and equal protection of the laws.'],
  ]],
];

/** Same id src/services/srs.js cardId gives, so re-missing a question updates its card. */
export function cardId(subject, text) {
  const key = `${subject}|${text.trim().toLowerCase()}`;
  let h = 0;
  for (let i = 0; i < key.length; i += 1) h = (h * 31 + key.charCodeAt(i)) | 0;
  return `c${(h >>> 0).toString(36)}`;
}

/** A pack question with its right answer moved to slot `n % 4` (packs always keep it first). */
function pick(packs, [unit, section, index], n) {
  const s = packs[unit].sections.find((x) => x.id === section);
  const q = [s.precheck, ...s.checkpoints][index];
  const at = (n * 3 + 1) % 4;
  const move = ([right, ...rest]) => [...rest.slice(0, at), right, ...rest.slice(at)];
  return { unit: UNIT[unit], question: q.question, choices: move(q.choices), answer: at, explanations: move(q.explanations) };
}

function savedTest(packs, uid, refs, wrong, apScore, units, createdAt, minutes) {
  const picked = refs.map((r, i) => pick(packs, r, i));
  const questions = picked.map((q, i) => ({
    id: i + 1, type: 'mcq', unit: q.unit, question: q.question, options: q.choices, correctAnswer: q.answer,
    explanation: q.explanations[q.answer].replace(/^Correct\.\s*/, ''), stimulus: '', sampleAnswer: '', prompt: '', documents: [],
  }));
  const userAnswers = Object.fromEntries(questions.map((q, i) => [q.id, wrong.includes(i) ? (q.correctAnswer + 1) % 4 : q.correctAnswer]));
  const score = questions.length - wrong.length;
  const percentage = Math.round((score / questions.length) * 100);
  const none = { correct: 0, total: 0, percentage: 0 };
  return {
    doc: {
      userId: uid, subject: CALC, section: 'mcq', subsection: null, selectedUnits: units, questions, userAnswers, createdAt, timeSpent: minutes,
      results: {
        score, totalPoints: questions.length, percentage, apScore, scoreEstimate: null,
        timeSpent: minutes, overtimeMinutes: 0,
        breakdown: { mcq: { correct: score, total: questions.length, percentage }, frq: none, saq: none, dbq: none, leq: none, writing: none },
        questionResults: questions.map((q, i) => ({
          questionId: q.id, correct: !wrong.includes(i), ungraded: false, skipped: false, score: wrong.includes(i) ? 0 : 1, maxPoints: 1,
          userAnswer: userAnswers[q.id], correctAnswer: q.correctAnswer, feedback: q.explanation, breakdown: {}, strengths: [], improvements: [],
        })),
      },
    },
    misses: wrong.map((i) => {
      const q = picked[i];
      const chosen = userAnswers[i + 1];
      const choice = (k) => `${'ABCD'[k]}) ${q.choices[k]}`;
      return {
        id: cardId(CALC, q.question), subject: CALC, unit: units.length === 1 ? units[0] : null, question: q.question, stimulus: '',
        options: q.choices, correctIndex: q.answer, userAnswer: choice(chosen), correctAnswer: choice(q.answer),
        explanation: q.explanations[q.answer].replace(/^Correct\.\s*/, ''), ease: 2.5, reps: 0, interval: 0, lapses: 0,
        createdAt: createdAt.getTime(), due: createdAt.getTime(),
      };
    }),
  };
}

/** Every document the account needs, as { path: data }. Pure: no network, no clock. */
export function buildDemo({ uid, code, packs, now }) {
  const day = (offset, h = 23, m = 59) => { const d = new Date(now); d.setDate(d.getDate() + offset); d.setHours(h, m, 0, 0); return d; };
  const docs = {};
  const school = [{ range: '08:00-15:00', name: 'School' }];
  docs[`users/${uid}`] = {
    fullName: NAME, displayName: NAME, email: EMAIL, theme: 'light',
    chatbotContext: 'I am a visual learner and prefer examples.',
    avatarGradient: 'linear-gradient(135deg, #0d9488, #14b8a6)',
    subjects: ['calculusAB', 'biology', 'usHistory', 'englishLanguageAndComposition'],
    // Nobody reads this inbox, so no digests or announcements.
    emailOptIn: false,
    studyPreferences: {
      sessionLength: 50, breakLength: 10, longBreakLength: 30, maxStudyHoursPerDay: 3, studyStartTime: 15, studyEndTime: 21,
      weekendStudy: true, studyIntensity: 'moderate', preferMorningStudy: false, maxConcurrentSubjects: 3,
      difficultTasksInMorning: false, avoidPostLunchDip: false, procrastinationBuffer: 0.2,
    },
    blackoutDates: { monday: school, tuesday: school, wednesday: school, thursday: school, friday: school, saturday: [], sunday: [] },
    createdAt: day(-30, 16, 0), createdAtIsBackfill: false, lastSeenAt: now,
    ...completionRecord(now), // or the welcome tour opens over the first shot in a fresh window
  };

  // Practice: the newer test is the one to open on camera.
  const unit4 = savedTest(packs, uid, TEST_UNIT4, UNIT4_WRONG, 3, [UNIT[4]], day(-6, 19, 20), 21);
  const mixed = savedTest(packs, uid, TEST_MIXED, MIXED_WRONG, 4, [UNIT[1], UNIT[2], UNIT[3]], day(-2, 17, 45), 41);
  docs[`practiceTests/${uid}_unit4`] = unit4.doc;
  docs[`practiceTests/${uid}_mixed`] = mixed.doc;
  docs[`users/${uid}/progress/reviewQueue`] = { cards: [...mixed.misses, ...unit4.misses], updatedAt: now };
  DECKS.forEach(([title, subject, topic, progress, cards], i) => {
    docs[`flashcardDecks/${uid}_${i}`] = {
      userId: uid, title, subject, topic, description: '', difficulty: 'Medium', progress, isPublic: false, creatorName: NAME,
      cards: cards.map(([question, answer]) => ({ question, answer })), cardCount: cards.length,
      createdAt: day(-20 + i, 18, 0), lastStudied: day(-1 - i, 20, 0),
    };
  });
  [[-2, 'practice_test', CALC, 41, { questionsAnswered: 20, correctAnswers: 12 }], [-6, 'practice_test', CALC, 21, { questionsAnswered: 10, correctAnswers: 4 }],
    [-1, 'flashcards', CALC, 12, { cardsStudied: 10, accuracy: 80 }], [-3, 'flashcards', 'AP Biology', 15, { cardsStudied: 6, accuracy: 67 }],
    [-8, 'flashcards', 'AP U.S. History', 10, { cardsStudied: 6, accuracy: 50 }]].forEach(([offset, type, subject, duration, extra], i) => {
    docs[`studySessions/${uid}_${i}`] = { userId: uid, type, subject, duration, ...extra, timestamp: day(offset, 19, 0) };
  });

  // Scheduler: homework as the Schoology import saves it.
  HOMEWORK.forEach(([name, subject, minutes, type, difficulty, due, description], i) => {
    docs[`users/${uid}/tasks/demo${i}`] = {
      name, subject, type, difficulty, estimated_time: minutes, timeRequired: minutes / 60, timeSpent: 0, deadline: day(due),
      description, pages: 0, priority: due <= 4 ? 'high' : 'medium', source: 'schoology', schoologyId: `demo-${i}`, courseId: null,
      courseName: subject, courseCode: '', is_completed: false, syncedAt: now, synced_from_schoology: true,
      created_at: new Date(now.getTime() - i * 60000), // listed newest first, so soonest due on top
    };
  });

  // The class, owned by this account.
  const klass = `classes/${code}`;
  docs[klass] = {
    name: 'Period 2 AP Calculus AB', subjects: [CALC], ownerIds: [uid], ownerId: uid, ownerName: NAME,
    memberCount: CLASSMATES.length + 1, archived: false, createdAt: day(-28, 9, 0),
  };
  docs[`users/${uid}/classes/${code}`] = { classId: code, name: 'Period 2 AP Calculus AB', subjects: [CALC], joinedAt: day(-28, 9, 0) };
  const member = (id, displayName, answered, correct, tests) => ({
    userId: id, displayName, questionsAnswered: answered, correctAnswers: correct, testsTaken: tests, joinedAt: day(-27, 10, 0), lastActive: day(-1, 18, 0),
  });
  docs[`${klass}/members/${uid}`] = member(uid, NAME, 0, 0, 0);
  const students = CLASSMATES.map(([name, ...stats], i) => {
    const id = `demo-student-${i + 1}`;
    docs[`${klass}/members/${id}`] = member(id, name, ...stats);
    return { id, name };
  });

  const assignment = (id, fields, due, posted) => {
    docs[`${klass}/assignments/${id}`] = {
      subject: CALC, instructions: '', countsOnLeaderboard: false, config: {}, items: [], mode: 'same', perStudent: null, shuffleChoices: false,
      createdBy: uid, createdByName: NAME, createdAt: day(posted, 8, 0), updatedAt: day(posted, 8, 0), ...fields, dueAt: day(due).toISOString(),
    };
  };
  const submit = (id, st, fields) => { docs[`${klass}/assignments/${id}/submissions/${st.id}`] = { userId: st.id, displayName: st.name, updatedAt: day(-1, 20, 0), ...fields }; };

  const set = CLASS_SET.map((r, i) => ({ id: `rr${i + 1}`, ...pick(packs, r, i) }));
  assignment('related-rates-check', {
    title: 'Related rates check', type: 'questions', instructions: 'Five questions. Set up the equation before you substitute.',
    config: { topic: 'Unit 4: related rates' }, items: set.map(({ id, question, choices }) => ({ id, type: 'mcq', question, choices })),
  }, -1, -6);
  docs[`${klass}/assignments/related-rates-check/private/key`] = {
    items: Object.fromEntries(set.map((q) => [q.id, { correctIndex: q.answer, explanations: q.explanations }])),
  };
  // How many each classmate got right; the last one hasn't started.
  [5, 5, 4, 4, 4, 3, 3, 3, 2, 2].forEach((right, i) => {
    const answers = Object.fromEntries(set.map((q, k) => [q.id, (k + i) % 5 < right ? q.answer : (q.answer + 1) % 4]));
    submit('related-rates-check', students[i], {
      answers, itemIds: set.map((q) => q.id), status: 'submitted', submittedAt: day(-2, 19, i * 4), mcqScore: right, mcqMax: 5,
      mcqResults: Object.fromEntries(set.map((q) => [q.id, { chosen: answers[q.id], correctIndex: q.answer, correct: answers[q.id] === q.answer }])),
    });
  });

  const cb = 'https://apcentral.collegeboard.org/media/pdf/ap24';
  assignment('coffee-frq', {
    title: '2024 FRQ 1: cooling coffee', type: 'pastFrq', instructions: 'Parts (a) and (d). Include units and reasons.',
    config: {
      exam: { year: 2024, label: '', frq: `${cb}-frq-calculus-ab.pdf`, sg: `${cb}-sg-calculus-ab.pdf` },
      questionTitle: 'Question 1', questionLabel: 'Question 1', points: 9, selectedParts: ['a', 'd'],
    },
  }, 4, -2);
  assignment('unit-4-pack', {
    title: 'Learn Unit 4', type: 'studyPack',
    config: { pack: 'ap-calculus-ab/unit-4', packTitle: UNIT[4] },
  }, 7, -2);
  students.slice(0, 4).forEach((st) => submit('unit-4-pack', st, { status: 'done', submittedAt: day(-1, 20, 0).toISOString() }));
  return docs;
}

export async function loadPacks() {
  const load = async (n) => (await import(`../src/data/packs/apCalculusABUnit${n}.js`)).default;
  return { 1: await load(1), 2: await load(2), 3: await load(3), 4: await load(4) };
}

// ---- Firestore -------------------------------------------------------------
function connect() {
  const require = createRequire(import.meta.url);
  require('dotenv').config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.env') });
  const { app, error } = require('../netlify/lib/firebaseAdmin.js').getAdminApp();
  if (!app) throw new Error(error);
  return { auth: app.auth(), db: app.firestore() };
}

async function findDemo({ auth }) {
  const user = await auth.getUserByEmail(EMAIL).catch((e) => { if (e.code === 'auth/user-not-found') return null; throw e; });
  if (user && user.uid !== UID) throw new Error(`${EMAIL} belongs to another account. Nothing was changed.`);
  return user;
}

/** Remove everything the demo account owns; returns its class code so a reset keeps the same link. */
async function clear(db, uid) {
  const classes = await db.collection('classes').where('ownerId', '==', uid).get();
  const owned = await Promise.all(['practiceTests', 'flashcardDecks', 'studySessions', 'conversations', 'testProgress', 'diagnosticResults', 'userProgress', 'responseSets', 'responses']
    .map((c) => db.collection(c).where('userId', '==', uid).get()));
  for (const ref of [...classes.docs, ...owned.flatMap((s) => s.docs)].map((d) => d.ref)) await db.recursiveDelete(ref);
  await db.recursiveDelete(db.doc(`users/${uid}`));
  return classes.docs[0]?.id || null;
}

function askHidden(prompt) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl.question(prompt, (answer) => { rl.close(); process.stdout.write('\n'); resolve(answer); });
    rl._writeToOutput = () => {};
  });
}

async function main(args) {
  if (args.includes('--set-password')) {
    const fb = connect();
    const user = await findDemo(fb);
    if (!user) throw new Error('No demo account yet. Run with --write first.');
    const password = await askHidden(`New password for ${EMAIL} (hidden, 8+ characters, with a number): `);
    if (password.length < 8) throw new Error('Too short. Nothing was changed.');
    if (password !== await askHidden('Type it again: ')) throw new Error("They don't match. Nothing was changed.");
    await fb.auth.updateUser(user.uid, { password });
    console.log(`Password set. Sign in with ${EMAIL}.`);
    return;
  }
  const packs = await loadPacks();
  if (args.includes('--delete')) {
    const fb = connect();
    const user = await findDemo(fb);
    if (!user) { console.log('No demo account.'); return; }
    await clear(fb.db, user.uid);
    await fb.auth.deleteUser(user.uid);
    console.log(`Deleted ${EMAIL}, its data and its class.`);
    return;
  }
  if (!args.includes('--write')) {
    const docs = buildDemo({ uid: 'UID', code: 'CLASSCDE', packs, now: new Date() });
    Object.keys(docs).forEach((p) => console.log(p));
    console.log(`\n${Object.keys(docs).length} documents. Nothing written; add --write.`);
    return;
  }
  const fb = connect();
  let user = await findDemo(fb);
  const kept = user && await clear(fb.db, user.uid);
  // Verified, so the "Confirm your email" bar stays off the recording.
  if (!user) user = await fb.auth.createUser({ uid: UID, email: EMAIL, displayName: NAME, emailVerified: true });
  let code = kept;
  while (!code) {
    const candidate = generateClassCode();
    if (!(await fb.db.doc(`classes/${candidate}`).get()).exists) code = candidate;
  }
  const docs = buildDemo({ uid: user.uid, code, packs, now: new Date() });
  const batch = fb.db.batch(); // under Firestore's 500-write limit, so it's all or nothing
  Object.entries(docs).forEach(([p, data]) => batch.set(fb.db.doc(p), data));
  await batch.commit();
  console.log(`Wrote ${Object.keys(docs).length} documents for ${EMAIL}. Class link: https://apex-scholar.com/join/${code}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1); });
}
