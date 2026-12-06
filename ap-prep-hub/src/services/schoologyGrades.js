/**
 * Reads the student's grades through the read-only Schoology proxy. The class
 * list costs two requests; titles and the letter scale load when a class is
 * opened, to stay under Schoology's ~15 requests / 5 s per-user limit.
 */
import schoologyAPI from './schoologyAPI';
import { buildCourses } from '../utils/gradeCalc';

export async function loadCourses(uid) {
  const get = (path) => schoologyAPI.makeAPIRequest(uid, path);
  const [grades, sections] = await Promise.all([get('/users/me/grades'), get('/users/me/sections')]);
  const mine = sections?.section || [];
  const sectionNames = Object.fromEntries(mine.map((s) => [String(s.id), s.course_title]));
  // Linked sections grade under a parent section the student can't read
  // assignments from; their own section of the same course can.
  const detailSection = {};
  for (const s of grades?.section || []) {
    if (sectionNames[s.section_id]) continue;
    const one = await get(`/sections/${s.section_id}`).catch(() => null);
    if (!one?.course_title) continue;
    sectionNames[s.section_id] = one.course_title;
    const own = mine.find((m) => m.course_title === one.course_title);
    if (own) detailSection[s.section_id] = String(own.id);
  }
  return buildCourses(grades?.section, { sectionNames })
    .map((c) => ({ ...c, detailSectionId: detailSection[c.id] || c.id }));
}

/** Assignment titles (id -> title) and letter scales (scale id -> levels) for one class. */
export async function loadCourseDetail(uid, sectionId) {
  const get = (path) => schoologyAPI.makeAPIRequest(uid, path).catch(() => null);
  // ponytail: first 200 assignments; page with ?start= if a class ever has more.
  const [list, scales] = await Promise.all([
    get(`/sections/${sectionId}/assignments?limit=200`),
    get(`/sections/${sectionId}/grading_scales`),
  ]);
  return {
    titles: Object.fromEntries((list?.assignment || []).map((a) => [String(a.id), a.title])),
    scales: Object.fromEntries((scales?.grading_scale || []).map((s) => [String(s.id), s.scale?.level || []])),
  };
}
