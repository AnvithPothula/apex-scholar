/**
 * AP Art History Unit 2: Ancient Mediterranean, 3500 BCE–300 CE — study pack.
 *
 * Written against the AP Art History CED (V.1, 2020; topics 2.1–2.4, essential
 * knowledge CUL-1.A.5–11, MPT-1.A.7–9, INT-1.A.1–3, PAA-1.A.1–4, THR-1.A.5–7)
 * and all 36 required works, 12–47. Titles, dates and media are the CED's. No
 * photographs are embedded (image rights), so each work is described. Works are
 * grouped by culture, which is how the exam's attribution question treats them.
 *
 * Two Apex simulations: pose-lab (kouros to contrapposto) and span-lab (post
 * and lintel, vault and dome). The textbook map lists no intelligent textbook.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, when })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-art-history/unit-2',
  subject: 'AP Art History',
  unit: 'Unit 2: Ancient Mediterranean, 3500 BCE–300 CE',
  examWeight: 'about 15% of the multiple-choice section',
  intro:
    'Thirty-six required works from the Near East, Egypt, Greece, Etruria and Rome. For each one, learn what it looks like, who it was for, and what it borrowed. ' +
    'Keep the official image set open beside this pack, because it describes the works and doesn’t show them.',
  sections: [
    {
      id: '2.1a',
      ced: 'CUL-1.A.5, MPT-1.A.7, PAA-1.A.2',
      title: 'The Ancient Near East',
      minutes: 9,
      summary:
        'City-states and empires in Mesopotamia and Persia used art to connect rulers with gods. Artists set important people apart with size and told stories in horizontal bands.',
      body: String.raw`### One region, many powers
The **ancient Near East** covers today's Iraq, Syria, Iran, Turkey and their neighbors, from 3500 to 330 BCE. Power passed from the **Sumerians** to the Akkadians, Babylonians, **Assyrians** and **Persians**.

Religion runs through almost all of it. Kings claimed to act for the gods, or took on godlike features themselves.

### Two tools for telling a story
- **Registers:** a scene is divided into horizontal bands, read one at a time.
- **Hierarchical scale:** the most important person is the largest.

Figures often combine views: the head and legs in profile, and the shoulders turned to the front.

### The works
**12. White Temple and its ziggurat.** Uruk (modern Warka, Iraq). Sumerian. c. 3500–3000 BCE. Mud brick.
- A **ziggurat** is a stepped platform that lifts a temple toward the sky.
- The temple was whitewashed, so it could be seen across the flat land. The room inside was small, for priests and leaders.

**14. Statues of votive figures.** Square Temple at Eshnunna (modern Tell Asmar, Iraq). Sumerian. c. 2700 BCE. Gypsum inlaid with shell and black limestone.
- They stood in the temple and **prayed for the people who gave them**. The hands are clasped and the eyes are huge, always watching the god.

**16. Standard of Ur.** Royal Tombs at Ur (modern Tell el-Muqayyar, Iraq). Sumerian. c. 2600–2400 BCE. Wood inlaid with shell, lapis lazuli and red limestone.
- One side shows **war** and the other **peace**, in three registers each. The king is the tallest.
- The blue lapis lazuli came from what is now Afghanistan. It is evidence of long-distance trade.

**19. The Code of Hammurabi.** Babylon (modern Iran). Susian. c. 1792–1750 BCE. Basalt.
- At the top, the sun god **Shamash**, seated and larger, gives the king symbols of power. The laws are carved below.
- The image says that the laws come from a god.

**25. Lamassu.** Citadel of Sargon II, Dur Sharrukin (modern Khorsabad, Iraq). Neo-Assyrian. c. 720–705 BCE. Alabaster.
- Winged bulls with human heads guarded the gates. They have **five legs**: from the front they stand still, and from the side they walk.

**30. Audience Hall (apadana) of Darius and Xerxes.** Persepolis, Iran. Persian. c. 520–465 BCE. Limestone.
- A huge hall of columns where the king received visitors. Reliefs on the stairs show people from across the empire calmly bringing gifts.
- The message is unity under one king.`,
      blocks: [
        sort('What was each work for?', ['Worship', 'A ruler’s power'],
          ['White Temple and its ziggurat', 0, 'It raised a temple toward the sky.'],
          ['Votive figures from Eshnunna', 0, 'They prayed in place of the people who gave them.'],
          ['Lamassu', 1, 'They guarded a king’s gates and impressed visitors.'],
          ['Apadana at Persepolis', 1, 'The king received people from the whole empire there.'],
          ['The Code of Hammurabi', 1, 'It shows a god backing the king and his laws.']),
      ],
      precheck: ask('In a Near Eastern relief, how can you usually tell who the king is?',
        ['He is the largest figure', 'This is hierarchical scale.'],
        ['He is the only one shown from the back', 'Kings are usually shown in the combined view, with shoulders to the front.'],
        ['He stands in the lowest register', 'Important scenes are often at the top.'],
        ['He is the only one with a face', 'Other figures have faces too.']),
      checkpoints: [
        ask('Why does a lamassu have five legs?',
          ['So it looks complete from the front and from the side', 'From the front it stands still. From the side it walks.'],
          ['To show that it is stronger than a real bull', 'The extra leg solves a viewing problem.'],
          ['Because a leg was added in a later repair', 'It was planned from the start.'],
          ['To stand for the five parts of the empire', 'There is no evidence for this.']),
        ask('What does the top of the Code of Hammurabi tell a viewer who can’t read?',
          ['The king’s laws have the approval of a god', 'Shamash hands Hammurabi symbols of authority.'],
          ['The king has defeated the sun god', 'The god is seated and larger, and the king stands before him.'],
          ['The laws were written by the people', 'The image shows only a god and a king.'],
          ['The stone marks the king’s grave', 'It is a public law monument.']),
      ],
      revisit:
        'Registers and hierarchical scale. White Temple raises worship. Votive figures pray for donors. Standard of Ur: war and peace. Hammurabi: law from Shamash. Lamassu: five legs. Apadana: an empire bringing gifts.',
    },
    {
      id: '2.1b',
      ced: 'CUL-1.A.6–7, MPT-1.A.7–8, PAA-1.A.3',
      title: 'Egypt: Built for Eternity',
      minutes: 8,
      summary:
        'Egyptian art was made to last forever and to serve the dead. Strict rules shaped how people were drawn, and a person’s rank decided how ideal or how natural they looked.',
      body: String.raw`### Permanence
Dynastic Egypt (3000–30 BCE) believed in a **cycle of rebirth**. The **ka**, or spirit, lived on after death and needed a home. So tombs held **ka statues**, food, furniture and texts.

The **pharaoh** was a god-king, descended from the sun god. That is why so much art is about the sun.

### The rules (the canon)
Artists followed a fixed set of rules, or **canon**, for many centuries:
- head and legs in profile, with the eye and shoulders from the front
- important people drawn larger
- hard, lasting materials for the most important figures

| Who is shown | How they look |
|---|---|
| Pharaoh | **Idealized:** young, strong, still |
| Lower ranks | More **natural:** soft bodies, signs of age |

### The works
**13. Palette of King Narmer.** Predynastic Egypt. c. 3000–2920 BCE. Greywacke.
- Narmer wears the crown of Upper Egypt on one side and the crown of Lower Egypt on the other. The palette is about the **unification of Egypt**.
- It already has registers, hierarchical scale and the combined view.

**15. Seated scribe.** Saqqara, Egypt. Old Kingdom, Fourth Dynasty. c. 2620–2500 BCE. Painted limestone.
- The soft chest and alert face look like a real person. A scribe was respected, but he wasn't a god, so he could be shown more naturally.

**17. Great Pyramids (Menkaura, Khafre, Khufu) and Great Sphinx.** Giza, Egypt. Old Kingdom, Fourth Dynasty. c. 2550–2490 BCE. Cut limestone.
- Royal tombs. The shape may suggest the rays of the sun. Each pyramid was one part of a larger group with temples for the king's cult.

**18. King Menkaura and queen.** Old Kingdom, Fourth Dynasty. c. 2490–2472 BCE. Greywacke.
- Stiff, frontal and joined to the stone behind them. The king steps forward, but his weight stays on both feet.
- It gave the king's ka a body that would never wear out.`,
      blocks: [
        sort('Idealized or natural?', ['Idealized', 'Natural'],
          ['A pharaoh with a smooth, muscular body', 0, 'A god-king is shown as perfect.'],
          ['A scribe with a soft stomach', 1, 'Lower rank allowed a more lifelike body.'],
          ['King Menkaura, calm and ageless', 0, 'His body is made for eternity.'],
          ['A servant bending over to work', 1, 'Ordinary people could be shown moving and working.'],
          ['A queen the same height as the king, with a perfect figure', 0, 'Royal women were idealized too.']),
      ],
      precheck: ask('Why did Egyptians put statues of the dead in tombs?',
        ['To give the ka a place to live', 'The ka, or spirit, needed a lasting body.'],
        ['To show visitors where to pay', 'Tombs were sealed, not visited like museums.'],
        ['To practice before carving temples', 'They were finished works with a religious job.'],
        ['To record the family’s taxes', 'They served the afterlife.']),
      checkpoints: [
        ask('Which feature shows that the Seated scribe was not a pharaoh?',
          ['His soft, natural body', 'The canon let artists show lower ranks with less idealization.'],
          ['He is made of stone', 'Pharaohs were carved in stone too.'],
          ['He is painted', 'Many royal works were painted as well.'],
          ['He faces the front', 'Royal statues are frontal too.']),
        ask('What is the main message of the Palette of King Narmer?',
          ['One king has joined Upper and Lower Egypt', 'He wears both crowns, one on each side.'],
          ['Egypt has been conquered by Persia', 'That happened more than 2,000 years later.'],
          ['The sun disk is the only god', 'That idea belongs to Akhenaten.'],
          ['Scribes are the equals of kings', 'Narmer is by far the largest figure.']),
      ],
      revisit:
        'Eternity, ka, god-king. Canon: combined view, hierarchical scale. Rank decides idealized or natural. Narmer unites Egypt. Scribe is natural. Pyramids are sun-linked tombs. Menkaura is frontal and joined to the stone.',
    },
    {
      id: '2.1c',
      ced: 'CUL-1.A.6–7, MPT-1.A.8, PAA-1.A.1',
      title: 'Egypt: The New Kingdom',
      minutes: 8,
      summary:
        'New Kingdom rulers built vast temples and rich tombs. One of them, Akhenaten, changed the religion and the style. After him, the old rules came back.',
      body: String.raw`### Temples for gods and kings
**20. Temple of Amun-Re and Hypostyle Hall.** Karnak, near Luxor, Egypt. New Kingdom, 18th and 19th Dynasties. Temple: c. 1550 BCE; hall: c. 1250 BCE. Cut sandstone and mud brick.
- Visitors passed through **pylons**, huge sloped gateways, along one straight path.
- A **hypostyle hall** is a roof held up by many columns. Here the middle columns are taller, which leaves room for a **clerestory**: a row of high windows that lets in light.
- Fewer and fewer people were allowed in as the rooms became darker and smaller.

**21. Mortuary temple of Hatshepsut.** Near Luxor, Egypt. New Kingdom, 18th Dynasty. c. 1473–1458 BCE. Sandstone, partially carved into a rock cliff, and red granite.
- Hatshepsut was a woman who ruled as pharaoh. Statues give her a king's kilt, headdress and false beard, because those were the signs of the office.
- Long terraces echo the lines of the cliff.

### A short revolution
**22. Akhenaten, Nefertiti, and three daughters.** New Kingdom (Amarna), 18th Dynasty. c. 1353–1335 BCE. Limestone.
- Akhenaten replaced Egypt's many gods with one, the sun disk **Aten**. The rays end in small hands that offer life to the royal family.
- The **Amarna style** is relaxed and curved, with long heads and soft stomachs. Parents play with their children, which was new for royal art.

### The old ways return
**23. Tutankhamun's tomb, innermost coffin.** New Kingdom, 18th Dynasty. c. 1323 BCE. Gold with inlay of enamel and semiprecious stones.
- The young king holds the crook and flail of **Osiris**, god of the dead. Gold was linked to the skin of the gods.

**24. Last judgment of Hunefer (page from the Book of the Dead).** New Kingdom, 19th Dynasty. c. 1275 BCE. Painted papyrus scroll.
- Read it from left to right. **Anubis** leads Hunefer in. His heart is weighed against a **feather**, which stands for truth. **Thoth** records the result, and **Horus** presents him to Osiris.
- It is a guide for passing safely into the afterlife.`,
      blocks: [
        timeline('Put these Egyptian works in order', [
          [-3000, 'Palette of King Narmer', 'c. 3000 BCE'],
          [-2550, 'Great Pyramids', 'c. 2550 BCE'],
          [-1473, 'Mortuary temple of Hatshepsut', 'c. 1473 BCE'],
          [-1353, 'Akhenaten, Nefertiti, and three daughters', 'c. 1353 BCE'],
          [-1323, 'Tutankhamun’s innermost coffin', 'c. 1323 BCE'],
          [-1275, 'Last judgment of Hunefer', 'c. 1275 BCE'],
        ]),
      ],
      precheck: ask('What is a clerestory?',
        ['A row of high windows that lets light into a hall', 'At Karnak, taller middle columns make room for it.'],
        ['A sloped gateway in front of a temple', 'That is a pylon.'],
        ['A stepped platform under a temple', 'That is a ziggurat.'],
        ['A list of spells for the dead', 'That is the Book of the Dead.']),
      checkpoints: [
        ask('How does the relief of Akhenaten’s family break with earlier royal art?',
          ['It shows curved, relaxed bodies and family affection', 'The Amarna period changed both style and subject.'],
          ['It stops showing the sun', 'The sun disk Aten is at the center.'],
          ['It shows only the king', 'His wife and daughters are there too.'],
          ['It is the first art made in stone', 'Stone had been used for over 1,000 years.']),
        ask('Why do statues of Hatshepsut show a kilt and a false beard?',
          ['They were the signs of a pharaoh’s office', 'She used the traditional image of a king to show her right to rule.'],
          ['Sculptors thought she was a man', 'Inscriptions make clear that she was a woman.'],
          ['All Egyptian women dressed that way', 'These were royal symbols.'],
          ['They were added by the Romans', 'They were part of the original statues.']),
      ],
      revisit:
        'Karnak: pylons, hypostyle hall, clerestory. Hatshepsut: terraces and a king’s symbols. Akhenaten: Aten, curved Amarna style. Tutankhamun: gold, Osiris. Hunefer: heart weighed against a feather.',
    },
    {
      id: '2.1d',
      ced: 'CUL-1.A.8–11, PAA-1.A.4',
      title: 'Greece: Archaic to Classical',
      minutes: 10,
      summary:
        'Greek art is sorted by style: Archaic, Classical and Hellenistic. Archaic figures are stiff and smiling. Classical figures are balanced, calm and ideal, and Athens rebuilt its Acropolis in that spirit.',
      body: String.raw`### Three styles
| Period | Look |
|---|---|
| **Archaic** (c. 600–480 BCE) | Stiff, frontal, "Archaic smile" |
| **Classical** (c. 480–323 BCE) | Calm, balanced, ideal proportions |
| **Hellenistic** (c. 323–31 BCE) | Movement, emotion, drama |

Greek proportions stood for the values of **harmony and order**.

### Archaic
**27. Anavysos Kouros.** Archaic Greek. c. 530 BCE. Marble with remnants of paint.
- A **kouros** is a statue of a nude young man. This one marked the grave of a soldier. The stance comes from Egypt, but he stands free of the stone and is nude.

**28. Peplos Kore from the Acropolis.** Archaic Greek. c. 530 BCE. Marble, painted details.
- A **kore** is a clothed young woman. She was a gift to a goddess and once held an offering. Greek statues were brightly **painted**.

### Classical
**33. Niobides Krater.** Anonymous vase painter of Classical Greece known as the Niobid Painter. c. 460–450 BCE. Clay, red-figure technique (white highlights).
- Apollo and Artemis kill the children of Niobe, who had boasted. Figures stand at **different heights** to suggest depth.

**34. Doryphoros (Spear Bearer).** Polykleitos. Original 450–440 BCE. Roman copy (marble) of Greek original (bronze).
- Polykleitos wrote a **canon** of perfect proportions, and this statue shows it. The weight rests on one leg, which is called **contrapposto**.

**36. Grave stele of Hegeso.** Attributed to Kallimachos. c. 410 BCE. Marble and paint.
- A seated woman takes a jewel from a box held by a servant. The mood is quiet, and the setting is the home, where Athenian women were expected to be.

### Athens
**26. Athenian agora.** Archaic through Hellenistic Greek. 600 BCE–150 CE. Plan.
- The open center of city life: market, meetings, courts and temples. Male citizens practiced democracy there.

**35. Acropolis.** Athens, Greece. Iktinos and Kallikrates. c. 447–410 BCE. Marble.
- Athens rebuilt its sacred hill after the Persians destroyed it. The **Parthenon** honored Athena and the city.
- It is mostly **Doric**, with an **Ionic** frieze inside. Its lines curve slightly so that they look straight.
- The **Plaque of the Ergastines** shows ordinary Athenians in a procession. In **Victory adjusting her sandal**, thin cloth clings to the body as if it were wet.`,
      blocks: [
        sim('pose-lab'),
        sort('Archaic or Classical?', ['Archaic', 'Classical'],
          ['Weight even on both feet, arms at the sides', 0, 'This is the kouros pose.'],
          ['Weight on one leg, hips and shoulders tilted', 1, 'This is contrapposto.'],
          ['A fixed little smile', 0, 'The “Archaic smile” disappears in the Classical period.'],
          ['A calm face and ideal proportions from a written canon', 1, 'This describes the Doryphoros.'],
          ['Hair carved as a pattern of beads', 0, 'Archaic hair is a design more than real hair.']),
      ],
      precheck: ask('What does contrapposto mean?',
        ['The body’s weight rests on one leg', 'The hips and shoulders then tilt in opposite directions.'],
        ['The figure is painted in bright colors', 'Greek statues were painted, but that isn’t contrapposto.'],
        ['The figure is carved on a flat background', 'That is relief.'],
        ['The figure smiles', 'That is the Archaic smile.']),
      checkpoints: [
        ask('How does the Anavysos Kouros differ from Egyptian statues such as Menkaura?',
          ['He is nude and stands free of the stone block', 'The pose is similar, but the stone between and behind his limbs is gone.'],
          ['He rests on one leg', 'His weight is still on both feet. Contrapposto comes later.'],
          ['He was never painted', 'Traces of paint remain.'],
          ['He shows a god-king', 'He marks the grave of a young soldier.']),
        ask('What did the rebuilt Acropolis say about Athens?',
          ['It was powerful, pious and proud after surviving the Persians', 'The buildings honored Athena and the city together.'],
          ['It had accepted Persian rule', 'The rebuilding followed the Persian defeat.'],
          ['It had given up its gods', 'The Parthenon was dedicated to Athena.'],
          ['It cared only about trade', 'Trade centered on the agora below.']),
      ],
      revisit:
        'Archaic: stiff, smiling kouros and kore. Classical: contrapposto, canon, calm. Doryphoros by Polykleitos. Acropolis rebuilt after the Persians. Hegeso: home life. Agora: democracy and trade.',
    },
    {
      id: '2.1e',
      ced: 'CUL-1.A.8–9, INT-1.A.3',
      title: 'Hellenistic Drama',
      minutes: 6,
      summary:
        'After Alexander the Great, Greek art spread across a wide world. It became dramatic and emotional, and it reached out into the viewer’s space.',
      body: String.raw`### From calm to drama
**Hellenistic** art follows the conquests of **Alexander the Great**. It keeps the skill of Classical art and adds **movement, strong feeling and real-looking bodies**, including tired and wounded ones.

### The works
**37. Winged Victory of Samothrace.** Hellenistic Greek. c. 190 BCE. Marble.
- Nike, goddess of victory, lands on the front of a stone ship. Wind presses the cloth against her body. She probably celebrated a win at sea.

**38. Great Altar of Zeus and Athena at Pergamon.** Asia Minor (present-day Turkey). Hellenistic Greek. c. 175 BCE. Marble.
- Gods fight giants in deep relief all around the base. Some figures seem to climb out onto the steps.
- The kings of Pergamon had beaten the Gauls. The myth compares their victory to order defeating chaos.

**40. Alexander Mosaic from the House of Faun, Pompeii.** Republican Roman. c. 100 BCE. Mosaic.
- Alexander charges, and the Persian king **Darius** turns to flee. It is probably a Roman copy of a lost Greek painting.
- Thousands of tiny colored stones create light, shadow and a horse seen from behind.

**41. Seated boxer.** Hellenistic Greek. c. 100 BCE. Bronze.
- He is strong, but he is old for a fighter, exhausted and bleeding. Copper shows the cuts.
- Compare him with the Doryphoros. One is a perfect idea of a man, and the other is a man after a fight.

### Greek or Roman?
Many Hellenistic works survive only as Roman copies, or were made for Roman owners. That is why the exam's framework studies them together.`,
      blocks: [
        timeline('Watch the human figure change', [
          [-2490, 'King Menkaura and queen', 'c. 2490 BCE'],
          [-530, 'Anavysos Kouros', 'c. 530 BCE'],
          [-450, 'Doryphoros', '450–440 BCE'],
          [-190, 'Winged Victory of Samothrace', 'c. 190 BCE'],
          [-100, 'Seated boxer', 'c. 100 BCE'],
        ]),
      ],
      precheck: ask('Which word best describes Hellenistic sculpture?',
        ['Dramatic', 'It shows movement and strong emotion.'],
        ['Rigid', 'That fits Archaic figures.'],
        ['Abstract', 'Bodies look very real.'],
        ['Faceless', 'Faces show pain, effort and fear.']),
      checkpoints: [
        ask('How does the Seated boxer depart from Classical ideals?',
          ['He shows age, wounds and exhaustion', 'Hellenistic artists took an interest in real suffering.'],
          ['He has no muscles', 'He is powerfully built.'],
          ['He stands in contrapposto', 'He is sitting down.'],
          ['He is carved in low relief', 'He is a free-standing bronze.']),
        ask('Why did the rulers of Pergamon choose a battle of gods and giants for their altar?',
          ['It compared their own victory to order defeating chaos', 'Myth turned a recent war into something timeless.'],
          ['They wanted to record the laws of the city', 'There is no law text in the frieze.'],
          ['They wanted to honor Persia', 'The altar honors Zeus and Athena.'],
          ['They had no other myths', 'Greek culture had a huge store of stories.']),
      ],
      revisit:
        'After Alexander: movement, emotion, realism. Nike lands on a ship. Pergamon: gods against giants, figures leave the wall. Alexander Mosaic copies a Greek painting. Boxer: a worn, real body.',
    },
    {
      id: '2.2a',
      ced: 'CUL-1.A.8–9, INT-1.A.3, PAA-1.A.4',
      title: 'The Etruscans',
      minutes: 6,
      summary:
        'The Etruscans of central Italy took ideas from Greece and made them their own. Their tombs show couples dining together, and their temples were built to be seen from the front.',
      body: String.raw`### Who they were
The **Etruscans** lived in city-states in central Italy, c. 700–100 BCE, before Rome controlled the region. Little of their writing survives. We know them mostly from **tombs** and from what outsiders wrote.

### The works
**29. Sarcophagus of the Spouses.** Etruscan. c. 520 BCE. Terra cotta.
- A husband and wife lie together on a dining couch. The faces have the Archaic smile, borrowed from Greece.
- They are shown as **equals at a banquet**. In Greece, respectable wives did not attend such parties.

**31. Temple of Minerva (Veii, near Rome, Italy) and sculpture of Apollo.** Master sculptor Vulca. c. 510–500 BCE. Original temple of wood, mud brick, or tufa (volcanic rock); terra cotta sculpture.
- Life-size painted gods stood **on the roof**. Apollo strides forward in a robe.

**32. Tomb of the Triclinium.** Tarquinia, Italy. Etruscan. c. 480–470 BCE. Tufa and fresco.
- Painted walls show a banquet with music and dancing. Death is met with a celebration.

### Greek and Etruscan temples
| Greek temple | Etruscan temple |
|---|---|
| Stone | Wood, mud brick and terra cotta |
| Columns on all sides | Columns only on a deep front porch |
| Steps all around | Stairs at the front only |
| Statues in the pediment | Statues along the roof |

Roman temples later kept the Etruscan front stairs and deep porch, and added Greek columns.`,
      blocks: [
        sort('Greek or Etruscan?', ['Greek', 'Etruscan'],
          ['A marble temple with columns on every side', 0, 'You can walk around it, like the Parthenon.'],
          ['A temple with a deep porch and stairs only in front', 1, 'It is made to be approached from one side.'],
          ['Painted clay gods standing on the roof', 1, 'The Apollo from Veii is one of these.'],
          ['A husband and wife dining together on a coffin lid', 1, 'Etruscan wives joined banquets.'],
          ['A marble statue of a nude young athlete', 0, 'Male nudity was a Greek ideal. Vulca’s Apollo is clothed.']),
      ],
      precheck: ask('Why do historians rely on tombs to study the Etruscans?',
        ['Little of their own writing survives', 'Archaeology and outsiders’ accounts fill the gap.'],
        ['They lived underground', 'Their cities were above ground, but the houses have mostly disappeared.'],
        ['They made art only for the dead', 'They built temples and made objects for daily life too.'],
        ['They refused to trade', 'They traded widely, and bought many Greek vases.']),
      checkpoints: [
        ask('What does the Sarcophagus of the Spouses suggest about Etruscan women?',
          ['They could share public social life with their husbands', 'The wife reclines beside him at a banquet.'],
          ['They were kept out of sight', 'She is as visible as he is.'],
          ['They ruled as pharaohs', 'That applies to Hatshepsut in Egypt.'],
          ['They were always buried separately', 'This couple is shown together.']),
        ask('Which feature of an Etruscan temple would a Roman architect most likely keep?',
          ['Stairs and a deep porch at the front', 'Roman temples combine this with Greek columns.'],
          ['Walls made only of mud brick', 'Romans preferred stone, brick and concrete.'],
          ['Steps on all four sides', 'That is Greek.'],
          ['A stepped ziggurat underneath', 'That is Mesopotamian.']),
      ],
      revisit:
        'Etruscans: central Italy, known from tombs. Spouses dine as equals, with a borrowed Archaic smile. Temples: wood and clay, front porch and stairs, statues on the roof. Banquet frescoes for the dead.',
    },
    {
      id: '2.2b',
      ced: 'INT-1.A.1–3',
      title: 'Borrowing Across the Mediterranean',
      minutes: 5,
      summary:
        'Styles traveled by trade, war and travel. Greek sculptors learned from Egypt. Etruscans and Romans learned from Greece. Each culture changed what it took.',
      body: String.raw`### How ideas moved
Trade, war, conquest and travel carried objects and artists across the sea. The exam often asks about **continuity and change**: what a culture kept, and what it changed.

| Borrowed from | Kept | Changed |
|---|---|---|
| Egypt → Greece (kouros) | The stepping pose, arms at the sides | Nude, and free of the stone |
| Greece → Etruria (Spouses) | The Archaic smile | Clay, and a wife at the banquet |
| Greece → Rome (Augustus) | The pose of the Doryphoros | A real ruler with a message |

### Why the Romans loved Greek art
Romans collected Greek statues, ordered copies, and mixed styles freely. This mixing is called **eclecticism**. Owning Greek art showed education and taste.

A copy was not seen as cheating. Without Roman copies, we would know much less about Greek sculpture, because most Greek **bronzes were melted down**.

### Writing about influence
Don't stop at "A influenced B." Say three things:
1. **What** was borrowed, with a visual detail
2. **What** changed
3. **Why** it suited the new culture`,
      blocks: [
        sort('Kept or changed?', ['Kept from Egypt', 'Changed by the Greeks'],
          ['One foot steps forward', 0, 'Menkaura and the kouros share this pose.'],
          ['The arms hang straight at the sides', 0, 'This comes from Egyptian statues.'],
          ['The stone between the legs is cut away', 1, 'Greek figures stand free.'],
          ['The young man is nude', 1, 'The nude male body was a Greek ideal.'],
          ['The figure faces straight ahead', 0, 'Both are frontal.']),
      ],
      precheck: ask('What does eclecticism mean in Roman art?',
        ['Mixing styles from different sources', 'Romans combined Greek, Etruscan and their own ideas.'],
        ['Refusing all foreign styles', 'Romans did the opposite.'],
        ['Making only portraits', 'Portraits are one kind of Roman art.'],
        ['Building without columns', 'Romans used Greek columns often.']),
      checkpoints: [
        ask('Which sentence best explains influence?',
          ['The kouros keeps Egypt’s stepping pose but is nude and free-standing, which suits the Greek ideal of the athletic body', 'It names what was kept, what changed and why.'],
          ['The kouros was influenced by Egypt', 'It is true, but it gives no detail or reason.'],
          ['The kouros and Menkaura are both statues', 'Sharing a medium doesn’t show influence.'],
          ['The kouros is better than Menkaura', 'A judgment of quality isn’t an explanation.']),
        ask('Why are Roman marble copies important to historians of Greek art?',
          ['Many Greek bronze originals were melted down', 'The Doryphoros is known only through copies.'],
          ['The Greeks never made sculpture', 'They made a great deal of it.'],
          ['Marble copies are older than the originals', 'Copies come later.'],
          ['Roman copies never changed anything', 'Copies often add supports, such as a tree trunk.']),
      ],
      revisit:
        'Trade, war and travel spread styles. Say what was kept, what changed and why. Egypt → kouros; Greece → Etruria and Rome. Roman eclecticism. Copies preserve lost Greek bronzes.',
    },
    {
      id: '2.3a',
      ced: 'CUL-1.A.9, MPT-1.A.9, PAA-1.A.4',
      title: 'Rome: Portraits and Homes',
      minutes: 7,
      summary:
        'Roman portraits were political. In the Republic, wrinkles meant experience. Under Augustus, a young ideal face meant peace and divine favor. Rich homes were built to be seen.',
      body: String.raw`### Faces with a message
| Period | Portrait style | Message |
|---|---|---|
| **Republic** | **Verism:** every wrinkle | Experience, duty, family |
| **Early Empire** | Ideal and ageless | Peace, divine support |
| **Late Empire** | Crowded, less Classical | Force in a time of crisis |

### The works
**42. Head of a Roman patrician.** Republican Roman. c. 75–50 BCE. Marble.
- Deep lines and a bald head. **Verism** makes age look like wisdom, which was what voters and families admired.

**43. Augustus of Prima Porta.** Imperial Roman. Early first century CE. Marble.
- The first emperor raises his arm to speak to his troops. The pose comes from the **Doryphoros**.
- His breastplate shows Rome getting back its lost battle standards from the Parthians. A small **Cupid** at his leg hints that his family descends from Venus. He is barefoot, like a god or hero.
- He looks young, although he died in his seventies.

**47. Ludovisi Battle Sarcophagus.** Late Imperial Roman. c. 250 CE. Marble.
- Romans and foreign enemies fill the whole surface, with no clear ground or background. The carving is deep, so it is full of shadow.
- Compare it with the calm spaces of Classical Greek relief.

### A wealthy home
**39. House of the Vettii.** Pompeii, Italy. Imperial Roman. c. second century BCE; rebuilt c. 62–79 CE. Cut stone and fresco.
- Two brothers, probably freed slaves who had become rich, owned it. Visitors saw straight through the **atrium** to the garden with columns, the **peristyle**.
- The **frescoes** include painted buildings and scenes from Greek myths. All of it says "we have money and taste."
- The eruption of **Vesuvius** in 79 CE buried and preserved it.`,
      blocks: [
        sort('What does the portrait want you to think?', ['I have experience', 'I am favored by the gods'],
          ['Deep wrinkles and thinning hair', 0, 'Verism shows a long life of service.'],
          ['Bare feet, like a hero in a myth', 1, 'Augustus is lifted above ordinary men.'],
          ['A smooth young face on an old ruler', 1, 'An ideal face never ages.'],
          ['Sagging cheeks carved in detail', 0, 'The patrician looks like a serious elder.'],
          ['Cupid riding a dolphin beside the leg', 1, 'It points to descent from Venus.']),
      ],
      precheck: ask('What is verism?',
        ['A very realistic style that shows age and flaws', 'It was popular in the Roman Republic.'],
        ['A style that hides all signs of age', 'That is idealization.'],
        ['A wall painting on wet plaster', 'That is fresco.'],
        ['A room open to the sky', 'That describes an atrium.']),
      checkpoints: [
        ask('Why does Augustus of Prima Porta borrow the pose of the Doryphoros?',
          ['To connect him with Classical Greek ideals', 'It makes the ruler look balanced, perfect and timeless.'],
          ['Because Romans had never seen other poses', 'They knew many Greek works.'],
          ['To show that he was an athlete', 'He is dressed as a general.'],
          ['To hide his military victories', 'His breastplate advertises one.']),
        ask('What did the owners of the House of the Vettii want visitors to notice?',
          ['Their wealth and education', 'The open view and the mythological paintings put both on show.'],
          ['Their poverty', 'The house is richly decorated.'],
          ['Their hatred of Greek culture', 'The frescoes are full of Greek myths.'],
          ['Their royal birth', 'They were probably freedmen.']),
      ],
      revisit:
        'Republic: verism, wrinkles as wisdom. Empire: Augustus, ideal, Doryphoros pose, Cupid. Late Empire: crowded Ludovisi battle. House of the Vettii: atrium, peristyle and frescoes that show status.',
    },
    {
      id: '2.3b',
      ced: 'MPT-1.A.9, PAA-1.A.4',
      title: 'Rome: Concrete and Public Space',
      minutes: 7,
      summary:
        'Concrete, arches, vaults and domes let Romans cover huge spaces. Emperors used them to give the public entertainment, markets and temples, and to advertise their own power.',
      body: String.raw`### What concrete changed
Greek and Egyptian builders used **post and lintel**: upright posts with a flat beam on top. Stone beams crack if they are too long, so the inside fills with columns.

Romans developed the **arch**, stretched it into a **vault**, and turned it into a **dome**. With **concrete**, they could pour these shapes and cover wide spaces with nothing in the middle. A facing of brick or stone often hid the concrete.

### The works
**44. Colosseum (Flavian Amphitheater).** Rome, Italy. Imperial Roman. 70–80 CE. Stone and concrete.
- Vaulted passages moved about 50,000 people in and out. Columns on the outside are decoration: the arches do the work.
- The Flavian emperors built this **public** arena on land that Nero had taken for his private palace.

**45. Forum of Trajan.** Rome, Italy. Apollodorus of Damascus. Forum and markets: 106–112 CE; column completed 113 CE. Brick and concrete (architecture); marble (column).
- A great square, a law hall called the **Basilica Ulpia**, and markets, paid for by war in **Dacia** (modern Romania).
- A carved band winds up the **Column of Trajan** and tells the story of that war. Trajan appears again and again, calm and in charge.

**46. Pantheon.** Imperial Roman. 118–125 CE. Concrete with stone facing.
- From the front it looks like a Greek temple. Inside is a round room about 43 m wide and 43 m high, so a perfect sphere would fit.
- The **oculus**, a round opening at the top, is the main source of light. Square hollows called **coffers** make the dome lighter.
- The building links the emperor with the heavens and all the gods.`,
      blocks: [
        sim('span-lab'),
        sort('Post and lintel, or arch and concrete?', ['Post and lintel', 'Arch, vault or dome'],
          ['Hypostyle Hall at Karnak', 0, 'Many columns hold up flat stone.'],
          ['Pantheon’s round room', 1, 'A concrete dome covers it.'],
          ['Parthenon', 0, 'Flat beams rest on Doric columns.'],
          ['Colosseum’s passages', 1, 'Vaults carry the seats and the crowds.'],
          ['Stonehenge', 0, 'Upright stones hold flat ones.']),
      ],
      precheck: ask('What is the oculus of the Pantheon?',
        ['A round opening at the top of the dome', 'It lets in light and removes weight.'],
        ['A square hollow in the ceiling', 'That is a coffer.'],
        ['The porch at the front', 'That is the portico.'],
        ['A statue of an eye', 'The word means “eye,” but it is an opening.']),
      checkpoints: [
        ask('Why could Roman architects make wider open rooms than Greek architects?',
          ['Concrete let them build vaults and domes', 'Curved shapes carry weight outward, with no columns in the middle.'],
          ['They found longer stone beams', 'Stone beams still crack if they are too long.'],
          ['They stopped using walls', 'Vaults and domes need thick walls.'],
          ['They made all roofs from cloth', 'The Pantheon’s roof is concrete.']),
        ask('How did building the Colosseum help the Flavian emperors?',
          ['It gave the public land that Nero had used for himself', 'They looked generous beside a hated ruler.'],
          ['It hid them from the public', 'Emperors appeared before the crowd there.'],
          ['It replaced the Roman army', 'It was for entertainment.'],
          ['It copied an Egyptian tomb', 'It is a Roman amphitheater.']),
      ],
      revisit:
        'Concrete + arch = vaults and domes. Colosseum: vaulted public arena on Nero’s land. Trajan: forum, basilica, markets and a column about Dacia. Pantheon: dome, oculus, coffers, 43 m sphere.',
    },
    {
      id: '2.4',
      ced: 'THR-1.A.5–7',
      title: 'How We Know, and How to Write About It',
      minutes: 7,
      summary:
        'Our picture of the ancient world depends on what survived and who studied it. On the exam, you’ll use the same tools: identify, describe, compare, and defend an attribution.',
      body: String.raw`### Evidence
| Culture | Main evidence |
|---|---|
| **Greece and Rome** | Literary, political, legal and economic records, plus excavation from the mid-1700s on |
| **Etruscans** | Archaeology and descriptions by outsiders |

Greek works are dated mostly by **style**. Roman and Egyptian works are often dated by **ruler or dynasty**.

### Whose story?
From the 1700s, Europeans and Americans admired Greek and Roman government. So scholars gave most attention to elites and capital cities such as Athens and Rome. More recently, they have studied ordinary people and the provinces.

A theory can change. New excavations, new technology and new questions lead to new readings of the same work.

### Writing for the exam
**Attribution (Question 5)** shows you a work you've never seen. Name the culture, artist or style, and then **prove it** by matching details to a work you know.

**Comparison (Question 1)** asks for similarities and differences in two works, and a claim about what they mean.

- **Weak:** “It looks Greek.”
- **Strong:** “It is Hellenistic, because the twisted body and open mouth show the same strong emotion as the Great Altar at Pergamon.”

### Clues for attribution
- **Registers, wedge-shaped writing, big eyes:** Near East
- **Profile legs with frontal shoulders, hieroglyphs:** Egypt
- **Clay couples and banquets:** Etruscan
- **Wrinkles, arches, concrete:** Roman`,
      blocks: [
        sort('A work you’ve never seen: whose is it?', ['Near East', 'Egypt', 'Greece', 'Etruria', 'Rome'],
          ['A small alabaster figure with huge inlaid eyes and clasped hands, found in a temple', 0, 'It matches the votive figures from Eshnunna.'],
          ['A tomb painting: a man with frontal shoulders and profile legs, twice the size of his servants', 1, 'This is the Egyptian canon with hierarchical scale.'],
          ['A nude marble youth, arms at his sides, with a slight smile', 2, 'It matches the Anavysos Kouros.'],
          ['A clay coffin lid with a woman reclining at a feast', 3, 'It matches the Sarcophagus of the Spouses.'],
          ['A marble head of an old man with deep wrinkles and a stern mouth', 4, 'This is verism, like the patrician.'],
          ['A bathhouse with a concrete vault faced in brick', 4, 'Concrete vaults are Roman.']),
      ],
      precheck: ask('How are most ancient Greek works sorted into periods?',
        ['By their style', 'Archaic, Classical and Hellenistic are style names.'],
        ['By the emperor who ruled', 'That works for Rome.'],
        ['By the pharaoh’s dynasty', 'That works for Egypt.'],
        ['By the museum that owns them', 'Ownership tells you nothing about date.']),
      checkpoints: [
        ask('Which answer best justifies an attribution to the Roman Republic?',
          ['The deep wrinkles and sagging skin match the verism of the Head of a Roman patrician', 'It ties a visible detail to a known work.'],
          ['It is made of marble', 'Many cultures used marble.'],
          ['It looks old', 'Age alone doesn’t point to a culture.'],
          ['It is a portrait of a person', 'Many cultures made images of people.']),
        ask('Why did early scholars pay more attention to Rome and Athens than to the provinces?',
          ['They admired those governments and their elites', 'Their own values shaped what they chose to study.'],
          ['Nothing survived anywhere else', 'Provincial art survives and is now studied.'],
          ['Provincial people made no art', 'They made plenty.'],
          ['Travel to the provinces was illegal', 'The choice came from their interests.']),
      ],
      revisit:
        'Greece is dated by style, Rome and Egypt by rulers. Etruscans are known from archaeology. Scholars’ values shape what gets studied. Attribution = name it, then match visible details to a known work.',
    },
  ],
};

export default pack;
