/**
 * Official past AP free-response questions, for the Grader.
 *
 * src/data/pastFrqs.json holds only LINKS to College Board's own PDFs on AP
 * Central (2023 onward, read from each course's "past exam questions" page).
 * Nothing of theirs is stored: at grading time the scoring guidelines are
 * fetched through netlify/functions/past-frq, split into questions, and the
 * chosen question's guidelines go to the grader.
 */
import PAST_FRQS from '../data/pastFrqs.json';
import { subjectName } from '../constants/subjects';
import { extractPdfLines } from './pdfUtils';

/** Exams for a subject (any name, key or slug), newest first: [{ year, label, frq, sg }]. */
export const pastExamsFor = (subject) => PAST_FRQS[subjectName(subject)] || [];

export const examLabel = (e) => `${e.year}${e.label ? ` · ${e.label}` : ''}`;

// "Question 2: Long Essay Question, ...   6 points", "FRQ 1: Article Analysis   7 Points",
// "Synthesis Essay   6 points". A heading is worth 2+ points; "A Describe ... 1 point"
// lines are rubric rows, and so is anything with a second "points" in it.
const HEADING = /^(?!row\b)(?!.*\bpoints?\b.*\b\d+\s+points\s*$)(.{3,160}?)\s+(\d+)\s+points$/i;
const STARTS_TITLE = /^(question|frq|part|task)\b/i;
// PDF kerning can split words in titles ("Part - W riting f rom F igured B ass").
// A lone letter other than a/A/I glued to the lower-case run after it is one word.
export const cleanTitle = (t) => t.replace(/\b([B-HJ-Zb-hj-z]) (?=[a-z]{2,}\b)/g, '$1').replace(/\s+-\s+/g, '-');

/**
 * Split scoring-guideline lines into questions: [{ title, points, text }].
 * Numbering can restart within one PDF (U.S. History: SAQ 1-4, then DBQ
 * "Question 1"), so questions are kept in document order, never by number.
 */
