import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

/**
 * The lac operon (inducible) and the trp operon (repressible), with broken parts (AP Bio 6.5–6.6).
 * From the operon MicroSim in Dan McCreary's "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 */
export const KINDS = { lac: 'lac operon', trp: 'trp operon' };
export const PARTS = { none: 'Nothing broken', repressor: 'Repressor can’t bind DNA', operator: 'Operator deleted' };

/** `signal` is lactose for lac and tryptophan for trp. Returns whether the repressor is on the DNA, and the output. */
export function operon(kind, { signal, glucose = true, broken = 'none' }) {
  const wantsToBind = kind === 'lac' ? !signal : signal;
  const bound = wantsToBind && broken === 'none';
  const activator = kind === 'lac' && !glucose;
  const level = bound ? 'off' : kind === 'lac' && !activator ? 'low' : 'high';
  return { bound, activator, level };
}

export default function OperonLab({ preset }) {
  const [kind, setKind] = useState(KINDS[preset] ? preset : 'lac');
  const [signal, setSignal] = useState(false);
  const [glucose, setGlucose] = useState(true);
  const [broken, setBroken] = useState('none');
  const lac = kind === 'lac';
  const s = operon(kind, { signal, glucose, broken });
  const molecule = lac ? 'lactose' : 'tryptophan';
  const free = !s.bound;
  const why = [];
  if (broken !== 'none') why.push(`${broken === 'operator' ? 'The repressor has nowhere to bind.' : 'This repressor can’t hold on to the operator.'} The genes can’t be turned off, whether or not there is ${molecule}.`);
  else if (lac) why.push(signal ? 'Lactose is present. A form of it binds to the repressor, and the repressor lets go of the operator.' : 'There is no lactose, so the repressor stays on the operator and blocks RNA polymerase. The cell doesn’t waste energy on enzymes it can’t use.');
  else why.push(signal ? 'There is plenty of tryptophan. It binds to the repressor and lets it attach to the operator. The cell stops making more.' : 'There is no tryptophan, so the repressor can’t bind. The cell makes the enzymes that build tryptophan.');
  if (lac && free) why.push(glucose ? 'Glucose is present too, so the activator isn’t on the DNA, and transcription is slow.' : 'There is no glucose, so an activator binds near the promoter and helps RNA polymerase. Transcription is fast.');
  const rna = { off: 0, low: 1, high: 4 }[s.level];
  const toggle = (label, on, set) => <button type="button" aria-pressed={on} onClick={() => set((v) => !v)} className={btn(on)}>{label}: {on ? 'present' : 'absent'}</button>;
  const box = (x, w, cls, text) => (
    <g>
      <rect x={x} y="86" width={w} height="26" rx="3" strokeWidth="1.5" className={cls} />
      <text x={x + w / 2} y="104" textAnchor="middle" fontSize="12" className="fill-content-primary">{text}</text>
    </g>
  );
  return (
    <SimCard title="Switch an operon on and off">
      <Picker label="Operon" list={Object.entries(KINDS).map(([id, label]) => ({ id, label }))} id={kind} onPick={(id) => { setKind(id); setSignal(false); }} />
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="In the cell">
        {toggle(lac ? 'Lactose' : 'Tryptophan', signal, setSignal)}
        {lac && toggle('Glucose', glucose, setGlucose)}
      </div>
      <p className="mb-1 text-body-sm text-content-secondary">Break a part:</p>
      <Picker label="Broken part" list={Object.entries(PARTS).map(([id, label]) => ({ id, label }))} id={broken} onPick={setBroken} />
      <svg viewBox="0 0 320 172" className="mx-auto block w-full max-w-lg" role="img" aria-label={`${KINDS[kind]}. The repressor is ${s.bound ? 'on the operator' : 'not on the DNA'}. Transcription is ${s.level}.`}>
        <line x1="4" x2="316" y1="99" y2="99" strokeWidth="3" className="stroke-content-muted" />
        {box(38, 66, 'fill-base-800 stroke-info-400', 'promoter')}
        {broken !== 'operator' ? box(108, 62, 'fill-base-800 stroke-error-400', 'operator') : <text x="139" y="124" textAnchor="middle" fontSize="12" className="fill-error-400">deleted</text>}
        {box(180, 128, 'fill-base-800 stroke-primary-400', lac ? 'genes to use lactose' : 'genes to make trp')}
        {s.activator && <g><circle cx="20" cy="80" r="14" className="fill-success-500" /><text x="6" y="58" fontSize="12" className="fill-content-secondary">activator</text></g>}
        {/* RNA polymerase waits at the promoter, or moves into the genes */}
        <g transform={`translate(${free ? 206 : 70} 72)`} className="transition-transform duration-500 motion-reduce:transition-none">
          <ellipse rx="25" ry="14" className="fill-info-500" />
          <text y="4" textAnchor="middle" fontSize="12" className="fill-base-950 font-semibold">RNAP</text>
        </g>
        <g transform={`translate(139 ${s.bound ? 70 : 22})`} className="transition-transform duration-500 motion-reduce:transition-none">
          <path d="M-22 -14H22V14H8L0 6L-8 14H-22Z" className="fill-error-500" />
          <text x="28" y="-2" fontSize="12" className="fill-content-secondary">{s.bound ? '' : 'repressor'}</text>
          {signal && <circle cx="-22" cy="-12" r="7" className="fill-warning-400" />}
        </g>
        {signal && <text x="108" y={s.bound ? 46 : 12} textAnchor="end" fontSize="12" className="fill-warning-400">{molecule}</text>}
        {Array.from({ length: rna }, (_, i) => <path key={i} d={`M190 ${126 + i * 11}q8 -7 16 0t16 0t16 0t16 0t16 0t16 0`} fill="none" strokeWidth="2.5" className="stroke-warning-400" />)}
        <text x="176" y="142" textAnchor="end" fontSize="12" className="fill-content-secondary">{rna ? 'mRNA' : 'no mRNA'}</text>
      </svg>
      <Readout rows={[['Repressor', s.bound ? 'on the operator' : 'off the DNA'], ['Transcription', { off: 'off', low: 'low', high: 'high' }[s.level]]]}>
        {why.map((w) => <p key={w} className="mt-1 first:mt-0">{w}</p>)}
      </Readout>
    </SimCard>
  );
}
