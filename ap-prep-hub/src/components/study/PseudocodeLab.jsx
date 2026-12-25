import React, { useMemo, useState } from 'react';
import { btn, Picker, SimCard } from './plot';
import { PROGRAMS, runProgram, show } from './pseudocode';

const action = 'px-3 py-1.5 rounded-md text-body-sm border border-border-strong text-content-primary disabled:opacity-40';
const CELL = 44;

function RobotGrid({ grid, robot }) {
  const w = grid[0].length * CELL;
  const h = grid.length * CELL;
  return (
    <svg viewBox={`-1 -1 ${w + 2} ${h + 2}`} className="w-full max-w-[16rem] mx-auto block" role="img"
      aria-label={`Robot at row ${robot.y + 1}, column ${robot.x + 1}, facing ${['up', 'right', 'down', 'left'][robot.dir]}`}>
      {grid.flatMap((row, y) => [...row].map((c, x) => (
        <g key={`${x},${y}`}>
          <rect x={x * CELL} y={y * CELL} width={CELL} height={CELL} className={`stroke-border-strong ${c === '#' ? 'fill-content-disabled' : 'fill-base-900'}`} />
          {c === 'G' && <text x={(x + 0.5) * CELL} y={(y + 0.5) * CELL + 5} textAnchor="middle" fontSize="13" className="fill-success-400 font-semibold">Goal</text>}
        </g>
      )))}
      <path d="M0 -14 L11 12 L0 6 L-11 12 Z" className="fill-primary-500 stroke-base-950" strokeWidth="1.5"
        transform={`translate(${(robot.x + 0.5) * CELL} ${(robot.y + 0.5) * CELL}) rotate(${robot.dir * 90})`} />
    </svg>
  );
}

/**
 * Runs the pseudocode from the AP CSP exam reference sheet one step at a time,
 * showing the line, every variable, the output and (for robot programs) the
 * grid. Students can edit any program. `preset` picks a set from PROGRAMS.
 */
export default function PseudocodeLab({ preset = 'basics' }) {
  const list = PROGRAMS[preset] || PROGRAMS.basics;
  const [pick, setPick] = useState(0);
  const [code, setCode] = useState(list[0].code);
  const [editing, setEditing] = useState(false);
  const [n, setN] = useState(0); // steps run so far
  const [seed, setSeed] = useState(0);
  const { grid } = list[pick];
  // seed is a dependency so "Run again" draws new random numbers.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useMemo(() => runProgram(code, { grid }), [code, grid, seed]);
  const at = Math.min(n, run.steps.length);
  const step = run.steps[at - 1];
  const done = at === run.steps.length;
  const error = done ? run.error : null;
  const choose = (i) => { setPick(i); setCode(list[i].code); setN(0); setEditing(false); };
  const lines = code.split('\n');
  const current = error ? error.line : step?.line;

  return (
    <SimCard title="Step through pseudocode">
      <Picker label="Program" list={list.map((p, i) => ({ id: i, label: p.title }))} id={pick} onPick={choose} />
      {editing ? (
        <>
          <textarea value={code} onChange={(e) => { setCode(e.target.value); setN(0); }} rows={Math.min(lines.length + 1, 22)} aria-label="Pseudocode"
            spellCheck={false} autoCapitalize="off" autoCorrect="off"
            className="w-full p-3 rounded bg-base-900 border border-border-strong font-mono text-body-sm text-content-primary" />
          <p className="text-caption text-content-muted mt-1">Type &lt;- for ←, and &lt;=, &gt;= or != for ≤, ≥ or ≠.</p>
        </>
      ) : (
        <ol className="p-2 rounded bg-base-900 border border-border-subtle font-mono text-body-sm text-content-primary" aria-label="Program">
          {lines.map((t, i) => (
            <li key={i} aria-current={current === i + 1 ? 'step' : undefined}
              className={`flex gap-3 px-1.5 rounded ${current === i + 1 ? (error ? 'bg-error-900' : 'bg-accent-900') : ''}`}>
              <span className="w-5 shrink-0 text-right text-content-muted select-none">{i + 1}</span>
              <span className="whitespace-pre-wrap break-words min-w-0">{t || ' '}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="flex flex-wrap gap-2 mt-3">
        <button type="button" className={action} disabled={at === 0} onClick={() => setN(at - 1)}>Back</button>
        <button type="button" className={action} disabled={done} onClick={() => { setEditing(false); setN(at + 1); }}>Next step</button>
        <button type="button" className={action} disabled={done} onClick={() => { setEditing(false); setN(run.steps.length); }}>Run to the end</button>
        <button type="button" className={action} disabled={at === 0} onClick={() => { setSeed(seed + 1); setN(0); }}>Start over</button>
        <button type="button" className={btn(editing)} aria-pressed={editing} onClick={() => setEditing(!editing)}>{editing ? 'Done editing' : 'Edit code'}</button>
      </div>

      <div className="rounded bg-base-800 p-3 mt-3 text-body-sm" aria-live="polite">
        <p className={error ? 'text-error-400' : 'text-content-primary'}>
          {error ? `Line ${error.line}: ${error.message}.`
            : run.capped && done ? 'Stopped after 400 steps. This is probably an infinite loop: does the condition ever become true?'
              : step ? `Step ${at}, line ${step.line}: ${step.note}.${done ? ' The program ends.' : ''}`
                : 'Predict what the program displays. Then press Next step.'}
        </p>
      </div>

      <div className={grid ? 'grid wide:grid-cols-2 gap-3 mt-3 items-start' : 'mt-3'}>
        {grid && <RobotGrid grid={grid} robot={step ? step.robot : run.start} />}
        <div className="space-y-3">
          {(!grid || step?.vars.length > 0) && (
            <div>
              <p className="text-body-sm text-content-secondary mb-1">Variables{step?.frame ? ` (inside ${step.frame})` : ''}</p>
              {step?.vars.length ? (
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-body-sm">
                  {step.vars.map(([k, v], i) => (
                    <React.Fragment key={`${k}${i}`}><dt className="text-content-secondary">{k}</dt><dd className="text-content-primary break-words min-w-0">{show(v, true)}</dd></React.Fragment>
                  ))}
                </dl>
              ) : <p className="text-body-sm text-content-muted">None</p>}
            </div>
          )}
          {!grid && (
            <div>
              <p className="text-body-sm text-content-secondary mb-1">Displayed</p>
              <p className="font-mono text-body-sm text-content-primary p-2 rounded bg-base-900 min-h-9 break-words">{step?.out}</p>
            </div>
          )}
        </div>
      </div>
    </SimCard>
  );
}
