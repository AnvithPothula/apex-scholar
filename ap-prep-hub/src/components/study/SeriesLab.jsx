import React, { useState } from 'react';

/**
 * Partial sums and Taylor polynomials (AP Calculus BC Unit 10), in two modes.
 * "sums": the dots S₁…S₃₀ of a series either settle or don't, with the error
 * and the alternating-series bound where it applies. "taylor": a Maclaurin
 * polynomial of growing degree laid over its function, with the error at a
 * chosen x. Everything is computed from the terms; nothing is typed in.
 */
export const SERIES = [
  { id: 'geometric', label: '(1/2)ⁿ', eq: 'Σ (1/2)ⁿ from n = 1', a: (n) => 0.5 ** n, sum: 1, test: 'Geometric with ratio 1/2, so it converges. The sum is (1/2) ÷ (1 − 1/2) = 1.' },
  { id: 'harmonic', label: '1/n', eq: 'Σ 1/n from n = 1', a: (n) => 1 / n, sum: null, test: 'The harmonic series: the terms go to 0, but the sums grow without limit. Terms going to 0 is not enough.' },
  { id: 'p2', label: '1/n²', eq: 'Σ 1/n² from n = 1', a: (n) => 1 / (n * n), sum: Math.PI ** 2 / 6, test: 'A p-series with p = 2 > 1, so it converges (to π²/6, which you are not expected to know).' },
  { id: 'altharm', label: '(−1)ⁿ⁺¹/n', eq: 'Σ (−1)ⁿ⁺¹/n from n = 1', a: (n) => (n % 2 ? 1 : -1) / n, sum: Math.LN2, alt: true, test: 'Alternating, with terms shrinking to 0, so it converges (to ln 2). It converges only conditionally, because Σ 1/n diverges.' },
  { id: 'nth', label: 'n/(n+1)', eq: 'Σ n/(n + 1) from n = 1', a: (n) => n / (n + 1), sum: null, test: 'The terms approach 1, not 0, so the nth term test says it diverges.' },
];

export function partialSums(id, n) {
  const s = SERIES.find((q) => q.id === id);
  const out = [];
  let t = 0;
  for (let k = 1; k <= n; k++) out.push((t += s.a(k)));
  return out;
}

// 1/(1 − x) has no value at 1, so those two start inside their interval.
const startX = (id) => (id === 'geo' || id === 'ln' ? 0.5 : 1);
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const odd = (n) => n % 2 === 1;
const sign = (k) => (k % 2 ? -1 : 1);
export const FUNCS = [
  { id: 'sin', label: 'sin x', f: Math.sin, c: (n) => (odd(n) ? sign((n - 1) / 2) / fact(n) : 0), win: [[-7, 7], [-3, 3]], R: 'all real x' },
  { id: 'cos', label: 'cos x', f: Math.cos, c: (n) => (odd(n) ? 0 : sign(n / 2) / fact(n)), win: [[-7, 7], [-3, 3]], R: 'all real x' },
  { id: 'exp', label: 'eˣ', f: Math.exp, c: (n) => 1 / fact(n), win: [[-4, 3], [-2, 12]], R: 'all real x' },
  { id: 'geo', label: '1/(1 − x)', f: (x) => 1 / (1 - x), c: () => 1, win: [[-2, 2], [-4, 8]], pole: 1, R: '−1 < x < 1' },
  { id: 'ln', label: 'ln(1 + x)', f: (x) => Math.log(1 + x), c: (n) => (n ? sign(n + 1) / n : 0), win: [[-2, 3], [-4, 3]], pole: -1, R: '−1 < x ≤ 1' },
];

export function taylorAt(id, degree, x) {
  const { c } = FUNCS.find((q) => q.id === id);
  let s = 0;
  for (let n = degree; n >= 0; n--) s = s * x + c(n); // Horner
  return s;
}

const num = (v, d = 4) => { const r = Number(v.toFixed(d)); return (Object.is(r, -0) ? 0 : r).toLocaleString('en-US', { maximumFractionDigits: d }).replace('-', '−'); };
const small = (v) => (v >= 0.0001 || v === 0 ? num(v) : 'less than 0.0001');
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;
const W = 340, H = 220, N = 30;

