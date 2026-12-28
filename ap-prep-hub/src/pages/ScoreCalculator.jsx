/**
 * Public AP score calculator — no account required.
 *
 * Deliberately outside GuestGate: this is the highest-intent free query students
 * search every May ("AP Biology score calculator"), and a sign-in wall would
 * defeat the point of having it.
 *
 * The differentiator is honesty. Every competitor presents a predicted score as
 * if the College Board published its cut points; it does not. This one shows the
 * whole curve, labels the estimate as an estimate, and says plainly when a
 * subject has no researched model.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { scoreCalculatorTitle, scoreCalculatorDescription, canonicalFor, INDEX_ROBOTS, scoreFaq } from '../utils/pageMeta';
import ScoreCard from '../components/ui/ScoreCard';
import { Button } from '../components/ui/UIComponents';
import { ScoreScale, PointsInput, sectionSummary } from '../components/score/ScoreScale';
import { createPageUrl } from '../utils/helpers';
import { classColor } from '../utils/subjectSearch';
import { AP_SCORE_MODELS, MODELLED_SUBJECTS, SUBJECT_GROUPS, getScoreModel, SUBJECT_BY_SLUG, LEGACY_SLUGS, slugFor, MODELS_CHECKED } from '../constants/apScoreModels';
import { scoreFor, bandEdges, curveRows, clampRawsForModel, expandItems, sumItems, itemKey } from '../utils/apScore';

const linkButton = 'rounded-lg border border-border-strong px-4 py-2 text-sm text-content-primary hover:bg-base-800';

/** /ap-score-calculator: every exam by area, each with its own cut points drawn. */
function StartPage() {
  return (
    <>
      <h1 className="font-display text-display">AP score calculator</h1>
      <p className="mt-1 text-body text-content-secondary">
        Pick your exam. The teal part of each bar is a 5, so a longer teal part means you need a smaller share of the points.
      </p>
      {SUBJECT_GROUPS.map(([area, subjects]) => (
        <section key={area} className="mt-8" aria-label={area}>
          <h2 className="mb-1 font-display text-h4">{area}</h2>
          <ul>
            {subjects.map((s) => {
              const model = AP_SCORE_MODELS[s];
              const edges = bandEdges(model);
              return (
                <li key={s} className="border-b border-border-strong">
                  <Link
                    to={`/ap-score-calculator/${slugFor(s)}`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1.5 py-2.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_7.5rem]"
                  >
                    <span className="flex items-center gap-2.5 font-semibold group-hover:underline">
                      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: classColor(s) }} />
                      {s}
                    </span>
                    <span aria-hidden="true" className="col-span-2 row-start-2 flex h-3 gap-0.5 sm:col-span-1 sm:row-start-auto">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span key={i} className={`first:rounded-l-sm last:rounded-r-sm ${i === 4 ? 'bg-primary-500' : 'bg-base-750'}`} style={{ flex: `${edges[i + 1] - edges[i]} 1 0%` }} />
                      ))}
                    </span>
                    <span className="text-right text-sm text-content-secondary">5 from {Math.round((model.cutoffs[5] / model.compositeMax) * 100)}%</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <p className="mt-6 text-body-sm text-content-secondary">
        The College Board does not publish its cut points. These are estimates, and they move a few points each year.
      </p>
    </>
  );
}

export default function ScoreCalculator() {
  // The slug drives the subject so "AP Bio score calculator" can land directly on
  // /ap-score-calculator/ap-biology instead of a generic picker.
  const { slug: rawSlug } = useParams();
  const navigate = useNavigate();
  // Old slugs ("ap-gov") still open the right calculator, then the URL moves
  // to the current one so it's what gets shared.
  const slug = LEGACY_SLUGS[rawSlug] || rawSlug;
  useEffect(() => {
    if (LEGACY_SLUGS[rawSlug]) navigate(`/ap-score-calculator/${slug}${window.location.search}`, { replace: true });
  }, [rawSlug, slug, navigate]);
  const [subject, setSubject] = useState(
    () => SUBJECT_BY_SLUG[slug || ''] || MODELLED_SUBJECTS[0]
  );

  // A subject reached by link (the list at the bottom) starts empty, like one
  // picked from the menu: the old subject's raws kept their section ids
  // ("mcq") and carried over, over the new section's maximum.
  useEffect(() => {
    const fromSlug = SUBJECT_BY_SLUG[slug || ''];
    if (fromSlug && fromSlug !== subject) {
      setSubject(fromSlug);
      setRaws({});
      setPredictedIds(new Set());
    }
  }, [slug, subject]);

  // Per-subject title/description/canonical. Without these every calculator
  // shared the site's generic <title>, so "ap bio score calculator" matched
  // nothing even though the page was public and in the sitemap.
  // The bare /ap-score-calculator is the start page, with its own meta.
  const onPicker = !SUBJECT_BY_SLUG[slug || ''];
  useDocumentMeta({
    title: scoreCalculatorTitle(onPicker ? null : subject),
    description: scoreCalculatorDescription(onPicker ? null : subject),
    canonical: canonicalFor(onPicker ? '/ap-score-calculator' : `/ap-score-calculator/${slugFor(subject)}`),
    robots: INDEX_ROBOTS,
  });

  const chooseSubject = (next) => {
    setSubject(next);
    setRaws({});
    setPredictedIds(new Set());
    // Keep the URL shareable and indexable for the chosen subject.
    navigate(`/ap-score-calculator/${slugFor(next)}`, { replace: true });
  };
  // Seed from the URL so "See the curve" after a practice test lands on the
  // student's own numbers instead of an empty form. Values are clamped through
  // the same helper the tutor's inline widget uses, because a query string is
  // just as untrusted as AI output.
  const [showShare, setShowShare] = useState(false);
  const [searchParams] = useSearchParams();
  const seededFromTest = searchParams.get('from') === 'test';
  // Sections a practice test didn't cover arrive predicted, not measured.
  const [predictedIds, setPredictedIds] = useState(() =>
    new Set((searchParams.get('est') || '').split(',').filter(Boolean))
  );
  // One slider per free-response question: a practice test's section total
  // is spread across the questions in proportion to their points.
  const [raws, setRaws] = useState(() => {
    const m = getScoreModel(SUBJECT_BY_SLUG[slug || ''] || MODELLED_SUBJECTS[0]);
    return expandItems(m, clampRawsForModel(m, Object.fromEntries(searchParams.entries())));
  });

  const model = useMemo(() => getScoreModel(subject), [subject]);
  const result = useMemo(() => scoreFor(subject, sumItems(model, raws)), [subject, model, raws]);
  const rows = useMemo(() => curveRows(model), [model]);

  const setRaw = (key, value, max, sectionId) => {
    // Kept within 0..max, so the box never shows a number the score ignores.
    const v = value === '' ? '' : String(Math.min(max, Math.max(0, Number(value) || 0)));
    setRaws((prev) => ({ ...prev, [key]: v }));
    // Once the student sets it themselves it is no longer our prediction.
    setPredictedIds((prev) => {
      if (!prev.has(sectionId)) return prev;
      const next = new Set(prev); next.delete(sectionId); return next;
    });
  };
  const anyEntered = Object.values(raws).some((v) => v !== undefined && v !== '');

  const trademark = (
    <p className="text-caption text-content-muted mt-8">
      AP® is a trademark registered by the College Board, which is not affiliated with, and does
      not endorse, Apex Scholar.
    </p>
  );

  if (onPicker) {
    return (
      <div className="min-h-screen bg-base-950 text-content-primary">
        <div className="mx-auto max-w-[920px] px-4 py-6 md:py-8">
          <StartPage />
          {trademark}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-950 text-content-primary">
      <div className="mx-auto max-w-[920px] px-4 py-6 md:py-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h1 className="font-display text-display">{subject} score calculator</h1>
            <p className="mt-1 text-body text-content-secondary">Enter the points you earned on each part.</p>
          </div>
          <select
            aria-label="Exam"
            value={subject}
            onChange={(e) => chooseSubject(e.target.value)}
            className="w-full truncate rounded-lg border border-border-strong bg-base-800 p-2.5 text-body-sm text-content-primary focus:outline-none focus:ring-2 focus:ring-content-muted sm:w-auto sm:max-w-[22rem]"
          >
            {SUBJECT_GROUPS.map(([area, subjects]) => (
              <optgroup key={area} label={area}>
                {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </optgroup>
            ))}
          </select>
        </div>

        {/* A practice test is usually shorter than the real section, so these
            raw numbers were scaled up from the percentage scored, not copied.
            Saying so stops "40 / 60" reading as "you answered 60 questions". */}
        {seededFromTest && (
          <p className="mb-2 text-body-sm text-primary-400">
            Filled in from your practice test, scaled to the full exam's section sizes.
            {predictedIds.size > 0 && ' Parts marked "predicted" weren\'t on the test, so they assume you\'d score the same percentage as on the parts that were.'}
            {' '}Adjust freely.
          </p>
        )}

        {/* Pinned under the site header while the questions are on screen, so the
            score changes in view; it scrolls away with the end of this div. */}
        <div>
        <div className="sticky top-12 z-10 -mx-4 border-b border-border-strong bg-base-950 px-4 pb-3 pt-2 sm:top-14">
          <ScoreScale model={model} result={result} raws={sumItems(model, raws)} entered={anyEntered} />
        </div>

        {result.sections.map((s) => (
          <fieldset key={s.id} className="border-b border-border-strong pb-3 pt-5 last-of-type:border-0">
            <legend className="sr-only">{s.label}</legend>
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="font-display text-h4">
                {s.label}
                {predictedIds.has(s.id) && <span className="ml-2 font-body text-caption text-primary-400">predicted</span>}
              </h2>
              <span className="text-sm text-content-secondary">{sectionSummary(s, model)}</span>
            </div>
            {s.items ? s.items.map((item, i) => {
              const key = itemKey(s.id, i);
              return (
                <div key={key} className="grid items-center gap-x-5 gap-y-1.5 py-1.5 sm:grid-cols-[minmax(0,1fr)_418px] sm:py-1">
                  <label htmlFor={`sc-${key}`}>{item.label}</label>
                  <PointsInput id={`sc-${key}`} label={item.label} max={item.max} value={raws[key]} onChange={(v) => setRaw(key, v, item.max, s.id)} />
                </div>
              );
            }) : (
              <PointsInput id={`sc-${s.id}`} label={s.label} max={s.maxRaw} value={raws[s.id]} onChange={(v) => setRaw(s.id, v, s.maxRaw, s.id)} />
            )}
          </fieldset>
        ))}
        </div>

        {/* Students screenshot this and post it. A cropped screenshot loses
            the "estimated" caveat, so offer a card that carries the caveat
            inside the image. */}
        <div className="mt-2 flex flex-wrap gap-2.5">
          <Button size="lg" disabled={!anyEntered} onClick={() => setShowShare((v) => !v)} aria-expanded={showShare && anyEntered}>
            {showShare && anyEntered ? 'Hide score image' : 'Share this score'}
          </Button>
          {anyEntered && (
            <Button size="lg" variant="outline" onClick={() => { setRaws({}); setPredictedIds(new Set()); }}>Clear</Button>
          )}
        </div>
        {showShare && anyEntered && (
          <div className="mt-4">
            <ScoreCard subject={subject} result={result} onClose={() => setShowShare(false)} />
          </div>
        )}

        <div className="mt-9 grid gap-x-12 gap-y-7 border-t border-border-strong pt-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <section aria-labelledby="sc-cuts">
            <h2 id="sc-cuts" className="font-display text-h4">Points for each score</h2>
            <table className="mt-2 w-full">
              <thead>
                <tr className="border-b border-border-strong text-sm text-content-secondary">
                  <th scope="col" className="py-1.5 text-left font-normal">Score</th>
                  <th scope="col" className="py-1.5 text-right font-normal">Points</th>
                  <th scope="col" className="py-1.5 text-right font-normal">Percent</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.score} className={`border-b border-border-strong ${anyEntered && r.score === result.score ? 'font-semibold text-primary-400' : ''}`}>
                    <th scope="row" className="py-1.5 text-left font-bold">{r.score}</th>
                    <td className="py-1.5 text-right">{r.min} to {r.max}</td>
                    <td className="py-1.5 text-right">{r.score === 1 ? `under ${rows[3].percentMin}%` : `${r.percentMin}% and up`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section aria-labelledby="sc-estimate" className="text-content-secondary">
            <h2 id="sc-estimate" className="mb-2 font-display text-h4 text-content-primary">This is an estimate</h2>
            <p>
              The College Board does not publish its cut points, and they move a few points each year. The
              parts of the exam and their weights are official. The cut points are estimated from released
              exams and score distributions.
              {/* Not all modelled subjects are equally well grounded: saying
                  which is which costs one sentence and is the point of this page. */}
              {model.cutoffConfidence === 'extrapolated' &&
                ' For this exam they are worked out from other AP exams, not from its own released scoring data, so treat them as looser.'}
            </p>
            <p className="mt-2.5">For the closest estimate, grade your free responses with the official scoring guidelines first.</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link to={createPageUrl('Grader')} className={linkButton}>Grade a free response</Link>
              <Link to={createPageUrl('PracticeTests')} className={linkButton}>Take a practice test</Link>
              <Link to={createPageUrl('AITutors')} className={linkButton}>Ask an AI tutor</Link>
            </div>
          </section>
        </div>

        {/* The same questions the prerender marks up as FAQPage. */}
        <section aria-labelledby="sc-faq" className="mt-9 border-t border-border-strong pt-7">
          <h2 id="sc-faq" className="mb-3 font-display text-h4">{subject} score questions</h2>
          <dl className="max-w-[70ch] space-y-3">
            {scoreFaq(subject, model, MODELS_CHECKED).map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold">{q}</dt>
                <dd className="text-content-secondary">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Real links, so search engines can reach every calculator from any
            one of them; the <select> above is invisible to a crawler. */}
        <nav aria-label="Score calculators for other AP subjects" className="mt-9 border-t border-border-strong pt-7">
          <h2 className="mb-3 font-display text-h4">Score calculators for other AP subjects</h2>
          <div className="gap-x-10 sm:columns-2">
            {SUBJECT_GROUPS.map(([area, subjects]) => (
              <div key={area} className="mb-5 break-inside-avoid">
                <h3 className="mb-1 text-sm font-semibold">{area}</h3>
                <ul className="space-y-1">
                  {subjects.filter((s) => s !== subject).map((s) => (
                    <li key={s}>
                      <Link to={`/ap-score-calculator/${slugFor(s)}`} className="text-body-sm text-content-secondary hover:text-content-primary hover:underline">
                        {s} score calculator
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
        {trademark}
      </div>
    </div>
  );
}
