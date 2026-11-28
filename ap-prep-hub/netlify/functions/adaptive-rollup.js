/**
 * Nightly: fold new answers from the response log into the adaptive model.
 *
 *   responseSets (and legacy responses), newer than the saved cursor
 *     -> itemStats/{itemId}              attempts, correct, skips, choice counts,
 *                                        time, and difficulty b
 *     -> users/{uid}/mastery/{subject}   ability theta overall and per unit
 *     -> adaptiveState/cursor            where the next run starts
 *
 * Answers are applied in time order with netlify/lib/adaptive.js. Each run
 * processes at most MAX_SETS sets and stops early near the function time
 * limit; the cursor makes the next run pick up exactly where this one stopped.
 * Nothing reads these yet: they are the data an adaptive question picker and a
 * "what to study next" view will use. Admin SDK only; firestore.rules lets a
 * student read their own mastery and nobody write it.
 */
const { getAdminApp } = require('../lib/firebaseAdmin');
const { applyResponse, newItem } = require('../lib/adaptive');

const MAX_SETS = 400;
const TIME_BUDGET_MS = 20000; // scheduled functions get ~30 s
const ITEM_ID = /^[^/]{1,300}$/; // Firestore doc ids can't contain "/"
const slug = (s) => String(s || 'unknown').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'unknown';
const ms = (t) => (t && typeof t.toMillis === 'function' ? t.toMillis() : 0);

async function run(db, { now = Date.now(), log = console.log } = {}) {
  const started = Date.now();
  const cursorRef = db.doc('adaptiveState/cursor');
  const cursorSnap = await cursorRef.get();
  const since = cursorSnap.exists ? (cursorSnap.get('lastAt') || null) : null;

  const { Timestamp } = require('firebase-admin').firestore;
  const after = since || Timestamp.fromMillis(0);
  const [sets, legacy] = await Promise.all([
    db.collection('responseSets').where('at', '>', after).orderBy('at').limit(MAX_SETS).get(),
    db.collection('responses').where('at', '>', after).orderBy('at').limit(MAX_SETS * 20).get(),
  ]);

  // Flatten to rows in time order.
  const rows = [];
  sets.forEach((d) => {
    const s = d.data();
    (Array.isArray(s.rows) ? s.rows : []).forEach((r) => rows.push({ ...r, userId: s.userId, at: s.at }));
  });
  legacy.forEach((d) => rows.push(d.data()));
  rows.sort((a, b) => ms(a.at) - ms(b.at));
  // A set read with a limit may cut a timestamp in half; only advance to a
  // time every row at or before it has been seen.
  const usable = rows.filter((r) => r.itemId && ITEM_ID.test(String(r.itemId)) && r.userId);
  if (!usable.length) {
    log('[adaptive-rollup] nothing new');
    return { rows: 0 };
  }

  // Load current state for the items and users involved.
  const itemIds = [...new Set(usable.map((r) => String(r.itemId)))];
  const masteryKeys = [...new Set(usable.map((r) => `${r.userId}::${slug(r.subject)}`))];
  const items = {};
  const mastery = {};
  for (let i = 0; i < itemIds.length; i += 300) {
    const refs = itemIds.slice(i, i + 300).map((id) => db.doc(`itemStats/${id}`));
    // eslint-disable-next-line no-await-in-loop
    const snaps = await db.getAll(...refs);
    snaps.forEach((s, j) => { items[itemIds[i + j]] = s.exists ? { ...newItem(), ...s.data() } : newItem(); });
  }
  for (let i = 0; i < masteryKeys.length; i += 300) {
    const refs = masteryKeys.slice(i, i + 300).map((k) => { const [u, s] = k.split('::'); return db.doc(`users/${u}/mastery/${s}`); });
    // eslint-disable-next-line no-await-in-loop
    const snaps = await db.getAll(...refs);
    snaps.forEach((s) => {
      if (!s.exists) return;
      const uid = s.ref.parent.parent.id;
      const data = s.data();
      mastery[uid] = mastery[uid] || { subjects: {} };
      mastery[uid].subjects[data.subject] = { theta: data.theta || 0, n: data.n || 0, units: data.units || {} };
    });
  }

  let applied = 0;
  let lastAt = since;
  for (const row of usable) {
    // Stop only between timestamps: rows of one set share `at`, and the next
    // run starts strictly after the cursor, so stopping mid-set would drop the rest.
    if (Date.now() - started > TIME_BUDGET_MS && ms(row.at) !== ms(lastAt)) break;
    applyResponse({ ...row, itemId: String(row.itemId) }, items, mastery);
    applied += 1;
    lastAt = row.at || lastAt;
  }

  // Write back (batches of 400).
  const writes = [];
  for (const [id, st] of Object.entries(items)) {
    if (!st.attempts) continue;
    writes.push([db.doc(`itemStats/${id}`), { ...st, pCorrect: st.n ? st.outcomeSum / st.n : null, updatedAt: new Date(now) }]);
  }
  for (const [uid, m] of Object.entries(mastery)) {
    for (const [subject, s] of Object.entries(m.subjects)) {
      writes.push([db.doc(`users/${uid}/mastery/${slug(subject)}`), { subject, theta: s.theta, n: s.n, units: s.units, updatedAt: new Date(now) }]);
    }
  }
  for (let i = 0; i < writes.length; i += 400) {
    const batch = db.batch();
    writes.slice(i, i + 400).forEach(([ref, data]) => batch.set(ref, data));
    // eslint-disable-next-line no-await-in-loop
    await batch.commit();
  }
  if (lastAt) await cursorRef.set({ lastAt, rowsApplied: applied, ranAt: new Date(now) }, { merge: true });
  log(`[adaptive-rollup] applied ${applied} answers; ${Object.keys(items).length} items, ${writes.length} docs written`);
  return { rows: applied, docs: writes.length };
}

exports.run = run;

exports.handler = async () => {
  const { app, error } = getAdminApp();
  if (!app) {
    console.error(`[adaptive-rollup] firebase-admin unavailable: ${error}`);
    return { statusCode: 503, body: 'unavailable' };
  }
  try {
    const out = await run(app.firestore());
    return { statusCode: 200, body: JSON.stringify(out) };
  } catch (err) {
    console.error('[adaptive-rollup] failed:', err.message);
    return { statusCode: 500, body: 'failed' };
  }
};
