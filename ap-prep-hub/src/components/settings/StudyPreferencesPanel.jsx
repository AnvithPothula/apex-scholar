import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '../ui/UIComponents';
import CustomDropdown from '../ui/CustomDropdown';
import { setUserTimezonePreference } from '../../utils/timezone';
import { PREFERENCE_BOUNDS } from '../../constants/studyPreferenceBounds';

/** "7 AM", "10 PM"; 24 is midnight. */
export const hourLabel = (h) => (h === 24 ? 'midnight' : new Date(2000, 0, 1, h).toLocaleTimeString([], { hour: 'numeric' }));
const hours = ([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const US_ZONES = [
  ['America/New_York', 'Eastern Time'],
  ['America/Chicago', 'Central Time'],
  ['America/Denver', 'Mountain Time'],
  ['America/Phoenix', 'Arizona Time'],
  ['America/Los_Angeles', 'Pacific Time'],
  ['America/Anchorage', 'Alaska Time'],
  ['Pacific/Honolulu', 'Hawaii Time'],
];

const INTENSITY = {
  light: 'Hard work in a short stretch of the morning.',
  moderate: 'Hard work through the morning.',
  intense: 'Hard work in the afternoon too.',
};

function Section({ id, title, hint, children }) {
  return (
    <section id={id} className="scroll-mt-32 lg:scroll-mt-20 border-t border-border-subtle pt-5 first:border-0 first:pt-0">
      <h3 className="text-h4 font-display text-content-primary">{title}</h3>
      {hint && <p className="text-sm text-content-muted mt-0.5">{hint}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-content-secondary mb-2">{label}</label>
      {children}
    </div>
  );
}

/** One choice from a short list, as a row of buttons (keyboard: Tab + Enter/Space). */
function Segmented({ label, options, value, onChange, format = String }) {
  const list = options.includes(value) ? options : [...options, value].sort((a, b) => a - b);
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {list.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={`min-w-[3.5rem] rounded-lg border px-3 py-2 text-sm transition-colors ${o === value
            ? 'border-primary-500 bg-primary-500/15 text-content-primary font-medium'
            : 'border-border bg-base-800 text-content-secondary hover:border-border-strong hover:text-content-primary'}`}
        >
          {format(o)}
        </button>
      ))}
    </div>
  );
}

