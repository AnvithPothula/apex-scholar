import React, { useState } from 'react';
import { money } from './FirmLab';

// Marginal product of workers 1–8 at 100% productivity: diminishing returns.
const MP = [10, 9, 8, 7, 6, 5, 4, 3];
const SUPPLY_BASE = 4; // monopsony: hiring L workers takes a wage of 4 + 2L dollars
const supplyWage = (l) => SUPPLY_BASE + 2 * l;

/**
 * A firm hiring labor, worker by worker. Each row has the worker's marginal
 * product, MRP = P × MP, the wage needed to hire that many workers (the market
 * wage, or the supply curve in a monopsony) and the marginal factor cost. The
 * firm keeps hiring while MRP ≥ MFC: in a competitive labor market MFC is the
 * wage; in a monopsony MFC is the new worker's wage plus the raise given to
 * everyone already hired. 'competitive' also reports the monopsony's
 * benchmark (hire where MRP meets supply). Exported for tests.
 */
export function laborMarket({ price, productivity = 1, wage = 18, mode = 'competitive' }) {
  const rows = MP.map((m, i) => {
    const n = i + 1;
    const mp = m * productivity;
    const w = mode === 'monopsony' ? supplyWage(n) : wage;
    const mfc = mode === 'monopsony' ? n * supplyWage(n) - (n - 1) * supplyWage(n - 1) : wage;
    return { n, mp, mrp: price * mp, wage: w, mfc };
  });
  // MRP falls and MFC rises (or stays flat), so the firm hires a prefix of the rows.
  const hired = (cost) => rows.filter((r, i) => rows.slice(0, i + 1).every((x) => x.mrp >= cost(x) - 1e-9)).length;
  const l = hired((r) => r.mfc);
  const tp = rows.slice(0, l).reduce((s, r) => s + r.mp, 0);
  const paid = l ? rows[l - 1].wage : null;
  const out = { rows, l, wagePaid: paid, tp, revenue: price * tp, laborCost: l ? l * paid : 0, mode };
  if (mode === 'monopsony') {
    const lc = hired((r) => r.wage);
    out.competitive = { l: lc, wage: lc ? supplyWage(lc) : null };
  }
  return out;
}

const W = 300;
const H = 210;
const PAD = { l: 34, r: 40, t: 10, b: 28 };
const LMAX = 8;

/**
 * Labor demand (MRP) against the cost of labor. Change the price of the
 * output and workers' productivity to shift labor demand, and (in a
 * competitive labor market) the market wage. In a monopsony, the firm faces
 * the upward-sloping labor supply curve, so its MFC lies above it; compare
 * its hiring and wage with a competitive market's. Written for Apex from the
 * CED (topics 5.1–5.4), with exam-style integer worker rows.
 */
