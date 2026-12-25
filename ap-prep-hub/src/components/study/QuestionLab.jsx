import React, { useEffect, useState } from 'react';
import { SimCard, btn } from './plot';
import useReader from './useReader';

// Practice for the Project Q&A (AP world languages 5): the device's voice asks four questions, each with 40 seconds to
// answer. Nothing is recorded; the student checks each answer against rows A and B of the scoring guidelines. Original to Apex.
export const SECONDS = 40;
export const PLAN = [[0, 'Answer the question'], [8, 'Give an example with a name, a place or a number'], [28, 'Say what it means, or how it compares']];
/** The part of the plan at t seconds. */
export const part = (t) => PLAN.reduce((p, [from], i) => (t >= from ? i : p), 0);

export const CHECKS = ['I answered exactly what was asked', 'I described a product, a practice or a belief', 'I compared two cultures, or explained the belief behind a practice'];
/** Rows A and B of the guidelines from the ticks of all four answers: [[bool × 3] × 4] → points out of 2 and 2. */
export const score = (ticks) => {
  const n = ticks.filter((t) => t[0]).length;
  return { task: n >= 3 ? 2 : n ? 1 : 0, culture: ticks.some((t) => t[2]) ? 2 : ticks.some((t) => t[1]) ? 1 : 0 };
};

export const KINDS = ['Your research', 'Advice', 'Comparison', 'Reflection'];
export const ASKED = {
  es: { code: 'es-MX', name: 'Spanish', ask: ['¿Qué descubrió en su investigación que no esperaba?', '¿Qué consejo le daría a alguien que quiere saber más sobre este tema?', '¿En qué se parece o se diferencia esto de lo que pasa en su propia comunidad?', '¿Por qué cree que esto es tan importante para la gente de ese lugar?'] },
  fr: { code: 'fr-FR', name: 'French', ask: ['Qu’avez-vous découvert dans vos recherches que vous n’attendiez pas\u00a0?', 'Que conseilleriez-vous à quelqu’un qui veut en savoir plus sur ce sujet\u00a0?', 'En quoi est-ce semblable ou différent dans votre propre communauté\u00a0?', 'À votre avis, pourquoi est-ce si important pour les habitants de cette région\u00a0?'] },
  de: { code: 'de-DE', name: 'German', ask: ['Was haben Sie bei Ihrer Recherche entdeckt, das Sie nicht erwartet hatten?', 'Was würden Sie jemandem raten, der mehr über dieses Thema erfahren möchte?', 'Was ist in Ihrer eigenen Umgebung ähnlich, und was ist anders?', 'Warum ist das Ihrer Meinung nach für die Menschen dort so wichtig?'] },
  it: { code: 'it-IT', name: 'Italian', ask: ['Che cosa ha scoperto nella Sua ricerca che non si aspettava?', 'Che cosa consiglierebbe a chi vuole saperne di più su questo argomento?', 'In che cosa è simile o diverso da quello che succede nella Sua comunità?', 'Secondo Lei, perché è così importante per le persone di quel posto?'] },
  zh: { code: 'zh-CN', name: 'Chinese', ask: ['您在研究中有什么没想到的发现？', '如果有人想多了解这个话题，您会给他什么建议？', '这和您自己的社区有什么相同或者不同的地方？', '您觉得这件事为什么对当地人那么重要？'] },
  ja: { code: 'ja-JP', name: 'Japanese', ask: ['調べていて、思っていたのと違ったことは何ですか。', 'このテーマについてもっと知りたい人に、どんなアドバイスをしますか。', 'あなたの地域と似ているところや、違うところはどこですか。', 'それは、そこに住む人々にとって、どうして大切なのだと思いますか。'] },
};

const EMPTY = ASKED.es.ask.map(() => CHECKS.map(() => false));

