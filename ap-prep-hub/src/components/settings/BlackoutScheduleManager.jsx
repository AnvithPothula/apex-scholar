import React from 'react';
import { Button, Input } from '../ui/UIComponents';
import { Plus, X, Check, Moon } from 'lucide-react';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const WEEKDAYS = DAYS.slice(0, 5);

// One click adds the block to every day it covers (school is Mon–Fri, so
// adding it day by day took five trips through a hover menu).
const PRESETS = [
  { name: 'School', range: '08:00-15:00', days: WEEKDAYS, when: 'Weekdays' },
  { name: 'After-school activity', range: '15:00-17:00', days: WEEKDAYS, when: 'Weekdays' },
  { name: 'Dinner', range: '18:00-19:00', days: DAYS, when: 'Every day' },
  { name: 'Sleep', range: '22:00-07:00', days: DAYS, when: 'Every day' },
];

const LEGACY_NAMES = { '22:00-07:00': 'Sleep', '23:00-06:00': 'Sleep', '08:00-15:00': 'School', '07:00-16:00': 'School' };
// Old saves are plain "HH:MM-HH:MM" strings.
const toItem = (item) => (typeof item === 'string'
  ? { range: item, name: LEGACY_NAMES[item] || 'Busy' }
  : { ...item, range: item.range || '16:00-17:00', name: item.name ?? 'Busy' });

const toMinutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const label = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
};

/** Where a range sits on a 24-hour bar, as [startMin, endMin] pieces; overnight ranges split at midnight. */
export function segments(range) {
  const [s, e] = range.split('-').map(toMinutes);
  if (Number.isNaN(s) || Number.isNaN(e) || s === e) return [];
  return e > s ? [[s, e]] : [[s, 1440], [0, e]].filter(([a, b]) => b > a);
}

/**
 * Study minutes left between startH and endH once blocked times are taken out.
 * Both halves of an overnight block count on the same day, as the scheduler
 * applies them (a nightly 10 PM–7 AM block covers that day's early morning too).
 */
export function freeMinutes(items, startH, endH) {
  const lo = startH * 60, hi = endH * 60;
  const cuts = items.flatMap((it) => segments(it.range))
    .map(([a, b]) => [Math.max(a, lo), Math.min(b, hi)])
    .filter(([a, b]) => b > a)
    .sort((x, y) => x[0] - y[0]);
  let covered = 0, cur = null;
  for (const [a, b] of cuts) {
    if (cur && a <= cur[1]) cur[1] = Math.max(cur[1], b);
    else { if (cur) covered += cur[1] - cur[0]; cur = [a, b]; }
  }
  if (cur) covered += cur[1] - cur[0];
  return Math.max(0, hi - lo - covered);
}

const pct = (min) => `${(min / 1440) * 100}%`;
const hoursText = (min) => `${+(min / 60).toFixed(1)} h`;

function DayBar({ items, study }) {
  return (
    <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-base-800" aria-hidden="true">
      {study && (
        <span className="absolute top-0 h-full bg-primary-500/30" style={{ left: pct(study.start * 60), width: pct((study.end - study.start) * 60) }} />
      )}
      {[6, 12, 18].map((h) => (
        <span key={h} className="absolute top-0 h-full w-px bg-border" style={{ left: `${(h / 24) * 100}%` }} />
      ))}
      {items.flatMap((it, i) => segments(it.range).map(([a, b], j) => (
        <span
          key={`${i}-${j}`}
          className="absolute top-0 h-full bg-warning-500/80"
          style={{ left: `${(a / 1440) * 100}%`, width: `${((b - a) / 1440) * 100}%` }}
        />
      )))}
    </div>
  );
}

