import React, { useState } from 'react';
import { Picker, SimCard, btn } from './plot';

// Step through Java and watch the variables and objects, AP CSA 3.4–3.9.
// Each program has one line you can switch, to see what that word does.

const TINT = ['', 'bg-primary-900/40 border-primary-500 text-primary-400', 'bg-warning-900/40 border-warning-500 text-warning-400', 'bg-accent-900/40 border-accent-500 text-accent-400'];

/** Records a copy of memory at each step. ref(n) is a reference to object n. */
const ref = (n) => ({ ref: n });
function recorder() {
  const mem = { frames: [], objects: {}, shared: null };
  const steps = [];
  return { mem, steps, at: (line, note) => steps.push({ line, note, ...JSON.parse(JSON.stringify(mem)) }) };
}

const PROGRAMS = {
  shared: {
    label: 'static',
    choices: [{ id: 'on', label: 'static int sold' }, { id: 'off', label: 'int sold (no static)' }],
    build(on) {
      const r = recorder();
      const code = [
        'public class Ticket', '{',
        `  private ${on ? 'static ' : ''}int sold = 0;`,
        '  private int number;',
        '  public Ticket()', '  {', '    sold++;', '    number = sold;', '  }', '}', '',
        'Ticket a = new Ticket();', 'Ticket b = new Ticket();', 'Ticket c = a;',
      ];
      const main = { name: 'main', vars: {} };
      r.mem.frames = [main];
      if (on) r.mem.shared = { sold: 0 };
      r.at(11, on ? 'sold belongs to the class. It exists before any Ticket does.' : 'Without static, every Ticket will get its own sold.');
      [['a', 1, 11], ['b', 2, 12]].forEach(([name, id, line]) => {
        r.mem.objects[id] = { type: 'Ticket', fields: on ? { number: 0 } : { sold: 0, number: 0 } };
        r.mem.frames = [main, { name: 'Ticket()', vars: { this: ref(id) } }];
        r.at(4, `new makes an object. Its int variables start at 0, and the constructor runs.`);
        const store = on ? r.mem.shared : r.mem.objects[id].fields;
        store.sold += 1;
        r.at(6, on ? `sold++ changes the one shared copy, which is now ${store.sold}.` : 'sold++ changes only this object’s copy, from 0 to 1.');
        r.mem.objects[id].fields.number = store.sold;
        r.at(7, `number gets the value of sold, which is ${store.sold}.`);
        main.vars[name] = ref(id);
        r.mem.frames = [main];
        r.at(line, `The constructor ends, and ${name} holds a reference to the new object.`);
      });
      main.vars.c = ref(1);
      r.at(13, 'No new here, so no new object. a and c refer to the same Ticket.');
      return { code, steps: r.steps, end: on ? 'The tickets are numbered 1 and 2, because both objects share one sold.' : 'Both tickets are number 1. A counter for the whole class must be static.' };
    },
  },
  pass: {
    label: 'Passing values',
    choices: [{ id: 'on', label: 'Stop there' }, { id: 'off', label: 'Also reassign acct' }],
    build(on) {
      const r = recorder();
      const code = [
        'public static void change(int n, Account acct)', '{',
        '  n = 99;', '  acct.deposit(50);',
        ...(on ? [] : ['  acct = new Account(0);']),
        '}', '',
        'int x = 5;', 'Account mine = new Account(100);', 'change(x, mine);',
      ];
      const base = on ? 6 : 7;
      const main = { name: 'main', vars: {} };
      r.mem.frames = [main];
      main.vars.x = 5;
      r.at(base, 'x is a primitive. The variable holds the value itself.');
      r.mem.objects[1] = { type: 'Account', fields: { balance: 100 } };
      main.vars.mine = ref(1);
      r.at(base + 1, 'mine holds a reference. The object is stored separately.');
      const call = { name: 'change', vars: { n: 5, acct: ref(1) } };
      r.mem.frames = [main, call];
      r.at(0, 'Each parameter gets a copy: n copies the 5, and acct copies the reference. There is still only one Account.');
      call.vars.n = 99;
      r.at(2, 'Only the copy changes. x is still 5.');
      r.mem.objects[1].fields.balance = 150;
      r.at(3, 'acct refers to the same object as mine, so this changes the balance that mine sees.');
      if (!on) {
        r.mem.objects[2] = { type: 'Account', fields: { balance: 0 } };
        call.vars.acct = ref(2);
        r.at(4, 'This points acct at a new object. mine still refers to the first one.');
        delete r.mem.objects[2];
      }
      r.mem.frames = [main];
      r.at(base + 2, `change ends, and its variables are gone.${on ? '' : ' Nothing refers to the second Account any more.'}`);
      return { code, steps: r.steps, end: 'x is still 5, but the balance is 150. A method can change an object that it is given. It can never change which object your variable refers to.' };
    },
  },
  self: {
    label: 'this',
    choices: [{ id: 'on', label: 'this.age = age;' }, { id: 'off', label: 'age = age;' }],
    build(on) {
      const r = recorder();
      const code = [
        'public class Dog', '{', '  private String name;', '  private int age;',
        '  public Dog(String name, int age)', '  {', '    this.name = name;', `    ${on ? 'this.' : ''}age = age;`, '  }', '}', '',
        'Dog d = new Dog("Rex", 4);',
      ];
      const main = { name: 'main', vars: {} };
      r.mem.objects[1] = { type: 'Dog', fields: { name: 'null', age: 0 } };
      r.mem.frames = [main, { name: 'Dog()', vars: { this: ref(1), name: '"Rex"', age: 4 } }];
      r.at(4, 'The new Dog starts with default values: null and 0. The parameters have the same names as the instance variables.');
      r.mem.objects[1].fields.name = '"Rex"';
      r.at(6, 'this.name is the object’s variable. Plain name is the parameter.');
      if (on) r.mem.objects[1].fields.age = 4;
      r.at(7, on ? 'this.age is the object’s variable, so the object gets the 4.' : 'Both sides mean the parameter. It is set to itself, and the object doesn’t change.');
      main.vars.d = ref(1);
      r.mem.frames = [main];
      r.at(11, 'The constructor ends, and its parameters are gone.');
      return { code, steps: r.steps, end: on ? 'The object kept both values.' : 'The dog’s age is still 0. This code compiles with no error, so the mistake is easy to miss.' };
    },
  },
};

