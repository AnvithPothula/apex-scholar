import { getFirebaseErrorMessage, passwordChecklist, missingRulesMessage } from './firebaseErrorMessages';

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

test('the missing-rules message names every unmet rule, or is empty when all are met', () => {
  const rules = [
    { label: 'At least 8 characters', ok: true },
    { label: 'A number', ok: false },
    { label: 'A symbol (like ! or #)', ok: false },
  ];
  expect(missingRulesMessage(rules)).toBe('Your password needs a number and a symbol (like ! or #).');
  expect(missingRulesMessage([rules[1]])).toBe('Your password needs a number.');
  expect(missingRulesMessage([rules[0]])).toBe('');
});

test('a sign-in refused by App Check says what may be blocking it', () => {
  expect(getFirebaseErrorMessage({ code: 'auth/firebase-app-check-token-is-invalid.' })).toMatch(/reCAPTCHA/);
});
