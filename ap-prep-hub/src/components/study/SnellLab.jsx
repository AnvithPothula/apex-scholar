import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, useSmooth } from './plot';

/**
 * Reflection and refraction at a flat boundary (AP Physics 2 13.1 and 13.3). Rebuilt from the
 * Law of Reflection and Snell's Law MicroSims in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0).
 */
export const MEDIA = [
  { id: 'air', label: 'Air', n: 1 },
  { id: 'water', label: 'Water', n: 1.33 },
  { id: 'glass', label: 'Glass', n: 1.5 },
  { id: 'diamond', label: 'Diamond', n: 2.42 },
];
export const PAIRS = { into: ['air', 'glass'], out: ['glass', 'air'] };
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;
const nOf = (id) => MEDIA.find((m) => m.id === id).n;

/** Angles in degrees from the normal. `out` is null when all the light reflects. */
export function snell(n1, n2, angle) {
  const s = (n1 / n2) * Math.sin(rad(angle));
  return { out: s > 1 ? null : deg(Math.asin(s)), critical: n1 > n2 ? deg(Math.asin(n2 / n1)) : null };
}

/** A straight ray with an arrowhead in the middle. */
export function Ray({ from: [x1, y1], to: [x2, y2], stroke, fill, opacity, dash }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const [dx, dy] = [(x2 - x1) / len, (y2 - y1) / len];
  const [mx, my] = [(x1 + x2) / 2 + dx * 5, (y1 + y2) / 2 + dy * 5];
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="2.5" strokeDasharray={dash} className={stroke} />
      {!dash && len > 24 && <polygon points={`${mx},${my} ${mx - dx * 10 - dy * 5},${my - dy * 10 + dx * 5} ${mx - dx * 10 + dy * 5},${my - dy * 10 - dx * 5}`} className={fill} />}
    </g>
  );
}

export default function SnellLab({ preset }) {
  const [[top, bottom], setPair] = useState(PAIRS[preset] || PAIRS.into);
  const [angle, setAngle] = useState(40);
  const [n1, n2] = [nOf(top), nOf(bottom)];
  const { out, critical } = snell(n1, n2, angle);
  const look = useSmooth({ angle, n1, n2 });
  const bend = snell(look.n1, look.n2, look.angle).out;
  const [cx, cy, L] = [160, 120, 108];
  const at = (a, up) => [cx + (up === 'in' ? -1 : 1) * L * Math.sin(rad(a)), cy + (up === 'out' ? 1 : -1) * L * Math.cos(rad(a))];
  const arc = (a, side, down) => {
    const r = 30;
    return `M${cx},${cy + (down ? r : -r)}A${r},${r} 0 0 ${(side > 0) !== down ? 1 : 0} ${cx + side * r * Math.sin(rad(a))},${cy + (down ? 1 : -1) * r * Math.cos(rad(a))}`;
  };
  const name = (id) => MEDIA.find((m) => m.id === id).label.toLowerCase();
  const say = () => {
    if (n1 === n2) return 'Both sides are the same material, so the light doesn’t slow down or bend.';
    if (angle === 0) return 'Light along the normal goes straight through. It changes speed, but not direction.';
    if (out === null) return `The angle is larger than the critical angle, so no light gets into the ${name(bottom)}. All of it reflects.`;
    if (n2 > n1) return `Light is slower in ${name(bottom)}, so the ray bends toward the normal.`;
    return `Light is faster in ${name(bottom)}, so the ray bends away from the normal. Raise the angle to pass the critical angle.`;
  };
  const glow = (n) => 0.05 + 0.2 * (n - 1);
  return (
    <SimCard title="Light at a boundary">
      <p className="mb-1 text-body-sm text-content-secondary">Light starts in</p>
      <Picker label="Light starts in" list={MEDIA} id={top} onPick={(id) => setPair(([, b]) => [id, b])} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">On the other side</p>
      <Picker label="On the other side" list={MEDIA} id={bottom} onPick={(id) => setPair(([a]) => [a, id])} />
      <svg viewBox="0 0 320 240" className="mx-auto mt-2 block w-full max-w-lg" role="img" aria-label={`Light in ${name(top)} meets ${name(bottom)} at ${angle} degrees from the normal. ${out === null ? 'It all reflects.' : `It refracts to ${num(out, 1)} degrees.`}`}>
        <rect width="320" height={cy} className="fill-info-500" opacity={glow(look.n1)} />
        <rect y={cy} width="320" height={240 - cy} className="fill-info-500" opacity={glow(look.n2)} />
        <line x1="0" x2="320" y1={cy} y2={cy} strokeWidth="1.5" className="stroke-content-secondary" />
        <line x1={cx} x2={cx} y1="8" y2="232" strokeWidth="1.5" strokeDasharray="5 5" className="stroke-content-muted" />
        <text x="8" y="112" fontSize="13" className="fill-content-secondary">{name(top)}, n = {num(n1)}</text>
        <text x="8" y="136" fontSize="13" className="fill-content-secondary">{name(bottom)}, n = {num(n2)}</text>
        <Ray from={at(look.angle, 'in')} to={[cx, cy]} stroke="stroke-warning-400" fill="fill-warning-400" />
        <Ray from={[cx, cy]} to={at(look.angle, 'back')} stroke="stroke-error-400" fill="fill-error-400" opacity={n1 === n2 ? 0 : bend === null ? 1 : 0.55} />
        {bend !== null && <Ray from={[cx, cy]} to={at(bend, 'out')} stroke="stroke-primary-400" fill="fill-primary-400" />}
        {look.angle > 8 && <path d={arc(look.angle, -1, false)} fill="none" strokeWidth="1.5" className="stroke-warning-400" />}
        {look.angle > 8 && n1 !== n2 && <path d={arc(look.angle, 1, false)} fill="none" strokeWidth="1.5" className="stroke-error-400" />}
        {bend > 8 && <path d={arc(bend, 1, true)} fill="none" strokeWidth="1.5" className="stroke-primary-400" />}
      </svg>
      <Legend items={[['bg-warning-400', 'incoming ray'], ['bg-error-400', 'reflected'], ['bg-primary-400', 'refracted'], ['bg-content-muted', 'normal']]} />
      <Slider label="Angle from the normal" value={angle} text={`${angle}°`} min={0} max={89} step={1} onChange={setAngle} />
      <Readout rows={[
        ['Angle of reflection', n1 === n2 ? 'no reflection' : `${angle}°`],
        ['Angle of refraction', out === null ? 'none: all reflected' : `${num(out, 1)}°`],
        [`Speed of light in ${name(bottom)}`, `${num(3 / n2)} × 10⁸ m/s`],
        ['Critical angle', critical === null ? 'none this way' : `${num(critical, 1)}°`],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
