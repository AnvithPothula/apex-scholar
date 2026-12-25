// A small interpreter for the pseudocode on the AP Computer Science Principles
// exam reference sheet, so students can edit a program and step through it.
// runProgram() executes the whole program up front and returns one snapshot
// per step, which makes stepping backward free.

const MAX_STEPS = 400;
const KEYWORDS = ['IF', 'ELSE', 'REPEAT', 'TIMES', 'UNTIL', 'FOR', 'EACH', 'IN', 'PROCEDURE', 'RETURN', 'AND', 'OR', 'NOT', 'MOD', 'true', 'false'];
const TYPED = { '<-': '←', '!=': '≠', '<>': '≠', '>=': '≥', '<=': '≤', '−': '-', '–': '-', '×': '*' };

class PseudoError extends Error {
  constructor(message, line) { super(message); this.line = line; }
}
const fail = (message, line) => { throw new PseudoError(message, line); };

function tokenize(src) {
  const tokens = [];
  src.split('\n').forEach((text, i) => {
    const line = i + 1;
    const re = /\s+|(\d+(?:\.\d+)?)|"([^"]*)"|“([^”]*)”|([A-Za-z_]\w*)|(<-|!=|<>|>=|<=|[←≠≥≤=<>+\-−–*×/()[\]{},])|(.)/g;
    for (const m of text.matchAll(re)) {
      if (m[1] !== undefined) tokens.push({ t: 'num', v: Number(m[1]), line });
      else if (m[2] !== undefined || m[3] !== undefined) tokens.push({ t: 'str', v: m[2] ?? m[3], line });
      else if (m[4]) tokens.push({ t: KEYWORDS.includes(m[4]) ? 'key' : 'name', v: m[4], line });
      else if (m[5]) tokens.push({ t: 'sym', v: TYPED[m[5]] || m[5], line });
      else if (m[6]) fail(`I don't recognize ${m[6]}`, line);
    }
  });
  return tokens;
}

function parse(src) {
  const toks = tokenize(src);
  const lastLine = toks.length ? toks[toks.length - 1].line : 1;
  let p = 0;
  const peek = (v) => p < toks.length && toks[p].t !== 'str' && toks[p].v === v;
  const at = () => toks[p]?.line ?? lastLine;
  const take = (v) => (peek(v) ? toks[p++] : null);
  const need = (v) => take(v) || fail(`Expected ${v}${toks[p] ? ` before ${toks[p].v}` : ' before the end of the program'}`, at());
  const name = () => (toks[p]?.t === 'name' ? toks[p++].v : fail('Expected a name', at()));
  const commaList = (item, end) => {
    const out = [];
    if (!take(end)) { do out.push(item()); while (take(',')); need(end); }
    return out;
  };

  // Precedence, loosest first: OR, AND, NOT, comparison, + -, * / MOD, unary minus.
  const binary = (next, ops) => () => {
    let a = next();
    while (toks[p] && toks[p].t !== 'str' && ops.includes(toks[p].v)) { const { v: op, line } = toks[p++]; a = { k: 'bin', op, a, b: next(), line }; }
    return a;
  };
  const primary = () => {
    const tok = toks[p] || fail('The program ends in the middle of a line', lastLine);
    const { line } = tok;
    if (tok.t === 'num' || tok.t === 'str') { p++; return { k: 'lit', v: tok.v, line }; }
    if (take('true')) return { k: 'lit', v: true, line };
    if (take('false')) return { k: 'lit', v: false, line };
    if (take('-')) return { k: 'neg', a: primary(), line };
    if (take('(')) { const e = expr(); need(')'); return e; }
    let e;
    if (take('[')) e = { k: 'list', items: commaList(expr, ']'), line };
    else {
      const n = name();
      e = take('(') ? { k: 'call', name: n, args: commaList(expr, ')'), line } : { k: 'var', name: n, line };
    }
    while (take('[')) { e = { k: 'index', list: e, i: expr(), line }; need(']'); }
    return e;
  };
  const compare = binary(binary(binary(primary, ['*', '/', 'MOD']), ['+', '-']), ['=', '≠', '<', '>', '≤', '≥']);
  const not = () => { const tok = take('NOT'); return tok ? { k: 'not', a: not(), line: tok.line } : compare(); };
  const expr = binary(binary(not, ['AND']), ['OR']);

  const block = () => { need('{'); const out = []; while (!take('}')) { if (p >= toks.length) fail('A { is never closed with }', lastLine); out.push(statement()); } return out; };
  const inParens = () => { need('('); const e = expr(); need(')'); return e; };
  function statement() {
    const line = at();
    if (take('IF')) {
      const cond = inParens();
      const then = block();
      if (!take('ELSE')) return { k: 'if', cond, then, line };
      if (peek('IF')) fail('The exam language has no ELSE IF. Put the second IF inside ELSE { }', at());
      return { k: 'if', cond, then, other: block(), line };
    }
    if (take('REPEAT')) {
      if (take('UNTIL')) return { k: 'until', cond: inParens(), body: block(), line };
      const n = expr();
      need('TIMES');
      return { k: 'times', n, body: block(), line };
    }
    if (take('FOR')) { need('EACH'); const item = name(); need('IN'); return { k: 'each', item, list: expr(), body: block(), line }; }
    if (take('PROCEDURE')) { const n = name(); need('('); return { k: 'proc', name: n, params: commaList(name, ')'), body: block(), line }; }
    if (take('RETURN')) { need('('); if (take(')')) return { k: 'return', line }; const value = expr(); need(')'); return { k: 'return', value, line }; }
    const target = primary();
    if (take('←')) {
      if (target.k !== 'var' && target.k !== 'index') fail('Only a variable or a list element can go to the left of ←', line);
      return { k: 'assign', target, value: expr(), line };
    }
    if (target.k !== 'call') fail(peek('=') ? 'Use ← to assign a value; = only compares' : 'This line is not a complete statement', line);
    return { k: 'run', call: target, line };
  }
  const program = [];
  while (p < toks.length) program.push(statement());
  return program;
}

