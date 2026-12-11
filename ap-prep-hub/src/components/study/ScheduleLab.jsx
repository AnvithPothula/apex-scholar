import React, { useState } from 'react';

/**
 * Reinforcement schedules (AP Psychology 3.8.A.5) as cumulative records:
 * total responses over time, with a tick at each reinforcer. Each schedule's
 * response rule produces its textbook shape (FR pause-and-run, FI scallop,
 * steady VR and VI), and "stop reinforcing" shows resistance to extinction.
 * Deterministic: the variable schedules cycle through fixed lists.
 */
export const TICKS = 120, EXT_TICKS = 60;
const VR_NEEDS = [4, 15, 8, 13, 6, 12, 9, 11, 5, 17];    // mean 10 responses
const VI_WAITS = [8, 30, 15, 25, 12, 28, 18, 22, 10, 32]; // mean 20 ticks

export const SCHEDULES = [
  { id: 'crf', label: 'Continuous', short: 'CRF', decay: 0.85,
    about: 'Every response is reinforced. Learning is fastest, but it stops fastest once rewards end.',
    example: 'A vending machine: you expect a snack every time.' },
  { id: 'fr', label: 'Fixed ratio 10', short: 'FR', decay: 0.95,
    about: 'Reinforced after every 10th response: a high rate with a short pause after each reward (pause-and-run steps).',
    example: 'Piecework pay: $5 for every 10 shirts sewn.' },
  { id: 'vr', label: 'Variable ratio 10', short: 'VR', decay: 0.98,
    about: 'Reinforced after an unpredictable number of responses, 10 on average: the highest, steadiest rate and the hardest to extinguish.',
    example: 'A slot machine: the next pull might pay.' },
  { id: 'fi', label: 'Fixed interval', short: 'FI', decay: 0.93,
    about: 'The first response after a set time is reinforced: little responding right after a reward, then faster as the time nears (a scalloped curve).',
    example: 'Studying more and more as a scheduled quiz gets closer.' },
  { id: 'vi', label: 'Variable interval', short: 'VI', decay: 0.97,
    about: 'The first response after an unpredictable time is reinforced: a slow, steady rate.',
    example: 'Checking for a text reply: it could come at any moment.' },
];

const round1 = (n) => Math.round(n * 10) / 10;

export function simulate(id, extinction = false) {
  const s = SCHEDULES.find((x) => x.id === id);
  const points = [0];   // cumulative responses after each tick
  const rewards = [];   // ticks at which a reinforcer was delivered
  let total = 0, since = 0, wait = 0, pause = 0, k = 0, rate = 0;
  for (let t = 1; t <= TICKS; t++) {
    wait += 1;
    if (id === 'crf') rate = 1;
    else if (id === 'fr') rate = pause > 0 ? 0 : 2;
    else if (id === 'vr') rate = 2;
    else if (id === 'fi') rate = 2 * Math.min(1, wait / 20) ** 2;
    else rate = 1.2;
    if (pause > 0) pause -= 1;
    total += rate; since += rate;
    let earned = false;
    if (id === 'crf') earned = rate > 0;
    else if (id === 'fr' && since >= 10) { since -= 10; earned = true; pause = 4; }
    else if (id === 'vr' && since >= VR_NEEDS[k % 10]) { since -= VR_NEEDS[k % 10]; k += 1; earned = true; }
    else if (id === 'fi' && wait >= 20) { earned = true; wait = 0; }
    else if (id === 'vi' && wait >= VI_WAITS[k % 10]) { k += 1; earned = true; wait = 0; }
    if (earned) rewards.push(t);
    points.push(round1(total));
  }
  const reinforcers = id === 'crf' ? Math.round(total) : rewards.length;
  let afterStop = 0;
  if (extinction) {
    let r = id === 'fi' ? 1 : id === 'vi' ? 1.2 : id === 'crf' ? 1 : 2;
    for (let t = 1; t <= EXT_TICKS; t++) {
      r *= s.decay;
      afterStop += r;
      points.push(round1(total + afterStop));
    }
  }
  return { points, rewards, responses: Math.round(total), reinforcers, afterStop: Math.round(afterStop) };
}

