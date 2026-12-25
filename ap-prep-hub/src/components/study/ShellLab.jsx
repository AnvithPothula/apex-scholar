import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num } from './plot';

// A point charge at the center of a conducting shell: induced charge, and E and V against r. AP Physics C: E&M (10.1). Original to Apex.
export const [A, B] = [3, 5]; // the shell's inner and outer radius, cm
const K = 900; // k × 1 nC, in V·cm
/** Charges in nC, r in cm. E in kV/m (outward is positive), V in volts. Exported for tests. */
export function shell({ q, Q, grounded = false, r }) {
  const inner = q ? -q : 0;
  const outer = grounded ? 0 : Q + q;
  const Vs = (K * outer) / B;
  const E = r < A ? (0.1 * K * q) / r ** 2 : r <= B ? 0 : (0.1 * K * outer) / r ** 2;
  const V = r < A ? Vs + K * q * (1 / r - 1 / A) : r <= B ? Vs : (K * outer) / r;
  return { inner, outer, net: inner + outer, E, V };
}

const U = 14; // pixels per cm
const [CX, CY] = [160, 88];
/** Plus or minus signs evenly around a circle, four for each nC. */
function Ring({ charge, r }) {
  const n = Math.round(Math.abs(charge) * 4);
  return Array.from({ length: n }, (_, i) => {
    const t = ((i + 0.5) / n) * 2 * Math.PI;
    const [x, y] = [CX + r * Math.cos(t), CY + r * Math.sin(t)];
    return <path key={i} d={`M${x - 3.2} ${y}h6.4${charge > 0 ? 'm-3.2 -3.2v6.4' : ''}`} strokeWidth="2" className={charge > 0 ? 'stroke-error-400' : 'stroke-info-400'} />;
  });
}
const nC = (v) => `${v > 0 ? '+' : ''}${num(v, 1)} nC`;
const SHOW = [{ id: 'E', label: 'Field E' }, { id: 'V', label: 'Potential V' }];

