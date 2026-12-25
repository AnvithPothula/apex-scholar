import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, useSmooth } from './plot';

/**
 * Real vote shares and seats, and what proportional rules would have given
 * (AP Comparative Government 4.1–4.2, 4.4). Original to Apex.
 * UK 2024: UK Parliament election results. Russia 2026: Central Election Commission list votes.
 * "Others" is many small parties and independents, none near 3%.
 */
export const VOTES = {
  uk: {
    label: 'UK 2024', seats: 650,
    rows: [['Labour', 33.7, 411], ['Conservative', 23.7, 121], ['Reform UK', 14.3, 5], ['Lib Dem', 12.2, 72], ['Green', 6.4, 4], ['SNP', 2.5, 9], ['Others', 7.2, 28]],
    real: 'One seat per district, and the most votes wins. Labour won a big majority with a third of the votes. Reform UK’s voters were spread out, so 14% of the votes won 5 seats. The SNP runs only in Scotland, so 2.5% won 9.',
  },
  russia: {
    label: 'Russia 2026', seats: 450,
    rows: [['United Russia', 59, 349], ['Communist', 13.7, 37], ['Lib. Dem. (LDPR)', 9, 23], ['New People', 7.9, 19], ['A Just Russia', 5.4, 17], ['Others', 5, 5]],
    real: 'Half the seats use party lists with a 5% threshold, and half use single-member districts. United Russia won 209 of the 225 districts. An antiwar party, Yabloko, was kept off the party-list ballot, so the votes themselves don’t show free competition.',
  },
};

/** Seats shared out by votes among parties at or above the threshold (largest remainder). */
export function proportional(id, threshold) {
  const { rows, seats } = VOTES[id];
  const inside = rows.map(([name, v]) => (threshold === 0 ? true : name !== 'Others' && v >= threshold));
  const total = rows.reduce((s, [, v], i) => s + (inside[i] ? v : 0), 0);
  const exact = rows.map(([, v], i) => (inside[i] ? (v / total) * seats : 0));
  const out = exact.map(Math.floor);
  const left = seats - out.reduce((a, b) => a + b, 0);
  exact.map((e, i) => [e - out[i], i]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, i]) => { out[i] += 1; });
  return { seats: out, wasted: rows.reduce((s, [, v], i) => s + (inside[i] ? 0 : v), 0) };
}

const RULES = [{ id: 'real', label: 'Real result' }, { id: 'pr', label: 'All proportional' }];

export default function VotesSeatsLab({ preset }) {
  const [id, setId] = useState(VOTES[preset] ? preset : 'uk');
  const [rule, setRule] = useState('real');
  const [threshold, setThreshold] = useState(5);
  const { rows, seats, real } = VOTES[id];
  const pr = proportional(id, threshold);
  const won = rule === 'real' ? rows.map((r) => r[2]) : pr.seats;
  const look = useSmooth(Object.fromEntries(Array.from({ length: 7 }, (_, i) => [`s${i}`, ((won[i] || 0) / seats) * 100])));
  const need = Math.floor(seats / 2) + 1;
  const X = (v) => 104 + v * 2.05;
  const top = won.indexOf(Math.max(...won));
  const majority = won[top] >= need;
  const say = () => {
    if (rule === 'real') return real;
    if (id === 'russia') return won[0] < 349
      ? `United Russia would still have a majority, but with ${won[0]} seats instead of 349. The districts gave it the rest.`
      : `United Russia would have ${won[0]} seats, even more than the real 349. A high threshold throws away the votes for smaller parties, and the largest party gains the most.`;
    if (threshold > 2.5) return `No party has a majority, so parties must form a coalition. The ${threshold}% threshold also shuts out the SNP, a regional party.`;
    return 'No party has a majority, so parties must form a coalition. More parties get a real share of the seats.';
  };
  return (
    <SimCard title="Same votes, different rules">
      <Picker label="Election" list={Object.entries(VOTES).map(([k, v]) => ({ id: k, label: v.label }))} id={id} onPick={setId} />
      <Picker label="Rules" list={RULES} id={rule} onPick={setRule} />
      <svg viewBox={`0 0 320 ${rows.length * 32 + 22}`} className="mx-auto block w-full max-w-lg" role="img" aria-label={`${VOTES[id].label}. ${rows.map(([n, v], i) => `${n}: ${num(v, 1)}% of votes, ${won[i]} seats`).join('. ')}.`}>
        <line x1={X(50)} x2={X(50)} y1="0" y2={rows.length * 32} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
        <text x={X(50)} y={rows.length * 32 + 15} textAnchor="middle" fontSize="12" className="fill-content-secondary">half</text>
        {rows.map(([name, v], i) => (
          <g key={name} transform={`translate(0 ${i * 32})`}>
            <text x="98" y="19" textAnchor="end" fontSize="12" className="fill-content-primary">{name}</text>
            <rect x={X(0)} y="4" width={v * 2.05} height="9" rx="2" className="fill-content-muted" />
            <rect x={X(0)} y="15" width={Math.max(0, look[`s${i}`] * 2.05)} height="11" rx="2" className="fill-primary-500" />
            <text x={X(Math.max(v, look[`s${i}`])) + 5} y="20" fontSize="12" strokeWidth="4" paintOrder="stroke" className="fill-content-secondary stroke-base-850">{won[i]}</text>
          </g>
        ))}
      </svg>
      <Legend items={[['bg-content-muted', 'share of votes'], ['bg-primary-500', 'share of seats (number shown)']]} />
      {rule === 'pr' && <Slider label="Threshold to win any seats" value={threshold} text={threshold ? `${threshold}%` : 'none'} min={0} max={10} step={1} onChange={setThreshold} />}
      <Readout rows={[
        ['Largest party', `${rows[top][0]}: ${won[top]} of ${seats}`],
        ['Votes → seats', `${num(rows[top][1], 1)}% → ${num((won[top] / seats) * 100, 0)}%`],
        [`Majority (${need})`, majority ? 'yes' : 'no: coalition needed'],
        ...(rule === 'pr' ? [['Votes left out', `${num(pr.wasted, 1)}%`]] : []),
      ]}>
        <p>{say()}</p>
        {rule === 'pr' && <p className="mt-1">People might vote differently under other rules, so this is only a comparison.</p>}
      </Readout>
    </SimCard>
  );
}
