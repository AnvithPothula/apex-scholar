import React, { useState } from 'react';
import { Readout, SimCard, Slider, num, useSmooth } from './plot';

/** One invented race under three countries' presidential rules (AP Comparative Government 4.2). Original to Apex. */
export const STATES = 36;
export const NEED = 24; // two-thirds of 36

/**
 * a, b, c are vote shares (c is always third or lower), `spread` is the number of states where the
 * leader has 25%, `move` is the share of C's voters who choose B in a runoff.
 */
export function outcomes({ a, b, spread, move }) {
  const c = 100 - a - b;
  const lead = a === b ? null : a > b ? 'A' : 'B';
  const top = Math.max(a, b);
  const b2 = b + (c * move) / 100;
  const second = Math.abs(b2 - 50) < 0.05 ? null : b2 > 50 ? 'B' : 'A';
  return {
    c, lead, b2, a2: 100 - b2,
    mexico: lead,
    runoff: top > 50 ? { winner: lead, round: 1 } : { winner: second, round: 2 },
    nigeria: lead && spread >= NEED ? { winner: lead } : { winner: null },
  };
}

export default function PresidentRulesLab() {
  const [a, setA] = useState(40);
  const [b, setB] = useState(34);
  const [move, setMove] = useState(70);
  const [spread, setSpread] = useState(20);
  const o = outcomes({ a, b, spread, move });
  const look = useSmooth({ a, b, c: o.c });
  const bars = [['A', look.a, a, 'fill-primary-500'], ['B', look.b, b, 'fill-warning-500'], ['C', look.c, o.c, 'fill-content-muted']];
  const X = (v) => 34 + v * 3.6;
  const who = (w) => (w ? `${w} wins` : 'a tie');
  const cards = [
    ['Most votes wins', 'Mexico', who(o.mexico), o.mexico ? `${o.mexico} has more votes than anyone else. A majority isn’t needed.` : 'A and B have the same number of votes.'],
    ['Majority, or a runoff', 'Iran and Russia', o.runoff.round === 1 ? `${o.runoff.winner} wins in round one` : `${who(o.runoff.winner)}${o.runoff.winner ? ' in the runoff' : ''}`, o.runoff.round === 1 ? 'More than half the votes, so there is no second round.' : `Nobody passed 50%. A and B go to a runoff, and B gets ${num(o.b2, 1)}% to A’s ${num(o.a2, 1)}%.`],
    ['Most votes, plus 25% in two-thirds of states', 'Nigeria', o.nigeria.winner ? `${o.nigeria.winner} wins` : 'nobody wins yet', o.nigeria.winner ? `${o.lead} leads and reached 25% in ${spread} states.` : o.lead ? `${o.lead} leads, but reached 25% in only ${spread} states. ${NEED} are needed, so there is another election.` : 'There is no leader.'],
  ];
  return (
    <SimCard title="Who becomes president?">
      <p className="mb-2 text-body-sm text-content-secondary">One made-up race with three candidates, in a country with 36 states. The votes are the same. Only the rules change.</p>
      <svg viewBox="0 0 320 104" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Candidate A has ${a}%, B has ${b}% and C has ${o.c}%.`}>
        <line x1={X(50)} x2={X(50)} y1="0" y2="88" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
        <text x={X(50)} y="101" textAnchor="middle" fontSize="12" className="fill-content-secondary">50%</text>
        {bars.map(([n, v, exact, cls], i) => (
          <g key={n} transform={`translate(0 ${i * 29})`}>
            <text x="12" y="20" fontSize="14" className="fill-content-primary font-semibold">{n}</text>
            <rect x={X(0)} y="6" width={Math.max(0, v * 3.6)} height="20" rx="3" className={cls} />
            <text x={X(v) + 6} y="21" fontSize="13" strokeWidth="4" paintOrder="stroke" className="fill-content-primary stroke-base-850">{exact}%</text>
          </g>
        ))}
      </svg>
      <Slider label="Votes for A" value={a} text={`${a}%`} min={34} max={60} step={1} onChange={setA} />
      <Slider label="Votes for B" value={b} text={`${b}%`} min={33} max={40} step={1} onChange={setB} />
      <Slider label="C’s voters who pick B in a runoff" value={move} text={`${move}%`} min={0} max={100} step={5} onChange={setMove} />
      <Slider label="States where the leader has 25%" value={spread} text={`${spread} of ${STATES}`} min={6} max={STATES} step={1} onChange={setSpread} />
      <Readout rows={cards.map(([, where, result]) => [where, result])}>
        {cards.map(([rule, where, , why]) => <p key={where} className="mt-1"><span className="font-semibold text-content-primary">{rule} ({where}):</span> {why}</p>)}
      </Readout>
    </SimCard>
  );
}
