import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, usePlay } from './plot';

// How a cultural trait spreads across an imaginary region, AP Human Geography 3.4. Original to Apex.

const COLS = 9;
const ROWS = 5;
const LARGE = ['1,2', '7,1', '5,4'];
const MEDIUM = ['3,0', '4,2', '2,4', '8,3', '6,2', '0,0'];
const HEARTH = [1, 2];
const NEW_HOME = [7, 3];
const BORDER = 4.5; // columns past this belong to another culture

/** Every town with its size: 3 large, 2 medium, 1 small. */
export const TOWNS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const [x, y] = [i % COLS, Math.floor(i / COLS)];
  const key = `${x},${y}`;
  return { key, x, y, size: LARGE.includes(key) ? 3 : MEDIUM.includes(key) ? 2 : 1 };
});

const TYPES = {
  contagious: { label: 'Contagious', max: 9, next: 'the closest places', note: 'It spreads person to person, so nearby towns get it first. City size makes no difference.' },
  hierarchical: { label: 'Hierarchical', max: 3, next: 'the next largest places', note: 'It jumps from large city to large city, then down to smaller ones. Small towns next to the hearth have to wait.' },
  stimulus: { label: 'Stimulus', max: 9, next: 'the closest places', note: 'The idea crosses the cultural border, but people there change it to fit their own culture.' },
  relocation: { label: 'Relocation', max: 4, next: 'wherever people move', note: 'People move and take the trait with them. The places in between never adopt it.' },
};

/** 'same', 'changed' or null for a town after `step` steps. Exported for tests. */
export function adopted(type, town, step) {
  const far = Math.abs(town.x - HEARTH[0]) + Math.abs(town.y - HEARTH[1]);
  if (far === 0) return 'same';
  if (type === 'hierarchical') return step >= 4 - town.size ? 'same' : null;
  if (type === 'relocation') return step >= TYPES.relocation.max && town.x === NEW_HOME[0] && town.y === NEW_HOME[1] ? 'same' : null;
  if (far > step) return null;
  return type === 'stimulus' && town.x > BORDER ? 'changed' : 'same';
}

const X = (x) => 24 + x * 34;
const Y = (y) => 20 + y * 36;
const RADIUS = { 1: 5, 2: 8, 3: 12 };

export default function DiffusionLab() {
  const [type, setType] = useState('contagious');
  const [t, setT] = useState(0);
  const { max, next, note } = TYPES[type];
  const play = usePlay(t, setT, { min: 0, max, seconds: 5 });
  const step = Math.floor(t + 0.001);
  const state = TOWNS.map((town) => adopted(type, town, step));
  const count = state.filter(Boolean).length;
  const moved = t / max;
  return (
    <SimCard title="how culture spreads">
      <Picker label="Type of diffusion" list={Object.entries(TYPES).map(([id, x]) => ({ id, label: x.label }))} id={type} onPick={(k) => { play.stop(); setType(k); setT(0); }} />
      <svg viewBox="0 0 320 184" className="w-full max-w-lg mx-auto block" role="img" aria-label={`${count} of ${TOWNS.length} places have the trait after ${step} steps`}>
        {type === 'stimulus' && <line x1={X(BORDER)} x2={X(BORDER)} y1="4" y2="180" strokeDasharray="5 4" strokeWidth="1.5" className="stroke-content-muted" />}
        {TOWNS.map((town, i) => (
          <circle key={town.key} cx={X(town.x)} cy={Y(town.y)} r={RADIUS[town.size]} strokeWidth="1.5" className={`transition-colors duration-300 ${state[i] === 'same' ? 'fill-primary-400 stroke-primary-400' : state[i] === 'changed' ? 'fill-warning-400 stroke-warning-400' : 'fill-base-750 stroke-content-disabled'}`} />
        ))}
        <circle cx={X(HEARTH[0])} cy={Y(HEARTH[1])} r="16" fill="none" strokeWidth="2" className="stroke-content-primary" />
        {type === 'relocation' && t > 0 && t < max && [[-5, 0], [4, -5], [4, 5]].map(([dx, dy]) => (
          <circle key={dy} cx={X(HEARTH[0] + (NEW_HOME[0] - HEARTH[0]) * moved) + dx} cy={Y(HEARTH[1] + (NEW_HOME[1] - HEARTH[1]) * moved) + dy} r="4" strokeWidth="1" className="fill-primary-400 stroke-base-950" />
        ))}
      </svg>
      <Legend items={[['bg-primary-400', 'has the trait'], ...(type === 'stimulus' ? [['bg-warning-400', 'has a changed version']] : []), ['bg-content-disabled', 'not yet']]} />
      <p className="text-caption text-content-muted text-center mt-1">The white ring is the hearth. Bigger circles are bigger cities.</p>
      <Slider label="Time" value={t} text={`step ${step} of ${max}`} play={play} min={0} max={max} step={1} onChange={setT} />
      <Readout playing={play.playing} rows={[['Places with the trait', `${count} of ${TOWNS.length}`], ['Who gets it next', step >= max ? 'finished' : next]]}>
        <p>{note}</p>
      </Readout>
    </SimCard>
  );
}
