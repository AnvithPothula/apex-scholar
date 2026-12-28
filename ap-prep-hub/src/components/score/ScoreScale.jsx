/**
 * The parts shared by the score calculator page and the small one in a tutor
 * chat: the 1–5 scale with its cut points, and the controls for entering points.
 */
import React from 'react';
import { bandEdges, waysToNext } from '../../utils/apScore';

const points = (n) => `${n} point${n === 1 ? '' : 's'}`;

/** The estimated score, where it sits between the cut points, and the next step. */
export function ScoreScale({ model, result, raws, entered, compact = false }) {
  const edges = bandEdges(model);
  const { composite, compositeMax, score, next } = result;
  const at = (v) => `${(v / compositeMax) * 100}%`;

  let headline = 'Add your points to see your score';
  let detail = `A 5 starts at about ${model.cutoffs[5]} of ${compositeMax} points.`;
  if (entered && next) {
    const ways = waysToNext(model, raws);
    headline = <>{points(next.pointsNeeded)} away from a {next.nextScore} <span className="font-normal text-content-secondary">with {composite} of {compositeMax} now</span></>;
    detail = ways.length ? `That is ${ways.join(', or ')}.` : 'You need points from more than one part.';
  } else if (entered) {
    headline = <>Estimated score: 5 <span className="font-normal text-content-secondary">with {composite} of {compositeMax} points</span></>;
    detail = `You have ${points(Math.round((composite - model.cutoffs[5]) * 10) / 10)} to spare.`;
  }

  return (
    <div className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1 ${compact ? '' : 'sm:gap-x-7'}`}>
      <p className={`text-center font-display font-extrabold leading-[0.95] tracking-tight ${compact ? 'w-9 text-[52px]' : 'w-10 text-[60px] sm:w-[62px] sm:text-[92px]'} ${entered ? 'text-content-primary' : 'text-content-muted'}`}>
        <span className="sr-only">Estimated score: </span>
        {entered ? score : <><span aria-hidden="true">?</span><span className="sr-only">not entered yet</span></>}
      </p>
      <div aria-hidden="true">
        <div className="relative h-6 font-display text-sm font-bold">
          {[1, 2, 3, 4, 5].map((n, i) => (
            <span
              key={n}
              className={`absolute -translate-x-1/2 ${entered && n === score ? 'text-content-primary' : 'text-content-muted'}`}
              style={{ left: at((edges[i] + edges[i + 1]) / 2) }}
            >
              {n}
            </span>
          ))}
        </div>
        <div className="relative">
          {/* One fill under the cut marks, so it moves as one piece with the marker. */}
          <div className={`relative overflow-hidden rounded bg-base-750 ${compact ? 'h-[18px]' : 'h-[18px] sm:h-[22px]'}`}>
            <div className="h-full bg-primary-500 transition-[width] duration-150 motion-reduce:transition-none" style={{ width: at(composite) }} />
            {edges.slice(1, 5).map((v) => (
              <span key={v} className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-base-950" style={{ left: at(v) }} />
            ))}
          </div>
          {entered && (
            <span
              className="absolute -inset-y-1 w-[3px] -translate-x-1/2 rounded-sm bg-content-primary ring-2 ring-base-950 transition-[left] duration-150 motion-reduce:transition-none"
              style={{ left: at(composite) }}
            />
          )}
        </div>
        {!compact && (
          <div className="relative mt-1.5 hidden h-5 text-xs text-content-muted sm:block">
            {edges.slice(1).map((v, i) => (
              <span key={v} className={`absolute ${i === 4 ? '-translate-x-full' : '-translate-x-1/2'}`} style={{ left: at(v) }}>{v}</span>
            ))}
          </div>
        )}
      </div>
      <div className={compact ? 'col-span-2' : 'col-span-2 sm:col-span-1 sm:col-start-2'} role="status">
        <p className={`font-semibold text-content-primary ${compact ? 'text-sm' : 'text-base sm:text-lg'}`}>{headline}</p>
        {/* Two lines kept free on phones, so the questions below don't jump mid-tap. */}
        <p className={`text-sm leading-snug text-content-secondary ${compact ? '' : 'min-h-[2lh] sm:min-h-0'}`}>{detail}</p>
      </div>
    </div>
  );
}

/** Up to 10 points: a row of numbers to tap. More than that: a slider and a box. */
export function PointsInput({ id, label, max, value, onChange }) {
  const set = value !== undefined && value !== '';
  if (max <= 10) {
    return (
      // The cells are the picture; the real control is a range input over them
      // whose thumb is one cell wide, so taps, drags and arrow keys all land on
      // a cell (.point-cells in index.css).
      <div className="point-cells" style={{ '--cell': `${100 / (max + 1)}%`, maxWidth: `${(max + 1) * 38}px` }}>
        <div aria-hidden="true" className="flex gap-0.5">
          {Array.from({ length: max + 1 }, (_, n) => (
            <span
              key={n}
              className={`flex h-10 flex-1 items-center justify-center text-sm first:rounded-l last:rounded-r sm:h-9 ${
                set && n === Number(value) ? 'bg-primary-500 font-bold text-base-950'
                  : set && n < Number(value) ? 'bg-primary-500/30 text-content-primary'
                    : 'bg-base-800 text-content-muted'}`}
            >
              {n}
            </span>
          ))}
        </div>
        <input
          id={id}
          type="range"
          min="0"
          max={max}
          step="1"
          aria-label={`${label}, points out of ${max}`}
          value={Number(value) || 0}
          onChange={(e) => onChange(e.target.value)}
          // An empty row already sits at 0, so tapping its 0 fires no change.
          onClick={(e) => { if (!set) onChange(e.currentTarget.value); }}
        />
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3.5">
      <input
        type="range"
        min="0"
        max={max}
        step="1"
        aria-label={`${label} slider`}
        value={Number(value) || 0}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 min-w-0 flex-1 cursor-pointer accent-primary-500"
      />
      <input
        id={id}
        type="number"
        min="0"
        max={max}
        inputMode="numeric"
        aria-label={`${label}, out of ${max}`}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0"
        className="w-[74px] shrink-0 rounded-lg border border-border-strong bg-base-800 p-2 text-right text-lg font-semibold text-content-primary focus:outline-none focus:ring-2 focus:ring-content-muted"
      />
    </div>
  );
}

/** "42 of 60 questions, 50% of the exam" */
export const sectionSummary = (section, model) =>
  `${section.raw} of ${section.maxRaw} ${/^Multiple/.test(section.label) ? 'questions' : 'points'}, ${Math.round((section.weight / model.compositeMax) * 1000) / 10}% of the exam`;
