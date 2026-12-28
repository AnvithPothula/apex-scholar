import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, plain, rich, tex, usePlay } from './plot';

/**
 * Related rates (AP Calculus 4.4–4.5): a sliding ladder, a filling cone and an
 * inflating balloon. One rate is given and constant; the slider moves the
 * quantity it drives, so pressing play runs in even time and the other rate can
 * be watched speeding up or slowing down. The ladder is modeled on the Ladder
 * Problem Explorer MicroSim in Dan McCreary's "Calculus" (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component.
 *
 * `u` is the driving quantity: x for the ladder, V/π for the cone, r³ for the
 * balloon (proportional to V), so quick picks land on whole numbers.
 */
export const LADDER = 13;
export const SCENES = {
  ladder: {
    label: 'Sliding ladder', given: { name: tex`Base slides out: \(\frac{dx}{dt}\)`, unit: 'ft/s', min: 0.5, max: 4, step: 0.5, value: 2 },
    u: { min: 1, max: 12.9, step: 0.1, value: 5 }, drive: tex`Base to wall, \(x\)`, picks: [[tex`\(x = 5\)`, 5], [tex`\(x = 12\)`, 12]],
    solve: (x, g) => {
      const y = Math.sqrt(LADDER ** 2 - x * x);
      return { x, y, rate: (-x / y) * g };
    },
    steps: [
      tex`\(x^2 + y^2 = 13^2\)`,
      tex`\(\displaystyle 2x\,\frac{dx}{dt} + 2y\,\frac{dy}{dt} = 0\)`,
      tex`\(\displaystyle \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}\)`,
    ],
    axes: [[0, 13], [-16, 2]], xName: 'x', yName: 'dy/dt',
  },
  cone: {
    label: 'Filling cone', given: { name: tex`Water in: \(\frac{dV}{dt}\)`, unit: 'ft³/min', min: 1, max: 12, step: 1, value: 6 },
    u: { min: 0.1, max: 64, step: 0.1, value: 8 }, drive: tex`Volume, \(V\)`, picks: [[tex`\(h = 3\)`, 1], [tex`\(h = 6\)`, 8], [tex`\(h = 12\)`, 64]],
    solve: (u, g) => {
      const h = 3 * Math.cbrt(u); // V = πh³/27
      return { V: Math.PI * u, h, r: h / 3, rate: (9 * g) / (Math.PI * h * h) };
    },
    steps: [
      tex`\(\displaystyle V = \frac{1}{3}\pi r^2 h\) with \(\displaystyle r = \frac{h}{3}\), so \({\displaystyle V = \frac{\pi h^3}{27}}\)`,
      tex`\(\displaystyle \frac{dV}{dt} = \frac{\pi h^2}{9}\cdot\frac{dh}{dt}\)`,
      tex`\(\displaystyle \frac{dh}{dt} = \frac{9}{\pi h^2}\cdot\frac{dV}{dt}\)`,
    ],
    axes: [[0, 12], [-0.4, 4]], xName: 'h', yName: 'dh/dt',
  },
  balloon: {
    label: 'Inflating balloon', given: { name: tex`Air in: \(\frac{dV}{dt}\)`, unit: 'in³/s', min: 10, max: 100, step: 10, value: 60 },
    u: { min: 1, max: 216, step: 1, value: 27 }, drive: tex`Volume, \(V\)`, picks: [[tex`\(r = 1\)`, 1], [tex`\(r = 3\)`, 27], [tex`\(r = 6\)`, 216]],
    solve: (u, g) => {
      const r = Math.cbrt(u);
      return { V: (4 / 3) * Math.PI * u, r, rate: g / (4 * Math.PI * r * r) };
    },
    steps: [
      tex`\(\displaystyle V = \frac{4}{3}\pi r^3\)`,
      tex`\(\displaystyle \frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}\)`,
      tex`\(\displaystyle \frac{dr}{dt} = \frac{1}{4\pi r^2}\cdot\frac{dV}{dt}\)`,
    ],
    axes: [[0, 6], [-0.5, 5]], xName: 'r', yName: 'dr/dt',
  },
};

const T = { fontSize: 13, className: 'fill-content-secondary' };
const SOLID = 'stroke-content-muted';

