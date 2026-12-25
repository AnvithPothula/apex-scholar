import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, useSmooth, usePlay } from './plot';

// The spending and tax multipliers, AP Macro 3.2: each round of spending is
// someone's income, and they spend the MPC of it. Based on the Multiplier
// Effect Simulator in Dan McCreary's "Economics" (CC BY-NC-SA 4.0), rebuilt
// with a tax cut to compare.

export const KINDS = [
  { id: 'spending', label: 'Government spends more' },
  { id: 'taxes', label: 'Government cuts taxes' },
];
const ROUNDS = 12;

/** New spending in each round, the multiplier and the final total. Exported for tests. */
export function multiplier({ kind, mpc, change, rounds = ROUNDS }) {
  const first = kind === 'taxes' ? change * mpc : change; // a tax cut is partly saved before anyone spends it
  const list = Array.from({ length: rounds }, (_, i) => first * mpc ** i);
  const size = (kind === 'taxes' ? mpc : 1) / (1 - mpc);
  return { list, size, total: change * size, soFar: list.reduce((a, b) => a + b, 0) };
}

const money = (v) => `$${v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(1).replace(/\.0$/, '')} billion`;
const tidy = (v) => String(Math.round(v * 100) / 100);

export default function MultiplierLab({ kind: kind0 = 'spending' }) {
  const [kind, setKind] = useState(kind0 === 'taxes' ? 'taxes' : 'spending');
  const [mpc, setMpc] = useState(0.8);
  const [change, setChange] = useState(50);
  const [round, setRound] = useState(1);
  const play = usePlay(round, setRound, { min: 1, max: ROUNDS, seconds: 8 });
  const n = Math.min(ROUNDS, Math.floor(round + 1e-9));
  const m = multiplier({ kind, mpc, change, rounds: n });
  const all = multiplier({ kind, mpc, change });
  const shown = useSmooth(Object.fromEntries(all.list.map((v, i) => [i, i < n ? v : 0])), 10);
  const [X, Y] = [(i) => 14 + i * 25, (v) => 150 - (v / 100) * 128];
  const tax = kind === 'taxes';
  return (
    <SimCard title="Follow the money, round by round">
      <Picker label="Policy" list={KINDS} id={kind} onPick={setKind} />
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Marginal propensity to consume (MPC)" value={mpc} text={mpc.toFixed(2)} onChange={setMpc} min={0.5} max={0.9} step={0.05} />
        <Slider label={tax ? 'Size of the tax cut' : 'New government spending'} value={change} text={money(change)} onChange={setChange} min={10} max={100} step={10} />
      </div>
      <Slider label="Round" value={n} text={`${n} of ${ROUNDS} shown`} play={play} onChange={setRound} min={1} max={ROUNDS} step={1} />
      <svg viewBox="0 0 320 172" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`New spending in rounds 1 to ${n}: ${m.list.map((v) => tidy(v)).join(', ')} billion dollars`}>
        <line x1="8" x2="314" y1="150" y2="150" className="stroke-border-strong" />
        {all.list.map((v, i) => (
          <g key={X(i)}>
            <rect x={X(i)} y={Y(shown[i])} width="19" height={150 - Y(shown[i])} rx="2" className={i ? 'fill-accent-500' : 'fill-primary-500'} />
            {i < n && <text x={X(i) + 9.5} y={Y(shown[i]) - 4} textAnchor="middle" className="fill-content-secondary text-[11px]">{v >= 9.95 ? Math.round(v) : v.toFixed(1)}</text>}
            <text x={X(i) + 9.5} y="165" textAnchor="middle" className="fill-content-muted text-[11px]">{i + 1}</text>
          </g>
        ))}
      </svg>
      <p className="text-caption text-content-muted text-center">New spending in each round, in billions of dollars</p>
      <Readout playing={play.playing} rows={[
        [`Total after ${n} ${n === 1 ? 'round' : 'rounds'}`, money(m.soFar)],
        ['Total after every round', money(m.total)],
        [tax ? 'Tax multiplier' : 'Spending multiplier', tax ? `−MPC ÷ MPS = −${tidy(m.size)}` : `1 ÷ MPS = ${tidy(m.size)}`],
      ]}>
        <p>{tax
          ? `Households save ${Math.round((1 - mpc) * 100)}% of the tax cut, so round 1 is only ${money(m.list[0])}. That is why the tax multiplier is smaller. It is negative because lower taxes raise spending.`
          : `Round 1 is the government’s own ${money(change)}. Whoever earns it spends ${Math.round(mpc * 100)}% and saves the rest, and so on.`}</p>
      </Readout>
    </SimCard>
  );
}
