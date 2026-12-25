import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, usePlay } from './plot';

// Fault tolerance (4.2) and packets (4.1) on one small network, AP CSP Big Idea 4. Original to Apex.

const AT = { A: [24, 90], B: [98, 32], C: [98, 148], D: [160, 90], E: [222, 32], F: [222, 148], G: [296, 90] };
const NETS = {
  mesh: { label: 'Many links', links: ['AB', 'AC', 'BD', 'CD', 'BE', 'CF', 'DE', 'DF', 'EG', 'FG'] },
  ring: { label: 'Ring', links: ['AB', 'AC', 'BE', 'CF', 'EG', 'FG'] },
  star: { label: 'Star', links: ['AD', 'BD', 'CD', 'DE', 'DF', 'DG'] },
};

/** The shortest working path from A to G, or null. `broken` holds link names and device letters. Exported for tests. */
export function route(net, broken = []) {
  const queue = [['A']];
  const seen = new Set(['A']);
  while (queue.length) {
    const path = queue.shift();
    const last = path[path.length - 1];
    if (last === 'G') return path;
    NETS[net].links.filter((l) => !broken.includes(l) && l.includes(last)).forEach((l) => {
      const next = l.replace(last, '');
      if (!seen.has(next) && !broken.includes(next)) { seen.add(next); queue.push([...path, next]); }
    });
  }
  return null;
}

/** The fewest further links whose failure cuts A off from G. Exported for tests. */
export function linksToCut(net, broken = []) {
  if (!route(net, broken)) return 0;
  const { links } = NETS[net];
  const cuts = (left, from, down) => (left === 0
    ? !route(net, down)
    : links.slice(from).some((l, i) => cuts(left - 1, from + i + 1, [...down, l])));
  // A has at most two links here, so two failures are always enough.
  return cuts(1, 0, broken) ? 1 : 2;
}

const PACKETS = [
  { n: 1, text: 'SEE ', path: 'ABEG', leaves: 0, hop: 1.6 },
  { n: 2, text: 'YOU ', path: 'ACFG', leaves: 0.5, hop: 0.9 },
  { n: 3, text: 'AT N', path: 'ABDFG', leaves: 1, hop: 1.1 },
  { n: 4, text: 'OON!', path: 'ACDEG', leaves: 1.5, hop: 0.7 },
];
const AGAIN = { n: 3, text: 'AT N', path: 'ACFG', leaves: 6.5, hop: 0.8, again: true };
export const END = 10;

/** Where each packet is at time t. A lost packet 3 stops at D; TCP sends it again. Exported for tests. */
export function packetsAt(t, { lost, protocol }) {
  const list = lost && protocol === 'tcp' ? [...PACKETS, AGAIN] : PACKETS;
  return list.map((k) => {
    const last = k.path.length - 1;
    const gone = lost && k.n === 3 && !k.again;
    const pos = (t - k.leaves) / k.hop;
    const arrives = gone ? null : k.leaves + last * k.hop;
    const state = pos < 0 ? 'waiting' : gone && pos >= 2 ? 'lost' : pos >= last ? 'arrived' : 'moving';
    const i = Math.min(Math.max(Math.floor(pos), 0), last - 1);
    const f = Math.min(Math.max(pos - i, 0), 1);
    const [a, b] = [AT[k.path[i]], AT[k.path[i + 1]]];
    return { ...k, arrives, state, x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f };
  });
}

const Devices = ({ broken = [], onDevice }) => Object.entries(AT).map(([k, [x, y]]) => {
  const down = broken.includes(k);
  const end = k === 'A' || k === 'G';
  const act = onDevice && !end ? {
    role: 'button', tabIndex: 0, 'aria-pressed': down, 'aria-label': `Device ${k}: ${down ? 'failed' : 'working'}`, className: 'cursor-pointer',
    onClick: () => onDevice(k), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onDevice(k); } },
  } : {};
  return (
    <g key={k} {...act}>
      <circle cx={x} cy={y} r="20" fill="transparent" />
      <circle cx={x} cy={y} r="14" strokeWidth="2" strokeDasharray={down ? '3 3' : undefined}
        className={down ? 'fill-base-850 stroke-error-400' : end ? 'fill-primary-500 stroke-primary-500' : 'fill-base-750 stroke-content-secondary'} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="600" className={down ? 'fill-error-400' : end ? 'fill-base-950' : 'fill-content-primary'}>{down ? '×' : k}</text>
    </g>
  );
});

