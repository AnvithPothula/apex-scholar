import React, { useState } from 'react';
import { curve, Legend, makePlot, num, Picker, Plot, Readout, SimCard, Slider, useSmooth } from './plot';

export const RIVAL = 20;
const START = 1000; // bottles a month when the price matches rivals
export const PRODUCTS = {
  plain: { label: 'Plain bottle', lost: 80, about: 'It looks like every rival bottle, so customers switch as soon as another is cheaper.' },
  unique: { label: 'Unique bottle', lost: 20, worth: 36, about: 'It keeps drinks cold for two days, and no rival does. Customers think it is worth about $36.' },
};
const LIST = Object.entries(PRODUCTS).map(([id, p]) => ({ id, label: p.label }));

/** Dollars with a real minus sign: −$1,200. */
export const money = (v, d = 0) => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;

/** An axis number: $800, $2.5k, $1.5M. */
export const shortMoney = (v) => {
  const a = Math.abs(v);
  if (a < 1000) return money(v);
  return `${v < 0 ? '−' : ''}$${a < 1e6 ? `${num(a / 1000, 1)}k` : `${num(a / 1e6, 1)}M`}`;
};

/** One month's sales. `lost` is how many customers leave for each $1 on the price. */
export function sell(product, price, cost) {
  const units = Math.max(0, START - PRODUCTS[product].lost * (price - RIVAL));
  return { units, revenue: units * price, perUnit: price - cost, profit: units * (price - cost) };
}

/** The name of the pricing strategy a price amounts to, and what it means. */
export function strategy(product, price, cost) {
  const { worth } = PRODUCTS[product];
  if (price < cost) return ['Below cost', `Each bottle loses ${money(cost - price)}. Penetration pricing sometimes accepts that, but only until the price goes up later.`];
  if (price === cost) return ['Equal to cost', 'The price only covers the cost of each bottle, so the product earns nothing.'];
  if (price < RIVAL) return ['Below rivals', 'A price under rivals gives up profit per bottle to gain market share. If the plan is to raise it later, this is penetration pricing.'];
  if (price === RIVAL) return ['Price matching', 'This is competitive pricing: the price is set by what rivals charge.'];
  if (!worth) return ['Premium with no difference', 'Customers see nothing extra to pay for, so many buy from rivals. This business has little pricing power.'];
  if (price <= worth) return ['Premium for a difference', 'Customers will pay more than rivals charge because this bottle is worth more to them. Setting the price by that worth is value-based pricing.'];
  return ['Above its worth', 'Even a unique product has a limit. This price is more than most customers think the bottle is worth.'];
}

/** Set a price and see units, revenue and profit for an ordinary product and a highly differentiated one. */
export default function PricingLab() {
  const [product, setProduct] = useState('plain');
  const [price, setPrice] = useState(RIVAL);
  const [cost, setCost] = useState(8);
  const now = sell(product, price, cost);
  const match = sell(product, RIVAL, cost);
  const [name, note] = strategy(product, price, cost);
  const p = makePlot([0, 50], [-12000, 26000]);
  const dot = useSmooth({ x: price, revenue: now.revenue, profit: now.profit });
  const y = (v) => p.Y(Math.max(-11500, Math.min(25500, v)));
  const change = now.revenue - match.revenue;
  return (
    <SimCard title="Set the price">
      <Picker label="Product" list={LIST} id={product} onPick={setProduct} />
      <p className="text-body-sm text-content-secondary mb-3">{PRODUCTS[product].about} Rivals charge {money(RIVAL)}.</p>
      <Plot p={p} label={`Revenue and profit against price. At ${money(price)}, revenue is ${money(now.revenue)} and profit is ${money(now.profit)}.`}
        xName="price" yName="per month" xFmt={(v) => money(v)} yFmt={shortMoney}>
        <path d={curve(p, (v) => sell(product, v, cost).revenue)} fill="none" strokeWidth="2.5" className="stroke-info-400" />
        <path d={curve(p, (v) => sell(product, v, cost).profit)} fill="none" strokeWidth="2.5" className="stroke-success-400" />
        <line x1={p.X(dot.x)} x2={p.X(dot.x)} y1="0" y2={p.h} strokeDasharray="4 4" className="stroke-content-muted" />
        <circle cx={p.X(dot.x)} cy={y(dot.revenue)} r="5" className="fill-info-400" />
        <circle cx={p.X(dot.x)} cy={y(dot.profit)} r="5" className="fill-success-400" />
      </Plot>
      <Legend items={[['bg-info-400', 'revenue'], ['bg-success-400', 'profit']]} />
      <Slider label="Price" value={price} text={money(price)} min={4} max={50} step={1} onChange={setPrice} />
      <Slider label="Cost to make each bottle" value={cost} text={money(cost)} min={4} max={16} step={1} onChange={setCost} />
      <Readout rows={[['Bottles sold', now.units.toLocaleString('en-US')], ['Revenue', money(now.revenue)], ['Profit per bottle', money(now.perUnit)], ['Total profit', money(now.profit)], ['Strategy', name]]}>
        <p>{note}</p>
        {price !== RIVAL && <p>Compared with matching rivals, revenue is {change === 0 ? 'the same' : `${change > 0 ? 'up' : 'down'} ${money(Math.abs(change))}`}.</p>}
      </Readout>
    </SimCard>
  );
}
