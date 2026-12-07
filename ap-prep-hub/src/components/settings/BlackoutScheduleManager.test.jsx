/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act, useState } from 'react';
import { createRoot } from 'react-dom/client';
import BlackoutScheduleManager, { segments, freeMinutes } from './BlackoutScheduleManager';

let container, root, latest;
function Harness({ initial, ...rest }) {
  const [v, setV] = useState(initial);
  latest = v;
  return <BlackoutScheduleManager blackoutDates={v} setBlackoutDates={setV} {...rest} />;
}
const mount = (initial = {}, props = {}) => act(() => root.render(<Harness initial={initial} {...props} />));
const $ = (sel) => container.querySelector(sel);
const type = (el, value) => act(() => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
});

beforeAll(() => { global.IS_REACT_ACT_ENVIRONMENT = true; });
beforeEach(() => { container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container); });
afterEach(() => { act(() => root.unmount()); container.remove(); });

test('overnight ranges split at midnight on the day bar', () => {
  expect(segments('08:00-15:00')).toEqual([[480, 900]]);
  expect(segments('22:00-07:00')).toEqual([[1320, 1440], [0, 420]]);
  expect(segments('09:00-09:00')).toEqual([]);
});

test('a preset adds itself to every day it covers, once, with a click (it was hover-only)', () => {
  mount();
  const school = [...container.querySelectorAll('button')].find((b) => b.textContent.startsWith('School'));
  act(() => school.click());
  expect(latest.monday).toEqual([expect.objectContaining({ name: 'School', range: '08:00-15:00' })]);
  expect(latest.friday).toHaveLength(1);
  expect(latest.saturday).toBeUndefined();
  expect(school.disabled).toBe(true);
});

test('names keep their spaces while typing, and legacy string blocks stay editable', () => {
  mount({ monday: ['22:00-07:00'] });
  const name = $('input[aria-label="Name of blocked time on monday"]');
  expect(name.value).toBe('Sleep');
  type(name, 'Soccer '); // trimming on each keystroke ate this space
  expect($('input[aria-label="Name of blocked time on monday"]').value).toBe('Soccer ');
  type($('input[aria-label="Starts"]'), '21:30');
  expect(latest.monday[0]).toMatchObject({ name: 'Soccer ', range: '21:30-07:00' });
  expect(container.textContent).toContain('ends the next day');
  act(() => $('button[aria-label="Remove Soccer  on monday"]').click());
  expect(latest.monday).toEqual([]);
});

test('free time is the study window minus blocked times, overlaps counted once', () => {
  const r = (range) => ({ range });
  expect(freeMinutes([], 7, 22)).toBe(900);
  expect(freeMinutes([r('08:00-15:00'), r('14:00-17:00')], 7, 22)).toBe(900 - 540); // 8 AM–5 PM
  expect(freeMinutes([r('22:00-07:30')], 7, 22)).toBe(870); // the morning half lands on the same day
  expect(freeMinutes([r('05:00-23:00')], 7, 22)).toBe(0);
});

test('days show their free time, warn under the daily limit, and weekends can be off', () => {
  mount({ monday: [{ range: '08:00-15:00', name: 'School' }, { range: '15:00-20:00', name: 'Work' }] },
    { studyWindow: { start: 7, end: 22 }, dailyHours: 4, weekendStudy: false });
  const text = container.textContent;
  expect(text).toContain('3 h free'); // 15 h window - 12 h blocked
  expect(text).toContain('15 h free');
  expect(text).toContain('No study');
  expect(container.querySelector('[title="Less than your 4-hour daily limit"]').textContent).toBe('3 h free');
});

test('copy to the other weekdays adds only the times each day lacks', () => {
  mount({ monday: [{ range: '08:00-15:00', name: 'School' }], wednesday: [{ range: '08:00-15:00', name: 'School' }] });
  const copy = [...container.querySelectorAll('button')].find((b) => b.textContent === 'Copy to the other weekdays');
  act(() => copy.click());
  for (const d of ['tuesday', 'wednesday', 'thursday', 'friday']) expect(latest[d]).toHaveLength(1);
  expect(latest.saturday).toBeUndefined();
  expect([...container.querySelectorAll('button')].some((b) => b.textContent === 'Copy to the other weekdays')).toBe(false);
});
