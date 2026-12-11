import React, { useMemo, useState } from 'react';

const CAP = 12; // condition checks before we call it an infinite loop
const STEP = { 'i++': 1, 'i += 2': 2, 'i += 3': 3, 'i--': -1 };
export const PRESETS = {
  for: 'Counting loop (for)',
  digits: 'Digit sum (while)',
  reverse: 'Reverse a string (for)',
  nested: 'Nested loops',
};
export const DEFAULTS = { start: 0, end: 5, op: '<', update: 'i++', n: 4071, s: 'stressed', rows: 4, inner: 'r' };

/**
 * Runs one of the preset AP loops the way Java would and records a trace row
 * at every check of the loop condition (values as they are at that check).
 * Returns { code, columns, rows: [{ cells, cond }], output, checks, runs, infinite }.
 * Exported for tests.
 */
export function traceLoop(preset, p) {
  const rows = [];
  let output = '';
  if (preset === 'for') {
    const cond = (i) => (p.op === '<' ? i < p.end : i <= p.end);
    const code = `for (int i = ${p.start}; i ${p.op} ${p.end}; ${p.update})\n{\n  System.out.print(i + " ");\n}`;
    for (let i = p.start; rows.length < CAP; i += STEP[p.update]) {
      const c = cond(i);
      rows.push({ cells: [i, String(c)], cond: c });
      if (!c) break;
      output += `${i} `;
    }
    return finish(code, ['i', `i ${p.op} ${p.end}`], rows, output.trim(), 'loop body');
  }
  if (preset === 'digits') {
    const code = `int n = ${p.n};\nint sum = 0;\nwhile (n > 0)\n{\n  sum += n % 10;\n  n /= 10;\n}\nSystem.out.println(sum);`;
    let n = p.n;
    let sum = 0;
    for (;;) {
      const c = n > 0;
      rows.push({ cells: [n, sum, String(c)], cond: c });
      if (!c) break;
      sum += n % 10;
      n = Math.trunc(n / 10);
    }
    return finish(code, ['n', 'sum', 'n > 0'], rows, String(sum), 'loop body');
  }
  if (preset === 'reverse') {
    const code = `String s = "${p.s}";\nString rev = "";\nfor (int i = s.length() - 1; i >= 0; i--)\n{\n  rev += s.substring(i, i + 1);\n}\nSystem.out.println(rev);`;
    let rev = '';
    for (let i = p.s.length - 1; ; i -= 1) {
      const c = i >= 0;
      rows.push({ cells: [i, `"${rev}"`, String(c)], cond: c });
      if (!c) break;
      rev += p.s.slice(i, i + 1);
    }
    return finish(code, ['i', 'rev', 'i >= 0'], rows, rev, 'loop body');
  }
  // nested: a triangle (c <= r) or a square (c <= n) of stars
  const bound = p.inner === 'r' ? 'r' : String(p.rows);
  const code = `for (int r = 1; r <= ${p.rows}; r++)\n{\n  for (int c = 1; c <= ${bound}; c++)\n  {\n    System.out.print("*");\n  }\n  System.out.println();\n}`;
  let stars = 0;
  for (let r = 1; ; r += 1) {
    const c = r <= p.rows;
    const k = c ? (p.inner === 'r' ? r : p.rows) : 0;
    rows.push({ cells: [r, String(c), c ? '*'.repeat(k) : ''], cond: c });
    if (!c) break;
    stars += k;
    output += `${'*'.repeat(k)}\n`;
  }
  return { ...finish(code, ['r', `r <= ${p.rows}`, 'prints'], rows, output.trimEnd(), 'outer body'), stars };
}

function finish(code, columns, rows, output, bodyName) {
  const infinite = rows.length >= CAP && rows[rows.length - 1].cond;
  return { code, columns, rows, output, checks: rows.length, runs: rows.filter((r) => r.cond).length, infinite, bodyName };
}

const sel = 'bg-base-800 border border-border-strong rounded px-2 py-1 text-content-primary';

/**
 * Trace a loop one condition check at a time, the way the exam asks you to:
 * pick a preset AP loop, change its numbers, then reveal the trace table row
 * by row (predict first) and see the output and how many times each part ran.
 */
