import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider } from './plot';

// Why the Senate rejected the Treaty of Versailles. AP U.S. History 7.5. Original.
// Real roll calls of the 66th Congress, counted by party from Voteview's public data:
// roll calls 129 and 139 on 19 November 1919, and 263 on 19 March 1920. Senators who missed a vote aren't counted.
export const VOTES = [
  { id: 'nov-lodge', label: 'With Lodge’s changes, 1919', yes: { D: 4, R: 35 }, no: { D: 42, R: 13 }, party: 'D', who: 'Democrats who vote yes after all',
    say: 'Wilson told Democrats to reject Lodge’s changes. They joined the irreconcilables, who wanted no League at all.' },
  { id: 'nov-wilson', label: 'As Wilson wrote it, 1919', yes: { D: 37, R: 1 }, no: { D: 7, R: 46 }, party: 'R', who: 'Republicans who vote yes after all',
    say: 'Almost every Republican refused. Many feared that Article X could pull the country into a war without a vote of Congress.' },
  { id: 'mar-lodge', label: 'With changes, 1920', yes: { D: 21, R: 28 }, no: { D: 23, R: 12 }, party: 'D', who: 'Democrats who vote yes after all',
    say: 'Almost half of the Democrats gave up and voted yes. The other 23 still followed Wilson.' },
];
/** The vote if `moved` senators of vote.party switch from no to yes. A treaty needs two thirds of the votes cast. */
export function tally(vote, moved = 0) {
  const yes = { ...vote.yes, [vote.party]: vote.yes[vote.party] + moved };
  const no = { ...vote.no, [vote.party]: vote.no[vote.party] - moved };
  const [y, n] = [yes.D + yes.R, no.D + no.R];
  const need = Math.ceil(((y + n) * 2) / 3);
  return { yes, no, y, n, need, passes: y >= need };
}

const COLOR = { D: 'var(--color-series-blue)', R: 'var(--color-series-red)' };
const Seats = ({ x, title, count, side }) => {
  const list = [...Array(side.D).fill('D'), ...Array(side.R).fill('R')];
  return (
    <g>
      <text x={x} y="14" fontSize="13" fontWeight="600" className="fill-content-primary">{title} {count}</text>
      {list.map((p, i) => <circle key={i} cx={x + 5 + (i % 11) * 13.4} cy={29 + Math.floor(i / 11) * 13.4} r="4.8" style={{ fill: COLOR[p] }} />)}
    </g>
  );
};

export default function LeagueVoteLab() {
  const [id, setId] = useState('nov-lodge');
  const [moved, setMoved] = useState(0);
  const vote = VOTES.find((v) => v.id === id);
  const t = tally(vote, moved);
  const cast = t.y + t.n;
  const w = (n) => (n / cast) * 312;
  return (
    <SimCard title="Could the treaty have passed?">
      <Picker label="Senate vote" list={VOTES} id={id} onPick={(v) => { setId(v); setMoved(0); }} />
      <svg viewBox="0 0 320 184" className="w-full max-w-lg mx-auto block" role="img" aria-label={`${t.y} senators vote yes and ${t.n} vote no. ${t.need} are needed. The treaty ${t.passes ? 'passes' : 'fails'}.`}>
        <Seats x={4} title="Yes" count={t.y} side={t.yes} />
        <Seats x={172} title="No" count={t.n} side={t.no} />
        <rect x="4" y="146" width="312" height="14" rx="3" className="fill-base-750" />
        <rect x="4" y="146" width={w(t.y)} height="14" rx="3" className={t.passes ? 'fill-success-500' : 'fill-content-muted'} />
        <line x1={4 + w(t.need)} x2={4 + w(t.need)} y1="140" y2="164" strokeWidth="2.5" className="stroke-content-primary" />
        <text x={4 + w(t.need)} y="176" textAnchor="middle" fontSize="12" className="fill-content-primary">two thirds: {t.need}</text>
      </svg>
      <Legend items={[['bg-[var(--color-series-blue)]', 'Democrat'], ['bg-[var(--color-series-red)]', 'Republican']]} />
      <Slider label={vote.who} value={moved} text={String(moved)} min={0} max={vote.no[vote.party]} step={1} onChange={setMoved} />
      <Readout rows={[['Result', t.passes ? 'Passes' : 'Fails'], ['Votes short', String(Math.max(0, t.need - t.y))]]}>
        <p>{moved === 0 ? `This is the real vote. ${vote.say}` : t.passes ? `With ${moved} different votes, the United States would have joined the League of Nations.` : 'Not enough yet. This is no longer the real vote.'}</p>
      </Readout>
    </SimCard>
  );
}
