/**
 * AP World History: Modern Unit 9: Globalization (c. 1900 to the present) — study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 9.1–9.9; KC-6.1, 6.3.I.D–E, 6.3.II, 6.3.III and 6.3.IV). The CED's
 * illustrative examples are the evidence. The CED lists a "U.S. Civil Rights
 * Act of 1965"; the pack gives the real pair, the Civil Rights Act (1964) and
 * the Voting Rights Act (1965).
 *
 * Three Apex simulations: lifespan-lab (UN children per woman and life
 * expectancy, 1950–2023), carbon-share-lab (Global Carbon Project, 1900–2024)
 * and factory-lab (a cost model with made-up prices). The transport and phone
 * costs in 9.1 are the OECD's, by way of Our World in Data. The leaflet in 9.7
 * and the two arguments in 9.8 were written for this pack and say so. The
 * textbook map lists no intelligent textbook for this unit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });

const pack = {
  slug: 'ap-world-history-modern/unit-9',
  subject: 'AP World History: Modern',
  unit: 'Unit 9: Globalization',
  examWeight: '8–10% of the exam',
  intro:
    'Since 1900, new technology has moved people, goods, diseases and ideas around the world faster than ever. ' +
    'This unit asks who gained, who lost, and how people pushed back.',
  sections: [
    {
      id: '9.1',
      ced: 'KC-6.1.I.A–D, KC-6.1.III.B',
      title: 'Advances in Technology and Exchange After 1900',
      minutes: 8,
      summary:
        'New ways to communicate and travel shrank distance. New energy raised production, the Green Revolution fed more people, medicine lengthened lives, and birth control gave women more control over how many children they had.',
      body: String.raw`### Distance shrinks
| Technology | What it changed |
|---|---|
| **Radio** | News and music reached people who couldn't read |
| **Cell phones and the internet** | Messages cross the world in seconds |
| **Air travel** | A trip across an ocean takes hours, not days |
| **Shipping containers** (from 1956) | One crane moves a whole steel box from ship to truck |

Suppose each of these cost \$100 in 1930. Here is what it cost later, after inflation:

| | 1930 | 1950 | 1990 |
|---|---|---|---|
| **Shipping by sea** | \$100 | \$57 | \$25 |
| **Flying** | \$100 | \$44 | \$16 |
| **A phone call abroad** | \$100 | \$22 | \$1 |

### More energy
**Petroleum** and **nuclear power** raised productivity. Oil runs cars, ships, planes and farm machines, and it is used to make plastic. The first nuclear plant to feed a power grid opened in the Soviet Union in 1954.

### More food
In the **Green Revolution**, scientists bred wheat and rice that gave far more grain. **Norman Borlaug** worked on wheat in Mexico, and the seeds then spread to India and Pakistan.

- **Gain:** India's grain harvest per hectare is almost four times what it was in 1961.
- **Cost:** the new seeds needed fertilizer, pesticide and water. Farmers with money gained first.

Later, scientists also changed the **genes** of some crops directly.

### Longer lives, smaller families
- **Vaccines** prevent diseases such as polio and measles. **Smallpox** was wiped out by 1980.
- **Antibiotics** such as penicillin cure infections that once killed.
- **Birth control**, including the pill (1960), gave women more control over fertility. Around the world, women had about 5 children on average in 1950 and 2.3 in 2023.`,
      blocks: [
        sort('Which change does it show?', ['Less distance', 'More food or energy', 'Health and family'],
          ['A farmer in India plants a new kind of wheat.', 'More food or energy', 'This is the Green Revolution.'],
          ['A crane lifts a steel box from a ship onto a truck.', 'Less distance', 'Containers made shipping cheap and quick.'],
          ['A doctor treats an infected cut with penicillin.', 'Health and family', 'Antibiotics saved many lives.'],
          ['A worker abroad calls home on a cell phone.', 'Less distance', 'Cheap calls keep families in touch.'],
          ['A married couple decides to have two children.', 'Health and family', 'Birth control made this easier to choose.'],
          ['A nuclear plant sends power to a city.', 'More food or energy', 'Nuclear power raised the supply of electricity.']),
        timeline('Technology in the last century',
          [1928, 'Fleming notices that a mold kills bacteria.'],
          [1954, 'A nuclear plant feeds a power grid for the first time.'],
          [1956, 'The first modern container ship sails.'],
          [1960, 'American doctors can prescribe the birth control pill.'],
          [1980, 'Smallpox is declared gone.'],
          [1995, 'eBay opens for online shoppers.']),
      ],
      precheck: ask('Why did shipping containers matter so much for world trade?',
        ['They cut the time and cost of loading ships', 'Goods no longer had to be moved by hand, piece by piece.'],
        ['They let ships sail without any fuel', 'The ships still burn fuel.'],
        ['They kept foreign goods out of most ports', 'They made foreign goods cheaper.'],
        ['They were used only to carry soldiers in wartime', 'They carry everyday goods.']),
      checkpoints: [
        ask('Which is the best evidence that the Green Revolution had costs as well as benefits?',
          ['New seeds needed fertilizer and water that poor farmers couldn’t always buy', 'Richer farmers gained first, and water supplies suffered.'],
          ['Harvests of wheat rose quickly in India, Pakistan and Mexico', 'This is a benefit.'],
          ['Scientists took part in the work, and one of them won a Nobel Prize', 'This isn’t a cost.'],
          ['Countries that used the new seeds went back to hunting for food', 'This did not happen.']),
        ask('How did better birth control affect societies after 1960?',
          ['Fertility fell, and more women could plan school and work', 'Women had more control over when to have children.'],
          ['Fertility rose in almost every country of the world', 'It fell in most of them.'],
          ['Women lost the right to work outside of the home', 'More women took paid jobs.'],
          ['Life expectancy fell because families were smaller', 'It rose over the same years.']),
      ],
      revisit:
        'Distance: radio, internet, planes, containers. Energy: oil and nuclear. Food: Green Revolution. Health: vaccines and antibiotics. Birth control: lower fertility.',
    },
    {
      id: '9.2',
      ced: 'KC-6.1.III, KC-6.1.III.A',
      title: 'Technological Advances and Limitations After 1900: Disease',
      minutes: 7,
      summary:
        'Medicine didn’t end disease. Diseases of poverty continued, new epidemics caused social disruption, and longer lives made heart disease and Alzheimer’s more common.',
      body: String.raw`### Three groups of disease
| Group | Examples | Why it continues |
|---|---|---|
| **Diseases of poverty** | **Malaria, tuberculosis, cholera** | Poor housing, dirty water, too few clinics |
| **New epidemics** | **1918 influenza, HIV/AIDS, Ebola** | A new germ spreads along busy routes |
| **Diseases of long life** | **Heart disease, Alzheimer's** | More people live long enough to get them |

Notice the limit of technology. Malaria can be treated, and still about 600,000 people died of it in 2024, most of them in Africa.

### Epidemics disrupt societies
- **1918 influenza:** troopships and trains spread it at the end of World War I. It infected about 500 million people. Most estimates of the dead run from 17 to 50 million.
- **HIV/AIDS:** recognized in 1981. It killed many adults of working age and left millions of orphans, especially in southern Africa.
- **Ebola:** an outbreak in **West Africa** from 2013 to 2016 killed more than 11,000 people and closed schools and borders.

### Epidemics also push science forward
The AIDS crisis led to drugs that let people with HIV live long lives. Activists helped, by demanding faster research and lower prices. Ebola led to a vaccine.

### Try it
Start with **South Africa** and press play. Watch what happens after 1990. Then compare **Iran** and **Nigeria**.`,
      blocks: [
        { type: 'sim', sim: 'lifespan-lab' },
        sort('Which group does it belong to?', ['Disease of poverty', 'New epidemic', 'Disease of long life'],
          ['Cholera spreads where drinking water isn’t clean.', 'Disease of poverty', 'Clean water prevents it.'],
          ['Many people in their eighties have Alzheimer’s.', 'Disease of long life', 'It is rare in the young.'],
          ['A new flu travels with soldiers in 1918.', 'New epidemic', 'It reached most of the world.'],
          ['Tuberculosis spreads in crowded housing.', 'Disease of poverty', 'Crowding and poor food help it spread.'],
          ['Ebola closes schools in West Africa.', 'New epidemic', 'The outbreak disrupted daily life.'],
          ['Heart disease is a leading cause of death in rich countries.', 'Disease of long life', 'It is more common as people grow older.']),
      ],
      precheck: ask('Why did Alzheimer’s and heart disease become more common after 1900?',
        ['More people lived long enough to develop them', 'Fewer people died young from infections.'],
        ['Trade ships carried them from port to port', 'They don’t spread from person to person.'],
        ['Vaccines against smallpox caused both of them', 'They did not.'],
        ['People in 1900 already lived longer than people do today', 'Lives are much longer now.']),
      checkpoints: [
        ask('Which statement best explains why malaria still kills many people?',
          ['Treatment exists, but poor communities can’t always get it', 'It is a disease that continues with poverty.'],
          ['No scientist has ever studied how it spreads', 'Mosquitoes were shown to spread it in the 1890s.'],
          ['It appeared for the first time in the 1980s', 'It is an ancient disease.'],
          ['It mostly affects the oldest people in rich countries', 'Most deaths are of young children in Africa.']),
        ask('How do the 1918 influenza and HIV/AIDS support the same argument?',
          ['Both disrupted societies and pushed medicine forward', 'This is the pattern that the course asks you to know.'],
          ['Both were ended within a few weeks by antibiotics', 'Antibiotics don’t work on viruses.'],
          ['Both stayed inside a single country', 'Both spread around the world.'],
          ['Both show that technology ended the spread of disease', 'They show its limits.']),
      ],
      revisit:
        'Poverty: malaria, TB, cholera. Epidemics: 1918 flu, HIV/AIDS, Ebola, which disrupted societies and spurred research. Long life: heart disease, Alzheimer’s.',
    },
    {
      id: '9.3',
      ced: 'KC-6.1.II.A–B',
      title: 'Technological Advances: Debates About the Environment After 1900',
      minutes: 8,
      summary:
        'As human activity grew, it led to deforestation, desertification, worse air and heavy use of fresh water, and people competed for these resources. Greenhouse gases led to debates about climate change.',
      body: String.raw`### Five kinds of damage
| Problem | Example |
|---|---|
| **Deforestation** | Ranches and farms replace rainforest in Brazil |
| **Desertification** | Dry, overused land spreads in the **Sahel**, south of the Sahara |
| **Declining air quality** | London's smog of 1952 killed at least 4,000 people |
| **Use of fresh water** | The Soviet Union sent rivers to its cotton fields, and the **Aral Sea** shrank to a tenth of its size by 2007 |
| **Competition for resources** | States and companies compete for oil, water and minerals |

### Climate change
Burning coal, oil and gas releases **greenhouse gases**, which trap heat. Carbon dioxide in the air rose from about 280 parts per million before factories to 427 in 2025.

Scientists agree that human activity is the main cause of recent warming. The debate in politics has two parts:

- **The cause:** some companies and politicians denied or doubted the science, often to protect an industry.
- **The solution:** states disagree about who should cut first, and who should pay.

### States try to act together
| Year | Agreement | Result |
|---|---|---|
| **1987** | **Montreal Protocol** on the ozone layer | Success. Every state in the UN joined |
| **1997** | **Kyoto Protocol** on greenhouse gases | Only richer states had targets. The U.S. never ratified it |
| **2015** | **Paris Agreement** on climate | Nearly every state set its own target |

### Try it
Count carbon in three ways: one year, per person, and all years so far. See how the answer to "who is responsible?" changes with the way you count, and with the year.`,
      blocks: [
        { type: 'sim', sim: 'carbon-share-lab' },
        sort('Who would say it at a climate meeting?', ['An older industrial state', 'A fast-growing developing state'],
          ['You polluted for 150 years before we built factories.', 'A fast-growing developing state', 'It points to the running total.'],
          ['Your emissions are now larger than ours, so you must cut too.', 'An older industrial state', 'It points to this year’s numbers.'],
          ['Each of our people uses far less than one of yours.', 'A fast-growing developing state', 'It points to emissions per person.'],
          ['Our emissions have been falling since 1990.', 'An older industrial state', 'This is true of the European Union.'],
          ['Pay for clean energy if you want us to leave coal in the ground.', 'A fast-growing developing state', 'It asks richer states for money.'],
          ['Our workers will suffer if only we have to obey the rules.', 'An older industrial state', 'American critics of Kyoto said this.']),
      ],
      precheck: ask('What is desertification?',
        ['Dry land loses its plants and soil and becomes desert', 'Drought and overuse both cause it.'],
        ['Deserts are planted with trees and become farms', 'This is the opposite.'],
        ['People leave the desert to work in cities', 'This is migration.'],
        ['Sand is taken from deserts to make concrete', 'This is mining.']),
      checkpoints: [
        ask('What does the Aral Sea show about economic development in the 20th century?',
          ['A plan to raise farm output could destroy a source of water', 'Rivers were used for cotton, and the lake dried up.'],
          ['Only capitalist states damaged their environment', 'This happened in the Soviet Union.'],
          ['Natural drought was the only cause of damage', 'People moved the rivers.'],
          ['Seas always recover within a few years', 'Most of this one is still gone.']),
        ask('Why do states disagree about who should cut greenhouse gases first?',
          ['Some emitted the most in the past, and others emit the most today', 'Each points to the measure that helps its case.'],
          ['Every state has emitted the same amount since the year 1750', 'The amounts are very different.'],
          ['No state measures the gases that it releases', 'Records go back a long way.'],
          ['Greenhouse gases stay above the country that made them', 'They mix through the whole atmosphere.']),
      ],
      revisit:
        'Deforestation, desertification, air, water, competition. Greenhouse gases lead to debates about cause and responsibility. Montreal worked; Kyoto and Paris are harder.',
    },
    {
      id: '9.4',
      ced: 'KC-6.3.I.D–E, KC-6.3.II.B',
      title: 'Economics in the Global Age',
      minutes: 9,
      summary:
        'Near the end of the 20th century, many governments moved toward free markets. Some regions built knowledge economies while manufacturing moved to Asia and Latin America, and new institutions and companies tied it all together.',
      body: String.raw`### Governments turn to free markets
**Economic liberalization** means fewer rules, lower taxes and tariffs, and selling off state companies.

| Leader | Country | What changed |
|---|---|---|
| **Augusto Pinochet** | Chile, 1973–1990 | A dictator let free-market economists sell state companies and cut spending |
| **Deng Xiaoping** | China, from 1978 | Farmers and firms could sell for profit. Special zones welcomed foreign companies. The party kept political control |
| **Margaret Thatcher** | Britain, 1979–1990 | Sold state companies such as British Telecom, and defeated a long miners' strike |
| **Ronald Reagan** | United States, 1981–1989 | Cut taxes and business rules |

Two of the four were **not** democracies. Free markets and political freedom don't always arrive together. The end of the Cold War sped up the change, because the Soviet model had failed.

### Who makes what
- **Knowledge economies** design, program and research: **Finland, Japan, the United States**.
- **Manufacturing** moved to places with lower wages: **Vietnam** and **Bangladesh** in Asia, **Mexico** and **Honduras** in Latin America.

This created jobs, many of them for women, and it also created danger. In 2013 the **Rana Plaza** building in Bangladesh collapsed and killed 1,134 people. Most were garment workers.

### The links
| Kind | Examples |
|---|---|
| **Global rules** | **World Trade Organization** (1995) |
| **Regional trade** | **NAFTA** (1994): U.S., Canada, Mexico. **ASEAN** (1967): Southeast Asia |
| **Multinational corporations** | **Nestlé** (Switzerland), **Nissan** (Japan), **Mahindra & Mahindra** (India) |

### Try it
A company wants the cheapest jeans. Press the four buttons in order and watch the factory move.`,
      blocks: [
        { type: 'sim', sim: 'factory-lab' },
        sort('Who did it?', ['Deng', 'Thatcher', 'Pinochet'],
          ['Sold British Telecom to private owners', 'Thatcher', 'This is privatization.'],
          ['Let farm families sell extra crops for profit', 'Deng', 'It ended the communes.'],
          ['Took power in a military coup in 1973', 'Pinochet', 'He overthrew Salvador Allende.'],
          ['Opened a special economic zone in Shenzhen', 'Deng', 'Foreign companies could build factories there.'],
          ['Closed coal mines after a year-long strike', 'Thatcher', 'The miners’ union lost.'],
          ['Hired economists trained in Chicago', 'Pinochet', 'They were called the Chicago Boys.']),
      ],
      precheck: ask('What is a knowledge economy?',
        ['One that earns most from research, technology and services', 'Finland, Japan and the U.S. are examples.'],
        ['One in which the state plans every factory and farm', 'This is a command economy.'],
        ['One in which most people grow their own food', 'This is subsistence farming.'],
        ['One that sells mostly oil, metals and other raw materials', 'This is a resource economy.']),
      checkpoints: [
        ask('What did Deng’s China and Pinochet’s Chile have in common?',
          ['Both opened markets without allowing political democracy', 'Economic and political freedom can come apart.'],
          ['Both joined the Soviet Union’s military alliance', 'Neither did.'],
          ['Both replaced private business with communes', 'Both moved the other way.'],
          ['Both held free elections before they changed the economy', 'Neither did.']),
        ask('Which change best explains why clothing factories moved from the U.S. to Mexico and Asia?',
          ['Cheaper shipping and lower tariffs let companies use low wages abroad', 'All three together made the move pay.'],
          ['American shoppers stopped buying clothes made of cotton', 'They bought more clothes.'],
          ['The World Trade Organization banned factories in rich countries', 'It has no such rule.'],
          ['Wages in Mexico and Asia were higher than in the United States', 'They were lower.']),
      ],
      revisit:
        'Liberalization: Reagan, Thatcher, Deng, Pinochet. Knowledge economies: Finland, Japan, U.S. Factories: Vietnam, Bangladesh, Mexico, Honduras. Links: WTO, NAFTA, ASEAN, multinationals.',
    },
    {
      id: '9.5',
      ced: 'KC-6.3.II.C, KC-6.3.III.i–ii',
      title: 'Calls for Reform and Responses After 1900',
      minutes: 9,
      summary:
        'People used the language of human rights to challenge old ideas about race, class, gender and religion. In much of the world, education, politics and jobs opened to more people, and movements protested unequal effects of global trade.',
      body: String.raw`### Rights as an argument
In 1948 the UN adopted the **Universal Declaration of Human Rights**. It isn't a law with police behind it. Its power is that anyone can quote it against their own government.

Later agreements protected **refugees** (1951), **women** (1979) and **children** (1989).

| Movement | Old idea it challenged |
|---|---|
| **Global feminism** | Men should hold power at home and in public |
| **Negritude** | African cultures are inferior. Writers such as **Aimé Césaire** and **Léopold Senghor** answered with pride |
| **Liberation theology** | The Church should stay out of politics. Priests in Latin America said it must stand with the poor |

### Doors open
- **Voting:** women gained the vote in the United States (1920), Brazil (1932), Turkey (1934), Japan (1945), India (1947) and Morocco (1963).
- **Education:** more women learned to read, and more went to college. In many countries most students are now women.
- **Race:** the U.S. passed the **Civil Rights Act** (1964) and the **Voting Rights Act** (1965). **Apartheid** ended in South Africa, and everyone could vote there in 1994.
- **Caste:** India's constitution **reserves** some university places, government jobs and seats in parliament for groups that suffered under caste.

### Protest against unequal effects of trade
| Group | What it does |
|---|---|
| **Greenpeace** (1971) | Protests against whaling, nuclear tests and pollution |
| **Green Belt Movement** (Kenya, 1977) | **Wangari Maathai** paid women to plant trees. She won the Nobel Peace Prize in 2004 |
| **World Fair Trade Organization** (1989) | Supports fair prices for small producers |

The Green Belt Movement is strong essay evidence because it joins **three** themes: women, poverty and the environment.`,
      blocks: [
        sort('Which kind of reform is it?', ['Rights and ideas', 'Access for more people', 'Fair trade and environment'],
          ['Césaire writes poems that honor African culture.', 'Rights and ideas', 'This is Negritude.'],
          ['India sets aside university places for lower castes.', 'Access for more people', 'This is the reservation system.'],
          ['Women in Kenya plant trees and earn some money.', 'Fair trade and environment', 'This is the Green Belt Movement.'],
          ['South Africans of every race vote in 1994.', 'Access for more people', 'Apartheid was over.'],
          ['Priests in Latin America say that God sides with the poor.', 'Rights and ideas', 'This is liberation theology.'],
          ['Shoppers pay more so that small coffee farmers earn enough.', 'Fair trade and environment', 'This is fair trade.']),
        timeline('Votes for women',
          [1920, 'Women gain the vote in the United States.'],
          [1932, 'Women gain the vote in Brazil.'],
          [1934, 'Women gain the vote in Turkey.'],
          [1945, 'Women gain the vote in Japan.'],
          [1947, 'Women gain the vote in India.'],
          [1963, 'Women gain the vote in Morocco.']),
      ],
      precheck: ask('Why was the Universal Declaration of Human Rights important?',
        ['It gave people everywhere shared words to demand better treatment', 'Movements quoted it against their own governments.'],
        ['It created a world police force that arrests bad rulers', 'It has no such power.'],
        ['It gave each colony its independence on the same day', 'Independence came later and one by one.'],
        ['It listed rights that belong only to citizens of rich states', 'It says that they belong to everyone.']),
      checkpoints: [
        ask('How did liberation theology challenge older ideas about religion?',
          ['It said the Church should act against poverty and injustice', 'Many Latin American priests worked with the poor.'],
          ['It said that Latin Americans should give up Christianity', 'It came from inside the Catholic Church.'],
          ['It said that rich landowners were chosen by God to rule', 'It criticized them.'],
          ['It said that priests should never speak about society', 'This is what it rejected.']),
        ask('What do India’s reserved places and the U.S. Voting Rights Act have in common?',
          ['Both used law to open politics or education to excluded groups', 'This is a response to calls for reform.'],
          ['Both were ordered by the World Trade Organization', 'They were national laws.'],
          ['Both took rights away from groups that had just won them', 'They added access.'],
          ['Both ended all inequality within a few years', 'Inequality continued.']),
      ],
      revisit:
        'UDHR 1948. Feminism, Negritude, liberation theology. Votes for women, end of apartheid, caste reservation. Greenpeace, Green Belt Movement, fair trade.',
    },
    {
      id: '9.6',
      ced: 'KC-6.3.IV.i–iii',
      title: 'Globalized Culture After 1900',
      minutes: 6,
      summary:
        'Arts, entertainment and popular culture came to reflect a globalized society. Consumer culture crossed borders, and so did music, film, television, sports, social media and brands.',
      body: String.raw`### Culture that crosses borders
| Kind | Examples |
|---|---|
| **Music** | **Reggae** grew in Jamaica in the late 1960s and spread around the world |
| **Film** | **Bollywood**, the Hindi film industry of Mumbai, has fans across Asia, Africa and the Middle East |
| **Television and radio** | The **BBC** has broadcast to other countries since 1932 |
| **Social media** | **Facebook** and **Twitter** (now X) |
| **Sports** | The **World Cup** (since 1930) and the **Olympics** |

### Culture you can buy
- **Online commerce:** **eBay** (United States, 1995) and **Alibaba** (China, 1999).
- **Global brands:** **Toyota** (Japan) and **Coca-Cola** (United States).

### It flows in more than one direction
A common mistake is to write that globalization means "everyone became American." Look at the list again. Jamaica, India, Japan and China all sent culture out.

People also **change** what they receive. McDonald's in India sells food without beef. Reggae itself mixed Jamaican styles with American rhythm and blues.

### Turn an example into evidence
${steps({
  title: 'From example to evidence: reggae',
  steps: [
    { title: 'Example only', body: 'Reggae is a kind of music from Jamaica.' },
    { title: 'Add the global link', body: 'Radio, records and migration carried reggae from Jamaica to Britain, Africa and Japan.' },
    { title: 'Add the meaning', body: 'Its songs about poverty and oppression spoke to people in newly independent African states.' },
    { title: 'Answer the question', body: 'Reggae shows that culture also moved **out** of a small, former colony, and not only from rich states to poor ones.' },
  ],
})}`,
      blocks: [
        sort('Where did it start?', ['Asia', 'Europe', 'The Americas'],
          ['Alibaba', 'Asia', 'It started in Hangzhou, China.'],
          ['The BBC', 'Europe', 'It is British.'],
          ['Reggae', 'The Americas', 'It started in Jamaica.'],
          ['Toyota', 'Asia', 'It is Japanese.'],
          ['eBay', 'The Americas', 'It started in California.'],
          ['Bollywood', 'Asia', 'It started in Mumbai, India.']),
      ],
      precheck: ask('Which example best shows culture moving from a former colony to the rest of the world?',
        ['Reggae from Jamaica', 'Jamaica was a British colony until 1962.'],
        ['Coca-Cola from the United States', 'It spread from a rich, powerful state.'],
        ['The BBC from Great Britain', 'Britain was the colonizer.'],
        ['Toyota from Japan', 'Japan had been an empire, not a colony.']),
      checkpoints: [
        ask('Which claim about global culture is best supported by Bollywood, reggae and Toyota?',
          ['Culture and goods spread from many regions, not only from the West', 'They come from India, Jamaica and Japan.'],
          ['Every culture in the world has become exactly the same by now', 'People still adapt what they receive.'],
          ['Only governments can spread a culture beyond its own borders', 'Artists and companies did this.'],
          ['Global culture ended when the Cold War ended in 1991', 'It grew faster.']),
        ask('McDonald’s in India sells food without beef. What does this show?',
          ['Local beliefs change global products', 'Most Hindus don’t eat beef.'],
          ['Global companies can’t work in Asia', 'They do.'],
          ['Local culture has disappeared in India', 'It changed the menu.'],
          ['Indian law bans all foreign restaurants', 'It doesn’t.']),
      ],
      revisit:
        'Reggae, Bollywood, BBC, social media, World Cup and Olympics. eBay and Alibaba, Toyota and Coca-Cola. Culture flows in many directions, and people adapt it.',
    },
    {
      id: '9.7',
      ced: 'KC-6.3.IV.iv',
      title: 'Resistance to Globalization After 1900',
      minutes: 7,
      summary:
        'Not everyone welcomed globalization. Some protested against the IMF and World Bank, some defended local jobs and culture, and some governments built their own versions of global media.',
      body: String.raw`### Why people resisted
| Reason | Example |
|---|---|
| **Economic:** outsiders set the rules | Protests against the **International Monetary Fund** (IMF) and the **World Bank** |
| **Cultural:** local life is being replaced | French farmers took apart a McDonald's in 1999. France makes radio stations play a share of songs in French |
| **Political:** the state wants control | China blocks Facebook and Twitter. **Weibo** (2009) grew in their place |

### Why the IMF and World Bank?
They lend money to states in trouble. In return, a state often has to cut spending, sell state companies and open its markets.

- Supporters say this makes a weak economy healthy again.
- Critics say the poor lose cheap food, water and schools, while voters have no say.

Three protests to know:
- **Venezuela, 1989:** riots followed price rises linked to an IMF loan.
- **Seattle, 1999:** at least 40,000 people protested at a meeting of the World Trade Organization.
- **Bolivia, 2000:** protests in Cochabamba ended a contract, encouraged by the World Bank, that gave a private company control of the city's water.

### Resistance uses global tools
Protesters planned by e-mail and shared their videos around the world. Many said they weren't against global links. They wanted different rules.

### Practice sourcing
Read this leaflet, which was written for this lesson. Imagine it handed out in Seattle in 1999 by an American steelworkers' union: *"Free trade is free only for the companies. They close our mills and pay children abroad pennies an hour. Stop the WTO!"*

${steps({
  title: 'Source it: why does the union say this?',
  steps: [
    { title: 'Point of view', body: 'The writers are American steelworkers. Cheaper foreign steel threatens their jobs.' },
    { title: 'Purpose', body: 'They want people to join the protest, so the leaflet is short and angry.' },
    { title: 'Audience', body: 'It is for people on the street, not experts. It gives no numbers or proof.' },
    { title: 'So what?', body: 'It is good evidence of **why some workers opposed** globalization. It is weak evidence of what factories abroad were really like.' },
  ],
})}`,
      blocks: [
        sort('What kind of resistance is it?', ['Economic', 'Cultural', 'Political control'],
          ['Bolivians protest when a private firm raises water prices.', 'Economic', 'They wanted the public to control the water.'],
          ['A government blocks foreign social media.', 'Political control', 'It wants to control what people read.'],
          ['French law protects songs in French on the radio.', 'Cultural', 'It defends a language.'],
          ['Steelworkers march against cheap imports.', 'Economic', 'They fear for their jobs.'],
          ['Weibo grows where Twitter is not allowed.', 'Political control', 'The state can watch a local company more easily.'],
          ['Farmers take apart a new McDonald’s to defend local food.', 'Cultural', 'They also opposed U.S. trade rules.']),
      ],
      precheck: ask('Why did many people protest against the IMF?',
        ['Its loans often required cuts that hurt the poor', 'Cheap food, water and services could be lost.'],
        ['It refused to lend money to any poor country', 'It lends to states in trouble.'],
        ['It banned trade between different regions', 'It supports trade.'],
        ['It sent armies to take over colonies', 'It has no army.']),
      checkpoints: [
        ask('What does Weibo show about globalization?',
          ['A state can use new technology and still limit foreign influence', 'It is a local version of a global idea.'],
          ['China has no interest in any kind of social media', 'It has hundreds of millions of users.'],
          ['The internet has removed the power of governments', 'Governments can still block websites.'],
          ['Social media was first invented in China in the 1980s', 'It was not.']),
        ask('A union leaflet says that free trade destroys jobs. What is its most important limitation as evidence?',
          ['It shows one group’s view and leaves out people who gained', 'Its purpose is to win support.'],
          ['It was written by people who lived at the time of the event', 'This makes it useful.'],
          ['It can’t tell us anything at all about the 1990s', 'It shows what some workers feared.'],
          ['It must be false, because every protest leaflet is false', 'A biased source can still be accurate.']),
      ],
      revisit:
        'Economic: IMF, World Bank, WTO protests. Cultural: defending language, food, local life. Political: Weibo. When you source, say why the writer’s position matters.',
    },
    {
      id: '9.8',
      ced: 'KC-6.3.II.A',
      title: 'Institutions Developing in a Globalized World',
      minutes: 7,
      summary:
        'New international organizations, above all the United Nations, formed with the stated goal of keeping world peace and helping states cooperate.',
      body: String.raw`### The United Nations
It was founded in **1945**, after the League of Nations had failed to stop World War II. It started with 51 states and now has 193.

| Part | Job |
|---|---|
| **General Assembly** | Every state has one vote. Its decisions are mostly advice |
| **Security Council** | Can order action. The U.S., Russia, China, Britain and France each have a **veto** |
| **Peacekeepers** (since 1948) | Troops lent by member states who watch over ceasefires |
| **Agencies** | **WHO** for health, **UNICEF** for children, **UNHCR** for refugees |

### How is it different from the League?
| | League of Nations | United Nations |
|---|---|---|
| **Great powers** | The U.S. never joined | All joined, and have a veto |
| **Force** | None of its own | Can approve force and send peacekeepers |

### How well does it work?
- **Success:** WHO led the campaign that ended smallpox.
- **Failure:** in **Rwanda** in 1994, the UN cut its small force while about 800,000 people were killed.
- **Limit:** a veto can stop the Council. This happened often in the Cold War.

The course guide says "**stated** goal." That word invites you to compare what the UN promised with what it did.

### Compare two arguments
Both were written for this lesson.

> **Writer A:** The UN has failed. Great powers use the veto to protect themselves and their friends, and small states pay with their lives.

> **Writer B:** Judge the UN by its daily work. Its agencies have vaccinated children and fed refugees in places where no single state would go.

${steps({
  title: 'Compare the arguments of Writer A and Writer B',
  steps: [
    { title: 'Find each claim', body: 'A says that the UN has failed. B says that it has done real good.' },
    { title: 'Find what each one measures', body: 'A looks at **war and the Security Council**. B looks at **health and refugees**.' },
    { title: 'Find what they share', body: 'Both accept that states don’t always act for others. B doesn’t defend the veto.' },
    { title: 'Write the comparison', body: 'They reach opposite judgments because they judge different parts of the UN, so both could be partly right.' },
  ],
})}`,
      blocks: [
        sort('Does it support Writer A or Writer B?', ['Writer A: it has failed', 'Writer B: it does good work'],
          ['Smallpox is wiped out by 1980.', 'Writer B: it does good work', 'WHO led the campaign.'],
          ['A veto stops the Council from acting in a war.', 'Writer A: it has failed', 'Great powers protect their friends.'],
          ['UNHCR shelters families who flee a civil war.', 'Writer B: it does good work', 'This is the daily work of an agency.'],
          ['Peacekeepers are withdrawn from Rwanda in 1994.', 'Writer A: it has failed', 'The killing went on.'],
          ['UNICEF helps to vaccinate children.', 'Writer B: it does good work', 'It has saved many lives.'],
          ['A superpower invades and ignores a vote of the General Assembly.', 'Writer A: it has failed', 'The Assembly can’t force a state to obey.']),
      ],
      precheck: ask('What was the stated goal of the United Nations?',
        ['To keep world peace and help states cooperate', 'It was founded at the end of World War II.'],
        ['To replace all national governments with one', 'States kept their own governments.'],
        ['To spread communism to newly independent states', 'It has members with every kind of system.'],
        ['To protect the colonies of the European empires', 'It supported self-government.']),
      checkpoints: [
        ask('Why could the Security Council do little in many Cold War conflicts?',
          ['The United States or the Soviet Union could veto action', 'Each protected its allies.'],
          ['The Soviet Union was never a member of the UN', 'It was a founding member.'],
          ['The Council wasn’t created until after the year 1991', 'It has existed since 1945.'],
          ['Its members could meet only once every ten years', 'It can meet at any time.']),
        ask('Two historians disagree about the UN. What is the best first step in comparing their arguments?',
          ['Identify the claim and the evidence that each one uses', 'You can’t compare them until you know what each one says.'],
          ['Choose the one whose opinion is the same as your own', 'Your opinion isn’t a comparison.'],
          ['Assume that the more recent historian is right about it', 'Newer isn’t always better.'],
          ['Count the words to find out which one wrote more', 'Length tells you nothing.']),
      ],
      revisit:
        'UN 1945: peace and cooperation. General Assembly, Security Council with five vetoes, peacekeepers, agencies. Success: smallpox. Failure: Rwanda. Compare claim, evidence and focus.',
    },
    {
      id: '9.9',
      ced: 'KC-6.1, KC-6.1.I, KC-6.1.III.B, KC-6.3.I, KC-6.3.III, KC-6.3.IV',
      title: 'Continuity and Change in a Globalized World',
      minutes: 9,
      summary:
        'The last topic asks how much science and technology changed the world from 1900 to the present. A strong answer names big changes and also what stayed the same.',
      body: String.raw`### Change and continuity, side by side
| Area | What changed | What continued |
|---|---|---|
| **Distance** | Planes, containers, internet | Long-distance trade is as old as the Silk Roads |
| **Health** | People live 73 years on average, up from 46 in 1950 | Diseases of poverty |
| **Food** | Far larger harvests | Hunger, where people are too poor or a war blocks food |
| **Women's roles** | Birth control, votes, schooling | Lower pay and less power in many places |
| **Economy** | Factories in Asia and Latin America | Large gaps between rich and poor states |
| **Culture** | Shared music, sports and brands | Local languages, religions and tastes |

### "To what extent" needs a judgment
- **Too simple:** "Technology changed everything."
- **Better:** "Technology changed how fast people, goods and ideas moved, but it changed who held wealth much less."

### Technology isn't the only cause
Ask what else had to happen.
- Containers cut shipping costs, but **governments** had to lower tariffs.
- The pill existed in 1960, but **laws and movements** decided who could use it.
- AIDS drugs worked in 1996, but many people in poorer states waited years, because the **price** was too high.

This is one good way to show **complexity**.

### Plan an essay
${steps({
  title: 'Plan: To what extent did science and technology bring change from 1900 to the present?',
  steps: [
    { title: 'Context', body: 'By 1900, steamships, railroads and telegraphs already linked the industrial states with their colonies.' },
    { title: 'Thesis', body: 'Science and technology brought great change in health and communication, but the gap between rich and poor states continued, because access to technology was never equal.' },
    { title: 'Evidence of change', body: 'Vaccines ended smallpox, and women had 2.3 children on average in 2023, down from about 5 in 1950.' },
    { title: 'Evidence of continuity', body: 'Malaria still kills hundreds of thousands of people a year, though it can be treated.' },
    { title: 'Reasoning', body: 'Explain **why** both are true: new technology reached people with money and strong governments first.' },
  ],
})}

### On the exam
The document-based question and the required short answers stop at **2001**. Later examples, such as Weibo, can still help in a multiple-choice question. For the long essay, choose evidence from the years in the prompt.`,
      blocks: [
        sort('Change or continuity since 1900?', ['Change', 'Continuity'],
          ['Merchants carry goods between Asia and Europe.', 'Continuity', 'They did this on the Silk Roads too.'],
          ['A message crosses an ocean in under a second.', 'Change', 'A letter once took a week or more.'],
          ['Tuberculosis is most common among the poor.', 'Continuity', 'It was so in 1900 as well.'],
          ['In most countries, women can vote.', 'Change', 'In 1900 almost none could.'],
          ['Some states are far richer than others.', 'Continuity', 'The gap is still large.'],
          ['Smallpox no longer exists in nature.', 'Change', 'The last natural case was in 1977.']),
        timeline('The unit in seven steps',
          [1918, 'Influenza spreads around the world.'],
          [1945, 'The United Nations is founded.'],
          [1960, 'The birth control pill is approved.'],
          [1978, 'Deng Xiaoping begins to open China’s economy.'],
          [1994, 'NAFTA begins, and apartheid is over.'],
          [1999, 'Protesters fill the streets of Seattle.'],
          [2009, 'Weibo starts in China.']),
      ],
      precheck: ask('What does a strong “to what extent” answer include?',
        ['Both change and continuity, with a judgment', 'It says how much, and why.'],
        ['Only the biggest changes, in order of date', 'This leaves out the other side.'],
        ['A list of all the inventions since 1900', 'A list isn’t an argument.'],
        ['A promise that the future will be better', 'It is about the past.']),
      checkpoints: [
        ask('Which thesis best answers the question about science and technology?',
          ['They transformed health and communication but left a wide gap between rich and poor states.', 'It gives a change, a continuity and a judgment.'],
          ['Many inventions were made after 1900, and people in several countries used them.', 'It makes no judgment.'],
          ['Nothing in the world has changed at all since the year 1900.', 'This is not true.'],
          ['Science is always good for people, and everybody should study more of it.', 'It is an opinion about today.']),
        ask('Which evidence best shows that technology alone doesn’t explain change?',
          ['Factories moved abroad only after states also cut tariffs', 'A political choice was needed as well.'],
          ['Penicillin cures many infections that once killed people', 'This shows technology causing change.'],
          ['Radio reached people who had never learned to read', 'This shows technology causing change.'],
          ['Jet planes made it faster to cross an ocean', 'This shows technology causing change.']),
      ],
      revisit:
        'Change: distance, health, women’s roles, where goods are made. Continuity: trade, diseases of poverty, inequality, local culture. Technology works together with laws, money and movements.',
    },
  ],
};

export default pack;
