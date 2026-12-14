/**
 * Send a Firebase account email (verify, reset, change email) whose page ends
 * with a "Continue" button back to `path` on this site.
 *
 * Firebase refuses to send at all when this host isn't on the project's
 * authorized-domains list (a Netlify preview, say), so that one error falls
 * back to the plain email instead of failing the send.
 */
export async function sendWithReturnLink(send, path = '/') {
  try {
    return await send({ url: `${window.location.origin}${path}` });
  } catch (e) {
    if (e?.code === 'auth/unauthorized-continue-uri' || e?.code === 'auth/invalid-continue-uri') return send(undefined);
    throw e;
  }
}