function Switch({ id, checked, onChange, label, desc }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="text-sm font-medium text-content-primary cursor-pointer">{label}</label>
        {desc && <p className="text-sm text-content-muted">{desc}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full p-0 transition-colors ${checked ? 'bg-primary-500' : 'bg-base-700 border border-border-strong'}`}
      >
        <span className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-content-primary shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  );
}

export default function StudyPreferencesPanel({ prefs, setPrefs, onRevert }) {
  const set = (patch) => setPrefs({ ...prefs, ...patch });
  const [minH, maxH] = PREFERENCE_BOUNDS.maxStudyHoursPerDay;
  const { studyStartTime: start, studyEndTime: end, maxStudyHoursPerDay: daily } = prefs;
  const weekends = prefs.weekendStudy !== false;

  const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const zones = US_ZONES.map(([value, label]) => ({ value, label }));
  for (const z of [detected, prefs.timezone]) {
    if (z && !zones.some((o) => o.value === z)) zones.push({ value: z, label: z.replace(/_/g, ' ') });
  }

  return (
    <div className="space-y-6">
      <p className="rounded-lg bg-base-800 px-4 py-3 text-sm text-content-secondary">
        The scheduler plans up to <strong className="text-content-primary">{daily} hours a day</strong> between{' '}
        <strong className="text-content-primary">{hourLabel(start)}</strong> and{' '}
        <strong className="text-content-primary">{hourLabel(end)}</strong>
        {weekends ? ', weekends included' : ', on weekdays only'}, in{' '}
        <strong className="text-content-primary">{prefs.sessionLength}-minute</strong> sessions with{' '}
        {prefs.breakLength}-minute breaks.
      </p>

      <Section id="settings-study-daily" title="Your study day" hint="When the scheduler may put study sessions.">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Earliest start" htmlFor="studyStartTime">
            <CustomDropdown
              options={hours(PREFERENCE_BOUNDS.studyStartTime).map((h) => ({ value: h, label: hourLabel(h) }))}
              value={start}
              onChange={(v) => set({ studyStartTime: v })}
            />
          </Field>
          <Field label="Latest end" htmlFor="studyEndTime">
            <CustomDropdown
              options={hours(PREFERENCE_BOUNDS.studyEndTime).map((h) => ({ value: h, label: hourLabel(h) }))}
              value={end}
              onChange={(v) => set({ studyEndTime: v })}
            />
          </Field>
        </div>
        <Field label="Most study time in one day">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" aria-label="Less time per day" disabled={daily <= minH} onClick={() => set({ maxStudyHoursPerDay: daily - 1 })}>
              <Minus className="w-4 h-4" strokeWidth={1.5} />
            </Button>
            <output aria-live="polite" className="min-w-[5.5rem] text-center text-h4 font-display text-content-primary tabular-nums">
              {daily} hours
            </output>
            <Button variant="outline" size="sm" aria-label="More time per day" disabled={daily >= maxH} onClick={() => set({ maxStudyHoursPerDay: daily + 1 })}>
              <Plus className="w-4 h-4" strokeWidth={1.5} />
            </Button>
          </div>
        </Field>
        <Switch
          id="weekendStudy"
          checked={weekends}
          onChange={(v) => set({ weekendStudy: v })}
          label="Study on weekends"
          desc="Turn off to keep Saturdays and Sundays free."
        />
        <p className="text-sm text-content-muted">
          School, practice and sleep go in <a href="#settings-blackout" className="text-primary-400 hover:underline">Blocked times</a> below.
        </p>
      </Section>

      <Section id="settings-study-session" title="Sessions" hint="How long you study before a break.">
        <Field label="Session length">
          <Segmented label="Session length" options={[25, 30, 45, 50, 60, 90]} value={prefs.sessionLength} onChange={(v) => set({ sessionLength: v })} format={(m) => `${m} min`} />
        </Field>
        <Field label="Break between sessions">
          <Segmented label="Break between sessions" options={[5, 10, 15, 20]} value={prefs.breakLength} onChange={(v) => set({ breakLength: v })} format={(m) => `${m} min`} />
        </Field>
      </Section>

      <Section id="settings-study-learning" title="Focus" hint="Where the scheduler puts your hardest work.">
        <Field label="Study intensity">
          <Segmented
            label="Study intensity"
            options={['light', 'moderate', 'intense']}
            value={prefs.studyIntensity || 'moderate'}
            onChange={(v) => set({ studyIntensity: v })}
            format={(v) => v[0].toUpperCase() + v.slice(1)}
          />
          <p className="mt-2 text-sm text-content-muted">{INTENSITY[prefs.studyIntensity] || INTENSITY.moderate}</p>
        </Field>
        <Switch
          id="preferMorningStudy"
          checked={prefs.preferMorningStudy !== false}
          onChange={(v) => set({ preferMorningStudy: v })}
          label="Prefer mornings"
          desc="Hard work goes between 8 AM and noon when you're free then."
        />
        <Switch
          id="avoidPostLunchDip"
          checked={prefs.avoidPostLunchDip !== false}
          onChange={(v) => set({ avoidPostLunchDip: v })}
          label="Go easy after lunch"
          desc="Lighter work from 1 to 3 PM, when most people's focus dips."
        />
        <Field label="Time zone" htmlFor="timezone">
          <CustomDropdown
            options={zones}
            value={prefs.timezone}
            onChange={(v) => { set({ timezone: v }); setUserTimezonePreference(v); }}
            placeholder="Choose your time zone"
          />
        </Field>
      </Section>

      <div className="flex justify-end border-t border-border-subtle pt-4">
        <Button variant="ghost" onClick={onRevert} className="text-content-secondary hover:text-content-primary">
          Reset to defaults
        </Button>
      </div>
    </div>
  );
}
