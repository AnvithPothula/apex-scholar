/**
 * Admin-only email broadcast via SMTP2GO.
 *
 * Sends to everyone who has not opted out (top-level `emailOptIn !== false`).
 * There is deliberately no "send to everyone" mode: this audience is largely
 * minors, and mailing them without consent is the single mistake that would
 * permanently burn the domain's sending reputation — and is not legal to do.
 *
 * Every message carries a one-click unsubscribe link with an HMAC-signed token,
 * handled by email-unsubscribe.js, so a recipient never needs to log in to stop
 * receiving mail (CAN-SPAM expects this, and the signature stops anyone
 * unsubscribing somebody else).
 *
 * Env required:
 *   SMTP2GO_API_KEY   send-only API key
 *   MAIL_FROM         e.g. no-reply@apex-scholar.com (must be a verified sender).
 *                     A bare address is sent as "Apex Scholar <address>".
 *   UNSUBSCRIBE_SECRET random string used to sign unsubscribe tokens
 *   FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY
 */

const crypto = require('crypto');
const { getAdminApp } = require('../lib/firebaseAdmin');
const { wants } = require('../lib/emailPrefs');
const { tagLinks } = require('../lib/emailLinks');

const ADMIN_UIDS = ['b0eUycwZDHcmrkoeSEiD69QSbK32', 'A0yRGP86ZTahByzS0ALYeKAXOn52'];

// SMTP2GO's own documented ceiling per request. Larger audiences are chunked.
const BATCH_SIZE = 100;
const MAX_RECIPIENTS = 5000;

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',').map((s) => s.trim()).filter(Boolean);

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : (ALLOWED_ORIGINS[0] || '');
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };
}


async function verifyAdminUid(event, app) {
  const h = event.headers || {};
  const m = (h.authorization || h.Authorization || '').match(/^Bearer\s+(.+)$/i);
  if (!m) return null;
  try {
    const decoded = await app.auth().verifyIdToken(m[1]);
    return decoded.uid && ADMIN_UIDS.includes(decoded.uid) ? decoded.uid : null;
  } catch {
    return null;
  }
}

/** Signed, self-verifying unsubscribe token — no login, no lookup table. */
function unsubscribeToken(uid) {
  const secret = process.env.UNSUBSCRIBE_SECRET;
  if (!secret) return null;
  const sig = crypto.createHmac('sha256', secret).update(uid).digest('hex').slice(0, 32);
  return `${Buffer.from(uid).toString('base64url')}.${sig}`;
}

