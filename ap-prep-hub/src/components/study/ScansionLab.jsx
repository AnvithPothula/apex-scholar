import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

// Counting metrical syllables in Spanish verse: sinalefa and the final stress. AP Spanish Literature 1–6. Original to Apex.
// The verses are in the public domain, except "Cantaba alegre la música", which was made up to show an esdrújula ending.
const v = (id, from, text, end, meter) => ({ id, from, words: text.split(' ').map((w) => w.split('-')), end, meter });
export const VERSES = [
  v('rey', 'Romance de la pérdida de Alhama', 'Pa-se-á-ba-se el rey mo-ro', 'llana', 8),
  v('viento', 'Garcilaso, Soneto XXIII', 'el vien-to mue-ve, es-par-ce y de-sor-de-na', 'llana', 11),
  v('coged', 'Garcilaso, Soneto XXIII', 'co-ged de vues-tra a-le-gre pri-ma-ve-ra', 'llana', 11),
  v('rosa', 'Garcilaso, Soneto XXIII', 'Mar-chi-ta-rá la ro-sa el vien-to he-la-do', 'llana', 11),
  v('nada', 'Góngora, Soneto CLXVI', 'en tie-rra, en hu-mo, en pol-vo, en som-bra, en na-da', 'llana', 11),
  v('muros', 'Quevedo, Salmo XVII', 'Mi-ré los mu-ros de la pa-tria mí-a', 'llana', 11),
  v('necios', 'Sor Juana, “Hombres necios que acusáis”', 'Hom-bres ne-cios que a-cu-sáis', 'aguda', 8),
  v('fiais', 'Tirso de Molina, El burlador de Sevilla', '¡Qué lar-go me lo fi-áis!', 'aguda', 8),
  v('dios', 'Espronceda, “Canción del pirata”', 'que es mi dios la li-ber-tad', 'aguda', 8),
  v('huracan', 'Heredia, “En una tempestad”', 'Hu-ra-cán, hu-ra-cán, ve-nir te sien-to', 'llana', 11),
  v('soplo', 'Heredia, “En una tempestad”', 'y en tu so-plo a-bra-sa-do', 'llana', 7),
  v('golondrinas', 'Bécquer, Rima LIII', 'Vol-ve-rán las os-cu-ras go-lon-dri-nas', 'llana', 11),
  v('nidos', 'Bécquer, Rima LIII', 'en tu bal-cón sus ni-dos a col-gar', 'aguda', 11),
  v('llamaran', 'Bécquer, Rima LIII', 'ju-gan-do lla-ma-rán', 'aguda', 7),
  v('caminos', 'Machado, “He andado muchos caminos”', 'He an-da-do mu-chos ca-mi-nos', 'llana', 8),
  v('vino', 'Machado, “He andado muchos caminos”', 'Don-de hay vi-no, be-ben vi-no', 'llana', 8),
  v('moctezuma', 'Darío, “A Roosevelt”', 'la A-mé-ri-ca del gran-de Moc-te-zu-ma, del In-ca', 'llana', 14),
  v('camborio', 'Lorca, “Prendimiento de Antoñito el Camborio”', 'hi-jo y nie-to de Cam-bo-rios', 'llana', 8),
  v('vaso', 'Storni, “Peso ancestral”', 'Yo no he be-bi-do nun-ca en o-tro va-so', 'llana', 11),
  v('acero', 'Storni, “Peso ancestral” (pie quebrado)', 'E-ran de a-ce-ro', 'llana', 5),
  v('musica', 'verso de práctica', 'Can-ta-ba a-le-gre la mú-si-ca', 'esdrújula', 8),
];
export const ENDS = [
  { id: 'aguda', label: 'Aguda', adj: 1, say: 'suma 1' },
  { id: 'llana', label: 'Llana', adj: 0, say: 'no cambia' },
  { id: 'esdrújula', label: 'Esdrújula', adj: -1, say: 'resta 1' },
];
const VOWEL = 'aeiouáéíóúy';
const letters = (s) => s.toLowerCase().replace(/[^a-zñáéíóúü]/g, '');

/** Can the end of one word join the start of the next in a sinalefa? The h is silent. Exported for tests. */
export function joins(a, b) {
  const end = letters(a[a.length - 1]).slice(-1);
  const start = letters(b[0]).replace(/^h/, '')[0];
  return VOWEL.includes(end) && VOWEL.includes(start) && !(start === 'y' && letters(b.join('')) !== 'y');
}
/** The gaps between words where a sinalefa happens. Exported for tests. */
export const gaps = (words) => words.slice(1).flatMap((w, i) => (joins(words[i], w) ? [i] : []));
export const spoken = (words) => words.flat().length;
/** Metrical syllables, given the joined gaps and the ending. Exported for tests. */
export const metric = (words, joined, end) => spoken(words) - joined.length + (ENDS.find((e) => e.id === end)?.adj || 0);

