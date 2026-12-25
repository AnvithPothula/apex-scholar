import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, num } from './plot';

/**
 * A test cross of two genes on one chromosome (AP Bio 5.4): recombination
 * frequency gives the map distance, and chi-square tests the 1:1:1:1
 * prediction. From the linkage and chi-square MicroSims in Dan McCreary's
 * "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 */
export const CLASSES = [['Gray, long wings', 'GgLl', false], ['Black, short wings', 'ggll', false], ['Gray, short wings', 'Ggll', true], ['Black, long wings', 'ggLl', true]];
export const CRITICAL = 7.81; // p = 0.05, 3 degrees of freedom (AP equation sheet)

const random = (seed) => { let a = seed * 7919 + 13; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** `n` offspring when the genes are `d` map units apart. */
export function sample(d, n, seed) {
  const r = random(seed);
  const out = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) out[(r() < d / 100 ? 2 : 0) + (r() < 0.5 ? 0 : 1)] += 1;
  return out;
}
export const chi = (obs) => { const e = obs.reduce((a, b) => a + b, 0) / 4; return obs.reduce((s, o) => s + (o - e) ** 2 / e, 0); };

export default function LinkageLab() {
  const [d, setD] = useState(17);
  const [n, setN] = useState(200);
  const [seed, setSeed] = useState(1);
  const obs = sample(d, n, seed);
  const rec = obs[2] + obs[3];
  const x2 = chi(obs);
  const top = Math.max(...obs, n / 4) * 1.18;
  const X = (v) => 60 + v * 4;
  return (
    <SimCard title="how far apart are two genes?">
      <svg viewBox="0 0 320 58" className="w-full max-w-md mx-auto block" role="img" aria-label={`Two genes ${d} map units apart on one chromosome`}>
        <rect x="24" y="30" width="272" height="12" rx="6" className="fill-base-750 stroke-content-muted" />
        <line x1={X(0)} x2={X(d)} y1="50" y2="50" strokeWidth="2" className="stroke-warning-400" />
        {[['body color', 0, 'end'], ['wing length', d, 'start']].map(([t, v, a]) => (
          <g key={t}>
            <rect x={X(v) - 3} y="26" width="6" height="20" rx="1" className="fill-primary-400" />
            <text x={a === 'end' ? X(0) + 3 : Math.max(X(v) - 3, X(0) + 11)} y="17" fontSize="12" textAnchor={a} className="fill-content-secondary">{t}</text>
          </g>
        ))}
      </svg>
      <p className="text-caption text-content-secondary mt-2 mb-1">Offspring of GgLl × ggll. The dashed line is what independent assortment predicts.</p>
      <div className="space-y-2">
        {CLASSES.map(([name, , isRec], i) => (
          <div key={name} className="text-body-sm">
            <div className="flex justify-between gap-2"><span className="text-content-secondary">{name}<span className="text-content-muted">{isRec ? ', recombinant' : ', like a parent'}</span></span><span className="font-semibold text-content-primary">{obs[i]}</span></div>
            <div className="relative h-3 rounded bg-base-800 mt-0.5">
              <div className={`h-3 rounded ${isRec ? 'bg-warning-500' : 'bg-primary-500'}`} style={{ width: `${(100 * obs[i]) / top}%` }} />
              <div className="absolute -top-0.5 -bottom-0.5 border-l-2 border-dashed border-content-primary" style={{ left: `${(25 * n) / top}%` }} />
            </div>
          </div>
        ))}
      </div>
      <Slider label="Distance between the genes" value={d} text={`${d} map units`} min="0" max="50" step="1" onChange={setD} />
      <Slider label="Offspring counted" value={n} text={String(n)} min="40" max="1000" step="20" onChange={setN} />
      <button type="button" onClick={() => setSeed(seed + 1)} className={`${btn(false)} mt-3`}>Repeat the cross</button>
      <Readout rows={[['Recombinants', `${rec} of ${n}`], ['Estimated distance', `${num((100 * rec) / n, 1)} map units`], ['Chi-square', num(x2, 2)], ['Critical value', String(CRITICAL)]]}>
        <p>{x2 > CRITICAL
          ? 'Chi-square is above the critical value. Reject the null hypothesis that the genes assort independently: they are linked.'
          : d < 50
            ? 'Chi-square is below the critical value, so you can’t reject independent assortment. The genes really are linked here: this sample is too small to show it. Count more offspring.'
            : 'Chi-square is below the critical value. At 50 map units, crossing over is so common that linked genes look independent.'}</p>
        {x2 > CRITICAL && d === 50 && <p>These genes act as if they were independent, so this result came from chance. That happens in about 5% of samples.</p>}
      </Readout>
    </SimCard>
  );
}
