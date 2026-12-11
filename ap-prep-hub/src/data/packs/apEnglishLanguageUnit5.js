/**
 * AP English Language and Composition Unit 5 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024 (the current edition). Sections follow the unit's essential knowledge
 * codes: body paragraphs and the line of reasoning (REO-1.M), skills 5.A and
 * 6.A; coherence and cohesive devices (REO-1.N, REO-1.O) and transitions
 * (REO-1.P, REO-1.Q), skills 5.B and 6.B; word choice: denotation,
 * connotation, descriptive words and precision (STL-1.A–C), skills 7.A and
 * 8.A. Rubric claims are checked against the CED's sample scoring guidelines.
 * Example passages are public domain (Lincoln 1865, Paine 1776). The McCreary
 * ELA book is general argument writing, not this unit's content, so nothing is
 * adapted. Two simulations, transition-lab (transitions for one body
 * paragraph) and connotation-lab (one sentence written for three purposes),
 * plus a cohesive-device sort.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-english-language-and-composition/unit-5',
  subject: 'AP English Language and Composition',
  unit: 'Unit 5: Coherence, Transitions, and Word Choice',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'Units 1–4 built an argument from its parts. Unit 5 is about holding it together: body paragraphs that each move the ' +
    'reasoning forward, sentences that link to each other, transitions that name those links, and words chosen for what ' +
    'they suggest as well as what they mean.',
  sections: [
    {
      id: 'REO-1.M',
      ced: 'REO-1.M (skills 5.A, 6.A)',
      title: 'Body Paragraphs and the Line of Reasoning',
      minutes: 6,
      summary:
        'Each body paragraph makes a claim, supports it with evidence, and gives commentary that explains how the paragraph ' +
        'contributes to the argument\'s reasoning. The claims of the paragraphs, in order, are the line of reasoning.',
      body: String.raw`### What a body paragraph does
REO-1.M gives a body paragraph three jobs:
- **Claim**: what this paragraph argues. It is one step toward the thesis.
- **Evidence**: the facts, examples, quotations or data that support the claim.
- **Commentary**: your explanation of how the evidence supports the claim, and how the claim moves the whole argument forward.

The **line of reasoning** is the chain of claims across the paragraphs. If you read only the first sentence of each body paragraph, you should be able to follow the argument.

| Part | What it claims |
|---|---|
| Thesis | Millbrook should plant street trees in its hottest neighborhoods. |
| Paragraph 1 claim | Trees cool streets more cheaply than any alternative. |
| Paragraph 2 claim | The Eastside, with the fewest trees, is the hottest part of town. |
| Paragraph 3 claim | The trees' slow growth is a reason to start now, not a reason to wait. |

### Commentary is the part that earns points
The Evidence and Commentary row is worth 0–4 points on every essay. In the CED's scoring guidelines, a 4 **consistently explains** how the evidence supports a line of reasoning. A response that only summarizes its evidence earns 1. Quoting more doesn't move you up; explaining more does.

One more rule from that row: writing with grammar or mechanics errors that interfere with communication cannot earn the fourth point.`,
      precheck: {
        question: 'What is the commentary in a body paragraph?',
        choices: [
          'The writer\'s explanation of how the evidence supports the claim and the larger argument',
          'A summary of the evidence in the writer\'s own words',
          'A quotation from an expert',
          'The first sentence of the paragraph',
        ],
        answer: 0,
        explanations: [
          'Correct. REO-1.M: commentary explains how the paragraph contributes to the argument\'s reasoning.',
          'Incorrect. Restating evidence is summary. The scoring guidelines give summary-only commentary 1 point.',
          'Incorrect. A quotation is evidence, not commentary.',
          'Incorrect. The first sentence is usually the paragraph\'s claim.',
        ],
      },
      checkpoints: [
        {
          question: 'A student reads only the first sentence of each body paragraph in her essay and cannot tell how the argument builds. What is most likely missing?',
          choices: [
            'A clear line of reasoning: claims that each advance the thesis in order',
            'Enough quotations',
            'A longer introduction',
            'A summary at the end of each paragraph',
          ],
          answer: 0,
          explanations: [
            'Correct. The paragraph claims, in order, are the line of reasoning. If they don\'t build, the argument doesn\'t.',
            'Incorrect. More evidence supports claims; it doesn\'t create a sequence of them.',
            'Incorrect. The introduction can preview the route, but the body has to travel it.',
            'Incorrect. Summaries repeat; they don\'t connect claims to the thesis.',
          ],
        },
        {
          question: 'Which sentence is commentary rather than evidence?',
          choices: [
            'That gap matters because heat, not cold, is now Millbrook\'s deadliest weather, and it falls hardest where there is no shade.',
            'The Eastside runs 7 degrees hotter than Northgate on summer afternoons.',
            'A young tree costs about 300 dollars to plant.',
            'The city\'s heat map was published in 2025.',
          ],
          answer: 0,
          explanations: [
            'Correct. It explains why the evidence matters to the argument.',
            'Incorrect. That is data: evidence.',
            'Incorrect. That is a fact used as evidence.',
            'Incorrect. That is a fact about a source, with no explanation.',
          ],
        },
      ],
      revisit:
        'Body paragraph = claim + evidence + commentary (REO-1.M). The claims in order are the line of reasoning. Evidence and Commentary ' +
        'row, 0–4: summary earns 1; a 4 consistently explains how evidence supports the line of reasoning.',
    },
    {
      id: 'REO-1.N–O',
      ced: 'REO-1.N, REO-1.O (skill 5.B)',
      title: 'Coherence and Cohesive Devices',
      minutes: 7,
      summary:
        'Coherence works at three levels: clause to clause in a sentence, sentence to sentence in a paragraph, and paragraph to ' +
        'paragraph in a text. Repetition, synonyms, pronoun references and parallel structure can show the relationships.',
      body: String.raw`### Three levels of coherence
REO-1.N: writing is coherent when each idea logically links to the next.
- **In a sentence**: one clause to the next.
- **In a paragraph**: one sentence to the next.
- **In a text**: one paragraph to the next.

### Four devices that link ideas
| Device | How it links | Example |
|---|---|---|
| Repetition | The same word carries an idea forward | "Homework should have a purpose. Homework without one is busywork." |
| Synonym | A different word for the same thing | "The drought lasted three years. That long dry spell emptied the reservoir." |
| Pronoun reference | A pronoun points back to a noun | "Maria ran for the school board. She won by twelve votes." |
| Parallel structure | Matching grammar shows matching ideas | "We came to learn, stayed to build, and left to lead." |

### Lincoln, Second Inaugural Address (1865)
> Both parties deprecated war; but one of them would make war rather than let the nation survive; and the other would accept war rather than let it perish. And the war came.

"War" repeats four times, so the passage never loses its subject. "It" points back to "the nation." The two halves are parallel ("would make war rather than let…", "would accept war rather than let…"), which makes the two sides look alike right up to the final short sentence.

### A pronoun can also break coherence
"Schools cut art classes and raised fees. This upset parents." What is "this": the cuts, the fees, or both? A vague pronoun forces the reader to guess. Name it: "The fee increase upset parents."

Try the sort: which device links each pair?`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which device links the two sentences?',
            buckets: ['Repetition', 'Synonym', 'Pronoun reference', 'Parallel structure'],
            items: [
              { label: 'The bridge closed in May. Since then, the bridge has dominated every council meeting.', bucket: 0, why: '"The bridge" is repeated to keep the subject in view.' },
              { label: 'Homework should have a purpose. Homework without a purpose is busywork.', bucket: 0, why: '"Homework" and "purpose" repeat, so the second sentence builds directly on the first.' },
              { label: 'Our mayor proposed a curfew. The city\'s top official expects a vote in June.', bucket: 1, why: '"The city\'s top official" is another name for the mayor.' },
              { label: 'The drought lasted three years. That long dry spell emptied the reservoir.', bucket: 1, why: '"Long dry spell" renames the drought without repeating it.' },
              { label: 'Volunteers planted 200 trees. They finished in one weekend.', bucket: 2, why: '"They" points back to the volunteers.' },
              { label: 'Maria Lopez ran for the school board. She won by twelve votes.', bucket: 2, why: '"She" points back to Maria Lopez.' },
              { label: 'We came to learn, we stayed to build, and we left to lead.', bucket: 3, why: 'Three clauses with the same grammar present three matching stages.' },
              { label: 'Lincoln: "With malice toward none, with charity for all…"', bucket: 3, why: 'Two matching phrases ("with … toward none," "with … for all") set the two attitudes side by side.' },
            ],
          },
        },
      ],
      precheck: {
        question: '"The council cut the library\'s budget and closed two parks. This angered residents." What weakens the coherence?',
        choices: [
          '"This" has no clear reference: the reader can\'t tell whether it means the budget cut, the park closures or both',
          'The second sentence is too short',
          'The word "council" should be repeated',
          'There is no transition such as "Furthermore"',
        ],
        answer: 0,
        explanations: [
          'Correct. A pronoun links sentences only if the reader knows what it points to.',
          'Incorrect. Length is not the problem; the vague reference is.',
          'Incorrect. The council is not the thing that angered residents.',
          'Incorrect. "Furthermore" would add a point, not fix the unclear "this."',
        ],
      },
      checkpoints: [
        {
          question: 'In "would make war rather than let the nation survive; and the other would accept war rather than let it perish," what does "it" do?',
          choices: [
            'It is a pronoun reference back to "the nation," linking the two clauses',
            'It refers to the war',
            'It introduces a new subject',
            'It is a transition showing contrast',
          ],
          answer: 0,
          explanations: [
            'Correct. "It" points back to "the nation," so the reader holds one subject across both clauses.',
            'Incorrect. The war would not "perish"; the nation would.',
            'Incorrect. A pronoun refers back; it does not introduce.',
            'Incorrect. The contrast is carried by the parallel clauses, not by "it."',
          ],
        },
        {
          question: 'Why might a writer use parallel structure for two opposing positions, as Lincoln does?',
          choices: [
            'Matching grammar makes the two sides easy to compare, so the reader sees how alike and how different they are',
            'It avoids the need for evidence',
            'It makes the sentence longer and therefore more formal',
            'It hides which side the writer supports',
          ],
          answer: 0,
          explanations: [
            'Correct. REO-1.O: parallel structure can develop a relationship between elements. Here it shows two sides that look alike.',
            'Incorrect. Structure organizes ideas; it doesn\'t replace support.',
            'Incorrect. Parallelism is about matching form, not length.',
            'Incorrect. Lincoln makes his judgment clear elsewhere; the structure is for comparison.',
          ],
        },
      ],
      revisit:
        'Coherence at three levels: clause, sentence, paragraph (REO-1.N). Devices: repetition, synonym, pronoun reference, parallel ' +
        'structure (REO-1.O). Lincoln: "war" repeated, "it" for the nation, parallel halves. A vague "this" breaks coherence.',
    },
    {
      id: 'REO-1.P–Q',
      ced: 'REO-1.P, REO-1.Q (skills 5.B, 6.B)',
      title: 'Transitions',
      minutes: 8,
      summary:
        'Transitional elements show how ideas relate. They can be words, phrases, clauses, whole sentences or even paragraphs, and ' +
        'they can introduce evidence and show how it relates to other ideas. A transition names a relationship; it cannot create one.',
      body: String.raw`### What counts as a transition
REO-1.P: transitional elements are **words or other elements (phrases, clauses, sentences, or paragraphs)** that create coherence by showing relationships among ideas. "However" is a transition. So is a sentence like "Cost is only half the problem."

### Match the word to the relationship
| Relationship | Transitions |
|---|---|
| Addition | in addition, also, moreover |
| Example | for example, for instance |
| Contrast or concession | however, but, even so, although |
| Cause and result | therefore, as a result, so |
| Restatement | in other words, that is |
| Sequence | first, then, finally |

### Introducing evidence
REO-1.Q: transitions also bring evidence in and place it. "According to the city's heat map…" signals a source. "This pattern holds in Northgate too" relates new evidence to old.

### The common mistakes
- **The wrong relationship.** "However" before a supporting example tells the reader to expect a contrast that never comes.
- **Decoration.** "Furthermore, … Moreover, … Additionally, …" in every sentence signals addition even when the ideas build on each other in other ways.
- **A transition instead of a link.** If two ideas aren't related, no transition will make them so. Fix the reasoning first.

Choose a transition for each gap below. Each sentence's job is labeled; read what each choice tells the reader.`,
      blocks: [{ type: 'sim', sim: 'transition-lab' }],
      precheck: {
        question: '"Trees lower street temperatures. ___ a tree takes years to grow." Which transition fits?',
        choices: ['However,', 'For example,', 'Therefore,', 'In other words,'],
        answer: 0,
        explanations: [
          'Correct. The second sentence concedes a limit, so the reader needs a signal of contrast.',
          'Incorrect. Slow growth is not an example of cooling.',
          'Incorrect. Slow growth does not result from cooling.',
          'Incorrect. The second sentence is a new idea, not a restatement.',
        ],
      },
      checkpoints: [
        {
          question: 'Which is a transitional element as REO-1.P defines it?',
          choices: [
            'All of these: a word like "however," a phrase like "on the other hand," or a whole sentence that links two paragraphs',
            'Only single words like "however"',
            'Only words at the start of a paragraph',
            'Only phrases that introduce quotations',
          ],
          answer: 0,
          explanations: [
            'Correct. REO-1.P includes words, phrases, clauses, sentences and paragraphs.',
            'Incorrect. That is too narrow; phrases, clauses and sentences count.',
            'Incorrect. Transitions link ideas anywhere, not just between paragraphs.',
            'Incorrect. Introducing evidence is one use (REO-1.Q), not the only one.',
          ],
        },
        {
          question: 'A student writes: "Phones distract students in class. Furthermore, some teachers use phones for quizzes." What is wrong?',
          choices: [
            '"Furthermore" signals more support, but the second sentence complicates the claim, so the reader needs "however"',
            'Nothing; "furthermore" can link any two sentences',
            'The sentences need a pronoun reference',
            'The second sentence should be a quotation',
          ],
          answer: 0,
          explanations: [
            'Correct. Teachers using phones cuts against the claim. "Furthermore" misreports that relationship.',
            'Incorrect. A transition names a specific relationship. The wrong one misleads.',
            'Incorrect. The problem is the relationship the transition announces, not a missing pronoun.',
            'Incorrect. Format isn\'t the issue; the transition is.',
          ],
        },
      ],
      revisit:
        'Transitions are words, phrases, clauses, sentences or paragraphs that show relationships (REO-1.P) and introduce evidence ' +
        '(REO-1.Q). Match the word to the relationship. The wrong one misleads; none at all can still work if the link is clear.',
    },
    {
      id: 'STL-1.A–C',
      ced: 'STL-1.A–C (skills 7.A, 8.A)',
      title: 'Word Choice: Connotation and Precision',
      minutes: 8,
      summary:
        'Words have a denotation (dictionary meaning) and connotations (what they suggest). Descriptive words such as adjectives ' +
        'and adverbs convey the writer\'s perspective, not just a description. Precise word choice reduces confusion and helps ' +
        'readers see that perspective.',
      body: String.raw`### Denotation and connotation
STL-1.A: "Delegation," "group" and "mob" all **denote** several people together. They **connote** very different things: a delegation is organized and has a purpose; a mob is out of control. A writer who picks one has taken a side.

### Descriptive words carry a perspective
STL-1.B: adjectives and adverbs don't only describe; they judge. "Heartfelt speeches" and "rants" can describe the same two hours.

### Paine, *The Crisis* (1776)
> These are the times that try men's souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands by it now, deserves the love and thanks of man and woman.

"Summer soldier" and "sunshine patriot" are soldiers and patriots who serve only in good weather. The modifiers "summer" and "sunshine" turn praise words into insults. "Shrink" makes leaving sound cowardly, where "leave" would be neutral. Paine wants readers ashamed to quit and proud to stay, and his words do that before he makes any argument.

### Precision
STL-1.C: precise words reduce confusion. "Forty students" lets the reader picture the room; "some students" doesn't. An exaggeration ("hundreds") is worse than vague: once a reader catches it, they stop trusting the rest.

### On the exam
Rhetorical analysis asks how word choice creates a tone and serves a purpose (skill 7.A). Name the word, its connotation, and what it makes the audience feel or believe. "Paine uses diction" earns nothing; "'sunshine patriot' mocks people who quit when it gets hard, shaming readers into staying" is analysis.

Write one sentence about the same meeting for three different writers.`,
      blocks: [{ type: 'sim', sim: 'connotation-lab' }],
      precheck: {
        question: '"Thrifty," "frugal" and "stingy" have similar denotations. How do they differ?',
        choices: [
          'In connotation: "thrifty" and "frugal" sound approving, while "stingy" criticizes',
          'In denotation: they mean different amounts of money',
          'They don\'t differ; they are interchangeable',
          'Only in length',
        ],
        answer: 0,
        explanations: [
          'Correct. STL-1.A: same basic meaning, different suggestions about the person.',
          'Incorrect. All three mean careful with money; the difference is what they suggest.',
          'Incorrect. Calling a friend "stingy" instead of "thrifty" changes the message.',
          'Incorrect. The difference is in what they imply, not their spelling.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does Paine write "the summer soldier and the sunshine patriot" rather than "soldiers who leave"?',
          choices: [
            'The modifiers mock people who serve only when it is easy, shaming readers who might quit',
            'To give the exact number of soldiers who left',
            'To describe the weather during the war',
            'To praise soldiers who left in the summer',
          ],
          answer: 0,
          explanations: [
            'Correct. STL-1.B: the descriptive modifiers convey Paine\'s judgment and push readers toward staying.',
            'Incorrect. There are no numbers in the phrase.',
            'Incorrect. "Summer" and "sunshine" are figurative: easy times, not literal weather.',
            'Incorrect. The phrase is an insult, not praise.',
          ],
        },
        {
          question: 'A news report says: "A mob of students demanded a later start time." What is the problem for a news report?',
          choices: [
            '"Mob" and "demanded" have negative connotations, so the report takes a side instead of staying neutral',
            'The sentence lacks a transition',
            '"Students" is too precise',
            'News reports must not use verbs',
          ],
          answer: 0,
          explanations: [
            'Correct. The facts are the same with "group" and "asked for"; the loaded words add a judgment.',
            'Incorrect. One sentence doesn\'t need a transition.',
            'Incorrect. Precision helps; the connotation is the problem.',
            'Incorrect. The issue is which verb, not whether there is one.',
          ],
        },
      ],
      revisit:
        'Denotation = dictionary meaning; connotation = what it suggests (STL-1.A). Adjectives and adverbs convey perspective (STL-1.B): ' +
        'Paine\'s "sunshine patriot." Precise words reduce confusion (STL-1.C); exaggeration costs credibility. Analyze: word, connotation, effect.',
    },
  ],
};

export default pack;
