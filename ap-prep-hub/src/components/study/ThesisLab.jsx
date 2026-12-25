import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn } from './plot';

// New evidence arrives one source at a time; does the thesis still hold? AP English Language Unit 6
// (CLE-1.U, skills 3.B and 4.B). Original to Apex. Millbrook and its sources are invented.
export const SOURCES = [
  { id: 'A', who: 'City count', says: 'On four car-free Saturdays in June, 30 percent more people came to Main Street than usual.' },
  { id: 'B', who: 'Café owners’ group', says: 'Sales rose at nearly every café on those Saturdays.' },
  { id: 'C', who: 'Hardware store owner', says: 'My sales fell. Nobody can carry lumber four blocks to a truck.' },
  { id: 'D', who: 'Residents with disabilities', says: 'The parking spaces closest to the pharmacy disappeared. The street was open to everyone but us.' },
  { id: 'E', who: 'Bus agency', says: 'A weekday closure would add nine minutes to two routes. On Saturdays those buses already use another street.' },
];
// fit, one letter per source A–E: s supports it, a the thesis makes room for it, x conflicts, u left out. No fit = no position.
export const THESES = [
  { id: 'every', text: 'Millbrook should close Main Street to cars every day.', fit: 'ssxux' },
  { id: 'never', text: 'Millbrook should never close Main Street to cars.', fit: 'xxsss' },
  { id: 'both', text: 'Closing Main Street to cars has advantages and disadvantages.' },
  { id: 'saturday', text: 'Millbrook should close Main Street to cars on Saturdays.', fit: 'ssuus' },
  { id: 'limits', text: 'Millbrook should close Main Street to cars on Saturdays, as long as it keeps accessible parking and a morning delivery hour.', fit: 'ssaas' },
];
const FIT = { s: ['supports it', 'bg-success-500'], a: ['accounted for', 'bg-primary-500'], x: ['conflicts', 'bg-error-500'], u: ['left out', 'bg-warning-500'] };

/** How a thesis stands after the first n sources: { state, ids } where ids are the sources that cause the trouble. */
export function check({ fit }, n) {
  if (!fit) return { state: 'none', ids: [] };
  const at = (c) => SOURCES.slice(0, n).filter((_, i) => fit[i] === c).map((s) => s.id);
  if (at('x').length) return { state: 'conflict', ids: at('x') };
  if (at('u').length) return { state: 'gap', ids: at('u') };
  return { state: fit.slice(n).includes('a') ? 'early' : 'fits', ids: [] };
}
const list = (ids) => `Source${ids.length > 1 ? 's' : ''} ${ids.join(' and ')}`;
const say = ({ state, ids }, n) => ({
  none: 'This takes no position. It would not earn the thesis point, whatever the sources say.',
  conflict: `${list(ids)} ${ids.length > 1 ? 'conflict' : 'conflicts'} with this. Narrow the claim, or change it.`,
  gap: `Nothing contradicts this, but it ignores ${list(ids)}. A careful reader will ask about ${ids.length > 1 ? 'them' : 'it'}.`,
  early: 'This fits. But a reader won’t see yet why the claim has those limits. Keep reading.',
  fits: n < SOURCES.length ? 'This fits everything you have read so far. Add the next source and check again.' : 'This takes a clear position and accounts for all five sources.',
})[state];

export default function ThesisLab() {
  const [n, setN] = useState(1);
  const [id, setId] = useState('every');
  const thesis = THESES.find((t) => t.id === id);
  const now = check(thesis, n);
  return (
    <SimCard title="Does the thesis survive new evidence?">
      <p className="text-body-sm text-content-secondary">Should Millbrook, an invented town, close its Main Street to cars? Choose a thesis, then read one more source at a time and revise.</p>
      <Slider label="Sources read" value={n} text={`${n} of ${SOURCES.length}`} min={1} max={SOURCES.length} step={1} onChange={setN} />
      <ul className="mt-3 space-y-2" aria-live="polite">
        {SOURCES.slice(0, n).map((s, i) => (
          <li key={s.id} className={`rounded-lg border p-3 text-body-sm ${i === n - 1 ? 'border-border-strong bg-base-800' : 'border-border-subtle'}`}>
            <p className="flex justify-between gap-3">
              <span className="font-semibold text-content-primary">{s.id}. {s.who}</span>
              {thesis.fit && <span className="flex shrink-0 items-center gap-1.5 text-content-secondary"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${FIT[thesis.fit[i]][1]}`} />{FIT[thesis.fit[i]][0]}</span>}
            </p>
            <p className="mt-1 text-content-secondary">{s.says}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 mb-2 text-body-sm font-semibold text-content-primary">Your thesis</p>
      <div role="radiogroup" aria-label="Your thesis" className="space-y-2">
        {THESES.map((t) => <button key={t.id} type="button" role="radio" aria-checked={t.id === id} onClick={() => setId(t.id)} className={`${btn(t.id === id)} w-full !text-left`}>{t.text}</button>)}
      </div>
      <Readout rows={[]}><p>{say(now, n)}</p></Readout>
    </SimCard>
  );
}