export default function ShellLab({ preset }) {
  const [q, setq] = useState(preset === 'empty' ? 0 : 2);
  const [Q, setQ] = useState(preset === 'empty' ? 2 : 1);
  const [grounded, setGrounded] = useState(false);
  const [r, setR] = useState(8);
  const [show, setShow] = useState('E');
  const at = (x) => shell({ q, Q, grounded, r: x });
  const now = at(r);
  const f = (x) => at(x)[show];
  // Scaled to the values at the shell and a little way in; the curve runs off the top near the point charge.
  const seen = [show === 'E' ? 2.6 : 1.5, A - 0.001, A, B + 0.001].map(f);
  const top = Math.max(show === 'E' ? 4 : 200, ...seen.map(Math.abs)) * 1.15;
  const p = makePlot([0, 10], [seen.some((v) => v < -1e-9) ? -top : -0.12 * top, seen.some((v) => v > 1e-9) || !seen.some((v) => v < -1e-9) ? top : 0.12 * top], 320, 190);
  const where = r < A ? 'in the cavity' : r <= B ? 'inside the metal' : 'outside';
  return (
    <SimCard title="A charge inside a conducting shell">
      <svg viewBox="0 0 320 176" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img"
        aria-label={`Charge ${nC(q)} at the center. Shell: ${nC(now.inner)} on the inner surface and ${nC(now.outer)} on the outer surface${grounded ? ', grounded' : ''}`}>
        <path d={`M${CX + B * U} ${CY}A${B * U} ${B * U} 0 1 0 ${CX - B * U} ${CY}A${B * U} ${B * U} 0 1 0 ${CX + B * U} ${CY}ZM${CX + A * U} ${CY}A${A * U} ${A * U} 0 1 1 ${CX - A * U} ${CY}A${A * U} ${A * U} 0 1 1 ${CX + A * U} ${CY}Z`} fillRule="evenodd" className="fill-base-750 stroke-content-muted" />
        <Ring charge={now.inner} r={A * U + 6} />
        <Ring charge={now.outer} r={B * U - 6} />
        {grounded && <path d={`M${CX - B * U} ${CY}H60V150M46 150h28M51 155h18M56 160h8`} fill="none" strokeWidth="2" className="stroke-content-primary" />}
        {q !== 0 && <><circle cx={CX} cy={CY} r="9" className={q > 0 ? 'fill-error-500' : 'fill-info-500'} /><path d={`M${CX - 4.5} ${CY}h9${q > 0 ? 'm-4.5 -4.5v9' : ''}`} strokeWidth="2.2" className="stroke-base-950" /></>}
        <circle cx={CX + r * U} cy={CY} r="5" className="fill-primary-500 stroke-base-900" strokeWidth="2" />
        {Math.abs(now.E) > 0.005 && <path d={now.E > 0 ? `M${CX + r * U + 7} ${CY}h14m-5 -4l5 4l-5 4` : `M${CX + r * U - 7} ${CY}h-14m5 -4l-5 4l5 4`} fill="none" strokeWidth="2" className="stroke-warning-400" />}
      </svg>
      <p className="mt-2 text-caption text-content-muted">The green dot is the point you measure at. The arrow shows the direction of E there.</p>
      <Slider label="Charge at the center" value={q} text={q ? nC(q) : 'none'} onChange={setq} min={-3} max={3} step={1} />
      <Slider label="Net charge given to the shell" value={Q} text={grounded ? 'set by the ground' : nC(Q)} onChange={(v) => { setQ(v); setGrounded(false); }} min={-3} max={3} step={1} />
      <Slider label="Distance from the center" value={r} text={`${num(r, 1)} cm, ${where}`} onChange={setR} min={0.5} max={10} step={0.1} />
      <div className="mt-3 mb-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={grounded} onClick={() => setGrounded(!grounded)} className={btn(grounded)}>{grounded ? 'Shell is grounded' : 'Ground the shell'}</button>
      </div>
      <Picker label="Graph" list={SHOW} id={show} onPick={setShow} />
      <Plot p={p} label={`${show} against distance from the center`} xName="r (cm)" yName={show === 'E' ? 'E (kV/m)' : 'V (volts)'}>
        <rect x={p.X(A)} y="0" width={p.X(B) - p.X(A)} height={p.h} className="fill-content-muted" opacity="0.2" />
        {[[0.2, A - 1e-6], [A, B], [B + 1e-6, 10]].map((part) => <path key={part[0]} d={curve(p, f, part, 140)} fill="none" strokeWidth="2.5" className="stroke-primary-500" />)}
        <circle cx={p.X(r)} cy={p.Y(f(r))} r="5" className="fill-primary-500 stroke-base-900" strokeWidth="2" />
      </Plot>
      <p className="mt-1 text-center text-caption text-content-muted">The gray band is the metal, from {A} to {B} cm.</p>
      <Readout rows={[
        ['Charge on the inner surface', nC(now.inner)],
        ['Charge on the outer surface', nC(now.outer)],
        ['E at the dot', `${num(now.E, 1)} kV/m`],
        ['V at the dot', `${num(now.V, 0)} V`],
      ]}>
        <p>{r < A ? (q ? 'In the cavity, only the center charge makes a field. The shell’s charges change V here, but not E.' : 'The cavity is empty, so E is zero and V is the same as in the metal. This is shielding.')
          : r <= B ? 'E is zero inside the metal. A Gaussian surface here must hold zero net charge, which is why the inner surface has exactly −q.'
            : grounded ? 'Electrons moved between the shell and the ground until V was zero. Nothing is left on the outer surface, so there is no field outside.'
              : 'From outside, the shell looks like one point charge equal to the charge on its outer surface, Q + q.'}</p>
      </Readout>
    </SimCard>
  );
}
