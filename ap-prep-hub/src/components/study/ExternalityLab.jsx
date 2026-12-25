import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, spread, useSmooth } from './plot';

// Externalities, AP Micro 6.1–6.2. The market is the one from Unit 2:
// demand (MPB) P = 100 − Q, supply (MPC) P = 10 + Q. Original to Apex.

export const KINDS = [
  { id: 'neg-prod', label: 'Factory dumps waste', sign: -1, side: 'cost', about: 'Negative externality in production. Making the good harms people outside the market, so MSC is above MPC.' },
  { id: 'pos-cons', label: 'Flu shots', sign: 1, side: 'benefit', about: 'Positive externality in consumption. Each shot also protects other people, so MSB is above MPB.' },
  { id: 'neg-cons', label: 'Secondhand smoke', sign: -1, side: 'benefit', about: 'Negative externality in consumption. Using the good harms others, so MSB is below MPB.' },
  { id: 'pos-prod', label: 'Shared research', sign: 1, side: 'cost', about: 'Positive externality in production. Making the good helps other firms, so MSC is below MPC.' },
];

/** Market with an external cost or benefit `e` per unit and a per-unit tax or subsidy `t`. Exported for tests. */
export function externality({ kind, e, t = 0 }) {
  const { sign } = KINDS.find((k) => k.id === kind);
  const q = (90 + sign * t) / 2; // tax lowers quantity, subsidy raises it
  const qs = (90 + sign * e) / 2;
  return { q, qs, buyers: 100 - q, sellers: 10 + q, dwl: (e - t) ** 2 / 4, budget: -sign * t * q };
}

const p = makePlot([-5, 90], [-14, 120], 320, 230);
const END = 66;

export default function ExternalityLab({ preset = 'neg-prod' }) {
  const [kind, setKind] = useState(KINDS.some((k) => k.id === preset) ? preset : 'neg-prod');
  const [e, setE] = useState(20);
  const [t, setT] = useState(0);
  const k = KINDS.find((x) => x.id === kind);
  const r = externality({ kind, e, t });
  const s = useSmooth({ e, t });
  const g = externality({ kind, e: s.e, t: s.t });
  const cost = k.side === 'cost';
  const up = cost ? -k.sign : k.sign; // does the social curve sit above the private one?
  const MPC = (q) => 10 + q;
  const MPB = (q) => 100 - q;
  const MSC = (q) => MPC(q) + (cost ? up * s.e : 0);
  const MSB = (q) => MPB(q) + (cost ? 0 : up * s.e);
  const line = (f, cls, extra) => <line x1={p.X(0)} y1={p.Y(f(0))} x2={p.X(END)} y2={p.Y(f(END))} strokeWidth="2.5" className={cls} {...extra} />;
  const policy = k.sign < 0 ? 'tax' : 'subsidy';
  const labels = spread([
    [cost ? 'MSC' : 'MPC = MSC', p.Y(MSC(END)), cost ? 'fill-error-400' : 'fill-warning-400'],
    ...(cost ? [['MPC', p.Y(MPC(END)), 'fill-warning-400']] : []),
    [cost ? 'MPB = MSB' : 'MSB', p.Y(MSB(END)), cost ? 'fill-info-400' : 'fill-success-400'],
    ...(cost ? [] : [['MPB', p.Y(MPB(END)), 'fill-info-400']]),
  ], 12, p.Y(0) - 8, 14);
  const tri = [[g.q, MSB(g.q)], [g.q, MSC(g.q)], [g.qs, MSB(g.qs)]].map(([q, y]) => `${p.X(q)},${p.Y(y)}`).join(' ');
  const gap = r.q - r.qs;

  return (
    <SimCard title="externalities">
      <Picker label="Example" list={KINDS} id={kind} onPick={(id) => { setKind(id); setT(0); }} />
      <p className="text-body-sm text-content-secondary mb-2">{k.about}</p>
      <Plot p={p} size="max-w-lg" xName="" yName="$" label={`Market quantity ${num(r.q, 1)}, efficient quantity ${num(r.qs, 1)}, deadweight loss $${num(r.dwl)}`}>
        <polygon points={tri} opacity="0.5" className="fill-error-500" />
        {line(MPB, 'stroke-info-400')}
        {line(MPC, 'stroke-warning-400')}
        {cost ? line(MSC, 'stroke-error-400') : line(MSB, 'stroke-success-400')}
        {t > 0 && line((q) => MPC(q) - k.sign * s.t, 'stroke-warning-400', { strokeDasharray: '4 4' })}
        {[[g.q, 'stroke-content-primary'], [g.qs, 'stroke-success-400']].map(([q, cls], i) => (
          <line key={i} x1={p.X(q)} x2={p.X(q)} y1={p.Y(i ? MSB(q) : MPB(q))} y2={p.Y(0)} strokeDasharray="3 3" strokeWidth="1.5" className={cls} />
        ))}
        <circle cx={p.X(g.q)} cy={p.Y(MPB(g.q))} r="4.5" className="fill-content-primary" />
        <circle cx={p.X(g.qs)} cy={p.Y(MSB(g.qs))} r="4.5" className="fill-success-400" />
        {labels.map(([text, y, cls]) => <text key={text} x={p.X(END) + 4} y={y + 4} fontSize="12" className={cls}>{text}</text>)}
      </Plot>
      <Legend items={[['bg-content-primary', 'market quantity'], ['bg-success-400', 'efficient quantity'], ['bg-error-500', 'deadweight loss']]} />
      <Slider label={`External ${k.sign < 0 ? 'cost' : 'benefit'} per unit`} value={e} text={`$${e}`} min={10} max={30} step={2} onChange={setE} />
      <Slider label={`Per-unit ${policy}`} value={t} text={`$${t}`} min={0} max={40} step={2} onChange={setT} />
      <Readout rows={[
        ['Market quantity', num(r.q, 1)],
        ['Efficient quantity (MSB = MSC)', num(r.qs, 1)],
        ['Buyers pay, sellers receive', `$${num(r.buyers)}, $${num(r.sellers)}`],
        ['Deadweight loss', `$${num(r.dwl)}`],
        ...(t ? [[r.budget > 0 ? 'Tax revenue' : 'Cost to government', `$${num(Math.abs(r.budget))}`]] : []),
      ]}>
        <p>{gap === 0 ? `The ${policy} equals the external ${k.sign < 0 ? 'cost' : 'benefit'}, so buyers and sellers now face the full social ${k.side}. The market makes the efficient quantity.`
          : `The market makes too ${gap > 0 ? 'much' : 'little'}. ${t === 0 ? `Buyers and sellers ignore the external ${k.sign < 0 ? 'cost' : 'benefit'}. Raise the ${policy} until the red area is gone.` : t < e ? `The ${policy} is too small.` : `The ${policy} is too large and creates a new inefficiency.`}`}</p>
      </Readout>
    </SimCard>
  );
}
