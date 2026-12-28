import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

/** Linux file permissions and chmod (AP Cybersecurity 5.2.D). Original to Apex. A mode is three digits, owner, group, others: read 4, write 2, execute 1. */
export const WHO = [['u', 'Owner (ana)'], ['g', 'Group (team)'], ['o', 'Others']];
export const BITS = [['r', 'Read', 4], ['w', 'Write', 2], ['x', 'Execute', 1]];
/** [7, 5, 0] → 'rwxr-x---' */
export const letters = (mode) => mode.map((n) => BITS.map(([c, , v]) => (n & v ? c : '-')).join('')).join('');
/** The symbolic chmod that turns one mode into another, such as 'g-w,o-rw'; '' if nothing changes. */
export const symbolic = (from, to) => WHO.flatMap(([w], i) => [['+', to[i] & ~from[i]], ['-', from[i] & ~to[i]]]
  .filter(([, n]) => n).map(([sign, n]) => w + sign + BITS.filter(([, , v]) => n & v).map(([c]) => c).join(''))).join(',');
export const FILES = [
  { name: 'payroll.csv', start: [6, 6, 6], goal: [6, 4, 0], ask: 'Ana edits this file. Her team may read it. Nobody else may see it.' },
  { name: 'backup.sh', start: [7, 7, 7], goal: [7, 5, 0], ask: 'Ana can read, change and run this program. Her team can read and run it. Nobody else has access.' },
  { name: 'private.pem', start: [6, 4, 4], goal: [6, 0, 0], ask: 'This is Ana’s private key. Only she may read and change it.' },
  { name: 'menu.txt', start: [6, 0, 0], goal: [6, 4, 4], ask: 'Everyone may read the lunch menu. Only Ana may change it.' },
];
/** What breaks least privilege, or stops the work, compared with the goal. */
export function problems(mode, goal) {
  const names = ['Ana', 'The team', 'Others'];
  const list = (n) => BITS.filter(([, , v]) => n & v).map(([, name]) => name.toLowerCase()).join(' and ');
  return goal.flatMap((g, i) => [
    ...(mode[i] & ~g ? [`${names[i]} can ${list(mode[i] & ~g)}, which is more access than needed.`] : []),
    ...(g & ~mode[i] ? [`${names[i]} can’t ${list(g & ~mode[i]).replace('and', 'or')} yet.`] : []),
  ]);
}

export default function PermissionLab() {
  const [i, setI] = useState(0);
  const [mode, setMode] = useState(FILES[0].start);
  const [done, setDone] = useState([]);
  const f = FILES[i];
  const wrong = problems(mode, f.goal);
  const open = (n) => { setI(n); setMode(FILES[n].start); };
  const flip = (w, v) => {
    const next = mode.map((n, k) => (k === w ? n ^ v : n));
    setMode(next);
    if (!problems(next, f.goal).length) setDone((d) => [...new Set([...d, i])]);
  };
  const change = symbolic(f.start, mode);
  return (
    <SimCard title="Set the permissions">
      <Picker label="File" list={FILES.map((x, n) => ({ id: n, label: `${x.name}${done.includes(n) ? ' ✓' : ''}` }))} id={i} onPick={open} />
      <p className="mb-3 text-body-sm text-content-primary">{f.ask}</p>
      <p className="mb-3 overflow-hidden break-words rounded-md border border-border bg-base-900 px-3 py-2 font-mono text-body-sm text-content-primary">-{letters(mode)} ana team {f.name}</p>
      <div className="space-y-2">
        {WHO.map(([w, name], k) => (
          <div key={w} role="group" aria-label={name} className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-2">
            <span className="w-full text-body-sm text-content-secondary wide:w-32">{name}</span>
            {BITS.map(([c, label, v]) => <button key={c} type="button" aria-pressed={!!(mode[k] & v)} onClick={() => flip(k, v)} className={btn(!!(mode[k] & v))}>{label} {v}</button>)}
            <span className="ml-auto font-mono text-body-sm text-content-primary" aria-label={`Total ${mode[k]}`}>= {mode[k]}</span>
          </div>
        ))}
      </div>
      <Readout rows={[['Numbers', <span key="n" className="font-mono">chmod {mode.join('')} {f.name}</span>], ['Letters', change ? <span key="l" className="break-words font-mono">chmod {change} {f.name}</span> : 'no change yet'], ['Solved', `${done.length} of ${FILES.length}`]]}>
        {wrong.length ? wrong.map((t) => <p key={t}>{t}</p>) : <p><span className="font-semibold text-success-400">Correct.</span> Everyone has exactly the access they need and no more. That is least privilege.</p>}
      </Readout>
    </SimCard>
  );
}
