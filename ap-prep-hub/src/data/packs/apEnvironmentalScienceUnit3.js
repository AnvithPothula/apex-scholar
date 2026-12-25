/**
 * AP Environmental Science Unit 3: Populations — study pack.
 *
 * Written against the AP Environmental Science CED (effective Fall 2026,
 * topics 3.1–3.9, enduring understandings ERT-3 and EIN-1). Sticks to what the
 * essential knowledge names: generalists and specialists, K- and r-selected
 * species, Type I–III survivorship, overshoot and dieback, age structure,
 * total fertility and replacement level, density-dependent and -independent
 * factors, RNI and the rule of 70, and the four-stage demographic transition.
 *
 * Three simulations are rebuilt from Dan McCreary's "Ecology" (CC BY-NC-SA
 * 4.0): population-lab (3.4–3.5), survivorship-lab (3.3) and demographic-lab
 * (3.9). population-pyramid (3.6) is Apex's own. The sims are illustrative
 * models, not data. The St. Matthew Island reindeer counts are rounded.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const sort = (title, buckets, items) => ({
  type: 'sim',
  sim: 'sort-buckets',
  props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-environmental-science/unit-3',
  subject: 'AP Environmental Science',
  unit: 'Unit 3: Populations',
  examWeight: '10–15% of the exam',
  intro:
    'Why some species have millions of young and others have one, what happens when a population outgrows its resources, and ' +
    'how human populations change as countries develop. This unit has some of the most common math on the exam.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Ecology',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/ecology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The population growth, survivorship and demographic transition simulations are rebuilt from its MicroSims.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: 'ERT-3.A',
      title: 'Generalist and Specialist Species',
      minutes: 4,
      summary:
        'A specialist needs a narrow set of conditions or foods, so it does best where the habitat stays the same. A generalist can use many foods and habitats, so it does best where the habitat is changing.',
      body: R`### Two ways to make a living
| | Specialist | Generalist |
|---|---|---|
| **Food and habitat** | A **narrow** range | A **wide** range |
| **Does best when the habitat is** | **Constant** | **Changing** |
| **Risk of extinction** | Higher | Lower |
| **Examples** | Giant panda, koala | Raccoon, coyote, rat |

### Why each one can win
In a stable habitat, a specialist is very good at using its one resource, so it outcompetes others. If that resource disappears, the specialist has no backup.

A generalist isn't the best at anything, but it can switch. This is why raccoons do well in cities and pandas don't.

**On the exam:** name the **resource** and what happened to it. "Koalas are specialists" earns less than "Koalas eat mostly eucalyptus leaves, so clearing eucalyptus forest removes their food."`,
      blocks: [
        sort('Which kind of species does better?', ['Specialist', 'Generalist'], [
          ['A rain forest that has barely changed for centuries', 0, 'A constant habitat rewards a species that uses it very well.'],
          ['A forest cut down and replaced by suburbs', 1, 'The habitat changed quickly, so flexible species do better.'],
          ['A region with new weather patterns every few years', 1, 'Changing conditions favor species that can switch.'],
          ['A deep cave with the same conditions all year', 0, 'Conditions stay constant.'],
          ['A farm where a different crop is planted each year', 1, 'The food supply keeps changing.'],
        ]),
      ],
      precheck: {
        question: 'Why are koalas called specialists?',
        choices: [
          'They eat almost only eucalyptus leaves',
          'They live in many kinds of habitat',
          'They have many offspring',
          'They eat both plants and animals',
        ],
        answer: 0,
        explanations: [
          'Correct. They depend on one narrow food source.',
          'Incorrect. That describes a generalist.',
          'Incorrect. The number of offspring is about reproductive strategy.',
          'Incorrect. A wide diet is typical of generalists.',
        ],
      },
      checkpoints: [
        {
          question: 'A disease kills most of the bamboo in a region. Which animal is most at risk?',
          choices: [
            'A panda that eats almost only bamboo',
            'A rat that eats seeds, insects and garbage',
            'A crow that nests in many kinds of trees',
            'A coyote that hunts in forests and cities',
          ],
          answer: 0,
          explanations: [
            'Correct. It is a specialist, and its only main food is gone.',
            'Incorrect. It can switch to other foods.',
            'Incorrect. It has other places to nest.',
            'Incorrect. It uses many habitats and foods.',
          ],
        },
        {
          question: 'Which statement about specialists is true?',
          choices: [
            'They can outcompete generalists when the habitat stays constant',
            'They do best when the habitat changes often',
            'They always have larger populations than generalists',
            'They can live anywhere',
          ],
          answer: 0,
          explanations: [
            'Correct. They use their resource more efficiently.',
            'Incorrect. That is when generalists do best.',
            'Incorrect. Their narrow needs often keep their numbers small.',
            'Incorrect. They have a narrow range of conditions.',
          ],
        },
      ],
      revisit: 'Specialist: narrow needs, constant habitat, higher risk. Generalist: wide needs, changing habitat. Name the resource that is lost.',
    },
    {
      id: '3.2',
      ced: 'ERT-3.B',
      title: 'K-Selected and r-Selected Species',
      minutes: 7,
      summary:
        'K-selected species are large, have few young and care for them for a long time. r-selected species are small, have many young and give little care. Most invasive species are r-selected. Invasive species harm K-selected species most.',
      body: R`### Quality or quantity
| | K-selected | r-selected |
|---|---|---|
| **Size** | Large | Small |
| **Offspring** | **Few** each time | **Many** each time |
| **Energy per offspring** | A lot, with parental care | Very little |
| **Matures** | Late | Early |
| **Life span** | Long | Short |
| **Reproduces** | More than once | Maybe only once |
| **Competition** | High | Low |
| **Environment** | Stable | Often changing |
| **Examples** | Elephant, whale, human | Insect, mouse, dandelion |

**Memory tip:** **K** is carrying capacity. K-selected species live near it, so they compete for resources. **r** is the growth rate. r-selected species grow fast.

### Biotic potential
**Biotic potential** is the **maximum** rate at which a population could reproduce in **ideal** conditions. r-selected species have a high biotic potential.

### Not every species fits
Many species fall between the two or change with conditions. A sea turtle lives for a long time, like a K-selected species, but lays many eggs and gives no care.

### Invasive species
- **Most invasive species are r-selected.** They reproduce quickly and spread before anything can control them.
- **K-selected species are harmed most.** They have few young, so they can't replace losses quickly.
- r-selected native species are only slightly affected.`,
      blocks: [
        sort('K-selected or r-selected?', ['K-selected', 'r-selected'], [
          ['Has one calf every four or five years', 0, 'It has few offspring, far apart in time.'],
          ['Lays thousands of eggs and then leaves', 1, 'It has many offspring and gives no care.'],
          ['Can reproduce a few weeks after it is born', 1, 'It matures early.'],
          ['Cares for its young for more than ten years', 0, 'It spends a lot of energy on each offspring.'],
          ['Lives near its carrying capacity and competes for food', 0, 'High competition is typical near K.'],
          ['Quickly fills a field after a fire', 1, 'Fast growth is an advantage where competition is low.'],
        ]),
      ],
      precheck: {
        question: 'Which trait is typical of a K-selected species?',
        choices: ['Long parental care', 'Thousands of offspring', 'A very short life', 'Maturing within days'],
        answer: 0,
        explanations: [
          'Correct. It invests a lot of energy in a few offspring.',
          'Incorrect. That is typical of r-selected species.',
          'Incorrect. K-selected species usually live long.',
          'Incorrect. K-selected species mature late.',
        ],
      },
      checkpoints: [
        {
          question: 'Hunting kills the same percentage of an elephant population and a mouse population. Why do the elephants recover more slowly?',
          choices: [
            'They mature late and have few offspring',
            'They have a higher biotic potential',
            'They are generalists',
            'They have no competition',
          ],
          answer: 0,
          explanations: [
            'Correct. K-selected species replace losses slowly.',
            'Incorrect. Mice have the higher biotic potential.',
            'Incorrect. Diet and habitat aren’t what set the recovery rate here.',
            'Incorrect. K-selected species usually face high competition.',
          ],
        },
        {
          question: 'Why are most successful invasive species r-selected?',
          choices: [
            'They reproduce quickly, so their numbers grow before predators or competitors limit them',
            'They protect their young for many years',
            'They need a very stable environment',
            'They are larger than native species',
          ],
          answer: 0,
          explanations: [
            'Correct. Many offspring and early maturity let them spread fast.',
            'Incorrect. Long care is a K-selected trait.',
            'Incorrect. That describes K-selected species.',
            'Incorrect. r-selected species tend to be small.',
          ],
        },
      ],
      revisit: 'K: large, few young, much care, late, long life, high competition. r: small, many young, little care, early, short life. Biotic potential: maximum rate, ideal conditions. Invasives are mostly r and harm K most.',
    },
    {
      id: '3.3',
      ced: 'ERT-3.C',
      title: 'Survivorship Curves',
      minutes: 6,
      summary:
        'A survivorship curve follows a cohort, a group born at the same time, from birth to the oldest age. Type I: most die old. Type II: steady risk at every age. Type III: most die very young. K-selected species are usually Type I or II. r-selected species are Type III.',
      body: R`### What the graph shows
A **cohort** is a group of individuals of the **same age**. A **survivorship curve** shows how many of them are still alive at each age.

| Type | Shape | When most die | Usual strategy |
|---|---|---|---|
| **I** | Flat, then a steep drop | Old age | K-selected (elephants, humans) |
| **II** | A straight diagonal line | At any age, equally | K-selected or in between (robins) |
| **III** | A steep drop, then flat | Very young | r-selected (oysters, most insects) |

### Check the axis
The vertical axis is usually **logarithmic**: each step is 10 times the one below. A Type II curve is a straight line **only** on a log scale. It means that the same **percentage** dies in each time period.

### How to explain a curve
Connect the shape to **parental care** and **number of offspring**. Elephants protect each calf, so most survive their youth. Oysters release millions of eggs with no protection, so nearly all are eaten.

In the simulation, set the age to 10% and compare the three species.`,
      blocks: [{ type: 'sim', sim: 'survivorship-lab' }],
      precheck: {
        question: 'Which curve fits a species whose young nearly all die soon after hatching?',
        choices: ['Type III', 'Type II', 'Type I', 'A flat line'],
        answer: 0,
        explanations: [
          'Correct. It drops steeply at the start.',
          'Incorrect. That has the same risk of death at every age.',
          'Incorrect. That has high survival until old age.',
          'Incorrect. That would mean that nothing ever dies.',
        ],
      },
      checkpoints: [
        {
          question: 'Of 1,000 newborns in a cohort, 950 are alive at half of the longest life span. Which type is it?',
          choices: ['Type I', 'Type II', 'Type III', 'It can’t be known'],
          answer: 0,
          explanations: [
            'Correct. Most survive to late in life.',
            'Incorrect. On a Type II curve, far fewer would be left by then.',
            'Incorrect. Most would have died very young.',
            'Incorrect. High survival through mid-life identifies it.',
          ],
        },
        {
          question: 'A bird loses about 40% of its cohort every year, at every age. On a log scale, what does its curve look like?',
          choices: ['A straight line that slopes down', 'Flat, then a sudden drop', 'A sudden drop, then flat', 'A line that slopes up'],
          answer: 0,
          explanations: [
            'Correct. A constant percentage makes a straight line on a log scale. This is Type II.',
            'Incorrect. That is Type I.',
            'Incorrect. That is Type III.',
            'Incorrect. The number of survivors can never rise.',
          ],
        },
      ],
      revisit: 'Cohort = same age. I: die old, K. II: constant risk, straight line. III: die young, r. Explain with parental care and number of offspring.',
    },
    {
      id: '3.4–3.5',
      ced: 'ERT-3.D–F',
      title: 'Carrying Capacity, Growth and Resources',
      minutes: 9,
      summary:
        'Carrying capacity, K, is the largest population that the environment can support. With plenty of resources, growth speeds up. Near K, it slows. If a population goes past K, that is overshoot. It uses up resources, and then many die, which is dieback.',
      body: R`### Two shapes of growth
| | Exponential (J shape) | Logistic (S shape) |
|---|---|---|
| **Resources** | Abundant | Limited |
| **Growth** | Keeps speeding up | Speeds up, then slows near K |
| **Lasts** | A short time | Can last a long time |

**Carrying capacity (K)** is the largest population that an environment can support over time.

### Overshoot and dieback
1. Resources are abundant, so the population grows fast.
2. It passes K before shortages slow it down. This is **overshoot**.
3. The extra individuals use up food, water and space. This is **resource depletion**.
4. **Famine, disease and conflict** follow. Deaths rise and births fall.
5. The population crashes. This is **dieback**.

Overshoot can also **lower K**. If animals eat plants down to the roots, the land feeds fewer animals than before.

### A real example
In 1944, 29 reindeer were brought to **St. Matthew Island**, Alaska. There were no predators and there was plenty of lichen. By 1963 there were about 6,000. They had eaten most of the lichen. After a hard winter, only 42 were left.

### Read a graph like this
- Find K: the level that the population settles at or moves around.
- Find the overshoot: where the curve is **above** K.
- Describe the dieback with **numbers and units** from both axes.

Start the simulation with a delay of 0 years. Then raise the delay and watch K.`,
      blocks: [{ type: 'sim', sim: 'population-lab' }],
      precheck: {
        question: 'What does overshoot mean?',
        choices: [
          'A population is larger than its carrying capacity',
          'A population has stopped growing at K',
          'A population moves to a new habitat',
          'Hunters take too many animals',
        ],
        answer: 0,
        explanations: [
          'Correct. It is more than the resources can support over time.',
          'Incorrect. That is stable logistic growth.',
          'Incorrect. That is migration.',
          'Incorrect. That is overharvesting.',
        ],
      },
      checkpoints: [
        {
          question: 'Deer on an island grow from 50 to 900. The island can support 400. What will most likely happen next?',
          choices: [
            'Many deer will die as food runs out, and the number may fall below 400',
            'The population will stay at 900',
            'Carrying capacity will rise to 900 to match the deer',
            'The population will keep growing exponentially',
          ],
          answer: 0,
          explanations: [
            'Correct. Overshoot leads to dieback, and damaged plants can lower K.',
            'Incorrect. There isn’t enough food for 900 over time.',
            'Incorrect. K depends on resources. It doesn’t rise because there are more deer.',
            'Incorrect. The deer are already past what the island can support.',
          ],
        },
        {
          question: 'Why does a population below its carrying capacity often grow faster and faster at first?',
          choices: [
            'Resources are abundant, and more individuals can reproduce',
            'Competition is at its highest',
            'The death rate is higher than the birth rate',
            'Carrying capacity is falling',
          ],
          answer: 0,
          explanations: [
            'Correct. Each generation adds more parents.',
            'Incorrect. Competition is low when resources are abundant.',
            'Incorrect. That would make the population shrink.',
            'Incorrect. A falling K would slow growth.',
          ],
        },
      ],
      revisit: 'K = largest population supported over time. J = exponential. S = logistic. Above K = overshoot → depletion → famine, disease, conflict → dieback. Overshoot can lower K.',
    },
    {
      id: '3.6',
      ced: 'EIN-1.A',
      title: 'Age Structure Diagrams',
      minutes: 6,
      summary:
        'An age structure diagram shows how many people are in each age group. A wide base means rapid growth. Straight sides mean a stable population. A narrow base means decline.',
      body: R`### Read the shape
| Shape | What it means | Example |
|---|---|---|
| **Wide base** (pyramid) | Rapid growth, with many young people | Nigeria |
| **Straight sides** (column) | Stable or slow growth | United States |
| **Narrow base** | Decline, with few young people | Japan |

### Why the base matters most
The people at the base will be parents soon. A country with many children will keep growing for decades, **even if** each couple has fewer children. This is called **population momentum**.

### Three groups to compare
- **Before reproductive age:** 0–14
- **Reproductive age:** 15–44
- **After reproductive age:** 45 and older

If the first group is much larger than the second, expect growth. If it is smaller, expect decline.

### What it means for a country
- **Many young people:** more schools and jobs are needed, and more food and water.
- **Many old people:** more healthcare is needed, with fewer workers to pay for it.

Use the simulation to build all three shapes. Lower the birth rate, and watch the base.`,
      blocks: [{ type: 'sim', sim: 'population-pyramid' }],
      precheck: {
        question: 'A diagram is widest at the bottom and gets narrower toward the top. What does it show?',
        choices: ['A rapidly growing population', 'A shrinking population', 'A stable population', 'A population with no children'],
        answer: 0,
        explanations: [
          'Correct. There are many young people who will have children later.',
          'Incorrect. That has a narrow base.',
          'Incorrect. That has fairly straight sides.',
          'Incorrect. The wide base is the children.',
        ],
      },
      checkpoints: [
        {
          question: 'In Country A, 42% of people are under 15. In Country B, 13% are. Which claim is best supported?',
          choices: [
            'Country A will grow faster in the next few decades',
            'Country B will grow faster in the next few decades',
            'Country A has more people in total',
            'Country B has a higher birth rate',
          ],
          answer: 0,
          explanations: [
            'Correct. A larger share of its people will soon reach reproductive age.',
            'Incorrect. It has few future parents.',
            'Incorrect. Percentages don’t show total size.',
            'Incorrect. A small share of children suggests a low birth rate.',
          ],
        },
        {
          question: 'Couples in a country with a very wide base start having only two children each. What happens to the population over the next 20 years?',
          choices: [
            'It keeps growing, because many young people are becoming parents',
            'It stops growing at once',
            'It falls quickly',
            'It doubles every year',
          ],
          answer: 0,
          explanations: [
            'Correct. This is population momentum.',
            'Incorrect. The large young group still has to have its children.',
            'Incorrect. Births will still be higher than deaths for years.',
            'Incorrect. No human population grows that fast.',
          ],
        },
      ],
      revisit: 'Wide base: fast growth. Straight sides: stable. Narrow base: decline. Many children now → growth later, even with small families.',
    },
    {
      id: '3.7',
      ced: 'EIN-1.B',
      title: 'Total Fertility Rate',
      minutes: 6,
      summary:
        'Total fertility rate (TFR) is the average number of children a woman has in her lifetime. At replacement level, about 2.1, a population is relatively stable. TFR falls when women get more education, have children later and can use family planning.',
      body: R`### What it measures
**Total fertility rate (TFR)** is the average number of children that a woman has in her lifetime.

**Replacement level** is the TFR that keeps a population stable. It is about **2.1** in developed countries. Two children replace the two parents. The extra 0.1 covers children who die before they can have their own.

Where infant mortality is **higher**, replacement level is higher too.

### What changes TFR
| Factor | Effect on TFR |
|---|---|
| More **education** for girls | Falls |
| Women have a **first child later** | Falls |
| Better access to **family planning** | Falls |
| **Government policy** | Can lower it (China's former one-child policy) or raise it (payments to parents) |

**Explain the link.** For example: "Women who stay in school longer tend to marry and have their first child later, so they have fewer years in which to have children."

### Infant mortality
The **infant mortality rate** is the number of babies who die before age 1, per 1,000 births. It falls when mothers have good **healthcare and nutrition**.

When infant mortality falls, TFR usually falls later. Parents can expect their children to survive, so they choose to have fewer.`,
      precheck: {
        question: 'What does a TFR of 2.1 usually mean in a developed country?',
        choices: [
          'The population is about stable, without migration',
          'The population doubles every 2.1 years',
          '2.1% of people are born each year',
          'Families have 2.1 people',
        ],
        answer: 0,
        explanations: [
          'Correct. It is replacement level.',
          'Incorrect. TFR isn’t a doubling time.',
          'Incorrect. That would be a birth rate.',
          'Incorrect. It counts children per woman, not family size.',
        ],
      },
      checkpoints: [
        {
          question: 'A government wants to lower a TFR of 5.2. Which policy is most likely to work?',
          choices: [
            'Keep girls in school through age 18',
            'Pay families for each new child',
            'Close family planning clinics',
            'Lower the legal age of marriage',
          ],
          answer: 0,
          explanations: [
            'Correct. More education is linked to later first births and smaller families.',
            'Incorrect. That would encourage more births.',
            'Incorrect. That would make it harder to choose a smaller family.',
            'Incorrect. Earlier marriage usually leads to more children.',
          ],
        },
        {
          question: 'Why is replacement level higher in a country with high infant mortality?',
          choices: [
            'More births are needed for two children to survive to adulthood',
            'Women there live longer',
            'Fewer children die there',
            'Immigration is not allowed',
          ],
          answer: 0,
          explanations: [
            'Correct. Some of the children won’t live to have their own.',
            'Incorrect. A longer life doesn’t raise replacement level.',
            'Incorrect. High infant mortality means that more die.',
            'Incorrect. Replacement level doesn’t count migration.',
          ],
        },
      ],
      revisit: 'TFR: children per woman. Replacement: about 2.1, higher with high infant mortality. Education, later first birth and family planning lower it. Healthcare and nutrition lower infant mortality.',
    },
    {
      id: '3.8',
      ced: 'EIN-1.C',
      title: 'Human Population Dynamics',
      minutes: 10,
      summary:
        'Births and immigration add people. Deaths and emigration remove them. RNI is crude birth rate minus crude death rate, as a percent. Doubling time is 70 divided by the growth rate in percent. Limits can be density-dependent or density-independent.',
      body: R`### The math you need
**Crude birth rate (CBR)** and **crude death rate (CDR)** are per **1,000** people per year. To get a percent, divide by 10.

$$\text{RNI} = \frac{\text{CBR} - \text{CDR}}{10}$$

$$\text{doubling time} = \frac{70}{\text{growth rate in \%}}$$

` + steps({
        title: 'A country has a CBR of 24 and a CDR of 10. Find its RNI and its doubling time.',
        steps: [
          { title: 'Subtract', body: R`$24 - 10 = 14$ more people per 1,000 each year` },
          { title: 'Change to a percent', body: R`$14 \div 10 = 1.4\%$` },
          { title: 'Rule of 70', body: R`$70 \div 1.4 = 50$. Use 1.4, not 0.014.` },
        ],
        answer: 'The RNI is 1.4%, and the population doubles in about 50 years.',
      }) + R`

RNI leaves out **migration**. For the full growth rate, include it:

` + steps({
        title: 'Of 2,000,000 people: 40,000 births, 16,000 deaths, 10,000 immigrants, 4,000 emigrants. Find the growth rate.',
        steps: [
          { title: 'People added', body: R`$40{,}000 + 10{,}000 = 50{,}000$` },
          { title: 'People removed', body: R`$16{,}000 + 4{,}000 = 20{,}000$` },
          { title: 'Change', body: R`$50{,}000 - 20{,}000 = 30{,}000$` },
          { title: 'As a percent', body: R`$\frac{30{,}000}{2{,}000{,}000} \times 100 = 1.5\%$` },
        ],
        answer: '1.5% a year, so it doubles in about 47 years.',
      }) + R`

### What limits a population
| Density-**dependent** | Density-**independent** |
|---|---|
| Gets **worse** as crowding rises | Has the same effect at **any** density |
| Disease, food supply, clean water and air, territory | Storms, fires, heat waves, droughts |

### Malthus
**Thomas Malthus** argued in 1798 that population grows faster than the food supply. He predicted famine, disease and war. So far, better farming has raised food production, but Earth still has a carrying capacity.`,
      blocks: [
        sort('Does crowding change its effect?', ['Density-dependent', 'Density-independent'], [
          ['A flu virus passes from person to person', 0, 'It spreads faster when people live close together.'],
          ['A hurricane hits a coast', 1, 'The storm comes whether the area is crowded or not.'],
          ['Birds run out of nesting territory', 0, 'Space per bird falls as numbers rise.'],
          ['A heat wave kills plants across a region', 1, 'High heat acts on every plant, crowded or not.'],
          ['Each person’s share of clean water shrinks', 0, 'More people share the same supply.'],
          ['Lightning starts a forest fire', 1, 'The fire’s cause has nothing to do with population size.'],
        ]),
      ],
      precheck: {
        question: 'A population grows by 2% a year. How long until it doubles?',
        choices: ['About 35 years', 'About 50 years', 'About 140 years', 'About 3,500 years'],
        answer: 0,
        explanations: [
          'Correct. 70 ÷ 2 = 35.',
          'Incorrect. That is 100 ÷ 2. The rule uses 70.',
          'Incorrect. That multiplies 70 by 2.',
          'Incorrect. That divides by 0.02. Use the percent.',
        ],
      },
      checkpoints: [
        {
          question: 'A country has a CBR of 35 and a CDR of 7. What are its RNI and doubling time?',
          choices: ['2.8% and 25 years', '28% and 2.5 years', '4.2% and 17 years', '0.28% and 250 years'],
          answer: 0,
          explanations: [
            'Correct. (35 − 7) ÷ 10 = 2.8, and 70 ÷ 2.8 = 25.',
            'Incorrect. The rates are per 1,000, so divide by 10.',
            'Incorrect. That adds the rates. Subtract the deaths.',
            'Incorrect. That divides by 100. Divide by 10.',
          ],
        },
        {
          question: 'A country’s RNI is −0.3%, but its population is growing. What explains this?',
          choices: [
            'More people move in than move out',
            'The death rate is lower than the birth rate',
            'The doubling time is negative',
            'Emigration is higher than immigration',
          ],
          answer: 0,
          explanations: [
            'Correct. RNI leaves out migration. Net immigration can more than make up for it.',
            'Incorrect. A negative RNI means that deaths are higher than births.',
            'Incorrect. A shrinking population doesn’t have a doubling time.',
            'Incorrect. That would make the population fall even faster.',
          ],
        },
      ],
      revisit: 'RNI % = (CBR − CDR) ÷ 10. Doubling time = 70 ÷ %. Growth also counts immigration − emigration. Density-dependent: disease, food, water, territory. Independent: storm, fire, heat, drought.',
    },
    {
      id: '3.9',
      ced: 'EIN-1.D',
      title: 'Demographic Transition',
      minutes: 7,
      summary:
        'As a country industrializes, it moves from high birth and death rates to low ones. Death rates fall first, so the population grows fast in stage 2. Birth rates fall in stage 3. By stage 4 both are low.',
      body: R`### Four stages
| Stage | Birth and death rates | Population |
|---|---|---|
| **1. Preindustrial** | Both high | Small and stable |
| **2. Transitional** | Births high, deaths **fall** | Grows fast |
| **3. Industrial** | Births **fall**, deaths low | Growth slows |
| **4. Postindustrial** | Both low | Large and stable |

### Why deaths fall first
Clean water, vaccines, medicine and more food can cut deaths within a few years. Family size changes more slowly. It depends on education, jobs, city life and family planning.

The **gap** between the two lines is the growth. It is widest around the end of stage 2.

### Developing and developed countries
Compared with developed countries, developing countries have:
- **Higher infant mortality**
- **More children in the workforce**, for example on family farms

Both are reasons for larger families. Parents may need the help, and they may fear losing a child.

### On the exam
You may get a graph and be asked for the stage. Look at the birth rate first:
- **High**, with deaths falling: stage 2.
- **Falling**: stage 3.

Play the simulation once, and then stop it where the gap is widest.`,
      blocks: [{ type: 'sim', sim: 'demographic-lab' }],
      precheck: {
        question: 'Which rate falls first in the demographic transition?',
        choices: ['The death rate', 'The birth rate', 'Both at the same time', 'The immigration rate'],
        answer: 0,
        explanations: [
          'Correct. Better food, water and medicine lower deaths quickly.',
          'Incorrect. Births fall later, in stage 3.',
          'Incorrect. The delay between them is what causes rapid growth.',
          'Incorrect. The model doesn’t include migration.',
        ],
      },
      checkpoints: [
        {
          question: 'A country has a CBR of 38 and a CDR that has dropped from 35 to 15 in 30 years. Which stage is it in?',
          choices: ['Stage 2', 'Stage 1', 'Stage 3', 'Stage 4'],
          answer: 0,
          explanations: [
            'Correct. Births are still high, and deaths have fallen.',
            'Incorrect. In stage 1, both rates are high.',
            'Incorrect. In stage 3, the birth rate is falling.',
            'Incorrect. In stage 4, both rates are low.',
          ],
        },
        {
          question: 'Which change best explains why a country moves from stage 2 to stage 3?',
          choices: [
            'More girls go to secondary school, and family planning spreads',
            'Vaccines lower the death rate',
            'Families move from cities to farms',
            'Infant mortality rises',
          ],
          answer: 0,
          explanations: [
            'Correct. Both lower the birth rate, and that defines stage 3.',
            'Incorrect. That explains the move from stage 1 to stage 2.',
            'Incorrect. Industrialization moves people to cities.',
            'Incorrect. Infant mortality falls with development.',
          ],
        },
      ],
      revisit: '1: both high. 2: deaths fall, fast growth. 3: births fall. 4: both low. Developing countries: higher infant mortality, more child workers.',
    },
  ],
};

export default pack;
