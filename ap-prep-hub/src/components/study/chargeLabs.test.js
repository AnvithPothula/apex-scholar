import { coulomb, pairEnergy } from './CoulombLab';
import { stage } from './ChargingLab';
import { capacitor } from './CapacitorLab';
import { PARTICLES, flight } from './PlateLab';
import { chargeSum } from './ChargeSumLab';
import { SOURCE_IDS, potentialAt } from './PotentialLab';

test('Coulomb force is inverse square and pair energy is inverse', () => {
  expect(coulomb(2, -3, 0.3)).toBeCloseTo(0.6, 10);
  expect(coulomb(2, 3, 0.6) / coulomb(2, 3, 0.3)).toBeCloseTo(0.25, 10);
  expect(pairEnergy(2, -3, 0.3)).toBeCloseTo(-0.18, 10);
});

test('charging conserves charge; contact gives the rod’s sign, induction the opposite, an insulator none', () => {
  [-1, 1].forEach((s) => ['contact', 'induction', 'insulator'].forEach((m) => {
    const { last } = stage(m, s, 0);
    for (let i = 0; i <= last; i += 1) { const x = stage(m, s, i); expect(x.rod + x.ball + x.earth).toBe(6 * s); }
    expect(stage(m, s, last).ball * s || 0).toBe({ contact: 3, induction: -3, insulator: 0 }[m]);
  }));
  expect(stage('insulator', 1, 1).force).toBe('attract');
  expect(stage('contact', 1, 2).force).toBe('repel');
});

test('capacitor: fixed V when connected, fixed Q when not', () => {
  const a = capacitor({ A: 100, d: 1, k: 1, v: 12 });
  expect(a.C).toBeCloseTo(88.5e-12, 14);
  const wider = capacitor({ A: 100, d: 2, k: 1, q: a.Q });
  expect(wider.V).toBeCloseTo(24, 8);
  expect(wider.E).toBeCloseTo(a.E, 4);
  expect(wider.U / a.U).toBeCloseTo(2, 8);
  const slab = capacitor({ A: 100, d: 1, k: 3, v: 12 });
  expect(slab.Q / a.Q).toBeCloseTo(3, 8);
  expect(slab.E).toBeCloseTo(a.E, 4);
});

test('the deflection VL²/(4dVa) is the same for every particle, and energy is conserved', () => {
  PARTICLES.forEach(({ id, q }) => {
    const f = flight(id, 500, 100);
    expect(Math.abs(f.y(0.1))).toBeCloseTo(0.0125, 8);
    expect(Math.sign(f.y(0.1))).toBe(-Math.sign(q)); // top plate positive
    const gained = Math.abs(q) * (500 + (100 / 0.04) * 0.0125);
    expect(f.K(0.1) / gained).toBeCloseTo(1, 8);
  });
  const hit = flight('electron', 200, 200);
  expect(hit.hits).toBe(true);
  expect(hit.y(hit.end)).toBeCloseTo(0.02, 8);
});

test('pieces of charge add up to the exact integrals', () => {
  ['ring', 'arc', 'end', 'middle'].forEach((shape) => [0.05, 0.3].forEach((d) => {
    const s = chargeSum(shape, 2000, d);
    expect(s.V / s.exactV).toBeCloseTo(1, 4);
    expect(Math.hypot(s.Ex, s.Ey) / s.exactE).toBeCloseTo(1, 4);
    expect(s.Ex).toBeGreaterThan(0);
  }));
  expect(chargeSum('ring', 1, 0.15).V).toBeCloseTo(chargeSum('ring', 1, 0.15).exactV, 8);
  expect(chargeSum('end', 1, 0.05).V).toBeLessThan(0.9 * chargeSum('end', 1, 0.05).exactV);
});

test('the field is minus the slope of the potential for every source', () => {
  SOURCE_IDS.forEach((id) => [2.3, 2.9].forEach((x) => {
    const slope = (potentialAt(id, x + 1e-5).V - potentialAt(id, x - 1e-5).V) / 2e-5;
    expect(potentialAt(id, x).E).toBeCloseTo(-slope, 2);
  }));
});
