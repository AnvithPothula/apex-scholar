/**
 * Records guest devices for the Developer Settings guest count
 * (src/services/guestCounter.js). Server-only collection `guestDevices`,
 * one doc per device id: { converted, firstSeen, convertedAt? }.
 *
 * POST { guestId }                      a signed-out device did something
 * POST { guestId, converted: true }     with Authorization: Bearer <ID token>
 *
 * ponytail: anyone can POST made-up ids and inflate the count (the same is
 * true of the router's guest ids). Fine for a dev counter; add a per-IP limit
 * like feedback.js if the number starts to matter.
 */

const { getAdminApp } = require('../lib/firebaseAdmin');

const parseCsv = (value = '') => value.split(',').map((item) => item.trim()).filter(Boolean);
const ALLOWED_ORIGINS = Array.from(new Set([
  ...parseCsv(process.env.ALLOWED_ORIGINS || ''),
  process.env.URL,
  process.env.DEPLOY_PRIME_URL,
].filter(Boolean)));

const getHeader = (event, name) => {
  const h = (event && event.headers) || {};
  const k = Object.keys(h).find((key) => key.toLowerCase() === name);
  return k ? h[k] : undefined;
};
const reply = (statusCode, headers, body) => ({ statusCode, headers, body: JSON.stringify(body) });

/** The write itself, separate from HTTP so it can be tested with a fake db. */
async function record(db, FieldValue, guestId, converted) {
  const ref = db.collection('guestDevices').doc(guestId);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (converted) {
      // Only a device that was counted is moved; one that never was needs no doc.
      if (snap.exists && !snap.data().converted) tx.update(ref, { converted: true, convertedAt: FieldValue.serverTimestamp() });
    } else if (!snap.exists) {
      tx.set(ref, { converted: false, firstSeen: FieldValue.serverTimestamp() });
    }
  });
}
exports.record = record;

exports.handler = async (event) => {
  const origin = getHeader(event, 'origin');
  if (!ALLOWED_ORIGINS.includes(origin)) return reply(403, { 'Content-Type': 'application/json' }, { error: 'Origin is not allowed' });
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
    Vary: 'Origin',
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };
  if (event.httpMethod !== 'POST') return reply(405, headers, { error: 'Method not allowed' });

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch { return reply(400, headers, { error: 'Invalid JSON body' }); }
  const guestId = typeof body.guestId === 'string' ? body.guestId : '';
  if (!/^[0-9a-f]{24}$/.test(guestId)) return reply(400, headers, { error: 'Bad guest id' });

  const { app, error: adminError } = getAdminApp();
  if (!app) return reply(503, headers, { error: adminError });

  const converted = body.converted === true;
  if (converted) {
    // Only a signed-in user can take a device off the guest count.
    const bearer = /^Bearer\s+(.+)$/i.exec(getHeader(event, 'authorization') || '');
    try { await app.auth().verifyIdToken(bearer ? bearer[1] : ''); } catch { return reply(401, headers, { error: 'Sign in first' }); }
  }

  try {
    await record(app.firestore(), app.__admin.firestore.FieldValue, guestId, converted);
    return reply(200, headers, { ok: true });
  } catch (e) {
    console.error('[guest-ping] write failed', e);
    return reply(500, headers, { error: 'Could not record' });
  }
};
