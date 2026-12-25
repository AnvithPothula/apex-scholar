import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

// Method of initial rates, AP Chemistry 5.2. Four invented reactions A + B → products with hidden orders.
const START = 0.1;
export const REACTIONS = [
  { id: '1', label: 'Reaction 1', a: 1, b: 1, base: 2 },
  { id: '2', label: 'Reaction 2', a: 2, b: 0, base: 3 },
  { id: '3', label: 'Reaction 3', a: 2, b: 1, base: 4 },
  { id: '4', label: 'Reaction 4', a: 0, b: 1, base: 5 },
];
const UNITS = ['', 's⁻¹', 'M⁻¹ s⁻¹', 'M⁻² s⁻¹'];
const POWER = ['', '', '²'];
const ORDERS = [0, 1, 2];
const conc = (tenths) => tenths / 10;

/** Initial rate in 10⁻³ M/s; `base` is the rate with both reactants at 0.10 M. Exported for tests. */
export const initialRate = ({ base, a, b }, A, B) => base * (A / START) ** a * (B / START) ** b;
/** Rate constant k in M and s. Exported for tests. */
export const rateConstant = ({ base, a, b }) => (base * 1e-3) / START ** (a + b);

const law = (a, b) => `rate = k${a ? `[A]${POWER[a]}` : ''}${b ? `[B]${POWER[b]}` : ''}`;

export default function InitialRatesLab() {
  const [id, setId] = useState('1');
  const [ta, setTa] = useState(1);
  const [tb, setTb] = useState(1);
  const [guess, setGuess] = useState({});
  const r = REACTIONS.find((q) => q.id === id);
  const now = initialRate(r, conc(ta), conc(tb));
  const pick = (next) => { setId(next); setGuess({}); setTa(1); setTb(1); };
  const done = guess.a !== undefined && guess.b !== undefined;
  const right = done && guess.a === r.a && guess.b === r.b;
  const said = done && initialRate({ ...r, ...guess }, conc(ta), conc(tb));
  const fits = done && Math.abs(said - now) < 1e-9;
  const bars = [['Trial 1', START, START, r.base], ['Trial 2', conc(ta), conc(tb), now]];
  const max = Math.max(r.base, now);
  return (
    <SimCard title="find the rate law">
      <Picker label="Reaction" list={REACTIONS} id={id} onPick={pick} />
      <div className="space-y-2 rounded bg-base-800 p-3 text-body-sm">
        {bars.map(([name, A, B, rate]) => (
          <div key={name}>
            <div className="flex justify-between gap-2">
              <span className="text-content-secondary">{name}: [A] = {A.toFixed(2)}, [B] = {B.toFixed(2)}</span>
              <span className="font-semibold text-content-primary whitespace-nowrap">{num(rate)} × 10⁻³ M/s</span>
            </div>
            <div className="mt-1 h-2 rounded bg-base-750"><div className="h-2 rounded bg-primary-500" style={{ width: `${(100 * rate) / max}%` }} /></div>
          </div>
        ))}
      </div>
      <Slider label="[A] in trial 2" value={ta} text={`${conc(ta).toFixed(2)} M`} min={1} max={3} step={1} onChange={setTa} />
      <Slider label="[B] in trial 2" value={tb} text={`${conc(tb).toFixed(2)} M`} min={1} max={3} step={1} onChange={setTb} />
      {['a', 'b'].map((q) => (
        <div key={q} className="mt-3">
          <p className="mb-2 text-body-sm text-content-secondary">Order in {q.toUpperCase()}</p>
          <Picker label={`Order in ${q.toUpperCase()}`} list={ORDERS.map((n) => ({ id: n, label: String(n) }))} id={guess[q]} onPick={(n) => setGuess((g) => ({ ...g, [q]: n }))} />
        </div>
      ))}
      <Readout rows={[
        ['[A] is multiplied by', num(ta)],
        ['[B] is multiplied by', num(tb)],
        ['The rate is multiplied by', num(now / r.base)],
        ...(right ? [['Rate law', law(r.a, r.b)], ['k', `${num(rateConstant(r), 3)} ${UNITS[r.a + r.b]}`]] : []),
      ]}>
        <p>{right
          ? `Correct. The overall order is ${r.a + r.b}.`
          : !done
            ? ta > 1 && tb > 1
              ? 'Both concentrations changed, so you can’t tell which one changed the rate. Change one at a time.'
              : 'Change one concentration, see what the rate does, and then pick an order for A and for B.'
            : fits
              ? `Your law, ${law(guess.a, guess.b)}, fits this trial, but it doesn’t fit every trial. Change a concentration to test it.`
              : `Not yet. Your law, ${law(guess.a, guess.b)}, predicts ${num(said)} × 10⁻³ M/s here.`}</p>
      </Readout>
    </SimCard>
  );
}
