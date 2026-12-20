/**
 * Counts guests for Developer Settings: one per device, recorded the first
 * time someone signed out actually uses the app (sends a tutor message or
 * answers a study-pack question). Signing in on that device stops it counting
 * for good. The server side is netlify/functions/guest-ping.js.
 */

const DEVICE_KEY = 'apex.guestDevice.v1'; // also the AI router's per-guest id
const STATE_KEY = 'apex.guestCounted.v1'; // 'seen' | 'converted'

/** A random id kept by this browser. '' when storage is blocked. */
export function guestDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      const bytes = new Uint8Array(12);
      window.crypto.getRandomValues(bytes);
      id = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return '';
  }
}

const getState = () => { try { return localStorage.getItem(STATE_KEY); } catch { return 'blocked'; } };
const setState = (v) => { try { localStorage.setItem(STATE_KEY, v); } catch { /* private mode */ } };

// Local dev and tests would otherwise add their own devices to the real count.
const isLocal = () => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);

let sending = false;
async function ping(body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch('/.netlify/functions/guest-ping', { method: 'POST', headers, body: JSON.stringify(body) });
  return res.ok;
}

/** Call when a signed-out visitor does something. Sends at most once per device. */
export async function markGuestActive() {
  if (sending || getState() || isLocal()) return;
  const guestId = guestDeviceId();
  if (!guestId) return;
  sending = true;
  try {
    if (await ping({ guestId })) setState('seen');
  } catch { /* offline: try again on the next action */ } finally {
    sending = false;
  }
}

/**
 * Call once a user is signed in. A device that was counted as a guest is
 * marked converted; any device with an account never counts as a guest later.
 */
export async function markGuestConverted(getIdToken) {
  const state = getState();
  if (state === 'converted' || state === 'blocked') return;
  if (state !== 'seen' || isLocal()) { setState('converted'); return; }
  try {
    if (await ping({ guestId: guestDeviceId(), converted: true }, await getIdToken())) setState('converted');
  } catch { /* retried on the next sign-in */ }
}
