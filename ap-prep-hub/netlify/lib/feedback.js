/**
 * Feedback form validation, shared by netlify/functions/feedback.js and its
 * tests. Pure (no firebase). Everything optional is dropped when empty, and
 * every string is capped, so a doc can't be used to store arbitrary blobs.
 */

const TYPES = ['suggestion', 'confusing', 'feature', 'praise', 'content', 'other', 'tutor', 'sim'];
const AREAS = ['learn', 'tutors', 'practice-tests', 'review', 'flashcards', 'scheduler', 'grader', 'solver',
  'diagnostics', 'score-calculator', 'classes', 'progress', 'settings', 'whole-app', 'other'];
const ROLES = ['student', 'teacher', 'parent', 'other'];
const GRADES = ['9', '10', '11', '12', 'other'];

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const pick = (v, list) => (list.includes(v) ? v : null);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const list = (v, n, max) => (Array.isArray(v) ? v.slice(0, n).map((x) => str(x, max)).filter(Boolean) : []);

/** Feedback on one tutor reply: the rated reply and the chat around it. */
function normalizeChat(c) {
  if (!c || typeof c !== 'object') return null;
  const transcript = (Array.isArray(c.transcript) ? c.transcript.slice(-400) : [])
    .filter((m) => m && typeof m === 'object')
    .map((m) => ({
      role: m.role === 'student' ? 'student' : 'tutor',
      content: str(m.content, 30000),
      model: str(m.model, 80) || null,
      time: str(m.time, 40) || null,
      files: list(m.files, 10, 200),
    }));
  return {
    verdict: pick(c.verdict, ['up', 'down']),
    reasons: list(c.reasons, 8, 60),
    subject: str(c.subject, 100) || null,
    mode: str(c.mode, 40) || null,
    model: str(c.model, 80) || null,
    conversationId: str(c.conversationId, 120) || null,
    messageId: str(c.messageId, 120) || null,
    messageIndex: Number.isInteger(c.messageIndex) ? c.messageIndex : null,
    reply: str(c.reply, 30000),
    transcript,
    earlierMessagesCut: Number.isInteger(c.earlierMessagesCut) ? c.earlierMessagesCut : 0,
  };
}

/** Feedback on one simulation, graph or figure, and what it showed. */
function normalizeSim(s) {
  if (!s || typeof s !== 'object') return null;
  return {
    id: str(s.id, 60) || null,
    thing: str(s.thing, 20) || null,
    title: str(s.title, 200) || null,
    topic: str(s.topic, 40) || null,
    verdict: pick(s.verdict, ['up', 'down']),
    reasons: list(s.reasons, 8, 60),
    settings: list(s.settings, 40, 200),
    text: str(s.text, 3000),
    spec: str(s.spec, 8000) || null,
  };
}

/**
 * Returns { doc } ready to store, or { error } naming what's missing.
 * `uid` comes from a verified ID token (or null for a guest), never the body.
 */
function normalizeFeedback(body, uid = null) {
  const b = body && typeof body === 'object' ? body : {};
  const type = pick(b.type, TYPES);
  const message = str(b.message, 4000);
  if (!type) return { error: 'Choose what kind of feedback this is' };
  if (!message) return { error: 'Write a message' };
  const rating = Number.isInteger(b.rating) && b.rating >= 1 && b.rating <= 5 ? b.rating : null;
  const email = str(b.email, 254);
  const doc = {
    type,
    message,
    summary: str(b.summary, 140) || null,
    details: str(b.details, 2000) || null,
    area: pick(b.area, AREAS),
    rating,
    role: pick(b.role, ROLES),
    grade: pick(b.grade, GRADES),
    subjects: str(b.subjects, 300) || null,
    contactOk: b.contactOk === true,
    email: EMAIL.test(email) ? email : null,
    page: str(b.page, 300) || null,
    device: b.device && typeof b.device === 'object' ? {
      browser: str(b.device.browser, 300) || null,
      viewport: str(b.device.viewport, 40) || null,
      appVersion: str(b.device.appVersion, 40) || null,
      theme: str(b.device.theme, 20) || null,
    } : null,
    chat: type === 'tutor' ? normalizeChat(b.chat) : null,
    sim: type === 'sim' ? normalizeSim(b.sim) : null,
    uid: uid || null,
    status: 'new',
  };
  return { doc };
}

module.exports = { normalizeFeedback, TYPES, AREAS, ROLES, GRADES };
