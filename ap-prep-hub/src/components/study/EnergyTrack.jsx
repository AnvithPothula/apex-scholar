import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/UIComponents';

/**
 * Track, in metres along the path s: a 30° frictionless ramp (top 2.5 m above the
 * floor, 5 m long), a flat floor with a 2 m rough patch, then a spring bumper whose
 * free end is at s = 11 m (natural length 1.5 m). g = 10 m/s² as on the AP Physics 1 exam.
 */
export const TRACK = { H: 2.5, RAMP: 5, ROUGH: [7, 9], SPRING: 11, WALL: 12.5, G: 10 };
const SIN = 0.5; // sin 30°

export const heightAt = (s) => (s < TRACK.RAMP ? SIN * (TRACK.RAMP - s) : 0);
export const compressionAt = (s) => Math.max(0, s - TRACK.SPRING);

/** Cart released from rest at height h. Exported for tests. */
export const startState = (p) => ({ s: TRACK.RAMP - p.h / SIN, v: 0, eth: 0, t: 0, rough: 0, maxX: 0, stopped: false });

/** Energies with U_g = 0 at the floor. K comes from the energy budget, so the total never drifts. */
export function energies(st, p) {
  const Ug = p.m * TRACK.G * heightAt(st.s);
  const x = compressionAt(st.s);
  const Us = 0.5 * p.k * x * x;
  const E = p.m * TRACK.G * p.h;
  return { K: Math.max(0, E - Ug - Us - st.eth), Ug, Us, Eth: st.eth, E };
}

const overlap = (a, b, [lo, hi]) => Math.max(0, Math.min(Math.max(a, b), hi) - Math.max(Math.min(a, b), lo));

/**
 * Advance the cart by dt seconds (symplectic Euler in 1 ms substeps). Friction on the
 * rough patch removes μmg per metre of path into thermal energy (3.2.A.4.iii).
 */
export function stepTrack(st, p, dt) {
  let { s, v, eth, t, rough, maxX, stopped } = st;
  if (stopped) return st;
  const n = Math.max(1, Math.ceil(dt / 0.001));
  const h = dt / n;
  const f = p.mu * p.m * TRACK.G;
  for (let i = 0; i < n; i += 1) {
    const inRough = s >= TRACK.ROUGH[0] && s <= TRACK.ROUGH[1];
    let a = 0;
    if (s < TRACK.RAMP) a += TRACK.G * SIN;
    a -= (p.k * compressionAt(s)) / p.m;
    if (inRough && f > 0) a -= Math.sign(v || 1) * p.mu * TRACK.G;
    const vNew = v + a * h;
    // Kinetic friction can slow the cart to rest on the patch but never push it backward.
    if (inRough && f > 0 && v !== 0 && Math.sign(vNew) !== Math.sign(v)) {
      const d = (v * v) / (2 * p.mu * TRACK.G);
      const sNew = s + Math.sign(v) * d;
      eth += f * overlap(s, sNew, TRACK.ROUGH); rough += overlap(s, sNew, TRACK.ROUGH);
      s = sNew; v = 0; stopped = true; t += h;
      break;
    }
    const sNew = s + vNew * h;
    const dTh = f * overlap(s, sNew, TRACK.ROUGH);
    rough += overlap(s, sNew, TRACK.ROUGH);
    eth += dTh;
    s = sNew;
    // Speed from the energy budget (no drift); direction from the integrator.
    const { K } = energies({ s, eth }, p);
    v = Math.sign(vNew) * Math.sqrt((2 * K) / p.m);
    maxX = Math.max(maxX, compressionAt(s));
    t += h;
    if (f > 0 && K < 1e-6 && s >= TRACK.ROUGH[0] && s <= TRACK.ROUGH[1]) { v = 0; stopped = true; break; }
  }
  if (stopped) eth = p.m * TRACK.G * p.h - p.m * TRACK.G * heightAt(s) - 0.5 * p.k * compressionAt(s) ** 2;
  return { s, v, eth, t, rough, maxX, stopped };
}

/** Run until the cart stops (or tMax). Exported for tests. */
export function runToRest(p, tMax = 120) {
  let st = startState(p);
  while (!st.stopped && st.t < tMax) st = stepTrack(st, p, 0.02);
  return st;
}

