import React, { useEffect, useRef, useState } from 'react';

// Cloudflare's always-pass test key, so local sign-up works without a real one.
const TEST_KEY = '1x00000000000000000000AA';
const SITE_KEY = process.env.REACT_APP_TURNSTILE_SITE_KEY
  || (process.env.NODE_ENV !== 'production' ? TEST_KEY : '');
const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let loading = null;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = SRC;
      s.async = true;
      s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('no turnstile')));
      s.onerror = () => { loading = null; reject(new Error('turnstile blocked')); };
      document.head.appendChild(s);
    });
  }
  return loading;
}

/**
 * The visible "are you human" box on the sign-up form (Cloudflare Turnstile).
 * Calls onChange(true, token) once passed, onChange(false) when it expires.
 * The token is only there when the widget really ran; human-check.js verifies it.
 *
 * This box is a speed bump for people driving the form, not the real guard:
 * scripts call Firebase directly and never see it. App Check (reCAPTCHA v3,
 * src/config/firebase.js) is what Firebase itself enforces. So if the widget
 * can't load (no key configured, or a network that blocks Cloudflare), it
 * steps aside rather than locking a real student out of signing up.
 */
export default function HumanCheck({ onChange }) {
  const box = useRef(null);
  const [failed, setFailed] = useState(!SITE_KEY);

  useEffect(() => {
    if (!SITE_KEY) { onChange(true); return undefined; }
    let id = null;
    let gone = false;
    onChange(false);
    loadTurnstile().then((ts) => {
      if (gone || !box.current) return;
      id = ts.render(box.current, {
        sitekey: SITE_KEY,
        theme: 'auto',
        size: 'flexible',
        callback: (token) => onChange(true, token),
        'expired-callback': () => onChange(false),
        'error-callback': () => { setFailed(true); onChange(true); },
      });
    }).catch(() => { if (!gone) { setFailed(true); onChange(true); } });
    return () => {
      gone = true;
      if (id !== null && window.turnstile) window.turnstile.remove(id);
      onChange(false);
    };
  }, [onChange]);

  if (failed) return null;
  return <div ref={box} className="min-h-[65px]" aria-label="Human verification" />;
}
