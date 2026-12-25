import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, usePlay } from './plot';

// General adaptation syndrome, AP Psychology 5.1. The curve is Selye's textbook shape, not data.
const NORMAL = 50;
const POINTS = [[0, NORMAL], [7, 32], [24, 80], [65, 80], [100, 14]];
const STAGES = [
  { id: 'alarm', name: 'Alarm', from: 0, to: 15, risk: 'raised for a short time', body: 'fight, flight or freeze: heart rate and stress hormones jump', note: 'The stressor has just hit. Resistance dips while the body gets ready.' },
  { id: 'resistance', name: 'Resistance', from: 15, to: 65, risk: 'lower for now', body: 'stays on alert and uses up energy', note: 'The body confronts the stress. It copes well, but it can’t do this forever.' },
  { id: 'exhaustion', name: 'Exhaustion', from: 65, to: 100, risk: 'highest', body: 'has run out of resources', note: 'This is when people are most likely to get sick.' },
];

/** Resistance to stress (0–100) and the stage at `time` (0–100). Exported for tests. */
export function stressAt(time) {
  const i = Math.max(0, POINTS.findIndex(([x], j) => j > 0 && time <= x) - 1);
  const [[x0, y0], [x1, y1]] = [POINTS[i], POINTS[i + 1]];
  const f = (time - x0) / (x1 - x0);
  return { level: y0 + (y1 - y0) * f * f * (3 - 2 * f), stage: STAGES.find((s) => time < s.to) || STAGES[2] };
}

const p = makePlot([-4, 103], [-14, 100], 320, 190);

export default function StressResponseLab() {
  const [time, setTime] = useState(5);
  const play = usePlay(time, setTime, { min: 0, max: 100, seconds: 10 });
  const { level, stage } = stressAt(time);
  return (
    <SimCard title="response to long stress">
      <Plot p={p} xName="" yName="resistance to stress" xFmt={() => ''} yFmt={() => ''} label={`${stage.name} stage`}>
        {[15, 65].map((v) => <line key={v} x1={p.X(v)} x2={p.X(v)} y1={p.Y(0)} y2={p.Y(90)} strokeDasharray="4 4" className="stroke-content-muted" />)}
        <line x1={p.X(0)} x2={p.X(100)} y1={p.Y(NORMAL)} y2={p.Y(NORMAL)} strokeDasharray="2 4" strokeWidth="1.5" className="stroke-warning-400" />
        {STAGES.map((s) => <text key={s.id} x={p.X((s.from + s.to) / 2)} y={p.Y(-10)} textAnchor="middle" fontSize="12" className={s === stage ? 'fill-content-primary font-semibold' : 'fill-content-muted'}>{s.name.toLowerCase()}</text>)}
        <path d={curve(p, (v) => stressAt(v).level, [0, 100])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <circle cx={p.X(time)} cy={p.Y(level)} r="6.5" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', 'resistance'], ['bg-warning-400', 'normal level']]} />
      <Slider label="Time" value={time} text={stage.name.toLowerCase()} play={play} min={0} max={100} step={1} onChange={setTime} />
      <Readout playing={play.playing} rows={[['Stage', stage.name], ['The body', stage.body], ['Risk of illness', stage.risk]]}>
        <p>{stage.note}</p>
      </Readout>
    </SimCard>
  );
}
