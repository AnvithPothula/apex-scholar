/**
 * AP World History: Modern Unit 6: Consequences of Industrialization (c. 1750–c. 1900) — study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 6.1–6.8; KC-5.1.II, 5.2, 5.3.III and 5.4). The CED's illustrative examples
 * are the evidence, with standard dates. Quotations are public domain: Lin
 * Zexu's letter in its 1840 translation, Kipling 1899, and Jules Ferry 1884
 * (translated from the French for this pack).
 *
 * Two Apex simulations: coaling-lab (London to Bombay by steam, real distances)
 * and cotton-boom-lab, whose prices are real (USDA, Watkins 1895: yearly
 * average in Liverpool) and whose farm is made up. Numbers of indentured
 * workers are the usual totals for 1834–1917. The textbook map lists no
 * intelligent textbook for this unit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });

const pack = {
  slug: 'ap-world-history-modern/unit-6',
  subject: 'AP World History: Modern',
  unit: 'Unit 6: Consequences of Industrialization',
  examWeight: '12–15% of the exam',
  intro:
    'Factories needed raw materials, buyers and workers. Industrial countries went out and got them, by trade, by pressure and by conquest. ' +
    'This unit follows that search across the world: how empires grew, how people resisted, and why millions moved.',
  sections: [
    {
      id: '6.1',
      ced: 'KC-5.2.III',
      title: 'Rationales for Imperialism',
      minutes: 7,
      summary:
        'Supporters of empire gave reasons that made conquest sound right. The main ones were Social Darwinism, nationalism, the civilizing mission and religious conversion.',
      body: String.raw`### Four ideas used to justify empire
| Idea | The claim |
|---|---|
| **Social Darwinism** | Strong nations naturally rule weaker ones |
| **Nationalism** | A great nation must have an empire |
| **Civilizing mission** | Europeans have a duty to teach others their way of life |
| **Religious conversion** | Christians must spread their faith |

**Imperialism** means that one state controls another people's land, government or economy.

### Hear it in their words
Jules Ferry, a French politician, told parliament in 1884 that the "superior races" had "the duty to civilize the inferior races." That is the **civilizing mission**.

The British poet Rudyard Kipling called it "the White Man's burden" in 1899. He wrote for Americans who had just taken the Philippines.

### Read these sources with care
- **Social Darwinism** borrowed the language of biology. Darwin's work was about how species change. It said nothing about which nations should rule.
- A reason given in public isn't always the **real cause**. Ferry's speech also talked about **markets** and places for ships to load **coal**.
- Missionaries often built schools and hospitals. Many also tried to end local religions.

On the exam, ask who is speaking, to whom, and what they want. A speech to parliament asking for money will make empire sound noble.

### What made it possible
Ideas explain **why** Europeans thought they should rule. Industry explains **how** they could:
- **steamships** went up rivers
- **quinine** protected against malaria
- **machine guns** gave small armies great power`,
      blocks: [
        sort('Which idea is behind the statement?', ['Social Darwinism', 'Nationalism', 'Civilizing mission', 'Religious conversion'],
          ['Our rivals have colonies. We must have them too, or we will look weak.', 'Nationalism', 'It is about the nation’s standing.'],
          ['We have a duty to bring them our schools and laws.', 'Civilizing mission', 'It claims that rule is a kind of help.'],
          ['In the struggle between peoples, the fittest will rule.', 'Social Darwinism', 'It applies a phrase about nature to nations.'],
          ['We must save their souls.', 'Religious conversion', 'The goal is to spread a faith.'],
          ['Conquest only proves which race is stronger.', 'Social Darwinism', 'It treats power as proof of worth.'],
          ['Our flag should fly on every continent.', 'Nationalism', 'Pride in the nation is the reason.']),
      ],
      precheck: ask('What was the “civilizing mission”?',
        ['The claim that Europeans had a duty to spread their way of life', 'It made conquest sound generous.'],
        ['A plan to give colonies independence', 'It was used to justify keeping them.'],
        ['A religious order in Rome', 'It was a wider idea, and often not religious.'],
        ['A treaty between China and Britain', 'It was a justification, not a treaty.']),
      checkpoints: [
        ask('Why should a historian read Ferry’s 1884 speech with care?',
          ['He was trying to win support for more colonies', 'His purpose shaped what he said and left out.'],
          ['He opposed all colonies', 'He was one of their main supporters.'],
          ['He wrote it long after the events', 'He gave it while France was expanding.'],
          ['He was describing Darwin’s research', 'He was arguing for a policy.']),
        ask('How did Social Darwinism support imperialism?',
          ['It claimed that stronger nations naturally ruled weaker ones', 'It made inequality look like a law of nature.'],
          ['It said that all peoples were equal', 'It claimed the opposite.'],
          ['It asked empires to protect animals', 'It was about human societies.'],
          ['It called for an end to trade', 'It had nothing to do with ending trade.']),
      ],
      revisit:
        'Four rationales: Social Darwinism, nationalism, civilizing mission, religious conversion. They justified empire. Steamships, quinine and machine guns made it possible. Ask who is speaking and why.',
    },
    {
      id: '6.2',
      ced: 'KC-5.2.I.A–D, KC-5.2.II.B',
      title: 'State Expansion from 1750 to 1900',
      minutes: 10,
      summary:
        'Governments took over colonies from companies. European states divided Africa by war and diplomacy. The United States, Russia and Japan expanded into neighboring lands, while Spain and Portugal lost influence.',
      body: String.raw`### From companies to governments
| Place | Before | After |
|---|---|---|
| **India** | British East India Company | British government, from **1858** |
| **Indonesia** | Dutch East India Company | Dutch government, from about 1800 |
| **Congo** | **King Leopold II** personally | Belgian government, from **1908** |

In the Congo, Leopold's agents forced people to collect rubber. Reports of killings and mutilation caused an outcry, and Belgium took over.

### How Africa was divided
In the 1870s Europeans held about **10%** of Africa, mostly on the coast. By 1914 they held about **90%**. Ethiopia and Liberia stayed independent.

- **Diplomacy:** at the **Berlin Conference** (1884–85), European states agreed on rules for claiming land. No African leaders took part.
- **Warfare:** the British fought the Zulu and the Asante. The French fought across West Africa.

### Four kinds of expansion
| Kind | Example |
|---|---|
| **Direct rule of a colony** | Britain in West Africa and India |
| **Settler colony** | **New Zealand**, Australia, Algeria |
| **Conquest of neighbors** | The U.S. across North America, Russia in Central Asia |
| **New Asian empire** | **Japan** in Hokkaido, then Taiwan (1895) |

In a **settler colony**, large numbers of Europeans came to stay and took the land. In 1840 the British and many Maori chiefs signed the Treaty of Waitangi. Its two versions, in English and in Maori, didn't say the same thing about who was in charge.

**Spain and Portugal** were on the way down. By 1898 Spain had lost Cuba and the Philippines.

### Try it
Why did Britain want tiny places such as Malta and Aden? Close some ports and see what happens to the ship.`,
      blocks: [
        { type: 'sim', sim: 'coaling-lab' },
        sort('How did the state expand?', ['Took over from a company or a king', 'Diplomacy', 'Settler colony', 'Conquered a neighbor'],
          ['The British crown replaces the East India Company in India.', 'Took over from a company or a king', 'It followed the rebellion of 1857.'],
          ['European states meet in Berlin to set rules for Africa.', 'Diplomacy', 'They divided land without a war among themselves.'],
          ['Thousands of British families take up farms in New Zealand.', 'Settler colony', 'They came to stay.'],
          ['Russia takes Central Asian cities to its south.', 'Conquered a neighbor', 'Its land empire grew outward.'],
          ['Belgium’s government takes charge of the Congo.', 'Took over from a company or a king', 'It had been Leopold’s own colony.'],
          ['The United States takes land from Mexico and Native nations.', 'Conquered a neighbor', 'It expanded across the continent.']),
      ],
      precheck: ask('What did the Berlin Conference of 1884–85 do?',
        ['Set rules for how European states could claim African land', 'No African leaders took part.'],
        ['Gave African states a vote on their borders', 'They weren’t invited.'],
        ['Ended European rule in Africa', 'It sped it up.'],
        ['Divided China into five states', 'It was about Africa.']),
      checkpoints: [
        ask('What do India in 1858 and the Congo in 1908 have in common?',
          ['A government took direct control from a private owner', 'India had been run by a company, and the Congo by a king as his own property.'],
          ['Both became independent', 'Both stayed colonies.'],
          ['Both became settler colonies', 'Few Europeans settled in either.'],
          ['Both were taken by Japan', 'Britain and Belgium ruled them.']),
        ask('Which state built an empire in Asia after it industrialized in the late 1800s?',
          ['Japan', 'It took Taiwan in 1895 and later Korea.'],
          ['Spain', 'It lost its Asian colony in 1898.'],
          ['Ethiopia', 'It defended its own independence.'],
          ['Portugal', 'Its influence was falling.']),
      ],
      revisit:
        'Governments took over from companies (India 1858) and from Leopold (Congo 1908). Africa went from about 10% to 90% under European rule by war and diplomacy. Settler colonies: New Zealand, Australia. U.S., Russia and Japan took neighboring lands.',
    },
    {
      id: '6.3',
      ced: 'KC-5.3.III.D–E, KC-5.2.II.C',
      title: 'Indigenous Responses to State Expansion',
      minutes: 9,
      summary:
        'People resisted empires in three main ways. They fought directly, they built new states at the edges of empires, and they joined movements inspired by religion.',
      body: String.raw`### Three ways to respond
| Response | Examples |
|---|---|
| **Direct resistance** | Túpac Amaru II, Samory Touré, Yaa Asantewaa, India in 1857 |
| **New states** | Sokoto Caliphate, Zulu Kingdom, Cherokee Nation, Balkan states |
| **Religious movements** | Ghost Dance, Xhosa Cattle-Killing, Mahdist wars |

### Direct resistance
- **Túpac Amaru II** (1780–81) led a huge revolt in Peru against Spanish taxes and forced labor.
- **1857 in India:** Indian soldiers of the East India Company rose up. A rumor that rifle cartridges were greased with **cow and pig fat** set it off. Anger over land, taxes and rule by foreigners lay underneath.
- **Samory Touré** built an army with modern rifles and held off the French in West Africa for years.
- **Yaa Asantewaa** led the Asante against the British in 1900.

### New states
- The **Cherokee** wrote a constitution in 1827 to defend their land. The U.S. removed most of them anyway in 1838.
- The **Zulu** and **Sokoto** grew into strong states in Africa.
- **Greece, Serbia** and other Balkan states broke away from the Ottoman Empire. **Nationalism** drove them.

### Religion and resistance
| Movement | Belief |
|---|---|
| **Xhosa Cattle-Killing** (1856–57) | Killing their cattle would bring back the dead and drive out the settlers |
| **Mahdist wars** (1881–98) | The Mahdi would restore true Islam in Sudan |
| **Ghost Dance** (1890) | The dance would bring back the bison and the dead |

These movements came at times of crisis. The Xhosa had lost land in war, and a disease was already killing their cattle. The result was a famine that killed tens of thousands.

### Two causes to separate
For 1857, name a **short-term** cause (the cartridges) and a **long-term** cause (company rule). Essays that give only the cartridges miss most of the story.`,
      blocks: [
        sort('What kind of response is it?', ['Direct resistance', 'New state', 'Religious movement'],
          ['Indian soldiers rise against the East India Company.', 'Direct resistance', 'It was an armed revolt inside the empire.'],
          ['The Cherokee write a constitution.', 'New state', 'They built a government to protect their land.'],
          ['A leader in Sudan says he is the Mahdi and calls for a holy war.', 'Religious movement', 'Faith drew people to his army.'],
          ['Samory Touré fights the French in West Africa.', 'Direct resistance', 'He led an army against conquest.'],
          ['Serbia breaks away from the Ottoman Empire.', 'New state', 'Nationalism led to independence.'],
          ['Dancers in the American West pray for the bison to return.', 'Religious movement', 'This is the Ghost Dance.']),
        timeline('Resistance in order',
          [1780, 'Túpac Amaru II leads a revolt in Peru'],
          [1827, 'The Cherokee adopt a constitution'],
          [1857, 'Soldiers in India rebel'],
          [1881, 'The Mahdist wars begin in Sudan'],
          [1900, 'Yaa Asantewaa leads the Asante against the British']),
      ],
      precheck: ask('What long-term cause was behind the rebellion of 1857 in India?',
        ['Anger at rule by the East India Company', 'Land, taxes and disrespect for local customs had built up over years.'],
        ['The opening of the Suez Canal', 'It opened in 1869.'],
        ['The Berlin Conference', 'It was held in 1884–85 and was about Africa.'],
        ['A treaty with Japan', 'Japan wasn’t involved.']),
      checkpoints: [
        ask('What did the Ghost Dance and the Mahdist movement have in common?',
          ['Religious belief inspired resistance to outside rule', 'Both offered hope during a crisis.'],
          ['Both took place in Africa', 'The Ghost Dance was in North America.'],
          ['Both were led by European missionaries', 'Both were led by local people.'],
          ['Both ended in lasting independence', 'Both were put down.']),
        ask('Which is an example of a new state formed at the edge of an empire?',
          ['The Sokoto Caliphate', 'It was founded in what is now Nigeria.'],
          ['The British East India Company', 'It was a trading company that ruled for an empire.'],
          ['The Congo under Leopold II', 'It was a colony.'],
          ['The Dutch East Indies', 'It was a colony too.']),
      ],
      revisit:
        'Three responses: direct resistance (Túpac Amaru II, 1857, Samory Touré, Yaa Asantewaa), new states (Cherokee, Zulu, Sokoto, Balkans), religious movements (Ghost Dance, Xhosa, Mahdists). Separate short-term from long-term causes.',
    },
    {
      id: '6.4',
      ced: 'KC-5.1.II.A',
      title: 'Global Economic Development from 1750 to 1900',
      minutes: 9,
      summary:
        'Factories needed raw materials, and growing cities needed food. Many regions began to specialize in one or two exports and to buy finished goods with the money. That made them depend on prices they didn’t control.',
      body: String.raw`### Export economies
An **export economy** specializes in a few raw materials or foods to sell abroad.

| Export | Where | Used for |
|---|---|---|
| **Cotton** | Egypt | Cloth |
| **Rubber** | Amazon, Congo | Tires, belts, hoses |
| **Palm oil** | West Africa | Soap, oil for machines |
| **Guano** (bird droppings) | Peru, Chile | Fertilizer |
| **Meat** | Argentina, Uruguay | Food for cities |
| **Diamonds** | Southern Africa | Jewelry, tools |

### How the exchange worked
1. A region sold **raw materials**.
2. Factories in Europe and the U.S. turned them into **finished goods**.
3. The region bought those goods with what it had earned.

Most of the profit came from **step 2**, and it stayed in the industrial countries.

### The environment decided a lot
- Egypt had the sun and river water for cotton.
- Rubber trees grew wild in tropical forests.
- Refrigerated ships, from the late 1870s, let meat cross the ocean.

### The risk of one crop
Egypt is the classic case. The **American Civil War** cut off cotton from the South, and Egypt planted much more. When the war ended, the price fell. By then Egypt's ruler had borrowed heavily. In **1876** the government couldn't pay its debts, and in **1882** British troops occupied the country.

### Try it
Plant 5 acres of cotton in 1864. Then move to 1876 and leave the farm as it is.`,
      blocks: [
        { type: 'sim', sim: 'cotton-boom-lab' },
        sort('Match the export to the need.', ['Material for factories', 'Food or farming for growing cities'],
          ['Cotton from Egypt', 'Material for factories', 'Mills turned it into cloth.'],
          ['Beef from Argentina', 'Food or farming for growing cities', 'It fed city workers in Europe.'],
          ['Rubber from the Congo', 'Material for factories', 'It was made into tires and belts.'],
          ['Guano from Peru', 'Food or farming for growing cities', 'It fertilized European farms.'],
          ['Palm oil from West Africa', 'Material for factories', 'It kept machines running and was made into soap.']),
      ],
      precheck: ask('Why did many regions become export economies?',
        ['Industrial countries needed raw materials and food', 'Factories and growing cities created the demand.'],
        ['They had more factories than Europe', 'They sold raw materials to factories elsewhere.'],
        ['World trade was shrinking', 'It was growing fast.'],
        ['Cities were getting smaller', 'They were growing.']),
      checkpoints: [
        ask('Why was it risky to depend on one export?',
          ['A fall in its world price could ruin the whole economy', 'Egypt’s cotton boom and bust is an example.'],
          ['It made a region too industrial', 'Export economies had few factories.'],
          ['It stopped all contact with other regions', 'It tied them more closely to world trade.'],
          ['It always led to higher wages', 'Workers were often poorly paid or forced.']),
        ask('How did the American Civil War affect Egypt?',
          ['Egypt grew more cotton because supplies from the American South were cut off', 'The price rose to more than four times its earlier level.'],
          ['Egypt stopped growing cotton', 'It planted much more.'],
          ['Egypt sent an army to fight', 'The effect was on trade.'],
          ['Egypt began to import American cotton', 'American exports had almost stopped.']),
      ],
      revisit:
        'Export economies sold raw materials (cotton, rubber, palm oil, guano, meat, diamonds) and bought finished goods. Industrial countries kept most of the profit. Depending on one export was risky: Egypt’s boom ended in debt in 1876 and occupation in 1882.',
    },
    {
      id: '6.5',
      ced: 'KC-5.2.I.E, KC-5.1.II.C',
      title: 'Economic Imperialism',
      minutes: 8,
      summary:
        'Industrial countries often controlled an economy without ruling the country. Britain forced China to open its ports in the Opium Wars, and British money shaped Argentina.',
      body: String.raw`### Control without a colony
**Economic imperialism** means controlling another country's economy through trade, loans or pressure, while its own government stays in place. It was most common in **Asia and Latin America**.

### The Opium Wars
Britain bought a lot of Chinese tea, but China bought little from Britain. So silver flowed **out** of Britain. British merchants found one thing that would sell: **opium** grown in India.

1. Opium addiction spread, and silver began to flow out of **China**.
2. In 1839 the official **Lin Zexu** destroyed the merchants' opium.
3. Britain went to war and won (**1839–42**).
4. The **Treaty of Nanjing** gave Britain Hong Kong and opened **five ports**.
5. A second war (1856–60) opened more ports and made the opium trade legal.

Lin wrote to Queen Victoria that "in your own country opium is prohibited with the utmost strictness and severity." His argument is simple. You know it does harm, so why sell it to us?

Later, foreign powers claimed **spheres of influence** in China, areas where one of them had special trading rights.

### Latin America
British firms and banks helped build the **Port of Buenos Aires** and Argentina's railroads. The lines ran from farms and ranches to the port, because they were built for **exports**.

### Who had the advantage?
| Raw material | From | Advantage went to |
|---|---|---|
| **Opium** | South Asia, Middle East | Merchants selling to China |
| **Cotton** | South Asia, Egypt | British mills |
| **Palm oil** | West Africa | European factories |
| **Copper** | Chile | Foreign mining and trading firms |

Indian weavers show the other side. Cheap machine-made cloth from Britain took away many of their customers, while India's raw cotton went to British mills.`,
      blocks: [
        sort('A colony, or economic imperialism?', ['Colony', 'Economic imperialism'],
          ['British officials collect taxes and make laws in India.', 'Colony', 'Britain rules directly.'],
          ['China must open five ports to British merchants.', 'Economic imperialism', 'The emperor still rules, but trade is on British terms.'],
          ['British banks pay for railroads in Argentina.', 'Economic imperialism', 'Argentina is independent but depends on foreign money.'],
          ['France governs Algeria and gives land to settlers.', 'Colony', 'France rules it.'],
          ['Foreign powers claim special trading rights in parts of China.', 'Economic imperialism', 'These are spheres of influence.']),
        timeline('The Opium Wars in order',
          [1839, 'Lin Zexu destroys opium in Guangzhou'],
          [1842, 'The Treaty of Nanjing opens five ports'],
          [1856, 'A second Opium War begins'],
          [1860, 'China opens more ports after losing again']),
      ],
      precheck: ask('How does economic imperialism differ from ruling a colony?',
        ['The country keeps its own government but loses control of its economy', 'Trade, loans or pressure do the work.'],
        ['It uses no pressure at all', 'Britain used war to open China’s ports.'],
        ['It took place only in Africa', 'It was most common in Asia and Latin America.'],
        ['It ended all trade', 'Trade was the main tool.']),
      checkpoints: [
        ask('Why did British merchants begin selling opium in China?',
          ['China wanted few other British goods, and silver was leaving Britain', 'Opium turned the flow of silver around.'],
          ['The Chinese government asked for it', 'China had banned it.'],
          ['Britain grew too much opium at home', 'It came mainly from India.'],
          ['It was a gift under the Treaty of Nanjing', 'The trade came before the treaty.']),
        ask('Argentina’s railroads mostly ran from farms to the port. What does this show?',
          ['They were built to serve exports', 'Foreign investors wanted goods to reach the ships.'],
          ['Argentina had no farms', 'Farms and ranches were the starting points.'],
          ['Argentina was a British colony', 'It was independent, though British money was powerful.'],
          ['They were built to move armies against Britain', 'British firms helped build them.']),
      ],
      revisit:
        'Economic imperialism controls trade and money, not the government. Opium Wars: 1839–42 and 1856–60, Treaty of Nanjing, Hong Kong, five ports, spheres of influence. British money built Argentina’s port and railroads for exports.',
    },
    {
      id: '6.6',
      ced: 'KC-5.4.I, KC-5.4.II',
      title: 'Causes of Migration in an Interconnected World',
      minutes: 9,
      summary:
        'Growing populations, new transport and the search for work set millions of people moving. Many chose to go. Many others were enslaved, sent as convicts or bound by contracts.',
      body: String.raw`### Why people moved
| Cause | Example |
|---|---|
| **Population change and hunger** | The Irish fled the famine of the 1840s |
| **Work** | Italians in the factories of Argentina |
| **New transport** | Steamships and railroads were faster and cheaper |
| **Force** | Enslaved people, convicts, contract workers |

Most migrants, both inside their own country and abroad, went to **cities**. This is one reason that cities grew so fast.

### Many went back
A steamship could cross the Atlantic in about two weeks or less, and a sailing ship had needed five or six. So a worker could go home again, for a season or for good.

- **Japanese** farm workers in the Pacific
- **Lebanese** merchants in the Americas
- **Italian** workers in Argentina

Not every migrant was poor. **British engineers and geologists** went to South Asia and Africa for good jobs.

### How free was the choice?
| Free | Semi-coerced | Coerced |
|---|---|---|
| Irish and Italian migrants | **Indentured** workers from India and China | **Enslaved** Africans, **convicts** sent to Australia |

An **indentured** worker signed a contract, often for five years, in return for passage and a small wage. Recruiters often lied, and punishments were harsh. So "semi-coerced" fits better than "free."

### A link you can use
Britain ended slavery in most of its empire in the **1830s**. Sugar planters then wanted cheap workers. Between 1834 and 1917 more than **a million** Indians went abroad under contract. About 450,000 went to **Mauritius** and about 240,000 to **British Guiana**.

So the end of slavery was one **cause** of indentured migration.`,
      blocks: [
        sort('How free was the choice?', ['Free', 'Semi-coerced', 'Coerced'],
          ['An Italian worker sails to Buenos Aires for a factory job.', 'Free', 'He chose to look for work.'],
          ['An Indian worker signs a five-year contract for a sugar plantation in Mauritius.', 'Semi-coerced', 'She agreed, but often without the truth, and couldn’t leave.'],
          ['A British court sends a prisoner to Australia.', 'Coerced', 'Convicts had no choice.'],
          ['A Lebanese merchant opens a shop in Brazil.', 'Free', 'The merchant went to do business.'],
          ['Africans are shipped to Brazil and sold.', 'Coerced', 'This was enslavement.'],
          ['A Chinese laborer goes to Cuba on a contract.', 'Semi-coerced', 'Many such workers were tricked or held by force.']),
      ],
      precheck: ask('Why did indentured labor grow after the 1830s?',
        ['Planters wanted cheap workers after slavery ended in the British Empire', 'Indian workers replaced enslaved Africans on many plantations.'],
        ['Plantations closed down', 'They kept going and needed workers.'],
        ['Steamships were banned', 'They carried more people every year.'],
        ['India had too few people', 'Poverty and hunger pushed people to leave.']),
      checkpoints: [
        ask('How did new transport change migration?',
          ['More people could move, and many could return home', 'Travel became faster and cheaper.'],
          ['It stopped migration to cities', 'Migrants went to cities more than ever.'],
          ['It ended forced migration', 'Coerced labor continued.'],
          ['It made every move permanent', 'It made returning easier.']),
        ask('Which is an environmental cause of migration?',
          ['A plant disease that destroyed Ireland’s potatoes', 'Hunger pushed people to leave.'],
          ['A contract offered by a recruiter', 'That is an economic cause.'],
          ['A law that excluded Chinese laborers', 'That is a response to migration.'],
          ['A court sentence', 'That is legal force.']),
      ],
      revisit:
        'Causes: population, hunger, work, transport and force. Most migrants went to cities, and many returned. Free, semi-coerced (indentured) and coerced (enslaved, convict) labor all continued. The end of slavery helped cause Indian indenture.',
    },
    {
      id: '6.7',
      ced: 'KC-5.4.III',
      title: 'Effects of Migration',
      minutes: 7,
      summary:
        'Most migrants were men, so women at home took on new work. Migrants built neighborhoods that kept their cultures alive. Many receiving countries reacted with prejudice and laws to keep people out.',
      body: String.raw`### At home: new roles for women
Most migrants were **men**. The women who stayed behind did work that men had done. They ran farms and shops, managed money and made family decisions.

### Abroad: ethnic enclaves
An **ethnic enclave** is a neighborhood where people from one place live close together. They kept their language, food, faith and customs, and helped new arrivals find work.

| Group | Where |
|---|---|
| **Chinese** | Southeast Asia, the Caribbean, North and South America |
| **Indians** | East and southern Africa, the Caribbean, Southeast Asia |
| **Irish** | North America |
| **Italians** | North and South America |

Culture moved in **both** directions. Trinidad has Hindu temples, and its cooking has Indian roots.

### The backlash
| Law | What it did |
|---|---|
| **Chinese Exclusion Act** (U.S., 1882) | Banned Chinese laborers |
| **White Australia policy** (from 1901) | Kept out most people who weren't European |

Two causes usually appear together:
- **Economic fear:** workers said that newcomers lowered wages.
- **Racism:** many claimed that some groups could never belong.

White Australia often used a **dictation test**. An officer could read out a passage in any European language, and a person who couldn't write it down was turned away. The law didn't mention race, but everyone knew its purpose.

### Compare and connect
Unit 6 gives you a neat contradiction. Empires moved **goods and workers** around the world, while many of the same states tried to stop **people** from settling.`,
      blocks: [
        sort('Where is the effect?', ['Home society', 'Migrants’ communities', 'Receiving state'],
          ['Women run farms while their husbands work abroad.', 'Home society', 'Migration changed roles for those who stayed.'],
          ['Chinese merchants build temples and schools in Southeast Asia.', 'Migrants’ communities', 'An enclave keeps a culture alive.'],
          ['Congress bans Chinese laborers.', 'Receiving state', 'The state tries to control who comes in.'],
          ['Irish families in Boston live near an Irish church.', 'Migrants’ communities', 'People settled close to others from home.'],
          ['Officers in Australia give a dictation test.', 'Receiving state', 'It was a tool to keep people out.']),
      ],
      precheck: ask('What is an ethnic enclave?',
        ['A neighborhood where migrants from one place live close together', 'It helped them keep their culture and find work.'],
        ['A law that limits immigration', 'That is a state’s response.'],
        ['A contract for plantation work', 'That is indenture.'],
        ['A military base', 'It is a community.']),
      checkpoints: [
        ask('How did male migration affect the societies that men left?',
          ['Women took on work and decisions that men had handled', 'It changed roles at home.'],
          ['Women lost the right to work', 'Many worked more.'],
          ['Farming stopped', 'Women and other family members kept farms going.'],
          ['Every family moved together', 'Many families were split.']),
        ask('The Chinese Exclusion Act and the White Australia policy are both evidence of what?',
          ['States using law to limit immigration on the basis of race', 'Prejudice and economic fear shaped both.'],
          ['Governments inviting workers from Asia', 'They did the opposite.'],
          ['The end of global migration', 'Migration went on.'],
          ['The success of ethnic enclaves', 'They show how states reacted.']),
      ],
      revisit:
        'Effects: women took new roles at home, migrants built enclaves (Chinese, Indian, Irish, Italian), and states passed laws such as the Chinese Exclusion Act (1882) and White Australia (1901) out of racism and economic fear.',
    },
    {
      id: '6.8',
      ced: 'KC-5.1, KC-5.2, KC-5.3, KC-5.4',
      title: 'Causation in the Imperial Age',
      minutes: 7,
      summary:
        'Industry, empire, resistance and migration caused one another. A strong essay ranks the effects of imperialism and says why one mattered more.',
      body: String.raw`### One chain
Factories need **materials and markets** → states build **empires** → people **resist** and economies **specialize** → **workers move** to mines, plantations and cities.

If you can explain each arrow, you can answer most Unit 6 questions.

### Rank the effects
"Relative significance" means **which mattered more, and why**. Choose a test and use it:

| Test | Ask |
|---|---|
| **How many** | How many people did it affect? |
| **How long** | How long did it last? |
| **How deep** | How much did it change daily life? |

**Weak:** "Imperialism had political, economic and social effects."

**Strong:** "The most significant effect of imperialism was economic, because export economies lasted even where foreign rule was brief or never came."

### Use evidence from more than one region
The strong thesis can use **Egypt** (cotton and debt), **China** (the Opium Wars) and **Argentina** (railroads to the port). None of the three was a formal colony for most of this period, and that is exactly the point.`
        + '\n\n' + steps({
          title: 'Plan an essay: Evaluate the most significant effect of imperialism from 1750 to 1900.',
          steps: [
            { title: 'Context', body: 'Industrialization, which began in Britain in the 1700s, created a demand for raw materials and new markets.' },
            { title: 'Thesis', body: 'Economic dependence was the most significant effect, because it reached places that empires never ruled and it outlasted resistance.' },
            { title: 'Evidence for it', body: 'Egypt moved to cotton and fell into debt. China had to open its ports after 1842.' },
            { title: 'Another effect', body: 'Resistance also mattered. The rebellion of 1857 changed how India was ruled, but it did not end British rule or the trade behind it.' },
            { title: 'Complexity', body: 'Show a link: export plantations also caused migration, as Indian workers went to Mauritius on contracts.' },
          ],
          answer: 'The thesis ranks one effect first and gives a reason, the evidence comes from two regions, and the essay weighs a second effect against it.',
        }),
      blocks: [
        sort('Cause or effect of imperialism?', ['Cause', 'Effect'],
          ['Factories need more cotton and rubber.', 'Cause', 'Demand sent states looking for supplies.'],
          ['India’s soldiers rebel in 1857.', 'Effect', 'They rose against company rule.'],
          ['Politicians claim that strong nations should rule.', 'Cause', 'Social Darwinism justified conquest.'],
          ['Egypt depends on one crop.', 'Effect', 'Its economy was shaped by foreign demand.'],
          ['Steamships and machine guns give Europeans an advantage.', 'Cause', 'Technology made conquest easier.']),
        timeline('Unit 6 in seven steps',
          [1780, 'Túpac Amaru II leads a revolt in Peru'],
          [1842, 'China opens five ports to Britain'],
          [1858, 'The British government takes over in India'],
          [1869, 'The Suez Canal opens'],
          [1882, 'British troops occupy Egypt'],
          [1885, 'The Berlin Conference ends'],
          [1898, 'Spain loses the Philippines']),
      ],
      precheck: ask('What does “relative significance” ask you to do?',
        ['Say which effect mattered more, and why', 'You must rank and give a reason.'],
        ['List every effect you know', 'A list isn’t an argument.'],
        ['Tell the story in order', 'That is a narrative.'],
        ['Describe one person’s life', 'It asks for a judgment.']),
      checkpoints: [
        ask('Which thesis best ranks the effects of imperialism?',
          ['Its economic effects mattered most, because dependence on exports outlasted foreign rule.', 'It ranks and gives a reason.'],
          ['Imperialism had many effects around the world.', 'It doesn’t rank them.'],
          ['The Suez Canal opened in 1869.', 'It is a fact, not an argument.'],
          ['Imperialism was wrong.', 'It is a judgment about morals and doesn’t answer the question.']),
        ask('Which link between two topics is correct?',
          ['Plantations that grew exports drew indentured workers from India', 'Economic change caused migration.'],
          ['The Berlin Conference caused the Opium Wars', 'The wars came first and were in China.'],
          ['The White Australia policy caused the Irish famine', 'The famine came more than 50 years earlier.'],
          ['The Ghost Dance caused the Suez Canal to open', 'They are unrelated.']),
      ],
      revisit:
        'Industry → empire → resistance and export economies → migration. “Relative significance” = rank the effects and give a reason, using how many, how long or how deep. Use evidence from more than one region.',
    },
  ],
};

export default pack;
