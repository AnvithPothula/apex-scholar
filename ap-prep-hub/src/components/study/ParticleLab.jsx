import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * A particle on a line (AP Calculus 4.2): x(t) with v = x′ and a = v′ drawn
 * under it, the particle with its velocity and acceleration arrows, and a strip
 * showing when it speeds up (v and a have the same sign). Modeled on the Motion
 * Analysis MicroSim in Dan McCreary's "Calculus" (CC BY-NC-SA 4.0), rebuilt as
 * an Apex component.
 */
export const MOTIONS = [
  { id: 'cubic', label: tex`\(x = t^3 - 6t^2 + 9t\)`, x: (t) => t ** 3 - 6 * t * t + 9 * t, v: (t) => 3 * t * t - 12 * t + 9, a: (t) => 6 * t - 12, end: 4.5, zeros: [1, 2, 3], picks: [0, 1, 2, 3, 4], wins: [[-2, 12], [-6, 18], [-14, 16]], line: [-1, 11] },
  { id: 'quad', label: tex`\(x = 6t - t^2\)`, x: (t) => 6 * t - t * t, v: (t) => 6 - 2 * t, a: () => -2, end: 7, zeros: [3], picks: [0, 3, 5, 6], wins: [[-8, 11], [-9, 8], [-4, 2]], line: [-8, 10] },
  { id: 'trig', label: tex`\(x = 4\sin t\)`, x: (t) => 4 * Math.sin(t), v: (t) => 4 * Math.cos(t), a: (t) => -4 * Math.sin(t), end: 6.5, zeros: [Math.PI / 2, Math.PI, (3 * Math.PI) / 2, 2 * Math.PI], picks: [0, 1, 2, 4, 5], wins: [[-5, 5], [-5, 5], [-5, 5]], line: [-5, 5] },
];

export function particleAt(id, t) {
  const m = MOTIONS.find((q) => q.id === id);
  const [x, v, a] = [m.x(t), m.v(t), m.a(t)].map((n) => (Math.abs(n) < 1e-9 ? 0 : n));
  return {
    x, v, a, speed: Math.abs(v),
    direction: v > 0 ? 'right' : v < 0 ? 'left' : 'rest',
    change: v === 0 ? 'rest' : a === 0 ? 'steady' : v * a > 0 ? 'up' : 'down',
  };
}

/** Displacement and distance from 0 to t (AP Calculus 8.2). Between two zeros of v the particle never turns. */
export function traveled(id, t) {
  const m = MOTIONS.find((q) => q.id === id);
  const stops = [0, ...m.zeros.filter((z) => z < t), t];
  return { displacement: m.x(t) - m.x(0), distance: stops.slice(1).reduce((sum, b, i) => sum + Math.abs(m.x(b) - m.x(stops[i])), 0) };
}

const sign = (n) => (n > 0 ? 'positive' : 'negative');

