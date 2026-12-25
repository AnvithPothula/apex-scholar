import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';

// Soil texture triangle, AP Environmental Science 4.3. Rebuilt from Dan McCreary's "Soil Horizons and Texture
// Explorer" MicroSim (CC BY-NC-SA 4.0). Classes follow the USDA soil texture rules.
export const TEXTURES = {
  Sand: { corners: [[85, 0], [100, 0], [90, 10]], water: 'little', drains: 'very fast' },
  'Loamy sand': { corners: [[70, 0], [85, 0], [90, 10], [85, 15]], water: 'little', drains: 'fast' },
  'Sandy loam': { corners: [[50, 0], [70, 0], [85, 15], [80, 20], [52, 20], [52, 7], [43, 7]], water: 'medium', drains: 'fast' },
  Loam: { corners: [[43, 7], [52, 7], [52, 20], [45, 27], [23, 27]], water: 'medium', drains: 'medium' },
  'Silt loam': { corners: [[20, 0], [50, 0], [23, 27], [0, 27], [0, 12], [8, 12]], water: 'a lot', drains: 'medium' },
  Silt: { corners: [[0, 0], [20, 0], [8, 12], [0, 12]], water: 'a lot', drains: 'medium' },
  'Sandy clay loam': { corners: [[52, 20], [80, 20], [65, 35], [45, 35], [45, 27]], water: 'medium', drains: 'medium' },
  'Clay loam': { corners: [[20, 27], [45, 27], [45, 40], [20, 40]], water: 'a lot', drains: 'slow' },
  'Silty clay loam': { corners: [[0, 27], [20, 27], [20, 40], [0, 40]], water: 'a lot', drains: 'slow' },
  'Sandy clay': { corners: [[45, 35], [65, 35], [45, 55]], water: 'a lot', drains: 'slow' },
  'Silty clay': { corners: [[0, 40], [20, 40], [0, 60]], water: 'a lot', drains: 'very slow' },
  Clay: { corners: [[20, 40], [45, 40], [45, 55], [0, 100], [0, 60]], water: 'the most', drains: 'very slow' },
};

/** USDA texture class from percent sand and clay (silt is the rest). Exported for tests. */
export function texture(sand, clay) {
  const silt = 100 - sand - clay;
  if (silt + 1.5 * clay < 15) return 'Sand';
  if (silt + 2 * clay < 30) return 'Loamy sand';
  if (clay >= 40) return silt >= 40 ? 'Silty clay' : sand > 45 ? 'Sandy clay' : 'Clay';
  if (clay >= 35 && sand > 45) return 'Sandy clay';
  if (clay >= 27 && sand <= 45) return sand > 20 ? 'Clay loam' : 'Silty clay loam';
  if (clay >= 20 && silt < 28 && sand > 45) return 'Sandy clay loam';
  if (silt >= 80 && clay < 12) return 'Silt';
  if (silt >= 50) return 'Silt loam';
  return clay < 7 || sand > 52 ? 'Sandy loam' : 'Loam';
}

const at = ([sand, clay]) => [25 + 2.7 * (100 - sand - clay / 2), 254 - 2.34 * clay];
const STARTS = [{ id: '40,20', label: 'Garden loam' }, { id: '95,3', label: 'Beach' }, { id: '15,70', label: 'Clay pit' }, { id: '10,8', label: 'River silt' }];
const NAMES = [['clay', 26, 58], ['loam', 38, 11], ['silt', 6, 6]];

export default function SoilLab() {
  const [[sand, clay], setSoil] = useState([40, 20]);
  const name = texture(sand, clay);
  const [x, y] = at([sand, clay]);
  const { water, drains } = TEXTURES[name];
  return (
    <SimCard title="name that soil">
      <Picker label="Soil sample" list={STARTS} id={`${sand},${clay}`} onPick={(id) => setSoil(id.split(',').map(Number))} />
      <svg viewBox="0 0 320 280" className="mx-auto w-full max-w-sm" role="img" aria-label={`Soil texture triangle. ${sand}% sand, ${100 - sand - clay}% silt and ${clay}% clay is ${name.toLowerCase()}`}>
        {Object.entries(TEXTURES).map(([n, t]) => (
          <polygon key={n} points={t.corners.map((c) => at(c).join(',')).join(' ')} strokeWidth="1"
            className={`stroke-content-muted ${n === name ? 'fill-primary-500/50' : 'fill-base-800'}`} />
        ))}
        {NAMES.map(([t, s, c]) => <text key={t} x={at([s, c])[0]} y={at([s, c])[1] + 4} textAnchor="middle" fontSize="12" className="fill-content-secondary">{t}</text>)}
        <text x="160" y="13" textAnchor="middle" fontSize="12" className="fill-content-primary">100% clay</text>
        <text x="8" y="272" fontSize="12" className="fill-content-primary">100% sand</text>
        <text x="312" y="272" textAnchor="end" fontSize="12" className="fill-content-primary">100% silt</text>
        <circle cx={x} cy={y} r="6" strokeWidth="2" className="fill-warning-500 stroke-base-950" />
      </svg>
      <Slider label="Sand" value={sand} text={`${sand}%`} min={0} max={100} step={1} onChange={(v) => setSoil([v, Math.min(clay, 100 - v)])} />
      <Slider label="Clay" value={clay} text={`${clay}%`} min={0} max={100} step={1} onChange={(v) => setSoil([Math.min(sand, 100 - v), v])} />
      <Readout rows={[['Silt (the rest)', `${100 - sand - clay}%`], ['Soil type', name], ['Water it can hold', water], ['Water drains', drains]]}>
        <p>{name === 'Loam' ? 'Loam is a balance: it holds water and nutrients, and it still lets air in. Many crops grow well in it.'
          : drains.includes('fast') ? 'Large sand grains leave large gaps. Water and nutrients drain away quickly.'
            : drains.includes('slow') ? 'Tiny clay particles leave tiny gaps. The soil holds water but can become waterlogged.'
              : 'This soil is between the extremes. It holds water and still drains.'}</p>
      </Readout>
    </SimCard>
  );
}
