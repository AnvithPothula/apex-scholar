import { forReplan, recordSessions, unansweredSessions } from './sessionProgress';
import IntelligentScheduler from './intelligentScheduler';

const now = new Date('2026-12-28T12:00:00'); // a Monday
const at = (h) => new Date(now.getTime() + h * 3600e3);
const session = (taskId, from, minutes = 60) => ({ taskId, taskName: taskId, startTime: at(from), endTime: at(from + minutes / 60) });
const task = (id, hours, extra = {}) => ({ id, name: id, type: 'homework', difficulty: 'Medium', subject: 'AP Biology', timeRequired: hours, timeSpent: 0, deadline: at(24 * 5), ...extra });

beforeEach(() => jest.useFakeTimers().setSystemTime(now));
afterEach(() => jest.useRealTimers());

const plan = (tasks, schedule) => {
  const byDay = {};
  schedule.forEach((i) => { const d = i.startTime.toISOString().slice(0, 10); (byDay[d] = byDay[d] || []).push(i); });
  const s = new IntelligentScheduler({ maxStudyHoursPerDay: 6, sessionLength: 50, breakLength: 10, weekendStudy: true, studyStartTime: 7, studyEndTime: 22, blackoutSchedule: {} }, {});
  const items = Object.values(s.generateWeeklySchedule(tasks, now, [], byDay).schedule).flat();
  return items.filter((i) => new Date(i.startTime) > now).reduce((n, i) => n + (new Date(i.endTime) - new Date(i.startTime)) / 60000, 0);
};

test('asks once about ended sessions of unfinished tasks', () => {
  const list = [session('b', -2), session('a', -5), session('a', -0.5), session('done', -3), session('gone', -3), { ...session('a', -9), completed: true }, { ...session('a', -8), missed: true }];
  expect(unansweredSessions(list, [task('a', 2), task('b', 1), task('done', 1, { is_completed: true })], now).map((i) => i.taskId)).toEqual(['a', 'b']);
});

test('time that was done is counted', () => {
  const past = session('a', -3);
  const next = recordSessions([past], [task('a', 3)], [past], true, now);
  expect(next).toMatchObject({ minutes: { a: 60 }, replan: [], finished: [], schedule: [{ completed: true }] });
});

test('a session that happened leaves the coming ones alone; a missed one is planned again', () => {
  const past = session('a', -3), coming = session('a', 3);
  const tasks = [task('a', 2)];
  expect(recordSessions([past, coming], tasks, [past], true, now)).toMatchObject({ replan: [], schedule: [{ completed: true }, {}] });
  const missed = recordSessions([past, coming], tasks, [past], false, now);
  expect(missed).toMatchObject({ minutes: {}, replan: ['a'], schedule: [{ missed: true }] });
  expect(plan(forReplan(tasks, missed.schedule, ['a'], now), missed.schedule)).toBe(120);
});

test('a missed session is planned again even while another of the task is under way', () => {
  const past = session('a', -2), current = session('a', -0.5), tasks = [task('a', 2)];
  const { schedule, replan } = recordSessions([past, current], tasks, [past], false, now);
  expect(replan).toEqual(['a']);
  expect(plan(forReplan(tasks, schedule, replan, now), schedule)).toBe(60);
});

test('a late yes drops sessions planned to make up for it', () => {
  const past = session('a', -3), extra = session('a', 3);
  const next = recordSessions([past, extra], [task('a', 1)], [past], true, now);
  expect(next).toMatchObject({ replan: ['a'], finished: [{ id: 'a' }] });
  expect(next.schedule).toHaveLength(1);
});

test('three 50-minute sessions finish a 150-minute task, and the planner agrees', () => {
  const past = [-9, -7, -5].map((h) => session('a', h, 50));
  const one = task('a', 2.5);
  const { minutes, finished } = recordSessions(past, [one], past, true, now);
  expect(finished).toHaveLength(1);
  const timeSpent = 50 / 60 + 50 / 60 + 50 / 60;
  expect(minutes.a).toBeCloseTo(150);
  expect(plan([{ ...one, timeSpent }, task('b', 1)], past)).toBe(60); // only b
  expect(plan([{ ...one, timeSpent: 50 / 60 }], past)).toBeCloseTo(100, 0);
});
