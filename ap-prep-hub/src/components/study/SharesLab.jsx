import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// How a joint-stock company spreads risk, AP World 4.5. Original to Apex;
// made-up voyage numbers. Each ship is lost or returns independently.

/** 100 coins split evenly over n ships. Exported for tests. */
export function voyages({ ships, loss, payoff }) {
  const q = loss / 100;
  let c = 1;
  const outcomes = [];
  for (let k = 0; k <= ships; k += 1) { // k ships come back
    outcomes.push({ coins: (100 * payoff * k) / ships, chance: c * (1 - q) ** k * q ** (ships - k) });
    c = (c * (ships - k)) / (k + 1);
  }
  return {
    outcomes,
    average: 100 * payoff * (1 - q),
    ruin: q ** ships,
    losing: outcomes.filter((o) => o.coins < 100 - 1e-9).reduce((s, o) => s + o.chance, 0),
  };
}

const pct = (v) => (v > 0 && v < 0.001 ? 'under 0.1%' : `${num(v * 100, 1)}%`);
const p = makePlot([-32, 325], [-12, 100], 320, 200);

export default function SharesLab() {
  const [ships, setShips] = useState(1);
  const [loss, setLoss] = useState(30);
  const [payoff, setPayoff] = useState(2);
  const r = voyages({ ships, loss, payoff });
  const w = Math.min(16, (payoff * 100 * 0.8) / ships);
  return (
    <SimCard title="one ship or many shares?">
      <Plot p={p} size="max-w-lg" xName="coins you end with" yName="% chance" label={`With ${ships} ships, the chance of losing money is ${pct(r.losing)}`}>
        {r.outcomes.map((o) => (
          <rect key={o.coins} x={Math.max(p.X(0) + 1, p.X(o.coins) - w / 2)} y={p.Y(o.chance * 100)} width={w} height={Math.max(0, p.Y(0) - p.Y(o.chance * 100))}
            className={o.coins < 100 - 1e-9 ? 'fill-error-400' : 'fill-primary-400'} />
        ))}
        <line x1={p.X(100)} x2={p.X(100)} y1={p.Y(96)} y2={p.Y(0)} strokeWidth="1.75" strokeDasharray="5 4" className="stroke-content-secondary" />
      </Plot>
      <Legend items={[['bg-error-400', 'you lose money'], ['bg-primary-400', 'you break even or profit'], ['bg-content-secondary', 'the 100 coins you put in']]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Ships your 100 coins are split across" value={ships} text={String(ships)} min={1} max={20} step={1} onChange={setShips} />
        <Slider label="Chance each ship is lost" value={loss} text={`${loss}%`} min={5} max={60} step={5} onChange={setLoss} />
        <Slider label="A ship that returns pays" value={payoff} text={`${num(payoff, 1)} times`} min={1.5} max={3} step={0.5} onChange={setPayoff} />
      </div>
      <Readout rows={[
        ['Average result', `${num(r.average, 0)} coins`],
        ['Chance of losing money', pct(r.losing)],
        ['Chance of losing everything', pct(r.ruin)],
      ]}>
        <p>{r.average < 100
          ? 'These voyages lose money on average. Spreading out protects you from ruin, but it can’t turn a bad deal into a good one.'
          : r.average === 100
          ? 'On average these voyages only break even, so few people would invest.'
          : ships === 1
            ? 'With one ship, everything depends on a single voyage: it comes back or you lose it all. Add ships and watch the average.'
            : 'The average doesn’t change, but total ruin becomes much less likely. That made people willing to pay for long, risky voyages.'}</p>
      </Readout>
    </SimCard>
  );
}
