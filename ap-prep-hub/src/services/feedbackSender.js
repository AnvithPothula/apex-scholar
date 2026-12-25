import errorLogger from '../utils/errorLogger';

/**
 * Send one piece of feedback two ways: saved by netlify/functions/feedback
 * (Firestore) and emailed (EmailJS). It counts as sent if either works.
 * Without a `body` it is saved only.
 * @returns {Promise<boolean>}
 */
export async function sendFeedback(payload, { subject, body, user, type }) {
  const save = (async () => {
    const headers = { 'Content-Type': 'application/json' };
    try {
      const { auth } = await import('../config/firebase');
      const token = await auth?.currentUser?.getIdToken();
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch (err) { /* guest */ }
    const res = await fetch('/.netlify/functions/feedback', { method: 'POST', headers, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(`feedback ${res.status}`);
  })();
  const mail = body && (async () => {
    const { default: emailService } = await import('./emailService');
    const result = await emailService.sendFeedback({ feedbackType: type || payload.type, title: subject, message: body }, user || (await import('../config/firebase')).auth?.currentUser);
    // demo means EmailJS isn't configured or failed: nothing reached us.
    if (result?.demo) throw new Error('email not sent');
  })();
  const results = await Promise.allSettled(mail ? [save, mail] : [save]);
  results.filter((r) => r.status === 'rejected').forEach((r) => errorLogger.warn('feedback channel failed', { error: r.reason?.message }));
  return results.some((r) => r.status === 'fulfilled');
}
