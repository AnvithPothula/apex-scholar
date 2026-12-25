/**
 * AP European History Unit 6: Industrialization and Its Effects — study pack.
 *
 * Written against the AP European History CED effective Fall 2026 (topics 6.1–6.10, 1815–1914; KC-3.1–3.4 and 3.6.II.C). Its
 * illustrative examples (the Crystal Palace, the Zollverein, List, Krupp; the Factory, Mines and Ten Hours Acts; Burke and
 * Metternich; the Decembrists, 1830 and 1848; Alexander II, Witte and Stolypin; Mill, the Chartists, Marx, Bakunin; the
 * Pankhursts, Bodichon and Butler; Chadwick and Haussmann) are the evidence. Topics 6.2, 6.3, 6.4 and 6.6 are split.
 * Quotations (Ure 1835, Engels 1845, Metternich 1820, the Chartist petition of 1838, Mill 1859, the Communist Manifesto) are
 * public domain and were checked against Project Gutenberg and the Fordham sourcebooks.
 *
 * Simulations: pump-lab (John Snow's cholera data), and mill-site-lab and world-share-lab from World History 5. The textbook
 * map lists no intelligent textbook for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-european-history/unit-6',
  subject: 'AP European History',
  unit: 'Unit 6: Industrialization and Its Effects',
  examWeight: '10–15% of the exam',
  intro:
    'Between 1815 and 1914, factories, railroads and cities changed how Europeans lived. Kings and conservatives tried to keep the old order, and liberals, socialists, workers and women pushed for a new one. ' +
    'For each change, ask who gained, who paid the price, and how governments answered.',
  sections: [
    {
      id: '6.1', ced: 'KC-3.1–3.3', title: 'Context: Two Revolutions at Once', minutes: 5,
      summary: 'After 1815, Europe lived with two revolutions: the political one from France and the industrial one from Britain. Together they created new classes, new cities and new ideas about how society should work.',
      body: R`### What came before
| From earlier units | Why it matters now |
|---|---|
| **Agricultural Revolution** | More food and more workers for the towns |
| **Atlantic trade** | Money to invest, and raw cotton |
| **French Revolution** | Ideas of rights, nation and popular rule |
| **Congress of Vienna, 1815** | Kings are back and fear a new revolution |

### Three threads in this unit
1. **Economy:** Industry starts in **Britain** and spreads. On the Continent, the **state** helps more.
2. **Society:** Two new classes grow, the **bourgeoisie** (owners and professionals) and the **proletariat** (wage workers).
3. **Politics:** People argue about the answer: conservatism, liberalism, socialism, anarchism. In time, governments step in.

### A simple chain
Machines → factories → **cities** → crowding and new classes → **ideas and movements** → **reforms**

You can use this chain for almost every essay on the unit. But look for exceptions. Large parts of eastern and southern Europe were still **rural** in 1900.`,
      blocks: [sort('Which thread is it?', ['Economy', 'Society', 'Politics'],
        ['A steam engine drives a cotton mill', 'Economy', 'This is about production.'],
        ['Workers call themselves a class', 'Society', 'Class identity grows in the cities.'],
        ['A king forbids a student group', 'Politics', 'Conservative rulers feared new ideas.'],
        ['A railroad joins a mine to a port', 'Economy', 'It lowers the cost of transport.'],
        ['Middle-class wives stay at home', 'Society', 'Family life changes with income.'],
        ['A party asks for votes for all men', 'Politics', 'This is about who has power.'])],
      precheck: ask('Which two revolutions shaped Europe after 1815?',
        ['The political one from France and the industrial one from Britain', 'Historians call them the dual revolution.'],
        ['The scientific one and the Glorious one', 'These belong to the 1600s.'],
        ['The Russian one and the Chinese one', 'These came in the 1900s.'],
        ['The American one and the Haitian one', 'These came before 1815 and outside Europe.']),
      checkpoints: [
        ask('How did industrialization on the Continent differ from Britain’s?',
          ['The state played a larger role', 'In Britain, private owners led.'],
          ['It began much earlier', 'Britain was first.'],
          ['It needed no coal', 'Coal was the main fuel everywhere.'],
          ['It took place without railroads', 'Railroads were at its center.']),
        ask('Which statement best sets the context for the reforms of the late 1800s?',
          ['Fast growth of cities had created problems that private charity couldn’t solve', 'It links the cause to the later reforms.'],
          ['Most Europeans had moved back to farms', 'People were moving into cities.'],
          ['There were no political parties in Europe', 'Mass parties were growing.'],
          ['Factories had closed down', 'Industry was expanding.'])],
      revisit: 'Dual revolution: politics from France, industry from Britain. Chain: machines, factories, cities, classes, ideas, reforms. On the Continent the state helped more, and the east and south stayed rural longer.',
    },
    {
      id: '6.2a', ced: 'KC-3.1.I.A–C', title: 'Why Britain Led', minutes: 8,
      summary: 'Britain had coal, iron, money, skilled inventors and a Parliament that listened to business. Private owners did most of the work, and by 1851 Britain could show its lead to the world.',
      body: R`### Britain's advantages
| Advantage | Example |
|---|---|
| **Resources** | Coal and iron ore close together |
| **People** | Engineers, inventors, investors |
| **Money** | Banks that lend to business |
| **Transport** | Rivers, canals, ports, and then railroads |
| **Politics** | A stable **Parliament** in which commercial interests had a voice |

Three industries led: **textiles**, **iron and steel**, and **transport**.

### Parliament helps
Britain's change came mainly from **private initiative**. Still, laws mattered:
- **Patents** and money prizes rewarded inventors.
- In **1846**, Parliament ended the **Corn Laws**, which had kept grain expensive. Landowners lost. Factory owners and city workers gained cheaper bread.

### Showing off: 1851
At the **Great Exhibition** in London, about six million visits were made to the **Crystal Palace**, a huge hall of iron and glass. It was an advertisement for British industry, and about **free trade**.

### Try it
Where would *you* build a cotton mill? Switch from water to steam, and see how the best place moves. This is why coalfields became cities.`,
      blocks: [sim('mill-site-lab')],
      precheck: ask('Who led industrialization in Britain?',
        ['Mostly private inventors and investors', 'The state helped with laws, but it didn’t run the industry.'],
        ['The army', 'It bought goods, but it didn’t lead.'],
        ['The Church of England', 'It had no such role.'],
        ['Foreign governments', 'Britain was ahead of them.']),
      checkpoints: [
        ask('Why did the repeal of the Corn Laws in 1846 matter for industry?',
          ['Bread became cheaper, and it showed the power of business interests', 'The interests of factory owners won against those of landowners.'],
          ['It banned the import of cotton', 'It was about grain.'],
          ['It gave workers the vote', 'It had nothing to do with voting.'],
          ['It closed the coal mines', 'It was a trade law.']),
        ask('Why did steam power move industry away from hill rivers?',
          ['An engine can run wherever coal can be delivered', 'Mills no longer needed falling water.'],
          ['Steam engines worked only near the sea', 'They worked in many places.'],
          ['Rivers dried up', 'The change was in technology.'],
          ['Workers refused to live near water', 'Jobs decided where people lived.'])],
      revisit: 'Britain: coal, iron, inventors, banks, transport and Parliament. Private initiative led. Corn Laws repealed in 1846. Great Exhibition, 1851. Steam moved mills from rivers to coalfields and cities.',
    },
    {
      id: '6.2b', ced: 'KC-3.1.II.A, KC-3.1.II.C, KC-3.2.V', title: 'The Continent: Leaders and Latecomers', minutes: 7,
      summary: 'France industrialized slowly with help from the state, and Prussia used a customs union and railroads. Eastern and southern Europe lagged, because of geography, landlords and serfdom.',
      body: R`### Three speeds
| Region | What happened |
|---|---|
| **France** | Gradual growth, **government support**, many small workshops survive |
| **Prussia and Germany** | A late start, then very fast |
| **East and south** | Lag behind until late in the century |

### How the state helped
- **France** planned its main railroad lines from Paris.
- **Prussia** led the **Zollverein** (**1834**), a customs union of German states. Before, goods paid a toll at border after border. Now they moved freely inside the union.
- The economist **Friedrich List** argued for **tariffs**. A young industry, he said, needs protection until it can compete with Britain.

### Why others lagged
1. **Geography:** little coal, bad roads, few rivers for ships
2. **Landowners** who held power and didn't want change
3. **Serfdom**, until **1861** in Russia: people couldn't move to factory jobs
4. **Little help** from the government

### Hunger in an age of machines
Old ways of farming still meant famine. In the "**Hungry '40s**," harvests failed in many countries. In **Ireland**, a disease destroyed the **potato** from **1845**. About **one million** people died, and more than a million left. Ireland was part of the richest industrial state in the world, but most people were poor tenants who depended on one crop. Food was still **exported** during the famine.`,
      blocks: [sort('Help or hold back? What did it do to industry?', ['Helped', 'Held back'],
        ['The Zollverein removes tolls between German states', 'Helped', 'Goods could cross borders freely.'],
        ['Serfs may not leave the land', 'Held back', 'Factories couldn’t find workers.'],
        ['The French state plans railroad lines', 'Helped', 'Government support was typical of the Continent.'],
        ['A region has no coal and few roads', 'Held back', 'Power and transport were too expensive.'],
        ['A tariff protects a new steel mill from British steel', 'Helped', 'This was List’s argument.'],
        ['Great landowners block reform', 'Held back', 'They feared losing cheap labor.'])],
      precheck: ask('What was the Zollverein?',
        ['A customs union of German states led by Prussia', 'It removed tolls inside the union from 1834.'],
        ['A workers’ party', 'It was an economic agreement.'],
        ['A secret society of students', 'It was made by governments.'],
        ['A German army', 'It was about trade.']),
      checkpoints: [
        ask('Why did Friedrich List support tariffs?',
          ['New industries needed protection from stronger British ones', 'Later they could compete freely.'],
          ['He wanted to help British factories', 'The tariffs were aimed against them.'],
          ['He believed that all trade was bad', 'He wanted free trade inside Germany.'],
          ['He wanted to bring back serfdom', 'His aim was a modern economy.']),
        ask('Which factor explains both slow industry in Russia and its shortage of factory workers before 1861?',
          ['Serfdom', 'Serfs were tied to the land.'],
          ['The Corn Laws', 'These were British.'],
          ['The Great Exhibition', 'It took place in London.'],
          ['A lack of farmland', 'Russia had a great deal of land.'])],
      revisit: 'France: gradual, state support. Prussia: Zollverein, 1834, railroads, List’s tariffs. East and south: geography, landlords, serfdom, weak governments. Irish famine from 1845: about a million dead, over a million emigrants.',
    },
    {
      id: '6.3a', ced: 'KC-3.1.III.A–B, KC-3.2.IV.B', title: 'The Second Industrial Revolution', minutes: 6,
      summary: 'From about 1870 to 1914, steel, electricity, chemicals and oil took over from iron, steam and cotton. New transport and communication tied countries together and created a world economy.',
      body: R`### First wave, second wave
| | First, to about 1870 | Second, c. 1870–1914 |
|---|---|---|
| **Materials** | Iron, cotton | **Steel**, chemicals |
| **Power** | Water, steam | **Electricity**, oil |
| **Leaders** | Britain | **Germany**, the U.S., Britain |
| **Firms** | Family firms | Large companies |

### Inventions and what they did
- **Bessemer process** (1850s): cheap **steel** for rails, ships and buildings. **Krupp**, in Essen, became a giant of steel and weapons.
- **Railroads and steamships:** lower costs. **Refrigerated** ships and rail cars brought meat from far away.
- **Telegraph, telephone, radio:** news in minutes, not weeks.
- **Streetcars and bicycles:** workers could live farther from the factory.
- **Internal combustion engine:** cars, and from **1903** airplanes.

### Effects
1. **National economies:** One country becomes one market.
2. **A global economy:** Grain from Russia and America competes with local farms.
3. **More cities.**
4. **New industries:** chemicals, electrical goods, cars, travel, professional sport.

By **1914**, factories and machines were the main way to make goods in the industrial countries.

**A common mistake:** The Second Industrial Revolution isn't only "more of the same." It depended much more on **science** and on **big capital**.`,
      blocks: [sort('First or second Industrial Revolution?', ['First', 'Second'],
        ['Cotton mills run on water and steam', 'First', 'Textiles led the first wave.'],
        ['Electric streetcars cross the city', 'Second', 'Electricity belongs to the second wave.'],
        ['Chemical firms make new dyes', 'Second', 'German firms led in chemicals.'],
        ['Britain is far ahead of everyone', 'First', 'Germany and the U.S. caught up later.'],
        ['Steel replaces iron in rails and ships', 'Second', 'The Bessemer process made steel cheap.'],
        ['Canals carry coal to the first factories', 'First', 'Railroads came after them.'])],
      precheck: ask('Which industries led the Second Industrial Revolution?',
        ['Steel, electricity and chemicals', 'They depended on science and large investments.'],
        ['Wool and wood', 'These are older industries.'],
        ['Silk and spices', 'These were goods of early trade.'],
        ['Cotton and canals', 'They belong to the first wave.']),
      checkpoints: [
        ask('How did refrigerated ships change Europe?',
          ['Cheap meat from other continents reached the cities', 'Diet improved, and local farmers faced competition.'],
          ['They ended the use of coal', 'The ships still burned coal.'],
          ['They made cities smaller', 'Better food supply helped cities to grow.'],
          ['They stopped all emigration', 'Emigration was high in these years.']),
        ask('Which claim about the Second Industrial Revolution is best supported?',
          ['It joined distant places into one world economy', 'Railroads, steamships and the telegraph linked markets.'],
          ['It took place only in Britain', 'Germany and the U.S. were leaders.'],
          ['It reduced the size of companies', 'Companies became much larger.'],
          ['It ended before 1850', 'It dates from about 1870.'])],
      revisit: 'Second wave, 1870–1914: steel, electricity, chemicals, oil. Germany and the U.S. catch up. Bessemer, Krupp. Railroads, steamships, telegraph and refrigeration build national and world markets. Science and big capital matter more.',
    },
    {
      id: '6.3b', ced: 'KC-3.1.III.C, KC-3.2.II.A, KC-3.2.IV.A', title: 'Booms, Busts and Shoppers', minutes: 7,
      summary: 'After 1873, prices fell and business swung between boom and crisis. Firms and governments answered with cartels, banks and tariffs. At the same time, mass marketing turned more people into consumers.',
      body: R`### Managing an unstable market
From **1873**, Europe went through years of falling prices and sudden crises. Free markets looked dangerous. So people tried to control them:

| Tool | How it works |
|---|---|
| **Monopoly or cartel** | Firms join, or agree on prices |
| **Banks** | Large banks finance and guide industry, above all in Germany |
| **Tariffs** | Taxes on imports protect farmers and factories |

Germany raised tariffs in **1879**. France followed in **1892**. Britain stayed with **free trade**.

### Germany
Industry helped **Prussia** to lead German **unification** in 1871 (Unit 7). The new empire supported industry with railroads, tariffs and technical schools. By the 1890s, it made more **steel** than Britain.

### More people, longer lives
- Better harvests and **commercial farming** gave more food.
- **Infant mortality** fell, and **life expectancy** rose.
- Europe's population grew from about **190 million** in 1800 to over **400 million** in 1900.

### The age of the consumer
- **Department stores** had fixed prices and large windows. The Bon Marché in Paris is the famous example.
- **Catalogs** and **advertising** reached people in small towns.
- New goods: ready-made **clothes**, canned **food**, sewing machines, bicycles.

### Try it
Watch Europe's share of the world's manufacturing. Then ask what the figures *don't* show.`,
      blocks: [sim('world-share-lab')],
      precheck: ask('Why did many governments raise tariffs after 1873?',
        ['To protect farmers and factories from falling prices and imports', 'Cheap grain and goods came from abroad.'],
        ['To make foreign goods cheaper', 'A tariff makes them more expensive.'],
        ['To end all industry', 'They wanted to protect it.'],
        ['Because Britain ordered it', 'Britain itself kept free trade.']),
      checkpoints: [
        ask('What is a cartel?',
          ['A group of firms that agree on prices or output', 'It limits competition between them.'],
          ['A union of workers', 'This is a trade union.'],
          ['A tax on imports', 'This is a tariff.'],
          ['A large shop with fixed prices', 'This is a department store.']),
        ask('What was new about department stores?',
          ['Fixed prices and mass advertising for a wide public', 'Shopping became a leisure activity.'],
          ['They sold only to nobles', 'They aimed at the middle class and later at others.'],
          ['They let customers pay with grain', 'They sold for money at set prices.'],
          ['They made all goods by hand', 'Mass production filled their shelves.'])],
      revisit: 'After 1873: falling prices, then cartels, big banks and tariffs (Germany 1879, France 1892). German steel passed Britain’s in the 1890s. Population over 400 million by 1900. Department stores, catalogs and advertising created mass consumers.',
    },
    {
      id: '6.4a', ced: 'KC-3.2.I, KC-3.2.II.B', title: 'New Classes, Crowded Cities', minutes: 8,
      summary: 'Industry created a self-aware middle class and working class. Cities grew faster than their houses and sewers. Observers such as Andrew Ure and Friedrich Engels saw the same factories and disagreed completely.',
      body: R`### Two classes
| | Bourgeoisie | Proletariat |
|---|---|---|
| **Who** | Owners, bankers, lawyers, doctors | Wage workers |
| **Lives from** | Property, education | Selling labor |
| **Joins** | Charities, clubs, political groups | **Mutual aid societies**, **trade unions** |

A **mutual aid society** collected a small sum each week and paid when a member was sick or died. It was insurance before the state offered any.

In the **less industrial** east and south, **landowning elites** stayed in power into the 1900s.

### Cities
People left the land for work. The cities had too few houses, dirty water and smoke. The **villages** suffered too: they lost their young workers and much of their community life.

### Two witnesses
**Andrew Ure**, a professor who admired factories, wrote in 1835 that the factory gave a worker "good, unfailing wages, besides a healthy workshop."

**Friedrich Engels**, the son of a factory owner, described Manchester in 1845 as "this Hell upon Earth." He said that its horrors belonged "to the industrial epoch."

${steps({ title: 'Compare the two sources. How do their arguments about factory life differ, and why?', steps: [
        { title: 'Main idea of each', body: 'Ure: factories make work lighter and pay better. Engels: industry has created terrible living conditions.' },
        { title: 'What does each one look at?', body: 'Ure looks inside the factory, at machines and wages. Engels walks through the streets where the workers live.' },
        { title: 'Point of view', body: 'Ure defended manufacturers against critics. Engels was a socialist who wanted to prove that the system had failed.' },
        { title: 'Use the difference', body: 'Both can contain facts. Together they show that wages alone don’t measure the quality of life.' }],
        answer: 'They disagree because they look at different places and serve different aims.' })}`,
      blocks: [],
      precheck: ask('What does “proletariat” mean?',
        ['The class of wage workers', 'They live by selling their labor.'],
        ['The owners of factories', 'They belong to the bourgeoisie.'],
        ['The landowning nobility', 'They are the old elite.'],
        ['The members of Parliament', 'This is a political body.']),
      checkpoints: [
        ask('What was the purpose of a mutual aid society?',
          ['To help members in sickness or death with money that all had paid in', 'It worked as a workers’ insurance.'],
          ['To lend money to factory owners', 'It served workers.'],
          ['To organize dances for the nobility', 'It was a working-class institution.'],
          ['To run the police', 'This was a task of the state.']),
        ask('Which fact is most important for judging Ure’s account?',
          ['He wrote to defend the factory system against its critics', 'His purpose shapes what he includes.'],
          ['He wrote in English', 'The language doesn’t explain his view.'],
          ['He lived in the 1800s', 'So did his opponents.'],
          ['His book has many pages', 'Length says nothing about point of view.'])],
      revisit: 'Bourgeoisie: property, clubs, charity. Proletariat: wages, mutual aid societies, trade unions. In the east and south, landowners kept power. Cities were overcrowded, and villages lost workers. Ure praised factories; Engels condemned Manchester.',
    },
    {
      id: '6.4b', ced: 'KC-3.2.III', title: 'Family, Work Laws and Free Time', minutes: 6,
      summary: 'Middle-class families built an ideal of the home, with a wife in charge of it. Laws slowly limited the work of children and women, wages rose, and by 1900 many workers had some free time.',
      body: R`### The middle-class home
- The **nuclear family** (parents and children) became the center.
- The **cult of domesticity** gave each sex its own sphere: men in **public** life, women at **home**.
- It was an **ideal**. Most working-class women had to earn money, as servants, in factories or at home.

### Marriage
Money still mattered in every class. But the idea of **companionate marriage**, a union based on affection, spread from the middle class to workers.

### British laws on work
| Law | What it did |
|---|---|
| **Factory Act, 1833** | No children **under 9** in textile mills; limits on hours for those under 18; **inspectors** |
| **Mines Act, 1842** | No women, girls or boys **under 10** underground |
| **Ten Hours Act, 1847** | Ten hours a day for **women and teenagers** in textile mills |

The inspectors matter. A law without control changes little.

### Better lives by 1900
Four causes, all from the course:
1. **higher wages**
2. laws on **child and female labor**, and social programs
3. a better **diet**
4. more access to **birth control**, so families became smaller

### Free time
With shorter hours came **leisure**: parks, beaches, theaters, museums, sports clubs and football grounds. People spent it more and more with the **family or small groups**. A train ticket to the sea was now possible for a worker's family.`,
      blocks: [timeline('Protecting workers in Britain', [1833, 'The Factory Act bans children under 9 from textile mills'], [1842, 'The Mines Act keeps women and young children out of the pits'], [1847, 'The Ten Hours Act limits the day of women and teenagers'], [1911, 'National Insurance supports sick workers'])],
      precheck: ask('What was the “cult of domesticity”?',
        ['An ideal that women belong in the home and men in public life', 'It was strongest in the middle class.'],
        ['A new church for servants', 'It isn’t a religion.'],
        ['A law against women’s work', 'It was an ideal, not a law.'],
        ['A fashion for large houses', 'It is about the roles of men and women.']),
      checkpoints: [
        ask('Why was the Factory Act of 1833 stronger than earlier laws?',
          ['It sent inspectors to check the mills', 'Earlier rules were easy to ignore.'],
          ['It gave children the vote', 'It was about work.'],
          ['It closed all textile mills', 'It limited child labor in them.'],
          ['It applied to every country in Europe', 'It was a British law.']),
        ask('Which evidence shows that the ideal of domesticity didn’t fit everyone?',
          ['Many working-class women had to earn wages', 'Their families couldn’t live on one income.'],
          ['Middle-class homes had parlors', 'This fits the ideal.'],
          ['Books praised mothers', 'This spreads the ideal.'],
          ['Men worked outside the home', 'This is part of the ideal.'])],
      revisit: 'Domesticity and separate spheres: a middle-class ideal. Companionate marriage spread. Acts of 1833 (inspectors), 1842 (mines) and 1847 (ten hours). By 1900: better wages, diet, laws and birth control, and more leisure.',
    },
    {
      id: '6.5', ced: 'KC-3.3.I.C, KC-3.4.I', title: 'Conservatism and the Concert of Europe', minutes: 6,
      summary: 'Conservatives believed that people aren’t perfect, so tradition, monarchy and religion must hold society together. Under Metternich, the great powers worked together to stop liberal and nationalist revolutions.',
      body: R`### The conservative idea
**Human nature can't be made perfect.** So it is dangerous to rebuild society from a plan. Trust what has lasted: **monarchy, Church, family, tradition**.

| Thinker | Main point |
|---|---|
| **Edmund Burke** | Change slowly; society joins the dead, the living and the unborn |
| **Joseph de Maistre** | Only throne and altar can hold people in order |
| **Klemens von Metternich** | The great powers must act **together** against revolution |

In 1820, Metternich, the foreign minister of Austria, named the disease of his time in one word: "**presumption**." Too many people thought that their own reason was better than old institutions.

### The Concert of Europe
After 1815, the great powers met in **congresses** to keep the peace and the **status quo**, the existing order.

| Year | Action |
|---|---|
| **1819** | **Carlsbad Decrees**: censorship and control of universities in Germany |
| **1821** | Austrian troops end a revolt in **Naples** |
| **1823** | French troops restore the king in **Spain** |

### Was it a success?
- **Yes:** There was no general war between the great powers until the **Crimean War** (1853).
- **No:** The ideas survived in secret societies, newspapers and universities. **Britain** soon refused to join in when troops were sent against revolts.
- **It cracked early:** In the **Greek War of Independence** (1821–1832), Britain, France and Russia *helped* the rebels against the Ottoman Empire.`,
      blocks: [sort('Would Metternich approve?', ['Yes', 'No'],
        ['Censors read newspapers before they are printed', 'Yes', 'The Carlsbad Decrees did this.'],
        ['Students call for one German nation', 'No', 'Nationalism threatened Austria, an empire of many peoples.'],
        ['Austrian troops put a king back in power', 'Yes', 'This happened in Naples in 1821.'],
        ['A country writes a constitution after a revolt', 'No', 'It came from below, by revolution.'],
        ['Great powers meet to keep the borders of 1815', 'Yes', 'This is the Concert of Europe.'],
        ['Greeks rise against their ruler, the sultan', 'No', 'He feared every example of revolt.'])],
      precheck: ask('What did conservatives think about human nature?',
        ['People can’t be made perfect, so tradition is needed', 'This is the base of the ideology.'],
        ['People become perfect through revolution', 'They feared this belief.'],
        ['People are machines', 'This isn’t a conservative idea.'],
        ['People need no government', 'This is anarchism.']),
      checkpoints: [
        ask('Why was nationalism a special danger for Austria?',
          ['The empire ruled many peoples who might want their own states', 'Germans, Hungarians, Italians, Czechs and others lived in it.'],
          ['Austria had no army', 'It had a large one.'],
          ['Everyone in the empire spoke one language', 'The opposite was true.'],
          ['Austria was a republic', 'It was a monarchy.']),
        ask('What does the Greek War of Independence show about the Concert?',
          ['The powers put their own interests above the common rule against revolution', 'Three of them helped the rebels.'],
          ['The Concert always acted as one', 'The powers were divided over Greece.'],
          ['Metternich led the Greek army', 'He opposed the revolt.'],
          ['Greece joined Austria', 'It became an independent state.'])],
      revisit: 'Conservatism: human nature isn’t perfectible; trust monarchy, Church and tradition. Burke, de Maistre, Metternich. Concert of Europe: Carlsbad Decrees 1819, Naples 1821, Spain 1823. Greece and Britain’s doubts weakened it.',
    },
    {
      id: '6.6a', ced: 'KC-3.4.I.C–D', title: 'Revolts and the Revolutions of 1848', minutes: 8,
      summary: 'Liberals and nationalists rose again and again after 1815. In 1848, hunger and anger brought revolution to much of Europe. Almost all of these revolts failed, but they broke the Concert of Europe.',
      body: R`### Early revolts
| Revolt | Result |
|---|---|
| **Greece**, 1821–1832 | Independence |
| **Decembrists**, Russia, 1825 | Officers ask for a constitution; the tsar crushes them |
| **July Revolution**, France, 1830 | Charles X falls; **Louis-Philippe** becomes a limited king |
| **Poland**, 1830–1831 | Russia crushes the revolt |

### 1848: why everywhere at once?
1. **Economic hardship:** bad harvests, high bread prices, no work
2. **Political anger:** few people could vote, and the press was censored
3. **News** traveled quickly by newspaper, railroad and telegraph

### What happened
- **France (February):** The king flees, and a republic is declared. In **June**, workers in Paris revolt and are shot down. In December, **Louis-Napoleon** is elected president. By 1852 he is emperor.
- **Austria (March):** **Metternich flees.** Hungary fights for independence. Russian troops help to defeat it in 1849.
- **German states:** The **Frankfurt Parliament** offers the Prussian king a crown. He refuses to take it from the people.
- **Italy:** Revolts against Austria fail.

### Why did they fail?
- **Divided classes:** Middle-class liberals wanted a constitution. Workers wanted bread and jobs. After June, the liberals were afraid of the workers.
- **Divided nations:** Germans, Czechs and Hungarians had different aims.
- **Loyal armies:** The kings waited, and then used their soldiers.

### What stayed?
**Serfdom** ended in Austria. France kept votes for all men. Prussia had a constitution. And the lesson for nationalists was that speeches weren't enough. The next unifiers used **states and armies** (Unit 7).`,
      blocks: [timeline('From 1815 to 1849', [1815, 'The Congress of Vienna ends'], [1819, 'The Carlsbad Decrees'], [1825, 'The Decembrists revolt in Russia'], [1830, 'The July Revolution in Paris'], [1848, 'Metternich flees from Vienna'], [1849, 'Russian troops help to defeat Hungary'])],
      precheck: ask('What triggered the revolutions of 1848?',
        ['Economic hardship and anger at the political order', 'Hunger and demands for rights came together.'],
        ['A war between Britain and Russia', 'The Crimean War came later.'],
        ['The death of Napoleon', 'He died in 1821.'],
        ['The invention of the airplane', 'This came in 1903.']),
      checkpoints: [
        ask('How did the June Days in Paris weaken the revolutions?',
          ['They turned middle-class liberals against the workers', 'The two groups no longer worked together.'],
          ['They brought Metternich back to power', 'He never returned to office.'],
          ['They gave Hungary its independence', 'Hungary was defeated in 1849.'],
          ['They ended all famine', 'They were a violent conflict over work.']),
        ask('Why did the king of Prussia refuse the crown of the Frankfurt Parliament?',
          ['He didn’t want power that came from an elected assembly', 'He believed in rule by the grace of God.'],
          ['He was already emperor of France', 'This was Louis-Napoleon’s later title.'],
          ['The crown was offered by Russia', 'It came from German deputies.'],
          ['He had joined the workers', 'He stood against the revolution.'])],
      revisit: 'Greece 1821, Decembrists 1825, July Revolution 1830, Poland 1830. 1848: hunger plus political anger. Failures: classes and nations divided, armies loyal. Results: end of serfdom in Austria, end of the Concert, a turn to states and armies.',
    },
    {
      id: '6.6b', ced: 'KC-3.4.II.D', title: 'Russia: Reform from Above', minutes: 6,
      summary: 'After losing the Crimean War, Alexander II freed the serfs in 1861. Later ministers pushed for industry and land reform. The changes went too far for some people and not far enough for others, and in 1905 there was a revolution.',
      body: R`### Defeat brings reform
Russia lost the **Crimean War** (1853–1856) at home, against armies from far away. It had few railroads, old weapons and an army of serfs. **Alexander II** concluded that Russia had to modernize.

### The reformers
| Reformer | What he did |
|---|---|
| **Alexander II** | Freed the **serfs** (1861); new courts and local councils (**zemstvos**, 1864) |
| **Sergei Witte** | **Trans-Siberian Railroad**, foreign loans, the gold standard (1890s) |
| **Peter Stolypin** | After 1905: helped peasants to own their own farms; harsh police rule |

### The problem with emancipation
More than **20 million** serfs became free. But:
- They had to **pay** for the land over **49 years**.
- They often got less land than they had farmed before.
- The village community, the **mir**, controlled the land and the payments. So it was hard to leave.

### The reform trap
The tsar wanted modern **industry** without giving up **autocracy** (rule by one person without limits).

1. Reform raises **hopes**.
2. The hopes are **disappointed**.
3. Radicals turn to **violence**. In **1881**, a group called the People's Will killed Alexander II.
4. The next tsar turns to **repression**.

### 1905
Fast industrial growth brought angry workers. Then Russia **lost a war against Japan**. In January 1905, soldiers shot at a peaceful march in St. Petersburg (**Bloody Sunday**). Strikes spread across the country. **Nicholas II** promised a parliament, the **Duma**, in the **October Manifesto**. Soon he limited its power again.`,
      blocks: [timeline('Reform and revolution in Russia', [1825, 'The Decembrist revolt'], [1856, 'Russia loses the Crimean War'], [1861, 'Alexander II frees the serfs'], [1881, 'Alexander II is assassinated'], [1891, 'Work begins on the Trans-Siberian Railroad'], [1905, 'Bloody Sunday and the October Manifesto'])],
      precheck: ask('Why did Alexander II free the serfs?',
        ['The Crimean War had shown that Russia was too weak', 'A modern army and economy needed free people.'],
        ['The serfs had won a war against him', 'The reform came from above.'],
        ['Britain had conquered Moscow', 'The war took place mostly in Crimea.'],
        ['He wanted a republic', 'He remained an autocrat.']),
      checkpoints: [
        ask('Why were many peasants unhappy after 1861?',
          ['They had to pay for the land and stayed tied to the village', 'Freedom came with heavy debts.'],
          ['They were sent to Britain', 'This didn’t happen.'],
          ['They lost the right to vote', 'They didn’t have it before.'],
          ['Serfdom was brought back', 'It wasn’t.']),
        ask('What pattern links 1861, 1881 and 1905?',
          ['Limited reforms raised hopes, and disappointment led to unrest', 'The tsars wanted change without giving up power.'],
          ['Each year Russia won a great war', 'It lost in 1856 and 1905.'],
          ['Each year brought a new parliament', 'Only 1905 brought the Duma.'],
          ['Each year the serfs were freed again', 'This happened once.'])],
      revisit: 'Crimean defeat, then reform: serfs freed in 1861 with 49 years of payments, zemstvos in 1864. Witte: railroad and industry. Alexander II killed in 1881. 1905: war with Japan, Bloody Sunday, October Manifesto, Duma. Stolypin: land reform and repression.',
    },
    {
      id: '6.7', ced: 'KC-3.3.I, KC-3.6.II.C', title: 'Ideologies of Change', minutes: 9,
      summary: 'Liberals wanted rights and limited government. Radicals wanted votes for all men. Socialists wanted to share wealth, and Marx said that history would bring this about. Anarchists wanted no government at all.',
      body: R`### The map of ideas
| Ideology | Main goal | Names |
|---|---|---|
| **Liberalism** | Rights, constitutions, free trade | Bentham, **Mill**, Anti-Corn Law League |
| **Radicalism** | **All men** vote; some add women | **Chartists**, Flora Tristan |
| **Utopian socialism** | Model communities based on cooperation | Saint-Simon, Fourier, **Owen** |
| **Marxism** | Workers' revolution, no private ownership of industry | **Marx**, Engels, Zetkin, Luxemburg |
| **Anarchism** | No state; free cooperation | **Bakunin**, Sorel |

### Listen to them
**John Stuart Mill**, *On Liberty* (1859), on when society may use force:
> "…the only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others."

**Chartist petition** (1838), on the Reform Act of 1832, which gave the vote to the middle class:
> It "effected a transfer of power from one domineering faction to another, and left the people as helpless as before."

**Marx and Engels**, *The Communist Manifesto* (1848):
> "The history of all hitherto existing societies is the history of class struggles."

### Marx in four steps
1. History is moved by the **economy** and by **class conflict**.
2. Under capitalism, owners keep the **extra value** that workers create.
3. Workers become poorer and more **aware** of being a class.
4. They make a **revolution**. In the end, there are no classes.

Marx called this **scientific**, because he believed in laws of history. It is **deterministic**: the result must come. He called earlier socialists "utopian" because they hoped that the rich would agree.

### Liberals weren't democrats
Many liberals feared the poor. They wanted votes only for men with **property or education**. So don't write "liberals wanted democracy" without a date and a country.`,
      blocks: [sort('Who would say it?', ['Conservative', 'Liberal', 'Marxist', 'Anarchist'],
        ['The state may limit me only to protect others', 'Liberal', 'This is Mill’s principle.'],
        ['Workers must take over the factories by revolution', 'Marxist', 'Class struggle leads to it.'],
        ['Every form of government should disappear', 'Anarchist', 'Bakunin argued this.'],
        ['Old institutions carry the wisdom of centuries', 'Conservative', 'This is close to Burke.'],
        ['Taxes on imported grain should end', 'Liberal', 'The Anti-Corn Law League wanted free trade.'],
        ['History moves by laws, through conflict between classes', 'Marxist', 'Marx called this scientific socialism.'])],
      precheck: ask('What did all socialists want?',
        ['A fairer division of wealth and resources', 'They disagreed about the way to get it.'],
        ['More power for the nobility', 'They opposed old and new elites.'],
        ['An end to all machines', 'They wanted workers to benefit from industry.'],
        ['A return to serfdom', 'They wanted the opposite.']),
      checkpoints: [
        ask('How did Marx differ from the utopian socialists?',
          ['He expected change through class struggle, not through model communities', 'He claimed to have found laws of history.'],
          ['He supported private ownership of factories', 'He wanted to end it.'],
          ['He wanted a stronger monarchy', 'He expected the state to serve the ruling class.'],
          ['He believed that nothing would ever change', 'He expected a revolution.']),
        ask('Why did the Chartists criticize the Reform Act of 1832?',
          ['It gave the vote to the middle class and left workers out', 'They called for votes for all men.'],
          ['It gave the vote to all workers', 'Workers were still excluded.'],
          ['It ended Parliament', 'It changed how members were elected.'],
          ['It was written by Karl Marx', 'He was 14 years old then.'])],
      revisit: 'Liberals: rights, free trade, limited vote (Mill). Chartists: all men vote. Utopian socialists: model communities (Owen). Marx: class struggle, scientific and deterministic. Anarchists: no state (Bakunin). Liberals weren’t always democrats.',
    },
    {
      id: '6.8', ced: 'KC-3.3.III', title: 'Movements for Reform', minutes: 6,
      summary: 'Workers formed unions and then parties. Feminists fought for legal rights, education, better work and the vote. Religious and private groups fought against slavery, alcohol and poverty.',
      body: R`### Workers
**Union → party** is the usual path.

| Party | Country |
|---|---|
| **Social Democratic Party (SPD)** | Germany: the largest party in parliament by **1912** |
| **Labour Party** | Britain: from **1900**, built by the unions |
| **Social Democratic Labor Party** | Russia: illegal; splits in **1903** into Bolsheviks and Mensheviks |

These were **mass parties**. They had members, newspapers, clubs and offices, not only a few rich gentlemen. Conservatives and liberals had to copy them.

### Women
| Name | Fight |
|---|---|
| **Flora Tristan** | Joined women's rights with workers' rights (1840s) |
| **Barbara Smith Bodichon** | Property rights for married women; a women's college |
| **Josephine Butler** | Against laws that punished only women for prostitution |
| **Emmeline Pankhurst** | Votes: the **WSPU** (1903), "Deeds, not words" |

The Pankhursts and their followers, the **suffragettes**, broke windows and went on hunger strike in prison. Other women, the **suffragists**, used only legal ways. In Britain, women over 30 got the vote in **1918**.

### Religious and private groups
- The **abolitionists** pushed Britain to end the slave trade (**1807**) and slavery in most of its empire (**1833**).
- The **temperance** movement fought against alcohol.
- **Sunday schools** taught poor children to read.

### Sourcing tip
Before you use a reform source, ask **who the audience was**. A petition to Parliament sounds polite and loyal. A speech to supporters is sharper. The same person can write both.`,
      blocks: [cards(
        ['SPD', 'German Social Democrats, the largest party in parliament by 1912'],
        ['Emmeline Pankhurst', 'WSPU, 1903, militant campaign for the vote'],
        ['Josephine Butler', 'Campaigned against laws that punished only women'],
        ['Barbara Smith Bodichon', 'Property rights and education for women'],
        ['Flora Tristan', 'Linked women’s rights and workers’ rights'],
        ['Temperance movement', 'Campaign against alcohol'],
      )],
      precheck: ask('What makes a party a “mass” party?',
        ['Many members, newspapers and local offices', 'It organizes ordinary people, not only a small elite.'],
        ['It meets in a church', 'This isn’t the meaning.'],
        ['It has only noble members', 'Older groups were like this.'],
        ['It has no program', 'Mass parties had clear programs.']),
      checkpoints: [
        ask('How did the WSPU differ from earlier suffrage groups?',
          ['It used militant methods such as breaking windows', 'Its members were called suffragettes.'],
          ['It opposed votes for women', 'This was its main demand.'],
          ['It was led by Metternich', 'He had died in 1859.'],
          ['It worked only in Russia', 'It was British.']),
        ask('Why did conservatives and liberals begin to organize like the socialists?',
          ['More men could vote, so parties had to reach millions of people', 'Wider suffrage changed politics.'],
          ['The number of voters fell', 'It rose.'],
          ['Socialists had banned other parties', 'They were in opposition.'],
          ['They wanted to end elections', 'They wanted to win them.'])],
      revisit: 'Unions became parties: SPD, Labour, Russian Social Democrats. Mass parties followed wider voting. Tristan, Bodichon, Butler, Pankhurst and the WSPU. Abolition (1807, 1833), temperance, Sunday schools. Ask who the audience was.',
    },
    {
      id: '6.9', ced: 'KC-3.3.II', title: 'Governments Step In', minutes: 10,
      summary: 'Liberal governments began with laissez-faire and slowly accepted that they had to act. They built sewers, rebuilt cities, set up police forces, insured workers and sent children to school.',
      body: R`### From laissez-faire to intervention
**Laissez-faire** means that the state stays out of the economy. By 1900, even liberals accepted laws on health, work and insurance. Why?

1. **Fear** of disease and revolution
2. **Public opinion** and reformers
3. **Interest:** Healthy, educated people make better workers and soldiers.

### What changed in the cities
| Problem | Answer |
|---|---|
| **Dirty water, cholera** | **Edwin Chadwick's** report (1842); Public Health Act (1848); London's sewers (1860s) |
| **Narrow, crowded streets** | **Haussmann** rebuilds Paris (1853–1870): boulevards, parks, sewers |
| **Crime** | London's **police** (1829); prisons that aim to reform people |
| **Distance** | Public transport, street lights |

Haussmann's work also had a political use. Wide streets are hard to block with **barricades**. And many poor families had to move to the edge of the city.

### Social insurance
In the 1880s, **Bismarck** gave German workers insurance for **illness** (1883), **accidents** (1884) and **old age** (1889). He wanted to take voters away from the **socialists**. Britain followed with National Insurance in **1911**.

### Schools
Between about 1870 and 1900, many states made **elementary school compulsory**. The goals were **order**, **national feeling** and **economic growth**. In France, the Ferry laws of 1881–1882 made it free and secular.

### Be the detective: London, 1854
Most doctors blamed **bad air** for cholera. John Snow suspected the **water**. Find the pump. Then check whether removing its handle ended the outbreak.`,
      blocks: [sim('pump-lab'),
        sort('Which motive is strongest?', ['Health', 'Order', 'Votes and loyalty'],
          ['London builds sewers after cholera and the Great Stink', 'Health', 'The smell of 1858 reached Parliament itself.'],
          ['Paris gets wide streets that are hard to block', 'Order', 'Barricades had decided earlier revolts.'],
          ['Bismarck insures sick workers', 'Votes and loyalty', 'He wanted to weaken the socialists.'],
          ['London sets up a police force in 1829', 'Order', 'The city had grown too large for watchmen.'],
          ['Schools teach the national language and history', 'Votes and loyalty', 'Education builds national feeling.'],
          ['A law sets up boards to clean the streets', 'Health', 'This was the Public Health Act of 1848.'])],
      precheck: ask('What does laissez-faire mean?',
        ['The state stays out of the economy', 'Early liberals defended this idea.'],
        ['The state owns all factories', 'This is a form of socialism.'],
        ['The king decides all prices', 'This is the opposite.'],
        ['The Church runs the schools', 'This is about education.']),
      checkpoints: [
        ask('Why did Bismarck, a conservative, introduce social insurance?',
          ['To win workers away from the socialists', 'He also banned socialist meetings.'],
          ['He had become a Marxist', 'He fought against them.'],
          ['Britain had forced him to do it', 'Germany was first.'],
          ['He wanted to end industry', 'He supported it.']),
        ask('What does Snow’s data allow you to conclude?',
          ['The Broad Street pump was the likely source, but the outbreak was already fading when the handle came off', 'It separates the source from the effect of the action.'],
          ['Removing the handle saved the city at once', 'Deaths had already fallen from 127 to 30 a day.'],
          ['Bad air caused the cholera', 'The deaths cluster around one pump.'],
          ['All thirteen pumps were equally dangerous', 'Broad Street has 62 percent of the deaths nearest to it.'])],
      revisit: 'Liberalism moved from laissez-faire to intervention. Chadwick, sewers, Haussmann, police, prisons. Bismarck’s insurance: 1883, 1884, 1889. Compulsory schools for order, nation and growth. Snow’s map: a likely source, and care with cause and effect.',
    },
    {
      id: '6.10', ced: 'KC-3.1–3.4', title: 'Causation: Putting the Unit Together', minutes: 7,
      summary: 'A strong causation essay names a cause, explains how it led to the effect, and compares its weight with other causes. Technology was a powerful cause of change, but politics and ideas shaped the results.',
      body: R`### The task
A causation question asks **how** and **why**, not only *what*. For the top score, compare causes: which one mattered **most**, and where was it different?

### Useful chains
| Cause | Link | Effect |
|---|---|---|
| **Steam and railroads** | Work moves to coalfields and cities | New classes |
| **Crowded cities** | Disease and protest | Public health, police |
| **Wage work** | Shared problems | Unions, socialist parties |
| **French ideas** | Middle class wants a voice | 1830 and 1848 |

### Worked example
${steps({ title: 'Evaluate the extent to which industrialization changed politics in Europe, 1815–1914.', steps: [
        { title: 'Context', body: 'In 1815, kings and nobles had restored the old order, and most people had no vote.' },
        { title: 'Thesis', body: 'Industrialization changed politics to a great extent, because it created a working class that organized in unions and parties. But in Russia and much of southern Europe, landowners kept control into the 1900s.' },
        { title: 'Evidence 1', body: 'The SPD became the largest party in the German parliament by 1912. Bismarck had already answered with insurance laws.' },
        { title: 'Evidence 2', body: 'In Britain, factory owners won the repeal of the Corn Laws in 1846, and later the unions built the Labour Party.' },
        { title: 'Complexity', body: 'Not everything came from industry. The revolutions of 1848 also came from bad harvests and from the ideas of the French Revolution.' }],
        answer: 'The essay makes a claim about “how much,” supports it, and shows a limit.' })}

### Words that show causation
- **led to**, **made possible**, **forced**, **speeded up**
- **in the short term**, **in the long term**
- **a necessary condition**, but not **the only cause**

### Check yourself
Can you explain each arrow, in one sentence, without looking? Steel → railroads → world market → tariffs → cartels.`,
      blocks: [timeline('The unit in seven dates', [1815, 'The Congress of Vienna'], [1834, 'The Zollverein begins'], [1848, 'Revolutions across Europe'], [1851, 'The Great Exhibition in London'], [1861, 'Russia frees the serfs'], [1883, 'Bismarck’s first insurance law'], [1905, 'Revolution in Russia'])],
      precheck: ask('What does a causation essay need beyond a list of causes?',
        ['An explanation of how a cause led to the effect', 'The link between them earns the points.'],
        ['As many dates as possible', 'Dates alone explain nothing.'],
        ['A personal story', 'It needs historical evidence.'],
        ['A quotation in every sentence', 'Your own reasoning matters most.']),
      checkpoints: [
        ask('Which thesis is strongest?',
          ['Industrialization changed politics by creating an organized working class, though landowners kept power in the east', 'It has a claim, a reason and a limit.'],
          ['Many things changed in Europe in the 1800s', 'It is too general.'],
          ['Industrialization was interesting', 'This is an opinion without an argument.'],
          ['Railroads were invented, and people used them', 'It names a fact and no effect on politics.']),
        ask('Which statement adds complexity to an essay on 1848?',
          ['Economic hardship started the revolts, but national and class divisions explain their failure', 'It treats causes and results separately.'],
          ['The revolts took place in 1848', 'This is only a date.'],
          ['Everyone wanted the same thing', 'This is wrong, and it hides the divisions.'],
          ['Metternich was born in 1773', 'This isn’t relevant.'])],
      revisit: 'Causation: cause, link, effect, and weight. Industry built classes, classes built parties, and governments reacted. Limits: landowners in the east, harvests and French ideas in 1848. Use “led to,” “made possible” and “not the only cause.”',
    },
  ],
};

export default pack;
