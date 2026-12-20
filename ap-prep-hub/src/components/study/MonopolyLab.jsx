import React, { useState } from 'react';
import { avc, mc, money } from './FirmLab';

// The same cost curves as the Unit 3 firm (TVC = q³ − 12q² + 60q), now facing
// a downward-sloping demand curve P = a − bq, so MR = a − 2bq.
const tvc = (q) => q * avc(q, 1);
const MC = (q) => mc(q, 1);
// Largest root of 3q² + kq + c = 0 (where a line crosses the rising part of MC), or 0.
const rise = (k, c) => {
  const disc = k * k - 12 * c;
  return disc < 0 ? 0 : Math.max(0, (-k + Math.sqrt(disc)) / 6);
};
// Area between demand and MC from 0 to q: total revenue under perfect discrimination minus TVC.
const surplusTo = (q, a, b) => a * q - (b * q * q) / 2 - tvc(q);

/**
 * A firm with market power. 'monopoly' charges one price at MR = MC;
 * 'perfect' is perfect price discrimination (every buyer pays their maximum,
 * so output runs to where demand meets MC). Returns output, price, the
 * surplus areas and the efficient benchmark (P = MC). A firm whose best price
 * is below AVC shuts down. Exported for tests.
 */
export function marketPower({ a, b, fixed = 98, mode = 'monopoly' }) {
  const qCross = rise(b - 24, 60 - a); // demand meets MC
  const qEff = surplusTo(qCross, a, b) > 0 ? qCross : 0; // no output is worth making otherwise
  const tsMax = Math.max(0, surplusTo(qEff, a, b));
  const out = { qEff, pEff: a - b * qEff, tsMax, mode, minAtcQ: 7 };
  if (mode === 'perfect') {
    const ps = surplusTo(qEff, a, b);
    const operate = qEff > 0 && ps >= 0;
    return { ...out, q: operate ? qEff : 0, price: null, cs: 0, ps: operate ? ps : 0, profit: operate ? ps - fixed : -fixed, dwl: operate ? 0 : tsMax, shutdown: !operate };
  }
  const qm = rise(2 * b - 24, 60 - a); // MR = MC
  const pm = a - b * qm;
  if (qm <= 0 || pm < avc(qm, 1)) {
    return { ...out, q: 0, price: null, cs: 0, ps: 0, profit: -fixed, dwl: tsMax, shutdown: true };
  }
  const ps = pm * qm - tvc(qm);
  return {
    ...out, q: qm, price: pm, mcAtQ: MC(qm), mrAtQ: a - 2 * b * qm, atcAtQ: avc(qm, 1) + fixed / qm,
    cs: (b * qm * qm) / 2, ps, profit: ps - fixed, dwl: Math.max(0, tsMax - surplusTo(qm, a, b)), shutdown: false,
  };
}

/**
 * Monopolistic competition in the long run: entry pulls each firm's demand
 * down (lower a, same slope) until its best profit is zero, where demand is
 * tangent to ATC. Found by bisection, since best profit rises with a.
 */
export function longRunDemand(b, fixed = 98) {
  let lo = 0;
  let hi = 400;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (marketPower({ a: mid, b, fixed }).profit < 0) lo = mid; else hi = mid;
  }
  return hi;
}

const W = 300;
const H = 230;
const PAD = { l: 34, r: 30, t: 10, b: 28 };
const QMAX = 12;
const PMAX = 150;
const X = (q) => PAD.l + (q / QMAX) * (W - PAD.l - PAD.r);
// Not clamped: curves run past the plot and the clip path trims them.
const Y = (p) => PAD.t + (1 - Math.max(-40, Math.min(p, PMAX + 40)) / PMAX) * (H - PAD.t - PAD.b);
const pts = (fn, from, to, step = 0.1) => {
  const out = [];
  for (let q = from; q <= to + 1e-9; q += step) out.push(`${X(q).toFixed(1)},${Y(fn(q)).toFixed(1)}`);
  return out;
};
const MODES = [['monopoly', 'Single-price monopoly'], ['perfect', 'Perfect price discrimination']];

/**
 * Demand, marginal revenue and cost curves for a firm with market power. Set
 * demand and fixed cost, switch between a single-price monopoly and perfect
 * price discrimination, or jump to long-run monopolistic competition (entry
 * shifts demand until it is tangent to ATC). The graph shades consumer
 * surplus, profit or loss and deadweight loss. Written for Apex on the Unit 3
 * firm's cost curves, so students see the same costs under both models.
 */
