import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, tex, usePlay } from './plot';

/**
 * A block on a spring with no friction: x, v and a against time, or its energy
 * (Mechanics 7.3 and 7.4, AP Physics 1 7.3 and 7.4). Built from the "Position,
 * Velocity, and Acceleration in SHM" and "Energy Transformation in SHM" MicroSims
 * in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0).
 */
const TMAX = 4; // s

/** SI units; released from rest at x = A. */
export function spring({ m, k, A, t }) {
  const w = Math.sqrt(k / m);
  const x = A * Math.cos(w * t);
  const v = -A * w * Math.sin(w * t);
  return { w, T: (2 * Math.PI) / w, x, v, a: -w * w * x, U: 0.5 * k * x * x, K: 0.5 * m * v * v, E: 0.5 * k * A * A, vmax: A * w, amax: A * w * w };
}

const VIEWS = [{ id: 'motion', label: 'x, v and a' }, { id: 'place', label: 'Energy and position' }, { id: 'time', label: 'Energy and time' }];
const ROWS = [['x', 'x (m)', 'stroke-primary-400', 'fill-primary-400'], ['v', 'v (m/s)', 'stroke-info-400', 'fill-info-400'], ['a', 'a (m/s²)', 'stroke-warning-400', 'fill-warning-400']];
const fit = (v, list) => list.find((s) => s >= v) || list[list.length - 1];
const X0 = 176; // where x = 0 is drawn
const S = 200; // px per meter

