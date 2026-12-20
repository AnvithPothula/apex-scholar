import { COMPARISONS } from './comparisons';
import { ROUTE_META } from './routeMeta';
import { PACKS } from '../data/packs';
import PAST_FRQS from '../data/pastFrqs.json';
import { AP_SUBJECTS } from './subjects';

describe('comparison pages', () => {
  it('each has its own title and description, and every part the page shows', () => {
    expect(Object.keys(ROUTE_META).filter((r) => r.startsWith('/compare/')).sort())
      .toEqual(Object.keys(COMPARISONS).map((s) => `/compare/${s}`).sort());
    for (const c of Object.values(COMPARISONS)) {
      expect(c.rows.every((r) => r.length === 3 && r.every(Boolean))).toBe(true);
      expect([c.themBetter, c.usBetter, c.faq, c.sources].every((l) => l.length >= 2)).toBe(true);
    }
  });

  it('states the numbers the site really has', () => {
    const text = JSON.stringify(COMPARISONS);
    const courses = new Set(Object.keys(PACKS).map((s) => s.split('/')[0])).size;
    const graded = Object.keys(AP_SUBJECTS).filter((s) => PAST_FRQS[s]?.length).length;
    expect(text).toContain(`in ${courses} courses`);
    expect(text).toContain(`past exam questions in ${graded} courses`);
  });
});
