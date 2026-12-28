import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

// Scanning a line of Vergil: mark the elisions, then choose dactyl or spondee foot by foot. AP Latin 4–6. Original to Apex.
// The lines are Vergil's (public domain). Macrons mark vowels that are long by nature; every other length is worked out from the letters.
const l = (id, from, text, note) => ({ id, from, words: text.split(' ').map((w) => w.split('-')), note });
export const LINES = [
  l('arma', '1.1', 'Ar-ma vi-rum-que ca-nō, Trō-iae quī prī-mus ab ō-rīs', 'Two quick feet open the poem, then two slow ones land on Troy.'),
  l('moles', '1.33', 'Tan-tae mō-lis e-rat Rō-mā-nam con-de-re gen-tem.', 'The slow feet suit the word moles: it was such a heavy task to found the Roman people.'),
  l('night', '1.88', 'Ē-ri-pi-unt su-bi-tō nū-bēs cae-lum-que di-em-que', 'The line starts fast, as the clouds suddenly snatch away the sky and the day.'),
  l('death', '1.91', 'prae-sen-tem-que vi-rīs in-ten-tant om-ni-a mor-tem.', 'A spondee in the first foot is less common. The heavy start suits a threat of instant death.'),
  l('wave', '1.105', 'dat la-tus; īn-se-qui-tur cu-mu-lō prae-rup-tus a-quae mōns.', 'Three fast feet bring the wave. The line ends in the single syllable mons, so it falls with a thud.'),
  l('dido', '1.503', 'tā-lis e-rat Dī-dō, tā-lem sē lae-ta fe-rē-bat', 'After the first foot the line slows down. Dido moves with dignity.'),
  l('gifts', '2.49', 'Quid-quid id est, ti-me-ō Da-na-ōs et dō-na fe-ren-tīs.', 'Three dactyls in a row: Laocoön speaks fast and with force.'),
  l('hollow', '2.53', 'īn-so-nu-ē-re ca-vae ge-mi-tum-que de-dē-re ca-ver-nae.', 'Five dactyls. The sound rolls around inside the hollow horse.'),
  l('thrown', '1.3', 'lī-to-ra, mul-tum il-le et ter-rīs iac-tā-tus et al-tō', 'Two elisions run the words together, as Aeneas is thrown about on land and sea.'),
  l('anger', '1.11', 'im-pu-le-rit. Tan-tae-ne a-ni-mīs cae-les-ti-bus ī-rae?', 'The full stop comes after the first foot, so impulerit gets special weight.'),
  l('snakes', '2.203', 'Ec-ce au-tem ge-mi-nī ā Te-ne-dō tran-quil-la per al-ta', 'Two elisions rush the news along before the calm of tranquilla per alta.'),
  l('foam', '2.209', 'Fit so-ni-tus spū-man-te sa-lō; iam-que ar-va te-nē-bant', 'Listen to the s sounds in sonitus spumante salo: they hiss like foam.'),
  l('pale', '2.212', 'Dif-fu-gi-mus vī-sū ex-san-guēs. Il-lī ag-mi-ne cer-tō', 'One dactyl for the people who scatter, then spondees for the snakes on their steady way.'),
  l('machine', '2.237', 'in-ten-dunt; scan-dit fā-tā-lis mā-chi-na mū-rōs', 'Four spondees in a row. The horse climbs over the walls slowly and heavily.'),
  l('saucius', '2.529', 'sau-ci-us. Il-lum ār-dēns īn-fes-tō vul-ne-re Pyr-rhus', 'Saucius, “wounded,” fills the first foot and then the sentence stops. The spondees after it bring Pyrrhus closer.'),
  l('weak', '2.544', 'Sīc fā-tus se-ni-or tē-lum-que im-bel-le si-ne ic-tū', 'Two elisions blur the words, like a throw that has no force.'),
  l('trunk', '2.557', 'rēg-nā-tō-rem A-si-ae. Ia-cet in-gēns lī-to-re trun-cus,', 'The great title fills the first half. After the full stop there is only a body on a beach.'),
  l('speed', '4.175', 'mō-bi-li-tā-te vi-get vī-rīs-que ad-quī-rit e-un-dō,', 'Rumor starts with two dactyls. She lives by moving fast.'),
  l('monster', '4.181', 'mōn-strum hor-ren-dum, in-gēns, cui quot sunt cor-po-re plū-mae,', 'Four spondees and two elisions. The monster Rumor is huge, and the line can hardly move.'),
  l('beg', '4.314', 'mē-ne fu-gis? Per e-go hās la-cri-mās dex-tram-que tu-am tē', 'Three quick dactyls for a desperate question. The line ends on te, “you,” and leaves it hanging.'),
  l('shore', '6.460', 'in-vī-tus, rē-gī-na, tu-ō dē lī-to-re ces-sī.', 'Spondees slow the start. Aeneas has trouble saying invitus, “unwilling.”'),
  l('rule', '6.851', 'tū re-ge-re im-pe-ri-ō po-pu-lōs, Rō-mā-ne, me-men-tō', 'The line runs until Romane, where one spondee makes the name stand out.'),
  l('run', '7.808', 'il-la vel in-tac-tae se-ge-tis per sum-ma vo-lā-ret', 'Dactyls and spondees take turns, and Camilla skims over the grain.'),
  l('dart', '11.563', 'īn-fē-līx fu-git in ia-cu-lō strī-den-te Ca-mil-la.', 'Two dactyls in the middle send the spear across the river, with the baby tied to it.'),
  l('sword', '12.950', 'Hoc dī-cēns fer-rum ad-ver-sō sub pec-to-re con-dit', 'Four spondees. The sword goes in slowly, and nothing can stop it now.'),
  l('end', '12.952', 'vī-ta-que cum ge-mi-tū fu-git in-dig-nā-ta sub um-brās.', 'The last line of the Aeneid. Three dactyls carry the life of Turnus away.'),
];
const plain = (s) => s.normalize('NFD').replace(/\u0304/g, '').normalize('NFC');
const bare = (s) => plain(s).toLowerCase().replace(/[^a-z]/g, '');
/** Starts with a vowel sound: h is silent, and an i before a vowel (iam) is a consonant. */
const opens = (s) => /^h?[aeiouy]/.test(bare(s)) && !/^i[aeou]/.test(bare(s));
/** Does the end of one word drop before the next? A vowel or vowel + m, before a vowel or h. Exported for tests. */
export const elides = (a, b) => /[aeiouy]m?$/.test(bare(a[a.length - 1])) && opens(b.join(''));
export const elisions = (words) => words.slice(1).flatMap((w, i) => (elides(words[i], w) ? [i] : []));

