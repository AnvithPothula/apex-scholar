import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, btn, makePlot, num } from './plot';

// Hess's law, AP Chemistry 6.9. Based on Dan McCreary's "Hess's Law Pathway Visualizer"
// MicroSim (Chemistry, CC BY-NC-SA 4.0). Here the student reverses and multiplies the steps.
// Each equation maps a species to its coefficient: negative for reactants, positive for products.
export const PUZZLES = [
  {
    id: 'co', label: 'CO', target: { 'C(s)': -1, 'O₂(g)': -0.5, 'CO(g)': 1 },
    steps: [
      { eq: { 'C(s)': -1, 'O₂(g)': -1, 'CO₂(g)': 1 }, dH: -393.5 },
      { eq: { 'CO(g)': -1, 'O₂(g)': -0.5, 'CO₂(g)': 1 }, dH: -283.0 },
    ],
    answer: [1, -1],
  },
  {
    id: 'no2', label: 'NO₂', target: { 'N₂(g)': -1, 'O₂(g)': -2, 'NO₂(g)': 2 },
    steps: [
      { eq: { 'N₂(g)': -1, 'O₂(g)': -1, 'NO(g)': 2 }, dH: 180.6 },
      { eq: { 'NO₂(g)': -1, 'NO(g)': 1, 'O₂(g)': 0.5 }, dH: 57.1 },
    ],
    answer: [1, -2],
  },
  {
    id: 'ch4', label: 'CH₄', target: { 'C(s)': -1, 'H₂(g)': -2, 'CH₄(g)': 1 },
    steps: [
      { eq: { 'C(s)': -1, 'O₂(g)': -1, 'CO₂(g)': 1 }, dH: -393.5 },
      { eq: { 'H₂(g)': -1, 'O₂(g)': -0.5, 'H₂O(l)': 1 }, dH: -285.8 },
      { eq: { 'CH₄(g)': -1, 'O₂(g)': -2, 'CO₂(g)': 1, 'H₂O(l)': 2 }, dH: -890.3 },
    ],
    answer: [1, 2, -1],
  },
];

/** Adds the steps after multiplying each by its factor; species that cancel are dropped. Exported for tests. */
export function addSteps(steps, factors) {
  const eq = {};
  steps.forEach((s, i) => Object.entries(s.eq).forEach(([k, n]) => { eq[k] = (eq[k] || 0) + n * factors[i]; }));
  Object.keys(eq).forEach((k) => { if (!eq[k]) delete eq[k]; });
  return { eq, dH: steps.reduce((sum, s, i) => sum + s.dH * factors[i], 0) };
}
export const sameEq = (a, b) => Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((k) => a[k] === b[k]);

const coef = (n) => (n === 1 ? '' : `${n % 1 ? `${Math.floor(n) || ''}½` : n} `);
const side = (eq, sign) => Object.entries(eq).filter(([, n]) => n * sign > 0).map(([k, n]) => `${coef(Math.abs(n))}${k}`).join(' + ');
/** An equation as text. Exported for tests. */
export const write = (eq) => (Object.keys(eq).length ? `${side(eq, -1)} → ${side(eq, 1)}` : 'everything cancels');
const kJ = (v) => `${v > 0 ? '+' : ''}${num(v, 1)} kJ`;
const TONES = ['stroke-warning-400 fill-warning-400', 'stroke-info-400 fill-info-400', 'stroke-success-400 fill-success-400'];

