/**
 * Per-page title / description / canonical.
 *
 * Every route served the one generic <title> from index.html, so a search for
 * "ap bio score calculator" had nothing to match — the page existed, was
 * public, and was in the sitemap, but was indistinguishable from every other
 * page in the index.
 *
 * Google renders JS before indexing, so setting these at runtime works; the
 * builders are pure and tested, the DOM write is a one-line hook.
 */

/** Nicknames students actually search ("ap bio", "apush"). They go in the
 *  description as search terms; titles use the official course name, the
 *  same one every page shows (constants/subjects). Keyed by official name. */
const ALIASES = {
  'AP Biology': ['AP Bio'],
  'AP Chemistry': ['AP Chem'],
  'AP Calculus AB': ['AP Calc AB'],
  'AP Calculus BC': ['AP Calc BC'],
  'AP Precalculus': ['AP Precalc'],
  'AP U.S. History': ['APUSH', 'AP US History'],
  'AP World History: Modern': ['AP World'],
  'AP European History': ['AP Euro'],
  'AP Environmental Science': ['APES'],
  'AP Computer Science A': ['AP CSA'],
  'AP Computer Science Principles': ['AP CSP'],
  'AP U.S. Government and Politics': ['AP Gov'],
  'AP Comparative Government and Politics': ['AP Comp Gov'],
  'AP Psychology': ['AP Psych'],
  'AP Macroeconomics': ['AP Macro'],
  'AP Microeconomics': ['AP Micro'],
  'AP Statistics': ['AP Stats'],
  'AP Physics 1: Algebra-Based': ['AP Physics 1'],
  'AP Physics 2: Algebra-Based': ['AP Physics 2'],
  'AP Physics C: Mechanics': ['AP Physics C Mech'],
  'AP Physics C: Electricity and Magnetism': ['AP Physics C E&M'],
  'AP English Language and Composition': ['AP Lang'],
  'AP English Literature and Composition': ['AP Lit'],
  'AP Human Geography': ['AP HuG'],
  'AP Spanish Language and Culture': ['AP Spanish'],
  'AP Spanish Literature and Culture': ['AP Spanish Lit'],
  'AP French Language and Culture': ['AP French'],
  'AP German Language and Culture': ['AP German'],
  'AP Chinese Language and Culture': ['AP Chinese'],
  'AP Italian Language and Culture': ['AP Italian'],
  'AP Japanese Language and Culture': ['AP Japanese'],
  'AP Business with Personal Finance': ['AP Business'],
};

export const aliasesFor = (subject) => ALIASES[subject] || [];

/** The May exam a page is for: from August on, next May's (the AP year runs
 *  with the school year, as in services/academicYear, which this file can't
 *  import because the prerender loads it on its own). */
export function examYear(now = new Date()) {
  return now.getMonth() >= 7 ? now.getFullYear() + 1 : now.getFullYear();
}

/** Under ~65 chars survives untruncated in a result listing; long course
 *  names drop the brand rather than being shortened. The year is there
 *  because students search "ap bio score calculator 2027", and every page
 *  ranking above us had it. */
export function scoreCalculatorTitle(subject, now = new Date()) {
  const year = examYear(now);
  if (!subject) return `AP Score Calculator ${year} — Apex Scholar`;
  const full = `${subject} Score Calculator ${year} — Apex Scholar`;
  return full.length <= 65 ? full : `${subject} Score Calculator ${year}`;
}

/** Kept near 160 characters, where a result snippet is cut off. */
export function scoreCalculatorDescription(subject, now = new Date()) {
  if (!subject) {
    return 'Free AP score calculators for every subject. Turn raw section scores into an estimated 1–5 and see the curve behind it.';
  }
  const aliases = aliasesFor(subject);
  const name = aliases.length ? `${subject} (${aliases.join(', ')})` : subject;
  const base = `Free ${name} score calculator for ${examYear(now)}. Enter your multiple-choice and free-response points to get a predicted 1–5`;
  const full = `${base} and the points to the next score.`;
  return full.length <= 165 ? full : `${base}.`;
}

/** index.html's robots value, for pages search engines should list. */
export const INDEX_ROBOTS = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
/** For pages with nothing to search for (sign-in, a 404, signed-in screens). */
export const NOINDEX_ROBOTS = 'noindex, follow';

