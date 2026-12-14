/**
 * Scheduled reminder email. Runs daily at 14:00 UTC (9:00 CT) via netlify.toml.
 *
 * Sends the weekly digest on Sundays, and a daily one only in the 7 days before
 * a student's own exam (netlify/lib/weeklyDigest.js decides which, if any).
 * Audience: everyone who hasn't opted out of everything or of this category
 * (netlify/lib/emailPrefs.js; set from the unsubscribe page or Settings).
 *
 * OFF until WEEKLY_EMAIL_ENABLED=true. Without it every run is a dry run that
 * only logs who would have been emailed, so deploying this sends nothing.
 *
 * Env: as email-broadcast.js, plus WEEKLY_EMAIL_ENABLED.
 */

const { getAdminApp } = require('../lib/firebaseAdmin');
const { buildDigest, examsFor, cadenceFor } = require('../lib/weeklyDigest');
const { wants } = require('../lib/emailPrefs');
const { sendBatch, unsubscribeToken } = require('./email-broadcast');

const CONCURRENCY = 10;
const ORIGIN = 'https://apex-scholar.com';

const todayKey = (now) => now.toISOString().slice(0, 10);

async function digestFor(db, uid, user, now, responses = []) {
  const [queueSnap, testsSnap] = await Promise.all([
    db.doc(`users/${uid}/progress/reviewQueue`).get(),
    db.collection('practiceTests').where('userId', '==', uid).get(),
  ]);
  const cards = queueSnap.exists ? queueSnap.data().cards || [] : [];
  const tests = testsSnap.docs.map((d) => {
    const t = d.data();
    return { subject: t.subject, results: t.results, createdAtMs: t.createdAt?.toMillis?.() || 0 };
  });
  return buildDigest({ user, cards, tests, responses, now });
}

exports.handler = async () => {
  const live = process.env.WEEKLY_EMAIL_ENABLED === 'true';
  const apiKey = process.env.SMTP2GO_API_KEY;
  const from = process.env.MAIL_FROM;
  if (live && (!apiKey || !from || !process.env.UNSUBSCRIBE_SECRET)) {
    console.error('[email-weekly] missing SMTP2GO_API_KEY, MAIL_FROM or UNSUBSCRIBE_SECRET');
    return { statusCode: 503 };
  }
  const { app, error } = getAdminApp();
  if (!app) {
    console.error('[email-weekly]', error);
    return { statusCode: 503 };
  }

  const db = app.firestore();
  const now = new Date();
  const today = todayKey(now);

  // Cheap filter first (user doc only): who is due an email today at all.
  const snap = await db.collection('users').get();
  const due = [];
  const seen = new Set(); // one digest per address: some people have several accounts
  snap.forEach((d) => {
    const u = d.data() || {};
    if (typeof u.email !== 'string' || !u.email.includes('@')) return;
    const addr = u.email.trim().toLowerCase();
    if (u.lastDigestOn === today) { seen.add(addr); return; } // a retried run must not double-send
    // 'weekly' or 'examWeek', which are also the preference categories.
    const kind = cadenceFor(examsFor(u, now), now);
    if (!kind || !wants(u, kind) || seen.has(addr)) return;
    seen.add(addr);
    due.push({ uid: d.id, user: u });
  });

  // The last two weeks of the response log, grouped by student, so the Sunday
  // digest can say what each one actually did. One range query for everyone
  // instead of one per student (a per-student query needs a composite index).
  // Answers are stored one responseSets document per test (rows inside), and
  // before 2026-10-24 one `responses` document per answer; read both. A set is
  // one read for a whole test, so this costs about a test's worth of reads per
  // active student rather than ~60.
  const responsesByUser = new Map();
  const add = (userId, r, at) => {
    // A skipped question wasn't answered: counting it as wrong told a student
    // who submitted a mostly blank test "30 questions, 3% correct".
    if (!userId || !r || r.skipped === true) return;
    const list = responsesByUser.get(userId) || [];
    list.push({ correct: r.correct === true, subject: r.subject, unit: r.unit, atMs: at?.toMillis?.() || 0 });
    responsesByUser.set(userId, list);
  };
  if (due.some(({ user }) => cadenceFor(examsFor(user, now), now) === 'weekly')) {
    const since = new Date(now.getTime() - 14 * 86400000);
    const [sets, rs] = await Promise.all([
      db.collection('responseSets').where('at', '>=', since).select('userId', 'rows', 'at').get(),
      db.collection('responses').where('at', '>=', since)
        .select('userId', 'correct', 'skipped', 'subject', 'unit', 'at').get(),
    ]);
    sets.forEach((d) => {
      const s = d.data();
      for (const r of Array.isArray(s.rows) ? s.rows : []) add(s.userId, r, s.at);
    });
    rs.forEach((d) => {
      const r = d.data();
      add(r.userId, r, r.at);
    });
  }

  let sent = 0;
  let failed = 0;
  for (let i = 0; i < due.length; i += CONCURRENCY) {
    // eslint-disable-next-line no-await-in-loop, no-loop-func
    await Promise.all(due.slice(i, i + CONCURRENCY).map(async ({ uid, user }) => {
      try {
        const digest = await digestFor(db, uid, user, now, responsesByUser.get(uid));
        if (!digest) return;
        if (!live) return;
        const unsubUrl = `${ORIGIN}/.netlify/functions/email-unsubscribe?t=${unsubscribeToken(uid)}`;
        const res = await sendBatch(apiKey, from, [user.email], digest.subject, digest.body, unsubUrl, {
          html: digest.html, heading: digest.heading, preheader: digest.preheader, cta: null, campaign: 'weekly',
        });
        if (!res.ok) { failed += 1; console.error(`[email-weekly] send failed for ${uid}: ${res.error}`); return; }
        sent += 1;
        await db.doc(`users/${uid}`).set({ lastDigestOn: today }, { merge: true });
      } catch (err) {
        failed += 1;
        console.error(`[email-weekly] ${uid}:`, err.message);
      }
    }));
  }

  console.log(`[email-weekly] ${live ? 'LIVE' : 'DRY RUN'} date=${today} due=${due.length} sent=${sent} failed=${failed}`);
  return { statusCode: 200 };
};