export const PRESETS = {
  frictionless: { m: 1, h: 2, mu: 0, k: 200 },
  friction: { m: 1, h: 2, mu: 0.3, k: 200 },
};

// Drawing: 24 px per metre.
const PX = 24; const X0 = 6; const FLOOR = 82;
const pos = (s) => (s < TRACK.RAMP
  ? { x: X0 + s * (Math.sqrt(3) / 2) * PX, y: FLOOR - heightAt(s) * PX }
  : { x: X0 + (TRACK.RAMP * (Math.sqrt(3) / 2) + (s - TRACK.RAMP)) * PX, y: FLOOR });
const f1 = (n) => (Math.abs(n) < 0.05 ? '0.0' : n.toFixed(1).replace('-', '−'));
const f2 = (n) => (Math.abs(n) < 0.005 ? '0.00' : n.toFixed(2).replace('-', '−'));

function springPath(x1, x2, y) {
  const coils = 8; const w = (x2 - x1) / (coils * 2);
  let d = `M ${x1} ${y}`;
  for (let i = 1; i <= coils * 2; i += 1) d += ` L ${x1 + i * w} ${y + (i === coils * 2 ? 0 : i % 2 ? -4 : 4)}`;
  return d;
}

/**
 * Release a cart down a ramp, across a rough patch and into a spring, and watch energy
 * move between kinetic, gravitational, elastic and thermal. Switch the system between
 * cart + Earth + spring + track (total constant) and the cart alone (the same story told
 * as work done by outside forces, W_net = ΔK), and move the zero of U_g.
 */