export function splitGuidelines(lines) {
  const heads = [];
  // Kerning can split "points" too ("Written Response 2  3  point s").
  const norm = (l) => String(l || '').replace(/\s+/g, ' ').replace(/\bpoint s\b/gi, 'points').trim();
  lines.forEach((raw, i) => {
    const line = norm(raw);
    let m = line.match(HEADING);
    // A title that wraps with its points on a line of their own:
    // "Question 2: Analyze ... Propose a" / "Solution" / "10 points".
    const bare = !m && line.match(/^(\d+)\s+points$/i);
    if (bare && Number(bare[1]) >= 2) {
      for (let back = 1; back <= 2; back++) {
        const first = norm(lines[i - back]);
        if (/^(question|frq)\s*\d+\b/i.test(first) && !HEADING.test(first)) {
          // A figure caught between the title and its points ("Total Wage Bill = $25 × 2") isn't title.
          const title = lines.slice(i - back, i).map(norm).filter((l, j) => j === 0 || !/[=$×]/.test(l)).join(' ');
          heads.push({ title: cleanTitle(title), points: Number(bare[1]), start: i - back, head: i });
          return;
        }
      }
    }
    // "Examples that earn 2 points" (Seminar) is a rubric note and "Total for
    // part (b) 3 points" / "Total for question 1 9 points" (2024+) is a subtotal,
    // not a question.
    // Kerning can split "Total" ("Tota l for part ( c)  2 points").
    if (!m || Number(m[2]) < 2 || /\bearns?\b/i.test(m[1]) || /^total/i.test(m[1].replace(/\s+/g, ''))) return;
    // A stray layout marker can precede the title ("0B Question 1: Text-Based Source").
    let title = m[1].trim().replace(/^\S{1,3}\s+(?=(?:question|frq)\s*\d)/i, '');
    let start = i;
    // Precalculus: "Question 1: Function Concepts" / "Part A: Graphing Calculator Required  6 points".
    const prevLine = norm(lines[i - 1]);
    if (/^part\s+[a-h]\s*:/i.test(title) && /^(?:question|frq)\s*\d+\s*:/i.test(prevLine) && !HEADING.test(prevLine)) {
      heads.push({ title: cleanTitle(prevLine), points: Number(m[2]), start: i - 1, head: i });
      return;
    }
    // A long title wraps: "Question 5: Analyze Model ... Biological" / "Concept or Process   4 points".
    const prev = norm(lines[i - 1]);
    if (!STARTS_TITLE.test(title) && STARTS_TITLE.test(prev) && !HEADING.test(prev)) {
      title = `${prev} ${title}`;
      start = i - 1;
    // Not questions: a wrapped rubric sentence ("two similarities ... 2 points"),
    // Seminar's "A1: Argument ... 3 points" row, or a CSA part ("A public Account(...) 4 points").
    } else if (/^[a-z]/.test(title) || /^[A-Z]\d+:/.test(title) || /^[A-H](?:\s+[a-z]|[.)]\s|(?:public|private|static)\b)/.test(title)
      // A scoring table's row ("All high = 4 points").
      || /=\s*$/.test(title)) return;
    heads.push({ title: cleanTitle(title), points: Number(m[2]), start, head: i });
  });
  // A container heading ("End-of-Course Exam: Part A  15 points") whose points are
  // exactly the next few headings' (its questions 1-3: 3 + 6 + 6) is not a question.
  const kept = heads.filter((h, k) => {
    if (/^(?:question|frq)\s*\d/i.test(h.title)) return true; // "Question 1: Long 10 points" is 5 + 5 of nothing
    let sum = 0;
    for (let j = k + 1; j < heads.length && sum < h.points; j++) {
      sum += heads[j].points;
      if (sum === h.points && j > k + 1) return false;
    }
    return true;
  });
  heads.splice(0, heads.length, ...kept);
  let section = 1;
  let lastNum = 0;
  return heads.map((h, k) => {
    const body = lines.slice(h.start, k + 1 < heads.length ? heads[k + 1].start : lines.length);
    // Numbering restarts in a new section (U.S. History: SAQ 1-4, then DBQ "Question 1").
    const num = Number((h.title.match(/^(?:question|frq)\s*(\d+)/i) || [])[1]) || null;
    if (num && num <= lastNum) section += 1;
    if (num) lastNum = num;
    const topic = h.title.replace(/^(?:question|frq)\s*\d+\s*:?\s*/i, '').trim();
    return {
      title: h.title,
      points: h.points,
      label: `${section > 1 ? `Section ${['', 'I', 'II', 'III'][section] || section}, ` : ''}${num ? `Question ${num}` : `Question ${k + 1}`}${topic && num ? ` · ${topic}` : !num ? ` · ${h.title}` : ''}`,
      // The heading itself ("Part A: Graphing Calculator Required  6 points") is never a part.
      parts: checkedParts(partsOf(lines.slice(h.head + 1, k + 1 < heads.length ? heads[k + 1].start : lines.length)), h.points),
      text: body.join('\n'),
    };
  });
}

/** Points that don't add up to the question's total are not trusted (shown without points). */
function checkedParts(parts, total) {
  const sum = parts.reduce((s, p) => s + (p.points || 0), 0);
  const ok = parts.every((p) => p.points) ? sum === total : sum < total;
  return ok ? parts : parts.map((p) => ({ ...p, points: null }));
}

// Part markers: "(a) …", "(c)(i) …", "Part A …", "A Describe …" (2025+), essay "Row A".
const PART = [
  [/^\(\s*([a-h])\s*\)/i, (m) => m[1].toLowerCase()],
  [/^(?:Part|PART)\s+([A-Ha-h])\b/, (m) => m[1].toLowerCase()], // not "part C (ii) AND …" mid-sentence
  [/^([A-H])\s+(?:\(?\s*i{1,3}v?\s*[.)]\s*)?(?=[A-Z][a-z]+\s+[a-z])/, (m) => m[1].toLowerCase()],
  [/^row\s+([a-e])\b(?![.)])/i, (m) => `row ${m[1].toLowerCase()}`], // not "(see Row C.)"
];
// "… 1 point" / "… 2 points", or 2025-style labelled points ("… Point A1", "Point 03") worth 1 each.
const POINTS = /\b(\d+)\s+point\s*s?$/i;
const POINT_LABEL = /\bPoint\s+[A-H]?\d+(?:\s*\(\s*P\d+\s*\))?$/i;
// "(0–2 points)" or "[0-2 points]" (2024): an essay row's (or sub-row's) range; a row's points are the sum of its ranges.
const RANGE = /[([]\s*0\s*[–-]\s*(\d+)\s+points?\s*[)\]]/i;

