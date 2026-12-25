import React, { useState } from 'react';
import { curve, Legend, makePlot, Plot, Readout, SimCard, Slider } from './plot';
import { money, shortMoney } from './PricingLab';

const MOST = 1000;

/** `units` is the fewest whole units that cover every cost, or null when each unit loses money or earns nothing. */
export function breakEven({ fixed, variable, price }) {
  return price > variable ? Math.ceil(fixed / (price - variable)) : null;
}
export const profitAt = ({ fixed, variable, price }, units) => units * (price - variable) - fixed;

/** A candle maker's month: fixed costs, variable cost and price decide how many it must sell. */
export default function BreakEvenLab() {
  const [v, setV] = useState({ fixed: 3000, variable: 6, price: 16 });
  const [units, setUnits] = useState(200);
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const even = breakEven(v);
  const profit = profitAt(v, units);
  const p = makePlot([0, MOST], [0, 16000]);
  const cost = (n) => v.fixed + v.variable * n;
  return (
    <SimCard title="Find the break-even point">
      <p className="text-body-sm text-content-secondary mb-3">A candle business pays rent, insurance and salaries every month, plus wax and jars for each candle.</p>
      <Plot p={p} label={`Revenue and total cost against candles sold. ${even ? `They meet at ${even} candles.` : 'Revenue never catches up with cost.'}`}
        xName="candles sold" yName="per month" yFmt={shortMoney}>
        <line x1="0" x2={p.w} y1={p.Y(v.fixed)} y2={p.Y(v.fixed)} strokeWidth="2" strokeDasharray="5 4" className="stroke-content-muted" />
        <path d={curve(p, cost)} fill="none" strokeWidth="2.5" className="stroke-error-400" />
        <path d={curve(p, (n) => v.price * n)} fill="none" strokeWidth="2.5" className="stroke-success-400" />
        <line x1={p.X(units)} x2={p.X(units)} y1="0" y2={p.h} strokeDasharray="2 4" className="stroke-content-muted" />
        {even && even <= MOST && <circle cx={p.X(v.fixed / (v.price - v.variable))} cy={p.Y(v.price * (v.fixed / (v.price - v.variable)))} r="6" strokeWidth="2.5" className="fill-base-850 stroke-content-primary" />}
      </Plot>
      <Legend items={[['bg-success-400', 'revenue'], ['bg-error-400', 'total cost'], ['bg-content-muted', 'fixed cost']]} />
      <Slider label="Fixed costs a month" value={v.fixed} text={money(v.fixed)} min={500} max={6000} step={100} onChange={set('fixed')} />
      <Slider label="Variable cost per candle" value={v.variable} text={money(v.variable)} min={2} max={15} step={1} onChange={set('variable')} />
      <Slider label="Price" value={v.price} text={money(v.price)} min={5} max={30} step={1} onChange={set('price')} />
      <Slider label="Candles sold" value={units} text={units.toLocaleString('en-US')} min={0} max={MOST} step={10} onChange={setUnits} />
      <Readout rows={[['Each candle adds', `${money(v.price)} − ${money(v.variable)} = ${money(v.price - v.variable)}`], ['Break-even', even ? `${even.toLocaleString('en-US')} candles` : 'Never'], ['Revenue', money(v.price * units)], ['Total cost', money(cost(units))], [profit < 0 ? 'Loss' : 'Profit', money(profit)]]}>
        <p>{!even ? 'Each candle brings in no more than it costs to make, so selling more never covers the fixed costs.'
          : even > MOST ? 'The break-even point is past the edge of this graph. Raise the price or cut a cost to bring it back.'
            : profit < 0 ? `Sell ${(even - units).toLocaleString('en-US')} more to cover every cost. Until then, the business needs cash from somewhere else.`
              : units === even ? 'Every cost is covered. From here, each candle adds to profit.'
                : `Every cost is covered, and each extra candle adds ${money(v.price - v.variable)} of profit.`}</p>
      </Readout>
    </SimCard>
  );
}
