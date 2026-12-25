/**
 * Netlify Function: AI Proxy
 *
 * Proxies Gemini API requests so that API keys are never exposed in the
 * client-side JavaScript bundle.  Keys are read from Netlify environment
 * variables (GEMINI_API_KEY, GEMINI_API_KEY_2, … GEMINI_API_KEY_11).
 *
 * The client sends a POST with JSON body:
 *   { model, contents, generationConfig, safetySettings }
 *
 * The function forwards the request to the Google Generative Language API
 * using a rotating key strategy with exponential backoff on 429s.
 */

// ---------------------------------------------------------------------------
// Key management (server-side only — never sent to the client)
//
// Prefer unprefixed GEMINI_API_KEY* (the correct server-side names). Fall back
// to the REACT_APP_GEMINI_API_KEY* vars, which are already set in Netlify and
// scoped to Functions — this keeps prod AI working today without a manual env
// migration. Once the unprefixed vars are populated, the fallback is dead code
// and can be removed.
// ---------------------------------------------------------------------------
// PREFERRED: one comma-separated GEMINI_API_KEYS variable.
//
// Netlify injects every env var into every function and AWS Lambda caps the
// total at 4KB. Eleven separately-named keys spend ~220 bytes on variable NAMES
// alone (`GEMINI_API_KEY_10` etc.) before a single key value; one variable
// spends 15. On the Netlify free tier there is no per-variable scoping, so
// trimming the payload is the only lever available.
const keysFromList = (process.env.GEMINI_API_KEYS || '')
  .split(',')
  .map((k) => k.trim())
  .filter(Boolean);

// Legacy: individually-numbered vars. REACT_APP_* is the oldest form and is
// also PUBLIC (CRA inlines it into the browser bundle), so it is a transitional
// fallback only — see the plan's A36.
const key = (n) =>
  process.env[`GEMINI_API_KEY${n}`] || process.env[`REACT_APP_GEMINI_API_KEY${n}`];
const numberedKeys = [key(''), key('_2'), key('_3'), key('_4'), key('_5'), key('_6'),
  key('_7'), key('_8'), key('_9'), key('_10'), key('_11')].filter(Boolean);

// De-duplicate so a key present in both forms during a migration isn't rotated
// through twice (which would halve the effective per-project quota spread).
const API_KEYS = Array.from(new Set([...keysFromList, ...numberedKeys]));

// Only when the keys really came from the REACT_APP_ copies; GEMINI_API_KEYS alone is the intended setup.
if (!keysFromList.length && numberedKeys.length && !process.env.GEMINI_API_KEY) {
  console.warn('[ai-proxy] Using REACT_APP_GEMINI_API_KEY* fallback — set unprefixed GEMINI_API_KEY* and remove the REACT_APP_ copies.');
}

// Per-(key,model) 429 cooldowns and per-model "not found" sidelining. Each key
// is a separate GCP project, and Gemini free limits are per project per model —
// so a 429 on (key3, gemma-4-31b-it) must not sideline key3 for other models.
// In-memory per Lambda instance (best-effort until the Cloudflare router lands).
const modelKeyCooldown = new Map(); // `${keyIdx}:${model}` -> retry timestamp

const parseCsv = (value = '') =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const ALLOWED_ORIGINS = Array.from(
  new Set([
    ...parseCsv(process.env.ALLOWED_ORIGINS || ''),
    process.env.URL,
    process.env.DEPLOY_PRIME_URL,
    'http://localhost:3000',
    'http://localhost:8888',
  ].filter(Boolean))
);

const REQUIRED_APP_TOKEN = process.env.AI_PROXY_APP_TOKEN || process.env.APP_PROXY_TOKEN;
const RATE_LIMIT_WINDOW_MS = Number(process.env.AI_PROXY_RATE_LIMIT_WINDOW_MS || 60_000);
const RATE_LIMIT_MAX_REQUESTS = Number(process.env.AI_PROXY_RATE_LIMIT_MAX_REQUESTS || 60);
const ATTEMPT_TIMEOUT_MS = Number(process.env.AI_PROXY_ATTEMPT_TIMEOUT_MS || 25_000);
const requestBuckets = new Map();

