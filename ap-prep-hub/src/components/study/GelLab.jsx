import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

/** PCR and gel electrophoresis: enough copies, the right direction, and which sample matches (AP Bio 6.8). Original to Apex. */
export const LADDER = [2000, 1000, 500, 250, 100];
export const SAMPLES = [['Scene', [1500, 600, 200]], ['A', [1500, 600, 350]], ['B', [1500, 600, 200]], ['C', [900, 600, 200]]];
const START = 10; // molecules in the sample
export const copies = (cycles) => START * 2 ** cycles;
/** 0 (invisible) to 1. About a billion copies of a short fragment are needed before a band can be seen. */
export const glow = (cycles) => Math.max(0, Math.min(1, (Math.log10(copies(cycles)) - 8.6) / 1));
/** Fraction of the gel a fragment has crossed after `min` minutes. Small fragments move faster; past 1 it has left the gel. */
export const travel = (bp, min, forward = true) => (forward ? 1 : -1) * (min / 60) * (1.42 - 0.37 * Math.log10(bp));
const commas = (n) => (n >= 1e9 ? `${num(n / 1e9, 1)} billion` : n >= 1e6 ? `${num(n / 1e6, 1)} million` : Math.round(n).toLocaleString('en-US'));

export default function GelLab() {
  const [cycles, setCycles] = useState(20);
  const [min, setMin] = useState(0);
  const [dir, setDir] = useState('right');
  const [guess, setGuess] = useState(null);
  const forward = dir === 'right';
  const light = glow(cycles);
  const [top, len] = [46, 180];
  const lanes = [['Ladder', LADDER], ...SAMPLES];
  const X = (i) => 72 + i * 54;
  const Y = (f) => top + f * len;
  const on = (bp) => { const f = travel(bp, min, forward); return f >= 0 && f <= 1; };
  const smallest = travel(100, min, true) > 1;
  const readable = light > 0.3 && forward && min >= 30 && min <= 75;
  const say = () => {
    if (light === 0) return 'There is too little DNA to see. PCR doubles the number of copies in every cycle, so run more cycles.';
    if (!forward && min > 0) return 'DNA is negatively charged. It ran out of the back of the gel, away from the negative electrode. Put the negative electrode at the wells.';
    if (min < 30) return 'The fragments are still close together. Run the gel longer.';
    if (smallest) return 'The smallest fragments have run off the end. Large ones keep separating.';
    return 'Small fragments slip through the gel faster, so they travel farther. Compare the bands with the scene.';
  };
  return (
    <SimCard title="Copy the DNA, then run a gel">
      <Slider label="PCR cycles" value={cycles} text={`${cycles}, ${commas(copies(cycles))} copies`} min={0} max={35} step={1} onChange={setCycles} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Which electrode is at the wells?</p>
      <Picker label="Electrode at the wells" list={[{ id: 'right', label: 'Negative (−)' }, { id: 'wrong', label: 'Positive (+)' }]} id={dir} onPick={setDir} />
      <svg viewBox="0 0 320 250" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Gel after ${min} minutes. ${readable ? 'Scene and B have bands at the same places.' : 'The bands can’t be compared yet.'}`}>
        <rect x="42" y="30" width="274" height="204" rx="4" className="fill-base-800 stroke-border-strong" />
        <text x="30" y="46" textAnchor="middle" fontSize="16" className={forward ? 'fill-info-400' : 'fill-error-400'}>{forward ? '−' : '+'}</text>
        <text x="30" y="232" textAnchor="middle" fontSize="16" className={forward ? 'fill-error-400' : 'fill-info-400'}>{forward ? '+' : '−'}</text>
        {lanes.map(([name, list], i) => (
          <g key={name}>
            <text x={X(i)} y="20" textAnchor="middle" fontSize="12" className="fill-content-primary">{name}</text>
            <rect x={X(i) - 18} y={top - 9} width="36" height="7" className="fill-base-950" />
            {list.filter(on).map((bp) => <rect key={bp} x={X(i) - 18} y={Y(travel(bp, min, forward)) - 2.5} width="36" height="5" rx="1.5" className="fill-primary-400" opacity={i ? light : 0.9} />)}
          </g>
        ))}
        {forward && min >= 30 && LADDER.filter(on).map((bp) => <text key={bp} x="38" y={Y(travel(bp, min)) + 4} textAnchor="end" fontSize="11" strokeWidth="3" paintOrder="stroke" className="fill-content-secondary stroke-base-850">{bp}</text>)}
      </svg>
      <Slider label="Minutes with the power on" value={min} text={`${min} min`} min={0} max={90} step={5} onChange={setMin} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Whose DNA matches the scene?</p>
      <Picker label="Match" list={['A', 'B', 'C'].map((id) => ({ id, label: `Person ${id}` }))} id={guess} onPick={setGuess} />
      <Readout rows={[['Ladder numbers', 'base pairs'], ['Bands you can see', readable ? 'clear' : 'not readable yet']]}>
        <p>{say()}</p>
        {guess && <p className="mt-1">{!readable ? 'You can’t tell from this gel yet.' : guess === 'B' ? <><span className="font-semibold text-success-400">Correct.</span> All three bands line up. That means B can’t be ruled out. Real tests compare many more regions.</> : <><span className="font-semibold text-error-400">No.</span> Person {guess} has a band that the scene doesn’t have.</>}</p>}
      </Readout>
    </SimCard>
  );
}
