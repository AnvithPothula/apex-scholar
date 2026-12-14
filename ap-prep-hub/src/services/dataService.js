import { db } from '../config/firestore';
import { 
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit as firestoreLimit,
  startAfter,
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';

// How many public decks a search looks through (read 50 at a time, once per visit).
const PUBLIC_DECK_SEARCH_CAP = 500;

class DataService {
  constructor() {
    this.db = db;
  }

  // User Progress Management
  async saveUserProgress(userId, subject, progressData) {
    // Deterministic doc id so getUserProgress(userId, subject) always finds it.
    // setDoc(merge) creates-or-updates in one call (the old update-then-addDoc
    // fallback created a second, unreachable random-id doc on first save).
    const progressRef = doc(this.db, 'userProgress', `${userId}_${subject}`);
    await setDoc(progressRef, {
      userId,
      subject,
      ...progressData,
      lastUpdated: serverTimestamp()
    }, { merge: true });
  }

  async getUserProgress(userId, subject = null) {
    try {
      if (subject) {
        const progressDoc = await getDoc(doc(this.db, 'userProgress', `${userId}_${subject}`));
        return progressDoc.exists() ? progressDoc.data() : null;
      } else {
        const q = query(
          collection(this.db, 'userProgress'),
          where('userId', '==', userId),
          orderBy('lastUpdated', 'desc')
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      }
    } catch (error) {
      console.error('Error fetching user progress:', error);
      return subject ? null : [];
    }
  }

  // Flashcards Management
  async saveFlashcardDeck(userId, deckData) {
    try {
      if (deckData.isPublic) this._publicPool = null;
      const deckRef = await addDoc(collection(this.db, 'flashcardDecks'), {
        userId,
        ...deckData,
        creatorName: deckData.creatorName || '',
        isPublic: deckData.isPublic || false,
        createdAt: serverTimestamp(),
        lastStudied: null,
        progress: 0
      });
      return deckRef.id;
    } catch (error) {
      console.error('Error saving flashcard deck:', error);
      throw error;
    }
  }

  async getUserFlashcardDecks(userId) {
    try {
      const q = query(
        collection(this.db, 'flashcardDecks'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching flashcard decks:', error);
      return [];
    }
  }

  async updateFlashcardProgress(deckId, progressData) {
    try {
      const deckRef = doc(this.db, 'flashcardDecks', deckId);
      await updateDoc(deckRef, {
        ...progressData,
        lastStudied: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating flashcard progress:', error);
      throw error;
    }
  }

  async deleteFlashcardDeck(deckId) {
    try {
      await deleteDoc(doc(this.db, 'flashcardDecks', deckId));
      this._publicPool = null;
    } catch (error) {
      console.error('Error deleting flashcard deck:', error);
      throw error;
    }
  }

  async updateFlashcardDeck(deckId, deckData) {
    try {
      const deckRef = doc(this.db, 'flashcardDecks', deckId);
      // Remove fields that shouldn't be overwritten
      const { id, originalId, createdAt, lastStudied: _ls, ...updateData } = deckData;
      await updateDoc(deckRef, {
        ...updateData,
        lastUpdated: serverTimestamp()
      });
      this._publicPool = null; // its title or visibility may have changed
    } catch (error) {
      console.error('Error updating flashcard deck:', error);
      throw error;
    }
  }

  /**
   * Append cards to an existing deck, skipping any whose question is already
   * in it (saving the same Learn cards twice shouldn't double them).
   * Returns how many were added.
   */
  async addCardsToDeck(deckId, cards) {
    const deckRef = doc(this.db, 'flashcardDecks', deckId);
    const snap = await getDoc(deckRef);
    const existing = snap.exists() ? (snap.data().cards || []) : [];
    const seen = new Set(existing.map((c) => c.question));
    const merged = [...existing, ...cards.filter((c) => !seen.has(c.question))];
    await updateDoc(deckRef, { cards: merged, cardCount: merged.length, lastUpdated: serverTimestamp() });
    return merged.length - existing.length;
  }

  // Flashcard folders: names kept on the user's own doc (users/{uid}, owner-only
  // rule); each deck carries a `folder` name, '' or missing for none.
  async getFlashcardFolders(userId) {
    try {
      const snap = await getDoc(doc(this.db, 'users', userId));
      return snap.exists() ? (snap.data().flashcardFolders || []) : [];
    } catch (error) {
      console.error('Error loading flashcard folders:', error);
      return [];
    }
  }

  async saveFlashcardFolders(userId, folders) {
    await setDoc(doc(this.db, 'users', userId), { flashcardFolders: folders }, { merge: true });
  }

  async toggleFlashcardVisibility(deckId, isPublic) {
    try {
      const deckRef = doc(this.db, 'flashcardDecks', deckId);
      await updateDoc(deckRef, { isPublic, lastUpdated: serverTimestamp() });
      this._publicPool = null;
    } catch (error) {
      console.error('Error toggling flashcard visibility:', error);
      throw error;
    }
  }

  /**
   * Public decks, newest first, read 50 at a time and kept for the visit, so
   * typing in the search box filters what's loaded instead of re-reading.
   * Resolves once at least `min` are loaded or there are no more.
   */
  async _publicDecks(min) {
    const pool = this._publicPool || (this._publicPool = { decks: [], last: null, done: false, busy: null });
    while (pool.decks.length < min && !pool.done) {
      pool.busy = pool.busy || (async () => {
        const q = query(
          collection(this.db, 'flashcardDecks'),
          where('isPublic', '==', true),
          orderBy('createdAt', 'desc'),
          ...(pool.last ? [startAfter(pool.last)] : []),
          firestoreLimit(50)
        );
        const snap = await getDocs(q);
        pool.decks.push(...snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        pool.last = snap.docs[snap.docs.length - 1] || pool.last;
        pool.done = snap.docs.length < 50;
      })().finally(() => { pool.busy = null; });
      await pool.busy;
    }
    return pool.decks;
  }

  /**
   * Search public decks. Browsing shows the newest 50; a search or subject
   * filter looks through up to PUBLIC_DECK_SEARCH_CAP of them (it used to see
   * only the newest 50, so older decks could never be found).
   * ponytail: Firestore has no text search, so matching is client-side over a
   * capped pool. Past the cap, store lowercase search tokens on each deck and
   * query them with array-contains.
   */
  async searchPublicFlashcardDecks(searchTerm = '', subjectFilter = '') {
    try {
      const searching = Boolean(searchTerm || subjectFilter);
      let decks = (await this._publicDecks(searching ? PUBLIC_DECK_SEARCH_CAP : 50))
        .map((d) => ({ ...d, creatorName: d.creatorName || 'Anonymous' }));
      // Other users' profiles are not readable (firestore.rules), so a deck
      // without a stored creatorName stays anonymous.
      if (searchTerm) {
        const lower = searchTerm.toLowerCase();
        decks = decks.filter((d) => [d.title, d.topic, d.description, d.subject, d.creatorName]
          .some((f) => (f || '').toLowerCase().includes(lower)));
      }
      if (subjectFilter) decks = decks.filter((d) => d.subject === subjectFilter);
      return decks.slice(0, 50);
    } catch (error) {
      console.error('Error searching public flashcard decks:', error);
      return [];
    }
  }

  async copyPublicDeckToUser(userId, sourceDeck) {
    try {
      const newDeck = {
        title: sourceDeck.title,
        subject: sourceDeck.subject || 'General',
        topic: sourceDeck.topic || '',
        cards: sourceDeck.cards || [],
        cardCount: sourceDeck.cardCount || (sourceDeck.cards || []).length,
        difficulty: sourceDeck.difficulty || 'Medium',
        description: sourceDeck.description || '',
        progress: 0,
        isPublic: false,
        copiedFrom: sourceDeck.id,
        copiedFromUser: sourceDeck.userId || null,
      };
      return await this.saveFlashcardDeck(userId, newDeck);
    } catch (error) {
      console.error('Error copying public deck:', error);
      throw error;
    }
  }

  // Study Sessions Management
  async saveStudySession(userId, sessionData) {
    try {
      await addDoc(collection(this.db, 'studySessions'), {
        userId,
        ...sessionData,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error('Error saving study session:', error);
      throw error;
    }
  }

  async getUserStudySessions(userId, days = 30) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      
      const q = query(
        collection(this.db, 'studySessions'),
        where('userId', '==', userId),
        where('timestamp', '>=', cutoffDate),
        orderBy('timestamp', 'desc')
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching study sessions:', error);
      return [];
    }
  }

  // Diagnostic Results Management
  async saveDiagnosticResult(userId, resultData) {
    try {
      await addDoc(collection(this.db, 'diagnosticResults'), {
        userId,
        ...resultData,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error('Error saving diagnostic result:', error);
      throw error;
    }
  }

  async getUserDiagnosticResults(userId, subject = null) {
    try {
      let q = query(
        collection(this.db, 'diagnosticResults'),
        where('userId', '==', userId),
        orderBy('timestamp', 'desc')
      );
      
      if (subject) {
        q = query(
          collection(this.db, 'diagnosticResults'),
          where('userId', '==', userId),
          where('subject', '==', subject),
          orderBy('timestamp', 'desc')
        );
      }
      
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching diagnostic results:', error);
      return [];
    }
  }

  /** The AP subjects the user picked in Settings (users/{uid}.subjects). */
  async getUserSubjects(userId) {
    try {
      const snap = await getDoc(doc(this.db, 'users', userId));
      const subjects = snap.exists() ? snap.data().subjects : null;
      return Array.isArray(subjects) ? subjects : [];
    } catch (error) {
      console.error('Error fetching user subjects:', error);
      return [];
    }
  }

  /**
   * Subject keys the student marked as late-testing.
   *
   * Lives on the same user doc as `subjects` but is fetched separately rather
   * than folded into getUserSubjects, whose callers all want a plain array of
   * subjects and would each need updating.
   */
  async getLateTestingSubjects(userId) {
    try {
      const snap = await getDoc(doc(this.db, 'users', userId));
      const late = snap.exists() ? snap.data().lateTestingSubjects : null;
      return Array.isArray(late) ? late : [];
    } catch (error) {
      console.error('Error fetching late-testing subjects:', error);
      return [];
    }
  }

  /** Completed practice tests, newest first — the input to the mastery model. */
  async getUserPracticeTests(userId, limitCount = 50) {
    try {
      const q = query(
        collection(this.db, 'practiceTests'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        firestoreLimit(limitCount)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching practice tests:', error);
      return [];
    }
  }

  // Real-time subscriptions
  subscribeToUserProgress(userId, callback) {
    const q = query(
      collection(this.db, 'userProgress'),
      where('userId', '==', userId)
    );
    
    return onSnapshot(q, (snapshot) => {
      const progress = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(progress);
    });
  }

  subscribeToFlashcardDecks(userId, callback) {
    const q = query(
      collection(this.db, 'flashcardDecks'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const decks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(decks);
    });
  }
}

const dataServiceInstance = new DataService();
export default dataServiceInstance;
