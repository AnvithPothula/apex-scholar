import { KINDS, NEXT, TALKS, VERDICTS, join } from './ConnectorLab';
import { BARS, REPORTS } from './ListenLab';
import { pickVoice } from './useReader';
import { SCRIPTS } from './listenScripts';

const SIX = ['es', 'fr', 'de', 'it', 'zh', 'ja'];

test('each connector fits exactly one second sentence, in all six languages', () => {
  expect(Object.keys(TALKS)).toEqual(SIX);
  VERDICTS.forEach((row, k) => {
    expect(row).toHaveLength(NEXT.length);
    expect(row.map(([v]) => v).filter((v) => v === 'fits')).toHaveLength(1);
    expect(row[k][0]).toBe('fits');
  });
  SIX.forEach((id) => {
    const all = KINDS.flatMap((_, k) => NEXT.map((__, n) => join(id, k, n).join(' ')));
    expect(new Set(all).size).toBe(16);
  });
  expect(join('de', 0, 0)[2]).toBe('ist es an diesem Tag voll.');
  expect(join('de', 3, 0)[2]).toBe('es ist an diesem Tag voll.');
  expect(join('ja', 3, 3).join('')).toMatch(/からです。$/);
});

test('the spoken report agrees with the chart: doubled, down six points, unchanged near a third', () => {
  expect(BARS[0][1]).toBe(2 * BARS[0][0]);
  expect(BARS[1][0] - BARS[1][1]).toBe(6);
  expect(BARS[2][0]).toBe(BARS[2][1]);
  expect(Object.keys(REPORTS)).toEqual(SIX);
  SIX.forEach((id) => { expect(REPORTS[id].rows).toHaveLength(4); expect(REPORTS[id].lines).toHaveLength(6); });
});

test('the voice matches the language, and Mandarin never falls back to Cantonese', () => {
  const v = (lang) => ({ lang });
  expect(pickVoice([v('en-US'), v('es-ES'), v('es_MX')], 'es-MX').lang).toBe('es_MX');
  expect(pickVoice([v('es-ES')], 'es-MX').lang).toBe('es-ES');
  expect(pickVoice([v('zh-HK')], 'zh-CN')).toBeNull();
  expect(pickVoice([], 'fr-FR')).toBeNull();
});

test('every language has an interview with two speakers, and the four European ones have instructions', () => {
  SIX.forEach((id) => { expect(SCRIPTS[`${id}-talk`].who).toHaveLength(2); expect(SCRIPTS[`${id}-talk`].lines).toHaveLength(6); });
  SIX.slice(0, 4).forEach((id) => expect(SCRIPTS[`${id}-steps`].lines).toHaveLength(7));
});
