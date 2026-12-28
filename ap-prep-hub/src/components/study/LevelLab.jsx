import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Picker, Readout, SimCard } from './plot';

/** The Bell-LaPadula model: read down, write up (AP Cybersecurity 5.2.C). Original to Apex. */
export const LEVELS = ['Public', 'Confidential', 'Secret', 'Top secret'];
/** May a subject at one level read or write an object at another? `star` is the rule against writing down. */
export const can = (op, subject, object, star = true) => (op === 'read' ? object <= subject : !star || object >= subject);

const Mark = ({ ok, text }) => (
  <span className={`inline-flex items-center gap-1 text-body-sm ${ok ? 'text-success-400' : 'text-error-400'}`}>
    {ok ? <Check className="h-4 w-4" aria-hidden="true" /> : <X className="h-4 w-4" aria-hidden="true" />}{ok ? text : `no ${text}`}
  </span>
);

export default function LevelLab() {
  const [me, setMe] = useState(2);
  const [star, setStar] = useState('on');
  const on = star === 'on';
  const count = (op) => LEVELS.filter((_, o) => can(op, me, o, on)).length;
  return (
    <SimCard title="Read down, write up">
      <p className="mb-1 text-body-sm text-content-secondary">Your level</p>
      <Picker label="Your level" list={LEVELS.map((label, id) => ({ id, label }))} id={me} onPick={setMe} />
      <p className="mb-1 text-body-sm text-content-secondary">Star property (no writing to a lower level)</p>
      <Picker label="Star property" list={[{ id: 'on', label: 'On' }, { id: 'off', label: 'Off' }]} id={star} onPick={setStar} />
      <ul className="overflow-hidden rounded-md border border-border">
        {[3, 2, 1, 0].map((o) => (
          <li key={o} className={`flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border-subtle px-3 py-2.5 last:border-b-0 ${o === me ? 'bg-base-800' : ''}`}>
            <span className="w-full text-body-sm text-content-primary wide:w-52">{LEVELS[o]} file{o === me && <span className="text-content-muted"> (your level)</span>}</span>
            <Mark ok={can('read', me, o)} text="read" />
            <Mark ok={can('write', me, o, on)} text="write" />
          </li>
        ))}
      </ul>
      <Readout rows={[['Levels you can read', count('read')], ['Levels you can write to', count('write')]]}>
        {!on && me > 0
          ? <p><span className="font-semibold text-error-400">A leak is possible.</span> {`You can read ${LEVELS[me].toLowerCase()} text and paste it into a public file, where everyone can see it. The star property stops that.`}</p>
          : <p>{me === 0 ? 'You can read only public files. You may send information up, but you can’t look at it there.' : me === 3 ? 'You can read everything, but you can write only at the top. Your secrets can’t slip down by mistake.' : 'You can read your level and below. You can write to your level and above. Only your own level allows both.'}</p>}
      </Readout>
    </SimCard>
  );
}
