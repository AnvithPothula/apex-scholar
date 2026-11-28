import React, { useState } from 'react';
import { MailCheck, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const DISMISS_KEY = 'apex.verifyEmailDismissed';
const wasDismissed = () => { try { return sessionStorage.getItem(DISMISS_KEY) === '1'; } catch { return false; } };

/**
 * Asks email/password students to confirm their address. Google accounts
 * arrive verified, so they never see it. Dismissing hides it for this tab
 * session only.
 */
export default function VerifyEmailBanner() {
  const { user, sendVerificationEmail, refreshEmailVerified } = useAuth();
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  if (!user || user.emailVerified !== false || dismissed) return null;

  const run = async (fn) => {
    setBusy(true);
    try { setStatus(await fn()); } catch (e) { setStatus(e.message); } finally { setBusy(false); }
  };
  const send = () => run(async () => { await sendVerificationEmail(); return `Sent. Check ${user.email} (and spam).`; });
  const check = () => run(async () => ((await refreshEmailVerified()) ? '' : "Not verified yet. Open the link in the email first."));
  const dismiss = () => {
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch { /* private mode */ }
    setDismissed(true);
  };

  return (
    <div role="status" className="border-b border-warning-500/40 bg-warning-900/30 px-4 py-2 text-body-sm text-content-secondary">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1">
        <MailCheck size={16} strokeWidth={1.5} className="shrink-0 text-warning-400" aria-hidden="true" />
        <span className="min-w-0 flex-1 basis-[calc(100%-2.5rem)] sm:basis-0">
          {status || "Confirm your email so you don't lose access to your account."}
        </span>
        <button type="button" onClick={send} disabled={busy} className="font-medium text-content-primary underline underline-offset-2 disabled:opacity-50">Send link</button>
        <button type="button" onClick={check} disabled={busy} className="font-medium text-content-primary underline underline-offset-2 disabled:opacity-50">I've verified</button>
        <button type="button" onClick={dismiss} aria-label="Hide for now" className="rounded p-1 text-content-muted hover:text-content-primary">
          <X size={14} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
