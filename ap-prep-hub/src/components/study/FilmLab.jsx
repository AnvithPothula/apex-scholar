import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';
import { hue } from './SlitLab';

/** Light reflected by a thin film (AP Physics 2 14.9), straight down only. Original to Apex. */
export const FILMS = [
  { id: 'soap', label: 'Soap film', names: ['air', 'soapy water', 'air'], n: [1, 1.33, 1] },
  { id: 'oil', label: 'Oil on water', names: ['air', 'oil', 'water'], n: [1, 1.45, 1.33] },
  { id: 'coating', label: 'Coating on glass', names: ['air', 'coating', 'glass'], n: [1, 1.38, 1.5] },
];
/** The two reflected rays for a film t nm thick; `bright` is 1 when they are in step and 0 when they cancel. */
export function film({ n, nm, t }) {
  const flips = [n[1] > n[0], n[2] > n[1]];
  const inside = nm / n[1];
  const trip = (2 * t) / inside; // the round trip in wavelengths
  const steps = trip + (flips[0] !== flips[1] ? 0.5 : 0);
  return { flips, inside, trip, bright: Math.cos(Math.PI * steps) ** 2 };
}
const MAX = 500;
const p = makePlot([-10, MAX + 10], [-0.22, 1.15], 320, 120);

export default function FilmLab({ preset }) {
  const [id, setId] = useState(FILMS.some((f) => f.id === preset) ? preset : 'soap');
  const [t, setT] = useState(100);
  const [nm, setNm] = useState(530);
  const { n, names } = FILMS.find((f) => f.id === id);
  const s = film({ n, nm, t });
  const deep = 14 + (t / MAX) * 62; // drawn thickness
  const [top, bottom] = [64, 64 + deep];
  const mix = [650, 540, 450].map((w) => Math.round(255 * film({ n, nm: w, t }).bright));
  const count = s.flips.filter(Boolean).length;
  const flipText = (y, on) => <text x="312" y={y} textAnchor="end" fontSize="12" className={on ? 'fill-warning-400' : 'fill-content-secondary'}>{on ? 'inverted' : 'not inverted'}</text>;
  return (
    <SimCard title="Colors from a thin film">
      <Picker label="Film" list={FILMS} id={id} onPick={setId} />
      <svg viewBox="0 0 320 186" className="mx-auto block w-full max-w-lg" role="img" aria-label={`${names[1]} ${t} nanometers thick between ${names[0]} and ${names[2]}. The reflection is ${Math.round(s.bright * 100)} percent as bright as it can be.`}>
        <rect y={top} width="320" height={deep} className="fill-info-500" opacity="0.35" />
        <rect y={bottom} width="320" height={186 - bottom} className="fill-content-muted" opacity={n[2] > 1 ? 0.3 : 0} />
        <path d={`M112,6L140,${top}`} fill="none" strokeWidth="3" stroke={hue(nm)} />
        <path d={`M140,${top}L168,6m-8,5l8,-5l1,9`} fill="none" strokeWidth="3" stroke={hue(nm)} />
        <path d={`M140,${top}L${140 + deep * 0.3},${bottom}L${140 + deep * 0.6},${top}L${168 + deep * 0.6},6m-8,5l8,-5l1,9`} fill="none" strokeWidth="3" strokeDasharray="7 3" stroke={hue(nm)} />
        <text x="8" y="56" fontSize="12" className="fill-content-secondary">{`${names[0]}, n = ${num(n[0])}`}</text>
        <text x="8" y={top + deep / 2 + 4} fontSize="12" className="fill-content-primary">{`${names[1]}, ${num(n[1])}`}</text>
        <text x="8" y={Math.max(bottom + 18, top + deep / 2 + 20)} fontSize="12" className="fill-content-secondary">{`${names[2]}, n = ${num(n[2])}`}</text>
        {flipText(56, s.flips[0])}
        {flipText(Math.max(bottom + 18, 82), s.flips[1])}
      </svg>
      <p className="mb-1 mt-2 text-center text-caption text-content-secondary">Brightness of the reflection at each thickness</p>
      <Plot p={p} xName="t (nm)" yName="" yFmt={() => ''} label={`Reflected brightness against thickness; at ${t} nanometers it is ${Math.round(s.bright * 100)} percent.`}>
        <path d={curve(p, (x) => film({ n, nm, t: x }).bright, [0, MAX])} fill="none" strokeWidth="2.75" stroke={hue(nm)} />
        <circle cx={p.X(t)} cy={p.Y(s.bright)} r="6" className="fill-content-primary" />
      </Plot>
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Thickness of the film" value={t} text={`${t} nm`} min={0} max={MAX} step={5} onChange={setT} />
        <Slider label="Wavelength in air" value={nm} text={`${nm} nm`} min={400} max={700} step={10} onChange={setNm} />
      </div>
      <Readout rows={[
        ['Wavelength in the film, λ/n', `${num(s.inside, 0)} nm`],
        ['Extra path, 2t', `${num(s.trip, 2)} wavelength${num(s.trip, 2) === '1' ? '' : 's'}`],
        ['Inverted reflections', `${count}`],
        ['Reflection of this color', s.bright > 0.97 ? 'brightest' : s.bright < 0.03 ? 'cancelled' : 'in between'],
      ]}>
        <p>{count === 1
          ? 'Only one of the two reflections inverts the wave. That puts the rays half a wavelength out of step before you count the path. So a whole number of extra wavelengths gives darkness, and a very thin film looks black.'
          : 'Both reflections invert the wave, so the inversions cancel and only the path counts. An extra path of half a wavelength gives darkness. The thinnest film that does this is a quarter of a wavelength thick.'}</p>
        <p className="flex items-center gap-2"><span>In white light, this film looks about like this:</span><span className="inline-block h-5 w-10 shrink-0 rounded border border-border-strong" style={{ backgroundColor: `rgb(${mix.join(',')})` }} /></p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The light comes straight down. The rays are drawn slanted so you can tell them apart.</p>
    </SimCard>
  );
}
