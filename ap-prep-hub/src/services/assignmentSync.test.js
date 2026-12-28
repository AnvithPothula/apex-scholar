/**
 * The sync's pure helpers: how imported work is typed, sized and ranked.
 * Tests call the real service; this file used to test a copy, which had
 * already drifted (no reading branch) without failing.
 */
import assignmentSync from './assignmentSync';

jest.mock('firebase/firestore', () => ({}));
jest.mock('../config/firestore', () => ({ db: {} }));
jest.mock('./schoologyAPI', () => ({ schoologyAPI: {} }));

const a = (title, description = '') => ({ title, description });
const inHours = (h) => new Date(Date.now() + h * 3600e3);

describe('time estimate (minutes)', () => {
  it.each([
    ['English Essay', 180],
    ['Science Project', 240],
    ['Unit Quiz', 120],
    ['Math Homework', 45],
    ['Chemistry Lab', 150],
    ['Reading: 30 pages', 60], // 2 minutes a page
    ['Reading notes', 90],
    ['Untitled', 60],
  ])('%s -> %i', (title, mins) => {
    expect(assignmentSync.estimateAssignmentTime(a(title))).toBe(mins);
  });

  it('gives AP courses half again as long and stays within 15 min to 8 h', () => {
    expect(assignmentSync.estimateAssignmentTime(a('AP Bio essay'))).toBe(270);
    expect(assignmentSync.estimateAssignmentTime(a('Reading', '400 pages'))).toBe(480);
  });
});

it.each([
  ['Chapter 5 Quiz', 'test'],
  ['Science Project', 'project'],
  ['Reading Chapter 5', 'reading'],
  ['Persuasive essay', 'essay'],
  ['Titration lab', 'lab'],
  ['Assignment 3', 'homework'],
])('type of %s is %s', (title, type) => {
  expect(assignmentSync.determineTaskType(a(title))).toBe(type);
});

it('priority: anything due within a day is urgent; high-stakes work moves up a level', () => {
  expect(assignmentSync.determinePriority(a('Any task'), inHours(12))).toBe('urgent');
  expect(assignmentSync.determinePriority(a('Final Exam'), inHours(48))).toBe('urgent');
  expect(assignmentSync.determinePriority(a('Homework'), inHours(48))).toBe('high');
  expect(assignmentSync.determinePriority(a('Unit test'), inHours(120))).toBe('high');
  expect(assignmentSync.determinePriority(a('Homework'), inHours(120))).toBe('medium');
  expect(assignmentSync.determinePriority(a('Homework'), inHours(500))).toBe('medium');
});

it('keeps assignments, drops school events, and keeps anything unclear', () => {
  expect(assignmentSync.isAssignmentContent(a('Homework Assignment'))).toBe(true);
  expect(assignmentSync.isAssignmentContent(a('School Assembly'))).toBe(false);
  expect(assignmentSync.isAssignmentContent(a('Untitled'))).toBe(true);
});

it('builds a task Firestore accepts when the assignment has no course fields', () => {
  const task = assignmentSync.convertAssignmentToTask({ id: '1', title: 'U4 MCQ Exam', due: '2026-12-10 23:59:00' });
  expect(Object.entries(task).filter(([, v]) => v === undefined)).toEqual([]);
});

it.each([
  ['Worked examples 1-10', 'homework'], ['Latest vocab list', 'homework'], ['Essay contest protest letter', 'essay'],
  ['Slides available online', 'homework'], ['Notebook check', 'homework'], ['Essay final draft', 'essay'],
  ['Final project', 'project'], ['Quizzes 3 and 4', 'test'], ['AP Bio Final', 'test'], ['Labs 2-3', 'lab'],
])('only whole words count: %s is %s', (title, type) => {
  expect(assignmentSync.determineTaskType(a(title))).toBe(type);
});

it('a recap or a map is not AP work', () => {
  expect(assignmentSync.determineDifficulty(a('Label the map of Europe'))).toBe('Medium');
  expect(assignmentSync.determineDifficulty(a('AP Bio packet'))).toBe('Hard');
});
