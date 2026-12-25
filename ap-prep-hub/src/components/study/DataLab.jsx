import React, { useState } from 'react';
import { SimTitle } from './plot';

/** Twelve survey responses typed into open fields: favorite lunch side and hours slept last night. */
export const SURVEY = [
  { grade: 9, snack: 'Chips', sleep: '8' },
  { grade: 9, snack: 'chips ', sleep: '7' },
  { grade: 10, snack: 'Fruit', sleep: '9' },
  { grade: 10, snack: 'CHIPS', sleep: '' },
  { grade: 11, snack: 'Pretzels', sleep: '6' },
  { grade: 11, snack: 'fruit', sleep: '7' },
  { grade: 12, snack: 'Choc. chip cookie', sleep: '5' },
  { grade: 12, snack: 'Chocolate chip cookie', sleep: '6' },
  { grade: 9, snack: 'Fruit ', sleep: '30' },
  { grade: 11, snack: 'pretzels', sleep: '7' },
  { grade: 12, snack: 'Chips', sleep: '8' },
  { grade: 10, snack: '', sleep: '7' },
];

/** Cleaning: same meaning, one spelling (trim, one capitalization, expand "Choc."). Exported for tests. */
export function cleanSnack(s) {
  const t = s.trim().toLowerCase().replace(/^choc\. /, 'chocolate ');
  return t && t[0].toUpperCase() + t.slice(1);
}

const isIncomplete = (r) => r.snack.trim() === '' || r.sleep.trim() === '';
const isInvalid = (r) => !isIncomplete(r) && !(Number(r.sleep) >= 0 && Number(r.sleep) <= 24);

/**
 * Filters (grade), optionally cleans and drops bad rows, then combines:
 * counts per snack (for the chart) and the average hours of sleep over the
 * rows that have a number. Exported for tests.
 */
export function analyze(rows, { clean, dropBad, grade }) {
  const inGrade = rows.filter((r) => grade === 'all' || r.grade === grade);
  const used = dropBad ? inGrade.filter((r) => !isIncomplete(r) && !isInvalid(r)) : inGrade;
  const counts = new Map();
  used.forEach((r) => {
    const label = (clean ? cleanSnack(r.snack) : r.snack) || '(blank)';
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  const hours = used.map((r) => r.sleep.trim()).filter((s) => s !== '').map(Number);
  return {
    bars: [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    avgSleep: hours.length ? Math.round((hours.reduce((a, b) => a + b, 0) / hours.length) * 10) / 10 : null,
    used: used.length,
    total: inGrade.length,
    incomplete: inGrade.filter(isIncomplete).length,
    invalid: inGrade.filter(isInvalid).length,
  };
}

const BAR_H = 22;

/**
 * Processing a messy data set (CSP topics 2.3–2.4): clean inconsistent
 * entries, drop incomplete and invalid rows, filter by grade, and watch the
 * chart and the average change.
 */
export default function DataLab() {
  const [clean, setClean] = useState(false);
  const [dropBad, setDropBad] = useState(false);
  const [grade, setGrade] = useState('all');
  const a = analyze(SURVEY, { clean, dropBad, grade });
  const max = Math.max(1, ...a.bars.map((b) => b.count));
  const H = a.bars.length * BAR_H + 4;
  const check = (label, value, set) => (
    <label className="flex items-center gap-2 text-body-sm text-content-primary">
      <input type="checkbox" checked={value} onChange={(e) => set(e.target.checked)} className="accent-primary-500 w-4 h-4" />{label}
    </label>
  );

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>Processing data</SimTitle>
      <p className="text-body-sm text-content-secondary mb-3">
        12 students typed their favorite lunch side and the hours they slept last night into open text boxes.
      </p>
      <div className="space-y-2 mb-3">
        {check('Clean the snack names (same meaning, one spelling)', clean, setClean)}
        {check('Remove incomplete and invalid responses', dropBad, setDropBad)}
        <label className="flex flex-wrap items-center gap-2 text-body-sm text-content-primary">Filter: grade
          <select value={grade} onChange={(e) => setGrade(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-base-800 border border-border-strong rounded px-2 py-1 text-content-primary" aria-label="Grade filter">
            <option value="all">All grades</option>
            {[9, 10, 11, 12].map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
      </div>

      <svg viewBox={`0 0 320 ${H}`} className="w-full max-w-md block" role="img"
        aria-label={`Bar chart: ${a.bars.map((b) => `${b.label} ${b.count}`).join(', ')}`}>
        {a.bars.map((b, i) => (
          <g key={b.label} transform={`translate(0 ${i * BAR_H + 2})`}>
            <text x="150" y="14" textAnchor="end" className="fill-content-secondary" fontSize="11" style={{ whiteSpace: 'pre' }}>
              {clean || b.label === '(blank)' ? b.label : `"${b.label}"`}
            </text>
            <rect x="156" y="3" height="15" width={(b.count / max) * 140} rx="2" className="fill-primary-500" />
            <text x={160 + (b.count / max) * 140} y="14" className="fill-content-primary" fontSize="11">{b.count}</text>
          </g>
        ))}
      </svg>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-center text-body-sm" aria-live="polite">
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Responses used</dt><dd className="font-semibold tabular-nums text-content-primary">{a.used} of {a.total}</dd></div>
        <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Average sleep</dt><dd className="font-semibold tabular-nums text-content-primary">{a.avgSleep === null ? '—' : `${a.avgSleep} h`}</dd></div>
      </dl>
      <p className="mt-2 text-body-sm text-content-secondary" aria-live="polite">
        {a.incomplete} incomplete (a blank answer) and {a.invalid} invalid (more than 24 hours of sleep) {dropBad ? 'removed' : 'still counted'}.
      </p>
    </div>
  );
}
