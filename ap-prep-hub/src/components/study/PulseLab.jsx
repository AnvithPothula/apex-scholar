import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

/** Two pulses pass through each other, or one pulse meets the end of its string (AP Physics 2 14.3 and 14.6). Original to Apex. */
const VIEWS = [{ id: 'overlap', label: 'Two pulses meet' }, { id: 'boundary', label: 'One pulse meets a boundary' }];
const WIDE = 2; // m, width of a pulse
const START = 4; // m from the middle
const END = 8; // s
const p = makePlot([-5, 5], [-3.4, 3.4], 320, 190);
const q = makePlot([-5, 5], [-1.6, 1.8], 320, 170);

const bump = (s) => (Math.abs(s) < WIDE / 2 ? Math.cos((Math.PI * s) / WIDE) ** 2 : 0);
/** Two pulses of heights a (moving right) and b (moving left) at 1 m/s, and their sum. */
export function overlap({ a, b, x, t }) {
  const one = a * bump(x + START - t);
  const two = b * bump(x - START + t);
  return { one, two, sum: one + two };
}
/** What lies past the boundary. `v` is the pulse speed there (1 m/s before it); 0 means the string ends. */
export const ENDS = [
  { id: 'fixed', label: 'Fixed end', v: 0, r: -1 }, { id: 'loose', label: 'Loose end', v: 0, r: 1 },
  { id: 'heavy', label: 'Heavier string', v: 0.5, r: -1 / 3 }, { id: 'light', label: 'Lighter string', v: 2, r: 1 / 3 },
];
/** Displacement at x of a pulse of height 1 that meets a boundary at x = 0 after 4 s. */
export function boundary({ v, r, x, t }) {
  if (x <= 0) return bump(x + START - t) + r * bump(-x + START - t);
  return v ? (1 + r) * bump(t - START - x / v) : 0;
}

export default function PulseLab({ preset }) {
  const [view, setView] = useState(preset === 'boundary' ? 'boundary' : 'overlap');
  const [a, setA] = useState(1.5);
  const [b, setB] = useState(-1);
  const [end, setEnd] = useState('fixed');
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: 7 });
  const edit = (set) => (n) => { play.stop(); setT(0); set(n); };
  const two = view === 'overlap';
  const e = ENDS.find((x) => x.id === end);
  const mid = overlap({ a, b, x: 0, t }).sum;
  const kind = a * b > 0 ? 'constructive' : a * b < 0 ? 'destructive' : '';
  const hit = Math.abs(t - START) < WIDE / 2;
  return (
    <SimCard title="Pulses on a string">
      <Picker label="View" list={VIEWS} id={view} onPick={edit(setView)} />
      {!two && <Picker label="Boundary" list={ENDS} id={end} onPick={edit(setEnd)} />}
      {two ? (
        <Plot p={p} xName="x (m)" yName="y (cm)" label={`Two pulses at ${num(t, 1)} seconds. In the middle the string is at ${num(mid, 1)} centimeters.`}>
          <path d={curve(p, (x) => overlap({ a, b, x, t }).one)} fill="none" strokeWidth="2" strokeDasharray="6 4" className="stroke-info-400" />
          <path d={curve(p, (x) => overlap({ a, b, x, t }).two)} fill="none" strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />
          <path d={curve(p, (x) => overlap({ a, b, x, t }).sum)} fill="none" strokeWidth="3" className="stroke-primary-400" />
        </Plot>
      ) : (
        <Plot p={q} xName="x (m)" yName="" label={`${e.label}. The pulse at ${num(t, 1)} seconds.`}>
          {!e.v && <line x1={q.X(0)} x2={q.X(0)} y1={q.Y(1.5)} y2={q.Y(-1.4)} strokeWidth={end === 'fixed' ? 7 : 2} className="stroke-content-muted" />}
          <path d={curve(q, (x) => boundary({ ...e, x, t }), [-5, 0])} fill="none" strokeWidth="3" className="stroke-primary-400" />
          {e.v > 0 && <path d={curve(q, (x) => boundary({ ...e, x: x + 1e-9, t }), [0, 5])} fill="none" strokeWidth={end === 'heavy' ? 6 : 1.75} className="stroke-info-400" />}
          {end === 'loose' && <circle cx={q.X(0)} cy={q.Y(boundary({ ...e, x: 0, t }))} r="6" fill="none" strokeWidth="2.5" className="stroke-content-primary" />}
        </Plot>
      )}
      <Legend items={two ? [['bg-info-400', 'moving right'], ['bg-warning-400', 'moving left'], ['bg-primary-400', 'the string: their sum']]
        : e.v ? [['bg-primary-400', 'first string'], ['bg-info-400', e.label.toLowerCase()]] : [['bg-primary-400', 'the string']]} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={END} step={0.05} onChange={setT} />
      {two && (
        <div className="grid gap-x-6 wide:grid-cols-2">
          <Slider label="Pulse moving right" value={a} text={`${num(a, 1)} cm`} min={-1.5} max={1.5} step={0.5} onChange={edit(setA)} />
          <Slider label="Pulse moving left" value={b} text={`${num(b, 1)} cm`} min={-1.5} max={1.5} step={0.5} onChange={edit(setB)} />
        </div>
      )}
      <Readout playing={play.playing} rows={two ? [['Middle of the string now', `${num(mid, 2)} cm`], ['Middle when they fully overlap', t < START ? '?' : `${num(a + b, 1)} cm`]]
        : [['Reflected pulse', t < START ? '?' : e.r < 0 ? 'inverted' : 'upright'], ['Speed past the boundary', e.v ? `${e.v} times as fast` : 'no string there']]}>
        <p>{two
          ? !kind ? 'One pulse has no height, so nothing interferes. Give both of them a height.'
            : t < START - WIDE / 2 ? 'What will the string look like when they meet? Add the two heights first, then press play.'
              : hit ? `They overlap, and their displacements add. This is ${kind} interference.` : 'They passed through each other and kept their shapes. They didn’t bounce.'
          : t < START ? 'Predict what comes back from the boundary, and whether it will be upright or inverted.'
            : e.v ? `Part of the pulse goes on and part comes back. The pulse is ${e.v < 1 ? 'slower' : 'faster'} in the ${e.label.toLowerCase()}, so the reflection is ${e.v < 1 ? 'inverted' : 'upright'}.`
              : end === 'fixed' ? 'The wall can’t move. It pulls back on the string, and the reflection is inverted.' : 'The ring slides freely, so nothing pulls it back. The reflection is upright.'}</p>
      </Readout>
    </SimCard>
  );
}
