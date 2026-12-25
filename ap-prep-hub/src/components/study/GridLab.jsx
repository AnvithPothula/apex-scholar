import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, usePlay } from './plot';
import { CodePane } from './MemoryLab';

// The order in which nested loops visit a 2D array, AP CSA 4.12–4.13. Original to Apex.
export const GRID = [[3, 8, 1, 6], [7, 2, 9, 4], [5, 0, 6, 2]];
export const ORDERS = [{ id: 'row', label: 'Row by row' }, { id: 'col', label: 'Column by column' }, { id: 'one-row', label: 'One row' }, { id: 'one-col', label: 'One column' }];

const CODE = {
  row: ['for (int r = 0; r < grid.length; r++)', '{', '  for (int c = 0; c < grid[0].length; c++)', '  {', '    sum += grid[r][c];', '  }', '}'],
  col: ['for (int c = 0; c < grid[0].length; c++)', '{', '  for (int r = 0; r < grid.length; r++)', '  {', '    sum += grid[r][c];', '  }', '}'],
  'one-row': ['int r = 1;', 'for (int c = 0; c < grid[0].length; c++)', '{', '  sum += grid[r][c];', '}'],
  'one-col': ['int c = 1;', 'for (int r = 0; r < grid.length; r++)', '{', '  sum += grid[r][c];', '}'],
};
const NOTE = {
  row: 'The column index changes fastest. This is row-major order.',
  col: 'The row index changes fastest. This is column-major order.',
  'one-row': 'The row stays fixed, so one loop over the columns is enough.',
  'one-col': 'The column stays fixed, so one loop over the rows is enough.',
};

/** The [r, c] pairs in the order the loops visit them. Exported for tests. */
export function visits(id, grid = GRID) {
  const rows = grid.map((_, r) => r);
  const cols = grid[0].map((_, c) => c);
  if (id === 'one-row') return cols.map((c) => [1, c]);
  if (id === 'one-col') return rows.map((r) => [r, 1]);
  return id === 'col' ? cols.flatMap((c) => rows.map((r) => [r, c])) : rows.flatMap((r) => cols.map((c) => [r, c]));
}

export default function GridLab({ preset = 'row' }) {
  const [id, setId] = useState(ORDERS.some((o) => o.id === preset) ? preset : 'row');
  const [k, setK] = useState(1);
  const path = visits(id);
  const run = usePlay(k, setK, { min: 1, max: path.length, seconds: path.length * 0.6 });
  const n = Math.min(path.length, Math.max(1, Math.floor(k)));
  const [r, c] = path[n - 1];
  const seen = path.slice(0, n).map(([a, b]) => GRID[a][b]);
  const order = (a, b) => path.findIndex(([x, y]) => x === a && y === b);
  return (
    <SimCard title="Traversing a 2D array">
      <Picker label="Order" list={ORDERS} id={id} onPick={(v) => { run.stop(); setId(v); setK(1); }} />
      <CodePane code={CODE[id]} line={CODE[id].findIndex((t) => t.includes('sum +='))} />
      <table className="mx-auto mt-3 border-separate" style={{ borderSpacing: 4 }}>
        <thead><tr><td />{GRID[0].map((_, b) => <th key={b} scope="col" className={`text-caption font-normal ${b === c ? 'text-primary-400' : 'text-content-muted'}`}>c = {b}</th>)}</tr></thead>
        <tbody>
          {GRID.map((row, a) => (
            <tr key={a}>
              <th scope="row" className={`text-caption font-normal pr-1 whitespace-nowrap ${a === r ? 'text-primary-400' : 'text-content-muted'}`}>r = {a}</th>
              {row.map((v, b) => {
                const o = order(a, b);
                const now = a === r && b === c;
                const been = o !== -1 && o < n;
                return (
                  <td key={b} className={`relative w-12 h-12 text-center rounded border font-mono text-body ${now ? 'bg-primary-500 border-primary-500 text-base-950 font-semibold' : been ? 'bg-primary-900/60 border-primary-500/60 text-content-primary' : 'border-border-strong text-content-secondary'}`}>
                    {v}
                    {been && !now && <span className="absolute top-0 left-1 text-caption text-primary-400">{o + 1}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <Slider label="Elements visited" value={n} text={`${n} of ${path.length}`} play={run} min={1} max={path.length} step={1} onChange={(v) => { run.stop(); setK(v); }} />
      <Readout playing={run.playing} rows={[['Now at', `grid[${r}][${c}] = ${GRID[r][c]}`], ['Order so far', seen.join(' ')], ['sum', seen.reduce((x, y) => x + y, 0)]]}>
        <p>{NOTE[id]}</p>
      </Readout>
    </SimCard>
  );
}
