import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, useSmooth } from './plot';

// Covering a room with beams, a vault or a dome, AP Art History 2.1 and 2.3 (works 20, 35, 44 and 46). Original to Apex.
export const WAYS = [
  { id: 'beam', label: 'Post and lintel' },
  { id: 'vault', label: 'Barrel vault' },
  { id: 'dome', label: 'Dome' },
];
// The widest each way goes in this model: a stone beam, a Roman concrete vault, and the Pantheon.
export const LIMIT = { beam: 6, vault: 25, dome: 43 };
export const WIDEST = 50;
/** Rows of columns needed inside a room, and the widest open space left. Exported for tests. */
export function cover(way, width) {
  if (way !== 'beam') return { rows: 0, open: width, works: width <= LIMIT[way] };
  const bays = Math.ceil(width / LIMIT.beam);
  return { rows: bays - 1, open: width / bays, works: true };
}

const NOTE = {
  beam: 'A flat stone beam cracks along the bottom if it is too long, because stone is weak when it’s stretched. So wide rooms fill up with columns, like the Hypostyle Hall at Karnak.',
  vault: 'A vault is an arch made long. The curve squeezes the stone or concrete together, and it is strong that way. The push goes out to thick walls. Vaults carry the seats of the Colosseum.',
  dome: 'A dome is an arch turned in a circle. The Pantheon’s concrete gets thinner and lighter near the top. Its coffers and oculus take away more weight.',
};

export default function SpanLab() {
  const [way, setWay] = useState('beam');
  const [width, setWidth] = useState(12);
  const r = cover(way, width);
  const m = useSmooth(width) * 5.2; // drawn width
  const [x0, x1, floor] = [160 - m / 2, 160 + m / 2, 196];
  const stone = r.works ? 'fill-warning-400' : 'fill-error-400';
  const wall = way === 'beam' ? 5 : way === 'dome' ? 5 + m * 0.07 : 7 + m * 0.03;
  const top = floor - { beam: 105, vault: 60, dome: m / 2 }[way];
  const t = 5 + m * 0.02; // roof thickness at the top
  const base = way === 'dome' ? wall : t; // and where it meets the wall: a dome gets thinner as it rises
  const eye = way === 'dome' ? m * 0.1 : 0; // half the oculus, about a fifth of the width
  const edge = (rx, ry, side) => [160 + side * eye, top - ry * Math.sqrt(1 - (eye / rx) ** 2)];
  const half = (side) => { // one side of the curved roof, from the wall to the crown (or the oculus)
    const [a, b] = [edge(m / 2, m / 2, side), edge(m / 2 + base, m / 2 + t, side)];
    const s = side < 0 ? 1 : 0;
    return `M${160 + side * (m / 2)},${top} A${m / 2},${m / 2} 0 0 ${s} ${a} L${b} A${m / 2 + base},${m / 2 + t} 0 0 ${1 - s} ${160 + side * (m / 2 + base)},${top}Z`;
  };
  return (
    <SimCard title="How wide a room can you cover?">
      <Picker label="Way to build" list={WAYS} id={way} onPick={setWay} />
      <svg viewBox="0 -80 320 290" className="mx-auto block w-full max-w-md" role="img" aria-label={`A room ${width} meters wide covered by ${WAYS.find((x) => x.id === way).label.toLowerCase()}, with ${r.rows} rows of columns inside.`}>
        <line x1="4" x2="316" y1={floor + 1} y2={floor + 1} strokeWidth="2" className="stroke-content-muted" />
        <rect x={x0 - wall} y={top} width={wall} height={floor - top} className={stone} />
        <rect x={x1} y={top} width={wall} height={floor - top} className={stone} />
        {way === 'beam' ? (
          <>
            <rect x={x0 - wall} y={top - 9} width={m + 2 * wall} height="9" className={stone} />
            {Array.from({ length: r.rows }, (_, i) => <rect key={i} x={x0 + (m * (i + 1)) / (r.rows + 1) - 2.5} y={top} width="5" height={floor - top} className="fill-info-400" />)}
          </>
        ) : <>{[-1, 1].map((side) => <path key={side} d={half(side)} className={stone} />)}</>}
        {eye > 0 && r.works && <polygon points={`${160 - eye},${top - m / 2 + 2} ${160 + eye},${top - m / 2 + 2} ${160 + eye * 1.9},${floor} ${160 - eye * 0.1},${floor}`} opacity="0.18" className="fill-content-primary" />}
        <circle cx={x1 - 7} cy={floor - 8.6} r="1.6" className="fill-content-primary" />
        <line x1={x1 - 7} x2={x1 - 7} y1={floor - 7} y2={floor} strokeWidth="2" className="stroke-content-primary" />
      </svg>
      <Slider label="Width of the room" value={width} text={`${width} m`} min={4} max={WIDEST} step={1} onChange={setWidth} />
      <Readout rows={[
        ['Rows of columns inside', r.rows],
        ['Widest open space', r.works ? `${Number(r.open.toFixed(1))} m` : 'too wide'],
      ]}>
        {r.works
          ? <p>{NOTE[way]}</p>
          : <p>{way === 'vault' ? 'This is wider than the largest Roman vaults, about 25 m. Try a dome.' : 'This is wider than the Pantheon. It stayed the largest dome in the world for over 1,000 years.'}</p>}
        {way === 'dome' && width === LIMIT.dome && <p>This is the Pantheon’s size: 43 m wide and 43 m high, with nothing in the middle.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A simple model: stone beams reach 6 m here, and real buildings vary. The small figure is about 2 m tall.</p>
    </SimCard>
  );
}