/** The code and every memory snapshot for one version of a program. Exported for tests. */
export const runMemory = (program, choice) => PROGRAMS[program].build(choice === 'on');

const Value = ({ v }) => (v && typeof v === 'object'
  ? <span className={`px-1.5 rounded border ${TINT[v.ref]}`}>object {v.ref}</span>
  : <span className="text-content-primary">{String(v)}</span>);
const Vars = ({ vars, old }) => Object.entries(vars).map(([k, v]) => {
  const changed = old && JSON.stringify(old[k]) !== JSON.stringify(v);
  return (
    <div key={k} className={`flex justify-between gap-3 px-1.5 py-0.5 rounded ${changed ? 'bg-content-muted/20' : ''}`}>
      <span className="text-content-secondary">{k}</span><Value v={v} />
    </div>
  );
});
const Box = ({ title, tint = 'border-border-strong text-content-muted', children }) => (
  <div className={`rounded border p-2 ${tint}`}>
    <p className="text-body-sm font-medium px-1.5 mb-1">{title}</p>
    <div className="font-mono text-body-sm">{children}</div>
  </div>
);

/** Java code with the running line lit. Shared by the code-stepping sims. */
export const CodePane = ({ code, line }) => (
  <pre className="p-2 rounded bg-base-900 border border-border-subtle text-body-sm font-mono text-content-secondary overflow-x-auto">
    {code.map((text, k) => (
      <div key={k} aria-current={k === line ? 'step' : undefined} className={`px-1.5 rounded whitespace-pre-wrap ${k === line ? 'bg-primary-900/60 text-content-primary' : ''}`}>{text || ' '}</div>
    ))}
  </pre>
);
/** Back and Next step buttons over steps 0 to n - 1. */
export const StepBar = ({ i, n, onStep }) => (
  <div className="flex flex-wrap items-center gap-2 mt-3">
    <button type="button" disabled={!i} onClick={() => onStep(i - 1)} className={`${btn(false)} disabled:opacity-40`}>Back</button>
    <button type="button" disabled={i === n - 1} onClick={() => onStep(i + 1)} className={`${btn(i < n - 1)} disabled:opacity-40`}>Next step</button>
    <span className="text-body-sm text-content-muted">Step {i + 1} of {n}</span>
  </div>
);

export default function MemoryLab({ preset = 'pass' }) {
  const [program, setProgram] = useState(PROGRAMS[preset] ? preset : 'pass');
  const [choice, setChoice] = useState('on');
  const [i, setI] = useState(0);
  const { code, steps, end } = runMemory(program, choice);
  const now = steps[i];
  const prev = i ? steps[i - 1] : { frames: [], objects: {}, shared: null };
  const last = i === steps.length - 1;
  const objects = Object.entries(now.objects);
  return (
    <SimCard title="inside Java’s memory">
      <Picker label="Program" list={Object.entries(PROGRAMS).map(([id, x]) => ({ id, label: x.label }))} id={program} onPick={(id) => { setProgram(id); setChoice('on'); setI(0); }} />
      <Picker label="Version of the code" list={PROGRAMS[program].choices} id={choice} onPick={(id) => { setChoice(id); setI(0); }} />
      <CodePane code={code} line={now.line} />
      <StepBar i={i} n={steps.length} onStep={setI} />
      <p className="mt-2 text-body-sm text-content-primary min-h-[4.5em] wide:min-h-[3em]" aria-live="polite">{now.note}</p>
      <div className="grid wide:grid-cols-2 gap-3">
        <div className="space-y-2">
          <p className="text-body-sm text-content-secondary">Variables</p>
          {now.frames.map((f) => (
            <Box key={f.name} title={f.name}>
              {Object.keys(f.vars).length ? <Vars vars={f.vars} old={(prev.frames.find((x) => x.name === f.name) || { vars: {} }).vars} /> : <span className="px-1.5 text-content-muted">none yet</span>}
            </Box>
          ))}
          {now.shared && <Box title="Ticket class (shared)"><Vars vars={now.shared} old={prev.shared || now.shared} /></Box>}
        </div>
        <div className="space-y-2">
          <p className="text-body-sm text-content-secondary">Objects</p>
          {objects.length ? objects.map(([id, o]) => (
            <Box key={id} title={`object ${id}: ${o.type}`} tint={TINT[id]}><Vars vars={o.fields} old={(prev.objects[id] || o).fields} /></Box>
          )) : <p className="text-body-sm text-content-muted">none yet</p>}
        </div>
      </div>
      {last && <p className="mt-3 text-body-sm text-content-secondary">{end}</p>}
    </SimCard>
  );
}
