import { runMemory } from './MemoryLab';

const last = (p, c) => { const { steps } = runMemory(p, c); return steps[steps.length - 1]; };

describe('memory-lab', () => {
  it('shares a static variable and copies an instance variable', () => {
    expect(last('shared', 'on').shared).toEqual({ sold: 2 });
    expect(Object.values(last('shared', 'on').objects).map((o) => o.fields.number)).toEqual([1, 2]);
    expect(Object.values(last('shared', 'off').objects).map((o) => o.fields)).toEqual([{ sold: 1, number: 1 }, { sold: 1, number: 1 }]);
    expect(last('shared', 'on').frames[0].vars).toEqual({ a: { ref: 1 }, b: { ref: 2 }, c: { ref: 1 } });
  });
  it('passes copies, so only the object changes', () => {
    ['on', 'off'].forEach((c) => {
      expect(last('pass', c).frames).toEqual([{ name: 'main', vars: { x: 5, mine: { ref: 1 } } }]);
      expect(last('pass', c).objects).toEqual({ 1: { type: 'Account', fields: { balance: 150 } } });
    });
  });
  it('needs this when a parameter hides an instance variable', () => {
    expect(last('self', 'on').objects[1].fields).toEqual({ name: '"Rex"', age: 4 });
    expect(last('self', 'off').objects[1].fields).toEqual({ name: '"Rex"', age: 0 });
  });
  it('points every step at a real line of code', () => {
    ['shared', 'pass', 'self'].forEach((p) => ['on', 'off'].forEach((c) => {
      const { code, steps } = runMemory(p, c);
      steps.forEach((s) => expect(code[s.line].trim().length).toBeGreaterThan(1));
    }));
  });
});
