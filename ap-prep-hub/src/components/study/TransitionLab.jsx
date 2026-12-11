import React, { useState } from 'react';

// One body paragraph with the transitions left out. Pick a transition for each
// gap and see whether it tells the reader the true relationship between the
// sentences (REO-1.M, REO-1.P–Q, skills 5.B, 6.B).
export const SENTENCES = [
  { role: 'Claim', text: 'Planting street trees is one of the cheapest ways Millbrook can cool its hottest neighborhoods.' },
  { role: 'Evidence', text: 'the city\'s own heat map shows the Eastside, which has almost no trees, running 7 degrees hotter than leafy Northgate on summer afternoons.' },
  { role: 'Evidence', text: 'a young street tree costs about $300 to plant, far less than running a cooling center for one summer.' },
  { role: 'Concession', text: 'a new tree takes years to grow, and it shades little at first.' },
  { role: 'Commentary', text: 'the city should start planting now, because every year it waits is another year before the Eastside has shade.' },
];

export const OPTIONS = ['No transition', 'For example,', 'In addition,', 'However,', 'Therefore,', 'In other words,'];

// GAPS[i] sits before SENTENCES[i + 1]. grade: 0 misleads, 1 works, 2 guides. One [grade, why] per option.
export const GAPS = [
  {
    relation: 'support: evidence for the claim',
    options: [
      [1, 'A reader can work out that this is evidence, but nothing says so.'],
      [2, 'It tells the reader the heat map is evidence for the claim.'],
      [0, '"In addition" adds a second point, but nothing has been supported yet.'],
      [0, '"However" promises a contrast, but the heat map supports the claim.'],
      [0, '"Therefore" says the heat map follows from the claim. It is the other way round: the evidence supports the claim.'],
      [0, 'The heat map is evidence, not the claim restated.'],
    ],
  },
  {
    relation: 'addition: a second, separate reason',
    options: [
      [1, 'It works, but the jump from heat to cost is abrupt.'],
      [0, 'The cost is not an example of the heat map; it is a separate reason.'],
      [2, 'It marks the cost as a second reason for the same claim.'],
      [0, 'Cost does not contradict the heat map; both support planting.'],
      [0, 'A low price does not follow from a hotter Eastside.'],
      [0, 'Cost is a new idea, not the heat map restated.'],
    ],
  },
  {
    relation: 'contrast: the writer concedes a limit',
    options: [
      [0, 'With no signal, the drawback reads like more support, or like the writer contradicting themselves.'],
      [0, 'Slow growth is not an example of low cost.'],
      [0, '"In addition" files a drawback under support.'],
      [2, 'It signals a turn: the writer is conceding a real limit.'],
      [0, 'Slow growth is not a result of low cost.'],
      [0, 'Slow growth is a new idea, not the cost restated.'],
    ],
  },
  {
    relation: 'result: the concession becomes a reason to act',
    options: [
      [1, 'It works, since "because every year it waits" answers the concession, but the turn back is unmarked.'],
      [0, 'Planting now is not an example of slow growth.'],
      [0, 'It treats the conclusion as one more point and ignores the concession it answers.'],
      [1, 'It turns back from the concession, but does not show that planting now follows from it.'],
      [2, 'Slow growth is the very reason to start now, so "therefore" turns the concession into support.'],
      [0, 'This is a conclusion, not the concession restated.'],
    ],
  },
];

const cap = (t) => t[0].toUpperCase() + t.slice(1);

/**
 * Score a choice of transitions, one option index per gap. Exported for tests.
 * @param {number[]} picks option index for each gap
 */
export function scoreTransitions(picks) {
  const gaps = picks.map((p, i) => {
    const [grade, why] = GAPS[i].options[p];
    return { grade, why, word: p === 0 ? '' : OPTIONS[p] };
  });
  const score = gaps.reduce((t, g) => t + g.grade, 0);
  const misleads = gaps.filter((g) => g.grade === 0).length;
  let level;
  if (score === 8) level = 'Every link is signposted: the reader always knows how the next sentence relates to the last.';
  else if (misleads > 0) level = `${misleads === 1 ? 'One transition misleads' : `${misleads} transitions mislead`}: a transition announces a relationship, so the wrong one sends the reader the wrong way.`;
  else level = 'Coherent, but some links are unmarked or only half right.';
  const text = SENTENCES.map((s, i) => {
    if (i === 0) return s.text;
    const w = gaps[i - 1].word;
    return w ? `${w} ${s.text}` : cap(s.text);
  });
  return { score, misleads, level, gaps, text };
}

const btn = 'px-2.5 py-1 rounded border text-body-sm text-left';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';
const GRADE = ['Misleads', 'Works', 'Guides'];
const TONE = ['text-warning-400', 'text-info-400', 'text-success-400'];

export default function TransitionLab() {
  const [picks, setPicks] = useState([0, 0, 0, 0]);
  const r = scoreTransitions(picks);
  const set = (i, k) => setPicks((p) => p.map((x, j) => (j === i ? k : x)));

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Transitions</p>
      <ol className="rounded border border-border bg-base-900 p-3 mb-3 space-y-3">
        {SENTENCES.map((sn, i) => {
          const g = i > 0 ? r.gaps[i - 1] : null;
          return (
            <li key={sn.text}>
              {g && (
                <div className="flex flex-wrap gap-1.5 mb-1.5" role="radiogroup" aria-label={`Transition before sentence ${i + 1}`}>
                  {OPTIONS.map((x, k) => (
                    <button key={x} type="button" role="radio" aria-checked={picks[i - 1] === k} onClick={() => set(i - 1, k)} className={`${btn} ${picks[i - 1] === k ? on : off}`}>{x}</button>
                  ))}
                </div>
              )}
              <p className="text-body-sm text-content-primary">
                <span className="text-caption text-content-muted mr-1.5">{i + 1}. {sn.role}</span>
                {g && g.word ? <><span className={`font-semibold ${TONE[g.grade]}`}>{g.word}</span>{r.text[i].slice(g.word.length)}</> : r.text[i]}
              </p>
              {g && <p className="text-caption mt-0.5"><span className={TONE[g.grade]}>{GRADE[g.grade]}.</span> <span className="text-content-muted">{g.why}</span></p>}
            </li>
          );
        })}
      </ol>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between gap-3 text-body-sm text-content-secondary mb-1">
          <span>How well the transitions guide the reader</span>
          <span className="font-semibold text-content-primary whitespace-nowrap">{r.score} of 8</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className={`h-full ${r.score === 8 ? 'bg-success-500' : r.misleads ? 'bg-warning-500' : 'bg-info-500'}`} style={{ width: `${r.score * 12.5}%` }} />
        </div>
        <p className="text-body-sm text-content-primary font-semibold">{r.level}</p>
      </div>
      <p className="text-caption text-content-muted mt-2">A transition names a relationship. It cannot create one that isn't there.</p>
    </div>
  );
}