export default function SpringLab({ preset }) {
  const [view, setView] = useState(preset === 'energy' ? 'place' : 'motion');
  const [m, setM] = useState(1);
  const [k, setK] = useState(16);
  const [A, setA] = useState(0.2);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: 8 });
  const at = (time) => spring({ m, k, A, t: time });
  const s = at(t);
  const cx = X0 + s.x * S;
  const top = { x: 0.6, v: fit(s.vmax, [0.35, 1.4, 2.8, 5]), a: fit(s.amax, [1.4, 6, 14, 42]) };
  const E = fit(s.E, [0.12, 0.4, 0.8, 2, 5.4]);
  const p = view === 'place' ? makePlot([-0.6, 0.6], [-0.1 * E, 1.18 * E], 320, 200) : makePlot([0, TMAX], [-0.1 * E, 1.18 * E], 320, 200);
  const share = s.U / s.E;
  const zig = Array.from({ length: 15 }, (_, i) => `${i ? 'L' : 'M'}${(24 + ((cx - 18 - 24) * i) / 14).toFixed(1)},${i === 0 || i === 14 ? 34 : i % 2 ? 26 : 42}`).join('');
  const arrow = (v, y, cls) => Math.abs(v) > 2 && <path d={`M${cx},${y}h${v}m${-Math.sign(v) * 6},-4l${Math.sign(v) * 6},4l${-Math.sign(v) * 6},4`} fill="none" strokeWidth="2.5" className={cls} />;
  return (
    <SimCard title="A block on a spring">
      <Picker label="Graph" list={VIEWS} id={view} onPick={setView} />
      <svg viewBox="0 0 320 92" className="mx-auto block w-full max-w-lg" role="img" aria-label={`The block is at x = ${num(s.x)} meters and moves at ${num(s.v)} meters per second`}>
        <path d="M22 8V55H316" fill="none" strokeWidth="3" className="stroke-content-muted" />
        <path d={`M${X0},8V60`} strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
        <path d={zig} fill="none" strokeWidth="2" className="stroke-content-secondary" />
        <rect x={cx - 18} y="15" width="36" height="38" rx="3" className="fill-accent-500" />
        {arrow((s.v / s.vmax) * 42, 26, 'stroke-info-400')}
        {arrow((s.a / s.amax) * 42, 43, 'stroke-warning-400')}
        {[[-A, '−A'], [0, '0'], [A, '+A']].map(([x, l]) => (
          <g key={l}><path d={`M${X0 + x * S},55v6`} strokeWidth="2" className="stroke-content-muted" /><text x={X0 + x * S} y="75" textAnchor="middle" fontSize="12" className="fill-content-secondary">{l}</text></g>
        ))}
      </svg>
      <Slider label="Time" value={t} text={`${num(t)} s`} play={play} min={0} max={TMAX} step={0.01} onChange={setT} />
      <div className="mt-3 space-y-2">
        {view === 'motion' && ROWS.map(([key, name, line, dot]) => {
          const q = makePlot([0, TMAX], [-top[key], top[key]], 320, 100);
          return (
            <Plot key={key} p={q} size="max-w-lg" xName="t (s)" yName={name} label={`${name} against time, now ${num(s[key])}`}>
              <line x1={q.X(s.T)} x2={q.X(s.T)} y1="0" y2="100" strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
              <path d={curve(q, (x) => at(x)[key])} fill="none" strokeWidth="2.5" className={line} />
              <circle cx={q.X(t)} cy={q.Y(s[key])} r="5" className={dot} />
            </Plot>
          );
        })}
        {view !== 'motion' && (
          <Plot p={p} size="max-w-lg" xName={view === 'place' ? 'x (m)' : 't (s)'} yName="J" label={`Potential energy ${num(s.U)} joules, kinetic energy ${num(s.K)} joules, total ${num(s.E)} joules`}>
            {view === 'place' ? (
              <>
                <path d={curve(p, (x) => 0.5 * k * x * x, [-A, A])} fill="none" strokeWidth="2.75" className="stroke-warning-400" />
                <path d={curve(p, (x) => s.E - 0.5 * k * x * x, [-A, A])} fill="none" strokeWidth="2.75" className="stroke-info-400" />
              </>
            ) : (
              <>
                <line x1={p.X(s.T)} x2={p.X(s.T)} y1="0" y2="200" strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
                <path d={curve(p, (x) => at(x).U)} fill="none" strokeWidth="2.75" className="stroke-warning-400" />
                <path d={curve(p, (x) => at(x).K)} fill="none" strokeWidth="2.75" className="stroke-info-400" />
              </>
            )}
            <line x1={view === 'place' ? p.X(-A) : 0} x2={view === 'place' ? p.X(A) : 320} y1={p.Y(s.E)} y2={p.Y(s.E)} strokeWidth="2" className="stroke-content-secondary" />
            {['U', 'K'].map((e) => <circle key={e} cx={p.X(view === 'place' ? s.x : t)} cy={p.Y(s[e])} r="5.5" className={e === 'U' ? 'fill-warning-400' : 'fill-info-400'} />)}
          </Plot>
        )}
      </div>
      <Legend items={view === 'motion' ? [['bg-info-400', 'velocity'], ['bg-warning-400', 'acceleration']] : [['bg-warning-400', 'potential energy, U'], ['bg-info-400', 'kinetic energy, K'], ['bg-content-secondary', 'total']]} />
      <div className="grid gap-x-6 wide:grid-cols-3">
        <Slider label="Mass m" value={m} text={`${num(m)} kg`} min={0.5} max={2} step={0.25} onChange={setM} />
        <Slider label="Spring constant k" value={k} text={`${k} N/m`} min={10} max={40} step={1} onChange={setK} />
        <Slider label="Amplitude A" value={A} text={`${num(A)} m`} min={0.1} max={0.5} step={0.05} onChange={setA} />
      </div>
      <Readout playing={play.playing} rows={view === 'motion' ? [
        [tex`Period, \(2\pi\sqrt{m/k}\)`, `${num(s.T)} s`], [tex`Largest \(v\), \(A\omega\)`, `${num(s.vmax)} m/s`], [tex`Largest \(a\), \(A\omega^2\)`, `${num(s.amax, 1)} m/s²`],
        ['x now', `${num(s.x)} m`], ['v now', `${num(s.v)} m/s`], ['a now', `${num(s.a, 1)} m/s²`],
      ] : [
        [tex`Total energy, \(\frac{1}{2}kA^2\)`, `${num(s.E, 3)} J`], ['Potential energy now', `${num(s.U, 3)} J`], ['Kinetic energy now', `${num(s.K, 3)} J`], ['Period', `${num(s.T)} s`],
      ]}>
        <p>{share > 0.97 ? 'At the end of the swing the block stops for an instant. The acceleration is at its largest, and all the energy is in the spring.'
          : share < 0.03 ? 'At x = 0 the spring is relaxed, so the acceleration is zero. The block is at its fastest.'
            : s.x * s.v < 0 ? 'The block is heading for x = 0. The acceleration points the same way as the velocity, so it speeds up.' : 'The block is moving away from x = 0. The acceleration points against the velocity, so it slows down.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">No friction. The block is let go from rest at x = +A. {view === 'place' ? '' : 'The dashed line in the graphs marks one period. '}The film runs at half speed.</p>
    </SimCard>
  );
}
