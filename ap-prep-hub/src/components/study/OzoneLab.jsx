import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, makePlot, num, useSmooth } from './plot';

// How chlorine from CFCs destroys ozone, and the size of the ozone hole each year. AP Environmental Science 9.1–9.2.
// Mean ozone hole area, 7 September to 13 October, in million km²: NASA Ozone Watch (public domain). There are no data for 1995.
export const HOLE = [0.1, 1.4, 0.6, 4.8, 7.9, 10.1, 14.2, 11.3, 19.3, 10.0, 18.7, 19.2, 18.8, 22.3, 24.2, 23.6, null, 22.8, 22.1, 25.9, 23.3, 24.8, 25.0, 12.0, 25.8, 19.5, 24.4, 26.6, 22.0, 25.2, 22.0, 19.4, 24.7, 17.8, 21.0, 20.9, 25.6, 20.7, 17.4, 22.9, 9.3, 23.5, 23.3, 23.2, 23.1, 19.6, 18.7];
export const FIRST = 1979;
const LAST = FIRST + HOLE.length - 1;

/** After n presses: which part of the cycle this is, and how many ozone molecules are gone. */
export const at = (n) => ({ phase: n === 0 ? 'cfc' : ['meet', 'take', 'free'][(n - 1) % 3], destroyed: Math.floor((n + 1) / 3), round: Math.floor((n - 1) / 3) });

const SAY = {
  cfc: ['UV light hits a CFC molecule', 'CFCs last for decades, so they have time to rise into the stratosphere. Strong UV light there breaks them.'],
  meet: ['A free chlorine atom meets ozone', 'Ozone is three oxygen atoms, O₃.'],
  take: ['Chlorine takes one oxygen atom', 'The ozone is gone. What is left is ordinary oxygen, O₂, which lets this UV light through.'],
  free: ['Another oxygen atom sets the chlorine free', 'The chlorine is not used up. It can destroy the next ozone molecule, again and again.'],
};
// Where each atom stands: chlorine, the three atoms of the ozone, and one loose oxygen atom.
const SPOTS = {
  meet: { cx: 90, cy: 62, ax: 196, ay: 62, bx: 216, by: 45, dx: 236, dy: 62, ex: 292, ey: 98 },
  take: { cx: 118, cy: 62, ax: 145, ay: 62, bx: 216, by: 45, dx: 238, dy: 45, ex: 200, ey: 98 },
  free: { cx: 60, cy: 62, ax: 160, ay: 92, bx: 256, by: 36, dx: 278, dy: 36, ex: 182, ey: 92 },
};
const Atom = ({ x, y, kind = 'O' }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={kind === 'Cl' ? 16 : 12} className={kind === 'Cl' ? 'fill-success-500' : kind === 'O' ? 'fill-info-500' : 'fill-content-muted'} />
    <text textAnchor="middle" y="4.5" fontSize="13" fontWeight="700" className="fill-base-950">{kind}</text>
  </g>
);

function Atoms({ phase }) {
  const s = useSmooth(SPOTS[phase], 7);
  return (
    <>
      <Atom x={s.dx} y={s.dy} /><Atom x={s.bx} y={s.by} /><Atom x={s.ax} y={s.ay} /><Atom x={s.ex} y={s.ey} /><Atom x={s.cx} y={s.cy} kind="Cl" />
      <g fontSize="12" textAnchor="middle" className="fill-content-secondary">
        {phase === 'meet' && <><text x="216" y="92">ozone</text><text x="90" y="96">chlorine</text></>}
        {phase === 'take' && <text x="227" y="75">oxygen, O₂</text>}
        {phase === 'free' && <><text x="267" y="66">oxygen, O₂</text><text x="171" y="122">oxygen, O₂</text><text x="60" y="96">chlorine</text></>}
      </g>
    </>
  );
}

