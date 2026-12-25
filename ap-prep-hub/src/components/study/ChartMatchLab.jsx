import React, { useState } from 'react';
import { SimCard, Slider, btn } from './plot';
import useReader from './useReader';

// Hear a short report, then set each bar so that it matches (1.C.2, Audio and Chart). AP world languages 5. Original to
// Apex, all numbers made up. A later sentence can depend on an earlier bar ("twice as many"), so order matters.

/** One rule per bar, the same in every language: does the bar agree with its sentence? `fit` is the only full solution. */
export const ROUNDS = [
  { fit: [75, 25, 50, 40, 10], rules: [(v) => v[0] === 75, (v) => v[1] === 25, (v) => v[2] === 2 * v[1], (v) => v[3] === v[2] - 10, (v) => v[4] === 10] },
  { fit: [40, 30, 20, 10], rules: [(v) => v[0] === 40, (v) => v[1] === 30, (v) => v[2] === v[0] / 2, (v) => v.reduce((a, b) => a + b, 0) === 100] },
];
const START = 60; // no bar starts right

/** Each round: title, bar names, the opening line, then one [sentence, number words, meaning] per bar. */
export const CHARTS = {
  es: { code: 'es-MX', name: 'Spanish', rounds: [
    { title: 'Un sábado libre: ¿qué haces?', rows: ['Ver a los amigos', 'Tocar un instrumento', 'Hacer deporte', 'Ver series', 'Leer un periódico en papel'], open: 'Preguntamos a los jóvenes qué hacen un sábado libre.',
      say: [['Tres de cada cuatro ven a sus amigos.', 'tres de cada cuatro', 'three out of four'], ['Solo un cuarto toca un instrumento.', 'un cuarto', 'a quarter'], ['En cambio, el doble hace deporte.', 'el doble', 'twice as many (as the group before)'], ['Las series quedan diez puntos por debajo del deporte.', 'diez puntos por debajo de', 'ten points below'], ['Y solo uno de cada diez lee un periódico en papel.', 'uno de cada diez', 'one in ten']] },
    { title: '¿Cómo vas a la escuela?', rows: ['En autobús', 'A pie', 'En coche', 'En bicicleta'], open: 'Les preguntamos también cómo van a la escuela.',
      say: [['Dos de cada cinco toman el autobús.', 'dos de cada cinco', 'two out of five'], ['Casi un tercio va a pie.', 'casi un tercio', 'almost a third'], ['En coche va la mitad de los que van en autobús.', 'la mitad de los que…', 'half as many as those who…'], ['Los demás van en bicicleta.', 'los demás', 'everyone else, so the bars add up to 100']] }] },
  fr: { code: 'fr-FR', name: 'French', rounds: [
    { title: 'Un samedi libre\u00a0: que fais-tu\u00a0?', rows: ['Voir des amis', 'Jouer d’un instrument', 'Faire du sport', 'Regarder des séries', 'Lire un journal papier'], open: 'Nous avons demandé aux jeunes ce qu’ils font un samedi libre.',
      say: [['Trois jeunes sur quatre voient leurs amis.', 'trois sur quatre', 'three out of four'], ['Seul un quart joue d’un instrument.', 'un quart', 'a quarter'], ['En revanche, deux fois plus de jeunes font du sport.', 'deux fois plus', 'twice as many (as the group before)'], ['Les séries arrivent dix points derrière le sport.', 'dix points derrière', 'ten points behind'], ['Et seulement un jeune sur dix lit un journal papier.', 'un sur dix', 'one in ten']] },
    { title: 'Comment vas-tu au lycée\u00a0?', rows: ['En bus', 'À pied', 'En voiture', 'À vélo'], open: 'Nous leur avons aussi demandé comment ils vont au lycée.',
      say: [['Deux jeunes sur cinq prennent le bus.', 'deux sur cinq', 'two out of five'], ['Près d’un tiers y vont à pied.', 'près d’un tiers', 'almost a third'], ['Deux fois moins de jeunes viennent en voiture qu’en bus.', 'deux fois moins', 'half as many'], ['Les autres viennent à vélo.', 'les autres', 'everyone else, so the bars add up to 100']] }] },
  de: { code: 'de-DE', name: 'German', rounds: [
    { title: 'Ein freier Samstag: Was machst du?', rows: ['Freunde treffen', 'Ein Instrument spielen', 'Sport machen', 'Serien schauen', 'Eine gedruckte Zeitung lesen'], open: 'Wir haben Jugendliche gefragt, was sie an einem freien Samstag machen.',
      say: [['Drei von vier treffen ihre Freunde.', 'drei von vier', 'three out of four'], ['Nur ein Viertel spielt ein Instrument.', 'ein Viertel', 'a quarter'], ['Dagegen machen doppelt so viele Sport.', 'doppelt so viele', 'twice as many (as the group before)'], ['Serien liegen zehn Prozentpunkte hinter dem Sport.', 'zehn Prozentpunkte hinter', 'ten points behind'], ['Und nur jeder Zehnte liest eine gedruckte Zeitung.', 'jeder Zehnte', 'one in ten']] },
    { title: 'Wie kommst du zur Schule?', rows: ['Mit dem Bus', 'Zu Fuß', 'Mit dem Auto', 'Mit dem Fahrrad'], open: 'Wir haben sie auch gefragt, wie sie zur Schule kommen.',
      say: [['Zwei von fünf nehmen den Bus.', 'zwei von fünf', 'two out of five'], ['Fast ein Drittel geht zu Fuß.', 'fast ein Drittel', 'almost a third'], ['Mit dem Auto kommen halb so viele wie mit dem Bus.', 'halb so viele wie', 'half as many as'], ['Die Übrigen fahren mit dem Fahrrad.', 'die Übrigen', 'everyone else, so the bars add up to 100']] }] },
  it: { code: 'it-IT', name: 'Italian', rounds: [
    { title: 'Un sabato libero: che cosa fai?', rows: ['Vedere gli amici', 'Suonare uno strumento', 'Fare sport', 'Guardare serie TV', 'Leggere un giornale di carta'], open: 'Abbiamo chiesto ai giovani che cosa fanno in un sabato libero.',
      say: [['Tre su quattro vedono gli amici.', 'tre su quattro', 'three out of four'], ['Solo un quarto suona uno strumento.', 'un quarto', 'a quarter'], ['Invece, il doppio fa sport.', 'il doppio', 'twice as many (as the group before)'], ['Le serie TV sono dieci punti sotto lo sport.', 'dieci punti sotto', 'ten points below'], ['E solo uno su dieci legge un giornale di carta.', 'uno su dieci', 'one in ten']] },
    { title: 'Come vai a scuola?', rows: ['In autobus', 'A piedi', 'In macchina', 'In bicicletta'], open: 'Abbiamo anche chiesto come vanno a scuola.',
      say: [['Due su cinque prendono l’autobus.', 'due su cinque', 'two out of five'], ['Quasi un terzo va a piedi.', 'quasi un terzo', 'almost a third'], ['In macchina va la metà di quelli che prendono l’autobus.', 'la metà di quelli che…', 'half as many as those who…'], ['Gli altri vanno in bicicletta.', 'gli altri', 'everyone else, so the bars add up to 100']] }] },
  zh: { code: 'zh-CN', name: 'Chinese', rounds: [
    { title: '空闲的星期六，你做什么？', rows: ['见朋友', '演奏乐器', '做运动', '看电视剧', '看报纸'], open: '我们问了一些年轻人，空闲的星期六他们做什么。',
      say: [['四分之三的人会见朋友。', '四分之三', 'three quarters: the bottom number comes first'], ['只有四分之一的人演奏乐器。', '四分之一', 'a quarter'], ['做运动的人数是演奏乐器的两倍。', '是……的两倍', 'twice as many as'], ['看电视剧的人比做运动的少十个百分点。', '比……少十个百分点', 'ten points fewer than'], ['看报纸的人最少，只有十分之一。', '十分之一', 'one tenth']] },
    { title: '你怎么去学校？', rows: ['坐公交车', '走路', '坐家里的车', '骑自行车'], open: '我们还问了他们怎么去学校。',
      say: [['五分之二的人坐公交车。', '五分之二', 'two fifths'], ['差不多三分之一的人走路去。', '差不多三分之一', 'almost a third'], ['坐家里的车的人数是坐公交车的一半。', '是……的一半', 'half as many as'], ['其他人都骑自行车。', '其他人', 'everyone else, so the bars add up to 100']] }] },
  ja: { code: 'ja-JP', name: 'Japanese', rounds: [
    { title: '予定のない土曜日に、何をしますか。', rows: ['友だちに会う', '楽器をひく', 'スポーツをする', 'ドラマを見る', '紙の新聞を読む'], open: '若者に、予定のない土曜日に何をするか聞きました。',
      say: [['四人に三人は、友だちに会います。', '四人に三人', 'three out of four'], ['楽器をひく人は、四分の一だけです。', '四分の一', 'a quarter'], ['スポーツをする人は、その二倍です。', 'その二倍', 'twice that'], ['ドラマを見る人は、スポーツをする人より十ポイント少ないです。', '〜より十ポイント少ない', 'ten points fewer than'], ['紙の新聞を読む人は、十人に一人しかいません。', '十人に一人しか〜ない', 'only one in ten']] },
    { title: '学校へどうやって行きますか。', rows: ['バス', '徒歩', '車', '自転車'], open: '学校へどうやって行くかも聞きました。',
      say: [['五人に二人は、バスで行きます。', '五人に二人', 'two out of five'], ['歩いて行く人は、三分の一近くいます。', '三分の一近く', 'almost a third'], ['車で行く人は、バスの半分です。', 'バスの半分', 'half as many as the bus'], ['残りの人は、自転車で行きます。', '残りの人', 'everyone else, so the bars add up to 100']] }] },
};

