import React, { useRef, useState } from 'react';
import { SimTitle } from './plot';

/**
 * Net electric field at (x, y) from point charges [{ q, x, y }], by
 * superposition, in units where k = 1. Exported for tests.
 */
export function fieldAt(x, y, charges) {
  let ex = 0; let ey = 0;
  for (const c of charges) {
    const dx = x - c.x; const dy = y - c.y;
    const r2 = dx * dx + dy * dy;
    if (r2 < 1e-9) continue;
    const r = Math.sqrt(r2);
    ex += (c.q * dx) / (r2 * r);
    ey += (c.q * dy) / (r2 * r);
  }
  return [ex, ey];
}

/** Potential Σ q/r at (x, y), k = 1. r is floored at 1 so a grid point on a charge stays finite. Exported for tests. */
export function potentialAt(x, y, charges) {
  let v = 0;
  for (const c of charges) v += c.q / Math.max(1, Math.hypot(x - c.x, y - c.y));
  return v;
}

/**
 * Marching squares: line segments [x1, y1, x2, y2] where the sampled field
 * `grid[j][i]` (at x = i·step, y = j·step) crosses `level`. Saddle cells are
 * split by the cell's centre value. Exported for tests.
 */
export function contourSegments(grid, step, level) {
  const segs = [];
  const lerp = (a, b) => (level - a) / (b - a);
  for (let j = 0; j < grid.length - 1; j += 1) {
    for (let i = 0; i < grid[0].length - 1; i += 1) {
      const a = grid[j][i]; const b = grid[j][i + 1]; const c = grid[j + 1][i + 1]; const d = grid[j + 1][i];
      const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const x = i * step; const y = j * step;
      const T = [x + lerp(a, b) * step, y];
      const R = [x + step, y + lerp(b, c) * step];
      const B = [x + lerp(d, c) * step, y + step];
      const L = [x, y + lerp(a, d) * step];
      const centre = (a + b + c + d) / 4 > level;
      const pairs = {
        1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 6: [[T, B]], 7: [[T, L]],
        8: [[T, L]], 9: [[T, B]], 11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]],
        5: centre ? [[T, L], [B, R]] : [[T, R], [L, B]],
        10: centre ? [[T, R], [L, B]] : [[T, L], [B, R]],
      }[idx];
      for (const [p, q] of pairs) segs.push([p[0], p[1], q[0], q[1]]);
    }
  }
  return segs;
}

// The box is 30 cm × 20 cm: 1 unit = 1 mm. Charges are in nC, so with
// k = 9.0 × 10⁹ N·m²/C²: E = 9 × 10⁶ q/r² N/C and V = 9000 q/r V (r in mm).
const W = 300; const H = 200;
const COLS = 15; const ROWS = 10;
const STEP = 5;
const E_SI = 9e6; const V_SI = 9000;
const LEVELS = [-800, -400, -200, -100, -50, 0, 50, 100, 200, 400, 800];
const LETTERS = ['A', 'B', 'C'];

export const PRESETS = {
  single: { label: 'One charge', charges: [{ q: 2, x: 150, y: 100 }] },
  dipole: { label: 'Dipole', charges: [{ q: 2, x: 100, y: 100 }, { q: -2, x: 200, y: 100 }] },
  like: { label: 'Like charges', charges: [{ q: 2, x: 100, y: 100 }, { q: 2, x: 200, y: 100 }] },
  unequal: { label: 'Unequal pair', charges: [{ q: 3, x: 100, y: 100 }, { q: -1, x: 200, y: 100 }] },
  three: { label: 'Three charges', charges: [{ q: 2, x: 90, y: 140 }, { q: 2, x: 210, y: 140 }, { q: -2, x: 150, y: 50 }] },
};

