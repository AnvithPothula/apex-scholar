import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Moles during a titration, up to and past the equivalence point, AP Chemistry 4.6. Original to Apex.

const ACIDS = [
  { id: 'hcl', label: 'HCl (1 H⁺ each)', name: 'HCl', eq: 'HCl + NaOH → NaCl + H₂O', per: 1 },
  { id: 'oxalic', label: 'H₂C₂O₄ (2 H⁺ each)', name: 'H₂C₂O₄', eq: 'H₂C₂O₄ + 2NaOH → Na₂C₂O₄ + 2H₂O', per: 2 },
];
const FLASK = 20; // mL of acid
const BASE = 0.2; // mol/L of NaOH
export const MAX = 60;

/** Millimoles in the flask after `v` mL of base, for acid of `c` mol/L giving `per` H⁺ each. Exported for tests. */
export function titrate(c, per, v) {
  const acid = c * FLASK;
  const base = BASE * v;
  const end = (acid * per) / BASE;
  return { acid, base, end, acidLeft: Math.max(0, acid - base / per), baseLeft: Math.max(0, base - acid * per), done: Math.abs(v - end) < 0.01 };
}

const p = makePlot([-6, 64], [-0.6, 5.6], 320, 200);

export default function TitrationLab() {
  const [id, setId] = useState('hcl');
  const [c, setC] = useState(0.15);
  const [v, setV] = useState(0);
  const play = usePlay(v, setV, { min: 0, max: MAX, seconds: 8 });
  const { name, eq, per } = ACIDS.find((x) => x.id === id);
  const r = titrate(c, per, v);
  const past = v > r.end - 0.01;
  const drop = (v / MAX) * 74;
  return (
    <SimCard title="titrate an acid">
      <Picker label="Acid in the flask" list={ACIDS} id={id} onPick={(k) => { setId(k); play.stop(); setV(0); }} />
      <p className="text-center text-body-sm font-semibold text-content-primary mb-2">{eq}</p>
      <div className="grid wide:grid-cols-[9rem_1fr] gap-3 items-center">
        <svg viewBox="0 0 130 190" className="h-44 mx-auto block" role="img" aria-label={`${num(v, 1)} mL of base added. The flask is ${past ? 'pink' : 'colorless'}.`}>
          <rect x="57" y={8 + drop} width="16" height={78 - drop} className="fill-info-500" opacity="0.7" />
          <path d="M57 4V88L63 98V108H67V98L73 88V4" fill="none" strokeWidth="2" className="stroke-content-secondary" />
          <text x="80" y="30" fontSize="13" className="fill-content-secondary">NaOH</text>
          <text x="80" y="46" fontSize="13" className="fill-content-secondary">0.200 M</text>
          <path d={`M${40 - (v / MAX) * -8} ${150 - (v / MAX) * 14}H${90 - (v / MAX) * 8}L106 178Q108 184 100 184H30Q22 184 24 178Z`} className={past ? 'fill-error-400' : 'fill-base-750'} opacity={past ? 0.75 : 1} />
          <path d="M55 114V130L24 178Q22 184 30 184H100Q108 184 106 178L75 130V114" fill="none" strokeWidth="2" className="stroke-content-secondary" />
          <text x="65" y="173" textAnchor="middle" fontSize="13" className="fill-content-primary">{name}</text>
        </svg>
        <div>
          <Plot p={p} xName="" yName="mmol in the flask" label={`${num(r.acidLeft)} mmol of acid left and ${num(r.baseLeft)} mmol of extra base`}>
            <line x1={p.X(r.end)} x2={p.X(r.end)} y1={p.Y(5)} y2={p.Y(0)} strokeDasharray="4 4" className="stroke-content-muted" />
            <line x1={p.X(0)} y1={p.Y(r.acid)} x2={p.X(r.end)} y2={p.Y(0)} strokeWidth="2.75" className="stroke-primary-400" />
            <line x1={p.X(r.end)} y1={p.Y(0)} x2={p.X(MAX)} y2={p.Y(BASE * (MAX - r.end))} strokeWidth="2.75" className="stroke-warning-400" />
            <circle cx={p.X(v)} cy={p.Y(past ? r.baseLeft : r.acidLeft)} r="6" className="fill-content-primary" />
          </Plot>
          <Legend items={[['bg-primary-400', 'acid left'], ['bg-warning-400', 'extra base'], ['bg-content-muted', 'equivalence']]} />
        </div>
      </div>
      <Slider label="Base added (across)" value={v} text={`${num(v, 1)} mL`} play={play} min={0} max={MAX} step={0.5} onChange={setV} />
      <Slider label={`Concentration of ${name}`} value={c} text={`${c.toFixed(2)} M`} min={0.05} max={0.25} step={0.05} onChange={setC} />
      <Readout playing={play.playing} rows={[
        ['Acid at the start', `20.0 mL × ${c.toFixed(2)} M = ${num(r.acid)} mmol`],
        ['Base added', `${num(v, 1)} mL × 0.200 M = ${num(r.base)} mmol`],
        ['Acid left', `${num(r.acidLeft)} mmol`],
        ['Equivalence point', `${num(r.end, 1)} mL`],
      ]}>
        <p>{r.done
          ? `This is the equivalence point. ${num(r.base)} mmol of base has reacted with exactly ${num(r.acid)} mmol of acid${per === 2 ? ', because each acid molecule needs two OH⁻' : ''}.`
          : past
            ? 'Past the equivalence point. The acid is gone and base builds up, so the indicator stays pink.'
            : 'Every bit of base that you add is used up by the acid. The indicator stays colorless.'}</p>
      </Readout>
    </SimCard>
  );
}
