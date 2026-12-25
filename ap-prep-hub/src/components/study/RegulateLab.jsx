import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, spread, useSmooth } from './plot';

// Regulating a natural monopoly, AP Micro 6.4. Demand P = 100 − Q, MC = $20,
// fixed cost $1,200, so ATC falls through the whole market. Original to Apex.

export const MC = 20;
export const FIXED = 1200;
export const POLICIES = [
  { id: 'none', label: 'No regulation' },
  { id: 'ceiling', label: 'Price ceiling', min: 20, max: 80, step: 2, start: 40 },
  { id: 'tax', label: 'Per-unit tax', min: 0, max: 40, step: 2, start: 20 },
  { id: 'subsidy', label: 'Per-unit subsidy', min: 0, max: 80, step: 4, start: 40 },
  { id: 'lump', label: 'Lump-sum subsidy', min: 0, max: 1600, step: 100, start: 1200 },
];

/** Outcome of one policy with size `v`. Exported for tests. */
export function regulate(policy = 'none', v = 0) {
  const unit = policy === 'tax' ? v : policy === 'subsidy' ? -v : 0;
  const binding = policy === 'ceiling' && v < 60;
  const q = binding ? 100 - v : (100 - MC - unit) / 2; // MR = 100 − 2Q = MC + tax
  const price = 100 - q;
  const lump = policy === 'lump' ? v : 0;
  return {
    q, price, binding,
    atc: MC + unit + (FIXED - lump) / q,
    profit: (price - MC - unit) * q - FIXED + lump,
    cs: (q * q) / 2,
    dwl: ((80 - q) ** 2) / 2,
    budget: unit * q - lump,
  };
}

const p = makePlot([-6, 112], [-12, 112], 320, 230);

function explain(policy, v, r) {
  if (policy === 'none') return 'The monopoly sets MR = MC. Price is above marginal cost, so output is below the efficient 80.';
  if (policy === 'ceiling') {
    if (!r.binding) return `The ceiling is ${v === 60 ? 'at' : 'above'} the monopoly price of $60, so it changes nothing.`;
    if (v === 20) return 'P = MC gives the efficient quantity, but price is below ATC. The firm loses $1,200, its fixed cost, so it needs a lump-sum subsidy of that size to stay open.';
    if (v === 40) return 'P = ATC: the fair-return price. The firm earns zero economic profit and needs no subsidy. Some deadweight loss remains.';
    return `Up to the ceiling, marginal revenue equals the ceiling price, so the firm makes more than before. ${r.profit < 0 ? 'But price is below ATC, so it would leave in the long run without help.' : 'Lower the ceiling to get closer to 80.'}`;
  }
  if (v === 0) return 'Set the size of the policy.';
  if (policy === 'tax') return `A tax raises marginal cost, so output falls further from the efficient 80. In a monopoly a tax makes the inefficiency worse.${r.profit < 0 ? ' The firm now loses money and would leave in the long run.' : ''}`;
  if (policy === 'subsidy') return v === 80 ? 'The subsidy is large enough for the monopoly to choose the efficient quantity. The government pays a lot, and most of it becomes profit.' : 'A subsidy lowers marginal cost, so output rises toward the efficient 80.';
  return 'A lump-sum payment changes fixed cost only. MC and MR don’t move, so price and output stay the same. Only profit changes.';
}

