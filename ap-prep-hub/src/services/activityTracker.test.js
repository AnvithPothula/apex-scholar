import { recordPracticeTest } from './activityTracker';
import dataService from './dataService';

jest.mock('./dataService', () => ({ __esModule: true, default: { saveStudySession: jest.fn(async () => {}) } }));

it('logs a practice test as a study session and never throws', async () => {
  await recordPracticeTest('u1', { subject: 'AP Biology', questionsAnswered: 10, correctAnswers: 7, durationMinutes: 12 });
  expect(dataService.saveStudySession).toHaveBeenCalledWith('u1', expect.objectContaining({ type: 'practice_test', questionsAnswered: 10, duration: 12 }));
  dataService.saveStudySession.mockRejectedValueOnce(new Error('offline'));
  await expect(recordPracticeTest('u1', {})).resolves.toBeUndefined();
});
