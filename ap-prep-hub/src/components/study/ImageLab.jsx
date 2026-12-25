import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, usePlay } from './plot';
import { Ray } from './SnellLab';

/** Ray diagrams for mirrors and thin lenses (AP Physics 2 13.2 and 13.4). Original to Apex. */
export const PIECES = [
  { id: 'concave', label: 'Concave mirror', mirror: true, sign: 1 },
  { id: 'convex', label: 'Convex mirror', mirror: true, sign: -1 },
  { id: 'plane', label: 'Plane mirror', mirror: true, sign: Infinity },
  { id: 'converging', label: 'Converging lens', mirror: false, sign: 1 },
  { id: 'diverging', label: 'Diverging lens', mirror: false, sign: -1 },
];
export const H = 8; // object height, cm
const TALL = 26; // half the height of the picture, cm

/** Image distance and magnification from 1/si + 1/so = 1/f. f is Infinity for a plane mirror. */
export function image(so, f) {
  const inv = 1 / f - 1 / so;
  if (Math.abs(inv) < 1e-9) return { si: Infinity, M: Infinity, real: null };
  const si = 1 / inv;
  return { si, M: -si / so, real: si > 0 };
}

/** Principal rays from the object's tip: height where each meets the mirror or lens, and its slope after. */
export function rays(so, f) {
  const list = [{ id: 'parallel', y: H, slope: -H / f }, { id: 'center', y: 0, slope: -H / so }];
  if (Number.isFinite(f) && so !== f) list.push({ id: 'focus', y: (-H * f) / (so - f), slope: 0 });
  return list.filter((r) => Math.abs(r.y) <= TALL - 2);
}

const LOOK = {
  parallel: ['stroke-error-400', 'fill-error-400'],
  center: ['stroke-info-400', 'fill-info-400'],
  focus: ['stroke-success-400', 'fill-success-400'],
};

export default function ImageLab({ preset }) {
  const [id, setId] = useState(PIECES.some((p) => p.id === preset) ? preset : 'converging');
  const [so, setSo] = useState(30);
  const [size, setSize] = useState(20);
  const play = usePlay(so, setSo, { min: 5, max: 60, seconds: 9 });
  const { mirror, sign } = PIECES.find((p) => p.id === id);
  const f = sign * size;
  const { si, M, real } = image(so, f);
  const side = mirror ? -1 : 1; // the way light leaves
  const X = (cm) => 160 + cm * 2.5;
  const Y = (cm) => 108 - cm * 4;
  const EDGE = 64;
  const seen = Number.isFinite(si) && Math.abs(si) <= 62;
  const ix = X(side * si);
  const arrow = (x, h, cls, dash) => {
    const tip = Y(h);
    const d = h > 0 ? 1 : -1;
    return (
      <g className={cls}>
        <line x1={x} x2={x} y1={Y(0)} y2={tip + 6 * d} strokeWidth="3.5" strokeDasharray={dash} stroke="currentColor" />
        <polygon points={`${x},${tip} ${x - 6},${tip + 9 * d} ${x + 6},${tip + 9 * d}`} fill="currentColor" />
      </g>
    );
  };
  const dot = (cm, name) => (
    <g key={name + cm}>
      <circle cx={X(cm)} cy={Y(0)} r="3.5" className="fill-content-primary" />
      <text x={X(cm)} y={Y(0) + 17} textAnchor="middle" fontSize="13" strokeWidth="4" paintOrder="stroke" className="fill-content-primary stroke-base-850">{name}</text>
    </g>
  );
  const shape = {
    concave: 'M153,8Q167,108 153,208',
    convex: 'M167,8Q153,108 167,208',
    plane: 'M160,8V208',
    converging: 'M160,8Q176,108 160,208Q144,108 160,8Z',
    diverging: 'M150,8H170Q156,108 170,208H150Q164,108 150,8Z',
  }[id];
  const word = Math.abs(Math.abs(M) - 1) < 0.005 ? 'same size' : Math.abs(M) > 1 ? 'enlarged' : 'reduced';
  const kind = real === null ? 'no image' : `${real ? 'real, inverted' : 'virtual, upright'}, ${word}`;
  const say = () => {
    if (id === 'plane') return 'The image is as far behind the mirror as the object is in front of it, and the same size.';
    if (real === null) return 'The object is at the focal point. The rays leave parallel, so they never meet and there is no image.';
    if (real) return `The rays really meet, so you could catch this image on a screen${seen ? '.' : '. It’s too far away to fit in the picture.'}`;
    return `The rays spread apart. Trace them back (dashed) to find where they seem to come from${seen ? '.' : ', far off the picture.'}`;
  };
  return (
    <SimCard title="Find the image">
      <Picker label="Mirror or lens" list={PIECES} id={id} onPick={setId} />
      <svg viewBox="0 0 320 216" className="mx-auto mt-2 block w-full max-w-xl" role="img" aria-label={`Object ${num(so, 0)} centimeters from a ${id} ${mirror ? 'mirror' : 'lens'}. Image: ${kind}.`}>
        {mirror && <rect x="160" width="160" height="216" className="fill-content-muted" opacity="0.12" />}
        <line x1="0" x2="320" y1={Y(0)} y2={Y(0)} strokeWidth="1.5" className="stroke-content-muted" />
        <path d={shape} strokeWidth="2.5" className={mirror ? 'fill-none stroke-content-primary' : 'fill-info-500/20 stroke-content-secondary'} />
        {rays(so, f).map((r) => {
          const [stroke, fill] = LOOK[r.id];
          const end = [X(side * EDGE), Y(r.y + r.slope * EDGE)];
          const back = Math.min(EDGE, -si);
          return (
            <g key={r.id}>
              <Ray from={[X(-so), Y(H)]} to={[160, Y(r.y)]} stroke={stroke} fill={fill} />
              <Ray from={[160, Y(r.y)]} to={end} stroke={stroke} fill={fill} />
              {real === false && <Ray from={[160, Y(r.y)]} to={[X(-side * back), Y(r.y - r.slope * back)]} stroke={stroke} fill={fill} dash="4 4" opacity="0.7" />}
            </g>
          );
        })}
        {Number.isFinite(f) && dot(mirror ? -f : -size, 'F')}
        {Number.isFinite(f) && !mirror && dot(size, 'F')}
        {arrow(X(-so), H, 'text-content-primary')}
        {seen && arrow(ix, H * M, 'text-warning-400', real ? undefined : '5 3')}
      </svg>
      <Legend items={[['bg-content-primary', 'object'], ['bg-warning-400', 'image'], ['bg-error-400', 'parallel ray'], ['bg-info-400', 'center ray'], ...(id === 'plane' ? [] : [['bg-success-400', 'focal ray']])]} />
      <Slider label="Object distance" value={so} text={`${num(so, 0)} cm`} play={play} min={5} max={60} step={1} onChange={(v) => setSo(Math.round(v))} />
      {id !== 'plane' && <Slider label="Focal length" value={size} text={`${sign < 0 ? '−' : ''}${size} cm`} min={10} max={30} step={1} onChange={setSize} />}
      <Readout playing={play.playing} rows={[
        ['Image distance', Number.isFinite(si) ? `${num(si, 1)} cm` : 'infinite'],
        ['Magnification, |M|', Number.isFinite(M) ? `${num(Math.abs(M))}×` : 'none'],
        ['Image', kind],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
