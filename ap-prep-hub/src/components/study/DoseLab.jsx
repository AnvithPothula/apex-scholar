import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Dose response curves and LD50. AP Environmental Science 8.12–8.13. Starts from Dan McCreary's Interactive
// Dose-Response Curve Explorer (an S curve on a log scale); here the student finds LD50 by testing doses.
// The chemicals are invented.
export const CHEMICALS = [
  { id: 'a', label: 'Chemical A', ld50: 20, n: 3, note: 'A has the lowest LD50, so it is the most toxic of the three.' },
  { id: 'b', label: 'Chemical B', ld50: 500, n: 3, note: 'It takes 25 times as much of B as of A to kill half, so B is less toxic.' },
  { id: 'c', label: 'Chemical C', ld50: 500, n: 9, note: 'C has the same LD50 as B but a steeper curve. Small doses do nothing, and then a little more kills many.' },
];
export const TESTED = 50;
export const share = (dose, { ld50, n }) => 1 / (1 + (ld50 / dose) ** n);
export const deaths = (dose, c) => Math.round(TESTED * share(dose, c));
const P = { ...makePlot([-0.12, 4.12], [-11, 106], 320, 195), xt: [1, 2, 3] };
const nice = (v) => (v < 100 ? Math.round(v) : v < 1000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100);

export default function DoseLab() {
  const [id, setId] = useState('a');
  const [log, setLog] = useState(0.7);
  const [found, setFound] = useState([]);
  const c = CHEMICALS.find((x) => x.id === id);
  const dose = nice(10 ** log);
  const dead = deaths(dose, c);
  const move = (chem, v) => { setLog(v); if (deaths(nice(10 ** v), chem) === TESTED / 2 && !found.includes(chem.id)) setFound([...found, chem.id]); };
  const known = found.includes(id);
  return (
    <SimCard title="Find the dose that kills half">
      <Picker label="Chemical" list={CHEMICALS} id={id} onPick={(x) => { setId(x); setLog(0.7); }} />
      <svg viewBox="0 0 320 70" className="w-full max-w-lg mx-auto block" role="img" aria-label={`${dead} of ${TESTED} insects died`}>
        {Array.from({ length: TESTED }, (_, i) => {
          const gone = (i * 17) % TESTED < dead;
          return (
            <g key={i} transform={`translate(${28 + (i % 10) * 29} ${8 + Math.floor(i / 10) * 13.5}) scale(1 ${gone ? -1 : 1})`} className={gone ? 'fill-error-500 stroke-error-500' : 'fill-success-500 stroke-success-500'}>
              <ellipse rx="6" ry="3.2" /><path d="M-3,2l-2,3M0,3v3M3,2l2,3" strokeWidth="1.2" />
            </g>
          );
        })}
      </svg>
      <div className="mt-2">
        <Plot p={P} xName="mg/kg" yName="% killed" xFmt={(v) => num(10 ** v, 0)} label={`Dose response curve for ${c.label}. At ${num(dose, 0)} mg/kg, ${dead * 2}% die.`}>
          <line x1="0" x2="320" y1={P.Y(50)} y2={P.Y(50)} strokeDasharray="5 4" className="stroke-content-muted" />
          <path d={curve(P, (v) => 100 * share(10 ** v, c))} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
          {known && <path d={`M${P.X(Math.log10(c.ld50))},${P.Y(50)}V${P.Y(0)}`} strokeWidth="2" strokeDasharray="4 3" className="stroke-warning-500" />}
          <circle cx={P.X(Math.log10(dose))} cy={P.Y(100 * share(dose, c))} r="6" strokeWidth="2.5" className="fill-base-850 stroke-content-primary" />
        </Plot>
      </div>
      <Slider label="Dose" value={log} text={`${num(dose, 0)} mg/kg`} min={0} max={4} step={0.02} onChange={(v) => move(c, v)} />
      <Readout rows={[['Insects killed', `${dead} of ${TESTED} (${dead * 2}%)`], ['LD50', known ? `about ${num(c.ld50, 0)} mg/kg` : 'not found yet']]}>
        <p>{known ? c.note : dead < TESTED / 2 ? 'Fewer than half died. Raise the dose until exactly 25 die.' : 'More than half died. Lower the dose until exactly 25 die.'}</p>
      </Readout>
    </SimCard>
  );
}
