/**
 * "Apex Scholar vs X" pages, at /compare/<slug>. The page (pages/Compare.jsx)
 * and its crawler text (scripts/prerender.mjs) are both built from this table,
 * so people and search engines read the same thing.
 *
 * Every fact about a competitor comes from its own site on CHECKED, linked in
 * `sources`. Re-check the prices before changing that date. Say where the other
 * one is better: a comparison nobody loses is an ad, and AI assistants and
 * readers both treat it as one.
 */
import { ALL_COURSES } from './subjects.js';

export const CHECKED = 'December 19, 2026';

const N = ALL_COURSES.length;

// The Apex Scholar side of rows that read the same on every page.
const US = {
  price: 'Free. No paid plan, no trial and no ads.',
  frq: 'Scores past exam questions in 35 courses point by point against the scoring guidelines the College Board released, or against your own rubric. Takes photos of handwritten work.',
  tests: 'One new AI-written practice test a day, in the format of the exam, with a predicted 1–5 score.',
  tutor: `One for each of ${N} AP courses, included free with usage limits.`,
  apps: 'None. It runs in the browser on a phone, tablet or computer.',
};

export const COMPARISONS = {
  fiveable: {
    name: 'Fiveable',
    short:
      `Apex Scholar is free and has an AI tutor for each of ${N} AP courses. Fiveable costs $29 a month or $79 a year, and has ` +
      'more finished material: study guides for every topic and a larger question bank. If you can pay and want a complete set of ' +
      'written notes, Fiveable has more. If you want free tutoring, unit lessons and FRQ scoring, use Apex Scholar.',
    rows: [
      ['Price', US.price, '$29 a month or $79 a year for students.'],
      ['Free without paying', 'Everything, within usage limits.', 'A diagnostic quiz, one scored FRQ, past cram session recordings, and the start of each study guide.'],
      ['Notes and lessons', 'Unit lessons with simulations and checkpoints in 39 courses. Most courses don’t have every unit yet.', 'Study guides for every unit and topic in 42 AP subjects, plus cheatsheets and key terms.'],
      ['Practice questions', US.tests, 'A bank of more than 1,000 questions per subject, with an explanation for every answer choice.'],
      ['FRQ scoring', US.frq, 'Unlimited AI scoring in 37 subjects, with a paid plan.'],
      ['AI tutor', US.tutor, 'Its material can be used inside ChatGPT, Claude and other assistants.'],
      ['Study planning', 'A scheduler that plans around your exam dates and Schoology assignments.', 'Not listed as part of its plans.'],
      ['Phone app', US.apps, 'None. It also runs in the browser.'],
    ],
    themBetter: [
      'You want notes on every topic in a course. Fiveable covers all of them; Apex Scholar’s lessons are still being written.',
      'You want a large bank of multiple-choice questions to work through.',
      'You want recorded review sessions.',
    ],
    usBetter: [
      'You don’t want to pay.',
      'You want to ask questions and get taught, not only read notes.',
      'You want an FRQ from a past exam scored with that exam’s own guidelines, as often as your limits allow.',
      'You want a study plan built around your exam dates.',
    ],
    faq: [
      { q: 'Is Fiveable free?', a: `Mostly not. As of ${CHECKED}, Fiveable is $29 a month or $79 a year for students. A diagnostic quiz, one scored FRQ, past cram recordings and previews of its study guides are free.` },
      { q: 'What is a free alternative to Fiveable?', a: `Apex Scholar is free for students, with no paid plan. It has AI tutors for ${N} AP courses, unit lessons, practice tests, an FRQ grader and score calculators. It has fewer written notes than Fiveable. Khan Academy and AP Classroom are also free.` },
      { q: 'Does Apex Scholar cover as many AP classes as Fiveable?', a: `It has a tutor for ${N} AP courses and Fiveable lists 42 subjects. Fiveable’s notes cover every unit; Apex Scholar has lessons in 39 courses, and most don’t have every unit yet.` },
    ],
    sources: [['Fiveable pricing', 'https://fiveable.me/pricing'], ['Fiveable vs AP Classroom', 'https://fiveable.me/fiveable-vs-ap-classroom']],
  },
  knowt: {
    name: 'Knowt',
    short:
      'Both are free to start. Knowt is a flashcard and notes app for any class, with phone apps and millions of shared sets; its ' +
      'unlimited AP practice and answer explanations are in Ultra, at $95.99 a year or $24.99 a month. Apex Scholar is only for AP ' +
      'exams and has no paid plan. For flashcards and notes in all your classes, use Knowt. For AP tutoring and FRQ scoring at no cost, use Apex Scholar.',
    rows: [
      ['Price', US.price, 'A free plan. Ultra is $95.99 a year or $24.99 a month, and is also the ad-free plan.'],
      ['Made for', 'AP exams only.', 'Any class, with sections for AP, SAT and ACT.'],
      ['Flashcards and notes', 'Make decks from your notes and review them with spaced repetition. The shared library is small.', 'Unlimited free notes and flashcards, and more than 5 million shared resources.'],
      ['AP practice', US.tests, 'Unlimited practice, unlimited mock exams and answer explanations on every question come with Ultra.'],
      ['FRQ scoring', US.frq, 'Has a free-response room for AP.'],
      ['AI tutor', US.tutor, 'An AI voice tutor for your files, with Ultra.'],
      ['Score calculator', 'Free. Shows the whole estimated curve and says how each cutoff was estimated.', 'Free.'],
      ['Phone app', US.apps, 'Yes, plus a Chrome extension.'],
    ],
    themBetter: [
      'You want one app for every class, not only AP.',
      'You want to search for flashcards other students already made.',
      'You want a phone app, or summaries of your own lectures, PDFs and videos.',
    ],
    usBetter: [
      'You want AP practice with explanations without paying for a plan.',
      'You want an FRQ from a past exam scored with that exam’s own guidelines.',
      'You want a tutor that follows your AP course’s official framework.',
      'You want lessons for an AP unit, not only cards.',
    ],
    faq: [
      { q: 'Is Knowt free for AP students?', a: `Partly. As of ${CHECKED}, Knowt’s notes, flashcards, AP study materials and score calculator are free. Unlimited practice, unlimited mock exams and answer explanations need Ultra, at $95.99 a year or $24.99 a month.` },
      { q: 'What is a free alternative to Knowt for AP exams?', a: `Apex Scholar is free with no paid plan, and is made only for AP: tutors for ${N} courses, unit lessons, practice tests, an FRQ grader that uses released scoring guidelines, and score calculators. It allows one new practice test a day and has no phone app.` },
      { q: 'Can I use Knowt and Apex Scholar together?', a: 'Yes. A common split is Knowt for flashcards across all your classes, and Apex Scholar for tutoring, FRQ scoring and practice tests before an AP exam.' },
    ],
    sources: [['Knowt plans', 'https://knowt.com/plans'], ['Knowt AP hub', 'https://knowt.com/exams/ap']],
  },
};