export default function RegulateLab({ preset = 'none' }) {
  const first = POLICIES.find((x) => x.id === preset) || POLICIES[0];
  const [policy, setPolicy] = useState(first.id);
  const [v, setV] = useState(first.start || 0);
  const pol = POLICIES.find((x) => x.id === policy);
  const r = regulate(policy, v);
  const s = useSmooth({ q: r.q, atc: Math.min(r.atc, 200), unit: policy === 'tax' ? v : policy === 'subsidy' ? -v : 0, fixed: FIXED - (policy === 'lump' ? v : 0) });
  const mc = MC + s.unit;
  const price = 100 - s.q;
  const ATC = (q) => (q > 1 ? mc + s.fixed / q : NaN);
  const seg = (x1, y1, x2, y2, cls, extra) => <line x1={p.X(x1)} y1={p.Y(y1)} x2={p.X(x2)} y2={p.Y(y2)} strokeWidth="2.5" className={cls} {...extra} />;
  const pick = (id) => { setPolicy(id); setV(POLICIES.find((x) => x.id === id).start || 0); };
  const labels = spread([['ATC', p.Y(ATC(98)), 'fill-accent-400'], ['MC', p.Y(mc), 'fill-warning-400']], 12, 200, 14);

  return (
    <SimCard title="regulate a natural monopoly">
      <Picker label="Policy" list={POLICIES} id={policy} onPick={pick} />
      <Plot p={p} size="max-w-lg" xName="Q" yName="$" label={`Quantity ${num(r.q)}, price $${num(r.price)}, economic profit $${num(r.profit, 0)}, deadweight loss $${num(r.dwl, 0)}`}>
        {s.q < 79.9 && <polygon points={[[s.q, price], [s.q, MC], [80, MC]].map(([a, b]) => `${p.X(a)},${p.Y(b)}`).join(' ')} opacity="0.5" className="fill-error-500" />}
        <rect x={p.X(0)} width={p.X(s.q) - p.X(0)} y={p.Y(Math.max(price, s.atc))} height={Math.abs(p.Y(price) - p.Y(s.atc))} opacity="0.35" className={price >= s.atc ? 'fill-success-500' : 'fill-warning-500'} />
        {seg(0, 100, 100, 0, 'stroke-info-400')}
        {seg(0, 100, 50, 0, 'stroke-content-muted', { strokeDasharray: '5 4' })}
        {seg(0, mc, 98, mc, 'stroke-warning-400')}
        <path d={curve(p, ATC, [2, 98])} fill="none" strokeWidth="2.5" className="stroke-accent-400" />
        {policy === 'ceiling' && seg(0, v, 98, v, 'stroke-content-primary', { strokeDasharray: '3 3' })}
        {seg(s.q, price, s.q, 0, 'stroke-content-primary', { strokeDasharray: '3 3', strokeWidth: 1.5 })}
        <circle cx={p.X(s.q)} cy={p.Y(price)} r="5" className="fill-content-primary" />
        <text x={p.X(11)} y={p.Y(95)} fontSize="12" className="fill-info-400">D</text>
        <text x={p.X(41)} y={p.Y(6)} fontSize="12" textAnchor="end" className="fill-content-secondary">MR</text>
        {labels.map(([text, y, cls]) => <text key={text} x={p.X(99)} y={y + 4} fontSize="12" className={cls}>{text}</text>)}
      </Plot>
      <Legend items={[[r.profit >= 0 ? 'bg-success-500' : 'bg-warning-500', r.profit >= 0 ? 'economic profit' : 'loss'], ['bg-error-500', 'deadweight loss']]} />
      {pol.max && <Slider label={pol.label} value={v} text={`$${num(v)}`} min={pol.min} max={pol.max} step={pol.step} onChange={setV} />}
      {policy === 'ceiling' && (
        <div className="flex flex-wrap gap-2 mt-2">
          <button type="button" className={btn(v === 20)} onClick={() => setV(20)}>P = MC</button>
          <button type="button" className={btn(v === 40)} onClick={() => setV(40)}>P = ATC</button>
        </div>
      )}
      <Readout rows={[
        ['Quantity (efficient is 80)', num(r.q)],
        ['Price buyers pay', `$${num(r.price)}`],
        ['Economic profit', `${r.profit < 0 ? '−' : ''}$${num(Math.abs(r.profit), 0)}`],
        ['Consumer surplus', `$${num(r.cs, 0)}`],
        ['Deadweight loss', `$${num(r.dwl, 0)}`],
        ...(r.budget ? [[r.budget > 0 ? 'Tax revenue' : 'Cost to government', `$${num(Math.abs(r.budget), 0)}`]] : []),
      ]}>
        <p>{explain(policy, v, r)}</p>
      </Readout>
    </SimCard>
  );
}
