/**
 * AP World History: Modern Unit 4: Transoceanic Interconnections
 * (c. 1450–c. 1750) — study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 4.1–4.8; KC-4.1, 4.2, 4.3 and 5.3.III.C). The CED's illustrative examples
 * (caravel, carrack, fluyt; mit'a, encomienda, hacienda; Asante and Kongo; the
 * Pueblo Revolt, Fronde, Maroons, Ana Nzinga; casta, timars, boyars) are the
 * evidence. Land empires are in Unit 3.
 *
 * Two Apex simulations: silver-lab (why silver flowed to China) and shares-lab
 * (how a joint-stock company spreads risk). Gold–silver rates are the usual
 * textbook round figures for about 1600. The textbook map lists no intelligent
 * textbook for this unit, so it is written from the CED alone.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-world-history-modern/unit-4',
  subject: 'AP World History: Modern',
  unit: 'Unit 4: Transoceanic Interconnections',
  examWeight: '12–15% of the exam',
  intro:
    'Before 1492, the Americas and Afro-Eurasia had almost no contact. By 1750, silver mined in Bolivia paid for silk in China, potatoes fed Europe, and millions of ' +
    'Africans had been enslaved and taken across the Atlantic. This unit follows how that happened: new ships, new empires, new trade, and the people who paid for it.',
  sections: [
    {
      id: '4.1',
      ced: 'KC-4.1.II, KC-4.1.II.A',
      title: 'Technological Innovations',
      minutes: 5,
      summary:
        'European sailors combined tools and knowledge from the Classical, Islamic and Asian worlds with new ship designs. Learning the patterns of wind and current made ' +
        'long ocean voyages possible.',
      body: String.raw`### Borrowed knowledge
Europeans didn't invent ocean travel from nothing. They learned from others through trade:

| Tool | Where it came from | What it does |
|---|---|---|
| **Magnetic compass** | China | Shows direction, even under clouds |
| **Lateen sail** | Mediterranean and Indian Ocean sailors | A triangular sail that lets a ship sail toward the wind |
| **Astronomical charts, astrolabe** | Greek and Islamic scholars | Use the sun and stars to find latitude |

### New ships
| Ship | Used by | Strength |
|---|---|---|
| **Caravel** | Portugal | Small and fast, good for exploring coasts |
| **Carrack** | Portugal, Spain | Large, with room for cargo and cannons |
| **Fluyt** | The Dutch | Cheap to build, carried lots of cargo with a small crew |

### Winds and currents
In the Atlantic, winds and currents move in giant circles. Portuguese sailors found that to get home from West Africa, they had to sail **out into the ocean** first and catch the winds back. In the Indian Ocean, sailors already used the **monsoon** winds, which change direction with the seasons.

### For essays
This topic is about **diffusion**: ideas spreading from one society to another. A strong sentence names the source. For example: "The compass, developed in China, reached Europe through trade and helped sailors cross open ocean."`,
      precheck: {
        question: 'Which best explains how Europeans were able to sail across oceans after 1450?',
        choices: [
          'They combined borrowed tools, such as the compass and lateen sail, with new ship designs',
          'They invented every tool they used by themselves',
          'They used steam-powered ships',
          'They followed maps made by Columbus’s crew in 1400',
        ],
        answer: 0,
        explanations: [
          'Correct. Much of the knowledge came from the Islamic and Asian worlds.',
          'Incorrect. The compass came from China, for example.',
          'Incorrect. Steamships came in the 1800s.',
          'Incorrect. Columbus first sailed west in 1492.',
        ],
      },
      checkpoints: [
        {
          question: 'Why was the fluyt important to Dutch trade?',
          choices: [
            'It carried a lot of cargo with a small crew, so shipping cost less',
            'It was the fastest warship in the world',
            'It could sail without any wind',
            'It was built to carry settlers to China',
          ],
          answer: 0,
          explanations: [
            'Correct. Lower costs helped Dutch merchants beat their rivals.',
            'Incorrect. It was designed for cargo, not battle.',
            'Incorrect. It was a sailing ship.',
            'Incorrect. Its purpose was carrying goods.',
          ],
        },
        {
          question: 'A historian writes, "European exploration depended on cross-cultural exchange." Which evidence best supports this?',
          choices: [
            'The magnetic compass came to Europe from China',
            'Spain paid for the voyages of Columbus',
            'The Dutch and Portuguese competed for trade',
            'Many sailors died of disease on long voyages',
          ],
          answer: 0,
          explanations: [
            'Correct. It shows technology moving from one culture to another.',
            'Incorrect. This is about state support, not exchange between cultures.',
            'Incorrect. This is about rivalry.',
            'Incorrect. This is about the dangers of sailing.',
          ],
        },
      ],
      revisit:
        'Compass (China), lateen sail, astrolabe and charts (Greek, Islamic). Ships: caravel, carrack, fluyt. Wind and current patterns. Key idea: diffusion.',
    },
    {
      id: '4.2',
      ced: 'KC-4.1.III, KC-4.1.III.A–C',
      title: 'Exploration: Causes and Events',
      minutes: 6,
      summary:
        'States paid for exploration to gain wealth and power. Portugal built a trading-post empire in Africa and Asia. Spain crossed the Atlantic and Pacific. England, ' +
        'France and the Netherlands looked for northern routes to Asia.',
      body: String.raw`### Why states paid for voyages
Exploration was expensive and risky, so **rulers** supported it. What did they want?

- **Wealth:** direct access to Asian spices, silk and cotton. Muslim and Italian merchants controlled the older routes.
- **Power:** land, trade and prestige before a rival got them.
- **Religion:** spreading Christianity.

### Who went where
| State | Goal | Result |
|---|---|---|
| **Portugal** | Sail around Africa to Asia | A **trading-post empire**: forts at key ports, such as Goa and Malacca, rather than large colonies |
| **Spain** | Reach Asia by sailing west | Columbus reached the Caribbean in 1492. Conquest of the Aztec and Inca empires followed. |
| **England, France, Netherlands** | Find a **northern** route to Asia | They didn't find one, but they claimed land and fished in North America |

### Two kinds of empire
Portugal had about a million people, too few to conquer India or China. So it used cannons to control **sea routes** and make other merchants pay. Spain ruled **land and people** in the Americas.

This contrast is useful in comparison essays: **trading posts** in Asia and Africa, **settler and land-based colonies** in the Americas.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Crossing the oceans',
            instruction: 'put these in order, earliest first',
            events: [
              { year: 1488, label: 'Dias rounds the southern tip of Africa' },
              { year: 1492, label: 'Columbus reaches the Caribbean' },
              { year: 1498, label: 'Da Gama reaches India by sea' },
              { year: 1521, label: 'The Aztec capital falls to Spain and its Native allies' },
              { year: 1571, label: 'Spain founds Manila, linking the Americas to Asia' },
              { year: 1602, label: 'The Dutch East India Company is formed' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What was a trading-post empire?',
        choices: [
          'Control of key ports and sea routes instead of large areas of land',
          'A network of farms worked by settlers',
          'An alliance of merchants with no ruler',
          'A system for delivering mail between colonies',
        ],
        answer: 0,
        explanations: [
          'Correct. Portugal used this model in Africa and Asia.',
          'Incorrect. That describes a settler colony.',
          'Incorrect. The Portuguese crown ran the empire.',
          'Incorrect. The "posts" were forts and markets.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did England, France and the Netherlands explore the North Atlantic?',
          choices: [
            'They hoped to find another sailing route to Asia',
            'They wanted to trade with the Aztec Empire',
            'They were invited by Native nations',
            'They wanted to avoid trading with Asia',
          ],
          answer: 0,
          explanations: [
            'Correct. Spain and Portugal controlled the southern routes.',
            'Incorrect. Spain had conquered the Aztec Empire by 1521.',
            'Incorrect. They went to look for a route and for wealth.',
            'Incorrect. Reaching Asia was the goal.',
          ],
        },
        {
          question: 'Which is the best comparison of the Portuguese and Spanish empires in the 1500s?',
          choices: [
            'Portugal mostly controlled ports in Africa and Asia, while Spain ruled large areas of the Americas',
            'Spain mostly controlled ports, while Portugal conquered China',
            'Both avoided using military force',
            'Neither had support from its ruler',
          ],
          answer: 0,
          explanations: [
            'Correct. The two empires were organized in different ways.',
            'Incorrect. Portugal never conquered China.',
            'Incorrect. Both used force: cannons at sea and armies on land.',
            'Incorrect. Both were supported by the state.',
          ],
        },
      ],
      revisit:
        'States sponsored voyages for wealth, power and religion. Portugal: trading posts. Spain: Americas and Manila. England, France, Netherlands: northern routes. ' +
        '1492 Columbus, 1498 da Gama.',
    },
    {
      id: '4.3',
      ced: 'KC-4.1.V, KC-4.1.V.A–D',
      title: 'The Columbian Exchange',
      minutes: 7,
      summary:
        'Contact after 1492 moved plants, animals and diseases between hemispheres. Disease killed huge numbers of Indigenous Americans. American crops fed growing populations in ' +
        'Afro-Eurasia, and plantations grew cash crops with forced labor.',
      body: String.raw`### What crossed the ocean
| To the Americas | To Afro-Eurasia |
|---|---|
| Smallpox, measles, malaria | Potatoes, maize (corn), cassava |
| Horses, pigs, cattle | Tomatoes, chili peppers |
| Wheat, sugar, grapes | Cacao, tobacco |
| Okra and rice, brought by enslaved Africans | Silver (a trade good, not part of the biological exchange) |

### Disease
People in the Americas had never been exposed to smallpox or measles, so they had no **immunity**. Mosquitoes and rats that came on ships spread more disease. Nobody planned this, but it was a catastrophe. In many regions, historians estimate that around **90%** of people died within about 150 years. War and forced labor made it worse.

This helps explain two later developments:
- Small European forces, with Native allies, could conquer large empires.
- Colonizers turned to **enslaved Africans** for labor.

### Food and population
American crops grew well where older ones didn't:
- **Potatoes** in cool northern Europe
- **Maize and sweet potatoes** on dry hills in China
- **Cassava** in West and Central Africa

More food and a better diet helped the population of Afro-Eurasia **grow**.

### Cash crops
Sugar, tobacco and later cotton were **cash crops**: grown to sell, not to eat. They were grown on **plantations** with forced labor, mostly for buyers in Europe and the Middle East.

### Animals change the land
Horses changed hunting and war for peoples of the North American Plains. Pigs and cattle ate crops and damaged fields.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which way did it travel?',
            buckets: ['To the Americas', 'To Afro-Eurasia'],
            items: [
              { label: 'Potatoes', bucket: 1, why: 'First grown in the Andes. They became a staple in northern Europe.' },
              { label: 'Horses', bucket: 0, why: 'Spanish horses spread across the Plains.' },
              { label: 'Smallpox', bucket: 0, why: 'It was common in Afro-Eurasia, so many people there had immunity.' },
              { label: 'Cassava', bucket: 1, why: 'From South America. It became a staple in West and Central Africa.' },
              { label: 'Sugarcane', bucket: 0, why: 'It came from Asia by way of the Mediterranean and Atlantic islands.' },
              { label: 'Maize', bucket: 1, why: 'First grown in Mexico. It spread to Africa, China and Europe.' },
              { label: 'Okra', bucket: 0, why: 'Enslaved Africans brought it with them.' },
              { label: 'Tomatoes', bucket: 1, why: 'Italian cooking had no tomatoes before 1492.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Why did diseases such as smallpox kill so many people in the Americas?',
        choices: [
          'People there had never been exposed, so they had no immunity',
          'Europeans had a cure and kept it secret',
          'The climate made the diseases stronger',
          'The Americas had more cities than Europe',
        ],
        answer: 0,
        explanations: [
          'Correct. In Afro-Eurasia, many people had survived the diseases as children.',
          'Incorrect. No one had a cure.',
          'Incorrect. Immunity was the key difference.',
          'Incorrect. The size of cities doesn’t explain the difference.',
        ],
      },
      checkpoints: [
        {
          question: 'Which was an effect of American crops on Afro-Eurasia?',
          choices: [
            'Population growth, because people had more food and a more varied diet',
            'Population decline, because the crops carried smallpox',
            'The end of farming in China',
            'The end of trade between Europe and Asia',
          ],
          answer: 0,
          explanations: [
            'Correct. Potatoes, maize and cassava grew where other crops did poorly.',
            'Incorrect. Smallpox traveled the other way.',
            'Incorrect. Farming in China expanded onto new land.',
            'Incorrect. Trade grew.',
          ],
        },
        {
          question: 'How did the Columbian Exchange contribute to the Atlantic slave trade?',
          choices: [
            'Disease killed many Indigenous workers while sugar plantations needed more labor',
            'Potatoes were grown mainly on slave plantations in Europe',
            'Enslaved Africans asked to work in the Americas',
            'Horses made plantation labor unnecessary',
          ],
          answer: 0,
          explanations: [
            'Correct. Colonizers turned to enslaved Africans to fill the demand.',
            'Incorrect. European peasants grew potatoes for food.',
            'Incorrect. They were taken by force.',
            'Incorrect. Sugar needed a great deal of human labor.',
          ],
        },
      ],
      revisit:
        'To the Americas: disease, horses, cattle, pigs, wheat, sugar, okra, rice. To Afro-Eurasia: potatoes, maize, cassava, tomatoes. Effects: deaths in the Americas, ' +
        'population growth in Afro-Eurasia, plantations.',
    },
    {
      id: '4.4',
      ced: 'KC-4.3.II.A, KC-4.3.II.C, KC-4.2.II.B–D',
      title: 'Maritime Empires Established',
      minutes: 9,
      summary:
        'Five European states built sea empires. Some Asian states limited European trade, and some African states grew from it. The Indian Ocean network kept going. Colonies in the ' +
        'Americas used old labor systems and brought in new ones, above all chattel slavery.',
      body: String.raw`### European empires, local power
Portugal, Spain, the Netherlands, France and Britain competed for trade, land and religious influence. But Europeans didn't control everything.

| Place | Response |
|---|---|
| **Tokugawa Japan** | Expelled most Europeans in the 1630s. Only the Dutch could trade, at one island in Nagasaki. |
| **Ming China** | Banned private sea trade for long periods and limited foreigners to certain ports |
| **Asante, Kongo** | Grew in power by trading gold, ivory and enslaved people for guns and other goods |
| **Indian Ocean** | Gujarati, Javanese, Omani and Swahili Arab merchants kept trading. Europeans joined a network that already existed. |

### Labor in the Americas
| System | How it worked |
|---|---|
| **Mit'a** | An Inca system of required public work. Spain changed it to force people into silver mines. |
| **Encomienda** | A Spaniard could demand labor and tribute from a Native community, and was supposed to protect and convert them |
| **Hacienda** | Large estates where workers were often tied to the land by debt |
| **Indentured servitude** | A person worked for several years, often to pay for the voyage, and then was free |
| **Chattel slavery** | People were treated as property for life, and so were their children |

The mit'a is a good example of **continuity and change**: the name stayed, but the purpose and the brutality changed.

### Slavery: what continued, what changed
**Continued:** In Africa, enslaved people were often taken into households. Others were sold across the Sahara to the Mediterranean, or across the Indian Ocean.

**Changed:** Plantations in the Americas created a huge new demand. About **12.5 million** Africans were forced onto ships across the Atlantic between about 1500 and the 1860s, and nearly 2 million died on the voyage. Atlantic slavery was tied to **race**, passed from parent to child, and was run for profit on a scale not seen before.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which labor system?',
            buckets: ['Mit’a', 'Encomienda', 'Indentured servitude', 'Chattel slavery'],
            items: [
              { label: 'A worker signs a contract for 5 years to pay for the voyage', bucket: 2, why: 'The contract ended, and then the worker was free.' },
              { label: 'A village must send some of its men to the silver mines each year', bucket: 0, why: 'Spain adapted this Inca system for the mines at Potosí.' },
              { label: 'A child is born enslaved because the mother is enslaved', bucket: 3, why: 'Chattel slavery was inherited.' },
              { label: 'A Spaniard receives the right to a community’s labor and tribute', bucket: 1, why: 'The grant was of labor and tribute, not of the land itself.' },
              { label: 'A person is bought and sold as property on a sugar island', bucket: 3, why: '"Chattel" means movable property.' },
              { label: 'A holder is told to convert the people who work for him', bucket: 1, why: 'Conversion was the official reason for the system.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'How did chattel slavery in the Americas differ from indentured servitude?',
        choices: [
          'It lasted for life and was passed to children, while servants were freed after a set time',
          'It paid workers higher wages',
          'It applied only to people who owed money',
          'It was used only in Africa',
        ],
        answer: 0,
        explanations: [
          'Correct. Enslaved people were legally treated as property.',
          'Incorrect. Enslaved people weren’t paid.',
          'Incorrect. Debt was tied to indenture and haciendas.',
          'Incorrect. It was central to plantation colonies in the Americas.',
        ],
      },
      checkpoints: [
        {
          question: 'Which best shows continuity in the Indian Ocean after Europeans arrived?',
          choices: [
            'Gujarati and Javanese merchants kept trading across the region',
            'The Portuguese built forts at Goa and Malacca',
            'The Dutch formed a joint-stock company',
            'Cassava was grown in West Africa',
          ],
          answer: 0,
          explanations: [
            'Correct. The older network kept working, with Europeans added to it.',
            'Incorrect. This is a change.',
            'Incorrect. This was new in 1602.',
            'Incorrect. This is a change, and it isn’t about the Indian Ocean.',
          ],
        },
        {
          question: 'Why did Tokugawa Japan restrict European trade?',
          choices: [
            'To limit the disruption that foreign merchants and missionaries could cause',
            'To help Spain conquer the Philippines',
            'Because Japan had no goods to trade',
            'Because the Dutch had conquered it',
          ],
          answer: 0,
          explanations: [
            'Correct. The shoguns saw Christianity and foreign influence as threats to their control.',
            'Incorrect. Japan played no part in that.',
            'Incorrect. Japan exported silver and copper.',
            'Incorrect. The Dutch traded there under strict limits.',
          ],
        },
      ],
      revisit:
        'Empires: Portugal, Spain, Netherlands, France, Britain. Limits: Tokugawa, Ming. Growth: Asante, Kongo. Labor: mit’a, encomienda, hacienda, indenture, chattel slavery. ' +
        'About 12.5 million Africans forced across the Atlantic.',
    },
    {
      id: '4.5',
      ced: 'KC-4.1.IV, KC-4.1.VI, KC-4.2.II.A, KC-4.2.III.C, KC-4.3.III.ii',
      title: 'Maritime Empires Maintained and Developed',
      minutes: 10,
      summary:
        'Mercantilist rulers wanted exports, colonies and silver. Joint-stock companies raised money by sharing risk. Silver from Spanish America flowed to China. The Atlantic system ' +
        'moved goods, wealth and enslaved people, and mixed cultures and religions.',
      body: String.raw`### Mercantilism
**Mercantilism** is the idea that the world has a limited amount of wealth, so a state should get as much gold and silver as it can. The rules that follow:
- Export more than you import.
- Use colonies for raw materials, and make them buy from you.
- Keep rivals out.

This led to conflict, such as Muslim–European rivalry in the Indian Ocean and Morocco's war with Songhai over trans-Saharan trade.

### Joint-stock companies
A **joint-stock company** sells shares to many investors. Each one shares the profit, and risks only what they put in. The state often gave a company a **monopoly**, meaning no one else could trade there. The **Dutch East India Company (VOC)** and the **British East India Company** even had their own armies.

Use the first simulation to see why investors liked shares.

### The global flow of silver
Spanish mines, above all **Potosí** in Bolivia, produced huge amounts of silver. Much of it ended up in **China**, because:
1. Ming China required taxes to be paid in silver.
2. So silver was worth more in China than in Europe.
3. Europeans had few other goods that China wanted.

Silver crossed the Pacific in **Manila galleons** and went through Europe to Asia. In return came silk, porcelain and tea.

### The Atlantic system
Goods, wealth and people moved between Europe, Africa and the Americas. Some effects:
- **In Africa:** about two-thirds of the people taken were men, so in some regions women outnumbered men. Women took on new work, and men often had more than one wife.
- **Everywhere:** African, American and European peoples and cultures **mixed**, in food, language, music and families.

### Work and belief
- Peasants and artisans worked **harder** to meet demand: wool and linen in Western Europe, cotton in India, silk in China.
- Religions spread and blended. **Syncretism** is a mix of beliefs, such as **Vodun** in Haiti or the Virgin of Guadalupe in Mexico.`,
      blocks: [{ type: 'sim', sim: 'shares-lab' }, { type: 'sim', sim: 'silver-lab' }],
      precheck: {
        question: 'What was the main goal of mercantilism?',
        choices: [
          'To increase a state’s wealth by exporting more than it imported and controlling colonial trade',
          'To let all countries trade freely',
          'To end the use of silver as money',
          'To give colonies their independence',
        ],
        answer: 0,
        explanations: [
          'Correct. Rulers saw trade as a contest for a limited amount of wealth.',
          'Incorrect. That is free trade, which mercantilists opposed.',
          'Incorrect. They wanted as much silver as they could get.',
          'Incorrect. Colonies existed to benefit the home country.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did so much American silver end up in China?',
          choices: [
            'China required taxes in silver, so silver bought more there than in Europe',
            'China conquered the Spanish mines',
            'Spain gave it to China as tribute',
            'China had no other form of money before 1500',
          ],
          answer: 0,
          explanations: [
            'Correct. High demand gave merchants a reason to send it there.',
            'Incorrect. Spain controlled the mines.',
            'Incorrect. It was used to buy goods.',
            'Incorrect. China had used coins and paper money.',
          ],
        },
        {
          question: 'How did joint-stock companies make long voyages possible?',
          choices: [
            'They spread the cost and the risk among many investors',
            'They made sure that no ship was ever lost',
            'They were paid for entirely by the Ming emperor',
            'They banned trade between rival countries',
          ],
          answer: 0,
          explanations: [
            'Correct. No single investor was ruined if one ship sank.',
            'Incorrect. Ships were still lost. The losses were shared.',
            'Incorrect. They were European companies funded by investors.',
            'Incorrect. They competed with rivals.',
          ],
        },
      ],
      revisit:
        'Mercantilism: limited wealth, exports, colonies. Joint-stock: shared risk, monopolies (VOC). Silver: Potosí → Manila and Europe → China. Atlantic system: goods, wealth, enslaved ' +
        'people. Syncretism: Vodun, Guadalupe.',
    },
    {
      id: '4.6',
      ced: 'KC-4.3.III.iii, KC-5.3.III.C',
      title: 'Challenges to State Power',
      minutes: 6,
      summary:
        'As states grew stronger, they met resistance from nobles, peasants, Indigenous peoples and enslaved people. Some revolts failed, and others won land, rights or independence for ' +
        'years.',
      body: String.raw`### Why people resisted
Growing states wanted more: more taxes, more labor, more obedience, sometimes one religion. That led to resistance at the **local level**.

| Resistance | Who and why | What happened |
|---|---|---|
| **Fronde** (1648–1653) | French nobles and courts, against taxes and royal control | The king won, and royal power grew |
| **Cossack revolts** (1600s–1700s) | Frontier people in Russia, against serfdom and lost freedoms | Crushed |
| **Maratha conflict** (from the 1600s) | Hindu fighters in India, against Mughal rule | Weakened the Mughals. The Marathas built their own state. |
| **Ana Nzinga** (1600s) | Ruler of Ndongo and Matamba, in Angola, against Portuguese slave raids | Held off Portugal for decades |
| **Pueblo Revolt** (1680) | Pueblo peoples in New Mexico, against forced labor and attacks on their religion | Drove out Spain for 12 years |
| **Metacom's War** (1675–1678) | Wampanoag and allies in New England, against settlers taking land | Defeated, with heavy losses |

### Resistance to slavery
Enslaved people resisted every day by slowing work, breaking tools and running away. Some escaped and built free communities called **Maroon** societies in the Caribbean and Brazil. The largest, **Palmares** in Brazil, lasted most of the 1600s. In Jamaica, the Maroons forced Britain to sign treaties with them in 1739 and 1740.

In North America, enslaved people rose up in the **Stono Rebellion** (South Carolina, 1739).

### For essays
Group the examples by **cause**: taxes, religion, land or freedom. That turns a list into an argument.`,
      precheck: {
        question: 'What were Maroon societies?',
        choices: [
          'Free communities built by people who had escaped slavery',
          'French nobles who opposed the king',
          'Trading companies owned by the Dutch',
          'Religious groups that supported Spain',
        ],
        answer: 0,
        explanations: [
          'Correct. Large ones existed in Jamaica and Brazil.',
          'Incorrect. Those nobles took part in the Fronde.',
          'Incorrect. The VOC was a Dutch company.',
          'Incorrect. They fought colonial powers.',
        ],
      },
      checkpoints: [
        {
          question: 'What did the Pueblo Revolt and Ana Nzinga’s resistance have in common?',
          choices: [
            'Both fought European control of their land and people',
            'Both were led by European nobles',
            'Both took place in Asia',
            'Both failed right away',
          ],
          answer: 0,
          explanations: [
            'Correct. One fought Spain, and the other fought Portugal.',
            'Incorrect. Both were led by local people.',
            'Incorrect. One was in North America, and the other was in Africa.',
            'Incorrect. The Pueblo kept Spain out for 12 years, and Nzinga fought for decades.',
          ],
        },
        {
          question: 'Which describes the Fronde as a response to state centralization?',
          choices: [
            'French nobles and courts rebelled as the crown raised taxes and took power from them',
            'Peasants ended serfdom in Russia',
            'Enslaved people founded a kingdom in Brazil',
            'Merchants left France for the Americas',
          ],
          answer: 0,
          explanations: [
            'Correct. Its failure helped Louis XIV rule with fewer limits.',
            'Incorrect. Serfdom lasted in Russia until 1861.',
            'Incorrect. That describes Palmares.',
            'Incorrect. The Fronde was a revolt inside France.',
          ],
        },
      ],
      revisit:
        'Stronger states → local resistance. Fronde (nobles), Cossacks, Marathas, Nzinga, Pueblo 1680, Metacom. Enslaved resistance: Maroons, Palmares, Stono. ' +
        'Group by cause in essays.',
    },
    {
      id: '4.7',
      ced: 'KC-4.2.III.A–B, KC-4.3.I.B',
      title: 'Changing Social Hierarchies',
      minutes: 6,
      summary:
        'Some empires made room for different groups, and others restricted or expelled them. Conquest and trade created new elites, such as those at the top of the casta system. Older ' +
        'elites gained and lost power as monarchs grew stronger.',
      body: String.raw`### Include or exclude?
| State | Treatment of different groups |
|---|---|
| **Ottoman Empire** | Accepted Jews expelled from Spain. Religious communities ran many of their own affairs and paid extra tax. |
| **Mughal Empire** | Akbar ended the tax on non-Muslims and gave Hindus high offices |
| **Spain and Portugal** | Forced Jews to convert or leave in the 1490s, and later expelled Muslims |
| **Qing China** | The Manchu minority ruled. Han Chinese men had to wear the Manchu hairstyle, and top posts were shared or reserved for Manchus. |

Inclusion wasn't just kindness. Rulers wanted the **skills, taxes and soldiers** these groups could provide.

### New elites
- **Qing China:** Manchu families became a new ruling class.
- **Spanish America:** the **casta system** ranked people by ancestry.

| Group in the casta system | Who they were |
|---|---|
| **Peninsulares** | Born in Spain, held the top offices |
| **Creoles** | Of Spanish descent, born in the Americas |
| **Mestizos, mulattoes** | Mixed ancestry |
| **Indigenous and African people** | At the bottom, with the heaviest labor and taxes |

In practice, wealth and marriage could sometimes change where a person stood.

### Old elites under pressure
As monarchs grew stronger, older elites struggled to keep their power:
- **Russian boyars** lost ground to the tsar. Peter the Great made nobles serve the state to keep their rank.
- **Ottoman timar holders**, cavalry who were paid with the right to collect taxes from land, mattered less as gunpowder armies grew.
- **European nobles** kept their status, but kings such as Louis XIV drew them into life at court.

### Women's status
It varied by class and place. In the Ottoman Empire, elite women of the palace could influence politics, and women could own property and go to court.`,
      precheck: {
        question: 'What was the casta system based on?',
        choices: [
          'A person’s ancestry and place of birth',
          'A person’s score on a civil service exam',
          'The number of years a person had served in the army',
          'The language a person spoke at home',
        ],
        answer: 0,
        explanations: [
          'Correct. People born in Spain were at the top.',
          'Incorrect. Exams were used in China.',
          'Incorrect. Military service didn’t set a person’s casta.',
          'Incorrect. Ancestry mattered most.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did the Ottoman Empire accept Jews expelled from Spain?',
          choices: [
            'They brought skills, trade connections and tax money',
            'Spain paid the Ottomans to take them',
            'The Ottomans wanted to make Judaism the state religion',
            'They agreed to convert to Islam',
          ],
          answer: 0,
          explanations: [
            'Correct. Accepting different groups could make an empire stronger.',
            'Incorrect. There was no such payment.',
            'Incorrect. Islam was the state religion.',
            'Incorrect. Most kept their own religion.',
          ],
        },
        {
          question: 'Which best supports the claim that monarchs gained power over existing elites?',
          choices: [
            'Peter the Great required Russian nobles to serve the state',
            'Peninsulares held the top offices in Spanish America',
            'Akbar ended the tax on non-Muslims',
            'Ottoman women could own property',
          ],
          answer: 0,
          explanations: [
            'Correct. Nobles now depended on the ruler for their rank.',
            'Incorrect. This describes a new colonial elite.',
            'Incorrect. This is about religious groups, not elites.',
            'Incorrect. This is about women’s legal status.',
          ],
        },
      ],
      revisit:
        'Include: Ottomans, Akbar. Exclude or limit: Spain, Portugal, Qing rules for Han. New elites: Manchu, peninsulares and creoles. Old elites lose ground: boyars, timar holders, nobles.',
    },
    {
      id: '4.8',
      ced: 'KC-4.1, KC-4.2, KC-4.3',
      title: 'Continuity and Change, 1450 to 1750',
      minutes: 6,
      summary:
        'This topic practices a continuity and change argument: how did economic developments affect societies? Most people still farmed, and older trade networks survived, but labor, ' +
        'migration and social ranks changed greatly.',
      body: String.raw`### The question
**How did economic developments from 1450 to 1750 affect social structures over time?**

| | Continued | Changed |
|---|---|---|
| **Economy** | Most people were still farmers | Global trade linked all the major regions |
| **Labor** | Peasant farming, slavery in Africa and Asia | Plantations and race-based chattel slavery |
| **Trade** | Indian Ocean merchants kept trading | Silver and joint-stock companies |
| **Social ranks** | Nobles and landowners stayed near the top | Casta system, new merchant and colonial elites |

### Build the argument
Good answers say **why** something changed or stayed the same.

- **Weak:** "Slavery changed from 1450 to 1750."
- **Strong:** "Slavery had long existed in Africa and Asia, but after 1500 the demand for sugar turned it into a system based on race and passed down by birth, because planters wanted permanent, controllable labor."

The strong version names what continued, what changed, and the **cause**.

### Common mistakes
- **Going outside the dates.** The Haitian Revolution (1791) and the Industrial Revolution come later.
- **Saying Europe controlled the world.** In 1750 China, India and the Ottoman Empire were still among the richest and strongest powers.
- **Listing without linking.** Use "because," "as a result" and "even so."`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Continuity or change, 1450 to 1750?',
            buckets: ['Continuity', 'Change'],
            items: [
              { label: 'Most people in the world work in farming', bucket: 0, why: 'Industrial jobs came after 1750.' },
              { label: 'Silver from the Americas is used in Chinese markets', bucket: 1, why: 'There was no trade between the two before the 1500s.' },
              { label: 'Monsoon winds guide trade in the Indian Ocean', bucket: 0, why: 'Sailors had relied on them for more than 1,000 years.' },
              { label: 'Ancestry decides rank in the casta system', bucket: 1, why: 'It grew out of the Spanish conquest.' },
              { label: 'Enslaved people are taken into households in Africa', bucket: 0, why: 'This form of slavery went on alongside the Atlantic trade.' },
              { label: 'Sugar plantations depend on race-based slavery', bucket: 1, why: 'The scale and the link to race were new.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which is the best example of a continuity from 1450 to 1750?',
        choices: [
          'Most people made a living by farming',
          'Potatoes became a staple in Ireland',
          'Spain built colonies in the Americas',
          'The VOC sold shares to investors',
        ],
        answer: 0,
        explanations: [
          'Correct. Agriculture stayed the base of nearly every economy.',
          'Incorrect. Potatoes came from the Americas after 1492.',
          'Incorrect. This was new.',
          'Incorrect. The company began in 1602.',
        ],
      },
      checkpoints: [
        {
          question: 'Which thesis best answers a continuity and change question on labor systems from 1450 to 1750?',
          choices: [
            'Peasant farming stayed common, but demand for sugar and silver created larger and harsher systems of forced labor in the Americas',
            'Labor is an important topic in world history',
            'The mit’a was an Inca labor system',
            'Labor systems changed a lot in many places',
          ],
          answer: 0,
          explanations: [
            'Correct. It names a continuity, a change and a cause.',
            'Incorrect. This makes no claim about the period.',
            'Incorrect. This is a fact, not an argument.',
            'Incorrect. This doesn’t say what changed or why.',
          ],
        },
        {
          question: 'Which evidence would NOT fit an essay about 1450 to 1750?',
          choices: [
            'The Haitian Revolution',
            'The flow of silver to China',
            'The Pueblo Revolt',
            'Maroon communities in Brazil',
          ],
          answer: 0,
          explanations: [
            'Correct. It began in 1791, so it belongs to Unit 5.',
            'Incorrect. This started in the 1500s.',
            'Incorrect. This happened in 1680.',
            'Incorrect. Palmares lasted through most of the 1600s.',
          ],
        },
      ],
      revisit:
        'Continuity: farming, Indian Ocean trade, older forms of slavery. Change: global trade, silver, plantations, race-based slavery, casta. Always give the cause, and stay inside the dates.',
    },
  ],
};

export default pack;
