import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, btn, useSmooth, usePlay } from './plot';

// From the Archaic kouros to contrapposto, AP Art History 2.1 (works 27 and 34). A simplified figure. Original to Apex.
/**
 * Where the body's points sit when `w` (0 to 1) of the shift onto one leg has happened.
 * The weight is on the figure's right leg, which is on the viewer's left. Exported for tests.
 */
export function pose(w) {
  const hip = { x: 160 - 9 * w, y: 172 };
  const chest = { x: 160 - 3 * w, y: 86 };
  const hipTilt = 9 * w;       // degrees, the weight side is higher
  const shoulderTilt = -7 * w; // the other way
  const end = (c, half, deg, side) => [c.x + side * half * Math.cos((deg * Math.PI) / 180), c.y + side * half * Math.sin((deg * Math.PI) / 180)];
  return {
    hipTilt, shoulderTilt,
    hipL: end(hip, 19, hipTilt, -1), hipR: end(hip, 19, hipTilt, 1),
    shL: end(chest, 36, shoulderTilt, -1), shR: end(chest, 36, shoulderTilt, 1),
    neck: [chest.x, chest.y - 6],
    head: [chest.x - 5 * w, chest.y - 34],
    kneeL: [142 - 2 * w, 234], footL: [142, 298 + 2 * w],
    kneeR: [178 + 12 * w, 234 - w], footR: [178 + 15 * w, 302 - 8 * w],
    elbowL: [116 - 2 * w, 138], handL: [116 + 2 * w, 188],
    elbowR: [204 + 8 * w, 138 - 2 * w], handR: [204 + 4 * w, 188 - 74 * w],
  };
}
/** Share of the weight on the standing leg. Exported for tests. */
export const load = (w) => Math.round(50 + 45 * w);

const NOTES = [
  [0, 'Archaic', 'Both legs carry the body, and the hips and shoulders are level. This is the Anavysos Kouros. The stance comes from Egypt: compare King Menkaura.'],
  [0.05, 'between the two', 'The weight starts to move onto one leg. That hip rises, and the shoulders tip the other way to keep the balance.'],
  [0.85, 'Classical contrapposto', 'One leg works and the other rests. The hips and shoulders tilt in opposite directions, so the body makes a gentle S. This is the Doryphoros.'],
];
/** The stage a pose has reached. Exported for tests. */
export const stage = (w) => NOTES.filter(([from]) => w >= from).pop();

export default function PoseLab() {
  const [w, setW] = useState(0);
  const [lines, setLines] = useState(true);
  const play = usePlay(w, setW, { min: 0, max: 1, seconds: 4 });
  const s = useSmooth(w);
  const p = pose(s);
  const L = (...pts) => pts.map((a) => a.map((v) => v.toFixed(1)).join(',')).join(' ');
  const limb = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', className: 'stroke-content-muted' };
  const over = (a, b, by) => { // extend the line a-b by `by` at both ends
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [((b[0] - a[0]) / d) * by, ((b[1] - a[1]) / d) * by];
    return { x1: a[0] - u[0], y1: a[1] - u[1], x2: b[0] + u[0], y2: b[1] + u[1] };
  };
  const [, name, note] = stage(w);
  return (
    <SimCard title="How did stone figures come alive?">
      <svg viewBox="0 0 320 320" className="mx-auto block w-full max-w-sm" role="img" aria-label={`A standing figure with ${load(w)}% of its weight on one leg: ${name}.`}>
        <line x1="60" x2="260" y1="309" y2="309" strokeWidth="2" className="stroke-border-strong" />
        <line x1={p.handR[0] + 6} y1={p.handR[1] + 60} x2={p.handR[0] - 6} y2={p.handR[1] - 90} strokeWidth="3" opacity={Math.max(0, (s - 0.6) / 0.4)} className="stroke-warning-400" />
        <polyline points={L(p.hipL, p.kneeL, p.footL)} strokeWidth="19" {...limb} />
        <polyline points={L(p.hipR, p.kneeR, p.footR)} strokeWidth="19" {...limb} />
        <polyline points={L(p.shL, p.elbowL, p.handL)} strokeWidth="13" {...limb} />
        <polyline points={L(p.shR, p.elbowR, p.handR)} strokeWidth="13" {...limb} />
        <path d={`M${L(p.shL)} L${L(p.shR)} Q${182 - 4 * s},130 ${L(p.hipR)} L${L(p.hipL)} Q${138 - 4 * s},130 ${L(p.shL)}Z`} strokeWidth="12" strokeLinejoin="round" className="fill-content-muted stroke-content-muted" />
        <line x1={p.neck[0]} y1={p.neck[1]} x2={p.head[0]} y2={p.head[1]} strokeWidth="14" className="stroke-content-muted" />
        <ellipse cx={p.head[0]} cy={p.head[1]} rx="15" ry="20" transform={`rotate(${-6 * s} ${p.head[0]} ${p.head[1]})`} className="fill-content-muted" />
        {lines && (
          <g strokeWidth="3" strokeLinecap="round">
            <line {...over(p.shL, p.shR, 26)} className="stroke-info-400" />
            <line {...over(p.hipL, p.hipR, 36)} className="stroke-success-400" />
            <path d={`M${L(p.neck)} Q${160 + 12 * s},130 ${L([(p.hipL[0] + p.hipR[0]) / 2, (p.hipL[1] + p.hipR[1]) / 2])}`} fill="none" strokeDasharray="5 6" className="stroke-base-950" />
          </g>
        )}
      </svg>
      {lines && <Legend items={[['bg-info-400', 'shoulders'], ['bg-success-400', 'hips']]} />}
      <Slider label="Shift onto one leg" value={w} text={`${load(w)}% on that leg`} play={play} min={0} max={1} step={0.05} onChange={setW} />
      <button type="button" aria-pressed={lines} onClick={() => setLines(!lines)} className={`${btn(lines)} mt-3`}>{lines ? 'Hide the lines' : 'Show the lines'}</button>
      <Readout playing={play.playing} rows={[
        ['Style', name],
        ['Hip line', w < 0.03 ? 'level' : `${Math.round(9 * w)}° tilt`],
        ['Shoulder line', w < 0.03 ? 'level' : `${Math.round(7 * w)}° the other way`],
      ]}>
        <p>{note}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A simplified figure. The angles and percentages are illustrations, not measurements of the statues.</p>
    </SimCard>
  );
}
