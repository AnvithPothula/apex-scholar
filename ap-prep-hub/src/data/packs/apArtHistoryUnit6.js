/**
 * AP Art History Unit 6: Africa, 1100–1980 CE — study pack.
 *
 * Written against the AP Art History CED (V.1, 2020; topics 6.1–6.3, essential knowledge MPT-1.A.17, CUL-1.A.34–39,
 * INT-1.A.16–18, PAA-1.A.18–22 and THR-1.A.19–20) and all 14 required works, 167–180, each taught under the topic where the
 * CED suggests it. Titles, dates and media are the CED's. No photographs are embedded (image rights), so each work is
 * described.
 *
 * adobe-lab is our own: heat moving through a mud-brick wall. The textbook map lists no intelligent textbook.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });

const pack = {
  slug: 'ap-art-history/unit-6',
  subject: 'AP Art History',
  unit: 'Unit 6: Africa, 1100–1980 CE',
  examWeight: 'about 6% of the multiple-choice section',
  intro:
    'Fourteen required works, from a stone city to masks that dance. The key idea is use: most of these works were made to do something, not to hang on a wall. ' +
    'Keep the official image set open beside this pack, because it describes the works and doesn’t show them.',
  sections: [
    {
      id: '6.1a', ced: 'MPT-1.A.17, CUL-1.A.34–38, PAA-1.A.18–20', title: 'Art That Does Something', minutes: 6,
      summary: 'African art combines objects, acts and events. It is made for a purpose, by trained specialists, and it is often danced, sung or touched. It shows ideas and beliefs more than the way things look.',
      body: R`### Very old roots
- The earliest African art dates to about **77,000 years ago**.
- **Rock art** in the Sahara and southern Africa shows animals, herding, fighting and possibly dance. Some of it shows horses and chariots.
- The Sahara was once **grassland**. As it dried out, people moved toward the Nile and to the south.

### Four ideas for every work in this unit
| Idea | What it means |
|---|---|
| **Use comes first** | A work must be **effective**. It heals, protects, teaches or proves power. |
| **It is performed** | Masks belong with costume, music, dance and an audience. |
| **Ideas, not appearances** | Art is **expressive**. A big head can mean wisdom. |
| **It ties people together** | Family, ancestors, king and community |

### Who is involved
1. A **diviner** (a person who finds hidden causes) may say that an object is needed.
2. A **patron** orders it.
3. A trained **artist** makes it, from wood, ivory, metal, clay or fiber.
4. The patron or the family **looks after** it.

### Why a museum changes the work
In a glass case, a mask is still and silent. You see a face. In use, it is a **moving being** with a costume and a voice. If a question asks about *function* or *audience*, describe the work **in use**.

### Traps
- "Africa" isn't one culture. Always name the **people**, such as Baule or Kuba.
- Don't call the works "primitive" or "tribal." The course explains that **outsiders** used such words, and that they are wrong.`,
      blocks: [sort('Is it about the form of a work, or its use?', ['Form', 'Use'],
        ['The mask has a high, smooth forehead', 'Form', 'You can see it in the image.'],
        ['The mask is danced when girls become adults', 'Use', 'This is what the work does.'],
        ['The figure is covered with nails', 'Form', 'This describes the surface.'],
        ['Each nail seals an agreement', 'Use', 'This explains what the nails do.'],
        ['The board is shaped like an hourglass', 'Form', 'This is its shape.'],
        ['A trained person reads the board with a finger', 'Use', 'This is how people use it.'])],
      precheck: ask('What does the course say is central to African art?',
        ['Its use and how well it works', 'The works are active: they heal, protect, teach or show power.'],
        ['Exact copies of nature', 'It is expressive rather than representational.'],
        ['Display in museums', 'Most works were made for performance or ritual.'],
        ['Oil paint on canvas', 'Wood, metal, fiber and earth are much more common here.']),
      checkpoints: [
        ask('Why does a photograph of a mask in a museum leave out much of its meaning?',
          ['The mask was meant to be worn with costume, music and dance', 'The performance is the work, not only the carved face.'],
          ['The mask was never finished', 'It was complete when it was danced.'],
          ['Masks were made only for museums', 'They were made for communities.'],
          ['The photograph shows too much color', 'Color isn’t the main thing that is missing.']),
        ask('An African figure has a very large head. Which explanation fits the course best?',
          ['The artist stresses an idea, such as wisdom', 'The art shows beliefs more than natural proportions.'],
          ['The artist couldn’t measure correctly', 'The artists were trained specialists.'],
          ['The figure shows a real illness', 'This reads the figure as a natural portrait.'],
          ['The wood grew in this shape', 'The carver chose the proportions.'])],
      revisit: 'Earliest art about 77,000 years ago, rock art in the Sahara. African art is active: used, performed, expressive, social. Diviner, patron, artist, keeper. Describe works in use, and name the people who made them.',
    },
    {
      id: '6.1b', ced: 'CUL-1.A.39', title: 'Building with Earth: the Great Mosque of Djenné', minutes: 9,
      summary: 'African cities and centers took many forms. The Great Mosque of Djenné shows how climate, material and community shape a building: thick earth walls stay cool, and the whole town repairs them every year.',
      body: R`### Many kinds of center
Farming and herding need space, so religious and government centers often stood **apart** from where people lived. Five examples from the course:

| Site | Where | Known for |
|---|---|---|
| **Meroë** | Sudan | Royal pyramids |
| **Timbuktu** | Mali | Mosques and learning |
| **Zimbabwe** | Zimbabwe | Stone walls (6.3) |
| **Igbo Ukwu** | Nigeria | Fine early metalwork |
| **Kilwa Kisiwani** | Tanzania | A trading port on the coast |

### The work
**168. Great Mosque of Djenné.** Mali. Founded c. 1200 CE; rebuilt 1906–1907 CE. Adobe.
- **Adobe** is mud brick dried in the sun. Masons cover it with a smooth coat of mud plaster. It is the largest mud-brick building in the world.
- Three tall towers stand on the **qibla** wall, the side that faces **Mecca**. This wall looks over the **market**. **Ostrich eggs** sit on top of the towers. They are signs of fertility and purity.
- Inside, **ninety** thick pillars hold up the roof. The room is dim and quiet.
- Bundles of palm wood, called **toron**, stick out of the walls. They are decoration and also a **ladder** for the masons.
- **Every year** the town puts on a new coat of mud, in a festival with music. Without it, the rain would wash the walls away.

### Why it matters
- **Material and climate:** Earth is cheap, local and good against heat.
- **Community:** The care of the building is a shared act of faith.
- **Exchange:** Islam came to Mali along the **trade routes** across the Sahara. The rebuilding in 1906–1907 took place under French rule, but local masons led it.

### Try it
How thick must a wall be before the heat of the day can't get through?`,
      blocks: [{ type: 'sim', sim: 'adobe-lab', props: {} }],
      precheck: ask('What is the Great Mosque of Djenné made of?',
        ['Adobe, or sun-dried mud brick', 'It is covered with mud plaster.'],
        ['Granite without mortar', 'This is Great Zimbabwe.'],
        ['Marble from Italy', 'The builders used local earth.'],
        ['Cast brass', 'This is the material of the Benin plaques.']),
      checkpoints: [
        ask('What do the wooden toron do?',
          ['They decorate the walls and hold the masons during repairs', 'They work as a built-in ladder.'],
          ['They carry rainwater from the roof', 'Clay pipes do this.'],
          ['They hold the roof from inside', 'Ninety pillars carry the roof.'],
          ['They mark the direction of Mecca', 'The qibla wall does this.']),
        ask('Why does the town replaster the mosque every year?',
          ['Rain wears the mud away, and the work also brings people together', 'It is both repair and festival.'],
          ['To change its color', 'The new coat is mud again.'],
          ['To make the building taller', 'The shape stays almost the same.'],
          ['Because visitors damage the walls', 'The weather is the main cause.'])],
      revisit: 'Great Mosque of Djenné: Mali, founded c. 1200, rebuilt 1906–1907, adobe. Qibla wall with three towers and ostrich eggs, ninety pillars, toron, yearly replastering. Thick earth walls stay cool. Climate, material and community shape the form.',
    },
    {
      id: '6.1c', ced: 'PAA-1.A.21, CUL-1.A.38', title: 'Objects of the State: Benin Plaque and Golden Stool', minutes: 7,
      summary: 'The brass plaques of Benin told the history of the Oba on the walls of the palace. The Golden Stool holds the soul of the Asante nation, so nobody may sit on it.',
      body: R`### Arts of authority
Many African works make **power visible**. They show that a leader's right to rule comes from ancestors, from history or from the spirit world.

### The works
**169. Wall plaque, from Oba's palace.** Edo peoples, Kingdom of Benin (Nigeria). 16th century CE. Cast brass.
- The **Oba** is the king of Benin. Hundreds of plaques covered the wooden pillars of his palace and recorded **court life and history**.
- This plaque shows the Oba on horseback, held and shaded by attendants. The size follows **hierarchy of scale**: the Oba is the largest, the attendants are smaller, and the least important figures are tiny.
- He wears many rings of **coral** beads around his neck. Coral belonged to the king.
- The technique is **lost-wax casting**. The artist models the plaque in wax and covers it with clay. The wax melts out, and hot metal takes its place.
- Much of the brass came through trade with the **Portuguese**, in the form of rings called **manillas**.
- In **1897**, British troops attacked Benin City and took thousands of objects. Museums still discuss their **return**. In 2025, the Netherlands gave 119 pieces back to Nigeria.

**170. Sika dwa kofi (Golden Stool).** Ashanti peoples (south central Ghana). c. 1700 CE. Gold over wood and cast-gold attachments.
- Tradition says that it came down from the **sky** and landed on the knees of the first Asante king, **Osei Tutu**.
- It holds the **soul of the nation**: the living, the dead and those not yet born.
- **Nobody sits on it.** It never touches the ground. It lies on its side on a blanket or on its own stool.
- In **1900**, a British governor demanded to sit on it. The Asante went to war, led by **Yaa Asantewaa**. They lost the war, but they hid the stool.

### Compare
| | Benin plaque | Golden Stool |
|---|---|---|
| **Shows power by** | A picture of the king | Being a sacred object |
| **Who sees it** | Visitors to the palace | People at rare state events |
| **Clash with Britain** | Taken in 1897 | Kept hidden in 1900 |`,
      blocks: [],
      precheck: ask('Who may sit on the Golden Stool?',
        ['Nobody', 'It holds the soul of the nation and is a sacred object.'],
        ['Only the king', 'Even the king never sits on it.'],
        ['The British governor', 'He demanded this in 1900, and it led to war.'],
        ['Any elder', 'Asante people have their own stools for sitting.']),
      checkpoints: [
        ask('How does the Benin plaque show who is most important?',
          ['The Oba is much larger than the people around him', 'This is hierarchy of scale.'],
          ['His name is written in Latin letters', 'There is no such text.'],
          ['He stands behind everyone', 'He is in the center.'],
          ['He is painted in gold', 'The plaque is cast brass.']),
        ask('Why did the Asante go to war in 1900?',
          ['A demand to sit on the Golden Stool insulted the whole nation', 'The stool holds the nation’s soul.'],
          ['They wanted to sell the stool', 'They hid it to protect it.'],
          ['The stool had been melted', 'It still exists.'],
          ['The Oba of Benin had stolen it', 'Benin is another kingdom, in Nigeria.'])],
      revisit: 'Benin plaque: Edo, 16th century, lost-wax brass, hierarchy of scale, coral, manillas, taken in 1897. Golden Stool: Asante, c. 1700, gold over wood, soul of the nation, never sat on, war of 1900. Both make power visible.',
    },
    {
      id: '6.1d', ced: 'CUL-1.A.38, PAA-1.A.21', title: 'Images of Kings: Ndop, Veranda Post, Elephant Mask', minutes: 8,
      summary: 'Royal images show an ideal, not a likeness. The Kuba ndop holds the king’s spirit, Olowe’s post shows the power of the senior wife, and the Aka elephant mask dances the wealth and strength of the ruler.',
      body: R`### The works
**171. Ndop (portrait figure) of King Mishe miShyaang maMbul.** Kuba peoples (Democratic Republic of the Congo). c. 1760–1780 CE. Wood.
- An **ndop** is a royal portrait that shows an **ideal** king. The face is calm, the body round and still. The head is about a **third** of the figure, because it is the seat of intelligence.
- He sits **cross-legged** on a square base and wears royal dress.
- You recognize *which* king it is by his personal emblem, the **ibol**. Here it is a **drum with a hand** on it.
- The figure held the king's **spirit** and could stand for him.
- The king ruled around **1710**, so this carving is probably later than his reign.

**180. Veranda post of enthroned king and senior wife (Opo Ogoga).** Olowe of Ise (Yoruba peoples). c. 1910–1914 CE. Wood and pigment.
- One of **four** posts for the palace of the king of **Ikere** in Nigeria. It looks as if it holds up the roof.
- The **senior wife** stands behind the king and is much **larger** than he is. She **crowned** him, so his power depends on her. She also stands for the power of women to give life.
- A **bird** on top of the crown points to the spiritual power of older women, "our mothers."
- **Olowe of Ise** was famous in his lifetime. His figures are tall and cut so deep that air passes between them. He is one of the few artists in this unit whose name we know.

**178. Aka elephant mask.** Bamileke (Cameroon, western grassfields region). c. 19th to 20th century CE. Wood, woven raffia, cloth, and beads.
- Long panels in front and back are the **trunk**, and round disks are the **ears**.
- Only the **Kuosi** society may wear it. It was a group of warriors and later of wealthy men. They dance at **funerals** and at court events for the **fon** (king).
- The elephant and the leopard are **royal animals**, signs of strength.
- The glass **beads** came from Europe and were very expensive. The more beads, the more wealth.

### The idea behind all three
None of these is a snapshot. Each one shows what a ruler **should be**: calm, supported by women and ancestors, strong and rich.`,
      blocks: [sort('Which royal work is it?', ['Ndop', 'Veranda post', 'Elephant mask'],
        ['A drum names the king', 'Ndop', 'The ibol is his personal emblem.'],
        ['The wife is larger than the king', 'Veranda post', 'She is the source of his power.'],
        ['Glass beads show wealth', 'Elephant mask', 'The beads came through trade with Europe.'],
        ['The king sits cross-legged on a square base', 'Ndop', 'This is the standard pose.'],
        ['It was made by an artist whose name we know', 'Veranda post', 'Olowe of Ise was famous.'],
        ['Members of the Kuosi society dance in it', 'Elephant mask', 'Only they may wear it.'],
        ['A bird sits on top of the crown', 'Veranda post', 'It points to the power of older women.'])],
      precheck: ask('How can you tell which king an ndop shows?',
        ['By his personal emblem in front of him', 'Each king chose his own ibol.'],
        ['By the exact likeness of the face', 'The faces show an ideal.'],
        ['By a photograph on the base', 'The figure dates from the 1700s.'],
        ['By the size of his wife', 'She isn’t shown.']),
      checkpoints: [
        ask('Why did Olowe make the senior wife larger than the king?',
          ['She crowns him, and his power depends on her', 'Scale shows importance, not real height.'],
          ['She was a giant', 'The size is symbolic.'],
          ['He ran out of wood', 'The proportions were planned.'],
          ['The king had asked to be hidden', 'He sits in front, in the center.']),
        ask('What do the beads on the Aka elephant mask communicate?',
          ['Wealth and royal power', 'Imported glass beads were rare and costly.'],
          ['The age of the dancer', 'They don’t count years.'],
          ['A prayer to an elephant god', 'The elephant is a royal symbol.'],
          ['That the mask was made for children', 'Members of a powerful society wore it.'])],
      revisit: 'Ndop: Kuba, 1760–1780, ideal king, ibol drum, holds the spirit. Veranda post: Olowe of Ise, Yoruba, 1910–1914, senior wife larger, bird, open carving. Aka mask: Bamileke, Kuosi society, elephant and leopard, costly beads.',
    },
    {
      id: '6.1e', ced: 'CUL-1.A.37–38, PAA-1.A.18–20', title: 'Works of Power: Nkisi N’kondi and Ikenga', minutes: 6,
      summary: 'A Kongo power figure holds spirits and medicines, and every nail in it is a promise or a request. An Igbo ikenga stands for one man’s own strength and success.',
      body: R`### The works
**172. Power figure (Nkisi n'kondi).** Kongo peoples (Democratic Republic of the Congo). c. late 19th century CE. Wood and metal.
- An **nkisi** is a container for a **spirit**. **N'kondi** means "hunter": this kind hunts people who do wrong.
- Two people make it. A **carver** makes the wooden body. Then a **nganga**, a healer and priest, adds **medicines** (bilongo), often in a box on the belly. Only then does it have power.
- People drove **nails and blades** into it. Each one wakes the spirit and marks an **oath**, a contract or a cry for help. If someone broke the promise, the spirit would find them.
- The alert pose, forward on the feet, shows that it is **ready to act**.
- So the figure is a kind of **court and archive**. Many nails mean many cases.
- Missionaries thought that these figures were "idols." They destroyed many and took others to Europe.

**176. Ikenga (shrine figure).** Igbo peoples (Nigeria). c. 19th to 20th century CE. Wood.
- **Ikenga** means the power of a man's **right hand**: the hand that works, fights and succeeds.
- Large **horns** show strength and determination. The figure holds a **knife** in the right hand. The left hand can hold a head, taken in war, or a tusk.
- A man kept it on a **personal shrine**. He gave it offerings to ask for success and to thank it. As he became more successful, he could order a bigger one.
- Traditionally, many Igbo communities had **no king**. A man had to **earn** his rank. The art fits: it honors one person's achievements, not a royal family.

### Compare
| | Nkisi n'kondi | Ikenga |
|---|---|---|
| **Serves** | The community | One man |
| **Power from** | Medicines and a spirit | His own right hand |
| **Changed by use** | Nails are added | Offerings are added |

### Write about it
${steps({ title: 'How did function shape the form of the nkisi n’kondi?', steps: [
        { title: 'Name the function', body: 'The figure witnessed agreements and hunted people who broke them.' },
        { title: 'Point to form', body: 'Nails and blades cover the body. The belly has a place for medicines. The figure leans forward.' },
        { title: 'Connect the two', body: 'Each nail records one agreement, so the surface grew with use. The medicine gives it power, and the pose warns that it is ready to act.' },
        { title: 'Check', body: 'Every sentence about form has a “because.” A list of features alone earns fewer points.' }],
        answer: 'Its rough surface isn’t decoration. It is the record of its work.' })}`,
      blocks: [],
      precheck: ask('Why are there nails in the nkisi n’kondi?',
        ['Each one marks an oath or a request to the spirit', 'Driving in the nail wakes the spirit.'],
        ['To hold the wood together', 'The figure is carved from solid wood.'],
        ['To punish the figure', 'They call on its power.'],
        ['To hang it on a wall', 'It stood on its feet.']),
      checkpoints: [
        ask('When does the carved figure become an nkisi?',
          ['When a nganga adds the medicines', 'Before that, it is only a carving.'],
          ['When it is sold in Europe', 'This took it out of its use.'],
          ['When the wood is cut', 'It has no spirit yet.'],
          ['When the king signs it', 'No signature is involved.']),
        ask('How does the ikenga fit the values of Igbo society?',
          ['It honors success that a man has earned himself', 'Rank came from achievement, not from a royal family.'],
          ['It shows the face of a hereditary king', 'Many Igbo communities had no king.'],
          ['It records treaties for the whole village', 'This is closer to the nkisi n’kondi.'],
          ['It teaches girls to be adults', 'This is the Bundu mask.'])],
      revisit: 'Nkisi n’kondi: Kongo, late 19th century, carver plus nganga, medicines, nails as oaths, a hunter of wrongdoers. Ikenga: Igbo, right hand, horns, knife, personal shrine, earned success.',
    },
    {
      id: '6.1f', ced: 'INT-1.A.16–18', title: 'The Pwo Mask, and How African Art Travels', minutes: 7,
      summary: 'The Chokwe Pwo mask honors a female ancestor and is danced by men. African arts have always moved with people, religions and trade, and they changed art far beyond Africa.',
      body: R`### The work
**173. Female (Pwo) mask.** Chokwe peoples (Democratic Republic of the Congo). Late 19th to early 20th century CE. Wood, fiber, pigment, and metal.
- The Chokwe are **matrilineal**: family and rank pass through the **mother**. The mask honors the woman at the start of the family line.
- **Men** wear it. They dance with slow, graceful steps and show good manners for women. The dance is thought to bring **fertility**.
- The eyes are large and almost **closed**, a sign of calm.
- Lines under the eyes are **tears**. They are often linked to a mother who loses her son, because boys leave home for **initiation**, their training to become men.
- The cross on the **forehead** has several readings. Some scholars see a diagram of the **universe**.
- **Braided fiber** makes real-looking hair.

### Movement inside Africa
People moved south into central Africa and across the **Congo** basin. Arts, religions such as **Islam** and **Christianity**, and trade routes followed the same paths.

### Africa and the world
| Direction | Example |
|---|---|
| **Into Africa** | Portuguese brass for Benin; European beads for the Bamileke |
| **Out of Africa** | Santería in the Caribbean, with Yoruba roots |
| **Images of Africans** | Japanese screens; Renaissance paintings in Venice |
| **New movements** | Négritude and the Harlem Renaissance |

In the early 1900s, artists such as **Picasso** collected African masks and learned from their bold shapes. They rarely knew what the works were for.

### What outsiders got wrong
Collectors called this art **primitive**, **anonymous** and **unchanging**. The course answers:
- It is **dynamic**. Styles change, and materials come from trade.
- Artists had **names**. Collectors often didn't ask.
- Contemporary African artists now show their work around the world.`,
      blocks: [sort('Into Africa, or out of Africa?', ['Into Africa', 'Out of Africa'],
        ['Glass beads from Venice on an elephant mask', 'Into Africa', 'Trade brought the beads to Cameroon.'],
        ['Yoruba beliefs live on in Santería', 'Out of Africa', 'Enslaved Africans carried them to the Caribbean.'],
        ['Brass rings from Portuguese ships become plaques', 'Into Africa', 'Artists in Benin melted the metal.'],
        ['Picasso studies the shapes of African masks', 'Out of Africa', 'They influenced Cubism.'],
        ['Islam reaches Mali along trade routes', 'Into Africa', 'The Great Mosque of Djenné shows the result.'])],
      precheck: ask('Who dances in the Chokwe Pwo mask?',
        ['Men, who honor a female ancestor', 'They show the ideal behavior of women.'],
        ['Only young girls', 'The mask is danced by men.'],
        ['The king of the Kuba', 'The Kuba are another people.'],
        ['Nobody, because it is a wall decoration', 'It is made to be danced.']),
      checkpoints: [
        ask('Why does the Pwo mask honor a woman?',
          ['The Chokwe trace their family line through mothers', 'They are a matrilineal people.'],
          ['Only women could be artists', 'Men carved and danced the masks.'],
          ['It shows a queen of Portugal', 'It shows a Chokwe ancestor.'],
          ['Women were not part of society', 'They were at the center of the family line.']),
        ask('Which fact best answers the claim that African art never changes?',
          ['Artists worked with brass and beads that came through trade', 'They used new materials in their own designs.'],
          ['Many masks are made of wood', 'This doesn’t show change.'],
          ['Museums keep the works in glass cases', 'This is about display.'],
          ['Some artists’ names are unknown', 'This is a gap in the records.'])],
      revisit: 'Pwo: Chokwe, matrilineal ancestor, danced by men, closed eyes, tears, forehead cross. African art moved with migration, religion and trade: brass and beads in, Santería and modern art out. Outsiders wrongly called it primitive and unchanging.',
    },
    {
      id: '6.2a', ced: 'PAA-1.A.18–20', title: 'Two Masks of Women: Mblo and Bundu', minutes: 7,
      summary: 'The Baule Mblo mask is an idealized portrait of a real woman, danced in her honor. The Bundu mask of the Sande society is worn by women and shows girls what an ideal woman is like.',
      body: R`### The works
**174. Portrait mask (Mblo).** Baule peoples (Côte d'Ivoire). Early 20th century CE. Wood and pigment.
- It is a portrait of **Moya Yanso**, carved by **Owie Kimou**. So we know the sitter **and** the artist.
- Her **husband** ordered it and danced in it. Later, his sons did. She was there at the performance, beside her own portrait.
- It is an **ideal**: a high forehead for intelligence, lowered eyes for respect, a small mouth, smooth skin.
- The dance, called **Gbagba**, was public. People danced, ate, mourned and celebrated together.

**175. Bundu mask.** Sande Society, Mende peoples (West African forests of Sierra Leone and Liberia). 19th to 20th century CE. Wood, cloth, and fiber.
- **Women wear it.** This is very rare in Africa, where men usually dance in masks. Men carve it, but the Sande society, a society of women, owns the dance.
- It is a **helmet** that covers the whole head. Black fiber hides the body.
- It appears when girls finish their **initiation** and join the adults.

### Read the Bundu mask
| Feature | Meaning |
|---|---|
| **Shiny black surface** | Healthy skin; a spirit that rises from **water** |
| **High forehead** | Wisdom |
| **Small, closed mouth** | She doesn't gossip |
| **Lowered eyes** | Modesty and calm |
| **Rings at the neck** | Health; also ripples on the water |
| **Careful hairstyle** | Order and beauty |

### Compare the three masks of women
| | Pwo | Mblo | Bundu |
|---|---|---|---|
| **Shows** | An ancestor | A living woman | An ideal |
| **Worn by** | Men | Men | **Women** |
| **People** | Chokwe | Baule | Mende |

This table is a good start for a **comparison essay**. All three show ideals of women. They differ in *who dances* and *for whom*.`,
      blocks: [sort('Pwo, Mblo or Bundu?', ['Pwo', 'Mblo', 'Bundu'],
        ['It is worn by women', 'Bundu', 'The Sande society is a society of women.'],
        ['It is a portrait of Moya Yanso', 'Mblo', 'Owie Kimou carved it.'],
        ['Tears are carved under the eyes', 'Pwo', 'They belong to the Chokwe mask.'],
        ['Rings at the neck look like ripples on water', 'Bundu', 'The spirit comes from the water.'],
        ['Her husband danced in it', 'Mblo', 'He honored his wife in public.'],
        ['It honors the founding mother of the family line', 'Pwo', 'The Chokwe are matrilineal.'],
        ['It covers the whole head like a helmet', 'Bundu', 'The dancer’s head is inside.'])],
      precheck: ask('What is unusual about the Bundu mask?',
        ['Women dance in it', 'In most African traditions, men wear the masks.'],
        ['It is made of gold', 'It is wood, cloth and fiber.'],
        ['It was never danced', 'It appears at the end of initiation.'],
        ['It shows a king', 'It shows an ideal of womanhood.']),
      checkpoints: [
        ask('Why does the Bundu mask have a small, closed mouth?',
          ['It teaches girls that a good woman is careful with her words', 'Each feature shows a quality to learn.'],
          ['The carver had no space', 'The feature is deliberate.'],
          ['The dancer sings through it', 'The mouth is closed.'],
          ['It shows an angry spirit', 'The face is calm.']),
        ask('How is the Mblo mask different from most works in this unit?',
          ['It is a portrait of a known person by a known artist', 'Moya Yanso and Owie Kimou are both recorded.'],
          ['It was carved from stone', 'It is wood with pigment.'],
          ['It was made for a palace roof', 'It was made for a dance.'],
          ['It has no connection with a performance', 'It was danced in the Gbagba.'])],
      revisit: 'Mblo: Baule, portrait of Moya Yanso by Owie Kimou, danced by her husband. Bundu: Mende, Sande society, worn by women, helmet, shiny black, small mouth, neck rings, initiation of girls. Pwo: ancestor. All show ideals.',
    },
    {
      id: '6.2b', ced: 'PAA-1.A.21–22', title: 'Memory and Ancestors: Lukasa and Byeri', minutes: 6,
      summary: 'The Luba lukasa stores history in beads that a trained person reads by touch. The Fang byeri guarded the bones of ancestors and could travel with the family.',
      body: R`### History is performed
In many African societies, history was the task of **specialists**. They sang or recited it, often with an object to help. History came with **voice, touch and gesture**, so it wasn't "missing" just because it wasn't in a book.

### The works
**177. Lukasa (memory board).** Mbudye Society, Luba peoples (Democratic Republic of the Congo). c. 19th to 20th century CE. Wood, beads, and metal.
- It is about as big as a **hand**, and shaped like an hourglass.
- A trained member of the **Mbudye** society holds it in the left hand and touches the beads with a finger of the right hand while speaking.
- **Beads, shells and pins** stand for kings, places, journeys and relationships. Color, size and position all count.
- There is **no single correct reading**. The speaker chooses what to tell, for the audience and the event.
- The Mbudye also **checked** the power of the king. Someone who knows the true history can criticize a ruler.

**179. Reliquary figure (byeri).** Fang peoples (southern Cameroon). c. 19th to 20th century CE. Wood.
- It sat on a round **box of bark** that held the **bones** of important ancestors. It **guarded** them.
- The **head** is large, like a baby's. The **body** is strong, like an adult's. Together they show the whole circle of life: birth, strength and death.
- The face is calm and the hands are together. The dark surface was rubbed with **palm oil**.
- The Fang **moved** often. A figure and a box are easy to carry, so the ancestors moved too. Nobody needed a fixed tomb.
- When collectors took the figures, they usually left the boxes behind. In a museum the guard has nothing to guard.

### Two ways to keep the past
| | Lukasa | Byeri |
|---|---|---|
| **Keeps** | Stories of kings and places | The bones of ancestors |
| **Works by** | Touch and speech | Guarding |
| **Used by** | Trained members of a society | A family |`,
      blocks: [cards(
        ['Lukasa', 'Luba, Mbudye society: a memory board, read by touch'],
        ['Byeri', 'Fang: guards the bones of ancestors on a bark box'],
        ['Mbudye', 'Luba society that keeps history and checks the king'],
        ['Reliquary', 'A container for the remains of holy or important people'],
        ['Why is the byeri easy to carry?', 'The Fang moved often, and the ancestors came along'],
      )],
      precheck: ask('How is a lukasa read?',
        ['A trained person touches the beads and tells the history', 'Touch and speech belong together.'],
        ['Anyone can read it like a printed page', 'It takes years of training.'],
        ['It is hung up and looked at from far away', 'It is about the size of a hand.'],
        ['A machine turns it', 'It is held in the hand.']),
      checkpoints: [
        ask('Why can two people give different readings of the same lukasa?',
          ['The speaker shapes the history for the audience and the event', 'The beads help memory, and they aren’t a fixed text.'],
          ['The beads fall off each year', 'The board is made to last.'],
          ['One of them must be lying', 'More than one reading is normal.'],
          ['It has no meaning', 'It holds kings, places and journeys.']),
        ask('How did the Fang way of life influence the form of the byeri?',
          ['The family moved often, so the shrine had to be portable', 'A figure on a box can be carried.'],
          ['They lived in one stone city, so it was huge', 'The Fang moved, and the figure is small.'],
          ['They had no interest in ancestors', 'The bones of ancestors were at the center.'],
          ['They traded in brass, so it is made of metal', 'It is carved from wood.'])],
      revisit: 'Lukasa: Luba, Mbudye society, beads read by touch, many readings, a check on the king. Byeri: Fang, guards ancestors’ bones on a bark box, baby’s head and adult body, palm oil, portable.',
    },
    {
      id: '6.2c', ced: 'Skills 6.A–6.B', title: 'Attribute an Unknown Work', minutes: 8,
      summary: 'The course links this unit with the attribution essay. You see a work that isn’t in the image set, name the culture or artist, and prove it with features that you can see.',
      body: R`### The task
Free-response question **5** shows a work that you haven't studied. You must:

1. **Attribute** it to a culture, artist, style or type of object.
2. **Justify** this with specific **visual evidence**.
3. **Analyze** what the elements mean or do.

It isn't a guessing game. The unknown work is **related** to one in the image set.

### Signs to look for
| Culture | Look for |
|---|---|
| **Edo (Benin)** | Cast brass, coral collars, a large Oba |
| **Kuba** | Cross-legged king on a base with an emblem |
| **Kongo** | Nails, blades, a medicine box |
| **Mende** | Shiny black helmet, neck rings, tiny mouth |
| **Yoruba, Olowe** | Tall figures, open spaces, a woman behind a king |
| **Bamileke** | Beads, trunk and round ears |
| **Fang** | Big round forehead, strong arms and legs, dark shine |
| **Igbo** | Horns and a knife in the right hand |

### Worked example
${steps({ title: 'Unknown work: a black wooden helmet mask with rings at the neck, lowered eyes and a small mouth.', steps: [
        { title: 'Attribute', body: 'This is a mask of the Sande society of the Mende peoples.' },
        { title: 'First evidence', body: 'It is a helmet that covers the whole head, like the Bundu mask in the image set.' },
        { title: 'Second evidence', body: 'It has the same rings at the neck, the high forehead and the small closed mouth.' },
        { title: 'Analyze', body: 'These features show the ideal woman: wise, calm and careful with words. Girls saw the mask at the end of their initiation.' }],
        answer: 'One clear name, two features that match a known work, and one sentence on meaning.' })}

### Common mistakes
- "It looks African." This is too general. Name a **people**.
- Evidence that can't be **seen**, such as the date or a story. For the justification, point to the object.
- A list of features **without a link** to the known work.`,
      blocks: [sort('Attribute the unknown work', ['Edo', 'Kongo', 'Mende', 'Yoruba', 'Fang'],
        ['A brass head with a high collar of coral beads', 'Edo', 'Compare the Benin plaque.'],
        ['A wooden dog covered with nails', 'Kongo', 'Animals can be power figures too.'],
        ['A shiny black helmet mask with neck rings', 'Mende', 'Compare the Bundu mask.'],
        ['A carved door by Olowe with a king and his wives', 'Yoruba', 'Olowe of Ise worked for Yoruba palaces.'],
        ['A dark wooden head with a big round forehead, made for a bark box', 'Fang', 'Compare the byeri.'],
        ['A brass plaque with warriors of different sizes', 'Edo', 'Material and hierarchy of scale both match.'])],
      precheck: ask('What does the attribution essay ask you to do first?',
        ['Name the culture, artist, style or type of object', 'Then you justify it with visual evidence.'],
        ['Give the price of the work', 'This is never asked.'],
        ['Say whether you like it', 'The essay needs evidence, not taste.'],
        ['Copy the title from the image', 'The work is unknown to you.']),
      checkpoints: [
        ask('Which sentence is the best justification for “Kongo”?',
          ['The figure has nails driven into its body, like the nkisi n’kondi', 'It names a visible feature and a known work.'],
          ['The figure looks very powerful', 'This is too general.'],
          ['The figure was made in the late 1800s', 'You can’t see a date.'],
          ['The figure is African and made of wood', 'This fits many cultures.']),
        ask('An unknown wooden post shows a tall woman behind a small seated king, with deep open spaces. Who made it?',
          ['Olowe of Ise, a Yoruba artist', 'The scale and the open carving match the veranda post.'],
          ['A Kuba court artist', 'An ndop shows a king alone on a base.'],
          ['An Edo brass caster', 'The material is wood.'],
          ['An Asante goldsmith', 'There is no gold here.'])],
      revisit: 'Question 5: attribute, justify, analyze. Name a people or an artist. Give two visible features that match a work in the image set, and say what they mean. “It looks African” earns nothing.',
    },
    {
      id: '6.3', ced: 'THR-1.A.19–20', title: 'Great Zimbabwe and Who Tells the Story', minutes: 7,
      summary: 'Great Zimbabwe was built by ancestors of the Shona. Colonial writers claimed that foreigners built it, and archaeology proved them wrong. The site shows how interpretations depend on evidence and on who is speaking.',
      body: R`### The work
**167. Conical tower and circular wall of Great Zimbabwe.** Shona peoples (Southeastern Zimbabwe). c. 1000–1400 CE. Coursed granite blocks.
- **Zimbabwe** is a Shona word for a house of **stone**. The modern country took its name from the site.
- The walls have **no mortar**. Masons laid the granite in even rows (*coursed*). The outer wall is about **250 meters** long and up to **11 meters** high.
- The walls **don't defend** the place well. They mark off space for important people and show **power and wealth**.
- The **conical tower** is about 9 meters high and **solid**. You can't go in. Many scholars think that it stands for a **grain store**, a sign that the ruler feeds the people. Nobody knows for sure.
- The city was rich in **cattle** and **gold**. It traded with ports such as Kilwa. Archaeologists found Chinese porcelain and Persian pottery there.

### How the story was twisted
| When | What people claimed |
|---|---|
| **1871** | Karl Mauch linked the ruins to the **Queen of Sheba** |
| **1890s** | **Cecil Rhodes** supported ideas of foreign builders |
| **1905–1906** | David Randall-MacIver: the builders were **African** |
| **1929** | Gertrude Caton-Thompson **confirmed** it |

Why did the wrong story last? It was **useful**. If Africans had built nothing, colonial rule looked easier to defend.

### What art historians learn from this
- Interpretations change with **new evidence**, such as excavation and radiocarbon dates.
- Always ask **who** is speaking, **when**, and what they want.
- For much African art, collectors didn't write down the **artist** or the **date**. This shows what *they* cared about. It doesn't show that the communities didn't care.
- Works with a similar look are often put together under **one ethnic name**. Real history was more mixed.

${steps({ title: 'Evaluate this interpretation: “The conical tower stands for a grain store.”', steps: [
        { title: 'What supports it?', body: 'Its shape is like Shona grain stores, and grain was wealth and food for the people.' },
        { title: 'What is uncertain?', body: 'The tower is solid, and no written text from the builders explains it.' },
        { title: 'State it carefully', body: 'The tower probably refers to a grain store, and so to a ruler who provides for the people.' }],
        answer: 'A good interpretation gives evidence and says how sure we can be.' })}`,
      blocks: [timeline('The story of Great Zimbabwe', [1000, 'Shona ancestors begin to live and build at the site', 'c. 1000'], [1400, 'The great building period ends', 'c. 1400'], [1871, 'Karl Mauch links the ruins to the Queen of Sheba'], [1905, 'Randall-MacIver concludes that Africans built it'], [1929, 'Caton-Thompson confirms the African origin'], [1980, 'The new country takes the name Zimbabwe'])],
      precheck: ask('Who built Great Zimbabwe?',
        ['Ancestors of the Shona people', 'Archaeology has proved this.'],
        ['The Phoenicians', 'This was a colonial claim.'],
        ['The Queen of Sheba', 'Karl Mauch claimed this in 1871 without evidence.'],
        ['Portuguese traders', 'They reached the region later.']),
      checkpoints: [
        ask('Why did colonial writers say that foreigners had built Great Zimbabwe?',
          ['It helped them to defend colonial rule', 'They didn’t want to admit that Africans had built a great city.'],
          ['The Shona had told them so', 'Shona people live in the region, and the site is part of their history.'],
          ['They had found Phoenician writing', 'No such evidence exists.'],
          ['The walls are made of marble from Greece', 'They are local granite.']),
        ask('What is the best description of the evidence about the conical tower?',
          ['It is solid, and its exact meaning is uncertain', 'The grain store is a good idea, but not proved.'],
          ['Texts by the builders explain it fully', 'There are no such texts.'],
          ['It was a lookout with stairs inside', 'You can’t enter it.'],
          ['It was a royal tomb full of gold', 'It has no room inside.'])],
      revisit: 'Great Zimbabwe: Shona, c. 1000–1400, coursed granite, no mortar, power more than defense, solid conical tower, cattle and gold. Mauch and Rhodes claimed foreign builders; MacIver and Caton-Thompson proved African origin. Ask who tells the story.',
    },
  ],
};

export default pack;
