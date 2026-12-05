import { TEST_CONFIGURATIONS } from './testConfigurations';
import { AP_SCORE_MODELS } from './apScoreModels';

// Practice tests are text-only, so these practise only the reading MCQs and
// written tasks; their counts differ from the full exam on purpose.
const AUDIO_TRIMMED = /Language and Culture|Spanish Literature|Music Theory/;

const section = (cfg, id) => cfg.sections.find((s) => s.id === id);

describe('TEST_CONFIGURATIONS', () => {
  const courses = Object.entries(TEST_CONFIGURATIONS);

  it.each(courses.filter(([name]) => !AUDIO_TRIMMED.test(name) && AP_SCORE_MODELS[name]))(
    '%s has as many MCQs as the exam (score model)',
    (name, cfg) => {
      const mcq = AP_SCORE_MODELS[name].sections.find((s) => s.id === 'mcq');
      expect(section(cfg, 'mcq').questions).toBe(mcq.maxRaw);
    },
  );

  it.each(courses)('%s full test adds up its sections', (name, cfg) => {
    const full = section(cfg, 'full');
    const parts = cfg.sections.filter((s) => s.id !== 'full');
    expect(full.questions).toBe(parts.reduce((n, s) => n + s.questions, 0));
    expect(full.time).toBe(parts.reduce((n, s) => n + s.time, 0));
  });
});
