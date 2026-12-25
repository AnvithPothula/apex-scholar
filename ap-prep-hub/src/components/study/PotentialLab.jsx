import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, usePlay } from './plot';

// Potential along a line and the field that comes from its slope, E = −dV/dx. AP Physics C: E&M.
const k = 900; // k × 1 nC with distances in cm, in V·cm

const point = (x, c, q) => (k * q) / Math.abs(x - c);
const pointE = (x, c, q) => (k * q * Math.sign(x - c)) / (x - c) ** 2;
/** x in cm, V in volts, E in V/cm. The straight-line graph is the kind the exam draws. */
const SOURCES = {
  segments: {
    label: 'Straight lines', x: [0, 8], V: [-160, 260], E: [-130, 130], start: 1,
    v: (x) => (x <= 2 ? 100 * x : x <= 4 ? 200 : 200 - 75 * (x - 4)),
    e: (x) => (x < 2 ? -100 : x < 4 ? 0 : 75),
    about: 'This V graph is made of straight lines, so E is constant on each one.',
  },
  point: {
    label: 'Point charge', x: [2, 8], V: [-60, 580], E: [-30, 250], start: 3,
    v: (x) => point(x, 0, 1), e: (x) => pointE(x, 0, 1),
    about: 'A +1 nC charge sits at x = 0. V falls as 1/x and E falls as 1/x².',
  },
  ring: {
    label: 'Ring', x: [-6, 6], V: [-60, 580], E: [-110, 110], start: 1.4,
    v: (x) => k / Math.hypot(x, 2), e: (x) => (k * x) / Math.hypot(x, 2) ** 3,
    about: 'A +1 nC ring of radius 2 cm is centered at x = 0. At the center V is highest, and E is zero.',
  },
  equal: {
    label: 'Two + charges', x: [-3, 3], V: [-60, 640], E: [-250, 250], start: -2,
    v: (x) => point(x, -5, 1) + point(x, 5, 1), e: (x) => pointE(x, -5, 1) + pointE(x, 5, 1),
    about: 'Charges of +1 nC sit at x = −5 cm and x = 5 cm. Halfway between them E is zero, but V is not.',
  },
  opposite: {
    label: '+ and − charges', x: [-3, 3], V: [-420, 420], E: [-40, 270], start: 0,
    v: (x) => point(x, -5, 1) + point(x, 5, -1), e: (x) => pointE(x, -5, 1) + pointE(x, 5, -1),
    about: 'A +1 nC charge is at x = −5 cm and a −1 nC charge is at x = 5 cm. Halfway between them V is zero, but E is not.',
  },
};
/** V in volts and E in V/cm at x cm. Exported for tests. */
export const potentialAt = (id, x) => ({ V: SOURCES[id].v(x), E: SOURCES[id].e(x) });
export const SOURCE_IDS = Object.keys(SOURCES);

const LIST = Object.entries(SOURCES).map(([id, { label }]) => ({ id, label }));

export default function PotentialLab({ preset }) {
  const first = SOURCES[preset] ? preset : 'segments';
  const [id, setId] = useState(first);
  const [x, setX] = useState(SOURCES[first].start);
  const [sign, setSign] = useState(1);
  const s = SOURCES[id];
  const play = usePlay(x, setX, { min: s.x[0], max: s.x[1], seconds: 7 });
  const { V, E } = potentialAt(id, x);
  const w = s.x[1] - s.x[0];
  const range = [s.x[0] - 0.15 * w - (s.x[0] > 0 ? s.x[0] : 0), s.x[1] + 0.14 * w];
  const pv = makePlot(range, s.V, 320, 190);
  const pe = makePlot(range, s.E, 320, 170);
  const corner = id === 'segments' && (Math.abs(x - 2) < 0.01 || Math.abs(x - 4) < 0.01);
  const run = w * 0.13;
  const force = corner || Math.abs(E) < 0.05 ? 'none' : E * sign > 0 ? 'right' : 'left';
  const pick = (next) => { play.stop?.(); setId(next); setX(SOURCES[next].start); };
  return (
    <SimCard title="Field from potential">
      <Picker label="Source" list={LIST} id={id} onPick={pick} />
      <div className="mt-3">
        <Plot p={pv} label="Potential against position" xName="x (cm)" yName="V (V)">
          <path d={curve(pv, s.v, s.x)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
          {!corner && <line x1={pv.X(x - run)} x2={pv.X(x + run)} y1={pv.Y(V + E * run)} y2={pv.Y(V - E * run)} strokeWidth="2" className="stroke-warning-400" />}
          <circle cx={pv.X(x)} cy={pv.Y(V)} r="5" className="fill-warning-400" />
        </Plot>
        <Plot p={pe} label="Field against position" xName="x (cm)" yName="E (V/cm)">
          {id === 'segments'
            ? <path d={`M${pe.X(0)} ${pe.Y(-100)}H${pe.X(2)}M${pe.X(2)} ${pe.Y(0)}H${pe.X(4)}M${pe.X(4)} ${pe.Y(75)}H${pe.X(8)}`} strokeWidth="2.5" className="stroke-accent-400" />
            : <path d={curve(pe, s.e, s.x)} fill="none" strokeWidth="2.5" className="stroke-accent-400" />}
          {!corner && <circle cx={pe.X(x)} cy={pe.Y(E)} r="5" className="fill-warning-400" />}
        </Plot>
        <Legend items={[['bg-primary-400', 'potential V'], ['bg-accent-400', 'field E'], ['bg-warning-400', 'your position']]} />
      </div>
      <Slider label="Position" value={x} text={`${num(x, 1)} cm`} play={play} onChange={setX} min={s.x[0]} max={s.x[1]} step={0.1} />
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Charge placed here">
        <button type="button" aria-pressed={sign > 0} onClick={() => setSign(1)} className={btn(sign > 0)}>Place a + charge</button>
        <button type="button" aria-pressed={sign < 0} onClick={() => setSign(-1)} className={btn(sign < 0)}>Place a − charge</button>
      </div>
      <Readout playing={play.playing} rows={[
        ['Potential V', `${num(V, 0)} V`],
        ['Slope of the V graph', corner ? 'changes here' : `${num(-E, 1)} V/cm`],
        ['Field E = −slope', corner ? 'jumps here' : `${num(E, 1)} V/cm`],
        [`Force on the ${sign > 0 ? '+' : '−'} charge`, corner ? 'changes here' : force === 'none' ? 'none' : `to the ${force}`],
      ]}>
        <p>{s.about}</p>
      </Readout>
    </SimCard>
  );
}
