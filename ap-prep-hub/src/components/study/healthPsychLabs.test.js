import { outcome } from './DiathesisLab';
import { stressAt } from './StressResponseLab';

it('diathesis-lab: the same stress gives different outcomes', () => {
  expect(outcome(20, 40)).toEqual({ total: 60, develops: false });
  expect(outcome(70, 40)).toEqual({ total: 110, develops: true });
  expect(outcome(90, 0).develops).toBe(false);
  expect(outcome(60, 40).develops).toBe(true);
});

it('stress-response-lab: dips, holds, then falls lowest', () => {
  expect(stressAt(0)).toMatchObject({ level: 50, stage: { id: 'alarm' } });
  expect(stressAt(7).level).toBe(32);
  expect(stressAt(40)).toMatchObject({ level: 80, stage: { id: 'resistance' } });
  expect(stressAt(100)).toMatchObject({ level: 14, stage: { id: 'exhaustion' } });
});
