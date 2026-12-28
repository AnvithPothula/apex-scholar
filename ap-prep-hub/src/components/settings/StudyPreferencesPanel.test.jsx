/* eslint-disable testing-library/no-unnecessary-act, testing-library/no-render-in-setup -- root.render is react-dom's, not Testing Library's render */
import React, { act, useState } from 'react';
import { createRoot } from 'react-dom/client';
import StudyPreferencesPanel, { hourLabel } from './StudyPreferencesPanel';

jest.mock('../../utils/timezone', () => ({ setUserTimezonePreference: jest.fn() }));

const BASE = { sessionLength: 50, breakLength: 10, maxStudyHoursPerDay: 6, studyStartTime: 7, studyEndTime: 22, weekendStudy: true, studyIntensity: 'moderate', preferMorningStudy: true, avoidPostLunchDip: true, timezone: 'America/Chicago' };
let container, root, latest;
function Harness() {
  const [v, setV] = useState(BASE);
  latest = v;
  return <StudyPreferencesPanel prefs={v} setPrefs={setV} onRevert={() => {}} />;
}
const btn = (pred) => [...container.querySelectorAll('button')].find(pred);

beforeAll(() => { global.IS_REACT_ACT_ENVIRONMENT = true; });
beforeEach(() => { container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container); act(() => root.render(<Harness />)); });
afterEach(() => { act(() => root.unmount()); container.remove(); });

test('hours read as clock times, and 24 is midnight', () => {
  expect(hourLabel(7)).toMatch(/7\s?AM/);
  expect(hourLabel(22)).toMatch(/10\s?PM/);
  expect(hourLabel(24)).toBe('midnight');
});

test('choices are taps, not typed numbers (typing "45" used to clamp to 15 after the "4")', () => {
  act(() => btn((b) => b.getAttribute('role') === 'radio' && b.textContent === '45 min').click());
  expect(latest.sessionLength).toBe(45);
  act(() => btn((b) => b.getAttribute('aria-label') === 'More time per day').click());
  expect(latest.maxStudyHoursPerDay).toBe(7);
  act(() => btn((b) => b.id === 'weekendStudy').click());
  expect(latest.weekendStudy).toBe(false);
  expect(container.textContent).toContain('45-minute sessions');
  expect(container.textContent).toContain('on weekdays only');
});

test('the daily limit stops at its bounds', () => {
  for (let i = 0; i < 10; i++) act(() => btn((b) => b.getAttribute('aria-label') === 'More time per day').click());
  expect(latest.maxStudyHoursPerDay).toBe(10);
  expect(btn((b) => b.getAttribute('aria-label') === 'More time per day').disabled).toBe(true);
});
