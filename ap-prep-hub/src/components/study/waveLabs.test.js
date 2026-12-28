import { pressure, wave } from './WaveLab';
import { ENDS, boundary, overlap } from './PulseLab';
import { spacing } from './DopplerLab';
import { standing } from './StandingWaveLab';
import { bright, firstY, gratingAngles, hue, pathDiff } from './SlitLab';
import { FILMS, film } from './FilmLab';

test('a wave repeats every wavelength and every period, and moves right', () => {
  const w = { A: 0.8, f: 1.25, v: 3 };
  const y = wave({ ...w, x: 1, t: 0.4 });
  expect(wave({ ...w, x: 1 + 3 / 1.25, t: 0.4 })).toBeCloseTo(y);
  expect(wave({ ...w, x: 1, t: 0.4 + 1 / 1.25 })).toBeCloseTo(y);
  expect(wave({ ...w, x: 1 + 3 * 0.1, t: 0.5 })).toBeCloseTo(y);
  // pressure is highest where neighbors have moved closest together
  const gap = (x) => wave({ ...w, x: x + 1e-4, t: 0.4 }) - wave({ ...w, x: x - 1e-4, t: 0.4 });
  [0.2, 0.9, 1.7].forEach((x) => expect(Math.sign(pressure({ ...w, x, t: 0.4 }))).toBe(-Math.sign(gap(x))));
});

test('pulses add where they overlap and keep their shapes', () => {
  expect(overlap({ a: 1.5, b: -1, x: 0, t: 4 }).sum).toBeCloseTo(0.5);
  expect(overlap({ a: 1.5, b: -1, x: 3, t: 7 }).sum).toBeCloseTo(1.5);
  ENDS.forEach((e) => expect(boundary({ ...e, x: -3, t: 7 })).toBeCloseTo(e.r));
  ENDS.filter((e) => e.v).forEach((e) => {
    [3.4, 4, 4.7].forEach((t) => expect(boundary({ ...e, x: 1e-9, t })).toBeCloseTo(boundary({ ...e, x: 0, t }))); // the rope doesn't break
    // slower past the boundary means an inverted reflection, and energy adds up
    expect(e.r < 0).toBe(e.v < 1);
    expect(e.r ** 2 + ((1 + e.r) ** 2) / e.v).toBeCloseTo(1);
  });
  expect(boundary({ ...ENDS[0], x: 0, t: 4 })).toBeCloseTo(0);
  expect(boundary({ ...ENDS[1], x: 0, t: 4 })).toBeCloseTo(2);
});

test('crests bunch up ahead of a moving source', () => {
  expect(spacing(0)).toEqual({ front: 1, behind: 1, riding: 1 });
  expect(spacing(0.5)).toEqual({ front: 0.5, behind: 1.5, riding: 1 });
});

test('standing waves fit their ends', () => {
  expect(standing({ region: 'string', i: 3, L: 0.6, v: 300 }).f).toBeCloseTo(750);
  expect(standing({ region: 'closed', i: 2, L: 0.85, v: 340 })).toMatchObject({ n: 3 });
  expect(standing({ region: 'closed', i: 2, L: 0.85, v: 340 }).f).toBeCloseTo(300);
  ['string', 'open', 'closed'].forEach((region) => [1, 2, 5].forEach((i) => {
    const s = standing({ region, i, L: 0.6, v: 340 });
    s.spots.forEach((q) => expect(Math.abs(s.shape(q.x))).toBeCloseTo(q.node ? 0 : 1));
    expect(s.spots[s.spots.length - 1].x).toBeCloseTo(0.6);
    expect(s.spots[0].node).toBe(region !== 'open');
    expect(s.spots[s.spots.length - 1].node).toBe(region === 'string');
  }));
});

test('slits: whole wavelengths are dark for one slit and bright for two', () => {
  const s = { gap: 0.2, L: 2, nm: 600 };
  expect(firstY(s)).toBeCloseTo(6);
  expect(pathDiff({ ...s, y: 6 })).toBeCloseTo(1);
  expect(bright({ kind: 'single', ...s, y: 6 })).toBeCloseTo(0);
  expect(bright({ kind: 'double', ...s, y: 6 })).toBeGreaterThan(0.75);
  expect(bright({ kind: 'double', ...s, y: 3 })).toBeCloseTo(0);
  expect(bright({ kind: 'double', ...s, y: 0 })).toBe(1);
  expect(gratingAngles({ nm: 500, lines: 500 })[1]).toBeCloseTo(14.48, 1);
  expect(gratingAngles({ nm: 500, lines: 500 })).toHaveLength(4);
  [400, 550, 700].forEach((nm) => expect(hue(nm)).toMatch(/^hsl\(\d+ 95% 58%\)$/));
});

test('thin films', () => {
  const [soap, oil, coat] = FILMS;
  expect(film({ n: soap.n, nm: 532, t: 0 }).bright).toBeCloseTo(0);
  expect(film({ n: soap.n, nm: 532, t: 100 }).bright).toBeCloseTo(1);
  expect(film({ n: coat.n, nm: 552, t: 100 }).bright).toBeCloseTo(0);
  expect(oil.n && film({ n: oil.n, nm: 580, t: 100 }).bright).toBeCloseTo(1);
  expect([soap, oil, coat].map((f) => film({ n: f.n, nm: 500, t: 9 }).flips)).toEqual([[true, false], [true, false], [true, true]]);
});
