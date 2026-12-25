import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn } from './plot';

// The same seats in four systems: can the executive pass a bill, and can the legislature remove it?
// (AP Comparative Government Topics 2.1, 2.2, 2.5.) Vote thresholds are from each constitution: Mexico
// arts. 110–111, Nigeria s. 143, Russia art. 93; the UK uses a simple Commons majority.
// ponytail: one seat share stands for both houses; add a second slider if a lesson needs split houses.
export const SYSTEMS = {
  uk: { label: 'United Kingdom', leader: 'prime minister', house: 'Commons', seats: 650, upper: 'Lords', lower: 'half', top: null },
  mexico: { label: 'Mexico', leader: 'president', house: 'Chamber', seats: 500, upper: 'Senate', lower: 'half', top: 'thirds' },
  nigeria: { label: 'Nigeria', leader: 'president', house: 'House', seats: 360, upper: 'Senate', lower: 'thirds', top: 'thirds' },
  russia: { label: 'Russia', leader: 'president', house: 'Duma', seats: 450, upper: 'Federation Council', lower: 'thirds', top: 'thirds' },
};

const enough = (share, rule) => (rule === 'thirds' ? share * 3 >= 200 - 1e-9 : share > 50);

// `share` = % of seats held by the executive's party, `rebels` = % of that party voting against it.
export function vote(id, share, rebels, act) {
  const s = SYSTEMS[id];
  const loyal = share * (1 - rebels / 100);
  const yes = act === 'bill' ? loyal : 100 - loyal;
  const rule = act === 'bill' ? 'half' : s.lower;
  const topRule = act === 'bill' ? (id === 'uk' ? null : 'half') : s.top;
  const lower = enough(yes, rule);
  const upper = !topRule || enough(yes, topRule);
  return {
    yes, rule, topRule, lower, upper, pass: lower && upper,
    votes: Math.round((yes * s.seats) / 100),
    need: rule === 'half' ? Math.floor(s.seats / 2) + 1 : Math.ceil((s.seats * 2) / 3),
  };
}

const AFTER = {
  uk: {
    bill: ['The bill passes. The Lords can delay a bill, but they can’t block it for good.', 'The bill fails. The prime minister looks weak, and a vote of no confidence may come next.'],
    remove: ['The government loses a vote of no confidence. The prime minister must resign or call an election. No crime is needed.', 'The prime minister survives the vote and stays.'],
  },
  mexico: {
    bill: ['Both houses approve, and the president signs.', 'Congress blocks the bill. The president stays in office until the term ends, so the result is gridlock.'],
    remove: ['The Chamber accuses the president and the Senate convicts. A serious crime must be charged first.', 'The president stays. Losing support in Congress is not enough.'],
  },
  nigeria: {
    bill: ['Both houses approve, and the president signs.', 'The National Assembly blocks the bill. The president stays in office until the term ends, so the result is gridlock.'],
    remove: ['Both houses reach two thirds. A panel must also find gross misconduct.', 'The president stays. Losing support in the National Assembly is not enough.'],
  },
  russia: {
    bill: ['Both houses approve, and the president signs.', 'The Duma blocks the bill, on paper. In practice, one party loyal to the president has held most of the seats.'],
    remove: ['Both houses reach two thirds. The top courts must also confirm a serious crime.', 'The president stays. The bar is two thirds of both houses, plus court rulings.'],
  },
};
const HOW = { half: 'more than half', thirds: 'two thirds' };
const ACTS = [{ id: 'bill', label: 'Pass the executive’s bill' }, { id: 'remove', label: 'Remove the executive' }];

// 100 seats in five arcs, numbered from the left by angle so a voting bloc is a wedge.
export const DOTS = [52, 66, 80, 94, 108]
  .flatMap((r, i) => Array.from({ length: 12 + i * 4 }, (_, k) => ({ r, a: Math.PI * (1 - k / (11 + i * 4)) })))
  .sort((p, q) => q.a - p.a || p.r - q.r)
  .map(({ r, a }) => [160 + r * Math.cos(a), 124 - r * Math.sin(a)]);
