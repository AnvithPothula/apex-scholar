import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

/** A traveling wave as a picture in space and as a graph in time (AP Physics 2 14.1–14.2). Original to Apex. */
const KINDS = [{ id: 'string', label: 'Wave on a rope' }, { id: 'sound', label: 'Sound wave' }];
const SPOT = 1; // m, the marked point
const END = 4; // s and m
const snap = makePlot([0, 4], [-1.35, 1.6], 320, 140);
const past = makePlot([0, 4], [-1.35, 1.6], 320, 120);
const COLS = Array.from({ length: 81 }, (_, i) => i * 0.05);

/** Displacement at place x and time t of a wave that moves to the right. */
export const wave = ({ A, f, v, x, t }) => A * Math.cos(2 * Math.PI * f * (t - x / v));
/** Pressure above normal in a sound wave whose particles move by `wave`, scaled so its largest value is A. */
export const pressure = ({ A, f, v, x, t }) => -A * Math.sin(2 * Math.PI * f * (t - x / v));

export default function WaveLab({ preset }) {
  const [kind, setKind] = useState(preset === 'sound' ? 'sound' : 'string');
  const [A, setA] = useState(0.8);
  const [f, setF] = useState(1);
  const [v, setV] = useState(2);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: 8 });
  const sound = kind === 'sound';
  const g = sound ? pressure : wave;
  const lambda = v / f;
  const at = (x, time = t) => g({ A, f, v, x, t: time });
  // the first crest on the picture, and the next one if it fits
  const crest = lambda * ((((f * t - (sound ? 0.75 : 0)) % 1) + 1) % 1);
  const yName = sound ? 'pressure' : 'y (cm)';
  const shift = 0.055; // m, small enough that particles never pass each other
  return (
    <SimCard title="Watch one point on a wave">
      <Picker label="Kind of wave" list={KINDS} id={kind} onPick={setKind} />
      {sound && (
        <svg viewBox="0 0 320 58" className="mx-auto block w-full max-w-md" role="img" aria-label="Air particles crowd together in compressions and spread out in rarefactions">
          {COLS.flatMap((x0, i) => [0, 1, 2, 3].map((row) => {
            const x = x0 + (row % 2) * 0.025;
            const mark = i === 20 && row === 1;
            return <circle key={`${i}-${row}`} cx={snap.X(x + shift * wave({ A, f, v, x, t }))} cy={9 + row * 13} r={mark ? 5 : 2} className={mark ? 'fill-warning-400' : 'fill-content-secondary'} />;
          }))}
        </svg>
      )}
      <Plot p={snap} xName="x (m)" yName={yName} label={`The wave at ${num(t, 2)} seconds. Wavelength ${num(lambda, 2)} meters.`}>
        <path d={curve(snap, (x) => at(x), [0, 4])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        {crest + lambda <= 4 && <path d={`M${snap.X(crest)},${snap.Y(1.2)}H${snap.X(crest + lambda)}M${snap.X(crest)},${snap.Y(1.2) - 5}v10M${snap.X(crest + lambda)},${snap.Y(1.2) - 5}v10`} fill="none" strokeWidth="2" className="stroke-info-400" />}
        <circle cx={snap.X(SPOT)} cy={snap.Y(at(SPOT))} r="6" className="fill-warning-400" />
      </Plot>
      <p className="mb-1 mt-3 text-center text-caption text-content-secondary">The marked point, x = 1 m, as time passes</p>
      <Plot p={past} xName="t (s)" yName={yName} label={`The marked point against time. Period ${num(1 / f, 2)} seconds.`}>
        <path d={curve(past, (s) => at(SPOT, s), [0, END])} fill="none" strokeWidth="1.5" strokeDasharray="3 5" className="stroke-content-muted" />
        <path d={curve(past, (s) => at(SPOT, s), [0, Math.max(t, 0.001)])} fill="none" strokeWidth="2.75" className="stroke-warning-400" />
        <circle cx={past.X(t)} cy={past.Y(at(SPOT))} r="6" className="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'the wave now'], ...(crest + lambda <= 4 ? [['bg-info-400', 'one wavelength']] : []), ['bg-warning-400', 'marked point']]} />
      <Slider label="Time" value={t} text={`${num(t, 2)} s`} play={play} min={0} max={END} step={0.01} onChange={setT} />
      <div className="grid gap-x-6 wide:grid-cols-3">
        <Slider label="Amplitude" value={A} text={sound ? num(A, 1) : `${num(A, 1)} cm`} min={0.2} max={1} step={0.2} onChange={setA} />
        <Slider label="Frequency" value={f} text={`${num(f, 2)} Hz`} min={0.5} max={2} step={0.25} onChange={setF} />
        <Slider label="Wave speed" value={v} text={`${num(v, 1)} m/s`} min={1} max={4} step={0.5} onChange={setV} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Wavelength, v/f', `${num(lambda, 2)} m`], ['Period, 1/f', `${num(1 / f, 2)} s`],
        ['The pattern has moved', `${num(v * t, 2)} m`], ['The marked particle stays near', '1 m'],
      ]}>
        <p>{sound
          ? 'Each particle moves back and forth along the direction of the wave. Pressure is highest where the particles crowd together (a compression) and lowest where they spread out (a rarefaction).'
          : 'Each piece of rope only moves up and down. The pattern and its energy move to the right. Change the frequency: the wavelength changes, but the wave speed doesn’t.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">{sound ? 'Slowed down a lot: real sound in air moves at about 340 m/s.' : 'The source sets the frequency. The rope sets the wave speed.'}</p>
    </SimCard>
  );
}
