/**
 * AP English Language and Composition Unit 3 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024 (the current edition). Like Units 1–2, sections follow the unit's
 * essential knowledge codes: commentary and integrating sources (CLE-1.K–L),
 * synthesis and attribution (CLE-1.M–N), skills 3.A and 4.A; line of
 * reasoning (REO-1.A–F), skills 5.A and 6.A; methods of development
 * (REO-1.G–J), skills 5.C and 6.C. The CED names five methods (narration,
 * cause-effect, comparison-contrast, definition, description) but only
 * defines narration and cause-effect in this unit; the other three are
 * defined briefly here and taught in depth in later units. Example passages
 * are public domain (Swift 1729, Douglass 1845). One simulation,
 * paragraph-builder (evidence, introduction and commentary for one body
 * paragraph), plus a sort, an ordering activity and a second sort.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-english-language-and-composition/unit-3',
  subject: 'AP English Language and Composition',
  unit: 'Unit 3: Commentary, Line of Reasoning, and Methods of Development',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'Unit 2 was about choosing evidence. Unit 3 is about what you do with it: explaining how it supports your claim, ' +
    'bringing sources into your own argument, ordering your paragraphs into a line of reasoning, and using the methods ' +
    'writers have long used to develop an argument. Commentary is where most essay points are won or lost.',
  sections: [
    {
      id: 'CLE-1.K–L',
      ced: 'CLE-1.K–L (skills 3.A, 4.A)',
      title: 'Commentary: Making Evidence Do Its Job',
      minutes: 8,
      summary:
        'Evidence does not explain itself. Commentary is the writing that shows the logical link between a piece of evidence ' +
        'and the claim it supports. Writers also use commentary to introduce a source and fit it into their line of reasoning.',
      body: String.raw`### Evidence + commentary, not evidence alone
A body paragraph has three parts:
1. **Claim** (the topic sentence): what this paragraph argues.
2. **Evidence**: a fact, example, quotation or statistic.
3. **Commentary**: *why* that evidence proves the claim.

Students lose points most often by stopping after step 2, or by writing "commentary" that only repeats the evidence.

| Weak commentary | What it does | Strong commentary |
|---|---|---|
| "This proves my point." | Restates the claim | Explains **how** the evidence leads to the claim |
| "In other words, doctors want later start times." | Summarizes the evidence | Explains **why** the evidence matters for **this** argument |

A useful test: cover the evidence and read only your commentary. If it still makes sense and could follow *any* evidence, it is too general.

### Introducing a source
Don't drop a quotation in with no warning. Commentary also **introduces** the source (CLE-1.L):
- **Who** said it and **why** they are credible: "The American Academy of Pediatrics, the national association of children's doctors, recommends…"
- **How** it fits: a signal phrase like "confirms," "complicates," or "challenges" tells the reader what job the source does in your reasoning.

"Studies show…" hides the source. A reader can't judge evidence they can't trace.

### On the exam
The free-response rubric has an **Evidence and Commentary** row worth up to 4 points on each essay. The top score requires commentary that explains how the evidence supports the line of reasoning, consistently across the essay.

Try it below: build one paragraph and watch how each choice moves the score.`,
      blocks: [{ type: 'sim', sim: 'paragraph-builder' }],
      precheck: {
        question: 'A student writes: "Teens need more sleep. The AAP recommends an 8:30 start. This shows school should start later." What is the main problem?',
        choices: [
          'The commentary only restates the claim instead of explaining why the evidence supports it',
          'The paragraph has no evidence',
          'The paragraph has no claim',
          'The source is not credible',
        ],
        answer: 0,
        explanations: [
          'Correct. "This shows school should start later" repeats the claim; it never explains why the recommendation matters (the teenage body clock).',
          'Incorrect. The AAP recommendation is evidence.',
          'Incorrect. "Teens need more sleep" is the claim.',
          'Incorrect. A national association of pediatricians is a credible source.',
        ],
      },
      checkpoints: [
        {
          question: 'Which sentence is the strongest commentary on this evidence: "Evening library visits doubled when hours were extended"?',
          choices: [
            'The doubling shows that the demand was there all along; students were not avoiding the library, the library was closed when they could come.',
            'This proves the library should stay open later.',
            'In other words, twice as many people came in the evening.',
            'Libraries are important to every community.',
          ],
          answer: 0,
          explanations: [
            'Correct. It explains what the number means for the argument: the problem was the hours, not student interest.',
            'Incorrect. It restates the claim without explaining the link.',
            'Incorrect. It summarizes the evidence instead of explaining it.',
            'Incorrect. It is a general statement that ignores the evidence entirely.',
          ],
        },
        {
          question: 'Why should a writer name a source and its credentials instead of writing "Studies show…"?',
          choices: [
            'So the reader can judge how far to trust the evidence and see how it fits the argument',
            'Because the exam requires a full bibliography',
            'Because named sources are always correct',
            'To make the essay longer',
          ],
          answer: 0,
          explanations: [
            'Correct. CLE-1.L: commentary introduces source material so it is properly integrated into the line of reasoning.',
            'Incorrect. The exam asks you to identify sources (such as "Source A"), not write a bibliography.',
            'Incorrect. Credentials make a source more trustworthy, not infallible.',
            'Incorrect. Length is not the point; credibility and integration are.',
          ],
        },
      ],
      revisit:
        'Claim → evidence → commentary. Commentary explains HOW the evidence supports the claim; restating the claim or ' +
        'summarizing the evidence is not commentary. Introduce sources by name and credibility, never "studies show".',
    },
    {
      id: 'CLE-1.M–N',
      ced: 'CLE-1.M–N (skills 3.A, 4.A)',
      title: 'Synthesis and Attribution',
      minutes: 6,
      summary:
        'Synthesis means bringing other people\'s arguments into your own: considering them, explaining them and using them ' +
        'to advance your position. Whenever you use someone else\'s words, ideas, images or data, you must say where they came from.',
      body: String.raw`### Synthesis is not a summary
In the synthesis essay you get six or seven sources on one issue. A weak essay walks through them one by one ("Source A says… Source B says…"). A strong essay makes **its own claim** and uses the sources as evidence for it, sometimes putting two in conversation:

> Although Source C argues that later start times cost districts more in bus routes, Source A's data suggests that the cost is offset by fewer absences.

That sentence **considers** one source, **explains** another, and **integrates** both into the writer's argument (CLE-1.M). The writer, not the sources, is in charge.

### Attribution
Writers must acknowledge others' **words, ideas, images, texts and other intellectual property** through attribution, citation or reference (CLE-1.N). That covers:
- direct quotations,
- paraphrases and summaries (the idea is still someone else's),
- statistics, charts and images.

Facts that are common knowledge (George Washington was the first U.S. president) and your own reasoning don't need a citation.

### On the exam
The synthesis essay requires evidence from **at least three** of the provided sources, and you must cite them, for example "(Source B)". An essay that uses fewer than three sources can't earn more than 1 of the 4 Evidence and Commentary points.

Sort what needs a citation below.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'You are writing about school start times. Which of these needs an attribution?',
            buckets: ['Cite the source', 'No citation needed'],
            items: [
              { label: 'A sentence quoted word for word from a pediatricians\' report', bucket: 0, why: 'Direct quotations always need attribution.' },
              { label: 'Your paraphrase of a study\'s finding about teen sleep', bucket: 0, why: 'A paraphrase changes the words, not whose idea it is.' },
              { label: 'A graph of attendance rates you found on a district website', bucket: 0, why: 'Images and data are intellectual property too.' },
              { label: 'The statistic that 73% of high schoolers sleep less than 8 hours', bucket: 0, why: 'A statistic came from someone\'s research.' },
              { label: 'The fact that the school year runs from fall to spring', bucket: 1, why: 'Widely known facts are common knowledge.' },
              { label: 'Your own conclusion that the evidence favors a later start', bucket: 1, why: 'Your reasoning is your own.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which sentence best shows synthesis rather than summary?',
        choices: [
          'While Source D warns that later starts disrupt after-school jobs, Source B\'s survey shows most students would trade a later end time for more sleep.',
          'Source A is about sleep. Source B is about buses. Source C is about sports.',
          'Source D says later starts disrupt after-school jobs.',
          'There are many opinions about school start times.',
        ],
        answer: 0,
        explanations: [
          'Correct. It puts two sources in conversation in service of the writer\'s own position.',
          'Incorrect. That lists sources one by one with no argument.',
          'Incorrect. That summarizes one source without integrating it.',
          'Incorrect. That uses no sources and makes no claim.',
        ],
      },
      checkpoints: [
        {
          question: 'A student rewrites a source\'s argument completely in their own words. Do they still need to cite it?',
          choices: [
            'Yes, because the idea still belongs to the source',
            'No, because the words are now the student\'s',
            'Only if the paraphrase is longer than one sentence',
            'Only if the source is a book',
          ],
          answer: 0,
          explanations: [
            'Correct. CLE-1.N covers ideas, not just exact words.',
            'Incorrect. Changing the wording does not change whose idea it is.',
            'Incorrect. Length is irrelevant to attribution.',
            'Incorrect. Every kind of source counts: articles, charts, images, speeches.',
          ],
        },
        {
          question: 'On the synthesis essay, what is the role of the provided sources?',
          choices: [
            'Evidence for the student\'s own position on the issue',
            'Texts to summarize in order',
            'Arguments the student must agree with',
            'Background reading that should not be quoted',
          ],
          answer: 0,
          explanations: [
            'Correct. The student takes a position and uses at least three sources to support it.',
            'Incorrect. Summarizing them in order is the classic weak synthesis essay.',
            'Incorrect. You can challenge, qualify or concede to a source.',
            'Incorrect. You must cite at least three of them.',
          ],
        },
      ],
      revisit:
        'Synthesis = consider, explain and integrate others\' arguments into YOUR argument, not a source-by-source summary. ' +
        'Cite quotations, paraphrases, statistics and images; common knowledge and your own reasoning need no citation.',
    },
    {
      id: 'REO-1.A–D',
      ced: 'REO-1.A–D (skills 5.A, 6.A)',
      title: 'Line of Reasoning: Where the Thesis Goes',
      minutes: 7,
      summary:
        'A line of reasoning is the chain of claims and commentary that leads to a thesis. Writers can state the thesis first ' +
        'and then justify it, or lead readers through the reasoning and arrive at the thesis at the end. Either way, commentary ' +
        'is what links each piece of evidence to the next step.',
      body: String.raw`### Two ways to build the chain
| Thesis first (REO-1.B) | Thesis last (REO-1.A) |
|---|---|
| State the claim, then justify it point by point | Walk the reader through the evidence, then arrive at the claim |
| Clear and efficient; the reader knows where you're going | Useful when the audience is skeptical or hostile: they agree with each step before they see the destination |
| The default for timed AP essays | Common in speeches, letters and essays with a resistant audience |

### A worked example: Swift, 1729
Jonathan Swift's *A Modest Proposal* opens with pages of description of poverty in Ireland: beggars, starving children, families who cannot feed them. Only after the reader agrees that something must be done does the speaker reveal his "proposal": that poor children be sold as "a most delicious nourishing and wholesome food."

The order is the satire. Swift uses the calm, step-by-step reasoning of an economic pamphlet to arrive at a monstrous conclusion, forcing readers to see how coldly the English treated the Irish poor. His real thesis, about English exploitation and Irish inaction, is never stated as a single sentence; readers infer it.

### Commentary carries the reasoning
In either structure, commentary connects each piece of evidence to the claim (REO-1.C) and explains why it matters to the line of reasoning (REO-1.D). Without it, an essay is a list of facts.

### On the exam
Multiple-choice questions ask what a paragraph contributes to the line of reasoning, or why the writer places a claim where it is. On the essays, the Thesis point rewards a defensible thesis; the Evidence and Commentary row rewards a line of reasoning that holds together.`,
      precheck: {
        question: 'Why might a writer facing a hostile audience save the thesis for the end?',
        choices: [
          'So the audience accepts each step of the reasoning before reaching a conclusion they might have rejected outright',
          'Because a thesis at the end is always stronger',
          'To make the essay harder to understand',
          'Because hostile audiences don\'t read the first paragraph',
        ],
        answer: 0,
        explanations: [
          'Correct. REO-1.A: leading readers through the reasoning first can win agreement step by step.',
          'Incorrect. Neither placement is always stronger; it depends on audience and purpose.',
          'Incorrect. The goal is to persuade, not confuse.',
          'Incorrect. The issue is the audience\'s resistance to the claim, not their reading habits.',
        ],
      },
      checkpoints: [
        {
          question: 'In A Modest Proposal, why does Swift describe Ireland\'s poverty at length before revealing the proposal?',
          choices: [
            'To get readers to agree that something must be done before they meet the shocking conclusion of his reasoning',
            'Because he had no thesis',
            'To show that he sincerely wants children to be eaten',
            'To summarize the history of Ireland',
          ],
          answer: 0,
          explanations: [
            'Correct. The order leads readers into the trap; the logic seems reasonable until the conclusion exposes it.',
            'Incorrect. His thesis is implied, about English exploitation and Irish inaction.',
            'Incorrect. The essay is satire; the literal proposal is the target, not the purpose.',
            'Incorrect. The description serves the argument; it is not a history.',
          ],
        },
        {
          question: 'Which describes REO-1.D: what commentary does in a line of reasoning?',
          choices: [
            'It explains the significance and relevance of the evidence to the line of reasoning',
            'It lists the evidence in the order it was found',
            'It restates the thesis at the end of every paragraph',
            'It replaces the need for evidence',
          ],
          answer: 0,
          explanations: [
            'Correct. Commentary tells the reader why each piece of evidence matters to the argument.',
            'Incorrect. Order of discovery is irrelevant; order of reasoning matters.',
            'Incorrect. Repeating the thesis is not explanation.',
            'Incorrect. Commentary explains evidence; it can\'t stand in for it.',
          ],
        },
      ],
      revisit:
        'Line of reasoning = claims + evidence + commentary in a chain. Thesis first (state, then justify) or thesis last ' +
        '(reason, then arrive), chosen for the audience. Swift saves his proposal for after the reader agrees with the problem.',
    },
    {
      id: 'REO-1.E–F',
      ced: 'REO-1.E–F (skills 5.A, 6.A)',
      title: 'Paragraph Order and Flawed Reasoning',
      minutes: 6,
      summary:
        'The order of paragraphs reveals an argument\'s line of reasoning: each one should build on the one before. A flaw in ' +
        'the chain, such as evidence that doesn\'t support its claim or a conclusion that doesn\'t follow, can make the whole ' +
        'argument specious (plausible-sounding but wrong) or illogical.',
      body: String.raw`### Order is an argument
Reorder the paragraphs of a good essay and it gets weaker, because each paragraph depends on what came before. Common orders:
- **Problem → cause → solution → answer to objections**
- **Least to most important**: end on your strongest point.
- **Background before argument**: the reader needs to understand the situation first.

When you read, ask what each paragraph adds that the one before it didn't. That question is the heart of many multiple-choice questions.

### When the chain breaks
A line of reasoning can look solid and still fail (REO-1.F). Watch for:

| Flaw | Example |
|---|---|
| **A leap**: the conclusion goes beyond the evidence | "One school changed its start time and grades rose, so every school should." |
| **Wrong cause**: one thing followed another, so it must have caused it | "Test scores fell the year phones were allowed, so phones caused it." |
| **Circular reasoning**: the claim is used as its own proof | "Later starts are better because starting later is an improvement." |
| **Evidence that doesn't fit** | Screen-time data offered as proof about bell schedules |

*Specious* means an argument that seems convincing on the surface but falls apart when examined.

Put an argument's paragraphs in order below.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Body paragraphs of an essay arguing for a later school start',
            instruction: 'tap them in the order that builds the strongest line of reasoning',
            hideYears: true,
            events: [
              { year: 1, label: 'Most students at our school get less than seven hours of sleep on school nights.' },
              { year: 2, label: 'The cause is biological: in puberty the body clock shifts later, so teens can\'t fall asleep early.' },
              { year: 3, label: 'Districts that moved to an 8:30 start saw attendance and first-period grades improve.' },
              { year: 4, label: 'Critics worry about bus costs and sports schedules, but staggered routes have solved both elsewhere.' },
            ],
          },
        },
      ],
      precheck: {
        question: '"The school that started later also got a new principal, and its grades rose. So later start times raise grades." What is the flaw?',
        choices: [
          'It assumes the later start caused the rise when another change could explain it',
          'It uses circular reasoning',
          'It has no evidence at all',
          'It addresses a counterargument',
        ],
        answer: 0,
        explanations: [
          'Correct. Two changes happened at once; the argument credits one without ruling out the other.',
          'Incorrect. The claim is not used to prove itself.',
          'Incorrect. Grades rising is evidence, just not enough to prove the cause.',
          'Incorrect. Addressing a counterargument is not a flaw.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does a paragraph answering critics usually come after the paragraphs presenting the writer\'s evidence?',
          choices: [
            'The reader needs to understand the writer\'s case before the objections to it make sense',
            'Counterarguments must always be the final paragraph',
            'It hides the counterargument where readers won\'t notice',
            'It makes the essay chronological',
          ],
          answer: 0,
          explanations: [
            'Correct. REO-1.E: the sequence reveals the reasoning; objections respond to a case already made.',
            'Incorrect. Writers sometimes answer an objection early, if the audience already holds it.',
            'Incorrect. Answering an objection openly builds credibility; hiding it would not.',
            'Incorrect. This is the order of reasoning, not of time.',
          ],
        },
        {
          question: 'What does it mean to call an argument specious?',
          choices: [
            'It seems convincing at first but its reasoning is flawed',
            'It is especially strong',
            'It uses too many sources',
            'It is written in a formal style',
          ],
          answer: 0,
          explanations: [
            'Correct. Specious means plausible on the surface, wrong underneath.',
            'Incorrect. Specious is a criticism.',
            'Incorrect. The number of sources is not the issue.',
            'Incorrect. Style is not what makes reasoning specious.',
          ],
        },
      ],
      revisit:
        'Paragraph order reveals the line of reasoning; each paragraph builds on the last (e.g. problem → cause → solution → ' +
        'objections). Flaws: leaps, wrong cause, circular reasoning, evidence that doesn\'t fit. Specious = sounds right, isn\'t.',
    },
    {
      id: 'REO-1.G–J',
      ced: 'REO-1.G–J (skills 5.C, 6.C)',
      title: 'Methods of Development',
      minutes: 8,
      summary:
        'Methods of development are common ways writers develop and organize reasoning: narration, cause-effect, ' +
        'comparison-contrast, definition and description. They give readers a familiar path to follow. Narration tells a real ' +
        'experience and reflects on what it means; cause-effect traces causes to their consequences.',
      body: String.raw`### Five common methods
| Method | What the writer does | Signal words |
|---|---|---|
| **Narration** | Tells a real experience, then reflects on its significance | when, then, that day, I realized |
| **Cause-effect** | Presents a cause and its effects, or several causes and one effect | because, as a result, led to, therefore |
| **Comparison-contrast** | Shows similarities and differences between two things | likewise, whereas, unlike, both |
| **Definition** | Explains what a term means, often to argue about what it should mean | is, means, is not, in the truest sense |
| **Description** | Gives sensory detail so the reader can see a scene or thing | specific images, sights, sounds |

### Narration needs reflection (REO-1.I)
A story alone is not an argument. In his 1845 *Narrative*, Frederick Douglass tells how his enslaver forbade his wife to keep teaching young Frederick to read, saying learning would make him unfit to be a slave. Douglass then reflects on what the moment meant:

> "I now understood what had been to me a most perplexing difficulty—to wit, the white man's power to enslave the black man."

and, a few lines later, "From that moment, I understood the pathway from slavery to freedom." The anecdote becomes evidence for an argument about literacy and power.

### Cause-effect (REO-1.J)
Writers may present **one cause with several effects** (a later start → more sleep, fewer absences, fewer car crashes) or **several causes with one effect**. Cause-effect is only as strong as the link: see "wrong cause" in the previous section.

### Methods combine
Most essays use several. Douglass narrates, then reasons cause to effect (reading leads to understanding, which leads to wanting freedom).

Sort the excerpts below by method.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which method of development does each excerpt use most?',
            buckets: ['Narration', 'Cause-effect', 'Comparison-contrast', 'Definition', 'Description'],
            items: [
              { label: 'The morning my bus broke down, I sat in the office and finally realized how little of first period I ever remembered.', bucket: 0, why: 'A real experience followed by reflection.' },
              { label: 'Because the bell rings at 7:30, students wake before six, and so they arrive too tired to learn.', bucket: 1, why: 'It traces a cause to its effects.' },
              { label: 'Unlike our district, Lakeview starts at 8:30 and runs the same number of buses.', bucket: 2, why: 'It contrasts two districts.' },
              { label: 'A "school day" should mean the hours when students can actually learn, not just the hours a building is open.', bucket: 3, why: 'It argues about what a term should mean.' },
              { label: 'The cafeteria at 7:15 is half dark, the trays still wet, a few students asleep on their backpacks.', bucket: 4, why: 'Sensory detail builds a picture of the scene.' },
              { label: 'Sleep loss weakens memory, which lowers grades, which raises stress, which costs more sleep.', bucket: 1, why: 'A chain of causes and effects.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A writer tells a story about a childhood moment and then explains what it taught them about fairness. Which method is this?',
        choices: ['Narration', 'Definition', 'Comparison-contrast', 'Description'],
        answer: 0,
        explanations: [
          'Correct. REO-1.I: narration offers details of a real experience plus reflection on its significance.',
          'Incorrect. Definition explains what a term means.',
          'Incorrect. Nothing is being compared.',
          'Incorrect. Description is sensory detail; this is a story with reflection.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does Douglass follow his story about being forbidden to read with "I now understood…"?',
          choices: [
            'The reflection turns the anecdote into evidence for his argument about literacy and power',
            'To show that he forgot what happened',
            'To define the word "slavery"',
            'To compare two different enslavers',
          ],
          answer: 0,
          explanations: [
            'Correct. Narration in an argument needs reflection on the experience\'s significance.',
            'Incorrect. He recounts it in detail; the reflection explains its meaning.',
            'Incorrect. He is reflecting on an experience, not defining a term.',
            'Incorrect. There is no comparison in this passage.',
          ],
        },
        {
          question: 'Which sentence develops an idea through cause-effect?',
          choices: [
            'When the city cut bus service, attendance at night classes fell, and the program lost its funding.',
            'The bus was red, dented and smelled of diesel.',
            'A bus pass is, in the end, a ticket to opportunity.',
            'Buses are cheaper than trains but slower.',
          ],
          answer: 0,
          explanations: [
            'Correct. One cause leads to a chain of effects.',
            'Incorrect. That is description.',
            'Incorrect. That is definition.',
            'Incorrect. That is comparison-contrast.',
          ],
        },
      ],
      revisit:
        'Methods of development: narration (real experience + reflection), cause-effect, comparison-contrast, definition, ' +
        'description. Narration needs reflection to become evidence (Douglass: "I now understood…"). Essays combine methods.',
    },
  ],
};

export default pack;
