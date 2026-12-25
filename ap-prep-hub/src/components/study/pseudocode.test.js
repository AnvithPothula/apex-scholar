import pack from '../../data/packs/apComputerSciencePrinciplesUnit3';
import { PROGRAMS, runProgram, show } from './pseudocode';

const output = (src, opts) => { const r = runProgram(src, opts); expect(r.error).toBeNull(); return r.steps[r.steps.length - 1]?.out.trim(); };
const errorOf = (src) => runProgram(src).error?.message;

describe('exam pseudocode', () => {
  it('runs every built-in program to its known answer', () => {
    const answers = {
      Copy: '2 1', Swap: '8 5', MOD: '2 15', Strings: 'AdaL', 'Nested IF': '10', 'Find the bug': 'B',
      'Repeat n times': '15', 'Repeat until': '6', Robot: '', 'List procedures': '7 4', Maximum: '79', 'Remove all 8s': '[3, 5]',
      'Return a value': '22', 'Return early': 'true', 'Roll two dice': '8', 'Coin flips': '20',
    };
    Object.values(PROGRAMS).flat().forEach((p) => expect([p.title, output(p.code, { grid: p.grid, random: () => 0.51 })]).toEqual([p.title, answers[p.title]]));
    const { grid, code } = PROGRAMS.loops[2];
    const end = runProgram(code, { grid }).steps.pop().robot;
    expect(grid[end.y][end.x]).toBe('G');
  });

  it('follows the reference sheet', () => {
    expect(output('DISPLAY(17 MOD 5)\nDISPLAY(17 / 5)\nDISPLAY(2 + 3 * 4 MOD 5)')).toBe('2 3.4 4');
    expect(output('DISPLAY(NOT true OR true AND false)\nDISPLAY(5 ≠ 5)\nDISPLAY(3 <= 3)')).toBe('false false true');
    expect(output('a ← [1, 2]\nb ← a\nAPPEND(b, 3)\nDISPLAY(a)\nDISPLAY(b)')).toBe('[1, 2] [1, 2, 3]'); // a copy
    expect(output('x ← 9\nREPEAT UNTIL(x > 5)\n{\nx ← x + 1\n}\nDISPLAY(x)')).toBe('9'); // body never runs
    expect(output('INS ← [1, 2]\nINSERT(INS, 3, 9)\nDISPLAY(INS)')).toBe('[1, 2, 9]');
  });

  it('explains mistakes with the line they are on', () => {
    expect(errorOf('a ← [1, 2]\nDISPLAY(a[0])')).toMatch(/start at index 1/);
    expect(errorOf('a ← [1, 2]\nDISPLAY(a[3])')).toMatch(/has 2 elements/);
    expect(errorOf('x = 5')).toMatch(/Use ← to assign/);
    expect(errorOf('DISPLAY(y)')).toBe('y has no value yet');
    expect(errorOf('IF(true)\n{\nx ← 1\n}\nELSE IF(false)\n{\n}')).toMatch(/no ELSE IF/);
    expect(errorOf('IF(true)\n{\nx ← 1')).toMatch(/never closed/);
    expect(runProgram('x ← 1\n\nx ← x / 0').error.line).toBe(3);
    expect(errorOf('MOVE_FORWARD()')).toMatch(/no robot/);
  });

  it('stops an infinite loop', () => {
    const r = runProgram('x ← 1\nREPEAT UNTIL(x = 0)\n{\nx ← x + 1\n}');
    expect(r.capped).toBe(true);
    expect(r.steps).toHaveLength(400);
    expect(errorOf('PROCEDURE f()\n{\nRETURN(f())\n}\nf()')).toMatch(/keeps calling itself/);
    expect(show(0.1 + 0.2)).toBe('0.3');
  });
});

// Runs every program a question asks "what does this program display" about,
// and checks that choice 0 is what it shows.
it('CSP Unit 3 programs display what the answer key says', () => {
  const questions = pack.sections.flatMap((s) => [s.precheck, ...s.checkpoints]).filter((q) => /What does this program display/.test(q.question));
  expect(questions.length).toBeGreaterThan(8);
  questions.forEach((q) => {
    const [intro, src] = q.question.split('```');
    const given = intro.match(/(\w+ ← \[.*\])/);
    const { steps, error } = runProgram((given ? given[1] : '') + src);
    expect([q.question, error]).toEqual([q.question, null]);
    expect(steps[steps.length - 1].out.trim()).toBe(q.choices[0]);
  });
});
