/**
 * AP Latin Unit 6: Course Project and Teacher's Choice poetry — study pack.
 *
 * Written against the AP Latin CED effective Fall 2025 (Course Project; Readings 6.1–6.2; exam overview and scoring guidelines).
 * The College Board releases four new project passages each summer, so this pack teaches the method on two other texts: Perpetua,
 * Passio 5 (the CED's own example passage) and a birthday poem by Sulpicia. Readings 6.1 and 6.2 have no set text either; the pack uses
 * the CED's suggestions, Vergil, Aeneid 2.526–558 and Ovid, Metamorphoses 15.783–879 (excerpts), plus Martial 1.32 and 5.43 for sight
 * reading. All of the Latin is in the public domain; the translations and sample answers were written for this pack. The textbook map
 * lists no McCreary book for Latin. Activities: the essay, sentence and hexameter labs, a plot order, sorts and cards.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sentence = (preset) => ({ type: 'sim', sim: 'sentence-lab', props: { preset } });
const scan = (preset) => ({ type: 'sim', sim: 'hexameter-lab', props: { preset } });
const essay = (preset, part) => ({ type: 'sim', sim: 'essay-lab', props: { preset, part } });

const pack = {
  slug: 'ap-latin/unit-6',
  subject: 'AP Latin',
  unit: 'Unit 6: Course Project and Latin Poetry',
  examWeight: 'the Course Project is 20% of the exam score',
  intro:
    'Unit 6 has two parts: the Course Project, and more poetry that your teacher chooses. The project passages change every year, so practice the method here and ' +
    'then use it on your own four passages. The poems are the death of Priam and the end of Ovid’s Metamorphoses.',
  sections: [
    {
      id: '6.0a',
      ced: 'Course Project; SUM-1, 2; INT-1, 2, 3',
      title: 'Course Project: What Counts',
      minutes: 6,
      summary:
        'You study four passages in class, two prose and two poetry. The exam then asks about one of each, without notes or a glossary. With two class ' +
        'checkpoints, the project makes up 20% of your exam score.',
      body: String.raw`### Four passages
Every summer the College Board releases **four new passages**: two prose, two poetry, about 100 to 150 words each. None of them is in the required readings from Pliny and Vergil, and they can come from any period. In class you get a title, an introduction, a glossary and notes.

### Where the 20% comes from
| Part | Who scores it | Weight |
|---|---|---|
| Question 4: prose passage | the exam readers | 9% |
| Question 5: poetry passage | the exam readers | 9% |
| Two checkpoints in class | your teacher | 2% |

You don't know which two passages will be on the exam, so prepare **all four**.

### On the exam you see only the Latin
The title, author, introduction, glossary and notes are **gone**. So learn:
- who wrote it, when, and what kind of text it is
- the glossed words
- what happens at the **beginning**, **middle** and **end**

### The checkpoints
| | You make | Points |
|---|---|---|
| **1** | a written summary of one passage, 4–5 sentences | 2 |
| **2** | an interpretation of one passage, written, spoken or both, with Latin evidence | 3 |

For Checkpoint 2 you need three things: a **statement** of your interpretation, one **specific piece of Latin**, and an **explanation** of how the Latin supports it.

### Questions 4 and 5
Each has two parts and about 30 minutes.
- **Part A (4 points):** summarize the passage in 4–5 sentences.
- **Part B (7 points):** write a short essay of 7–8 sentences that answers a prompt about the passage.

### Three kinds of prompt
| The prompt asks about | Example |
|---|---|
| a **main idea** | Describe the relationship between two people. |
| an **effect or purpose** | What makes the reader feel sympathy? |
| a **point of view or attitude** | How does the speaker feel about the trip? |

When you study a passage, prepare one answer of each kind.`,
      blocks: [
        sort('Do you still have it on exam day?', ['Printed on the exam', 'Only in your memory'],
          ['The Latin text of the passage', 'Printed on the exam', 'The passage is printed as it was in class.'],
          ['The glossary', 'Only in your memory', 'Learn the glossed words before the exam.'],
          ['The author and title', 'Only in your memory', 'You need them for the context point.'],
          ['The prompt for Part B', 'Printed on the exam', 'It is new. You won’t see it before.'],
          ['The introduction', 'Only in your memory', 'It has useful context, so take notes on it.']),
        cards(
          ['How many project passages are there?', 'Four: two prose, two poetry'],
          ['How many are on the exam?', 'Two: one prose (Question 4), one poetry (Question 5)'],
          ['What is Part A worth?', '4 points: whole passage, beginning, middle, end'],
          ['What is Part B worth?', '7 points: interpretation 1, two citations 2 each, context or style 2'],
          ['How long should Part B be?', '7–8 sentences'],
        ),
      ],
      precheck: ask(
        'What will you have in front of you for Question 4 on the exam?',
        ['The Latin text and the prompts', 'The title, introduction, glossary and notes are left out.'],
        ['The Latin text with its glossary', 'The glossary is only for class. Learn those words.'],
        ['An English translation', 'No translation is given.'],
        ['Your own project notes', 'You can’t bring notes to the exam.'],
      ),
      checkpoints: [
        ask(
          'Why is it risky to prepare only your two favorite project passages?',
          ['The exam chooses the prose and the poetry passage, and doesn’t tell you which', 'All four are possible, so prepare all four.'],
          ['The exam asks about all four passages', 'It asks about two: one prose and one poetry.'],
          ['The teacher’s checkpoints cover all four passages', 'Each checkpoint is about one passage.'],
          ['The passages on the exam are ones that you haven’t seen', 'The project passages are the ones from class.'],
        ),
        ask(
          'Which prompt asks about a point of view or attitude?',
          ['Describe how the speaker feels about leaving the city.', 'It asks for the speaker’s feelings toward something.'],
          ['Summarize the passage in 4–5 sentences.', 'This is Part A.'],
          ['Translate lines 1–3 literally.', 'This is a translation task, as in Question 2.'],
          ['Identify the case of canis in line 2.', 'This is a grammar question.'],
        ),
      ],
      revisit:
        'Four passages, two on the exam. Questions 4 and 5: 9% each. Checkpoints: 2%. On the exam you get only the Latin, so learn the author, context and ' +
        'glossed words for all four.',
    },
    {
      id: '6.0b',
      ced: 'Course Project; SUM-1, 2; TRAN-1; GRAM-2.H; GRAM-1.R',
      title: 'Course Project: A Prose Passage and Part A',
      minutes: 10,
      summary:
        'Perpetua is in prison for being a Christian, and her father begs her to give up. Read the passage in three parts, then write a summary that earns all four ' +
        'points: the whole, the beginning, the middle and the end.',
      body: String.raw`### Before you read
**Perpetua** was a young mother from a wealthy family in **Carthage**. She was arrested for being a Christian and killed there in about 203 CE. The *Passio* includes what she says is her **own account** of prison. This is the College Board's example of a project passage.

### Beginning: he pleads
> *Supervenit autem et de civitate pater meus, consumptus taedio, et ascendit ad me, ut me deiceret, dicens: “Miserere, filia, canis meis; miserere patri, si dignus sum a te pater vocari …”*

“My father also came from the city, worn out with grief, and he came up to me **to change my mind**, saying: ‘**Have pity**, daughter, on my gray hairs; have pity on your father, if I am worthy to be called father by you …’”

- *ut … deiceret*: **purpose**, with the subjunctive. *Deicio* is “throw down,” here “make someone give in.”
- *Miserere* is the **imperative** of a deponent verb. It looks like an infinitive.

He reminds her that he raised her *ad hunc florem aetatis*, “to this flower of age,” and put her **before all her brothers**.

### Middle: he warns
> *Aspice fratres tuos, aspice matrem tuam et materteram, aspice filium tuum qui post te vivere non poterit. Depone animos; ne universos nos extermines.*

“**Look at** your brothers, look at your mother and your aunt, look at your son, who won't be able to live after you. **Put down your pride**; **don't destroy** us all.”

- *aspice … aspice … aspice*: **anaphora**.
- *ne* + subjunctive (*extermines*) is a **negative command**.

If she is punished, he says, none of them will ever speak **freely** (*libere*) again.

### End: he falls at her feet
> *Haec dicebat quasi pater pro sua pietate, basians mihi manus et se ad pedes meos iactans et lacrimans; me iam non filiam nominabat sed dominam.*

“He said this like a father, out of his **love and duty**, **kissing** my hands and **throwing** himself at my feet and **weeping**; now he called me not **daughter** but **lady**.”

Three present **participles** show what he does while he speaks. The imperfects *dicebat* and *nominabat* show that it went on.

### Part A: four points, four jobs
| Point | What earns it |
|---|---|
| **Whole passage** | one sentence that says what all of it is about |
| **Beginning** | a complete summary of the first third |
| **Middle** | a complete summary of the second third |
| **End** | a complete summary of the last third |

A part earns nothing if you **leave out something important** or get a **fact wrong**. You may leave out small details. Use your own words.

${steps({
  title: 'Write the sentence about the whole passage.',
  steps: [
    { title: 'Who?', body: 'Perpetua, who tells the story, and her father.' },
    { title: 'What happens?', body: 'He begs. All of his reasons and actions serve that one goal.' },
    { title: 'Why?', body: 'Ut me deiceret: he wants her to change her mind.' },
    { title: 'Put it together', body: 'Check that the sentence is true for the first line and for the last.' },
  ],
  answer: 'Perpetua tells how her father begged her to give up her decision and save herself and her family.',
})}`,
      blocks: [
        sentence('plea'),
        essay('perpetua', 'A'),
        plot('Perpetua and her father, in order',
          'Her father comes to her, worn out',
          'He asks her to pity his gray hair',
          'He says that he raised her and put her before her brothers',
          'He tells her to look at her family and her son',
          'He throws himself at her feet and calls her “lady”'),
      ],
      precheck: ask(
        'What does “miserere, filia, canis meis” mean?',
        ['Have pity, daughter, on my gray hairs', 'Miserere is the imperative of misereor, and canis is dative of cani, gray hairs.'],
        ['My daughter pities the dogs', 'Canis comes from cani, gray hairs. It is dative plural with meis.'],
        ['To pity my daughter’s old age', 'Miserere is a command, and filia is vocative.'],
        ['I pity you, daughter, because of my gray hairs', 'He asks her for pity. Miserere is not first person.'],
      ),
      checkpoints: [
        ask(
          'A student writes: “The passage is about Perpetua’s father, who raised her.” Why doesn’t this earn the point for the whole passage?',
          ['It covers only part of the beginning', 'The sentence must say what the whole passage is about: he begs her to change her mind.'],
          ['It doesn’t quote any Latin', 'Part A needs no Latin. Use your own words.'],
          ['It is too short', 'There is no length rule for this sentence.'],
          ['It has a wrong fact in it', 'He did raise her. The problem is what is missing.'],
        ),
        ask(
          'What does “ut me deiceret” tell you?',
          ['Her father’s purpose: he comes to make her give in', 'Ut with the subjunctive shows purpose after ascendit.'],
          ['The result: he succeeded in changing her mind', 'There is no adeo or tam, and she doesn’t give in.'],
          ['The time: when he threw her down', 'Ut meaning “when” has an indicative verb.'],
          ['Her wish: that he would leave', 'The subject of deiceret is her father.'],
        ),
      ],
      revisit:
        'Part A = whole passage, beginning, middle, end. One point each. Leave out small details, but not a main reason or action. Miserere is an imperative. ' +
        'Ut … deiceret = purpose. Ne extermines = don’t destroy.',
    },
    {
      id: '6.0c',
      ced: 'Course Project; INT-1, 2, 3 and Skill 3.B; CTXT-2.J',
      title: 'Course Project: Part B, the Short Essay',
      minutes: 9,
      summary:
        'Part B is worth 7 points: one for your interpretation, two for each of two pieces of Latin with an explanation, and two for a fact or a device that you ' +
        'explain. Most lost points are missing explanations.',
      body: String.raw`### Seven points
| Row | Points | You need |
|---|---|---|
| **Interpretation** | 1 | a claim that answers the prompt |
| **First citation** | 2 | Latin with its meaning (1) and an explanation (1) |
| **Second citation** | 2 | the same again, with other Latin |
| **Context or style** | 2 | a correct, useful fact or device (1) and an explanation (1) |

### The claim
Don't repeat the prompt. **Answer** it.

| Prompt: describe the father's state of mind | |
|---|---|
| “The passage shows his state of mind.” | 0 points |
| “He is so desperate that he gives up his authority.” | 1 point |

### The Latin
- Cite **more than one word**: a phrase or a clause.
- Show that you **understand** it. Translate it or paraphrase it closely. You can also give line numbers.
- A small mistake in the translation is OK. A complete misunderstanding earns nothing.

### The explanation
This is where most points are lost. A **summary** of the Latin is not an explanation.

> Summary: “He throws himself at her feet, so he is on the ground in front of her.”

> Explanation: “A father should command his child, so his place at her feet shows that he has given up his power.”

Use a connecting word: **so**, **because**, **this shows that**. Then come back to the word in the prompt.

### Context or style
Use what you know: the author's life, the larger work, the genre, a **Roman value**, a myth, or a stylistic device.
- **Context:** in a Roman family the ***paterfamilias*** had legal power over his children. Here the father calls his daughter ***domina***, “lady,” the word for someone in charge.
- **Style:** *aspice … aspice … aspice* is **anaphora**. He puts one family member after another in front of her, so the pressure grows.

Naming the fact earns 1 point. Saying what it **does** earns the second. You can use the same Latin for a citation and for style, if you explain both.

${steps({
  title: 'Turn one line into full credit: “me iam non filiam nominabat sed dominam.”',
  steps: [
    { title: 'Give the meaning', body: 'Now he called me not daughter but lady.' },
    { title: 'Find what is surprising', body: 'A daughter owes obedience to her father. Domina is the word for a woman who gives orders.' },
    { title: 'Link it to the prompt', body: 'The prompt asks about his state of mind, so say what kind of father would do this: a desperate one.' },
    { title: 'Add the context', body: 'A paterfamilias had legal power over his children, so the change of name turns the family upside down.' },
  ],
  answer: 'Perpetua’s father calls her “non filiam … sed dominam,” not daughter but lady. A Roman father had power over his children, so this change of name shows that he is desperate enough to give up his own authority.',
})}

### Before you stop writing
Count: **1** claim, **2** pieces of Latin, **1** fact or device, and an explanation after **each** of the last three.`,
      blocks: [
        essay('perpetua', 'B'),
        sort('Summary or explanation? The prompt is about the father’s state of mind.', ['Only a summary', 'An explanation'],
          ['He says “aspice filium tuum” because he wants her to look at her son.', 'Only a summary', 'This repeats what the Latin says.'],
          ['He names her baby last of all, which shows how hard he is trying to reach her.', 'An explanation', 'It says what the choice shows about him.'],
          ['He kisses her hands and cries.', 'Only a summary', 'These are the actions. What do they show?'],
          ['His tears and kisses take the place of orders, so he no longer believes that he can command her.', 'An explanation', 'So links the actions to his state of mind.'],
          ['“Consumptus taedio” means that he is worn out with grief.', 'Only a summary', 'This is a translation.'],
          ['He is already “consumptus taedio” when he arrives, so his grief is older than this talk.', 'An explanation', 'It draws a conclusion from the detail.']),
      ],
      precheck: ask(
        'A response quotes good Latin and translates it correctly, then moves on. How many of the 2 points does that row earn?',
        ['1', 'The Latin with its meaning earns 1. The explanation earns the other.'],
        ['2', 'There is no explanation of how the Latin supports the answer.'],
        ['0', 'Correct Latin with its meaning earns 1 point.'],
        ['It depends on the length of the Latin', 'It must be more than a word or two, but the missing point is for explaining.'],
      ),
      checkpoints: [
        ask(
          'The prompt is “Identify a reason that the father uses to change Perpetua’s mind.” Which claim earns the point?',
          ['He argues that her death would destroy her whole family', 'It names one specific reason.'],
          ['He uses a reason to change her mind', 'This repeats the prompt and names no reason.'],
          ['He loves his daughter very much', 'This is a feeling. The prompt asks for a reason that he uses.'],
          ['The passage has three participles', 'This is a grammar fact, not an answer to the prompt.'],
        ),
        ask(
          'Which sentence earns both points for style?',
          ['The anaphora of “aspice” puts one relative after another before her eyes, so his pressure keeps growing', 'It names the device and explains what it does.'],
          ['The passage has anaphora in the word “aspice”', 'This names the device. What does it do?'],
          ['The passage has alliteration, a simile and a chiasmus', 'A list of devices explains nothing.'],
          ['The style of the passage is very effective', 'There is no device and no reason.'],
        ),
      ],
      revisit:
        'Part B = 7 points: claim 1, citation 2, citation 2, context or style 2. Latin of more than one word, its meaning, then “so” or “this shows that.” Come back ' +
        'to the word in the prompt.',
    },
    {
      id: '6.0d',
      ced: 'Course Project; INT-3; GRAM-1.R; GRAM-2.P; STYL-3',
      title: 'Course Project: A Poem',
      minutes: 9,
      summary:
        'Sulpicia is one of the few Roman women whose poems survive. In eight lines she complains that she must spend her birthday away from the man she loves. Use ' +
        'the same method, and look at word order and forms.',
      body: String.raw`### Before you read
**Sulpicia** lived in the time of **Augustus**. Her guardian **Messalla** was a powerful man who supported poets. Six short love poems by her survive among the poems of Tibullus. **Cerinthus** is the name she uses for the man she loves.

A real project poem is longer than this one, but the method is the same.

### Beginning (lines 1–2)
> *Invisus natalis adest, qui rure molesto*  
> *et sine Cerintho tristis agendus erit.*

“My **hateful** birthday is here, which will **have to be spent** sadly in the tiresome countryside and without Cerinthus.”

- *natalis* (*dies*): birthday.
- *agendus erit*: gerundive with *sum*, so it **must** be done. She has no choice.

### Middle (lines 3–6)
> *Dulcius urbe quid est? an villa sit apta puellae*  
> *atque Arretino frigidus amnis agro?*

“What is **sweeter than the city**? Or would a country house suit a girl, and a **cold river** in the land of Arretium?”

- *urbe*: **ablative of comparison** after *dulcius*.
- *Quid est?* expects the answer “nothing.” It is a **rhetorical question**.

> *Iam, nimium Messalla mei studiose, quiescas*

“Rest now, Messalla, you who are **too devoted to me**.” *Messalla* and *studiose* are **vocative**, and *mei* is the **genitive** that goes with *studiose*. *Quiescas* is a subjunctive that gives a polite command. (The text of line 6, about badly timed trips, is uncertain.)

### End (lines 7–8)
> *Hic animum sensusque meos abducta relinquo,*  
> *arbitrio quamvis non sinis esse meo.*

“Taken away, I leave my **mind and feelings** here, although you don't let me be under **my own control**.”

- *abducta*: a perfect **passive** participle. Other people take her away.
- *arbitrio … meo*: the two words that belong together are pulled apart, like Sulpicia and her freedom. *Meo* is the **last word**.

### Meter: elegiac couplets
Not every poem is in hexameter like the *Aeneid*. Love elegy uses **couplets**: a **hexameter**, then a shorter line called a **pentameter**. You only have to scan **hexameter** on the exam. Knowing that elegy is the meter of love poems is good **context**.

${steps({
  title: 'Prompt: describe the speaker’s attitude toward the trip. Plan a Part B answer.',
  steps: [
    { title: 'Claim', body: 'She resents the trip, because other people decide about her life.' },
    { title: 'First citation', body: 'Invisus natalis adest: my hateful birthday is here. A birthday should be happy, and “hateful” is the first word.' },
    { title: 'Second citation', body: 'Animum sensusque meos abducta relinquo: taken away, I leave my mind and feelings. The passive abducta shows that others move her.' },
    { title: 'Context', body: 'Young Roman women lived under the control of a guardian or father. Her poem talks back to that power.' },
  ],
  answer: 'One claim, two pieces of Latin that prove it, one fact, and an explanation for each.',
})}`,
      blocks: [
        sentence('birthday'),
        essay('sulpicia', 'B'),
        sort('Which Latin fits which claim about Sulpicia?', ['She dislikes the place', 'She has no control'],
          ['rure molesto', 'She dislikes the place', 'The countryside is tiresome.'],
          ['agendus erit', 'She has no control', 'The gerundive shows what has to be done.'],
          ['Dulcius urbe quid est?', 'She dislikes the place', 'Nothing is sweeter than the city, so the country can’t win.'],
          ['abducta', 'She has no control', 'Passive: she is taken away.'],
          ['frigidus amnis', 'She dislikes the place', 'All she sees there is a cold river.'],
          ['arbitrio … non sinis esse meo', 'She has no control', 'Messalla doesn’t let her decide.']),
      ],
      precheck: ask(
        'In “Dulcius urbe quid est?” why is urbe ablative?',
        ['It is an ablative of comparison: sweeter than the city', 'After a comparative without quam, Latin uses the ablative.'],
        ['It shows where: something is sweet in the city', 'Dulcius is a comparative, so the ablative means “than.”'],
        ['It is the subject of est', 'The subject is quid.'],
        ['It shows what she uses: by means of the city', 'Nothing is done with the city.'],
      ),
      checkpoints: [
        ask(
          'Which point about “abducta” best supports the claim that Sulpicia resents the trip?',
          ['It is passive, so it shows that someone else makes her go', 'The form of the word supports the claim.'],
          ['It is a participle, so the line is poetry', 'Prose uses participles too.'],
          ['It is feminine, so the speaker is a woman', 'Correct, but this doesn’t show an attitude to the trip.'],
          ['It is active, so she chooses to run away', 'Abducta is passive: taken away.'],
        ),
        ask(
          'Who is addressed in “nimium Messalla mei studiose”?',
          ['Messalla, in the vocative', 'Studiose is the vocative of studiosus and agrees with him.'],
          ['Cerinthus, who is too fond of her', 'He is only mentioned. The name here is Messalla.'],
          ['Sulpicia, who talks to herself', 'Mei is “me,” the person he cares about too much.'],
          ['The birthday, as if it were a person', 'Natalis was the subject in line 1. This line has a new name.'],
        ),
      ],
      revisit:
        'Sulpicia: claim, two pieces of Latin, one fact, three explanations. Agendus erit = must be spent. Abducta is passive. Urbe is an ablative of comparison. ' +
        'Elegy = hexameter + pentameter.',
    },
    {
      id: '6.1a',
      ced: 'VOC-1, 2; GRAM-1.A, 1.B; GRAM-2.A, 2.D, 2.H; TRAN-1; SUM-1',
      title: 'Reading 6.1: The Death of Priam (Aeneid 2.526–543)',
      minutes: 10,
      summary:
        'Troy is burning. Pyrrhus, the son of Achilles, kills Priam’s son in front of his parents. The old king curses him and says that even Achilles was a better ' +
        'man. The guide suggests this passage for Reading 6.1.',
      body: String.raw`### The scene
**Aeneas** is telling Dido about the last night of Troy. **Priam**, the old king, and his wife **Hecuba** have fled to an **altar** in the palace. **Pyrrhus**, also called **Neoptolemus**, is the son of Achilles.

### Lines 526–532: a son dies
> *Ecce autem elapsus Pyrrhi de caede Polites,*  
> *unus natorum Priami, per tela, per hostis*  
> *porticibus longis fugit et vacua atria lustrat*  
> *saucius.*

“But look, Polites, one of Priam's sons, has slipped away from the slaughter of Pyrrhus. Through weapons, through enemies he flees down the long colonnades and crosses the empty halls, **wounded**.”

Pyrrhus is right behind him: *iam iamque manu tenet et premit hasta*, “now, now he holds him with his hand and presses him with the spear.”

> *ut tandem ante oculos evasit et ora parentum,*  
> *concidit ac multo vitam cum sanguine fudit.*

“**When** at last he came out before the eyes and faces of his parents, he fell and poured out his life with much blood.”

### Ut: look at the verb
| Verb | Meaning | Example |
|---|---|---|
| **indicative** | when, as | *ut … **evasit***: when he came out |
| **subjunctive** | purpose: to | *ut me **deiceret***: to change my mind |
| **subjunctive** | after a verb of asking or ordering | *petis ut … **scribam***: you ask me to write (Pliny 6.16) |

### Lines 533–534: Priam can't be silent
> *hic Priamus, quamquam in media iam morte tenetur,*  
> *non tamen abstinuit nec voci iraeque pepercit:*

“Here Priam, although he is already held in the middle of death, still did not hold back, and did not **spare his voice and his anger**.” *Parco* takes the **dative**: *voci iraeque*.

### Lines 535–539: the curse
He asks the gods to pay Pyrrhus what he deserves, “you who made me see my son's death face to face.” *Persolvant* and *reddant* are **subjunctives** that make a **wish**: may they pay.

### Lines 540–543: even Achilles
> *at non ille, satum quo te mentiris, Achilles*  
> *talis in hoste fuit Priamo; sed iura fidemque*  
> *supplicis erubuit*

“But that Achilles, whose son you **falsely say** you are, was not like this toward his enemy Priam; he **respected** the rights and the trust of a **suppliant**.”

Achilles gave back Hector's body for burial and sent Priam home safely. So Priam says: you can't be his son.

${steps({
  title: 'Translate “ut tandem ante oculos evasit et ora parentum, concidit.”',
  steps: [
    { title: 'Find the verbs', body: 'Evasit and concidit are both perfect indicative, third person singular.' },
    { title: 'What kind of ut?', body: 'Evasit is indicative, so ut means “when.” With tandem: when at last.' },
    { title: 'Prepositional phrase', body: 'Ante takes both accusatives, oculos and ora: before the eyes and faces. Parentum is genitive.' },
    { title: 'Main clause', body: 'Concidit: he fell. The subject is still Polites.' },
  ],
  answer: 'When at last he came out before the eyes and faces of his parents, he fell.',
})}`,
      blocks: [
        sentence('polites'),
        plot('Aeneid 2.526–558 in order',
          'Polites flees through the palace, wounded',
          'Polites falls dead in front of his parents',
          'Priam curses Pyrrhus and praises Achilles',
          'Priam throws a weak spear',
          'Pyrrhus drags Priam to the altar',
          'Priam’s body lies on the shore without a head'),
        sort('What does ut mean?', ['When or as', 'To (purpose)', 'After asking or ordering'],
          ['ut tandem ante oculos evasit', 'When or as', 'Evasit is indicative.'],
          ['ascendit ad me, ut me deiceret', 'To (purpose)', 'Deiceret is subjunctive and gives the reason why he came.'],
          ['Petis ut tibi avunculi mei exitum scribam', 'After asking or ordering', 'Petis is a verb of asking: you ask me to write.'],
          ['ut deprenderat oculis', 'When or as', 'Deprenderat is indicative: as he had caught them with his eyes.']),
      ],
      precheck: ask(
        'In “ut tandem ante oculos evasit,” how should you translate ut?',
        ['when', 'Evasit is indicative.'],
        ['in order that', 'Purpose needs a subjunctive, and evasit is indicative.'],
        ['so that, as a result', 'Result needs a subjunctive and usually a word like tam or adeo.'],
        ['although', 'That would be quamquam, as in line 533.'],
      ),
      checkpoints: [
        ask(
          'Why does Priam bring up Achilles?',
          ['Achilles respected him as a suppliant, so Pyrrhus looks worse than his father', 'Iura fidemque supplicis erubuit: he respected the rights and trust of a suppliant.'],
          ['Achilles is about to come and help him', 'Achilles is already dead.'],
          ['Priam blames Achilles for the death of Polites', 'Pyrrhus killed Polites.'],
          ['Priam wants to say that father and son are the same', 'At non ille … talis: that man was not like this.'],
        ),
        ask(
          'What does “nec voci iraeque pepercit” mean?',
          ['and he did not spare his voice and his anger', 'Parco takes the dative, so voci and irae are what he doesn’t hold back.'],
          ['and he did not prepare his voice for anger', 'Pepercit is from parco, spare. It isn’t from paro, prepare.'],
          ['and his voice and anger did not spare him', 'Voci and irae are dative. Priam is the subject.'],
          ['and he spared the angry voice of Pyrrhus', 'Nec makes it negative, and the voice is his own.'],
        ),
      ],
      revisit:
        'Ut + indicative = when, as. Ut + subjunctive = purpose, or what someone asks for. Parco + dative. Persolvant = may they pay. Priam: Achilles respected a ' +
        'suppliant, so Pyrrhus isn’t like him.',
    },
    {
      id: '6.1b',
      ced: 'STYL-1, 2.B, 3, 4.B, 4.C; Skill 2.A',
      title: 'Reading 6.1: Style and Scansion',
      minutes: 9,
      summary:
        'Find the devices in lines 526–558 and say what each one does. Then scan three lines. Elision drops the end of a word before a vowel or h, and every line has ' +
        'six feet.',
      body: String.raw`### Devices in this passage
| Device | Latin | What it does |
|---|---|---|
| **Anaphora** | *per tela, per hostis* | danger on every side |
| **Enjambment** | *lustrat / saucius.* | we learn late that he is wounded |
| **Chiasmus** (a-b-b-a) | *manu tenet et premit hasta* | the hunter closes in on both sides |
| **Alliteration** | *foedasti funere* | the *f* sounds spit out the insult |
| **Repetition** | *iam iamque* | “now, now”: every second he almost has him |

### Chiasmus twice
*Manu tenet et premit hasta*: **noun verb, verb noun**. In the line before, *ardens infesto vulnere Pyrrhus* puts **Pyrrhus** and his adjective around the hostile wound: a-b-b-a again.

### Synchysis: a-b-a-b
**Synchysis** weaves two pairs together instead of mirroring them. Ovid does it in the next reading:

> *lurida sollicitis praebebat lumina terris*

*Lurida* (a) *sollicitis* (b) … *lumina* (a) *terris* (b): “it gave **ghastly light** to the **worried lands**.” The bad light and the fear are mixed together.

### Which pairs?
1. Match each adjective to its noun by **case, number and gender**.
2. Label the pairs a and b.
3. Read the order: **a-b-b-a** is chiasmus, **a-b-a-b** is synchysis.

### Elision
When a word ends in a **vowel**, a **vowel + m** or a **diphthong**, and the next word starts with a **vowel**, a **diphthong** or **h**, the end of the first word is dropped.
- *saucius. illum ardens*: say *ill' ardens*.
- *telumque imbelle sine ictu*: say *telumqu' imbelle sin' ictu*. Two elisions.

### Dactylic hexameter
| Feet | Can be |
|---|---|
| **1 to 4** | dactyl (– ∪ ∪) or spondee (– –) |
| **5** | usually a dactyl |
| **6** | spondee or trochee (– ∪), always two syllables |

${steps({
  title: 'Scan line 529: saucius. illum ardens infesto vulnere Pyrrhus.',
  steps: [
    { title: 'Elisions', body: 'Illum ends in vowel + m, and ardens starts with a vowel: ill(um) ardens. No other gap elides.' },
    { title: 'First foot', body: 'Sau has a diphthong, so it is long. Ci and us are short: a dactyl.' },
    { title: 'Feet 2 to 4', body: 'il-l(um) ar, dens in, fes-to: every syllable is long, so three spondees.' },
    { title: 'The end', body: 'vul-ne-re is the usual dactyl in the fifth foot. Pyr-rhus is the last foot.' },
  ],
  answer: 'Dactyl, spondee, spondee, spondee, dactyl, last foot. The slow spondees come just when Pyrrhus gets close.',
})}

### From device to effect
Don't stop at the name. “There is enjambment” earns less than “*Saucius* is held back to the next line, so we hope for a moment that Polites will escape.”`,
      blocks: [
        scan('saucius'),
        sort('Which device is it?', ['Anaphora', 'Enjambment', 'Chiasmus (a-b-b-a)', 'Synchysis (a-b-a-b)'],
          ['per tela, per hostis', 'Anaphora', 'Per starts both phrases.'],
          ['manu tenet et premit hasta', 'Chiasmus (a-b-b-a)', 'Ablative, verb, verb, ablative.'],
          ['vacua atria lustrat / saucius', 'Enjambment', 'The sentence runs over into the next line.'],
          ['lurida sollicitis praebebat lumina terris', 'Synchysis (a-b-a-b)', 'Lurida goes with lumina, and sollicitis with terris.'],
          ['ardens infesto vulnere Pyrrhus', 'Chiasmus (a-b-b-a)', 'Ardens and Pyrrhus stand around infesto vulnere.'],
          ['pro scelere … pro talibus ausis', 'Anaphora', 'Pro starts both phrases.']),
        scan('weak'),
      ],
      precheck: ask(
        'Where is the elision in “telumque imbelle”?',
        ['The e of telumque drops before imbelle', 'Que ends in a vowel, and imbelle starts with one.'],
        ['The um of telum drops before que', 'Q is a consonant, so nothing drops there.'],
        ['The e of imbelle drops', 'The next word is sine, which starts with a consonant.'],
        ['There is no elision', 'A final vowel meets a first vowel here.'],
      ),
      checkpoints: [
        ask(
          'Which comment on “saucius” in line 529 would earn full credit in an essay?',
          ['It is held back to the next line, so the reader learns of the wound just when escape seems possible', 'It names what happens and explains the effect.'],
          ['It is an example of enjambment', 'Correct, but there is no effect.'],
          ['It is a dactyl', 'This is about the meter and explains nothing.'],
          ['It means that Pyrrhus is wounded', 'Saucius agrees with Polites.'],
        ),
        ask(
          'In “lurida sollicitis praebebat lumina terris,” which word does “sollicitis” describe?',
          ['terris', 'Both are dative plural: to the worried lands.'],
          ['lumina', 'Lumina is accusative plural neuter, like lurida.'],
          ['lurida', 'Lurida is an adjective too.'],
          ['praebebat', 'This is a verb. Sollicitis is an adjective.'],
        ),
      ],
      revisit:
        'Chiasmus a-b-b-a: manu tenet et premit hasta. Synchysis a-b-a-b: lurida sollicitis … lumina terris. Elision: vowel or vowel + m before a vowel or h. Name the ' +
        'device, then say what it does.',
    },
    {
      id: '6.1c',
      ced: 'CTXT-2.J, 3; STYL-1; INT-1, 2, 3; SUM-2',
      title: 'Reading 6.1: Pyrrhus, Homer and Rome (2.544–558)',
      minutes: 9,
      summary:
        'Priam throws a spear that does nothing, and Pyrrhus kills him at an altar. Vergil answers a famous scene in Homer, where Achilles pitied Priam. The headless ' +
        'body on the shore may also point to Pompey.',
      body: String.raw`### Lines 544–546: a useless spear
> *sic fatus senior telumque imbelle sine ictu*  
> *coniecit*

“So the old man spoke, and threw a **weak** spear **without force**.” It hangs uselessly (*nequiquam*) from the front of the shield.

### Lines 547–550: Pyrrhus answers
> *referes ergo haec et nuntius ibis*  
> *Pelidae genitori. illi mea tristia facta*  
> *degeneremque Neoptolemum narrare memento.*  
> *nunc morere.*

“Then you will take this report and go as a **messenger** to my father, the son of Peleus. Remember to tell him about my sad deeds and about Neoptolemus the **disgrace**. Now **die**.”

- *Pelidae*: the son of Peleus, **Achilles**, who is dead. So “go to him” means “die.” This is **sarcasm**.
- *morere*: **imperative** of a deponent verb, like *miserere*.

### Lines 550–553: at the altar
He drags Priam, who is trembling and **slipping in his son's blood**, to the altar. With his left hand he holds the old man's hair, and with his right he buries the sword in his side *capulo tenus*, **up to the hilt**.

A **suppliant** at an altar was under the protection of the gods. This killing is a crime against **men and gods**, the opposite of ***pietas***.

### Lines 554–558: the end of a king
> *iacet ingens litore truncus,*  
> *avulsumque umeris caput et sine nomine corpus.*

“He lies on the shore, a **huge trunk**, a head torn from the shoulders, and a body **without a name**.”

A moment ago he was *superbum regnatorem Asiae*, “the proud ruler of Asia.” The present tense *iacet* makes us look at him now.

### Text 1: Homer
In ***Iliad* 24**, Priam goes alone to the tent of Achilles to ask for the body of his son **Hector**. He kisses the hands that killed Hector. Achilles thinks of his own old father, they **weep together**, and he gives the body back.

| | Achilles in Homer | Pyrrhus in Vergil |
|---|---|---|
| **Priam comes as** | a suppliant | a suppliant at an altar |
| **He thinks of** | his own father | mocking his father |
| **He** | gives back a dead son | kills a son, then the father |

### Text 2: Roman history
**Pompey** was murdered in Egypt in 48 BCE, and his head was cut off and his body left on the **shore**. Ancient readers already saw him in this line. A Roman could think of the **civil wars**.

### And Aeneas?
In line 560 he says: *subiit cari genitoris imago*, “the image of my **dear father** came to me.” Unlike Pyrrhus, he goes home to save his family. That is *pietas*.

${steps({
  title: 'How does Vergil make the reader feel sympathy for Priam? Write one full citation.',
  steps: [
    { title: 'Claim', body: 'Vergil creates sympathy by showing how much the king has lost.' },
    { title: 'Latin and meaning', body: 'He ends as “sine nomine corpus,” a body without a name.' },
    { title: 'Explain', body: 'A few words before he was “regnatorem Asiae,” so the reader sees a king turned into something that nobody can recognize.' },
    { title: 'Context', body: 'In Homer even his enemy Achilles pitied him, so the cruelty of Pyrrhus seems worse.' },
  ],
  answer: 'The Latin has a meaning, the explanation uses a contrast inside the text, and Homer gives the context.',
})}`,
      blocks: [
        sentence('curse'),
        sort('Achilles in Homer, or Pyrrhus in Vergil?', ['Achilles', 'Pyrrhus'],
          ['He gives back Hector’s body', 'Achilles', 'Corpus … reddidit Hectoreum.'],
          ['He kills a son before his father’s eyes', 'Pyrrhus', 'Coram me cernere letum: face to face.'],
          ['He respects the rights of a suppliant', 'Achilles', 'Iura fidemque supplicis erubuit.'],
          ['He kills an old man at an altar', 'Pyrrhus', 'Altaria ad ipsa: right up to the altar.'],
          ['He weeps when he thinks of his father', 'Achilles', 'This happens in Iliad 24.'],
          ['He tells Priam to be his messenger to the dead', 'Pyrrhus', 'Nuntius ibis Pelidae genitori.']),
        scan('trunk'),
      ],
      precheck: ask(
        'What does Pyrrhus mean by “nuntius ibis Pelidae genitori”?',
        ['He is about to kill Priam, who can then report to dead Achilles', 'Pelides is Achilles, his father, who is already dead.'],
        ['He will let Priam go home with a message', 'Two lines later he says “nunc morere,” now die.'],
        ['He wants Priam to call Achilles for help', 'Achilles is dead. This is a cruel joke.'],
        ['He will send a messenger to Priam’s father', 'Pelidae means the son of Peleus, Achilles.'],
      ),
      checkpoints: [
        ask(
          'How does knowing Iliad 24 change the reading of this scene?',
          ['Achilles once pitied Priam, so his son’s cruelty stands out', 'Vergil lets Priam remind us of that scene.'],
          ['It shows that Priam killed Hector', 'Achilles killed Hector, Priam’s son.'],
          ['It proves that Pyrrhus is not really Greek', 'Priam says he isn’t like Achilles. It is an insult.'],
          ['It shows that Vergil translated Homer word for word', 'He uses the scene to make a contrast.'],
        ),
        ask(
          'Which Roman idea does the killing at the altar break most clearly?',
          ['Pietas, duty to gods and to people', 'A suppliant at an altar was under the gods’ protection.'],
          ['Frugality, living simply', 'Nothing here is about money or simple living.'],
          ['Hard work', 'This is a value, but it isn’t the point of the scene.'],
          ['Honesty', 'Pyrrhus is cruel. He doesn’t lie here.'],
        ),
      ],
      revisit:
        'Pyrrhus kills a suppliant at an altar: no pietas. Homer’s Achilles wept and gave back Hector. Sine nomine corpus recalls Pompey. Morere and miserere are ' +
        'imperatives of deponent verbs.',
    },
    {
      id: '6.2a',
      ced: 'CTXT-2.H, 3.A; Skill 2.B; VOC-1, 2; TRAN-1',
      title: 'Reading 6.2: Omens Before a Murder (Metamorphoses 15.783–802)',
      minutes: 9,
      summary:
        'Venus sees that Julius Caesar will be murdered. Ovid lists the signs: noises in the sky, blood in the rain, an owl, a bad sacrifice. The signs are clear, but ' +
        'nobody can stop fate.',
      body: String.raw`### The setting
**Julius Caesar** was killed on the Ides of March, **44 BCE**. **Venus** was the mother of Aeneas, and Caesar's family, the Julii, said that they came from her. At the end of the ***Metamorphoses***, she tries to save him. The gods can't break fate, but they can send **signs**.

### In the sky
> *arma ferunt inter nigras crepitantia nubes*  
> *terribilesque tubas auditaque cornua caelo*  
> *praemonuisse nefas*

“People say that weapons crashing among black clouds, and terrifying trumpets, and horns heard in the sky **gave warning of the crime**.” *Ferunt*, “they say,” starts an **indirect statement**: accusatives with the infinitive *praemonuisse*.

> *saepe faces visae mediis ardere sub astris,*  
> *saepe inter nimbos guttae cecidere cruentae*

“**Often** torches seemed to burn among the stars, **often** drops of blood fell in the rain.” (*visae* = *visae sunt*; *cecidere* = *ceciderunt*)

### On earth
> *tristia mille locis Stygius dedit omina bubo,*  
> *mille locis lacrimavit ebur*

“In a thousand places the **owl** of the Styx gave sad omens, in a thousand places **ivory wept**.” The ivory is the **statues** of the gods.

### At the altar
> *victima nulla litat*

“**No sacrifice** gives a good sign.” The entrails (*exta*) warn that a great upheaval is near.

### In the city at night
Dogs howl around the houses and temples, the **shades of the dead** (*umbrae silentum*) wander, and the city shakes.

### But fate wins
> *non tamen insidias venturaque vincere fata*  
> *praemonitus potuere deum*

“But the warnings of the gods **could not defeat** the plot and the fate to come.” *Deum* is an old genitive plural, the same as *deorum*. Drawn swords are carried into the **meeting place of the senate**.

### Romans and omens
| Sign | Where you have met it |
|---|---|
| **Weather and sky** | the lightning at the cave in *Aeneid* 4 |
| **Animals** | the two snakes that kill **Laocoön** in *Aeneid* 2 |
| **Dreams and ghosts** | the ghosts in Pliny 7.27 |

A bad omen could sometimes be **turned away** with the right ritual, but you had to **read it correctly** and act. The Trojans read the snakes in the wrong way. Here the signs are clear, and it doesn't help.

### The gods in this poem
| Roman | Greek | Role |
|---|---|---|
| **Jupiter** | Zeus | king of the gods, knows fate |
| **Venus** (*Cytherea*) | Aphrodite | goddess of love, mother of Aeneas |
| **Mars** | Ares | god of war, father of Romulus |
| **Apollo** | Apollo | music, medicine, prophecy, the sun |
| **Minerva** | Athena | crafts and war |
| **Mercury** | Hermes | messenger, merchants, thieves |`,
      blocks: [
        sentence('omens'),
        sort('What kind of sign is it?', ['Sky and weather', 'Animals', 'Statues and sacrifices', 'The dead'],
          ['guttae cecidere cruentae', 'Sky and weather', 'Drops of blood fall with the rain.'],
          ['Stygius dedit omina bubo', 'Animals', 'Bubo is an owl.'],
          ['victima nulla litat', 'Statues and sacrifices', 'The entrails of the animal give no good sign.'],
          ['umbras silentum erravisse', 'The dead', 'The shades of the silent wander.'],
          ['nocturnos ululasse canes', 'Animals', 'Dogs howl at night.'],
          ['lacrimavit ebur', 'Statues and sacrifices', 'Ivory statues weep.'],
          ['faces visae mediis ardere sub astris', 'Sky and weather', 'Torches seem to burn among the stars.']),
      ],
      precheck: ask(
        'In “arma ferunt … praemonuisse nefas,” what does ferunt mean?',
        ['they say', 'Fero can mean “report.” The accusative and infinitive after it show an indirect statement.'],
        ['they carry weapons', 'Arma is the subject of praemonuisse, not the object of ferunt.'],
        ['they bear the pain', 'No pain is mentioned. An indirect statement follows.'],
        ['weapons carry', 'Arma is accusative here.'],
      ),
      checkpoints: [
        ask(
          'What is the main point of “non tamen insidias … vincere … potuere”?',
          ['Even clear warnings from the gods could not change fate', 'Praemonitus deum is the subject: the warnings of the gods.'],
          ['The gods sent no warning', 'Ovid has just listed more than ten signs.'],
          ['Caesar defeated the plot', 'Non … vincere potuere: they could not defeat it.'],
          ['The senators didn’t believe in omens', 'The lines don’t say that.'],
        ),
        ask(
          'What does the repetition of “mille locis” add?',
          ['It shows that the signs are everywhere, so nobody could miss them', 'It makes the number and spread of the signs felt.'],
          ['It shows that exactly 2,000 owls were counted', 'Mille means a very large number here.'],
          ['It shows that the poet has run out of words', 'Repetition at the start of a clause is a deliberate device.'],
          ['It proves that the story is false', 'Ovid uses it to build up fear.'],
        ),
      ],
      revisit:
        'Ferunt + accusative + infinitive = people say that. Cecidere = ceciderunt. Deum = deorum. Omens come from the sky, animals, sacrifices, dreams. The signs are ' +
        'clear, but fate wins: Caesar dies in 44 BCE.',
    },
    {
      id: '6.2b',
      ced: 'GRAM-1.E, 1.J, 1.R; GRAM-2.G; TRAN-1; INT-1, 2, 3',
      title: 'Reading 6.2: Jupiter’s Answer and “I Shall Live” (15.807–879)',
      minutes: 10,
      summary:
        'Jupiter tells Venus that Caesar will become a god. Then Ovid claims that his own poem will live forever. Four review points: genitives, how long something ' +
        'lasts, the vocative, and result clauses.',
      body: String.raw`### Jupiter speaks
> *sola insuperabile fatum,*  
> *nata, movere paras?*

“Do you alone, **daughter**, plan to move fate, which can't be beaten?” *Nata* is **vocative**. So is *Cytherea* a few lines later.

He has read the tablets of fate himself. Caesar's time is over, but:

> *ut deus accedat caelo templisque colatur,*  
> *tu facies natusque suus*

“You and his son **will bring it about that** he comes to heaven as a god and is worshiped in temples.” The son is **Augustus**, whom Caesar adopted. This is praise for the man who ruled when Ovid wrote.

### Result clauses
**Ut** + subjunctive can show a **result**.
| Pattern | Example |
|---|---|
| after **so**: *adeo, ita, sic, tam, tantus, tot, talis* | *adeo solutus metu, ut … dictaret*: so free from fear that he dictated (Pliny 6.16) |
| after **make** or **happen**: *facio, efficio, fit, accidit* | *ut deus accedat … facies*: you will make it happen that he comes |

### Ovid's last lines
> *Iamque opus exegi, quod nec Iovis ira nec ignis*  
> *nec poterit ferrum nec edax abolere vetustas.*

“And now I have finished a **work** that neither the anger of Jupiter, nor fire, nor iron, nor **hungry old age** will be able to destroy.”

> *cum volet, illa dies, quae nil nisi corporis huius*  
> *ius habet, incerti spatium mihi finiat aevi*

“Let that day, which has a right to **nothing except this body**, end the span of my uncertain life **when it wants**.”

> *ore legar populi, perque omnia saecula fama,*  
> *siquid habent veri vatum praesagia, vivam.*

“I will be **read** on the lips of the people, and through all ages, in fame, if the prophecies of poets have **any truth**, **I shall live**.”

*Vivam* is the last word of a poem of about 12,000 lines. In 8 CE **Augustus** sent Ovid away to the Black Sea, so some readers hear the emperor in *Iovis ira*.

### Genitives: more than “of”
| Use | Example |
|---|---|
| **Part of a whole** | *siquid … **veri***: anything **of truth**, any truth; *unus **natorum*** |
| **Object of a noun** | ***corporis** huius ius*: a right **over** this body |
| **Description** (with an adjective) | *homines feros **magnaeque virtutis***: fierce men **of great courage** (Caesar, *Gallic War* 2.15) |
| **Possession** | ***Iovis** ira*: Jupiter's anger |

### How long? The accusative
> *una cum gente tot annos*  
> *bella gero*

“For **so many years** I have been waging war with one people.” Juno says this in *Aeneid* 1.47–48. *Tot annos* is accusative with **no preposition**.

${steps({
  title: 'Translate “siquid habent veri vatum praesagia, vivam.”',
  steps: [
    { title: 'Main verb', body: 'Vivam: I shall live. It is future, like legar before it.' },
    { title: 'The if clause', body: 'Siquid = si quid: if anything. After si, quid means “any.” The verb is habent, and its subject is praesagia.' },
    { title: 'First genitive', body: 'Veri goes with quid: anything of truth, so “any truth.”' },
    { title: 'Second genitive', body: 'Vatum goes with praesagia: the prophecies of poets.' },
  ],
  answer: 'If the prophecies of poets have any truth, I shall live.',
})}`,
      blocks: [
        sentence('work'),
        sort('Which use of the genitive?', ['Part of a whole', 'Object of a noun', 'Description', 'Possession'],
          ['siquid veri', 'Part of a whole', 'Quid with a genitive: any truth.'],
          ['corporis huius ius', 'Object of a noun', 'A right over this body.'],
          ['homines feros magnaeque virtutis', 'Description', 'Men of great courage. The genitive has its own adjective.'],
          ['Iovis ira', 'Possession', 'The anger belongs to Jupiter.'],
          ['unus natorum Priami', 'Part of a whole', 'One of the sons. (Priami is possession.)'],
          ['cupiditas regni', 'Object of a noun', 'Desire for a kingdom.']),
        cards(
          ['ut + subjunctive after tam, adeo, tantus', 'result: so … that'],
          ['facio, efficio, fit, accidit + ut', 'result: make or happen that'],
          ['tot annos', 'accusative: for so many years'],
          ['nata, Cytherea, filia', 'vocative: the person spoken to'],
          ['siquid veri', 'partitive genitive: any truth'],
        ),
      ],
      precheck: ask(
        'In “siquid habent veri,” why is veri genitive?',
        ['It goes with quid: any truth, literally anything of truth', 'This is a partitive genitive.'],
        ['It shows who owns the prophecies', 'That is vatum, of poets.'],
        ['It is the object of habent', 'The object is quid, which would be accusative.'],
        ['It describes a person of great truth', 'There is no person and no adjective with it.'],
      ),
      checkpoints: [
        ask(
          'What does Ovid claim in “quae nil nisi corporis huius ius habet”?',
          ['Death can take only his body, not his poem', 'The day of his death has a right to nothing except the body.'],
          ['Death can’t take his body', 'Nisi makes the body the one exception that death does get.'],
          ['His body has the right to choose the day', 'Quae refers to the day, dies.'],
          ['The law protects his body', 'Ius is the day’s right over the body.'],
        ),
        ask(
          'Which clause shows a result?',
          ['adeo solutus metu, ut omnes figuras dictaret', 'Adeo, “so,” points to a result with the subjunctive.'],
          ['ut tandem ante oculos evasit', 'Evasit is indicative: when he came out.'],
          ['ascendit ad me, ut me deiceret', 'This is a purpose: he came in order to change her mind.'],
          ['ut deprenderat oculis', 'Deprenderat is indicative: as he had caught.'],
        ),
      ],
      revisit:
        'Result: tam, adeo or tantus + ut + subjunctive, or facio ut. Genitive: part (quid veri), object (corporis ius), description (magnae virtutis), possession. ' +
        'Tot annos = for so many years. Vivam = I shall live.',
    },
    {
      id: '6.2c',
      ced: 'Skills 1.A–1.D; exam overview',
      title: 'Exam Review: Sight Reading and Time',
      minutes: 8,
      summary:
        'Half of the exam is multiple choice: 52 questions in 65 minutes, many about Latin you have never seen. The other half is five written questions in 115 ' +
        'minutes. Have a routine for sight reading and a time for every task.',
      body: String.raw`### Section I: 52 questions, 65 minutes, 50%
| Set | Questions | Weight |
|---|---|---|
| **Single questions** on a short sentence at sight | 20 | 18% |
| **Short sets**: 2 at sight, 2 from the syllabus | 12 | 12% |
| **Long sets**: 1 Pliny, 1 Vergil from the syllabus | 20 | 20% |

That is **75 seconds** per question. The single questions have at most **20 words** of Latin.

### Section II: 5 questions, 115 minutes, 48%
| Question | Task | Time |
|---|---|---|
| **1** | Short answers on a syllabus passage | 15 min |
| **2** | Literal translation, scored in **15 segments** | 15 min |
| **3** | Short essay on a syllabus passage | 25 min |
| **4** | Project prose passage | 30 min |
| **5** | Project poetry passage | 30 min |

The other 2% is the two project checkpoints.

### A routine for sight reading
1. **Find the verbs.** Person and number tell you what the subject can be.
2. **Find the nominative.** If there is none, the subject is in the verb.
3. **Mark the clauses.** *Ut, cum, si, qui* and participles start new parts.
4. **Match endings**, not positions. In poetry a word can stand far from its noun.
5. **Guess unknown words** from English words and from the story. Don't stop at them.

### Try it: Martial 1.32
> *Non amo te, Sabidi, nec possum dicere quare:*  
> *hoc tantum possum dicere, non amo te.*

“I **don't like** you, Sabidius, and I can't say why. I can say **only this**: I don't like you.” *Sabidi* is vocative. *Tantum* is an adverb here: only.

### Try it: Martial 5.43
> *Thais habet nigros, niveos Laecania dentes.*  
> *quae ratio est? emptos haec habet, illa suos.*

- *Nigros* and *niveos* both go with *dentes*, the last word: Thais has **black** teeth, Laecania **snow-white** ones.
- *Haec* is the one named **last** (Laecania), and *illa* is the one named **first** (Thais).

“What is the reason? This one has **bought** ones, that one has **her own**.”

${steps({
  title: 'Translate “emptos haec habet, illa suos.”',
  steps: [
    { title: 'Verb', body: 'Habet is singular. It works for both halves, although it is written once.' },
    { title: 'Subjects', body: 'Haec and illa are nominative feminine singular: this woman, that woman.' },
    { title: 'Objects', body: 'Emptos and suos are accusative plural masculine. Supply dentes from the line before.' },
    { title: 'Who is who?', body: 'Haec is the nearer one, Laecania. Illa is the farther one, Thais.' },
  ],
  answer: 'Laecania has bought teeth, and Thais has her own.',
})}

### Translate every word
In Question 2 each segment is right or wrong. Translate the **tense**, the **number** and the **case**, and don't leave out small words like *iam*, *tamen* and *-que*. Write literal English, even if it sounds stiff.`,
      blocks: [
        sort('Which question is it?', ['Question 1: short answer', 'Question 2: translation', 'Question 3: syllabus essay', 'Questions 4 and 5: project'],
          ['Scan a line of Vergil', 'Question 1: short answer', 'Scansion comes in the short answers if the passage is by Vergil.'],
          ['Translate about 35 words as literally as possible', 'Question 2: translation', 'It is scored in 15 segments.'],
          ['Summarize a passage from class in 4–5 sentences', 'Questions 4 and 5: project', 'This is Part A.'],
          ['Interpret 40–60 words from Pliny’s required letters', 'Question 3: syllabus essay', 'Question 3 uses Pliny or Vergil from the syllabus.'],
          ['Write 7–8 sentences with two citations and a fact', 'Questions 4 and 5: project', 'This is Part B.'],
          ['Name a stylistic device in a syllabus passage', 'Question 1: short answer', 'Short answers can ask about style and context.']),
        cards(
          ['Time per multiple-choice question', 'about 75 seconds (52 in 65 minutes)'],
          ['Time for Question 4 or 5', 'about 30 minutes each'],
          ['Segments in the translation', '15'],
          ['haec … illa', 'the latter … the former'],
          ['tantum as an adverb', 'only'],
        ),
      ],
      precheck: ask(
        'What should you look for first in a Latin sentence that you have never seen?',
        ['The verbs and their endings', 'They tell you the person, number and tense, and so what the subject can be.'],
        ['The first word', 'Latin word order is free. The first word may be an object.'],
        ['The longest word', 'Length says nothing about the job of a word.'],
        ['Every unknown word', 'Get the structure first, then guess from it.'],
      ),
      checkpoints: [
        ask(
          'In “Thais habet nigros, niveos Laecania dentes,” who has white teeth?',
          ['Laecania', 'Niveos … dentes is the object of Laecania’s half of the sentence.'],
          ['Thais', 'Habet nigros: she has black ones.'],
          ['Both women', 'The line makes a contrast between nigros and niveos.'],
          ['Neither woman', 'Niveos means white as snow.'],
        ),
        ask(
          'You have 30 minutes left and Questions 4 and 5 are still empty. What is the best plan?',
          ['Give both about 15 minutes, and write Part A of each first', 'Each is worth 9%, and Part A earns points quickly.'],
          ['Write a perfect Question 4 and leave Question 5 empty', 'This gives up 9% of the exam score.'],
          ['Go back and check Question 1', 'Empty questions earn nothing. Fill them first.'],
          ['Write only the context sentence for both', 'That is worth 2 of 11 points on each.'],
        ),
      ],
      revisit:
        '52 questions in 65 minutes, then 15, 15, 25, 30 and 30 minutes for the written ones. At sight: verbs, nominative, clauses, endings. Haec = the nearer, illa = ' +
        'the farther. In a translation every small word counts.',
    },
  ],
};

export default pack;
