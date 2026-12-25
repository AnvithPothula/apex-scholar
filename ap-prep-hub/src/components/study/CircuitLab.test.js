import { solve } from './CircuitLab';
import { potential, walk } from './VoltageLoopLab';
import { rc } from './RCLab';
import { wire } from './WireLab';

const R = [4, 6, 12];
const go = (layout, state, r = 0) => solve({ layout, R, state, emf: 12, r });

test('series, parallel and mixed circuits', () => {
  expect(go('series')).toMatchObject({ Req: 22 });
  expect(go('series').bulbs.reduce((s, b) => s + b.V, 0)).toBeCloseTo(12);
  expect(go('parallel').Req).toBeCloseTo(2);
  expect(go('parallel').bulbs.map((b) => b.I)).toEqual([3, 2, 1]);
  const m = go('mixed');
  expect(m.Req).toBeCloseTo(8);
  expect(m.bulbs.map((b) => b.V)).toEqual([6, 6, 6]);
  expect(m.bulbs[0].I).toBeCloseTo(m.bulbs[1].I + m.bulbs[2].I);
});

test('energy balances, also with internal resistance', () => {
  ['series', 'parallel', 'mixed'].forEach((layout) => {
    const s = go(layout, undefined, 1);
    expect(s.V).toBeCloseTo(12 - s.I);
    expect(s.bulbs.reduce((sum, b) => sum + b.P, 0)).toBeCloseTo(s.I * s.V);
  });
});

test('unscrewing a bulb', () => {
  expect(go('series', ['in', 'out', 'in'])).toMatchObject({ I: 0, bulbs: [{ V: 0 }, { V: 12 }, { V: 0 }] });
  expect(go('series', ['out', 'out', 'in']).bulbs[0].V).toBeNull();
  expect(go('parallel', ['out', 'in', 'in']).bulbs[1].P).toBeCloseTo(24);
  const m = go('mixed', ['in', 'out', 'in']);
  expect(m.bulbs[0].P).toBeLessThan(go('mixed').bulbs[0].P);
  expect(m.bulbs[2].P).toBeGreaterThan(go('mixed').bulbs[2].P);
  expect(go('mixed', ['in', 'out', 'out']).bulbs[1].V).toBe(12);
  expect(go('mixed', ['out', 'in', 'in']).bulbs[0].V).toBe(12);
});

test('shorting a bulb', () => {
  expect(go('series', ['short', 'in', 'in']).I).toBeCloseTo(12 / 18);
  const dead = go('parallel', ['short', 'in', 'in']);
  expect(dead).toMatchObject({ I: Infinity, V: 0 });
  expect(dead.bulbs.map((b) => b.P)).toEqual([0, 0, 0]);
  expect(go('parallel', ['short', 'in', 'in'], 2)).toMatchObject({ I: 6, V: 0, bulbs: [{ I: 6 }, { I: 0 }, { I: 0 }] });
  const all = ['in', 'out', 'short'];
  ['series', 'parallel', 'mixed'].forEach((l) => all.forEach((a) => all.forEach((b) => all.forEach((c) => [0, 1].forEach((r) => {
    const s = go(l, [a, b, c], r);
    expect([s.I, s.V, ...s.bulbs.flatMap((x) => [x.I, x.V ?? 0, x.P])].some(Number.isNaN)).toBe(false);
  })))));
});

test('a walk around a loop ends at the potential where it began', () => {
  [{ e1: 12, r: 1, R1: 3, R2: 8 }, { e1: 6, e2: -12, r: 0.5, R1: 2, R2: 5 }, { e1: 9, e2: 3, R1: 4, R2: 8 }].forEach((set) => {
    expect(potential(walk(set).changes, 1e4)).toBeCloseTo(0);
  });
  expect(walk({ e1: 12, r: 1, R1: 3, R2: 8 }).I).toBe(1);
  expect(walk({ e1: 6, e2: -12, R1: 4, R2: 8 }).I).toBe(-0.5);
});

test('an RC circuit reaches 63% after one time constant', () => {
  const set = { R: 4, C: 0.5 };
  expect(rc({ ...set, mode: 'charge', t: 0 })).toMatchObject({ tau: 2, V: 0, I: 2.5 });
  expect(rc({ ...set, mode: 'charge', t: 2 }).V).toBeCloseTo(6.32);
  expect(rc({ ...set, mode: 'discharge', t: 2 }).V).toBeCloseTo(3.68);
  expect(rc({ ...set, mode: 'discharge', t: 0 }).U).toBeCloseTo(25);
});

test('resistance of a wire', () => {
  const base = { metal: 'copper', len: 2, dia: 0.5 };
  expect(wire(base).R).toBeCloseTo(0.173, 3);
  expect(wire({ ...base, len: 4 }).R / wire(base).R).toBeCloseTo(2);
  expect(wire({ ...base, dia: 1 }).R / wire(base).R).toBeCloseTo(0.25);
  expect(wire({ ...base, temp: 120 }).R / wire(base).R).toBeCloseTo(1.39);
});
