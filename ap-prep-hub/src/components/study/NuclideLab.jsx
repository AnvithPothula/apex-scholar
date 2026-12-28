import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard } from './plot';

/** Four kinds of decay and what each conserves (AP Physics 2 15.8). Original to Apex. */
export const SYMBOL = { 4: 'Be', 5: 'B', 6: 'C', 7: 'N', 8: 'O', 9: 'F', 10: 'Ne', 54: 'Xe', 55: 'Cs', 56: 'Ba', 57: 'La', 93: 'Np', 94: 'Pu', 95: 'Am', 96: 'Cm' };
export const NUCLIDES = [
  { id: 'c14', label: 'Carbon-14', name: 'Carbon-14', A: 14, Z: 6, real: 'minus' },
  { id: 'f18', label: 'Fluorine-18', name: 'Fluorine-18', A: 18, Z: 9, real: 'plus' },
  { id: 'am241', label: 'Americium-241', name: 'Americium-241', A: 241, Z: 95, real: 'alpha' },
  { id: 'ba137', label: 'Barium-137, excited', name: 'Excited barium-137', A: 137, Z: 56, real: 'gamma' },
];
/** What leaves: its nucleon number, charge and lepton number, one entry per particle. */
export const DECAYS = {
  alpha: { label: 'Alpha', out: [['α', 4, 2, 0]], says: 'Two protons and two neutrons leave together.' },
  minus: { label: 'Beta minus', out: [['e⁻', 0, -1, 1], ['ν̄', 0, 0, -1]], says: 'A neutron turns into a proton. An electron and an antineutrino leave.' },
  plus: { label: 'Beta plus', out: [['e⁺', 0, 1, -1], ['ν', 0, 0, 1]], says: 'A proton turns into a neutron. A positron and a neutrino leave.' },
  gamma: { label: 'Gamma', out: [['γ', 0, 0, 0]], says: 'The nucleus drops to a lower energy level and sends out a photon.' },
};
/** The nucleus that is left, from conservation of nucleon number and charge. */
export function decay({ A, Z }, kind) {
  const sum = (i) => DECAYS[kind].out.reduce((s, o) => s + o[i], 0);
  return { A: A - sum(1), Z: Z - sum(2) };
}

function Nucleus({ A, Z, x }) {
  const r = A > 60 ? 3.1 : 5.4;
  // protons and neutrons in a spiral, mixed evenly
  return Array.from({ length: A }, (_, i) => {
    const [d, a] = [r * 1.02 * Math.sqrt(i + 0.3), i * 2.39996];
    return <circle key={i} cx={x + d * Math.cos(a)} cy={66 + d * Math.sin(a)} r={r * 0.92} className={Math.floor(((i + 1) * Z) / A) > Math.floor((i * Z) / A) ? 'fill-error-400' : 'fill-content-muted'} />;
  });
}
function Symbol({ A, Z, name, x }) {
  return <g className="fill-content-primary"><text x={x - 3} y="142" textAnchor="end" fontSize="12">{A}</text><text x={x - 3} y="156" textAnchor="end" fontSize="12">{Z}</text><text x={x} y="153" fontSize="19">{name}</text></g>;
}

export default function NuclideLab() {
  const [id, setId] = useState('c14');
  const [kind, setKind] = useState('minus');
  const n = NUCLIDES.find((x) => x.id === id);
  const d = DECAYS[kind];
  const after = decay(n, kind);
  const real = n.real === kind;
  const signed = (v) => (v < 0 ? `(−${-v})` : `${v}`);
  const line = (i, first) => [first, ...d.out.map((o) => signed(o[i]))].join(' + ');
  return (
    <SimCard title="What does the nucleus throw out?">
      <Picker label="Nucleus" list={NUCLIDES} id={id} onPick={setId} />
      <Picker label="Decay" list={Object.entries(DECAYS).map(([k, v]) => ({ id: k, label: v.label }))} id={kind} onPick={setKind} />
      <svg viewBox="0 0 320 164" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`${SYMBOL[n.Z]}-${n.A} becomes ${SYMBOL[after.Z]}-${after.A} and gives off ${d.out.map((o) => o[0]).join(' and ')}`}>
        <Nucleus A={n.A} Z={n.Z} x={56} />
        <path d="M112,66h20m-7,-5l7,5l-7,5" fill="none" strokeWidth="2" className="stroke-content-secondary" />
        <Nucleus A={after.A} Z={after.Z} x={188} />
        {d.out.map(([s], i) => {
          const y = d.out.length === 1 ? 66 : 42 + i * 48;
          return <g key={s}><path d={`M246,${y}h22m-6,-4l6,4l-6,4`} fill="none" strokeWidth="2" className="stroke-warning-400" /><text x="278" y={y + 6} fontSize="18" className="fill-content-primary">{s}</text></g>;
        })}
        <Symbol A={n.A} Z={n.Z} name={`${SYMBOL[n.Z]}${n.id === 'ba137' ? '*' : ''}`} x={54} />
        <Symbol A={after.A} Z={after.Z} name={SYMBOL[after.Z]} x={186} />
      </svg>
      <Legend items={[['bg-error-400', 'proton'], ['bg-content-muted', 'neutron']]} />
      <Readout rows={[
        ['Nucleon number', `${n.A} = ${line(1, after.A)}`], ['Charge', `${n.Z} = ${line(2, after.Z)}`], ['Lepton number', `0 = ${line(3, 0)}`],
      ]}>
        <p>{d.says}</p>
        <p>{real ? `This is how ${n.name.toLowerCase()} really decays.` : `The numbers balance, but ${n.name.toLowerCase()} doesn’t decay this way. The isotope decides which kind of decay happens.`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">You don’t have to memorize which isotope does what. You do have to complete the equation.</p>
    </SimCard>
  );
}
