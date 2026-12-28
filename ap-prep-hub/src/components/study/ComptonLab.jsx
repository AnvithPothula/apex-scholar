import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num, tex, useSmooth } from './plot';

/** A photon bounces off a free electron (AP Physics 2 15.6). Original to Apex. */
export const LC = 2.43; // pm, h/(mₑc) with the exam's constants
/** nm-free units: wavelengths in pm, energies in keV, momenta in keV/c. The photon comes in along +x. */
export function compton(l0, deg) {
  const a = (deg * Math.PI) / 180;
  const shift = LC * (1 - Math.cos(a));
  const l1 = l0 + shift;
  const [E0, E1] = [1240 / l0, 1240 / l1];
  const [px, py] = [E0 - E1 * Math.cos(a), -E1 * Math.sin(a)];
  return { shift, l1, E0, E1, K: E0 - E1, px, py, pe: Math.hypot(px, py), phi: (Math.atan2(-py, px) * 180) / Math.PI };
}

const p = makePlot([0, 180], [-0.8, 5.6], 320, 160);
const [CX, CY] = [150, 108];
const LEN = 92; // px for the momentum of the incoming photon

function Arrow({ x, y, dx, dy, cls }) {
  const len = Math.hypot(dx, dy);
  if (len < 5) return null;
  return <g transform={`translate(${x} ${y}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`}><path d={`M0,0H${len - 2}m-7,-5l7,5l-7,5`} fill="none" strokeWidth="3" className={cls} /></g>;
}

export default function ComptonLab() {
  const [l0, setL0] = useState(5);
  const [deg, setDeg] = useState(60);
  const s = compton(l0, deg);
  const v = useSmooth({ x: s.px / s.E0, y: s.py / s.E0, fx: (s.E1 / s.E0) * Math.cos((deg * Math.PI) / 180), fy: (s.E1 / s.E0) * Math.sin((deg * Math.PI) / 180) });
  return (
    <SimCard title="A photon hits an electron">
      <svg viewBox="0 0 320 216" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`The photon leaves at ${deg} degrees above its old path. The electron leaves at ${num(s.phi, 0)} degrees below it.`}>
        <path d={`M12,${CY}H308`} strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
        <Arrow x={CX - LEN - 10} y={CY + (deg > 150 ? 11 : 0)} dx={LEN} dy={0} cls="stroke-warning-400" />
        <Arrow x={CX} y={CY} dx={v.fx * LEN} dy={-v.fy * LEN} cls="stroke-primary-400" />
        <Arrow x={CX} y={CY} dx={v.x * LEN} dy={-v.y * LEN} cls="stroke-info-400" />
        <circle cx={CX} cy={CY} r="6" className="fill-info-400" />
        <text x="10" y="20" fontSize="12" className="fill-content-secondary">{deg % 180 ? `photon ${deg}° up` : deg ? 'photon straight back' : 'photon straight on'}</text>
        <text x="10" y="206" fontSize="12" className="fill-content-secondary">{deg % 180 ? `electron ${num(s.phi, 0)}° down` : deg ? 'electron straight on' : 'electron stays at rest'}</text>
      </svg>
      <Legend items={[['bg-warning-400', 'photon before'], ['bg-primary-400', 'photon after'], ['bg-info-400', 'electron after']]} />
      <Slider label="Angle of the photon, θ" value={deg} text={`${deg}°`} min={0} max={180} step={5} onChange={setDeg} />
      <Slider label="Wavelength before" value={l0} text={`${num(l0, 1)} pm`} min={1} max={50} step={1} onChange={setL0} />
      <div className="mt-3" />
      <Plot p={p} xName="θ (°)" yName="Δλ (pm)" label={`Change in wavelength against angle. At ${deg} degrees it is ${num(s.shift)} picometers.`}>
        <path d={curve(p, (x) => compton(l0, x).shift)} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <circle cx={p.X(deg)} cy={p.Y(s.shift)} r="5.5" className="fill-primary-400" />
      </Plot>
      <Readout rows={[
        [tex`Change in wavelength, \(\Delta\lambda\)`, `${num(s.shift)} pm`], ['Wavelength after', `${num(s.l1)} pm`], ['Photon energy before', `${num(s.E0, 1)} keV`], ['Photon energy after', `${num(s.E1, 1)} keV`], ['Electron’s kinetic energy', `${num(s.K, 1)} keV`],
      ]}>
        <p>{deg === 0 ? 'The photon goes straight on. Its wavelength doesn’t change, and the electron gets nothing.'
          : deg === 180 ? 'The photon bounces straight back. The change in wavelength is as large as it can be: 4.86 pm.'
            : 'The photon’s upward momentum and the electron’s downward momentum cancel, because the photon had none at the start.'}</p>
        <p>{l0 >= 30 ? 'The change is small compared with this wavelength, so the photon loses only a small part of its energy.' : 'The change in wavelength depends only on the angle. For a short wavelength it is a large part, so the photon loses a lot of energy.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The arrows are momenta, drawn to the same scale. The two arrows after the collision add up to the one before.</p>
    </SimCard>
  );
}
