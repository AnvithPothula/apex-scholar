import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';
import { Arrow } from './VectorLab';

// Faraday's and Lenz's laws: a loop pulled through a field, or a rod sliding on rails. AP Physics 2 (12.4) and Physics C: E&M (13.1–13.3). Original to Apex.
export const [L, W, R] = [8, 6, 0.1]; // side across the motion (cm), loop width (cm), resistance (Ω)
const ZONE = [8, 20]; // where the loop's field is, cm
const RAIL = 2; // the resistor end of the rails, cm
const RUN = { loop: [0, 24], rod: [6, 24] };
/**
 * x is the loop's left edge or the rod, in cm; B in T (+ out of the page); v in m/s to the right.
 * Flux in mWb (area vector out of the page), emf in mV and current in A (+ counterclockwise),
 * and the force on the moving side in mN (never along the motion). Exported for tests.
 */
export function induction(mode, { x, B, v }) {
  const width = mode === 'rod' ? x - RAIL : Math.max(0, Math.min(x + W, ZONE[1]) - Math.max(x, ZONE[0]));
  const grows = mode === 'rod' ? 1 : x + W > ZONE[0] && x < ZONE[0] ? 1 : x + W > ZONE[1] && x < ZONE[1] ? -1 : 0;
  const emf = -grows * B * L * v * 10;
  const I = emf / 1000 / R;
  return { flux: (B * L * width) / 10, grows, emf, I, F: Math.abs(B * I * L * 10) };
}

const p = makePlot([0, 30], [0, 13], 320, 139);
const [Y0, Y1] = [2.5, 2.5 + L];
/** A small arrowhead on a wire. */
const Head = ({ x, y, d }) => <path transform={`translate(${p.X(x)} ${p.Y(y)}) rotate(${d})`} d="M-4 -5L5 0L-4 5Z" className="fill-warning-400" />;

