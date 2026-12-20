import React, { useState } from 'react';

// Short-run costs of one perfectly competitive firm. Variable cost
// TVC = w(q³ − 12q² + 60q) gives the textbook shapes: MC dips then rises
// (diminishing marginal returns), AVC bottoms out at q = 6, and with the
// default fixed cost of 98, ATC bottoms out at q = 7 where it is 39.
export const avc = (q, w) => w * (q * q - 12 * q + 60);
export const mc = (q, w) => w * (3 * q * q - 24 * q + 60);
const atc = (q, w, fixed) => avc(q, w) + fixed / q;

/**
 * The firm's choice at a given market price, which is also its marginal
 * revenue. It produces where P = MC on the rising part of MC, unless the
 * price is below minimum AVC, in which case it shuts down and loses its fixed
 * cost. Exported for tests.
 */
export function firm({ price, fixed = 98, w = 1 }) {
  const shutdownPrice = 24 * w; // min AVC, at q = 6
  // ATC is convex for q > 0, so a ternary search finds its minimum.
  let lo = 0.5;
  let hi = 12;
  for (let i = 0; i < 80; i++) {
    const m1 = lo + (hi - lo) / 3;
    const m2 = hi - (hi - lo) / 3;
    if (atc(m1, w, fixed) < atc(m2, w, fixed)) hi = m2; else lo = m1;
  }
  const qBreakEven = (lo + hi) / 2;
  const breakEvenPrice = atc(qBreakEven, w, fixed);
  const eps = 1e-6;
  if (price < shutdownPrice - eps) {
    return { q: 0, price, revenue: 0, totalCost: fixed, profit: -fixed, decision: 'shutdown', shutdownPrice, breakEvenPrice, qBreakEven, avcAtQ: null, atcAtQ: null };
  }
  const q = (24 * w + Math.sqrt(Math.max(0, 576 * w * w - 12 * w * (60 * w - price)))) / (6 * w);
  const revenue = price * q;
  const totalCost = fixed + q * avc(q, w);
  const profit = revenue - totalCost;
  const decision = Math.abs(price - shutdownPrice) <= eps && fixed > 0 ? 'shutdown-point'
    : Math.abs(price - breakEvenPrice) < 0.01 ? 'normal' : profit > 0 ? 'profit' : 'loss';
  return { q, price, revenue, totalCost, profit, decision, shutdownPrice, breakEvenPrice, qBreakEven, avcAtQ: avc(q, w), atcAtQ: atc(q, w, fixed) };
}

const W = 300;
const H = 230;
const PAD = { l: 34, r: 30, t: 10, b: 28 };
const QMAX = 12;
const PMAX = 120;
const X = (q) => PAD.l + (q / QMAX) * (W - PAD.l - PAD.r);
const Y = (p) => PAD.t + (1 - p / PMAX) * (H - PAD.t - PAD.b);
const curve = (fn, from) => {
  const pts = [];
  for (let q = from; q <= QMAX + 1e-9; q += 0.1) pts.push(`${X(q).toFixed(1)},${Y(Math.min(fn(q), PMAX + 20)).toFixed(1)}`);
  return pts.join(' ');
};
// Where to label a curve: its right end, or where it leaves the top of the plot.
const labelAt = (fn) => {
  let q = QMAX;
  while (q > 1 && fn(q) > PMAX) q -= 0.1;
  return { q, p: Math.min(fn(q), PMAX) };
};

export const money = (n) => {
  const r = Math.round(n);
  const s = Math.abs(n - r) < 0.005 ? String(Math.abs(r)) : Math.abs(n).toFixed(2);
  return `${n < -0.004 ? '−' : ''}$${s}`;
};

const PRESETS = [[60, 'Profit'], [30, 'Loss, keep producing'], [20, 'Shut down']];

