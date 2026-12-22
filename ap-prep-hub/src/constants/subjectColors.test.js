import SUBJECT_COLORS from './subjectColors';
import { getAvailableSubjects } from './comprehensiveCurriculum';

test('every course has its own color', () => {
  expect(getAvailableSubjects().filter((k) => !SUBJECT_COLORS[k])).toEqual([]);
});
