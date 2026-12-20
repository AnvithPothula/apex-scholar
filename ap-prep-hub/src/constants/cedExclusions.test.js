import { cedExclusionsFor, EXCLUDED_COURSES } from './cedExclusions';
import { subjectName } from './subjects';
import { buildBatchMcqPrompt } from '../services/ai/mcqGenerator';

describe('cedExclusionsFor', () => {
  it('keys every list by a real course name, so it is never silently skipped', () => {
    for (const name of EXCLUDED_COURSES) expect(subjectName(name)).toBe(name);
  });

  it('resolves internal ids and leaves courses without statements out', () => {
    expect(cedExclusionsFor('biology')).toMatch(/Vmax/);
    expect(cedExclusionsFor('AP Biology')).toMatch(/OUT OF SCOPE/);
    expect(cedExclusionsFor('AP United States History')).toBe('');
  });

  it('reaches the batch MCQ prompt', () => {
    expect(buildBatchMcqPrompt({ subjectName: 'AP Chemistry', sourceText: 'x' })).toMatch(/Lewis acid-base/);
  });
});
