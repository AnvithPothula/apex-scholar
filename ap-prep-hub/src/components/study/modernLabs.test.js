import { energy, jump, orbit } from './AtomLab';
import { SUN, glow, peak, perArea, total } from './BlackbodyLab';
import { METALS, flight, photo, trip } from './PhotoLab';
import { LC, compton } from './ComptonLab';
import { N0, half, leftAt, sample } from './DecayLab';
import { DECAYS, NUCLIDES, SYMBOL, decay } from './NuclideLab';

test('hydrogen: the visible lines, and orbits that hold n waves', () => {
  expect([3, 4, 5, 6].map((n) => Math.round(jump(n, 2).nm))).toEqual([656, 486, 434, 410]);
  expect(jump(3, 2)).toMatchObject({ emits: true, kind: 'visible' });
  expect(jump(1, 2)).toMatchObject({ emits: false, kind: 'ultraviolet' });
  expect(jump(4, 3).kind).toBe('infrared');
  // F = ma for the circular orbit gives the same energy as −13.6/n²: E = −½ k e²/r
  [1, 2, 3].forEach((n) => {
    expect(-0.5 * (9e9 * 1.6e-19) / (orbit(n).r * 1e-9)).toBeCloseTo(energy(n), 1);
    expect((2 * Math.PI * orbit(n).r) / orbit(n).wave).toBeCloseTo(n);
  });
});

test('blackbody: Wien, Stefan–Boltzmann, and hotter is brighter at every wavelength', () => {
  expect(peak(SUN)).toBeCloseTo(500);
  expect(glow(500, SUN)).toBeCloseTo(1);
  [3000, 6000, 8000].forEach((T) => { expect(glow(peak(T), T)).toBeGreaterThan(glow(peak(T) - 40, T)); expect(glow(peak(T), T)).toBeGreaterThan(glow(peak(T) + 40, T)); });
  [200, 500, 1000, 2000].forEach((nm) => expect(glow(nm, 5000)).toBeGreaterThan(glow(nm, 4000)));
  expect(perArea(6000) / perArea(3000)).toBeCloseTo(16);
  expect(total(SUN / 2, 4)).toBeCloseTo(1);
});

test('photoelectric effect: threshold, stopping voltage, and brightness only changes the current', () => {
  const at = (o) => photo({ phi: 2.4, f: 8, light: 4, V: 0, ...o });
  expect(at({}).K).toBeCloseTo(0.912);
  expect(at({ light: 8 }).K).toBe(at({}).K);
  expect(at({ light: 8 }).current).toBe(2 * at({}).current);
  expect(at({ f: 5, light: 10 }).current).toBe(0);
  expect(at({ V: 0.92 }).current).toBe(0);
  expect(at({ V: 0.9 }).current).toBeGreaterThan(0);
  METALS.forEach(({ phi }) => expect(photo({ phi, f: photo({ phi, f: 5, light: 1, V: 0 }).f0, light: 1, V: 0 }).K).toBeCloseTo(0));
  // an electron crosses only if K > V
  const farthest = (K, V) => Math.max(...Array.from({ length: 600 }, (_, i) => flight(K, V, i / 100) ?? 0));
  expect(farthest(1, 2)).toBeCloseTo(0.5, 2);
  expect(farthest(2, 1)).toBeGreaterThan(0.95);
  // the flight ends at the second plate, or back at the first
  expect(flight(2, 1, trip(2, 1) - 1e-6)).toBeCloseTo(1, 3);
  expect(flight(2, 0, trip(2, 0) - 1e-6)).toBeCloseTo(1, 3);
  expect(flight(1, 2, trip(1, 2) - 1e-6)).toBeCloseTo(0, 3);
});

test('Compton: energy and momentum are kept', () => {
  expect(LC).toBeCloseTo(6.63e-34 / (9.11e-31 * 3e8) / 1e-12, 2);
  [[5, 60], [1, 135], [50, 180], [10, 90]].forEach(([l0, deg]) => {
    const s = compton(l0, deg);
    const mc2 = 1240 / LC; // keV
    expect(Math.hypot(s.pe, mc2) - mc2).toBeCloseTo(s.K, 6); // the electron's energy from its momentum
  });
  expect(compton(5, 0)).toMatchObject({ shift: 0, K: 0 });
  expect(compton(20, 180).shift).toBeCloseTo(4.86);
});

test('decay: a sample follows the exponential, and starts whole', () => {
  [1, 2, 3, 4, 5, 6].forEach((seed) => {
    const times = sample(seed);
    expect(leftAt(times, 0.1, 0)).toBe(N0);
    expect(Math.abs(leftAt(times, 0.1, half(0.1)) - 100)).toBeLessThan(25);
  });
  expect(sample(1)).not.toEqual(sample(2));
});

test('decay types: nucleons, charge and leptons balance, and every product has a name', () => {
  NUCLIDES.forEach((n) => Object.keys(DECAYS).forEach((k) => {
    const d = decay(n, k);
    expect(SYMBOL[d.Z]).toBeTruthy();
    expect(DECAYS[k].out.reduce((s, o) => s + o[3], 0)).toBe(0);
  }));
  expect(decay(NUCLIDES[0], 'minus')).toEqual({ A: 14, Z: 7 });
  expect(decay(NUCLIDES[1], 'plus')).toEqual({ A: 18, Z: 8 });
  expect(decay(NUCLIDES[2], 'alpha')).toEqual({ A: 237, Z: 93 });
});