export default function HessLab() {
  const [id, setId] = useState('co');
  const puzzle = PUZZLES.find((x) => x.id === id);
  const [f, setF] = useState([1, 1]);
  const sum = addSteps(puzzle.steps, f);
  const ok = sameEq(sum.eq, puzzle.target);
  const change = (i, v) => setF(f.map((x, k) => (k === i ? v : x)));
  const levels = [0];
  puzzle.steps.forEach((s, i) => levels.push(levels[i] + s.dH * f[i]));
  const top = Math.max(...levels);
  const low = Math.min(...levels);
  const pad = Math.max(60, (top - low) * 0.18);
  const p = makePlot([0, 10], [low - pad, top + pad], 320, 200);
  const w = 7.4 / puzzle.steps.length;
  const Arrow = ({ x, a, b, tone }) => {
    if (Math.abs(a - b) < 1e-9) return null;
    const s = b > a ? 1 : -1;
    return (
      <g className={tone}>
        <line x1={p.X(x)} x2={p.X(x)} y1={p.Y(a)} y2={p.Y(b) + 6 * s} strokeWidth="2.5" />
        <path strokeWidth="0" d={`M${p.X(x) - 5} ${p.Y(b) + 8 * s} L${p.X(x)} ${p.Y(b)} L${p.X(x) + 5} ${p.Y(b) + 8 * s} Z`} />
      </g>
    );
  };
  return (
    <SimCard title="Build a reaction from steps">
      <Picker label="Product to make" list={PUZZLES} id={id} onPick={(v) => { setId(v); setF(PUZZLES.find((x) => x.id === v).steps.map(() => 1)); }} />
      <p className="text-body-sm text-content-secondary">Goal</p>
      <p className="mb-3 font-semibold text-content-primary">{write(puzzle.target)}</p>
      <div className="space-y-2">
        {puzzle.steps.map((s, i) => {
          const eq = addSteps([s], [f[i]]).eq;
          const n = Math.abs(f[i]);
          return (
            <div key={write(s.eq)} className="p-3 rounded border border-border bg-base-900">
              <p className="text-body-sm text-content-primary">{write(eq)}</p>
              <p className="text-body-sm text-content-secondary">ΔH = {kJ(s.dH * f[i])}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" aria-pressed={f[i] < 0} className={btn(f[i] < 0)} onClick={() => change(i, -f[i])}>Reverse</button>
                <button type="button" aria-pressed={n === 2} className={btn(n === 2)} onClick={() => change(i, f[i] * (n === 2 ? 0.5 : 2))}>Multiply by 2</button>
              </div>
            </div>
          );
        })}
      </div>
      <Plot p={p} xName="" yName="enthalpy (kJ)" xFmt={() => ''} label={`The steps add to ${kJ(sum.dH)}`}>
        {levels.map((v, i) => <line key={i} x1={p.X(0.4 + i * w)} x2={p.X(1.2 + i * w)} y1={p.Y(v)} y2={p.Y(v)} strokeWidth="3" className="stroke-content-primary" />)}
        {puzzle.steps.map((s, i) => <Arrow key={i} x={0.8 + (i + 0.5) * w} a={levels[i]} b={levels[i + 1]} tone={TONES[i]} />)}
        {puzzle.steps.map((s, i) => <line key={i} x1={p.X(1.2 + i * w)} x2={p.X(0.8 + (i + 0.5) * w)} y1={p.Y(levels[i])} y2={p.Y(levels[i])} strokeWidth="1" strokeDasharray="3 3" className="stroke-content-muted" />)}
        {puzzle.steps.map((s, i) => <line key={i} x1={p.X(0.8 + (i + 0.5) * w)} x2={p.X(0.4 + (i + 1) * w)} y1={p.Y(levels[i + 1])} y2={p.Y(levels[i + 1])} strokeWidth="1" strokeDasharray="3 3" className="stroke-content-muted" />)}
        {ok && <Arrow x={9.3} a={0} b={sum.dH} tone="stroke-primary-400 fill-primary-400" />}
      </Plot>
      <Readout rows={[['Sum of the steps', write(sum.eq)], ['Total ΔH', kJ(sum.dH)]]}>
        <p>{ok
          ? 'The steps add up to the goal, so their ΔH values add up too. The last arrow is the direct path. Both paths end at the same level.'
          : 'This isn’t the goal yet. Compare it with the goal, one substance at a time. Is each one on the correct side, with the correct number?'}</p>
      </Readout>
    </SimCard>
  );
}