function OneAtom() {
  const [n, setN] = useState(0);
  const { phase, destroyed, round } = at(n);
  const [title, why] = SAY[phase];
  return (
    <>
      <svg viewBox="0 0 320 130" className="w-full max-w-lg mx-auto block" role="img" aria-label={`${title}. ${destroyed} ozone molecules destroyed.`}>
        <rect width="320" height="130" rx="6" className="fill-base-900" />
        {phase === 'cfc' ? (
          <>
            <path d="M18,14L118,48m-13,-11l13,11l-17,3" fill="none" strokeWidth="3" className="stroke-warning-500" />
            <text x="62" y="18" fontSize="12" className="fill-warning-400">UV light</text>
            <path d="M160,34V96M129,65H191" strokeWidth="3" className="stroke-border-strong" />
            <Atom x={160} y={65} kind="C" /><Atom x={129} y={65} kind="Cl" /><Atom x={160} y={34} kind="Cl" /><Atom x={191} y={65} kind="F" /><Atom x={160} y={98} kind="F" />
            <text x="216" y="69" fontSize="12" className="fill-content-secondary">a CFC</text>
          </>
        ) : <Atoms key={round} phase={phase} />}
      </svg>
      <button type="button" onClick={() => setN(n + 1)} className={`${btn(true)} mt-3`}>Next step</button>
      <Readout rows={[['Ozone molecules destroyed', num(destroyed, 0)], ['Chlorine atoms used up', '0']]}>
        <p><strong className="text-content-primary">{title}.</strong> {why}</p>
        {destroyed >= 2 && <p>In the real stratosphere, one chlorine atom can do this more than 100,000 times.</p>}
      </Readout>
    </>
  );
}

const P = { ...makePlot([1977.5, 2026.5], [-3.6, 30], 320, 180), xt: [1990, 2000, 2010, 2020] };
const era = (y) => {
  if (y === 1995) return 'NASA has no measurement for 1995.';
  if (y < 1987) return 'CFCs are used in refrigerators and spray cans, and the hole grows quickly.';
  if (y === 1987) return 'Countries sign the Montreal Protocol and agree to stop making CFCs.';
  if (y === 2002 || y === 2019) return 'A small hole, but not because of CFCs. The air over Antarctica was unusually warm, so fewer ice crystals formed.';
  if (y < 2010) return 'Few new CFCs are made, but the hole stays large. The old ones last for decades.';
  return 'CFC levels are slowly falling. Scientists expect the ozone layer to recover around the middle of this century.';
};

function HoleByYear() {
  const [year, setYear] = useState(1987);
  const area = HOLE[year - FIRST];
  return (
    <>
      <Plot p={P} size="max-w-lg" xName="year" yName="million km²" xFmt={String} label={`Size of the ozone hole from ${FIRST} to ${LAST}. In ${year}: ${area === null ? 'no data' : `${area} million square kilometers`}.`}>
        {HOLE.map((v, i) => v !== null && <rect key={i} x={P.X(FIRST + i) - 2.3} width="4.6" y={P.Y(v)} height={P.Y(0) - P.Y(v)} className={FIRST + i === year ? 'fill-warning-500' : 'fill-info-500'} opacity={FIRST + i === year ? 1 : 0.6} />)}
        <line x1={P.X(1987)} x2={P.X(1987)} y1="22" y2={P.Y(0)} strokeDasharray="4 3" strokeWidth="1.5" className="stroke-content-primary" />
        <text x={P.X(1987) - 4} y="33" textAnchor="end" fontSize="12" className="fill-content-primary">treaty</text>
      </Plot>
      <Slider label="Year" value={year} text={String(year)} min={FIRST} max={LAST} step={1} onChange={setYear} />
      <Readout rows={[['Ozone hole that spring', area === null ? 'no data' : `${num(area, 1)} million km²`], ['North America, to compare', '25 million km²']]}>
        <p>{era(year)}</p>
      </Readout>
    </>
  );
}

export default function OzoneLab() {
  const [view, setView] = useState('atom');
  return (
    <SimCard title="What happened to the ozone?">
      <Picker label="View" id={view} onPick={setView} list={[{ id: 'atom', label: 'One chlorine atom' }, { id: 'hole', label: 'The hole, year by year' }]} />
      {view === 'atom' ? <OneAtom /> : <HoleByYear />}
    </SimCard>
  );
}
