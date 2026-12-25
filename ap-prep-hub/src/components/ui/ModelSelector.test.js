import { getModelLabel } from './ModelSelector';

describe('getModelLabel', () => {
  it('gives the friendly name for a listed model', () => {
    expect(getModelLabel('anthropic/claude-sonnet-5-5')).toBe('Claude Sonnet 5.5');
    expect(getModelLabel('gemini-2.0-flash')).toBe('Standard');
  });

  it('names the models the picker never lists from their id', () => {
    // The proxy's fallback chain serves models that are not in the dropdown.
    // Naming the true model beats showing a wrong friendly name.
    expect(getModelLabel('models/gemini-2.5-flash-lite')).toBe('Gemini 2.5 Flash Lite');
    expect(getModelLabel('google/gemini-2.0-flash-exp')).toBe('Gemini 2.0 Flash');
    expect(getModelLabel('gemma-4-26b-a4b-it')).toBe('Gemma 4 26b');
  });

  it('returns null for no model so callers render nothing', () => {
    expect(getModelLabel(null)).toBeNull();
    expect(getModelLabel('')).toBeNull();
  });
});
