import React, { useState } from 'react';
import { Picker, Readout, SimCard, num } from './plot';

/**
 * Punnett squares for five inheritance patterns (AP Bio 5.3–5.4). From the
 * Punnett square and X-linked inheritance MicroSims in Dan McCreary's
 * "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 * A genotype is one two-letter string per gene.
 */
const has = (g, a) => g.includes(a);
export const PATTERNS = [
  {
    id: 'complete', label: 'Complete dominance', one: [['PP'], ['Pp'], ['pp']], pick: [1, 1],
    look: ([g]) => (has(g, 'P') ? 'Purple' : 'White'), colors: { Purple: 'bg-accent-500/40', White: 'bg-content-primary/20' },
    note: 'One dominant allele is enough. Two heterozygotes give 3 to 1.',
  },
  {
    id: 'incomplete', label: 'Incomplete dominance', one: [['RR'], ['Rr'], ['rr']], pick: [1, 1],
    look: ([g]) => ({ RR: 'Red', Rr: 'Pink', rr: 'White' }[g]), colors: { Red: 'bg-error-500/60', Pink: 'bg-error-500/25', White: 'bg-content-primary/20' },
    note: 'The heterozygote is a blend. You can see all three genotypes, so the ratio is 1 to 2 to 1.',
  },
  {
    id: 'codominant', label: 'Codominance', one: [['AA'], ['AO'], ['AB'], ['BO'], ['BB'], ['OO']], pick: [1, 3],
    look: ([g]) => `Type ${g === 'AB' ? 'AB' : g[0]}`, colors: { 'Type A': 'bg-error-500/40', 'Type B': 'bg-accent-500/40', 'Type AB': 'bg-success-500/40', 'Type O': 'bg-content-primary/20' },
    note: 'A and B are codominant: type AB blood cells carry both markers, not a blend. O is recessive to both.',
  },
  {
    id: 'x', label: 'X-linked', one: [['BB'], ['Bb'], ['bb']], two: [['BY'], ['bY']], pick: [1, 0],
    look: ([g]) => `${has(g, 'Y') ? 'Son' : 'Daughter'}, ${has(g, 'B') ? 'sees color' : 'color-blind'}`,
    colors: { 'Daughter, sees color': 'bg-success-500/40', 'Son, sees color': 'bg-success-500/20', 'Daughter, color-blind': 'bg-error-500/60', 'Son, color-blind': 'bg-error-500/40' },
    note: 'A son gets his only X from his mother. One recessive allele is enough to show the trait.',
  },
  {
    id: 'two', label: 'Two genes', one: [['Rr', 'Yy'], ['RR', 'yy'], ['rr', 'YY'], ['rr', 'yy']], pick: [0, 0],
    look: ([r, y]) => `${has(r, 'R') ? 'Round' : 'Wrinkled'} ${has(y, 'Y') ? 'yellow' : 'green'}`,
    colors: { 'Round yellow': 'bg-warning-500/50', 'Round green': 'bg-success-500/45', 'Wrinkled yellow': 'bg-warning-500/25', 'Wrinkled green': 'bg-success-500/20' },
    note: 'The genes are on different chromosomes, so they assort independently.',
  },
];

export const gametes = (g) => g.reduce((acc, pair) => acc.flatMap((a) => [...pair].map((b) => [...a, b])), [[]]);
const order = 'ABPRYOabpry';
const join = (a, b, x) => (x && b === 'Y' ? a + b : [a, b].sort((m, n) => (order.indexOf(m) + 99) % 99 - (order.indexOf(n) + 99) % 99).join(''));

/** Rows are parent 2's gametes, columns parent 1's; `tally` counts each phenotype. */
export function cross(p, g1, g2) {
  const cols = gametes(g1);
  const rows = gametes(g2);
  const grid = rows.map((r) => cols.map((c) => c.map((a, i) => join(a, r[i], p.id === 'x'))));
  const tally = {};
  Object.keys(p.colors).forEach((k) => { const n = grid.flat().filter((g) => p.look(g) === k).length; if (n) tally[k] = n; });
  return { cols, rows, grid, tally, total: rows.length * cols.length };
}

const Geno = ({ p, g }) => (p.id === 'x'
  ? [...g.join('')].map((a, i) => (a === 'Y' ? 'Y' : <React.Fragment key={i}>X<sup>{a}</sup></React.Fragment>))
  : g.join(''));

export default function PunnettLab({ preset = 'complete' }) {
  const [id, setId] = useState(PATTERNS.some((p) => p.id === preset) ? preset : 'complete');
  const p = PATTERNS.find((q) => q.id === id);
  const [pick, setPick] = useState(p.pick);
  const lists = [p.one, p.two || p.one];
  const [g1, g2] = lists.map((l, i) => l[pick[i]]);
  const { cols, rows, grid, tally, total } = cross(p, g1, g2);
  const names = p.id === 'x' ? ['Mother', 'Father'] : ['Parent 1', 'Parent 2'];
  const change = (v) => { setId(v); setPick(PATTERNS.find((q) => q.id === v).pick); };
  return (
    <SimCard title="predict the offspring">
      <Picker label="Pattern" list={PATTERNS} id={id} onPick={change} />
      {lists.map((l, i) => (
        <div key={names[i]} className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-body-sm text-content-secondary w-16">{names[i]}</span>
          <Picker label={names[i]} id={pick[i]} onPick={(v) => setPick(pick.map((q, j) => (j === i ? v : q)))}
            list={l.map((g, j) => ({ id: j, label: <Geno p={p} g={g} /> }))} />
        </div>
      ))}
      <table className="mx-auto mt-1 border-separate border-spacing-1 text-center text-body-sm table-fixed" style={{ width: '100%', maxWidth: cols.length > 2 ? 380 : 260 }}>
        <caption className="sr-only">Punnett square: {names[0]} across the top, {names[1]} down the side</caption>
        <thead>
          <tr><td />{cols.map((c, i) => <th key={i} scope="col" className="font-semibold text-content-primary py-1"><Geno p={p} g={c} /></th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <th scope="row" className="font-semibold text-content-primary"><Geno p={p} g={r} /></th>
              {grid[i].map((g, j) => <td key={j} title={p.look(g)} className={`rounded text-content-primary ${total > 4 ? 'py-2' : 'py-4'} ${p.colors[p.look(g)]}`}><Geno p={p} g={g} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <Readout rows={Object.entries(tally).map(([k, n]) => [<span key={k}><span className={`inline-block w-3 h-3 rounded-sm mr-2 align-middle ${p.colors[k]}`} />{k}</span>, `${n} of ${total} (${num((100 * n) / total, 2)}%)`])}>
        <p>{p.note} Each box is a probability, not a promised number of offspring.</p>
      </Readout>
    </SimCard>
  );
}
