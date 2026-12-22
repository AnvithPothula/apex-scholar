import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

// One cell with four chromosomes going through mitosis and cytokinesis
// (AP Bio 4.5.A–B, 4.6.B). `t` runs 0–100 across the division; the phase
// lengths are for viewing, not real durations.

export const PHASES = [
  { id: 'g2', label: 'G₂ (interphase)', from: 0, stop: 0 },
  { id: 'prophase', label: 'Prophase', from: 15, stop: 28 },
  { id: 'metaphase', label: 'Metaphase', from: 40, stop: 48 },
  { id: 'anaphase', label: 'Anaphase', from: 55, stop: 66 },
  { id: 'telophase', label: 'Telophase', from: 75, stop: 84 },
  { id: 'cytokinesis', label: 'Cytokinesis', from: 88, stop: 100 },
];
// With no spindle the M checkpoint holds the cell before metaphase.
const STUCK_AT = 39;

export const lastT = (change) => (change === 'no-spindle' ? STUCK_AT : 100);

/** What is true of the cell at time t. Exported for tests. */
export function mitosisState(time, { plant = false, change = 'none' } = {}) {
  const t = Math.min(time, lastT(change));
  const stuck = change === 'no-spindle' && t >= STUCK_AT;
  const phase = [...PHASES].reverse().find((p) => t >= p.from).id;
  const split = t >= 55; // sister chromatids have separated
  const cells = t >= 100 && change !== 'no-cytokinesis' ? 2 : 1;
  const nuclei = t < 34 ? 1 : t < 78 ? 0 : 2;
  const chromosomes = split ? 8 / cells : 4;
  const dna = 8 / cells; // DNA molecules (chromatids or unreplicated chromosomes) per cell
  const notes = {
    g2: ['The DNA was already copied in S phase, so each chromosome is two identical sister chromatids joined at a centromere.', 'It is still loose chromatin inside the nucleus.'],
    prophase: ['The chromatin condenses, so chromosomes become visible.', change === 'no-spindle'
      ? 'No spindle forms, because its fibers can\'t assemble.'
      : `The spindle starts to form${plant ? '. Plant cells do this without centrioles.' : ' as the centrosomes move to opposite poles.'}`, 'The nuclear envelope breaks down.'],
    metaphase: ['Spindle fibers line the chromosomes up along the cell\'s equator.', 'Each sister chromatid is attached to the opposite pole.'],
    anaphase: ['The sister chromatids separate and spindle fibers pull them to opposite poles.', 'Each chromatid now counts as its own chromosome, so the cell briefly has 8.'],
    telophase: ['The spindle breaks down and a new nuclear envelope forms around each set.', 'The chromosomes loosen back into chromatin.'],
    cytokinesis: change === 'no-cytokinesis'
      ? ['The nucleus divided but the cytoplasm did not.', 'The result is one cell with two nuclei and twice the usual number of chromosomes.']
      : [plant
        ? 'A cell plate grows from the middle outward and becomes a new cell wall between the two cells.'
        : 'A cleavage furrow pinches the cell in two.', cells === 2
        ? 'Two genetically identical daughter cells, each with the same 4 chromosomes the parent had.'
        : 'The cytoplasm is dividing.'],
  }[phase];
  return {
    t, phase, stuck, cells, nuclei, chromosomes, dna, joined: split ? 0 : 8,
    notes: stuck
      ? ['Without spindle fibers, nothing can line the chromosomes up or pull the chromatids apart.', 'The M checkpoint stops the cell here. A cell held too long may die by apoptosis, which is how some cancer drugs work.']
      : notes,
  };
}

