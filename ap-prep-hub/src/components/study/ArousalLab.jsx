import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot } from './plot';

// Yerkes-Dodson law and social facilitation, AP Psychology 4.3 and 4.6.
const TASKS = [
  { id: 'easy', label: 'Easy or practiced', best: 70 },
  { id: 'medium', label: 'Medium', best: 50 },
  { id: 'hard', label: 'Hard or new', best: 30 },
];
const CROWD = 25;

/** Performance (0–100) at an arousal level. An idealized curve, not data. Exported for tests. */
export const performance = (task, arousal) => 100 * Math.exp(-(((arousal - TASKS.find((t) => t.id === task).best) / 32) ** 2));

const p = makePlot([-9, 106], [-12, 118], 320, 200);

export default function ArousalLab() {
  const [task, setTask] = useState('medium');
  const [own, setOwn] = useState(40);
  const [crowd, setCrowd] = useState('no');
  const t = TASKS.find((x) => x.id === task);
  const watched = crowd === 'yes';
  const arousal = Math.min(100, own + (watched ? CROWD : 0));
  const now = performance(task, arousal);
  const alone = performance(task, own);
  const gap = arousal - t.best;
  const change = Math.round(now) - Math.round(alone);
  return (
    <SimCard title="arousal and performance">
      <Picker label="Task" list={TASKS} id={task} onPick={setTask} />
      <Picker label="Audience" list={[{ id: 'no', label: 'Alone' }, { id: 'yes', label: 'People are watching' }]} id={crowd} onPick={setCrowd} />
      <Plot p={p} xName="" yName="performance" label={`Performance is ${Math.round(now)} out of 100 at arousal ${arousal}`}>
        <line x1={p.X(t.best)} x2={p.X(t.best)} y1={p.Y(0)} y2={p.Y(100)} strokeDasharray="4 4" className="stroke-content-muted" />
        <path d={curve(p, (x) => performance(task, x), [0, 100])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        {watched && <circle cx={p.X(own)} cy={p.Y(alone)} r="5" fill="none" strokeWidth="2" className="stroke-content-secondary" />}
        <circle cx={p.X(arousal)} cy={p.Y(now)} r="6.5" className="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'performance'], ['bg-content-muted', 'best level'], ['bg-warning-400', 'you']]} />
      <Slider label="Your arousal when alone (across)" value={own} text={String(own)} min={0} max={100} step={5} onChange={setOwn} />
      <Readout rows={[
        ['Arousal now', watched ? `${arousal} with the audience` : String(arousal)],
        ['Best level for this task', String(t.best)],
        ['Performance', `${Math.round(now)} out of 100`],
      ]}>
        <p>{Math.abs(gap) <= 10 ? 'This is close to the best level for the task.' : gap < 0 ? 'Arousal is too low. You’re bored and not paying attention.' : 'Arousal is too high. Nerves get in the way.'}
          {watched && (change > 0 ? ' The audience helps here. This is social facilitation.' : change < 0 ? ' The audience hurts here, because it pushes arousal past the best level.' : ' The audience makes no difference here.')}</p>
      </Readout>
    </SimCard>
  );
}
