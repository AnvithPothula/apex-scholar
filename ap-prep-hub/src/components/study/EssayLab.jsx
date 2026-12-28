import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

// Building a Course Project essay sentence by sentence and scoring it with the exam's rubric rows. AP Latin 6. Original to Apex.
// The rows and points follow the scoring guidelines in the AP Latin CED (Part A: 4 points, Part B: 7). The sample sentences were written for this app.
// Each option is [sentence, points, why]. `max` is the most a row can earn.
const row = (name, max, ...options) => ({ name, max, options });
export const ESSAYS = {
  perpetua: {
    from: 'Perpetua and her father (Passio 5)',
    A: {
      ask: 'In your own words, summarize the passage in 4–5 complete sentences.',
      rows: [
        row('Whole passage', 1,
          ['Perpetua describes her father’s visit.', 0, 'This names the event, but it doesn’t say what the passage as a whole is about.'],
          ['Perpetua tells how her father begged her to give up her decision and save herself and her family.', 1, 'One sentence covers the whole passage: who, what and why.'],
          ['Perpetua’s father kisses her hands.', 0, 'This is one detail from the end.']),
        row('Beginning', 1,
          ['Her father, worn out, comes to her and asks her to pity his gray hair and to remember how he raised her and favored her over her brothers.', 1, 'It covers the arrival and the first group of reasons.'],
          ['Her father comes from the city.', 0, 'Correct, but it leaves out his plea, which fills most of this part.'],
          ['Her brothers come and ask her to pity their father.', 0, 'Only the father comes. The brothers are people he mentions.']),
        row('Middle', 1,
          ['Then he tells her to look at her son.', 0, 'Correct, but it leaves out the rest of the family and the danger to all of them.'],
          ['He then says that her son has already died.', 0, 'He says that the child won’t be able to live after her: vivere non poterit is future.'],
          ['He tells her to think of her family, above all her baby, who can’t live without her, and warns that her death would ruin them all.', 1, 'It has the family, the child and the warning.']),
        row('End', 1,
          ['At the end Perpetua gives in, and they cry together.', 0, 'Nothing in the Latin says that she gives in. Only the father cries.'],
          ['At the end he throws himself at her feet in tears and calls her “lady,” not “daughter.”', 1, 'It has the actions and the change of name.'],
          ['At the end he is sad.', 0, 'This is too general. Say what he does.']),
      ],
    },
    B: {
      ask: 'Describe the father’s state of mind in this passage. Explain how the passage shows it.',
      rows: [
        row('Interpretation', 1,
          ['This passage shows the father’s state of mind.', 0, 'This only repeats the prompt. Say what his state of mind is.'],
          ['The father is so desperate that he gives up his own authority to save his daughter.', 1, 'It answers the prompt with a claim that you can prove.'],
          ['Perpetua is brave, and she won’t change her mind.', 0, 'This may be true, but the prompt asks about the father.']),
        row('First citation', 2,
          ['He is desperate, because he says “miserere.”', 0, 'One word isn’t enough Latin. Quote a phrase or a clause.'],
          ['He begs, “miserere, filia, canis meis; miserere patri” (have pity, daughter, on my gray hairs; have pity on your father).', 1, 'Good Latin with a correct meaning, but there is no explanation yet.'],
          ['He begs, “miserere, filia, canis meis; miserere patri” (have pity, daughter, on my gray hairs; have pity on your father). He repeats the same verb and uses his old age as a reason, so he sounds like a man with nothing else left to try.', 2, 'Latin, its meaning, and how it shows desperation.']),
        row('Second citation', 2,
          ['He is “se ad pedes meos iactans” (throwing himself at my feet). A father should command his child, so his place on the ground shows that he has given up his power.', 2, 'The explanation is about this Latin and answers the prompt.'],
          ['He is “se ad pedes meos iactans” (throwing himself at my feet). This means that he throws himself down in front of her.', 1, 'The second sentence only says the same thing again. Explain what it shows.'],
          ['He is “se ad pedes meos iactans,” which means that he kicks her feet.', 0, 'This misunderstands the Latin. He throws himself at her feet.']),
        row('Context or style', 2,
          ['Perpetua lived a long time ago.', 0, 'This isn’t useful for the passage or the prompt.'],
          ['In Roman families the father (paterfamilias) had legal power over his children.', 1, 'Correct and relevant, but it isn’t connected to the prompt yet.'],
          ['In Roman families the father (paterfamilias) had legal power over his children. So when he begs instead of giving orders, a Roman reader sees how far his fear has pushed him.', 2, 'A fact and what it shows about his state of mind.']),
      ],
    },
  },
  sulpicia: {
    from: 'Sulpicia’s birthday poem',
    A: {
      ask: 'In your own words, summarize the poem in 4–5 complete sentences.',
      rows: [
        row('Whole passage', 1,
          ['Sulpicia is going to the country.', 0, 'This leaves out how she feels, which is what the poem is about.'],
          ['Sulpicia complains that her guardian is making her spend her birthday in the country, away from the man she loves.', 1, 'It has the situation and the complaint in one sentence.'],
          ['Sulpicia thanks Messalla for a birthday party.', 0, 'She asks him to stop. There is no party.']),
        row('Beginning', 1,
          ['Her birthday is coming, and she hates it, because she will have to spend it in the dull countryside without Cerinthus.', 1, 'It has the birthday, the place and the person she will miss.'],
          ['Her birthday is coming.', 0, 'Correct, but the reason she hates it is missing.'],
          ['She hates Cerinthus, so she is happy to leave.', 0, 'Invisus describes the birthday, not Cerinthus.']),
        row('Middle', 1,
          ['She likes the city.', 0, 'This is too short for the middle: the country house, the river and Messalla are missing.'],
          ['She asks what is nicer than the city, says that a country house by a cold river is no place for a girl, and tells Messalla to stop worrying about her.', 1, 'It covers the question, the country house and Messalla.'],
          ['She asks Messalla to take her to a cold river.', 0, 'She doesn’t want to go there. The question expects the answer no.']),
        row('End', 1,
          ['In the end she stays in the city.', 0, 'Abducta (taken away) shows that she has to go.'],
          ['In the end she is upset.', 0, 'This is too general. Say what she leaves behind and why.'],
          ['In the end she says that she leaves her mind and heart in the city, because she isn’t allowed to decide for herself.', 1, 'It covers both of the last lines.']),
      ],
    },
    B: {
      ask: 'Describe the speaker’s attitude toward the trip. Explain how the poem shows this attitude.',
      rows: [
        row('Interpretation', 1,
          ['Sulpicia resents the trip, because other people decide about her life.', 1, 'It names an attitude and gives a reason that you can prove.'],
          ['The poem shows the speaker’s attitude toward the trip in many ways.', 0, 'This repeats the prompt. What is the attitude?'],
          ['Sulpicia is deeply in love with Cerinthus.', 0, 'This answers a different question. The prompt is about the trip.']),
        row('First citation', 2,
          ['She says “Invisus natalis adest” (my hateful birthday is here).', 1, 'Good Latin with a correct meaning. Now explain it.'],
          ['She says “Invisus natalis adest” (my hateful birthday is here). A birthday should be happy, so putting “hateful” first shows at once how strongly she objects.', 2, 'The explanation is about this Latin, its meaning and its position.'],
          ['She says “invisus,” so she is angry.', 0, 'One word isn’t enough Latin, and its meaning is missing.']),
        row('Second citation', 2,
          ['She says “arbitrio … non sinis esse meo,” which means that Messalla always agrees with her.', 0, 'This is the opposite. Non sinis means “you do not allow.”'],
          ['She says “animum sensusque meos abducta relinquo” (taken away, I leave my mind and feelings behind). She is leaving things in the city.', 1, 'The Latin is right, but the explanation is only a summary.'],
          ['She says “animum sensusque meos abducta relinquo” (taken away, I leave my mind and feelings behind). Abducta is passive: others move her body, but they can’t move her mind.', 2, 'It uses the form of the word to explain her resentment.']),
        row('Context or style', 2,
          ['“Dulcius urbe quid est?” is a rhetorical question.', 1, 'Correct, but what does the question do for her attitude?'],
          ['“Dulcius urbe quid est?” is a rhetorical question. She expects the answer “nothing,” so anyone who sends her away from the city seems unreasonable.', 2, 'A device, and how it shows her attitude.'],
          ['The poem is an epic about a journey.', 0, 'It is a short love elegy. Wrong information earns nothing.']),
      ],
    },
  },
};

