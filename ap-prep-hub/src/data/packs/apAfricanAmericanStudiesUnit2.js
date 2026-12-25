/**
 * AP African American Studies Unit 2: Freedom, Enslavement, and Resistance — study pack.
 *
 * Written against the AP African American Studies CED effective Fall 2024
 * (topics 2.1–2.24; 2.18–2.19 and 2.20–2.21 are taught together). The textbook
 * map has only a loose U.S. history match, so this is written from the CED.
 * Numbers in the census-lab sim are Census Bureau counts (Working Paper 56).
 * Two places where the CED simplifies are noted in the text: Harriet Tubman's
 * trips (19 in the CED, about 13 by recent counts) and where Black men could
 * vote before 1870. Quotations are public domain and checked against the
 * original texts; artworks and photographs are described, not reproduced.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-african-american-studies/unit-2',
  subject: 'AP African American Studies',
  unit: 'Unit 2: Freedom, Enslavement, and Resistance',
  examWeight: '30–35% of the exam',
  intro:
    'The largest unit on the exam. It runs from the first Africans in the Americas to Juneteenth: the slave trade, slavery’s laws and economy, ' +
    'the culture people built under it, and the many ways they fought it. For each topic, know what enslavers did and how Black people answered.',
  sections: [
    {
      id: '2.1',
      ced: 'LO 2.1.A–B',
      title: 'African Explorers in the Americas',
      minutes: 4,
      summary:
        'The first Africans in what became the United States came with Spanish explorers in the early 1500s, before slavery in the English colonies. ' +
        'Some were free. Ladinos knew Iberian culture and languages, which gave them some room to move up.',
      body: String.raw`### Before 1619
Many people start this history in 1619 Virginia. The course starts a century earlier. In the early 1500s, free and enslaved Africans came with **Spanish** explorers to **La Florida**, Spain's name for land that included Florida, Georgia and South Carolina.

### Two terms
- **Ladinos** were Africans who knew Iberian (Spanish and Portuguese) culture and language.
- They belonged to a generation called **Atlantic creoles**: Africans who worked as go-betweens before chattel slavery took over. Knowing several languages, customs and ways of trading gave them some **social mobility**.

### Three roles in the 1500s
1. **Conquistadores**, who joined the conquest, often hoping to gain their freedom
2. **Enslaved laborers**, mostly in mining and farming
3. **Free skilled workers** and artisans

### Two people to know
| | Juan Garrido | Estevanico (Esteban) |
|---|---|---|
| **From** | Kingdom of Kongo; moved to Lisbon | Morocco |
| **Status** | Free | Enslaved |
| **Did** | Reached Florida in **1513**, the first known African in North America; fought for Spain | Forced to work as explorer, healer and translator in Texas and the Southwest from **1528** |

### Read a source
In his 1538 petition, Garrido asked the Spanish king for a reward. He listed his service in the conquest and said he was the first to plant wheat in New Spain.

- **Audience:** the king, who could grant a pension.
- **Purpose:** to be paid, so he stresses loyalty.
- **What it shows:** a free Black man using Spanish law to claim what he was owed.`,
      blocks: [
        sort('Garrido or Estevanico?', ['Juan Garrido', 'Estevanico'],
          ['A free man who served in Spain’s military', 'Juan Garrido', 'He kept his freedom by serving in Spanish forces.'],
          ['An enslaved healer and translator', 'Estevanico', 'His work as an explorer was forced.'],
          ['Reached Florida in 1513', 'Juan Garrido', 'He is the first known African in North America.'],
          ['Traveled through Texas and the Southwest', 'Estevanico', 'He began in 1528, after a failed Spanish expedition.'],
          ['Killed by Indigenous people resisting Spain', 'Estevanico', 'They were defending their land from colonization.'],
          ['Petitioned the king for a reward', 'Juan Garrido', 'His 1538 petition is a required source.']),
      ],
      precheck: ask('When did the first known Africans reach land that became the United States?',
        ['In the early 1500s, with Spanish expeditions', 'Juan Garrido reached Florida in 1513.'],
        ['In 1619, on a ship to Virginia', 'That was a century after Garrido.'],
        ['In 1776, with the British army', 'Africans had been here for more than 250 years by then.'],
        ['In 1808, just before the ban on imports', 'The ban came near the end of the legal trade, not the start.']),
      checkpoints: [
        ask('What gave ladinos some social mobility?',
          ['They knew Iberian languages, customs and trade', 'Those skills made them useful as go-betweens.'],
          ['Spanish law freed every African in the Americas', 'Many Africans in Spanish colonies were enslaved.'],
          ['They owned most of the land in La Florida', 'They helped Spain claim land but did not own it.'],
          ['They arrived after slavery had ended', 'They arrived before chattel slavery was dominant.']),
        ask('Why does Garrido’s petition stress his service in the conquest?',
          ['He wanted the king to reward him', 'A petition is written to get something, so its purpose shapes what it includes.'],
          ['He wanted to end the conquest of Mexico', 'He took part in the conquest and used it as proof of loyalty.'],
          ['He was asking for permission to leave slavery', 'He was already free.'],
          ['He was writing a private diary', 'A petition is a public request to someone in power.']),
      ],
      revisit: 'Ladinos came with Spain in the early 1500s. Garrido was free (Florida, 1513); Estevanico was enslaved (Southwest, 1528).',
    },
    {
      id: '2.2',
      ced: 'LO 2.2.A–C',
      title: 'Departure Zones and the Slave Trade',
      minutes: 5,
      summary:
        'More than 12.5 million Africans were forced across the Atlantic over 350 years. Only about 388,000 came straight to what became the United States. ' +
        'Nearly half of those came from Senegambia and Angola, and nearly half of all arrivals landed in Charleston.',
      body: String.raw`### The size of the trade
- It lasted **over 350 years**, from the early 1500s to the mid-1800s.
- **More than 12.5 million** Africans were forced onto ships.
- Before 1800, more people came to the Americas from Africa than from anywhere else.
- Only about **388,000**, roughly 5% or less of the survivors, came directly to what became the United States. Most went to the Caribbean and Brazil.
- **48%** of those arrivals landed in **Charleston, South Carolina**.

The top five slave-trading nations were **Portugal, Great Britain, France, Spain and the Netherlands**.

### Where people came from
These shares are for people brought directly to North America.

| Region | Share |
|---|---|
| **Angola** | 23.8% |
| **Senegambia** | 23.6% |
| Nigeria | 16.7% |
| Ghana | 11.6% |
| Sierra Leone | 11.6% |
| Liberia and Côte d'Ivoire | 5.6% |
| Benin | 2.4% |
| Mozambique | 2.0% |

${steps({
        title: 'Use the table: how many people came from Senegambia and Angola together?',
        steps: [
          { title: 'Add the two shares', body: '$23.6 + 23.8 = 47.4$ percent. That is why the course says "nearly half."' },
          { title: 'Find that share of 388,000', body: '$0.474 \\times 388{,}000 \\approx 184{,}000$ people.' },
          { title: 'State the limit of the data', body: 'The table covers only direct arrivals to North America. It says nothing about the millions taken to Brazil or the Caribbean.' },
        ],
        answer: 'About 184,000 people, nearly half. A data question often wants the pattern and one limit.',
      })}

### Why origins matter
- Early African Americans came from many peoples, such as the **Wolof, Akan, Igbo and Yoruba**.
- Nearly half came from societies in **Muslim or Christian** parts of Africa.
- Different mixes settled in different parts of the South, so each Black community had **its own blend** of languages, beliefs and customs. There was never one single "African culture."`,
      blocks: [],
      precheck: ask('About how many Africans were taken directly to what became the United States?',
        ['388,000', 'That is a small share of the whole trade.'],
        ['12.5 million', 'That is the number forced onto ships to all of the Americas.'],
        ['4 million', 'That is about how many people were enslaved in the U.S. by 1860, mostly born there.'],
        ['40,000', 'The true number is almost ten times larger.']),
      checkpoints: [
        ask('Which two regions sent nearly half of the captives brought to North America?',
          ['Senegambia and Angola', 'Together they were 47.4 percent.'],
          ['Ghana and Benin', 'Together they were only 14 percent.'],
          ['Nigeria and Mozambique', 'Together they were under 19 percent.'],
          ['Sierra Leone and Liberia', 'Together, with Côte d’Ivoire, they were about 17 percent.']),
        ask('What explains why Black communities in the South developed different cultures?',
          ['Each area received its own mix of African peoples', 'Different groups met in different places and combined their practices.'],
          ['Enslavers taught African languages in some states', 'Enslavers did not teach African languages.'],
          ['All captives came from a single kingdom', 'They came from many peoples across West and Central Africa.'],
          ['African culture was lost during the voyage', 'Languages, beliefs and practices survived and blended.']),
      ],
      revisit: 'Over 12.5 million people were taken; about 388,000 came directly to the U.S., 48% through Charleston. Senegambia and Angola sent nearly half.',
    },
    {
      id: '2.3',
      ced: 'LO 2.3.A–C',
      title: 'Capture, the Middle Passage, and West Africa',
      minutes: 5,
      summary:
        'The journey into slavery had three parts: the march to the coast, the Middle Passage, and a final passage inside the Americas. In West Africa the trade ' +
        'fed wars and took future leaders. Formerly enslaved writers told this story to end slavery.',
      body: String.raw`### A journey in three parts
1. **First passage:** capture and a march from the interior to the coast, up to several months. Many then waited in crowded coastal dungeons.
2. **Middle Passage:** the Atlantic crossing, up to **three months**. Captives faced beatings, sexual assault, disease and hunger. About **15%** died.
3. **Final passage:** quarantine, resale and transport inside the Americas. It could take as long as the first two parts together.

For most people, the Middle Passage meant permanent separation from home.

### What it did to West Africa
- The trade paid people to use **violence** against neighbors, and **firearms** from Europeans made wars worse.
- Some **coastal** states grew rich. Some **interior** states lived under constant threat.
- Some African leaders sold soldiers and **war captives** from rival groups to keep power.
- Societies lost the people who would have led, raised families and passed on traditions.

On the exam, avoid saying "Africans sold their own people." The captives were usually from **other** ethnic groups.

### Slave narratives
A **slave narrative** is a formerly enslaved person's account. It works as three things at once: **history, literature and a political text**. Its political goals were to:
- end slavery and the slave trade;
- show Black humanity;
- argue for including Black people in American society.

### Read two sources
**Olaudah Equiano**, *The Interesting Narrative* (1789), on reaching the coast as a boy:

> The first object which saluted my eyes when I arrived on the coast was the sea, and a slave ship, which was then riding at anchor, and waiting for its cargo.

He saw a ship. Then he learned that the "cargo" was people, including him. The word makes the reader see trade the way a captive did.

**Phillis Wheatley**, "On Being Brought from Africa to America" (1773):

> Some view our sable race with scornful eye,${'  '}
> "Their colour is a diabolic die."${'  '}
> Remember, Christians, Negroes, black as Cain,${'  '}
> May be refin'd, and join th' angelic train.

She uses her readers' own religion to argue that Black people are their spiritual equals. Wheatley was the first African American to publish a book of poetry.`,
      blocks: [
        plot('The journey into slavery',
          'Capture in the interior',
          'The march to the Atlantic coast',
          'Waiting in a coastal dungeon',
          'The Middle Passage across the ocean',
          'Quarantine and resale in a port',
          'Transport to a distant plantation'),
      ],
      precheck: ask('What was the Middle Passage?',
        ['The forced voyage across the Atlantic', 'It was the second of three parts and lasted up to three months.'],
        ['The march from inland Africa to the coast', 'That was the first passage.'],
        ['The move from the upper South to the lower South', 'That was the domestic trade, sometimes called the Second Middle Passage.'],
        ['The escape route to Canada', 'That was part of the Underground Railroad.']),
      checkpoints: [
        ask('How did the slave trade destabilize some West African societies?',
          ['It rewarded violence and took people who would have led', 'Wars grew worse and communities lost future leaders and parents.'],
          ['It ended all trade between coastal states', 'Some coastal states grew wealthy from trade.'],
          ['It brought millions of European settlers inland', 'Europeans mostly stayed at the coast in this period.'],
          ['It gave every kingdom equal power', 'Some states gained while others lived under threat.']),
        ask('Which purpose did slave narratives serve as political texts?',
          ['Persuading readers that slavery must end', 'They showed Black humanity to win support for abolition.'],
          ['Teaching captains how to sail to Africa', 'They were written against the trade, not for it.'],
          ['Proving that slavery treated people kindly', 'That was the claim they set out to disprove.'],
          ['Entertaining readers with invented heroes', 'They were first-person accounts of real lives.']),
      ],
      revisit: 'Three passages: to the coast, across the ocean (15% died), and inside the Americas. Narratives were history, literature and politics at once.',
    },
    {
      id: '2.4',
      ced: 'LO 2.4.A–C',
      title: 'Resistance on Slave Ships',
      minutes: 5,
      summary:
        'Captives resisted at sea with hunger strikes, by jumping overboard and by revolt. That made the trade costlier and changed how ships were built. ' +
        'Ship diagrams became a tool for abolitionists and, later, for Black artists.',
      body: String.raw`### How captives resisted
- **Alone:** refusing to eat, or trying to jump overboard rather than live enslaved
- **Together:** forming revolts, even when captives spoke different languages

Resistance made the trade **more expensive and more dangerous**. Shipbuilders added **barricades, nets and guns**.

### La Amistad, 1839
**Sengbe Pieh** (also called Joseph Cinque), a **Mende** man from Sierra Leone, led captives who took over the schooner *La Amistad*. This was more than 30 years after the U.S. banned the slave trade. After a two-year case, the **Supreme Court** ruled that the Mende captives were free. The trial won public sympathy for abolition.

### Reading a ship diagram
The famous diagram of the British ship ***Brookes*** shows rows of identical figures packed into the hold.

| What it shows | What it leaves out |
|---|---|
| A layout planned for profit | About **half** of the people really on board |
| Cramped, unsanitary space | Guns, nets and force-feeding tools |
| People as identical cargo | Names, faces and resistance |

This is a common exam move: say what a source shows, then what it hides.

### From diagram to protest to art
- In the 1700s and 1800s, Black and white **abolitionists** printed these diagrams to show how dehumanizing the voyage was.
- Since abolition, Black **artists** have reused the ship to face trauma and honor ancestors. In ***Stowage*** (1997), **Willie Cole** printed with an iron and ironing board. The board is the ship. The iron faces around it stand for the African peoples on board, whose descendants did household work for enslavers.`,
      blocks: [
        sort('Would a slave ship diagram usually show it?', ['Shown', 'Left out'],
          ['Captives placed in tight rows', 'Shown', 'The rows show a plan to carry as many people as possible.'],
          ['Nets to stop captives from jumping', 'Left out', 'Nets would reveal that people resisted.'],
          ['Guns kept by the crew', 'Left out', 'Weapons to control captives rarely appear.'],
          ['How little space each person had', 'Shown', 'This is why abolitionists used the diagrams.'],
          ['The true number of people aboard', 'Left out', 'Diagrams usually show only about half.'],
          ['Iron tools for force-feeding', 'Left out', 'They were used against hunger strikes.']),
      ],
      precheck: ask('What did resistance on slave ships lead owners to do?',
        ['Add barricades, nets and guns', 'Resistance changed ship design and raised costs.'],
        ['Stop the slave trade at once', 'The trade went on for centuries.'],
        ['Carry only volunteers', 'No one on these ships was a volunteer.'],
        ['Let captives sail the ships', 'Captives were held by force.']),
      checkpoints: [
        ask('What was the result of the Amistad case?',
          ['The Supreme Court freed the Mende captives', 'The two-year case also built support for abolition.'],
          ['The captives were returned to their buyers', 'The Court ruled that they were free.'],
          ['Congress ended slavery in every state', 'That took the Thirteenth Amendment in 1865.'],
          ['Spain declared war on the United States', 'No war came from the case.']),
        ask('Why should a historian be careful with a slave ship diagram?',
          ['It hides resistance and undercounts the captives', 'It shows about half of the people and rarely shows weapons or nets.'],
          ['It was drawn by the captives as a map', 'Diagrams show the enslavers’ view of people as cargo.'],
          ['It has no value as evidence', 'It is useful evidence of how the trade planned for profit.'],
          ['It shows that ships were comfortable', 'It shows cramped and unsanitary conditions.']),
      ],
      revisit: 'Captives resisted alone and together, which changed ship design. Diagrams show profit and crowding but leave out half the people and the resistance.',
    },
    {
      id: '2.5',
      ced: 'LO 2.5.A–C',
      title: 'Auctions and the Domestic Slave Trade',
      minutes: 6,
      summary:
        'After 1808 the slave trade moved inside the country. Cotton made enslaved people more valuable to planters in the lower South, and over one million ' +
        'people were sold or marched there from the upper South. It is called the Second Middle Passage.',
      body: String.raw`### The auction
Enslavers used **law** and **white supremacist belief** to treat people as property. At some auctions, people who resisted sale were whipped in front of their families.

Black writers described auctions in narratives and poems. They had two aims: to show the pain of being sold into the unknown, and to answer the claim that slavery was kind.

**Solomon Northup** was a free musician from New York who was kidnapped in 1841 and sold in Louisiana. In *Twelve Years a Slave* (1853) he describes a mother, Eliza, begging a buyer not to separate her from her children. The sale goes ahead. The scene answers the word "kind" better than an argument could.

### Why the trade moved inside the country
1. The **cotton gin** (1793) made cotton far more profitable.
2. The U.S. **banned the transatlantic trade in 1808**. After that, the enslaved population grew mostly through **childbirth**.
3. The government forced Indigenous nations off their land, including on the **Trail of Tears**. That opened land for cotton.
4. Planters in the lower South wanted more workers, so traders bought people in the upper South and sold them there.

| | Upper South | Lower South |
|---|---|---|
| **States** | Virginia, Tennessee, Kentucky, Arkansas, Missouri | South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana, Texas |
| **In this trade** | People taken from here | People sold to here |

### The Second Middle Passage
**Over one million** African Americans were displaced, many marched hundreds of miles on foot. That is more than two and a half times the number brought directly from Africa. It was the **largest forced migration in American history**.

### See it in the census
Move the year in the simulation. Compare Virginia with Mississippi and Alabama.`,
      blocks: [sim('census-lab', { preset: 'cotton' })],
      precheck: ask('What was the Second Middle Passage?',
        ['The forced move of enslaved people to the lower South', 'Over one million people were displaced.'],
        ['A second Atlantic route used after 1808', 'It took place inside the United States.'],
        ['The journey of freed people to Liberia', 'That was a separate and much smaller migration.'],
        ['The escape of families to Canada', 'It was forced by enslavers, not chosen.']),
      checkpoints: [
        ask('How did the enslaved population keep growing after 1808?',
          ['Mostly through the birth of children', 'Children of enslaved mothers were enslaved from birth.'],
          ['Mostly through legal imports from Africa', 'The federal ban in 1808 ended the legal trade.'],
          ['Mostly by enslaving free Northern workers', 'Kidnapping happened, but it was not the main cause.'],
          ['Mostly through European immigration', 'European immigrants were not enslaved.']),
        ask('Between 1830 and 1840, Virginia’s enslaved population fell while Mississippi’s tripled. What best explains this?',
          ['People were sold from the upper to the lower South', 'The cotton boom drove the domestic slave trade.'],
          ['Virginia ended slavery in 1835', 'Slavery stayed legal in Virginia until the Civil War.'],
          ['Mississippi reopened trade with Africa', 'That trade had been banned since 1808.'],
          ['The census stopped counting Virginia', 'Virginia was counted every ten years.']),
      ],
      revisit: 'Cotton plus the 1808 ban moved the trade inside the country. Over one million people were forced from the upper to the lower South.',
    },
    {
      id: '2.6',
      ced: 'LO 2.6.A–C',
      title: 'Labor, Culture, and Economy',
      minutes: 5,
      summary:
        'Enslaved people did farm, household and skilled work. The gang system shaped work songs; the task system left more room for languages like Gullah. ' +
        'Slavery made wealth for the North and South, and shut Black families out of it.',
      body: String.raw`### Many kinds of work
Enslaved people of all ages did **domestic, agricultural and skilled** labor, in cities and in the country. Some were held by **churches, factories and colleges** rather than by one person.

Many brought skills from Africa: **blacksmithing, basket-weaving, and growing rice and indigo**. Others became painters, carpenters, tailors, musicians and healers. Enslavers profited from these skills. African Americans also used them to survive and to build community.

### Two labor systems
| | Gang system | Task system |
|---|---|---|
| **Crops** | Cotton, sugar, tobacco | Rice, indigo |
| **How** | In groups, sunup to sundown | Alone, until a daily quota is met |
| **Supervision** | Overseer watching | Less |
| **Culture** | **Work songs** in English with syncopated rhythms to keep pace | African-based languages lasted, such as **Gullah** in the Carolina lowcountry |

The link matters more than the list: **less supervision left more room to keep African languages**.

### Who gained from slavery?
- **North and South depended on each other.** Northern cities with little part in the slave trade still profited from the slave economy.
- Enslaved people were **foundational** to the American economy but were cut off from the wealth they made.
- They had **no wages** to pass on and **no legal right to own property**. Over centuries this built a deep racial **wealth gap**.

### Read an object
The **rice fanner basket** (about 1863) was used to separate rice from its husks. Its coiled design looks like baskets still made in **Senegal and Angola**. That makes it evidence that Africans brought knowledge, and not just labor.`,
      blocks: [
        sort('Gang system or task system?', ['Gang system', 'Task system'],
          ['Cotton fields', 'Gang system', 'Cotton, sugar and tobacco were worked in gangs.'],
          ['Rice fields in the lowcountry', 'Task system', 'Rice and indigo were worked by task.'],
          ['An overseer watches from sunup to sundown', 'Gang system', 'Gang labor was closely supervised.'],
          ['Work ends when a daily quota is met', 'Task system', 'Each person had a set task.'],
          ['Songs set the pace of the group', 'Gang system', 'Work songs with syncopated rhythms came from gang labor.'],
          ['Gullah develops', 'Task system', 'Less oversight helped people keep African-based language.']),
      ],
      precheck: ask('Which crop was usually grown under the task system?',
        ['Rice', 'Rice and indigo were worked by daily task.'],
        ['Cotton', 'Cotton was worked in gangs.'],
        ['Sugar', 'Sugar was worked in gangs.'],
        ['Tobacco', 'Tobacco was worked in gangs.']),
      checkpoints: [
        ask('Why did Gullah develop in areas that used the task system?',
          ['Less supervision let people keep African-based speech', 'Workers there had more room to use and blend languages.'],
          ['Overseers taught it to speed up the work', 'Overseers did not teach African-based languages.'],
          ['Only one African people lived there', 'Gullah blends several West African languages with English.'],
          ['State law required its use on farms', 'No such law existed.']),
        ask('Which evidence best supports the claim that slavery widened the racial wealth gap?',
          ['Enslaved people could not earn wages or legally own property', 'With nothing to pass on, families were shut out of wealth for generations.'],
          ['Some enslaved people worked in cities', 'Where people worked does not show how wealth was divided.'],
          ['Work songs used syncopated rhythms', 'That is evidence about culture.'],
          ['Rice was grown in the Carolinas', 'That names a crop, not who gained from it.']),
      ],
      revisit: 'Gang: cotton, sugar, tobacco, overseer, work songs. Task: rice, indigo, quota, Gullah. Slavery enriched North and South and shut out Black families.',
    },
    {
      id: '2.7',
      ced: 'LO 2.7.A–B',
      title: 'Slavery and American Law',
      minutes: 6,
      summary:
        'Slave codes made slavery race-based, inherited and lifelong. They grew harsher after resistance, as in South Carolina in 1740. ' +
        'The Constitution protected slavery without naming it, and Dred Scott (1857) denied Black people citizenship.',
      body: String.raw`### The Constitution avoids the word
The Constitution never says "slave" or "slavery." An early draft did, and the word was removed. It first appears in the **Thirteenth Amendment**, which ended slavery.

| Clause | Its words | What it did |
|---|---|---|
| **Article I, Section 2** | "three fifths of all other Persons" | Counted enslaved people toward a state's seats in Congress |
| **Article IV, Section 2** | "Person held to Service or Labour" | Required that people who escaped be returned |

### Slave codes
**Slave codes** defined chattel slavery as **race-based, inherited and lifelong**. They limited movement, meetings, weapons and even fine clothing. Such codes existed across the Americas, such as the French **Code Noir** and the Spanish **Código Negro**.

They also **hardened the color line**: white people were protected from enslavement because of their race, and Black people were denied chances because of theirs.

### South Carolina, 1740
After the **Stono Rebellion** (1739), South Carolina rewrote its code. The new code:
- presumed that all Black people were enslaved;
- banned gathering, **drumming**, learning to read, running away and rebelling;
- set **death** as the penalty for defending oneself against an attack by a white person.

The pattern to remember: **resistance came first, and the harsher law was the answer.**

### Free states were not equal states
- Some free states **barred** free Black people from moving in.
- New York limited Black men's vote. Ohio banned Black testimony against white people.
- By 1860, Black men could vote on equal terms only in five New England states: Maine, Vermont, New Hampshire, Massachusetts and Rhode Island. Few others opened the vote before the **Fifteenth Amendment** (1870). The course names Wisconsin and Iowa.

### Dred Scott v. Sandford, 1857
Dred Scott sued for freedom because he had lived in free territory. The Supreme Court ruled that African Americans, enslaved or free, **were not and could never be citizens**. Chief Justice **Roger Taney** wrote that Black people had been seen as having

> no rights which the white man was bound to respect.

The **Thirteenth, Fourteenth and Fifteenth Amendments** later overturned the decision.`,
      blocks: [
        timeline('Law and slavery', [
          [1724, 'Louisiana’s Code Noir'],
          [1739, 'The Stono Rebellion'],
          [1740, 'South Carolina’s harsher slave code'],
          [1787, 'The Constitution is written without the word “slavery”'],
          [1857, 'Dred Scott denies Black citizenship'],
          [1865, 'The Thirteenth Amendment ends slavery'],
        ]),
      ],
      precheck: ask('Where does the word “slavery” first appear in the U.S. Constitution?',
        ['In the Thirteenth Amendment', 'It names slavery in order to abolish it.'],
        ['In Article I, Section 2', 'That clause says “all other Persons.”'],
        ['In Article IV, Section 2', 'That clause says “Person held to Service or Labour.”'],
        ['In the Bill of Rights', 'The first ten amendments never mention slavery.']),
      checkpoints: [
        ask('Why did South Carolina pass a new slave code in 1740?',
          ['To prevent more revolts after the Stono Rebellion', 'Its bans on gathering, drumming and reading targeted ways to organize.'],
          ['To prepare for the end of slavery', 'It made slavery harsher.'],
          ['To follow an order from the U.S. Congress', 'The United States did not exist yet.'],
          ['To let free Black men vote', 'It presumed that Black people were enslaved.']),
        ask('What did the Supreme Court decide in Dred Scott v. Sandford?',
          ['African Americans could not be U.S. citizens', 'The ruling covered both free and enslaved people.'],
          ['Slavery was illegal in the territories', 'The Court ruled the opposite.'],
          ['Scott was free because he had lived in a free state', 'The Court rejected his claim.'],
          ['Free Black men could vote in every state', 'The Fifteenth Amendment addressed voting in 1870.']),
      ],
      revisit: 'Slave codes: race-based, inherited, lifelong. Stono (1739) led to the 1740 code. Dred Scott (1857) denied citizenship until the Reconstruction Amendments.',
    },
    {
      id: '2.8',
      ced: 'LO 2.8.A–B',
      title: 'Race and the Reproduction of Status',
      minutes: 5,
      summary:
        'A 1662 Virginia law gave a child the status of the mother, which made slavery inherited. Race is a social idea that grew up alongside slavery, ' +
        'and laws, not biology, drew its lines.',
      body: String.raw`### Partus sequitur ventrem
The Latin means "that which is born follows the womb." A child's legal status came from the **mother**. Virginia passed it in **1662**, and the other colonies followed. The act said children born in the colony would be

> held bond or free only according to the condition of the mother.

### What came first
English common law gave a child the **father's** status. In **1656**, **Elizabeth Key**, who had an enslaved mother and a white father, sued for freedom and won. She was the first Black woman in North America to do so. Virginia changed the rule six years later.

### What partus did
- It made slavery **hereditary**.
- It cancelled Black parents' claims to their own children.
- It stopped mixed-race children from gaining a free father's status.
- It let male enslavers **deny responsibility** for children they fathered, most often through assault, and profit from those children.

${steps({
        title: 'Same family, two rules: the father is free and English, the mother is enslaved. What is the child’s status?',
        steps: [
          { title: 'Under English common law', body: 'Status follows the **father**. The child is free. This helped Elizabeth Key.' },
          { title: 'Under the 1662 Virginia law', body: 'Status follows the **mother**. The child is enslaved.' },
          { title: 'Who gains from the change?', body: 'The enslaver. He now owns the child, and he owes that child nothing, even if he is the father.' },
        ],
        answer: 'Free before 1662, enslaved after. The law was changed to keep people in slavery.',
      })}

### Race as a social construct
In this field, race is understood as **socially constructed**. It is not based on clear biological lines. There is **more genetic difference within** racial groups than between them. Ideas about racial "types" grew up together with slavery.

- **Phenotype** (skin color, hair texture) shapes how race is seen.
- During slavery, **law** also set race, whatever a person looked like.
- **Hypodescent** gave a mixed-race person the lower-ranked status. Before the Civil War, states used different fractions of ancestry.
- The **one-drop rule** (late 1800s and 1900s) classed a person with **any** African ancestry as Black.

These rules kept many people from fully claiming their European or Indigenous heritage.

### Read a source
"Am I Not a Woman and a Sister?" (printed in *The Liberator*, 1849) shows a kneeling, chained woman. It asks readers to see a **woman** and a **relative**, two things that partus denied.`,
      blocks: [],
      precheck: ask('Under partus sequitur ventrem, a child’s status came from whom?',
        ['The mother', 'If she was enslaved, her child was too.'],
        ['The father', 'That was the older English rule.'],
        ['The nearest church', 'Churches did not set legal status.'],
        ['The colony’s governor', 'The law set it at birth.']),
      checkpoints: [
        ask('What does it mean to say race is socially constructed?',
          ['People and laws created its categories', 'The lines come from society, not from clear biological divisions.'],
          ['Race has no effect on people’s lives', 'A social idea can shape rights, safety and wealth.'],
          ['Races are separate biological species', 'There is more genetic difference within groups than between them.'],
          ['Every society has used the same categories', 'Even U.S. states defined race differently.']),
        ask('How does Elizabeth Key’s case help explain the 1662 law?',
          ['She won her freedom, and lawmakers then closed that path', 'It shows law changing in response to Black people’s efforts to be free.'],
          ['She lost, so lawmakers kept the old rule', 'She won in 1656.'],
          ['She asked lawmakers to pass the act', 'The act hurt people in her position.'],
          ['She proved that slavery was already hereditary', 'Her father’s status helped her case, so the rule was not yet settled.']),
      ],
      revisit: 'Partus (1662) passed slavery from mother to child. Race is socially constructed; hypodescent and the one-drop rule were legal and social rules, not biology.',
    },
    {
      id: '2.9',
      ced: 'LO 2.9.A–C',
      title: 'Creating African American Culture',
      minutes: 5,
      summary:
        'African Americans blended African traditions with local ones in quilts, pottery, instruments, languages and music. Spirituals carried faith, protest ' +
        'and sometimes coded messages, and led toward gospel and the blues.',
      body: String.raw`### Blended, not copied
African American culture drew on **African ancestors**, community, and local **European and Indigenous** cultures.

| Form | African link | New in America |
|---|---|---|
| **Quilts, pottery** | African design | Storytelling and memory keeping |
| **Banjo, gourd rattles, drums** | West African instruments | Built from local materials |
| **Gullah** | West African languages | Mixed with English |
| **Spirituals** | Call and response, clapping, improvisation, syncopation | Christian hymns and Bible themes |

A shared trade language is a **lingua franca**. Many Africans already used one, so building a new **creole** language continued a familiar practice.

### Music's family tree
- **Hymns + African performance style → spirituals → gospel and blues.**
- Senegambians and West Central Africans came to Louisiana in large numbers. The blues uses the same musical system as the **fodet** of Senegambia.

### What spirituals did
**Spirituals** are also called sorrow songs or jubilee songs. They:
1. expressed hardship and hope;
2. resisted the claim that enslaved people were less than human;
3. carried **information**, such as warnings and plans to escape.

Their words often had a **double meaning**.

> Steal away, steal away, steal away to Jesus!${'  '}
> Steal away, steal away home,${'  '}
> I ain't got long to stay here.

One meaning is religious: heaven is near. The other can be practical: get ready to leave.

### Read two more sources
- **Frederick Douglass**, *My Bondage and My Freedom* (1855), corrects people who heard singing as happiness: "The songs of the slave represent the sorrows, rather than the joys, of his heart."
- **David Drake**, an enslaved potter in South Carolina, wrote short poems on his jars and signed them. Reading and writing were forbidden to him, so each jar is both craft and **defiance**.`,
      blocks: [
        cards(
          ['Gullah', 'A creole language of the Carolina and Georgia coast that mixes West African languages with English'],
          ['Lingua franca', 'A common language used by people who speak different languages'],
          ['Call and response', 'A leader sings or speaks and the group answers; an African performance style kept in spirituals'],
          ['Spirituals', 'Songs of sorrow and hope that joined Christian themes with African musical style'],
          ['Fodet', 'A Senegambian musical form whose system matches that of the blues'],
          ['David Drake', 'Enslaved South Carolina potter who wrote poems on his jars despite bans on literacy'],
          ['Ring shout', 'A sacred dance and song in a circle, kept by Gullah Geechee communities'],
        ),
      ],
      precheck: ask('What did spirituals combine?',
        ['Christian themes and African musical style', 'They joined hymns with call and response, clapping and syncopation.'],
        ['Spanish opera and Irish dance', 'Those were not their sources.'],
        ['Military marches and court music', 'They grew from religious life and African traditions.'],
        ['Jazz and hip-hop', 'Those came much later and grew from earlier Black music.']),
      checkpoints: [
        ask('A spiritual about “going home” could mean heaven or an escape. What is this called?',
          ['Double meaning', 'Biblical words could also signal a chance to run away.'],
          ['Hypodescent', 'That is a rule about racial classification.'],
          ['Moral suasion', 'That is a strategy of persuading people that slavery is wrong.'],
          ['Manumission', 'That is release from slavery.']),
        ask('What was Douglass’s point about the songs of enslaved people?',
          ['They expressed sorrow, though listeners took them for joy', 'He corrects people who used the songs to call slavery happy.'],
          ['They proved that enslaved people were content', 'This is the mistake he is correcting.'],
          ['They had no meaning beyond entertainment', 'He describes them as the sorrows of the heart.'],
          ['They were written by enslavers', 'Enslaved people created them.']),
      ],
      revisit: 'Culture blended African, European and Indigenous sources. Spirituals held sorrow, hope and coded plans, and led to gospel and the blues.',
    },
    {
      id: '2.10',
      ced: 'LO 2.10.A',
      title: 'Identity and the Question of Naming',
      minutes: 4,
      summary:
        'In the early 1800s many Black Americans stopped calling themselves “African.” More of them were born in the U.S., and they were answering a white-led ' +
        'group that wanted to send them to Africa. Names were a political choice.',
      body: String.raw`### Why the word changed
Until the late 1820s, "**African**" was the most common term for people of African descent in the United States. Two things changed that.

1. **Who people were.** After the 1808 ban, a smaller and smaller share of African Americans had been born in Africa.
2. **What others wanted.** White leaders founded the **American Colonization Society** (ACS) to send free Black people to Africa. Many Black people answered by stressing that they were **American**, and they dropped the word "African."

Dropping the word was not shame about Africa. It was an argument: *we were born here, and we will not be sent away.*

### Terms over time
An **ethnonym** is a name for an ethnic group, racial group or nationality. From the 1800s on, people have used many, such as **Colored, Afro-American, African American** and **Black**. In **1988**, **Rev. Jesse Jackson** promoted "African American" to name a shared heritage.

### Where the debate happened
- **Newspapers:** *Freedom's Journal*, *The Liberator* and *The Colored American* printed letters arguing over names.
- **Colored Conventions:** political meetings held across the U.S. and Canada from the 1830s on.

The letters disagree with each other. That is useful on the exam: use them to show that Black communities **debated** identity and did not speak with one voice.`,
      blocks: [],
      precheck: ask('What did the American Colonization Society want?',
        ['To move free Black people to Africa', 'It was led by white people and most Black leaders opposed it.'],
        ['To win the vote for Black men', 'It wanted free Black people to leave the country.'],
        ['To bring back the Atlantic slave trade', 'It focused on removing free Black people.'],
        ['To publish Black newspapers', 'Black editors ran papers such as Freedom’s Journal.']),
      checkpoints: [
        ask('Why did many Black Americans reject the word “African” by the 1830s?',
          ['To insist that they belonged in the United States', 'It answered a movement that wanted to send them away.'],
          ['Because Congress banned the word', 'No law did this. It was a community choice.'],
          ['Because most of them had just arrived from Africa', 'The share born in Africa was falling.'],
          ['Because they supported colonization', 'Many rejected the word to oppose colonization.']),
        ask('Which change in population helped shift the terms people used?',
          ['Fewer African Americans had been born in Africa', 'After 1808 most were born in the United States.'],
          ['Most African Americans moved to Canada', 'Some did, but not most.'],
          ['The free Black population disappeared', 'It grew during this period.'],
          ['The number born in Africa rose sharply', 'That share declined after the 1808 ban.']),
      ],
      revisit: 'After 1808 and the founding of the ACS, many dropped “African” to claim an American identity. Names were debated in newspapers and Colored Conventions.',
    },
    {
      id: '2.11',
      ced: 'LO 2.11.A',
      title: 'The Stono Rebellion and Fort Mose',
      minutes: 4,
      summary:
        'Spanish Florida offered freedom to people who escaped British colonies and became Catholic. Fort Mose (1738) was the first sanctioned free Black town ' +
        'in what is now the U.S. That promise helped inspire the Stono Rebellion (1739).',
      body: String.raw`### Freedom to the south
The first escape route many people used ran **south**. From the 1600s, enslaved people fled Georgia and the Carolinas for **St. Augustine**, in **Spanish Florida**. Spain offered freedom to those who converted to **Catholicism**.

Spain had its own reason: every escape weakened its British rival.

### Fort Mose, 1738
- The governor of Spanish Florida set up a fortified town, **Fort Mose**.
- Its leader was **Francisco Menéndez**, a Senegambian who had fought the English in the Yamasee War and found refuge in St. Augustine.
- It was the **first sanctioned free Black town** in what is now the United States.

### The Stono Rebellion, 1739
- In South Carolina, **Jemmy**, an enslaved man from the Angola region, led nearly **100** people.
- They set fire to plantations and marched toward Spanish Florida.
- Many came from the **Kingdom of Kongo**. They spoke Portuguese and knew Catholicism, so Florida's offer made sense to them. This connects back to Unit 1.

### The response, 1740
South Carolina passed its harsh **slave code**. A month later, British forces invaded Florida and in time destroyed Fort Mose.

### Read a source
In a 1739 letter, Florida's governor tells the king that people who escaped from the British have arrived and been given freedom. His **audience** is the king, so he presents the policy as good for Spain. The letter shows real freedom, offered for a **strategic** reason.`,
      blocks: [
        plot('Freedom in Florida: cause and effect',
          'Spanish Florida offers freedom to people who become Catholic',
          'Fort Mose is founded under Francisco Menéndez',
          'Jemmy leads the Stono Rebellion toward Florida',
          'South Carolina passes a harsher slave code',
          'British forces invade Florida and destroy Fort Mose'),
      ],
      precheck: ask('What was Fort Mose?',
        ['A free Black town in Spanish Florida', 'It was founded in 1738 and led by Francisco Menéndez.'],
        ['A slave market in Charleston', 'It was a refuge from slavery.'],
        ['A British fort in Virginia', 'British forces destroyed it.'],
        ['A Union Army camp', 'It existed more than a century before the Civil War.']),
      checkpoints: [
        ask('Why did many Stono rebels head for Spanish Florida?',
          ['It promised freedom to people who became Catholic', 'Many were from Kongo and already knew Catholicism.'],
          ['It had no slavery and no colonial government', 'It was a Spanish colony, and Spain did practice slavery.'],
          ['It was the nearest British city', 'It was Spanish, which is why it was a refuge.'],
          ['It paid soldiers to return to Africa', 'The offer was freedom in Florida.']),
        ask('What did Spain gain by offering asylum?',
          ['It weakened its British rivals', 'Escapes hurt British colonies, and free Black settlers helped defend Florida.'],
          ['It ended slavery across its empire', 'Slavery went on in Spanish colonies.'],
          ['It won control of South Carolina', 'South Carolina stayed British.'],
          ['It kept Fort Mose safe from attack', 'British forces destroyed the fort.']),
      ],
      revisit: 'Spanish asylum led to Fort Mose (1738) and helped inspire Stono (1739). The answer was the 1740 slave code and the attack on Fort Mose.',
    },
    {
      id: '2.12',
      ced: 'LO 2.12.A–C',
      title: 'Legacies of the Haitian Revolution',
      minutes: 6,
      summary:
        'From 1791 to 1804 enslaved people in Saint-Domingue overthrew French rule and slavery and founded Haiti. It led to the Louisiana Purchase, frightened ' +
        'enslavers, inspired other revolts and became a lasting symbol of Black freedom.',
      body: String.raw`### Why it stands alone
The **Haitian Revolution (1791–1804)** is the **only** uprising of enslaved people that overthrew a colonial, slaveholding government. The French colony of **Saint-Domingue** became **Haiti**, a Black republic without slavery and the **second independent nation in the Americas**, after the United States.

### Effects around the world
| Place | Effect |
|---|---|
| **France** | Lost its richest colony; ended slavery in its empire from 1794 to 1802, then brought it back |
| **United States** | France sold the **Louisiana Territory**, nearly doubling the country and opening land to slavery |
| **U.S. cities** | White planters and enslaved refugees arrived; fear of revolt fed support for the **Alien and Sedition Acts** (1798) |
| **Cuba, Brazil, U.S.** | Took over sugar production that Haiti had lost |
| **Haiti** | Had to pay France for recognition for about **122 years**, which held back its growth |

There is a hard irony here. A victory **over** slavery gave the United States land where slavery **spread**.

### Maroons in the revolution
**Maroons** were people who escaped slavery and set up free communities. They carried news between groups and organized attacks. Many fighters had been **soldiers in Kongo's civil wars** before they were enslaved.

### What it inspired
- **Louisiana Slave Revolt** (1811), one of the largest in the U.S.
- **Malê Uprising** (1835), a revolt by enslaved Muslims in Brazil.
- Many African Americans saw in Haiti what the **American Revolution** had promised and not delivered.

### Read three sources
- **Haiti's constitution (1805)** declared that all Haitians would be known as **Black**. In most of the Atlantic world, "Black" marked an outsider. Here it meant **citizen**.
- **Frederick Douglass**, a former U.S. minister to Haiti, spoke at the 1893 World's Fair. He said Haiti's fight for freedom had served Black people everywhere.
- **Jacob Lawrence** painted Toussaint L'Ouverture as a commander and planner, nearly 200 years later. The subject shows how long Haiti's meaning lasted.`,
      blocks: [
        sort('Where did the Haitian Revolution have this effect?', ['Haiti', 'United States', 'France'],
          ['Slavery ended for good and a republic was founded', 'Haiti', 'It was the first Black republic in the Americas.'],
          ['The country nearly doubled in size', 'United States', 'This was the Louisiana Purchase.'],
          ['It lost its most profitable colony', 'France', 'Saint-Domingue had been its richest colony.'],
          ['Payments for recognition slowed growth for 122 years', 'Haiti', 'France demanded money in return for recognition.'],
          ['Fear of revolt helped pass the Alien and Sedition Acts', 'United States', 'Refugees brought news of the uprising to U.S. cities.'],
          ['Slavery was abolished in 1794, then restored in 1802', 'France', 'The change covered colonies such as Guadeloupe and Martinique.']),
      ],
      precheck: ask('What makes the Haitian Revolution unique?',
        ['Enslaved people overthrew the colonial government', 'It is the only uprising of enslaved people to do this.'],
        ['It was the first revolution in the Americas', 'The American Revolution came earlier.'],
        ['It was won without any fighting', 'It lasted 13 years and cost many lives.'],
        ['It joined Haiti to the United States', 'Haiti became independent.']),
      checkpoints: [
        ask('How did the Haitian Revolution affect slavery in the United States?',
          ['It led to a land purchase where slavery then spread', 'France’s losses pushed Napoleon to sell the Louisiana Territory.'],
          ['It ended slavery in the South by 1804', 'Slavery grew in the South after 1804.'],
          ['It had no effect outside the Caribbean', 'It changed U.S. land, laws and fears.'],
          ['It led Congress to recognize Haiti at once', 'The United States did not recognize Haiti until 1862.']),
        ask('Why did Haiti’s 1805 constitution call all citizens Black?',
          ['To make “Black” mean belonging and unity', 'It reversed the usual meaning and removed divisions by color.'],
          ['To limit citizenship to people born in Africa', 'It covered citizens of many backgrounds.'],
          ['To bring back the French color laws', 'It rejected them.'],
          ['To invite France to return', 'Haiti had just won its independence.']),
      ],
      revisit: 'Haiti (1791–1804): the only successful overthrow by enslaved people. Effects: Louisiana Purchase, fear and new laws, revolts in 1811 and 1835, a lasting symbol.',
    },
    {
      id: '2.13',
      ced: 'LO 2.13.A–B',
      title: 'Resistance and Revolts in the United States',
      minutes: 5,
      summary:
        'Resistance happened every day, from slowing work to running away, and sometimes in open revolt. Churches helped people organize. ' +
        'Major revolts run from 1526 to the Creole mutiny in 1841.',
      body: String.raw`### Every day
Enslaved people resisted **continually**. They slowed their work, broke tools, stole food and ran away. These small acts kept the larger push for abolition alive.

**Churches and religious services** were places to gather, mourn, celebrate and share information. In the North they were also centers of political organizing.

### Open revolt
| Year | What happened |
|---|---|
| **1526** | Africans brought by the Spanish to the South Carolina–Georgia coast led the **earliest known slave revolt** in what is now the U.S. and escaped into Indigenous communities |
| **1811** | **Charles Deslondes** led up to **500** people toward New Orleans in the **German Coast Uprising**, the largest slave revolt on U.S. soil |
| **1822** | **Denmark Vesey** planned a revolt in Charleston; it was discovered first |
| **1831** | **Nat Turner** led a revolt in Virginia |
| **1841** | **Madison Washington** led a mutiny on the ship ***Creole*** and sailed to the Bahamas, where Britain had ended slavery; nearly **130** people became free |

### What made revolt possible
- **Military experience.** The trade had brought many former African soldiers to the same places.
- **Haiti's example**, which inspired Deslondes.
- **Religion.** It inspired Vesey and Turner, and abolitionists such as **Maria W. Stewart** and **Henry Highland Garnet**.

### Read a source
In **1802**, President Thomas Jefferson wrote to **Rufus King**, the U.S. minister in Britain, after a planned revolt in Virginia. He asked whether people involved could be sent to the British colony of **Sierra Leone**.

The letter was not written to praise resistance, yet it proves its power. The **president** was looking for ways to remove people who might rebel.`,
      blocks: [
        timeline('Revolts and mutinies', [
          [1526, 'Africans revolt against the Spanish on the Carolina–Georgia coast'],
          [1739, 'The Stono Rebellion'],
          [1811, 'The German Coast Uprising led by Charles Deslondes'],
          [1822, 'Denmark Vesey’s plan in Charleston'],
          [1831, 'Nat Turner’s rebellion in Virginia'],
          [1841, 'The Creole mutiny led by Madison Washington'],
        ]),
      ],
      precheck: ask('Which is an example of daily resistance?',
        ['Breaking tools to slow the work', 'Small, constant acts were the most common kind of resistance.'],
        ['The mutiny on the Creole', 'That was an open revolt.'],
        ['The Louisiana Purchase', 'That was a land deal between governments.'],
        ['The Dred Scott decision', 'That was a court ruling against Black citizenship.']),
      checkpoints: [
        ask('Why did Madison Washington sail the Creole to the Bahamas?',
          ['Britain had ended slavery there', 'Nearly 130 people gained their freedom.'],
          ['It was the ship’s planned destination', 'The ship was going from Virginia to New Orleans.'],
          ['Spain offered land to its crew', 'The Bahamas were British.'],
          ['The U.S. Navy ordered the ship there', 'Washington had seized the ship.']),
        ask('What does Jefferson’s 1802 letter to Rufus King show?',
          ['U.S. leaders took the threat of revolt seriously', 'He was looking for a place to send people accused of planning one.'],
          ['Jefferson supported immediate abolition', 'He wanted to remove rebels, not end slavery.'],
          ['Resistance had ended by 1802', 'Major revolts came after it.'],
          ['Sierra Leone was a U.S. state', 'It was a British colony in West Africa.']),
      ],
      revisit: 'Daily resistance was constant. Revolts: 1526, Stono 1739, Deslondes 1811, Vesey 1822, Turner 1831, Creole 1841. Religion and Haiti inspired many.',
    },
    {
      id: '2.14',
      ced: 'LO 2.14.A–C',
      title: 'Black Organizing: Freedom, Women’s Rights, and Education',
      minutes: 4,
      summary:
        'Free Black communities built mutual-aid societies, schools and churches. Black women such as Maria W. Stewart spoke in public about race and gender ' +
        'together, which shaped both abolition and the women’s movement.',
      body: String.raw`### Free Black communities
- By **1860**, free people were about **12%** of the Black population.
- More free Black people lived in the **South** than in the North. This surprises many students.
- Communities grew in cities such as **Philadelphia, New York and New Orleans**.
- **Mutual-aid societies** pooled money for Black schools, businesses and independent churches. They also supported writers and speakers.

### Maria W. Stewart
In the 1830s, Stewart became the **first Black woman to publish a political manifesto** and one of the first American women to give a public speech.

In **"Why Sit Here and Die"** (Boston, 1832), she tells her audience that freedom in the North was not enough. Free Black women could find only service work, whatever their talent.

- **Claim:** Northern prejudice traps free Black people in poverty.
- **Evidence:** she asked white business owners to hire Black girls, and they refused, afraid of losing customers.
- **Purpose:** to push listeners to act.

### Two kinds of discrimination at once
Black women faced **race and gender** discrimination **together**. White women's groups often ignored race, and abolitionist groups often ignored women. Black women activists named the overlap, which today is called **intersectionality**.

Their work:
- advanced **abolition** and the first wave of **feminism**;
- opened a path to the women's **suffrage** movement;
- raised questions about race, gender and class that are still debated.`,
      blocks: [],
      precheck: ask('What did mutual-aid societies do?',
        ['Pooled money for schools, churches and businesses', 'They let free Black communities support themselves.'],
        ['Sold land to the federal government', 'They funded community needs.'],
        ['Returned people who had escaped slavery', 'They helped Black communities.'],
        ['Organized voyages for the slave trade', 'They worked against slavery.']),
      checkpoints: [
        ask('What was Maria W. Stewart arguing in “Why Sit Here and Die”?',
          ['Prejudice in the North kept free Black people from good work', 'She said that freedom without opportunity was not enough.'],
          ['Free Black people in the North had full equality', 'She described the doors that were closed to them.'],
          ['Women should stay out of public life', 'She was speaking in public herself.'],
          ['Slavery had already ended in the South', 'It lasted until 1865.']),
        ask('Why is the activism of Black women such as Stewart seen as distinct?',
          ['It addressed race and gender discrimination together', 'They named an overlap that other movements often missed.'],
          ['It supported slavery in the border states', 'These activists were abolitionists.'],
          ['It focused only on winning elections', 'Women could not vote, and their aims were broader.'],
          ['It began after the Nineteenth Amendment', 'Stewart was speaking in the 1830s.']),
      ],
      revisit: 'Mutual aid built Black schools and churches. Maria W. Stewart (1830s) linked race and gender, shaping abolition and women’s rights.',
    },
    {
      id: '2.15',
      ced: 'LO 2.15.A–B',
      title: 'Maroon Societies',
      minutes: 4,
      summary:
        'Maroons escaped slavery and built hidden, self-governing communities across the Americas, called palenques in Spanish America and quilombos in Brazil. ' +
        'Some fought wars against colonial governments to stay free.',
      body: String.raw`### What a maroon community was
- **Who:** people who freed themselves, and children born free there
- **Where:** remote places that were hard to reach, such as swamps, mountains and forests
- **Life:** African-based languages and practices blended and grew
- **Danger:** illness, hunger and the constant threat of capture

Some lasted only a few years. Others lasted a century.

### Where
| Place | Name or example |
|---|---|
| **United States** | **Great Dismal Swamp**, between Virginia and North Carolina; also within Indigenous communities |
| **Spanish America** | ***palenques*** |
| **Brazil** | ***quilombos***; **Palmares**, the largest, lasted nearly 100 years |

*Quilombo* comes from **kilombo**, "war camp" in Kimbundu, a language of West Central Africa. In Unit 1 you met **Queen Njinga**, who built one in Angola.

### Maroon wars
A **maroon war** is different from a **slave revolt**. In a revolt, people try to **win** freedom. In a maroon war, people who are already free fight to **keep** it.

- **Bayano** fought the Spanish in **Panama** in the 1500s.
- **Queen Nanny** led maroons against the English in **Jamaica** in the 1700s.

Some maroons signed **treaties**. A colony would recognize their freedom, and in return they had to help put down slave revolts. Freedom for one group could come at a cost to another.

### Read a source
European artists drew Jamaica's maroons in the 1790s and early 1800s as armed men waiting in ambush. Ask who made the picture and who bought it. It shows maroon skill in battle, but through the eyes of people who **feared** them. It leaves out farms, families and government.`,
      blocks: [
        cards(
          ['Maroons', 'People who escaped slavery and formed free communities, and their children'],
          ['Palenque', 'A maroon community in Spanish America'],
          ['Quilombo', 'A maroon community in Brazil'],
          ['Palmares', 'Brazil’s largest quilombo; it lasted nearly 100 years'],
          ['Great Dismal Swamp', 'Home to maroons between Virginia and North Carolina'],
          ['Bayano', 'Led maroon wars against the Spanish in Panama in the 1500s'],
          ['Queen Nanny', 'Led maroons against the English in Jamaica in the 1700s'],
        ),
      ],
      precheck: ask('Where did maroons usually build their communities?',
        ['In remote places that were hard to reach', 'Swamps, mountains and forests kept enslavers away.'],
        ['In the center of port cities', 'That would have made capture easy.'],
        ['On the plantations they had left', 'They went where enslavers could not easily follow.'],
        ['On ships in the Atlantic', 'They were settlements on land.']),
      checkpoints: [
        ask('How did a maroon war differ from a slave revolt?',
          ['Maroons fought to protect freedom they already had', 'Revolts aimed to win freedom from slavery.'],
          ['Maroon wars were fought only in Africa', 'They took place across the Americas.'],
          ['Maroons fought on the side of enslavers from the start', 'They fought colonial governments, though some later signed treaties.'],
          ['Slave revolts never involved violence', 'Many did.']),
        ask('What did some treaties require maroons to do?',
          ['Help put down slave rebellions', 'Colonies recognized their freedom in exchange.'],
          ['Return to slavery after ten years', 'The treaties recognized their freedom.'],
          ['Move to the Great Dismal Swamp', 'That was a separate community in North America.'],
          ['Stop farming their own land', 'Treaties generally left them their land.']),
      ],
      revisit: 'Maroons: self-freed, remote, autonomous. Palenques (Spanish America), quilombos (Brazil, Palmares). Bayano and Queen Nanny led wars to stay free.',
    },
    {
      id: '2.16',
      ced: 'LO 2.16.A–B',
      title: 'Slavery and Freedom in Brazil',
      minutes: 6,
      summary:
        'About half of all Africans who survived the voyage landed in Brazil. During the 1800s slavery there shrank as more people were freed, ' +
        'while in the United States it grew by birth, even after the trade was banned.',
      body: String.raw`### Slavery in Brazil
- About **10 million** Africans survived the Middle Passage. About **half** landed in **Brazil**, more than anywhere else.
- They were forced to work on **sugar and coffee** plantations, in **gold mines**, on cattle ranches, and in food and textile production.

### Culture that lasted
Because so many people had been born in Africa, communities could keep more of their traditions.

- **Capoeira:** a martial art with music and call-and-response singing
- **Congada:** a celebration of the king of **Kongo** and **Our Lady of the Rosary**, joining African and Catholic traditions

### Two countries, two paths
| In the 1800s | Brazil | United States |
|---|---|---|
| **Enslaved population** | Fell | Rose |
| **Why** | **Manumission** (release from slavery) became more common, shaped by Iberian law and the Catholic Church | Children of enslaved mothers were born enslaved |
| **Free Black population** | Large: about 4 million by 1888 | Small: under half a million in 1860 |
| **At abolition** | About **1.5 million** still enslaved | About **4 million** still enslaved |
| **Ended** | **1888**, last in the Americas | **1865** |

By the Emancipation Proclamation, the U.S. held about **half** of all enslaved people in the Americas, although it had received only a small share of the trade.

More manumission does **not** mean slavery in Brazil was gentle. It was the last country in the Americas to end it.

### See the U.S. path
In the simulation, look at what happens to the line after 1808, when imports were banned.`,
      blocks: [sim('census-lab', { preset: 'growth' })],
      precheck: ask('Which country received the most enslaved Africans?',
        ['Brazil', 'About half of all survivors of the Middle Passage landed there.'],
        ['The United States', 'It received about 388,000 directly.'],
        ['Mexico', 'It received far fewer than Brazil.'],
        ['Canada', 'It received very few.']),
      checkpoints: [
        ask('Why did the enslaved population of the United States grow after 1808?',
          ['Children of enslaved mothers were born enslaved', 'Growth by birth replaced growth by import.'],
          ['Manumission became more common', 'That would make the enslaved population smaller, as in Brazil.'],
          ['Brazil sold enslaved people to the South', 'The import of enslaved people had been banned.'],
          ['Free Black people were counted as enslaved', 'The census counted the two groups separately.']),
        ask('What helped Brazil’s free Black population grow in the 1800s?',
          ['Manumission, shaped by Iberian law and the Catholic Church', 'More people were released from slavery over time.'],
          ['An early end to slavery in 1808', 'Brazil ended slavery in 1888.'],
          ['A constitution modeled on Haiti’s', 'Brazil was a monarchy that kept slavery for most of the century.'],
          ['Migration from the United States', 'That was not a main cause.']),
      ],
      revisit: 'Brazil received about half of all captives. There manumission shrank slavery until 1888; in the U.S. slavery grew by birth to about 4 million.',
    },
    {
      id: '2.17',
      ced: 'LO 2.17.A',
      title: 'African Americans in Indigenous Territory',
      minutes: 4,
      summary:
        'Some Black freedom seekers found refuge with the Seminoles and fought beside them. But the five large Indigenous nations also held Black people in slavery, ' +
        'and slave codes there broke older family ties.',
      body: String.raw`### Two true stories
This topic asks you to hold two facts at once.

**1. Refuge.** Some maroons found safety with the **Seminoles** in Florida and were welcomed as **kin**. Black Seminoles fought beside them against forced removal in the **Second Seminole War (1835–1842)**. Two leaders to know are **Abraham** and **John Horse** (called "Gopher John" in the course's photograph), who also worked as interpreters.

**2. Enslavement.** Many African Americans were **enslaved by** people of the five large nations: the **Cherokee, Chickasaw, Choctaw, Creek and Seminole**. When the U.S. forced these nations west on the **Trail of Tears**, they took the people they enslaved with them.

### How slavery hardened the lines
The five nations:
- adopted **slave codes**;
- created **slave patrols**;
- helped **recapture** people who escaped.

Writing racial slavery into law **cut kinship ties** between Black and Indigenous people. Mixed-race members lost recognition and were treated as **permanent outsiders**.

The wider cause was the growth of slavery in the U.S. South, which pushed on both groups at once.

### Read two sources
- **General Jesup's diary (1836)** records the capture of 41 Black Seminoles. He was an enemy commander, so his interest shows how important the U.S. army thought Black fighters were.
- **An Arkansas petition (1869)** asks for the rights of freedpeople. Slavery had ended, yet people who had been enslaved in Indian Territory still had to fight for rights and belonging.`,
      blocks: [
        sort('Alliance, or slavery and exclusion?', ['Refuge and alliance', 'Slavery and exclusion'],
          ['Maroons are welcomed as kin in Florida', 'Refuge and alliance', 'Some Seminole communities took in freedom seekers.'],
          ['Slave patrols are formed', 'Slavery and exclusion', 'The five nations created patrols and slave codes.'],
          ['Fighting together in the Second Seminole War', 'Refuge and alliance', 'Black and Seminole fighters resisted removal together.'],
          ['Enslaved people are taken west on the Trail of Tears', 'Slavery and exclusion', 'Removal forced them to move with their enslavers.'],
          ['Mixed-race members lose recognition', 'Slavery and exclusion', 'Codes made them permanent outsiders.'],
          ['Abraham serves as a leader and interpreter', 'Refuge and alliance', 'He was a Black Seminole leader.']),
      ],
      precheck: ask('With which nation did many Black maroons in Florida find refuge?',
        ['The Seminoles', 'They were welcomed as kin and fought beside them.'],
        ['The Iroquois', 'They lived far to the north.'],
        ['The Sioux', 'They lived on the Plains.'],
        ['The Aztecs', 'Their empire was in Mexico and fell in 1521.']),
      checkpoints: [
        ask('How did slave codes change relations between Black and Indigenous people?',
          ['They cut kinship ties and made Black people outsiders', 'Racial lines hardened when slavery was written into law.'],
          ['They gave Black people full membership', 'They removed recognition from mixed-race members.'],
          ['They ended slavery in the five nations', 'They supported slavery there.'],
          ['They protected people who had escaped', 'The nations helped recapture them.']),
        ask('What happened to people enslaved by these nations during the Trail of Tears?',
          ['They were forced west with their enslavers', 'Slavery went on in Indian Territory.'],
          ['They were freed by the U.S. government', 'The government did not free them then.'],
          ['They stayed behind as landowners', 'The land was taken for white settlers.'],
          ['They were sent to Sierra Leone', 'They were taken to Indian Territory.']),
      ],
      revisit: 'Seminoles sheltered and fought beside Black maroons. The five nations also held slaves, passed codes and took enslaved people west in removal.',
    },
    {
      id: '2.18–2.19',
      ced: 'LO 2.18.A–B, LO 2.19.A',
      title: 'Leave, Stay, or Fight: Black Political Thought',
      minutes: 7,
      summary:
        'Black thinkers in the 1800s agreed that slavery must end and debated how to be free. Emigrationists looked abroad, anti-emigrationists claimed birthright ' +
        'citizenship, and radicals such as Walker and Garnet called for direct resistance.',
      body: String.raw`### Position 1: leave and build elsewhere
**Emigrationists** wanted new communities outside the U.S. They pointed to continued slavery and to the **Dred Scott** case.

- **Where:** Latin America, the Caribbean and West Africa, for their large Black populations, shared history and climate.
- **Why:** many embraced **Black nationalism**: unity, pride and self-determination.
- **Paul Cuffee** took 39 African Americans to Freetown, Sierra Leone, in **1815**. He was the first to do this.
- **Martin R. Delany** (1852) called African Americans a "**nation within a nation**."

**Do not mix this up with the American Colonization Society.** The ACS was led by white people who wanted to **remove** free Black people. Emigration was a Black movement for **self-rule**.

### Position 2: stay and claim the country
**Anti-emigrationists** said abolition and equality were what America's own ideals required. They claimed **birthright citizenship**.

- They pointed out the **paradox** of celebrating independence while millions were enslaved.
- **Fugitive Slave Acts** meant that even **Frederick Douglass** could be recaptured in the North. He and others found safety in England and Ireland and campaigned from there.
- In "**West India Emancipation**" (1857) Douglass said: "If there is no struggle there is no progress."

### Position 3: resist now
**Radical resistance** meant direct action, including revolt and, if needed, **violence**. Its supporters rejected **moral suasion**, the strategy of ending slavery by appealing to people's conscience. They smuggled antislavery **pamphlets** into the South.

- **David Walker**, *Appeal* (1829), rejected emigration: "America is more our country, than it is the whites—we have enriched it with our blood and tears." He warned that God would punish the nation.
- **Henry Highland Garnet**, "Address to the Slaves" (1843): "Let your motto be resistance!"

### People moved between positions
Real thinkers do not stay in one box. **Garnet** later supported emigration. **Douglass** moved from nonviolence to accepting that force might be needed. Naming a change like this makes an argument essay stronger.

${steps({
        title: 'Prompt: Was emigration a practical path to freedom before 1865? Write a claim you can defend.',
        steps: [
          { title: 'Take a side', body: 'Weak: "People disagreed about emigration." Say whether it **was** or **was not** practical.' },
          { title: 'Give the reason', body: '"It was not, **because** it could reach only a few free people while about 4 million were enslaved."' },
          { title: 'Add evidence', body: 'Cuffee took 39 people in 1815. Walker argued that Black labor had already earned a place in America.' },
          { title: 'Answer the other side', body: 'Delany saw no fair future in a country that denied Black citizenship, and Dred Scott soon proved his point.' },
        ],
        answer: 'Emigration offered dignity to a few but could not free the many, so most leaders fought slavery at home.',
      })}`,
      blocks: [
        sort('Which position is it?', ['Emigration', 'Anti-emigration', 'Radical resistance'],
          ['Cuffee sails to Sierra Leone with 39 people', 'Emigration', 'It was the first such voyage, in 1815.'],
          ['“We were born here, so we are citizens”', 'Anti-emigration', 'This is the claim of birthright citizenship.'],
          ['Pamphlets smuggled south to urge uprising', 'Radical resistance', 'They called on enslaved people to free themselves.'],
          ['Delany’s “nation within a nation”', 'Emigration', 'He supported Black nationalism and new homes abroad.'],
          ['“Let your motto be resistance!”', 'Radical resistance', 'Garnet said this in 1843.'],
          ['Pointing out the paradox of July Fourth under slavery', 'Anti-emigration', 'It holds America to its own ideals.']),
      ],
      precheck: ask('What was moral suasion?',
        ['Trying to end slavery by appealing to conscience', 'Radical activists thought it was too slow.'],
        ['Buying land in West Africa', 'That relates to emigration.'],
        ['A law that returned people who escaped', 'Those were the Fugitive Slave Acts.'],
        ['A tax on enslaved labor', 'It was a strategy of persuasion.']),
      checkpoints: [
        ask('How did Black emigrationism differ from the American Colonization Society?',
          ['Black people led it, and its goal was self-rule', 'The ACS was white-led and aimed to remove free Black people.'],
          ['It supported slavery in the South', 'Emigrationists were abolitionists.'],
          ['It wanted people to move to England only', 'It looked to Latin America, the Caribbean and West Africa.'],
          ['It began after the Civil War', 'Cuffee’s voyage was in 1815.']),
        ask('David Walker’s line about “blood and tears” supports which claim?',
          ['Black labor gave Black people a right to America', 'He used it to reject emigration to Africa.'],
          ['Black people should all move to Haiti', 'He argued against leaving.'],
          ['Slavery had made the country poor', 'He says that Black people enriched it.'],
          ['Enslavers would free people if asked kindly', 'He warned of God’s punishment and urged resistance.']),
      ],
      revisit: 'Emigration (Cuffee, Delany), staying (Douglass, birthright citizenship), radical resistance (Walker 1829, Garnet 1843). The ACS was white-led and separate.',
    },
    {
      id: '2.20–2.21',
      ced: 'LO 2.20.A–B, LO 2.21.A',
      title: 'The Underground Railroad and Images of Resistance',
      minutes: 6,
      summary:
        'A secret network helped about 30,000 people reach freedom, and Harriet Tubman was its best-known conductor. Black leaders used photography ' +
        'to answer racist images, and artists still build on those portraits.',
      body: String.raw`### The Underground Railroad
- A **secret network** of Black and white abolitionists. They gave transport, shelter and supplies.
- It led to free territory in the North, **Canada** and **Mexico**.
- About **30,000** people reached freedom through it.
- So many people escaped that Congress passed **Fugitive Slave Acts** in **1793** and **1850**. Local governments could seize people and return them to slavery.

Because it was secret, records are thin. The first step was always taken by the enslaved people who decided to leave.

### Harriet Tubman
- She escaped slavery, then went back to the South again and again. The course says at least **19 trips** and about **80 people**. Recent historians count about 13 trips and 70 people. On the exam, use the course's numbers.
- She sang **spirituals** to signal plans.
- In the Civil War she was a Union **spy and nurse**.
- In the **Combahee River raid** (1863) she became the first American woman to lead a major military operation.

### Compare two sources
| | *The Refugee* (1856) | *Harriet, the Moses of Her People* (1886) |
|---|---|---|
| **By** | Benjamin Drew, quoting Tubman | Sarah Bradford, from interviews |
| **Strength** | The only known text to record her words directly | Many details of her life |
| **Caution** | Short | Bradford rewrote her speech in **dialect** |

In *The Refugee*, Tubman says: "I grew up like a neglected weed,—ignorant of liberty, having no experience of it."

### Photographs as resistance
Photography was new in the 1800s. Black leaders used it to answer racist stereotypes by presenting themselves as **dignified citizens**.

- **Sojourner Truth** sold small photo cards (**cartes-de-visite**) to fund abolition.
- **Frederick Douglass** was the most photographed man of the century.
- **Harriet Tubman**'s portraits, from the 1860s to about 1908, show an achiever, not a victim.

${steps({
        title: 'Source practice: an 1868–1869 photo card shows Harriet Tubman seated in a fine dress, looking to the side',
        steps: [
          { title: 'Describe', body: 'Formal clothes, a chair, a calm pose. Nothing shows slavery or suffering.' },
          { title: 'Context', body: 'It was made just after the Civil War, when Black citizenship was being argued over.' },
          { title: 'Purpose', body: 'Tubman chose how to be seen: a respectable woman with equal standing.' },
          { title: 'Why it matters', body: 'It answers stereotypes. It is evidence of self-definition, and not only of how she looked.' },
        ],
        answer: 'Good source answers move from what you see, to when and why it was made, to what it argues.',
      })}

### Artists today
Contemporary artists bring history, faith and gender into portraits of these leaders. **Bisa Butler**'s quilted portrait of Tubman, *I Go to Prepare a Place for You* (2021), uses the **African American quilting tradition**. Its title comes from the Bible and ties her leadership to her faith.`,
      blocks: [],
      precheck: ask('What was the Underground Railroad?',
        ['A secret network that helped people escape slavery', 'Black and white abolitionists offered shelter and transport.'],
        ['A train line built by the Union Army', 'It was not a real railroad.'],
        ['A tunnel from Virginia to Canada', 'People traveled by foot, wagon and boat.'],
        ['A route used by slave traders', 'It worked against slavery.']),
      checkpoints: [
        ask('Why did Congress pass the Fugitive Slave Acts?',
          ['So many people were escaping slavery', 'The acts let local governments seize and return them.'],
          ['To fund the Underground Railroad', 'The acts worked against it.'],
          ['To give escaped people citizenship', 'They sent people back to slavery.'],
          ['To end slavery in the border states', 'They protected slavery.']),
        ask('Why did leaders such as Douglass and Truth use photography?',
          ['To show Black dignity and answer stereotypes', 'They controlled how they were seen.'],
          ['To hide their identities from the public', 'Their portraits were widely shared.'],
          ['To advertise slave auctions', 'They used portraits to fight slavery.'],
          ['Because painting was illegal', 'It was not. Photography was cheap to copy and share.']),
      ],
      revisit: 'About 30,000 people escaped through the network. Tubman: conductor, spy, Combahee leader. Portraits let Black leaders define themselves.',
    },
    {
      id: '2.22',
      ced: 'LO 2.22.A–C',
      title: 'Gender and Resistance in Slave Narratives',
      minutes: 5,
      summary:
        'The law did not protect enslaved women from sexual violence, and they resisted in many ways. Women’s narratives focused on family and that danger; ' +
        'men’s stressed independence. Both advanced abolition.',
      body: String.raw`### Resistance to sexual violence
Laws against rape **did not apply** to enslaved women. Women resisted abuse, and the enslavement of their children, in the ways open to them. They fought back, used plants to end pregnancies, ran away with their children when they could, and in some cases took a child's life rather than see the child enslaved.

These are painful facts. On the exam, write about them as **resistance under a system that left no legal protection**.

### How gender shaped narratives
| | Narratives by women | Narratives by men |
|---|---|---|
| **Focus** | Home, family, modesty | Independence, manhood |
| **Danger stressed** | Constant threat of sexual violence | Physical punishment, loss of self-rule |
| **Example** | **Harriet Jacobs**, **Mary Prince** | **Frederick Douglass** |

**All** slave narratives described suffering, escape and learning to read, and they stressed enslaved people's **humanity** to support abolition.

Women wrote for readers who expected **modesty**. Jacobs had to tell the truth about abuse while keeping those readers on her side. She often speaks to them directly.

### Two writers
- **Mary Prince**, born in Bermuda, published *The History of Mary Prince* in Britain in **1831**, two years before Britain passed its law to end slavery.
- **Harriet Jacobs**, *Incidents in the Life of a Slave Girl* (**1861**), was the **first narrative published by an enslaved African American woman**. She hid for almost seven years in a crawl space to escape her enslaver.

> Slavery is terrible for men; but it is far more terrible for women.

### Impact
In the U.S. and the Caribbean, these narratives advanced both **abolition** and early **feminism**. They showed that ending slavery and protecting women were linked.`,
      blocks: [
        sort('Which narratives stressed this?', ['Women’s narratives', 'Men’s narratives', 'Both'],
          ['The constant danger of sexual violence', 'Women’s narratives', 'Jacobs and Prince wrote about it directly.'],
          ['Manhood and independence', 'Men’s narratives', 'This reflected ideas about gender at the time.'],
          ['The struggle to learn to read', 'Both', 'Ways to gain literacy were a common theme.'],
          ['Modesty and family life', 'Women’s narratives', 'Readers expected modesty from women writers.'],
          ['The humanity of enslaved people', 'Both', 'Every narrative used it to argue for abolition.'],
          ['Methods of escape', 'Both', 'Escape is central to the genre.']),
      ],
      precheck: ask('Who wrote Incidents in the Life of a Slave Girl?',
        ['Harriet Jacobs', 'Hers was the first narrative published by an enslaved African American woman.'],
        ['Mary Prince', 'She wrote The History of Mary Prince.'],
        ['Harriet Tubman', 'Others recorded her words.'],
        ['Maria W. Stewart', 'She was a free activist and speaker.']),
      checkpoints: [
        ask('Why did Harriet Jacobs write carefully about abuse?',
          ['Her readers expected modesty from women', 'She had to tell the truth and keep their support.'],
          ['The law punished her enslaver for assault', 'The law gave her no protection.'],
          ['She wanted to show that slavery was mild', 'She called it “far more terrible for women.”'],
          ['Her book was meant only for children', 'She wrote for adult readers in the North, especially women.']),
        ask('What impact did Black women’s narratives have?',
          ['They advanced abolition and feminist movements', 'They tied the two causes together in the U.S. and the Caribbean.'],
          ['They ended the domestic slave trade in 1831', 'It lasted until the Civil War.'],
          ['They persuaded Congress to pass the slave codes', 'Slave codes were older and protected slavery.'],
          ['They were ignored until the 1990s', 'They were used in the campaigns of their own time.']),
      ],
      revisit: 'The law gave enslaved women no protection. Jacobs (1861) and Prince (1831) stressed family and danger, and linked abolition with women’s rights.',
    },
    {
      id: '2.23',
      ced: 'LO 2.23.A–C',
      title: 'The Civil War and Black Communities',
      minutes: 5,
      summary:
        'About 200,000 Black men served in the Civil War, most of them formerly enslaved. They fought for abolition and citizenship while facing lower pay ' +
        'and greater danger. Women served as nurses, cooks, laundresses and spies.',
      body: String.raw`### Who served
**About 200,000 Black men** served.

- About **50,000** were free men from the North.
- About **150,000** had been enslaved and were freed during the war by Union troops and the Emancipation Proclamation.

**Women** worked as **cooks, nurses, laundresses and spies**. Free Black Northerners raised money for refugees and went south to open **schools** and give medical care. Enslaved people helped the Union simply by **leaving** the plantations.

### Why they fought, and what they faced
| Why men enlisted | What they faced |
|---|---|
| To end slavery | Shut out at first, then admitted when the army ran **short of men** |
| To show that they were **citizens** | About **half the pay** of white soldiers |
| To free family members | **Enslavement or death** if captured by the Confederacy |

They served in both the Union **Army** and **Navy**.

### At home
Black communities in the North were attacked by people who opposed Black service and Black citizenship. Some white working-class men, many of them Irish immigrants, resented the draft and **rioted against Black neighborhoods**. The worst case was New York City in 1863.

### Memory
Black soldiers took great pride in saving the Union and ending slavery, but the country was slow to honor them. Poems and photographs kept the record.

**Paul Laurence Dunbar**, "The Colored Soldiers" (1895):

> So when War, in savage triumph,${'  '}
> Spread abroad his funeral pall—${'  '}
> Then you called the colored soldiers,${'  '}
> And they answered to your call.

- **When:** 30 years later, as Black rights were being taken away.
- **Who is "you"?** The nation. It asked for help, and the poem says it now owes a debt.

A photograph of **Charles Remond Douglass**, a son of Frederick Douglass, in uniform makes the same case without words.`,
      blocks: [
        sort('What does it show about Black service?', ['Motive', 'Inequity', 'Contribution'],
          ['Hoping to end slavery', 'Motive', 'Many saw the war as a fight for abolition.'],
          ['Half the pay of white soldiers', 'Inequity', 'They served on unequal terms.'],
          ['Women nursing, cooking and spying', 'Contribution', 'Women’s work kept the army going.'],
          ['Risk of enslavement if captured', 'Inequity', 'White soldiers did not face this.'],
          ['Proving a claim to citizenship', 'Motive', 'Service showed how they saw themselves.'],
          ['Opening schools for freed people', 'Contribution', 'Free Black Northerners traveled south to teach.']),
      ],
      precheck: ask('About how many Black men served in the Civil War?',
        ['200,000', 'About 150,000 of them had been enslaved.'],
        ['2,000', 'The real number was a hundred times larger.'],
        ['20,000', 'The real number was ten times larger.'],
        ['4 million', 'That is about the number of people who were enslaved.']),
      checkpoints: [
        ask('Why did the Union Army first begin to accept Black soldiers?',
          ['It was short of men', 'They had been shut out at the start of the war.'],
          ['Every state had already ended slavery', 'Slavery was still legal in several states.'],
          ['Black soldiers had equal pay by law', 'They were paid about half as much.'],
          ['The Confederacy asked it to', 'The Confederacy threatened to enslave or kill them.']),
        ask('Dunbar wrote “The Colored Soldiers” 30 years after the war. What was his purpose?',
          ['To honor soldiers whose role was being ignored', 'He also reminds the nation of its debt to them.'],
          ['To recruit men for the Civil War', 'The war had ended in 1865.'],
          ['To argue that Black men had refused to serve', 'The poem says that they answered the call.'],
          ['To describe daily life on a rice plantation', 'It is about battle and memory.']),
      ],
      revisit: 'About 200,000 Black men served, 150,000 of them formerly enslaved, with half pay and greater risk. Poetry and photographs kept their memory.',
    },
    {
      id: '2.24',
      ced: 'LO 2.24.A–B',
      title: 'Freedom Days and Juneteenth',
      minutes: 5,
      summary:
        'Slavery ended in steps: the Emancipation Proclamation (1863), Juneteenth in Texas and the Thirteenth Amendment (1865), and treaties with Indigenous nations (1866). ' +
        'Freedom Days honor that struggle and the one that followed.',
      body: String.raw`### Slavery ended in steps
| Step | Who it covered |
|---|---|
| **Emancipation Proclamation**, 1863 | People in Confederate states still at war. A **wartime order** |
| **Juneteenth**, June 19, 1865 | The day the order was read in **Galveston, Texas**, the last rebel state |
| **Thirteenth Amendment**, 1865 | The whole country, about **4 million** people, including the four border states |
| **Treaties of 1866** | Nearly **10,000** people enslaved by Indigenous nations |

A common mistake is to say the Proclamation freed everyone. It did **not** cover the **border states**, which had stayed in the Union.

Two limits to remember:
- The Thirteenth Amendment allows forced labor "as a **punishment for crime**."
- The 1866 treaties ended slavery in Indian Territory. The course notes that they **did not give freed people rights as tribal citizens**.

### Read a source
**General Order No. 3**, read by Union General **Gordon Granger**:

> This involves an absolute equality of personal rights and rights of property between former masters and slaves.

It was the first document of its kind to mention **racial equality**. The order also told freed people to stay where they were and work for wages. So it promises equality and limits it in the same paragraph.

### Freedom Days
- Black communities have marked local Freedom Days since New York ended slavery, on **July 5, 1827**.
- **Juneteenth** has also been called **Jubilee Day** and **Emancipation Day**. Early celebrations had spirituals, feasts, dancing and **new clothes** that stood for a new life.
- It became a **federal holiday in 2021**, more than 150 years later.

### What they honor
1. Ancestors' part in ending slavery
2. The embrace of a freedom that was not complete, and the struggle for equal rights that followed
3. The choice to seek **joy** together, even when the nation was slow to notice`,
      blocks: [
        timeline('How slavery ended', [
          [1827, 'New York’s Black community celebrates abolition in the state', 'July 5, 1827'],
          [1863, 'The Emancipation Proclamation', '1863'],
          [1865.4, 'General Order No. 3 is read in Galveston', 'June 19, 1865'],
          [1865.9, 'The Thirteenth Amendment is ratified', 'December 1865'],
          [1866, 'Treaties end slavery in Indian Territory', '1866'],
          [2021, 'Juneteenth becomes a federal holiday', '2021'],
        ]),
      ],
      precheck: ask('What does Juneteenth mark?',
        ['The day enslaved people in Galveston, Texas, were told they were free', 'It was June 19, 1865.'],
        ['The day the Emancipation Proclamation was signed', 'That was January 1, 1863.'],
        ['The day the Thirteenth Amendment was ratified', 'That was in December 1865.'],
        ['The day the Civil War began', 'The war began in April 1861.']),
      checkpoints: [
        ask('Whom did the Emancipation Proclamation leave enslaved?',
          ['People in the border states', 'Those states had stayed in the Union, so the order did not cover them.'],
          ['People in states still at war with the Union', 'Those were the people it declared free.'],
          ['No one in the United States', 'Slavery stayed legal in some states until the Thirteenth Amendment.'],
          ['Only people in Brazil', 'It was a U.S. order. Brazil ended slavery in 1888.']),
        ask('Why were treaties needed in 1866 to end slavery in Indian Territory?',
          ['The Thirteenth Amendment did not cover those nations', 'Nearly 10,000 people were still enslaved there.'],
          ['Texas had refused to end slavery', 'Union troops enforced freedom in Texas in 1865.'],
          ['Congress had repealed the Thirteenth Amendment', 'It has never been repealed.'],
          ['The Confederacy still controlled the land', 'The Confederacy had lost the war in 1865.']),
      ],
      revisit: 'Proclamation (1863, rebel states), Juneteenth (Texas, June 19, 1865), Thirteenth Amendment (all states, 1865), treaties (1866). Federal holiday in 2021.',
    },
  ],
};

export default pack;
