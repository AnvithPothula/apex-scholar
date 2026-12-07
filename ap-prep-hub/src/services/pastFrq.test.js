import { splitGuidelines, pastExamsFor, partsOf, cleanTitle, pdfBytes } from './pastFrq';
import PAST_FRQS from '../data/pastFrqs.json';
import PART_TITLES from '../data/pastFrqParts.json';
import { partSummary } from '../components/grader/PastQuestionPicker';

jest.mock('./pdfUtils', () => ({ extractPdfLines: jest.fn() }));

test('splits scoring guidelines into questions in document order', () => {
  const lines = [
    'AP History Scoring Guidelines',
    'Question 1: Short Answer Secondary Source 3 points',
    'A Briefly describe one purpose. 1 point',
    'Accept one of the following:',
    'Question 2: Short Answer No Stimulus 3 points',
    'Row B 0 points 1 point 2 points',
    // numbering restarts in Section II
    'Question 1: Document-Based Question, Role of Government 7 points',
    'Examples that earn 2 points',
    'Question 5: Analyze Model or Visual Representation of a Biological',
    'Concept or Process 4 points',
    'Figure 1 shows a pathway.',
  ];
  const qs = splitGuidelines(lines);
  expect(qs.map((q) => [q.title, q.points])).toEqual([
    ['Question 1: Short Answer Secondary Source', 3],
    ['Question 2: Short Answer No Stimulus', 3],
    ['Question 1: Document-Based Question, Role of Government', 7],
    ['Question 5: Analyze Model or Visual Representation of a Biological Concept or Process', 4],
  ]);
  expect(qs[0].text).toContain('Briefly describe one purpose');
  expect(qs[0].text).not.toContain('No Stimulus');
  expect(qs[3].text).toContain('Figure 1 shows a pathway.');
});

test('every past exam links official AP Central scoring guidelines', () => {
  const exams = pastExamsFor('AP Biology');
  expect(exams.length).toBeGreaterThanOrEqual(4);
  for (const e of exams) expect(e.sg).toMatch(/^https:\/\/apcentral\.collegeboard\.org\/media\/pdf\/ap\d\d-sg-[a-z0-9-]+\.pdf$/);
  expect(pastExamsFor('usHistory').length).toBeGreaterThan(0);
});

test('subtotal lines are not questions, and a restart in numbering is labelled as a new section', () => {
  const qs = splitGuidelines([
    'Question 1: Interpreting Results 9 points',
    '(a) Describe the function of S phase.',
    '1 point',
    'Total for part (a) 2 points',
    'Total for question 1 9 points',
    'Question 2: Short Answer 3 points',
    'Question 1: Document-Based Question 7 points',
  ]);
  expect(qs.map((q) => q.label)).toEqual([
    'Question 1 · Interpreting Results',
    'Question 2 · Short Answer',
    'Section II, Question 1 · Document-Based Question',
  ]);
});

test('parts come with their points, in the formats College Board uses', () => {
  expect(partsOf([
    '(a) Describe the function of S phase.', '1 point', '1 point', 'Total for part (a) 2 points',
    '( b ) Identify the control group.', '1 point', '1 point', '1 point', 'Total for part ( b ) 3 points',
    '(c) Describe the effect.', '1 point',
  ]).map((p) => [p.label, p.points])).toEqual([['(a)', 2], ['(b)', 3], ['(c)', 1]]);
  expect(partsOf([
    'A Describe the function of ribosomes. Point A1',
    'B (i) Identify the dependent variable. Point B1', '(ii) Justify the choice. Point B2',
  ]).map((p) => [p.label, p.points])).toEqual([['(a)', 1], ['(b)', 2]]);
  expect(partsOf(['Row A Thesis', '0 points', '1 point', 'Row B Evidence and Commentary', '0 points', '4 points', 'Row C Sophistication', '1 point'])
    .map((p) => [p.label, p.points])).toEqual([['Row A', 1], ['Row B', 4], ['Row C', 1]]);
  expect(partsOf(['(b) only one part'])).toEqual([]);
  expect(partsOf(['(a) first', '(c) skipped b'])).toEqual([]);
});

