/* eslint-disable testing-library/no-unnecessary-act -- root.render is react-dom's, not Testing Library's render */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import CodeBlock, { codeLines } from './CodeBlock';

it('keeps every line and its indentation, for a hanging indent when phones wrap', () => {
  expect(codeLines('for (int i = 0; i < 3; i++)\n{\n  x++;\n\tdone();\n}\n')).toEqual([
    { text: 'for (int i = 0; i < 3; i++)', indent: 0 },
    { text: '{', indent: 0 },
    { text: '  x++;', indent: 2 },
    { text: '\tdone();', indent: 4 },
    { text: '}', indent: 0 },
  ]);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  act(() => root.render(<CodeBlock language="java" code={'if (a)\n  b();'} />));
  const lines = container.querySelectorAll('code > span');
  expect([...lines].map((l) => l.textContent)).toEqual(['if (a)', '  b();']);
  expect(lines[1].style.paddingLeft).toBe('4ch');
  expect(container.querySelector('code').textContent).toBe('if (a)  b();');
});
