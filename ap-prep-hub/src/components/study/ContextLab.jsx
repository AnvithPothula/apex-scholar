import React, { useState } from 'react';
import { SimCard, btn } from './plot';

// Work out an unknown word from the words around it (1.B.5): each clue rules meanings out. AP world languages 4. Original to Apex.
// Every language tells the same two stories, so the meanings and most clues are shared; only the word's own parts differ.
export const WORDS = [
  { meanings: ['A storm', 'A power cut', 'A street party', 'A phone repair'], answer: 1,
    clues: { dark: [[2], 'The whole neighborhood went dark. A street party has lights.'], fridge: [[2, 3], 'The refrigerators stopped working. A party or a phone repair doesn’t do that.'], calm: [[0], 'There was no rain and no wind, so it wasn’t a storm.'], word: [[0, 2]] } },
  { meanings: ['Glasses', 'Headphones', 'A phone', 'A hearing aid'], answer: 3,
    clues: { ear: [[2], 'It sits behind the ear. Nobody wears a phone there.'], table: [[0, 1], 'It lets her hear her grandchildren at the table. Glasses help the eyes, and headphones shut voices out.'], doctor: [[1, 2], 'A doctor adjusts it twice a year. Doctors don’t adjust headphones or phones.'], word: [[0]] } },
];
// Each text is a list of [chunk, clue]; 'word' marks the unknown word, null a part that doesn't help.
export const TEXTS = {
  es: { lang: 'es', parts: ['Apagón comes from apagar, to switch off. That doesn’t fit a storm or a party.', 'Audi- means hear, as in audio. So it isn’t for the eyes.'], texts: [
    [['Anoche', null], ['todo el barrio quedó a oscuras', 'dark'], ['por un', null], ['apagón.', 'word'], ['Los refrigeradores dejaron de funcionar.', 'fridge'], ['No llovía ni hacía viento.', 'calm']],
    [['Mi abuela lleva un', null], ['audífono', 'word'], ['detrás de la oreja.', 'ear'], ['Con él oye a sus nietos en la mesa.', 'table'], ['La doctora lo ajusta dos veces al año.', 'doctor']]] },
  fr: { lang: 'fr', parts: ['Une panne is a breakdown and le courant is the electric current. That doesn’t fit a storm or a party.', 'Auditif has the same root as audio, hear. So it isn’t for the eyes.'], texts: [
    [['Hier soir,', null], ['tout le quartier s’est retrouvé dans le noir', 'dark'], ['à cause d’une', null], ['panne de courant.', 'word'], ['Les réfrigérateurs se sont arrêtés.', 'fridge'], ['Il n’y avait ni pluie ni vent.', 'calm']],
    [['Ma grand-mère porte un', null], ['appareil auditif', 'word'], ['derrière l’oreille.', 'ear'], ['Grâce à lui, elle entend ses petits-enfants à table.', 'table'], ['La médecin le règle deux fois par an.', 'doctor']]] },
  de: { lang: 'de', parts: ['Strom is electricity and Ausfall is a failure. That doesn’t fit a storm or a party.', 'Hören means hear and Gerät means device. So it isn’t for the eyes.'], texts: [
    [['Gestern Abend', null], ['lag das ganze Viertel im Dunkeln.', 'dark'], ['Grund war ein', null], ['Stromausfall.', 'word'], ['Die Kühlschränke gingen aus.', 'fridge'], ['Es gab weder Regen noch Wind.', 'calm']],
    [['Meine Oma trägt ein', null], ['Hörgerät', 'word'], ['hinter dem Ohr.', 'ear'], ['Damit hört sie ihre Enkel am Esstisch.', 'table'], ['Die Ärztin stellt es zweimal im Jahr ein.', 'doctor']]] },
  it: { lang: 'it', parts: ['Interruzione looks like interruption and la corrente is the electric current. That doesn’t fit a storm or a party.', 'Acustico is about sound, as in acoustic. So it isn’t for the eyes.'], texts: [
    [['Ieri sera', null], ['tutto il quartiere è rimasto al buio', 'dark'], ['per', null], ['un’interruzione di corrente.', 'word'], ['I frigoriferi si sono spenti.', 'fridge'], ['Non c’erano né pioggia né vento.', 'calm']],
    [['Mia nonna porta un', null], ['apparecchio acustico', 'word'], ['dietro l’orecchio.', 'ear'], ['Così sente i nipoti a tavola.', 'table'], ['La dottoressa lo regola due volte all’anno.', 'doctor']]] },
  zh: { lang: 'zh-Hans', parts: ['停 means stop and 电 means electricity. That doesn’t fit a storm or a party.', '助 means help, 听 means listen and 器 means device. So it isn’t for the eyes.'], texts: [
    [['昨天晚上，', null], ['整个小区一片漆黑，', 'dark'], ['原来是', null], ['停电', 'word'], ['了。', null], ['冰箱都不工作了。', 'fridge'], ['外面没有下雨，也没有刮风。', 'calm']],
    [['奶奶', null], ['耳朵后面', 'ear'], ['戴着一个', null], ['助听器。', 'word'], ['有了它，吃饭时她能听清孙子们说话。', 'table'], ['医生每年帮她调两次。', 'doctor']]] },
  ja: { lang: 'ja', parts: ['停 means stop, as in バス停, and 電 means electricity. That doesn’t fit a storm or a party.', '補 means make up for, 聴 means listen and 器 means device. So it isn’t for the eyes.'], texts: [
    [['昨日の夜、', null], ['停電', 'word'], ['で', null], ['町全体が真っ暗になりました。', 'dark'], ['冷蔵庫も止まってしまいました。', 'fridge'], ['雨も風もありませんでした。', 'calm']],
    [['祖母は', null], ['耳の後ろに', 'ear'], ['補聴器', 'word'], ['をつけています。', null], ['これがあると、食事のときに孫の話がよく聞こえます。', 'table'], ['お医者さんが年に二回、調整してくれます。', 'doctor']]] },
};

