import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider } from './plot';

// Diathesis-stress model, AP Psychology 5.3. Two people, one shared level of stress.
// Adding the two parts and comparing with a line is the textbook picture of the idea, not a clinical measure.
export const LINE = 100;

/** Exported for tests. */
export const outcome = (vulnerability, stress) => ({ total: vulnerability + stress, develops: vulnerability + stress >= LINE });

const word = (v) => (v < 34 ? 'low' : v < 67 ? 'medium' : 'high');
const X = 44;
const W = 262;
const x = (v) => X + (v / 180) * W;

export default function DiathesisLab() {
  const [a, setA] = useState(20);
  const [b, setB] = useState(70);
  const [stress, setStress] = useState(20);
  const people = [['Ana', a], ['Ben', b]].map(([name, v]) => ({ name, v, ...outcome(v, stress) }));
  const [ana, ben] = people;
  const say = (q) => (q.develops ? 'crosses the line' : `${LINE - q.total} below the line`);
  return (
    <SimCard title="vulnerability and stress">
      <svg viewBox="0 0 320 132" className="mx-auto w-full max-w-md" role="img" aria-label={people.map((q) => `${q.name}: ${say(q)}`).join('. ')}>
        {people.map((q, i) => (
          <g key={q.name}>
            <text x="4" y={52 + i * 44} fontSize="13" className="fill-content-primary">{q.name}</text>
            <rect x={X} y={34 + i * 44} width={W} height="28" rx="4" className="fill-base-750" />
            <rect x={X} y={34 + i * 44} width={x(q.v) - X} height="28" className="fill-primary-500" />
            <rect x={x(q.v)} y={34 + i * 44} width={x(q.v + stress) - x(q.v)} height="28" className="fill-warning-500" />
          </g>
        ))}
        <line x1={x(LINE)} x2={x(LINE)} y1="24" y2="118" strokeWidth="2.5" strokeDasharray="5 3" className="stroke-content-primary" />
        <text x={x(LINE)} y="16" textAnchor="middle" fontSize="12" className="fill-content-secondary">a disorder develops past this line</text>
      </svg>
      <Legend items={[['bg-primary-500', 'genetic vulnerability'], ['bg-warning-500', 'stress']]} />
      <Slider label="Ana’s vulnerability" value={a} text={word(a)} min={0} max={90} step={5} onChange={setA} />
      <Slider label="Ben’s vulnerability" value={b} text={word(b)} min={0} max={90} step={5} onChange={setB} />
      <Slider label="Stress on both" value={stress} text={word(stress)} min={0} max={90} step={5} onChange={setStress} />
      <Readout rows={people.map((q) => [q.name, say(q)])}>
        <p>{ana.develops !== ben.develops
          ? 'Both have the same stress, but only one develops the disorder. The difference is vulnerability.'
          : ana.develops
            ? 'Both cross the line. With enough stress, even lower vulnerability can be enough.'
            : 'Neither crosses the line. Vulnerability alone doesn’t cause the disorder here. Raise the stress.'}</p>
      </Readout>
    </SimCard>
  );
}
