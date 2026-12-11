/**
 * Reading a streamed tutor answer (server-sent events from the AI router's
 * streamGenerateContent pass-through) and stopping one.
 */

/** The error a stopped request rejects with. */
export function stoppedError() {
  const e = new Error('Stopped');
  e.name = 'AbortError';
  e.stopped = true;
  return e;
}

/** One signal that aborts when any of the given ones does. */
export function anySignal(signals) {
  const list = signals.filter(Boolean);
  if (list.length <= 1) return list[0];
  if (typeof AbortSignal.any === 'function') return AbortSignal.any(list);
  const c = new AbortController();
  for (const s of list) {
    if (s.aborted) { c.abort(s.reason); break; }
    s.addEventListener('abort', () => c.abort(s.reason), { once: true });
  }
  return c.signal;
}

/**
 * Read an SSE body to the end, calling live.onDelta(textSoFar) as text
 * arrives. Resolves with the same shape generateContent returns. If
 * live.signal stops it part way, resolves with what arrived (finishReason
 * "STOPPED"), or rejects with stoppedError() when nothing had arrived.
 */
export async function readAnswerStream(body, live = {}) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let text = '';
  let finishReason;
  const take = (line) => {
    if (!line.startsWith('data:')) return;
    try {
      const c = JSON.parse(line.slice(5))?.candidates?.[0];
      for (const p of c?.content?.parts || []) if (p && !p.thought && p.text) text += p.text;
      if (c?.finishReason) finishReason = c.finishReason;
    } catch { /* not JSON; ignore */ }
  };
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      const before = text;
      lines.forEach((l) => take(l.trim()));
      if (text !== before) live.onDelta?.(text);
    }
    take(buffer.trim());
  } catch (e) {
    if (!live.signal?.aborted) throw e;
    if (!text) throw stoppedError();
    finishReason = 'STOPPED';
  }
  return { candidates: [{ content: { role: 'model', parts: [{ text }] }, ...(finishReason ? { finishReason } : {}) }] };
}

/**
 * Why a streamed answer ended early, or '' if it finished. Gemini can stop a
 * stream part way (RECITATION, SAFETY, OTHER) and a dropped connection ends it
 * with no finishReason at all; either way the student was left with the first
 * few words ("To write") as if that were the whole answer.
 */
export function cutOffReason(data) {
  const why = data?.candidates?.[0]?.finishReason;
  return ['STOP', 'MAX_TOKENS', 'STOPPED'].includes(why) ? '' : (why || 'ENDED');
}
