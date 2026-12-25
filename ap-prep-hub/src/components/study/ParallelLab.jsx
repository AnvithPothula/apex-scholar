import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Sequential and parallel computing, AP CSP 4.3. Original to Apex.

export const TASKS = [{ id: 'P', s: 60 }, { id: 'Q', s: 50 }, { id: 'R', s: 30 }, { id: 'S', s: 20 }, { id: 'T', s: 20 }];
const JOIN = 20;
const ALL = TASKS.reduce((a, k) => a + k.s, 0) + JOIN;

/** Times when tasks (0 or 1: which processor) run at once, and then the results are combined. Exported for tests. */
export function share(where) {
  const loads = [0, 1].map((p) => TASKS.reduce((a, k, i) => a + (where[i] === p ? k.s : 0), 0));
  const time = Math.max(...loads) + JOIN;
  return { loads, time, speedup: ALL / time };
}

const WORK = 120;
/** A program with `seq` seconds that can't be split and 120 s that can. Exported for tests. */
export function scale(seq, n) {
  const time = seq + WORK / n;
  return { time, speedup: (seq + WORK) / time, limit: seq ? (seq + WORK) / seq : null };
}

const Bar = ({ s, of, className, children, ...rest }) => {
  const Tag = rest.onClick ? 'button' : 'div';
  return <Tag type={rest.onClick ? 'button' : undefined} {...rest} style={{ width: `${(s / of) * 100}%` }} className={`h-10 shrink-0 rounded border border-base-950 text-base-950 text-caption font-semibold flex items-center justify-center overflow-hidden ${className}`}>{children}</Tag>;
};

function Tasks() {
  const [where, setWhere] = useState([0, 0, 0, 1, 1]);
  const r = share(where);
  const lane = (p) => (
    <div>
      <p className="text-caption text-content-muted mb-1">Processor {p + 1}: {r.loads[p]} s</p>
      <div className="flex h-10 rounded bg-base-900">
        {TASKS.map((k, i) => where[i] === p && (
          <Bar key={k.id} s={k.s} of={ALL} className="bg-primary-500" aria-label={`Task ${k.id}, ${k.s} seconds, on processor ${p + 1}. Move it.`}
            onClick={() => setWhere(where.map((w, j) => (j === i ? 1 - p : w)))}>{k.s}</Bar>
        ))}
      </div>
    </div>
  );
  return (
    <>
      <p className="text-body-sm text-content-secondary">Tap a task to move it to the other processor. Find the shortest total time.</p>
      <div className="space-y-3 mt-3">
        <div>
          <p className="text-caption text-content-muted mb-1">One processor, one task at a time: {ALL} s</p>
          <div className="flex">
            {TASKS.map((k) => <Bar key={k.id} s={k.s} of={ALL} className="bg-accent-500">{k.s}</Bar>)}
            <Bar s={JOIN} of={ALL} className="bg-warning-500">{JOIN}</Bar>
          </div>
        </div>
        {lane(0)}
        {lane(1)}
        <div>
          <p className="text-caption text-content-muted mb-1">Combine the results, after both finish: {JOIN} s</p>
          <div className="flex h-10 rounded bg-base-900">
            <div style={{ width: `${(Math.max(...r.loads) / ALL) * 100}%` }} className="shrink-0" />
            <Bar s={JOIN} of={ALL} className="bg-warning-500">{JOIN}</Bar>
          </div>
        </div>
      </div>
      <Readout rows={[
        ['Longest processor + combining', `${Math.max(...r.loads)} + ${JOIN} = ${r.time} s`],
        ['Speedup', `${ALL} ÷ ${r.time} = ${num(r.speedup)}`],
      ]}>
        <p>{r.time === 110
          ? 'This is the best split. Both processors work for 90 s, so neither one waits.'
          : `One processor sits idle for ${Math.abs(r.loads[0] - r.loads[1])} s. The total depends on the busier one.`}</p>
      </Readout>
    </>
  );
}

const p = makePlot([-1.4, 16.8], [-1.7, 17], 320, 210);

function Scale() {
  const [seq, setSeq] = useState(20);
  const [n, setN] = useState(4);
  const r = scale(seq, n);
  const of = seq + WORK;
  return (
    <>
      <p className="text-caption text-content-muted mb-1">1 processor: {of} s</p>
      <div className="flex"><Bar s={seq} of={of} className={seq ? 'bg-warning-500' : 'hidden'} /><Bar s={WORK} of={of} className="bg-primary-500" /></div>
      <p className="text-caption text-content-muted mb-1 mt-2">{n} {n === 1 ? 'processor' : 'processors'}: {num(r.time, 1)} s</p>
      <div className="flex"><Bar s={seq} of={of} className={seq ? 'bg-warning-500' : 'hidden'} /><Bar s={WORK / n} of={of} className="bg-primary-500" /></div>
      <Legend items={[...(seq ? [['bg-warning-500', 'can’t be split']] : []), ['bg-primary-500', 'can be split']]} />
      <div className="mt-3">
        <Plot p={p} xName="" yName="speedup" label={`With ${n} processors the speedup is ${num(r.speedup)}`}>
          {r.limit && r.limit < 16.5 && (
            <>
              <line x1={p.X(0)} x2={p.w} y1={p.Y(r.limit)} y2={p.Y(r.limit)} strokeDasharray="5 4" className="stroke-warning-400" />
              <text x={p.w - 4} y={p.Y(r.limit) - 6} textAnchor="end" fontSize="12" className="fill-warning-400">limit: {num(r.limit, 1)}</text>
            </>
          )}
          <path d={curve(p, (x) => scale(seq, x).speedup, [1, 16])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
          <circle cx={p.X(n)} cy={p.Y(r.speedup)} r="6" className="fill-content-primary" />
        </Plot>
      </div>
      <Slider label="Processors (across)" value={n} text={String(n)} min={1} max={16} step={1} onChange={setN} />
      <Slider label="Part that can’t be split" value={seq} text={`${seq} s`} min={0} max={60} step={5} onChange={setSeq} />
      <Readout rows={[
        ['Total time', `${seq} + ${WORK} ÷ ${n} = ${num(r.time, 1)} s`],
        ['Speedup', `${of} ÷ ${num(r.time, 1)} = ${num(r.speedup)}`],
      ]}>
        <p>{r.limit
          ? `However many processors you add, the ${seq} s part still takes ${seq} s. So the speedup can never reach ${of} ÷ ${seq} = ${num(r.limit, 1)}.`
          : 'With nothing that must run in order, twice the processors means half the time. Real programs almost always have some sequential part.'}</p>
      </Readout>
    </>
  );
}

const MODES = [{ id: 'tasks', label: 'Share out tasks' }, { id: 'scale', label: 'Add processors' }];

export default function ParallelLab({ preset = 'tasks' }) {
  const [mode, setMode] = useState(preset === 'scale' ? 'scale' : 'tasks');
  return (
    <SimCard title="parallel computing">
      <Picker label="View" list={MODES} id={mode} onPick={setMode} />
      {mode === 'scale' ? <Scale /> : <Tasks />}
    </SimCard>
  );
}
