import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn, num } from './plot';

// Porter's Five Forces, AP Business with Personal Finance 4.4.A–B. Original to Apex. The markets are made up.
export const FORCES = [['rivalry', 'Rivalry'], ['entry', 'New entrants'], ['substitutes', 'Substitutes'], ['customers', 'Customer power'], ['suppliers', 'Supplier power']];
const WORD = ['', 'weak', 'medium', 'strong'];
export const MARKETS = [
  {
    id: 'pizza', label: 'City pizza',
    facts: {
      rivalry: [3, 'Forty pizza shops sell nearly the same pizza.', 'There are many rivals with similar products, so nobody has much pricing power.'],
      entry: [3, 'A new shop needs only a small loan and a permit.', 'Low barriers let new shops open easily.'],
      substitutes: [3, 'Tacos, burgers and frozen meals are close by and cheap.', 'Customers can easily meet the same need another way.'],
      customers: [2, 'There are thousands of buyers, but anyone can try a new shop tonight.', 'Each buyer is small, which weakens them, but switching is free, which strengthens them.'],
      suppliers: [1, 'Many companies sell the same flour and cheese.', 'With many suppliers, one that raises its price loses the sale.'],
    },
  },
  {
    id: 'scanner', label: 'Hospital scanners',
    facts: {
      rivalry: [1, 'Two companies make scanners, and each is patented and very different.', 'There are few rivals, and their products are highly differentiated.'],
      entry: [1, 'A new company needs ten years of research and safety approval.', 'Barriers to entry are very high.'],
      substitutes: [1, 'No other machine can take these images.', 'Hospitals can’t meet this need another way.'],
      customers: [2, 'A few large hospital groups buy most scanners, but retraining staff on a new brand costs a lot.', 'Few, large buyers have power. High switching costs take some of it away.'],
      suppliers: [3, 'Only one company makes the magnet.', 'With one supplier, the scanner companies must accept its price.'],
    },
  },
  {
    id: 'parts', label: 'Car seat fabric',
    facts: {
      rivalry: [3, 'Twelve factories make the same standard fabric.', 'The products are equivalent, so factories compete on price.'],
      entry: [2, 'A factory costs $5 million, but no patent or license is needed.', 'The cost keeps some businesses out, but nothing else does.'],
      substitutes: [2, 'Some cars use leather, which costs more.', 'There is an alternative, but a more expensive one.'],
      customers: [3, 'Three car companies buy 90% of the fabric and can change factories in a week.', 'There are few buyers, each is a large share of sales, and switching costs are low.'],
      suppliers: [1, 'Yarn is sold by dozens of mills.', 'Factories can easily change to a cheaper mill.'],
    },
  },
];

/** Average strength of the forces, 1 to 3, and what it means. Exported for tests. */
export function verdict(ratings) {
  const mean = FORCES.reduce((t, [k]) => t + ratings[k], 0) / FORCES.length;
  return { mean, word: mean < 1.7 ? 'attractive' : mean < 2.3 ? 'mixed' : 'unattractive' };
}
const answers = (m) => Object.fromEntries(FORCES.map(([k]) => [k, m.facts[k][0]]));
const START = Object.fromEntries(FORCES.map(([k]) => [k, 2]));
const at = (i, v, [cx, cy, r] = [160, 104, 72]) => {
  const a = (-90 + i * 72) * (Math.PI / 180);
  return [cx + Math.cos(a) * r * (v / 3), cy + Math.sin(a) * r * (v / 3)];
};
const shape = (f) => FORCES.map(([k], i) => at(i, f(k)).map((n) => n.toFixed(1)).join(',')).join(' ');
const LABEL = [[160, 20, 'middle'], [236, 78, 'start'], [208, 178, 'start'], [112, 178, 'end'], [84, 78, 'end']];

export default function ForcesLab() {
  const [id, setId] = useState('pizza');
  const [mine, setMine] = useState(START);
  const [shown, setShown] = useState(false);
  const m = MARKETS.find((x) => x.id === id);
  const right = answers(m);
  const score = FORCES.filter(([k]) => mine[k] === right[k]).length;
  const v = verdict(shown ? right : mine);
  return (
    <SimCard title="Rate the five forces">
      <Picker label="Market" list={MARKETS} id={id} onPick={(x) => { setId(x); setMine(START); setShown(false); }} />
      <svg viewBox="0 0 320 190" className="mx-auto w-full max-w-md" role="img" aria-label={`Five forces chart: ${FORCES.map(([k, n]) => `${n} ${WORD[mine[k]]}`).join(', ')}`}>
        {[1, 2, 3].map((n) => <polygon key={n} points={shape(() => n)} fill="none" className="stroke-border-strong" />)}
        {FORCES.map(([k], i) => <line key={k} x1="160" y1="104" x2={at(i, 3)[0]} y2={at(i, 3)[1]} className="stroke-border" />)}
        <polygon points={shape((k) => mine[k])} strokeWidth="2.5" className="fill-primary-500/30 stroke-primary-400" />
        {shown && <polygon points={shape((k) => right[k])} fill="none" strokeWidth="2.5" strokeDasharray="5 4" className="stroke-warning-400" />}
        {FORCES.map(([k, name], i) => <text key={k} x={LABEL[i][0]} y={LABEL[i][1]} textAnchor={LABEL[i][2]} fontSize="12" className="fill-content-secondary">{name}</text>)}
      </svg>
      <Legend items={[['bg-primary-400', 'your rating'], ...(shown ? [['bg-warning-400', 'our rating']] : [])]} />
      <ul className="mt-2 space-y-3">
        {FORCES.map(([k, name]) => (
          <li key={k}>
            <p className="text-body-sm text-content-primary">{m.facts[k][1]}</p>
            <Slider label={name} value={mine[k]} text={WORD[mine[k]]} min={1} max={3} step={1} onChange={(n) => setMine({ ...mine, [k]: n })} />
            {shown && <p className={`text-body-sm ${mine[k] === right[k] ? 'text-success-400' : 'text-error-400'}`}>{mine[k] === right[k] ? 'Yes' : 'No'}, {WORD[right[k]]}. <span className="text-content-secondary">{m.facts[k][2]}</span></p>}
          </li>
        ))}
      </ul>
      <button type="button" className={`mt-3 ${btn(false)}`} onClick={() => setShown(!shown)}>{shown ? 'Hide our ratings' : 'Check my ratings'}</button>
      <Readout rows={[
        ...(shown ? [['You matched', `${score} of 5`]] : []),
        ['Average strength', `${num(v.mean, 1)} of 3`],
        ['This market looks', v.word],
      ]}>
        <p>Strong forces hold profits down, so the market is less attractive. Weak forces leave more room for profit.</p>
      </Readout>
    </SimCard>
  );
}
