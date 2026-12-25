import { matchesSearch } from '../../utils/subjectSearch';
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, X, MessageCircle, BookOpen, Shuffle, Search } from 'lucide-react';
import geminiService, { RateLimitError } from '../../services/geminiService';
import { cedSearch } from '../../services/cedSearch';
import { loadHighlights, saveHighlights } from '../../services/packHighlights';
import { useAuth } from '../../contexts/AuthContext';
import useMobile from '../../hooks/useMobile';
import { subjectSlug } from '../../constants/subjects';
import { PACKS } from '../../data/packs';
import { groupByUnit, pickQuizEvents } from '../../utils/timelineQuiz';
import MarkdownRenderer from '../MarkdownRenderer.jsx';
import TimelineOrder from '../study/TimelineOrder';
import { reducedMotion } from '../study/plot';

/**
 * Data-driven timeline for Learn: one vertical timeline, unit then decade, with an overview strip that stays on screen
 * (events per decade; tap a unit to jump to it). It replaced a 7,700px-wide grid of boxes that scrolled both ways.
 * Colour means theme and nothing else, and every event carries its theme code too.
 *
 * Props: timeline = { id, title, subjectName, unitLabel?, unitNames?, cats, periods, unitRanges, events }
 * Events may carry a date of their own (`when`), shown beside them; the APUSH ones only have a decade.
 * AI notes go through geminiService (the proxy, or the student's Puter
 * model), grounded with CED snippets when available.
 */

// Per-session cache, keyed by timeline id so AP World/Euro can't collide.
const descCache = {};
const keyOf = (e) => `${e.period}|${e.text}`;
// Theme colours as tints, so text on them stays readable in light and dark mode.
const tint = (ac, pct) => `color-mix(in srgb, ${ac} ${pct}%, transparent)`;
const chipCls = (on) => `px-2.5 py-1 rounded-md text-caption border transition-colors ${on
  ? 'bg-content-primary text-base-950 border-content-primary'
  : 'border-border-strong text-content-secondary hover:text-content-primary hover:border-content-muted'}`;

function EventRow({ event, cat, open, saved, onOpen, onToggleSave }) {
  return (
    <div className="group flex items-start rounded-md hover:bg-base-800 focus-within:bg-base-800" style={open ? { background: tint(cat.ac, 26) } : undefined}>
      <button type="button" onClick={onOpen} aria-expanded={open} className="flex-1 min-w-0 flex items-baseline gap-2.5 text-left px-2 py-1.5 text-body-sm leading-snug text-content-primary">
        <span title={cat.label} className="shrink-0 w-11 py-px rounded-sm text-center text-caption text-content-primary" style={{ background: tint(cat.ac, 32) }}>{cat.short}</span>
        <span className="min-w-0">{event.when && <span className="mr-1.5 font-semibold tabular-nums whitespace-nowrap">{event.when}</span>}{event.text}</span>
      </button>
      {/* The study note has a Save button too, so touch screens only show the stars that are on. */}
      <button type="button" onClick={onToggleSave} aria-pressed={saved} aria-label={saved ? `Remove "${event.text}" from saved` : `Save "${event.text}"`}
        className={`shrink-0 p-2 text-content-muted hover:text-content-primary ${saved ? '' : 'hidden [@media(hover:hover)]:block opacity-0 group-hover:opacity-100 focus-visible:opacity-100'}`}>
        <Star className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.5} style={saved ? { color: cat.ac } : undefined} />
      </button>
    </div>
  );
}

const sectionId = (unit) => `timeline-unit-${unit}`;

