/**
 * AP English Literature and Composition Unit 4: Short Fiction II — study pack.
 *
 * Written against the AP English Literature and Composition CED effective
 * Fall 2024 (Unit 4, printed pages 53–61). The CED doesn't number topics, so
 * sections follow the unit's essential knowledge codes: character (CHR-1.O–S),
 * setting (SET-1.C–D), structure (STR-1.R–T), narration (NAR-1.J–O) and
 * literary argument (LAN-1.M–P; LAN-1.D–K repeat from Unit 3 and are only
 * recalled). The CED says archetypes are not to be labeled on the exam, and
 * the section on them says so.
 *
 * The CED requires no particular story. Three public-domain stories carry the
 * unit, each quotation checked against Project Gutenberg's text: Susan
 * Glaspell's "A Jury of Her Peers" (1917, #20872), Charlotte Perkins Gilman's
 * "The Yellow Wallpaper" (1892, #1952) and Virginia Woolf's "The Mark on the
 * Wall" (1921 text, #29220).
 *
 * One new simulation, narrator-lab, written for this unit. The textbook map
 * lists Dan McCreary's English Language Arts book for this course; nothing was
 * adapted from it, so it isn't credited.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-literature-and-composition/unit-4',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 4: Short Fiction II',
  examWeight: '42–49% of the multiple-choice section, together with Units 1 and 7',
  intro:
    'Unit 1 taught you to notice character, setting, plot and narrator. This unit asks how they work together: what choices reveal, ' +
    'who opposes whom and why, how contrasts point to values, how far a narrator stands from events, and where tone comes from. ' +
    'Then it turns those readings into body paragraphs that hold together.',
  sections: [
    {
      id: 'CHR-1.O–P',
      ced: 'CHR-1.O–P (skill 1.A)',
      title: 'Agency and Choices',
      minutes: 7,
      summary:
        'A character’s agency is the power to make choices and act on them. What characters say, do and fail to do shows what they value.',
      body: String.raw`### The story in one minute
In Susan Glaspell's "A Jury of Her Peers" (1917), a farmer, John Wright, has been found strangled. His wife, Minnie, is in jail. The sheriff, the county attorney and a neighbor, Mr. Hale, search the farmhouse for a motive. Two women come along to collect Minnie's things: **Mrs. Hale**, the neighbor's wife, and **Mrs. Peters**, the sheriff's wife.

The men search upstairs and find nothing. In the kitchen, the women find a broken birdcage and a dead canary with its neck wrung. They understand the motive, and they hide the bird.

### Agency
**Agency** is a character's ability to choose and act. Ask two questions:

- What **can** this character do, given who holds power?
- What does the character do with that power?

Mrs. Peters seems to have little. She is "small and thin and didn't have a strong voice." The county attorney jokes that a sheriff's wife is "married to the law." So her one real choice, trying to hide the box, matters more than any speech.

### Three kinds of choice
| Choice | Example | What it reveals |
|---|---|---|
| **Speech** | "We think the cat got it," says Mrs. Hale | She will lie to protect Minnie |
| **Action** | She puts the box in her coat pocket | She values understanding over the law |
| **Inaction** | For years she meant to visit Minnie and did not | She put her own work first, and regrets it |

Inaction is easy to miss. Mrs. Hale calls it a crime: "Oh, I wish I'd come over here once in a while!"

${steps({
        title: 'What does a small action reveal? Build the claim one step at a time.',
        steps: [
          { title: 'Name the choice', body: 'Mrs. Hale starts to arrange the dirty pans that the county attorney pushed with his foot.' },
          { title: 'Ask what else the character could have done', body: 'She could have left them, or agreed that Minnie was a poor housekeeper.' },
          { title: 'Name the value', body: 'She treats another woman’s work with respect when the men will not.' },
          { title: 'Write the claim', body: 'By putting the pans back in order, Mrs. Hale quietly takes Minnie’s side before she knows why it will matter.' },
        ],
        answer: 'A small act shows loyalty to Minnie.',
      })}

### Ask this of any story
1. What is the most important choice, and what were the alternatives?
2. What does the character **not** do or say?
3. Who has little power, and how does that person use it?`,
      blocks: [],
      precheck: ask('What is a character’s agency?',
        ['The power to choose and act', 'Significance often shows in how a character uses that power.'],
        ['The reason a character is in the plot', 'That is closer to a character’s function.'],
        ['The way a narrator describes a character', 'Description is a separate tool.'],
        ['The change a character goes through', 'That describes a dynamic character, from Unit 3.']),
      checkpoints: [
        ask('Mrs. Hale lived near Minnie for twenty years and rarely visited. What kind of evidence is this?',
          ['Inaction that reveals what she put first', 'Failing to act is a choice too.'],
          ['Setting that shows how remote the farm is', 'The distance matters, but she says herself that she could have come.'],
          ['Proof that she disliked Minnie', 'She says she liked her well enough.'],
          ['Background with no bearing on her values', 'Her regret drives what she does at the end.']),
        ask('Why does Mrs. Peters’s attempt to hide the box carry so much weight?',
          ['She seemed to have little power and used it', 'The story presents her as timid and tied to the law.'],
          ['She is the sheriff’s boss', 'She is his wife, and the men assume she is on their side.'],
          ['She has broken the law many times', 'Nothing suggests that.'],
          ['It leads the men to the motive', 'The men leave without it.']),
      ],
      revisit: 'Agency is the power to choose. Speech, action and inaction all reveal values. Ask what else the character could have done.',
    },
    {
      id: 'CHR-1.Q–R',
      ced: 'CHR-1.Q–R (skill 1.C)',
      title: 'Protagonist and Antagonist',
      minutes: 6,
      summary:
        'The protagonist is the main character. The antagonist is whatever opposes that character: a person, an inner conflict, a group such as society, or nature. ' +
        'The two often stand for different values.',
      body: String.raw`### Not hero and villain
- The **protagonist** is the main character. A protagonist can be wrong, weak or cruel.
- The **antagonist** is what **opposes** the protagonist. It does not have to be a person or be evil.

### Four kinds of antagonist
| Antagonist | Example |
|---|---|
| Another **character** | A rival, a parent, a boss |
| The protagonist's own **inner conflict** | Guilt, fear, divided loyalty |
| A **collective** | Society, a town, a family, the law |
| **Nature** | A storm, an illness, a desert |

### The second story in one minute
In Charlotte Perkins Gilman's "The Yellow Wallpaper" (1892), a woman tells her own story in a secret journal. Her husband, John, is a doctor. He has rented a house for the summer and ordered her to rest and stop writing. With nothing to do, she studies the wallpaper in her room until she sees a woman trapped behind its pattern.

Who opposes her?

- **John** forbids her to work. But he is also "very careful and loving."
- **Society** backs him. Her brother is "also a physician, and also of high standing, and he says the same thing."
- **Her own mind** turns against her as the summer goes on.

All three answers can be defended. The strongest essays explain how they **work together**: John's kindness is what makes his control so hard to resist.

### What values do they stand for?
A protagonist and an antagonist may represent **contrasting values**. John stands for measurement and authority. He scoffs at things "not to be felt and seen and put down in figures." The narrator stands for imagination and self-expression. Their conflict is more than a quarrel in a marriage: it asks whose knowledge counts.`,
      blocks: [
        sort('What kind of antagonist is it?', ['Another character', 'Inner conflict', 'A collective', 'Nature'],
          ['A sailor fights to keep a boat afloat in a gale', 'Nature', 'The storm opposes the sailor.'],
          ['A witness cannot decide whether to tell the truth', 'Inner conflict', 'The struggle is within one person.'],
          ['A whole town refuses to speak to a newcomer', 'A collective', 'A group acts as one opponent.'],
          ['A jealous partner ruins a singer’s big night', 'Another character', 'One person opposes the protagonist.'],
          ['An artist is held back by fear of failure', 'Inner conflict', 'The obstacle is the artist’s own fear.'],
          ['Customs forbid a daughter to inherit the farm', 'A collective', 'The opponent is society’s rules, whoever enforces them.']),
      ],
      precheck: ask('Which can be an antagonist?',
        ['Anything that opposes the protagonist', 'It may be a person, a group, nature or an inner conflict.'],
        ['Only a person who is evil', 'An antagonist need not be evil or a person.'],
        ['Only the narrator', 'A narrator may be any character or none.'],
        ['Any minor character', 'Many minor characters oppose no one.']),
      checkpoints: [
        ask('Which claim about “The Yellow Wallpaper” is strongest?',
          ['John’s loving manner makes his control harder to resist', 'It explains how two sides of the antagonist work together.'],
          ['John is the villain because he is mean', 'He is gentle, and that is what complicates the story.'],
          ['There is no antagonist because no one fights', 'Opposition does not require a fight.'],
          ['The narrator is the hero because she is good', 'A protagonist is the main character, not a moral prize.']),
        ask('A protagonist and an antagonist often represent contrasting values. What follows from this?',
          ['Their conflict can stand for a clash of ideas', 'That is how a private quarrel gains wider meaning.'],
          ['The author always agrees with the protagonist', 'Many stories question their protagonists.'],
          ['One of them must change by the end', 'Conflicts may end with no one changed.'],
          ['They can never share any trait', 'Similar traits often sharpen the contrast.']),
      ],
      revisit: 'Protagonist: main character. Antagonist: whatever opposes them, including society, nature or their own mind. Ask what values each side stands for.',
    },
    {
      id: 'STR-1.S–T',
      ced: 'CHR-1.S, STR-1.S–T (skills 1.D, 3.D)',
      title: 'Contrasts and Conflicting Values',
      minutes: 7,
      summary:
        'A contrast draws attention to the traits that differ. Often it stands for a conflict in values, and that clash is what causes tension between characters.',
      body: String.raw`### What a contrast does
When a story sets two things side by side, the **differences** stand out. Glaspell splits her characters by floor:

| | The men | The women |
|---|---|---|
| **Where they look** | Upstairs, the barn | The kitchen |
| **What they call it** | "Nothing here but kitchen things" | Clues to a life |
| **What they want** | A motive for a jury | To understand Minnie |
| **What they find** | Nothing | Everything |

Mr. Hale says that "women are used to worrying over trifles." The trifles turn out to be the evidence. The contrast makes the point without the narrator stating it.

### From difference to value
A list of differences is only the start. Ask **what each side believes**.

- The men value **law**: rules that apply to everyone, proof, punishment.
- The women come to value **understanding**: what happened to a person and who failed her.

Mrs. Peters says early on that "the law is the law." Mrs. Hale answers that "a bad stove is a bad stove." In one exchange, a rule meets a daily hardship. **Tension between characters often comes from different value systems** like these.

### Contrast inside one character
- **Then and now.** Minnie Foster once "wore a white dress with blue ribbons" and sang in the choir. Mrs. Wright sits silent in a worn rocker. The gap measures what the marriage did.
- **Duty and memory.** Mrs. Peters begins on the side of the law. Then she remembers losing a child on a lonely homestead: "I know what stillness is."

${steps({
        title: 'Turn a contrast into a claim about values.',
        steps: [
          { title: 'State the contrast', body: 'The men laugh about the jars of fruit. The women worry about them.' },
          { title: 'Say what each side sees', body: 'To the men, preserves are a joke next to a murder. To the women, they are a summer of hard work, lost.' },
          { title: 'Name the values', body: 'The men measure importance by the law. The women measure it by labor and care.' },
          { title: 'Claim', body: 'By contrasting the two reactions to the broken jars, Glaspell suggests that the law cannot judge a life it does not bother to see.' },
        ],
        answer: 'Difference, then belief, then meaning.',
      })}`,
      blocks: [],
      precheck: ask('What is the main effect of a contrast in a story?',
        ['It emphasizes the traits that differ', 'The differences point to what matters in the comparison.'],
        ['It proves that one side is right', 'A contrast raises a question. It need not settle it.'],
        ['It slows the plot down', 'It may or may not, and that is not its main effect.'],
        ['It shows that the narrator is unreliable', 'Reliability depends on the narrator, not on contrast.']),
      checkpoints: [
        ask('“The law is the law,” says Mrs. Peters. “A bad stove is a bad stove,” says Mrs. Hale. What does the exchange show?',
          ['Two value systems in conflict', 'One trusts a rule; the other looks at daily life.'],
          ['Two people who agree but use different words', 'Mrs. Hale is pushing back.'],
          ['A misunderstanding about the stove', 'The stove stands for Minnie’s hard life.'],
          ['A sign that Mrs. Hale knows no law', 'Her point is about what the law leaves out.']),
        ask('Which sentence goes furthest from noticing a contrast to interpreting it?',
          ['The men’s laughter shows how little of Minnie’s life the law can see', 'It says what the difference means.'],
          ['The men are upstairs, but the women are in the kitchen', 'This only states a difference.'],
          ['The men and the women behave in different ways', 'This is even less specific.'],
          ['Glaspell uses contrast to make the story interesting', 'This names a device with no meaning attached.']),
      ],
      revisit: 'A contrast highlights differences. Ask what each side believes. Conflicting value systems are what create tension between characters.',
    },
    {
      id: 'SET-1.C–D',
      ced: 'SET-1.C–D (skills 2.B, 2.C)',
      title: 'Setting, Mood and Character',
      minutes: 6,
      summary:
        'Setting can create the mood of a story. The places people live in also tell you about them: what they have, what they lack and what has been done to them.',
      body: String.raw`### Setting makes mood
**Mood**, or **atmosphere**, is the feeling a passage gives the **reader**. It comes from chosen details, not from the place alone.

Glaspell introduces the Wright farm: "It looked very lonesome this cold March morning. It had always been a lonesome-looking place." It lies "down in a hollow," and the trees are "lonesome-looking trees." The same word comes **three times** in a few lines. Before we meet Minnie, we feel what living there would be like.

**Mood is not tone.** Mood is what the reader feels. Tone is the attitude of the narrator or speaker.

### Setting describes the person who lives there
| Detail in the kitchen | What it tells us |
|---|---|
| A paper bag of sugar, half emptied | She was interrupted |
| A broken stove | Her husband spent little on her comfort |
| Dirty towels | The attorney sees a bad housekeeper; Mrs. Hale sees a man's dirty hands |
| An empty birdcage | Someone wanted company |

The third row matters most. **The same setting tells different people different things.** Who is looking is part of the evidence.

### A character and a room
The narrator of "The Yellow Wallpaper" is put in a former nursery. "The windows are barred for little children," she explains. She has an innocent reason for the bars, and we see another one. The room treats a grown woman as a child, and it is hard to leave.

${steps({
        title: 'Relate a setting to a character: the nursery in “The Yellow Wallpaper.”',
        steps: [
          { title: 'Pick exact details', body: 'Barred windows, a bed that cannot be moved, a room at the top of the house.' },
          { title: 'Ask who chose it', body: 'John did. She wanted a room downstairs, with roses, “but John would not hear of it.”' },
          { title: 'Ask what it suggests about her situation', body: 'Her wishes count for little. She is cared for, watched and kept in, like a child.' },
          { title: 'Claim', body: 'The nursery shows how John’s care treats his wife as a child who must be kept from harm and from choices.' },
        ],
        answer: 'The room reveals the relationship as well as the character.',
      })}`,
      blocks: [],
      precheck: ask('What is mood?',
        ['The feeling a passage creates in the reader', 'Setting details are one way to create it.'],
        ['The narrator’s attitude toward the subject', 'That is tone.'],
        ['The time and place of the story', 'That is setting.'],
        ['The main character’s personality', 'That is characterization.']),
      checkpoints: [
        ask('Glaspell repeats “lonesome” in describing the farm. What is the main effect?',
          ['It creates a mood of isolation around Minnie’s life', 'We feel the loneliness before we learn about her.'],
          ['It shows that the narrator has a small vocabulary', 'The repetition is deliberate.'],
          ['It proves that the farm is far from any road', 'A road is nearby. It simply cannot be seen from the hollow.'],
          ['It hints that the farm is haunted', 'Nothing in the story points to ghosts.']),
        ask('The attorney and Mrs. Hale read the dirty towels differently. What does this show about setting?',
          ['What it reveals depends partly on who is looking', 'Each observer brings values to the same detail.'],
          ['It has no fixed details in this story', 'The towels are the same for both.'],
          ['It matters only when characters agree on it', 'The disagreement is the point.'],
          ['It is less important than dialogue', 'Here setting and dialogue work together.']),
      ],
      revisit: 'Setting details create mood, the reader’s feeling. A place also tells you about the person in it, and about whoever is looking at it.',
    },
    {
      id: 'STR-1.R',
      ced: 'STR-1.R (skill 3.A)',
      title: 'Patterns That Set Up Expectations',
      minutes: 5,
      summary:
        'Some story patterns are so common that readers expect them to go a certain way. A writer can follow the pattern or break it, and both choices carry meaning.',
      body: String.raw`### Familiar patterns
Some dramatic situations are so common that they are called **archetypes**. Each one sets up an **expectation**:

| Pattern | What we expect |
|---|---|
| A crime and an investigator | The expert finds the clue and names the guilty person |
| A strange old house | Something ghostly will appear |
| A journey | The traveler comes back changed |
| A stranger arrives | The community is upset, then settles |

**For the exam, you do not have to identify or label archetypes.** You do need to explain how a plot builds and then meets or breaks expectations.

### Follow it or break it
**Glaspell** sets up a detective story: a body, a sheriff, a search. We expect the officials to solve it.

1. The officials look in the wrong place.
2. Two women who were brought to pack clothes solve it.
3. They **hide** the solution.

Even the title joins in. A jury should sit in a courtroom, and in 1917 women could not serve on juries in most states. Here two women decide the case in a kitchen.

**Gilman** begins with a "colonial mansion" that her narrator would like to call "a haunted house." We wait for a ghost. A woman does appear, behind the wallpaper, but what haunts the house is the narrator's own confinement.

### Turn it into analysis
Use this sentence frame, then make it your own:

> The opening leads us to expect ___. When ___ happens instead, the story suggests that ___.

*The opening leads us to expect that the lawmen will solve the murder. When the women solve it and stay silent, the story suggests that justice may lie outside the law.*`,
      blocks: [
        order('How Glaspell uses and breaks the detective pattern', 'tap the events in the order they happen',
          'The sheriff brings a party to search the farmhouse',
          'The men decide the kitchen holds nothing important',
          'The women notice work left half done',
          'The women find the canary in the sewing box',
          'Mrs. Hale hides the box in her coat pocket'),
      ],
      precheck: ask('Why do familiar story patterns matter to a reader?',
        ['They create expectations a writer can meet or break', 'Both choices shape meaning.'],
        ['They must be named on the AP exam', 'The course guide says labeling them is not expected.'],
        ['They show that a story is unoriginal', 'Original stories often rework old patterns.'],
        ['They always end happily', 'Many common patterns end badly.']),
      checkpoints: [
        ask('How does “A Jury of Her Peers” break the pattern of a detective story?',
          ['The people who solve the case hide the answer', 'We expect a solution to be announced.'],
          ['No crime has taken place', 'A man has been killed.'],
          ['There are no clues to find', 'The kitchen is full of them.'],
          ['The sheriff turns out to be guilty', 'Nothing suggests that.']),
        ask('Which sentence best analyzes a broken expectation?',
          ['We expect a ghost, but what haunts the house is her confinement', 'It gives the expectation, the change and the meaning.'],
          ['The story uses the haunted house archetype', 'It gives only a label.'],
          ['The ending was a surprise to me', 'It gives a reaction without analysis.'],
          ['Old houses are common in stories from the 1890s', 'It says nothing about this story’s meaning.']),
      ],
      revisit: 'Common patterns create expectations. Say what we expect, what happens instead and what that suggests. No labels needed.',
    },
    {
      id: 'NAR-1.J–L',
      ced: 'NAR-1.J–L (skills 4.A, 4.B)',
      title: 'Narrative Distance and Stream of Consciousness',
      minutes: 8,
      summary:
        'Narrators can stand near or far from events: in place, in time, in relationship and in feeling. Stream of consciousness is the closest view of all, a character’s thoughts as they flow.',
      body: String.raw`### Narrators who are characters
Some narrators are **characters** who speak straight to the reader. They may:

- **recall** events after they are over; or
- **describe** events as they occur.

"The Yellow Wallpaper" does the second. The narrator writes in secret and stops when someone comes: "There comes John, and I must put this away." She cannot know how her story ends. We often understand her danger before she does.

### Narrative distance
**Narrative distance** is how far the narrator is from the events or characters. There are four kinds:

| Distance | Ask |
|---|---|
| **Physical** | Was the narrator there? |
| **Chronological** | How much time has passed? |
| **Relationship** | Who are these people to the narrator? |
| **Emotional investment** | How much does the narrator care? |

Distance is not good or bad. A close narrator gives feeling and may miss the whole picture. A distant one may see more and feel less.

### Stream of consciousness
In **stream of consciousness**, a character's thoughts flow on without a break, one leading to the next **by association**. Virginia Woolf's narrator in "The Mark on the Wall" sees a small mark and wonders what it is:

> "If that mark was made by a nail, it can't have been for a picture, it must have been for a miniature"

Within a few lines she has gone from the nail to the people who lived there before, and then to the view from a train. She describes the process herself: "How readily our thoughts swarm upon a new object."

How to recognize it:

- long, loosely joined sentences, or fragments
- jumps that follow a **private** connection
- little or no explanation for the reader

First person alone is not enough. A narrator who tells events in clear order is using first person, not stream of consciousness.

### Try it
Read all four narrators in "Warm." Look at what each one **knows**. Then compare the two tones.`,
      blocks: [{ type: 'sim', sim: 'narrator-lab' }],
      precheck: ask('Which story is told in stream of consciousness?',
        ['One that follows a mind from thought to thought', 'Associations, not a plan, join the thoughts.'],
        ['One told by any “I”', 'A first-person narrator can tell events in clear order.'],
        ['One told long after the events', 'That describes distance in time.'],
        ['One in which water is a symbol', 'The “stream” is a flow of thoughts.']),
      checkpoints: [
        ask('A woman of sixty tells the story of a quarrel she had at twelve. Which distance is most noticeable?',
          ['Chronological', 'Forty-eight years separate the telling from the event.'],
          ['Physical', 'She was there.'],
          ['Relationship', 'It is her own quarrel.'],
          ['There is no distance', 'Time has passed, so she may judge or misremember.']),
        ask('The narrator of “The Yellow Wallpaper” writes as events happen. What is one effect?',
          ['We may see her danger before she does', 'She cannot look back, so readers must judge.'],
          ['We know the ending from the start', 'She does not know it herself.'],
          ['We learn what John is secretly thinking', 'We get only what she sees and guesses.'],
          ['We can trust every judgment she makes', 'Her view changes as she grows more ill.']),
      ],
      revisit: 'Distance can be physical, in time, in relationship or emotional. Stream of consciousness follows thoughts by association, not in planned order.',
    },
    {
      id: 'NAR-1.M–O',
      ced: 'NAR-1.M–O (skill 4.C)',
      title: 'Perspective and Tone',
      minutes: 7,
      summary:
        'Tone is the attitude of a narrator, character or speaker toward a subject. It grows out of that person’s background and perspective, and you can hear it in descriptive words.',
      body: String.raw`### Where tone comes from
**Background → perspective → word choice → tone.**

Mrs. Hale is a farmer's wife. She knows the work and the weather, and she knew John Wright. Asked about him, she grants that he "paid his debts." Then she says he was "like a raw wind that gets to the bone." Someone from town might call him quiet. Her comparison comes from her own life, and it gives a **bitter** tone.

### Adjectives and adverbs take sides
Descriptive words do two jobs. They **describe** a thing, and they show an **attitude** toward it. Look at how Glaspell's narrator handles the men:

- Mr. Hale speaks "with good-natured **superiority**."
- The attorney speaks "with the gallantry of a young **politician**."
- He pushes the pans with a "**disdainful** push of the foot."

Take those words out and the men are only talking. With them, the narrator's tone toward the men is quietly **critical**.

### Name the tone exactly
"Positive" and "negative" are too broad. "The tone is descriptive" says nothing.

| Too vague | More exact |
|---|---|
| Positive | affectionate, admiring, hopeful |
| Negative | bitter, scornful, resentful |
| Neutral | detached, matter-of-fact |
| Mixed | resigned, wry, uneasy |

Two words are often better than one: "**fond but impatient**."

### Listen for a gap
In "The Yellow Wallpaper," the narrator writes: "John laughs at me, of course, but one expects that in marriage." The words accept it. The phrase "of course" sounds like someone who has stopped hoping for more. The tone is **resigned**, perhaps **ironic**, and the hurt shows underneath.

${steps({
        title: 'Name a tone and prove it: “He is very careful and loving, and hardly lets me stir without special direction.”',
        steps: [
          { title: 'Mark the loaded words', body: '“careful,” “loving,” “hardly lets me stir”' },
          { title: 'Notice how they fit together', body: 'The praise and the complaint are joined by “and,” as if there were no conflict.' },
          { title: 'Consider her background', body: 'She has been told that he knows best, so she reports control as love.' },
          { title: 'Name the tone', body: 'Dutiful on the surface, with resentment she does not admit.' },
        ],
        answer: 'A dutiful tone that lets resentment slip through.',
      })}`,
      blocks: [
        sort('What tone do the words suggest?', ['Admiring', 'Scornful', 'Resigned'],
          ['“She rose, splendid and unafraid, to answer them.”', 'Admiring', '“Splendid” and “unafraid” praise her.'],
          ['“He strutted in, trailing his usual cloud of excuses.”', 'Scornful', '“Strutted” and “cloud of excuses” mock him.'],
          ['“The roof leaked again, as it would, and she fetched the pail.”', 'Resigned', '“As it would” accepts the problem without hope.'],
          ['“Naturally, the committee had formed a committee.”', 'Scornful', 'The repetition makes the group look foolish.'],
          ['“They had lost, of course; they always did.”', 'Resigned', '“Of course” and “always” expect nothing better.'],
          ['“His patient hands had mended half the boats in the harbor.”', 'Admiring', '“Patient” and the size of the work show respect.']),
      ],
      precheck: ask('What is tone?',
        ['An attitude toward a subject', 'It may belong to a narrator, a character or a speaker.'],
        ['The feeling a reader gets', 'That is mood.'],
        ['The main idea of a story', 'That is closer to theme.'],
        ['The volume of a character’s voice', 'Tone in a text is attitude, not sound.']),
      checkpoints: [
        ask('The narrator says that Mr. Hale speaks “with good-natured superiority.” What does “superiority” add?',
          ['A critical attitude toward him', 'He may mean well, but the narrator notes that he looks down on the women.'],
          ['Proof that he outranks the sheriff', 'He is a farmer helping with the search.'],
          ['A sign that he knows who did it', 'He knows no more than the other men.'],
          ['An admiring attitude toward his wisdom', 'His remark about trifles turns out to be wrong.']),
        ask('Which claim about tone is most precise?',
          ['The narrator’s tone is dutiful, with resentment underneath', 'It names two attitudes and how they relate.'],
          ['The narrator’s tone is negative', 'Many different tones are negative.'],
          ['The narrator uses a lot of tone', 'Every text has a tone. This names none.'],
          ['The narrator’s tone is descriptive', 'Description is a method, not an attitude.']),
      ],
      revisit: 'Background shapes perspective, and perspective shapes word choice. Name a tone exactly, and prove it with the words that carry it.',
    },
    {
      id: 'LAN-1.M–N',
      ced: 'LAN-1.D–K, LAN-1.M–N (skills 7.B, 7.C, 7.D)',
      title: 'Building a Body Paragraph',
      minutes: 7,
      summary:
        'A body paragraph develops one step of your reasoning. It makes a claim, gives evidence, explains the evidence and links back to the thesis.',
      body: String.raw`### Quick recall from Unit 3
- A **thesis** is an interpretation you can defend.
- A **line of reasoning** is the order of claims that defends it.
- **Commentary** explains how evidence supports a claim.
- Evidence is **sufficient** when both its amount and its quality support the reasoning.

### What a paragraph must do
| Part | Job |
|---|---|
| **Topic sentence** | States the claim of this paragraph |
| **Evidence** | Short, exact details from the text |
| **Commentary** | Says how the details prove the claim |
| **Link** | Ties the claim to the thesis |

These are jobs, not a fixed order. A good paragraph often goes back and forth: evidence, commentary, more evidence, more commentary.

### The topic sentence is a claim
- **Fact:** "Mrs. Peters is the sheriff's wife."
- **Device:** "Glaspell uses dialogue in this scene."
- **Claim:** "Mrs. Peters's memories pull her away from the law she married into."

Only the third gives you something to prove.

### Connect the parts of the text
The exam often asks how **different elements work together**. Strong commentary joins two of them:

*The setting is silent, and so is the dead bird. Because Mrs. Peters has known that silence herself, the small body speaks to her as no legal argument could.*

Setting, symbol and character are working on one claim.

${steps({
        title: 'Build a paragraph. Thesis: the story shows that justice depends on who is willing to see.',
        steps: [
          { title: 'Topic sentence', body: 'The men miss the motive because they have already decided what matters.' },
          { title: 'Evidence', body: 'The sheriff looks around the room and sees “nothing here but kitchen things,” with “a little laugh.”' },
          { title: 'Commentary', body: 'The laugh shows that he has judged before looking. “Nothing” dismisses the room and also the woman who spent her life in it.' },
          { title: 'Link to the thesis', body: 'Glaspell gives the men every power to search and none of the willingness to see, so the legal case fails in the room where the truth lies.' },
        ],
        answer: 'Claim, evidence, commentary and link, all about seeing.',
      })}`,
      blocks: [
        sort('Which job does the sentence do?', ['Claim', 'Evidence', 'Commentary'],
          ['Mrs. Hale’s guilt is what turns her into Minnie’s defender.', 'Claim', 'It is an interpretation the paragraph must prove.'],
          ['She cries, “Who’s going to punish that?”', 'Evidence', 'It is a detail taken from the text.'],
          ['Her question puts neglect beside murder, as if both belonged in court.', 'Commentary', 'It explains what the quotation does.'],
          ['The birdcage door has been “pulled apart” at one hinge.', 'Evidence', 'It is an exact detail.'],
          ['The damage suggests force in a house where no one speaks of it.', 'Commentary', 'It explains what the damaged cage implies.'],
          ['The quilt shows Minnie’s calm giving way.', 'Claim', 'It is an interpretation that needs details of the sewing.']),
      ],
      precheck: ask('What should a topic sentence in a literary essay do?',
        ['State a claim that supports the thesis', 'The rest of the paragraph then proves it.'],
        ['Summarize what happens next', 'Plot summary gives you nothing to prove.'],
        ['Name as many devices as possible', 'A list of devices is not a claim.'],
        ['Repeat the thesis word for word', 'It should advance the reasoning one step.']),
      checkpoints: [
        ask('Which is the best topic sentence?',
          ['The narrator’s praise of John hides a protest she cannot voice', 'It makes a claim that needs proof.'],
          ['The narrator’s husband is named John and is a doctor', 'This is a fact.'],
          ['In this paragraph I will discuss the narrator’s husband', 'This announces a subject and claims nothing.'],
          ['Gilman uses imagery, diction and syntax', 'This lists devices without a meaning.']),
        ask('A paragraph has a claim and three quotations but no commentary. What is wrong?',
          ['It never explains how the evidence supports the claim', 'Quotations do not explain themselves.'],
          ['It needs a fourth quotation', 'More evidence would leave the same gap.'],
          ['It should give the plot before the claim', 'Summary would not explain the evidence.'],
          ['Nothing, because evidence is what counts', 'Evidence works only when commentary connects it.']),
      ],
      revisit: 'One paragraph, one claim. Give exact evidence, explain it and link it to the thesis. The best commentary shows elements working together.',
    },
    {
      id: 'LAN-1.O–P',
      ced: 'LAN-1.O–P (skill 7.E)',
      title: 'Coherence',
      minutes: 6,
      summary:
        'Writing is coherent when each idea leads logically to the next: inside a sentence, between sentences and between paragraphs. Order does most of the work, and linking words make it visible.',
      body: String.raw`### Three levels
| Level | What must connect |
|---|---|
| **Sentence** | One clause to the next |
| **Paragraph** | One sentence to the next |
| **Essay** | One paragraph to the next |

### Order first
Coherence begins with a **logical arrangement**. A linking word cannot repair ideas in the wrong order. Test a paragraph like this: could you shuffle the sentences and lose nothing? If so, they are a list, not reasoning.

### Tools that show the link
| Tool | Example |
|---|---|
| **Transition** | *because, however, as a result, only then* |
| **Repetition** | Return to a key word such as *silence* |
| **Synonym** | *silence … stillness … quiet* |
| **Pronoun reference** | *This silence* points back to the last sentence |
| **Parallel structure** | *She hides the box; she hides the motive; she hides her friend.* |

"This" alone is often unclear. Write "this **refusal**" or "this **silence**," so the reader knows what you mean.

### Pick the transition that names the relationship
- *Also* and *another* only **add**.
- *Because* and *so* show a **cause**.
- *Yet* and *however* show a **contrast**.
- *Only after* shows that **order** matters.

**Before:** "Mrs. Peters says the law must punish crime. Also, she tries to hide the bird."

**After:** "Mrs. Peters says the law must punish crime, **yet** moments later she tries to hide the bird."

The word *yet* turns two facts into a conflict.

### Try it
Put the body paragraph in order. Watch how "that flat repetition" and "question it" point back to earlier sentences.`,
      blocks: [
        order('Put the body paragraph in order', 'tap the sentences in the order they belong',
          'Mrs. Peters begins the story loyal to the law.',
          'Early on, she tells Mrs. Hale that “the law is the law.”',
          'That flat repetition sounds learned, as if she has never had to question it.',
          'Only when she remembers losing her own child does she begin to question it.',
          'So when she reaches for the box, she chooses understanding over the duty she started with.'),
        sort('What relationship does the transition show?', ['Adds', 'Contrasts', 'Shows cause'],
          ['She is watched; as a result, she writes in secret.', 'Shows cause', 'The first fact leads to the second.'],
          ['He is kind, yet he never listens.', 'Contrasts', 'The two facts pull against each other.'],
          ['The house is cold. It is also dark.', 'Adds', 'A second detail joins the first.'],
          ['Because no one visited, no one knew.', 'Shows cause', 'The reason comes first.'],
          ['The men search; the women, however, notice.', 'Contrasts', 'Searching and noticing are set against each other.'],
          ['Moreover, the jars have burst.', 'Adds', '“Moreover” adds a further point.']),
      ],
      precheck: ask('When is a paragraph coherent?',
        ['When each idea leads logically to the next', 'Order and links work together.'],
        ['When every sentence starts with a transition', 'Transitions cannot fix a poor order.'],
        ['When it uses long, formal words', 'Clarity matters more than vocabulary.'],
        ['When it has exactly five sentences', 'Length has nothing to do with it.']),
      checkpoints: [
        ask('Which revision best shows the relationship between the ideas?',
          ['John is gentle, yet his gentleness leaves her no way to object', '“Yet” shows the contrast, and “gentleness” repeats the key idea.'],
          ['John is gentle. Also, she cannot object', '“Also” hides the tension between the ideas.'],
          ['John is gentle, and she is his wife, and she cannot object', 'Joining with “and” shows no relationship.'],
          ['John is gentle. In conclusion, she cannot object', 'Nothing is being concluded.']),
        ask('A draft reads, “She hides the box. This is important.” How would you improve “This”?',
          ['Write “This refusal to testify,” so the reference is clear', 'A noun after “this” tells the reader what it points to.'],
          ['Change it to “It is important”', '“It” is just as unclear.'],
          ['Add “very” before “important”', 'Emphasis does not make the reference clear.'],
          ['Move it to a new paragraph', 'Distance makes the reference even less clear.']),
      ],
      revisit: 'Put ideas in logical order first. Then show the links with precise transitions, repeated key words and clear references such as “this silence.”',
    },
  ],
};

export default pack;
