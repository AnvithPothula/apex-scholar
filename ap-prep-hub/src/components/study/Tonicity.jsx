import React, { useRef, useState } from 'react';
import { Legend, Picker, SimCard, Slider, useFrame, useSmooth } from './plot';

const INSIDE = 0.9; // % solute inside the cell, roughly what a red blood cell holds

/** Tonicity of the outside solution relative to the cell, and what follows. Exported for tests. */
export function tonicityOf(outside, inside = INSIDE) {
  if (Math.abs(outside - inside) < 0.05) return 'isotonic';
  return outside < inside ? 'hypotonic' : 'hypertonic';
}

const OUTCOME = {
  animal: {
    hypotonic: { label: 'Swells and may burst (lysis)', scale: 1.28 },
    isotonic: { label: 'Normal shape', scale: 1 },
    hypertonic: { label: 'Shrivels (crenation)', scale: 0.72 },
  },
  plant: {
    hypotonic: { label: 'Turgid: the wall pushes back, so the cell is firm (healthy for plants)', scale: 1 },
    isotonic: { label: 'Flaccid: limp, no net water movement', scale: 0.92 },
    hypertonic: { label: 'Plasmolyzed: the membrane pulls away from the wall', scale: 0.66 },
  },
};

const W = 320;
const H = 190;
const CX = W / 2;
const CY = H / 2;
const WATER = 14;

// A steady scatter, the same every time: spot i of the solution.
const noise = (n) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };
const spot = (i) => [noise(i * 12.9898) * W, noise(i * 78.233) * H];

/** The membrane: a circle for an animal cell (scalloped as it shrivels), a rounded square inside a plant's wall. */
function membrane(kind, scale) {
  const r = 56 * scale;
  const crinkle = kind === 'animal' ? Math.max(0, 1 - scale) * 14 : 0;
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * 2 * Math.PI;
    const square = kind === 'plant' ? 1 / (Math.abs(Math.cos(a)) ** 6 + Math.abs(Math.sin(a)) ** 6) ** (1 / 6) : 1;
    const q = r * square + crinkle * Math.cos(12 * a);
    d += `${i ? 'L' : 'M'}${(CX + q * Math.cos(a)).toFixed(1)},${(CY + q * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}

/**
 * Change the outside solute concentration and see which way water moves and
 * what happens to an animal or plant cell. Modeled on the "Osmosis and Water
 * Potential Simulator" MicroSim in Dan McCreary's Biology (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component.
 */
export default function Tonicity() {
  const [outside, setOutside] = useState(INSIDE);
  const [kind, setKind] = useState('animal');
  const t = tonicityOf(outside);
  const o = OUTCOME[kind][t];
  const water = t === 'hypotonic' ? 'into the cell' : t === 'hypertonic' ? 'out of the cell' : 'in both directions equally (no net movement)';
  const { scale } = useSmooth({ scale: o.scale }, 4);

  // Water crossing the membrane: more goes toward the side with more solute.
  const [clock, setClock] = useState(0.35);
  const at = useRef(0.35);
  const ref = useFrame((dt) => { at.current += dt * 0.35; setClock(at.current); });
  const inward = t === 'isotonic' ? WATER / 2 : t === 'hypotonic' ? WATER - 3 : 3;
  const edge = 56 * scale;
  const solutes = Array.from({ length: Math.round(outside * 34) }, (_, i) => spot(i + 1))
    .filter(([x, y]) => (kind === 'plant' ? Math.max(Math.abs(x - CX), Math.abs(y - CY)) > 70 : Math.hypot(x - CX, y - CY) > 80) && x > 6 && x < W - 6 && y > 6 && y < H - 6);

  return (
    <SimCard title="tonicity">
      <Picker label="Cell type" id={kind} onPick={setKind} list={[{ id: 'animal', label: 'Animal cell' }, { id: 'plant', label: 'Plant cell' }]} />
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block rounded-lg bg-base-800" role="img" aria-label={`${kind} cell in a ${t} solution: ${o.label}`}>
        {solutes.map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="3.5" className="fill-warning-400" />)}
        {kind === 'plant' && <rect x={CX - 63} y={CY - 63} width="126" height="126" rx="12" fill="none" strokeWidth="6" className="stroke-success-400" />}
        <path d={membrane(kind, scale)} strokeWidth="2.5" className={kind === 'plant' ? 'fill-success-900 stroke-primary-400' : 'fill-error-900 stroke-error-400'} />
        {/* The same solutes stay inside: a smaller cell is a more concentrated one. */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = i * 2.39996;
          const q = Math.sqrt((i + 0.6) / 12) * edge * 0.78;
          return <circle key={i} cx={CX + q * Math.cos(a)} cy={CY + q * Math.sin(a)} r="3.5" className="fill-warning-400" />;
        })}
        {Array.from({ length: WATER }, (_, i) => {
          const goesIn = i < inward;
          const a = (i * 2.39996) + 0.4;
          const f = (clock + i * 0.381966) % 1;
          const q = edge + (goesIn ? 1 : -1) * (30 - 60 * f);
          const [x, y] = [CX + q * Math.cos(a), CY + q * Math.sin(a)];
          return (
            <g key={i} opacity={Math.min(1, 4 * Math.min(f, 1 - f))} className="fill-info-400">
              <circle cx={x} cy={y} r="4" />
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-info-400', 'water crossing the membrane'], ['bg-warning-400', 'solute (can’t cross)'], ...(kind === 'plant' ? [['bg-success-400', 'cell wall']] : [])]} />
      <Slider label={`Solute outside (inside the cell: ${INSIDE}%)`} value={outside} text={`${outside.toFixed(1)}%`} min="0" max="3" step="0.1" onChange={setOutside} />
      <p className="text-body-sm text-content-secondary mt-2" aria-live="polite">
        <strong className="text-content-primary">The solution is {t}.</strong> {t === 'isotonic' ? 'Water moves' : 'Net water movement is'} {water}. {o.label}.
      </p>
    </SimCard>
  );
}
