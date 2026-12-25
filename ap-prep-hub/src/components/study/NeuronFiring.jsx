import React, { useRef, useState } from 'react';
import { Button } from '../ui/UIComponents';
import { Legend, SimCard, Slider, reducedMotion, useFrame } from './plot';

const RESTING = -70;
const THRESHOLD = -55;
const PEAK = 30;
const END = 240;

/**
 * Spikes produced by a stimulus that depolarizes the neuron by `boost` mV.
 * Below threshold: none. At or above: always full-size, and a stronger
 * stimulus means more of them (rate coding), never taller ones.
 */
export function spikesFor(boost) {
  if (RESTING + boost < THRESHOLD) return 0;
  return Math.min(5, 1 + Math.floor((boost - (THRESHOLD - RESTING)) / 4));
}

/** Membrane potential trace (x: 0–240, y: mV) for one stimulation. */
function trace(boost) {
  const n = spikesFor(boost);
  const pts = [[0, RESTING], [20, RESTING]];
  if (!n) return [...pts, [30, RESTING + boost], [38, RESTING + boost * 0.55], [60, RESTING], [END, RESTING]];
  let x = 30;
  for (let i = 0; i < n; i++) {
    pts.push([x, THRESHOLD], [x + 5, PEAK], [x + 12, RESTING - 10], [x + 18, RESTING - 9], [x + 30, RESTING]);
    x += 36;
  }
  return [...pts, [END, RESTING]];
}

const X = (x) => 34 + (x / END) * 280;
const Y = (mv) => 14 + ((PEAK + 10 - mv) / (PEAK + 10 - (RESTING - 18))) * 150;
const path = (list) => list.map(([x, mv]) => `${X(x).toFixed(1)},${Y(mv).toFixed(1)}`).join(' ');

/** The part of a trace drawn so far, ending exactly at x = upto. */
function drawn(list, upto) {
  const out = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i][0] <= upto) { out.push(list[i]); continue; }
    const [[x0, v0], [x1, v1]] = [list[i - 1], list[i]];
    out.push([upto, v0 + ((v1 - v0) * (upto - x0)) / (x1 - x0)]);
    break;
  }
  return out;
}

/** Stimulate a neuron and see threshold, all-or-nothing and firing rate. */
export default function NeuronFiring() {
  const [boost, setBoost] = useState(8);
  const [run, setRun] = useState(null); // { boost, before }
  const [upto, setUpto] = useState(END);
  const pos = useRef(END);
  const ref = useFrame((dt) => { pos.current = Math.min(END, pos.current + dt * 110); setUpto(pos.current); }, upto < END);
  const fire = () => {
    setRun((r) => ({ boost, before: r?.boost ?? null }));
    pos.current = reducedMotion() ? END : 1;
    setUpto(pos.current);
  };
  const n = run === null ? null : spikesFor(run.boost);
  const line = run === null ? [[0, RESTING], [END, RESTING]] : drawn(trace(run.boost), upto);
  const tip = line[line.length - 1];
  const level = RESTING + boost;

  return (
    <SimCard title="threshold and all-or-nothing">
      <svg ref={ref} viewBox="0 0 320 180" className="w-full max-w-lg mx-auto block" role="img"
        aria-label={run === null ? 'Membrane potential at rest' : `${n} action potential${n === 1 ? '' : 's'}`}>
        {[30, 0, RESTING].map((v) => (
          <g key={v}>
            <line x1="34" x2="314" y1={Y(v)} y2={Y(v)} className="stroke-border-strong" opacity="0.5" />
            <text x="29" y={Y(v) + 4} textAnchor="end" fontSize="11" className="fill-content-muted">{String(v).replace('-', '−')}</text>
          </g>
        ))}
        <text x="34" y="10" fontSize="11" className="fill-content-muted">mV</text>
        <line x1="34" x2="314" y1={Y(THRESHOLD)} y2={Y(THRESHOLD)} strokeDasharray="5 4" className="stroke-warning-400" />
        <text x="314" y={Y(THRESHOLD) - 4} textAnchor="end" fontSize="11" className="fill-warning-400">threshold −55</text>
        {/* How far this stimulus would push it */}
        <path d={`M${X(12)} ${Y(level)} l-7 -5 v10 z`} className="fill-info-400" />
        {run?.before != null && run.before !== run.boost && <polyline fill="none" strokeWidth="1.5" strokeDasharray="3 3" className="stroke-content-muted" points={path(trace(run.before))} opacity="0.7" />}
        <polyline fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-primary-400" points={path(line)} />
        {upto < END && <circle cx={X(tip[0])} cy={Y(tip[1])} r="4" className="fill-primary-400" />}
        <text x="314" y="176" textAnchor="end" fontSize="11" className="fill-content-muted">time →</text>
      </svg>
      <Legend items={[['bg-primary-400', 'membrane potential'], ['bg-info-400', 'where this stimulus pushes it'], ...(run?.before != null ? [['bg-content-muted', 'last stimulus']] : [])]} />
      <Slider label="Stimulus strength" value={boost} text={`+${boost} mV`} min="2" max="35" step="1" onChange={setBoost} />
      <Button size="sm" className="mt-2" onClick={fire}>Stimulate</Button>
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">
        {run === null && 'Set a strength and stimulate. Try one below 15 mV, then a few above it.'}
        {run !== null && n === 0 && `−70 + ${run.boost} = ${String(RESTING + run.boost).replace('-', '−')} mV never reaches threshold (−55 mV): no action potential at all.`}
        {run !== null && n > 0 && `Threshold reached: ${n} action potential${n === 1 ? '' : 's'}, each the same height (+30 mV). A stronger stimulus fires the neuron more often, never harder. The dip after each spike is the refractory period.`}
      </p>
    </SimCard>
  );
}
