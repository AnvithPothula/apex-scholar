import fs from 'fs';
import path from 'path';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import LaTeXRenderer from '../LaTeXRenderer';
import { exact, plain, rich, tex } from './plot';

// Every sim that writes formulas with tex`…`: press each button and drag each
// slider to its ends. A typo shows as red KaTeX source or a stray backslash.
const files = fs.readdirSync(__dirname).filter((f) => /\.jsx$/.test(f) && f !== 'plot.jsx' && /\btex`/.test(fs.readFileSync(path.join(__dirname, f), 'utf8')));

global.IS_REACT_ACT_ENVIRONMENT = true;
let box;
let root;
const show = (el) => act(() => { root.render(el); }); // eslint-disable-line testing-library/no-unnecessary-act
const all = (sel) => [...box.querySelectorAll(sel)];
const drag = (el, v) => act(() => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
});

beforeEach(async () => {
  box = document.body.appendChild(document.createElement('div'));
  root = createRoot(box);
  // KaTeX loads on demand: wait for it once, so the sims below start typeset.
  show(<LaTeXRenderer content="$x$" />);
  for (let i = 0; i < 200 && !all('.katex').length; i++) await act(() => new Promise((r) => { setTimeout(r, 10); })); // eslint-disable-line no-await-in-loop
});
afterEach(() => { act(() => root.unmount()); box.remove(); });

const check = (when) => {
  expect([when, all('.katex-error').map((e) => e.textContent)]).toEqual([when, []]);
  const text = box.cloneNode(true);
  text.querySelectorAll('.katex').forEach((e) => e.remove());
  const aria = all('[aria-label]').map((e) => `${e.getAttribute('aria-label')} ${e.getAttribute('aria-valuetext') || ''}`).join('\n');
  expect([when, `${text.textContent}\n${aria}`.match(/.{0,20}(?:[\\{}]|\[object|NaN).{0,20}/g)]).toEqual([when, null]);
};

test('finds the sims', () => expect(files.length).toBeGreaterThan(30));

test.each(files)('%s typesets every formula', (file) => {
  const Lab = require(`./${file}`).default; // eslint-disable-line global-require
  show(<Lab />);
  expect(all('.katex').length).toBeGreaterThan(0);
  check('at first');
  const sweep = (where) => {
    all('input[type="range"]').forEach((_, i) => ['min', 'max'].forEach((end) => {
      const el = all('input[type="range"]')[i];
      if (!el) return;
      drag(el, el.getAttribute(end));
      check(`${where}, slider ${i} at ${end}`);
    }));
  };
  sweep('at first');
  for (let i = 0; i < all('button').length; i++) {
    const b = all('button')[i];
    if (!/^(Play|Pause)/.test(b.getAttribute('aria-label') || '')) {
      const name = `button ${i}`;
      act(() => b.click());
      check(name);
      if (b.getAttribute('role') === 'radio') sweep(name);
    }
  }
});

test('money is not maths, and labels read as plain text', () => {
  expect(rich('$5 and $6')).toBe('$5 and $6');
  expect(plain('$5 and $6')).toBe('$5 and $6');
  expect(plain(tex`Slope \(\frac{x^2 - 4}{x - 2}\)`)).toBe('Slope (x² - 4)/(x - 2)');
  expect(plain(tex`\(\frac{(-1)^{n+1}}{\sqrt[3]{x^2}}\)`)).toBe('(-1)ⁿ⁺¹/∛(x²)');
  expect(['0', '3π/2', '−√3/2', '√3', 'π'].map(exact)).toEqual(['0', '\\frac{3\\pi}{2}', '−\\frac{\\sqrt{3}}{2}', '\\sqrt{3}', '\\pi']);
});
