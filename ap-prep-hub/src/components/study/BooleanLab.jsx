import React, { useState } from 'react';

export const EXPRESSIONS = [
  '!(a && b)', '!a || !b', '!a && !b', '!(a || b)', 'a && b', 'a || b',
  'a && !b', '!(!a || b)', 'a || b && c', '(a || b) && c', 'a || (b && c)',
];

/**
 * Evaluates a Java boolean expression over a, b and c with !, && and || and
 * parentheses, using Java precedence (! then && then ||). Exported for tests.
 */
export function evalBool(expr, env) {
  const toks = expr.match(/&&|\|\||[!()abc]/g) || [];
  let i = 0;
  const atom = () => {
    const t = toks[i++];
    if (t === '!') return !atom();
    if (t === '(') { const v = or(); i += 1; return v; }
    return Boolean(env[t]);
  };
  const and = () => { let v = atom(); while (toks[i] === '&&') { i += 1; const r = atom(); v = v && r; } return v; };
  const or = () => { let v = and(); while (toks[i] === '||') { i += 1; const r = and(); v = v || r; } return v; };
  return or();
}

/** Every combination of the variables either expression uses, with both results. Exported for tests. */
export function truthTable(e1, e2) {
  const vars = ['a', 'b', 'c'].filter((v) => e1.includes(v) || e2.includes(v));
  const rows = [];
  for (let m = 0; m < 2 ** vars.length; m += 1) {
    const env = Object.fromEntries(vars.map((v, k) => [v, !((m >> (vars.length - 1 - k)) & 1)]));
    const x = evalBool(e1, env);
    const y = evalBool(e2, env);
    rows.push({ env, x, y, same: x === y });
  }
  return { vars, rows, equivalent: rows.every((r) => r.same) };
}

/**
 * x != 0 && 10 / x > 2, and the same test with the operands swapped, as Java
 * runs them: int division, and && skips its right side when the left is false.
 * Exported for tests.
 */
export function shortCircuit(x) {
  const right = () => Math.trunc(10 / x) > 2;
  return {
    safe: x !== 0 ? { value: String(right()), skipped: false } : { value: 'false', skipped: true },
    swapped: x === 0 ? { value: 'ArithmeticException', skipped: false } : { value: String(right()), skipped: false },
  };
}

const sel = 'bg-base-800 border border-border-strong rounded px-2 py-1 font-mono text-content-primary max-w-full';

/**
 * Truth tables for two Boolean expressions (are they equivalent? De Morgan's
 * law, precedence of && over ||) and a short-circuit demo with int division.
 */
export default function BooleanLab() {
  const [e1, setE1] = useState('!(a && b)');
  const [e2, setE2] = useState('!a || !b');
  const [x, setX] = useState(0);
  const t = truthTable(e1, e2);
  const sc = shortCircuit(x);
  const diff = t.rows.filter((r) => !r.same).length;
  const pick = (v, set, label) => (
    <select value={v} onChange={(e) => set(e.target.value)} className={sel} aria-label={label}>
      {EXPRESSIONS.map((e) => <option key={e} value={e}>{e}</option>)}
    </select>
  );
  const cell = (b) => <span className={b ? 'text-content-primary' : 'text-content-muted'}>{String(b)}</span>;

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Boolean expressions</p>
      <div className="space-y-2 text-body-sm text-content-primary">
        <label className="flex flex-wrap items-center gap-2"><span className="font-semibold">A:</span>{pick(e1, setE1, 'Expression A')}</label>
        <label className="flex flex-wrap items-center gap-2"><span className="font-semibold">B:</span>{pick(e2, setE2, 'Expression B')}</label>
      </div>
      <table className="w-full mt-3 text-body-sm font-mono text-center">
        <thead>
          <tr className="text-content-muted">
            {t.vars.map((v) => <th key={v} className="font-normal pb-1 border-b border-border-subtle">{v}</th>)}
            <th className="font-normal pb-1 border-b border-border-subtle">A</th>
            <th className="font-normal pb-1 border-b border-border-subtle">B</th>
            <th className="font-normal pb-1 border-b border-border-subtle"><span className="sr-only">Same?</span></th>
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i} className={r.same ? '' : 'bg-error-900/40'}>
              {t.vars.map((v) => <td key={v} className="py-0.5">{cell(r.env[v])}</td>)}
              <td className="py-0.5 font-semibold">{cell(r.x)}</td>
              <td className="py-0.5 font-semibold">{cell(r.y)}</td>
              <td className="py-0.5" aria-label={r.same ? 'same' : 'different'}>{r.same ? <span className="text-success-400">=</span> : <span className="text-error-400">≠</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-body-sm" aria-live="polite">
        {t.equivalent
          ? <span className="text-success-400">Equivalent: A and B match in all {t.rows.length} rows.</span>
          : <span className="text-error-400">Not equivalent: they differ in {diff} of {t.rows.length} rows (highlighted).</span>}
      </p>

      <div className="mt-4 pt-3 border-t border-border-subtle">
        <p className="text-body-sm text-content-secondary mb-2">Short-circuit: && stops when its left side is false.</p>
        <label className="block text-body-sm text-content-primary">int x = <strong className="font-mono">{x}</strong>
          <input type="range" min="-2" max="5" value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-primary-500" aria-label="x" />
        </label>
        <dl className="mt-2 text-body-sm font-mono space-y-1.5" aria-live="polite">
          <div className="flex flex-wrap justify-between gap-x-3">
            <dt className="text-content-secondary">x != 0 &amp;&amp; 10 / x &gt; 2</dt>
            <dd className="text-content-primary">{sc.safe.value}{sc.safe.skipped && <span className="text-content-muted"> (10 / x never runs)</span>}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-3">
            <dt className="text-content-secondary">10 / x &gt; 2 &amp;&amp; x != 0</dt>
            <dd className={sc.swapped.value === 'ArithmeticException' ? 'text-error-400' : 'text-content-primary'}>{sc.swapped.value}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
