import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn, num, useSmooth } from './plot';

// Alliances against the strongest state, AP European History 3.6 (KC-1.5.II.A,
// KC-2.1.III.C). Original to Apex. Army sizes are Geoffrey Parker's estimates
// for 1635 and 1705 (New Cambridge Modern History, vol. 13). The Holy Roman
// Empire in 1705 is Peter Wilson's average for the war. Thousands of soldiers.
export const DATES = [
  { id: '1635', label: '1635', strong: ['Spain', 300], friend: null, others: [['France', 150], ['Dutch Republic', 50], ['Sweden', 45]] },
  { id: '1705', label: '1705', strong: ['France', 400], friend: ['Spain', 50], others: [['Holy Roman Empire', 260], ['Dutch Republic', 100], ['England', 87]] },
];

/** Soldiers on each side, and how the coalition compares with the strongest state's side. Exported for tests. */
export function weigh(date, friendIn, joined) {
  const d = DATES.find((x) => x.id === date);
  const left = d.strong[1] + (friendIn && d.friend ? d.friend[1] : 0);
  const right = d.others.reduce((t, [name, n]) => t + (joined.includes(name) ? n : 0), 0);
  const ratio = right / left;
  return { left, right, ratio, verdict: ratio >= 0.8 ? 'balanced' : 'tipped' };
}

const FILL = ['fill-info-500', 'fill-success-500', 'fill-accent-500'];
const DOT = ['bg-info-500', 'bg-success-500', 'bg-accent-500'];
const PX = 0.19; // height of a block per thousand soldiers

export default function CoalitionLab() {
  const [date, setDate] = useState('1705');
  const [friendIn, setFriendIn] = useState(true);
  const [joined, setJoined] = useState([]);
  const d = DATES.find((x) => x.id === date);
  const r = weigh(date, friendIn, joined);
  const tilt = useSmooth(Math.max(-14, Math.min(14, (14 * (r.right - r.left)) / (0.6 * r.left)))); // degrees, right side down when positive
  const a = (tilt * Math.PI) / 180;
  const end = (s) => [160 + s * 105 * Math.cos(a), 128 + s * 105 * Math.sin(a)];
  const pile = (s, blocks) => {
    const [x, y] = end(s);
    let top = y - 3;
    return blocks.map(([name, n, fill]) => { top -= n * PX; return <rect key={name} x={x - 34} y={top} width="68" height={n * PX - 1} rx="2" className={fill} />; });
  };
  const left = [[...d.strong, 'fill-error-500'], ...(friendIn && d.friend ? [[...d.friend, 'fill-warning-500']] : [])];
  const right = d.others.map((o, i) => [...o, FILL[i]]).filter(([name]) => joined.includes(name));
  const [lx, ly] = end(-1);
  const [rx, ry] = end(1);
  const missing = d.others.filter(([name]) => !joined.includes(name)).map(([name]) => name);
  const strong = d.strong[0];
  return (
    <SimCard title="Build an alliance against the strongest state">
      <Picker label="Year" list={DATES} id={date} onPick={(id) => { setDate(id); setJoined([]); setFriendIn(true); }} />
      <svg viewBox="0 0 320 196" className="mx-auto block w-full max-w-md" role="img" aria-label={`${strong}'s side has ${r.left},000 soldiers and the alliance has ${r.right ? `${r.right},000` : 'none'}.`}>
        <path d="M160,130 L146,184 H174Z" className="fill-base-750 stroke-content-muted" />
        <line x1="60" x2="260" y1="185" y2="185" strokeWidth="2" className="stroke-content-muted" />
        <line x1={lx - 36 * Math.cos(a)} y1={ly - 36 * Math.sin(a)} x2={rx + 36 * Math.cos(a)} y2={ry + 36 * Math.sin(a)} strokeWidth="5" strokeLinecap="round" className="stroke-content-secondary" />
        {pile(-1, left)}
        {pile(1, right)}
        <text x="56" y="12" textAnchor="middle" className="fill-content-secondary text-[12px]">{`${strong}’s side`}</text>
        <text x="264" y="12" textAnchor="middle" className="fill-content-secondary text-[12px]">The alliance</text>
      </svg>
      <p className="mb-2 text-body-sm text-content-secondary">Who joins the alliance?</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {d.others.map(([name, n], i) => (
          <button key={name} type="button" aria-pressed={joined.includes(name)} onClick={() => setJoined((j) => (j.includes(name) ? j.filter((x) => x !== name) : [...j, name]))} className={btn(joined.includes(name))}>
            <span className={`mr-2 inline-block h-2.5 w-2.5 rounded-sm ${DOT[i]}`} />{name} {n},000
          </button>
        ))}
      </div>
      {d.friend && (
        <>
          <p className="mb-2 text-body-sm text-content-secondary">Louis XIV’s grandson became king of Spain in 1700.</p>
          <button type="button" aria-pressed={friendIn} onClick={() => setFriendIn((v) => !v)} className={`${btn(friendIn)} mb-3`}>
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-warning-500" />Spain sides with France {d.friend[1]},000
          </button>
        </>
      )}
      <Readout rows={[
        [`${strong}’s side`, `${r.left},000`],
        ['The alliance', r.right ? `${r.right},000` : 'nobody yet'],
        ['Alliance compared with the other side', `${num(r.ratio * 100, 0)}%`],
      ]}>
        <p>{!joined.length
          ? `No single state here has as many soldiers as ${strong}. Add allies until the beam is close to level.`
          : r.verdict === 'balanced'
            ? date === '1705'
              ? 'Now the sides are close. In the real war, all three fought France together, and Louis XIV couldn’t win a clear victory.'
              : 'Now the sides are close. Catholic France joined the Protestant Dutch and Swedes, because Spain’s power worried it more than their religion.'
            : `Still not enough. ${missing.length > 1 ? 'More states are' : `${/Empire|Republic/.test(missing[0]) ? 'The ' : ''}${missing[0]} is`} needed to stop ${strong} from dominating.`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Army sizes are historians’ estimates, and real power also came from money, ships and leaders. Allies on Spain’s side in 1635 are left out.</p>
    </SimCard>
  );
}
