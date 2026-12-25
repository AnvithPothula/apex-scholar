import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num, usePlay } from './plot';

// Checkpoints and cyclin level around the cell cycle (AP Bio 4.5.A, 4.6.A–B).
// Idea from the checkpoint MicroSim in Dan McCreary's "Biology: An Interactive
// Course" (CC BY-NC-SA 4.0). Phase lengths: a 24-hour cell, G1 11 h, S 8 h, G2
// 4 h, M 1 h. No cyclin–Cdk pairs are named; the CED excludes them.

export const PHASES = [
  { id: 'G₁', name: 'G₁ (growth)', from: 0, to: 11, text: 'The cell grows, does its normal job, and duplicates its organelles and cytosol.' },
  { id: 'S', name: 'S (DNA synthesis)', from: 11, to: 19, text: 'DNA replicates. Each chromosome becomes two sister chromatids joined at a centromere.' },
  { id: 'G₂', name: 'G₂ (preparation)', from: 19, to: 23, text: 'The cell makes proteins and a lot of ATP, and its centrosomes replicate.' },
  { id: 'M', name: 'M (mitosis and cytokinesis)', from: 23, to: 24, text: 'The sister chromatids separate into two nuclei, then the cytoplasm divides.' },
];
export const CHECKS = [{ id: 'G₁', at: 10.5 }, { id: 'G₂', at: 22.8 }, { id: 'M', at: 23.35 }];
export const PROBLEMS = [
  { id: 'none', label: 'All is well' },
  { id: 'no-signal', label: 'No growth signal' },
  { id: 'damage-g1', label: 'DNA damaged in G₁' },
  { id: 'damage-s', label: 'DNA copied with errors' },
  { id: 'unattached', label: 'Chromosome not on the spindle' },
];
const STOPS = { 'no-signal': 0, 'damage-g1': 0, 'damage-s': 1, unattached: 2 };

/** Where the cycle stops (hour, or null) and what becomes of the cell. Exported for tests. */
export function cycle({ problem = 'none', checkpoints = true }) {
  const caught = checkpoints && problem in STOPS ? CHECKS[STOPS[problem]] : null;
  if (caught) {
    return {
      stop: caught.at, check: caught.id, result: problem === 'no-signal' ? 'rests in G₀' : 'held at the checkpoint',
      note: {
        'no-signal': 'Without a growth signal the cell doesn’t pass the G₁ checkpoint. It leaves the cycle for G₀ and stops dividing. A signal can bring it back.',
        'damage-g1': 'The G₁ checkpoint finds the damage before the DNA is copied. The cell repairs it and goes on, or dies by apoptosis if it can’t.',
        'damage-s': 'The G₂ checkpoint finds that the DNA wasn’t copied correctly, so mitosis doesn’t start. The cell repairs it or dies by apoptosis.',
        unattached: 'The M checkpoint holds the cell in metaphase until every chromosome is attached to the spindle.',
      }[problem],
    };
  }
  return {
    stop: null, check: null, result: problem === 'none' ? 'two identical cells' : problem === 'no-signal' ? 'divides anyway' : problem === 'unattached' ? 'wrong chromosome numbers' : 'mutation passed on',
    note: {
      none: 'Every check passes, so the cell divides into two genetically identical daughter cells.',
      'no-signal': 'The cell divides although nothing told it to. Division without a signal is one feature of cancer.',
      'damage-g1': 'Nothing stops the cell, so the damaged DNA is copied and both daughter cells can inherit the mutation. As mutations add up, cancer can develop.',
      'damage-s': 'Nothing stops the cell, so the copying error goes to a daughter cell. As mutations add up, cancer can develop.',
      unattached: 'Anaphase starts too early. One daughter cell gets an extra chromosome, and the other is missing one.',
    }[problem],
  };
}

/** Level (0–1) of a cyclin that starts mitosis: builds through interphase, destroyed during M. */
export const cyclin = (h) => (h < 11 ? 0.05 : h < 23 ? 0.05 + 0.95 * ((h - 11) / 12) ** 1.6 : Math.max(0.05, 1 - 1.9 * Math.max(0, h - 23.4)));

