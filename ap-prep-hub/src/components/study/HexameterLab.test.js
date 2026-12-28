import { LINES, elides, elisions, feet, syllables } from './HexameterLab';

const line = (id) => LINES.find((x) => x.id === id);
test('every line scans as six feet, with the known pattern and elisions', () => {
  const known = {
    arma: ['DDSSDX', 0], moles: ['SDSSDX', 0], night: ['DDSSDX', 0], death: ['SDSSDX', 0], wave: ['DDDSDX', 0], dido: ['DSSSDX', 0], gifts: ['DDDSDX', 0],
    hollow: ['DDDDDX', 0], thrown: ['DSSSDX', 2], anger: ['DSDSDX', 1], snakes: ['SDDSDX', 2], foam: ['DSDSDX', 1], pale: ['DSSSDX', 2], machine: ['SSSSDX', 0],
    saucius: ['DSSSDX', 1], weak: ['SDSSDX', 2], trunk: ['SDDSDX', 1],
    speed: ['DDSSDX', 1], monster: ['SSSSDX', 2], beg: ['DDDSDX', 1], shore: ['SSDSDX', 0], rule: ['DDDSDX', 1], run: ['DSDSDX', 0], dart: ['SDDSDX', 0], sword: ['SSSSDX', 1], end: ['DDDSDX', 0],
  };
  const got = Object.fromEntries(LINES.map((x) => [x.id, [feet(syllables(x.words)), elisions(x.words).length]]));
  expect(got).toEqual(known);
});
test('lengths come from the letters', () => {
  const s = syllables(line('thrown').words);
  expect(s.map((x) => x.show)).toContain('t(um) il');
  expect(syllables(line('monster').words).slice(0, 3).map((x) => x.start)).toEqual([true, false, false]); // mōn·str(um) hor·ren, one word joined to the next
  expect(syllables(line('arma').words).map((x) => x.long).slice(0, 6)).toEqual([true, false, false, true, false, false]);
  expect(syllables(line('machine').words)[0].why).toContain('n + t');
});
test('elision needs a vowel or vowel + m, then a vowel or h', () => {
  expect(elides(['mul', 'tum'], ['il', 'le'])).toBe(true);
  expect(elides(['mo', 'nu', 'men', 'tum'], ['hoc'])).toBe(true);
  expect(elides(['ab'], ['ō', 'rīs'])).toBe(false);
  expect(elides(['sa', 'lō'], ['iam', 'que'])).toBe(false);
});
