/**
 * Records what the student actually did as study sessions, which the Progress
 * heatmap, weekly chart and study time read.
 *
 * Fire-and-forget: failing to log must never break submitting a test or
 * finishing a deck. Streaks and achievements were removed (2026-12) as
 * engagement pressure on minors (Colorado HB26-1263).
 */

import dataService from './dataService';

/** Never throws, never blocks the caller. */
async function safely(label, fn) {
  try {
    await fn();
  } catch (e) {
    console.debug(`[activity] ${label} failed (non-fatal)`, e?.message || e);
  }
}

/**
 * A finished practice test (the start check and diagnostics count too).
 * @param {string} userId
 * @param {object} info { subject, questionsAnswered, correctAnswers, durationMinutes }
 */
export async function recordPracticeTest(userId, info = {}) {
  if (!userId) return;
  const { subject = '', questionsAnswered = 0, correctAnswers = 0, durationMinutes = 0 } = info;
  await safely('practice test session', () =>
    dataService.saveStudySession(userId, {
      type: 'practice_test',
      subject,
      questionsAnswered,
      correctAnswers,
      duration: durationMinutes,
    })
  );
}

/** A finished flashcard study run. */
export async function recordFlashcardStudy(userId, info = {}) {
  if (!userId) return;
  const { subject = '', cardsStudied = 0, durationMinutes = 0, accuracy, deckId } = info;
  await safely('flashcard session', () =>
    dataService.saveStudySession(userId, {
      type: 'flashcards',
      subject,
      cardsStudied,
      duration: durationMinutes,
      // Progress averages session accuracy; dropping it here zeroed it.
      ...(Number.isFinite(accuracy) ? { accuracy } : {}),
      ...(deckId ? { deckId } : {}),
    })
  );
}

/** A finished spaced-repetition review run. */
export async function recordReviewSession(userId, info = {}) {
  if (!userId) return;
  const { cardsReviewed = 0, subject = '' } = info;
  await safely('review session', () =>
    dataService.saveStudySession(userId, {
      type: 'review',
      subject,
      cardsStudied: cardsReviewed,
      duration: 0,
    })
  );
}

const activityTracker = { recordPracticeTest, recordFlashcardStudy, recordReviewSession };

export default activityTracker;