/** What the chosen sentences earn: points per row (null = nothing chosen yet), the total and the most possible. Exported for tests. */
export function grade(part, picks) {
  const points = part.rows.map((r, i) => (picks[i] === undefined ? null : r.options[picks[i]][1]));
  return { points, total: points.reduce((sum, p) => sum + (p ?? 0), 0), max: part.rows.reduce((sum, r) => sum + r.max, 0) };
}

export default function EssayLab({ preset, part: first }) {
  const essay = ESSAYS[preset] || ESSAYS.perpetua;
  const [id, setId] = useState(first === 'B' ? 'B' : 'A');
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState({ A: {}, B: {} });
  const part = essay[id];
  const mine = picks[id];
  const { points, total, max } = grade(part, mine);
  const current = part.rows[at];
  const text = part.rows.map((r, i) => (mine[i] === undefined ? '' : r.options[mine[i]][0])).filter(Boolean).join(' ');
  return (
    <SimCard title="Build an essay and score it">
      <Picker label="Part of the question" id={id} onPick={(p) => { setId(p); setAt(0); }} list={[{ id: 'A', label: 'Part A: summary' }, { id: 'B', label: 'Part B: essay' }]} />
      <p className="text-body-sm text-content-secondary">{essay.from}. <span className="text-content-primary">{part.ask}</span></p>
      <p className="mb-2 mt-4 text-body-sm text-content-secondary">Rubric row</p>
      <Picker label="Rubric row" id={at} onPick={setAt} list={part.rows.map((r, i) => ({ id: i, label: r.name }))} />
      <div className="space-y-2" role="radiogroup" aria-label={`Sentence for ${current.name}`}>
        {current.options.map(([sentence], i) => (
          <button key={sentence} type="button" role="radio" aria-checked={mine[at] === i} onClick={() => setPicks({ ...picks, [id]: { ...mine, [at]: i } })} className={`${btn(mine[at] === i)} block w-full text-left`}>{sentence}</button>
        ))}
      </div>
      <Readout rows={[...part.rows.map((r, i) => [r.name, points[i] === null ? 'not written' : `${points[i]} of ${r.max}`]), ['Total', `${total} of ${max}`]]}>
        <p>{mine[at] === undefined ? 'Choose the sentence that you would write for this row.' : current.options[mine[at]][2]}</p>
      </Readout>
      {text && <div className="mt-3 rounded bg-base-900 p-3 text-body-sm"><p className="text-content-secondary">Your answer so far</p><p className="mt-1 text-content-primary">{text}</p></div>}
    </SimCard>
  );
}
