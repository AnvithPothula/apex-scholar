/**
 * AP English Literature and Composition Unit 7: Short Fiction III — study pack.
 *
 * Written against the AP English Literature and Composition CED effective Fall
 * 2024 (Unit 7, printed pages 85–92). The CED doesn't number topics, so
 * sections follow the unit's essential knowledge codes: change and epiphany
 * (CHR-1.X–AA), characters and groups (CHR-1.AB–AD), changing and contrasted
 * settings (SET-1.E–F), characters in their surroundings (SET-1.G–H), pacing
 * (STR-1.AA–AB), multiple narrators (NAR-1.W), symbolic settings (FIG-1.AB–AC),
 * motif (FIG-1.AD), simile and personification (FIG-1.AE–AF) and literary
 * argument (LAN-1.D–K, U, V).
 *
 * The CED requires no particular story. Four public-domain stories carry the
 * unit: Joyce's "Araby" (Dubliners, Project Gutenberg #2814), Mansfield's "The
 * Garden Party" (#1429), Bierce's "An Occurrence at Owl Creek Bridge" (#375)
 * and "The Moonlit Road" (#4366). Quotations were checked against those texts.
 *
 * Two new simulations, pacing-lab and testimony-lab, written for this unit.
 * Nothing was adapted from the textbooks in the textbook map.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-literature-and-composition/unit-7',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 7: Short Fiction III',
  examWeight: '42–49% of the multiple-choice section, together with Units 1 and 4',
  intro:
    'Sudden changes are the subject of this unit: an epiphany, a new setting, a jump in pace, a second narrator who says the first one is wrong. ' +
    'The examples come from four short stories, each readable in one sitting: “Araby,” “The Garden Party,” “An Occurrence at Owl Creek Bridge” and “The Moonlit Road.” This pack gives away all four endings, so read them first if you can.',
  sections: [
    {
      id: 'CHR-1.X–AA',
      ced: 'CHR-1.X–AA (skill 1.B)',
      title: 'Change, Conflict and Epiphany',
      minutes: 9,
      summary:
        'Characters change because values collide or because their circumstances do. The change can be gradual, or it can come in an epiphany: a sudden realization that shows things in a new light.',
      body: String.raw`### Two stories to know
- **"Araby"** by James Joyce. A boy in Dublin loves his friend's sister from a distance. He promises to bring her something from a bazaar called Araby. His uncle comes home late, and the boy arrives as it is closing.
- **"The Garden Party"** by Katherine Mansfield. The rich Sheridans are preparing a party when a poor neighbor is killed. Laura wants to cancel. The party goes ahead, and afterward her mother sends her to the widow with leftover food.

### What makes a character change?
| Cause | Example |
|---|---|
| **A conflict of values** | Laura thinks a neighbor's death matters more than a party. Her family doesn't. |
| **New circumstances** | Laura leaves her garden and stands in the dead man's house. |

The two often work together. The circumstances force the conflict into the open.

### Gradual or sudden
Some characters change a little at a time. Others change in an **epiphany**, a moment of realization. The boy in "Araby" stands in the dark hall, with nothing bought, and the story ends:

> Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger.

Ask three questions about any epiphany:

1. **What does the character see now?** That his great love was partly vanity.
2. **Which conflict does it belong to?** Romance against a dull, grown-up world.
3. **What prepared it?** The late uncle, the closing stalls, the bored shop assistant.

### An epiphany can drive the plot
Sometimes a character **acts** on the realization. In a longer story, a woman who suddenly sees that her husband lies might pack a bag that night. Joyce stops before any action. The boy's new knowledge is the ending.

### An epiphany doesn't have to be clear
Beside the dead man, Laura feels something she can't name. "Isn't life," she says to her brother, and never finishes. If a character can't explain a realization, say so in your essay. It's a complexity, not a gap in your reading.

### Don't reduce a character to one moment
The exam's guide warns about essays that treat a single shift as the whole character. Laura argues, gives in and then has second thoughts, all before she ever sees the body. Follow the pattern, then the break in it.`,
      blocks: [
        sort('What causes the change?', ['Conflict of values', 'New circumstances', 'Epiphany'],
          ['A son who believes in duty argues with a father who believes in profit, and slowly pulls away.', 'Conflict of values', 'Two beliefs collide, and he moves because of it.'],
          ['After the family loses its money, a proud daughter learns to ask for help.', 'New circumstances', 'Her situation changed first.'],
          ['Reading the old letter, he understands all at once that he was the cruel one.', 'Epiphany', 'It is sudden, and he sees the past in a new light.'],
          ['A year in a new country makes a loud boy quiet.', 'New circumstances', 'The change of place works on him gradually.'],
          ['She loves her town, but she can’t accept its rules about whom she may marry.', 'Conflict of values', 'Loyalty and freedom pull against each other.'],
          ['In the middle of the wedding toast, she knows that she is going to leave.', 'Epiphany', 'One moment changes how she sees everything.']),
      ],
      precheck: ask('What is an epiphany in a story?',
        ['A sudden realization that lets a character see things differently', 'It often relates to the central conflict.'],
        ['The point where the plot ends', 'An epiphany can come at the end, but many come earlier.'],
        ['A long description of a setting', 'An epiphany happens inside a character.'],
        ['A secret that only the narrator knows', 'The character is the one who realizes something.']),
      checkpoints: [
        ask('Which sentence best explains the epiphany in “Araby”?',
          ['In the dark hall the boy sees that vanity fed his romance, which ends his belief that he stood apart from the dull world around him.', 'It says what he sees and ties it to the central conflict.'],
          ['The boy has an epiphany at the end of the story.', 'This names the moment and explains nothing.'],
          ['The boy learns that bazaars close early.', 'That is a fact about the plot, not a realization about himself.'],
          ['The boy decides to stop loving his friend’s sister and tells her so.', 'He takes no action. The story ends with the realization.']),
        ask('Laura gives in when she sees herself in the new hat, and later feels ashamed of that hat in the poor man’s house. What does this suggest about her?',
          ['Her values are in conflict, and each setting pulls her in a different direction', 'This accounts for the pattern and doesn’t reduce her to one moment.'],
          ['She never cared about the dead man', 'She is the only one who tried to stop the party.'],
          ['She has fully rejected her family by the end', 'She takes her brother’s arm and can’t say what she has learned.'],
          ['She is a static character who feels the same throughout', 'Her feelings shift several times.']),
      ],
      revisit:
        'Ask what caused the change: a conflict of values, new circumstances, or both. For an epiphany, say what the character sees now, which conflict it belongs to, and what prepared it.',
    },
    {
      id: 'CHR-1.AB–AD',
      ced: 'CHR-1.AB–AD (skill 1.D)',
      title: 'Groups and Forces as Characters',
      minutes: 7,
      summary:
        'A family, a crowd or a force can act as a character. How a group includes or shuts out one person reveals what the group believes, and what that person may think of the group.',
      body: String.raw`### A group can have one mind
A town, a class of people, an army or the sea can work like a character: it wants something, and it puts pressure on people. Treat it the way you treat a person. What does it say? What does it refuse to notice?

### The Sheridans
Laura wants to stop the party. Read how the family talks about the death:

| Who | The words |
|---|---|
| Her sister Jose | "Don't be so extravagant." |
| Her mother | "You are being very absurd, Laura." |
| The family, when her father mentions it later | "Really, it was very tactless of father...." |

No one argues that the death is unimportant. They call Laura silly, or they wish that no one had mentioned it. The family protects its comfort by making the question **embarrassing**. That is a collective attitude, and no single line states it.

Mrs. Sheridan does put it into words once:

> People like that don't expect sacrifices from us.

The small words *that* and *us* draw a line between two groups.

### The other side of the line
When Laura walks into the lane, she is the outsider:

> A dark knot of people stood outside.

They fall silent and step apart for her. No one is rude. But "knot" suggests something tied tight, and she isn't part of it.

### In or out?
Inclusion and exclusion tell you about **both** sides.

- What the group shows: who counts, and what a member must not say.
- What the person shows: Laura is pulled back in by a hat and some praise. She wants to belong more than she wants to be right.

### Finish the thought
- **Weak:** "Laura's family disagrees with her."
- **Better:** "Because Jose calls sympathy extravagant, her mother calls it absurd, and even mentioning the death is tactless, the family sounds like one voice guarding its pleasure."`,
      blocks: [
        sort('What does the detail reveal most directly?', ['The group’s attitude', 'The person’s attitude to the group'],
          ['The clerks stop talking whenever the new man enters.', 'The group’s attitude', 'Their silence shuts him out.'],
          ['She practices their accent in front of the mirror.', 'The person’s attitude to the group', 'She wants to sound as if she belongs.'],
          ['No one tells him that the dinner has moved to another house.', 'The group’s attitude', 'Being left out is the message.'],
          ['He eats alone by choice, facing the wall.', 'The person’s attitude to the group', 'The distance is his.'],
          ['The village gives the widow the best seat and never asks about her son.', 'The group’s attitude', 'They honor her and avoid the truth together.']),
      ],
      precheck: ask('Which of these could function as a character in a story?',
        ['All of these: a storm, a jury and a gossiping town', 'A group or force can act on people as a character does.'],
        ['Only people with names', 'A crowd or a storm can also drive a story.'],
        ['Only the narrator and the hero', 'Many other figures act as characters.'],
        ['Only groups of people, never a force', 'A force such as the sea can work the same way.']),
      checkpoints: [
        ask('“People like that don’t expect sacrifices from us.” What do the pronouns do?',
          ['They divide people into two groups and place the speaker in the one that matters', '“That” pushes the neighbors away, and “us” closes ranks.'],
          ['They show that Mrs. Sheridan has forgotten the man’s name', 'She was never told it, and the line is about a whole class of people.'],
          ['They show that she feels equal to her neighbors', 'The sentence sets them apart.'],
          ['They are ordinary words with no effect', 'Small words often carry a group’s attitude.']),
        ask('Laura’s family never forbids her to care. What makes them function as one character?',
          ['One after another, they turn her concern into something silly or awkward', 'Different people make the same move, so you can describe a collective attitude.'],
          ['They all speak in the same scene', 'They speak in separate scenes.'],
          ['They all dislike Laura', 'They are affectionate, which makes them harder to resist.'],
          ['They all know the dead man', 'He is a stranger to them.']),
      ],
      revisit:
        'Read a group as you would a person: what does it want, and what won’t it say? Who is let in and who is kept out shows the group’s attitude, and the outsider’s reaction shows their own.',
    },
    {
      id: 'SET-1.E–F',
      ced: 'SET-1.E–F (skill 2.B)',
      title: 'When the Setting Changes',
      minutes: 7,
      summary:
        'A move to a new setting often signals another shift in the story. Two contrasted settings can stand for two sets of values.',
      body: String.raw`### Notice the move
When a story changes place, ask what else changes at the same moment: the light, the pace, the people, or what the main character believes.

In "The Garden Party" the walk to the cottages comes after the party has ended. Everything turns at once:

> It was just growing dusky as Laura shut their garden gates.

A gate closes, the light goes, and she is alone. The setting has moved, and so has the story.

### Read two settings against each other
| | The Sheridans' house | The lane |
|---|---|---|
| **Light** | "Windless, warm, the sky without a cloud" | "smoky and dark" |
| **Plants** | Hundreds of roses, trays of lilies | "nothing but cabbage stalks, sick hens and tomato cans" |
| **Smoke** | "great silvery plumes" | "Little rags and shreds" |
| **What matters there** | Beauty, ease, good manners | Work, neighbors, death |

The last row is the important one. A contrast of settings earns its place in an essay when you name the **values** that clash.

### Whose contrast is it?
Even the smoke is judged. The narrator says the chimney smoke of the cottages was "poverty-stricken." Smoke can't be poor. This is how the Sheridans see the lane, and the story slips into their view without telling you. A contrast can reveal the person who draws it.

### Then look for what doesn't fit
Laura expects the lane to be ugly. In its darkest room she finds a man who looks "so remote, so peaceful." The values don't line up as neatly as the table does. Strong essays make the contrast, then show where it breaks.

${steps({
  title: 'From two settings to a claim',
  steps: [
    { title: 'Say what differs', body: 'The house has warm light, roses and silver smoke. The lane has dusk, cabbage stalks and rags of smoke.' },
    { title: 'Name the values', body: 'The house values pleasure and beauty. The lane has to deal with work and death.' },
    { title: 'Find who crosses the line', body: 'Only Laura walks from one to the other, still wearing her party hat.' },
    { title: 'Explain what the crossing shows', body: 'Her hat was admired at home. Here it makes her ashamed. The same object means two things.' },
  ],
  answer: 'By sending Laura from the bright garden into the dark lane in her party hat, Mansfield shows that the family’s beauty depends on not looking down the hill.',
})}`,
      blocks: [
        sort('House or lane? Sort each detail by the values it carries', ['Pleasure and ease', 'Work and hardship'],
          ['“bright birds that had alighted in the Sheridans’ garden”', 'Pleasure and ease', 'The guests seem decorative and free.'],
          ['“Women in shawls and men’s tweed caps hurried by.”', 'Work and hardship', 'People here have somewhere to be.'],
          ['“The passion-fruit ices really are rather special.”', 'Pleasure and ease', 'The biggest worry is which ice to try.'],
          ['“a wretched little low kitchen, lighted by a smoky lamp”', 'Work and hardship', 'Every adjective makes the room smaller.'],
          ['“Washerwomen lived in the lane and sweeps and a cobbler”', 'Work and hardship', 'The people are named by their jobs.']),
      ],
      precheck: ask('A story moves from a crowded city to an empty beach. What should you ask first?',
        ['What else shifts when the place does?', 'A new setting often signals another change in the narrative.'],
        ['How far apart are the two places?', 'Distance matters only if the story makes it matter.'],
        ['Has the author been to the beach?', 'The author’s travels aren’t evidence from the text.'],
        ['Which place is more realistic?', 'Realism isn’t the function of the change.']),
      checkpoints: [
        ask('Which sentence best explains the function of the contrast between the house and the lane?',
          ['The contrast sets a life of pleasure against a life of labor, so Laura’s walk becomes a test of which one she takes seriously.', 'It names the values and says what the contrast does.'],
          ['The house is on a hill, and the lane is at the bottom.', 'This is true, but it only describes the places.'],
          ['Mansfield uses a lot of imagery to describe both places.', 'It names a technique and gives no function.'],
          ['The lane is a bad place, and the house is a good place.', 'The story complicates that judgment.']),
        ask('The narrator calls the cottages’ smoke “poverty-stricken.” What does the word mainly reveal?',
          ['The Sheridans’ habit of judging everything about the lane', 'Smoke can’t be poor, so the attitude belongs to the viewer.'],
          ['The kind of fuel the cottages burn', 'The word is a judgment, not a report on fuel.'],
          ['Laura’s anger at her family', 'At this point the passage shares the family’s view.'],
          ['The narrator’s hope that things will improve', 'Nothing in the phrase is hopeful.']),
      ],
      revisit:
        'When the place changes, ask what else changes. When two settings are contrasted, name the values that clash, ask whose view it is, and look for the detail that doesn’t fit.',
    },
    {
      id: 'SET-1.G–H',
      ced: 'SET-1.G–H (skill 2.C)',
      title: 'Characters in Their Surroundings',
      minutes: 7,
      summary:
        'How a character acts in a place, and the words they use to describe it, reveal both the character and the place.',
      body: String.raw`### Description is a kind of behavior
When a character describes a room, you learn about the room **and** about the person looking. Always ask why this person would notice this thing now.

### The boy in the market
The narrator of "Araby" carries his aunt's shopping past drunk men, bargaining women and barrels of pigs' cheeks. Here is what he makes of it:

> I imagined that I bore my chalice safely through a throng of foes.

A chalice is a holy cup. The street hasn't changed. He has turned it into a quest, with himself as the hero.

| What it tells you about him | What it tells you about the place |
|---|---|
| He wants life to be noble and secret | Everyday Dublin gives him nothing noble, so he has to invent it |

### The same boy on Saturday night
His uncle is late. He walks through the "high cold empty gloomy rooms" upstairs, and he says that they "liberated" him. He sings.

Cold, empty rooms are not usually free or happy. The surprise is the evidence. Away from the adults and the ticking clock, he can imagine her.

### Laura and the workmen
Early in "The Garden Party," Laura meets four men who have come to put up a tent. She likes them, so she takes "a big bite of her bread-and-butter" and decides:

> She felt just like a work-girl.

The words *felt just like* give her away. She can play at being a worker in her own garden. She'll find out later how little she knows about the people who live down the hill.

### Three things to check
1. **What does the character do** in the place? Hide, stride, touch things, hurry?
2. **Which words** do they choose for it?
3. **Do the words match** what is there? If not, the gap belongs to the character.`,
      blocks: [
        sort('Does the attitude match the place, or is there a gap?', ['Matches the place', 'Gap: look at the character'],
          ['A child calls the locked, dusty attic “my palace.”', 'Gap: look at the character', 'The child needs a place of her own.'],
          ['He shivers and pulls his coat tight in the icy street.', 'Matches the place', 'Anyone would do this.'],
          ['At the loud, happy fair she counts the exits.', 'Gap: look at the character', 'Her fear isn’t caused by the fair.'],
          ['The guest whispers in the empty cathedral.', 'Matches the place', 'The place invites quiet.'],
          ['He describes his sunny new office as “a very clean cell.”', 'Gap: look at the character', 'The word “cell” shows how trapped he feels.']),
      ],
      precheck: ask('A character calls a small, bare room “perfectly peaceful.” What have you learned?',
        ['Something about the room and something about the character', 'The description carries an attitude.'],
        ['Only what the room looks like', '“Perfectly peaceful” is a judgment too.'],
        ['Only that the author likes small rooms', 'The words belong to the character.'],
        ['Nothing until the room is described again', 'One description already reveals an attitude.']),
      checkpoints: [
        ask('The boy imagines that he carries “my chalice safely through a throng of foes.” What does this suggest?',
          ['He turns an ordinary errand into a sacred quest', 'His words are far grander than the market around him.'],
          ['He is carrying a cup that he bought', 'The chalice is imagined.'],
          ['The shoppers want to attack him', '“Foes” is his word for people who ignore him.'],
          ['He dislikes his friend’s sister', 'He is protecting his feeling for her.']),
        ask('Why is it revealing that the cold, empty upstairs rooms “liberated” the boy?',
          ['The word doesn’t fit such rooms, so it shows his need to escape the adults and dream', 'The gap between word and place points to the character.'],
          ['It proves that the rooms are warmer than he said', 'He calls them cold in the same sentence.'],
          ['It shows that his uncle has come home', 'The uncle is still out.'],
          ['It shows that he has stopped caring about the bazaar', 'He is waiting to go.']),
      ],
      revisit:
        'Check what a character does in a place, the words they choose for it, and whether those words match what is there. A mismatch points to the character’s needs or fears.',
    },
    {
      id: 'STR-1.AA–AB',
      ced: 'STR-1.AA–AB (skills 3.A, 3.B)',
      title: 'Pacing: Fast, Slow and Stopped',
      minutes: 10,
      summary:
        'Pacing is the control of time in a story. Detail, sentence length, the number of events and shifts in tense or order all change the speed, and the speed changes what a reader feels.',
      body: String.raw`### Story time and telling time
A story can cover a year in a sentence or spend three pages on a minute. That control is **pacing**.

| Speed | How it is done | Effect |
|---|---|---|
| **Fast** | Summary, few details, many events | Time passes, or something is being skipped |
| **Slow** | Close detail, long sentences, small actions | Tension, dread, importance |
| **Stopped** | Description, memory, a flashback | You wait, along with the character |

### An Occurrence at Owl Creek Bridge
Ambrose Bierce's story is set in the American Civil War. Peyton Farquhar, a planter and slave owner who supports the South, stands on a bridge with a rope around his neck. The Union army is about to hang him for trying to sabotage it.

1. **Slow.** The first part describes who stands where. Almost nothing moves.
2. **Slower.** Farquhar hears a loud, spaced-out beat. It is his own watch.
3. **Stopped.** The sergeant steps aside, and the story cuts to an earlier evening.
4. **Racing.** The rope breaks. He swims, dodges bullets, walks all day and reaches his wife.

Then comes a single plain sentence:

> Peyton Farquhar was dead; his body, with a broken neck, swung gently from side to side beneath the timbers of the Owl Creek bridge.

The whole escape took place in his mind as he fell.

### The clues were in the pacing
- He sees "the veining of each leaf" from the middle of a river.
- An entire day's walk takes fewer than 300 words.
- Near the end the tense shifts from past to present: "now he sees another scene."

A shift in **tense** or a sudden change in **speed** is worth marking on the exam. It is often where the meaning turns.

### When the reader finds out
Pacing also controls the **order of information**. If the story began with the last sentence, you would watch the escape with pity. Because it comes last, you hope, and then the hope is taken away. You've made the same mistake that he did.

### Try it
Each bar is a scene. A wide bar uses many words. A tall bar moves slowly, and each line up the side is ten times slower than the one below. In "The Garden Party," find the party.`,
      blocks: [
        { type: 'sim', sim: 'pacing-lab', props: { preset: 'garden' } },
        { type: 'sim', sim: 'pacing-lab', props: { preset: 'owl' } },
        sort('Does this speed the story up or slow it down?', ['Speeds up', 'Slows down'],
          ['“Three winters went by.”', 'Speeds up', 'Four words cover three years.'],
          ['A paragraph describes a hand reaching for a doorknob.', 'Slows down', 'A second of action gets close detail.'],
          ['“He ran, fell, got up, ran again.”', 'Speeds up', 'Short verbs crowd many events together.'],
          ['Just before the verdict, the narrator remembers the judge’s childhood.', 'Slows down', 'The main action stops while you wait.'],
          ['Ten letters are summed up in one line.', 'Speeds up', 'Summary skips over them.']),
      ],
      precheck: ask('Which change would slow a story’s pace?',
        ['Describing a single minute in great detail', 'More words are spent on less time.'],
        ['Summarizing a year in one sentence', 'That speeds it up.'],
        ['Cutting out the descriptions', 'Less detail usually makes the pace faster.'],
        ['Adding more events to each paragraph', 'Events in quick succession speed it up.']),
      checkpoints: [
        ask('The party in “The Garden Party” gets fewer than 200 words of about 5,400. What is the best interpretation?',
          ['Speeding past the title event tells us that the story’s real concern lies elsewhere', 'The pace shows what the story values, and here it is not the party.'],
          ['Mansfield forgot to describe the party', 'An author’s proportions are choices.'],
          ['The party was boring for the guests', 'The guests call it a great success.'],
          ['The party lasted only a few minutes', 'It takes a whole afternoon of story time.']),
        ask('Why does Bierce place the flashback right after the sergeant steps aside?',
          ['It stops time at the worst moment, so the reader waits in suspense', 'The order in which information arrives creates the feeling.'],
          ['It shows that Farquhar has already escaped', 'The flashback is about an earlier evening.'],
          ['It explains how to build a railroad bridge', 'The bridge is mentioned, but that isn’t the function.'],
          ['It proves that the narrator doesn’t know what happens', 'The narrator knows and holds it back.']),
      ],
      revisit:
        'Compare how many words a scene gets with how much time it covers. Fast pacing skips, slow pacing builds tension. Mark shifts in tense and speed, and say what the reader feels because of when they learn something.',
    },
    {
      id: 'NAR-1.W',
      ced: 'NAR-1.W (skill 4.D)',
      title: 'Narrators Who Contradict Each Other',
      minutes: 9,
      summary:
        'Some narrators know things that others don’t. When accounts conflict, compare what each one could know and what each one wants, and look for the truth that only the reader can put together.',
      body: String.raw`### Three statements, one murder
In Ambrose Bierce's "The Moonlit Road," a woman named Julia Hetman is strangled at home. Three narrators each give a statement, and none has heard the others.

1. **Her son** was away at college. He knows only what his father told him.
2. **A drifter called Caspar Grattan** can't remember his past. He has a repeating dream about killing his wife.
3. **Julia herself** speaks from beyond the grave, through a medium.

### The same night, told differently
| | The son (from his father) | The drifter |
|---|---|---|
| **Why he came home early** | His business fell through | To test his wife's loyalty |
| **The bedroom door** | "Its door was open" | "It was closed" |
| **What he found** | He fell over her body | She was alive, hiding in a corner |

These can't both be true. The father told the first version to a coroner, a man who investigates deaths. He had a reason to lie.

### Ask two questions about every narrator
- **What could this person know?** The son wasn't there. Julia was, but it was dark.
- **What does this person want?** The father wants to seem innocent. Julia wants to be reunited with her family.

A narrator can be **honest and wrong**. Julia tells the truth as she knows it. She still speaks of the "great love" she feels for the husband who killed her.

### What the gaps are for
Neither the son nor Julia ever learns the truth. **You** do, because you are the only one who hears all three. The reader knows what the characters can't, and that makes the story sad as well as frightening.

Not every gap closes, though. Who was the man in the garden? Each narrator touches the question, and none can answer it. "The text leaves this open" is a legitimate claim, if you show why.

### Try it
Choose a question. Tick one statement, then add another, and watch the conclusion change. Look at what happens to "Who was the man outside?" when you tick the first two.`,
      blocks: [
        { type: 'sim', sim: 'testimony-lab', props: {} },
        sort('Why might this narrator’s detail be unreliable?', ['Couldn’t know it', 'Has a reason to hide it', 'Believes something false'],
          ['A guard who slept all night says that no one came in.', 'Couldn’t know it', 'He was asleep, so he can’t say.'],
          ['The nephew who inherits the house says his uncle “simply fell.”', 'Has a reason to hide it', 'He gains from the death.'],
          ['A child says her mother is “on a long trip,” because she was told so.', 'Believes something false', 'She is honest, but her information is wrong.'],
          ['A reporter describes a private talk between two people who are both dead.', 'Couldn’t know it', 'No one could have told the reporter.'],
          ['The driver leaves out the hour before the crash.', 'Has a reason to hide it', 'What is missing may be the point.']),
      ],
      precheck: ask('Two narrators give different accounts of one event. What should you do first?',
        ['Ask what each one could know and what each one wants', 'That lets you weigh the accounts.'],
        ['Trust the one who speaks last', 'Order doesn’t make an account true.'],
        ['Decide that the author made a mistake', 'Contradictions are usually deliberate.'],
        ['Take the average of the two', 'The truth may be in one, in neither, or in the gap.']),
      checkpoints: [
        ask('The son and the drifter both mention a man slipping away from the house. Why is this weaker evidence than it seems?',
          ['The son is only repeating what his father said, so there is really one witness', 'Two accounts from one source don’t confirm each other.'],
          ['The son was lying to protect his father', 'He believes the story and seems honest.'],
          ['The two accounts disagree about the figure', 'They agree. The problem is where the agreement comes from.'],
          ['The drifter says that he never saw anyone', 'He saw a man and later doubted what he saw.']),
        ask('Julia still speaks of her husband with love. How does this affect the reader?',
          ['The reader knows that he killed her, so her love becomes painful to read', 'The gap between her knowledge and ours creates the effect.'],
          ['It proves that her husband is innocent', 'The drifter’s statement matches hers too closely.'],
          ['It shows that she is lying on purpose', 'She says plainly that she doesn’t know who attacked her.'],
          ['It makes the son’s statement false', 'The son never discusses her feelings after death.']),
      ],
      revisit:
        'For each narrator, ask what they could know and what they want. Honest narrators can be wrong. Notice when two accounts share one source, and name the truth, or the gap, that only the reader can see.',
    },
    {
      id: 'FIG-1.AB–AC',
      ced: 'FIG-1.AB–AC (skill 5.C)',
      title: 'Settings That Become Symbols',
      minutes: 7,
      summary:
        'A setting becomes a symbol when it comes to stand for an emotion, idea or belief. Some settings arrive with a meaning that readers already know, and a story can use that meaning or resist it.',
      body: String.raw`### How a place becomes a symbol
A setting is still a real place in the story. It turns into a **symbol** when the story links it, again and again, to something abstract.

For the boy in "Araby," the bazaar is a building with stalls in it. Long before he sees it, it is more than that:

> The syllables of the word *Araby* were called to me through the silence in which my soul luxuriated and cast an Eastern enchantment over me.

He is in love with a **word**. The bazaar now stands for romance, escape and everything his street is not. That is why its failure hurts so much.

### What he finds
| What Araby stood for | What Araby is |
|---|---|
| Enchantment | A hall with its lights going out |
| Something precious to bring her | Vases and tea sets that he doesn't buy |
| Romance | A shop assistant trading small talk with two men |

He notices "a silence like that which pervades a church after a service." Whatever was holy here is over.

### Settings that come with a meaning
Over time some settings have collected meanings that most readers share.

| Setting | Often suggests |
|---|---|
| **A garden** | Innocence, paradise |
| **A road or river** | A journey, change |
| **A forest at night** | Danger, being lost |
| **Winter** | Death, an ending |

A garden as paradise goes back to Eden in the Bible. "The Garden Party" uses that history. Roses open overnight, "as though they had been visited by archangels." Then Laura leaves the garden and meets death.

### Don't stop at the usual meaning
"Gardens symbolize innocence" is a fact about gardens, not about this story. Ask what **this** story does with it. Mansfield's paradise has servants, a tent and a view of the poor. Its innocence has to be protected from knowing things.`,
      blocks: [
        order('From place to symbol in “Araby”', 'put the boy’s relationship with the bazaar in story order',
          'A girl he adores mentions the bazaar.',
          'The name alone begins to enchant him.',
          'School and home start to look ugly beside it.',
          'He arrives to find most of the stalls closed.',
          'The lights go out, and he sees himself clearly.'),
        sort('Is the setting working as a symbol?', ['A symbol here', 'Only a place so far'],
          ['Each time she is afraid, she dreams of the same frozen lake.', 'A symbol here', 'The lake keeps meeting the same emotion.'],
          ['They stop at a station to change trains.', 'Only a place so far', 'Nothing links it to an idea.'],
          ['The locked garden opens on the day she forgives him.', 'A symbol here', 'The place and the feeling change together.'],
          ['The office is on the fourth floor.', 'Only a place so far', 'This gives a location and no association.']),
      ],
      precheck: ask('When does a setting become a symbol?',
        ['When the story links it to an emotion, an idea or a belief', 'It stays a real place and gains a second meaning.'],
        ['When it is described in detail', 'Detail alone doesn’t create a symbol.'],
        ['When it is a famous place', 'Fame isn’t meaning within the story.'],
        ['When the narrator says “this is a symbol”', 'Stories almost never do that.']),
      checkpoints: [
        ask('What does the bazaar symbolize for the boy before he arrives?',
          ['Romance and escape from an ordinary life', 'The word alone casts “an Eastern enchantment” over him.'],
          ['The money that his family lacks', 'He doesn’t think about the bazaar in terms of wealth.'],
          ['His uncle’s authority', 'His uncle is an obstacle on the way.'],
          ['Nothing, because he has never been there', 'Not having seen it is what lets him imagine so much.']),
        ask('Which sentence uses the traditional meaning of a garden most effectively?',
          ['The Sheridans’ garden looks like paradise, but its innocence lasts only as long as no one mentions the man who died outside it.', 'It takes the shared meaning and shows what this story does with it.'],
          ['Gardens have symbolized innocence since the Bible.', 'True, but it says nothing about the story.'],
          ['The garden symbolizes a garden party.', 'A symbol has to point to something abstract.'],
          ['The garden is a symbol because it has many flowers.', 'Flowers alone don’t make a symbol.']),
      ],
      revisit:
        'A setting is a symbol when the story ties it to something abstract. Know the common meanings (garden, road, forest, winter), but always say what this story does with them.',
    },
    {
      id: 'FIG-1.AD',
      ced: 'FIG-1.AD (skill 5.D)',
      title: 'Motif: A Pattern of Images',
      minutes: 7,
      summary:
        'A motif is a unified pattern of recurring objects or images that emphasizes an important idea across a large part of a text. Track where it appears and how it changes.',
      body: String.raw`### One image is a detail. A pattern is a motif.
A **motif** is an object or image that keeps coming back and always bears on the same important idea.

| Term | What it is |
|---|---|
| **Image** | One detail for the senses |
| **Symbol** | One thing that stands for something more |
| **Motif** | A pattern of images that builds an idea across the text |

### Light and dark in "Araby"
1. The street is "blind," and its houses have "brown imperturbable faces."
2. The girl appears in "the light from the half-opened door."
3. In the dark back room, the boy is "thankful that I could see so little."
4. At the bazaar, "the light was out."
5. He gazes "up into the darkness" and at last sees himself.

Look at the turn. For most of the story, light belongs to the girl, and he **likes** the dark because he can dream in it. At the end the dark shows him the truth. A motif is most useful to you at the point where it changes.

### The hat in "The Garden Party"
The black hat with gold daisies is one object, but it returns at every turning point.

- Her mother puts it on Laura to end the argument.
- Laura sees herself in the mirror and decides to think about the death later.
- Guests praise it.
- In the lane she wishes that it was "another hat."
- To the dead man she says, "Forgive my hat."

By the end, the hat carries the whole idea: comfort, vanity and belonging to one side of the hill.

${steps({
  title: 'Turn a list of images into a point',
  steps: [
    { title: 'Name the pattern', body: 'Mark every place where light or darkness appears in “Araby.” Light belongs to the girl. The boy’s own world is brown and dark.' },
    { title: 'Link it to an idea', body: 'Seeing and not seeing: he prefers what he imagines to what is there.' },
    { title: 'Find the change', body: 'In the last scene the lights go out, and in that darkness he finally sees.' },
    { title: 'Write what the change shows', body: 'The dark that once protected his dream now ends it.' },
  ],
  answer: 'Joyce makes the boy blind in the light and clear-sighted in the dark, so that his loss is also the first time he truly sees.',
})}`,
      blocks: [
        sort('Motif, or a detail that appears once?', ['Part of a motif', 'A single detail'],
          ['Clocks appear in every scene where someone is running out of choices.', 'Part of a motif', 'The object recurs with the same idea.'],
          ['A visitor wears a blue tie.', 'A single detail', 'It appears once and builds nothing.'],
          ['Birds are caged, then sold, then found dead as the marriage fails.', 'Part of a motif', 'The image develops along with the idea.'],
          ['The hero looks out of a window each time he thinks of leaving.', 'Part of a motif', 'The repetition links windows with escape.'],
          ['The soup is cold.', 'A single detail', 'It would need to return and connect to an idea.']),
      ],
      precheck: ask('What makes something a motif?',
        ['It recurs and emphasizes a significant idea', 'Both parts matter: repetition and meaning.'],
        ['It appears once at the climax', 'One appearance isn’t a pattern.'],
        ['It is the moral of the story', 'A motif helps to build an idea, but it is made of images or objects.'],
        ['It is any object in the setting', 'Most objects never become part of a pattern.']),
      checkpoints: [
        ask('Why is the last mention of the hat, “Forgive my hat,” so important?',
          ['It turns an object that meant praise into something Laura is ashamed of', 'The motif has changed, and so has she.'],
          ['It shows that the dead man disliked hats', 'He is dead, and the line is about her feelings.'],
          ['It is the first time the hat appears', 'The hat has returned at every turning point.'],
          ['It proves that she will never wear it again', 'The story doesn’t say so.']),
        ask('Which claim makes the best use of the light and dark motif in “Araby”?',
          ['The boy hides in darkness in order to dream, until darkness itself shows him that he was dreaming.', 'It follows the pattern to the point where it changes.'],
          ['Joyce mentions light and darkness many times.', 'It notices the pattern without giving it meaning.'],
          ['Darkness always means evil.', 'The boy welcomes the dark for most of the story.'],
          ['The story takes place mostly in the evening.', 'This is about the time of day, not about an idea.']),
      ],
      revisit:
        'A motif is a repeated image or object tied to an important idea. List where it appears, name the idea, and write about the place where the pattern changes.',
    },
    {
      id: 'FIG-1.AE–AF',
      ced: 'FIG-1.AE–AF (skills 6.A, 6.C)',
      title: 'Simile and Personification in Prose',
      minutes: 7,
      summary:
        'A simile works through the objects and traits it selects. Giving a person the qualities of an animal, object or idea shows the speaker’s attitude toward that person.',
      body: String.raw`### The same tools you used for poems
Figurative language works in stories just as it does in poems. For a **simile**, ask why the author chose **that** object, out of everything that is similar.

> But my body was like a harp and her words and gestures were like fingers running upon the wires.

| Chosen object | Traits that carry over | What it suggests |
|---|---|---|
| A harp | Beautiful, tuned, silent until touched | He feels deeply but is entirely passive |
| Fingers on the wires | Light, skilled, in control | She controls his feelings, and she doesn't know it |

Try swapping the object. If his body were like a **drum**, the feeling would be loud and rough. The harp also belongs with angels and Ireland, so it keeps his love holy and a little grand.

### When the comparison goes the other way
In Unit 5, personification gave human qualities to things. This unit adds the reverse: a **person** is given the qualities of an animal, an object or an idea. The words show how the speaker **feels about** that person.

| Line | Quality given | Attitude |
|---|---|---|
| "Jose, the butterfly" | Pretty, light, never still | Fond, a little mocking |
| Cook clucked "like an agitated hen" | Fussy, comic | Amused, looking down |
| "a shadow, crab-like, moved across the window" | Strange, sideways, not human | Fear of the poor |

The third one matters most. A person in a cottage is reduced to a creature. That is Laura's view as she hurries past, trained by years of being told to keep away.

### Turned on yourself
In the last line of "Araby," the narrator calls **himself** "a creature driven and derided by vanity." Two moves happen at once. Vanity becomes a person who drives and laughs, and the boy becomes an animal that is driven. He feels contempt, and he is its target.

### Write it up
Name the object, the trait and the attitude. Leave one out, and the sentence only labels.`,
      blocks: [
        sort('What attitude does the comparison show toward the person?', ['Admiration', 'Contempt', 'Fear'],
          ['“She moved through the crowd like a ship under full sail.”', 'Admiration', 'The ship is large, steady and beautiful.'],
          ['“He stuck to his rich aunt like a leech.”', 'Contempt', 'A leech lives by feeding on others.'],
          ['“The landlord’s eyes were two locked doors.”', 'Fear', 'There is no way in and no mercy.'],
          ['“The clerk was a rubber stamp in a suit.”', 'Contempt', 'He is only a tool with no mind of his own.'],
          ['“Her voice was a lamp in that house.”', 'Admiration', 'She gives light to everyone near her.'],
          ['“He came up the stairs like water rising.”', 'Fear', 'Rising water is slow and can’t be stopped.']),
      ],
      precheck: ask('What should you ask first about a simile?',
        ['Why was this object chosen, and which of its traits matter?', 'The meaning depends on what is selected.'],
        ['Does it use “like” or “as”?', 'That identifies a simile but doesn’t explain it.'],
        ['Is it better than a metaphor?', 'Neither one is better. They do different jobs.'],
        ['Did the author use it somewhere else?', 'Start with what it does here.']),
      checkpoints: [
        ask('The boy’s body is “like a harp,” and the girl’s words are “like fingers running upon the wires.” What does the choice of a harp add?',
          ['It makes his feeling beautiful and sensitive but passive, because a harp can’t play itself', 'It connects the traits of the object to the character.'],
          ['It shows that he takes music lessons', 'The harp is a comparison, not something he owns.'],
          ['It shows that the girl is a musician', 'Her words and gestures are compared to fingers.'],
          ['It shows that he is angry with her', 'Nothing about a harp suggests anger here.']),
        ask('Laura sees “a shadow, crab-like” in a cottage window. What does the comparison mainly reveal?',
          ['Her uneasiness, which makes a person seem less than human', 'A nonhuman quality shows the viewer’s attitude.'],
          ['That a crab lives in the cottage', 'The shadow only moves like one.'],
          ['That the person inside is guilty of something', 'We know nothing about the person.'],
          ['Her admiration for the people of the lane', '“Crab-like” is strange and unpleasant.']),
      ],
      revisit:
        'For a simile, name the object, the traits that carry over and what they suggest. When a person is given nonhuman qualities, name the speaker’s attitude toward that person.',
    },
    {
      id: 'LAN-1.D–K, U–V',
      ced: 'LAN-1.D–K, LAN-1.U–V (skills 7.B, 7.C, 7.D)',
      title: 'Revising Your Interpretation',
      minutes: 9,
      summary:
        'If the evidence doesn’t support your thesis, change the thesis. Reading for an argument is a loop, and the detail that doesn’t fit often leads to the more sophisticated claim.',
      body: String.raw`### Your first idea is a draft
You already know the parts of a literary argument: a defensible **thesis**, a **line of reasoning**, and **evidence** with **commentary** that links it to the claim. This unit adds one habit. Test your thesis against the evidence, and **revise it** when the evidence won't go along.

You can work in either direction:

- evidence → pattern → thesis
- thesis → search for evidence → better thesis

### Watch a thesis change
${steps({
  title: 'Revising a thesis on “The Garden Party”',
  steps: [
    { title: 'Start with a first thesis', body: '“Laura is a good person in a heartless family.”' },
    { title: 'Collect what supports it', body: 'She wants to stop the party. She asks, “Mother, isn’t it terribly heartless of us?”' },
    { title: 'Look for what resists it', body: 'She sees the hat in the mirror and puts the death off until “after the party’s over.” She enjoys the afternoon.' },
    { title: 'Decide whether the thesis survives', body: 'It doesn’t. “Good person” can’t explain the hat.' },
    { title: 'Revise it to include both', body: 'Keep her sympathy, and add her wish to belong.' },
  ],
  answer: 'Laura’s sympathy is real, but it gives way as soon as her family’s admiration is at stake, so the story measures how hard it is to keep caring about people your own group ignores.',
})}

### Is the evidence sufficient?
**Quality:** does it bear on this claim? **Quantity:** is there enough of it, from more than one part of the story? One quotation about the hat won't carry a claim about the whole story. Three moments with the hat will.

### Ways to reach for sophistication
| Move | Example |
|---|---|
| **Broader context** | The story shows how class can make a death next door feel far away. |
| **An alternative reading** | Laura calls the scene "marvellous." That may be wisdom, or one more way of not seeing a poor family's grief. |
| **A useful analogy** | She visits death as a tourist visits a country: moved, and able to leave. |

One sentence like this can lead nowhere. The sophistication point rewards an idea that is **part of your argument**, not a closing remark.

### On the exam: Question 2
The prose question gives you a passage and asks how the author uses literary elements to convey something **complex**. The word "complex" invites you to use the detail that doesn't fit.

1. Read once for what happens and once for what changes.
2. Mark two details that pull against each other.
3. Write a thesis that needs both of them.`,
      blocks: [
        sort('First thesis: “The boy in ‘Araby’ is a true romantic hero.” What does each detail do?', ['Supports it', 'Complicates it', 'Doesn’t bear on it'],
          ['He carries her image “even in places the most hostile to romance.”', 'Supports it', 'He protects his feeling as a hero would.'],
          ['He follows her every morning and has hardly ever spoken to her.', 'Complicates it', 'He loves someone he doesn’t know.'],
          ['Mrs Mercer collects used stamps.', 'Doesn’t bear on it', 'It adds to the dull evening but isn’t evidence for this claim.'],
          ['He promises, “I will bring you something.”', 'Supports it', 'He sets himself a quest.'],
          ['He sees himself as “driven and derided by vanity.”', 'Complicates it', 'He himself rejects the heroic reading.']),
        order('Put the revision process in order', 'tap the steps in the order that makes sense',
          'Write a first thesis from what you noticed.',
          'Gather evidence from several parts of the story.',
          'Find a detail that the thesis can’t explain.',
          'Rewrite the thesis so that it explains that detail too.',
          'Check that each paragraph supports the new thesis.'),
      ],
      precheck: ask('You find strong evidence against your thesis. What is the best response?',
        ['Revise the thesis so that it accounts for the evidence', 'An interpretation should grow as you learn more.'],
        ['Leave the evidence out', 'Readers will notice, and the argument stays weak.'],
        ['Quote it without comment', 'Evidence without commentary doesn’t help.'],
        ['Start again with a different story', 'The problem is the claim, not the story.']),
      checkpoints: [
        ask('Which revised thesis best handles both Laura’s sympathy and her delight in the hat?',
          ['Laura’s sympathy is sincere but fragile, because she needs the approval of the people it offends.', 'It explains both details with one idea.'],
          ['Laura is sympathetic, and she also likes hats.', 'It lists two facts without relating them.'],
          ['Laura never felt sympathy at all.', 'This ignores strong evidence.'],
          ['Mansfield uses characterization to show many different things about Laura.', 'It makes no defensible claim.']),
        ask('Which addition would do most to make an essay on “The Garden Party” more sophisticated?',
          ['Considering whether calling the death “marvellous” shows insight or another way of avoiding it, and using that doubt to refine the thesis', 'It weighs an alternative interpretation as part of the argument.'],
          ['Ending with “This is still true in society today.”', 'A general remark at the end doesn’t develop the argument.'],
          ['Using longer words in every sentence', 'Vocabulary alone isn’t sophistication.'],
          ['Adding a paragraph about Mansfield’s childhood', 'Biography doesn’t support a claim about the text.']),
      ],
      revisit:
        'Test your thesis against the detail that doesn’t fit, then rewrite it to explain that detail too. Use enough evidence from more than one place, and make any broader context or alternative reading part of the argument.',
    },
  ],
};

export default pack;