/** The syllables you hear, each with its length and the reason for it. `word` is where the syllable starts. Exported for tests. */
export function syllables(words) {
  const cut = elisions(words);
  const out = [];
  let held = '';
  let shown = '';
  let first = true; // does the elided word have only this syllable?
  words.forEach((w, i) => w.forEach((s, k) => {
    if (k === w.length - 1 && cut.includes(i)) {
      const at = s.search(/[aeiouyāēīōū]m?[^a-zāēīōū]*$/i);
      held = s.slice(0, at);
      shown = `${held}(${s.slice(at)}) `;
      first = k === 0;
      return;
    }
    out.push({ core: held + s, show: shown + s, word: shown ? i - 1 : i, start: shown ? first : k === 0 });
    held = ''; shown = '';
  }));
  return out.map((s, i) => {
    const next = out[i + 1]?.core;
    const c = bare(s.core);
    const tail = c.match(/[^aeiouy]*$/)[0];
    const pair = c.match(/ae|au|oe|eu|(?<=^[hc])ui/);
    if (!next) return { ...s, long: null, why: 'the last syllable of a line can be long or short' };
    if (pair) return { ...s, long: true, why: `${pair[0]} is a diphthong, and a diphthong is always long` };
    if (/[āēīōū]/i.test(s.core)) return { ...s, long: true, why: `its vowel (${s.core.match(/[āēīōū]/i)[0].toLowerCase()}) is long by nature` };
    const onset = opens(next) ? '' : bare(next).match(/^(qu|i|[^aeiouy]*)/)[0];
    if (tail.length > 1 || tail.includes('x') || (tail && onset)) return { ...s, long: true, why: `its vowel comes before two consonants (${[...tail, onset].filter(Boolean).join(' + ')})` };
    return { ...s, long: false, why: 'its vowel is short, and only one consonant or none comes after it' };
  });
}
/** The six feet as a string of D, S and a last X, or null if the line doesn't scan. Exported for tests. */
export function feet(syl) {
  let at = 0;
  let out = '';
  while (out.length < 5) {
    if (!syl[at]?.long || !syl[at + 1]) return null;
    if (syl[at + 1].long) { out += 'S'; at += 2; } else if (syl[at + 2]?.long === false) { out += 'D'; at += 3; } else return null;
  }
  return syl.length - at === 2 && syl[at].long ? `${out}X` : null;
}
const FEET = { D: { name: 'Dactyl', marks: '– ∪ ∪', n: 3 }, S: { name: 'Spondee', marks: '– –', n: 2 }, X: { name: 'Last foot', marks: '– ×', n: 2 } };
const ORDER = ['first', 'second', 'third', 'fourth', 'fifth'];

