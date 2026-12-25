import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn } from './plot';

// Voting by order or by head at the Estates-General, AP European History 5.4 (KC-2.1.IV.A). Original to Apex.
// Deputies are rounded to 300, 300 and 600; counts differ by source (one gives 303, 282 and 578).
export const SIZE = { clergy: 300, nobles: 300, third: 600 };
const MODES = [{ id: 'order', label: 'One vote for each estate' }, { id: 'head', label: 'One vote for each deputy' }];

/** Votes on a plan to tax everyone, when this many clergy and nobles side with the Third Estate. Exported for tests. */
export function tally(mode, clergy, nobles) {
  const yes = mode === 'head' ? SIZE.third + clergy + nobles : 1 + (clergy > SIZE.clergy / 2) + (nobles > SIZE.nobles / 2);
  const no = (mode === 'head' ? SIZE.clergy + SIZE.nobles + SIZE.third : 3) - yes;
  return { yes, no, passes: yes > no };
}

const START = { clergy: 0, nobles: 0 };
const JUNE = { clergy: 155, nobles: 47 };

export default function EstatesLab() {
  const [mode, setMode] = useState('order');
  const [side, setSide] = useState(START);
  const { clergy, nobles } = side;
  const r = tally(mode, clergy, nobles);
  const is = (s) => s.clergy === clergy && s.nobles === nobles;
  const rows = [['Clergy', clergy, SIZE.clergy], ['Nobles', nobles, SIZE.nobles], ['Third Estate', SIZE.third, SIZE.third]];
  return (
    <SimCard title="Who wins the vote in 1789?">
      <p className="mb-2 text-body-sm text-content-secondary">The plan: clergy and nobles must pay the same taxes as everyone else.</p>
      <Picker label="How are votes counted?" list={MODES} id={mode} onPick={setMode} />
      <Slider label="Clergy who vote yes" value={clergy} text={`${clergy} of 300`} onChange={(v) => setSide((s) => ({ ...s, clergy: v }))} min={0} max={300} step={1} />
      <Slider label="Nobles who vote yes" value={nobles} text={`${nobles} of 300`} onChange={(v) => setSide((s) => ({ ...s, nobles: v }))} min={0} max={300} step={1} />
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" className={btn(is(START))} onClick={() => setSide(START)}>Nobody changes sides</button>
        <button type="button" className={btn(is(JUNE))} onClick={() => setSide(JUNE)}>About June 25, 1789</button>
      </div>
      <svg viewBox="0 0 320 150" className="mx-auto block w-full max-w-lg" role="img" aria-label={`${r.yes} yes, ${r.no} no. The plan ${r.passes ? 'passes' : 'fails'}.`}>
        {rows.map(([name, yes, size], i) => {
          const y = 18 + i * 48;
          const w = size * 0.42;
          const vote = yes > size / 2;
          return (
            <g key={name}>
              <text x="4" y={y - 5} className="fill-content-secondary text-[12px]">{name}: {size}</text>
              <rect x="4" y={y} width={w} height="22" className="fill-error-500" />
              <rect x="4" y={y} width={yes * 0.42} height="22" className="fill-success-500" />
              {mode === 'order' && <text x="316" y={y + 16} textAnchor="end" className={`${vote ? 'fill-success-400' : 'fill-error-400'} text-[12px] font-semibold`}>{vote ? '1 yes' : '1 no'}</text>}
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-success-500', 'Yes'], ['bg-error-500', 'No']]} />
      <Readout rows={[['Yes', r.yes.toLocaleString()], ['No', r.no.toLocaleString()], ['The plan', r.passes ? 'passes' : r.yes === r.no ? 'fails, because it is a tie' : 'fails']]}>
        <p>{mode === 'order'
          ? r.passes ? 'The Third Estate can win, but only if more than half of the clergy or of the nobles vote with it.' : 'Half of the deputies are on one side and still lose. Two small estates outvote the one that stands for about 98% of the people.'
          : r.passes ? 'With one vote for each deputy, the Third Estate needs only one person from the other estates to win.' : 'Now the sides are equal. Move one priest or one noble to the other side.'}</p>
        <p className="mt-2">{is(JUNE) ? 'On June 19 a narrow majority of the clergy voted to join the Third Estate. Many were poor parish priests. On June 25, 47 nobles joined too.' : 'The king doubled the number of Third Estate deputies, but he didn’t say how votes would be counted.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Numbers are rounded. The Third Estate is shown as united, which wasn’t always true.</p>
    </SimCard>
  );
}
