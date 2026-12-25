import React, { useRef, useState } from 'react';
import { SimCard, btn, useFrame } from './plot';

/**
 * VSEPR shapes for a central atom with identical outer atoms, keyed by
 * electron domains and lone pairs. Hybridization only for ≤ 4 domains: the
 * AP Chemistry CED excludes hybridization involving d orbitals.
 * Exported for tests.
 */
export const SHAPES = {
  '2-0': { electron: 'linear', shape: 'linear', angle: '180°', example: 'CO₂', polar: false },
  '3-0': { electron: 'trigonal planar', shape: 'trigonal planar', angle: '120°', example: 'BF₃', polar: false },
  '3-1': { electron: 'trigonal planar', shape: 'bent', angle: 'slightly less than 120°', example: 'SO₂', polar: true },
  '4-0': { electron: 'tetrahedral', shape: 'tetrahedral', angle: '109.5°', example: 'CH₄', polar: false },
  '4-1': { electron: 'tetrahedral', shape: 'trigonal pyramidal', angle: 'about 107°', example: 'NH₃', polar: true },
  '4-2': { electron: 'tetrahedral', shape: 'bent', angle: 'about 104.5°', example: 'H₂O', polar: true },
  '5-0': { electron: 'trigonal bipyramidal', shape: 'trigonal bipyramidal', angle: '90° and 120°', example: 'PCl₅', polar: false },
  '5-1': { electron: 'trigonal bipyramidal', shape: 'seesaw', angle: 'less than 90° and 120°', example: 'SF₄', polar: true },
  '5-2': { electron: 'trigonal bipyramidal', shape: 'T-shaped', angle: 'less than 90°', example: 'ClF₃', polar: true },
  '5-3': { electron: 'trigonal bipyramidal', shape: 'linear', angle: '180°', example: 'XeF₂', polar: false },
  '6-0': { electron: 'octahedral', shape: 'octahedral', angle: '90°', example: 'SF₆', polar: false },
  '6-1': { electron: 'octahedral', shape: 'square pyramidal', angle: 'less than 90°', example: 'BrF₅', polar: true },
  '6-2': { electron: 'octahedral', shape: 'square planar', angle: '90°', example: 'XeF₄', polar: false },
};

const HYBRID = { 2: 'sp', 3: 'sp²', 4: 'sp³' };
const MAX_LP = { 2: 0, 3: 1, 4: 2, 5: 3, 6: 2 };

/** Shape record plus hybridization for `domains` electron domains, `lp` of them lone pairs. */
export function vsepr(domains, lp) {
  const s = SHAPES[`${domains}-${lp}`];
  return s && { ...s, bonded: domains - lp, hybrid: HYBRID[domains] || null };
}

// Unit directions of the electron domains. Lone pairs take the slots in
// LP_SLOTS: equatorial for 5 domains, opposite each other for 6, as VSEPR predicts.
const q = Math.sqrt(3) / 2;
const POS = {
  2: [[1, 0, 0], [-1, 0, 0]],
  3: [[0, 1, 0], [-q, -0.5, 0], [q, -0.5, 0]],
  4: [[0, 1, 0], [0.9428, -0.3333, 0], [-0.4714, -0.3333, 0.8165], [-0.4714, -0.3333, -0.8165]],
  5: [[1, 0, 0], [-0.5, 0, q], [-0.5, 0, -q], [0, 1, 0], [0, -1, 0]],
  6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]],
};
const LP_SLOTS = { 3: [0], 4: [0, 1], 5: [0, 1, 2], 6: [0, 1] };

/** The unit directions of the bonds and lone pairs. Exported for tests. */
export function domainsOf(domains, lp) {
  const lone = new Set((LP_SLOTS[domains] || []).slice(0, lp));
  return POS[domains].map((v, i) => ({ v, lone: lone.has(i) }));
}

/** Turned by yaw about the vertical axis, then tilted by pitch toward the viewer. */
function turn([x, y, z], { yaw, pitch }) {
  const [x1, z1] = [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)];
  return [x1, y * Math.cos(pitch) - z1 * Math.sin(pitch), y * Math.sin(pitch) + z1 * Math.cos(pitch)];
}

