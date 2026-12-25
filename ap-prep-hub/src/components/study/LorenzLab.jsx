import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, useSmooth } from './plot';

// Reading a Lorenz curve and Gini coefficient, AP Micro 6.5. The CED leaves
// out drawing the curve and calculating the coefficient, so the sim does both
// and the student reads them. Original to Apex; made-up incomes.

export const TAXES = [
  { id: 'none', label: 'No tax', rate: () => 0 },
  { id: 'proportional', label: 'Proportional tax', rate: () => 0.2 },
  // y = income compared with the average. Both keep people in the same order.
  { id: 'progressive', label: 'Progressive tax', rate: (y) => (0.5 * y) / (y + 1) },
  { id: 'regressive', label: 'Regressive tax', rate: (y) => 0.35 / (y + 1) },
];

/** Income shares of the five fifths, the Lorenz points and the Gini coefficient. Exported for tests. */
export function lorenz({ k, tax = 'none' }) {
  const { rate } = TAXES.find((t) => t.id === tax);
  const before = [1, 2, 3, 4, 5].map((i) => (i / 5) ** k - ((i - 1) / 5) ** k);
  const rates = before.map((s) => rate(s * 5));
  const after = before.map((s, i) => s * (1 - rates[i]));
  const total = after.reduce((a, b) => a + b, 0);
  const shares = after.map((s) => s / total);
  const points = shares.reduce((a, s) => [...a, a[a.length - 1] + s], [0]);
  const gini = 1 - points.slice(1).reduce((a, y, i) => a + (y + points[i]) / 5, 0);
  return { shares, rates, points, gini };
}

const p = makePlot([-14, 104], [-12, 106], 300, 270);
const path = (pts) => pts.map((y, i) => `${i ? 'L' : 'M'}${p.X(i * 20).toFixed(1)},${p.Y(y * 100).toFixed(1)}`).join('');
const pct = (v) => `${num(v * 100, 0)}%`;

export default function LorenzLab() {
  const [k, setK] = useState(2);
  const [tax, setTax] = useState('none');
  const r = lorenz({ k, tax });
  const base = lorenz({ k });
  const shown = Object.values(useSmooth({ ...r.points }));
  const change = r.gini - base.gini;
  return (
    <SimCard title="lorenz curve">
      <Picker label="Tax" list={TAXES} id={tax} onPick={setTax} />
      <Plot p={p} size="max-w-sm" xName="% of people" yName="% of income" label={`Lorenz curve with Gini coefficient ${num(r.gini)}; the top fifth has ${pct(r.shares[4])} of income`}>
        <path d={`${path(shown)}Z`} opacity="0.3" className="fill-warning-500" />
        <line x1={p.X(0)} y1={p.Y(0)} x2={p.X(100)} y2={p.Y(100)} strokeWidth="2" className="stroke-success-400" />
        {tax !== 'none' && <path d={path(base.points)} fill="none" strokeWidth="2" strokeDasharray="3 4" className="stroke-content-muted" />}
        <path d={path(shown)} fill="none" strokeWidth="3" className="stroke-warning-400" />
        {shown.map((y, i) => <circle key={i} cx={p.X(i * 20)} cy={p.Y(y * 100)} r="3" className="fill-warning-400" />)}
      </Plot>
      <Legend items={[['bg-success-400', 'perfect equality'], ['bg-warning-400', tax === 'none' ? 'Lorenz curve' : 'after the tax'], ...(tax === 'none' ? [] : [['bg-content-muted', 'before the tax']])]} />
      <Slider label="Inequality before tax" value={k} text={k === 1 ? 'none' : k < 2 ? 'low' : k < 3 ? 'medium' : 'high'} min={1} max={4} step={0.25} onChange={setK} />
      <Readout rows={[
        ['Gini coefficient', num(r.gini)],
        ['Income share, poorest fifth', pct(r.shares[0])],
        ['Income share, richest fifth', pct(r.shares[4])],
        ...(tax === 'none' ? [] : [['Tax rate, poorest and richest fifth', `${pct(r.rates[0])}, ${pct(r.rates[4])}`]]),
      ]}>
        <p>{k === 1 ? 'Every fifth earns the same, so the Lorenz curve lies on the line of equality and the Gini coefficient is 0.'
          : tax === 'none' ? 'The further the curve bows away from the line of equality, the higher the Gini coefficient.'
            : tax === 'proportional' ? 'Everyone pays the same share of income, so income shares don’t change and the curve stays put.'
              : change < 0 ? 'Higher incomes pay a larger share, so the curve moves toward equality and the Gini coefficient falls.'
                : 'Lower incomes pay a larger share, so the curve moves away from equality and the Gini coefficient rises.'}</p>
      </Readout>
    </SimCard>
  );
}
