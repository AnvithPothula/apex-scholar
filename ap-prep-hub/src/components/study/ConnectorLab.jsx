import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

// A connecting word is a promise about the next sentence (1.B.4, 2.D.2). AP world languages 3. Original to Apex.
// Every language tells the same story, so the verdicts below are shared. Each second sentence has two forms: one for the
// first three connectors and one after the reason word (German word order and the Japanese ending からです change there).
export const KINDS = ['Result', 'Contrast', 'Addition', 'Reason'];
export const NEXT = ['It is full that day', 'Few people come', 'It has classes for children', 'The city pays for the tickets'];
export const TALKS = {
  es: { lang: 'es', first: 'El museo es gratis los domingos.', links: ['Por eso,', 'Sin embargo,', 'Además,', 'La razón es que'],
    next: [['ese día está lleno.'], ['va poca gente.'], ['ofrece talleres para niños.'], ['la ciudad paga las entradas.']] },
  fr: { lang: 'fr', first: 'Le musée est gratuit le dimanche.', links: ['C’est pourquoi', 'Pourtant,', 'De plus,', 'En effet,'],
    next: [['il est plein ce jour-là.'], ['il y a peu de visiteurs.'], ['il propose des ateliers pour les enfants.'], ['la ville paie les entrées.']] },
  de: { lang: 'de', first: 'Sonntags ist das Museum kostenlos.', links: ['Deshalb', 'Trotzdem', 'Außerdem', 'Denn'],
    next: [['ist es an diesem Tag voll.', 'es ist an diesem Tag voll.'], ['kommen nur wenige Besucher.', 'nur wenige Besucher kommen.'], ['gibt es Kurse für Kinder.', 'es gibt Kurse für Kinder.'], ['bezahlt die Stadt den Eintritt.', 'die Stadt bezahlt den Eintritt.']],
    note: 'After deshalb, trotzdem and außerdem the verb comes next. After denn the subject comes first.' },
  it: { lang: 'it', first: 'La domenica il museo è gratuito.', links: ['Per questo', 'Tuttavia,', 'Inoltre,', 'Infatti,'],
    next: [['quel giorno è pieno.'], ['ci va poca gente.'], ['offre laboratori per bambini.'], ['il Comune paga i biglietti.']] },
  zh: { lang: 'zh-Hans', first: '博物馆星期天免费。', links: ['所以', '可是', '而且', '这是因为'],
    next: [['那天人很多。'], ['去的人很少。'], ['那里还有儿童手工课。'], ['门票由市政府出钱。']] },
  ja: { lang: 'ja', first: '日曜日は、美術館が無料です。', links: ['だから、', 'しかし、', 'そのうえ、', 'これは、'],
    next: [['その日はとても混みます。', 'その日はとても混むからです。'], ['来る人は少ないです。', '来る人が少ないからです。'], ['子どものための教室もあります。', '子どものための教室もあるからです。'], ['市が入場料を払っています。', '市が入場料を払っているからです。']],
    note: 'A reason needs からです at the end of the sentence, not only a word at the start.' },
};
// VERDICTS[connector][second sentence]
export const VERDICTS = [
  [['fits', 'Free entry brings people in. The full museum is the result.'], ['odd', 'Free entry should bring more people, not fewer, so this isn’t a result.'], ['odd', 'Free entry doesn’t lead to classes for children.'], ['odd', 'This is backwards. The city’s money makes the entry free, not the other way round.']],
  [['odd', 'A full museum is what you expect when the entry is free. Nothing contrasts.'], ['fits', 'You expect a crowd when the entry is free. The small number is a surprise.'], ['odd', 'Free entry and classes are both good for visitors. Nothing contrasts.'], ['odd', 'The city’s money explains the free entry. It doesn’t go against it.']],
  [['weak', 'This is possible, but it only lists two facts. A result word would say that one leads to the other.'], ['odd', 'The first fact is a good sign and the second is a bad one, so “also” sounds strange.'], ['fits', 'This is a second good thing about the museum.'], ['weak', 'This is possible, but it only lists two facts. A reason word would say that one explains the other.']],
  [['odd', 'The crowd is what free entry leads to. It doesn’t explain why the entry is free.'], ['weak', 'This works, but it tells a different story: the museum is free because it needs more visitors.'], ['odd', 'The classes don’t explain why the entry is free.'], ['fits', 'The city’s money explains why the entry is free.']],
];
const SAY = { fits: ['It fits', 'text-success-400'], weak: ['Possible', 'text-warning-400'], odd: ['Sounds wrong', 'text-error-400'] };

/** The two sentences joined by connector `k`, as [first, connector, second]. Exported for tests. */
export const join = (id, k, n) => {
  const t = TALKS[id];
  return [t.first, t.links[k], (k === 3 && t.next[n][1]) || t.next[n][0]];
};

export default function ConnectorLab({ preset }) {
  const id = TALKS[preset] ? preset : 'es';
  const [k, setK] = useState(0);
  const [n, setN] = useState(1);
  const { lang, links, note } = TALKS[id];
  const [first, link, second] = join(id, k, n);
  const gap = /^(zh|ja)/.test(lang) ? '' : ' ';
  const [verdict, why] = VERDICTS[k][n];
  const [word, tone] = SAY[verdict];
  const row = (label, list, at, set, code) => (
    <div className="mt-3">
      <p className="mb-2 text-body-sm text-content-secondary">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label} lang={code}>
        {list.map((o, i) => <button key={o} type="button" role="radio" aria-checked={i === at} onClick={() => set(i)} className={btn(i === at)}>{o}</button>)}
      </div>
    </div>
  );
  return (
    <SimCard title="What does the connecting word promise?">
      <p className="text-body-sm text-content-secondary">A connector tells the reader what kind of sentence comes next. Change it, or change the second sentence, and see if the promise is kept.</p>
      {row('Connector', links.map((l) => l.replace(/[,、]$/, '')), k, setK, lang)}
      {row('Second sentence', NEXT, n, setN)}
      <p lang={lang} className="mt-4 rounded bg-base-900 px-4 py-4 text-body-lg text-content-primary">
        {first}{gap}<strong className="text-primary-400">{link}</strong>{gap}{second}
      </p>
      <Readout rows={[]}>
        <p><span className="font-semibold text-content-primary">{KINDS[k]}.</span> <span className={`font-semibold ${tone}`}>{word}.</span> {why}</p>
        {note && <p className="mt-2 text-content-muted">{note}</p>}
      </Readout>
    </SimCard>
  );
}
