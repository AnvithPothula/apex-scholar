import { DAY, DEPTH, inWall, inside } from './AdobeLab';
import { load, pose, stage } from './PoseLab';
import { LIMIT, cover } from './SpanLab';

test('a kouros is level and symmetrical, and contrapposto tilts hips and shoulders opposite ways', () => {
  const a = pose(0);
  expect(a.hipL[1]).toBe(a.hipR[1]);
  expect(a.shL[1]).toBe(a.shR[1]);
  expect(load(0)).toBe(50);
  const c = pose(1);
  expect(c.hipL[1]).toBeLessThan(c.hipR[1]);   // the hip over the working leg is higher
  expect(c.shL[1]).toBeGreaterThan(c.shR[1]);  // and that shoulder is lower
  expect([0, 0.5, 1].map((w) => stage(w)[1])).toEqual(['Archaic', 'between the two', 'Classical contrapposto']);
});

test('beams need columns, and vaults and domes keep the room open up to a limit', () => {
  expect(cover('beam', 6)).toEqual({ rows: 0, open: 6, works: true });
  expect(cover('beam', 7)).toEqual({ rows: 1, open: 3.5, works: true });
  expect(cover('beam', 50).rows).toBe(8);
  expect(cover('vault', LIMIT.vault).works).toBe(true);
  expect(cover('vault', 26).works).toBe(false);
  expect(cover('dome', 43)).toEqual({ rows: 0, open: 43, works: true });
  expect(cover('dome', 44).works).toBe(false);
});

test('a thicker mud wall lets in less heat, later', () => {
  expect(DEPTH).toBeCloseTo(9.43, 1);
  expect(inWall(0, DAY.peak)).toBe(DAY.high);
  expect(inWall(0, DAY.peak - 12)).toBeCloseTo(DAY.low);
  const [thin, thick] = [inside(10), inside(100)];
  expect(thin.high - thin.low).toBeCloseTo(15 * Math.exp(-10 / DEPTH));
  expect(inWall(10, DAY.peak + thin.lag)).toBeCloseTo(thin.high); // it peaks when the readout says so
  expect(thin.lag).toBeCloseTo(4.05, 1);
  expect(thick.high - thick.low).toBeLessThan(0.01);
});
