/**
 * guestStore — localStorage-backed AI Tutors chat for signed-out (guest) users.
 *
 * Guests get exactly ONE conversation per subject. No Firebase, no multi-session
 * management, no cross-device sync. This intentionally mirrors only the minimal
 * shape AITutors.js needs so we can route guest reads/writes through the same
 * call sites (saveMessage / loadConversationMessages) instead of forking the
 * whole 2300-line component.
 *
 * Storage shape (single localStorage key):
 *   {
 *     [subjectId]: {
 *       id, name, subject, messages: [...], lastMessage,
 *       createdAt (ISO), updatedAt (ISO)
 *     }
 *   }
 */

import errorLogger from '../utils/errorLogger';
import { loadFirestore } from '../config/firestoreLazy';
import { titleFromMessage } from '../utils/chatText';
import { markGuestActive } from './guestCounter';

const KEY = 'apex.guest.aitutors.v1';

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch (e) {
    errorLogger.debug('guestStore read failed', { error: e?.message });
    return {};
  }
}

function writeAll(obj) {
  try {
    localStorage.setItem(KEY, JSON.stringify(obj));
  } catch (e) {
    // Quota or private-mode write failure — chat still works in-memory for
    // the current session, it just won't survive a refresh. Non-fatal.
    errorLogger.debug('guestStore write failed', { error: e?.message });
  }
}

/** Synthetic, stable conversation id for a subject's guest thread. */
export function guestConversationId(subject) {
  return `guest-${subject}`;
}

/** True if an id belongs to the guest (localStorage) namespace. */
export function isGuestConversationId(id) {
  return typeof id === 'string' && id.startsWith('guest-');
}

/** Recover the subject from a guest conversation id. */
export function subjectFromGuestId(id) {
  return typeof id === 'string' && id.startsWith('guest-') ? id.slice('guest-'.length) : null;
}

/** Get the stored guest conversation for a subject, or null. */
export function getGuestConversation(subject) {
  return readAll()[subject] || null;
}

/**
 * Ensure a guest conversation exists for a subject. If creating it for the
 * first time, seed it with the provided welcome message (if any).
 * Returns the conversation record (timestamps are ISO strings).
 */
export function ensureGuestConversation(subject, name, welcomeMessage) {
  const all = readAll();
  if (!all[subject]) {
    const now = new Date().toISOString();
    all[subject] = {
      id: guestConversationId(subject),
      name: name || 'Guest session',
      subject,
      messages: welcomeMessage ? [serializeMessage(welcomeMessage)] : [],
      lastMessage: '',
      createdAt: now,
      updatedAt: now,
    };
    writeAll(all);
  }
  return all[subject];
}

/** Messages for a subject's guest thread, with timestamps revived to Date. */
export function getGuestMessages(subject) {
  const conv = getGuestConversation(subject);
  if (!conv) return [];
  return (conv.messages || []).map((m) => ({
    ...m,
    timestamp: m.timestamp ? new Date(m.timestamp) : new Date(),
  }));
}

function serializeMessage(message) {
  const serial = {
    ...message,
    timestamp:
      message.timestamp instanceof Date
        ? message.timestamp.toISOString()
        : message.timestamp || new Date().toISOString(),
  };
  // Strip heavy base64 file payloads — mirror the Firestore sanitization so
  // guest localStorage doesn't blow past quota with image data.
  if (Array.isArray(serial.files) && serial.files.length > 0) {
    serial.files = serial.files.map((f) => {
      const meta = {
        id: f.id,
        name: f.name,
        size: typeof f.size === 'number' ? f.size : undefined,
        mimeType: f.mimeType || f.type || undefined,
        category: f.category || undefined,
      };
      Object.keys(meta).forEach((k) => meta[k] === undefined && delete meta[k]);
      return meta;
    });
  }
  return serial;
}

/**
 * Append a message to a subject's guest thread. Creates the thread if needed.
 * Returns the message id (the flow checks for a truthy id to proceed).
 */
export function appendGuestMessage(subject, message) {
  const all = readAll();

  // Avoid recursion: localStorage may be blocked, so a create attempt might not persist.
  if (!all[subject]) {
    const now = new Date().toISOString();
    all[subject] = {
      id: guestConversationId(subject),
      name: 'Guest session',
      subject,
      messages: [],
      lastMessage: '',
      createdAt: now,
      updatedAt: now,
    };
  }

  const conv = all[subject];
  const serial = serializeMessage(message);
  conv.messages = [...(conv.messages || []), serial];
  const content = String(message.content || '');
  conv.lastMessage = content.slice(0, 50) + (content.length > 50 ? '...' : '');
  conv.updatedAt = new Date().toISOString();
  writeAll(all);
  if (message.type === 'user') markGuestActive();
  return serial.id;
}

/** Wipe a subject's guest thread (used when a guest starts a fresh chat). */
export function clearGuestConversation(subject) {
  const all = readAll();
  if (all[subject]) {
    delete all[subject];
    writeAll(all);
  }
}

/** Guest threads worth keeping: ones where the student actually asked something. */
export function claimableGuestChats() {
  return Object.values(readAll()).filter((c) => (c?.messages || []).some((m) => m.type === 'user'));
}

/**
 * Move this browser's guest chats into the account that just signed in, then
 * drop them from localStorage. Each becomes a normal Firestore conversation,
 * named after its first question; the old welcome message is left behind.
 * A chat that fails to save is put back, so the next sign-in tries again.
 * Returns how many chats moved.
 */
export async function claimGuestChats(uid) {
  const chats = claimableGuestChats();
  if (!uid || !chats.length) return 0;
  // Take them out first, so a second tab or a quick reload can't import twice.
  writeAll({});
  const { db, collection, addDoc, doc, writeBatch, serverTimestamp } = await loadFirestore();
  let moved = 0;
  for (const c of chats) {
    try {
      const msgs = c.messages.filter((m) => !/_welcome$/.test(String(m.id || '')));
      const first = msgs.find((m) => m.type === 'user');
      const ref = await addDoc(collection(db, 'conversations'), {
        name: titleFromMessage(first?.content || '', c.name),
        subject: c.subject,
        userId: uid,
        lastMessage: c.lastMessage || '',
        createdAt: new Date(c.createdAt || Date.now()),
        updatedAt: new Date(c.updatedAt || Date.now()),
      });
      // Separate from the addDoc: the messages rule reads the conversation's
      // owner, which a write in the same batch can't see yet.
      for (let i = 0; i < msgs.length; i += 400) {
        const batch = writeBatch(db);
        msgs.slice(i, i + 400).forEach((m) => batch.set(doc(collection(db, 'conversations', ref.id, 'messages')), {
          ...m,
          timestamp: new Date(m.timestamp || Date.now()),
          createdAt: serverTimestamp(),
        }));
        await batch.commit();
      }
      moved += 1;
    } catch (e) {
      errorLogger.warn('Guest chat not moved to account', e);
      const all = readAll();
      if (!all[c.subject]) { all[c.subject] = c; writeAll(all); }
    }
  }
  return moved;
}
