/**
 * AP English Language and Composition Unit 9 — study pack.
 *
 * Written against the AP English Language and Composition CED effective Fall
 * 2024 (Unit 9, printed pages 75–79). Sections follow the unit's essential
 * knowledge codes, all under skills 3.C and 4.C: entering a conversation
 * (CLE-1.Y), how sources relate to a thesis (CLE-1.Z), credibility (CLE-1.AA),
 * conceding (CLE-1.AB), rebutting (CLE-1.AC), refuting (CLE-1.AD), transitions
 * (CLE-1.AE) and arguments with no counterargument (CLE-1.AF). The unit leaves
 * time for review, so the last section compares the three exam essays, from the
 * CED's exam overview (printed p. 107) and scoring guidelines (pp. 125–136).
 *
 * Passages are public domain: Franklin's speech of September 17, 1787 (Madison's
 * notes, Avalon Project), Paine's Common Sense (Project Gutenberg #147), Susan
 * B. Anthony's 1873 speech (#18281), Douglass 1852 (#202), Thoreau's essay on
 * civil disobedience (#71) and Lincoln's Second Inaugural (#8). The town with
 * the buses is invented.
 *
 * One new simulation, response-lab. The McCreary ELA book is general argument
 * writing, so nothing is adapted from it.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-language-and-composition/unit-9',
  subject: 'AP English Language and Composition',
  unit: 'Unit 9: Counterarguments and Exam Review',
  examWeight: 'no unit weighting (these skills appear across the whole exam)',
  intro:
    'Every argument joins a conversation that started without you. This last unit teaches you to answer the people who disagree: when to say “you’re right,” when to say “look at it this way,” and when to say “that isn’t true, and here is why.” ' +
    'It ends with the three exam essays side by side.',
  sections: [
    {
      id: 'CLE-1.Y',
      ced: 'CLE-1.Y (skills 3.C, 4.C)',
      title: 'Joining the Conversation',
      minutes: 6,
      summary:
        'Other people have already thought and argued about your subject. An effective writer engages with those positions instead of pretending to be the first to speak.',
      body: String.raw`### You arrive late
Imagine that you walk into a room where people have been arguing for an hour. If you shout your opinion at once, nobody listens. If you say, "Some of you think this, others think that, and I'd like to add something," they turn around.

An essay works in the same way.

### Three things to know before you speak
| Question | Example: phones in school |
|---|---|
| **Who is in the conversation?** | Teachers, parents, students, researchers |
| **What does each side want to protect?** | Attention, safety, freedom |
| **What has already been said many times?** | "Phones are distracting" |

The second question matters most. People who disagree with you usually care about something **real**. If you name it, they feel understood.

### There are more than two sides
In 1849, Henry David Thoreau criticized the American government. Some people around him wanted no government at all. He places himself carefully:

> unlike those who call themselves no-government men, I ask for, not at once no government, but at once a better government.

He takes a position that is **neither** "obey" **nor** "abolish." By naming the group that he doesn't belong to, he makes his own view exact, and he sounds more reasonable to readers who feared the extreme one.

### What engaging isn't
- **A hint:** "Some people may disagree." Who? Why? The scoring guidelines say that a hint doesn't earn the sophistication point.
- **A straw man:** describing a silly version of the other side, because it is easy to knock down.
- **A list:** naming five opinions and answering none.

### The test of fairness
Describe the other view so well that a person who holds it would say, **"Yes, that's what I think."** Then answer it.`,
      blocks: [
        sort('Does the writer really engage with the other position?', ['Engages with it', 'Only hints at it', 'Straw man'],
          ['Parents who want phones in school often fear an emergency in which they can’t reach their child.', 'Engages with it', 'It names who, what and why.'],
          ['Of course, not everyone will agree with this.', 'Only hints at it', 'It says nothing about their reasons.'],
          ['People who like phones think that children should never learn anything.', 'Straw man', 'Nobody holds this view.'],
          ['Some teachers use phones for quick quizzes, and they would lose that tool.', 'Engages with it', 'It gives a real cost.'],
          ['There are many opinions on this complex topic.', 'Only hints at it', 'It could be about anything.'],
          ['Opponents of the park simply hate trees.', 'Straw man', 'It replaces their reasons with an insult.']),
      ],
      precheck: ask('What does it mean to enter an ongoing conversation about a subject?',
        ['To engage with positions that others have already argued', 'Your claim responds to theirs.'],
        ['To write in an informal style', 'The conversation is about ideas, not tone.'],
        ['To quote as many people as possible', 'Quoting isn’t the same as responding.'],
        ['To avoid taking a side', 'You still take a position.']),
      checkpoints: [
        ask('Why does Thoreau mention the “no-government men”?',
          ['To separate his position from a more extreme one and make it precise', 'He asks for a better government, not for none.'],
          ['To announce that he has joined them', 'He says that he is unlike them.'],
          ['To prove that government is perfect', 'He criticizes it.'],
          ['To change the subject', 'It defines his claim.']),
        ask('Which sentence engages best with people who oppose a longer school day?',
          ['Many families depend on what students earn after school, so a longer day could cost them money.', 'It states a real interest fairly.'],
          ['Some people are against it for various reasons.', 'It gives no reason.'],
          ['Lazy students want to go home and sleep.', 'It insults them.'],
          ['Nobody could seriously oppose this plan.', 'It denies that the position exists.']),
      ],
      revisit:
        'Know who is speaking, what they want to protect, and what has already been said. State the other view so fairly that its supporters would accept your summary.',
    },
    {
      id: 'CLE-1.Z',
      ced: 'CLE-1.Z (skills 3.C, 4.C)',
      title: 'Support, Complement, Contradict',
      minutes: 6,
      summary:
        'A source can support your thesis, complement it by adding something different, or contradict it. Each relationship gives the source a different job in your essay.',
      body: String.raw`### Three relationships
| The source | What it does | Its job in your essay |
|---|---|---|
| **Supports** | Points to the same conclusion | Evidence |
| **Complements** | Adds a different angle that fits with yours | Depth, a new reason, a condition |
| **Contradicts** | Points to another conclusion | An objection to answer |

Take the thesis *Our town should make its buses free.*

- **Supports:** a study in which more people used free buses.
- **Complements:** a report that shows how heavy traffic delays ambulances. It isn't about bus fares, but it gives you a second reason.
- **Contradicts:** a town where free buses led to crowding and late buses.

### Complementary sources are easy to miss
They don't mention your claim. **You** have to make the link: *"If fewer cars also means faster ambulances, then free buses help people who never ride them."* That sentence is real **synthesis**, because neither source said it.

### Contradiction is useful
A source that disagrees gives you something to respond to. In the synthesis essay, students often skip it. If you bring it in and answer it, you show that your thesis has been **tested**.

### One source, two relationships
A source can support one part of your thesis and contradict another. Read for **parts**, not for a label. A study might find that free buses brought more riders (support), but that few of them had given up a car (contradiction).

### Quick notes for the 15-minute reading period
Beside each source, write a letter and three or four words:
- **S** more riders, same cost
- **C** ambulances faster
- **X** crowding, late buses

You now have a plan: S and C build the body, and X becomes your counterargument.`,
      blocks: [
        sort('Thesis: “The city should turn empty lots into gardens.” What is each source’s relationship to it?', ['Supports', 'Complements', 'Contradicts'],
          ['Streets with gardens reported fewer broken windows.', 'Supports', 'It shows a direct benefit of gardens.'],
          ['Empty lots are the only cheap land left for new homes.', 'Contradicts', 'It offers a better use for the land.'],
          ['Older people who live alone see friends less often every year.', 'Complements', 'It isn’t about gardens, but gardens could be a place to meet.'],
          ['Soil in many old lots contains lead.', 'Contradicts', 'It suggests that the plan could be dangerous.'],
          ['Three garden projects paid for themselves within four years.', 'Supports', 'It shows that the plan can work.'],
          ['Summers in the city center are now 4 degrees hotter than in the suburbs.', 'Complements', 'You could link it to the cooling effect of plants.']),
      ],
      precheck: ask('What does a source that complements a thesis do?',
        ['It adds a different angle that fits with the thesis', 'It widens the argument.'],
        ['It praises the writer', 'This is “compliment” with an “i.”'],
        ['It repeats the same evidence', 'This would be support, and not a new angle.'],
        ['It proves that the thesis is wrong', 'This would be a contradiction.']),
      checkpoints: [
        ask('Thesis: “Schools should serve free breakfast.” A source shows that many students travel for over an hour each morning. What is the relationship?',
          ['It complements the thesis, because it suggests why students arrive hungry', 'The writer has to make the link.'],
          ['It contradicts the thesis', 'It doesn’t argue against breakfast.'],
          ['It has no possible use', 'It supplies a cause.'],
          ['It proves that the breakfast program works', 'It says nothing about results.']),
        ask('Why might a writer choose to include a source that contradicts the thesis?',
          ['Answering it shows that the thesis has been tested, and it adds credibility', 'The writer engages with the other side.'],
          ['The exam gives a point for every source', 'Points come from how sources are used.'],
          ['It hides the weakness of the thesis', 'It brings the weakness into the open.'],
          ['It makes the essay longer', 'Length isn’t a goal.']),
      ],
      revisit:
        'Label each source: supports, complements or contradicts. Make the link yourself for complementary sources. Turn a contradiction into your counterargument.',
    },
    {
      id: 'CLE-1.AB',
      ced: 'CLE-1.AB (skills 3.C, 4.C)',
      title: 'Conceding: “You’re Right About That”',
      minutes: 7,
      summary:
        'To concede is to accept part of another position, to agree that it is right in other circumstances, or to admit a limit of your own argument. Done well, it makes you stronger.',
      body: String.raw`### Three ways to concede
| Way | Example |
|---|---|
| **Accept all or part of the claim** | *Free buses will cost money. That is true.* |
| **Agree that it is right in other circumstances** | *In a village with no traffic, free buses would make little sense.* |
| **Admit a limit of your own argument** | *This plan won't help people who work at night.* |

### Franklin gives his vote
In September 1787, the delegates in Philadelphia had to decide whether to sign the Constitution. Many had doubts. Benjamin Franklin, who was 81, began with his own:

> I confess that there are several parts of this constitution which I do not at present approve, but I am not sure I shall never approve them

And a little later:

> I agree to this Constitution with all its faults, if they are such; because I think a general Government necessary for us

Look at what the concession **does**:
- The doubters hear that a famous man **shares their doubts**. They stop defending themselves.
- "I am not sure" makes changing one's mind look **wise**, not weak.
- After "because" comes the thing that matters more than the faults.

If Franklin had called the document perfect, the doubters would have had to disagree with him.

### Concede, then turn
A concession needs a **second half**. Without it, you have argued for the other side.

> *It is true that* the buses would cost \$400,000. *Even so,* ...

Franklin's turn is "because I think a general Government necessary for us."

### How much should you give away?
Concede what is **true** and what you can **afford**. If the objection destroys your main claim, don't concede and continue. **Change your thesis** (Unit 6).

### On the exam
- **Weak:** "Franklin concedes to build ethos."
- **Better:** "By admitting that he dislikes parts of the Constitution, Franklin allows other doubters to sign without pretending that they have no doubts."`,
      blocks: [
        sort('Which way of conceding is it?', ['Accepts part of the claim', 'Right in other circumstances', 'Admits a limit of the writer’s argument'],
          ['Critics are right that the first test had errors.', 'Accepts part of the claim', 'It agrees with one point.'],
          ['In a country with free child care, this objection would be fair.', 'Right in other circumstances', 'It names conditions that don’t hold here.'],
          ['My survey covered only one school.', 'Admits a limit of the writer’s argument', 'It says what the evidence can’t show.'],
          ['Yes, the new road will take land from two farms.', 'Accepts part of the claim', 'It accepts a real cost.'],
          ['For athletes in training, a high-sugar drink may make sense.', 'Right in other circumstances', 'It is true for one group.'],
          ['This plan won’t bring back the jobs already lost.', 'Admits a limit of the writer’s argument', 'It says what the plan can’t do.']),
      ],
      precheck: ask('What is a concession in an argument?',
        ['Accepting that all or part of another position is right', 'It can also admit a limit of your own.'],
        ['Refusing to answer an objection', 'A concession is an answer.'],
        ['Proving that an objection is false', 'This is refutation.'],
        ['Repeating your thesis more strongly', 'It says nothing about the other side.']),
      checkpoints: [
        ask('How does Franklin’s “with all its faults” help him persuade the doubters?',
          ['It shows that a person can have doubts and still sign', 'He shares their position before he asks them to act.'],
          ['It shows that the Constitution should be rejected', 'He votes for it.'],
          ['It proves that there are no faults', 'He admits that there may be some.'],
          ['It blames the doubters for the faults', 'He blames nobody.']),
        ask('Which sentence concedes and then turns back to the writer’s claim?',
          ['Although uniforms do cost families money at first, they end the yearly pressure to buy new fashions.', 'It accepts the cost and then outweighs it.'],
          ['Uniforms cost families money.', 'It concedes, but there is no turn.'],
          ['Uniforms are wonderful in every way.', 'There is no concession.'],
          ['People who dislike uniforms are wrong.', 'It rejects the view without a reason.']),
      ],
      revisit:
        'Accept what is true, name other circumstances, or admit a limit. Then turn: even so, because, still. If you have to concede your main claim, change the thesis.',
    },
    {
      id: 'CLE-1.AC',
      ced: 'CLE-1.AC (skills 3.C, 4.C)',
      title: 'Rebutting: “Look at It Another Way”',
      minutes: 7,
      summary:
        'To rebut is to offer a contrasting perspective on an argument and its evidence, or to bring alternative evidence, in order to suggest that all or part of a claim is invalid.',
      body: String.raw`### Two ways to rebut
| Way | Example |
|---|---|
| **Another perspective** on the same evidence | *Riders fell that year, but so did the number of routes.* |
| **Alternative evidence** | *Two other towns kept their buses free for ten years.* |

A rebuttal doesn't **prove** that the other side is wrong. It **proposes** that they may be, and it shows why.

### Anthony turns the argument around
In 1873, Susan B. Anthony claimed that women were citizens, and so already had the right to vote. Her opponents pointed to the words of the law. She states their view first:

> But, it is urged, the use of the masculine pronouns he, his and him, in all the constitutions and laws, is proof that only men were meant to be included in their provisions.

(*it is urged* = people argue; *provisions* = rules)

Then she answers:

> If you insist on this version of the letter of the law, we shall insist that you be consistent, and accept the other horn of the dilemma, which would compel you to exempt women from taxation for the support of the government, and from penalties for the violation of laws.

(*dilemma* = a choice between two bad options; *exempt* = free someone from a duty)

She doesn't deny that the laws say "he." She takes the **same evidence** and follows it further. If "he" leaves women out of voting, it also leaves them out of taxes and prison. Her opponents must accept both, or neither.

This move is called **following the logic to its end**. It works when the other side wouldn't like where the logic goes.

### Paine does it in one line
> But Britain is the parent country, say some. Then the more shame upon her conduct. Even brutes do not devour their young

(*brutes* = animals)

He accepts the word "parent" for a moment and asks what a good parent would do.

### Questions that help you rebut
1. Could **something else** explain the evidence?
2. Is the evidence **typical**?
3. If this reasoning is right, **what else** would have to be true?`,
      blocks: [
        sort('How does the writer rebut the claim?', ['Another explanation', 'Not typical', 'Follows the logic further'],
          ['Test scores fell, but the test was also changed that year.', 'Another explanation', 'The new test could be the cause.'],
          ['That study asked 12 people, and all of them were professors.', 'Not typical', 'The group doesn’t represent most people.'],
          ['If books are dangerous because they give people ideas, then we must close the schools too.', 'Follows the logic further', 'It shows where the reasoning would lead.'],
          ['Sales rose after the ad, but it was also December.', 'Another explanation', 'Holiday shopping may explain the rise.'],
          ['If we ban whatever could be misused, we’ll have to ban spoons.', 'Follows the logic further', 'The result is absurd, so the rule must be too broad.'],
          ['The quote comes from the worst week in the hospital’s history.', 'Not typical', 'One bad week isn’t the normal case.']),
      ],
      precheck: ask('What does a rebuttal do?',
        ['It offers another perspective or other evidence that challenges a claim', 'It suggests that all or part of the claim is invalid.'],
        ['It agrees with the claim completely', 'This would be a full concession.'],
        ['It ignores the claim', 'A rebuttal responds.'],
        ['It attacks the person who makes the claim', 'It should answer the argument.']),
      checkpoints: [
        ask('How does Anthony answer the argument about “he, his and him”?',
          ['She shows that the same reasoning would free women from taxes and punishment', 'She follows the logic to a result that her opponents can’t accept.'],
          ['She denies that the laws use those words', 'She accepts that they do.'],
          ['She says that grammar is unimportant', 'She takes the wording seriously.'],
          ['She changes the subject to education', 'She stays with the law.']),
        ask('An opponent says, “Crime rose after the library opened, so libraries bring crime.” Which is the best rebuttal?',
          ['Crime rose by the same amount in towns with no new library.', 'Alternative evidence suggests that the library isn’t the cause.'],
          ['Libraries are good.', 'It doesn’t answer the evidence.'],
          ['You must hate reading.', 'It attacks the person.'],
          ['It is true that libraries bring crime.', 'It accepts the claim.']),
      ],
      revisit:
        'State the claim fairly. Then offer another explanation, question whether the evidence is typical, bring other evidence, or follow the logic to a place where the other side won’t go.',
    },
    {
      id: 'CLE-1.AD',
      ced: 'CLE-1.AD (skills 3.C, 4.C)',
      title: 'Refuting: “The Evidence Says No”',
      minutes: 8,
      summary:
        'To refute is to demonstrate, with evidence, that all or part of a claim is invalid. It is the strongest response, so it needs the strongest proof.',
      body: String.raw`### Three responses compared
| | You say | You need |
|---|---|---|
| **Concede** | "That's true." | Honesty, and a turn |
| **Rebut** | "There is another way to see it." | A good reason |
| **Refute** | "That's false." | Evidence that shows it |

In everyday English, people use *refute* to mean *deny*. In this course, you haven't refuted anything until you have **demonstrated** it.

### Douglass answers a listener
In 1852, Frederick Douglass imagined someone in his audience asking him to argue more calmly. He asks what there is left to argue:

> Must I undertake to prove that the slave is a man? That point is conceded already.

Then he brings evidence, and it comes from the slaveholders' own laws:

> There are seventy-two crimes in the state of Virginia, which, if committed by a black man (no matter how ignorant he be), subject him to the punishment of death; while only two of these same crimes will subject a white man to the like punishment.

His reasoning is quick. Nobody passes laws to punish property. If the law holds enslaved people responsible for crimes, the law already treats them as **human beings who can choose**.

Notice the source. If he had quoted a friend, opponents could have said that the friend was biased. He uses **their own law books**.

### Try it
Answer three objections. Each time, look at what you **know** before you choose.

${steps({
  title: 'Choose a response to an objection',
  steps: [
    { title: 'State the objection fairly', body: '“Later start times will ruin after-school sports.”' },
    { title: 'Ask whether it is true', body: 'Some practices would have to move. But “ruin” is a much bigger claim.' },
    { title: 'List your evidence', body: 'In a nearby district that changed its hours, the number of student athletes stayed the same for three years.' },
    { title: 'Match the response to the evidence', body: 'You can concede the part about schedules, and refute “ruin.”' },
    { title: 'Write it', body: 'Put the concession first, then the evidence.' },
  ],
  answer: 'Practices would have to move, and that is a real inconvenience. But later start times don’t ruin sports: in the next district, as many students played three years after the change as before it.',
})}

### Refute a part
You seldom need to destroy a whole argument. Find the **part** that your evidence can reach: a number, a cause, or a word such as *always*.`,
      blocks: [
        { type: 'sim', sim: 'response-lab', props: {} },
        sort('Claim: “Nobody reads newspapers now.” Which response is it?', ['Concedes', 'Rebuts', 'Refutes'],
          ['Printed papers do sell far fewer copies than they once did.', 'Concedes', 'It accepts part of the claim.'],
          ['Our local paper printed and sold 9,000 copies last Sunday.', 'Refutes', 'The number shows that “nobody” is false.'],
          ['Perhaps people do read the news, but on a screen.', 'Rebuts', 'It offers another way to see the change.'],
          ['You may be thinking of teenagers, and not of their grandparents.', 'Rebuts', 'It questions whether the evidence is typical.'],
          ['In towns whose paper has closed, that is true.', 'Concedes', 'It agrees for certain circumstances.'],
          ['In a survey last month, 4 in 10 adults here said that they read a newspaper every week.', 'Refutes', 'The evidence contradicts the claim directly.']),
      ],
      precheck: ask('What is the difference between rebutting and refuting?',
        ['Refuting demonstrates with evidence that a claim is invalid; rebutting offers another view of it', 'Refuting needs stronger proof.'],
        ['There is no difference in this course', 'The course defines them separately.'],
        ['Rebutting means that you agree', 'This is conceding.'],
        ['Refuting means saying “no” firmly', 'A denial isn’t a demonstration.']),
      checkpoints: [
        ask('Why is it effective that Douglass’s evidence comes from the laws of Virginia?',
          ['His opponents can’t reject it as biased, because the laws are their own', 'The other side supplies the proof.'],
          ['Everyone in his audience came from Virginia', 'He spoke in Rochester, New York.'],
          ['Laws are always fair', 'He uses them to expose unfairness.'],
          ['It shows that he agrees with the laws', 'He condemns them.']),
        ask('You believe that an objection is wrong, but you have no evidence against it. What is the best choice?',
          ['Rebut it by offering another explanation', 'You can question it honestly without claiming proof.'],
          ['Refute it by saying that it is false', 'You can’t demonstrate that.'],
          ['Pretend that nobody has raised it', 'Readers who know it will notice.'],
          ['Insult the people who believe it', 'This costs you credibility.']),
      ],
      revisit:
        'Look at your evidence before you choose a response. True? Concede and turn. Doubtful? Rebut. Provably false? Refute the part that your evidence reaches.',
    },
    {
      id: 'CLE-1.AA, AE',
      ced: 'CLE-1.AA, CLE-1.AE (skills 3.C, 4.C)',
      title: 'Placing a Counterargument',
      minutes: 7,
      summary:
        'Answering opposing arguments builds credibility. Transitions tell readers whose view they are reading, and where your own voice returns.',
      body: String.raw`### Why it makes you credible
A writer who admits that good arguments exist on the other side seems to have **looked**. A writer who hides them seems not to know, or not to want **you** to know.

### Two signals, not one
Readers need to know when you **leave** your own view and when you **come back**.

| Signal | Phrases |
|---|---|
| **Another voice begins** | *Critics argue that..., Some residents worry that..., It may seem that...* |
| **You concede** | *It is true that..., Granted, ..., Admittedly, ...* |
| **You return** | *Even so, ..., Yet..., But this overlooks..., The records show otherwise...* |

If the second signal is missing, a reader may think that the objection is **your** opinion.

Older writers used the same signals. Look at the openings that you have met:
- Paine: "But Britain is the parent country, **say some**."
- Anthony: "But, **it is urged**, ..."
- Douglass: "**I fancy I hear some one of my audience say**..."

Each one lets another voice into the text and labels it.

### Where should it go?
| Place | Good when |
|---|---|
| **Near the beginning** | The audience already believes the objection |
| **After your main evidence** | The objection is a reply to that evidence |
| **Inside the thesis** | You need a complex claim in one sentence |
| **Just before the conclusion** | It is the last doubt that readers will have |

Don't **end** on the objection. Your answer should have the last word.

### Build the paragraph
Put the pieces in order below. Notice that the fair summary comes **before** any criticism.`,
      blocks: [
        order('A counterargument paragraph for free buses', 'put the sentences in the order that makes the best paragraph',
          'Some residents worry that free buses will fill up and make daily riders late.',
          'It is a fair concern, because crowding is what drives people back to their cars.',
          'Even so, the town’s own count shows that buses are full for only two hours a day.',
          'Two extra buses in those hours would keep the rides on time.',
          'A crowded bus, then, is a reason to plan well, and not a reason to keep the fare.'),
        sort('What does the transition signal?', ['Another voice begins', 'The writer concedes', 'The writer’s view returns'],
          ['Opponents of the plan point out that...', 'Another voice begins', 'It says who is speaking.'],
          ['Granted, the first year will be hard.', 'The writer concedes', '“Granted” accepts a point.'],
          ['But this fear overlooks last year’s results.', 'The writer’s view returns', '“But this... overlooks” starts the answer.'],
          ['One might ask why the city should pay.', 'Another voice begins', 'It introduces a question from someone else.'],
          ['Admittedly, no plan can help everyone.', 'The writer concedes', '“Admittedly” marks a limit.'],
          ['The evidence, however, points the other way.', 'The writer’s view returns', '“However” turns back.']),
      ],
      precheck: ask('Why should a clear signal follow a counterargument?',
        ['So that readers know that the writer’s own view has returned', 'Otherwise the objection may sound like the writer’s claim.'],
        ['Because every paragraph needs ten transitions', 'One clear signal is enough.'],
        ['To hide the objection', 'The signal makes the structure visible.'],
        ['To end the essay', 'The answer still has to come.']),
      checkpoints: [
        ask('Your audience already believes a strong objection to your claim. Where does the counterargument usually belong?',
          ['Near the beginning, so that readers can stop thinking about it', 'Until it is answered, they won’t listen to the rest.'],
          ['In the very last sentence', 'The objection would get the last word.'],
          ['Nowhere, because mentioning it is risky', 'They already know it.'],
          ['In the title', 'This leaves no room for an answer.']),
        ask('What is wrong with this passage? “Critics say that the pool is unsafe. Children have been hurt there. The pool should stay open.”',
          ['No signal shows where the writer’s view returns, and the objection isn’t answered', 'A turn and a response are missing.'],
          ['It mentions critics', 'Mentioning them is fine.'],
          ['It takes a position', 'It should take one.'],
          ['It has too many transitions', 'It has too few.']),
      ],
      revisit:
        'Signal when another voice begins and when yours returns. Place the counterargument where the audience needs it. Give yourself the last word.',
    },
    {
      id: 'CLE-1.AF',
      ced: 'CLE-1.AF (skills 3.C, 4.C)',
      title: 'When No One Answers Back',
      minutes: 6,
      summary:
        'Not every argument mentions a counterargument. When you find none, ask whether the choice fits the occasion, or whether something important has been hidden.',
      body: String.raw`### Silence is also a choice
Some texts never mention the other side. That isn't always a flaw.

| Occasion | Why there may be no counterargument |
|---|---|
| **A funeral or a ceremony** | People came to honor, not to debate |
| **A crowd that already agrees** | The purpose is action, not agreement |
| **A very short text** | There is no room |
| **A view that deserves no platform** | Mentioning it would make it look respectable |

### Lincoln leaves it out
By March 1865, the Civil War was almost over. Many people in the North wanted the South to be punished. Lincoln ends his speech:

> With malice toward none; with charity for all

(*malice* = the wish to hurt; *charity* = kindness)

He never says, "Some of you want revenge, but..." To say so would have named and divided his listeners. Yet the other view is **there**, behind the word "malice." He answers it without inviting it to speak.

This is an **implied** counterargument. Look for it in words that push against something: *not, none, instead, still*.

### When silence is a warning
Ask:
1. Would an informed reader **expect** the objection here?
2. Would mentioning it have **hurt** the writer's claim?
3. Is the writer asking for something **big** (money, a law, a war)?

If you answer yes three times, the silence may be hiding a weakness. You can say so in an essay: *"The letter never mentions the cost, a silence that a taxpayer would notice."*

### Do you need one?
No rule on the exam says that an essay must have a counterargument. A **weak** one can hurt you. Include it when it makes your reasoning more honest or more exact. If you have ten minutes left and one body paragraph, **develop your evidence** first.`,
      blocks: [
        sort('No counterargument appears. Is the silence reasonable or suspicious?', ['Reasonable for the occasion', 'Suspicious: something is missing'],
          ['A speech at a retirement party praises a nurse’s 40 years of work.', 'Reasonable for the occasion', 'The guests came to celebrate.'],
          ['A company’s report on its new pill doesn’t mention side effects.', 'Suspicious: something is missing', 'Readers need this information.'],
          ['A sign on a trail says, “Bears ahead. Turn back.”', 'Reasonable for the occasion', 'The purpose is quick action.'],
          ['A mayor asks for $30 million and never mentions the critics.', 'Suspicious: something is missing', 'Voters would expect an answer.'],
          ['A coach talks to the team five minutes before the final.', 'Reasonable for the occasion', 'The audience already agrees.'],
          ['An article says that a new law has “no downside.”', 'Suspicious: something is missing', 'Almost every law has a cost to someone.']),
      ],
      precheck: ask('Must every effective argument include a counterargument?',
        ['No, some don’t address one explicitly', 'It depends on the audience, the occasion and the purpose.'],
        ['Yes, it is a rule of rhetoric', 'The course guide says otherwise.'],
        ['Yes, or the essay scores zero', 'There is no such rule.'],
        ['No, and including one is always a mistake', 'Often it helps.']),
      checkpoints: [
        ask('How does “With malice toward none” respond to people who wanted revenge?',
          ['It rejects their wish without naming them or dividing the audience', 'The counterargument is implied.'],
          ['It agrees with them', 'It asks for the opposite.'],
          ['It quotes them and refutes them with evidence', 'No quotation or evidence is given.'],
          ['It shows that Lincoln didn’t know about them', 'The word “malice” suggests that he did.']),
        ask('You have ten minutes left in the argument essay and only one short body paragraph. What is the best use of the time?',
          ['Add specific evidence and explain it', 'Evidence and commentary are worth up to four points.'],
          ['Write one sentence that says “some may disagree”', 'A hint earns nothing.'],
          ['Recopy the essay neatly', 'It adds no ideas.'],
          ['Add three counterarguments without answers', 'They would weaken your position.']),
      ],
      revisit:
        'No counterargument? Ask about the occasion, the audience and the size of the request. Look for implied opposition in words like none and instead. In your own essay, evidence comes first.',
    },
    {
      id: 'Review',
      ced: 'Exam overview (review of all skills)',
      title: 'The Three Essays Side by Side',
      minutes: 9,
      summary:
        'Section II has three essays, each worth six points with the same three rows. What changes is the material you work with and the kind of thesis you need.',
      body: String.raw`### The exam
| Section | What | Time | Weight |
|---|---|---|---|
| **I** | 45 multiple-choice questions | 60 min | 45% |
| **II** | 3 essays | 2 h 15 min | 55% |

Section II includes a **15-minute reading period**. After that, plan about **40 minutes** for each essay.

### What each essay asks
| Essay | You get | Your thesis must |
|---|---|---|
| **1. Synthesis** | Several sources on one issue | Take a **position on the issue** |
| **2. Rhetorical analysis** | One passage | Say **which choices** the writer makes and what they do |
| **3. Argument** | A short prompt and no sources | Take a **position on the idea** |

Watch out in essay 2: it is easy to argue about the **topic**. You aren't asked whether Lincoln was right. You are asked **how he says it, and why**.

### The same six points
| Row | Points | In short |
|---|---|---|
| **A. Thesis** | 0–1 | A claim that could be defended and that answers the prompt |
| **B. Evidence and commentary** | 0–4 | Specific evidence, and an explanation of how it supports your reasoning |
| **C. Sophistication** | 0–1 | Complex understanding, or a consistently strong style |

Row B is worth **four of the six** points. In the synthesis essay, you need evidence from **at least three** sources.

### A plan for 40 minutes
- **8 minutes:** read the prompt, choose a position, list two or three reasons with evidence.
- **28 minutes:** write. Start with a thesis in the first paragraph.
- **4 minutes:** reread. Check that every paragraph explains its evidence.

### Where this unit helps
- **Synthesis:** a source that contradicts you becomes your counterargument.
- **Rhetorical analysis:** explain **why** a writer concedes, rebuts or stays silent.
- **Argument:** choose evidence from history, books, your own life or the news, and answer the strongest objection.

### If you get stuck
Write the next sentence that begins with **"This matters because..."** It forces you into commentary, which is where most of the points are. You can improve the wording later.`,
      blocks: [
        sort('Which essay does this thesis belong to?', ['Synthesis', 'Rhetorical analysis', 'Argument'],
          ['Although wind farms change the landscape (Source B), towns should welcome them for steady income (Sources A, D).', 'Synthesis', 'It takes a position and uses the sources.'],
          ['By admitting his own doubts first, Franklin lets other delegates sign without shame.', 'Rhetorical analysis', 'It names a choice and its purpose.'],
          ['Boredom is valuable, because it forces us to invent.', 'Argument', 'It takes a position on an idea.'],
          ['Through short sentences and shared memories, the speaker turns grief into duty.', 'Rhetorical analysis', 'It explains how the speech works.'],
          ['Museums should be free, but only if the lost income is replaced, as Sources C and E suggest.', 'Synthesis', 'It joins sources in a qualified claim.'],
          ['Being wrong in public teaches more than being right in private.', 'Argument', 'It is a claim about an idea, with no text or sources.']),
      ],
      precheck: ask('How are the points divided in each AP English Language essay?',
        ['1 for the thesis, up to 4 for evidence and commentary, and 1 for sophistication', 'This makes six points.'],
        ['2 for each of the three rows', 'The middle row is worth more.'],
        ['6 for grammar', 'There is no separate grammar row.'],
        ['4 for the thesis and 2 for the evidence', 'The thesis is worth one point.']),
      checkpoints: [
        ask('Which thesis suits the rhetorical analysis essay on Anthony’s speech?',
          ['Anthony uses the calm language of the law to make denying women the vote look illegal.', 'It names a choice and its purpose.'],
          ['Women should have the right to vote.', 'It argues about the topic.'],
          ['Anthony gave a famous speech in 1873.', 'It is a fact.'],
          ['Anthony uses many rhetorical devices.', 'It doesn’t say which, or why.']),
        ask('Which row deserves most of your time, and why?',
          ['Evidence and commentary, because it is worth four of the six points', 'Specific evidence with explanation earns the most.'],
          ['Sophistication, because it is the hardest', 'It is worth one point.'],
          ['The thesis, because it is worth three points', 'It is worth one.'],
          ['None, because they are all equal', 'They aren’t equal.']),
      ],
      revisit:
        'Synthesis and argument take a position on an issue or idea. Rhetorical analysis explains choices. All three: 1 + 4 + 1 points. Spend your time on evidence and commentary.',
    },
  ],
};

export default pack;
