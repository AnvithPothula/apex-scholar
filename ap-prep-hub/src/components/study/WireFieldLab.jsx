import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, makePlot, num } from './plot';
import { Arrow } from './VectorLab';

// The magnetic field around one or two long straight wires seen end-on, and the force between them. AP Physics 2 (12.3) and Physics C: E&M (12.2–12.3). Original to Apex.
export const GAP = 8; // cm between the two wires
/** Field in µT at (x, y) cm from a wire at (wx, 0) with current I in A, + out of the page. Exported for tests. */
export function field(I, wx, x, y) {
  const [rx, ry] = [x - wx, y];
  const r2 = rx * rx + ry * ry;
  return [(-20 * I * ry) / r2, (20 * I * rx) / r2];
}
/** Force on each meter of wire in µN; positive pulls the wires together. Exported for tests. */
export const pull = (I1, I2) => (20 * I1 * I2) / GAP;

const p = makePlot([-10, 10], [-6, 6], 320, 192);
const GRID = [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9].flatMap((x) => [-5, -3, -1, 1, 3, 5].map((y) => [x, y]));
const amps = (I) => (I ? `${num(Math.abs(I), 0)} A ${I > 0 ? 'out of' : 'into'} the page` : 'off');

export default function WireFieldLab({ preset }) {
  const two = preset === 'two';
  const [I1, setI1] = useState(5);
  const [I2, setI2] = useState(5);
  const [at, setAt] = useState(two ? [0, 3] : [4, 0]);
  const wires = two ? [[I1, -GAP / 2], [I2, GAP / 2]] : [[I1, 0]];
  const near = ([x, y]) => wires.some(([, wx]) => Math.hypot(x - wx, y) < 0.4);
  const parts = ([x, y]) => wires.map(([I, wx]) => field(I, wx, x, y));
  const total = (q) => parts(q).reduce(([a, b], [c, d]) => [a + c, b + d], [0, 0]);
  const on = near(at);
  const here = on ? [] : parts(at);
  const B = on ? [0, 0] : total(at);
  const size = Math.hypot(...B);
  const k = Math.min(1 / 12, 3.5 / Math.max(1, size, ...here.map((b) => Math.hypot(...b))));
  const F = two ? pull(I1, I2) : 0;
  const tap = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const snap = (v, lim) => Math.max(-lim, Math.min(lim, Math.round(v * 2) / 2));
    setAt([snap(-10 + ((e.clientX - r.left) / r.width) * 20, 9.5), snap(6 - ((e.clientY - r.top) / r.height) * 12, 5.5)]);
  };
  const way = Math.abs(B[0]) < 0.05 ? (B[1] > 0 ? 'up' : 'down') : Math.abs(B[1]) < 0.05 ? (B[0] > 0 ? 'right' : 'left') : `${B[1] > 0 ? 'up' : 'down'} and ${B[0] > 0 ? 'right' : 'left'}`;
  return (
    <SimCard title={two ? 'Two parallel wires' : 'The field around a wire'}>
      <svg viewBox="0 0 320 192" className="mx-auto block w-full max-w-md cursor-crosshair rounded bg-base-900" role="img" onClick={tap}
        aria-label={`${two ? 'Two wires' : 'A wire'} seen end-on, with small arrows showing the magnetic field. At the point the field is ${num(size, 1)} microtesla`}>
        {GRID.map(([x, y]) => {
          const b = total([x, y]);
          const s = Math.hypot(...b);
          if (s < 0.3) return null;
          const u = b.map((c) => (c / s) * 0.62);
          return <g key={`${x},${y}`} opacity={0.3 + 0.7 * Math.min(1, s / 45)}><path d={`M${p.X(x - u[0])} ${p.Y(y - u[1])}L${p.X(x + u[0])} ${p.Y(y + u[1])}`} strokeWidth="1.6" className="stroke-content-secondary" /><circle cx={p.X(x + u[0])} cy={p.Y(y + u[1])} r="2.4" className="fill-content-secondary" /></g>;
        })}
        {F !== 0 && wires.map(([, wx]) => {
          const dir = Math.sign(-wx) * Math.sign(F);
          return <Arrow key={wx} p={p} from={[wx + dir * 0.7, 0]} to={[wx + dir * (0.9 + (2.2 * Math.abs(F)) / 250 + 0.5), 0]} stroke="stroke-error-400" fill="fill-error-400" />;
        })}
        {wires.map(([I, wx]) => (
          <g key={wx}>
            <circle cx={p.X(wx)} cy={p.Y(0)} r="10" strokeWidth="2" className="fill-base-750 stroke-content-primary" />
            {I > 0 && <circle cx={p.X(wx)} cy={p.Y(0)} r="3" className="fill-content-primary" />}
            {I < 0 && <path d={`M${p.X(wx) - 4.5} ${p.Y(0) - 4.5}l9 9m0 -9l-9 9`} strokeWidth="2" className="stroke-content-primary" />}
          </g>
        ))}
        {two && here.map((b, i) => <Arrow key={i} p={p} from={at} to={[at[0] + b[0] * k, at[1] + b[1] * k]} stroke={i ? 'stroke-warning-400' : 'stroke-info-400'} fill={i ? 'fill-warning-400' : 'fill-info-400'} />)}
        <Arrow p={p} from={at} to={[at[0] + B[0] * k, at[1] + B[1] * k]} stroke="stroke-primary-500" fill="fill-primary-500" />
        <circle cx={p.X(at[0])} cy={p.Y(at[1])} r="4.5" strokeWidth="2" className="fill-primary-500 stroke-base-900" />
      </svg>
      <Legend items={two ? [['bg-info-400', 'from the left wire'], ['bg-warning-400', 'from the right wire'], ['bg-primary-500', 'total field'], ['bg-error-400', 'force on a wire']] : [['bg-primary-500', 'field at the point']]} />
      <p className="mt-2 text-center text-caption text-content-muted">You look along the wire{two ? 's' : ''}. A dot means current toward you, and a cross means current away. Tap to move the point.</p>
      <Slider label={two ? 'Current in the left wire' : 'Current'} value={I1} text={amps(I1)} onChange={setI1} min={-10} max={10} step={1} />
      {two && <Slider label="Current in the right wire" value={I2} text={amps(I2)} onChange={setI2} min={-10} max={10} step={1} />}
      <Slider label="Point, left to right" value={at[0]} text={`${num(at[0], 1)} cm`} onChange={(v) => setAt([v, at[1]])} min={-9.5} max={9.5} step={0.5} />
      <Slider label="Point, down to up" value={at[1]} text={`${num(at[1], 1)} cm`} onChange={(v) => setAt([at[0], v])} min={-5.5} max={5.5} step={0.5} />
      <Readout rows={[
        ...(two ? [] : [['Distance from the wire', `${num(Math.hypot(...at), 1)} cm`]]),
        ['Field at the point', on ? 'inside the wire' : size < 0.05 ? '0' : `${num(size, 1)} µT ${way}`],
        ...(two ? [['Field from the left wire', on ? '–' : `${num(Math.hypot(...here[0]), 1)} µT`], ['Field from the right wire', on ? '–' : `${num(Math.hypot(...here[1]), 1)} µT`], ['Force on each meter of wire', F ? `${num(Math.abs(F), 0)} µN, ${F > 0 ? 'together' : 'apart'}` : '0']] : []),
      ]}>
        <p>{on ? 'Move the point off the wire to measure the field.'
          : two ? (!F ? 'With only one current there is no force between the wires.'
            : F > 0 ? 'Currents in the same direction attract. Between the wires the two fields point opposite ways and partly cancel.'
              : 'Currents in opposite directions repel. Between the wires the two fields point the same way and add.')
            : !I1 ? 'No current, no field.'
              : `Point your right thumb ${I1 > 0 ? 'toward you' : 'away from you'}. Your fingers curl ${I1 > 0 ? 'counterclockwise' : 'clockwise'}, like the arrows. Twice as far away, the field is half as strong.`}</p>
      </Readout>
    </SimCard>
  );
}
