import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider } from './plot';
import { Arrow } from './VectorLab';

// El Niño and La Niña, AP Environmental Science 4.9. A sketch of the tropical Pacific, not a forecast model.
const PHASES = {
  nino: { name: 'El Niño', west: 'dry, more fires', east: 'warm, heavy rain', upwelling: 'weak', fish: 'fewer fish', note: 'Weak trade winds let warm water spread east. It stops cold, nutrient-rich water from rising.' },
  normal: { name: 'Normal', west: 'warm and wet', east: 'cool and dry', upwelling: 'steady', fish: 'good fishing', note: 'Trade winds push warm water west. Cold, nutrient-rich water rises near South America.' },
  nina: { name: 'La Niña', west: 'very wet, floods', east: 'colder and drier', upwelling: 'strong', fish: 'very good fishing', note: 'Strong trade winds push even more warm water west. More cold water rises in the east.' },
};

/** The phase for a trade wind strength from 0 to 100. Exported for tests. */
export const phase = (wind) => (wind < 35 ? 'nino' : wind > 75 ? 'nina' : 'normal');

const PX = { X: (x) => x, Y: (y) => y };
const SEA = 88;

export default function EnsoLab() {
  const [wind, setWind] = useState(55);
  const id = phase(wind);
  const f = PHASES[id];
  const [left, right] = [20 + wind * 0.5, 45 - wind * 0.42]; // depth of the warm layer at each side
  const cloud = Math.max(62, 235 - 2.9 * wind);
  return (
    <SimCard title="El Niño and La Niña">
      <svg viewBox="0 0 320 185" className="mx-auto w-full max-w-md" role="img" aria-label={`${f.name}. The Pacific Ocean from Asia and Australia on the left to South America on the right`}>
        <rect x="0" y={SEA} width="320" height="82" className="fill-info-500/60" />
        <path d={`M0 ${SEA} H320 V${SEA + right} L0 ${SEA + left} Z`} className="fill-error-500/70" />
        <path d={`M0 ${SEA - 8} H22 L34 170 H0 Z`} className="fill-base-700" />
        <path d={`M320 ${SEA - 14} H298 L284 170 H320 Z`} className="fill-base-700" />
        <g className="fill-content-secondary">{[-18, 0, 18].map((d) => <ellipse key={d} cx={cloud + d} cy={d ? 40 : 34} rx="15" ry="10" />)}</g>
        {[-16, 0, 16].map((d) => <line key={d} x1={cloud + d + 2} x2={cloud + d - 3} y1="55" y2="69" strokeWidth="2" className="stroke-info-400" />)}
        {wind > 0 && <Arrow p={PX} from={[290, 14]} to={[285 - wind * 1.6, 14]} stroke="stroke-primary-400" fill="fill-primary-400" />}
        {id !== 'nino' && <Arrow p={PX} from={[272, 164]} to={[272, 164 - wind * 0.55]} stroke="stroke-content-primary" fill="fill-content-primary" />}
        <text x="2" y="182" fontSize="12" className="fill-content-primary">Asia, Australia</text>
        <text x="318" y="182" textAnchor="end" fontSize="12" className="fill-content-primary">South America</text>
      </svg>
      <Legend items={[['bg-error-500', 'warm water'], ['bg-info-500', 'cold water'], ['bg-primary-400', 'trade winds']]} />
      <Slider label="Trade winds" value={wind} text={id === 'nino' ? 'weak' : id === 'nina' ? 'strong' : 'normal'} min={0} max={100} step={5} onChange={setWind} />
      <Readout rows={[['Phase', f.name], ['Asia and Australia', f.west], ['Peru and Ecuador', f.east], ['Cold water rising', f.upwelling], ['Fishing off Peru', f.fish]]}>
        <p>{f.note}</p>
      </Readout>
    </SimCard>
  );
}
