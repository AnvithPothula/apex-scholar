import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, useSmooth } from './plot';
import { normalBetween, normalPdf } from './DistributionLab';

// Biased training data, AP CSP 5.3 (IOC-1.D). Original to Apex. A voice detector learns which
// pitches count as a voice from its recordings: the average plus or minus 1.5 standard deviations.
export const LOW = { mean: 120, sd: 20 };
export const HIGH = { mean: 210, sd: 25 };
export const WIDTH = 1.5;

/** What the detector learns when a share h (0 to 1) of its recordings are higher voices. Exported for tests. */
export function train(h) {
  const mean = (1 - h) * LOW.mean + h * HIGH.mean;
  const sd = Math.sqrt((1 - h) * (LOW.sd ** 2 + (LOW.mean - mean) ** 2) + h * (HIGH.sd ** 2 + (HIGH.mean - mean) ** 2));
  const lo = mean - WIDTH * sd;
  const hi = mean + WIDTH * sd;
  const low = normalBetween(LOW.mean, LOW.sd, lo, hi);
  const high = normalBetween(HIGH.mean, HIGH.sd, lo, hi);
  return { lo, hi, low, high, own: (1 - h) * low + h * high };
}
const pct = (v) => `${Math.round(100 * v)}%`;

export default function BiasLab() {
  const [h, setH] = useState(10);
  const s = useSmooth({ h });
  const r = train(h / 100);
  const v = train(s.h / 100);
  const p = makePlot([40, 340], [-0.0035, 0.023], 320, 190);
  const gap = Math.abs(r.low - r.high);
  const worse = r.low < r.high ? 'lower' : 'higher';
  return (
    <SimCard title="Biased training data">
      <p className="text-body-sm text-content-secondary mb-2">A phone learns which sounds are voices from recordings. Choose who is in the recordings.</p>
      <Plot p={p} xName="pitch (Hz)" yName="" xFmt={(x) => x} yFmt={() => null} label={`The phone accepts pitches from ${Math.round(r.lo)} to ${Math.round(r.hi)} hertz`}>
        <rect x={p.X(v.lo)} y={p.Y(0.023)} width={p.X(v.hi) - p.X(v.lo)} height={p.Y(0) - p.Y(0.023)} className="fill-content-muted" opacity="0.22" />
        <path d={curve(p, (x) => normalPdf(x, LOW.mean, LOW.sd))} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        <path d={curve(p, (x) => normalPdf(x, HIGH.mean, HIGH.sd))} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'lower voices'], ['bg-warning-400', 'higher voices'], ['bg-content-muted', 'accepted by the phone']]} />
      <Slider label="Higher voices in the recordings" value={h} text={`${h}%`} min={0} max={100} step={5} onChange={setH} />
      <Readout rows={[
        ['Lower voices recognized', pct(r.low)],
        ['Higher voices recognized', pct(r.high)],
        ['Score on its own recordings', pct(r.own)],
      ]}>
        <p>{gap < 0.12
          ? 'Both groups are in the recordings in similar numbers, so the phone works about equally well for both.'
          : `The phone fails ${worse} voices much more often. Its score on its own recordings hides this, because few of them have ${worse} voices.`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">This is a simple model with made-up voices, not a real phone.</p>
    </SimCard>
  );
}
