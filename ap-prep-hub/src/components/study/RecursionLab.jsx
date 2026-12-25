import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';
import { CodePane, StepBar } from './MemoryLab';

// The call stack of a recursive method, AP CSA 4.16. Original to Apex.
export const METHODS = [{ id: 'fact', label: 'Factorial' }, { id: 'before', label: 'Print, then call' }, { id: 'after', label: 'Call, then print' }];

const CODE = {
  fact: ['public static int fact(int n)', '{', '  if (n <= 1)', '  {', '    return 1;', '  }', '  return n * fact(n - 1);', '}'],
  before: ['public static void show(int n)', '{', '  if (n > 0)', '  {', '    System.out.print(n + " ");', '    show(n - 1);', '  }', '}'],
  after: ['public static void show(int n)', '{', '  if (n > 0)', '  {', '    show(n - 1);', '    System.out.print(n + " ");', '  }', '}'],
};

/** Each call, print and return, with the stack (oldest call first) at that moment. Exported for tests. */
export function callSteps(id, n0) {
  const steps = [];
  const stack = [];
  let out = '';
  const at = (line, note) => steps.push({ line, note, out: out.trim(), stack: stack.map((f) => ({ ...f })) });
  const fact = (n) => {
    const f = { n, doing: '' };
    stack.push(f);
    at(0, `fact(${n}) starts, with its own n.`);
    if (n <= 1) {
      f.doing = 'returns 1';
      at(4, 'This is the base case. It returns 1 without another call.');
      stack.pop();
      return 1;
    }
    f.doing = `waits for fact(${n - 1})`;
    at(6, `fact(${n}) can’t finish until it knows fact(${n - 1}).`);
    const v = fact(n - 1);
    f.doing = `returns ${n} × ${v} = ${n * v}`;
    at(6, `fact(${n - 1}) returned ${v}, so fact(${n}) returns ${n} × ${v} = ${n * v}.`);
    stack.pop();
    return n * v;
  };
  const show = (n) => {
    const f = { n, doing: '' };
    stack.push(f);
    at(0, `show(${n}) starts, with its own n.`);
    if (n > 0) {
      const print = (line) => { out += `${n} `; f.doing = `printed ${n}`; at(line, `show(${n}) prints ${n}.`); };
      if (id === 'before') print(4);
      f.doing = `${id === 'before' ? `printed ${n}, ` : ''}waits for show(${n - 1})`;
      at(id === 'before' ? 5 : 4, `show(${n}) calls show(${n - 1}) and waits.`);
      show(n - 1);
      if (id === 'after') print(5);
      else { f.doing = 'ends'; at(7, `show(${n - 1}) is finished, so show(${n}) ends too.`); }
    } else {
      f.doing = 'ends';
      at(2, 'This is the base case. n > 0 is false, so nothing happens and the method ends.');
    }
    stack.pop();
  };
  const value = id === 'fact' ? fact(n0) : show(n0);
  at(-1, id === 'fact' ? `Every call has finished. fact(${n0}) is ${value}.` : 'Every call has finished.');
  return steps;
}

export default function RecursionLab({ preset = 'fact' }) {
  const [id, setId] = useState(METHODS.some((m) => m.id === preset) ? preset : 'fact');
  const [n, setN] = useState(3);
  const [i, setI] = useState(0);
  const steps = callSteps(id, n);
  const now = steps[i];
  const last = i === steps.length - 1;
  const calls = steps.filter((s) => s.line === 0).length;
  const name = id === 'fact' ? 'fact' : 'show';
  return (
    <SimCard title="Inside a recursive method">
      <Picker label="Method" list={METHODS} id={id} onPick={(v) => { setId(v); setI(0); }} />
      <CodePane code={CODE[id]} line={now.line} />
      <Slider label={`First call: ${name}(n) with n`} value={n} text={String(n)} min={1} max={5} step={1} onChange={(v) => { setN(v); setI(0); }} />
      <StepBar i={i} n={steps.length} onStep={setI} />
      <p className="mt-2 text-body-sm text-content-primary min-h-[3em]" aria-live="polite">{now.note}</p>
      <p className="text-body-sm text-content-secondary mb-1">Calls that haven’t finished, newest on top</p>
      <div className="flex flex-col-reverse justify-start gap-1" style={{ minHeight: `${(n + (id === 'fact' ? 0 : 1)) * 2.5}rem` }}>
        {now.stack.map((f, k) => (
          <div key={k} className={`flex justify-between gap-3 px-3 py-1.5 rounded border font-mono text-body-sm ${k === now.stack.length - 1 ? 'bg-primary-900/60 border-primary-500 text-content-primary' : 'border-border-strong text-content-secondary'}`}>
            <span>{name}({f.n})</span><span>{f.doing}</span>
          </div>
        ))}
      </div>
      <Readout rows={[...(id === 'fact' ? [] : [['Printed so far', now.out || 'nothing yet']]), ['Calls in total', calls], ['Waiting or running now', now.stack.length]]}>
        <p>{!last ? 'The newest call always finishes first.'
          : id === 'fact' && n === 1 ? 'fact(1) is the base case, so there was only one call.'
            : id === 'fact' ? 'The calls went down to the base case. Then the answers were multiplied on the way back up.'
            : id === 'before' ? 'Printing before the call gives the order in which the calls start.' : 'Printing after the call gives the reverse order, because each call waits for the next one to finish.'}</p>
      </Readout>
    </SimCard>
  );
}
