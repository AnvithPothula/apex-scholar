import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// Radioactive decay, one half-life at a time. AP Environmental Science 6.6 (ENG-3.H.2). Original to Apex.
export const ISOTOPES = [
  { id: 'i131', label: 'Iodine-131', half: 8, unit: 'days', where: 'Released in reactor accidents. It is mostly gone in a few months.' },
  { id: 'cs137', label: 'Cesium-137', half: 30, unit: 'years', where: 'Settled on the land around Chernobyl and Fukushima.' },
  { id: 'pu239', label: 'Plutonium-239', half: 24000, unit: 'years', where: 'Found in used reactor fuel, so the waste must be kept apart for a very long time.' },
  { id: 'u235', label: 'Uranium-235', half: 700e6, unit: 'years', where: 'The fuel itself. It stays radioactive longer than any building can last.' },
];
export const START = 800; // kBq
const SIDE = 16;
const MAX = 6;

/** Fraction left after n half-lives. */
export const left = (n) => 0.5 ** n;
// Each atom's place in line to decay: random-looking, but the same every time, so none comes back when the slider moves left.
const ORDER = Array.from({ length: SIDE * SIDE }, (_, i) => i).sort((a, b) => ((Math.sin(a + 1) * 43758.5) % 1) - ((Math.sin(b + 1) * 43758.5) % 1));
/** Which of the atoms are still there after n half-lives. */
export const atoms = (n) => {
  const alive = new Set(ORDER.slice(0, Math.round(SIDE * SIDE * left(n))));
  return ORDER.map((_, i) => alive.has(i));
};

const long = (v) => (v >= 1e6 ? `${num(v / 1e6, 0)} million` : num(v, v < 100 ? 1 : 0));

export default function HalfLifeLab({ preset = 'cs137' }) {
  const [id, setId] = useState(preset);
  const [n, setN] = useState(0);
  const play = usePlay(n, setN, { min: 0, max: MAX, seconds: 9 });
  const iso = ISOTOPES.find((x) => x.id === id);
  const p = makePlot([0, 7.2], [-90, 900], 320, 200);
  const amount = START * left(n);
  return (
    <SimCard title="Half-life: how long until it is gone?">
      <Picker label="Isotope" list={ISOTOPES} id={id} onPick={setId} />
      <div className="grid gap-4 wide:grid-cols-[9rem_1fr] items-center">
        <svg viewBox="0 0 160 160" className="w-36 mx-auto block" role="img" aria-label={`${Math.round(256 * left(n))} of 256 atoms have not decayed yet`}>
          {atoms(n).map((on, i) => <circle key={i} cx={5 + (i % SIDE) * 10} cy={5 + Math.floor(i / SIDE) * 10} r="3.6" className={on ? 'fill-primary-500' : 'fill-base-750'} />)}
        </svg>
        <Plot p={p} label={`Radioactivity against time in half-lives. After ${num(n, 1)} half-lives, ${num(amount, 1)} kilobecquerels are left.`} xName="half-lives" yName="kBq" yFmt={(v) => (v < 0 ? '' : num(v))}>
          <path d={curve(p, (x) => START * left(x), [0, MAX])} fill="none" strokeWidth="2.5" className="stroke-primary-500" />
          {[1, 2, 3].map((k) => <path key={k} d={`M${p.X(k)},${p.Y(0)}V${p.Y(START * left(k))}H0`} fill="none" strokeDasharray="3 4" className="stroke-content-muted" opacity="0.7" />)}
          <circle cx={p.X(n)} cy={p.Y(amount)} r="5" className="fill-warning-500" />
        </Plot>
      </div>
      <Slider label="Half-lives gone by" value={n} text={num(n, 1)} min={0} max={MAX} step={0.1} onChange={setN} play={play} />
      <Readout playing={play.playing} rows={[
        ['One half-life', `${long(iso.half)} ${iso.unit}`],
        ['Time gone by', n ? `${long(n * iso.half)} ${iso.unit}` : `0 ${iso.unit}`],
        ['Radioactivity', `${num(amount, 1)} kBq (${num(100 * left(n), 1)}%)`],
      ]}><p>{iso.where}</p></Readout>
    </SimCard>
  );
}