const COLOR = { loyal: 'fill-primary-400', rebel: 'fill-warning-400', other: 'fill-accent-400' };

export default function SeatsLab({ preset = 'bill' }) {
  const [id, setId] = useState('uk');
  const [act, setAct] = useState(preset === 'remove' ? 'remove' : 'bill');
  const [share, setShare] = useState(56);
  const [rebels, setRebels] = useState(0);
  const s = SYSTEMS[id];
  const v = vote(id, share, rebels, act);
  const against = Math.round((share * rebels) / 100);
  const loyal = share - against;
  // Yes votes sit on the left: the loyal seats for a bill, everyone else for a removal.
  const kind = (i) => (act === 'bill'
    ? (i < loyal ? 'loyal' : i < share ? 'rebel' : 'other')
    : (i < 100 - share ? 'other' : i < 100 - loyal ? 'rebel' : 'loyal'));
  const strict = v.rule === 'thirds' || v.topRule === 'thirds' ? 'thirds' : 'half';
  const a = Math.PI * (1 - (strict === 'thirds' ? 2 / 3 : 1 / 2));
  const done = act === 'bill' ? ['Passes', 'Blocked'] : ['Removed', 'Stays'];
  return (
    <SimCard title="Same seats, different systems">
      <Picker label="Vote" list={ACTS} id={act} onPick={setAct} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Executive’s party" value={share} text={`${share}% of seats`} onChange={setShare} min={20} max={80} step={1} />
        <Slider label="Rebels in that party" value={rebels} text={`${rebels}%`} onChange={setRebels} min={0} max={60} step={5} />
      </div>
      <svg viewBox="0 0 320 134" className="w-full max-w-md mx-auto block mt-2" role="img" aria-label={`${Math.round(v.yes)} of every 100 seats vote yes. ${HOW[strict]} is needed.`}>
        {DOTS.map(([x, y], i) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.6" className={COLOR[kind(i)]} />)}
        <path d={`M${160 + 42 * Math.cos(a)} ${124 - 42 * Math.sin(a)}L${160 + 118 * Math.cos(a)} ${124 - 118 * Math.sin(a)}`} className="stroke-content-primary" strokeWidth="2" />
        <text x="160" y="108" textAnchor="middle" className="fill-content-primary text-[13px] font-semibold">{Math.round(v.yes)}% yes</text>
        <text x="160" y="124" textAnchor="middle" className="fill-content-secondary text-[11px]">{strict === 'thirds' ? 'needs two thirds' : 'needs over half'}</text>
      </svg>
      <Legend items={[['bg-primary-400', 'Loyal'], ['bg-warning-400', 'Rebels'], ['bg-accent-400', 'Other parties']]} />
      <div className="grid grid-cols-2 wide:grid-cols-4 gap-2 mt-3" role="group" aria-label="Country">
        {Object.entries(SYSTEMS).map(([k, c]) => {
          const ok = vote(k, share, rebels, act).pass;
          return (
            <button key={k} type="button" aria-pressed={id === k} onClick={() => setId(k)} className={`${btn(id === k)} text-left`}>
              <span className="block">{c.label}</span>
              <span className={`block text-caption ${ok ? 'text-success-400' : 'text-error-400'}`}>{done[ok ? 0 : 1]}</span>
            </button>
          );
        })}
      </div>
      <Readout rows={[
        [s.house, `${v.votes} of ${s.seats}, needs ${v.need}`],
        [s.upper, v.topRule ? `${Math.round(v.yes)}%, needs ${HOW[v.topRule]}` : act === 'bill' ? 'Can only delay' : 'No vote'],
        [`The ${act === 'bill' ? 'bill' : s.leader}`, done[v.pass ? 0 : 1]],
      ]}>
        <p>{AFTER[id][act][v.pass ? 0 : 1]}</p>
      </Readout>
    </SimCard>
  );
}
