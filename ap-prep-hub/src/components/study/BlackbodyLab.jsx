import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num, tex } from './plot';
import { hue } from './SlitLab';

/** The light of a hot star: Wien's law and the Stefan–Boltzmann law (AP Physics 2 15.4). Original to Apex. */
export const SUN = 5800; // K
/** Planck's curve, as a multiple of the peak for the Sun. nm, K. */
const planck = (nm, T) => (1 / nm ** 5) / (Math.exp(1.4388e7 / (nm * T)) - 1);
export const peak = (T) => 2.9e6 / T; // nm
export const glow = (nm, T) => (nm > 0 ? planck(nm, T) / planck(peak(SUN), SUN) : 0);
export const perArea = (T) => 5.67e-8 * T ** 4; // W/m²
/** Total power compared with the Sun, for a star of R solar radii. */
export const total = (T, R) => R * R * (T / SUN) ** 4;

const BAND = Array.from({ length: 33 }, (_, i) => 400 + i * 10 - 10);
const color = (T) => (T < 3700 ? 'hsl(18 95% 60%)' : T < 5000 ? 'hsl(34 95% 65%)' : T < 6200 ? 'hsl(48 95% 78%)' : T < 7500 ? 'hsl(55 60% 92%)' : 'hsl(215 95% 85%)');

export default function BlackbodyLab() {
  const [T, setT] = useState(4000);
  const [R, setR] = useState(1);
  const top = [0.05, 0.3, 1.25, 6].find((v) => v >= glow(peak(T), T) * 1.05);
  const p = { ...makePlot([0, 2000], [-0.1 * top, top], 320, 200), xt: [400, 800, 1200, 1600] };
  const l = peak(T);
  return (
    <SimCard title="The color of a star">
      <svg viewBox="0 0 320 116" className="mx-auto block w-full max-w-md" role="img" aria-label={`A star of ${num(R, 1)} solar radii beside the Sun`}>
        <rect width="320" height="116" rx="4" fill="black" />
        <circle cx="70" cy="52" r="17" fill={color(SUN)} /><circle cx="215" cy="52" r={17 * R} fill={color(T)} />
        <text x="70" y="111" textAnchor="middle" fontSize="12" fill="white">the Sun</text><text x="215" y="111" textAnchor="middle" fontSize="12" fill="white" stroke="black" strokeWidth="3" paintOrder="stroke">your star</text>
      </svg>
      <Slider label="Surface temperature" value={T} text={`${num(T)} K`} min={2500} max={8000} step={100} onChange={setT} />
      <Slider label="Radius, compared with the Sun" value={R} text={`${num(R, 1)} ×`} min={0.5} max={2.5} step={0.5} onChange={setR} />
      <div className="mt-3" />
      <Plot p={p} xName="λ (nm)" yName="intensity" label={`Intensity against wavelength at ${T} kelvin. The peak is at ${num(l, 0)} nanometers.`}>
        {BAND.map((nm) => <rect key={nm} x={p.X(nm)} y="0" width={p.X(10) + 0.4} height="200" fill={hue(nm)} opacity="0.2" />)}
        <path d={curve(p, (x) => glow(x, SUN))} fill="none" strokeWidth="1.75" strokeDasharray="5 4" className="stroke-content-secondary" />
        <path d={curve(p, (x) => glow(x, T))} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <line x1={p.X(l)} x2={p.X(l)} y1={p.Y(glow(l, T))} y2={p.Y(0)} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-primary-400" />
        <circle cx={p.X(l)} cy={p.Y(glow(l, T))} r="5" className="fill-primary-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'your star'], ['bg-content-secondary', 'the Sun, 5,800 K']]} />
      <Readout rows={[
        [tex`Peak wavelength, \(b/T\)`, `${num(l, 0)} nm`], [tex`Power from each m², \(\sigma T^4\)`, `${num(perArea(T) / 1e6, 1)} million W`], ['Total power, compared with the Sun', `${num(total(T, R))} ×`],
      ]}>
        <p>{l > 700 ? 'The peak is in the infrared. Only the short end of the curve is visible, and it has more red than blue, so the star looks reddish.' : l < 400 ? 'The peak is in the ultraviolet. There is more blue than red in the visible part, so the star looks bluish white.' : 'The peak is in visible light. The star sends out all colors, so it looks white or yellowish.'}</p>
        <p>{T < SUN && total(T, R) > 1 ? 'Your star is cooler than the Sun, but its larger surface makes up for it.' : 'When the temperature rises, the peak moves to shorter wavelengths, and the curve gets higher at every wavelength.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The intensity axis counts the peak of the Sun as 1, and its scale changes when your star needs it. The rainbow band is visible light.</p>
    </SimCard>
  );
}