export default function QuestionLab({ preset }) {
  const { code, name, ask } = ASKED[preset] || ASKED.es;
  const [q, setQ] = useState(0);
  const [stage, setStage] = useState('ready'); // ready → asking → answering → check, and 'done' after the fourth
  const [left, setLeft] = useState(SECONDS);
  const [text, setText] = useState(false);
  const [ticks, setTicks] = useState(EMPTY);
  const { voice, play, stop } = useReader(code);

  useEffect(() => {
    if (stage !== 'answering') return undefined;
    const end = Date.now() + SECONDS * 1000; // by the clock, so a slow tab doesn't give extra time
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) setStage('check');
    }, 200);
    return () => clearInterval(id);
  }, [stage]);

  const answer = () => { setLeft(SECONDS); setStage('answering'); };
  const start = () => { if (!voice) { answer(); return; } setStage('asking'); play([ask[q]], { done: answer }); };
  const skip = () => { stop(); answer(); };
  const next = () => { setText(false); if (q === ask.length - 1) setStage('done'); else { setQ(q + 1); setStage('ready'); } };
  const again = () => { setQ(0); setTicks(EMPTY); setText(false); setStage('ready'); };
  const now = part(SECONDS - left);
  const { task, culture } = score(ticks);

  return (
    <SimCard title="Four questions, 40 seconds each">
      {stage === 'done' ? (
        <div aria-live="polite">
          <p className="mt-2 text-body text-content-primary">Task: {task} of 2 points. Culture: {culture} of 2 points.</p>
          <p className="mt-2 text-body-sm text-content-secondary">
            {task < 2 ? 'Answer at least three of the four questions fully for both task points. ' : ''}
            {culture < 2 ? 'Compare two cultures, or explain the belief behind a practice, in at least one answer. ' : ''}
            {task + culture === 4 ? 'The other 5 points are for language and fluency, so listen to yourself next time. ' : ''}
            This is your own check, not an official score.
          </p>
          <button type="button" onClick={again} className={`mt-4 ${btn(true)}`}>Start again</button>
        </div>
      ) : (
        <>
          <p className="text-body-sm text-content-secondary">Think of your project topic. Answer aloud, as on the exam. Nothing is recorded.</p>
          <p className="mt-3 text-body-sm font-semibold text-content-primary">Question {q + 1} of {ask.length}: {KINDS[q].toLowerCase()}</p>
          {(text || !voice || stage === 'check') && <p lang={code} className="mt-2 rounded bg-base-900 px-4 py-3 text-body text-content-primary">{ask[q]}</p>}
          {stage === 'answering' && (
            <div className="mt-4">
              <div className="flex items-baseline justify-between gap-3">
                <p aria-live="polite" className="text-body text-content-primary">{PLAN[now][1]}</p>
                <p role="timer" aria-label={`${left} seconds left`} className="shrink-0 text-h3 tabular-nums text-content-primary">{left} s</p>
              </div>
              <div aria-hidden="true" className="mt-2 flex h-2 gap-1">
                {PLAN.map(([from], i) => {
                  const to = PLAN[i + 1]?.[0] ?? SECONDS;
                  const done = Math.min(1, Math.max(0, (SECONDS - left - from) / (to - from)));
                  return <div key={from} className="rounded-sm bg-base-750 overflow-hidden" style={{ flexGrow: to - from, flexBasis: 0 }}><div className="h-full bg-primary-500" style={{ width: `${done * 100}%` }} /></div>;
                })}
              </div>
            </div>
          )}
          {stage === 'check' && (
            <fieldset className="mt-4 space-y-2">
              <legend className="mb-2 text-body-sm text-content-secondary">Be honest. What did your answer do?</legend>
              {CHECKS.map((c, i) => (
                <label key={c} className="flex items-start gap-2 text-body-sm text-content-primary">
                  <input type="checkbox" className="mt-1 accent-primary-500" checked={ticks[q][i]} onChange={() => setTicks((all) => all.map((t, j) => (j === q ? t.map((x, k) => (k === i ? !x : x)) : t)))} />
                  {c}
                </label>
              ))}
            </fieldset>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {stage === 'ready' && <button type="button" onClick={start} className={btn(true)}>{voice ? 'Ask me the question' : 'Start 40 seconds'}</button>}
            {stage === 'asking' && <button type="button" onClick={skip} className={btn(true)}>Start answering</button>}
            {stage === 'answering' && <button type="button" onClick={() => setStage('check')} className={btn(true)}>I’m finished</button>}
            {stage === 'check' && <button type="button" onClick={next} className={btn(true)}>{q === ask.length - 1 ? 'See my points' : 'Next question'}</button>}
            {voice && stage !== 'check' && <button type="button" aria-pressed={text} onClick={() => setText((x) => !x)} className={btn(text)}>{text ? 'Hide the question' : 'Show the question'}</button>}
          </div>
          {!voice && stage === 'ready' && <p className="mt-3 text-body-sm text-content-muted">This device has no {name} voice, so read the question instead.</p>}
        </>
      )}
    </SimCard>
  );
}
