import { snell } from './SnellLab';
import { bounce } from './RoughMirrorLab';
import { H, image, rays } from './ImageLab';

test('Snell’s law and the critical angle', () => {
  expect(snell(1, 1.33, 40).out).toBeCloseTo(28.9, 1);
  expect(snell(1, 1.33, 40).critical).toBeNull();
  expect(snell(1.5, 1, 0).out).toBe(0);
  expect(snell(1.5, 1, 0).critical).toBeCloseTo(41.8, 1);
  expect(snell(1.5, 1, 41).out).toBeGreaterThan(75);
  expect(snell(1.5, 1, 42).out).toBeNull();
});

test('a smooth surface keeps rays parallel, a rough one spreads them', () => {
  expect(new Set(bounce(30, 0).map((r) => r.out))).toEqual(new Set([30]));
  bounce(30, 10).forEach((r) => expect(r.out - r.tilt).toBeCloseTo(30 + r.tilt, 9)); // equal angles about its own normal
});

test('mirror and lens equation', () => {
  expect(image(20, 30).si).toBeCloseTo(-60);
  expect(image(20, 30).real).toBe(false);
  expect(image(20, 30).M).toBeCloseTo(3);
  expect(image(30, -20).si).toBeCloseTo(-12);
  expect(image(15, 10).si).toBeCloseTo(30);
  expect(image(25, Infinity)).toEqual({ si: -25, M: 1, real: false });
  expect(image(20, 20).real).toBeNull();
});

test('every principal ray passes through the image', () => {
  [[30, 20], [50, 20], [12, 20], [30, -20], [15, 10], [25, Infinity]].forEach(([so, f]) => {
    const { si, M } = image(so, f);
    expect(rays(so, f).length).toBeGreaterThan(1);
    rays(so, f).forEach((r) => expect(r.y + r.slope * si).toBeCloseTo(H * M, 6));
  });
});