/** Which bars agree with the report? */
export const marks = (round, v) => ROUNDS[round].rules.map((ok) => ok(v));
const fresh = (round) => ROUNDS[round].fit.map(() => START);

export default function ChartMatchLab({ preset }) {
  const { code, name, rounds } = CHARTS[preset] || CHARTS.es;
  const [round, setRound] = useState(0);
  const [vals, setVals] = useState(fresh(0));
  const [seen, setSeen] = useState(null); // the marks at the last check, null after a change
  const [text, setText] = useState(false);
  const [slow, setSlow] = useState(false);
  const { voice, at, playing, play, stop } = useReader(code);
  const { title, rows, open, say } = rounds[round];
  const lines = [open, ...say.map(([l]) => l)];
  const right = seen ? seen.filter(Boolean).length : 0;
  const go = (r) => { stop(); setRound(r); setVals(fresh(r)); setSeen(null); setText(false); };

  return (
    <SimCard title="Make the chart match the report">
      <p className="text-body-sm text-content-secondary">Play the report twice. Set every bar to the number you hear, and check it. The bars move in steps of 5%.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={!voice} onClick={() => (playing ? stop() : play(lines, { rate: slow ? 0.75 : 1 }))} className={`${btn(playing)} disabled:opacity-50`}>{playing ? 'Stop' : 'Play the report'}</button>
        <button type="button" aria-pressed={slow} disabled={!voice || playing} onClick={() => setSlow((x) => !x)} className={`${btn(slow)} disabled:opacity-50`}>Slower</button>
        <button type="button" aria-pressed={text} onClick={() => setText((x) => !x)} className={btn(text)}>{text ? 'Hide the text' : 'Show the text'}</button>
      </div>
      <p aria-live="polite" className="mt-3 text-body-sm text-content-muted">
        {!voice ? `This device has no ${name} voice. Open the text and read it aloud instead.` : playing ? `Reading sentence ${at + 1} of ${lines.length}.` : 'A computer voice reads the report.'}
      </p>
      {text && (
        <div lang={code} className="mt-3 rounded bg-base-900 px-4 py-4 text-body">
          {lines.map((l, i) => <p key={l} className={`mb-2 last:mb-0 ${i === at ? 'text-primary-400' : 'text-content-secondary'}`}>{l}</p>)}
        </div>
      )}
      <p lang={code} className="mt-4 text-body-sm font-semibold text-content-primary">{title}</p>
      {rows.map((r, i) => (
        <div key={r}>
          <div lang={code}><Slider label={r} value={vals[i]} text={`${vals[i]}%`} min={0} max={100} step={5} onChange={(x) => { setVals((v) => v.map((y, j) => (j === i ? x : y))); setSeen(null); }} /></div>
          {seen && (
            <p className={`text-body-sm ${seen[i] ? 'text-success-400' : 'text-warning-400'}`}>
              {seen[i] ? '✓ ' : '✗ '}<span lang={code}>{say[i][1]}</span>: <span className="text-content-secondary">{say[i][2]}</span>
            </p>
          )}
        </div>
      ))}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setSeen(marks(round, vals))} className={btn(true)}>Check the chart</button>
        <button type="button" onClick={() => go(1 - round)} className={btn(false)}>Another report</button>
      </div>
      <p aria-live="polite" className="mt-3 text-body-sm text-content-secondary">
        {!seen ? 'Some sentences compare one bar with another, so set the bars in the order you hear them.'
          : right === seen.length ? 'The chart says exactly what the speaker says.'
            : `${right} of ${seen.length} bars match. Read the number words under the others and move those bars.`}
      </p>
    </SimCard>
  );
}
