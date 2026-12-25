import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// A reversible reaction A ⇌ B reaching a dynamic equilibrium, AP Chemistry 7.1, 7.2, 7.5 and 7.8. Original to Apex.
// With 40 particles, every K below gives whole numbers at equilibrium.
export const N = 40;
const KS = [{ id: 0.25, label: 'K = 0.25' }, { id: 1, label: 'K = 1' }, { id: 3, label: 'K = 3' }, { id: 9, label: 'K = 9' }];
const VIEWS = [{ id: 'amount', label: 'Particles' }, { id: 'rate', label: 'Rates' }];
const SUM = 0.35; // kf + kr per second, so every K settles equally fast
const END = 20;

/** State at time t from b0 particles of B: exact amounts, rates, and how many times each direction has happened. */
export function mixture(K, b0, t) {
  const kr = SUM / (1 + K);
  const kf = SUM - kr;
  const eq = (N * K) / (1 + K);
  const fade = Math.exp(-SUM * t);
  const b = eq + (b0 - eq) * fade;
  const B = Math.round(b);
  const back = Math.floor(kr * (eq * t + ((b0 - eq) * (1 - fade)) / SUM)); // B → A so far
  return { a: N - b, b, A: N - B, B, eq, forward: kf * (N - b), reverse: kr * b, back, ahead: back + B - b0 };
}

/** Is particle i a B? The B's are a window over a shuffled ring that moves one place per reverse reaction, so particles keep
 *  trading places while the count stays right. */
export const isB = (i, { back, B }) => ((i * 27 + 40000 - back) % N) < B;

export default function EquilibriumLab() {
  const [K, setK] = useState(3);
  const [b0, setB0] = useState(0);
  const [t, setT] = useState(0);
  const [view, setView] = useState('amount');
  const play = usePlay(t, setT, { min: 0, max: END, seconds: END });
  const m = mixture(K, b0, t);
  const reset = (f) => (v) => { play.stop(); setT(0); f(v); };
  const amount = view === 'amount';
  const top = amount ? 44 : 14.6;
  const p = makePlot([-2.6, 25.5], [-top * 0.1, top], 320, 190);
  const f = (g) => (x) => g(mixture(K, b0, x));
  const same = Math.abs(m.forward - m.reverse) < 0.06;
  return (
    <SimCard title="Watch a reaction reach equilibrium">
      <p className="mb-3 text-center text-body font-semibold text-content-primary">A ⇌ B</p>
      <Picker label="Equilibrium constant" list={KS} id={K} onPick={reset(setK)} />
      <svg viewBox="0 0 320 118" className="mx-auto mt-3 block w-full max-w-lg rounded border border-border-strong bg-base-900" role="img" aria-label={`${m.A} particles of A and ${m.B} particles of B`}>
        {Array.from({ length: N }, (_, i) => {
          const b = isB(i, m);
          const [x, y] = [20 + (i % 10) * 31, 17 + Math.floor(i / 10) * 28];
          return b
            ? <rect key={i} x={x - 8} y={y - 8} width="16" height="16" rx="2" className="fill-warning-400" />
            : <circle key={i} cx={x} cy={y} r="8.5" className="fill-info-400" />;
        })}
      </svg>
      <Legend items={[['bg-info-400 rounded-full', `A, circles: ${m.A}`], ['bg-warning-400', `B, squares: ${m.B}`]]} />
      <div className="mt-3"><Picker label="Graph" list={VIEWS} id={view} onPick={setView} /></div>
      <Plot p={p} xName="time (s)" yName={amount ? 'particles' : 'reactions per second'} yFmt={(v) => (v < 0 ? '' : v)} xFmt={(v) => (v < 0 || v > END ? '' : v)} label={amount ? 'Particles of A and B against time' : 'Forward and reverse rates against time'}>
        <path d={curve(p, f((s) => (amount ? s.a : s.forward)), [0, END])} fill="none" strokeWidth="2.5" className="stroke-info-400" />
        <path d={curve(p, f((s) => (amount ? s.b : s.reverse)), [0, END])} fill="none" strokeWidth="2.5" strokeDasharray="7 4" className="stroke-warning-400" />
        <line x1={p.X(t)} x2={p.X(t)} y1={p.Y(0)} y2={p.Y(top)} strokeWidth="1.5" className="stroke-content-muted" />
        <circle cx={p.X(t)} cy={p.Y(amount ? m.a : m.forward)} r="4.5" className="fill-info-400" />
        <circle cx={p.X(t)} cy={p.Y(amount ? m.b : m.reverse)} r="4.5" className="fill-warning-400" />
      </Plot>
      <Legend items={amount ? [['bg-info-400', 'A'], ['bg-warning-400', 'B (dashed)']] : [['bg-info-400', 'forward, A → B'], ['bg-warning-400', 'reverse, B → A (dashed)']]} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} min={0} max={END} step={0.1} play={play} onChange={setT} />
      <Slider label="B at the start" value={b0} text={`${b0} of ${N}`} min={0} max={N} step={5} onChange={reset(setB0)} />
      <Readout playing={play.playing} rows={[
        ['Q = [B]/[A] now', m.A ? num(m.B / m.A, 2) : 'no A yet'],
        ['Forward reactions so far', String(m.ahead)],
        ['Reverse reactions so far', String(m.back)],
      ]}>
        <p>{same
          ? 'The two rates are equal, so the numbers stay the same. Particles still change in both directions: the equilibrium is dynamic.'
          : m.forward > m.reverse
            ? 'The forward reaction is faster, so there is a net change from A to B.'
            : 'The reverse reaction is faster, so there is a net change from B to A.'}</p>
      </Readout>
    </SimCard>
  );
}