export default function LoopTracer({ preset: initial = 'for' }) {
  const [preset, setPreset] = useState(PRESETS[initial] ? initial : 'for');
  const [p, setP] = useState(DEFAULTS);
  const [shown, setShown] = useState(1);
  const t = useMemo(() => traceLoop(preset, p), [preset, p]);
  const set = (k, v) => { setP((cur) => ({ ...cur, [k]: v })); setShown(1); };
  const n = Math.min(shown, t.rows.length);
  const done = n === t.rows.length;
  const partial = t.rows.slice(0, n);

  // Output so far: for the one-loop presets, what has printed by the last revealed check.
  const outSoFar = preset === 'for'
    ? partial.filter((r) => r.cond).map((r) => r.cells[0]).join(' ')
    : preset === 'nested' ? partial.filter((r) => r.cond).map((r) => r.cells[2]).join('\n') : done ? t.output : '';

  const range = (k, label, min, max) => (
    <label className="block text-body-sm text-content-primary">{label} = <strong className="font-mono">{p[k]}</strong>
      <input type="range" min={min} max={max} value={p[k]} onChange={(e) => set(k, Number(e.target.value))}
        className="w-full accent-primary-500" aria-label={label} />
    </label>
  );

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Loop tracer</p>
      <label className="block text-body-sm text-content-primary">Loop
        <select value={preset} onChange={(e) => { setPreset(e.target.value); setShown(1); }} className={`ml-2 ${sel}`} aria-label="Loop to trace">
          {Object.entries(PRESETS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>

      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        {preset === 'for' && (<>
          {range('start', 'start', 0, 6)}
          {range('end', 'bound', 0, 10)}
          <label className="block text-body-sm text-content-primary">condition
            <select value={p.op} onChange={(e) => set('op', e.target.value)} className={`ml-2 font-mono ${sel}`} aria-label="Comparison">
              <option value="<">i &lt; bound</option><option value="<=">i &lt;= bound</option>
            </select>
          </label>
          <label className="block text-body-sm text-content-primary">update
            <select value={p.update} onChange={(e) => set('update', e.target.value)} className={`ml-2 font-mono ${sel}`} aria-label="Update">
              {Object.keys(STEP).map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </label>
        </>)}
        {preset === 'digits' && (
          <label className="block text-body-sm text-content-primary">n =
            <input type="number" inputMode="numeric" min="0" max="99999" value={p.n} aria-label="Starting n"
              onChange={(e) => set('n', Math.max(0, Math.min(99999, Math.trunc(Number(e.target.value) || 0))))}
              className={`ml-2 w-28 font-mono ${sel}`} />
          </label>
        )}
        {preset === 'reverse' && (
          <label className="block text-body-sm text-content-primary">s =
            <input value={p.s} maxLength={10} onChange={(e) => set('s', e.target.value)} aria-label="String to reverse"
              className={`ml-2 w-36 font-mono ${sel}`} />
          </label>
        )}
        {preset === 'nested' && (<>
          {range('rows', 'n (rows)', 1, 6)}
          <label className="block text-body-sm text-content-primary">inner loop runs to
            <select value={p.inner} onChange={(e) => set('inner', e.target.value)} className={`ml-2 font-mono ${sel}`} aria-label="Inner loop bound">
              <option value="r">c &lt;= r</option><option value="n">c &lt;= n</option>
            </select>
          </label>
        </>)}
      </div>

      <pre className="mt-3 p-3 rounded bg-base-900 border border-border-subtle text-body-sm font-mono text-content-primary whitespace-pre-wrap">{t.code}</pre>

      <p className="text-caption text-content-muted mt-3">Each row is one check of the {preset === 'nested' ? 'outer ' : ''}loop condition, with the values at that moment. A true check runs the body once.</p>
      <table className="w-full mt-1 text-body-sm font-mono" aria-live="polite">
        <thead>
          <tr className="text-content-muted text-left">
            {t.columns.map((c) => <th key={c} className="font-normal pr-3 pb-1 border-b border-border-subtle">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {partial.map((r, i) => (
            <tr key={i} className={r.cond ? 'text-content-primary' : 'text-warning-400'}>
              {r.cells.map((c, j) => <td key={j} className="pr-3 py-0.5 break-all">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-wrap gap-2 mt-3">
        <button type="button" disabled={done} onClick={() => setShown(n + 1)}
          className="px-3 py-1.5 rounded border border-primary-500/60 text-primary-400 text-body-sm disabled:opacity-40">Next check</button>
        <button type="button" disabled={done} onClick={() => setShown(t.rows.length)}
          className="px-3 py-1.5 rounded border border-border-strong text-content-secondary text-body-sm disabled:opacity-40">Show all</button>
        <button type="button" disabled={n === 1} onClick={() => setShown(1)}
          className="px-3 py-1.5 rounded border border-border-strong text-content-secondary text-body-sm disabled:opacity-40">Start over</button>
      </div>

      <div className="mt-3 text-body-sm">
        <p className="text-content-secondary">Output{done ? '' : ' so far'}:</p>
        <pre className="font-mono text-content-primary whitespace-pre-wrap min-h-[1.5em]">{outSoFar || ' '}</pre>
      </div>
      {done && (
        <p className="mt-2 text-body-sm text-content-secondary" aria-live="polite">
          {t.infinite
            ? <span className="text-error-400">Still true after {CAP} checks. The update moves i away from the bound, so the condition never turns false: an infinite loop. (Real Java would stop only after about 2 billion passes, when int overflow wraps i around.)</span>
            : preset === 'nested'
              ? <>Outer condition checked <strong className="text-content-primary">{t.checks}</strong> {t.checks === 1 ? 'time' : 'times'}; <code>print("*")</code> ran <strong className="text-content-primary">{t.stars}</strong> {t.stars === 1 ? 'time' : 'times'}.</>
              : <>Condition checked <strong className="text-content-primary">{t.checks}</strong> {t.checks === 1 ? 'time' : 'times'}; the {t.bodyName} ran <strong className="text-content-primary">{t.runs}</strong> {t.runs === 1 ? 'time' : 'times'}.</>}
        </p>
      )}
    </div>
  );
}
