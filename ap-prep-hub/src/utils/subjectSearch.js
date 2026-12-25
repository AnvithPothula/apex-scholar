import { getAvailableSubjects, getSubjectName } from '../constants/comprehensiveCurriculum';
import { courseFor } from '../constants/subjects';
import { getSubjectColor } from '../constants/subjectColors';

/**
 * Forgiving site search: "csa", "comp sci", "calc bc", "apush", "phsyics"
 * and "e&m" all find the right class. Each query word must match some word
 * of the subject's name or nicknames, as a prefix, by initials, or within a
 * typo or two; results are ranked so the closest match comes first.
 * Every search box on the site goes through searchItems / matchesSearch.
 */

// Nicknames students actually type, by subject key (comprehensiveCurriculum).
const NICKNAMES = {
  artHistory: ['art hist', 'arthist', 'aah'],
  biology: ['bio', 'apbio'],
  calculusAB: ['calc ab', 'calc', 'ab calc', 'calculus'],
  calculusBC: ['calc bc', 'calc', 'bc calc', 'calculus'],
  chemistry: ['chem', 'apchem'],
  computerScienceA: ['csa', 'cs a', 'cs', 'comp sci', 'comp sci a', 'compsci', 'java', 'programming', 'coding'],
  computerSciencePrinciples: ['csp', 'cs p', 'cs', 'comp sci', 'comp sci p', 'compsci', 'cs principles', 'coding'],
  englishLanguageAndComposition: ['lang', 'ap lang', 'english lang', 'english'],
  englishLiteratureAndComposition: ['lit', 'ap lit', 'english lit', 'english'],
  environmentalScience: ['apes', 'enviro', 'es', 'environmental'],
  europeanHistory: ['euro', 'apeuro', 'euro history', 'history'],
  humanGeography: ['hug', 'aphug', 'human geo', 'geo', 'geography'],
  macroeconomics: ['macro', 'econ', 'economics'],
  microeconomics: ['micro', 'econ', 'economics'],
  musicTheory: ['music'],
  physics1: ['physics 1', 'p1', 'phys 1', 'physics'],
  physics2: ['physics 2', 'p2', 'phys 2', 'physics'],
  physicsC_Mechanics: ['physics c', 'phys c', 'mech', 'mechanics', 'pcm', 'physics'],
  physicsC_ElectricityMagnetism: ['physics c', 'phys c', 'e and m', 'em', 'e m', 'emag', 'electricity', 'magnetism', 'physics'],
  psychology: ['psych', 'appsych'],
  precalculus: ['precalc', 'pre calc', 'pc', 'calc'],
  statistics: ['stats', 'stat', 'apstat', 'apstats'],
  usGovernmentPolitics: ['gov', 'gopo', 'us gov', 'usgov', 'apgov', 'government', 'civics', 'politics'],
  usHistory: ['apush', 'ush', 'us history', 'american history', 'history'],
  worldHistory: ['world', 'apwh', 'whap', 'wh', 'world history', 'history'],
  studioArt: ['art', 'studio art', 'art and design'],
  research: ['capstone', 'ap research'],
  seminar: ['capstone', 'ap seminar', 'sem'],
  spanishLanguage: ['spanish', 'espanol', 'spanish lang'],
  frenchLanguage: ['french', 'francais'],
  germanLanguage: ['german', 'deutsch'],
  italianLanguage: ['italian'],
  chineseLanguage: ['chinese', 'mandarin'],
  japaneseLanguage: ['japanese'],
  latin: ['latin', 'vergil', 'caesar'],
  comparativeGovernment: ['comp gov', 'compgov', 'comparative', 'gov', 'government', 'politics'],
  spanishLiterature: ['spanish lit', 'spanish'],
  studioArt2D: ['2d', '2d art', 'art'],
  studioArt3D: ['3d', '3d art', 'art'],
  studioArtDrawing: ['drawing', 'art'],
  businessPersonalFinance: ['business', 'bpf', 'personal finance', 'finance', 'money'],
  cybersecurity: ['cyber', 'cyber security', 'security'],
  africanAmericanStudies: ['afam', 'aaas', 'african american', 'black studies'],
};

const STOP = new Set(['ap', 'and', 'the', 'of', 'with']);

/** Lowercase, accents off, & → and, punctuation to spaces. */
export function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/(\d)-(?=d\b)/g, '$1') // 2-D → 2d
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const words = (s) => normalize(s).split(' ').filter((w) => w && !STOP.has(w));