const CX = 160;
const CY = 100;
const ramp = (t, a, b) => { const x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;

// Two pairs: one long, one short. Color says which parent the copy came from.
const CHROMOSOMES = [
  { x: -17, y: -13, rot: -35, plate: -37, L: 14, cls: 'text-primary-400' },
  { x: 16, y: -17, rot: 50, plate: -11, L: 8, cls: 'text-warning-400' },
  { x: 14, y: 14, rot: 25, plate: 14, L: 14, cls: 'text-warning-400' },
  { x: -15, y: 19, rot: -60, plate: 40, L: 8, cls: 'text-primary-400' },
];

/** Outline of an animal cell: an ellipse (p = 0) pinching into two (p = 1). */
function furrowPath(w, h, p) {
  const top = [];
  for (let i = 0; i <= 80; i += 1) {
    const x = -w + (2 * w * i) / 80;
    const whole = Math.sqrt(Math.max(0, 1 - (x / w) ** 2));
    const lobes = Math.sqrt(Math.max(0, 1 - ((Math.abs(x) - w / 2) / (w / 2)) ** 2));
    top.push([x, h * mix(whole, lobes * 0.9, p)]);
  }
  const pts = [...top.map(([x, y]) => [CX + x, CY - y]), ...top.reverse().map(([x, y]) => [CX + x, CY + y])];
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
}

const Chromatin = ({ x, r, opacity }) => (
  <g opacity={opacity} fill="none" strokeWidth="1.3" strokeLinecap="round">
    {[['text-primary-400', -0.45], ['text-warning-400', -0.1], ['text-primary-400', 0.25], ['text-warning-400', 0.55]].map(([cls, dy]) => (
      <path key={dy} className={cls} stroke="currentColor"
        d={`M${x - r * 0.7} ${CY + r * dy}q${r * 0.2} ${-r * 0.4} ${r * 0.35} 0t${r * 0.35} 0t${r * 0.35} 0t${r * 0.3} 0`} />
    ))}
  </g>
);

function Cell({ t, plant, change, label }) {
  const spindle = change !== 'no-spindle';
  const condensed = ramp(t, 15, 27) * (1 - ramp(t, 84, 96));
  const align = spindle ? ramp(t, 29, 41) : 0;
  const apart = ramp(t, 55, 73);
  const envelope = 1 - ramp(t, 26, 38);
  const newEnvelope = ramp(t, 75, 84);
  const poles = ramp(t, 15, 29);
  const fibers = spindle ? ramp(t, 18, 30) * (1 - ramp(t, 75, 84)) : 0;
  const attached = fibers * ramp(t, 32, 41);
  const divide = change === 'no-cytokinesis' ? 0 : ramp(t, 86, 99);
  const w = mix(100, 122, apart);
  // Centrosomes stay outside the new nuclei, so they move out as those form.
  const poleX = (k) => CX + k * (mix(9, 86, poles) + 20 * ramp(t, 70, 77));
  const poleY = mix(52, CY, poles);
  const where = (c, k) => ({
    x: CX + mix(c.x, 0, align) + k * 60 * apart,
    y: CY + mix(c.y, c.plate, align) * mix(1, 0.8, apart) * mix(1, 0.62, ramp(t, 70, 77)),
  });

  return (
    <svg viewBox="0 0 320 200" className="w-full max-w-lg mx-auto block" role="img" aria-label={label}>
      <g className="text-base-750" fill="currentColor">
        {plant && <rect x={CX - 128} y={CY - 72} width="256" height="144" rx="10" className="text-success-500" stroke="currentColor" strokeWidth="5" fill="none" />}
        {plant && <rect x={CX - 125} y={CY - 69} width="250" height="138" rx="8" />}
        {!plant && divide < 1 && <path d={furrowPath(w, 76, divide)} className="stroke-content-muted" strokeWidth="2" />}
        {!plant && divide >= 1 && [-1, 1].map((k) => <ellipse key={k} cx={CX + k * 64} cy={CY} rx="61" ry="68" className="stroke-content-muted" strokeWidth="2" />)}
      </g>
      {plant && divide > 0 && <line x1={CX} x2={CX} y1={CY - 70 * divide} y2={CY + 70 * divide} stroke="currentColor" strokeWidth={mix(2, 5, divide)} strokeDasharray={divide < 1 ? '5 3' : undefined} className="text-success-500" />}

      {envelope > 0 && <circle cx={CX} cy={CY} r="42" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={envelope < 1 ? '7 6' : undefined} opacity={envelope} className="text-accent-400" />}
      {newEnvelope > 0 && [-1, 1].map((k) => <circle key={k} cx={CX + k * 62} cy={CY} r="36" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={newEnvelope < 1 ? '7 6' : undefined} opacity={newEnvelope} className="text-accent-400" />)}

      <g stroke="currentColor" fill="none" strokeWidth="1" className="text-content-muted">
        {fibers > 0 && [-58, -26, 26, 58].map((b) => (
          <path key={b} opacity={fibers * 0.5} d={`M${poleX(-1)} ${poleY}Q${CX} ${poleY + b * 1.5 * poles} ${poleX(1)} ${poleY}`} />
        ))}
        {attached > 0 && CHROMOSOMES.flatMap((c) => [-1, 1].map((k) => {
          const p = where(c, k);
          return <line key={`${c.plate}${k}`} opacity={attached} strokeWidth="1.4" x1={poleX(k)} y1={poleY} x2={p.x} y2={p.y} />;
        }))}
      </g>
      {!plant && [-1, 1].map((k) => (
        <circle key={k} cx={spindle ? poleX(k) : CX + k * 9} cy={spindle ? poleY : 52} r="4" fill="currentColor" className="text-error-400" />
      ))}

      {t < 27 && <Chromatin x={CX} r={34} opacity={1 - ramp(t, 15, 27)} />}
      {t > 84 && [-1, 1].map((k) => <Chromatin key={k} x={CX + k * 62} r={29} opacity={ramp(t, 84, 96)} />)}
      {condensed > 0 && CHROMOSOMES.map((c) => (
        <g key={c.plate} className={c.cls} opacity={condensed} stroke="currentColor" fill="none" strokeLinecap="round" strokeWidth={mix(2, 5, condensed)}>
          {[-1, 1].map((k) => {
            const p = where(c, k);
            // Side by side as an X; once pulled, the centromere leads and the arms trail.
            const end = k * mix(6, -7, apart);
            const mid = k * mix(-1, 7, apart);
            return (
              <g key={k} transform={`translate(${p.x} ${p.y}) rotate(${mix(c.rot, 0, align)})`}>
                <path d={`M${end} ${-c.L}Q${mid} 0 ${end} ${c.L}`} />
              </g>
            );
          })}
        </g>
      ))}

      <g fontSize="14" textAnchor="middle" fill="currentColor" className="text-content-secondary">
        {spindle && t >= 41 && t < 55 && (
          <>
            <line x1={CX} x2={CX} y1="18" y2="182" stroke="currentColor" strokeDasharray="3 4" opacity="0.6" />
            <text x={CX} y="13">equator</text>
          </>
        )}
        {divide > 0 && <text x={CX} y="13">{plant ? 'cell plate' : divide < 1 ? 'cleavage furrow' : 'two daughter cells'}</text>}
      </g>
    </svg>
  );
}

const pill = (on) => `px-3 py-1.5 rounded-md text-body-sm border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${on ? 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold' : 'border-border-strong bg-base-800 text-content-secondary hover:text-content-primary'}`;

const CHANGES = [['none', 'Normal'], ['no-spindle', 'Block the spindle'], ['no-cytokinesis', 'Skip cytokinesis']];

export default function MitosisLab() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [plant, setPlant] = useState(false);
  const [change, setChange] = useState('none');
  const end = lastT(change);
  const s = mitosisState(time, { plant, change });
  const phase = PHASES.find((p) => p.id === s.phase);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setTime((v) => Math.min(end, v + 0.35)), 50);
    return () => clearInterval(id);
  }, [playing, end]);
  useEffect(() => { if (time >= end) setPlaying(false); }, [time, end]);

  const go = (v) => { setPlaying(false); setTime(v); };
  const heading = s.stuck ? 'Stopped before metaphase'
    : s.phase === 'cytokinesis' && change === 'no-cytokinesis' ? 'Cytokinesis skipped' : phase.label;
  const counts = [
    [s.cells === 2 ? 'Chromosomes in each cell' : 'Chromosomes in the cell', s.chromosomes],
    ['Joined sister chromatids', s.joined],
    [s.cells === 2 ? 'DNA molecules in each cell' : 'DNA molecules in the cell', s.dna],
    ['Nuclei', s.nuclei],
    ['Cells', s.cells],
  ];

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · phases of mitosis</p>
      <div className="flex flex-wrap gap-2 mb-2" role="group" aria-label="Cell type">
        {[[false, 'Animal cell'], [true, 'Plant cell']].map(([v, l]) => (
          <button key={l} type="button" aria-pressed={plant === v} onClick={() => setPlant(v)} className={pill(plant === v)}>{l}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="What happens to the cell">
        {CHANGES.map(([v, l]) => (
          <button key={v} type="button" aria-pressed={change === v} onClick={() => { setChange(v); setTime((x) => Math.min(x, lastT(v))); }} className={pill(change === v)}>{l}</button>
        ))}
      </div>

      <Cell t={s.t} plant={plant} change={change} label={`${plant ? 'Plant' : 'Animal'} cell, ${heading}: ${s.notes[0]}`} />

      <div className="flex items-center gap-3 mt-2">
        <button type="button" onClick={() => { if (!playing && time >= end) setTime(0); setPlaying(!playing); }}
          className={`${pill(false)} inline-flex items-center gap-1.5 flex-shrink-0`}>
          {playing ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}{playing ? 'Pause' : 'Play'}
        </button>
        <input type="range" min="0" max="100" step="1" value={Math.round(s.t)} onChange={(e) => go(Math.min(end, Number(e.target.value)))}
          aria-label="Progress through cell division" aria-valuetext={heading} className="w-full accent-primary-500" />
      </div>
      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Jump to a phase">
        {PHASES.map((p) => (
          <button key={p.id} type="button" aria-pressed={s.phase === p.id} disabled={p.from > end} onClick={() => go(p.stop)} className={pill(s.phase === p.id)}>{p.label}</button>
        ))}
      </div>

      <div className="rounded bg-base-800 p-3 mt-3">
        <div aria-live={playing ? 'off' : 'polite'}>
          <p className="font-semibold text-content-primary">{heading}</p>
          <ul className="list-disc pl-5 text-body-sm text-content-secondary space-y-0.5 mt-1">{s.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        <dl className="mt-3 pt-3 border-t border-border grid gap-x-6 gap-y-1 sm:grid-cols-2 text-body-sm">
          {counts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3"><dt className="text-content-secondary">{k}</dt><dd className="font-semibold text-content-primary">{v}</dd></div>
          ))}
        </dl>
      </div>
      <p className="text-caption text-content-muted mt-2">The two chromosome colors show which parent each one came from.{plant ? '' : ' The red dots are centrosomes.'} Phases aren&apos;t drawn to their real lengths.</p>
    </div>
  );
}
