import SUBJECT_COLORS from './subjectColors';
import { getAvailableSubjects } from './comprehensiveCurriculum';

test('every course has its own color', () => {
  expect(getAvailableSubjects().filter((k) => !SUBJECT_COLORS[k])).toEqual([]);
});

test('no two courses share a color', () => {
  const used = Object.values(SUBJECT_COLORS).map((c) => c.accent);
  expect(new Set(used).size).toBe(used.length);
});

test('math is red, English blue, science green and social studies orange', () => {
  const hue = (key) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(SUBJECT_COLORS[key].accent.slice(i, i + 2), 16));
    const max = Math.max(r, g, b);
    const d = max - Math.min(r, g, b);
    const h = max === r ? (g - b) / d : max === g ? 2 + (b - r) / d : 4 + (r - g) / d;
    return (h * 60 + 360) % 360;
  };
  const hues = (...keys) => keys.map((k) => Math.round(hue(k)));
  const outside = (list, from, to) => list.filter((h) => h < from || h > to);
  const red = hues('calculusAB', 'calculusBC', 'precalculus', 'statistics').map((h) => (h + 20) % 360); // reds straddle 0
  expect(outside(red, 0, 25)).toEqual([]);
  expect(outside(hues('englishLanguageAndComposition', 'englishLiteratureAndComposition'), 200, 230)).toEqual([]);
  expect(outside(hues('biology', 'chemistry', 'environmentalScience', 'physics1', 'physics2', 'physicsC_Mechanics', 'physicsC_ElectricityMagnetism'), 90, 160)).toEqual([]);
  expect(outside(hues('usHistory', 'worldHistory', 'europeanHistory', 'africanAmericanStudies', 'humanGeography', 'usGovernmentPolitics', 'comparativeGovernment', 'macroeconomics', 'microeconomics', 'psychology'), 14, 38)).toEqual([]);
});
