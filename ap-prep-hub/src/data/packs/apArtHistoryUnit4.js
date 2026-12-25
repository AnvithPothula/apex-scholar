/**
 * AP Art History Unit 4: Later Europe and Americas, 1750–1980 CE — study pack.
 *
 * Written against the AP Art History CED (V.1, 2020; topics 4.1–4.4, essential
 * knowledge CUL-1.A.19–22, INT-1.A.9–10, PAA-1.A.9–13, MPT-1.A.11–12 and the
 * THR-1 statement in 4.4) and all 54 required works, 99–152, each taught under
 * the topic where the CED suggests it. Titles, dates and media are the CED's.
 * No photographs are embedded (image rights), so each work is described.
 *
 * skyscraper-lab is our own; its wall rule is a line through the Monadnock
 * Building's published wall thicknesses. The textbook map lists no intelligent
 * textbook.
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
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-art-history/unit-4',
  subject: 'AP Art History',
  unit: 'Unit 4: Later Europe and Americas, 1750–1980 CE',
  examWeight: 'about 21% of the multiple-choice section',
  intro:
    'Fifty-four required works, from powdered wigs to a spiral of rocks in a salt lake. Styles change fast here, so learn what each “ism” was reacting to. ' +
    'Keep the official image set open beside this pack, because it describes the works and doesn’t show them.',
  sections: [
    {
      id: '4.1a',
      ced: 'CUL-1.A.19–20',
      title: 'The Enlightenment and the Rococo',
      minutes: 7,
      summary:
        'The Enlightenment trusted reason, science and evidence. Portraits and scenes of learning show that faith in knowledge, while Rococo painting shows the playful world of the French nobility.',
      body: String.raw`### Two moods of the 1700s
- **Enlightenment:** knowledge comes from **reason and evidence**. This idea led to revolutions and to talk of human rights.
- **Rococo:** light colors, curving lines and games of love, made for the **aristocracy**.

### The works
**99. Portrait of Sor Juana Inés de la Cruz.** Miguel Cabrera. c. 1750 CE. Oil on canvas.
- Sor Juana was a nun, poet and scholar in **New Spain** (Mexico). She defended the right of women to study. She died in 1695, so this is a memory of a famous mind.
- She sits at a desk in front of a **library**. Portraits of learned **men** looked like this. The rosary and nun’s habit show her faith, and the books show her intellect.

**100. A Philosopher Giving a Lecture on the Orrery.** Joseph Wright of Derby. c. 1763–1765 CE. Oil on canvas.
- An **orrery** is a moving model of the solar system. A lamp takes the place of the sun and lights the faces of the men, women and children around it.
- Strong light and dark was the style of **religious** painting. Here the light comes from **science**.

**101. The Swing.** Jean-Honoré Fragonard. 1767 CE. Oil on canvas.
- A young woman in pink flies on a swing and kicks off her shoe. A young man hides in the bushes below her, while an older man pushes the swing and doesn’t see him.
- A statue of **Cupid** holds a finger to his lips. The secret is safe, and the viewer is in on it.
- Loose brushwork and pastel colors make it a model of the **Rococo**. Enlightenment critics thought this kind of art was empty.`,
      blocks: [
        sort('Enlightenment or Rococo?', ['Enlightenment', 'Rococo'],
          ['A lamp stands in for the sun in a lesson', 'Enlightenment', 'Science gives the light.'],
          ['Pastel colors and a secret lover', 'Rococo', 'This is The Swing.'],
          ['A scholar with a wall of books', 'Enlightenment', 'It honors learning.'],
          ['Pleasure and games for the nobility', 'Rococo', 'The style served aristocratic taste.'],
          ['Children look closely at how planets move', 'Enlightenment', 'They learn by observing.']),
      ],
      precheck: ask('What did Enlightenment thinkers trust most?',
        ['Reason and evidence', 'They wanted to understand the physical world by observing it.'],
        ['Dreams', 'Dreams interested the Surrealists in the 1900s.'],
        ['Strong emotion', 'Romanticism valued emotion and criticized the Enlightenment.'],
        ['The power of kings', 'Enlightenment ideas helped to start revolutions.']),
      checkpoints: [
        ask('Why does Cabrera show Sor Juana in front of a library?',
          ['To present her as a serious scholar, as portraits of learned men did', 'Books were the usual sign of a scholar.'],
          ['To show that she sold books', 'She was a nun and a writer.'],
          ['To show that she had given up religion', 'She wears a nun’s habit and holds a rosary.'],
          ['To record the room where the artist met her', 'She had died decades earlier.']),
        ask('What is new about the dramatic light in A Philosopher Giving a Lecture on the Orrery?',
          ['A style used for religious scenes now honors science', 'The lamp in the orrery lights the listeners’ faces.'],
          ['It is the first painting to use shadow', 'Baroque painters used strong shadow long before.'],
          ['It shows a miracle', 'It shows a lesson about the planets.'],
          ['The light comes from a window with a view of a church', 'It comes from a lamp inside the model.']),
      ],
      revisit:
        'Sor Juana: a nun and scholar shown like learned men. Orrery: religious light used for science. The Swing: Rococo, pastel, secret lover, Cupid with a finger to his lips.',
    },
    {
      id: '4.1b',
      ced: 'CUL-1.A.20–21, INT-1.A.9',
      title: 'Neoclassicism: Greece and Rome Again',
      minutes: 8,
      summary:
        'Neoclassical artists copied Greek and Roman forms to teach civic virtue. The style suited new republics, which wanted to look serious, rational and rooted in history.',
      body: String.raw`### Why look back?
Artists and thinkers grew tired of the Rococo. Ancient Greece and Rome stood for **reason, duty and republics**. **Neoclassicism** uses clear outlines, calm balance and classical architecture.

### The works
**102. Monticello.** Virginia, U.S. Thomas Jefferson (architect). 1768–1809 CE. Brick, glass, stone, and wood.
- Jefferson learned from the books of **Palladio**, an Italian Renaissance architect, and from buildings in France. He used a **columned porch**, a **dome** and **symmetry**.
- He wanted the United States to look like the heir of the Roman Republic. The house also stood at the center of a **plantation** worked by enslaved people. Both facts belong in an analysis.

**103. The Oath of the Horatii.** Jacques-Louis David. 1784 CE. Oil on canvas.
- Three Roman brothers swear on their swords to fight for Rome. Their bodies are straight and hard. The women on the right bend in grief, because the families are joined by marriage.
- Three plain **arches** divide the scene into three groups. The message is **duty before family**.
- The French **king’s** government paid for it. After 1789, people read it as a call to revolution. Meaning can change with the audience.

**104. George Washington.** Jean-Antoine Houdon. 1788–1792 CE. Marble.
- He stands in classical **contrapposto** but wears **modern** clothes.
- He leans on a **fasces**, a Roman bundle of rods. Its **13** rods stand for the first states, and they are strong because they are tied together.
- A **plow** behind him recalls Cincinnatus, the Roman general who gave up power and went back to his farm.

**105. Self-Portrait.** Elisabeth Louise Vigée Le Brun. 1790 CE. Oil on canvas.
- She was the favorite painter of Queen **Marie Antoinette** and fled France when the Revolution began. She made this in Italy.
- She looks up from a portrait of the queen, relaxed and skilled. It advertises her **talent** and her **loyalty** at a time when few women could become professional artists.`,
      blocks: [
        sort('Which work has it?', ['Monticello', 'Oath of the Horatii', 'George Washington'],
          ['A fasces with 13 rods', 'George Washington', 'It stands for the first states.'],
          ['Ideas from Palladio, with a dome and a porch', 'Monticello', 'Jefferson studied his books.'],
          ['Three arches behind three groups of figures', 'Oath of the Horatii', 'The setting is as strict as the message.'],
          ['A plow that recalls Cincinnatus', 'George Washington', 'It praises a leader who gives up power.'],
          ['Straight, hard men and bending, grieving women', 'Oath of the Horatii', 'Duty and family pull in two directions.']),
      ],
      precheck: ask('Why did leaders of the new United States like classical architecture?',
        ['It linked their country with the Roman Republic', 'The style suggested reason and civic virtue.'],
        ['It was the cheapest style', 'Domes and columns are costly.'],
        ['It was invented in Virginia', 'It came from Greece and Rome, through Renaissance Italy.'],
        ['It had no connection with politics', 'The link with politics was the reason.']),
      checkpoints: [
        ask('Which idea does The Oath of the Horatii present?',
          ['Duty to the state comes before personal feelings', 'The brothers swear to fight although it will hurt their own families.'],
          ['Love is a secret game', 'That fits The Swing.'],
          ['War has no heroes', 'That is closer to Goya.'],
          ['Nature is more powerful than people', 'That fits Romantic landscape.']),
        ask('How does Houdon combine the ancient and the modern?',
          ['Washington stands in contrapposto with a fasces but wears clothes of his own time', 'He looks both timeless and real.'],
          ['Washington is nude like a Greek god', 'He wears modern dress.'],
          ['Washington rides a horse like a Roman emperor', 'He is standing.'],
          ['Washington is made of bronze and glass', 'The statue is marble.']),
      ],
      revisit:
        'Monticello: Palladio, dome, symmetry, plantation. Horatii: three arches, duty before family, paid for by the crown. Washington: contrapposto, fasces, plow. Vigée Le Brun: skill and loyalty to the queen.',
    },
    {
      id: '4.1c',
      ced: 'CUL-1.A.20–21, INT-1.A.9–10',
      title: 'Romanticism and Revival Styles',
      minutes: 7,
      summary:
        'Romanticism answered the Enlightenment with emotion, drama and faraway places. Architects revived older styles, and the choice of a style could express national identity.',
      body: String.raw`### Feeling against reason
**Romanticism** criticized the Enlightenment and industry. It valued **emotion**, imagination, the power of nature and distant lands.

### The works
**107. La Grande Odalisque.** Jean-Auguste-Dominique Ingres. 1814 CE. Oil on canvas.
- An **odalisque** is a woman in a harem. She looks back over her shoulder, with a fan, a turban and rich cloth.
- The smooth finish and clear line are **Neoclassical**. The long, impossible back and the faraway subject are **Romantic**.
- This is **Orientalism**: a European fantasy of the Middle East and North Africa, shaped by colonial power. Ingres had never been there.

**108. Liberty Leading the People.** Eugène Delacroix. 1830 CE. Oil on canvas.
- It shows the **July Revolution of 1830** in Paris. It does **not** show the French Revolution of 1789.
- **Liberty** is an **allegory**: an idea shown as a person. She carries the three-color flag. Around her are a worker, a man in a top hat and a boy with pistols, so all classes fight together.
- Loose brushwork, smoke and bodies in the foreground create emotion.

**112. Palace of Westminster (Houses of Parliament).** London, England. Charles Barry and Augustus W. N. Pugin (architects). 1840–1870 CE. Limestone masonry and glass.
- A fire destroyed most of the old palace in 1834. The medieval **Westminster Hall** survived and became part of the new building.
- It is **Gothic Revival**. Gothic was seen as **English** and Christian, while classical style recalled revolution and France.
- The plan is regular and balanced, which is a classical habit. The surface is Gothic.

### Revival styles
Architects of this period revived **classical, Gothic, Renaissance and Baroque** forms. Ask **why that style, for that building?**`,
      blocks: [
        sort('Neoclassical or Romantic?', ['Neoclassical', 'Romantic'],
          ['Calm balance, clear outlines and a lesson about duty', 'Neoclassical', 'Think of David.'],
          ['Smoke, loose brushwork and a crowd in motion', 'Romantic', 'Think of Delacroix.'],
          ['A fantasy of a faraway harem', 'Romantic', 'Distant lands were a favorite subject.'],
          ['A Roman story told with arches and straight lines', 'Neoclassical', 'Rome was the model.'],
          ['Emotion is worth more than reason', 'Romantic', 'This was its answer to the Enlightenment.']),
      ],
      precheck: ask('Which event does Liberty Leading the People show?',
        ['The July Revolution of 1830', 'It brought down King Charles X.'],
        ['The French Revolution of 1789', 'This is the most common mistake about the painting.'],
        ['The American Revolution', 'The flag is French and the city is Paris.'],
        ['The First World War', 'That began in 1914.']),
      checkpoints: [
        ask('Why was Gothic Revival chosen for the Houses of Parliament?',
          ['It was linked with English history and Christianity', 'Style expressed national identity.'],
          ['It was the newest style in France', 'Builders wanted to avoid a link with France.'],
          ['It needed no decoration', 'The surface is covered with ornament.'],
          ['It was the style of ancient Rome', 'Gothic began in medieval France and spread through northern Europe.']),
        ask('What makes La Grande Odalisque an example of Orientalism?',
          ['It presents the Middle East as an exotic fantasy for European viewers', 'Ingres used clichés and had never visited the region.'],
          ['It was painted in Turkey by a Turkish artist', 'Ingres was French.'],
          ['It records a real person with care', 'The body is even stretched for effect.'],
          ['It uses Chinese ink', 'It is an oil painting.']),
      ],
      revisit:
        'Odalisque: Neoclassical line, Romantic subject, Orientalism. Liberty: 1830, allegory, all classes. Westminster: Gothic Revival, English identity, regular plan. Romanticism values emotion over reason.',
    },
    {
      id: '4.1d',
      ced: 'CUL-1.A.19, CUL-1.A.21–22, INT-1.A.10',
      title: 'Realism and Impressionism: Modern Life',
      minutes: 8,
      summary:
        'Realists painted ordinary workers at the size once kept for heroes. Impressionists painted light, movement and the new industrial city. Japanese prints and national landscapes shaped the period as well.',
      body: String.raw`### Paint your own time
Factories, trains and cities changed daily life. **Realism** shows working people without making them prettier. **Impressionism** catches the **light of a moment** with quick, visible strokes, often **outdoors**.

### The works
**113. The Stone Breakers.** Gustave Courbet. 1849 CE (destroyed in 1945). Oil on canvas.
- One worker is too old for the job and the other is too young. Their faces are hidden, so they stand for **many** poor workers.
- Courbet painted them nearly **life-size**, a scale for history and religion. This came one year after the revolutions of 1848.
- The rough paint matches the rough work.

**116. The Saint-Lazare Station.** Claude Monet. 1877 CE. Oil on canvas.
- The subject is **modern**: a train station with an iron and glass roof.
- Monet cares about **steam and light** more than about the engines. He painted the station several times under different conditions.

**118. The Valley of Mexico from the Hillside of Santa Isabel.** José María Velasco. 1882 CE. Oil on canvas.
- A wide, exact landscape with the snow-covered volcanoes Popocatépetl and Iztaccíhuatl. Mexico City is small in the distance.
- Velasco studied science, and the details are careful. The view presents the land as a source of **national identity**, with places linked to both the Aztec and the Catholic past.

**121. The Coiffure.** Mary Cassatt. 1890–1891 CE. Drypoint and aquatint.
- Cassatt was an American who showed with the Impressionists in Paris. A woman arranges her hair in a private moment.
- Flat color, a cut-off view and simple lines come from **Japanese woodblock prints**, which were popular in Paris.

### Realist or Impressionist?
Ask what the artist cares about most. **Social truth** points to Realism. **Light at one moment** points to Impressionism.`,
      blocks: [
        sort('Which work is it?', ['Stone Breakers', 'Saint-Lazare', 'Valley of Mexico', 'Coiffure'],
          ['Steam turns blue under a glass roof', 'Saint-Lazare', 'Monet studies light in a modern place.'],
          ['Hidden faces and torn clothes', 'Stone Breakers', 'The two men stand for all poor workers.'],
          ['Flat areas of color learned from Japan', 'Coiffure', 'Cassatt admired Japanese prints.'],
          ['Volcanoes and a view that builds national pride', 'Valley of Mexico', 'The land stands for the nation.'],
          ['Ordinary labor at the scale of a history painting', 'Stone Breakers', 'The size was the shock.']),
      ],
      precheck: ask('What interested the Impressionists most?',
        ['Light and color at one moment', 'They worked quickly, often outdoors.'],
        ['Scenes from the Bible', 'They chose modern life.'],
        ['Perfectly smooth surfaces', 'Their strokes are easy to see.'],
        ['Roman history', 'That was a Neoclassical interest.']),
      checkpoints: [
        ask('Why was the size of The Stone Breakers shocking?',
          ['Large canvases were expected to show heroes, history or religion', 'Courbet gave that honor to poor workers.'],
          ['It was too small to see', 'The figures were nearly life-size.'],
          ['All paintings had to be the same size', 'There was no such rule.'],
          ['Realists painted only tiny pictures', 'This one was large.']),
        ask('Which feature of The Coiffure shows Japanese influence?',
          ['Flat color and simple outlines', 'Cassatt had seen many woodblock prints in Paris.'],
          ['Gold leaf in the background', 'That fits Klimt.'],
          ['Deep one-point perspective', 'Space here is shallow.'],
          ['A story from the Bible', 'It shows a private, everyday moment.']),
      ],
      revisit:
        'Courbet: workers at heroic scale, hidden faces. Monet: steam, light, modern station. Velasco: exact landscape, national identity. Cassatt: Japanese prints, private life of women.',
    },
    {
      id: '4.1e',
      ced: 'CUL-1.A.21, INT-1.A.10',
      title: 'After Impressionism: Feeling, Symbol, Structure',
      minutes: 9,
      summary:
        'Post-Impressionists wanted more than a glimpse of light. Van Gogh and Munch painted emotion, Gauguin and Klimt used symbols, and Cézanne rebuilt nature from planes of color.',
      body: String.raw`### One starting point, different roads
| Goal | Artist |
|---|---|
| **Emotion** | Van Gogh, Munch |
| **Symbols and other cultures** | Gauguin, Klimt |
| **Solid structure** | Cézanne |

### The works
**120. The Starry Night.** Vincent van Gogh. 1889 CE. Oil on canvas.
- He painted it while he was a patient at an asylum in southern France, mostly from **memory and imagination**.
- **Impasto**, or thick paint, makes the sky roll. The dark cypress joins the earth and the sky.

**122. The Scream.** Edvard Munch. 1893 CE. Tempera and pastels on cardboard.
- The curving sky and water repeat the shape of the figure, so the whole world seems to share its **fear**.
- Color expresses feeling, not fact. This leads toward **Expressionism**.

**123. Where Do We Come From? What Are We? Where Are We Going?** Paul Gauguin. 1897–1898 CE. Oil on canvas.
- Read it from **right to left**: a baby, then adults, then an old woman near death.
- Gauguin left France for **Tahiti**, a French colony, looking for a “simpler” life. The picture is a **European’s idea** of Tahiti, with borrowed poses and a made-up idol.

**125. Mont Sainte-Victoire.** Paul Cézanne. 1902–1904 CE. Oil on canvas.
- He painted this mountain again and again. Blocks of color build the land, and near and far seem to lie on **one surface**.
- He wanted Impressionist color with lasting **structure**. The next step was **Cubism**.

**128. The Kiss.** Gustav Klimt. 1907–1908 CE. Oil and gold leaf on canvas.
- Only faces, hands and feet look real. The robes are flat **pattern**: rectangles for the man, circles and flowers for the woman.
- The **gold** recalls the Byzantine mosaics that Klimt saw at Ravenna (Unit 3).`,
      blocks: [
        sort('What was the main goal?', ['Emotion', 'Symbol', 'Structure'],
          ['A mountain built from blocks of color', 'Structure', 'Cézanne wanted order that lasts.'],
          ['Waves of color repeat a figure’s fear', 'Emotion', 'Munch shows an inner state.'],
          ['A line of figures from birth to old age', 'Symbol', 'Gauguin asks questions about life.'],
          ['Thick, rolling paint in a night sky', 'Emotion', 'Van Gogh used impasto to express feeling.'],
          ['Gold robes with rectangles and circles for man and woman', 'Symbol', 'Klimt gives shapes a meaning.']),
      ],
      precheck: ask('What is impasto?',
        ['Thick paint that stands up from the surface', 'You can see it in The Starry Night.'],
        ['Thin color soaked into the canvas', 'Helen Frankenthaler used that method.'],
        ['Gold leaf', 'Klimt used gold leaf.'],
        ['A print made from wood', 'That is a woodcut.']),
      checkpoints: [
        ask('How did Cézanne prepare the way for Cubism?',
          ['He broke nature into planes of color on one shallow surface', 'Picasso and Braque took this further.'],
          ['He glued newspaper onto his paintings', 'He worked in oil paint.'],
          ['He painted machines', 'His subject here is a mountain.'],
          ['He used only black and white', 'Color was his main tool.']),
        ask('Why do scholars question Gauguin’s view of Tahiti?',
          ['It shows a European fantasy of a colonized place', 'He mixed in ideas and poses from other cultures.'],
          ['He never went there', 'He lived and worked there.'],
          ['Tahiti wasn’t a colony', 'It was under French rule.'],
          ['He copied a photograph exactly', 'The scene is invented.']),
      ],
      revisit:
        'Starry Night: impasto, imagination. Scream: curves and color as fear. Gauguin: right to left, birth to death, colonial fantasy. Cézanne: planes of color, leads to Cubism. Klimt: gold, pattern, Byzantine influence.',
    },
    {
      id: '4.1f',
      ced: 'CUL-1.A.21–22, INT-1.A.10',
      title: 'Cubism, Fauvism and Expressionism',
      minutes: 9,
      summary:
        'Around 1910 artists stopped copying what the eye sees. Cubists broke objects apart, Matisse freed color, and Expressionists painted inner life and the damage of war.',
      body: String.raw`### Three breaks with the past
- **Cubism** breaks up **space**: several views at once.
- **Fauvism** frees **color** from what things really look like.
- **Expressionism** distorts the world to show **inner feeling**.

### The works
**126. Les Demoiselles d’Avignon.** Pablo Picasso. 1907 CE. Oil on canvas.
- Five women in a brothel stare at the viewer. Their bodies are sharp pieces, and the space around them breaks as well.
- The faces draw on ancient **Iberian** sculpture and on **African masks**, which reached Paris through **colonialism**. Picasso used their forms and not their meanings.

**130. The Portuguese.** Georges Braque. 1911 CE. Oil on canvas.
- **Analytic Cubism**: a guitar player is broken into planes seen from many angles. Browns and grays keep the focus on **form**.
- **Stenciled** letters and numbers sit flat on the surface and remind you that this is a **painted object**.

**131. Goldfish.** Henri Matisse. 1912 CE. Oil on canvas.
- Bright orange fish swim against pinks and greens. The table tips up so you see it from above, while the bowl is seen from the side.
- After a visit to **Morocco**, where he saw people relax and watch goldfish, Matisse made a picture about **calm looking**.

**132. Improvisation 28 (second version).** Vassily Kandinsky. 1912 CE. Oil on canvas.
- Close to pure **abstraction**. Kandinsky compared color with **music**, which moves people without showing anything.
- Hints of waves, a boat and a hill suggest a flood and a world saved after it.

**133. Self-Portrait as a Soldier.** Ernst Ludwig Kirchner. 1915 CE. Oil on canvas.
- He wears a uniform and holds up a bloody stump where his right hand should be. He **wasn’t** wounded in this way. The missing hand shows his fear that war had ended his **art and identity**.
- Harsh color and angles make it **German Expressionism**.`,
      blocks: [
        sort('Which movement?', ['Cubism', 'Fauvism', 'Expressionism'],
          ['A guitar player seen from many angles at once', 'Cubism', 'This is The Portuguese.'],
          ['Orange fish and pink shadows, bright and flat', 'Fauvism', 'Color doesn’t have to match nature.'],
          ['A soldier shows a hand that he has not really lost', 'Expressionism', 'The wound is in his mind.'],
          ['Stenciled letters on a broken surface', 'Cubism', 'The letters stress the flat canvas.'],
          ['Color works like music to move the soul', 'Expressionism', 'Kandinsky wanted a spiritual effect.']),
      ],
      precheck: ask('What does a Cubist painting do?',
        ['It shows an object from several points of view at once', 'Forms break into flat planes.'],
        ['It uses only cubes and squares', 'The planes have many shapes.'],
        ['It copies a photograph', 'Cubists moved away from one fixed view.'],
        ['It shows only dreams', 'That is Surrealism.']),
      checkpoints: [
        ask('Kirchner kept both of his hands. What does the missing hand in his self-portrait mean?',
          ['War has damaged his ability to be an artist', 'It stands for psychological harm.'],
          ['He wanted to show his skill with anatomy', 'The figure is distorted on purpose.'],
          ['He lost it in a factory', 'The uniform points to the war.'],
          ['The painting was cut', 'The stump is painted.']),
        ask('How did colonialism affect Les Demoiselles d’Avignon?',
          ['It brought African masks to Paris, where Picasso borrowed their forms', 'He knew them as objects taken out of their context.'],
          ['It gave Picasso a job in Africa', 'He saw the works in Paris.'],
          ['It paid for the painting', 'He made it without a commission.'],
          ['It had no effect', 'Two of the faces look like masks.']),
      ],
      revisit:
        'Demoiselles: broken space, African and Iberian sources. The Portuguese: Analytic Cubism, stenciled letters. Goldfish: free color, calm. Improvisation 28: color as music. Kirchner: missing hand, war trauma.',
    },
    {
      id: '4.1g',
      ced: 'CUL-1.A.21–22, INT-1.A.10',
      title: 'Pure Abstraction, New Voices and Postmodernism',
      minutes: 7,
      summary:
        'Mondrian reduced painting to lines and primary colors. Lam used European modernism to speak about Cuba and Africa. Venturi and Scott Brown brought history and humor back into architecture.',
      body: String.raw`### The works
**136. Composition with Red, Blue and Yellow.** Piet Mondrian. 1930 CE. Oil on canvas.
- Only **vertical and horizontal** lines, the three **primary** colors, black and white. Mondrian belonged to the Dutch group **De Stijl** (“the style”).
- The balance isn’t **symmetrical**. A large red square is answered by small areas of blue and yellow.
- He believed that this order was **universal**, so it could help to build a better society.

**142. The Jungle.** Wifredo Lam. 1943 CE. Gouache on paper mounted on canvas.
- Lam was a **Cuban** of African and Chinese descent. He learned Cubism and Surrealism in Europe, and came home during the Second World War.
- Figures with faces like **African masks** crowd together in a field of **sugarcane**. Sugarcane doesn’t grow in jungles. It grew on plantations worked by enslaved people.
- He refused the tourist picture of Cuba. The figures also recall **Santería**, a Cuban religion with African roots.

**Compare with Picasso.** Picasso borrowed African forms as an outsider. Lam used them to speak about his **own** heritage.

**152. House in New Castle County.** Delaware, U.S. Robert Venturi, John Rauch, and Denise Scott Brown (architects). 1978–1983 CE. Wood frame and stucco.
- This is **postmodern**. The modernist Mies van der Rohe said “less is more.” Venturi answered: “Less is a bore.”
- The porch has **flat, cut-out columns** that look like a cartoon of a Greek temple. They are partly a joke, and you are meant to know the original.
- The house was also practical. Its large windows let a family of bird-watchers look into the woods.

### Modern or postmodern?
| Modern | Postmodern |
|---|---|
| Universal, simple, no ornament | Mixed, playful, full of quotations |
| Breaks with the past | **Uses** the past |`,
      blocks: [
        timeline('The isms in order', [
          [1767, 'Rococo: The Swing'],
          [1784, 'Neoclassicism: The Oath of the Horatii'],
          [1830, 'Romanticism: Liberty Leading the People'],
          [1849, 'Realism: The Stone Breakers'],
          [1877, 'Impressionism: The Saint-Lazare Station'],
          [1911, 'Cubism: The Portuguese'],
          [1978, 'Postmodernism: House in New Castle County', '1978–1983'],
        ]),
        sort('Modern or postmodern?', ['Modern', 'Postmodern'],
          ['Flat columns that joke about a temple', 'Postmodern', 'It quotes the past with humor.'],
          ['Only straight lines and primary colors', 'Modern', 'Mondrian wanted a universal order.'],
          ['“Less is more”', 'Modern', 'Mies removed ornament.'],
          ['“Less is a bore”', 'Postmodern', 'Venturi wanted variety and history.']),
      ],
      precheck: ask('What does The Jungle criticize?',
        ['Tourist images of Cuba and the history of slavery', 'Sugarcane recalls the plantations.'],
        ['The French Salon', 'That was a target in the 1800s.'],
        ['The use of oil paint', 'Medium isn’t its subject.'],
        ['Life in modern Japan', 'Lam was Cuban.']),
      checkpoints: [
        ask('How is Lam’s use of African forms different from Picasso’s?',
          ['Lam used them to explore his own Afro-Cuban heritage', 'Picasso borrowed the forms as an outsider.'],
          ['Lam copied Picasso’s painting exactly', 'He changed the language to speak about Cuba.'],
          ['Picasso was born in Cuba', 'He was Spanish.'],
          ['Lam used them only as decoration', 'They carry history and belief.']),
        ask('Which feature makes the House in New Castle County postmodern?',
          ['It quotes classical columns in a playful, flat form', 'The past comes back with humor.'],
          ['It has no reference to history', 'That is closer to modernism.'],
          ['It is a glass box on a steel frame', 'That describes the Seagram Building.'],
          ['It is a ruined Greek temple', 'It is a house built around 1980.']),
      ],
      revisit:
        'Mondrian: De Stijl, primary colors, uneven balance, universal order. Lam: Afro-Cuban heritage, sugarcane, slavery. New Castle: flat columns, history and humor. Modern removes the past, postmodern quotes it.',
    },
    {
      id: '4.2a',
      ced: 'PAA-1.A.9–12',
      title: 'New Audiences: Salons, Shock and Protest',
      minutes: 9,
      summary:
        'Kings and the Church lost their place as main patrons. Art went to public exhibitions such as the Paris Salon, where critics and crowds judged it, and artists used it to protest.',
      body: String.raw`### Who is art for now?
- **Church patronage declined.** Art was shown at public exhibitions, above all the **Salon** in Paris, and later sold in **galleries**.
- **Academies** taught the rules, and a **jury** chose the works for the Salon.
- Some audiences were **hostile** when artists broke the rules.

### The works
**106. Y no hai remedio (And There’s Nothing to Be Done), from Los Desastres de la Guerra (The Disasters of War), plate 15.** Francisco de Goya. 1810–1823 CE (published 1863). Etching, drypoint, burin, and burnishing.
- Napoleon’s army occupied Spain. A blindfolded man waits to be shot. At the right edge you see only the **gun barrels**.
- There are no heroes. It was too dangerous to publish, and it came out after Goya’s death.

**109. The Oxbow.** Thomas Cole. 1836 CE. Oil on canvas.
- On the left is a stormy **wilderness**. On the right are sunny, orderly **farms**. Cole painted himself, very small, between them.
- It asks what the United States would do with its land as it moved west.

**111. Slave Ship.** Joseph Mallord William Turner. 1840 CE. Oil on canvas.
- Turner had read about the ship *Zong*. In 1781 its crew threw enslaved Africans into the sea so that the owners could claim **insurance**.
- Chained limbs appear in the waves. The burning sky is **sublime**: beautiful and terrifying. It was shown in a year of **antislavery** meetings in London.

**115. Olympia.** Édouard Manet. 1863 CE. Oil on canvas.
- The pose comes from **Titian’s Venus of Urbino** (Unit 3). But she isn’t a goddess. She is a **prostitute** of modern Paris, and she looks straight at the viewer.
- A Black maid brings flowers, probably from a client. The flat light and hard outlines also upset people at the Salon of **1865**.

**119. The Burghers of Calais.** Auguste Rodin. 1884–1895 CE. Bronze.
- In 1347 six leaders of Calais offered their lives to the English king to save their city. Rodin shows them **afraid and tired**.
- The town wanted heroes on a high base. Rodin wanted them **low**, among the people.`,
      blocks: [
        sort('Why did it disturb its audience?', ['It shows cruelty', 'It breaks the rules of art', 'It refuses heroes'],
          ['Olympia is a modern prostitute in the pose of a goddess', 'It breaks the rules of art', 'Nudes were acceptable when they were myths.'],
          ['Hands and chains sink in the waves', 'It shows cruelty', 'Turner attacks the slave trade.'],
          ['Six leaders look frightened and worn out', 'It refuses heroes', 'Rodin shows human courage, with fear in it.'],
          ['Only the barrels of the guns are visible', 'It shows cruelty', 'Goya makes the killers faceless.'],
          ['Flat light and hard outlines, with no soft modeling', 'It breaks the rules of art', 'Manet ignored the academy’s methods.']),
      ],
      precheck: ask('What was the Salon?',
        ['A public art exhibition in Paris with a jury', 'It could make or break a career.'],
        ['A private room in a palace', 'It was open to the public.'],
        ['A school for architects', 'It was an exhibition.'],
        ['A group of rebel artists', 'Rebels often showed outside the Salon.']),
      checkpoints: [
        ask('Titian’s Venus of Urbino was admired. Why did Olympia cause a scandal?',
          ['She is clearly a modern prostitute who meets the viewer’s gaze', 'The old excuse of myth was gone.'],
          ['It was the first nude ever painted', 'Nudes were common at the Salon.'],
          ['It was too small', 'Size wasn’t the problem.'],
          ['It showed a queen of France', 'She is an ordinary woman of Paris.']),
        ask('Why did Rodin want The Burghers of Calais near the ground?',
          ['So that people could meet them as equals', 'He wanted human feeling, and not distant glory.'],
          ['Bronze can’t stand on a base', 'Many bronzes do.'],
          ['The town asked for it', 'The town expected a raised, heroic monument.'],
          ['To hide a mistake', 'It was an artistic choice.']),
      ],
      revisit:
        'Salon: jury, public, critics. Goya: no heroes, only gun barrels. Oxbow: wilderness and farms. Slave Ship: Zong, sublime, antislavery. Olympia: modern prostitute, Titian’s pose. Burghers: fear, low base.',
    },
    {
      id: '4.2b',
      ced: 'PAA-1.A.9, PAA-1.A.12',
      title: 'Art with a Message, 1919–1948',
      minutes: 8,
      summary:
        'Between the wars and after, art mourned, taught, sold a plan and told the stories of people left out. Look at who asked for each work and who was meant to see it.',
      body: String.raw`### The works
**134. Memorial Sheet for Karl Liebknecht.** Käthe Kollwitz. 1919–1920 CE. Woodcut.
- Liebknecht, a German **communist** leader, was murdered in 1919. Workers bend over his body, as mourners do over **Christ** in older art.
- A **woodcut** is cheap to print, so many people could own it. Its rough black and white fits grief.

**135. Villa Savoye.** Poissy-sur-Seine, France. Le Corbusier (architect). 1929 CE. Steel and reinforced concrete.
- A white box raised on thin columns called **pilotis**, with **ribbon windows**, an open plan and a **roof garden**. The frame does the work, so the walls are free.
- Le Corbusier called a house “a machine for living in.” The rounded ground floor follows the path of a **car**. It was a weekend house for a rich family.

**137. Illustration from The Results of the First Five-Year Plan.** Varvara Stepanova. 1932 CE. Photomontage.
- **Photomontage** combines cut photographs. A huge crowd, the letters **CCCP** (USSR), the number **5**, power lines and **Lenin** show industry and unity.
- It is **propaganda**. It leaves out the forced farms and the famine of those years.

**141. The Migration of the Negro, Panel no. 49.** Jacob Lawrence. 1940–1941 CE. Casein tempera on hardboard.
- One of 60 panels about the **Great Migration** of African Americans from the South to the North. In this one, a yellow barrier divides Black and white diners. **Segregation existed in the North too.**
- Flat color and simple shapes work like a sequence of **pictures and captions** for a wide public.

**143. Dream of a Sunday Afternoon in the Alameda Park.** Diego Rivera. 1947–1948 CE. Fresco.
- A **mural** about 50 feet long, made for a hotel in Mexico City. Mexican history walks through one park, from the conquest on.
- In the middle, Rivera appears as a **boy** who holds the hand of **La Catrina**, a skeleton in a fancy hat. Frida Kahlo stands behind him.
- Murals speak to the **public**, including people who can’t read.`,
      blocks: [
        sort('What was its main job?', ['Mourn', 'Praise the state', 'Tell a people’s history'],
          ['A woodcut of workers around a dead leader', 'Mourn', 'It is a memorial.'],
          ['A photomontage of crowds, Lenin and the number 5', 'Praise the state', 'It is Soviet propaganda.'],
          ['A park filled with figures from Mexico’s past', 'Tell a people’s history', 'Rivera includes the poor as well as the powerful.'],
          ['A panel about segregation in a northern restaurant', 'Tell a people’s history', 'Lawrence told the story of the Great Migration.']),
      ],
      precheck: ask('Why did Kollwitz choose a woodcut?',
        ['Many cheap copies could reach ordinary people', 'The medium suited her audience and her message.'],
        ['It is the most expensive medium', 'It is one of the cheaper ones.'],
        ['It allows bright, soft color', 'This one is stark black and white.'],
        ['Only one copy can be made', 'A print can be repeated many times.']),
      checkpoints: [
        ask('Which question would best show that Stepanova’s work is propaganda?',
          ['What does the image leave out about the Five-Year Plan?', 'It hides hunger and force.'],
          ['How many colors does it use?', 'Color matters, but it doesn’t prove the purpose.'],
          ['Is the paper old?', 'Age says nothing about purpose.'],
          ['Is it a painting?', 'It is a photomontage, and any medium can carry propaganda.']),
        ask('What does the yellow barrier in Lawrence’s Panel no. 49 show?',
          ['Segregation continued in the North', 'Black and white diners sit apart.'],
          ['The North had no racism', 'The panel says the opposite.'],
          ['The restaurant is outdoors', 'It is an indoor dining room.'],
          ['The migrants went back to the South', 'The panel is about life in the North.']),
      ],
      revisit:
        'Kollwitz: woodcut, mourning like scenes of Christ. Villa Savoye: pilotis, ribbon windows, “machine for living in.” Stepanova: photomontage, propaganda. Lawrence: segregation in the North. Rivera: public mural, La Catrina.',
    },
    {
      id: '4.2c',
      ced: 'PAA-1.A.10–13',
      title: 'What Counts as Art? 1917–1974',
      minutes: 7,
      summary:
        'Some artists attacked the idea of art itself. A urinal, a furry teacup and a giant lipstick ask viewers to think about taste, desire, war and who decides what belongs in a museum.',
      body: String.raw`### New goals
In this era **change and innovation** became goals in themselves. Artists formed groups and wrote **manifestos**. After the Second World War, artists in the **United States** led the art market, and prices rose.

### The works
**144. Fountain (second version).** Marcel Duchamp. 1950 CE (original 1917). Readymade glazed sanitary china with black paint.
- Duchamp bought a **urinal**, turned it and signed it “R. Mutt.” A New York show that had promised to accept every work refused it.
- A **readymade** is an ordinary object that becomes art because the artist **chooses** it. The **idea** matters more than skill. The original was lost, and this is a later version.

**138. Object (Le Déjeuner en fourrure).** Meret Oppenheim. 1936 CE. Fur-covered cup, saucer, and spoon.
- Think about drinking from it. Soft fur is pleasant to the hand and awful to the mouth.
- **Surrealism** joins things that don’t belong together to wake up the **unconscious** mind. The movement drew on **Freud**.

**145. Woman, I.** Willem de Kooning. 1950–1952 CE. Oil on canvas.
- Fast, violent brushstrokes make a woman with huge eyes and teeth. He painted and scraped it for about two years.
- **Abstract Expressionism** records the **act** of painting. The figure mixes ancient fertility figures with women in modern ads. Is it an attack on women, or on the ads? Critics disagree.

**150. Lipstick (Ascending) on Caterpillar Tracks.** Claes Oldenburg. 1969–1974 CE. Cor-Ten steel, steel, aluminum, and cast resin; painted with polyurethane enamel.
- A giant lipstick stands on **tank** tracks. Beauty product or weapon? It mixes both, and pokes fun at war and at male power.
- Oldenburg and students placed it at **Yale** in 1969, during protests against the **Vietnam War**. The first tip was soft and had to be pumped up. The steel version came in 1974.

### Women artists
Women slowly gained recognition in this period. In this unit, look for Vigée Le Brun, Cassatt, Kollwitz, Stepanova, Oppenheim, Kahlo, Frankenthaler, Kusama and Scott Brown.`,
      blocks: [
        sort('Which idea is behind it?', ['Readymade', 'Surrealism', 'Abstract Expressionism', 'Pop'],
          ['An everyday object chosen and signed by the artist', 'Readymade', 'This is Fountain.'],
          ['Fur on a teacup', 'Surrealism', 'Two things that don’t belong together.'],
          ['The canvas records fast, physical brushwork', 'Abstract Expressionism', 'De Kooning worked in this way.'],
          ['A huge version of a product from a store', 'Pop', 'Oldenburg enlarged consumer goods.'],
          ['An image meant to stir the unconscious', 'Surrealism', 'The Surrealists read Freud.']),
      ],
      precheck: ask('What is a readymade?',
        ['An ordinary object that an artist chooses as art', 'Duchamp’s urinal is the famous example.'],
        ['A painting finished in one day', 'It isn’t about speed.'],
        ['A copy of a Greek statue', 'It is an everyday object.'],
        ['A house built from a kit', 'It is a term from art, not from building.']),
      checkpoints: [
        ask('What did Duchamp want viewers to ask?',
          ['Is art about skill, or about the artist’s idea and choice?', 'He made almost nothing with his own hands.'],
          ['How is china glazed?', 'The making of the object wasn’t his point.'],
          ['Which king paid for it?', 'It had no patron.'],
          ['Where can I buy a better sink?', 'The object had lost its use.']),
        ask('How does Lipstick (Ascending) on Caterpillar Tracks comment on its time?',
          ['It joins a consumer product and a war machine during the Vietnam War', 'The mix is funny and critical at once.'],
          ['It honors a famous general', 'It makes fun of war monuments.'],
          ['It advertises a makeup company', 'It was a gift to a campus, with a protest in mind.'],
          ['It celebrates farming with a tractor', 'The tracks recall a tank.']),
      ],
      revisit:
        'Fountain: readymade, idea over skill. Object: Surrealism, touch and disgust. Woman, I: gesture, mixed feelings about women in ads. Lipstick: beauty and war, Yale, Vietnam. Manifestos and new groups.',
    },
    {
      id: '4.3a',
      ced: 'MPT-1.A.12',
      title: 'Photography, Prints and Mass Production',
      minutes: 8,
      summary:
        'Photography changed what pictures could do. Artists argued about whether it was art, used it to study motion, and later copied mass-produced images on purpose.',
      body: String.raw`### New media
Artists took up **lithography, photography, film and serigraphy** (silkscreen).

| Medium | How it works |
|---|---|
| **Daguerreotype** | One image on a polished, silver-coated copper plate. It can’t be copied. |
| **Lithograph** | Drawn with a greasy crayon on stone, then printed. Fast and cheap. |
| **Albumen print** | A photograph on paper coated with egg white |
| **Silkscreen** | Ink pushed through a screen. The same image again and again. |

### The works
**110. Still Life in Studio.** Louis-Jacques-Mandé Daguerre. 1837 CE. Daguerreotype.
- Early photographs needed a **long exposure**, so objects that don’t move were ideal. The plaster casts and cloth copy a painter’s **still life**: photography asked to be treated as art.

**114. Nadar Raising Photography to the Height of Art.** Honoré Daumier. 1862 CE. Lithograph.
- The photographer Nadar took pictures of Paris from a **balloon**. Daumier jokes that this is the only way to “raise” photography. Every building below says *Photographie*.

**117. The Horse in Motion.** Eadweard Muybridge. 1878 CE. Albumen print.
- A row of cameras caught a galloping horse. It proved that **all four hooves** leave the ground at once, something the eye can’t see. This led toward **film**.

**127. The Steerage.** Alfred Stieglitz. 1907 CE. Photogravure.
- **Steerage** was the cheapest part of a ship. Stieglitz saw a pattern of **shapes**: a straw hat, a white walkway, a round funnel. He used it to argue that photography is **fine art**.
- The ship was sailing **to Europe**, so these aren’t immigrants arriving in New York.

**147. Marilyn Diptych.** Andy Warhol. 1962 CE. Oil, acrylic, and silkscreen enamel on canvas.
- Fifty copies of one **publicity photo**, made soon after Marilyn Monroe died. The left side is loud color. The right side is black and white, and it fades.
- A **diptych** is a two-part form used for altarpieces and icons. **Pop Art** treats a star like a saint and like a product.`,
      blocks: [
        sort('Which work is it?', ['Daguerre', 'Muybridge', 'Stieglitz', 'Warhol'],
          ['Proved something the eye can’t see', 'Muybridge', 'All four hooves leave the ground.'],
          ['One image on a silver-coated plate', 'Daguerre', 'A daguerreotype has no copies.'],
          ['One face repeated until it fades', 'Warhol', 'Fame is mass-produced.'],
          ['Hat, walkway and funnel form a pattern', 'Stieglitz', 'He cared about shape.'],
          ['A two-part form borrowed from altarpieces', 'Warhol', 'It is a diptych.'],
          ['A quiet still life, because exposure was slow', 'Daguerre', 'Moving things would blur.']),
      ],
      precheck: ask('Why did early photographers often choose still lifes?',
        ['Exposures were long, and objects don’t move', 'Moving subjects blurred or vanished.'],
        ['Portraits were against the law', 'They were legal, but people had to hold very still.'],
        ['Cameras could see only plaster', 'They recorded anything that stayed still in good light.'],
        ['Color was bright', 'The images had no color.']),
      checkpoints: [
        ask('How does silkscreen support the meaning of Marilyn Diptych?',
          ['It repeats one image mechanically, as advertising does', 'The method and the message match.'],
          ['It makes every copy a careful portrait from life', 'It uses one publicity photo.'],
          ['It hides the subject completely', 'Most of the faces are clear.'],
          ['It can print only once', 'It is made for repetition.']),
        ask('What did Stieglitz want The Steerage to show about photography?',
          ['It can be fine art with strong composition', 'He valued the arrangement of shapes.'],
          ['It should copy paintings exactly', 'He wanted photography to stand on its own.'],
          ['It is useful only for news', 'He argued for art.'],
          ['It works only in a studio', 'He took it on a ship.']),
      ],
      revisit:
        'Daguerreotype: one image, long exposure. Lithograph: Daumier’s joke about Nadar. Muybridge: motion, toward film. Stieglitz: shapes, photography as art, ship to Europe. Warhol: silkscreen, fame, diptych.',
    },
    {
      id: '4.3b',
      ced: 'MPT-1.A.11–12',
      title: 'Steel, Concrete and New Materials',
      minutes: 9,
      summary:
        'Steel frames, reinforced concrete and cantilevers let buildings rise higher and reach further. Sculptors and painters also let their materials show.',
      body: String.raw`### Three building words
- **Steel frame:** columns and beams carry the weight, so walls can be thin or glass.
- **Reinforced concrete (ferroconcrete):** concrete with steel bars inside. It resists both pushing and pulling.
- **Cantilever:** a beam or floor held at **one end** only.

### Why did skyscrapers need steel?
Use the simulation. Add floors with walls that carry the weight and watch the ground floor. Then change to a steel frame. The wall rule comes from a real building, Chicago’s Monadnock Building, whose brick walls are 6 feet thick at the ground.

### The works
**124. Carson, Pirie, Scott and Company Building.** Chicago, Illinois, U.S. Louis Sullivan (architect). 1899–1903 CE. Iron, steel, glass, and terra cotta.
- The **steel frame** shows on the outside as a grid with wide windows. They brought light in and showed off goods.
- Rich **cast-iron ornament** at street level pulls shoppers to the corner door. Sullivan wrote that form follows function.

**146. Seagram Building.** New York City, U.S. Ludwig Mies van der Rohe and Philip Johnson (architects). 1954–1958 CE. Steel frame with glass curtain wall and bronze.
- The **International Style**: a plain glass tower, set back behind an open **plaza**.
- Fire rules said the steel had to be covered in concrete. So Mies put **bronze beams on the outside** to express the frame. They hold up nothing.

**139. Fallingwater.** Pennsylvania, U.S. Frank Lloyd Wright (architect). 1936–1939 CE. Reinforced concrete, sandstone, steel, and glass.
- Concrete terraces **cantilever** over a waterfall. Local **sandstone** and a natural boulder at the fireplace tie the house to its site.
- Wright called this **organic** architecture: building and nature belong together.

**129. The Kiss.** Constantin Brancusi. Original 1907–1908 CE. Stone.
- Two lovers form **one block**. Brancusi carved the stone **directly** and kept it rough and simple. Compare the emotional surface of Rodin.

**149. The Bay.** Helen Frankenthaler. 1963 CE. Acrylic on canvas.
- She poured **thinned paint** onto canvas with no primer, so color **soaked in**. This is **soak-stain**. The paint is part of the cloth and doesn’t sit on top of it.`,
      blocks: [
        sim('skyscraper-lab'),
        sort('Which building is it?', ['Carson, Pirie, Scott', 'Seagram', 'Fallingwater'],
          ['Bronze beams outside that hold up nothing', 'Seagram', 'They express the hidden steel frame.'],
          ['Terraces reach out over a waterfall', 'Fallingwater', 'They are cantilevers.'],
          ['Cast-iron ornament draws shoppers to the door', 'Carson, Pirie, Scott', 'It was a department store.'],
          ['Stone from the site and a boulder by the fire', 'Fallingwater', 'Wright joined house and nature.'],
          ['An open plaza in front of a glass tower', 'Seagram', 'The setback was unusual in New York.']),
      ],
      precheck: ask('What is a cantilever?',
        ['A floor or beam supported at one end only', 'Fallingwater’s terraces are the best example here.'],
        ['A thin wall made of glass', 'That is a curtain wall.'],
        ['A round opening in a dome', 'That is an oculus.'],
        ['A thin column that lifts a house', 'Le Corbusier called those pilotis.']),
      checkpoints: [
        ask('Why can the walls of the Seagram Building be made of glass?',
          ['A steel frame carries the weight', 'The glass is a curtain wall.'],
          ['The bronze beams outside hold the building up', 'They are there for expression only.'],
          ['The building is very low', 'It is a 38-floor tower.'],
          ['The glass is as thick as stone', 'It carries no load, so it can be thin.']),
        ask('How does The Bay differ from The Starry Night in technique?',
          ['Thin paint soaks into the canvas instead of standing up from it', 'Soak-stain is the opposite of impasto.'],
          ['It uses thicker paint', 'Van Gogh’s paint is the thick one.'],
          ['It is a print', 'It is a painting in acrylic.'],
          ['It has a detailed village', 'It is abstract.']),
      ],
      revisit:
        'Steel frame: thin or glass walls. Carson: grid and ornament for shoppers. Seagram: International Style, bronze beams for show. Fallingwater: cantilevers, organic. Brancusi: one block, direct carving. Frankenthaler: soak-stain.',
    },
    {
      id: '4.4',
      ced: 'THR-1.A',
      title: 'Theories, Interpretations and Exam Writing',
      minutes: 9,
      summary:
        'Art of this period was often hard to understand at first. Interpretations come from what you see and from fields such as psychology, gender studies and history. On the exam, tie each claim to visible evidence.',
      body: String.raw`### Many readings, all with evidence
An interpretation is valid when it is supported by **form, materials, content, function or context**. Different questions lead to different readings:

| Lens | It asks |
|---|---|
| **Formal** | What do line, color and space do? |
| **Biographical** | How does the artist’s life matter? |
| **Gender** | What does it say about women and men? |
| **Postcolonial** | What does it show about empire and culture? |

### The works
**140. The Two Fridas.** Frida Kahlo. 1939 CE. Oil on canvas.
- Two Kahlos hold hands. One wears a **European** white dress, the other **Tehuana** dress from Mexico. A vein joins their open hearts, and one Frida tries to stop the bleeding with a clamp.
- *Biographical:* she divorced Diego Rivera that year. *Postcolonial:* she had a German father and a Mexican mother, and Mexico itself has two heritages. **Both readings have evidence.**

**148. Narcissus Garden.** Yayoi Kusama. Original installation and performance 1966. Mirror balls.
- At the **Venice Biennale**, without an official invitation, Kusama filled a lawn with about 1,500 mirror balls. She stood among them in a gold kimono and sold them for about **\$2 each**, until officials stopped the sales.
- In myth, **Narcissus** fell in love with his reflection. Buyers bought their **own faces**, so the work comments on vanity and the art market. Later versions sit in museums and parks, without the sale. Does the meaning change?

**151. Spiral Jetty.** Great Salt Lake, Utah, U.S. Robert Smithson. 1970 CE. Earthwork: mud, precipitated salt crystals, rocks, and water coil.
- A coil of rock 1,500 feet long, built with trucks and earthmovers. It can’t be bought, moved or shown in a gallery.
- Smithson expected nature to change it. The lake has covered and uncovered it. He was interested in **entropy**, the way that order breaks down.

### Write it for the exam
${steps({
        title: 'Claim: Kahlo uses The Two Fridas to explore a divided identity. Build the paragraph.',
        steps: [
          { title: 'Claim', body: 'In *The Two Fridas* (Frida Kahlo, 1939), the artist presents her identity as split between two cultures.' },
          { title: 'Visual evidence', body: 'One figure wears a white European dress and the other wears Tehuana clothing. They sit side by side.' },
          { title: 'More evidence', body: 'Their hearts are open and joined by a vein, so the two sides share one life.' },
          { title: 'Explain', body: 'Because the figures hold hands but only one bleeds onto her dress, the painting shows that the two heritages are connected and also a source of pain.' },
        ],
        answer: 'The evidence can be seen in the work, and the last sentence says how it proves the claim.',
      })}

**Attribution.** For an unknown work, match **specific** features: “Thick, rolling strokes and strong outlines, as in *The Starry Night*.”`,
      blocks: [
        sort('Which lens is it?', ['Formal', 'Biographical', 'Gender', 'Postcolonial'],
          ['The bleeding heart refers to Kahlo’s divorce', 'Biographical', 'It uses the artist’s life.'],
          ['The two dresses show Mexico’s European and Indigenous heritage', 'Postcolonial', 'It looks at the result of empire.'],
          ['The coil leads the eye in toward its center', 'Formal', 'It analyzes shape.'],
          ['Olympia’s stare challenges the male viewer', 'Gender', 'It asks who looks at whom.'],
          ['Red and blue areas balance each other', 'Formal', 'It analyzes color.'],
          ['Gauguin’s Tahiti serves a European fantasy', 'Postcolonial', 'It looks at colonial power.']),
        sort('Attribute the unknown work', ['Impressionism', 'Cubism', 'De Stijl', 'Pop Art'],
          ['A soup can printed in rows', 'Pop Art', 'It repeats a mass-produced product.'],
          ['Sunlight on water in quick, broken strokes', 'Impressionism', 'It catches one moment of light.'],
          ['A violin broken into brown planes', 'Cubism', 'It has many views and little color.'],
          ['White, black lines and one yellow rectangle', 'De Stijl', 'Mondrian’s rules are easy to recognize.']),
      ],
      precheck: ask('What makes an interpretation of a work valid?',
        ['It is supported by evidence from the work and its context', 'More than one valid reading is possible.'],
        ['The artist agreed with it', 'Artists don’t have the only answer.'],
        ['Everyone has the same opinion', 'Scholars often disagree.'],
        ['It is the oldest one', 'New evidence and theories can change a reading.']),
      checkpoints: [
        ask('Why is Spiral Jetty hard to treat as a normal artwork for sale?',
          ['It is part of a landscape and changes with the lake', 'It can’t be moved into a gallery.'],
          ['It is too small to see', 'It is 1,500 feet long.'],
          ['It is made of gold', 'It is mud, rock, salt and water.'],
          ['It is a secret', 'It is well known through photographs and a film.']),
        ask('Which sentence is the best evidence for a claim about identity in The Two Fridas?',
          ['One figure wears a European dress and the other wears Tehuana clothing', 'It names something you can see that supports the claim.'],
          ['Kahlo was a great painter', 'This is an opinion with no evidence.'],
          ['Many people like the painting', 'Popularity doesn’t support the claim.'],
          ['It is an oil painting', 'This is true but doesn’t prove anything about identity.']),
      ],
      revisit:
        'Lenses: formal, biographical, gender, postcolonial. Two Fridas: two heritages, divorce. Narcissus Garden: vanity and the art market. Spiral Jetty: earthwork, entropy. Claim, visible evidence, explanation.',
    },
  ],
};

export default pack;
