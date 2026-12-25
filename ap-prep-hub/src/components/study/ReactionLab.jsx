import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';

// Limiting reactants with particles, AP Chemistry 4.3 and 4.5. Original to Apex.

const MOLECULES = {
  'H₂': [['H', -5, 0], ['H', 5, 0]],
  'O₂': [['O', -7, 0], ['O', 7, 0]],
  'N₂': [['N', -7, 0], ['N', 7, 0]],
  'H₂O': [['H', -9, 6], ['H', 9, 6], ['O', 0, -2]],
  'NH₃': [['H', -10, 6], ['H', 10, 6], ['H', 0, 11], ['N', 0, -2]],
  'CH₄': [['H', -9, -8], ['H', 9, -8], ['H', -9, 8], ['H', 9, 8], ['C', 0, 0]],
  'CO₂': [['O', -14, 0], ['O', 14, 0], ['C', 0, 0]],
};
const ATOM = {
  H: { r: 6, fill: 'fill-content-primary', bg: 'bg-content-primary' },
  O: { r: 8.5, fill: 'fill-error-500', bg: 'bg-error-500' },
  N: { r: 8.5, fill: 'fill-info-500', bg: 'bg-info-500' },
  C: { r: 8.5, fill: 'fill-content-disabled', bg: 'bg-content-disabled' },
};
const REACTIONS = {
  water: { label: 'Making water', eq: '2H₂ + O₂ → 2H₂O', a: ['H₂', 2], b: ['O₂', 1], out: [['H₂O', 2]] },
  ammonia: { label: 'Making ammonia', eq: 'N₂ + 3H₂ → 2NH₃', a: ['N₂', 1], b: ['H₂', 3], out: [['NH₃', 2]] },
  methane: { label: 'Burning methane', eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O', a: ['CH₄', 1], b: ['O₂', 2], out: [['CO₂', 1], ['H₂O', 2]] },
};

/** What is left after `a` and `b` molecules react completely. Exported for tests. */
export function react(id, a, b) {
  const q = REACTIONS[id];
  const [na, nb] = [a / q.a[1], b / q.b[1]];
  const times = Math.floor(Math.min(na, nb));
  return {
    times,
    before: { [q.a[0]]: a, [q.b[0]]: b },
    after: Object.fromEntries([[q.a[0], a - times * q.a[1]], [q.b[0], b - times * q.b[1]], ...q.out.map(([m, k]) => [m, k * times])]),
    limiting: na === nb ? null : na < nb ? q.a[0] : q.b[0],
  };
}

/** Atoms of each element in a mixture. Exported for tests. */
export function atoms(mix) {
  const n = {};
  Object.entries(mix).forEach(([m, k]) => MOLECULES[m].forEach(([el]) => { n[el] = (n[el] || 0) + k; }));
  return n;
}

const Box = ({ mix, title }) => {
  const list = Object.entries(mix).flatMap(([m, k]) => Array(k).fill(m));
  return (
    <div>
      <p className="text-caption text-content-muted mb-1">{title}</p>
      <svg viewBox="0 0 312 140" className="w-full block rounded border border-border-strong bg-base-900" role="img" aria-label={`${title}: ${Object.entries(mix).map(([m, k]) => `${k} ${m}`).join(', ')}`}>
        {list.map((m, i) => (
          <g key={i} transform={`translate(${26 + (i % 6) * 52} ${24 + Math.floor(i / 6) * 46}) rotate(${((i * 47) % 50) - 25})`}>
            {MOLECULES[m].map(([el, x, y], j) => <circle key={j} cx={x} cy={y} r={ATOM[el].r} strokeWidth="1" className={`${ATOM[el].fill} stroke-base-900`} />)}
          </g>
        ))}
      </svg>
    </div>
  );
};

export default function ReactionLab() {
  const [id, setId] = useState('water');
  const [a, setA] = useState(6);
  const [b, setB] = useState(2);
  const q = REACTIONS[id];
  const r = react(id, a, b);
  const count = atoms(r.before);
  const left = [q.a[0], q.b[0]].filter((m) => r.after[m]).map((m) => `${r.after[m]} ${m}`).join(' and ');
  return (
    <SimCard title="which reactant runs out?">
      <Picker label="Reaction" list={Object.entries(REACTIONS).map(([k, x]) => ({ id: k, label: x.label }))} id={id} onPick={(k) => { setId(k); setA(3 * REACTIONS[k].a[1]); setB(2 * REACTIONS[k].b[1]); }} />
      <p className="text-center text-body font-semibold text-content-primary mb-2">{q.eq}</p>
      <div className="grid wide:grid-cols-2 gap-3">
        <Box mix={r.before} title="Before" />
        <Box mix={r.after} title="After" />
      </div>
      <p className="flex flex-wrap justify-center gap-x-4 text-caption text-content-secondary mt-2">
        {Object.keys(count).map((el) => <span key={el}><span className={`inline-block w-3 h-3 rounded-full align-middle mr-1.5 ${ATOM[el].bg}`} />{el}</span>)}
      </p>
      <Slider label={`${q.a[0]} molecules`} value={a} text={String(a)} min={0} max={9 - (9 % q.a[1])} step={q.a[1]} onChange={setA} />
      <Slider label={`${q.b[0]} molecules`} value={b} text={String(b)} min={0} max={9 - (9 % q.b[1])} step={q.b[1]} onChange={setB} />
      <Readout rows={[
        ['Limiting reactant', r.limiting || 'neither'],
        ['Made', q.out.map(([m]) => `${r.after[m]} ${m}`).join(', ')],
        ['Left over', left || 'nothing'],
        ['Atoms before and after', Object.entries(count).map(([el, k]) => `${k} ${el}`).join(', ') || 'none'],
      ]}>
        <p>{r.times === 0
          ? 'Both reactants are needed, so nothing happens.'
          : !r.limiting
            ? 'The two amounts match the ratio in the equation, so both run out together.'
            : `Divide each amount by its coefficient: ${a} ÷ ${q.a[1]} for ${q.a[0]} and ${b} ÷ ${q.b[1]} for ${q.b[0]}. The smaller result is the limiting reactant. The number of atoms never changes.`}</p>
      </Readout>
    </SimCard>
  );
}
