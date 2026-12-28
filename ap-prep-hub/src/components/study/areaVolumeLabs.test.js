import { CURVES, average } from './AverageLab';
import { REGIONS } from './AreaBetweenLab';
import { BASES, SHAPES, volume } from './CrossSectionLab';
import { SPINS } from './RevolveLab';
import { ARCS, chords } from './ArcLengthLab';
import { MOTIONS, traveled } from './ParticleLab';
import { integrate } from '../../utils/widgetSpec';

/** Midpoint sum: slower than Simpson, but fine where a square root starts vertically. */
const sum = (f, a, b, n = 20000) => { let s = 0; for (let i = 0; i < n; i++) s += f(a + ((b - a) * (i + 0.5)) / n); return (s * (b - a)) / n; };

describe('area and volume labs (Calculus 8)', () => {
  it('averages a function', () => {
    CURVES.forEach((c) => {
      expect(sum(c.f, 0, c.b)).toBeCloseTo(c.area, 3);
      c.at.forEach((x) => expect(c.f(x)).toBeCloseTo(average(c), 9));
    });
  });
  it('adds slices up to the area between curves', () => {
    Object.values(REGIONS).forEach((r) => r.cuts.forEach((c) => {
      [0.2, 0.6, 1].forEach((t) => {
        const v = c.from + t * (c.to - c.from);
        expect(c.area(v)).toBeCloseTo(sum((u) => c.hi(u) - c.lo(u), c.from, v), 3);
        expect(c.hi(v)).toBeGreaterThanOrEqual(c.lo(v) - 1e-9);
      });
      expect(c.area(c.from)).toBeCloseTo(0, 9);
    }));
    expect(REGIONS.y.cuts.map((c) => c.area(c.to))).toEqual([expect.closeTo(4.5, 9), expect.closeTo(4.5, 9)]);
    const [cross] = REGIONS.cross.cuts;
    expect([cross.area(2), cross.signed(2)]).toEqual([8, 0]);
  });
  it('builds solids from cross sections', () => {
    BASES.forEach((b) => expect(b.sq(b.to) - b.sq(b.from)).toBeCloseTo(integrate((x) => b.s(x) ** 2, b.from, b.to), 6));
    SHAPES.forEach(({ k, pts }) => { // the outline drawn has the area that the formula says
      const area = Math.abs(pts.reduce((s, [x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return s + x * v - u * y; }, 0)) / 2;
      expect(Math.abs(area - k)).toBeLessThan(0.003);
    });
    expect(volume(BASES[0], SHAPES[0])).toBe(8);
    expect(volume(BASES[2], SHAPES[0])).toBeCloseTo(128 / 3, 9);
    expect(volume(BASES[2], SHAPES[5])).toBeCloseTo((16 * Math.PI) / 3, 9); // a half ball of radius 2
  });
  it('spins regions into solids', () => {
    Object.values(SPINS).forEach((s) => s.axes.forEach((c) => {
      expect(c.sq(c.to)).toBeCloseTo(sum((u) => c.R(u) ** 2 - c.r(u) ** 2, 0, c.to), 3);
      const [, top, bottom] = c.pi.match(/^(?:\\frac\{)?(\d+)\\pi(?:\}\{(\d+)\})?$/);
      expect(c.sq(c.to)).toBeCloseTo(top / (bottom || 1), 9);
      expect(Boolean(c.rt)).toBe(c.r(c.to / 2) > 0);
    }));
    const v = (s, id) => SPINS[s].axes.find((c) => c.id === id).sq(SPINS[s].axes.find((c) => c.id === id).to);
    expect(v('under', 'y0') + v('above', 'y0')).toBeCloseTo(16, 9); // together they fill a cylinder
    expect(v('under', 'x0') + v('above', 'x0')).toBeCloseTo(32, 9);
  });
  it('measures curves', () => {
    ARCS.forEach((a) => {
      expect(a.length).toBeCloseTo(sum((x) => Math.hypot(1, a.d(x)), 0, a.b), 6);
      expect(chords(a, 1).total).toBeLessThan(chords(a, 20).total);
      expect(chords(a, 20).total).toBeLessThan(a.length);
    });
  });
  it('tells distance from displacement', () => {
    expect(traveled('cubic', 4)).toEqual({ displacement: 4, distance: 12 });
    MOTIONS.forEach((m) => expect(traveled(m.id, m.end).distance).toBeCloseTo(sum((t) => Math.abs(m.v(t)), 0, m.end), 3));
  });
});
