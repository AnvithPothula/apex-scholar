import React, { useEffect, useId, useRef, useState } from 'react';
import { Button } from '../ui/UIComponents';
import { SimTitle } from './plot';

const T_END = 8; const SEG = 2; // four 2 s segments
const A_STEPS = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];

/**
 * Position, velocity and acceleration at time t for motion starting at x = 0
 * with velocity v0 and a constant acceleration a[i] during each 2 s segment.
 * Exported for tests.
 */
export function motionAt(t, { v0, a }) {
  let x = 0; let v = v0;
  for (let i = 0; i < a.length; i += 1) {
    const dt = Math.min(Math.max(t - i * SEG, 0), SEG);
    x += v * dt + 0.5 * a[i] * dt * dt;
    v += a[i] * dt;
  }
  return { x, v, a: a[Math.min(a.length - 1, Math.floor(t / SEG))] };
}

/** Signed area under v(t) from 0 to t, by the trapezoid rule. Exported for tests (it must equal x(t)). */
export function areaUnderV(t, motion, n = 400) {
  let s = 0;
  for (let i = 0; i < n; i += 1) {
    const t1 = (t * i) / n; const t2 = (t * (i + 1)) / n;
    s += ((motionAt(t1, motion).v + motionAt(t2, motion).v) / 2) * (t2 - t1);
  }
  return s;
}

/** Axis range covering [lo, hi] and 0, with 1/2/5 × 10ⁿ ticks. Exported for tests. */
export function niceRange(lo, hi) {
  const l = Math.min(lo, 0); const h = Math.max(hi, 0);
  const span = Math.max(h - l, 1);
  const raw = span / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  const min = Math.floor(l / step) * step; const max = Math.ceil(h / step) * step;
  const ticks = [];
  for (let v = min; v <= max + step / 2; v += step) ticks.push(Math.round(v / step) * step);
  return { min, max: max === min ? min + step : max, ticks };
}

export const PRESETS = {
  turnaround: { label: 'Turnaround', v0: 4, a: [-1, -1, -1, -1] },
  constant: { label: 'Constant velocity', v0: 2, a: [0, 0, 0, 0] },
  'speed-up-slow-down': { label: 'Speed up, then brake', v0: 0, a: [2, 0, -1, -1] },
  'negative-direction': { label: 'Moving in −x', v0: -1, a: [-1, 0, 1, 0.5] },
};

const W = 300; const GH = 88; const L = 34; const R = 8; const T = 8; const B = 20;
const tx = (t) => L + (t / T_END) * (W - L - R);
const f1 = (n) => (Math.abs(n) < 0.05 ? '0.0' : n.toFixed(1).replace('-', '−'));
const signed = (n, unit) => `${n > 0.05 ? '+' : ''}${f1(n)} ${unit}`;
const SAMPLES = Array.from({ length: 161 }, (_, i) => (T_END * i) / 160);

