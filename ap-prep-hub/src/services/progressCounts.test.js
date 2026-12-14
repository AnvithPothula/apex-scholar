import { sessionsNotInTests } from './activityMap';
import { practiceLink } from './mastery';
import { formatStudyTime, processWeeklyActivity } from '../pages/Progress';

jest.mock('./geminiService', () => ({}));
jest.mock('../contexts/AuthContext', () => ({ useAuth: () => ({}) }));
jest.mock('./dataService', () => ({}));
jest.mock('./responseLog', () => ({ getMyResponses: jest.fn() }));
jest.mock('./srs', () => ({ __esModule: true, default: {}, dueCards: jest.fn() }));

const ts = (iso) => ({ toDate: () => new Date(iso) });

test('a graded practice test is not counted again through its session', () => {
  const sessions = [
    { type: 'practice_test', subject: 'AP Biology', questionsAnswered: 10, timestamp: ts('2026-12-10T15:00:00') },
    { type: 'practice_test', subject: 'AP Biology', questionsAnswered: 10, timestamp: ts('2026-12-11T15:00:00') }, // a diagnostic: no test doc
    { type: 'flashcards', subject: 'AP Biology', cardsStudied: 5, timestamp: ts('2026-12-10T16:00:00') },
  ];
  const tests = [{ subject: 'AP Biology', completedAt: ts('2026-12-10T15:05:00') }];
  expect(sessionsNotInTests(sessions, tests).map((s) => s.questionsAnswered || s.cardsStudied)).toEqual([10, 5]);
});

test('study time reads as hours and minutes', () => {
  expect(formatStudyTime(117)).toBe('1 hr 57 min');
  expect(formatStudyTime(120)).toBe('2 hr');
  expect(formatStudyTime(42.4)).toBe('42 min');
});

test('the weekly chart runs oldest to today', () => {
  const now = new Date('2026-12-16T12:00:00'); // a Wednesday
  const week = processWeeklyActivity([
    { questionsAnswered: 3, timestamp: ts('2026-12-16T09:00:00') },
    { questionsAnswered: 4, timestamp: ts('2026-12-10T09:00:00') },
    { questionsAnswered: 9, timestamp: ts('2026-12-09T09:00:00') }, // 7 days ago: out
  ], now);
  expect(week.map((d) => d.day)).toEqual(['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed']);
  expect(week.map((d) => d.questions)).toEqual([4, 0, 0, 0, 0, 0, 3]);
});

test('"Practice this" carries the unit, but not a question type', () => {
  expect(practiceLink({ subject: 'AP Biology', label: 'Unit 2: Cells', key: 'unit:Unit 2: Cells' }))
    .toBe('/practice-tests?subject=AP+Biology&unit=Unit+2%3A+Cells');
  expect(practiceLink({ subject: 'AP Biology', label: 'Multiple choice', key: 'type:mcq' })).toBe('/practice-tests?subject=AP+Biology');
});
