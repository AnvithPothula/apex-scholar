import React, { useState } from 'react';
import { Legend, SimCard, btn } from './plot';
import { SCRIPTS } from './listenScripts';
import useReader from './useReader';

// A chart and a short spoken report on the same topic (1.A.2, Audio and Chart), or an interview or instructions with no
// chart (presets es-talk, es-steps …, in listenScripts.js). AP world languages 3 and 4. Original to Apex.
// The browser's own speech engine reads the report, so there are no audio files. All numbers are made up.
export const BARS = [[17, 34], [24, 18], [31, 31], [28, 36]];
export const REPORTS = {
  es: { code: 'es-MX', name: 'Spanish', title: 'Jóvenes que hacen esta actividad cada mes', rows: ['Dibujar o diseñar en pantalla', 'Visitar un museo', 'Leer por placer', 'Ir a un concierto'],
    lines: ['Buenos días. Hoy hablamos de los jóvenes y el arte.', 'Según una encuesta, en diez años se ha duplicado el número de jóvenes que dibujan o diseñan en una pantalla.', 'En cambio, las visitas a los museos han bajado seis puntos.', 'La lectura por placer no ha cambiado: casi un tercio de los jóvenes lee cada mes.', 'La profesora Ana Ruiz explica la razón: «Una aplicación es gratis, pero una entrada no lo es».', 'Los jóvenes no son menos creativos. Simplemente crean de otra manera.'] },
  fr: { code: 'fr-FR', name: 'French', title: 'Jeunes qui font cette activité chaque mois', rows: ['Dessiner sur un écran', 'Visiter un musée', 'Lire pour le plaisir', 'Aller à un concert'],
    lines: ['Bonjour à tous. Aujourd’hui, nous parlons des jeunes et de l’art.', 'Selon un sondage, le nombre de jeunes qui dessinent sur un écran a doublé en dix ans.', 'En revanche, les visites de musées ont baissé de six points.', 'La lecture pour le plaisir n’a pas changé\u00a0: près d’un tiers des jeunes lisent chaque mois.', 'La professeure Anne Morel explique pourquoi\u00a0: «\u00a0Une application est gratuite, mais un billet ne l’est pas.\u00a0»', 'Les jeunes ne sont pas moins créatifs. Ils créent simplement autrement.'] },
  de: { code: 'de-DE', name: 'German', title: 'Jugendliche, die das jeden Monat machen', rows: ['Am Bildschirm zeichnen', 'Ein Museum besuchen', 'Zum Vergnügen lesen', 'Auf ein Konzert gehen'],
    lines: ['Guten Morgen. Heute geht es um Jugendliche und Kunst.', 'Laut einer Umfrage hat sich die Zahl der Jugendlichen, die am Bildschirm zeichnen, in zehn Jahren verdoppelt.', 'Dagegen sind die Museumsbesuche um sechs Prozentpunkte gesunken.', 'Beim Lesen hat sich nichts geändert: Fast ein Drittel der Jugendlichen liest jeden Monat zum Vergnügen.', 'Die Professorin Anna Weber nennt den Grund: „Eine App ist kostenlos, eine Eintrittskarte nicht.“', 'Die Jugendlichen sind nicht weniger kreativ. Sie sind nur anders kreativ.'] },
  it: { code: 'it-IT', name: 'Italian', title: 'Giovani che fanno questa attività ogni mese', rows: ['Disegnare su uno schermo', 'Visitare un museo', 'Leggere per piacere', 'Andare a un concerto'],
    lines: ['Buongiorno. Oggi parliamo dei giovani e dell’arte.', 'Secondo un sondaggio, in dieci anni il numero di giovani che disegnano su uno schermo è raddoppiato.', 'Le visite ai musei, invece, sono diminuite di sei punti.', 'La lettura per piacere non è cambiata: quasi un terzo dei giovani legge ogni mese.', 'La professoressa Anna Conti spiega il motivo: «Un’app è gratuita, un biglietto no».', 'I giovani non sono meno creativi. Creano semplicemente in un altro modo.'] },
  zh: { code: 'zh-CN', name: 'Chinese', title: '每个月参加这些活动的年轻人', rows: ['用屏幕画画或设计', '参观博物馆', '为兴趣读书', '听音乐会'],
    lines: ['大家好！今天我们来谈谈年轻人和艺术。', '一项调查显示，十年来，用屏幕画画或设计的年轻人增加了一倍。', '可是，参观博物馆的年轻人减少了六个百分点。', '为兴趣读书的人数没有变化，每个月读书的年轻人差不多占三分之一。', '王教授解释了原因：“手机应用是免费的，门票不是。”', '年轻人的创造力并没有减少，他们只是换了一种方式。'] },
  ja: { code: 'ja-JP', name: 'Japanese', title: '毎月この活動をする若者', rows: ['画面で絵をかく', '美術館に行く', '趣味で本を読む', 'コンサートに行く'],
    lines: ['みなさん、こんにちは。今日は、若者と芸術についてお話しします。', 'アンケートによると、画面で絵をかく若者は、十年で二倍になりました。', '一方、美術館に行く若者は、六ポイント減りました。', '趣味で本を読む若者の割合は変わりません。毎月、三分の一近くが本を読んでいます。', '田中先生は理由をこう説明します。「アプリは無料ですが、美術館の入場料は無料ではありません。」', '若者の創造力がなくなったのではありません。表現のしかたが変わったのです。'] },
};
export default function ListenLab({ preset }) {
  const script = SCRIPTS[preset];
  const { code, name, title, rows, lines, who, intro, play: playName = 'Play the report' } = script || REPORTS[preset] || REPORTS.es;
  const { voice, at, playing, play, stop } = useReader(code);
  const [slow, setSlow] = useState(false);
  const [text, setText] = useState(false);

  return (
    <SimCard title={script ? title : 'Read the chart, then listen'}>
      <p className="text-body-sm text-content-secondary">{intro || 'Study the chart first and guess what the report will say. Then listen twice, as on the exam, before you open the text.'}</p>
      {!script && <>
      <p lang={code} className="mt-4 text-body-sm font-semibold text-content-primary">{title}</p>
      <div className="mt-3 space-y-3">
        {rows.map((r, i) => (
          <div key={r} role="img" aria-label={`${r}: 2016 ${BARS[i][0]}%, 2026 ${BARS[i][1]}%`}>
            <p lang={code} className="text-body-sm text-content-secondary">{r}</p>
            {BARS[i].map((v, j) => (
              <div key={j} className="mt-1 flex items-center gap-2">
                <div className={`h-3 rounded-sm ${j ? 'bg-primary-500' : 'bg-accent-500'}`} style={{ width: `${v * 2}%` }} />
                <span className="text-xs tabular-nums text-content-secondary">{v}%</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3"><Legend items={[['bg-accent-500', '2016'], ['bg-primary-500', '2026']]} /></div>
      </>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" disabled={!voice} onClick={() => (playing ? stop() : play(lines, { rate: slow ? 0.75 : 1, two: !!who }))} className={`${btn(playing)} disabled:opacity-50`}>{playing ? 'Stop' : playName}</button>
        <button type="button" aria-pressed={slow} disabled={!voice || playing} onClick={() => setSlow((v) => !v)} className={`${btn(slow)} disabled:opacity-50`}>Slower</button>
        <button type="button" aria-pressed={text} onClick={() => setText((v) => !v)} className={btn(text)}>{text ? 'Hide the text' : 'Show the text'}</button>
      </div>
      <p aria-live="polite" className="mt-3 text-body-sm text-content-muted">
        {!voice ? `This device has no ${name} voice. Open the text and read it aloud instead.` : playing ? `Reading sentence ${at + 1} of ${lines.length}.` : who ? 'A computer voice reads both speakers, one lower than the other.' : `A computer voice reads the ${script ? 'instructions' : 'report'}.`}
      </p>
      {text && (
        <div lang={code} className="mt-3 rounded bg-base-900 px-4 py-4 text-body">
          {lines.map((l, i) => <p key={l} className={`mb-2 last:mb-0 ${i === at ? 'text-primary-400' : 'text-content-secondary'}`}>{who && <span className="font-semibold">{who[i % 2]}: </span>}{l}</p>)}
        </div>
      )}
    </SimCard>
  );
}
