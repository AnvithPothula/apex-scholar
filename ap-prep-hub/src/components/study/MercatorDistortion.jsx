import React, { useState } from 'react';
import { SimCard, Slider, Stats, useSmooth } from './plot';

/** Mercator stretches lengths by sec(latitude) in every direction, so areas by sec². Exported for tests. */
export function mercatorScale(latDeg) {
  const k = 1 / Math.cos((latDeg * Math.PI) / 180);
  return { linear: k, area: k * k };
}

const fmt = (n) => (n < 10 ? n.toFixed(1) : Math.round(n).toString());
const W = 320;
const H = 250;
const EQ = 226; // y of the equator
const R = 96; // drawn globe radius, so 75° N sits near the top
const rad = (d) => (d * Math.PI) / 180;
const Y = (lat) => EQ - R * Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));
const BOX = 18; // px for the square at the equator

/**
 * The same 500 km × 500 km square drawn on a Mercator map at the equator and
 * at a chosen latitude: the further from the equator, the bigger it's drawn.
 */
export default function MercatorDistortion() {
  const [lat, setLat] = useState(60);
  const { linear, area } = mercatorScale(lat);
  const d = useSmooth(lat);
  const side = BOX * mercatorScale(d).linear;
  const y = Y(d);

  return (
    <SimCard title="map projection distortion">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block rounded-lg bg-base-800" role="img"
        aria-label={`On a Mercator map, a square at ${lat} degrees latitude is drawn ${fmt(area)} times larger in area than the same square at the equator`}>
        {/* Parallels every 15°: evenly spaced on a globe, further and further apart here. */}
        {[0, 15, 30, 45, 60, 75].map((l) => (
          <g key={l}>
            <line x1="0" x2={W} y1={Y(l)} y2={Y(l)} className={l ? 'stroke-border-strong' : 'stroke-content-muted'} />
            <text x="6" y={Y(l) - 4} fontSize="11" className="fill-content-muted">{l ? `${l}° N` : 'Equator'}</text>
          </g>
        ))}
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * R * rad(15) + 10} x2={i * R * rad(15) + 10} y1="0" y2={H} className="stroke-border-strong" opacity="0.6" />)}
        <rect x={110 - BOX / 2} y={EQ - BOX / 2} width={BOX} height={BOX} className="fill-primary-500" />
        <text x={110 + BOX / 2 + 5} y={EQ + 4} fontSize="12" fontWeight="600" className="fill-primary-400">×1</text>
        <line x1="0" x2={W} y1={y} y2={y} strokeDasharray="4 3" className="stroke-warning-400" />
        <rect x={215 - side / 2} y={y - side / 2} width={side} height={side} className="fill-warning-400" opacity="0.88" />
        <text x={215 + side / 2 + 5} y={y - 5} fontSize="12" fontWeight="600" className="fill-warning-400">×{fmt(area)}</text>
      </svg>
      <Slider label="Latitude of the second square" value={lat} text={`${lat}° N`} min="0" max="75" step="1" onChange={setLat} />
      <Stats items={[['Real size of both', '500 km wide'], ['Lengths stretched', `${linear.toFixed(2)}×`], ['Area looks', `${fmt(area)}× too big`, 'text-warning-400']]} />
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">
        {lat === 0 && 'On the equator nothing is stretched. Slide north and watch the square grow.'}
        {lat > 0 && lat < 70 && 'Both squares are the same size on the globe. Keep going toward the pole and watch it grow.'}
        {lat >= 70 && 'That is why Greenland, near 72° N, looks about as big as Africa, though Africa is about 14 times larger.'}
        {' '}Mercator keeps shapes and compass directions correct for small areas, which is why it’s used for navigation, but no flat map can keep everything.
      </p>
    </SimCard>
  );
}
