import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, btn, curve, makePlot, num, usePlay } from './plot';

// Le Châtelier's principle as Q against K, AP Chemistry 7.9 and 7.10. Rebuilt from Dan McCreary's "Le Chatelier Explorer"
// MicroSim (CC BY-NC-SA 4.0): a prediction comes first, the concentrations are exact, and two reactions with a color are new.

const mult = (o) => (c) => c.map((x, i) => x * (o[i] ?? 1));
const plus = (i, d) => (c) => c.map((x, j) => (j === i ? x + d : x));
const all = (k) => (c) => c.map((x) => x * k);
const STAY = (c) => c;
// species: [name, coefficient (reactants negative), class for the stroke, class for the legend, dash]
const LOOK = [['stroke-info-400', 'bg-info-400', ''], ['stroke-success-400', 'bg-success-400', '7 4'], ['stroke-warning-400', 'bg-warning-400', '2 3']];
export const REACTIONS = {
  ammonia: {
    label: 'Ammonia', eq: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) + heat', species: [['N₂', -1], ['H₂', -3], ['NH₃', 2]], start: [0.5, 1, 0.5], unit: 'M', scale: 1, top: 2.3,
    stresses: [
      ['Add N₂', plus(0, 0.5), 1, 'More reactant makes the bottom of Q bigger, so Q drops below K.'],
      ['Remove NH₃', mult([1, 1, 0.3]), 1, 'Less product makes the top of Q smaller, so Q drops below K.'],
      ['Halve the volume', all(2), 1, 'Every concentration doubles. There are 4 moles of gas on the left and 2 on the right, so the bottom of Q grows more.'],
      ['Heat it', STAY, 0.4, 'The forward reaction releases heat, so a higher temperature makes K smaller. Q hasn’t changed, and now it is above K.'],
      ['Add a catalyst', STAY, 1, 'A catalyst speeds up both directions equally. Q and K stay the same.'],
      ['Add argon, same volume', STAY, 1, 'Argon isn’t in the reaction, and the volume is the same. No concentration changes, so Q stays equal to K.'],
    ],
  },
  dioxide: {
    label: 'Brown gas', eq: 'heat + N₂O₄(g) ⇌ 2 NO₂(g)', species: [['N₂O₄', -1], ['NO₂', 2]], start: [0.09, 0.18], unit: 'M', scale: 1, top: 0.4, color: [1, 'fill-warning-500', 'NO₂ is brown and N₂O₄ is colorless'],
    stresses: [
      ['Heat it', STAY, 3, 'The forward reaction absorbs heat, so a higher temperature makes K bigger. Q is now below K.'],
      ['Cool it', STAY, 1 / 3, 'A lower temperature makes the K of an endothermic reaction smaller. Q is now above K.'],
      ['Double the volume', all(0.5), 1, 'Every concentration is cut in half. NO₂ is squared in Q, so the top shrinks more than the bottom.'],
      ['Add NO₂', plus(1, 0.12), 1, 'More product makes the top of Q bigger, so Q rises above K.'],
    ],
  },
  thiocyanate: {
    label: 'Red solution', eq: 'Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq) + heat', species: [['Fe³⁺', -1], ['SCN⁻', -1], ['FeSCN²⁺', 1]], start: [2, 1, 0.4], unit: 'mM', scale: 1000, top: 4.4, color: [2, 'fill-error-500', 'FeSCN²⁺ is red and the other ions are pale'],
    stresses: [
      ['Add Fe³⁺', plus(0, 2), 1, 'More reactant makes the bottom of Q bigger, so Q drops below K.'],
      ['Take out Fe³⁺', mult([0.25, 1, 1]), 1, 'Less reactant makes the bottom of Q smaller, so Q rises above K.'],
      ['Double the volume with water', all(0.5), 1, 'Every concentration is cut in half. There are 2 ions on the left and 1 on the right, so the bottom of Q shrinks more.'],
      ['Heat it', STAY, 0.4, 'The forward reaction releases heat, so a higher temperature makes K smaller. Q is now above K.'],
    ],
  },
};
const WAYS = [{ id: 1, label: 'To the right' }, { id: -1, label: 'To the left' }, { id: 0, label: 'No shift' }];
const CHANGE = 3; // the graph shows the old equilibrium from 0 to 3
const START = 2.2; // where the clock starts after a prediction
const END = 15;

const fig = (v) => num(v, v < 100 ? 2 : 0);

/** Q from concentrations in the units of the graph. Exported for tests. */
export const quotient = ({ species, scale }, c) => species.reduce((q, [, n], i) => q * (c[i] / scale) ** n, 1);

/** What one stress does: concentrations right after it, Q and K then, the direction, and the new equilibrium. */
export function shift(r, [, change, dK]) {
  const after = change(r.start);
  const K0 = quotient(r, r.start);
  const K = K0 * dK;
  const Q = quotient(r, after);
  // The extent x where Q(x) = K. Q only grows with x, so halve the interval.
  const move = (x) => after.map((c, i) => c + r.species[i][1] * x);
  let lo = Math.max(...r.species.map(([, n], i) => (n > 0 ? -after[i] / n : -Infinity)));
  let hi = Math.min(...r.species.map(([, n], i) => (n < 0 ? after[i] / -n : Infinity)));
  for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (quotient(r, move(mid)) < K) lo = mid; else hi = mid; }
  const way = Math.abs(Q / K - 1) < 1e-9 ? 0 : Q < K ? 1 : -1;
  return { K0, K, Q, way, after, end: way ? move((lo + hi) / 2) : after };
}

