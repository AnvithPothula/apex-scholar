import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num, useFrame, useSmooth } from './plot';

// Epinephrine tells a liver cell to break down glycogen (AP Bio 4.2–4.3).
// Idea from the cAMP cascade MicroSim in Dan McCreary's "Biology: An
// Interactive Course" (CC BY-NC-SA 4.0). The counts are a teaching model; only
// their pattern (each enzyme step multiplies) is real.

export const CHANGES = [
  { id: 'none', label: 'Normal cell' },
  { id: 'no-bind', label: 'Receptor can’t bind' },
  { id: 'stuck-on', label: 'Receptor stuck on' },
  { id: 'block-kinase', label: 'Kinase blocked' },
  { id: 'keep-camp', label: 'cAMP not broken down' },
];
const GAIN = { gprotein: 10, camp: 1000, kinase: 500, glucose: 100000 };

/**
 * How many of each molecule are active. `ligand` is epinephrine molecules at
 * the receptors now; `before` is how many there were earlier, which only
 * matters if cAMP can't be broken down. Exported for tests.
 */
export function signal({ ligand = 0, change = 'none', before = 0 }) {
  const receptor = change === 'no-bind' ? 0 : change === 'stuck-on' ? 10 : ligand;
  const lasting = change === 'keep-camp' ? Math.max(receptor, before) : receptor;
  const kinase = change === 'block-kinase' ? 0 : lasting * GAIN.kinase;
  return { ligand, receptor, gprotein: receptor * GAIN.gprotein, camp: lasting * GAIN.camp, kinase, glucose: kinase ? lasting * GAIN.glucose : 0 };
}

const noteFor = (s, change) => {
  if (change === 'no-bind') return s.ligand ? 'A mutation changed the ligand-binding domain, so epinephrine no longer fits. The signal is lost at the first step, and nothing after it happens.' : 'There is no signal, and this receptor could not detect one anyway.';
  if (change === 'stuck-on') return `The receptor keeps its active shape with or without epinephrine${s.ligand ? '' : ' (there is none now)'}. The cell responds to a signal that isn’t there.`;
  if (change === 'block-kinase') return s.ligand ? 'Everything before the block still works: cAMP rises. Nothing after the block happens, so no glycogen is broken down.' : 'No signal, so nothing is active. Add epinephrine to see where the pathway stops.';
  if (change === 'keep-camp' && s.camp > s.receptor * GAIN.camp) return 'The epinephrine is lower or gone, but the cAMP it made is still there. The response keeps going because the signal was never turned off.';
  if (change === 'keep-camp') return s.ligand ? 'It looks normal for now. Lower the epinephrine and see whether the response stops.' : 'No signal yet. Add epinephrine, then take it away.';
  return s.ligand ? `${s.ligand} epinephrine molecule${s.ligand > 1 ? 's' : ''} led to ${num(s.glucose)} glucose. Each enzyme in the chain acts many times, so the signal is amplified.` : 'No ligand, so the receptor is inactive and the pathway is off.';
};

const Label = ({ x, y, children, anchor = 'middle', on = true }) => <text x={x} y={y} fontSize="11.5" textAnchor={anchor} className={on ? 'fill-content-primary' : 'fill-content-muted'}>{children}</text>;
const rnd = (n) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };

