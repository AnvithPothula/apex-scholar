import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// Winner-take-all districts against proportional seats, AP US Government 5.5. Original; made-up votes.
// Teal's share of the two-party vote in ten districts of equal size.
export const TEAL = [0.66, 0.61, 0.58, 0.56, 0.532, 0.517, 0.473, 0.441, 0.392, 0.34];
const PARTIES = ['teal', 'amber', 'third'];
const COLORS = { teal: 'bg-primary-500', amber: 'bg-warning-500', third: 'bg-accent-500' };

/** Votes and seats for a third party with `support` percent. Exported for tests. */
export function countSeats(support, from = 'both', where = 'even') {
  const districts = TEAL.map((t, i) => {
    const third = (support / 100) * (where === 'even' ? 1 : i === 4 || i === 5 ? 3 : 0.5);
    const teal = Math.max(0, from === 'teal' ? t - third * 0.9 : t * (1 - third));
    const votes = { teal, amber: 1 - third - teal, third };
    return { ...votes, winner: PARTIES.reduce((a, b) => (votes[b] > votes[a] ? b : a)) };
  });
  const share = Object.fromEntries(PARTIES.map((p) => [p, districts.reduce((n, d) => n + d[p], 0) / TEAL.length]));
  const won = Object.fromEntries(PARTIES.map((p) => [p, districts.filter((d) => d.winner === p).length]));
  // Proportional: whole seats first, then the largest remainders.
  const fair = Object.fromEntries(PARTIES.map((p) => [p, Math.floor(share[p] * 10 + 1e-9)]));
  const left = 10 - PARTIES.reduce((n, p) => n + fair[p], 0);
  [...PARTIES].sort((a, b) => share[b] * 10 - fair[b] - (share[a] * 10 - fair[a])).slice(0, left).forEach((p) => { fair[p] += 1; });
  return { districts, share, won, fair };
}

const seats = (s) => `${s.teal} / ${s.amber} / ${s.third}`;

export default function ThirdPartyLab() {
  const [support, setSupport] = useState(18);
  const [from, setFrom] = useState('both');
  const [where, setWhere] = useState('even');
  const r = countSeats(support, from, where);
  const base = countSeats(0);
  const flipped = r.districts.filter((d, i) => base.districts[i].winner === 'teal' && d.winner === 'amber').length;
  return (
    <SimCard title="Can a third party win seats?">
      <p className="mb-1 text-body-sm text-content-secondary">Third-party voters live</p>
      <Picker label="Third-party voters live" list={[{ id: 'even', label: 'everywhere' }, { id: 'two', label: 'mostly in 5 and 6' }]} id={where} onPick={setWhere} />
      <p className="mb-1 text-body-sm text-content-secondary">Without it, they would vote</p>
      <Picker label="Without it, they would vote" list={[{ id: 'both', label: 'for either party' }, { id: 'teal', label: 'mostly teal' }]} id={from} onPick={setFrom} />
      <div className="mb-3 space-y-1.5">
        {r.districts.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-body-sm" role="img"
            aria-label={`District ${i + 1}: ${PARTIES.map((p) => `${p} ${num(d[p] * 100, 0)}%`).join(', ')}. Winner: ${d.winner}`}>
            <span className="w-5 text-right text-content-muted">{i + 1}</span>
            <span className="flex h-3.5 flex-1 overflow-hidden rounded-sm bg-base-800">
              {PARTIES.map((p) => <span key={p} className={`${COLORS[p]} transition-[width] duration-200`} style={{ width: `${d[p] * 100}%` }} />)}
            </span>
            <span className={`h-3.5 w-3.5 rounded-full ${COLORS[d.winner]}`} />
          </div>
        ))}
      </div>
      <Legend items={[['bg-primary-500', 'teal'], ['bg-warning-500', 'amber'], ['bg-accent-500', 'third party']]} />
      <p className="mt-1 text-body-sm text-content-muted">Bars are votes. The dot is who wins the district.</p>
      <Slider label="Third party’s share of all votes" value={support} text={`${support}%`} onChange={setSupport} min={0} max={30} step={1} />
      <Readout rows={[
        ['Share of votes', PARTIES.map((p) => `${num(r.share[p] * 100, 0)}%`).join(' / ')],
        ['Seats, winner-take-all', seats(r.won)],
        ['Seats, proportional', seats(r.fair)],
      ]}>
        <p>Numbers are in the order teal / amber / third.</p>
        <p>{support === 0
          ? 'Two parties share the ten seats. Now give a third party some votes.'
          : r.won.third
            ? `Its voters are packed together, so it comes first in ${r.won.third === 1 ? 'one district' : `${r.won.third} districts`} and wins there.`
            : `The third party has ${support}% of the votes and no seats, because it never comes first in a district.${r.fair.third ? ` Proportional rules would give it ${r.fair.third}.` : ''}`}</p>
        {flipped > 0 && <p>It also costs teal {flipped === 1 ? 'a district' : `${flipped} districts`} that teal won without it. That is the spoiler effect.</p>}
      </Readout>
    </SimCard>
  );
}
