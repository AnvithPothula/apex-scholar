/**
 * Random tasks and settings against the rules a plan must never break. Seeded,
 * so a failure repeats; the message names the seed and the rule.
 */
import IntelligentScheduler, { studyWindowEnd } from './intelligentScheduler';

const RUNS = Number(process.env.FUZZ_RUNS) || 60;
const FROM = Number(process.env.FUZZ_FROM) || 1; // FUZZ_FROM=1030 FUZZ_RUNS=1 replays one plan
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const rng = (seed) => () => { // mulberry32
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function scenario(seed) {
  const r = rng(seed);
  const pick = (a) => a[Math.floor(r() * a.length)];
  const now = new Date(2026, pick([0, 2, 9, 10, 11]), 1 + Math.floor(r() * 28), Math.floor(r() * 24), Math.floor(r() * 60));
  const blackoutSchedule = {};
  DAYS.forEach((d, i) => {
    const list = [];
    if (r() < 0.4 && i > 0 && i < 6) list.push({ range: '08:00-15:00', name: 'School' });
    if (r() < 0.3) list.push('22:00-07:00');
    if (r() < 0.3) list.push({ range: pick(['18:00-19:00', '23:00-23:59', '16:30-20:15', '23:00-00:00', '12:10-12:20']), name: 'Busy' });
    if (list.length) blackoutSchedule[d] = list;
  });
  const prefs = {
    sessionLength: pick([15, 25, 30, 45, 50, 60, 90, 120]), breakLength: pick([5, 10, 15, 20, 30]),
    maxStudyHoursPerDay: pick([2, 3, 4, 6, 8, 10]), studyStartTime: pick([5, 7, 9, 12]), studyEndTime: pick([18, 20, 22, 23, 24]),
    weekendStudy: r() < 0.7, studyIntensity: pick(['light', 'moderate', 'intense']), preferMorningStudy: r() < 0.6, avoidPostLunchDip: r() < 0.6,
    blackoutSchedule,
  };
  const tasks = Array.from({ length: 1 + Math.floor(r() * 12) }, (_, i) => {
    const minutes = pick([5, 10, 15, 20, 30, 40, 45, 52, 60, 90, 100, 180, 240, 480, 900]);
    return {
      id: `t${i}`, name: `Task ${i}`, subject: 'AP Biology',
      type: pick(['homework', 'test', 'project', 'reading', 'lab', 'essay', 'assignment', undefined]),
      difficulty: pick(['Easy', 'Medium', 'Hard', 'medium', 'hard', undefined]),
      priority: pick(['low', 'medium', 'high', 'urgent']),
      estimated_time: minutes, timeRequired: minutes / 60, timeSpent: 0,
      deadline: r() < 0.05 ? null : new Date(now.getTime() + (r() * 22 - 1) * 864e5),
    };
  });
  return { now, prefs, tasks };
}

const ms = (d) => new Date(d).getTime();
const overlapsBlackout = (item, blackouts = []) => {
  const min = (d) => new Date(d).getHours() * 60 + new Date(d).getMinutes(); // wall clock: DST days aren't 24 h
  const s = min(item.startTime), e = min(item.endTime) || 1440;
  return blackouts.some((b) => {
    const [a, z] = (b.range || b).split('-').map((t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; });
    return (a < z ? [[a, z]] : [[a, 1440], [0, z]]).some(([x, y]) => s < y && e > x);
  });
};

function check({ now, prefs, tasks }, existing = {}) {
  const bad = [];
  const { schedule, blackoutConflicts, unscheduled = [] } = new IntelligentScheduler(prefs)
    .generateWeeklySchedule(tasks, now, tasks.map((t) => ({ taskId: t.id, approved: false })), existing);
  if (blackoutConflicts.length) return ['asked again about a task the student already answered for'];
  const items = Object.values(schedule).flat().sort((a, b) => ms(a.startTime) - ms(b.startTime));
  const perDay = {}, perTask = {};
  items.forEach((i, n) => {
    const task = tasks.find((t) => t.id === i.taskId);
    const len = (ms(i.endTime) - ms(i.startTime)) / 60000;
    const at = new Date(i.startTime);
    if (!(len > 0)) bad.push(`bad length ${len}`);
    if (len < 15) bad.push(`session of ${len} min`);
    if (i.duration !== len) bad.push(`says ${i.duration} min, lasts ${len}`);
    if (!Number.isFinite(i.cognitiveLoad)) bad.push('NaN load');
    if (at < now) bad.push('starts in the past');
    if (ms(at) !== ms(now)) { // a session starting right now is left alone when replanning
      if (at.getHours() < prefs.studyStartTime || new Date(i.endTime) > studyWindowEnd(at, prefs.studyEndTime)) bad.push('outside study hours');
      if (!prefs.weekendStudy && [0, 6].includes(at.getDay())) bad.push('on a weekend');
      if (task.deadline > now && new Date(i.endTime) > task.deadline) bad.push('after the deadline');
      if (overlapsBlackout(i, prefs.blackoutSchedule[DAYS[at.getDay()]])) bad.push('in a blocked time');
    }
    const next = items[n + 1];
    if (next && ms(next.startTime) - ms(i.endTime) < prefs.breakLength * 60000) bad.push('no break before the next session');
    perDay[at.toDateString()] = (perDay[at.toDateString()] || 0) + len;
    perTask[i.taskId] = (perTask[i.taskId] || 0) + len;
  });
  Object.values(perDay).forEach((m) => { if (m > prefs.maxStudyHoursPerDay * 60) bad.push(`${m} min in a day`); });
  // Every minute is either planned or reported as not fitting.
  tasks.forEach((t) => {
    const need = Math.max(15, t.estimated_time);
    const missing = need - (perTask[t.id] || 0) - (unscheduled.find((u) => u.taskId === t.id)?.minutes || 0);
    const later = (t.deadline || 0) - now > 13 * 864e5; // due after the days planned here
    if (missing > 0 && !later) bad.push(`${t.type} of ${need} min is ${missing} short and nobody is told`);
  });
  bad.schedule = schedule;
  return bad;
}

test('no random plan breaks a rule', () => {
  jest.useFakeTimers();
  const failures = {};
  for (let seed = FROM; seed < FROM + RUNS; seed++) {
    const s = scenario(seed);
    jest.setSystemTime(s.now);
    // Plan, change the settings and some tasks, then plan again on top of it.
    // (A new break length only applies to new sessions.)
    const first = check(s);
    const other = scenario(seed + 1e6);
    const changed = { ...s, prefs: { ...other.prefs, breakLength: s.prefs.breakLength }, tasks: s.tasks.map((t, i) => (i % 3 ? t : { ...t, deadline: other.tasks[0].deadline })) };
    const again = first.schedule ? check(changed, first.schedule) : [];
    for (const b of new Set([...first, ...again.map((x) => `after replanning: ${x}`)].map((x) => (process.env.FUZZ_GROUP ? x.replace(/[\d.]+/g, 'N') : x)))) {
      failures[b] = failures[b] || []; failures[b].push(seed);
    }
  }
  jest.useRealTimers();
  expect(Object.entries(failures).map(([b, s]) => `${b}: ${s.length} plans, e.g. seed ${s[0]}`)).toEqual([]);
});
