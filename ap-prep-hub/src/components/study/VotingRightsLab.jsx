import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, num, useSmooth } from './plot';

// Voter registration before and after the Voting Rights Act (AP African American Studies 4.6). Original to Apex.
// Percent of people of voting age who were registered: U.S. Commission on Civil Rights,
// "Political Participation" (1968), pages 12–13. The report says "nonwhite"; Texas has no early figures by race.
export const STATES = [
  // [state, Black before, Black after, white before, white after]
  ['Mississippi', 6.7, 59.8, 69.9, 91.5],
  ['Alabama', 19.3, 51.6, 69.2, 89.6],
  ['Georgia', 27.4, 52.6, 62.6, 80.3],
  ['Louisiana', 31.6, 58.9, 80.5, 93.1],
  ['South Carolina', 37.3, 51.2, 75.7, 81.7],
  ['Virginia', 38.3, 55.6, 61.1, 63.4],
  ['Arkansas', 40.4, 62.8, 65.5, 72.4],
  ['North Carolina', 46.8, 51.3, 96.8, 83.0],
  ['Florida', 51.2, 63.6, 74.8, 81.4],
  ['Tennessee', 69.5, 71.7, 72.9, 80.6],
];
/** What changed in one state: points gained, and the gap to white registration before and after. */
export const change = ([, b0, b1, w0, w1]) => ({ gain: b1 - b0, before: w0 - b0, after: w1 - b1 });

const TIMES = [{ id: 'before', label: 'Before the act' }, { id: 'after', label: 'After, in 1967' }];
const X0 = 108, W = 196;
const x = (v) => X0 + (v / 100) * W;

export default function VotingRightsLab() {
  const [when, setWhen] = useState('before');
  const [at, setAt] = useState(0);
  const after = when === 'after';
  const bars = useSmooth(Object.fromEntries(STATES.flatMap((s, i) => [[`b${i}`, s[after ? 2 : 1]], [`w${i}`, s[after ? 4 : 3]]])));
  const row = STATES[at];
  const c = change(row);
  const small = c.gain < 10;
  return (
    <SimCard title="The Voting Rights Act in numbers">
      <p className="mb-3 text-body-sm text-content-secondary">What percent of voting-age people were registered? Compare the two dates, and tap a state.</p>
      <Picker label="Date" list={TIMES} id={when} onPick={setWhen} />
      <svg viewBox="0 0 320 292" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`${TIMES.find((t) => t.id === when).label}: ${STATES.map((s) => `${s[0]} ${s[after ? 2 : 1]} percent`).join(', ')} of Black people of voting age were registered.`}>
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <path d={`M${x(v)} 0V272`} className="stroke-border" />
            <text x={x(v)} y="287" textAnchor="middle" fontSize="11" className="fill-content-muted">{v}%</text>
          </g>
        ))}
        {STATES.map(([name], i) => (
          <g key={name} onClick={() => setAt(i)} className="cursor-pointer">
            <rect x="0" y={i * 27} width="320" height="27" className={i === at ? 'fill-base-750' : 'fill-transparent'} />
            <text x={X0 - 8} y={i * 27 + 18} textAnchor="end" fontSize="12" className={i === at ? 'fill-content-primary font-semibold' : 'fill-content-secondary'}>{name}</text>
            <rect x={X0} y={i * 27 + 7} width={x(bars[`b${i}`]) - X0} height="13" className="fill-primary-500" />
            <rect x={x(bars[`w${i}`]) - 1.5} y={i * 27 + 4} width="3" height="19" className="fill-warning-400" />
          </g>
        ))}
      </svg>
      <Legend items={[['bg-primary-500', 'Black registration'], ['bg-warning-400', 'white registration']]} />
      <div className="mt-3"><Picker label="State" list={STATES.map(([name], i) => ({ id: i, label: name }))} id={at} onPick={setAt} /></div>
      <Readout rows={[
        [`${row[0]}, before`, `${num(row[1], 1)}%`],
        [`${row[0]}, after`, `${num(row[2], 1)}%`],
        ['Change', `+${num(c.gain, 1)} points`],
        ['Gap to white registration', `${num(c.before, 1)} → ${num(c.after, 1)} points`],
      ]}>
        <p>{small
          ? 'The change is small. More Black residents could already register here before the act.'
          : 'The change is large. Tests, delays and threats had kept many Black residents off the lists. The act banned the tests and sent federal officials to the worst counties.'}</p>
        <p>The gap didn’t close in any of these states.</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">U.S. Commission on Civil Rights, 1968. The report counts “nonwhite” people. Some figures are estimates, and Texas is left out because it has no early figures by race.</p>
    </SimCard>
  );
}
