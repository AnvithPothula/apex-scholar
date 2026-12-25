import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// Shipping a crop to market before and after the canals, APUSH 4.5. Original
// to Apex. The rates are round numbers that match the fall from about $100 to
// about $10 a ton between Buffalo and New York City (New York State Museum).

export const ROUTES = [
  { id: 'wagon', label: 'Wagon road', rate: 0.25, miles: 25 },
  { id: 'canal', label: 'Canal boat', rate: 0.02, miles: 50 },
];

/** Cost, what is left, days, and the farthest trip that still pays. Exported for tests. */
export function freight({ route, miles, value }) {
  const r = ROUTES.find((x) => x.id === route);
  const cost = r.rate * miles;
  return { cost, left: value - cost, days: miles / r.miles, reach: value / r.rate };
}

const usd = (v) => `$${Number.isInteger(Number(v.toFixed(2))) ? num(v) : v.toFixed(2)}`;
const p = makePlot([-38, 520], [-14, 134], 320, 220);

export default function FreightLab() {
  const [route, setRoute] = useState('wagon');
  const [miles, setMiles] = useState(400);
  const [value, setValue] = useState(35);
  const r = freight({ route, miles, value });
  const pays = r.left > 0;
  return (
    <SimCard title="ship a ton to market">
      <Picker label="Route" list={ROUTES} id={route} onPick={setRoute} />
      <Plot p={p} size="max-w-lg" xName="miles" yName="$ per ton" label={`Shipping ${miles} miles costs ${usd(r.cost)} a ton; the crop is worth $${value}`}>
        <line x1={p.X(0)} x2={p.X(510)} y1={p.Y(value)} y2={p.Y(value)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />
        {ROUTES.map((x) => (
          <line key={x.id} x1={p.X(0)} y1={p.Y(0)} x2={p.X(500)} y2={p.Y(x.rate * 500)} strokeWidth={x.id === route ? 3 : 1.75} opacity={x.id === route ? 1 : 0.45} className={x.id === 'wagon' ? 'stroke-info-400' : 'stroke-primary-400'} />
        ))}
        <circle cx={p.X(miles)} cy={p.Y(r.cost)} r="6" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-info-400', 'cost by wagon'], ['bg-primary-400', 'cost by canal'], ['bg-warning-400', 'value of the crop']]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Distance to market" value={miles} text={`${miles} miles`} min={10} max={500} step={10} onChange={setMiles} />
        <Slider label="Value of the crop" value={value} text={`$${value} a ton`} min={10} max={120} step={5} onChange={setValue} />
      </div>
      <Readout rows={[
        ['Shipping cost', `${usd(r.cost)} a ton`],
        [r.left < 0 ? 'Loss' : 'Left for the farmer', `${usd(Math.abs(r.left))} a ton`],
        ['Travel time', r.days < 1.5 ? 'about a day' : `about ${num(r.days, 0)} days`],
        ['Farthest trip that pays', r.reach > 500 ? 'more than 500 miles' : `under ${num(r.reach, 0)} miles`],
      ]}>
        <p>{pays
          ? 'The crop is worth more than the trip costs, so there is something left for the farmer. The more that is left, the more reason to grow extra and sell it in a distant city.'
          : 'The trip uses up everything the crop is worth. A farm this far away grows food for itself and its neighbors instead of for distant markets.'}</p>
      </Readout>
      <p className="text-caption text-content-muted mt-2">Round numbers based on the fall from about $100 to $10 a ton between Buffalo and New York City.</p>
    </SimCard>
  );
}