/** Damerau–Levenshtein distance, stopping early once it passes max. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

/** How well one query word matches one word: 0 (no) to 3 (exact). */
function wordScore(q, w) {
  if (q === w) return 3;
  // One letter or a number has to be exact, or "physics 1" finds Physics C.
  if (q.length === 1 || /^\d+$/.test(q)) return 0;
  if (w.startsWith(q)) return 2;
  const allowed = q.length >= 7 ? 2 : q.length >= 4 ? 1 : 0;
  if (allowed && distance(q, w, allowed) <= allowed) return 1;
  // A typo in a half-typed word ("calcl" for "calcu…") counts from 5 letters;
  // shorter, "apes" would match the start of "apeuro", "appsych" and "apush".
  if (q.length >= 5 && distance(q, w.slice(0, q.length), allowed) <= allowed) return 1;
  return 0;
}

// Subject keys and names → nicknames, so a deck tagged "AP U.S. History"
// is found by "apush". Built on first use.
let subjectNicks;
function nicknamesFor(text) {
  if (!subjectNicks) {
    subjectNicks = new Map();
    for (const key of getAvailableSubjects()) {
      subjectNicks.set(key, NICKNAMES[key] || []);
      subjectNicks.set(normalize(getSubjectName(key)), NICKNAMES[key] || []);
    }
  }
  return subjectNicks.get(text) || subjectNicks.get(normalize(text)) || [];
}

const unique = (a) => Array.from(new Set(a));
const asList = (v) => (Array.isArray(v) ? v : [v]).filter((t) => t != null && String(t).trim());

/**
 * Search data for one item. The first text is its name; the rest (subject,
 * description, …) only match whole words or word starts, never typos, so a
 * long description can't drown the results.
 */
function buildIndex(texts) {
  const name = texts.length ? normalize(texts[0]).replace(/^ap /, '') : '';
  const nicks = unique(texts.flatMap(nicknamesFor).map(normalize));
  return {
    name,
    nicks,
    joined: [name, ...nicks].filter(Boolean).map((s) => s.replace(/ /g, '')),
    initials: words(name).map((w) => w[0]).join(''), // "computer science a" → "csa"
    primary: unique([...words(name), ...nicks.flatMap(words)]),
    other: unique(texts.slice(1).flatMap(words)),
  };
}

/** 0 = no match; higher is a better match. */
function score(query, index) {
  const q = normalize(query).replace(/^ap\b ?/, '');
  if (!q) return 1;
  const qJoined = q.replace(/ /g, '');
  if (index.name === q || index.nicks.includes(q)) return 100;
  if (qJoined.length >= 2 && index.initials === qJoined) return 95;
  if (index.name.startsWith(q)) return 90;
  if (qJoined.length >= 3 && index.joined.some((s) => s.startsWith(qJoined))) return 80;
  // Mid-word only from 5 letters: "lit" is inside "politics".
  if (q.length >= 5 && index.name.includes(q)) return 70;
  // Word by word: every query word has to land somewhere.
  let total = 0;
  for (const qw of q.split(' ').filter((w) => !STOP.has(w))) {
    const best = Math.max(0,
      ...index.primary.map((w) => wordScore(qw, w)),
      ...index.other.map((w) => wordScore(qw, w) - 1)); // other fields: no typos
    if (best <= 0) return 0;
    total += best;
  }
  return 10 + total * 5;
}

/** Does the query match these texts (first = the item's name)? */
export function matchesSearch(query, texts) {
  return !normalize(query) || score(query, buildIndex(asList(texts))) > 0;
}

/**
 * Items matching the query, best first; ties keep the list's own order.
 * `fields(item)` gives the item's name first, then any other text to search
 * (a string or an array). An empty query returns the list unchanged.
 */
export function searchItems(query, items, fields) {
  if (!normalize(query)) return items;
  return items
    .map((item, i) => ({ item, i, s: score(query, buildIndex(asList(fields(item)))) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((r) => r.item);
}

/** Subjects ({ id, name, ... }) matching the query, best first. */
export const searchSubjects = (query, subjects) => searchItems(query, subjects, (s) => [s.name, s.id]);

/**
 * A class's color, or null when it isn't a course we know. Schoology names
 * classes its own way ("AP US Gov't & Politics B", "AP® Lang/Comp A"), so an
 * AP class with no exact match goes through the search, then again without a
 * trailing section letter or number.
 */
export function classColor(className) {
  const exact = courseFor(className)?.key;
  if (exact) return getSubjectColor(exact).accent;
  const q = normalize(String(className || '').replace(/['’]t\b/gi, 't'));
  if (!/^ap /.test(q)) return null;
  const subjects = getAvailableSubjects().map((id) => ({ id, name: getSubjectName(id) }));
  const find = (text) => (text.length > 3 ? searchSubjects(text, subjects)[0]?.id : null);
  const key = find(q) || find(q.replace(/ [a-z0-9]$/, ''));
  return key ? getSubjectColor(key).accent : null;
}