function Ladder({ s }) {
  const k = 13; const gx = 42; const gy = 196; // 13 px per foot
  const bx = gx + s.x * k; const ty = gy - s.y * k;
  const tip = Math.min(gy - 3, ty + 12 + Math.min(60, -s.rate * 8)); // the falling top's arrow: longer when faster
  return (
    <>
      <line x1={gx} x2={gx} y1="12" y2={gy} strokeWidth="3" className={SOLID} />
      <line x1={gx} x2="232" y1={gy} y2={gy} strokeWidth="3" className={SOLID} />
      <line x1={bx} y1={gy} x2={gx} y2={ty} strokeWidth="5" strokeLinecap="round" className="stroke-primary-400" />
      <line x1={gx + 10} x2={gx + 10} y1={ty} y2={tip - 6} strokeWidth="3" className="stroke-warning-400" />
      <path d={`M${gx + 10},${tip} l-5,-8 h10 Z`} className="fill-warning-400" />
      <circle cx={bx} cy={gy} r="4" className="fill-content-primary" />
      <circle cx={gx} cy={ty} r="4" className="fill-content-primary" />
      <text x={(gx + bx) / 2} y={gy + 17} textAnchor="middle" {...T}>x = {num(s.x, 1)}</text>
      <text x="4" y={Math.max(24, Math.min(190, (gy + ty) / 2))} {...T}>y =</text>
      <text x="4" y={Math.max(39, Math.min(205, (gy + ty) / 2 + 15))} {...T}>{num(s.y, 1)}</text>
      <text x={(gx + bx) / 2 + 14} y={Math.min(180, (gy + ty) / 2 - 6)} {...T}>13 ft</text>
    </>
  );
}

function Cone({ s }) {
  const k = 14; const cx = 115; const by = 196;
  const hy = by - s.h * k; const w = s.r * k;
  return (
    <>
      <path d={`M${cx},${by} L${cx - w},${hy} L${cx + w},${hy} Z`} className="fill-info-500" opacity="0.55" />
      <ellipse cx={cx} cy={hy} rx={w} ry={Math.max(1, w * 0.16)} className="fill-info-400" opacity="0.8" />
      <path d={`M${cx - 4 * k},${by - 12 * k} L${cx},${by} L${cx + 4 * k},${by - 12 * k}`} fill="none" strokeWidth="2.5" className={SOLID} />
      <ellipse cx={cx} cy={by - 12 * k} rx={4 * k} ry="9" fill="none" strokeWidth="2.5" className={SOLID} />
      <line x1="196" x2="196" y1={by} y2={hy} strokeWidth="2" className="stroke-warning-400" />
      <line x1="190" x2="202" y1={hy} y2={hy} strokeWidth="2" className="stroke-warning-400" />
      <line x1="190" x2="202" y1={by} y2={by} strokeWidth="2" className="stroke-warning-400" />
      <text x="190" y={Math.min(190, (hy + by) / 2 + 4)} textAnchor="end" {...T}>h = {num(s.h, 1)}</text>
      <text x="4" y="24" {...T}>r = {num(s.r, 1)}</text>
      <text x={cx} y="213" textAnchor="middle" {...T}>tank: 12 ft tall, top radius 4 ft</text>
    </>
  );
}

function Balloon({ s }) {
  const k = 14; const cx = 118; const cy = 106; const R = s.r * k;
  return (
    <>
      <circle cx={cx} cy={cy} r={R} className="fill-primary-500 stroke-primary-400" fillOpacity="0.3" strokeWidth="2.5" />
      <path d={`M${cx - 5},${cy + R + 9} L${cx},${cy + R} L${cx + 5},${cy + R + 9} Z`} className="fill-primary-400" />
      <line x1={cx} x2={cx + R} y1={cy} y2={cy} strokeWidth="2" className="stroke-warning-400" />
      <circle cx={cx} cy={cy} r="3" className="fill-content-primary" />
      <text x="4" y="16" {...T}>r = {num(s.r, 1)} in</text>
    </>
  );
}

const DRAW = { ladder: Ladder, cone: Cone, balloon: Balloon };

