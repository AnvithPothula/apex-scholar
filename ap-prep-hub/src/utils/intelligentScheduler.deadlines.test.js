import IntelligentScheduler from './intelligentScheduler';

// Monday 9 AM, so "today" has a full study window whatever time CI runs.
const NOW = new Date(2026, 11, 7, 9, 0);
const at = (days, hour = 23, min = 59) => new Date(2026, 11, 7 + days, hour, min);
const T = (id, name, deadline, extra = {}) => ({ id, name, deadline, subject: 'AP Biology', type: 'homework', difficulty: 'Medium', timeRequired: 1, timeSpent: 0, is_completed: false, ...extra });
const min = (i) => (new Date(i.endTime) - new Date(i.startTime)) / 60e3;

const PREFS = { maxStudyHoursPerDay: 4, sessionLength: 45, breakLength: 10, weekendStudy: true, studyStartTime: 8, studyEndTime: 22, blackoutSchedule: {} };
const generate = (tasks, prefs = {}, decisions = [], existing = {}) => new IntelligentScheduler({ ...PREFS, ...prefs })
  .generateWeeklySchedule(tasks, new Date(), decisions, existing);

function plan(tasks, prefs) {
  const { schedule } = generate(tasks, prefs);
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

test('a class assignment (type "assignment", difficulty "medium") is planned with real times', () => {
  const { items, perTask } = plan([T('1', 'Class work', at(1), { type: 'assignment', difficulty: 'medium' }), T('2', 'Mine', at(2))]);
  expect(items.every((i) => i.endTime > i.startTime && Number.isFinite(i.cognitiveLoad))).toBe(true); // was NaN for both
  expect(perTask).toEqual({ 'Class work': 60, Mine: 60 });
});

test.each([25, 30, 50, 90])('%i-minute sessions are what the student gets', (sessionLength) => {
  for (const extra of [{ type: 'homework', difficulty: 'Hard' }, { type: 'project' }, { type: 'reading', difficulty: 'Easy' }]) {
    const { items } = plan([T('1', 'Long', at(12), { timeRequired: 6, ...extra })], { sessionLength });
    const full = items.filter((i) => min(i) === sessionLength).length;
    expect(full / items.length).toBeGreaterThanOrEqual(0.7);
    expect(Math.max(...items.map(min))).toBeLessThanOrEqual(sessionLength + 15); // a short tail joins the last one
  }
});

test('when there is not time for both, the higher priority one gets it', () => {
  const { schedule, unscheduled } = generate([T('1', 'Low', at(0, 13, 0), { priority: 'low', timeRequired: 3 }), T('2', 'Urgent', at(0, 13, 0), { priority: 'urgent', timeRequired: 3 })]);
  const got = (id) => Object.values(schedule).flat().filter((i) => i.taskId === id).reduce((n, i) => n + min(i), 0);
  expect(got('2')).toBeGreaterThan(got('1'));
  for (const id of ['1', '2']) expect(got(id) + (unscheduled.find((u) => u.taskId === id)?.minutes || 0)).toBe(180);
});

test('a blocked day asks once, then follows the answer', () => {
  const blackoutSchedule = { monday: [{ range: '09:00-22:00', name: 'Trip' }] };
  const task = T('1', 'Due tonight', at(0, 21, 0), { timeRequired: 2 });
  const { blackoutConflicts: [conflict] } = generate([task], { blackoutSchedule });
  expect(conflict).toMatchObject({ taskId: '1', deadline: task.deadline, conflictingBlackouts: [{ name: 'Trip', day: 'monday' }] });

  const yes = generate([task], { blackoutSchedule }, [{ taskId: '1', approved: true }]);
  const items = Object.values(yes.schedule).flat();
  expect(items.reduce((n, i) => n + min(i), 0)).toBe(120);
  expect(items[0]).toMatchObject({ blackoutOverride: true, overriddenBlackout: { name: 'Trip' } });

  const no = generate([task, T('2', 'Later', at(3))], { blackoutSchedule }, [{ taskId: '1', approved: false }]);
  expect(Object.values(no.schedule).flat().every((i) => i.taskId === '2')).toBe(true); // used to plan nothing at all
  expect(no.unscheduled).toMatchObject([{ taskId: '1', minutes: 120 }]);
});

test('planning again moves sessions out of a newly blocked time and leaves the rest alone', () => {
  const tasks = [T('1', 'A', at(1), { timeRequired: 2 }), T('2', 'B', at(9), { timeRequired: 4 })];
  const first = generate(tasks).schedule;
  expect(generate(tasks, {}, [], first).schedule).toEqual(first);
  const blackoutSchedule = { monday: [{ range: '09:00-15:00', name: 'School' }], tuesday: [{ range: '08:00-15:00', name: 'School' }] };
  const items = Object.values(generate(tasks, { blackoutSchedule }, [], first).schedule).flat();
  expect(items.filter((i) => i.startTime > new Date() && i.startTime < at(1, 22) && i.startTime.getHours() < 15)).toEqual([]);
  expect(items.reduce((n, i) => n + min(i), 0)).toBe(360);
});

test('planning during a session leaves its task alone, unless later sessions had to go', () => {
  const task = T('1', 'A', at(3), { timeRequired: 1.5 });
  const first = generate([task]).schedule;
  const [current, later] = Object.values(first).flat();
  jest.setSystemTime(new Date(+current.startTime + 10 * 60000));
  expect(generate([task], {}, [], first).schedule).toEqual(first); // used to add another 90 minutes

  const day = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][later.startTime.getDay()];
  const blocked = { [day]: [{ range: `${String(later.startTime.getHours()).padStart(2, '0')}:00-22:00`, name: 'Trip' }] };
  const items = Object.values(generate([task], { blackoutSchedule: blocked }, [], first).schedule).flat();
  expect(items.reduce((n, i) => n + min(i), 0)).toBe(90);
  expect(items).not.toContainEqual(later);
});

test('a short task waits for tomorrow rather than being split over two days', () => {
  jest.setSystemTime(at(0, 21, 30));
  expect(plan([T('1', 'Notes', at(2), { timeRequired: 40 / 60 })]).items.map(min)).toEqual([40]);
});

test('work due on a Saturday that finds no room is reported when weekends are off', () => {
  const { unscheduled } = generate([T('1', 'Huge', at(12, 8, 0), { timeRequired: 60 })], { weekendStudy: false });
  expect(unscheduled[0].minutes).toBeGreaterThan(0);
});

test('work due tonight takes the last of the day before work due later', () => {
  const { perTask } = plan([
    T('1', 'Tonight', at(0), { timeRequired: 6 }),
    T('2', 'Later', at(2), { timeRequired: 0.5 }),
  ], { sessionLength: 50 });
  expect(perTask.Tonight).toBeGreaterThanOrEqual(225); // of 240 a day
  expect(perTask.Later).toBe(30);
});

test('an evening task takes the early evening, not 9 PM', () => {
  jest.setSystemTime(at(0, 17, 0));
  expect(plan([T('1', 'A', at(0, 23, 59))]).items[0].startTime.getHours()).toBeLessThan(19);
});
