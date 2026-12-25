/**
 * AP Environmental Science Unit 5: Land and Water Use — study pack.
 *
 * Written against the AP Environmental Science CED (topics 5.1–5.17, enduring
 * understandings EIN-2 and STB-1). Irrigation losses, meat production and pest
 * control follow the wording of its essential knowledge.
 *
 * Simulations: irrigation-lab (5.5), pest-lab (5.6, 5.14) and runoff-lab
 * (5.13) are original. commons-lab (5.1) is shared with Microeconomics Unit 6
 * and built from a MicroSim in Dan McCreary's "Economics Course", so the pack
 * carries his license and a credit. Footprint figures are Global Footprint
 * Network data for 2022, rounded.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });

const pack = {
  slug: 'ap-environmental-science/unit-5',
  subject: 'AP Environmental Science',
  unit: 'Unit 5: Land and Water Use',
  examWeight: '10–15% of the exam',
  intro:
    'How people use land and water, what it costs the environment, and what works better. You will compare ways to irrigate, ' +
    'control pests, raise meat, mine and manage forests, and always give a benefit and a drawback.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Economics Course',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/economics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The shared fishery simulation is built from its Tragedy of the Commons MicroSim.',
    },
  ],
  sections: [
    {
      id: '5.1',
      ced: 'EIN-2.A',
      title: 'The Tragedy of the Commons',
      minutes: 6,
      summary:
        'When a resource is shared and nobody controls it, each person gains by taking more. The cost is spread over everyone, so the resource runs out.',
      body: R`### The idea
A **commons** is a resource that many people share: ocean fish, public grazing land, groundwater, the air.

1. One user takes a little more. **That user gets all of the gain.**
2. The damage is **spread over everyone**, so each person feels only a small part.
3. Every user thinks the same way.
4. The resource is used up.

Nobody has to be greedy or careless. Each choice makes sense for the person who makes it. The **result** is bad for all.

### How to stop it
| Solution | Example |
|---|---|
| **Rules and limits** | A yearly catch limit for a fishery |
| **Permits or fees** | Pay to graze cattle on public land |
| **Private ownership** | An owner protects the land's future value |
| **Local agreement** | A village decides who gets water, and when |

### How to write it on the exam
Name three things: the **shared resource**, the **self-interest** of each user, and the **depletion** that follows. "People used too much" isn't enough.`,
      blocks: [sim('commons-lab')],
      precheck: q(
        'Which is the best example of a tragedy of the commons?',
        [
          'Farmers all pump from the same aquifer until wells run dry',
          'A family cuts too many trees on its own land',
          'A company closes a mine because the ore is gone',
          'A storm destroys a public beach',
        ],
        [
          'Correct. The aquifer is shared, and each farmer gains by pumping more.',
          'Incorrect. The land is private, so the family bears its own cost.',
          'Incorrect. The company owned the resource. It wasn’t shared.',
          'Incorrect. People didn’t cause this by overusing a shared resource.',
        ]
      ),
      checkpoints: [
        q(
          'Why does each user of a commons have a reason to take more?',
          [
            'The user gets the whole gain but only part of the cost',
            'The user is forced to by law',
            'Taking more makes the resource grow faster',
            'The user pays the whole cost alone',
          ],
          [
            'Correct. The rest of the cost falls on everyone else.',
            'Incorrect. The problem is often that there is no rule.',
            'Incorrect. Taking more leaves less to grow back.',
            'Incorrect. If this were true, users would take less.',
          ]
        ),
        q(
          'Which policy most directly prevents a tragedy of the commons in a fishery?',
          [
            'A limit on the total catch each year',
            'A subsidy that helps people buy larger boats',
            'Opening the area to boats from more countries',
            'Advertising that raises the demand for fish',
          ],
          [
            'Correct. It keeps the total catch at a level the fish can replace.',
            'Incorrect. Larger boats catch more fish.',
            'Incorrect. More users make overuse more likely.',
            'Incorrect. Higher demand gives a reason to catch more.',
          ]
        ),
      ],
      revisit: 'Shared resource + self-interest = depletion. The user gets all of the gain, but the cost is shared. Solutions: limits, permits, ownership, local agreements.',
    },
    {
      id: '5.2',
      ced: 'EIN-2.B',
      title: 'Clearcutting',
      minutes: 5,
      summary:
        'Clearcutting removes all of the trees in an area. It’s cheap, but it causes erosion, warmer soil and streams, and flooding. Cutting and burning trees also releases stored carbon dioxide.',
      body: R`### What it is
**Clearcutting** means cutting **all** the trees in an area at the same time. Companies like it because it's the fastest and cheapest way to harvest wood.

### What happens next
| Effect | Why |
|---|---|
| **Soil erosion** | No roots hold the soil, and no leaves slow the rain |
| **Warmer soil and streams** | No shade |
| **Flooding** | Without trees to take up water, more of it runs off |
| **More CO₂** | Trees stop absorbing it, and burning or rotting wood releases it |

### Follow the stream
Exams like chains. Here's a full one:

no shade → warmer water → **less dissolved oxygen** → trout and other cold-water fish die

Soil that washes into the stream also makes the water cloudy and covers fish eggs.

### What forests do for us
Forests **absorb pollutants**, **store carbon**, hold soil and give habitat. When you argue against clearcutting, name one of these and say how it's lost.`,
      precheck: q(
        'Why does a stream get warmer after the trees around it are cut?',
        [
          'There’s no shade, so more sunlight reaches the water',
          'Tree roots were cooling the water with ice',
          'Less water flows into the stream',
          'The soil gives off heat as it erodes',
        ],
        [
          'Correct. Direct sunlight warms the water.',
          'Incorrect. Trees cool streams mainly by giving shade.',
          'Incorrect. More water runs off after clearcutting.',
          'Incorrect. Erosion doesn’t release enough heat to do this.',
        ]
      ),
      checkpoints: [
        q(
          'After a hillside is clearcut, a nearby town floods more often. Which is the best explanation?',
          [
            'Without trees, less rain is absorbed and more runs off',
            'Clearcutting makes it rain more',
            'The stream has more dissolved oxygen',
            'Tree roots were blocking the stream',
          ],
          [
            'Correct. Trees take up water, and their leaves and roots help it soak in.',
            'Incorrect. The rain is the same. More of it runs off.',
            'Incorrect. Oxygen doesn’t affect flooding. Warmer water also holds less of it.',
            'Incorrect. Roots hold the soil and help water soak in.',
          ]
        ),
        q(
          'How does clearing and burning a forest contribute to climate change?',
          [
            'It releases stored carbon and removes trees that absorb CO₂',
            'It releases oxygen, which traps heat',
            'It makes the ozone layer thinner',
            'It increases the amount of carbon stored in wood',
          ],
          [
            'Correct. There are two effects: a new source and a lost sink.',
            'Incorrect. Oxygen isn’t a greenhouse gas.',
            'Incorrect. Ozone loss comes mainly from CFCs.',
            'Incorrect. Burning turns stored carbon into CO₂.',
          ]
        ),
      ],
      revisit: 'Clearcutting: cheap, but erosion, warmer soil and streams, flooding, more CO₂. Chain: no shade → warmer water → less oxygen → fish die.',
    },
    {
      id: '5.3–5.4',
      ced: 'EIN-2.C–D',
      title: 'The Green Revolution and Its Impacts',
      minutes: 7,
      summary:
        'The Green Revolution raised food production with machines, GMOs, fertilizer, irrigation and pesticides. Each has a cost. Tilling, slash-and-burn and fertilizer all damage land or water.',
      body: R`### Five practices, five trade-offs
| Practice | Benefit | Drawback |
|---|---|---|
| **Mechanization** | Faster, more profit | Uses fossil fuels, packs down soil |
| **GMOs** | Higher yields, less crop loss | Less genetic diversity |
| **Fertilizer** | Replaces nutrients | Runoff pollutes water |
| **Irrigation** | Crops grow in dry places | Uses up water, adds salt to soil |
| **Pesticides** | Fewer crops lost | Pests become resistant, other species die |

### Three practices that damage land
**Tilling** means turning the soil before planting. It loosens the soil and buries weeds. But loose, bare soil **erodes**, and organic matter breaks down and releases CO₂.

**Slash-and-burn** means cutting and burning plants to clear land. The ash adds nutrients for a few years. Then the soil is worn out, and farmers clear more forest. It causes deforestation and releases CO₂.

**Fertilizer** that crops don't absorb washes into water. This starts **eutrophication**:

nutrients → algae bloom → algae die → bacteria decompose them and **use up oxygen** → fish die

The step students forget is the **decomposition**. The algae don't use up the oxygen directly. The bacteria do.`,
      blocks: [
        sort('Which practice caused it?', ['Tilling', 'Fertilizer', 'Mechanization', 'Pesticides'], [
          ['Wind carries away dry, loose soil before planting', 0, 'Tilling leaves the soil bare and loose.'],
          ['An algae bloom covers a lake near cornfields', 1, 'Extra nutrients washed into the lake.'],
          ['A farm burns much more diesel than it did 50 years ago', 2, 'Machines run on fossil fuels.'],
          ['Bees disappear from fields near an orchard', 3, 'Insecticides also kill helpful insects.'],
          ['Heavy tractors press the soil until water can’t soak in', 2, 'Machines compact the soil.'],
          ['Fish die when bacteria decompose algae and use up the oxygen', 1, 'This is the end of eutrophication.'],
        ]),
      ],
      precheck: q(
        'Which is a drawback of mechanized farming?',
        [
          'It relies more on fossil fuels',
          'It lowers the amount of food grown',
          'It needs more workers per acre',
          'It takes more time to plant',
        ],
        [
          'Correct. Tractors and other machines burn fuel.',
          'Incorrect. It usually raises production.',
          'Incorrect. It needs fewer workers.',
          'Incorrect. Machines plant faster.',
        ]
      ),
      checkpoints: [
        q(
          'In eutrophication, what directly removes most of the oxygen from the water?',
          [
            'Bacteria that decompose dead algae',
            'Fertilizer that reacts with oxygen',
            'Fish that breathe faster',
            'Sunlight that warms the surface',
          ],
          [
            'Correct. Decomposers use oxygen as they break down the algae.',
            'Incorrect. Fertilizer feeds the algae that start the process.',
            'Incorrect. Fish are the ones that suffer.',
            'Incorrect. This has a smaller effect than decomposition.',
          ]
        ),
        q(
          'Why do farmers who use slash-and-burn often move to new land after a few years?',
          [
            'The nutrients from the ash are used up or washed away',
            'The ash makes the soil too rich to farm',
            'The land becomes too wet',
            'The trees grow back in one year',
          ],
          [
            'Correct. Crops and rain remove the nutrients, and the soil becomes poor.',
            'Incorrect. The nutrients don’t last.',
            'Incorrect. The problem is poor soil, not water.',
            'Incorrect. A forest takes decades to grow back.',
          ]
        ),
      ],
      revisit: 'Green Revolution: machines, GMOs, fertilizer, irrigation, pesticides. Give a benefit and a drawback for each. Tilling → erosion. Slash-and-burn → deforestation. Fertilizer → eutrophication, where decomposers use up the oxygen.',
    },
    {
      id: '5.5',
      ced: 'EIN-2.E–F',
      title: 'Irrigation Methods',
      minutes: 9,
      summary:
        'Farming uses about 70% of the fresh water people use. Drip irrigation wastes the least water but costs the most. Too much irrigation can waterlog soil, add salt or empty an aquifer.',
      body: R`### Four methods
About **70%** of the fresh water that people use goes to farming.

| Method | How it works | Water lost |
|---|---|---|
| **Furrow** | Fill ditches between rows | About **1/3** |
| **Flood** | Cover the whole field | About **20%** |
| **Spray** | Pump water through nozzles | **1/4 or less** |
| **Drip** | Hoses release water at the roots | About **5%** |

The more water a method saves, the more it usually **costs**. Spray also needs **energy**. Drip is the most efficient, but it's expensive, so it isn't used often.

### Three problems
**Waterlogging:** too much water stays in the soil. It fills the air spaces, so roots can't get **oxygen**. Flood irrigation often causes it.

**Salinization:** groundwater contains some salt. The water evaporates, and the **salt stays**. Over years, the soil becomes toxic to plants.

**Aquifer depletion:** pumping is faster than rain can refill the aquifer. The example to know is the **Ogallala Aquifer** in the central United States.

${steps({
  title: 'How much water must a farm pump?',
  steps: [
    { title: 'Read the question', body: R`Crops need 600,000 liters. With furrow irrigation, 1/3 is lost. With drip, 5% is lost. How much water does drip save?` },
    { title: 'Find the share that reaches the crop', body: R`Furrow: $1 - 1/3 = 2/3$. Drip: $1 - 0.05 = 0.95$.` },
    { title: 'Divide for furrow', body: R`$600{,}000 \div (2/3) = 900{,}000$ L` },
    { title: 'Divide for drip', body: R`$600{,}000 \div 0.95 \approx 632{,}000$ L. Don't add 5% to 600,000. The 5% is of the water **pumped**.` },
    { title: 'Subtract', body: R`$900{,}000 - 632{,}000 = 268{,}000$ L` },
  ],
  answer: 'Drip saves about 268,000 L.',
})}`,
      blocks: [sim('irrigation-lab')],
      precheck: q(
        'Which irrigation method loses the least water?',
        ['Drip', 'Furrow', 'Flood', 'Spray'],
        [
          'Correct. Only about 5% is lost.',
          'Incorrect. Furrow loses the most, about 1/3.',
          'Incorrect. Flood loses about 20%.',
          'Incorrect. Spray can lose up to 1/4.',
        ]
      ),
      checkpoints: [
        q(
          'Crops look unhealthy in a field that is flooded often. The soil has no salt problem. What’s the most likely cause?',
          [
            'The roots can’t get enough oxygen',
            'The roots get too much oxygen',
            'The water evaporated before it reached the roots',
            'The aquifer is empty',
          ],
          [
            'Correct. This is waterlogging. Water fills the air spaces in the soil.',
            'Incorrect. Water pushes the air out.',
            'Incorrect. The field is flooded, so roots have plenty of water.',
            'Incorrect. There’s enough water to flood the field.',
          ]
        ),
        q(
          'Which change best reduces salinization?',
          [
            'Changing from flood to drip irrigation',
            'Pumping more groundwater onto the field',
            'Changing from drip to furrow irrigation',
            'Letting water stand on the field longer',
          ],
          [
            'Correct. Less water evaporates, so less salt is left behind.',
            'Incorrect. More groundwater brings more salt.',
            'Incorrect. More water evaporates with furrows.',
            'Incorrect. Standing water evaporates and leaves salt.',
          ]
        ),
      ],
      revisit: 'Water lost: furrow 1/3, spray 1/4 or less, flood 20%, drip 5%. Waterlogging: no oxygen for roots. Salinization: water evaporates and salt stays. Ogallala: depleted. Water to pump = need ÷ share that arrives.',
    },
    {
      id: '5.6',
      ced: 'EIN-2.G',
      title: 'Pest Control Methods',
      minutes: 7,
      summary:
        'Pesticides raise yields, but pests can become resistant. The resistant ones survive the spray and have offspring. GMO crops can resist pests, but planting one type lowers genetic diversity.',
      body: R`### Match the word to the pest
| Pesticide | Kills |
|---|---|
| **Herbicide** | Weeds |
| **Insecticide** | Insects |
| **Fungicide** | Fungi |
| **Rodenticide** | Mice and rats |

**Benefit:** less crop damage and higher yields.

### How resistance happens
1. Before spraying, a **few** pests already have genes that let them survive.
2. The spray kills almost all of the others.
3. The survivors reproduce and pass on the genes.
4. After several generations, most pests are resistant.

The CED calls this **artificial selection**, because people cause it.

### The wording trap
**Wrong:** "The insects became immune because they were sprayed."

**Right:** "Insects that were **already** resistant survived and reproduced."

One insect doesn't adapt during its life. The **population** changes.

### The pesticide treadmill
Resistance → use more spray, or a stronger one → more resistance. The farm spends more each year for the same result.

### GMO crops
| Benefit | Drawback |
|---|---|
| Resist pests and disease, so less spray may be needed | If every farm plants the same type, **genetic diversity** falls. One new disease could destroy the whole crop. |`,
      blocks: [sim('pest-lab', 'spray')],
      precheck: q(
        'A pesticide worked well for five years but now kills few insects. What happened?',
        [
          'Resistant insects survived and reproduced',
          'Each insect learned to avoid the spray',
          'The insects needed resistance, so they developed it',
          'The pesticide made the insects stronger',
        ],
        [
          'Correct. Their offspring now make up most of the population.',
          'Incorrect. Resistance comes from genes, not learning.',
          'Incorrect. Needing a trait doesn’t create it. A few already had it.',
          'Incorrect. The spray selected insects that were already resistant.',
        ]
      ),
      checkpoints: [
        q(
          'Which describes a drawback of planting one genetically engineered corn variety everywhere?',
          [
            'One disease could destroy the whole crop, because the plants are so similar',
            'The corn can’t be harvested by machine',
            'Pests always eat more of it',
            'The corn needs no sunlight',
          ],
          [
            'Correct. Low genetic diversity means low ability to survive a new threat.',
            'Incorrect. Engineered corn is harvested like other corn.',
            'Incorrect. It’s often engineered to resist pests.',
            'Incorrect. All corn needs sunlight.',
          ]
        ),
        q(
          'A farmer sees weeds that survive the usual spray. Which action continues the pesticide treadmill?',
          [
            'Spraying a stronger dose of the same herbicide',
            'Rotating to a different crop',
            'Pulling weeds by machine',
            'Planting a cover crop to shade out weeds',
          ],
          [
            'Correct. It selects for weeds that are even more resistant.',
            'Incorrect. This interrupts the weeds without more chemicals.',
            'Incorrect. This is a physical method.',
            'Incorrect. This is a nonchemical method.',
          ]
        ),
      ],
      revisit: 'Pesticides raise yields, but resistant pests survive and reproduce. They were resistant before the spray. Treadmill: more resistance → more spray. GMO: less loss, but less genetic diversity.',
    },
    {
      id: '5.7',
      ced: 'EIN-2.H–I',
      title: 'Meat Production Methods',
      minutes: 8,
      summary:
        'CAFOs make meat cheaply in a small space, but they concentrate manure and often use antibiotics. Pasture systems need more land and cost more. Overgrazing removes plants and can lead to desertification.',
      body: R`### CAFO or pasture?
A **CAFO** is a concentrated animal feeding operation. A **feedlot** is similar.

| | CAFO | Pasture or free-range |
|---|---|---|
| **Space** | Small, crowded | Large |
| **Food** | Grain and soy | Grass |
| **Price** | Lower | Higher |
| **Manure** | A lot in one place. Can pollute water. | Spread out. Feeds the soil. |
| **Antibiotics** | Often used routinely | Often less, but not always none |

**Trap:** free-range doesn't mean **no impact**. If there are too many animals, there's still runoff and erosion.

### Why antibiotics matter
Routine use selects for **antibiotic-resistant bacteria**. It works just like pesticide resistance, and it can make human infections harder to treat.

### Meat compared with plants
Per gram of protein, meat needs more **land, water and energy**, because animals use most of the energy in their food to live. Cattle and sheep also release **methane** (CH₄).

Eating less beef and lamb can lower CO₂, CH₄ and N₂O, save fresh water, and reduce the use of antibiotics.

### Overgrazing
Too many animals eat plants faster than they grow back:

fewer plants → soil **erosion** and **compaction** → less fertile soil → in dry regions, **desertification**

**Rotational grazing** helps: move the animals often, so each pasture can recover.

${steps({
  title: 'How much more land does beef need?',
  steps: [
    { title: 'Read the question', body: R`Beef needs 160 m² of land for 100 g of protein. Beans need 8 m². A family replaces 500 g of beef protein a week with beans. How much land does that free in a year?` },
    { title: 'Land for beef each week', body: R`$500 \div 100 = 5$, and $5 \times 160 = 800$ m²` },
    { title: 'Land for beans each week', body: R`$5 \times 8 = 40$ m²` },
    { title: 'Subtract, then multiply by 52 weeks', body: R`$(800 - 40) \times 52 = 39{,}520$ m²` },
    { title: 'Check the size', body: R`1 hectare is 10,000 m², so this is about 4 hectares.` },
  ],
  answer: 'About 39,500 m² a year',
})}`,
      blocks: [
        sort('CAFO or pasture?', ['CAFO', 'Pasture-based'], [
          ['A storm washes a waste lagoon into a river', 0, 'Manure is concentrated in one place.'],
          ['Cows move to a fresh field every few days', 1, 'This is rotational grazing.'],
          ['Pigs eat corn and soy in a crowded building', 0, 'They’re confined and fed grain.'],
          ['Beef costs more because each cow needs several acres', 1, 'More land means higher prices.'],
          ['Healthy chickens get antibiotics every day to prevent disease', 0, 'Crowded animals often get antibiotics routinely.'],
        ]),
      ],
      precheck: q(
        'Why is meat from CAFOs usually cheaper?',
        [
          'Many animals are raised quickly in a small space',
          'The animals eat only grass',
          'CAFOs use more land for each animal',
          'CAFOs produce no waste to manage',
        ],
        [
          'Correct. This makes production more efficient in cost.',
          'Incorrect. They mostly eat grain and soy.',
          'Incorrect. They use less land for each animal.',
          'Incorrect. They produce a lot of concentrated manure.',
        ]
      ),
      checkpoints: [
        q(
          'Which is a drawback of pasture-based meat production?',
          [
            'It needs more land, so the meat costs more',
            'It always uses more antibiotics than a CAFO',
            'Manure is concentrated in lagoons',
            'Animals can’t eat grass',
          ],
          [
            'Correct. Land is the main trade-off.',
            'Incorrect. It often uses less, though not always none.',
            'Incorrect. This is a drawback of CAFOs.',
            'Incorrect. Animals eat grass in this system.',
          ]
        ),
        q(
          'A dry grassland has too many goats. What is the correct order of effects?',
          [
            'Plants are removed, soil erodes, and the land becomes desert',
            'Soil erodes, plants grow faster, and rain increases',
            'The land becomes desert, and then goats arrive',
            'Plants are removed, and soil becomes more fertile',
          ],
          [
            'Correct. This is how overgrazing leads to desertification.',
            'Incorrect. Plants grow worse in eroded soil.',
            'Incorrect. The goats are the cause here.',
            'Incorrect. Erosion and compaction lower fertility.',
          ]
        ),
      ],
      revisit: 'CAFO: cheap, small space, concentrated manure, antibiotics. Pasture: more land, higher price, better if rotated. Meat uses more land, water and energy than plants. Overgrazing → erosion → desertification.',
    },
    {
      id: '5.8',
      ced: 'EIN-2.J',
      title: 'Impacts of Overfishing',
      minutes: 5,
      summary:
        'Overfishing takes fish faster than they can reproduce. Some species become extremely scarce, food webs change, and people who depend on fishing lose food and income.',
      body: R`### What it does
**Overfishing** means catching fish faster than they can replace themselves.

| Harm to | How |
|---|---|
| **Fish** | Some species become extremely scarce |
| **Biodiversity** | A lost predator or prey changes the food web |
| **People** | Lost jobs, income and protein |

### The case to know
Cod off Newfoundland, Canada, fed people for centuries. Large modern ships caught far too many, and in **1992** Canada closed the fishery. Tens of thousands of people lost work.

### How methods matter
| Method | Problem |
|---|---|
| **Bottom trawling** | A heavy net scrapes the seafloor and destroys habitat |
| **Longlines** and **drift nets** | Catch turtles, sharks and seabirds too |

**Bycatch** is any animal caught by accident.

### Solutions
- Limits on the total catch
- Protected areas where nobody may fish
- Nets that let small fish and turtles escape
- Closed seasons while fish reproduce

Overfishing is a **tragedy of the commons**: open water, many users, no single owner.`,
      precheck: q(
        'What is bycatch?',
        [
          'Animals caught by accident while fishing for something else',
          'Fish raised in ponds',
          'The largest catch allowed by law',
          'Fish sold to another country',
        ],
        [
          'Correct. Turtles in a shrimp net are an example.',
          'Incorrect. That’s aquaculture.',
          'Incorrect. That’s a catch limit, or quota.',
          'Incorrect. That’s an export.',
        ]
      ),
      checkpoints: [
        q(
          'A fishery bans nets with small holes. How does this help fish populations recover?',
          [
            'Young fish escape and live long enough to reproduce',
            'Boats catch more fish of every size',
            'The seafloor is scraped more often',
            'Large predators are removed',
          ],
          [
            'Correct. More fish reach the age when they reproduce.',
            'Incorrect. Small fish are no longer caught.',
            'Incorrect. The size of the holes doesn’t increase trawling.',
            'Incorrect. This wouldn’t help the population recover.',
          ]
        ),
        q(
          'Overfishing removes most of the sharks from a reef. What’s the most likely first effect?',
          [
            'The fish that sharks eat increase',
            'The fish that sharks eat disappear',
            'Biodiversity rises',
            'The coral grows faster because the water is colder',
          ],
          [
            'Correct. With fewer predators, their prey increase, and that changes the rest of the food web.',
            'Incorrect. Fewer predators usually means more prey at first.',
            'Incorrect. Losing a top predator usually lowers biodiversity.',
            'Incorrect. Sharks don’t change the water temperature.',
          ]
        ),
      ],
      revisit: 'Overfishing: catch is faster than reproduction. Harms fish, biodiversity and people. Bycatch = caught by accident. Solutions: catch limits, protected areas, better nets, closed seasons.',
    },
    {
      id: '5.9',
      ced: 'EIN-2.K–L',
      title: 'Impacts of Mining',
      minutes: 7,
      summary:
        'As the best ore runs out, mines use lower-grade ore, which makes more waste. Surface mining removes overburden and destroys habitat. Subsurface mining disturbs less land but is expensive and dangerous.',
      body: R`### Surface or subsurface?
| | Surface | Subsurface |
|---|---|---|
| **How** | Remove soil and rock on top | Dig tunnels |
| **Cost** | Lower | Much higher |
| **Land** | Large area destroyed | Smaller area disturbed |
| **Workers** | Safer | Dangerous: collapse, explosions, dust |

**Strip mining** is surface mining in long strips. It removes all the plants, so soil erodes.

As the easy coal runs out, companies must go **underground**, which is very expensive.

### Learn the waste words
| Word | Meaning |
|---|---|
| **Overburden** | Soil and rock moved to **reach** the ore |
| **Tailings** | Ground-up rock left **after** the mineral is removed |
| **Slag** | Waste left after ore is **melted** |

### Ore grade
**Grade** is the share of ore that's useful metal. Companies mine the **best** ore first. Later ore has a lower grade, so for the same metal they need **more** rock, energy and water, and they leave **more waste**.

### Coal mining
It destroys habitat, contaminates groundwater, and releases dust and **methane**.

**Acid mine drainage:** water and air react with sulfur in exposed rock and make acid. It flows into streams and kills fish.

### Benefits
Mining gives low-cost energy and the materials for phones, cars and buildings. Exam questions often ask for a benefit too.

${steps({
  title: 'How much more rock does low-grade ore need?',
  steps: [
    { title: 'Read the question', body: R`A mine needs 50 tons of copper. Its ore was 2% copper. Now it's 0.5%. How much more ore must it dig?` },
    { title: 'Ore at 2%', body: R`$50 \div 0.02 = 2{,}500$ tons` },
    { title: 'Ore at 0.5%', body: R`$50 \div 0.005 = 10{,}000$ tons` },
    { title: 'Compare', body: R`$10{,}000 - 2{,}500 = 7{,}500$ tons more. That's 4 times as much ore.` },
  ],
  answer: '7,500 tons more',
})}`,
      precheck: q(
        'What is overburden?',
        [
          'Soil and rock removed to reach the ore',
          'Waste left after ore is melted',
          'The useful metal in the ore',
          'Coal that burns with little smoke',
        ],
        [
          'Correct. It lies over the ore.',
          'Incorrect. That’s slag.',
          'Incorrect. Overburden is waste, not metal.',
          'Incorrect. Overburden isn’t a type of coal.',
        ]
      ),
      checkpoints: [
        q(
          'Why does mining lower-grade ore cause more pollution?',
          [
            'More rock must be dug and processed for the same amount of metal',
            'Lower-grade ore contains more metal',
            'Lower-grade ore is always underground',
            'It uses less energy and water',
          ],
          [
            'Correct. That means more energy, more water and more tailings.',
            'Incorrect. Lower grade means less metal in each ton.',
            'Incorrect. Grade and depth are different things.',
            'Incorrect. It uses more of both.',
          ]
        ),
        q(
          'Which action best reduces erosion after a strip mine closes?',
          [
            'Replace the soil and plant native plants',
            'Leave the tailings in open piles',
            'Dig deeper into the same pit',
            'Pump acid water into the stream',
          ],
          [
            'Correct. Roots hold the soil. This is called mine reclamation.',
            'Incorrect. Open piles erode and can pollute water.',
            'Incorrect. This disturbs more land.',
            'Incorrect. This pollutes the stream and doesn’t hold soil.',
          ]
        ),
      ],
      revisit: 'Surface: cheap, safe for workers, destroys land. Subsurface: expensive, dangerous, less land. Overburden = before. Tailings and slag = after. Lower grade → more rock, energy and waste.',
    },
    {
      id: '5.10',
      ced: 'EIN-2.M',
      title: 'Impacts of Urbanization',
      minutes: 6,
      summary:
        'Cities cover soil with surfaces that water can’t pass through, which causes flooding. They also use up water, release CO₂ and spread into rural land.',
      body: R`### Four effects
| Effect | How it happens |
|---|---|
| **Flooding** | Impervious surfaces stop water from soaking in |
| **Less groundwater** | Cities pump more, and less rain refills it |
| **Saltwater intrusion** | Near a coast, seawater moves into the aquifer |
| **More CO₂** | Cars, power plants and landfills |

An **impervious surface** doesn't let water through: roads, roofs, sidewalks, parking lots.

### Saltwater intrusion, step by step
1. A coastal city pumps a lot of fresh groundwater.
2. The water level in the aquifer falls.
3. **Seawater moves in** to replace it.
4. Wells become salty and can't be used.

### Urban sprawl
**Sprawl** is when people move from crowded cities to **low-density suburbs** that spread into rural land.

Why it happens: cheaper land, larger homes, highways and cars.

What it does:
- farmland and habitat are lost
- people drive more, so more CO₂ and air pollution
- more roads and roofs, so more runoff

**Urbanization or sprawl?** Urbanization means more people in cities. Sprawl means the city spreads **out** at low density.`,
      precheck: q(
        'Which is an impervious surface?',
        ['A parking lot', 'A lawn', 'A forest floor', 'A gravel garden path'],
        [
          'Correct. Water can’t pass through it.',
          'Incorrect. Water can soak into a lawn.',
          'Incorrect. A forest floor absorbs a lot of water.',
          'Incorrect. Water passes between the stones.',
        ]
      ),
      checkpoints: [
        q(
          'Wells in a growing coastal city start to taste salty. What’s the most likely cause?',
          [
            'Too much pumping let seawater move into the aquifer',
            'Too much rain filled the aquifer',
            'Road salt evaporated into the air',
            'Permeable pavement let in too much rain',
          ],
          [
            'Correct. This is saltwater intrusion.',
            'Incorrect. Rain is fresh water and would push seawater back.',
            'Incorrect. Salt doesn’t evaporate.',
            'Incorrect. More fresh water in the aquifer would help.',
          ]
        ),
        q(
          'How does urban sprawl increase CO₂ emissions?',
          [
            'People live farther from work and stores, so they drive more',
            'More people live in apartments near transit',
            'More land becomes forest',
            'Fewer roads are built',
          ],
          [
            'Correct. Low density makes driving necessary.',
            'Incorrect. This is dense city living, and it lowers driving.',
            'Incorrect. Sprawl removes forest and farmland.',
            'Incorrect. Sprawl needs more roads.',
          ]
        ),
      ],
      revisit: 'Impervious surfaces → runoff and flooding, less recharge. Overpumping near a coast → saltwater intrusion. Sprawl = low-density growth into rural land → more driving, lost habitat.',
    },
    {
      id: '5.11–5.12',
      ced: 'EIN-2.N, STB-1.A',
      title: 'Ecological Footprints and Sustainability',
      minutes: 7,
      summary:
        'An ecological footprint compares what people use and waste with what nature can supply. Being sustainable means using resources without leaving less for future generations.',
      body: R`### Ecological footprint
It measures the **land and water** needed to supply what a person or country **uses**, and to absorb its **waste**. The unit is the **global hectare** (gha).

What makes it larger:
- eating more meat
- driving and flying more
- a larger home that uses more energy
- buying more and throwing more away

In 2022, the U.S. footprint was about **7.9 gha** per person. The world average was about **2.7**. The Earth can supply about **1.6** per person.

${steps({
  title: 'How many Earths would we need?',
  steps: [
    { title: 'Read the question', body: R`If everyone lived like the average American, how many Earths would we need? The footprint is 7.9 gha. The Earth supplies 1.6 gha per person.` },
    { title: 'Divide use by supply', body: R`$7.9 \div 1.6 = 4.9$` },
    { title: 'Compare with the world today', body: R`$2.7 \div 1.6 = 1.7$ Earths. We use resources faster than they are replaced.` },
  ],
  answer: 'About 5 Earths',
})}

### Sustainability
**Sustainability** means using resources without depleting them for **future generations**.

### Indicators to watch
| Indicator | A warning sign |
|---|---|
| **Biological diversity** | Species are lost |
| **Food production** | Grain per person falls |
| **Global surface temperature and CO₂** | Both rise |
| **Human population** | Grows faster than resources |
| **Resource depletion** | Supplies shrink |

### Sustainable yield
**Sustainable yield** is how much of a **renewable** resource you can take without reducing the supply. If a forest grows 100 trees a year, the most you can cut is 100 a year.

It doesn't apply to coal or oil, because they aren't replaced in a human lifetime.`,
      precheck: q(
        'A lake’s fish population grows by 400 fish a year. What is the sustainable yield?',
        ['Up to 400 fish a year', 'Up to 800 fish a year', 'All of the fish, every year', 'Zero fish'],
        [
          'Correct. Taking no more than the growth keeps the population stable.',
          'Incorrect. The population would shrink by 400 a year.',
          'Incorrect. No fish would be left to reproduce.',
          'Incorrect. Some fish can be taken without reducing the supply.',
        ]
      ),
      checkpoints: [
        q(
          'What does an ecological footprint compare?',
          [
            'Demand for resources and waste produced with what nature can supply',
            'The population of a country with its area',
            'The number of species in two places',
            'The price of food in two countries',
          ],
          [
            'Correct. It includes both what we use and what we throw away.',
            'Incorrect. That’s population density.',
            'Incorrect. That’s a measure of biodiversity.',
            'Incorrect. Footprints measure resources, not prices.',
          ]
        ),
        q(
          'Country A uses 6 gha per person. Its land can supply 4 gha per person. What does this mean?',
          [
            'It uses more than its land can replace',
            'It uses less than its land can replace',
            'It has 10 gha per person',
            'It’s sustainable, because 6 is greater than 4',
          ],
          [
            'Correct. It must import resources or deplete its own.',
            'Incorrect. Its use, 6, is larger than its supply, 4.',
            'Incorrect. Compare the numbers. Don’t add them.',
            'Incorrect. Sustainable means that use isn’t larger than supply.',
          ]
        ),
      ],
      revisit: 'Footprint = resources used + waste absorbed, in global hectares. Earths needed = footprint ÷ supply per person. Sustainable yield = the most you can take of a renewable resource without reducing it.',
    },
    {
      id: '5.13',
      ced: 'STB-1.B',
      title: 'Methods to Reduce Urban Runoff',
      minutes: 5,
      summary:
        'Let more rain soak in. Use permeable pavement, plant trees, use public transportation, and build up instead of out.',
      body: R`### The goal: infiltration
**Infiltration** is water soaking into the ground. More infiltration means less runoff, less flooding and more groundwater.

### Four methods in the course
| Method | Why it helps | Drawback |
|---|---|---|
| **Permeable pavement** | Water passes through it | Costs more, can clog |
| **Plant trees** | Roots and leaves take up water | Need space and time |
| **Public transportation** | Fewer roads and parking lots | Expensive to build |
| **Build up, not out** | Tall buildings cover less ground | More people in one place |

Public transportation surprises students. The link is **fewer cars → less pavement → less runoff**. Write the middle step.

### Why runoff is a pollution problem
Runoff picks up **oil, trash, pet waste, fertilizer and sediment**, and it usually goes to a stream **without** treatment. So reducing runoff also keeps water clean.

In the simulation, start with 70% pavement and stop the flooding. Which one change helps most?`,
      blocks: [sim('runoff-lab')],
      precheck: q(
        'How does permeable pavement reduce flooding?',
        [
          'Rain passes through it into the soil',
          'It sends water to storm drains faster',
          'It makes rain evaporate before it lands',
          'It stops rain from falling on the street',
        ],
        [
          'Correct. More infiltration means less runoff.',
          'Incorrect. That would raise the flow in the drains.',
          'Incorrect. It lets the water soak in.',
          'Incorrect. The same rain falls on it.',
        ]
      ),
      checkpoints: [
        q(
          'How can a new train line reduce urban runoff?',
          [
            'Fewer people drive, so fewer roads and parking lots are needed',
            'Trains absorb rainwater',
            'Trains carry storm water out of the city',
            'More people drive to the suburbs',
          ],
          [
            'Correct. Less impervious surface means less runoff.',
            'Incorrect. The effect comes from less pavement.',
            'Incorrect. Trains don’t move storm water.',
            'Incorrect. This would increase pavement.',
          ]
        ),
        q(
          'A city will house 10,000 more people. Which plan makes the least runoff?',
          [
            'Tall apartment buildings with trees around them',
            'Houses with wide driveways at the edge of the city',
            'A one-story mall with a large parking lot',
            'Low apartment buildings that cover a wetland',
          ],
          [
            'Correct. It covers less ground for each person, and trees take up water.',
            'Incorrect. This covers a lot of land with roofs and roads.',
            'Incorrect. This is mostly impervious surface, and it houses nobody.',
            'Incorrect. This covers more ground and removes a wetland that holds water.',
          ]
        ),
      ],
      revisit: 'More infiltration: permeable pavement, trees, public transportation (less pavement), build up and not out. Runoff carries oil, trash and fertilizer into streams.',
    },
    {
      id: '5.14',
      ced: 'STB-1.C–D',
      title: 'Integrated Pest Management',
      minutes: 6,
      summary:
        'Integrated pest management (IPM) combines biological, physical and a few chemical methods. It protects wildlife, water and people, but it’s complex and can be expensive.',
      body: R`### What IPM is
**Integrated pest management** uses several methods together. The goal is to **control** pests, not to kill every one. Chemicals are used last and in small amounts.

| Type | Examples |
|---|---|
| **Biological** | Ladybugs that eat aphids, other natural predators |
| **Physical** | Traps, nets, pulling weeds by hand |
| **Farming methods** | Crop rotation, intercropping |
| **Chemical** | A small, targeted spray, only when needed |

- **Biocontrol** means using a living thing to control a pest.
- **Intercropping** means growing different crops close together, so a pest can't spread easily from plant to plant.
- **Crop rotation** means changing the crop each year, so a pest that eats only one crop starves.

### Benefits and drawbacks
| Benefits | Drawbacks |
|---|---|
| Less risk to wildlife, water and people | **Complex:** farmers must learn and check fields often |
| Slows resistance | Can be **expensive** |

### Trap
IPM is **not** the same as organic farming, and it doesn't ban pesticides. "IPM uses no chemicals" is a wrong answer.

In the simulation, compare 12 years of spraying with 12 years of IPM.`,
      blocks: [
        sim('pest-lab', 'ipm'),
        sort('Which type of method?', ['Biological', 'Physical', 'Farming method', 'Chemical'], [
          ['Release wasps that kill caterpillars', 0, 'A living thing controls the pest.'],
          ['Plant corn one year and soybeans the next', 2, 'This is crop rotation.'],
          ['Cover berry bushes with nets', 1, 'The net keeps birds and insects out.'],
          ['Spray one corner of a field where pests passed the limit', 3, 'It’s a small, targeted use of a pesticide.'],
          ['Grow beans between rows of corn', 2, 'This is intercropping.'],
        ]),
      ],
      precheck: q(
        'Which statement about IPM is correct?',
        [
          'It can include small amounts of pesticide',
          'It bans all pesticides',
          'It tries to kill every pest',
          'It uses only one method',
        ],
        [
          'Correct. Chemicals are limited and used last.',
          'Incorrect. IPM limits pesticides but can include them.',
          'Incorrect. The goal is to keep pests at a level that does little damage.',
          'Incorrect. Integrated means several methods together.',
        ]
      ),
      checkpoints: [
        q(
          'How does crop rotation help control a pest that eats only corn?',
          [
            'When another crop is planted, the pest has nothing to eat',
            'It adds pesticide to the soil',
            'It gives the pest more corn each year',
            'It brings in predators that eat corn',
          ],
          [
            'Correct. The pest’s numbers fall in the year without corn.',
            'Incorrect. It’s a nonchemical method.',
            'Incorrect. It removes corn for a year.',
            'Incorrect. Rotation works by removing the food.',
          ]
        ),
        q(
          'Why do some farmers choose not to use IPM?',
          [
            'It takes more knowledge and time, and it can cost more',
            'It makes pests resistant faster than spraying does',
            'It harms wildlife more than spraying does',
            'It can’t be used with food crops',
          ],
          [
            'Correct. These are the drawbacks to name on the exam.',
            'Incorrect. Less spraying slows resistance.',
            'Incorrect. It lowers the risk to wildlife.',
            'Incorrect. It’s widely used with food crops.',
          ]
        ),
      ],
      revisit: 'IPM = biological + physical + farming methods + a little chemical. Benefits: less risk to wildlife, water and people, slower resistance. Drawbacks: complex, expensive. It doesn’t ban pesticides.',
    },
    {
      id: '5.15',
      ced: 'STB-1.E',
      title: 'Sustainable Agriculture',
      minutes: 6,
      summary:
        'Soil conservation keeps soil in place. Contour plowing, terracing, windbreaks, strip cropping, perennial crops and no-till slow erosion. Crop rotation, green manure and limestone make soil more fertile.',
      body: R`### Stop erosion
| Method | How it works |
|---|---|
| **Contour plowing** | Plow **across** the slope, so each row slows water |
| **Terracing** | Cut flat steps into a steep hill |
| **Windbreaks** | Plant rows of trees to block wind |
| **Strip cropping** | Alternate strips of different crops, so one always holds soil |
| **Perennial crops** | Plants that live for years keep roots in the soil |
| **No-till** | Leave old plants on the field and don't turn the soil |

### Make soil more fertile
| Method | What it adds |
|---|---|
| **Crop rotation** | **Legumes**, such as beans and peas, put nitrogen back |
| **Green manure** | Grow a crop, and then leave or mix it into the soil |
| **Limestone** | Makes acidic soil **less acidic** |

### Rotational grazing
Move animals between pastures so that plants can grow back.

### Match the method to the problem
- **Steep hill:** terracing
- **Gentle slope:** contour plowing
- **Flat, windy plain:** windbreaks
- **Acidic soil:** limestone
- **Low nitrogen:** rotate with legumes

A free-response question will describe one place. Choose the method that fits **that** place, and explain how it works.`,
      blocks: [
        sort('Stop erosion or feed the soil?', ['Prevents erosion', 'Improves fertility'], [
          ['A row of trees along the windy side of a field', 0, 'It’s a windbreak.'],
          ['Crushed limestone spread on acidic soil', 1, 'It raises the pH, so plants can use nutrients.'],
          ['Rows plowed across a hill instead of up and down', 0, 'It’s contour plowing. Each row slows water.'],
          ['Clover grown and then mixed into the soil', 1, 'It’s green manure.'],
          ['Steps cut into a steep mountainside', 0, 'It’s terracing.'],
          ['Peas planted after a crop that used up nitrogen', 1, 'Bacteria in the roots of legumes add nitrogen.'],
        ]),
      ],
      precheck: q(
        'Why does no-till farming reduce erosion?',
        [
          'Roots and old plants stay and hold the soil',
          'It loosens the soil so it dries faster',
          'It removes all plants from the field',
          'It adds limestone to the soil',
        ],
        [
          'Correct. The soil is covered and not disturbed.',
          'Incorrect. Loose, dry soil erodes more.',
          'Incorrect. It leaves the old plants in place.',
          'Incorrect. Limestone changes acidity, not erosion.',
        ]
      ),
      checkpoints: [
        q(
          'A farm on a flat, dry plain loses soil to strong winds. Which method fits best?',
          ['Windbreaks', 'Terracing', 'Contour plowing', 'Adding limestone'],
          [
            'Correct. Rows of trees slow the wind.',
            'Incorrect. Terraces are for steep slopes.',
            'Incorrect. Contour plowing slows water on a slope.',
            'Incorrect. Limestone makes soil less acidic.',
          ]
        ),
        q(
          'Why do farmers plant soybeans after corn?',
          [
            'Soybeans are legumes, so they help return nitrogen to the soil',
            'Soybeans remove more nitrogen than corn does',
            'Soybeans make the soil more acidic so corn grows better',
            'Soybeans stop all insects',
          ],
          [
            'Correct. Bacteria in their roots turn nitrogen from the air into a form plants can use.',
            'Incorrect. Corn uses a lot of nitrogen. Legumes help replace it.',
            'Incorrect. The benefit is nitrogen, not acidity.',
            'Incorrect. Rotation can lower pests, but it doesn’t stop them all.',
          ]
        ),
      ],
      revisit: 'Erosion: contour plowing, terracing, windbreaks, strip cropping, perennials, no-till. Fertility: rotation with legumes, green manure, limestone for acidic soil. Rotational grazing prevents overgrazing.',
    },
    {
      id: '5.16–5.17',
      ced: 'STB-1.F–G',
      title: 'Aquaculture and Sustainable Forestry',
      minutes: 7,
      summary:
        'Fish farms produce a lot of food in a small area with little fuel, but they can spread waste, disease and escaped fish. Forests can be protected by replanting, certified and reused wood, IPM and prescribed burns.',
      body: R`### Aquaculture: farming fish
| Benefits | Drawbacks |
|---|---|
| Highly efficient | Waste pollutes the water |
| Needs only a small area of water | Crowded fish spread **disease**, also to wild fish |
| Uses little fuel | Escaped fish **compete or breed** with wild fish |

### Protect forests from cutting
- **Reforestation:** plant trees where they were cut.
- **Buy sustainable wood:** choose wood from forests that are managed well.
- **Reuse wood:** old furniture and lumber save new trees.
- **Selective cutting:** take only some trees, so roots and shade remain.

### Protect forests from pests
Use **IPM**, and **remove affected trees** before a disease or insect spreads.

### Protect forests from fire, with fire
A **prescribed burn** is a small fire that experts set and control. It burns dead leaves and wood, which are the **fuel**. Later, a natural fire has less to burn, so it stays smaller.

For much of the 1900s, the U.S. tried to put out every forest fire. Fuel built up, and later fires were much worse.

Some species also **need** fire. Certain pine cones open and drop seeds only after heat.

### Common mistake
"A prescribed burn stops all wildfires." No. It **reduces** how often and how badly forests burn.`,
      blocks: [
        sort('Benefit or drawback?', ['Benefit', 'Drawback'], [
          ['A salmon farm feeds many people from a small bay', 0, 'It’s efficient and needs a small area.'],
          ['Farmed salmon escape and breed with wild salmon', 1, 'This can weaken the wild population.'],
          ['Fish farms burn less fuel than boats that search the sea', 0, 'Less fuel is needed to harvest fish.'],
          ['Sea lice spread from crowded pens to wild fish', 1, 'High density helps disease and parasites spread.'],
          ['Uneaten food and waste sink below the pens', 1, 'This pollutes the water and can use up oxygen.'],
        ]),
      ],
      precheck: q(
        'What is the main purpose of a prescribed burn?',
        [
          'To remove dead plants that would feed a larger fire',
          'To clear forest for farming',
          'To kill all the animals in a forest',
          'To add CO₂ to the air',
        ],
        [
          'Correct. Less fuel means a less severe natural fire.',
          'Incorrect. That’s slash-and-burn.',
          'Incorrect. Animals can usually move away from these small fires.',
          'Incorrect. This is a side effect, not the purpose.',
        ]
      ),
      checkpoints: [
        q(
          'Which is an environmental drawback of aquaculture?',
          [
            'Disease can spread from crowded farmed fish to wild fish',
            'It needs a very large area of ocean',
            'It uses more fuel than fishing with boats',
            'It produces very little food',
          ],
          [
            'Correct. High density raises the risk.',
            'Incorrect. It needs only a small area.',
            'Incorrect. It uses little fuel.',
            'Incorrect. It’s highly efficient.',
          ]
        ),
        q(
          'A forest had no fires for 80 years because every fire was put out. What’s the most likely result?',
          [
            'Dead wood builds up, so the next fire is more severe',
            'The forest can no longer burn',
            'The trees need less water',
            'The next fire will be small',
          ],
          [
            'Correct. Fuel collects when small fires are stopped.',
            'Incorrect. It has more fuel, not less.',
            'Incorrect. More plants compete for water.',
            'Incorrect. More fuel makes a larger fire likely.',
          ]
        ),
      ],
      revisit: 'Aquaculture: efficient, small area, little fuel, but waste, disease and escaped fish. Forests: reforestation, sustainable and reused wood, IPM, removing sick trees, prescribed burns that remove fuel.',
    },
  ],
};

export default pack;