export default function ParticleLab({ preset = 'cubic' }) {
  const far = preset === 'distance'; // Unit 8: shade the area under v and add up displacement and distance
  const [id, setId] = useState(MOTIONS.some((q) => q.id === preset) ? preset : 'cubic');
  const m = MOTIONS.find((q) => q.id === id);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: m.end, seconds: 8 });
  const s = particleAt(id, t);
  const gone = traveled(id, t);
  const pick = (next) => { play.stop(); setId(next); setT(0); };

  const X = (x) => 12 + ((x - m.line[0]) / (m.line[1] - m.line[0])) * 296;
  const arrow = (val, y, cls, name) => {
    if (!val) return null;
    const len = Math.sign(val) * Math.min(80, 12 + Math.abs(val) * 6);
    const x0 = X(s.x); const x1 = Math.max(4, Math.min(316, x0 + len)); const d = Math.sign(len) * 7;
    return (
      <g className={cls}>
        <line x1={x0} x2={x1 - d} y1={y} y2={y} strokeWidth="3" />
        <path d={`M${x1},${y} L${x1 - d},${y - 5} L${x1 - d},${y + 5} Z`} stroke="none" fill="currentColor" />
        <text x={x0 - Math.sign(len) * 8} y={y + 4} fontSize="13" fontWeight="600" stroke="none" fill="currentColor" textAnchor={len > 0 ? 'end' : 'start'}>{name}</text>
      </g>
    );
  };
  const whole = Array.from({ length: m.line[1] - m.line[0] + 1 }, (_, i) => m.line[0] + i);
  const edges = [0, ...m.zeros.filter((z) => z < m.end), m.end];
  const graphs = [['x', m.x, 'stroke-primary-400', s.x], ['v', m.v, 'stroke-warning-400', s.v], ['a', m.a, 'stroke-accent-400', s.a]];

  const note = {
    rest: tex`\(v = 0\), so the particle is at rest for an instant. It turns around only if \(v\) changes sign here.`,
    steady: tex`\(a = 0\) at this instant, so the speed is neither rising nor falling.`,
    up: tex`\(v\) is ${sign(s.v)} and \(a\) is ${sign(s.a)}. Same sign, so the particle is speeding up.`,
    down: tex`\(v\) is ${sign(s.v)} and \(a\) is ${sign(s.a)}. Opposite signs, so the particle is slowing down.`,
  }[s.change];

  return (
    <SimCard title="particle on a line">
      <Picker label="Position function" list={MOTIONS} id={id} onPick={pick} />
      <svg viewBox="0 0 320 100" className="w-full max-w-lg mx-auto block" role="img" aria-label={`Particle at x = ${num(s.x)}, moving ${s.direction === 'rest' ? 'neither way' : s.direction}`}>
        {arrow(s.v, 18, 'text-warning-400 stroke-warning-400', 'v')}
        {arrow(s.a, 38, 'text-accent-400 stroke-accent-400', 'a')}
        <line x1="4" x2="316" y1="64" y2="64" strokeWidth="2" className="stroke-content-muted" />
        {whole.map((n) => (
          <g key={n}>
            <line x1={X(n)} x2={X(n)} y1="59" y2="69" className="stroke-content-muted" />
            {(whole.length < 13 || n % 2 === 0) && <text x={X(n)} y="86" fontSize="12" textAnchor="middle" className="fill-content-muted">{num(n)}</text>}
          </g>
        ))}
        <circle cx={X(s.x)} cy="64" r="8" className="fill-primary-400" />
      </svg>
      <Slider label={tex`Time \(t\)`} value={t} text={num(t)} play={play} min="0" max={m.end} step="0.05" onChange={setT} />
      <div className="flex flex-wrap gap-2 mt-2 mb-3">
        {m.picks.map((v) => <button key={v} type="button" onClick={() => { play.stop(); setT(v); }} className={btn(Math.abs(t - v) < 1e-9)}>{rich(tex`\(t = ${v}\)`)}</button>)}
      </div>
      <div className="grid wide:grid-cols-3 gap-3">
        {graphs.map(([name, f, cls, now], i) => {
          const p = makePlot([0, m.end], m.wins[i], 320, 150);
          return (
            <Plot key={name} p={p} xName="t" yName={name} label={`${name} against t; ${num(now)} at t = ${num(t)}`}>
              {far && name === 'v' && t > 0 && [[Math.max, 'fill-primary-500/40'], [Math.min, 'fill-error-500/40']].map(([keep, fill]) => (
                <path key={fill} d={`${curve(p, (u) => keep(0, f(u)), [0, t])}L${p.X(t)},${p.Y(0)}L${p.X(0)},${p.Y(0)}Z`} className={fill} />
              ))}
              <path d={curve(p, f)} fill="none" strokeWidth="2.5" className={cls} />
              <line x1={p.X(t)} x2={p.X(t)} y1="0" y2={p.h} strokeDasharray="3 3" className="stroke-content-muted" />
              <circle cx={p.X(t)} cy={p.Y(now)} r="5" className="fill-content-primary" />
            </Plot>
          );
        })}
      </div>
      <div className="mt-3" aria-hidden="true">
        <div className="relative flex h-6 rounded overflow-hidden text-caption font-semibold text-base-950">
          {edges.slice(1).map((b, i) => {
            const up = particleAt(id, (b + edges[i]) / 2).change === 'up';
            return <span key={b} style={{ width: `${((b - edges[i]) / m.end) * 100}%` }} className={`flex items-center justify-center overflow-hidden border-r border-base-850 ${up ? 'bg-success-500' : 'bg-warning-500'}`}>{up ? 'faster' : 'slower'}</span>;
          })}
          <span className="absolute inset-y-0 w-0.5 bg-content-primary" style={{ left: `calc(${(t / m.end) * 100}% - 1px)` }} />
        </div>
        <p className="text-caption text-content-muted mt-1">{rich(tex`Speeding up or slowing down, from \(t = 0\) to \(t = ${m.end}\)`)}</p>
      </div>
      <Readout playing={play.playing} rows={[
        [tex`Position \(x(t)\)`, num(s.x)], [tex`Velocity \(v = x'\)`, num(s.v)], [tex`Speed \(|v|\)`, num(s.speed)], [tex`Acceleration \(a = v'\)`, num(s.a)],
        ['Moving', s.direction === 'rest' ? 'at rest' : s.direction],
        ...(far ? [[tex`Displacement \(\int v\,dt\)`, num(gone.displacement)], [tex`Distance \(\int |v|\,dt\)`, num(gone.distance)]] : []),
      ]}><p>{rich(note)}</p>{far && <p>Area below the axis subtracts from the displacement, but it adds to the distance.</p>}</Readout>
    </SimCard>
  );
}