/**
 * The lettered parts of one question, with their points, or [] when they
 * can't be read reliably (parts must run a, b, c… and their points, where
 * stated, must add up). Points come from "Total for part (x)" lines when the
 * guideline has them, else from the point lines inside the part; for essay
 * rows, the row's highest score.
 */
export function partsOf(lines) {
  const parts = [];
  const totals = {};
  for (const [i, raw] of lines.entries()) {
    const line = String(raw).replace(/\s+/g, ' ').trim();
    // 2025+ guidelines set the part letter apart with two spaces ("A  Approximate  M '(7.5)").
    const spaced = String(raw).trim().match(/^([A-H])\s{2,}(?:i{1,3}v?\.\s+)?[A-Z][a-z]/);
    const t = line.replace(/\s+/g, '').match(/^totalforpart\(?([a-h])\)?(\d+)point/i);
    if (t) { totals[t[1].toLowerCase()] = Number(t[2]); continue; }
    if (/^total/i.test(line.replace(/\s+/g, ''))) continue;
    let id = spaced ? spaced[1].toLowerCase() : null;
    // A letter alone on its line (Precalculus 2026 sets "C" above the page header), only as the next
    // part and only before prose or a point label: a lone "D" or "E" is often maths (E°, dD).
    if (!id && /^[A-H]$/.test(line) && line.toLowerCase() === 'abcdefgh'[parts.length]) {
      const next = lines.slice(i + 1, i + 6).map((l) => String(l).replace(/\s+/g, ' ').trim()).filter((l) => !/SCORING GUIDELINES/.test(l)).slice(0, 4);
      if (next.some((l) => /^(?:\(?i{1,3}v?[.)]\s+)?[A-Z][a-z]*(?:\s+\S+)*\s+[a-z]{3,}/.test(l) || /^\(?Point \d+\)?$/.test(l) || RANGE.test(l))) id = line.toLowerCase();
    }
    for (const [re, key] of id ? [] : PART) {
      const m = line.match(re);
      // "(a) it contains two egregious errors; or" is a rubric list (Music Theory), not part (a).
      if (m && !/^(?!i{1,3}v?\b)[a-z]{2,}\b/.test(line.slice(m[0].length).trim())) { id = key(m); break; }
    }
    if (id && !parts.some((p) => p.id === id)) {
      parts.push({ id, text: line.replace(POINTS, '').replace(POINT_LABEL, '').trim().slice(0, 140), lines: [] });
    }
    if (parts.length) parts[parts.length - 1].lines.push(line);
  }
  if (parts.length < 2) return [];
  const rows = parts[0].id.startsWith('row');
  const expected = parts.map((_, i) => (rows ? `row ${'abcde'[i]}` : 'abcdefgh'[i]));
  if (parts.some((p, i) => p.id !== expected[i])) return [];
  return parts.map((p) => {
    const nums = p.lines.map((l) => Number((l.match(POINTS) || [])[1]) || (POINT_LABEL.test(l) ? 1 : 0)).filter((n) => n > 0);
    const ranges = p.lines.map((l) => Number((l.match(RANGE) || [])[1]) || 0).filter((n) => n > 0);
    const points = totals[p.id] ?? (rows
      ? (ranges.length ? ranges.reduce((a, b) => a + b, 0) : nums.length ? Math.max(...nums) : null)
      : (nums.length ? nums.reduce((a, b) => a + b, 0) : null));
    // A bare "Row A" line: its category ("Evidence from" / "Documents") follows, up to its point range.
    const after = p.lines.slice(1, 5);
    const end = after.findIndex((l) => RANGE.test(l) || POINTS.test(l));
    const cat = after.slice(0, end >= 0 ? Math.min(end, 3) : /\band$/.test(after[0] || '') ? 2 : 1).join(' ')
      .replace(/^(Analysis and Reasoning)\b.*/, '$1'); // DBQ row D lists its sub-rows ("Sourcing") after
    // A letter alone on its line ("A" / "Point 1" / "Describe one …"): the task is the first line after the point label.
    const task = /^[A-H]$/.test(p.text) && p.lines.slice(1, 4).find((l) => !/^\(?point\s+\d+\)?$/i.test(l) && !/SCORING GUIDELINES/.test(l));
    const text = task ? `${p.text} ${task.replace(POINTS, '').trim()}`.slice(0, 140) // keep the letter: the task may begin "A change …"
      : /^row\s+[a-e]$/i.test(p.text) && cat ? `${p.text} ${cat}` : p.text;
    return { id: p.id, label: rows ? `Row ${p.id.slice(4).toUpperCase()}` : `(${p.id})`, text, points };
  });
}

