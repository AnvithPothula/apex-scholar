import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Send, X } from 'lucide-react';
import { collectDiagnostics } from '../../utils/bugReport';

const iconBtn = (on, big) => `inline-flex items-center justify-center ${big ? 'w-9 h-9' : 'w-6 h-6'} rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-content-muted ${on ? 'text-primary-400' : 'text-content-muted hover:text-content-primary'}`;
const chip = (on) => `px-2.5 py-1 rounded-full text-xs border transition-colors ${on
  ? 'bg-content-primary text-base-950 border-content-primary'
  : 'border-border-strong text-content-secondary hover:text-content-primary hover:border-content-muted'}`;

/**
 * Thumbs up / down that open a short form: quick reasons plus an optional
 * note. Shared by tutor replies (tutors/ReplyFeedback) and simulations
 * (feedback/SimFeedback).
 *
 * Renders its buttons inline; the form takes a full row below them, so the
 * parent row must be `flex-wrap`. `onSend({verdict, reasons, comment, device})`
 * resolves true when it was sent.
 */
export default function RateForm({ thing, downLabel, reasons: options, downPlaceholder, note, big = false, onSend }) {
  const [verdict, setVerdict] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState(null); // null | sending | sent | failed
  const [sent, setSent] = useState(null); // the verdict already sent
  const icon = big ? 'w-4 h-4' : 'w-3.5 h-3.5';

  const open = (v) => { if (status === 'sending') return; setVerdict((cur) => (cur === v ? null : v)); setReasons([]); setStatus(null); };
  const toggle = (r) => setReasons((rs) => (rs.includes(r) ? rs.filter((x) => x !== r) : [...rs, r]));
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const d = collectDiagnostics();
    const device = { page: d.page, appVersion: d.appVersion, browser: d.browser, viewport: d.viewport, theme: d.theme };
    if (await onSend({ verdict, reasons, comment, device })) {
      setStatus('sent');
      setSent(verdict);
      setTimeout(() => { setVerdict(null); setComment(''); setStatus(null); }, 2500);
    } else {
      setStatus('failed');
    }
  };

  return (
    <>
      <span className="inline-flex items-center" role="group" aria-label={`Rate this ${thing}`}>
        <button type="button" className={iconBtn(verdict === 'up' || sent === 'up', big)} aria-pressed={verdict === 'up'}
          aria-label={`Good ${thing}`} title={`Good ${thing}`} onClick={() => open('up')}>
          <ThumbsUp strokeWidth={1.5} className={icon} />
        </button>
        <button type="button" className={iconBtn(verdict === 'down' || sent === 'down', big)} aria-pressed={verdict === 'down'}
          aria-label={downLabel} title="Report a problem" onClick={() => open('down')}>
          <ThumbsDown strokeWidth={1.5} className={icon} />
        </button>
      </span>
      {verdict && (
        <form onSubmit={submit} className="basis-full w-full mt-1 rounded-md border border-border bg-base-850 p-3 space-y-2.5 text-left">
          {status === 'sent' ? (
            <p className="text-sm text-content-secondary" aria-live="polite">Thanks. Sent to the Apex Scholar team.</p>
          ) : (
            <>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-content-primary">{verdict === 'up' ? 'What was good?' : 'What went wrong?'}</p>
                <button type="button" aria-label="Close" onClick={() => setVerdict(null)} className="text-content-muted hover:text-content-primary">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {options[verdict].map((r) => (
                  <button key={r} type="button" className={chip(reasons.includes(r))} aria-pressed={reasons.includes(r)} onClick={() => toggle(r)}>{r}</button>
                ))}
              </div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={2} maxLength={2000}
                aria-label="Tell us more (optional)" placeholder={verdict === 'up' ? 'Anything to add? (optional)' : downPlaceholder}
                className="w-full bg-base-800 border border-border-strong rounded-sm px-2.5 py-1.5 text-sm text-content-primary placeholder:text-content-disabled focus:border-content-muted focus:outline-none" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-content-muted">{note}</p>
                <button type="submit" disabled={status === 'sending'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm bg-content-primary text-base-950 font-medium disabled:opacity-50">
                  <Send strokeWidth={1.5} className="w-3.5 h-3.5" />{status === 'sending' ? 'Sending…' : 'Send'}
                </button>
              </div>
              {status === 'failed' && <p className="text-xs text-error-400" aria-live="polite">Couldn't send. Check your connection and try again.</p>}
            </>
          )}
        </form>
      )}
    </>
  );
}
