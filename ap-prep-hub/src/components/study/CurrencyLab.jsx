import React, { useState } from 'react';
import { Readout, SimCard, Slider, useSmooth } from './plot';

// What a stronger or weaker dollar does to prices and trade (AP Macro 6.2, 6.5).
// Based on Dan McCreary's "Exchange Rate Explorer" MicroSim (CC BY-NC-SA 4.0),
// rebuilt around one rate and its inverse, with net exports added.
// The rate and the trade flows are made up.

/** At `rate` euros per dollar: the inverse, two prices abroad, and trade in $ billions. */
export function currency(rate) {
  const exports = 300 - 300 * (rate - 1);
  const imports = 300 + 300 * (rate - 1);
  return { inverse: 1 / rate, bike: 600 * rate, car: 30000 / rate, exports, imports, net: exports - imports };
}

const whole = (v) => Math.round(v).toLocaleString('en-US');

export default function CurrencyLab() {
  const [rate, setRate] = useState(1);
  const c = currency(rate);
  const g = useSmooth({ x: c.exports, m: c.imports }, 6);
  const net = Math.round(c.net);
  const state = rate > 1 ? 'up' : rate < 1 ? 'down' : 'same';
  const bar = (label, v, cls) => (
    <div className="mt-2">
      <p className="flex justify-between text-body-sm text-content-secondary"><span>{label}</span><span className="font-semibold text-content-primary">${whole(v)} billion</span></p>
      <div className="h-3 rounded bg-base-800 mt-1"><div className={`h-3 rounded ${cls}`} style={{ width: `${(v / 400) * 100}%` }} /></div>
    </div>
  );
  return (
    <SimCard title="What does a stronger dollar do?">
      <Slider label="1 dollar buys" value={rate} text={`€${rate.toFixed(2)}`} onChange={setRate} min={0.7} max={1.3} step={0.05} />
      <Readout rows={[
        ['1 euro buys', `$${c.inverse.toFixed(2)}`],
        ['A $600 US bike, in Europe', `€${whole(c.bike)}`],
        ['A €30,000 European car, in the US', `$${whole(c.car)}`],
      ]} />
      <div className="mt-3">
        {bar('US exports', g.x, 'bg-info-500')}
        {bar('US imports', g.m, 'bg-warning-500')}
      </div>
      <Readout rows={[
        ['The dollar, compared with €1.00', { up: 'appreciated', down: 'depreciated', same: 'no change' }[state]],
        ['US net exports', `${net < 0 ? '−' : ''}$${Math.abs(net)} billion`],
        ['US aggregate demand', { up: 'shifts left', down: 'shifts right', same: 'no change' }[state]],
      ]}>
        <p>{{
          up: 'US goods cost Europeans more, so the US exports less. European goods cost Americans less, so the US imports more. Travelers from the US are better off, and US exporters are worse off.',
          down: 'US goods cost Europeans less, so the US exports more. European goods cost Americans more, so the US imports less. US exporters are better off, and travelers from the US are worse off.',
          same: 'Move the slider to the right to make the dollar stronger.',
        }[state]}</p>
      </Readout>
    </SimCard>
  );
}
