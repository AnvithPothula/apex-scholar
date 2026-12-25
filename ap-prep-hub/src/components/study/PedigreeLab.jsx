import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';

/**
 * Test four inheritance patterns against a pedigree (AP Bio 5.3–5.4). Each
 * pattern is checked by trying every possible genotype, so "ruled out" is
 * proved, not looked up. From the pedigree MicroSim in Dan McCreary's
 * "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 */
const person = (id, sex, aff, x, row, dad, mom) => ({ id, sex, aff: Boolean(aff), x, y: 32 + row * 78, dad, mom });
export const FAMILIES = [
  { id: 'a', label: 'Family 1', people: [person('I-1', 'M', 0, 105, 0), person('I-2', 'F', 0, 185, 0), person('II-1', 'M', 0, 75, 1, 0, 1), person('II-2', 'F', 1, 165, 1, 0, 1), person('II-3', 'M', 0, 245, 1), person('III-1', 'M', 1, 165, 2, 4, 3), person('III-2', 'F', 0, 245, 2, 4, 3)] },
  { id: 'b', label: 'Family 2', people: [person('I-1', 'M', 1, 105, 0), person('I-2', 'F', 1, 185, 0), person('II-1', 'M', 1, 75, 1, 0, 1), person('II-2', 'F', 0, 165, 1, 0, 1), person('II-3', 'M', 0, 245, 1), person('III-1', 'M', 0, 165, 2, 4, 3), person('III-2', 'F', 0, 245, 2, 4, 3)] },
  { id: 'c', label: 'Family 3', people: [person('I-1', 'M', 1, 105, 0), person('I-2', 'F', 0, 185, 0), person('II-1', 'M', 0, 75, 1, 0, 1), person('II-2', 'F', 0, 165, 1, 0, 1), person('II-3', 'M', 0, 245, 1), person('III-1', 'M', 1, 125, 2, 4, 3), person('III-2', 'F', 0, 190, 2, 4, 3), person('III-3', 'M', 1, 255, 2, 4, 3)] },
];
export const MODES = [
  { id: 'ar', label: 'Autosomal recessive', dom: false, x: false },
  { id: 'ad', label: 'Autosomal dominant', dom: true, x: false },
  { id: 'xr', label: 'X-linked recessive', dom: false, x: true },
  { id: 'xd', label: 'X-linked dominant', dom: true, x: true },
];

// A genotype is the number of trait alleles a person carries.
const copies = (m, p) => (m.x && p.sex === 'M' ? 1 : 2);
const shows = (m, p, n) => (m.dom ? n > 0 : n === copies(m, p));
const gives = (n, of) => (n === 0 ? [0] : n === of ? [1] : [0, 1]);
function possible(m, kid, dad, mom, n, nd, nm) {
  if (m.x && kid.sex === 'M') return gives(nm, 2).includes(n);
  return gives(nd, copies(m, dad)).some((a) => gives(nm, 2).some((b) => a + b === n));
}

/** Every person's possible genotypes under mode m, or null when nothing fits. */
export function solve(people, m) {
  const found = people.map(() => new Set());
  let any = false;
  const now = [];
  (function next(i) {
    if (i === people.length) { any = true; now.forEach((n, j) => found[j].add(n)); return; }
    const p = people[i];
    for (let n = 0; n <= copies(m, p); n++) {
      if (shows(m, p, n) === p.aff && (p.dad === undefined || possible(m, p, people[p.dad], people[p.mom], n, now[p.dad], now[p.mom]))) {
        now[i] = n;
        next(i + 1);
        now.length = i;
      }
    }
  }(0));
  return any ? found : null;
}

/** The first child who can't come from their parents, and why. */
export function conflict(people, m) {
  for (const [i, k] of people.entries()) {
    if (k.dad === undefined) continue;
    const [d, mo] = [people[k.dad], people[k.mom]];
    if (solve([{ ...d }, { ...mo }, { ...k, dad: 0, mom: 1 }], m)) continue;
    let why;
    if (m.dom && k.aff) why = `${k.id} is affected, but neither parent is. A dominant trait needs an affected parent.`;
    else if (m.dom) why = `${k.id} is an unaffected daughter of an affected father. He gives his only X to every daughter, so all of them would be affected.`;
    else if (k.aff) why = `${k.id} is an affected daughter. She would need the allele from both parents, so her father would be affected too.`;
    else why = `${k.id} is unaffected, but both parents are affected. They would have only recessive alleles to pass on.`;
    return { i, why };
  }
  return null;
}

