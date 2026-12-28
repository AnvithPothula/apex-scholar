import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, tex, useFrame, useSmooth } from './plot';

/**
 * A hand shakes the top of a spring: resonance (Mechanics 7.3.A.4, AP Physics 1
 * 7.3). Built from the "Driven Oscillator" and "Resonance Amplitude vs. Driving
 * Frequency" MicroSims in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0).
 */
export const HAND = 1; // cm the hand moves up and down
const K = 40; // N/m
export const DAMP = [{ id: 'low', label: 'Little drag', z: 0.05 }, { id: 'mid', label: 'Some drag', z: 0.1 }, { id: 'high', label: 'A lot of drag', z: 0.25 }];

/** The settled motion: amplitude in cm and how far the block lags the hand (radians). f in Hz. */
export function driven({ m, f, z }) {
  const f0 = Math.sqrt(K / m) / (2 * Math.PI);
  const r = f / f0;
  return { f0, r, A: HAND / Math.hypot(1 - r * r, 2 * z * r), lag: Math.atan2(2 * z * r, 1 - r * r) };
}

const p = makePlot([0, 3], [0, 11], 320, 190);
const PX = 6.5; // px per cm

export default function ResonanceLab() {
  const [m, setM] = useState(1);
  const [f, setF] = useState(0.4);
  const [damp, setDamp] = useState('low');
  const [phase, setPhase] = useState(0);
  const { z } = DAMP.find((d) => d.id === damp);
  const s = driven({ m, f, z });
  const shown = useSmooth({ A: s.A, lag: s.lag }, 4);
  const ref = useFrame((dt) => setPhase((v) => (v + 2 * Math.PI * f * dt) % (2 * Math.PI)));
  const hand = 22 - HAND * PX * Math.cos(phase);
  const y = 128 - shown.A * PX * Math.cos(phase - shown.lag);
  const h = 22 + m * 6;
  const zig = Array.from({ length: 15 }, (_, i) => `${i ? 'L' : 'M'}${i === 0 || i === 14 ? 100 : i % 2 ? 91 : 109},${(hand + ((y - h / 2 - hand) * i) / 14).toFixed(1)}`).join('');
  const near = Math.abs(s.r - 1) < 0.07;
  return (
    <SimCard title="Shake a spring">
      <svg ref={ref} viewBox="0 0 320 226" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`The hand moves 1 centimeter up and down ${num(f)} times a second. The block moves ${num(s.A, 1)} centimeters up and down.`}>
        <path d="M60 128H140" strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
        <path d={zig} fill="none" strokeWidth="2" className="stroke-content-secondary" />
        <rect x="76" y={hand - 9} width="48" height="10" rx="4" className="fill-warning-400" />
        <rect x={100 - 14 - m * 4} y={y - h / 2} width={28 + m * 8} height={h} rx="3" className="fill-accent-500" />
        <path d={`M160,${128 - shown.A * PX}V${128 + shown.A * PX}M154,${128 - shown.A * PX}h12M154,${128 + shown.A * PX}h12`} fill="none" strokeWidth="2" className="stroke-primary-400" />
        <text x="174" y="132" fontSize="13" className="fill-content-primary">{`${num(s.A, 1)} cm up and down`}</text>
        <text x="134" y="24" fontSize="12" className="fill-content-secondary">hand: 1 cm up and down</text>
      </svg>
      <Slider label="Shake at" value={f} text={`${num(f)} Hz`} min={0.1} max={3} step={0.01} onChange={setF} />
      <Slider label="Mass of the block" value={m} text={`${num(m)} kg`} min={0.25} max={2} step={0.25} onChange={setM} />
      <div className="mt-3"><Picker label="Drag" list={DAMP} id={damp} onPick={setDamp} /></div>
      <Plot p={p} xName="f (Hz)" yName="amplitude (cm)" label={`Amplitude against shaking frequency. The peak is near ${num(s.f0)} hertz.`}>
        <line x1={p.X(s.f0)} x2={p.X(s.f0)} y1="0" y2="190" strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
        <path d={curve(p, (x) => driven({ m, f: x, z }).A)} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <circle cx={p.X(f)} cy={p.Y(s.A)} r="5.5" className="fill-primary-400" />
      </Plot>
      <Readout rows={[
        [tex`Natural frequency, \(\frac{1}{2\pi}\sqrt{k/m}\)`, `${num(s.f0)} Hz`], ['Shaking frequency', `${num(f)} Hz`], ['Amplitude of the block', `${num(s.A, 1)} cm`],
      ]}>
        <p>{near ? 'Resonance. The hand shakes at the natural frequency, so every push adds energy and the block swings much farther than the hand.'
          : s.r < 0.5 ? 'You shake slowly, so the block follows the hand and moves about as far as it does.'
            : s.r < 1 ? 'You are getting closer to the natural frequency, and the amplitude is growing.'
              : s.r > 1.5 ? 'You shake too fast. The block can’t keep up, so it hardly moves.' : 'You are above the natural frequency, so the amplitude drops again.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Spring constant 40 N/m. This is the motion after it has settled down. The dashed line in the graph marks the natural frequency. With a lot of drag, the peak sits slightly below it.</p>
    </SimCard>
  );
}
