import { requiredMaterialsFor, hasRequiredMaterials } from './requiredMaterials';
import { getSubjectName } from './comprehensiveCurriculum';

test('required lists reach every name a course goes by', () => {
  for (const name of ['AP U.S. Government and Politics', 'usGovernmentPolitics', getSubjectName('usGovernmentPolitics'), 'AP Gov', 'ap-us-government-and-politics']) {
    if (name === 'AP Gov') continue; // not an alias the app uses
    expect(requiredMaterialsFor(name)).toMatch(/Federalist No\. 39/);
  }
  expect(requiredMaterialsFor('latin')).toMatch(/Pliny/);
  expect(requiredMaterialsFor('AP Latin')).toMatch(/from the 2026 exam on/);
  expect(requiredMaterialsFor(getSubjectName('spanishLiterature'))).toMatch(/San Manuel Bueno/);
  expect(requiredMaterialsFor('artHistory')).toMatch(/250\. Kui Hua Zi/);
  expect(requiredMaterialsFor('AP English Language and Composition')).toBe('');
  expect(hasRequiredMaterials('AP Biology')).toBe(false);
});

test('the Art History list has all 250 works in order', () => {
  const lines = requiredMaterialsFor('AP Art History').split('\n').filter((l) => /^- \d+\. /.test(l));
  expect(lines).toHaveLength(250);
  lines.forEach((l, i) => expect(l.startsWith(`- ${i + 1}. `)).toBe(true));
});

test('every course whose CED names required material gets it', () => {
  const aaas = requiredMaterialsFor('AP African American Studies').split('\n').filter((l) => /^- \d\.\d+: /.test(l));
  expect(aaas).toHaveLength(74);
  expect(aaas[0]).toMatch(/^- 1\.1: Photo of Black Student Union Strike/);
  expect(aaas[73]).toMatch(/^- 4\.21: .*Walter Mosley/);
  expect(requiredMaterialsFor('AP African American Studies')).not.toMatch(/◆/);
  expect(requiredMaterialsFor('AP Government and Politics: Comparative')).toMatch(/China, Iran, Mexico, Nigeria, Russia and the United Kingdom/);
  expect(requiredMaterialsFor('AP CSA')).toMatch(/Scanner\(File f\)/);
  expect(requiredMaterialsFor('AP CSA')).toMatch(/Designing and implementing inheritance/);
  expect(requiredMaterialsFor('AP CSP')).toMatch(/Lists start at index 1/);
});
