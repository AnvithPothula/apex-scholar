import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

/** Magnetic flux through a tilted loop, or a coil that turns and makes an emf (AP Physics C: E&M 13.1–13.2). Original to Apex. */
const AREA = 0.02; // m² of the turning coil
/** Flux per loop in mWb (field T, area m², angle in degrees between the field and the area vector). */
export const flux = ({ B, A, deg }) => 1000 * B * A * Math.cos((deg * Math.PI) / 180);
/** A coil of N loops turning f times a second from face-on: flux per loop in mWb, emf in V (−N dΦ/dt). */
export function coil({ B, A = AREA, N, f, t }) {
  const w = 2 * Math.PI * f;
  return { deg: (360 * f * t) % 360, flux: 1000 * B * A * Math.cos(w * t), emf: N * B * A * w * Math.sin(w * t), peak: N * B * A * w };
}

const LINES = [-3, -2, -1, 0, 1, 2, 3].map((i) => 80 + i * 21);
const p1 = makePlot([0, 1], [-13, 16], 320, 120);
const p2 = makePlot([0, 1], [-12, 15], 320, 120);

export default function FluxLab({ preset }) {
  const spin = preset === 'spin';
  const [tilt, setTilt] = useState(60);
  const [B, setB] = useState(0.4);
  const [A, setA] = useState(0.05);
  const [N, setN] = useState(40);
  const [f, setF] = useState(2);
  const [t, setT] = useState(0.05);
  const play = usePlay(t, setT, { min: 0, max: 1, seconds: 8 });
  const now = coil({ B, N, f, t });
  const deg = spin ? now.deg : tilt;
  const area = spin ? AREA : A;
  const phi = flux({ B, A: area, deg });
  const r = (deg * Math.PI) / 180;
  const half = spin ? 58 : 26 + A * 400; // drawn half-width of the loop
  const [nx, ny] = [Math.cos(r), -Math.sin(r)];
  const reach = half * Math.abs(Math.cos(r));
  const zero = Math.abs(Math.cos(r)) < 0.02;
  return (
    <SimCard title={spin ? 'A coil turning in a field' : 'How much field goes through the loop?'}>
      <svg viewBox="0 0 320 160" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img"
        aria-label={`A loop seen from the side. Its area vector is ${num(deg, 0)} degrees from the field, and the flux is ${num(phi, 1)} milliwebers.`}>
        {LINES.map((y) => {
          const through = Math.abs(y - 80) < reach;
          return <path key={y} d={`M10,${y}H306m-7,-4l7,4l-7,4`} fill="none" strokeWidth={through ? 2.5 : 1.25} className={through ? 'stroke-info-400' : 'stroke-content-muted'} />;
        })}
        <line x1={160 + ny * half} y1={80 - nx * half} x2={160 - ny * half} y2={80 + nx * half} strokeWidth="6" strokeLinecap="round" className="stroke-content-primary" />
        <line x1="160" y1="80" x2={160 + nx * 48} y2={80 + ny * 48} strokeWidth="3" className="stroke-warning-400" />
        <path d="M-9 -5L2 0L-9 5Z" transform={`translate(${160 + nx * 52} ${80 + ny * 52}) rotate(${-deg})`} className="fill-warning-400" />
      </svg>
      <Legend items={[['bg-content-primary', 'loop, from the side'], ['bg-warning-400', 'area vector'], ['bg-info-400', 'field through the loop']]} />
      {spin ? (
        <>
          <Slider label="Time" value={t} text={`${num(t, 3)} s`} play={play} min={0} max={1} step={0.005} onChange={setT} />
          <div className="grid gap-x-6 wide:grid-cols-3">
            <Slider label="Magnetic field" value={B} text={`${num(B, 1)} T`} min={0.1} max={0.5} step={0.1} onChange={setB} />
            <Slider label="Turns per second" value={f} text={`${num(f, 1)}`} min={0.5} max={3} step={0.5} onChange={setF} />
            <Slider label="Loops in the coil" value={N} text={`${N}`} min={10} max={50} step={10} onChange={setN} />
          </div>
          {[['Flux per loop (mWb)', p1, 'flux', 'stroke-info-400', 'fill-info-400'], ['emf (V)', p2, 'emf', 'stroke-primary-400', 'fill-primary-400']].map(([name, p, key, line, dot]) => (
            <div key={key} className="mt-3">
              <Plot p={p} xName="t (s)" yName={name} label={`${name} against time`}>
                <path d={curve(p, (x) => coil({ B, N, f, t: x })[key], p.x, 400)} fill="none" strokeWidth="2.5" className={line} />
                <circle cx={p.X(t)} cy={p.Y(now[key])} r="5" className={dot} />
              </Plot>
            </div>
          ))}
        </>
      ) : (
        <div className="grid gap-x-6 wide:grid-cols-3">
          <Slider label="Angle, area vector to field" value={tilt} text={`${tilt}°`} min={0} max={180} step={5} onChange={setTilt} />
          <Slider label="Magnetic field" value={B} text={`${num(B, 1)} T`} min={0.1} max={0.5} step={0.1} onChange={setB} />
          <Slider label="Area of the loop" value={A} text={`${num(A, 2)} m²`} min={0.01} max={0.1} step={0.01} onChange={setA} />
        </div>
      )}
      <Readout playing={play.playing} rows={spin ? [
        ['Angle, area vector to field', `${num(deg, 0)}°`], ['Flux per loop', `${num(phi, 1)} mWb`], ['emf now', `${num(now.emf, 2)} V`], ['Largest emf, \\(NBA\\omega\\)', `${num(now.peak, 2)} V`],
      ] : [['Flux, \\(BA\\cos\\theta\\)', `${num(phi, 1)} mWb`], ['Largest possible flux, \\(BA\\)', `${num(1000 * B * A, 1)} mWb`]]}>
        <p>{spin
          ? Math.abs(now.emf) < 0.08 * now.peak ? 'The flux is at a peak or a valley. For an instant it isn’t changing, so the emf is zero.'
            : Math.abs(now.emf) > 0.97 * now.peak ? 'The flux is passing through zero, and that is where it changes fastest. The emf is largest.'
              : 'The emf depends on how steep the flux graph is, not on how high it is.'
          : zero ? 'The field runs along the loop, and none of it goes through. The flux is zero.'
            : deg < 90 ? 'The field and the area vector point to the same side of the loop, so the flux is positive.' : 'The field goes through against the area vector, so the flux is negative.'}</p>
      </Readout>
    </SimCard>
  );
}
