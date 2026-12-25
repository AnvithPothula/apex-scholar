/**
 * AP English Language and Composition Unit 6 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024. Sections follow the unit's essential knowledge codes: synthesis
 * (CLE-1.P), credibility (CLE-1.Q), position and perspective (CLE-1.R), bias
 * and limitations (CLE-1.S, CLE-1.T), skills 3.A and 4.A; revising a thesis
 * for new evidence (CLE-1.U), skills 3.B and 4.B; tone and shifts in tone
 * (STL-1.D–F), skills 7.A and 8.A. Claims about Question 1 are checked against
 * the CED's exam description (printed p. 109) and scoring guidelines (printed
 * pp. 125–128).
 *
 * The town of Millbrook and its sources are invented, and the pack says so.
 * Passages by Frederick Douglass (1852; Project Gutenberg #202) and W. E. B. Du
 * Bois (1903; #408) are public domain. One new simulation, thesis-lab, written
 * for this unit. The McCreary ELA book is general argument writing, so nothing
 * is adapted from it.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });

const pack = {
  slug: 'ap-english-language-and-composition/unit-6',
  subject: 'AP English Language and Composition',
  unit: 'Unit 6: Synthesis, Bias, and Tone',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'Real arguments use sources that disagree. This unit is about working with them: choosing what to use, seeing where each source comes from, ' +
    'admitting its limits, and changing your thesis when new evidence says you should. Then it returns to style: how a writer’s tone shows an attitude, and what it means when the tone shifts.',
  sections: [
    {
      id: 'CLE-1.P',
      ced: 'CLE-1.P (skills 3.A, 4.A)',
      title: 'Synthesis: Putting Sources to Work',
      minutes: 8,
      summary:
        'To synthesize, draw on arguments from several sources, choose the most relevant information, and make it part of your own argument. Your claim leads, and the sources serve it.',
      body: String.raw`### What synthesis is, and isn't
| Summary | Synthesis |
|---|---|
| Source A says... Source B says... | **I** claim... and A and B help me show it |
| Organized by source | Organized by **your claims** |
| Sources sit side by side | Sources **answer** each other |

### Question 1 on the exam
You get **six sources** on one topic. Two are visual, and at least one of those has numbers. You write an essay that uses **at least three** and develops **your own position**. It is worth 6 points: 1 for the thesis, 4 for evidence and commentary, 1 for sophistication.

Using fewer than three sources limits you to 1 point out of 4 for evidence, at best.

### Choose, then combine
1. **Read for positions.** Write a five-word note beside each source: what does it want?
2. **Choose your position**, and a reason for it.
3. **Pick details, not whole sources.** One number or one phrase is often enough.
4. **Make sources talk.** Put two in the same paragraph when one supports, limits or explains the other.

### See the difference
Millbrook is an invented town that is thinking about closing Main Street to cars.

**Side by side:** "Source A says that 30 percent more people came. Source B says café sales rose."

**Synthesis:** "Closing the street brings customers as well as crowds: when 30 percent more people came to Main Street (Source A), nearly every café sold more (Source B)."

The second version starts with a **claim**, and the two sources become one piece of reasoning.

### Name your sources
Write *(Source A)* or name the author in your sentence. Do it for quotations, paraphrases and summaries.`,
      blocks: [
        sort('Summary or synthesis?', ['Summary', 'Synthesis'],
          ['Source C is about the hardware store. Source D is about parking.', 'Summary', 'It reports topics one after another.'],
          ['The street is not open to everyone if the closest spaces disappear, a cost that the crowd counts in Source A can’t show (Source D).', 'Synthesis', 'One source shows what another leaves out.'],
          ['First, I will discuss Source A, and then I will discuss Source B.', 'Summary', 'The essay is organized by source.'],
          ['Saturdays are the easiest place to start, because the crowds came then (Source A) and the buses already go around (Source E).', 'Synthesis', 'Two sources support one claim for one reason.'],
          ['In Source E, the bus agency gives information about two routes.', 'Summary', 'There is no claim yet.']),
      ],
      precheck: ask('In a synthesis essay, what should lead each body paragraph?',
        ['Your own claim', 'The sources support it.'],
        ['A long quotation', 'A quotation needs a claim to support.'],
        ['The name of the source', 'That usually leads to summary.'],
        ['A definition of synthesis', 'Readers want your argument.']),
      checkpoints: [
        ask('Which sentence synthesizes two sources?',
          ['Shoppers came, but not every shop gained: cafés sold more (Source B), while a store that sells lumber lost customers (Source C).', 'It makes a claim that needs both sources.'],
          ['Source B is about cafés, and Source C is about a hardware store.', 'It lists topics.'],
          ['Source B is right.', 'It judges one source with no reasoning.'],
          ['Many sources discuss Main Street in different ways.', 'It is too general to support anything.']),
        ask('A student writes a strong essay on Question 1 but uses only two of the six sources. What happens in the evidence row?',
          ['The score is limited, because higher scores need evidence from at least three sources.', 'Two sources match the description for 1 point.'],
          ['Nothing, because quality matters more than number.', 'The rubric names a minimum of three.'],
          ['The essay gets zero points in total.', 'It can still earn other points, including the thesis.'],
          ['The student must use all six.', 'The task asks for at least three.']),
      ],
      revisit:
        'Synthesis = your claim, supported by chosen details from several sources that connect to each other. Organize by claim, not by source. Question 1: six sources, use at least three, cite them, and take a position.',
    },
    {
      id: 'CLE-1.Q–R',
      ced: 'CLE-1.Q–R (skill 3.A)',
      title: 'Credibility, Position and Perspective',
      minutes: 7,
      summary:
        'Some sources are more reliable than others. A position is what a source argues; a perspective is where it argues from. Two sources can share a position and have very different perspectives.',
      body: String.raw`### How much can you trust it?
| Question | Why it matters |
|---|---|
| **Who** wrote it, and what do they know? | Expertise in one field doesn't carry over to all |
| **How** do they know? | A count beats a guess |
| **When** was it written? | Old numbers can mislead |
| **Why** was it written? | To inform, to sell or to win a vote |

The short introduction above each exam source answers some of these. **Read it first.**

A source doesn't have to be neutral to be useful. The hardware store owner isn't an expert on traffic, but is the best source on what happened to that store.

### Position and perspective
- **Position:** the side a source takes. *Close the street.*
- **Perspective:** the background, interests and expertise it comes from. *A doctor who treats asthma.*

These three share **one position**. Look at how different their reasons are:

| Who wants the street closed | Perspective | Reason |
|---|---|---|
| Café owner | Business | More people walk past the tables |
| Doctor | Health | Less exhaust for patients to breathe |
| Father of two | Family | A safe place for children to walk |

### Why this helps your essay
"Three sources agree" is thin. "A café owner, a doctor and a parent agree **for three separate reasons**" is stronger, because the claim no longer depends on one interest.

It works the other way too. Two people with the **same** perspective can disagree. Two shop owners may reach opposite positions, because one sells coffee and the other sells lumber.`,
      blocks: [
        sort('Is this a position or a perspective?', ['Position', 'Perspective'],
          ['The town should add a bus lane.', 'Position', 'It says what should happen.'],
          ['She has driven a city bus for twenty years.', 'Perspective', 'It tells you where she speaks from.'],
          ['School should start at 8:45.', 'Position', 'Someone could argue against it.'],
          ['He owns three parking garages downtown.', 'Perspective', 'It is an interest that shapes his view.'],
          ['The museum must return the statue.', 'Position', 'It takes a side.'],
          ['They grew up in the village the statue came from.', 'Perspective', 'It is their background.']),
      ],
      precheck: ask('What is a perspective?',
        ['The background, interests and expertise that shape a view', 'It explains where a position comes from.'],
        ['The side a writer takes', 'That is a position.'],
        ['A piece of statistical evidence', 'Evidence can come from any perspective.'],
        ['The last sentence of an essay', 'It isn’t a part of an essay.']),
      checkpoints: [
        ask('A nurse and a taxi driver both oppose a new highway. What do they share?',
          ['A position, but probably not a perspective', 'They take the same side and come from different experiences.'],
          ['A perspective, but not a position', 'It is the other way around.'],
          ['Both a position and a perspective', 'Their work gives them different views of the road.'],
          ['Neither one', 'They both oppose the highway.']),
        ask('Which source is most credible on how many people used a park last month?',
          ['A count made by staff at each entrance every day', 'The method fits the question.'],
          ['A letter from a neighbor who often sees crowds', 'It is honest but partial.'],
          ['A famous actor’s comment about the park', 'Fame isn’t expertise.'],
          ['An ad from the park’s snack bar', 'It is trying to sell something.']),
      ],
      revisit:
        'Ask who, how, when and why. Position = the side taken. Perspective = background, interests and expertise. Agreement from different perspectives is stronger than agreement from one.',
    },
    {
      id: 'CLE-1.S–T',
      ced: 'CLE-1.S–T (skills 3.A, 4.A)',
      title: 'Bias and Limitations',
      minutes: 8,
      summary:
        'Strong arguments admit what their evidence can’t show and account for it in their reasoning. One sign of bias is how far a source ignores other positions.',
      body: String.raw`### Two different problems
- **Bias:** the source leans toward one side.
- **Limitation:** the evidence, even if fair, can only show so much.

| Source | Possible bias | Limitation |
|---|---|---|
| Café owners' group | Gains from more visitors | Covers cafés, not other shops |
| City count | The city planned the trial | Four Saturdays, all in June |

### A quick test for bias
**Does the source mention anyone who disagrees?** The less it considers other positions, the more biased it is likely to be.

- *"Everyone loves the new street."* It leaves people out.
- *"Most visitors liked it, though two shops lost sales."* It leans one way and still shows you the other side.

Having a strong opinion isn't bias by itself. **Hiding the other side** is the warning sign.

### Don't throw the source away
A biased source can still give you true facts. Tell your reader what you see, and then use it with care.

### Account for it
**Ignoring the limit:** "The count proves that closing the street works."

**Admitting it and stopping:** "The count was only in June."

**Accounting for it:** "The count covers only four June Saturdays, so it can't tell us about winter. It does show that people will come when the weather is good, which is reason enough to try a summer season."

The last version **shrinks the claim** until the evidence can carry it.`
        + '\n\n' + steps({
          title: 'Use a biased source fairly: a café owners’ group reports that sales rose on car-free Saturdays.',
          steps: [
            { title: 'Name the interest', body: 'Cafés gain when people walk by, so the group has a reason to report good news.' },
            { title: 'Ask what it leaves out', body: 'It says nothing about shops whose customers need a car.' },
            { title: 'Find what is still useful', body: 'Sales figures are facts, and they match the city’s count of visitors.' },
            { title: 'Write a claim it can carry', body: 'Limit the claim to cafés, and let another source speak for other shops.' },
          ],
          answer: 'The café owners have every reason to praise the plan, but their higher sales match the city’s own count; what they can’t tell us is how the street works for shops whose customers arrive by truck.',
        }),
      blocks: [
        sort('What does the writer do with the limitation?', ['Ignores it', 'Admits it', 'Accounts for it'],
          ['The survey proves that all teenagers hate mornings.', 'Ignores it', 'A survey can’t prove that about everyone.'],
          ['The survey asked only one school.', 'Admits it', 'True, but the reasoning doesn’t change.'],
          ['The survey asked only one school, so it can’t speak for the state, but it is the school this policy would affect.', 'Accounts for it', 'It explains why the evidence still matters.'],
          ['This ad shows that the drink is healthy.', 'Ignores it', 'The ad’s purpose is to sell.'],
          ['The data is ten years old; since phone use has grown since then, it probably understates the problem.', 'Accounts for it', 'The limit becomes part of the reasoning.'],
          ['It should be noted that the author works for the company.', 'Admits it', 'So what? The sentence doesn’t say.']),
      ],
      precheck: ask('What is the best sign that a source may be biased?',
        ['It never mentions other positions', 'How little it considers others shows its bias.'],
        ['It takes a position', 'Taking a side is normal in an argument.'],
        ['It uses numbers', 'Numbers can be fair or not.'],
        ['It is short', 'Length doesn’t show bias.']),
      checkpoints: [
        ask('Which sentence accounts for a limitation best?',
          ['Because the trial ran only in June, it supports a summer program and not a permanent closure.', 'The claim is cut to fit the evidence.'],
          ['The trial ran only in June.', 'It admits the limit and stops.'],
          ['The trial proves that the street should close forever.', 'It ignores the limit.'],
          ['No trial can ever prove anything.', 'It throws out useful evidence.']),
        ask('A tobacco company publishes a report that says a smoking ban would hurt restaurants. How should you treat it?',
          ['Point out its interest and check its numbers against an independent source', 'It may contain facts, but it needs support.'],
          ['Reject every fact in it as false', 'Bias isn’t proof of a false number.'],
          ['Trust it, because companies know their business', 'It has a strong reason to oppose the ban.'],
          ['Use it without comment', 'Readers will notice the interest and trust you less.']),
      ],
      revisit:
        'Bias = leaning toward a side; limitation = what evidence can’t show. Sources that ignore other positions are more biased. Don’t just admit a limit: change or shrink the claim so that the evidence can carry it.',
    },
    {
      id: 'CLE-1.U',
      ced: 'CLE-1.U (skills 3.B, 4.B)',
      title: 'Revising a Thesis for New Evidence',
      minutes: 8,
      summary:
        'New evidence may mean that you need to revise the thesis, the line of reasoning or both. Revising isn’t giving up. It makes the claim more exact.',
      body: String.raw`### Three things new evidence can do
| It can... | Then you... |
|---|---|
| **Support** your thesis | Keep it, and add the evidence |
| **Limit** your thesis | Narrow it: *when? where? for whom?* |
| **Contradict** your thesis | Change it, or show why the evidence is weak |

### Ways to revise
Start with: *Millbrook should close Main Street to cars.*

- **Limit the time:** ...on Saturdays.
- **Add a condition:** ...as long as it keeps accessible parking.
- **Name the exception:** ...except for morning deliveries.
- **Concede first:** *Although some shops will lose sales*, Millbrook should...

### Revise the reasoning too
If the thesis gains a condition, a paragraph has to explain it.

| Old plan | New plan |
|---|---|
| 1. Crowds came | 1. Crowds came, on Saturdays |
| 2. Cafés earned more | 2. Some shops and residents paid a price |
| 3. So close the street | 3. Parking and delivery rules solve most of it |

### Don't back out
Revising toward **no position** is a mistake. "There are advantages and disadvantages" can't earn the thesis point. A good revision is **more specific**, not weaker.

### Try it
Begin with one source and the boldest thesis. Add sources one at a time, and find out when it breaks. Which thesis survives all five?`,
      blocks: [
        { type: 'sim', sim: 'thesis-lab' },
        sort('Which revision fits the new evidence?', ['Keep the thesis', 'Narrow it', 'Change it'],
          ['Thesis: School gardens improve science grades. New: three more schools report the same result.', 'Keep the thesis', 'The evidence supports it.'],
          ['Thesis: Later start times help students. New: they help high schools and make no difference in grade 5.', 'Narrow it', 'Say which students.'],
          ['Thesis: The new road made traffic faster. New: trips now take longer at every hour.', 'Change it', 'The evidence contradicts the whole claim.'],
          ['Thesis: Tablets replace textbooks well. New: students remember less from screens when texts are long.', 'Narrow it', 'The claim may still hold for short texts.']),
      ],
      precheck: ask('You find good evidence against part of your thesis. What should you do?',
        ['Revise the thesis so that it accounts for the evidence', 'It becomes more exact and easier to defend.'],
        ['Leave the evidence out', 'Readers may know about it, and it weakens your credibility.'],
        ['Drop your position and list both sides', 'You still need a position.'],
        ['Add stronger adjectives', 'Louder isn’t truer.']),
      checkpoints: [
        ask('Thesis: “Cities should make buses free.” New evidence: ridership rose, but one city had to cut evening routes to pay for it. Which revision is best?',
          ['Cities should make buses free if they can fund it without cutting service.', 'It keeps a position and accounts for the cost.'],
          ['Free buses have pros and cons.', 'It takes no position.'],
          ['Cities should make buses free, no matter what.', 'It ignores the evidence.'],
          ['Buses are an important part of many cities.', 'It is a fact, not a thesis.']),
        ask('You add “as long as it keeps accessible parking” to your thesis. What else must change?',
          ['The line of reasoning, so that one part explains why the parking matters', 'A new condition needs support.'],
          ['Nothing, because the thesis is separate from the body', 'The body has to defend the thesis.'],
          ['The topic of the essay', 'The topic is the same.'],
          ['The number of sources, which must now be six', 'No rule says that.']),
      ],
      revisit:
        'New evidence can support, limit or contradict. Limit the time or place, add a condition, name an exception, or concede. Change the line of reasoning to match. Get more specific, and keep a position.',
    },
    {
      id: 'STL-1.D–E',
      ced: 'STL-1.D–E (skills 7.A, 8.A)',
      title: 'Tone',
      minutes: 7,
      summary:
        'Tone is a writer’s attitude or feeling about a subject, shown through word choice and style. Readers infer it, mostly from the connotations of words.',
      body: String.raw`### You infer it
Writers rarely say "I am angry." You work it out from the **connotations** of their words, positive or negative, and from how the sentences sound.

The same meeting, three tones:

| Sentence | Tone |
|---|---|
| "The council **heard** from forty residents." | Neutral |
| "The council **finally listened** to forty residents." | Impatient, then relieved |
| "The council **sat through** forty residents." | Mocking or weary |

### Douglass's word choice
In 1852 Frederick Douglass, who had escaped slavery, was asked to speak for the Fourth of July. He tells the crowd what the invitation feels like:

> To drag a man in fetters into the grand illuminated temple of liberty, and call upon him to join you in joyous anthems, were inhuman mockery and sacrilegious irony.

*Fetters* are chains. *Sacrilegious* means insulting to something holy.

- **"drag"** and **"fetters"** are violent words.
- **"grand illuminated temple"** is bright and holy.
- Put together, they make the celebration itself look cruel.

The tone is **indignant**: angry about something unfair.

### Find an exact word
"Positive" and "negative" are a start. Go one step further.

| Too general | More exact |
|---|---|
| Negative | *indignant, bitter, weary, scornful, alarmed* |
| Positive | *hopeful, admiring, playful, grateful, proud* |
| Neutral | *detached, measured, matter-of-fact* |

Two words can catch a mixed tone: *respectful but firm*.

### Write it as analysis
**Weak:** "Douglass uses an angry tone."

**Strong:** "By placing 'fetters' inside a 'temple of liberty,' Douglass creates an indignant tone that makes his listeners see their own holiday as an insult."`,
      blocks: [
        sort('Which tone does the sentence carry?', ['Admiring', 'Scornful', 'Alarmed', 'Detached'],
          ['The mayor unveiled yet another “bold vision” that nobody asked for.', 'Scornful', '“Yet another” and the quotation marks mock the plan.'],
          ['The bridge opened in 1931 and carries 9,000 cars a day.', 'Detached', 'It gives facts with no judgment.'],
          ['With nothing but a borrowed saw, she built a school.', 'Admiring', '“Nothing but” makes the act look greater.'],
          ['The wells are dropping, and no one is watching the gauge.', 'Alarmed', 'It points to danger that people ignore.'],
          ['He graced us with his presence for eleven minutes.', 'Scornful', 'The polite phrase is meant ironically.'],
          ['The report lists four causes and two possible repairs.', 'Detached', 'Plain nouns and verbs carry no attitude.']),
      ],
      precheck: ask('How do readers usually discover a writer’s tone?',
        ['They infer it from word choice, especially connotations', 'Writers seldom name their own attitude.'],
        ['They find a sentence that states it', 'That is rare.'],
        ['They look at the title only', 'A title may help, but the evidence is in the words.'],
        ['They ask how the topic makes them feel', 'That is the reader’s feeling, not the writer’s.']),
      checkpoints: [
        ask('“The committee has once again discovered a reason to wait.” What is the tone?',
          ['Sarcastic', '“Once again” and “discovered” suggest that the reason is an excuse.'],
          ['Grateful', 'Nothing in the sentence thanks them.'],
          ['Neutral', '“Once again” carries a judgment.'],
          ['Frightened', 'The sentence shows annoyance, not fear.']),
        ask('Which sentence analyzes tone best?',
          ['The word “drag” makes the invitation sound like violence, which gives the passage its indignant tone.', 'It joins a word, its connotation and an exact tone.'],
          ['The tone is very strong and uses diction.', 'All writing uses diction.'],
          ['The author’s tone is good.', 'It judges and doesn’t describe.'],
          ['The tone is about the Fourth of July.', 'That is the subject.']),
      ],
      revisit:
        'Tone = the writer’s attitude, inferred from connotation and style. Use an exact word such as indignant or detached. Analysis = word + connotation + tone + effect on the audience.',
    },
    {
      id: 'STL-1.F',
      ced: 'STL-1.F (skills 7.A, 8.A)',
      title: 'When the Tone Shifts',
      minutes: 8,
      summary:
        'A change in tone from one part of a text to another can show that the writer is qualifying, refining or reconsidering a view. Find the turn, then explain what changed.',
      body: String.raw`### Why writers shift
| A shift can show... | Which means... |
|---|---|
| **Qualification** | "Yes, but only so far" |
| **Refinement** | "Let me be more exact" |
| **Reconsideration** | "I see this differently now" |

### Look for the hinge
- Words: **but, yet, however, still, so far as**
- Pronouns: *we* becomes *you*, or *they* becomes *we*
- Sentences: long ones become short, or the reverse

### Douglass turns
Early in his speech, Douglass praises the nation's founders. He imagines how gladly he would join the party if liberty belonged to everyone. Then:

> But, such is not the state of the case. I say it with a sad sense of the disparity between us.

And a few lines later:

> This Fourth of July is yours, not mine. You may rejoice, I must mourn.

- The **hinge** is "But."
- The **pronouns** split the room: *yours* and *mine*, *you* and *I*.
- The **sentences** become short and balanced.

The praise before the turn matters. His listeners have already agreed with him about liberty, so they can't easily reject what follows.

### Du Bois qualifies
In 1903 W. E. B. Du Bois wrote about Booker T. Washington, a leader he respected and disagreed with. The first half of his sentence supports Washington:

> So far as Mr. Washington preaches Thrift, Patience, and Industrial Training for the masses, we must hold up his hands and strive with him...

The second half begins "But so far as Mr. Washington apologizes for injustice," and ends:

> ...we must unceasingly and firmly oppose them.

The same phrase, **"so far as,"** measures both his praise and his criticism. That is **qualification**: he agrees up to a line, and he shows where the line is.

### Write about a shift
Use this frame: *At first..., but after "[hinge]," ..., which shows...*`
        + '\n\n' + steps({
          title: 'Explain a shift: “This Fourth of July is yours, not mine. You may rejoice, I must mourn.”',
          steps: [
            { title: 'Before', body: 'Douglass sounds admiring as he describes what the nation won.' },
            { title: 'The hinge', body: '“But, such is not the state of the case.”' },
            { title: 'After', body: 'He sounds sorrowful and accusing. Short sentences set “you” against “I.”' },
            { title: 'What it shows', body: 'He hasn’t changed his mind about liberty. He is showing who has been left out of it.' },
          ],
          answer: 'Douglass moves from admiration to accusation after “But,” and the split between “yours” and “mine” shows that he still believes in the nation’s ideals and condemns its failure to share them.',
        }),
      blocks: [
        sort('What does the shift show?', ['Qualification', 'Refinement', 'Reconsideration'],
          ['I support the plan, but only if renters are protected.', 'Qualification', 'The support has a limit.'],
          ['The city is unfair. More exactly, it is unfair to people who work at night.', 'Refinement', 'The claim becomes more exact.'],
          ['For years I called the wall ugly. This spring, watching the painters, I began to doubt myself.', 'Reconsideration', 'The writer’s view is changing.'],
          ['Phones do connect us. Up to a point.', 'Qualification', 'The second sentence limits the first.'],
          ['I came to the hearing certain. I left it with questions.', 'Reconsideration', 'New experience has shaken a view.']),
      ],
      precheck: ask('A writer praises a policy for two paragraphs and then writes “Still, its costs fall on the poorest.” What does the shift suggest?',
        ['The writer is qualifying the praise', '“Still” marks a limit to the approval.'],
        ['The writer has forgotten the earlier point', 'The word “still” shows that it is remembered.'],
        ['The text has two authors', 'One writer can hold a mixed view.'],
        ['The praise was a grammar mistake', 'It is part of the argument.']),
      checkpoints: [
        ask('Why does Douglass praise the founders before he criticizes the nation?',
          ['So that his audience agrees about liberty before he shows them who is denied it', 'The praise makes the accusation harder to refuse.'],
          ['Because he thinks the nation has no faults', 'The rest of the speech says otherwise.'],
          ['Because every speech must begin with praise', 'It is a choice for this audience.'],
          ['To make the speech longer', 'The order serves his purpose.']),
        ask('In the sentence by Du Bois, what does repeating “so far as” do?',
          ['It marks how far he agrees and where he begins to oppose', 'The parallel phrases make his judgment look measured.'],
          ['It shows that he can’t decide', 'He states both judgments firmly.'],
          ['It proves that Washington was wrong about everything', 'The first half supports him.'],
          ['It tells the reader how far away Washington lives', 'The phrase isn’t about distance here.']),
      ],
      revisit:
        'A shift in tone can show qualification, refinement or reconsideration. Look for hinge words, pronoun changes and sentence length. Frame: At first..., but after “...,” ..., which shows...',
    },
  ],
};

export default pack;
