/**
 * The AI router used to accept anyone who could read the app token out of
 * main.<hash>.js — which is everyone, because CRA inlines it. The fix is a
 * Firebase ID token, and the ways that fix goes wrong are all silent:
 *
 *   - drop the aud/iss checks and a genuinely Google-signed token minted for
 *     SOMEONE ELSE'S Firebase project passes (the signature is valid, it just
 *     isn't ours);
 *   - lose FIREBASE_PROJECT_ID from the worker config and every signed-in
 *     student drops to the guest tier, i.e. practice tests start 403-ing;
 *   - let the guest allowlists in the two runtimes drift and the Netlify proxy
 *     quietly stays the open door the worker just closed.
 *
 * None of those show up in a build. They show up in the Cloudflare bill.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

const workerSrc = read('cloudflare/ai-router/src/index.js');
const proxySrc = read('netlify/functions/ai-proxy.js');
const wranglerSrc = read('cloudflare/ai-router/wrangler.jsonc');

// The worker is import-free ESM, so it evaluates as a plain function body once
// the module syntax is stripped. That gets the REAL verifyClaims under test
// rather than a copy that can drift.
const evalWorker = () => {
  const body = workerSrc
    .replace(/^export default \{/m, 'const __default = {')
    .replace(/^export /gm, '');
  // eslint-disable-next-line no-new-func
  return new Function(`${body}\nreturn { verifyClaims, appCheckClaims, worker: __default, GUEST_TASKS };`)();
};

const { verifyClaims, appCheckClaims, GUEST_TASKS } = evalWorker();

const PROJECT = 'ai-study-helper-f2f24';
const NOW = 1700000000;
const header = () => ({ alg: 'RS256', kid: 'somekid' });
const claims = (over = {}) => ({
  sub: 'uid-123',
  aud: PROJECT,
  iss: `https://securetoken.google.com/${PROJECT}`,
  exp: NOW + 3600,
  iat: NOW - 60,
  ...over,
});

describe('verifyClaims', () => {
  it('accepts a well-formed Firebase ID token for this project', () => {
    expect(verifyClaims(header(), claims(), PROJECT, NOW)).toBeNull();
  });

  it.each([
    ['wrong audience', header(), claims({ aud: 'some-other-firebase-project' })],
    ['wrong issuer', header(), claims({ iss: 'https://securetoken.google.com/evil' })],
    ['expired', header(), claims({ exp: NOW - 120 })],
    ['issued in the future', header(), claims({ iat: NOW + 600 })],
    ['no subject', header(), claims({ sub: '' })],
    ['human check pending', header(), claims({ needsHumanCheck: true })],
    ['bad header', { alg: 'none' }, claims()],
    ['bad header', { alg: 'HS256', kid: 'k' }, claims()],
    ['bad header', { alg: 'RS256' }, claims()], // no kid -> no key to check against
  ])('rejects %s', (reason, h, p) => {
    expect(verifyClaims(h, p, PROJECT, NOW)).toBe(reason);
  });

  it('refuses everything when no project id is configured', () => {
    // The failure mode that matters: an unset FIREBASE_PROJECT_ID must not make
    // aud/iss vacuously true and turn the check into a rubber stamp.
    expect(verifyClaims(header(), claims(), '', NOW)).toBe('no project id configured');
    expect(verifyClaims(header(), claims(), undefined, NOW)).toBe('no project id configured');
  });

  it('tolerates a minute of clock skew in both directions', () => {
    expect(verifyClaims(header(), claims({ exp: NOW - 30 }), PROJECT, NOW)).toBeNull();
    expect(verifyClaims(header(), claims({ iat: NOW + 30 }), PROJECT, NOW)).toBeNull();
  });
});

describe('App Check pass', () => {
  const NUM = '634347733489';
  const pass = (over = {}) => ({
    sub: '1:634347733489:web:abc', aud: [`projects/${NUM}`, `projects/${PROJECT}`],
    iss: `https://firebaseappcheck.googleapis.com/${NUM}`, exp: NOW + 3600, ...over,
  });

  it('accepts a pass for this project and no other', () => {
    expect(appCheckClaims(header(), pass(), NUM, NOW)).toBeNull();
    expect(appCheckClaims(header(), pass({ aud: ['projects/999'] }), NUM, NOW)).toBe('wrong audience');
    expect(appCheckClaims(header(), pass({ aud: `projects/${NUM}` }), NUM, NOW)).toBe('wrong audience');
    expect(appCheckClaims(header(), pass({ iss: 'https://firebaseappcheck.googleapis.com/999' }), NUM, NOW)).toBe('wrong issuer');
    expect(appCheckClaims(header(), pass({ exp: NOW - 120 }), NUM, NOW)).toBe('expired');
    expect(appCheckClaims({ alg: 'none' }, pass(), NUM, NOW)).toBe('bad header');
    expect(appCheckClaims(header(), pass(), undefined, NOW)).toBe('no project number configured');
  });

  // The whole path, with a real signature from a key made here.
  describe('in a request', () => {
    const { webcrypto } = require('crypto');
    const util = require('util');
    const saved = {};
    const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
    let keyPair; let jwk; let jwksUp;
    const sign = async (claimsIn, kp = keyPair) => {
      const body = `${b64({ alg: 'RS256', typ: 'JWT', kid: 'k1' })}.${b64(claimsIn)}`;
      const sig = await webcrypto.subtle.sign('RSASSA-PKCS1-v1_5', kp.privateKey, new Uint8Array(Buffer.from(body)));
      return `${body}.${Buffer.from(sig).toString('base64url')}`;
    };
    const makeKey = () => webcrypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
    const fresh = (over) => pass({ exp: Math.floor(Date.now() / 1000) + 3600, ...over });
    const ask = async (mode, appCheck) => {
      const res = await evalWorker().worker.fetch({
        method: 'POST', url: 'https://ai.apex-scholar.com/',
        headers: { get: (h) => ({ origin: 'https://apex-scholar.com' }[h] || null) },
        json: async () => ({ contents: [{ parts: [{ text: 'hi' }] }], task: 'mcqGenerate', ...(appCheck ? { appCheck } : {}) }),
      }, { APP_CHECK: mode, FIREBASE_PROJECT_NUMBER: NUM, FIREBASE_PROJECT_ID: PROJECT, GEMINI_API_KEY: 'x' });
      return JSON.parse(res.body).error;
    };
    const REFUSED = /real browser/;
    // A guest asking for an MCQ set is always turned away one step later, which
    // is how these tests see that the pass check let the request through.
    const THROUGH = /Sign in to use/;

    beforeAll(async () => { keyPair = await makeKey(); jwk = { ...(await webcrypto.subtle.exportKey('jwk', keyPair.publicKey)), kid: 'k1' }; });
    beforeEach(() => {
      jwksUp = true;
      for (const k of ['fetch', 'Response', 'TextEncoder', 'TextDecoder']) saved[k] = global[k];
      saved.crypto = Object.getOwnPropertyDescriptor(global, 'crypto');
      Object.defineProperty(global, 'crypto', { value: webcrypto, configurable: true });
      global.TextEncoder = util.TextEncoder; global.TextDecoder = util.TextDecoder;
      global.Response = function R(body, init) { this.body = body; this.status = init?.status; };
      global.fetch = async () => { if (!jwksUp) throw new Error('down'); return { ok: true, headers: { get: () => null }, json: async () => ({ keys: [jwk] }) }; };
      jest.spyOn(console, 'log').mockImplementation(() => {});
    });
    afterEach(() => {
      for (const k of ['fetch', 'Response', 'TextEncoder', 'TextDecoder']) global[k] = saved[k];
      if (saved.crypto) Object.defineProperty(global, 'crypto', saved.crypto); else delete global.crypto;
      console.log.mockRestore();
    });

    it('"log" refuses nobody but writes down what it saw', async () => {
      expect(await ask('log')).toMatch(THROUGH);
      expect(console.log).toHaveBeenLastCalledWith(expect.objectContaining({ appCheck: 'missing', refused: false, tier: 'guest' }));
      expect(await ask('log', await sign(fresh()))).toMatch(THROUGH);
      expect(console.log).toHaveBeenLastCalledWith(expect.objectContaining({ appCheck: 'ok' }));
    });

    it('"require" lets a real pass through and refuses the rest', async () => {
      expect(await ask('require', await sign(fresh()))).toMatch(THROUGH);
      expect(await ask('require')).toMatch(REFUSED);
      expect(await ask('require', 'junk')).toMatch(REFUSED);
      expect(await ask('require', await sign(fresh({ exp: 1 })))).toMatch(REFUSED);
      expect(await ask('require', await sign(fresh(), await makeKey()))).toMatch(REFUSED); // someone else's signature
    });

    it('"require" refuses nobody when Google\'s keys can\'t be fetched', async () => {
      jwksUp = false;
      expect(await ask('require', await sign(fresh()))).toMatch(THROUGH);
    });
  });
});

describe('guest tier', () => {
  const guestTasks = (src) => {
    const m = src.match(/GUEST_TASKS = new Set\(\[([^\]]*)\]\)/);
    return m ? m[1].split(',').map((s) => s.trim().replace(/^'|'$/g, '')).sort() : null;
  };

  it('allows the tutor and nothing else', () => {
    expect(GUEST_TASKS.has('tutorChat')).toBe(true);
    expect(GUEST_TASKS.has('')).toBe(true);
    // The expensive chains. solver is `vision`, frqGrade is `premium`.
    for (const task of ['solver', 'frqGrade', 'practiceTest', 'mcqGenerate', 'lessonTeach']) {
      expect(GUEST_TASKS.has(task)).toBe(false);
    }
  });

  it('is the same list in both runtimes', () => {
    expect(guestTasks(proxySrc)).toEqual(guestTasks(workerSrc));
  });

  it('refuses images from guests', () => {
    // An image forces the `vision` chain regardless of task, so a task-only
    // check would leave the most expensive pool wide open.
    expect(workerSrc).toMatch(/!GUEST_TASKS\.has\(task\) \|\| hasImage/);
    expect(proxySrc).toMatch(/!GUEST_TASKS\.has\(task\) \|\| hasImage/);
  });
});

describe('worker request order', () => {
  it('checks identity before serving from cache', () => {
    // A refused caller must not get a free answer off someone else's cache
    // entry. Source order is the only thing enforcing this.
    const gate = workerSrc.indexOf("Who is calling, and may they");
    const cacheRead = workerSrc.indexOf('const hit = await env.CACHE.get(cacheKey)');
    expect(gate).toBeGreaterThan(-1);
    expect(cacheRead).toBeGreaterThan(gate);
  });
});

describe('wrangler config', () => {
  it('declares FIREBASE_PROJECT_ID as a var, not a secret', () => {
    // As a secret it could be missing on a fresh deploy and every signed-in
    // user would silently degrade to the guest tier. In vars it ships with the
    // code that reads it.
    expect(wranglerSrc).toMatch(/"FIREBASE_PROJECT_ID":\s*"[a-z0-9-]+"/);
  });
});

test('ai-proxy: a spoofed X-Forwarded-For does not reset the rate limit', async () => {
  const { handler } = require('../../netlify/functions/ai-proxy');
  let last;
  for (let i = 0; i < 61; i++) {
    last = await handler({
      httpMethod: 'POST',
      headers: {
        origin: 'http://localhost:3000',
        'x-app-token': process.env.AI_PROXY_APP_TOKEN || process.env.APP_PROXY_TOKEN || '',
        'x-nf-client-connection-ip': '203.0.113.7',
        'x-forwarded-for': `10.9.0.${i}`,
      },
      body: '{}',
    });
  }
  expect(last.statusCode).toBe(429);
});

test('ai-proxy is off when deployed unless AI_PROXY_ENABLED=true', async () => {
  const { handler } = require('../../netlify/functions/ai-proxy');
  const ask = () => handler({ httpMethod: 'POST', headers: { origin: 'http://localhost:3000' }, body: '{}' });
  const before = { lambda: process.env.AWS_LAMBDA_FUNCTION_NAME, on: process.env.AI_PROXY_ENABLED };
  try {
    process.env.AWS_LAMBDA_FUNCTION_NAME = 'ai-proxy';
    delete process.env.AI_PROXY_ENABLED;
    expect((await ask()).statusCode).toBe(404);
    process.env.AI_PROXY_ENABLED = 'true';
    expect((await ask()).statusCode).not.toBe(404);
  } finally {
    if (before.lambda === undefined) delete process.env.AWS_LAMBDA_FUNCTION_NAME; else process.env.AWS_LAMBDA_FUNCTION_NAME = before.lambda;
    if (before.on === undefined) delete process.env.AI_PROXY_ENABLED; else process.env.AI_PROXY_ENABLED = before.on;
  }
});
