import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard } from './plot';
import { StepBar } from './MemoryLab';

// Selection, insertion and merge sort one pass at a time, AP CSA 4.15 and 4.17. Original to Apex.
export const SORTS = [{ id: 'selection', label: 'Selection' }, { id: 'insertion', label: 'Insertion' }, { id: 'merge', label: 'Merge' }];
export const STARTS = [
  { id: 'mixed', label: 'Mixed up', list: [5, 2, 8, 1, 7, 3, 6, 4] },
  { id: 'nearly', label: 'Nearly sorted', list: [1, 2, 4, 3, 5, 6, 8, 7] },
  { id: 'back', label: 'Backward', list: [8, 7, 6, 5, 4, 3, 2, 1] },
];

/** Every pass of one sort: the list after it, which indexes are done or just moved, and the work so far. Exported for tests. */
export function sortSteps(id, start) {
  const a = [...start];
  const n = a.length;
  let compares = 0;
  let moves = 0;
  let groups = [[0, n - 1]];
  const steps = [];
  const at = (note, done = [], hot = []) => steps.push({ list: [...a], done, hot, note, compares, moves, groups: groups.map((g) => [...g]) });
  const upTo = (k) => Array.from({ length: k }, (_, i) => i);
  if (id === 'selection') {
    at('Nothing is sorted yet. Each pass finds the smallest unsorted value.');
    for (let i = 0; i < n - 1; i += 1) {
      let min = i;
      for (let j = i + 1; j < n; j += 1) { compares += 1; if (a[j] < a[min]) min = j; }
      const [x, y] = [a[i], a[min]];
      if (min !== i) { [a[i], a[min]] = [y, x]; moves += 1; }
      at(min === i ? `The smallest unsorted value, ${y}, is already in place.` : `The smallest unsorted value is ${y}. It swaps with ${x}.`, upTo(i === n - 2 ? n : i + 1), min === i ? [i] : [i, min]);
    }
  } else if (id === 'insertion') {
    at('Start with the first value as a sorted part of length 1.', [0]);
    for (let i = 1; i < n; i += 1) {
      const v = a[i];
      let j = i;
      while (j > 0) {
        compares += 1;
        if (a[j - 1] <= v) break;
        a[j] = a[j - 1]; moves += 1; j -= 1;
      }
      a[j] = v;
      at(j === i ? `${v} is already in the right place. Nothing shifts.` : `${v} moves left. ${i - j === 1 ? 'One larger value shifts' : `${i - j} larger values shift`} right to make room.`, upTo(i + 1), [j]);
    }
  } else {
    at('Merge sort keeps cutting a part in half until each piece has one value.');
    const show = (lo, hi) => a.slice(lo, hi + 1).join(' ');
    const sort = (lo, hi) => {
      if (lo === hi) return;
      const mid = Math.floor((lo + hi) / 2);
      groups = groups.flatMap((g) => (g[0] === lo && g[1] === hi ? [[lo, mid], [mid + 1, hi]] : [g]));
      at(`Split into [${show(lo, mid)}] and [${show(mid + 1, hi)}].`, [], Array.from({ length: hi - lo + 1 }, (_, k) => lo + k));
      sort(lo, mid);
      sort(mid + 1, hi);
      const [l, r] = [a.slice(lo, mid + 1), a.slice(mid + 1, hi + 1)];
      const names = `[${l.join(' ')}] and [${r.join(' ')}]`;
      const out = [];
      while (l.length && r.length) { compares += 1; out.push(l[0] <= r[0] ? l.shift() : r.shift()); }
      a.splice(lo, hi - lo + 1, ...out, ...l, ...r);
      groups = groups.filter((g) => g[0] < lo || g[1] > hi).concat([[lo, hi]]).sort((p, q) => p[0] - q[0]);
      const part = Array.from({ length: hi - lo + 1 }, (_, k) => lo + k);
      at(`Merge ${names} into [${show(lo, hi)}].`, part.length === n ? part : [], part);
    };
    sort(0, n - 1);
  }
  return steps;
}

const NOTE = {
  selection: 'Selection sort makes the same number of comparisons for any starting order. It needs at most one swap in each pass.',
  insertion: 'Insertion sort does little work on a list that is nearly sorted, and the most on a backward one.',
  merge: 'The left half is completely sorted before the right half is split. Look at the order of the steps.',
};

export default function SortLab({ preset = 'selection' }) {
  const [id, setId] = useState(SORTS.some((s) => s.id === preset) ? preset : 'selection');
  const [start, setStart] = useState('mixed');
  const [i, setI] = useState(0);
  const steps = sortSteps(id, STARTS.find((s) => s.id === start).list);
  const now = steps[i];
  const last = i === steps.length - 1;
  const tone = (k) => (now.hot.includes(k) ? 'bg-warning-500' : now.done.includes(k) ? 'bg-success-500' : 'bg-accent-500');
  return (
    <SimCard title="Sorting, step by step">
      <Picker label="Sort" list={SORTS} id={id} onPick={(v) => { setId(v); setI(0); }} />
      <Picker label="Starting order" list={STARTS} id={start} onPick={(v) => { setStart(v); setI(0); }} />
      <div className="flex justify-center mt-4" role="img" aria-label={now.groups.map(([a, b]) => now.list.slice(a, b + 1).join(' ')).join(', then ')}>
        {now.groups.map(([a, b]) => (
          <div key={a} className={`flex items-end px-0.5 ${id === 'merge' ? 'border-b-2 border-border-strong mx-0.5' : ''}`}>
            {now.list.slice(a, b + 1).map((v, k) => (
              <div key={v} className="w-6 wide:w-9 mx-0.5 text-center">
                <div className={`rounded-t ${tone(a + k)}`} style={{ height: 10 + v * 12 }} />
                <p className="text-body-sm font-mono text-content-primary pt-1">{v}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Legend items={[['bg-warning-500', id === 'merge' ? 'this step' : 'just moved'], ['bg-success-500', id === 'insertion' ? 'sorted so far' : id === 'merge' ? 'finished' : 'in final place'], ['bg-accent-500', id === 'merge' ? 'waiting' : 'not sorted yet']]} />
      <StepBar i={i} n={steps.length} onStep={setI} />
      <p className="mt-2 text-body-sm text-content-primary min-h-[3em]" aria-live="polite">{now.note}</p>
      <Readout rows={[
        ['Comparisons so far', now.compares],
        ...(id === 'merge' ? [] : [[id === 'selection' ? 'Swaps so far' : 'Shifts so far', now.moves]]),
      ]}><p>{last ? `Sorted. ${NOTE[id]}` : NOTE[id]}</p></Readout>
    </SimCard>
  );
}
