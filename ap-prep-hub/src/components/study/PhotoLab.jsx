import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, tex, useFrame } from './plot';
import { hue } from './SlitLab';

/** Light knocks electrons out of a metal: the photoelectric effect (AP Physics 2 15.5). Original to Apex. */
const H = 0.414; // eV per 10¹⁴ Hz, from h = 4.14 × 10⁻¹⁵ eV·s
export const METALS = [{ id: 'cs', label: 'Cesium', phi: 2.1 }, { id: 'na', label: 'Sodium', phi: 2.4 }, { id: 'zn', label: 'Zinc', phi: 4.3 }];

/** f in 10¹⁴ Hz, light in photons (any unit), V the voltage that holds electrons back. Energies in eV. */
export function photo({ phi, f, light, V }) {
  const E = H * f;
  const K = Math.max(0, E - phi);
  const free = E > phi;
  return { E, K, free, f0: phi / H, current: free && V < K ? light * (1 - V / K) : 0 };
}
/** How far across an electron with K eV is after time t (0 = first plate, 1 = second), or null once it has landed. */
export function flight(K, V, t) {
  const x = Math.sqrt(K) * t - (V * t * t) / 4;
  return x < 0 || x > 1 || (V && t > (2 * Math.sqrt(K)) / V && x <= 0) ? null : x;
}

/** How long an electron with K eV is in flight: across, or out and back if V turns it around. */
export const trip = (K, V) => (V >= K ? (4 * Math.sqrt(K)) / V : V ? (2 / V) * (Math.sqrt(K) - Math.sqrt(K - V)) : 1 / Math.sqrt(K));

const [LEFT, RIGHT] = [70, 262];
const SHARE = [1, 0.8, 0.6, 0.35]; // electrons from deeper in the metal come out slower
const color = (f) => { const nm = 3000 / f; return nm < 380 ? 'hsl(275 60% 72%)' : nm > 750 ? 'hsl(0 60% 45%)' : hue(nm); };
const p = makePlot([0, 15], [-0.45, 4.4], 320, 180);

export default function PhotoLab() {
  const [id, setId] = useState('na');
  const [f, setF] = useState(5);
  const [light, setLight] = useState(4);
  const [V, setV] = useState(0);
  const [t, setT] = useState(0.35);
  const { phi } = METALS.find((m) => m.id === id);
  const s = photo({ phi, f, light, V });
  const ref = useFrame((dt) => setT((x) => x + dt * 0.7));
  const nm = 3000 / f;
  return (
    <SimCard title="Knock electrons out of a metal">
      <Picker label="Metal" list={METALS} id={id} onPick={setId} />
      <svg ref={ref} viewBox="0 0 320 178" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={s.current > 0 ? `Electrons cross to the second plate. The current is ${num(s.current, 1)} microamps.` : s.free ? 'Electrons leave the metal, but none reach the second plate.' : 'No electrons leave the metal.'}>
        {Array.from({ length: light }, (_, i) => {
          const u = (t * 0.9 + i / light) % 1;
          return <g key={i} transform={`translate(${150 - u * 76} ${8 + u * (34 + (i % 4) * 18)}) rotate(${140 - (i % 4) * 6})`}><path d="M-9,0q2.25,-7 4.5,0t4.5,0t4.5,0t4.5,0" fill="none" strokeWidth="2" stroke={color(f)} /></g>;
        })}
        <rect x={LEFT - 10} y="24" width="10" height="100" rx="2" className="fill-content-secondary" /><rect x={RIGHT} y="24" width="10" height="100" rx="2" className="fill-content-secondary" />
        {s.free && Array.from({ length: light }, (_, i) => {
          const K = s.K * SHARE[i % 4];
          const x = flight(K, V, (t * 1.4 + i * 0.37) % (trip(K, V) + 0.2));
          return x === null ? null : <circle key={i} cx={LEFT + 4 + x * (RIGHT - LEFT - 8)} cy={36 + ((i * 29) % 80)} r="4" className="fill-info-400" />;
        })}
        <path d={`M${LEFT - 5},124V152H130M${RIGHT + 5},124V152H190`} fill="none" strokeWidth="2" className="stroke-content-muted" />
        <rect x="118" y="138" width="84" height="28" rx="6" className="fill-base-800 stroke-border-strong" />
        <text x="160" y="157" textAnchor="middle" fontSize="13" className="fill-content-primary">{`${num(s.current, 1)} μA`}</text>
        <text x="8" y="80" fontSize="12" className="fill-content-secondary">metal</text>
      </svg>
      <Slider label="Frequency of the light" value={f} text={`${num(f, 1)} × 10¹⁴ Hz (${nm < 380 ? 'ultraviolet' : nm > 750 ? 'infrared' : `${num(nm, 0)} nm`})`} min={3} max={15} step={0.1} onChange={setF} />
      <Slider label="Photons per second" value={light} text={`${light} ×`} min={1} max={10} step={1} onChange={setLight} />
      <Slider label="Voltage against the electrons" value={V} text={`${num(V, 1)} V`} min={0} max={5} step={0.1} onChange={setV} />
      <div className="mt-3" />
      <Plot p={p} xName="f (10¹⁴ Hz)" yName="largest K (eV)" label={`Largest kinetic energy against frequency. The line starts at ${num(s.f0, 1)} times 10 to the 14 hertz.`}>
        {METALS.map((m) => <path key={m.id} d={curve(p, (x) => H * x - m.phi, [m.phi / H, 15])} fill="none" strokeWidth={m.id === id ? 2.75 : 1.5} className={m.id === id ? 'stroke-primary-400' : 'stroke-content-muted'} opacity={m.id === id ? 1 : 0.6} />)}
        <circle cx={p.X(f)} cy={p.Y(s.K)} r="5.5" className={s.free ? 'fill-primary-400' : 'fill-error-400'} />
      </Plot>
      <Readout rows={[
        [tex`Photon energy, \(hf\)`, `${num(s.E)} eV`], [tex`Work function, \(\phi\)`, `${num(phi, 1)} eV`], [tex`Largest \(K\) of an electron`, s.free ? `${num(s.K)} eV` : 'no electrons'], ['Threshold frequency', `${num(s.f0, 1)} × 10¹⁴ Hz`],
      ]}>
        <p>{!s.free ? 'One photon doesn’t have enough energy to free an electron. Add as many photons as you like, and the meter still shows zero.'
          : V >= s.K ? 'Electrons still leave the metal, but the voltage turns all of them back. The smallest voltage that does this is the stopping voltage.'
            : V > 0 ? 'The slower electrons turn back, and the fast ones still arrive.' : 'Each photon frees at most one electron. More photons give more electrons, but not faster ones.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The gray lines are the other two metals. All three lines have the same slope, h. The size of the current is only a model.</p>
    </SimCard>
  );
}