// ---------------------------------------------------------------------------
// Optional Firebase auth + tamper-proof server-side quota.
//
// Entirely gated on FIREBASE_SERVICE_ACCOUNT (a service-account JSON string in
// Netlify env). If it's absent, none of this runs and the proxy behaves exactly
// as before — so deploying this code changes nothing until you add the env var.
//
// When configured:
//   - A valid `Authorization: Bearer <Firebase ID token>` is verified; the
//     per-UID call count is enforced in users/{uid}/usage/aiServer (written by
//     the admin SDK; clients can only read it — see firestore.rules). This is
//     the tamper-proof backstop. The client-side limits remain the tighter,
//     user-facing UX caps.
//   - No/invalid token: allowed as anonymous (guests) unless AI_PROXY_REQUIRE_AUTH
//     is "true", in which case it's rejected. IP rate-limiting still applies.
// ---------------------------------------------------------------------------
const REQUIRE_AUTH = (process.env.AI_PROXY_REQUIRE_AUTH || '').toLowerCase() === 'true';
// Tasks an unverified caller may run. Guests reach exactly one AI surface in
// the app (AI Tutors — everything else is behind GuestGate), so everything else
// requires a verified uid. '' is included because several client paths omit
// `task` and already route to the same `interactive` chain tutorChat uses.
// Must stay in sync with GUEST_TASKS in cloudflare/ai-router/src/index.js.
const GUEST_TASKS = new Set(['tutorChat', '']);
const SRV_5H_LIMIT = Number(process.env.AI_PROXY_5H_LIMIT || 200);
const SRV_WEEK_LIMIT = Number(process.env.AI_PROXY_WEEK_LIMIT || 1000);
const SRV_FIVE_H_MS = 5 * 60 * 60 * 1000;
const SRV_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Shared with admin-stats, the email functions and schoology-oauth. This file
// used to keep its own copy whose key handling only replaced escaped \n, so a
// quoted / CRLF / newline-less key threw inside cert() and was swallowed.
const { getAdminApp } = require('../lib/firebaseAdmin');
const { hasUnlimitedUsage } = require('../lib/unlimitedUsers');

async function verifyUid(event, app) {
  const authHeader = getHeader(event, 'authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  try {
    const decoded = await app.auth().verifyIdToken(match[1]);
    return decoded.needsHumanCheck ? null : decoded.uid || null; // flagged = signed out (human-check.js)
  } catch {
    return null;
  }
}

function rollServerWindow(bucket, durationMs, now) {
  if (!bucket || !bucket.start || now - bucket.start >= durationMs) return { start: now, count: 0 };
  return { start: bucket.start, count: bucket.count || 0 };
}

// Returns { ok: true } or { ok: false, scope, resetAt }. Throws only on infra error.
async function enforceServerQuota(app, uid) {
  const admin = app.__admin;
  const db = app.firestore();
  const ref = db.doc(`users/${uid}/usage/aiServer`);
  const now = Date.now();
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.exists ? snap.data() : {};
    const fh = rollServerWindow(d.fiveHour, SRV_FIVE_H_MS, now);
    const wk = rollServerWindow(d.week, SRV_WEEK_MS, now);
    if (fh.count >= SRV_5H_LIMIT) return { ok: false, scope: '5h', resetAt: fh.start + SRV_FIVE_H_MS };
    if (wk.count >= SRV_WEEK_LIMIT) return { ok: false, scope: 'week', resetAt: wk.start + SRV_WEEK_MS };
    fh.count += 1;
    wk.count += 1;
    tx.set(ref, {
      fiveHour: fh,
      week: wk,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
    return { ok: true };
  });
}

function getHeader(event, name) {
  const headers = event?.headers || {};
  const target = name.toLowerCase();
  const match = Object.keys(headers).find((key) => key.toLowerCase() === target);
  return match ? headers[match] : undefined;
}

// Netlify sets x-nf-client-connection-ip itself. The first X-Forwarded-For entry
// is whatever the caller sent, so keying on it let a script dodge the limit.
function getClientId(event) {
  return getHeader(event, 'x-nf-client-connection-ip')
    || (getHeader(event, 'x-forwarded-for') || '').split(',').pop().trim()
    || 'anonymous';
}

function getAllowedOrigin(event) {
  const origin = getHeader(event, 'origin');
  if (!origin) {
    return ALLOWED_ORIGINS[0] || null;
  }
  return ALLOWED_ORIGINS.includes(origin) ? origin : null;
}

function buildCorsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-App-Token',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    // Without this the browser hides X-Apex-Model from fetch(), so the client
    // can't tell which model in the chain actually answered — and the UI ends
    // up showing whatever the user picked in the dropdown, which is a lie
    // whenever the chain fell through to a different model.
    // Without Retry-After here the browser hides it from JS and the client's
    // countdown falls back to a made-up 60 seconds.
    'Access-Control-Expose-Headers': 'X-Apex-Model, Retry-After',
    Vary: 'Origin',
  };
}

