import React, { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { getScoreModel, slugFor } from '../../constants/apScoreModels';
import { computeComposite, compositeToScore, pointsToNextScore, clampRawsForModel } from '../../utils/apScore';
import { createPageUrl } from '../../utils/helpers';
import { ScoreScale, PointsInput, sectionSummary } from '../score/ScoreScale';

/**
 * A live score calculator embedded in a tutor answer.
 *
 * The tutor emits a fenced ```apex-score block containing
 * `{"subject": "AP Biology", "mcq": 50}` and this renders it, pre-filled, with
 * working sliders. Reading "you'd need about 26 FRQ points" is one thing;
 * dragging the slider and watching the 4 turn into a 5 is the thing students
 * actually came for.
 *
 * Numbers come from the same model the standalone calculator uses, so the two
 * can never disagree.
 */

/** Parse the tutor's block. Returns null on anything malformed — a broken
 *  widget must degrade to nothing, never to a wrong score. */
export function parseScoreSpec(raw) {
  let spec;
  try {
    spec = JSON.parse(String(raw || '').trim());
  } catch {
    return null;
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) return null;
  const subject = typeof spec.subject === 'string' ? spec.subject.trim() : '';
  if (!subject) return null;

  const model = getScoreModel(subject);
  // A generic model has no real section shape for this exam, so pre-filling one
  // would invent structure the student would reasonably trust.
  if (!model || model.generic) return null;

  return { subject, model, raws: clampRawsForModel(model, spec) };
}

export default function InlineScoreCalculator({ spec }) {
  const parsed = useMemo(() => parseScoreSpec(spec), [spec]);
  const [raws, setRaws] = useState(() => (parsed ? parsed.raws : {}));
  // A conversation can contain SEVERAL of these widgets. Fixed ids like
  // "isc-mcq" collided across them, and duplicate ids break <label for>:
  // clicking the second widget's label focused the first widget's input.
  const uid = useId();

  if (!parsed) return null;
  const { subject, model } = parsed;

  const setRaw = (id, value) => {
    const max = model.sections.find((s) => s.id === id)?.maxRaw ?? 0;
    const n = value === '' ? '' : Math.max(0, Math.min(max, Number(value) || 0));
    setRaws((prev) => ({ ...prev, [id]: n }));
  };

  const { composite, compositeMax, sections } = computeComposite(model, raws);
  const result = { composite, compositeMax, score: compositeToScore(model, composite), next: pointsToNextScore(model, composite) };
  const entered = Object.values(raws).some((v) => v !== undefined && v !== '');

  return (
    <div className="my-3 rounded-lg border border-border-strong bg-base-900 p-4 not-prose">
      <p className="mb-2 font-display text-base font-bold text-content-primary">{model.label}</p>
      <ScoreScale model={model} result={result} raws={raws} entered={entered} compact />

      {sections.map((s) => (
        <div key={s.id} className="mt-3 border-t border-border-strong pt-3">
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3">
            <label htmlFor={`${uid}-${s.id}`} className="text-sm font-semibold text-content-primary">{s.label}</label>
            <span className="text-xs text-content-secondary">{sectionSummary(s, model)}</span>
          </div>
          <PointsInput id={`${uid}-${s.id}`} label={s.label} max={s.maxRaw} value={raws[s.id]} onChange={(v) => setRaw(s.id, v)} />
        </div>
      ))}

      <p className="text-xs text-content-muted mt-2">
        This is an estimate. College Board does not publish its cut points.{' '}
        <Link
          to={`${createPageUrl('ApScoreCalculator')}/${slugFor(subject)}`}
          className="text-primary-400 hover:text-primary-500 underline underline-offset-2 inline-flex items-center gap-1"
        >
          Full calculator <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
        </Link>
      </p>
    </div>
  );
}
