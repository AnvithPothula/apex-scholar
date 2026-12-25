import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot } from './plot';

// Solubility and Ksp, AP Chemistry 7.11 and 7.12. The mixing part is rebuilt from Dan McCreary's "Ksp Precipitation
// Predictor" MicroSim (CC BY-NC-SA 4.0) with a log scale. The common-ion part is original to Apex.
// Ksp values at 25 °C; tables differ a little.
export const SALTS = {
  AgCl: { label: 'AgCl', plus: 'Ag⁺', minus: 'Cl⁻', n: 1, Ksp: 1.8e-10, rule: '[Ag⁺][Cl⁻]' },
  PbI2: { label: 'PbI₂', plus: 'Pb²⁺', minus: 'I⁻', n: 2, Ksp: 7.1e-9, rule: '[Pb²⁺][I⁻]²' },
  CaF2: { label: 'CaF₂', plus: 'Ca²⁺', minus: 'F⁻', n: 2, Ksp: 3.5e-11, rule: '[Ca²⁺][F⁻]²' },
};
const LIST = Object.entries(SALTS).map(([id, { label }]) => ({ id, label }));
const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const up = (n) => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map((d) => UP[d]).join('');

/** 1.3e-5 → "1.3 × 10⁻⁵". Exported for tests. */
export function sci(v) {
  const [m, e] = v.toExponential(1).split('e');
  return `${m} × 10${up(Number(e))}`;
}

/** Molar solubility of the salt when the solution already holds c M of its negative ion. */
export function solubility(id, c) {
  const { n, Ksp } = SALTS[id];
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 100; i++) { const s = (lo + hi) / 2; if (s * (c + n * s) ** n < Ksp) lo = s; else hi = s; }
  return (lo + hi) / 2;
}

/** Mix v1 mL of c1 M positive ion with v2 mL of c2 M negative ion. */
export function mix(id, c1, v1, c2, v2) {
  const { n, Ksp } = SALTS[id];
  const [a, b] = [(c1 * v1) / (v1 + v2), (c2 * v2) / (v1 + v2)];
  const Q = a * b ** n;
  return { a, b, Q, forms: Q > Ksp };
}

const LogBar = ({ Q, Ksp }) => {
  const x = (v) => 20 + ((Math.min(0, Math.max(-16, Math.log10(v))) + 16) / 16) * 280;
  return (
    <svg viewBox="0 0 320 96" className="mx-auto mt-4 block w-full max-w-lg" role="img" aria-label={`Q is ${sci(Q)} and Ksp is ${sci(Ksp)}`}>
      <rect x="20" y="40" width={x(Ksp) - 20} height="12" className="fill-info-900" />
      <rect x={x(Ksp)} y="40" width={300 - x(Ksp)} height="12" className="fill-warning-900" />
      {[-16, -12, -8, -4, 0].map((e) => <text key={e} x={20 + ((e + 16) / 16) * 280} y="68" textAnchor="middle" fontSize="11" className="fill-content-muted">{e ? `10${up(e)}` : '1'}</text>)}
      <text x="20" y="88" fontSize="11" className="fill-content-secondary">all dissolved</text>
      <text x="300" y="88" textAnchor="end" fontSize="11" className="fill-content-secondary">a solid forms</text>
      <line x1={x(Ksp)} x2={x(Ksp)} y1="32" y2="56" strokeWidth="2.5" className="stroke-content-primary" />
      <text x={x(Ksp)} y="12" textAnchor="middle" fontSize="12" className="fill-content-primary">Ksp</text>
      <line x1={x(Ksp)} x2={x(Ksp)} y1="16" y2="30" strokeWidth="1" className="stroke-content-muted" />
      <circle cx={x(Q)} cy="46" r="7" strokeWidth="2" className="fill-primary-400 stroke-base-850" />
    </svg>
  );
};