export default function SignalLab({ preset = 'none' }) {
  const [change, setChange] = useState(CHANGES.some((c) => c.id === preset) ? preset : 'none');
  const [ligand, setLigand] = useState(3);
  const [before, setBefore] = useState(3);
  const [t, setT] = useState(0.35);
  const ref = useFrame((dt) => setT((v) => v + dt));
  const s = signal({ ligand, change, before });
  const move = (v) => { setBefore(Math.max(before, v)); setLigand(v); };
  const pick = (id) => { setChange(id); setBefore(ligand); };
  const on = { r: s.receptor > 0, c: s.camp > 0, k: s.kinase > 0 };
  const { shift, camp } = useSmooth({ shift: on.r ? 1 : 0, camp: Math.min(24, s.camp / 400) }, 6);
  const hue = (active, cls) => (active ? cls : 'fill-border-strong');

  return (
    <SimCard title="a signaling pathway">
      <Picker label="What is different about the cell" list={CHANGES} id={change} onPick={pick} />
      <svg ref={ref} viewBox="0 0 320 262" className="w-full max-w-lg mx-auto block rounded-lg" role="img"
        aria-label={`Liver cell with ${ligand} epinephrine: receptor ${on.r ? 'active' : 'inactive'}, cAMP ${on.c ? 'high' : 'low'}, kinase ${on.k ? 'active' : 'inactive'}, glycogen ${on.k ? 'breaking down' : 'intact'}`}>
        <rect width="320" height="262" className="fill-base-800" />
        <rect y="58" width="320" height="18" className="fill-accent-900" />
        <line x1="0" x2="320" y1="58" y2="58" strokeWidth="3" strokeDasharray="4 3" className="stroke-accent-500" />
        <line x1="0" x2="320" y1="76" y2="76" strokeWidth="3" strokeDasharray="4 3" className="stroke-accent-500" />
        <Label x="312" y="14" anchor="end" on={false}>outside the cell</Label>
        <Label x="312" y="94" anchor="end" on={false}>cytoplasm</Label>

        {/* 1 Reception */}
        {Array.from({ length: ligand }, (_, i) => {
          const docked = i === 0 && change !== 'no-bind';
          const x = docked ? 52 : 84 + rnd(i * 12.9) * 130 + 3 * Math.sin(1.7 * t + i * 2);
          const y = docked ? 45 : 17 + rnd(i * 78.2) * 14 + 3 * Math.cos(2.1 * t + i);
          return <path key={i} d={`M${x} ${y - 6}l6 6-6 6-6-6z`} className="fill-warning-400" />;
        })}
        <path d={change === 'no-bind' ? 'M40 46h24v40h-24z' : 'M38 40l6 0 8 9 8-9 6 0v46h-28z'} className={hue(on.r, 'fill-primary-500')} />
        <Label x="8" y="22" anchor="start">1 Receptor</Label>

        {/* 2 Transduction */}
        <circle cx={62 + shift * 54} cy="91" r="9" className={hue(on.r, 'fill-info-500')} />
        <Label x={78} y="118" on={on.r}>2 G protein</Label>
        <rect x="124" y="54" width="34" height="28" rx="8" className={hue(on.r, 'fill-success-500')} />
        <Label x="141" y="50" on={on.r}>enzyme</Label>
        {Array.from({ length: Math.round(camp) }, (_, i) => {
          const f = (t * 0.28 + rnd(i * 3.7)) % 1;
          return <circle key={i} cx={142 + (rnd(i * 9.1) - 0.5) * 90 * (0.3 + f)} cy={90 + f * 52} r="3" opacity={Math.min(1, 6 * Math.min(f, 1 - f))} className="fill-error-400" />;
        })}
        <Label x="208" y="118" anchor="start" on={on.c}>3 cAMP</Label>
        <rect x="116" y="150" width="54" height="24" rx="12" className={hue(on.k, 'fill-accent-500')} />
        {change === 'block-kinase' && <path d="M133 152l20 20m0-20l-20 20" strokeWidth="3.5" strokeLinecap="round" className="stroke-error-400" />}
        <Label x="178" y="166" anchor="start" on={on.k}>4 {change === 'block-kinase' ? 'Kinases blocked' : 'Kinases activated'}</Label>

        {/* 3 Response */}
        <path d="M143 178v14m-5-5l5 6 5-6" fill="none" strokeWidth="2" className={on.k ? 'stroke-content-primary' : 'stroke-border-strong'} />
        {Array.from({ length: 11 }, (_, i) => {
          const f = (t * 0.35 + i / 4) % 1;
          const free = on.k && i > 6;
          return <circle key={i} cx={46 + i * 17 + (free ? f * 46 : 0)} cy={216 - (free ? Math.sin(f * Math.PI) * 10 : 0)} r="7" opacity={free ? 1 - f * 0.7 : 1} strokeWidth="1.5" className="fill-warning-500 stroke-base-800" />;
        })}
        <Label x="160" y="246">{on.k ? '5 Response: glycogen → glucose' : '5 No response: glycogen stays intact'}</Label>
      </svg>
      <Slider label="Epinephrine at the receptors" value={ligand} text={String(ligand)} min={0} max={10} step={1} onChange={move} />
      <div className="mt-2"><button type="button" className={btn(false)} onClick={() => move(ligand ? 0 : 3)}>{ligand ? 'Take the epinephrine away' : 'Add epinephrine'}</button></div>
      <Readout rows={[
        ['Active receptors', num(s.receptor)],
        ['Active G proteins', num(s.gprotein)],
        ['cAMP (second messenger)', num(s.camp)],
        ['Active kinases', num(s.kinase)],
        ['Glucose released', num(s.glucose)],
      ]}><p>{noteFor(s, change)}</p></Readout>
      <p className="text-caption text-content-muted mt-2">The counts are a model. Real numbers differ, but the pattern of multiplying at each step is the same.</p>
    </SimCard>
  );
}
