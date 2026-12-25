import { DOTS, SYSTEMS, vote } from './SeatsLab';

test('a 56% majority passes a bill everywhere and nobody can remove the executive', () => {
  Object.keys(SYSTEMS).forEach((id) => {
    expect(vote(id, 56, 0, 'bill').pass).toBe(true);
    expect(vote(id, 56, 0, 'remove').pass).toBe(false);
  });
  expect(vote('uk', 56, 0, 'bill')).toMatchObject({ votes: 364, need: 326, topRule: null });
});

test('losing the majority removes a prime minister but not a president', () => {
  const out = (share, rebels) => Object.keys(SYSTEMS).filter((id) => vote(id, share, rebels, 'remove').pass);
  expect(out(45, 0)).toEqual(['uk']);
  // Mexico's Chamber can accuse by a simple majority, but its Senate needs two thirds.
  expect(vote('mexico', 45, 0, 'remove')).toMatchObject({ lower: true, upper: false, need: 251 });
  expect(vote('nigeria', 45, 0, 'remove')).toMatchObject({ lower: false, need: 240 });
  expect(vote('russia', 45, 0, 'remove').need).toBe(300);
  expect(out(33, 0)).toEqual(['uk', 'mexico', 'nigeria', 'russia']);
  expect(out(34, 0)).toEqual(['uk']);
  // Rebels count: 56% with 20% rebels leaves 44.8% loyal.
  expect(vote('uk', 56, 20, 'bill').pass).toBe(false);
  expect(out(56, 20)).toEqual(['uk']);
});

test('exactly half is not a majority, and there are 100 seats', () => {
  expect(vote('uk', 50, 0, 'bill').pass).toBe(false);
  expect(vote('uk', 50, 0, 'remove').pass).toBe(false);
  expect(DOTS).toHaveLength(100);
});
