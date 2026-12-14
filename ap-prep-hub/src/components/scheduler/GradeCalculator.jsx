/**
 * Schoology grades with a what-if calculator. Shows only when the student has
 * signed in with Schoology; reads are read-only, and edits here never leave
 * the browser.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GraduationCap, ChevronDown, X, Plus, RotateCcw, Loader, Trash2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import schoologyAPI from '../../services/schoologyAPI';
import { loadCourses, loadCourseDetail } from '../../services/schoologyGrades';
import { courseGrade, letterFor } from '../../utils/gradeCalc';

const fmt = (pct) => (pct == null ? '—' : `${(Math.round(pct * 100) / 100).toFixed(2)}%`);
const signed = (d) => `${d >= 0 ? '+' : '−'}${Math.abs(Math.round(d * 100) / 100).toFixed(2)}%`;
const EXCEPTION = { 1: 'Excused', 2: 'Incomplete', 3: 'Missing' };

// One fetch per visit to the scheduler is plenty; grades change slowly.
let cache = null; // { uid, at, courses }
const CACHE_MS = 10 * 60 * 1000;

function CourseDialog({ uid, course, onClose }) {
  const [detail, setDetail] = useState(null);
  const [edits, setEdits] = useState({}); // item id -> score string
  const [extra, setExtra] = useState([]); // what-if items
  const [draft, setDraft] = useState({ categoryId: course.categories[0]?.id || '', score: '', max: '' });

  useEffect(() => {
    let live = true;
    loadCourseDetail(uid, course.detailSectionId).then((d) => live && setDetail(d));
    return () => { live = false; };
  }, [uid, course.detailSectionId]);

  // Focus moves into the dialog (it stayed on the class button behind the
  // overlay, so Tab walked the page underneath) and back out when it closes.
  const dialogRef = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    dialogRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const items = useMemo(() => [
    ...course.items.map((it) => (edits[it.id] === undefined ? it : {
      ...it,
      score: edits[it.id] === '' ? null : Math.max(0, Number(edits[it.id]) || 0),
      // A typed score replaces "missing": it is the what-if.
      exception: edits[it.id] === '' ? it.exception : (it.exception === 3 ? 0 : it.exception),
    })),
    ...extra,
  ], [course.items, edits, extra]);

  const now = useMemo(() => courseGrade(course.categories, course.items), [course]);
  const projected = useMemo(() => courseGrade(course.categories, items), [course.categories, items]);
  const changed = extra.length > 0 || Object.keys(edits).length > 0;
  const levels = detail?.scales?.[course.scaleId];
  const weighted = course.categories.some((c) => c.weight > 0);

  // One divider per category with work in it, what-ifs first; anything with an unknown category last.
  const groups = useMemo(() => {
    const all = [...[...extra].reverse(), ...course.items];
    const known = new Set(course.categories.map((c) => String(c.id)));
    const out = projected.categories.map((c) => ({ ...c, items: all.filter((it) => String(it.categoryId) === String(c.id)) }));
    out.push({ id: 'other', title: 'Other', weight: 0, pct: null, items: all.filter((it) => !known.has(String(it.categoryId))) });
    return out.filter((g) => g.items.length);
  }, [extra, course, projected]);

  // How much one change moves the grade: the what-if grade minus the grade without that change.
  const impact = (it) => {
    const without = it.whatIf
      ? items.filter((x) => x.id !== it.id)
      : items.map((x) => (x.id === it.id ? course.items.find((o) => o.id === it.id) : x));
    const base = courseGrade(course.categories, without).pct;
    return projected.pct == null || base == null ? null : projected.pct - base;
  };

  const addExtra = (e) => {
    e.preventDefault();
    const max = Number(draft.max);
    if (!(max > 0) || draft.score === '') return;
    setExtra((x) => [...x, { id: `whatif-${Date.now()}`, title: 'What-if assignment', categoryId: draft.categoryId, score: Math.max(0, Number(draft.score) || 0), max, exception: 0, whatIf: true }]);
    setDraft((d) => ({ ...d, score: '', max: '' }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-[70]" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${course.name} grade calculator`}
        className="bg-base-850 w-full sm:max-w-lg sm:mx-4 border border-border-strong rounded-t-lg sm:rounded-lg max-h-[90dvh] flex flex-col focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-content-primary truncate">{course.name}</h3>
            <p className="text-xs text-content-muted">{course.period}{weighted ? ' · weighted categories' : ' · total points'}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-content-muted hover:text-content-primary">
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-4 border-b border-border flex items-end justify-between gap-3">
          <div>
            <div className="text-caption text-content-muted">{changed ? 'What-if grade' : 'Current grade'}</div>
            <div className="text-3xl font-bold font-display text-content-primary">
              {fmt(projected.pct)}
              {letterFor(projected.pct, levels) && <span className="ml-2 text-xl text-content-secondary">{letterFor(projected.pct, levels)}</span>}
            </div>
            {changed && <div className="text-xs text-content-muted">Now {fmt(now.pct)}</div>}
            {!changed && course.schoologyPct != null && Math.abs(course.schoologyPct - (now.pct ?? 0)) >= 0.5 && (
              <div className="text-xs text-warning-400">Schoology shows {fmt(course.schoologyPct)}; your teacher may drop scores or round.</div>
            )}
          </div>
          {changed && (
            <button type="button" onClick={() => { setEdits({}); setExtra([]); }} className="text-sm text-primary-400 hover:underline flex items-center gap-1">
              <RotateCcw className="w-4 h-4" strokeWidth={1.5} /> Reset
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          <form onSubmit={addExtra} className="p-3 rounded bg-base-800 border border-border space-y-2">
            <div className="text-sm font-medium text-content-primary">Add a what-if assignment</div>
            <div className="flex flex-wrap gap-2">
              {course.categories.length > 1 && (
                <select
                  value={draft.categoryId}
                  onChange={(e) => setDraft({ ...draft, categoryId: e.target.value })}
                  aria-label="Category"
                  className="flex-1 min-w-[8rem] px-2 py-1.5 bg-base-850 border border-border rounded text-sm text-content-primary"
                >
                  {course.categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              )}
              <input type="number" inputMode="decimal" min="0" step="any" value={draft.score} onChange={(e) => setDraft({ ...draft, score: e.target.value })} placeholder="Score" aria-label="Points earned" className="w-20 px-2 py-1.5 bg-base-850 border border-border rounded text-sm text-content-primary" />
              <span className="self-center text-content-muted">/</span>
              <input type="number" inputMode="decimal" min="0" step="any" value={draft.max} onChange={(e) => setDraft({ ...draft, max: e.target.value })} placeholder="Out of" aria-label="Points possible" className="w-20 px-2 py-1.5 bg-base-850 border border-border rounded text-sm text-content-primary" />
              <button type="submit" disabled={draft.score === '' || !(Number(draft.max) > 0)} className="px-3 py-1.5 rounded bg-content-primary text-base-950 text-sm disabled:opacity-40 flex items-center gap-1">
                <Plus className="w-4 h-4" strokeWidth={1.5} /> Add
              </button>
            </div>
          </form>

          {groups.map((g) => (
            <section key={g.id} aria-label={g.title}>
              <div className="flex items-baseline justify-between gap-2 pb-1 border-b border-border">
                <h4 className="text-sm font-semibold text-content-primary truncate">
                  {g.title}{weighted && g.weight > 0 && <span className="ml-1 font-normal text-content-muted">{g.weight}% of grade</span>}
                </h4>
                <span className="text-sm font-medium text-content-primary">{fmt(g.pct)}</span>
              </div>
              <ul className="divide-y divide-border-subtle">
                {g.items.map((it) => {
                  const shown = items.find((x) => x.id === it.id) || it;
                  const delta = it.whatIf || edits[it.id] !== undefined ? impact(it) : null;
                  return (
                    <li key={it.id} className="py-2 flex items-center gap-2">
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm truncate ${it.whatIf ? 'text-primary-400' : 'text-content-primary'}`}>
                          {it.whatIf ? 'What-if assignment' : detail?.titles?.[it.id] || (detail ? 'Graded item' : '…')}
                        </div>
                        {(EXCEPTION[shown.exception] || delta != null) && (
                          <div className="text-xs truncate">
                            {EXCEPTION[shown.exception] && <span className="text-content-muted">{EXCEPTION[shown.exception]}</span>}
                            {delta != null && (
                              <span className={`${EXCEPTION[shown.exception] ? 'ml-2 ' : ''}${delta > 0.004 ? 'text-success-400' : delta < -0.004 ? 'text-error-400' : 'text-content-muted'}`}>
                                {signed(delta)} to your grade
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      {it.whatIf ? (
                        <>
                          <span className="text-sm text-content-secondary">{it.score} / {it.max}</span>
                          <button type="button" onClick={() => setExtra((x) => x.filter((e) => e.id !== it.id))} aria-label="Remove what-if assignment" className="p-1 text-content-muted hover:text-error-400">
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </>
                      ) : (
                        <label className="flex items-center gap-1 text-sm text-content-secondary">
                          <input
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={edits[it.id] ?? (it.score ?? '')}
                            onChange={(e) => setEdits({ ...edits, [it.id]: e.target.value })}
                            placeholder="—"
                            aria-label={`Score for ${detail?.titles?.[it.id] || 'graded item'}`}
                            disabled={it.exception === 1}
                            className={`w-16 px-2 py-1 bg-base-800 border rounded text-right text-content-primary disabled:opacity-40 ${edits[it.id] !== undefined ? 'border-primary-500' : 'border-border'}`}
                          />
                          / {it.max}
                        </label>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GradeCalculator() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState({ show: false, loading: true, courses: [], error: null });
  const [open, setOpen] = useState(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!uid) return undefined;
    let live = true;
    (async () => {
      const conn = await schoologyAPI.isConnected(uid);
      if (!conn?.oauth || conn.needsReconnect) { if (live) setState({ show: false }); return; }
      if (cache?.uid === uid && Date.now() - cache.at < CACHE_MS) { if (live) setState({ show: true, loading: false, courses: cache.courses }); return; }
      if (live) setState({ show: true, loading: true, courses: [] });
      try {
        const courses = await loadCourses(uid);
        cache = { uid, at: Date.now(), courses };
        if (live) setState({ show: true, loading: false, courses });
      } catch (e) {
        if (live) setState({ show: true, loading: false, courses: [], error: e?.reconnect ? 'Your Schoology sign-in expired. Sign in again in Settings.' : "Couldn't load grades from Schoology." });
      }
    })();
    return () => { live = false; };
  }, [uid]);

  if (!state.show) return null;
  // Folded to one row by default so the task list below keeps its room.
  const summary = state.loading ? 'Loading…' : state.error ? 'Needs attention' : `${state.courses.length} class${state.courses.length === 1 ? '' : 'es'} · from Schoology`;
  return (
    <div className="rounded-lg border border-border bg-base-850">
      <button type="button" onClick={() => setExpanded((x) => !x)} aria-expanded={expanded} className="w-full p-4 flex items-center gap-3 text-left hover:bg-base-800 rounded-lg transition-colors">
        <GraduationCap className="w-5 h-5 text-content-muted" strokeWidth={1.5} />
        <div className="flex-1 min-w-0">
          <h2 className="text-content-primary font-medium">Grades</h2>
          <p className="text-content-muted text-sm truncate">{summary}</p>
        </div>
        <ChevronDown className={`w-4 h-4 text-content-muted transition-transform ${expanded ? 'rotate-180' : ''}`} strokeWidth={1.5} />
      </button>
      {expanded && (
      <div className="px-3 pb-3">
      {state.loading ? (
        <div className="flex justify-center py-3"><Loader className="w-5 h-5 animate-spin text-content-muted" strokeWidth={1.5} /></div>
      ) : state.error ? (
        <p className="text-sm text-error-400">{state.error}</p>
      ) : state.courses.length === 0 ? (
        <p className="text-sm text-content-muted">No grades posted yet.</p>
      ) : (
        <ul className="space-y-1">
          {state.courses.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => setOpen(c)} className="w-full flex justify-between gap-2 px-2 py-1.5 rounded text-left hover:bg-base-750 focus:bg-base-750 focus:outline-none">
                <span className="text-sm text-content-secondary truncate">{c.name}</span>
                <span className="text-sm font-medium text-content-primary">{fmt(courseGrade(c.categories, c.items).pct)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {!state.loading && !state.error && state.courses.length > 0 && (
        <p className="text-xs text-content-muted mt-2">Tap a class to try what-if scores.</p>
      )}
      </div>
      )}
      {open && <CourseDialog uid={uid} course={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
