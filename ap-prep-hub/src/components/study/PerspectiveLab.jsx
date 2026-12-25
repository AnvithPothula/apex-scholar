import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, num } from './plot';

// One-point linear perspective and atmospheric perspective, AP Art History 3.3
// (works 73 and 76). Original to Apex. The room is 6 m wide, 4 m high and 12 m
// deep, and the picture is a window that exactly fits its front edge.
const [HALF, TOP, DEEP] = [3, 4, 12];
const PEOPLE = [[-1.9, 1], [1.7, 4], [0, 9]]; // [x, how far in], all 1.7 m tall

/** Where a point x across, y up and z behind the picture lands on it. Exported for tests. */
export function project([x, y, z], { eyeX, eyeY, away }) {
  const k = away / (away + z);
  return [eyeX + (x - eyeX) * k, eyeY + (y - eyeY) * k];
}

const X = (x) => 160 + x * 50;
const Y = (y) => 206 - y * 50;
// The view through the window is a painting of daylight, so its colors stay the same in both themes.
const [SKY, NEAR] = ['#d3e6f8', '#4b7d46'];
const HILLS = [['M-9,0 L-5,2.4 L-2,0.8 L1,3 L5,1 L9,2.2 L9,0Z', '#a8c5e0'], ['M-9,0 L-6,0.8 L-3,1.6 L0,0.5 L3,1.8 L6,0.5 L9,1.1 L9,0Z', '#7fa8a6'], ['M-9,0 L-4,0.5 L-1,0.9 L2,0.3 L5,0.8 L9,0.3 L9,0Z', NEAR]];

