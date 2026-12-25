import React, { useState } from 'react';
import { Legend, Picker, SimCard } from './plot';

const FILL = ['fill-accent-500', 'fill-success-500', 'fill-warning-500', 'fill-error-500'];
const CHIP = ['bg-accent-500', 'bg-success-500', 'bg-warning-500', 'bg-error-500'];
const CHARTS = [{ id: 'bar', label: 'Bar' }, { id: 'stacked', label: 'Stacked bar' }, { id: 'line', label: 'Line' }, { id: 'pie', label: 'Pie' }];

// verdicts: [does it answer the question (2 best, 1 partly, 0 no), why]
export const QUESTIONS = {
  compare: {
    label: 'Which shop earned most?', unit: 'Revenue, thousands of dollars', names: ['Bean', 'Drip', 'Perk', 'Roast'], values: [310, 290, 180, 240],
    verdicts: {
      bar: [2, 'Bars start from the same line, so you can compare four separate shops at a glance.'],
      stacked: [0, 'Stacking the shops shows their total. Pieces that start at different heights are hard to compare.'],
      line: [0, 'A line suggests change from one point to the next. These are four separate shops, not a trend.'],
      pie: [1, 'It shows each shop\'s share, but Bean and Drip look almost the same size.'],
    },
  },
  trend: {
    label: 'Are we gaining customers?', unit: 'Customers', names: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'], values: [400, 360, 450, 560, 640, 760, 900],
    verdicts: {
      bar: [1, 'Bars let you compare one year with another. A line makes the direction of the trend easier to see.'],
      stacked: [0, 'Adding up the customers of different years gives a total that means nothing.'],
      line: [2, 'Time runs along the bottom, and the slope shows how fast the number is rising or falling.'],
      pie: [0, 'Years aren\'t parts of one whole, so the slices mean nothing.'],
    },
  },
  share: {
    label: 'Who holds what share?', unit: 'Percent of the market', names: ['Bean', 'Drip', 'Perk', 'Roast'], values: [45, 30, 15, 10],
    verdicts: {
      bar: [1, 'You can compare the rivals, but nothing shows that they add up to the whole market.'],
      stacked: [1, 'One full bar does show the whole market. A pie chart is the more common way to show it.'],
      line: [0, 'There is no order or time between rivals, so the line has no meaning.'],
      pie: [2, 'The circle is the whole market, and each slice is one business\'s part of it.'],
    },
  },
  lines: {
    label: 'Which products are growing?', unit: 'Revenue, thousands of dollars', names: ['2022', '2023', '2024', '2025'], parts: ['Drinks', 'Food', 'Beans'],
    values: [[80, 30, 10], [85, 45, 15], [88, 62, 22], [90, 85, 30]],
    verdicts: {
      bar: [1, 'You can see the total grow each year, but not which product caused it.'],
      stacked: [2, 'Each bar shows the year\'s total and how much came from each product line.'],
      line: [1, 'You can see the trend in the total, but not which product caused it.'],
      pie: [0, 'One pie shows the mix for 2025 only, so you can\'t see any growth.'],
    },
  },
};
const WORDS = ['No', 'Partly', 'Yes, this is the usual choice'];
const total = (v) => (Array.isArray(v) ? v.reduce((a, b) => a + b, 0) : v);

