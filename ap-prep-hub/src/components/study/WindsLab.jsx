import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';
import { Arrow } from './VectorLab';

// Global wind belts and convection cells, AP Environmental Science 4.5. Rebuilt from Dan McCreary's "Global Wind
// and Convection Cell Model" MicroSim (CC BY-NC-SA 4.0). Without spin it shows one large cell per hemisphere.
const SPIN = [
  { to: 5, air: 'rises', wind: 'light winds', land: 'tropical rainforest' },
  { to: 24, air: 'moves toward the equator', wind: 'trade winds', from: 'east', land: 'rainforest and savanna' },
  { to: 35, air: 'sinks', wind: 'light winds', land: 'desert' },
  { to: 54, air: 'moves toward the pole', wind: 'westerlies', from: 'west', land: 'temperate forest and grassland' },
  { to: 65, air: 'rises', wind: 'stormy, changing', land: 'boreal forest' },
  { to: 84, air: 'moves toward the equator', wind: 'polar easterlies', from: 'east', land: 'tundra' },
  { to: 90, air: 'sinks', wind: 'light winds', land: 'ice' },
];
const STILL = [
  { to: 5, air: 'rises', wind: 'light winds' },
  { to: 84, air: 'moves toward the equator', wind: 'straight from the pole' },
  { to: 90, air: 'sinks', wind: 'light winds' },
];

/** The belt at a latitude (degrees, south is negative). Exported for tests. */
export function belt(lat, spin) {
  const b = (spin ? SPIN : STILL).find((z) => Math.abs(lat) <= z.to);
  const near = lat >= 0 ? 'north' : 'south';
  const far = lat >= 0 ? 'south' : 'north';
  // Winds are named for where they come from: trades from the equator's far side, westerlies from the equator side.
  return { ...b, from: b.from && `${b.from === 'east' ? near : far}${b.from}` };
}

const PX = { X: (x) => x, Y: (y) => y };
const Y = (lat) => 115 - lat * (10 / 9);
const half = (lat) => Math.sqrt(1e4 - (lat * (10 / 9)) ** 2);
const say = (lat) => (lat === 0 ? 'equator' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`);

export default function WindsLab() {
  const [mode, setMode] = useState('spin');
  const [lat, setLat] = useState(15);
  const spin = mode === 'spin';
  const b = belt(lat, spin);
  const wet = b.air === 'rises';
  const dry = b.air === 'sinks';
  return (
    <SimCard title="global winds">
      <Picker label="Earth" list={[{ id: 'spin', label: 'Earth spins' }, { id: 'still', label: 'No spin' }]} id={mode} onPick={setMode} />
      <svg viewBox="0 0 320 230" className="mx-auto w-full max-w-md" role="img" aria-label={`Surface winds on ${spin ? 'a spinning' : 'a still'} Earth. At ${say(lat)}: ${b.wind}`}>
        <circle cx="130" cy="115" r="100" strokeWidth="1.5" className="fill-info-500/20 stroke-content-muted" />
        {(spin ? [60, 30, 0, -30, -60] : [0]).map((l) => <line key={l} x1={130 - half(l)} x2={130 + half(l)} y1={Y(l)} y2={Y(l)} strokeDasharray="4 4" className="stroke-content-muted" />)}
        {[1, -1].flatMap((s) => (spin ? [[15, -1, -1], [45, 1, 1], [73, -1, -1]] : [[15, 0, -1], [45, 0, -1], [73, 0, -1]]).flatMap(([l, dx, dy]) => (l === 73 ? [130] : [80, 130, 180]).map((x) => {
          const y = Y(s * l);
          const [w, h] = [dx * 13, -s * dy * 9];
          return <Arrow key={`${s}${l}${x}`} p={PX} from={[x - w, y - h]} to={[x + w, y + h]} stroke="stroke-primary-400" fill="fill-primary-400" />;
        })))}
        {(spin ? [90, 60, 30, 0, -30, -60, -90] : [90, 0, -90]).map((l) => {
          const up = spin ? l % 60 === 0 : l === 0;
          return <text key={l} x="240" y={Y(l) + (l === 90 ? 8 : l === -90 ? 0 : 4)} fontSize="12" className={up ? 'fill-info-400' : 'fill-warning-400'}>{up ? 'air rises' : 'air sinks'}</text>;
        })}
        <line x1={130 - half(lat)} x2={130 + half(lat)} y1={Y(lat)} y2={Y(lat)} strokeWidth="3" className="stroke-content-primary" />
        <circle cx={130 - half(lat)} cy={Y(lat)} r="5" className="fill-content-primary" />
      </svg>
      <Slider label="Latitude" value={lat} text={say(lat)} min={-90} max={90} step={5} onChange={setLat} />
      <Readout rows={[['Surface air', b.air], ['Wind', b.wind], ...(b.from ? [['From the', b.from]] : []), ...(spin ? [['Land', b.land]] : [])]}>
        <p>{wet ? 'Rising air cools. Its water vapor condenses, so this belt is wet.' : dry ? 'Sinking air warms and holds on to its water vapor, so this belt is dry.' : spin ? `The Coriolis effect turns moving air to the ${lat > 0 ? 'right' : 'left'} in the ${lat > 0 ? 'Northern' : 'Southern'} Hemisphere.` : 'Without spin there is no Coriolis effect, so the wind blows straight from high pressure to low pressure.'}</p>
      </Readout>
    </SimCard>
  );
}
