import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex, useSmooth } from './plot';

/**
 * Mean Value Theorem (AP Calculus 5.1): set an interval, then slide c until the
 * tangent is parallel to the secant. |x| and ∛x fail a hypothesis at 0, one with
 * no such c and one with two, so "the theorem doesn't apply" isn't "no c exists".
 * Modeled on the Mean Value Theorem Explorer MicroSim in Dan McCreary's
 * "Calculus" (CC BY-NC-SA 4.0), rebuilt as an Apex component.
 */
export const MVT_FUNCS = [
  { id: 'cubic', label: tex`\(x^3 - 3x\)`, f: (x) => x ** 3 - 3 * x, fp: (x) => 3 * x * x - 3, dom: [-2.5, 2.5], a: -2, b: 2, win: [[-3, 3], [-9, 9]] },
  { id: 'square', label: tex`\(x^2\)`, f: (x) => x * x, fp: (x) => 2 * x, dom: [-2, 4], a: 1, b: 3, win: [[-2.5, 4.5], [-3, 17]] },
  { id: 'root', label: tex`\(\sqrt{x}\)`, f: Math.sqrt, fp: (x) => 0.5 / Math.sqrt(x), dom: [0, 9], a: 0, b: 9, win: [[-0.5, 9.5], [-0.5, 4]] },
  { id: 'abs', label: tex`\(|x|\)`, f: Math.abs, fp: Math.sign, bad: 'a corner', dom: [-3, 3], a: -1, b: 2, win: [[-3.5, 3.5], [-1, 4]] },
  { id: 'cbrt', label: tex`\(\sqrt[3]{x}\)`, f: Math.cbrt, fp: (x) => 1 / (3 * Math.cbrt(x) ** 2), bad: 'a vertical tangent', dom: [-3, 3], a: -1, b: 1, win: [[-3.5, 3.5], [-2, 2]] },
];

/** The secant slope on [a, b], every c in (a, b) with f′(c) equal to it, and whether the hypotheses hold. */
export function mvt(id, a, b) {
  const k = MVT_FUNCS.find((q) => q.id === id);
  const slope = (k.f(b) - k.f(a)) / (b - a);
  const applies = !(k.bad && a < 0 && b > 0);
  if (id === 'abs' && applies) return { slope, applies, every: true, cs: [] };
  const g = (x) => k.fp(x) - slope;
  const cs = [];
  const n = 2000;
  for (let i = 1; i < n - 1; i++) {
    let lo = a + ((b - a) * i) / n;
    let hi = a + ((b - a) * (i + 1)) / n;
    const [u, v] = [g(lo), g(hi)];
    if (Math.abs(u) < 1e-12) { cs.push(lo); continue; }
    if (!Number.isFinite(u) || !Number.isFinite(v) || u * v >= 0 || (k.bad && lo <= 0 && hi >= 0)) continue;
    for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; if (g(m) * u > 0) lo = m; else hi = m; }
    cs.push((lo + hi) / 2);
  }
  return { slope, applies, every: false, cs };
}