function cleanupRequestBuckets(now = Date.now()) {
  if (requestBuckets.size < 1000) return;
  for (const [clientId, bucket] of requestBuckets.entries()) {
    if (now - bucket.windowStart >= RATE_LIMIT_WINDOW_MS) {
      requestBuckets.delete(clientId);
    }
  }
}

function isRateLimited(clientId) {
  const now = Date.now();
  cleanupRequestBuckets(now);

  const bucket = requestBuckets.get(clientId);
  if (!bucket || now - bucket.windowStart >= RATE_LIMIT_WINDOW_MS) {
    requestBuckets.set(clientId, { count: 1, windowStart: now });
    return { limited: false, retryAfter: 0 };
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - bucket.windowStart)) / 1000);
    return { limited: true, retryAfter };
  }

  bucket.count += 1;
  return { limited: false, retryAfter: 0 };
}

function isAuthorized(event) {
  if (!REQUIRED_APP_TOKEN) return true;
  const appToken = getHeader(event, 'x-app-token');
  const authHeader = getHeader(event, 'authorization') || '';
  const bearerToken = authHeader.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : null;
  return appToken === REQUIRED_APP_TOKEN || bearerToken === REQUIRED_APP_TOKEN;
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------
/**
 * Seconds to wait, from a 429 response.
 *
 * Google does NOT send a `Retry-After` header — the number is in the body as a
 * RetryInfo detail (`"retryDelay": "26s"`). This code read the header, always
 * got NaN, and fell back to 3600, so a transient per-MINUTE 429 (which clears in
 * about half a minute) sidelined that key+model pair for a full hour. Under load
 * that walks the whole ring out of service one pair at a time.
 */
/** Seconds until midnight Pacific, when per-day quotas reset (see the worker). */
function secondsUntilPacificMidnight(now = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(now));
  const get = (t) => Number((parts.find((p) => p.type === t) || {}).value || 0);
  const elapsed = (get('hour') % 24) * 3600 + get('minute') * 60 + get('second');
  return Math.max(60, 86400 - elapsed);
}

/**
 * Model order for one request — same rules as the worker's orderModels:
 * split the identical flash-lite pools 50/50, honour a requested model only
 * if the chain uses it (the picker's gemini-2.0-flash has a 0/0 free quota),
 * and push `avoid` off the head for MCQ verification.
 */
function orderModels(chain, { requested = null, avoid = null, rand = Math.random } = {}) {
  let models = chain.slice();
  if (models[0] === 'gemini-3.1-flash-lite' && models[1] === 'gemini-3.5-flash-lite' && rand() < 0.5) {
    models = [models[1], models[0], ...models.slice(2)];
  }
  if (requested && models.includes(requested)) {
    models = [requested, ...models.filter((m) => m !== requested)];
  }
  if (avoid && models.length > 1 && models[0] === avoid) {
    models = [models[1], avoid, ...models.slice(2)];
  }
  return models;
}

function retryDelaySeconds(headerValue, bodyText) {
  const fromHeader = parseInt(headerValue || '', 10);
  if (Number.isFinite(fromHeader) && fromHeader > 0) return fromHeader;
  const m = /"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/.exec(String(bodyText || ''));
  if (m) return Math.ceil(Number(m[1]));
  // A per-day quota carries no delay and clears at midnight Pacific.
  if (/PerDay|per day/i.test(String(bodyText || ''))) return 3600;
  return 60;
}

