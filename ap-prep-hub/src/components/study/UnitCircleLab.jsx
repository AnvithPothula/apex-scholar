import React, { useState } from 'react';

/**
 * The unit circle (AP Precalculus 3.2–3.5): an angle in standard position
 * meets the unit circle at P = (cos θ, sin θ); tan θ is the slope of the
 * terminal ray. Beside it, the chosen function is "unwrapped" into its graph.
 * Steps through the 17 standard angles so the exact values are shown.
 */
export const ANGLES = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
const RAD = ['0', 'π/6', 'π/4', 'π/3', 'π/2', '2π/3', '3π/4', '5π/6', 'π', '7π/6', '5π/4', '4π/3', '3π/2', '5π/3', '7π/4', '11π/6', '2π'];
const EXACT = { // by reference angle: [cos, sin, tan]
  0: ['1', '0', '0'], 30: ['√3/2', '1/2', '√3/3'], 45: ['√2/2', '√2/2', '1'], 60: ['1/2', '√3/2', '√3'], 90: ['0', '1', null],
};
const sgn = (v) => (Math.abs(v) < 1e-9 ? 0 : Math.sign(v));
const signed = (s, v) => (s === '0' || sgn(v) >= 0 ? s : `−${s}`);

/** Exact and decimal values at a standard angle (degrees). Exported for tests. */
export function unitCircleAt(deg) {
  const t = (deg * Math.PI) / 180;
  const ref = deg <= 90 ? deg : deg <= 180 ? 180 - deg : deg <= 270 ? deg - 180 : 360 - deg;
  const [c, s, tn] = EXACT[ref];
  const cos = Math.cos(t), sin = Math.sin(t);
  const quadrant = deg % 90 === 0 ? null : Math.floor(deg / 90) + 1;
  return {
    rad: RAD[ANGLES.indexOf(deg)], ref, quadrant, cos, sin,
    tan: tn === null ? null : sin / cos,
    exact: { cos: signed(c, cos), sin: signed(s, sin), tan: tn === null ? null : signed(tn, sgn(cos) * sgn(sin) || 1) },
  };
}

const FN = {
  sin: { label: 'sin θ', f: Math.sin, y: 1.5 },
  cos: { label: 'cos θ', f: Math.cos, y: 1.5 },
  tan: { label: 'tan θ', f: Math.tan, y: 4 },
};
const AXIS = ['the positive x-axis', '', '', '', 'the positive y-axis', '', '', '', 'the negative x-axis', '', '', '', 'the negative y-axis', '', '', '', 'the positive x-axis'];
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

// Circle panel: 240 × 240; unit radius 64 px so tan = ±√3 still fits.
const C = 120, R = 64;
// Graph panel: θ from 0 to 2π.
const GW = 300, GH = 190, GL = 26, GR = 8, GT = 10, GB = 24;
const gx = (t) => GL + (t / (2 * Math.PI)) * (GW - GL - GR);

