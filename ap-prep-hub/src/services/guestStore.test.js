import { appendGuestMessage, ensureGuestConversation, claimGuestChats, getGuestConversation } from './guestStore';

const mockWrites = [];
let mockFailAdd = false;
jest.mock('../config/firestoreLazy', () => ({
  loadFirestore: async () => ({
    db: {},
    collection: (_db, ...path) => path.join('/'),
    doc: (col) => col,
    serverTimestamp: () => 'ts',
    addDoc: async (col, data) => {
      if (mockFailAdd) throw new Error('offline');
      mockWrites.push({ col, data });
      return { id: 'c1' };
    },
    writeBatch: () => ({
      set: (col, data) => mockWrites.push({ col, data }),
      commit: async () => {},
    }),
  }),
}));

beforeEach(() => { localStorage.clear(); mockWrites.length = 0; mockFailAdd = false; });

test('guest chats move into the account, welcome left behind', async () => {
  ensureGuestConversation('biology', 'AP Biology - Guest session', { id: 'x_welcome', type: 'ai', content: 'Hi' });
  appendGuestMessage('biology', { id: 'u1', type: 'user', content: 'Can you explain the Krebs cycle?' });
  appendGuestMessage('biology', { id: 'a1', type: 'ai', content: 'Sure.' });
  ensureGuestConversation('chemistry', 'AP Chemistry - Guest session'); // never used: not moved

  expect(await claimGuestChats('uid1')).toBe(1);
  expect(mockWrites[0]).toMatchObject({ col: 'conversations', data: { userId: 'uid1', subject: 'biology', name: 'Explain the Krebs cycle' } });
  expect(mockWrites.slice(1).map((w) => w.data.id)).toEqual(['u1', 'a1']);
  expect(mockWrites[1].col).toBe('conversations/c1/messages');
  expect(getGuestConversation('biology')).toBeNull();
});

test('a chat that fails to save stays for the next sign-in', async () => {
  appendGuestMessage('biology', { id: 'u1', type: 'user', content: 'pH?' });
  mockFailAdd = true;
  expect(await claimGuestChats('uid1')).toBe(0);
  expect(getGuestConversation('biology').messages).toHaveLength(1);
});
