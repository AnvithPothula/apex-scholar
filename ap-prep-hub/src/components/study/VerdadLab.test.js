import { STATES, STORIES, apart } from './VerdadLab';

const track = (story, who) => STORIES[story].tracks.find(([w]) => w === who)[1];

test('every track has one known state for each scene', () => {
  Object.values(STORIES).forEach(({ scenes, tracks }) => tracks.forEach(([, t]) => {
    expect(t).toHaveLength(scenes.length);
    expect([...t].every((s) => STATES[s])).toBe(true);
  }));
});

test('the secret goes from Manuel to Lázaro to Ángela, and the town never learns it', () => {
  const first = ['D. Manuel', 'Lázaro', 'Ángela', 'El lector', 'El pueblo'].map((w) => track('manuel', w).indexOf('K'));
  expect(first).toEqual([0, 3, 5, 5, -1]);
});

test('Bernarda is the last in the house to know, and the town never does', () => {
  const first = ['La Poncia', 'Martirio', 'Bernarda', 'El pueblo'].map((w) => track('bernarda', w).indexOf('K'));
  expect(first).toEqual([3, 4, 6, -1]);
});

test('the father is wrong at every scene after the shot except when he despairs', () => {
  expect(apart(track('hijo', 'La realidad'), track('hijo', 'El padre'))).toEqual([1, 2, 3, 5, 6, 7]);
  expect(track('hijo', 'El lector').slice(-1)).toBe('M');
});
