import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, btn, num, useSmooth } from './plot';

// Urban runoff, AP Environmental Science 5.10 and 5.13. Original to Apex. Runoff = rain × share that runs off, for one hectare.
const RUNS_OFF = { paved: 0.95, porous: 0.3, lawn: 0.25, trees: 0.1 }; // typical runoff coefficients, rounded
const DRAIN = 250; // m³ the storm drain can carry

/** Where a storm's water goes on one hectare (10 m³ per mm of rain). Exported for tests. */
export function storm({ rain, paved, porous, trees }) {
  const total = rain * 10;
  const share = (paved / 100) * (porous ? RUNS_OFF.porous : RUNS_OFF.paved) + (1 - paved / 100) * (trees ? RUNS_OFF.trees : RUNS_OFF.lawn);
  const runoff = total * share;
  return { total, runoff, soaks: total - runoff, share: share * 100, flood: Math.max(0, runoff - DRAIN) };
}

export default function RunoffLab() {
  const [rain, setRain] = useState(50);
  const [paved, setPaved] = useState(70);
  const [porous, setPorous] = useState(false);
  const [trees, setTrees] = useState(false);
  const r = storm({ rain, paved, porous, trees });
  const run = useSmooth(r.runoff);
  const top = Math.min(100, (run / 1000) * 100);
  return (
    <SimCard title="Where does the rain go?">
      <svg viewBox="0 0 320 128" className="mx-auto w-full max-w-md" role="img" aria-label={`A city block that is ${paved}% paved. ${num(r.share, 0)}% of the rain runs off.`}>
        {Array.from({ length: 40 }, (_, i) => {
          // spreads the paved squares over the block in a fixed order
          const hard = ((i * 17) % 40) < Math.round(paved * 0.4);
          const [x, y] = [(i % 10) * 32, Math.floor(i / 10) * 32];
          return (
            <g key={i}>
              <rect x={x + 1} y={y + 1} width="30" height="30" rx="3" className={hard ? (porous ? 'fill-content-muted/40' : 'fill-content-muted') : 'fill-success-500/40'} />
              {hard && porous && [8, 16, 24].map((k) => <circle key={k} cx={x + k} cy={y + 16} r="2" className="fill-info-400" />)}
              {!hard && trees && <circle cx={x + 16} cy={y + 16} r="9" className="fill-success-500" />}
            </g>
          );
        })}
      </svg>
      <Legend items={[[porous ? 'bg-content-muted/40' : 'bg-content-muted', porous ? 'permeable pavement' : 'pavement and roofs'], [trees ? 'bg-success-500' : 'bg-success-500/40', trees ? 'trees' : 'lawn']]} />
      <div className="my-3 text-body-sm text-content-secondary">
        <div className="flex justify-between"><span>Water in the storm drain</span><span className="font-semibold text-content-primary">{num(r.runoff, 0)} m³</span></div>
        <div className="relative h-5 mt-1 rounded bg-base-900 border border-border overflow-hidden">
          <span className={`absolute inset-y-0 left-0 ${r.flood ? 'bg-error-400' : 'bg-info-400'}`} style={{ width: `${top}%` }} />
          <span className="absolute inset-y-0 w-0.5 bg-content-primary" style={{ left: `${DRAIN / 10}%` }} />
        </div>
        <p className="mt-1">The line marks what the drain can carry: {DRAIN} m³.</p>
      </div>
      <Slider label="Covered by pavement and roofs" value={paved} text={`${paved}%`} min={0} max={100} step={5} onChange={setPaved} />
      <Slider label="Rain in the storm" value={rain} text={`${rain} mm`} min={10} max={100} step={5} onChange={setRain} />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={porous} className={btn(porous)} onClick={() => setPorous(!porous)}>Permeable pavement</button>
        <button type="button" aria-pressed={trees} className={btn(trees)} onClick={() => setTrees(!trees)}>Plant trees</button>
      </div>
      <Readout rows={[
        ['Runs off', `${num(r.share, 0)}% of the rain`],
        ['Soaks in', `${num(r.soaks, 0)} m³`],
        ['Street flooding', r.flood ? `${num(r.flood, 0)} m³` : 'none'],
      ]}>
        <p>{r.flood
          ? 'More water runs off than the drain can carry, so streets flood. The water also carries oil, trash and fertilizer into streams.'
          : 'The drain can carry this water. The rest soaks into the ground, where soil cleans it and it refills groundwater.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">One city block of 1 hectare, with typical shares of runoff for each surface. Real soil also fills up in a long storm.</p>
    </SimCard>
  );
}
