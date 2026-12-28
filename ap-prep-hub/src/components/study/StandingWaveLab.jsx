import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn, num, useFrame, useSmooth } from './plot';
import { useTones } from './tones';

/** Harmonics on a string and in pipes (AP Physics 2 14.6). Original to Apex. */
export const REGIONS = [
  { id: 'string', label: 'String, both ends fixed', ends: ['node', 'node'] },
  { id: 'open', label: 'Pipe, both ends open', ends: ['antinode', 'antinode'] },
  { id: 'closed', label: 'Pipe, one end closed', ends: ['node', 'antinode'] },
];
/** The i-th standing wave (i = 1, 2, …) in a region of length L where waves move at v. */
export function standing({ region, i, L, v }) {
  const closed = region === 'closed';
  const n = closed ? 2 * i - 1 : i;
  const lambda = (closed ? 4 : 2) * (L / n);
  const quarter = lambda / 4;
  // nodes and antinodes take turns every quarter wavelength
  const spots = Array.from({ length: Math.round(L / quarter) + 1 }, (_, k) => ({ x: k * quarter, node: (k % 2 === 0) === (region !== 'open') }));
  return { n, lambda, f: v / lambda, spots, shape: (x) => (region === 'open' ? Math.cos : Math.sin)((2 * Math.PI * x) / lambda) };
}

export default function StandingWaveLab({ preset }) {
  const [region, setRegion] = useState(REGIONS.some((r) => r.id === preset) ? preset : 'string');
  const [i, setI] = useState(2);
  const [L, setL] = useState(0.6);
  const [tension, setTension] = useState(300);
  const [on, setOn] = useState(true);
  const [phase, setPhase] = useState(0);
  const box = useFrame((dt) => setPhase((x) => (x + dt * 3) % (2 * Math.PI)), on);
  const tones = useTones();
  const string = region === 'string';
  const v = string ? tension : 340;
  const s = standing({ region, i, L, v });
  const w = useSmooth(L) * 280;
  const x0 = 20;
  const path = (k) => Array.from({ length: 101 }, (_, j) => `${j ? 'L' : 'M'}${(x0 + (j / 100) * w).toFixed(1)},${(80 - 38 * k * s.shape((j / 100) * L)).toFixed(1)}`).join('');
  const nodes = s.spots.filter((q) => q.node).length;
  const { ends } = REGIONS.find((r) => r.id === region);
  return (
    <SimCard title="Find the harmonics">
      <Picker label="Region" list={REGIONS} id={region} onPick={setRegion} />
      <svg ref={box} viewBox="0 0 320 150" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Harmonic ${s.n}: ${nodes} nodes and ${s.spots.length - nodes} antinodes, wavelength ${num(s.lambda, 2)} meters`}>
        {string ? <path d={`M${x0},30v100M${x0 + w},30v100`} fill="none" strokeWidth="5" className="stroke-content-muted" />
          : <path d={`M${x0 + w},34H${x0}${region === 'closed' ? 'v92' : 'm0,92'}H${x0 + w}`} fill="none" strokeWidth="4" className="stroke-content-muted" />}
        <path d={path(1)} fill="none" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
        <path d={path(-1)} fill="none" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
        <path d={path(Math.cos(phase))} fill="none" strokeWidth="3" className="stroke-primary-400" />
        {s.spots.map((q) => <circle key={q.x} cx={x0 + (q.x / L) * w} cy="80" r="5" className={q.node ? 'fill-error-400' : 'fill-info-400'} />)}
        <text x={x0 + w / 2} y="147" textAnchor="middle" fontSize="12" className="fill-content-secondary">{`L = ${num(L, 2)} m`}</text>
      </svg>
      <Legend items={[['bg-error-400', 'node'], ['bg-info-400', 'antinode'], ['bg-content-muted', 'largest displacement']]} />
      <Slider label="Harmonic" value={i} text={`${s.n}`} min={1} max={5} step={1} onChange={setI} />
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Length" value={L} text={`${num(L, 2)} m`} min={0.3} max={1} step={0.05} onChange={setL} />
        {string && <Slider label="Wave speed on the string" value={tension} text={`${tension} m/s`} min={200} max={400} step={20} onChange={setTension} />}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className={btn(on)}>{on ? 'Pause' : 'Move'}</button>
        <button type="button" onClick={() => tones.play([{ m: 69 + 12 * Math.log2(s.f / 440), t: 0, d: 1.2, type: 'sine', id: 'note' }])} className={btn(tones.playing)}>Hear it</button>
      </div>
      <Readout rows={[
        ['Wavelength', `${num(s.lambda, 2)} m`], ['Frequency, v/λ', `${num(s.f, 0)} Hz`],
        ['Quarter wavelengths that fit in L', `${s.spots.length - 1}`], ['Nodes and antinodes', `${nodes} and ${s.spots.length - nodes}`],
      ]}>
        <p>{`One end has ${ends[0] === 'node' ? 'a node' : 'an antinode'}, and the other has ${ends[1] === 'node' ? 'a node' : 'an antinode'}. `}{region === 'closed'
          ? 'That only works with an odd number of quarter wavelengths, so there are no even harmonics. The numbers go 1, 3, 5, 7, 9.'
          : 'So a whole number of half wavelengths must fit, and every harmonic is possible. The frequencies are 1, 2, 3… times the lowest one.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">{string ? 'Drawn much slower than real life.' : 'The curve shows how far the air moves along the pipe. Sound moves at 340 m/s here. Drawn much slower than real life.'}</p>
    </SimCard>
  );
}