export default function InductionLab({ preset }) {
  const mode = preset === 'rod' ? 'rod' : 'loop';
  const [lo, hi] = RUN[mode];
  const [x, setX] = useState(mode === 'rod' ? 14 : 5);
  const [B, setB] = useState(0.3);
  const [v, setV] = useState(0.5);
  const play = usePlay(x, setX, { min: lo, max: hi, seconds: 2.4 / v });
  const now = induction(mode, { x, B, v });
  const time = (s) => (s - lo) / 100 / v;
  const end = time(hi);
  const over = (key) => (t) => (t > end ? NaN : induction(mode, { x: lo + t * v * 100, B, v })[key]);
  const top = mode === 'rod' ? 12 : 3.4;
  const plots = [['flux', 'Flux (mWb)', makePlot([0, 1.25], [-top, top], 320, 112), 'stroke-primary-500', 'fill-primary-500'], ['emf', 'emf (mV)', makePlot([0, 1.25], [-60, 60], 320, 112), 'stroke-warning-400', 'fill-warning-400']];
  const field = mode === 'rod' ? [RAIL, 30] : ZONE;
  const marks = [];
  for (let a = field[0] + 1.5; a < field[1]; a += 3) for (const b of [1.2, 4.2, 7.2, 10.2, 12.2].slice(0, 4)) marks.push([p.X(a), p.Y(b + 0.6)]);
  const cw = now.I < 0;
  const [left, right] = mode === 'rod' ? [RAIL, x] : [x, x + W];
  const edge = mode === 'rod' || now.grows > 0 ? right : left;
  const out = (s) => (s > 0 ? 'out of' : 'into');
  return (
    <SimCard title={mode === 'rod' ? 'A rod sliding on rails' : 'A loop pulled through a magnetic field'}>
      <svg viewBox="0 0 320 139" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img"
        aria-label={`${mode === 'rod' ? 'A rod on two rails joined by a resistor' : 'A square loop'} moving right. Induced current ${now.I ? (cw ? 'clockwise' : 'counterclockwise') : 'zero'}`}>
        {B !== 0 && <rect x={p.X(field[0])} y="0" width={p.X(field[1]) - p.X(field[0])} height="139" className="fill-info-900" opacity="0.6" />}
        {marks.map(([a, b]) => (B > 0 ? <circle key={`${a},${b}`} cx={a} cy={b} r="2" className="fill-content-muted" />
          : B < 0 && <path key={`${a},${b}`} d={`M${a - 3} ${b - 3}l6 6m0 -6l-6 6`} strokeWidth="1.2" className="stroke-content-muted" />))}
        {mode === 'rod' ? (
          <>
            <path d={`M320 ${p.Y(Y1)}H${p.X(RAIL)}V${p.Y(Y1 - 2)}l6 4l-12 8l12 8l-12 8l6 4V${p.Y(Y0)}H320`} fill="none" strokeWidth="2.5" className="stroke-content-secondary" />
            <line x1={p.X(x)} x2={p.X(x)} y1={p.Y(Y0 - 0.6)} y2={p.Y(Y1 + 0.6)} strokeWidth="5" className="stroke-content-primary" />
          </>
        ) : <rect x={p.X(x)} y={p.Y(Y1)} width={p.X(W)} height={p.Y(Y0) - p.Y(Y1)} fill="none" strokeWidth="3" className="stroke-content-primary" />}
        {now.I !== 0 && <><Head x={(left + right) / 2} y={Y1} d={cw ? 0 : 180} /><Head x={(left + right) / 2} y={Y0} d={cw ? 180 : 0} /><Head x={right} y={Y0 + 2} d={cw ? 90 : -90} /></>}
        <Arrow p={p} from={[right, Y1 - 1.5]} to={[right + 1 + 4 * v, Y1 - 1.5]} stroke="stroke-success-400" fill="fill-success-400" />
        {now.F > 0 && <Arrow p={p} from={[edge, Y0 + L / 2 - 0.5]} to={[edge - 1 - now.F / 3.5, Y0 + L / 2 - 0.5]} stroke="stroke-error-400" fill="fill-error-400" />}
      </svg>
      <Legend items={[['bg-success-400', 'velocity'], ['bg-error-400', 'magnetic force'], ['bg-warning-400', 'induced current']]} />
      <Slider label="Time" value={x} text={`${num(time(x), 2)} s`} play={play} onChange={setX} min={lo} max={hi} step={0.1} />
      <Slider label="Magnetic field" value={B} text={B ? `${num(Math.abs(B), 1)} T ${out(B)} the page` : 'none'} onChange={setB} min={-0.5} max={0.5} step={0.1} />
      <Slider label="Speed" value={v} text={`${num(v, 1)} m/s`} onChange={setV} min={0.2} max={1} step={0.1} />
      {plots.map(([key, name, q, line, dot]) => (
        <div key={key} className="mt-3">
          <Plot p={q} label={`${name} against time`} xName="time (s)" yName={name}>
            <path d={curve(q, over(key), q.x, 500)} fill="none" strokeWidth="2.5" className={line} />
            <circle cx={q.X(time(x))} cy={q.Y(now[key])} r="5" strokeWidth="2" className={`${dot} stroke-base-900`} />
          </Plot>
        </div>
      ))}
      <Readout playing={play.playing} rows={[
        ['Magnetic flux', `${num(now.flux, 2)} mWb`],
        ['Induced emf', `${num(Math.abs(now.emf), 1)} mV`],
        [`Current (${R} Ω)`, now.I ? `${num(Math.abs(now.I), 2)} A ${cw ? 'clockwise' : 'counterclockwise'}` : '0'],
        ['Magnetic force', now.F ? `${num(now.F, 1)} mN to the left` : '0'],
      ]}>
        <p>{!B ? 'No field, so no flux and no emf.'
          : !now.grows ? (now.flux ? 'The whole loop is in the field. The flux is large, but it isn’t changing, so there is no emf.' : 'The loop is outside the field. The flux is zero and isn’t changing.')
            : `The flux ${out(B)} the page is ${now.grows > 0 ? 'growing' : 'shrinking'}. The current is ${cw ? 'clockwise' : 'counterclockwise'}, so its own field inside the loop points ${out(now.I)} the page and opposes that change.`}</p>
      </Readout>
    </SimCard>
  );
}
