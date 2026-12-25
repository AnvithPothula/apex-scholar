import { MAPS, countMap, isAmber } from './GerrymanderLab';
import { zoneAt } from './SeaZoneLab';

const count = (text) => countMap([...text].map(Number));

it('gerrymander-lab: the preset maps are legal and give the seats they claim', () => {
  expect([...Array(25).keys()].filter(isAmber)).toHaveLength(10);
  expect(Object.values(MAPS).map((m) => count(m.cells).bad)).toEqual([undefined, undefined, undefined]);
  expect(Object.values(MAPS).map((m) => count(m.cells).amberSeats)).toEqual([2, 0, 3]);
});

it('gerrymander-lab: rejects the wrong size and split districts', () => {
  expect(count('2234512345123451234512345').bad).toMatchObject({ id: 1, size: 4 });
  // Districts 1 and 5 swap one voter at opposite corners, so both are in pieces.
  expect(count('5234512345123451234512341').bad).toMatchObject({ id: 1, size: 5, joined: false });
});

it('sea-zone-lab: zones follow the 12, 24 and 200 mile limits and meet halfway', () => {
  const id = (...a) => { const { zone, owner } = zoneAt(...a); return `${zone.id} ${owner}`; };
  expect([0, 12, 16, 24, 28, 200, 204].map((m) => id(m, false))).toEqual(['territorial A', 'territorial A', 'contiguous A', 'contiguous A', 'eez A', 'eez A', 'high null']);
  expect([120, 124, 216, 228, 240].map((m) => id(m, true))).toEqual(['eez A', 'eez B', 'contiguous B', 'territorial B', 'territorial B']);
});