/** Which meanings are still possible after these clues, as indexes. Exported for tests. */
export const left = (w, found) => WORDS[w].meanings.map((_, i) => i).filter((i) => !found.some((c) => WORDS[w].clues[c][0].includes(i)));

export default function ContextLab({ preset }) {
  const { lang, parts, texts } = TEXTS[preset] || TEXTS.es;
  const [w, setW] = useState(0);
  const [found, setFound] = useState([]);
  const [last, setLast] = useState(null); // the chunk tapped last
  const [guess, setGuess] = useState(null);
  const { meanings, answer, clues } = WORDS[w];
  const open = left(w, found);
  const term = texts[w].find(([, c]) => c === 'word')[0].replace(/[.。]$/, '');
  const pick = (next) => { setW(next); setFound([]); setLast(null); setGuess(null); };
  const tap = (i, clue) => { setLast(i); setGuess(null); if (clue) setFound((f) => (f.includes(clue) ? f : [...f, clue])); };
  const why = (clue) => (clue === 'word' ? parts[w] : clues[clue][1]);
  let say = 'Tap any part of the text that helps you.';
  if (guess !== null) {
    const others = open.filter((i) => i !== answer).map((i) => meanings[i].toLowerCase());
    if (guess !== answer) say = open.includes(guess) ? 'Not this one. Look for another clue and see what it rules out.' : 'A clue you found already rules this out.';
    else say = others.length ? `Yes, but your clues still allow ${others.join(' or ')}. Find the clue that rules it out.` : 'Yes. Your clues leave only this meaning.';
  } else if (last !== null) say = texts[w][last][1] ? why(texts[w][last][1]) : 'This part doesn’t tell you anything about the word.';
  return (
    <SimCard title="What does the word mean?">
      <p className="text-body-sm text-content-secondary">You don’t know the word in bold. Tap parts of the text. Each good clue rules out a meaning.</p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Text">
        {['First word', 'Second word'].map((t, i) => <button key={t} type="button" role="radio" aria-checked={w === i} onClick={() => pick(i)} className={btn(w === i)}>{t}</button>)}
      </div>
      <p lang={lang} className="mt-4 rounded bg-base-900 px-3 py-3 text-body leading-loose">
        {texts[w].map(([t, clue], i) => (
          <React.Fragment key={t}>
            <button type="button" aria-pressed={!!clue && found.includes(clue)} onClick={() => tap(i, clue)}
              className={`inline rounded px-1 text-left hover:bg-base-750 ${clue === 'word' ? 'font-bold' : ''} ${clue && found.includes(clue) ? 'bg-primary-500/20 text-primary-400' : 'text-content-primary'}`}>{t}</button>{' '}
          </React.Fragment>
        ))}
      </p>
      <p className="mt-4 mb-2 text-body-sm text-content-secondary">What is <strong lang={lang} className="text-content-primary">{term}</strong>?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Meanings">
        {meanings.map((m, i) => (
          <button key={m} type="button" aria-pressed={guess === i} onClick={() => setGuess(i)} className={`${btn(guess === i)} ${open.includes(i) ? '' : 'line-through opacity-60'}`}>{m}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 rounded bg-base-900 px-3 py-3 text-body-sm text-content-secondary">
        <span className="block font-semibold text-content-primary">{open.length === 1 ? 'One meaning left' : `${open.length} meanings left`}</span>{say}
      </p>
    </SimCard>
  );
}
