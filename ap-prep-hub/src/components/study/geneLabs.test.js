import { FRAG, START, fork } from './ForkLab';
import { GENE, aminoOf, classify, mutate, transcribe, translate } from './MutationLab';
import { operon } from './OperonLab';
import { LADDER, SAMPLES, copies, glow, travel } from './GelLab';

test('replication fork', () => {
  const end = fork(1);
  expect(end.x).toBe(START + 4 * FRAG);
  expect([end.done, end.joined]).toEqual([3, 3]); // the last fragment has only just been reached
  end.fragments.forEach((f) => expect(f.from - f.to).toBeCloseTo(FRAG));
  expect(fork(1, 'ligase')).toMatchObject({ done: 3, joined: 0 });
  expect(fork(1, 'helicase')).toMatchObject({ x: START, leading: null, fragments: [] });
  expect(fork(1, 'primer')).toMatchObject({ x: end.x, leading: null, fragments: [] });
  expect(fork(1, 'topo').x).toBeLessThan(end.x);
});

test('genetic code and the tiny gene', () => {
  expect(['AUG', 'UAA', 'UAG', 'UGA', 'UGG', 'GGC', 'AAA', 'GAG', 'CAU', 'AUA', 'AGA', 'GUU'].map(aminoOf)).toEqual(['Met', 'stop', 'stop', 'stop', 'Trp', 'Gly', 'Lys', 'Glu', 'His', 'Ile', 'Arg', 'Val']);
  expect(translate(transcribe(GENE)).map((x) => x[1])).toEqual(['Met', 'Glu', 'Cys', 'Lys', 'Gly', 'Tyr', 'Trp', 'stop']);
});

test('kinds of mutation', () => {
  const kind = (i, op) => classify(GENE, i, op);
  expect(kind(5, 'T')).toBe('silent'); // GAG to GAA
  expect(kind(4, 'A')).toBe('missense'); // GAG to GUG, as in sickle cell
  expect(kind(8, 'T')).toBe('nonsense'); // UGU to UGA
  expect(kind(3, 'delete')).toBe('frameshift');
  expect(kind(3, 'insert')).toBe('frameshift');
  expect(kind(3, 'delete3')).toBe('in-frame deletion');
  expect(kind(0, 'G')).toBe('start lost');
  expect(kind(21, 'G')).toBe('stop lost');
  expect(kind(21, 'delete3')).toBe('stop lost');
  expect(kind(23, 'delete')).toBe('silent'); // UAA to UAG, still a stop
  expect([kind(29, 'delete'), kind(24, 'A'), kind(0, 'insert')]).toEqual(Array(3).fill('outside the coding part'));
  const protein = (g) => String(translate(transcribe(g)).map((x) => x[1]));
  expect(protein(mutate(GENE, 0, 'insert'))).toBe(protein(GENE));
  const seen = new Set();
  [...GENE].forEach((b, i) => [...'ATGC', 'insert', 'delete', 'delete3'].filter((o) => o !== b && !(o === 'delete3' && i + 3 > GENE.length)).forEach((o) => seen.add(kind(i, o))));
  expect([...seen].sort()).toEqual(['frameshift', 'in-frame deletion', 'missense', 'nonsense', 'outside the coding part', 'silent', 'start lost', 'stop lost']);
});

test('operons', () => {
  const lac = (signal, glucose, broken) => operon('lac', { signal, glucose, broken }).level;
  expect([lac(false, true), lac(false, false), lac(true, true), lac(true, false)]).toEqual(['off', 'off', 'low', 'high']);
  expect([lac(false, false, 'repressor'), lac(false, true, 'operator')]).toEqual(['high', 'low']);
  expect([operon('trp', { signal: false }).level, operon('trp', { signal: true }).level, operon('trp', { signal: true, broken: 'operator' }).level]).toEqual(['high', 'off', 'high']);
});

test('gel', () => {
  expect(copies(10)).toBe(10240);
  expect(glow(20)).toBe(0);
  expect(glow(30)).toBeGreaterThan(0.9);
  expect(travel(100, 60)).toBeGreaterThan(travel(1000, 60));
  [...LADDER, ...SAMPLES.flatMap((s) => s[1])].forEach((bp) => { expect(travel(bp, 60)).toBeLessThan(1); expect(travel(bp, 60)).toBeGreaterThan(0); });
  expect(travel(100, 90)).toBeGreaterThan(1);
  const scene = String(SAMPLES[0][1]);
  expect(SAMPLES.slice(1).filter((s) => String(s[1]) === scene).map((s) => s[0])).toEqual(['B']);
});
