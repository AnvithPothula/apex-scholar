import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, usePlay } from './plot';

// Who had promised to fight, 1871–1914? AP European History 7.3. Original.
// The rules follow the treaty texts: Dual Alliance 1879, Three Emperors' League 1881 and Franco-Russian convention 1892 (Avalon Project),
// Triple Alliance 1882 (German History in Documents), Reinsurance Treaty 1887. Smaller agreements are left out.
export const POWERS = { britain: 'Britain', france: 'France', germany: 'Germany', italy: 'Italy', austria: 'Austria-Hungary', russia: 'Russia' };
/** In force while from <= year < to. `fight` treaties hold a promise to go to war. */
export const TREATIES = [
  { id: 'league1', name: 'Three Emperors’ League', from: 1873, to: 1878, who: ['germany', 'austria', 'russia'], text: 'the three rulers promise to talk before they act. Nobody promises to fight.' },
  { id: 'dual', name: 'Dual Alliance', from: 1879, to: 1915, who: ['germany', 'austria'], fight: true, text: 'if Russia attacks one, the other fights. If anyone else attacks, the other stays neutral.' },
  { id: 'league2', name: 'Three Emperors’ League, renewed', from: 1881, to: 1887, who: ['germany', 'austria', 'russia'], text: 'if one is at war with a fourth power, the other two stay neutral.' },
  { id: 'triple', name: 'Triple Alliance', from: 1882, to: 1915, who: ['germany', 'austria', 'italy'], fight: true, text: 'Germany and Austria-Hungary help Italy against a French attack. Italy helps Germany against one.' },
  { id: 'reinsurance', name: 'Reinsurance Treaty', from: 1887, to: 1890, who: ['germany', 'russia'], text: 'each stays neutral if the other is at war, unless Germany attacks France or Russia attacks Austria-Hungary.' },
  { id: 'francoRussian', name: 'Franco-Russian Alliance', from: 1894, to: 1915, who: ['france', 'russia'], fight: true, text: 'if Germany attacks one, the other attacks Germany.' },
  { id: 'entente', name: 'Entente Cordiale', from: 1904, to: 1915, who: ['britain', 'france'], text: 'they settle their quarrels over Egypt and Morocco. Nobody promises to fight.' },
  { id: 'angloRussian', name: 'Anglo-Russian agreement', from: 1907, to: 1915, who: ['britain', 'russia'], text: 'they settle their quarrels in Persia and Central Asia. Nobody promises to fight.' },
];
export const inForce = (year) => TREATIES.filter((t) => t.from <= year && year < t.to);

/** What each other power had promised if `attacker` attacks `target` that year: { power: ['fight' | 'neutral' | 'free', why] }. */
export function promises(year, attacker, target) {
  const now = inForce(year);
  const on = (id, ...who) => now.some((t) => t.id === id && who.every((p) => t.who.includes(p)));
  const outside = (id) => !on(id, attacker) || !on(id, target);
  const out = {};
  for (const p of Object.keys(POWERS)) {
    if (p === attacker || p === target) continue;
    const [A, T] = [POWERS[attacker], POWERS[target]];
    const defensive = now.find((t) => t.fight && t.who.includes(p) && t.who.includes(attacker));
    if (on('dual', p, target) && attacker === 'russia') out[p] = ['fight', `The Dual Alliance: Russia has attacked ${T}.`];
    else if (on('triple', p, target) && attacker === 'france' && (target === 'italy' || (target === 'germany' && p === 'italy'))) out[p] = ['fight', `The Triple Alliance: France has attacked ${T}.`];
    else if (on('francoRussian', p, target) && attacker === 'germany') out[p] = ['fight', `The Franco-Russian Alliance: Germany has attacked ${T}.`];
    else if (on('dual', p, target) && outside('dual')) out[p] = ['neutral', 'The Dual Alliance promises help only against Russia.'];
    else if (on('triple', p, target) && outside('triple')) out[p] = ['neutral', 'The Triple Alliance asks for neutrality in this war.'];
    else if (on('league2', p) && (on('league2', attacker) || on('league2', target)) && outside('league2')) out[p] = ['neutral', 'The Three Emperors’ League: stay neutral when one member fights a fourth power.'];
    else if (on('reinsurance', p) && (on('reinsurance', attacker) || on('reinsurance', target)) && !(attacker === 'germany' && target === 'france') && !(attacker === 'russia' && target === 'austria')) out[p] = ['neutral', 'The Reinsurance Treaty.'];
    else if (defensive) out[p] = ['free', `Its alliance with ${A} is for defense, and ${A} started this war.`];
    else if (p === 'britain' && ((year >= 1904 && target === 'france') || (year >= 1907 && target === 'russia'))) out[p] = ['free', `Its agreement with ${T} holds no promise to fight.`];
    else out[p] = ['free', 'No treaty covers this war.'];
  }
  return out;
}

