import React, { useState } from 'react';
import { Readout, SimCard, Slider, num, usePlay } from './plot';

// American troops in Vietnam and public opinion at home, 1960–1973. AP U.S. History 8.8 and 8.12. Original.
// Troops at the end of each year: U.S. Department of Defense, Defense Manpower Data Center. Opinion: Gallup's question whether
// it was a mistake to send troops (August 1965, summer 1967, August 1968, yearly averages for 1969–70, then 1971 and 1973).
export const START = 1960;
export const TROOPS = [900, 3205, 11300, 16300, 23300, 184300, 385300, 485600, 536100, 475200, 334600, 156800, 24200, 50];
export const MISTAKE = { 1965: 24, 1967: 41, 1968: 53, 1969: 55, 1970: 55, 1971: 60, 1973: 60 };
const EVENTS = {
  1960: 'A few hundred American advisers help South Vietnam against communist fighters.',
  1961: 'Kennedy sends more advisers, to contain communism.',
  1962: 'Advisers now fly with South Vietnamese troops.',
  1963: 'South Vietnam’s leader, Diem, is killed by his own generals. Kennedy is killed three weeks later.',
  1964: 'The Gulf of Tonkin Resolution lets Johnson use force without a declaration of war.',
  1965: 'Bombing of the North begins, and the first American combat troops arrive.',
  1966: 'The draft takes more and more young men.',
  1967: 'About 100,000 people march against the war in Washington.',
  1968: 'In the Tet Offensive, communist forces attack across the South. They lose the battles, but Americans stop believing that victory is near.',
  1969: 'Nixon begins Vietnamization: South Vietnamese troops replace Americans.',
  1970: 'Nixon sends troops into Cambodia. Guardsmen kill four students at Kent State University in Ohio.',
  1971: 'The Pentagon Papers show that leaders had misled the public.',
  1972: 'Few ground troops are left, but heavy bombing goes on.',
  1973: 'A peace deal ends the American role. Congress passes the War Powers Act. Saigon falls two years later.',
};
const X = (year) => 40 + (year - START) * 20.4;
const T = (v) => 104 - (v / 600000) * 90;
const M = (v) => 200 - (v / 70) * 66;

export default function VietnamLab() {
  const [t, setT] = useState(1965);
  const play = usePlay(t, setT, { min: START, max: 1973, seconds: 16 });
  const year = Math.round(t);
  const troops = TROOPS[year - START];
  const poll = MISTAKE[year];
  const dots = Object.entries(MISTAKE).map(([y, v]) => [Number(y), v]);
  return (
    <SimCard title="The war abroad and at home">
      <svg viewBox="0 0 330 222" className="w-full max-w-lg mx-auto block" role="img" aria-label={`In ${year} there were ${num(troops, 0)} American troops in Vietnam.${poll ? ` ${poll} percent of Americans called sending them a mistake.` : ''}`}>
        <rect x={X(year) - 10} y="16" width="20" height={M(0) - 16} className="fill-base-750" opacity="0.7" />
        <g fontSize="12" className="fill-content-secondary">
          <text x="4" y="11">American troops in Vietnam</text>
          <text x="4" y="126">Call the war a mistake (%)</text>
          {[0, 250000, 500000].map((v) => <text key={v} x="32" y={T(v) + 4} textAnchor="end" className="fill-content-muted">{v ? `${v / 1000}k` : 0}</text>)}
          {[0, 50].map((v) => <text key={v} x="32" y={M(v) + 4} textAnchor="end" className="fill-content-muted">{v}</text>)}
          {[1960, 1965, 1970].map((y) => <text key={y} x={X(y)} y="217" textAnchor="middle" className="fill-content-muted">{y}</text>)}
        </g>
        {[T(0), T(250000), T(500000), M(0), M(50)].map((y) => <line key={y} x1="36" x2="322" y1={y} y2={y} className="stroke-border" />)}
        {TROOPS.map((v, i) => <rect key={i} x={X(START + i) - 7} width="14" y={T(v)} height={T(0) - T(v)} className={START + i === year ? 'fill-warning-500' : 'fill-content-muted'} opacity={START + i === year ? 1 : 0.6} />)}
        <path d={`M${dots.map(([y, v]) => `${X(y)},${M(v)}`).join('L')}`} fill="none" strokeWidth="1.5" className="stroke-info-500" />
        {dots.map(([y, v]) => <circle key={y} cx={X(y)} cy={M(v)} r={y === year ? 6 : 4} className="fill-info-500" />)}
      </svg>
      <Slider label="Year" value={t} text={String(year)} min={START} max={1973} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[['Troops at the end of the year', num(troops, 0)], ['Call it a mistake', poll ? `${poll}%` : year < 1965 ? 'not asked yet' : 'no figure here']]}>
        <p>{EVENTS[year]}</p>
      </Readout>
    </SimCard>
  );
}
