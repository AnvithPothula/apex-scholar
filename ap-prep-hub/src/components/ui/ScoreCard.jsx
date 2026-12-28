import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Share2, Download, X } from 'lucide-react';
import {
  CARD_W, CARD_H, scoreCardLines, shareCaption, scoreCardFilename,
} from '../../utils/scoreCard';
import { bandEdges } from '../../utils/apScore';

/**
 * Draws the shareable card.
 *
 * Canvas rather than an HTML screenshot library: no dependency, and the image
 * is identical on every device, which matters when the thing being shared is a
 * number a student is claiming about themselves.
 */
function draw(ctx, lines, { model, composite }) {
  const C = {
    bg: '#0a0a0a', card: '#171717', border: '#2e2e2e',
    text: '#ededef', secondary: '#a0a0a8', muted: '#7d7d86', teal: '#2dd4bf',
  };

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Inset panel
  const pad = 60;
  ctx.fillStyle = C.card;
  ctx.strokeStyle = C.border;
  ctx.lineWidth = 2;
  const r = 40;
  const x = pad, y = pad, w = CARD_W - pad * 2, h = CARD_H - pad * 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const cx = CARD_W / 2;
  ctx.textAlign = 'center';

  const display = "'Plus Jakarta Sans', system-ui, sans-serif";
  const body = "'Source Sans 3', system-ui, sans-serif";
  ctx.fillStyle = C.text;
  ctx.font = `700 56px ${display}`;
  wrap(ctx, lines.subject, cx, 190, w - 120, 66);

  ctx.font = `800 300px ${display}`;
  ctx.fillText(String(lines.score), cx, 570);

  ctx.fillStyle = C.secondary;
  ctx.font = `500 40px ${body}`;
  ctx.fillText(lines.verdict, cx, 640);

  // The same scale as the calculator: five bands at the cut points, filled to the composite.
  const edges = bandEdges(model);
  const left = pad + 70, width = w - 140, top = 730, height = 44;
  const at = (v) => left + (v / model.compositeMax) * width;
  for (let i = 0; i < 5; i += 1) {
    const from = at(edges[i]) + (i ? 3 : 0), to = at(edges[i + 1]) - (i < 4 ? 3 : 0);
    ctx.fillStyle = C.border;
    ctx.fillRect(from, top, to - from, height);
    ctx.fillStyle = C.teal;
    ctx.fillRect(from, top, Math.max(0, Math.min(to, at(composite)) - from), height);
    ctx.fillStyle = i + 1 === lines.score ? C.text : C.muted;
    ctx.font = `700 32px ${display}`;
    ctx.fillText(String(i + 1), (from + to) / 2, top - 16);
  }
  ctx.fillStyle = C.text;
  ctx.fillRect(at(composite) - 4, top - 9, 8, height + 18);

  ctx.fillStyle = C.secondary;
  ctx.font = `500 36px ${body}`;
  ctx.fillText(lines.next ? `${lines.composite}, ${lines.next}` : lines.composite, cx, 840);

  // The disclaimer sits INSIDE the frame, above the wordmark, so a crop that
  // removes it also removes the score.
  ctx.fillStyle = C.muted;
  ctx.font = `400 28px ${body}`;
  wrap(ctx, lines.disclaimer, cx, 910, w - 140, 36);

  ctx.fillStyle = C.secondary;
  ctx.font = `600 32px ${display}`;
  ctx.fillText('apex-scholar.com', cx, 990);
}

/** Long subject names ("AP English Language and Composition") must not clip. */
function wrap(ctx, text, cx, top, maxWidth, lineHeight) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, cx, top + i * lineHeight));
}

export default function ScoreCard({ subject, result, onClose }) {
  const canvasRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const lines = scoreCardLines({ subject, result });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !lines) return;
    draw(canvas.getContext('2d'), lines, result);
  }, [lines, result]);

  const toBlob = useCallback(
    () => new Promise((resolve) => canvasRef.current.toBlob(resolve, 'image/png')),
    []
  );

  const download = useCallback(async () => {
    const blob = await toBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = scoreCardFilename(subject);
    a.click();
    // Revoking immediately can cancel the download in Safari.
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }, [subject, toBlob]);

  const share = useCallback(async () => {
    setBusy(true);
    setNote('');
    try {
      const blob = await toBlob();
      const file = new File([blob], scoreCardFilename(subject), { type: 'image/png' });
      // canShare({files}) is the only reliable test — navigator.share exists on
      // desktop Chrome but rejects files, which would look like a crash.
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: shareCaption(lines) });
      } else {
        await download();
        setNote('Saved the image. Your browser can’t share files directly.');
      }
    } catch (err) {
      // AbortError just means the student closed the share sheet.
      if (err && err.name !== 'AbortError') setNote('Could not share. Try downloading instead.');
    } finally {
      setBusy(false);
    }
  }, [subject, lines, toBlob, download]);

  if (!lines) return null;

  return (
    <div className="rounded-md border border-border bg-base-850 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-body font-medium text-content-primary">Share your estimate</h3>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close share card"
            className="text-content-muted hover:text-content-primary">
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      <canvas
        ref={canvasRef}
        width={CARD_W}
        height={CARD_H}
        aria-label={`Score card: ${lines.subject}, estimated ${lines.score} out of 5`}
        className="w-full max-w-[320px] mx-auto block rounded-md border border-border-subtle"
      />

      <div className="flex gap-2 mt-3 justify-center">
        <button type="button" onClick={share} disabled={busy}
          className="inline-flex items-center gap-1.5 text-body-sm rounded-md border border-border px-3 py-1.5 text-content-primary hover:bg-base-800 disabled:opacity-50">
          <Share2 className="w-3.5 h-3.5" strokeWidth={1.5} /> Share
        </button>
        <button type="button" onClick={download}
          className="inline-flex items-center gap-1.5 text-body-sm rounded-md border border-border px-3 py-1.5 text-content-primary hover:bg-base-800">
          <Download className="w-3.5 h-3.5" strokeWidth={1.5} /> Download
        </button>
      </div>
      {note && <p className="text-caption text-content-muted text-center mt-2">{note}</p>}
    </div>
  );
}
