import React, { useState } from 'react';
import { Readout, SimCard, btn, useSmooth } from './plot';

// Physical attacks on a small office and the controls that stop or spot them (AP Cybersecurity
// Topics 2.1.F–G and 2.2–2.4). The attacks and controls are the ones the CED names. The costs are made up.
export const CONTROLS = {
  training: { group: 'stop', label: 'Security training', cost: 4 },
  vestibule: { group: 'stop', label: 'Access vestibule', cost: 30 },
  lock: { group: 'stop', label: 'Server room lock', cost: 5 },
  desk: { group: 'stop', label: 'Clean desk rule', cost: 1 },
  usb: { group: 'stop', label: 'USB ports off', cost: 1 },
  camera: { group: 'spot', label: 'Watched cameras', cost: 12 },
  motion: { group: 'spot', label: 'Motion sensor', cost: 3 },
  ups: { group: 'run', label: 'Backup power (UPS)', cost: 4 },
};
const GROUPS = [['stop', 'Prevent'], ['spot', 'Detect'], ['run', 'Keep running']];

// door/server: controls that stop the intruder there. spot: controls that would notice.
export const ATTACKS = {
  tailgate: { label: 'Tailgating', how: 'The intruder slips through the badge door behind an employee, who doesn’t notice.', door: ['vestibule'], server: ['lock'], spot: ['camera', 'training', 'motion'] },
  piggyback: { label: 'Piggybacking', how: 'The intruder carries a big box and asks an employee to hold the badge door.', door: ['training', 'vestibule'], server: ['lock'], spot: ['camera', 'motion'] },
  clone: { label: 'Cloned card', how: 'The intruder opens the badge door with a copy of an office worker’s card.', door: [], server: ['lock'], spot: ['camera', 'training', 'motion'] },
  night: { label: 'Night break-in', how: 'The intruder forces the front door and the badge door after closing time.', door: [], server: ['lock'], spot: ['camera', 'motion'] },
  usb: { label: 'USB malware', how: 'A visitor plugs a drive with malware into the front desk computer.', here: ['usb'], spot: ['camera'], loses: 'control of the front desk computer' },
  power: { label: 'Power cut', how: 'The intruder damages the electrical box outside.', here: ['ups'], spot: ['camera'], loses: 'service, because the servers shut down' },
};

const STOPPED = {
  training: 'The employee is trained not to badge other people in, so the door stays shut.',
  vestibule: 'The vestibule lets one person through at a time, so the intruder is caught between two doors.',
  lock: 'The server room lock holds.',
  usb: 'The USB ports are off, so nothing loads.',
  ups: 'The UPS keeps the servers running on its battery.',
};
const SPOTTED = {
  camera: 'A guard sees it on the cameras.',
  training: 'A trained employee notices a stranger in the office and calls security.',
  motion: 'The motion sensor in the server room sets off an alarm.',
};

/** What one attack does against the chosen controls. Exported for tests. */
export function attack(id, on) {
  const a = ATTACKS[id];
  const pick = (list = []) => list.filter((c) => on.includes(c));
  const lost = [];
  let end = id;
  let by;
  if (a.here) {
    [by] = pick(a.here);
    if (!by) lost.push(a.loses);
  } else {
    [by] = pick(a.door);
    end = 'door';
    if (!by) {
      if (!on.includes('desk')) lost.push('papers left on desks');
      [by] = pick(a.server);
      end = by ? 'office' : 'server';
      if (!by) lost.push('customer data on the servers');
    }
  }
  // Staff notice someone inside the office; the sensor only covers the server room.
  const spotted = pick(a.spot).filter((c) => c === 'camera' || (c === 'training' && end !== 'door') || (c === 'motion' && end === 'server'));
  const layers = pick([...(a.here || [...a.door, ...a.server]), ...a.spot]).length;
  return { end, by, lost, spotted, layers, status: !lost.length ? 'Stopped' : spotted.length ? 'Spotted' : 'Missed' };
}

const AT = { door: [119, 88], office: [212, 88], server: [252, 118], usb: [97, 118], power: [30, 142] };
const TONE = { Stopped: 'text-success-400', Spotted: 'text-warning-400', Missed: 'text-error-400' };

