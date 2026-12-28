import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, exact, exactLabel, num, rich, tex, usePlay } from './plot';

/**
 * f, f′ and f″ on one x (AP Calculus 5.3–5.9): move a line across all three and
 * read what the signs of f′ and f″ say about f. Hide f to predict it first.
 * Modeled on the Three Connected Graphs Explorer and Curve Analysis Dashboard
 * MicroSims in Dan McCreary's "Calculus" (CC BY-NC-SA 4.0), rebuilt here.
 */
export const TRIOS = [
  {
    id: 'cubic', label: tex`\(x^3 - 3x\)`, f: (x) => x ** 3 - 3 * x, fp: (x) => 3 * x * x - 3, fpp: (x) => 6 * x,
    x: [-2.4, 2.4], ys: [[-5, 5], [-5, 13], [-15, 15]], start: -2, crit: [-1, 1], bend: [0],
  },
  {
    id: 'quartic', label: tex`\(x^4 - 4x^3\)`, f: (x) => x ** 4 - 4 * x ** 3, fp: (x) => 4 * x * x * (x - 3), fpp: (x) => 12 * x * (x - 2),
    x: [-1.2, 4.2], ys: [[-32, 12], [-28, 28], [-20, 50]], start: -1, crit: [0, 3], bend: [0, 2],
  },
  {
    id: 'cusp', label: tex`\(\sqrt[3]{x^2}\)`, f: (x) => Math.cbrt(x) ** 2, fp: (x) => (x === 0 ? NaN : 2 / (3 * Math.cbrt(x))), fpp: (x) => (x === 0 ? NaN : -2 / (9 * Math.cbrt(x) ** 4)),
    x: [-3, 3], ys: [[-0.5, 2.5], [-3, 3], [-3, 1]], start: -2, crit: [0], bend: [],
  },
  {
    id: 'sine', label: tex`\(\sin x\)`, f: Math.sin, fp: Math.cos, fpp: (x) => -Math.sin(x),
    x: [-0.4, 6.7], ys: [[-1.6, 1.6], [-1.6, 1.6], [-1.6, 1.6]], start: 0.5, crit: [Math.PI / 2, (3 * Math.PI) / 2], bend: [0, Math.PI, 2 * Math.PI],
  },
];

const side = (g, x) => [Math.sign(g(x - 1e-3)), Math.sign(g(x + 1e-3))];

/** What f does at x, from f′ and f″ alone. `event` names a point that matters. */
export function readAt(id, x) {
  const k = TRIOS.find((q) => q.id === id);
  const c = k.crit.find((q) => Math.abs(q - x) < 1e-9);
  const i = k.bend.find((q) => Math.abs(q - x) < 1e-9);
  const [l, r] = side(k.fp, x);
  const extremum = c === undefined ? null : l > 0 && r < 0 ? 'max' : l < 0 && r > 0 ? 'min' : 'neither';
  return {
    rise: c !== undefined ? 0 : Math.sign(k.fp(x)),
    bend: i !== undefined ? 0 : Math.sign(k.fpp(x === 0 && id === 'cusp' ? 1e-3 : x)),
    extremum,
    inflection: i !== undefined,
    exists: Number.isFinite(k.fp(x)),
  };
}

/** A critical point, in terms of π for sin x. */
const pretty = (v) => {
  const n = Math.round(v / (Math.PI / 2));
  if (n && Math.abs(v - (n * Math.PI) / 2) < 1e-9) return n % 2 ? `${n === 1 ? '' : n}π/2` : `${n === 2 ? '' : n / 2}π`;
  return num(v);
};

function Strip({ k, cuts, words, of, x }) {
  const [x0, x1] = k.x;
  const edges = [x0, ...cuts.filter((c) => c > x0 && c < x1), x1];
  return (
    <div className="relative flex h-6 rounded overflow-hidden text-caption font-semibold text-base-950 mt-1">
      {edges.slice(1).map((b, i) => {
        const up = of((b + edges[i]) / 2) > 0;
        const share = (b - edges[i]) / (x1 - x0);
        return <span key={b} style={{ width: `${share * 100}%` }} className={`flex items-center justify-center overflow-hidden whitespace-nowrap border-r border-base-850 ${up ? 'bg-success-500' : 'bg-warning-500'}`}>{share > 0.3 ? words[up ? 0 : 1] : share > 0.12 ? words[up ? 2 : 3] : ''}</span>;
      })}
      <span className="absolute inset-y-0 w-0.5 bg-content-primary" style={{ left: `calc(${((x - x0) / (x1 - x0)) * 100}% - 1px)` }} />
    </div>
  );
}

