/**
 * AP World History: Modern Unit 5: Revolutions (c. 1750–c. 1900) — study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 5.1–5.10; KC-5.1, 5.2.II.A and 5.3). The CED's illustrative examples
 * (Wollstonecraft, de Gouges, Seneca Falls; the Propaganda Movement, Maori
 * nationalism, Puerto Rico, German and Italian unification, Ottomanism;
 * Muhammad Ali; HSBC and Unilever) are the evidence, with standard dates.
 * Topics 5.1 and 5.2 are split in two. Quotations are public domain.
 *
 * Two Apex simulations: mill-site-lab (why industry moved from rivers to
 * coalfields to cities) and world-share-lab (shares of world manufacturing;
 * Bairoch's estimates as printed in Paul Kennedy, The Rise and Fall of the
 * Great Powers). The textbook map lists no intelligent textbook for this unit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });

const pack = {
  slug: 'ap-world-history-modern/unit-5',
  subject: 'AP World History: Modern',
  unit: 'Unit 5: Revolutions',
  examWeight: '12–15% of the exam',
  intro:
    'Between 1750 and 1900, two kinds of revolution remade the world. Political revolutions replaced kings and empires with nations. The Industrial Revolution replaced muscle, wind and ' +
    'water with coal and machines. This unit follows both, and asks who gained and who paid.',
  sections: [
    {
      id: '5.1a',
      ced: 'KC-5.3.I.A, KC-5.3.I, KC-5.3.II.i',
      title: 'The Enlightenment: New Ideas',
      minutes: 6,
      summary:
        'Enlightenment thinkers used reason and evidence to question tradition, religion and government. Their ideas about natural rights and the social contract came before, and helped ' +
        'cause, revolutions.',
      body: String.raw`### Reason over tradition
The **Enlightenment** was a movement of thinkers in the 1600s and 1700s, mostly in Europe. They took the method of the Scientific Revolution, **reason and observation (empiricism)**, and used it to study people and governments.

They also asked how much power religion should have in public life. Many were not against religion. They were against a church that couldn't be questioned.

### Four thinkers to know
| Thinker | Idea |
|---|---|
| **John Locke** | People have **natural rights** to life, liberty and property. They may replace a government that violates them |
| **Baron de Montesquieu** | Power should be split among branches so that none can take over |
| **Voltaire** | Freedom of speech and religion |
| **Jean-Jacques Rousseau** | A government should follow the **general will** of the people |

### The social contract
The **social contract** is the idea that government is an agreement. People give up some freedom, and the government protects their rights in return. If the government breaks the agreement, people can change it.

Compare this with **divine right**, the older belief that God chose the king. Under divine right, opposing the king was a sin. Under a social contract, it could be a duty.

### Why it matters for this unit
Enlightenment ideas **often came before** revolutions. They gave people a reason to say that their government was wrong and not only harsh. **Nationalism**, the sense of belonging to one people, became the other great force (topic 5.2).`,
      blocks: [
        sort('Old idea or Enlightenment idea?', ['Traditional authority', 'Enlightenment'], [
          ['The king rules because God chose him', 0, 'This is divine right.'],
          ['People may replace a government that violates their rights', 1, 'This is Locke’s argument.'],
          ['Test claims with observation and reason', 1, 'This is empiricism.'],
          ['A person’s rank at birth decides their rights', 0, 'Fixed ranks were part of the old order.'],
          ['Split power so that no one person controls it all', 1, 'This is Montesquieu’s separation of powers.'],
        ]),
      ],
      precheck: q(
        'What is the main idea of the social contract?',
        [
          'Government is an agreement in which people give up some freedom and get protection of their rights',
          'God gives kings the right to rule',
          'Workers and owners must sign agreements about wages',
          'Nations should sign treaties to prevent war',
        ],
        [
          'Correct. If the government fails, people may change it.',
          'Incorrect. That is divine right.',
          'Incorrect. It’s about government, not wages.',
          'Incorrect. It’s an agreement inside a society, not between nations.',
        ]
      ),
      checkpoints: [
        q(
          'Why did Enlightenment ideas make revolution easier to defend?',
          [
            'They said that a government’s power comes from the people and can be taken back',
            'They said that kings were chosen by God',
            'They called for an end to all government',
            'They argued that only the poor should rule',
          ],
          [
            'Correct. Revolutionaries could claim that they were defending rights.',
            'Incorrect. That idea supported kings.',
            'Incorrect. Most thinkers wanted better government, not none.',
            'Incorrect. Few Enlightenment thinkers held this view.',
          ]
        ),
        q(
          'A writer in 1770 says, “No belief should be accepted because it is old. Look at the evidence.” Which development does this best reflect?',
          [
            'The use of empirical methods to study human society',
            'The spread of divine right monarchy',
            'The rise of state-sponsored industry',
            'The growth of labor unions',
          ],
          [
            'Correct. Enlightenment thinkers applied reason and evidence to society.',
            'Incorrect. Divine right rested on tradition and religion.',
            'Incorrect. The quotation isn’t about the economy.',
            'Incorrect. Unions came later and had different aims.',
          ]
        ),
      ],
      revisit:
        'Enlightenment: reason and evidence over tradition. Locke (natural rights), Montesquieu (separation of powers), Voltaire (free speech), Rousseau (general will). The social contract ' +
        'replaced divine right.',
    },
    {
      id: '5.1b',
      ced: 'KC-5.3.I.C, KC-5.3.IV.B',
      title: 'The Enlightenment: Reform Movements',
      minutes: 5,
      summary:
        'Enlightenment and religious ideals supported movements to widen voting, end slavery and end serfdom. Women used the same ideas to demand rights that revolutions had given only to men.',
      body: String.raw`### If everyone has rights, why not everyone?
"All men are created equal" raised a question: who counts? Reformers used the Enlightenment's own words to ask for more.

| Movement | Result |
|---|---|
| **Suffrage** (voting) | Property rules dropped in many countries. New Zealand gave women the vote in 1893 |
| **Abolition** | Britain ended its slave trade in 1807 and passed a law ending slavery in most of its empire in 1833. Brazil was the last country in the Americas to end slavery, in 1888 |
| **End of serfdom** | Russia freed its serfs in 1861 |

**Religious ideals** mattered as well as reason. Many British and American abolitionists were Quakers or evangelical Christians. And enslaved people pushed the issue themselves by rebelling.

### Early feminism
- **Olympe de Gouges** (France, 1791) wrote the *Declaration of the Rights of Woman and of the Female Citizen*. She copied the form of the French declaration and put women in.
- **Mary Wollstonecraft** (Britain, 1792) wrote *A Vindication of the Rights of Woman*. She argued that women seemed less capable only because they were denied education. "I do not wish them to have power over men; but over themselves."
- **The Seneca Falls Conference** (United States, 1848) was organized by **Elizabeth Cady Stanton** and **Lucretia Mott**. It demanded rights for women, including the vote.

### How to use this in an essay
De Gouges was executed during the French Revolution, and Napoleon's law code later put wives under their husbands' control. So the Enlightenment's effect on women was a **demand** for change more than a change in law. This is good evidence for a "to what extent" question.`,
      precheck: q(
        'How did Mary Wollstonecraft use Enlightenment ideas?',
        [
          'She argued that women have reason and deserve education and rights',
          'She argued that women should have power over men',
          'She argued that kings should rule by divine right',
          'She argued that only property owners should vote',
        ],
        [
          'Correct. She applied claims about reason to women.',
          'Incorrect. She wrote that women should have power “over themselves.”',
          'Incorrect. Enlightenment thinkers questioned divine right.',
          'Incorrect. This wasn’t her argument.',
        ]
      ),
      checkpoints: [
        q(
          'Olympe de Gouges wrote her declaration in the same form as the Declaration of the Rights of Man. What was her most likely purpose?',
          [
            'To show that the Revolution had broken its own promise of equality by leaving out women',
            'To support the return of the monarchy',
            'To argue that women and men have nothing in common',
            'To praise the Revolution for giving women the vote',
          ],
          [
            'Correct. Using the same form made the gap obvious.',
            'Incorrect. The form she chose supported equal rights.',
            'Incorrect. She argued for the same rights.',
            'Incorrect. Women had not been given the vote.',
          ]
        ),
        q(
          'Which pair of changes both reflect the influence of Enlightenment and religious ideals?',
          [
            'The abolition of slavery and the end of serfdom',
            'The spread of divine right and the growth of absolute monarchy',
            'The building of railroads and the use of the telegraph',
            'The decline of Asian textiles and the growth of factories',
          ],
          [
            'Correct. Both ended forms of forced labor on moral grounds.',
            'Incorrect. These are the ideas that reformers opposed.',
            'Incorrect. These are technological changes.',
            'Incorrect. These are economic changes.',
          ]
        ),
      ],
      revisit:
        'Reform movements: wider suffrage, abolition (Britain 1807 and 1833, Brazil 1888), end of serfdom (Russia 1861). Feminism: de Gouges, Wollstonecraft, Seneca Falls (1848).',
    },
    {
      id: '5.2a',
      ced: 'KC-5.3, KC-5.3.III.B, KC-5.3.I.B, KC-5.3.IV.A.i',
      title: 'Atlantic Revolutions',
      minutes: 8,
      summary:
        'The American, French, Haitian and Latin American revolutions replaced monarchs and empires with new states. They shared Enlightenment ideas and influenced each other, but their results ' +
        'were very different.',
      body: String.raw`### Four revolutions
| Revolution | Main cause | Result |
|---|---|---|
| **American**, 1775–1783 | Taxes and laws made without colonists' consent | A republic. Slavery continued |
| **French**, 1789–1799 | Debt, hunger, and a legal order that favored clergy and nobles | The king was overthrown and executed. Then came Napoleon |
| **Haitian**, 1791–1804 | Brutal slavery on French sugar plantations | Slavery ended. The first Black republic |
| **Latin American**, about 1810–1825 | Creoles shut out of power by Spain | New states. Creole landowners stayed on top |

### Three documents
- **Declaration of Independence** (1776): governments get their powers from "the consent of the governed."
- **Declaration of the Rights of Man and of the Citizen** (1789): "Men are born and remain free and equal in rights."
- **Letter from Jamaica** (1815): **Simón Bolívar** explains why Spanish America must be free and says Spain has kept its people out of government.

All three use natural rights to challenge a ruler.

### How each one led to the next
1. The American Revolution showed that colonists could win and form a **republic**. Helping them also deepened France's debt.
2. The French declaration spread to the French colony of Saint-Domingue. Enslaved people there, led by **Toussaint Louverture**, fought for the equality it promised.
3. Napoleon invaded Spain in 1808. With the king gone, Spanish colonies began to govern themselves.
4. Haiti gave Bolívar weapons and shelter. In return he promised to free enslaved people.

### Who benefited?
Haiti had the greatest social change, because the people at the bottom took power. In Latin America, **creoles** (people of Spanish descent born in the Americas) replaced **peninsulares** (people born in Spain). Life changed little for most Indigenous people and people of African descent.

Haiti paid a high price. France demanded a huge payment in 1825 for its lost "property," and it kept Haiti in debt for generations.

${steps({
  title: 'Compare two revolutions in one paragraph',
  steps: [
    { title: 'Choose what to compare', body: 'Pick one category for both. Here it’s who held power afterward.' },
    { title: 'State the similarity', body: 'Both the Haitian and Latin American revolutions ended European rule and used Enlightenment ideas.' },
    { title: 'State the difference', body: 'In Haiti, formerly enslaved people took power. In Spanish America, creole landowners did.' },
    { title: 'Explain the difference', body: 'Enslaved people led the revolution in Haiti. Creoles led most of the others, and they wanted to keep their land and status.' },
  ],
  answer: 'Although both revolutions ended colonial rule, Haiti’s changed society more, because it was led by enslaved people, while creole leaders in Spanish America protected their own position.',
})}`,
      blocks: [
        timeline('An age of revolutions', [
          [1776, 'Thirteen British colonies declare independence'],
          [1789, 'The French issue a declaration of rights'],
          [1791, 'Enslaved people rise up in Saint-Domingue'],
          [1804, 'Haiti declares independence'],
          [1808, 'Napoleon’s army takes over Spain’s government'],
          [1815, 'Bolívar writes his Letter from Jamaica'],
        ]),
      ],
      precheck: q(
        'What made the Haitian Revolution different from the others?',
        [
          'Enslaved people overthrew slavery and set up their own state',
          'It was led by creole landowners',
          'It kept the king in power',
          'It took place without fighting',
        ],
        [
          'Correct. It was the only one in which enslaved people took control of the state.',
          'Incorrect. That describes Latin America.',
          'Incorrect. Haiti left the French empire.',
          'Incorrect. It was a long and violent war.',
        ]
      ),
      checkpoints: [
        q(
          'How did Napoleon’s invasion of Spain in 1808 help cause the Latin American revolutions?',
          [
            'It removed the Spanish king, so colonies began to form their own governments',
            'It brought French troops to conquer Mexico',
            'It ended slavery in Spanish America',
            'It convinced Spain to grant independence in 1808',
          ],
          [
            'Correct. Loyalty to the king no longer held the empire together.',
            'Incorrect. The invasion was in Europe.',
            'Incorrect. Slavery ended later, at different times in each country.',
            'Incorrect. Spain fought to keep its colonies.',
          ]
        ),
        q(
          'Which claim about the Latin American revolutions is best supported by evidence?',
          [
            'They changed who governed more than they changed the social order',
            'They gave equal land to Indigenous people',
            'They were not influenced by Enlightenment ideas',
            'They returned power to the peninsulares',
          ],
          [
            'Correct. Creoles replaced peninsulares, and most land stayed with a few families.',
            'Incorrect. Most Indigenous people gained little.',
            'Incorrect. Bolívar’s letter shows the influence clearly.',
            'Incorrect. Peninsulares lost power.',
          ]
        ),
      ],
      revisit:
        'American (1775), French (1789), Haitian (1791–1804), Latin American (about 1810–1825). All used natural rights. Haiti changed society most. In Latin America, creoles replaced ' +
        'peninsulares. Bolívar: Letter from Jamaica.',
    },
    {
      id: '5.2b',
      ced: 'KC-5.3.II.ii, KC-5.3.II.iii',
      title: 'Nationalism',
      minutes: 6,
      summary:
        'People began to feel that a shared language, religion, customs and land made them one nation. Nationalism could join divided lands together, break empires apart, or be used by ' +
        'governments to build unity.',
      body: String.raw`### What a nation is
**Nationalism** is loyalty to a people who share things such as language, religion, customs and territory. It's a feeling, so people have to **imagine** it: you will never meet most of your nation.

A **nation** is a people. A **state** is a government with borders. Nationalists wanted the two to match.

### Nationalism does two opposite things
| It unites | It breaks apart |
|---|---|
| **Italy**, unified by 1870 under Cavour and Garibaldi | **Balkans**: Greeks, Serbs and others leave the Ottoman Empire |
| **Germany**, unified in 1871 under Otto von Bismarck | **Latin America** leaves Spain |

Bismarck, the leader of Prussia, used **three wars** to bring the German states together. He said such questions are settled by "iron and blood," not speeches.

### Resistance to empire
- **Philippines:** the **Propaganda Movement** of the 1880s and 1890s. Educated Filipinos such as **José Rizal** wrote to demand reform of Spanish rule.
- **New Zealand:** **Maori** groups chose a king of their own in 1858 to unite against the loss of land to British settlers. The New Zealand wars followed.
- **Puerto Rico:** the poet **Lola Rodríguez de Tió** wrote in support of independence from Spain.

### When governments use it
The Ottoman Empire ruled many peoples. Its leaders promoted **Ottomanism**, the idea that all subjects were equal citizens of one Ottoman nation, whatever their religion. They hoped it would stop groups from leaving. It had limited success, because separate nationalisms were already strong.`,
      blocks: [
        sort('Unite, separate, or hold together?', ['Joins divided lands', 'Leaves or resists an empire', 'Holds an empire together'], [
          ['Prussia fights wars to bring German states together', 0, 'Germany was unified in 1871.'],
          ['Greeks win independence from the Ottomans', 1, 'It was one of the first Balkan states to leave.'],
          ['Ottoman leaders say all subjects are equal citizens', 2, 'This is Ottomanism.'],
          ['Garibaldi’s army joins southern Italy to the north', 0, 'It helped create the Kingdom of Italy.'],
          ['José Rizal writes against Spanish rule', 1, 'He was part of the Propaganda Movement.'],
          ['Maori leaders choose a king to protect their land', 1, 'They united against British settlement.'],
        ]),
      ],
      precheck: q(
        'Which best defines nationalism?',
        [
          'Loyalty to a people who share things like language, customs and territory',
          'Loyalty to a king chosen by God',
          'The belief that workers of all countries should unite',
          'A policy of taxing imported goods',
        ],
        [
          'Correct. It ties identity to a people and often to a land.',
          'Incorrect. That describes loyalty under divine right.',
          'Incorrect. That is a socialist idea.',
          'Incorrect. That is a tariff.',
        ]
      ),
      checkpoints: [
        q(
          'Why did nationalism strengthen Prussia but weaken the Ottoman Empire?',
          [
            'Germans were divided among many states, while the Ottoman Empire held many peoples in one state',
            'Prussia had no army, while the Ottoman Empire had a large one',
            'Ottoman leaders had never heard of nationalism',
            'Germans and Ottomans shared the same language',
          ],
          [
            'Correct. The same idea joins a divided people and splits a mixed empire.',
            'Incorrect. Prussia’s army was one of the strongest in Europe.',
            'Incorrect. They created Ottomanism in response to it.',
            'Incorrect. They didn’t.',
          ]
        ),
        q(
          'What was the goal of Ottomanism?',
          [
            'To give the empire’s different peoples one shared identity',
            'To make every subject convert to Islam',
            'To give each group its own independent state',
            'To unite with the Russian Empire',
          ],
          [
            'Correct. Equal citizenship was meant to stop groups from leaving.',
            'Incorrect. It promised equality regardless of religion.',
            'Incorrect. It was meant to prevent this.',
            'Incorrect. Russia was a rival.',
          ]
        ),
      ],
      revisit:
        'Nationalism: loyalty to a people. It unified Italy and Germany (1871) and broke up empires (Balkans, Latin America). Resistance: Propaganda Movement, Maori king, Lola Rodríguez de Tió. ' +
        'Ottomanism tried to hold an empire together.',
    },
    {
      id: '5.3',
      ced: 'KC-5.1.I.A, KC-5.1.I.C',
      title: 'Industrial Revolution Begins',
      minutes: 7,
      summary:
        'Industry began in Britain, which had coal, iron, rivers, capital, food for workers and laws protecting property. Factories gathered machines and workers in one place and split work into ' +
        'small tasks.',
      body: String.raw`### Why Britain?
The CED lists seven factors. Know what each one **did**:

| Factor | Why it helped |
|---|---|
| **Waterways** | Moved heavy goods cheaply and turned water wheels |
| **Coal, iron, timber** | Fuel and material for machines |
| **Better farming** | Fed more people with fewer farm workers |
| **Urbanization** | Brought workers and buyers together |
| **Legal protection of property** | Made it safe to invest |
| **Foreign resources** | Cotton from the Americas and India |
| **Capital** | Money from trade, including the slave trade, to build with |

A good answer links two of them. For example, better farming left some people without farm work, so they moved to cities and became factory workers.

### From cottage to factory
Before factories, families spun and wove at home. A merchant dropped off the wool and paid by the piece. This was the **cottage industry**, or putting-out system.

Machines such as the **spinning jenny** and the **water frame** made more thread per worker. Larger machines needed a river or an engine, so workers had to come to the machine. The **factory system** put production in **one place**.

### Specialization of labor
In a factory each worker does **one small task** over and over. This makes more goods in less time. It also means a worker needs less skill, can be replaced easily, and must keep up with the machine.

### In the simulation
Start with a water wheel and find the best place for a mill. Then switch to steam, and change the transport and the engine. Watch the best place move.`,
      blocks: [{ type: 'sim', sim: 'mill-site-lab' }],
      precheck: q(
        'What was the main change in the factory system?',
        [
          'Production was gathered in one place, with workers doing specialized tasks',
          'Families made goods at home for merchants',
          'Governments took over all businesses',
          'Skilled workers each made a whole product alone',
        ],
        [
          'Correct. Machines and workers came together under one roof.',
          'Incorrect. That is the cottage industry it replaced.',
          'Incorrect. Most early factories were privately owned.',
          'Incorrect. Work was split into small tasks.',
        ]
      ),
      checkpoints: [
        q(
          'How did the steam engine change where factories were built?',
          [
            'Factories no longer had to be beside a fast river, so they could be built near coal or in cities',
            'Factories had to move to the mountains',
            'Factories could only be built on the coast',
            'Factories moved back into workers’ homes',
          ],
          [
            'Correct. Steam made location depend on coal, transport and workers.',
            'Incorrect. That was closer to the pattern for water power.',
            'Incorrect. Steam engines worked wherever coal could be brought.',
            'Incorrect. The trend was toward larger factories.',
          ]
        ),
        q(
          'Which best explains how improved agriculture contributed to industrialization?',
          [
            'It produced more food with fewer workers, which freed people for factory jobs',
            'It ended the need for trade with other countries',
            'It gave every family its own farm',
            'It provided coal for steam engines',
          ],
          [
            'Correct. More food and fewer farm jobs helped cities grow.',
            'Incorrect. Britain still imported cotton and other goods.',
            'Incorrect. Many small farmers lost access to land.',
            'Incorrect. Coal came from mines.',
          ]
        ),
      ],
      revisit:
        'Britain’s factors: waterways, coal and iron, better farming, urbanization, property laws, foreign resources, capital. The factory system put work in one place and specialized it. Steam ' +
        'freed factories from rivers.',
    },
    {
      id: '5.4',
      ced: 'KC-5.1.II.B, KC-5.1.I.D',
      title: 'Industrialization Spreads',
      minutes: 6,
      summary:
        'Industry spread from Britain to the rest of northwestern Europe, the United States, Russia and Japan. Asia and the Middle East kept making goods, but their share of the world’s ' +
        'manufacturing fell sharply.',
      body: String.raw`### Where it spread
| Place | What to know |
|---|---|
| **Belgium, France, Germany** | First after Britain. They had coal and copied British machines |
| **United States** | Immigrant workers, large resources and railroads. The biggest single producer by 1900 |
| **Russia** | Late, pushed by the state. The **Trans-Siberian Railroad** was begun in 1891 |
| **Japan** | Late and fast, after the Meiji Restoration of 1868 (topic 5.6) |

### Asia's share falls
In 1750, India and China made most of the world's manufactured goods. By 1900 they made a small part. The CED's examples are:
- **Textiles** in India and Egypt, which couldn't match the price of British machine-made cloth
- **Shipbuilding** in India and Southeast Asia, which lost out to iron steamships
- **Iron works** in India

Policy mattered too. Britain ruled much of India. British cloth entered with low taxes, while Indian cloth faced high taxes in Britain.

### Share is not amount
This is a common mistake. A falling **share** doesn't mean that people stopped making things. The CED says these regions "continued to produce manufactured goods." If the whole world makes much more, a region can make the same amount and still have a smaller share.

### In the simulation
Press play to watch the shares change. Then change how fast world output grows, and see whether the rest of the world made more or less than before.`,
      blocks: [{ type: 'sim', sim: 'world-share-lab' }],
      precheck: q(
        'What happened to Asia’s share of world manufacturing between 1750 and 1900?',
        [
          'It fell, as industrial production grew in Europe and the United States',
          'It rose, as Asian factories replaced European ones',
          'It stayed about the same',
          'It fell to zero, as Asia stopped making goods',
        ],
        [
          'Correct. Asia kept producing, but it became a smaller part of the total.',
          'Incorrect. The opposite happened.',
          'Incorrect. It changed greatly.',
          'Incorrect. Production continued.',
        ]
      ),
      checkpoints: [
        q(
          'A region makes 50 of the world’s 100 units of cloth. Later it makes 60 of 300. What happened?',
          [
            'Its output rose, but its share fell from 50% to 20%',
            'Its output fell, and its share fell to 20%',
            'Its output rose, and its share rose to 60%',
            'Its output and its share stayed the same',
          ],
          [
            'Correct. 60 is more than 50, and 60 out of 300 is 20%.',
            'Incorrect. Its output went from 50 to 60, which is a rise.',
            'Incorrect. 60 is the output. The share is 60 out of 300.',
            'Incorrect. Both changed.',
          ]
        ),
        q(
          'Which best explains the decline of textile production in India in the 1800s?',
          [
            'Cheap machine-made British cloth and trade rules that favored Britain',
            'A lack of cotton in India',
            'A ban on weaving by Indian rulers',
            'Competition from Japanese factories before 1850',
          ],
          [
            'Correct. Both technology and colonial policy hurt Indian weavers.',
            'Incorrect. India grew and exported cotton.',
            'Incorrect. There was no such ban.',
            'Incorrect. Japan industrialized after 1868.',
          ]
        ),
      ],
      revisit:
        'Industry spread from Britain to northwestern Europe, the U.S., Russia and Japan. Asia and the Middle East kept producing, but their share fell. Examples: Indian and Egyptian textiles, ' +
        'Indian shipbuilding and iron.',
    },
    {
      id: '5.5',
      ced: 'KC-5.1.I.B, KC-5.1.I.E, KC-5.1.IV',
      title: 'Technology of the Industrial Age',
      minutes: 6,
      summary:
        'Steam engines and later internal combustion engines released the energy stored in coal and oil. A second industrial revolution brought steel, chemicals and electricity. Railroads, ' +
        'steamships and the telegraph opened the insides of continents.',
      body: String.raw`### The fossil fuels revolution
Before 1750, people got energy from muscles, wood, wind and water. **Fossil fuels** hold energy stored over millions of years.

| Engine | Fuel | Used for |
|---|---|---|
| **Steam engine** | Coal | Pumps, mills, railroads, ships |
| **Internal combustion engine** | Oil | Cars and, after 1900, airplanes |

James Watt didn't invent the steam engine. In the 1760s and 1770s he made it use **much less coal**, so it was worth using away from the mines.

### Two industrial revolutions
| | First (from about 1750) | Second (from about 1850) |
|---|---|---|
| Key goods | Textiles, iron | **Steel, chemicals, electricity, precision machinery** |
| Power | Coal and steam | Electricity and oil join coal |
| Leaders | Britain | Germany and the United States catch up |

The **Bessemer process** (1856) made steel cheap. Steel made longer bridges, taller buildings and stronger rails.

### Shrinking the world
- **Railroads** carried heavy goods across land. Before them, most trade stayed near water.
- **Steamships** didn't depend on wind, and they could travel **up rivers** into Africa and Asia.
- **The telegraph** sent messages in minutes that had taken weeks.

Together they made it possible to explore, trade with and control the **interior** of continents. This led to more trade and migration. It also made new empires possible, as you'll see in Unit 6.`,
      blocks: [
        sort('First or second industrial revolution?', ['First', 'Second'], [
          ['Water-powered cotton spinning', 0, 'Textiles led the first industrial revolution.'],
          ['Cheap steel from the Bessemer process', 1, 'It dates from 1856.'],
          ['Electric lighting', 1, 'Electricity spread in the late 1800s.'],
          ['Watt’s improved steam engine', 0, 'It dates from the 1760s and 1770s.'],
          ['Factory-made chemical dyes', 1, 'The chemical industry grew after 1850, above all in Germany.'],
        ]),
      ],
      precheck: q(
        'Which industries are most associated with the second industrial revolution?',
        [
          'Steel, chemicals and electricity',
          'Hand weaving and pottery',
          'Cotton spinning and water wheels',
          'Silver mining and shipbuilding in wood',
        ],
        [
          'Correct. They grew in the second half of the 1800s.',
          'Incorrect. These came before industrialization.',
          'Incorrect. These belong to the first.',
          'Incorrect. These are older industries.',
        ]
      ),
      checkpoints: [
        q(
          'How did steamships and railroads change global trade?',
          [
            'They opened interior regions, which increased trade and migration',
            'They ended the need for ports',
            'They limited trade to the coasts',
            'They reduced migration by making travel harder',
          ],
          [
            'Correct. Goods and people could now reach far inland.',
            'Incorrect. Ports became busier.',
            'Incorrect. Trade had been limited to coasts and rivers before.',
            'Incorrect. Travel became faster and cheaper.',
          ]
        ),
        q(
          'Why were fossil fuels such a major change for human societies?',
          [
            'They greatly increased the energy people could use',
            'They were the first source of energy people had used',
            'They were free of pollution',
            'They made machines unnecessary',
          ],
          [
            'Correct. Coal and oil added far more energy than muscle, wood, wind and water.',
            'Incorrect. People had long used wood, wind, water and animals.',
            'Incorrect. Coal smoke was a serious problem in cities.',
            'Incorrect. They powered machines.',
          ]
        ),
      ],
      revisit:
        'Steam engine (coal) and internal combustion engine (oil) released fossil fuel energy. Second industrial revolution: steel, chemicals, electricity, precision machinery. Railroads, ' +
        'steamships and the telegraph opened interiors.',
    },
    {
      id: '5.6',
      ced: 'KC-5.1.V.C, KC-5.2.II.A',
      title: 'Industrialization: Government’s Role',
      minutes: 5,
      summary:
        'Some governments pushed industry from above. Muhammad Ali built cotton mills in Egypt, and Meiji Japan reformed its whole society to match the West. Japan succeeded and became a regional ' +
        'power.',
      body: String.raw`### From above or from below
In Britain, private owners built most factories. In some later countries the **state** led, because it wanted to catch up quickly and defend itself.

### Muhammad Ali's Egypt (ruled 1805–1848)
**Muhammad Ali** governed Egypt for the Ottomans but acted almost independently. He:
- made farmers grow **cotton** and sell it to the state
- built state cotton mills and used the profits for a modern army
- taxed imports to protect his industry

European powers forced him to limit his army and open Egypt to trade. The factories declined, and Egypt went back to exporting raw cotton.

### Meiji Japan (from 1868)
In 1853, American warships under Matthew Perry arrived and demanded trade. Japan's leaders saw what had happened to China in the Opium Wars. In the **Meiji Restoration** of 1868, reformers ended the shogun's rule in the emperor's name.

| Area | Reform |
|---|---|
| **Government** | Constitution in 1889. The samurai lost their special rank |
| **Economy** | The state built railroads and model factories, then sold many to private families (**zaibatsu**) |
| **Army** | Drafted soldiers with modern weapons |
| **Knowledge** | Students were sent abroad, and schooling was required |

Japan then beat China in 1894–1895 and Russia in 1904–1905. It had become a **regional power**.

### Why did the results differ?
Japan kept its independence and control of its policy. Egypt faced European pressure before its industry was strong. Use this pair for comparison questions.`,
      precheck: q(
        'What was the main goal of the Meiji reforms?',
        [
          'To make Japan strong enough to resist Western control',
          'To return power to the shogun',
          'To end all contact with other countries',
          'To make Japan part of the Ottoman Empire',
        ],
        [
          'Correct. Leaders used Western methods to protect Japan’s independence.',
          'Incorrect. The shogun’s rule ended in 1868.',
          'Incorrect. Japan sent students and officials abroad.',
          'Incorrect. The two weren’t connected in this way.',
        ]
      ),
      checkpoints: [
        q(
          'How were Muhammad Ali’s Egypt and Meiji Japan similar?',
          [
            'In both, the state promoted industry in order to strengthen the country',
            'In both, private owners industrialized without government help',
            'Both became colonies of Britain before 1850',
            'Both rejected Western technology',
          ],
          [
            'Correct. Both are examples of state-sponsored industrialization.',
            'Incorrect. The state led in both.',
            'Incorrect. Neither did. Britain occupied Egypt in 1882, and Japan stayed independent.',
            'Incorrect. Both used Western machines and experts.',
          ]
        ),
        q(
          'Which event most directly pushed Japan’s leaders to reform?',
          [
            'The arrival of American warships demanding trade',
            'The invention of the steam engine in Japan',
            'The defeat of Russia in 1905',
            'The French Revolution',
          ],
          [
            'Correct. It showed that Japan couldn’t keep Western powers out by force.',
            'Incorrect. Steam engines came from Europe.',
            'Incorrect. This was a result of reform.',
            'Incorrect. It happened much earlier and far away.',
          ]
        ),
      ],
      revisit:
        'State-led industry: Muhammad Ali’s cotton mills in Egypt, and Meiji Japan after 1868. Cause in Japan: Western pressure (Perry, 1853). Result: Japan became a regional power, while Egypt’s ' +
        'mills declined under European pressure.',
    },
    {
      id: '5.7',
      ced: 'KC-5.1.III.A–B, KC-5.1',
      title: 'Economic Developments and Innovations',
      minutes: 6,
      summary:
        'Western Europe moved from mercantilism to free trade, influenced by Adam Smith. Stock markets and limited liability helped businesses grow across borders. More goods became affordable, ' +
        'though not for everyone.',
      body: String.raw`### From mercantilism to free markets
| | Mercantilism | Laissez-faire capitalism |
|---|---|---|
| Goal | More gold and silver for the state | More wealth through trade |
| Government | Controls trade with tariffs and monopolies | Mostly stays out |
| View of trade | One side wins | Both sides can gain |

**Adam Smith** argued in *The Wealth of Nations* (1776) that people who follow their own interest in a free market also help society, as if led by an "invisible hand." Prices set by supply and demand would guide the economy better than officials could.

**Laissez-faire** is French for "let do," or leave it alone. Britain moved toward **free trade** in the 1800s. For example, it ended its tax on imported grain, the Corn Laws, in 1846.

### New ways to raise money
- **Stock markets:** companies sell shares to many people to raise large sums.
- **Limited-liability corporations:** an investor can lose only what they put in. If the company fails, its creditors can't take the investor's house.

These made it safer to invest in big projects such as railroads.

### Transnational businesses
A **transnational** company works in several countries.
- **HSBC** (Hong Kong and Shanghai Banking Corporation) was founded in 1865 to finance trade between Asia and Europe.
- **Unilever**, based in England and the Netherlands, began with soap and margarine. It got palm oil from British West Africa and the Belgian Congo, where many workers were forced to labor.

### Effects on daily life
Factories made more kinds of goods at lower prices, and **consumer culture** grew. Standards of living rose **for some**. That limit is in the CED's own words, so use it: many workers saw few gains for decades.`,
      blocks: [
        sort('Mercantilism or free trade?', ['Mercantilism', 'Laissez-faire'], [
          ['A colony may trade only with its ruling country', 0, 'The state controls trade for its own benefit.'],
          ['Prices are set by supply and demand', 1, 'The market decides, not officials.'],
          ['The government gives one company a monopoly on tea', 0, 'State monopolies were common under mercantilism.'],
          ['Britain ends its tax on imported grain', 1, 'Repeal of the Corn Laws opened trade.'],
          ['A country’s wealth is measured by its gold', 0, 'This is a central mercantilist idea.'],
        ]),
      ],
      precheck: q(
        'What did Adam Smith argue?',
        [
          'Free markets guide the economy better than government control',
          'Governments should own all factories',
          'Countries should collect as much gold as they can',
          'Workers should overthrow the owners of factories',
        ],
        [
          'Correct. This is laissez-faire capitalism.',
          'Incorrect. That is closer to communism.',
          'Incorrect. That is mercantilism, which he criticized.',
          'Incorrect. That was Karl Marx’s view.',
        ]
      ),
      checkpoints: [
        q(
          'How did limited liability encourage investment?',
          [
            'Investors could lose only the money they had put in',
            'Investors were promised a profit every year',
            'The government paid back all losses',
            'Only the richest families could buy shares',
          ],
          [
            'Correct. Lower risk brought in more investors.',
            'Incorrect. Profits were never certain.',
            'Incorrect. Investors still lost what they had put in.',
            'Incorrect. Shares let many people invest smaller amounts.',
          ]
        ),
        q(
          'Which statement about industrial capitalism and living standards is most accurate?',
          [
            'Standards rose for some people, while many workers gained little at first',
            'Standards rose equally for everyone at once',
            'Standards fell for everyone and never recovered',
            'Goods became more expensive and harder to find',
          ],
          [
            'Correct. The gains were uneven.',
            'Incorrect. The middle class gained much earlier.',
            'Incorrect. The middle class gained, and workers’ wages rose later in the century.',
            'Incorrect. Factory goods became cheaper and more varied.',
          ]
        ),
      ],
      revisit:
        'Mercantilism gave way to free trade and laissez-faire (Adam Smith, 1776). Stock markets and limited liability raised capital. Transnational firms: HSBC, Unilever. More affordable goods, ' +
        'and better living standards for some.',
    },
    {
      id: '5.8',
      ced: 'KC-5.1.V.A, B, D, KC-5.3.IV.A.ii',
      title: 'Reactions to the Industrial Economy',
      minutes: 7,
      summary:
        'Workers formed unions, governments passed reforms, and Karl Marx called for revolution. The Ottoman Empire and Qing China tried to modernize, but powerful groups inside each one resisted.',
      body: String.raw`### Three responses in industrial countries
| Response | What it wanted | Example |
|---|---|---|
| **Labor unions** | Better pay, shorter hours, safer work | Strikes and workers' parties |
| **Government reform** | Fix the worst problems, keep the system | Britain's **Factory Act of 1833** limited child labor |
| **Socialism and communism** | Replace the system | Karl Marx |

### Karl Marx
**Karl Marx** and Friedrich Engels published *The Communist Manifesto* in 1848. Their argument:
1. History is a struggle between classes.
2. In industrial society, the **bourgeoisie** own the factories, and the **proletariat** sell their labor.
3. Owners keep the profit that workers create.
4. Workers will overthrow the owners, and a society without classes will follow.

**Socialism** is the wider idea that society should own or control production. Marx's **communism** is one form of it. Many socialists wanted change through elections, not revolution.

### Two empires try to reform
| | Ottoman Empire | Qing China |
|---|---|---|
| Program | **Tanzimat**, 1839–1876 | **Self-Strengthening Movement**, from the 1860s |
| Aim | New laws, schools and army. Equal treatment of subjects | Western weapons and ships, Confucian values |
| Who resisted | Some religious leaders and officials | Conservative officials at court |

Both began after military defeats. Both were held back by people who would lose power. China's loss to Japan in 1895 showed how limited its reforms had been.

### Sourcing tip
For a document about factories, ask who is speaking. A factory owner, a child worker and a member of Parliament have different **purposes**. Say how that purpose shapes what the document includes or leaves out.`,
      blocks: [
        sort('Which response is it?', ['Labor union', 'Government reform', 'Marxism'], [
          ['Miners stop work until their pay goes up', 0, 'A strike is a union’s main tool.'],
          ['A law bans young children from textile mills', 1, 'Britain’s Factory Act of 1833 did this.'],
          ['“The workers must take the factories from the owners”', 2, 'Marx called for the overthrow of the owners.'],
          ['Germany sets up health insurance for workers', 1, 'Bismarck did this in the 1880s, partly to weaken socialism.'],
          ['A pamphlet says history is a struggle between classes', 2, 'The Communist Manifesto opens with this claim.'],
          ['Printers join together to demand a ten-hour day', 0, 'They act together to improve working conditions.'],
        ]),
      ],
      precheck: q(
        'In Marx’s view, who are the proletariat?',
        [
          'Workers who sell their labor for wages',
          'Owners of factories and capital',
          'Nobles who own land',
          'Government officials',
        ],
        [
          'Correct. Marx expected them to lead a revolution.',
          'Incorrect. These are the bourgeoisie.',
          'Incorrect. Nobles belonged to the older feudal order.',
          'Incorrect. Marx saw the state as serving the owners.',
        ]
      ),
      checkpoints: [
        q(
          'What did the Tanzimat reforms and the Self-Strengthening Movement have in common?',
          [
            'Both were efforts to modernize that some powerful groups resisted',
            'Both were led by Karl Marx’s followers',
            'Both ended with the empire becoming a republic by 1870',
            'Both rejected all Western methods',
          ],
          [
            'Correct. Both empires tried to strengthen themselves against industrial powers.',
            'Incorrect. Both were led by officials of the empire.',
            'Incorrect. Neither empire became a republic then.',
            'Incorrect. Both borrowed Western military methods.',
          ]
        ),
        q(
          'How did labor unions differ from Marxist revolutionaries?',
          [
            'Most unions wanted better conditions within the system, while Marxists wanted to replace the system',
            'Unions wanted to end all factories, while Marxists wanted to build more',
            'Unions were run by factory owners, while Marxists were run by the state',
            'Unions wanted lower wages, while Marxists wanted higher wages',
          ],
          [
            'Correct. One sought reform, and the other sought revolution.',
            'Incorrect. Unions wanted better jobs, not an end to them.',
            'Incorrect. Unions were formed by workers.',
            'Incorrect. Unions fought for higher wages.',
          ]
        ),
      ],
      revisit:
        'Responses: unions (better conditions), government reforms (Factory Act of 1833), and Marx (1848: proletariat against bourgeoisie). Tanzimat and Self-Strengthening tried to modernize, and ' +
        'elites resisted.',
    },
    {
      id: '5.9',
      ced: 'KC-5.1.VI.A–C',
      title: 'Society and the Industrial Age',
      minutes: 5,
      summary:
        'Industry created a middle class and an industrial working class. Working-class women and children earned wages, while middle-class women were expected to stay home. Cities grew faster than ' +
        'their housing, water and sewers.',
      body: String.raw`### New classes
| Class | Who | Life |
|---|---|---|
| **Middle class** | Factory owners, managers, doctors, lawyers, shopkeepers | Rising income, schooling, consumer goods |
| **Industrial working class** | Factory workers, miners | Low pay, long hours, crowded housing |

Before, rank came mostly from birth and land. Now it came more and more from **money and occupation**.

### Women's roles split by class
- **Working-class women**, and often children, worked for wages. The family couldn't live on one income.
- **Middle-class women** were more and more limited to the home and raising children. A wife who didn't work showed that the family was well off. This ideal is often called the **cult of domesticity**.

So industry pulled some women **into** paid work and pushed others **out** of it. Don't write about "women" as one group.

### Fast-growing cities
People moved to cities faster than cities could build. The results were:
- **pollution** from coal smoke
- **housing shortages** and crowded rooms
- **public health crises**, such as cholera from dirty water
- **poverty and crime**
- too few **sewers, clean water and police**

Later in the century, cities responded. London built a large sewer system after the "Great Stink" of 1858. Many cities added parks, police and public transport.

### Contextualization tip
To place a document about a city slum, name the wider process: rapid **urbanization** that came with industrial capitalism. Then link it to the document in one sentence.`,
      precheck: q(
        'How did industrialization affect middle-class women?',
        [
          'They were increasingly expected to stay in the household and raise children',
          'Most of them went to work in textile factories',
          'They gained the right to vote in most countries by 1850',
          'They became the main owners of factories',
        ],
        [
          'Correct. Their families didn’t need a second income.',
          'Incorrect. Those workers were mostly from the working class.',
          'Incorrect. National voting rights came later.',
          'Incorrect. Owners were mostly men.',
        ]
      ),
      checkpoints: [
        q(
          'Why did working-class and middle-class women have different experiences?',
          [
            'Working-class families needed more than one income, while middle-class families often did not',
            'Laws banned middle-class women from living in cities',
            'Factories hired only middle-class women',
            'Working-class women had more schooling',
          ],
          [
            'Correct. Economic need decided who worked for wages.',
            'Incorrect. There were no such laws.',
            'Incorrect. Factories hired mostly working-class women.',
            'Incorrect. They usually had less.',
          ]
        ),
        q(
          'Cholera spread quickly in industrial cities in the 1800s. Which factor best explains this?',
          [
            'Cities grew faster than their water and sewer systems',
            'Factories produced the disease in their machines',
            'People were moving from cities to farms',
            'Governments had banned doctors from cities',
          ],
          [
            'Correct. Crowding and dirty water spread the disease.',
            'Incorrect. Cholera spreads through dirty water.',
            'Incorrect. People were moving into cities.',
            'Incorrect. There was no such ban.',
          ]
        ),
      ],
      revisit:
        'New classes: middle class and industrial working class. Working-class women and children earned wages. Middle-class women were kept to the home. Fast urbanization brought pollution, ' +
        'disease, crime and housing shortages.',
    },
    {
      id: '5.10',
      ced: 'KC-5.1, KC-5.3 review',
      title: 'Continuity and Change in the Industrial Age',
      minutes: 6,
      summary:
        'Industrialization changed how people worked, traveled and lived. But farming, inequality and limits on women’s rights continued. The skill here is to say how much changed, and to prove it.',
      body: String.raw`### What changed and what didn't
| Area | Change | Continuity |
|---|---|---|
| **Economy** | Factories, free trade, consumer goods | Most of the world's people still farmed |
| **Society** | Middle and working classes | Wealth stayed unequal |
| **Politics** | Republics, nations, wider voting | Many monarchies survived. Few women could vote |
| **World** | Railroads, steamships, the telegraph | Long-distance trade still moved raw materials and luxuries |

### "To what extent"
The learning objective says "explain the **extent**." That means a judgment about how much, such as "greatly," "mostly" or "only in some places." Then give evidence for the change **and** for its limits.

${steps({
  title: 'Write a continuity and change thesis',
  steps: [
    { title: 'Answer how much', body: 'Choose a word such as “greatly” or “unevenly.”' },
    { title: 'Name the biggest change', body: 'Example: machines and fossil fuels moved work from homes and farms to factories.' },
    { title: 'Name one continuity', body: 'Example: outside a few industrial regions, most people still farmed.' },
    { title: 'Put them in one sentence', body: 'Use “although” for the continuity and state the change as your main claim.' },
  ],
  answer: 'Although most of the world’s people still farmed in 1900, industrialization greatly changed society between 1750 and 1900, because it created new classes and gave industrial states power over the rest of the world.',
})}

### Link the two revolutions
Political and industrial revolutions helped each other. New laws protected property and trade. Industry created a middle class that wanted a voice in government, and a working class that wanted rights.`,
      blocks: [
        timeline('Two revolutions at a glance', [
          [1776, 'Adam Smith publishes The Wealth of Nations'],
          [1804, 'Haiti becomes independent'],
          [1833, 'Britain’s Factory Act limits child labor'],
          [1848, 'Marx and Engels publish The Communist Manifesto'],
          [1868, 'The Meiji Restoration begins in Japan'],
          [1871, 'The German states unite'],
          [1893, 'New Zealand gives women the vote'],
        ]),
      ],
      precheck: q(
        'Which is a continuity between 1750 and 1900?',
        [
          'Most of the world’s people worked in farming',
          'Coal and oil powered machines',
          'Messages could cross oceans in minutes',
          'Factory workers formed a large social class',
        ],
        [
          'Correct. Industry was concentrated in a few regions.',
          'Incorrect. This is a change.',
          'Incorrect. The telegraph made this possible during the period.',
          'Incorrect. This class was new.',
        ]
      ),
      checkpoints: [
        q(
          'Which thesis best answers “to what extent did industrialization change society from 1750 to 1900”?',
          [
            'Industrialization greatly changed work and social class in industrial regions, although most people elsewhere still farmed',
            'Industrialization happened between 1750 and 1900',
            'Industrialization changed many things in many places',
            'The steam engine was improved by James Watt',
          ],
          [
            'Correct. It says how much, what changed, and what stayed the same.',
            'Incorrect. This restates the question.',
            'Incorrect. It’s too general to argue.',
            'Incorrect. It’s a fact, not an argument.',
          ]
        ),
        q(
          'Which evidence best shows a limit on political change in this period?',
          [
            'In 1900, women could not vote in national elections in most countries',
            'Haiti became independent in 1804',
            'Germany was unified in 1871',
            'The French king was executed in 1793',
          ],
          [
            'Correct. Rights grew, but not for everyone.',
            'Incorrect. This shows change.',
            'Incorrect. This also shows change.',
            'Incorrect. This shows a major change.',
          ]
        ),
      ],
      revisit:
        'Judge how much changed. Changes: factories, new classes, nations, faster transport. Continuities: most people farmed, wealth was unequal, few women could vote. Put the continuity after ' +
        '“although.”',
    },
  ],
};

export default pack;
