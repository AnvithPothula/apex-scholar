import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, usePlay } from './plot';

// Galileo's test of the two systems, AP European History 4.2. Circles only.
// Distances are in Earth–Sun distances. Ptolemy's order kept Venus between the
// Earth and the Sun: its small circle is centered on the line to the Sun. With
// both small circles 0.72 of the distance to their center, the two systems put
// Venus in the same place in the sky at every step, so only its phase differs.

const R = 0.72; // Venus's circle around the Sun
const DEFERENT = 0.55; // Ptolemy: how far out Venus's small circle is centered
const rad = (deg) => (deg * Math.PI) / 180;

/**
 * Venus as seen from the Earth at (0, 0), with the Sun at (0, 1). `angle` is
 * measured at the circle's center: 0 is the far side, 180 the near side.
 * Exported for tests.
 */
export function venus(system, angle) {
  const [center, r] = system === 'sun' ? [1, R] : [DEFERENT, DEFERENT * R];
  const x = r * Math.sin(rad(angle));
  const y = center + r * Math.cos(rad(angle));
  const distance = Math.hypot(x, y);
  const toSun = Math.hypot(x, 1 - y);
  const cosPhase = (-x * -x + -y * (1 - y)) / (distance * toSun);
  return { x, y, distance, lit: (1 + cosPhase) / 2, fromSun: (Math.atan2(x, y) * 180) / Math.PI, size: (center * (1 - R)) / distance };
}

export const phaseName = (lit) => (lit < 0.04 ? 'dark' : lit < 0.45 ? 'crescent' : lit < 0.55 ? 'half' : lit < 0.96 ? 'more than half' : 'full');

/** The bright part of a disc: a half circle on the Sun's side closed by half an ellipse. */
function brightPart(cx, cy, r, lit, side) {
  const k = 2 * lit - 1;
  const outer = side > 0 ? 1 : 0;
  const inner = (k > 0 ? 1 : 0) === outer ? 1 : 0;
  return `M${cx},${cy - r} A${r},${r} 0 0 ${outer} ${cx},${cy + r} A${Math.abs(k) * r},${r} 0 0 ${inner} ${cx},${cy - r}Z`;
}

const SYSTEMS = [{ id: 'earth', name: 'Earth in the center' }, { id: 'sun', name: 'Sun in the center' }];
const UNIT = 84; // drawing units per Earth–Sun distance
const EARTH_Y = 178;

function System({ id, name, angle, left }) {
  const v = venus(id, angle);
  const cx = left + 77;
  const at = (x, y) => [cx + x * UNIT, EARTH_Y - y * UNIT];
  const [vx, vy] = at(v.x, v.y);
  const [, sy] = at(0, 1);
  const [ry, r] = id === 'sun' ? [sy, R * UNIT] : [at(0, DEFERENT)[1], DEFERENT * R * UNIT];
  const disc = 38 * v.size;
  return (
    <g>
      <text x={cx} y="14" textAnchor="middle" className="fill-content-primary text-[12px] font-semibold">{name}</text>
      {id === 'earth' && <path d={`M${cx - UNIT * 0.87},${EARTH_Y - UNIT * 0.5} A${UNIT},${UNIT} 0 0 1 ${cx + UNIT * 0.87},${EARTH_Y - UNIT * 0.5}`} fill="none" className="stroke-content-muted" strokeDasharray="3 3" />}
      <circle cx={cx} cy={ry} r={r} fill="none" className="stroke-content-muted" />
      <line x1={cx} y1={EARTH_Y} x2={vx} y2={vy} className="stroke-info-400" strokeDasharray="2 3" />
      <circle cx={cx} cy={sy} r="8" className="fill-warning-500" />
      <text x={cx + 12} y={sy - 6} className="fill-content-secondary text-[11px]">Sun</text>
      <circle cx={cx} cy={EARTH_Y} r="6" className="fill-info-500" />
      <text x={cx + 11} y={EARTH_Y + 4} className="fill-content-secondary text-[11px]">Earth</text>
      <circle cx={vx} cy={vy} r="4.5" className="fill-content-primary" />
      {/* The view through the telescope is a night sky in both themes. */}
      <g data-theme="dark">
        <circle cx={cx} cy="234" r="43" className="fill-base-950 stroke-border-strong" />
        <circle cx={cx} cy="234" r={disc} className="fill-base-750 stroke-content-muted" strokeWidth="1" />
        <path d={brightPart(cx, 234, disc, v.lit, v.x > 0 ? -1 : 1)} className="fill-content-primary" />
      </g>
    </g>
  );
}

const STOPS = [['Far side', 25], ['Out to the side', 130], ['Near side', 165]];

export default function VenusLab() {
  const [angle, setAngle] = useState(165);
  const play = usePlay(angle, setAngle, { min: 0, max: 360, seconds: 14 });
  const [ptolemy, copernicus] = [venus('earth', angle), venus('sun', angle)];
  const same = phaseName(ptolemy.lit) === phaseName(copernicus.lit);
  const words = (v) => `${phaseName(v.lit)} (${Math.round(v.lit * 100)}% lit)`;
  return (
    <SimCard title="What should Venus look like?">
      <Slider label="Venus on its circle" value={angle} text={`${Math.round(angle)}°`} play={play} onChange={(v) => { play.stop(); setAngle(v); }} min={0} max={360} step={1} />
      <div className="flex flex-wrap gap-2 mt-2">
        {STOPS.map(([label, a]) => <button key={a} type="button" className={btn(Math.round(angle) === a)} onClick={() => { play.stop(); setAngle(a); }}>{label}</button>)}
      </div>
      <svg viewBox="0 0 320 292" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`With the Earth in the center Venus looks ${words(ptolemy)}. With the Sun in the center it looks ${words(copernicus)}.`}>
        {SYSTEMS.map((s, i) => <System key={s.id} {...s} angle={angle} left={3 + i * 160} />)}
        <line x1="160" x2="160" y1="4" y2="272" className="stroke-border" />
        <text x="160" y="289" textAnchor="middle" className="fill-content-muted text-[11px]">Bottom: Venus through a telescope</text>
      </svg>
      <Readout playing={play.playing} rows={[
        ['Earth in the center', words(ptolemy)],
        ['Sun in the center', words(copernicus)],
        ['Angle from the Sun in our sky', `${Math.abs(copernicus.fromSun).toFixed(0)}° in both`],
      ]}>
        <p>{same
          ? 'Here Venus looks almost the same in both systems, so this view can’t tell you which one is right. Keep moving Venus.'
          : 'Venus is in the same place in the sky and has the same size, but its shape is different. Only the Sun-centered picture lets Venus look nearly full. In 1610 Galileo saw that shape.'}</p>
      </Readout>
    </SimCard>
  );
}
