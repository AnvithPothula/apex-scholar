import React, { useState } from 'react';
import { curve, Legend, makePlot, num, Plot, Readout, SimCard, Slider } from './plot';

export const GROWTH = [
  { id: 'n', label: 'n (linear)', f: (n) => n, line: 'stroke-success-400', chip: 'bg-success-400' },
  { id: 'n2', label: 'n² (square)', f: (n) => n * n, line: 'stroke-info-400', chip: 'bg-info-400' },
  { id: '2n', label: '2ⁿ (exponential)', f: (n) => 2 ** n, line: 'stroke-error-400', chip: 'bg-error-400' },
];

/** Time for that many steps at a million steps per second, in words. */
export function duration(steps, perSecond = 1e6) {
  const s = steps / perSecond;
  const units = [[31557600 * 1e9, 'billion years'], [31557600 * 1e6, 'million years'], [31557600, 'years'], [86400, 'days'], [3600, 'hours'], [60, 'minutes'], [1, 'seconds'], [1e-3, 'milliseconds']];
  const [size, name] = units.find(([u]) => s >= u) || [1e-6, 'microseconds'];
  const v = s / size;
  if (v >= 1e6) return 'longer than the age of the universe';
  const text = num(v, v < 10 ? 1 : 0);
  return `${text} ${text === '1' && !name.includes('illion') ? name.slice(0, -1) : name}`;
}

const big = (v) => (v < 1e6 ? num(v, 0) : v < 1e9 ? `${num(v / 1e6, 1)} million` : v < 1e12 ? `${num(v / 1e9, 1)} billion` : v < 1e15 ? `${num(v / 1e12, 1)} trillion` : `about 10${String(Math.floor(Math.log10(v))).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`);

/** How the number of steps grows with the size of the input, for a reasonable and an unreasonable algorithm. */
export default function EfficiencyLab() {
  const [n, setN] = useState(10);
  const top = Math.max(n * 1.15, 6);
  const p = makePlot([0, top], [0, Math.max(top * top * 0.75, 16)]);
  return (
    <SimCard title="How fast do the steps grow?">
      <Plot p={p} label={`Steps against input size, up to n = ${n}`} xName="n" yName="steps" yFmt={(v) => num(v, 0)}>
        {GROWTH.map((g) => <path key={g.id} d={curve(p, g.f)} fill="none" strokeWidth="2.5" className={g.line} />)}
        <line x1={p.X(n)} x2={p.X(n)} y1="0" y2={p.h} strokeDasharray="4 4" className="stroke-content-muted" />
      </Plot>
      <Legend items={GROWTH.map((g) => [g.chip, g.label])} />
      <Slider label="Size of the input, n" value={n} text={String(n)} min={1} max={100} step={1} onChange={setN} />
      <Readout rows={GROWTH.map((g) => [g.label, `${big(g.f(n))} step${g.f(n) === 1 ? '' : 's'}`])}>
        <p>At a million steps per second: n takes {duration(n)}, n² takes {duration(n * n)}, and 2ⁿ takes {duration(2 ** n)}.</p>
        <p>One more item adds one step to n, but it doubles 2ⁿ.</p>
      </Readout>
    </SimCard>
  );
}