const FILL = { 'G₁': 'fill-success-500', S: 'fill-info-500', 'G₂': 'fill-warning-500', M: 'fill-error-500' };
// On the ring M is drawn wider than its real 1 h so it can be seen.
const WIDTH = [40, 27, 18, 15];
const START = [0, 40, 67, 85];
const turn = (h) => { const i = PHASES.findIndex((q) => h < q.to) === -1 ? 3 : PHASES.findIndex((q) => h < q.to); const q = PHASES[i]; return ((START[i] + (WIDTH[i] * (h - q.from)) / (q.to - q.from)) / 100) * 2 * Math.PI; };
const at = (a, r) => [120 + r * Math.sin(a), 112 - r * Math.cos(a)];
const arc = (i) => {
  const a = (START[i] / 100) * 2 * Math.PI + 0.02; const b = ((START[i] + WIDTH[i]) / 100) * 2 * Math.PI - 0.02;
  const f = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M${f(at(a, 86))}A86 86 0 0 1 ${f(at(b, 86))}L${f(at(b, 58))}A58 58 0 0 0 ${f(at(a, 58))}Z`;
};

export default function CellCycleLab({ preset = 'none' }) {
  const [problem, setProblem] = useState(PROBLEMS.some((q) => q.id === preset) ? preset : 'none');
  const [checkpoints, setCheckpoints] = useState(true);
  const [raw, setH] = useState(3);
  const c = cycle({ problem, checkpoints });
  const max = c.stop ?? 24;
  const h = Math.min(raw, max);
  const play = usePlay(h, setH, { min: 0, max, seconds: 8 });
  const phase = PHASES.find((q) => h < q.to) || PHASES[3];
  const done = h >= max;
  const restart = () => { play.stop(); setH(0); };
  const [mx, my] = at(turn(h), 72);
  const gx = (v) => 30 + (v / 24) * 200;
  const gy = (v) => 140 - v * 100;
  const line = Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${gx(i / 5).toFixed(1)},${gy(cyclin(i / 5)).toFixed(1)}`).join('');

  return (
    <SimCard title="cell cycle checkpoints">
      <Picker label="Condition of the cell" list={PROBLEMS} id={problem} onPick={(id) => { setProblem(id); restart(); }} />
      <div className="mb-3"><button type="button" aria-pressed={!checkpoints} className={btn(!checkpoints)} onClick={() => { setCheckpoints(!checkpoints); restart(); }}>{checkpoints ? 'Break the checkpoints' : 'Repair the checkpoints'}</button></div>
      <div className="grid wide:grid-cols-2 gap-3 items-center">
        <svg viewBox="-24 0 288 224" className="w-full max-w-xs mx-auto block" role="img" aria-label={`Cell at ${num(h, 1)} hours, in ${phase.name}${done && c.check ? `, stopped at the ${c.check} checkpoint` : ''}`}>
          {PHASES.map((q, i) => <path key={q.id} d={arc(i)} className={FILL[q.id]} opacity={phase.id === q.id ? 1 : 0.45} />)}
          {PHASES.map((q, i) => { const [x, y] = at(((START[i] + WIDTH[i] * (i === 3 ? 0.72 : 0.5)) / 100) * 2 * Math.PI, 72); return <text key={q.id} x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" className="fill-base-950">{q.id}</text>; })}
          {CHECKS.map((k) => {
            const a = turn(k.at); const [x1, y1] = at(a, 54); const [x2, y2] = at(a, 93); const [tx, ty] = at(a, 103);
            const hit = done && c.check === k.id;
            return (
              <g key={k.id}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={hit ? 6 : 4} strokeDasharray={checkpoints ? undefined : '3 4'} className={hit ? 'stroke-error-400' : checkpoints ? 'stroke-content-primary' : 'stroke-content-muted'} />
                <text x={tx} y={ty + 4} textAnchor={tx > 122 ? 'start' : 'end'} fontSize="11" className="fill-content-secondary">{k.id} check</text>
              </g>
            );
          })}
          <circle cx={mx} cy={my} r="9" strokeWidth="3" className={`fill-content-primary ${done && c.check ? 'stroke-error-500' : 'stroke-base-950'}`} />
          <text x="120" y="108" textAnchor="middle" fontSize="12" className="fill-content-secondary">hour</text>
          <text x="120" y="128" textAnchor="middle" fontSize="18" fontWeight="700" className="fill-content-primary">{num(h, 1)}</text>
        </svg>
        <svg viewBox="0 0 240 172" className="w-full max-w-xs mx-auto block" role="img" aria-label={`Cyclin level ${num(cyclin(h) * 100, 0)} percent of its peak; Cdk level constant`}>
          {PHASES.map((q) => <rect key={q.id} x={gx(q.from)} width={gx(q.to) - gx(q.from)} y="30" height="110" opacity="0.18" className={FILL[q.id]} />)}
          {PHASES.map((q) => <text key={q.id} x={(gx(q.from) + gx(q.to)) / 2} y="154" textAnchor="middle" fontSize="11" className="fill-content-secondary">{q.id}</text>)}
          <line x1={gx(0)} x2={gx(24)} y1={gy(0.55)} y2={gy(0.55)} strokeWidth="2" strokeDasharray="5 4" className="stroke-content-muted" />
          <text x={gx(0) + 4} y={gy(0.55) - 5} fontSize="11" className="fill-content-secondary">Cdk (steady)</text>
          <path d={line} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
          <text x={gx(17.2)} y={gy(0.84)} textAnchor="end" fontSize="11" className="fill-primary-400">cyclin</text>
          <circle cx={gx(h)} cy={gy(cyclin(h))} r="5" className="fill-content-primary" />
          <text x={gx(0)} y="22" fontSize="11" className="fill-content-secondary">amount in the cell</text>
        </svg>
      </div>
      <Slider label="Time in the cycle" value={h} text={`${num(h, 1)} h`} play={play} min={0} max={max} step={0.1} onChange={setH} />
      <Readout playing={play.playing} rows={[
        ['Phase', phase.name],
        ['Cyclin', `${num(cyclin(h) * 100, 0)}% of its peak`],
        ['Outcome', done ? c.result : 'still going'],
      ]}>
        <p>{done ? c.note : phase.text}</p>
      </Readout>
      <p className="text-caption text-content-muted mt-2">A 24-hour cycle. M takes about 1 hour and is drawn wider on the ring so you can see it.</p>
    </SimCard>
  );
}
