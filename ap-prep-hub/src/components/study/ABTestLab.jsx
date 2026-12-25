import React, { useState } from 'react';
import { btn, num, Picker, Readout, SimCard, Slider } from './plot';

// The real sign-up rates, which the business can't see.
export const RATES = { everyone: { A: 0.1, B: 0.14 }, fans: { A: 0.4, B: 0.3 } };
const SIZES = [10, 25, 50, 100, 250, 500, 1000, 2000];
const WHO = [{ id: 'everyone', label: 'Random visitors' }, { id: 'fans', label: 'Loyal customers only' }];

/** Show each version to `n` people; returns the sign-ups. */
export function abTest(n, who, random = Math.random) {
  const count = (rate) => { let c = 0; for (let i = 0; i < n; i += 1) if (random() < rate) c += 1; return c; };
  return { A: count(RATES[who].A), B: count(RATES[who].B) };
}

/** An A/B test: small samples and the wrong sample both pick the wrong version. */
export default function ABTestLab() {
  const [who, setWho] = useState('everyone');
  const [size, setSize] = useState(1);
  const [tests, setTests] = useState([]);
  const n = SIZES[size];
  const last = tests[tests.length - 1];
  const count = (f) => tests.filter(f).length;
  const wins = { B: count((t) => t.B > t.A), A: count((t) => t.A > t.B), tie: count((t) => t.A === t.B) };
  const run = (times) => setTests([...tests, ...Array.from({ length: times }, () => abTest(n, who))]);
  const change = (set) => (v) => { set(v); setTests([]); };
  return (
    <SimCard title="Run an A/B test">
      <p className="text-body-sm text-content-secondary mb-3">
        Hypothesis: headline B gets more sign-ups than headline A. Among all visitors that is true: B really gets 14% and A gets 10%. Can your test tell?
      </p>
      <Picker label="Who sees the test" list={WHO} id={who} onPick={change(setWho)} />
      <Slider label="People shown each headline" value={size} text={n.toLocaleString('en-US')} min={0} max={SIZES.length - 1} step={1} onChange={change(setSize)} />
      <div className="flex flex-wrap gap-2 mt-3">
        <button type="button" className={btn(false)} onClick={() => run(1)}>Run the test</button>
        <button type="button" className={btn(false)} onClick={() => run(100)}>Run it 100 times</button>
      </div>
      <div className="space-y-2 mt-4">
        {['A', 'B'].map((k) => {
          const pct = last ? (last[k] / n) * 100 : 0;
          return (
            <div key={k}>
              <p className="flex justify-between text-body-sm text-content-secondary"><span>Headline {k}</span><span className="font-semibold text-content-primary">{last ? `${last[k]} of ${n.toLocaleString('en-US')} (${num(pct, 1)}%)` : 'Not run yet'}</span></p>
              <div className="h-4 rounded bg-base-800"><div className={`h-4 rounded transition-[width] duration-300 ${k === 'A' ? 'bg-warning-500' : 'bg-accent-500'}`} style={{ width: `${Math.min(100, pct * 2)}%` }} /></div>
            </div>
          );
        })}
      </div>
      <Readout rows={[['Tests run', tests.length], ['B did better', wins.B], ['A did better', wins.A], ['Tied', wins.tie]]}>
        <p>{!tests.length ? 'Run it a few times with a small sample. Does the same headline always do better?'
          : who === 'fans' ? 'Loyal customers are used to the old headline and prefer it. The sample doesn\'t match all visitors, so a bigger one only makes you more sure of the wrong answer.'
            : n < 250 ? 'With few people, luck can hide the real difference or even reverse it. Run it 100 times to see how often.'
              : 'With this many random visitors, luck mostly evens out and the better headline usually shows.'}</p>
      </Readout>
    </SimCard>
  );
}
