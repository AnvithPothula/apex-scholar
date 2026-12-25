import React, { useMemo, useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Negative feedback (blood glucose) and positive feedback (childbirth), AP Bio
// 4.4.A. Idea from the feedback loop MicroSim in Dan McCreary's "Biology: An
// Interactive Course" (CC BY-NC-SA 4.0). A simple teaching model, not patient data.

export const LOOPS = [
  { id: 'glucose', label: 'Blood sugar', kind: 'Negative feedback' },
  { id: 'labor', label: 'Childbirth', kind: 'Positive feedback' },
];
export const GLUCOSE_CHANGES = [
  { id: 'none', label: 'Normal' },
  { id: 'no-insulin', label: 'No insulin made' },
  { id: 'resistant', label: 'Weak response to insulin' },
  { id: 'no-glucagon', label: 'No glucagon made' },
];
export const LABOR_CHANGES = [
  { id: 'none', label: 'Normal' },
  { id: 'blocked', label: 'Oxytocin receptors blocked' },
];
export const EVENTS = [{ id: 'meal', label: 'Eat a meal' }, { id: 'exercise', label: 'Exercise' }];
export const SET_POINT = 90;
export const HOURS = 6;
const DT = 0.02;

/** Values every DT hours. The event runs from 0.5 h to 1.5 h. Exported for tests. */
export function runLoop({ loop = 'glucose', event = 'meal', change = 'none' }) {
  const out = [];
  let v = loop === 'glucose' ? SET_POINT : 5;
  let born = false;
  for (let i = 0; i <= HOURS / DT; i += 1) {
    const h = i * DT;
    if (loop === 'labor') {
      out.push({ h, v, born });
      if (v >= 100) born = true;
      v = born ? v * Math.exp(-4 * DT) : change === 'blocked' ? v : v * Math.exp(0.65 * DT);
      v = Math.min(v, 100);
      continue;
    }
    const d = v - SET_POINT;
    // 0–1: how much of each hormone is in the blood.
    const insulin = change === 'no-insulin' ? 0 : Math.min(1, Math.max(0, d) / 40);
    const glucagon = change === 'no-glucagon' ? 0 : Math.min(1, Math.max(0, -d) / 20);
    out.push({ h, v, insulin, glucagon });
    const push = h >= 0.5 && h < 1.5 ? (event === 'meal' ? 70 : -30) : 0;
    v += DT * (push - (insulin * 40 * (change === 'resistant' ? 0.25 : 1.5)) + glucagon * 20 * 1.5);
  }
  return out;
}

const level = (x) => (x < 0.03 ? 'very low' : x < 0.35 ? 'raised' : 'high');

function explain({ loop, change, event, now }) {
  if (loop === 'labor') {
    if (now.born) return 'The baby is born, so nothing presses on the cervix. The stimulus is gone, and the loop stops.';
    if (change === 'blocked') return 'Oxytocin is released, but the uterus can’t detect it. Contractions don’t get stronger, so the loop never builds.';
    return 'Contractions push the baby against the cervix → more oxytocin is released → stronger contractions. Each trip around the loop moves further from the start.';
  }
  const d = now.v - SET_POINT;
  const during = now.h >= 0.5 && now.h < 1.5;
  if (Math.abs(d) < 2) return now.h < 0.5 ? 'Blood sugar is at its set point. Move the time forward.' : 'Blood sugar is back at its set point, so the hormone level falls again. The response turned itself off.';
  if (d > 0) {
    if (change === 'no-insulin') return 'Blood sugar is high, but no insulin is made. Nothing tells the cells to take glucose in, so it stays high.';
    if (change === 'resistant') return 'Insulin is released, but the cells respond weakly. Blood sugar comes down much more slowly.';
    return `High blood sugar → the pancreas releases insulin → cells take in glucose → blood sugar ${during ? 'rises less than it would' : 'falls'}. The response opposes the change.`;
  }
  if (change === 'no-glucagon') return 'Blood sugar is low, but no glucagon is made. The liver isn’t told to release glucose, so it stays low.';
  return `Low blood sugar → the pancreas releases glucagon → the liver breaks down glycogen → blood sugar ${during && event === 'exercise' ? 'falls less than it would' : 'rises'}. The response opposes the change.`;
}

export default function FeedbackLab({ preset = 'glucose' }) {
  const [loop, setLoop] = useState(LOOPS.some((l) => l.id === preset) ? preset : 'glucose');
  const [event, setEvent] = useState('meal');
  const [change, setChange] = useState('none');
  const [h, setH] = useState(1.5);
  const play = usePlay(h, setH, { min: 0, max: HOURS, seconds: 9 });
  const data = useMemo(() => runLoop({ loop, event, change }), [loop, event, change]);
  const normal = useMemo(() => runLoop({ loop, event }), [loop, event]);
  const sugar = loop === 'glucose';
  const now = data[Math.min(data.length - 1, Math.round(h / DT))];
  const p = makePlot([-0.25, 6.2], sugar ? [40, 180] : [-6, 112], 320, 210);
  const path = (rows) => rows.map((r, i) => `${i ? 'L' : 'M'}${p.X(r.h).toFixed(1)},${p.Y(r.v).toFixed(1)}`).join('');
  const pick = (id) => { play.stop(); setLoop(id); setChange('none'); setH(id === 'glucose' ? 1.5 : 3); };

  return (
    <SimCard title="feedback loops">
      <Picker label="Loop" list={LOOPS} id={loop} onPick={pick} />
      {sugar && <Picker label="Event" list={EVENTS} id={event} onPick={setEvent} />}
      <Picker label="Change" list={sugar ? GLUCOSE_CHANGES : LABOR_CHANGES} id={change} onPick={setChange} />
      <Plot p={p} size="max-w-lg" xName="hours" yName={sugar ? 'mg/dL' : '% of peak'} label={`${sugar ? 'Blood glucose' : 'Contraction strength'} over ${HOURS} hours; ${num(now.v, 0)} at ${num(h, 1)} hours`}>
        {sugar && <rect x={p.X(0.5)} width={p.X(1.5) - p.X(0.5)} y="0" height={p.h} opacity="0.35" className="fill-border-strong" />}
        {sugar && <line x1={p.X(0)} x2={p.X(6)} y1={p.Y(SET_POINT)} y2={p.Y(SET_POINT)} strokeWidth="2" strokeDasharray="6 4" className="stroke-success-400" />}
        {change !== 'none' && <path d={path(normal)} fill="none" strokeWidth="2" strokeDasharray="2 4" className="stroke-content-muted" />}
        <path d={path(data)} fill="none" strokeWidth="2.5" className="stroke-primary-400" opacity="0.35" />
        <path d={path(data.filter((r) => r.h <= h + 1e-9))} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        <circle cx={p.X(now.h)} cy={p.Y(now.v)} r="5.5" className="fill-content-primary" />
      </Plot>
      <Legend items={[
        ['bg-primary-400', sugar ? 'blood glucose' : 'contraction strength'],
        ...(sugar ? [['bg-success-400', 'set point'], ['bg-border-strong', event === 'meal' ? 'glucose being absorbed' : 'exercising']] : []),
        ...(change === 'none' ? [] : [['bg-content-muted', 'normal']]),
      ]} />
      <Slider label="Time" value={h} text={`${num(h, 1)} h`} play={play} min={0} max={HOURS} step={0.1} onChange={setH} />
      <Readout playing={play.playing} rows={sugar ? [
        ['Blood glucose', `${num(now.v, 0)} mg/dL`],
        ['Insulin', change === 'no-insulin' ? 'none' : level(now.insulin)],
        ['Glucagon', change === 'no-glucagon' ? 'none' : level(now.glucagon)],
      ] : [
        ['Contraction strength', `${num(now.v, 0)}%`],
        ['Pressure on the cervix', now.born ? 'none' : now.v < 20 ? 'low' : now.v < 60 ? 'rising' : 'high'],
      ]}>
        <p><b className="text-content-primary">{LOOPS.find((l) => l.id === loop).kind}.</b> {explain({ loop, change, event, now })}</p>
      </Readout>
    </SimCard>
  );
}
