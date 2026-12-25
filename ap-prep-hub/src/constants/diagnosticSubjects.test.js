import { DIAGNOSTIC_SUBJECTS } from './diagnosticSubjects';

// Diagnostics are multiple choice, so no description may promise written work.
test.each(Object.values(DIAGNOSTIC_SUBJECTS).map((s) => [s.name, s.description]))('%s', (_, text) => {
  expect(text).toBeTruthy();
  expect(text).not.toMatch(/FRQ|DBQ|LEQ|SAQ|AAQ|EBQ|essay|email|presentation|Create task/i);
});