function CommonIon() {
  const [id, setId] = useState('AgCl');
  const [e, setE] = useState(-6);
  const salt = SALTS[id];
  const pure = e < -5.95;
  const c = pure ? 0 : 10 ** e;
  const s = solubility(id, c);
  const s0 = solubility(id, 0);
  // Both axes are powers of ten, moved so that they start at 0: x = log c + 6 and y = log s + 11.
  const p = makePlot([-1.1, 6.5], [-1.2, 9.6], 320, 230);
  const y = (v) => p.Y(Math.log10(v) + 11);
  const pts = Array.from({ length: 61 }, (_, i) => -6 + i / 10);
  const times = s0 / s;
  return (
    <SimCard title="Dissolve a salt with a common ion">
      <Picker label="Salt" list={LIST} id={id} onPick={setId} />
      <p className="mt-1 text-center text-body font-semibold text-content-primary">{salt.label}(s) ⇌ {salt.plus}(aq) + {salt.n > 1 ? `${salt.n} ` : ''}{salt.minus}(aq)</p>
      <Plot p={p} xName="" yName="solubility (M)" xFmt={(v) => (v === 6 ? '1' : v === 2 || v === 4 ? `10${up(v - 6)}` : '')} yFmt={(v) => (v > 0 && v % 2 === 0 ? `10${up(v - 11)}` : '')} label={`Solubility of ${salt.label} against the ${salt.minus} already in the water, both on log scales`}>
        <path d={pts.map((x, i) => `${i ? 'L' : 'M'}${p.X(x + 6)} ${y(solubility(id, 10 ** x))}`).join('')} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <circle cx={p.X(e + 6)} cy={y(s)} r="6" strokeWidth="2" className="fill-warning-400 stroke-base-850" />
      </Plot>
      <p className="mt-1 text-center text-caption text-content-muted">{salt.minus} already in the water, in M (across). Each step is 100 times as big.</p>
      <Slider label={`${salt.minus} already there`} value={e} text={pure ? 'none' : `${sci(c)} M`} min={-6} max={0} step={0.5} onChange={setE} />
      <Readout rows={[
        ['Ksp', sci(salt.Ksp)],
        ['Solubility now', `${sci(s)} M`],
        ['In pure water', `${sci(s0)} M`],
        [`${salt.rule} now`, sci(s * (c + salt.n * s) ** salt.n)],
      ]}>
        <p>{pure
          ? `In pure water, all the ${salt.minus} comes from the salt.`
          : times < 1.1
            ? `This little ${salt.minus} hardly matters. The salt itself gives more.`
            : `About ${times < 10 ? times.toFixed(1) : Number(times.toPrecision(2)).toLocaleString('en-US')} times less dissolves than in pure water. The solubility changes, but Ksp doesn’t.`}</p>
      </Readout>
    </SimCard>
  );
}

function Mixing() {
  const [id, setId] = useState('PbI2');
  const [e1, setE1] = useState(-2);
  const [e2, setE2] = useState(-4);
  const [v2, setV2] = useState(100);
  const salt = SALTS[id];
  const m = mix(id, 10 ** e1, 100, 10 ** e2, v2);
  const drift = [[0.12, 0.3], [0.3, 0.7], [0.45, 0.22], [0.62, 0.62], [0.8, 0.35], [0.9, 0.78], [0.2, 0.5], [0.7, 0.12]];
  return (
    <SimCard title="Will a solid form?">
      <Picker label="Salt" list={LIST} id={id} onPick={setId} />
      <p className="mt-1 text-center text-body-sm text-content-secondary">Mix 100 mL of a {salt.plus} solution with a {salt.minus} solution.</p>
      <svg viewBox="0 0 320 130" className="mx-auto mt-3 block w-full max-w-lg" role="img" aria-label={m.forms ? `Solid ${salt.label} at the bottom of the beaker` : 'A clear solution'}>
        <path d="M100 8V112Q100 120 108 120H212Q220 120 220 112V8" fill="none" strokeWidth="2.5" className="stroke-content-muted" />
        <rect x="103" y="34" width="114" height="83" className="fill-info-900" />
        {m.forms && <path d="M104 117Q112 100 134 104T176 99T216 117Z" className="fill-warning-400" />}
        {drift.map(([x, y], i) => {
          const [cx, cy] = [108 + x * 104, 42 + y * 52];
          return i % 3 === 0 ? <circle key={i} cx={cx} cy={cy} r="5" className="fill-content-primary" /> : <circle key={i} cx={cx} cy={cy} r="4" strokeWidth="1.75" className="fill-none stroke-content-primary" />;
        })}
        <text x="160" y="26" textAnchor="middle" fontSize="12" className="fill-content-secondary">{m.forms ? `solid ${salt.label} forms` : 'stays clear'}</text>
      </svg>
      <LogBar Q={m.Q} Ksp={salt.Ksp} />
      <Legend items={[['bg-primary-400 rounded-full', 'Q right after mixing']]} />
      <Slider label={`${salt.plus} before mixing`} value={e1} text={`${sci(10 ** e1)} M`} min={-6} max={-1} step={0.5} onChange={setE1} />
      <Slider label={`${salt.minus} before mixing`} value={e2} text={`${sci(10 ** e2)} M`} min={-6} max={-1} step={0.5} onChange={setE2} />
      <Slider label={`Volume of the ${salt.minus} solution`} value={v2} text={`${v2} mL`} min={50} max={400} step={50} onChange={setV2} />
      <Readout rows={[
        [`${salt.plus} after mixing`, `${sci(m.a)} M`],
        [`${salt.minus} after mixing`, `${sci(m.b)} M`],
        [`Q = ${salt.rule}`, sci(m.Q)],
        ['Ksp', sci(salt.Ksp)],
      ]}>
        <p>{m.forms ? `Q is bigger than Ksp, so ${salt.label} precipitates until Q = Ksp.` : 'Q is smaller than Ksp, so all the ions stay in the solution.'} Mixing dilutes both solutions, so use the total volume of {100 + v2} mL first.</p>
      </Readout>
    </SimCard>
  );
}

export default function KspLab({ preset }) {
  return preset === 'mix' ? <Mixing /> : <CommonIon />;
}
