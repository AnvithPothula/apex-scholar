import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, usePlay } from './plot';

/**
 * Meiosis in a cell with 2n = 4 (AP Bio 5.1–5.2): the seven stages on a
 * slider, crossing over, independent assortment, and nondisjunction in either
 * division. From the meiosis, crossing-over and nondisjunction MicroSims in
 * Dan McCreary's "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 */
export const STAGES = ['Prophase I', 'Metaphase I', 'Anaphase I', 'Telophase I', 'Metaphase II', 'Anaphase II', 'Four gametes'];

/** The eight chromatids: `side` is the cell after meiosis I, `half` the gamete within it. */
export function chromatids({ cross = true, flip = false, error = 'none' } = {}) {
  return ['L', 'S'].flatMap((pair) => ['M', 'P'].flatMap((from) => [0, 1].map((sister) => {
    const long = pair === 'L';
    const left = long || !flip ? from === 'M' : from === 'P';
    const inner = from === 'M' ? sister === 1 : sister === 0;
    return {
      pair, from, sister,
      tip: long && cross && inner ? (from === 'M' ? 'P' : 'M') : from,
      side: long && error === 'one' ? 0 : left ? 0 : 1,
      half: long && error === 'two' && from === 'M' ? 0 : sister,
    };
  })));
}

/** Chromosomes in each cell at a stage; sister chromatids that are still joined count as one. */
export function counts(stage, opts) {
  const all = chromatids(opts);
  const per = (cells, joined) => cells.map((test) => all.filter(test).length / (joined ? 2 : 1));
  if (stage < 3) return per([() => true], true);
  if (stage < 6) return per([0, 1].map((s) => (c) => c.side === s), stage < 5);
  return per([0, 1, 2, 3].map((g) => (c) => c.side * 2 + c.half === g), false);
}

export const kinds = (opts) => new Set([0, 1, 2, 3].map((g) => chromatids(opts).filter((c) => c.side * 2 + c.half === g).map((c) => c.pair + c.from + c.tip).sort().join())).size;

const CX = [80, 240];
const rowY = (c, n) => (c.pair === 'S' ? (n === 3 ? 170 : 150) : n === 3 ? (c.from === 'M' ? 62 : 118) : 88);

function place(c, stage, all) {
  const near = (c.sister ? 1 : -1) * 3.6;
  const lane = c.pair === 'L' || c.from === 'M' ? c.from === 'M' : false;
  const inCell = all.filter((d) => d.side === c.side).length / 2;
  const y = rowY(c, inCell);
  const swapped = c.pair === 'S' && c.side !== (c.from === 'M' ? 0 : 1);
  const away = (lane ? -1 : 1) * (swapped ? -1 : 1);
  if (stage === 0) return [(c.pair === 'L' ? 132 : 196) + away * 8.5 + near, c.pair === 'L' ? 98 : 138];
  if (stage === 1) return [160 + away * 8.5 + near, c.pair === 'L' ? 82 : 154];
  if (stage === 2) return [160 + (c.side ? 1 : -1) * 60 + near, c.pair === 'L' ? (inCell === 3 ? y : 88) : 150];
  if (stage < 5) return [CX[c.side] + near, y];
  const pull = (c.half ? 1 : -1) * (stage === 5 ? 28 : 40);
  const twin = all.some((d) => d !== c && d.pair === c.pair && d.from === c.from && d.side === c.side && d.half === c.half);
  return [CX[c.side] + pull + (twin ? near * 1.4 : 0), y];
}
const mix = (a, b, k) => a + (b - a) * k;
const show = (t, from, to) => Math.max(0, Math.min(1, (t - from) / 0.3 + 1, (to - t) / 0.3 + 1));

const NOTES = [
  (o) => [o.cross ? 'Homologous chromosomes pair up. The two inner chromatids of the long pair have swapped ends: that is crossing over.' : 'Homologous chromosomes pair up. Crossing over is switched off here. In a real cell it nearly always happens.'],
  () => ['Pairs line up at the equator, not single chromosomes. Which way each pair faces is random.'],
  (o) => (o.error === 'one' ? ['The long pair failed to separate. Both homologs go to the same side.'] : ['Homologous chromosomes separate. Sister chromatids stay joined.']),
  (o) => (o.error === 'one' ? ['Two cells form, one with an extra chromosome and one with a missing chromosome.'] : ['Two haploid cells form. Each has one chromosome from each pair.']),
  () => ['Single chromosomes line up in each cell. The DNA was not copied again.'],
  (o) => (o.error === 'two' ? ['In the left cell, the long chromosome’s sister chromatids failed to separate.'] : ['Sister chromatids separate, as they do in mitosis.']),
  (o) => ({
    none: [`Four haploid gametes. ${kinds(o)} different kinds formed from this one cell.`],
    one: ['All four gametes are abnormal: two have an extra chromosome and two are missing one.'],
    two: ['Two gametes are normal. One has an extra chromosome and one is missing a chromosome.'],
  }[o.error]),
];

