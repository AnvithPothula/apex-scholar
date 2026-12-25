import React, { useState } from 'react';
import { Picker, Readout, SimCard, Stats, btn } from './plot';

// Horizontal and vertical integration: buy the rivals, or buy the supply chain. AP US History 6.6. Original to Apex;
// the dollar amounts are made up.
export const INDUSTRIES = [
  { id: 'steel', label: 'Steel', unit: 'ton', main: 'steel mill', stages: ['Iron mines', 'Railroads and ships', 'Steel mills', 'Sales'] },
  { id: 'oil', label: 'Oil', unit: 'barrel', main: 'refinery', stages: ['Oil wells', 'Pipelines', 'Refineries', 'Sales'] },
];
export const CORE = 2; // the stage you start in
const BASE = [12, 8, 16, 4];
const MARKUP = 1.25; // what a supplier adds when you don't own one
const PRICE = [0, 50, 54, 60, 72]; // by how many of the four mills are yours
export const FRESH = [0, 0, 1, 0];

/** `own` = how many of the four firms you hold at each stage. */
export function empire(own) {
  const cost = BASE.reduce((a, b, i) => a + b * (own[i] ? 1 : MARKUP), 0);
  const price = PRICE[own[CORE]];
  return { cost, price, profit: price - cost, share: own[CORE] * 25, links: own.filter(Boolean).length };
}

export default function TrustLab({ preset = 'steel' }) {
  const [id, setId] = useState(preset);
  const [own, setOwn] = useState(FRESH);
  const kind = INDUSTRIES.find((x) => x.id === id);
  const e = empire(own);
  // Firms are bought from the left, so tapping the third one buys up to it; tapping the last one you own sells it.
  const tap = (stage, k) => setOwn((was) => was.map((n, i) => (i === stage ? Math.max(i === CORE ? 1 : 0, n === k + 1 ? k : k + 1) : n)));
  const say = () => {
    if (e.share === 100 && e.links === 4) return 'You own every rival and every step. This is close to what the largest trusts wanted.';
    if (e.share === 100) return `Horizontal integration: every ${kind.main} is yours. With no one to undercut you, you set the price. Rockefeller’s Standard Oil came close, with about 90% of refining.`;
    if (e.links === 4) return 'Vertical integration: you own a company at every step, so no supplier takes a cut. Carnegie did this in steel.';
    if (e.share > 25) return 'You are buying rivals. Your price can rise, but you still pay suppliers.';
    if (e.links > 1) return 'You are buying suppliers. Your costs fall, but rivals keep your price down.';
    return `You own one ${kind.main}. Tap companies to buy them. Go across a row to buy rivals, or down to buy each step.`;
  };
  return (
    <SimCard title="Build a trust">
      <Picker label="Industry" list={INDUSTRIES} id={id} onPick={(x) => { setId(x); setOwn(FRESH); }} />
      <div className="space-y-3">
        {kind.stages.map((name, i) => (
          <div key={name} role="group" aria-label={name}>
            <p className="mb-1 flex justify-between text-body-sm"><span className={i === CORE ? 'font-semibold text-content-primary' : 'text-content-secondary'}>{name}</span><span className="text-content-muted">{own[i]} of 4 yours</span></p>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((k) => {
                const mine = k < own[i];
                return (
                  <button key={k} type="button" aria-pressed={mine} aria-label={`${name}, company ${k + 1}`} disabled={i === CORE && k === 0} onClick={() => tap(i, k)}
                    className={`h-10 rounded-md border text-caption font-semibold transition-colors ${mine ? 'border-primary-500 bg-primary-500 text-base-950' : 'border-border-strong bg-base-800 text-content-secondary hover:bg-base-750'}`}>{mine ? 'Yours' : 'Rival'}</button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={btn(false)} onClick={() => setOwn([0, 0, 4, 0])}>Buy every rival</button>
        <button type="button" className={btn(false)} onClick={() => setOwn([1, 1, 1, 1])}>Buy every step</button>
        <button type="button" className={btn(false)} onClick={() => setOwn(FRESH)}>Start over</button>
      </div>
      <Stats items={[[`cost per ${kind.unit}`, `$${e.cost}`], [`price per ${kind.unit}`, `$${e.price}`], ['profit', `$${e.profit}`, 'text-success-400']]} />
      <Readout rows={[['Share of the market', `${e.share}%`], ['Steps you own', `${e.links} of 4`]]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
