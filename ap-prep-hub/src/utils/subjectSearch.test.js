import { searchSubjects, searchItems, matchesSearch, normalize, classColor } from './subjectSearch';
import { getSubjectColor } from '../constants/subjectColors';
import { getAvailableSubjects, getSubjectName } from '../constants/comprehensiveCurriculum';

const SUBJECTS = getAvailableSubjects().map((id) => ({ id, name: getSubjectName(id) }));
const ids = (q) => searchSubjects(q, SUBJECTS).map((s) => s.id);
const top = (q) => ids(q)[0];

describe('subject search', () => {
  it.each([
    ['csa', 'computerScienceA'],
    ['CSA', 'computerScienceA'],
    ['cs a', 'computerScienceA'],
    ['csp', 'computerSciencePrinciples'],
    ['apush', 'usHistory'],
    ['ap bio', 'biology'],
    ['bio', 'biology'],
    ['chem', 'chemistry'],
    ['calc bc', 'calculusBC'],
    ['calcbc', 'calculusBC'],
    ['calculus ab', 'calculusAB'],
    ['precalc', 'precalculus'],
    ['stats', 'statistics'],
    ['psych', 'psychology'],
    ['apes', 'environmentalScience'],
    ['hug', 'humanGeography'],
    ['e&m', 'physicsC_ElectricityMagnetism'],
    ['physics 1', 'physics1'],
    ['physics c mech', 'physicsC_Mechanics'],
    ['lang', 'englishLanguageAndComposition'],
    ['lit', 'englishLiteratureAndComposition'],
    ['gov', 'usGovernmentPolitics'],
    ['comp gov', 'comparativeGovernment'],
    ['euro', 'europeanHistory'],
    ['world', 'worldHistory'],
    ['2-d art', 'studioArt2D'],
    ['espanol', 'spanishLanguage'],
    // typos
    ['biolgy', 'biology'],
    ['phsyics 2', 'physics2'],
    ['chemestry', 'chemistry'],
    ['statistcs', 'statistics'],
    ['macroeconomcs', 'macroeconomics'],
    ['psycology', 'psychology'],
  ])('%s → %s', (q, id) => {
    expect(top(q)).toBe(id);
  });

  it('broad words find every related class', () => {
    expect(ids('comp sci')).toEqual(expect.arrayContaining(['computerScienceA', 'computerSciencePrinciples']));
    expect(ids('history')).toEqual(expect.arrayContaining(['usHistory', 'worldHistory', 'europeanHistory', 'artHistory']));
    expect(ids('calc')).toEqual(expect.arrayContaining(['calculusAB', 'calculusBC', 'precalculus']));
  });

  it('keeps unrelated subjects out', () => {
    expect(ids('csa')).toEqual(['computerScienceA']);
    expect(ids('physics 1')).not.toContain('physicsC_Mechanics');
    expect(ids('chem')).not.toContain('biology');
    expect(ids('zzzz')).toEqual([]);
    expect(ids('apes')).toEqual(['environmentalScience']);
    expect(ids('lit')).not.toContain('usGovernmentPolitics');
  });

  it('an empty query returns the list as it was', () => {
    expect(searchSubjects('  ', SUBJECTS)).toBe(SUBJECTS);
  });

  it('every subject is found by its own full name, first', () => {
    for (const s of SUBJECTS) expect(top(s.name)).toBe(s.id);
  });

  it('normalizes punctuation and accents', () => {
    expect(normalize('AP U.S. History')).toBe('ap u s history');
    expect(normalize('Español & Más')).toBe('espanol and mas');
  });

  describe('any list (decks, pages, timeline)', () => {
    const decks = [
      { title: 'Unit 3 vocab', subject: 'AP U.S. History' },
      { title: 'Cell organelles', subject: 'AP Biology', description: 'membranes and mitochondria' },
      { title: 'Java loops', subject: 'AP Computer Science A' },
    ];
    const titles = (q) => searchItems(q, decks, (d) => [d.title, d.subject, d.description]).map((d) => d.title);

    it('finds a deck by its subject nickname', () => {
      expect(titles('apush')).toEqual(['Unit 3 vocab']);
      expect(titles('csa')).toEqual(['Java loops']);
    });
    it('forgives typos in the name, not in other fields', () => {
      expect(titles('organels')).toEqual(['Cell organelles']);
      expect(titles('mitochondria')).toEqual(['Cell organelles']);
      expect(titles('mitokondria')).toEqual([]);
    });
    it('ranks a name match above a match in other text', () => {
      const pages = [{ name: 'Practice', keywords: 'grader' }, { name: 'Grader', keywords: 'frq' }];
      expect(searchItems('grader', pages, (p) => [p.name, p.keywords]).map((p) => p.name)).toEqual(['Grader', 'Practice']);
    });
    it('matchesSearch filters without reordering', () => {
      expect(matchesSearch('', 'anything')).toBe(true);
      expect(matchesSearch('treaty versailes', 'Treaty of Versailles signed')).toBe(true);
      expect(matchesSearch('napoleon', 'Treaty of Versailles signed')).toBe(false);
    });
  });
});

describe('classColor', () => {
  const color = (key) => getSubjectColor(key).accent;
  it.each([
    ['AP Calculus AB', 'calculusAB'],
    ["AP US Gov't & Politics B", 'usGovernmentPolitics'],
    ['AP Government', 'usGovernmentPolitics'],
    ['AP® Lang/Comp B', 'englishLanguageAndComposition'],
    ['AP Comp Sci A', 'computerScienceA'],
    ['AP Biology A', 'biology'],
    ['APUSH', 'usHistory'],
  ])('%s', (name, key) => expect(classColor(name)).toBe(color(key)));
  it.each([['Concert Band'], [''], [undefined], ['AP Study Hall']])('no color for %s', (name) => expect(classColor(name)).toBeNull());
  it('gives Calculus AB and US Gov different colors', () => expect(color('calculusAB')).not.toBe(color('usGovernmentPolitics')));
});
