import React, { useState } from 'react';
import { Readout, SimCard, Slider, num, useSmooth } from './plot';

// Two separate harms to coral: warm water bleaches it, and acidic water leaves it less to build with.
// AP Environmental Science 9.6–9.7. Heat stress follows NOAA Coral Reef Watch: °C above the usual summer high
// (only 1 °C or more counts) times weeks; bleaching from 4, death from 8. pH and carbonate are rounded fits.
export const stress = (heat, weeks) => (heat >= 1 ? heat * weeks : 0);
export const coral = (heat, weeks) => { const s = stress(heat, weeks); return s >= 8 ? 'dead' : s >= 4 ? 'bleached' : 'healthy'; };
export const ph = (co2) => 8.2 - 0.8 * Math.log10(co2 / 280);
/** Carbonate in the water, as a share of the amount before industry. */
export const carbonate = (co2) => (co2 / 280) ** -0.55;

const BRANCHES = ['M160,128V74', 'M160,104Q128,98 118,62', 'M160,98Q194,92 204,56', 'M134,90Q112,86 96,72', 'M186,84Q212,82 226,72', 'M160,78Q150,58 146,40', 'M160,76Q172,56 176,38'];
const ALGAE = [[160, 118], [160, 104], [160, 90], [146, 99], [132, 89], [124, 76], [119, 65], [176, 91], [192, 81], [200, 68], [204, 58], [110, 81], [99, 73], [208, 80], [222, 73], [154, 63], [148, 47], [168, 61], [175, 44], [160, 78]];

export default function CoralLab() {
  const [heat, setHeat] = useState(0);
  const [weeks, setWeeks] = useState(6);
  const [co2, setCo2] = useState(280);
  const state = coral(heat, weeks);
  const left = state === 'healthy' ? Math.max(0.35, 1 - stress(heat, weeks) * 0.16) : 0;
  const build = carbonate(co2);
  const s = useSmooth({ left, w: 5 + 11 * ((build - 0.45) / 0.55) });
  const body = state === 'dead' ? 'stroke-content-disabled' : 'stroke-white'; // the skeleton is white in both themes
  return (
    <SimCard title="Two dangers for coral">
      <svg viewBox="0 0 320 140" className="w-full max-w-lg mx-auto block" role="img" aria-label={`The coral is ${state}. The water has a pH of ${num(ph(co2), 1)}.`}>
        <rect width="320" height="140" rx="6" className="fill-info-500" opacity="0.3" />
        <rect y="126" width="320" height="14" className="fill-warning-900" />
        <g fill="none" strokeLinecap="round" strokeWidth={s.w + 1.5}>{BRANCHES.map((b) => <path key={b} d={b} className="stroke-content-muted" />)}</g>
        <g fill="none" strokeLinecap="round" strokeWidth={s.w}>{BRANCHES.map((b) => <path key={b} d={b} className={body} />)}</g>
        {state !== 'dead' && <g fill="none" strokeLinecap="round" strokeWidth={s.w} opacity={s.left}>{BRANCHES.map((b) => <path key={b} d={b} className="stroke-warning-500" />)}</g>}
        {ALGAE.slice(0, Math.round(20 * s.left)).map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="2.6" className="fill-success-900 stroke-success-500" />)}
        <text x="310" y="20" textAnchor="end" fontSize="13" fontWeight="600" className="fill-content-primary">{state === 'bleached' ? 'bleached, but alive' : state}</text>
      </svg>
      <p className="mt-1 text-center text-caption text-content-muted">Green dots are the algae that live in the coral and feed it.</p>
      <p className="mt-4 text-body-sm font-semibold text-content-primary">Warm water</p>
      <Slider label="Above the usual summer high" value={heat} text={heat === 0 ? 'normal' : `+${num(heat, 1)} °C`} min={0} max={3} step={0.5} onChange={setHeat} />
      <Slider label="For how long" value={weeks} text={weeks === 1 ? '1 week' : `${weeks} weeks`} min={1} max={12} step={1} onChange={setWeeks} />
      <p className="mt-4 text-body-sm font-semibold text-content-primary">Acidic water</p>
      <Slider label="Carbon dioxide in the air" value={co2} text={`${co2} ppm`} min={280} max={1000} step={10} onChange={setCo2} />
      <Readout rows={[['Coral', state === 'bleached' ? 'Bleached' : state === 'dead' ? 'Dead' : 'Healthy'], ['Ocean pH', num(ph(co2), 1)], ['Carbonate for building', `${num(100 * build, 0)}% of normal`]]}>
        <p>{state === 'dead' ? 'Too much heat for too long. Without its algae, the coral starved.'
          : state === 'bleached' ? 'The coral pushed out its algae, so you see its white skeleton. If the water cools soon, the algae can return.'
            : stress(heat, weeks) > 0 ? 'The coral is stressed and is losing some algae, but it has not bleached.' : heat > 0 ? 'Less than 1 °C above the usual high. Coral can stand this.' : 'The water is not too warm, so the algae stay.'}</p>
        {co2 >= 350 && <p>More carbon dioxide dissolves in the sea and lowers the pH. Carbonate is scarcer, so the coral builds a thinner skeleton.</p>}
      </Readout>
    </SimCard>
  );
}