export default function BlackoutScheduleManager({
  blackoutDates = {},
  setBlackoutDates,
  studyWindow = { start: 7, end: 22 },
  dailyHours = null,
  weekendStudy = true,
}) {
  const schedule = blackoutDates || {};
  const itemsOf = (day) => (schedule[day] || []).map(toItem);
  const setDay = (day, items) => setBlackoutDates({ ...schedule, [day]: items });

  const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const hasPreset = (p, day) => itemsOf(day).some((it) => it.range === p.range);
  const addPreset = (p) => {
    const next = { ...schedule };
    for (const day of p.days) {
      if (!hasPreset(p, day)) next[day] = [...itemsOf(day), { range: p.range, name: p.name, id: newId() }];
    }
    setBlackoutDates(next);
  };

  // Copy one day's blocks onto the other weekdays, skipping times they already have.
  const otherWeekdays = (day) => WEEKDAYS.filter((d) => d !== day);
  const canCopy = (day) => WEEKDAYS.includes(day) && itemsOf(day).length > 0
    && otherWeekdays(day).some((d) => itemsOf(day).some((it) => !itemsOf(d).some((x) => x.range === it.range)));
  const copyToWeekdays = (day) => {
    const next = { ...schedule };
    for (const d of otherWeekdays(day)) {
      const have = itemsOf(d);
      const add = itemsOf(day).filter((it) => !have.some((x) => x.range === it.range));
      next[d] = [...have, ...add.map((it) => ({ range: it.range, name: it.name, id: newId() }))];
    }
    setBlackoutDates(next);
  };

  const update = (day, index, patch) => setDay(day, itemsOf(day).map((it, i) => (i === index ? { ...it, ...patch } : it)));
  const setTime = (day, index, part, value) => {
    if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(value)) return; // a cleared field keeps the old time
    const [start, end] = itemsOf(day)[index].range.split('-');
    update(day, index, { range: part === 'start' ? `${value}-${end}` : `${start}-${value}` });
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-label text-content-muted mb-2">Quick add</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const added = p.days.every((d) => hasPreset(p, d));
            const [s, e] = p.range.split('-');
            return (
              <button
                key={p.name}
                type="button"
                disabled={added}
                onClick={() => addPreset(p)}
                className="inline-flex items-center gap-2 rounded-2xl border border-border bg-base-800 px-3 py-1.5 text-sm text-left transition-colors hover:border-primary-500/60 hover:bg-base-750 disabled:cursor-default disabled:opacity-60 disabled:hover:border-border disabled:hover:bg-base-800"
              >
                {added
                  ? <Check className="w-4 h-4 text-success-400" strokeWidth={2} />
                  : <Plus className="w-4 h-4 text-primary-400" strokeWidth={2} />}
                <span>
                  <span className="font-medium text-content-primary">{p.name}</span>{' '}
                  <span className="text-content-muted">{label(s)}–{label(e)} · {p.when}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border border-border divide-y divide-border-subtle">
        <div className="hidden sm:flex items-center gap-3 px-4 pt-3 pb-1 text-caption text-content-muted">
          <span className="w-24 shrink-0" />
          <div className="relative flex-1 h-4">
            {['12 AM', '6 AM', '12 PM', '6 PM'].map((t, i) => (
              <span key={t} className="absolute -translate-x-1/2 first:translate-x-0" style={{ left: `${i * 25}%` }}>{t}</span>
            ))}
          </div>
          <span className="w-[4.5rem] shrink-0" />
        </div>
        <div className="flex items-center gap-4 px-4 pt-2 pb-1 sm:pt-0 text-caption text-content-muted">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm bg-primary-500/30" /> Study hours</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm bg-warning-500/80" /> Blocked</span>
        </div>

        {DAYS.map((day) => {
          const items = itemsOf(day);
          const studyDay = weekendStudy || WEEKDAYS.includes(day);
          const free = freeMinutes(items, studyWindow.start, studyWindow.end);
          const short = studyDay && dailyHours && free < dailyHours * 60;
          return (
            <div key={day} className="px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-24 shrink-0 leading-tight">
                  <span className="block font-medium capitalize text-content-primary">{day}</span>
                  <span
                    className={`text-caption ${short ? 'text-warning-400' : 'text-content-muted'}`}
                    title={short ? `Less than your ${dailyHours}-hour daily limit` : undefined}
                  >
                    {studyDay ? `${hoursText(free)} free` : 'No study'}
                  </span>
                </div>
                <DayBar items={items} study={studyDay ? studyWindow : null} />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDay(day, [...items, { range: '16:00-17:00', name: 'Busy', id: newId() }])}
                  aria-label={`Add a blocked time on ${day}`}
                  className="w-[4.5rem] shrink-0 text-content-secondary hover:text-content-primary"
                >
                  <Plus className="w-4 h-4 mr-1" strokeWidth={1.5} /> Add
                </Button>
              </div>

              {items.map((it, index) => {
                const [start, end] = it.range.split('-');
                const overnight = toMinutes(end) < toMinutes(start);
                return (
                  // Index keys: old string items have no id, and a random one remounted the inputs on every keystroke.
                  <div key={`${day}-${index}`} className="mt-3 sm:mt-2 grid grid-cols-[1fr_auto] items-center gap-2 sm:ml-[6.75rem] sm:grid-cols-[minmax(8rem,1fr)_auto_auto]">
                    <Input
                      value={it.name}
                      onChange={(e) => update(day, index, { name: e.target.value })}
                      onBlur={(e) => update(day, index, { name: e.target.value.trim() || 'Busy' })}
                      onFocus={(e) => e.target.select()}
                      aria-label={`Name of blocked time on ${day}`}
                      className="h-9"
                    />
                    <div className="col-span-2 row-start-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:row-start-1 sm:col-start-2">
                      <Input type="time" value={start} onChange={(e) => setTime(day, index, 'start', e.target.value)} aria-label="Starts" className="h-9 w-[7.5rem]" />
                      <span className="text-content-muted">to</span>
                      <Input type="time" value={end} onChange={(e) => setTime(day, index, 'end', e.target.value)} aria-label="Ends" className="h-9 w-[7.5rem]" />
                      {/* Every row keeps the icon's space, so names line up. */}
                      {overnight ? (
                        <span title="Ends the next day" className="text-content-muted">
                          <Moon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                          <span className="sr-only">ends the next day</span>
                        </span>
                      ) : <span className="w-4" aria-hidden="true" />}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDay(day, items.filter((_, i) => i !== index))}
                      aria-label={`Remove ${it.name || 'blocked time'} on ${day}`}
                      className="text-content-muted hover:text-error-400"
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} />
                    </Button>
                  </div>
                );
              })}
              {canCopy(day) && (
                <button
                  type="button"
                  onClick={() => copyToWeekdays(day)}
                  className="mt-2 text-sm text-primary-400 hover:underline sm:ml-[6.75rem]"
                >
                  Copy to the other weekdays
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
