import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num, useSmooth } from './plot';

// The greenhouse effect as an energy balance. AP Environmental Science 9.3–9.4. Starts from Dan McCreary's Greenhouse
// Effect Energy Balance (a CO2 slider and a temperature); the balance in units of sunlight and the drawing are new.
export const BEFORE = 280; // ppm of CO2 before industry
export const NOW = 427; // NOAA's average for 2025, Mauna Loa
/** Average surface temperature in °C once the oceans have caught up: 3 °C for each doubling of CO2. */
export const surface = (gases, co2) => (gases ? 14 + 3 * Math.log2(co2 / BEFORE) : -18);
/** Energy flows for every 100 units of sunlight that Earth absorbs. Infrared leaving the ground follows T⁴. */
export function flows(gases, co2) {
  const up = gases ? (100 * 5.67e-8 * (surface(gases, co2) + 273.15) ** 4) / 240 : 100;
  return { sun: 100, up, back: up - 100, out: 100 };
}
const dots = Array.from({ length: 50 }, (_, i) => [8 + ((i * 0.618034) % 1) * 304, 58 + ((i * 0.754878) % 1) * 44]);

/** A vertical arrow whose width shows how much energy it carries. */
const Arrow = ({ x, from, to, amount, cls }) => {
  const w = amount / 6;
  const dir = Math.sign(to - from);
  const head = w / 2 + 6;
  return amount < 1 ? null : <path d={`M${x - w / 2},${from}V${to - dir * 12}H${x - head}L${x},${to}L${x + head},${to - dir * 12}H${x + w / 2}V${from}z`} className={cls} opacity="0.9" />;
};

export default function GreenhouseLab() {
  const [gases, setGases] = useState(true);
  const [co2, setCo2] = useState(BEFORE);
  const t = surface(gases, co2);
  const f = flows(gases, co2);
  const s = useSmooth({ up: f.up, back: f.back, t });
  const level = Math.max(0, Math.min(1, (s.t + 25) / 50));
  return (
    <SimCard title="Earth’s blanket">
      <Picker label="Greenhouse gases" id={gases ? 'yes' : 'no'} onPick={(v) => setGases(v === 'yes')} list={[{ id: 'yes', label: 'With greenhouse gases' }, { id: 'no', label: 'Without them' }]} />
      <svg viewBox="0 0 360 200" className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`Of every 100 units of sunlight absorbed, ${num(f.up, 0)} units of infrared leave the ground, ${num(f.back, 0)} come back down and 100 reach space. The ground is ${num(t, 1)} °C.`}>
        <rect width="320" height="200" rx="6" className="fill-base-900" />
        {gases && <rect y="52" width="320" height="56" className="fill-warning-500" opacity="0.12" />}
        {gases && dots.slice(0, Math.round(co2 / 20)).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" className="fill-warning-500" />)}
        <rect y="168" width="320" height="32" rx="6" className={gases ? 'fill-success-500' : 'fill-info-400'} opacity="0.55" />
        <Arrow x={48} from={22} to={168} amount={100} cls="fill-warning-400" />
        <Arrow x={148} from={168} to={gases ? 108 : 18} amount={s.up} cls="fill-error-500" />
        <Arrow x={222} from={102} to={168} amount={s.back} cls="fill-error-500" />
        {gases && <Arrow x={148} from={52} to={18} amount={100} cls="fill-error-500" />}
        <g fontSize="12" className="fill-content-primary">
          <text x="64" y="34">sunlight 100</text>
          <text x="166" y="34">to space 100</text>
          <text x="126" y="142" textAnchor="end">up {num(f.up, 0)}</text>
          {f.back >= 1 && <text x="240" y="142">back {num(f.back, 0)}</text>}
          <text x="160" y="188" textAnchor="middle" fontWeight="600">ground: {num(t, 1)} °C</text>
        </g>
        <rect x="334" y="20" width="12" height="160" rx="6" className="fill-base-800 stroke-border-strong" />
        <rect x="336" y={178 - 156 * level} width="8" height={156 * level} rx="4" className="fill-error-500" />
      </svg>
      <p className="mt-1 text-center text-caption text-content-muted">Red arrows are infrared, which is heat. A wider arrow carries more energy.</p>
      {gases && <Slider label="Carbon dioxide in the air" value={co2} text={`${co2} ppm`} min={BEFORE} max={1000} step={1} onChange={setCo2} />}
      {gases && <div className="mt-2"><Picker label="Jump to" id={co2} onPick={setCo2} list={[{ id: BEFORE, label: 'Before industry' }, { id: NOW, label: '2025' }, { id: 560, label: 'Doubled' }]} /></div>}
      <Readout rows={[['Average ground temperature', `${num(t, 1)} °C`], ['Compared with before industry', !gases ? `${num(t - 14, 0)} °C` : t - 14 < 0.05 ? 'the same' : `+${num(t - 14, 1)} °C`]]}>
        <p>{!gases ? 'All the infrared goes straight to space. The ground stays below freezing, and most life could not exist.'
          : co2 === BEFORE ? 'Greenhouse gases absorb infrared and send part of it back. This is natural, and life needs it.'
            : 'More gas sends more infrared back, so the ground warms until 100 units reach space again.'}</p>
        {gases && co2 > BEFORE && <p>This is the final temperature. Oceans warm slowly, so the real one is reached many years later.</p>}
      </Readout>
    </SimCard>
  );
}
