import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider } from './plot';

// Maritime zones in the UN Convention on the Law of the Sea, AP Human Geography 4.5. Distances in nautical miles.
const ZONES = [
  { id: 'territorial', to: 12, name: 'Territorial sea', law: 'all of its laws', pass: 'may pass peacefully', note: 'This is almost like land. The country has full sovereignty, but it must let peaceful ships pass.' },
  { id: 'contiguous', to: 24, name: 'Contiguous zone', law: 'customs, tax, entry, health', pass: 'may sail through', note: 'The country can stop smugglers here. It isn’t part of its territory.' },
  { id: 'eez', to: 200, name: 'Exclusive economic zone', law: 'only about resources', pass: 'may sail through', note: 'The country controls the fish, oil and gas. It can’t stop other ships from sailing through.' },
  { id: 'high', to: Infinity, name: 'High seas', law: 'none', pass: 'may sail through', note: 'No country owns this water. It is international waters.' },
];
export const GAP = 240;

/** The zone at `mile` from Country A's coast; with `shared`, Country B's coast is GAP miles away. Exported for tests. */
export function zoneAt(mile, shared) {
  const b = shared && mile > GAP / 2;
  const distance = b ? GAP - mile : mile;
  const zone = ZONES.find((z) => distance <= z.to);
  return { zone, owner: zone.id === 'high' ? null : b ? 'B' : 'A' };
}

const END = 260;
const X = (mile) => 34 + mile;
const FILL = { territorial: '', contiguous: '/60', eez: '/25' };
const TONES = { A: { '': 'fill-primary-500', '/60': 'fill-primary-500/60', '/25': 'fill-primary-500/25' }, B: { '': 'fill-warning-500', '/60': 'fill-warning-500/60', '/25': 'fill-warning-500/25' } };

export default function SeaZoneLab() {
  const [coast, setCoast] = useState('open');
  const [at, setAt] = useState(40);
  const shared = coast === 'shared';
  const mile = Math.min(at, shared ? GAP : END);
  const { zone, owner } = zoneAt(mile, shared);
  const half = shared ? GAP / 2 : 200;
  const bands = [[0, 12, 'territorial'], [12, 24, 'contiguous'], [24, half, 'eez']];
  return (
    <SimCard title="whose water is it?">
      <Picker label="Coast" list={[{ id: 'open', label: 'Open ocean' }, { id: 'shared', label: 'Another country nearby' }]} id={coast} onPick={setCoast} />
      <svg viewBox="0 0 320 130" className="mx-auto w-full max-w-md" role="img" aria-label={`A ship ${mile} nautical miles from Country A, in the ${zone.name.toLowerCase()}${owner ? ` of Country ${owner}` : ''}`}>
        <rect x="0" y="0" width="320" height="130" className="fill-base-800" />
        {bands.map(([a, b, id]) => <rect key={id} x={X(a)} y="0" width={b - a} height="130" className={TONES.A[FILL[id]]} />)}
        {shared && bands.map(([a, b, id]) => <rect key={id} x={X(GAP - b)} y="0" width={b - a} height="130" className={TONES.B[FILL[id]]} />)}
        <rect x="0" y="0" width={X(0)} height="130" className="fill-base-750" />
        <text x={X(0) / 2} y="70" textAnchor="middle" fontSize="16" fontWeight="600" className="fill-content-primary">A</text>
        {shared && <rect x={X(GAP)} y="0" width={320 - X(GAP)} height="130" className="fill-base-750" />}
        {shared && <text x={(320 + X(GAP)) / 2} y="70" textAnchor="middle" fontSize="16" fontWeight="600" className="fill-content-primary">B</text>}
        {shared && <line x1={X(GAP / 2)} x2={X(GAP / 2)} y1="0" y2="108" strokeWidth="2" strokeDasharray="5 4" className="stroke-content-primary" />}
        {shared ? <text x={X(GAP / 2)} y="122" textAnchor="middle" fontSize="12" className="fill-content-primary">halfway</text>
          : <text x={X(112)} y="122" textAnchor="middle" fontSize="12" className="fill-content-primary">exclusive economic zone</text>}
        {!shared && <text x={X(230)} y="122" textAnchor="middle" fontSize="12" className="fill-content-secondary">high seas</text>}
        <g transform={`translate(${X(mile)} 62)`} className="fill-content-primary stroke-base-950" strokeWidth="1">
          <path d="M-11 2 H11 L7 10 H-7 Z" /><path d="M-1 0 V-14 L8 0 Z" />
        </g>
      </svg>
      <Legend items={[['bg-primary-500', 'territorial sea'], ['bg-primary-500/60', 'contiguous zone'], ['bg-primary-500/25', 'economic zone'], ...(shared ? [['bg-warning-500', 'Country B’s zones']] : [])]} />
      <Slider label="Distance from A" value={mile} text={`${mile} nautical miles`} min={0} max={shared ? GAP : END} step={4} onChange={setAt} />
      <Readout rows={[
        ['Zone', zone.name],
        ['Whose zone', owner ? `Country ${owner}` : 'nobody’s'],
        ['May fish and drill', owner ? `only Country ${owner}` : 'any country'],
        ['Its laws here', zone.law],
        ['Foreign ships', zone.pass],
      ]}>
        <p>{zone.note}</p>
        {shared && zone.id === 'eez' && <p>The coasts are less than 400 miles apart, so the zones would overlap. Here they meet halfway.</p>}
      </Readout>
    </SimCard>
  );
}
