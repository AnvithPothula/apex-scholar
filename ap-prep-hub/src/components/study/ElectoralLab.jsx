import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// The Electoral College on a made-up seven-state country, AP US Government 5.8. The idea of comparing electoral votes
// with the popular vote comes from the electoral-college-map MicroSim outline in Dan McCreary's "US Government"
// (CC BY-NC-SA 4.0). Electors = House seats + 2 senators, as in the Constitution; voters are in proportion to House seats.
export const STATES = [
  { name: 'Alder', house: 20 },
  { name: 'Birch', house: 12, lead: -3.5 },
  { name: 'Cedar', house: 10, lead: -1.5 },
  { name: 'Dogwood', house: 7, lead: -5.5 },
  { name: 'Elm', house: 4, lead: 5.5 },
  { name: 'Fir', house: 2, lead: -19.5 },
  { name: 'Ginkgo', house: 1, lead: -15.5 },
];

/** Teal's leads (points) in each state, its electors, and the popular vote. Exported for tests. */
export function election(shift, alder, split) {
  const states = STATES.map((s) => {
    const lead = (s.lead ?? alder) + shift;
    const electors = s.house + 2;
    return { ...s, lead, electors, teal: split ? Math.round((electors * (50 + lead / 2)) / 100) : lead > 0 ? electors : 0 };
  });
  const total = states.reduce((n, s) => n + s.electors, 0);
  const teal = states.reduce((n, s) => n + s.teal, 0);
  const popular = states.reduce((n, s) => n + s.lead * s.house, 0) / states.reduce((n, s) => n + s.house, 0);
  return { states, total, teal, amber: total - teal, need: Math.floor(total / 2) + 1, popular };
}

const leadText = (v) => (Math.abs(v) < 0.05 ? 'even' : `${v > 0 ? 'teal' : 'amber'} +${num(Math.abs(v), 1)}`);

export default function ElectoralLab() {
  const [shift, setShift] = useState(0);
  const [alder, setAlder] = useState(24.5);
  const [rule, setRule] = useState('all');
  const r = election(shift, alder, rule === 'split');
  const winner = r.teal >= r.need ? 'teal' : r.amber >= r.need ? 'amber' : null;
  const people = r.popular > 0 ? 'teal' : 'amber';
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  return (
    <SimCard title="Win the Electoral College">
      <Picker label="How states give electors" list={[{ id: 'all', label: 'Winner-take-all' }, { id: 'split', label: 'Split by vote share' }]} id={rule} onPick={setRule} />
      <div className="mb-3 space-y-2">
        {r.states.map((s) => (
          <div key={s.name}>
            <div className="flex justify-between text-body-sm">
              <span className="text-content-primary">{s.name} <span className="text-content-muted">{s.electors} electors</span></span>
              <span className="text-content-secondary">{leadText(s.lead)}</span>
            </div>
            <div className="flex gap-0.5" role="img" aria-label={`${s.name}: ${s.teal} teal electors, ${s.electors - s.teal} amber`}>
              {Array.from({ length: s.electors }, (_, i) => <span key={i} className={`h-2.5 w-2.5 rounded-sm transition-colors ${i < s.teal ? 'bg-primary-500' : 'bg-warning-500'}`} />)}
            </div>
          </div>
        ))}
      </div>
      <Legend items={[['bg-primary-500', 'teal elector'], ['bg-warning-500', 'amber elector']]} />
      <Slider label="Shift every state toward teal" value={shift} text={`${num(shift)} points`} onChange={setShift} min={-10} max={10} step={1} />
      <Slider label="Teal’s lead in Alder" value={alder} text={leadText(alder)} onChange={setAlder} min={0.5} max={40.5} step={1} />
      <Readout rows={[
        ['Popular vote', leadText(r.popular)],
        ['Electoral votes', `${r.teal} teal, ${r.amber} amber`],
        ['Needed to win', `${r.need} of ${r.total}`],
        ['President', winner || 'the House decides'],
      ]}>
        <p>{!winner
          ? 'It’s a tie, so nobody has a majority. The House chooses the president, and each state’s delegation gets one vote.'
          : winner === people
            ? `${cap(winner)} wins the popular vote and the presidency.`
            : `${cap(people)} wins more votes across the country, but ${winner} wins the presidency.${rule === 'all' && people === 'teal' ? ' Teal’s extra votes in Alder earn it no extra electors.' : ''}`}</p>
      </Readout>
    </SimCard>
  );
}