/**
 * A price-taking firm's cost curves. Set the market price (which is MR), the
 * fixed cost and the price of the variable input; the firm picks the output
 * where MR = MC, the graph shades its profit or loss, and the panel says
 * whether it produces, shuts down, and where long-run entry or exit pushes
 * the price. Modeled on the Cost Curves Visualizer MicroSim in Dan McCreary's
 * "Economics" (CC BY-NC-SA 4.0), rebuilt as an Apex component with the
 * shutdown rule and long-run adjustment added.
 */
export default function FirmLab() {
  const [price, setPrice] = useState(60);
  const [fixed, setFixed] = useState(98);
  const [w, setW] = useState(1);
  const f = firm({ price, fixed, w });

  const btn = 'px-2.5 py-1 rounded border text-body-sm border-border-strong text-content-secondary hover:bg-base-750';
  const slider = (label, value, set, min, max, step, text) => (
    <label className="block">
      <span className="text-body-sm text-content-primary">{label}: <strong>{text}</strong></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        className="w-full mt-1 accent-primary-500" aria-valuetext={text} />
    </label>
  );

  const mcFn = (q) => mc(q, w);
  const avcFn = (q) => avc(q, w);
  const atcFn = (q) => atc(q, w, fixed);
  const mcL = labelAt(mcFn);
  const avcL = labelAt(avcFn);
  const atcL = labelAt(atcFn);
  const pY = Y(Math.min(price, PMAX));
  // MR, ATC and AVC are labelled at the right edge; push them apart so none overlap.
  const edge = [['MR=P', pY, 'fill-content-primary'], ['ATC', Y(atcL.p), 'fill-accent-400'], ['AVC', Y(avcL.p), 'fill-info-400']]
    .sort((m, n) => m[1] - n[1]);
  for (let i = 1; i < edge.length; i++) edge[i][1] = Math.max(edge[i][1], edge[i - 1][1] + 10);
  const profitable = f.profit > 0;

  const message = {
    profit: `Price is above minimum ATC, so the firm earns an economic profit. With no barriers to entry, new firms join in the long run, market supply shifts right, and the price falls toward ${money(f.breakEvenPrice)} (minimum ATC).`,
    normal: 'P = MC = minimum ATC: zero economic profit (normal profit). This is long-run equilibrium. No firm wants to enter or leave, and output is both allocatively (P = MC) and productively (minimum ATC) efficient.',
    loss: `Price is below ATC but above AVC (${money(f.shutdownPrice)}), so the firm keeps producing in the short run: revenue covers all its variable cost and some of its fixed cost, a smaller loss than shutting down (${money(-fixed)}). In the long run firms leave, supply shifts left, and the price rises toward ${money(f.breakEvenPrice)}.`,
    'shutdown-point': `Price equals minimum AVC: the shutdown point. Producing ${f.q.toFixed(1)} units or nothing loses the same ${money(fixed)}.`,
    shutdown: `Price is below minimum AVC (${money(f.shutdownPrice)}), so every unit made adds more variable cost than revenue. The firm shuts down (produces 0) and loses only its fixed cost, ${money(fixed)}. In the long run it exits the market.`,
  }[f.decision];

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · a perfectly competitive firm</p>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Example prices">
        {PRESETS.map(([p, label]) => (
          <button key={p} type="button" onClick={() => setPrice(p)} className={btn}>{label} (P = ${p})</button>
        ))}
        <button type="button" onClick={() => setPrice(f.breakEvenPrice)} className={btn}>Long run (entry/exit)</button>
      </div>
      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 items-start mt-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm mx-auto block" role="img"
          aria-label={`Cost curves: at price ${money(price)} the firm produces ${f.q.toFixed(1)} units; economic profit ${money(f.profit)}`}>
          <defs>
            <clipPath id="firm-plot"><rect x={X(0)} y={Y(PMAX)} width={X(QMAX) - X(0)} height={Y(0) - Y(PMAX)} /></clipPath>
          </defs>
          {f.q > 0 && Math.abs(f.profit) > 0.01 && (
            <rect x={X(0)} width={X(f.q) - X(0)}
              y={Math.min(pY, Y(f.atcAtQ))} height={Math.abs(pY - Y(Math.min(f.atcAtQ, PMAX)))}
              className={profitable ? 'fill-success-500' : 'fill-error-500'} opacity="0.35" />
          )}
          <line x1={X(0)} y1={Y(0)} x2={X(QMAX)} y2={Y(0)} className="stroke-border-strong" />
          <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(PMAX)} className="stroke-border-strong" />
          <g clipPath="url(#firm-plot)" fill="none" strokeWidth="2">
            <polyline points={curve(atcFn, 0.5)} className="stroke-accent-400" />
            <polyline points={curve(avcFn, 0.5)} className="stroke-info-400" />
            <polyline points={curve(mcFn, 0.5)} className="stroke-warning-400" />
          </g>
          <line x1={X(0)} y1={pY} x2={X(QMAX)} y2={pY} className="stroke-content-primary" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x={X(mcL.q) + 3} y={Y(mcL.p) + 9} fontSize="10" className="fill-warning-400">MC</text>
          {edge.map(([t, y, cls]) => <text key={t} x={X(QMAX) + 2} y={y + 3} fontSize="9" className={cls}>{t}</text>)}
          {f.q > 0 && <>
            <line x1={X(f.q)} y1={pY} x2={X(f.q)} y2={Y(0)} className="stroke-content-muted" strokeDasharray="2 2" />
            <circle cx={X(f.q)} cy={pY} r="3" className="fill-content-primary" />
            <text x={X(f.q)} y={Y(0) + 11} fontSize="9" textAnchor="middle" className="fill-content-primary">q*</text>
          </>}
          <text x={X(QMAX)} y={H - 4} fontSize="9" textAnchor="end" className="fill-content-muted">Output (q)</text>
          <text x="4" y={PAD.t + 6} fontSize="9" className="fill-content-muted">$</text>
          {[0, 40, 80, 120].map((p) => <text key={p} x={PAD.l - 4} y={Y(p) + 3} fontSize="8" textAnchor="end" className="fill-content-muted">{p}</text>)}
        </svg>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-body-sm">
          <dt className="text-content-muted">Price = MR</dt><dd className="text-content-primary">{money(price)}</dd>
          <dt className="text-content-muted">Output (MR = MC)</dt><dd className="text-content-primary">{f.q > 0 ? `${f.q.toFixed(1)} units` : '0 (shut down)'}</dd>
          {f.q > 0 && <>
            <dt className="text-accent-400">ATC at q*</dt><dd className="text-content-primary">{money(f.atcAtQ)}</dd>
            <dt className="text-info-400">AVC at q*</dt><dd className="text-content-primary">{money(f.avcAtQ)}</dd>
          </>}
          <dt className="text-content-muted">Total revenue</dt><dd className="text-content-primary">{money(f.revenue)}</dd>
          <dt className="text-content-muted">Total cost</dt><dd className="text-content-primary">{money(f.totalCost)}</dd>
          <dt className={profitable ? 'text-success-400' : f.profit < -0.01 ? 'text-error-400' : 'text-content-muted'}>Economic profit</dt>
          <dd className="text-content-primary">{money(f.profit)}</dd>
          <dt className="text-content-muted">Shutdown price</dt><dd className="text-content-primary">{money(f.shutdownPrice)} (min AVC)</dd>
          <dt className="text-content-muted">Break-even price</dt><dd className="text-content-primary">{money(f.breakEvenPrice)} (min ATC)</dd>
        </dl>
      </div>
      <div className="grid sm:grid-cols-3 gap-x-6 gap-y-2 mt-3">
        {slider('Market price', price, setPrice, 0, 120, 1, money(price))}
        {slider('Fixed cost', fixed, setFixed, 0, 200, 2, money(fixed))}
        {slider('Input prices', w, setW, 0.75, 1.5, 0.05, w === 1 ? 'normal' : `×${w.toFixed(2)}`)}
      </div>
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">{message}</p>
    </div>
  );
}