const escapeHtml = (s) => String(s || '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/**
 * Email HTML.
 *
 * Constraints that drive every choice here: Gmail strips <style> blocks, Outlook
 * ignores flexbox and most modern CSS, and many clients block remote images by
 * default. So this is fully inline-styled and degrades to readable text if CSS is
 * dropped entirely. Images are supported in the body but never load-bearing —
 * the message must still read with every image blocked. Light background on
 * purpose: a dark email in a light inbox reads as spam, and clients with a dark
 * mode darken light emails themselves.
 *
 * `heading` is the big title (defaults to the subject), `preheader` the grey
 * line an inbox shows after the subject, and `cta` the button under the body
 * (null for none, when the body has its own).
 */
function buildHtml(bodyHtml, unsubUrl, subject, { heading = subject, preheader = '', cta } = {}) {
  const C = {
    canvas: '#f3f4f6',
    card: '#ffffff',
    border: '#e5e7eb',
    text: '#111827',
    muted: '#6b7280',
    teal: '#0f766e',        // primary-700: 5.5:1 on white, so links and the button stay readable
  };
  const button = cta === undefined ? { label: 'Open Apex Scholar', url: 'https://apex-scholar.com' } : cta;
  // Pad the preheader so clients don't pull body text in after it.
  const pad = '&nbsp;&zwnj;'.repeat(60);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(subject || 'Apex Scholar')}</title>
</head>
<body style="margin:0;padding:0;background:${C.canvas};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:${C.text};-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${escapeHtml(preheader || subject || '')}${pad}</div>

  <!-- A full-bleed table, not a div: Outlook ignores background colours on divs. -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background:${C.canvas};margin:0;padding:0">
    <tr>
      <td align="center" style="padding:28px 12px">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%">

          <tr>
            <td style="padding:0 4px 14px">
              <a href="https://apex-scholar.com" style="font-size:17px;font-weight:700;letter-spacing:-0.2px;color:${C.teal};text-decoration:none">Apex Scholar</a>
            </td>
          </tr>

          <tr>
            <td style="background:${C.card};border:1px solid ${C.border};border-top:4px solid ${C.teal};border-radius:12px;padding:24px 22px 26px">
              ${heading ? `<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;font-weight:700;color:${C.text}">${escapeHtml(heading)}</h1>` : ''}
              ${bodyHtml}
              ${button ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px"><tr><td bgcolor="${C.teal}" style="background:${C.teal};border-radius:8px;mso-padding-alt:12px 22px"><a href="${button.url}" style="display:inline-block;padding:12px 22px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none">${escapeHtml(button.label)}</a></td></tr></table>` : ''}
            </td>
          </tr>

          <tr>
            <td style="padding:18px 8px 0">
              <p style="font-size:12px;line-height:1.6;color:${C.muted};margin:0 0 6px">
                You're getting this because email is turned on for your Apex Scholar account.
                <a href="${unsubUrl}" style="color:${C.muted};text-decoration:underline">Change email settings or unsubscribe</a>.
              </p>
              <p style="font-size:12px;line-height:1.6;color:${C.muted};margin:0">
                <a href="https://apex-scholar.com/privacy" style="color:${C.muted};text-decoration:underline">Privacy</a>
                &nbsp;·&nbsp;
                <a href="mailto:help@apex-scholar.com" style="color:${C.muted};text-decoration:underline">help@apex-scholar.com</a>
                &nbsp;·&nbsp; AP® is a trademark of the College Board, which is not affiliated with Apex Scholar.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body></html>`;
}

/** Preserve paragraph breaks from a plain-text body without allowing markup. */
/**
 * A deliberately small markdown subset for broadcast bodies.
 *
 * The body was escaped and nothing else, so a message was one flat wall of
 * grey text — no way to bold a date or link to a page. Full markdown is the
 * wrong answer here: email clients ignore <style>, so every element needs
 * inline CSS, and a parser that emits classed HTML would render unstyled.
 *
 * Escaping happens FIRST and the markup is applied to the escaped string, so a
 * body containing raw HTML still cannot inject anything.
 *
 * Supported: **bold**, *italic*, [text](url), # / ## headings, - bullets, and
 * blank-line paragraphs. Everything else is literal text.
 */
const P = 'margin:0 0 14px;font-size:15px;line-height:1.65;color:#374151';
const H1 = 'margin:0 0 12px;font-size:20px;line-height:1.3;color:#111827;font-weight:700';
const H2 = 'margin:20px 0 10px;font-size:17px;line-height:1.35;color:#111827;font-weight:600';
const LI = 'margin:0 0 6px;font-size:15px;line-height:1.6;color:#374151';
const A = 'color:#0f766e;text-decoration:underline';
// Centred and fluid. Gmail, Outlook and Apple Mail all block remote images by
// default for a sender you haven't replied to, so an image can decorate the
// message but must never carry it — hence the alt text requirement below.
const IMG = 'max-width:100%;height:auto;display:block;margin:0 auto 14px;border:0';

/** Inline markup, applied to ALREADY-ESCAPED text. */
function inlineMarkup(escaped) {
  return escaped
    // ![alt](https://…) — must run BEFORE the link rule, which would otherwise
    // match the [alt](url) inside it and leave a stray "!" in the body.
    .replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g,
      (_m, alt, url) => `<img src="${url}" alt="${alt}" style="${IMG}">`)
    // [label](https://…) — only http(s), so no javascript: URLs.
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      (_m, label, url) => `<a href="${url}" style="${A}">${label}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#111827">$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
}

function bodyToHtml(text) {
  return String(text || '')
    // A heading is always its own block. Typed straight above a list or a
    // paragraph, it used to swallow the block and print "## " and "- " literally.
    .replace(/^(#{1,2}\s.*)$/gm, '\n$1\n')
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n');

      // A block whose FIRST non-blank line starts with "- " is a list.
      //
      // Not "every line": a bullet long enough to wrap in the compose textarea
      // has a continuation line that starts with a space, and requiring every
      // line to carry a marker silently demoted the whole list to one grey
      // paragraph with visible "-" characters in it. Continuation lines fold
      // into the item above instead.
      const items = lines.filter((l) => l.trim());
      const MARKER = /^\s*[-*]\s+/;
      if (items.length && MARKER.test(items[0])) {
        const folded = [];
        for (const line of items) {
          if (MARKER.test(line)) folded.push(line.replace(MARKER, ''));
          else if (folded.length) folded[folded.length - 1] += ` ${line.trim()}`;
          else folded.push(line.trim());
        }
        const lis = folded
          .map((l) => `<li style="${LI}">${inlineMarkup(escapeHtml(l))}</li>`)
          .join('');
        return `<ul style="margin:0 0 14px;padding-left:20px">${lis}</ul>`;
      }

      const heading = /^(#{1,2})\s+(.*)$/.exec(lines[0] || '');
      if (heading && lines.length === 1) {
        const style = heading[1] === '#' ? H1 : H2;
        const tag = heading[1] === '#' ? 'h1' : 'h2';
        return `<${tag} style="${style}">${inlineMarkup(escapeHtml(heading[2]))}</${tag}>`;
      }

      // #374151 on white is ~10:1, well past WCAG AA.
      return `<p style="${P}">${inlineMarkup(escapeHtml(block)).replace(/\n/g, '<br>')}</p>`;
    })
    .join('');
}

exports.handler = async (event) => {
  const origin = event.headers.origin || event.headers.Origin || '';
  const headers = cors(origin);

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const apiKey = process.env.SMTP2GO_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) {
    return { statusCode: 503, headers, body: JSON.stringify({ error: 'SMTP2GO_API_KEY or MAIL_FROM is not set.' }) };
  }
  if (!process.env.UNSUBSCRIBE_SECRET) {
    // Refuse rather than send mail nobody can opt out of.
    return { statusCode: 503, headers, body: JSON.stringify({ error: 'UNSUBSCRIBE_SECRET is not set.' }) };
  }

  const { app, error: adminError } = getAdminApp();
  if (!app) {
    return { statusCode: 503, headers, body: JSON.stringify({ error: adminError }) };
  }
  const adminUid = await verifyAdminUid(event, app);
  if (!adminUid) return { statusCode: 403, headers, body: JSON.stringify({ error: 'Admin only.' }) };

  let payload;
  try { payload = JSON.parse(event.body || '{}'); }
  catch { return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON body.' }) }; }

  const subject = String(payload.subject || '').trim();
  const bodyText = String(payload.body || '').trim();
  const dryRun = payload.dryRun !== false; // default to a dry run, on purpose
  const testTo = String(payload.testTo || '').trim();

  if (!subject || !bodyText) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'subject and body are required.' }) };
  }

  const db = app.firestore();
  const origin0 = ALLOWED_ORIGINS[0] || 'https://apex-scholar.com';

  try {
    // Audience = everyone who has not opted OUT.
    //
    // `emailOptIn === false` is an explicit opt-out and is always excluded.
    // A MISSING field means an account created before the checkbox existed;
    // by product decision those legacy users are treated as subscribed, and
    // every message carries a one-click unsubscribe.
    //
    // This is a full-collection read rather than a `where` query because
    // Firestore cannot express "field is missing OR true". At ~1000 users
    // that's ~1000 reads per broadcast, well inside the 50k/day free tier.
    //
    // Top-level `emailOptIn`, not `settings.emailOptIn`: Settings.js writes flat
    // fields onto users/{uid} and there is no nested `settings` map.
    const snap = await db.collection('users').get();
    const recipients = [];
    let optedOut = 0;
    snap.forEach((d) => {
      const data = d.data() || {};
      // Broadcasts are the 'announcements' category; see netlify/lib/emailPrefs.js.
      if (!wants(data, 'announcements')) { optedOut += 1; return; }
      const email = data.email;
      if (email && typeof email === 'string' && email.includes('@')) {
        recipients.push({ uid: d.id, email });
      }
    });
    console.log(`[email-broadcast] audience=${recipients.length} optedOut=${optedOut}`);

    if (recipients.length > MAX_RECIPIENTS) {
      return {
        statusCode: 400, headers,
        body: JSON.stringify({ error: `Refusing to send to ${recipients.length} recipients in one call (cap ${MAX_RECIPIENTS}).` }),
      };
    }

    // Preview renders the REAL email and sends nothing. Deliberately reuses
    // buildHtml/bodyToHtml rather than re-implementing the layout in the admin
    // UI, so what the admin approves is byte-for-byte what recipients get.
    if (payload.preview === true) {
      const unsubUrl = `${origin0}/.netlify/functions/email-unsubscribe?t=preview`;
      return {
        statusCode: 200, headers,
        body: JSON.stringify({
          mode: 'preview',
          html: buildHtml(bodyToHtml(bodyText), unsubUrl, subject),
          audience: recipients.length,
        }),
      };
    }

    // A test send goes to exactly one address and touches nobody else.
    if (testTo) {
      const token = unsubscribeToken(adminUid);
      const unsubUrl = `${origin0}/.netlify/functions/email-unsubscribe?t=${token}`;
      const res = await sendBatch(apiKey, from, [testTo], subject, bodyText, unsubUrl);
      return { statusCode: res.ok ? 200 : 502, headers, body: JSON.stringify({ mode: 'test', to: testTo, ...res }) };
    }

    if (dryRun) {
      return {
        statusCode: 200, headers,
        body: JSON.stringify({
          mode: 'dry-run',
          wouldSend: recipients.length,
          sample: recipients.slice(0, 3).map((r) => r.email),
          note: 'Nothing was sent. Re-post with dryRun:false to actually send.',
        }),
      };
    }

    let sent = 0;
    const failures = [];
    for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
      const chunk = recipients.slice(i, i + BATCH_SIZE);
      // Personalised unsubscribe means one link per recipient, so each is its
      // own send rather than one blast with a shared link.
      // eslint-disable-next-line no-await-in-loop
      const results = await Promise.all(chunk.map(async (r) => {
        const unsubUrl = `${origin0}/.netlify/functions/email-unsubscribe?t=${unsubscribeToken(r.uid)}`;
        const out = await sendBatch(apiKey, from, [r.email], subject, bodyText, unsubUrl);
        return { email: r.email, ...out };
      }));
      for (const r of results) {
        if (r.ok) sent++;
        else failures.push({ email: r.email, error: r.error });
      }
    }

    return {
      statusCode: 200, headers,
      body: JSON.stringify({ mode: 'sent', sent, failed: failures.length, failures: failures.slice(0, 20) }),
    };
  } catch (err) {
    console.error('[email-broadcast] failed:', err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Broadcast failed.' }) };
  }
};

