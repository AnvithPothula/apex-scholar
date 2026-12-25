/**
 * AP Latin Unit 5: Vergil's Aeneid, excerpts from Books 4, 6, 7, 11 and 12 — study pack.
 *
 * Written against the AP Latin CED effective Fall 2025 (Readings 5.1–5.7). The textbook map lists no McCreary book for
 * Latin. The Latin is from Vergil, Aeneid 4.74–89, 165–197, 305–361; 6.450–476, 788–800, 847–853; 7.45–58, 783–792,
 * 803–817; 11.532–594; 12.791–796, 803–812, 818–828, 919–952 (public domain); the translations are literal and were
 * written for this pack. Activities: the sentence and hexameter labs, plot orders, sorts and cards.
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

const pack = {
  slug: 'ap-latin/unit-5',
  subject: 'AP Latin',
  unit: 'Unit 5: Vergil’s Aeneid, Books 4, 6, 7, 11 and 12',
  examWeight: 'no unit weighting (the exam is weighted by skill)',
  intro:
    'Unit 5 finishes the Aeneid. Dido falls in love and is left, Aeneas sees Rome’s future among the dead, and a war in Italy ends with one sword stroke. ' +
    'Keep one question in mind: what does it cost to follow fate?',
  sections: [
    {
      id: '5.1a',
      ced: 'VOC-1, 2; GRAM-1.P, 2.M, 2.O; TRAN-1',
      title: 'Reading 5.1: Dido in Love (4.74–89)',
      minutes: 8,
      summary:
        'Cupid has made Dido fall in love with Aeneas. She shows him her city, asks for the same story again, and lies awake alone. While she thinks only of him, all ' +
        'work on Carthage stops.',
      body: String.raw`### Before this scene
In Book 1, **Venus** sends **Cupid** to make Dido love Aeneas. In Books 2 and 3 Aeneas tells her about the fall of Troy and seven years at sea. Now she hides her love, but it consumes her.

### Lines 74–79: day
> *incipit effari mediaque in voce resistit;*

“she begins to speak, and stops in the middle of a word.”

She leads Aeneas through the city and **shows off** (*ostentat*) its wealth. At evening she wants the same banquet, and *demens*, out of her mind, she asks to hear about the sufferings of Troy **again**: *iterum … iterumque*. She **hangs on his lips**: *pendetque iterum narrantis ab ore*. *Narrantis* is a present participle, genitive: from the mouth of the man **telling** the story.

### Lines 80–85: night
When the guests have gone, she grieves alone in the empty house and lies on the couch that he has left.

> *illum absens absentem auditque videtque*

“though apart, she hears and sees him, who is apart from her.” *Absens* is Dido and *absentem* is Aeneas. The two forms stand **side by side**, but the people don't.

She even holds his son Ascanius on her lap, *si fallere possit amorem*: to see if she can cheat her love.

### Lines 86–89: the city stops
> *non coeptae adsurgunt turres, non arma iuventus*  
> *exercet*

“The towers that were begun do not rise, the young people do not practice with weapons.”

In Book 1 Dido gave laws and shared out the work. Now *pendent opera interrupta*: the works hang, broken off. The verb ***pendent*** is the same one as *pendet* in line 79. She hangs on Aeneas, so her city hangs too.

${steps({
  title: 'Translate: Iliacosque iterum demens audire labores exposcit.',
  steps: [
    { title: 'Verb', body: 'Exposcit: she demands. The subject is Dido.' },
    { title: 'What does she demand?', body: 'Audire: to hear. It is an infinitive that completes exposcit.' },
    { title: 'Match the split pair', body: 'Iliacos … labores: Trojan sufferings, the object of audire. Three words stand between them.' },
    { title: 'What is left', body: 'Demens is nominative: she, out of her mind. Iterum: again.' },
  ],
  answer: 'And, out of her mind, she demands to hear again of the sufferings of Troy.',
})}

### Gerunds and “for the sake of”
- A **gerund** is a noun made from a verb: *eundo*, **by going**. You will meet it in line 175.
- A **gerundive** is an adjective made from a verb: *ad eas res conficiendas*, for preparing these things.
- ***causa*** or ***gratia*** after a **genitive** means “**for the sake of**.” Be careful: in line 170 *causa* is nominative and means “cause.”`,
      blocks: [
        plot('4.74–89 in order',
          'Dido leads Aeneas through the city',
          'She starts to speak and stops',
          'She asks for the story of Troy again',
          'The guests leave as the moon grows dim',
          'She lies down on the couch he left',
          'She holds Ascanius on her lap',
          'The towers of Carthage stop rising'),
        cards(['amor, -oris (m.)', 'love'], ['cado, -ere, cecidi, casum', 'to fall, set, die'], ['luna, -ae (f.)', 'moon'], ['solus, -a, -um', 'alone, only'], ['capio, -ere, cepi, captum', 'to take, seize, capture'], ['labor, labi, lapsus sum', 'to glide, slip, fall'], ['paro, -are', 'to prepare'], ['tutus, -a, -um', 'safe, protected'], ['caedes, -is (f.)', 'slaughter, killing'], ['lux, lucis (f.)', 'light'], ['quaero, -ere, quaesivi, quaesitum', 'to seek, look for'], ['spero, -are', 'to hope'], ['taceo, -ere', 'to be silent']),
      ],
      precheck: ask(
        'Why does Dido fall in love with Aeneas?',
        ['Venus sends Cupid to make her love him', 'A god causes it, so she isn’t fully free.'],
        ['Jupiter orders her to marry him', 'Jupiter orders Aeneas to leave.'],
        ['She wants his army for a war', 'Nothing in the text suggests this.'],
        ['Her husband Sychaeus asks her to', 'He is dead, and she had promised to stay faithful to him.'],
      ),
      checkpoints: [
        ask(
          'What does “pendent opera interrupta” show?',
          ['Dido’s love has stopped the work on her city', 'The same verb, pendere, describes how she hangs on Aeneas’s words.'],
          ['The Trojans have attacked Carthage', 'There is no attack.'],
          ['The city is finished', 'The works are interrupted.'],
          ['Aeneas has ordered the work to stop', 'Dido is the one who neglects it.'],
        ),
        ask(
          'In “illum absens absentem auditque videtque,” who is absens?',
          ['Dido', 'Absens is nominative, so it is the subject. Absentem goes with illum.'],
          ['Aeneas', 'He is illum … absentem, in the accusative.'],
          ['Ascanius', 'He comes in the next line.'],
          ['The moon', 'It is in the sentence before.'],
        ),
      ],
      revisit:
        'Dido shows her city, stops in mid-word, asks for Troy again, lies awake. Absens absentem: side by side, but apart. Pendet and pendent: she hangs, and so does ' +
        'her city. Genitive + causa = for the sake of.',
    },
    {
      id: '5.1b',
      ced: 'GRAM-2.Q, 3.A; STYL-2.A, 4.A, 5.D; TRAN-1',
      title: 'Reading 5.1: The Cave and Rumor (4.165–197)',
      minutes: 9,
      summary:
        'Juno sends a storm, and Dido and Aeneas meet in a cave. Earth, fire and nymphs give the signs of a wedding, but is it one? Then Rumor, a monster with an eye ' +
        'under every feather, carries the news to Iarbas.',
      body: String.raw`### Before this scene
**Juno** wants to keep Aeneas in Africa. She agrees with **Venus** on a union. During a hunt, Juno sends a storm.

### Lines 165–172: the cave
> *speluncam Dido dux et Troianus eandem*  
> *deveniunt.*

“Dido and the Trojan leader come to the **same** cave.” *Speluncam … eandem* wraps around the couple, as the cave does.

**Tellus** (Earth) and **Juno**, goddess of marriage, give a sign. Lightning flashes like wedding torches. The **nymphs** howl from the mountain top. In traditional epic the gods, and personified forces of nature, always move the story forward.

> *ille dies primus leti primusque malorum*  
> *causa fuit*

“That day was the first cause of death and the first cause of evils.” Dido no longer hides her love:

> *coniugium vocat, hoc praetexit nomine culpam.*

“**She calls it marriage**; with this name she covers her fault.” *Vocat … nomine*: it is **her** word. Is the narrator on her side? *Culpam* says that he isn't, or not completely.

### Lines 173–188: Rumor
*Fama* is a **personification**, a monster and the daughter of Earth.
- She is the fastest evil of all, and she **gains strength by going**: *virisque adquirit eundo*. *Eundo* is a gerund. *Viris* here is from *vis*, not from *vir*.
- At first she is small and afraid. Soon she walks on the ground and hides her head in the clouds.
- For every feather she has a watchful eye, a tongue, a mouth and an ear: *tot … tot … totidem … tot*. The **anaphora** makes the count feel endless.
- By night she flies, and by day she sits on roofs and frightens cities. She holds on to lies as firmly as to the truth.

### A supine
*mirabile **dictu***: “amazing **to say**.” The **supine** in **-u** follows an adjective, as in *horribile visu*, horrible to see.

### Lines 189–197: what she says
She sings of things done and **not** done alike: *pariter facta atque infecta*. The two are keeping each other warm all winter,

> *regnorum immemores turpique cupidine captos.*

“forgetful of their kingdoms and captured by shameful desire.” Then she goes straight to King **Iarbas**, whom Dido had refused, and sets his heart on fire.

### Chiasmus or synchysis?
Look for pairs and check their order. In *speluncam Dido dux et Troianus eandem*, the noun and its adjective stand at the two ends. If two pairs go **a-b-b-a**, call it **chiasmus**. If they go **a-b-a-b**, call it **synchysis**.`,
      blocks: [
        scan('monster'),
        sort('Who sees it this way?', ['Dido', 'Rumor', 'The narrator'],
          ['coniugium vocat', 'Dido', 'She calls it a marriage.'],
          ['hoc praetexit nomine culpam', 'The narrator', 'He says that the word covers a fault.'],
          ['turpique cupidine captos', 'Rumor', 'She tells people that they are captured by shameful desire.'],
          ['ille dies primus leti … causa fuit', 'The narrator', 'He knows how the story ends.'],
          ['regnorum immemores', 'Rumor', 'It is part of what she sings to the cities.']),
        plot('4.165–197 in order',
          'Dido and Aeneas reach the same cave',
          'Earth and Juno give the sign',
          'The nymphs howl on the mountain',
          'Dido calls it marriage',
          'Rumor goes through the cities of Libya',
          'Rumor reaches Iarbas'),
        cards(['fama, -ae (f.)', 'rumor, report, reputation'], ['celer, -eris, -ere', 'swift'], ['conubium, -i (n.)', 'marriage'], ['aura, -ae (f.)', 'air, breeze'], ['nomen, -inis (n.)', 'name'], ['soror, -oris (f.)', 'sister'], ['tellus, -uris (f.)', 'earth, land'], ['terreo, -ere', 'to frighten'], ['turpis, -e', 'shameful, ugly'], ['volo, -are', 'to fly'], ['mirabilis, -e', 'amazing, strange'], ['nympha, -ae (f.)', 'nymph'], ['dulcis, -e', 'sweet'], ['umbra, -ae (f.)', 'shade, shadow, ghost'], ['extremus, -a, -um', 'last, farthest']),
      ],
      precheck: ask(
        'What does “mirabile dictu” mean?',
        ['amazing to say', 'Dictu is a supine after an adjective.'],
        ['by an amazing word', 'Dictu isn’t an ablative of means here.'],
        ['she said something amazing', 'There is no main verb.'],
        ['it must be said', 'That would need a gerundive, dicendum est.'],
      ),
      checkpoints: [
        ask(
          'What does “virisque adquirit eundo” say about Rumor?',
          ['She gains strength by going', 'Viris is accusative plural of vis, and eundo is a gerund.'],
          ['She wins men over by going', 'Men would be viros. Viris here comes from vis, strength.'],
          ['She asks men where to go', 'Adquirit means gains.'],
          ['She loses strength on the way', 'It is the opposite.'],
        ),
        ask(
          'Why is it important that Dido “calls” it marriage?',
          ['It is her own word, and Aeneas will deny it', 'Vocat and nomine make it a matter of naming. In 4.339 he says that he never made such a contract.'],
          ['It proves that a legal wedding took place', 'The text gives signs from the gods but no contract.'],
          ['It shows that Iarbas has agreed', 'He hears about it later and is angry.'],
          ['It means that she wants to leave Carthage', 'She wants Aeneas to stay.'],
        ),
      ],
      revisit:
        'Storm, cave, Earth and Juno, nymphs. Coniugium vocat: her word, not his. Rumor grows by going (eundo), an eye for every feather, facts and lies alike. ' +
        'Supine: mirabile dictu. Iarbas hears it.',
    },
    {
      id: '5.2a',
      ced: 'GRAM-1.D, 2.C, 2.E, 2.I; SUM-1, 2; CTXT-3.H; INT-3, 4',
      title: 'Reading 5.2: Dido Confronts Aeneas (4.305–330)',
      minutes: 10,
      summary:
        'Dido discovers that Aeneas is about to sail in secret. Her speech moves from anger to begging. She calls on love, promises, tears and danger, and ends with ' +
        'the child she never had.',
      body: String.raw`### Before this scene
Iarbas complains to **Jupiter**, who sends **Mercury** to remind Aeneas of Italy. Aeneas prepares the ships in secret and waits for a good moment to tell Dido. She finds out first.

### Anger: lines 305–314
> *dissimulare etiam sperasti, perfide, tantum*  
> *posse nefas tacitusque mea decedere terra?*

“Did you even hope, **traitor**, that you could hide so great a crime, and leave my land in silence?”

- ***perfide*** is vocative: a man who breaks his *fides*, his word. It is the first thing that she calls him.
- *Sperasti* = *speravisti*.
- ***nec … nec … nec***: doesn't our love hold you, or the right hand you once gave, or Dido, who is about to die a cruel death? She puts her own name last.
- He would sail in **winter**, she says. If Troy still stood, would he sail even to Troy through such waves?
- *mene fugis?* “Is it **me** you are running from?”

### Begging: lines 314–319
> *per ego has lacrimas dextramque tuam te …*

She begs him **by** these tears, **by** his right hand, **by** our marriage: *per … per … per*. Then: *miserere domus labentis*, “pity a falling house.” *Miserere* is the imperative of a deponent verb and takes the **genitive**.

### Loss: lines 320–324
***Te propter … te propter***: because of **you** the Libyans hate me, my own Tyrians are hostile, and my honor and my good name are gone.

> *cui me moribundam deseris hospes*  
> *(hoc solum nomen quoniam de coniuge restat)?*

“To whom do you leave me, near death, **guest**, since only this name is left of ‘husband’?” The word has shrunk from *coniunx* to *hospes*.

### The child: lines 325–330
Will her brother **Pygmalion** destroy her walls, or will **Iarbas** lead her away captive? If at least she had a *parvulus … Aeneas*, a tiny little Aeneas, to play in her hall, she would not seem so completely alone.

Both conditions are **contrary to fact**: *suscepta **fuisset*** (pluperfect subjunctive, past) and *luderet* (imperfect subjunctive, now).

### Read the implied meaning
A **summary** on the exam can ask for more than events. Here she never says “I am afraid.” But the questions, the names of her enemies and the imagined child show a queen who has lost every protection except Aeneas.`,
      blocks: [
        sentence('child'),
        scan('beg'),
        sort('What does she appeal to?', ['His promises', 'Her danger', 'Pity'],
          ['nec te data dextera quondam', 'His promises', 'The right hand that he once gave her.'],
          ['per conubia nostra', 'His promises', 'By our marriage.'],
          ['captam ducat Gaetulus Iarbas', 'Her danger', 'Iarbas may lead her away as a captive.'],
          ['miserere domus labentis', 'Pity', 'Pity a falling house.'],
          ['mea Pygmalion dum moenia frater destruat', 'Her danger', 'Her brother may destroy her walls.'],
          ['per ego has lacrimas', 'Pity', 'By these tears.']),
      ],
      precheck: ask(
        'Which case does miserere, “have pity on,” take?',
        ['The genitive', 'Domus labentis is genitive: pity a falling house.'],
        ['The accusative', 'Its object is genitive, although English uses a direct object.'],
        ['The dative', 'Verbs like credo and parco take the dative.'],
        ['The ablative', 'Verbs like utor take the ablative.'],
      ),
      checkpoints: [
        ask(
          'What is the effect of “hospes” in line 323?',
          ['It shows that the man she called husband is now only a guest', 'She says that only this name is left of coniunx.'],
          ['It welcomes Aeneas to Carthage', 'She is reproaching him.'],
          ['It is a title of honor for a Trojan prince', 'She uses it with bitterness.'],
          ['It refers to Iarbas', 'He is named two lines later as a threat.'],
        ),
        ask(
          'What does the pluperfect subjunctive in “si qua mihi de te suscepta fuisset … suboles” tell you?',
          ['She did not have a child by Aeneas', 'It is a condition that was contrary to fact in the past.'],
          ['She will have a child soon', 'That would need a future verb.'],
          ['She had a child who died', 'The text doesn’t say this.'],
          ['She may have a child, but isn’t sure', 'A contrary-to-fact condition is definitely not true.'],
        ),
      ],
      revisit:
        'Perfide: he broke his word. Nec … nec … nec, per … per, te propter … te propter. Miserere + genitive. Coniunx has become hospes. Si … fuisset, si … luderet: ' +
        'contrary to fact, no child.',
    },
    {
      id: '5.2b',
      ced: 'GRAM-1.K, 2.I; CTXT-2.I, 3.E; INT-1–7',
      title: 'Reading 5.2: Aeneas Answers (4.331–361)',
      minutes: 10,
      summary:
        'Aeneas hides his pain and answers like a man in court. He owes Dido thanks, he never promised marriage, and he isn’t free. Apollo, his father, his son and ' +
        'Jupiter all send him to Italy. “Not by my own will.”',
      body: String.raw`### What the narrator tells us first
> *ille Iovis monitis immota tenebat*  
> *lumina et obnixus curam sub corde premebat.*

“Because of Jupiter's warnings he kept his eyes unmoved, and with a struggle he pressed the pain down in his heart.” *Obnixus*, struggling, tells us that he **feels** something. Dido can't see it.

### His argument
1. **Thanks.** I will never deny that you deserve my thanks.
2. **Facts.** I didn't hope to hide this flight. And I never held out the torches of a husband or **entered into such a contract**: *aut haec in foedera veni*.
3. **If I were free.** If the Fates let me lead my life *meis … auspiciis*, by my own choice, I would first be rebuilding **Troy**. He says this to Dido. It isn't kind.
4. **Orders.** But now Apollo orders me to **Italy**.

> *hic amor, haec patria est.*

“**This** is my love, **this** is my homeland.” Dido asked about *noster amor*. He gives the word *amor* to Italy.

5. **You did the same.** You are Phoenician and enjoy your city in Libya. Why shouldn't Trojans settle in Italy?
6. **Witnesses.** The troubled ghost of **Anchises** warns me every night. I am cheating **Ascanius** of his kingdom. And I saw **Mercury** myself, in clear light.

### The last line

> *Italiam non sponte sequor.*

“I follow Italy **not by my own will**.” The line stops here, in the middle. It is one of the unfinished lines of the *Aeneid*, which Vergil was still working on when he died. Here the silence fits.

### Pietas
***Pietas*** means reverence for the **gods**, loyalty to the **country**, and devotion to **parents and family**. Look at his witnesses: the gods, Italy, his father, his son. Each one is a part of *pietas*. Dido isn't on the list, and she never can be.

The **Fates** (*Parcae*) were three goddesses who controlled how long people lived, what they did and what they suffered.

### Whose side is Vergil on?
Good essays can go either way, if they use the Latin:

| Reading | Evidence |
|---|---|
| Aeneas is **cold** | *immota … lumina*; *pauca refert*; *neque … haec in foedera veni* |
| Aeneas **suffers** | *obnixus curam sub corde premebat*; *non sponte* |

${steps({
  title: 'Translate: nec coniugis umquam praetendi taedas aut haec in foedera veni.',
  steps: [
    { title: 'Two verbs', body: 'Praetendi: I held out. Veni: I came. Both are perfect, first person.' },
    { title: 'First half', body: 'Coniugis … taedas: the torches of a husband. Torches were part of a Roman wedding. Nec … umquam: and never.' },
    { title: 'Second half', body: 'Haec in foedera: into this contract. The preposition stands between the adjective and the noun. Foedera is plural for singular.' },
  ],
  answer: 'And I never held out the torches of a husband, or entered into this contract.',
})}`,
      blocks: [
        sentence('thanks'),
        sort('Which part of pietas is it?', ['The gods', 'Father', 'Son'],
          ['Italiam Lyciae iussere capessere sortes', 'The gods', 'Apollo’s oracles order him to Italy.'],
          ['admonet in somnis et turbida terret imago', 'Father', 'The ghost of Anchises warns him in dreams.'],
          ['quem regno Hesperiae fraudo', 'Son', 'He is cheating Ascanius of a kingdom in the west.'],
          ['interpres divum Iove missus ab ipso', 'The gods', 'Mercury, sent by Jupiter himself.'],
          ['me puer Ascanius capitisque iniuria cari', 'Son', 'The wrong done to a dear head.']),
      ],
      precheck: ask(
        'What does “Italiam non sponte sequor” mean?',
        ['I follow Italy not by my own will', 'Sponte is ablative: by choice, of one’s own accord.'],
        ['I do not follow Italy', 'Non goes with sponte.'],
        ['I follow Italy without a husband’s promise', 'Sponte isn’t related to marriage here.'],
        ['Italy follows me against its will', 'Sequor is first person, and Italiam is its object.'],
      ),
      checkpoints: [
        ask(
          'Which phrase shows best that Aeneas feels pain?',
          ['obnixus curam sub corde premebat', 'With a struggle he pressed the pain down in his heart.'],
          ['pro re pauca loquar', 'I will say a few words about the matter. It sounds like a court.'],
          ['neque … haec in foedera veni', 'He denies a contract.'],
          ['hic amor, haec patria est', 'He speaks of Italy as his love.'],
        ),
        ask(
          'Why does Aeneas mention Dido’s Phoenician origin?',
          ['She also left home to build a city abroad, so he may do the same', 'Et nos fas extera quaerere regna: it is right for us too to seek foreign kingdoms.'],
          ['He wants to insult her family', 'He uses it as a comparison.'],
          ['He wants to go to Phoenicia', 'He is going to Italy.'],
          ['He says that Phoenicians can’t marry Trojans', 'He says nothing like that.'],
        ),
      ],
      revisit:
        'He hides his pain, thanks her, denies a marriage, names his orders. Hic amor, haec patria est. Apollo, Anchises, Ascanius, Mercury. Pietas = gods, country, ' +
        'family. Italiam non sponte sequor, an unfinished line.',
    },
    {
      id: '5.3a',
      ced: 'VOC-1, 2; STYL-3.A, 4.C, 5.B, 5.E; CTXT-3.H; TRAN-1',
      title: 'Reading 5.3: Dido Among the Dead (6.450–476)',
      minutes: 9,
      summary:
        'In the underworld Aeneas sees Dido, dim as a new moon behind clouds. He weeps, swears that he left against his will, and begs her to stop. She looks at the ' +
        'ground, says nothing, and goes back to Sychaeus.',
      body: String.raw`### Before this scene
After Aeneas leaves, Dido dies by suicide. Before her death she swears eternal hatred between Carthage and his descendants. The Trojans go on by way of Sicily, where they hold funeral games for Anchises. His ghost tells Aeneas to visit him in the **underworld**. The **Sibyl**, a priestess of Apollo at **Cumae**, leads him down.

An epic hero often has to **descend to the underworld** to complete his quest. Vergil's model is Homer's ***Odyssey***.

### The simile (lines 450–455)
Dido, *recens a vulnere*, “fresh from her wound,” wanders in a great wood. Aeneas recognizes her

> *obscuram, qualem primo qui surgere mense*  
> *aut videt aut vidisse putat per nubila lunam*

“dim, like the moon that someone sees, or **thinks** he has seen, rising through the clouds at the start of the month.”

| | Book 1 | Book 6 |
|---|---|---|
| **Compared with** | **Diana**, goddess of the moon | the **moon**, thin and hidden |
| **Seen** | in full light, above all others | barely, among shadows |
| **Around her** | a crowd | no one |

### He speaks (lines 456–466)
> *funeris heu tibi causa fui?*

“Was I, alas, the cause of your death?” He seems to have been **unsure** until now. Then he swears by the stars and the gods:

> *invitus, regina, tuo de litore cessi.*

“**Unwilling**, queen, I left your shore.” Compare *non sponte* in 4.361. The orders of the gods drove me, he says, and I couldn't believe that I would bring you such great pain.

> *quem fugis?*

“Whom are you running from?” In Book 4 **she** asked *mene fugis?* Now he does.

### Her answer (lines 467–476)
She keeps her eyes **fixed on the ground** and is no more moved than hard flint or a Marpesian **rock**. This is a second comparison. In Book 4 **he** kept his eyes unmoved. Now she does, and **she never says a word**.

At last she tears herself away, *inimica*, hostile, and flees into the shady grove where **Sychaeus** returns her love: *aequat … amorem*. Aeneas follows her with tears. She ends with someone who loves her as much as she loves him. He ends **alone**.

### Reading tip
*Quam*, in line 451, is **Dido**. A relative pronoun at the start of a sentence often means “and … her.”`,
      blocks: [
        sentence('moon'),
        scan('shore'),
        sort('Book 4 or Book 6?', ['Book 4', 'Book 6'],
          ['Dido asks: mene fugis?', 'Book 4', 'She asks if he is running from her.'],
          ['Aeneas asks: quem fugis?', 'Book 6', 'The roles are reversed.'],
          ['immota tenebat lumina', 'Book 4', 'Aeneas keeps his eyes unmoved.'],
          ['solo fixos oculos aversa tenebat', 'Book 6', 'Dido keeps her eyes on the ground.'],
          ['Italiam non sponte sequor', 'Book 4', 'He follows Italy against his will.'],
          ['invitus … tuo de litore cessi', 'Book 6', 'He tells her ghost that he left unwilling.']),
        cards(['silva, -ae (f.)', 'wood, forest'], ['vulnus, -eris (n.)', 'wound'], ['iuxta', 'near, next to'], ['nemus, -oris (n.)', 'grove, wood'], ['vultus, -us (m.)', 'face, expression'], ['inimicus, -a, -um', 'hostile; enemy'], ['invitus, -a, -um', 'unwilling'], ['durus, -a, -um', 'hard, harsh'], ['cedo, -ere, cessi, cessum', 'to go away, yield'], ['inferus, -a, -um', 'below, of the lower world'], ['clamo, -are', 'to shout'], ['portus, -us (m.)', 'harbor'], ['iratus, -a, -um', 'angry']),
      ],
      precheck: ask(
        'What does Dido say to Aeneas in the underworld?',
        ['Nothing', 'She keeps her eyes on the ground and leaves.'],
        ['She forgives him', 'She is called inimica, hostile, as she leaves.'],
        ['She curses him', 'She does that in Book 4, before her death.'],
        ['She asks him to stay with her', 'He is the one who asks her to stop.'],
      ),
      checkpoints: [
        ask(
          'How does the moon simile change the picture of Dido from Book 1?',
          ['The queen who shone like Diana is now faint and hard to see', 'Diana is a goddess of the moon, and here the moon is thin and behind clouds.'],
          ['She is more powerful than before', 'Obscuram and per nubila make her dim.'],
          ['She has become a goddess', 'She is a shade among the dead.'],
          ['There is no connection', 'Both similes link her with the moon.'],
        ),
        ask(
          'What does “aut videt aut vidisse putat” add to the simile?',
          ['Aeneas can hardly be sure that it is she', 'Someone sees the moon, or only thinks that he has seen it.'],
          ['It is full daylight', 'They are in the shadows of the underworld.'],
          ['Aeneas has forgotten her name', 'He calls her infelix Dido.'],
          ['Dido is looking at the moon', 'She is the one who is compared with it.'],
        ),
      ],
      revisit:
        'Epic heroes go to the underworld. Dido like a new moon behind clouds; in Book 1 she was like Diana. Invitus, regina. He weeps and talks; she is silent stone ' +
        'and returns to Sychaeus. The roles of Book 4 are reversed.',
    },
    {
      id: '5.3b',
      ced: 'STYL-5.B, 5.E; CTXT-1.D, 2.J; TRAN-1',
      title: 'Reading 5.3: Anchises Shows Rome (6.788–800, 847–853)',
      minutes: 9,
      summary:
        'Anchises shows his son the souls of future Romans. Augustus will bring back a golden age and rule the world. Others will make better art. Rome’s art is to ' +
        'rule, to spare the defeated and to break the proud.',
      body: String.raw`### Before this scene
Aeneas finds his father **Anchises** in Elysium, the home of the blessed. Souls wait there to be born again. Anchises points out the great Romans to come. This gives Aeneas a reason to go on, and Vergil a way to praise his own time as **prophecy**.

### Augustus (lines 788–800)
*Huc … huc … hic … hic*: “now turn your eyes **here**, look at this people, **your Romans**.”

> *hic vir, hic est, tibi quem promitti saepius audis,*  
> *Augustus Caesar, divi genus, aurea condet*  
> *saecula*

“**This** is the man, this is he, whom you so often hear promised to you: Augustus Caesar, son of a god, who will found a golden age.”

- ***divi genus***: Julius Caesar was made a god after his death, and Augustus was his adopted son.
- ***aurea … saecula***: the golden age of **Saturn**, when Latium had peace and plenty.
- ***condet***: *condo* is the verb for founding a city. It appears in the proem, *dum conderet urbem*. Remember it for the last lines of the poem.
- His empire will reach the **Garamantes** in Africa and the **Indians**, beyond the path of the sun, where **Atlas** turns the sky on his shoulder.
- The Caspian kingdoms, the Sea of Azov (*Maeotia tellus*) and the seven mouths of the **Nile** already tremble. *Nile* makes a Roman reader think of Cleopatra and **Actium**.

### Rome's art (lines 847–853)
Others will beat out **bronze** that seems to breathe, bring **living faces** out of marble, argue cases better, and map the stars. *Alii* means above all the **Greeks**.

> *tu regere imperio populos, Romane, memento*  
> *(hae tibi erunt artes), pacique imponere morem,*  
> *parcere subiectis et debellare superbos.*

“**You**, Roman, remember to rule the peoples with your power (these will be your arts), to put custom upon peace, to **spare the defeated** and to **war down the proud**.”

- ***memento*** is a future imperative: remember.
- *Romane* is vocative singular. He speaks to his son and to every Roman who reads.
- *Parcere* takes the **dative**: *subiectis*.
- *parcere subiectis* and *debellare superbos* have **parallel structure**: infinitive + object, infinitive + object.

### Roman values
Romans especially valued **mercy, honesty, frugality, hard work, responsibility, courage, self-control, moral discernment** and **ethical behavior**. Their history shows that they didn't always live up to them. Keep *parcere subiectis* in mind for Reading 5.7.`,
      blocks: [
        scan('rule'),
        sort('Whose skill is it, according to Anchises?', ['Others', 'Romans'],
          ['excudent … spirantia mollius aera', 'Others', 'They will beat out bronze that breathes more softly.'],
          ['parcere subiectis', 'Romans', 'To spare the defeated.'],
          ['vivos ducent de marmore vultus', 'Others', 'They will draw living faces from marble.'],
          ['pacique imponere morem', 'Romans', 'To put custom upon peace.'],
          ['orabunt causas melius', 'Others', 'They will plead cases better.'],
          ['regere imperio populos', 'Romans', 'To rule peoples with power.'],
          ['surgentia sidera dicent', 'Others', 'They will name the rising stars.']),
        cards(['acies, -ei (f.)', 'sharp edge; eye; battle line'], ['ars, artis (f.)', 'art, skill'], ['aureus, -a, -um', 'golden'], ['aurum, -i (n.)', 'gold'], ['parco, -ere, peperci (+ dative)', 'to spare'], ['pax, pacis (f.)', 'peace'], ['faveo, -ere (+ dative)', 'to favor, support'], ['laus, laudis (f.)', 'praise, glory'], ['ordo, -inis (m.)', 'row, order, rank'], ['spiro, -are', 'to breathe'], ['victoria, -ae (f.)', 'victory'], ['ferox, -ocis', 'fierce, warlike'], ['iudex, -icis (m.)', 'judge'], ['exemplum, -i (n.)', 'example']),
      ],
      precheck: ask(
        'What does “parcere subiectis” mean?',
        ['to spare the defeated', 'Parcere takes the dative, subiectis.'],
        ['to prepare the subjects', 'That would be parare. Parcere means to spare.'],
        ['to obey your masters', 'Subiectis are the people who have been defeated.'],
        ['to defeat the proud', 'That is debellare superbos.'],
      ),
      checkpoints: [
        ask(
          'Why does Vergil put praise of Augustus in the mouth of Anchises?',
          ['As a prophecy, it makes his rule look like the work of fate', 'Anchises speaks centuries before Augustus lived.'],
          ['Anchises knew Augustus in Rome', 'He died long before Rome was founded.'],
          ['Vergil wanted to hide that he admired Augustus', 'The praise is open: aurea condet saecula.'],
          ['Augustus wrote these lines', 'Vergil wrote the poem.'],
        ),
        ask(
          'Who are the “alii” of line 847?',
          ['Other peoples, above all the Greeks', 'They were famous for sculpture, speeches and astronomy.'],
          ['The Trojans who stayed at Troy', 'Troy has fallen.'],
          ['Other Romans', 'They are contrasted with Romane in line 851.'],
          ['The gods', 'They wouldn’t plead cases.'],
        ),
      ],
      revisit:
        'Anchises in Elysium shows unborn Romans. Augustus, divi genus, aurea condet saecula, to the Garamantes, India and the Nile. Others make art; Rome rules: ' +
        'parcere subiectis et debellare superbos. Romans didn’t always live up to it.',
    },
    {
      id: '5.4',
      ced: 'VOC-1, 2; GRAM-1.M, 2.F, 3.B, 3.C, 3.E; SUM-1, 2',
      title: 'Reading 5.4: Latinus, Turnus and Camilla (Book 7)',
      minutes: 10,
      summary:
        'The second half of the poem begins. King Latinus has one daughter and no son. Turnus wants to marry her, but the gods send other signs. When war comes, Turnus ' +
        'marches out under a Chimaera, and Camilla runs like the wind.',
      body: String.raw`### A “greater work”
Vergil calls the second half of the poem a *maius opus*, a **greater** work. *Maius* is **comparative**. Books 1–6 are like the *Odyssey*, a journey. Books 7–12 are like the ***Iliad***, a war.

### Lines 45–58: a king without a son
**Latinus** rules **Latium**. He is old and has ruled in long peace. His family goes back through Faunus and Picus to **Saturn**. By fate, *fato divum*, he has no living son. *Divum* = *deorum*.

> *sola domum et tantas servabat filia sedes*  
> *iam matura viro, iam plenis nubilis annis.*

“Only a **daughter** kept the house and so great a home, now ripe for a husband, now of full age to marry.” This is **Lavinia**. She never speaks in the poem, but the war is about her.

> *petit ante alios pulcherrimus omnis*  
> *Turnus, avis atavisque potens*

“**Turnus**, the most handsome, seeks her before all the others, powerful through his grandfathers and ancestors.” *Pulcherrimus* is **superlative**.

The queen wants him as a son-in-law.

> *sed variis portenta deum terroribus obstant.*

“But **portents** of the gods stand in the way, with various terrors.” An oracle has told Latinus to marry her to a **foreigner**.

### Between the scenes
Latinus offers Lavinia to Aeneas. **Juno** is furious. She fills the Latins and the **Rutulians**, the people of Turnus, with rage against the Trojans. War breaks out.

### Lines 783–792: Turnus
*Ipse inter primos **praestanti corpore** Turnus*: Turnus himself, **with an outstanding body**. An ablative with an adjective can describe a person. He is **a whole head** taller than the rest.
- On his **helmet**, a **Chimaera** breathes the fire of Etna. The bloodier the battle, the wilder she gets.
- On his **shield** is **Io**, a girl whom Jupiter loved and who was turned into a cow, with her guard **Argus** and her father, the river god **Inachus**. Turnus claims him as an ancestor.

A monster of fire suits a man of fire. And Io was a victim of the gods.

### Lines 803–817: Camilla
Last comes ***bellatrix***, a **warrior** woman of the Volsci. Her hands aren't used to wool baskets, but she is trained to endure hard battles and to outrun the winds.

> *illa vel intactae segetis per summa volaret*  
> *gramina nec teneras cursu laesisset aristas*

“She **could** fly over the top of untouched grain, and **would not have** hurt the soft ears as she ran.” The subjunctives *volaret* and *laesisset* describe what is **possible**. This isn't a report.

Young men and mothers pour out of houses and fields to look at her. The **indirect questions** *ut … velet, ut … internectat, ut … gerat* tell what they admire: **how** purple covers her smooth shoulders, **how** gold ties her hair, **how** she carries her quiver and a shepherd's myrtle staff with a spear point. Even her weapon mixes peace and war.`,
      blocks: [
        scan('run'),
        sort('Who is it?', ['Latinus', 'Turnus', 'Camilla', 'Lavinia'],
          ['iam senior longa placidas in pace regebat', 'Latinus', 'Already old, he ruled in long peace.'],
          ['iam plenis nubilis annis', 'Lavinia', 'Of full age to marry.'],
          ['avis atavisque potens', 'Turnus', 'Powerful through his ancestors.'],
          ['toto vertice supra est', 'Turnus', 'He is a whole head taller.'],
          ['cursuque pedum praevertere ventos', 'Camilla', 'To outrun the winds.'],
          ['agmen agens equitum', 'Camilla', 'She leads a troop of cavalry.'],
          ['prolesque virilis nulla fuit', 'Latinus', 'He had no male child.']),
        cards(['ager, agri (m.)', 'field'], ['amnis, -is (m.)', 'river'], ['cornu, -us (n.)', 'horn'], ['custos, -odis (m.)', 'guard'], ['eques, -itis (m.)', 'horseman, cavalryman'], ['filia, -ae (f.)', 'daughter'], ['filius, -i (m.)', 'son'], ['plenus, -a, -um', 'full'], ['potens, -entis', 'powerful'], ['proelium, -i (n.)', 'battle'], ['pugna, -ae (f.)', 'fight'], ['tener, -era, -erum', 'soft, delicate'], ['virgo, -inis (f.)', 'girl, young woman'], ['servo, -are', 'to keep, guard, save'], ['specto, -are', 'to look at, watch'], ['iter, itineris (n.)', 'journey, way']),
      ],
      precheck: ask(
        'Why isn’t Lavinia already married to Turnus?',
        ['Portents from the gods stand in the way', 'Variis portenta deum terroribus obstant.'],
        ['Her mother hates him', 'The queen wants him as her son-in-law.'],
        ['She refuses him', 'The poem never tells us what she wants.'],
        ['Aeneas killed him', 'That happens at the end of Book 12.'],
      ),
      checkpoints: [
        ask(
          'What kind of clause is “ut fibula crinem auro internectat,” after miratur?',
          ['An indirect question: how a clasp ties her hair with gold', 'Ut means how, and the verb is subjunctive.'],
          ['A purpose clause: in order that a clasp may tie her hair', 'The people look at how she is dressed. There is no purpose.'],
          ['A result clause: so that a clasp ties her hair', 'There is no tam or tantus.'],
          ['A command: tie your hair', 'The verb is third person.'],
        ),
        ask(
          'What does the Chimaera suggest about Turnus?',
          ['He is fierce, and he burns more as the fighting gets bloodier', 'The monster rages more, the more the battles grow wild with bloodshed.'],
          ['He is afraid of fire', 'He wears the monster on his helmet with pride.'],
          ['He wants peace', 'He is marching to war.'],
          ['He is a servant of Aeneas', 'He is his enemy.'],
        ),
      ],
      revisit:
        'Books 7–12: a greater work, a war. Latinus, no son, daughter Lavinia; portents block Turnus. Turnus: tall, Chimaera, Io on his shield. Camilla: bellatrix, ' +
        'faster than wind. Ut + subjunctive after miratur = how.',
    },
    {
      id: '5.5a',
      ced: 'GRAM-1.F, 1.O, 2.J, 3.F, 4.C; TRAN-1',
      title: 'Reading 5.5: Camilla’s Escape (11.532–566)',
      minutes: 9,
      summary:
        'Diana tells how Camilla became hers. Her father, King Metabus, fled with the baby, and a flooded river blocked his way. He tied her to his spear, promised her ' +
        'to Diana, and threw.',
      body: String.raw`### Before this scene
In Book 8 Aeneas makes an alliance with **Evander**, who gives him his son **Pallas** to protect. In Book 10 Turnus **kills Pallas** and takes his **sword belt**. Remember this belt. In Book 11 Camilla fights for Turnus, and **Diana** knows that she will die.

### Who is speaking?
From line 535 the speaker is **Diana**, called *Latonia*, the daughter of Latona. She speaks to **Opis**, one of her nymphs.

> *graditur bellum ad crudele Camilla,*  
> *o virgo, et nostris nequiquam cingitur armis,*  
> *cara mihi ante alias.*

“Camilla is walking to a cruel war, o maiden, and she wears **our** weapons **in vain**, dear to me before the others.” *Nequiquam* tells us the end at the start. **Diana** is the goddess of wild animals, the hunt and fertility. As a privilege she was allowed to stay **unmarried**.

### Metabus runs (lines 539–550)
King **Metabus** was driven out of **Privernum** because people hated his cruel power. He took his baby and called her *Camilla*, after her mother *Casmilla*. Enemies followed him with spears. Then the river **Amasenus**, swollen with rain, stopped him.

> *ille innare parans infantis amore*  
> *tardatur caroque oneri timet.*

“Preparing to swim, he is slowed by love for the baby, and he fears **for** his dear burden.” ***Oneri*** is **dative**: with *timeo* it shows the person you fear **for**.

### The spear (lines 550–563)
He has a huge spear of oak. He wraps his daughter in **cork bark** and ties her to the middle of it. Then he prays:

> *alma, tibi hanc, nemorum cultrix, Latonia virgo,*  
> *ipse pater famulam voveo*

“Kind maiden, daughter of Latona, you who live in the woods, **I myself, her father, promise this girl to you** as a servant.” He calls out ***accipe***, “**take her**,” an imperative.

> *sonuere undae, rapidum super amnem*  
> *infelix fugit in iaculo stridente Camilla.*

“The waves roared; over the rushing river poor Camilla flees on the hissing spear.” The name comes last, as if we had to wait to see her land.

Metabus swims across and, *victor*, pulls spear and girl out of the grass, a **gift to Trivia** (another name of Diana).

### Grammar in this story
| Use | Latin | English |
|---|---|---|
| **cum** clause | *cum excederet urbe* | when he was leaving the city |
| **Ablative absolute** | *adducto … lacerto* | with his arm drawn back |
| **Relative clause** | *telum … quod forte gerebat* | the spear which he happened to carry |
| **Dative** | *tibi hanc … voveo* | I promise her to you |

Romans saw the gods as **allies** and prayed for help in return for a vow. A **vow** (*votum*) has to be kept.`,
      blocks: [
        sentence('exile'),
        scan('dart'),
        plot('How Camilla crossed the river',
          'Metabus is driven out of Privernum',
          'He finds the river Amasenus in flood',
          'He wraps the baby in cork bark',
          'He ties her to the middle of his spear',
          'He promises her to Diana',
          'He throws the spear over the river',
          'He swims across and pulls it from the grass'),
      ],
      precheck: ask(
        'To whom does Metabus promise his daughter?',
        ['Diana', 'He calls her Latonia virgo and Trivia.'],
        ['Juno', 'She supports the Latins, but she isn’t part of this story.'],
        ['Turnus', 'Camilla fights for him later.'],
        ['The river god Amasenus', 'The river is the danger.'],
      ),
      checkpoints: [
        ask(
          'In “caroque oneri timet,” what does Metabus fear?',
          ['That something will happen to the baby', 'Oneri is dative: he fears for his dear burden.'],
          ['The weight of his spear', 'The dear burden is his daughter.'],
          ['His daughter', 'He fears for her. Fearing her would need an accusative.'],
          ['The Volscian soldiers only', 'They follow him, but this line is about the child.'],
        ),
        ask(
          'What is the effect of “nequiquam” in line 536?',
          ['We know from the start that Camilla will die', 'Diana says that she wears her weapons in vain.'],
          ['We learn that Camilla has no weapons', 'She wears the weapons of Diana.'],
          ['We expect her to win the war', 'In vain means the opposite.'],
          ['We learn that Diana hates her', 'She calls her cara, dear.'],
        ),
      ],
      revisit:
        'Diana tells Opis the story. Metabus of Privernum, hated and exiled, baby Camilla, flooded Amasenus, cork bark, spear, vow to Diana. Oneri timet: he fears for ' +
        'his burden. Nequiquam: her death is known.',
    },
    {
      id: '5.5b',
      ced: 'GRAM-2.J; CTXT-2.B, 2.G, 3.D; INT-1–7',
      title: 'Reading 5.5: Diana’s Camilla (11.567–594)',
      minutes: 8,
      summary:
        'Camilla grows up in the wild on mare’s milk, with a tiger skin and a small bow. Many mothers want her for their sons, but she wants only Diana. The goddess ' +
        'can’t save her, so she sends an arrow for whoever kills her.',
      body: String.raw`### A childhood outside the city (lines 567–580)
No town would take Metabus in, and he was too wild to accept. He raised her in the mountains among **shepherds**, on the **milk of a wild mare**.
- As soon as she could walk, he put a small **javelin** in her hands and a bow on her shoulder.
- *pro crinali auro, pro longae tegmine pallae*: **instead of** gold for her hair, **instead of** a long robe, a **tiger skin** hung down her back.
- With a **sling** she brought down cranes and white swans.

The two *pro* phrases (**anaphora**) name what a Roman girl would wear, and then take it away.

### A choice (lines 581–584)
> *multae illam frustra Tyrrhena per oppida matres*  
> *optavere nurum; sola contenta Diana*  
> *aeternum telorum et virginitatis amorem*  
> *intemerata colit.*

“Many mothers in the Etruscan towns wished for her in vain as a daughter-in-law. **Content with Diana alone**, she keeps an eternal love of weapons and of her unmarried life, pure.”

Compare real life. Roman women who were **citizens** didn't have the same rights, protections or independence as men, by law and by custom. Most were expected to marry. Camilla lives outside all of this, and the poem admires her.

### What Diana can't do (lines 584–594)
> *vellem haud correpta fuisset*  
> *militia tali*

“I **wish** that she had **not** been caught up in such a war.” *Vellem* with the pluperfect subjunctive is a wish about something that has already gone wrong. She would now be one of my companions, dear to me.

*fatis urgetur acerbis*: she is pressed by **bitter fate**. Diana can't change it. She gives three orders:
1. ***labere***: glide down from the sky. (Imperative of a **deponent** verb.)
2. ***cape***: take these weapons.
3. ***deprome***: draw an arrow of **revenge**.

> *hac, quicumque sacrum violarit vulnere corpus,*  
> *Tros Italusque, mihi pariter det sanguine poenas.*

“With this, whoever wounds her sacred body, Trojan or Italian, **let him pay me** with his blood.” Then she will carry the body home in a hollow cloud, with its weapons.

### Interpreting the story
**Claim:** Vergil makes us mourn an enemy of Aeneas.

**Evidence:** *cara mihi comitumque foret nunc una mearum*, “she would now be dear to me and one of my companions.”

**Explanation:** *Foret* is contrary to fact, so we meet the life that she won't have. The speaker is a goddess, and even she can only grieve and take revenge. As with Dido, fate has a price, and people on the other side pay it.`,
      blocks: [
        sort('Which side of Camilla does it show?', ['The wild', 'War', 'Diana’s love'],
          ['armentalis equae mammis et lacte ferino', 'The wild', 'She was raised on the milk of a mare.'],
          ['iaculo palmas armavit acuto', 'War', 'Her father armed her hands with a sharp javelin.'],
          ['tigridis exuviae per dorsum … pendent', 'The wild', 'A tiger skin hangs down her back.'],
          ['cara mihi comitumque foret nunc una mearum', 'Diana’s love', 'She would be dear to the goddess.'],
          ['patriaeque reponam', 'Diana’s love', 'Diana will lay her to rest in her homeland.'],
          ['tela manu … puerilia torsit', 'War', 'As a child she already threw small spears.']),
        sort('Imperative or subjunctive?', ['Imperative', 'Subjunctive'],
          ['LABERE, nympha, polo', 'Imperative', 'Labere is the imperative of the deponent labor: glide!'],
          ['haec CAPE', 'Imperative', 'Take these.'],
          ['mihi … DET sanguine poenas', 'Subjunctive', 'Let him pay me.'],
          ['ultricem … DEPROME sagittam', 'Imperative', 'Draw an avenging arrow.'],
          ['VELLEM haud correpta fuisset', 'Subjunctive', 'I would wish: a wish that can’t come true.']),
      ],
      precheck: ask(
        'What does Diana say about Camilla’s fate?',
        ['She wishes it were different, but she can’t change it', 'Fatis urgetur acerbis: bitter fate presses her.'],
        ['She will save her in time', 'She can only avenge her and bring her home.'],
        ['She is glad about it', 'She calls her dear.'],
        ['She doesn’t know it', 'She says that the weapons are worn in vain.'],
      ),
      checkpoints: [
        ask(
          'What does “sola contenta Diana” tell you?',
          ['Camilla wants to serve Diana and doesn’t want to marry', 'Diana is ablative with contenta: content with Diana alone.'],
          ['Diana is the only one who is content', 'Sola … Diana is ablative here, and contenta describes Camilla.'],
          ['Camilla is lonely', 'Contenta means satisfied.'],
          ['Only Diana likes Camilla', 'Many mothers wished for her as a daughter-in-law.'],
        ),
        ask(
          'Which detail supports the claim that Vergil makes us pity an enemy?',
          ['A goddess describes the life that Camilla would have had', 'Foret nunc una mearum is contrary to fact, so it shows what is lost.'],
          ['Camilla brings down cranes with a sling', 'This shows skill, not loss.'],
          ['Metabus was hated by his people', 'This explains his exile.'],
          ['Opis is one of the nymphs', 'This only names the listener.'],
        ),
      ],
      revisit:
        'Raised on mare’s milk, tiger skin, javelin, sling. Many mothers want her; sola contenta Diana. Vellem + pluperfect subjunctive = a wish too late. Labere, cape, ' +
        'deprome. Diana can avenge but not save. We mourn an enemy.',
    },
    {
      id: '5.6',
      ced: 'VOC-1, 2; SUM-1, 2; GRAM-2.E; CTXT-3.F',
      title: 'Reading 5.6: Juno Gives In (12.791–828)',
      minutes: 9,
      summary:
        'While Aeneas and Turnus fight, Jupiter tells his wife that it is over. She gives up the war but asks for one thing: let the Latins keep their name, language ' +
        'and clothes. Troy has fallen. Let its name fall too.',
      body: String.raw`### Before this scene
Aeneas and Turnus agree to end the war by **single combat**. The Rutulians break the truce, but at last Aeneas forces Turnus to fight. On a golden cloud, **Juno** is watching.

### Jupiter (lines 793–806)
> *quae iam finis erit, coniunx? quid denique restat?*

“What end will there be now, wife? What is left, finally?” You know, he says, that Aeneas is owed to heaven and will be a **god**. You could chase the Trojans over land and sea, start an unspeakable war, and mix a wedding with grief.

> *ulterius temptare veto.*

“I **forbid** you to try any further.” Three words, after a list of four things that she could do (*agitare, accendere, deformare, miscere*). He says that it has come *ad supremum*, to the end.

### Juno (lines 807–812, 818–828)
*Summisso … vultu*, with lowered face, she says that she left Turnus and the earth ***invita***, **unwilling**. It is the word that Aeneas used to Dido.

> *et nunc cedo equidem pugnasque exosa relinquo.*

“And now I **yield**, and I leave the battles that I have come to hate.” Then she asks for something that no law of fate forbids:

> *ne vetus indigenas nomen mutare Latinos*  
> *neu Troas fieri iubeas Teucrosque vocari*  
> *aut vocem mutare viros aut vertere vestem.*

“do not order the native Latins to change their old **name**, or to become Trojans and be called Teucrians, or to change their **language** or their **clothes**.” Notice the alliteration of *v*.

> *sit Latium, sint Albani per saecula reges,*  
> *sit Romana potens Itala virtute propago:*  
> *occidit, occideritque sinas cum nomine Troia.*

“**Let there be** Latium, let there be Alban kings through the ages, let there be a Roman race, powerful through **Italian** courage. Troy has fallen. **Let it stay fallen**, together with its name.”

*Sit … sint … sit* are **subjunctives of wish**, with anaphora. *Occidit, occiderit* repeats the verb like a second blow.

### Why it matters
- It ends the **anger of Juno**, the theme of line 1.4.
- It explains why Romans, who say that they come from Trojans, speak **Latin** and live as Italians.
- The union of peoples is the future. Troy is only a memory.

### Why did Juno hate the Trojans?
At a contest for the most beautiful goddess, the Trojan prince **Paris** chose **Venus** over Juno and Minerva. Venus gave him **Helen**, the queen of Sparta, and that started the Trojan War.

${steps({
  title: 'Scan: ne vetus indigenas nomen mutare Latinos (12.823).',
  steps: [
    { title: 'Elisions', body: 'None. No word ends in a vowel, or a vowel and m, before a vowel or h.' },
    { title: 'Count', body: 'There are 15 syllables. 15 − 12 = 3, so three of the feet are dactyls.' },
    { title: 'Feet 1 and 2', body: 'nē ve-tus and in-di-ge: long, short, short. Both are dactyls.' },
    { title: 'Feet 3 and 4', body: 'nās nō and men mū: long, long. Both are spondees. Men is long because n and m follow its vowel.' },
    { title: 'Feet 5 and 6', body: 'tā-re La is a dactyl, and tī-nōs is the last foot.' },
  ],
  answer: 'D-D-S-S-D-S. It has three dactyls, as the count says.',
})}`,
      blocks: [
        sentence('names'),
        sort('What does Juno ask for, and what does she give up?', ['She asks for it', 'She gives it up', 'She doesn’t mention it'],
          ['The Latins keep their name', 'She asks for it', 'Vetus … nomen.'],
          ['The war against the Trojans', 'She gives it up', 'Pugnas … relinquo.'],
          ['The Latins keep their language', 'She asks for it', 'Vocem.'],
          ['Her help for Turnus', 'She gives it up', 'Turnum … reliqui.'],
          ['Death for Aeneas', 'She doesn’t mention it', 'Jupiter says that Aeneas is owed to heaven.'],
          ['The Latins keep their clothes', 'She asks for it', 'Vestem.']),
        cards(['denique', 'finally'], ['felix, -icis', 'happy, lucky, fruitful'], ['virtus, -utis (f.)', 'courage, excellence'], ['vestis, -is (f.)', 'clothing'], ['odium, -i (n.)', 'hatred'], ['Pallas, -antis (m.)', 'Pallas, son of Evander'], ['constituo, -ere, -ui, -utum', 'to set up, decide'], ['commoveo, -ere, -movi, -motum', 'to stir up, upset'], ['nescio, -ire', 'to not know'], ['neglego, -ere, -exi, -ectum', 'to ignore, neglect'], ['tango, -ere, tetigi, tactum', 'to touch'], ['saxum, -i (n.)', 'rock'], ['sepulcrum, -i (n.)', 'tomb'], ['vivus, -a, -um', 'alive']),
      ],
      precheck: ask(
        'What does Juno want for the Latins?',
        ['They should keep their own name, language and clothes', 'She asks that they don’t become Trojans.'],
        ['They should win the war', 'She gives up the war.'],
        ['They should move to Troy', 'Troy should stay fallen.'],
        ['They should have no kings', 'She wishes for Alban kings through the ages.'],
      ),
      checkpoints: [
        ask(
          'How do you explain the subjunctive sit in “sit Latium”?',
          ['It is a wish in a main clause: let there be Latium', 'The same use as sint and the second sit.'],
          ['It is a purpose clause', 'There is no ut, and it is a main clause.'],
          ['It is an indirect question', 'There is no question word.'],
          ['It is a condition: if there is Latium', 'There is no si.'],
        ),
        ask(
          'What did Paris do that made Juno angry?',
          ['He chose Venus as the most beautiful goddess', 'This was the Judgment of Paris.'],
          ['He burned her temple at Carthage', 'He was never in Carthage.'],
          ['He killed Turnus', 'Aeneas does that.'],
          ['He refused to marry Helen', 'He took her from Sparta.'],
        ),
      ],
      revisit:
        'Jupiter: ulterius temptare veto. Juno yields, invita, and asks: Latins keep name, language, clothes. Sit … sint … sit: wishes. Troy and its name have fallen. ' +
        'Her anger began with the Judgment of Paris.',
    },
    {
      id: '5.7a',
      ced: 'GRAM-2.N, 2.R, 2.S, 3.D, 4.D; TRAN-1',
      title: 'Reading 5.7: Turnus Falls (12.919–938)',
      minutes: 8,
      summary:
        'Aeneas throws his spear with a sound louder than siege stones or thunder. It goes through the thigh of Turnus. On his knees, Turnus admits defeat, and asks ' +
        'for pity for his old father.',
      body: String.raw`### The spear (lines 919–929)
Turnus hesitates (*cunctanti*, dative: “against him as he hesitated”). Aeneas picks his moment and throws with his whole body.

- Stones from a **siege engine** (*tormentum*) never roar so loudly, and no **lightning** cracks so hard. The comparison says **more than**, not “like.”
- *volat atri turbinis instar*: the spear flies like a **black whirlwind**, bringing dreadful death.
- It goes through the edge of his **seven-layer shield** and through the middle of his **thigh**.

> *incidit ictus*  
> *ingens ad terram duplicato poplite Turnus.*

“Huge Turnus, struck, falls to the ground **with his knee bent under him**.” *Duplicato poplite* is an ablative absolute. The subject, *Turnus*, falls at the end of the line.

The Rutulians rise with a groan, and the hills and deep woods send the sound back.

### The speech (lines 930–938)
He is now ***humilis supplex***, a humble **suppliant**, with his eyes and right hand stretched out.

> *equidem merui nec deprecor*

“**I have deserved it**, and I don't ask to be spared.”

> *utere sorte tua.*

“**Use** your luck.” ***Utere*** is the imperative of the deponent ***utor***, which takes the **ablative**.

Then he asks for something, but not for himself:

> *fuit et tibi talis*  
> *Anchises genitor*

“You **too** had such a father, Anchises.” *Dauni miserere senectae*: “pity the old age of **Daunus**.” Give me, or my body if you prefer, back to my people.

> *vicisti et victum tendere palmas*  
> *Ausonii videre; tua est Lavinia coniunx,*  
> *ulterius ne tende odiis.*

“**You have won**, and the Italians have seen me, beaten, stretch out my hands. Lavinia is your wife. **Go no further in hatred.**”

- *videre* = *viderunt*. After it, *victum tendere* is an **indirect statement**: that I, beaten, stretch out my hands.
- *ne tende* is *ne* with an imperative, the poetic form of a negative command.
- *ulterius* is the word that Jupiter used to Juno: *ulterius temptare veto*. She stopped. Will Aeneas?

### Verbs that take a special case
| Verb | Case | Example |
|---|---|---|
| *utor* | **ablative** | *utere sorte tua* |
| *misereor* | **genitive** | *Dauni miserere senectae* |
| *parco* | **dative** | *parcere subiectis* |
| *credo* | **dative** | *equo ne credite* |
| *memini* | **genitive** | *meminisse … Elissae* |`,
      blocks: [
        plot('12.919–952 in order',
          'Aeneas throws his spear',
          'The spear pierces Turnus’s thigh',
          'Turnus admits that he has lost',
          'He asks pity for his father',
          'Aeneas hesitates',
          'He sees the belt of Pallas',
          'He kills Turnus'),
        sort('Which case does the verb take?', ['Genitive', 'Dative', 'Ablative'],
          ['utor, uti, usus sum: to use', 'Ablative', 'Utere sorte tua.'],
          ['misereor, -eri: to pity', 'Genitive', 'Miserere senectae.'],
          ['parco, -ere: to spare', 'Dative', 'Parcere subiectis.'],
          ['obliviscor, -i: to forget', 'Genitive', 'Like memini, to remember.'],
          ['impero, -are: to order', 'Dative', 'The person who gets the order is dative.'],
          ['persuadeo, -ere: to persuade', 'Dative', 'The person who is persuaded is dative.']),
      ],
      precheck: ask(
        'For whom does Turnus ask pity?',
        ['His old father, Daunus', 'He reminds Aeneas of Anchises.'],
        ['Lavinia', 'He gives her up: tua est Lavinia coniunx.'],
        ['Camilla', 'She is already dead.'],
        ['Himself', 'He says that he deserves it and doesn’t beg.'],
      ),
      checkpoints: [
        ask(
          'What is “utere” in “utere sorte tua”?',
          ['An imperative: use', 'It comes from the deponent utor, so it has the passive ending -re.'],
          ['An infinitive: to use', 'The infinitive is uti.'],
          ['A perfect: they used', 'The perfect is usi sunt.'],
          ['A noun: use', 'The noun is usus.'],
        ),
        ask(
          'Why does Turnus mention Anchises?',
          ['He wants Aeneas to think of his own father and feel pity', 'Fuit et tibi talis genitor: you had such a father too.'],
          ['He killed Anchises', 'Anchises died in Sicily before the poem begins.'],
          ['Anchises promised him Lavinia', 'Anchises was dead before the Trojans came to Italy.'],
          ['He wants to insult him', 'He is a suppliant and speaks with respect.'],
        ),
      ],
      revisit:
        'Spear louder than thunder, thigh, knee. Merui nec deprecor. Utere + ablative, miserere + genitive. You had a father too. Vicisti: he admits it in public. Ulterius ' +
        'ne tende odiis: stop here, as Juno did.',
    },
    {
      id: '5.7b',
      ced: 'GRAM-4.D; STYL-1.A, 3.B; CTXT-2.I, 2.J; INT-1–7',
      title: 'Reading 5.7: The Last Lines (12.938–952)',
      minutes: 11,
      summary:
        'Aeneas is about to spare Turnus. Then he sees the belt of Pallas and kills him in rage. The poem ends there. Is this loyalty or a loss of control? Practice an ' +
        'essay with evidence for both sides.',
      body: String.raw`### He stops
> *stetit acer in armis*  
> *Aeneas volvens oculos dextramque repressit*

“Aeneas stood fierce in his armor, rolling his eyes, and **held back his right hand**.” The speech was beginning to change his mind, *iam iamque magis*, more and more.

### The belt
Then the belt of **Pallas** shines on Turnus's shoulder, *infelix*, **unlucky**. In Book 8 Aeneas had promised to protect him. Turnus killed him, and wears what he took.

> *ille, oculis postquam saevi monimenta doloris*  
> *exuviasque hausit, furiis accensus et ira*  
> *terribilis*

“He, after he drank in with his eyes the **reminders of his cruel grief** and the spoils, set on fire by **fury**, and **terrible in his anger** …”

- ***saevi***: in line 1.4 it was Juno's anger that was *saevae … iram*.
- ***hausit***, “drank,” and ***accensus***, “set on fire,” are **metaphors**.
- ***furiis***: *furor* is what Dido felt, and what Turnus felt.

### He speaks, and kills
> *tune hinc spoliis indute meorum*  
> *eripiare mihi? Pallas te hoc vulnere, Pallas*  
> *immolat et poenam scelerato ex sanguine sumit.*

“Are **you**, dressed in the spoils of my people, to be **snatched away** from me here? **Pallas**, with this wound, **Pallas** sacrifices you and takes revenge from your guilty blood.”

- **-ne** on *tu* marks a **question**.
- *eripiare* = *eripiaris*, a passive subjunctive.
- *Pallas … Pallas*: the **repetition** makes the dead boy the killer. *Immolat* is a word for religious **sacrifice**.

> *hoc dicens ferrum adverso sub pectore condit*  
> *fervidus*

“Saying this, **burning**, he buries the sword in the chest that faces him.” ***Condit***: the poem began with *dum **conderet** urbem*, “until he could **found** a city.” The same verb now sinks a sword.

### The last line
> *vitaque cum gemitu fugit indignata sub umbras.*

“and his life, with a groan, flees **resentful** to the shades below.” There is no funeral, no wedding and no city. Camilla's death in Book 11 has exactly the same line.

*Solvuntur frigore membra*, “his limbs go loose with cold,” is said of **Turnus** here. In 1.92 it was said of **Aeneas**, in the storm.

### Two readings
| Aeneas is right | Aeneas fails |
|---|---|
| He owes Evander and Pallas revenge: ***pietas*** | Anchises said *parcere subiectis* |
| Turnus is guilty: *scelerato* | *furiis accensus et ira*: he has lost his **self-control** |
| *Pallas … immolat*: a just sacrifice | Turnus is *humilis supplex* and has given up |

${steps({
  title: 'How does Vergil present Aeneas in lines 945–952? Write 3 to 4 sentences.',
  steps: [
    { title: 'Claim', body: 'Vergil presents Aeneas as a man who is overcome by anger, although the anger comes from loyalty.' },
    { title: 'Latin with its meaning', body: 'After he sees the “saevi monimenta doloris,” the reminders of his cruel grief, he is “furiis accensus et ira terribilis,” set on fire by fury and terrible in his anger.' },
    { title: 'Explain', body: 'Accensus is a metaphor and a passive form: the fury acts on him. He isn’t making a calm decision.' },
    { title: 'Add context', body: 'Anchises told Romans to spare the defeated, and Turnus has just begged as a suppliant. But Aeneas names Pallas twice, so he also sees the killing as a duty to a dead friend.' },
  ],
  answer: 'A claim, Latin of more than one word with a correct meaning, and an explanation that uses style and context.',
})}

Both readings can earn full credit. What counts is that the Latin supports your claim, and that you explain **how**.`,
      blocks: [
        sentence('belt'),
        scan('sword'),
        sort('Which reading does the evidence support better?', ['Loyalty to Pallas', 'Loss of control'],
          ['furiis accensus et ira terribilis', 'Loss of control', 'Fury and anger have set him on fire.'],
          ['Pallas te hoc vulnere, Pallas immolat', 'Loyalty to Pallas', 'He acts in the name of the boy he promised to protect.'],
          ['poenam scelerato ex sanguine sumit', 'Loyalty to Pallas', 'It is a penalty for a guilty man.'],
          ['ferrum adverso sub pectore condit fervidus', 'Loss of control', 'Fervidus, burning, is held back to the next line.'],
          ['tune hinc spoliis indute meorum', 'Loyalty to Pallas', 'Meorum: he calls Pallas one of his own.']),
        scan('end'),
      ],
      precheck: ask(
        'Why does Aeneas kill Turnus after he has started to hesitate?',
        ['He sees the sword belt of Pallas on him', 'It reminds him of his grief.'],
        ['Jupiter orders him to', 'No god speaks in this scene.'],
        ['Turnus attacks him again', 'Turnus is wounded and on the ground.'],
        ['Lavinia asks him to', 'She doesn’t speak.'],
      ),
      checkpoints: [
        ask(
          'What is the best comment on “condit” in line 950?',
          ['The verb of founding a city now buries a sword, so Rome’s beginning is tied to a killing', 'It links dum conderet urbem to the last act of the poem.'],
          ['It means that Aeneas hides his sword because he is ashamed', 'He drives it into Turnus’s chest.'],
          ['It is an example of alliteration', 'This doesn’t fit, and it doesn’t explain anything.'],
          ['It shows that the city of Rome is finished', 'Rome will be founded long after Aeneas.'],
        ),
        ask(
          'A student claims that Aeneas fails to live up to Roman values. Which evidence is strongest?',
          ['Anchises’s command parcere subiectis, together with furiis accensus', 'It sets a Roman ideal beside words that show a loss of self-control.'],
          ['Aeneas throws a very large spear', 'This happens in a fair fight and says nothing about values.'],
          ['The Rutulians groan', 'This shows their feelings, not Aeneas’s character.'],
          ['Turnus wears a belt', 'This explains the anger, but it doesn’t judge it.'],
        ),
      ],
      revisit:
        'He holds back, sees the belt of Pallas, and kills. Furiis accensus et ira. Pallas … Pallas immolat. Condit recalls conderet urbem. The poem ends with a groan. ' +
        'Pietas or loss of self-control: argue either with Latin.',
    },
  ],
};

export default pack;