function Failures() {
  const [net, setNet] = useState('mesh');
  const [broken, setBroken] = useState([]);
  const toggle = (k) => setBroken((b) => (b.includes(k) ? b.filter((x) => x !== k) : [...b, k]));
  const { links } = NETS[net];
  const path = route(net, broken);
  const used = path ? path.slice(1).map((n, i) => [path[i], n].sort().join('')) : [];
  const spare = linksToCut(net, broken);
  return (
    <>
      <Picker label="Network" list={Object.entries(NETS).map(([id, n]) => ({ id, label: n.label }))} id={net} onPick={(id) => { setNet(id); setBroken([]); }} />
      <p className="text-body-sm text-content-secondary">Tap a line or a device to break it. Tap it again to fix it.</p>
      <svg viewBox="0 0 320 180" className="w-full max-w-md mx-auto block mt-2" role="group" aria-label={path ? `Data goes ${path.join(' to ')}` : 'A can’t reach G'}>
        {links.map((l) => {
          const [[x1, y1], [x2, y2]] = [AT[l[0]], AT[l[1]]];
          const down = broken.includes(l);
          const on = used.includes(l);
          return (
            <g key={l} role="button" tabIndex={0} aria-pressed={down} aria-label={`Link ${l[0]} to ${l[1]}: ${down ? 'broken' : 'working'}`} className="cursor-pointer"
              onClick={() => toggle(l)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(l); } }}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="24" stroke="transparent" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={on ? 5 : 2} strokeDasharray={down ? '3 7' : undefined} className={down ? 'stroke-error-400' : on ? 'stroke-primary-400' : 'stroke-content-muted'} />
              {down && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 7} textAnchor="middle" fontSize="20" fontWeight="700" className="fill-error-400">×</text>}
            </g>
          );
        })}
        <Devices broken={broken} onDevice={toggle} />
      </svg>
      <button type="button" disabled={!broken.length} onClick={() => setBroken([])} className={`${btn(false)} mt-1 disabled:opacity-40`}>Fix everything</button>
      <Readout rows={[
        ['Path from A to G', path ? path.join(' → ') : 'none'],
        ['Links in this network', links.length],
        ['More broken links needed to cut A off', path ? spare : 'already cut off'],
      ]}>
        <p>{!path
          ? 'No working path is left, so A and G can’t communicate.'
          : spare === 1
            ? net === 'star' && !broken.length
              ? 'A star has only one path. If D or either link on the path fails, A is cut off. D is a single point of failure.'
              : 'One more failure in the wrong place would cut A off.'
            : broken.length
              ? 'The data takes another path. The network has a failure but still works, so it is fault-tolerant.'
              : 'There is more than one path, so any one link or device in between can fail. The cost is the extra links.'}</p>
      </Readout>
    </>
  );
}

function Packets() {
  const [t, setT] = useState(0);
  const [lost, setLost] = useState('no');
  const [protocol, setProtocol] = useState('tcp');
  const play = usePlay(t, setT, { min: 0, max: END, seconds: 9 });
  const packets = packetsAt(t, { lost: lost === 'yes', protocol });
  const arrived = packets.filter((k) => k.state === 'arrived').sort((a, b) => a.arrives - b.arrives);
  const gap = packets.some((k) => k.state === 'lost') && !arrived.some((k) => k.n === 3);
  const message = PACKETS.map((k) => (arrived.some((a) => a.n === k.n) ? k.text : '____')).join('');
  const back = () => { play.stop(); setT(0); };
  return (
    <>
      <Picker label="Does a packet get lost?" list={[{ id: 'no', label: 'All arrive' }, { id: 'yes', label: 'Packet 3 is lost' }]} id={lost} onPick={(id) => { setLost(id); back(); }} />
      {lost === 'yes' && <Picker label="Protocol" list={[{ id: 'tcp', label: 'TCP' }, { id: 'udp', label: 'UDP' }]} id={protocol} onPick={(id) => { setProtocol(id); back(); }} />}
      <svg viewBox="0 0 320 180" className="w-full max-w-md mx-auto block" role="img" aria-label={`${arrived.length} packets have arrived`}>
        {NETS.mesh.links.map((l) => <line key={l} x1={AT[l[0]][0]} y1={AT[l[0]][1]} x2={AT[l[1]][0]} y2={AT[l[1]][1]} strokeWidth="2" className="stroke-content-muted" />)}
        <Devices />
        {packets.filter((k) => k.state === 'moving' || k.state === 'lost').map((k) => (
          <g key={`${k.n}${k.again}`} transform={`translate(${k.x} ${k.y})`}>
            <rect x="-11" y="-10" width="22" height="20" rx="3" strokeWidth="1.5" className={k.state === 'lost' ? 'fill-error-500 stroke-base-950' : 'fill-warning-500 stroke-base-950'} />
            <text y="5" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-base-950">{k.state === 'lost' ? '×' : k.n}</text>
          </g>
        ))}
      </svg>
      <Slider label="Time" value={t} text={`${t.toFixed(1)} units`} play={play} min={0} max={END} step={0.1} onChange={setT} />
      <Readout playing={play.playing} rows={[
        ['Order they were sent', '1, 2, 3, 4'],
        ['Order they arrived', arrived.map((k) => k.n).join(', ') || 'none yet'],
        ['Message at G', <span className="font-mono whitespace-pre">{message}</span>],
      ]}>
        <p>{t === 0
          ? 'A splits “SEE YOU AT NOON!” into 4 packets. Each has a piece of the message, plus metadata: where it is going and its number. Press play.'
          : gap && protocol === 'udp'
            ? 'UDP doesn’t check, so packet 3 is never sent again. That suits live video, where speed matters more than one missing piece.'
            : gap
              ? 'Packet 3 is lost. TCP notices that it is missing, and A sends it again.'
              : arrived.length === 4
                ? 'The packets arrived out of order. G uses their numbers to put the message back together.'
                : 'Each packet can take its own route, so a later packet can arrive first.'}</p>
      </Readout>
    </>
  );
}

const MODES = [{ id: 'failures', label: 'Break the network' }, { id: 'packets', label: 'Send packets' }];

export default function NetworkLab({ preset = 'failures' }) {
  const [mode, setMode] = useState(preset === 'packets' ? 'packets' : 'failures');
  return (
    <SimCard title="network lab">
      <Picker label="View" list={MODES} id={mode} onPick={setMode} />
      {mode === 'packets' ? <Packets /> : <Failures />}
    </SimCard>
  );
}
