import { studyKey } from './studyKeys';

const key = (k, extra = {}) => ({ key: k, target: { tagName: 'BODY' }, ...extra });

describe('studyKey', () => {
  it('flips with Space or Enter only while the answer is hidden', () => {
    expect(studyKey(key(' '), false)).toBe('flip');
    expect(studyKey(key('Enter'), false)).toBe('flip');
    expect(studyKey(key(' '), true)).toBeNull();
  });

  it('rates and moves only once the answer shows', () => {
    expect(studyKey(key('1'), false)).toBeNull();
    expect(studyKey(key('1'), true)).toBe('miss');
    expect(studyKey(key('2'), true)).toBe('hit');
    expect(studyKey(key('ArrowLeft'), true)).toBe('prev');
    expect(studyKey(key('ArrowRight'), true)).toBe('next');
  });

  it('exits with Escape either way', () => {
    expect(studyKey(key('Escape'), false)).toBe('exit');
    expect(studyKey(key('Escape'), true)).toBe('exit');
  });

  it('leaves fields, focused buttons, modifiers and key repeat alone', () => {
    expect(studyKey(key('1', { target: { tagName: 'INPUT' } }), true)).toBeNull();
    expect(studyKey(key(' ', { target: { tagName: 'BUTTON' } }), false)).toBeNull();
    expect(studyKey(key('2', { metaKey: true }), true)).toBeNull();
    expect(studyKey(key('2', { repeat: true }), true)).toBeNull();
  });
});
