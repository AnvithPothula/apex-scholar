import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num } from './plot';

// Habitat fragmentation: the same forest, cut by roads. AP Environmental Science 9.10. Starts from Dan McCreary's Habitat
// Fragmentation Simulator (edges and corridors on a grid); the three species and the exact areas are new.
// The forest is 10 km × 10 km. The outer 0.5 km of every piece is edge: windier, drier and lighter. Roads take almost no area.
const SIDE = 10;
const EDGE = 0.5;
export const SPECIES = [
  { id: 'mouse', label: 'Mouse', need: 'can live in any 1 km² of forest', ok: (n) => (SIDE / n) ** 2 >= 1 },
  { id: 'bird', label: 'Forest songbird', need: 'needs 10 km² of deep forest in one piece', ok: (n) => interior(n) / n ** 2 >= 10 },
  { id: 'cat', label: 'Big cat', need: 'needs 60 km² that it can walk through', ok: (n, linked) => (linked ? SIDE ** 2 : (SIDE / n) ** 2) >= 60 },
];
/** Forest more than 0.5 km from any edge, in km², when the forest is cut into n × n pieces. */
export const interior = (n) => n ** 2 * (SIDE / n - 2 * EDGE) ** 2;

export default function FragmentLab() {
  const [n, setN] = useState(1);
  const [linked, setLinked] = useState(false);
  const [id, setId] = useState('bird');
  const animal = SPECIES.find((x) => x.id === id);
  const lives = animal.ok(n, linked);
  const u = 20; // drawing units for 1 km
  const size = (SIDE / n) * u;
  const cells = Array.from({ length: n * n }, (_, i) => [(i % n) * size, Math.floor(i / n) * size]);
  const mid = Array.from({ length: n }, (_, i) => (i + 0.5) * size);
  const cuts = Array.from({ length: n - 1 }, (_, i) => (i + 1) * size);
  return (
    <SimCard title="Cut up a forest">
      <Picker label="Animal" id={id} onPick={setId} list={SPECIES} />
      <p className="mb-3 text-body-sm text-content-secondary">{animal.label}: {animal.need}.</p>
      <svg viewBox="-4 -4 208 208" className="w-full max-w-[17rem] mx-auto block" role="img" aria-label={`A forest in ${n * n} pieces. ${num(interior(n), 0)} square kilometers of deep forest. The ${animal.label.toLowerCase()} ${lives ? 'can' : 'can’t'} live here.`}>
        <rect width="200" height="200" className="fill-content-disabled" />
        {cells.map(([x, y]) => (
          <g key={`${x},${y}`}>
            <rect x={x + (x ? 2 : 0)} y={y + (y ? 2 : 0)} width={size - (x ? 2 : 0) - (x + size < 199 ? 2 : 0)} height={size - (y ? 2 : 0) - (y + size < 199 ? 2 : 0)} className="fill-success-500" opacity="0.55" />
            <rect x={x + EDGE * u} y={y + EDGE * u} width={size - 2 * EDGE * u} height={size - 2 * EDGE * u} className="fill-success-500" />
          </g>
        ))}
        {linked && cuts.map((c) => mid.map((m) => (
          <g key={`${c},${m}`} className="fill-warning-500"><rect x={c - 5} y={m - 3.5} width="10" height="7" rx="1.5" /><rect x={m - 3.5} y={c - 5} width="7" height="10" rx="1.5" /></g>
        )))}
      </svg>
      <p className="mt-2 text-center text-caption text-content-muted">The strong green is deep forest, and the grayish green around it is edge.{linked && n > 1 ? ' The small bridges are corridors.' : ''}</p>
      <Slider label="Roads each way" value={n - 1} text={String(n - 1)} min={0} max={4} step={1} onChange={(v) => setN(v + 1)} />
      <button type="button" aria-pressed={linked} onClick={() => setLinked(!linked)} className={`${btn(linked)} mt-3`}>{linked ? '✓ ' : ''}Wildlife corridors</button>
      <Readout rows={[['Pieces', String(n * n)], ['Forest in all', '100 km²'], ['Deep forest', `${num(interior(n), 0)} km²`], ['Can it live here?', lives ? 'Yes' : 'No']]}>
        <p>{id === 'mouse' ? 'A generalist with small needs hardly notices the roads.'
          : id === 'bird' ? (lives ? 'There is enough deep forest in each piece.' : `Each piece has only ${num(interior(n) / n ** 2, 1)} km² of deep forest.${linked ? ' Corridors join the pieces, but they don’t bring back deep forest.' : ''}`)
            : lives ? (n > 1 ? 'The corridors let it use every piece as one large habitat.' : 'It can walk through the whole forest.') : `It is shut in one piece of ${num((SIDE / n) ** 2, 1)} km². Try adding corridors.`}</p>
      </Readout>
    </SimCard>
  );
}