const W = 300, H = 160, PAD = 28;
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

export default function ScheduleLab() {
  const [id, setId] = useState('fr');
  const [ext, setExt] = useState(false);
  const r = simulate(id, ext);
  const s = SCHEDULES.find((x) => x.id === id);
  const xMax = ext ? TICKS + EXT_TICKS : TICKS;
  const px = (t) => PAD + (t / xMax) * (W - PAD - 6);
  // Fit the axis to this schedule so its shape shows; the top value is labeled so schedules can be compared.
  const yMax = Math.ceil(Math.max(...r.points) / 50) * 50;
  const py = (v) => H - 20 - (v / yMax) * (H - 30);
  const line = r.points.map((v, t) => `${px(t).toFixed(1)},${py(v).toFixed(1)}`).join(' ');

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · reinforcement schedules</p>
      <div className="flex flex-wrap gap-2 mb-2" role="radiogroup" aria-label="Schedule">
        {SCHEDULES.map((x) => <button key={x.id} type="button" role="radio" aria-checked={id === x.id} onClick={() => setId(x.id)} className={btn(id === x.id)}>{x.label}</button>)}
      </div>
      <button type="button" role="switch" aria-checked={ext} onClick={() => setExt(!ext)} className={`${btn(ext)} mb-3`}>
        {ext ? '✓ ' : ''}Then stop reinforcing
      </button>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img" aria-label={`${s.label}: ${r.responses} responses, ${r.reinforcers} reinforcers`}>
        {ext && <rect x={px(TICKS)} y={8} width={px(xMax) - px(TICKS)} height={py(0) - 8} fill="currentColor" className="text-base-750" />}
        {ext && <text x={(px(TICKS) + px(xMax)) / 2} y={py(0) - 6} textAnchor="middle" fontSize="10" fill="currentColor" className="text-content-muted">no rewards</text>}
        <line x1={PAD} y1={py(0)} x2={W - 6} y2={py(0)} stroke="currentColor" className="text-content-muted" />
        <line x1={PAD} y1={py(0)} x2={PAD} y2={8} stroke="currentColor" className="text-content-muted" />
        <text x={(W + PAD) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill="currentColor" className="text-content-muted">Time →</text>
        <text x={11} y={py(yMax / 2)} textAnchor="middle" fontSize="11" fill="currentColor" className="text-content-muted" transform={`rotate(-90 11 ${py(yMax / 2)})`}>Total responses</text>
        <text x={PAD + 3} y={py(yMax) + 9} fontSize="10" fill="currentColor" className="text-content-muted">{yMax}</text>
        <polyline points={line} fill="none" stroke="currentColor" strokeWidth="2" className="text-primary-400" />
        {id !== 'crf' && r.rewards.map((t) => (
          <line key={t} x1={px(t)} y1={py(r.points[t])} x2={px(t) + 4} y2={py(r.points[t]) + 5} stroke="currentColor" strokeWidth="1.5" className="text-warning-400" />
        ))}
      </svg>
      <p className="text-caption text-content-muted text-center mb-3">{id === 'crf' ? 'Every response is reinforced, so no ticks are drawn.' : 'Each yellow tick is a reinforcer. A steeper line means faster responding.'}</p>
      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="grid grid-cols-2 gap-2 text-body-sm mb-2">
          <span className="text-content-secondary">Responses</span><span className="font-semibold text-content-primary text-right">{r.responses}</span>
          <span className="text-content-secondary">Reinforcers</span><span className="font-semibold text-content-primary text-right">{r.reinforcers}</span>
          {ext && <><span className="text-content-secondary">Responses after rewards stop</span><span className="font-semibold text-content-primary text-right">{r.afterStop}</span></>}
        </div>
        <p className="text-body-sm text-content-secondary mb-1">{s.about}</p>
        <p className="text-body-sm text-content-muted">Example: {s.example}</p>
      </div>
    </div>
  );
}
