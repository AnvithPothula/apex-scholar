import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// Heating curves, AP Chemistry 6.5. Rebuilt from Dan McCreary's "Interactive Heating Curve
// Simulator" MicroSim (Chemistry, CC BY-NC-SA 4.0), for one mole of each substance.
// c: solid, liquid, gas in J/(g·°C); fus and vap in kJ/mol. Rounded reference values.
export const SUBSTANCES = [
  { id: 'water', label: 'Water', M: 18.02, melt: 0, boil: 100, c: [2.09, 4.18, 2.0], fus: 6.01, vap: 40.7 },
  { id: 'ethanol', label: 'Ethanol', M: 46.07, melt: -114, boil: 78, c: [2.42, 2.44, 1.42], fus: 4.93, vap: 38.6 },
  { id: 'benzene', label: 'Benzene', M: 78.11, melt: 5.5, boil: 80.1, c: [1.51, 1.74, 1.06], fus: 9.87, vap: 30.7 },
];
export const MARGIN = 30; // start this far below melting and stop this far above boiling

/** The five parts of the curve for 1 mol, with their heats in kJ. Exported for tests. */
export function parts({ M, melt, boil, c, fus, vap }) {
  const warm = (k, dT) => (M * c[k] * dT) / 1000;
  let q = 0;
  return [
    { name: 'Solid warming', from: melt - MARGIN, to: melt, heat: warm(0, MARGIN), use: 'q = mcΔT, with c of the solid', phase: 'solid' },
    { name: 'Melting', from: melt, to: melt, heat: fus, use: 'q = nΔH of fusion', phase: 'solid and liquid' },
    { name: 'Liquid warming', from: melt, to: boil, heat: warm(1, boil - melt), use: 'q = mcΔT, with c of the liquid', phase: 'liquid' },
    { name: 'Boiling', from: boil, to: boil, heat: vap, use: 'q = nΔH of vaporization', phase: 'liquid and gas' },
    { name: 'Gas warming', from: boil, to: boil + MARGIN, heat: warm(2, MARGIN), use: 'q = mcΔT, with c of the gas', phase: 'gas' },
  ].map((x) => { const start = q; q += x.heat; return { ...x, start, end: q }; });
}
/** Where a substance is after q kJ. Exported for tests. */
export function at(list, q) {
  const s = list.find((x) => q <= x.end) || list[list.length - 1];
  const f = Math.min(1, Math.max(0, (q - s.start) / s.heat));
  return { ...s, f, T: s.from + f * (s.to - s.from) };
}

export default function HeatingLab() {
  const [id, setId] = useState('water');
  const [share, setShare] = useState(12); // percent of the total heat
  const play = usePlay(share, setShare, { min: 0, max: 100, seconds: 9 });
  const sub = SUBSTANCES.find((s) => s.id === id);
  const list = parts(sub);
  const total = list[4].end;
  const q = (share / 100) * total;
  const now = at(list, q);
  const flat = now.from === now.to;
  const p = makePlot([-0.04 * total, total * 1.03], [sub.melt - MARGIN - 25, sub.boil + MARGIN + 25], 320, 230);
  return (
    <SimCard title="Heating curve">
      <Picker label="Substance" list={SUBSTANCES} id={id} onPick={(v) => { play.stop(); setId(v); }} />
      <Plot p={p} xName="heat added (kJ)" yName="temperature (°C)" label={`Heating curve of ${sub.label}. After ${num(q, 1)} kilojoules it is at ${num(now.T, 0)} degrees: ${now.phase}`}>
        <path d={curve(p, (x) => at(list, x).T, [0, total])} fill="none" strokeWidth="2" className="stroke-content-muted" opacity="0.6" />
        <path d={curve(p, (x) => at(list, x).T, [0, Math.max(q, 0.01)])} fill="none" strokeWidth="3" className="stroke-primary-400" />
        <circle cx={p.X(q)} cy={p.Y(now.T)} r="5.5" className="fill-warning-400" />
      </Plot>
      <div className="flex h-5 mt-3 rounded overflow-hidden border border-border" role="img" aria-label="Phase of the sample">
        {(() => {
          const mixOf = { solid: [1, 0, 0], liquid: [0, 1, 0], gas: [0, 0, 1], 'solid and liquid': [1 - now.f, now.f, 0], 'liquid and gas': [0, 1 - now.f, now.f] }[now.phase];
          return ['bg-content-secondary', 'bg-info-400', 'bg-warning-400'].map((tone, i) => <span key={tone} className={tone} style={{ width: `${mixOf[i] * 100}%` }} />);
        })()}
      </div>
      <p className="mt-1 text-body-sm text-content-secondary">
        <span className="inline-block w-2.5 h-2.5 rounded-sm bg-content-secondary mr-1" />solid <span className="inline-block w-2.5 h-2.5 rounded-sm bg-info-400 ml-2 mr-1" />liquid <span className="inline-block w-2.5 h-2.5 rounded-sm bg-warning-400 ml-2 mr-1" />gas
      </p>
      <Slider label="Heat added" value={share} text={`${num(q, 1)} kJ`} play={play} min={0} max={100} step={0.5} onChange={setShare} />
      <Readout playing={play.playing} rows={[
        ['Temperature', `${num(now.T, 0)} °C`],
        ['Now', now.name.toLowerCase()],
        ['Heat for this part', `${num(now.heat)} kJ`],
        ['Use', now.use],
      ]}>
        <p>{flat
          ? 'The temperature stays the same. The energy separates the particles instead of speeding them up.'
          : 'The temperature rises. The particles’ average kinetic energy is going up.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">One mole at constant pressure. Boiling takes the most energy, because the particles must be separated almost completely.</p>
    </SimCard>
  );
}
