import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';

// Answer an objection by conceding, rebutting or refuting, and see what your evidence can support. AP
// English Language Unit 9 (CLE-1.AA–AD, skill 4.C). Original to Apex; the town and its numbers are invented.
// Each reply is [what you say, 0 hurts you | 1 can work | 2 fits best, why].
export const OBJECTIONS = [
  {
    id: 'cost', label: 'It costs too much', says: 'Free buses would cost the town $400,000 a year.', know: 'The town’s own estimate is $400,000, for 45,000 residents. A daily rider pays $500 a year. Downtown parking costs the town $600,000 a year.',
    concede: ['Free buses would cost $400,000 a year. That is about $9 for each resident, and a daily rider would save $500.', 2, 'The number is true, so admitting it makes you believable. Then you can weigh it against the benefit.'],
    rebut: ['The cost is only half of the picture: the town already spends $600,000 a year on downtown parking.', 1, 'It gives readers another way to see a true number. It is fair as long as you don’t hide the cost.'],
    refute: ['It wouldn’t cost that much.', 0, 'You have no evidence, and the town’s estimate says the opposite. Readers who know it will stop trusting you.'],
  },
  {
    id: 'riders', label: 'Nobody rides', says: 'Nobody rides the bus anyway.', know: 'The buses carried 3,100 riders a day last month, most of them before 9 a.m.',
    concede: ['It’s true that nobody rides the bus, but people would if it were free.', 0, 'You have accepted something false, and you have thrown away your best evidence.'],
    rebut: ['Empty seats at noon don’t tell us about the early morning, when most people ride.', 1, 'It questions what the objection is based on. That helps, but you can do more than question it.'],
    refute: ['The buses carried 3,100 riders a day last month.', 2, 'The evidence shows that the claim is false. Nothing more is needed.'],
  },
  {
    id: 'city', label: 'It failed elsewhere', says: 'Another city tried free buses and gave up.', know: 'That city also cut a third of its routes in the same year. Nobody has studied why riders left.',
    concede: ['One city did give up, so this plan should begin with a one-year trial.', 1, 'It admits a risk and improves the plan. But it lets the objection stand without a question.'],
    rebut: ['That city also cut a third of its routes in the same year, so free buses may not be the reason.', 2, 'You can’t prove what happened, but you can offer another explanation. “May” keeps it honest.'],
    refute: ['That city proves nothing. Free buses always work.', 0, 'You can’t show this. “Always” fails with one exception, and the objection has just named one.'],
  },
];
const WAYS = [{ id: 'concede', label: 'concede' }, { id: 'rebut', label: 'rebut' }, { id: 'refute', label: 'refute' }];
const VERDICT = [['Hurts your argument', 'border-error-500'], ['Can work', 'border-warning-500'], ['Fits best', 'border-success-500']];

export default function ResponseLab() {
  const [id, setId] = useState('cost');
  const [way, setWay] = useState('refute');
  const o = OBJECTIONS.find((x) => x.id === id);
  const [reply, level, why] = o[way];
  return (
    <SimCard title="Answer the objection">
      <p className="mb-3 text-body-sm text-content-secondary">Your claim: our (invented) town should make its buses free.</p>
      <Picker label="Objection" list={OBJECTIONS} id={id} onPick={setId} />
      <p className="text-body text-content-primary">“{o.says}”</p>
      <p className="mb-3 mt-2 text-body-sm text-content-secondary"><b>What you know:</b> {o.know}</p>
      <Picker label="Response" list={WAYS} id={way} onPick={setWay} />
      <p className={`rounded border-l-4 bg-base-900 px-3 py-4 text-body text-content-primary ${VERDICT[level][1]}`} aria-live="polite">{reply}</p>
      <Readout rows={[['With this evidence', VERDICT[level][0]]]}>
        <p>{why}</p>
      </Readout>
    </SimCard>
  );
}