const W = 320;
const H = 190;
function Drawing({ q, chart }) {
  const many = !q.parts && q.names.length > 4; // too many slices for a legend: write the name on each
  if (chart === 'pie') {
    const values = q.parts ? q.values[q.values.length - 1] : q.values;
    const sum = total(values);
    const at = (f) => `${(100 + 85 * Math.sin(2 * Math.PI * f)).toFixed(1)},${(95 - 85 * Math.cos(2 * Math.PI * f)).toFixed(1)}`;
    let from = 0;
    return (
      <g transform="translate(60 0)">{values.map((v, i) => {
        const to = from + v / sum;
        const mid = (from + to) / 2;
        const d = `M100,95L${at(from)}A85,85 0 ${to - from > 0.5 ? 1 : 0} 1 ${at(to)}Z`;
        from = to;
        return (
          <g key={i}>
            <path d={d} strokeWidth="1.5" className={`${FILL[i % 4]} stroke-base-850`} />
            <text x={100 + 58 * Math.sin(2 * Math.PI * mid)} y={99 - 58 * Math.cos(2 * Math.PI * mid)} textAnchor="middle" fontSize="12" className="fill-base-950 font-semibold">{many ? q.names[i] : v}</text>
          </g>
        );
      })}</g>
    );
  }
  // One stack per name, or a single stack of everything when the data has no parts.
  const single = chart === 'stacked' && !q.parts;
  const stacks = single ? [q.values] : q.values.map((v) => (chart === 'stacked' ? v : [total(v)]));
  const top = Math.max(...stacks.map(total)) * 1.12;
  const Y = (v) => H - 20 - (v / top) * (H - 26);
  const step = W / stacks.length;
  const bar = Math.min(44, step * 0.7);
  const X = (i) => step * (i + 0.5);
  return (
    <g>
      <line x1="0" x2={W} y1={H - 20} y2={H - 20} className="stroke-content-muted" />
      {chart === 'line' && <polyline points={stacks.map((s, i) => `${X(i)},${Y(s[0])}`).join(' ')} fill="none" strokeWidth="2.5" className="stroke-accent-400" />}
      {stacks.map((s, i) => {
        let base = 0;
        return (
          <g key={i}>
            {s.map((v, j) => {
              const y = Y(base + v);
              const h = Y(base) - y;
              base += v;
              if (chart === 'line') return <circle key={j} cx={X(i)} cy={y} r="4" className="fill-accent-400" />;
              return (
                <g key={j}>
                  <rect x={X(i) - bar / 2} y={y} width={bar} height={h} strokeWidth="1" className={`${chart === 'stacked' ? FILL[j % 4] : FILL[0]} stroke-base-850`} />
                  {chart === 'stacked' && h > 14 && <text x={X(i)} y={y + h / 2 + 4} textAnchor="middle" fontSize="12" className="fill-base-950 font-semibold">{many ? `${q.names[j]}: ${v}` : v}</text>}
                </g>
              );
            })}
            {chart !== 'stacked' && <text x={X(i)} y={Y(s[0]) - 7} textAnchor="middle" fontSize="12" className="fill-content-primary">{s[0]}</text>}
            <text x={X(i)} y={H - 5} textAnchor="middle" fontSize="12" className="fill-content-secondary">{single ? 'All together' : q.names[i]}</text>
          </g>
        );
      })}
    </g>
  );
}

/** Draw the same data four ways and see which chart answers the question. */
export default function ChartLab() {
  const [ask, setAsk] = useState('compare');
  const [chart, setChart] = useState('pie');
  const q = QUESTIONS[ask];
  const [score, why] = q.verdicts[chart];
  const named = chart === 'stacked' || chart === 'pie';
  const seven = !q.parts && q.names.length > 4;
  return (
    <SimCard title="Pick the right chart">
      <Picker label="Question" list={Object.entries(QUESTIONS).map(([id, x]) => ({ id, label: x.label }))} id={ask} onPick={setAsk} />
      <Picker label="Chart" list={CHARTS} id={chart} onPick={setChart} />
      <p className="text-caption text-content-muted mb-2">{q.unit}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img" aria-label={`${CHARTS.find((c) => c.id === chart).label} chart. ${q.names.map((n, i) => `${n}: ${total(q.values[i])}`).join(', ')}.`}>
        <Drawing q={q} chart={chart} />
      </svg>
      {named && !seven && <Legend items={(q.parts || q.names).map((n, i) => [CHIP[i % 4], n])} />}
      <div className="rounded bg-base-800 p-3 mt-3 text-body-sm" aria-live="polite">
        <p className="text-content-primary font-semibold">Does this chart answer the question? <span className={['text-error-400', 'text-warning-400', 'text-success-400'][score]}>{WORDS[score]}.</span></p>
        <p className="text-content-secondary mt-1">{why}</p>
      </div>
    </SimCard>
  );
}
