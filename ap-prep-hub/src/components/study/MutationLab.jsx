import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

/**
 * Change one base of a gene and read the new protein (AP Bio 6.3, 6.4 and 6.7). From the mutation
 * effects MicroSim in Dan McCreary's "Biology: An Interactive Course" (CC BY-NC-SA 4.0).
 */
const AMINO = 'Phe Phe Leu Leu Ser Ser Ser Ser Tyr Tyr stop stop Cys Cys stop Trp Leu Leu Leu Leu Pro Pro Pro Pro His His Gln Gln Arg Arg Arg Arg Ile Ile Ile Met Thr Thr Thr Thr Asn Asn Lys Lys Ser Ser Arg Arg Val Val Val Val Ala Ala Ala Ala Asp Asp Glu Glu Gly Gly Gly Gly'.split(' ');
export const aminoOf = (codon) => AMINO[[...codon].reduce((n, b) => n * 4 + 'UCAG'.indexOf(b), 0)];
const PAIR = { A: 'U', T: 'A', G: 'C', C: 'G' };
export const transcribe = (template) => [...template].map((b) => PAIR[b]).join('');
/** Template strand, written 3′ to 5′. Its mRNA starts AUG and has a stop codon before the end. */
export const GENE = 'TACCTCACATTTCCGATGACCATTCGAGTC';

/** Codons and amino acids from the first AUG to a stop (or the end). null: no start codon. */
export function translate(mrna) {
  const start = mrna.indexOf('AUG');
  if (start < 0) return null;
  const out = [];
  for (let i = start; i + 3 <= mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3);
    out.push([codon, aminoOf(codon)]);
    if (aminoOf(codon) === 'stop') break;
  }
  return out;
}
/** op: a base to put there, or 'insert' (adds an A before it), 'delete', 'delete3'. */
export function mutate(gene, i, op) {
  if (op === 'insert') return `${gene.slice(0, i)}A${gene.slice(i)}`;
  if (op === 'delete') return gene.slice(0, i) + gene.slice(i + 1);
  if (op === 'delete3') return gene.slice(0, i) + gene.slice(i + 3);
  return gene.slice(0, i) + op + gene.slice(i + 1);
}
const chain = (list) => list.map(([, a]) => a).filter((a) => a !== 'stop').join('-');
export function classify(gene, i, op) {
  const [a, b] = [gene, mutate(gene, i, op)].map((g) => translate(transcribe(g)));
  const stop = 3 * (a.length - 1); // where the stop codon begins
  if (!b) return 'start lost';
  if (i >= stop + 3 || (i === 0 && op === 'insert')) return 'outside the coding part';
  if (chain(a) === chain(b) && a.length === b.length) return 'silent';
  if (i >= stop) return 'stop lost';
  if (op === 'insert' || op === 'delete') return 'frameshift';
  if (op === 'delete3') return b.length < a.length - 1 ? 'nonsense' : b.length > a.length - 1 ? 'stop lost' : 'in-frame deletion';
  return b.length < a.length ? 'nonsense' : 'missense';
}
const WHY = {
  none: 'Pick a base above, and then choose what happens to it.',
  silent: 'The new codon has the same meaning as the old one, so the protein is unchanged.',
  'outside the coding part': 'The ribosome doesn’t translate this base, so the protein is unchanged.',
  missense: 'One amino acid is different. The effect depends on where it is and how different it is.',
  nonsense: 'A new stop codon ends the protein early. A short protein usually doesn’t work.',
  frameshift: 'Every codon after this point is read differently. A stop often appears early or is missed.',
  'in-frame deletion': 'Three bases are gone, so the reading frame doesn’t shift. The amino acids after the change stay the same.',
  'start lost': 'The ribosome has no AUG to start from here, so this protein isn’t made.',
  'stop lost': 'The stop codon is gone, so translation continues and adds extra amino acids.',
};

export default function MutationLab() {
  const [i, setI] = useState(11);
  const [op, setOp] = useState(null);
  const after = op ? mutate(GENE, i, op) : GENE;
  const kind = op ? classify(GENE, i, op) : 'none';
  const [first, now] = [translate(transcribe(GENE)), translate(transcribe(after)) || []];
  const count = now.filter(([, a]) => a !== 'stop').length;
  const triplets = Array.from({ length: GENE.length / 3 }, (_, k) => k);
  const choose = (n) => { setI(n); setOp(null); };
  return (
    <SimCard title="Change one base">
      <p className="mb-2 text-body-sm text-content-secondary">Template strand of a tiny gene, 3′ to 5′. Pick a base.</p>
      <div className="flex flex-wrap gap-x-3 gap-y-2" role="group" aria-label="Bases of the gene">
        {triplets.map((k) => (
          <div key={k} className="flex">
            {[0, 1, 2].map((j) => {
              const n = 3 * k + j;
              return <button key={n} type="button" aria-pressed={n === i} aria-label={`Base ${n + 1}, ${GENE[n]}`} onClick={() => choose(n)} className={`-ml-px h-9 w-8 border font-mono text-body-sm first:ml-0 first:rounded-l-md last:rounded-r-md ${n === i ? 'relative border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary'}`}>{GENE[n]}</button>;
            })}
          </div>
        ))}
      </div>
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Base {i + 1} is {GENE[i]}. What happens to it?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Mutation">
        {[...'ATGC'].filter((b) => b !== GENE[i]).map((b) => <button key={b} type="button" aria-pressed={op === b} onClick={() => setOp(b)} className={btn(op === b)}>Change to {b}</button>)}
        {[['insert', 'Insert an A before it'], ['delete', 'Delete it'], ...(i + 3 <= GENE.length ? [['delete3', 'Delete 3 bases']] : [])].map(([id, l]) => <button key={id} type="button" aria-pressed={op === id} onClick={() => setOp(id)} className={btn(op === id)}>{l}</button>)}
      </div>
      <p className="mb-2 mt-4 text-body-sm text-content-secondary">{op ? 'The new mRNA and protein. Changed amino acids are highlighted.' : 'Its mRNA and protein'}</p>
      <ol className="flex flex-wrap gap-2" aria-label="Codons and amino acids">
        {now.map(([codon, a], k) => {
          const same = first[k] && first[k][1] === a;
          return (
            <li key={k} className={`w-[4.25rem] rounded-md border px-1 py-1.5 text-center ${same ? 'border-border' : 'border-warning-500 bg-warning-900/30'}`}>
              <span className="block font-mono text-body-sm text-content-secondary">{codon}</span>
              <span className={`block text-body-sm font-semibold ${a === 'stop' ? 'text-error-400' : same ? 'text-content-primary' : 'text-warning-400'}`}>{a}</span>
            </li>
          );
        })}
      </ol>
      <Readout rows={[['Type of mutation', kind], ['Protein length', `${count} amino acid${count === 1 ? '' : 's'} (was ${first.length - 1})`]]}>
        <p>{WHY[kind]}</p>
      </Readout>
    </SimCard>
  );
}
