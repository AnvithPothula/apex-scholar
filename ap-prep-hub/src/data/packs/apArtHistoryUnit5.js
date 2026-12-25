/**
 * AP Art History Unit 5: Indigenous Americas, 1000 BCE–1980 CE — study pack.
 *
 * Written against the AP Art History CED (V.1, 2020; topics 5.1–5.4, essential
 * knowledge CUL-1.A.23–33, INT-1.A.11–15, MPT-1.A.13–16, PAA-1.A.14–17 and
 * THR-1.A.15–18) and all 14 required works, 153–166, each taught under the
 * topic where the CED suggests it. Titles, dates and media are the CED's.
 * No photographs are embedded (image rights), so each work is described.
 *
 * sunrise-lab is our own; it computes the sun's direction for each site. The
 * textbook map lists no intelligent textbook.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const sun = (preset) => ({ type: 'sim', sim: 'sunrise-lab', props: { preset } });

const pack = {
  slug: 'ap-art-history/unit-5',
  subject: 'AP Art History',
  unit: 'Unit 5: Indigenous Americas, 1000 BCE–1980 CE',
  examWeight: 'about 6% of the multiple-choice section',
  intro:
    'Fourteen required works from the Andes to Canada. Look for what they share, such as ties to nature, spirit helpers and objects made to be used, and for what makes each culture different. ' +
    'Keep the official image set open beside this pack, because it describes the works and doesn’t show them.',
  sections: [
    {
      id: '5.1a',
      ced: 'CUL-1.A.23–24, CUL-1.A.32–33',
      title: 'The Map: Two Categories, Many Cultures',
      minutes: 6,
      summary:
        'Art history divides this unit into Ancient America, made before 1550 south of today’s border between the United States and Mexico, and Native North America, made north of it from ancient times to now. Each area holds many distinct peoples.',
      body: String.raw`### How the unit is organized

| Category | Where and when | Areas |
|---|---|---|
| **Ancient America** | South of today’s U.S.–Mexico border, before 1550 CE | Mesoamerica, Central America, Andean South America |
| **Native North America** | North of the border, ancient times to today | Northwest Coast, Southwest, Plains, Eastern Woodlands and others |

- These traditions grew **independently** of Europe and Asia for thousands of years, until 1492.
- The word **Indigenous** puts First Nations traditions first, ahead of the cultures that arrived later. The peoples themselves had **no single name** for all of them, because they were many nations.

### Ideas that many Native North American groups share
- harmony with nature and closeness to animals
- respect for elders and a strong community
- guidance from dreams and **shamans**, people who cross between the human world and the spirit world
- large rituals, such as the **potlatch** and the **Sun Dance**

### The work
**154. Mesa Verde cliff dwellings.** Montezuma County, Colorado. Ancestral Puebloan (Anasazi). 450–1300 CE. Sandstone.
- Families farmed on the flat top of the mesa for centuries. Around 1190 many moved into **alcoves** in the cliffs and built whole villages there from sandstone blocks, wooden beams and mortar.
- The site shapes the building: the overhanging rock gives **shade in summer** and lets in the **low winter sun**. It also protects from weather and attack.
- Round underground rooms called **kivas** held ceremonies. A small hole in the floor stands for the place where the ancestors came into this world.
- By about 1300 the people had moved away, probably because of drought and conflict. Pueblo peoples today are their descendants.`,
      blocks: [
        sort('Which area is it from?', ['Mesoamerica', 'Andes', 'Native North America'],
          ['Mesa Verde cliff dwellings', 'Native North America', 'It is in Colorado, in the Southwest.'],
          ['Templo Mayor', 'Mesoamerica', 'The Mexica built it where Mexico City stands now.'],
          ['Machu Picchu', 'Andes', 'It is an Inka site in Peru.'],
          ['Yaxchilán', 'Mesoamerica', 'It is a Maya city in Chiapas, Mexico.'],
          ['Transformation mask', 'Native North America', 'It is from the Northwest Coast of Canada.'],
          ['Chavín de Huántar', 'Andes', 'It is in the highlands of Peru.'],
          ['Great Serpent Mound', 'Native North America', 'It is in Ohio, in the Eastern Woodlands.']),
      ],
      precheck: ask('In this course, which works count as “Ancient America”?',
        ['Works made before 1550 CE south of today’s U.S.–Mexico border', 'Mesoamerica and the Andes are its best-known areas.'],
        ['All works made by Native peoples in Canada', 'Those belong to Native North America.'],
        ['Works made after the Spanish arrived', 'The category ends around the time of the conquest.'],
        ['Works made by Europeans in America', 'The unit is about Indigenous art.']),
      checkpoints: [
        ask('How did the physical setting shape the Mesa Verde dwellings?',
          ['An overhanging cliff gave shade in summer, winter sun and protection', 'The builders used the alcove as part of the design.'],
          ['A river let them bring in marble', 'They used local sandstone.'],
          ['The desert coast kept the cloth dry', 'That describes the Andean coast.'],
          ['The flat plain left room for a pyramid', 'The dwellings fill natural alcoves in a cliff.']),
        ask('What was a kiva used for?',
          ['Ceremonies in a round underground room', 'It connects the people with their place of origin.'],
          ['Storing weapons', 'Kivas were ritual and meeting spaces.'],
          ['Watching ball games', 'Ball courts belong to Mesoamerica.'],
          ['Burying a king', 'Mesa Verde has no royal tombs.']),
      ],
      revisit:
        'Ancient America: before 1550, south of the border. Native North America: north of it, until today. Mesa Verde: sandstone homes in cliff alcoves, shade in summer, sun in winter, kivas for ceremonies.',
    },
    {
      id: '5.1b',
      ced: 'CUL-1.A.25–27',
      title: 'Mesoamerica: Rulers, Visions and Yaxchilán',
      minutes: 7,
      summary:
        'Olmec, Maya and Mexica art differ in style but share calendars, stepped pyramids, sites that face mountains and stars, and a love of green materials. Maya art glorifies named rulers and shows their contact with the other world.',
      body: String.raw`### Three cultures to know

| Culture | When | Where |
|---|---|---|
| **Olmec** | first millennium BCE | Gulf Coast |
| **Maya** | peak in the first millennium CE | Yucatán, Guatemala, Belize, Honduras |
| **Mexica (Aztec)** | 1428–1521 CE | central Mexico |

**Shared features:** similar calendars, stepped pyramids, buildings placed in relation to **mountains and the sky**, and high value for green things, such as jadeite and quetzal feathers.

### Figures with a purpose
Mesoamerican art is often **figural**. It shows rulers in detail and names them. It also shows visions and shamans who change form as if they were real events, because to the people they were.

### The work
**155. Yaxchilán.** Chiapas, Mexico. Maya. 725 CE. Limestone (architectural complex).
- A Maya city on a bend of a river. Temples stand on terraces above the main plaza, so rulers looked down on the crowd.
- **Structure 40** and **Structure 33** are tied to the ruler **Bird Jaguar IV**. Each has three doorways. A tall **roof comb**, a stone wall on top of the roof, made such temples visible from far away.
- **Lintel 25, Structure 23.** A **lintel** is the beam over a doorway, so visitors looked up at the carving. Lady **Xook**, the wife of the ruler, has given her own blood by pulling a rope through her tongue. In the smoke she sees a huge **vision serpent**, and a warrior comes out of its mouth.
- The scene says that the royal family can **speak with the ancestors and gods**. The building belonged to Lady Xook, so it also shows the power of a royal woman.
- Hieroglyphs name the people and give the dates.`,
      blocks: [
        sort('Olmec, Maya or Mexica?', ['Olmec', 'Maya', 'Mexica'],
          ['Lintels with hieroglyphs that name rulers', 'Maya', 'Yaxchilán has famous examples.'],
          ['An empire centered on Tenochtitlan', 'Mexica', 'The Mexica led the Aztec empire.'],
          ['The earliest of the three, on the Gulf Coast', 'Olmec', 'It belongs to the first millennium BCE.'],
          ['Fell to the Spanish in 1521', 'Mexica', 'The conquest ended the empire.'],
          ['Peak in the first millennium CE', 'Maya', 'Yaxchilán dates from about 725 CE.']),
      ],
      precheck: ask('Which feature do many Mesoamerican cultures share?',
        ['Stepped pyramids placed in relation to mountains and the sky', 'Buildings connected people with sacred places.'],
        ['Churches with pointed arches', 'These are Gothic and European.'],
        ['Portraits in oil on canvas', 'This technique came with Europeans.'],
        ['A dislike of green stone', 'Green materials were among the most valuable.']),
      checkpoints: [
        ask('What does Lintel 25 show?',
          ['Lady Xook sees a vision serpent after she gives her blood', 'The ritual opens a way to the other world.'],
          ['A farmer harvests maize', 'The scene is a royal ritual.'],
          ['Bird Jaguar IV fights a jaguar', 'His name includes the animal, but this isn’t the scene.'],
          ['A queen receives gifts from Spain', 'It was carved about 800 years before the Spanish came.']),
        ask('Why does it matter that the carving is on a lintel?',
          ['People saw it above them as they entered the building', 'The place makes the royal ritual part of passing through the door.'],
          ['It could be worn in battle', 'It is a limestone beam.'],
          ['It was hidden in a tomb', 'It was over a doorway.'],
          ['It could be sold easily', 'It was part of the building.']),
      ],
      revisit:
        'Olmec first, then Maya, then Mexica. Shared: calendars, stepped pyramids, sacred mountains, green materials. Yaxchilán: rulers above the plaza, roof combs, and Lintel 25, where Lady Xook gives blood and sees a vision serpent.',
    },
    {
      id: '5.1c',
      ced: 'CUL-1.A.28–31',
      title: 'The Andes: Mountains, Reciprocity and Machu Picchu',
      minutes: 8,
      summary:
        'People of the Andes lived between a desert coast, high mountains and rain forest. Their art stresses exchange, balance between unequal pairs, and respect for the earth. The Inka shaped buildings around rock, mountains and sun.',
      body: String.raw`### Three environments side by side

| Environment | What it gave |
|---|---|
| **Desert coast** | cotton, shells, and dry sand that preserved cloth |
| **Andes mountains** | stone, metals, and wool from llamas and alpacas |
| **Amazon rain forest** | bright feathers, animals and plants |

No one place had everything, so people **traded and helped each other**. Ideas grew out of this:
- **Reciprocity:** I give, and you give back.
- **Asymmetrical dualism:** two parts that belong together but aren’t equal, like coast and highland.
- **The group matters more than the individual.** Many works were made by teams, such as the **aclla**, women who wove for the Inka state.
- **The afterlife:** almost all art ended up in graves, and Andean people made the world’s first artificial **mummies**.

**Chavín** (c. 1200–500 BCE) is an early Andean style and **Inka** (1438–1534 CE) the last before the Spanish.

### The work
**161. City of Machu Picchu.** Central highlands, Peru. Inka. c. 1450–1540 CE. Granite (architectural complex).
- A royal estate, probably built for the emperor **Pachakuti**. It was a place for his family and court, with rooms for workers, terraces for crops and channels for water.
- Buildings follow the shape of the ridge. Some walls grow straight out of the living rock, so **nature and architecture join**.
- The finest walls have stones cut to fit **without mortar**. Rougher walls belong to plainer buildings, so the stonework shows rank.
- **The Observatory** has a curved wall around a natural rock. On the **June solstice** the rising sun shines through one window onto the stone.
- **The Intihuatana Stone** is carved from the bedrock. It may have helped to follow the sun, and its shape echoes the mountains behind it.

In the simulation, move through the year at the Observatory. The sun hardly changes its place for about **six weeks** around the solstice. That is why the Inka could watch the “turning” of the sun there.`,
      blocks: [
        sun('observatory'),
        sort('Which Andean idea does it show?', ['Reciprocity', 'Join with nature', 'The afterlife'],
          ['A wall grows out of the natural rock', 'Join with nature', 'The builders didn’t separate the two.'],
          ['Highland families trade wool for coastal cotton', 'Reciprocity', 'Each side gives something the other needs.'],
          ['Fine cloth is placed with the dead', 'The afterlife', 'Graves held most Andean art.'],
          ['The state feeds workers, and they build its roads', 'Reciprocity', 'Work and food go both ways.'],
          ['A carved stone repeats the line of a mountain', 'Join with nature', 'The Intihuatana Stone does this.'],
          ['Bodies are preserved as mummies', 'The afterlife', 'The dead stayed part of the community.']),
      ],
      precheck: ask('Why was trade so important in the Andes?',
        ['Coast, mountains and rain forest each had different resources', 'No single region had everything it needed.'],
        ['The land was flat and easy to cross', 'The Andes are steep.'],
        ['The Inka bought goods from Rome', 'The Americas developed independently.'],
        ['There was no food in the mountains', 'People farmed the highlands with terraces.']),
      checkpoints: [
        ask('What is the best evidence that the Inka linked architecture and nature at Machu Picchu?',
          ['Walls grow out of the bedrock, and a window catches the June solstice sunrise', 'Both facts can be seen at the site.'],
          ['It is far from a city', 'Distance alone doesn’t show a design idea.'],
          ['It was built for an emperor', 'This is about the patron.'],
          ['It is popular with tourists', 'This is about today.']),
        ask('What does “asymmetrical dualism” mean?',
          ['Two parts belong together but aren’t equal', 'Coast and highland are an example.'],
          ['Both halves of a building are identical', 'That would be symmetry.'],
          ['Two rulers share one throne', 'The idea is about balance in the world and in art.'],
          ['Every work must have two artists', 'Many works were made by larger groups.']),
      ],
      revisit:
        'Coast, mountains, forest: people had to exchange, so reciprocity shaped art. Machu Picchu: royal estate, granite without mortar, walls from living rock, June solstice window, Intihuatana Stone.',
    },
    {
      id: '5.1d',
      ced: 'INT-1.A.11–15',
      title: 'Contact, Survival and Change',
      minutes: 8,
      summary:
        'Disease, war and colonization killed up to 90% of Native Americans, but their cultures continue. Artists adopted beads, cloth and horses and made them their own. No single, unchanging “authentic” Native art exists.',
      body: String.raw`### Influence runs both ways
- **Mesoamerica to the world:** chocolate, vanilla, tomatoes, avocados, maize and rubber. Aztec art sent to Charles V impressed the German artist **Albrecht Dürer**. Later, **Diego Rivera** painted the Mexica past, and Frank Lloyd Wright studied Mesoamerican buildings.
- **The Andes:** Quechua, the language of the Inka, still has eight to ten million speakers. Paul Gauguin found ideas in old Peruvian pottery.
- **Europe to Native America:** glass beads, machine-made cloth, ribbon and the **horse**. After centuries they are now **traditional** too.

### The works
**163. Bandolier bag.** Lenape (Delaware tribe, Eastern Woodlands). c. 1850 CE. Beadwork on leather.
- The shape comes from the **ammunition bags** of European soldiers. It hangs from a wide strap across the chest.
- **Tiny glass beads and silk ribbon** came through trade. The bold patterns are Native. Older work used porcupine quills.
- The U.S. government had forced the Lenape far from their homeland. Groups met on the move and shared designs, so the bag shows **survival and new contacts**.
- People wore it for display and as a sign of identity. Many bags hold very little.

**165. Painted elk hide.** Attributed to Cotsiogo (Cadzi Cody), Eastern Shoshone, Wind River Reservation, Wyoming. c. 1890–1900 CE. Painted elk hide.
- Men on horses hunt bison, and women prepare the meat. In the middle, people dance around a pole.
- By 1900 the bison were almost gone and the Shoshone lived on a **reservation**. The painting looks back at an earlier life.
- Hide painting is an old tradition of the Plains, where men recorded their deeds. Cotsiogo made this one to **sell to visitors**, so the audience had changed.
- The dance mixes the sacred **Sun Dance**, which the government had banned, with the Wolf Dance, which was allowed.`,
      blocks: [
        sort('Continuity or change?', ['Continuity', 'Change'],
          ['Cotsiogo paints on an animal hide', 'Continuity', 'Plains artists had done this for generations.'],
          ['Cotsiogo sells his work to tourists', 'Change', 'Earlier hides were for the artist’s own people.'],
          ['The bandolier bag uses glass beads from Europe', 'Change', 'The material came through trade.'],
          ['Its patterns follow Native design', 'Continuity', 'Old ideas appear in a new material.'],
          ['Horses fill the hunting scenes', 'Change', 'The Spanish brought horses.'],
          ['The painting honors bison and dance', 'Continuity', 'Both were at the heart of Plains life.']),
      ],
      precheck: ask('Which statement about Native American art fits the course?',
        ['What counts as traditional keeps changing', 'Beads and ribbon were once foreign and are now traditional.'],
        ['It ended in 1492', 'It continues today.'],
        ['Real Native art never uses trade goods', 'Trade materials are part of many great works.'],
        ['It has one style everywhere', 'Styles differ by region and nation.']),
      checkpoints: [
        ask('How does the bandolier bag show the meeting of cultures?',
          ['A European bag shape and glass beads carry Native designs', 'The Lenape made new materials their own.'],
          ['A European artist made it for a king', 'It is Lenape work.'],
          ['It copies a Mexica temple', 'The Lenape lived far from Mexico.'],
          ['It has no foreign materials', 'The beads and ribbon came through trade.']),
        ask('Why did Cotsiogo paint a bison hunt around 1900?',
          ['To recall an earlier life and to sell the hide to visitors', 'The bison were nearly gone, and tourists liked such scenes.'],
          ['To plan a hunt for the next day', 'Few bison were left, and the Shoshone lived on a reservation.'],
          ['To decorate a church in Spain', 'It was made in Wyoming for sale.'],
          ['To teach the Mexica to ride', 'The Mexica empire fell in 1521.']),
      ],
      revisit:
        'Contact brought disaster and also new materials. Bandolier bag: European shape, trade beads, Native design, forced moves. Elk hide: old technique, new buyers, a remembered hunt, Sun Dance mixed with Wolf Dance.',
    },
    {
      id: '5.2a',
      ced: 'MPT-1.A.13–14',
      title: 'Precious Materials: Feathers, Cloth and Metal',
      minutes: 8,
      summary:
        'In the Americas, gold wasn’t the top material. Feathers, fine cloth and green stone ranked higher, because they were rare, came from living things or needed many skilled people.',
      body: String.raw`### The Andean ranking of materials

| Level | Materials |
|---|---|
| **Top** | feathers, textiles, green stone |
| **Middle** | metal, bone, obsidian, stone |
| **Lower** | ceramics, wood |

A material ranked high if it was **hard to get** or needed **many people working together**. This surprises students who expect gold at the top.

Across the Indigenous Americas, artists also valued:
- media from animals: feathers, bone, hide
- trade materials: turquoise, jadeite, shells
- the **essence** of a subject more than its exact appearance
- objects that are beautiful **and** useful

### The works
**158. Ruler’s feather headdress (probably of Motecuhzoma II).** Mexica (Aztec). 1428–1520 CE. Feathers (quetzal and cotinga) and gold.
- Hundreds of long green tail feathers of the male **quetzal** form a half circle. Each bird has only a few, and they came from far away as **tribute** or trade. So the object shows the size of the empire.
- Specialists called **amanteca** made such featherwork. The feathers shine and move as the wearer walks.
- It has been in Vienna for centuries. No proof shows that Motecuhzoma wore it, so the title says “probably.”

**162. All-T’oqapu tunic.** Inka. 1450–1540 CE. Camelid fiber and cotton.
- The whole surface is covered with small squares called **t’oqapu**, each with its own pattern. A normal person of rank wore only a few.
- One pattern looks like the checkerboard tunic of Inka **soldiers**. Wearing all of the patterns may say: *I rule over all of these peoples.*
- **Aclla** wove it so finely that both sides look finished. Such cloth was a gift from the ruler, and it could be more valuable than gold.

**160. Maize cobs.** Inka. c. 1440–1533 CE. Sheet metal/repoussé, metal alloys.
- Life-size corn, made with **repoussé**: the artist hammers thin metal from the back.
- Silver-colored leaves and golden kernels copy ripe corn. Spanish writers described a garden of gold and silver plants at the main temple in Cusco. The metal corn may have asked the gods for a **good harvest**.
- The Spanish melted down most Inka metalwork, so few pieces survive.`,
      blocks: [
        sort('Where does it rank in the Andes?', ['Top', 'Middle', 'Lower'],
          ['Fine cloth of alpaca wool', 'Top', 'It took many skilled hands.'],
          ['A gold ornament', 'Middle', 'Metal ranked below cloth and feathers.'],
          ['A clay bowl', 'Lower', 'Clay is easy to find and to shape.'],
          ['Feathers from the rain forest', 'Top', 'They had to be traded over the mountains.'],
          ['An obsidian blade', 'Middle', 'Obsidian and stone are in the middle.'],
          ['A wooden cup', 'Lower', 'Wood is at the lower end.']),
        sort('Which work is it?', ['Headdress', 'Tunic', 'Maize cobs'],
          ['Hammered from behind', 'Maize cobs', 'This is repoussé.'],
          ['Made by amanteca', 'Headdress', 'They were Mexica feather workers.'],
          ['One square looks like an army uniform', 'Tunic', 'It has a small black and white checkerboard.'],
          ['Shows control of faraway birds', 'Headdress', 'Quetzal feathers came as tribute or trade.'],
          ['Asks for a good harvest', 'Maize cobs', 'Corn was food and an offering.']),
      ],
      precheck: ask('Which material ranked highest in the ancient Andes?',
        ['Fine textiles', 'Cloth, feathers and green stone were at the top.'],
        ['Gold', 'Metal was in the middle.'],
        ['Clay', 'Ceramics were at the lower end.'],
        ['Wood', 'Wood was at the lower end.']),
      checkpoints: [
        ask('How does the material of the feather headdress show power?',
          ['Rare feathers had to come from distant lands', 'The object shows how far the empire could reach.'],
          ['Feathers were cheap and easy to replace', 'Each male quetzal has only a few long ones.'],
          ['Gold covers the whole surface', 'Feathers do. The gold is only a part.'],
          ['It protects the head in battle', 'Its job is display.']),
        ask('What might it mean that the tunic has so many t’oqapu?',
          ['The wearer claims power over many groups', 'A ruler could wear all the patterns.'],
          ['The weaver couldn’t choose one', 'The design is planned and very skilled.'],
          ['The tunic was made for a child', 'The number of patterns is about rank.'],
          ['It was a map of Europe', 'The squares are Andean patterns, not places.']),
      ],
      revisit:
        'Feathers, cloth, green stone at the top; metal in the middle; clay and wood lower. Headdress: quetzal, tribute, amanteca. Tunic: t’oqapu, aclla, rule over all. Maize cobs: repoussé, harvest, temple garden.',
    },
    {
      id: '5.2b',
      ced: 'MPT-1.A.15',
      title: 'Building in Stone: Cusco and the Pyramids',
      minutes: 7,
      summary:
        'Inka masons fitted huge stones without mortar, so tightly that the walls survived earthquakes. In Mesoamerica, builders covered old pyramids with larger ones. In both, stone made the power of the state visible.',
      body: String.raw`### Mesoamerican building
- Pyramids began as **earthworks**, became **nine-level** structures with one temple, and later had **twin temples** on top.
- Builders enlarged a sacred site again and again. An older temple often sits **inside** the newer one.
- The basic system was stone **post and lintel**, often covered with relief carving and **bright paint**. Big plazas in front held the crowds.

### Inka building
- **Ashlar masonry:** stones are cut to fit each other exactly, with **no mortar**.
- Doors and niches are **trapezoids**, wider at the bottom, and walls lean slightly inward. In an earthquake the stones move and then settle back.

### The work
**159. City of Cusco, including Qorikancha (Inka main temple), Santo Domingo (Spanish colonial convent), and Walls at Saqsa Waman (Sacsayhuaman).** Central highlands, Peru. Inka. c. 1440 CE; convent added 1550–1650 CE. Andesite.
- **The plan.** Cusco was the center of the empire and its four quarters. Many people see the shape of a **puma** in its plan, with Saqsa Waman as the head.
- **Qorikancha** (“golden enclosure”) was the main temple, dedicated to the sun. Sheets of **gold** covered its walls, and the Spanish took them.
- **Santo Domingo.** The Spanish built a convent right on top of the temple. It says that a new religion has won. The curved Inka wall below still stands, although earthquakes damaged the convent.
- **Saqsa Waman.** Zigzag walls above the city use stones that weigh many tons. Thousands of workers cut and moved them as their **labor tax** to the state.`,
      blocks: [
        sort('Inka or Mesoamerican?', ['Inka', 'Mesoamerican'],
          ['Stones fitted without mortar', 'Inka', 'This is ashlar masonry.'],
          ['Twin temples on top of a pyramid', 'Mesoamerican', 'The Templo Mayor has them.'],
          ['Trapezoid doors and niches', 'Inka', 'The shape is typical of Inka buildings.'],
          ['A new pyramid built over an old one', 'Mesoamerican', 'Sites grew in layers.'],
          ['Zigzag walls above a capital city', 'Inka', 'This is Saqsa Waman.'],
          ['A roof comb on a temple', 'Mesoamerican', 'Maya temples have them.']),
      ],
      precheck: ask('How did Inka builders hold the stones of their finest walls together?',
        ['They cut them to fit exactly', 'Ashlar masonry needs no mortar.'],
        ['They used concrete', 'Concrete is Roman and modern.'],
        ['They tied them with rope', 'Weight and exact edges hold the stones.'],
        ['They used iron nails', 'The Inka didn’t work iron.']),
      checkpoints: [
        ask('What message did the Spanish send by building Santo Domingo on Qorikancha?',
          ['Their religion and rule had replaced the Inka ones', 'The place itself was the message.'],
          ['They respected the sun god', 'They took the gold and covered the temple.'],
          ['They had run out of land', 'The choice of a sacred site was deliberate.'],
          ['They wanted to copy the pyramid', 'Qorikancha isn’t a pyramid.']),
        ask('Which feature helps Inka walls survive earthquakes?',
          ['Fitted stones and walls that lean slightly inward', 'The stones can shift and settle back.'],
          ['Thick layers of mortar', 'There is none.'],
          ['Wooden frames', 'The walls are solid stone.'],
          ['Flying buttresses', 'These hold up Gothic churches.']),
      ],
      revisit:
        'Inka: fitted stones, no mortar, trapezoids, labor tax. Cusco: puma plan, gold Qorikancha, Santo Domingo on top, zigzag Saqsa Waman. Mesoamerica: layers of pyramids, twin temples, painted relief, plazas.',
    },
    {
      id: '5.2c',
      ced: 'MPT-1.A.16',
      title: 'Clay, Fire and Unknown Works',
      minutes: 8,
      summary:
        'Maria and Julian Martínez brought back an old way of making black pottery and made it modern. The same careful look at material, technique and form lets you attribute a work you have never seen.',
      body: String.raw`### Native North American media
Earthworks, stone and **adobe** buildings, wood and bone carving, weaving and basketry, hide painting, ceramics, **quillwork** and beadwork, and more recently paint on canvas. Look for geometric patterns, animals and figures from myths.

### The work
**166. Black-on-black ceramic vessel.** Maria Martínez and Julian Martínez, Tewa, Puebloan, San Ildefonso Pueblo, New Mexico. c. mid-20th century CE. Blackware ceramic.

How it was made:
1. **Coil.** Maria built the pot by hand from ropes of clay, **without a wheel**.
2. **Polish.** She rubbed the surface with a smooth stone until it shone.
3. **Paint.** Julian painted the design with a thin mix of clay and water. These parts stay **matte** (not shiny).
4. **Fire.** They covered the fire with animal dung. The smoke had no way out, and the clay turned **black**.

- The design is **shiny black against matte black**, so you see it only by the light on the surface.
- Archaeologists showed the couple pieces of ancient black pottery and asked if they could make it. The result is a **revival**, and also something new, with bold shapes that suited modern taste.
- Collectors wanted the pots, and Maria **signed** them. The work brought income to the pueblo, and she taught others.

### Attribute an unknown work
Name the culture, then prove it with **what you can see**.

${steps({
        title: 'An unknown bowl: hand-coiled, polished black, with a matte black feathered snake. Who made it?',
        steps: [
          { title: 'Describe', body: 'It is a ceramic vessel. The background shines, and the design is matte. Both are black.' },
          { title: 'Attribute', body: 'It is probably Puebloan, by Maria and Julian Martínez or their followers.' },
          { title: 'Justify with technique', body: 'The contrast of polished and matte black matches the black-on-black vessel in the image set.' },
          { title: 'Justify with subject', body: 'Animals such as snakes and abstract patterns are common in Puebloan art.' },
        ],
        answer: 'The attribution rests on two features you can point to. “It looks Native American” would earn nothing.',
      })}`,
      blocks: [
        sort('Attribute the unknown work', ['Maya', 'Inka', 'Northwest Coast', 'Puebloan'],
          ['A carved lintel with glyphs and a ruler in a feather headdress', 'Maya', 'Yaxchilán’s lintels combine text and royal figures.'],
          ['A tunic covered with small geometric squares', 'Inka', 'Compare the All-T’oqapu tunic.'],
          ['A painted wooden bird mask that opens with strings', 'Northwest Coast', 'Compare the transformation mask.'],
          ['A polished black pot with matte black designs', 'Puebloan', 'Compare the black-on-black vessel.'],
          ['A wall of fitted stones with a trapezoid niche', 'Inka', 'This is Inka masonry.'],
          ['A bowl built from coils of clay, made in New Mexico', 'Puebloan', 'Coiling without a wheel is the Pueblo method.']),
      ],
      precheck: ask('Why is the Martínez vessel black?',
        ['Smoke was trapped around it during firing', 'Without fresh air, the clay turns black.'],
        ['It was painted with oil', 'The color comes from the fire.'],
        ['It was carved from obsidian', 'It is clay.'],
        ['It was burned by accident', 'The method was planned and repeated.']),
      checkpoints: [
        ask('How does the vessel show both continuity and change?',
          ['It revives an ancient technique for modern collectors', 'The method is old, but the audience and the signature are new.'],
          ['It was made on a wheel like Greek pots', 'It was built by hand from coils.'],
          ['It copies European porcelain', 'Its model is ancient Pueblo pottery.'],
          ['It hides the names of its makers', 'Maria signed her work.']),
        ask('Which sentence best justifies an attribution?',
          ['The polished surface with matte designs matches the Martínez vessel', 'It names a visible feature and compares it with a known work.'],
          ['It is very beautiful', 'This is an opinion.'],
          ['It feels old and spiritual', 'This isn’t specific or visible.'],
          ['Museums own many pots like it', 'This isn’t evidence from the work.']),
      ],
      revisit:
        'Coil, polish, paint, smother the fire: shiny black and matte black. Maria shaped, Julian painted. A revival that became modern. For an unknown work, name a culture and prove it with two visible features.',
    },
    {
      id: '5.3a',
      ced: 'PAA-1.A.14–16',
      title: 'Templo Mayor: Art for Gods, Rulers and Crowds',
      minutes: 8,
      summary:
        'The main temple of Tenochtitlan was the center of the Mexica world. Its two shrines, its sculptures and its buried offerings worked together to act out a myth of victory in front of a large audience.',
      body: String.raw`### Art with life force
- What we call art was thought to **hold and pass on life force**. It wasn’t only a picture of something.
- Most works came from **workshops** of skilled specialists. Among the Maya, some artists were sons of royal families and signed their work.
- **Patrons:** mostly rulers. **Audiences:** crowds in the plaza, a few priests in the small temple on top, and the **gods and the dead**, who received buried offerings.

### The work
**157. Templo Mayor (Main Temple).** Tenochtitlan (modern Mexico City, Mexico). Mexica (Aztec). 1375–1520 CE. Stone (temple); volcanic stone (The Coyolxauhqui Stone); jadeite (Olmec-style mask); basalt (Calendar Stone).
- **Two temples, two gods.** One side belonged to **Tlaloc**, god of rain, and the other to **Huitzilopochtli**, god of the sun and war. Farming and war fed the empire.
- It was rebuilt and enlarged about seven times, and each ruler made it bigger.
- **The Coyolxauhqui Stone** lay at the foot of the stairs on Huitzilopochtli’s side. In the myth, he defeats his sister Coyolxauhqui and throws her down a mountain. The carving shows her body in pieces. Prisoners killed at the top fell to the same place, so the temple **became the mountain** and repeated the story.
- **The Calendar Stone** has a face in the center, with signs of four earlier worlds around it and rings of days. It presents time as cycles that need offerings to go on.
- **The Olmec-style mask** was already very old when the Mexica buried it here. They collected it to connect themselves with a great past.

In the simulation, look at the temple from the plaza. Around the **equinox**, the sun stands between the two shrines. This lasts only about a week, because the sun’s position changes fastest at that time of year.`,
      blocks: [
        sun('templo'),
        sort('Which part of the Templo Mayor is it?', ['Temple', 'Coyolxauhqui Stone', 'Calendar Stone', 'Olmec-style mask'],
          ['A defeated goddess at the foot of the stairs', 'Coyolxauhqui Stone', 'She was thrown down the mountain in the myth.'],
          ['Two shrines, for rain and for war', 'Temple', 'Tlaloc and Huitzilopochtli shared the top.'],
          ['Signs of four earlier worlds', 'Calendar Stone', 'They surround the face in the center.'],
          ['Jadeite from a much older culture', 'Olmec-style mask', 'It was buried as an offering.'],
          ['Enlarged about seven times', 'Temple', 'Each ruler added to it.']),
      ],
      precheck: ask('Who were the gods of the two shrines on the Templo Mayor?',
        ['A god of rain and a god of the sun and war', 'Tlaloc and Huitzilopochtli stand for farming and conquest.'],
        ['A god of the sea and a god of wine', 'These would be Greek gods.'],
        ['The emperor and his wife', 'The shrines were for gods.'],
        ['Two forms of the same god', 'They are different gods.']),
      checkpoints: [
        ask('How does the Coyolxauhqui Stone’s location add to its meaning?',
          ['At the foot of the stairs, it makes the temple into the mountain of the myth', 'Victims fell where the goddess fell.'],
          ['High on the roof, it scared away birds', 'It lay on the ground at the bottom.'],
          ['In a palace garden, it was only decoration', 'It was part of the ritual.'],
          ['In a market, it showed prices', 'It has a mythical subject.']),
        ask('Why might the Mexica bury an old Olmec-style mask in their temple?',
          ['To connect their empire with a respected ancient culture', 'Old objects gave them a link to the past.'],
          ['To hide it from the Spanish', 'It was buried before the Spanish came.'],
          ['Because jadeite was worthless', 'Green stone was among the most valued materials.'],
          ['To show that they had defeated the Olmec', 'The Olmec had been gone for many centuries.']),
      ],
      revisit:
        'Twin shrines: Tlaloc (rain) and Huitzilopochtli (sun, war). Coyolxauhqui at the bottom acts out the myth. Calendar Stone: cycles of time. Olmec-style mask: a link to the past. Audiences: crowds, priests, gods.',
    },
    {
      id: '5.3b',
      ced: 'PAA-1.A.17',
      title: 'Transformation Mask: Art That Performs',
      minutes: 7,
      summary:
        'Many Native American works are meant to be worn, carried or used. The more active the object is, the more power it has. A transformation mask is complete only when a dancer opens it in front of the community.',
      body: String.raw`### Use comes first
- Many works are **ritual objects** for ceremonies in front of a large group. An object is thought to hold more power when it **moves and acts**.
- Artists learned as **apprentices** or in workshops. Work was sometimes divided by gender, with men carving and women weaving.
- **Patrons** could be a chief, an elder or a family member. The **audience** was usually the whole group, but some objects could be seen only by certain people.

### The work
**164. Transformation mask.** Kwakwaka’wakw, Northwest coast of Canada. Late 19th century CE. Wood, paint, and string.
- Closed, it shows an **animal**, such as a bird. The dancer pulls the **strings**, the sides open, and a second face appears, often a **human ancestor**.
- The dancer wore it by firelight with a cloak of bark. In the moving light the change seemed real: the line between **human, animal and spirit** disappeared.
- The place was often a **potlatch**, a ceremony where a family showed its rights and history and **gave away** wealth. The mask belonged to a family, and only its members could use the story.
- Look for the **formline** style: thick black curving lines, ovals and U-shapes in black, red and other strong colors.
- Canada **banned** the potlatch from 1885 to 1951 and took many masks. Some have been returned.

### Purpose, then form

| Purpose | Decision by the artist |
|---|---|
| Show a change of being | hinges and strings |
| Be seen in a dark house | large shapes, strong color |
| Prove a family’s rights | the animals of its own history |

A mask in a glass case is still. Museums now often add film or invite dancers, because without movement half of the work is missing.`,
      blocks: [
        sort('Purpose, audience or patron?', ['Purpose', 'Audience', 'Patron'],
          ['To show a being change its form', 'Purpose', 'This is why the mask opens.'],
          ['Guests who watch the dance', 'Audience', 'They witness the family’s rights.'],
          ['The family that orders the mask', 'Patron', 'It pays the carver and owns the story.'],
          ['To prove a family’s history and rank', 'Purpose', 'A potlatch makes these public.'],
          ['A ruler who has a temple enlarged', 'Patron', 'Mexica rulers did this at the Templo Mayor.'],
          ['The dead, who receive buried gifts', 'Audience', 'Some audiences were supernatural.']),
      ],
      precheck: ask('When is a transformation mask “complete”?',
        ['When a dancer moves and opens it in a ceremony', 'The change is the main point of the work.'],
        ['When it hangs on a wall', 'It was made for performance.'],
        ['When it is buried with a king', 'It belonged to living families.'],
        ['When it is painted by a second artist', 'The paint is only one part.']),
      checkpoints: [
        ask('How does the form of the mask serve its purpose?',
          ['Hinges and strings let one face turn into another', 'The dancer can show the change in front of everyone.'],
          ['Heavy stone keeps it still', 'It is wood and it moves.'],
          ['Tiny details reward close reading', 'People saw it from a distance in a dark house.'],
          ['Its plain surface hides the family’s name', 'The animals tell of the family’s history.']),
        ask('What was a potlatch?',
          ['A ceremony where a family showed its rank and gave away wealth', 'Guests became witnesses.'],
          ['A market where masks were sold', 'Goods were given, not sold.'],
          ['A hunt for bison', 'Bison hunting belongs to the Plains.'],
          ['A Spanish church service', 'It is an Indigenous ceremony, which Canada banned until 1951.']),
      ],
      revisit:
        'Objects act and hold power. Transformation mask: Kwakwaka’wakw, wood with strings, animal outside, human inside, firelight, potlatch, formline style. Banned from 1885 to 1951. Purpose explains the form.',
    },
    {
      id: '5.4',
      ced: 'THR-1.A.15–18',
      title: 'How Do We Know? Theories and Evidence',
      minutes: 10,
      summary:
        'We study these works through excavation, Spanish reports, Maya and Mexica writing, living traditions and sciences such as astronomy. Each source has limits, and new evidence can change a date or a meaning.',
      body: String.raw`### Sources and their limits

| Source | Watch out for |
|---|---|
| **Excavation** | Most objects were looted, so their place is lost |
| **Spanish chronicles** | Written by invaders and priests |
| **Maya and Mexica glyphs** | They record what rulers wanted |
| **Ethnographic analogy** | It uses today’s practices to explain the past, but cultures change |
| **Tribal history, interviews** | They were often ignored, and they may disagree with museum records |
| **Astronomy, botany, zoology** | A match can be a coincidence |

### The works
**153. Chavín de Huántar.** Northern highlands, Peru. Chavín. 900–200 BCE. Stone (architectural complex); granite (Lanzón and sculpture); hammered gold alloy (jewelry).
- A temple that **pilgrims** visited. Inside are dark, narrow passages, and at a crossing stands the **Lanzón**, a granite blade about 15 feet high.
- It is carved as a being with fangs, claws and snakes for hair. In **contour rivalry**, one line belongs to two images, so the picture is hard to read. Perhaps only trained priests could explain it.
- **Interpretation:** the dark, the echoes and the confusing image helped visitors to feel a change of mind, as a shaman does. The evidence is the **building, the sound and the form**, because Chavín left no writing.
- The **gold nose ornament** has two snake heads. Worn in the nose, it changed a person’s face, as if they were becoming another being.

**156. Great Serpent Mound.** Adams County, southern Ohio. Mississippian (Eastern Woodlands). c. 1070 CE. Earthwork/effigy mound.
- A snake of earth more than 1,300 feet long, with a coiled tail and an oval at its head. An **effigy mound** has the shape of an animal. There are no graves inside.
- **When?** Charcoal tested in the 1990s gave a date around **1070**, and the exam uses it. Tests published in 2014 gave a date around **300 BCE**. Later people may have repaired an older mound.
- **Why?** The head points roughly to the **sunset of the June solstice**. Some see a calendar, and others see a coincidence. Test it in the simulation.

### Write it for the exam
Free-response question 4 asks you to explain how **context** influenced a work, and how an interpretation comes from the evidence.

${steps({
        title: 'Claim: the Lanzón was made for a small, trained audience. Build the paragraph.',
        steps: [
          { title: 'Claim', body: 'The Lanzón at Chavín de Huántar was probably meant for priests and a few visitors, not for a crowd.' },
          { title: 'Evidence from place', body: 'It stands in a dark, narrow passage inside the temple, where only a few people fit.' },
          { title: 'Evidence from form', body: 'Contour rivalry makes the image hard to read without help.' },
          { title: 'Explain', body: 'Because the place limits who can see it and the form needs an expert, the work gives power to the priests who control and explain it.' },
        ],
        answer: 'Place and form are both visible evidence. “Probably” is honest, because Chavín has no written sources.',
      })}`,
      blocks: [
        sun('serpent'),
        sort('Which kind of evidence is it?', ['Excavation', 'Writing', 'Living tradition', 'Science'],
          ['Charcoal from a mound is dated in a laboratory', 'Science', 'Radiocarbon measures its age.'],
          ['Workers uncover a stone disk under Mexico City', 'Excavation', 'The Coyolxauhqui Stone was found this way in 1978.'],
          ['Glyphs name Lady Xook', 'Writing', 'Maya texts give names and dates.'],
          ['Pueblo people today explain a kiva', 'Living tradition', 'This is ethnographic analogy.'],
          ['A Spanish friar describes a garden of gold', 'Writing', 'Use such reports with care.'],
          ['A computer shows where the sun rose', 'Science', 'Astronomy tests an alignment.']),
        timeline('The unit in order', [
          [-900, 'Work begins at Chavín de Huántar', 'c. 900 BCE'],
          [725, 'Lintel 25 is carved at Yaxchilán', 'c. 725 CE'],
          [1070, 'Great Serpent Mound, by the exam’s date', 'c. 1070'],
          [1375, 'The Mexica start the Templo Mayor', 'c. 1375'],
          [1450, 'The Inka build Machu Picchu', 'c. 1450'],
          [1550, 'The Spanish build over Qorikancha', 'from 1550'],
          [1850, 'A Lenape artist beads a bandolier bag', 'c. 1850'],
          [1950, 'Maria and Julian Martínez’s black-on-black vessel', 'mid-20th century'],
        ]),
      ],
      precheck: ask('What is ethnographic analogy?',
        ['Using present traditions to help explain older works', 'It works because some practices and beliefs continue.'],
        ['Copying an artwork by hand', 'It is a way to interpret, not to copy.'],
        ['Dating wood by its rings', 'That is dendrochronology.'],
        ['Reading Spanish letters', 'These are written sources.']),
      checkpoints: [
        ask('Why do scholars disagree about Great Serpent Mound?',
          ['Different tests gave dates more than a thousand years apart', 'One points to about 1070 CE and another to about 300 BCE.'],
          ['Nobody has ever seen it from above', 'It has been mapped and photographed many times.'],
          ['Its builders left two books about it', 'They left no writing.'],
          ['It is hidden under a city', 'It can be visited in Ohio.']),
        ask('Which evidence best supports the idea that Chavín was meant to change how visitors felt?',
          ['Dark passages, echoes and an image that is hard to read', 'Place, sound and form all point to a planned experience.'],
          ['A text by the builders explains it', 'Chavín left no writing.'],
          ['The Inka said so in 1500', 'The Inka came about 1,600 years after the site’s end.'],
          ['The site has many tourists', 'Modern visitors don’t show the original purpose.']),
      ],
      revisit:
        'Sources: excavation, chronicles, glyphs, living tradition, science, each with limits. Chavín: dark passages, Lanzón, contour rivalry, nose ornament. Serpent Mound: date and sunset are both debated. Say “probably” and show evidence.',
    },
  ],
};

export default pack;
