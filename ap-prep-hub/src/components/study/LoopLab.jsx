import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, num, usePlay } from './plot';

// A cart inside a vertical loop, AP Physics C: Mechanics 2.10. Original to Apex; g = 10 m/s², no friction.

const G = 10;

/** Speed and normal force at angle deg from the bottom. Exported for tests. */
export function loop({ m, R, v0, deg }) {
  const c = Math.cos((deg * Math.PI) / 180);
  const v2 = v0 * v0 - 2 * G * R * (1 - c);
  return { v2, v: Math.sqrt(Math.max(0, v2)), ac: v2 / R, N: m * (v2 / R + G * c) };
}

/** The angle where the track stops pushing (it leaves the loop) or the cart stops (it rolls back); null if it goes all the way. */
export function leaves({ m, R, v0 }) {
  const c = (2 * G * R - v0 * v0) / (3 * G * R); // N = 0
  const stop = 1 - (v0 * v0) / (2 * G * R); // v = 0
  if (stop >= 0) return { deg: (Math.acos(Math.min(1, stop)) * 180) / Math.PI, why: 'stops' };
  if (c > -1) return { deg: (Math.acos(c) * 180) / Math.PI, why: 'falls' };
  return null;
}

export default function LoopLab() {
  const [R, setR] = useState(2);
  const [v0, setV0] = useState(11);
  const [deg, setDeg] = useState(180);
  const m = 1;
  const off = leaves({ m, R, v0 });
  const max = off ? Math.floor(off.deg) : 360;
  const at = Math.min(deg, max);
  const play = usePlay(at, setDeg, { min: 0, max, seconds: 4 * (max / 360) });
  const r = loop({ m, R, v0, deg: at });
  const need = Math.sqrt(5 * G * R);
  const a = (at * Math.PI) / 180;
  const rad = 60 + R * 8;
  const cx = 160;
  const cy = 196 - rad;
  const bx = cx + (rad - 9) * Math.sin(a);
  const by = cy + (rad - 9) * Math.cos(a);
  const side = Math.abs(Math.sin(a)) < 0.35 ? 5 : 0; // near the top and bottom the arrows line up: draw them side by side
  const len = (f) => Math.min(rad * 1.1, (f / (m * G)) * 11);
  const tip = (x, y, dx, dy) => { // an arrow from (x, y) along (dx, dy)
    const L = Math.hypot(dx, dy) || 1;
    const [ux, uy] = [dx / L, dy / L];
    return `M${x},${y}L${x + dx},${y + dy}M${x + dx - 6 * ux - 4 * uy},${y + dy - 6 * uy + 4 * ux}L${x + dx},${y + dy}L${x + dx - 6 * ux + 4 * uy},${y + dy - 6 * uy - 4 * ux}`;
  };
  return (
    <SimCard title="around the loop">
      <svg viewBox="0 0 320 206" className="w-full max-w-md mx-auto block" role="img" aria-label={`Cart at ${num(at, 0)} degrees from the bottom, speed ${num(r.v, 1)} m/s, normal force ${num(r.N, 1)} newtons`}>
        <circle cx={cx} cy={cy} r={rad} fill="none" strokeWidth="3" className="stroke-content-muted" />
        <line x1="20" x2="300" y1="196" y2="196" strokeWidth="3" className="stroke-content-muted" />
        <circle cx={bx} cy={by} r="8" className="fill-content-primary" />
        <path d={tip(bx + side, by, 0, len(m * G) + 8)} fill="none" strokeWidth="3" className="stroke-info-400" />
        {r.N > 0.3 && <path d={tip(bx - side, by, -(len(r.N) + 6) * Math.sin(a), -(len(r.N) + 6) * Math.cos(a))} fill="none" strokeWidth="3" className="stroke-warning-400" />}
      </svg>
      <Legend items={[['bg-info-400', 'weight'], ['bg-warning-400', 'normal force from the track']]} />
      <Slider label="Angle from the bottom" value={at} text={`${num(at, 0)}°${at === 180 ? ' (top)' : at % 360 === 0 ? ' (bottom)' : ''}`} play={play} min={0} max={max} step={1} onChange={setDeg} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Speed at the bottom" value={v0} text={`${num(v0)} m/s`} min={2} max={16} step={0.5} onChange={(v) => { play.stop(); setV0(v); setDeg(180); }} />
        <Slider label="Radius" value={R} text={`${num(R)} m`} min={1} max={4} step={0.5} onChange={(v) => { play.stop(); setR(v); setDeg(180); }} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Speed here', `${num(r.v, 1)} m/s`],
        ['Centripetal acceleration', `${num(Math.max(0, r.ac), 1)} m/s²`],
        ['Normal force (1 kg cart)', `${num(Math.max(0, r.N), 1)} N`],
        ['Least speed at the top, √(gR)', `${num(Math.sqrt(G * R), 1)} m/s`],
        ['Speed it needs at the bottom', `${num(need, 1)} m/s`],
      ]}>
        <p>{off === null
          ? 'It makes it around. At the top, weight and the normal force both point down, toward the center, so both help turn the cart.'
          : off.why === 'falls'
            ? `Too slow. At ${num(off.deg, 0)}° the normal force reaches zero, and the cart leaves the track and falls.`
            : `Far too slow. It stops at ${num(off.deg, 0)}° and rolls back down.`}</p>
      </Readout>
    </SimCard>
  );
}