export default function MonopolyLab({ preset = 'monopoly' }) {
  const start = preset === 'moncomp' ? { a: 100, b: 6, fixed: 98 } : { a: 120, b: 8, fixed: 98 };
  const [a, setA] = useState(start.a);
  const [b, setB] = useState(start.b);
  const [fixed, setFixed] = useState(start.fixed);
  const [mode, setMode] = useState(preset === 'discrimination' ? 'perfect' : 'monopoly');
  const r = marketPower({ a, b, fixed, mode });
  const D = (q) => a - b * q;
  const atc = (q) => avc(q, 1) + fixed / q;

  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary hover:bg-base-750'}`;
  const slider = (label, value, set, min, max, step, text) => (
    <label className="block">
      <span className="text-body-sm text-content-primary">{label}: <strong>{text}</strong></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        className="w-full mt-1 accent-primary-500" aria-valuetext={text} />
    </label>
  );
  const longRun = () => { setMode('monopoly'); setA(Math.round(longRunDemand(b, fixed) * 100) / 100); };

  // Shaded areas
  const shapes = [];
  if (!r.shutdown && mode === 'monopoly') {
    shapes.push({ k: 'cs', p: [`${X(0)},${Y(a)}`, `${X(0)},${Y(r.price)}`, `${X(r.q)},${Y(r.price)}`].join(' '), cls: 'fill-info-500' });
    if (Math.abs(r.profit) > 0.5) {
      shapes.push({ k: 'pi', p: [[0, r.price], [r.q, r.price], [r.q, r.atcAtQ], [0, r.atcAtQ]].map(([q, p]) => `${X(q)},${Y(p)}`).join(' '), cls: r.profit > 0 ? 'fill-success-500' : 'fill-error-500' });
    }
    if (r.qEff > r.q + 0.05) shapes.push({ k: 'dwl', p: [...pts(D, r.q, r.qEff, 0.05), ...pts(MC, r.q, r.qEff, 0.05).reverse()].join(' '), cls: 'fill-error-400' });
  }
  if (!r.shutdown && mode === 'perfect') {
    shapes.push({ k: 'ps', p: [...pts(D, 0, r.qEff, 0.05), ...pts(MC, 0, r.qEff, 0.05).reverse()].join(' '), cls: 'fill-success-500' });
  }

  // Curve labels on the right edge (pushed apart) or where a line meets the axis.
  const dEndQ = Math.min(QMAX, a / b);
  const mrEndQ = Math.min(QMAX, a / (2 * b));
  const edge = [['ATC', Y(atc(QMAX)), 'fill-accent-400']];
  if (dEndQ >= QMAX) edge.push(['D', Y(D(QMAX)), 'fill-info-400']);
  if (mode === 'monopoly' && mrEndQ >= QMAX) edge.push(['MR', Y(a - 2 * b * QMAX), 'fill-content-secondary']);
  edge.sort((m, n) => m[1] - n[1]);
  for (let i = 1; i < edge.length; i++) edge[i][1] = Math.max(edge[i][1], edge[i - 1][1] + 10);

  const eff = mode === 'perfect' ? 'P = MC for the last unit, so output is efficient; every buyer pays their maximum, so consumer surplus is zero and there is no deadweight loss.'
    : 'Price is above marginal cost, so output is below the efficient level: the red area is deadweight loss.';
  const productive = r.q > 0 && Math.abs(r.q - 7) > 0.05 ? ` ATC is lowest at 7 units, so producing ${r.q.toFixed(1)} is not productively efficient.` : '';
  const message = r.shutdown ? `No output covers average variable cost, so the firm shuts down and loses its fixed cost, ${money(fixed)}.`
    : `${eff}${productive}${Math.abs(r.profit) < 0.5 ? ` Economic profit is zero: in monopolistic competition, this is long-run equilibrium, with demand tangent to ATC${r.q < 7 ? ' and excess capacity' : ''}.` : ''}`;

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · a firm with market power</p>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pricing">
        {MODES.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={btn(mode === k)}>{label}</button>
        ))}
        <button type="button" onClick={longRun} className={btn(false)}>Long run (monopolistic competition)</button>
      </div>
      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 items-start mt-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm mx-auto block" role="img"
          aria-label={`Demand, marginal revenue and cost: output ${r.q.toFixed(1)}, ${r.price ? `price ${money(r.price)}` : 'no single price'}, economic profit ${money(r.profit)}, deadweight loss ${money(r.dwl)}`}>
          <defs>
            <clipPath id="mono-plot"><rect x={X(0)} y={Y(PMAX)} width={X(QMAX) - X(0)} height={Y(0) - Y(PMAX)} /></clipPath>
          </defs>
          <g clipPath="url(#mono-plot)">
            {shapes.map((s) => <polygon key={s.k} points={s.p} className={s.cls} opacity="0.35" />)}
            <g fill="none" strokeWidth="2">
              <polyline points={pts(atc, 0.5, QMAX).join(' ')} className="stroke-accent-400" />
              <polyline points={pts(MC, 0, QMAX).join(' ')} className="stroke-warning-400" />
              <line x1={X(0)} y1={Y(a)} x2={X(dEndQ)} y2={Y(D(dEndQ))} className="stroke-info-400" />
              {mode === 'monopoly' && <line x1={X(0)} y1={Y(a)} x2={X(mrEndQ)} y2={Y(a - 2 * b * mrEndQ)} className="stroke-content-secondary" strokeDasharray="5 3" />}
            </g>
          </g>
          <line x1={X(0)} y1={Y(0)} x2={X(QMAX)} y2={Y(0)} className="stroke-border-strong" />
          <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(PMAX)} className="stroke-border-strong" />
          {r.q > 0 && mode === 'monopoly' && <>
            <line x1={X(0)} y1={Y(r.price)} x2={X(r.q)} y2={Y(r.price)} className="stroke-content-primary" strokeDasharray="2 2" />
            <line x1={X(r.q)} y1={Y(r.price)} x2={X(r.q)} y2={Y(0)} className="stroke-content-muted" strokeDasharray="2 2" />
            <circle cx={X(r.q)} cy={Y(r.price)} r="3" className="fill-content-primary" />
            <text x={PAD.l - 4} y={Y(r.price) + 3} fontSize="8" textAnchor="end" className="fill-content-primary">P</text>
          </>}
          {r.q > 0 && <text x={X(r.q)} y={Y(0) + 11} fontSize="9" textAnchor="middle" className="fill-content-primary">q*</text>}
          {mode === 'monopoly' && mrEndQ < QMAX && <text x={X(mrEndQ)} y={Y(0) - 4} fontSize="9" textAnchor="middle" className="fill-content-secondary">MR</text>}
          {dEndQ < QMAX && <text x={X(dEndQ)} y={Y(0) - 4} fontSize="9" textAnchor="middle" className="fill-info-400">D</text>}
          {edge.map(([t, y, cls]) => <text key={t} x={X(QMAX) + 2} y={y + 3} fontSize="9" className={cls}>{t}</text>)}
          <text x={X(Math.min(QMAX, 4 + Math.sqrt(Math.max(0, (PMAX - 12) / 3)))) - 6} y={Y(PMAX) + 10} fontSize="9" textAnchor="end" className="fill-warning-400">MC</text>
          <text x={X(QMAX)} y={H - 4} fontSize="9" textAnchor="end" className="fill-content-muted">Output (q)</text>
          <text x="4" y={PAD.t + 6} fontSize="9" className="fill-content-muted">$</text>
          {[0, 50, 100, 150].map((p) => <text key={p} x={PAD.l - 12} y={Y(p) + 3} fontSize="8" textAnchor="end" className="fill-content-muted">{p}</text>)}
        </svg>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-body-sm">
          <dt className="text-content-muted">Output</dt><dd className="text-content-primary">{r.shutdown ? '0 (shut down)' : `${r.q.toFixed(1)} units${mode === 'monopoly' ? ' (MR = MC)' : ' (P = MC)'}`}</dd>
          <dt className="text-content-muted">Price</dt><dd className="text-content-primary">{r.price != null ? money(r.price) : mode === 'perfect' && !r.shutdown ? 'each buyer\'s maximum' : '—'}</dd>
          {r.price != null && <>
            <dt className="text-content-muted">MR = MC at q*</dt><dd className="text-content-primary">{money(r.mcAtQ)}</dd>
            <dt className="text-accent-400">ATC at q*</dt><dd className="text-content-primary">{money(r.atcAtQ)}</dd>
          </>}
          <dt className={r.profit > 0.5 ? 'text-success-400' : r.profit < -0.5 ? 'text-error-400' : 'text-content-muted'}>Economic profit</dt><dd className="text-content-primary">{money(r.profit)}</dd>
          <dt className="text-info-400">Consumer surplus</dt><dd className="text-content-primary">{money(r.cs)}</dd>
          <dt className="text-content-muted">Producer surplus</dt><dd className="text-content-primary">{money(r.ps)}</dd>
          <dt className="text-error-400">Deadweight loss</dt><dd className="text-content-primary">{money(r.dwl)}</dd>
          <dt className="text-content-muted">Efficient output</dt><dd className="text-content-primary">{r.qEff.toFixed(1)} units (P = MC)</dd>
        </dl>
      </div>
      <div className="grid sm:grid-cols-3 gap-x-6 gap-y-2 mt-3">
        {slider('Demand (price at q = 0)', a, setA, 40, 150, 1, money(a))}
        {slider('Demand steepness', b, setB, 4, 14, 0.5, `${b} per unit`)}
        {slider('Fixed cost', fixed, setFixed, 0, 200, 2, money(fixed))}
      </div>
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">{message}</p>
    </div>
  );
}
