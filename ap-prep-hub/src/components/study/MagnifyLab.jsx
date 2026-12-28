import React, { useState } from 'react';
import { Readout, SimCard, btn, num } from './plot';

// Why some chemicals build up in a food chain and others don't. AP Environmental Science 8.7–8.8.
// The idea of 10 times more at each level is from Dan McCreary's Biomagnification Through a Food Web; the two
// properties to switch and the equal pieces of tissue are new. Rounded amounts for an invented chemical.
export const LEVELS = [
  { id: 'plankton', name: 'Plankton', eats: 'takes it in from the water' },
  { id: 'small', name: 'Small fish', eats: 'eats many plankton' },
  { id: 'big', name: 'Large fish', eats: 'eats many small fish' },
  { id: 'osprey', name: 'Osprey', eats: 'eats many large fish' },
];
/** How many times more there is at each step up. It builds up only if it lasts AND stays in fat. */
export const factor = ({ lasts, fat }) => (lasts && fat ? 10 : lasts || fat ? 0.5 : 0.2);
export const START = 0.01; // ppm in plankton
export const ppm = (level, chemical) => START * factor(chemical) ** level;
export const HARM = 5; // ppm in a bird: eggshells become thin

// Dots spread evenly over a 64 × 64 piece of tissue, as one path. Less than one dot is drawn as a smaller dot.
const dots = (n) => Array.from({ length: Math.ceil(n - 1e-9) }, (_, i) => `M${(2 + ((i * 0.61803 + 0.2) % 1) * 60).toFixed(1)},${(2 + ((i + 0.5) / Math.max(n, 1)) * 60).toFixed(1)}h0`).join('');

export default function MagnifyLab() {
  const [lasts, setLasts] = useState(true);
  const [fat, setFat] = useState(true);
  const chemical = { lasts, fat };
  const top = ppm(3, chemical);
  return (
    <SimCard title="Up the food chain">
      <p className="mb-2 text-body-sm text-content-secondary">The chemical</p>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={lasts} onClick={() => setLasts(!lasts)} className={btn(lasts)}>{lasts ? '✓ ' : ''}Lasts for years</button>
        <button type="button" aria-pressed={fat} onClick={() => setFat(!fat)} className={btn(fat)}>{fat ? '✓ ' : ''}Dissolves in fat</button>
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">The same amount of tissue from each animal. Each dot is some of the chemical.</p>
      <ul className="grid grid-cols-2 gap-3 wide:grid-cols-4">
        {LEVELS.map((l, i) => {
          const amount = ppm(i, chemical);
          return (
            <li key={l.id} className="rounded-md bg-base-800 p-2 text-center">
              <svg viewBox="0 0 64 64" className="mx-auto block w-full max-w-[8rem]" role="img" aria-label={`${l.name}: ${num(amount, 5)} ppm`}>
                <rect width="64" height="64" rx="6" className="fill-base-900 stroke-border-strong" />
                <path d={dots(amount / START)} strokeWidth={1.7 * Math.sqrt(Math.min(1, amount / START))} strokeLinecap="round" className={i === 3 && amount >= HARM ? 'stroke-error-500' : 'stroke-warning-500'} />
              </svg>
              <p className="mt-1 text-body-sm font-semibold text-content-primary">{l.name}</p>
              <p className="text-body-sm tabular-nums text-content-secondary">{num(amount, 5)} ppm</p>
              <p className="text-caption text-content-muted">{l.eats}</p>
            </li>
          );
        })}
      </ul>
      <Readout rows={[['Each step up', factor(chemical) === 10 ? '10 times more' : 'less'], ['Osprey compared with plankton', factor(chemical) === 10 ? '1,000 times more' : 'less'], ['Osprey eggs', top >= HARM ? 'Thin shells that break' : 'Normal shells']]}>
        <p>{lasts && fat ? 'It stays in fat for life, and each animal eats many from the level below. So the top of the chain gets the most. DDT and PCBs work like this.'
          : lasts ? 'It lasts, but it dissolves in water, so animals get rid of most of it in their urine.'
            : fat ? 'It dissolves in fat, but it breaks down before it can build up.' : 'It breaks down, and animals get rid of what is left.'}</p>
      </Readout>
    </SimCard>
  );
}
