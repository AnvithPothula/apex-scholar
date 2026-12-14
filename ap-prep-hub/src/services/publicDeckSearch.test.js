import dataService from './dataService';
import { getDocs } from 'firebase/firestore';

jest.mock('../config/firestore', () => ({ db: {} }));
jest.mock('firebase/firestore', () => ({
  collection: jest.fn(), doc: jest.fn(), addDoc: jest.fn(), setDoc: jest.fn(), updateDoc: jest.fn(), deleteDoc: jest.fn(),
  getDoc: jest.fn(), getDocs: jest.fn(), query: jest.fn(), where: jest.fn(), orderBy: jest.fn(), limit: jest.fn(),
  startAfter: jest.fn(), onSnapshot: jest.fn(), serverTimestamp: jest.fn(),
}));

// 120 public decks, newest first; only the oldest is about mitosis.
const decks = Array.from({ length: 120 }, (_, i) => ({ id: `d${i}`, title: i === 119 ? 'Mitosis' : `Deck ${i}`, subject: 'bio' }));
let page = 0;
beforeEach(() => {
  page = 0;
  dataService._publicPool = null;
  getDocs.mockReset().mockImplementation(async () => {
    const docs = decks.slice(page * 50, page * 50 + 50).map((d) => ({ id: d.id, data: () => d }));
    page += 1;
    return { docs };
  });
});

test('search finds a deck older than the newest 50', async () => {
  const found = await dataService.searchPublicFlashcardDecks('mitosis');
  expect(found.map((d) => d.title)).toEqual(['Mitosis']);
  expect(getDocs).toHaveBeenCalledTimes(3); // 50 + 50 + 20, then no more
});

test('browsing reads one page, and typing reuses what was loaded', async () => {
  expect(await dataService.searchPublicFlashcardDecks('')).toHaveLength(50);
  expect(getDocs).toHaveBeenCalledTimes(1);
  await dataService.searchPublicFlashcardDecks('deck 1');
  await dataService.searchPublicFlashcardDecks('deck 11');
  expect(getDocs).toHaveBeenCalledTimes(3);
});
