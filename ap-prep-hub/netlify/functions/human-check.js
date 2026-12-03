/**
 * Clears the needsHumanCheck custom claim once the account passes Cloudflare
 * Turnstile. POST { token } with the Firebase ID token as a bearer.
 *
 * While the claim is set, firestore.rules, the Netlify functions and the AI
 * worker all treat the account as signed out, and HumanCheckGate is all the app
 * shows. This function is the only way out, so it fails closed: no secret, no
 * admin credentials or a failed siteverify all leave the claim in place.
 *
 * TURNSTILE_SECRET_KEY lives in Netlify env (server-side only). For local dev,
 * Cloudflare's test secret 1x0000000000000000000000000000000AA pairs with the
 * test site key HumanCheck uses outside production.
 */
const { getAdminApp } = require('../lib/firebaseAdmin');

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

function getHeader(event, name) {
  const headers = event?.headers || {};
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
  return key ? headers[key] : undefined;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const secret = process.env.TURNSTILE_SECRET_KEY;
  const { app } = getAdminApp();
  if (!secret || !app) return json(503, { error: "The human check isn't set up yet. Try again later." });

  const bearer = (getHeader(event, 'authorization') || '').match(/^Bearer\s+(.+)$/i);
  let decoded;
  try { decoded = await app.auth().verifyIdToken(bearer?.[1] || ''); } catch { decoded = null; }
  if (!decoded) return json(401, { error: 'Sign in again, then retry.' });

  let token;
  try { token = JSON.parse(event.body || '{}').token; } catch { token = null; }
  if (typeof token !== 'string' || !token) return json(400, { error: 'Missing the check token.' });

  const form = new URLSearchParams({ secret, response: token });
  const ip = getHeader(event, 'x-nf-client-connection-ip');
  if (ip) form.set('remoteip', ip);
  let result;
  try {
    result = await (await fetch(SITEVERIFY, { method: 'POST', body: form })).json();
  } catch (e) {
    console.error('[human-check] siteverify failed:', e.message);
    return json(502, { error: "Couldn't reach the check service. Try again." });
  }
  if (!result?.success) return json(403, { error: "That didn't go through. Reload and try again." });

  if (decoded.needsHumanCheck) {
    const { customClaims } = await app.auth().getUser(decoded.uid);
    const { needsHumanCheck, ...rest } = customClaims || {};
    await app.auth().setCustomUserClaims(decoded.uid, Object.keys(rest).length ? rest : null);
  }
  return json(200, { ok: true });
};
