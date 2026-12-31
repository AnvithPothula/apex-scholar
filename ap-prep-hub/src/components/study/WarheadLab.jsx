import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Nuclear warheads and proxy wars, 1945–1991. AP World History 8.3, also AP U.S. History 8.2 and AP European History 9.3. Original.
// Warheads: Federation of American Scientists, processed by Our World in Data, CC BY. Estimates of all warheads that each state held.
export const START = 1945;
export const END = 1991;
export const US = [2, 9, 13, 50, 170, 299, 438, 841, 1169, 1703, 2422, 3692, 5543, 7345, 12298, 18638, 22229, 25540, 28133, 29463, 31139, 31175, 31255, 29561, 27552, 26008, 25830, 26516, 27835, 28537, 27519, 25914, 25542, 24418, 24138, 24104, 23208, 22886, 23305, 23459, 23368, 23317, 23575, 23205, 22217, 21392, 19008];
export const USSR = [0, 0, 0, 0, 1, 5, 25, 50, 120, 150, 200, 426, 660, 863, 1048, 1627, 2492, 3346, 4259, 5242, 6144, 7091, 8400, 9490, 10671, 11736, 13279, 14600, 15878, 17286, 19235, 22165, 24281, 26169, 28258, 30665, 32146, 33486, 35130, 36825, 38582, 40159, 38107, 36538, 35078, 32980, 29154];
// [name, first year, last year, who backed whom]. The war in Angola went on after 1991.
export const WARS = [
  ['Korea', 1950, 1953, 'China and the Soviet Union back the North. The United States and the UN fight for the South.'],
  ['Vietnam', 1955, 1975, 'The Soviet Union and China back the North. The United States backs the South.'],
  ['Angola', 1975, 1991, 'The Soviet Union and Cuba back one side. The United States and South Africa back others.'],
  ['Afghanistan', 1979, 1989, 'Soviet troops fight for the government. The United States and Pakistan arm the rebels.'],
  ['Nicaragua', 1981, 1990, 'The Soviet Union and Cuba help the Sandinistas. The United States arms the Contras.'],
];
/** Years of each state’s first nuclear test. */
export const TESTS = [1945, 1949, 1952, 1960, 1964, 1974];
const EVENTS = [
  [1945, 'The United States is the only state with atomic bombs.'],
  [1949, 'The Soviet Union tests its first bomb. NATO is formed.'],
  [1952, 'Britain tests a bomb, and the United States tests the far stronger hydrogen bomb.'],
  [1955, 'The Soviet Union and its allies sign the Warsaw Pact.'],
  [1957, 'The Soviet Union launches Sputnik. A rocket that can reach space can also carry a warhead.'],
  [1960, 'France tests a bomb.'],
  [1962, 'The Cuban Missile Crisis brings the two powers close to nuclear war.'],
  [1964, 'China tests a bomb.'],
  [1968, 'Many states sign a treaty to stop nuclear weapons from spreading.'],
  [1972, 'The two powers agree to limit some missiles.'],
  [1974, 'India tests a nuclear device.'],
  [1978, 'The Soviet Union now has more warheads than the United States.'],
  [1983, 'President Reagan plans a new, expensive defense against missiles.'],
  [1987, 'Reagan and Gorbachev agree to destroy a whole class of missiles.'],
  [1991, 'Another treaty cuts long-range weapons. The Soviet Union breaks up in December.'],
];
/** Everything the picture shows for one year. */
export function arms(year) {
  const i = year - START;
  return {
    us: US[i], ussr: USSR[i], tested: TESTS.filter((y) => y <= year).length,
    wars: WARS.filter(([, a, b]) => a <= year && year <= b),
    event: [...EVENTS].reverse().find(([y]) => y <= year),
  };
}
const P = { ...makePlot([1943, 1992.5], [-5000, 45000], 320, 200), xt: [1950, 1960, 1970, 1980, 1990] };
const path = (list) => `M${list.map((v, i) => `${P.X(START + i).toFixed(1)},${P.Y(v).toFixed(1)}`).join('L')}`;
const ROW = 17;

export default function WarheadLab() {
  const [t, setT] = useState(1962);
  const play = usePlay(t, setT, { min: START, max: END, seconds: 20 });
  const year = Math.round(t);
  const a = arms(year);
  const x = P.X(year);
  return (
    <SimCard title="Who was ahead, and where was the fighting?">
      <Plot p={P} size="max-w-lg" xName="" yName="nuclear warheads" xFmt={String} yFmt={(v) => (v > 0 ? num(v, 0) : '')} label={`In ${year} the United States has ${num(a.us, 0)} warheads and the Soviet Union has ${num(a.ussr, 0)}.`}>
        <line x1={x} x2={x} y1="0" y2={P.h} strokeWidth="1.5" className="stroke-content-muted" />
        <path d={path(US)} fill="none" strokeWidth="2.5" className="stroke-info-500" />
        <path d={path(USSR)} fill="none" strokeWidth="2.5" className="stroke-error-500" />
        <circle cx={x} cy={P.Y(a.us)} r="5" className="fill-info-500" />
        <circle cx={x} cy={P.Y(a.ussr)} r="5" className="fill-error-500" />
      </Plot>
      <svg viewBox={`0 0 ${P.w} ${WARS.length * ROW + 4}`} className="mx-auto mt-1 block w-full max-w-lg" role="img" aria-label={`Wars under way in ${year}: ${a.wars.map(([n]) => n).join(', ') || 'none of these'}.`}>
        {WARS.map(([name, from, to], i) => {
          const on = a.wars.some(([n]) => n === name);
          const right = P.X(to) < 200;
          return (
            <g key={name}>
              <rect x={P.X(from)} y={i * ROW + 4} width={P.X(to) - P.X(from)} height="11" rx="3" className={on ? 'fill-warning-500' : 'fill-content-muted'} opacity={on ? 1 : 0.45} />
              <text x={right ? P.X(to) + 5 : P.X(from) - 5} y={i * ROW + 14} textAnchor={right ? 'start' : 'end'} fontSize="12" className={on ? 'fill-content-primary font-semibold' : 'fill-content-secondary'}>{name}</text>
            </g>
          );
        })}
        <line x1={x} x2={x} y1="0" y2={WARS.length * ROW + 4} strokeWidth="1.5" className="stroke-content-muted" />
      </svg>
      <Legend items={[['bg-info-500', 'United States'], ['bg-error-500', 'Soviet Union'], ['bg-warning-500', 'proxy war under way']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={END} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[
        ['American warheads', num(a.us, 0)],
        ['Soviet warheads', num(a.ussr, 0)],
        ['States that have tested a bomb', String(a.tested)],
      ]}>
        <p><span className="font-semibold text-content-primary">{a.event[0]}:</span> {a.event[1]}</p>
        {a.wars.map(([n, , , who]) => <p key={n}><span className="font-semibold text-content-primary">{n}:</span> {who}</p>)}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Warhead counts are estimates by the Federation of American Scientists. The war in Angola went on until 2002.</p>
    </SimCard>
  );
}
