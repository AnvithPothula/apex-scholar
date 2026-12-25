import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, usePlay } from './plot';

/**
 * DNA replication at one fork (AP Bio 6.2): the leading strand is one piece, the lagging strand is made in
 * fragments, and taking one enzyme away shows what it did. From the replication fork MicroSim in Dan
 * McCreary's "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 */
export const START = 56;
export const FRAG = 48; // length of one lagging fragment, in drawing units
const SPAN = 4 * FRAG;
export const MISSING = {
  none: 'Nothing missing', helicase: 'No helicase', topo: 'No topoisomerase', primer: 'No primers', ligase: 'No ligase',
};
const STALL = 0.3; // how far the fork gets before supercoiling stops it (illustrative)

/** Where everything is when the copying is `t` (0–1) done. New DNA grows 5′ to 3′: right on top, left below. */
export function fork(t, missing = 'none') {
  const go = missing === 'helicase' ? 0 : missing === 'topo' ? Math.min(t, STALL) : t;
  const x = START + go * SPAN;
  if (missing === 'primer') return { x, leading: null, fragments: [], done: 0, joined: 0 };
  const fragments = [];
  for (let k = 1; k <= 4; k += 1) {
    const from = START + k * FRAG; // the primer sits here, near the fork, and the copy grows away from the fork
    if (x > from) fragments.push({ from, to: Math.max(from - FRAG, from - (x - from)), done: x - from >= FRAG - 1e-9 });
  }
  const done = fragments.filter((f) => f.done).length;
  return { x, leading: go > 0 ? [START - 32, x - 4] : null, fragments, done, joined: missing === 'ligase' ? 0 : done };
}

export default function ForkLab() {
  const [t, setT] = useState(0.62);
  const [missing, setMissing] = useState('none');
  const play = usePlay(t, setT, { min: 0, max: 1, seconds: 9 });
  const s = fork(t, missing);
  const x = s.x;
  const [top, bot, mid] = [44, 168, 106];
  const stalled = missing === 'topo' && t > STALL;
  const why = {
    none: 'Both new strands grow 5′ to 3′. The strands run in opposite directions, so only the top one can follow the fork. The bottom one is made in short pieces, each with its own primer, and ligase joins them.',
    helicase: 'Helicase separates the two strands. Without it the fork never opens, so there is no template to copy.',
    topo: stalled ? 'Unwinding twists the DNA ahead of the fork tighter and tighter. Topoisomerase relaxes it. Without it, the fork has stopped.' : 'The fork moves at first, but the DNA ahead is getting twisted. Keep going.',
    primer: 'DNA polymerase can’t start a strand by itself. It can only add to an RNA primer, so nothing is copied.',
    ligase: 'The leading strand is fine. On the lagging strand, the fragments are made but never joined, so there is a break between each pair.',
  }[missing];
  return (
    <SimCard title="Copy DNA at the fork">
      <p className="mb-1 text-body-sm text-content-secondary">Take away one part:</p>
      <Picker label="What is missing" list={Object.entries(MISSING).map(([id, label]) => ({ id, label }))} id={missing} onPick={setMissing} />
      <svg viewBox="0 0 320 214" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Replication fork. ${s.leading ? 'The leading strand is one piece.' : 'No new DNA.'} Lagging strand: ${s.fragments.length} fragments started, ${s.done} finished.`}>
        {/* the two old strands, joined to the right of the fork */}
        <path d={`M18 ${top}H${x}L${x + 26} ${mid - 7}H${316}`} fill="none" strokeWidth="5" className="stroke-content-muted" />
        <path d={`M18 ${bot}H${x}L${x + 26} ${mid + 7}H${316}`} fill="none" strokeWidth="5" className="stroke-content-muted" />
        {Array.from({ length: 26 }, (_, i) => 316 - i * 9).filter((v) => v > x + 30).map((v) => <line key={v} x1={v} x2={v} y1={mid - 5} y2={mid + 5} strokeWidth="1.5" className="stroke-border-strong" />)}
        {stalled && [0, 1, 2].map((i) => <ellipse key={i} cx={x + 60 + i * 26} cy={mid} rx="12" ry="17" fill="none" strokeWidth="3" className="stroke-error-400" />)}
        {s.leading && (
          <g>
            <line x1={s.leading[0]} x2={s.leading[1]} y1={top + 13} y2={top + 13} strokeWidth="5" className="stroke-primary-400" />
            <line x1={s.leading[0]} x2={Math.min(s.leading[0] + 9, s.leading[1])} y1={top + 13} y2={top + 13} strokeWidth="5" className="stroke-warning-400" />
            <circle cx={s.leading[1]} cy={top + 9} r="9" className="fill-info-500" />
          </g>
        )}
        {s.fragments.map((f, i) => {
          const joined = f.done && missing !== 'ligase';
          return (
            <g key={f.from}>
              <line x1={f.from - (joined && s.fragments[i + 1] && s.fragments[i + 1].done ? 0 : 2)} x2={f.to + (joined ? 0 : 2)} y1={bot - 13} y2={bot - 13} strokeWidth="5" className="stroke-primary-400" />
              {!joined && <line x1={f.from - 2} x2={Math.max(f.from - 11, f.to)} y1={bot - 13} y2={bot - 13} strokeWidth="5" className="stroke-warning-400" />}
              {!f.done && <circle cx={f.to} cy={bot - 9} r="9" className="fill-info-500" />}
            </g>
          );
        })}
        {missing !== 'helicase' && <path d={`M${x + 12} ${mid - 12}l15 12l-15 12z`} className="fill-accent-400" />}
        {[[18, top - 9, '3′', 'start'], [18, bot + 18, '5′', 'start'], [316, mid - 14, '5′', 'end'], [316, mid + 23, '3′', 'end']].map(([a, b, l, anchor]) => <text key={`${a}${b}`} x={a} y={b} textAnchor={anchor} fontSize="12" className="fill-content-secondary">{l}</text>)}
        <text x="60" y={top - 14} fontSize="12" className="fill-content-secondary">leading strand →</text>
        <text x="60" y={bot + 30} fontSize="12" className="fill-content-secondary">← lagging strand, in fragments</text>
      </svg>
      <Legend items={[['bg-content-muted', 'old strand'], ['bg-primary-400', 'new DNA'], ['bg-warning-400', 'RNA primer'], ['bg-info-500', 'DNA polymerase'], ['bg-accent-400', 'helicase']]} />
      <Slider label="Progress" value={t} text={`${Math.round(t * 100)}%`} play={play} min={0} max={1} step={0.01} onChange={setT} />
      <Readout playing={play.playing} rows={[['Leading strand', s.leading ? 'one piece' : 'not made'], ['Lagging fragments finished', String(s.done)], ['Fragments joined', `${s.joined} of ${s.done}`]]}>
        <p>{why}</p>
      </Readout>
    </SimCard>
  );
}