export default function ThreeGraphsLab({ preset = 'cubic' }) {
  const [id, setId] = useState(TRIOS.some((q) => q.id === preset) ? preset : 'cubic');
  const k = TRIOS.find((q) => q.id === id);
  const [raw, setX] = useState(k.start);
  const [hidden, setHidden] = useState(false);
  const points = [...new Set([...k.crit, ...k.bend])].sort((m, n) => m - n);
  const play = usePlay(raw, setX, { min: k.x[0], max: k.x[1], seconds: 9 });
  const x = play.playing ? raw : points.find((q) => Math.abs(q - raw) < 0.03) ?? raw;
  const s = readAt(id, x);
  const pick = (next) => { play.stop(); setId(next); setX(TRIOS.find((q) => q.id === next).start); };
  const graphs = [['f', k.f, 'stroke-primary-400'], ['f′', k.fp, 'stroke-warning-400'], ['f″', k.fpp, 'stroke-accent-400']];

  const lines = [];
  if (s.extremum === 'max') lines.push(tex`\(f'\) changes from positive to negative at \(x = ${exact(pretty(x))}\), so \(f\) has a relative maximum there.`);
  else if (s.extremum === 'min') lines.push(tex`\(f'\) changes from negative to positive at \(x = ${exact(pretty(x))}\), so \(f\) has a relative minimum there.${s.exists ? '' : tex` \(f'(0)\) does not exist, but 0 is still a critical point because \(f\) is defined there.`}`);
  else if (s.extremum === 'neither') lines.push(tex`\(f'(${exact(pretty(x))}) = 0\), but \(f'\) does not change sign, so this critical point is neither a maximum nor a minimum.`);
  else lines.push(s.rise > 0 ? tex`\(f'\) is positive, so \(f\) is increasing.` : tex`\(f'\) is negative, so \(f\) is decreasing.`);
  if (s.inflection) lines.push(tex`\(f''\) changes sign at \(x = ${exact(pretty(x))}\), so \(f\) has a point of inflection there.`);
  else if (s.exists) lines.push(s.bend > 0 ? tex`\(f''\) is positive, so \(f'\) is increasing and \(f\) is concave up.` : tex`\(f''\) is negative, so \(f'\) is decreasing and \(f\) is concave down.`);

  return (
    <SimCard title="three linked graphs">
      <Picker label="Function f" list={TRIOS} id={id} onPick={pick} />
      <button type="button" aria-pressed={hidden} onClick={() => setHidden(!hidden)} className={`${btn(hidden)} mb-3`}>{rich(hidden ? tex`Show \(f\)` : tex`Hide \(f\) and predict it`)}</button>
      <div className="grid wide:grid-cols-3 gap-3">
        {graphs.map(([name, g, cls], i) => {
          const p = makePlot(k.x, k.ys[i], 320, 170);
          const cover = hidden && i === 0;
          const y = g(x);
          return (
            <Plot key={name} p={p} yName={name} label={cover ? 'f is hidden' : `${name} against x; ${Number.isFinite(y) ? num(y) : 'undefined'} at x = ${num(x)}`}>
              {cover
                ? <text x="160" y="115" fontSize="13" textAnchor="middle" className="fill-content-secondary">Sketch f on paper first</text>
                : <path d={curve(p, g)} fill="none" strokeWidth="2.5" className={cls} />}
              <line x1={p.X(x)} x2={p.X(x)} y1="0" y2={p.h} strokeDasharray="3 3" className="stroke-content-muted" />
              {!cover && Number.isFinite(y) && <circle cx={p.X(x)} cy={p.Y(y)} r="5" className="fill-content-primary" />}
            </Plot>
          );
        })}
      </div>
      <Slider label={tex`Move along \(x\)`} value={raw} text={exactLabel(pretty(x))} play={play} min={k.x[0]} max={k.x[1]} step="0.02" onChange={setX} />
      <div className="flex flex-wrap gap-2 mt-2">
        {points.map((q) => <button key={q} type="button" onClick={() => { play.stop(); setX(q); }} className={btn(Math.abs(q - x) < 1e-9)}>{rich(tex`\(x = ${exact(pretty(q))}\)`)}</button>)}
      </div>
      <div className="mt-3" aria-hidden="true">
        <Strip k={k} cuts={k.crit} words={['increasing', 'decreasing', 'rising', 'falling']} of={k.fp} x={x} />
        <Strip k={k} cuts={k.bend} words={['concave up', 'concave down', 'up', 'down']} of={k.fpp} x={x} />
        <p className="text-caption text-content-muted mt-1">{rich(tex`Top: is \(f\) increasing? (sign of \(f'\)) Bottom: which way does \(f\) bend? (sign of \(f''\))`)}</p>
      </div>
      <Readout playing={play.playing} rows={[
        [tex`\(f(x)\)`, hidden ? 'hidden' : num(k.f(x))],
        [tex`\(f'(x)\)`, s.exists ? num(k.fp(x)) : 'does not exist'],
        [tex`\(f''(x)\)`, s.exists ? num(k.fpp(x)) : 'does not exist'],
      ]}>{lines.map((t) => <p key={t}>{rich(t)}</p>)}</Readout>
    </SimCard>
  );
}
