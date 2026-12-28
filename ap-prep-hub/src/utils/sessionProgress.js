/**
 * What the student says about study sessions that have ended. Time they did is
 * added to the task (`timeSpent`, in hours), so only the rest is planned again.
 */

/** Ended sessions stay in the saved plan this long, waiting for an answer. */
export const KEEP_DAYS = 7;

const minutesOf = (i) => (new Date(i.endTime) - new Date(i.startTime)) / 60000;
const total = (list) => list.reduce((n, i) => n + minutesOf(i), 0);

/** Minutes of work left on a task. Under one is rounding. */
export const minutesLeft = (t) => (t.timeRequired || (t.estimated_time || 60) / 60) * 60 - (t.timeSpent || 0) * 60;

export const hasEnded = (item, now = new Date()) => new Date(item.endTime) <= now;
export const upcoming = (schedule, now = new Date()) => (schedule || []).filter((i) => i && !hasEnded(i, now));

/** Ended sessions of unfinished tasks that nobody has answered for, oldest first. */
export function unansweredSessions(schedule, tasks, now = new Date()) {
  const open = new Set(tasks.filter((t) => !t.is_completed).map((t) => t.id));
  return (schedule || [])
    .filter((i) => i && open.has(i.taskId) && i.endTime && hasEnded(i, now) && !i.completed && !i.missed)
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
}

/**
 * Records one answer for `items` (sessions from `schedule`).
 *   schedule  with the answers on it, and without the coming sessions of tasks to plan again
 *   minutes   { taskId: minutes done }, to add to each task's timeSpent
 *   replan    tasks whose coming sessions no longer match the work left
 *   finished  tasks with all their time done
 */
export function recordSessions(schedule, tasks, items, did, now = new Date()) {
  const answered = new Set(items);
  const minutes = {};
  if (did) items.forEach((i) => { minutes[i.taskId] = (minutes[i.taskId] || 0) + minutesOf(i); });

  const replan = [];
  const finished = [];
  new Set(items.map((i) => i.taskId)).forEach((id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const left = minutesLeft(task) - (minutes[id] || 0);
    const planned = total(upcoming(schedule, now).filter((i) => i.taskId === id));
    if (left < 1) finished.push(task);
    // Ten minutes either way is rounding; the shortest session is fifteen.
    if (did ? planned > Math.max(0, left) + 10 : planned < left - 10) replan.push(id);
  });

  return {
    schedule: schedule
      .filter((i) => !(replan.includes(i.taskId) && new Date(i.startTime) > now))
      .map((i) => (answered.has(i) ? { ...i, [did ? 'completed' : 'missed']: true } : i)),
    minutes,
    replan,
    finished,
  };
}

/** Tasks to plan again, with a session already under way counted as planned. */
export const forReplan = (tasks, schedule, ids, now = new Date()) => tasks.map((t) => (!ids.includes(t.id) ? t : {
  ...t,
  replan: true,
  timeSpent: (t.timeSpent || 0) + total(upcoming(schedule, now).filter((i) => i.taskId === t.id && new Date(i.startTime) <= now)) / 60,
}));