function Picker({ label, list, id, onPick }) {
  return (
    <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label={label}>
      {list.map((q) => <button key={q.id} type="button" role="radio" aria-checked={id === q.id} onClick={() => onPick(q.id)} className={btn(id === q.id)}>{q.label}</button>)}
    </div>
  );
}

function Slider({ label, value, text, ...range }) {
  return (
    <label className="block text-body-sm text-content-secondary mt-3">
      <span className="flex justify-between"><span>{label}</span><span className="font-semibold text-content-primary">{text}</span></span>
      <input type="range" value={value} aria-label={label} aria-valuetext={text} className="w-full accent-primary-500" {...range} />
    </label>
  );
}

function Readout({ rows, note }) {
  return (
    <div className="rounded bg-base-800 p-3 mt-3 text-body-sm" aria-live="polite">
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 mb-2">
        {rows.map(([k, v]) => <React.Fragment key={k}><dt className="text-content-secondary">{k}</dt><dd className="font-semibold text-content-primary text-right">{v}</dd></React.Fragment>)}
      </dl>
      <p className="text-content-secondary">{note}</p>
    </div>
  );
}

function Sums() {
  const [id, setId] = useState('harmonic');
  const [n, setN] = useState(5);
  const s = SERIES.find((q) => q.id === id);
  const all = partialSums(id, N);
  const top = Math.max(...all, s.sum ?? 0) * 1.12;
  const X = (k) => 30 + ((k - 1) / (N - 1)) * (W - 44), Y = (v) => H - 22 - (v / top) * (H - 36);
  const S = all[n - 1];
  const rows = [[`Term number ${n}`, num(s.a(n))], [`Partial sum of ${n} term${n === 1 ? '' : 's'}`, num(S)]];
  if (s.sum !== null) rows.push(['Distance from the sum', small(Math.abs(s.sum - S))]);
  if (s.alt) rows.push(['Error bound: size of the next term', num(Math.abs(s.a(n + 1)))]);
  return (
    <>
      <Picker label="Series" list={SERIES} id={id} onPick={setId} />
      <p className="text-body-sm text-content-primary font-semibold text-center mb-2">{s.eq}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block" role="img" aria-label={`Partial sums of ${s.eq}: after ${n} terms the sum is ${num(S)}`}>
        <line x1="30" y1={Y(0)} x2={W - 8} y2={Y(0)} className="stroke-content-muted" />
        <line x1="30" y1="8" x2="30" y2={Y(0)} className="stroke-content-muted" />
        {s.sum !== null && <><line x1="30" y1={Y(s.sum)} x2={W - 8} y2={Y(s.sum)} className="stroke-warning-400" strokeDasharray="5 4" /><text x={W - 10} y={Y(0) - 8} textAnchor="end" fontSize="11" className="fill-warning-400">dashed line: the sum, {Number.isInteger(s.sum) ? '' : '≈ '}{num(s.sum)}</text></>}
        {all.map((v, i) => <circle key={i} cx={X(i + 1)} cy={Y(v)} r={i + 1 === n ? 5 : 3} className={i + 1 === n ? 'fill-warning-400' : i < n ? 'fill-primary-400' : 'fill-border-strong'} />)}
        {[1, 10, 20, 30].map((k) => <text key={k} x={X(k)} y={H - 6} textAnchor="middle" fontSize="11" className="fill-content-muted">{k}</text>)}
        <text x="26" y={Y(0) + 3} textAnchor="end" fontSize="11" className="fill-content-muted">0</text>
        <text x="26" y={Y(top / 1.12) + 4} textAnchor="end" fontSize="11" className="fill-content-muted">{num(top / 1.12, 1)}</text>
      </svg>
      <Slider label="Number of terms n" value={n} text={String(n)} min="1" max={N} step="1" onChange={(e) => setN(Number(e.target.value))} />
      <Readout rows={rows} note={s.test} />
    </>
  );
}

