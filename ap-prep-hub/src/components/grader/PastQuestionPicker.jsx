import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import CustomDropdown from '../ui/CustomDropdown';
import { pastExamsFor, examLabel, loadGuidelines } from '../../services/pastFrq';
import PART_TITLES from '../../data/pastFrqParts.json';

// Words the PDFs' kerning splits ("c alculate", "correc t"). A general rule would also
// glue maths ("each x", "g attains"), so these are listed as found.
const SPLITS = ['char ac teristic', 'd escribe s', 'De scrib e', 'P redict', 'i dentify', 'P ropose', 'D escribe',
  'c alculate', 'correctl y', 'labele d', 'St ate', 'w ould', 'explai n', 'maximize s', 'correc t', 'poin t']
  .map((w) => [new RegExp(`(^|[\\s(])${w}\\b`, 'g'), `$1${w.replace(/ /g, '')}`]);
// Rubric verbs ("Accurately describes ONE …") read as the task ("Describe ONE …").
const RUBRIC = /^(?:accurately |correctly )?(describes|uses|explains|identifies|attributes|justifies|compares|provides|supports|develops)\b/i;

/** PDF text repairs: kerning splits, spaced apostrophes and hyphens, rubric verbs. */
export const tidy = (s) => SPLITS.reduce((t, [re, w]) => t.replace(re, w), s)
  .replace(/(\w) ’ (?=s\b)/g, '$1’').replace(/(\w) ’ /g, '$1’ ')
  .replace(/(\w) - (?=\w)/g, '$1-').replace(/(\w) -(?=[a-z])/g, '$1-')
  .replace(RUBRIC, (m, v) => v[0].toUpperCase() + v.slice(1).toLowerCase().replace(/ies$/, 'y').replace(/s$/, ''))
  .trim();

// The part's first line, without its marker; "…" when the sentence runs on.
export const partSummary = (text) => {
  const t = tidy(text.replace(/^(\(\s*[a-hA-H]\s*\)|[Pp]art\s+[a-hA-H]|[A-H](?=[\s:.)]|$)|[Rr]ow\s+[a-eA-E])\s*[:.]?\s*/, '')
    .replace(/^(\(\s*i{1,3}v?\s*\)|i{1,3}v?\.)\s+/, '') // "(i) State …"
    .replace(/\s*[([]\s*0\s*[–-]*\s*\d+\s+points?\s*[)\]]/gi, '') // "Thesis (0–1 points)", "(01 points)"
    .replace(/\s+([,.;:])/g, '$1'))
    .replace(/\s+Point\s+[A-H]?\s?\d+\b.*$/, '').replace(/\s+\d+\s+points?\.?$/i, ''); // "… cells. Point A 1", "… 1 point."
  // Maths in the PDF comes out as stray symbols and single characters ("g x ′ ( ) = 1 +"):
  // keep the prose before the first of them, if enough of it is left to say something.
  const words = t.split(/\s+/);
  const cut = words.findIndex((w, i) => /^[()′≤≥<>−+]+[,.;:]?$/.test(w)
    || (w === '=' && !/^-?\d+(\.\d+)?[.,]?$/.test(words[i + 1] || '')) // "t = 0." is fine; "dx = 4sin" is not
    || [0, 1, 2].every((k) => words[i + k]?.replace(/:$/, '').length === 1));
  const kept = cut >= 0 ? words.slice(0, cut) : words;
  while (cut >= 0 && kept.length && kept[kept.length - 1].length <= 2) kept.pop(); // "that dt ( )": dt is maths too
  const s = kept.join(' ').replace(/[,;:]$/, '');
  if (!/\p{L}{3}/u.test(s)) return '';
  if (cut < 0 && /[.?:)]$/.test(s)) return s;
  // A short label ("Thesis/Claim") is complete; a line whose maths vanished ("It can be shown that") is not.
  const dangling = /\b(that|of|by|for|the|on|at|to|from|over|in|is|and|with|let|interval)$/i.test(s);
  if (cut < 0 && s.length < 40 && !dangling) return s;
  return kept.length >= 6 ? `${s}…` : '';
};