const cache = new Map();

async function relay(url, part) {
  const resp = await fetch(`/.netlify/functions/past-frq?url=${encodeURIComponent(url)}${part == null ? '' : `&part=${part}`}`);
  const parts = Number(resp.headers.get('X-Pdf-Parts'));
  if (resp.status === 413 && part == null && parts > 1) return { parts };
  if (!resp.ok) {
    const err = new Error(resp.status === 404 ? 'moved' : 'failed');
    err.status = resp.status;
    throw err;
  }
  return { buf: new Uint8Array(await resp.arrayBuffer()) };
}

/** The PDF's bytes; one too big to relay at once comes in byte-range pieces. */
export async function pdfBytes(url) {
  const first = await relay(url);
  if (first.buf) return first.buf;
  const pieces = await Promise.all(Array.from({ length: first.parts }, (_, i) => relay(url, i).then((r) => r.buf)));
  const out = new Uint8Array(pieces.reduce((n, p) => n + p.length, 0));
  pieces.reduce((at, p) => { out.set(p, at); return at + p.length; }, 0);
  return out;
}

const pdfLines = async (url) => extractPdfLines(await pdfBytes(url));

const bookletCache = new Map();
const BOOKLET_MAX = 60000; // ~15k tokens; a DBQ booklet with all its documents fits

/**
 * The official question booklet as text (every question, with its documents,
 * sources and stimuli), so the grader sees what the student was actually
 * asked. '' when it can't be read; grading then relies on the guidelines.
 */
export function loadQuestionBooklet(frqUrl) {
  if (!frqUrl) return Promise.resolve('');
  if (!bookletCache.has(frqUrl)) {
    // A failed read isn't kept: caching '' meant one network blip left every
    // later grade this session without the question booklet.
    bookletCache.set(frqUrl, pdfLines(frqUrl).then((lines) => lines.join('\n').slice(0, BOOKLET_MAX)).catch(() => {
      bookletCache.delete(frqUrl);
      return '';
    }));
  }
  return bookletCache.get(frqUrl);
}

/** The questions in one exam's scoring guidelines (fetched once per session). */
export async function loadGuidelines(sgUrl) {
  if (!cache.has(sgUrl)) {
    cache.set(sgUrl, (async () => {
      let lines;
      try {
        lines = await pdfLines(sgUrl);
      } catch (e) {
        throw new Error(e.status === 404
          ? 'College Board has moved this scoring guideline. Paste the rubric yourself instead.'
          : "Couldn't load the scoring guidelines from College Board. Try again, or paste the rubric yourself.");
      }
      const questions = splitGuidelines(lines);
      if (!questions.length) throw new Error("Couldn't find the questions in that scoring guideline. Paste the rubric yourself instead.");
      return questions;
    })());
    cache.get(sgUrl).catch(() => cache.delete(sgUrl));
  }
  return cache.get(sgUrl);
}