const AT = { britain: [44, 22, 66], france: [48, 128, 66], germany: [158, 64, 76], russia: [278, 62, 66], austria: [220, 146, 116], italy: [130, 196, 56] };
const H = 28;
// Where the line from one box to another leaves the first box.
const edge = (a, b, gap) => {
  const [x, y, w] = AT[a];
  const [dx, dy] = [AT[b][0] - x, AT[b][1] - y];
  const k = Math.min((w / 2 + gap) / Math.abs(dx || 1e-6), (H / 2 + gap) / Math.abs(dy || 1e-6));
  return [x + dx * k, y + dy * k];
};
const FILL = { attack: 'fill-error-500', target: 'fill-content-primary', fight: 'fill-warning-500', neutral: 'fill-info-500', free: 'fill-base-850 stroke-border-strong' };
const SAYS = { fight: 'must fight', neutral: 'must stay neutral', free: 'free to choose' };
const list = Object.entries(POWERS).map(([id, label]) => ({ id, label }));

export default function AllianceLab() {
  const [attacker, setAttacker] = useState('france');
  const [target, setTarget] = useState('germany');
  const [t, setT] = useState(1888);
  const play = usePlay(t, setT, { min: 1871, max: 1914, seconds: 22 });
  const year = Math.round(t);
  const now = inForce(year);
  const asked = promises(year, attacker, target);
  const others = Object.keys(asked);
  const allies = others.filter((p) => asked[p][0] === 'fight');
  const foes = attacker === 'germany' ? [target, ...allies] : [];
  const pick = (set, other, setOther, mine) => (id) => { if (id === other) setOther(mine); set(id); };
  const pairs = {};
  now.forEach((x) => x.who.forEach((a, i) => x.who.slice(i + 1).forEach((b) => { pairs[`${a}-${b}`] = pairs[`${a}-${b}`] || Boolean(x.fight); })));
  const [x1, y1] = edge(attacker, target, 2);
  const [x2, y2] = edge(target, attacker, 5);
  const turn = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <SimCard title="If war breaks out, who has to fight?">
      <p className="mb-1 text-body-sm text-content-secondary">Who attacks?</p>
      <Picker label="Who attacks?" list={list} id={attacker} onPick={pick(setAttacker, target, setTarget, attacker)} />
      <p className="mb-1 text-body-sm text-content-secondary">Who is attacked?</p>
      <Picker label="Who is attacked?" list={list} id={target} onPick={pick(setTarget, attacker, setAttacker, target)} />
      <svg viewBox="0 0 320 218" className="mx-auto block w-full max-w-md" role="img"
        aria-label={`${year}: ${POWERS[attacker]} attacks ${POWERS[target]}. ${others.map((p) => `${POWERS[p]} ${SAYS[asked[p][0]]}`).join('. ')}.`}>
        {Object.entries(pairs).map(([k, fight]) => {
          const [a, b] = k.split('-');
          return <line key={k} x1={AT[a][0]} y1={AT[a][1]} x2={AT[b][0]} y2={AT[b][1]} strokeWidth={fight ? 3 : 2} strokeDasharray={fight ? undefined : '4 5'} className="stroke-content-muted" />;
        })}
        <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="4" className="stroke-error-500" />
        <path d="M5,0 L-7,-7 L-7,7 Z" transform={`translate(${x2} ${y2}) rotate(${turn})`} className="fill-error-500" />
        {Object.entries(AT).map(([p, [x, y, w]]) => {
          const role = p === attacker ? 'attack' : p === target ? 'target' : asked[p][0];
          return (
            <g key={p}>
              <rect x={x - w / 2} y={y - H / 2} width={w} height={H} rx="6" className={`${FILL[role]} transition-colors duration-300`} />
              <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" className={role === 'free' ? 'fill-content-secondary' : 'fill-base-950 font-semibold'}>{POWERS[p]}</text>
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-error-500', 'attacks'], ['bg-content-primary', 'is attacked'], ['bg-warning-500', 'must fight'], ['bg-info-500', 'must stay neutral'], ['border border-border-strong bg-base-850', 'free to choose']]} />
      <Slider label="Year" value={t} text={String(year)} min={1871} max={1914} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={others.map((p) => [POWERS[p], SAYS[asked[p][0]]])}>
        <ul className="space-y-1">
          {others.filter((p) => asked[p][1] !== 'No treaty covers this war.').map((p) => <li key={p}><span className="font-semibold text-content-primary">{POWERS[p]}:</span> {asked[p][1]}</li>)}
        </ul>
        <p className="font-semibold text-content-primary">
          {foes.includes('france') && foes.includes('russia') ? 'Germany has to fight in the west and the east at once.'
            : allies.length ? `${allies.map((p) => POWERS[p]).join(' and ')} must join ${POWERS[target]}’s side.` : `${POWERS[target]} can’t count on anyone to fight beside it.`}
        </p>
      </Readout>
      <div className="mt-3 text-body-sm text-content-secondary">
        <p className="font-semibold text-content-primary">Treaties in force in {year}</p>
        {now.length ? <ul className="mt-1 space-y-1">{now.map((x) => <li key={x.id}><span className="text-content-primary">{x.name}:</span> {x.text}</li>)}</ul> : <p className="mt-1">None between the great powers.</p>}
      </div>
      <p className="mt-2 text-caption text-content-muted">Solid lines hold a promise to fight. Dashed lines don’t. This shows what was written down, and smaller agreements are left out. Many of these treaties were secret, and leaders could still break them.</p>
    </SimCard>
  );
}