export default function BreakInLab() {
  const [id, setId] = useState('tailgate');
  const [on, setOn] = useState([]);
  const has = (c) => on.includes(c);
  const r = attack(id, on);
  const all = Object.keys(ATTACKS).map((k) => [k, attack(k, on)]);
  const x = useSmooth(AT[r.end][0]);
  const y = useSmooth(AT[r.end][1]);
  const dark = id === 'power' && !r.by;
  const wall = 'stroke-content-muted';
  const text = [ATTACKS[id].how, r.by && STOPPED[r.by], ...r.spotted.map((c) => SPOTTED[c]), r.lost.length ? `Lost: ${r.lost.join(', and ')}.` : 'Nothing is lost.'].filter(Boolean).join(' ');
  const stopped = all.filter(([, v]) => v.status === 'Stopped').length;
  const deep = all.filter(([, v]) => v.layers > 1).length;
  return (
    <SimCard title="Protect the office">
      <p className="text-body-sm text-content-secondary">Turn controls on, then pick an attack to see how far it gets.</p>
      {GROUPS.map(([g, name]) => (
        <div key={g} className="mt-2">
          <p className="text-body-sm text-content-secondary mb-1">{name}</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={name}>
            {Object.entries(CONTROLS).filter(([, c]) => c.group === g).map(([c, v]) => (
              <button key={c} type="button" aria-pressed={has(c)} className={btn(has(c))} onClick={() => setOn((now) => (now.includes(c) ? now.filter((k) => k !== c) : [...now, c]))}>{v.label}</button>
            ))}
          </div>
        </div>
      ))}
      <svg viewBox="0 0 320 172" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`Floor plan with a lobby, an office and a server room. ${text}`}>
        <rect x="60" y="24" width="252" height="128" className={`fill-base-900 ${wall}`} strokeWidth="2" />
        {[[60, 72], [132, 72], [226, 72]].map(([wx, wy]) => <g key={wx}><path d={`M${wx} 24V${wy}M${wx} ${wy + 32}V152`} className={wall} strokeWidth="2" /></g>)}
        <text x="96" y="40" textAnchor="middle" className="fill-content-secondary text-[11px]">Lobby</text>
        <text x="179" y="40" textAnchor="middle" className="fill-content-secondary text-[11px]">Office</text>
        <text x="269" y="40" textAnchor="middle" className="fill-content-secondary text-[11px]">Server room</text>
        <text x="28" y="40" textAnchor="middle" className="fill-content-secondary text-[11px]">Street</text>
        {/* front desk computer, office desk, servers, electrical box */}
        <rect x="80" y="128" width="34" height="14" rx="2" className="fill-base-750" />
        <rect x="90" y="119" width="14" height="9" rx="1" className={id === 'usb' && !r.by ? 'fill-error-500' : 'fill-accent-500'} />
        <rect x="150" y="124" width="58" height="18" rx="2" className="fill-base-750" />
        {!has('desk') && [160, 176, 192].map((px) => <rect key={px} x={px - 5} y="127" width="10" height="12" className="fill-content-secondary" />)}
        {[272, 288].map((sx) => <g key={sx}><rect x={sx} y="92" width="13" height="50" rx="1" className="fill-base-750" />{[98, 108, 118, 128].map((sy) => <circle key={sy} cx={sx + 6.5} cy={sy} r="2" className={dark ? 'fill-content-disabled' : 'fill-success-500'} />)}</g>)}
        <rect x="46" y="126" width="12" height="18" rx="1" className={dark ? 'fill-error-500' : 'fill-warning-500'} />
        {/* controls */}
        {has('vestibule') && <path d="M124 70H140V106H124Z" className="fill-primary-500/20 stroke-primary-400" strokeWidth="2" />}
        {has('lock') && <g className="stroke-primary-400" fill="none" strokeWidth="2"><path d="M226 72V104" /><path d="M222 86V83a4 4 0 0 1 8 0V86" /><rect x="220" y="86" width="12" height="9" rx="1" className="fill-primary-500" /></g>}
        {has('usb') && <path d="M90 119l14 9M104 119l-14 9" className="stroke-primary-400" strokeWidth="2" />}
        {has('camera') && [[64, 28], [136, 28], [56, 116]].map(([cx, cy], i) => <path key={cx} d={i === 2 ? `M${cx} ${cy}l-18 4l6 12Z` : `M${cx} ${cy}l4 14l11-7Z`} className="fill-primary-500/40 stroke-primary-400" />)}
        {has('motion') && [8, 15, 22].map((q) => <path key={q} d={`M${308 - q} 48A${q} ${q} 0 0 0 308 ${48 + q}`} className="stroke-primary-400" fill="none" strokeWidth="1.5" />)}
        {has('ups') && <g><rect x="272" y="80" width="24" height="9" rx="1" className="fill-primary-500" /><rect x="296" y="82.5" width="3" height="4" className="fill-primary-500" /></g>}
        {has('training') && [[144, 60], [206, 60]].map(([px, py]) => <g key={px} className="fill-primary-400"><circle cx={px} cy={py} r="4" /><path d={`M${px - 7} ${py + 14}a7 8 0 0 1 14 0Z`} /></g>)}
        {/* the intruder and the way in */}
        <path d={id === 'power' ? 'M16 64V142H30' : `M16 88H${Math.min(AT[r.end][0], 240)}${r.end === 'server' || id === 'usb' ? `L${AT[r.end].join(' ')}` : ''}`} className="stroke-error-400" fill="none" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={x} cy={y} r="7" className="fill-error-500 stroke-base-950" strokeWidth="2" />
      </svg>
      <div className="grid grid-cols-2 wide:grid-cols-3 gap-2 mt-2" role="group" aria-label="Attack">
        {all.map(([k, v]) => (
          <button key={k} type="button" aria-pressed={id === k} onClick={() => setId(k)} className={`${btn(id === k)} text-left`}>
            <span className="block">{ATTACKS[k].label}</span>
            <span className={`block text-caption ${TONE[v.status]}`}>{v.status}, {v.layers} {v.layers === 1 ? 'layer' : 'layers'}</span>
          </button>
        ))}
      </div>
      <Readout rows={[['Attacks stopped', `${stopped} of 6`], ['Two or more layers', `${deep} of 6`], ['Yearly cost', `$${on.reduce((s, c) => s + CONTROLS[c].cost, 0)},000`.replace('$0,000', '$0')]]}>
        <p>{text}</p>
        {deep === 6 && stopped === 6 && <p>Every attack is stopped, and each one meets at least two controls. That is defense in depth: if one control fails, another still works.</p>}
      </Readout>
    </SimCard>
  );
}
