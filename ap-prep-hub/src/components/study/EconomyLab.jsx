import React, { useState } from 'react';
import { Picker, Readout, SimCard, num, useSmooth } from './plot';

// Fiscal and monetary policy, AP Gov 4.9.B: which branch or agency acts, with
// which tool, and what it does to jobs and prices. A teaching model with
// made-up sizes; it shows directions, not forecasts. Original to Apex.

export const STARTS = [
  { id: 'recession', label: 'Recession', gap: -2 },
  { id: 'inflation', label: 'High inflation', gap: 2 },
];
// Each choice adds `d` to total spending in the economy.
export const TOOLS = {
  spending: { who: 'Congress and the president', name: 'Government spending', list: [{ id: 'cut', label: 'Cut', d: -1 }, { id: 'same', label: 'No change', d: 0 }, { id: 'raise', label: 'Raise', d: 1 }] },
  taxes: { who: 'Congress and the president', name: 'Taxes', list: [{ id: 'raise', label: 'Raise', d: -1 }, { id: 'same', label: 'No change', d: 0 }, { id: 'cut', label: 'Cut', d: 1 }] },
  rates: { who: 'The Federal Reserve', name: 'Interest rates', list: [{ id: 'raise', label: 'Raise', d: -1 }, { id: 'same', label: 'No change', d: 0 }, { id: 'lower', label: 'Lower', d: 1 }] },
};
const NONE = { spending: 'same', taxes: 'same', rates: 'same' };

/** Unemployment and inflation after the chosen policies. Exported for tests. */
export function economy({ start, spending = 'same', taxes = 'same', rates = 'same' }) {
  const pick = { spending, taxes, rates };
  const d = Object.entries(TOOLS).reduce((a, [k, t]) => a + t.list.find((o) => o.id === pick[k]).d, 0);
  const gap = STARTS.find((s) => s.id === start).gap + d;
  return {
    gap,
    unemployment: gap < 0 ? 4.5 - 1.75 * gap : Math.max(3, 4.5 - 0.5 * gap),
    inflation: gap < 0 ? 2 + 0.5 * gap : 2 + 2.5 * gap,
    deficit: (spending === 'raise') - (spending === 'cut') + (taxes === 'cut') - (taxes === 'raise'),
  };
}

function explain(start, pick, gap) {
  const out = [];
  if (pick.spending !== 'same' || pick.taxes !== 'same') out.push('Fiscal policy: Congress passes it and the president signs it.');
  if (pick.rates !== 'same') out.push(`Monetary policy: ${pick.rates === 'lower' ? 'cheaper loans lead people and businesses to borrow and spend more' : 'costlier loans lead people and businesses to borrow and spend less'}. The Fed acts on its own.`);
  if (start === 'recession' && pick.spending === 'raise') out.push('Raising spending in a recession is the Keynesian answer: the government adds demand when people and businesses are cutting back.');
  if (pick.taxes === 'cut') out.push('Supply-side supporters cut taxes to give people and businesses more reason to work, invest and produce. Keynesians may also cut taxes in a recession, to raise demand.');
  if (!out.length) return ['No policy has changed yet. Pick a tool.'];
  out.push(gap === 0 ? 'Both of the Fed’s goals are close to met: high employment and stable prices.'
    : gap < 0 ? (start === 'recession' ? 'There is still too little spending, so unemployment stays high.' : 'That went too far. There is now too little spending, so unemployment rises.')
      : `${start === 'recession' ? 'That went too far. ' : ''}There is too much spending for what the economy can produce, so prices rise quickly.`);
  return out;
}

function Meter({ name, value, bar, max, goal, y }) {
  const X = (v) => 8 + (Math.max(0, v) / max) * 304;
  const ok = value >= goal[0] - 0.01 && value <= goal[1] + 0.01;
  return (
    <g>
      <text x="8" y={y} fontSize="13" className="fill-content-secondary">{name}</text>
      <text x="312" y={y} fontSize="14" fontWeight="600" textAnchor="end" className="fill-content-primary">{num(value, 1)}%</text>
      <rect x="8" y={y + 8} width="304" height="14" rx="4" className="fill-base-750" />
      <rect x={X(goal[0])} y={y + 5} width={X(goal[1]) - X(goal[0])} height="20" rx="3" opacity="0.45" className="fill-success-500" />
      <rect x="8" y={y + 11} width={Math.max(2, X(bar) - 8)} height="8" rx="3" className={ok ? 'fill-success-500' : 'fill-warning-500'} />
    </g>
  );
}

export default function EconomyLab({ preset = 'recession' }) {
  const [start, setStart] = useState(STARTS.some((s) => s.id === preset) ? preset : 'recession');
  const [pick, setPick] = useState(NONE);
  const e = economy({ start, ...pick });
  const shown = useSmooth({ u: e.unemployment, i: e.inflation });
  return (
    <SimCard title="steer the economy">
      <Picker label="Starting economy" list={STARTS} id={start} onPick={(id) => { setStart(id); setPick(NONE); }} />
      <svg viewBox="0 0 320 112" className="w-full max-w-lg mx-auto block" role="img" aria-label={`Unemployment ${num(e.unemployment, 1)}%, inflation ${num(e.inflation, 1)}%`}>
        <Meter name="Unemployment" value={e.unemployment} bar={shown.u} max={13} goal={[3.5, 5]} y={16} />
        <Meter name="Inflation" value={e.inflation} bar={shown.i} max={15} goal={[1.5, 2.5]} y={72} />
      </svg>
      <p className="text-caption text-content-muted text-center mb-3">Green bands: healthy range</p>
      <div className="grid gap-x-6 wide:grid-cols-3">
        {Object.entries(TOOLS).map(([k, t]) => (
          <div key={k}>
            <p className="text-body-sm text-content-primary font-medium">{t.name}</p>
            <p className="text-caption text-content-muted mb-1.5">{t.who}</p>
            <Picker label={t.name} list={t.list} id={pick[k]} onPick={(id) => setPick({ ...pick, [k]: id })} />
          </div>
        ))}
      </div>
      <Readout rows={[
        ['Unemployment', `${num(e.unemployment, 1)}%`],
        ['Inflation', `${num(e.inflation, 1)}%`],
        ['Federal deficit', e.deficit > 0 ? 'grows' : e.deficit < 0 ? 'shrinks' : 'no change from policy'],
      ]}>
        {explain(start, pick, e.gap).map((t) => <p key={t}>{t}</p>)}
      </Readout>
      <p className="text-caption text-content-muted mt-2">A simple model. It shows directions. Economists disagree about how large and how fast these effects are.</p>
    </SimCard>
  );
}
