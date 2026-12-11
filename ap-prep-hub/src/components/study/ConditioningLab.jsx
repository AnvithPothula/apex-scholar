import React, { useState } from 'react';

/**
 * Classical conditioning (AP Psychology 3.7): pair a tone (CS) with food
 * (UCS) and watch the conditioned response grow, extinguish, recover after
 * rest, generalize to a similar tone, and pass to a light (higher-order).
 * Strength moves 30% of the way to its target on each trial.
 */
const RATE = 0.3;
export const START = { tone: 0, peak: 0, light: 0, log: [] };

const toward = (v, target) => Math.round(v + RATE * (target - v));

export function condition(state, action) {
  const { tone, peak, light } = state;
  let next = { ...state };
  let resp = null;
  let note;
  if (action === 'pair') {
    next.tone = toward(tone, 100);
    next.peak = Math.max(peak, next.tone);
    note = tone >= 85
      ? 'Acquisition is leveling off: each pairing adds less.'
      : 'Acquisition: the tone (CS) comes just before the food (UCS), so the tone starts to predict food.';
  } else if (action === 'tone') {
    resp = tone;
    next.tone = toward(tone, 0);
    note = tone === 0
      ? 'The tone is still a neutral stimulus: no salivation.'
      : 'Extinction: the tone is no longer followed by food, so the conditioned response (CR) weakens.';
  } else if (action === 'rest') {
    if (tone < peak) {
      next.tone = Math.round(tone + 0.5 * (peak - tone));
      note = 'Spontaneous recovery: after a rest, the extinguished CR returns, though weaker than at its peak.';
    } else {
      note = 'Nothing to recover: the CR has not been extinguished.';
    }
  } else if (action === 'similar') {
    resp = Math.round(0.6 * tone);
    note = tone === 0
      ? 'No CR to generalize yet.'
      : 'Generalization: a similar tone also brings salivation, but less. Pairing only the original tone with food would teach discrimination.';
  } else if (action === 'light') {
    if (tone < 20) {
      note = 'Higher-order conditioning needs a strong CS first: the tone predicts almost nothing yet.';
    } else {
      next.light = toward(light, Math.round(0.8 * tone));
      note = 'Higher-order conditioning: the tone now acts like a UCS, so a light paired with it becomes a CS too (weaker than the tone).';
    }
  }
  next.log = [...state.log, { action, tone: next.tone, resp }].slice(-24);
  return { state: next, note };
}

const ACTIONS = [
  ['pair', 'Tone + food'],
  ['tone', 'Tone alone'],
  ['rest', 'Rest a day'],
  ['similar', 'Test a similar tone'],
  ['light', 'Light + tone'],
];

const W = 300, H = 140, PAD = 26, N = 24;
const px = (i) => PAD + (i + 0.5) * ((W - PAD - 6) / N);
const py = (v) => H - 20 - (v / 100) * (H - 32);

export default function ConditioningLab() {
  const [state, setState] = useState(START);
  const [note, setNote] = useState('Start by pairing the tone with food a few times.');
  const act = (a) => { const r = condition(state, a); setState(r.state); setNote(r.note); };
  const reset = () => { setState(START); setNote('Start by pairing the tone with food a few times.'); };
  const pts = state.log.map((e, i) => `${px(i).toFixed(1)},${py(e.tone).toFixed(1)}`).join(' ');

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · classical conditioning</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
        {ACTIONS.map(([id, label]) => (
          <button key={id} type="button" onClick={() => act(id)} className="px-3 py-2 rounded-md text-body-sm border border-border-strong text-content-primary hover:border-primary-500">
            {label}
          </button>
        ))}
        <button type="button" onClick={reset} className="px-3 py-2 rounded-md text-body-sm border border-border text-content-muted">Start over</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img" aria-label={`Salivation to the tone: ${state.tone} of 100 after ${state.log.length} trials`}>
        <line x1={PAD} y1={py(0)} x2={W - 6} y2={py(0)} stroke="currentColor" className="text-content-muted" />
        <line x1={PAD} y1={py(0)} x2={PAD} y2={8} stroke="currentColor" className="text-content-muted" />
        <text x={(W + PAD) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill="currentColor" className="text-content-muted">Trials →</text>
        <text x={11} y={py(50)} textAnchor="middle" fontSize="11" fill="currentColor" className="text-content-muted" transform={`rotate(-90 11 ${py(50)})`}>CR strength</text>
        {state.log.length > 1 && <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary-400" />}
        {state.log.map((e, i) => (
          <circle key={i} cx={px(i)} cy={py(e.tone)} r="3.5" fill="currentColor"
            className={e.action === 'pair' ? 'text-primary-400' : e.action === 'tone' ? 'text-error-400' : e.action === 'rest' ? 'text-warning-400' : 'text-content-muted'} />
        ))}
        {state.log.map((e, i) => e.action === 'similar' && (
          <rect key={`s${i}`} x={px(i) - 3.5} y={py(e.resp) - 3.5} width="7" height="7" fill="currentColor" className="text-accent-400" />
        ))}
      </svg>
      <p className="text-caption text-content-muted text-center mb-3">Teal: pairing. Red: tone alone. Yellow: rest. Gray: no change. Blue square: response to a similar tone.</p>
      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="grid grid-cols-2 gap-2 text-body-sm mb-2">
          <span className="text-content-secondary">Salivation to the tone</span>
          <span className="font-semibold text-content-primary text-right">{state.tone} / 100</span>
          <span className="text-content-secondary">Salivation to the light</span>
          <span className="font-semibold text-content-primary text-right">{state.light} / 100</span>
        </div>
        <p className="text-body-sm text-content-secondary">{note}</p>
      </div>
    </div>
  );
}
