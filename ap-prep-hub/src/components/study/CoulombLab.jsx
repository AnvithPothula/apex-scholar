import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, usePlay } from './plot';

// Two point charges: the force between them and their potential energy, against distance. AP Physics 2 and C: E&M.
// The charge and distance sliders with a 1/r² graph follow Dan McCreary's "Coulomb's Law" MicroSim (CC BY-NC-SA 4.0).
const K = 9e9;
/** Force size in N; charges in μC, r in m. Exported for tests. */
export const coulomb = (q1, q2, r) => (K * Math.abs(q1 * q2) * 1e-12) / r ** 2;
/** Potential energy in J, with its sign. Exported for tests. */
export const pairEnergy = (q1, q2, r) => (K * q1 * q2 * 1e-12) / r;

const VIEWS = [{ id: 'force', label: 'Force' }, { id: 'energy', label: 'Potential energy' }];
const START = { q1: 4, q2: -3, r: 0.4 };
const signed = (q) => `${q > 0 ? '+' : ''}${num(q)} μC`;
const tone = (q) => (q > 0 ? 'fill-error-400' : q < 0 ? 'fill-info-400' : 'fill-base-750');

export default function CoulombLab({ preset }) {
  const [view, setView] = useState(preset === 'energy' ? 'energy' : 'force');
  const [q1, setQ1] = useState(START.q1);
  const [q2, setQ2] = useState(START.q2);
  const [r, setR] = useState(START.r);
  const [mark, setMark] = useState(START);
  const play = usePlay(r, setR, { min: 0.2, max: 1, seconds: 7 });
  const F = coulomb(q1, q2, r);
  const U = pairEnergy(q1, q2, r);
  const F0 = coulomb(mark.q1, mark.q2, mark.r);
  const f = view === 'force' ? (x) => coulomb(q1, q2, x) : (x) => pairEnergy(q1, q2, x);
  const f0 = view === 'force' ? (x) => coulomb(mark.q1, mark.q2, x) : (x) => pairEnergy(mark.q1, mark.q2, x);
  const p = view === 'force' ? makePlot([-0.13, 1.12], [-0.8, 6.4], 320, 210) : makePlot([-0.13, 1.12], [-1.3, 1.3], 320, 210);
  const x1 = 160 - r * 130;
  const x2 = 160 + r * 130;
  const len = F ? 8 + 20 * Math.sqrt(F / 5.7) : 0; // square-root scale, so weak forces still show
  const pull = q1 * q2 < 0;
  const arrow = (x, dir, y = 44) => (
    <path d={`M${x} ${y} h${dir * len} m${-dir * 6} -5 l${dir * 6} 5 l${-dir * 6} 5`} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
  );
  const moved = q1 !== mark.q1 || q2 !== mark.q2 || r !== mark.r;
  return (
    <SimCard title="Two charges: force and energy">
      <Picker label="Quantity to graph" list={VIEWS} id={view} onPick={setView} />
      <svg viewBox="0 0 320 96" className="w-full max-w-md mx-auto block mt-3 rounded bg-base-900" role="img"
        aria-label={`Charges ${signed(q1)} and ${signed(q2)}, ${num(r)} meters apart, ${!F ? 'no force' : pull ? 'pulling together' : 'pushing apart'}`}>
        <line x1={x1} x2={x2} y1="70" y2="70" className="stroke-content-muted" strokeWidth="1" />
        <text x="160" y="87" textAnchor="middle" fontSize="12" className="fill-content-secondary">{num(r)} m</text>
        {F > 0 && arrow(x1 + (pull ? 11 : -11), pull ? 1 : -1, pull ? 38 : 44)}
        {F > 0 && arrow(x2 + (pull ? -11 : 11), pull ? -1 : 1, pull ? 50 : 44)}
        {[[x1, q1], [x2, q2]].map(([x, q], i) => (
          <g key={i}>
            <circle cx={x} cy="44" r="11" className={tone(q)} />
            <text x={x} y="49" textAnchor="middle" fontSize="15" fontWeight="700" className="fill-base-950">{q > 0 ? '+' : q < 0 ? '−' : ''}</text>
            <text x={x} y="24" textAnchor="middle" fontSize="12" className="fill-content-primary">{signed(q)}</text>
          </g>
        ))}
      </svg>
      <div className="mt-3">
        <Plot p={p} label={view === 'force' ? 'Force against distance' : 'Potential energy against distance'} xName="r (m)" yName={view === 'force' ? 'F (N)' : 'U (J)'}>
          {moved && <path d={curve(p, f0, [0.2, 1])} fill="none" strokeWidth="1.5" strokeDasharray="4 3" className="stroke-content-muted" />}
          <path d={curve(p, f, [0.2, 1])} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
          {moved && <circle cx={p.X(mark.r)} cy={p.Y(f0(mark.r))} r="4" className="fill-content-muted" />}
          <circle cx={p.X(r)} cy={p.Y(f(r))} r="5.5" className="fill-warning-400" />
        </Plot>
        <Legend items={[['bg-primary-400', 'these charges'], ...(moved ? [['bg-content-muted', 'marked setting']] : [])]} />
      </div>
      <Slider label="Left charge" value={q1} text={signed(q1)} onChange={setQ1} min={-5} max={5} step={1} />
      <Slider label="Right charge" value={q2} text={signed(q2)} onChange={setQ2} min={-5} max={5} step={1} />
      <Slider label="Distance" value={r} text={`${num(r)} m`} play={play} onChange={setR} min={0.2} max={1} step={0.05} />
      <Readout playing={play.playing} rows={view === 'force' ? [
        ['Force on each charge', `${num(F, F < 0.1 ? 3 : 2)} N`],
        ['Direction', !F ? 'no force' : pull ? 'attract' : 'repel'],
        ['Compared with the marked setting', F0 ? `× ${num(F / F0, 2)}` : '—'],
      ] : [
        ['Potential energy', `${num(U, Math.abs(U) < 0.1 ? 3 : 2)} J`],
        ['Work to bring them here from far away', `${num(U, Math.abs(U) < 0.1 ? 3 : 2)} J`],
        ['If you let go', !F ? 'nothing happens' : pull ? 'they move together' : 'they move apart'],
      ]}>
        <p>{!F ? 'One charge is zero, so there is no electric force and no potential energy.'
          : view === 'force' ? 'Both charges feel the same size of force, even when their charges are different.'
            : pull ? 'Opposite charges have negative potential energy. It becomes more negative as they get closer.'
              : 'Like charges have positive potential energy. It grows as you push them closer.'}</p>
      </Readout>
      <button type="button" onClick={() => setMark({ q1, q2, r })} className={`${btn(false)} mt-3`}>Mark this setting</button>
      <p className="mt-2 text-caption text-content-muted">Mark a setting, then double a charge or the distance and compare. The force arrows are longer for a stronger force, but not to scale.</p>
    </SimCard>
  );
}