const ERRORS = [{ id: 'none', label: 'Normal' }, { id: 'one', label: 'Error in meiosis I' }, { id: 'two', label: 'Error in meiosis II' }];
const COLOR = { M: 'stroke-primary-400', P: 'stroke-warning-400' };

export default function MeiosisLab({ preset = 'none' }) {
  const [t, setT] = useState(0);
  const [error, setError] = useState(ERRORS.some((e) => e.id === preset) ? preset : 'none');
  const [cross, setCross] = useState(true);
  const [flip, setFlip] = useState(false);
  const play = usePlay(t, setT, { min: 0, max: 6, seconds: 14 });
  const opts = { cross, flip, error };
  const all = chromatids(opts);
  const stage = Math.round(t);
  const lo = Math.min(5, Math.floor(t));
  // Hold each stage for a moment, then move on.
  const x = Math.max(0, Math.min(1, (t - lo - 0.2) / 0.6));
  const k = x * x * (3 - 2 * x);
  const at = (c) => { const [a, b] = [place(c, lo, all), place(c, lo + 1, all)]; return [mix(a[0], b[0], k), mix(a[1], b[1], k)]; };
  const T = lo + k;
  const n = counts(stage, opts);
  const cells = [[show(T, 0, 2.4), [160], 126], [show(T, 2.8, 5.4), CX, 74], [show(T, 5.8, 9), [40, 120, 200, 280], 37]];
  return (
    <SimCard title="meiosis, step by step">
      <Picker label="Does an error happen?" list={ERRORS} id={error} onPick={setError} />
      <svg viewBox="0 0 320 226" className="w-full max-w-lg mx-auto block" role="img" aria-label={`${STAGES[stage]}: ${n.length} cell${n.length > 1 ? 's' : ''} with ${n.join(', ')} chromosomes`}>
        {cells.map(([o, xs, r]) => o > 0 && xs.map((cx) => <ellipse key={`${r}-${cx}`} cx={cx} cy="113" rx={r} ry="102" opacity={o} strokeWidth="2" className="fill-base-750 stroke-content-muted" />))}
        {[[show(T, 1, 1.9), [160], 118], [show(T, 4, 4.9), CX, 66]].map(([o, xs, r], div) => o > 0 && (
          <g key={div} opacity={o}>
            {xs.map((cx) => <line key={cx} x1={cx} x2={cx} y1="20" y2="206" strokeDasharray="3 5" className="stroke-content-muted" />)}
            {all.map((c, i) => {
              const [px, py] = at(c);
              const cx = div ? CX[c.side] : 160;
              return <line key={i} x1={px} y1={py} x2={cx + ((div ? c.half : c.side) ? r : -r)} y2="113" className="stroke-content-muted" opacity="0.7" />;
            })}
          </g>
        ))}
        {all.map((c, i) => {
          const [px, py] = at(c);
          const h = c.pair === 'L' ? 21 : 12;
          const cut = c.tip === c.from ? h : 6;
          return (
            <g key={i} transform={`translate(${px.toFixed(2)} ${py.toFixed(2)})`} strokeWidth="5.5" strokeLinecap="round">
              {cut < h && <line y1={cut} y2={h} className={COLOR[c.tip]} />}
              <line y1={-h} y2={cut} className={COLOR[c.from]} strokeLinecap={cut < h ? 'butt' : 'round'} />
              {cut < h && <line y1={-h} y2={-h + 0.1} className={COLOR[c.from]} />}
            </g>
          );
        })}
      </svg>
      <Slider label="Stage" value={t} text={STAGES[stage]} play={play} min="0" max="6" step="0.05" onChange={setT} />
      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="What shuffles the DNA">
        <button type="button" aria-pressed={cross} onClick={() => setCross(!cross)} className={btn(cross)}>Crossing over</button>
        <button type="button" aria-pressed={flip} onClick={() => setFlip(!flip)} className={btn(flip)}>Turn the short pair around</button>
      </div>
      <Readout playing={play.playing} rows={[['Cells', n.length], [n.length > 1 ? 'Chromosomes in each' : 'Chromosomes', n.join(', ')], ['Sister chromatids', stage < 5 ? 'joined' : 'separate']]}>
        {NOTES[stage](opts).map((s) => <p key={s}>{s}</p>)}
      </Readout>
      <p className="text-caption text-content-muted mt-2">The two colors show which parent each chromosome came from.</p>
    </SimCard>
  );
}
