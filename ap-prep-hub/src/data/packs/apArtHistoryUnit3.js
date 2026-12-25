/**
 * AP Art History Unit 3: Early Europe and Colonial Americas, 200–1750 CE — study pack.
 *
 * Written against the AP Art History CED (V.1, 2020; topics 3.1–3.5, essential
 * knowledge CUL-1.A.12–18, INT-1.A.4–8, MPT-1.A.10, PAA-1.A.5–8, THR-1.A.8–13)
 * and all 51 required works, 48–98. Titles, dates and media are the CED's. No
 * photographs are embedded (image rights), so each work is described. Topic 3.1
 * runs in date order; works that show exchange, technique or patronage best are
 * taught under 3.2, 3.3 and 3.4.
 *
 * Two Apex simulations: perspective-lab (one-point and atmospheric perspective)
 * and cathedral-lab (pointed arches and flying buttresses). The textbook map
 * lists no intelligent textbook.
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
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, when })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-art-history/unit-3',
  subject: 'AP Art History',
  unit: 'Unit 3: Early Europe and Colonial Americas, 200–1750 CE',
  examWeight: 'about 21% of the multiple-choice section',
  intro:
    'This is one of the two largest units on the exam: 51 required works, from Roman catacombs to paintings made in colonial Mexico. Learn them in small groups. ' +
    'Keep the official image set open beside this pack, because it describes the works and doesn’t show them.',
  sections: [
    {
      id: '3.1a',
      ced: 'CUL-1.A.12–14, INT-1.A.4',
      title: 'Late Antique: Christians Borrow from Rome',
      minutes: 7,
      summary:
        'The first Christian artists were Romans, so they used Roman forms: painted tombs, the basilica and lifelike figures. They gave those forms new meanings.',
      body: String.raw`### Medieval styles
**Medieval** art runs from about 300 to 1400 in Christian Europe, and to about 1600 in the Islamic world. Its styles include late antique, Byzantine, Islamic, migratory, Romanesque and Gothic.

Most of it was made for **worship**, for **courts** or for **learning**. It often avoids lifelike figures and often includes text.

### The works
**48. Catacomb of Priscilla.** Rome, Italy. Late Antique Europe. c. 200–400 CE. Excavated tufa and fresco.
- Catacombs are underground cemeteries. The paintings promise safety after death.
- An **orant** is a figure praying with raised arms. The **Good Shepherd**, a young man carrying a sheep, came from older Roman art. Here he stands for Christ, who saves his followers.

**49. Santa Sabina.** Rome, Italy. Late Antique Europe. c. 422–432 CE. Brick and stone, wooden roof.
- After Christianity became legal, churches had to hold crowds. A pagan temple was a house for a god, so Christians copied the **basilica**, a Roman hall for law and business.
- A long **nave** leads to a curved **apse** and the altar. The outside is plain and the inside is bright.
- Its columns are **spolia**, pieces reused from an older Roman building.

**50. Rebecca and Eliezer at the Well and Jacob Wrestling the Angel, from the Vienna Genesis.** Early Byzantine Europe. Early sixth century CE. Illuminated manuscript (tempera, gold, and silver on purple vellum).
- Purple was the color of emperors, so this was a book for someone of very high rank.
- It uses **continuous narrative**: Rebecca appears twice in one scene. A half-nude figure beside the water stands for the spring, an idea from Greek and Roman art.`,
      blocks: [
        sort('Where did it come from?', ['Borrowed from Rome', 'New for Christians'],
          ['A long hall with aisles and an apse', 'Borrowed from Rome', 'It is the basilica plan.'],
          ['An altar in the apse, where a judge once sat', 'New for Christians', 'The space got a new use.'],
          ['A half-nude figure who stands for a spring', 'Borrowed from Rome', 'It is a classical personification.'],
          ['A shepherd who stands for Christ', 'New for Christians', 'The figure was old, but this meaning was new.'],
          ['Columns taken from an older building', 'Borrowed from Rome', 'They are spolia.']),
      ],
      precheck: ask('Why did early Christians choose the basilica instead of the temple as a model for churches?',
        ['It could hold a large group of people indoors', 'Christians worshiped together inside.'],
        ['Temples were always round', 'Most temples were rectangular.'],
        ['Basilicas were already churches', 'They were halls for law and business.'],
        ['Basilicas were underground', 'Catacombs were underground.']),
      checkpoints: [
        ask('What is spolia?',
          ['Material reused from an older building', 'Santa Sabina’s columns are an example.'],
          ['A figure praying with raised arms', 'That is an orant.'],
          ['A book page with painted pictures', 'That is an illuminated manuscript.'],
          ['The curved end of a church', 'That is the apse.']),
        ask('Which feature of the Vienna Genesis points to a very wealthy owner?',
          ['Silver writing on purple pages', 'Purple was linked with emperors, and silver was costly.'],
          ['Stories from the Bible', 'Bibles were made for many kinds of readers.'],
          ['Rebecca shown twice', 'That is a way of telling a story.'],
          ['Figures in motion', 'Movement tells you about style, not wealth.']),
      ],
      revisit:
        'Catacomb: orant, Good Shepherd, hope for salvation. Santa Sabina: basilica plan, spolia, plain outside. Vienna Genesis: purple pages, continuous narrative, classical figures.',
    },
    {
      id: '3.1b',
      ced: 'CUL-1.A.12–14, PAA-1.A.6–7',
      title: 'Byzantium: Gold, Domes and Icons',
      minutes: 8,
      summary:
        'The eastern Roman Empire made art that looks past this world. Gold backgrounds, floating figures and glowing domes bring heaven close, and they also support the emperor.',
      body: String.raw`### A new look
**Byzantine** art comes from the eastern Roman Empire, ruled from Constantinople (today Istanbul). Its figures are flat, front-facing and still, often on **gold**. The goal is a holy presence, not a lifelike one.

### The works
**51. San Vitale.** Ravenna, Italy. Early Byzantine Europe. c. 526–547 CE. Brick, marble, and stone veneer; mosaic.
- It is a **centrally planned** church: eight-sided, built around a middle point under a dome.
- In the mosaics, Emperor **Justinian** carries the bread for Mass and Empress **Theodora** carries the wine. They never visited Ravenna. The pictures made them present.
- Justinian stands between churchmen and soldiers, so he leads both.

**52. Hagia Sophia.** Constantinople (Istanbul). Anthemius of Tralles and Isidorus of Miletus. 532–537 CE. Brick and ceramic elements with stone and mosaic veneer.
- A round dome sits on a square base by means of **pendentives**, curved triangles that fill the corners.
- Forty windows ring the bottom of the dome, so it seems to float on light.
- It became a **mosque** after the Ottomans took the city in 1453, and four minarets were added.

**54. Virgin (Theotokos) and Child between Saints Theodore and George.** Early Byzantine Europe. Sixth or early seventh century CE. Encaustic on wood.
- This is an **icon**, a holy image used in prayer. **Theotokos** means "bearer of God." **Encaustic** is paint made with hot wax.
- The saints stare straight out. Mary looks to the side. The angels look up toward the hand of God. The gaze leads you to heaven step by step.

### When images are refused
Judaism, Christianity and Islam have all had times when some believers rejected pictures of people in worship. In Byzantium this was **iconoclasm**, the breaking of images, in the 700s and 800s. This icon survived in a remote monastery at Mount Sinai.`,
      blocks: [],
      precheck: ask('What does a pendentive do?',
        ['It lets a round dome sit on a square base', 'Curved triangles fill the corners.'],
        ['It holds a stained glass window', 'Windows are held by stone or lead.'],
        ['It covers a tomb', 'It is part of a building’s structure.'],
        ['It carries an arch’s push down to the ground outside', 'That is a flying buttress.']),
      checkpoints: [
        ask('Why were Justinian and Theodora shown at San Vitale?',
          ['To make their religious and political power felt in a city they never visited', 'They carry gifts for Mass, surrounded by officials.'],
          ['To record a visit they made for its opening', 'They never went to Ravenna.'],
          ['To mark their tombs', 'They were buried in Constantinople.'],
          ['To honor them as the building’s architects', 'They were rulers.']),
        ask('How does the design of Hagia Sophia make the dome seem to float?',
          ['A ring of windows at its base fills it with light', 'The support seems to vanish.'],
          ['It hangs from iron chains', 'It rests on pendentives and piers.'],
          ['It is painted to look like the sky', 'Light, not a painted sky, creates the effect.'],
          ['It has an open hole at the top', 'That is the Pantheon’s oculus.']),
      ],
      revisit:
        'San Vitale: central plan, Justinian and Theodora in mosaic. Hagia Sophia: pendentives, 40 windows, later a mosque. Theotokos icon: encaustic, gazes that lead upward, survived iconoclasm.',
    },
    {
      id: '3.1c',
      ced: 'INT-1.A.4–5, CUL-1.A.14',
      title: 'Early Medieval: Animals and Knots',
      minutes: 5,
      summary:
        'Peoples who moved across Europe wore their wealth as small, bright metalwork. Monks later wove the same knots and animals into books of the Gospels.',
      body: String.raw`### Art you can carry
After Rome lost control in the west, many groups moved and settled across Europe. Their art was **portable**: jewelry, weapons and belt fittings. It is packed with geometry and twisting animals.

### The works
**53. Merovingian looped fibulae.** Early medieval Europe. Mid-sixth century CE. Silver gilt worked in filigree, with inlays of garnets and other stones.
- A **fibula** is a pin that fastens a cloak. These were buried with their owner and showed her **high rank**.
- Look for eagle heads and small fish. **Filigree** is fine twisted wire.

**55. Lindisfarne Gospels: St. Matthew, cross-carpet page; St. Luke portrait page; St. Luke incipit page.** Early medieval (Hiberno Saxon) Europe. c. 700 CE. Illuminated manuscript (ink, pigments, and gold on vellum).
- **Vellum** is prepared animal skin. The book was made in a monastery on an island off northern England.
- The **carpet page** hides a cross in dense knots of birds and beasts, like the metalwork above.
- The **portrait page** copies Mediterranean books. St. Luke sits and writes, with his symbol, a winged calf.
- An **incipit** page shows the opening words of a Gospel. The letters are so decorated that the words become an image.

### A mix of three worlds
| Source | What it gave |
|---|---|
| **Migratory metalwork** | Knots and animals |
| **Mediterranean books** | The author portrait |
| **Christianity** | The cross and the text |`,
      blocks: [],
      precheck: ask('What was a fibula for?',
        ['Fastening a cloak', 'It is a decorated pin.'],
        ['Holding a holy relic', 'That is a reliquary.'],
        ['Writing on vellum', 'Scribes used pens.'],
        ['Covering a book', 'It was worn on clothing.']),
      checkpoints: [
        ask('How do the Lindisfarne Gospels show the influence of migratory art?',
          ['Pages are filled with knots and twisting animals', 'The same patterns appear on metal jewelry.'],
          ['The saints are shown as nude athletes', 'That would be classical influence.'],
          ['The book is written in Arabic', 'The text is in Latin.'],
          ['The pages use one-point perspective', 'The pages are flat. That method came 700 years later.']),
        ask('Why is so much migratory art small and made of metal?',
          ['People on the move needed wealth they could carry and wear', 'It showed rank and was easy to transport.'],
          ['They had no skill in decoration', 'Filigree and inlay take great skill.'],
          ['Large art was banned by Rome', 'There was no such ban.'],
          ['Metal was cheaper than wood', 'Silver, gold and garnets were costly.']),
      ],
      revisit:
        'Fibulae: portable status, eagle heads, garnets, grave goods. Lindisfarne: carpet page, author portrait, incipit; it mixes metalwork patterns, Mediterranean portraits and Christian text.',
    },
    {
      id: '3.1d',
      ced: 'CUL-1.A.13–14, PAA-1.A.5–7',
      title: 'Romanesque: Pilgrims and Conquest',
      minutes: 6,
      summary:
        'Around 1000 to 1150, builders returned to Roman round arches and thick stone walls. Churches grew to hold pilgrims who came to be near the remains of saints.',
      body: String.raw`### What makes it Romanesque
The name means "in the Roman way." Look for **round arches**, **barrel vaults**, thick walls and small windows.

### Pilgrimage
A **relic** is part of a saint's body or something the saint touched. People traveled for weeks to pray beside one, and their gifts made churches rich. A **reliquary** is the container.

Pilgrimage churches were planned for crowds. An **ambulatory** is a walkway behind the altar, so visitors could reach the small chapels without disturbing Mass.

### The works
**58. Church of Sainte-Foy.** Conques, France. Romanesque Europe. Church: c. 1050–1130 CE; Reliquary of Saint Foy: ninth century CE, with later additions. Stone (architecture); stone and paint (tympanum); gold, silver, gemstones, and enamel over wood (reliquary).
- It stood on the road to **Santiago de Compostela** in Spain.
- The **tympanum**, the half circle over the door, shows the **Last Judgment**. Calm order is on Christ's right, and chaos and torture are on his left. It taught people who couldn't read.
- The golden reliquary holds part of the skull of Saint Foy, a girl killed for her faith. Pilgrims kept adding jewels.

**59. Bayeux Tapestry.** Romanesque Europe (English or Norman). c. 1066–1080 CE. Embroidery on linen.
- In spite of the name it isn't a woven tapestry. It is **embroidery**, wool stitched on cloth.
- It runs about 70 meters and tells how **William of Normandy** defeated Harold of England in **1066**. It takes the Norman side.
- Like the Column of Trajan, it is one long continuous story of war, full of details about ships, armor and meals.`,
      blocks: [],
      precheck: ask('What is a reliquary?',
        ['A container for the remains of a saint', 'Saint Foy’s is covered in gold and gems.'],
        ['A half circle of carving over a church door', 'That is a tympanum.'],
        ['A walkway behind the altar', 'That is an ambulatory.'],
        ['A long embroidered cloth', 'That describes the Bayeux Tapestry.']),
      checkpoints: [
        ask('Why is the Last Judgment carved over the main door of Sainte-Foy?',
          ['Everyone who entered would see what waited for the good and the bad', 'It taught and warned visitors.'],
          ['It hid the damage from a fire', 'It was planned as part of the entrance.'],
          ['Only priests were allowed to use that door', 'Pilgrims entered there.'],
          ['It showed the way to the next town', 'Its message is religious.']),
        ask('Which older work is the best comparison for the way the Bayeux Tapestry tells its story?',
          ['The Column of Trajan', 'Both show one war as a long continuous band of scenes.'],
          ['The Great Pyramids', 'They tell no story in pictures.'],
          ['The Doryphoros', 'It is a single standing figure.'],
          ['The White Temple', 'It is a temple on a platform.']),
      ],
      revisit:
        'Romanesque: round arches, thick walls, small windows. Sainte-Foy: pilgrimage road, ambulatory, Last Judgment tympanum, golden reliquary. Bayeux: embroidery of 1066 from the Norman side.',
    },
    {
      id: '3.1e',
      ced: 'CUL-1.A.13, PAA-1.A.5–6',
      title: 'Gothic: Height, Light and Feeling',
      minutes: 9,
      summary:
        'Pointed arches, rib vaults and flying buttresses let Gothic builders replace thick walls with colored glass. Late medieval artists also began to ask viewers to feel the pain in a story.',
      body: String.raw`### Three parts that work together
- **Pointed arches** push outward less than round ones.
- **Rib vaults** send the weight of the ceiling to a few points.
- **Flying buttresses** hold those points from outside.

With the push carried away, the wall could become **stained glass**. For people at the time, colored light was a sign of God.

### The works
**60. Chartres Cathedral.** Chartres, France. Gothic Europe. Original construction c. 1145–1155 CE; reconstructed c. 1194–1220 CE. Limestone, stained glass.
- It held a famous relic, a tunic said to be Mary's. After a fire in 1194, the town rebuilt quickly.
- The carved kings and queens beside the west doors are long and narrow, like the columns behind them.
- The window *Notre Dame de la Belle Verrière* shows Mary as the throne of the Christ child.

**61. Dedication Page with Blanche of Castile and King Louis IX of France, Scenes from the Apocalypse from Bibles moralisées.** Gothic Europe. c. 1225–1245 CE. Illuminated manuscript (ink, tempera, and gold leaf on vellum).
- A **moralized Bible** pairs each Bible scene with a picture that explains its lesson.
- Blanche ruled for her young son. The page shows her as his guide and as the patron. Below, a churchman directs an artist.
- The round scenes on gold look like stained glass.

**62. Röttgen Pietà.** Late medieval Europe. c. 1300–1325 CE. Painted wood.
- A **pietà** shows Mary holding the dead Christ. His body is stiff and starved, and the wounds are huge. Mary looks shocked and angry.
- It was made for private prayer. The viewer was meant to **share the suffering**.

### Try it
Start with the round arch. Raise it, and watch the push shrink. Then add the buttresses and see where the glass can go.`,
      blocks: [
        sim('cathedral-lab'),
        sort('Romanesque or Gothic?', ['Romanesque', 'Gothic'],
          ['Round arches and a barrel vault', 'Romanesque', 'Sainte-Foy has both.'],
          ['Flying buttresses outside', 'Gothic', 'They hold the vaults of Chartres.'],
          ['Thick walls with small windows', 'Romanesque', 'The wall itself carries the push.'],
          ['Tall walls of stained glass', 'Gothic', 'The skeleton of stone frees the wall.'],
          ['Pointed arches and ribs', 'Gothic', 'They push outward less.']),
      ],
      precheck: ask('What does a flying buttress do?',
        ['It carries the push of the vault to the ground outside the wall', 'This lets the wall be thin.'],
        ['It holds the bells', 'Bells hang in towers.'],
        ['It decorates the roof with birds', 'It is a support.'],
        ['It keeps rain off visitors', 'It is a structural arch.']),
      checkpoints: [
        ask('Why could Chartres have much larger windows than Sainte-Foy?',
          ['Its walls no longer had to hold the vault’s push alone', 'Pointed arches, ribs and buttresses carry the load.'],
          ['Glass had just been invented', 'The Romans already had glass.'],
          ['It was built without a stone roof', 'Chartres has stone vaults.'],
          ['It was a smaller church', 'Chartres is far larger.']),
        ask('What response was the Röttgen Pietà meant to cause?',
          ['Pity and shared grief', 'The exaggerated wounds pull the viewer into the suffering.'],
          ['Admiration for an ideal body', 'The body is starved and stiff.'],
          ['Pride in a military victory', 'It is a scene of mourning.'],
          ['Interest in the study of nature', 'Its forms are exaggerated, not observed.']),
      ],
      revisit:
        'Pointed arch, rib vault, flying buttress: glass replaces wall. Chartres: Mary’s tunic, column-like figures. Moralized Bible: Blanche guides Louis, scenes like glass. Röttgen Pietà: shared suffering.',
    },
    {
      id: '3.1f',
      ced: 'CUL-1.A.15–16, INT-1.A.5',
      title: 'Giotto and Renaissance Florence',
      minutes: 9,
      summary:
        'Giotto gave painted people weight and emotion. A century later, artists and bankers in Florence studied ancient Rome, and buildings and bodies became balanced, measured and lifelike.',
      body: String.raw`### What changed
The **Renaissance** ("rebirth") of the 1400s mixed four interests: **classical** models, **naturalism**, **Christianity** and more formal training for artists. Rich families paid for much of it, above all the **Medici** bankers.

### The works
**63. Arena (Scrovegni) Chapel, including Lamentation.** Padua, Italy. Unknown architect; Giotto di Bondone (artist). Chapel: c. 1303 CE; Fresco: c. 1305 CE. Brick (architecture) and fresco.
- **Fresco** is paint on wet plaster. Giotto's figures are solid, cast in light and shadow, and seen even from behind.
- In the *Lamentation*, angels twist with grief and a slope of rock leads your eye down to Mary and Christ.
- Enrico Scrovegni's family lent money for interest, which the Church called a sin. The chapel may have been a way to make up for it.

**67. Pazzi Chapel.** Basilica di Santa Croce. Florence, Italy. Filippo Brunelleschi (architect). c. 1429–1461 CE. Masonry.
- Circles and squares, with gray stone lines on white walls. The mood is calm and exact, like a drawing of an idea.

**69. David.** Donatello. c. 1440–1460 CE. Bronze.
- The first free-standing bronze nude in about a thousand years. He stands in **contrapposto** on Goliath's head.
- It stood at the Medici palace. Florence saw itself in David, a small hero who beats a giant.

**70. Palazzo Rucellai.** Florence, Italy. Leon Battista Alberti (architect). c. 1450 CE. Stone, masonry.
- A merchant's house. Flat columns (**pilasters**) in three orders, one per floor, copy the Colosseum.

**71. Madonna and Child with Two Angels.** Fra Filippo Lippi. c. 1465 CE. Tempera on wood.
- Mary looks like a young woman of Florence. One angel grins at us, and a landscape opens behind her.

**72. Birth of Venus.** Sandro Botticelli. c. 1484–1486 CE. Tempera on canvas.
- A life-size nude goddess blown to shore. The Medici circle read ancient myths as images of divine love (**Neoplatonism**).
- Line matters more than depth here. She seems to float.`,
      blocks: [
        sort('Which Roman idea came back?', ['Contrapposto nude', 'Classical orders', 'Pagan myth'],
          ['Donatello’s David', 'Contrapposto nude', 'He puts his weight on one leg, like the Doryphoros.'],
          ['Palazzo Rucellai', 'Classical orders', 'It has three levels of pilasters, like the Colosseum.'],
          ['Birth of Venus', 'Pagan myth', 'Its subject is a Roman goddess.'],
          ['Pazzi Chapel', 'Classical orders', 'It uses pilasters, round arches and exact geometry.']),
      ],
      precheck: ask('What was new about Giotto’s figures?',
        ['They look solid and show strong emotion', 'Light, shadow and body language make them human.'],
        ['They are made of gold tiles', 'That is Byzantine mosaic.'],
        ['They are all the same size as real people', 'Scale was not the change.'],
        ['They are drawn from pagan myths', 'They tell the lives of Mary and Christ.']),
      checkpoints: [
        ask('Why was David a good symbol for Florence?',
          ['He was a small hero who beat a much stronger enemy', 'Florence faced larger rivals.'],
          ['He was a Roman emperor', 'David is from the Hebrew Bible.'],
          ['He was born in Florence', 'He was a king of ancient Israel.'],
          ['He was the head of the Medici bank', 'He is a biblical figure.']),
        ask('What did a merchant gain from a facade like that of Palazzo Rucellai?',
          ['It linked his family with the order and authority of ancient Rome', 'The three orders recall the Colosseum.'],
          ['It made the house easy to move', 'It is built of stone.'],
          ['It showed that he had rejected the past', 'It quotes the past.'],
          ['It let more pilgrims reach the altar', 'It is a private house.']),
      ],
      revisit:
        'Giotto: weight and grief. Pazzi: geometry. David: first bronze nude since antiquity, civic hero. Rucellai: Colosseum orders. Lippi: a human Mary. Venus: myth, Neoplatonism, line.',
    },
    {
      id: '3.1g',
      ced: 'CUL-1.A.17',
      title: 'Reformation and Counter-Reformation',
      minutes: 7,
      summary:
        'In the 1500s, western Christianity split. The Protestant north made fewer religious images and more prints and scenes of daily life. The Catholic south answered with art that overwhelms.',
      body: String.raw`### The split
In 1517 **Martin Luther** challenged the Catholic Church, and the **Protestant Reformation** began. The Catholic reply is the **Counter-Reformation**.

| North (mostly Protestant) | South (Catholic) |
|---|---|
| Religious images declined | Religious images increased |
| Landscape, still life, portraits, **genre** (daily life) | Drama, bold color, illusion |
| Buyers at home, and cheap prints | Churches, popes and kings |

### The works
**79. Allegory of Law and Grace.** Lucas Cranach the Elder. c. 1530 CE. Woodcut and letterpress.
- A tree divides the page. On the left, a man who relies on the **law** is chased into hell. On the right, **grace** pours onto him from Christ.
- It explains Luther's main idea: people are saved by faith, not by good works.
- A **woodcut** could be printed many times and sold cheaply. The text is in German so that ordinary people could read it.

**82. Il Gesù, including Triumph of the Name of Jesus ceiling fresco.** Rome, Italy. Giacomo da Vignola, plan (architect); Giacomo della Porta, facade (architect); Giovanni Battista Gaulli, ceiling fresco (artist). Church: 16th century CE; facade: 1568–1584 CE; fresco and stucco figures: 1676–1679 CE. Brick, marble, fresco, and stucco.
- This is the main church of the **Jesuits**, an order founded to defend and spread Catholicism.
- One wide nave with no side aisles keeps every eye on the altar.
- On the ceiling, painted and stucco figures spill **out of the frame**. The saved rise into the light, and the damned fall toward you.

**83. Hunters in the Snow.** Pieter Bruegel the Elder. 1565 CE. Oil on wood.
- One of a series on the times of the year, made for a wealthy merchant's home.
- The subject is ordinary life: tired hunters, a cold valley and skaters far below. Nature is as important as the people.`,
      blocks: [
        sort('Protestant north or Catholic south?', ['North', 'South'],
          ['A cheap print with text in German', 'North', 'Luther’s followers used prints to teach.'],
          ['A ceiling where heaven seems to open', 'South', 'Il Gesù makes believers feel the power of the Church.'],
          ['A landscape of the seasons for a merchant’s house', 'North', 'Home buyers wanted nonreligious subjects.'],
          ['A new church built for the Jesuits', 'South', 'The Jesuits led the Catholic reply.'],
          ['A painting of fruit and flowers', 'North', 'Still life grew as church orders fell.']),
      ],
      precheck: ask('Why were prints so useful to the Protestant Reformation?',
        ['They were cheap and could be copied many times', 'Ideas reached many people quickly.'],
        ['They lasted longer than stone', 'Paper is fragile.'],
        ['The pope paid for them', 'They were made against the pope’s teaching.'],
        ['They could only be read by priests', 'Many used German, which ordinary people spoke.']),
      checkpoints: [
        ask('How does the ceiling of Il Gesù serve the Counter-Reformation?',
          ['It makes viewers feel that heaven is breaking into the church', 'Illusion and emotion support Catholic faith.'],
          ['It explains Luther’s teaching on grace', 'That is Cranach’s print.'],
          ['It has no images, so no one is distracted', 'It is crowded with figures.'],
          ['It shows Roman gods at a feast', 'It shows the holy name of Jesus.']),
        ask('Which pair of works best shows how the north and south grew apart?',
          ['Hunters in the Snow and Triumph of the Name of Jesus', 'One is daily life for a home, and the other is holy drama for a church.'],
          ['Pazzi Chapel and Palazzo Rucellai', 'Both are from Florence before the split.'],
          ['Santa Sabina and San Vitale', 'Both are about 1,000 years earlier.'],
          ['The Merovingian fibulae and the Lindisfarne Gospels', 'Both are early medieval.']),
      ],
      revisit:
        '1517 split. North: prints, genre, landscape, still life. South: drama and illusion. Cranach: law or grace. Il Gesù: Jesuits, one nave, figures burst from the frame. Bruegel: seasons and daily life.',
    },
    {
      id: '3.1h',
      ced: 'CUL-1.A.18',
      title: 'The Baroque in Rome',
      minutes: 6,
      summary:
        'Baroque art of the 1600s keeps classical parts but sets them in motion. It picks the most dramatic second of a story and uses light to make you feel part of it.',
      body: String.raw`### How to spot it
- **Movement:** diagonals, curves and twisting bodies
- **Theater:** strong light, and a scene staged for an audience
- **One moment:** the turning point of the story
- **Feeling:** surprise, pain or joy

Compare two statues of David. Donatello's has already won and stands still. Bernini's, from the 1620s, is about to throw the stone.

### The works
**85. Calling of Saint Matthew.** Caravaggio. c. 1597–1601 CE. Oil on canvas.
- Christ enters a dark room and points at Matthew, a tax collector counting coins. Matthew seems to ask, "Me?"
- **Tenebrism** is a sharp contrast of deep dark and bright light. Here the beam of light is God's call.
- The men wear clothes of Caravaggio's own day, so it could be happening now. Christ's hand echoes Adam's on the Sistine ceiling.

**88. San Carlo alle Quattro Fontane.** Rome, Italy. Francesco Borromini (architect). 1638–1646 CE. Stone and stucco.
- A tiny church on a street corner. The front **curves in and out** like a wave.
- Inside is an oval dome. Its coffers shrink toward the top, so it looks taller than it is.

**89. Ecstasy of Saint Teresa.** Cornaro Chapel, Church of Santa Maria della Vittoria. Rome, Italy. Gian Lorenzo Bernini. c. 1647–1652 CE. Marble (sculpture); stucco and gilt bronze (chapel).
- Teresa wrote that an angel pierced her heart with an arrow of God's love. Bernini shows that second.
- Marble looks like cloth, cloud and skin. A **hidden window** lights the golden rays.
- The Cornaro family is carved in side boxes, watching like people at a theater. It joins architecture, sculpture and light.`,
      blocks: [
        sort('Renaissance or Baroque?', ['Renaissance', 'Baroque'],
          ['Calm balance and clear geometry', 'Renaissance', 'The Pazzi Chapel is a good example.'],
          ['A facade that curves in and out', 'Baroque', 'San Carlo turns stone into a wave.'],
          ['A hidden window that lights a vision', 'Baroque', 'Bernini stages the scene like theater.'],
          ['A hero standing still after the fight', 'Renaissance', 'Donatello’s David has already won.'],
          ['A beam of light that cuts through a dark room', 'Baroque', 'This is Caravaggio’s tenebrism.']),
      ],
      precheck: ask('What is tenebrism?',
        ['A sharp contrast of deep darkness and bright light', 'Caravaggio is known for it.'],
        ['Paint made with hot wax', 'That is encaustic.'],
        ['A curved triangle under a dome', 'That is a pendentive.'],
        ['Pale blue hills in the distance', 'That is atmospheric perspective.']),
      checkpoints: [
        ask('What does the light do in the Calling of Saint Matthew?',
          ['It stands for God’s call reaching Matthew', 'It follows Christ’s gesture across the room.'],
          ['It shows that the scene is at noon outdoors', 'The scene is in a dark room.'],
          ['It hides Matthew from view', 'It falls on his face.'],
          ['It lights a landscape behind the figures', 'There is no landscape.']),
        ask('Why did Bernini carve members of the Cornaro family in the side walls?',
          ['They watch the vision like an audience, and they paid for the chapel', 'They make the scene feel like live theater.'],
          ['They are the saints who healed Teresa', 'They are the patrons.'],
          ['They block the light from the window', 'The window is hidden above the figures.'],
          ['They were added by a later owner', 'They are part of the design.']),
      ],
      revisit:
        'Baroque: motion, theater, the key second, feeling. Caravaggio: tenebrism and God’s call. Borromini: waves and an oval dome. Bernini: hidden window, family as audience, three arts in one.',
    },
    {
      id: '3.2a',
      ced: 'INT-1.A.4–5, PAA-1.A.6–7',
      title: 'Islamic Art and Its Neighbors',
      minutes: 9,
      summary:
        'Muslim rulers in Spain and Turkey built with Roman and Byzantine ideas and made them their own. In Spain, Muslim, Jewish and Christian artists worked side by side.',
      body: String.raw`### Common features
- Mosques avoid pictures of people and animals. They use **calligraphy**, geometry and plant forms.
- A **mihrab** is a niche in the wall that faces Mecca. A **minaret** is a tower for the call to prayer.
- Homes and palaces had different rules, so people and animals can appear there.

### The works
**56. Great Mosque.** Córdoba, Spain. Umayyad. c. 785–786 CE. Stone masonry.
- A **hypostyle** hall: rows of columns that seem to go on forever. Many are Roman spolia.
- Because the columns were short, builders stacked **two levels of arches** in red and white. The horseshoe shape was already known in Spain.
- Christians later built a cathedral in the middle of it.

**57. Pyxis of al-Mughira.** Umayyad. c. 968 CE. Ivory.
- A **pyxis** is a small round box. This one was a gift to a caliph's son. It has hunters, lions and musicians because it was for the court, not for worship.

**64. Golden Haggadah (The Plagues of Egypt, Scenes of Liberation, and Preparation for Passover).** Late medieval Spain. c. 1320 CE. Illuminated manuscript (pigments and gold leaf on vellum).
- A **Haggadah** is the book a Jewish family reads at the Passover meal. It tells of the escape from Egypt.
- A book for the home could have figures. The style is **French Gothic**, like Christian books of the time, but the patron was Jewish.

**65. Alhambra.** Granada, Spain. Nasrid Dynasty. 1354–1391 CE. Whitewashed adobe stucco, wood, tile, paint, and gilding.
- A palace city of the last Muslim rulers in Spain. Rooms open onto courts with water, like the **Court of the Lions**.
- **Muqarnas** are small hanging niches, like honeycomb. In the Hall of the Sisters they dissolve the ceiling into light.

**84. Mosque of Selim II.** Edirne, Turkey. Sinan (architect). 1568–1575 CE. Brick and stone.
- Sinan, the great Ottoman architect, set out to outdo **Hagia Sophia**. Eight piers hold one vast dome over one open, unified space.
- Four slender minarets mark the corners.`,
      blocks: [
        sort('Who influenced whom?', ['Roman', 'Byzantine', 'French Gothic'],
          ['Reused columns in the Great Mosque at Córdoba', 'Roman', 'They came from older Roman buildings.'],
          ['The large central dome of the Mosque of Selim II', 'Byzantine', 'Sinan was answering Hagia Sophia.'],
          ['The style of the figures in the Golden Haggadah', 'French Gothic', 'They look like figures in Paris manuscripts.'],
          ['Gold mosaics around the mihrab at Córdoba', 'Byzantine', 'Mosaic workers and materials came from Byzantium.']),
      ],
      precheck: ask('What does a mihrab show?',
        ['The direction of Mecca', 'It is a niche in the wall that worshipers face.'],
        ['The place where a ruler is buried', 'It is for prayer.'],
        ['The time of day', 'The call to prayer comes from a minaret.'],
        ['The name of the architect', 'It marks direction.']),
      checkpoints: [
        ask('Why can the Pyxis of al-Mughira show people and animals?',
          ['It was a personal court object, not part of a mosque', 'The limits applied mainly to places of worship.'],
          ['It was made by Christians for a church', 'It was made for a caliph’s son.'],
          ['It was made before Islam began', 'It dates from about 968.'],
          ['The figures were added by a later owner', 'They are carved into the original ivory.']),
        ask('A question asks for continuity between Hagia Sophia and the Mosque of Selim II. Which answer fits?',
          ['Both cover a huge open space with a central dome ringed by windows', 'Sinan kept and developed that idea.'],
          ['Both are hypostyle halls', 'That describes Córdoba.'],
          ['Both avoid domes', 'The dome is the main feature of each.'],
          ['Both have stained glass scenes of saints', 'Mosques don’t show saints.']),
      ],
      revisit:
        'Córdoba: hypostyle, double arches, spolia. Pyxis: court gift with figures. Golden Haggadah: Jewish home book in Gothic style. Alhambra: courts, water, muqarnas. Selim II: Sinan answers Hagia Sophia.',
    },
    {
      id: '3.2b',
      ced: 'INT-1.A.6–8, CUL-1.A.15',
      title: 'The Spanish Americas: Hybrid Art',
      minutes: 8,
      summary:
        'After the Spanish conquest, artists in the Americas mixed European, Indigenous, African and Asian ideas. Much of this art is Catholic, but it also covers history, portraits and social rank.',
      body: String.raw`### Setting
From the late 1400s, ocean trade and colonization joined four continents. Spain ruled through **viceroyalties**, regions governed for the king by a viceroy.

**Hybridization** means mixing forms from different cultures into something new. Colonial art often follows southern Europe, because both were Catholic.

### The works
**81. Frontispiece of the Codex Mendoza.** Viceroyalty of New Spain. c. 1541–1542 CE. Ink and color on paper.
- An Indigenous artist made it about 20 years after the conquest, probably for the viceroy to send to the Spanish king.
- It shows the founding of **Tenochtitlan**: an eagle on a cactus, with canals dividing the city into four. Spanish notes explain the pictures.

**90. Angel with Arquebus, Asiel Timor Dei.** Master of Calamarca (La Paz School). c. 17th century CE. Oil on canvas.
- An angel in the lace and rich coat of a nobleman loads an **arquebus**, an early gun.
- The gun is European. The feathers and the winged warrior also matched **Andean** beliefs.

**94. Screen with the Siege of Belgrade and hunting scene.** Circle of the González Family. c. 1697–1701 CE. Tempera and resin on wood, shell inlay.
- A folding screen, or *biombo*, is a **Japanese** form. The battle is copied from a **European** print. The glowing shell inlay, *enconchado*, was made in **Mexico**.
- The war side faced official visitors to the viceroy. The hunting side faced a more private room.

**95. The Virgin of Guadalupe (Virgen de Guadalupe).** Miguel González. c. 1698 CE. Based on original Virgin of Guadalupe. Basilica of Guadalupe, Mexico City. 16th century CE. Oil on canvas on wood, inlaid with mother-of-pearl.
- It copies a famous image. In the story, Mary appeared in 1531 to **Juan Diego**, an Indigenous man. The corner scenes tell it.
- An eagle on a cactus appears below her, so she belongs to Mexico.

**97. Spaniard and Indian Produce a Mestizo.** Attributed to Juan Rodríguez Juárez. c. 1715 CE. Oil on canvas.
- This is a **casta painting**, from a series that ranked families by ancestry. The child is a *mestizo*.
- The calm family looks natural, but the series supports a social order with Spaniards at the top.`,
      blocks: [
        sort('Where does each part come from?', ['Europe', 'Asia', 'The Americas'],
          ['The folding screen form of the Siege of Belgrade', 'Asia', 'It comes from Japanese screens.'],
          ['The printed battle scene that the screen copies', 'Europe', 'Prints carried images across the ocean.'],
          ['The eagle on a cactus', 'The Americas', 'It is the sign of Tenochtitlan’s founding.'],
          ['The gun held by the angel Asiel', 'Europe', 'Spaniards brought firearms.'],
          ['The canals of Tenochtitlan', 'The Americas', 'They divide the city in the Codex Mendoza.']),
      ],
      precheck: ask('What does hybridization mean in colonial art?',
        ['Mixing forms and ideas from different cultures', 'European, Indigenous, African and Asian sources meet.'],
        ['Copying a European work exactly', 'Hybrid works combine sources.'],
        ['Painting plants from different seasons together', 'That is a kind of still life.'],
        ['Using only local materials', 'Hybrid art mixes many sources.']),
      checkpoints: [
        ask('Why is the Screen with the Siege of Belgrade a strong example of global exchange?',
          ['It joins a Japanese form, a European print and Mexican shell work', 'Three regions meet in one object.'],
          ['It was carried to every continent', 'It was made for a viceroy’s palace.'],
          ['It shows a battle fought in Mexico', 'Belgrade is in Europe.'],
          ['It was painted by a Japanese artist', 'It was made in the circle of the González family.']),
        ask('What social idea does the casta painting support?',
          ['People can be ranked by ancestry, with Spaniards highest', 'The series names and orders mixed families.'],
          ['All people in the colony had equal rights', 'The series is about rank.'],
          ['Families should not live in cities', 'Its subject is ancestry.'],
          ['Indigenous rulers still controlled Mexico', 'Spain ruled the colony.']),
      ],
      revisit:
        'Codex Mendoza: eagle, cactus, Tenochtitlan. Asiel: angel, gun, Andean feathers. Screen: Japan + Europe + Mexico. Guadalupe: Juan Diego, enconchado. Casta: ranking by ancestry.',
    },
    {
      id: '3.3a',
      ced: 'MPT-1.A.10, CUL-1.A.16–17',
      title: 'Perspective and the High Renaissance',
      minutes: 11,
      summary:
        'Linear perspective makes a flat surface look deep and steers your eye to what matters. Leonardo, Raphael and Michelangelo used it with ideal bodies, and later painters bent the rules.',
      body: String.raw`### Tools for depth
- **Linear perspective:** lines that go back into space meet at one **vanishing point** on the horizon.
- **Atmospheric perspective:** far things look paler, bluer and less sharp.
- **Foreshortening:** a body or object is shortened because it points toward you.

### Try it
Set the eye level near 1.6 m and stand in the center. Every line leads to the head of the middle person.

### The works
**73. Last Supper.** Leonardo da Vinci. c. 1494–1498 CE. Oil and tempera.
- Painted in the dining hall of a monastery in Milan. Christ has just said that one of them will betray him.
- The vanishing point is at **Christ's head**. The twelve react in groups of three.
- Leonardo painted on dry plaster, not wet, so the paint soon began to flake.

**76. School of Athens.** Raphael. 1509–1511 CE. Fresco.
- Greek thinkers gather in a grand Roman-style hall in the pope's library. **Plato** points up to ideas. **Aristotle** reaches out to the world.
- The vanishing point falls between them.

**75. Sistine Chapel ceiling and altar wall frescoes.** Vatican City, Italy. Michelangelo. Ceiling frescoes: c. 1508–1512 CE; altar frescoes: c. 1536–1541 CE. Fresco.
- The ceiling, for Pope Julius II, tells stories from **Genesis**. The **Delphic Sibyl** is a pagan prophet with a sculpted, powerful body.
- The altar wall shows the **Last Judgment**. It was painted after the Reformation began, and its mood is dark and crowded.

**80. Venus of Urbino.** Titian. c. 1538 CE. Oil on canvas.
- Venice loved **color**. Thin layers of oil, called **glazes**, make the skin glow. The nude looks right at us. A dog, often a sign of loyalty, sleeps at her feet.

**78. Entombment of Christ.** Jacopo da Pontormo. 1525–1528 CE. Oil on wood.
- This is **Mannerism**, which breaks High Renaissance balance on purpose. Bodies are too long, colors are strange pinks and blues, and there is no clear ground. The center is empty.`,
      blocks: [
        sim('perspective-lab'),
        sort('High Renaissance or Mannerist?', ['High Renaissance', 'Mannerist'],
          ['Balanced groups of three around a calm center', 'High Renaissance', 'This is the Last Supper.'],
          ['Stretched bodies in odd pinks and blues', 'Mannerist', 'This is Pontormo’s Entombment.'],
          ['A deep hall with one clear vanishing point', 'High Renaissance', 'This is the School of Athens.'],
          ['A crowded scene with no clear floor or setting', 'Mannerist', 'Pontormo leaves out the tomb and the ground.']),
      ],
      precheck: ask('In one-point perspective, where is the vanishing point?',
        ['On the horizon line, at the viewer’s eye level', 'Lines going back all meet there.'],
        ['Always in the top left corner', 'It depends on where the viewer stands.'],
        ['On the largest figure’s feet', 'It sits at eye level.'],
        ['Outside every picture', 'It is often inside, as in the Last Supper.']),
      checkpoints: [
        ask('How does perspective support the meaning of the Last Supper?',
          ['All the lines of the room lead to Christ', 'The vanishing point is at his head.'],
          ['It makes Judas the largest figure', 'He is not enlarged.'],
          ['It hides Christ behind the table', 'He is at the center.'],
          ['It shows the room from above', 'The eye level is that of the seated figures.']),
        ask('Which visual evidence best shows that Pontormo’s Entombment is Mannerist?',
          ['Long, weightless bodies, clashing colors and an unclear space', 'It rejects High Renaissance balance.'],
          ['A single vanishing point behind the main figure', 'That is High Renaissance.'],
          ['Gold background and frontal figures', 'That is Byzantine.'],
          ['Small everyday objects painted with great detail', 'That is Northern Renaissance.']),
      ],
      revisit:
        'Vanishing point sits on the horizon at eye level. Last Supper: Christ’s head. School of Athens: Plato and Aristotle. Sistine: Genesis, then Last Judgment. Titian: glazes. Pontormo: Mannerism.',
    },
    {
      id: '3.3b',
      ced: 'MPT-1.A.10, CUL-1.A.16, PAA-1.A.5',
      title: 'The Northern Renaissance: Oil and Print',
      minutes: 8,
      summary:
        'Painters in the north used slow-drying oil to show every hair and reflection, and filled ordinary rooms with symbols. Engraving let one artist reach buyers across Europe.',
      body: String.raw`### Why the material matters
**Oil paint** dries slowly. Artists could blend it, build it up in thin glazes and paint tiny details. **Tempera**, made with egg, dries fast.

An **engraving** is cut into a metal plate, inked and pressed on paper. Many copies can be sold.

| Italy | The north |
|---|---|
| Classical ruins, ideal bodies | Real rooms, real faces |
| Mathematical space | Close detail and texture |

### The works
**66. Annunciation Triptych (Merode Altarpiece).** Workshop of Robert Campin. 1427–1432 CE. Oil on wood.
- A **triptych** has three panels. The angel visits Mary in a neat home of the artist's own day.
- Everyday things carry meaning. Lilies stand for Mary's purity. In the right panel, Joseph makes mousetraps, a sign of catching the devil.
- The couple who paid for it kneel at the left. It was small enough for prayer at home.

**68. The Arnolfini Portrait.** Jan van Eyck. c. 1434 CE. Oil on wood.
- A wealthy couple in a rich room. A round mirror shows their backs and two more people. Above it is written, in Latin, "Jan van Eyck was here."
- Scholars still **debate** what it shows: a wedding, a contract, a memorial or simply wealth.

**74. Adam and Eve.** Albrecht Dürer. 1504 CE. Engraving.
- Dürer had studied in Italy. The ideal bodies and **contrapposto** are classical. The dark forest and exact animals are northern.
- The elk, ox, rabbit and cat stand for four human moods that were in balance until the fall. His name is on a sign in the tree.

**77. Isenheim altarpiece.** Matthias Grünewald. c. 1512–1516 CE. Oil on wood.
- Made for a monastery **hospital** that treated a painful skin disease. Christ's body has sores like the patients' own, so he shared their pain.
- Closed, it shows the Crucifixion in the dark. Opened on feast days, it bursts into light and color with the Resurrection.`,
      blocks: [
        sort('Symbol or story?', ['Everyday object with a meaning', 'Clue about the patron'],
          ['Lilies on Mary’s table', 'Everyday object with a meaning', 'They stand for purity.'],
          ['A couple kneeling at the left of the Merode Altarpiece', 'Clue about the patron', 'They paid for the work.'],
          ['Joseph’s mousetrap', 'Everyday object with a meaning', 'It stands for trapping the devil.'],
          ['Sores on Christ’s skin in the Isenheim altarpiece', 'Clue about the patron', 'The monks cared for people with a skin disease.'],
          ['Fur, brass and imported oranges in the Arnolfini room', 'Clue about the patron', 'They show off a merchant’s wealth.']),
      ],
      precheck: ask('Why did oil paint suit northern artists?',
        ['It dries slowly, so fine detail and glowing layers are possible', 'They built it up in thin glazes.'],
        ['It could be used only on wet plaster', 'That is fresco.'],
        ['It was the only paint sold in the north', 'Tempera was used there too.'],
        ['It could be printed many times', 'That describes engraving.']),
      checkpoints: [
        ask('How did the setting of the Isenheim altarpiece shape its content?',
          ['Patients could see their own disease and hope in Christ', 'It stood in a hospital run by monks.'],
          ['Its bright colors were meant to sell goods in a market', 'It was an altarpiece.'],
          ['It showed a king how to rule', 'Its audience was monks and patients.'],
          ['It taught art students how to draw nudes', 'Its purpose was religious.']),
        ask('Which claim about Dürer’s Adam and Eve is best supported?',
          ['It joins Italian ideal bodies with northern detail', 'The pose is classical, and the animals and bark are closely observed.'],
          ['It rejects Italian art completely', 'The proportions come from Italy and antiquity.'],
          ['It was made for one private owner', 'It is a print, made to be sold in many copies.'],
          ['It is a Byzantine icon', 'It has lifelike bodies and depth.']),
      ],
      revisit:
        'Oil: glazes and detail. Merode: symbols at home. Arnolfini: mirror, signature, debate. Dürer: classical bodies in a northern forest, sold as prints. Isenheim: hospital, sores, closed dark and open bright.',
    },
    {
      id: '3.4',
      ced: 'PAA-1.A.5, PAA-1.A.8, CUL-1.A.17–18',
      title: 'Kings, Merchants and Artists',
      minutes: 9,
      summary:
        'Who pays shapes what gets made. Kings bought glory, Dutch merchants bought scenes for their homes, and artists used prints and self-portraits to build their own names.',
      body: String.raw`### Read the patron
Ask three questions of any work: Who paid? Where did it hang? What was it supposed to do?

Art could be **propaganda**, teach, honor someone, or simply decorate. From the 1600s, **academies**, official art schools, gave artists formal training and higher status.

### For rulers
**86. Henri IV Receives the Portrait of Marie de' Medici, from the Marie de' Medici Cycle.** Peter Paul Rubens. 1621–1625 CE. Oil on canvas.
- One of 24 paintings that the queen of France ordered about her own life. Roman gods approve of the marriage, so it looks like fate, not politics.

**91. Las Meninas.** Diego Velázquez. c. 1656 CE. Oil on canvas.
- The Spanish princess stands with her maids. The painter stands at a huge canvas. A mirror shows the king and queen, who may be standing where **you** are.
- By placing himself with the royal family, Velázquez claims that painting is a noble art.

**93. The Palace at Versailles.** Versailles, France. Louis Le Vau and Jules Hardouin-Mansart (architects). Begun 1669 CE. Masonry, stone, wood, iron, and gold leaf (architecture); marble and bronze (sculpture); gardens.
- **Louis XIV**, the "Sun King," moved his court here and kept the nobles close. The **Hall of Mirrors** and the strict gardens say that he controls everything, even nature.

### For buyers at home
**87. Self-Portrait with Saskia.** Rembrandt van Rijn. 1636 CE. Etching.
- In an **etching**, acid bites the lines into the plate, so drawing is free and loose. Rembrandt shows himself at work with his wife beside him.

**92. Woman Holding a Balance.** Johannes Vermeer. c. 1664 CE. Oil on canvas.
- A quiet Dutch room lit from a window. Her scales are **empty**. Behind her hangs a Last Judgment, so the subject may be a balanced life.

**96. Fruit and Insects.** Rachel Ruysch. 1711 CE. Oil on wood.
- A **still life** by one of the most successful Dutch painters. It is as exact as a science drawing, and the insects and ripe fruit hint that life is short.

**98. The Tête à Tête, from Marriage à la Mode.** William Hogarth. c. 1743 CE. Oil on canvas.
- A **satire** of a marriage made for money. The couple are bored and unfaithful, and the servant walks off with unpaid bills. Prints of the series sold widely.`,
      blocks: [
        sort('What was it for?', ['Glory of a ruler', 'Middle-class homes and buyers'],
          ['Versailles', 'Glory of a ruler', 'It shows the power of Louis XIV.'],
          ['Woman Holding a Balance', 'Middle-class homes and buyers', 'Dutch buyers liked quiet scenes of daily life.'],
          ['The Marie de’ Medici Cycle', 'Glory of a ruler', 'The queen ordered it to celebrate herself.'],
          ['Hogarth’s printed series', 'Middle-class homes and buyers', 'Prints made the satire cheap and popular.'],
          ['Fruit and Insects', 'Middle-class homes and buyers', 'Still life suited a private house.']),
        timeline('Put these works in order', [
          [1434, 'The Arnolfini Portrait', 'c. 1434'],
          [1504, 'Dürer’s Adam and Eve', '1504'],
          [1565, 'Hunters in the Snow', '1565'],
          [1623, 'The Marie de’ Medici Cycle', '1621–1625'],
          [1656, 'Las Meninas', 'c. 1656'],
          [1743, 'The Tête à Tête', 'c. 1743'],
        ]),
      ],
      precheck: ask('Why do Roman gods appear in Rubens’s painting of Henri IV?',
        ['To make a royal marriage look approved by heaven', 'Allegory turns politics into fate.'],
        ['Because the king worshiped them', 'He was a Christian king.'],
        ['Because the scene takes place in ancient Rome', 'It shows a French king of about 1600.'],
        ['To make fun of the queen', 'She ordered the painting to celebrate herself.']),
      checkpoints: [
        ask('How does Velázquez raise the status of the painter in Las Meninas?',
          ['He shows himself at work among the royal family', 'He stands tall in the same room as the princess.'],
          ['He signs his name in giant letters', 'He uses his position, not a large signature.'],
          ['He leaves the king out completely', 'The king and queen appear in the mirror.'],
          ['He paints himself as a Roman god', 'He appears as a painter with a brush.']),
        ask('What is Hogarth criticizing in The Tête à Tête?',
          ['Marriages arranged for money and rank', 'The couple is bored, unfaithful and in debt.'],
          ['The cost of church ceilings', 'The subject is a private home.'],
          ['Dutch still life painting', 'The target is upper-class life.'],
          ['The conquest of Mexico', 'It shows an English household.']),
      ],
      revisit:
        'Rubens: gods approve a queen. Las Meninas: painter among royals, mirror. Versailles: Louis controls all. Rembrandt: etching. Vermeer: empty balance. Ruysch: exact still life. Hogarth: satire in prints.',
    },
    {
      id: '3.5',
      ced: 'THR-1.A.8–13',
      title: 'Theories, Evidence and Exam Writing',
      minutes: 7,
      summary:
        'Scholars have sorted this art by date, place and style, and they often put Europe at the center. Newer work looks at exchange across the Atlantic. You’ll be asked to make and defend a claim.',
      body: String.raw`### How the field was built
- Medieval art is studied by **date, region, ruler and style**. Splits by language and religion hid how much artists shared.
- Most evidence comes from **written records** of churches and governments. Less comes from digging.
- The old survey told a story of the "Old World" and "the West," and pushed other places to the edge. Newer scholars study the **Atlantic world** as one connected region.
- Objects from around the world filled European **curiosity cabinets**. They fed science, and also new ideas about race and nation.

### One work, many readings
| Work | Why scholars disagree |
|---|---|
| **The Arnolfini Portrait** | No record says what the couple is doing |
| **Codex Mendoza** | An Indigenous artist made it for Spanish readers, so whose view is it? |

### Building a claim
A good claim takes a side and can be proved from the work.

- **Weak:** "The Arnolfini Portrait is a famous painting."
- **Strong:** "The Arnolfini Portrait marks a change in northern art, because it uses the detail once given to holy scenes to show off a merchant's own home."

Then give **two pieces of evidence** and say how each one proves the claim.

### Quick clues for attribution
- **Gold ground, frontal saints:** Byzantine
- **Knots and beasts:** Hiberno-Saxon
- **Dark room, sudden light:** Caravaggio
- **Shell inlay:** colonial Mexico`,
      blocks: [
        sort('A work you’ve never seen: whose is it?', ['Byzantine', 'Gothic', 'Northern Renaissance', 'Baroque', 'Colonial Mexico'],
          ['A flat, front-facing saint on a gold ground', 'Byzantine', 'It matches the icon from Mount Sinai.'],
          ['A tall nave with rib vaults and colored windows', 'Gothic', 'It matches Chartres.'],
          ['An oil painting of a tidy room where a candle and a towel seem to mean something', 'Northern Renaissance', 'It matches the Merode Altarpiece.'],
          ['Card players in a black room, lit by one hard beam', 'Baroque', 'It matches Caravaggio’s tenebrism.'],
          ['A picture of a saint with a frame of glowing mother-of-pearl', 'Colonial Mexico', 'It matches Miguel González’s Virgin of Guadalupe.']),
      ],
      precheck: ask('What is one problem with the traditional “Old World” story of art?',
        ['It puts Europe at the center and pushes other regions aside', 'Newer work studies connections across the Atlantic.'],
        ['It leaves out the Renaissance', 'The Renaissance is at its heart.'],
        ['It uses no written sources', 'Written records are its main source.'],
        ['It covers only art from Asia', 'It focuses on Europe.']),
      checkpoints: [
        ask('Which sentence is a defensible claim?',
          ['Las Meninas argues that painting is a noble art, because the artist stands among the royal family', 'It takes a side and points to evidence you can see.'],
          ['Las Meninas was painted around 1656', 'That is a fact, not a claim.'],
          ['Las Meninas is a beautiful painting', 'That is an opinion with no evidence.'],
          ['Las Meninas is in the required image set', 'That says nothing about its meaning.']),
        ask('Why does the Arnolfini Portrait have several interpretations?',
          ['No surviving record explains the scene, so scholars argue from the details', 'Mirror, dog, clothes and signature can be read in more than one way.'],
          ['The painting has been lost', 'It hangs in London.'],
          ['Van Eyck painted ten different versions', 'There is one.'],
          ['It has no figures in it', 'It shows a couple.']),
      ],
      revisit:
        'Written records are the main evidence. The old survey centered Europe, and newer work studies Atlantic exchange. A claim takes a side. Give two pieces of evidence and explain how each proves it.',
    },
  ],
};

export default pack;
