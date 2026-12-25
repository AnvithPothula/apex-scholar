import { signal } from './SignalLab';
import { HOURS, SET_POINT, runLoop } from './FeedbackLab';
import { cycle, cyclin } from './CellCycleLab';

test('signaling: every step amplifies, and a break stops only what comes after it', () => {
  expect(signal({ ligand: 1 })).toMatchObject({ receptor: 1, gprotein: 10, camp: 1000, kinase: 500, glucose: 100000 });
  expect(signal({ ligand: 0 })).toMatchObject({ receptor: 0, camp: 0, glucose: 0 });
  expect(signal({ ligand: 5, change: 'no-bind' })).toMatchObject({ receptor: 0, camp: 0, glucose: 0 });
  expect(signal({ ligand: 0, change: 'stuck-on' }).glucose).toBeGreaterThan(0);
  expect(signal({ ligand: 5, change: 'block-kinase' })).toMatchObject({ camp: 5000, kinase: 0, glucose: 0 });
  // Taking the ligand away ends the response only if cAMP can be broken down.
  expect(signal({ ligand: 0, before: 5 }).glucose).toBe(0);
  expect(signal({ ligand: 0, before: 5, change: 'keep-camp' })).toMatchObject({ receptor: 0, camp: 5000 });
});

test('negative feedback returns to the set point; without the hormone it does not', () => {
  const at = (o, h) => runLoop(o)[Math.round(h / 0.02)].v;
  const peak = (o) => Math.max(...runLoop(o).map((r) => r.v));
  expect(peak({ event: 'meal' })).toBeGreaterThan(115);
  expect(peak({ event: 'meal' })).toBeLessThan(140);
  expect(Math.abs(at({ event: 'meal' }, HOURS) - SET_POINT)).toBeLessThan(1);
  expect(at({ event: 'meal', change: 'no-insulin' }, HOURS)).toBeCloseTo(160, 0);
  expect(at({ event: 'meal', change: 'resistant' }, 3)).toBeGreaterThan(at({ event: 'meal' }, 3) + 20);
  expect(Math.abs(at({ event: 'exercise' }, HOURS) - SET_POINT)).toBeLessThan(1);
  expect(at({ event: 'exercise', change: 'no-glucagon' }, HOURS)).toBeCloseTo(60, 0);
});

test('positive feedback moves away from the start until birth ends it', () => {
  const run = runLoop({ loop: 'labor' });
  const birth = run.findIndex((r) => r.born);
  expect(run[birth].h).toBeGreaterThan(3);
  expect(run[birth].h).toBeLessThan(5.5);
  for (let i = 1; i < birth; i += 1) expect(run[i].v).toBeGreaterThanOrEqual(run[i - 1].v);
  expect(run[run.length - 1].v).toBeLessThan(5);
  expect(Math.max(...runLoop({ loop: 'labor', change: 'blocked' }).map((r) => r.v))).toBe(5);
});

test('each problem is caught at its own checkpoint, and none is caught when they are broken', () => {
  expect(['no-signal', 'damage-g1', 'damage-s', 'unattached'].map((problem) => cycle({ problem }).check)).toEqual(['G₁', 'G₁', 'G₂', 'M']);
  expect(cycle({})).toMatchObject({ stop: null, result: 'two identical cells' });
  expect(cycle({ problem: 'damage-g1', checkpoints: false })).toMatchObject({ stop: null, result: 'mutation passed on' });
  expect(cyclin(23.2)).toBe(1);
  expect(cyclin(24)).toBeLessThan(0.1);
  expect(cyclin(5)).toBeLessThan(0.1);
});