function Graph({ title, unit, color, values, target, cursor, shadeTo, tangent, steps }) {
  const all = values.concat(target || []);
  const r = niceRange(Math.min(...all), Math.max(...all));
  const sy = (y) => T + ((r.max - y) / (r.max - r.min)) * (GH - T - B);
  const pts = (ys) => ys.map((y, i) => `${tx(SAMPLES[i]).toFixed(1)},${sy(y).toFixed(1)}`).join(' ');
  // Acceleration jumps at segment boundaries: draw it as horizontal steps.
  const stepPts = (ys) => [0, 1, 2, 3].map((i) => {
    const y = ys[Math.round((i * SEG * 160) / T_END)];
    return `${tx(i * SEG)},${sy(y)} ${tx((i + 1) * SEG)},${sy(y)}`;
  }).join(' ');
  const id = `mg${useId().replace(/:/g, '')}`;
  let shade = null;
  if (shadeTo != null && shadeTo > 0) {
    const n = Math.round((shadeTo / T_END) * 160);
    const top = values.slice(0, n + 1).map((y, i) => `${tx(SAMPLES[i]).toFixed(1)},${sy(y).toFixed(1)}`).join(' ');
    shade = `${tx(0)},${sy(0)} ${top} ${tx(SAMPLES[n])},${sy(0)}`;
  }
  return (
    <div>
    <p className="text-caption text-content-muted"><span className={color.label}>{title}</span> ({unit})</p>
    <svg viewBox={`0 0 ${W} ${GH}`} className="w-full block" role="img" aria-label={`${title} graph`}>
      <defs>
        <clipPath id={`${id}-plot`}><rect x={L} y={T} width={W - L - R} height={GH - T - B} /></clipPath>
        <clipPath id={`${id}-up`}><rect x="0" y="0" width={W} height={sy(0)} /></clipPath>
        <clipPath id={`${id}-down`}><rect x="0" y={sy(0)} width={W} height={GH} /></clipPath>
      </defs>
      {r.ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={sy(v)} y2={sy(v)} className={v === 0 ? 'stroke-border-strong' : 'stroke-border-subtle'} strokeWidth={v === 0 ? 1 : 0.5} />
          <text x={L - 3} y={sy(v) + 3} fontSize="11" textAnchor="end" className="fill-content-muted">{String(v).replace('-', '−')}</text>
        </g>
      ))}
      {[0, 2, 4, 6, 8].map((t) => (
        <g key={t}>
          <line x1={tx(t)} x2={tx(t)} y1={T} y2={GH - B} className="stroke-border-subtle" strokeWidth="0.5" strokeDasharray={t % SEG ? undefined : '2 2'} />
          <text x={tx(t) + (t ? 0 : 2)} y={GH - 3} fontSize="11" textAnchor={t ? (t === 8 ? 'end' : 'middle') : 'start'} className="fill-content-muted">{t} s</text>
        </g>
      ))}
      {shade && (
        <g>
          <polygon points={shade} clipPath={`url(#${id}-up)`} className="fill-success-400" style={{ opacity: 0.25 }} />
          <polygon points={shade} clipPath={`url(#${id}-down)`} className="fill-error-400" style={{ opacity: 0.25 }} />
        </g>
      )}
      {target && <polyline points={steps ? stepPts(target) : pts(target)} fill="none" strokeWidth="2" strokeDasharray="5 3" className="stroke-warning-400" />}
      <polyline points={steps ? stepPts(values) : pts(values)} fill="none" strokeWidth="2" className={color.stroke} />
      {tangent && (
        <line x1={tx(Math.max(0, cursor - 1.5))} y1={sy(tangent.y - tangent.slope * Math.min(1.5, cursor))}
          x2={tx(Math.min(T_END, cursor + 1.5))} y2={sy(tangent.y + tangent.slope * Math.min(1.5, T_END - cursor))}
          strokeWidth="1.6" className="stroke-content-primary" style={{ opacity: 0.8 }} clipPath={`url(#${id}-plot)`} />
      )}
      <line x1={tx(cursor)} x2={tx(cursor)} y1={T} y2={GH - B} strokeWidth="1" className="stroke-warning-400" />
    </svg>
    </div>
  );
}

/**
 * Build a motion story from four 2-second segments of constant acceleration
 * and watch a cart act it out on a track, with a motion diagram (a dot every
 * second) and linked x–t, v–t and a–t graphs. At the time cursor the x–t
 * tangent shows the velocity and the shaded v–t area shows the displacement.
 * Challenge mode hides a target x–t graph to match by reasoning about slope
 * and curvature. `preset` lets the tutor open a ready-made story.
 */