export default function PerspectiveLab() {
  const [eyeX, setEyeX] = useState(0);
  const [eyeY, setEyeY] = useState(1.6);
  const [away, setAway] = useState(5);
  const [guides, setGuides] = useState(true);
  const [haze, setHaze] = useState(true);
  const at = (p) => { const [x, y] = project(p, { eyeX, eyeY, away }); return `${X(x).toFixed(1)},${Y(y).toFixed(1)}`; };
  const line = (a, b, key, cls = 'stroke-content-muted', w = 1) => {
    const [[x1, y1], [x2, y2]] = [at(a).split(','), at(b).split(',')];
    return <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={w} className={cls} />;
  };
  const steps = [-3, -2, -1, 0, 1, 2, 3];
  const window = [[-2, 0.8], [2, 0.8], [2, 3.2], [-2, 3.2]].map(([x, y]) => at([x, y, DEEP])).join(' ');
  const size = (z) => (1.7 * away) / (away + z);
  const scale = 0.35 * (away / (away + DEEP)) + 0.12; // the hills are scenery: this only keeps them inside the window
  const centered = Math.abs(eyeX) < 0.05;
  return (
    <SimCard title="Build a picture with one-point perspective">
      <svg viewBox="0 0 320 212" className="mx-auto block w-full max-w-lg rounded bg-base-900" role="img" aria-label={`A room drawn in one-point perspective. The vanishing point is ${centered ? 'in the center' : `${num(Math.abs(eyeX), 1)} meters ${eyeX < 0 ? 'left' : 'right'} of center`}, ${num(eyeY, 1)} meters up.`}>
        <defs>
          <clipPath id="persp-window"><polygon points={window} /></clipPath>
          <clipPath id="persp-frame"><rect x={X(-HALF)} y={Y(TOP)} width="300" height="200" /></clipPath>
        </defs>
        <g clipPath="url(#persp-window)">
          <polygon points={window} fill={SKY} />
          <rect x="0" y={Y(eyeY)} width="320" height="212" fill="#6d9a5c" />
          {HILLS.map(([d, far]) => <path key={far} d={d} transform={`translate(${X(eyeX)} ${Y(eyeY)}) scale(${50 * scale} ${-50 * scale})`} fill={haze ? far : NEAR} stroke="#2f5230" strokeWidth={haze ? 0 : 0.06} />)}
        </g>
        <polygon points={window} fill="none" strokeWidth="1.5" className="stroke-content-secondary" />
        {steps.map((x) => line([x, 0, 0], [x, 0, DEEP], `f${x}`))}
        {steps.map((x) => line([x, TOP, 0], [x, TOP, DEEP], `c${x}`))}
        {Array.from({ length: DEEP + 1 }, (_, z) => <polygon key={z} points={[[-HALF, 0], [HALF, 0], [HALF, TOP], [-HALF, TOP]].map(([x, y]) => at([x, y, z])).join(' ')} fill="none" strokeWidth={z === 0 || z === DEEP ? 1.5 : 0.6} className={z === 0 || z === DEEP ? 'stroke-content-secondary' : 'stroke-content-muted'} />)}
        {[...PEOPLE].reverse().map(([x, z]) => {
          const [cx, foot] = project([x, 0, z], { eyeX, eyeY, away });
          const h = size(z) * 50;
          return (
            <g key={z} className="fill-warning-400">
              <circle cx={X(cx)} cy={Y(foot) - h * 0.92} r={h * 0.085} />
              <path d={`M${X(cx) - h * 0.14},${Y(foot)} L${X(cx) - h * 0.1},${Y(foot) - h * 0.8} H${X(cx) + h * 0.1} L${X(cx) + h * 0.14},${Y(foot)}Z`} />
            </g>
          );
        })}
        {guides && (
          <g clipPath="url(#persp-frame)">
            {[[-HALF, 0], [HALF, 0], [-HALF, TOP], [HALF, TOP]].map(([x, y]) => <line key={`${x}${y}`} x1={X(x)} y1={Y(y)} x2={X(eyeX)} y2={Y(eyeY)} strokeWidth="1.8" className="stroke-info-400" />)}
            <line x1={X(-HALF)} x2={X(HALF)} y1={Y(eyeY)} y2={Y(eyeY)} strokeDasharray="6 4" strokeWidth="1.8" className="stroke-primary-400" />
            <circle cx={X(eyeX)} cy={Y(eyeY)} r="4.5" className="fill-error-400" />
          </g>
        )}
      </svg>
      {guides && <ul className="my-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-caption text-content-secondary">
        {[['bg-error-400', 'vanishing point'], ['bg-primary-400', 'horizon line'], ['bg-info-400', 'lines going back']].map(([c, t]) => <li key={t} className="flex items-center gap-1.5"><span className={`h-1 w-4 rounded ${c}`} />{t}</li>)}
      </ul>}
      <Slider label="Your eye level" value={eyeY} text={`${num(eyeY, 1)} m`} min={0.4} max={3.6} step={0.1} onChange={setEyeY} />
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="You stand" value={eyeX} text={centered ? 'in the center' : `${num(Math.abs(eyeX), 1)} m ${eyeX < 0 ? 'left' : 'right'}`} min={-2} max={2} step={0.1} onChange={setEyeX} />
        <Slider label="Distance from the picture" value={away} text={`${num(away, 1)} m`} min={2} max={12} step={0.5} onChange={setAway} />
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={guides} onClick={() => setGuides((v) => !v)} className={btn(guides)}>Guide lines</button>
        <button type="button" aria-pressed={haze} onClick={() => setHaze((v) => !v)} className={btn(haze)}>Hazy distance</button>
      </div>
      <Readout rows={[
        ['Front person’s size in the picture', `${num(size(PEOPLE[0][1]))} m`],
        ['Back person’s size in the picture', `${num(size(PEOPLE[2][1]))} m`],
      ]}>
        <p>{centered && eyeY >= 1.4 && eyeY <= 1.7
          ? 'Every line leads to the head of the person in the middle. Leonardo does this with Christ in the Last Supper.'
          : eyeY < 1
            ? 'A low eye level makes the people tower over you.'
            : eyeY > 2.4
              ? 'A high eye level looks down on the room and spreads out the floor.'
              : 'The lines that go back meet at the vanishing point. It is always at your eye level, straight in front of you.'}</p>
        <p>{haze ? 'The far hills are paler and bluer. That is atmospheric perspective.' : 'With the haze off, the hills look flat and close.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">All three people are 1.7 m tall, and the floor tiles are 1 m square.</p>
    </SimCard>
  );
}
