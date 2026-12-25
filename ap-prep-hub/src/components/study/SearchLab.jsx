import React, { useState } from 'react';
import { btn, Legend, Readout, SimCard, Slider } from './plot';

/** `n` different numbers in increasing order, or the same numbers mixed up. */
export function makeList(n, sorted = true) {
  const list = Array.from({ length: n }, (_, i) => 3 * i + 2 + ((i * 5) % 3));
  if (sorted) return list;
  for (let i = n - 1, r = 7; i > 0; i -= 1) { r = (r * 73 + 41) % 1009; const j = r % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

/** The indexes linear search checks, and the range binary search has left at each check. */
export function searchBoth(list, target) {
  const hit = list.indexOf(target);
  const linear = list.map((_, i) => i).slice(0, hit === -1 ? list.length : hit + 1);
  const binary = [];
  let lo = 0;
  let hi = list.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    binary.push({ lo, hi, mid });
    if (list[mid] === target) break;
    if (list[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  const last = binary[binary.length - 1];
  return { linear, binary, linearFound: hit !== -1, binaryFound: Boolean(last) && list[last.mid] === target };
}

function Row({ list, state, onPick }) {
  const look = { found: 'bg-success-500 text-base-950 border-success-500 font-semibold', now: 'bg-accent-500 text-base-950 border-accent-500 font-semibold', out: 'border-border-subtle text-content-disabled line-through', in: 'border-border-strong text-content-primary' };
  return (
    <div className="flex flex-wrap gap-1">
      {list.map((v, i) => (
        <button key={v} type="button" onClick={() => onPick(v)} aria-label={`${v}, search for this`}
          className={`w-9 h-9 rounded border text-body-sm ${look[state(i)]}`}>{v}</button>
      ))}
    </div>
  );
}

/** Linear and binary search look for the same number, one check at a time. */
export default function SearchLab() {
  const [n, setN] = useState(15);
  const [sorted, setSorted] = useState(true);
  const [target, setTarget] = useState(43); // null: a number that isn't in the list
  const [checks, setChecks] = useState(1);
  const list = makeList(n, sorted);
  const goal = target ?? 1;
  const s = searchBoth(list, goal);
  const most = Math.max(s.linear.length, s.binary.length);
  const k = Math.min(checks, most);
  const pick = (v) => { setTarget(v); setChecks(1); };
  const resize = (v) => { setN(v); setTarget(makeList(v).includes(target) ? target : null); setChecks(1); };

  const at = Math.min(k, s.linear.length) - 1;
  const lin = (i) => (i > at ? 'in' : i < at ? 'out' : list[i] === goal ? 'found' : 'now');
  const b = s.binary[Math.min(k, s.binary.length) - 1];
  const over = k > s.binary.length;
  const bin = (i) => (i === b.mid && list[i] === goal ? 'found' : over ? 'out' : i === b.mid ? 'now' : i < b.lo || i > b.hi ? 'out' : 'in');
  const result = (used, found) => (k < used ? `${k} so far` : `${used}, ${found ? 'found' : 'not found'}`);

  return (
    <SimCard title="Linear and binary search">
      <p className="text-body-sm text-content-secondary mb-3">
        Searching for <strong className="text-content-primary">{target ?? '1, which is not in the list'}</strong>. Tap any number to search for it instead.
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        <button type="button" className={btn(sorted)} aria-pressed={sorted} onClick={() => { setSorted(true); setChecks(1); }}>Sorted</button>
        <button type="button" className={btn(!sorted)} aria-pressed={!sorted} onClick={() => { setSorted(false); setChecks(1); }}>Mixed up</button>
        <button type="button" className={btn(target === null)} aria-pressed={target === null} onClick={() => pick(null)}>Missing number</button>
      </div>
      <p className="text-body-sm font-semibold text-content-primary mb-1">Linear search</p>
      <Row list={list} state={lin} onPick={pick} />
      <p className="text-body-sm font-semibold text-content-primary mt-3 mb-1">Binary search</p>
      <Row list={list} state={bin} onPick={pick} />
      <Legend items={[['bg-accent-500', 'checking'], ['bg-success-500', 'found'], ['bg-border-strong', 'crossed out: ruled out']]} />
      <Slider label="Checks made" value={k} text={String(k)} min={1} max={most} step={1} onChange={setChecks} />
      <Slider label="Numbers in the list" value={n} text={String(n)} min={3} max={31} step={1} onChange={resize} />
      <Readout rows={[['Linear search checks', result(s.linear.length, s.linearFound)], ['Binary search checks', result(s.binary.length, s.binaryFound)]]}>
        <p>{k === most && s.linearFound && !s.binaryFound
          ? 'Binary search missed a number that is in the list. It throws away half the list on the assumption that the list is sorted.'
          : sorted ? `Each binary check rules out about half of what is left, so ${n} numbers never take more than ${Math.floor(Math.log2(n)) + 1} checks.`
            : 'Linear search works on any list. Binary search needs a sorted one: search for a few different numbers here and it will miss some.'}</p>
      </Readout>
    </SimCard>
  );
}