// Real layouts from the 2023-2026 guidelines that the parser used to misread.
test('headings that wrap or sit among rubric lines are read as College Board laid them out', () => {
  const qs = splitGuidelines([
    'Question 1: Design an Investigation 10 points',
    // a title that wraps, with its points on their own line (APES 2026, World DBQ 2026)
    'Question 2: Analyze an Environmental Problem and Propose a', 'Solution', '10 points',
    // a figure between the title and its points (Micro 2025)
    'Question 3: Short', 'Total Wage Bill = $25 × 2 = $50', '5 points',
    // rubric lines that end in "N points" but aren't questions
    'two similarities and/or differences in how each artist reshaped the human form.  2 points',
    'A public Account(String requestedName)  4 points',
    'B. Describe at least one visual characteristic.  2 points',
    'All high =  4 points',
    'Tota l for part ( c)  2  points',
    // kerning inside "points" and a stray marker before the title
    'Written Response  2  3  point s',
    '0B Question 4: Text-Based Source  4 points',
  ]);
  expect(qs.map((q) => [q.title, q.points])).toEqual([
    ['Question 1: Design an Investigation', 10],
    ['Question 2: Analyze an Environmental Problem and Propose a Solution', 10],
    ['Question 3: Short', 5],
    ['Written Response 2', 3],
    ['Question 4: Text-Based Source', 4],
  ]);
});

test("a container heading whose points are its questions' is dropped, a numbered question never is", () => {
  const seminar = splitGuidelines([
    'End-of-Course Exam: Part A  15 points',
    'Question 1: Argument, main idea, or thesis  3 points',
    'Question 2: Explain line of reasoning  6 points',
    'Question 3: Evaluate effectiveness of the evidence  6 points',
    'End-of-Course Exam: Part B  24 points',
  ]);
  expect(seminar.map((q) => q.points)).toEqual([3, 6, 6, 24]);
  const macro = splitGuidelines(['Question 1: Long  10 points', 'Question 2: Short  5 points', 'Question 3: Short  5 points']);
  expect(macro.map((q) => q.points)).toEqual([10, 5, 5]);
  // Seminar 2026 lists Part A's questions as rows ("A1: ..."), so Part A stays one question.
  expect(splitGuidelines(['End-of-Course Exam: Part A  15 points', 'A1: Argument, main idea, or thesis  3 points']).map((q) => q.points)).toEqual([15]);
});

test('DBQ rows add up their point ranges, in both the 2024 and 2025+ formats', () => {
  const rows = (fmt) => partsOf([
    'Row A', fmt(1), '0 points', 'Row B', fmt(1),
    'Row C', fmt(2), '0 points', '2 points', 'Row C', fmt(1),
    'Row D', fmt(1), 'Row D', fmt(1),
  ]).map((p) => [p.label, p.points]);
  const expected = [['Row A', 1], ['Row B', 1], ['Row C', 3], ['Row D', 2]];
  expect(rows((n) => `(0–${n} points)`)).toEqual(expected);
  expect(rows((n) => `[0-${n} points]`)).toEqual(expected);
});

test('2025+ math parts: letters set apart by two spaces, "Point 1 (P1)" labels', () => {
  expect(partsOf([
    "A  Approximate  M '(7.5)  using the average rate of change.",
    'birds per day per day  Answer with setup  Point 1 (P1)',
    'Units  Point 2 (P2)',
    'A Riemann sum here is just prose.',
    'B  i.  Use a midpoint Riemann sum with three subintervals.',
    'Form of midpoint', 'Point 3 (P3)', 'Approximation with', 'Point 4 (P4)',
  ]).map((p) => [p.label, p.points])).toEqual([['(a)', 2], ['(b)', 2]]);
});

test('kerned titles are put back together', () => {
  expect(cleanTitle('Question 5: Part - W riting f rom F igured B ass')).toBe('Question 5: Part-Writing from Figured Bass');
  expect(cleanTitle('A Long Essay on a lot of things')).toBe('A Long Essay on a lot of things');
});

test('a PDF too big to relay in one response is fetched in pieces and joined', async () => {
  const whole = Uint8Array.from({ length: 10 }, (_, i) => i);
  global.fetch = jest.fn(async (u) => {
    const part = new URL(u, 'http://x').searchParams.get('part');
    if (part == null) return { ok: false, status: 413, headers: { get: () => '3' } };
    const p = Number(part);
    return { ok: true, status: 200, headers: { get: () => null }, arrayBuffer: async () => whole.slice(p * 4, p * 4 + 4).buffer };
  });
  expect(Array.from(await pdfBytes('https://apcentral.collegeboard.org/media/pdf/ap24-sg-calculus-ab.pdf'))).toEqual(Array.from(whole));
  expect(global.fetch).toHaveBeenCalledTimes(4);
});

