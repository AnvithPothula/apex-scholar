import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, useSmooth } from './plot';
import { AdAsGraph, adas } from './AdAsLab';

/**
 * Fiscal and monetary policy together (AP Macro 5.1): what is certain, and what depends on the sizes. Based on the
 * Monetary and Fiscal Policy Dashboard MicroSim in Dan McCreary's "Economics" (CC BY-NC-SA 4.0).
 */
export const STARTS = { recession: 'AD fell: recession', inflation: 'AD rose: inflation' };
/** f and m run from −3 (strong contraction) to +3 (strong expansion). Each step shifts AD by 20. */
export function mix({ start, f, m }) {
  const base = start === 'recession' ? -80 : 80;
  const shift = 20 * (f + m);
  const dir = Math.sign(base + shift) >= 0 ? 'demand-up' : 'demand-down';
  const r = adas({ event: dir, size: Math.abs(base + shift) });
  const same = f * m > 0;
  const word = (x) => (x > 0 ? 'up' : 'down');
  return {
    ...r, shift, rate: 5 + 0.5 * (f - m),
    // what a student can say from the directions alone
    adSure: f === 0 && m === 0 ? 'no change' : f * m < 0 ? 'can’t tell' : word(f + m),
    rateSure: f === 0 && m === 0 ? 'no change' : same ? 'can’t tell' : word(f - m),
  };
}
const NAMES = ['strong contraction', 'contraction', 'mild contraction', 'none', 'mild expansion', 'expansion', 'strong expansion'];

export default function PolicyMixLab() {
  const [start, setStart] = useState('recession');
  const [f, setF] = useState(0);
  const [m, setM] = useState(0);
  const s = mix({ start, f, m });
  const g = useSmooth({ a: s.a, s: s.s, l: s.l }, 6);
  const gap = Math.round(s.gap);
  return (
    <SimCard title="Mix two policies">
      <p className="mb-1 text-body-sm text-content-secondary">The economy starts with:</p>
      <Picker label="Starting point" list={Object.entries(STARTS).map(([id, label]) => ({ id, label }))} id={start} onPick={(id) => { setStart(id); setF(0); setM(0); }} />
      <Slider label="Fiscal policy" value={f} text={NAMES[f + 3]} min={-3} max={3} step={1} onChange={setF} />
      <Slider label="Monetary policy" value={m} text={NAMES[m + 3]} min={-3} max={3} step={1} onChange={setM} />
      <AdAsGraph g={g} m={s} />
      <Readout rows={[
        ['Unemployment (natural: 5%)', `${s.u.toFixed(1)}%`], ['Price level', s.p.toFixed(1)], ['Interest rate (was 5%)', `${s.rate.toFixed(1)}%`],
        ['AD, from directions alone', s.adSure], ['Rate, from directions alone', s.rateSure],
      ]}>
        <p>{gap === 0 ? 'Output is at full employment. Find another mix that also gets here, and compare the interest rates.' : `There is still ${gap < 0 ? 'a recessionary' : 'an inflationary'} gap of $${Math.abs(gap)} billion.`}</p>
        {f * m > 0 && <p className="mt-1">Both policies push AD the same way. They push the interest rate in opposite ways, so the result depends on their sizes.</p>}
        {f * m < 0 && <p className="mt-1">The policies push AD in opposite ways, so the effect on output depends on their sizes. Both push the interest rate {f > 0 ? 'up' : 'down'}.</p>}
      </Readout>
    </SimCard>
  );
}
