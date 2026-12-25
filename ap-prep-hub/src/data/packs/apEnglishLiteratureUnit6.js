/**
 * AP English Literature and Composition Unit 6: Longer Fiction or Drama II —
 * study pack.
 *
 * Written against the AP English Literature and Composition CED (Unit 6). The
 * CED doesn't number topics, so sections follow the unit's essential knowledge
 * codes: plot order (STR-1.X–Y), perspectives and foils (CHR-1.T–U),
 * inconsistent characters (CHR-1.V–W), contrasts (STR-1.Z), tone and syntax
 * (NAR-1.P–Q), bias and reliability (NAR-1.R–V), symbols (FIG-1.X–AA) and
 * literary argument (LAN-1.D–K, R–T; Question 3 scoring guidelines, printed
 * pp. 160–163). The exam doesn't ask students to label archetypes, and the
 * pack says so.
 *
 * The CED requires no particular novel. Two public-domain novels carry the
 * unit: Mary Shelley's Frankenstein (Project Gutenberg #84; chapter numbers
 * follow that text) and F. Scott Fitzgerald's The Great Gatsby (1925, #64317).
 * American spelling is used in the quotations.
 *
 * One new simulation, plot-order-lab, written for this unit. Nothing was
 * adapted from the textbooks in the textbook map.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-literature-and-composition/unit-6',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 6: Longer Fiction or Drama II',
  examWeight: '15–18% of the multiple-choice section, together with Units 3 and 9',
  intro:
    'Good novels are full of things that don’t seem to fit: a plot that jumps backward, a character who says one thing and does another, a narrator you can’t quite trust. ' +
    'This unit teaches you to treat those as evidence. The examples come from “Frankenstein” and “The Great Gatsby,” and each section ends with questions for the book your class is reading.',
  sections: [
    {
      id: 'STR-1.X–Y',
      ced: 'STR-1.X–Y (skills 3.A, 3.B)',
      title: 'Plots Told Out of Order',
      minutes: 9,
      summary:
        'Flashback, foreshadowing, in medias res and stream of consciousness all interrupt time order. Ask what the interruption makes the reader feel or wonder: anticipation, suspense or tension.',
      body: String.raw`### Two orders in every story
A story has the order in which events **happen** and the order in which the book **tells** them. When the two differ, the author chose the difference.

| Structure | What it does |
|---|---|
| **In medias res** | Starts in the middle of the action |
| **Flashback** | Jumps back to an earlier event |
| **Foreshadowing** | Hints at a later event |
| **Stream of consciousness** | Follows a mind, which jumps between now and memory |

### Frankenstein: a story inside a story inside a story
1. **Walton**, an explorer, writes letters from the Arctic. He pulls a dying stranger from the ice.
2. The stranger, **Victor Frankenstein**, tells Walton his life story.
3. In the middle of Victor's story, **the creature** tells his own.

Then the book climbs back out: creature, Victor, Walton.

### The Great Gatsby: a summer with holes in it
**Nick** tells the story after it is over. He holds things back and then moves them. After describing Gatsby's boyhood, he admits:

> He told me all this very much later, but I've put it down here with the idea of exploding those first wild rumors...

A narrator is telling you that the order is his decision.

### Explain the effect
Naming the technique earns nothing by itself. Say what the reader **knows**, **doesn't know** and **feels** because of it.

- **Weak:** "Shelley uses in medias res."
- **Better:** "Because we meet Victor half dead on the ice, we read his happy childhood waiting for the disaster. His hopes sound like warnings."

### Try it
Use the slider to move through each book. Then switch to **time order** and watch which questions disappear.

### Ask this about your book
1. Where does the time order break?
2. What do I know at that point that a character doesn't, or the other way around?
3. What would be lost if the events were told in order?`,
      blocks: [
        { type: 'sim', sim: 'plot-order-lab', props: { preset: 'frankenstein' } },
        sort('Which structure is it?', ['Flashback', 'Foreshadowing', 'In medias res'],
          ['A novel opens on a sinking ship and only later explains the voyage', 'In medias res', 'It starts in the middle of the action.'],
          ['The creature says, “I shall be with you on your wedding-night”', 'Foreshadowing', 'It points ahead to something terrible on that night.'],
          ['Jordan tells Nick about “one October day in nineteen-seventeen”', 'Flashback', 'The story leaves 1922 for an earlier year.'],
          ['On page 2 a narrator mentions “the last time I saw my brother alive”', 'Foreshadowing', 'You now know that the brother will die.'],
          ['A smell reminds a soldier of home, and the next chapter takes place there, years before', 'Flashback', 'The plot jumps to the past.']),
      ],
      precheck: ask('What does it mean when a story begins in medias res?',
        ['It begins in the middle of the action', 'Background comes later, often in a flashback.'],
        ['It begins with the main character’s birth', 'That would be the start of time order.'],
        ['It begins with a moral lesson', 'The term is about where the plot starts.'],
        ['It begins with a description of the setting', 'A setting can open any kind of plot.']),
      checkpoints: [
        ask('Why does it matter that readers meet Victor on the ice before they hear about his childhood?',
          ['They read his early hopes expecting disaster.', 'The order creates tension that time order wouldn’t.'],
          ['They learn that Walton is the hero.', 'Walton’s meeting with Victor sets up Victor’s story.'],
          ['They find out exactly who has died.', 'The opening raises questions and doesn’t answer them.'],
          ['They can skip the flashback.', 'The flashback explains how he got there.']),
        ask('Which sentence best explains the function of a flashback in “The Great Gatsby”?',
          ['Jordan’s memory of 1917 turns the green light from a mystery into a sign of how long Gatsby has waited.', 'It says how the earlier event changes the way we read another part.'],
          ['Fitzgerald uses a flashback in chapter 4.', 'It names the technique and stops.'],
          ['The flashback shows that Daisy lived in Louisville.', 'It reports a fact with no effect.'],
          ['Flashbacks make every novel more interesting.', 'It is a general claim, not about this text.']),
      ],
      revisit:
        'Compare the order events happen with the order they are told. In medias res, flashback, foreshadowing and stream of consciousness create suspense, anticipation or tension. Explain what the reader knows, doesn’t know and feels.',
    },
    {
      id: 'CHR-1.T–U',
      ced: 'CHR-1.T–U (skills 1.A, 1.C)',
      title: 'Different Perspectives and Foils',
      minutes: 7,
      summary:
        'Different characters reveal different information about the same thing. A foil is a character whose contrast with another brings out that character’s traits or values.',
      body: String.raw`### One event, two perspectives
Victor describes the night his creature wakes:

> ...the beauty of the dream vanished, and breathless horror and disgust filled my heart.

He runs from the room. Much later, the creature describes the same relationship:

> I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed.

| | Victor | The creature |
|---|---|---|
| **Information** | How it looked | How it felt to be left |
| **Attitude** | Horror | Hurt, then anger |
| **What you conclude** | He made a monster | He abandoned a child |

Neither one gives you the whole truth. Your interpretation comes from holding both.

### Foils
A **foil** lights up another character through contrast. Foils usually have something **in common**, so that the difference stands out.

| Pair | In common | Difference that matters |
|---|---|---|
| **Walton / Victor** | Both chase glory at any cost | Walton agrees to turn back |
| **Clerval / Victor** | Friends with great curiosity | Clerval loves people and languages; Victor hides from people to work |
| **Tom / Gatsby** | Rich men who want Daisy | Tom was born to his place; Gatsby invented his |

A foil isn't the same as an antagonist. Clerval never opposes Victor.

### Finish the thought
Don't stop at "Clerval is a foil for Victor." Finish with **which shows**:

> Clerval studies in order to know people, while Victor studies alone and hides the result, **which shows** that the danger is not curiosity but curiosity cut off from others.

### Ask this about your book
1. Which two characters share a goal, a job or a family?
2. Where do they choose differently?
3. What does that difference make me see about one of them?`,
      blocks: [
        sort('Does it explain what the foil does?', ['Explains a trait or value', 'Only notes a difference'],
          ['Walton listens to his crew and turns back, which makes Victor’s refusal to stop look like a choice and not a fate.', 'Explains a trait or value', 'The contrast teaches you something about Victor.'],
          ['Walton is English, and Victor is from Geneva.', 'Only notes a difference', 'What would it show?'],
          ['Tom has money and never thinks about it; Gatsby shows his off, which reveals that he still feels like a guest.', 'Explains a trait or value', 'It uses the contrast to explain Gatsby.'],
          ['Clerval likes poetry, and Victor likes science.', 'Only notes a difference', 'It could become a claim, but it stops too early.']),
      ],
      precheck: ask('What is a foil?',
        ['A character whose contrast brings out another character’s traits', 'Think of a dark cloth behind a bright stone.'],
        ['A character who tries to defeat the hero', 'That is an antagonist. A foil can be a friend.'],
        ['A character who never changes', 'That is a static character.'],
        ['A character who tells the story', 'That is a narrator.']),
      checkpoints: [
        ask('Why does Walton work well as a foil for Victor?',
          ['They share an ambition, so Walton’s decision to turn back stands out.', 'What they have in common makes the difference meaningful.'],
          ['They have nothing in common.', 'With nothing shared, a contrast shows little.'],
          ['Walton is Victor’s enemy.', 'Walton admires him.'],
          ['Walton builds a creature too.', 'He leads a voyage.']),
        ask('Victor calls the creature a “wretch,” and the creature calls himself a “fallen angel.” What should a reader do with the two descriptions?',
          ['Ask what each speaker knows and wants, and use both', 'Different perspectives reveal different information.'],
          ['Believe Victor, because he speaks first', 'Order doesn’t make a speaker right.'],
          ['Believe the creature, because he suffers more', 'Sympathy isn’t proof.'],
          ['Ignore both, because they disagree', 'The disagreement is the interesting part.']),
      ],
      revisit:
        'Perspectives give different information and attitudes, so hold them together. A foil shares something with another character, and the difference reveals a trait or value. Finish with “which shows.”',
    },
    {
      id: 'CHR-1.V–W',
      ced: 'CHR-1.V–W (skill 1.E)',
      title: 'Characters Who Contradict Themselves',
      minutes: 7,
      summary:
        'What characters think in private may not match what they do. Competing or inconsistent choices make a character complex. Explain the tension; don’t explain it away.',
      body: String.raw`### Private thoughts and public actions
Justine is on trial for killing Victor's little brother. Victor is convinced that his creature did it. He says so to **us**:

> I, not in deed, but in effect, was the true murderer.

He never tells the court about the creature. His reason:

> My tale was not one to announce publicly; its astounding horror would be looked upon as madness by the vulgar.

Justine is hanged.

| | Victor |
|---|---|
| **Private belief** | I am to blame |
| **Professed value** | Love for his family and for justice |
| **Actual behavior** | Silence |
| **Tension** | He fears looking mad more than he says he does |

### One sentence can hold the conflict
Victor's dying speech tells Walton to "avoid ambition, even if it be only the apparently innocent one of distinguishing yourself in science and discoveries." Then:

> Yet why do I say this? I have myself been blasted in these hopes, yet another may succeed.

He gives a warning and takes it back. Has he learned? The text supports *yes* and *no*.

### Three weak moves
1. **Picking one side:** "Victor regrets his ambition." Half the evidence is missing.
2. **Calling it a mistake:** "Shelley forgot what he said earlier."
3. **Just saying "complex":** "Victor is a complex character." Complex *how*?

### A stronger move
Name both sides and say what the conflict **reveals**.`
        + '\n\n' + steps({
          title: 'Turn a contradiction into a claim: Nick says he is “inclined to reserve all judgments.”',
          steps: [
            { title: 'Find what the character professes', body: 'On the first page Nick says that he doesn’t judge people, and calls this tolerance.' },
            { title: 'Find what the character does', body: 'In the same chapter he says Gatsby “represented everything for which I have an unaffected scorn.” Later he calls Tom and Daisy “careless people.”' },
            { title: 'Name the tension', body: 'He wants to be fair, and he judges almost everyone.' },
            { title: 'Say what it reveals', body: 'His fairness is how he likes to see himself, so his verdicts arrive looking like facts.' },
          ],
          answer: 'Nick presents himself as a man who reserves judgment, yet he sorts everyone he meets into the honest and the careless, so readers have to notice his judgments because he doesn’t.',
        }),
      blocks: [
        sort('Do the private and the professed match?', ['They match', 'They conflict'],
          ['A mayor praises honesty in speeches and burns a letter that could embarrass her', 'They conflict', 'Her action hides what her speech praises.'],
          ['Gatsby tells Nick he can repeat the past, and buys a house across the water from Daisy', 'They match', 'He acts on exactly what he says he believes.'],
          ['Victor calls himself the true murderer in private and stays silent in court', 'They conflict', 'His private guilt and public silence pull apart.'],
          ['Nick says he is one of the few honest people he knows, and never tells Tom who drove the car', 'They conflict', 'He keeps back “the one unutterable fact.”']),
      ],
      precheck: ask('A character says family comes first, and then misses her son’s wedding for work. What is the best first step?',
        ['Ask what the gap between her words and her action reveals', 'Inconsistency is evidence of complexity.'],
        ['Decide that the author made an error', 'Look for a purpose first.'],
        ['Ignore what she says', 'You need both sides to see the tension.'],
        ['Call her evil', 'A label ends the analysis too soon.']),
      checkpoints: [
        ask('Which claim handles Victor’s dying speech best?',
          ['Victor warns Walton against ambition and then hopes “another may succeed,” which shows that suffering has taught him the cost of his dream but not freed him from it.', 'It keeps both sides and says what they mean together.'],
          ['Victor learns his lesson and rejects ambition completely.', 'It leaves out the last sentence of the speech.'],
          ['Victor is a very complex and interesting character.', 'It doesn’t say how.'],
          ['Victor’s speech makes no sense because he is dying.', 'It explains the conflict away.']),
        ask('Nick knows that Daisy was driving when Myrtle was killed. He lets Tom go on believing it was Gatsby. What does this do to his claim to be honest?',
          ['It complicates it: he tells the reader the truth and keeps it from Tom.', 'He is open in one place and silent in another.'],
          ['It proves that everything in the book is a lie.', 'One silence doesn’t prove that.'],
          ['It has no effect, because silence isn’t an action.', 'Choosing not to speak is a choice.'],
          ['It shows that Nick doesn’t know what happened.', 'He does know, and says he can’t tell Tom.']),
      ],
      revisit:
        'Compare private thoughts, professed values and behavior. Conflicts between them make a character complex. Name both sides and say what the tension reveals. Avoid “complex” with no explanation.',
    },
    {
      id: 'STR-1.Z',
      ced: 'STR-1.Z (skill 3.D)',
      title: 'Contrasts That Create Ambiguity',
      minutes: 6,
      summary:
        'Contrasts in a text often stand for contradictions. They bring in nuance, ambiguity or contradiction, and that makes a text more complex.',
      body: String.raw`### Three useful words
| Word | Meaning | Example |
|---|---|---|
| **Nuance** | A fine difference | The creature is guilty *and* was wronged |
| **Ambiguity** | More than one reasonable reading | Is Gatsby's dream noble or foolish? |
| **Contradiction** | Two things that can't both fully stand | A warning against ambition that praises it |

### Contrast inside one image
The freezing creature finds a fire. He is delighted, puts his hand in it and burns himself:

> How strange, I thought, that the same cause should produce such opposite effects!

He is talking about fire. A reader can hear more: Victor's **knowledge** also warms and burns. So does the creature's own wish for love.

### Contrast inside one feeling
At a party in New York, Nick looks out of a window and imagines someone in the street looking up:

> I was within and without, simultaneously enchanted and repelled by the inexhaustible variety of life.

**Within / without** and **enchanted / repelled** describe him for the whole book. He goes to the parties, and he disapproves of them.

### From contrast to meaning
1. **Name** the two sides.
2. **Test** whether the text chooses one. Often it doesn't.
3. **Say** what the contrast makes a reader question.

> **Example:** The creature speaks more gently than the people who beat him, so the novel makes us ask what the word "monster" should mean: a face, or an action?

### Uncertain isn't vague
"It could mean many things" is vague. "The ending supports two readings, **A** and **B**, because of this detail" is precise.`,
      blocks: [
        sort('Vague or precise?', ['Vague', 'Precise'],
          ['The ending could mean lots of things to different people.', 'Vague', 'It names no reading and no detail.'],
          ['The fire both warms and burns the creature, so it can stand for knowledge that helps and harms.', 'Precise', 'It names the two sides and the detail behind them.'],
          ['There is a lot of contrast between light and dark in this novel.', 'Vague', 'It doesn’t say what the contrast does.'],
          ['Gatsby’s hope is “extraordinary,” but it depends on erasing five years of Daisy’s life, so it is admirable and selfish at once.', 'Precise', 'Both sides are clear and supported.']),
      ],
      precheck: ask('What does “ambiguity” mean in literary analysis?',
        ['The text supports more than one reasonable interpretation', 'You can point to details for each one.'],
        ['The text is badly written', 'Ambiguity is often deliberate.'],
        ['Any interpretation is correct', 'A reading still needs support.'],
        ['The reader hasn’t finished the book', 'A careful reader can finish and still find two readings.']),
      checkpoints: [
        ask('The creature saves a drowning girl and is shot for it. What does this contrast suggest most directly?',
          ['People judge him by how he looks and not by what he does.', 'A good act is met with violence.'],
          ['He should have let her drown.', 'The scene makes the act look good and the response look unjust.'],
          ['Rivers are dangerous.', 'That isn’t the contrast.'],
          ['He enjoys being hurt.', 'The wound turns him toward revenge.']),
        ask('Which phrase from Nick best supports the claim that he has mixed feelings about wealthy New York?',
          ['“simultaneously enchanted and repelled”', 'It names both feelings and says they happen together.'],
          ['“a single green light, minute and far away”', 'It describes the view across the bay.'],
          ['“One October day in nineteen-seventeen”', 'It begins Jordan’s memory.'],
          ['“I’ve been having lunch with Mr. Gatsby.”', 'It reports a fact.']),
      ],
      revisit:
        'Contrasts can bring nuance, ambiguity or contradiction. Name both sides, check whether the text picks one, and say what the contrast makes you question. Be uncertain with precision.',
    },
    {
      id: 'NAR-1.P–Q',
      ced: 'NAR-1.P–Q (skill 4.C)',
      title: 'Tone and the Shape of a Sentence',
      minutes: 7,
      summary:
        'A narrator’s tone toward people and events guides how you read them. The order of phrases and clauses in a sentence can stress an idea and carry that tone.',
      body: String.raw`### Tone steers you
**Tone** is a narrator's attitude, shown through word choice and sentence shape. Compare two reports of the same people:

- *Tom and Daisy moved away after the accident.*
- *They were careless people, Tom and Daisy...*

The first informs. The second has already reached a verdict, and you are invited to share it.

### Read the whole sentence
> They were careless people, Tom and Daisy—they smashed up things and creatures and then retreated back into their money or their vast carelessness, or whatever it was that kept them together, and let other people clean up the mess they had made...

| Choice in the sentence | Effect |
|---|---|
| Verdict first, names after | The type matters more than the people |
| "things **and** creatures" | Living beings are placed beside objects |
| "or... or **whatever** it was" | He can't be bothered to be exact: contempt |
| Ends with other people cleaning up | The last idea is the cost to others |

### Where the weight falls
Readers feel two places most: the **end** of a sentence, and any **break** in its pattern.

- **Delay:** Shelley makes you wait. The rain falls and the candle burns low before Victor finally says he "saw the dull yellow eye of the creature open."
- **Short sentence:** After several long ones, a short one lands hard.
- **Balance:** Two matching clauses make two ideas look equal.
- **Dash or interruption:** It can sound like a second thought or a loss of control.`
        + '\n\n' + steps({
          title: 'Read the syntax: “Now it was again a green light on a dock.”',
          steps: [
            { title: 'What comes before?', body: 'Two long sentences about how close the light had seemed to Daisy, “as close as a star to the moon.”' },
            { title: 'What is different about this one?', body: 'It is short and plain, with no comparison in it.' },
            { title: 'What does the word order stress?', body: 'It ends on “a dock,” an ordinary object. “Again” says the magic was temporary.' },
            { title: 'Name the tone', body: 'Quiet disappointment, just when Gatsby should be happiest.' },
          ],
          answer: 'After sentences that reach for a star and the moon, Nick’s plain ten-word sentence drops back to “a dock,” so that winning Daisy sounds like losing something.',
        }),
      blocks: [
        sort('What does the sentence shape stress?', ['Makes you wait', 'Makes two things equal', 'Sounds blunt'],
          ['Down the hall, past the locked rooms, behind the last curtain, stood my father.', 'Makes you wait', 'The subject comes at the very end.'],
          ['She had won. Nobody clapped.', 'Sounds blunt', 'Two short sentences with no explanation.'],
          ['He loved the house, and he hated the people in it.', 'Makes two things equal', 'Matching clauses joined by “and” weigh the same.'],
          ['He begged, he shouted, he promised us money. We left.', 'Sounds blunt', 'The short sentence cuts off the long one.'],
          ['After ten years of letters, after two wars and one wedding, he came back.', 'Makes you wait', 'The main clause is held until the end.']),
      ],
      precheck: ask('What is a narrator’s tone?',
        ['The attitude the narrator shows toward people or events', 'You find it in diction, details and syntax.'],
        ['The feeling a reader has at the end', 'That is closer to mood.'],
        ['How loudly the characters speak', 'It isn’t about volume.'],
        ['The time when the story takes place', 'That is part of the setting.']),
      checkpoints: [
        ask('In “they smashed up things and creatures,” what does joining the two nouns with “and” suggest?',
          ['Tom and Daisy treat living beings like objects.', 'The grammar puts them on one level, and that is the criticism.'],
          ['Creatures are more important than things.', 'Coordination makes them equal.'],
          ['Tom and Daisy only broke furniture.', '“Creatures” rules that out.'],
          ['Nick admires their strength.', 'The sentence begins with “careless.”']),
        ask('Which analysis of syntax is strongest?',
          ['The sentence delays the creature’s eye until after the rain and the dying candle, so the reader waits in the dark with Victor.', 'It names the arrangement and links it to an effect.'],
          ['The sentence is long and uses commas.', 'It observes and stops.'],
          ['Shelley uses syntax to make the reader keep reading.', 'All sentences have syntax; this could be about any book.'],
          ['The syntax is gloomy.', 'It gives a feeling with no evidence from the sentence.']),
      ],
      revisit:
        'Tone is attitude, shown in diction, details and syntax. The end of a sentence and a break in pattern carry the most weight. Delay, balance and short sentences all stress something. Link arrangement to effect.',
    },
    {
      id: 'NAR-1.R–V',
      ced: 'NAR-1.R–V (skills 4.C, 4.D)',
      title: 'Bias and the Unreliable Narrator',
      minutes: 9,
      summary:
        'What a narrator includes and leaves out shows a perspective. When you detect bias, you may trust that narrator less, and that changes how you understand other characters’ motives.',
      body: String.raw`### Follow the details
A narrator's perspective decides **which** details you get and **how many**. Ask three questions:

1. What does this narrator describe at length?
2. What gets one sentence, or none?
3. Who is helped by that choice?

### Unreliable doesn't mean lying
| Reason to be careful | Example |
|---|---|
| **Interest** | Victor wants to be forgiven |
| **Affection** | Walton calls Victor a "divine wanderer" |
| **Limits** | Nick wasn't there in 1917 |
| **Self-image** | Nick calls himself "one of the few honest people that I have ever known" |

A narrator can be honest and still be wrong, partial or blind to something.

### Whose words are these?
Walton takes notes while Victor talks. Victor asks to see them:

> ...and then himself corrected and augmented them in many places, but principally in giving the life and spirit to the conversations he held with his enemy.

So the creature's speeches reach you through **Victor**, who hates him, and then through **Walton**, who adores Victor. And yet the creature still sounds persuasive. That is strong evidence that his case is hard to dismiss.

### What Nick leaves out
Nick calls Gatsby worth more than "the whole damn bunch put together." He mentions Gatsby's crimes, but quickly. Compare the space he gives to Gatsby's smile and his hope.

### How bias changes motives
If you trust Nick, Gatsby loves Daisy. If you notice that Nick *needs* one person to admire, another motive appears: perhaps Gatsby loves what Daisy stands for. "Her voice is full of money," Gatsby says himself.

### Write about it
Use this pattern: **detail + what is missing + what it suggests about the narrator + how it changes our view of someone else.**

### Ask this about your book
1. When does the narrator explain too much, or rush?
2. Who never gets to speak?
3. Which event would another character tell differently?`,
      blocks: [
        sort('Why should a reader be careful here?', ['Has something to gain', 'Knows only part', 'Feelings get in the way'],
          ['A general writes a book about the battle he lost', 'Has something to gain', 'He may want to protect his name.'],
          ['A six-year-old describes her parents’ argument', 'Knows only part', 'She hears the words and not the reasons.'],
          ['Walton describes the friend he always wished for', 'Feelings get in the way', 'He admires Victor before he knows him.'],
          ['A neighbor watches a house from across the street', 'Knows only part', 'The neighbor can’t see inside.'],
          ['A suspect explains where she was that night', 'Has something to gain', 'She wants to be believed.'],
          ['A widow describes her “perfect” husband', 'Feelings get in the way', 'Grief and love may leave out his faults.']),
        { type: 'sim', sim: 'plot-order-lab', props: { preset: 'gatsby' } },
      ],
      precheck: ask('What is the best sign that a narrator may be biased?',
        ['Details that would hurt the narrator are missing or rushed', 'What is left out shows perspective too.'],
        ['The narrator uses “I”', 'First person isn’t biased by itself, though it is limited.'],
        ['The narrator describes the weather', 'That can be neutral.'],
        ['The story is long', 'Length says nothing about bias.']),
      checkpoints: [
        ask('Victor “corrected and augmented” Walton’s notes. How should this affect a reader?',
          ['The reader should remember that Victor has shaped his own story, including his enemy’s words.', 'He has both an interest and an opportunity.'],
          ['The reader should trust the story more, because errors were fixed.', 'The man fixing them is the one being judged.'],
          ['The reader should assume that Walton invented Victor.', 'Nothing supports that.'],
          ['The reader should ignore the creature’s speeches.', 'They matter even more, since they move us even after Victor’s edits.']),
        ask('How can doubts about Nick change our understanding of Gatsby’s motives?',
          ['We may ask whether Gatsby’s love looks pure because Nick wants it to.', 'A narrator’s reliability shapes how we read others.'],
          ['We can be sure that Gatsby hates Daisy.', 'Doubt about Nick doesn’t prove the opposite.'],
          ['We learn that Gatsby is the real narrator.', 'Nick narrates.'],
          ['Motives don’t matter if a narrator is unreliable.', 'They matter, but need more careful evidence.']),
      ],
      revisit:
        'Look at what is included, rushed and missing. Unreliable can mean biased, limited or fond, and not only lying. Bias changes how you read other characters’ motives. Pattern: detail, gap, narrator, effect on someone else.',
    },
    {
      id: 'FIG-1.X–AA',
      ced: 'FIG-1.X–AA (skill 5.C)',
      title: 'Symbols',
      minutes: 9,
      summary:
        'An object becomes a symbol when it stands for an idea. Some symbols come with common associations, and others get their meaning only from this text. Characters can be symbolic too.',
      body: String.raw`### What makes a symbol
A **symbol** is a real thing in the story that also stands for an **idea**. The green light really is a lamp at the end of Daisy's dock.

Look for objects that:
- **come back** more than once,
- get **more attention** than the plot needs, or
- appear at a **turning point**.

### Common and contextual symbols
| Kind | Where the meaning comes from | Example |
|---|---|---|
| **Common** | Many readers know it already | Winter and death; light and knowledge |
| **Contextual** | This text builds it | Gatsby's green light |

Even a common symbol can be turned around. In *Frankenstein*, light should mean knowledge. Victor wants to "pour a torrent of light into our dark world." But lightning destroys a beautiful oak, and later he says of himself, "I am a blasted tree."

### Track it as it changes
| Moment | The green light |
|---|---|
| **Chapter 1** | "minute and far away": a mystery |
| **Chapter 5** | "again a green light on a dock": Daisy is beside him, and the magic is gone |
| **Last page** | "the orgiastic future that year by year recedes before us": everyone's dream |

The best question isn't "What does it mean?" but "**How does its meaning change, and why?**"

### One object, two readings
Above the road hang the painted eyes of Doctor T. J. Eckleburg, an old billboard. After his wife's death, Wilson stares at them:

> "God sees everything," repeated Wilson.  
> "That's an advertisement," Michaelis assured him.

Fitzgerald puts both readings on the page. The meaning depends on who is looking.

### Symbolic characters
A character can stand for an idea as well. The creature has come to represent any invention its maker can't control. Some types are so common that they are called **archetypes**, such as the wise old guide. The exam **won't** ask you to identify or label archetypes.`
        + '\n\n' + steps({
          title: 'Explain a symbol’s function: the oak struck by lightning in “Frankenstein”',
          steps: [
            { title: 'Start with the object', body: 'Young Victor watches lightning turn an “old and beautiful oak” into “a blasted stump.”' },
            { title: 'Find it again', body: 'Late in the novel he calls himself “a blasted tree; the bolt has entered my soul.”' },
            { title: 'Name the idea', body: 'A force that seemed exciting has destroyed something living.' },
            { title: 'Connect it to the whole work', body: 'The boy who admired the lightning becomes the tree.' },
          ],
          answer: 'By turning the oak that thrilled young Victor into his image for himself, Shelley suggests that he was drawn to power without imagining that it could strike him.',
        }),
      blocks: [
        sort('Common association or built by the text?', ['Common association', 'Built by the text'],
          ['A dove released at a peace ceremony', 'Common association', 'Many readers link doves and peace already.'],
          ['A cracked blue cup that appears each time a family breaks a promise', 'Built by the text', 'Only this story gives the cup that meaning.'],
          ['The green light at the end of Daisy’s dock', 'Built by the text', 'The novel has to teach us what Gatsby sees in it.'],
          ['A storm that begins as two brothers start to fight', 'Common association', 'Storms and conflict are often linked.'],
          ['A macaroon that stands for a wife’s secret disobedience', 'Built by the text', 'In “A Doll’s House,” the plot gives a sweet that meaning.']),
        order('Follow Gatsby’s green light', 'tap the moments in the order they come in the book',
          'Nick sees Gatsby reach toward a tiny light across the water',
          'Gatsby shows Daisy the light, and it loses its magic',
          'Nick uses the light to speak of a future that everyone chases'),
      ],
      precheck: ask('When does an object in a story become a symbol?',
        ['When it also stands for an idea', 'It stays a real object in the story as well.'],
        ['When it is expensive', 'A cheap object can be a symbol.'],
        ['When it appears in the title', 'That can be a hint, but it isn’t the definition.'],
        ['When a character owns it', 'Characters own plenty of ordinary things.']),
      checkpoints: [
        ask('Which claim explains the function of a symbol best?',
          ['The green light shrinks to “a green light on a dock” once Daisy is near, suggesting that Gatsby loved the distance as much as the woman.', 'It follows a change and connects it to the character.'],
          ['The green light symbolizes hope.', 'It is a start, but it doesn’t say what the text does with hope.'],
          ['Green is the color of money and nature.', 'It lists associations without the text.'],
          ['Fitzgerald uses a lot of symbolism in the novel.', 'It is true of many novels.']),
        ask('Wilson says the billboard is God, and Michaelis says it is an advertisement. What is the best conclusion?',
          ['An object’s meaning can depend on who sees it, and the gap shows how alone Wilson is.', 'The text gives both readings.'],
          ['Michaelis is right, so the eyes mean nothing.', 'The novel returns to the eyes too often for that.'],
          ['Wilson is right, so the eyes are magical.', 'They are paint on a board.'],
          ['The author couldn’t decide.', 'He wrote both lines side by side on purpose.']),
      ],
      revisit:
        'A symbol is a real object that also stands for an idea. Common symbols bring associations; contextual ones get meaning from the text. Track how the meaning changes. Characters can be symbolic. You won’t be asked to label archetypes.',
    },
    {
      id: 'LAN-1.D–K',
      ced: 'LAN-1.D–K (skills 7.B, 7.C, 7.D)',
      title: 'Arguing About Complexity: Question 3',
      minutes: 9,
      summary:
        'Question 3 asks how something contributes to the work as a whole. Build a thesis around a tension, plan claims that depend on each other, and use a second reading to sharpen your own.',
      body: String.raw`### The prompt
Question 3 gives you an idea and asks you to choose a work of fiction. The final instruction is always similar: analyze how that idea **contributes to an interpretation of the work as a whole**. Don't just summarize the plot. The essay is worth **6 points**:

| Row | Points | What earns them |
|---|---|---|
| **A: Thesis** | 1 | A defensible interpretation |
| **B: Evidence and commentary** | 4 | Specific evidence for every claim, explained all the way through |
| **C: Sophistication** | 1 | A complex argument, not one clever phrase |

### Put the tension in the thesis
**Sample idea:** *a character keeps an important secret.*

- **Restates the prompt (0):** "In *Frankenstein*, Victor keeps an important secret that affects the whole novel."
- **Defensible:** "Victor's secrecy causes the deaths of the people he loves."
- **Complex:** "Victor says he hides the creature to protect his family, but his silence protects only his reputation, and so the novel presents secrecy, more than science, as his real crime."

Try the shape **Although / but... , so the work suggests...**

### Make claims that depend on each other
In a **line of reasoning**, each claim needs the one before it. If your paragraphs could be shuffled, you have a list. The activity below lets you test this.

### Use another reading
The rubric names several ways to earn Row C. One is **accounting for alternative interpretations**. A hint isn't enough: the rubric says that "Though the text could be said to…" doesn't earn the point by itself.

| Only a hint | Accounts for it |
|---|---|
| "Some readers may feel sorry for Victor." | "Some readers may see a man silenced by fear of being called mad. But he tells **us** everything, so he can find words. He simply doesn't use them where they would cost him something." |

The second one **states** the other view, **gives its best evidence** and **answers** it. Now the argument is stronger.

### With no book in front of you
You won't have the text. Specific evidence can be a scene, a choice, an object or a short phrase you remember. "He stays silent while Justine is condemned" is specific.`,
      blocks: [
        order('Build the line of reasoning', 'tap the claims in the order that lets each one depend on the last',
          'Victor hides his work at first because he wants the glory for himself.',
          'Once the creature frightens him, the same habit of hiding turns into fear of being thought mad.',
          'That fear keeps him quiet when only his story might help Justine.',
          'After her death he has even more to hide, so he can’t warn Elizabeth clearly.',
          'By the time he tells Walton everything, the truth can’t save anyone.'),
        sort('How far does each thesis get?', ['Restates or summarizes', 'Defensible, simple', 'Holds a tension'],
          ['Gatsby has a secret about his past that affects other characters.', 'Restates or summarizes', 'It repeats the idea in the prompt.'],
          ['Gatsby’s secret shows that money can’t buy a new identity.', 'Defensible, simple', 'It can be argued, with one clear idea.'],
          ['Gatsby hides James Gatz to win Daisy, yet the invention is the most honest thing about him, so the novel both mocks and honors his dream.', 'Holds a tension', 'Two sides pull against each other and lead to meaning.'],
          ['Victor makes a creature, runs away and later chases it north.', 'Restates or summarizes', 'It is plot.'],
          ['Nora hides the loan out of love, but hiding it teaches her that she has been living as a doll.', 'Holds a tension', 'The secret harms her marriage and frees her.']),
      ],
      precheck: ask('What does “the work as a whole” ask for?',
        ['An interpretation of what the whole book means or explores', 'Your point about one element must lead to it.'],
        ['A summary of every chapter', 'The prompt says not to summarize.'],
        ['A list of all the characters', 'A list isn’t an interpretation.'],
        ['Your opinion of how good the book is', 'You analyze and don’t review.']),
      checkpoints: [
        ask('Which sentence best accounts for an alternative interpretation?',
          ['Nick may look like a neutral witness, since he admits his doubts; but he admits only the small ones, which makes his large judgments easier to miss.', 'It states the other view, gives a reason for it and answers it.'],
          ['Others might disagree with my interpretation.', 'It names no other reading.'],
          ['Though the text could be said to have many meanings, mine is right.', 'It only hints and then dismisses.'],
          ['Since the beginning of time, people have told lies.', 'This is a sweeping generalization, which the rubric warns against.']),
        ask('An essay has three paragraphs: Victor is ambitious; Victor is secretive; Victor is sad. What is the main problem?',
          ['The claims are a list and don’t build on each other.', 'A line of reasoning needs logical links.'],
          ['There must be exactly five paragraphs.', 'The rubric sets no number.'],
          ['It needs exact page numbers.', 'You won’t have the book.'],
          ['It should use a poem instead.', 'Question 3 asks for a work of fiction.']),
      ],
      revisit:
        'Question 3: 6 points, one for the thesis, four for evidence and commentary, one for sophistication. Put a tension in the thesis, make claims that depend on each other, and state, support and answer another reading.',
    },
    {
      id: 'LAN-1.R–T',
      ced: 'LAN-1.R–T (skill 7.E)',
      title: 'Sentences That Show Relationships',
      minutes: 6,
      summary:
        'Coordination makes ideas equal. Subordination makes one idea depend on another. Precise words and punctuation tell the reader how the parts fit.',
      body: String.raw`### Coordination: equal weight
Join two ideas with **and, but, so, or, yet** or a semicolon when they matter equally.

> Victor loves his family, **but** he lies to them.

Both halves count the same. This is good for showing a **balance**.

### Subordination: unequal weight
Use **although, because, while, when** or **since** when one idea supports the other. The main clause carries your point.

> **Although Victor loves his family**, he lies to them.

Now the lie is the point, and the love is background. Turn it around and the argument changes:

> **Although he lies to them**, Victor loves his family.

The facts are the same. The second sentence defends him.

### Punctuation shows the link
| Mark | What it says |
|---|---|
| **Semicolon** | These two complete ideas belong together |
| **Colon** | Here comes the explanation or example |
| **Dash** | Notice this |
| **Commas around a phrase** | This is extra information |

### Choose the exact word
| Weak | More exact |
|---|---|
| Shelley **shows** | *suggests, exposes, questions, complicates* |
| This is **a big part** of the story | This **drives** the story |
| He is **bad** | He is **negligent** / **proud** / **cruel** |

Pick the word that is true, not the longest one.

### Before and after
**Before:** "Gatsby has parties. He doesn't enjoy them. He wants Daisy to come."

**After:** "Although Gatsby fills his house with strangers, he barely joins them; the parties are an invitation to one person."

The word *although* marks the surprise, and the semicolon ties the evidence to its explanation.`,
      blocks: [
        sort('Which relationship does the sentence show?', ['Equal ideas', 'One idea depends on the other'],
          ['Walton wants glory, but he listens to his crew.', 'Equal ideas', '“But” joins two main clauses.'],
          ['Because Nick likes Gatsby, he hurries past the crimes.', 'One idea depends on the other', '“Because” makes the first part a reason.'],
          ['While Tom inherits his place, Gatsby has to invent one.', 'One idea depends on the other', 'The main clause puts the stress on Gatsby.'],
          ['The creature asks for kindness; he receives stones.', 'Equal ideas', 'The semicolon balances two complete ideas.']),
      ],
      precheck: ask('In “Although he is guilty, he is loved,” which idea gets more weight?',
        ['He is loved', 'It is in the main clause.'],
        ['He is guilty', 'It is in the clause that begins with “although.”'],
        ['Both get the same weight', 'That would need “and” or “but.”'],
        ['Neither one', 'The main clause always carries the point.']),
      checkpoints: [
        ask('You want to argue that Nick’s affection makes him unreliable. Which sentence fits best?',
          ['Although Nick promises honesty, his affection for Gatsby shapes what he tells us.', 'The main clause carries your claim.'],
          ['Although his affection shapes what he tells us, Nick promises honesty.', 'This puts the weight on his honesty.'],
          ['Nick promises honesty, and he likes Gatsby.', '“And” sets the facts side by side and argues nothing.'],
          ['Nick promises honesty. Nick likes Gatsby. This is a big part of the story.', 'The link between the ideas is missing.']),
        ask('Which punctuation fits best? “Victor leaves out one thing ___ his own fear.”',
          ['A colon', 'It introduces what the “one thing” is.'],
          ['A semicolon', 'It needs a complete sentence on both sides.'],
          ['A period', '“His own fear” isn’t a complete sentence.'],
          ['No mark at all', 'The reader needs a signal before the explanation.']),
      ],
      revisit:
        'Coordination (and, but, semicolon) balances ideas. Subordination (although, because, while) puts your point in the main clause. A colon introduces an explanation. Choose the word that is most exact.',
    },
  ],
};

export default pack;
