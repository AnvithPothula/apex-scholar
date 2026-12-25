/**
 * AP English Literature and Composition Unit 5: Poetry II — study pack.
 *
 * Written against the AP English Literature and Composition CED (Unit 5). The
 * CED doesn't number topics, so sections follow the unit's essential knowledge
 * codes: structure (STR-1.U–W), word choice (FIG-1.L–N), imagery (FIG-1.O–Q),
 * metaphor (FIG-1.R–U), personification (FIG-1.V), allusion (FIG-1.W) and
 * literary argument (LAN-1.Q; LAN-1.D–K repeat from earlier units and are only
 * recalled). The CED says the exam doesn't ask students to label rhyme schemes,
 * meters or forms of poetry, and the pack says so.
 *
 * The CED requires no particular poem. Seven public-domain poems carry the
 * unit: Barrett Browning's Sonnet 43 (Gutenberg #2002), Whitman's "When I Heard
 * the Learn'd Astronomer", Dunbar's "We Wear the Mask", Donne's "The Sun
 * Rising", Frost's "Nothing Gold Can Stay" (1923; Wikisource), Dickinson's
 * "Because I could not stop for Death" (1890 text, #12242) and Keats's sonnet
 * on Chapman's Homer (#8209).
 *
 * One new simulation, word-swap-lab, written for this unit. Nothing was adapted
 * from the textbooks in the textbook map.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });

const pack = {
  slug: 'ap-english-literature-and-composition/unit-5',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 5: Poetry II',
  examWeight: '36–45% of the multiple-choice section, together with Units 2 and 8',
  intro:
    'Unit 2 taught you to notice what a poem does. This unit asks what those choices mean: why a poet keeps a pattern or drops it, ' +
    'why one word and not its neighbor, and what a comparison carries across. You will read seven short poems closely. ' +
    'Read each one twice before you go on, and out loud if you can.',
  sections: [
    {
      id: 'STR-1.U–W',
      ced: 'STR-1.U–W (skill 3.C)',
      title: 'Closed and Open Forms',
      minutes: 9,
      summary:
        'Closed forms follow a predictable pattern of lines, stanzas, meter and rhyme. Open forms don’t, but they still have structure. In both, ask how the arrangement connects ideas.',
      body: String.raw`### Closed form
A **closed form** has predictable patterns in its lines, stanzas, meter and rhyme. A **sonnet** is one example. Here is Elizabeth Barrett Browning's Sonnet 43 (1850):

> How do I love thee? Let me count the ways.  
> I love thee to the depth and breadth and height  
> My soul can reach, when feeling out of sight  
> For the ends of Being and ideal Grace.  
> I love thee to the level of everyday's  
> Most quiet need, by sun and candle-light.  
> I love thee freely, as men strive for Right;  
> I love thee purely, as they turn from Praise.  
> I love thee with the passion put to use  
> In my old griefs, and with my childhood's faith.  
> I love thee with a love I seemed to lose  
> With my lost saints,—I love thee with the breath,  
> Smiles, tears, of all my life!—and, if God choose,  
> I shall but love thee better after death.

**What does the pattern do?**
- Lines 1–8 measure love with **large ideas**: Being, Grace, Right, Praise.
- Lines 9–14 turn to the speaker's **own past**: griefs, childhood, lost saints.
- The strict form holds a feeling that wants to be endless. The speaker *counts* something that can't be counted.

### Open form
An **open form** doesn't follow an expected pattern, but it still has a structure. Here is Walt Whitman's "When I Heard the Learn'd Astronomer" (1865):

> When I heard the learn'd astronomer,  
> When the proofs, the figures, were ranged in columns before me,  
> When I sitting heard the astronomer where he lectured with much applause in the lecture-room,  
> How soon unaccountable I became tired and sick,  
> Till rising and gliding out I wander'd off by myself,  
> In the mystical moist night-air, and from time to time,  
> Look'd up in perfect silence at the stars.

There is no rhyme, but look at the shape:
- Lines 1–3 begin with **"When"** and get **longer**. They pile up like the lecture.
- Line 4 breaks the pattern, and the speaker leaves.
- Line 7 is **short and even**. The poem goes quiet when the speaker does.

### Structures work together
In Whitman, repetition, line length and contrast all point to one idea: a crowded room against an open sky. Good analysis **combines** them.

### What the exam doesn't ask
You won't have to name a rhyme scheme, a meter or a form. You do have to explain what the pattern **does**.`,
      blocks: [
        sort('Which poem does this describe?', ['Sonnet 43', 'Learn’d Astronomer', 'Both'],
          ['Fourteen lines with regular rhyme', 'Sonnet 43', 'Its form is closed.'],
          ['Lines of very different lengths', 'Learn’d Astronomer', 'The third line is the longest, and the last is short.'],
          ['Repeated words at the start of lines', 'Both', '“I love thee” in one and “When” in the other.'],
          ['A turn from one kind of idea to another', 'Both', 'One turns to the past, and the other turns to the night outside.'],
          ['No regular rhyme', 'Learn’d Astronomer', 'It is an open form.']),
      ],
      precheck: ask('What is true of a poem in open form?',
        ['It has structure, but not a predictable pattern', 'Line length, repetition and contrast can still shape it.'],
        ['It has no structure at all', 'Every poem is arranged in some way.'],
        ['It must rhyme', 'Regular rhyme is a feature of many closed forms.'],
        ['It always has fourteen lines', 'That describes a sonnet.']),
      checkpoints: [
        ask('In Whitman’s poem, why do the first three lines keep growing longer?',
          ['They let the reader feel the lecture pile up before the speaker leaves', 'The form creates the tiredness that line 4 names.'],
          ['They prove that the speaker loves astronomy lectures', 'He becomes “tired and sick.”'],
          ['They follow the rules of a sonnet', 'The poem is in open form.'],
          ['They show that the astronomer is wrong', 'The poem never says that his facts are false.']),
        ask('Which sentence best explains the function of structure in Sonnet 43?',
          ['The strict form contains a love that the speaker says has no limits, so the poem itself strains to count it', 'It connects the form with an idea.'],
          ['The poem has fourteen lines and a rhyme scheme', 'It only describes the form.'],
          ['The poem is a sonnet, which is a closed form', 'This gives a label without a function.'],
          ['The poet uses structure to make the poem flow', '“Flow” is vague and could fit any poem.']),
      ],
      revisit:
        'Closed: predictable lines, stanzas, meter, rhyme. Open: no expected pattern, but still structured. Never stop at the label. Say how the pattern, or a break in it, connects ideas.',
    },
    {
      id: 'FIG-1.L–N',
      ced: 'FIG-1.L–N (skills 5.A, 5.B)',
      title: 'Exact Words: Connotation, Modifiers and Exaggeration',
      minutes: 9,
      summary:
        'A word’s associations and second meanings add nuance. Adjectives and adverbs guide our reaction. Hyperbole and understatement point at a trait by making it too big or too small.',
      body: String.raw`### The poem
Paul Laurence Dunbar was the son of parents who had been enslaved. He published "We Wear the Mask" in the 1890s:

> We wear the mask that grins and lies,  
> It hides our cheeks and shades our eyes,—  
> This debt we pay to human guile;  
> With torn and bleeding hearts we smile,  
> And mouth with myriad subtleties.
>
> Why should the world be over-wise,  
> In counting all our tears and sighs?  
> Nay, let them only see us, while  
> We wear the mask.
>
> We smile, but, O great Christ, our cries  
> To thee from tortured souls arise.  
> We sing, but oh the clay is vile  
> Beneath our feet, and long the mile;  
> But let the world dream otherwise,  
> We wear the mask!

**Vocabulary:** *guile* = cunning, deceit; *myriad* = countless; *vile* = disgusting.

### Connotation and second meanings
A **connotation** is what a word suggests beyond its dictionary meaning.
- **"grins"** isn't "smiles." A grin can be fixed, wide and false.
- **"lies"** has **two meanings** that both fit: the mask *deceives*, and it *lies over* a face.

A word with several meanings adds **complexity**, because the line can say two things at once.

### Modifiers
Adjectives and adverbs **qualify** what they describe. "Hearts" is neutral. "**Torn and bleeding** hearts" makes the pain physical, and it stands in the same line as "we smile."

### Hyperbole and understatement
| | What it does | Example |
|---|---|---|
| **Hyperbole** | **Exaggerates** | Donne tells the sun he could "eclipse and cloud" its beams "with a wink" |
| **Understatement** | **Minimizes** | Dickinson calls a grave "a swelling of the ground" |

Both focus attention on a trait and show a **perspective**. Donne's boast shows a lover who feels more powerful than the sun. Dickinson's quiet phrase shows a speaker who is calm about death.

### How to write about a word
Name the word, name what it **suggests**, and connect it with an idea:

*By choosing "grins" over "smiles," Dunbar makes the cheerful face seem fixed in place, as if joy were part of a uniform.*`,
      blocks: [
        { type: 'sim', sim: 'word-swap-lab', props: {} },
        sort('Hyperbole, understatement or neither?', ['Hyperbole', 'Understatement', 'Neither'],
          ['“I could eclipse and cloud them with a wink” (Donne, to the sun)', 'Hyperbole', 'Closing one’s eyes doesn’t dim the sun.'],
          ['A grave called “a swelling of the ground” (Dickinson)', 'Understatement', 'It makes a grave sound small and harmless.'],
          ['“She’s all states, and all princes I” (Donne)', 'Hyperbole', 'He turns two lovers into the whole world.'],
          ['“I wander’d off by myself” (Whitman)', 'Neither', 'It is a plain statement of what he did.'],
          ['A hurricane described as “a bit of wind”', 'Understatement', 'It makes a huge storm sound small.']),
      ],
      precheck: ask('What is the connotation of a word?',
        ['What it suggests beyond its basic meaning', '“Grin” and “smile” name similar things but suggest different ones.'],
        ['Its dictionary definition', 'That is its denotation.'],
        ['Its number of syllables', 'That is about sound.'],
        ['The first word it refers back to', 'That is an antecedent.']),
      checkpoints: [
        ask('Why is the double meaning of “lies” useful in line 1?',
          ['It lets the mask both cover the face and deceive the viewer', 'Both meanings fit the poem’s idea at once.'],
          ['It shows that the speaker is resting', 'Rest isn’t suggested anywhere in the line.'],
          ['It proves the poem is a joke', 'The tone is painful.'],
          ['It makes the line rhyme and has no other effect', 'It rhymes, but the meaning matters too.']),
        ask('What is the effect of understatement when Dickinson describes the grave as a house?',
          ['It gives a frightening place a quiet, ordinary look, which shows the speaker’s calm', 'The small words reveal her perspective.'],
          ['It shows that she doesn’t know what a grave is', 'She describes it carefully.'],
          ['It exaggerates the size of the grave', 'That would be hyperbole.'],
          ['It makes the reader laugh at death', 'The tone is calm and not comic.']),
      ],
      revisit:
        'Ask why this word and not its neighbor. Connotations and double meanings add complexity. Modifiers steer our reaction. Hyperbole enlarges, understatement shrinks, and both reveal a perspective.',
    },
    {
      id: 'FIG-1.O–Q',
      ced: 'FIG-1.O–Q (skill 5.D)',
      title: 'Images and Imagery',
      minutes: 7,
      summary:
        'An image appeals to a sense. It can be literal, or it can stand for something else. A group of images across a poem is imagery, and the group carries an idea.',
      body: String.raw`### Image and imagery
An **image** is a detail that you can see, hear, smell, taste or feel. **Imagery** is a **collection** of images. Look for what the images have **in common**.

### Two sets of images in one poem
In "When I Heard the Learn'd Astronomer," almost every image belongs to one of two places:

| Indoors | Outdoors |
|---|---|
| "figures...ranged in columns" | "mystical moist night-air" |
| "much applause" | "perfect silence" |
| "sitting" | "gliding out" |

Inside, there are numbers, noise and stillness. Outside, there is air you can **feel**, silence and movement. The poem never says "experience teaches more than facts." The **imagery** says it.

### The words that make an image
Adjectives and adverbs do much of the work. Take "moist" away from "moist night-air," and you lose the feeling of it on your skin.

### Literal and figurative images
- A **literal** image is really there in the scene. Whitman's stars are real stars.
- A **figurative** image is a comparison. Dunbar's mask isn't on anyone's face. It **represents** a way of acting.

Many images are **both**. In Dickinson's poem, the carriage passes a real sunset, and the sunset also suggests the end of a life:

> We passed the school where children played,  
> Their lessons scarcely done;  
> We passed the fields of gazing grain,  
> We passed the setting sun.

School, ripe grain, sunset: **childhood, maturity, old age**. Three ordinary images together become a whole life.

### Three questions
1. Which **sense** does the image use?
2. What do people **associate** with it?
3. Which other images does it **belong with**?`,
      blocks: [
        sort('Which sense does the image use most?', ['Sight', 'Hearing', 'Touch'],
          ['“the mystical moist night-air”', 'Touch', '“Moist” is something you feel.'],
          ['“much applause in the lecture-room”', 'Hearing', 'You hear the clapping.'],
          ['“the fields of gazing grain”', 'Sight', 'You picture the field.'],
          ['“in perfect silence”', 'Hearing', 'Silence is an image of sound.'],
          ['“ranged in columns before me”', 'Sight', 'He sees rows of figures.']),
        order('Put Dickinson’s images in the order of a life', 'tap them from the beginning of life to its end', 'Children playing at school', 'Fields of ripe grain', 'The setting sun', 'A house in the ground'),
      ],
      precheck: ask('What is imagery?',
        ['A group of sensory details that work together', 'One image is a detail. Imagery is the pattern.'],
        ['Any sentence with an adjective', 'Not every adjective appeals to a sense.'],
        ['A picture printed beside a poem', 'The images are in the words.'],
        ['A reference to a famous story', 'That is an allusion.']),
      checkpoints: [
        ask('What idea does the contrast between Whitman’s indoor and outdoor images develop?',
          ['That direct experience can give something an explanation can’t', 'Quiet, air and stars replace columns and applause.'],
          ['That astronomers don’t tell the truth', 'The poem doesn’t question the facts.'],
          ['That night is more dangerous than day', 'The night is calm and “mystical.”'],
          ['That lectures should be louder', 'The speaker leaves the noise.']),
        ask('How is “the setting sun” both literal and figurative in Dickinson’s poem?',
          ['The carriage passes a sunset, and the sunset suggests the end of life', 'It is part of the scene and also stands for something.'],
          ['It is a real sun and also a real person', 'It isn’t a person in this poem.'],
          ['It is literal in one stanza and missing from the poem', 'It appears once, with both meanings.'],
          ['It is only decoration', 'It completes a pattern of life’s stages.']),
      ],
      revisit:
        'Image: a sensory detail. Imagery: a group of them. Find the sense, the association and the pattern. Images can be literal, figurative or both, like Dickinson’s school, grain and setting sun.',
    },
    {
      id: 'FIG-1.R–S',
      ced: 'FIG-1.R–S (skill 6.B)',
      title: 'What a Metaphor Carries Across',
      minutes: 7,
      summary:
        'A metaphor isn’t only about two objects. It picks out particular traits of one and moves them to the other. Those traits reveal a perspective.',
      body: String.raw`### Traits, not just objects
A metaphor has a **main subject** (what the poem is about) and a **comparison subject** (what it is compared to). The question to ask is: **which traits move across?**

Take Donne's line to the sun, about the woman he loves and himself:

> She's all states, and all princes I;  
> Nothing else is;  
> Princes do but play us; compared to this,  
> All honour's mimic, all wealth alchemy.

He says she is **all states** (all countries). Which traits of a country does he want?

| Trait of a country | Does it cross over? |
|---|---|
| It is large and complete | **Yes** |
| It has riches | **Yes** |
| It can be ruled | **Perhaps**, and this may trouble us |
| It has rivers and roads | **No** |

The third row matters. If he is "all princes" and she is "all states," then he **rules** her. The metaphor praises her and also shows who holds power in his mind. That is a **perspective**.

### From trait to meaning
1. Name both subjects.
2. List traits of the comparison subject.
3. Choose the ones the **context** supports.
4. Say what attitude they show.

${steps({
        title: 'Work through it: “all wealth alchemy.” Alchemists claimed to turn cheap metal into gold.',
        steps: [
          { title: 'Main subject', body: 'The world’s wealth.' },
          { title: 'Comparison subject', body: 'Alchemy, a practice many people thought was a fraud.' },
          { title: 'Traits that cross over', body: 'It looks like gold but is false. It promises value and doesn’t deliver it.' },
          { title: 'Perspective', body: 'Next to this love, real riches are fake.' },
        ],
        answer: 'The metaphor reverses the usual order: love is real, and money is the illusion.',
      })}

### A common mistake
"Donne compares his lover to countries" is only a **description**. Add the trait and the attitude: "Donne makes his lover *all states* to claim that nothing worth having lies outside the room."`,
      blocks: [
        sort('Dunbar compares hidden pain to wearing a mask. Which traits cross over?', ['Crosses over', 'Does not'],
          ['It hides what is underneath', 'Crosses over', '“It hides our cheeks and shades our eyes.”'],
          ['It shows one fixed expression', 'Crosses over', 'The grin never changes.'],
          ['It is worn for other people to see', 'Crosses over', '“Let them only see us, while / We wear the mask.”'],
          ['It is made of paper or wood', 'Does not', 'The poem says nothing about materials.'],
          ['It is worn at parties for fun', 'Does not', '“Torn and bleeding hearts” rule out fun.']),
      ],
      precheck: ask('What should you look for in a metaphor?',
        ['The traits that move from one subject to the other', 'They carry the meaning.'],
        ['The words “like” or “as”', 'Those signal a simile.'],
        ['Two subjects that are the same in every way', 'Only some traits cross over.'],
        ['The longest word in the line', 'Length has nothing to do with it.']),
      checkpoints: [
        ask('Which sentence analyzes “She’s all states, and all princes I” best?',
          ['By making her the land and himself its ruler, the speaker praises her and also claims her', 'It names traits and the attitude they show.'],
          ['The speaker uses a metaphor about states and princes', 'This only labels the device.'],
          ['The speaker is a prince who rules many states', 'This reads the line literally.'],
          ['The speaker likes geography', 'This misses the point of the comparison.']),
        ask('A poem calls memory “an attic.” The lines around it mention dust, boxes and a locked door. Which trait most likely crosses over?',
          ['Things are stored there, forgotten and hard to reach', 'The context supports storage, neglect and difficulty.'],
          ['It is at the top of a house', 'The height isn’t developed by the details.'],
          ['It is hot in summer', 'Nothing in the context suggests heat.'],
          ['It is easy to walk into', 'The door is locked.']),
      ],
      revisit:
        'Main subject + comparison subject + the traits that cross over. Let the context choose the traits. Then name the attitude they show. Describing the comparison isn’t analysis yet.',
    },
    {
      id: 'FIG-1.T–U',
      ced: 'FIG-1.T–U (skill 6.B)',
      title: 'Extended Metaphor',
      minutes: 8,
      summary:
        'An extended metaphor continues through part or all of a text and grows through new details. What it means depends on what is happening in the poem.',
      body: String.raw`### A comparison that keeps going
A metaphor is **extended** when the comparison **persists** and the poet adds **details, similes and images** to it.

John Keats wrote "On First Looking into Chapman's Homer" in 1816, after a friend showed him George Chapman's old English translation of Homer:

> Much have I traveled in the realms of gold,  
> And many goodly states and kingdoms seen;  
> Round many western islands have I been  
> Which bards in fealty to Apollo hold.  
> Oft of one wide expanse had I been told  
> That deep-brow'd Homer ruled as his demesne;  
> Yet did I never breathe its pure serene  
> Till I heard Chapman speak out loud and bold:  
> Then felt I like some watcher of the skies  
> When a new planet swims into his ken;  
> Or like stout Cortez when with eagle eyes  
> He star'd at the Pacific—and all his men  
> Look'd at each other with a wild surmise—  
> Silent, upon a peak in Darien.

**Vocabulary:** *bards* = poets; *fealty* = loyalty to a lord; *demesne* = land that a lord owns; *serene* = clear air; *ken* = view; *surmise* = guess, wonder.

### Follow the comparison
**Reading is travel.**

| In the poem | It means |
|---|---|
| "realms of gold" | Great books |
| "western islands" | Works by different poets |
| Homer's "demesne" | Homer's poems |
| breathing its air | Reading them at last |

In line 9 the metaphor **grows**. The traveler becomes an astronomer and then an explorer. Travel to known places turns into **discovery**.

### Context decides the meaning
The same comparison can mean different things. In Keats, a voyage means wonder. In a poem about war or exile, a voyage could mean loss. Ask **what is happening in this poem** before you decide what crosses over.

### Dunbar again
"We Wear the Mask" is an extended metaphor too. Lines 1–2 build the mask (cheeks, eyes, grin). Each stanza ends by returning to it. The last time, there is an **exclamation point**: the same words now sound like a cry, or like defiance.

### How to track one
Underline every word that belongs to the comparison. If the words run through several lines and **build** on each other, it is extended.`,
      blocks: [
        order('Follow Keats’s metaphor', 'tap the stages in the order of the poem', 'He has traveled in many golden kingdoms', 'He has heard of the wide land that Homer rules', 'Chapman’s voice lets him breathe its air', 'He feels like an astronomer who sees a new planet', 'He feels like an explorer who sees a new ocean'),
        sort('Which words belong to the travel metaphor?', ['Travel', 'Not travel'],
          ['“realms”', 'Travel', 'Realms are lands to visit.'],
          ['“kingdoms seen”', 'Travel', 'He speaks as someone who has been there.'],
          ['“Round many western islands”', 'Travel', 'He sails around them.'],
          ['“speak out loud and bold”', 'Not travel', 'This describes Chapman’s voice.'],
          ['“upon a peak in Darien”', 'Travel', 'The explorers stand on a mountain.']),
      ],
      precheck: ask('What makes a metaphor extended?',
        ['It continues and grows through added details', 'It lasts through several lines or a whole poem.'],
        ['It uses a very long word', 'Word length doesn’t matter.'],
        ['It compares more than two people', 'The number of people isn’t the point.'],
        ['It appears in the title', 'It has to be developed in the text.']),
      checkpoints: [
        ask('What change does line 9 (“Then felt I like...”) bring to Keats’s metaphor?',
          ['Visiting places that are already known becomes discovering something new', 'The planet and the ocean are both first sights.'],
          ['The poem stops being about reading', 'The discoveries still describe reading Homer.'],
          ['The speaker decides to become an astronomer', 'It is a simile and not a plan.'],
          ['The speaker is tired of travel', 'The tone is full of wonder.']),
        ask('Why does Dunbar end with “We wear the mask!”?',
          ['The repeated line now carries the pain that the poem has shown under it', 'The words are the same, but the reader knows what they cost.'],
          ['The speaker has taken the mask off', 'The present tense says that the mask stays on.'],
          ['The speaker has forgotten the earlier stanzas', 'The repetition is a choice.'],
          ['The mask has become comfortable', '“Tortured souls” says the opposite.']),
      ],
      revisit:
        'Extended metaphor: the comparison continues and gains details. Track every word that belongs to it, and mark where it grows or turns. The context decides which traits matter.',
    },
    {
      id: 'FIG-1.V',
      ced: 'FIG-1.V (skill 6.C)',
      title: 'Personification',
      minutes: 7,
      summary:
        'Personification gives a human trait to something that isn’t human. It characterizes that thing, so analyze it the way you would analyze a character.',
      body: String.raw`### What it does
**Personification** gives a **human trait** to an object, an animal, a thing or an idea. It turns that thing into a kind of **character**. So ask the questions you ask about characters: how does it act, and how does the speaker treat it?

### Death as a gentleman
This is how Emily Dickinson's poem begins and ends, as first printed in 1890:

> Because I could not stop for Death,  
> He kindly stopped for me;  
> The carriage held but just ourselves  
> And Immortality.
>
> We slowly drove, he knew no haste,  
> And I had put away  
> My labor, and my leisure too,  
> For his civility.

> Since then 't is centuries; but each  
> Feels shorter than the day  
> I first surmised the horses' heads  
> Were toward eternity.

| Death... | Human trait |
|---|---|
| "kindly stopped" | Thoughtful |
| "knew no haste" | Patient |
| shows "civility" | Polite |

Death isn't a monster. He is a caller who takes the speaker for a drive. But she never **agreed** to go, and she gave up her work and her free time. Politeness can hide power. A strong essay notices **both**.

### The sun as a nuisance
Donne's speaker is angry at the morning:

> Busy old fool, unruly Sun,  
> Why dost thou thus,  
> Through windows, and through curtains, call on us?

The sun is a rude visitor, and later a "saucy pedantic wretch." By the end he has turned it into an old servant: "Thine age asks ease." The **changing** personification shows the speaker's growing confidence.

### Personification or metaphor?
Personification **is** a comparison, but the comparison subject is always a **human being**. "The sun is a coin" is a metaphor. "The sun spies on us" is personification.

### Small cases count
Dickinson's "**gazing** grain" is one word. It makes the field **watch** the carriage pass, and the whole scene becomes a little strange.`,
      blocks: [
        sort('Personification or not?', ['Personification', 'Not personification'],
          ['“He kindly stopped for me” (Death)', 'Personification', 'Kindness is a human trait.'],
          ['“the fields of gazing grain”', 'Personification', 'Grain can’t look at anyone.'],
          ['“realms of gold” for books', 'Not personification', 'It compares books to lands.'],
          ['“Thine age asks ease” (to the sun)', 'Personification', 'The sun is treated as an old man.'],
          ['“the proofs, the figures, were ranged in columns”', 'Not personification', 'This describes a lecture literally.'],
          ['“the mask that grins and lies”', 'Personification', 'The mask itself seems to deceive.']),
      ],
      precheck: ask('Which line uses personification?',
        ['The wind argued with the shutters all night', 'Arguing is something that people do.'],
        ['The wind was as cold as iron', 'This is a simile about an object.'],
        ['The wind blew at forty miles an hour', 'This is literal.'],
        ['The wind was a river of ice', 'This is a metaphor with a thing, not a person.']),
      checkpoints: [
        ask('What does Death’s “civility” add to the poem?',
          ['It makes death seem gentle and also hard to refuse', 'Good manners leave the speaker no reason to resist.'],
          ['It shows that Death is afraid of the speaker', 'He is calm and in control.'],
          ['It proves that the speaker is dreaming', 'The poem doesn’t say so.'],
          ['It makes Death seem violent', 'He drives slowly and politely.']),
        ask('How does Donne’s personification of the sun change?',
          ['From a rude intruder to an old servant who should rest by warming the lovers', 'The speaker moves from anger to command.'],
          ['From a friend to an enemy', 'He starts with insults.'],
          ['From a king to a god', 'The sun loses rank in the poem.'],
          ['It doesn’t change', 'Compare “unruly Sun” with “Thine age asks ease.”']),
      ],
      revisit:
        'Personification gives human traits to the nonhuman and so characterizes it. Treat it as a character: traits, actions, relationship to the speaker. Watch for changes, and for tension between manners and power.',
    },
    {
      id: 'FIG-1.W',
      ced: 'FIG-1.W (skill 6.D)',
      title: 'Allusion',
      minutes: 7,
      summary:
        'An allusion points to a story, artwork, person, place or event outside the text. It brings that thing’s associations into the poem.',
      body: String.raw`### Eight lines, one large story
Robert Frost published "Nothing Gold Can Stay" in 1923:

> Nature's first green is gold,  
> Her hardest hue to hold.  
> Her early leaf's a flower;  
> But only so an hour.  
> Then leaf subsides to leaf.  
> So Eden sank to grief,  
> So dawn goes down to day.  
> Nothing gold can stay.

**"Eden"** is an **allusion** to the garden in the Bible where the first humans lived in innocence until they disobeyed God and had to leave.

One word does a lot here:
- It makes the poem **bigger**. A leaf losing its color stands beside the loss of paradise.
- It adds **feeling**. "Grief" turns a change of season into a sorrow that every human shares.
- It joins a **pattern**: leaf, Eden, dawn. Each beautiful beginning goes down: "subsides," "sank," "goes down."

### What an allusion can refer to
| Source | Example |
|---|---|
| **Myth or sacred text** | Eden; Apollo in Keats's sonnet |
| **Other literature** | Homer in Keats's sonnet |
| **Art or music** | A famous painting or song |
| **People, places, events** | Cortez and Darien in Keats |

### Explain the function
Don't stop at "this is an allusion to the Bible." Ask:
1. What is the **original** story or person?
2. Which **associations** come with it?
3. What do they **add** right here?

### Keats's famous mistake
The first European to see the Pacific from Darien, in Panama, was **Balboa** and not Cortez. The error doesn't break the poem. What Keats needs is the **association**: silence and wonder in front of something enormous. On the exam, write about what the allusion **does**.

### If you don't recognize it
Use the context. Even without the story of Eden, "sank to grief" tells you that something good was lost. A footnote often helps, so **read the footnotes**.`,
      blocks: [
        sort('What kind of source is it?', ['Myth or sacred text', 'Literature', 'History or place'],
          ['Eden, in Frost', 'Myth or sacred text', 'It comes from the Bible.'],
          ['Apollo, in Keats', 'Myth or sacred text', 'He is the Greek god of poetry and music.'],
          ['Homer, in Keats', 'Literature', 'He is the poet of the Iliad and the Odyssey.'],
          ['Darien, in Keats', 'History or place', 'It is a region of Panama.'],
          ['“O great Christ,” in Dunbar', 'Myth or sacred text', 'The speaker calls on a figure from the Bible.']),
      ],
      precheck: ask('What is an allusion?',
        ['A reference to something outside the text', 'It brings in associations from another story, person or place.'],
        ['A false impression', 'That is an illusion.'],
        ['A comparison with “like” or “as”', 'That is a simile.'],
        ['A repeated beginning sound', 'That is alliteration.']),
      checkpoints: [
        ask('What does the allusion to Eden add to Frost’s poem?',
          ['It links a small loss in nature with humanity’s loss of innocence', 'The leaf becomes part of a very old story.'],
          ['It shows that the poem is set in a garden', 'The poem describes nature in general.'],
          ['It promises that spring will return', 'The last line says that nothing gold can stay.'],
          ['It proves that Frost was writing a sermon', 'An allusion doesn’t make a poem a sermon.']),
        ask('Which sentence explains the function of an allusion?',
          ['By naming Eden, Frost makes an ordinary leaf carry the weight of a fall from paradise', 'It names the association and its effect.'],
          ['Frost uses an allusion in line 6', 'This only finds it.'],
          ['Eden is a garden in the Bible', 'This identifies the source but not the function.'],
          ['Allusions make poems harder to read', 'This isn’t about the poem.']),
      ],
      revisit:
        'Allusion: a reference to myth, scripture, literature, art, people, places or events. Source, associations, effect. Eden makes a leaf’s fading part of the human story. Use footnotes and context.',
    },
    {
      id: 'LAN-1.Q',
      ced: 'LAN-1.D–K, LAN-1.Q (skills 7.B–7.E)',
      title: 'Writing about a Poem: Thesis and Transitions',
      minutes: 8,
      summary:
        'There is no single correct reading of a poem, but every reading needs proof. Transitions show how one idea leads to the next, and they carry your line of reasoning.',
      body: String.raw`### More than one reading can be right
Is Dickinson's Death kind or controlling? Both readings can be **defended**. A reading is strong when:
- it explains **many** details, not one;
- it doesn't ignore details that **disagree** with it.

### A thesis for a poem
- **Too thin:** *Dickinson uses personification to talk about death.*
- **Better:** *Dickinson presents Death as a polite gentleman.*
- **Strong:** *By making Death a polite caller, Dickinson shows how easily a person can be led away by something that never seems like a threat.*

The strong thesis gives an **interpretation**. It may preview your reasoning, but it doesn't have to list devices.

### Transitions show relationships
A **transition** can be a word, a phrase, a clause, a sentence or a whole paragraph. Choose it by the **relationship** you mean:

| Relationship | Try |
|---|---|
| **Adds** a similar point | *similarly, in the same way* |
| **Contrasts** | *yet, however, by contrast* |
| **Shows a result** | *so, as a result, for this reason* |
| **Moves forward** | *by the final stanza, once...* |

"Also," "next" and "another example" only say that more is coming. They hide your reasoning.

### Link ideas, not just paragraphs
The strongest transitions repeat the **last idea** and turn it:

*This politeness, **however**, has a price: the speaker puts away both her "labor" and her "leisure."*

"This politeness" looks **back**. "Has a price" looks **forward**.

${steps({
        title: 'Plan an essay: how does Dickinson use poetic elements to show a complex attitude toward death?',
        steps: [
          { title: 'Find the complexity', body: 'Death is gentle, **and** the speaker has no choice.' },
          { title: 'Thesis', body: 'By making Death a polite caller, Dickinson shows how easily a person can be led away by something that never seems like a threat.' },
          { title: 'Claim 1', body: 'Death’s manners make the journey seem safe: “kindly,” “civility.”' },
          { title: 'Transition and claim 2', body: '**Yet** the scenes they pass move from school to sunset, so the calm ride is also a life running out.' },
          { title: 'Transition and claim 3', body: '**Only at the end** does she name the destination, “toward eternity,” when it is too late to turn back.' },
        ],
        answer: 'Safe, then uneasy, then too late: each transition carries one step of the argument.',
      })}

### On the exam
**Free-response question 1** gives you a poem and asks how the poet's choices convey something **complex**. Spend a few minutes reading and marking before you write.`,
      blocks: [
        sort('Which relationship does the transition show?', ['Adds', 'Contrasts', 'Shows a result'],
          ['Similarly, the final stanza repeats the word', 'Adds', 'It gives a second point of the same kind.'],
          ['Yet the calm tone hides a loss of control', 'Contrasts', 'It turns against the point before it.'],
          ['For this reason, the last line sounds like a cry', 'Shows a result', 'It follows from the point before it.'],
          ['By contrast, the night outside is silent', 'Contrasts', 'It sets two scenes against each other.'],
          ['In the same way, the grain watches them pass', 'Adds', 'It adds a matching detail.']),
      ],
      precheck: ask('What makes an interpretation of a poem strong?',
        ['It explains many details of the poem with evidence', 'More than one strong reading is possible.'],
        ['It matches the one correct answer', 'Poems don’t have a single correct reading.'],
        ['It names the most devices', 'A list isn’t an interpretation.'],
        ['It agrees with the poet’s biography', 'The evidence should come from the text.']),
      checkpoints: [
        ask('Which transition best links these ideas? “Whitman’s lecture hall is loud and crowded. ___, the night outside asks nothing of the speaker.”',
          ['By contrast', 'The two places are opposites.'],
          ['Similarly', 'The two places aren’t alike.'],
          ['As a result', 'The night doesn’t happen because of the lecture.'],
          ['In addition', 'This hides the contrast.']),
        ask('Which is the strongest thesis for “We Wear the Mask”?',
          ['Through a mask that must never slip, Dunbar shows that hiding pain protects people and also wounds them', 'It interprets the poem and names a tension.'],
          ['Dunbar uses metaphor, diction and repetition', 'It lists devices without an interpretation.'],
          ['“We Wear the Mask” is about people who wear a mask', 'It repeats the title.'],
          ['Masks are used in many cultures', 'It isn’t about the poem.']),
      ],
      revisit:
        'Several readings can be defended, so prove yours and face the details that disagree. A thesis interprets. Transitions name relationships: adds, contrasts, results. Look back and forward in one sentence.',
    },
  ],
};

export default pack;
