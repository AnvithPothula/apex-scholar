/**
 * AP Human Geography Unit 6: Cities and Urban Land-Use Patterns and Processes — study pack.
 *
 * Written against the AP Human Geography CED (effective Fall 2020, topics 6.1–6.11, enduring understandings PSO-6, IMP-6
 * and SPS-6). No textbook in the map covers this unit, so nothing is adapted.
 *
 * Four original simulations: city-size-lab (6.4), central-place-lab (6.4), city-model-lab (6.5) and city-growth-lab (6.6,
 * 6.8). City sizes: US 2020 census, Mexico 2020 census (INEGI), Germany end of 2021, France 2022 (Insee), Australia June
 * 2024 (ABS). Megacity figures: UN World Urbanization Prospects 2025, which measures cities in a new way, so older
 * classroom numbers differ. City sizes age: check them when the UN's next revision comes out.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const graph = (spec) => '```apex-graph\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-human-geography/unit-6',
  subject: 'AP Human Geography',
  unit: 'Unit 6: Cities and Urban Land-Use Patterns and Processes',
  examWeight: '12–17% of the exam',
  intro:
    'Why cities are where they are, how big they get, and who lives where inside them. You will use the city models, ' +
    'compare ways to plan growth, and explain problems like redlining, gentrification and sprawl.',
  sections: [
    {
      id: '6.1',
      ced: 'PSO-6.A',
      title: 'Where Cities Start and Why They Grow',
      minutes: 7,
      summary:
        'Site is the land a city stands on. Situation is its location compared with other places. Transportation, migration, jobs and government policy make cities grow, first inward and then out into suburbs.',
      body: R`### Site and situation

| | It means | Examples |
|---|---|---|
| **Site** | The land itself | Fresh water, a good harbor, a hill to defend |
| **Situation** | Location compared with other places | On a trade route, near a big market |

Site often explains why a city **started**. Situation often explains why it **kept growing**. Singapore has little land and few resources, but ships between Europe and East Asia pass right by it.

### What drives urbanization
**Urbanization** is the growth of the **share** of people who live in cities. The course names these causes:

- **Transportation and communication:** railroads, cars, the internet
- **Population growth**
- **Migration**, mostly from rural areas
- **Economic development:** factories, then service jobs
- **Government policies:** where to build roads, ports and capitals

### Why cities spread out
**Suburbanization** is the move from the city to its edge. In the United States after 1945, three things worked together:

- **Cars and highways** made long trips to work possible.
- **Government-backed home loans** made new houses cheap for many white families.
- **Companies** followed their workers and customers.

### On the exam
Don't mix up **urbanization** and **urban growth**. A city can add people while the country's urban **share** stays the same.`,
      blocks: [
        sort('Site or situation?', ['Site', 'Situation'],
          ['A deep natural harbor', 'Site', 'It is a feature of the land and water at that spot.'],
          ['On the route between two oceans', 'Situation', 'It is about the connection with other places.'],
          ['A hill that is easy to defend', 'Site', 'The hill is part of the land itself.'],
          ['Two hours by train from the capital', 'Situation', 'It is about distance to another place.'],
          ['Fresh water from a river', 'Site', 'The water is right there.'],
          ['In the middle of a rich farming region', 'Situation', 'The city trades with the farms around it.']),
        timeline('Transportation that shaped U.S. cities', [1825, 'The Erie Canal links New York with the Great Lakes'], [1869, 'The first railroad across the continent is finished'], [1888, 'Richmond, Virginia, opens a citywide electric streetcar line'], [1956, 'Congress pays for the Interstate highways']),
      ],
      precheck: ask('A city grows because it lies where two major highways meet. What explains its growth?',
        ['Its situation', 'The highways connect it with other places.'],
        ['Its site', 'Site is the land itself, such as water, soil or hills.'],
        ['Its density', 'Density is people per area. It doesn’t explain why the city grew.'],
        ['Its physical geography', 'Highways are built by people, and they matter because of where they lead.']),
      checkpoints: [
        ask('A country had 10 million people in 2000, 4 million of them in cities. In 2025 it has 20 million, 8 million of them in cities. What is true?',
          ['The cities grew, but the country didn’t become more urban', 'The urban share was 40 percent both times.'],
          ['The country became twice as urban', 'The number doubled, but the share stayed the same.'],
          ['The country became more rural', 'The rural share stayed at 60 percent.'],
          ['There was no urban growth', 'Cities added 4 million people.']),
        ask('Which policy helped suburbs grow in the United States after 1945?',
          ['Government-backed loans for new single-family houses', 'They made it cheap to buy a new house at the edge, mostly for white families.'],
          ['Urban growth boundaries around most cities', 'A boundary holds growth back, and few U.S. cities have one.'],
          ['Taxes on people who drove to work', 'The government built highways and made driving easier.'],
          ['Limits on how far factories could move from downtown', 'Factories were free to move, and many did.']),
      ],
      revisit:
        'Site is the land, and situation is the connection to other places. Transportation, migration, jobs, population growth and policy drive urbanization. Urbanization is about the share of people in cities. Cars, highways and cheap loans moved Americans to the suburbs.',
    },
    {
      id: '6.2',
      ced: 'PSO-6.A',
      title: 'Megacities, Sprawl and Edge Cities',
      minutes: 8,
      summary:
        'A megacity has more than 10 million people, and a metacity more than 20 million. Most are now in the periphery and semiperiphery. In richer countries, growth moves outward and makes edge cities, exurbs and boomburbs.',
      body: R`### Very big cities

| | People |
|---|---|
| **Megacity** | More than 10 million |
| **Metacity** | More than 20 million |

In 1975, the world had 8 megacities. In 2025, the UN counted **33**, and 19 of them are in Asia. The biggest are Jakarta, Dhaka and Tokyo.

**The pattern to remember:** most of the growth is in the **periphery and semiperiphery**. Why?

- **Push:** few jobs in rural areas, small farms, droughts
- **Pull:** jobs, schools and hospitals in the city
- **Natural increase:** many young people live there and have children

The city often grows faster than its housing, water and jobs. That is why megacities and squatter settlements often appear together (Topic 6.10).

### New forms at the edge
**Sprawl** is low-density growth that spreads out over a lot of land. **Decentralization** means that jobs and stores leave the center too.

| Form | What it is |
|---|---|
| **Edge city** | Offices, malls and hotels near a highway junction, with more jobs than homes. Tysons, Virginia |
| **Boomburb** | A suburb with more than 100,000 people that keeps growing fast. Mesa, Arizona |
| **Exurb** | Homes beyond the suburbs, half rural, with a long drive to work |

### New challenges
More driving and air pollution, farmland lost, long and costly pipes and roads, and less tax money for the old center.

### Careful with numbers
The UN changed how it measures cities in 2025, and Jakarta passed Tokyo. Older class materials still say that Tokyo is the biggest. Learn the **pattern**, not the ranking.`,
      blocks: [
        sort('Which form is it?', ['Megacity', 'Edge city', 'Boomburb', 'Exurb'],
          ['Office towers and a mall where two highways cross, 15 miles from downtown', 'Edge city', 'People come here to work and shop.'],
          ['Dhaka, with tens of millions of people', 'Megacity', 'It is far above 10 million. It is a metacity too.'],
          ['A suburb that grew from 30,000 to 250,000 people in 40 years', 'Boomburb', 'It is as big as a city, but it is still a suburb.'],
          ['Large lots among farms, 50 miles from the city', 'Exurb', 'It is beyond the suburbs and partly rural.'],
          ['Cairo, the biggest city in Africa', 'Megacity', 'It has more than 10 million people.']),
      ],
      precheck: ask('Where are most of the world’s fastest-growing very large cities?',
        ['In the periphery and semiperiphery', 'Rural migrants and natural increase make cities in Asia and Africa grow fast.'],
        ['In the core', 'Core countries urbanized earlier, and most of their big cities grow slowly.'],
        ['Equally in all regions', 'Nineteen of the 33 megacities are in Asia alone.'],
        ['In countries with shrinking populations', 'Some big cities there, like Tokyo, are losing people.']),
      checkpoints: [
        ask('How is an edge city different from an older suburb?',
          ['It has many offices and stores, so people travel there to work', 'An older suburb is mostly homes.'],
          ['It has only homes', 'This describes a bedroom suburb.'],
          ['It is inside the old downtown', 'It grows at the edge, near highways.'],
          ['It has more than 10 million people', 'That is a megacity.']),
        ask('Which is a likely effect of sprawl?',
          ['More farmland is built over, and people drive farther', 'Low density uses more land and puts homes far from jobs.'],
          ['Public transportation becomes cheaper to run', 'Buses and trains need many riders close together.'],
          ['The old downtown collects more taxes', 'Homes and stores leave, so it usually collects less.'],
          ['Cities use less energy per person', 'More driving and bigger houses use more energy.']),
      ],
      revisit:
        'Megacity: over 10 million. Metacity: over 20 million. Most are in the periphery and semiperiphery, because of rural migration and natural increase. Edge cities have jobs, boomburbs are huge suburbs, and exurbs are beyond the suburbs. Sprawl costs land, fuel and money for roads and pipes.',
    },
    {
      id: '6.3',
      ced: 'PSO-6.B',
      title: 'World Cities and Globalization',
      minutes: 6,
      summary:
        'World cities are the control centers of the global economy. What counts is their power and their connections, not their size.',
      body: R`### What makes a world city
**World cities** (also called global cities) stand at the top of the world's **urban hierarchy**. New York, London and Tokyo are the usual examples. They have:

- **Command:** head offices of big companies
- **Finance:** stock exchanges and banks
- **Advanced services:** law, advertising, accounting
- **Culture and media:** news, fashion, universities
- **Politics:** embassies and international organizations

### Size isn't the point

| | Megacity | World city |
|---|---|---|
| Measured by | Population | Influence and connections |
| Example | Dhaka | London |
| Can it be both? | Yes: New York and Tokyo | |

Zurich and Singapore are far smaller than Dhaka, but they matter much more in world finance.

### How cities are linked
**Networks and linkages** connect cities to each other: flights, container ships, internet cables, money and migrants. A decision in a London bank can close a factory on another continent the same day.

That is what the course means when it says that cities **mediate** global processes. Globalization passes **through** cities.

### Think in scales
- **Global:** New York competes with London for banks.
- **National:** New York is the business center of the United States.
- **Local:** the same banks push up rents in nearby neighborhoods.`,
      blocks: [
        sort('Does this fact show a world city or only a big one?', ['World city', 'Only size'],
          ['It has one of the world’s main stock exchanges', 'World city', 'It controls flows of money.'],
          ['Its population passed 20 million', 'Only size', 'This makes it a metacity.'],
          ['Hundreds of international companies are run from there', 'World city', 'It is a center of command.'],
          ['Its airport connects it with cities on every continent', 'World city', 'Links to other cities are what counts.'],
          ['Many rural migrants arrive every day', 'Only size', 'It grows, but this doesn’t show influence over other places.']),
      ],
      precheck: ask('What makes a city a world city?',
        ['Its influence on the global economy', 'Head offices, banks and connections count.'],
        ['More than 10 million people', 'This is the definition of a megacity.'],
        ['Being the capital of its country', 'New York isn’t a capital.'],
        ['Being the oldest city in its region', 'Age doesn’t give a city power over global flows.']),
      checkpoints: [
        ask('Why is London a world city, although many cities have more people?',
          ['Its banks, companies and flights link it with the whole world', 'World cities are ranked by influence and connections.'],
          ['It has the highest population density', 'Density isn’t a measure of influence.'],
          ['It has more squatter settlements than other cities', 'This doesn’t make a city a center of global control.'],
          ['It follows the rank-size rule', 'London is much bigger than the second British city, and this isn’t the reason.']),
        ask('Which is the best example of cities “mediating” a global process?',
          ['Banks in New York decide which foreign factories get loans', 'A worldwide flow of money is directed from a city.'],
          ['A village sells its rice at a local market', 'This is a local process.'],
          ['A city paints new lines on its streets', 'This is local and has no global link.'],
          ['A farmer uses the same field every year', 'No city is involved.']),
      ],
      revisit:
        'World cities are at the top of the urban hierarchy because of finance, company head offices, services, culture and connections. New York, London and Tokyo are the standard examples. A megacity is about size. A world city is about influence.',
    },
    {
      id: '6.4a',
      ced: 'PSO-6.C',
      title: 'Rank-Size Rule, Primate Cities and Gravity',
      minutes: 9,
      summary:
        'By the rank-size rule, the second city has half the people of the first, and the third has one third. A primate city is far bigger than the second and dominates the country. The gravity model says that big and close cities interact most.',
      body: R`### Two patterns of city sizes

| | Rank-size rule | Primate city |
|---|---|---|
| Pattern | City number $n$ has $1/n$ of the biggest city's people | The first city has **more than twice** the people of the second |
| Often found in | Large countries with a mixed economy | Countries where power is in one place |
| Example | United States, Germany | Mexico, France |

### What it means for people
**Primate city.** Jobs, hospitals and universities come together in one place. Good for companies that want to be near everything. Bad for other regions, which lose their young people and get less investment.

**Rank-size.** Services are spread out, so more people live near a big city.

${steps({
  title: 'Use the rank-size rule',
  steps: [
    { title: 'Start with the biggest city', body: 'It has 12 million people.' },
    { title: 'Second city', body: R`$12 \div 2 = 6$ million` },
    { title: 'Third city', body: R`$12 \div 3 = 4$ million` },
    { title: 'Compare with the data', body: 'If the real second city has only 1.5 million, the first is 8 times as big. It is a primate city.' },
  ],
  answer: 'Divide the biggest city by the rank. Then compare.',
})}

### The gravity model
Two places interact **more** if they are **big** and **less** if they are **far apart**.

$$\text{Interaction} = \frac{P_1 \times P_2}{d^2}$$

The distance is squared, so it counts a lot. If the distance doubles, the interaction falls to **one quarter**.

**Limits:** the model ignores borders, language, politics and cheap flights. London and New York are far apart, but they interact more than the formula says.`,
      blocks: [sim('city-size-lab')],
      precheck: ask('The biggest city in a country has 9 million people. By the rank-size rule, how many does the third city have?',
        ['3 million', 'Divide 9 million by the rank, 3.'],
        ['4.5 million', 'This is the second city.'],
        ['6 million', 'You divide by the rank. You don’t subtract.'],
        ['1 million', 'This would be the ninth city.']),
      checkpoints: [
        ask('A country’s biggest city has 10 million people, and its second has 1.2 million. Which problem is likely?',
          ['Regions far from the biggest city get few services and little investment', 'It is a primate city, so jobs and services come together there.'],
          ['No city offers high-order services', 'The primate city offers them.'],
          ['The biggest city loses its people to the second', 'A primate city usually attracts people from the rest of the country.'],
          ['Cities compete as equals, so none can grow', 'The first is more than eight times as big as the second.']),
        ask('City A is 100 km from City B and 200 km from City C. B and C have the same population. What does the gravity model predict?',
          ['A interacts four times as much with B as with C', 'C is twice as far, and two squared is four.'],
          ['A interacts twice as much with B as with C', 'The distance is squared.'],
          ['A interacts equally with both', 'This would be true only at equal distances.'],
          ['A interacts more with C, because the trip is longer', 'Distance makes interaction weaker.']),
      ],
      revisit:
        'Rank-size rule: divide the biggest city by the rank. Primate city: more than twice as big as the second and dominant in politics, economy and culture. Gravity model: multiply the populations and divide by the distance squared. Big and close means a lot of interaction.',
    },
    {
      id: '6.4b',
      ced: 'PSO-6.C',
      title: 'Central Place Theory',
      minutes: 8,
      summary:
        'Christaller explained why there are many small towns and few big cities. Each service needs a number of customers, its threshold, and people travel only so far, its range. The areas that places serve form hexagons.',
      body: R`### The idea
Walter Christaller studied southern Germany in 1933. A **central place** is a town that sells goods and services to the area around it, its **hinterland** or market area.

| Term | Question it answers |
|---|---|
| **Threshold** | How many customers does the business **need** to survive? |
| **Range** | How far will people **travel** for it? |

- **Low-order** goods, like bread: low threshold, short range. You find them everywhere.
- **High-order** goods, like heart surgery: high threshold, long range. You find them only in big cities.

### The pattern
- Many small places close together
- Few big places far apart
- Big places offer everything that small ones offer, and more

That is an **urban hierarchy**: hamlet, village, town, city.

### Why hexagons?
Circles overlap or leave gaps. Hexagons cover the land completely, and they are nearly round, so nobody is much farther away than others.

### Strengths and limits
**Useful for:** where to put a new school, a store or a clinic.

**It assumes** flat land, people spread evenly, the same income everywhere and travel that is equally easy in all directions. Real places have mountains, rivers, highways and online stores. So the pattern is clearest on flat farmland, like the U.S. Midwest.`,
      blocks: [sim('central-place-lab')],
      precheck: ask('What is the threshold of a movie theater?',
        ['The smallest number of customers it needs to stay open', 'With fewer people, it loses money and closes.'],
        ['The farthest distance people will travel to it', 'This is its range.'],
        ['The number of seats it has', 'The number of seats isn’t the number of customers it needs.'],
        ['The size of the town it is in', 'Town size matters because it has to reach the threshold.']),
      checkpoints: [
        ask('A farm region loses half of its people. What does central place theory predict?',
          ['Some small towns lose stores, because the threshold isn’t reached', 'The same area now holds fewer customers.'],
          ['High-order services spread to every village', 'They need more customers, not fewer.'],
          ['The range of every service gets shorter', 'People still accept the same trips. The number of customers changes.'],
          ['Market areas become circles', 'The shape doesn’t depend on the number of people.']),
        ask('Why do real maps rarely show perfect hexagons?',
          ['Land isn’t flat, and people and roads aren’t spread evenly', 'The theory assumes the same conditions everywhere.'],
          ['People don’t care about distance', 'Distance matters a lot, above all for cheap everyday goods.'],
          ['Big cities offer fewer services than towns', 'They offer more.'],
          ['Hexagons leave gaps between market areas', 'Hexagons fit together without gaps.']),
      ],
      revisit:
        'Threshold: the customers a service needs. Range: the distance people accept. Everyday goods have a low threshold and a short range, so they are everywhere. Special goods are only in big places. Many small, few big, and hexagon-shaped market areas. The theory assumes flat land and even population.',
    },
    {
      id: '6.5a',
      ced: 'PSO-6.D',
      title: 'Bid Rent and the U.S. City Models',
      minutes: 10,
      summary:
        'Land near the center costs most, so the users who pay most get it. Four models describe U.S. cities: rings, sectors, several nuclei, and the galactic city with its beltway and edge cities.',
      body: R`### Bid-rent theory
Everyone wants to be near the center, so land there is expensive. Each user **bids** what the place is worth to them.

- **Stores and offices** need customers and workers. They pay the most for the center.
- **Apartments** share expensive land between many families.
- **Houses** need a lot of land, so they go where it is cheap.

At each distance, the **highest line** wins.

${graph({
  title: 'Who pays the most at each distance?',
  x: [0, 10], y: [0, 10], xLabel: 'miles from the center', yLabel: 'rent',
  curves: [{ expr: '9.5 - 4*t*x', label: 'stores and offices' }, { expr: '6.5 - 1.4*t*x', label: 'apartments' }, { expr: '3.8 - 0.35*t*x', label: 'houses' }],
  params: { t: { min: 0.5, max: 2, value: 1, step: 0.1, label: 'cost of travel' } },
})}

Make travel cheaper, and all the lines get flatter. Each use reaches farther out. That is **sprawl**.

This is the same logic as von Thünen's rings (Unit 5), with city uses in place of farms.

### Four models

| Model | Shape | Key idea |
|---|---|---|
| **Concentric zone** (Burgess) | Rings | Income rises with distance. New immigrants start near the center. |
| **Sector** (Hoyt) | Wedges | Zones follow railroads and main streets outward. |
| **Multiple nuclei** (Harris and Ullman) | Patches | A city has several centers. Similar uses group together. |
| **Galactic city** | Center, beltway, nodes | Highways create edge cities around the old downtown. |

### Strengths and limits
Each model fits **its own time**: Burgess before most families had a car, the galactic city after the highways. All four describe **U.S.** cities. None shows mountains, coastlines, racist housing rules or gentrification.`,
      blocks: [sim('city-model-lab', 'us')],
      precheck: ask('Why are skyscrapers in the center of a city?',
        ['Land there is so expensive that builders put many users on each lot', 'Building up spreads the cost of the land over many floors.'],
        ['The soil is always strongest there', 'Rock helps in some cities, but the price of land is the main reason.'],
        ['Land there is cheap', 'It costs the most, because everyone wants to be there.'],
        ['Houses need the center more than offices do', 'Offices pay more to be there.']),
      checkpoints: [
        ask('A city has a wedge of factories along a railroad, and expensive homes on the opposite side. Which model fits best?',
          ['The sector model', 'Hoyt’s zones follow transportation lines outward in wedges.'],
          ['The concentric-zone model', 'It would show rings and not wedges.'],
          ['The galactic city model', 'It has a beltway and edge cities.'],
          ['Central place theory', 'It explains the pattern of several towns, not the inside of one city.']),
        ask('What is a limitation of the Burgess model today?',
          ['Many people and jobs are in suburbs and edge cities, and some rich people live downtown', 'The model is from the 1920s, before highways and gentrification.'],
          ['It has no central business district', 'The CBD is its center.'],
          ['It says that rich people live downtown', 'It says that they live at the edge.'],
          ['It was made for cities in Asia', 'It was based on Chicago.']),
      ],
      revisit:
        'Bid rent: whoever gains most from a place pays most for it, so offices take the center and houses the edge. Burgess: rings. Hoyt: wedges along transportation lines. Harris and Ullman: several centers. Galactic city: a beltway with edge cities. All four come from U.S. cities of their time.',
    },
    {
      id: '6.5b',
      ced: 'PSO-6.D',
      title: 'City Models of Latin America, Asia and Africa',
      minutes: 9,
      summary:
        'Outside North America, colonial history shapes the city. Latin American cities have a rich spine and poor edges, Southeast Asian cities grew around a port, and many Sub-Saharan African cities have three centers.',
      body: R`### Three models

| Model | Look for |
|---|---|
| **Latin American** (Griffin and Ford) | A **spine** with elite homes, and **squatter settlements** at the edge |
| **Southeast Asian** (McGee) | An old **port zone** in place of a CBD |
| **Sub-Saharan African** (de Blij) | **Three** centers: colonial, traditional and market |

### Latin America
- The rich live along the spine, where water, power and police work well.
- Homes get poorer **toward the edge**. That is the opposite of Burgess.
- **Disamenity sectors** follow rivers, steep hills and highways. Few services reach them.

### Southeast Asia
- The colonial port is the focus.
- The jobs of a CBD are spread over several zones, such as the Western commercial zone and the streets of Chinese merchants. (McGee called these the "alien commercial zone".)
- **Market gardens** surround the city.

### Sub-Saharan Africa
- The colonial power built a new center **next to** the old one.
- Neighborhoods often belong to one ethnic group.
- **Informal townships** ring the city.

### What they share
- A **colonial** past that you can still see on the map
- The **poorest at the edge**, where land is empty
- Fast growth: more people come than the city can house

### And the limits
Each model puts dozens of countries into one picture. Lima isn't Buenos Aires, and Lagos isn't Nairobi. Use the model to **compare**, then name what doesn't fit.`,
      blocks: [sim('city-model-lab', 'world')],
      precheck: ask('In the Latin American city model, where do most of the poorest people live?',
        ['At the edge of the city', 'Migrants build squatter settlements on empty land there.'],
        ['Along the commercial spine', 'The elite live there.'],
        ['In the central business district', 'It has offices and a market.'],
        ['In the mall district', 'The mall is at the end of the rich spine.']),
      checkpoints: [
        ask('How does the Latin American model differ from the Burgess model?',
          ['Income falls toward the edge, except along the spine', 'In Burgess’s model, income rises toward the edge.'],
          ['It has no central business district', 'It has a CBD next to a market.'],
          ['It has no poor neighborhoods', 'It has squatter settlements and disamenity sectors.'],
          ['It is based on a port', 'This is the Southeast Asian model.']),
        ask('A city has a colonial center with straight streets, an older center with narrow streets, and an open-air market between them. Which model fits?',
          ['Sub-Saharan African', 'De Blij’s model has these three centers.'],
          ['Southeast Asian', 'It is organized around a port zone.'],
          ['Sector', 'Hoyt’s model has one CBD.'],
          ['Galactic city', 'It has edge cities on a beltway.']),
      ],
      revisit:
        'Latin America: a commercial spine with elite homes, and the poorest at the edge. Southeast Asia: an old port zone and no single business district. Sub-Saharan Africa: colonial, traditional and market centers. Colonial history explains much of all three, and each model hides big differences between cities.',
    },
    {
      id: '6.6',
      ced: 'IMP-6.A',
      title: 'Density and Land Use',
      minutes: 7,
      summary:
        'Housing density is the number of homes on each piece of land. It is usually high near the center and low at the edge. What a city builds shows its culture, its technology and the time when it was built.',
      body: R`### Three densities

| Density | Homes | Usually found |
|---|---|---|
| **Low** | Single-family houses with yards | Suburbs and exurbs |
| **Medium** | Townhouses, duplexes, small apartment buildings | Older neighborhoods near the center |
| **High** | Large apartment buildings, towers | Near the CBD and near stations |

### What buildings tell you
- **Culture:** many Americans see a house with a yard as the goal. In Hong Kong or Madrid, families of all incomes live in apartments.
- **Technology:** elevators and steel made towers possible. Cars made far-off suburbs possible.
- **Cycles of development:** a neighborhood is built, ages, loses value, and is then repaired or replaced.
- **Infilling:** new buildings go on **empty or underused** lots inside the city, such as an old parking lot.

### Why density matters

| Low density | High density |
|---|---|
| More space and privacy | Shorter trips, more buses and trains |
| More driving, more pipes and roads per home | Less land per home, but more noise and crowding |

### Read the data
If density falls steadily from the center, the city is probably **old** and grew before the car. If density is low everywhere, it probably grew **with** the car, like Phoenix.

In the simulation, build the same 30,000 homes as houses, townhouses and apartments, and compare the farmland.`,
      blocks: [sim('city-growth-lab')],
      precheck: ask('What is infilling?',
        ['Building on empty or underused lots inside the city', 'The city adds homes without spreading out.'],
        ['Building new suburbs on farmland', 'This is outward growth, or sprawl.'],
        ['Putting soil into old mines', 'The word has another meaning in urban geography.'],
        ['Moving stores from downtown to a mall', 'This is decentralization.']),
      checkpoints: [
        ask('City A has 4 homes per acre, and City B has 40. Both have 100,000 homes. What is most likely true of City A?',
          ['It covers much more land, and people there drive more', 'It needs about ten times as much land for homes.'],
          ['It has better subway service', 'Trains need many people near each station.'],
          ['It was built before the car', 'Low density everywhere is typical of the time of the car.'],
          ['It has more people in each home', 'Homes per acre says nothing about family size.']),
        ask('A parking lot near a train station becomes a building with 80 apartments. Which terms fit?',
          ['Infilling and high-density housing', 'It uses land inside the city and puts many homes on it.'],
          ['Sprawl and low-density housing', 'Nothing spreads outward here.'],
          ['Exurban growth', 'Exurbs are beyond the suburbs.'],
          ['Blockbusting', 'This is a way of scaring people into selling their homes.']),
      ],
      revisit:
        'Low density: houses in suburbs. Medium: townhouses and small buildings. High: towers near the center. Buildings reflect culture, technology and cycles of building and decay. Infilling adds homes inside the city. Low density costs land, driving and longer pipes and roads.',
    },
    {
      id: '6.7',
      ced: 'IMP-6.B',
      title: 'Infrastructure',
      minutes: 6,
      summary:
        'Infrastructure is the basic systems a city needs: roads, transit, water, power, internet, schools. Where it is and how good it is decides which neighborhoods grow. Politics decides who gets it.',
      body: R`### What counts as infrastructure
- **Transportation:** roads, bridges, buses, trains, airports
- **Utilities:** water, sewers, electricity, internet
- **Public services:** schools, hospitals, police and fire stations

### The main idea
The **location** and the **quality** of infrastructure decide where the city develops.

- A new rail station → more shops, more homes, higher rents nearby
- No sewers → sickness, few businesses, low land values
- Slow internet → fewer offices, and students who can't do homework

### Who decides?
Building costs a lot, so it is a **political** choice. Neighborhoods with money and votes usually get repairs first. In U.S. cities in the 1950s and 1960s, many highways were built straight through poor and Black neighborhoods. The people there had little power to stop them.

### It shapes society and the environment

| Choice | Effect |
|---|---|
| Wider highways | More driving, more sprawl, dirtier air |
| Fast bus lanes | Cheaper trips for people without a car |
| Old lead water pipes | Health risks, often in poor neighborhoods |

**Example:** Medellín, Colombia, built cable cars to poor hillside neighborhoods. People who used to walk down long stairs or wait for buses now reach jobs downtown much faster.

### On the exam
Link three steps: **what was built → who can now reach what → how the area changes**.`,
      blocks: [
        sort('Which kind of effect is it?', ['Economic', 'Social', 'Environmental'],
          ['Stores open around a new subway station', 'Economic', 'Businesses follow the customers.'],
          ['Fewer children get sick after clean water arrives', 'Social', 'Health is part of social development.'],
          ['Smog gets worse beside a wider highway', 'Environmental', 'More cars mean more pollution.'],
          ['A new bridge brings warehouses to the other side of the river', 'Economic', 'Goods can now move faster and cheaper.'],
          ['A bus line lets teenagers reach a better school', 'Social', 'They gain access to education.'],
          ['An old sewer spills into the river when it rains', 'Environmental', 'Dirty water harms the river.']),
      ],
      precheck: ask('A city opens a rail line to a poor district. What is the most likely effect?',
        ['Residents can reach more jobs, and land near the stations gets more valuable', 'Better access attracts people and businesses.'],
        ['Land near the stations loses its value', 'Access usually raises prices.'],
        ['The district becomes less connected', 'The line connects it better.'],
        ['The city’s density falls to zero', 'Rail lines usually attract more homes.']),
      checkpoints: [
        ask('Why do poor neighborhoods often have worse infrastructure?',
          ['They have less political influence, and the city collects less tax money there', 'Repairs are a political choice, and power isn’t shared equally.'],
          ['People there need less water and fewer roads', 'They need them as much as anyone.'],
          ['Infrastructure can only be built on expensive land', 'It can be built anywhere the city decides to pay for it.'],
          ['Infrastructure has no effect on where people live', 'It strongly affects where people and businesses go.']),
        ask('Two maps show a city’s bus lines and its unemployment rate. Unemployment is highest where there are no lines. Which conclusion is justified?',
          ['Poor access to transportation may make it harder to reach jobs', 'The maps show a link that fits this explanation, but they don’t prove it.'],
          ['The bus lines cause unemployment', 'Unemployment is low where the lines run.'],
          ['There is no relationship between the two', 'The pattern shows one.'],
          ['Everybody without a job owns a car', 'The maps say nothing about cars.']),
      ],
      revisit:
        'Infrastructure is roads, transit, water, sewers, power, internet and public services. Its place and quality shape where money and people go. Who gets it is a political choice. In an answer, say what was built, who can reach what because of it, and how the area changes.',
    },
    {
      id: '6.8',
      ced: 'IMP-6.C, IMP-6.D',
      title: 'Designing Better Cities',
      minutes: 8,
      summary:
        'Smart growth, New Urbanism, mixed use, transit-oriented development and greenbelts try to stop sprawl and make cities easier to walk in. Critics say that they raise housing costs and can push poorer people out.',
      body: R`### The ideas

| Idea | What it does |
|---|---|
| **Mixed land use** | Homes, stores and offices in the same area |
| **Walkability** | You can reach daily needs on foot |
| **Transportation-oriented development** | Dense homes and stores around a station |
| **Smart growth** | A set of policies that steer growth to land that is already built up |

### Three kinds of smart growth

| Policy | What it does |
|---|---|
| **New Urbanism** | New neighborhoods designed like old towns: small blocks, front porches, shops nearby. Seaside, Florida |
| **Greenbelt** | A ring of open land where building is limited. London |
| **Slow-growth city** | Limits on how many homes are built each year. Boulder, Colorado |

### For and against
The exam likes both sides. Learn three of each.

| Praise | Criticism |
|---|---|
| Less sprawl | **Higher housing costs** |
| Easier to walk and use transit | Possible **de facto segregation** |
| More kinds of housing, a more livable city | Loss of **historical character** |

**De facto segregation** means separation in practice, without a law. If only richer people can pay for the new neighborhood, groups end up apart.

### Why prices can rise
A greenbelt limits the land. If demand grows and the city doesn't allow denser building, prices go up. Try it: in the simulation, turn on the growth boundary and add houses until no more fit. Then switch to apartments.`,
      blocks: [
        sim('city-growth-lab'),
        sort('Praise or criticism of these designs?', ['Praise', 'Criticism'],
          ['Older people can walk to the doctor', 'Praise', 'This is better walkability.'],
          ['Teachers can’t pay the rent near the new station', 'Criticism', 'Housing costs went up.'],
          ['Farmland near the city is still farmed', 'Praise', 'There is less sprawl.'],
          ['An old market hall was replaced by new shops', 'Criticism', 'The place lost historical character.'],
          ['The area has small and large homes, to rent or buy', 'Praise', 'Housing choices are more diverse.'],
          ['Almost everyone who moved in has the same high income', 'Criticism', 'This can become de facto segregation.']),
      ],
      precheck: ask('A city allows shops on the ground floor and homes above them. What is this called?',
        ['Mixed land use', 'Homes and businesses share the same place.'],
        ['A greenbelt', 'A greenbelt is a ring of open land.'],
        ['Suburban sprawl', 'Sprawl usually separates homes from shops.'],
        ['Redlining', 'Redlining is the refusal of loans in certain neighborhoods.']),
      checkpoints: [
        ask('A greenbelt is created, and the city’s population keeps growing. Building rules inside don’t change. What is most likely?',
          ['Housing prices inside the greenbelt go up', 'More people want homes, but there is no new land and no denser building.'],
          ['Housing prices inside the greenbelt fall', 'Demand rises while supply is limited.'],
          ['The greenbelt fills with new suburbs', 'The purpose of a greenbelt is to prevent this.'],
          ['The number of people who want to live there drops to zero', 'The question says that the population keeps growing.']),
        ask('Which plan is the best example of transportation-oriented development?',
          ['Apartments, stores and offices within a short walk of a train station', 'Many people can live, work and travel without a car.'],
          ['A large mall with 5,000 parking spaces beside a highway', 'It is made for drivers.'],
          ['Houses on large lots at the edge of the city', 'This is low-density sprawl.'],
          ['A new lane on the main highway', 'It adds transportation, but no homes or stores around transit.']),
      ],
      revisit:
        'Mixed use, walkability, development around stations and smart growth try to make cities compact. New Urbanism, greenbelts and slow-growth rules are kinds of smart growth. Praise: less sprawl, better transportation, more kinds of homes. Criticism: higher costs, de facto segregation, lost character.',
    },
    {
      id: '6.9',
      ced: 'IMP-6.E',
      title: 'Urban Data',
      minutes: 5,
      summary:
        'Quantitative data are numbers, such as census counts. They show how much a place changes. Qualitative data are words and observations. They show how people feel about the change. You need both.',
      body: R`### Two kinds of data

| | Quantitative | Qualitative |
|---|---|---|
| Form | Numbers | Words, pictures, observations |
| Sources | Census, surveys | Field studies, interviews, narratives |
| Answers | **How many? How much?** | **Why? How do people feel?** |
| Example | Median rent rose 40% | "My neighbors have all moved away" |

### What each one misses
- The **census** shows that a neighborhood lost 2,000 older people. It doesn't say why they left.
- An **interview** tells you why one person left. It doesn't say if this was common.

So geographers combine them. Numbers show the pattern, and stories explain it.

### A good answer uses the data
1. **Say what the data show:** "Between 2010 and 2020, rents doubled, and the share of college graduates rose."
2. **Name the process:** "This suggests gentrification."
3. **Say what is missing:** "Interviews could show if people were pushed out."

### Watch the scale
City-wide averages hide neighborhoods. A city can get richer on average, while some districts get poorer. Ask for data at the scale of the **census tract**.`,
      blocks: [
        sort('Quantitative or qualitative?', ['Quantitative', 'Qualitative'],
          ['The census count of each district', 'Quantitative', 'It is a number.'],
          ['An interview with a store owner about new neighbors', 'Qualitative', 'It gives an opinion in words.'],
          ['The percentage of homes without running water', 'Quantitative', 'Percentages are numbers.'],
          ['A researcher’s notes from walking through the market', 'Qualitative', 'It is an observation from a field study.'],
          ['The average time to get to work', 'Quantitative', 'It is measured in minutes.'],
          ['A resident’s story about how the street used to be', 'Qualitative', 'It is a narrative.']),
      ],
      precheck: ask('You want to know how residents feel about a new stadium. Which source is best?',
        ['Interviews with people who live nearby', 'Attitudes come from qualitative data.'],
        ['The census', 'It counts people but doesn’t ask about the stadium.'],
        ['A map of the bus lines', 'It shows infrastructure, not opinions.'],
        ['The number of seats in the stadium', 'It is a number about the building.']),
      checkpoints: [
        ask('Census data show that a district’s population stayed the same, but the share of people over 65 doubled. What can you conclude?',
          ['The composition of the population changed, but not its size', 'Quantitative data can show both.'],
          ['Nothing changed in the district', 'The age structure changed a lot.'],
          ['Young people disliked the district', 'The numbers don’t give reasons. You would need interviews.'],
          ['The district grew quickly', 'The total stayed the same.']),
        ask('Why is it a problem to use only the average income of a whole city?',
          ['It can hide large differences between neighborhoods', 'A finer scale shows who gains and who loses.'],
          ['Averages are qualitative data', 'An average is a number.'],
          ['Income has nothing to do with urban geography', 'Income is one of its main topics.'],
          ['The census never collects data on cities', 'Census data on cities are widely used.']),
      ],
      revisit:
        'Quantitative: census and survey numbers that show changes in population size and composition. Qualitative: field studies and stories that show attitudes. Use numbers for the pattern and stories for the reasons. Check the scale, because averages hide neighborhoods.',
    },
    {
      id: '6.10',
      ced: 'SPS-6.A',
      title: 'Housing, Discrimination and Gentrification',
      minutes: 11,
      summary:
        'Redlining and blockbusting separated U.S. cities by race, and the effects last. Squatter settlements grow where cities can’t house newcomers. Renewal and gentrification improve places but can push people out.',
      body: R`### Housing discrimination

| Practice | What happened |
|---|---|
| **Redlining** | Banks refused loans in certain neighborhoods, mostly Black ones. Government maps from the 1930s marked them in red. |
| **Blockbusting** | Agents scared white owners into selling cheap by saying that Black families were moving in. Then they sold the homes to Black families at high prices. |

The Fair Housing Act of **1968** banned both. But families who couldn't get loans couldn't build wealth, so many of the same areas are still poorer today.

### What happens to neglected areas
- **Zones of abandonment:** empty homes and lots after jobs and people leave
- **Disamenity zones:** places with few services, near rivers, steep hills or dumps
- Poor **access to services**, fewer jobs, rising **crime**
- **Environmental injustice:** poor and minority areas get more of the pollution

### Squatter settlements
Many migrants can't pay for a home, so they build on land they don't own. Rio's **favelas** are the usual example. The key problem is **land tenure**, the legal right to the land. Without it, people can be evicted at any time, and the city often won't bring water or power.

### Responses
- **Inclusionary zoning:** builders must offer some homes at lower prices.
- **Local food movements:** community gardens and farmers' markets, often in **food deserts**, where fresh food is hard to get.
- **Urban renewal:** the government clears and rebuilds an area.

### Gentrification
Richer people move into a poorer area and fix it up.

| Gains | Losses |
|---|---|
| Repaired buildings, more shops | Rents and taxes rise |
| More tax money, often less crime | Longtime residents are **displaced** |
| | Local stores and culture disappear |

### Fragmented government
A city, its county, the state and many suburbs share the power. Smog and traffic cross all their borders, but no single one can fix them.`,
      blocks: [
        sort('Which term fits?', ['Redlining', 'Blockbusting', 'Gentrification', 'Inclusionary zoning'],
          ['A bank refuses all loans on one side of the tracks', 'Redlining', 'The whole area is refused, whoever asks.'],
          ['“Sell now, before prices fall! New people are moving in.”', 'Blockbusting', 'The agent uses fear about race to make owners sell cheap.'],
          ['A tower must rent 15 percent of its apartments below the market price', 'Inclusionary zoning', 'The rule makes builders include cheaper homes.'],
          ['A coffee bar and high rents replace a family grocery', 'Gentrification', 'Richer newcomers change the stores and the prices.'],
          ['A 1930s map marks a Black neighborhood as too risky for loans', 'Redlining', 'The red color on these maps gave the practice its name.']),
        cards(
          ['Land tenure', 'The legal right to use or own land'],
          ['Environmental injustice', 'Poor or minority groups carry more of the pollution'],
          ['Zone of abandonment', 'An area that people and businesses have left'],
          ['Food desert', 'An area where fresh, affordable food is hard to get'],
          ['Displacement', 'Residents have to leave because they can’t pay anymore'],
          ['Fragmented government', 'Many city, county and state bodies share the power'],
        ),
      ],
      precheck: ask('What is redlining?',
        ['Refusing loans to people because of the neighborhood', 'It hit mostly Black neighborhoods and kept families from buying homes.'],
        ['Scaring owners into selling their homes', 'This is blockbusting.'],
        ['Drawing a limit around a growing city', 'This is a growth boundary.'],
        ['Fixing up old houses in a poor area', 'This is part of gentrification.']),
      checkpoints: [
        ask('Which is a negative effect of gentrification?',
          ['Longtime renters have to move because rents rise', 'This is displacement.'],
          ['Old buildings are repaired', 'This is usually seen as a gain.'],
          ['The city collects more taxes', 'This is a gain for the city.'],
          ['Banks stop giving loans in the area', 'Investment comes in. Refusing loans is redlining.']),
        ask('Why does legal land tenure matter for people in squatter settlements?',
          ['With it, they can’t be evicted so easily, and they have a reason to improve their homes', 'It also makes it easier to get services and loans.'],
          ['It makes the settlement illegal', 'It does the opposite.'],
          ['It moves everyone to the CBD', 'People stay where they are.'],
          ['It stops all migration to the city', 'Migrants come for jobs, with or without land titles.']),
      ],
      revisit:
        'Redlining: no loans for certain areas. Blockbusting: fear makes owners sell. Both were banned in 1968, but the effects last. Squatter settlements lack land tenure and services. Gentrification brings repairs and taxes, but it displaces people. Inclusionary zoning asks builders for cheaper homes. Split-up governments make problems harder to solve.',
    },
    {
      id: '6.11',
      ced: 'SPS-6.B',
      title: 'Making Cities Sustainable',
      minutes: 7,
      summary:
        'Cities use far more land and energy than they cover. Regional planning, growth boundaries, farmland protection and the cleanup of brownfields can help. Each one solves some problems and leaves others.',
      body: R`### The challenges
- **Sprawl:** farmland lost, more driving
- **Sanitation:** sewage and trash, above all in fast-growing cities
- **Air and water quality**
- **Climate change:** heat, floods, rising seas
- **Energy use**
- **Ecological footprint:** all the land and water needed to feed, supply and clean up after a city. It is many times bigger than the city itself.

### The responses

| Response | How it helps | Weak point |
|---|---|---|
| **Regional planning** | Cities and suburbs decide together about roads, water and growth | Each government protects its own interests |
| **Growth boundary** | Limits building outside a line | Prices can rise inside |
| **Farmland protection** | Pays or lets farmers keep their land as farms | Costs money, and homes may jump farther out |
| **Brownfield cleanup** | Reuses old industrial land inside the city | Expensive, and it can start gentrification |

### Two terms to know
A **brownfield** is an old factory or gas station site that is, or may be, polluted. **Remediation** means cleaning it up. **Redevelopment** means building something new on it.

An **urban growth boundary** is a line on the map. Dense building is allowed inside but not outside. Portland, Oregon, has had one since the late 1970s, and it has been expanded many times, mostly by small amounts.

### How effective is it?
The exam asks you to **judge**. Use this pattern:

**It works because** … **but it is limited because** …

“A growth boundary protects farmland because it stops dense building outside the line. But it is limited, because people may move to towns beyond the farmland and drive even farther.”`,
      blocks: [
        sort('Which response fits the problem?', ['Growth boundary', 'Brownfield cleanup', 'Regional planning', 'Farmland protection'],
          ['An empty, polluted steel mill stands near downtown', 'Brownfield cleanup', 'Cleaning it up lets the city reuse the land.'],
          ['Twelve suburbs each plan their own bus system', 'Regional planning', 'One plan for the whole region would connect them.'],
          ['New suburbs spread in every direction from the city', 'Growth boundary', 'A line stops dense building outside.'],
          ['A farmer near the city would like to keep farming but needs money', 'Farmland protection', 'The program can pay the farmer to keep the land as a farm.'],
          ['A closed gas station has oil in its soil', 'Brownfield cleanup', 'The soil has to be cleaned before anyone builds.']),
      ],
      precheck: ask('What is a brownfield?',
        ['An old industrial site that may be polluted', 'It has to be checked and cleaned before it is used again.'],
        ['Farmland that hasn’t been planted', 'The word is about old industrial or commercial land.'],
        ['A ring of open land around a city', 'This is a greenbelt.'],
        ['A dry lawn in a suburb', 'The name has nothing to do with lawns.']),
      checkpoints: [
        ask('Why do problems like smog need regional planning?',
          ['They cross the borders of many cities and suburbs', 'One city alone can’t control the traffic of its neighbors.'],
          ['Only one city in each region has cars', 'Traffic comes from the whole region.'],
          ['Regional plans make pollution legal', 'They try to reduce it.'],
          ['Smog affects only rural areas', 'It is mainly a city problem, and the wind carries it.']),
        ask('Which statement best judges an urban growth boundary?',
          ['It can save farmland, but it may raise housing prices if the city doesn’t build denser', 'It names a benefit, a cost and the reason.'],
          ['It is always a success, because all sprawl stops', 'Growth can jump to towns beyond the line.'],
          ['It never works, because cities can’t draw lines', 'Portland has used one for decades.'],
          ['It works because it lowers the number of people who are born', 'It controls land use, not births.']),
      ],
      revisit:
        'Challenges: sprawl, sanitation, air and water, climate, energy and a large ecological footprint. Responses: regional planning, growth boundaries, farmland protection and the cleanup of brownfields. To judge a response, say why it works and then what limits it.',
    },
  ],
};

export default pack;
