import React, { useState } from 'react';
import { AxisNumbers, Grid, Picker, Readout, Slider, makePlot, plain, rich, tex, usePlay, SimTitle } from './plot';
import { ticks } from '../tutors/GraphWidget';

/**
 * Partial sums and Taylor polynomials (AP Calculus BC Unit 10), in two modes.
 * "sums": the dots S₁…S₃₀ of a series either settle or don't, with the error
 * and the alternating-series bound where it applies. "taylor": a Maclaurin
 * polynomial of growing degree laid over its function, with the error at a
 * chosen x. Everything is computed from the terms; nothing is typed in.
 */
const sum = (term) => tex`\(\displaystyle\sum_{n=1}^{\infty} ${term}\)`;
export const SERIES = [
  { id: 'geometric', label: tex`\(\left(\frac{1}{2}\right)^n\)`, eq: sum(tex`\left(\frac{1}{2}\right)^n`), a: (n) => 0.5 ** n, sum: 1, test: tex`Geometric with ratio \(\frac{1}{2}\), so it converges. The sum is \(\frac{1}{2} \div \left(1 - \frac{1}{2}\right) = 1\).` },
  { id: 'harmonic', label: tex`\(\frac{1}{n}\)`, eq: sum(tex`\frac{1}{n}`), a: (n) => 1 / n, sum: null, test: 'The harmonic series: the terms go to 0, but the sums grow without limit. Terms going to 0 is not enough.' },
  { id: 'p2', label: tex`\(\frac{1}{n^2}\)`, eq: sum(tex`\frac{1}{n^2}`), a: (n) => 1 / (n * n), sum: Math.PI ** 2 / 6, test: tex`A \(p\)-series with \(p = 2 > 1\), so it converges (to \(\frac{\pi^2}{6}\), which you are not expected to know).` },
  { id: 'altharm', label: tex`\(\frac{(-1)^{n+1}}{n}\)`, eq: sum(tex`\frac{(-1)^{n+1}}{n}`), a: (n) => (n % 2 ? 1 : -1) / n, sum: Math.LN2, alt: true, test: tex`Alternating, with terms shrinking to 0, so it converges (to \(\ln 2\)). It converges only conditionally, because \(\sum \frac{1}{n}\) diverges.` },
  { id: 'nth', label: tex`\(\frac{n}{n + 1}\)`, eq: sum(tex`\frac{n}{n + 1}`), a: (n) => n / (n + 1), sum: null, test: tex`The terms approach 1, not 0, so the \(n\)th term test says it diverges.` },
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
const ALL = tex`all real \(x\)`;
export const FUNCS = [
  { id: 'sin', label: tex`\(\sin x\)`, f: Math.sin, c: (n) => (odd(n) ? sign((n - 1) / 2) / fact(n) : 0), win: [[-7, 7], [-3, 3]], R: ALL },
  { id: 'cos', label: tex`\(\cos x\)`, f: Math.cos, c: (n) => (odd(n) ? 0 : sign(n / 2) / fact(n)), win: [[-7, 7], [-3, 3]], R: ALL },
  { id: 'exp', label: tex`\(e^x\)`, f: Math.exp, c: (n) => 1 / fact(n), win: [[-4, 3], [-2, 12]], R: ALL },
  { id: 'geo', label: tex`\(\frac{1}{1 - x}\)`, f: (x) => 1 / (1 - x), c: () => 1, win: [[-2, 2], [-4, 8]], pole: 1, R: tex`\(-1 < x < 1\)` },
  { id: 'ln', label: tex`\(\ln(1 + x)\)`, f: (x) => Math.log(1 + x), c: (n) => (n ? sign(n + 1) / n : 0), win: [[-2, 3], [-4, 3]], pole: -1, R: tex`\(-1 < x \le 1\)` },
];

export function taylorAt(id, degree, x) {
  const { c } = FUNCS.find((q) => q.id === id);
  let s = 0;
  for (let n = degree; n >= 0; n--) s = s * x + c(n); // Horner
  return s;
}

const num = (v, d = 4) => { const r = Number(v.toFixed(d)); return (Object.is(r, -0) ? 0 : r).toLocaleString('en-US', { maximumFractionDigits: d }).replace('-', '−'); };
const small = (v) => (v >= 0.0001 || v === 0 ? num(v) : 'less than 0.0001');
const W = 340, H = 220, N = 30;

function Sums() {
  const [id, setId] = useState('harmonic');
  const [n, setN] = useState(5);
  const s = SERIES.find((q) => q.id === id);
  const all = partialSums(id, N);
  const top = Math.max(...all, s.sum ?? 0) * 1.12;
  const X = (k) => 30 + ((k - 1) / (N - 1)) * (W - 44), Y = (v) => H - 22 - (v / top) * (H - 36);
  const S = all[n - 1];
  const play = usePlay(n, (v) => setN(Math.round(v)), { min: 1, max: N, seconds: 8 });
  const rows = [[`Term number ${n}`, num(s.a(n))], [`Partial sum of ${n} term${n === 1 ? '' : 's'}`, num(S)]];
  if (s.sum !== null) rows.push(['Distance from the sum', small(Math.abs(s.sum - S))]);
  if (s.alt) rows.push(['Error bound: size of the next term', num(Math.abs(s.a(n + 1)))]);
  return (
    <>
      <Picker label="Series" list={SERIES} id={id} onPick={setId} />
      <p className="text-body-sm text-content-primary font-semibold text-center mb-2">{rich(s.eq)}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block" role="img" aria-label={`Partial sums of ${plain(s.eq)}: after ${n} terms the sum is ${num(S)}`}>
        {ticks(0, top).filter((v) => v > 0 && Y(v) > 8).map((v) => <g key={v}>
          <line x1="30" y1={Y(v)} x2={W - 8} y2={Y(v)} className="stroke-border-strong" opacity="0.45" />
          <text x="26" y={Y(v) + 4} textAnchor="end" fontSize="12" className="fill-content-muted">{num(v, 1)}</text>
        </g>)}
        <line x1="30" y1={Y(0)} x2={W - 8} y2={Y(0)} className="stroke-content-muted" />
        <line x1="30" y1="8" x2="30" y2={Y(0)} className="stroke-content-muted" />
        {s.sum !== null && <><line x1="30" y1={Y(s.sum)} x2={W - 8} y2={Y(s.sum)} className="stroke-warning-400" strokeDasharray="5 4" /><text x={W - 10} y={Y(0) - 8} textAnchor="end" fontSize="12" className="fill-warning-400">dashed line: the sum, {Number.isInteger(s.sum) ? '' : '≈ '}{num(s.sum)}</text></>}
        {all.map((v, i) => <circle key={i} cx={X(i + 1)} cy={Y(v)} r={i + 1 === n ? 5 : 3} className={i + 1 === n ? 'fill-warning-400' : i < n ? 'fill-primary-400' : 'fill-border-strong'} />)}
        {[1, 10, 20, 30].map((k) => <text key={k} x={X(k)} y={H - 6} textAnchor="middle" fontSize="12" className="fill-content-muted">{k}</text>)}
        <text x="26" y={Y(0) + 3} textAnchor="end" fontSize="12" className="fill-content-muted">0</text>
      </svg>
      <Slider label={tex`Number of terms \(n\)`} value={n} text={String(n)} play={play} min="1" max={N} step="1" onChange={setN} />
      <Readout rows={rows} playing={play.playing}><p>{rich(s.test)}</p></Readout>
    </>
  );
}

function Taylor({ start }) {
  const [id, setId] = useState(FUNCS.some((q) => q.id === start) ? start : 'sin');
  const [deg, setDeg] = useState(3);
  const [x, setX] = useState(startX(id));
  const q = FUNCS.find((k) => k.id === id);
  const [[x0, x1], [y0, y1]] = q.win;
  const p = makePlot(q.win[0], q.win[1], W, H);
  const { X, Y } = p;
  const play = usePlay(deg, (v) => setDeg(Math.round(v)), { min: 0, max: 12, seconds: 8 });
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
  const inside = q.R === ALL || (id === 'geo' ? Math.abs(x) < 1 : x > -1 && x <= 1);
  const pick = (next) => { setId(next); setX(startX(next)); };
  const note = !ok ? tex`The function isn’t defined at \(x = ${num(x, 2)}\), so there is nothing to approximate.`
    : inside ? tex`\(x = ${num(x, 2)}\) is inside the interval of convergence (${q.R}). Raise the degree and the error shrinks toward 0${Math.abs(x) > 2 ? ', though far from 0 it can grow first' : ''}.`
      : tex`\(x = ${num(x, 2)}\) is outside the interval of convergence (${q.R}). Raising the degree makes the error worse, even though the function exists there.`;
  return (
    <>
      <Picker label="Function" list={FUNCS} id={id} onPick={pick} />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block" role="img" aria-label={`${plain(q.label)} and its degree ${deg} Maclaurin polynomial`}>
        <defs><clipPath id="taylor-clip"><rect x="0" y="0" width={W} height={H} /></clipPath></defs>
        <g clipPath="url(#taylor-clip)">
          <Grid p={p} />
          {q.pole !== undefined && <line x1={X(q.pole)} y1="0" x2={X(q.pole)} y2={H} className="stroke-content-muted" strokeDasharray="3 4" />}
          <path d={path(q.f)} fill="none" className="stroke-content-primary" strokeWidth="2" />
          <path d={path((v) => taylorAt(id, deg, v))} fill="none" className="stroke-primary-400" strokeWidth="2.5" />
          {ok && <line x1={X(x)} y1={Y(real)} x2={X(x)} y2={Y(est)} className="stroke-warning-400" strokeWidth="2" />}
          {ok && <circle cx={X(x)} cy={Y(real)} r="4" className="fill-content-primary" />}
          <circle cx={X(x)} cy={Y(est)} r="4" className="fill-primary-400" />
          <AxisNumbers p={p} />
        </g>
      </svg>
      <p className="flex justify-center gap-4 text-caption text-content-secondary mt-1">
        <span><span className="inline-block w-4 h-0.5 bg-content-primary align-middle mr-1" />{rich(q.label)}</span>
        <span><span className="inline-block w-4 h-0.5 bg-primary-400 align-middle mr-1" />polynomial</span>
      </p>
      <div className="grid wide:grid-cols-2 gap-x-4">
        <Slider label="Degree" value={deg} text={String(deg)} play={play} min="0" max="12" step="1" onChange={setDeg} />
        <Slider label={tex`Compare at \(x\)`} value={x} text={num(x, 2)} min={x0} max={x1} step="0.1" onChange={(v) => setX(Math.round(v * 10) / 10)} />
      </div>
      <Readout rows={[['Function value', ok ? num(real) : 'undefined'], ['Polynomial value', num(est)], ['Error', ok ? small(Math.abs(real - est)) : '–']]} playing={play.playing}><p>{rich(note)}</p></Readout>
    </>
  );
}

export default function SeriesLab({ preset = 'sums' }) {
  const [mode, setMode] = useState(preset === 'sums' ? 'sums' : 'taylor');
  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>infinite series</SimTitle>
      <Picker label="Mode" list={[{ id: 'sums', label: 'Partial sums' }, { id: 'taylor', label: 'Taylor polynomials' }]} id={mode} onPick={setMode} />
      {mode === 'sums' ? <Sums /> : <Taylor start={preset} />}
    </div>
  );
}
