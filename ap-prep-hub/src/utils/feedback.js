/**
 * Feedback form options and formatting. Values must match the server's
 * allow-lists in netlify/lib/feedback.js, which drops anything else.
 */

export const FEEDBACK_TYPES = [
  { value: 'suggestion', label: 'Suggestion' },
  { value: 'confusing', label: 'Something was confusing' },
  { value: 'feature', label: 'Feature request' },
  { value: 'content', label: 'Wrong or unclear content' },
  { value: 'praise', label: 'Something I liked' },
  { value: 'other', label: 'Other' },
];

// Optional follow-up question per type; types not listed have none.
export const TYPE_DETAILS = {
  confusing: { label: 'What did you expect instead?', placeholder: 'e.g. I thought Review would only show this unit' },
  feature: { label: 'What would it help you do?', placeholder: 'e.g. Study for a unit test the night before' },
  content: { label: 'Where exactly?', placeholder: 'Course, unit, and the question or sentence (paste it if you can)' },
};

export const MESSAGE_PLACEHOLDER = {
  suggestion: 'What should we change, and why?',
  confusing: 'What were you trying to do, and what happened?',
  feature: 'Describe what you would like Apex Scholar to do.',
  content: "What's wrong or unclear, and what should it say?",
  praise: 'What worked well for you?',
  other: 'Tell us anything.',
};

export const AREAS = [
  { value: 'learn', label: 'Learn (lessons, timelines)', paths: ['/study'] },
  { value: 'tutors', label: 'AI Tutors', paths: ['/ai-tutors'] },
  { value: 'practice-tests', label: 'Practice tests', paths: ['/practice-tests', '/practice'] },
  { value: 'review', label: 'Review', paths: ['/review'] },
  { value: 'flashcards', label: 'Flashcards', paths: ['/flashcards'] },
  { value: 'scheduler', label: 'Scheduler', paths: ['/smart-scheduler'] },
  { value: 'grader', label: 'Grader', paths: ['/grader'] },
  { value: 'diagnostics', label: 'Diagnostics', paths: ['/diagnostics'] },
  { value: 'score-calculator', label: 'Score calculator', paths: ['/ap-score-calculator'] },
  { value: 'classes', label: 'Classes', paths: ['/classes', '/join'] },
  { value: 'progress', label: 'Progress', paths: ['/progress'] },
  { value: 'settings', label: 'Settings', paths: ['/settings'] },
  { value: 'whole-app', label: 'The whole app' },
  { value: 'other', label: 'Something else' },
];

export const ROLES = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'parent', label: 'Parent' },
  { value: 'other', label: 'Other' },
];

export const GRADES = [
  { value: '9', label: '9th' }, { value: '10', label: '10th' }, { value: '11', label: '11th' },
  { value: '12', label: '12th' }, { value: 'other', label: 'Other' },
];

export const RATING_LABELS = ['', 'Not working for me', 'Needs work', 'Okay', 'Good', 'Great'];

/** The area a page belongs to, so the form starts on the page they were on. */
export function areaForPath(pathname = '') {
  const hit = AREAS.find((a) => a.paths?.some((p) => pathname === p || pathname.startsWith(`${p}/`)));
  return hit ? hit.value : 'whole-app';
}

const labelOf = (list, v) => list.find((o) => o.value === v)?.label || v || 'Not given';

/** Plain-text body for the email copy. Exported for tests. */
export function formatFeedback(f, device) {
  const lines = [
    `Type: ${labelOf(FEEDBACK_TYPES, f.type)}`,
    `Area: ${labelOf(AREAS, f.area)}`,
    `Rating: ${f.rating ? `${f.rating}/5 (${RATING_LABELS[f.rating]})` : 'Not given'}`,
    '',
    f.message?.trim() || '',
  ];
  if (TYPE_DETAILS[f.type] && f.details?.trim()) lines.push('', `${TYPE_DETAILS[f.type].label}`, f.details.trim());
  const about = [f.role && labelOf(ROLES, f.role), f.grade && `grade ${labelOf(GRADES, f.grade)}`, f.subjects?.trim()].filter(Boolean);
  if (about.length) lines.push('', `About them: ${about.join(' · ')}`);
  lines.push('', `OK to contact: ${f.contactOk ? `yes${f.email ? ` (${f.email})` : ''}` : 'no'}`);
  if (device) lines.push('', '--- Page and device ---', `Page: ${device.page}`, `App version: ${device.appVersion}`, `Browser: ${device.browser}`, `Viewport: ${device.viewport} · Theme: ${device.theme}`);
  return lines.join('\n');
}

