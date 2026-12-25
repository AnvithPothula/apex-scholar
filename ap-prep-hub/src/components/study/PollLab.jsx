import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, useSmooth } from './plot';

// Sampling, margin of error and biased polls, AP Gov 4.5–4.6. Built from the
// "Polling — Margin of Error" MicroSim outline in Dan McCreary's "US Government"
// (CC BY-NC-SA 4.0), which has the 1/√n margin and the tie rule. The bias sizes
// are made up for teaching.

export const SIZES = [100, 250, 500, 1000, 1500, 2500, 5000];
export const SAMPLES = [
  { id: 'random', label: 'Random sample', bias: 0 },
  { id: 'optin', label: 'Website visitors who choose to answer', bias: 8 },
];
export const WORDINGS = [
  { id: 'neutral', label: 'Neutral question', bias: 0, text: 'Do you support or oppose Measure A?' },
  { id: 'loaded', label: 'Loaded question', bias: 6, text: 'Do you support Measure A, which would keep our children safe?' },
];

/** Margin of error in points, by the quick rule 1/√n. */
export const margin = (n) => 100 / Math.sqrt(n);

/** One poll. `z` is how unusual the luck of the draw was (standard normal). Exported for tests. */
export function poll({ truth, n, sample = 'random', wording = 'neutral' }, z = 0) {
  const center = truth + SAMPLES.find((s) => s.id === sample).bias + WORDINGS.find((w) => w.id === wording).bias;
  const p = center / 100;
  const yes = Math.round(center + z * 100 * Math.sqrt((p * (1 - p)) / n));
  const me = margin(n);
  const lead = 2 * yes - 100;
  // Ranges yes ± me and (100 − yes) ± me stop overlapping when the lead passes 2 × me.
  return { yes, no: 100 - yes, me, verdict: Math.abs(lead) <= 2 * me ? 'tie' : lead > 0 ? 'yes' : 'no', hit: Math.abs(yes - truth) <= me };
}

const POLLS = 12;
const draw = () => Array.from({ length: POLLS }, () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()));
const X = (v) => 12 + ((Math.min(95, Math.max(20, v)) - 20) / 75) * 296;

export default function PollLab({ preset = 'random' }) {
  const [truth, setTruth] = useState(48);
  const [size, setSize] = useState(3);
  const [sample, setSample] = useState(preset === 'optin' ? 'optin' : 'random');
  const [wording, setWording] = useState(preset === 'loaded' ? 'loaded' : 'neutral');
  const [zs, setZs] = useState(draw);
  const n = SIZES[size];
  const polls = zs.map((z) => poll({ truth, n, sample, wording }, z));
  const [first] = polls;
  const shown = useSmooth({ ys: polls.map((q) => q.yes), me: first.me, truth });
  const biased = sample !== 'random' || wording !== 'neutral';
  const hits = polls.filter((q) => q.hit).length;

  return (
    <SimCard title="run a poll">
      <Picker label="Who answers" list={SAMPLES} id={sample} onPick={setSample} />
      <Picker label="Question" list={WORDINGS} id={wording} onPick={setWording} />
      <p className="text-body-sm text-content-secondary">“{WORDINGS.find((w) => w.id === wording).text}”</p>
      <svg viewBox="0 0 320 204" className="w-full max-w-lg mx-auto block mt-2" role="img"
        aria-label={`${POLLS} polls of ${n} people. The newest has ${first.yes}% support, plus or minus ${num(first.me, 1)}. Real support is ${truth}%. ${hits} of ${POLLS} ranges include it.`}>
        <line x1={X(50)} x2={X(50)} y1="16" y2="180" className="stroke-border-strong" />
        {polls.map((q, i) => {
          const y = 28 + i * 12.5;
          return (
            <g key={i} opacity={i ? 0.6 : 1}>
              <line x1={X(shown.ys[i] - shown.me)} x2={X(shown.ys[i] + shown.me)} y1={y} y2={y} strokeWidth={i ? 3 : 5} strokeLinecap="round" className={q.hit ? 'stroke-primary-500' : 'stroke-error-500'} />
              <circle cx={X(shown.ys[i])} cy={y} r={i ? 2.6 : 4} className="fill-content-primary" />
            </g>
          );
        })}
        <line x1={X(shown.truth)} x2={X(shown.truth)} y1="16" y2="180" strokeWidth="2" strokeDasharray="5 3" className="stroke-warning-400" />
        <text x={X(shown.truth)} y="11" fontSize="12" textAnchor="middle" className="fill-warning-400">real support</text>
        {[30, 40, 50, 60, 70, 80, 90].map((v) => <text key={v} x={X(v)} y="196" fontSize="12" textAnchor="middle" className="fill-content-muted">{v}%</text>)}
      </svg>
      <Legend items={[['bg-primary-500', 'range includes the real number'], ['bg-error-500', 'range misses it']]} />
      <Slider label="Real support for Measure A" value={truth} text={`${truth}%`} min={40} max={60} step={1} onChange={setTruth} />
      <Slider label="People polled" value={size} text={num(n)} min={0} max={SIZES.length - 1} step={1} onChange={setSize} />
      <button type="button" onClick={() => setZs(draw())} className="mt-3 px-3 py-1.5 rounded-md bg-primary-500 text-base-950 font-medium text-body-sm">Run {POLLS} new polls</button>
      <Readout rows={[
        ['Newest poll (top)', `${first.yes}% support, ${first.no}% oppose`],
        ['Margin of error', `±${num(first.me, 1)} points`],
        ['What it shows', first.verdict === 'tie' ? 'too close to call' : `${first.verdict === 'yes' ? 'support' : 'opposition'} is ahead`],
        ['Ranges that include the real number', `${hits} of ${POLLS}`],
      ]}>
        <p>{biased
          ? `The polls lean toward “support” because of ${[sample !== 'random' && 'who chose to answer', wording !== 'neutral' && 'how the question is worded'].filter(Boolean).join(' and ')}. A bigger sample makes the margin smaller but doesn’t remove the bias.`
          : 'Random samples land on both sides of the real number. A bigger sample keeps them closer to it.'}</p>
      </Readout>
      <p className="text-caption text-content-muted mt-2">Margin of error here is the quick estimate 1 ÷ √(people polled). Measure A and the size of the bias are made up.</p>
    </SimCard>
  );
}