const SUP = { A: 'ᴬ', a: 'ᵃ' };
export function genotype(m, p, set) {
  const [T, N] = m.dom ? ['A', 'a'] : ['a', 'A'];
  const c = copies(m, p);
  const text = (n) => [...Array(n).fill(T), ...Array(c - n).fill(N)].sort();
  const all = [...set].map(text);
  const same = all[0].map((a, i) => (all.every((g) => g[i] === a) ? a : '?'));
  return m.x ? `${same.map((a) => `X${SUP[a] || '?'}`).join('')}${c === 1 ? 'Y' : ''}` : same.join('');
}

export default function PedigreeLab({ preset = 'a' }) {
  const [fam, setFam] = useState(FAMILIES.some((f) => f.id === preset) ? preset : 'a');
  const [mode, setMode] = useState('ar');
  const { people } = FAMILIES.find((f) => f.id === fam);
  const m = MODES.find((q) => q.id === mode);
  const fit = solve(people, m);
  const bad = fit ? null : conflict(people, m);
  const others = MODES.filter((q) => q !== m && solve(people, q));
  const flagged = bad ? [bad.i, people[bad.i].dad, people[bad.i].mom] : [];
  const couples = [...new Set(people.filter((p) => p.dad !== undefined).map((p) => `${p.dad},${p.mom}`))].map((s) => s.split(',').map(Number));
  return (
    <SimCard title="which pattern fits this family?">
      <Picker label="Family" list={FAMILIES} id={fam} onPick={setFam} />
      <Picker label="Pattern to test" list={MODES} id={mode} onPick={setMode} />
      <svg viewBox="40 0 262 232" className="w-full max-w-sm mx-auto block" role="img"
        aria-label={`Pedigree. Affected: ${people.filter((p) => p.aff).map((p) => p.id).join(', ')}. ${m.label} ${fit ? 'fits' : 'is ruled out'}.`}>
        <g className="stroke-content-muted" strokeWidth="1.5" fill="none">
          {couples.map(([d, mo]) => {
            const [a, b] = [people[d], people[mo]];
            const kids = people.filter((p) => p.dad === d);
            const mid = (a.x + b.x) / 2;
            const bar = a.y + 44;
            return <path key={d} d={`M${a.x},${a.y}H${b.x}M${mid},${a.y}V${bar}M${Math.min(mid, ...kids.map((c) => c.x))},${bar}H${Math.max(mid, ...kids.map((c) => c.x))}${kids.map((c) => `M${c.x},${bar}V${c.y}`).join('')}`} />;
          })}
        </g>
        {people.map((p, i) => {
          const look = { className: `${p.aff ? 'fill-content-primary' : 'fill-base-850'} ${flagged.includes(i) ? 'stroke-error-400' : 'stroke-content-secondary'}`, strokeWidth: flagged.includes(i) ? 4 : 2 };
          return (
            <g key={p.id}>
              {p.sex === 'M' ? <rect x={p.x - 11} y={p.y - 11} width="22" height="22" {...look} /> : <circle cx={p.x} cy={p.y} r="12" {...look} />}
              <text x={p.x + 16} y={p.y - 5} fontSize="11" className="fill-content-muted">{p.id}</text>
              {fit && <text x={p.x} y={p.y + 25} fontSize="12" textAnchor="middle" strokeWidth="4" paintOrder="stroke" className="fill-primary-400 stroke-base-850 font-semibold">{genotype(m, p, fit[i])}</text>}
            </g>
          );
        })}
      </svg>
      <p className="text-caption text-content-muted text-center">Squares are males, circles are females. Filled means affected.</p>
      <Readout rows={[[m.label, fit ? 'possible' : 'ruled out']]}>
        {bad && <p>{bad.why}</p>}
        {fit && <p>The genotypes under each person make this pattern work. A question mark means either allele is possible.</p>}
        {fit && others.length === 0 && <p>It is the only one of the four patterns that fits.</p>}
        {fit && others.length > 0 && <p>{others.map((o) => o.label).join(' and ')} also fits. Here every affected person is male and the trait passes through an unaffected mother, so X-linked recessive is more likely, but this family alone can’t prove it.</p>}
      </Readout>
    </SimCard>
  );
}
