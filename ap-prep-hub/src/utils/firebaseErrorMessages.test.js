import { getFirebaseErrorMessage, passwordChecklist } from './firebaseErrorMessages';

test('a password the policy rejects gets a specific message, not the generic one', () => {
  expect(getFirebaseErrorMessage({ code: 'auth/password-does-not-meet-requirements' })).toMatch(/password rules/);
});

test('the checklist lists only the rules the policy turns on', () => {
  const status = {
    meetsMinPasswordLength: false,
    containsUppercaseLetter: true,
    containsNumericCharacter: false,
    passwordPolicy: { customStrengthOptions: { minPasswordLength: 8, containsUppercaseLetter: true, containsNumericCharacter: true } },
  };
  expect(passwordChecklist(status)).toEqual([
    { label: 'At least 8 characters', ok: false },
    { label: 'An uppercase letter', ok: true },
    { label: 'A number', ok: false },
  ]);
  expect(passwordChecklist({})).toEqual([]);
});