/**
 * `html` replaces the markdown rendering of bodyText (the weekly digest builds
 * its own); `heading`, `preheader` and `cta` go to buildHtml.
 */
// Inboxes show the display name, not the address; a bare address showed as "no-reply".
const senderOf = (from) => (/</.test(from) ? from : `Apex Scholar <${String(from).trim()}>`);

async function sendBatch(apiKey, from, to, subject, bodyText, unsubUrl, { html, heading, preheader, cta, campaign = 'announcement' } = {}) {
  try {
    const res = await fetch('https://api.smtp2go.com/v3/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Smtp2go-Api-Key': apiKey },
      body: JSON.stringify({
        sender: senderOf(from),
        to,
        subject,
        text_body: tagLinks(`${bodyText}\n\n---\nApex Scholar · https://apex-scholar.com\nUnsubscribe: ${unsubUrl}`, campaign),
        html_body: tagLinks(buildHtml(html ?? bodyToHtml(bodyText), unsubUrl, subject, { heading, preheader, cta }), campaign),
        // Mail clients surface this as a native one-click unsubscribe button.
        custom_headers: [
          { header: 'List-Unsubscribe', value: `<${unsubUrl}>` },
          { header: 'List-Unsubscribe-Post', value: 'List-Unsubscribe=One-Click' },
        ],
      }),
    });
    const json = await res.json().catch(() => ({}));
    const succeeded = json?.data?.succeeded ?? 0;
    if (!res.ok || succeeded < 1) {
      // SMTP2GO reports the useful part in data.error_code and, for a sender
      // that is not verified on the account, in field_validation_errors —
      // neither of which was surfaced, so a refused send looked like a silent
      // no-op. The most common cause is MAIL_FROM's domain not being verified.
      const d = json?.data || {};
      const parts = [
        d.error_code,
        d.error,
        Array.isArray(d.field_validation_errors)
          ? d.field_validation_errors.map((e) => `${e.field}: ${e.message}`).join('; ')
          : d.field_validation_errors?.message,
        Array.isArray(d.failures) && d.failures.length ? `failures: ${JSON.stringify(d.failures)}` : null,
        json?.error,
        succeeded === 0 && res.ok ? 'SMTP2GO accepted the request but delivered 0 messages' : null,
      ].filter(Boolean);
      return { ok: false, error: parts.join(' | ') || `HTTP ${res.status}` };
    }
    return { ok: true, succeeded };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// Exported for tests; the handler above is the only production caller.
module.exports.bodyToHtml = bodyToHtml;
module.exports.buildHtml = buildHtml;
// Shared with email-weekly.js so both send the same email the same way.
module.exports.sendBatch = sendBatch;
module.exports.unsubscribeToken = unsubscribeToken;
module.exports.senderOf = senderOf;
