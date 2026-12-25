import { areaForPath, formatFeedback } from './feedback';
import { TYPES, AREAS, ROLES, GRADES } from '../../netlify/lib/feedback';
import { FEEDBACK_TYPES, AREAS as UI_AREAS, ROLES as UI_ROLES, GRADES as UI_GRADES } from './feedback';

it('starts the form on the part of the app they were using', () => {
  expect(areaForPath('/study/ap-biology/unit-1')).toBe('learn');
  expect(areaForPath('/practice-tests')).toBe('practice-tests');
  expect(areaForPath('/practice')).toBe('practice-tests');
  expect(areaForPath('/ai-tutors/ap-us-history')).toBe('tutors');
  expect(areaForPath('/')).toBe('whole-app');
});

it('offers only values the server keeps', () => {
  expect(FEEDBACK_TYPES.map((t) => t.value).every((v) => TYPES.includes(v))).toBe(true);
  expect(UI_AREAS.map((a) => a.value).every((v) => AREAS.includes(v))).toBe(true);
  expect(UI_ROLES.map((r) => r.value).every((v) => ROLES.includes(v))).toBe(true);
  expect(UI_GRADES.map((g) => g.value).every((v) => GRADES.includes(v))).toBe(true);
});

it('writes the optional answers only when given', () => {
  const text = formatFeedback({ type: 'feature', area: 'learn', rating: 4, message: 'Add Unit 3', details: 'Study for my test', contactOk: false }, null);
  expect(text).toContain('Rating: 4/5 (Good)');
  expect(text).toContain('What would it help you do?');
  expect(text).not.toContain('About them');
  expect(formatFeedback({ type: 'praise', message: 'Nice', role: 'student', grade: '11' }, null)).toContain('About them: Student · grade 11th');
});

describe('feedback on a tutor reply', () => {
  const { buildChatFeedback } = require('./feedback');
  const { normalizeFeedback } = require('../../netlify/lib/feedback');
  const messages = [
    { id: 'u1', type: 'user', content: 'Show me the cell cycle', timestamp: new Date('2026-12-20T22:00:00Z'), files: [{ name: 'notes.png' }] },
    { id: 'ai_1', type: 'ai', content: '```apex-figure\n{"use": "energy-flow"}\n```', model: 'Gemini Flash', mode: 'Explain' },
    { id: 'u2', type: 'user', content: 'thanks' },
  ];
  const build = (extra = {}) => buildChatFeedback({
    verdict: 'down', reasons: ['Visual is wrong or broken'], comment: 'It showed photosynthesis',
    reply: messages[1], messages, meta: { subject: 'AP Biology', conversationId: 'c1' }, ...extra,
  });

  it('sends the whole chat, the rated reply and what they said, and the server keeps it', () => {
    const { payload, body } = build();
    const { doc, error } = normalizeFeedback(JSON.parse(JSON.stringify(payload)), 'uid1');
    expect(error).toBeUndefined();
    expect(doc.type).toBe('tutor');
    expect(doc.message).toBe('It showed photosynthesis');
    expect(doc.chat).toMatchObject({ verdict: 'down', subject: 'AP Biology', mode: 'Explain', model: 'Gemini Flash', conversationId: 'c1', messageId: 'ai_1', messageIndex: 1 });
    expect(doc.chat.reply).toContain('energy-flow');
    expect(doc.chat.transcript.map((m) => m.role)).toEqual(['student', 'tutor', 'student']);
    expect(doc.chat.transcript[0].files).toEqual(['notes.png']);
    expect(body).toContain('Verdict: Not helpful');
    expect(body).toContain('What they said: It showed photosynthesis');
    expect(body).toContain('Message 2 of 3 (ai_1)');
    expect(body).toContain('[Student · 2026-12-20T22:00:00.000Z] (files: notes.png)');
  });

  it('needs no note: the reasons, or the verdict, become the message', () => {
    expect(build({ comment: '' }).payload.message).toBe('Visual is wrong or broken');
    expect(build({ comment: '', reasons: [], verdict: 'up' }).payload.message).toBe('Helpful');
  });

  it('trims a huge chat to its newest messages, keeping the email small', () => {
    const big = Array.from({ length: 40 }, (_, k) => ({ id: `m${k}`, type: k % 2 ? 'ai' : 'user', content: 'x'.repeat(5000) }));
    const { payload, body } = buildChatFeedback({ verdict: 'down', reply: big[39], messages: big, meta: {} });
    expect(payload.chat.transcript.length).toBe(30);
    expect(payload.chat.earlierMessagesCut).toBe(10);
    expect(body.length).toBeLessThan(43000);
    expect(body).toContain('first ');
  });
});

describe('feedback on a simulation', () => {
  const { buildSimFeedback, readSim, SIM_REASONS } = require('./feedback');
  const { normalizeFeedback } = require('../../netlify/lib/feedback');
  const el = document.createElement('div');
  el.innerHTML = `<p>Meiosis, step by step</p>
    <div role="radiogroup" aria-label="Case"><button role="radio" aria-checked="true">Normal</button><button role="radio" aria-checked="false">Error</button></div>
    <button aria-pressed="true">Crossing over</button><input type="range" aria-label="Stage" min="0" max="6" value="4">`;
  const device = { page: 'http://localhost:3000/study/ap-biology/unit-5', browser: 'x', viewport: '375x812', appVersion: '1', theme: 'dark' };
  const build = (extra) => buildSimFeedback({ verdict: 'down', id: 'meiosis-lab', topic: '5.1', device, ...readSim(el), ...extra });

  it('says which sim, and how it was set, and the server keeps it', () => {
    const { payload, subject, body } = build({ reasons: [SIM_REASONS.down[0]], comment: 'Colors swap' });
    const { doc, error } = normalizeFeedback(JSON.parse(JSON.stringify(payload)), null);
    expect(error).toBeUndefined();
    expect(doc).toMatchObject({ type: 'sim', area: 'learn', message: 'Colors swap', chat: null });
    expect(doc.sim).toMatchObject({ id: 'meiosis-lab', title: 'Meiosis, step by step', topic: '5.1', verdict: 'down' });
    expect(doc.sim.settings).toEqual(['Stage: 4', 'Case: Normal', 'Crossing over']);
    expect(subject).toBe('Simulation not helpful: Meiosis, step by step');
    expect(body).toContain('Stage: 4');
  });

  it('emails a plain thumbs up to nobody, but does email one with a note', () => {
    expect(build({ verdict: 'up' }).body).toBeNull();
    expect(build({ verdict: 'up' }).payload.message).toBe('Helpful');
    expect(build({ verdict: 'up', comment: 'Nice' }).body).toContain('What they said: Nice');
  });
});
