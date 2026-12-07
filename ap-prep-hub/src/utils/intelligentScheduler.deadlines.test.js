import IntelligentScheduler from './intelligentScheduler';

// Monday 9 AM, so "today" has a full study window whatever time CI runs.
const NOW = new Date(2026, 11, 7, 9, 0);
const at = (days, hour = 23, min = 59) => new Date(2026, 11, 7 + days, hour, min);
const T = (id, name, deadline, extra = {}) => ({ id, name, deadline, subject: 'AP Biology', type: 'homework', difficulty: 'Medium', timeRequired: 1, timeSpent: 0, is_completed: false, ...extra });
const min = (i) => (new Date(i.endTime) - new Date(i.startTime)) / 60e3;

function plan(tasks) {
  const s = new IntelligentScheduler({ maxStudyHoursPerDay: 4, sessionLength: 45, breakLength: 10, weekendStudy: true, studyStartTime: 8, studyEndTime: 22, blackoutSchedule: {} });
  const { schedule } = s.generateWeeklySchedule(tasks, new Date());
  const items = Object.values(schedule).flat();
  const perTask = {}, perDay = {};
  for (const i of items) {
    perTask[i.taskName] = (perTask[i.taskName] || 0) + min(i);
    const d = new Date(i.startTime).toDateString();
    perDay[d] = (perDay[d] || 0) + min(i);
  }
  return { items, perTask, perDay };
}

beforeEach(() => { jest.useFakeTimers(); jest.setSystemTime(NOW); });
afterEach(() => jest.useRealTimers());

test('urgent work gets time first, nothing lands after its deadline, short tasks count', () => {
  const tasks = [
    T('1', 'Essay', at(1), { type: 'essay', timeRequired: 2 }),
    T('2', 'Unit test', at(4, 8, 0), { type: 'test', timeRequired: 4 }),
    T('3', 'Reading', at(2), { type: 'reading' }),
    T('4', 'Project', at(11), { type: 'project', timeRequired: 6 }),
    T('5', 'Tonight', at(0)),
    T('6', 'Quarter', at(1), { timeRequired: 0.25 }),
  ];
  const { items, perTask, perDay } = plan(tasks);
  expect(perTask).toMatchObject({ Essay: 120, Reading: 60, Project: 360, Tonight: 60, Quarter: 15 });
  expect(perTask['Unit test']).toBeGreaterThanOrEqual(180);
  for (const i of items) {
    const t = tasks.find((x) => x.id === i.taskId);
    expect(new Date(i.endTime) <= t.deadline).toBe(true); // a test at 8 AM got sessions at 9
    expect(new Date(i.startTime) >= NOW).toBe(true);
  }
  for (const m of Object.values(perDay)) expect(m).toBeLessThanOrEqual(240);
});

test('a pile of overdue work respects the daily hours and leaves room for on-time work', () => {
  const tasks = [...Array.from({ length: 12 }, (_, i) => T('o' + i, 'Overdue ' + i, at(-3 - i))), T('f', 'Essay', at(2), { type: 'essay', timeRequired: 2 })];
  const { perTask, perDay } = plan(tasks);
  expect(perTask.Essay).toBe(120);
  for (const m of Object.values(perDay)) expect(m).toBeLessThanOrEqual(240); // was 395
});