/**
 * Official question picker: year/set, then the question (by number), then its
 * parts, all ticked; untick a part to leave it out of the grade.
 */
export default function PastQuestionPicker({ subject, exam, setExam, questions, setQuestions, picked, setPicked, selectedParts, setSelectedParts }) {
  const exams = useMemo(() => pastExamsFor(subject), [subject]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // The error says "Try again", but picking the same year again changes no
  // state, so nothing re-ran. This counter is the retry.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setQuestions([]); setPicked(null); setError('');
    if (!exam?.sg) return undefined;
    let live = true;
    setLoading(true);
    loadGuidelines(exam.sg)
      .then((qs) => { if (live) setQuestions(qs); })
      .catch((e) => { if (live) setError(e.message); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [exam, attempt, setQuestions, setPicked]);

  // Hand-written subtitles where the guideline's first line is rubric, an answer or garbled maths.
  const titles = exam?.sg && picked != null
    ? PART_TITLES[exam.sg.split('/').pop().replace(/\.pdf$/, '')]?.[questions[picked]?.label.split(' · ')[0]] : null;

  if (!exams.length) {
    return <p className="text-sm text-content-muted">No past exams are listed for this subject yet. Choose "My own question" and paste the rubric if you have it.</p>;
  }
  return (
    <div className="space-y-3">
      <CustomDropdown
        options={exams.map((e, i) => ({ value: String(i), label: examLabel(e) }))}
        value={exam ? String(exams.indexOf(exam)) : ''}
        onChange={(v) => setExam(exams[Number(v)] || null)}
        placeholder="Exam year"
      />
      {loading && <p className="flex items-center gap-2 text-sm text-content-muted"><Loader2 className="w-4 h-4 animate-spin" /> Reading the official scoring guidelines…</p>}
      {error && (
        <p role="alert" className="text-sm text-error-400">
          {error}{' '}
          <button type="button" onClick={() => setAttempt((n) => n + 1)} className="underline font-medium">Try again</button>
        </p>
      )}
      {questions.length > 0 && (
        <CustomDropdown
          options={questions.map((q, i) => ({ value: String(i), label: `${q.label} (${q.points} pts)` }))}
          value={picked == null ? '' : String(picked)}
          onChange={(v) => {
            setPicked(Number(v));
            setSelectedParts?.((questions[Number(v)]?.parts || []).map((p) => p.id));
          }}
          placeholder="Question"
        />
      )}
      {picked != null && setSelectedParts && questions[picked]?.parts?.length > 0 && (
        <fieldset className="rounded-md border border-border p-3">
          <legend className="px-1 text-sm font-medium text-content-secondary">Parts to grade</legend>
          <div className="space-y-1.5">
            {questions[picked].parts.map((p) => { const sub = titles?.[p.id] ?? partSummary(p.text); return (
              <label key={p.id} className="flex items-start gap-2 text-sm text-content-secondary cursor-pointer">
                <input
                  type="checkbox"
                  aria-label={`Grade part ${p.label}`}
                  className="mt-1 accent-primary-500"
                  checked={(selectedParts || []).includes(p.id)}
                  onChange={(e) => setSelectedParts((cur) => (e.target.checked ? [...(cur || []), p.id] : (cur || []).filter((x) => x !== p.id)))}
                />
                <span>
                  <span className="font-medium text-content-primary">{p.label}</span>
                  {p.points ? <span className="text-content-muted"> · {p.points} pt{p.points === 1 ? '' : 's'}</span> : null}
                  {sub && <span className="block text-xs text-content-muted">{sub}</span>}
                </span>
              </label>
            ); })}
          </div>
          {(selectedParts || []).length === 0 && <p className="mt-2 text-xs text-warning-400">Pick at least one part.</p>}
        </fieldset>
      )}
      {exam && (
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {exam.frq && <a href={exam.frq} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary-400 hover:underline">Official questions (College Board) <ExternalLink className="w-3 h-3" /></a>}
          <a href={exam.sg} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary-400 hover:underline">Scoring guidelines <ExternalLink className="w-3 h-3" /></a>
        </p>
      )}
    </div>
  );
}