exports.handler = async (event) => {
  // Off when deployed. The site's AI goes through the Cloudflare router
  // (REACT_APP_AI_PROXY_URL in netlify.toml), so in production this function
  // was only a second public door to the Gemini keys. It still runs locally:
  // the dev server (src/setupProxy.js) and the tests call it in-process, where
  // AWS_LAMBDA_FUNCTION_NAME is unset. AI_PROXY_ENABLED=true turns it back on.
  if (process.env.AWS_LAMBDA_FUNCTION_NAME && process.env.AI_PROXY_ENABLED !== 'true') {
    return {
      statusCode: 404,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ error: 'Not found' }),
    };
  }
  const allowedOrigin = getAllowedOrigin(event);
  if (!allowedOrigin) {
    return {
      statusCode: 403,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Origin is not allowed' }),
    };
  }

  const corsHeaders = buildCorsHeaders(allowedOrigin);

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: corsHeaders,
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  if (!isAuthorized(event)) {
    return {
      statusCode: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Unauthorized' }),
    };
  }

  const clientId = getClientId(event);
  const rateLimit = isRateLimited(clientId);
  if (rateLimit.limited) {
    return {
      statusCode: 429,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
        'Retry-After': String(rateLimit.retryAfter),
      },
      body: JSON.stringify({ error: 'Rate limit exceeded' }),
    };
  }

  // Firebase auth + tamper-proof per-user quota (only if a service account is
  // configured; otherwise this whole block is skipped and behavior is unchanged).
  const { app: adminApp, error: adminError } = getAdminApp();
  // Auth here is OPTIONAL by design: with no service account the proxy still
  // serves anonymous traffic behind the IP rate limit. But a service account
  // that is present and BROKEN also lands here, and that fails open past
  // per-user quota enforcement — so say so in the logs rather than degrading
  // silently. FIREBASE_PROJECT_ID being set is what separates the two cases.
  if (!adminApp && adminError && process.env.FIREBASE_PROJECT_ID) {
    console.error(`[ai-proxy] admin configured but unusable, per-user quota NOT enforced: ${adminError}`);
  }
  let verifiedUid = null;
  if (adminApp) {
    const uid = await verifyUid(event, adminApp);
    verifiedUid = uid;
    if (!uid) {
      if (REQUIRE_AUTH) {
        return {
          statusCode: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          body: JSON.stringify({ error: 'Authentication required' }),
        };
      }
      // else: anonymous (e.g. guest) — IP rate-limit already applied above.
    } else {
      try {
        // Usage-exempt accounts skip METERING only. This grants no admin
        // capability — that is a separate list checked elsewhere and in
        // firestore.rules. Placed after verifyUid so the exemption applies to a
        // cryptographically verified uid, never to a client-supplied claim.
        const quota = hasUnlimitedUsage(uid)
          ? { ok: true }
          : await enforceServerQuota(adminApp, uid);
        if (!quota.ok) {
          const retryAfter = Math.max(1, Math.ceil((quota.resetAt - Date.now()) / 1000));
          return {
            statusCode: 429,
            headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Retry-After': String(retryAfter) },
            body: JSON.stringify({ error: 'AI usage limit reached', scope: quota.scope, resetAt: quota.resetAt }),
          };
        }
      } catch (err) {
        // Don't block users if the quota store has an infra hiccup — fail open.
        console.error('[ai-proxy] server quota check failed (fail-open):', err.message);
      }
    }
  }

  if (API_KEYS.length === 0) {
    return {
      statusCode: 503,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'No API keys configured on the server.' }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Invalid JSON body' }),
    };
  }

  const { contents, generationConfig, safetySettings, systemInstruction } = payload;
  if (!Array.isArray(contents) || contents.length === 0) {
    return {
      statusCode: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: '"contents" must be a non-empty array' }),
    };
  }
  if (systemInstruction !== undefined && !(systemInstruction && Array.isArray(systemInstruction.parts)
    && systemInstruction.parts.length && systemInstruction.parts.every((p) => p && typeof p.text === 'string'))) {
    return {
      statusCode: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: '"systemInstruction" must be { parts: [{ text }] }' }),
    };
  }

  // ---- Task → model routing (free-tier RPD-aware; ids confirmed by user) ----
  // Per project: gemma-4-* = 1500 RPD each (bulk); gemini-3.1-flash-lite = 500
  // RPD (interactive workhorse); gemini-3.5/3-preview/2.5 flash = 20 RPD each
  // (scarce "premium" reserve — FRQ grading only). Pro models are 0 RPD: never.
  const MODEL_CHAINS = {
  // Written out in full, not composed from shared arrays: aiRouterCapacity.test.js
  // compares these three copies by parsing the source text, and a spread hides
  // the model names from it. Verbosity here buys a real drift check.
  //
  // Gemma is the TAIL of every chain, never the lead. Measured twice against
  // this app's own prompts:
  //   mcqGenerate (JSON):  gemma-4-31b-it 2/3 parsed, flash-lite 3/3
  //   explain     (prose): gemma-4-31b-it 0/3 clean,  flash-lite 3/3
  // Given a prompt shaped as an instruction list it restates the task as a plan
  // ("* Subject: AP Biology. * Question: ...") and calls that the answer. Every
  // prompt in this app is an instruction list. It still absorbs overflow at the
  // tail, where a 2-in-3 answer beats none.
  bulk:        ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-4-hydrogen', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'],
  // Fast tutor mode. Measured 2026-11-17 with a tutor-sized answer: the
  // lites and 2.5-flash-lite answer in about 2 s; the -flash models returned
  // 503 or took 6-40+ s, so 2.5-flash-lite now comes before them.
  interactive: ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-4-hydrogen', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'],
  // Thinking tutor mode: the reasoning -flash models first. They have 20 RPD
  // per project, so once they run out the lites answer instead.
  think:       ['gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'],
  // FRQ grading is the one place output quality is worth the scarce pool, so
  // the -flash models lead and the lites catch the overflow.
  // Reasoning models that answer first. Measured 2026-11-17 and 11-19: 3-flash-preview
  // ~6-8 s, 2.5-flash ~8 s, 3.5-flash ~15 s; 3.8/3.7/3.6-flash hung past 45 s both
  // days, so they moved behind the three that answer.
  // 2026-12-22: 3.5- and 3.7-flash left the free tier's list and mostly answer 503,
  // so 4-hydrogen (12 s prose, valid JSON) took their place. Not for images: it
  // timed out on one. gemini-helium also works but took 33-48 s, so it is out.
  premium:     ['gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-2.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'],
  // No Gemma. Gemma 4 is documented to accept images, but that is unverified
  // here and the solver is not the place to find out.
  vision:      ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'],
  verify:      ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-4-hydrogen', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'],
};

  const TASK_TO_CHAIN = {
    tutorChat: 'interactive',
    tutorThink: 'think',
    // Review-card explanations are high volume and short — see modelChains.js.
    explain: 'bulk',
    solver: 'vision',
    // lessonTeach is batch content authoring, not chat: it wants Gemma's
    // 14,400 RPD, not flash-lite's scarcer 500. (Gemma's TPM is 16K, NOT
    // unlimited as this comment used to claim — hence the oversize guard below.)
    lessonTeach: 'bulk',
    mcqGenerate: 'bulk', practiceTest: 'bulk', flashcardGen: 'bulk',
    summarize: 'bulk', reviewCard: 'bulk', diagnostic: 'bulk',
    verifyMcq: 'verify',
    frqGrade: 'premium',
  };
  const normModel = (m) => String(m || '').replace(/^models\//, '').replace(/^google\//, '');
  const isGoogleModel = (m) => /^(gemini-|gemma-)/.test(m);
  const versionFor = (m) => (/^(gemini-(2\.5|3|4)|gemma-)/.test(m) ? 'v1beta' : 'v1');

  const task = typeof payload.task === 'string' ? payload.task : '';
  const hasImage = contents.some(
    (c) => Array.isArray(c && c.parts) && c.parts.some((p) => p && (p.inline_data || p.inlineData))
  );
  // Same two-tier policy as cloudflare/ai-router/src/index.js: an unverified
  // caller is a guest and gets the tutor only. Without this the bundle-public
  // app token is a free pass to the vision and premium chains. Gated on
  // adminApp because with no service account nothing CAN be verified — then
  // everyone is a guest and this would break the app instead of securing it.
  if (adminApp && !verifiedUid && (!GUEST_TASKS.has(task) || hasImage)) {
    return {
      statusCode: 403,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Sign in to use this feature.' }),
    };
  }

  // Same rule as imageChainFor() in src/constants/modelChains.js: images use `vision`
  // except FRQ grading, which keeps premium's order minus Gemma.
  const baseChain = TASK_TO_CHAIN[task] || 'interactive';
  const chainName = hasImage && baseChain !== 'premium' ? 'vision' : baseChain;
  let models = MODEL_CHAINS[chainName].filter((m) => !(hasImage && m.startsWith('gemma-')));
  // Only an *explicit* client-chosen Google model jumps the chain — never an
  // env default, which would override task routing for every request.
  const requested = normModel(payload.model);
  const avoid = normModel(payload.avoidModel);
  models = orderModels(models, {
    requested: isGoogleModel(requested) ? requested : null,
    avoid: isGoogleModel(avoid) ? avoid : null,
  });

  // Tracked across the walk so a total failure can tell the client how long to
  // wait rather than leaving the UI to invent a number.
  let soonestRetry = null;
  let rateLimited = false;

  // Walk the chain: per (key, model) cooldown on 429, per-model dead-mark on
  // "model not found", bounded total attempts to keep latency sane.
  let lastErr = 'Service temporarily unavailable';
  // Counted for the "exhausted" log line below, which threw a ReferenceError
  // (and turned the intended 429/503 into a bare 502) while this was undeclared.
  let attempts = 0;
  // Up to 5 keys per model for KEY-scoped failures (403/404/429 — a flaky
  // project). A 5xx is model-scoped and abandons the model immediately. Every
  // chain now floors on a deep pool (Gemma 14,400 RPD or flash-lite 500), never
  // on a 20-RPD -flash model.
  // Gemma tops out at 16K TPM against flash-lite's 250K, so an oversized prompt
  // is a guaranteed 429 there. Don't spend a round trip discovering that.
  const payloadChars = JSON.stringify(contents).length + JSON.stringify(systemInstruction || '').length;
  const usableModels = models.filter((m) => !(m.startsWith('gemma-') && payloadChars > 48_000));
  if (usableModels.length) models = usableModels;

  // A random first key per request, like the worker. A module-level cursor
  // restarted at key 1 on every cold start, so key 1 took most of the traffic
  // and hit its per-minute cap while the other ten idled.
  const keyStart = Math.floor(Math.random() * API_KEYS.length);
  for (const m of models) {
    let modelDown = false;
    for (let tried = 0, k = 0; tried < 5 && k < API_KEYS.length && !modelDown; k++) {
      const keyIdx = (keyStart + k) % API_KEYS.length;
      if ((modelKeyCooldown.get(`${keyIdx}:${m}`) || 0) > Date.now()) continue;
      tried++;
      attempts++;
      const url = `https://generativelanguage.googleapis.com/${versionFor(m)}/models/${m}:generateContent?key=${API_KEYS[keyIdx]}`;
      try {
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ systemInstruction, contents, generationConfig, safetySettings }),
          // One slow project (measured: 61 s for a five-token reply while nine
          // other keys answered in under 2 s) must not eat the function's whole
          // time limit. A timeout lands in the catch below, which rests the pair
          // and moves to the next key.
          signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
        });
        if (!resp.ok) {
          if (resp.status === 400) {
            return { statusCode: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'X-Apex-Model': m }, body: await resp.text() };
          }
          // A 5xx is Google's capacity for this MODEL, shared by every key —
          // verified directly: one key, one second, gemini-3.1-flash-lite 503
          // while five other models returned 200. Cooling down the (key,model)
          // pair here punished healthy keys for an upstream outage, and walking
          // the ring fired four more doomed requests into an overloaded model.
          if (resp.status >= 500) {
            lastErr = `${m}: HTTP ${resp.status}`;
            modelDown = true;
            continue;
          }
          let cooldown = 60;
          if (resp.status === 429) {
            const errBody = await resp.text();
            cooldown = retryDelaySeconds(resp.headers.get('retry-after'), errBody);
            // Soonest moment any attempted pair frees up — what the client
            // counts down instead of guessing.
            if (soonestRetry === null || cooldown < soonestRetry) soonestRetry = cooldown;
            rateLimited = true;
            // A spent daily quota stays spent until the Pacific-midnight reset;
            // re-testing it hourly only buys doomed round trips.
            if (/PerDay|per day/i.test(errBody)) cooldown = secondsUntilPacificMidnight();
          }
          modelKeyCooldown.set(`${keyIdx}:${m}`, Date.now() + cooldown * 1000);
          continue; // next key
        }
        console.log(`[ai-proxy] task=${task || 'default'} chain=${chainName} model=${m} key=${keyIdx + 1} ok`);
        return {
          statusCode: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json', 'X-Apex-Model': m },
          body: await resp.text(),
        };
      } catch (err) {
        lastErr = err.message;
        modelKeyCooldown.set(`${keyIdx}:${m}`, Date.now() + 60_000);
      }
    }
  }
  console.error(`[ai-proxy] exhausted task=${task} chain=${chainName} attempts=${attempts}: ${lastErr}`);

  // 429 with a real number when every failure was a rate limit; 503 only when
  // something is actually broken. A student can wait out the first and should
  // be told how long.
  if (rateLimited) {
    const retryAfter = soonestRetry || 60;
    return {
      statusCode: 429,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
        'Retry-After': String(retryAfter),
      },
      body: JSON.stringify({ error: 'All models are rate limited right now', retryAfter }),
    };
  }

  return {
    statusCode: 503,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ error: 'Service temporarily unavailable' }),
  };
};