export default function EnergyTrack({ preset = 'friction' }) {
  const [p, setP] = useState(PRESETS[preset] || PRESETS.friction);
  const [st, setSt] = useState(() => startState(PRESETS[preset] || PRESETS.friction));
  const [running, setRunning] = useState(false);
  const [system, setSystem] = useState('all');
  const [zeroTop, setZeroTop] = useState(false);
  const raf = useRef(null);
  const live = useRef(st);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const stop = () => { cancelAnimationFrame(raf.current); setRunning(false); };
  const reset = (np = p) => { stop(); const s0 = startState(np); live.current = s0; setSt(s0); };
  const edit = (key, value) => { const np = { ...p, [key]: value }; setP(np); reset(np); };
  const go = () => {
    if (live.current.stopped || live.current.t > 60) reset();
    setRunning(true);
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      live.current = stepTrack(live.current, p, dt);
      setSt(live.current);
      if (live.current.stopped || live.current.t > 60) { setRunning(false); return; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const e = energies(st, p);
  const shift = zeroTop ? p.m * TRACK.G * TRACK.H : 0; // U_g measured from the ramp top instead
  const Ug = e.Ug - shift;
  const speed = Math.abs(st.v);
  const cart = pos(st.s);
  const onRamp = st.s < TRACK.RAMP;
  const xSpring = Math.max(pos(TRACK.SPRING).x, cart.x + 6);
  const bars = system === 'all'
    ? [['Kinetic', e.K, 'fill-info-400'], ['Gravity U', Ug, 'fill-success-400'], ['Spring U', e.Us, 'fill-accent-400'], ['Thermal', e.Eth, 'fill-error-400'], ['Total', e.E - shift, 'fill-content-secondary']]
    : [['Kinetic', e.K, 'fill-info-400'], ['W grav', e.E - e.Ug, 'fill-success-400'], ['W spring', -e.Us, 'fill-accent-400'], ['W friction', -e.Eth, 'fill-error-400'], ['W net', e.K, 'fill-content-secondary']];
  const scale = Math.max(p.m * TRACK.G * TRACK.H, 1); // fixed per mass, so heights compare across runs
  const signed = zeroTop || system === 'cart'; // some bars can go negative
  const BH = signed ? 58 : 110; // px for `scale` joules
  const mid = signed ? 80 : 134;

  let note;
  if (st.stopped) {
    note = `The cart stopped on the rough patch. All ${f1(e.E)} J of mgh became thermal energy after ${f2(st.rough)} m of rough track: μmg·d = ${f1(p.mu * p.m * TRACK.G)} N × ${f2(st.rough)} m.`;
  } else if (st.t === 0) {
    note = `At rest at h = ${f1(p.h)} m: the system starts with mgh = ${p.m} × 10 × ${f1(p.h)} = ${f1(e.E)} J, all gravitational.`;
  } else if (compressionAt(st.s) > 0) {
    note = st.v > 0 ? 'Compressing the spring: kinetic → spring energy. The spring force points opposite the motion, so it does negative work on the cart.' : 'The spring pushes the cart back out: spring energy → kinetic.';
  } else if (st.s >= TRACK.ROUGH[0] && st.s <= TRACK.ROUGH[1] && p.mu > 0) {
    note = `Crossing the rough patch: friction turns kinetic energy into thermal energy, μmg = ${f1(p.mu * p.m * TRACK.G)} J for every metre.`;
  } else if (onRamp) {
    note = st.v > 0 ? 'Going down the ramp: gravitational → kinetic.' : `Going up the ramp: kinetic → gravitational. It can climb only to where mgy equals the energy left: ${f2((e.E - e.Eth) / (p.m * TRACK.G))} m.`;
  } else {
    note = 'On smooth, level track nothing changes: no force does work along the motion, so K and speed stay constant.';
  }

  const slider = (key, label, min, max, step, unit, fmt = f1) => (
    <label className="block">
      <span className="text-body-sm text-content-primary">{label}: <strong>{fmt(p[key])} {unit}</strong></span>
      <input type="range" min={min} max={max} step={step} value={p[key]} onChange={(ev) => edit(key, Number(ev.target.value))}
        className="w-full mt-1 accent-primary-500" aria-valuetext={`${p[key]} ${unit}`} />
    </label>
  );

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · energy on a track</p>

      <svg viewBox="0 0 300 98" className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`Cart at height ${f2(heightAt(st.s))} m moving at ${f2(speed)} m/s; spring compressed ${f2(compressionAt(st.s))} m`}>
        <line x1={pos(0).x} y1={pos(0).y} x2={pos(TRACK.RAMP).x} y2={FLOOR} className="stroke-border-strong" strokeWidth="2" />
        <line x1={pos(TRACK.RAMP).x} y1={FLOOR} x2={pos(TRACK.WALL).x} y2={FLOOR} className="stroke-border-strong" strokeWidth="2" />
        <rect x={pos(TRACK.ROUGH[0]).x} y={FLOOR - 1} width={(TRACK.ROUGH[1] - TRACK.ROUGH[0]) * PX} height="5"
          className="fill-warning-400" style={{ opacity: p.mu > 0 ? 0.7 : 0.15 }} />
        <text x={pos(8).x} y={FLOOR + 13} fontSize="9" textAnchor="middle" className="fill-content-muted">{p.mu > 0 ? `rough, μ = ${p.mu}` : 'smooth'}</text>
        <rect x={pos(TRACK.WALL).x} y={FLOOR - 16} width="4" height="16" className="fill-content-muted" />
        <path d={springPath(xSpring, pos(TRACK.WALL).x, FLOOR - 5)} fill="none" strokeWidth="1.5" className="stroke-accent-400" />
        {/* Release height marker */}
        <line x1={pos(startState(p).s).x - 4} x2={pos(startState(p).s).x + 30} y1={pos(startState(p).s).y - 5} y2={pos(startState(p).s).y - 5}
          strokeDasharray="2 2" className="stroke-content-muted" strokeWidth="0.8" />
        <text x={pos(startState(p).s).x + 32} y={pos(startState(p).s).y - 3} fontSize="9" className="fill-content-muted">h = {f1(p.h)} m</text>
        {zeroTop && (
          <g>
            <line x1="0" x2="300" y1={FLOOR - TRACK.H * PX} y2={FLOOR - TRACK.H * PX} strokeDasharray="4 3" className="stroke-success-400" strokeWidth="0.8" />
            <text x="296" y={FLOOR - TRACK.H * PX - 3} textAnchor="end" className="fill-success-400" fontSize="9">U = 0 here</text>
          </g>
        )}
        <g transform={`translate(${cart.x} ${cart.y}) rotate(${onRamp ? 30 : 0})`}>
          <rect x="-6" y="-9" width="12" height="8" rx="1.5" className="fill-primary-500" />
          <circle cx="-3.5" cy="-1" r="1.6" className="fill-content-primary" />
          <circle cx="3.5" cy="-1" r="1.6" className="fill-content-primary" />
        </g>
      </svg>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <Button size="sm" onClick={running ? stop : go}>{running ? 'Pause' : st.stopped || st.t > 60 ? 'Release again' : st.t > 0 ? 'Resume' : 'Release'}</Button>
        <Button size="sm" variant="ghost" onClick={() => reset()}>Reset</Button>
        <span className="text-caption text-content-muted ml-auto tabular-nums">t = {f1(st.t)} s</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3 text-center">
        {[['Speed', `${f2(speed)} m/s`], ['Height', `${f2(heightAt(st.s))} m`], ['Spring squeeze', `${f2(compressionAt(st.s))} m`]].map(([label, value]) => (
          <div key={label} className="p-2 rounded-md bg-base-800">
            <div className="text-body font-semibold text-content-primary tabular-nums">{value}</div>
            <div className="text-caption text-content-muted">{label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Which system">
        {[['all', 'System: cart + Earth + spring + track'], ['cart', 'System: cart only']].map(([k, label]) => (
          <button key={k} type="button" aria-pressed={system === k} onClick={() => setSystem(k)}
            className={`px-3 py-1.5 rounded-md border text-body-sm ${system === k ? 'border-primary-500 bg-primary-500/15 text-content-primary' : 'border-border-strong text-content-secondary hover:text-content-primary'}`}>
            {label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 300 ${signed ? 172 : 156}`} className="w-full max-w-lg mx-auto block mt-2" role="img"
        aria-label={bars.map(([l, v]) => `${l} ${f1(v)} joules`).join(', ')}>
        <line x1="8" x2="292" y1={mid} y2={mid} className="stroke-border-strong" />
        {bars.map(([label, v, cls], i) => {
          const hgt = (v / scale) * BH;
          const x = 18 + i * 56;
          return (
            <g key={label}>
              <rect x={x} width="40" y={hgt >= 0 ? mid - hgt : mid} height={Math.abs(hgt)} className={cls} rx="1.5"
                style={{ opacity: i === 4 ? 0.6 : 0.9 }} />
              <text x={x + 20} y={hgt >= 0 ? mid - hgt - 4 : mid - hgt + 10} fontSize="9" textAnchor="middle" className="fill-content-primary tabular-nums">{f1(v)} J</text>
              <text x={x + 20} y={signed ? 166 : mid + 16} fontSize="9" textAnchor="middle" className="fill-content-secondary">{label}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-caption text-content-muted text-center">
        {system === 'all'
          ? 'Inside this system, friction turns mechanical energy into thermal energy, so the total stays constant.'
          : 'Earth, the spring and the track are now outside the system: they do work on the cart, and K equals the net work (work–energy theorem).'}
      </p>

      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">{note}</p>

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-3">
        {slider('h', 'Release height h', 0.5, 2.5, 0.1, 'm')}
        {slider('m', 'Mass m', 0.5, 2, 0.5, 'kg')}
        {slider('mu', 'Friction on the patch μ', 0, 0.5, 0.05, '', (n) => n.toFixed(2))}
        {slider('k', 'Spring constant k', 100, 800, 50, 'N/m', (n) => String(n))}
      </div>
      <label className="flex items-center gap-2 mt-3 text-body-sm text-content-secondary">
        <input type="checkbox" checked={zeroTop} onChange={(ev) => setZeroTop(ev.target.checked)} className="accent-primary-500" />
        Measure gravitational energy from the top of the ramp (U = 0 there) instead of the floor
      </label>
      <p className="text-caption text-content-muted mt-2">
        Ramp: 30°, smooth, top 2.5 m up. Rough patch: 2 m long. Spring: 1.5 m long. Max squeeze so far: {f2(st.maxX)} m. g = 10 m/s².
      </p>
    </div>
  );
}