export default function MotionGraphs({ preset = 'turnaround' }) {
  const start = PRESETS[preset] || PRESETS.turnaround;
  const [m, setM] = useState({ v0: start.v0, a: start.a });
  const [t, setT] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [target, setTarget] = useState(null);
  const [checked, setChecked] = useState(null);
  const raf = useRef(null);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const play = () => {
    cancelAnimationFrame(raf.current);
    const from = t >= T_END ? 0 : t;
    const t0 = performance.now();
    setPlaying(true);
    const tick = (now) => {
      const tt = from + (now - t0) / 1000;
      if (tt >= T_END) { setT(T_END); setPlaying(false); return; }
      setT(tt);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  const stop = () => { cancelAnimationFrame(raf.current); setPlaying(false); };
  const edit = (next) => { stop(); setChecked(null); setM(next); };

  const newChallenge = () => {
    stop();
    let goal;
    do {
      goal = { v0: Math.floor(Math.random() * 7) - 3, a: [0, 1, 2, 3].map(() => A_STEPS[Math.floor(Math.random() * A_STEPS.length)]) };
    } while (goal.v0 === m.v0 && goal.a.every((x, i) => x === m.a[i]));
    setTarget(goal); setChecked(null); setT(0);
  };
  const check = () => {
    const notes = [];
    if (m.v0 !== target.v0) {
      notes.push(`At t = 0 the target's x–t slope is ${signed(target.v0, 'm/s')}; yours is ${signed(m.v0, 'm/s')}. Set v₀ from the starting slope.`);
    }
    target.a.forEach((ga, i) => {
      if (ga === m.a[i]) return;
      const bend = (a) => (a > 0 ? 'curves upward (a > 0)' : a < 0 ? 'curves downward (a < 0)' : 'is a straight line (a = 0)');
      notes.push(`${i * SEG}–${(i + 1) * SEG} s: the target ${bend(ga)}${Math.sign(ga) === Math.sign(m.a[i]) ? `, but ${Math.abs(ga) > Math.abs(m.a[i]) ? 'more sharply' : 'more gently'} than yours` : `; yours ${bend(m.a[i])}`}.`);
    });
    setChecked(notes);
  };

  const now = motionAt(t, m);
  const xs = SAMPLES.map((s) => motionAt(s, m).x);
  const vs = SAMPLES.map((s) => motionAt(s, m).v);
  const as = SAMPLES.map((s) => motionAt(s, m).a);
  const targetXs = target && SAMPLES.map((s) => motionAt(s, target).x);

  // Track: auto-scaled to the whole trip (and the target's) so the cart never leaves it.
  const trackR = niceRange(Math.min(...xs, ...(targetXs || [])), Math.max(...xs, ...(targetXs || [])));
  const px = (x) => 14 + ((x - trackR.min) / (trackR.max - trackR.min)) * (W - 28);
  // A dot each second; dots while moving in −x go on a second row so a return trip doesn't hide the way out.
  const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((s) => { const st = motionAt(s, m); return { x: st.x, back: st.v < -1e-9 || (Math.abs(st.v) < 1e-9 && st.a < 0) }; });
  const anyBack = dots.some((d) => d.back);
  const speeding = Math.abs(now.v) < 0.05 ? (Math.abs(now.a) > 0 ? 'momentarily at rest, but its acceleration is not zero' : 'at rest')
    : now.a === 0 ? 'moving at a steady speed (a = 0)'
      : Math.sign(now.a) === Math.sign(now.v) ? 'speeding up: v and a have the same sign'
        : 'slowing down: v and a have opposite signs';
  const matched = checked && checked.length === 0;

  const aSlider = (i) => (
    <label key={i} className="block">
      <span className="text-body-sm text-content-primary">a, {i * SEG}–{(i + 1) * SEG} s: <strong>{signed(m.a[i], 'm/s²')}</strong></span>
      <input type="range" min="-2" max="2" step="0.5" value={m.a[i]} onChange={(e) => edit({ ...m, a: m.a.map((x, k) => (k === i ? Number(e.target.value) : x)) })}
        className="w-full mt-1 accent-primary-500" aria-valuetext={`${m.a[i]} meters per second squared`} />
    </label>
  );

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>motion graphs</SimTitle>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Motion stories">
        {Object.entries(PRESETS).map(([k, p]) => (
          <button key={k} type="button" onClick={() => { setTarget(null); edit({ v0: p.v0, a: p.a }); }}
            className="px-3 py-1.5 rounded-md border border-border-strong text-body-sm text-content-secondary hover:text-content-primary">
            {p.label}
          </button>
        ))}
        <button type="button" onClick={newChallenge}
          className={`px-3 py-1.5 rounded-md border text-body-sm ${target ? 'border-warning-500 bg-warning-900/30 text-content-primary' : 'border-border-strong text-content-secondary hover:text-content-primary'}`}>
          {target ? 'New challenge' : 'Match a graph'}
        </button>
      </div>

      {/* Track with the motion diagram */}
      <svg viewBox={`0 0 ${W} 64`} className="w-full max-w-lg mx-auto block mt-3" role="img"
        aria-label={`Cart at x = ${f1(now.x)} m, velocity ${f1(now.v)} m/s, acceleration ${f1(now.a)} m/s² at t = ${f1(t)} s`}>
        <defs>
          {[['v', 'text-info-400'], ['a', 'text-error-400']].map(([k, cls]) => (
            <marker key={k} id={`mg-head-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse" className={cls}>
              <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
            </marker>
          ))}
        </defs>
        <line x1="10" x2={W - 10} y1="40" y2="40" className="stroke-border-strong" strokeWidth="1.5" />
        {trackR.ticks.map((x) => (
          <g key={x}>
            <line x1={px(x)} x2={px(x)} y1="37" y2="43" className="stroke-border-strong" />
            <text x={px(x)} y="60" fontSize="11" textAnchor={px(x) < 25 ? 'start' : px(x) > W - 25 ? 'end' : 'middle'} className="fill-content-muted">{String(x).replace('-', '−')} m</text>
          </g>
        ))}
        {dots.map((d, i) => <circle key={i} cx={px(d.x)} cy={d.back ? 47 : 40} r="2.2" className={d.back ? 'fill-accent-400' : 'fill-content-secondary'} style={{ opacity: i <= t + 1e-9 ? 1 : 0.3 }} />)}
        <rect x={px(now.x) - 9} y="27" width="18" height="10" rx="2" className="fill-primary-500" />
        {Math.abs(now.v) > 0.05 && (
          <line x1={px(now.x)} y1="20" x2={Math.min(W - 3, Math.max(3, px(now.x) + Math.max(-48, Math.min(48, now.v * 9))))} y2="20" strokeWidth="2" className="stroke-info-400 text-info-400" markerEnd="url(#mg-head-v)" />
        )}
        {now.a !== 0 && (
          <line x1={px(now.x)} y1="10" x2={Math.min(W - 3, Math.max(3, px(now.x) + now.a * 16))} y2="10" strokeWidth="2" className="stroke-error-400 text-error-400" markerEnd="url(#mg-head-a)" />
        )}
      </svg>
      <p className="text-caption text-content-muted text-center">
        Dots: where the cart is each second{anyBack && <> (<span className="text-accent-400">●</span> while moving in −x)</>}. <span className="text-info-400">━</span> velocity <span className="text-error-400 ml-1">━</span> acceleration
      </p>

      <div className="max-w-lg mx-auto mt-2 space-y-1">
        <Graph title="Position x" unit="m" color={{ stroke: 'stroke-primary-400', label: 'text-primary-400' }} values={xs} target={targetXs} cursor={t}
          tangent={target ? null : { y: now.x, slope: now.v }} />
        <Graph title="Velocity v" unit="m/s" color={{ stroke: 'stroke-info-400', label: 'text-info-400' }} values={vs} cursor={t} shadeTo={target ? null : t} />
        <Graph title="Acceleration a" unit="m/s²" color={{ stroke: 'stroke-error-400', label: 'text-error-400' }} values={as} cursor={t} steps />
      </div>
      {target
        ? <p className="text-caption text-content-muted text-center mt-1"><span className="text-warning-400">┅</span> target position graph. Set v₀ and the four accelerations to match it, then check.</p>
        : <p className="text-caption text-content-muted text-center mt-1">Short straight line: tangent to x–t (its slope is v). Shading: area under v–t from 0 to t (<span className="text-success-400">+</span> above the axis, <span className="text-error-400">−</span> below).</p>}

      <label className="block mt-3">
        <span className="text-body-sm text-content-primary">Time: <strong>{f1(t)} s</strong></span>
        <input type="range" min="0" max={T_END} step="0.1" value={t} onChange={(e) => { stop(); setT(Number(e.target.value)); }}
          className="w-full mt-1 accent-primary-500" aria-valuetext={`${f1(t)} seconds`} />
      </label>

      <div className="grid grid-cols-2 wide:grid-cols-4 gap-2 mt-2 text-center">
        {[['Position x', `${f1(now.x)} m`], ['Velocity v = slope of x–t', `${f1(now.v)} m/s`], ['Acceleration a', `${f1(now.a)} m/s²`],
          ['Area under v–t = Δx', `${f1(areaUnderV(t, m))} m`]].map(([label, value]) => (
          <div key={label} className="p-2 rounded-md bg-base-800">
            <div className="text-body font-semibold text-content-primary tabular-nums">{value}</div>
            <div className="text-caption text-content-muted">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid wide:grid-cols-2 gap-x-6 gap-y-3 mt-3">
        <label className="block wide:col-span-2">
          <span className="text-body-sm text-content-primary">Starting velocity v₀: <strong>{signed(m.v0, 'm/s')}</strong></span>
          <input type="range" min="-4" max="4" step="1" value={m.v0} onChange={(e) => edit({ ...m, v0: Number(e.target.value) })}
            className="w-full mt-1 accent-primary-500" aria-valuetext={`${m.v0} meters per second`} />
        </label>
        {[0, 1, 2, 3].map(aSlider)}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-3">
        <Button size="sm" onClick={playing ? stop : play}>{playing ? 'Pause' : t >= T_END ? 'Replay' : 'Play'}</Button>
        {target && <Button size="sm" variant="secondary" onClick={check}>Check</Button>}
        {target && <Button size="sm" variant="ghost" onClick={() => { setTarget(null); setChecked(null); }}>Leave challenge</Button>}
      </div>

      <div className="text-body-sm text-content-secondary mt-3" aria-live="polite">
        {matched && <p className="text-success-400 font-semibold">Matched: same starting slope and the same curvature in every segment.</p>}
        {checked && checked.length > 0 && (
          <ul className="list-disc pl-5 space-y-1">{checked.map((n) => <li key={n}>{n}</li>)}</ul>
        )}
        {!checked && <p>At t = {f1(t)} s the cart is {speeding}.</p>}
      </div>
      <p className="text-caption text-content-muted mt-1">The cart starts at x = 0. Each 2 s segment has its own constant acceleration, so v–t is made of straight pieces and x–t of parabola pieces that join smoothly.</p>
    </div>
  );
}
