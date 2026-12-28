import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, tex, useSmooth } from './plot';
import { pText, tCdf } from './TLab';

// The same twenty scores analyzed two ways, AP Statistics 4.2 and 4.4: matching
// each student with themself removes the differences between students.

const LIST = [{ id: 'paired', label: 'Matched pairs' }, { id: 'two', label: 'Two separate groups' }];
const WHO = [-1.5, -1.1, -0.7, -0.4, -0.1, 0.2, 0.5, 0.7, 1, 1.4]; // how each student compares with the average
const LUCK = [0.6, -1.2, 1.1, -0.3, 0.9, -1.4, 0.2, 1.3, -0.8, -0.4];
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const variance = (a) => a.reduce((x, y) => x + (y - mean(a)) ** 2, 0) / (a.length - 1);

/** Both analyses of the same data, each testing for a gain (one-sided). */
export function pairs({ spread, gain }) {
  const before = WHO.map((w) => 70 + spread * w);
  const after = before.map((b, i) => b + gain + 3 * LUCK[i]);
  const n = before.length;
  const d = after.map((a, i) => a - before[i]);
  const [v1, v2] = [variance(before) / n, variance(after) / n];
  const make = (se, df) => ({ se, df, t: mean(d) / se, p: 1 - tCdf(mean(d) / se, df) });
  return {
    before, after, gain: mean(d),
    paired: make(Math.sqrt(variance(d) / n), n - 1),
    two: make(Math.sqrt(v1 + v2), (v1 + v2) ** 2 / ((v1 ** 2 + v2 ** 2) / (n - 1))),
  };
}

const Y = (v) => 176 - ((v - 40) / 65) * 160;
const [XB, XA] = [100, 230];

export default function PairsLab() {
  const [view, setView] = useState('paired');
  const [spread, setSpread] = useState(9);
  const [gain, setGain] = useState(3);
  const r = pairs({ spread, gain });
  const s = pairs(useSmooth({ spread, gain }));
  const now = r[view];
  return (
    <SimCard title="paired or separate?">
      <p className="text-body-sm text-content-secondary mb-2">Ten students take a test before and after a review course.</p>
      <Picker label="How to analyze the scores" list={LIST} id={view} onPick={setView} />
      <svg viewBox="0 0 320 205" className="w-full max-w-md mx-auto block" role="img" aria-label={`Ten scores before and ten after; the average gain is ${num(r.gain)} points`}>
        {[50, 70, 90].map((v) => (
          <g key={v}>
            <line x1="44" x2="286" y1={Y(v)} y2={Y(v)} className="stroke-border" />
            <text x="38" y={Y(v) + 4} textAnchor="end" fontSize="12" className="fill-content-muted">{v}</text>
          </g>
        ))}
        {view === 'paired' && s.before.map((b, i) => <line key={i} x1={XB} x2={XA} y1={Y(b)} y2={Y(s.after[i])} strokeWidth="1.75" className={s.after[i] >= b ? 'stroke-primary-400' : 'stroke-error-400'} />)}
        {[[XB, s.before, 'Before'], [XA, s.after, 'After']].map(([x, list, name]) => (
          <g key={name}>
            {list.map((v, i) => <circle key={i} cx={x} cy={Y(v)} r="4.5" className="fill-content-secondary" />)}
            {view === 'two' && <line x1={x - 24} x2={x + 24} y1={Y(mean(list))} y2={Y(mean(list))} strokeWidth="3" className="stroke-warning-400" />}
            <text x={x} y="199" textAnchor="middle" fontSize="13" className="fill-content-secondary">{name}</text>
          </g>
        ))}
      </svg>
      <Legend items={view === 'paired' ? [['bg-primary-400', 'went up'], ['bg-error-400', 'went down']] : [['bg-warning-400', 'group mean']]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="How different the students are (SD)" value={spread} text={`${num(spread)} points`} min={1} max={15} step={1} onChange={setSpread} />
        <Slider label="Average gain" value={gain} text={`${num(gain, 1)} points`} min={0} max={8} step={0.5} onChange={setGain} />
      </div>
      <Readout rows={[
        ['Average gain', num(r.gain, 1)],
        ['Standard error', num(now.se)],
        [tex`\(t\)`, num(now.t)],
        ['Degrees of freedom', num(now.df, 1)],
        [tex`\(p\)-value, \(H_a\): scores rise`, pText(now.p)],
      ]}>
        <p>{view === 'paired'
          ? 'Each student is compared with themself, so differences between students drop out. Move the first slider: nothing in this table changes. This is the correct analysis for this data.'
          : 'This ignores who is who. Differences between students now count as noise, so the standard error is larger and a real gain is easy to miss. It is the wrong analysis for this data.'}</p>
      </Readout>
    </SimCard>
  );
}