const sig = (n) => {
  const a = Math.abs(n);
  if (a < 0.5) return '0';
  if (a >= 1e4) { const e = Math.floor(Math.log10(a)); return `${(n / 10 ** e).toFixed(1).replace('-', '−')} × 10${String(e).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')}`; }
  return Math.round(n).toLocaleString('en-US').replace('-', '−');
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * Drag point charges and a probe around a 30 cm × 20 cm box. Arrows show
 * the direction of E (brighter = stronger); optional equipotentials show V.
 * The probe reads E, V and the force on a ±1 nC test charge. Charge values,
 * presets and toggles are all keyboard reachable; charges and the probe move
 * with the arrow keys when focused. `preset` lets the tutor open a layout;
 * `equipotentials` starts with those lines on.
 */
export default function FieldMap({ preset = 'dipole', equipotentials = false }) {
  const start = PRESETS[preset] ? preset : 'dipole';
  const [charges, setCharges] = useState(PRESETS[start].charges);
  const [active, setActive] = useState(start);
  const [probe, setProbe] = useState({ x: 150, y: 50 });
  const [testSign, setTestSign] = useState(1);
  const [showV, setShowV] = useState(equipotentials);
  const [showArrows, setShowArrows] = useState(true);
  const svgRef = useRef(null);
  const drag = useRef(null);

  const live = charges.filter((c) => c.q !== 0);

  const toSvg = (e) => {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return { x: clamp(p.x, 10, W - 10), y: clamp(p.y, 10, H - 10) };
  };
  // A charge can't sit on top of another one.
  const placeCharge = (i, p) => setCharges((cs) => (cs.some((c, k) => k !== i && Math.hypot(c.x - p.x, c.y - p.y) < 22)
    ? cs : cs.map((c, k) => (k === i ? { ...c, x: p.x, y: p.y } : c))));
  const move = (target, p) => { if (target === 'probe') setProbe(p); else placeCharge(target, p); };

  const onDown = (target) => (e) => { e.preventDefault(); drag.current = target; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const onMove = (e) => { if (drag.current !== null) move(drag.current, toSvg(e)); };
  const onUp = () => { drag.current = null; };
  const onKey = (target, at) => (e) => {
    const d = e.shiftKey ? 20 : 5;
    const delta = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key];
    if (!delta) return;
    e.preventDefault();
    move(target, { x: clamp(at.x + delta[0], 10, W - 10), y: clamp(at.y + delta[1], 10, H - 10) });
  };

  const choose = (k) => { setActive(k); setCharges(PRESETS[k].charges); };
  const setQ = (i, q) => { setActive(null); setCharges((cs) => cs.map((c, k) => (k === i ? { ...c, q } : c))); };

  // Arrow grid.
  const cells = [];
  let max = 0;
  for (let i = 0; i < COLS; i += 1) {
    for (let j = 0; j < ROWS; j += 1) {
      const x = (i + 0.5) * (W / COLS); const y = (j + 0.5) * (H / ROWS);
      if (live.some((c) => Math.hypot(x - c.x, y - c.y) < 17)) continue;
      const [ex, ey] = fieldAt(x, y, live);
      const m = Math.hypot(ex, ey);
      max = Math.max(max, m);
      if (m > 0) cells.push({ x, y, ux: ex / m, uy: ey / m, m });
    }
  }

  // Equipotentials.
  let contours = [];
  if (showV && live.length) {
    const grid = [];
    for (let j = 0; j <= H / STEP; j += 1) {
      const row = [];
      for (let i = 0; i <= W / STEP; i += 1) row.push(V_SI * potentialAt(i * STEP, j * STEP, live));
      grid.push(row);
    }
    contours = LEVELS.map((level) => ({ level, segs: contourSegments(grid, STEP, level) })).filter((c) => c.segs.length);
  }

  // Probe readings, in SI. SVG y points down, so flip it for the angle.
  const near = live.find((c) => Math.hypot(probe.x - c.x, probe.y - c.y) < 12);
  const [px, py] = fieldAt(probe.x, probe.y, live);
  const E = E_SI * Math.hypot(px, py);
  const V = V_SI * potentialAt(probe.x, probe.y, live);
  const angle = ((Math.atan2(-py, px) * 180) / Math.PI + 360) % 360;
  const F = E * 1e-9 * 1e6; // on 1 nC, in μN
  const ux = E > 0 ? px / Math.hypot(px, py) : 0; const uy = E > 0 ? py / Math.hypot(px, py) : 0;
  // How much the individual fields cancel: |ΣE| against Σ|E|.
  const parts = E_SI * live.reduce((sum, c) => sum + Math.abs(c.q) / Math.max(1, (probe.x - c.x) ** 2 + (probe.y - c.y) ** 2), 0);

  let note = '';
  if (!live.length) note = 'No charges, no field: every reading is zero.';
  else if (near) note = 'The probe is on top of a charge, where a point charge\'s field has no finite value. Drag it off.';
  else if (live.length > 1 && E < 0.1 * parts) note = `The charges' fields nearly cancel here: E is only ${Math.round((100 * E) / parts)}% of what they would add to if they all pointed the same way. ` + (Math.abs(V) > 5 ? `V is ${sig(V)} V, though: zero field does not mean zero potential.` : '');
  else if (Math.abs(V) < 5) note = 'V is about zero here, yet E is not: zero potential does not mean zero field.';
  else note = `E points ${testSign > 0 ? 'the same way as the force on the positive test charge' : 'opposite to the force on the negative test charge'}, ${showV ? 'from higher V toward lower V, crossing the equipotentials at right angles.' : 'away from + charges and toward − charges.'}`;

  const caption = `Charges ${live.map((c) => `${c.q > 0 ? '+' : '−'}${Math.abs(c.q)} nC`).join(', ') || 'none'}; at the probe E is ${sig(E)} N/C at ${Math.round(angle)} degrees and V is ${sig(V)} V`;

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>electric field and potential</SimTitle>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Charge layout">
        {Object.entries(PRESETS).map(([k, p]) => (
          <button key={k} type="button" onClick={() => choose(k)} aria-pressed={active === k}
            className={`px-3 py-1.5 rounded-md border text-body-sm transition-colors ${active === k ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary hover:text-content-primary'}`}>
            {p.label}
          </button>
        ))}
      </div>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block rounded-md bg-base-900 mt-3 select-none" role="group"
        aria-label={caption} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        onClick={(e) => { if (e.target === svgRef.current || e.target.dataset.bg) setProbe(toSvg(e)); }}>
        <rect data-bg="1" x="0" y="0" width={W} height={H} fill="transparent" />
        {contours.map(({ level, segs }) => (
          <path key={level} d={segs.map((s) => `M${s[0].toFixed(1)} ${s[1].toFixed(1)}L${s[2].toFixed(1)} ${s[3].toFixed(1)}`).join('')}
            fill="none" strokeWidth={level === 0 ? 1.2 : 1} strokeDasharray={level === 0 ? '4 3' : undefined} pointerEvents="none"
            className={level > 0 ? 'stroke-error-400' : level < 0 ? 'stroke-info-400' : 'stroke-content-muted'} style={{ opacity: level === 0 ? 0.9 : 0.6 }} />
        ))}
        {showArrows && cells.map((c) => {
          const o = Math.max(0.15, Math.min(1, 1 + Math.log10(c.m / max) / 2.2)); // log scale: strength spans orders of magnitude
          const len = 7;
          return (
            <g key={`${c.x},${c.y}`} style={{ opacity: o }} pointerEvents="none">
              <line x1={c.x - c.ux * len} y1={c.y - c.uy * len} x2={c.x + c.ux * len} y2={c.y + c.uy * len} strokeWidth="1.4" className="stroke-primary-400" />
              <polygon points={`${c.x + c.ux * len},${c.y + c.uy * len} ${c.x + c.ux * (len - 4) - c.uy * 2.5},${c.y + c.uy * (len - 4) + c.ux * 2.5} ${c.x + c.ux * (len - 4) + c.uy * 2.5},${c.y + c.uy * (len - 4) - c.ux * 2.5}`} className="fill-primary-400" />
            </g>
          );
        })}
        {/* 5 cm scale bar */}
        <line x1="8" y1={H - 8} x2="58" y2={H - 8} className="stroke-content-muted" strokeWidth="1.5" pointerEvents="none" />
        <text x="33" y={H - 12} fontSize="11" textAnchor="middle" className="fill-content-muted" pointerEvents="none">5 cm</text>
        {charges.map((c, i) => (
          <g key={i} tabIndex={0} role="button" aria-label={`Charge ${LETTERS[i]}, ${c.q} nC. Arrow keys move it.`}
            onPointerDown={onDown(i)} onKeyDown={onKey(i, c)} style={{ cursor: 'grab', touchAction: 'none', outline: 'none' }} className="group">
            <circle cx={c.x} cy={c.y} r="17" fill="transparent" />
            <circle cx={c.x} cy={c.y} r="12" fill="none" strokeWidth="2" className="stroke-content-primary opacity-0 group-focus-visible:opacity-100" />
            <circle cx={c.x} cy={c.y} r="9" className={c.q > 0 ? 'fill-error-400' : c.q < 0 ? 'fill-info-400' : 'fill-base-750'} />
            <text x={c.x} y={c.y + 4} fontSize="11" textAnchor="middle" className="fill-base-950 font-bold" pointerEvents="none">{c.q > 0 ? '+' : c.q < 0 ? '−' : '0'}</text>
            <text x={c.x + 12} y={c.y - 9} fontSize="11" className="fill-content-secondary" pointerEvents="none">{LETTERS[i]}</text>
          </g>
        ))}
        <g tabIndex={0} role="button" aria-label="Probe. Arrow keys move it." onPointerDown={onDown('probe')} onKeyDown={onKey('probe', probe)}
          style={{ cursor: 'grab', touchAction: 'none', outline: 'none' }} className="group">
          <circle cx={probe.x} cy={probe.y} r="15" fill="transparent" />
          {!near && E > 0 && (
            <line x1={probe.x} y1={probe.y} x2={probe.x + ux * 24 * testSign} y2={probe.y + uy * 24 * testSign} strokeWidth="2.5"
              className="stroke-warning-400" markerEnd="url(#fm-head)" pointerEvents="none" />
          )}
          <circle cx={probe.x} cy={probe.y} r="8" fill="none" strokeWidth="1.5" className="stroke-content-primary opacity-0 group-focus-visible:opacity-100" />
          <circle cx={probe.x} cy={probe.y} r="5" strokeWidth="2" className="fill-base-900 stroke-warning-400" />
        </g>
        <defs>
          <marker id="fm-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto" className="text-warning-400">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
      </svg>
      <p className="text-caption text-content-muted text-center mt-1">
        Drag the charges and the amber probe, or tap to move the probe. The amber arrow is the force on the test charge.
        {showV && <span className="block"><span className="text-error-400">━</span> positive V <span className="text-info-400 ml-2">━</span> negative V <span className="ml-2">┅ V = 0</span> (lines at ±50, 100, 200, 400, 800 V)</span>}
      </p>

      <div className="grid grid-cols-2 wide:grid-cols-4 gap-2 mt-3 text-center">
        {[['|E| at probe', near ? '—' : `${sig(E)} N/C`], ['Direction of E', near || E < 0.5 ? '—' : `${Math.round(angle)}° from +x`], ['V at probe', near ? '—' : `${sig(V)} V`],
          [`Force on ${testSign > 0 ? '+' : '−'}1 nC`, near ? '—' : `${F < 0.05 ? '0' : F < 10 ? F.toFixed(1) : sig(F)} μN`]].map(([label, value]) => (
          <div key={label} className="p-2 rounded-md bg-base-800">
            <div className="text-body font-semibold text-content-primary tabular-nums">{value}</div>
            <div className="text-caption text-content-muted">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid wide:grid-cols-3 gap-x-6 gap-y-3 mt-3">
        {charges.map((c, i) => (
          <label key={i} className="block">
            <span className="text-body-sm text-content-primary">Charge {LETTERS[i]}: <strong>{c.q > 0 ? '+' : c.q < 0 ? '−' : ''}{Math.abs(c.q)} nC</strong></span>
            <input type="range" min="-3" max="3" step="1" value={c.q} onChange={(e) => setQ(i, Number(e.target.value))}
              className="w-full mt-1 accent-primary-500" aria-valuetext={`${c.q} nanocoulombs`} />
          </label>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-body-sm text-content-primary">
        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={showArrows} onChange={(e) => setShowArrows(e.target.checked)} className="accent-primary-500" /> Field arrows</label>
        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={showV} onChange={(e) => setShowV(e.target.checked)} className="accent-primary-500" /> Equipotentials</label>
        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={testSign < 0} onChange={(e) => setTestSign(e.target.checked ? -1 : 1)} className="accent-primary-500" /> Negative test charge</label>
      </div>

      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">{note}</p>
      <p className="text-caption text-content-muted mt-1">The box is 30 cm × 20 cm. Arrows show direction only; a stronger color means a stronger field. k = 9.0 × 10⁹ N·m²/C².</p>
    </div>
  );
}