test("a DBQ row's description is its category, from the line after the bare row marker", () => {
  expect(partsOf(['Row A', 'Thesis/Claim', '(0–1 points)', 'Row B', 'Evidence from', 'Documents', '(0–2 points)']).map((p) => p.text))
    .toEqual(['Row A Thesis/Claim', 'Row B Evidence from Documents']);
});

describe('past-frq relay', () => {
  const { isPastFrqUrl } = require('../../netlify/functions/past-frq');
  const listed = JSON.stringify(require('../data/pastFrqs.json')).match(/https:\/\/apcentral[^"]+\.pdf/g);

  test('fetches every PDF the app lists, and nothing else', () => {
    expect(listed.length).toBeGreaterThan(100);
    expect(listed.every(isPastFrqUrl)).toBe(true);
    expect(isPastFrqUrl('https://apcentral.collegeboard.org/media/pdf/ap25-frq-made-up-name.pdf')).toBe(false);
  });
});

test('Precalculus: the "Part A: Graphing Calculator Required" heading is not part (a), and a lone "C" before the page header is part C', () => {
  const qs = splitGuidelines([
    'Question 1: Function Concepts',
    'Part A: Graphing Calculator Required  6 points',
    'A  i.  The function h is defined by h(x). Find the value of h(2).',
    'i. h(2) = -1.614  Value  Point A1',
    'ii. f(x) = 3 when x = 1.  Value  Point A2',
    'B  i.  Find all values of x for which g(x) = -1.5.',
    'Point B1', 'Point B2',
    'C',
    'AP PRECALCULUS 2026  ▪  SCORING GUIDELINES',
    'i.  Is the function f invertible?',
    'Answer  Point C1',
    'part C (ii) AND provides the correct answer and a correct reason, with no errors',
    'Reasoning  Point C2',
    'Question 2: Modeling a Non-Periodic Context',
    'Part A: Graphing Calculator Required  6 points',
  ]);
  expect(qs[0].label).toBe('Question 1 · Function Concepts');
  expect(qs[0].parts.map((p) => [p.id, p.points])).toEqual([['a', 2], ['b', 2], ['c', 2]]);
  expect(qs[0].parts[2].text).toBe('C i. Is the function f invertible?');
  expect(partSummary(qs[0].parts[2].text)).toBe('Is the function f invertible?');
});

test('a lone letter before maths, "(see Row C.)" and a rubric list "(a) it contains" are not parts', () => {
  expect(partsOf(['A Find the area.  2 points', 'B Find the volume.  2 points', 'D', '+ −', '= ο']).map((p) => p.id)).toEqual(['a', 'b']);
  expect(partsOf(['(a) it contains two egregious errors; or', '(b) it contains three or more errors']).length).toBe(0);
  const rows = partsOf(['Row A', 'Claim', '(0–1 points)', 'Row B', 'Evidence', '(0–3 points)', 'A response does not need (see Row C.)', 'Row C', 'Reasoning', '(0–1 points)']);
  expect(rows.map((p) => p.text)).toEqual(['Row A Claim', 'Row B Evidence', 'Row C Reasoning']);
});

test('part points that add up to more than the question is worth are not shown', () => {
  const qs = splitGuidelines(['Question 1: Something  2 points', '(a) Find x.  1 point', 'Show the work.  1 point', '(b) Find y.  1 point', '(c) Find z.']);
  expect(qs[0].parts.map((p) => p.points)).toEqual([null, null, null]);
});

test('every hand-written part subtitle belongs to a listed exam and is short', () => {
  const sgs = new Set(Object.values(PAST_FRQS).flat().map((e) => e.sg.split('/').pop().replace(/\.pdf$/, '')));
  Object.entries(PART_TITLES).filter(([k]) => k !== '_note').forEach(([sg, qs]) => {
    expect(sgs.has(sg)).toBe(true);
    Object.entries(qs).forEach(([q, parts]) => {
      expect(q).toMatch(/^(Section [IV]+, )?Question \d+$/);
      Object.entries(parts).forEach(([id, t]) => {
        expect(id).toMatch(/^([a-h]|row [a-e])$/);
        expect(t.length).toBeGreaterThan(3);
        expect(t.length).toBeLessThanOrEqual(90);
      });
    });
  });
});
