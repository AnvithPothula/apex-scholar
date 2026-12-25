import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';
import { CodePane, StepBar } from './MemoryLab';

// Removing from an ArrayList inside a loop, AP CSA 4.9–4.10. Original to Apex.
export const WAYS = [{ id: 'skip', label: 'Always i++' }, { id: 'stay', label: 'i++ only if kept' }, { id: 'back', label: 'Start at the end' }];
export const LISTS = [{ id: 'pair', label: '4, 6, 3, 8, 2, 5', nums: [4, 6, 3, 8, 2, 5] }, { id: 'apart', label: '4, 3, 8, 5, 2, 7', nums: [4, 3, 8, 5, 2, 7] }];

const CODE = {
  skip: ['for (int i = 0; i < nums.size(); i++)', '{', '  if (nums.get(i) % 2 == 0)', '  {', '    nums.remove(i);', '  }', '}'],
  stay: ['int i = 0;', 'while (i < nums.size())', '{', '  if (nums.get(i) % 2 == 0)', '  {', '    nums.remove(i);', '  }', '  else', '  {', '    i++;', '  }', '}'],
  back: ['for (int i = nums.size() - 1; i >= 0; i--)', '{', '  if (nums.get(i) % 2 == 0)', '  {', '    nums.remove(i);', '  }', '}'],
};
const LINE = { skip: { check: 2, remove: 4, top: 0 }, stay: { check: 3, remove: 5, top: 1 }, back: { check: 2, remove: 4, top: 0 } };

/** Every check, removal and skip while one loop tries to delete the even numbers. Exported for tests. */
export function removeEvens(way, start) {
  const list = [...start];
  const seen = new Set();
  const steps = [];
  const at = (i, line, note) => steps.push({ list: [...list], i, line, note, skipped: list.filter((v, k) => !seen.has(v) && (way === 'back' ? k > i : k < i)) });
  const L = LINE[way];
  let i = way === 'back' ? list.length - 1 : 0;
  while (way === 'back' ? i >= 0 : i < list.length) {
    const v = list[i];
    seen.add(v);
    const even = v % 2 === 0;
    at(i, L.check, `i is ${i}. ${v} is ${even ? 'even, so it will be removed' : 'odd, so it stays'}.`);
    if (even) {
      const next = list[i + 1];
      list.splice(i, 1);
      if (way === 'skip') {
        at(i, L.remove, next === undefined ? `${v} was last, so nothing shifts.` : `Everything after ${v} shifts left. Now ${next} is at index ${i}, but i is about to become ${i + 1}, so ${next} is never checked.`);
      } else if (way === 'stay') at(i, L.remove, next === undefined ? `${v} was last, so nothing shifts.` : `${next} shifts into index ${i}. i doesn’t change, so ${next} is checked next.`);
      else at(i, L.remove, next === undefined ? `${v} was last, so nothing shifts.` : 'Only values that were already checked shift left.');
    }
    if (way === 'back') i -= 1; else if (way === 'skip' || !even) i += 1;
  }
  at(i, L.top, 'The condition is false, so the loop ends.');
  return steps;
}

export default function ListLab() {
  const [way, setWay] = useState('skip');
  const [id, setId] = useState('pair');
  const [k, setK] = useState(0);
  const steps = removeEvens(way, LISTS.find((l) => l.id === id).nums);
  const now = steps[k];
  const last = k === steps.length - 1;
  const left = now.list.filter((v) => v % 2 === 0);
  return (
    <SimCard title="Removing from an ArrayList">
      <p className="text-body-sm text-content-secondary mb-3">Each loop is supposed to remove every even number.</p>
      <Picker label="Loop" list={WAYS} id={way} onPick={(v) => { setWay(v); setK(0); }} />
      <Picker label="Starting list" list={LISTS} id={id} onPick={(v) => { setId(v); setK(0); }} />
      <CodePane code={CODE[way]} line={now.line} />
      <div className="flex gap-1.5 mt-3 min-h-[5.5rem]" role="list" aria-label="nums">
        {now.list.map((v, j) => (
          <div key={v} role="listitem" className="w-10 text-center">
            <p className="text-caption text-content-muted">{j}</p>
            <p className={`h-10 flex items-center justify-center rounded border font-mono text-body ${j === now.i ? 'bg-primary-900/60 border-primary-500 text-content-primary' : now.skipped.includes(v) ? 'border-error-500 text-error-400' : 'border-border-strong text-content-primary'}`}>{v}</p>
            <p className="text-caption text-primary-400">{j === now.i ? 'i' : ' '}</p>
          </div>
        ))}
      </div>
      <StepBar i={k} n={steps.length} onStep={setK} />
      <p className="mt-2 text-body-sm text-content-primary min-h-[4.5em] wide:min-h-[3em]" aria-live="polite">{now.note}</p>
      <Readout rows={[['i', now.i], ['nums.size()', now.list.length], ['Never checked', now.skipped.join(', ') || 'none']]}>
        <p>{!last ? 'Step through and watch what is at index i after a removal.'
          : left.length ? `Wrong result: ${left.join(' and ')} ${left.length > 1 ? 'are' : 'is'} still there. Each was right after a value that got removed.`
            : way === 'skip' ? 'The result is right this time, but only by luck. Every skipped number was odd. Try the other list.'
              : 'Correct: every even number is gone.'}</p>
      </Readout>
    </SimCard>
  );
}
