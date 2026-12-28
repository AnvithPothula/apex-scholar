/**
 * AP English Language and Composition Unit 7 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024 (Unit 7, printed pages 63–67). Sections follow the unit's essential
 * knowledge codes: introductions and conclusions (RHS-1.I–J), skills 1.A and
 * 2.A; oversimplification (CLE-1.V) and qualifying a claim (CLE-1.W–X), skills
 * 3.C and 4.C; clauses, coordination, subordination and arrangement
 * (STL-1.G–L), skills 7.B and 8.B; grammar, punctuation and design
 * (STL-1.M–P), skills 7.C and 8.C. RHS-1.I–J also belong to Unit 4, which
 * teaches them in full, so the first section only builds on that. Placing
 * modifiers is Unit 8 and answering counterarguments is Unit 9.
 *
 * What the exam says about errors, sweeping generalizations and complicated
 * sentences comes from the CED's scoring guidelines (printed pp. 125–128).
 *
 * Passages are public domain: Susan B. Anthony's 1873 speech (in the published
 * record of her trial, Project Gutenberg #18281), Florence Kelley's 1905 speech
 * (as reported in the History of Woman Suffrage, vol. 5), Lincoln's Second
 * Inaugural (#8), Douglass 1852 (#202) and Thoreau's Walden (#205). The county
 * with twelve schools is invented, and the pack says so.
 *
 * Two new simulations, modifier-lab and clause-lab, and punctuation-lab with
 * prose lines. The McCreary ELA book is general argument writing, so nothing is
 * adapted from it.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });

const pack = {
  slug: 'ap-english-language-and-composition/unit-7',
  subject: 'AP English Language and Composition',
  unit: 'Unit 7: Qualified Claims, Sentences, and Punctuation',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'Unit 6 changed a thesis when the evidence changed. This unit works at a smaller scale: the single word that makes a claim true, the clause that carries the main idea, and the mark that tells a reader where to stop. ' +
    'You’ll read these choices in other writers and use them in your own drafts.',
  sections: [
    {
      id: 'RHS-1.I–J',
      ced: 'RHS-1.I–J (skills 1.A, 2.A)',
      title: 'Openings and Endings That Work Together',
      minutes: 7,
      summary:
        'An introduction presents the subject or the writer and gets the audience ready. A conclusion brings the argument to a unified end. The strongest pairs answer each other.',
      body: String.raw`### What you already know
Unit 4 listed the moves for openings (an anecdote, a statistic, a question) and for endings (a call to act, a broader meaning, an image). Now look at **why a writer chose that move**, and at what the two ends do **together**.

### An opening that introduces the writer
In 1873, Susan B. Anthony was waiting to be tried. Her crime was voting. She toured the area where her jury would be chosen, and began:

> I stand before you to-night, under indictment for the alleged crime of having voted at the last Presidential election, without having a lawful right to vote.

(*under indictment* = formally charged; *alleged* = claimed but not proved)

One sentence does three jobs:

| Job | How |
|---|---|
| **Introduces the writer** | She is the accused |
| **Introduces the subject** | Who has the right to vote? |
| **Prepares the audience** | "Alleged" asks them to doubt the charge before they hear the argument |

Her **thesis** comes next: she "not only committed no crime," but used her "citizen's right."

### A pair that answers itself
In 1905, Florence Kelley spoke about child labor at a convention for women's right to vote. A published report gives this line from the start:

> We have in this country, 2,000,000 children under the age of sixteen who are earning their bread

And this one from the end:

> We can enlist the workingmen on behalf of our enfranchisement just in proportion as we strive with them to free the children.

(*enfranchisement* = right to vote)

The opening is a **statistic** that names a problem. The ending is a **call to act** that joins two causes. The number at the start is what makes the request at the end feel urgent.

And look at the **audience**. These listeners already wanted the vote. Kelley shows them that helping the children is also a way to win it.

### How to write about it
- **Weak:** "Kelley uses a statistic to hook the reader."
- **Better:** "Kelley opens with two million working children, so that when she asks suffragists for help, refusing would mean turning away from a number they can't forget."

### In your own timed essay
Write a short introduction that reaches your thesis. For the ending, reread your first lines and **answer** them. Two sentences are enough.`,
      blocks: [
        sort('An essay argues that a town should plant street trees. What does each ending do?', ['Calls for action', 'Shows a broader meaning', 'Returns to the opening'],
          ['Come to the council meeting on Tuesday and ask for the money.', 'Calls for action', 'It tells the audience what to do.'],
          ['A town that plants trees is planning for people who haven’t been born yet.', 'Shows a broader meaning', 'It moves from trees to responsibility.'],
          ['The bench where Mr. Ortiz nearly fainted in July could be in the shade by the time his grandson is in school.', 'Returns to the opening', 'The essay began with his story.'],
          ['Choose one street, and offer to water its first ten trees.', 'Calls for action', 'It is a small, clear step.'],
          ['The question is larger than shade: it is whether public space belongs to everyone.', 'Shows a broader meaning', 'It places the argument in a wider context.']),
      ],
      precheck: ask('What should a conclusion do?',
        ['Bring the argument to a unified end', 'It can explain, connect, call for action or return to the opening.'],
        ['Add one more reason that you forgot', 'A new point makes the ending less unified.'],
        ['Repeat the introduction word for word', 'Repetition alone adds nothing.'],
        ['Apologize for the essay’s limits', 'Limits belong in the argument itself.']),
      checkpoints: [
        ask('Why does Anthony call her act an “alleged crime” in her first sentence?',
          ['It introduces her subject and invites the audience to question the charge', 'One adjective prepares the whole argument.'],
          ['It admits that she broke the law', '“Alleged” means that it hasn’t been proved.'],
          ['It shows that she isn’t sure whether she voted', 'She says that she voted.'],
          ['It proves that the jury has already decided', 'The trial had not happened yet.']),
        ask('Which comment best explains how Kelley’s opening and ending work together?',
          ['The huge number at the start makes the request at the end feel necessary, and she links it to a goal that her audience already has.', 'It connects both ends with the audience and purpose.'],
          ['Both the opening and the ending contain facts.', 'It doesn’t explain the relationship.'],
          ['The ending repeats the opening statistic.', 'The ending asks for something new.'],
          ['The opening is interesting, and the ending is powerful.', 'It gives praise without a reason.']),
      ],
      revisit:
        'Ask why this opening suits this audience, and how the ending answers it. In a timed essay, keep the introduction short and let the last lines reply to the first.',
    },
    {
      id: 'CLE-1.V',
      ced: 'CLE-1.V (skills 3.C, 4.C)',
      title: 'Oversimplifying',
      minutes: 6,
      summary:
        'When a writer doesn’t see how complex an issue is, the claim becomes too simple. Learn the common forms, and ask who or what has been left out.',
      body: String.raw`### How it happens
A complicated issue has many causes, many groups and many exceptions. A writer who doesn't know that, or hides it, makes the issue look simple. The reader who **does** know stops trusting the writer.

### Four common forms
| Form | Example | Ask |
|---|---|---|
| **Generalization** | "Teenagers don't read." | Which teenagers? |
| **One cause** | "Phones caused the drop in test scores." | What else changed? |
| **Only two choices** | "We ban cars or we lose the city center." | What lies between? |
| **Always and never** | "Homework never helps." | Not even once? |

### A small sample isn't always the problem
You can oversimplify with **good** evidence too. Suppose a careful study shows that later start times helped students in cities. "Later start times help students" quietly drops **in cities**. The evidence is fine. The claim has grown.

### On the exam
The scoring guidelines for all three essays warn about this. They name openings such as "Since the beginning of time..." as **sweeping generalizations** that don't earn the sophistication point.

They also say that it isn't enough to **hint** at another view: "While some may argue that..." earns nothing if the essay never explores it.

### Repair it with a question
1. **Who** is left out?
2. **When or where** would this be false?
3. **What else** could explain it?

One honest answer usually gives you a better claim.

*"Teenagers don't read" becomes "Many teenagers read less for pleasure than they did as children, though they may read more text on a screen in a day than their parents did in a week."*

The new claim is longer because it knows more.`,
      blocks: [
        sort('Which kind of oversimplification is it?', ['Generalization about a group', 'Only one cause', 'Only two choices'],
          ['Tourists don’t care about the places they visit.', 'Generalization about a group', 'It treats millions of people as one.'],
          ['The shop closed because of the new parking fee.', 'Only one cause', 'Rent, competition and other costs may matter too.'],
          ['Either we build the stadium or the neighborhood dies.', 'Only two choices', 'There are other ways to invest in a neighborhood.'],
          ['Athletes get better grades because sports teach discipline.', 'Only one cause', 'Teams may also require good grades to play.'],
          ['Older voters are afraid of change.', 'Generalization about a group', 'Age doesn’t settle what a person thinks.'],
          ['You support the plan, or you don’t care about the river.', 'Only two choices', 'A person can care about the river and dislike this plan.']),
      ],
      precheck: ask('What often leads a writer to oversimplify?',
        ['Not understanding how complex the issue is', 'The missing complexity shows up as a claim that is too broad.'],
        ['Reading too many sources', 'More sources usually reveal more complexity.'],
        ['Using a counterargument', 'Counterarguments usually add complexity.'],
        ['Writing long sentences', 'Sentence length isn’t the cause.']),
      checkpoints: [
        ask('A study of city schools finds that later start times improved attendance. A student writes, “Later start times improve attendance.” What is the problem?',
          ['The claim covers all schools, but the study looked only at city schools', 'The claim is wider than its evidence.'],
          ['The study must be wrong', 'Nothing suggests that.'],
          ['Attendance can’t be measured', 'It can.'],
          ['The claim is too cautious', 'It is too broad.']),
        ask('Which opening would the scoring guidelines call a sweeping generalization?',
          ['Since the beginning of time, people have disagreed.', 'It could open any essay on any subject.'],
          ['Last March, our town voted on a plastic bag fee.', 'It names a particular event.'],
          ['Of the three sources on wind power, only one asks farmers.', 'It is specific.'],
          ['Many small farms near the coast depend on seasonal workers.', 'The claim is limited by “many,” “small” and “near the coast.”']),
      ],
      revisit:
        'Look for whole groups treated as one, single causes, only two choices, and always or never. Ask who is left out, when it would be false, and what else could explain it.',
    },
    {
      id: 'CLE-1.W–X',
      ced: 'CLE-1.W–X (skills 3.C, 4.C)',
      title: 'Qualifying a Claim',
      minutes: 9,
      summary:
        'Arguments belong to longer conversations, so careful writers avoid absolute terms. Modifiers (words, phrases and clauses) limit a claim until the evidence can carry it.',
      body: String.raw`### To qualify is to limit
In everyday speech, a "qualified" person has the right skills. In argument, a **qualified claim** is one with **limits**. The limits don't make it weak. They make it hard to knock down.

### Modifiers come in three sizes
| Size | Examples |
|---|---|
| **Words** | *many, often, rarely, probably, suggests* |
| **Phrases** | *in large cities, for most families, over the last ten years* |
| **Clauses** | *when prices rise, unless the law changes, although it costs more* |

### Watch the claim change
> Social media harms teenagers.

One modifier at a time:
- Social media **can** harm teenagers.
- Social media can harm teenagers **who use it late at night**.
- **Although it helps some students find friends,** social media can harm teenagers who use it late at night.

The last version still takes a side. Now it also says **who**, **when**, and **what the other side gets right**.

### Try it
Here are results from twelve schools. Change the claim until they can carry it. Then notice that you can also make it **too** careful.

### Supports, refutes or qualifies?
When you meet new evidence, decide quickly what it does to your claim:

| The evidence | What you do |
|---|---|
| **Supports** the claim | Use it |
| **Refutes** the claim | Change the claim, or explain why this evidence is weaker |
| **Qualifies** the claim | Add a limit |

### Don't hide behind modifiers
> It could perhaps be said that school uniforms might sometimes have some effect.

This writer is afraid to be wrong. Use one or two limits that **the evidence gives you**, and then commit.

${steps({
  title: 'Qualify a claim with a new piece of evidence',
  steps: [
    { title: 'Start with the claim', body: 'Working from home makes employees more productive.' },
    { title: 'Read the new evidence', body: 'Output rose for experienced workers. New workers learned more slowly at home.' },
    { title: 'Decide what it does', body: 'It doesn’t refute the claim. It shows where the claim stops being true, so it qualifies it.' },
    { title: 'Find the limit', body: 'Experience is the difference between the two groups.' },
    { title: 'Add a modifier that says so', body: 'Use a phrase for whom, and a clause for the exception.' },
  ],
  answer: 'Working from home tends to make experienced employees more productive, although new employees may need time in the office to learn the job.',
})}`,
      blocks: [
        { type: 'sim', sim: 'modifier-lab', props: {} },
        sort('Claim: “A four-day week is good for workers.” What does each finding do?', ['Supports the claim', 'Refutes the claim', 'Qualifies the claim'],
          ['Workers in six trials reported less stress.', 'Supports the claim', 'It points the same way.'],
          ['The benefit appeared only where daily hours stayed the same.', 'Qualifies the claim', 'It gives a condition.'],
          ['In every trial, workers were more tired and earned less.', 'Refutes the claim', 'If this were so, the claim would fail.'],
          ['Office workers gained, but nurses on long shifts didn’t.', 'Qualifies the claim', 'It limits who benefits.'],
          ['Fewer people left their jobs after the change.', 'Supports the claim', 'It suggests that workers were happier to stay.']),
      ],
      precheck: ask('Why do effective arguments often avoid absolute terms?',
        ['They join a larger conversation in which exceptions and other views exist', 'One exception can break an absolute claim.'],
        ['Absolute terms are grammatically wrong', 'They are correct English.'],
        ['The exam doesn’t allow the word “all”', 'There is no banned word.'],
        ['Readers prefer writers who take no position', 'A qualified claim still takes a position.']),
      checkpoints: [
        ask('Which revision best qualifies “Zoos protect animals”?',
          ['Zoos that take part in breeding programs can protect species that are disappearing in the wild.', 'It says which zoos and which animals.'],
          ['Zoos always protect every animal.', 'It is more absolute.'],
          ['Zoos might possibly do something for some animals sometimes.', 'It has so many limits that no claim is left.'],
          ['Zoos are places where animals live.', 'It is a fact, not a claim.']),
        ask('Your claim is that bike lanes help local shops. A new source finds gains on narrow streets and no change on highways. What should you do?',
          ['Limit the claim to narrow streets', 'The evidence qualifies the claim.'],
          ['Leave the source out', 'Hiding it would weaken your credibility.'],
          ['Drop the claim completely', 'It is still true for some streets.'],
          ['Claim that bike lanes help every shop', 'The source shows that this is false.']),
      ],
      revisit:
        'Qualify with words, phrases or clauses that the evidence gives you. New evidence supports, refutes or qualifies. Avoid all, always and prove, and also avoid stacking up so many limits that you say nothing.',
    },
    {
      id: 'STL-1.G',
      ced: 'STL-1.G (skills 7.B, 8.B)',
      title: 'What a Sentence Is Made Of',
      minutes: 6,
      summary:
        'A clause has a subject and a verb. An independent clause can stand alone. A dependent clause can’t. Every sentence needs at least one independent clause.',
      body: String.raw`### Two kinds of clause
A **clause** has a subject and a verb.

- **Independent:** *The river flooded.* It is complete.
- **Dependent:** *because the river flooded* It leaves you waiting.

The words are almost the same. "Because" makes the clause depend on another one.

Words that do this include *although, because, if, when, while, unless, since, after, who* and *which*.

### Four shapes
| Shape | Made of | Example |
|---|---|---|
| **Simple** | 1 independent | *The river flooded.* |
| **Compound** | 2 or more independent | *The river flooded, and the bridge closed.* |
| **Complex** | 1 independent + dependent | *When the river flooded, the bridge closed.* |
| **Compound-complex** | 2 or more independent + dependent | *When the river flooded, the bridge closed, and the town was cut off.* |

You won't earn points for naming the shape. The names help you see **where the main idea is**.

### Find the main clause
Look at one of Lincoln's sentences from 1865:

> While the inaugural address was being delivered from this place, devoted altogether to saving the Union without war, insurgent agents were in the city seeking to destroy it without war

(*insurgent* = rebel)

The independent clause is "insurgent agents were in the city." Everything before it is background. Lincoln makes you wait, and then shows you who was in the city all along.

### Three common problems
| Problem | Example | Fix |
|---|---|---|
| **Fragment** | *Because the law failed.* | Join it to a main clause |
| **Run-on** | *The law failed people were angry.* | Separate the two clauses |
| **Comma splice** | *The law failed, people were angry.* | Use a period, a semicolon, or *so* |

Skilled writers sometimes break these rules on purpose. You'll meet a famous comma splice at the end of this unit.`,
      blocks: [
        sort('Can it stand alone?', ['Independent: yes', 'Dependent: no'],
          ['when the factory closed', 'Dependent: no', '“When” leaves the thought open.'],
          ['the workers organized', 'Independent: yes', 'It has a subject and a verb, and it is complete.'],
          ['although nobody had asked her', 'Dependent: no', '“Although” needs a main clause.'],
          ['she wrote the letter anyway', 'Independent: yes', 'It is a full statement.'],
          ['which surprised the editors', 'Dependent: no', '“Which” points back to something else.'],
          ['it was printed in June', 'Independent: yes', 'It is short, but complete.']),
      ],
      precheck: ask('What does every complete sentence need?',
        ['At least one independent clause', 'This is the part that can stand alone.'],
        ['At least one dependent clause', 'A simple sentence has none.'],
        ['A comma', 'Many sentences have no comma.'],
        ['More than five words', '“She left.” is complete.']),
      checkpoints: [
        ask('Which is the independent clause in “Although the plan was popular, the council rejected it”?',
          ['the council rejected it', 'It can stand alone.'],
          ['Although the plan was popular', '“Although” makes it dependent.'],
          ['the plan was popular, the council', 'This crosses two clauses.'],
          ['There isn’t one', 'Every complete sentence has one.']),
        ask('Which version fixes the comma splice “The museum is free, few people visit”?',
          ['Although the museum is free, few people visit.', 'One clause is now dependent, so the comma is correct.'],
          ['The museum is free few people visit.', 'This is a run-on.'],
          ['The museum is free, few people, visit.', 'It adds another mistake.'],
          ['Because the museum is free, although few people visit.', 'Now there is no independent clause.']),
      ],
      revisit:
        'Find the subject and verb, then ask whether the clause can stand alone. The independent clause usually holds the main idea. Fragments have none, and run-ons and comma splices join two without a proper link.',
    },
    {
      id: 'STL-1.I–K',
      ced: 'STL-1.I–K (skills 7.B, 8.B)',
      title: 'Equal or Unequal: Coordination and Subordination',
      minutes: 8,
      summary:
        'Coordination joins ideas as equals. Subordination makes one idea depend on another. The choice tells readers which idea matters more to the writer.',
      body: String.raw`### Same facts, different message
> The factory brought 300 jobs, but it polluted the river.

> Although the factory brought 300 jobs, it polluted the river.

> Although the factory polluted the river, it brought 300 jobs.

All three contain the same two facts. A mayor who wants the factory to stay would choose the **last** one.

### The two tools
| | Coordination | Subordination |
|---|---|---|
| **Joins with** | *and, but, or, so, yet,* or a semicolon | *although, because, while, if, when, who* |
| **Relationship** | Balance, equality | One idea leads, the other supports it |
| **Useful when** | Both sides matter equally | You need to admit something and move on |

### Try it
Join two facts in different ways, and watch the balance.

### Balance as an argument
In 1865, near the end of the Civil War, Lincoln described the two sides:

> Both read the same Bible, and pray to the same God; and each invokes his aid against the other.

(*invokes* = asks for)

He joins these with *and*, *and*, *and*. The grammar puts North and South on the same level. His audience in Washington might have expected blame. The **coordination** quietly refuses it.

### Imbalance as an argument
Anthony tells her audience what she will prove:

> that in thus voting, I not only committed no crime, but, instead, simply exercised my citizen's right

"Not only... but" ranks the ideas. Being innocent is the smaller point. Having the **right** is the larger one.

### How to write about it
Naming the tool isn't analysis. Say **which ideas** are joined and **what the relationship shows**.

- **Weak:** "Lincoln uses coordination."
- **Better:** "By joining the two sides with 'and,' Lincoln gives them equal places in the sentence, and so asks a divided nation to see how much it shares."

### In your own essays
The course guide says that you should be able to **read** complicated sentences, but you aren't expected to write them in a timed essay. One pattern is worth practicing anyway: **Although** (what the other side gets right), **(your claim)**.`,
      blocks: [
        { type: 'sim', sim: 'clause-lab', props: {} },
        sort('Are the ideas equal, or does one lead?', ['Equal: coordination', 'One leads: subordination'],
          ['The bill passed, and the crowd cheered.', 'Equal: coordination', '“And” joins two main clauses.'],
          ['Although the bill passed, few people noticed.', 'One leads: subordination', 'The lack of attention is the main idea.'],
          ['Some called it progress; others called it theft.', 'Equal: coordination', 'The semicolon balances two views.'],
          ['Because the wells were dry, families moved north.', 'One leads: subordination', 'The cause supports the main clause.'],
          ['He had money, but he had no friends.', 'Equal: coordination', '“But” sets two main clauses against each other.'],
          ['The senator, who had voted against the war, now praised it.', 'One leads: subordination', 'The old vote is tucked into a “who” clause.']),
      ],
      precheck: ask('What does subordination usually show?',
        ['That one idea carries more weight than the other', 'The main clause leads, and the dependent clause supports it.'],
        ['That both ideas are equal', 'That is coordination.'],
        ['That the sentence is wrong', 'Subordination is correct and common.'],
        ['That the writer has no opinion', 'It often reveals the writer’s priorities.']),
      checkpoints: [
        ask('A supporter of a new highway must mention that it will be noisy. Which sentence helps the supporter most?',
          ['Although the highway will be noisy, it will cut an hour from every ambulance trip.', 'The noise is subordinate, and the benefit comes last in the main clause.'],
          ['Although it will cut an hour from every ambulance trip, the highway will be noisy.', 'The noise becomes the main point.'],
          ['The highway will be noisy, and it will cut ambulance times.', 'The ideas are equal, so the benefit doesn’t win.'],
          ['The highway will be noisy.', 'The benefit is missing.']),
        ask('Lincoln writes that both sides “read the same Bible, and pray to the same God.” What does the coordination add?',
          ['It places North and South on an equal level and stresses what they share', 'The structure supports his call for peace without blame.'],
          ['It shows that the South was right', 'The sentence doesn’t judge.'],
          ['It hides the subject of the sentence', 'The subject, “Both,” is the first word.'],
          ['It proves that the war was about religion', 'This isn’t his claim.']),
      ],
      revisit:
        'Coordination balances. Subordination ranks. Name the ideas that are joined, say which one leads, and explain what that shows about the writer’s position.',
    },
    {
      id: 'STL-1.H, L',
      ced: 'STL-1.H, STL-1.L (skill 7.B)',
      title: 'Where the Stress Falls',
      minutes: 8,
      summary:
        'The order of sentences in a passage, and of words inside a sentence, tells readers what to notice. The end is usually the strongest place.',
      body: String.raw`### The order of sentences
Lincoln describes how the Civil War began:

> Both parties deprecated war; but one of them would make war rather than let the nation survive; and the other would accept war rather than let it perish. And the war came.

(*deprecated* = were against)

The first sentence is long, balanced and full of choices: *would make*, *would accept*. Then come four words. No one in that sentence **chooses** anything. "The war" is the subject, and it simply arrives.

Put the short sentence first, and the effect is lost:

*The war came. Both parties deprecated war; but one of them...*

Now it is only a topic, and the passage explains it. In Lincoln's order, it is an **ending** that all that planning couldn't prevent.

### The order inside a sentence
The **end** of a sentence is where the voice lands. Compare:

- *Nobody warned the families, although the company had known for a year.*
- *Although the company had known for a year, nobody warned the families.*

The second leaves you with the families.

### Two sentence types to recognize
| | Main idea comes | Effect |
|---|---|---|
| **Periodic** | at the **end**, after a delay | Suspense, weight |
| **Cumulative** (or loose) | **first**, and details follow | Easy, natural, piling up |

You don't need these names on the exam. You do need to say what the **delay** or the **pile** does.

### Repeated order
Douglass, in 1852, on what the nation needs:

> it is not light that is needed, but fire; it is not the gentle shower, but thunder.

Twice he offers the mild thing and refuses it, and twice the violent word gets the last place: **fire**, **thunder**. The pattern (called **parallel structure**) makes the second one expected, and so harder to resist.

${steps({
  title: 'From sentence to analysis: “And the war came.”',
  steps: [
    { title: 'Describe the arrangement', body: 'A four-word sentence follows a long one with three balanced parts.' },
    { title: 'Say what it stresses', body: 'The long sentence is about what people intended. The short one is about what happened.' },
    { title: 'Notice the subject', body: 'The subject is “the war,” not the North or the South.' },
    { title: 'Connect it to the purpose', body: 'Lincoln wants the nation to reunite, so he avoids naming a winner or a villain here.' },
    { title: 'Write it in one sentence', body: 'Join the choice, the effect and the purpose.' },
  ],
  answer: 'By following a long sentence about what each side intended with the bare “And the war came,” Lincoln makes the war seem larger than anyone’s plans, and so asks both sides to grieve before they blame.',
})}

### In your own essays
Put your strongest word last. Then cut anything that follows it.`,
      blocks: [
        sort('Where is the main idea?', ['At the end, after a delay', 'At the start, with details after it'],
          ['After three appeals, two hearings and a year in jail, she was free.', 'At the end, after a delay', 'You wait through all of it with her.'],
          ['The town changed, losing first its mill, then its school, then its young people.', 'At the start, with details after it', 'The losses pile up after the claim.'],
          ['If the levee fails, if the pumps stop, if the storm turns north, the city will drown.', 'At the end, after a delay', 'Three conditions build the threat.'],
          ['He kept every letter, the angry ones, the polite ones, even the blank one.', 'At the start, with details after it', 'The details fill in the picture.'],
          ['What the report left out, in all its ninety pages, was the dead.', 'At the end, after a delay', 'The last two words carry the weight.']),
      ],
      precheck: ask('Which part of a sentence usually gets the most stress?',
        ['The end', 'The voice lands there, and the reader pauses.'],
        ['The second word', 'This place has no special stress.'],
        ['Any word after a comma', 'A comma alone doesn’t do this.'],
        ['The longest word', 'Position matters more than length.']),
      checkpoints: [
        ask('What is the main effect of the short sentence “And the war came”?',
          ['It makes the war seem to arrive in spite of all that the two sides had planned', 'The contrast with the long sentence before it creates the effect.'],
          ['It shows that Lincoln ran out of time', 'The placement is deliberate.'],
          ['It blames one side for the war', 'The sentence names no side.'],
          ['It adds a cheerful tone', 'The tone is grave.']),
        ask('Which sentence puts the most stress on the children?',
          ['Long after the mill had closed and its owners had moved away, the people still coughing were the children.', 'The sentence delays them and ends on them.'],
          ['The children were still coughing long after the mill had closed and its owners had moved away.', 'The children come first, and the end goes to the owners.'],
          ['The mill closed, the children coughed, and its owners moved away.', 'The children are in the middle.'],
          ['There was coughing among children and others after the mill closed.', 'The children are mixed with others.']),
      ],
      revisit:
        'Look at what is long, what is short, and what comes last. Move the sentence in your mind and ask what is lost. Then connect the arrangement with the writer’s purpose.',
    },
    {
      id: 'STL-1.M',
      ced: 'STL-1.M (skills 7.C, 8.C)',
      title: 'Clear First: Grammar in a Timed Essay',
      minutes: 6,
      summary:
        'Conventions exist so that readers don’t have to guess. The exam doesn’t punish small slips in a timed draft, but errors that block the meaning do cost points.',
      body: String.raw`### Why conventions matter
Readers expect certain patterns. When you follow them, readers forget about the grammar and think about your **idea**. When you break them by accident, readers stop to repair the sentence.

### What the exam says
The course guide is reassuring:
- Small errors that are normal in timed, unrevised writing **don't** lower the score.
- Errors count when there are so many that they **interfere with communication**. An essay like that can't earn the fourth point for evidence and commentary.
- Complicated sentences that don't help the argument **don't** earn the sophistication point.

So spend your time on the argument. Save **two minutes** to reread.

### What to check in two minutes
| Check | Unclear | Clear |
|---|---|---|
| **Who is "they" or "this"?** | *The board met the parents, and they were angry.* | *The board met the parents, who were angry.* |
| **Is it a whole sentence?** | *Which shows her anger.* | *This word shows her anger.* |
| **Do subject and verb agree?** | *The use of short sentences create urgency.* | *The use of short sentences creates urgency.* |
| **Is "this" followed by a noun?** | *This shows...* | *This contrast shows...* |

The last one also improves your **commentary**. When you name what "this" is, you have to know what you are explaining.

### On the multiple-choice section
About half of the multiple-choice questions ask you to act as an **editor** of a draft. They ask what the writer should change, and why. Choose the version that is **clear** and fits the **purpose**. The longest answer isn't the best one by default.

### Write about the text in the present
*Douglass **argues**. Lincoln **places**. Anthony **calls**.* Use the past only for history: *Anthony **was** arrested in 1872.*`,
      blocks: [
        sort('Would this stop a reader from understanding?', ['Small slip: fix it if you have time', 'Blocks the meaning: fix it now'],
          ['Lincoln beleives that both sides share the guilt.', 'Small slip: fix it if you have time', 'The misspelled word is easy to read.'],
          ['When he told him that he was wrong, he left because he did.', 'Blocks the meaning: fix it now', 'Nobody can tell who “he” is.'],
          ['Kelley use numbers to shock her audience.', 'Small slip: fix it if you have time', '“Uses” is correct, but the meaning is clear.'],
          ['The tone which through the repetition of although it seems calm.', 'Blocks the meaning: fix it now', 'There is no complete statement.'],
          ['Its a strong ending because it returns to the first image.', 'Small slip: fix it if you have time', '“It’s” needs an apostrophe, but the sentence works.']),
      ],
      precheck: ask('How do small grammar mistakes affect an AP English Language essay score?',
        ['They don’t lower it unless they make the writing hard to understand', 'Graders know that these are timed drafts.'],
        ['Each mistake costs one point', 'There is no such rule.'],
        ['They stop the essay from being scored', 'The essay is still scored.'],
        ['They matter more than the evidence', 'Evidence and commentary are worth the most points.']),
      checkpoints: [
        ask('Which revision makes “The mayor met the owner after he was fined” clear?',
          ['After the owner was fined, the mayor met him.', 'Now we know who was fined.'],
          ['The mayor met the owner after he had been fined.', '“He” is still unclear.'],
          ['After he was fined, he met him.', 'Now both people are unclear.'],
          ['The mayor met the owner, he was fined.', 'It is unclear, and it is a comma splice.']),
        ask('A student writes long, tangled sentences to sound sophisticated. What do the scoring guidelines suggest?',
          ['Complicated sentences don’t help unless they strengthen the argument', 'The guidelines name this as a way to miss the sophistication point.'],
          ['Long sentences always earn the sophistication point', 'Length earns nothing by itself.'],
          ['Only short sentences are allowed', 'Any length can work.'],
          ['Style isn’t considered', 'A consistently vivid and persuasive style can earn the point.']),
      ],
      revisit:
        'Clear beats clever. Reread for unclear pronouns, fragments and agreement. Put a noun after “this.” Small slips are forgiven, and errors that block the meaning aren’t.',
    },
    {
      id: 'STL-1.N–P',
      ced: 'STL-1.N–P (skills 7.C, 8.C)',
      title: 'Punctuation and Design as Choices',
      minutes: 9,
      summary:
        'Punctuation shows how ideas are related. It can clarify, organize, stress, add information or set a tone. Italics and boldface also create emphasis.',
      body: String.raw`### Each mark has a usual job
| Mark | Usual job | Attention |
|---|---|---|
| **Comma** | Separates parts and adds small details | Low |
| **Semicolon** | Joins two complete, closely related ideas | Medium |
| **Colon** | Promises: here comes the explanation or list | High |
| **Dash** | Interrupts, or adds with force | High |
| **Parentheses** | Add something in a lower voice | Low |
| **Hyphen** | Joins words into one idea (*well-known*) | None |
| **Quotation marks** | Show someone's words, or doubt about a word | Varies |
| **End marks** | Finish, ask or exclaim | Highest |

### Same words, different voice
- *The mayor (who owns the land) supports the plan.*
- *The mayor, who owns the land, supports the plan.*
- *The mayor—who owns the land—supports the plan.*

The first almost hides the fact. The last one wants you to be suspicious.

### Try it
Change one mark in lines by Douglass, Lincoln and Thoreau. Read each version **aloud**.

### Quotation marks can doubt
*The company's "gift" arrived with a contract.* Nobody said "gift" aloud here. The marks tell you that the writer doesn't believe the word.

### Design features
When Anthony's speech was printed, two words were in italics:

> simply exercised my *citizen's right*

The slanted letters do on paper what her voice did in the hall: they stop you on the phrase that her whole case depends on. **Boldface**, headings and white space work in the same way. If everything is emphasized, nothing is.

### Turn it into analysis
- **Weak:** "Douglass uses a comma."
- **Better:** "With only a comma between 'You may rejoice' and 'I must mourn,' Douglass sets the two experiences side by side, so close and yet impossible to join."

Always connect the **mark** with a **relationship** between ideas, and then with the **purpose**.`,
      blocks: [
        { type: 'sim', sim: 'prose-punctuation-lab', props: {} },
        sort('What is the punctuation doing?', ['Announces what follows', 'Interrupts to stress something', 'Lowers the voice for an aside', 'Shows doubt about a word'],
          ['She wanted one thing: a trial.', 'Announces what follows', 'The colon makes you wait for the answer.'],
          ['The report—all four pages of it—took two years.', 'Interrupts to stress something', 'The dashes point at the absurd length.'],
          ['The fee (about the price of a coffee) pays for the bus.', 'Lowers the voice for an aside', 'The comparison is offered quietly.'],
          ['The “volunteers” were told that they had no choice.', 'Shows doubt about a word', 'The marks reject the word.'],
          ['He gave three reasons: cost, time and fear.', 'Announces what follows', 'The colon introduces a list.'],
          ['They promised a park—and built a parking lot.', 'Interrupts to stress something', 'The dash delays the broken promise.']),
      ],
      precheck: ask('What does a colon usually tell the reader?',
        ['An explanation or a list is coming', 'It works like a promise.'],
        ['The sentence is a question', 'A question mark does that.'],
        ['The next words don’t matter', 'It draws attention to them.'],
        ['Someone is being doubted', 'Quotation marks can do that.']),
      checkpoints: [
        ask('How do the dashes work in “The mayor—who owns the land—supports the plan”?',
          ['They stress a detail that may make the reader suspicious', 'The interruption draws attention to a possible motive.'],
          ['They show that the detail is unimportant', 'Parentheses would come closer to that.'],
          ['They join two independent clauses', '“Who owns the land” isn’t independent.'],
          ['They show that the mayor is speaking', 'There are no spoken words here.']),
        ask('Which comment on Douglass’s “You may rejoice, I must mourn” is the strongest?',
          ['The comma holds the two statements so close that the listener feels how far apart the two lives are.', 'It links the mark, the relationship and the effect.'],
          ['Douglass makes a grammar mistake.', 'It judges without considering purpose.'],
          ['Douglass uses a comma to separate two parts.', 'It describes the mark but not its effect.'],
          ['The sentence is short and easy to read.', 'It says nothing about the contrast.']),
      ],
      revisit:
        'Know each mark’s usual job. Swap it for another in your mind and listen to the change. Then explain the relationship it shows and how that serves the purpose. Italics and bold are emphasis on paper.',
    },
  ],
};

export default pack;
