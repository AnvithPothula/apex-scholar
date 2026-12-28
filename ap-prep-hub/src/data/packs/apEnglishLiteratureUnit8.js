/**
 * AP English Literature and Composition Unit 8: Poetry III — study pack.
 *
 * Written against the AP English Literature and Composition CED effective Fall
 * 2024 (Unit 8, printed pages 95–100). The CED doesn't number topics, so
 * sections follow the unit's essential knowledge codes: ideas beyond the line
 * and punctuation (STR-1.AC–AD), interrupted patterns (STR-1.AE),
 * juxtaposition and antithesis (STR-1.AF), irony (STR-1.AG), paradox
 * (STR-1.AH), ambiguity (FIG-1.AG), symbols and attitude (FIG-1.AH), conceits
 * and combined comparisons (FIG-1.AI–AK), allusion (FIG-1.AL) and literary
 * argument (LAN-1.D–K, U, W). Unit 2 introduced juxtaposition and Unit 5
 * extended metaphor and allusion, so those are only recalled.
 *
 * The CED requires no particular poem. The unit's Progress Check essay is on a
 * metaphysical poem, so John Donne carries the most weight. Poems, all in the
 * public domain, and the texts quoted: Shelley's "Ozymandias" (Project
 * Gutenberg #4800); Blake's "London" (#1934); Donne's "Death, be not proud"
 * (1633, spelling modernized) and "A Valediction: Forbidding Mourning"
 * (Chambers's edition, Wikisource); Dickinson's "Much madness is divinest
 * sense" (#12242); Frost's "The Road Not Taken" (#29345); Shakespeare's Sonnet
 * 73 (#1041) and Countee Cullen's "Yet Do I Marvel" (1925, Wikisource).
 *
 * Two new simulations, punctuation-lab and conceit-lab, written for this unit.
 * Nothing was adapted from the textbooks in the textbook map.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-literature-and-composition/unit-8',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 8: Poetry III',
  examWeight: '36–45% of the multiple-choice section, together with Units 2 and 5',
  intro:
    'The poems in this unit say two things at once: a king’s boast that proves the opposite, a death that will die, a compass that stands for love. ' +
    'You will learn to stay with that kind of difficulty and use it as evidence. There are eight short poems. Read each one twice before you go on, and out loud if you can.',
  sections: [
    {
      id: 'STR-1.AC–AD',
      ced: 'STR-1.AC–AD (skill 3.C)',
      title: 'Follow the Sentence, Not the Line',
      minutes: 9,
      summary:
        'An idea in a poem can run past the end of a line or a stanza. Punctuation shows where the thought really stops, so read from mark to mark.',
      body: String.raw`### The poem
Percy Bysshe Shelley published "Ozymandias" in 1818. The name is a Greek one for the Egyptian pharaoh Ramses II.

> I met a traveller from an antique land  
> Who said: Two vast and trunkless legs of stone  
> Stand in the desert... Near them, on the sand,  
> Half sunk, a shattered visage lies, whose frown,  
> And wrinkled lip, and sneer of cold command,  
> Tell that its sculptor well those passions read  
> Which yet survive, stamped on these lifeless things,  
> The hand that mocked them, and the heart that fed:  
> And on the pedestal these words appear:  
> 'My name is Ozymandias, king of kings:  
> Look on my works, ye Mighty, and despair!'  
> Nothing beside remains. Round the decay  
> Of that colossal wreck, boundless and bare  
> The lone and level sands stretch far away.

**Vocabulary:** *trunkless* = without a body; *visage* = face; *mocked* = copied, and also made fun of.

### Read to the punctuation
If you stop at the end of each line, line 4 seems to say only "whose frown." The sentence that starts with "Near them" runs for **six lines**. Its main part is short: *a face lies there, and it tells you that the sculptor understood the king.*

To find the sense of a hard sentence:
1. Find where it **starts and stops**.
2. Find the **subject and verb**: "visage lies."
3. Put the rest back, one piece at a time.

### What each mark does here
| Mark | Where | Effect |
|---|---|---|
| **Colon** | "Who said:" | Hands the poem over to a new speaker |
| **Quotation marks** | The king's words | A voice inside a voice inside a voice |
| **Exclamation point** | "and despair!" | The king shouts |
| **Period** | "Nothing beside remains." | Silence answers |

The last sentence has no such stop until the end. It drifts across three lines, like the sand.

### Across stanzas
A sentence can cross a **stanza** break too. In Donne's "A Valediction: Forbidding Mourning," the first stanza begins "As virtuous men pass mildly away" and the main idea doesn't arrive until the second: "So let us melt, and make no noise." The gap makes you wait for the comparison to finish.

### Try it
Change one mark in each line and read it aloud. Listen for the silence.`,
      blocks: [
        { type: 'sim', sim: 'punctuation-lab', props: {} },
        sort('What is the punctuation doing?', ['Joins ideas', 'Creates a stop', 'Signals a change of voice'],
          ['A dash between two half-finished thoughts', 'Joins ideas', 'The second thought grows out of the first.'],
          ['A period in the middle of a line', 'Creates a stop', 'It breaks the flow where you don’t expect it.'],
          ['Quotation marks around a single line', 'Signals a change of voice', 'Someone else is speaking.'],
          ['No mark at the end of a line', 'Joins ideas', 'The sentence carries you over the edge.'],
          ['A colon after “she said”', 'Signals a change of voice', 'It introduces her words.']),
      ],
      precheck: ask('How should you read a line of poetry that ends without punctuation?',
        ['Keep going, because the sentence continues', 'The thought runs on into the next line.'],
        ['Stop for a full breath', 'A full stop belongs at a period.'],
        ['Treat the line as a complete idea', 'The idea may finish much later.'],
        ['Assume that a word is missing', 'Poets often carry a sentence past the line.']),
      checkpoints: [
        ask('Why does the period after “Nothing beside remains” matter?',
          ['It makes a short, flat sentence that answers the king’s boast with silence', 'The stop lets the emptiness register.'],
          ['It shows that the poem is over', 'Two and a half lines follow.'],
          ['It shows that the traveler has forgotten the story', 'He goes on to describe the desert.'],
          ['It corrects a mistake in the king’s words', 'The king’s words are quoted, not corrected.']),
        ask('In “Ozymandias,” what do the frown, the lip and the sneer “tell”?',
          ['That the sculptor understood the king’s feelings', 'Follow the sentence: they “Tell that its sculptor well those passions read.”'],
          ['That the king was loved by his people', '“Sneer of cold command” suggests the opposite.'],
          ['That the statue is still standing', 'Only the legs stand. The face is “half sunk.”'],
          ['That the traveler carved the statue', 'He only saw it.']),
      ],
      revisit:
        'Read from mark to mark, not from line to line. Find the subject and verb of a long sentence first. Then ask what a stop, a dash or a missing mark makes you feel or notice.',
    },
    {
      id: 'STR-1.AE',
      ced: 'STR-1.AE (skill 3.C)',
      title: 'When a Pattern Breaks',
      minutes: 7,
      summary:
        'Once a poem sets up a pattern, any interruption stands out. Find the pattern, find the break, and ask why the emphasis falls there.',
      body: String.raw`### The poem
William Blake published "London" in 1794:

> I wander through each chartered street,  
> Near where the chartered Thames does flow,  
> A mark in every face I meet,  
> Marks of weakness, marks of woe.
>
> In every cry of every man,  
> In every infant's cry of fear,  
> In every voice, in every ban,  
> The mind-forged manacles I hear:
>
> How the chimney-sweeper's cry  
> Every blackening church appals,  
> And the hapless soldier's sigh  
> Runs in blood down palace-walls.
>
> But most, through midnight streets I hear  
> How the youthful harlot's curse  
> Blasts the new-born infant's tear,  
> And blights with plagues the marriage hearse.

**Vocabulary:** *chartered* = given out by legal document, owned; *Thames* = London's river; *ban* = an official order; *manacles* = handcuffs; *hapless* = unlucky; *harlot* = prostitute; *blights* = ruins with disease.

### Build the pattern
Stanza 2 begins line after line with **"In every."** Each one adds a sound: a man, a baby, any voice, any law. You start to expect another.

### Then break it
> The mind-forged manacles I hear:

There is no "In every" here. After a list of real sounds, the line gives you something nobody can hear. The break puts all the weight on **"mind-forged manacles"**: chains that people have made inside their own heads.

If the line had been "In every heart, in every hand," the stanza would have been smoother and would have said much less.

### Kinds of pattern to watch
| Pattern | A break might be |
|---|---|
| Repeated words | A line without them |
| Regular rhyme | A word that doesn't rhyme |
| Even line lengths | One very short line |
| Regular beat | Two strong beats in a row |
| Equal stanzas | A single line that stands alone |

### Write about it
Use three steps: **pattern, break, meaning.**

*Blake repeats "In every" until the misery seems endless, then drops the phrase for "mind-forged manacles," so that the cause of the misery stands out from its sounds.*

You don't need the technical name of the meter or the repetition. You need to say what the break does.`,
      blocks: [
        sort('Does this keep the pattern or break it?', ['Keeps the pattern', 'Breaks the pattern'],
          ['After four stanzas of four lines, the fifth has one line.', 'Breaks the pattern', 'The single line stands alone and gets attention.'],
          ['Every stanza ends with the word “home,” and so does the last.', 'Keeps the pattern', 'The repetition holds to the end.'],
          ['Every stanza ends with “home,” but the last ends with “house.”', 'Breaks the pattern', 'One changed word carries the loss.'],
          ['Each line starts with “I remember,” until one starts with “I made up.”', 'Breaks the pattern', 'It makes you doubt all the others.'],
          ['The rhymes come in pairs from beginning to end.', 'Keeps the pattern', 'Nothing interrupts them.']),
      ],
      precheck: ask('Why does a break in a pattern draw attention?',
        ['The reader expects the pattern to go on', 'The surprise puts weight on that spot.'],
        ['Breaks are always mistakes', 'Skilled poets choose where to break a pattern.'],
        ['The poem has run out of rhymes', 'The reason is the effect, not a shortage.'],
        ['Broken lines are always shorter', 'A break can be longer, shorter or the same length.']),
      checkpoints: [
        ask('What does the break in stanza 2 of “London” emphasize?',
          ['That people are held by ideas in their own minds', '“Mind-forged manacles” stands where another “In every” was expected.'],
          ['That the speaker has stopped listening', 'He says “I hear.”'],
          ['That real chains are common in London', 'These chains are “mind-forged.”'],
          ['That babies cry more than adults', 'Both cries are part of the pattern.']),
        ask('Which sentence analyzes a pattern and its break most fully?',
          ['The steady “In every” makes suffering sound universal, and the line that drops it names the cause.', 'It gives the pattern, the break and the meaning.'],
          ['Blake repeats the words “In every” many times.', 'It stops at the pattern.'],
          ['The fourth line is different from the others.', 'It notices the break but not its meaning.'],
          ['The poem has four stanzas with four lines each.', 'It describes the form only.']),
      ],
      revisit:
        'Pattern, break, meaning. Say what the poem repeats, where it stops repeating, and what idea receives the emphasis at that point.',
    },
    {
      id: 'STR-1.AF',
      ced: 'STR-1.AF (skill 3.D)',
      title: 'Juxtaposition and Antithesis',
      minutes: 6,
      summary:
        'Juxtaposition puts two things side by side. When the two are true opposites, the result can be an antithesis, which sharpens the conflict between ideas.',
      body: String.raw`### Side by side, then face to face
You met **juxtaposition** in Unit 2: two things placed next to each other so that you compare them. When the pair is made of **direct opposites**, often in matching grammar, you have an **antithesis**.

| | Example | Why |
|---|---|---|
| **Juxtaposition** | A child's shoe beside a soldier's boot | Different things, placed together |
| **Antithesis** | "Much madness is divinest sense" | Madness against sense, balanced in one line |

Every antithesis uses juxtaposition. Not every juxtaposition is an antithesis.

### London's pairs
Look back at the third stanza of "London." Blake keeps putting the weak beside the powerful:

- a **chimney-sweeper**, usually a poor child, beside the **church**
- a dying **soldier** beside the **palace** he fought for

The church and the palace never answer. The contrast accuses them.

The poem ends with two words forced together: **"marriage hearse."** A wedding carriage and a funeral carriage become one vehicle. A beginning and an ending share a single phrase.

### Dickinson's opposites
Emily Dickinson wrote these lines around 1862. This is the text printed in 1890:

> Much madness is divinest sense  
> To a discerning eye;  
> Much sense the starkest madness.  
> 'T is the majority  
> In this, as all, prevails.  
> Assent, and you are sane;  
> Demur,—you're straightway dangerous,  
> And handled with a chain.

**Vocabulary:** *discerning* = able to judge well; *assent* = agree; *demur* = object.

Three pairs of opposites run through it: madness and sense, assent and demur, sane and dangerous. The antithesis isn't there to decorate. It shows that these labels depend on **who is counting**.

### In an essay
Name both sides. Then say what the poem wants you to see **between** them: an injustice, a hypocrisy, a choice, a surprise.`,
      blocks: [
        sort('Antithesis, or juxtaposition only?', ['Antithesis', 'Juxtaposition only'],
          ['“To err is human, to forgive, divine.” (Pope)', 'Antithesis', 'Two opposed ideas in balanced grammar.'],
          ['A birthday cake sits next to a stack of unpaid bills.', 'Juxtaposition only', 'The contrast is strong, but these aren’t direct opposites.'],
          ['“Assent, and you are sane; / Demur,—you’re straightway dangerous”', 'Antithesis', 'Agreeing and objecting lead to opposite results.'],
          ['A lullaby plays while the city burns.', 'Juxtaposition only', 'Two scenes are put together, with no matching opposite terms.'],
          ['He spoke of peace, and he prepared for war.', 'Antithesis', 'Peace and war are set against each other in matching parts.']),
      ],
      precheck: ask('What does antithesis add to juxtaposition?',
        ['The two things are direct opposites', 'The ideas pull against each other.'],
        ['The two things are the same', 'Repetition isn’t opposition.'],
        ['A comparison that uses “like”', 'That is a simile.'],
        ['A story from the Bible', 'That could be an allusion.']),
      checkpoints: [
        ask('What is the effect of putting the soldier’s sigh and the palace walls together in “London”?',
          ['It suggests that those in power are stained by the suffering they cause', 'The sigh “runs in blood” down their walls.'],
          ['It shows that the soldier lives in a palace', 'The two are far apart in power.'],
          ['It praises the palace for its strength', 'The image is an accusation.'],
          ['It gives a realistic picture of a battle', 'The blood on the walls is figurative.']),
        ask('In Dickinson’s poem, what does the antithesis of “sane” and “dangerous” reveal?',
          ['The majority decides which label a person gets', 'Agreeing makes you “sane,” and objecting makes you “dangerous.”'],
          ['Everyone who disagrees is dangerous', 'The poem questions that judgment.'],
          ['Doctors can’t recognize madness', 'No doctors appear in the poem.'],
          ['The speaker wants to join the majority', 'She sees through it with “a discerning eye.”']),
      ],
      revisit:
        'Juxtaposition sets things side by side. Antithesis sets opposites against each other, often in matching grammar. Name both sides, then say what the clash reveals.',
    },
    {
      id: 'STR-1.AG',
      ced: 'STR-1.AG (skill 3.D)',
      title: 'Irony',
      minutes: 7,
      summary:
        'Irony is a gap between what is expected and what is said or happens. The expectation can come from you or from the poem itself.',
      body: String.raw`### Two kinds in this unit
| Kind | The gap |
|---|---|
| **Situational irony** | What **happens** doesn't match what was expected |
| **Verbal irony** | What is **said** doesn't match what is meant |

In both, find the **expectation** first. Without it there is no irony, only a surprise.

### The king's words
On the pedestal, Ozymandias says:

> Look on my works, ye Mighty, and despair!

- **What he expected:** rivals will see his city and lose hope, because they can never equal it.
- **What happened:** the city is gone. There are no works to look on.

Now read the line again. It is still true! The mighty *should* despair, because this is what will become of them as well. The words haven't changed. **Time** has turned them around.

That is **situational irony**. The king meant every word.

### Saying one thing and meaning another
Dickinson writes, "Assent, and you are sane." She doesn't believe that agreeing makes a person sane. She is using the majority's word in order to expose it. That is **verbal irony**.

Verbal irony isn't always funny, and it isn't always sarcasm. Sarcasm is one sharp kind, aimed at a person.

### Irony or bad luck?
Rain on your picnic is bad luck. Rain on a festival held to pray for rain, just as the crowd gives up and goes home, is ironic. The second has an **expectation** built in.

### Connect it with the rest of the poem
Students often spot irony and stop. Ask what **else** changes because of it. In "Ozymandias," the irony changes:
- the **sculptor**, whose work has lasted longer than the king's;
- the **desert**, which was empty scenery and is now the winner;
- **you**, because you are one more person looking on his works.`,
      blocks: [
        sort('What kind of irony is it, if any?', ['Situational irony', 'Verbal irony', 'Not irony'],
          ['A fire station burns down.', 'Situational irony', 'You expect it to be the safest building in town.'],
          ['After a disaster, he says, “Well, that went beautifully.”', 'Verbal irony', 'He means the opposite.'],
          ['It rains on a wedding.', 'Not irony', 'It is unlucky, but no special expectation is overturned.'],
          ['A poem calls a tyrant “that gentle soul” while listing his crimes.', 'Verbal irony', 'The words and the meaning are far apart.'],
          ['A man moves away to avoid a prophecy, and the move makes it come true.', 'Situational irony', 'His action brings about what he feared.'],
          ['A sad poem has a sad ending.', 'Not irony', 'The ending matches the expectation.']),
      ],
      precheck: ask('What do you have to identify before you can explain irony?',
        ['The expectation that is being overturned', 'Irony is a gap, so you need both sides of it.'],
        ['The poet’s birthday', 'Biography isn’t the source of the gap.'],
        ['The rhyme scheme', 'Rhyme may matter, but irony concerns expectation.'],
        ['A joke', 'Irony can be entirely serious.']),
      checkpoints: [
        ask('Why is the inscription in “Ozymandias” ironic?',
          ['It was meant to show lasting power, and it now stands over ruins', 'The result is the opposite of what the king expected.'],
          ['The king was joking when he wrote it', 'He meant it, so the irony is situational.'],
          ['The traveler invents the words', 'He reports what is on the pedestal.'],
          ['The statue was never finished', 'It was finished and then ruined.']),
        ask('Which sentence connects the irony of “Ozymandias” with the poem as a whole?',
          ['Because the boast survives without the empire, the poem gives the last word to art and to the sand.', 'It explains how the irony changes the way we see other parts.'],
          ['The poem contains situational irony in lines 10 and 11.', 'It finds the irony and stops.'],
          ['It is ironic that the statue is in a desert.', 'The place alone overturns nothing.'],
          ['The king is proud, and pride is bad.', 'It gives a moral and leaves out the irony.']),
      ],
      revisit:
        'Irony is a gap. Name the expectation, name what is said or happens, and explain what the gap changes in the rest of the poem. Situational irony is about events. Verbal irony is about words.',
    },
    {
      id: 'STR-1.AH',
      ced: 'STR-1.AH (skill 3.D)',
      title: 'Paradox',
      minutes: 7,
      summary:
        'A paradox puts together things that seem to contradict each other, and the contradiction reveals something hidden. It may be resolved, or it may stay open.',
      body: String.raw`### The poem
John Donne wrote this sonnet in the early 1600s. It was printed in 1633, after he died. The spelling here is modern.

> Death, be not proud, though some have callèd thee  
> Mighty and dreadful, for thou art not so;  
> For those whom thou think'st thou dost overthrow  
> Die not, poor Death, nor yet canst thou kill me.  
> From rest and sleep, which but thy pictures be,  
> Much pleasure; then from thee much more must flow,  
> And soonest our best men with thee do go,  
> Rest of their bones, and soul's delivery.  
> Thou art slave to fate, chance, kings, and desperate men,  
> And dost with poison, war, and sickness dwell,  
> And poppy or charms can make us sleep as well  
> And better than thy stroke; why swell'st thou then?  
> One short sleep past, we wake eternally,  
> And death shall be no more, death, thou shalt die.

**Vocabulary:** *poppy* = opium, a drug that causes sleep; *swell'st* = swell with pride.

### "Death, thou shalt die"
How can death die? The words contradict each other. But for a speaker who believes in eternal life, they make sense: once everyone has woken, there is no more dying. So death itself has ended.

${steps({
  title: 'How to work through “Death, thou shalt die”',
  steps: [
    { title: 'State the contradiction', body: 'Death is what makes things die. It can’t die too.' },
    { title: 'Look for a second meaning', body: 'Here “die” can mean “come to an end.”' },
    { title: 'Find the belief behind it', body: 'The speaker expects to “wake eternally.” After that, death has nothing left to do.' },
    { title: 'Say what it reveals', body: 'Death only seems final. For this speaker it is the thing that is temporary.' },
  ],
  answer: 'By sentencing Death to die, the speaker turns its only weapon against it and makes the thing we fear look weak.',
})}

### Paradox isn't irony
| | Where is the tension? |
|---|---|
| **Paradox** | Inside the statement itself: *death will die* |
| **Irony** | Between the statement and what we expect or see |

A very short paradox made of two words, such as "deafening silence," is called an **oxymoron**. You won't need that label on the exam.

### Can it be resolved?
Donne's paradox can be explained. Some can't. In "Yet Do I Marvel," which you'll read later in this unit, a poet is told to sing by the same world that refuses to listen. The poem leaves that contradiction open, and the openness is the point.

### Look for the doubt
Is the speaker as sure as he sounds? He insults Death, calls it "poor," and gives five or six different arguments in fourteen lines. Someone who feels no fear might need only one. That tension makes a stronger essay than "the speaker is brave."`,
      blocks: [
        sort('Paradox or simple contradiction?', ['Paradox: it reveals something', 'Only a contradiction'],
          ['“I must be cruel only to be kind.” (Hamlet)', 'Paradox: it reveals something', 'Harshness can sometimes help a person.'],
          ['The door was open, and it was shut.', 'Only a contradiction', 'No second meaning is suggested.'],
          ['The more she owned, the poorer she felt.', 'Paradox: it reveals something', 'Wealth and satisfaction turn out to be different things.'],
          ['He was born in 1901, and he was born in 1910.', 'Only a contradiction', 'One of the two is a mistake.'],
          ['“Much madness is divinest sense.”', 'Paradox: it reveals something', 'The so-called mad may see more clearly.']),
      ],
      precheck: ask('What makes a statement a paradox?',
        ['It seems to contradict itself but points to a truth', 'The contradiction is worth thinking about.'],
        ['It is false', 'A paradox often holds a truth.'],
        ['It compares two things with “as”', 'That is a simile.'],
        ['It is repeated at the end of each stanza', 'That is a refrain.']),
      checkpoints: [
        ask('How does the paradox “death, thou shalt die” support the speaker’s argument?',
          ['It takes away Death’s power by making Death subject to its own force', 'The speaker turns the weapon around.'],
          ['It shows that the speaker is confused about death', 'He has prepared this ending for thirteen lines.'],
          ['It proves that no one will ever die', 'He says that people sleep and then wake.'],
          ['It shows that Death is the speaker’s friend', 'He mocks Death throughout.']),
        ask('The speaker gives many different arguments against Death. Which reading makes the best use of this fact?',
          ['The number of arguments may hint that he is also trying to convince himself', 'It adds a complexity that the text supports.'],
          ['He has too much space to fill in a sonnet', 'This isn’t about meaning.'],
          ['It proves that he isn’t religious', '“We wake eternally” is a religious belief.'],
          ['Each argument cancels the one before it', 'They all point the same way.']),
      ],
      revisit:
        'State the contradiction, look for a second meaning, find the belief behind it, and say what it reveals. A paradox may be resolved or left open. Its tension is inside the statement.',
    },
    {
      id: 'FIG-1.AG',
      ced: 'FIG-1.AG (skill 5.B)',
      title: 'Ambiguity',
      minutes: 8,
      summary:
        'Ambiguous language allows more than one reading. You don’t have to pick the only right one. Explain what each reading depends on and what the uncertainty does.',
      body: String.raw`### The poem
Robert Frost's "The Road Not Taken" was collected in 1916. It is often quoted, and often misread.

> Two roads diverged in a yellow wood,  
> And sorry I could not travel both  
> And be one traveler, long I stood  
> And looked down one as far as I could  
> To where it bent in the undergrowth;
>
> Then took the other, as just as fair,  
> And having perhaps the better claim,  
> Because it was grassy and wanted wear;  
> Though as for that the passing there  
> Had worn them really about the same,
>
> And both that morning equally lay  
> In leaves no step had trodden black.  
> Oh, I kept the first for another day!  
> Yet knowing how way leads on to way,  
> I doubted if I should ever come back.
>
> I shall be telling this with a sigh  
> Somewhere ages and ages hence:  
> Two roads diverged in a wood, and I—  
> I took the one less traveled by,  
> And that has made all the difference.

### The popular reading
*Be different. Take the hard road, and your life will be better.*

### What the words allow
| Words | Reading A | Reading B |
|---|---|---|
| **"a sigh"** | Contentment | Regret |
| **"all the difference"** | A better life | Only a different one. He never says which. |
| **"I shall be telling this"** | He'll remember it proudly | He already knows that he'll improve the story |

And there is one stubborn detail. The two roads were worn "**really about the same**," and "both that morning **equally** lay." So was either road "less traveled"?

### Is it ambiguous or just vague?
**Vague** language doesn't give you enough to go on. **Ambiguous** language gives you **two or more definite meanings**, and the text supports each one. Show the evidence for both.

A single word can do it. In "Ozymandias," the sculptor's hand "mocked" the king's passions. In Shelley's time *mocked* meant "copied" **and** "made fun of." If both are true, the statue was a joke at the king's expense from the start.

### Don't say "it could mean anything"
Ambiguity widens the possible readings. It doesn't remove the limits. No reading of Frost's poem can make the roads clearly different on the day he chose.

### Turn it into a claim
*Frost's speaker plans to describe a choice between similar roads as the choice that shaped him, so the poem is less about courage than about the stories we tell afterward.*`,
      blocks: [
        sort('Which reading of Frost’s poem does each detail support better?', ['He chose the unusual road', 'The roads were much the same'],
          ['“Because it was grassy and wanted wear”', 'He chose the unusual road', 'Grass suggests that fewer people had walked there.'],
          ['“Had worn them really about the same”', 'The roads were much the same', 'He corrects himself.'],
          ['“And both that morning equally lay”', 'The roads were much the same', '“Equally” is hard to argue with.'],
          ['“I took the one less traveled by”', 'He chose the unusual road', 'This is what he plans to say, ages later.'],
          ['“Then took the other, as just as fair”', 'The roads were much the same', 'Neither road was more beautiful.']),
      ],
      precheck: ask('What should you do with a line that has two reasonable meanings?',
        ['Explain both, and say what having both adds to the poem', 'Ambiguity is evidence, not a problem to hide.'],
        ['Choose one and don’t mention the other', 'You would lose the complexity.'],
        ['Skip the line', 'It may be the most useful line in the poem.'],
        ['Say that it can mean anything', 'The text still limits the readings.']),
      checkpoints: [
        ask('Which detail most seriously challenges the popular reading of “The Road Not Taken”?',
          ['The passing there “Had worn them really about the same”', 'If the roads were alike, neither was “less traveled.”'],
          ['The wood is yellow', 'The season doesn’t settle which road was unusual.'],
          ['The speaker stands there for a long time', 'This fits either reading.'],
          ['The road bends in the undergrowth', 'It shows that he can’t see far, and that is true of both readings.']),
        ask('Which statement about ambiguity is right?',
          ['Different readers can reach different readings, but each one needs evidence from the text', 'The text opens possibilities and also limits them.'],
          ['An ambiguous poem has no meaning', 'It has more than one.'],
          ['The poet’s opinion decides the answer', 'Your evidence is the text.'],
          ['A good essay removes all ambiguity', 'A good essay explains what it does.']),
      ],
      revisit:
        'Ambiguity means two or more definite meanings, each with evidence. Lay them side by side, notice the detail that resists the easy reading, and claim something about the uncertainty itself.',
    },
    {
      id: 'FIG-1.AH',
      ced: 'FIG-1.AH (skill 5.C)',
      title: 'What a Symbol Says about the Speaker',
      minutes: 6,
      summary:
        'The way a speaker presents a symbol shows an attitude. Two people can look at the same symbol and mean opposite things by it.',
      body: String.raw`### Beyond "X symbolizes Y"
You already know that a symbol is a concrete thing that stands for something abstract. Now ask one more question: **what does the way it's used tell you about the person using it?**

### One statue, three attitudes
| Who | What the statue means | How you know |
|---|---|---|
| **The king** | Power that will last forever | "Look on my works" |
| **The sculptor** | Cruelty, clearly seen | "sneer of cold command" |
| **The traveler** | Something broken | "shattered," "lifeless," "wreck" |

The object is the same. The **verbs and adjectives** around it change what it says.

### Church and palace in "London"
A church often stands for comfort, and a palace for glory. Blake's speaker won't allow either:

- The church is **"blackening."** Soot from the chimneys that children clean covers its walls, and its good name is getting darker too.
- The palace has **blood** running down its walls.

He never says, "I am angry at the church and the king." You can tell from what he does to their buildings.

Even the river is part of this. "Chartered" means owned by legal papers. A river ought to be free. His word for it shows a speaker who sees ownership everywhere.

### A test you can use
1. What does this symbol **usually** suggest?
2. Which words does the speaker attach to it?
3. Is the speaker **agreeing** with the usual meaning, or **fighting** it?

### In a sentence
*By staining the church and the palace, Blake's speaker takes two symbols of authority and presents them as guilty, which shows how completely he has lost faith in both.*`,
      blocks: [
        sort('Does the speaker accept the usual meaning, or resist it?', ['Accepts it', 'Resists it'],
          ['“The flag hung like a tired rag over the square.”', 'Resists it', 'A symbol of pride becomes a worn-out cloth.'],
          ['“The first rose, and we knew that winter had forgiven us.”', 'Accepts it', 'The rose means hope and new life, as it often does.'],
          ['“Her ring was a small, bright lock.”', 'Resists it', 'A sign of love becomes a prison.'],
          ['“He laid down his crown and wept like a man.”', 'Accepts it', 'The crown still stands for kingship.'],
          ['“The white dove picked at the garbage.”', 'Resists it', 'The bird of peace looks hungry and ordinary.']),
      ],
      precheck: ask('A speaker describes a wedding ring as “a small, bright lock.” What does this suggest?',
        ['The speaker feels that marriage is a kind of prison', 'The comparison shows an attitude toward the symbol.'],
        ['The speaker sells locks', 'The lock is figurative.'],
        ['The ring is broken', 'Nothing says so.'],
        ['The speaker loves the ring', '“Lock” suggests being held.']),
      checkpoints: [
        ask('What does the “blackening church” suggest about the attitude of Blake’s speaker?',
          ['He blames the church for ignoring the suffering around it', 'The stain is on its walls and on its reputation.'],
          ['He admires its old walls', '“Blackening” isn’t praise.'],
          ['He is afraid of the dark', 'The word describes soot and guilt.'],
          ['He wants to become a priest', 'Nothing in the poem supports this.']),
        ask('How do we know that the traveler doesn’t see the statue as the king did?',
          ['He describes it with words such as “shattered” and “lifeless”', 'The chosen words show his attitude.'],
          ['He refuses to read the inscription', 'He repeats it.'],
          ['He says that he hates the king', 'He never states this.'],
          ['He praises the king’s works', 'He says that nothing else remains.']),
      ],
      revisit:
        'Ask what the symbol usually suggests, which words the speaker attaches to it, and whether the speaker accepts or resists the usual meaning. The answer is an attitude you can write about.',
    },
    {
      id: 'FIG-1.AI–AK',
      ced: 'FIG-1.AI–AK (skill 6.B)',
      title: 'Conceits and Combined Comparisons',
      minutes: 14,
      summary:
        'A conceit is an extended metaphor that makes a surprising, detailed comparison. Take it apart piece by piece, then ask how the pieces, or several comparisons together, change the whole.',
      body: String.raw`### Love is a compass
John Donne's "A Valediction: Forbidding Mourning" is a farewell. A man who is leaving on a journey asks the woman he loves not to cry. The poem ends with one of the most famous conceits in English. The compass is the kind you draw circles with.

> As virtuous men pass mildly away,  
> And whisper to their souls to go,  
> Whilst some of their sad friends do say,  
> "Now his breath goes," and some say, "No."
>
> So let us melt, and make no noise,  
> No tear-floods, nor sigh-tempests move;  
> 'Twere profanation of our joys  
> To tell the laity our love.
>
> Moving of th' earth brings harms and fears;  
> Men reckon what it did, and meant;  
> But trepidation of the spheres,  
> Though greater far, is innocent.
>
> Dull sublunary lovers' love  
> —Whose soul is sense—cannot admit  
> Of absence, 'cause it doth remove  
> The thing which elemented it.
>
> But we by a love so far refined,  
> That ourselves know not what it is,  
> Inter-assurèd of the mind,  
> Care less eyes, lips and hands to miss.
>
> Our two souls therefore, which are one,  
> Though I must go, endure not yet  
> A breach, but an expansion,  
> Like gold to airy thinness beat.
>
> If they be two, they are two so  
> As stiff twin compasses are two;  
> Thy soul, the fix'd foot, makes no show  
> To move, but doth, if th' other do.
>
> And though it in the centre sit,  
> Yet, when the other far doth roam,  
> It leans, and hearkens after it,  
> And grows erect, as that comes home.
>
> Such wilt thou be to me, who must,  
> Like th' other foot, obliquely run;  
> Thy firmness makes my circle just,  
> And makes me end where I begun.

**Vocabulary:** *laity* = ordinary people, outside the priesthood; *trepidation of the spheres* = a slow trembling of the heavens, as old astronomy imagined it; *sublunary* = earthly, below the moon; *elemented* = made up; *hearkens* = listens; *obliquely* = at a slant; *just* = exact, perfect.

### Follow the argument
| Lines | What he says |
|---|---|
| 1–8 | Good men die quietly, so let us part quietly |
| 9–12 | Earthquakes scare people, but greater movements in the sky harm no one |
| 13–20 | Ordinary lovers need bodies. We are joined in mind |
| 21–24 | Our one soul stretches like beaten gold |
| 25–36 | Or, if we are two, we are two like a compass |

### Take it apart
A **conceit** is an extended metaphor that goes further than you expect. Donne compares love with a **mathematical tool**, which seems cold and strange. Then he makes every part fit, for twelve lines.

| Compass | Lovers |
|---|---|
| Two feet, joined at the top | Two people, one bond |
| The fixed foot | The one who stays |
| The traveling foot | The one who leaves |
| The fixed foot leans | She longs for him |
| The circle closes | He comes home |

### Try it
Use the compass below. Spread the feet, send him around, and then let the fixed foot slip. See which word in the poem saves the circle.

### When comparisons work together
A poem may use several comparisons that change one another. In **Sonnet 73**, Shakespeare's speaker compares his age with three things in nature:

> That time of year thou mayst in me behold  
> When yellow leaves, or none, or few, do hang  
> Upon those boughs which shake against the cold,  
> Bare ruin'd choirs, where late the sweet birds sang.  
> In me thou see'st the twilight of such day  
> As after sunset fadeth in the west;  
> Which by and by black night doth take away,  
> Death's second self, that seals up all in rest.  
> In me thou see'st the glowing of such fire,  
> That on the ashes of his youth doth lie,  
> As the death-bed, whereon it must expire,  
> Consum'd with that which it was nourish'd by.  
> This thou perceiv'st, which makes thy love more strong,  
> To love that well, which thou must leave ere long.

| Image | How long is left? | Does it return? |
|---|---|---|
| Late autumn | Weeks | Yes, spring comes |
| Twilight | Minutes or hours | Yes, morning comes |
| A dying fire | Moments | **No** |

Each image is beautiful alone. In **this order**, time gets shorter and hope gets smaller. That is what "combine" means: the third image changes how you read the first two.

Comparing a person with the natural world, as this sonnet does, is a common use of a conceit.

### Say what the strangeness does
- **Weak:** "Donne compares lovers with a compass."
- **Better:** "By choosing an instrument of measurement, Donne claims that this love is exact and dependable, not a storm of feeling. The tears he forbids would belong to a lesser kind."`,
      blocks: [
        { type: 'sim', sim: 'conceit-lab', props: {} },
        order('Sonnet 73: how the time runs out', 'put the parts of the sonnet in order',
          'Late autumn, with few leaves on the branches',
          'Twilight, after the sun has set',
          'A fire that glows on its own ashes',
          'A listener who loves more because time is short'),
        sort('Is the comparison an ordinary metaphor or a conceit?', ['Ordinary metaphor', 'Conceit'],
          ['“You are my sunshine.”', 'Ordinary metaphor', 'It is familiar and isn’t developed.'],
          ['A poem spends five stanzas comparing a marriage with the repair of a clock, gear by gear.', 'Conceit', 'It is surprising and worked out in detail.'],
          ['“Time is money.”', 'Ordinary metaphor', 'It is short and common.'],
          ['A sonnet compares a broken heart with a town under siege: walls, gate, starving citizens, surrender.', 'Conceit', 'Each part of the town matches a part of the feeling.']),
      ],
      precheck: ask('What sets a conceit apart from most metaphors?',
        ['It is surprising, and it is developed in detail', 'The pieces keep matching in unexpected ways.'],
        ['It uses the word “like”', 'That marks a simile, although a conceit may include one.'],
        ['It is about a proud person', 'That is another meaning of “conceited.”'],
        ['It is always about love', 'Many conceits are about God, death or politics.']),
      checkpoints: [
        ask('“Thy firmness makes my circle just.” What does this claim about the woman who stays?',
          ['Her constancy is what allows him to complete his journey and return', 'If the fixed foot slipped, the circle wouldn’t close.'],
          ['She prevents him from leaving', 'He goes. Her firmness shapes the path.'],
          ['She doesn’t care that he is gone', 'The fixed foot “leans, and hearkens after” the other.'],
          ['She travels with him', 'She is the foot that sits in the center.']),
        ask('How do the three comparisons in Sonnet 73 affect one another?',
          ['Each covers a shorter time, and the fire can’t come back, so the sense of ending grows', 'The order builds an idea that no single image holds.'],
          ['They repeat the same idea with no change', 'The time left shrinks from weeks to moments.'],
          ['They cancel one another out', 'They build in one direction.'],
          ['They show that the speaker is getting younger', 'Each image is nearer to an end.']),
      ],
      revisit:
        'For a conceit, list the matching parts, find the most surprising one, and say what the odd choice claims. When comparisons come in a series, ask how their order changes their meaning.',
    },
    {
      id: 'FIG-1.AL',
      ced: 'FIG-1.AL (skill 6.D)',
      title: 'Allusion and Shared Knowledge',
      minutes: 7,
      summary:
        'An allusion depends on knowledge that the writer and reader share. The known story brings feelings and ideas with it, and the poem can use, change or question them.',
      body: String.raw`### The poem
Countee Cullen was a leading poet of the Harlem Renaissance, the flowering of Black art and writing centered in 1920s New York. "Yet Do I Marvel" appeared in his first book, in 1925.

> I doubt not God is good, well-meaning, kind,  
> And did He stoop to quibble could tell why  
> The little buried mole continues blind,  
> Why flesh that mirrors Him must some day die,  
> Make plain the reason tortured Tantalus  
> Is baited by the fickle fruit, declare  
> If merely brute caprice dooms Sisyphus  
> To struggle up a never-ending stair.  
> Inscrutable His ways are, and immune  
> To catechism by a mind too strewn  
> With petty cares to slightly understand  
> What awful brain compels His awful hand.  
> Yet do I marvel at this curious thing:  
> To make a poet black, and bid him sing!

**Vocabulary:** *quibble* = argue over small points; *caprice* = a sudden whim; *inscrutable* = impossible to understand; *catechism* = questioning about faith; *awful* = causing awe, and also terrible.

### Two Greek myths
| Allusion | The story | What it brings |
|---|---|---|
| **Tantalus** | He stands under fruit that pulls away whenever he reaches for it | Being shown what you can never have |
| **Sisyphus** | He pushes a boulder uphill forever, and it always rolls back | Effort with no reward |

Cullen could have written "life is unfair." The myths do more. They bring **feeling** (frustration, exhaustion) and an **idea**: these men are being **punished**. So when the last line turns to a Black poet in a racist society, you already know what kind of situation it is. He's told to sing, and kept from being heard.

### Changed on purpose
In the myth, Sisyphus climbs a **hill**. Cullen gives him "a never-ending **stair**." When a poet changes a story you both know, the change is worth a sentence. A stair is something that people build.

### Faith, or a question?
The speaker says that he doesn't doubt God. But then the list of cruelties grows, and "awful" has two meanings. The final couplet calls his own life "this curious thing," more puzzling than any myth. Is "marvel" wonder, protest or both? The poem keeps both.

### If you don't know the reference
Use the words around it. "Tortured," "baited" and "dooms" tell you what Tantalus and Sisyphus have in common, even if you have never heard of them.`,
      blocks: [
        sort('What does the allusion mainly bring to the line?', ['Hopeless effort', 'Lost innocence', 'Pride before a fall'],
          ['“My inbox is a boulder, and by morning it is back.”', 'Hopeless effort', 'This is Sisyphus without his name.'],
          ['“We bit the apple, and the garden locked its gate.”', 'Lost innocence', 'It points to Eden.'],
          ['“He flew too near the sun on borrowed wax.”', 'Pride before a fall', 'It points to Icarus.'],
          ['“She poured all night into the leaking jar.”', 'Hopeless effort', 'In a Greek myth, the daughters of Danaus must do this forever.'],
          ['“They built their tower until they lost their words.”', 'Pride before a fall', 'It points to the Tower of Babel.']),
      ],
      precheck: ask('Why does an allusion work better for a reader who knows the reference?',
        ['The known story brings its own feelings and ideas with it', 'Shared knowledge does the work.'],
        ['The reader can skip the rest of the poem', 'The rest of the poem gives the allusion its purpose.'],
        ['It proves that the poet is educated', 'Showing off isn’t the function.'],
        ['It makes the poem shorter', 'Length isn’t the point.']),
      checkpoints: [
        ask('What do Tantalus and Sisyphus prepare the reader to understand about the Black poet in the last line?',
          ['He has been given a gift and a world that keeps him from its reward', 'The myths bring in endless, unfair frustration.'],
          ['He is a character in a Greek myth', 'He is real, and the myths are compared with his position.'],
          ['He has done something wrong and deserves it', 'The poem asks why such things happen and offers no crime.'],
          ['He doesn’t want to write poetry', 'He is asked to sing, and the poem itself is his song.']),
        ask('Cullen writes that Sisyphus climbs “a never-ending stair,” not a hill. Why does this matter?',
          ['A change to a familiar story draws attention, and a stair suggests something made by people', 'The change adds an idea that the myth didn’t have.'],
          ['It proves that Cullen didn’t know the myth', 'A deliberate change is far more likely, and more useful to discuss.'],
          ['It shows that the poem is set in a house', 'The stair is figurative.'],
          ['It makes the punishment easier', 'It is still “never-ending.”']),
      ],
      revisit:
        'Name the shared story, the feelings and ideas it brings, and what the poem does with them. Notice changes to the original. If the reference is new to you, use the words around it.',
    },
    {
      id: 'LAN-1.D–K, U, W',
      ced: 'LAN-1.D–K, LAN-1.U, LAN-1.W (skills 7.B–7.E)',
      title: 'From Parts to a Whole: Question 1',
      minutes: 9,
      summary:
        'The best essays explain how one element affects the others and what they mean together. When evidence is ambiguous, let it change your reasoning. Always make clear whose words you are using.',
      body: String.raw`### Don't stop at the device
Many students can spot a conceit or an irony. Fewer explain how it **affects the rest of the poem**. That is the step that Unit 8 is about.

| Level | Sentence about Donne's "Valediction" |
|---|---|
| **Spots it** | Donne uses a conceit about a compass. |
| **Explains it** | The compass shows that the lovers stay connected. |
| **Relates it to other parts** | The compass answers the fear in the opening, where a parting is compared with a death: here the parting is only half of a circle. |

### Plan an essay on a metaphysical poem
**Metaphysical** poets, such as Donne and George Herbert, wrote in the 1600s. They are known for surprising conceits, paradox and close argument. When you meet one on the exam, follow the **argument** first.

${steps({
  title: 'Plan: how does Donne convey a complex attitude toward parting?',
  steps: [
    { title: 'Paraphrase the argument', body: 'Let’s part quietly. Our love isn’t only physical, so distance can’t break it. We’re like a compass.' },
    { title: 'Mark what is strange', body: 'He begins with men **dying**. He calls the parting “not yet / A breach, but an expansion.” He ends with a tool for geometry.' },
    { title: 'Find the complexity', body: 'He forbids tears, but he admits that she will lean and listen for him. He is calm, and he knows that it hurts.' },
    { title: 'Write a thesis', body: 'Donne turns a painful parting into proof of love, but his careful reasoning also shows how much reassurance the lovers need.' },
    { title: 'Order the claims', body: 'Quiet dying, then gold beaten thin, then the compass. Each comparison lets the lovers move farther apart and stay joined.' },
  ],
  answer: 'The line of reasoning follows the poem: from an ending, to a stretching, to a return.',
})}

### Let ambiguous evidence change your mind
Suppose your thesis says that the speaker is completely calm. Then you notice that he needs four different comparisons to say so. You have two choices:

- **Mention it and move on:** "Some might say that he is worried."
- **Revise:** "His calm is something he is building as he speaks."

The second makes a better essay.

### Give credit
Whenever you use someone else's **words, ideas or images**, show whose they are.

- Put the poem's exact words in **quotation marks**.
- Name the source in the sentence: *Donne writes that..., as the speaker insists...*
- If you mention a critic, a teacher or another text, name that too.

On the timed exam you don't need a formal citation style such as MLA. In a paper for class, use the one your teacher asks for.`,
      blocks: [
        sort('How far does the sentence go?', ['Spots a device', 'Explains one part', 'Relates parts to the whole'],
          ['Shelley uses situational irony.', 'Spots a device', 'It gives a name and stops.'],
          ['The irony shows that the king’s power didn’t last.', 'Explains one part', 'It gives a meaning for one element.'],
          ['The irony of the boast makes the sculptor’s “sneer” look like a judgment that time has confirmed.', 'Relates parts to the whole', 'The irony changes how we read an earlier image.'],
          ['Blake repeats the words “In every.”', 'Spots a device', 'It notices a pattern only.'],
          ['The repetition prepares for “mind-forged manacles,” so the blame that later falls on church and palace is shared by the people themselves.', 'Relates parts to the whole', 'It joins a pattern, an image and a later stanza.']),
        sort('Does this need credit?', ['Yes, credit it', 'No, it’s yours or common knowledge'],
          ['An exact phrase from the poem', 'Yes, credit it', 'Use quotation marks, and name the poet or speaker.'],
          ['Your own interpretation of the last line', 'No, it’s yours or common knowledge', 'It is your idea.'],
          ['A critic’s idea, put into your own words', 'Yes, credit it', 'Ideas belong to people even when the wording changes.'],
          ['The fact that a sonnet has fourteen lines', 'No, it’s yours or common knowledge', 'This is general knowledge.']),
      ],
      precheck: ask('What do the best poetry essays do after they identify a device?',
        ['Explain how it affects other parts and the poem as a whole', 'The parts have to add up to an interpretation.'],
        ['Identify as many other devices as possible', 'A list isn’t an argument.'],
        ['Define the device for the reader', 'The reader knows the term.'],
        ['Retell the poem', 'Summary doesn’t explain meaning.']),
      checkpoints: [
        ask('Which thesis best prepares an essay on parts and whole?',
          ['By moving from a deathbed to gold to a compass, Donne makes separation look less and less like loss, though the effort shows how real the fear is.', 'It relates several parts to one complex attitude.'],
          ['Donne uses a simile, a metaphor and a conceit in this poem.', 'It lists devices.'],
          ['Saying goodbye is hard for everyone.', 'It isn’t about the poem.'],
          ['Donne was one of the greatest poets of his time.', 'It praises the poet and claims nothing about the text.']),
        ask('You want to use a point that your teacher made about Blake. What should you do in a timed essay?',
          ['Use it if it helps, and say where it comes from', 'Attribution is needed. A formal style such as MLA is not.'],
          ['Present it as your own, because there is no time', 'Ideas need credit in a timed essay too.'],
          ['Include a full MLA works-cited page', 'The timed exam doesn’t expect this.'],
          ['Leave out all quotations to be safe', 'You need the poem’s words as evidence.']),
      ],
      revisit:
        'Spot, explain, relate: say how one element changes the others. Let ambiguous evidence revise your thesis. Use quotation marks and name your sources. No formal citation style is needed on the exam.',
    },
  ],
};

export default pack;
