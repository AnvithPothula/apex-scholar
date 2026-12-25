/**
 * AP Latin Unit 2: Pliny's Letters: Eruption of Mt. Vesuvius — study pack.
 *
 * Written against the AP Latin CED effective Fall 2025 (Readings 2.1–2.5). The textbook map lists no McCreary book for
 * Latin. The Latin is from Pliny, Epistulae 6.16, 6.20, 1.6 and 10.96 (public domain); the translations are literal and
 * were written for this pack. Activities: a sentence lab, three plot orders, three sorts, vocabulary cards.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sentence = (preset) => ({ type: 'sim', sim: 'sentence-lab', props: { preset } });

const pack = {
  slug: 'ap-latin/unit-2',
  subject: 'AP Latin',
  unit: 'Unit 2: Pliny’s Letters: Eruption of Mt. Vesuvius',
  examWeight: 'no unit weighting (the exam is weighted by skill)',
  intro:
    'Unit 2 is the first required reading: two letters by Pliny the Younger about the eruption of Mt. Vesuvius in 79 CE. Letter 6.16 ' +
    'tells how his uncle died. Letter 6.20 tells what happened to Pliny himself. You need the story, the grammar, and enough Latin ' +
    'to quote as evidence.',
  sections: [
    {
      id: '2.1a',
      ced: 'CTXT-1.F–I, 1.N, 1.O, 2.F; STYL-5.A; SUM-1',
      title: 'Reading 2.1: The Cloud and the Rescue (6.16.1–12)',
      minutes: 9,
      summary:
        'Tacitus the historian asked how Pliny the Elder died. The Elder was admiral of the fleet at Misenum and a scholar. He saw a ' +
        'strange cloud, set out to study it, then turned the trip into a rescue. He sailed toward the danger and tried to calm his friend ' +
        'Pomponianus at Stabiae.',
      body: String.raw`### Who is who
- **Pliny the Younger** (61–c. 113 CE) wrote the letters. He was a lawyer and magistrate who served under the emperor Trajan.
- **Pliny the Elder** (c. 23–79 CE) was his mother’s brother (*avunculus*). He commanded the fleet and wrote the *Natural History*, a huge encyclopedia. He helped raise his nephew and adopted him in his will.
- **Tacitus** (c. 56–c. 120 CE) received both letters. He was a historian, known for the *Annals* and *Histories*.

### Where it happens
**Misenum**, the naval base, is at the north end of the Bay of Naples. **Vesuvius** is near the middle of the shore. **Stabiae** is south of the volcano, in the path of the ash. The eruption buried Pompeii, Herculaneum, Oplontis and Stabiae.

### What happens
- **Sections 1–3.** Tacitus asked for the story. Pliny thinks his uncle’s fame will last if Tacitus writes about him: *immortalem gloriam*.
- **Sections 4–6.** Around the seventh hour (early afternoon), Pliny’s mother points out a cloud. It is shaped like an umbrella pine: a tall trunk with branches at the top.
- **Sections 7–9.** The Elder orders a fast ship to study it. His nephew stays home to write. Then a note comes from **Rectina**, who is trapped below the volcano, and the Elder launches warships (*quadriremes*) to help many people.
- **Sections 10–11.** He steers into the danger, dictating notes. Ash and stones fall on the ships. The helmsman wants to turn back.
- **Section 12.** At Stabiae he finds **Pomponianus** packed and terrified. He hugs him, bathes and dines, cheerful or pretending to be.

### Why it matters
A letter gives a personal view of events, but this one is not a private note. Pliny **revised his letters before he published them**. He chose what to show, so ask how each detail makes his uncle look.`,
      blocks: [
        plot('6.16.4–12 in order',
          'A cloud shaped like a pine tree is seen from Misenum',
          'The Elder orders a fast ship so that he can study the cloud',
          'A note from Rectina asks for help',
          'He launches warships to rescue people',
          'Ash and pumice fall on the ships',
          'He tells the helmsman to head for Pomponianus',
          'At Stabiae he bathes and has dinner'),
        cards(['avunculus, -i (m.)', 'mother’s brother, uncle'], ['nubes, -is (f.)', 'cloud'], ['cinis, -eris (m.)', 'ash'], ['pumex, -icis (f.)', 'pumice stone'], ['lapis, -idis (m.)', 'stone'], ['cunctor, -ari', 'to hesitate, delay'], ['egredior, -gredi', 'to go out'], ['immineo, -ere', 'to overhang, threaten'], ['ora, -ae (f.)', 'shore, edge'], ['equidem', 'truly, indeed']),
      ],
      precheck: ask(
        'Why does Pliny write letter 6.16?',
        ['Tacitus asked how Pliny the Elder died', 'The letter opens Petis ut tibi avunculi mei exitum scribam: “You ask me to write to you about my uncle’s death.”'],
        ['Trajan ordered a report on the eruption', 'Trajan became emperor long after 79 CE, and the letter is to Tacitus.'],
        ['Pliny wants to correct a mistake in the Natural History', 'The Natural History is his uncle’s book, and it isn’t the topic.'],
        ['Rectina asked for help', 'Her note is part of the story, but it was sent to his uncle in 79 CE.'],
      ),
      checkpoints: [
        ask(
          'How does the purpose of the Elder’s voyage change?',
          ['It begins as a chance to study the cloud and becomes a rescue', 'Pliny says that what he began with a scholar’s mind he carried on with a hero’s: quod studioso animo incohaverat obit maximo.'],
          ['It begins as a rescue and becomes a chance to escape', 'He never tries to escape. He sails toward the danger.'],
          ['It begins as a naval battle and becomes a rescue', 'There is no enemy. The warships are used to carry people.'],
          ['It begins as a visit to his nephew and becomes a voyage of study', 'His nephew was already with him at Misenum.'],
        ),
        ask(
          'Which place is matched with its role in the letter?',
          ['Misenum: the naval base where the Elder was stationed', 'He was there with the fleet: Erat Miseni classemque … regebat.'],
          ['Stabiae: the naval base where the Elder was stationed', 'Stabiae is where Pomponianus was and where the Elder died.'],
          ['Misenum: the town south of Vesuvius where the Elder died', 'Misenum is at the north end of the bay. He died at Stabiae.'],
          ['Pompeii: the town where Pliny and his mother waited', 'They waited at Misenum.'],
        ),
      ],
      revisit:
        'Pliny the Younger writes to Tacitus about his uncle, the admiral at Misenum. Cloud like a pine; study trip becomes rescue; ' +
        '“Fortune favors the brave”; Pomponianus at Stabiae. Letters are personal but revised for publication.',
    },
    {
      id: '2.1b',
      ced: 'GRAM-1.N, 1.O, 1.Q; GRAM-2.D, 2.G, 2.H, 2.M; STYL-1.A–D, 3.B',
      title: 'Reading 2.1: Grammar and Style',
      minutes: 10,
      summary:
        'An ablative absolute sets the scene. City names use the locative and need no preposition. Ut has three jobs: with the indicative it ' +
        'means as, and with the subjunctive it shows a result, a purpose or a request. Pliny’s style uses repetition, anaphora, parallel ' +
        'structure, alliteration and metaphor.',
      body: String.raw`### Ablative absolute
A noun and a participle, both ablative, give the time or circumstances. They are separate from the rest of the sentence.
- *periculo appropinquante*: with the danger coming near
- *circumactis curvatisque litoribus*: with the shores bending around

### Ablative with a comparative
With a comparative adjective, an ablative can mean “than”: *omnibus noctibus nigrior*, blacker **than all nights** (section 17).

### Places without prepositions
| Question | Case | Example |
|---|---|---|
| Where? | locative | *Miseni*, at Misenum |
| Where to? | accusative | *Misenum*, to Misenum |
| Where from? | ablative | *domo*, from home |

### The jobs of ut
- **With an indicative verb**, it means “as,” “like” or “when”: *ut deprenderat oculis*, as he had caught them with his eyes.
- **Result** (subjunctive): look for *adeo, ita, tam, tantus* before it. *adeo solutus metu, ut … dictaret*: **so** free from fear **that** he dictated.
- **Purpose** (subjunctive): *utque timorem eius sua securitate leniret*: **to** ease his fear by his own calm.
- **Request or command** (subjunctive), after a verb of asking or ordering: *ut se tanto discrimini eriperet orabat*: she begged him **to** rescue her from such great danger.

### Infinitives
*Possum*, *volo* and *licet* take an infinitive: *conspici poterat*, it could be seen.

### Style
- **Anaphora** repeats a word at the start of each phrase. Section 11 has *iam navibus cinis incidebat*, then *iam pumices*, then *iam vadum subitum*. The dangers pile up.
- **Parallel structure**: *aut facere scribenda aut scribere legenda*, either to do things worth writing or to write things worth reading.
- **Alliteration**: *Fortes fortuna iuvat*. The repeated f makes the saying easy to remember.
- **Metaphor**: the cloud has *ramis*, branches.

Naming a device earns little. Say what it **does** in this passage.`,
      blocks: [
        sentence('helm'),
        sort('What does this ut do?', ['Shows a result', 'Shows a purpose or a request', 'Means “as”'],
          ['adeo solutus metu, ut … dictaret', 0, 'Adeo (so) points ahead to a result: so free from fear that he dictated.'],
          ['Petis ut tibi avunculi mei exitum scribam', 1, 'Petis (you ask) introduces a request: you ask me to write.'],
          ['ut … deprenderat oculis', 2, 'Deprenderat is indicative: as he had caught them.'],
          ['ita invaluit, ut non moveri omnia sed verti crederentur', 0, 'Ita (so) points ahead: it grew so strong that everything seemed to be overturned.'],
          ['utque timorem eius sua securitate leniret', 1, 'Leniret says what he wants to do: to ease his fear.'],
          ['ut ego colligo', 2, 'Colligo is indicative: as I gather.'],
          ['ut se tanto discrimini eriperet orabat', 1, 'Orabat (she begged) introduces a request.']),
      ],
      precheck: ask(
        'In “Erat Miseni,” what does Miseni mean?',
        ['at Misenum', 'It is locative. City names show “place where” without a preposition.'],
        ['to Misenum', 'That would be the accusative, Misenum.'],
        ['from Misenum', 'That would be the ablative, Miseno.'],
        ['than Misenum', '“Than” needs an ablative with a comparative, and there is no comparative here.'],
      ),
      checkpoints: [
        ask(
          'Which word tells you that “adeo solutus metu, ut … dictaret” has a result clause?',
          ['adeo', 'Adeo means “so,” and words of degree like adeo, ita and tam announce a result.'],
          ['metu', 'Metu is ablative and goes with solutus: free from fear.'],
          ['solutus', 'Solutus is a participle that describes the Elder.'],
          ['dictaret', 'Its subjunctive fits both result and purpose clauses, so it can’t decide between them.'],
        ),
        ask(
          'What is the best literal translation of “periculo appropinquante”?',
          ['with the danger approaching', 'It is an ablative absolute: an ablative noun and a present participle.'],
          ['he approached the danger', 'There is no main verb here, and appropinquante doesn’t describe a “he.”'],
          ['than the approaching danger', 'There is no comparative adjective, so the ablative can’t mean “than.”'],
          ['after the danger had been approached', 'Appropinquante is present and active, not perfect and passive.'],
        ),
      ],
      revisit:
        'Ablative absolute: ablative noun + participle. Locative Miseni = at. Ut + indicative = as; ut + subjunctive = result (after adeo, ita), ' +
        'purpose, or request (after oro, peto). Name a device, then explain its effect.',
    },
    {
      id: '2.2',
      ced: 'GRAM-2.L, 2.N, 2.O; GRAM-3.B, 3.C, 3.F, 3.G; GRAM-4.A, 4.C; CTXT-2.A, 2.C; TRAN-1',
      title: 'Reading 2.2: The Death of Pliny the Elder (6.16.13–22)',
      minutes: 11,
      summary:
        'At Stabiae the Elder sleeps while fires burn, then goes out with pillows tied on his head. The sea is too rough to leave. He ' +
        'collapses in the ash and is found looking asleep. The grammar: deponent verbs, indirect statement, gerunds and gerundives, comparatives ' +
        'and superlatives, relative pronouns, and cum clauses.',
      body: String.raw`### What happens
- **Section 13.** Flames light the night. To calm people he says they are only fires that farmers left behind. He really does sleep; people hear him snore.
- **Sections 14–16.** Ash fills the courtyard, so they wake him. Indoors the buildings sway. Outside stones fall. They choose outside and tie pillows on their heads.
- **Section 17.** It is day elsewhere, but night there, darker than any night. The sea is still wild.
- **Sections 18–19.** He lies down and asks for cold water. Flames and a smell of sulfur make the others run. He stands up, leaning on two enslaved men, and falls. Pliny thinks the thick air blocked his weak windpipe.
- **Sections 20–22.** The body is found whole, more like a sleeper than a dead man. Pliny stops: Tacitus will pick what he needs, because a letter is not a history.

The *servoli* are a reminder that **enslaved people** did work of every kind in Roman homes. Under Roman law they were property. Their names are not given.

### Verb forms
- **Deponent verbs** look passive but mean something active: *vagor* (I wander), *hortor* (I encourage), *orior* (I rise). *Innitens* (leaning on) comes from *innitor*.
- **Indirect statement**: after a verb of saying, thinking or perceiving, the subject is **accusative** and the verb is an **infinitive**. *desertasque villas per solitudinem ardere … dictitabat*: he kept saying **that** deserted houses **were burning**.
- **Gerund** (a noun made from a verb): *abeundi consilium*, a plan **of leaving**. **Gerundive** (an adjective made from a verb): *ad eas res conficiendas*, for getting these things done.

### Adjectives and adverbs
- **Comparative** (-ior, -ius): *gravior et sonantior*, heavier and louder. The adverb ends in *-ius*: *propius*, more closely.
- **Superlative** (-issimus, -errimus): *latissimae flammae*, very wide flames. The adverb often ends in *-e*: *maxime*.

### Qui, quae, quod
- A **relative pronoun** matches its antecedent in gender and number. Its case comes from its own clause.
- At the start of a sentence it can mean **“this”** or **“that.”** *quam tamen faces multae variaque lumina solvebant*: many torches and various lights, however, were relieving **this** (the night).

### Cum clauses
*Cum* with a verb can mean “when,” “since” or “although.” Try each one and keep the one that fits.

${steps({
  title: 'Translate literally: Innitens servolis duobus assurrexit et statim concidit.',
  steps: [
    { title: 'Find the verbs', body: 'Assurrexit and concidit are both perfect, third person singular: he stood up, he collapsed.' },
    { title: 'Find the subject', body: 'It isn’t stated. The verb endings and the story give “he,” Pliny the Elder.' },
    { title: 'Place the participle', body: 'Innitens is present and nominative, so it describes him: leaning on. It is deponent, so the meaning is active.' },
    { title: 'Account for the rest', body: 'Servolis duobus is ablative with innitens: on two enslaved men. Statim means “immediately.”' },
  ],
  answer: 'Leaning on two enslaved men, he stood up and immediately collapsed.',
})}`,
      blocks: [
        sentence('calm'),
        plot('6.16.13–20 in order',
          'He says the flames are only fires left by farmers',
          'He falls asleep and can be heard snoring',
          'He is woken because ash is filling the courtyard',
          'The group goes outside with pillows tied on their heads',
          'They reach the shore, but the sea is too rough',
          'He lies on a cloth and asks for cold water',
          'He stands up, leaning on two men, and falls',
          'His body is found, looking as if he were asleep'),
        sort('Name the grammar', ['Deponent verb', 'Indirect statement', 'Comparative or superlative', 'Pronoun: “which” or “this”'],
          ['an in aperto vagentur', 0, 'Vagor means “I wander.” The form is passive and the meaning is active.'],
          ['Vesuvium fuisse postea cognitum est', 1, 'It was learned later that it was Vesuvius: accusative Vesuvium with the infinitive fuisse.'],
          ['latissimae flammae', 2, 'The ending -issimae marks a superlative: very wide flames.'],
          ['quam tamen faces multae … solvebant', 3, 'Quam starts the clause and points back to nox: this (night).'],
          ['complectitur trepidantem', 0, 'Complector means “I embrace.” The form is passive and the meaning is active.'],
          ['desertasque villas … ardere', 1, 'After dictitabat: he kept saying that deserted houses were burning.'],
          ['quiescenti quam defuncto similior', 2, 'Similior is comparative: more like a man asleep than a dead one.'],
          ['quorum fulgor et claritas', 3, 'Quorum is a relative pronoun: whose glare and brightness.']),
      ],
      precheck: ask(
        'What does “hortatur” mean?',
        ['he encourages', 'Hortor is deponent. The form is passive and the meaning is active.'],
        ['he is encouraged', 'That is how a regular passive verb would work, but hortor is deponent.'],
        ['to encourage', 'That would be the infinitive, hortari.'],
        ['he encouraged', 'That would be the perfect, hortatus est.'],
      ),
      checkpoints: [
        ask(
          'Which translation of “desertas villas ardere dictitabat” is right?',
          ['He kept saying that deserted houses were burning', 'It is an indirect statement: villas is the accusative subject and ardere is the infinitive.'],
          ['He burned the deserted houses and kept talking', 'Ardere means “to be on fire.” Villas is its subject, not something he burned.'],
          ['The deserted houses kept saying that he was burning', 'Villas is accusative, and dictitabat is singular, so villas can’t be its subject.'],
          ['He kept ordering the deserted houses to be burned', 'Dictitabat is a verb of saying, and ardere is not passive.'],
        ),
        ask(
          'A sentence starts “Quo tunc avunculus meus secundissimo invectus.” The wind was named in the sentence before. How should you translate quo?',
          ['by this (wind)', 'At the start of a sentence a relative pronoun can work as a demonstrative: “this” or “that.”'],
          ['who', 'Quo is ablative, not nominative, and it refers to the wind.'],
          ['to where', 'Quo can mean that elsewhere, but here it agrees with secundissimo, “very favorable.”'],
          ['than which', 'Secundissimo is superlative, not comparative, so “than” doesn’t fit.'],
        ),
      ],
      revisit:
        'Fires explained away; sleep; pillows; wild sea; collapse; body like a sleeper. Deponent = passive form, active meaning. Indirect statement = ' +
        'accusative + infinitive. Sentence-opening qui can mean “this.” Cum = when, since, although.',
    },
    {
      id: '2.3',
      ced: 'VOC-1, 2; SUM-1, 2; CTXT-1.G, 2.E, 2.F',
      title: 'Reading 2.3: Pliny and His Mother at Misenum (6.20.1–10)',
      minutes: 8,
      summary:
        'Tacitus asked for more, so Pliny tells his own story. He was seventeen. After an earthquake at night he sat outside and read Livy. At dawn ' +
        'he and his mother left town with a frightened crowd. Carriages rolled, the sea drew back, and a black cloud split with fire. They refused to ' +
        'leave without news of his uncle.',
      body: String.raw`### Two letters, two heroes?
Letter 6.16 stops because Tacitus asked only about the uncle. Letter 6.20 answers the next question: what did **you** go through? Pliny opens with words from Vergil’s *Aeneid*, where Aeneas starts to tell of the fall of Troy: *Quamquam animus meminisse horret, ... incipiam.* “Although my mind shudders to remember, I will begin.” He is putting himself in the place of an epic hero.

### What happens
- **Sections 2–3.** Pliny studies, bathes, eats and sleeps badly. Small earthquakes are normal in Campania. That night everything seems to be turning over.
- **Sections 4–5.** His mother runs into his room just as he is getting up to wake her. They sit in the courtyard. He asks for a book by **Livy** and takes notes. A friend of his uncle, visiting from Spain, scolds them both.
- **Sections 6–7.** It is the first hour (sunrise), but the light is weak. The buildings shake, so they leave. A crowd follows, preferring someone else’s plan to its own.
- **Section 8.** The carriages roll in different directions on flat ground, even with stones to hold them.
- **Section 9.** The sea is sucked back, leaving sea creatures on the sand. A black cloud opens in long shapes of flame, bigger than lightning.
- **Section 10.** The friend says: if your uncle is alive, he wants you safe; if he is dead, he wanted you to survive him. They answer that they won’t think of their own safety while his is uncertain.

### Reading for what is implied
On reading Livy, Pliny writes *constantiam vocare an imprudentiam debeam*: I don’t know whether to call it steadiness or foolishness. He admits it may have been silly, and he still makes sure that we know about it.

### Roman context
- **Age.** *agebam enim duodevicensimum annum* means “I was in my eighteenth year,” so he was **17**.
- **Family.** A Roman household was led by the *paterfamilias*, who had power over everyone in it. Pliny’s father had died, so the uncle’s wishes carry great weight here.
- **Time.** The day had 12 hours, from sunrise to sunset. *hora prima* begins at sunrise. The sixth hour is around midday.`,
      blocks: [
        sentence('carts'),
        cards(['harena, -ae (f.)', 'sand, seashore'], ['ater, atra, atrum', 'black, dark'], ['attonitus, -a, -um', 'stunned, dazed'], ['agmen, -inis (n.)', 'crowd; marching line'], ['corripio, -ere', 'to seize; to scold'], ['debeo, -ere', 'to owe; ought'], ['otium, -i (n.)', 'leisure, calm'], ['patior, -i', 'to suffer, allow'], ['pereo, -ire', 'to perish, die'], ['vestigium, -i (n.)', 'footprint, trace, spot'], ['soleo, -ere', 'to be accustomed'], ['rumpo, -ere', 'to break, burst']),
      ],
      precheck: ask(
        'How old was Pliny the Younger during the eruption?',
        ['17', 'He was in his eighteenth year (duodevicensimum annum), so he had turned 17.'],
        ['18', 'The eighteenth year of life begins on the seventeenth birthday.'],
        ['28', 'Duodevicensimus means eighteenth: two (duo) down from (de) twentieth.'],
        ['12', 'Duo means two, but the whole word is “two from twentieth,” or eighteenth.'],
      ),
      checkpoints: [
        ask(
          'What does the crowd do in section 7?',
          ['It follows Pliny and his mother, trusting other people’s plans over its own', 'Pliny says the crowd alienum consilium suo praefert: it prefers another’s plan to its own.'],
          ['It stays in the town because the buildings look safe', 'The buildings are shaking, and people press out of the town.'],
          ['It attacks Pliny’s carriages', 'The carriages move because the ground shakes, not because of an attack.'],
          ['It sails across the bay to rescue Pliny the Elder', 'Nobody in this letter sails to help him.'],
        ),
        ask(
          'Why do Pliny and his mother refuse to escape in section 10?',
          ['They won’t look after themselves while the uncle’s fate is unknown', 'They answer that they won’t act so as to look out for their own safety while uncertain of his.'],
          ['They believe the eruption is over', 'The black cloud is still splitting with fire.'],
          ['The friend from Spain tells them to stay', 'He urges them to leave, and then runs away himself.'],
          ['Pliny wants to finish reading Livy', 'He read Livy earlier, in the courtyard. By now they are outside the town.'],
        ),
      ],
      revisit:
        'Pliny, 17, quotes the Aeneid, reads Livy in an earthquake, leaves Misenum at dawn. Carriages roll, sea draws back, black cloud flames. He and his ' +
        'mother won’t flee without news of the uncle. Hora prima = sunrise.',
    },
    {
      id: '2.4',
      ced: 'GRAM-1.E, 1.I, 1.L; GRAM-2.E, 2.S; TRAN-1; INT-1–7',
      title: 'Reading 2.4: Darkness and Return (6.20.11–20)',
      minutes: 11,
      summary:
        'The cloud covers land and sea. Pliny refuses to leave his mother. Total darkness falls, people scream and pray, and pale light finally comes ' +
        'back. The grammar: the ablative of respect, verbs that take a dative, and subjunctives in main clauses. The skill: a claim, exact Latin, and an ' +
        'explanation that connects them.',
      body: String.raw`### What happens
- **Section 11.** The friend runs. The cloud comes down over the sea and hides Capri and the tip of Misenum.
- **Section 12.** His mother begs him to leave her. She is heavy *annis et corpore*. He won’t be saved without her, takes her hand and makes her walk faster.
- **Section 13.** Ash falls. Thick darkness follows them like a flood. “Let us turn aside,” he says, so that the crowd doesn’t trample them.
- **Sections 14–15.** It is dark like a closed room with the lamp out. People call for parents, children, husbands and wives. Many pray. More say that there are no gods now. Some spread false news.
- **Sections 16–17.** The light that returns is fire. Ash falls again, and they keep standing up to shake it off. Pliny says he never groaned, because he thought the whole world was dying with him.
- **Sections 18–20.** The sun comes out pale, as in an eclipse. Everything is covered with ash as if with snow. They go back to Misenum and wait for news of his uncle.

### Grammar to know
- **Ablative of respect**, “in respect to”: *annis et corpore gravem*, heavy **in years and body**.
- **Verbs that take a dative**: *persuadeo, impero, propinquo, credo*. English gives them a direct object. Pliny also uses *immineo*: *densa caligo tergis imminebat*, thick darkness loomed **over our backs**.
- **Verbs that take an ablative**: *utor* (use) and *potior* (take possession of). **Verbs that take a genitive**: *obliviscor* (forget), and sometimes *potior*.
- **Subjunctive in a main clause**: *Deflectamus*, **let us** turn aside. *Audires*, **you would have** heard. *Possem gloriari*, I **could** boast.

${steps({
  title: 'Translate literally: densa caligo tergis imminebat, quae nos torrentis modo infusa terrae sequebatur.',
  steps: [
    { title: 'Main clause', body: 'Caligo is the subject and imminebat is imperfect. Tergis is dative after imminebat: over our backs.' },
    { title: 'Relative clause', body: 'Quae refers to caligo, which is feminine singular. Sequebatur is deponent: was following. Nos is its object.' },
    { title: 'Participle', body: 'Infusa agrees with quae: poured. Terrae is dative: over the land.' },
    { title: 'The comparison', body: 'Torrentis modo: in the manner of a torrent.' },
  ],
  answer: 'Thick darkness was looming over our backs, which was following us, poured over the land in the manner of a torrent.',
})}

### From quotation to argument
Short essay questions ask for an interpretation with Latin evidence. Use three moves.
1. **Claim.** “Pliny presents himself as loyal.”
2. **Evidence**, quoted and translated. *salvum me nisi una non futurum*: “that I would not be safe unless together with her.”
3. **Explanation.** “He ties his own survival to hers, so leaving is not an option he will even discuss.”

A summary with no Latin is not evidence. Neither is Latin with no explanation.`,
      blocks: [
        sentence('groan'),
        plot('6.20 in order',
          'Pliny’s mother runs into his room during the earthquake',
          'He reads Livy in the courtyard',
          'They leave the town, and a crowd follows',
          'The sea is sucked back from the shore',
          'The friend from Spain runs away',
          'Pliny takes his mother’s hand and refuses to leave her',
          'Total darkness falls and people cry out',
          'They return to Misenum and wait for news'),
        sort('Which claim does this Latin support?', ['Pliny shows courage or loyalty', 'The crowd is losing control', 'The world looks unnatural'],
          ['manum eius amplexus addere gradum cogo', 0, 'He takes his mother’s hand and makes her walk faster. He doesn’t leave her.'],
          ['ululatus feminarum, infantum quiritatus, clamores virorum', 1, 'The howls, cries and shouts show a crowd in panic.'],
          ['altoque cinere tamquam nive obducta', 2, 'Deep ash covers everything like snow. The landscape has changed.'],
          ['non gemitum mihi, non vocem parum fortem', 0, 'He says that no groan and no weak cry escaped him.'],
          ['mare in se resorberi', 2, 'The sea seems to be sucked back into itself.'],
          ['fictis mentitisque terroribus vera pericula augerent', 1, 'People add to real dangers with invented ones.'],
          ['salvum me nisi una non futurum', 0, 'He won’t be saved without his mother.'],
          ['qualis in locis clausis lumine exstincto', 2, 'The darkness is like a closed room with the light put out, not like a normal night.']),
        cards(['amplector, -i', 'to embrace, encircle'], ['cingo, -ere', 'to surround'], ['cogo, -ere', 'to force; to gather'], ['consido, -ere', 'to sit down, settle'], ['exstinguo, -ere', 'to put out'], ['gemitus, -us (m.)', 'groan'], ['longe', 'far off'], ['miser, -era, -erum', 'wretched'], ['morior, -i', 'to die'], ['moror, -ari', 'to delay'], ['mundus, -i (m.)', 'world, universe'], ['parum', 'too little, not enough']),
      ],
      precheck: ask(
        'What does “Deflectamus” mean?',
        ['Let us turn aside', 'It is a first person plural present subjunctive in a main clause.'],
        ['We turn aside', 'The indicative would be deflectimus.'],
        ['We were turning aside', 'The imperfect would be deflectebamus.'],
        ['Turn aside!', 'That would be an imperative, deflecte or deflectite.'],
      ),
      checkpoints: [
        ask(
          'In “annis et corpore gravem,” what do the ablatives show?',
          ['In what respect she is heavy', 'Annis and corpore are ablatives of respect: heavy in years and in body.'],
          ['When she became heavy', 'Annis is not a time phrase here. It goes with corpore, and both explain gravem.'],
          ['Who made her heavy', 'An agent needs a or ab and a passive verb.'],
          ['What she is heavier than', '“Than” needs a comparative, and gravem is a positive form.'],
        ),
        ask(
          'A student claims that Pliny makes the darkness feel complete. Which answer supports that best?',
          ['“qualis in locis clausis lumine exstincto” compares it to a closed room with the light out, so no light can come from anywhere', 'It quotes exact Latin and explains how the words support the claim.'],
          ['Pliny says it got very dark and everybody was scared', 'There is no Latin, so there is no textual evidence.'],
          ['“altoque cinere tamquam nive obducta” describes ash like snow, so it was dark', 'That line describes the return of daylight, not the darkness.'],
          ['Pliny uses the words “qualis in locis clausis lumine exstincto” in section 14', 'The quotation is right, but nothing explains how it supports the claim.'],
        ),
      ],
      revisit:
        'Mother says leave; Pliny won’t. Darkness like a closed room, crowd in panic, ash like snow, return to Misenum. Ablative of respect; immineo + ' +
        'dative; Deflectamus = let us. Claim, quoted Latin, explanation.',
    },
    {
      id: '2.5',
      ced: 'GRAM-1.A, 1.F, 1.R; GRAM-2.A, 2.R; SUM-1, 2; TRAN-1; INT-4–7',
      title: 'Reading 2.5: Another Letter at Sight',
      minutes: 8,
      summary:
        'The last reading is chosen by your teacher, often another letter. It practices the same skills on Latin you have not seen: get the general sense ' +
        'first, then translate literally and account for every word. Watch for the vocative, datives, participles and missing forms of sum.',
      body: String.raw`### How a Roman letter works
- **Greeting.** *C. PLINIUS TACITO SUO S.* The S. is short for *salutem*, and the verb is left out: “Gaius Pliny (says) greetings to his Tacitus.” Tacito is **dative**.
- **Vocative**, for the person being spoken to: *Sollemne est mihi, domine*, “It is my custom, **my lord**.” Pliny is writing to Trajan. *Mihi* is dative.
- **Goodbye.** *Vale*, “be well,” is an imperative.

### Reading at sight
1. **Read it all once** without stopping. Ask who, what and where.
2. **Find the verbs.** Their endings give you the subject, tense and mood.
3. **Match endings.** Join adjectives and participles to their nouns by case, number and gender.
4. **Guess unknown words** from context and from related words you know, then move on.
5. **Supply missing words**, above all forms of *sum*.

Try it with letter 1.6, also to Tacitus. Pliny has been hunting wild boar.

> *Ridebis, et licet rideas. Ego, ille quem nosti, apros tres et quidem pulcherrimos cepi.*

> *Ad retia sedebam; erat in proximo non venabulum aut lancea, sed stilus et pugillares.*

(*aper, apri*, wild boar; *rete, retis*, net; *venabulum*, hunting spear; *pugillares*, writing tablets)

${steps({
  title: 'Get the sense, then translate the second sentence.',
  steps: [
    { title: 'General sense', body: 'Pliny jokes that Tacitus will laugh. He caught three boars, but he was sitting by the nets with something to write on.' },
    { title: 'First verb', body: 'Sedebam is imperfect, first person: I was sitting. Ad retia: by the nets.' },
    { title: 'Second verb', body: 'Erat is singular, but it goes with a list: there was, not a spear or a lance, but a stylus and tablets.' },
    { title: 'Leftover words', body: 'In proximo means “nearby.” Now every word is used.' },
  ],
  answer: 'I was sitting by the nets; nearby there was not a hunting spear or a lance, but a stylus and writing tablets.',
})}

### Where this is tested
- **Multiple choice** (52 questions, half the score) mixes required passages with sight passages. The 20 single questions are all at sight.
- **Translation** (question 2) is scored in **15 segments**. Account for the sense of every word. One Latin word doesn’t have to equal one English word.
- **Short answer** (question 1) and the **short essay** (question 3) ask about meaning, grammar, style, context and evidence.`,
      blocks: [sentence('cloud')],
      precheck: ask(
        'What should you do first with a passage you have never seen?',
        ['Read it all once to get the general sense', 'The general sense helps you choose between meanings when you translate.'],
        ['Translate the first word, then the next word, in order', 'Latin word order differs from English, so this often gives nonsense.'],
        ['Look only for stylistic devices', 'You can’t explain a device until you know what the passage says.'],
        ['Skip every sentence that has an unknown word', 'Context often gives you the meaning.'],
      ),
      checkpoints: [
        ask(
          'In “Sollemne est mihi, domine,” what case is domine, and why?',
          ['Vocative, because Pliny is speaking to the emperor', 'The ending -e on a second declension noun in -us marks direct address.'],
          ['Ablative, because it shows means', 'The ablative would be domino.'],
          ['Dative, because it shows who benefits', 'The dative would be domino. The dative here is mihi.'],
          ['Nominative, because it is the subject', 'The nominative would be dominus.'],
        ),
        ask(
          'What is implied by “non venabulum aut lancea, sed stilus et pugillares”?',
          ['Pliny cared more about writing than about hunting', 'He sat by the nets with a stylus and tablets instead of weapons.'],
          ['Pliny had forgotten his weapons and was in danger', 'Nothing suggests fear. He expects Tacitus to laugh.'],
          ['Pliny was angry that he had caught nothing', 'He says that he caught three boars.'],
          ['Pliny used writing tablets as weapons', 'The list shows what was near him, not what he hunted with.'],
        ),
      ],
      revisit:
        'Greeting with a dative and a missing verb; vocative = person addressed; Vale. At sight: whole passage, verbs, endings, guesses, supply sum. ' +
        'Translation is scored in 15 segments, and every word must count.',
    },
  ],
};

export default pack;
