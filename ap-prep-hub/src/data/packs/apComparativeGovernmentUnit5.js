/**
 * AP Comparative Government and Politics Unit 5: Political and Economic
 * Changes and Development — study pack.
 *
 * Written against the AP Comparative Government and Politics CED effective
 * Fall 2026 (topics 5.1–5.9; 5.4 and 5.9 are split). No open textbook covers
 * this unit, so it is written from the CED. Where the CED is out of date, the
 * pack teaches the course's version and says what changed: Mexico made Pemex a
 * state public company again in 2024–25, Nigeria's NNPC became a limited
 * company in 2022, the USMCA replaced NAFTA in 2020, three states left ECOWAS
 * in 2025, and UK net migration fell to 77,000 (ONS, year to June 2026) from
 * a peak of 944,000. Iran's economy and leadership changed sharply in 2026, so
 * the pack gives no current figures for Iran beyond the World Bank's.
 * Simulations, original to Apex, on real data: development-lab (World Bank)
 * and oil-budget-lab (U.S. EIA oil prices).
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-comparative-government-and-politics/unit-5',
  subject: 'AP Comparative Government and Politics',
  unit: 'Unit 5: Political and Economic Changes and Development',
  examWeight: '16–24% of the exam',
  intro:
    'Money, goods and people cross borders, and governments have to respond. Some open their economies, some take control of them, and most do a bit of both. ' +
    'For every example in this unit, ask two questions: what did the government do, and how did that help or hurt its legitimacy?',
  sections: [
    {
      id: '5.1', ced: 'IEF-3.A', title: 'Impact of Global Economic and Technological Forces', minutes: 8,
      summary: 'Globalization ties workers, goods and money together across borders. It has raised incomes, and it has also set off protests and nationalist movements.',
      body: String.raw`### What globalization means
**Economic globalization** has three parts:
- economic networks that are more and more **connected**;
- a **worldwide market**, where companies and investors aren't held back by borders;
- **less state control** over the economy.

This challenges both the **regime** and the **culture** of a country.

### The organizations that push it
Members of the **International Monetary Fund** (IMF), the **World Bank** and the **World Trade Organization** (WTO) have been encouraged to **liberalize**, which means to open their economies.

Two results the course names:
- In **China** and **Nigeria**, which both liberalized, most people in recent studies said they expect their children to be **better off** than they are.
- In **Mexico**, the **middle class** has grown, in part because of these policies.

### Multinational corporations
A **multinational corporation** (MNC) does business in several countries. MNCs bring money and jobs. They can also **clash with a government's own policies** on labor, the environment, land rights, taxes and the budget.

### The backlash
Globalization can start conflict **inside** a state:
1. **Civil society** asks more of the government.
2. **Students** and people who feel shut out **protest**.
3. Some governments **arrest** protesters and **limit social media**.
4. Nationalist and populist groups that used to be small gain power. They **blame the government** for changes in culture and the economy.

In **Mexico**, the Zapatistas rose up in Chiapas on January 1, 1994, the day that the free trade agreement NAFTA began. In the **UK**, anger about immigration and lost industry helped the campaign to leave the EU.`,
      blocks: [
        sort('What kind of effect is it?', ['Economic gain', 'Policy conflict with an MNC', 'Political backlash'],
          ['Mexico’s middle class grows.', 'Economic gain', 'The course links this to liberalization.'],
          ['An oil company fights a new pollution rule.', 'Policy conflict with an MNC', 'A company’s interest clashes with domestic policy.'],
          ['A nationalist party blames the government for foreign culture.', 'Political backlash', 'Once-small groups gain power this way.'],
          ['A government limits social media during student protests.', 'Political backlash', 'The state is reacting to unrest.'],
          ['Most parents expect their children to live better than they do.', 'Economic gain', 'Studies found this in China and Nigeria.'],
          ['A factory owner threatens to leave if wages go up.', 'Policy conflict with an MNC', 'The company is pushing back on labor policy.']),
      ],
      precheck: ask('Which change is part of economic globalization?',
        ['States have less control over their economies', 'Markets and companies reach across borders.'],
        ['Every country gets the same type of government', 'Regimes of all types take part.'],
        ['Trade between countries falls', 'It grows.'],
        ['Workers can no longer move between countries', 'Connections among workers get deeper.']),
      checkpoints: [
        ask('How can globalization strengthen populist parties?',
          ['They blame the government for changes in jobs and culture', 'People who feel left behind support them.'],
          ['MNCs are required to fund them', 'No rule says that.'],
          ['The WTO gives them seats in parliament', 'The WTO deals with trade.'],
          ['Globalization ends all protest', 'It often sets off protest.']),
        ask('A foreign mining company sues a government over a new land-rights law. What does this show?',
          ['An MNC in conflict with domestic policy', 'Land rights is one of the areas the course names.'],
          ['A supranational organization at work', 'A company isn’t an organization of states.'],
          ['Import substitution', 'That policy protects local industry with tariffs.'],
          ['A rentier state', 'That is a state that lives on resource income.']),
      ],
      revisit: 'Globalization means connected networks, a worldwide market and less state control. The IMF, World Bank and WTO push liberalization. Gains: higher expectations in China and Nigeria, a larger middle class in Mexico. Costs: clashes with MNCs, protests, crackdowns and stronger nationalist groups.',
    },
    {
      id: '5.2', ced: 'IEF-3.B', title: 'Political Responses to Global Market Forces', minutes: 8,
      summary: 'The six countries keep changing how much private ownership they allow, above all in oil. The UK allows the most private control of resources, and China the least.',
      body: String.raw`### Four experiments to know
| Country | What it did |
|---|---|
| **China** | Opened **special economic zones** (SEZs) along the **coast**, with market rules and foreign investors |
| **Mexico** | Let private companies compete in oil, which had belonged to **Pemex** alone since 1938 |
| **Nigeria** | The state company **NNPC** works with foreign companies in **joint ventures** |
| **Russia** | Under Putin, took oil and gas **back** into state hands and **limited foreign investment** |

Three move toward the market. Russia moves **away** from it.

### Who controls natural resources?
The **UK** allows the **most** private control. **China** allows the **least**. The others are in between.

### Why governments respond
1. To improve the **economy at home**
2. To answer **demands** from their own people
3. To **control the political debate** and keep or gain power
4. To extend their **influence** in the region and the world

The third reason is easy to miss. When Russia took apart the oil company **Yukos** after 2003, the state gained oil. It also removed a rich critic, because the owner had paid for opposition parties.

### What has changed since
- **Mexico** has turned back toward the state. A 2024 constitutional change made Pemex a **state public company** again. Private companies can still join as **partners**, with Pemex in charge.
- **Nigeria** made NNPC a **limited company** in 2022. The state still owns it.

On the exam, "Mexico allowed private investment in Pemex" is still the course's example. If you add the reversal, give its date.`,
      blocks: [
        sort('Which country is it?', ['China', 'Mexico', 'Nigeria', 'Russia', 'UK'],
          ['Special economic zones on the coast', 'China', 'They mix market rules with one-party rule.'],
          ['Joint ventures between the state oil company and foreign firms', 'Nigeria', 'NNPC works with foreign companies.'],
          ['Private competition allowed in an oil industry the state had run since 1938', 'Mexico', 'The company is Pemex.'],
          ['Oil and gas taken back by the state, with limits on foreign investors', 'Russia', 'This is Putin’s policy.'],
          ['The most private control of natural resources', 'UK', 'North Sea oil is produced by private companies.']),
        cards(['Special economic zone (SEZ)', 'An area with market-friendly rules that draw foreign investment. China set up its first ones on the coast.'],
          ['Privatization', 'Selling government-owned industry to private owners.'],
          ['Nationalization', 'The state takes over ownership of an industry.'],
          ['Joint venture', 'A business shared by two or more partners, such as a state oil company and a foreign firm.']),
      ],
      precheck: ask('Which country moved toward more state control of oil and gas under its current president?',
        ['Russia', 'Putin took these industries back into state hands.'],
        ['The United Kingdom', 'It allows the most private control.'],
        ['China', 'China has always had the most state control of the six, and it opened coastal zones to the market.'],
        ['Nigeria', 'Its state company works with foreign partners.']),
      checkpoints: [
        ask('Which pair is at the two ends of private control over natural resources?',
          ['The UK (most) and China (least)', 'The course states both.'],
          ['Mexico (most) and Russia (least)', 'Both are between the two ends.'],
          ['China (most) and the UK (least)', 'This is the wrong way around.'],
          ['Nigeria (most) and Iran (least)', 'Both states own their oil.']),
        ask('A government takes over an oil company whose owner funds the opposition. Which goal does this serve besides revenue?',
          ['Controlling the political debate to keep power', 'It removes money and a voice from the other side.'],
          ['Meeting an IMF condition', 'The IMF asks for privatization.'],
          ['Encouraging foreign investment', 'Takeovers scare investors away.'],
          ['Joining a free trade area', 'Taking a company has nothing to do with that.']),
      ],
      revisit: 'China: coastal SEZs. Mexico: private companies let into oil, then a turn back to the state in 2024. Nigeria: NNPC joint ventures. Russia: oil and gas taken back. UK most private, China least. Governments act for the economy, for public demands, for power and for influence abroad.',
    },
    {
      id: '5.3', ced: 'IEF-3.C', title: 'Challenges from Globalization', minutes: 7,
      summary: 'Investment, foreign culture, pollution and outside pressure can all weaken a regime’s sovereignty. Governments answer with reform, control and regional influence.',
      body: String.raw`### Sovereignty under pressure
**Sovereignty** is a state's power to govern itself without outside control. Globalization challenges it in four ways:

| Challenge | Example |
|---|---|
| **Foreign investment and MNCs** question the regime's basic ideas | Private companies grow under a Communist Party in China |
| **Culture**, often Western, arrives with trade and causes a **backlash** | Iran's leaders condemn Western media and dress |
| **Growth harms the environment** and health, and citizens grow angry | Smog in Chinese cities |
| **Foreign governments apply pressure** | Sanctions on Iran and Russia |

### Kinds of outside pressure
- **Leaving or reversing a treaty:** the US left the nuclear agreement with Iran in 2018.
- **Public criticism** at organizations such as the **United Nations**.
- **Economic sanctions**, often over human rights or an attack on another state. Western countries put heavy sanctions on Russia after it invaded Ukraine in 2022.

### How governments answer
1. They respond to demands for **reform at home**.
2. They try to **control the debate** about policy.
3. They extend their **influence in the region**, which can turn criticism away and help the economy.

Sanctions can backfire. A leader can blame **foreign enemies** for hard times, and some citizens rally around the government.`
        + '\n\n' + steps({
          title: 'Prompt: Explain how globalization can weaken a regime’s sovereignty. Use one course country.',
          steps: [
            { title: 'Name the force', body: 'Pick one: “Foreign governments can use **economic sanctions**.”' },
            { title: 'Give a specific example', body: '“The United States cut off much of Iran’s oil trade with sanctions.”' },
            { title: 'Explain the link', body: '“This limits what Iran’s government can pay for, so outsiders shape its budget and its choices.”' },
            { title: 'Check the verb', body: 'The task word is **explain**. An example alone only describes. The third step earns the point.' },
          ],
          answer: 'Force, example, link. If you leave out the link, you have described globalization but not its effect on sovereignty.',
        }),
      blocks: [
        sort('Which challenge to the regime is it?', ['Investment and MNCs', 'Culture', 'Environment and health', 'Foreign pressure'],
          ['Clerics speak out against imported films.', 'Culture', 'Outside culture sets off a backlash.'],
          ['Residents protest against smog from new factories.', 'Environment and health', 'Growth has a cost that alienates citizens.'],
          ['Western states freeze a country’s bank assets.', 'Foreign pressure', 'This is an economic sanction.'],
          ['Private tech companies become powerful in a communist state.', 'Investment and MNCs', 'They challenge the regime’s founding ideas.'],
          ['UN members condemn a government’s treatment of a minority.', 'Foreign pressure', 'Public criticism is a form of pressure.']),
      ],
      precheck: ask('What does it mean to say that globalization challenges sovereignty?',
        ['Outside forces limit what a government can decide for itself', 'Sovereignty is the power to govern without outside control.'],
        ['Countries lose their land', 'Sovereignty is about power, and borders don’t have to move.'],
        ['Governments no longer collect taxes', 'They still do.'],
        ['Citizens stop voting', 'That is about participation.']),
      checkpoints: [
        ask('Which is an example of cultural backlash to globalization?',
          ['Iranian officials limit Western media and fashion', 'The regime sees foreign culture as a threat.'],
          ['China opens a special economic zone', 'That is an economic policy.'],
          ['The WTO rules on a tariff', 'That is about trade.'],
          ['Nigeria’s currency falls', 'That is an economic effect.']),
        ask('Why might sanctions fail to weaken an authoritarian leader?',
          ['The leader can blame foreign enemies for the hard times', 'Some citizens then support the government.'],
          ['Sanctions always raise a country’s income', 'They usually lower it.'],
          ['Sanctions apply only to democracies', 'Iran and Russia are common targets.'],
          ['The UN pays for all the losses', 'It doesn’t.']),
      ],
      revisit: 'Four challenges to sovereignty: investment and MNCs, foreign culture, pollution and health, and pressure from other governments. Governments reform, control the debate and build regional influence. To explain, always add the link from the force to what the government can no longer decide.',
    },
    {
      id: '5.4a', ced: 'IEF-3.D, IEF-3.E.2', title: 'Economic Liberalization: What and Why', minutes: 6,
      summary: 'A state liberalizes when it steps back and lets the market work. Regimes of every type do it, usually to fix problems at home or in trade.',
      body: String.raw`### What it is
**Economic liberalization** happens when a state reduces its role in the economy. The tools:
- ending **subsidies**, the payments that keep prices low;
- lowering **tariffs**, the taxes on imports;
- **privatizing** government-owned industries;
- opening the economy to **foreign direct investment** (FDI).

**Political liberalization** is different. It means more **rights and competition**, such as freer media and elections. A country can do one without the other. **China** opened its economy but kept one-party rule.

### Why governments do it
| Problem at home | Problem abroad |
|---|---|
| rising **unemployment** | **trade deficits** with other states |
| falling **productivity** | **less demand** for raw materials such as oil, gas and rare-earth metals |

**All regime types** do this. The goal is usually to fix the economy, not to become a democracy.

### Subsidies are a hard one
Cutting a subsidy saves money, but prices jump at once. **Nigeria** ended its fuel subsidy in **2023**. Fuel prices soared, and people protested the cost of living in 2024. When **Iran** raised the price of subsidized fuel in **2019**, protests broke out across the country, and the state answered with force.`,
      blocks: [
        sort('Economic or political liberalization?', ['Economic', 'Political', 'Neither'],
          ['The state sells its phone company.', 'Economic', 'This is privatization.'],
          ['Tariffs on imported cars are cut in half.', 'Economic', 'It opens trade.'],
          ['New parties may register and compete.', 'Political', 'It adds competition for power.'],
          ['The state takes over a private gas company.', 'Neither', 'This is nationalization, the opposite direction.'],
          ['Foreign firms may own factories.', 'Economic', 'It opens the country to foreign direct investment.'],
          ['Censorship of newspapers ends.', 'Political', 'It widens civil liberties.']),
        cards(['Economic liberalization', 'The state reduces its role: fewer subsidies, lower tariffs, privatization, foreign investment.'],
          ['Subsidy', 'Government money that keeps a price low or supports an industry.'],
          ['Tariff', 'A tax on imports.'],
          ['Foreign direct investment (FDI)', 'A company or person from one country buys or builds a business in another.']),
      ],
      precheck: ask('Which action is economic liberalization?',
        ['Selling a state-owned airline to private owners', 'The state reduces its role.'],
        ['Raising tariffs on steel', 'That adds a barrier.'],
        ['Taking over the oil industry', 'That is nationalization.'],
        ['Allowing a second political party', 'That is political liberalization.']),
      checkpoints: [
        ask('What does China show about liberalization?',
          ['A country can open its economy without opening its politics', 'It kept one-party rule.'],
          ['Economic reform always leads to free elections', 'China has had decades of reform without them.'],
          ['Only democracies liberalize their economies', 'All regime types do.'],
          ['Liberalization means more state ownership', 'It means less.']),
        ask('Why is ending a fuel subsidy politically risky?',
          ['Prices rise at once, and people may protest', 'It happened in Nigeria and Iran.'],
          ['It costs the government more money', 'It saves money.'],
          ['It requires a new constitution', 'It is a policy decision.'],
          ['It raises tariffs', 'Subsidies and tariffs are separate tools.']),
      ],
      revisit: 'Economic liberalization: cut subsidies and tariffs, privatize, welcome foreign investment. All regime types do it to fix problems such as unemployment and trade deficits. It isn’t the same as political liberalization, as China shows. Ending subsidies often brings protests.',
    },
    {
      id: '5.4b', ced: 'IEF-3.E.1, IEF-3.E.3–5', title: 'What Liberalization Did: Reading the Data', minutes: 10,
      summary: 'Liberalization has brought growth and lower inflation, along with inequality, corruption, pollution and uneven regions. Know which number measures what.',
      body: String.raw`### Five things to measure
| To compare | A common measure |
|---|---|
| **Development** and **wealth** | GDP per person |
| **Growth** | change in GDP from year to year |
| **Human development** | the **Human Development Index** (HDI): health, education and income |
| **Inequality** | the **Gini index**: 0 is perfect equality |

Two countries can have the same GDP per person and very different Gini numbers.

### Mixed effects
**Gains:** lower inflation and higher national income.

**Costs:**
- a wider gap between **rich and poor**;
- **corruption** that doesn't go away;
- **social tensions** that get worse, as governments try to balance economic freedom with equality.

### The effect on ruling parties
Prosperity can **help or hurt** the party in power. In **China**, growth became the Communist Party's main claim to **legitimacy**. That is a risk if growth slows down. In **Mexico**, market reforms weakened the **PRI**, which had held on to voters through state jobs and favors. It lost the presidency in 2000.

### Pollution, sprawl and uneven regions
The course names three causes:
1. more **cars** and engines that burn fossil fuels;
2. poor **infrastructure** and weak **regulation**;
3. **migration** between regions: from **west to east in China**, from **south to north in Mexico**, and from **country to city** in both.

### Try it
Compare China and Mexico on all three measures. Then read the limits under each number.`
        + '\n\n' + steps({
          title: 'Quantitative analysis: use the simulation’s Gini numbers for China and Mexico.',
          steps: [
            { title: 'Identify a data point', body: 'China’s Gini index was about 32 in 1990 and about 44 in 2010.' },
            { title: 'Describe a trend', body: 'Mexico’s **fell**, from about 53 in 2000 to about 43 in 2024.' },
            { title: 'Define the concept', body: '**Economic liberalization** is a cut in the state’s role in the economy.' },
            { title: 'Draw a conclusion', body: 'Inequality rose in China during fast market reform, which fits the claim that liberalization can widen the gap.' },
            { title: 'Name a limit', body: 'Mexico liberalized too, and its number fell. So the data can’t show that liberalization **alone** decides inequality. Welfare policy also matters.' },
          ],
          answer: 'Give numbers with their years, say up or down, and don’t claim a cause that the data can’t show.',
        }),
      blocks: [
        sim('development-lab', { preset: 'growth' }),
        sort('Which measure answers the question?', ['GDP per person', 'Gini index', 'Human Development Index'],
          ['How evenly is income shared?', 'Gini index', 'It measures inequality.'],
          ['How much does the average person produce?', 'GDP per person', 'It divides the whole economy by the population.'],
          ['How are people doing in health, school and income together?', 'Human Development Index', 'It combines all three.'],
          ['Did the gap between rich and poor grow?', 'Gini index', 'A higher number means more inequality.']),
      ],
      precheck: ask('Country A and Country B have the same GDP per person. Country A has a Gini index of 55, and Country B has 30. What can you conclude?',
        ['Income is shared less evenly in Country A', 'A higher Gini index means more inequality.'],
        ['Country A is richer', 'The averages are the same.'],
        ['Country B is a democracy', 'The Gini index says nothing about the regime.'],
        ['Country A’s economy is growing faster', 'Neither number shows growth.']),
      checkpoints: [
        ask('How did economic growth affect China’s ruling party?',
          ['It gave the party a strong claim to legitimacy', 'The risk comes when growth slows down.'],
          ['It forced the party to hold national elections', 'There are none.'],
          ['It put the party out of power', 'The Communist Party still rules.'],
          ['It had no political effect', 'Growth is central to the party’s case for its rule.']),
        ask('Which pattern of migration does the course link to uneven development?',
          ['From western to eastern China', 'Jobs are concentrated on the coast.'],
          ['From northern to southern Mexico', 'It runs the other way, toward the north.'],
          ['From cities to the countryside in both countries', 'People moved to the cities.'],
          ['From eastern to western China', 'The coast is in the east.']),
      ],
      revisit: 'GDP per person measures wealth, HDI measures health, education and income, and the Gini index measures inequality. Liberalization: less inflation and more income, but also inequality, corruption, pollution and uneven regions. It strengthened China’s party and weakened Mexico’s PRI.',
    },
    {
      id: '5.5', ced: 'LEG-3.A', title: 'International and Supranational Organizations', minutes: 8,
      summary: 'The IMF and World Bank lend with conditions. Supranational organizations such as the EU, ECOWAS and the WTO have some power over their member states.',
      body: String.raw`### Lending with conditions
The **IMF** and the **World Bank** lend to governments in trouble. In return, a country often has to accept a **structural adjustment program** (SAP):
- **privatize** state-owned companies;
- lower **tariffs**;
- cut **subsidies** for its own industries.

The country gets money but gives up some control over its own policy. **Mexico** after its debt crisis of 1982 and **Nigeria** in 1986 both took this road.

### The opposite strategy: ISI
**Import substitution industrialization** (ISI) tries to **depend less on foreign countries**:
- **raise tariffs** on imports;
- **encourage local production** of industrial goods.

Mexico used ISI from about the 1940s until the debt crisis. It protected new industries, but many of them never had to become efficient.

| | ISI | Structural adjustment |
|---|---|---|
| **Tariffs** | up | down |
| **State's role** | larger | smaller |
| **Goal** | make it at home | join the world market |

### Supranational organizations
Members give up **some sovereignty** to a **supranational** organization. It can press them to lower tariffs and open trade.

| Organization | Course members |
|---|---|
| **European Union** (EU) | none now. The **UK** left in 2020 |
| **Economic Community of West African States** (ECOWAS) | **Nigeria** |
| **World Trade Organization** (WTO) | China, Mexico, Nigeria, Russia and the UK. **Iran** is an observer |

### When members push back
A state can **leave** to take back control. The UK did, after the **2016 referendum**. Mali, Burkina Faso and Niger left ECOWAS in **January 2025**, after it put sanctions on them over military coups.`,
      blocks: [
        sort('ISI or structural adjustment?', ['ISI', 'Structural adjustment'],
          ['Tariffs go up to protect new car factories.', 'ISI', 'It shields local industry.'],
          ['The state sells its steel company to meet the terms of a loan.', 'Structural adjustment', 'The lender asks for privatization.'],
          ['Farm subsidies are cut in return for IMF money.', 'Structural adjustment', 'Smaller subsidies are a common condition.'],
          ['The goal is to stop depending on foreign goods.', 'ISI', 'Imports are replaced with local goods.'],
          ['Import taxes are lowered.', 'Structural adjustment', 'It opens the market.']),
        timeline('Opening, closing and leaving',
          [1938, 'Mexico nationalizes its oil and creates Pemex'],
          [1980, 'China opens its first special economic zones'],
          [1986, 'Nigeria begins a structural adjustment program'],
          [1994, 'NAFTA begins, and the Zapatistas rise up'],
          [2001, 'China joins the WTO'],
          [2012, 'Russia joins the WTO'],
          [2020, 'The UK leaves the European Union']),
      ],
      precheck: ask('A country gets an IMF loan. What will it probably have to do?',
        ['Privatize some state companies and cut subsidies', 'These are common parts of structural adjustment.'],
        ['Raise tariffs to protect local industry', 'The IMF asks for lower ones.'],
        ['Hold free elections within a year', 'The conditions are mostly economic.'],
        ['Join the European Union', 'The two aren’t connected.']),
      checkpoints: [
        ask('What makes an organization supranational?',
          ['Its members give it some power over their own policies', 'The EU, ECOWAS and the WTO are the course’s examples.'],
          ['It has members on more than one continent', 'ECOWAS is all in West Africa.'],
          ['It lends money to poor countries', 'That describes the World Bank.'],
          ['It is run by a multinational corporation', 'Its members are states.']),
        ask('A government says, “We will tax imports until our own factories can compete.” Which policy is this?',
          ['Import substitution industrialization', 'High tariffs protect local production.'],
          ['Structural adjustment', 'That lowers tariffs.'],
          ['Privatization', 'Nothing is being sold.'],
          ['Austerity', 'That means cuts in public spending.']),
      ],
      revisit: 'IMF and World Bank loans come with conditions: privatize, lower tariffs, cut subsidies. ISI does the reverse and raises tariffs to build local industry. Supranational organizations (EU, ECOWAS, WTO) hold some power over their members, and members can leave, as the UK did.',
    },
    {
      id: '5.6', ced: 'LEG-3.B', title: 'Adaptation of Social Policies', minutes: 7,
      summary: 'Governments change policies on gender, health, education and welfare when society changes. Doing so can improve lives and also protect legitimacy.',
      body: String.raw`### Gender and rights
| Country | What to know |
|---|---|
| **Iran** | Women **vote**, are elected to the **Majles** and have been named to the **cabinet**. The Guardian Council has never approved a woman to run for president. |
| **Iran** | Fights over access to some **university programs** and to **sporting events**. Women had been kept out of men's football matches since 1979, and access has opened only in part. |
| **Mexico** | **Gender quotas** in elections. The constitution has required **parity**, or equal numbers, since 2019. |
| **Mexico** | **Abortion laws differ** from state to state. The Supreme Court ruled against criminal penalties in 2021 and 2023, but states change their own laws. |
| **Nigeria** | Girls have **less access to school in the north** than in the south. |

### Why these differ within a country
Mexico and Nigeria are **federal**, so states make some of their own policy. Region, religion and income add to the differences.

### Social welfare
Governments also create programs to
- reduce **poverty**;
- raise **literacy**;
- improve **public health**.

They do this for two reasons: to **improve lives**, and to **keep their legitimacy**. Authoritarian regimes do it too. A government that can't win a fair election has an extra reason to show **results**.`
        + '\n\n' + steps({
          title: 'Comparative analysis: compare how Mexico and Iran deal with women in politics.',
          steps: [
            { title: 'Define the idea', body: '**Gender equity** means fair access to rights and offices for women and men.' },
            { title: 'Mexico', body: 'Parties must nominate equal numbers of women and men, so women now hold about half of the seats in Congress.' },
            { title: 'Iran', body: 'Women can vote and win seats in the Majles, but the Guardian Council vets candidates, and few women get in.' },
            { title: 'Explain why they differ', body: 'Mexico’s parties compete for voters, and the law sets a quota. In Iran, unelected clerics decide who may run, so change depends on them.' },
          ],
          answer: 'Compare the two on the same point, and then explain the difference with a feature of each regime.',
        }),
      blocks: [
        sort('Which country is it?', ['Iran', 'Mexico', 'Nigeria'],
          ['Equal numbers of women and men must be nominated.', 'Mexico', 'This is gender parity.'],
          ['Women argue for the right to attend football matches.', 'Iran', 'Access has been limited since 1979.'],
          ['Girls in the north are less likely to go to school than girls in the south.', 'Nigeria', 'Region matters a great deal.'],
          ['Abortion laws depend on the state you live in.', 'Mexico', 'State governments set their own policies.'],
          ['Women can sit in the legislature but have never been allowed to run for president.', 'Iran', 'The Guardian Council decides who runs.']),
      ],
      precheck: ask('Why would an authoritarian government spend money on health care for the poor?',
        ['To improve lives and to strengthen its legitimacy', 'Results can take the place of fair elections.'],
        ['Because voters could remove it in a fair election', 'Authoritarian leaders don’t face that.'],
        ['Because the UN requires it', 'It is a choice of the government.'],
        ['Because it lowers tariffs', 'Health spending and tariffs aren’t connected.']),
      checkpoints: [
        ask('What best explains why abortion policy differs across Mexico?',
          ['Mexico is federal, so states make some of their own laws', 'Unitary systems have fewer differences like this.'],
          ['Mexico has no constitution', 'It has one.'],
          ['The president writes a law for each state', 'State legislatures write them.'],
          ['Mexico is a theocracy', 'Iran is the course’s theocracy.']),
        ask('Which statement about women in Iran is correct?',
          ['They can vote and serve in the Majles', 'They also have been named to the cabinet.'],
          ['They can’t vote', 'They have been able to since 1963.'],
          ['Half of all seats must go to women', 'That is Mexico’s rule.'],
          ['A woman has been president', 'The Guardian Council has never approved a woman as a candidate.']),
      ],
      revisit: 'Iran: women vote and sit in the Majles, with limits on office, study and stadiums. Mexico: gender parity, and abortion laws that vary by state. Nigeria: girls in the north have less access to school. Welfare policies improve lives and protect legitimacy in every kind of regime.',
    },
    {
      id: '5.7', ced: 'LEG-3.C', title: 'Impact of Industrialization and Economic Development', minutes: 8,
      summary: 'Fast growth brings pollution, trade-offs over tariffs, and tight budgets. Each forces a government to choose who pays.',
      body: String.raw`### Cleaning up
Fast industrialization runs on **fossil fuels**. Governments respond by:
- **moving factories** out of cities. Beijing moved a huge steel plant before the 2008 Olympics;
- paying **subsidies** for green technology;
- building **infrastructure** and adding **environmental rules**;
- requiring a switch to **hybrid and battery-powered cars**;
- preparing the **health system** for illness caused by pollution.

**China** is the clearest case. Smog threatened the Communist Party's legitimacy, so cleaning the air became a political goal too.

### The tariff trade-off
| | Helps | Hurts |
|---|---|---|
| **Lower tariffs** | consumers, with cheaper goods | domestic industry and its workers |
| **Higher tariffs** | domestic industry | consumers, with higher prices |

Opening trade also changes foreign investment, **exchange rates**, where people live, and often the **environment**.

### Austerity
World prices go up and down, and a government can end up with a **budget deficit**. Many then adopt **austerity**: they **cut spending** on state programs. The **UK** did so after the financial crisis of 2008. Cuts can calm lenders, but they can also cost a government its support.`
        + '\n\n' + steps({
          title: 'Argument essay practice: Should governments put growth ahead of the environment? Answer an opposing view.',
          steps: [
            { title: 'Thesis with a reason', body: '“A government that ignores pollution for growth will in time **weaken its legitimacy**, because citizens judge it on their health as well as their income.”' },
            { title: 'Evidence', body: '“China moved factories and paid for electric cars after public anger about smog.”' },
            { title: 'Reasoning', body: '“The party had based its claim to rule on results. Dirty air was a visible failure.”' },
            { title: 'Name the other side fairly', body: '“Some argue that poor countries must grow first and can clean up later.”' },
            { title: 'Rebut it', body: '“But the cost arrives early: illness lowers productivity and sets off protests while the country is still growing.”' },
          ],
          answer: 'Refutation shows that the other view is wrong. Concession grants part of it. Rebuttal answers it with evidence. Any of them must connect back to your thesis.',
        }),
      blocks: [
        sort('Who gains most right away?', ['Consumers', 'Domestic producers', 'Lenders to the government'],
          ['Tariffs on imported clothes are cut.', 'Consumers', 'Prices fall.'],
          ['Tariffs on imported steel are raised.', 'Domestic producers', 'Foreign steel costs more.'],
          ['An austerity plan shrinks the deficit.', 'Lenders to the government', 'They are more likely to be paid back.'],
          ['Foreign carmakers may sell without an import tax.', 'Consumers', 'They have more choice and lower prices.']),
        cards(['Austerity', 'Cuts in state spending to shrink a budget deficit.'],
          ['Rebuttal', 'An answer to an opposing view that uses evidence.'],
          ['Concession', 'Admitting that part of an opposing view is right.'],
          ['Refutation', 'Showing that an opposing view is wrong.']),
      ],
      precheck: ask('What usually happens when a country lowers its tariffs?',
        ['Consumers pay less, and domestic industry faces more competition', 'Both sides of the trade-off matter.'],
        ['Consumers pay more, and domestic industry is protected', 'That is what higher tariffs do.'],
        ['The budget deficit always disappears', 'The government loses some tax income.'],
        ['Foreign investment ends', 'Opening trade often brings more of it.']),
      checkpoints: [
        ask('Which policy is austerity?',
          ['Cutting funds for local services to reduce a deficit', 'It lowers state spending.'],
          ['Printing money to pay for new schools', 'That raises spending.'],
          ['Raising tariffs to protect farmers', 'That is protectionism.'],
          ['Buying a private railway', 'That is nationalization.']),
        ask('Why did pollution become a political problem for China’s leaders?',
          ['Their legitimacy depends on improving people’s lives', 'Smog showed citizens a failure.'],
          ['An opposition party won an election on the issue', 'No opposition party can.'],
          ['The WTO threatened to expel China', 'The WTO deals with trade.'],
          ['Pollution lowered tariffs', 'The two aren’t connected.']),
      ],
      revisit: 'Governments answer pollution by moving factories, paying for green technology and adding rules. Lower tariffs help consumers and hurt local industry, and higher tariffs do the reverse. Austerity cuts spending to shrink a deficit. In an essay, name the other view fairly and then answer it.',
    },
    {
      id: '5.8', ced: 'LEG-4.A', title: 'Causes and Effects of Demographic Change', minutes: 10,
      summary: 'People move toward jobs and away from repression, and populations grow older. Both strain budgets and change politics.',
      body: String.raw`### Who moves, and why
| Country | Movement | Cause |
|---|---|---|
| **China** | country to city, **west to east** | industry, SEZs, foreign investment, fewer restrictions |
| **Mexico** | country to city, **south to north** | NAFTA, the end of farm subsidies, **maquiladora** factories near the US border |
| **Iran** and **Nigeria** | educated people **leave** | policies seen as limiting, corrupt or repressive |
| **UK** | more people arrive than leave | jobs, study and safety |

When skilled people leave, it is called **brain drain**. A **maquiladora** is a factory that puts together imported parts for export. NAFTA was replaced by a new agreement, the **USMCA**, in 2020.

### What migration does
- **Crime** can rise where many people are crowded together.
- Skills are **concentrated** in some places and **missing** in others.
- Roads, schools and **housing** are under strain.
- **New parties** form against immigration and against supranational organizations.

In the **UK**, net migration peaked at **944,000** in the year to March 2023. It fell to about **77,000** in the year to June 2026, after the rules got stricter. Immigration stayed a central issue in politics, and Reform UK campaigned on it.

### An older population
The UK has more older people and **fewer workers** for each of them. Its **National Health Service** (NHS) is paid for with taxes. So costs rise while the tax burden falls on fewer people.

### Policies about births and minorities
Some governments try to change **how many children** people have:
- **China** limited most families to **one child** from about 1980 to 2015. The limit became two in 2016 and **three** in 2021.
- **Iran** once promoted smaller families and now encourages **larger** ones.

States may also promote or fight **discrimination against religious minorities**. China's treatment of the **Uyghurs**, who are mostly Muslim, is one example.

### Try it
Look at births per woman in China around 1990 and today. Was the three-child policy enough?`,
      blocks: [
        sim('development-lab', { preset: 'people' }),
        sort('Which country fits best?', ['China', 'Mexico', 'UK', 'Nigeria'],
          ['Workers move north to factories near the border.', 'Mexico', 'The factories are maquiladoras.'],
          ['Workers move from the interior to the coast.', 'China', 'SEZs and industry are in the east.'],
          ['A growing share of taxes goes to health care for older people.', 'UK', 'The NHS is funded by taxes.'],
          ['Doctors leave because of corruption and poor pay.', 'Nigeria', 'This is brain drain.'],
          ['A limit on children is loosened as births fall.', 'China', 'One child, then two, then three.'],
          ['Tension grows over people arriving from other countries.', 'UK', 'Positive net migration led to political conflict.']),
      ],
      precheck: ask('Why did many people move from southern to northern Mexico?',
        ['Trade agreements and factories brought jobs to the north', 'Farm subsidies also ended, which hurt the rural south.'],
        ['The government moved the capital north', 'The capital is still Mexico City.'],
        ['The south has better-paid jobs', 'Development was greater in the north.'],
        ['Northern states banned farming', 'They didn’t.']),
      checkpoints: [
        ask('A chart shows that the UK’s net migration fell after 2023. Which conclusion would the chart alone NOT support?',
          ['Voters stopped caring about immigration', 'The chart shows numbers of people, not opinions.'],
          ['Net migration was higher in 2023 than in later years', 'The chart shows this directly.'],
          ['The difference between arrivals and departures got smaller', 'That is what net migration means.'],
          ['Net migration can change quickly', 'A sharp fall shows it.']),
        ask('How does an aging population put pressure on the UK’s government?',
          ['Health costs rise while fewer workers pay taxes for each older person', 'The NHS depends on tax money.'],
          ['Older people can’t vote', 'They vote at high rates.'],
          ['The NHS serves only children', 'It serves everyone.'],
          ['It forces the UK to rejoin the EU', 'It doesn’t.']),
        ask('What is brain drain?',
          ['Skilled people leave a country for better conditions elsewhere', 'Iran and Nigeria are the course’s examples.'],
          ['Rural schools close', 'That may be one effect of migration.'],
          ['A government limits the number of children', 'That is a population policy.'],
          ['Factories move to another country', 'That is about companies.']),
      ],
      revisit: 'China: west to east. Mexico: south to north, with NAFTA and maquiladoras. Iran and Nigeria: brain drain. UK: arrivals and an aging population that strains the NHS. Migration strains services and feeds anti-immigration parties. States also try to change birth rates, as China and Iran do.',
    },
    {
      id: '5.9a', ced: 'LEG-5.A.1–2', title: 'Rentier States and the Resource Curse', minutes: 9,
      summary: 'A rentier state lives on money from oil and gas. That can raise living standards, but it often leaves the economy narrow and the government unaccountable.',
      body: String.raw`### What a rentier state is
A **rentier state** gets a large share of its **government revenue** from exporting oil and gas, or from leasing them to foreign companies. In this course, they are **Iran, Nigeria and Russia**.

**The good side:** large reserves have paid for **higher living standards** and government programs.

### The resource curse
| Economic effects | Political effects |
|---|---|
| **no diversification**: one industry gets all the attention | more **corruption** |
| revenue that **swings** with the world price | less **accountability** |
| an **overvalued currency** and trade imbalances | little reason to modernize or work with international courts |
| a wider gap between **rich and poor** | the **absence of democracy** |

### The key link: taxes
Most governments need their citizens' **taxes**, so they have to listen to them. A government that lives on oil **doesn't need those taxes**. Citizens then have less power to demand a say. This is the argument to know for the free-response questions.

### Why the currency matters
Oil sales push up the value of the country's **currency**. That makes its **other exports expensive** abroad, so farms and factories shrink. The country depends on oil even more.

### It isn't automatic
A state can **save** in good years and build **other industries**. Better institutions can limit the damage.

### Try it
Start with 60% of income from oil, and press play. Then switch to the plan that saves. Last, set the oil share to 10%.`,
      blocks: [
        sim('oil-budget-lab'),
        sort('Economic or political effect of the resource curse?', ['Economic', 'Political'],
          ['Farming shrinks because all the money goes to oil.', 'Economic', 'The economy isn’t diversified.'],
          ['Officials take bribes for drilling permits.', 'Political', 'This is corruption.'],
          ['The budget collapses when the oil price drops.', 'Economic', 'Revenue swings with the world price.'],
          ['Leaders ignore citizens because they don’t need their taxes.', 'Political', 'This is a lack of accountability.'],
          ['A strong currency makes other exports too expensive.', 'Economic', 'The currency is overvalued.']),
      ],
      precheck: ask('Why might a government that lives on oil money be less accountable to its citizens?',
        ['It doesn’t depend on their taxes', 'So citizens have less power to demand a say.'],
        ['Oil workers can’t vote', 'They can.'],
        ['Oil money must go to the UN', 'It goes to the state.'],
        ['Rentier states have no citizens', 'They do.']),
      checkpoints: [
        ask('Which countries does the course name as rentier states?',
          ['Iran, Nigeria and Russia', 'Oil and gas supply much of their revenue.'],
          ['China, Mexico and the UK', 'Their governments depend on many other sources.'],
          ['Iran, the UK and China', 'Only Iran is on the course’s list.'],
          ['Mexico, Russia and the UK', 'Only Russia is on the course’s list.']),
        ask('What is the best way for a rentier state to protect its budget from swings in the oil price?',
          ['Build other industries and save in good years', 'Then a fall in the price does less harm.'],
          ['Spend all the income each year', 'Then there is nothing to use when the price falls.'],
          ['End all taxes', 'That makes it depend on oil even more.'],
          ['Put every new investment into oil', 'That increases the risk.']),
      ],
      revisit: 'Rentier states (Iran, Nigeria, Russia) live on oil and gas revenue. The resource curse: a narrow economy, swinging revenue, an overvalued currency, inequality, corruption and little accountability. Key link: a state that doesn’t need taxes has less reason to listen to its citizens.',
    },
    {
      id: '5.9b', ced: 'LEG-5.A.3–4', title: 'Who Owns the Oil?', minutes: 7,
      summary: 'China, Iran, Mexico, Nigeria and Russia have nationalized resources. That brings money and legitimacy. Private ownership means less state control.',
      body: String.raw`### Why nationalize?
Resources are **nationalized** in **China, Iran, Mexico, Nigeria and Russia**. The reasons:
- **revenue** for the government;
- **more control** for the government;
- **less influence** for foreign governments and MNCs.

All three can strengthen **legitimacy**. A leader can say that the oil belongs to the people. In Mexico, the nationalization of **1938** is still remembered as a win for national pride.

### How much control?
| Country | How control works |
|---|---|
| **Mexico** | The government chose to **allow private investment** in Pemex, and later took back a larger role |
| **Nigeria** | The state owns the oil, but the **foreign MNCs** that pay for production have political influence |
| **Russia** | **Highly centralized** control under Putin, which has **concentrated wealth** in few hands |

So "nationalized" doesn't always mean "independent." Nigeria owns its oil but depends on foreign companies to produce it.

### The other choice: private ownership
When resources are privately owned:
- the government has **less control**;
- **wealth inequality** goes up;
- the state may **lose some sovereignty**, especially if the owners are foreign.

The **UK** is the course's example of private control. It sold its state oil companies in the 1980s.`
        + '\n\n' + steps({
          title: 'Prompt: Does state ownership of natural resources make a regime more stable? Plan the argument essay.',
          steps: [
            { title: 'Claim', body: '“State ownership makes a regime stable only for a while, because it ties the government’s support to a price it can’t control.”' },
            { title: 'First evidence', body: 'Russia: oil and gas revenue paid for pensions and wages in the 2000s, and support for Putin was high.' },
            { title: 'Second evidence', body: 'Nigeria: when the oil price fell in 2014, revenue dropped, and the economy went into recession in 2016.' },
            { title: 'Reasoning', body: 'Both governments used oil money in place of accountability. When the money shrinks, so does that support.' },
            { title: 'Answer the other side', body: 'Some say private ownership is worse, because foreign companies take the profits. That is a real cost, but it doesn’t remove the risk of depending on one export.' },
          ],
          answer: 'The claim answers the question and gives a reason. Each piece of evidence names a course country and connects to that reason.',
        }),
      blocks: [
        sim('development-lab', { preset: 'oil' }),
        sort('State ownership or private ownership?', ['State ownership', 'Private ownership'],
          ['The government gets the revenue directly.', 'State ownership', 'This is one reason to nationalize.'],
          ['The government has less control over the resource.', 'Private ownership', 'Owners make the decisions.'],
          ['Leaders claim that the oil belongs to the people.', 'State ownership', 'It can support legitimacy.'],
          ['Foreign owners may weaken the state’s sovereignty.', 'Private ownership', 'The course names this risk.'],
          ['MNCs have less influence on politics.', 'State ownership', 'Cutting their influence is a goal of nationalization.']),
      ],
      precheck: ask('Which is a reason that governments nationalize natural resources?',
        ['To reduce the influence of foreign companies', 'It also brings revenue and control.'],
        ['To meet the terms of an IMF loan', 'The IMF usually asks for privatization.'],
        ['To lower tariffs', 'Tariffs are taxes on imports.'],
        ['To give up control of revenue', 'It increases control.']),
      checkpoints: [
        ask('How does Nigeria show that ownership and control aren’t the same?',
          ['The state owns the oil, but foreign companies that fund production have political influence', 'Joint ventures give MNCs a strong position.'],
          ['Private citizens own all the oil', 'The state does.'],
          ['The UK still governs Nigeria’s oil', 'Nigeria has been independent since 1960.'],
          ['Nigeria has no foreign companies', 'It works with several.']),
        ask('What does the course say is a likely result of private ownership of natural resources?',
          ['More wealth inequality', 'It also means less government control and less sovereignty.'],
          ['More government control', 'Private ownership reduces it.'],
          ['Higher legitimacy for the ruling party', 'Nationalization is what can add legitimacy.'],
          ['The end of trade', 'Trade continues.']),
      ],
      revisit: 'Five course countries nationalized resources for revenue, control and less foreign influence, which supports legitimacy. Control varies: private partners in Mexico, powerful MNCs in Nigeria, tight central control in Russia. Private ownership, as in the UK, means less state control and more inequality.',
    },
  ],
};

export default pack;
