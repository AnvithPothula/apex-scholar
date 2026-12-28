import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex, useSmooth } from './plot';

/**
 * Absolute extrema on an interval (AP Calculus 5.2, 5.5): endpoints and critical
 * points are the only candidates; compare their heights. Opening the interval
 * removes the endpoints, and with them the Extreme Value Theorem's promise.
 * Modeled on the Candidates Test and EVT Conditions MicroSims in Dan McCreary's
 * "Calculus" (CC BY-NC-SA 4.0), rebuilt as an Apex component.
 */
export const HILLS = [
  { id: 'cubic', label: tex`\(x^3 - 3x^2 + 1\)`, f: (x) => x ** 3 - 3 * x * x + 1, crit: [[0, tex`\(f' = 0\)`], [2, tex`\(f' = 0\)`]], dom: [-2, 4], a: -1, b: 4, y: [-22, 20] },
  { id: 'cusp', label: tex`\(\sqrt[3]{x^2}\)`, f: (x) => Math.cbrt(x) ** 2, crit: [[0, tex`\(f'\) does not exist`]], dom: [-3, 3], a: -1, b: 3, y: [-0.4, 2.5] },
];

/** Candidates in order, and the x-values of each absolute extremum ([] when there is none). */
export function candidates(id, a, b, closed = true) {
  const k = HILLS.find((q) => q.id === id);
  const inner = k.crit.filter(([x]) => x > a && x < b).map(([x, why]) => ({ x, y: k.f(x), why, end: false }));
  const list = [{ x: a, y: k.f(a), why: 'endpoint', end: true }, ...inner, { x: b, y: k.f(b), why: 'endpoint', end: true }];
  // On an open interval an endpoint's height is approached but never reached, so an
  // interior point is the maximum only if no endpoint is higher.
  const best = (pickOne) => {
    const m = pickOne(...list.map((q) => q.y));
    return list.filter((q) => Math.abs(q.y - m) < 1e-9 && (closed || !q.end)).map((q) => q.x);
  };
  return { list: closed ? list : inner, max: best(Math.max), min: best(Math.min) };
}

export default function CandidatesLab({ preset = 'cubic' }) {
  const [id, setId] = useState(HILLS.some((q) => q.id === preset) ? preset : 'cubic');
  const k = HILLS.find((q) => q.id === id);
  const [a, setA] = useState(k.a);
  const [b, setB] = useState(k.b);
  const [closed, setClosed] = useState(true);
  const r = candidates(id, a, b, closed);
  const v = useSmooth({ a, b });
  const p = makePlot([k.dom[0] - 0.4, k.dom[1] + 0.4], k.y, 320, 250);
  const pick = (next) => { const q = HILLS.find((h) => h.id === next); setId(next); setA(q.a); setB(q.b); };
  const tag = (x) => (r.max.includes(x) ? 'absolute max' : r.min.includes(x) ? 'absolute min' : '');
  const say = (xs, word) => (xs.length ? `${num(k.f(xs[0]))} at ${xs.map((x) => tex`\(x = ${num(x)}\)`).join(' and ')}` : `no ${word}`);

  return (
    <SimCard title="candidates test">
      <Picker label="Function f" list={HILLS} id={id} onPick={pick} />
      <Plot p={p} label={`${k.label} on ${closed ? '[' : '('}${num(a)}, ${num(b)}${closed ? ']' : ')'}. Absolute maximum: ${say(r.max, 'maximum')}. Absolute minimum: ${say(r.min, 'minimum')}.`}>
        <path d={curve(p, k.f)} fill="none" strokeWidth="2" opacity="0.35" className="stroke-primary-400" />
        <path d={curve(p, k.f, [v.a, v.b])} fill="none" strokeWidth="3.5" className="stroke-primary-400" />
        {[v.a, v.b].map((x, i) => <line key={i} x1={p.X(x)} x2={p.X(x)} y1="0" y2={p.h} strokeDasharray="4 4" className="stroke-content-muted" />)}
        {k.crit.filter(([x]) => x > a && x < b).map(([x]) => <circle key={x} cx={p.X(x)} cy={p.Y(k.f(x))} r="6" className={r.max.includes(x) ? 'fill-success-400' : r.min.includes(x) ? 'fill-error-400' : 'fill-content-primary'} />)}
        {[[a, v.a], [b, v.b]].map(([x, s], i) => (
          <circle key={`e${i}`} cx={p.X(s)} cy={p.Y(k.f(s))} r="6" strokeWidth="2.5"
            className={!closed ? 'fill-base-850 stroke-primary-400' : r.max.includes(x) ? 'fill-success-400' : r.min.includes(x) ? 'fill-error-400' : 'fill-content-primary'} />
        ))}
      </Plot>
      <Slider label={tex`Left end \(a\)`} value={a} text={num(a)} min={k.dom[0]} max={k.dom[1] - 0.5} step="0.5" onChange={(x) => { setA(x); setB(Math.max(b, x + 0.5)); }} />
      <Slider label={tex`Right end \(b\)`} value={b} text={num(b)} min={k.dom[0] + 0.5} max={k.dom[1]} step="0.5" onChange={(x) => { setB(x); setA(Math.min(a, x - 0.5)); }} />
      <button type="button" aria-pressed={!closed} onClick={() => setClosed(!closed)} className={`${btn(!closed)} mt-3`}>{closed ? 'Leave out the endpoints' : 'Put the endpoints back'}</button>
      <table className="w-full mt-3 text-body-sm">
        <thead><tr className="text-left text-content-muted"><th className="py-1 font-normal">Candidate</th><th className="font-normal">{rich(tex`\(f(x)\)`)}</th><th className="font-normal">Result</th></tr></thead>
        <tbody>
          {r.list.map((q) => (
            <tr key={q.x} className="border-t border-border-subtle text-content-primary">
              <td className="py-1.5">{rich(tex`\(x = ${num(q.x)}\)`)} <span className="text-content-muted">({rich(q.why)})</span></td>
              <td className="tabular-nums pr-2">{num(q.y)}</td>
              <td className={tag(q.x).endsWith('max') ? 'text-success-400' : 'text-error-400'}>{tag(q.x)}</td>
            </tr>
          ))}
          {!r.list.length && <tr><td colSpan="3" className="py-1.5 text-content-secondary">No critical points inside this interval.</td></tr>}
        </tbody>
      </table>
      <Readout rows={[['Absolute maximum', say(r.max, 'maximum')], ['Absolute minimum', say(r.min, 'minimum')]]}>
        <p>{closed
          ? rich(tex`\(f\) is continuous on a closed interval, so both must exist. The highest and lowest candidates are the answer; no other point needs checking.`)
          : r.max.length && r.min.length
            ? 'The interval is open, so nothing was guaranteed. This time both extremes happen at critical points.'
            : rich(tex`\(f\) gets as close as you like to its height at an open end but never reaches it. The Extreme Value Theorem needs a closed interval.`)}</p>
      </Readout>
    </SimCard>
  );
}
