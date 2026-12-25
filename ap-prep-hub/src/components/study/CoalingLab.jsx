import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num } from './plot';

/**
 * Why steam navies wanted ports (AP World 6.2, 6.5). Original to Apex.
 * Leg distances are sea miles rounded to 50. The canal route adds up to the 6,274 miles Rabino gave in 1887; he put
 * the direct Cape route at 10,667, and stopping at Mauritius adds a little. The steamer is made up.
 */
export const ROUTES = {
  suez: { label: 'Suez Canal', end: 'Bombay', ports: [['Gibraltar', 1300, 'British since 1704'], ['Malta', 1000, 'British since 1800'], ['Port Said', 950, 'Egypt, under British troops from 1882'], ['Aden', 1400, 'British since 1839']], last: 1650 },
  cape: { label: 'Around Africa', end: 'Bombay', ports: [['Cape Verde', 2350, 'Portuguese'], ['Cape Town', 3900, 'British since 1806'], ['Mauritius', 2250, 'British since 1810']], last: 2500 },
};
export const HOLD = 2000; // tons of coal and cargo together
const MILES_PER_TON = 8; // 30 tons a day at 10 knots
const MILES_PER_DAY = 240;

/** Sail London to Bombay, filling up with `coal` tons at each open port. */
export function voyage(route, open, coal) {
  const { ports, last, end } = ROUTES[route];
  const stops = [...ports, [end, last]];
  let at = 0;
  let since = 0; // miles since the last coal
  let from = 'London';
  let calls = 0;
  let longest = 0;
  let stuck = null;
  stops.forEach(([name, miles], i) => {
    const next = since + miles;
    if (!stuck && next > coal * MILES_PER_TON) stuck = { at: at - since + coal * MILES_PER_TON, from, before: name, short: next - coal * MILES_PER_TON };
    at += miles;
    since = next;
    longest = Math.max(longest, since);
    if (i < ports.length && open.includes(name)) { since = 0; from = name; calls += 1; }
  });
  return { miles: at, stuck, longest, need: Math.ceil(longest / MILES_PER_TON / 50) * 50, days: Math.round(at / MILES_PER_DAY) + calls, cargo: HOLD - coal };
}

const L = 24;
const W = 272;

export default function CoalingLab() {
  const [route, setRoute] = useState('suez');
  const [shut, setShut] = useState([]);
  const [coal, setCoal] = useState(250);
  const { ports, end } = ROUTES[route];
  const open = ports.map(([n]) => n).filter((n) => !shut.includes(n));
  const v = voyage(route, open, coal);
  const x = (miles) => L + (W * miles) / v.miles;
  const marks = ports.reduce((list, [name, miles]) => [...list, [name, (list.length ? list[list.length - 1][1] : 0) + miles]], []);
  const say = () => {
    if (v.stuck) return `The coal runs out ${num(v.stuck.short)} miles before ${v.stuck.before}. Carry more coal, or open another port.`;
    if (coal > v.need) return `The ship arrives, but it carries more coal than it needs. ${num(v.need)} tons is enough, and the rest of that space could hold cargo.`;
    if (!shut.length) return route === 'suez' ? 'With a port every few days, the ship carries little coal and a lot of cargo. That is why Britain wanted to keep these ports.' : 'It works, but the trip is much longer than the canal route.';
    return 'The ship arrives, but closed ports make it carry more coal and less cargo.';
  };
  return (
    <SimCard title="Coal for the trip to India">
      <p className="mb-3 text-body-sm text-content-secondary">A steamship leaves London and fills up at every open port. Its hold takes 2,000 tons of coal and cargo together. The ship is made up, and the distances are real.</p>
      <Picker label="Route" list={Object.entries(ROUTES).map(([id, r]) => ({ id, label: r.label }))} id={route} onPick={(id) => { setRoute(id); setShut([]); }} />
      <svg viewBox="0 0 320 96" className="block w-full max-w-lg mx-auto mt-3" role="img" aria-label={`${ROUTES[route].label} route, ${num(v.miles)} miles. ${v.stuck ? `The ship stops ${num(v.stuck.short)} miles before ${v.stuck.before}.` : 'The ship reaches Bombay.'}`}>
        <path d={`M${L},48H${L + W}`} className="stroke-border-strong" strokeWidth="3" strokeDasharray="2 5" />
        <path d={`M${L},48H${x(v.stuck ? v.stuck.at : v.miles)}`} className={v.stuck ? 'stroke-error-500' : 'stroke-primary-500'} strokeWidth="4" />
        {marks.map(([name, m], i) => (
          <g key={name}>
            <circle cx={x(m)} cy="48" r="6" className={open.includes(name) ? 'fill-primary-500 stroke-primary-500' : 'fill-base-850 stroke-content-muted'} strokeWidth="2" />
            <text x={x(m)} y={i % 2 ? 74 : 32} textAnchor="middle" className="fill-content-secondary text-[12px]">{name}</text>
          </g>
        ))}
        <circle cx={L} cy="48" r="4" className="fill-content-primary" />
        <text x={L - 18} y="74" className="fill-content-primary text-[12px]">London</text>
        <circle cx={L + W} cy="48" r="4" className="fill-content-primary" />
        <text x={L + W + 20} y={ports.length % 2 ? 74 : 32} textAnchor="end" className="fill-content-primary text-[12px]">{end}</text>
        {v.stuck && <path d={`M${x(v.stuck.at) - 5},43l10,10m0,-10l-10,10`} className="stroke-error-400" strokeWidth="3" />}
      </svg>
      <p className="mt-2 mb-2 text-body-sm text-content-secondary">Ports that will sell you coal (tap to close or open)</p>
      <div className="grid gap-2 wide:grid-cols-2">
        {ports.map(([name, , who]) => (
          <button key={name} type="button" aria-pressed={open.includes(name)} onClick={() => setShut((s) => (s.includes(name) ? s.filter((n) => n !== name) : [...s, name]))} className={`${btn(open.includes(name))} flex min-h-[44px] flex-col items-start justify-center text-left`}>
            <span>{name}{open.includes(name) ? '' : ' (closed)'}</span>
            <span className="text-caption font-normal text-content-muted">{who}</span>
          </button>
        ))}
      </div>
      <Slider label="Coal loaded at each stop" value={coal} text={`${num(coal)} tons`} min={100} max={1600} step={50} onChange={setCoal} />
      <Readout rows={[
        ['Distance', `${num(v.miles)} miles`],
        ['Longest stretch without coal', `${num(v.longest)} miles`],
        ['Room left for cargo', `${num(v.cargo)} tons`],
        ['Days to Bombay', v.stuck ? 'never arrives' : String(v.days)],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
