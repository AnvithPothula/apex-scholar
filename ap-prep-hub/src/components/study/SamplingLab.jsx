import React, { useState } from 'react';

/** The "analog" signal: a smooth wave over one second, between about −1.35 and 1.35. */
export const wave = (t) => Math.sin(2 * Math.PI * t) + 0.35 * Math.sin(6 * Math.PI * t + 0.6);

const LO = -1.4;
const HI = 1.4;

/**
 * Samples the wave n times at regular intervals and stores each sample with
 * `bits` bits (2^bits evenly spaced levels). Returns the samples, the bits it
 * takes to store them, and the average gap between the stepped digital
 * version and the wave, as a percent of the wave's height. Exported for tests.
 */
export function sampleWave(n, bits) {
  const levels = 2 ** bits;
  const step = (HI - LO) / (levels - 1);
  const pts = Array.from({ length: n }, (_, i) => {
    const t = i / n;
    const v = wave(t);
    return { t, v, q: LO + Math.round((v - LO) / step) * step };
  });
  const GRID = 400;
  let gap = 0;
  for (let g = 0; g < GRID; g += 1) {
    const t = g / GRID;
    gap += Math.abs(wave(t) - pts[Math.floor(t * n)].q);
  }
  return { pts, levels, totalBits: n * bits, errorPct: Math.round((gap / GRID / (HI - LO)) * 100) };
}

const W = 320;
const H = 170;
const X = (t) => 12 + t * (W - 24);
const Y = (v) => H / 2 - (v / 1.5) * (H / 2 - 10);

/**
 * Analog to digital by sampling (CSP topic 2.1, DAT-1.A.8–10): more samples
 * and more bits per sample bring the stepped digital version closer to the
 * smooth wave, at the cost of more bits to store.
 */
export default function SamplingLab() {
  const [n, setN] = useState(8);
  const [bits, setBits] = useState(3);
  const s = sampleWave(n, bits);
  const analog = Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 120).toFixed(1)},${Y(wave(i / 120)).toFixed(1)}`).join(' ');
  const steps = s.pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.q).toFixed(1)} H${X((i + 1) / n).toFixed(1)}`).join(' ');
  const levelLines = s.levels <= 16
    ? Array.from({ length: s.levels }, (_, k) => LO + (k * (HI - LO)) / (s.levels - 1))
    : [];
  const slider = (label, value, set, min, max) => (
    <label className="block text-body-sm text-content-primary">{label} = <strong className="font-mono">{value}</strong>
      <input type="range" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value))}
        className="w-full accent-primary-500" aria-label={label} />
    </label>
  );

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Sampling analog data</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img"
        aria-label={`A smooth wave and its digital version from ${n} samples at ${bits} bits each`}>
        {levelLines.map((v) => <line key={v} x1={12} x2={W - 12} y1={Y(v)} y2={Y(v)} className="stroke-border-subtle" strokeWidth="0.75" />)}
        <path d={analog} fill="none" className="stroke-content-muted" strokeWidth="2" />
        <path d={steps} fill="none" className="stroke-primary-400" strokeWidth="2" />
        {s.pts.map((p) => <circle key={p.t} cx={X(p.t)} cy={Y(p.q)} r="2.8" className="fill-warning-400" />)}
      </svg>
      <p className="mt-1 text-xs text-content-muted text-center">
        <span className="text-content-secondary">gray</span>: analog wave · <span className="text-primary-400">teal</span>: digital version · <span className="text-warning-400">dots</span>: samples
      </p>
      <div className="mt-3 space-y-2">
        {slider('Samples', n, setN, 2, 40)}
        {slider('Bits per sample', bits, setBits, 1, 6)}
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-body-sm" aria-live="polite">
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Levels per sample</dt><dd className="font-mono text-content-primary">2<sup>{bits}</sup> = {s.levels}</dd></div>
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Bits to store</dt><dd className="font-mono text-content-primary">{n} × {bits} = {s.totalBits}</dd></div>
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Average error</dt><dd className="font-mono text-content-primary">{s.errorPct}%</dd></div>
      </dl>
    </div>
  );
}