export default function HexameterLab({ preset }) {
  const [id, setId] = useState(LINES.some((x) => x.id === preset) ? preset : 'arma');
  const [marked, setMarked] = useState([]);
  const [ready, setReady] = useState(false); // elisions done, now choosing feet
  const [asked, setAsked] = useState(false);
  const [picked, setPicked] = useState(0); // right feet so far
  const [wrong, setWrong] = useState(null);
  const [macrons, setMacrons] = useState(true);
  const line = LINES.find((x) => x.id === id);
  const real = elisions(line.words);
  const syl = syllables(line.words);
  const answer = feet(syl);
  const tidy = (s) => (macrons ? s : plain(s));
  const done = picked === 5;
  const shownFeet = done ? answer : answer.slice(0, picked);
  const groups = [];
  let at = 0;
  [...shownFeet].forEach((f) => { groups.push([f, syl.slice(at, at + FEET[f].n)]); at += FEET[f].n; });
  const rest = syl.slice(at);
  const show = (next) => { setId(next); setMarked([]); setReady(false); setAsked(false); setPicked(0); setWrong(null); };
  const missing = real.filter((g) => !marked.includes(g)).length;
  const bad = marked.some((g) => !real.includes(g));
  const start = () => { setAsked(true); if (!missing && !bad) setReady(true); };
  const pick = (f) => { if (answer[picked] === f) { setPicked(picked + 1); setWrong(null); } else setWrong(f); };
  const text = (list) => list.map((s, i) => <React.Fragment key={i}>{i > 0 && (s.start ? ' ' : <span className="text-content-muted">·</span>)}{tidy(s.show)}</React.Fragment>);
  const second = syl[at + 1];
  const name = second && tidy(second.show).replace(/[^\p{L}() ]/gu, '');

  let say;
  if (!ready) {
    if (bad) say = 'One of those can’t elide. The first word must end in a vowel, or a vowel + m, and the next word must start with a vowel or h.';
    else if (asked && missing) say = `${missing === 1 ? 'One elision is' : `${missing} elisions are`} still missing. Look for a vowel, or a vowel + m, right before a word that starts with a vowel or h.`;
    else say = 'Some lines have no elision. If you see none, go on to the feet.';
  } else if (done) say = `${line.note} The last foot is always a long syllable and then one that can be long or short.`;
  else if (wrong) say = wrong === 'D' ? `Not a dactyl: the next syllable, “${name},” is long. ${second.why[0].toUpperCase()}${second.why.slice(1)}.` : `Not a spondee: the next syllable, “${name},” is short. ${second.why[0].toUpperCase()}${second.why.slice(1)}.`;
  else say = `Every foot starts with a long syllable. In the ${ORDER[picked]} foot, is the syllable after it long too?`;

  return (
    <SimCard title="Scan a line of Vergil">
      <p className="text-body-sm text-content-secondary">{done ? 'Finished. Each box is one foot.' : ready ? 'Now go foot by foot, from left to right.' : 'First, tap each gap where the end of a word is elided.'}</p>
      <div lang="la" className="my-3 flex min-h-[7rem] flex-wrap items-end justify-center gap-y-3 rounded bg-base-900 px-2 py-4 text-body-lg text-content-primary" role="group" aria-label={`Aeneid ${line.from}: ${plain(line.words.map((w) => w.join('')).join(' '))}`}>
        {!ready && line.words.map((w, i) => (
          <React.Fragment key={i}>
            <span className="whitespace-nowrap py-1.5">{tidy(w.join(''))}</span>
            {i < line.words.length - 1 && (
              <button type="button" aria-pressed={marked.includes(i)} aria-label={`Elide between ${plain(w.join(''))} and ${plain(line.words[i + 1].join(''))}`}
                onClick={() => { setMarked(marked.includes(i) ? marked.filter((g) => g !== i) : [...marked, i]); setAsked(false); }}
                className={`h-9 w-7 rounded-md leading-none hover:bg-base-800 ${!marked.includes(i) ? 'text-content-muted' : real.includes(i) ? 'text-success-400' : 'text-error-400'}`}>
                {marked.includes(i) ? '‿' : '+'}
              </button>
            )}
          </React.Fragment>
        ))}
        {ready && groups.map(([f, list], i) => (
          <span key={i} className="mx-0.5 whitespace-nowrap rounded border border-border bg-base-850 px-2 py-1 text-center">
            <span className="block text-body-sm text-primary-400">{FEET[f].marks}</span>{text(list)}
          </span>
        ))}
        {ready && rest.length > 0 && <span className="px-1.5 py-1 text-content-secondary">{text(rest)}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {!ready && <button type="button" onClick={start} className={btn(true)}>Mark the feet</button>}
        {ready && !done && ['D', 'S'].map((f) => <button key={f} type="button" onClick={() => pick(f)} className={btn(wrong === f)}>{FEET[f].name} <span aria-hidden="true">{FEET[f].marks}</span></button>)}
        <button type="button" aria-pressed={macrons} onClick={() => setMacrons(!macrons)} className={btn(macrons)}>Long marks (ā)</button>
      </div>
      <Readout rows={[
        ['Elisions', ready ? real.length : `${marked.length} marked`],
        ['Syllables you hear', ready ? syl.length : '?'],
        ['Feet so far', shownFeet ? [...shownFeet].map((f) => (f === 'X' ? 'S or T' : f)).join(' · ') : 'none'],
      ]}>
        <p aria-live="polite">{say}</p>
      </Readout>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-caption text-content-muted">Vergil, Aeneid {line.from}</p>
        <button type="button" onClick={() => show(LINES[(LINES.indexOf(line) + 1) % LINES.length].id)} className={`${btn(false)} shrink-0`}>Another line</button>
      </div>
    </SimCard>
  );
}
