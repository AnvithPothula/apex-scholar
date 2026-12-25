/**
 * AP Latin Unit 4: Teacher's Choice poetry, and Vergil's Aeneid, excerpts from Books 1 and 2 — study pack.
 *
 * Written against the AP Latin CED effective Fall 2025 (Readings 4.1–4.6). The textbook map lists no McCreary book for
 * Latin. The Latin is from Vergil, Aeneid 1.1–33, 88–107, 496–508 and 2.40–56, 201–249, Catullus 5, 85 and 101, and Ovid,
 * Metamorphoses 8 (public domain); the translations are literal and were written for this pack. The Teacher's Choice
 * readings differ from class to class, so 4.1–4.3 teach the skills on short famous poems.
 * Activities: a hexameter lab, a sentence lab, plot orders, a timeline, sorts and cards.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label, when: `${-year} BCE` })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sentence = (preset) => ({ type: 'sim', sim: 'sentence-lab', props: { preset } });
const scan = (preset) => ({ type: 'sim', sim: 'hexameter-lab', props: { preset } });

const pack = {
  slug: 'ap-latin/unit-4',
  subject: 'AP Latin',
  unit: 'Unit 4: Latin Poetry and Vergil’s Aeneid, Books 1 and 2',
  examWeight: 'no unit weighting (the exam is weighted by skill)',
  intro:
    'Unit 4 moves from prose to poetry. First you learn how poets bend word order and how to scan a line. Then the Aeneid begins: an exile, an angry goddess, ' +
    'a storm, a queen, and the night when Troy lets the horse in.',
  sections: [
    {
      id: '4.1',
      ced: 'VOC-1, 2; GRAM-1.A, 1.K, 2.S, 3.D, 3.F; SUM-1, 2; TRAN-1',
      title: 'Reading 4.1: How Latin Poetry Works',
      minutes: 9,
      summary:
        'Your teacher chooses this reading, so practice the skill. In poetry an adjective can stand far from its noun, prepositions and forms of sum disappear, and ' +
        'one idea has many words. Trust the endings, and find the verb first.',
      body: String.raw`### The endings hold the line together
In prose, words that belong together usually stand together. In poetry they often don't. Match them by **case, number and gender**.

> *Oraque caerulea patrium clamantia nomen*  
> *excipiuntur aqua* (Ovid, *Metamorphoses* 8.229–230)

- *ora … clamantia*: the mouth, calling out. Both are neuter plural.
- *caerulea … aqua*: by the blue **water**. Both are ablative.
- *patrium … nomen*: his father's name. Both are accusative.

So: “and his mouth, calling out his father's name, is caught by the blue water.” This is the death of Icarus.

### Six habits of poets
| Habit | Example |
|---|---|
| **No preposition** | *Italiam … venit*: he came **to** Italy |
| **No form of sum** | *O terque quaterque beati*: fortunate **are** they |
| **Short forms** | *deum* = *deorum*; *audierat* = *audiverat* |
| **-ere for -erunt** | *insonuere* = *insonuerunt*, they resounded |
| **-is for -es** | *omnis* can be accusative plural |
| **Plural for singular** | *ora*, literally “mouths,” for one mouth |

Watch **insonuere** and **tenuere**: they look like infinitives, but the stem is **perfect**.

### Reminders that matter in verse
- Some verbs take a case you don't expect. *equo ne credite*: do not trust **the horse**. *Credo* takes the **dative**.
- A **relative pronoun** can come late in its clause: *Troiae **qui** primus ab oris*. Its gender and number come from its antecedent, its case from its own clause.

### A poem in two lines
Catullus 85:

> *Odi et amo. quare id faciam, fortasse requiris.*  
> *nescio, sed fieri sentio et excrucior.*

${steps({
  title: 'Translate Catullus 85 literally.',
  steps: [
    { title: 'Count the verbs', body: 'There are eight: odi, amo, faciam, requiris, nescio, fieri, sentio, excrucior. Almost every word is a verb.' },
    { title: 'Line 1', body: 'Odi is perfect in form but present in meaning: I hate. Quare … faciam is an indirect question, so it is subjunctive: why I do it.' },
    { title: 'Line 2', body: 'Fieri is the infinitive of fio, in an indirect statement after sentio: I feel that it is happening. Excrucior is passive: I am tortured.' },
  ],
  answer: 'I hate and I love. Perhaps you ask why I do this. I don’t know, but I feel it happening, and I am tortured.',
})}

He begins with active verbs and ends with a **passive** one. He stops being the person who acts.`,
      blocks: [
        sort('Vergil has many words for one thing. Which thing is it?', ['Sea or water', 'Greeks', 'Trojans'],
          ['aequor, -oris (n.)', 'Sea or water', 'A level surface, so the sea.'],
          ['Danai, -orum', 'Greeks', 'Named after the hero Danaus.'],
          ['Teucri, -orum', 'Trojans', 'Named after Teucer, an ancestor of the Trojan kings.'],
          ['pontus, -i (m.)', 'Sea or water', 'A Greek word for the open sea.'],
          ['Achivi, -orum', 'Greeks', 'The Achaeans of Homer.'],
          ['Dardanidae', 'Trojans', 'The descendants of Dardanus.'],
          ['pelagus, -i (n.)', 'Sea or water', 'Another word that comes from Greek.'],
          ['unda, -ae (f.)', 'Sea or water', 'A wave.']),
        cards(['celo, -are', 'to hide, conceal'], ['custodio, -ire', 'to guard, watch over'], ['defessus, -a, -um', 'worn out, tired'], ['demonstro, -are', 'to point out, show'], ['iacio, -ere, ieci, iactum', 'to throw'], ['laetitia, -ae (f.)', 'joy, happiness'], ['lectus, -i (m.)', 'couch, bed'], ['pello, -ere, pepuli, pulsum', 'to push, drive, beat'], ['periculosus, -a, -um', 'dangerous'], ['persuadeo, -ere (+ dative)', 'to persuade'], ['quot', 'how many, as many as'], ['rideo, -ere, risi, risum', 'to laugh, smile'], ['vacuus, -a, -um', 'empty, free from']),
      ],
      precheck: ask(
        'How do you find the noun that a Latin adjective describes in poetry?',
        ['Match case, number and gender', 'The two words can be far apart, but their forms agree.'],
        ['Take the nearest noun', 'In poetry the nearest noun is often the wrong one.'],
        ['Take the noun right after it', 'That is an English habit.'],
        ['Match the last letters', 'Endings can look different: ingentem agrees with hastam.'],
      ),
      checkpoints: [
        ask(
          'In “insonuere cavae … cavernae,” what is insonuere?',
          ['A perfect: they resounded', 'It is a short form of insonuerunt, built on the perfect stem insonu-.'],
          ['A present infinitive: to resound', 'The present infinitive is insonare.'],
          ['A command: resound!', 'The stem insonu- is perfect.'],
          ['A future: they will resound', 'There is no future ending here.'],
        ),
        ask(
          'In “Oraque caerulea patrium clamantia nomen excipiuntur aqua,” caerulea describes:',
          ['aqua', 'Both are ablative singular feminine: by the blue water.'],
          ['ora', 'Ora is neuter plural, and it goes with clamantia. Meter shows that caerulea has a long final a here.'],
          ['nomen', 'Nomen is neuter singular and goes with patrium.'],
          ['Icarus', 'He isn’t named in this line.'],
        ),
      ],
      revisit:
        'Match endings, not neighbors. Poets drop prepositions and sum, use deum for deorum, -ere for -erunt and -is for -es. Many words for sea, Greeks and ' +
        'Trojans. Credo takes the dative. Odi et amo ends in a passive verb.',
    },
    {
      id: '4.2',
      ced: 'GRAM-1.L, 1.O; GRAM-2.E, 2.G, 2.H, 2.J; SUM-1, 2; TRAN-1',
      title: 'Reading 4.2: Commands and Warnings in Ovid',
      minutes: 9,
      summary:
        'Daedalus teaches his son to fly. His speech has almost every use of the subjunctive that you need, plus commands and an ablative absolute made of two nouns. ' +
        'Practice telling them apart.',
      body: String.raw`### The story
Daedalus, a great craftsman, is trapped on **Crete**. King Minos controls land and sea, so he makes wings of feathers and **wax** for himself and his son Icarus. Before they leave, he warns the boy (*Metamorphoses* 8.203–208):

> *'medio' que 'ut limite curras,*  
> *Icare,' ait 'moneo, ne, si demissior ibis,*  
> *unda gravet pennas, si celsior, ignis adurat:*  
> *inter utrumque vola.'*

“I advise you, Icarus, to run along the middle path, so that, if you go too low, the water won't weigh down your wings, and if too high, the fire won't burn them. **Fly between the two.**”

Icarus enjoys his flight too much, leaves his leader and goes higher. The sun melts the wax.

### Which kind of command?
| Form | Latin | English |
|---|---|---|
| **Imperative** | *vola*, *carpe viam* | Fly! Take the path! |
| **ne + imperative** (poetry) | *equo ne credite* | Do not trust the horse! |
| **Subjunctive in a main clause** | *Vivamus … atque amemus* | **Let us** live and love (Catullus 5) |
| **Indirect command** | *ut … curras … moneo* | I advise you **to** run |

### Purpose or result?
- **Purpose:** *ut* or *ne* with the subjunctive. Why does he do it?
- **Result:** *ut* or *ut non*, after a word like *tam, ita, sic, adeo, tantus, tot, talis*. What happens because of it?

A signal word such as *tantus* tells you to expect a **result**. A purpose clause has no such word, and its “not” is **ne**.

### Two ablatives to review
- **Ablative absolute with two nouns.** *me duce carpe viam*: “**with me as your leader**, take the path.” There is no participle, because *sum* has none. You supply “being.”
- **Ablative of respect.** *forma pulcherrima Dido*: Dido, very beautiful **in appearance**.

${steps({
  title: 'Translate: postquam manus ultima coepto inposita est, geminas opifex libravit in alas ipse suum corpus.',
  steps: [
    { title: 'The postquam clause', body: 'Manus ultima is the subject: the last hand, or the final touch. Inposita est is perfect passive. Coepto is dative: on the work begun.' },
    { title: 'Main verb and subject', body: 'Libravit: he balanced. Opifex … ipse: the craftsman himself.' },
    { title: 'Match the split pair', body: 'Geminas goes with alas, four words later: on the twin wings.' },
    { title: 'Object', body: 'Suum corpus: his own body.' },
  ],
  answer: 'After the final touch was put on the work, the craftsman himself balanced his own body on the twin wings.',
})}`,
      blocks: [
        sentence('wings'),
        sort('What is the verb in bold capitals doing?', ['Direct command', 'Indirect command', 'Purpose', '“Let us …”'],
          ['inter utrumque VOLA', 'Direct command', 'An imperative: fly between the two.'],
          ['ut limite CURRAS … moneo', 'Indirect command', 'Ut and the subjunctive after moneo.'],
          ['ne … unda GRAVET pennas', 'Purpose', 'So that the water won’t weigh down your wings.'],
          ['VIVAMUS, mea Lesbia', '“Let us …”', 'A subjunctive in the main clause: let us live.'],
          ['me duce CARPE viam', 'Direct command', 'An imperative: take the path.'],
          ['ut te postremo DONAREM munere', 'Purpose', 'Catullus came so that he might give his brother the last gift.']),
      ],
      precheck: ask(
        'What does “me duce” mean in “me duce carpe viam”?',
        ['with me as your leader', 'It is an ablative absolute made of a pronoun and a noun.'],
        ['lead me', 'Duce is a noun here, the ablative of dux.'],
        ['by my own leader', 'That would need meo duce.'],
        ['my leader is', 'Both words are ablative, so neither is a subject.'],
      ),
      checkpoints: [
        ask(
          'What tells you that an ut clause shows a result?',
          ['A word such as tam, adeo or tantus in the main clause', 'These words set up “so … that.”'],
          ['The subjunctive', 'Purpose clauses and indirect commands use it too.'],
          ['The word ne', 'Ne makes a purpose clause or a command negative. A result uses ut non.'],
          ['A verb like moneo or impero', 'Those introduce indirect commands.'],
        ),
        ask(
          'Which is the best translation of “Vivamus … atque amemus”?',
          ['Let us live and let us love', 'These are subjunctives in a main clause, first person plural.'],
          ['We live and we love', 'That would be vivimus and amamus.'],
          ['We will live and we will love', 'That would be vivemus and amabimus.'],
          ['Live and love!', 'An imperative would be second person: vivite, amate.'],
        ),
      ],
      revisit:
        'Vola = fly; ut curras moneo = I advise you to run; ne gravet = so that it won’t weigh down; vivamus = let us live. Tantus or tam points to a result. ' +
        'Me duce = with me as leader. Forma = in appearance.',
    },
    {
      id: '4.3',
      ced: 'GRAM-1.B, 1.C, 1.H, 1.J, 2.H; INT-1–7; TRAN-1',
      title: 'Reading 4.3: Interpreting a Poem',
      minutes: 9,
      summary:
        'Catullus travels far to his brother’s grave. Use his poem to practice the skill of this reading: make a claim about meaning, purpose or attitude, cite Latin, ' +
        'say what it means, and explain how it supports your claim.',
      body: String.raw`### Catullus 101
Catullus's brother died in the **Troad**, the land around Troy. The poet comes to the tomb with the traditional gifts.

> *Multas per gentes et multa per aequora vectus*  
> *advenio has miseras, frater, ad inferias,*  
> *ut te postremo donarem munere mortis*  
> *et mutam nequiquam alloquerer cinerem.*

“Carried through many peoples and over many seas, I come, brother, to these sad funeral rites, to present you with the last gift of death, and to speak in vain to silent ash.”

And the last two lines:

> *accipe fraterno multum manantia fletu,*  
> *atque in perpetuum, frater, ave atque vale.*

“Receive them, dripping with many tears from your brother, and forever, brother, hail and farewell.”

(*inferiae*, offerings to the dead; *mutus*, silent; *nequiquam*, in vain; *cinis*, ash; *mano*, to drip; *fletus*, weeping)

### Read the evidence
- **Repetition.** *Multas … multa* makes the journey feel long. *Frater* comes back again and again: he keeps calling someone who can't answer.
- **Purpose clause.** *ut … donarem … alloquerer*: he says **why** he came.
- **One small word.** *nequiquam* admits that the purpose will fail.
- **Two greetings.** *ave atque vale* puts hello and goodbye side by side. This visit is both.

### Build an interpretation

${steps({
  title: 'What is the speaker’s attitude to the ritual?',
  steps: [
    { title: 'Claim', body: 'He performs the ritual with care although he knows that it can’t reach his brother.' },
    { title: 'Latin with its meaning', body: '“mutam nequiquam alloquerer cinerem”: to speak in vain to silent ash.' },
    { title: 'Explain', body: 'Mutam and nequiquam say that no answer will come. The verb still sits in a purpose clause, so speaking is exactly what he came to do.' },
    { title: 'Add style or context', body: 'He calls out to frater more than once, as if his brother could hear. The gifts follow the custom of their ancestors, so he does his duty as well as showing his grief.' },
  ],
  answer: 'He knows the rite is useless to the dead, and he does it anyway, out of love and duty.',
})}

### Grammar to review
- **Nominative twice.** When a verb such as *sum* links two ideas, both are nominative: *Dido erat regina*, Dido was the queen. The context tells you which one is the subject.
- **Dative with sum:** *est mihi* means “I have.”
- **Accusative of time:** *multos annos*, **for** many years. Vergil can add *per*: *multosque per annos errabant*.

### Why it fits the *Aeneid*
Look for the same ideas in the next readings: travel over many seas, a dead family at Troy, and duty to the dead and the gods.`,
      blocks: [
        sort('Which part of an interpretation is it?', ['Claim', 'Latin with its meaning', 'Explanation'],
          ['The speaker feels that words are useless but necessary.', 'Claim', 'It answers a question about attitude.'],
          ['“Multas per gentes”: through many peoples.', 'Latin with its meaning', 'It quotes and translates.'],
          ['Repeating the word for “many” makes the reader feel how far he came for a short visit.', 'Explanation', 'It says what the Latin does.'],
          ['The poem turns a public custom into a private goodbye.', 'Claim', 'It is an idea that you could argue about.'],
          ['“ave atque vale”: hail and farewell.', 'Latin with its meaning', 'It quotes more than one word and translates it.'],
          ['Because the greeting and the goodbye come together, the meeting ends as soon as it starts.', 'Explanation', 'It connects the words to an effect.']),
      ],
      precheck: ask(
        'Which of these is an interpretation, and not a summary?',
        ['The poem shows that ritual can express love even when it changes nothing', 'It makes a claim that needs evidence.'],
        ['Catullus travels to his brother’s tomb', 'This says what happens.'],
        ['The poem has ten lines', 'This is a fact about the form.'],
        ['Cinerem means ash', 'This is vocabulary.'],
      ),
      checkpoints: [
        ask(
          'What does the clause “ut te postremo donarem munere mortis” show?',
          ['Why he came', 'It is a purpose clause: to present you with the last gift of death.'],
          ['What happened because he came', 'There is no word like tam or ita.'],
          ['What his brother told him to do', 'No verb of commanding introduces it.'],
          ['When he came', 'A time clause with ut would have an indicative verb.'],
        ),
        ask(
          'Which piece of Latin best supports the claim that the speaker expects no answer?',
          ['mutam nequiquam alloquerer cinerem', 'Silent ash, spoken to in vain.'],
          ['multa per aequora vectus', 'This shows the length of the journey.'],
          ['advenio has miseras … ad inferias', 'This says where he comes and that the rites are sad.'],
          ['accipe fraterno multum manantia fletu', 'This asks his brother to receive the gifts.'],
        ),
      ],
      revisit:
        'Claim, Latin with its meaning, explanation, then style or context. Catullus 101: long journey, last gifts, silent ash, ave atque vale. Ut donarem shows ' +
        'purpose; nequiquam says it will fail.',
    },
    {
      id: '4.4a',
      ced: 'VOC-1, 2; SUM-1, 2; STYL-5.B, 5.C',
      title: 'Reading 4.4: The Epic Begins (1.1–11)',
      minutes: 9,
      summary:
        'Eleven lines set up the whole poem. A man driven by fate travels from Troy to Italy. He suffers because of Juno’s anger, and his struggles lead to Rome. Then ' +
        'Vergil asks the Muse why a goddess would hurt a man known for his sense of duty.',
      body: String.raw`### The text

> *Arma virumque cano, Troiae qui primus ab oris*  
> *Italiam, fato profugus, Laviniaque venit*  
> *litora, multum ille et terris iactatus et alto*  
> *vi superum saevae memorem Iunonis ob iram;*

“I sing of arms and of a man, who first came from the coast of Troy, an exile because of fate, to Italy and the shores of Lavinium. He was much thrown about on land and on the deep by the force of the gods, because of the unforgetting anger of savage Juno.”

### What follows (lines 5–11)
- He suffered much in **war** too, until he could found a city and bring his **gods** to Latium.
- From this come the **Latin race**, the fathers of **Alba**, and the walls of high **Rome**.
- **Musa, mihi causas memora:** “Muse, tell me the reasons.” What hurt Juno so much that she forced a man *insignem pietate*, **outstanding for his devotion**, to go through so many troubles?
- *Tantaene animis caelestibus irae?* “Do heavenly minds have such great anger?”

### Three words to remember
| Word | Why it matters |
|---|---|
| ***fatum*** | What must happen. Aeneas is an exile **because of** fate, and Rome is its goal |
| ***ira*** | Juno's anger. It can't change fate, but it can cause pain and delay |
| ***pietas*** | Duty to gods, family and country. It is the main quality of Aeneas |

### How an epic starts
Greek and Roman epics are long stories in verse. By custom they begin with:
1. a **proem**, a preface that gives the subject
2. an **invocation** of the Muse
3. a start **in medias res**, in the middle of the action

When the story opens, Troy has already fallen, and the Trojans have been at sea for years. We hear about the fall of Troy only in Book 2.

### Vergil and Homer
*Arma* points to the ***Iliad***, a poem of war. *Virum* points to the ***Odyssey***, whose first word is “man.” Vergil claims a place beside Homer in two words. He also changes the model: Homer's Odysseus goes **home**, but Aeneas has lost his home and must **found** a new one.

### Word order in line 4
*saevae memorem Iunonis … iram*: the adjectives come first and the nouns after, in the pattern **a-b-a-b**. *Saevae* goes with *Iunonis*, and *memorem* with *iram*. So it is the **anger** that remembers. You will meet the name for this pattern, **synchysis**, in Reading 4.6.`,
      blocks: [
        sentence('proem'),
        sort('Fate, migration or divine anger?', ['Fate', 'Migration', 'Divine anger'],
          ['fato profugus (only the first word)', 'Fate', 'Fato: by fate, because of fate.'],
          ['Italiam … venit', 'Migration', 'He came to Italy.'],
          ['saevae memorem Iunonis ob iram', 'Divine anger', 'Because of the unforgetting anger of savage Juno.'],
          ['Tantaene animis caelestibus irae?', 'Divine anger', 'Do heavenly minds have such great anger?'],
          ['terris iactatus et alto', 'Migration', 'Thrown about on land and on the deep.'],
          ['quo numine laeso', 'Divine anger', 'What insult to her divine power? Her will has been hurt.']),
        cards(['cano, -ere, cecini, cantum', 'to sing (of)'], ['fatum, -i (n.)', 'fate, destiny'], ['iacto, -are', 'to throw, toss'], ['memor, -oris', 'mindful, remembering'], ['moenia, -ium (n. pl.)', 'city walls'], ['gens, gentis (f.)', 'race, clan'], ['laedo, -ere, -si, -sum', 'to hurt, injure'], ['doleo, -ere', 'to hurt, grieve'], ['volvo, -ere, volvi, volutum', 'to roll, turn'], ['Latium, -i (n.)', 'Latium, the region around Rome'], ['Teucri, -orum', 'the Trojans']),
      ],
      precheck: ask(
        'Who is the “man” in “Arma virumque cano”?',
        ['Aeneas', 'The Trojan who reaches Italy. Vergil doesn’t name him until line 92.'],
        ['Augustus', 'The poem honors him, but he lived centuries after the story.'],
        ['Ulysses', 'He is the man of Homer’s Odyssey.'],
        ['Vergil himself', 'He is the speaker of cano.'],
      ),
      checkpoints: [
        ask(
          'In “saevae memorem Iunonis ob iram,” what does memorem describe?',
          ['iram', 'Both are accusative singular feminine: the anger that remembers.'],
          ['Iunonis', 'Iunonis is genitive and goes with saevae.'],
          ['virum', 'He is the one who suffers. Memorem stands inside the ob phrase.'],
          ['Musa', 'She is called on four lines later.'],
        ),
        ask(
          'Why does Vergil ask the Muse a question about Juno?',
          ['It is strange that a goddess persecutes a man known for his devotion', 'He calls Aeneas insignem pietate and then asks if gods can be so angry.'],
          ['He has forgotten who Juno is', 'He names her in line 4.'],
          ['He wants the Muse to stop Juno', 'He asks for the causes, not for help against her.'],
          ['He doubts that Aeneas reached Italy', 'He says in line 2 that he came there.'],
        ),
      ],
      revisit:
        'Proem, invocation, in medias res. Arma = Iliad, virum = Odyssey. Fato profugus: exile because of fate. Memorem goes with iram. Pietas is Aeneas’ quality. The ' +
        'question: why is Juno so angry?',
    },
    {
      id: '4.4b',
      ced: 'VOC-1, 2; SUM-1; CTXT-3.A, 3.E, 3.F; GRAM-1.L',
      title: 'Reading 4.4: Why Juno Is Angry (1.12–33)',
      minutes: 9,
      summary:
        'Juno loves Carthage and hopes that it will rule the world. She has heard that descendants of the Trojans will destroy it. She also has old reasons to hate ' +
        'Troy: the judgment of Paris and the honors given to Ganymede.',
      body: String.raw`### The city she loves (lines 12–18)
> *Urbs antiqua fuit, Tyrii tenuere coloni,*  
> *Karthago*

“There was an ancient city, colonists from Tyre held it: Carthage.” It faces Italy and the mouth of the Tiber from far away. It is **rich in resources** and **fierce in the pursuit of war**. People say that Juno loved it more than any other land, even **Samos**. Her weapons and her chariot were there. She wanted it to rule the nations, **if the Fates allow it** (*si qua Fata sinant*).

### The reasons for her anger
| Reason | Latin |
|---|---|
| **The future:** a race of Trojan blood will overthrow Carthage | *Tyrias olim quae verteret arces* |
| **The war:** she fought for her Greeks at Troy | *pro caris … Argis* |
| **The judgment of Paris:** her beauty was insulted | *spretaeque iniuria formae* |
| **The race she hates:** Troy's kings descend from a son of Jupiter by another woman | *genus invisum* |
| **Ganymede:** a Trojan prince whom Jupiter carried off and honored | *rapti Ganymedis honores* |

*manet alta mente repostum*: it stays stored deep in her mind. This is the **memorem iram** of line 4.

### The judgment of Paris
Juno, Minerva and Venus argued about who was the most beautiful. They chose **Paris**, a Trojan prince, as judge. He picked **Venus**, and she made **Helen**, the queen of Sparta, fall in love with him. That led to the Trojan War.

### Fate is stronger
The **Fates** (*Parcae*) were three goddesses who controlled how long people live and what they do and suffer. Juno knows it: *sic volvere Parcas*, “so the Fates unroll it.” She can't win, but she can keep the Trojans **far from Latium** (*arcebat longe Latio*). They wander for many years over all the seas.

### The last line
> *Tantae molis erat Romanam condere gentem.*

“It was such a great task to found the Roman race.” *Tantae molis* is genitive: literally, “it was **of such great weight**.”

### Grammar to notice
- *dives opum*: rich **in** resources. *Dives* takes a **genitive**.
- *studiisque asperrima belli*: *studiis* is an **ablative of respect**, very fierce **in** its pursuit of war.
- *deum* and *superum* are genitive **plurals**: of the gods.
- *Danaum atque immitis Achilli*: “**of** the Greeks and **of** cruel Achilles.” The survivors are what the Greeks left behind.`,
      blocks: [
        sentence('rumor'),
        sort('Is her reason about the past or the future?', ['Past insult', 'Fear for the future'],
          ['iudicium Paridis', 'Past insult', 'The judgment of Paris started before the war.'],
          ['Tyrias olim quae verteret arces', 'Fear for the future', 'A race that will one day overturn the strongholds of Carthage.'],
          ['rapti Ganymedis honores', 'Past insult', 'Jupiter honored a Trojan boy.'],
          ['populum late regem … venturum excidio Libyae', 'Fear for the future', 'A people that rules widely will come to destroy Libya.'],
          ['spretaeque iniuria formae', 'Past insult', 'The insult to her beauty, which was rejected.']),
        cards(['antiquus, -a, -um', 'ancient, old'], ['colo, -ere, colui, cultum', 'to care for, live in, cherish'], ['ops, opis (f.)', 'power; (pl.) wealth, resources'], ['currus, -us (m.)', 'chariot'], ['tendo, -ere, tetendi, tentum', 'to stretch, aim'], ['sanguis, -inis (m.)', 'blood'], ['arx, arcis (f.)', 'citadel, stronghold'], ['olim', 'once; one day'], ['superbus, -a, -um', 'proud'], ['vetus, -eris', 'old'], ['carus, -a, -um', 'dear'], ['dolor, -oris (m.)', 'pain, grief'], ['iniuria, -ae (f.)', 'injustice, insult'], ['Danai, -orum', 'the Greeks'], ['erro, -are', 'to wander']),
      ],
      precheck: ask(
        'What has Juno heard about the future of Carthage?',
        ['A people of Trojan descent will destroy it', 'They are the Romans, though she hears only of Trojan blood.'],
        ['Dido will give it to the Greeks', 'Dido isn’t mentioned in these lines.'],
        ['It will conquer Rome', 'That is her hope, not the prophecy.'],
        ['Neptune will flood it', 'The danger comes from people.'],
      ),
      checkpoints: [
        ask(
          'In “dives opum studiisque asperrima belli,” why is studiis ablative?',
          ['It shows in what respect Carthage is fierce', 'Very fierce in its pursuit of war.'],
          ['It shows where Carthage is', 'Studium is a pursuit, not a place.'],
          ['It is the object of a preposition', 'There is no preposition.'],
          ['It is the agent of a passive verb', 'There is no passive verb, and an agent would be a person with ab.'],
        ),
        ask(
          'What can Juno do about the fate of the Trojans?',
          ['Delay it and make them suffer', 'She keeps them far from Latium for many years, but they still arrive.'],
          ['Cancel it', 'She herself knows that the Fates have decided.'],
          ['Nothing at all', 'Her anger drives them over all the seas.'],
          ['Give Rome to the Greeks', 'Nothing in the text suggests this.'],
        ),
      ],
      revisit:
        'Juno loves Carthage and fears a race of Trojan blood. Old insults: Paris chose Venus; Ganymede was honored. The Parcae decide, she only delays. Tantae molis ' +
        'erat: so great a task. Studiis = in respect to pursuits.',
    },
    {
      id: '4.4c',
      ced: 'STYL-4.A, 4.B, 4.C',
      title: 'Reading 4.4: Scanning Dactylic Hexameter',
      minutes: 12,
      summary:
        'Every line of the Aeneid has six feet. Mark the elisions, mark the long syllables, and divide from left to right. The first four feet are dactyls or spondees, ' +
        'the fifth is usually a dactyl, and the last has two syllables.',
      body: String.raw`### The feet
| Foot | Pattern | Where |
|---|---|---|
| **Dactyl** | long, short, short (– ∪ ∪) | Feet 1–5 |
| **Spondee** | long, long (– –) | Feet 1–4, rarely 5, and 6 |
| **Trochee** | long, short (– ∪) | Foot 6 only |

**Hexameter** means “six measures.” Every foot starts with a **long** syllable.

### When is a syllable long?
1. **By nature:** it has a long vowel, or a **diphthong** (*ae, au, oe, eu*).
2. **By position:** its vowel comes before **two consonants**, even if the second one starts the next word. **x** counts as two.

Otherwise it is **short**.

Some details:
- **h** doesn't count as a consonant. **qu** counts as one.
- A stop (*p, b, t, d, c, g*) with **l** or **r** can count as one consonant. So the *a* of *patrum* can be short.
- **i** before a vowel can be a consonant: *iam*, *Troiae*, *iactatus*.

### Elision
When a word ends in a **vowel**, a **vowel + m**, or a **diphthong**, and the next word starts with a **vowel** or **h**, the end of the first word is dropped in reading.

- *multum ille* is read *mult' ille*

### A method that works

${steps({
  title: 'Scan: litora, multum ille et terris iactatus et alto (1.3).',
  steps: [
    { title: 'Elisions', body: 'multum ille and ille et. You read: litora mult’ ill’ et terris iactatus et alto.' },
    { title: 'Mark the end first', body: 'The last two syllables are foot 6: al-to. The three before them should be a dactyl: ta-tus et.' },
    { title: 'Foot 1', body: 'li-to-ra: long, short, short. A dactyl.' },
    { title: 'What is left', body: 'mult’ il | l’ et ter | ris iac. All six syllables are long, so there are three spondees.' },
  ],
  answer: 'D-S-S-S-D-S',
})}

### Count to check
A line has 13 to 17 syllables after elision. Five of its feet can be dactyls, so **syllables − 12 = the number of dactyls**. Line 1.3 has 14 syllables, so it has two.

### On the exam
Question 1 of the free-response section can ask you to **indicate the scansion** of a line of Vergil. It is worth one point, and **all six feet must be right**. You can type:
- names or letters for the feet: **D-S-S-S-D-S**
- marks: **-** for long and **u** for short
- **L** for long and **S** for short

Be careful with **S**. It means *spondee* when you name feet, and *short* when you mark syllables. Use one system for the whole line.

### Why it helps you read
- **Case.** A long final *-a* is ablative, and a short one is nominative or neuter plural. That is how you know that *caerulea* goes with *aqua*.
- **Meaning.** Dactyls can feel fast, and spondees slow or heavy. Always connect the rhythm to what the line **says**.`,
      blocks: [
        scan('arma'),
        sort('Is the first syllable long or short?', ['Long by nature', 'Long by position', 'Short'],
          ['cae- in caelum', 'Long by nature', 'Ae is a diphthong.'],
          ['ar- in arma', 'Long by position', 'The vowel comes before r and m.'],
          ['ca- in cano', 'Short', 'A short vowel before one consonant.'],
          ['mul- in multum', 'Long by position', 'The vowel comes before l and t.'],
          ['vi- in virum', 'Short', 'A short vowel before one consonant.'],
          ['au- in audierat', 'Long by nature', 'Au is a diphthong.']),
      ],
      precheck: ask(
        'How many feet does a line of dactylic hexameter have?',
        ['Six', 'Hex- is Greek for six.'],
        ['Five', 'That is a pentameter.'],
        ['Twelve', 'Twelve is the smallest number of syllables that six feet could have.'],
        ['It changes from line to line', 'The number of syllables changes. The number of feet doesn’t.'],
      ),
      checkpoints: [
        ask(
          'What is the pattern of “Tantae molis erat Romanam condere gentem”?',
          ['S-D-S-S-D-S', 'Tan-tae | mo-lis e | rat Ro | ma-nam | con-de-re | gen-tem.'],
          ['D-D-S-S-D-S', 'Tantae has the diphthong ae, so the first foot is long, long.'],
          ['S-S-D-S-D-S', 'Lis is short before the vowel of erat, so the second foot is a dactyl.'],
          ['S-S-S-S-D-S', 'That would have 13 syllables. This line has 14.'],
        ),
        ask(
          'Where is there an elision?',
          ['ecce autem', 'Ecce ends in a vowel, and autem starts with one.'],
          ['ab oris', 'Ab ends in a consonant.'],
          ['salo iamque', 'The i of iamque is a consonant.'],
          ['tranquilla per', 'Per starts with a consonant.'],
        ),
      ],
      revisit:
        'Six feet: 1–4 dactyl or spondee, 5 usually dactyl, 6 two syllables. Long by nature or before two consonants. Elide vowel or vowel + m before vowel or h. ' +
        'Syllables − 12 = dactyls. The exam wants all six feet right.',
    },
    {
      id: '4.4d',
      ced: 'CTXT-1.A, 1.C, 1.D, 1.E, 3.A, 3.B',
      title: 'Reading 4.4: Vergil, Augustus and the Gods',
      minutes: 8,
      summary:
        'Vergil wrote after decades of civil war, when Octavian had become Augustus. The Aeneid gives Rome and its first emperor a divine origin. The Roman gods match ' +
        'the Greek ones, with new names.',
      body: String.raw`### Vergil (70–19 BCE)
He wrote the ***Eclogues*** (also called *Bucolics*), the ***Georgics*** and the ***Aeneid***. Educated Romans knew his work in his own lifetime.

### From Republic to Empire
1. **Julius Caesar** came back from Gaul, started a civil war and became dictator (49–45 BCE).
2. He was assassinated in **44 BCE**.
3. Three men formed the **Second Triumvirate**: **Octavian**, **Mark Antony** and **Lepidus**. Their side beat Caesar's killers at **Philippi**.
4. The three then struggled for power. Octavian defeated Antony and **Cleopatra** at **Actium** in **31 BCE**.
5. In **27 BCE** he became the first emperor, with the name **Augustus**.

Octavian was Caesar's great-nephew and **adopted son**.

### A poem with a purpose
Augustus used art, coins, buildings and literature to show his rule as peaceful, stable and right. The *Aeneid* helps in three ways:
- **Divine family.** Augustus's family, the Julii, claimed to come from **Aeneas**, the son of **Venus**.
- **Fate.** Rome's rule over the world was decided long ago.
- **A model leader.** Aeneas puts duty before his own wishes.

But the poem also shows what this costs. The proem speaks of suffering and of the anger of gods, and Aeneas's first words in the poem are a wish that he had died at Troy. A good essay can discuss **both** sides.

### The gods you need
| Roman | Greek | Role |
|---|---|---|
| **Jupiter** | Zeus | King of the gods |
| **Juno** | Hera | Queen, goddess of marriage |
| **Venus** | Aphrodite | Love and beauty, mother of Aeneas |
| **Minerva** | Athena | Handicrafts and war |
| **Neptune** | Poseidon | The seas |
| **Pluto** (Dis) | Hades | The underworld |
| **Apollo** | Apollo | Music, medicine, prophecy, archery |
| **Mercury** | Hermes | Messenger, god of merchants and thieves |
| **Mars** | Ares | War |

**Saturn** is the father of Jupiter, Neptune, Pluto and Juno. He ruled over a golden age of peace and plenty. That is why Juno is called ***Saturnia*** in line 23.`,
      blocks: [
        timeline('Put the events in order, from the earliest', [
          [-70, 'Vergil is born'],
          [-49, 'Caesar starts a civil war'],
          [-44, 'Caesar is assassinated'],
          [-42, 'Caesar’s killers lose at Philippi'],
          [-31, 'Octavian wins at Actium'],
          [-27, 'Octavian becomes Augustus'],
          [-19, 'Vergil dies'],
        ]),
        sort('Who is it?', ['Juno', 'Venus', 'Minerva', 'Neptune'],
          ['She is the mother of Aeneas', 'Venus', 'Aeneas is her son with a Trojan prince.'],
          ['She presides over handicrafts and war', 'Minerva', 'She is the Greek Athena.'],
          ['She is called Saturnia', 'Juno', 'She is the daughter of Saturn.'],
          ['He rules the sea', 'Neptune', 'He is a brother of Jupiter.'],
          ['She won the judgment of Paris', 'Venus', 'Paris chose her over the other two.'],
          ['She is the goddess of marriage', 'Juno', 'She is the wife of Jupiter.']),
      ],
      precheck: ask(
        'Which battle made Octavian the only ruler of Rome?',
        ['Actium', 'He defeated Antony and Cleopatra there in 31 BCE.'],
        ['Philippi', 'That was the defeat of Caesar’s killers.'],
        ['Troy', 'That war is a legend from long before.'],
        ['Carthage', 'Rome destroyed it in 146 BCE.'],
      ),
      checkpoints: [
        ask(
          'How does the Aeneid support Augustus?',
          ['It traces his family to Aeneas and Venus, and makes Rome’s power the work of fate', 'A divine ancestor and a fated empire make his rule look right.'],
          ['It describes his victory over Caesar', 'He was Caesar’s heir. He didn’t fight him.'],
          ['It says that he built Troy', 'Troy belongs to a much earlier legend.'],
          ['It says that the gods chose him at the judgment of Paris', 'That was a contest between three goddesses.'],
        ),
        ask(
          'Which pair of gods is matched correctly?',
          ['Minerva and Athena', 'Both preside over crafts and war.'],
          ['Venus and Hera', 'Venus is Aphrodite. Hera is Juno.'],
          ['Neptune and Hades', 'Neptune is Poseidon.'],
          ['Mercury and Ares', 'Mercury is Hermes.'],
        ),
      ],
      revisit:
        'Vergil 70–19 BCE: Eclogues, Georgics, Aeneid. 44 Caesar killed, Philippi, 31 Actium, 27 Augustus. The Julii claim Aeneas and Venus. Juno = Hera, daughter of ' +
        'Saturn. The poem supports Augustus and also shows the cost.',
    },
    {
      id: '4.5a',
      ced: 'GRAM-1.F, 1.I, 2.C, 3.A; STYL-1.C, 4.C; TRAN-1',
      title: 'Reading 4.5: The Storm (1.88–107)',
      minutes: 9,
      summary:
        'Juno has persuaded Aeolus to let the winds loose. Darkness covers the sea, and Aeneas wishes that he had died at Troy. Then oars break, a wall of water falls ' +
        'on his ship, and the waves open to show the sea floor.',
      body: String.raw`### Before this scene
Juno goes to **Aeolus**, who controls the winds for Jupiter. She promises him rewards, and he lets them out.

### Lines 88–91: the sky goes dark
> *Eripiunt subito nubes caelumque diemque*  
> *Teucrorum ex oculis; ponto nox incubat atra.*

“Suddenly the clouds snatch the sky and the day from the eyes of the Trojans; black night lies on the sea.”

The poles thunder, the upper air flashes with one fire after another, and everything **threatens the men with instant death**: *praesentemque viris intentant omnia mortem*. *Viris* is **dative**, and *mortem* is the **direct object**.

### Lines 92–101: Aeneas speaks
This is the first time that we see him. His limbs go loose with **cold fear**. He groans and lifts both hands to the stars.
- *O terque quaterque beati*: those who died at Troy in front of their fathers were three and four times lucky.
- *Danaum fortissime gentis Tydide*: “Son of **Tydeus**, bravest of the race of the Greeks,” (Diomedes), why couldn't I die by your hand?
- He names the dead: **Hector**, killed by the spear of Achilles, and **Sarpedon**. The river **Simois** rolls shields, helmets and brave bodies under its waves.

The repeated ***ubi … ubi … ubi*** is **anaphora**. Each one takes him back to another place of death.

### Lines 102–107: the ship
A gust shrieking from the **north wind** (*Aquilone*) hits the sail and lifts the waves to the stars. **The oars break.** The prow turns away and gives the ship's side to the waves. A steep mountain of water follows. Some men hang on top of a wave. To others the sea opens and shows the **ground** between the waves.

### Why start with a hero in despair?
- Epic heroes want a death that people see and remember. To drown is to die with **no witnesses and no burial**.
- It shows a gap between fate and feeling. We know that he will succeed. **He** doesn't.
- He lifts his hands (*tendens ad sidera palmas*), as people do in prayer.

### Tense
The verbs are **present**: *eripiunt, incubat, micat, ferit*. It is the vivid present, as in Pliny's best stories. Only *intonuere* is perfect: the thunder has already struck.`,
      blocks: [
        plot('1.88–107 in order',
          'Clouds take away the daylight',
          'Thunder and lightning threaten the men',
          'Aeneas groans and lifts his hands',
          'He calls the men who died at Troy lucky',
          'A gust hits the sail',
          'The oars break and the ship turns sideways',
          'The waves open and show the sea floor'),
        sentence('lucky'),
        scan('wave'),
        cards(['aether, -eris (m.)', 'upper air, sky'], ['unda, -ae (f.)', 'wave'], ['fluctus, -us (m.)', 'wave, surge'], ['subito', 'suddenly'], ['membrum, -i (n.)', 'limb'], ['palma, -ae (f.)', 'palm of the hand'], ['sidus, -eris (n.)', 'star'], ['dextra, -ae (f.)', 'right hand'], ['telum, -i (n.)', 'weapon, spear'], ['strideo, -ere, -di', 'to shriek, hiss'], ['pendeo, -ere, pependi', 'to hang'], ['contingo, -ere, -tigi, -tactum', 'to touch; to happen (to)'], ['quater', 'four times']),
      ],
      precheck: ask(
        'Who caused the storm?',
        ['Aeolus, because Juno asked him to', 'She promised him rewards.'],
        ['Neptune, because he was angry', 'He calms the storm after this scene.'],
        ['Venus, to bring Aeneas to Carthage', 'She is his mother and protects him.'],
        ['Aeneas, by breaking an oath', 'He has done nothing wrong here.'],
      ),
      checkpoints: [
        ask(
          'Why does Aeneas call the dead “three and four times fortunate”?',
          ['They died at Troy in front of their families, and he expects to drown unseen', 'Ante ora patrum: before the faces of their fathers.'],
          ['They reached Italy before him', 'They died at Troy.'],
          ['They never had to fight', 'They died in battle.'],
          ['They were saved by Diomedes', 'Diomedes was a Greek who killed Trojans.'],
        ),
        ask(
          'In “praesentemque viris intentant omnia mortem,” what is the subject?',
          ['omnia', 'Everything threatens the men with instant death. Omnia is neuter plural nominative.'],
          ['viris', 'It is dative: the men are the ones who are threatened.'],
          ['mortem', 'It is the accusative direct object.'],
          ['praesentem', 'It is an adjective that agrees with mortem.'],
        ),
      ],
      revisit:
        'Clouds, thunder, despair, broken oars, a mountain of water. O terque quaterque beati: better to die at Troy, seen. Ubi … ubi is anaphora. Viris is dative, ' +
        'mortem is the object. The present tense makes it vivid.',
    },
    {
      id: '4.5b',
      ced: 'GRAM-3.B; STYL-1.C, 2.A, 3.A; CTXT-1.B, 3.C, 3.H; TRAN-1',
      title: 'Reading 4.5: Queen Dido Enters (1.496–508)',
      minutes: 9,
      summary:
        'Hidden in a mist, Aeneas watches Dido come to the temple. A simile compares her to Diana among her nymphs. Then she sits down, gives laws and shares out the ' +
        'work. Roman readers knew that Rome would destroy her city.',
      body: String.raw`### Before this scene
Neptune calms the storm. Aeneas and some of his men land near **Carthage**. His mother **Venus**, in disguise, tells him Dido's story and hides him in a **mist**. He and his friend **Achates** enter the city unseen.

### Dido's story
She was queen of **Tyre**, in what is now Lebanon. Her brother **Pygmalion** murdered her husband **Sychaeus** for his money. She fled with her followers to north Africa. **Iarbas**, a local king, offered her as much land as an ox hide could cover. She cut the hide into **strips** and put them around enough land for a city. Later she refused to marry him.

### The entrance
> *regina ad templum, forma pulcherrima Dido,*  
> *incessit magna iuvenum stipante caterva.*

“the queen, Dido, very beautiful in appearance, came to the temple with a great crowd of young men pressing around her.”

*Pulcherrima* is **superlative**. *Magna … stipante caterva* is an **ablative absolute**.

### The simile (lines 498–503)
**Qualis** … **talis**: “**just as** Diana … **such** was Dido.”

| Diana | Dido |
|---|---|
| Leads dances with a thousand mountain nymphs around her | Comes with a crowd of young men around her |
| Carries a **quiver** and is taller than all the other goddesses | Stands out as a leader |
| **Latona**, her mother, is silently full of joy | Is happy in her work (*laeta*) |

The simile makes her beautiful, divine and **in charge**. Diana is also a goddess who hunts and **never marries**, and Dido has refused all husbands since Sychaeus died. Remember this when you read Book 4.

*talis erat Dido, talem se laeta ferebat*: *talis … talem* is **anaphora**.

### The ruler (lines 504–508)
She sits on a high throne under the dome of the temple, with armed men around her. *Iura dabat legesque viris*: she gave rights and laws to the people. She divided the work **fairly**, or by **lot**. The imperfects *dabat* and *aequabat* show that this went on.

So the first queen in the poem does what a good **Roman magistrate** does. Rome and Carthage fought three **Punic Wars** (264–146 BCE), and Rome destroyed the city. A Roman reader would admire her and also know how the story ends.

### Two devices
- **Simile:** a comparison with “like” or “as.” In Latin look for *qualis, velut, ut, ceu*.
- **Chiasmus:** two pairs in the order **a-b-b-a**. Later in Book 1, Aeneas hides his fear: *spem voltu simulat, premit altum corde dolorem* (1.209). **Object, verb, verb, object**: he fakes **hope** on his face, he presses down deep **pain** in his heart. The order puts *spem* and *dolorem* at the two ends, as far apart as his face and his heart.`,
      blocks: [
        scan('dido'),
        sort('Simile, chiasmus or anaphora?', ['Simile', 'Chiasmus', 'Anaphora'],
          ['Qualis … exercet Diana choros … talis erat Dido', 'Simile', 'Just as Diana leads dances, such was Dido.'],
          ['spem voltu simulat, premit altum corde dolorem', 'Chiasmus', 'Object, verb, verb, object.'],
          ['ubi … Hector, ubi ingens Sarpedon, ubi tot Simois', 'Anaphora', 'Each part starts with ubi.'],
          ['talis erat Dido, talem se laeta ferebat', 'Anaphora', 'A form of talis starts each half.'],
          ['qualis mugitus, fugit cum saucius aram taurus', 'Simile', 'Like the bellowing when a wounded bull flees the altar (2.223–224).']),
        cards(['Diana, -ae (f.)', 'goddess of the moon and the hunt'], ['caterva, -ae (f.)', 'crowd, band'], ['iugum, -i (n.)', 'yoke; mountain ridge'], ['exerceo, -ere', 'to exercise, train, lead'], ['hinc', 'from here; on this side'], ['pharetra, -ae (f.)', 'quiver'], ['umerus, -i (m.)', 'shoulder'], ['pectus, -oris (n.)', 'chest, heart'], ['talis, -e', 'such, of such a kind'], ['templum, -i (n.)', 'temple'], ['aequo, -are', 'to make equal'], ['sors, sortis (f.)', 'lot, chance'], ['diva, -ae (f.)', 'goddess'], ['traho, -ere, traxi, tractum', 'to draw, drag']),
      ],
      precheck: ask(
        'Whom does Vergil compare to Dido in the simile?',
        ['Diana', 'Qualis … Diana, talis … Dido.'],
        ['Venus', 'She is in the scene before, in disguise.'],
        ['Juno', 'The temple is hers, but the simile isn’t about her.'],
        ['Helen', 'She isn’t in this passage.'],
      ),
      checkpoints: [
        ask(
          'What does “operumque laborem partibus aequabat iustis” say about Dido?',
          ['She shares out the work fairly', 'Partibus … iustis: in fair parts. It shows her as a just ruler.'],
          ['She does all the work herself', 'She divides it.'],
          ['She makes only the men work', 'The line is about fair shares.'],
          ['She punishes people who don’t work', 'There is no punishment here.'],
        ),
        ask(
          'Why might this scene feel sad to a Roman reader?',
          ['Rome later destroyed Carthage', 'The Punic Wars ended in 146 BCE, about a century before Vergil wrote.'],
          ['Dido has just lost a war against Troy', 'There was no such war.'],
          ['Carthage was already empty', 'The city is being built.'],
          ['Dido is about to die in the storm', 'The storm is over, and she wasn’t in it.'],
        ),
      ],
      revisit:
        'Dido of Tyre, Sychaeus, Pygmalion, the ox hide. Qualis Diana, talis Dido: beautiful, tall, a leader. She gives laws and fair work. Punic Wars 264–146. ' +
        'Simile = qualis; chiasmus = a-b-b-a; anaphora = repeated first word.',
    },
    {
      id: '4.6a',
      ced: 'VOC-1, 2; SUM-1, 2; GRAM-2.I, 2.L; STYL-2.C, 4.C; CTXT-3.G',
      title: 'Reading 4.6: Laocoön’s Warning (2.40–56)',
      minutes: 9,
      summary:
        'The Trojans find a huge wooden horse and no Greeks. Laocoön runs down from the citadel, asks if they are mad, and throws his spear into its side. It groans. If ' +
        'fate and their own minds had not been against them, Troy would still stand.',
      body: String.raw`### Who is speaking?
**Aeneas** tells this story to Dido at a banquet. So Book 2 is told by a survivor who knows the end. Notice *nos*, “we,” and *nostros*, “our.”

### The horse
The Greeks have besieged Troy for ten years because Paris took **Helen**. Now they pretend to sail home and leave a giant horse with soldiers inside. It was the idea of **Ulysses** (Odysseus).

### Laocoön speaks (lines 42–49)
He runs down from the citadel, *ardens*, with a great crowd behind him, and shouts from far away:
- *o miseri, quae tanta insania, cives?* “Poor citizens, what is this great **madness**?”
- Do you believe that the enemy has gone? Do you think that any gifts of the Greeks are **free of tricks**?
- *sic notus Ulixes?* “Is this how you know Ulysses?”
- Either Greeks are **hidden** in this wood, or it is a **machine** built against our walls, or there is some other trick.

> *equo ne credite, Teucri.*  
> *quidquid id est, timeo Danaos et dona ferentis.*

“Do not trust the horse, Trojans. Whatever it is, I fear the Greeks, even when they bring gifts.”

*Et* means “**even**” here, and *ferentis* is accusative plural: *Danaos … ferentis*.

### The spear (lines 50–53)
> *sic fatus validis ingentem viribus hastam*  
> *in latus inque feri curvam compagibus alvum*  
> *contorsit.*

“Having spoken so, with strong force he hurled a huge spear into the side and into the belly of the beast, curved with its joints.” It stood there **trembling**. The hollow spaces rang and gave a **groan**.

- *fatus* is from the **deponent** *for, fari*: having spoken.
- ***contorsit*** is held back to the start of the next line. That is **enjambment**, and it lands like the spear.
- *feri*, “of the beast,” and *alvum*, “belly,” make the horse sound **alive**. The same word can mean a womb, and there are men inside.

### If only (lines 54–56)
> *Troiaque nunc staret, Priamique arx alta maneres.*

“and Troy would now be standing, and you, high citadel of Priam, would remain.” In the last verb Aeneas turns from *staret*, “it,” to *maneres*, “**you**.” He speaks to his lost city. This is an **apostrophe**.`,
      blocks: [
        sentence('spear'),
        scan('gifts'),
        sort('Fact, guess or wish?', ['It happens in the story', 'Laocoön’s guess', 'Contrary to fact'],
          ['hoc inclusi ligno occultantur Achivi', 'Laocoön’s guess', 'It is one of his three guesses, and it is right.'],
          ['stetit illa tremens', 'It happens in the story', 'The spear stood there trembling.'],
          ['Troiaque nunc staret', 'Contrary to fact', 'Imperfect subjunctive: Troy would be standing now, but it isn’t.'],
          ['aliquis latet error', 'Laocoön’s guess', 'Some trick is hidden.'],
          ['si mens non laeva fuisset', 'Contrary to fact', 'Pluperfect subjunctive: if our minds had not been set against us.'],
          ['gemitumque dedere cavernae', 'It happens in the story', 'The hollow spaces gave a groan.']),
        cards(['ardens, -entis', 'burning, eager'], ['civis, -is (m./f.)', 'citizen'], ['donum, -i (n.)', 'gift'], ['equus, -i (m.)', 'horse'], ['machina, -ae (f.)', 'machine, siege engine'], ['murus, -i (m.)', 'city wall'], ['inspicio, -ere, -spexi, -spectum', 'to look into'], ['for, fari, fatus sum', 'to speak'], ['hasta, -ae (f.)', 'spear'], ['auxilium, -i (n.)', 'help'], ['clam', 'secretly']),
      ],
      precheck: ask(
        'Who tells the story of the horse in the Aeneid?',
        ['Aeneas, at Dido’s banquet', 'Books 2 and 3 are his story to her.'],
        ['Laocoön', 'He is a character in the story.'],
        ['Ulysses', 'He is the Greek who thought of the horse.'],
        ['The Muse', 'She was called on in Book 1. She doesn’t narrate Book 2.'],
      ),
      checkpoints: [
        ask(
          'What is the best translation of “timeo Danaos et dona ferentis”?',
          ['I fear the Greeks, even when they bring gifts', 'Et means “even,” and ferentis agrees with Danaos.'],
          ['I fear the Greeks and their gifts are fierce', 'Ferentis is from fero, to bring.'],
          ['I fear the Greeks and I bring gifts', 'Ferentis is a participle, not a first person verb.'],
          ['The Greeks fear me because of my gifts', 'Timeo is first person: I fear.'],
        ),
        ask(
          'What is the effect of putting “contorsit” at the start of a new line?',
          ['The reader waits for the verb, and it comes with the force of the throw', 'This is enjambment.'],
          ['It shows that the spear missed', 'The spear hits the side of the horse.'],
          ['It makes the word rhyme', 'Latin epic doesn’t rhyme.'],
          ['It turns the sentence into a question', 'It is a statement.'],
        ),
      ],
      revisit:
        'Aeneas tells it to Dido. Laocoön: Greeks inside, or a siege machine, or a trick. Timeo Danaos et dona ferentis. Enjambed contorsit; the belly groans. Staret, ' +
        'maneres: Troy would still stand.',
    },
    {
      id: '4.6b',
      ced: 'VOC-1, 2; SUM-1; GRAM-1.G, 2.R; STYL-3.A; CTXT-2.G',
      title: 'Reading 4.6: The Serpents (2.201–227)',
      minutes: 9,
      summary:
        'While Laocoön sacrifices a bull to Neptune, two sea serpents cross from Tenedos. They kill his two small sons and then crush him. He screams like a bull that ' +
        'escapes a badly aimed axe. The snakes hide at the feet of Minerva.',
      body: String.raw`### What happens
1. Laocoön, chosen by lot as priest of **Neptune**, is sacrificing a huge **bull** at the altar.
2. **Two serpents** come over the calm sea from the island of **Tenedos**, side by side. Their blood-red crests rise above the waves.
3. They reach the fields. Their eyes burn, and they lick their hissing mouths with flickering tongues.
4. People **scatter**, pale at the sight. The snakes head straight for Laocoön, *agmine certo*.
5. First each one wraps itself around the **small body** of one of his **sons** and feeds on him.
6. Then they seize **him** as he comes to help with weapons. They go twice around his waist and twice around his neck.
7. He tries to tear the knots apart with his hands. His **priest's headbands** are soaked in gore and black poison. He lifts terrible cries to the stars.
8. The snakes slide away to the citadel and hide **under the feet and the round shield** of the goddess **Minerva**.

The Greek fleet is hidden at **Tenedos**. So snakes and Greeks come from the same place, and two of a kind (*gemini*) come before many.

### The bull simile
> *qualis mugitus, fugit cum saucius aram*  
> *taurus et incertam excussit cervice securim.*

“like the bellowing when a wounded bull has fled the altar and shaken the badly aimed axe from its neck.”

The man who was **making** a sacrifice becomes the **sacrifice**. Romans watched for signs like this. A victim that ran away was a very bad omen.

### How the sound works
- *sibila lambebant linguis vibrantibus ora*: the **s** and **l** sounds suggest hissing and licking.
- *Fit sonitus spumante salo*: more **s** sounds, for the foaming sea.

### Participles and datives
| Latin | What it is |
|---|---|
| *auxilio subeuntem* | **Dative of purpose**: coming up **for help**, to help |
| *amplexus, amplexi* | Perfect participles of a **deponent** verb: having **embraced** |
| *perfusus … vittas* | Soaked **as to** his headbands. Poets can use an accusative this way |
| *horresco referens* | I shudder **as I tell it**: Aeneas breaks into his own story |

**Double dative:** a dative of purpose often comes with a dative of the person: *auxilio mihi est*, “it is **a help to me**.”`,
      blocks: [
        plot('2.201–227 in order',
          'Laocoön sacrifices a bull at the altar',
          'Two serpents cross the calm sea',
          'The people scatter',
          'The serpents seize his two sons',
          'He comes to help with weapons',
          'They wind twice around his waist and neck',
          'They hide under the shield of the goddess'),
        scan('pale'),
        sort('What does the word do?', ['Dative of purpose', 'Ablative of means', 'Participle'],
          ['AUXILIO subeuntem', 'Dative of purpose', 'Coming up to help.'],
          ['linguis VIBRANTIBUS', 'Participle', 'A present participle that agrees with linguis: flickering.'],
          ['MANIBUS tendit divellere nodos', 'Ablative of means', 'With his hands.'],
          ['serpens AMPLEXUS uterque', 'Participle', 'A deponent participle: having embraced.'],
          ['MORSU depascitur artus', 'Ablative of means', 'With its bite.']),
        cards(['ara, -ae (f.)', 'altar'], ['geminus, -a, -um', 'twin, double'], ['orbis, -is (m.)', 'circle, coil'], ['pariter', 'equally, side by side'], ['arvum, -i (n.)', 'field'], ['lingua, -ae (f.)', 'tongue'], ['parvus, -a, -um', 'small'], ['natus, -i (m.)', 'son'], ['supero, -are', 'to overcome, rise above'], ['tego, -ere, texi, tectum', 'to cover'], ['clipeus, -i (m.)', 'round shield'], ['pes, pedis (m.)', 'foot'], ['Laocoön, -ontis (m.)', 'Trojan priest']),
      ],
      precheck: ask(
        'What is Laocoön doing when the serpents come?',
        ['Sacrificing a bull', 'He is acting as priest of Neptune at the altar.'],
        ['Pulling the horse into the city', 'That happens after his death.'],
        ['Fighting the Greeks', 'They are hidden.'],
        ['Speaking to Dido', 'Aeneas speaks to her years later.'],
      ),
      checkpoints: [
        ask(
          'Why is the bull simile so fitting for Laocoön?',
          ['He was sacrificing a bull, and now he is the victim', 'The simile turns the priest into the animal at the altar.'],
          ['He is as strong as a bull and escapes', 'He doesn’t escape.'],
          ['Bulls are sacred to Minerva', 'The text doesn’t say so. He sacrifices to Neptune.'],
          ['He killed his own sons at the altar', 'The serpents kill them.'],
        ),
        ask(
          'In “post ipsum auxilio subeuntem … corripiunt,” what does auxilio mean?',
          ['to help, for help', 'It is a dative of purpose.'],
          ['with the help of someone', 'That would be an ablative of means, but nobody helps him.'],
          ['away from help', 'Subeuntem means “coming up,” not “going away.”'],
          ['the helper', 'Auxilium is help. The person is ipsum.'],
        ),
      ],
      revisit:
        'Bull, serpents from Tenedos, sons first, then the father, twice around waist and neck. Bull simile: the priest becomes the victim. They hide under Minerva’s ' +
        'shield. Auxilio subeuntem = coming to help. Horresco referens.',
    },
    {
      id: '4.6c',
      ced: 'SUM-1, 2; GRAM-2.A, 2.R; CTXT-2.G, 2.H, 3.G; STYL-1.C',
      title: 'Reading 4.6: The Horse Enters Troy (2.228–249)',
      minutes: 9,
      summary:
        'The Trojans decide that Laocoön was punished for hurting a sacred gift. They open their own walls and pull the horse in, singing. It stops four times and weapons ' +
        'clatter inside. Nobody listens, not even to Cassandra.',
      body: String.raw`### A wrong reading of a sign
The crowd says that Laocoön **deserved** it, because he damaged the sacred wood with his spear. They shout that the horse must be taken to the goddess's temple: *ducendum ad sedes simulacrum*, “the image **must be led** to its place.”

Romans looked for **omens** in weather, animals, words and dreams. Signs needed **careful interpretation**, and to ignore a bad one could be a disaster. The Trojans see a real sign and give it the **wrong meaning**.

### They do it themselves (lines 234–240)
- *dividimus muros*: **we** divide our walls. *pandimus*: **we** lay open the city.
- They put wheels under its feet and ropes around its neck.
- *scandit fatalis machina muros / feta armis*: “the **deadly** machine climbs the walls, **pregnant with weapons**.”
- Boys and unmarried girls sing holy songs and are **glad** to touch the rope.

*Feta* is a **metaphor**: the horse will give birth to soldiers.

### The last chance (lines 241–247)
> *quater ipso in limine portae*  
> *substitit atque utero sonitum quater arma dedere;*

“Four times it stopped right on the threshold of the gate, and four times the weapons in its belly gave a sound.”

But: *instamus tamen immemores caecique furore*. “We press on all the same, **unmindful and blind with madness**.”

Then **Cassandra** opens her mouth to tell what will come. By a god's order the Trojans **never believed** her. In the myth she had refused **Apollo**, and he made her prophecies useless.

### The last day (lines 248–249)
> *nos delubra deum miseri, quibus ultimus esset*  
> *ille dies, festa velamus fronde per urbem.*

“We, poor men, for whom that day was the last, cover the shrines of the gods with holiday leaves through the city.”

This is **dramatic irony**. They celebrate, and the reader knows what is inside. *Quibus* is dative.

### Whose fault is it?
Vergil lets several causes stand together:
- **Greek tricks:** Ulysses and the horse
- **The gods:** the serpents, Cassandra's curse, *fata deum*
- **The Trojans themselves:** *caeci furore*

And remember that **Aeneas** tells it. He says “we,” so he shares the blame, but he also says that the gods were against them.`,
      blocks: [
        sentence('crime'),
        scan('machine'),
        sort('Which cause of the fall does it show?', ['Greek trick', 'Gods or fate', 'Trojan blindness'],
          ['inclusi ligno occultantur Achivi', 'Greek trick', 'Greeks are hidden, shut in the wood.'],
          ['caecique furore', 'Trojan blindness', 'And blind with madness.'],
          ['dei iussu non umquam credita Teucris', 'Gods or fate', 'Never believed by the Trojans, by order of a god.'],
          ['si fata deum', 'Gods or fate', 'If the fates of the gods had not been against us.'],
          ['dividimus muros', 'Trojan blindness', 'We ourselves break open our walls.']),
        cards(['cunctus, -a, -um', 'all, whole'], ['scelus, -eris (n.)', 'crime'], ['mereo, -ere', 'to deserve'], ['sacer, -cra, -crum', 'sacred'], ['fatalis, -e', 'fated, deadly'], ['puella, -ae (f.)', 'girl'], ['gaudeo, -ere, gavisus sum', 'to be glad'], ['patria, -ae (f.)', 'fatherland'], ['divus, -i (m.)', 'god'], ['porta, -ae (f.)', 'gate'], ['furor, -oris (m.)', 'madness'], ['infelix, -icis', 'unlucky'], ['umquam', 'ever'], ['ultimus, -a, -um', 'last']),
      ],
      precheck: ask(
        'How do the Trojans explain Laocoön’s death?',
        ['The goddess punished him for hitting a sacred gift', 'They say that he paid for his crime, because his spear damaged the wood.'],
        ['The Greeks sent the snakes', 'Nobody in the crowd says this.'],
        ['It was an accident', 'They take it as a sign.'],
        ['Cassandra cursed him', 'She only prophesies, and nobody believes her.'],
      ),
      checkpoints: [
        ask(
          'What does “quater … substitit” add to the scene?',
          ['Four clear warnings that the Trojans ignore', 'It stops four times and weapons sound four times, but they press on.'],
          ['Four Greeks jump out', 'The soldiers come out later, at night.'],
          ['The horse breaks into four parts', 'Substitit means “it stopped.”'],
          ['Four priests are killed', 'Laocoön and his sons are the victims, before this.'],
        ),
        ask(
          'Which phrase shows dramatic irony most clearly?',
          ['festa velamus fronde', 'They decorate the city for a holiday on its last day.'],
          ['pedibusque rotarum subiciunt lapsus', 'This describes how they move the horse.'],
          ['ora … aperit Cassandra', 'Cassandra tells the truth. The irony is that nobody believes it.'],
          ['stuppea vincula collo intendunt', 'This is about the ropes.'],
        ),
      ],
      revisit:
        'A true sign, a wrong reading. We open our own walls. Feta armis: pregnant with weapons. Four stops, four sounds, blind with madness. Cassandra is not believed. ' +
        'They decorate the city on its last day.',
    },
    {
      id: '4.6d',
      ced: 'GRAM-2.A, 2.L, 2.R; STYL-2.A, 2.B, 2.C; TRAN-1',
      title: 'Reading 4.6: Word Order as a Tool',
      minutes: 8,
      summary:
        'Synchysis weaves two pairs together, a-b-a-b. Chiasmus mirrors them, a-b-b-a. Enjambment holds a word back to the next line. Name the device, show the Latin, and say ' +
        'what it does here.',
      body: String.raw`### Three patterns
| Device | Pattern | What it can do |
|---|---|---|
| **Synchysis** | a-b-a-b | Ties two things together |
| **Chiasmus** | a-b-b-a | Mirrors or contrasts them |
| **Enjambment** | A phrase runs over the line end | Makes you wait, then stresses the word |

### Synchysis
- *validis ingentem viribus hastam*: **strong** (a) **huge** (b) **force** (a) **spear** (b). The strength and the spear are locked together.
- *parva duorum corpora natorum*: **small** (a) **of two** (b) **bodies** (a) **of sons** (b). The words are wound around each other, like the snakes and the boys.
- *saevae memorem Iunonis ob iram*: savage (a) remembering (b) of Juno (a) anger (b).

### Enjambment
- *hastam … / contorsit*: the throw
- *labores / impulerit*: 1.10–11, the last word of the long question about Juno
- *muros / feta armis*: 2.237–238, the horse climbs the walls, and only then do we learn that it is full of weapons

### Translate through it
A device is a problem for the reader before it is an answer in an essay.

${steps({
  title: 'Translate: et primum parva duorum corpora natorum serpens amplexus uterque implicat.',
  steps: [
    { title: 'Subject', body: 'Serpens … uterque: each serpent. Both words are nominative singular.' },
    { title: 'Participle', body: 'Amplexus is from a deponent verb, so it is active: having embraced.' },
    { title: 'Untangle the synchysis', body: 'Parva goes with corpora, accusative plural: small bodies. Duorum goes with natorum, genitive plural: of the two sons.' },
    { title: 'Main verb', body: 'Implicat: wraps, entangles. Corpora is the object of both the participle and the verb.' },
  ],
  answer: 'And first each serpent, having embraced the small bodies of his two sons, entangles them.',
})}

### Forms that trap people
- **Deponents** look passive but are active: *fatus*, having spoken; *amplexi*, having embraced.
- **sum is left out:** *sic notus Ulixes?* means *sic notus **est** Ulixes?*
- **Present participles** in *-ns, -ntis*: *ferentis*, bringing; *merentem*, deserving; *spumante*, foaming.
- **Third person plurals** in *-ere*: *dedere, insonuere*.`,
      blocks: [
        sort('Which device is it?', ['Synchysis (a-b-a-b)', 'Chiasmus (a-b-b-a)', 'Enjambment'],
          ['validis ingentem viribus hastam', 'Synchysis (a-b-a-b)', 'Validis goes with viribus, ingentem with hastam.'],
          ['spem voltu simulat, premit altum corde dolorem', 'Chiasmus (a-b-b-a)', 'Object, verb, verb, object.'],
          ['hastam … / contorsit', 'Enjambment', 'The verb waits for the next line.'],
          ['parva duorum corpora natorum', 'Synchysis (a-b-a-b)', 'Parva goes with corpora, duorum with natorum.'],
          ['muros / feta armis', 'Enjambment', 'The description runs over into the next line.'],
          ['saevae memorem Iunonis ob iram', 'Synchysis (a-b-a-b)', 'Saevae goes with Iunonis, memorem with iram.']),
        scan('hollow'),
      ],
      precheck: ask(
        'What pattern does synchysis have?',
        ['a-b-a-b', 'The two pairs are interlocked.'],
        ['a-b-b-a', 'That is chiasmus.'],
        ['a-a-b-b', 'That is normal prose order.'],
        ['a-a-a', 'Repeating a word is a different device.'],
      ),
      checkpoints: [
        ask(
          'What is the best comment on “parva duorum corpora natorum serpens amplexus uterque / implicat”?',
          ['The interlocked words suit the snakes, which wrap around the small bodies', 'It names what the order does and links it to the scene.'],
          ['It is synchysis', 'This names the device but doesn’t say what it does.'],
          ['Vergil needed these words for the meter', 'This may be partly true, but it isn’t an interpretation.'],
          ['The words are in the wrong order', 'Latin word order is flexible. Endings show the meaning.'],
        ),
        ask(
          'In “Sic fatus … hastam … contorsit,” what does fatus mean?',
          ['having spoken', 'It is the perfect participle of the deponent verb for, fari.'],
          ['having been told', 'Deponent verbs are active in meaning.'],
          ['by fate', 'That would be fato, from the noun fatum.'],
          ['tired', 'That is fessus or defessus.'],
        ),
      ],
      revisit:
        'Synchysis a-b-a-b: validis ingentem viribus hastam. Chiasmus a-b-b-a. Enjambment: contorsit, feta armis. Untangle by endings first. Fatus and amplexus are ' +
        'active. Supply est where it is missing.',
    },
    {
      id: '4.6e',
      ced: 'INT-1–7; CTXT-2.H, 3.G',
      title: 'Reading 4.6: Writing About Vergil',
      minutes: 8,
      summary:
        'Unit 4 asks how people react to forces that they can’t control. Build a short essay on that theme: a claim that answers the question, Latin of more than one word ' +
        'with its meaning, and an explanation that uses style or context.',
      body: String.raw`### One theme, four answers
| Character | What they face | How they react |
|---|---|---|
| **Aeneas** in the storm | Juno's anger | Despairs, looks **back** to Troy |
| **Dido** | Murder and exile | Builds a city and gives **laws** |
| **Laocoön** | A trick, then a god's serpents | Speaks up and acts, and is destroyed |
| **The Trojans** | A sign they don't understand | Choose the **easy** meaning, and celebrate |

Vergil doesn't say that good people win. Laocoön is **right**, and he dies. That makes the gods hard to understand, which is the question of line 11: *Tantaene animis caelestibus irae?*

### A model answer
Passage: 2.242–245.

> *quater ipso in limine portae*  
> *substitit atque utero sonitum quater arma dedere;*  
> *instamus tamen immemores caecique furore*  
> *et monstrum infelix sacrata sistimus arce.*

(*limen*, threshold; *uterus*, belly; *insto*, to press on; *monstrum*, omen, monster; *sisto*, to place)

${steps({
  title: 'How does Aeneas judge the Trojans in this passage?',
  steps: [
    { title: 'Claim', body: 'Aeneas presents the Trojans as partly to blame for their own ruin, because they ignored clear warnings.' },
    { title: 'Latin with its meaning', body: 'The horse stopped “quater,” four times, and still “instamus tamen immemores caecique furore”: we press on all the same, unmindful and blind with madness.' },
    { title: 'Explain the content', body: 'Four stops and four sounds of weapons should be enough. Tamen, “all the same,” shows that they had a choice and went on.' },
    { title: 'Add style or context', body: 'Caeci is a metaphor, since they can see but don’t understand. Romans believed that a sign has to be interpreted with care. The verb is “we,” so Aeneas includes himself.' },
  ],
  answer: 'One claim, Latin of more than one word with its meaning, and an explanation that uses style and context.',
})}

### Before you hand it in
- Did you **answer the question**, and not only describe the passage?
- Is your Latin **more than one word**, and is its meaning right, with the right case and tense?
- Did you say **how** it supports your claim?
- If you name a device, did you say what it **does**?
- Did you keep the **speaker** in mind? In Book 2 it is Aeneas, not Vergil.`,
      blocks: [
        sort('Whose reaction does it show?', ['Aeneas in the storm', 'Dido', 'Laocoön', 'The Trojan crowd'],
          ['duplicis tendens ad sidera palmas', 'Aeneas in the storm', 'He lifts both hands to the stars.'],
          ['Iura dabat legesque viris', 'Dido', 'She gives rights and laws.'],
          ['equo ne credite', 'Laocoön', 'He tells them not to trust the horse.'],
          ['funemque manu contingere gaudent', 'The Trojan crowd', 'The young people are glad to touch the rope.'],
          ['manibus tendit divellere nodos', 'Laocoön', 'He tries to tear the knots apart.'],
          ['scelus expendisse merentem Laocoonta ferunt', 'The Trojan crowd', 'They say that he deserved it.']),
      ],
      precheck: ask(
        'Who judges the Trojans when Book 2 calls them “blind with madness”?',
        ['Aeneas, who was one of them', 'He is telling the story, and the verb is “we.”'],
        ['Vergil, speaking in his own voice', 'In Book 2 the narrator is Aeneas.'],
        ['Laocoön', 'He is already dead in this scene.'],
        ['Cassandra', 'She speaks of the future, and her words aren’t quoted here.'],
      ),
      checkpoints: [
        ask(
          'Which claim can the text of 2.40–56 and 201–249 support best?',
          ['A person can be right and still be destroyed by the gods', 'Laocoön guesses correctly that Greeks are hidden inside, and the serpents kill him.'],
          ['The gods always reward people who tell the truth', 'Laocoön and Cassandra both tell the truth and are not rewarded.'],
          ['The Trojans had no warning', 'They had Laocoön, the groan, the four stops and Cassandra.'],
          ['Aeneas opposed the horse from the start', 'He says “we” and never claims that he spoke against it.'],
        ),
        ask(
          'A student writes: “Vergil uses the word caeci.” What is the best improvement?',
          ['Give its meaning in a longer phrase and explain what the metaphor shows', 'Evidence needs more than one word, a meaning and an explanation.'],
          ['Add the names of two more devices', 'Names alone don’t explain anything.'],
          ['Replace the Latin with a line number', 'You must show that you understand the Latin.'],
          ['Add the dates of Vergil’s life', 'Context helps only when it supports the claim.'],
        ),
      ],
      revisit:
        'Theme: how people meet forces they can’t control. Aeneas despairs, Dido builds, Laocoön acts, the crowd misreads. Claim, Latin with meaning, explanation. In Book 2 ' +
        'the speaker is Aeneas.',
    },
  ],
};

export default pack;