export function canonicalFor(path, origin = 'https://apex-scholar.com') {
  const clean = String(path || '/').split('?')[0].split('#')[0].replace(/\/+$/, '');
  return `${origin}${clean || '/'}`;
}

/**
 * The tutor page for one course ("/ai-tutors/ap-biology"). Shared by the page
 * and the prerender so a crawler that skips JavaScript reads the same head.
 * Official name when it fits in 65 characters, else the short form, else no brand.
 */
export function tutorTitle(name, short = name) {
  for (const n of [name, short]) {
    const t = `Free ${n} AI Tutor — Apex Scholar`;
    if (t.length <= 65) return t;
  }
  return `Free ${short} AI Tutor`;
}

export function tutorDescription(name, blurb = '') {
  const aliases = aliasesFor(name);
  const leads = [aliases.length && `Ask a free AI tutor anything in ${name} (${aliases.join(', ')}).`, `Ask a free AI tutor anything in ${name}.`].filter(Boolean);
  // The course summary is the useful part, so the generic tail and then the
  // nicknames go before it does.
  const tries = leads.flatMap((lead) => [`${lead} ${blurb} Step-by-step help, no sign-up needed.`, `${lead} ${blurb} No sign-up needed.`, `${lead} ${blurb}`]);
  tries.push(`${leads[0]} Step-by-step help, no sign-up needed.`);
  return tries.map((d) => d.replace(/\s+/g, ' ').trim()).find((d) => d.length <= 165) || leads[leads.length - 1];
}

/** How a calculator's cut points were made, in words (see apScoreModels). */
const BASIS = {
  chart: "estimated from the College Board's released conversion charts for this exam, re-anchored to the 2026 score distribution",
  blend: 'estimated from released conversion charts for an earlier version of this exam, re-anchored to the 2026 score distribution and averaged with a model fitted across all AP exams',
  pooled: "extrapolated from a model fitted across every released AP conversion chart, applied to this exam's 2026 score distribution",
  typical: 'extrapolated from a model fitted across released AP conversion charts at a typical score distribution, because this course has no score history yet',
};
export const cutoffBasisText = (basis) => BASIS[basis] || BASIS.pooled;

/**
 * Questions students search next to "score calculator". The page shows them
 * and the prerender marks them up as FAQPage, so the two always match.
 * `checked` is when the section structure was last checked against the College Board.
 */
export function scoreFaq(subject, model, checked) {
  const short = aliasesFor(subject)[0] || subject;
  const pct = (n) => Math.round((n / model.compositeMax) * 100);
  const c = model.cutoffs;
  return [
    {
      q: `What is a good ${short} score?`,
      a: 'A 3 or higher counts as passing, and many colleges give credit for a 4 or 5. Each college sets its own credit policy, so check the schools you are applying to.',
    },
    {
      q: `How many points do you need for a 5 on ${subject}?`,
      a: `About ${c[5]} of ${model.compositeMax} composite points (${pct(c[5])}%), by this calculator's estimate. A 4 needs about ${c[4]} and a 3 about ${c[3]}. The College Board does not publish its cut points, and they move a few points each year.`,
    },
    {
      q: 'Where do these numbers come from?',
      a: `The section structure and weights are the College Board's, checked ${checked}. The cut points are ${cutoffBasisText(model.cutoffBasis)}.`,
    },
  ];
}

/** "/grader/ap-us-history": the Grader opened on one course's past exams. */
export function graderTitle(name, short = name) {
  for (const n of [name, short]) {
    const t = `${n} FRQ Grader — Apex Scholar`;
    if (t.length <= 65) return t;
  }
  return `${short} FRQ Grader`;
}

/** `years` is [newest, oldest] of the past exams the Grader has guidelines for. */
export function graderDescription(name, [newest, oldest]) {
  const span = newest === oldest ? `the ${newest} exam` : `the ${oldest}–${newest} exams`;
  const aliases = aliasesFor(name);
  for (const n of [aliases.length ? `${name} (${aliases.join(', ')})` : name, name]) {
    const d = `Grade ${n} free responses against official College Board scoring guidelines from ${span}, point by point. Free.`;
    if (d.length <= 165) return d;
  }
  return `Grade your ${name} free responses against the official College Board scoring guidelines. Free.`;
}