export default function RelatedRatesLab({ preset = 'ladder' }) {
  const [id, setId] = useState(SCENES[preset] ? preset : 'ladder');
  const k = SCENES[id];
  const [u, setU] = useState(k.u.value);
  const [g, setG] = useState(k.given.value);
  const play = usePlay(u, setU, { min: k.u.min, max: k.u.max, seconds: 7 });
  const s = k.solve(u, g);
  const Draw = DRAW[id];
  const pick = (next) => { play.stop(); setId(next); setU(SCENES[next].u.value); setG(SCENES[next].given.value); };

  const p = makePlot(...k.axes, 320, 210);
  // The unknown rate against the length it depends on: the same formula the readout uses.
  const back = { ladder: (v) => v, cone: (h) => (h / 3) ** 3, balloon: (r) => r ** 3 }[id];
  const at = { ladder: s.x, cone: s.h, balloon: s.r }[id];
  const f = (v) => (v <= 0 && id !== 'ladder' ? NaN : k.solve(back(v), g).rate);
  const y = Math.max(p.y[0], Math.min(p.y[1], s.rate));

  const rows = {
    ladder: () => [[tex`Height \(y\)`, `${num(s.y, 2)} ft`], [tex`Top of ladder, \(\frac{dy}{dt}\)`, `${num(s.rate, 2)} ft/s`]],
    cone: () => [[tex`Depth \(h\)`, `${num(s.h, 2)} ft`], [tex`Water level, \(\frac{dh}{dt}\)`, `${num(s.rate, 3)} ft/min`]],
    balloon: () => [[tex`Radius \(r\)`, `${num(s.r, 2)} in`], [tex`Radius grows at \(\frac{dr}{dt}\)`, `${num(s.rate, 3)} in/s`]],
  }[id]();
  const note = {
    ladder: tex`The base moves at a steady rate, but the top falls faster and faster: \(\frac{x}{y}\) grows as the ladder flattens. \(\frac{dy}{dt}\) is negative because \(y\) is shrinking.`,
    cone: 'Water enters at a steady rate, but the level rises more slowly as the cone widens: the same water has to cover a larger surface.',
    balloon: tex`Air enters at a steady rate, but the radius grows more slowly as the balloon gets bigger: \(\frac{dV}{dt}\) is spread over the surface area \(4\pi r^2\).`,
  }[id];

  return (
    <SimCard title="related rates">
      <Picker label="Situation" list={Object.entries(SCENES).map(([key, q]) => ({ id: key, label: q.label }))} id={id} onPick={pick} />
      <div className="grid wide:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 240 220" className="w-full max-w-[18rem] mx-auto block" role="img"
          aria-label={`${k.label}: ${rows.map((r) => plain(r.join(' '))).join(', ')}`}><Draw s={s} /></svg>
        <div>
          <Plot p={p} xName={k.xName} yName={k.yName} label={`${k.yName} against ${k.xName}; at ${num(at, 1)} it is ${num(s.rate, 2)}`}>
            <path d={curve(p, f)} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
            <line x1={p.X(at)} x2={p.X(at)} y1={p.Y(0)} y2={p.Y(y)} strokeDasharray="3 3" className="stroke-content-muted" />
            <circle cx={p.X(at)} cy={p.Y(y)} r="5" className="fill-content-primary" />
          </Plot>
        </div>
      </div>
      <Slider label={k.drive} value={u} text={id === 'ladder' ? `${num(s.x, 1)} ft` : `${num(s.V, 1)} ${id === 'cone' ? 'ft³' : 'in³'}`} play={play}
        min={k.u.min} max={k.u.max} step={k.u.step} onChange={setU} />
      <div className="flex flex-wrap gap-2 mt-2">
        {k.picks.map(([label, v]) => <button key={label} type="button" onClick={() => { play.stop(); setU(v); }} className={btn(Math.abs(u - v) < 1e-9)}>{rich(label)}</button>)}
      </div>
      <Slider label={k.given.name} value={g} text={`${num(g, 1)} ${k.given.unit}`} min={k.given.min} max={k.given.max} step={k.given.step} onChange={setG} />
      <Readout playing={play.playing} rows={rows}>
        <div className="border-t border-border-strong pt-3 pb-2 space-y-3">
          {k.steps.map((step, i) => <div key={step} className={i === 2 ? 'text-content-primary' : undefined}>{rich(step)}</div>)}
        </div>
        <p>{rich(note)}</p>
      </Readout>
    </SimCard>
  );
}
