import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { LABS } from './labs';
import { LAB_COMPONENTS } from './LabWidget';

global.IS_REACT_ACT_ENVIRONMENT = true;

// Unit tests of a sim's math can pass while the component itself throws, so draw every one.
const cases = Object.entries(LABS).flatMap(([id, lab]) => [undefined, ...(lab.presets || [])].map((preset) => [id, preset]));

test.each(cases)('%s (preset %s) draws with no NaN and no error', async (id, preset) => {
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
  const Lab = LAB_COMPONENTS[id];
  const el = document.createElement('div');
  const root = createRoot(el);
  // eslint-disable-next-line testing-library/no-unnecessary-act -- React's own act; there is no testing-library here
  await act(async () => { root.render(<Suspense fallback="loading">{preset ? <Lab preset={preset} /> : <Lab />}</Suspense>); });
  for (let i = 0; i < 20 && el.textContent === 'loading'; i++) {
    // eslint-disable-next-line no-await-in-loop, testing-library/no-unnecessary-act -- waiting for the lazy import
    await act(async () => { await new Promise((r) => setTimeout(r, 5)); });
  }
  expect(el.textContent).not.toBe('loading');
  expect(el.innerHTML.length).toBeGreaterThan(200);
  // "undefined" is a fair word in a math readout; in an attribute it is a bug.
  expect(el.innerHTML.match(/.{0,60}(NaN|Infinity|="[^"]*undefined).{0,40}/g)).toBeNull();
  expect(spy.mock.calls.map((c) => String(c[0]).slice(0, 200))).toEqual([]);
  await act(async () => root.unmount());
  spy.mockRestore();
});