export default function MvtLab({ preset = 'cubic' }) {
  const [id, setId] = useState(MVT_FUNCS.some((q) => q.id === preset) ? preset : 'cubic');
  const k = MVT_FUNCS.find((q) => q.id === id);
  const [a, setA] = useState(k.a);
  const [b, setB] = useState(k.b);
  const [c, setC] = useState((k.a + k.b) / 2 + 0.3);
  const r = mvt(id, a, b);
  const near = r.cs.find((q) => Math.abs(q - c) < 0.011);
  const at = near ?? c;
  const slopeC = k.bad && Math.abs(at) < 0.005 ? null : k.fp(at);
  const match = r.every || near !== undefined;
  const eased = useSmooth({ a, b, c: at });
  // √x glides in from another function's negative ends, where it has no value.
  const v = id === 'root' ? { a: Math.max(0, eased.a), b: Math.max(0, eased.b), c: Math.max(0, eased.c) } : eased;
  const p = makePlot(...k.win, 320, 250);
  const line = (x0, m) => (x) => k.f(x0) + m * (x - x0);
  const safe = (x) => (id === 'root' && x < 0 ? NaN : k.f(x));
  const inside = (q, lo, hi) => Math.min(hi - 0.05, Math.max(lo + 0.05, q));
  const move = (na, nb) => { setA(na); setB(nb); setC(inside(c, na, nb)); };
  const pick = (next) => { const q = MVT_FUNCS.find((f) => f.id === next); setId(next); setA(q.a); setB(q.b); setC((q.a + q.b) / 2 + 0.3); };
  const next = () => setC(r.cs.find((q) => q > c + 0.012) ?? r.cs[0]);

  let why;
  if (!r.applies) {
    why = tex`\(f\) has ${k.bad} at \(x = 0\), inside the interval, so it is not differentiable on \((a, b)\) and the theorem promises nothing. `
      + (r.cs.length ? tex`A matching \(c\) happens to exist here anyway, but you could not use the theorem to say so.` : 'Here no tangent has the secant’s slope.');
  } else {
    why = tex`\(f\) is continuous on \([${num(a)}, ${num(b)}]\) and differentiable on \((${num(a)}, ${num(b)})\), so at least one \(c\) must work. `
      + (r.every ? tex`This piece is a straight line, so every \(c\) works.` : match ? 'This is one: the tangent is parallel to the secant.' : tex`Slide \(c\) until the two slopes match.`);
  }

  return (
    <SimCard title="mean value theorem">
      <Picker label="Function f" list={MVT_FUNCS} id={id} onPick={pick} />
      <Plot p={p} label={`${k.label} with the secant from x = ${num(a)} to ${num(b)}, slope ${num(r.slope)}, and ${slopeC === null ? 'no tangent' : `a tangent of slope ${num(slopeC)}`} at c = ${num(at)}`}>
        <path d={curve(p, safe)} fill="none" strokeWidth="3" className="stroke-primary-400" />
        <line x1={p.X(v.a)} y1={p.Y(k.f(v.a))} x2={p.X(v.b)} y2={p.Y(k.f(v.b))} strokeWidth="2.5" className="stroke-warning-400" />
        {slopeC !== null && Math.abs(k.fp(v.c)) < 40 && <path d={curve(p, line(v.c, k.fp(v.c)))} fill="none" strokeWidth="2" strokeDasharray="7 4" className={match ? 'stroke-success-400' : 'stroke-error-400'} />}
        {[v.a, v.b].map((x, i) => <circle key={i} cx={p.X(x)} cy={p.Y(k.f(x))} r="5" className="fill-warning-400" />)}
        <circle cx={p.X(v.c)} cy={p.Y(k.f(v.c))} r="5" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', tex`\(f\)`], ['bg-warning-400', tex`secant, \(a\) to \(b\)`], [match ? 'bg-success-400' : 'bg-error-400', tex`tangent at \(c\)`]]} />
      <Slider label={tex`Left end \(a\)`} value={a} text={num(a)} min={k.dom[0]} max={k.dom[1] - 0.5} step="0.25" onChange={(x) => move(x, Math.max(b, x + 0.5))} />
      <Slider label={tex`Right end \(b\)`} value={b} text={num(b)} min={k.dom[0] + 0.5} max={k.dom[1]} step="0.25" onChange={(x) => move(Math.min(a, x - 0.5), x)} />
      <Slider label={tex`Point \(c\), between \(a\) and \(b\)`} value={c} text={num(at)} min={a + 0.01} max={b - 0.01} step="0.01" onChange={setC} />
      {r.cs.length > 0 && <button type="button" onClick={next} className={`${btn(false)} mt-3`}>{rich(tex`Go to the ${r.cs.length > 1 ? 'next ' : ''}\(c\) that works`)}</button>}
      <Readout rows={[
        [tex`Average rate from \(a\) to \(b\)`, num(r.slope, 3)],
        [tex`Instantaneous rate at \(c\)`, slopeC === null ? 'does not exist' : num(slopeC, 3)],
        ['Hypotheses met?', r.applies ? 'yes' : 'no'],
        [tex`Values of \(c\) that work`, r.every ? tex`every \(c\)` : r.cs.length ? r.cs.map((q) => num(q, 3)).join(', ') : 'none'],
      ]}><p>{rich(why)}</p></Readout>
    </SimCard>
  );
}
