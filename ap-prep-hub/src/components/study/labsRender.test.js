import fs from 'fs';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { LABS } from '../tutors/labs';

// Every sim the tutors can open, at every preset: a crash here is a crashed
// study pack page. The file for each comes from LabWidget's lazy imports.
const source = fs.readFileSync(path.join(__dirname, '../tutors/LabWidget.jsx'), 'utf8');
const files = Object.fromEntries([...source.matchAll(/'?([\w-]+)'?: lazy\(\(\) => import\('\.\.\/study\/(\w+)'\)\)/g)].map((m) => [m[1], m[2]]));

test.each(Object.entries(LABS).flatMap(([id, lab]) => (lab.presets || [undefined]).map((preset) => [id, preset])))('%s renders (%s)', (id, preset) => {
  expect(files[id]).toBeTruthy();
  const Lab = require(`./${files[id]}`).default; // eslint-disable-line global-require
  expect(renderToString(<Lab {...(preset && { preset })} />).length).toBeGreaterThan(500);
});
