import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

/** A round object slips on a level floor until friction makes it roll (Physics C 6.5, AP Physics 1 6.5 in words). Original to Apex. */
const G = 10;
const END = 3; // s
export const SHAPES = [{ id: 'ball', label: 'Solid ball', c: 2 / 5 }, { id: 'disk', label: 'Solid disk', c: 1 / 2 }, { id: 'hoop', label: 'Hoop', c: 1 }];
const STARTS = [{ id: 'slide', label: 'Thrown without spin' }, { id: 'spin', label: 'Set down spinning' }];

/**
 * Motion t seconds after release, for I = c·m·R². `v` is the speed of the center and `rim` is ωR.
 * It starts with v = s0 and no spin, or (spin) with rim = s0 and the center at rest.
 */
export function slip({ c, s0, mu, t, spin = false }) {
  const [v0, rim0, way] = spin ? [0, s0, 1] : [s0, 0, -1];
  const a = way * mu * G; // friction on the center
  const b = (-way * mu * G) / c; // its torque on the rim speed
  const grip = (s0 * c) / (mu * G * (1 + c));
  const s = Math.min(t, grip);
  const v = v0 + a * s;
  const rim = rim0 + b * s;
  const after = t - s;
  const K0 = v0 * v0 + c * rim0 * rim0;
  return {
    v, rim, grip, rolling: t >= grip - 1e-9,
    x: v0 * s + 0.5 * a * s * s + v * after,
    turned: rim0 * s + 0.5 * b * s * s + rim * after, // distance the rim has turned through
    left: (v * v + c * rim * rim) / K0, // share of the kinetic energy that is left
  };
}

const p = makePlot([-0.25, 3.15], [-0.9, 8.9], 320, 200);
const FLOOR = 62;
const R = 15;

export default function SlipLab({ preset }) {
  const [start, setStart] = useState(preset === 'spin' ? 'spin' : 'slide');
  const [shape, setShape] = useState('ball');
  const [s0, setS0] = useState(7);
  const [mu, setMu] = useState(0.2);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: 5 });
  const edit = (set) => (v) => { play.stop(); setT(0); set(v); };
  const { c, label } = SHAPES.find((s) => s.id === shape);
  const spin = start === 'spin';
  const at = (time) => slip({ c, s0, mu, spin, t: time });
  const s = at(t);
  const X = (x) => 48 + x * 10;
  const cx = X(s.x);
  const way = spin ? 1 : -1;
  const lost = 1 - s.left;
  return (
    <SimCard title="From slipping to rolling">
      <Picker label="How it starts" list={STARTS} id={start} onPick={edit(setStart)} />
      <Picker label="Shape" list={SHAPES} id={shape} onPick={edit(setShape)} />
      <svg viewBox="0 0 320 84" className="mx-auto block w-full max-w-lg" role="img" aria-label={`${label}, ${num(s.x, 1)} meters along the floor, ${s.rolling ? 'rolling without slipping' : 'slipping'}`}>
        <line x1="0" x2="320" y1={FLOOR} y2={FLOOR} strokeWidth="2" className="stroke-content-muted" />
        <line x1={X(0)} x2={X(at(Math.min(t, s.grip)).x)} y1={FLOOR + 3} y2={FLOOR + 3} strokeWidth="4" className="stroke-error-400" />
        <g transform={`translate(${cx} ${FLOOR - R - 1}) rotate(${((s.turned * 10) / R) * (180 / Math.PI)})`}>
          {shape === 'hoop' ? <circle r={R - 2} fill="none" strokeWidth="4" className="stroke-accent-500" /> : <circle r={R} className="fill-accent-500" />}
          {shape === 'ball' && <circle r="8" fill="none" strokeWidth="1.5" className="stroke-base-950" />}
          <line x2={R - 1} strokeWidth="2.5" className={shape === 'hoop' ? 'stroke-accent-500' : 'stroke-base-950'} />
        </g>
        {!s.rolling && (
          <g>
            <path d={`M${cx},${FLOOR - 1}h${way * 34}m${-way * 7},-5l${way * 7},5l${-way * 7},5`} fill="none" strokeWidth="3" className="stroke-warning-400" />
          </g>
        )}
        <text x="312" y="14" textAnchor="end" fontSize="12" className="fill-content-secondary">{s.rolling ? 'rolling, no friction needed' : 'slipping'}</text>
      </svg>
      <Plot p={p} xName="t (s)" yName="m/s" label={`Speed of the center ${num(s.v, 1)} and rim speed ${num(s.rim, 1)} meters per second at ${num(t, 2)} seconds. They meet at ${num(s.grip, 2)} seconds.`}>
        <line x1={p.X(s.grip)} x2={p.X(s.grip)} y1={p.Y(0)} y2={p.Y(8.9)} strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
        <path d={curve(p, (q) => at(q).v, [0, END])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <path d={curve(p, (q) => at(q).rim, [0, END])} fill="none" strokeWidth="2.75" strokeDasharray="7 4" className="stroke-info-400" />
        <circle cx={p.X(t)} cy={p.Y(s.v)} r="5.5" className="fill-primary-400" />
        <circle cx={p.X(t)} cy={p.Y(s.rim)} r="5.5" className="fill-info-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'speed of the center, v'], ['bg-info-400', 'rim speed, ωR'], ['bg-warning-400', 'friction']]} />
      <Slider label="Time" value={t} text={`${num(t, 2)} s`} play={play} min={0} max={END} step={0.01} onChange={setT} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label={spin ? 'Starting rim speed, ωR' : 'Starting speed, v'} value={s0} text={`${num(s0, 1)} m/s`} min={4} max={8} step={0.5} onChange={edit(setS0)} />
        <Slider label="Coefficient of kinetic friction" value={mu} text={num(mu, 2)} min={0.2} max={0.5} step={0.05} onChange={edit(setMu)} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Speed of the center, v', `${num(s.v, 2)} m/s`],
        ['Rim speed, ωR', `${num(s.rim, 2)} m/s`],
        ['Starts to roll after', `${num(s.grip, 2)} s`],
        ['Kinetic energy left', `${num(s.left * 100, 0)}%`],
      ]}>
        <p>{s.rolling
          ? `v and ωR are equal, so the point that touches the floor is at rest and friction has stopped. ${num(lost * 100, 0)}% of the kinetic energy became thermal. Change the friction and run it again. Which of these numbers change?`
          : spin
            ? 'The bottom of the rim slides backward over the floor, so friction points forward. It speeds up the center and slows the spin.'
            : 'The bottom slides forward over the floor, so friction points backward. It slows the center, and its torque speeds up the spin.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Level floor, g = 10 m/s². The red line is where it slipped. Mass and radius cancel out.</p>
    </SimCard>
  );
}
