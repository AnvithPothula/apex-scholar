import { rehypeMathPunctuation, rehypeWordForms } from './katexOptions';

const span = (className, ...children) => ({ type: 'element', tagName: 'span', properties: { className: [className] }, children });
const text = (value) => ({ type: 'text', value });
const math = () => span('katex', span('katex-html', span('base', text('x')), span('base', text('y'))));
const flat = (n) => n.value ?? n.children.map(flat).join('');

test('punctuation after inline maths joins its last box, and nothing else moves', () => {
  const p = { type: 'element', tagName: 'p', children: [text('at '), math(), text(': then '), math(), text('-axis, '), math(), text('.')] };
  rehypeMathPunctuation()({ type: 'root', children: [p] });
  expect(flat(p.children[1].children[0].children[1])).toBe('y:');
  expect(flat(p.children[3])).toBe('xy');
  expect(flat(p.children[5])).toBe('xy.');
  expect(flat(p)).toBe('at xy: then xy-axis, xy.');
});

test('rehypeWordForms keeps a suffix with its hyphen and leaves Chinese and Japanese upright', () => {
  const t = (value) => ({ type: 'text', value });
  const el = (tagName, ...children) => ({ type: 'element', tagName, properties: {}, children });
  const p = el('p', t('-ment, -tion, un-, well-known, 5 - x, -3'), el('code', t('ls -la')), el('em', el('strong', t('因为')), t('他们')), el('em', t('car')));
  rehypeWordForms()({ type: 'root', children: [p] });
  expect(p.children[0].value).toBe('-\u2060ment, -\u2060tion, un-, well-known, 5 - x, -3');
  expect(p.children[1].children[0].value).toBe('ls -la');
  expect(p.children[2].properties.className).toEqual(['not-italic']);
  expect(p.children[3].properties.className).toBeUndefined();
});