// ── Feedback on one tutor reply (thumbs up/down under each answer) ──────────

export const CHAT_REASONS = {
  down: ['Wrong answer', 'Visual is wrong or broken', 'Confusing', 'Not what I asked', 'Too long', 'Other'],
  up: ['Clear explanation', 'Helpful visual', 'Good practice question'],
};

// The whole chat is stored, but a doc (and the request) has a size ceiling,
// so very long chats keep their newest messages.
const TRANSCRIPT_CHARS = 150000; // under 1 MB even for Chinese or Japanese text
// EmailJS rejects large requests; the email carries what fits.
const EMAIL_CHARS = 40000;

const timeOf = (t) => {
  const d = t instanceof Date ? t : t ? new Date(t) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString() : null;
};

/**
 * The saved doc, email subject and email body for feedback on one reply.
 * Pure. `messages` is the chat as the page holds it ({id, type, content,
 * model, timestamp, files}); `reply` is the rated message.
 */
export function buildChatFeedback({ verdict, reasons = [], comment = '', reply, messages = [], meta = {}, device = null }) {
  const label = verdict === 'up' ? 'Helpful' : 'Not helpful';
  let transcript = messages.map((m) => ({
    role: m.type === 'user' ? 'student' : 'tutor',
    content: String(m.content ?? ''),
    model: m.model || null,
    time: timeOf(m.timestamp),
    files: (m.files || []).map((f) => f?.name).filter(Boolean),
  }));
  let cut = 0;
  for (let total = transcript.reduce((n, m) => n + m.content.length, 0); total > TRANSCRIPT_CHARS && transcript.length > 1; cut += 1) {
    total -= transcript[0].content.length;
    transcript = transcript.slice(1);
  }
  const index = messages.findIndex((m) => m.id === reply.id);
  const said = comment.trim();
  const chat = {
    verdict, reasons, subject: meta.subject || null, mode: reply.mode || meta.mode || null, model: reply.model || null,
    conversationId: meta.conversationId || null, messageId: reply.id || null, messageIndex: index < 0 ? null : index,
    reply: String(reply.content ?? ''), transcript, earlierMessagesCut: cut,
  };
  const payload = {
    type: 'tutor', area: 'tutors',
    message: said || reasons.join(', ') || label,
    summary: `${label}: ${meta.subject || 'tutor'} reply`.slice(0, 140),
    page: device?.page || null, device, chat,
  };

  const line = (m) => `[${m.role === 'student' ? 'Student' : `Tutor${m.model ? ` · ${m.model}` : ''}`}${m.time ? ` · ${m.time}` : ''}]${m.files.length ? ` (files: ${m.files.join(', ')})` : ''}\n${m.content}`;
  const head = [
    `Verdict: ${label} (${verdict === 'up' ? 'thumbs up' : 'thumbs down'})`,
    `Reasons: ${reasons.length ? reasons.join(', ') : 'none picked'}`,
    `What they said: ${said || '(nothing written)'}`,
    '',
    `Tutor: ${chat.subject || 'unknown'} · Mode: ${chat.mode || 'unknown'} · Model: ${chat.model || 'unknown'}`,
    `Conversation: ${chat.conversationId || 'unknown'} · Message ${index + 1} of ${messages.length} (${chat.messageId})`,
    '',
    '--- The reply they rated ---',
    chat.reply,
    '',
  ].join('\n');
  const tail = device
    ? `\n\n--- Page and device ---\nPage: ${device.page}\nApp version: ${device.appVersion}\nBrowser: ${device.browser}\nViewport: ${device.viewport} · Theme: ${device.theme}`
    : '';
  let lines = transcript.map(line);
  const room = EMAIL_CHARS - head.length - tail.length;
  let dropped = cut;
  while (lines.length > 1 && lines.join('\n\n').length > room) { lines = lines.slice(1); dropped += 1; }
  const convo = `--- Whole conversation, oldest first${dropped ? ` (first ${dropped} messages cut here; the saved copy in the Firestore "feedback" collection has ${cut ? 'all but the first ' + cut : 'all of them'})` : ''} ---\n${lines.join('\n\n')}`;
  return { payload, subject: `Tutor reply ${label.toLowerCase()}: ${chat.subject || 'AP tutor'}`, body: `${head}\n${convo}${tail}`.slice(0, EMAIL_CHARS + 2000) };
}