const copy = (v) => (Array.isArray(v) ? v.map(copy) : v);
export function show(v, quote = false) {
  if (Array.isArray(v)) return `[${v.map((x) => show(x, true)).join(', ')}]`;
  if (typeof v === 'number') return String(Number(v.toPrecision(12)));
  return quote && typeof v === 'string' ? `"${v}"` : String(v);
}

const TURN = { left: 3, right: 1, forward: 0, backward: 2 };
const MOVE = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // up, right, down, left

/**
 * Run a program. grid (optional) is an array of strings for the robot: # wall,
 * . open, G goal, and one of ^ > v < where the robot starts, facing that way.
 * @returns {{ steps: {line, note, vars: [string, any][], frame: string|null, out: string, robot}[], start: robot, error: {message, line}|null, capped: boolean }}
 */
export function runProgram(src, { grid = null, random = Math.random } = {}) {
  const steps = [];
  const globals = new Map();
  const procs = new Map();
  let frame = null; // { name, vars } while a procedure runs
  let depth = 0;
  let out = '';
  let robot = null;
  if (grid) grid.forEach((row, y) => [...row].forEach((c, x) => { if ('^>v<'.includes(c)) robot = { x, y, dir: '^>v<'.indexOf(c) }; }));
  const start = robot && { ...robot };
  const open = (x, y) => Boolean(grid?.[y]?.[x]) && grid[y][x] !== '#';

  const log = (line, note) => {
    if (steps.length >= MAX_STEPS) throw new RangeError('capped');
    const entries = [...globals].concat(frame ? [...frame.vars] : []);
    steps.push({ line, note, out, frame: frame?.name ?? null, vars: entries.map(([k, v]) => [k, copy(v)]), robot: robot && { ...robot } });
  };
  const scopeOf = (n) => (frame?.vars.has(n) ? frame.vars : globals.has(n) ? globals : null);
  const num = (v, line, what = 'This') => (typeof v === 'number' ? v : fail(`${what} needs a number, not ${show(v, true)}`, line));
  const bool = (v, line) => (typeof v === 'boolean' ? v : fail(`This needs true or false, not ${show(v, true)}`, line));
  const list = (v, line) => (Array.isArray(v) ? v : fail(`${show(v, true)} is not a list`, line));
  const index = (l, i, line, max = l.length) => {
    if (!Number.isInteger(i) || i < 1 || i > max) fail(i === 0 ? 'Index 0 is out of range: lists start at index 1' : `Index ${show(i)} is out of range: this list has ${l.length} element${l.length === 1 ? '' : 's'}`, line);
    return i - 1;
  };

  const OPS = {
    '*': (a, b) => a * b, '+': (a, b) => a + b, '-': (a, b) => a - b,
    '/': (a, b, line) => (b === 0 ? fail('Division by zero', line) : a / b),
    MOD: (a, b, line) => (Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b > 0 ? a % b : fail('MOD needs whole numbers, with the second greater than 0', line)),
  };
  const evaluate = (e) => {
    const { line } = e;
    switch (e.k) {
      case 'lit': return e.v;
      case 'list': return e.items.map((x) => copy(evaluate(x)));
      case 'neg': return -num(evaluate(e.a), line);
      case 'not': return !bool(evaluate(e.a), line);
      case 'var': { const s = scopeOf(e.name); return s ? s.get(e.name) : fail(`${e.name} has no value yet`, line); }
      case 'index': { const l = list(evaluate(e.list), line); return l[index(l, evaluate(e.i), line)]; }
      case 'call': return call(e);
      default: {
        const a = evaluate(e.a);
        if (e.op === 'AND') return bool(a, line) && bool(evaluate(e.b), line);
        if (e.op === 'OR') return bool(a, line) || bool(evaluate(e.b), line);
        const b = evaluate(e.b);
        if (e.op === '=') return show(a, true) === show(b, true);
        if (e.op === '≠') return show(a, true) !== show(b, true);
        if (OPS[e.op]) {
          if (e.op === '+' && (typeof a === 'string' || typeof b === 'string')) fail('+ only adds numbers. Use concat(a, b) to join strings', line);
          return OPS[e.op](num(a, line, e.op), num(b, line, e.op), line);
        }
        if (typeof a !== typeof b || Array.isArray(a) || typeof a === 'boolean') fail(`${show(a, true)} and ${show(b, true)} can't be compared with ${e.op}`, line);
        return { '<': a < b, '>': a > b, '≤': a <= b, '≥': a >= b }[e.op];
      }
    }
  };

  const BUILT_IN = {
    DISPLAY: [1, ([v], line) => { out += `${show(v)} `; log(line, `Displays ${show(v)}`); }],
    RANDOM: [2, ([a, b], line) => { if (!Number.isInteger(a) || !Number.isInteger(b) || a > b) fail('RANDOM(a, b) needs whole numbers with a no larger than b', line); return a + Math.floor(random() * (b - a + 1)); }],
    LENGTH: [1, ([l], line) => (typeof l === 'string' ? l.length : list(l, line).length)],
    APPEND: [2, ([l, v], line) => { list(l, line).push(copy(v)); log(line, `Adds ${show(v, true)} to the end`); }],
    INSERT: [3, ([l, i, v], line) => { list(l, line).splice(index(l, i, line, l.length + 1), 0, copy(v)); log(line, `Puts ${show(v, true)} at index ${i}; later elements shift right`); }],
    REMOVE: [2, ([l, i], line) => { const [v] = list(l, line).splice(index(l, i, line), 1); log(line, `Removes ${show(v, true)} from index ${i}; later elements shift left`); }],
    concat: [2, ([a, b]) => show(a) + show(b)],
    substring: [3, ([s, start, len], line) => { if (typeof s !== 'string' || start < 1 || start + len - 1 > s.length) fail('substring(string, start, length) goes past the end of the string', line); return s.slice(start - 1, start - 1 + len); }],
    MOVE_FORWARD: [0, (_, line) => {
      const x = robot.x + MOVE[robot.dir][0]; const y = robot.y + MOVE[robot.dir][1];
      if (!open(x, y)) fail('The robot can\'t move there, so the program ends', line);
      Object.assign(robot, { x, y }); log(line, 'The robot moves forward one square');
    }],
    ROTATE_LEFT: [0, (_, line) => { robot.dir = (robot.dir + 3) % 4; log(line, 'The robot turns left in place'); }],
    ROTATE_RIGHT: [0, (_, line) => { robot.dir = (robot.dir + 1) % 4; log(line, 'The robot turns right in place'); }],
    GoalReached: [0, () => grid[robot.y][robot.x] === 'G'],
  };
  function call(e) {
    const { name, args, line } = e;
    if (name === 'CAN_MOVE') {
      const turn = TURN[args[0]?.name];
      if (!robot) fail('This program has no robot', line);
      if (turn === undefined) fail('CAN_MOVE needs left, right, forward or backward', line);
      const [dx, dy] = MOVE[(robot.dir + turn) % 4];
      return open(robot.x + dx, robot.y + dy);
    }
    const proc = procs.get(name);
    const count = proc ? proc.params.length : BUILT_IN[name]?.[0];
    if (count === undefined) fail(name === 'INPUT' ? 'There is no keyboard here. Assign a value instead of using INPUT()' : `There is no procedure called ${name}`, line);
    if (args.length !== count) fail(`${name} takes ${count} argument${count === 1 ? '' : 's'}, not ${args.length}`, line);
    const values = args.map(evaluate);
    if (!proc) {
      if (/^(MOVE|ROTATE|Goal)/.test(name) && !robot) fail('This program has no robot', line);
      return BUILT_IN[name][1](values, line);
    }
    if (depth >= 50) fail(`${name} keeps calling itself`, line);
    const caller = frame;
    frame = { name, vars: new Map(proc.params.map((q, i) => [q, copy(values[i])])) };
    depth += 1;
    log(proc.line, `Runs ${name}${values.length ? ` with ${proc.params.map((q, i) => `${q} = ${show(values[i], true)}`).join(', ')}` : ''}`);
    const result = runBlock(proc.body);
    depth -= 1;
    frame = caller;
    return result?.value;
  }

  // Returns { value } when a RETURN ends the procedure, otherwise undefined.
  function runBlock(body) {
    for (const s of body) { const r = runStatement(s); if (r) return r; }
    return undefined;
  }
  const test = (s) => bool(evaluate(s.cond), s.line);
  function runStatement(s) {
    const { line } = s;
    if (s.k === 'proc') { procs.set(s.name, s); return undefined; }
    if (s.k === 'run') { call(s.call); return undefined; }
    if (s.k === 'return') {
      if (!frame) fail('RETURN only works inside a procedure', line);
      const value = s.value && evaluate(s.value);
      log(line, s.value ? `Returns ${show(value, true)} to the call` : 'Returns to the call');
      return { value };
    }
    if (s.k === 'assign') {
      const value = copy(evaluate(s.value));
      if (value === undefined) fail('That procedure does not return a value', line);
      if (s.target.k === 'var') {
        (scopeOf(s.target.name) || frame?.vars || globals).set(s.target.name, value);
        log(line, `${s.target.name} gets ${show(value, true)}`);
      } else {
        const l = list(evaluate(s.target.list), line);
        const i = index(l, evaluate(s.target.i), line);
        l[i] = value;
        log(line, `Index ${i + 1} gets ${show(value, true)}`);
      }
      return undefined;
    }
    if (s.k === 'if') {
      const yes = test(s);
      log(line, `The condition is ${yes}${yes ? '' : s.other ? ', so ELSE runs' : ', so the block is skipped'}`);
      return yes ? runBlock(s.then) : s.other && runBlock(s.other);
    }
    if (s.k === 'until') {
      for (;;) {
        const done = test(s);
        log(line, done ? 'The condition is true, so the loop stops' : 'The condition is false, so the body runs');
        if (done) return undefined;
        const r = runBlock(s.body);
        if (r) return r;
      }
    }
    if (s.k === 'times') {
      const n = num(evaluate(s.n), line, 'REPEAT');
      for (let i = 1; i <= n; i += 1) {
        log(line, `Repetition ${i} of ${n}`);
        const r = runBlock(s.body);
        if (r) return r;
      }
      return undefined;
    }
    // for each
    const l = copy(list(evaluate(s.list), line));
    for (const v of l) {
      (scopeOf(s.item) || frame?.vars || globals).set(s.item, v);
      log(line, `${s.item} gets ${show(v, true)}`);
      const r = runBlock(s.body);
      if (r) return r;
    }
    return undefined;
  }

  try {
    const program = parse(src);
    // Procedures can be defined below the code that calls them.
    program.forEach((s) => { if (s.k === 'proc') procs.set(s.name, s); });
    runBlock(program);
  } catch (err) {
    if (err instanceof PseudoError) return { steps, start, error: { message: err.message, line: err.line }, capped: false };
    if (err instanceof RangeError) return { steps, start, error: null, capped: true };
    throw err;
  }
  return { steps, start, error: null, capped: false };
}

