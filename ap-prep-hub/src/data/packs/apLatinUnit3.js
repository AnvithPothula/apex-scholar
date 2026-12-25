/**
 * AP Latin Unit 3: Pliny's letters on ghosts, to Trajan and to Calpurnia, and Teacher's Choice prose — study pack.
 *
 * Written against the AP Latin CED effective Fall 2025 (Readings 3.1–3.6). The textbook map lists no McCreary book for
 * Latin. The Latin is from Pliny, Epistulae 6.4, 6.7, 7.27, 10.5–7, 10.37–38 and 10.90, Seneca, Epistulae Morales 47,
 * and Caesar, De Bello Gallico 2.20 (public domain); the translations are literal and were written for this pack.
 * Editions differ on the sums in 10.37, so they are rounded. Activities: a sentence lab, plot orders, sorts, cards.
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

const pack = {
  slug: 'ap-latin/unit-3',
  subject: 'AP Latin',
  unit: 'Unit 3: Pliny’s Letters: Ghosts and Apparitions, Letters to Trajan and Calpurnia',
  examWeight: 'no unit weighting (the exam is weighted by skill)',
  intro:
    'Unit 3 finishes the required prose. Pliny tells ghost stories, asks the emperor Trajan for aqueducts and for citizenship for his doctor, ' +
    'and writes to his wife, Calpurnia. In each letter, ask two questions: what does he want, and how does he present himself?',
  sections: [
    {
      id: '3.1a',
      ced: 'VOC-1, 2; SUM-1, 2; GRAM-1.Q; GRAM-4.D',
      title: 'Reading 3.1: The Haunted House (7.27.1–8)',
      minutes: 9,
      summary:
        'Pliny asks his learned friend Sura if ghosts are real. He tells of Curtius Rufus, who met a woman who said she was Africa, and of a house in ' +
        'Athens where a ghost in chains walked at night. The philosopher Athenodorus rents the house and waits for it.',
      body: String.raw`### The question
Pliny writes to **Sura**, a learned friend. He wants to know if ghosts (*phantasmata*) are real, with a shape and some divine power (*numen*) of their own, or if they are empty things that get their image from our **fear**: *ex metu nostro*.

He tells three stories. The first two are in this reading.

### Story 1: Curtius Rufus (sections 2–3)
Rufus was still poor and unknown, on the staff of the governor of Africa. One evening, as he walked in a colonnade, a woman appeared. She was **larger and more beautiful than a human**. She said that she was **Africa**. He would go to Rome, hold offices, return to the same province with the highest power, and die there.

It all came true. Later, when he landed at Carthage, he is said to have met the same figure on the shore. He fell ill, and he gave up hope although none of his people did.

### Story 2: The house in Athens (sections 4–8)
- **The house** was large but had a bad name. At night there was a noise of iron, then of chains. Then the ghost (*idolon*) appeared: a thin, filthy **old man** with a long beard and bristling hair, with shackles on his legs and chains on his hands.
- **The people** who lived there lay awake in fear, then became ill and died. The house was left to the ghost, but it was still advertised, in case someone who didn't know wanted to buy or rent it.
- **Athenodorus**, a philosopher, comes to Athens and reads the notice. The low price makes him suspicious. He learns the whole story and rents it **all the more** (*tanto magis*).
- **That night** he sends his people to the inner rooms and sits writing, so that an idle mind won't invent fears. The chains come closer, to the door, then inside. He looks back and sees the ghost, just as he had been told.

### Fear is the theme
Fear does the real damage: *longiorque causis timoris timor erat*, “and the fear lasted longer than the causes of the fear.” Athenodorus wins because he controls his **mind**.`,
      blocks: [
        plot('7.27.5–8 in order',
          'The people in the house lie awake, fall ill and die',
          'The empty house is advertised for sale or rent',
          'Athenodorus reads the notice and suspects the low price',
          'He rents the house after he hears the whole story',
          'He sends his people to the inner rooms and starts to write',
          'He hears iron and chains but doesn’t look up',
          'He looks back and sees the ghost'),
        cards(['imago, -inis (f.)', 'image, likeness, ghost'], ['catena, -ae (f.)', 'chain'], ['vinculum, -i (n.)', 'bond, chain'], ['ferrum, -i (n.)', 'iron'], ['numen, -inis (n.)', 'divine will, divinity'], ['mens, mentis (f.)', 'mind'], ['senex, senis (m.)', 'old man'], ['fingo, -ere, finxi, fictum', 'to shape, make up'], ['haereo, -ere, haesi, haesum', 'to stick, cling'], ['tristis, -e', 'sad, gloomy'], ['ubique', 'everywhere']),
      ],
      precheck: ask(
        'What does Pliny want from Sura?',
        ['His opinion on whether ghosts are real', 'He asks if ghosts have their own form or are empty images that come from fear.'],
        ['Help to buy a haunted house', 'The house is in one of the stories.'],
        ['News about the eruption of Vesuvius', 'That is the topic of 6.16 and 6.20.'],
        ['A doctor for someone who is ill', 'The doctor is in the letters to Trajan.'],
      ),
      checkpoints: [
        ask(
          'Why does Athenodorus write while he waits for the ghost?',
          ['He wants to keep his mind busy so that it won’t invent fears', 'Pliny gives the purpose: ne vacua mens … inanes sibi metus fingeret.'],
          ['He is writing a letter to Pliny about the house', 'The text says nothing about a letter.'],
          ['He wants to record what the ghost says', 'The ghost never speaks. It only signals.'],
          ['He is trying to finish before it gets dark', 'He asks for a lamp because it is already evening.'],
        ),
        ask(
          'The woman tells Curtius Rufus that he will:',
          ['Return to Africa with the highest power and die there', 'Pliny adds facta sunt omnia: everything happened.'],
          ['Become emperor and die in Rome', 'He goes to Rome and holds offices, but he doesn’t become emperor.'],
          ['Be freed from his chains', 'Chains belong to the story of the house in Athens.'],
          ['Never go back to Africa', 'He returns to the same province.'],
        ),
      ],
      revisit:
        'Letter to Sura: are ghosts real, or do they come from fear? Curtius Rufus and “Africa.” Athens: chains, old man, cheap house. Athenodorus writes so ' +
        'that his idle mind won’t invent fears.',
    },
    {
      id: '3.1b',
      ced: 'GRAM-1.M, 1.Q; GRAM-2.I; GRAM-4.D; TRAN-1',
      title: 'Reading 3.1: Descriptions, Conditions and Questions',
      minutes: 9,
      summary:
        'An ablative noun with an adjective can describe someone. City names show at, to and from without a preposition. Conditions start with si or nisi. ' +
        'Questions use a question word, or -ne on the first or most important word.',
      body: String.raw`### Ablative of description
A noun and an adjective, both ablative, tell you what someone is like. Translate with “with” or “of.”
- *promissa barba, horrenti capillo*: **with** a long beard, **with** bristling hair

Don't confuse it with the ablative of **means**, which shows what did the action: *macie et squalore confectus*, worn out **by** thinness and filth.

### Cities again
| Question | Latin | English |
|---|---|---|
| Where? | *Erat Athenis … domus* | There was a house **at Athens** |
| Where to? | *Venit Athenas* | He comes **to Athens** |

*Athenae* is **plural**, so its locative ends in *-is*, like an ablative.

### Conditions
A condition has an “if” part and a main part. Look for **si** (if), **nisi** (if not, unless), or **sive** and **seu** (whether, or if). The mood of the verb matters:
- **Indicative**: open or real. “If you grant this, the money will not be lacking” (letter 10.90).
- **Subjunctive**: imagined, less certain or contrary to fact. *si attenderes acrius*: if you **listened** more closely.

After *si, nisi, ne* and *num*, **quis** means “anyone” or “someone,” not “who.” The same happens after *seu*: *seu quis emere … vellet*, whether **anyone** wanted to buy it.

### Questions
- A **question word**: *quis, quid, cur, quando, ubi*.
- **-ne** on the first or most important word: a yes-or-no question.
- **nonne** (non + ne) expects **yes**. *nonne et magis terribile et non minus mirum est …?* “**Isn't** this both more terrible and no less amazing?”

${steps({
  title: 'Translate literally: legit titulum auditoque pretio … percunctatus omnia docetur.',
  steps: [
    { title: 'Verbs', body: 'Legit is active: he reads. Docetur is passive: he is taught, or is told. Both can be read as vivid presents.' },
    { title: 'Ablative absolute', body: 'Audito pretio: with the price having been heard, or “after hearing the price.” The -que joins it to what came before.' },
    { title: 'Participle', body: 'Percunctatus is from a deponent verb, so it is active: having asked questions. It describes Athenodorus.' },
    { title: 'Leftover word', body: 'Omnia is accusative. With the passive of doceo, the thing taught stays accusative: he is told everything.' },
  ],
  answer: 'He reads the notice and, after hearing the price, having asked questions, he is told everything.',
})}`,
      blocks: [
        sentence('chains'),
        sort('What is the ablative doing?', ['Describes someone', 'Means or cause', 'Ablative absolute'],
          ['promissa barba', 'Describes someone', 'With a long beard: a noun and an adjective that describe the old man.'],
          ['macie et squalore confectus', 'Means or cause', 'Worn out by thinness and filth.'],
          ['audito pretio', 'Ablative absolute', 'A noun and a participle: with the price having been heard.'],
          ['horrenti capillo', 'Describes someone', 'With bristling hair.'],
          ['crescente formidine', 'Ablative absolute', 'A noun and a present participle: with the fear growing.'],
          ['Inclinato die', 'Ablative absolute', 'With the day having turned, so toward evening.']),
      ],
      precheck: ask(
        'What does “Venit Athenas” mean?',
        ['He comes to Athens', 'The accusative of a city name shows where someone goes. No preposition is needed.'],
        ['He is at Athens', 'That would be the locative, Athenis.'],
        ['He comes from Athens', 'That would be the ablative, Athenis.'],
        ['He sees Athens', 'Venit is from venio, to come.'],
      ),
      checkpoints: [
        ask(
          'A question starts with nonne. What answer does the writer expect?',
          ['Yes', 'Nonne means “isn’t it true that …?”'],
          ['No', 'That is num.'],
          ['Either yes or no', 'That is the plain ending -ne.'],
          ['A person’s name', 'That would be a question with quis.'],
        ),
        ask(
          'In “seu quis emere seu quis conducere … vellet,” what does quis mean?',
          ['anyone', 'After si, sive or seu, nisi, ne and num, quis is indefinite.'],
          ['who', 'It would mean that in a question, but this is a condition.'],
          ['which', 'That would be a form of qui.'],
          ['each one', 'That is quisque.'],
        ),
      ],
      revisit:
        'Ablative noun + adjective = description. Athenis = at Athens, Athenas = to Athens. Si, nisi, seu: indicative for real, subjunctive for imagined. ' +
        'Quis after si = anyone. Nonne expects yes.',
    },
    {
      id: '3.2',
      ced: 'GRAM-1.K; GRAM-2.C, 2.D, 2.H; CTXT-1.F, 1.J, 2.C; SUM-1, 2; INT-4–7',
      title: 'Reading 3.2: The Bones, the Haircuts and Domitian (7.27.9–16)',
      minutes: 10,
      summary:
        'The ghost leads Athenodorus to a spot in the courtyard, where bones in chains are found. After a proper burial the haunting stops. In Pliny’s ' +
        'own house, two people have their hair cut at night. He reads it as a sign that he escaped danger under Domitian.',
      body: String.raw`### The end of story 2 (sections 9–11)
The ghost beckons with a finger. Athenodorus signals it to **wait a little** and goes on writing. It rattles its chains over his head. He takes the lamp and follows. It walks slowly, turns into the courtyard and vanishes. He marks the spot with grass and leaves.

The next day he asks the **magistrates** to have the place dug up. They find **bones tangled in chains**. The bones are gathered and **buried publicly**, and the house is free of the ghost. Romans believed that the dead needed proper rites to rest.

### Story 3: Pliny's own house (sections 12–14)
- A **freedman** of Pliny's was sleeping in the same bed as his younger brother. The brother seemed to see someone sitting on the bed and cutting his hair. In the morning the hair was lying there.
- A **boy** was asleep among others in the *paedagogium*, the quarters where enslaved boys were trained. Two figures in **white tunics** came through the windows, cut his hair and left the way they came.

### What Pliny makes of it
Nothing followed, except perhaps this: *non fui reus*, “I was not put on trial.” He **would have been**, if **Domitian** had lived longer. An accusation against Pliny, handed in by **Carus**, was found in Domitian's desk. Accused men let their hair grow, so the cut hair could be a sign that the danger was pushed away.

He ends by asking Sura to argue both sides if he likes, but one **more strongly**, so that Pliny isn't left in doubt.

### Context you need
- **Domitian** ruled 81–96 CE, the last of the **Flavian** emperors. He weakened the Senate and executed several senators. Pliny had a career under him, so a story in which he was almost a victim makes Pliny look good.
- **Freed people** (*liberti*) usually became **clients** of their former owner. Most enslaved people were never freed. The boy has no name in the letter.

### Grammar to notice
- *si Domitianus … diutius vixisset*: pluperfect subjunctive, contrary to fact in the past. If he **had lived** longer (but he didn't).
- *monet ut illum locum effodi iubeant*: an **indirect command**. He advises them **to** order that place to be dug up.
- *digito, manu*: ablatives of **means**. *lento gradu*: ablative of **manner**, with a slow step.
- *non tollere oculos, non remittere stilum* (section 8): Pliny uses **infinitives as main verbs** to speed up the story. Translate them as past: he did not raise his eyes, he did not put down his stylus.`,
      blocks: [
        plot('7.27.9–11 in order',
          'The ghost beckons with a finger',
          'Athenodorus signals it to wait and goes on writing',
          'The ghost rattles its chains over his head',
          'He picks up the lamp and follows',
          'The ghost vanishes in the courtyard',
          'He marks the spot with grass and leaves',
          'Bones in chains are dug up',
          'The bones are buried and the haunting stops'),
        sentence('busy'),
        sort('Which story is it from?', ['Curtius Rufus', 'The house in Athens', 'Pliny’s own house'],
          ['mulieris figura humana grandior pulchriorque', 'Curtius Rufus', 'The figure of a woman, larger and more beautiful than a human.'],
          ['cruribus compedes, manibus catenas gerebat', 'The house in Athens', 'He wore shackles on his legs and chains on his hands.'],
          ['ex ipso vertice amputantem capillos', 'Pliny’s own house', 'Cutting hair from the very top of his head.'],
          ['Venerunt per fenestras … in tunicis albis duo', 'Pliny’s own house', 'Two came through the windows in white tunics.'],
          ['herbas et folia concerpta signum loco ponit', 'The house in Athens', 'He puts down torn grass and leaves as a marker for the place.'],
          ['iturum enim Romam honoresque gesturum', 'Curtius Rufus', 'For he would go to Rome and hold offices.']),
      ],
      precheck: ask(
        'Why does the haunting of the house in Athens stop?',
        ['The dead man’s bones are given a proper burial', 'Pliny says that the house was free of the ghost after its remains were laid to rest with due rites.'],
        ['Athenodorus frightens the ghost away', 'He follows it calmly.'],
        ['The house is torn down', 'It is still standing at the end.'],
        ['The magistrates put the ghost on trial', 'They order the digging.'],
      ),
      checkpoints: [
        ask(
          'Why does Pliny connect the cut hair with Domitian?',
          ['Accused men let their hair grow, so cut hair could mean that his danger had passed', 'An accusation against him was found in Domitian’s desk.'],
          ['Domitian had ordered everyone in Pliny’s house to cut their hair', 'There is no such order in the letter.'],
          ['Domitian’s ghost cut the hair', 'Pliny doesn’t say who the figures were.'],
          ['Cutting hair was a punishment for enslaved people', 'He reads it as a good sign for himself.'],
        ),
        ask(
          'Which translation of “si Domitianus … diutius vixisset” is right?',
          ['if Domitian had lived longer', 'Pluperfect subjunctive: it is contrary to fact in the past.'],
          ['if Domitian lives longer', 'That would be a present or future condition. Domitian was dead.'],
          ['because Domitian lived too long', 'Si means “if,” not “because.”'],
          ['although Domitian lived longer', 'Si doesn’t mean “although.”'],
        ),
      ],
      revisit:
        'Bones in chains, burial, peace. Haircuts of a freedman’s brother and a boy; Pliny links them to Domitian’s file on him. Vixisset = had lived. ' +
        'Monet ut = advises them to. Digito = means; lento gradu = manner.',
    },
    {
      id: '3.3',
      ced: 'GRAM-1.H, 1.O; GRAM-2.P; GRAM-3.A, 3.E; GRAM-4.C; STYL-1.B, 1.C, 3.B; TRAN-1',
      title: 'Reading 3.3: More Prose at Sight',
      minutes: 9,
      summary:
        'Your teacher chooses this reading. Two new pieces of grammar go with it: a dative with sum shows who has something, and a gerundive with sum shows ' +
        'what must be done. Practice both, then read a short passage by Seneca.',
      body: String.raw`### Dative with sum: who has it
Latin often says “there is to me” for “I have.”
- *Est libertus **mihi** non illitteratus*: **I have** a freedman who is not uneducated (7.27.12).

**Desum** is the opposite: something is lacking.
- *pecunia … non deerit*: money will not be lacking (10.90).

### Gerundive with sum: what must be done
The gerundive ends in **-ndus, -nda, -ndum** and agrees with its noun. With a form of *sum*, it shows **necessity**. The person who must do it is **dative**.
- *Caesari omnia uno tempore erant agenda*: everything had to be done **by Caesar** at one time (Caesar, *Gallic War* 2.20).
- *aliqua pars … testaceo opere agenda erit*: some part will have to be done in brick (10.37).
- *Curandum est, ut aqua … perducatur*: care must be taken that water is brought. This is Trajan's answer to Pliny (10.38). With no subject, the gerundive is neuter.

English usually sounds better in the active: “**Caesar had to do** everything at one time.”

### Reminders
- **Cum** with an ablative noun is “with”: *cum hoc*, with him. **Cum** with a verb is “when,” “since” or “although.”
- An adjective alone can be a **noun**: *peritioribus*, more experienced people.

### Try it: Seneca on enslaved people
Seneca (a philosopher who died in 65 CE) writes to his friend Lucilius:

> *Libenter ex iis qui a te veniunt cognovi familiariter te cum servis tuis vivere.*

> *“Servi sunt.” Immo homines. “Servi sunt.” Immo contubernales. “Servi sunt.” Immo humiles amici.*

(*libenter*, gladly; *familiariter*, on friendly terms; *immo*, no, rather; *contubernalis*, someone who shares your home; *humilis*, humble)

${steps({
  title: 'Translate the first sentence literally.',
  steps: [
    { title: 'Main verb', body: 'Cognovi is perfect, first person: I have learned. Libenter goes with it: gladly.' },
    { title: 'From whom?', body: 'Ex iis: from those. Qui a te veniunt: who come from you.' },
    { title: 'What did he learn?', body: 'Indirect statement after cognovi: te is the accusative subject of the infinitive vivere: that you live.' },
    { title: 'Leftover words', body: 'Familiariter: on friendly terms. Cum servis tuis: with your enslaved people. This cum is the preposition.' },
  ],
  answer: 'I have gladly learned from those who come from you that you live on friendly terms with your enslaved people.',
})}

**Style.** *Servi sunt* comes back at the start of each pair: **anaphora**. An imagined speaker keeps saying the same thing, and each answer raises the person higher: human beings, housemates, friends. Seneca doesn't call for an end to slavery. He asks owners to act better.`,
      blocks: [
        sort('Possession, necessity or neither?', ['Someone has something', 'Something must be done', 'Neither'],
          ['Est libertus mihi non illitteratus', 'Someone has something', 'Est with the dative mihi: I have a freedman.'],
          ['Caesari omnia uno tempore erant agenda', 'Something must be done', 'Gerundive agenda with erant. Caesari is the person who must act.'],
          ['aliqua pars … agenda erit', 'Something must be done', 'Agenda agrees with pars, and erit is future: will have to be done.'],
          ['ad scribendum', 'Neither', 'This is a gerund with ad. There is no form of sum.'],
          ['Curandum est', 'Something must be done', 'With no subject the gerundive is neuter: care must be taken.'],
          ['Erat Athenis … domus', 'Neither', 'Erat means “there was.” Athenis is locative, not dative.']),
      ],
      precheck: ask(
        'What is the best translation of “Est libertus mihi”?',
        ['I have a freedman', 'A dative with a form of sum shows possession.'],
        ['I am a freedman', 'Libertus is the subject of est. The speaker is in the dative.'],
        ['The freedman is with me', 'That would be mecum.'],
        ['He is my freedman’s', 'Libertus is nominative, not genitive.'],
      ),
      checkpoints: [
        ask(
          'In “Caesari omnia uno tempore erant agenda,” why is Caesari dative?',
          ['He is the person who had to do everything', 'With a gerundive and sum, the agent is dative.'],
          ['Everything was given to him', 'There is no verb of giving.'],
          ['He is the owner of everything', 'That would need sum without a gerundive.'],
          ['He is the subject of erant', 'The subject is omnia.'],
        ),
        ask(
          'What is the effect of repeating “Servi sunt”?',
          ['It lets each answer push harder against the same objection', 'The answers climb from human beings to friends.'],
          ['It shows that Seneca agrees with the speaker', 'Immo corrects the speaker each time.'],
          ['It makes the passage rhyme', 'Repeating a phrase at the start isn’t rhyme.'],
          ['It shows that time is passing', 'Nothing in the passage is about time.'],
        ),
      ],
      revisit:
        'Est mihi = I have. Desum = be lacking. Gerundive + sum = must be done, with the agent in the dative. Cum + ablative = with. At sight: verbs, indirect ' +
        'statements, then leftover words.',
    },
    {
      id: '3.4',
      ced: 'VOC-1, 2; TRAN-1; CTXT-1.K, 1.M, 2.C, 2.D',
      title: 'Reading 3.4: Aqueducts for Nicomedia and Sinope (10.37, 10.90)',
      minutes: 8,
      summary:
        'As governor of Bithynia-Pontus, Pliny asks Trajan for help with two water projects. Nicomedia wasted a fortune on two aqueducts. Sinope needs one. ' +
        'He shows that he has checked the facts, and he ties each project to Trajan’s glory.',
      body: String.raw`### Who, where, when
- **Trajan** ruled 98–117 CE. The empire reached its greatest size under him, and he paid for many public buildings.
- **Bithynia-Pontus** was a province on the south shore of the **Black Sea**, now in Turkey. Pliny governed it from **110 to 113 CE** and wrote these two letters there.
- **Patronage** was a system of helpful ties between people of unequal power. Patrons gave protection and favors, and clients gave support and public loyalty. Pliny and Trajan are an example at the top of society. Maecenas and Vergil are another.

### Letter 10.37: Nicomedia
| Part | What Pliny says |
|---|---|
| **Problem** | The city spent more than 3 million sesterces on one aqueduct, then 200,000 on another. Both were left unfinished |
| **Evidence** | He went **himself** to a very pure spring: *Ipse perveni ad fontem purissimum* |
| **Plan** | Raise it on arches, so that water reaches more than the low parts of the city. Use old stone, and brick, which is *facilius et vilius*, easier and cheaper |
| **Request** | Send a water engineer or an architect |
| **Praise** | The work's usefulness and beauty are *saeculo tuo … dignissimam*, most worthy of your age |

### Letter 10.90: Sinope
Sinope is short of water: *aqua deficiuntur*. There is good, plentiful water **16 miles** away. But for a little more than a mile the ground near the source is *suspectus et mollis*, doubtful and soft. Pliny has already ordered a cheap **test** to see if it can hold the structure. He will collect the money, if Trajan approves.

### How he asks
- **He addresses the emperor as *domine***, my lord.
- **He shows his work.** He visits, tests and counts costs.
- **He makes it easy to say yes.** The city pays. Trajan gives permission and expert help.
- **He offers glory.** A useful, beautiful building belongs to the emperor's age.

### Grammar to notice
- *novo impendio est opus*: **opus est** with an ablative means “there is need of.” A new expense is needed.
- *videtur … posse perduci*: *videor* in the passive usually means **seem**. It **seems** that it can be brought.
- *ne rursus eveniat quod accidit*: a negative purpose clause. **So that** what happened does **not** happen again.
- *an recipere et sustinere opus possit*: an **indirect question**. **Whether** it can bear and hold up the work.`,
      blocks: [
        sentence('water'),
        sort('Nicomedia or Sinope?', ['Nicomedia (10.37)', 'Sinope (10.90)'],
          ['The city has already wasted money on two aqueducts', 'Nicomedia (10.37)', 'Tantam pecuniam male perdiderunt: they have badly wasted so much money.'],
          ['The ground near the source may be too soft', 'Sinope (10.90)', 'Locus suspectus et mollis.'],
          ['A few arches are still standing', 'Nicomedia (10.37)', 'Manent adhuc paucissimi arcus.'],
          ['Pliny asks for an engineer or architect', 'Nicomedia (10.37)', 'Mitti a te vel aquilegem vel architectum.'],
          ['The water is 16 miles away', 'Sinope (10.90)', 'Ab sexto decimo miliario: from the sixteenth milestone.'],
          ['Trajan is asked to help a very thirsty colony', 'Sinope (10.90)', 'Valde sitientis coloniae.']),
        cards(['arcus, -us (m.)', 'arch, bow'], ['civitas, -atis (f.)', 'city, state, citizenship'], ['perdo, -ere, -didi, -ditum', 'to waste, ruin, lose'], ['pervenio, -ire, -veni, -ventum', 'to arrive, reach'], ['sustineo, -ere, -tinui, -tentum', 'to hold up, support'], ['mollis, -e', 'soft'], ['paucus, -a, -um', 'few, little'], ['tempto, -are, -avi, -atum', 'to try, test'], ['vel … vel', 'either … or'], ['genus, -eris (n.)', 'kind, sort, family'], ['saeculum, -i (n.)', 'age, generation']),
      ],
      precheck: ask(
        'Where was Pliny when he wrote letters 10.37 and 10.90?',
        ['In Bithynia-Pontus, as its governor', 'He governed this province on the Black Sea from 110 to 113 CE.'],
        ['In Egypt, as its prefect', 'The prefect of Egypt is mentioned in letter 10.7. He is Pompeius Planta.'],
        ['In Campania, with his wife', 'Calpurnia goes there in letter 6.4, without him.'],
        ['In Rome, as emperor', 'Trajan was the emperor.'],
      ),
      checkpoints: [
        ask(
          'What does “Ipse perveni ad fontem purissimum” do for Pliny’s request?',
          ['It shows that he has checked the source in person', 'Ipse stresses that he went himself, which makes his advice more reliable.'],
          ['It shows that he wants to be paid for the trip', 'He never asks for money for himself.'],
          ['It shows that Trajan visited the spring', 'Perveni is first person: I arrived.'],
          ['It shows that the water is dirty', 'Purissimum is superlative: very pure.'],
        ),
        ask(
          'Which translation of “ne rursus eveniat quod accidit” is right?',
          ['so that what happened doesn’t happen again', 'Ne with the subjunctive is a negative purpose clause.'],
          ['so that it happens again', 'Ne makes the purpose negative.'],
          ['because it happened again', 'Ne doesn’t mean “because.”'],
          ['it never happened before', 'Accidit means “it happened.”'],
        ),
      ],
      revisit:
        'Bithynia-Pontus, 110–113. Nicomedia: two failed aqueducts, send an expert. Sinope: water 16 miles away, soft ground, test ordered. Patronage: help for ' +
        'loyalty. Opus est + ablative; an = whether.',
    },
    {
      id: '3.5',
      ced: 'GRAM-1.D, 1.P, 1.R; GRAM-2.F, 2.N; CTXT-1.L, 1.M, 2.B; SUM-1, 2',
      title: 'Reading 3.5: Citizenship for Harpocras (10.5–7)',
      minutes: 9,
      summary:
        'Pliny’s doctor Harpocras, a freed Egyptian, helped him through a dangerous illness. Pliny asks Trajan for Roman citizenship for him, then learns that ' +
        'an Egyptian needed Alexandrian citizenship first. Trajan agrees, with a warning.',
      body: String.raw`### The three letters
1. **10.5, Pliny asks.** Last year he was so ill that his life was in danger. He hired **Harpocras**, an *iatraliptes*, a doctor who used massage and ointments. Only Trajan's kindness lets him repay the man's *sollicitudini et studio*, his care and dedication. He asks for **Roman citizenship** for him. Harpocras is a foreigner, freed by a foreign woman, Thermuthis, who has died. Pliny also asks for full citizen rights for two freedwomen, because their patron asked him to.
2. **10.6, Pliny thanks him, with a problem.** Trajan said yes at once. But experts told Pliny that he should have asked for **Alexandrian** citizenship first, because Harpocras was an **Egyptian**. Pliny thought that Egyptians were like any other foreigners.
3. **10.7, Trajan answers.** Emperors don't give Alexandrian citizenship **lightly** (*non temere*). But since Harpocras already has the Roman one, he can't refuse. He needs to know which district (*nomus*) Harpocras is from, so that he can write to **Pompeius Planta**, the prefect of Egypt.

These letters are from about **98 CE**, at the start of Trajan's reign and years before Pliny governed Bithynia.

### Why it mattered
- **Citizenship** gave free men legal protection, a trial, the vote and the right to run for office. **Women** who were citizens did not have the same rights or independence.
- **The empire** reached around nearly all of the Mediterranean. **Egypt** had its own rules, and **Alexandria** was its great city at the mouth of the Nile.

### Turning a mistake into a compliment
Pliny says that he doesn't regret his ignorance. It let him be **in debt to Trajan more than once** for the same man: *ut tibi pro eodem homine saepius obligarer*. Even his error becomes thanks. That is patronage at work: each favor makes the tie stronger.

### Grammar
- **Indirect question**: a question word and a **subjunctive**, after a verb of asking, knowing or telling. *ex quo nomo sit, notum mihi facere debebis*: you will have to let me know **what district he is from**.
- **Indirect statement**: *admonitus sum … debuisse me … impetrare*, I was advised **that I ought to have obtained** it.
- **Request without ut**: *rogo des ei civitatem Romanam*, I ask **that you give** him Roman citizenship. The subjunctive *des* is enough.
- **causa** after a genitive means “for the sake of”: *valetudinis causa*, for the sake of her health (letter 6.4). **Gratia** works the same way.
- **Vocative**: *domine*.`,
      blocks: [
        sentence('advice'),
        plot('Letters 10.5–7 in order',
          'Pliny falls dangerously ill',
          'He hires Harpocras to treat him',
          'He asks Trajan for Roman citizenship for Harpocras',
          'Trajan says yes',
          'Experts tell Pliny that a step was missed',
          'He asks for Alexandrian citizenship too',
          'Trajan agrees and asks which district Harpocras is from'),
        sort('Name the clause', ['Indirect question', 'Indirect statement', 'Request or command'],
          ['ex quo nomo sit', 'Indirect question', 'A question word and the subjunctive sit: what district he is from.'],
          ['debuisse me … impetrare', 'Indirect statement', 'Accusative me with the infinitive debuisse: that I ought to have obtained.'],
          ['rogo des ei civitatem Romanam', 'Request or command', 'Rogo and the subjunctive des, with ut left out.'],
          ['an … sustinere opus possit', 'Indirect question', 'From letter 10.90: whether it can hold up the work.'],
          ['monet ut illum locum effodi iubeant', 'Request or command', 'From letter 7.27: he advises them to order it.'],
          ['patronamque eius iam pridem decessisse', 'Indirect statement', 'That his patron had died long ago: patronam with decessisse.']),
      ],
      precheck: ask(
        'Why does Pliny ask Trajan to make Harpocras a citizen?',
        ['He wants to repay the doctor who cared for him in a dangerous illness', 'He says that only Trajan’s kindness lets him give fair thanks.'],
        ['Harpocras paid him to ask', 'There is no mention of a payment.'],
        ['Harpocras is his son', 'Harpocras is a freed foreigner.'],
        ['Trajan was ill and needed a doctor', 'Pliny was the one who was ill.'],
      ),
      checkpoints: [
        ask(
          'What mistake did Pliny make in his first request?',
          ['He didn’t ask for Alexandrian citizenship first', 'The rule applied because Harpocras was an Egyptian.'],
          ['He gave the wrong name for the doctor', 'The name isn’t the problem.'],
          ['He wrote to the prefect of Egypt, not to Trajan', 'Trajan is the one who will write to the prefect.'],
          ['He asked for citizenship for a man who had died', 'It was the doctor’s patron who had died.'],
        ),
        ask(
          'In “ex quo nomo sit, notum mihi facere debebis,” why is sit subjunctive?',
          ['It is in an indirect question', 'The question “From what district is he?” depends on “let me know.”'],
          ['It is in a purpose clause', 'There is no ut or ne.'],
          ['It is a command', 'The order comes from debebis: you will have to.'],
          ['It is contrary to fact', 'Trajan is asking for a real fact.'],
        ),
      ],
      revisit:
        '10.5 asks for Roman citizenship for the doctor; 10.6 thanks and adds Alexandrian; 10.7 agrees and asks his district. Indirect question = question ' +
        'word + subjunctive. Causa + genitive = for the sake of. Rogo des = I ask that you give.',
    },
    {
      id: '3.6a',
      ced: 'VOC-1, 2; TRAN-1; STYL-1.C, 1.D, 5.A; GRAM-1.P',
      title: 'Reading 3.6: Letters to Calpurnia (6.4, 6.7)',
      minutes: 8,
      summary:
        'Calpurnia is in Campania for her health, and Pliny can’t be with her. He says that he fears everything and asks for a letter or two a day. She keeps ' +
        'his books beside her; he reads her letters again and again. Repetition carries the feeling.',
      body: String.raw`### Letter 6.4: worry
Calpurnia, Pliny's young wife, has gone to **Campania** for her health (*valetudinis causa*). His work didn't let him go with her or follow at once. He has never complained more about it.

He wanted to see with his own eyes how her strength and her **little body** (*corpusculo*) were doing. Not knowing is the worst part:

> *Vereor omnia, imaginor omnia*: “I fear everything, I imagine everything.”

He asks for **one or even two letters a day**. He will feel safer while he reads, and afraid again as soon as he has finished: *securior dum lego, statimque timebo cum legero*.

### Letter 6.7: longing
Now she has written that she feels his absence badly. Her **one comfort** is to hold his **books** in place of him, and often to put them where he usually is. He is glad that she misses him. He takes up her letters again and again, as if they were new. If her letters are so sweet, how sweet is her conversation! He tells her to write as often as she can, though it delights him so much that it **tortures** him.

### Style and what it does
| Latin | Device | Effect |
|---|---|---|
| *quid viribus, quid corpusculo* | **anaphora** | One worry after another |
| *Vereor omnia, imaginor omnia* | **parallel structure** | Fear and imagination feed each other |
| *Gratum est quod …, gratum quod …* | **anaphora** | He lingers on what pleases him |
| *accendor* (I am set on fire) | **metaphor** | Longing is a fire, and her letters feed it |

*Corpusculum* is a **diminutive**: a small form of *corpus*. Here it is tender and worried.

### Whose view is this?
We hear only **Pliny's** voice. What Calpurnia felt comes to us through him, and he **revised his letters** before he published them. They show how he wanted a loving marriage to look, and himself as a husband. That doesn't make the feeling false, but say “Pliny presents,” not “Calpurnia felt.”`,
      blocks: [
        sentence('longing'),
        sort('Letter 6.4 or letter 6.7?', ['6.4: he is worried', '6.7: they miss each other'],
          ['Vereor omnia, imaginor omnia', '6.4: he is worried', 'He imagines the worst while she is ill and away.'],
          ['epistulas tuas lectito', '6.7: they miss each other', 'Lectito means “I read again and again.”'],
          ['valetudinis causa in Campaniam', '6.4: he is worried', 'She has gone to Campania for the sake of her health.'],
          ['pro me libellos meos teneas', '6.7: they miss each other', 'She holds his books in place of him.'],
          ['singulis vel etiam binis epistulis', '6.4: he is worried', 'He asks for one or even two letters a day.'],
          ['Gratum est quod nos requiris', '6.7: they miss each other', 'He is glad that she misses him.']),
        cards(['cura, -ae (f.)', 'care, concern'], ['cotidie', 'every day'], ['numquam', 'never'], ['timeo, -ere, -ui', 'to fear'], ['anxius, -a, -um', 'anxious'], ['gratus, -a, -um', 'pleasing, dear'], ['accendo, -ere, -cendi, -censum', 'to set on fire'], ['delecto, -are, -avi, -atum', 'to delight, please'], ['sermo, -onis (m.)', 'conversation, talk'], ['simul', 'at the same time, together'], ['voluptas, -atis (f.)', 'pleasure']),
      ],
      precheck: ask(
        'Why are Pliny and Calpurnia apart in letter 6.4?',
        ['She went to Campania for her health and his work kept him away', 'He complains that his duties didn’t let him go with her or follow at once.'],
        ['She went to Bithynia to see Trajan', 'Trajan isn’t in this letter.'],
        ['They had an argument', 'The letter is full of concern for her.'],
        ['He is ill and she is working', 'It is the other way around.'],
      ),
      checkpoints: [
        ask(
          'What does the future perfect in “statimque timebo cum legero” tell us?',
          ['He will be afraid again as soon as he has finished reading', 'Legero: when I (will) have read. The comfort lasts only as long as the letter.'],
          ['He was afraid before he read', 'Timebo is future, and legero is future perfect.'],
          ['He is afraid to read her letters', 'He asks for more of them.'],
          ['She will be afraid when she reads his letter', 'Both verbs are first person: I.'],
        ),
        ask(
          'Which claim is best supported by letter 6.7?',
          ['Pliny presents letters as a comfort that also makes absence harder to bear', 'He says that it delights him in such a way that it tortures him: ita me delectet ut torqueat.'],
          ['Pliny is bored by Calpurnia’s letters', 'He reads them again and again.'],
          ['Calpurnia wants Pliny to stop writing books', 'She keeps his books beside her.'],
          ['We know Calpurnia’s feelings from her own words', 'Her letters are not in the collection. We have only his report.'],
        ),
      ],
      revisit:
        '6.4: Campania, health, fear, one or two letters a day. 6.7: his books, her letters, sweet talk, delight that tortures. Anaphora, parallel structure, ' +
        'metaphor of fire. Only Pliny speaks, in letters that he revised.',
    },
    {
      id: '3.6b',
      ced: 'INT-1–7; STYL-5.A',
      title: 'Reading 3.6: Comparing the Letters and the Short Essay',
      minutes: 8,
      summary:
        'Free-response question 3 gives you 40–60 words of Pliny or 35–55 words of Vergil. Part A asks what it says, with the Latin and a translation. Part B asks ' +
        'for an interpretation in three or four sentences, with Latin and an explanation. It is worth 8 points.',
      body: String.raw`### Pliny plays different parts
| Letters | His role | How he looks |
|---|---|---|
| **7.27** to Sura | curious friend | Learned, open, and once in danger from a bad emperor |
| **10.37, 10.90** to Trajan | governor | Careful with money, active, loyal |
| **10.5–6** to Trajan | client who is also a patron | Grateful, and helpful to people below him |
| **6.4, 6.7** to Calpurnia | husband | Tender and anxious |

**Power** runs through all of them. Below Trajan, Pliny asks. Above Harpocras, he can give. With Calpurnia he shows need, but he is the one who tells the story.

### The short essay (question 3)
- **Part A, 3 points:** (i) identify something in the passage, (ii) give the **Latin** that shows it, (iii) **translate** that Latin.
- **Part B, 5 points:** in 3 or 4 complete sentences, answer the question with an **interpretation**, cite Latin that is **more than one word**, translate or paraphrase it, and **explain** how it supports your answer.

You may cite by line number, but you must still show what the Latin means.

### Model
> *Gratum est quod nos requiris, gratum quod his fomentis acquiescis; invicem ego epistulas tuas lectito atque identidem in manus quasi novas sumo.*

(*fomentum*, comfort, remedy; *acquiesco*, to find rest; *invicem*, in turn; *identidem*, again and again)

${steps({
  title: 'How does Pliny show that he shares Calpurnia’s feelings?',
  steps: [
    { title: 'Interpretation', body: 'Pliny shows that they miss each other equally, because he does with her letters what she does with his books.' },
    { title: 'Latin with its meaning', body: 'He writes “epistulas tuas lectito atque identidem in manus … sumo”: I read your letters again and again, and repeatedly take them into my hands.' },
    { title: 'Explain the content', body: 'Lectito means more than “read.” The repeated action shows that one reading isn’t enough, and holding the letters puts them in her place.' },
    { title: 'Add style or context', body: 'Invicem, “in turn,” makes the two habits mirror each other, so the marriage looks mutual.' },
  ],
  answer: 'One claim, one good piece of Latin with its meaning, and two sentences that say why it proves the claim.',
})}

### Common ways to lose points
- **Repeating the question** without answering it.
- Citing **one word**, or Latin with no translation.
- Naming a device and stopping. Say what it **does**.
- **Forgetting the case** in Part A (iii). In the College Board's sample, “illness” alone doesn't earn the point for an ablative. “By an illness” does.`,
      blocks: [
        sort('Which part of the essay is it?', ['Interpretation', 'Latin and its meaning', 'Explanation'],
          ['Pliny presents himself as a careful governor.', 'Interpretation', 'It answers the question with a claim.'],
          ['He writes “Ipse perveni ad fontem purissimum,” I myself went to a very pure spring.', 'Latin and its meaning', 'More than one word, and translated.'],
          ['Going there in person shows that he checked the facts before he asked for help.', 'Explanation', 'It says why the Latin supports the claim.'],
          ['Pliny turns his mistake into praise for Trajan.', 'Interpretation', 'It is a claim about what Pliny is doing.'],
          ['“saepius obligarer” means that he is in debt more often.', 'Latin and its meaning', 'It quotes two words and gives their sense.'],
          ['The word “more often” makes a second favor sound like an honor and not a nuisance.', 'Explanation', 'It connects the Latin to the claim.']),
      ],
      precheck: ask(
        'What must Part B of the short essay include besides an interpretation?',
        ['Latin of more than one word, its meaning, and an explanation', 'You have to show that you understand the Latin and say how it supports your answer.'],
        ['A full translation of the passage', 'Only the Latin that you cite needs to be translated or paraphrased.'],
        ['A summary of the author’s life', 'Context can help, but only if it supports the answer.'],
        ['The names of three stylistic devices', 'You don’t need to name any device.'],
      ),
      checkpoints: [
        ask(
          'Which sentence works best as an interpretation of letters 10.5 and 10.6?',
          ['Pliny’s gratitude to his doctor also lets him show his loyalty to Trajan', 'It makes a claim that quotations from both letters can support.'],
          ['Pliny writes two letters to Trajan', 'This is a fact, not an interpretation.'],
          ['Pliny’s feelings explain his request', 'This only repeats a question. It doesn’t say which feelings.'],
          ['Letter 10.5 has a vocative in it', 'This names a form and makes no claim.'],
        ),
        ask(
          'A student translates “gravissima valetudine” as “a very serious illness.” What is missing?',
          ['The ablative: “by a very serious illness”', 'Part A (iii) needs the case as well as the meaning.'],
          ['The superlative', '“Very serious” gives the superlative.'],
          ['The plural', 'Valetudine is singular.'],
          ['Nothing is missing', 'The scoring notes say that the ablative must be translated.'],
        ),
      ],
      revisit:
        'Pliny as friend, governor, client, patron and husband. Question 3: Part A = identify, Latin, translate. Part B = claim, Latin of more than one word with ' +
        'its meaning, explanation. Translate the case.',
    },
  ],
};

export default pack;
