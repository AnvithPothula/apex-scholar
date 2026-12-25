/**
 * AP English Literature and Composition Unit 2: Poetry I — study pack.
 *
 * Written against the AP English Literature and Composition CED effective
 * Fall 2024. The CED doesn't number topics, so sections follow Unit 2's
 * essential knowledge codes: character (CHR-1.E), lines and stanzas
 * (STR-1.D–F), contrasts and shifts (STR-1.G–J), word choice (FIG-1.A–D),
 * simile and metaphor (FIG-1.E–K) and claim and evidence (LAN-1.A–C).
 * Examples are public-domain poems: Browning's "My Last Duchess" (1842),
 * Williams's "The Red Wheelbarrow" (1923), Shakespeare's Sonnets 18 and 130
 * (1609), plus short lines from Burns, Dickinson, Wordsworth, Coleridge,
 * Frost (1923) and Romeo and Juliet.
 *
 * Two new simulations: line-break-lab (re-break "The Red Wheelbarrow") and
 * shift-finder (find the turn in Sonnets 18 and 130). Two sorts (simile,
 * metaphor or literal; claim or not) and a worked claim paragraph.
 *
 * The textbook map lists Dan McCreary's English Language Arts book as strong
 * for this course; its figurative-language MicroSim is a nine-figure overview
 * wider than this unit's simile and metaphor, so nothing was adapted and it
 * isn't credited.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-english-literature-and-composition/unit-2',
  subject: 'AP English Literature and Composition',
  unit: 'Unit 2: Poetry I',
  examWeight: '36–45% of the multiple-choice section, together with Units 5 and 8',
  intro:
    'How poems work on the page: what a speaker\'s own words reveal about them, how line and stanza breaks build and connect ' +
    'ideas, where a poem turns and what contrast the turn creates, how small word choices steer meaning, how similes and ' +
    'metaphors transfer traits, and how to turn what you notice into a claim you can defend with evidence.',
  sections: [
    {
      id: 'CHR-1.E',
      ced: 'CHR-1.E (skill 1.A)',
      title: 'Speakers and Characters in Poems',
      minutes: 6,
      summary:
        'A poem\'s speaker can be a character, not the poet. Characters reveal their perspectives and biases through the words they ' +
        'use, the details they provide, the organization of their thinking, the decisions they make and the actions they take.',
      body: String.raw`### The speaker isn't the poet
In a **dramatic monologue**, a character speaks the whole poem to a listener who never answers. In Robert Browning's "My Last Duchess" (1842), the speaker is a Duke showing a visitor a portrait of his late wife. Browning isn't the Duke, and the Duke reveals far more than he means to.

### Five ways a character gives himself away
| Clue | What the Duke says | What it reveals |
|---|---|---|
| **Words he uses** | "That's my last Duchess painted on the wall" | "My" and "last": she was a possession, and one of a series |
| **Details he provides** | Her heart was "too soon made glad, / Too easily impressed" | He resented her pleasure in anyone but him |
| **Organization of his thinking** | "A heart—how shall I say?—too soon made glad" | He hesitates and circles, as if choosing words carefully |
| **Decisions he makes** | "I choose / Never to stoop" | He refused even to tell her what bothered him |
| **Actions he takes** | "I gave commands; / Then all smiles stopped together." | He silenced her, very likely by having her killed |

### Reading a biased speaker
Everything we learn about the Duchess comes through the Duke, so his account tells us more about **his** values (pride, control, jealousy) than about her. Ask of any speaker: what do these words, details and choices show about **their perspective and biases**?`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Speaker', back: 'The voice of a poem. It may be a character the poet invented, not the poet.' },
            { front: 'Dramatic monologue', back: 'A poem spoken entirely by one character to a silent listener, as in "My Last Duchess."' },
            { front: 'How characters reveal perspective and bias (CHR-1.E)', back: 'The words they use, the details they provide, how their thinking is organized, the decisions they make and the actions they take.' },
          ],
        },
      ],
      precheck: {
        question: 'Who is the speaker of Browning\'s "My Last Duchess"?',
        choices: [
          'The Duke, a character Browning created',
          'Robert Browning himself',
          'The Duchess',
          'A narrator outside the story',
        ],
        answer: 0,
        explanations: [
          'Correct. It\'s a dramatic monologue: the Duke speaks the whole poem to a visitor.',
          'Incorrect. A speaker isn\'t automatically the poet; Browning invents the Duke.',
          'Incorrect. The Duchess is dead and never speaks; we only hear about her.',
          'Incorrect. There\'s no outside narrator; the Duke speaks in the first person.',
        ],
      },
      checkpoints: [
        {
          question: 'The Duke says the Duchess had a heart "too soon made glad, / Too easily impressed." What does this detail most reveal?',
          choices: [
            'His jealousy and need for control, since he resents her pleasure in others',
            'That the Duchess was dishonest',
            'That Browning disliked cheerful people',
            'That the Duke is a fair judge of character',
          ],
          answer: 0,
          explanations: [
            'Correct. The details a character chooses to give reveal their own biases.',
            'Incorrect. Nothing shows she lied; we only have his biased account.',
            'Incorrect. The speaker isn\'t the poet; the Duke\'s views aren\'t Browning\'s.',
            'Incorrect. His complaint exposes his own pride, which makes him an unreliable judge.',
          ],
        },
        {
          question: '"I gave commands; / Then all smiles stopped together." Which clue to perspective does this show most directly?',
          choices: ['An action the character takes', 'The setting of the poem', 'A simile', 'A stanza break'],
          answer: 0,
          explanations: [
            'Correct. Giving commands is an action, and it reveals how far his need for control goes.',
            'Incorrect. The line describes what he did, not a time or place.',
            'Incorrect. There\'s no "like" or "as" comparison here.',
            'Incorrect. The poem is one continuous stanza; this is about his action.',
          ],
        },
      ],
      revisit:
        'Speaker ≠ poet; a dramatic monologue is one character talking to a silent listener. Characters reveal perspective and bias ' +
        'through words, details, organization of thinking, decisions and actions. A biased speaker tells you most about himself.',
    },
    {
      id: 'STR-1.D–F',
      ced: 'STR-1.D–F (skill 3.C)',
      title: 'Lines and Stanzas',
      minutes: 7,
      summary:
        'The consistent difference between poetry and prose is the arrangement into lines and stanzas. Line and stanza breaks, and how ' +
        'lines and stanzas are arranged, develop ideas and relate them to each other. A text\'s structure shapes readers\' reactions ' +
        'and expectations through where ideas sit, relative to each other and in the whole.',
      body: String.raw`### Breaks do work
A **line break** ends a line; a **stanza break** (a blank line) ends a group of lines. Both separate and connect **thoughts, images and ideas**:
- The **word before a break** gets a small pause and extra weight.
- A word **alone on a line** gets a whole line's attention.
- Breaking a phrase, or even a word, across lines makes you see it in **parts** before you see it whole.
- A **stanza** groups lines into one unit of thought; a new stanza often means a new image, step or idea.

### Position matters
Structure shapes your **reactions and expectations** through where things sit: what comes first, what comes last, and what sits next to what. A poem's last word has the final say; a question in line 1 makes you expect an answer.

### Try it: "The Red Wheelbarrow"
William Carlos Williams's 1923 poem is a single sentence of sixteen words: *so much depends upon a red wheel barrow glazed with rain water beside the white chickens.* Williams breaks it into four stanzas, each **three words, then one**. That splits "wheel / barrow" and "rain / water," and leaves "upon," "barrow," "water" and "chickens" alone on their lines.

Below, start with Williams's breaks, then try **No breaks** and **One word per line**, and make your own. Watch which words end lines and which stand alone.

### Reading a poem part by part
Because breaks separate ideas, read **one stanza at a time**: paraphrase what each says, then ask how it relates to the stanza before and after it.`,
      blocks: [{ type: 'sim', sim: 'line-break-lab' }],
      precheck: {
        question: 'According to the CED, what is the consistent difference between poetry and prose?',
        choices: [
          'Poetry is arranged in lines and stanzas',
          'Poetry always rhymes',
          'Poetry is always shorter',
          'Poetry never uses complete sentences',
        ],
        answer: 0,
        explanations: [
          'Correct. Lines and stanzas are the one feature every poem has.',
          'Incorrect. Plenty of poems don\'t rhyme, including "The Red Wheelbarrow."',
          'Incorrect. Some poems are book-length; some prose is a paragraph.',
          'Incorrect. "The Red Wheelbarrow" is one complete sentence.',
        ],
      },
      checkpoints: [
        {
          question: 'In "The Red Wheelbarrow," "wheel" and "barrow" are split across two lines. What is the most likely effect?',
          choices: [
            'It slows the reader so the object is seen in parts, focusing attention on it',
            'It makes the poem rhyme',
            'It shows the speaker is confused',
            'It has no effect, since line breaks are only decoration',
          ],
          answer: 0,
          explanations: [
            'Correct. Splitting the word makes an ordinary object something to look at closely.',
            'Incorrect. The poem doesn\'t rhyme.',
            'Incorrect. Nothing else suggests confusion; the break is a deliberate choice.',
            'Incorrect. The CED says line breaks contribute to how ideas develop.',
          ],
        },
        {
          question: 'A poem puts a single word alone on its final line. Why might that matter?',
          choices: [
            'Its position, alone and last, can give it emphasis and shape the reader\'s final reaction',
            'Final lines are never important',
            'A word alone on a line is always a metaphor',
            'It turns the poem into prose',
          ],
          answer: 0,
          explanations: [
            'Correct. The CED says relative position and placement in the whole text affect reactions.',
            'Incorrect. The last line has the final say, so it\'s often the most important.',
            'Incorrect. Placement and figurative language are separate choices.',
            'Incorrect. Using lines at all is what makes it poetry.',
          ],
        },
        {
          question: 'Which question best helps you work out how a poem\'s stanzas develop its ideas?',
          choices: [
            'What does each stanza say on its own, and how does it relate to the stanzas around it?',
            'How many syllables are in each line?',
            'When was the poet born?',
            'Which stanza is the longest?',
          ],
          answer: 0,
          explanations: [
            'Correct. Paraphrase each part, then look at the relationships between parts.',
            'Incorrect. Counting syllables can matter for meter, but it doesn\'t show how ideas develop.',
            'Incorrect. Biography isn\'t evidence of how the poem\'s structure works.',
            'Incorrect. Length alone doesn\'t tell you how stanzas relate.',
          ],
        },
      ],
      revisit:
        'Poetry vs prose = lines and stanzas. The word before a break gets weight; a word alone gets attention; splitting a phrase ' +
        'shows it in parts; stanzas group ideas. Position (first, last, side by side) shapes reactions. Read stanza by stanza, then connect them.',
    },
    {
      id: 'STR-1.G–J',
      ced: 'STR-1.G–J (skill 3.D)',
      title: 'Contrasts and Shifts',
      minutes: 7,
      summary:
        'Contrast can come from focus, tone, point of view, perspective, dramatic situation, setting or time, or imagery. Contrasts ' +
        'result from shifts, juxtapositions or both. A shift may be signaled by a word, a structural convention or punctuation, and ' +
        'shifts can emphasize contrasts between parts of a text.',
      body: String.raw`### Two ways to make a contrast
- A **shift** is a change **over the course** of a poem: its focus, tone or attitude turns in a new direction.
- A **juxtaposition** places two things **side by side** so you compare them. Sonnet 130 opens by setting "My mistress' eyes" right beside "the sun," the cliché next to the real woman.

Contrasts can involve **focus; tone; point of view; a character's, narrator's or speaker's perspective; the dramatic situation; setting or time; or imagery.**

### What signals a shift
| Signal | Example |
|---|---|
| **A word** | "But," "yet," "now," "still": Sonnet 18, line 9, "**But** thy eternal summer shall not fade" |
| **A structural convention** | A new stanza, or a sonnet's ninth line or final couplet: Sonnet 130 turns in its last two lines |
| **Punctuation** | A question mark, colon or dash where the speaker stops and changes course: Sonnet 18 asks a question in line 1, then starts answering it in line 2 |

### Not every "but" is the turn
Sonnet 130 uses "But" in line 6 and "yet" in line 9, but both continue the same pattern of unflattering comparisons. The real turn is the one that **changes direction**: "And yet, by heaven, I think my love as rare / As any she belied with false compare."

Find the turn in each sonnet below. Try a tempting "but" too, and read why it isn't the main shift.`,
      blocks: [{ type: 'sim', sim: 'shift-finder' }],
      precheck: {
        question: 'Which of these can signal a shift in a poem, according to the CED?',
        choices: [
          'A word, a structural convention or punctuation',
          'Only the word "but"',
          'Only a change in rhyme scheme',
          'Only the poem\'s title',
        ],
        answer: 0,
        explanations: [
          'Correct. The CED names all three kinds of signal.',
          'Incorrect. "But" is common, but structure and punctuation can signal shifts too.',
          'Incorrect. A rhyme change could be a structural signal, but it isn\'t the only one.',
          'Incorrect. Shifts happen within the poem itself.',
        ],
      },
      checkpoints: [
        {
          question:
            'Sonnet 130 spends twelve lines saying the speaker\'s mistress doesn\'t match poetic ideals, then ends: "And yet, by heaven, I think my love as rare / As any she belied with false compare." What contrast does the shift set up?',
          choices: [
            'Between clichéd poetic comparisons and his real love for a real woman',
            'Between summer and winter',
            'Between the speaker and the poet',
            'Between love and hate, because he dislikes her',
          ],
          answer: 0,
          explanations: [
            'Correct. The turn reveals the list was mocking false comparisons, not her.',
            'Incorrect. Seasons are Sonnet 18\'s subject, not Sonnet 130\'s.',
            'Incorrect. The shift is in the speaker\'s argument, not between two voices.',
            'Incorrect. The couplet says his love is as rare as any; he doesn\'t dislike her.',
          ],
        },
        {
          question: 'A contrast created by placing two images side by side, rather than by a change over time, is called:',
          choices: ['A juxtaposition', 'A shift', 'Alliteration', 'A referent'],
          answer: 0,
          explanations: [
            'Correct. Juxtaposition sets things next to each other for comparison.',
            'Incorrect. A shift is a change over the course of the text.',
            'Incorrect. Alliteration is a repeated beginning sound.',
            'Incorrect. A referent is a word that points back to an antecedent.',
          ],
        },
        {
          question: 'Line 6 of Sonnet 130 begins with "But." Why isn\'t it the poem\'s main shift?',
          choices: [
            'It continues the same pattern of unflattering comparisons instead of changing direction',
            'A shift can never begin with "but"',
            'Shifts only happen in a poem\'s first line',
            'It is the poem\'s last line',
          ],
          answer: 0,
          explanations: [
            'Correct. A signal word marks a contrast, but the main turn is where the direction changes.',
            'Incorrect. Sonnet 18\'s turn begins with "But."',
            'Incorrect. Shifts usually come later, after something has been set up.',
            'Incorrect. Line 6 is in the middle of the poem.',
          ],
        },
      ],
      revisit:
        'Contrast = shift (change over time), juxtaposition (side by side), or both. Sources: focus, tone, point of view, perspective, ' +
        'situation, setting/time, imagery. Signals: a word (but, yet), structure (stanza, couplet, line 9), punctuation. The main turn changes direction.',
    },
    {
      id: 'FIG-1.A–D',
      ced: 'FIG-1.A–D (skill 5.B)',
      title: 'Word Choice: Referents, Repetition and Alliteration',
      minutes: 6,
      summary:
        'An antecedent precedes its referent (a pronoun, noun, phrase or clause that points back to it). A referent is ambiguous if it ' +
        'could point to more than one antecedent, which affects interpretation. Repetition emphasizes ideas or associations; ' +
        'alliteration repeats the same beginning sound in nearby words to emphasize them and their associations.',
      body: String.raw`### Antecedents and referents
An **antecedent** is a word, phrase or clause that comes **before** its **referent**, the later word that points back to it (often a pronoun).

Sonnet 18 ends: "So long lives **this**, and **this** gives life to thee." Nothing in the line says what "this" is. Two lines earlier the speaker mentions "eternal lines," so most readers take "this" to be **the poem itself**: the poem lives, and keeps the beloved alive.

A referent is **ambiguous** when it could point to more than one antecedent. "She told her sister that she had won" leaves you asking who won. Poets sometimes use that uncertainty on purpose, and your **interpretation** can depend on how you resolve it.

### Repetition
Words or phrases may be **repeated to emphasize ideas or associations**. Robert Frost's "Stopping by Woods on a Snowy Evening" (1923) ends:

> And miles to go before I sleep,
>
> And miles to go before I sleep.

The first time, "sleep" means rest for the night. Repeated, it invites a heavier reading: the long road before the final sleep of death.

### Alliteration
**Alliteration** is the repetition of the same **sound** at the beginning of adjacent or nearby words, emphasizing those words and their associations. Coleridge's ship races along in "The fair breeze blew, the white foam flew, / The furrow followed free." The run of *f* sounds ties together the breeze, the foam and the furrow the ship cuts.

It's the **sound** that counts, not the letter: "phantom" and "fearful" alliterate, but "cell" and "candle" don't.`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Antecedent', back: 'A word, phrase or clause that comes before its referent.' },
            { front: 'Referent', back: 'A later word (a pronoun, noun, phrase or clause) that points back to an antecedent.' },
            { front: 'Ambiguous referent', back: 'One that could point to more than one antecedent, which affects interpretation.' },
            { front: 'Repetition', back: 'Repeating words or phrases to emphasize ideas or associations.' },
            { front: 'Alliteration', back: 'The same sound at the beginning of adjacent or nearby words, emphasizing them and their associations.' },
          ],
        },
      ],
      precheck: {
        question: 'Which line uses alliteration?',
        choices: [
          '"The furrow followed free"',
          '"Shall I compare thee to a summer\'s day?"',
          '"I wandered lonely as a cloud"',
          '"And miles to go before I sleep"',
        ],
        answer: 0,
        explanations: [
          'Correct. "Furrow," "followed" and "free" all begin with the same f sound.',
          'Incorrect. "Shall" and "summer\'s" begin with different sounds (sh and s).',
          'Incorrect. No nearby words share a beginning sound.',
          'Incorrect. This line is famous for being repeated, not for alliteration.',
        ],
      },
      checkpoints: [
        {
          question: 'In the last line of Sonnet 18, "So long lives this, and this gives life to thee," what does "this" most likely refer to?',
          choices: [
            'The poem itself, the "eternal lines" mentioned two lines earlier',
            'The summer\'s day',
            'Death',
            'The speaker\'s breath',
          ],
          answer: 0,
          explanations: [
            'Correct. The poem lives as long as people read it, and it keeps the beloved alive.',
            'Incorrect. Summer is what the beloved outlasts; it doesn\'t give life.',
            'Incorrect. Death is what the poem defeats ("Nor shall death brag").',
            'Incorrect. "Men can breathe" measures how long; the breath isn\'t what lives on.',
          ],
        },
        {
          question: 'Frost ends a poem by repeating "And miles to go before I sleep." What is the main function of the repetition?',
          choices: [
            'It emphasizes the line and invites a second, deeper reading of "sleep"',
            'It shows the poet forgot he had already written the line',
            'It creates alliteration',
            'It introduces a new speaker',
          ],
          answer: 0,
          explanations: [
            'Correct. Repetition emphasizes ideas and associations, here suggesting death as well as rest.',
            'Incorrect. Repetition in a poem is a deliberate choice.',
            'Incorrect. Alliteration repeats beginning sounds within nearby words, not whole lines.',
            'Incorrect. The same speaker says both lines.',
          ],
        },
        {
          question: 'Which pair of words alliterates, by the CED\'s definition?',
          choices: ['"phantom" and "fearful"', '"cell" and "candle"', '"knight" and "kettle"', '"dog" and "bed"'],
          answer: 0,
          explanations: [
            'Correct. Different letters, same beginning f sound.',
            'Incorrect. Same letter, but s and k are different sounds.',
            'Incorrect. The k in "knight" is silent, so they start with different sounds.',
            'Incorrect. They share an ending sound, not a beginning one.',
          ],
        },
      ],
      revisit:
        'Antecedent comes first; referent points back. Ambiguous referent = more than one possible antecedent, so interpretation ' +
        'varies. Repetition emphasizes ideas/associations. Alliteration = same beginning sound (not letter) in nearby words.',
    },
    {
      id: 'FIG-1.E–K',
      ced: 'FIG-1.E–K (skills 6.A, 6.B)',
      title: 'Simile and Metaphor',
      minutes: 8,
      summary:
        'A simile uses "like" or "as" to liken two things, transferring traits of one to the other. A metaphor implies similarities ' +
        'between two usually unrelated things to reveal or emphasize something about one; the differences can be revealing too. Each ' +
        'has a main subject and a comparison subject, draws on readers\' associations, and depends on context for what transfers.',
      body: String.raw`### Two subjects in every comparison
- The **main subject** is the thing being described.
- The **comparison subject** is the thing it's compared to.
- The comparison **transfers traits** from the comparison subject to the main subject.

### Simile
A **simile** uses **"like" or "as"** to liken two things. Robert Burns: "O my Luve's like a red, red rose / That's newly sprung in June." Main subject: **my love**. Comparison subject: **a red, red rose**. Traits that transfer: beauty, color, freshness, a flower just opened.

### Metaphor
A **metaphor** implies the similarity **without** "like" or "as," usually between unrelated things, to reveal or emphasize something about one of them.

| Line | Main subject | Comparison subject |
|---|---|---|
| "'Hope' is the thing with feathers" (Dickinson) | Hope | A bird |
| "All the world's a stage" (Shakespeare) | The world | A stage, where people play parts |
| "Juliet is the sun" (Romeo and Juliet) | Juliet | The sun |

The **differences** can matter too. Sonnet 18 compares the beloved to a summer's day, then insists the beloved is better: summer ends, and the beloved, kept alive in the poem, won't.

### Context decides what transfers
Comparisons draw on **associations readers already have**. Which ones transfer depends on **context**. Romeo, standing in a dark garden below Juliet's window, says "It is the east, and Juliet is the sun." Here the sun means light breaking through darkness and the center his world turns on. In a poem about a desert, "the sun" might transfer cruelty instead.

### Not every "like" or "as" is a simile
"My sister is as tall as my father" compares two things of the same kind **literally**; nothing figurative transfers. In "I like the rain," "like" is a verb.

### Explaining a comparison
Name the **main subject**, the **comparison subject** and the **traits that transfer**. Then say why that matters in this context.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Simile, metaphor, or a literal statement?',
            buckets: ['Simile', 'Metaphor', 'Literal'],
            items: [
              { label: '"O my Luve\'s like a red, red rose" (Burns)', bucket: 0, why: '"Like" likens the speaker\'s love to a rose.' },
              { label: '"\'Hope\' is the thing with feathers" (Dickinson)', bucket: 1, why: 'Hope is called a bird outright, with no "like" or "as."' },
              { label: '"I wandered lonely as a cloud" (Wordsworth)', bucket: 0, why: '"As" likens the lonely speaker to a drifting cloud.' },
              { label: '"All the world\'s a stage" (Shakespeare)', bucket: 1, why: 'The world is called a stage without "like" or "as."' },
              { label: '"My sister is as tall as my father."', bucket: 2, why: 'A literal comparison of two people\'s heights; nothing figurative transfers.' },
              { label: '"I like the rain on the roof."', bucket: 2, why: '"Like" is a verb here, not a comparison.' },
              { label: '"Juliet is the sun." (Romeo and Juliet)', bucket: 1, why: 'Juliet is called the sun outright.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'In "O my Luve\'s like a red, red rose," what is the main subject?',
        choices: ['The speaker\'s love', 'The rose', 'June', 'The color red'],
        answer: 0,
        explanations: [
          'Correct. The love is what\'s being described; the rose is what it\'s compared to.',
          'Incorrect. The rose is the comparison subject.',
          'Incorrect. June describes when the rose bloomed.',
          'Incorrect. Red is one trait that transfers, not a subject.',
        ],
      },
      checkpoints: [
        {
          question: 'Which line is a metaphor rather than a simile?',
          choices: [
            '"All the world\'s a stage"',
            '"I wandered lonely as a cloud"',
            '"O my Luve\'s like a red, red rose"',
            '"My sister is as tall as my father"',
          ],
          answer: 0,
          explanations: [
            'Correct. It says the world is a stage, without "like" or "as."',
            'Incorrect. "As" makes this a simile.',
            'Incorrect. "Like" makes this a simile.',
            'Incorrect. This is a literal comparison, neither simile nor metaphor.',
          ],
        },
        {
          question: 'In Dickinson\'s "\'Hope\' is the thing with feathers," what is the comparison subject?',
          choices: ['A bird, "the thing with feathers"', 'Hope', 'The soul', 'The poet'],
          answer: 0,
          explanations: [
            'Correct. Hope is compared to a feathered creature: a bird.',
            'Incorrect. Hope is the main subject, the thing being described.',
            'Incorrect. The soul is where the bird perches, not what hope is compared to.',
            'Incorrect. The poet isn\'t part of the comparison.',
          ],
        },
        {
          question:
            'Romeo says "It is the east, and Juliet is the sun" while looking up at her window at night. Why does the context matter?',
          choices: [
            'It decides which traits of the sun transfer: here, light rising out of darkness and the center of his world',
            'Context never affects what a metaphor means',
            'It turns the metaphor into a simile',
            'It shows Juliet is literally glowing',
          ],
          answer: 0,
          explanations: [
            'Correct. The CED says what transfers in a comparison can depend on what is happening in the text.',
            'Incorrect. The CED says interpretation of a metaphor may depend on context.',
            'Incorrect. There\'s still no "like" or "as."',
            'Incorrect. Metaphors are figurative, not literal.',
          ],
        },
      ],
      revisit:
        'Main subject (described) vs comparison subject (compared to); traits transfer. Simile = like/as; metaphor = implied, usually ' +
        'unrelated things; differences can reveal too. Context and readers\' associations decide what transfers. Literal like/as ≠ simile.',
    },
    {
      id: 'LAN-1.A–C',
      ced: 'LAN-1.A–C (skill 7.A)',
      title: 'Claim and Evidence',
      minutes: 6,
      summary:
        'In literary analysis, writers read closely to find details that, together, let them make and defend a claim. A claim is a ' +
        'statement that requires defense with evidence from the text. A paragraph begins with the claim and the textual evidence that defends it.',
      body: String.raw`### What makes a claim
A **claim** is a statement that **requires defense** with evidence from the text: a reasonable reader could disagree until you show them why.
- Not a claim: "Sonnet 18 compares the speaker's beloved to a summer's day." That's true, and no one would argue.
- A claim: "Sonnet 18 begins as praise of the beloved but ends as praise of poetry itself." Now you have to prove it.

### Close reading builds the claim
Read closely for **details that, in combination**, point somewhere: a shift, a repeated word, a comparison, a line break. A claim grows out of the pattern, not out of one detail.

### The first two parts of a paragraph
In this unit, a paragraph starts with **1) a claim** and **2) the textual evidence** that defends it. (Explaining how the evidence supports the claim comes next, in later units.)

${steps({
  title: 'Build a claim and evidence from Sonnet 18',
  steps: [
    { title: 'Notice details', body: 'Summer is too short, too hot or clouded, and fades. Line 9 turns: "But thy eternal summer shall not fade." The last line says "this gives life to thee."' },
    { title: 'Find the pattern', body: 'The beloved outlasts summer only because the poem ("eternal lines") lasts. The poem, not the beloved, holds the power.' },
    { title: 'Write a claim someone could dispute', body: 'Sonnet 18 begins as praise of the beloved but ends as praise of poetry, which alone can keep that beauty alive.' },
    { title: 'Choose evidence that defends it', body: '"When in eternal lines to time thou grow\'st" and "So long lives this, and this gives life to thee."' },
    { title: 'Check', body: 'Could a reader disagree with the claim? Does each quotation support it directly? If not, revise.' },
  ],
  answer: 'Claim: Sonnet 18 ends as praise of poetry, which alone keeps the beloved\'s beauty alive. Evidence: "eternal lines"; "this gives life to thee."',
})}`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Claim, or not a claim?',
            buckets: ['Claim (needs defense)', 'Not a claim'],
            items: [
              { label: 'Sonnet 18 has fourteen lines.', bucket: 1, why: 'A countable fact; no one needs convincing.' },
              { label: 'In "My Last Duchess," the Duke\'s courtesy hides a man who treats people as possessions.', bucket: 0, why: 'An interpretation that needs evidence from the poem.' },
              { label: '"The Red Wheelbarrow" mentions a wheelbarrow and some chickens.', bucket: 1, why: 'Summary of what\'s in the poem, not an argument.' },
              { label: 'Williams\'s line breaks make the reader see an ordinary farm scene one piece at a time.', bucket: 0, why: 'An argument about effect that has to be shown.' },
              { label: 'Sonnet 130 compares the speaker\'s mistress to the sun.', bucket: 1, why: 'A plain fact about the text.' },
              { label: 'Sonnet 130 mocks love poetry\'s clichés to make a more believable declaration of love.', bucket: 0, why: 'A debatable reading that requires evidence.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which statement is a claim, as the CED defines it?',
        choices: [
          'The Duke\'s polite manner hides a controlling, dangerous man',
          '"My Last Duchess" was published in 1842',
          'The poem is written in English',
          'The Duke speaks to a visitor about a painting',
        ],
        answer: 0,
        explanations: [
          'Correct. It requires defense with evidence from the poem.',
          'Incorrect. A publication date is a fact, not a claim.',
          'Incorrect. That\'s a plain fact.',
          'Incorrect. That summarizes the situation; no one would dispute it.',
        ],
      },
      checkpoints: [
        {
          question: 'According to the CED, what are the first components of a literary analysis paragraph?',
          choices: [
            'A claim and the textual evidence that defends it',
            'A plot summary and the author\'s biography',
            'A definition of the poem\'s form',
            'A personal opinion and a question',
          ],
          answer: 0,
          explanations: [
            'Correct. Claim first, then the evidence that defends it.',
            'Incorrect. Summary and biography don\'t defend a claim.',
            'Incorrect. Form may come up, but the paragraph starts with a claim.',
            'Incorrect. A claim isn\'t just opinion; it must be defended with the text.',
          ],
        },
        {
          question: 'A student writes: "In Sonnet 18, the speaker praises his beloved." Why is this a weak claim?',
          choices: [
            'Almost no one would disagree, so it doesn\'t require defense',
            'It is too long',
            'It names the poem',
            'A claim can\'t mention the speaker',
          ],
          answer: 0,
          explanations: [
            'Correct. A claim has to be something you need evidence to prove.',
            'Incorrect. It\'s short; length isn\'t the problem.',
            'Incorrect. Naming the text is fine.',
            'Incorrect. Claims about speakers are common and useful.',
          ],
        },
      ],
      revisit:
        'Claim = statement that requires defense with textual evidence (could be disputed). Facts and summary aren\'t claims. Close ' +
        'reading finds details that combine into a pattern. Paragraph starts: claim + evidence.',
    },
  ],
};

export default pack;