const PROGRAM = (title, code, more) => ({ title, code: code.trim(), ...more });
export const PROGRAMS = {
  basics: [
    PROGRAM('Copy', 'a ← 1\nb ← a\na ← 2\nDISPLAY(a)\nDISPLAY(b)'),
    PROGRAM('Swap', 'a ← 5\nb ← 8\ntemp ← a\na ← b\nb ← temp\nDISPLAY(a)\nDISPLAY(b)'),
    PROGRAM('MOD', 'minutes ← 135\nleft ← minutes MOD 60\nhours ← (minutes - left) / 60\nDISPLAY(hours)\nDISPLAY(left)'),
    PROGRAM('Strings', 'first ← "Ada"\nlast ← "Lovelace"\ninitial ← substring(last, 1, 1)\nlogin ← concat(first, initial)\nDISPLAY(login)'),
  ],
  choices: [
    PROGRAM('Nested IF', 'age ← 15\nisMember ← false\nIF(age < 5 OR age ≥ 65)\n{\n  price ← 0\n}\nELSE\n{\n  IF(isMember)\n  {\n    price ← 6\n  }\n  ELSE\n  {\n    price ← 10\n  }\n}\nDISPLAY(price)'),
    PROGRAM('Find the bug', 'score ← 95\ngrade ← "C"\nIF(score ≥ 90)\n{\n  grade ← "A"\n}\nIF(score ≥ 80)\n{\n  grade ← "B"\n}\nDISPLAY(grade)'),
  ],
  loops: [
    PROGRAM('Repeat n times', 'total ← 0\nn ← 1\nREPEAT 5 TIMES\n{\n  total ← total + n\n  n ← n + 1\n}\nDISPLAY(total)'),
    PROGRAM('Repeat until', 'x ← 1\ncount ← 0\nREPEAT UNTIL(x > 50)\n{\n  x ← x * 2\n  count ← count + 1\n}\nDISPLAY(count)'),
    PROGRAM('Robot', 'REPEAT UNTIL(GoalReached())\n{\n  IF(CAN_MOVE(forward))\n  {\n    MOVE_FORWARD()\n  }\n  ELSE\n  {\n    IF(CAN_MOVE(right))\n    {\n      ROTATE_RIGHT()\n    }\n    ELSE\n    {\n      ROTATE_LEFT()\n    }\n  }\n}', { grid: ['...#G', '.#.#.', '.#...', '.####', '^####'] }),
  ],
  lists: [
    PROGRAM('List procedures', 'nums ← [4, 7, 2]\nAPPEND(nums, 9)\nINSERT(nums, 2, 5)\nREMOVE(nums, 1)\nnums[3] ← 10\nDISPLAY(nums[2])\nDISPLAY(LENGTH(nums))'),
    PROGRAM('Maximum', 'temps ← [61, 74, 68, 79, 70]\nhigh ← temps[1]\nFOR EACH t IN temps\n{\n  IF(t > high)\n  {\n    high ← t\n  }\n}\nDISPLAY(high)'),
    PROGRAM('Remove all 8s', 'nums ← [3, 8, 8, 5]\ni ← 1\nREPEAT UNTIL(i > LENGTH(nums))\n{\n  IF(nums[i] = 8)\n  {\n    REMOVE(nums, i)\n  }\n  ELSE\n  {\n    i ← i + 1\n  }\n}\nDISPLAY(nums)'),
  ],
  procedures: [
    PROGRAM('Return a value', 'PROCEDURE area(width, height)\n{\n  RETURN(width * height)\n}\n\ntotal ← area(3, 4) + area(2, 5)\nDISPLAY(total)'),
    PROGRAM('Return early', 'PROCEDURE contains(aList, target)\n{\n  FOR EACH item IN aList\n  {\n    IF(item = target)\n    {\n      RETURN(true)\n    }\n  }\n  RETURN(false)\n}\n\nDISPLAY(contains([6, 2, 9], 2))'),
  ],
  random: [
    PROGRAM('Roll two dice', 'die1 ← RANDOM(1, 6)\ndie2 ← RANDOM(1, 6)\nDISPLAY(die1 + die2)'),
    PROGRAM('Coin flips', 'heads ← 0\nREPEAT 20 TIMES\n{\n  IF(RANDOM(0, 1) = 1)\n  {\n    heads ← heads + 1\n  }\n}\nDISPLAY(heads)'),
  ],
};