/** Events per decade (or other date heading), unit by unit, scaled to what the filters leave, so one theme's busy decades stand out. Tap a unit to go there. */
function Overview({ groups, shown, unitName, names, ranges, color }) {
  const [here, setHere] = useState(groups[0].unit);
  const most = Math.max(1, ...shown.flatMap((g) => g.decades.map((d) => d.events.length)));
  const units = shown.map((g) => g.unit).join();
  const at = shown.some((g) => g.unit === here) ? here : shown[0]?.unit; // a filter can empty the unit you were in

  // The unit whose section crosses the line just under the strip.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setHere(Number(e.target.dataset.unit)); }), { rootMargin: '-160px 0px -70% 0px' });
    units.split(',').forEach((u) => { const el = document.getElementById(sectionId(u)); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, [units]);

  const count = (unit, id) => shown.find((g) => g.unit === unit)?.decades.find((d) => d.period.id === id)?.events.length || 0;
  const go = (unit) => document.getElementById(sectionId(unit))?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });

  return (
    <nav aria-label="Jump through the timeline" className="sticky top-12 sm:top-14 z-10 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pt-2 bg-base-950/95 backdrop-blur border-b border-border-strong">
      <div className="flex items-stretch gap-1.5">
        {groups.map(({ unit, decades }) => {
          const on = unit === at;
          return (
            <button key={unit} type="button" onClick={() => go(unit)} disabled={!shown.some((g) => g.unit === unit)} aria-current={on ? 'true' : undefined}
              aria-label={[unitName(unit), names?.[unit], ranges[unit]].filter(Boolean).join(', ')} title={names?.[unit]} style={{ flexGrow: decades.length }}
              className={`group basis-6 md:basis-16 min-w-0 pb-1.5 border-b-2 text-left transition-colors disabled:opacity-40 ${on ? 'border-primary-400' : 'border-transparent enabled:hover:border-content-muted'}`}>
              <span className="flex items-end gap-px h-9" aria-hidden="true">
                {decades.map(({ period }) => (
                  <span key={period.id} title={`${period.label}: ${count(unit, period.id)} events`} className="flex-1 rounded-t-sm transition-[height] duration-300"
                    style={{ height: `max(1px, ${(100 * count(unit, period.id)) / most}%)`, background: color || `var(--color-${on ? 'primary-400' : 'content-muted'})` }} />
                ))}
              </span>
              <span className={`mt-1 block text-caption truncate ${on ? 'text-content-primary font-semibold' : 'text-content-secondary'}`}>
                {unit}<span className="hidden lg:inline font-normal text-content-muted">{'  '}{names?.[unit] || ranges[unit]}</span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default function TimelineExplorer({ timeline }) {
  const { id: tlId, title, subjectName, unitLabel = 'Unit', cats: CATS, periods: PERIODS, unitNames: UNIT_NAMES, unitRanges: UNIT_RANGES, events: EVENTS } = timeline;
  const isMobile = useMobile();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState(() => new Set());
  const [selected, setSelected] = useState(null);
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState(null); // { unit, events } | null
  const reqIdRef = useRef(0);

  const courseSlug = subjectSlug(subjectName);
  const unitName = (u) => `${unitLabel} ${u}`;
  const lessonFor = (u) => (courseSlug && PACKS[`${courseSlug}/unit-${u}`] ? `/study/${courseSlug}/unit-${u}` : null);
  const saveSlug = `timeline-${tlId}`;

  // Saved events use the same per-account store as Learn highlights.
  useEffect(() => {
    let live = true;
    loadHighlights(user?.uid, saveSlug).then((items) => { if (live) setSaved(new Set(items)); });
    return () => { live = false; };
  }, [user?.uid, saveSlug]);

  const toggleSave = (e) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(keyOf(e))) next.delete(keyOf(e)); else next.add(keyOf(e));
      saveHighlights(user?.uid, saveSlug, [...next]);
      return next;
    });
  };

  const catById = useMemo(() => Object.fromEntries(CATS.map((c) => [c.id, c])), [CATS]);
  const periodById = useMemo(() => Object.fromEntries(PERIODS.map((p) => [p.id, p])), [PERIODS]);

  const filtered = useMemo(() => EVENTS.filter((e) => {
    if (activeCat && e.cat !== activeCat) return false;
    if (savedOnly && !saved.has(keyOf(e))) return false;
    if (search && !matchesSearch(search, e.text)) return false;
    return true;
  }), [EVENTS, search, activeCat, savedOnly, saved]);
  const all = useMemo(() => groupByUnit(EVENTS, PERIODS), [EVENTS, PERIODS]);
  const shown = useMemo(() => groupByUnit(filtered, PERIODS), [filtered, PERIODS]);

  async function fetchDesc(event) {
    const cacheKey = `${tlId}||${event.text}||${event.cat}`;
    if (descCache[cacheKey]) { setDesc(descCache[cacheKey]); setLoading(false); return; }

    const myReq = ++reqIdRef.current;
    setDesc(''); setLoading(true);
    const cat = catById[event.cat];
    const period = periodById[event.period];

    // Best-effort CED grounding (non-blocking; cedSearch self-times-out).
    let cedBlock = '';
    try {
      const hits = await cedSearch(subjectName, event.text, { maxSnippets: 2 });
      if (hits && hits.length) {
        cedBlock = `\n\nCollege Board CED reference snippets (ground your answer in these; cite page numbers):\n${hits.map((h) => `- p.${h.page}: ${h.snippet}`).join('\n')}`;
      }
    } catch (_) { /* CED is optional */ }
    if (myReq !== reqIdRef.current) return; // a newer click superseded this one

    const prompt = `You are an expert ${subjectName} teacher. A student clicked this event on a study timeline:

Event: "${event.text}"
Time period: ${event.when || period?.label}
${unitName(event.unit)}: ${[UNIT_NAMES?.[event.unit], UNIT_RANGES[event.unit]].filter(Boolean).join(', ')}
Course theme: ${cat?.label} (${cat?.short})${cedBlock}

Write a concise study note (~150 words) as flowing prose — no headers, no bullet lists. Cover: what happened and key context, why it matters causally, how it connects to the theme above, and one AP exam angle (causation, continuity/change, comparison, or argumentation). Be direct and exam-focused.`;

    try {
      const resp = await geminiService.generateContent(prompt, { maxOutputTokens: 600, temperature: 0.6, task: 'tutorChat', usageCategory: 'timelineNote' });
      if (myReq !== reqIdRef.current) return;
      const text = String(resp || '').trim();
      setLoading(false);
      if (text) { setDesc(text); descCache[cacheKey] = text; } else setDesc('Could not load a study note. Please try again.');
    } catch (err) {
      if (myReq !== reqIdRef.current) return;
      setLoading(false);
      setDesc(err?.code === 'ai_usage_limit' ? err.message
        : err instanceof RateLimitError
        ? 'The AI is busy right now. Wait a moment and open the event again.'
        : 'Could not load a study note. Please try again.');
    }
  }

  function open(event) {
    if (selected === event) { close(); return; }
    setSelected(event);
    fetchDesc(event);
  }
  function close() {
    reqIdRef.current++; // invalidate any in-flight request
    setSelected(null); setDesc(''); setLoading(false);
  }
  const askTutor = (event) => navigate(courseSlug ? `/ai-tutors/${courseSlug}` : '/ai-tutors', {
    state: { prefill: `Tell me more about "${event.text}" (${event.when || periodById[event.period]?.label}) for ${subjectName}: the causes, the effects, and how it could come up on the exam.` },
  });
  const startQuiz = (u) => setQuiz({ unit: u, seed: Date.now(), events: pickQuizEvents(EVENTS, PERIODS, u) });

  // Called as a function, not mounted as <Note>: a component made here would remount on every render.
  function note(event) {
    const cat = catById[event.cat];
    const lesson = lessonFor(event.unit);
    const isSaved = saved.has(keyOf(event));
    return (
      <div className="rounded-lg border bg-base-850 shadow-floating" style={{ borderColor: cat.ac }}>
        <div className="flex items-start gap-3 p-3 border-b border-border">
          <div className="flex-1 min-w-0">
            <p className="text-body font-semibold text-content-primary leading-snug">{event.text}</p>
            <p className="mt-1 text-caption text-content-muted">
              <span className="inline-block px-1.5 rounded-sm mr-1.5" style={{ background: tint(cat.ac, 22), color: 'var(--color-content-primary)' }}>{cat.label}</span>
              {unitName(event.unit)} · {event.when || periodById[event.period]?.label}
            </p>
          </div>
          <button type="button" onClick={close} aria-label="Close study note" className="shrink-0 p-1 text-content-muted hover:text-content-primary">
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="p-3 text-body-sm leading-relaxed text-content-primary min-h-[3rem]" aria-live="polite">
          {loading ? (
            <span className="inline-flex items-center gap-2 text-content-muted">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: cat.ac, borderTopColor: 'transparent' }} />
              Writing a study note…
            </span>
          ) : <MarkdownRenderer content={desc} />}
        </div>
        <div className="flex flex-wrap gap-2 px-3 pb-3">
          <button type="button" onClick={() => toggleSave(event)} aria-pressed={isSaved} className={chipCls(isSaved)}>
            <Star className="inline w-3.5 h-3.5 mr-1 -mt-0.5" fill={isSaved ? 'currentColor' : 'none'} strokeWidth={1.5} />{isSaved ? 'Saved' : 'Save'}
          </button>
          <button type="button" onClick={() => askTutor(event)} className={chipCls(false)}>
            <MessageCircle className="inline w-3.5 h-3.5 mr-1 -mt-0.5" strokeWidth={1.5} />Ask the tutor
          </button>
          {lesson && (
            <Link to={lesson} className={chipCls(false)}>
              <BookOpen className="inline w-3.5 h-3.5 mr-1 -mt-0.5" strokeWidth={1.5} />{unitName(event.unit)} lessons
            </Link>
          )}
        </div>
      </div>
    );
  }

  const savedButton = (
    <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly((v) => !v)} className={chipCls(savedOnly)}>
      <Star className="inline w-3.5 h-3.5 mr-1 -mt-0.5" fill={savedOnly ? 'currentColor' : 'none'} strokeWidth={1.5} />Saved ({saved.size})
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 text-content-primary">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h1 className="text-h1 font-bold">{title} timeline</h1>
          <p className="mt-1 text-body-sm text-content-secondary">Open any event for a short AI study note.</p>
        </div>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search events</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-content-muted" strokeWidth={1.5} aria-hidden="true" />
          <input type="search" placeholder={`Search ${EVENTS.length} events`} value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-md bg-base-800 border border-border-strong text-body-sm text-content-primary placeholder:text-content-muted" />
        </label>
      </div>

      {isMobile ? (
        /* Phones: eight theme chips would fill the first screen, so they're a dropdown here. */
        <div className="mt-3 flex items-center gap-2">
          <label className="flex-1 min-w-0">
            <span className="sr-only">Theme</span>
            <select value={activeCat || ''} onChange={(e) => setActiveCat(e.target.value || null)}
              className="w-full px-2 py-1.5 rounded-md bg-base-800 border border-border-strong text-body-sm text-content-primary">
              <option value="">All themes</option>
              {CATS.map((c) => <option key={c.id} value={c.id}>{c.short}: {c.label}</option>)}
            </select>
          </label>
          {savedButton}
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by theme">
          {CATS.map((c) => {
            const on = activeCat === c.id;
            return (
              <button key={c.id} type="button" aria-pressed={on} onClick={() => setActiveCat(on ? null : c.id)}
                className={`inline-flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-md text-caption border transition-colors ${on ? 'text-content-primary' : 'border-border-strong text-content-secondary hover:text-content-primary hover:border-content-muted'}`}
                style={on ? { borderColor: c.ac, background: tint(c.ac, 16) } : undefined}>
                <span className="w-11 py-px rounded-sm text-center text-content-primary" style={{ background: tint(c.ac, 32) }}>{c.short}</span>{c.label}
              </button>
            );
          })}
          {savedButton}
        </div>
      )}
      <p className="mt-3 mb-1 text-caption text-content-muted" aria-live="polite">
        {filtered.length === EVENTS.length ? `${EVENTS.length} events. Taller bars mean more events.` : `${filtered.length} of ${EVENTS.length} events`}
      </p>

      <Overview groups={all} shown={shown} unitName={unitName} names={UNIT_NAMES} ranges={UNIT_RANGES} color={catById[activeCat]?.ac} />

      {!filtered.length && (
        <div className="mt-8 text-body-sm text-content-secondary">
          <p>{savedOnly && !saved.size ? 'Nothing saved yet. Open an event and press Save to keep it here for review.' : 'No events match.'}</p>
          <button type="button" onClick={() => { setSearch(''); setActiveCat(null); setSavedOnly(false); }} className={`mt-3 ${chipCls(false)}`}>Show all events</button>
        </div>
      )}

      {shown.map(({ unit, decades }) => (
        <section key={unit} id={sectionId(unit)} data-unit={unit} aria-label={`${unitName(unit)}, ${UNIT_RANGES[unit]}`} className="pt-10 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-h2 font-bold">{unitName(unit)}{UNIT_NAMES && `: ${UNIT_NAMES[unit]}`} <span className="font-normal text-content-muted tabular-nums">{UNIT_RANGES[unit]}</span></h2>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => startQuiz(unit)} className={chipCls(false)}>Quiz me on the order</button>
              {lessonFor(unit) && <Link to={lessonFor(unit)} className={chipCls(false)}>Lessons</Link>}
            </div>
          </div>

          {quiz?.unit === unit && (
            <div className="max-w-3xl">
              <TimelineOrder key={quiz.seed} title={`${unitName(unit)}, ${UNIT_RANGES[unit]}`} events={quiz.events}
                instruction="tap the events from earliest to latest (go by when each one began)" />
              <div className="flex gap-2 -mt-2">
                <button type="button" onClick={() => startQuiz(unit)} className={chipCls(false)}><Shuffle className="inline w-3.5 h-3.5 mr-1 -mt-0.5" strokeWidth={1.5} />New set</button>
                <button type="button" onClick={() => setQuiz(null)} className={chipCls(false)}>Close quiz</button>
              </div>
            </div>
          )}

          <div className="mt-5">
            {decades.map(({ period, events }) => (
              <div key={period.id} className="md:grid md:grid-cols-[7.5rem_minmax(0,1fr)]">
                <h3 className="hidden md:block sticky top-32 self-start pb-6 text-h4 font-semibold tabular-nums whitespace-nowrap">{period.label}</h3>
                <div className="relative border-l border-border-strong pl-3 md:pl-5 pb-7">
                  <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-content-secondary" aria-hidden="true" />
                  <h3 className="md:hidden px-2 mb-1 text-h4 font-semibold tabular-nums">{period.label}</h3>
                  <div className="md:columns-2 xl:columns-3 gap-x-5">
                    {events.map((e) => (
                      <div key={keyOf(e)} className="break-inside-avoid">
                        <EventRow event={e} cat={catById[e.cat]} open={selected === e} saved={saved.has(keyOf(e))} onOpen={() => open(e)} onToggleSave={() => toggleSave(e)} />
                        {isMobile && selected === e && <div className="my-1.5">{note(e)}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {!isMobile && selected && (
        <aside aria-label="Study note" className="fixed z-40 right-4 bottom-4 w-[min(30rem,calc(100vw-2rem))] max-h-[60vh] overflow-y-auto">
          {note(selected)}
        </aside>
      )}
    </div>
  );
}
