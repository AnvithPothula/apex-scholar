/**
 * AP English Language and Composition Unit 8 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024 (Unit 8, printed pages 69–73). Sections follow the unit's essential
 * knowledge codes: comparisons (RHS-1.K), how choices shape the way a writer is
 * seen (RHS-1.L–M), adapting to an audience (RHS-1.N), skills 1.B and 2.B;
 * style (STL-1.Q) and irony (STL-1.R), skills 7.A and 8.A; placing modifiers
 * (STL-1.S) and parenthetical elements (STL-1.T), skills 7.B and 8.B. Word
 * choice is Unit 5, tone is Unit 6 and limiting a claim with modifiers is Unit
 * 7, so this pack builds on them. Answering counterarguments is Unit 9.
 *
 * Passages are public domain, checked against Project Gutenberg: Swift, A
 * Modest Proposal (#1080); Paine, Common Sense (#147); Wollstonecraft, A
 * Vindication of the Rights of Woman (#3420); Du Bois, The Souls of Black Folk
 * (#408). The town library and the clinic are invented.
 *
 * Two new simulations, style-lab and placement-lab. The McCreary ELA book is
 * general argument writing, so nothing is adapted from it.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });

const pack = {
  slug: 'ap-english-language-and-composition/unit-8',
  subject: 'AP English Language and Composition',
  unit: 'Unit 8: Style, Audience, and Irony',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'By now you can name a writer’s choices. This unit asks how those choices land on real people: which comparisons an audience understands, how a sentence makes its writer look, and how a writer can mean the opposite of what the page says. ' +
    'The unit adds only a few new ideas, so use the extra time to practice the skills you find hardest.',
  sections: [
    {
      id: 'RHS-1.K',
      ced: 'RHS-1.K (skills 1.B, 2.B)',
      title: 'Comparisons the Audience Already Understands',
      minutes: 8,
      summary:
        'Writers use similes, metaphors, analogies and anecdotes to connect with an audience. A comparison works only if the audience knows and accepts the familiar half.',
      body: String.raw`### Four kinds
| Kind | What it does | Example |
|---|---|---|
| **Simile** | Compares with *like* or *as* | *The debt grew like mold.* |
| **Metaphor** | Says that one thing is another | *The debt was a second landlord.* |
| **Analogy** | Uses a familiar situation to explain or argue | *Borrowing to pay a loan is like digging to get out of a hole.* |
| **Anecdote** | Tells a short story that stands for a larger truth | *My aunt sold her car to pay one bill.* |

### Every comparison has a familiar half
In 1776, many colonists argued that America had done well under Britain, so it should stay. Thomas Paine answered:

> We may as well assert that because a child has thrived upon milk, that it is never to have meat

| New idea | Familiar idea |
|---|---|
| America under Britain | A child on milk |
| Independence | Solid food |

Every reader had seen a child grow. If you accept that children **should** outgrow milk, you are already halfway to accepting independence. Britain becomes useful, but only for a while.

### Shared and understood
A comparison fails in two ways:
- **The audience doesn't know it.** A chess analogy is lost on people who have never played.
- **The audience knows it differently.** "Our school should run like an army" pleases some readers and alarms others.

### Analyze the comparison, not the label
In 1792, Mary Wollstonecraft described women who were admired for beauty and given nothing useful to do:

> Confined then in cages, like the feathered race, they have nothing to do but to plume themselves, and stalk with mock-majesty from perch to perch.

(*the feathered race* = birds; *plume themselves* = clean and arrange their feathers)

${steps({
  title: 'Explain what a comparison does for an audience',
  steps: [
    { title: 'Name both halves', body: 'Admired, idle women are compared with caged birds.' },
    { title: 'Say what the audience already feels about the familiar half', body: 'Her readers kept pet birds. They found them pretty, and they knew that a bird in a cage isn’t free.' },
    { title: 'Find what carries over', body: 'Being fed and admired isn’t the same as being free. “Mock-majesty” adds that the honor is fake.' },
    { title: 'Connect it to the purpose', body: 'She wants readers who think that such women are lucky to see them as prisoners.' },
  ],
  answer: 'By comparing admired women to birds that strut “with mock-majesty from perch to perch,” Wollstonecraft turns a sight her readers find charming into an image of a prison, and so asks them to see praise without freedom as a kind of insult.',
})}`,
      blocks: [
        sort('Will this comparison work for this audience?', ['It should work', 'The audience may not know it', 'It may offend or mislead'],
          ['To farmers: “A budget is like seed. Eat it now, and there’s no harvest.”', 'It should work', 'It uses something that they know well.'],
          ['To ten-year-olds: “The vote was a filibuster in slow motion.”', 'The audience may not know it', 'Few children know what a filibuster is.'],
          ['To hospital patients: “Our waiting room is a zoo.”', 'It may offend or mislead', 'It compares the patients with animals.'],
          ['To new drivers: “Checking your phone for five seconds is like closing your eyes for the length of a football field.”', 'It should work', 'It turns a number into something that they can picture.'],
          ['To teachers abroad: “This plan is a Hail Mary.”', 'The audience may not know it', 'The phrase comes from American football.'],
          ['To grieving families: “The storm was a wake-up call.”', 'It may offend or mislead', 'It makes their loss sound like a useful lesson.']),
      ],
      precheck: ask('When does a comparison help an argument?',
        ['When the audience knows the familiar half and sees it as the writer does', 'It has to be shared and understood.'],
        ['When it is as surprising as possible', 'Surprise can help, but not if the readers are lost.'],
        ['Whenever it uses “like” or “as”', 'That only makes it a simile.'],
        ['When it replaces the evidence', 'A comparison explains or persuades, but it doesn’t prove.']),
      checkpoints: [
        ask('What does Paine’s comparison with a child and milk suggest about British rule?',
          ['It was useful at one stage, but America has outgrown it', 'Milk is right for an infant and not enough for later.'],
          ['It was always harmful', 'The child “has thrived.”'],
          ['It should continue forever', 'He mocks that conclusion.'],
          ['It is too complicated to judge', 'The comparison makes it simple.']),
        ask('Which sentence analyzes Wollstonecraft’s comparison best?',
          ['The caged birds make her readers see that women who are admired and fed can still be prisoners.', 'It explains what carries over and why that matters.'],
          ['Wollstonecraft uses a simile about birds.', 'It names the device and stops.'],
          ['The simile paints a picture in the reader’s mind.', 'It could describe any simile.'],
          ['Wollstonecraft dislikes birds.', 'The birds stand for something else.']),
      ],
      revisit:
        'Find both halves, ask what the audience already knows and feels about the familiar one, and say what carries over. A comparison that isn’t shared doesn’t work.',
    },
    {
      id: 'RHS-1.L–M',
      ced: 'RHS-1.L–M (skills 1.B, 2.B)',
      title: 'How Your Sentences Make You Look',
      minutes: 7,
      summary:
        'Diction and syntax shape how an audience sees the writer, and so how far it accepts the argument. Word choice can reveal bias and cost credibility.',
      body: String.raw`### Readers judge the writer too
| Term | Meaning |
|---|---|
| **Diction** | Word choice |
| **Syntax** | The way sentences are built and arranged |

Before readers accept a claim, they decide whether to trust the person who makes it. They decide partly from **how** it is said.

- *"Folks here can't pay that."* The writer seems like a neighbor.
- *"Residents lack the means to pay."* The writer seems like an official.
- *"These greedy crooks are bleeding us dry."* The writer seems angry, and perhaps unfair.

### Two writers explain their own style
Paine wrote for ordinary readers, many of whom heard the pamphlet read aloud. He promised:

> I offer nothing more than simple facts, plain arguments, and common sense

The words are short and the list is neat. He sounds like an honest man with nothing to hide. That is a **choice** too: calling your argument "simple facts" is a clever way to make it hard to question.

Wollstonecraft wrote in a time when women's writing was expected to be pretty. She told readers that she would try to avoid it:

> I shall try to avoid that flowery diction which has slided from essays into novels, and from novels into familiar letters and conversation.

She wants to be judged as a **thinker**, so her style has to show thinking.

### Bias shows
**Loaded words** make a judgment before the reader has seen the evidence.

| Neutral | Loaded |
|---|---|
| *changed his position* | *flip-flopped* |
| *group* | *mob*, or *freedom fighters* |
| *spending* | *waste*, or *investment* |

Loaded words please people who already agree. The others stop to argue with the **word**, and never reach the claim.

### On the exam
Don't write "This makes her seem credible" and stop. Say credible **to whom**, and **why that audience** would care.`,
      blocks: [
        sort('What does the word choice show?', ['A judgment is built into the words', 'Mostly neutral'],
          ['The mayor crept into the meeting ten minutes late.', 'A judgment is built into the words', '“Crept” suggests guilt.'],
          ['The mayor arrived ten minutes after the meeting began.', 'Mostly neutral', 'It reports the time.'],
          ['So-called experts have approved the design.', 'A judgment is built into the words', '“So-called” rejects them before any evidence.'],
          ['Three engineers approved the design.', 'Mostly neutral', 'It says who and how many.'],
          ['The company dumped 40 workers.', 'A judgment is built into the words', '“Dumped” compares the workers with trash.'],
          ['The company ended 40 jobs in May.', 'Mostly neutral', 'It gives the number and the date.']),
      ],
      precheck: ask('How can loaded words hurt an argument?',
        ['Readers who don’t already agree may stop trusting the writer', 'The bias costs credibility with that audience.'],
        ['They always make sentences too long', 'Length isn’t the problem.'],
        ['They are grammatically wrong', 'They can be perfectly correct.'],
        ['They make the claim impossible to understand', 'The meaning is usually very clear.']),
      checkpoints: [
        ask('Why does Paine describe his argument as “simple facts, plain arguments, and common sense”?',
          ['It makes him look honest, and it suggests that any sensible reader will agree', 'The plain style supports the picture he gives of himself.'],
          ['It admits that the argument is weak', 'He presents plainness as a strength.'],
          ['It shows that he knows few long words', 'The style is chosen for the audience.'],
          ['It tells readers that he has no opinion', 'He has a strong one.']),
        ask('A student wants to persuade the principal to change the dress code. Which sentence is the best choice?',
          ['The rule was applied to 40 girls and 3 boys last month, so students doubt that it is fair.', 'It gives evidence in words that the principal can accept.'],
          ['This sexist joke of a rule has to go.', 'The principal may defend the school and never consider the point.'],
          ['I guess the rule is kind of bad or whatever.', 'It doesn’t seem serious.'],
          ['The aforementioned regulation necessitates immediate reconsideration.', 'It sounds stiff, and it gives no reason.']),
      ],
      revisit:
        'Diction and syntax create a picture of the writer. Ask which audience would trust that person. Loaded words show bias and usually persuade only people who already agree.',
    },
    {
      id: 'RHS-1.N',
      ced: 'RHS-1.N (skills 1.B, 2.B)',
      title: 'One Purpose, Different Audiences',
      minutes: 8,
      summary:
        'Audiences differ, and they change. Writers adjust evidence, organization and language to the perspectives, contexts and needs of the people they want to reach.',
      body: String.raw`### Three things you can adjust
A nurse wants more people to come to a free flu clinic (an invented example).

| | Parents of small children | Local business owners |
|---|---|---|
| **Need** | Keep a child safe | Keep the staff healthy |
| **Evidence** | How sick young children can get | Working days lost each winter |
| **Organization** | The risk first, then the easy solution | Cost first, then savings |
| **Language** | *your child*, *Saturday morning* | *staff*, *per employee* |

The **purpose** stays the same. So does the **truth**. Choosing what to say first isn't lying. Leaving out something that the audience needs to know would be.

### Audiences are dynamic
*Dynamic* means changing. The same people may need a different argument:
- **after an event.** Before a flood, people ask whether a wall is worth the money. After it, they ask why there wasn't one.
- **after they have heard you before.** They already know your first point.
- **because no audience is only one thing.** A parent can also be a business owner.

### Try it
Keep one message, and change its words, its sentences and its pronouns. Watch three audiences.

### Reading for audience
When you analyze a passage, look for signs of the writer's guess about the readers:
- **What isn't explained?** The writer expects them to know it.
- **What is defended?** The writer expects them to doubt it.
- **Who are "we" and "you"?** The pronouns show who is inside the group.

- **Weak:** "The author appeals to the audience."
- **Better:** "She never explains what a mortgage is, but she spends a paragraph defending the word 'loan,' which suggests that she is writing to homeowners who are ashamed of debt."`,
      blocks: [
        { type: 'sim', sim: 'style-lab', props: {} },
        sort('The purpose is to bring back the school garden. What has the writer adjusted?', ['Evidence', 'Organization', 'Language'],
          ['To the science department: test scores from classes that used the garden', 'Evidence', 'The facts match what these readers care about.'],
          ['To a busy principal: the request comes in the first sentence', 'Organization', 'The order respects a reader with little time.'],
          ['To first graders: “bugs” in place of “insect populations”', 'Language', 'The words fit the readers’ age.'],
          ['To the budget office: the price of seeds and tools for one year', 'Evidence', 'It answers the question that this office will ask.'],
          ['To parents who opposed it last year: their worry is answered before the request', 'Organization', 'The writer puts the objection first.'],
          ['To the garden club: “we” and “our beds”', 'Language', 'The pronouns include the readers.']),
      ],
      precheck: ask('What should stay the same when a writer adapts an argument to a new audience?',
        ['The purpose and the truth of what is said', 'The choices change, but the facts don’t.'],
        ['Every word', 'Then nothing would be adapted.'],
        ['The order of the reasons', 'Organization can change.'],
        ['The evidence that comes first', 'Different readers need different evidence.']),
      checkpoints: [
        ask('A speech explains no technical terms, but it spends several minutes defending the cost of the project. What does this suggest about the audience?',
          ['The speaker expects experts who worry about money', 'What isn’t explained is known, and what is defended is doubted.'],
          ['The speaker expects beginners who love the project', 'Beginners would need explanations.'],
          ['The speaker has no audience in mind', 'The choices point to one.'],
          ['The audience has already agreed to pay', 'Then the cost would need no defense.']),
        ask('Why might the same town need a different argument for a flood wall after a flood?',
          ['The audience has changed, because its experience and its worries are now different', 'Audiences are dynamic.'],
          ['The facts about walls have changed', 'The audience changed, not the walls.'],
          ['Arguments can be used only once', 'There is no such rule.'],
          ['The writer’s purpose must be different', 'The purpose is still to build the wall.']),
      ],
      revisit:
        'Adjust evidence, organization and language to what an audience values, knows and doubts. In a passage, notice what is explained, what is defended, and who “we” are.',
    },
    {
      id: 'STL-1.Q',
      ced: 'STL-1.Q (skills 7.A, 8.A)',
      title: 'Describing a Style',
      minutes: 8,
      summary:
        'Style is the mix of word choice, syntax and conventions that a writer uses. Describe the mix precisely, and then say what it does.',
      body: String.raw`### Three ingredients
| Ingredient | Ask |
|---|---|
| **Word choice** | Short or long words? Everyday or formal? Concrete or abstract? |
| **Syntax** | Long or short sentences? Balanced? What comes last? |
| **Conventions** | Which punctuation marks appear most? Are any rules broken? |

A style isn't one trick. It is a **pattern** that you can point to more than once.

### Two styles side by side
**Paine, 1776:**

> there is something very absurd, in supposing a continent to be perpetually governed by an island.

**Du Bois, 1903:**

> Between me and the other world there is ever an unasked question: unasked by some through feelings of delicacy; by others through the difficulty of rightly framing it.

| | Paine | Du Bois |
|---|---|---|
| **Word choice** | Blunt: *absurd*, *continent*, *island* | Careful and polite: *delicacy*, *rightly framing* |
| **Syntax** | One push toward the last word | A pause, then two balanced halves |
| **Conventions** | Little punctuation | A colon and a semicolon that slow you down |
| **Effect** | The idea looks silly at once | The silence is examined with patience |

Paine wants you to **laugh** at an idea. Du Bois wants you to **feel** a question that nobody will say aloud. The question, when it comes, is "How does it feel to be a problem?" After such polite sentences, it hits hard.

### Words for describing style
- **Word choice:** plain, formal, technical, concrete, abstract, elevated
- **Syntax:** clipped, flowing, balanced, piled up, interrupted
- **Overall:** restrained, urgent, conversational, solemn, playful

Avoid "the author uses diction." Every writer uses diction. Say **what kind**.

${steps({
  title: 'Write one sentence about a style (Du Bois)',
  steps: [
    { title: 'Describe the word choice', body: 'He uses polite, careful words, such as “delicacy” and “rightly framing.”' },
    { title: 'Describe the syntax', body: 'The sentence is divided into two balanced parts that sort people into two groups.' },
    { title: 'Name the tension', body: 'The manner is calm, but the subject is painful.' },
    { title: 'Say what it does to readers', body: 'White readers in 1903 may have recognized themselves in one of the two groups.' },
    { title: 'Join them', body: 'Put the features first, then the effect and the purpose.' },
  ],
  answer: 'In a patient, balanced sentence that sorts the silent into those with “feelings of delicacy” and those who can’t find the words, Du Bois describes his readers’ embarrassment so politely that they are led to recognize it as their own.',
})}`,
      blocks: [
        sort('Which ingredient of style does each note describe?', ['Word choice', 'Syntax', 'Conventions'],
          ['Almost every noun is something you could touch.', 'Word choice', 'It describes concrete nouns.'],
          ['Each paragraph ends with a sentence of three or four words.', 'Syntax', 'It describes sentence length and arrangement.'],
          ['Dashes break into nearly every sentence.', 'Conventions', 'It describes punctuation.'],
          ['She prefers “house” to “residence” and “ask” to “inquire.”', 'Word choice', 'These are everyday words.'],
          ['He starts three clauses in a row in the same way.', 'Syntax', 'Repeated structure is syntax.'],
          ['He writes “Justice” and “Truth” with capital letters.', 'Conventions', 'The unusual capitals are a choice about conventions.']),
      ],
      precheck: ask('What makes up a writer’s style?',
        ['The mix of word choice, syntax and conventions', 'Style is the combination.'],
        ['Only the figurative language', 'This is just one part.'],
        ['The topic of the text', 'Two writers can treat one topic in very different styles.'],
        ['The number of paragraphs', 'This is about length and organization.']),
      checkpoints: [
        ask('Which sentence describes a style most precisely?',
          ['Clipped sentences and everyday verbs make the report sound like a witness who has no time to waste.', 'It names two features and their effect.'],
          ['The author uses diction and syntax to express the point.', 'This is true of every writer.'],
          ['The style is very good and flows well.', 'It praises, but it doesn’t describe.'],
          ['The author writes in a unique style.', 'It doesn’t say what the style is.']),
        ask('How does Du Bois’s style prepare for “How does it feel to be a problem?”',
          ['The polite, balanced sentences make the blunt question more shocking', 'The contrast creates the force.'],
          ['The angry words before it make it expected', 'The words before it are restrained.'],
          ['The question repeats the wording of the first sentence', 'The first sentence only says that a question exists.'],
          ['The style has no connection with the question', 'The contrast between them matters.']),
      ],
      revisit:
        'Style = word choice + syntax + conventions. Find a pattern, use a precise adjective for it, and explain its effect. Look for a tension between the manner and the subject.',
    },
    {
      id: 'STL-1.R',
      ced: 'STL-1.R (skills 7.A, 8.A)',
      title: 'Irony and Complex Perspectives',
      minutes: 9,
      summary:
        'Irony can appear when an argument clashes with what readers expect or value. Stylistic choices are the clues that a writer means more, or something else, than the words say.',
      body: String.raw`### Irony lives in a gap
In writing, irony is a **gap** between what the text says and what the writer wants you to understand. You notice it because something **doesn't fit** your expectations or values.

### Swift's calm voice
In 1729, Ireland was starving under English landlords. Jonathan Swift published a pamphlet in the voice of a helpful planner. He begins politely:

> I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.

(*liable to* = open to)

Then he proposes that the poor sell their babies as food for the rich. The gap is enormous: the **manner** belongs to a business report, and the **matter** is horrible.

The planner even explains who should buy them:

> I grant this food will be somewhat dear, and therefore very proper for landlords, who, as they have already devoured most of the parents, seem to have the best title to the children.

(*dear* = expensive; *title* = legal right)

For a moment, the mask slips. "Devoured" is a metaphor for rent and hunger. The landlords, Swift means, have been eating the Irish for years.

### How to be sure that it is irony
| Clue | In Swift |
|---|---|
| **The tone doesn't match the subject** | Calm arithmetic about children |
| **The claim breaks a value everyone shares** | No reader approves of it |
| **The writer hints at the real view** | The line about landlords |

Late in the pamphlet, the planner says, "let no man talk to me of other expedients," and then lists sensible ones, such as teaching landlords mercy. (*expedients* = solutions) **Those** are what Swift wants.

### A quieter kind
Wollstonecraft begins her book with an apology:

> My own sex, I hope, will excuse me, if I treat them like rational creatures

Nobody should have to be excused for that. The false apology shows how badly women were usually treated.

### Irony and complexity
A writer can also hold **two real views**: admiration and doubt, love and anger. This isn't irony, but it is **complex**. Look for *yet*, *and still*, praise with a cold word inside it, or a joke in a sad place.

${steps({
  title: 'Write about irony without only saying “this is ironic”',
  steps: [
    { title: 'State what the text says', body: 'Landlords have the best right to buy the children.' },
    { title: 'State what readers expect or value', body: 'Children aren’t property, and nobody has a right to them.' },
    { title: 'Point to the clue', body: '“Devoured most of the parents” is a harsh phrase in the middle of a polite sentence.' },
    { title: 'State what the writer means', body: 'The landlords’ greed is already destroying families.' },
    { title: 'Explain why irony works better here', body: 'A direct attack could be ignored. This way, readers feel the horror first, and then see where it belongs.' },
  ],
  answer: 'Swift’s planner politely grants landlords the “best title to the children” because they have “already devoured most of the parents,” and the readers’ disgust at the proposal turns into disgust at the rents that England already accepts.',
})}`,
      blocks: [
        sort('Is the writer being ironic, complex, or direct?', ['Ironic: means something else', 'Complex: holds two real views', 'Direct: means what it says'],
          ['What a thoughtful city: it has given the homeless a whole bridge to sleep under.', 'Ironic: means something else', 'The praise clashes with the facts.'],
          ['I love this town, and I couldn’t wait to leave it.', 'Complex: holds two real views', 'Both feelings are real.'],
          ['The city should open two more shelters before winter.', 'Direct: means what it says', 'It is a plain recommendation.'],
          ['Naturally, the best way to save the forest is to sell it.', 'Ironic: means something else', '“Naturally” introduces something absurd.'],
          ['He was a brave general and a careless father.', 'Complex: holds two real views', 'The writer respects one side and criticizes the other.'],
          ['The report is late, and it leaves out the main cost.', 'Direct: means what it says', 'The criticism is open.']),
      ],
      precheck: ask('Where does irony in an argument often come from?',
        ['A difference between the argument and what readers expect or value', 'The gap tells you to look for another meaning.'],
        ['A spelling mistake', 'Mistakes aren’t irony.'],
        ['Any sad event', 'Sadness alone isn’t ironic.'],
        ['A very long sentence', 'Length alone doesn’t create irony.']),
      checkpoints: [
        ask('In “as they have already devoured most of the parents,” what does Swift mean by “devoured”?',
          ['Landlords have ruined poor families through rent and neglect', 'The literal proposal reveals the metaphor.'],
          ['Landlords have fed the parents well', 'This is the opposite.'],
          ['The parents have left for America', 'Nothing here says so.'],
          ['Swift supports the landlords', 'This is the moment when he attacks them.']),
        ask('Why is Wollstonecraft’s apology for treating women “like rational creatures” ironic?',
          ['She apologizes for something that should be normal, which exposes how women are usually treated', 'The gap is between the apology and what readers should value.'],
          ['She is truly sorry for writing the book', 'The apology isn’t sincere.'],
          ['She believes that women aren’t rational', 'Her book argues that they are.'],
          ['She wants men to apologize to her', 'The sentence is addressed to women.']),
      ],
      revisit:
        'Find the gap between what is said and what readers expect. Point to the clue in the style, state the real meaning, and explain why the indirect way works. Two real views at once is complexity, not irony.',
    },
    {
      id: 'STL-1.S',
      ced: 'STL-1.S (skills 7.B, 8.B)',
      title: 'Putting Modifiers in the Right Place',
      minutes: 7,
      summary:
        'Modifiers qualify, clarify or specify. Put them as close as possible to the thing they describe, or the sentence may say something else.',
      body: String.raw`### Close means clear
Unit 7 used modifiers to limit a claim. Now the question is **where** they go.

- *She read a letter **from her father** on the bus.*
- *She read a letter on the bus **from her father**.*

In the second, the bus seems to be from her father.

### Three common problems
| Problem | Unclear | Clear |
|---|---|---|
| **Misplaced:** too far away | *He sold the car to a student with no brakes.* | *He sold the car with no brakes to a student.* |
| **Dangling:** nothing to describe | *Walking home, the rain began.* | *Walking home, I felt the rain begin.* |
| **Squinting:** points both ways | *Students who practice often improve.* | *Students who often practice improve.* |

In the last one, "often" could go with "practice" or with "improve."

### Small words, big changes
*Only, nearly, almost, even* and *just* change whatever they stand next to. Move one, and you change the **facts**.

### Try it
Put the modifier in each place. Watch which facts the sentence rules out.

### Check the start of your sentences
Essays often begin sentences with a description. The next noun **must** be the thing described:

- **Unclear:** *Using short sentences, the war seems sudden.* (The war isn't using sentences.)
- **Clear:** *Using short sentences, **Lincoln** makes the war seem sudden.*

This is the most useful check in rhetorical analysis. After "By using..." or "Using...", the **writer's name** comes next.

### On the multiple-choice section
A question may ask which version of a sentence is clearest. Find the modifier, find its target, and choose the version that puts them **together**.`,
      blocks: [
        { type: 'sim', sim: 'placement-lab', props: {} },
        sort('Is the modifier in the right place?', ['Clear', 'Misplaced or dangling'],
          ['Covered in mud, the dog ran into the kitchen.', 'Clear', 'The dog is covered in mud.'],
          ['Covered in mud, I washed the dog.', 'Misplaced or dangling', 'Now “I” am covered in mud.'],
          ['By repeating “we,” King includes his audience.', 'Clear', 'King is the one who repeats.'],
          ['By repeating “we,” the audience feels included.', 'Misplaced or dangling', 'The audience isn’t repeating anything.'],
          ['We served soup to the guests in paper cups.', 'Misplaced or dangling', 'The guests seem to be in the cups.'],
          ['The report that she wrote last night is on your desk.', 'Clear', '“That she wrote last night” follows “report.”']),
      ],
      precheck: ask('Where should a modifier go?',
        ['Next to the word, phrase or clause that it describes', 'Closeness reduces ambiguity.'],
        ['Always at the start of the sentence', 'This works only if its target comes next.'],
        ['Always at the end of the sentence', 'It may end up far from its target.'],
        ['Wherever the sentence sounds longest', 'Clarity matters, not length.']),
      checkpoints: [
        ask('Which sentence says that the club accepts students and nobody else?',
          ['The club accepts only students.', '“Only” stands next to “students.”'],
          ['Only the club accepts students.', 'No other group accepts them.'],
          ['The club only accepts students; it never helps them find jobs.', 'Here “only” limits what the club does.'],
          ['The only club accepts students.', 'There is just one club.']),
        ask('Which revision fixes “Using vivid images, the poverty becomes real”?',
          ['Using vivid images, Swift makes the poverty real.', 'The writer now follows the description.'],
          ['Using vivid images, the poverty is becoming real.', 'Poverty still seems to use images.'],
          ['The poverty, using vivid images, becomes real.', 'The problem has only moved.'],
          ['Using images that are vivid, poverty becomes real.', 'The target is still wrong.']),
      ],
      revisit:
        'Find the modifier, find its target, and put them together. After “Using...” or “By...,” name the writer. Moving “only” changes the facts.',
    },
    {
      id: 'STL-1.T',
      ced: 'STL-1.T (skills 7.B, 8.B)',
      title: 'Parenthetical Elements: The Useful Interruption',
      minutes: 7,
      summary:
        'A parenthetical element interrupts a sentence with extra information. The sentence works without it, so ask why the writer wanted the audience to have it.',
      body: String.raw`### Take it out and see
A **parenthetical element** can be removed, and the sentence still works:

- *The bridge, **built in 1931,** closed on Monday.*
- *The bridge closed on Monday.*

It can stand between **commas**, **dashes** or **parentheses**. Unit 7 showed how the marks differ: parentheses whisper, commas speak normally, and dashes point.

### If it isn't needed, why is it there?
| Job | Example |
|---|---|
| **Explain** a term | *The aquifer (an underground layer of water) is shrinking.* |
| **Identify** a person | *Ana Ruiz, **who runs the clinic,** disagrees.* |
| **Answer a doubt** early | *The plan—**which costs less than last year's**—starts in May.* |
| **Show an attitude** | *He promised, **once again,** to look into it.* |

The first two serve the audience's **needs**. The last two serve the writer's **purpose**.

### Du Bois adds a sting
After saying that he seldom answers the question of how it feels to be a problem, Du Bois continues:

> And yet, being a problem is a strange experience,—peculiar even for one who has never been anything else, save perhaps in babyhood and in Europe.

(*save* = except)

The main statement ends at "experience." What follows seems like an extra remark. But "and in Europe" makes a quiet accusation: the problem isn't **him**. It is the country he lives in.

### Swift hides a joke
Swift's planner mentions another cruel idea, and says that some people might criticize it

> (although indeed very unjustly) as a little bordering upon cruelty

Without the parentheses, the planner would be reporting an objection. With them, he waves it away in four words. The interruption is where you hear the **irony**.

### In your own writing
- Use them for a **source** or a **quick definition**.
- One in a sentence is plenty. Two make readers lose the main clause.
- If the information is **important**, don't hide it. Give it its own sentence.

### Essential or not?
- *Students **who work at night** need later buses.* Only those students need them. It is **essential**, so there are no commas.
- *Students, **who work at night,** need later buses.* Now all students work at night.

Two commas changed the claim.`,
      blocks: [
        sort('Why did the writer add the interruption?', ['Helps the audience understand', 'Pushes the writer’s purpose'],
          ['The tariff (a tax on imports) passed in June.', 'Helps the audience understand', 'It defines a term.'],
          ['The senator—who has never visited the school—wants to close it.', 'Pushes the writer’s purpose', 'It attacks the senator’s judgment.'],
          ['Dr. Osei, a heart surgeon, supports the law.', 'Helps the audience understand', 'It tells readers who she is.'],
          ['The fee is, to put it kindly, a surprise.', 'Pushes the writer’s purpose', 'It shows what the writer really thinks.'],
          ['Accra, the capital of Ghana, hosted the meeting.', 'Helps the audience understand', 'It locates the city for readers who may not know it.'],
          ['The repair, which would take one afternoon, has waited six years.', 'Pushes the writer’s purpose', 'The detail makes the delay look worse.']),
      ],
      precheck: ask('What is true of a parenthetical element?',
        ['The sentence is still complete without it', 'It adds information, but it isn’t essential.'],
        ['It always stands in parentheses', 'Commas and dashes can mark it too.'],
        ['It always contains the main clause', 'The main clause is outside it.'],
        ['It is a mistake that editors remove', 'It can be a useful choice.']),
      checkpoints: [
        ask('What does Du Bois suggest with “save perhaps in babyhood and in Europe”?',
          ['That other places didn’t treat him as a problem, so the cause is American society', 'The small addition carries a large criticism.'],
          ['That he was unhappy in Europe', 'Europe is an exception to the problem.'],
          ['That babies are a problem', 'Babyhood is the other exception.'],
          ['That he has forgotten his childhood', 'This isn’t the point.']),
        ask('What changes if commas are added to “Drivers who text cause accidents”: “Drivers, who text, cause accidents”?',
          ['It now claims that all drivers text and cause accidents', 'The clause no longer limits which drivers.'],
          ['Nothing changes', 'The commas change the claim.'],
          ['It now covers fewer drivers', 'It covers more.'],
          ['It becomes a question', 'The end mark hasn’t changed.']),
      ],
      revisit:
        'Remove it, check that the sentence still works, and ask why it was added. It may meet an audience’s need or push a purpose. Commas around an essential clause change the claim.',
    },
  ],
};

export default pack;
