import React, { useState } from 'react';
import { Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// An oxygen sag curve below a waste pipe (the Streeter–Phelps model). AP Environmental Science 8.2 and 8.6. Original to Apex.
// The river is invented; the oxygen that water can hold at each temperature is the standard freshwater value.
/** Most oxygen that fresh water holds at sea level, mg/L: a fit that is within 0.05 of the standard table from 5 to 30 °C. */
export const full = (temp) => 468 / (31.6 + temp);
const KM_A_DAY = 15;
/** Dissolved oxygen x km below the pipe, mg/L. Bacteria use oxygen (kd) and air puts it back (ka); warm water speeds up both. */
export function oxygen(x, { waste, temp }) {
  if (x <= 0) return full(temp);
  const t = x / KM_A_DAY;
  const kd = 0.4 * 1.047 ** (temp - 20);
  const ka = 1.024 ** (temp - 20);
  return Math.max(0, full(temp) - ((kd * waste) / (ka - kd)) * (Math.exp(-kd * t) - Math.exp(-ka * t)));
}
export const lowest = (river) => Array.from({ length: 101 }, (_, x) => x).reduce((a, x) => (oxygen(x, river) < oxygen(a, river) ? x : a), 0);
export const ANIMALS = [
  { name: 'Trout', min: 6.5, hot: 25 },
  { name: 'Mayflies', min: 4 },
  { name: 'Carp', min: 2 },
];
export const lives = (a, o2, temp) => o2 >= a.min && !(a.hot && temp > a.hot);

const P = makePlot([-20, 100], [-1.7, 16], 320, 200);
const place = (x, river) => {
  const o2 = oxygen(x, river);
  if (x < 0) return 'Above the pipe. This is the clean water to compare with.';
  if (river.waste === 0) return 'No waste, so oxygen stays the same all along the river.';
  const low = lowest(river);
  if (o2 < 2) return 'A dead zone. Bacteria have used up nearly all the oxygen, so almost nothing that needs it can live here.';
  if (Math.abs(x - low) <= 4) return 'The lowest point. Bacteria use oxygen as fast as the air can put it back.';
  return x < low ? 'Bacteria break down the waste and use up oxygen faster than the air puts it back.' : 'Most of the waste is gone. The air puts oxygen back, and the river recovers.';
};

export default function OxygenSagLab() {
  const [waste, setWaste] = useState(24);
  const [temp, setTemp] = useState(20);
  const [x, setX] = useState(23);
  const river = { waste, temp };
  const o2 = oxygen(x, river);
  const line = Array.from({ length: 121 }, (_, i) => `${P.X(i - 20).toFixed(1)},${P.Y(oxygen(i - 20, river)).toFixed(1)}`).join('L');
  return (
    <SimCard title="Oxygen in a river">
      <Plot p={P} xName="km below the pipe" yName="oxygen (mg/L)" onPick={(v) => setX(Math.round(Math.min(100, Math.max(-20, v))))}
        label={`Dissolved oxygen along the river. It starts at ${num(full(temp), 1)} mg/L and is lowest ${lowest(river)} km below the pipe.`}>
        <rect x="0" y={P.Y(2)} width="320" height={P.Y(0) - P.Y(2)} className="fill-error-500" opacity="0.18" />
        <text x="316" y={P.Y(2) - 5} textAnchor="end" fontSize="12" className="fill-error-400">too little for most life</text>
        <path d={`M${P.X(0)},0V190`} strokeDasharray="4 4" className="stroke-warning-500" />
        <text x={P.X(0) + 5} y="26" fontSize="12" className="fill-warning-400">waste pipe</text>
        <path d={`M${line}`} fill="none" strokeWidth="3" className="stroke-info-400" />
        <circle cx={P.X(x)} cy={P.Y(o2)} r="6" strokeWidth="2.5" className="fill-base-850 stroke-content-primary" />
      </Plot>
      <Slider label="Where you take a sample" value={x} text={x < 0 ? `${-x} km above the pipe` : `${x} km below the pipe`} min={-20} max={100} step={1} onChange={setX} />
      <Slider label="Waste from the pipe" value={waste} text={waste === 0 ? 'none' : `${num(waste * 2.5, 0)}%`} min={0} max={40} step={2} onChange={setWaste} />
      <Slider label="Water temperature" value={temp} text={`${temp} °C`} min={5} max={30} step={1} onChange={setTemp} />
      <Readout rows={[['Oxygen here', `${num(o2, 1)} mg/L`], ...ANIMALS.map((a) => [`${a.name} (need about ${a.min})`, lives(a, o2, temp) ? 'Can live here' : o2 >= a.min ? 'Too warm' : 'Can’t live here'])]}>
        <p>{place(x, river)}</p>
      </Readout>
    </SimCard>
  );
}
