/**
 * This table exists because nine URLs shipped a canonical pointing at the
 * homepage, so Google indexed 2 pages instead of 11. The regressions that would
 * silently reinstate that: a sitemap URL losing its entry, a calculator path
 * gaining one (two writers racing), or a title growing past the SERP truncation
 * point so the page ranks under a cut-off headline.
 */
import fs from 'fs';
import path from 'path';
import { ROUTE_META, metaFor } from './routeMeta';
import { ALL_COURSES } from './subjects';

describe('routeMeta', () => {
  it('titles a class page as one, and keeps it out of the index', () => {
    const m = metaFor('/classes/5Z4MVBXP');
    expect(m.title).toMatch(/^Class leaderboard/);
    expect(m.robots).toMatch(/noindex/);
    expect(metaFor('/classes')).toBe(ROUTE_META['/classes']);
  });

  it('gives every route a distinct title and description', () => {
    const titles = Object.values(ROUTE_META).map((m) => m.title);
    const descs = Object.values(ROUTE_META).map((m) => m.description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descs).size).toBe(descs.length);
  });

  it('keeps titles inside what Google shows', () => {
    for (const [route, m] of Object.entries(ROUTE_META)) {
      expect(`${route}:${m.title.length}`).toBe(`${route}:${Math.min(m.title.length, 65)}`);
      expect(m.description.length).toBeGreaterThan(50);
      expect(m.description.length).toBeLessThanOrEqual(170);
    }
  });

  it('leaves score-calculator routes to ScoreCalculator', () => {
    // Two components writing the canonical on the same navigation is a race,
    // and the loser is whichever effect runs second.
    expect(metaFor('/ap-score-calculator')).toBeNull();
    expect(metaFor('/ap-score-calculator/ap-biology')).toBeNull();
  });

  it('treats a trailing slash as the same page', () => {
    expect(metaFor('/ai-tutors/')).toBe(metaFor('/ai-tutors'));
    expect(metaFor('/')).not.toBeNull();
  });

  it('returns null for unknown routes rather than guessing', () => {
    expect(metaFor('/nope')).toBeNull();
    expect(metaFor('')).toBeNull();
    expect(metaFor(undefined)).toBeNull();
  });

  it('matches the homepage head that index.html serves', () => {
    const html = fs.readFileSync(path.resolve(__dirname, '..', '..', 'public', 'index.html'), 'utf8');
    const decode = (t) => t.replace(/&amp;/g, '&');
    expect(decode(/<title>([^<]*)<\/title>/.exec(html)[1])).toBe(ROUTE_META['/'].title);
    expect(decode(/name="description"\s+content="([^"]*)"/.exec(html)[1])).toBe(ROUTE_META['/'].description);
  });

  it('counts the tutors it advertises', () => {
    // The site said 37 while 43 courses had a tutor.
    const n = String(ALL_COURSES.length);
    expect(ROUTE_META['/ai-tutors'].title).toContain(n);
    expect(ROUTE_META['/'].description).toContain(n);
  });
});
