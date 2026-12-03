import React, { useCallback, useState } from 'react';
import { auth } from '../../config/firebase';
import { loadFirestore } from '../../config/firestoreLazy';
import HumanCheck from './HumanCheck';

/**
 * Stands in for the whole app until a signed-in account passes the human check.
 *
 * Two ways to land here (see AuthContext):
 *  - `humanCheckRequired`: an admin set the needsHumanCheck custom claim (the
 *    Nov 2026 probe accounts). Firestore rules and every function treat the
 *    account as signed out, so only netlify/functions/human-check.js can clear
 *    it, after verifying the Turnstile token with Cloudflare.
 *  - `needsHumanCheck` on the profile: a new Google account made from the
 *    sign-in tab, which skipped the sign-up form's check and terms box. Google
 *    sign-in is already hard to script, so this one is cleared client-side.
 */
export default function HumanCheckGate({ user, onSignOut }) {
  const [check, setCheck] = useState({ ok: false, token: null });
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const onChange = useCallback((ok, token) => setCheck({ ok, token: token || null }), []);
  const askTerms = !user.humanCheckRequired && !user.termsAcceptedAt;

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      if (user.humanCheckRequired) {
        if (!check.token) throw new Error("The check couldn't load. Turn off blockers or try another network, then reload.");
        const res = await fetch('/.netlify/functions/human-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
          body: JSON.stringify({ token: check.token }),
        });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "That didn't go through. Reload and try again.");
        await auth.currentUser.getIdToken(true); // pick up the cleared claim
      } else {
        const { db, doc, updateDoc } = await loadFirestore();
        await updateDoc(doc(db, 'users', user.uid), {
          needsHumanCheck: false,
          ...(askTerms ? { termsAcceptedAt: new Date().toISOString() } : {}),
        });
      }
      window.location.reload(); // simplest way to load the profile the normal way
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-4 rounded-xl border border-border bg-base-900 p-6">
        <h1 className="text-h3 font-display text-content-primary">One quick check</h1>
        <p className="text-body-sm text-content-secondary">
          Confirm you're a person to keep using Apex Scholar{user.email ? ` as ${user.email}` : ''}.
        </p>
        <HumanCheck onChange={onChange} />
        {askTerms && (
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="h-4 w-4 mt-0.5 text-content-primary bg-base-800 border-border-strong rounded focus:ring-content-muted"
            />
            <span className="text-xs text-content-secondary leading-relaxed">
              I agree to the{' '}
              <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-primary-400 underline">Terms of Service</a>{' '}
              and{' '}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary-400 underline">Privacy Policy</a>.
            </span>
          </label>
        )}
        {error && <p role="alert" className="text-body-sm text-error-400">{error}</p>}
        <button
          type="button"
          onClick={submit}
          disabled={busy || !check.ok || (askTerms && !terms)}
          className="w-full rounded-lg bg-primary-500 py-2.5 font-medium text-base-950 disabled:opacity-50"
        >
          {busy ? 'Checking…' : 'Continue'}
        </button>
        <button type="button" onClick={onSignOut} className="w-full text-body-sm text-content-muted underline underline-offset-2">
          Sign out
        </button>
      </div>
    </div>
  );
}