function Taylor({ start }) {
  const [id, setId] = useState(FUNCS.some((q) => q.id === start) ? start : 'sin');
  const [deg, setDeg] = useState(3);
  const [x, setX] = useState(startX(id));
  const q = FUNCS.find((k) => k.id === id);
  const [[x0, x1], [y0, y1]] = q.win;
  const X = (v) => ((v - x0) / (x1 - x0)) * W, Y = (v) => H - ((v - y0) / (y1 - y0)) * H;
  // One pen stroke per stretch that stays near the window, so a pole never draws a vertical line.
  const path = (g) => {
    let d = '', down = false;
    for (let i = 0; i <= 280; i++) {
      const v = x0 + ((x1 - x0) * i) / 280, y = g(v), pad = y1 - y0;
      if (!Number.isFinite(y) || y > y1 + pad || y < y0 - pad) { down = false; continue; }
      d += `${down ? 'L' : 'M'}${X(v).toFixed(1)},${Y(y).toFixed(1)}`;
      down = true;
    }
    return d;
  };
  const real = q.f(x), est = taylorAt(id, deg, x), ok = Number.isFinite(real);
  const inside = q.R === 'all real x' || (id === 'geo' ? Math.abs(x) < 1 : x > -1 && x <= 1);
  const pick = (next) => { setId(next); setX(startX(next)); };
  const note = !ok ? `The function isn’t defined at x = ${num(x, 2)}, so there is nothing to approximate.`
    : inside ? `x = ${num(x, 2)} is inside the interval of convergence (${q.R}). Raise the degree and the error shrinks toward 0${Math.abs(x) > 2 ? ', though far from 0 it can grow first' : ''}.`
      : `x = ${num(x, 2)} is outside the interval of convergence (${q.R}). Raising the degree makes the error worse, even though the function exists there.`;
  return (
    <>
      <Picker label="Function" list={FUNCS} id={id} onPick={pick} />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block" role="img" aria-label={`${q.label} and its degree ${deg} Maclaurin polynomial`}>
        <defs><clipPath id="taylor-clip"><rect x="0" y="0" width={W} height={H} /></clipPath></defs>
        <g clipPath="url(#taylor-clip)">
          <line x1="0" y1={Y(0)} x2={W} y2={Y(0)} className="stroke-content-muted" />
          <line x1={X(0)} y1="0" x2={X(0)} y2={H} className="stroke-content-muted" />
          {q.pole !== undefined && <line x1={X(q.pole)} y1="0" x2={X(q.pole)} y2={H} className="stroke-content-muted" strokeDasharray="3 4" />}
          <path d={path(q.f)} fill="none" className="stroke-content-primary" strokeWidth="2" />
          <path d={path((v) => taylorAt(id, deg, v))} fill="none" className="stroke-primary-400" strokeWidth="2.5" />
          {ok && <line x1={X(x)} y1={Y(real)} x2={X(x)} y2={Y(est)} className="stroke-warning-400" strokeWidth="2" />}
          {ok && <circle cx={X(x)} cy={Y(real)} r="4" className="fill-content-primary" />}
          <circle cx={X(x)} cy={Y(est)} r="4" className="fill-primary-400" />
        </g>
      </svg>
      <p className="flex justify-center gap-4 text-caption text-content-secondary mt-1">
        <span><span className="inline-block w-4 h-0.5 bg-content-primary align-middle mr-1" />{q.label}</span>
        <span><span className="inline-block w-4 h-0.5 bg-primary-400 align-middle mr-1" />polynomial</span>
      </p>
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Slider label="Degree" value={deg} text={String(deg)} min="0" max="12" step="1" onChange={(e) => setDeg(Number(e.target.value))} />
        <Slider label="Compare at x" value={x} text={num(x, 2)} min={x0} max={x1} step="0.1" onChange={(e) => setX(Math.round(Number(e.target.value) * 10) / 10)} />
      </div>
      <Readout rows={[['Function value', ok ? num(real) : 'undefined'], ['Polynomial value', num(est)], ['Error', ok ? small(Math.abs(real - est)) : '–']]} note={note} />
    </>
  );
}

export default function SeriesLab({ preset = 'sums' }) {
  const [mode, setMode] = useState(preset === 'sums' ? 'sums' : 'taylor');
  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · infinite series</p>
      <Picker label="Mode" list={[{ id: 'sums', label: 'Partial sums' }, { id: 'taylor', label: 'Taylor polynomials' }]} id={mode} onPick={setMode} />
      {mode === 'sums' ? <Sums /> : <Taylor start={preset} />}
    </div>
  );
}
