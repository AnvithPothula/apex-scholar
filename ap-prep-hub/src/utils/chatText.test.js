import { plainText, previewText, titleFromMessage, isDefaultName } from './chatText';

test('previews drop LaTeX and the old greeting', () => {
  expect(previewText('Calculate the water potential of a $0.2\\,\\text{M}$...')).toBe('Calculate the water potential of a 0.2…');
  expect(previewText("Hello! I'm your specialized AI tutor for AP Biology. I'm here")).toBe('');
  expect(plainText('**The Krebs cycle** makes $\\text{CO}_2$')).toBe('The Krebs cycle makes CO2');
});

test('sidebar previews', () => {
  const { lastMessageFor, chatPreview } = require('./chatText'); // eslint-disable-line global-require
  expect(lastMessageFor('```apex-chart\n{"a":1}\n```')).toBe('A visual');
  expect(chatPreview({ name: 'Cells', lastMessage: 'Choice B is incorrect because enzymes do not chang...' })).toBe('Choice B is incorrect because enzymes do not…');
  expect(chatPreview({ name: 'Cells', lastMessage: '```apex-steps\n{"title": "Long...' })).toBe('A visual or code example');
  expect(chatPreview({ name: 'Cells', lastMessage: '' })).toBe('No answer yet');
  expect(chatPreview({ name: 'AP Biology - Session 3', lastMessage: '' })).toBe('No messages yet');
});

test('titles come from the first question', () => {
  expect(titleFromMessage('Can you explain the Krebs cycle?')).toBe('Explain the Krebs cycle');
  expect(titleFromMessage('hey, what is $\\text{pH}$')).toBe('What is pH');
  expect(titleFromMessage('   ', 'AP Biology chat')).toBe('AP Biology chat');
  expect(titleFromMessage('a'.repeat(30) + ' ' + 'b'.repeat(30))).toBe(`${'A'}${'a'.repeat(29)}…`);
});

test('recognizes auto-generated names only', () => {
  expect(isDefaultName('AP Biology - Session 12')).toBe(true);
  expect(isDefaultName('Krebs cycle')).toBe(false);
});

test('a streaming answer holds back an unfinished block', () => {
  const { streamingView } = require('./chatText'); // eslint-disable-line global-require
  expect(streamingView('Intro\n```apex-chart\n{"title": "GD')).toEqual({ text: 'Intro', pendingBlock: 'apex-chart' });
  expect(streamingView('Intro\n```js\nx\n```\nMore')).toEqual({ text: 'Intro\n```js\nx\n```\nMore', pendingBlock: null });
});

describe('suggestSubject', () => {
  const { suggestSubject } = require('./chatText');
  it('matches keywords at word starts, not inside other words', () => {
    expect(suggestSubject('AP Physics 1', 'That was excellent, thanks')).toBeNull();
    expect(suggestSubject('AP Physics 1', 'How do I query a database?')).toBeNull();
    expect(suggestSubject('AP Physics 1', 'What do cells use ATP for?')).toBe('Biology');
  });
  it('stays quiet when a keyword belongs to the current course', () => {
    expect(suggestSubject('AP Biology', 'cell membrane')).toBeNull();
  });
});
