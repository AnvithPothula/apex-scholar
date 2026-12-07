/**
 * Which Schoology tasks has the student already turned in?
 *
 * The calendar feed links each assignment (".../assignment/<id>") but not its
 * section, and Schoology reads submissions per section. So: list the student's
 * sections, find the section that holds each assignment, then read the
 * student's own submission for it. Everything goes through the read-only proxy
 * (`get` is schoologyAPI.makeAPIRequest), paced under Schoology's limit of
 * about 15 requests per 5 seconds per user.
 *
 * Only dropbox-style assignments have submissions. Tests and paper work count
 * once the teacher posts a grade (or excuses them). Schoology's own
 * `completed` flag is no help: it is 1 on every assignment, future ones too.
 */

/** The Schoology assignment id behind a synced task, or null. */
export function assignmentIdOf(task) {
  if (!task || task.source !== 'schoology') return null;
  const m = /\/assignment\/(\d+)/.exec(task.description || '');
  return m ? m[1] : null;
}

/** True once any revision is a real submission, not a saved draft. */
export function isSubmitted(data) {
  const revisions = data?.revision || data?.revisions || [];
  return Array.isArray(revisions) && revisions.some((r) => r && r.draft !== true && Number(r.draft) !== 1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Ids with a posted grade or an excuse; "missing" (exception 3) is not done. */
export function gradedIds(grades) {
  const ids = new Set();
  for (const s of grades?.section || []) {
    for (const p of s.period || []) {
      for (const a of p.assignment || []) {
        const ex = Number(a.exception) || 0;
        if (ex === 1 || (ex !== 3 && a.grade != null && a.grade !== '')) ids.add(String(a.assignment_id));
      }
    }
  }
  return ids;
}

/**
 * Of the given assignment ids, the ones the student has submitted or that
 * have been graded (a Set). An id in `pastDue` that is in none of the
 * student's current classes counts too: the class has ended (last quarter's
 * work), so nothing is left to do, and Schoology no longer shows its grade.
 * That only applies when every class listed cleanly.
 * A sign-in that has expired (err.reconnect) is rethrown; other failures on a
 * single section or assignment only skip that one.
 */
export async function findSubmitted(ids, get, { pause = () => sleep(350), pastDue = [] } = {}) {
  const wanted = new Set(ids.map(String));
  const submitted = new Set();
  if (!wanted.size) return submitted;
  const call = async (path) => {
    await pause();
    try {
      return await get(path);
    } catch (e) {
      if (e?.reconnect) throw e;
      return null;
    }
  };

  for (const id of gradedIds(await call('/users/me/grades'))) {
    if (wanted.delete(id)) submitted.add(id);
  }
  if (!wanted.size) return submitted;

  const sectionOf = new Map();
  const sections = (await call('/users/me/sections'))?.section;
  let listedAll = Array.isArray(sections) && sections.length > 0;
  for (const s of sections || []) {
    if (sectionOf.size === wanted.size) break;
    // ponytail: first 200 assignments per section; page with ?start= if a course ever has more.
    const list = (await call(`/sections/${s.id}/assignments?limit=200`))?.assignment;
    // A failed or full page might hide the assignment: then we can't say the class ended.
    if (!Array.isArray(list) || list.length >= 200) listedAll = false;
    for (const a of list || []) {
      if (wanted.has(String(a.id))) sectionOf.set(String(a.id), s.id);
    }
  }
  if (listedAll && sectionOf.size < wanted.size) {
    for (const id of pastDue.map(String)) if (wanted.has(id) && !sectionOf.has(id)) submitted.add(id);
  }
  for (const [aid, sid] of sectionOf) {
    if (isSubmitted(await call(`/sections/${sid}/submissions/${aid}/me`))) submitted.add(aid);
  }
  return submitted;
}