export default function UnitCircleLab() {
  const [i, setI] = useState(7);
  const [fn, setFn] = useState('sin');
  const deg = ANGLES[i];
  const v = unitCircleAt(deg);
  const t = (deg * Math.PI) / 180;
  const px = C + R * v.cos, py = C - R * v.sin;
  const F = FN[fn];
  const gy = (y) => GT + ((F.y - y) / (2 * F.y)) * (GH - GT - GB);
  const val = fn === 'sin' ? v.sin : fn === 'cos' ? v.cos : v.tan;

  // The graph, broken at tangent's asymptotes.
  let d = '';
  let pen = false;
  for (let k = 0; k <= 240; k++) {
    const th = (k / 240) * 2 * Math.PI;
    const y = F.f(th);
    if (fn === 'tan' && Math.abs(Math.cos(th)) < 0.03) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${gx(th).toFixed(1)},${gy(Math.max(-F.y - 1, Math.min(F.y + 1, y))).toFixed(1)}`;
    pen = true;
  }
  const arc = deg === 0 ? '' : deg === 360
    ? `M${C + 22},${C} A22,22 0 1,0 ${C - 22},${C} A22,22 0 1,0 ${C + 22},${C}`
    : `M${C + 22},${C} A22,22 0 ${deg > 180 ? 1 : 0},0 ${(C + 22 * Math.cos(t)).toFixed(1)},${(C - 22 * Math.sin(t)).toFixed(1)}`;

  const where = v.quadrant ? `is in Quadrant ${['I', 'II', 'III', 'IV'][v.quadrant - 1]} with reference angle ${RAD[ANGLES.indexOf(v.ref)]}` : `lies on ${AXIS[i]}`;
  const tanNote = v.exact.tan === null
    ? 'tan θ is undefined because cos θ = 0: the terminal ray is vertical.'
    : `tan θ = sin θ / cos θ = ${v.exact.tan}, the slope of the terminal ray.`;

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · the unit circle</p>
      <div className="grid md:grid-cols-2 gap-3 items-center">
        <svg viewBox="0 0 240 240" className="w-full max-w-[16rem] mx-auto block" role="img" aria-label={`Unit circle at θ = ${v.rad}: P = (${v.exact.cos}, ${v.exact.sin})`}>
          <defs><clipPath id="uc-clip"><rect x="0" y="0" width="240" height="240" /></clipPath></defs>
          <g clipPath="url(#uc-clip)">
            <line x1="4" y1={C} x2="236" y2={C} className="stroke-content-muted" />
            <line x1={C} y1="4" x2={C} y2="236" className="stroke-content-muted" />
            <circle cx={C} cy={C} r={R} fill="none" className="stroke-border-strong" strokeWidth="1.5" />
            {fn === 'tan' && v.tan !== null && <>
              <line x1={C + R} y1="0" x2={C + R} y2="240" className="stroke-warning-400" strokeDasharray="3 3" />
              <line x1={C - 240} y1={C + 240 * v.tan} x2={C + 240} y2={C - 240 * v.tan} className="stroke-warning-400" strokeDasharray="2 3" />
              <circle cx={C + R} cy={C - R * v.tan} r="4" className="fill-warning-400" />
            </>}
            <path d={arc} fill="none" className="stroke-content-secondary" />
            <line x1={C} y1={C} x2={px} y2={py} className="stroke-content-primary" strokeWidth="2" />
            <line x1={C} y1={C} x2={px} y2={C} className="stroke-primary-400" strokeWidth="3" />
            <line x1={px} y1={C} x2={px} y2={py} className="stroke-accent-400" strokeWidth="3" />
            <circle cx={px} cy={py} r="5" className="fill-content-primary" />
          </g>
          <text x={px + (v.cos >= 0 ? 6 : -6)} y={py + (v.sin >= 0 ? -6 : 14)} fontSize="12" textAnchor={v.cos >= 0 ? 'start' : 'end'} className="fill-content-primary">P</text>
          <text x={C + R + 3} y={C + 13} fontSize="10" className="fill-content-muted">1</text>
        </svg>
        <svg viewBox={`0 0 ${GW} ${GH}`} className="w-full block" role="img" aria-label={`Graph of y = ${F.label} with the point at θ = ${v.rad}`}>
          <defs><clipPath id="uc-graph"><rect x={GL} y={GT} width={GW - GL - GR} height={GH - GT - GB} /></clipPath></defs>
          <line x1={GL} y1={gy(0)} x2={GW - GR} y2={gy(0)} className="stroke-content-muted" />
          <line x1={GL} y1={GT} x2={GL} y2={GH - GB} className="stroke-content-muted" />
          {[1, 2, 3, 4].map((q) => <g key={q}>
            <line x1={gx((q * Math.PI) / 2)} y1={gy(0) - 3} x2={gx((q * Math.PI) / 2)} y2={gy(0) + 3} className="stroke-content-muted" />
            <text x={gx((q * Math.PI) / 2)} y={GH - 8} fontSize="10" textAnchor="middle" className="fill-content-muted">{['π/2', 'π', '3π/2', '2π'][q - 1]}</text>
          </g>)}
          {[F.y > 2 ? 4 : 1, F.y > 2 ? -4 : -1].map((y) => <text key={y} x={GL - 4} y={gy(y) + 3} fontSize="10" textAnchor="end" className="fill-content-muted">{y < 0 ? `−${-y}` : y}</text>)}
          {fn === 'tan' && [Math.PI / 2, (3 * Math.PI) / 2].map((a) => <line key={a} x1={gx(a)} y1={GT} x2={gx(a)} y2={GH - GB} className="stroke-content-muted" strokeDasharray="3 3" />)}
          <g clipPath="url(#uc-graph)">
            <path d={d} fill="none" strokeWidth="2.5" className={fn === 'cos' ? 'stroke-primary-400' : fn === 'sin' ? 'stroke-accent-400' : 'stroke-warning-400'} />
            {val !== null && <>
              <line x1={gx(t)} y1={gy(0)} x2={gx(t)} y2={gy(val)} className="stroke-content-secondary" strokeDasharray="2 2" />
              <circle cx={gx(t)} cy={gy(val)} r="5" className="fill-content-primary" />
            </>}
          </g>
        </svg>
      </div>
      <div className="flex flex-wrap gap-2 my-3" role="radiogroup" aria-label="Function to graph">
        {Object.keys(FN).map((k) => <button key={k} type="button" role="radio" aria-checked={fn === k} onClick={() => setFn(k)} className={btn(fn === k)}>{FN[k].label}</button>)}
      </div>
      <label className="block text-body-sm text-content-secondary">
        <span className="flex justify-between"><span>Angle θ</span><span className="font-semibold text-content-primary">{v.rad} ({deg}°)</span></span>
        <input type="range" min="0" max={ANGLES.length - 1} step="1" value={i} onChange={(e) => setI(Number(e.target.value))} className="w-full accent-primary-500" aria-label="Angle θ" aria-valuetext={`${v.rad} radians, ${deg} degrees`} />
      </label>
      <div className="rounded bg-base-800 p-3 mt-3" aria-live="polite">
        <dl className="grid grid-cols-3 gap-2 text-body-sm mb-2 text-center">
          <div><dt className="text-primary-400">cos θ (x)</dt><dd className="font-semibold text-content-primary">{v.exact.cos}</dd></div>
          <div><dt className="text-accent-400">sin θ (y)</dt><dd className="font-semibold text-content-primary">{v.exact.sin}</dd></div>
          <div><dt className="text-warning-400">tan θ (slope)</dt><dd className="font-semibold text-content-primary">{v.exact.tan ?? 'undefined'}</dd></div>
        </dl>
        <p className="text-body-sm text-content-secondary">θ = {v.rad} {where}, so P = ({v.exact.cos}, {v.exact.sin}). {tanNote}</p>
      </div>
    </div>
  );
}
