import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

// How word choice shows the audience and the writer's attitude (1.B.2, 1.B.3). AP world languages 2. Original to Apex.
// A post has four parts. `who` parts change with the audience and `how` parts with the attitude; [brackets] mark the clue
// words. In Japanese the verb endings change with the audience in every part, so its `how` parts hold one list per audience.
export const WHO = [{ id: 'friend', label: 'A friend' }, { id: 'public', label: 'The public' }];
export const HOW = [{ id: 'critical', label: 'Critical' }, { id: 'neutral', label: 'Neutral' }, { id: 'favorable', label: 'Favorable' }];
const HI = ['Hi! Have you seen how people talk online?', 'Dear readers, today we look at how people talk online.'];
const WORDS = ['Sadly, many young people overuse English words.', 'According to a survey, many young people use English words.', 'Luckily, many young people play with English words.'];
const EFFECT = ['This makes the language poorer.', 'This happens in other languages too.', 'This keeps the language alive.'];
const BYE = ['What do you think? (to a friend)', 'What do you think? Write to us. (to the public)'];
export const POSTS = {
  es: { lang: 'es', label: 'Spanish', parts: [
    { who: ['¡Hola, Marta! [¿Has visto] cómo habla la gente en las redes?', '[Estimados lectores:] hoy hablamos del lenguaje de las redes.'], en: HI },
    { how: ['[Por desgracia,] muchos jóvenes [abusan de] las palabras inglesas.', '[Según una encuesta,] muchos jóvenes [usan] palabras inglesas.', '[Por suerte,] muchos jóvenes [juegan con] las palabras inglesas.'], en: WORDS },
    { how: ['Esta moda [empobrece] el idioma.', 'Esta costumbre [existe también] en otros idiomas.', 'Esta creatividad [mantiene vivo] el idioma.'], en: EFFECT },
    { who: ['¿Y [tú] qué piensas? ¡Un abrazo!', '¿Qué opinan [ustedes]? [Envíennos] sus comentarios.'], en: BYE }],
    cue: ['Tú forms (has visto, tú) and a hug at the end', 'A formal greeting and ustedes forms'] },
  fr: { lang: 'fr', label: 'French', parts: [
    { who: ['Salut Léa\u00a0! [Tu as vu] comment les gens parlent sur les réseaux\u00a0?', '[Chers lecteurs,] aujourd’hui, nous parlons du langage des réseaux.'], en: HI },
    { how: ['[Malheureusement,] beaucoup de jeunes [abusent des] mots anglais.', '[Selon un sondage,] beaucoup de jeunes [utilisent des] mots anglais.', '[Heureusement,] beaucoup de jeunes [jouent avec les] mots anglais.'], en: WORDS },
    { how: ['Cette mode [appauvrit] la langue.', 'Cette habitude [existe aussi] dans d’autres langues.', 'Cette créativité [garde la langue vivante].'], en: EFFECT },
    { who: ['Et [toi], qu’est-ce que [tu] en penses\u00a0? Bisous\u00a0!', 'Et [vous], qu’en [pensez-vous]\u00a0? [Écrivez-nous].'], en: BYE }],
    cue: ['Tu forms (tu as vu, toi) and “Bisous” at the end', 'A formal greeting and vous forms'] },
  de: { lang: 'de', label: 'German', parts: [
    { who: ['Hallo Lena! [Hast du] gesehen, wie die Leute im Netz reden?', '[Liebe Leserinnen und Leser,] heute geht es um die Sprache im Netz.'], en: HI },
    { how: ['[Leider] benutzen viele Jugendliche [viel zu oft] englische Wörter.', '[Laut einer Umfrage] benutzen viele Jugendliche englische Wörter.', '[Zum Glück] spielen viele Jugendliche [kreativ] mit englischen Wörtern.'], en: ['Sadly, many young people use English words far too often.', WORDS[1], 'Luckily, many young people play creatively with English words.'] },
    { how: ['Diese Mode [macht die Sprache ärmer].', 'Diese Gewohnheit [gibt es auch] in anderen Sprachen.', 'Diese Kreativität [hält die Sprache lebendig].'], en: EFFECT },
    { who: ['Was [meinst du]? Liebe Grüße!', 'Was [meinen Sie]? Schreiben [Sie] uns.'], en: BYE }],
    cue: ['Du forms (hast du, meinst du) and “Liebe Grüße”', 'A formal greeting and Sie forms with a capital S'] },
  it: { lang: 'it', label: 'Italian', parts: [
    { who: ['Ciao Giulia! [Hai visto] come parla la gente sui social?', '[Gentili lettori,] oggi parliamo della lingua dei social.'], en: HI },
    { how: ['[Purtroppo] molti giovani [abusano delle] parole inglesi.', '[Secondo un sondaggio] molti giovani [usano] parole inglesi.', '[Per fortuna] molti giovani [giocano con le] parole inglesi.'], en: WORDS },
    { how: ['Questa moda [impoverisce] la lingua.', 'Questa abitudine [esiste anche] in altre lingue.', 'Questa creatività [mantiene viva] la lingua.'], en: EFFECT },
    { who: ['[Tu] che cosa ne pensi? Un abbraccio!', '[Voi] che cosa ne pensate? [Scriveteci].'], en: BYE }],
    cue: ['Tu forms (hai visto, tu) and a hug at the end', 'A formal greeting and voi forms'] },
  zh: { lang: 'zh-Hans', label: 'Chinese', parts: [
    { who: ['嗨，小美！[你]注意到大家在网上怎么说话了吗？', '[各位读者：]今天我们谈谈网络用语。'], en: ['Hi, Xiaomei! Have you noticed how people talk online?', 'Dear readers, today we discuss internet slang.'] },
    { how: ['[可惜，]很多年轻人[过分依赖]网络用语。', '[调查显示，]很多年轻人[使用]网络用语。', '[让人高兴的是，]很多年轻人[很会创造]网络用语。'], en: ['Sadly, many young people rely too much on internet slang.', 'A survey shows that many young people use internet slang.', 'Happily, many young people are good at creating internet slang.'] },
    { how: ['这样会[破坏]我们的语言。', '别的语言里[也有]这种现象。', '这种创意让语言[更有活力]。'], en: ['This will damage our language.', EFFECT[1], 'This creativity makes the language livelier.'] },
    { who: ['[你]觉得呢？[回头聊]！', '[您]怎么看？[欢迎来信]。'], en: ['What do you think? Talk later!', BYE[1]] }],
    cue: ['你 and a casual goodbye (回头聊)', 'A formal greeting and 您, the polite “you”'] },
  ja: { lang: 'ja', label: 'Japanese', parts: [
    { who: ['ねえ、ゆき。みんなのネットのことば、[見た？]', '[読者のみなさま、]今日はネットのことばについて[お伝えします]。'], en: HI },
    { how: [['[残念だけど、]若い人は外来語を[使いすぎている]。', '[アンケートによると、]若い人はよく外来語を使う。', '[うれしいことに、]若い人は外来語で[新しい表現を作っている]。'], ['[残念ながら、]若い人は外来語を[使いすぎています]。', '[アンケートによると、]若い人はよく外来語を使います。', '[うれしいことに、]若い人は外来語で[新しい表現を作っています]。']], en: ['Unfortunately, young people use too many loanwords.', 'According to a survey, young people often use loanwords.', 'Happily, young people make new expressions with loanwords.'] },
    { how: [['日本語が[貧しくなる]と思う。', 'ほかの言語にも[同じことがある]。', 'ことばが[豊かになる]。'], ['日本語が[貧しくなる]と思います。', 'ほかの言語にも[同じことがあります]。', 'ことばが[豊かになります]。']], en: ['I think Japanese will become poorer.', EFFECT[1], 'The language becomes richer.'] },
    { who: ['[どう思う？]じゃあね。', 'みなさまは[どう思われますか]。ご意見をお待ちしております。'], en: ['What do you think? See you.', 'What do you all think? We look forward to your comments.'] }],
    cue: ['Plain verb endings and a casual goodbye (じゃあね)', 'です・ます endings and respectful phrases (みなさま, 思われます)'] },
};