export default function ScansionLab({ preset }) {
  const [id, setId] = useState(VERSES.some((x) => x.id === preset) ? preset : 'rey');
  const [joined, setJoined] = useState([]);
  const [end, setEnd] = useState(null);
  const verse = VERSES.find((x) => x.id === id);
  const real = gaps(verse.words);
  const wrong = joined.filter((g) => !real.includes(g));
  const missing = real.filter((g) => !joined.includes(g));
  const total = metric(verse.words, joined, end);
  const done = !wrong.length && !missing.length && end === verse.end;
  const at = VERSES.indexOf(verse);
  const go = (n) => { setId(VERSES[(at + n) % VERSES.length].id); setJoined([]); setEnd(null); };
  const last = verse.words[verse.words.length - 1].join('');
  return (
    <SimCard title="¿Cuántas sílabas tiene este verso?">
      <p className="text-body-sm text-content-secondary">Toca el espacio entre dos palabras para unirlas en una sinalefa. Después, elige el acento de la última palabra.</p>
      <p className="mt-1 text-caption text-content-muted">(Tap a gap to join two words. Then choose where the last word is stressed.)</p>
      <div className="my-4 flex flex-wrap items-center justify-center gap-y-2 rounded bg-base-900 px-2 py-4" role="group" aria-label={`Verso: ${verse.words.map((w) => w.join('')).join(' ')}`}>
        {verse.words.map((w, i) => (
          <React.Fragment key={i}>
            <span className="whitespace-nowrap text-body-lg text-content-primary">
              {w.map((s, k) => <React.Fragment key={k}>{k > 0 && <span className="mx-0.5 text-content-muted">·</span>}{s}</React.Fragment>)}
            </span>
            {i < verse.words.length - 1 && (
              <button type="button" aria-pressed={joined.includes(i)} aria-label={`Unir «${w.join('')}» y «${verse.words[i + 1].join('')}»`}
                onClick={() => setJoined(joined.includes(i) ? joined.filter((g) => g !== i) : [...joined, i])}
                className={`mx-0.5 h-9 w-8 rounded-md text-h4 leading-none hover:bg-base-800 ${!joined.includes(i) ? 'text-content-muted' : real.includes(i) ? 'text-success-400' : 'text-error-400'}`}>
                {joined.includes(i) ? '‿' : '|'}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="text-body-sm text-content-secondary">La última palabra, «{letters(last)}», es:</p>
      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Acento de la última palabra">
        {ENDS.map((e) => <button key={e.id} type="button" role="radio" aria-checked={end === e.id} onClick={() => setEnd(e.id)} className={btn(end === e.id)}>{e.label}<span className="block text-caption text-content-muted">{e.say}</span></button>)}
      </div>
      <Readout rows={[
        ['Sílabas gramaticales', spoken(verse.words)],
        ['Sinalefas', joined.length ? `−${joined.length}` : '0'],
        ['Última palabra', end ? { 1: '+1', 0: '0', '-1': '−1' }[ENDS.find((e) => e.id === end).adj] : '?'],
        ['Sílabas métricas', total],
      ]}>
        <p>{done
          ? `¡Correcto! Es un verso ${{ 7: 'heptasílabo (7), que suele acompañar al endecasílabo', 8: 'octosílabo (8), típico del romance y de la redondilla', 11: 'endecasílabo (11), típico del soneto', 14: 'alejandrino (14), que el Modernismo puso otra vez de moda' }[verse.meter]}.`
          : wrong.length
            ? 'Una de esas uniones no es posible. La primera palabra tiene que terminar en vocal y la segunda tiene que empezar con vocal (o con h).'
            : missing.length
              ? 'Todavía hay dos vocales juntas entre palabras. Recuerda que la h no suena y que «y» cuenta como vocal.'
              : !end ? 'Las sinalefas están bien. Ahora mira la última palabra.'
                : 'Revisa la última palabra: aguda si el acento va en la última sílaba, llana en la penúltima, esdrújula en la antepenúltima.'}</p>
      </Readout>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-caption text-content-muted">{verse.from}</p>
        <button type="button" onClick={() => go(1)} className={`${btn(false)} shrink-0`}>Otro verso</button>
      </div>
    </SimCard>
  );
}