function Molecule({ domains, lp, label }) {
  const [view, setView] = useState({ yaw: 0.5, pitch: 0.35 });
  const [spin, setSpin] = useState(true);
  const drag = useRef(null);
  const ref = useFrame((dt) => setView((w) => ({ ...w, yaw: w.yaw + dt * 0.6 })), spin);
  const move = (e) => {
    if (!drag.current) return;
    const [x, y] = drag.current;
    drag.current = [e.clientX, e.clientY];
    setView((w) => ({ yaw: w.yaw + (e.clientX - x) * 0.012, pitch: Math.max(-1.4, Math.min(1.4, w.pitch + (e.clientY - y) * 0.012)) }));
  };
  const keys = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] };
  const parts = [{ centre: true, p: [0, 0, 0] }, ...domainsOf(domains, lp).map((d, i) => ({ ...d, i, p: turn(d.v, view) }))].sort((a, b) => a.p[2] - b.p[2]);
  const R = 58;
  return (
    <div>
      <svg ref={ref} viewBox="-90 -90 180 180" tabIndex={0} className="w-full max-w-[15rem] mx-auto block cursor-grab active:cursor-grabbing touch-pan-y rounded-lg" role="img"
        aria-label={`${label}. Drag or use the arrow keys to turn it.`}
        onPointerDown={(e) => { setSpin(false); drag.current = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture?.(e.pointerId); }}
        onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
        onKeyDown={(e) => { const k = keys[e.key]; if (k) { e.preventDefault(); setSpin(false); setView((w) => ({ yaw: w.yaw + k[0], pitch: w.pitch + k[1] })); } }}>
        {parts.map((d) => {
          const [x, y, z] = d.p;
          const near = 1 + z * 0.18; // closer parts are drawn larger
          if (d.centre) return <g key="a"><circle r="17" className="fill-primary-500" /><text y="5" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-base-950">A</text></g>;
          if (d.lone) {
            const [cx, cy] = [x * 32, -y * 32];
            const flat = Math.hypot(x, y); // a lobe pointing at you looks round
            return (
              <g key={d.i} transform={`rotate(${(Math.atan2(-y, x) * 180) / Math.PI} ${cx} ${cy})`}>
                <ellipse cx={cx} cy={cy} rx={(12 + 12 * flat) * near} ry={14 * near} className="fill-warning-400 stroke-warning-400" fillOpacity="0.3" />
                <circle cx={cx + 4 * flat} cy={cy - 5} r="2.6" className="fill-warning-400" /><circle cx={cx + 4 * flat} cy={cy + 5} r="2.6" className="fill-warning-400" />
              </g>
            );
          }
          return (
            <g key={d.i}>
              <line x1={x * 14} y1={-y * 14} x2={x * R} y2={-y * R} strokeWidth={5 * near} strokeLinecap="round" className="stroke-content-muted" />
              <circle cx={x * R} cy={-y * R} r={13 * near} className="fill-info-500 stroke-base-850" strokeWidth="1.5" />
              <text x={x * R} y={-y * R + 4.5} textAnchor="middle" fontSize={12 * near} fontWeight="600" className="fill-base-950">X</text>
            </g>
          );
        })}
      </svg>
      <p className="text-caption text-content-muted text-center mt-1">
        Drag to turn it. <button type="button" className="underline text-content-secondary" onClick={() => setSpin(!spin)}>{spin ? 'Stop spinning' : 'Spin'}</button>
      </p>
    </div>
  );
}

const Choice = ({ label, name, list, value, onPick }) => (
  <div>
    <p className="text-body-sm text-content-secondary mb-1">{label}</p>
    <div className="flex gap-1.5" role="group" aria-label={name}>
      {list.map((d) => <button key={d} type="button" aria-pressed={value === d} onClick={() => onPick(d)} className={`${btn(value === d)} min-w-10`}>{d}</button>)}
    </div>
  </div>
);

/**
 * Pick the number of electron domains and lone pairs on a central atom, turn
 * the molecule around, and read the electron geometry, molecular shape, bond
 * angle, hybridization and polarity. Modeled on the VSEPR geometry builder
 * MicroSim in Dan McCreary's "Chemistry" (CC BY-NC-SA 4.0), rebuilt as an Apex
 * component.
 */
export default function VSEPRExplorer() {
  const [domains, setDomains] = useState(4);
  const [lp, setLp] = useState(0);
  const s = vsepr(domains, lp);
  const pick = (d) => { setDomains(d); setLp((l) => Math.min(l, MAX_LP[d])); };

  return (
    <SimCard title="VSEPR shapes">
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <Choice label="Electron domains on the central atom" name="Electron domains" list={[2, 3, 4, 5, 6]} value={domains} onPick={pick} />
        <Choice label="How many are lone pairs" name="Lone pairs" list={Array.from({ length: MAX_LP[domains] + 1 }, (_, l) => l)} value={lp} onPick={setLp} />
      </div>
      <div className="grid wide:grid-cols-2 gap-4 items-center mt-4">
        <Molecule domains={domains} lp={lp} label={`${s.shape} molecule with ${s.bonded} bonded atoms and ${lp} lone pair${lp === 1 ? '' : 's'}`} />
        <div aria-live="polite">
          <p className="text-h4 font-semibold text-content-primary first-letter:uppercase">{s.shape}</p>
          <p className="text-body-sm text-content-muted mb-2">like {s.example}</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-body-sm">
            <dt className="text-content-muted">Electron geometry</dt><dd className="text-content-primary">{s.electron}</dd>
            <dt className="text-content-muted">Bond angle</dt><dd className="text-content-primary">{s.angle}</dd>
            <dt className="text-content-muted">Hybridization</dt><dd className="text-content-primary">{s.hybrid || 'not tested (would need d orbitals)'}</dd>
            <dt className="text-content-muted">Polar?</dt><dd className="text-content-primary">{s.polar ? 'Yes: the bond dipoles don\'t cancel' : 'No: the bond dipoles cancel'}</dd>
          </dl>
        </div>
      </div>
      <p className="text-caption text-content-muted mt-3">
        Polarity assumes identical outer atoms (X). Lone pairs repel more than bonding pairs, so they squeeze bond angles below the ideal values; the model shows the ideal ones.
      </p>
    </SimCard>
  );
}
