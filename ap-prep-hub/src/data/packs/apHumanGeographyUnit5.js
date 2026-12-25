/**
 * AP Human Geography Unit 5: Agriculture and Rural Land-Use Patterns and
 * Processes — study pack.
 *
 * Written against the AP Human Geography CED (effective Fall 2020, topics
 * 5.1–5.12, enduring understandings PSO-5, SPS-5 and IMP-5). Follows its own
 * lists: plantation agriculture is intensive, and the hearths are the ones the
 * essential knowledge names.
 *
 * Two original simulations: survey-lab (5.2) and ring-lab (5.6, 5.8). The
 * textbook map has only general food-science chapters for this unit, so
 * nothing is adapted. U.S. farm shares are USDA ERS figures for 2024, and the
 * shares of working women are from the FAO's 2023 report (data for 2019).
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, when })) } });

const pack = {
  slug: 'ap-human-geography/unit-5',
  subject: 'AP Human Geography',
  unit: 'Unit 5: Agriculture and Rural Land-Use Patterns and Processes',
  examWeight: '12–17% of the exam',
  intro:
    'Where food comes from and why it’s grown there. You will compare types of farming, follow three farming revolutions, ' +
    'use von Thünen’s rings, and weigh what modern farming does to land and people.',
  sections: [
    {
      id: '5.1',
      ced: 'PSO-5.A',
      title: 'Introduction to Agriculture',
      minutes: 7,
      summary:
        'Climate limits what can grow. Intensive farming puts a lot of work or money into each acre. Extensive farming uses a lot of land with little input per acre.',
      body: R`### Climate comes first
| Climate | What it's like | Typical crops |
|---|---|---|
| **Mediterranean** | Hot, dry summers and mild, wet winters | Grapes, olives, citrus |
| **Tropical** | Warm all year, with a lot of rain | Coffee, cacao, bananas, sugarcane |

Mediterranean climates are also found **outside** the Mediterranean: California, central Chile, and parts of South Africa and Australia. That's why they all grow wine grapes.

### Intensive or extensive?
Ask: how much **labor or money** goes into **each acre**?

| Intensive: a lot per acre | Extensive: little per acre |
|---|---|
| **Market gardening:** fruits and vegetables for a nearby city | **Shifting cultivation:** clear a field, use it a few years, move on |
| **Plantation:** one export crop, in the tropics | **Nomadic herding:** move animals to find grass and water |
| **Mixed crop/livestock:** grow crops to feed animals | **Ranching:** animals graze on large areas |

### Traps
- Extensive doesn't mean **productive**. It means spread out.
- A big farm can be intensive. A plantation is large, but it uses a lot of labor per acre.`,
      blocks: [
        sort('Intensive or extensive?', ['Intensive', 'Extensive'], [
          ['A family near a city grows lettuce and berries for restaurants', 0, 'Market gardening uses a lot of labor on a small area.'],
          ['Herders move goats between wet-season and dry-season pastures', 1, 'Nomadic herding uses a lot of land with little input.'],
          ['Hundreds of workers pick tea on a large estate in Sri Lanka', 0, 'It’s a plantation. The labor per acre is high.'],
          ['Cattle graze on thousands of dry acres in Argentina', 1, 'Ranching uses cheap land and few workers.'],
          ['Villagers clear and burn forest, plant for three years, and then move', 1, 'Shifting cultivation needs a lot of land so old fields can recover.'],
          ['An Iowa farm grows corn to feed its own hogs', 0, 'Mixed crop and livestock farming is on the intensive list.'],
        ]),
      ],
      precheck: q(
        'California and southern Italy both grow a lot of grapes and olives. What best explains this?',
        [
          'Both have hot, dry summers and mild, wet winters',
          'Both were colonies of the same empire',
          'Both are close to the equator',
          'Both have the same government farm policies',
        ],
        [
          'Correct. Both have a Mediterranean climate.',
          'Incorrect. The crops depend on climate more than on political history.',
          'Incorrect. Both are in the middle latitudes.',
          'Incorrect. Their policies differ. The climate is what they share.',
        ]
      ),
      checkpoints: [
        q(
          'Which pair are both extensive?',
          [
            'Ranching and shifting cultivation',
            'Ranching and market gardening',
            'Plantation agriculture and nomadic herding',
            'Mixed crop/livestock and market gardening',
          ],
          [
            'Correct. Both use a lot of land with little input per acre.',
            'Incorrect. Market gardening is intensive.',
            'Incorrect. Plantation agriculture is intensive.',
            'Incorrect. Both are intensive.',
          ]
        ),
        q(
          'A banana plantation covers thousands of acres. Why is it still called intensive?',
          [
            'It uses a lot of labor and money on each acre',
            'It covers a large area',
            'It’s in a tropical climate',
            'It feeds only the workers’ families',
          ],
          [
            'Correct. Intensity is input per acre, not total size.',
            'Incorrect. Size alone doesn’t make farming intensive.',
            'Incorrect. Extensive farming is found in the tropics too.',
            'Incorrect. That would be subsistence farming. Plantations sell their crop.',
          ]
        ),
      ],
      revisit: 'Intensive = a lot of labor or money per acre: market gardening, plantation, mixed crop/livestock. Extensive = little per acre: shifting cultivation, nomadic herding, ranching.',
    },
    {
      id: '5.2',
      ced: 'PSO-5.B',
      title: 'Settlement Patterns and Survey Methods',
      minutes: 7,
      summary:
        'Rural houses can be clustered, dispersed or linear. Land in North America was divided by metes and bounds, township and range, or long lots. You can still see these patterns from the air.',
      body: R`### Three settlement patterns
| Pattern | Houses are | Good and bad |
|---|---|---|
| **Clustered** | Close together, with fields around | Easy to share and defend. A longer walk to the fields. |
| **Dispersed** | Far apart, each on its own farm | Close to the fields. Isolated. |
| **Linear** | In a line along a road or river | Everyone has access to transport or water. |

### Three survey methods
| Method | How it divides land | Where |
|---|---|---|
| **Metes and bounds** | Natural features, directions and distances. Uneven shapes. | Eastern U.S. |
| **Township and range** | A square grid | Midwest and West of the U.S. |
| **Long lot** | Narrow strips back from a river or road | Quebec, Louisiana |

A **township** is 6 miles on each side. It has 36 **sections** of 1 square mile each.

### Read the map on the exam
- Checkerboard fields: township and range
- Thin, parallel strips that touch a river: long lots
- Borders that curve and zigzag: metes and bounds

In the simulation, give 12 families the same land three ways.`,
      blocks: [sim('survey-lab')],
      precheck: q(
        'A photo from the air shows long, thin farms, each touching a river. Which survey method is this?',
        ['Long lot', 'Metes and bounds', 'Township and range', 'Clustered'],
        [
          'Correct. Each strip gets access to the river.',
          'Incorrect. That method gives uneven shapes that follow natural features.',
          'Incorrect. That method gives squares.',
          'Incorrect. Clustered is a settlement pattern, not a survey method.',
        ]
      ),
      checkpoints: [
        q(
          'Why did the township and range system often lead to dispersed settlement?',
          [
            'Each family lived on its own square of land, away from others',
            'It gave every family land along a river',
            'It required families to live in a central village',
            'It followed streams and hills',
          ],
          [
            'Correct. Families lived on separate square farms.',
            'Incorrect. This describes long lots.',
            'Incorrect. A central village is clustered settlement.',
            'Incorrect. This describes metes and bounds. The grid ignores natural features.',
          ]
        ),
        q(
          'Which is an advantage of clustered settlement?',
          [
            'Families can share services and protect each other',
            'Every family lives next to its own fields',
            'Every farm touches the river',
            'Farms can be much larger',
          ],
          [
            'Correct. Living close together makes sharing and defense easier.',
            'Incorrect. This is an advantage of dispersed settlement.',
            'Incorrect. This is an advantage of long lots.',
            'Incorrect. The pattern of houses doesn’t set the size of farms.',
          ]
        ),
      ],
      revisit: 'Patterns of houses: clustered, dispersed, linear. Ways to divide land: metes and bounds (uneven), township and range (squares), long lot (strips from a river). Don’t mix the two lists.',
    },
    {
      id: '5.3–5.4',
      ced: 'SPS-5.A–C',
      title: 'Origins and the Second Agricultural Revolution',
      minutes: 9,
      summary:
        'Farming began in several separate hearths. Trade, migration and the Columbian Exchange spread plants and animals. The second agricultural revolution used new machines and methods to grow more food with fewer workers.',
      body: R`### Hearths of domestication
**Domestication** means changing a wild plant or animal, over generations, so it's useful to people. It began in several places on its own.

| Hearth | Domesticated early |
|---|---|
| **Fertile Crescent** | Wheat, barley, sheep, goats |
| **Indus River Valley** | Cotton, cattle |
| **Southeast Asia** | Bananas, taro, chickens |
| **Central America** | Corn, beans, squash |

This start of farming is the **first**, or Neolithic, agricultural revolution. People could settle in one place.

### Diffusion: the Columbian Exchange
After 1492, plants and animals crossed the Atlantic in both directions.

| From the Americas | To the Americas |
|---|---|
| Corn, potatoes, tomatoes, cacao | Wheat, sugar, coffee, cattle, horses, pigs |

Potatoes and corn gave more calories per acre, so populations grew in Europe, Africa and Asia.

### The second agricultural revolution
It began in Britain in the 1700s, before and during the **Industrial Revolution**.

- **New methods:** crop rotation, selective breeding, and **enclosure**, which joined small shared fields into large private ones
- **New machines:** the seed drill, and later the steel plow and mechanical reaper
- **New transport:** canals and railroads carried food to cities

### Learn this chain
More food per worker → **better diets** and **longer lives** → more people → fewer needed on farms → **workers for factories**

A free-response answer needs the links in the middle. "More food led to factories" skips the reason.`,
      blocks: [
        timeline('Put these in order', [
          [-8000, 'People in the Fertile Crescent begin to farm wheat and barley', 'about 10,000 years ago or more'],
          [1500, 'The Columbian Exchange brings potatoes to Europe', '1500s'],
          [1750, 'Enclosure and crop rotation raise harvests in Britain', '1700s'],
          [1834, 'McCormick patents a mechanical reaper', '1834'],
          [1965, 'High-yield wheat spreads in India and Pakistan', '1960s'],
          [1996, 'Genetically modified crops are widely planted in the U.S.', '1990s'],
        ]),
      ],
      precheck: q(
        'How did the second agricultural revolution help the Industrial Revolution?',
        [
          'Fewer farm workers were needed, so people moved to factory work',
          'It ended the need for food imports',
          'Factories moved to rural farms',
          'Farmers refused to use machines',
        ],
        [
          'Correct. More food per worker freed people to work in factories.',
          'Incorrect. Growing cities still imported food.',
          'Incorrect. Workers mostly moved to factories in cities.',
          'Incorrect. New machines were part of the revolution.',
        ]
      ),
      checkpoints: [
        q(
          'Which crop was first domesticated in Central America?',
          ['Corn', 'Wheat', 'Barley', 'Bananas'],
          [
            'Correct. Corn, beans and squash come from this hearth.',
            'Incorrect. Wheat comes from the Fertile Crescent.',
            'Incorrect. Barley comes from the Fertile Crescent.',
            'Incorrect. Bananas come from Southeast Asia.',
          ]
        ),
        q(
          'Which is an effect of the Columbian Exchange?',
          [
            'Potatoes from the Americas helped Europe’s population grow',
            'Wheat was brought to Europe for the first time',
            'Horses were brought from the Americas to Europe',
            'Farming began in the Americas',
          ],
          [
            'Correct. Potatoes give many calories per acre.',
            'Incorrect. Europe already grew wheat. It went to the Americas.',
            'Incorrect. Europeans brought horses to the Americas.',
            'Incorrect. The Americas had their own farming hearths long before 1492.',
          ]
        ),
      ],
      revisit: 'Hearths: Fertile Crescent (wheat), Indus Valley (cotton), Southeast Asia (bananas), Central America (corn). Second revolution: machines and enclosure → more food → better diets, longer lives → factory workers.',
    },
    {
      id: '5.5',
      ced: 'SPS-5.D',
      title: 'The Green Revolution',
      minutes: 6,
      summary:
        'From the 1940s to the 1970s, high-yield seeds, chemicals and machines raised harvests in Mexico and much of Asia. It prevented hunger, but it cost money, used a lot of water and harmed the environment.',
      body: R`### What it was
The **Green Revolution** spread new farming methods to developing countries in the mid-1900s. "Green" is about crops, **not** about protecting the environment.

Learn the three parts:
1. **High-yield seeds**, mainly wheat and rice
2. **Chemicals:** fertilizers and pesticides
3. **Mechanized farming**, with more irrigation

### What it did
| Positive | Negative |
|---|---|
| Much larger harvests | Chemicals polluted water and soil |
| Less hunger, lower food prices | Irrigation drained groundwater |
| India grew enough grain to stop relying on imports | Fewer crop varieties |
| Less new land needed for farming | Poor farmers couldn't afford it and fell behind |

### Where it worked less
It had the smallest effect in **sub-Saharan Africa**. Common reasons:
- Research was on wheat and rice, not on local crops such as sorghum, millet and cassava.
- Many areas lacked irrigation, roads and credit.
- Soils and climates vary a lot.

### Second or Green?
| | Second | Green |
|---|---|---|
| **When** | 1700s–1800s | Mid-1900s |
| **Where** | Britain, then Europe and North America | Mexico, India, much of Asia |
| **Key** | Machines and enclosure | Seeds and chemicals |`,
      blocks: [
        sort('Good effect or bad effect?', ['Positive', 'Negative'], [
          ['Mexico goes from importing wheat to exporting it', 0, 'High-yield wheat raised harvests.'],
          ['Wells in Punjab must be dug deeper each year', 1, 'The new crops needed a lot of irrigation.'],
          ['Fertilizer runs into rivers and causes algae to grow', 1, 'Chemical use polluted water.'],
          ['Food prices fall for poor families in cities', 0, 'Larger harvests made food cheaper.'],
          ['Small farmers borrow money for seeds and lose their land', 1, 'The new methods were expensive, so inequality grew.'],
          ['Farmers grow more rice without clearing more forest', 0, 'Higher yields mean less new land is needed.'],
        ]),
      ],
      precheck: q(
        'Which was part of the Green Revolution?',
        [
          'High-yield seeds with fertilizer and irrigation',
          'A ban on chemical pesticides',
          'The first domestication of rice',
          'The enclosure of shared fields in Britain',
        ],
        [
          'Correct. Seeds, chemicals and machines came together.',
          'Incorrect. The Green Revolution used more chemicals.',
          'Incorrect. That was thousands of years earlier.',
          'Incorrect. That was in the second agricultural revolution.',
        ]
      ),
      checkpoints: [
        q(
          'Why did the Green Revolution have less effect in much of sub-Saharan Africa than in India?',
          [
            'The new seeds weren’t for the main local crops, and irrigation and roads were limited',
            'African countries already had larger harvests than India',
            'African farmers didn’t want more food',
            'The program was used only in Europe',
          ],
          [
            'Correct. The research was on wheat and rice, and the seeds needed water and inputs.',
            'Incorrect. Harvests per acre were generally lower.',
            'Incorrect. The barriers were cost, crops and infrastructure.',
            'Incorrect. It was used mainly in Latin America and Asia.',
          ]
        ),
        q(
          'Which is a social cost of the Green Revolution?',
          [
            'The gap grew between farmers who could buy the inputs and those who couldn’t',
            'Groundwater levels fell',
            'Fertilizer polluted rivers',
            'Total food production fell',
          ],
          [
            'Correct. This is about people, so it’s a social effect.',
            'Incorrect. It’s a real cost, but it’s environmental.',
            'Incorrect. It’s a real cost, but it’s environmental.',
            'Incorrect. Production rose a lot.',
          ]
        ),
      ],
      revisit: 'Green Revolution = high-yield seeds + chemicals + machines, mid-1900s, mainly Asia and Latin America. Good: more food, less hunger. Bad: pollution, water use, inequality. Least effect in sub-Saharan Africa.',
    },
    {
      id: '5.6–5.7',
      ced: 'PSO-5.C',
      title: 'Production Regions and Large-Scale Farming',
      minutes: 9,
      summary:
        'Subsistence farmers grow food for their families. Commercial farmers grow it to sell, often as one crop. Large commercial farms spread their costs over more output, so they are replacing small family farms.',
      body: R`### Subsistence or commercial?
| | Subsistence | Commercial |
|---|---|---|
| **Purpose** | Feed the family | Sell for profit |
| **Crops** | Several kinds | Often one: **monocropping** |
| **Tools** | More hand labor | More machines and chemicals |
| **More common in** | Developing countries | Developed countries |

**Monocropping** (or monoculture) is growing one crop on the same land. It's efficient, but it wears out soil, and one pest can destroy everything.

### Bid-rent theory
Land close to a market costs more, because more people want it.

- **Expensive land** → farm **intensively**, to earn a lot from each acre
- **Cheap land** → farm **extensively**

### Why farms are getting bigger
**Economies of scale:** the cost per unit falls as output rises. A \$500,000 combine is expensive on 100 acres but cheap per acre on 5,000.

In the U.S. in 2024, small family farms were **86%** of farms but made only **17%** of the value of production. Large family farms were **5%** of farms and made **50%**.

**Agribusiness** is the whole system of large companies that sell seeds, grow, process and sell food.

### Commodity chains
A **commodity chain** links every step from producer to consumer:

seeds and fertilizer → farm → processing → transport → store → you

Most of the money is often earned **after** the farm, in processing and selling.

### Technology and carrying capacity
**Carrying capacity** is how many people the land can support. Irrigation, better seeds and refrigeration have raised it.`,
      precheck: q(
        'A farm grows only soybeans on 4,000 acres and sells all of them. Which words describe it?',
        [
          'Commercial and monocropping',
          'Subsistence and monocropping',
          'Subsistence and mixed',
          'Commercial and nomadic',
        ],
        [
          'Correct. It sells its crop, and it grows only one.',
          'Incorrect. Subsistence farmers grow food for themselves.',
          'Incorrect. It sells its crop, and it grows only one.',
          'Incorrect. Nomadic herders move with their animals.',
        ]
      ),
      checkpoints: [
        q(
          'How do economies of scale help large farms?',
          [
            'They spread the cost of machines over more output',
            'They pay less tax on each acre by law',
            'They always have better soil',
            'They don’t need machines',
          ],
          [
            'Correct. The cost per unit falls as output rises.',
            'Incorrect. Economies of scale are about cost per unit of output, not about tax law.',
            'Incorrect. Soil quality doesn’t depend on farm size.',
            'Incorrect. Large farms usually use more machines.',
          ]
        ),
        q(
          'According to bid-rent theory, what happens to farming as land gets cheaper away from a market?',
          [
            'It becomes more extensive',
            'It becomes more intensive',
            'It becomes subsistence farming',
            'It doesn’t change',
          ],
          [
            'Correct. Cheap land can be used in large amounts with little input.',
            'Incorrect. Expensive land near the market is farmed intensively.',
            'Incorrect. The farmers still sell to the market.',
            'Incorrect. Land cost affects how the land is used.',
          ]
        ),
      ],
      revisit: 'Subsistence = for family. Commercial = for sale, often monocropping. Expensive land → intensive. Cheap land → extensive. Economies of scale help large farms replace small ones. A commodity chain links farm to consumer.',
    },
    {
      id: '5.8',
      ced: 'PSO-5.D',
      title: 'The Von Thünen Model',
      minutes: 9,
      summary:
        'Von Thünen explained rural land use by transport cost. Products that spoil or are heavy are grown near the market. Products that travel well are grown farther away. The result is a set of rings.',
      body: R`### The question
In the 1820s, Johann Heinrich von Thünen, a German landowner, asked why farmers with the same land grow different things. His answer: **the cost of moving goods to the market**.

### The rings, from the city out
1. **Dairy and market gardening.** Milk and vegetables spoil quickly.
2. **Forest.** People burned wood for heat, and it's heavy.
3. **Grain and field crops.** Grain keeps well and is light for its price.
4. **Ranching.** Animals could walk to the market.

Beyond that is wilderness. Transport costs too much to farm there for the market.

### What he assumed
- One market, alone in the area
- Flat land with the same soil and climate
- No rivers or roads that make one direction cheaper
- Farmers want the most profit

### Why real maps look different
| Change | Effect |
|---|---|
| River, road or railroad | Rings **stretch** along it |
| Second market | It gets its **own** rings |
| Refrigerated trucks | Milk and vegetables can come from **far away** |
| Special climate or soil | **Specialty farming** ignores the rings, such as Florida oranges |
| Heating with gas or electricity | No need for a ring of forest nearby |

### Is it still useful?
Yes, for the main idea. Dairy farms and vegetable growers are often still near cities, and wheat and ranching are farther away. It also works at a **national** scale: U.S. dairy is strong in the Northeast, near large cities, and ranching is strong in the West.

Free-response questions often ask **how well** the model explains a real place. Give one way it fits and one way it doesn't.`,
      blocks: [sim('ring-lab')],
      precheck: q(
        'In von Thünen’s model, why is dairy farming closest to the city?',
        [
          'Milk spoils quickly and must reach the market fast',
          'Cows need more land than any other use',
          'Land is cheapest near the city',
          'City laws required it',
        ],
        [
          'Correct. Products that spoil lose the most value with distance.',
          'Incorrect. Ranching needs the most land, so it’s farthest away.',
          'Incorrect. Land is most expensive near the city.',
          'Incorrect. The model is about cost, not laws.',
        ]
      ),
      checkpoints: [
        q(
          'A new railroad makes moving goods much cheaper in one direction. What does the model predict?',
          [
            'The rings stretch out along the railroad',
            'The rings become smaller in every direction',
            'The order of the rings is reversed',
            'All land becomes dairy farms',
          ],
          [
            'Correct. Land along the railroad acts as if it’s closer to the market.',
            'Incorrect. Cheaper transport makes the farmed area larger, not smaller.',
            'Incorrect. The order still depends on how costly each product is to move.',
            'Incorrect. Land farther away is still used for other products.',
          ]
        ),
        q(
          'Which is the best example of farming that does NOT follow von Thünen’s rings?',
          [
            'Winter strawberries from Mexico sold in Minnesota',
            'Vegetable farms on the edge of a city',
            'Cattle ranches far from large cities',
            'Dairy farms that sell to a nearby town',
          ],
          [
            'Correct. Climate and refrigerated transport matter more than distance here.',
            'Incorrect. This fits the first ring.',
            'Incorrect. This fits the outer ring.',
            'Incorrect. This fits the first ring.',
          ]
        ),
      ],
      revisit: 'Rings from the city: dairy and vegetables, forest, grain, ranching. Reason: transport cost. Assumes flat, equal land and one market. Rivers stretch rings, a second market adds rings, and refrigeration and climate break them.',
    },
    {
      id: '5.9',
      ced: 'PSO-5.E',
      title: 'The Global System of Agriculture',
      minutes: 6,
      summary:
        'Food moves through a global supply chain. Some countries depend on exporting one or two crops, which is risky. Politics, infrastructure and trade patterns decide who gets food and at what price.',
      body: R`### Connected places
Breakfast can include coffee from Ethiopia, bananas from Ecuador and wheat from Canada. Regions that **produce** and regions that **consume** depend on each other.

### Export commodity dependence
Some countries earn much of their export income from **one or a few** products.

| Country | Major farm export |
|---|---|
| Côte d'Ivoire | Cocoa |
| Ethiopia | Coffee |

**Why it's risky:**
- If the world price falls, the whole country loses income.
- One drought or disease can destroy the main export.
- Land for exports isn't used for local food, so the country may have to **import food**.

**Why it happened:** many colonies were set up to send one crop to Europe. This pattern often continued after independence.

### What shapes the network
| Factor | Example |
|---|---|
| **Political relationships** | A tariff or a war stops grain shipments |
| **Infrastructure** | Without good roads, ports and cold storage, food spoils before it's sold |
| **World trade patterns** | Wealthy countries buy fruit out of season, so growers plant for export |

**Subsidies** matter too. When a rich country pays its farmers, they can sell at low prices. Farmers in poorer countries can't compete.`,
      precheck: q(
        'Why is it risky for a country to depend on exporting one crop?',
        [
          'A fall in its price or one bad harvest can hurt the whole economy',
          'Other countries aren’t allowed to buy it',
          'It makes the country grow too much of its own food',
          'It always leads to lower temperatures',
        ],
        [
          'Correct. There’s no other export to make up the loss.',
          'Incorrect. The problem is that they do depend on foreign buyers.',
          'Incorrect. It often means less land for local food.',
          'Incorrect. Crop choice doesn’t have this effect.',
        ]
      ),
      checkpoints: [
        q(
          'A country grows excellent fruit but exports little of it, because most of it spoils on the way to the port. Which factor is the main problem?',
          ['Infrastructure', 'Political relationships', 'Consumer demand', 'Climate'],
          [
            'Correct. It needs better roads, ports and cold storage.',
            'Incorrect. Nothing here says that another government blocks trade.',
            'Incorrect. The fruit spoils before buyers can get it.',
            'Incorrect. The climate grows excellent fruit.',
          ]
        ),
        q(
          'How did colonialism contribute to today’s commodity dependence?',
          [
            'Colonies were set up to export one or two crops, and this often continued',
            'Colonial rulers required colonies to grow many food crops for themselves',
            'Colonies weren’t allowed to export anything',
            'Colonies stopped farming completely',
          ],
          [
            'Correct. Land, railroads and ports were built around those exports.',
            'Incorrect. The focus was on exports for the colonial power.',
            'Incorrect. Exports were the main purpose of many colonies.',
            'Incorrect. Farming was central to many colonial economies.',
          ]
        ),
      ],
      revisit: 'Food is part of a global supply chain. Depending on one export is risky: price drops, disease, less local food. Politics, infrastructure and trade patterns shape who gets food.',
    },
    {
      id: '5.10',
      ced: 'IMP-5.A',
      title: 'Consequences of Agricultural Practices',
      minutes: 7,
      summary:
        'Farming changes land. It can cause pollution, deforestation, desertification and salty soil. It also changes societies: diets, women’s work, and why people farm.',
      body: R`### Environmental effects
| Effect | How farming causes it |
|---|---|
| **Pollution** | Fertilizer and pesticides wash into water |
| **Land cover change** | Forest or wetland becomes fields |
| **Desertification** | Overgrazing or overfarming dry land turns it to desert |
| **Soil salinization** | Irrigation water evaporates and leaves **salt** behind |

**Conservation** can reduce these: crop rotation, planting trees, and plowing less.

### Practices that change the landscape
| Practice | What people do |
|---|---|
| **Slash and burn** | Cut and burn plants. The ash feeds the soil for a few years. |
| **Terraces** | Cut steps into a hillside to make flat fields and hold water |
| **Irrigation** | Bring water to dry land |
| **Draining wetlands** | Remove water to make fields |
| **Pastoral nomadism** | Move herds with the seasons |

**Is slash and burn always harmful?** No. With few people and long rests, forest grows back. With more people, the rests get shorter and the soil fails.

### A famous case
The **Aral Sea** in Central Asia was once one of the largest lakes in the world. The Soviet Union sent its rivers to irrigate cotton. Most of the lake dried up, fishing towns lost their work, and salty dust blew over farms.

### Effects on society
- **Changing diets:** as incomes rise, people often eat more meat and processed food.
- **Women's roles:** selling crops for cash often moves control of money to men, even where women do much of the work.
- **Economic purpose:** farmers change from feeding their family to selling.`,
      blocks: [
        sort('What went wrong here?', ['Desertification', 'Salinization', 'Water pollution', 'Land cover change'], [
          ['Too many goats eat all the grass at the edge of the Sahara', 0, 'With no plants to hold it, dry soil blows away.'],
          ['After years of irrigation, a white crust covers the field', 1, 'The water evaporated and left its salt.'],
          ['Fertilizer from Iowa helps create a dead zone in the Gulf', 2, 'Nutrients feed algae, and oxygen runs out as the algae decay.'],
          ['Rain forest in Brazil becomes cattle pasture', 3, 'Forest was replaced by grass.'],
          ['A marsh is drained to plant corn', 3, 'Wetland became a field.'],
          ['Wheat dies because the soil is now too salty', 1, 'Salt from irrigation water built up.'],
        ]),
      ],
      precheck: q(
        'How does irrigation cause soil salinization?',
        [
          'Water evaporates and leaves its dissolved salt in the soil',
          'Farmers add salt to help crops grow',
          'Rain washes salt in from the ocean',
          'Plants make salt as they grow',
        ],
        [
          'Correct. In a hot, dry place, the salt builds up year after year.',
          'Incorrect. Salt harms most crops.',
          'Incorrect. It happens far from the ocean too.',
          'Incorrect. The salt comes from the irrigation water and the ground.',
        ]
      ),
      checkpoints: [
        q(
          'Farmers in the mountains of the Philippines cut flat steps into steep slopes to grow rice. What is this called?',
          ['Terracing', 'Slash and burn', 'Pastoral nomadism', 'Desertification'],
          [
            'Correct. Terraces hold water and slow erosion.',
            'Incorrect. That means clearing plants with fire.',
            'Incorrect. That means moving herds with the seasons.',
            'Incorrect. That means land turning to desert.',
          ]
        ),
        q(
          'When is shifting cultivation most likely to damage a forest?',
          [
            'When population grows and fields get less time to recover',
            'When few people farm a large forest',
            'When fields rest for twenty years',
            'When ash adds nutrients to the soil',
          ],
          [
            'Correct. Soil and forest need a long rest.',
            'Incorrect. This gives the forest time to grow back.',
            'Incorrect. A long rest lets it recover.',
            'Incorrect. This is why the method works for a few years.',
          ]
        ),
      ],
      revisit: 'Effects: pollution, land cover change, desertification (overuse of dry land), salinization (irrigation leaves salt). Social effects: diets, women’s roles, purpose. Slash and burn is sustainable only with few people and long rests.',
    },
    {
      id: '5.11',
      ced: 'IMP-5.B',
      title: 'Challenges of Contemporary Agriculture',
      minutes: 8,
      summary:
        'Biotechnology, GMOs and fish farming raise output but cause debate. Movements such as organic, local food and fair trade shape what people buy. Hunger is often a problem of access, not of total supply.',
      body: R`### Debates over new methods
| Innovation | For | Against |
|---|---|---|
| **GMOs** | Higher yields, resist pests or drought | Fewer varieties, control by a few companies |
| **Aquaculture** (fish farms) | More protein, less wild fishing | Waste, disease, lost coastal habitat |

A **GMO** is a genetically modified organism: scientists changed its DNA directly. That's different from Green Revolution seeds, which came mostly from **crossbreeding**.

### Food choice movements
| Movement | Idea |
|---|---|
| **Urban farming** | Grow food inside the city |
| **CSA** | Community-supported agriculture: pay a farm in advance and get a share of each harvest |
| **Organic** | No synthetic pesticides or fertilizer |
| **Value-added specialty crops** | Raise the price by processing, such as turning berries into jam |
| **Fair trade** | Pay producers in poorer countries a fairer price |
| **Local food** | Buy from nearby farms |

### Why people go hungry
The world grows enough calories for everyone. The problem is often **access**.

- **Food insecurity:** no reliable access to enough healthy food
- **Food desert:** an area, often low-income, where fresh, affordable food is hard to get
- **Distribution:** food spoils or can't reach people
- **Adverse weather:** drought and floods
- **Suburbanization:** houses replace farmland at the edge of cities

### What affects farm economics
- **Location of processing:** heavy or quickly spoiled crops are processed near the farm.
- **Government policy:** subsidies, tariffs and price supports change what farmers grow.`,
      blocks: [
        sort('Which movement is it?', ['CSA', 'Fair trade', 'Urban farming', 'Value-added'], [
          ['Neighbors pay a farm in March for a weekly box of vegetables all summer', 0, 'Members share the cost and the risk.'],
          ['A coffee label promises growers in Guatemala a minimum price', 1, 'It aims to pay producers fairly.'],
          ['A rooftop in Chicago grows lettuce', 2, 'Food is grown inside the city.'],
          ['A dairy makes cheese from its own milk to sell at a higher price', 3, 'Processing raises the value.'],
          ['An empty lot in Detroit becomes a community garden', 2, 'It uses city land to grow food.'],
        ]),
      ],
      precheck: q(
        'What is a food desert?',
        [
          'An area where fresh, affordable food is hard to get',
          'A dry area where nothing grows',
          'A country that exports all of its food',
          'A field ruined by salt',
        ],
        [
          'Correct. It’s about access, and it’s often in a city.',
          'Incorrect. It isn’t about climate.',
          'Incorrect. It’s about a neighborhood’s access to food.',
          'Incorrect. That’s salinization.',
        ]
      ),
      checkpoints: [
        q(
          'Which argument is used against planting GMO crops widely?',
          [
            'They can reduce the variety of crops and give a few companies control of seeds',
            'They always produce smaller harvests',
            'They can’t resist pests',
            'They can be grown only in cities',
          ],
          [
            'Correct. Critics raise both concerns.',
            'Incorrect. Many are planted to protect or raise yields.',
            'Incorrect. Pest resistance is a common reason to use them.',
            'Incorrect. They’re grown mostly on large farms.',
          ]
        ),
        q(
          'A city has plenty of food, but one low-income area has no grocery store and few buses. What would help most?',
          [
            'Bringing a store or better transit to the area',
            'Raising the world’s total grain harvest',
            'Turning more farmland into suburbs',
            'Exporting more food',
          ],
          [
            'Correct. The problem is access, not total supply.',
            'Incorrect. There’s already plenty of food in the city.',
            'Incorrect. This removes farmland and doesn’t improve access.',
            'Incorrect. This doesn’t bring food to the area.',
          ]
        ),
      ],
      revisit: 'GMOs and aquaculture: more food, but debates over diversity and environment. Movements: urban farming, CSA, organic, value-added, fair trade, local. Hunger is often about access: food insecurity, food deserts, distribution.',
    },
    {
      id: '5.12',
      ced: 'IMP-5.C',
      title: 'Women in Agriculture',
      minutes: 5,
      summary:
        'Women do much of the world’s farm work, but their roles vary by region and by type of farming. They often have less access to land, credit and training than men.',
      body: R`### How much, and where
In 2019, **36%** of working women in the world worked in food and farming systems. For men, it was 38%. But the averages hide big differences.

In southern Asia, **71%** of working women did, compared with 47% of working men.

### Roles depend on the type of farming
| Type | Women's typical role |
|---|---|
| **Subsistence** | Much of the planting, weeding, harvesting and cooking, often unpaid |
| **Commercial** | Paid work in fields and packing, often for lower wages |
| **Large, mechanized** | Fewer farm workers of any gender. More women now own and run farms. |

Women also sell food in local markets and usually decide what the family eats. So they're part of **production, distribution and consumption**.

### Barriers
- **Land:** in many places, laws or customs make it harder for women to own or inherit it.
- **Credit:** without land to promise the bank, it's hard to borrow.
- **Training and tools:** programs often reach men first.

With less land, fertilizer and tools, women's farms often produce less. The reason is **unequal access**, not skill.

### What changes when access improves
Harvests rise, and family income and children's diets often improve. This connects to Unit 2: education and jobs for women also lower fertility rates.`,
      precheck: q(
        'Why do farms run by women in many developing countries often produce less per acre?',
        [
          'Women often have less access to land, credit and tools',
          'Women have less knowledge of farming',
          'Women grow only flowers',
          'Women don’t work in farming in these countries',
        ],
        [
          'Correct. With equal access, the gap gets smaller.',
          'Incorrect. The difference comes mainly from unequal access.',
          'Incorrect. Many grow the family’s food crops.',
          'Incorrect. They do much of the farm work.',
        ]
      ),
      checkpoints: [
        q(
          'In which type of farming are women most likely to do unpaid work growing the family’s food?',
          ['Subsistence farming', 'Large mechanized grain farming', 'Plantation agriculture', 'Ranching for export'],
          [
            'Correct. The food feeds the family, so no wage is paid.',
            'Incorrect. These farms use machines and few workers, and they sell the crop.',
            'Incorrect. Plantation workers are usually paid, though often poorly.',
            'Incorrect. This is commercial and sells its products.',
          ]
        ),
        q(
          'A government changes the law so that daughters can inherit farmland. What is the most likely effect?',
          [
            'More women can use land to get loans and invest in their farms',
            'Women stop working in agriculture',
            'All farms become plantations',
            'Fewer women can sell food in markets',
          ],
          [
            'Correct. Owning land makes it easier to borrow.',
            'Incorrect. Owning land makes farming more rewarding, not less.',
            'Incorrect. Inheritance law doesn’t set the type of farming.',
            'Incorrect. Owning land would help them sell more.',
          ]
        ),
      ],
      revisit: 'Women produce, sell and choose food, but roles vary by region and type of farming. Barriers: land, credit, training. Lower output comes from unequal access, not skill.',
    },
  ],
};

export default pack;
