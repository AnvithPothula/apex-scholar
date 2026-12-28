import { currentKey, groupByUnit, keyOf, pickQuizEvents } from './timelineQuiz';
import { TIMELINES } from '../data/timelines';
import { TIMELINE_CATALOG } from '../data/timelines/catalog';
import europeanHistory from '../data/timelines/europeanHistory';
import usHistory from '../data/timelines/usHistory';
import worldHistory from '../data/timelines/worldHistory';

it('picks one event per decade from the chosen unit, in true order', () => {
  const quiz = pickQuizEvents(usHistory.events, usHistory.periods, 2, 5, () => 0.42);
  expect(quiz).toHaveLength(5);
  expect(new Set(quiz.map((q) => q.year)).size).toBe(5);
  expect(quiz.map((q) => q.year)).toEqual([...quiz.map((q) => q.year)].sort((a, b) => a - b));
  const unit2 = new Set(usHistory.events.filter((e) => e.unit === 2).map((e) => e.text));
  expect(quiz.every((q) => unit2.has(q.label))).toBe(true);
});

it('uses fewer events when a unit has fewer decades', () => {
  expect(pickQuizEvents(usHistory.events, usHistory.periods, 1).length).toBe(4);
});

it('groups every event under its own unit, even in a decade that two units share', () => {
  const groups = groupByUnit(usHistory.events, usHistory.periods);
  expect(groups.map((g) => g.unit)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  expect(groups.flatMap((g) => g.decades.flatMap((d) => d.events))).toHaveLength(usHistory.events.length);
  expect(groups[4].decades[0].period.label).toBe('1840s');
  expect(groups[4].decades[0].events).toHaveLength(10);
});

describe.each(Object.entries(TIMELINES))('%s timeline', (slug, t) => {
  it('is listed on Learn and has known themes, headings and units on every event', () => {
    expect(TIMELINE_CATALOG.map((c) => c.slug)).toContain(slug);
    const cats = new Set(t.cats.map((c) => c.id));
    const periods = new Set(t.periods.map((p) => p.id));
    expect(t.events.filter((e) => !cats.has(e.cat) || !periods.has(e.period) || !t.unitRanges[e.unit] || !e.text)).toEqual([]);
  });

  it('gives each unit enough dates for a quiz', () => {
    Object.keys(t.unitRanges).forEach((u) => expect(pickQuizEvents(t.events, t.periods, Number(u)).length).toBeGreaterThan(2));
  });
});

it.each([usHistory, worldHistory, europeanHistory])('dates every event, in order inside its unit, with no repeats ($title)', (t) => {
  expect(t.events.filter((e) => !/\d{3,4}/.test(e.when))).toEqual([]);
  expect(t.events).toEqual([...t.events].sort((a, b) => a.unit - b.unit || a.year - b.year));
  expect(new Set(t.events.map((e) => `${e.unit}|${e.text}`)).size).toBe(t.events.length);
  // Quizzes show each event's own date, and leave out century-long trends and events that name their year.
  const quizzes = [1, 2, 3, 4, 7].flatMap((u) => pickQuizEvents(t.events, t.periods, u, 99));
  expect(quizzes.filter((q) => /\ds/.test(q.when) || /\d{4}/.test(q.label) || !t.events.some((e) => e.text === q.label && e.when === q.when))).toEqual([]);
});

it('keeps stars saved before the APUSH events were dated', () => {
  const now = (key) => currentKey(usHistory, key);
  expect(now('p1600|Quebec founded — 1st permanent French settlement')).toBe('p1600|Quebec founded — 1st permanent French settlement');
  expect(now('p1600|Anglo-Powhatan Wars (1609–1646)')).toBe('p1600|Anglo-Powhatan Wars');
  expect(now('p1492|New France founded')).toBe('p1520|France claims New France'); // reworded, and in the wrong decade before
  expect(now('p1600|British establish Jamestown')).toBe(now('p1600|British establish Jamestown Colony')); // listed twice before
  const keys = new Set(usHistory.events.map(keyOf));
  expect(Object.keys(usHistory.renamed).map((text) => now(`p0|${text}`)).filter((k) => !keys.has(k))).toEqual([]);
});
