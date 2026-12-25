import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, btn } from './plot';

// Network segmentation: how far an intruder can move from one compromised device
// (AP Cybersecurity Topic 3.3). The network is a made-up clinic.
export const DEVICES = {
  web: { label: 'Web server', zone: 'dmz', at: [107, 52] },
  phone: { label: 'Guest phone', zone: 'guest', at: [107, 114] },
  tablet: { label: 'Guest tablet', zone: 'guest', at: [107, 160] },
  nurse: { label: 'Nurse PC', zone: 'staff', at: [198, 62] },
  desk: { label: 'Front desk PC', zone: 'staff', at: [198, 134] },
  files: { label: 'File server', zone: 'records', at: [277, 98] },
};
export const SEGMENTS = { dmz: 'Screened subnet (DMZ)', guest: 'Guest VLAN', records: 'Records subnet' };
const BOX = { dmz: [62, 28, 90, 54], guest: [62, 90, 90, 100], records: [240, 72, 74, 56] };

const zone = (id, on) => (on.includes(DEVICES[id].zone) ? DEVICES[id].zone : 'lan');
/** What each other device faces when `from` is compromised: 'open', 'limited' (one service through a firewall) or 'blocked'. */
export function spread(from, on) {
  const here = zone(from, on);
  return Object.fromEntries(Object.keys(DEVICES).filter((d) => d !== from).map((d) => {
    if (zone(d, on) === here) return [d, 'open'];
    if (d === 'web') return [d, 'limited'];
    // Everyone on the main LAN counts as staff: the firewall can't tell them apart by network.
    if (d === 'files' && here === 'lan') return [d, 'limited'];
    return [d, 'blocked'];
  }));
}

const LOOK = { from: ['fill-error-500', '!'], open: ['fill-warning-500', '✗'], limited: ['fill-accent-500', '1'], blocked: ['fill-success-500', '✓'] };

export default function SegmentLab() {
  const [from, setFrom] = useState('phone');
  const [on, setOn] = useState([]);
  const got = spread(from, on);
  const names = (s) => Object.keys(got).filter((d) => got[d] === s).map((d) => DEVICES[d].label.replace(/^(Web|Guest|Nurse|Front|File)/, (w) => w.toLowerCase()));
  const count = (s) => names(s).length;
  const [open, limited] = [names('open'), names('limited')];
  const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);
  const text = open.length ? `The intruder can attack the ${list(open)} directly.` : 'The intruder can’t attack any other device directly.';
  return (
    <SimCard title="How far can the intruder go?">
      <p className="text-body-sm text-content-secondary mb-2">Pick the device that is compromised first.</p>
      <Picker label="Compromised device" list={Object.entries(DEVICES).map(([id, d]) => ({ id, label: d.label }))} id={from} onPick={setFrom} />
      <p className="text-body-sm text-content-secondary mb-2">Split the network</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Split the network">
        {Object.entries(SEGMENTS).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={on.includes(id)} className={btn(on.includes(id))} onClick={() => setOn((now) => (now.includes(id) ? now.filter((k) => k !== id) : [...now, id]))}>{label}</button>
        ))}
      </div>
      <svg viewBox="0 0 320 200" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`Clinic network with ${on.length ? on.map((s) => SEGMENTS[s]).join(', ') : 'no segments'}. ${text}`}>
        <rect x="54" y="6" width="264" height="190" rx="6" className="fill-base-900 stroke-content-muted" strokeWidth="1.5" />
        <text x="310" y="21" textAnchor="end" className="fill-content-secondary text-[11px]">Internal network</text>
        <text x="24" y="38" textAnchor="middle" className="fill-content-secondary text-[11px]">Internet</text>
        <circle cx="24" cy="54" r="11" className="fill-base-750 stroke-content-muted" />
        <path d="M35 54H54" className="stroke-content-muted" strokeWidth="2" />
        <path d="M50 44h8v20h-8ZM50 54h8" className="fill-base-850 stroke-primary-400" strokeWidth="1.5" />
        {on.map((s) => <rect key={s} x={BOX[s][0]} y={BOX[s][1]} width={BOX[s][2]} height={BOX[s][3]} rx="4" className="fill-primary-500/10 stroke-primary-400" strokeWidth="2" />)}
        {Object.keys(got).filter((d) => got[d] !== 'blocked').map((d) => (
          <path key={d} d={`M${DEVICES[from].at.join(' ')}L${DEVICES[d].at.join(' ')}`} className={got[d] === 'open' ? 'stroke-warning-500' : 'stroke-accent-500'} strokeWidth="1.5" strokeDasharray={got[d] === 'open' ? undefined : '3 4'} opacity="0.7" />
        ))}
        {Object.entries(DEVICES).map(([id, d]) => {
          const [fill, mark] = LOOK[id === from ? 'from' : got[id]];
          return (
            <g key={id}>
              <circle cx={d.at[0]} cy={d.at[1]} r="9" className={`${fill} stroke-base-900`} strokeWidth="2" />
              <text x={d.at[0]} y={d.at[1] + 4} textAnchor="middle" className="fill-base-950 font-semibold text-[11px]">{mark}</text>
              <text x={d.at[0]} y={d.at[1] + 22} textAnchor="middle" className="fill-content-primary stroke-base-900 text-[11px]" strokeWidth="3" paintOrder="stroke">{d.label}</text>
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-error-500', '! compromised'], ['bg-warning-500', '✗ open to attack'], ['bg-accent-500', '1 one service only'], ['bg-success-500', '✓ blocked']]} />
      <Readout rows={[['Open to attack', count('open')], ['Reachable through one allowed service', count('limited')], ['Blocked', count('blocked')]]}>
        <p>{text}{limited.length ? ` A firewall lets through only ${limited.length > 1 ? 'web pages from the web server and file requests to the file server' : limited[0] === 'web server' ? 'web pages from the web server' : 'file requests to the file server'}.` : ''}{!on.length ? ' With one flat network, every device is a neighbor.' : ''}</p>
      </Readout>
    </SimCard>
  );
}
