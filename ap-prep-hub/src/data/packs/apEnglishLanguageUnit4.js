/**
 * AP English Language and Composition Unit 4 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024 (the current edition). Sections follow the unit's essential knowledge
 * codes: introductions (RHS-1.I) and conclusions (RHS-1.J), skills 1.A and
 * 2.A; a thesis that previews the line of reasoning (CLE-1.O), skills 3.B and
 * 4.B; comparison-contrast (REO-1.G, REO-1.K) and definition and description
 * (REO-1.L), skills 5.C and 6.C. CLE-1.O says a thesis may preview the
 * structure but need not list the points, so the pack teaches the preview as
 * an option, not a three-point formula. Example passages are public domain
 * (Lincoln 1863 and 1864, Douglass 1852, Dickens 1854). The McCreary ELA book
 * is general argument writing, not this unit's content, so nothing is adapted.
 * One simulation, frame-builder (an opening and a closing judged against
 * three rhetorical situations), plus two sorts.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-english-language-and-composition/unit-4',
  subject: 'AP English Language and Composition',
  unit: 'Unit 4: Introductions, Conclusions, and Methods of Development',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'Unit 3 built the middle of an argument. Unit 4 is about its edges: an introduction that brings a particular audience ' +
    'into the argument, a conclusion that tells them why it mattered, and a thesis that can hint at the route in between. ' +
    'It adds two more methods of development: comparison-contrast and definition or description.',
  sections: [
    {
      id: 'RHS-1.I',
      ced: 'RHS-1.I (skills 1.A, 2.A)',
      title: 'Introductions',
      minutes: 7,
      summary:
        'An introduction presents the subject (and sometimes the writer) to the audience and often states the thesis. ' +
        'It can orient, engage or focus the reader with a quotation, an anecdote, a question, a statistic, context or a scenario. ' +
        'The right choice depends on who is reading and why.',
      body: String.raw`### What an introduction does
The CED gives an introduction three possible jobs (RHS-1.I):
- **Introduce** the subject, and sometimes the writer, to the audience.
- **Present the thesis**, often but not always.
- **Orient, engage or focus** the audience.

Writers do that last job with one of a handful of moves:

| Move | Example opening (a trail on an old rail line) |
|---|---|
| Anecdote | "Last spring my neighbor Ana stopped walking to the pharmacy." |
| Statistic or data | "The line has sat empty for eleven years." |
| Question | "How many of us have driven a child three blocks because the walk wasn't safe?" |
| Quotation | A line from the city's own plan, or from someone affected |
| Scenario | "Picture a Saturday morning on the line…" |
| Context | The history or background a reader needs first |

### A famous example
Lincoln opens the Gettysburg Address (1863) with context, not a story:

> Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.

His audience stood on a battlefield. Before saying anything about the dead, he places the war inside the nation's founding promise, which is the frame for everything that follows.

### Fit the situation
No move is best in general. A statistic suits a city council deciding a budget; the same statistic can bore a newspaper reader who hasn't decided to care yet. Ask who is reading, what they already believe, and what they need first.

### Openings that waste the reader's time
- **The sweeping generalization**: "Since the beginning of time…" It could start any essay, so it tells this reader nothing.
- **The dictionary definition**: "Webster's defines freedom as…" It defines a word nobody asked about.
- **Restating the prompt**: the reader wrote the prompt; repeat it and you have spent a paragraph saying nothing.

### On the exam
No rubric row scores the introduction by itself. Readers look for a **defensible thesis** (the 1-point Thesis row), and most essays put it at the end of the introduction, where it is easy to find. With about 40 minutes per essay, two or three focused sentences and a thesis are plenty.`,
      precheck: {
        question: 'A student opens an essay about phone bans with: "Throughout history, humans have always used tools." What is the problem?',
        choices: [
          'It is a sweeping generalization that could open any essay, so it does not orient this reader to this argument',
          'It is too short to be an introduction',
          'It uses a statistic without a source',
          'It states the thesis too early',
        ],
        answer: 0,
        explanations: [
          'Correct. An opening should introduce this subject to this audience; a claim about all of history does neither.',
          'Incorrect. Length is not the problem; the content is generic.',
          'Incorrect. There is no statistic in it.',
          'Incorrect. It contains no thesis at all.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does Lincoln begin the Gettysburg Address with "Four score and seven years ago…"?',
          choices: [
            'To place the war and the dead inside the nation\'s founding promise, the frame for the rest of the speech',
            'To tell an anecdote about his own childhood',
            'To give a statistic about the battle\'s casualties',
            'To define the word "nation" for an audience that did not know it',
          ],
          answer: 0,
          explanations: [
            'Correct. The opening supplies context: the country was founded on equality, and the war tests whether it can last.',
            'Incorrect. The opening is about the founding, not Lincoln\'s life.',
            'Incorrect. "Four score and seven" counts years since 1776, not casualties.',
            'Incorrect. He assumes the audience knows the word; he reminds them of what the nation promised.',
          ],
        },
        {
          question: 'A student is writing to the school board, which must vote on a budget item next week. Which opening best fits?',
          choices: [
            'A two-sentence summary of what the item costs and how many students it would serve',
            '"Since ancient times, education has been important to every society."',
            'A long personal story that reaches the budget item in the third paragraph',
            '"Webster\'s Dictionary defines budget as an estimate of income and expenditure."',
          ],
          answer: 0,
          explanations: [
            'Correct. Board members deciding a vote need the facts of the decision first; context and data orient them.',
            'Incorrect. A sweeping generalization tells this audience nothing about the vote.',
            'Incorrect. A short anecdote can work, but one that delays the point loses readers who have a decision to make.',
            'Incorrect. A dictionary definition of a word everyone knows wastes the opening.',
          ],
        },
      ],
      revisit:
        'Introductions introduce the subject, may state the thesis, and orient/engage the audience (anecdote, statistic, question, ' +
        'quotation, scenario, context). Pick the move for this audience. Avoid "since the beginning of time", dictionary openings and restating the prompt.',
    },
    {
      id: 'RHS-1.J',
      ced: 'RHS-1.J (skills 1.A, 2.A)',
      title: 'Conclusions',
      minutes: 9,
      summary:
        'A conclusion brings the argument to a unified end. It can restate the thesis, but its real work is telling the audience ' +
        'why the argument matters: its broader significance, what to do, what follows from it, or an image to remember.',
      body: String.raw`### What a conclusion can do
RHS-1.J lists the options. A conclusion may:
- explain the argument's **significance in a broader context**,
- make **connections** or **explain implications**,
- **call the audience to act**, or suggest a change in behavior or attitude,
- **propose a solution**,
- leave the audience with a **compelling image**,
- **connect back to the introduction**,
- **summarize** the argument.

All of these are allowed. Summary is the weakest on its own: the reader just read your points.

### A famous example
Lincoln ends the Gettysburg Address by turning from the dead to the living:

> …that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.

He doesn't summarize the battle. He explains what it means for the whole country and gives his listeners a task. He also returns to his opening: a nation "conceived in Liberty" now needs "a new birth of freedom."

### Two common mistakes
- **A new point.** "Also, phones can cause eye strain." A conclusion unifies the argument; a fresh, unsupported claim leaves it loose.
- **"In conclusion" plus a copy of the thesis.** Not wrong, just empty. Say what the argument adds up to.

### On the exam
The **Sophistication** point (0 or 1) on the synthesis and argument essays can be earned by, among other things, explaining an argument's implications or limitations in a broader context. A conclusion that does that is one place to show it, though the point judges the whole essay, and it must be part of the argument, not a single phrase. Sweeping openers like "In a world where…" are the CED's own example of what does *not* earn it.

Try it below. Pick an opening and a closing, then change the audience without touching your sentences.`,
      blocks: [{ type: 'sim', sim: 'frame-builder' }],
      precheck: {
        question: 'An essay arguing for a later school start ends: "Also, schools should serve healthier lunches." What is wrong with this conclusion?',
        choices: [
          'It introduces a new, unsupported point instead of bringing the argument to a unified end',
          'It calls the audience to act',
          'It is too short',
          'It does not begin with "In conclusion"',
        ],
        answer: 0,
        explanations: [
          'Correct. RHS-1.J: a conclusion unifies the argument. A new claim at the end leaves it loose.',
          'Incorrect. A call to action is a legitimate conclusion; this sentence is a new argument, not an ask.',
          'Incorrect. Short conclusions can be strong; the problem is the new topic.',
          'Incorrect. "In conclusion" is never required.',
        ],
      },
      checkpoints: [
        {
          question: 'How does the end of the Gettysburg Address connect to its opening?',
          choices: [
            'A nation "conceived in Liberty" becomes a nation that needs "a new birth of freedom"',
            'It repeats the number "four score and seven"',
            'It lists the battle\'s events in order',
            'It does not connect; it introduces a new subject',
          ],
          answer: 0,
          explanations: [
            'Correct. The birth image returns: the founding promise must be renewed by the living.',
            'Incorrect. The number appears only at the start.',
            'Incorrect. Lincoln never narrates the battle.',
            'Incorrect. The ending deliberately echoes the opening.',
          ],
        },
        {
          question: 'A student writing a letter to neighbors worried about noise from a proposed trail wants a strong conclusion. Which fits best?',
          choices: [
            'Propose a solution: the plan includes fences, plantings and a dusk closing time',
            'Summarize: "In conclusion, the trail is good for health, safety and the economy."',
            'Add a new point: "The trail could also host a farmers\' market."',
            'Describe a busy weekend with crowds on the trail',
          ],
          answer: 0,
          explanations: [
            'Correct. It meets this audience\'s worry directly, which is what will move them.',
            'Incorrect. Allowed, but it ignores the readers\' concern and ends flat.',
            'Incorrect. A new, unsupported claim does not unify the argument.',
            'Incorrect. A crowded trail is exactly what these readers fear.',
          ],
        },
      ],
      revisit:
        'Conclusions unify the argument: broader significance, implications, call to action, solution, compelling image, return to ' +
        'the opening, or summary (weakest alone). Never a new point. Lincoln: "new birth of freedom" answers "conceived in Liberty".',
    },
    {
      id: 'CLE-1.O',
      ced: 'CLE-1.O (skills 3.B, 4.B)',
      title: 'A Thesis That Previews the Reasoning',
      minutes: 7,
      summary:
        'A thesis must make a claim that needs proof or defense. It may also preview the line of reasoning, hinting at how ' +
        'the argument will unfold. It does not have to list the points, the parts of the text to analyze, or the evidence.',
      body: String.raw`### First, a claim someone could dispute
A thesis requires **proof or defense**. If no reasonable person would argue, it isn't a thesis.
- Fact: "Many schools have banned phones."
- Announcement: "This essay will discuss phone bans."
- Thesis: "Our school should ban phones during class but allow them at lunch."

### Then, an optional preview
CLE-1.O: a thesis **may** preview the line of reasoning. A preview tells the reader the route:

> Our school should ban phones during class but allow them at lunch, **because the ban protects attention where it matters most without treating students as untrustworthy**.

The bold part signals two lines of reasoning: attention in class, and respect for students. The reader can predict the body paragraphs.

### A preview is not a list
The CED is explicit: a thesis does **not** have to list the points, the aspects to analyze, or the evidence. The "three-prong" thesis ("…because of A, B and C") is one way to preview, not a requirement, and it can box you into three thin paragraphs. A preview can be a single idea that implies a structure, like the example above.

### On the exam
The Thesis row is worth 1 point on all three essays. The thesis must respond to the prompt with a defensible position; restating the prompt or only summarizing a source earns 0. On the rhetorical analysis essay, a defensible thesis analyzes the writer's rhetorical choices instead of just naming them.

Sort the statements below.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Prompt: should your school ban phones during class? Sort each statement.',
            buckets: ['Thesis that previews the reasoning', 'Thesis, no preview', 'Not a thesis'],
            items: [
              { label: 'Our school should ban phones in class, because a phone on the desk pulls attention even when it is silent.', bucket: 0, why: 'A defensible claim plus the reason the body will develop.' },
              { label: 'A class-time phone ban would help students focus and also prepare them for workplaces with similar rules.', bucket: 0, why: 'It claims a position and signals two lines of reasoning.' },
              { label: 'Our school should not ban phones during class.', bucket: 1, why: 'Defensible, but it gives no hint of the reasoning.' },
              { label: 'A total phone ban would do more harm than good at our school.', bucket: 1, why: 'Arguable, with no preview of why.' },
              { label: 'Many schools across the country have banned phones.', bucket: 2, why: 'A fact; no one would dispute it.' },
              { label: 'This essay will discuss whether phones should be banned.', bucket: 2, why: 'An announcement of the topic, not a position.' },
              { label: 'There are good arguments on both sides of the phone debate.', bucket: 2, why: 'It refuses to take a position.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which of these is a defensible thesis?',
        choices: [
          'Cities should replace downtown parking lots with housing, because empty lots waste the land people most need to live near.',
          'Many cities have downtown parking lots.',
          'This essay will discuss parking lots and housing.',
          'Parking and housing are both important topics.',
        ],
        answer: 0,
        explanations: [
          'Correct. It takes a position someone could dispute and previews the reasoning.',
          'Incorrect. It is a fact, not a claim requiring defense.',
          'Incorrect. It announces a topic without taking a position.',
          'Incorrect. It takes no position.',
        ],
      },
      checkpoints: [
        {
          question: 'According to the CED, which statement about previewing in a thesis is true?',
          choices: [
            'A thesis may preview the line of reasoning, but it does not have to list the points or evidence',
            'A thesis must list exactly three supporting points',
            'A thesis must name every piece of evidence the essay will use',
            'A thesis should never hint at the essay\'s structure',
          ],
          answer: 0,
          explanations: [
            'Correct. CLE-1.O: a preview is allowed, and a list is not required.',
            'Incorrect. The three-prong thesis is one option, not a rule.',
            'Incorrect. The CED says a thesis need not list the evidence.',
            'Incorrect. Previewing the line of reasoning is something a thesis may do.',
          ],
        },
        {
          question: 'A student\'s thesis reads: "Phones should be banned in class because they distract students." What does "because they distract students" add?',
          choices: [
            'A preview of the reasoning the body paragraphs will develop',
            'A piece of evidence that proves the claim',
            'A counterargument',
            'Nothing; a thesis should stop at the claim',
          ],
          answer: 0,
          explanations: [
            'Correct. It tells the reader the line of reasoning: distraction.',
            'Incorrect. It is a reason, not evidence; the body must supply evidence of distraction.',
            'Incorrect. It supports the claim rather than opposing it.',
            'Incorrect. A preview is optional, but it is useful, and allowed.',
          ],
        },
      ],
      revisit:
        'A thesis = a claim requiring proof or defense (not a fact, announcement or fence-sit). It MAY preview the line of reasoning; ' +
        'it does NOT have to list points or evidence. Thesis row: 1 point on every essay.',
    },
    {
      id: 'REO-1.G, K',
      ced: 'REO-1.G, REO-1.K (skills 5.C, 6.C)',
      title: 'Comparison-Contrast',
      minutes: 7,
      summary:
        'A method of development gives the reader a way to trace the writer\'s reasoning. In comparison-contrast, the writer names ' +
        'a category and examines how two things are alike or different within it. The categories on each side must match.',
      body: String.raw`### Name the category, then compare
REO-1.K: the writer presents a **category of comparison** and then examines the similarities and/or differences between the things being compared.

Douglass's 1852 speech "What to the Slave Is the Fourth of July?" compares two audiences on one category: what the holiday means to each.

> The rich inheritance of justice, liberty, prosperity and independence, bequeathed by your fathers, is shared by you, not by me.

> This Fourth of July is yours, not mine. You may rejoice, I must mourn.

The category stays fixed (the meaning of the Fourth), so the contrast is sharp: the same day is a celebration for one people and a reminder of bondage for another.

### Like categories only
The CED adds: **like categories must be used**. Compare cost with cost and safety with safety.

| Category | Bus | Bike |
|---|---|---|
| Cost per month | about 40 dollars for a pass | almost nothing after buying the bike |
| Time to school | 25 minutes, fixed schedule | 15 minutes, any time |

Comparing the bus's cost with the bike's color tells the reader nothing, because the categories don't match.

### Two ways to organize
- **Subject by subject**: everything about the bus, then everything about the bike.
- **Point by point**: cost for both, then time for both.

Point by point keeps the categories side by side, which makes the contrast easier to see in a short essay.

### Methods serve the argument
REO-1.G: a method of development is a common approach that helps the reader trace the reasoning. Douglass doesn't compare for its own sake; the contrast **is** his argument that the nation's celebration excludes enslaved people.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'An essay compares online and in-person classes. Does each pair compare like categories?',
            buckets: ['Like categories', 'Unlike categories'],
            items: [
              { label: 'Online classes cost 200 dollars a term; in-person classes cost 450.', bucket: 0, why: 'Cost compared with cost.' },
              { label: 'Online students can ask questions by message; in-person students can ask in the moment.', bucket: 0, why: 'Both describe how students get help.' },
              { label: 'Online classes let you start any week; in-person classes start in September.', bucket: 0, why: 'Both are about scheduling.' },
              { label: 'Online classes are cheaper; in-person classes have nicer buildings.', bucket: 1, why: 'Cost on one side, facilities on the other.' },
              { label: 'Online students finish faster; in-person teachers are friendlier.', bucket: 1, why: 'Speed for one, teacher personality for the other.' },
              { label: 'Online classes use video; in-person classes meet on Tuesdays.', bucket: 1, why: 'Format on one side, schedule on the other.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which sentence uses like categories of comparison?',
        choices: [
          'The old library closed at 6 p.m.; the new one stays open until 10.',
          'The old library closed at 6 p.m.; the new one has a café.',
          'The old library was small; the new one is in a better neighborhood.',
          'The old library had creaky floors; the new one has more computers.',
        ],
        answer: 0,
        explanations: [
          'Correct. Hours compared with hours.',
          'Incorrect. Hours on one side, amenities on the other.',
          'Incorrect. Size on one side, location on the other.',
          'Incorrect. Floor condition on one side, technology on the other.',
        ],
      },
      checkpoints: [
        {
          question: 'In "This Fourth of July is yours, not mine. You may rejoice, I must mourn," what is Douglass\'s category of comparison?',
          choices: [
            'What the holiday means to each group',
            'The weather on the Fourth of July',
            'The cost of the celebration',
            'Which group gave more speeches',
          ],
          answer: 0,
          explanations: [
            'Correct. The same day means celebration for one people and mourning for another.',
            'Incorrect. Nothing in the passage concerns weather.',
            'Incorrect. Money is not the subject of the contrast.',
            'Incorrect. Speech-making is not compared.',
          ],
        },
        {
          question: 'A writer compares two phone plans. Which organization keeps the categories side by side?',
          choices: [
            'Point by point: price for both, then data for both, then coverage for both',
            'Subject by subject: everything about plan A, then everything about plan B',
            'Alphabetical order of the features',
            'Whatever order the writer thinks of them',
          ],
          answer: 0,
          explanations: [
            'Correct. Point by point puts each category for both plans together, so the reader sees the contrast directly.',
            'Incorrect. Subject by subject is valid, but the reader must hold plan A in mind while reading about plan B.',
            'Incorrect. Alphabetical order ignores the categories.',
            'Incorrect. An unplanned order hides the line of reasoning.',
          ],
        },
      ],
      revisit:
        'Comparison-contrast: name a category, then examine similarities/differences within it. Like categories only (cost vs cost). ' +
        'Point by point or subject by subject. Douglass: the same holiday, two meanings: "You may rejoice, I must mourn."',
    },
    {
      id: 'REO-1.L',
      ced: 'REO-1.L (skills 5.C, 6.C)',
      title: 'Definition and Description',
      minutes: 7,
      summary:
        'Writers develop ideas by definition or description: relating the characteristics, features or sensory details of an object ' +
        'or idea, often with examples. In an argument, a definition stakes out what a word should mean; a description makes the reader see.',
      body: String.raw`### Definition: arguing about what a word means
REO-1.L: definition relates the characteristics or features of an idea, sometimes with examples. In argument, the most powerful definitions are disputed ones.

In an 1864 speech in Baltimore, Lincoln argued that the Civil War was partly a fight over a single word:

> We all declare for liberty; but in using the same word we do not all mean the same thing.

He then gives two definitions side by side: for some, liberty means each person doing as they please "with himself, and the product of his labor"; for others, it means "some men" doing as they please "with other men, and the product of other men's labor." By defining the word two ways, he shows that slaveholders and abolitionists were not even arguing about the same thing.

**Definition is not the dictionary.** A dictionary opening ("Webster's defines…") reports a meaning. An argumentative definition **claims** one: "A school day should mean the hours students can actually learn."

### Description: making the reader see
Description relates sensory details. In an argument, the details are chosen to lead somewhere. Dickens opens his portrait of an industrial town in *Hard Times* (1854):

> It was a town of red brick, or of brick that would have been red if the smoke and ashes had allowed it…

> It was a town of machinery and tall chimneys, out of which interminable serpents of smoke trailed themselves for ever and ever, and never got uncoiled.

Nothing here says "factories harm people," yet the reader feels it: the smoke has changed even the color of the bricks, and the "serpents" never stop. Description persuades by what it makes the reader notice.

### On the exam
On the rhetorical analysis essay, don't just name the method ("Lincoln uses definition"). Explain what it does for his purpose: two definitions of one word show the audience why the two sides could not agree.`,
      precheck: {
        question: 'What makes a definition argumentative rather than a dictionary entry?',
        choices: [
          'It claims what a word should mean, in a way someone could dispute',
          'It quotes a dictionary',
          'It uses longer words',
          'It defines a word that everyone already knows',
        ],
        answer: 0,
        explanations: [
          'Correct. An argumentative definition stakes out a meaning that needs defending, like Lincoln\'s two meanings of liberty.',
          'Incorrect. Quoting a dictionary reports a meaning; it doesn\'t argue for one.',
          'Incorrect. Vocabulary has nothing to do with it.',
          'Incorrect. Defining an obvious word for no reason is the classic weak opening.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does Lincoln say "We all declare for liberty; but in using the same word we do not all mean the same thing"?',
          choices: [
            'To show the two sides defined liberty differently, so the dispute was over the meaning itself',
            'To argue that liberty is not important',
            'To describe the sights and sounds of Baltimore',
            'To compare the cost of the war in the North and the South',
          ],
          answer: 0,
          explanations: [
            'Correct. He develops his point through definition: one word, two incompatible meanings.',
            'Incorrect. He assumes everyone values liberty; the question is what it means.',
            'Incorrect. That would be description; this passage defines an idea.',
            'Incorrect. No costs are compared.',
          ],
        },
        {
          question: 'In Dickens\'s line about brick "that would have been red if the smoke and ashes had allowed it," what does the description do?',
          choices: [
            'It makes the reader see how industry has darkened everything, implying a judgment without stating it',
            'It defines the word "brick"',
            'It gives a statistic about pollution',
            'It tells a story about one worker\'s life',
          ],
          answer: 0,
          explanations: [
            'Correct. Sensory detail persuades by what it makes the reader notice: even the bricks have lost their color.',
            'Incorrect. He assumes the reader knows what brick is.',
            'Incorrect. There are no numbers in it.',
            'Incorrect. It describes a place, not a person\'s story (narration).',
          ],
        },
      ],
      revisit:
        'Definition: characteristics/features of an idea; in argument, claim what a word should mean (Lincoln: two meanings of liberty). ' +
        'Description: sensory detail chosen to lead the reader (Dickens\'s smoke-darkened brick). Explain what the method does, not just its name.',
    },
  ],
};

export default pack;
