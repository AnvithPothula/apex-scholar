import { lines } from './DiagramWidget';

test('cycle labels wrap at words and hyphens, three lines at most', () => {
  expect(lines('G1')).toEqual(['G1']);
  expect(lines('alpha-Ketoglutarate')).toEqual(['alpha-', 'Ketoglutarate']);
  expect(lines('Light-dependent reactions')).toEqual(['Light-', 'dependent', 'reactions']);
  expect(lines('one two three four five six seven')).toEqual(['one two', 'three four', 'five six…']);
});