export default function LaborLab({ preset = 'competitive' }) {
  const mono = preset === 'monopsony';
  const [price, setPrice] = useState(4);
  const [prod, setProd] = useState(1);
  const [wage, setWage] = useState(18);
  const [compare, setCompare] = useState(false);
  const r = laborMarket({ price, productivity: prod, wage, mode: mono ? 'monopsony' : 'competitive' });

  const top = Math.max(r.rows[0].mrp, r.rows[LMAX - 1].mfc, wage);
  const YMAX = Math.max(40, Math.ceil(top / 20) * 20);
  const X = (l) => PAD.l + (l / LMAX) * (W - PAD.l - PAD.r);
  const Y = (v) => PAD.t + (1 - v / YMAX) * (H - PAD.t - PAD.b);
  const line = (key) => r.rows.map((x) => `${X(x.n).toFixed(1)},${Y(x[key]).toFixed(1)}`).join(' ');

  const edge = [['MRP', Y(r.rows[LMAX - 1].mrp), 'fill-info-400']];
  if (mono) edge.push(['S', Y(r.rows[LMAX - 1].wage), 'fill-success-400'], ['MFC', Y(r.rows[LMAX - 1].mfc), 'fill-warning-400']);
  else edge.push(['W = MFC', Y(wage), 'fill-warning-400']);
  edge.sort((m, n) => m[1] - n[1]);
  for (let i = 1; i < edge.length; i++) edge[i][1] = Math.max(edge[i][1], edge[i - 1][1] + 10);

  const slider = (label, value, set, min, max, step, text) => (
    <label className="block">
      <span className="text-body-sm text-content-primary">{label}: <strong>{text}</strong></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        className="w-full mt-1 accent-primary-500" aria-valuetext={text} />
    </label>
  );
  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary hover:bg-base-750'}`;

  const showC = mono && compare && r.competitive.l > 0;
  const last = r.l ? r.rows[r.l - 1] : null;
  const next = r.rows[r.l];
  let message;
  if (!r.l) message = `Even the first worker's MRP (${money(r.rows[0].mrp)}) is below the cost of hiring them (${money(r.rows[0].mfc)}), so the firm hires no one.`;
  else {
    message = `The firm hires ${r.l} worker${r.l > 1 ? 's' : ''}: worker ${r.l} adds ${money(last.mrp)} of revenue and costs ${money(last.mfc)}${mono ? ' at the margin' : ''}.`;
    message += next ? ` Worker ${next.n} would add ${money(next.mrp)} but cost ${money(next.mfc)}, so hiring stops.` : ' Every worker in the table is worth hiring.';
    if (mono) message += ` The firm pays the wage on the supply curve, ${money(r.wagePaid)}, which is below the last worker's MFC. A competitive labor market would hire ${r.competitive.l} at ${r.competitive.wage == null ? 'no wage' : money(r.competitive.wage)}${!next && r.competitive.l === r.l ? ' (both stop at the 8 workers in the table)' : ''}.`;
  }

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · {mono ? 'a monopsony hiring labor' : 'a firm hiring labor'}</p>
      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 items-start">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm mx-auto block" role="img"
          aria-label={`Marginal revenue product and labor cost: the firm hires ${r.l} workers at a wage of ${r.wagePaid == null ? 'none' : money(r.wagePaid)}`}>
          <line x1={X(0)} y1={Y(0)} x2={X(LMAX)} y2={Y(0)} className="stroke-border-strong" />
          <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(YMAX)} className="stroke-border-strong" />
          <g fill="none" strokeWidth="2">
            <polyline points={line('mrp')} className="stroke-info-400" />
            {mono ? <>
              <polyline points={line('wage')} className="stroke-success-400" />
              <polyline points={line('mfc')} className="stroke-warning-400" />
            </> : <line x1={X(0)} y1={Y(wage)} x2={X(LMAX)} y2={Y(wage)} className="stroke-warning-400" />}
          </g>
          {r.rows.map((x) => <circle key={x.n} cx={X(x.n)} cy={Y(x.mrp)} r="2.5" className={x.n <= r.l ? 'fill-info-400' : 'fill-base-850 stroke-info-400'} />)}
          {showC && <>
            <line x1={X(r.competitive.l)} y1={Y(r.competitive.wage)} x2={X(r.competitive.l)} y2={Y(0)} className="stroke-success-400" strokeDasharray="2 2" />
            <circle cx={X(r.competitive.l)} cy={Y(r.competitive.wage)} r="3" className="fill-success-400" />
            <line x1={X(0)} y1={Y(r.competitive.wage)} x2={X(r.competitive.l)} y2={Y(r.competitive.wage)} className="stroke-success-400" strokeDasharray="2 2" />
            {Math.abs(Y(r.competitive.wage) - Y(r.wagePaid)) > 9 && <text x={PAD.l - 4} y={Y(r.competitive.wage) + 3} fontSize="8" textAnchor="end" className="fill-success-400">Wc</text>}
            {r.competitive.l !== r.l && <text x={X(r.competitive.l)} y={Y(0) + 11} fontSize="9" textAnchor="middle" className="fill-success-400">Lc</text>}
          </>}
          {r.l > 0 && <>
            <line x1={X(r.l)} y1={Y(Math.max(last.mfc, last.mrp))} x2={X(r.l)} y2={Y(0)} className="stroke-content-muted" strokeDasharray="2 2" />
            <line x1={X(0)} y1={Y(r.wagePaid)} x2={X(r.l)} y2={Y(r.wagePaid)} className="stroke-content-primary" strokeDasharray="2 2" />
            <circle cx={X(r.l)} cy={Y(r.wagePaid)} r="3" className="fill-content-primary" />
            <text x={PAD.l - 4} y={Y(r.wagePaid) + 3} fontSize="8" textAnchor="end" className="fill-content-primary">W</text>
            <text x={X(r.l)} y={Y(0) + 11} fontSize="9" textAnchor="middle" className="fill-content-primary">L*</text>
          </>}
          {edge.map(([t, y, cls]) => <text key={t} x={X(LMAX) + 5} y={Math.min(Y(0) - 2, Math.max(PAD.t + 6, y + 3))} fontSize="9" className={cls}>{t}</text>)}
          {[1, 2, 3, 4, 5, 6, 7, 8].filter((n) => n !== r.l && !(showC && n === r.competitive.l)).map((n) => <text key={n} x={X(n)} y={Y(0) + 11} fontSize="8" textAnchor="middle" className="fill-content-muted">{n}</text>)}
          <text x={X(LMAX)} y={H - 4} fontSize="9" textAnchor="end" className="fill-content-muted">Workers (L)</text>
          <text x="4" y={PAD.t + 6} fontSize="9" className="fill-content-muted">$</text>
          {[0, YMAX / 2, YMAX].filter((v) => [r.wagePaid, showC ? r.competitive.wage : null].every((w) => w == null || Math.abs(Y(v) - Y(w)) > 9)).map((v) => <text key={v} x={PAD.l - 12} y={Y(v) + 3} fontSize="8" textAnchor="end" className="fill-content-muted">{v}</text>)}
        </svg>
        <table className="w-full text-body-sm text-center tabular-nums">
          <caption className="sr-only">Each worker's marginal product, marginal revenue product, wage and marginal factor cost</caption>
          <thead>
            <tr className="text-content-muted">
              <th scope="col" className="font-normal pb-1 border-b border-border-subtle">L</th>
              <th scope="col" className="font-normal pb-1 border-b border-border-subtle">MP</th>
              <th scope="col" className="font-normal pb-1 border-b border-border-subtle text-info-400">MRP</th>
              <th scope="col" className="font-normal pb-1 border-b border-border-subtle">Wage</th>
              <th scope="col" className="font-normal pb-1 border-b border-border-subtle text-warning-400">MFC</th>
            </tr>
          </thead>
          <tbody>
            {r.rows.map((x) => (
              <tr key={x.n} className={x.n <= r.l ? 'text-content-primary' : 'text-content-muted'}>
                <td className="py-0.5">{x.n}</td>
                <td>{Math.round(x.mp * 100) / 100}</td>
                <td>{money(x.mrp)}</td>
                <td>{money(x.wage)}</td>
                <td>{money(x.mfc)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-body-sm mt-3">
        <dt className="text-content-muted">Workers hired</dt><dd className="text-content-primary">{r.l}{r.l ? ' (MRP ≥ MFC)' : ''}</dd>
        <dt className="text-content-muted">Wage paid</dt><dd className="text-content-primary">{r.wagePaid == null ? '—' : money(r.wagePaid)}</dd>
        <dt className="text-content-muted">Output (total product)</dt><dd className="text-content-primary">{Math.round(r.tp * 100) / 100} units</dd>
        <dt className="text-content-muted">Total labor cost</dt><dd className="text-content-primary">{money(r.laborCost)}</dd>
      </dl>
      <div className="grid sm:grid-cols-3 gap-x-6 gap-y-2 mt-3">
        {slider('Output price', price, setPrice, 1, 10, 0.5, money(price))}
        {slider('Worker productivity', prod, setProd, 0.5, 2, 0.25, `${Math.round(prod * 100)}%`)}
        {!mono && slider('Market wage', wage, setWage, 4, 60, 1, money(wage))}
      </div>
      {mono && <button type="button" aria-pressed={compare} onClick={() => setCompare(!compare)} className={`${btn(compare)} mt-3`}>Show the competitive outcome</button>}
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">{message}</p>
    </div>
  );
}
