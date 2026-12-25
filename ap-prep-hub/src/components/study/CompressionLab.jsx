import React, { useState } from 'react';
import { SimTitle } from './plot';

/** Two 32-pixel rows of gray shades (0 black … 255 white): one with long runs, one with none. */
export const IMAGES = {
  landscape: {
    label: 'Sky and ground',
    pixels: [
      ...Array(10).fill(235), 228, 214, 200, 186, 172, 158, ...Array(8).fill(96), ...Array(8).fill(60),
    ],
  },
  static: {
    label: 'Static (noise)',
    pixels: Array.from({ length: 32 }, (_, i) => (i * 97 + 41) % 256),
  },
};

/** Run-length encoding: [[count, value], …]. Exported for tests. */
export function rle(values) {
  const runs = [];
  values.forEach((v) => {
    const last = runs[runs.length - 1];
    if (last && last[1] === v) last[0] += 1;
    else runs.push([1, v]);
  });
  return runs;
}

/** Rounds a shade to the nearest of `levels` evenly spaced shades from 0 to 255. Exported for tests. */
export const roundShade = (v, levels) => Math.round(Math.round((v / 255) * (levels - 1)) * (255 / (levels - 1)));

export const SHADES = [256, 16, 8, 4, 2];

/**
 * Compresses a row: optionally rounds every shade to fewer levels (lossy),
 * then run-length encodes it (lossless). Each pixel takes 8 bits; each run
 * takes 16 (an 8-bit count and an 8-bit shade). Exported for tests.
 */
export function compress(pixels, levels) {
  const rounded = levels >= 256 ? pixels : pixels.map((v) => roundShade(v, levels));
  const runs = rle(rounded);
  const decoded = runs.flatMap(([c, v]) => Array(c).fill(v));
  return {
    runs,
    decoded,
    originalBits: pixels.length * 8,
    compressedBits: runs.length * 16,
    changed: decoded.filter((v, i) => v !== pixels[i]).length,
  };
}

const Strip = ({ px, label }) => (
  <div>
    <p className="text-xs text-content-muted mb-1">{label}</p>
    <div className="flex h-8 rounded overflow-hidden border border-border-strong" role="img" aria-label={label}>
      {px.map((v, i) => <span key={i} className="flex-1" style={{ background: `rgb(${v},${v},${v})` }} />)}
    </div>
  </div>
);

const btn = 'px-3 py-1.5 rounded border text-body-sm';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';

/**
 * Lossless vs. lossy compression (CSP topic 2.2): run-length encoding shrinks
 * a row with long runs, can grow a row with none, and rounding shades first
 * (lossy) makes runs longer at the cost of an exact copy.
 */
export default function CompressionLab() {
  const [img, setImg] = useState('landscape');
  const [levels, setLevels] = useState(256);
  const { pixels } = IMAGES[img];
  const c = compress(pixels, levels);
  const pct = Math.round((c.compressedBits / c.originalBits) * 100);

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>Compression</SimTitle>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Image">
        {Object.entries(IMAGES).map(([k, v]) => (
          <button key={k} type="button" role="radio" aria-checked={img === k} onClick={() => setImg(k)}
            className={`${btn} ${img === k ? on : off}`}>{v.label}</button>
        ))}
      </div>
      <label className="block text-body-sm text-content-primary mb-3">Shades kept
        <select value={levels} onChange={(e) => setLevels(Number(e.target.value))} aria-label="Shades kept"
          className="ml-2 bg-base-800 border border-border-strong rounded px-2 py-1 text-content-primary">
          {SHADES.map((l) => <option key={l} value={l}>{l === 256 ? 'All 256 (lossless)' : `${l} (lossy)`}</option>)}
        </select>
      </label>

      <div className="space-y-2">
        <Strip px={pixels} label="Original (32 pixels)" />
        <Strip px={c.decoded} label="After compressing and decompressing" />
      </div>

      <p className="mt-3 text-xs text-content-muted">Run-length code (count × shade):</p>
      <p className="font-mono text-body-sm text-content-secondary break-words">
        {c.runs.map(([n, v]) => `${n}×${v}`).join('  ')}
      </p>

      <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-body-sm" aria-live="polite">
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Original</dt><dd className="font-semibold tabular-nums text-content-primary">{c.originalBits} bits</dd></div>
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Compressed</dt>
          <dd className={`font-semibold tabular-nums ${c.compressedBits > c.originalBits ? 'text-error-400' : 'text-content-primary'}`}>{c.compressedBits} bits ({pct}%)</dd></div>
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Exact copy?</dt>
          <dd className={c.changed ? 'text-warning-400' : 'text-success-400'}>{c.changed ? `No: ${c.changed} pixels changed` : 'Yes'}</dd></div>
      </dl>
      <p className="mt-2 text-body-sm text-content-secondary" aria-live="polite">
        {c.runs.length} runs × 16 bits each (an 8-bit count and an 8-bit shade).
        {c.compressedBits > c.originalBits && ' With too few repeats to exploit, the "compressed" version is bigger than the original.'}
      </p>
    </div>
  );
}
