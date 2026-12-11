import React, { useState } from 'react';

// William Carlos Williams, "The Red Wheelbarrow" (1923), public domain in the US.
export const WORDS = ['so', 'much', 'depends', 'upon', 'a', 'red', 'wheel', 'barrow', 'glazed', 'with', 'rain', 'water', 'beside', 'the', 'white', 'chickens'];
const GAPS = WORDS.length - 1;
// Gap i sits after WORDS[i]: 0 = no break, 1 = line break, 2 = stanza break.
const fill = (fn) => Array.from({ length: GAPS }, (_, i) => fn(i));
export const PRESETS = {
  williams: { label: "Williams's breaks", breaks: fill((i) => ({ 2: 1, 3: 2, 6: 1, 7: 2, 10: 1, 11: 2, 14: 1 }[i] || 0)) },
  prose: { label: 'No breaks', breaks: fill(() => 0) },
  single: { label: 'One word per line', breaks: fill(() => 1) },
};
const COMPOUNDS = [[6, 'wheelbarrow'], [10, 'rainwater']];

/** Lays the words out as stanzas of lines and describes the result. Exported for tests. */
export function analyze(breaks) {
  const stanzas = [[[]]];
  WORDS.forEach((w, i) => {
    stanzas.at(-1).at(-1).push(w);
    if (i === GAPS) return;
    if (breaks[i] === 2) stanzas.push([[]]);
    else if (breaks[i] === 1) stanzas.at(-1).push([]);
  });
  const lines = stanzas.flat();
  return {
    stanzas,
    lineCount: lines.length,
    stanzaCount: stanzas.length,
    endWords: lines.map((l) => l.at(-1)),
    oneWordLines: lines.filter((l) => l.length === 1).map((l) => l[0]),
    split: COMPOUNDS.filter(([gap]) => breaks[gap]).map(([, word]) => word),
    shape: stanzas.map((s) => s.map((l) => l.length).join('+')).join(' | '),
  };
}

const MARK = ['·', '↵', '¶'];
const KIND = ['no break', 'line break', 'stanza break'];
const btn = 'px-3 py-1.5 rounded border text-body-sm';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';

export default function LineBreakLab() {
  const [breaks, setBreaks] = useState(PRESETS.williams.breaks);
  const a = analyze(breaks);
  const preset = Object.keys(PRESETS).find((k) => PRESETS[k].breaks.every((b, i) => b === breaks[i]));
  const cycle = (i) => setBreaks(breaks.map((b, j) => (j === i ? (b + 1) % 3 : b)));
  const lastLine = a.stanzas.flat().length - 1;
  let n = -1;

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Line and stanza breaks</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(PRESETS).map(([k, p]) => (
          <button key={k} type="button" aria-pressed={preset === k} onClick={() => setBreaks(p.breaks)}
            className={`${btn} ${preset === k ? on : off}`}>{p.label}</button>
        ))}
      </div>

      <div className="rounded border border-border bg-base-900 px-4 py-3 mb-1 font-serif text-body text-content-primary" aria-live="polite">
        {a.stanzas.map((s, si) => (
          <div key={si} className={si ? 'mt-4' : ''}>
            {s.map((l) => {
              n += 1;
              return (
                <p key={n} className="leading-snug">
                  {l.slice(0, -1).join(' ')}{l.length > 1 ? ' ' : ''}
                  <span className={n === lastLine ? '' : 'text-primary-400 font-semibold'}>{l.at(-1)}</span>
                </p>
              );
            })}
          </div>
        ))}
      </div>
      <p className="text-caption text-content-muted mb-4">William Carlos Williams, "The Red Wheelbarrow" (1923). Highlighted: the word before each break.</p>

      <p className="text-body-sm text-content-secondary mb-2">Tap a mark between words to change it: {MARK.map((m, i) => `${m} ${KIND[i]}`).join(', ')}.</p>
      <div className="flex flex-wrap items-center gap-y-2 mb-4">
        {WORDS.map((w, i) => (
          <span key={i} className="inline-flex items-center whitespace-nowrap">
            <span className="font-serif text-body text-content-primary">{w}</span>
            {i < GAPS && (
              <button type="button" onClick={() => cycle(i)} aria-label={`After "${w}": ${KIND[breaks[i]]}`}
                className={`mx-1 min-w-[1.75rem] h-7 rounded border text-body-sm ${breaks[i] ? on : off}`}>{MARK[breaks[i]]}</button>
            )}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded bg-base-800 p-2 text-center">
          <p className="text-caption text-content-muted">Lines</p>
          <p className="font-mono text-h4 text-content-primary">{a.lineCount}</p>
        </div>
        <div className="rounded bg-base-800 p-2 text-center">
          <p className="text-caption text-content-muted">Stanzas</p>
          <p className="font-mono text-h4 text-content-primary">{a.stanzaCount}</p>
        </div>
      </div>
      <ul className="list-disc pl-5 space-y-1 text-body-sm text-content-secondary">
        <li>Words per line, by stanza: <span className="font-mono">{a.shape}</span></li>
        {a.lineCount === 1
          ? <li>As one line it reads like a plain sentence: nothing slows you down and no word stands alone.</li>
          : <li>{a.lineCount - 1} pause{a.lineCount > 2 ? 's' : ''} at line ends, each landing on the word before it.</li>}
        {a.oneWordLines.length > 0 && a.oneWordLines.length < WORDS.length && (
          <li>Alone on a line: {a.oneWordLines.map((w) => `"${w}"`).join(', ')}. A word by itself gets a whole line's attention.</li>
        )}
        {a.oneWordLines.length === WORDS.length && <li>With every word alone, nothing stands out, because everything does.</li>}
        {a.split.length > 0 && (
          <li>Split across a break: {a.split.map((w) => `"${w}"`).join(' and ')}. You see the thing in parts before you see it whole.</li>
        )}
        {preset === 'williams' && <li>Every stanza has the same shape, three words then one, like a row of small, identical pictures.</li>}
      </ul>
    </div>
  );
}
