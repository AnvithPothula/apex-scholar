import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn, num, useSmooth } from './plot';

// Why Gothic walls could turn into glass, AP Art History 3.1 and 3.4 (works 58
// and 60). Original to Apex. The vault pushes outward as an arch does: span
// squared over rise. The wall must be heavy enough not to tip over.
const A = 6; // half the width of the nave, m
const LOAD = 20; // weight of vault and roof, kN per square meter of floor
const STONE = 22; // weight of stone, kN per cubic meter

/** Sideways push (kN per meter of nave) and the wall thickness that can hold it alone (m). Exported for tests. */
export function nave({ rise, wall }) {
  const push = (LOAD * (2 * A) ** 2) / (8 * rise);
  const down = LOAD * A;
  // Tipping about the outer foot: (stone weight)(t/2) + (vault weight)(t) = push × height.
  const thick = (Math.sqrt(down ** 2 + 2 * STONE * wall ** 2 * push) - down) / (STONE * wall);
  return { push, thick, ofRound: A / rise };
}

export const CHURCHES = [
  { id: 'foy', label: 'Like Sainte-Foy', rise: 6, wall: 15, flyers: false },
  { id: 'chartres', label: 'Like Chartres', rise: 10, wall: 26, flyers: true },
];

const PX = 4.6;
const [MID, FLOOR] = [160, 226];

export default function CathedralLab() {
  const [rise, setRise] = useState(6);
  const [wall, setWall] = useState(15);
  const [flyers, setFlyers] = useState(false);
  const now = CHURCHES.find((c) => c.rise === rise && c.wall === wall && c.flyers === flyers);
  const r = nave({ rise, wall });
  const [sr, sw] = [useSmooth(rise), useSmooth(wall)];
  const spring = FLOOR - sw * PX; // where the vault starts
  const a = A * PX;
  const R = ((A * A + sr * sr) / (2 * A)) * PX; // each side is part of a circle; at a rise of 6 the two make a half circle
  const t = (flyers ? 0.9 : r.thick) * PX;
  const arch = (half, lift, rad, flip) => `${MID - half},${spring} A${rad},${rad} 0 0 1 ${MID},${spring - lift} A${rad},${rad} 0 0 1 ${MID + half},${spring}${flip}`;
  const arrow = 10 + 26 * r.ofRound;
  return (
    <SimCard title="From thick walls to walls of glass">
      <Picker label="Church" list={CHURCHES} id={now?.id} onPick={(id) => { const c = CHURCHES.find((x) => x.id === id); setRise(c.rise); setWall(c.wall); setFlyers(c.flyers); }} />
      <svg viewBox="0 0 320 234" className="mx-auto block w-full max-w-lg" role="img" aria-label={`A church cut across the nave. The ${rise === 6 ? 'round' : 'pointed'} vault pushes out with ${Math.round(r.ofRound * 100)} percent of the push of a round one. ${flyers ? 'Flying buttresses carry it, and the walls are glass.' : `The walls must be ${num(r.thick, 1)} meters thick.`}`}>
        <line x1="4" x2="316" y1={FLOOR + 1} y2={FLOOR + 1} strokeWidth="2" className="stroke-content-muted" />
        <path d={`M${arch(a, sr * PX, R, '')}`} fill="none" strokeWidth="5" className="stroke-warning-400" />
        {[-1, 1].map((s) => {
          const inner = MID + s * a;
          const x = s < 0 ? inner - t : inner;
          const pier = MID + s * 82;
          return (
            <g key={s}>
              <rect x={x} y={spring} width={t} height={sw * PX} className="fill-warning-400" />
              {flyers && <rect x={x} y={spring + 6} width={t} height={sw * PX * 0.4} className="fill-info-400" />}
              {flyers && <rect x={x} y={spring + sw * PX * 0.58} width={t} height={sw * PX * 0.3} className="fill-info-400" />}
              {flyers && (
                <>
                  <rect x={pier - 6} y={spring + 20} width="12" height={FLOOR - spring - 20} className="fill-primary-500" />
                  <path d={`M${inner + s * t},${spring + 2} Q${(inner + pier) / 2},${spring + 4} ${pier},${spring + 24}`} fill="none" strokeWidth="5" className="stroke-primary-500" />
                </>
              )}
              <g className="stroke-error-400 fill-error-400" strokeWidth="2.5">
                <line x1={inner + s * (t + 3)} x2={inner + s * (t + 3 + arrow)} y1={spring - 6} y2={spring - 6} />
                <path d={`M${inner + s * (t + 9 + arrow)},${spring - 6} l${-s * 8},-4.5 v9z`} strokeWidth="0" />
              </g>
            </g>
          );
        })}
        <circle cx={MID} cy={FLOOR - 7.6} r="1.5" className="fill-content-primary" />
        <line x1={MID} x2={MID} y1={FLOOR - 6} y2={FLOOR} strokeWidth="2" className="stroke-content-primary" />
      </svg>
      <Legend items={[['bg-warning-400', 'stone'], ['bg-error-400', 'outward push'], ...(flyers ? [['bg-primary-500', 'flying buttress'], ['bg-info-400', 'glass']] : [])]} />
      <Slider label="Height of the arch" value={rise} text={rise === 6 ? '6 m (round)' : `${rise} m (pointed)`} min={6} max={12} step={1} onChange={setRise} />
      <Slider label="Height of the wall" value={wall} text={`${wall} m`} min={10} max={30} step={1} onChange={setWall} />
      <button type="button" aria-pressed={flyers} onClick={() => setFlyers((v) => !v)} className={`${btn(flyers)} mb-3`}>Flying buttresses</button>
      <Readout rows={[
        ['Outward push (round arch: 100%)', `${Math.round(r.ofRound * 100)}%`],
        ['What holds it up', flyers ? 'buttresses outside' : `walls ${num(r.thick, 1)} m thick`],
        ['Ceiling height', `${rise + wall} m`],
      ]}>
        <p>{flyers
          ? 'The push travels over the side aisles and down the outer piers. The wall between has little to do, so it can be opened up for stained glass.'
          : rise === 6
            ? 'A round arch pushes out hard. Without help, the walls must be thick, and big windows would weaken them. Romanesque churches are heavy and dim.'
            : 'A pointed arch sends more of its weight down and less of it outward, so the walls can be thinner. They still have to hold the push alone.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A simple model of a nave 12 m wide. The small figure is about 2 m tall. Real churches also have ribs, aisles and galleries that share the load.</p>
    </SimCard>
  );
}