/** The four sentences of a post for one audience and one attitude, with clue words in [brackets]. Exported for tests. */
export const post = (id, who, how) => POSTS[id].parts.map((p) => (p.who ? p.who[who] : Array.isArray(p.how[0]) ? p.how[who][how] : p.how[how]));
/** The same four sentences in English. Exported for tests. */
export const inEnglish = (id, who, how) => POSTS[id].parts.map((p) => p.en[p.who ? who : how]);
/** The clue words of the given parts. Exported for tests. */
export const clues = (lines) => lines.flatMap((l) => [...l.matchAll(/\[(.+?)\]/g)].map((m) => m[1].replace(/[,:，、：]$/, '')));

const WHY = [
  'Negative words show the attitude. The writer regrets the change and says it does harm.',
  'The writer reports facts and where they come from. No word praises or blames.',
  'Positive words show the attitude. The writer enjoys the change and says it helps.',
];

export default function ToneLab({ preset }) {
  const id = POSTS[preset] ? preset : 'es';
  const [who, setWho] = useState(0);
  const [how, setHow] = useState(0);
  const [english, setEnglish] = useState(false);
  const { lang, parts, cue } = POSTS[id];
  const lines = post(id, who, how);
  const gap = /^(zh|ja)/.test(lang) ? '' : ' ';
  const attitude = clues(lines.filter((_, i) => parts[i].how));
  const row = (label, list, at, set) => (
    <div className="mt-3">
      <p className="mb-2 text-body-sm text-content-secondary">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {list.map((o, i) => <button key={o.id} type="button" role="radio" aria-checked={i === at} onClick={() => set(i)} className={btn(i === at)}>{o.label}</button>)}
      </div>
    </div>
  );
  return (
    <SimCard title="Who is it for, and how does the writer feel?">
      <p className="text-body-sm text-content-secondary">Change the audience and the attitude. Watch which words change.</p>
      {row('Audience', WHO, who, setWho)}
      {row('Attitude', HOW, how, setHow)}
      <div className="mt-4 rounded bg-base-900 px-4 py-4">
        <p lang={lang} className="text-body-lg text-content-secondary">
          {lines.map((line, i) => (
            <React.Fragment key={i}>
              {line.split(/(\[.+?\])/).map((t, k) => (t[0] === '['
                ? <mark key={k} className={`bg-transparent font-semibold ${parts[i].how ? 'text-warning-400' : 'text-primary-400'}`}>{t.slice(1, -1)}</mark>
                : t))}{gap}
            </React.Fragment>
          ))}
        </p>
        {english && <p className="mt-3 border-t border-border-subtle pt-3 text-body-sm text-content-muted">{inEnglish(id, who, how).join(' ')}</p>}
      </div>
      <Readout rows={[]}>
        <p><span className="font-semibold text-primary-400">Audience:</span> {cue[who]}.</p>
        <p className="mt-1"><span className="font-semibold text-warning-400">Attitude:</span> <span lang={lang}>{attitude.join(' … ')}</span>. {WHY[how]}</p>
      </Readout>
      <button type="button" aria-pressed={english} onClick={() => setEnglish(!english)} className={`${btn(false)} mt-3`}>{english ? 'Hide the English' : 'Show the English'}</button>
    </SimCard>
  );
}