export default function LeChatelierLab({ preset }) {
  const [id, setId] = useState(REACTIONS[preset] ? preset : 'ammonia');
  const [n, setN] = useState(0);
  const [guess, setGuess] = useState(null);
  const [t, setT] = useState(START);
  const play = usePlay(t, setT, { min: START, max: END, seconds: 7 });
  const r = REACTIONS[id];
  const s = shift(r, r.stresses[n]);
  const at = (x) => (x < CHANGE ? r.start : s.after.map((c, i) => s.end[i] + (c - s.end[i]) * Math.exp((CHANGE - x) / 1.5)));
  const now = at(t);
  const p = makePlot([-1.9, END + 0.6], [-r.top * 0.12, r.top], 320, 220);
  const fresh = () => { play.stop(); setGuess(null); setT(START); };
  const pick = (w) => { setGuess(w); setT(START); if (!play.playing) play.toggle(); };
  const Qn = quotient(r, now);
  const done = guess !== null;
  const [seen, tone, why] = r.color || [];

  return (
    <SimCard title="Stress an equilibrium">
      <Picker label="Reaction" list={Object.entries(REACTIONS).map(([k, x]) => ({ id: k, label: x.label }))} id={id} onPick={(k) => { fresh(); setId(k); setN(0); }} />
      <p className="mb-3 mt-1 text-center text-body font-semibold text-content-primary">{r.eq}</p>
      <p className="mb-1 text-body-sm text-content-secondary">1. Choose a change.</p>
      <Picker label="Change" list={r.stresses.map(([label], i) => ({ id: i, label }))} id={n} onPick={(i) => { fresh(); setN(i); }} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">2. Which way will the reaction shift?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Your prediction">
        {WAYS.map((w) => <button key={w.id} type="button" aria-pressed={guess === w.id} onClick={() => pick(w.id)} className={btn(guess === w.id)}>{w.label}</button>)}
      </div>
      <Plot p={p} xName="" yName={`concentration (${r.unit})`} xFmt={() => ''} yFmt={(v) => (v < 0 ? '' : num(v, 2))} label={`Concentrations before and after: ${r.stresses[n][0]}`}>
        <line x1={p.X(CHANGE)} x2={p.X(CHANGE)} y1={p.Y(0)} y2={p.Y(r.top)} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
        <text x={p.X(CHANGE)} y={p.Y(0) + 15} textAnchor="middle" fontSize="11" className="fill-content-secondary">change</text>
        {r.species.map(([name], i) => (
          <g key={name}>
            <path d={curve(p, (x) => at(x)[i], [0, CHANGE - 0.001], 2)} fill="none" strokeWidth="2.75" strokeDasharray={LOOK[i][2]} className={LOOK[i][0]} />
            {t >= CHANGE && <path d={`M${p.X(CHANGE)} ${p.Y(r.start[i])}V${p.Y(s.after[i])}${curve(p, (x) => at(x)[i], [CHANGE, t], 80).replace(/^M/, 'L')}`} fill="none" strokeWidth="2.75" strokeDasharray={LOOK[i][2]} className={LOOK[i][0]} />}
          </g>
        ))}
      </Plot>
      <Legend items={r.species.map(([name], i) => [LOOK[i][1], `${name}: ${num(now[i], r.top < 1 ? 3 : 2)}`])} />
      {r.color && (
        <svg viewBox="0 0 320 44" className="mx-auto mt-3 block w-full max-w-lg" role="img" aria-label={`${why}. The color is ${now[seen] > r.start[seen] * 1.02 ? 'darker than' : now[seen] < r.start[seen] * 0.98 ? 'lighter than' : 'the same as'} before.`}>
          {[['before', r.start[seen], 0], ['now', now[seen], 164]].map(([w, c, x]) => (
            <g key={w}>
              <rect x={x + 0.5} y="0.5" width="155" height="25" rx="4" className="fill-base-900 stroke-border-strong" />
              <rect x={x + 0.5} y="0.5" width="155" height="25" rx="4" className={tone} fillOpacity={Math.min(1, (0.4 * c) / r.start[seen])} />
              <text x={x + 78} y="40" textAnchor="middle" fontSize="12" className="fill-content-secondary">color {w}</text>
            </g>
          ))}
        </svg>
      )}
      <Readout playing={play.playing} rows={[
        ['K', fig(done && t >= CHANGE ? s.K : s.K0)],
        ['Q now', fig(Qn)],
        ['Your prediction', !done ? 'none yet' : t < END ? 'watch the graph' : guess === s.way ? 'right' : 'not this time'],
      ]}>
        <p>{!done
          ? 'The mixture is at equilibrium, so Q = K. Make a prediction to see what the change does.'
          : t < END
            ? 'At the dashed line, the change happens. Then Q moves back to K.'
            : <>{r.stresses[n][3]} {s.way === 0 ? 'There is no shift.' : `The reaction shifts to the ${s.way > 0 ? 'right' : 'left'} until Q = K again.`}{r.color ? ` ${why}.` : ''}</>}</p>
      </Readout>
    </SimCard>
  );
}