// ── Feedback on one simulation, graph or figure ─────────────────────────────

export const SIM_REASONS = {
  down: ['Something is wrong', 'Broken or stuck', 'Confusing', 'Hard to use on my screen', "Doesn't match the topic", 'Other'],
  up: ['Helped me understand', 'Easy to use', 'Looks good'],
};

/** What a sim shows right now: its title, chosen settings and visible text. */
export function readSim(el) {
  if (!el) return { title: null, settings: [], text: '' };
  const label = (n) => n.getAttribute('aria-label') || n.closest('label')?.textContent || '';
  const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();
  const settings = [
    ...[...el.querySelectorAll('input, select')].map((n) => `${clean(label(n)).slice(0, 80) || n.type}: ${n.type === 'checkbox' || n.type === 'radio' ? n.checked : n.value}`),
    ...[...el.querySelectorAll('[aria-checked="true"], [aria-pressed="true"], [aria-selected="true"]')]
      .map((n) => [n.closest('[role=radiogroup]')?.getAttribute('aria-label'), clean(n.textContent) || n.getAttribute('aria-label')].filter(Boolean).join(': ')),
  ];
  const text = String(el.innerText ?? el.textContent ?? '').trim();
  const title = text.split('\n').map(clean).find((l) => l && !/^activity\b/i.test(l)) || null;
  return { title, settings, text };
}

/**
 * The saved doc, email subject and email body for feedback on a sim. Pure.
 * A plain thumbs up has no email body, so it is only saved: one tap per sim
 * would use up the monthly email allowance.
 */
export function buildSimFeedback({ verdict, reasons = [], comment = '', id, thing = 'simulation', title, topic = null, spec = null, settings = [], text = '', device = null }) {
  const label = verdict === 'up' ? 'Helpful' : 'Not helpful';
  const said = comment.trim();
  const name = title || id;
  const sim = { id, thing, title: title || null, topic, verdict, reasons, settings: settings.slice(0, 40), text: text.slice(0, 3000), spec: spec ? String(spec).slice(0, 8000) : null };
  const payload = {
    type: 'sim', area: areaForPath(String(device?.page || '').replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0]),
    message: said || reasons.join(', ') || label,
    summary: `${label}: ${name}`.slice(0, 140),
    page: device?.page || null, device, sim,
  };
  const body = verdict === 'up' && !said ? null : [
    `Verdict: ${label} (${verdict === 'up' ? 'thumbs up' : 'thumbs down'})`,
    `Reasons: ${reasons.length ? reasons.join(', ') : 'none picked'}`,
    `What they said: ${said || '(nothing written)'}`,
    '',
    `${thing[0].toUpperCase()}${thing.slice(1)}: ${name} (${id})${topic ? ` · Topic ${topic}` : ''}`,
    '--- Settings when they sent it ---',
    sim.settings.join('\n') || 'none',
    '',
    '--- What it showed ---',
    sim.text,
    ...(sim.spec ? ['', '--- The block the tutor wrote ---', sim.spec] : []),
    ...(device ? ['', '--- Page and device ---', `Page: ${device.page}`, `App version: ${device.appVersion}`, `Browser: ${device.browser}`, `Viewport: ${device.viewport} · Theme: ${device.theme}`] : []),
  ].join('\n');
  return { payload, subject: `${thing[0].toUpperCase()}${thing.slice(1)} ${label.toLowerCase()}: ${name}`, body };
}
