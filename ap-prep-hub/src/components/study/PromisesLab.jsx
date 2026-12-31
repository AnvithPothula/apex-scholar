import React, { useState } from 'react';
import { Legend, Readout, SimCard, btn } from './plot';

// How one attack in 1914 became a world war. AP World History 7.2, also AP European History 8.2. Original.
// A model of the links between states, not a prediction: real leaders could still choose.
export const LINKS = [
  ['serbia', 'Russia backs Serbia'],
  ['austria', 'Germany backs Austria-Hungary'],
  ['france', 'France is allied with Russia'],
  ['belgium', 'Britain promised to protect Belgium'],
  ['empires', 'Empires send troops'],
];
/** Which states are at war when only these links exist. `in` holds state ids; `events` is [date, text] in order. */
export function chain(on) {
  const russia = on.serbia;
  const germany = russia && on.austria;
  const france = germany && on.france;
  const britain = france && on.belgium;
  const states = ['austria', 'serbia', russia && 'russia', germany && 'germany', ...(france ? ['france', 'belgium'] : []), britain && 'britain'].filter(Boolean);
  const empires = on.empires ? [britain && 'britishEmpire', france && 'frenchEmpire'].filter(Boolean) : [];
  const events = [
    ['July 28', 'Austria-Hungary declares war on Serbia.'],
    russia && ['July 30', 'Russia gets its army ready to help Serbia.'],
    germany && ['August 1', 'Germany declares war on Russia.'],
    france && ['August 3', 'Germany declares war on France. The next day its army enters Belgium to get there.'],
    britain && ['August 4', 'Britain declares war on Germany.'],
    empires.length > 0 && ['Autumn', britain ? 'Troops from India and West Africa fight in France.' : 'Troops from West Africa fight in France.'],
  ].filter(Boolean);
  return { states, empires, events };
}
const NODES = {
  britishEmpire: ['British Empire', 62, 22, 112], britain: ['Britain', 48, 76, 72], belgium: ['Belgium', 100, 119, 72], germany: ['Germany', 172, 92, 76],
  russia: ['Russia', 278, 92, 70], france: ['France', 48, 168, 72], austria: ['Austria-Hungary', 196, 166, 116], serbia: ['Serbia', 206, 230, 72], frenchEmpire: ['French Empire', 62, 230, 112],
};
const CENTRAL = ['germany', 'austria'];
const FIGHTS = [['austria', 'serbia'], ['austria', 'russia'], ['germany', 'russia'], ['germany', 'france'], ['germany', 'britain']];
const SUPPLY = [['britishEmpire', 'britain'], ['frenchEmpire', 'france']];

export default function PromisesLab() {
  const [on, setOn] = useState({ serbia: true, austria: true, france: true, belgium: true, empires: true });
  const { states, empires, events } = chain(on);
  const active = [...states, ...empires];
  const line = ([a, b], extra) => active.includes(a) && active.includes(b) && (
    <line key={a + b} x1={NODES[a][1]} y1={NODES[a][2]} x2={NODES[b][1]} y2={NODES[b][2]} strokeWidth="2.5" {...extra} />
  );
  return (
    <SimCard title="How did one war become many?">
      <svg viewBox="0 0 320 250" className="mx-auto block w-full max-w-md" role="img" aria-label={`At war: ${active.map((id) => NODES[id][0]).join(', ')}.`}>
        {FIGHTS.map((f) => line(f, { className: 'stroke-error-500' }))}
        {SUPPLY.map((f) => line(f, { className: 'stroke-info-500', strokeDasharray: '4 4' }))}
        {Object.entries(NODES).map(([id, [name, x, y, w]]) => {
          const hot = active.includes(id);
          return (
            <g key={id}>
              <rect x={x - w / 2} y={y - 14} width={w} height="28" rx="6" className={`${hot ? (CENTRAL.includes(id) ? 'fill-warning-500' : 'fill-info-500') : 'fill-base-850 stroke-border-strong'} transition-colors duration-300`} />
              <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" className={hot ? 'fill-base-950 font-semibold' : 'fill-content-muted'}>{name}</text>
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-warning-500', 'Central Powers'], ['bg-info-500', 'Allies'], ['bg-error-500', 'fighting'], ['bg-border-strong', 'not at war']]} />
      <p className="mb-2 mt-3 text-body-sm text-content-secondary">Turn a link off to break the chain.</p>
      <div className="flex flex-wrap gap-2">
        {LINKS.map(([id, label]) => <button key={id} type="button" aria-pressed={on[id]} onClick={() => setOn({ ...on, [id]: !on[id] })} className={`${btn(on[id])} text-left`}>{label}</button>)}
      </div>
      <Readout rows={[['States at war', `${states.length} of 7`], ['Troops come from', empires.length ? 'Europe and its colonies' : 'Europe only']]}>
        <ol className="space-y-1">{events.map(([date, text]) => <li key={date}><span className="font-semibold text-content-primary">{date}:</span> {text}</li>)}</ol>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">This model treats every link as automatic. In 1914, leaders still chose. Austria-Hungary wanted to crush Serbia, and Germany told it to go ahead.</p>
    </SimCard>
  );
}
