import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Why silver flowed to China, AP World 4.5. Original to Apex. Around 1600 an
// ounce of gold bought about 12 ounces of silver in Spain and about 6 in China.

/** Start with 100 oz of gold in Europe, carry it to China as silver, buy gold there. Exported for tests. */
export function silverTrade({ europe, china, cost }) {
  const silver = 100 * europe;
  const gold = (silver / china) * (1 - cost / 100);
  return { silver, gold, gain: gold - 100 };
}

const p = makePlot([2.6, 14.8], [-26, 265], 320, 220);

export default function SilverLab() {
  const [europe, setEurope] = useState(12);
  const [china, setChina] = useState(6);
  const [cost, setCost] = useState(20);
  const r = silverTrade({ europe, china, cost });
  const y = (c) => silverTrade({ europe, china: c, cost }).gold;
  return (
    <SimCard title="follow the silver">
      <Plot p={p} size="max-w-lg" xName="silver per oz of gold in China" yName="oz of gold" label={`100 ounces of gold becomes ${num(r.gold, 0)} ounces after trading silver in China`}>
        <line x1={p.X(3.2)} x2={p.X(14.6)} y1={p.Y(100)} y2={p.Y(100)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />
        <path d={curve(p, y, [4, 14])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <circle cx={p.X(china)} cy={p.Y(Math.min(262, r.gold))} r="6" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', 'gold you end with'], ['bg-warning-400', 'gold you started with (100 oz)']]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="In China, 1 oz of gold buys" value={china} text={`${china} oz of silver`} min={5} max={14} step={1} onChange={setChina} />
        <Slider label="In Europe, 1 oz of gold buys" value={europe} text={`${europe} oz of silver`} min={10} max={14} step={1} onChange={setEurope} />
        <Slider label="Cost of the voyage" value={cost} text={`${cost}%`} min={0} max={50} step={5} onChange={setCost} />
      </div>
      <Readout rows={[
        ['1. Trade 100 oz of gold in Europe', `${num(r.silver, 0)} oz of silver`],
        ['2. Ship it and buy gold in China', `${num(r.gold, 0)} oz of gold`],
        [r.gain < 0 ? 'Loss' : 'Profit', `${num(Math.abs(r.gain), 0)} oz of gold`],
      ]}>
        <p>{r.gain >= 0.5
          ? 'Silver buys more in China than in Europe, so merchants keep sending it there. As more silver arrives, it gets cheaper in China: move the first slider right and watch the profit shrink.'
          : 'The prices are too close to pay for the voyage. This is what happens as silver pours in: the gap closes and the easy profit ends.'}</p>
      </Readout>
      <p className="text-caption text-content-muted mt-2">Around 1600 the rates were roughly 12 in Spain and 6 in China. The voyage cost is a made-up number.</p>
    </SimCard>
  );
}
