/**
 * AP U.S. History Unit 6: Period 6, 1865–1898 — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics
 * 6.1–6.14, key concepts KC-6.1, KC-6.2 and KC-6.3). The CED names few people
 * and events, so the ones here are standard evidence for its key concepts.
 * Quotations are public domain: Carnegie 1889, the Omaha Platform and Pratt
 * 1892, Washington 1895, Harlan's dissent in Plessy and Bryan 1896.
 *
 * Two Apex simulations: trust-lab (horizontal and vertical integration, with
 * made-up dollar amounts) and wheat-debt-lab, whose prices are real (USDA
 * Bulletin 514, 1917: price on December 1, United States) and whose farm is
 * made up. McCreary's Gilded Age MicroSims cover other ground, so nothing here
 * is adapted from them.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });

const pack = {
  slug: 'ap-us-history/unit-6',
  subject: 'AP U.S. History',
  unit: 'Unit 6: Period 6, 1865–1898',
  examWeight: '10–17% of the exam',
  intro:
    'In one lifetime the United States went from farms and workshops to steel mills, railroads and crowded cities. This was the Gilded Age: shining on the surface, with hard problems underneath. ' +
    'Ask the same two questions of every topic. Who gained from industrial growth? And how did the people who didn’t gain fight back?',
  sections: [
    {
      id: '6.1–6.2',
      ced: 'KC-6.1.I.A, KC-6.1.III.A–B, KC-6.2.II.A',
      title: 'Westward Expansion: Economic Development',
      minutes: 9,
      summary:
        'Railroads, minerals and government policy opened the West. Machines let farmers grow far more, which pushed prices down. Farmers who depended on railroads and lenders organized to protect themselves.',
      body: String.raw`### What opened the West
| Cause | Example |
|---|---|
| **Government land** | Homestead Act (1862): 160 acres to people who farmed them for five years |
| **Railroad subsidies** | More than 100 million acres of federal land given to railroads |
| **Railroads** | The first transcontinental line was finished in **1869** |
| **Minerals** | Gold and silver built boomtowns such as Deadwood |

Railroads joined western farms, mines and ranches to eastern and world **markets**. New towns grew along the tracks.

### The farmer's problem
1. New machines, such as steam tractors and the combine, raised **output**.
2. More grain on the market pushed **prices down**.
3. Farmers had **borrowed** to buy land and machines. Their debts didn't shrink.
4. Many had only **one railroad** nearby, and it set the rates.

So farmers grew more than ever and many still lost money. That contradiction explains the politics at the end of this unit.

### How farmers responded
- **The Grange** (1867): social clubs that became **cooperatives**. Members bought and sold together to get better prices.
- **Farmers' Alliances** (1880s): larger regional groups. Black farmers formed the **Colored Farmers' Alliance**.
- **Granger laws:** states limited what railroads and grain warehouses could charge.

### Try it
The prices below are real. Move the year from 1881 to 1894 and watch how much **wheat** it takes to repay the same loan.`,
      blocks: [
        { type: 'sim', sim: 'wheat-debt-lab' },
        sort('Cause or effect of cheap wheat?', ['Cause', 'Effect'],
          ['New machines let one family harvest many more acres.', 'Cause', 'Output rose.'],
          ['Farmers joined cooperatives.', 'Effect', 'They tried to raise prices and cut costs.'],
          ['Railroads brought more farmland within reach of markets.', 'Cause', 'More land meant more wheat.'],
          ['Debts became harder to repay.', 'Effect', 'Each dollar took more wheat to earn.'],
          ['Food became cheaper for city families.', 'Effect', 'Low prices helped the people who bought food.']),
      ],
      precheck: ask('Why did many western farmers struggle even though they grew more than ever?',
        ['Larger harvests pushed prices down while debts stayed the same', 'They earned less for each bushel.'],
        ['Machines made farms less productive', 'Output rose a great deal.'],
        ['The government took their land for railroads', 'Railroads were given public land.'],
        ['There were no railroads to carry crops', 'Railroads reached them, and often charged high rates.']),
      checkpoints: [
        ask('Which best shows the federal government promoting western development?',
          ['It gave land to railroads and homesteaders', 'Subsidies and land grants drew companies and settlers west.'],
          ['It owned and ran the transcontinental railroads', 'Private companies did, with public help.'],
          ['It stopped the building of new towns', 'Its policies helped towns grow.'],
          ['It set the price of wheat', 'Prices were set by the market.']),
        ask('What was the main purpose of farm cooperatives?',
          ['To give farmers more power against railroads, banks and merchants', 'Buying and selling together improved their terms.'],
          ['To end the use of machines', 'Members wanted cheaper machines.'],
          ['To move farmers into cities', 'They wanted to keep farming.'],
          ['To support higher railroad rates', 'High rates were a main complaint.']),
      ],
      revisit:
        'Land laws, subsidies, railroads and minerals opened the West. Mechanization raised output and lowered prices. Debt and railroad rates squeezed farmers, who formed the Grange and the Alliances.',
    },
    {
      id: '6.3',
      ced: 'KC-6.2.II.B–E',
      title: 'Westward Expansion: Social and Cultural Development',
      minutes: 8,
      summary:
        'Migrants went west for land and independence. Their arrival, and the destruction of the bison, led to violent conflict. The government broke treaties and forced Native nations onto reservations, and many kept their cultures all the same.',
      body: String.raw`### Who moved west, and why
Most wanted **self-sufficiency**: their own land or their own wage.

- **Homesteaders** from the East and from Europe
- **Exodusters:** Black families who left the South for Kansas around 1879
- **Chinese workers**, who built much of the western railroad
- **Miners, ranchers and cowboys**, including Mexican vaqueros

### Conflict over land
The **bison** fell from tens of millions to a few hundred by the late 1880s. Plains nations had depended on them for food, clothing and shelter.

Mexican Americans lost land too. In New Mexico, **Las Gorras Blancas** cut the fences of people who had taken shared land.

### Government policy toward Native nations
| Policy | What it did |
|---|---|
| **Broken treaties** | The Fort Laramie Treaty (1868) promised the Black Hills to the Sioux. Gold was found, and the U.S. took them. |
| **Military force** | Wars across the Plains, ending with the killings at **Wounded Knee** (1890) |
| **Reservations** | Nations were confined and lost their **sovereignty** |
| **Dawes Act** (1887) | Split shared land into family plots and sold the rest to settlers |
| **Boarding schools** | Took children away to end their languages and customs |

Richard Pratt, who ran the Carlisle school, put the goal of **assimilation** in one line in 1892: "Kill the Indian in him, and save the man."

### Native nations held on
Resistance took more than one form.

- **Force:** the Sioux and Cheyenne defeated Custer at Little Bighorn in 1876.
- **Faith:** the **Ghost Dance** promised that the old life would return.
- **Everyday life:** families kept languages and ceremonies, and found new ways to support themselves.

The exam often asks for **both** halves: what the government did, and what Native people did in response.`,
      blocks: [
        sort('Government policy or Native response?', ['Government policy', 'Native response'],
          ['Shared land is divided into plots for single families.', 'Government policy', 'This is the Dawes Act.'],
          ['Dancers pray for the return of the bison and of the dead.', 'Native response', 'This is the Ghost Dance.'],
          ['Children are sent to schools far away and given new names.', 'Government policy', 'Boarding schools aimed at assimilation.'],
          ['Sitting Bull asks senators to supply what a treaty promised.', 'Native response', 'Leaders used politics as well as war.'],
          ['Parents teach a banned language at home.', 'Native response', 'Many kept their cultures despite the policies.'],
          ['Congress stops making treaties with Native nations.', 'Government policy', 'An 1871 law ended them and weakened sovereignty.']),
      ],
      precheck: ask('What did the Dawes Act do?',
        ['Divided reservation land into individual plots', 'Land left over was sold, and Native nations lost most of what they had.'],
        ['Returned the Black Hills to the Sioux', 'The land was never returned.'],
        ['Protected the bison herds', 'No law saved the herds in time.'],
        ['Gave land to railroad companies', 'That was done by earlier railroad acts.']),
      checkpoints: [
        ask('How are the Dawes Act and boarding schools alike?',
          ['Both tried to make Native people live like white Americans', 'Both were policies of assimilation.'],
          ['Both protected tribal sovereignty', 'Both weakened it.'],
          ['Both were requested by Plains nations', 'They were imposed.'],
          ['Both were about mining rights', 'One was about land ownership and the other about education.']),
        ask('Why did violent conflict increase in the West after the Civil War?',
          ['More migrants competed for land and resources as the bison disappeared', 'Growing numbers and shrinking resources led to conflict.'],
          ['The army left the West', 'The army was used there often.'],
          ['Railroads stopped carrying settlers', 'They brought more of them.'],
          ['Native nations moved to eastern cities', 'Most were being confined to reservations.']),
      ],
      revisit:
        'Migrants wanted independence. The bison were destroyed, and competition turned violent. Broken treaties, reservations, the Dawes Act and boarding schools aimed at control and assimilation. Many Native people kept their cultures anyway.',
    },
    {
      id: '6.4',
      ced: 'KC-6.1.II.D, KC-6.3.II.C',
      title: 'The “New South”',
      minutes: 8,
      summary:
        'Southern leaders promised an industrial “New South,” but most people still farmed as sharecroppers and tenants. Segregation became law, and Black reformers kept fighting for equality.',
      body: String.raw`### Promise and reality
Henry Grady, an Atlanta editor, called for a **New South** of factories and railroads.

| What changed | What stayed the same |
|---|---|
| Cotton mills opened | **Sharecropping and tenant farming** were still the main work |
| Birmingham made iron and steel | Cotton was still the main crop |
| Railroads grew | Most of the South stayed poor |

If a question asks about the New South, the safest claim is **more continuity than change**.

### Jim Crow
- States passed **segregation** laws for trains, schools and public places.
- *Plessy v. Ferguson* (1896) said that "separate but equal" was constitutional.
- **Poll taxes, literacy tests** and violence kept Black men from voting.
- **Lynching** was used to terrorize Black communities.

One justice, John Marshall Harlan, disagreed in *Plessy*. He wrote, "Our constitution is color-blind."

The decision helped end most of the **political gains** that Black Americans had made in Reconstruction.

### Black reformers answer
| Reformer | Approach |
|---|---|
| **Ida B. Wells** | Investigated and published the facts about lynching |
| **Booker T. Washington** | Job training and economic progress first |

In Atlanta in 1895, Washington told a mostly white audience: "In all things that are purely social, we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress."

Think about his **audience** and **purpose**. He was asking white leaders for jobs and schools, in a time and place where demanding more was dangerous. Other Black leaders thought that he gave up too much.`,
      blocks: [
        sort('Continuity or change in the South, 1877–1898?', ['Continuity', 'Change'],
          ['Most rural families rent land and pay with part of the crop.', 'Continuity', 'Sharecropping continued from Reconstruction.'],
          ['Textile mills open near the cotton fields.', 'Change', 'Some parts of the South industrialized.'],
          ['Cotton is still the main crop.', 'Continuity', 'It had been before the war.'],
          ['State laws require separate railroad cars.', 'Change', 'Segregation was written into law in this period.'],
          ['Birmingham becomes a center for iron and steel.', 'Change', 'It was a new industrial city.']),
      ],
      precheck: ask('What did Plessy v. Ferguson decide?',
        ['Segregation was legal if facilities were “separate but equal”', 'In practice they were rarely equal.'],
        ['Segregation was unconstitutional', 'That came with Brown v. Board in 1954.'],
        ['Black men could not vote', 'The case was about a railroad car.'],
        ['Sharecropping was illegal', 'It continued for decades.']),
      checkpoints: [
        ask('Which statement best describes the economy of the New South?',
          ['Some industry grew, but farming by sharecroppers and tenants still dominated', 'It is a case of more continuity than change.'],
          ['Factories replaced farming almost everywhere', 'That was the promise, not the result.'],
          ['The South became the richest region', 'It remained the poorest.'],
          ['Slavery returned under the law', 'The Thirteenth Amendment stayed in force, though debt trapped many people.']),
        ask('How did Ida B. Wells fight for equality?',
          ['By publishing evidence about lynching', 'She used journalism to expose the violence.'],
          ['By arguing that segregation was useful', 'She opposed it.'],
          ['By writing the opinion in Plessy', 'That was the Supreme Court.'],
          ['By leading a cotton company', 'She was a journalist and reformer.']),
      ],
      revisit:
        'New South = some mills and steel, but sharecropping still dominated. Plessy (1896) allowed Jim Crow, and voting rights were stripped away. Wells and Washington answered in different ways.',
    },
    {
      id: '6.5–6.6',
      ced: 'KC-6.1.I, KC-6.1.I.B, D, E',
      title: 'Technology and the Rise of Industrial Capitalism',
      minutes: 9,
      summary:
        'New technology, natural resources and friendly government policy made huge growth possible. Business leaders combined companies into trusts and holding companies, which concentrated wealth.',
      body: String.raw`### Why growth was so fast
| Ingredient | Example |
|---|---|
| **Technology** | The **Bessemer process** made cheap steel. Electric light came in 1879. |
| **Resources** | Coal, iron ore and oil |
| **Communication** | Telegraph, and the telephone from 1876 |
| **Labor** | Migrants from farms and from other countries |
| **Government policy** | High **tariffs**, land grants and few rules |

Steel shows the scale. The country made under 100,000 tons in 1870 and more than **10 million** in 1900.

### New ways to run a business
- **Managers** in layers, each in charge of one department
- **National advertising** and mail-order catalogs
- **Stock**, which raised money from many investors

### How companies got so big
| Method | What you buy | Example |
|---|---|---|
| **Horizontal integration** | Your **rivals** | Rockefeller, oil refining |
| **Vertical integration** | Each **step** of production | Carnegie, steel |

A **trust** put many companies under one board. A **holding company** did it by owning their stock. By the 1880s Standard Oil controlled about **90%** of oil refining.

### Look abroad
Companies wanted **markets and raw materials** outside the country, in the Pacific, Asia and Latin America. American sugar planters in **Hawaii** are the best example. This leads into Unit 7.

### Try it
Press "Buy every step," then "Buy every rival." One changes your **cost**. The other changes your **price**. Which is which?`,
      blocks: [
        { type: 'sim', sim: 'trust-lab' },
        sort('Horizontal or vertical integration?', ['Horizontal', 'Vertical'],
          ['A meat packer buys the railroad cars that carry its beef.', 'Vertical', 'It bought a step in its own chain.'],
          ['An oil refiner buys 20 other refineries.', 'Horizontal', 'It bought rivals.'],
          ['A steel company buys iron mines.', 'Vertical', 'It bought its supplier.'],
          ['Sugar companies join and control 98% of refining.', 'Horizontal', 'Rivals became one company.'],
          ['A piano maker opens its own stores.', 'Vertical', 'Selling is another step in the chain.']),
      ],
      precheck: ask('A steel company buys the mines that supply it. What is this?',
        ['Vertical integration', 'It now owns another step of production.'],
        ['Horizontal integration', 'That means buying rivals.'],
        ['A cooperative', 'Cooperatives are owned by their members.'],
        ['Laissez-faire', 'That is a government policy.']),
      checkpoints: [
        ask('How did government policy help big business in this period?',
          ['Tariffs and land grants supported industry, and there were few rules', 'Pro-growth policies were part of the reason for growth.'],
          ['It set a high tax on corporate income', 'There was no lasting income tax until 1913.'],
          ['It took over the steel industry', 'Steel stayed private.'],
          ['It protected unions', 'It often sided with employers.']),
        ask('Why did business leaders form trusts?',
          ['To reduce competition and raise profits', 'One board could control prices for a whole industry.'],
          ['To pay higher wages', 'That was not the aim.'],
          ['To follow the Sherman Antitrust Act', 'That law was meant to stop them.'],
          ['To help small farmers', 'Farmers were often their critics.']),
      ],
      revisit:
        'Technology, resources, labor and pro-growth policy fueled industry. Horizontal = buy rivals, vertical = buy each step. Trusts and holding companies concentrated wealth. Firms looked abroad for markets and materials.',
    },
    {
      id: '6.7',
      ced: 'KC-6.1.I.C, KC-6.1.II.B.i, KC-6.1.II.C',
      title: 'Labor in the Gilded Age',
      minutes: 8,
      summary:
        'Prices fell, so real wages rose and many people lived better, while the gap between rich and poor grew. Workers formed unions and went on strike, and the government usually helped the owners.',
      body: String.raw`### Two things were true at once
- **Real wages rose.** Goods became cheaper, so a paycheck bought more.
- **The gap grew.** The richest gained far more than anyone else.

Work was long and dangerous, often 10 to 12 hours a day. **Child labor increased**. The 1900 census counted 1.75 million workers aged 10 to 15.

### Two kinds of union
| | Knights of Labor | American Federation of Labor |
|---|---|---|
| **Founded** | 1869 | 1886 |
| **Members** | Almost all workers | **Skilled** workers |
| **Goals** | Broad reform of society | **Wages, hours, conditions** |
| **Leader** | Terence Powderly | Samuel Gompers |

### Four conflicts
| Event | What happened |
|---|---|
| **Railroad Strike**, 1877 | Pay cuts started it, and federal troops ended it |
| **Haymarket**, 1886 | A bomb at a Chicago rally, and the public turned against the Knights |
| **Homestead**, 1892 | Carnegie's steelworkers fought private guards and lost |
| **Pullman**, 1894 | A railroad boycott broken by a court order and federal troops |

### The pattern to remember
In most big strikes, **government power helped the owners**. Troops, judges and state militias ended them. In 1894 a court used the Sherman Antitrust Act, a law written against trusts, to stop a **union**.`,
      blocks: [
        sort('Knights of Labor or AFL?', ['Knights of Labor', 'AFL'],
          ['It welcomed unskilled workers and women.', 'Knights of Labor', 'It wanted nearly all workers in one union.'],
          ['It bargained for higher pay and shorter hours for skilled trades.', 'AFL', 'Its goals were practical.'],
          ['It lost support after the bombing in Haymarket Square.', 'Knights of Labor', 'The public linked it with violence.'],
          ['Samuel Gompers led it.', 'AFL', 'He was its first president.'],
          ['It hoped to replace the wage system with cooperatives.', 'Knights of Labor', 'Its goals were broad.']),
        timeline('Labor conflicts in order',
          [1877, 'A railroad strike spreads across the country'],
          [1886, 'A bomb goes off in Haymarket Square'],
          [1892, 'Steelworkers strike at Homestead'],
          [1894, 'Federal troops break the Pullman boycott']),
      ],
      precheck: ask('What happened to real wages in this period?',
        ['They rose, because the prices of many goods fell', 'The same pay bought more.'],
        ['They fell, because prices rose quickly', 'Prices generally fell.'],
        ['They stayed the same for everyone', 'Many workers gained, though the gap grew.'],
        ['They rose only for farmers', 'Farmers were hurt by falling prices.']),
      checkpoints: [
        ask('What do the strikes of 1877 and 1894 have in common?',
          ['Federal troops were used against the strikers', 'The government sided with the owners both times.'],
          ['Both won an eight-hour day', 'Neither did.'],
          ['Both were led by the AFL', 'Neither was.'],
          ['Both began with a bombing', 'That was Haymarket in 1886.']),
        ask('Which statement about the Gilded Age is best supported?',
          ['Living standards rose for many while inequality grew', 'Both are true, and strong answers say both.'],
          ['Every worker became poorer', 'Real wages rose.'],
          ['Inequality disappeared', 'It increased.'],
          ['Factories stopped hiring children', 'Child labor increased.']),
      ],
      revisit:
        'Real wages rose while inequality grew. Knights = everyone, broad goals. AFL = skilled workers, wages and hours. Strikes in 1877, 1892 and 1894 failed, usually because government power backed the owners.',
    },
    {
      id: '6.8–6.9',
      ced: 'KC-6.2.I.A–C, KC-6.3.I.A, KC-6.3.II.B.i',
      title: 'Immigration and the Responses to It',
      minutes: 9,
      summary:
        'Factories drew migrants from southern and eastern Europe, Asia and the American South. Neighborhoods kept old cultures alive. Some Americans helped the newcomers, some demanded that they assimilate, and some shut the door.',
      body: String.raw`### Who came, and why
Nearly **12 million** immigrants arrived between 1870 and 1900.

| Push | Pull |
|---|---|
| Poverty | Factory jobs |
| Religious persecution, such as attacks on Jews in Russia | Religious freedom |
| Few chances to move up | Hope for a better life for children |

- **Before 1880**, most came from northern and western Europe.
- **After 1880**, more came from **southern and eastern Europe**: Italians, Poles and Russian Jews.
- **Asian** immigrants came mainly to the West Coast.
- **Black migrants** moved to cities inside the South and out of it.

### Life in the city
People settled near others from home. These **ethnic neighborhoods** had their own churches, newspapers and theaters. Housing was often a crowded **tenement**.

Most immigrants **negotiated**: English at work, the old language at home. That is a better answer than "they assimilated" or "they refused to."

### Four responses
| Response | Example |
|---|---|
| **Help** | **Settlement houses** such as Jane Addams's **Hull House** (1889) taught English and cared for children |
| **Americanize** | Schools pushed English and American customs |
| **Exclude** | The **Chinese Exclusion Act** (1882) banned Chinese laborers |
| **Justify inequality** | **Social Darwinism** |

**Social Darwinism** claimed that the rich had won a "survival of the fittest." It borrowed Darwin's words for something he hadn't studied. People used it to argue against helping the poor.

The Exclusion Act was the first major law to keep out a group **by nationality**. White workers in the West had pushed for it. They blamed Chinese workers for low wages.`,
      blocks: [
        sort('Which response to immigration is it?', ['Help', 'Americanize', 'Exclude'],
          ['Hull House opens a nursery for working mothers.', 'Help', 'Settlement houses served their neighbors.'],
          ['Congress bans Chinese laborers.', 'Exclude', 'This is the act of 1882.'],
          ['A school punishes children for speaking Polish.', 'Americanize', 'It pushes them to give up their language.'],
          ['A league asks for a literacy test to cut immigration.', 'Exclude', 'The Immigration Restriction League wanted fewer arrivals.'],
          ['Volunteers find work and housing for new families.', 'Help', 'It meets their needs.']),
      ],
      precheck: ask('Which regions sent more immigrants after 1880 than before?',
        ['Southern and eastern Europe', 'Many Italians, Poles and Russian Jews came.'],
        ['Britain and Germany', 'They had led earlier migration.'],
        ['Canada and Australia', 'They were not the main change.'],
        ['West Africa', 'Voluntary migration from there was small.']),
      checkpoints: [
        ask('How did many immigrants respond to pressure to assimilate?',
          ['They combined American customs with their own', 'They negotiated a compromise between cultures.'],
          ['They all gave up their languages at once', 'Many kept them at home and in newspapers.'],
          ['They all returned to Europe', 'Some did, but most stayed.'],
          ['They refused to work in factories', 'Factories were the main reason many came.']),
        ask('How was Social Darwinism used?',
          ['To argue that the wealth of a few was natural and deserved', 'It justified those at the top.'],
          ['To support settlement houses', 'Those rested on the opposite idea.'],
          ['To demand higher taxes on the rich', 'It argued against such steps.'],
          ['To explain the variety of animals', 'That was Darwin’s own work.']),
      ],
      revisit:
        'Push: poverty and persecution. Pull: jobs and freedom. After 1880 more came from southern and eastern Europe. Responses: settlement houses, Americanization, exclusion (1882) and Social Darwinism. Many immigrants blended cultures.',
    },
    {
      id: '6.10–6.11',
      ced: 'KC-6.2.I.E, KC-6.3.I.B–C, KC-6.3.II.B.ii',
      title: 'The Middle Class and the Reformers',
      minutes: 8,
      summary:
        'Corporations needed managers and clerks, so a new middle class grew and spent money on leisure. Some of the rich gave their wealth away. Critics offered very different plans for the economy, and women pushed for reform and equality.',
      body: String.raw`### A new middle class
Big companies needed **managers** and **clerks**, both men and women. More people went to high school and college.

With steady pay and shorter hours they had time and money. **Consumer culture** grew: department stores, mail-order catalogs, bicycles, baseball and amusement parks.

### The Gospel of Wealth
In 1889 Andrew Carnegie argued that the rich should use their fortunes for the public good while they are alive: "The man who dies thus rich dies disgraced."

He paid for more than 2,500 **libraries**. Others founded universities.

Watch the difference:

| Idea | What it says about the rich |
|---|---|
| **Social Darwinism** | They deserve what they have |
| **Gospel of Wealth** | They deserve it, **and must give it back** |
| **Social Gospel** | Christians must **fix the causes** of poverty |

### Critics with other plans
| Who | Plan |
|---|---|
| **Henry George** | One tax, on land |
| **Edward Bellamy** | A novel about a future with no rich or poor (**utopian**) |
| **Socialists** | Public ownership of industry |
| **Social Gospel** ministers | Better housing, wages and an end to child labor |
| **Agrarians** | Help for farmers against railroads and banks |

### Women as reformers
Many women joined **voluntary organizations**, went to college and worked for change.

- The **WCTU**, led by Frances Willard, fought alcohol and later backed the vote for women.
- The **National American Woman Suffrage Association** formed in 1890.`,
      blocks: [
        sort('Who would say this?', ['Social Darwinist', 'Gospel of Wealth', 'Social Gospel'],
          ['Helping the poor only slows the natural order.', 'Social Darwinist', 'It treats inequality as natural.'],
          ['I made this fortune, so I must use it to build libraries.', 'Gospel of Wealth', 'The rich have a duty to give.'],
          ['A church that ignores the slums has forgotten its faith.', 'Social Gospel', 'Faith demands reform of society.'],
          ['The rich are rich because they are the fittest.', 'Social Darwinist', 'It borrows the phrase from biology.'],
          ['It would be a disgrace to die with my millions unspent.', 'Gospel of Wealth', 'This is Carnegie’s argument.'],
          ['Christians should demand an end to child labor.', 'Social Gospel', 'It attacks the causes of suffering.']),
      ],
      precheck: ask('What created many new middle-class jobs?',
        ['Corporations needed managers and clerical workers', 'Large companies had a lot of paperwork and many departments.'],
        ['The government hired most city workers', 'Private companies led the change.'],
        ['Farm prices rose', 'They fell.'],
        ['Unions ran the factories', 'They didn’t.']),
      checkpoints: [
        ask('How did the Social Gospel differ from the Gospel of Wealth?',
          ['It wanted to change the conditions that made people poor', 'Carnegie relied on gifts from the rich.'],
          ['It said the poor deserved their poverty', 'That is close to Social Darwinism.'],
          ['It opposed any role for churches', 'It was led by ministers.'],
          ['It was written by Andrew Carnegie', 'He wrote the Gospel of Wealth.']),
        ask('Henry George, Edward Bellamy and the socialists shared which idea?',
          ['The economy could be organized in a different way', 'Each offered an alternative vision.'],
          ['Trusts should be left alone', 'They criticized concentrated wealth.'],
          ['Women should not go to college', 'That was not their subject.'],
          ['Farming should be banned', 'None argued this.']),
      ],
      revisit:
        'Managers and clerks made up a new middle class with leisure and consumer goods. Gospel of Wealth = the rich must give. Social Gospel = fix the causes. George, Bellamy and socialists offered alternatives. Women organized for temperance and suffrage.',
    },
    {
      id: '6.12',
      ced: 'KC-6.1.II.A, KC-6.1.I.E.ii',
      title: 'Debates About the Role of Government',
      minutes: 7,
      summary:
        'Many leaders believed in laissez-faire: government should stay out of the economy, even in hard times. In practice it helped business often. The first federal attempts at regulation were weak.',
      body: String.raw`### Laissez-faire
**Laissez-faire** means that government should leave the economy alone. Its supporters said that competition brings growth **in the long run**, so government shouldn't step in during a downturn.

In 1887 President Cleveland refused a small sum for Texas farmers in a drought. He wrote that "though the people support the Government, the Government should not support the people."

### But government did step in
| It helped business | It refused to help |
|---|---|
| Tariffs that kept out foreign goods | Farmers in a drought |
| Free land for railroads | Workers without jobs after the **Panic of 1893** |
| Troops to end strikes | Marchers in **Coxey's Army** (1894), who asked for public jobs |

This is a strong point for an essay. **Laissez-faire was applied unevenly.**

### The first rules
| Law | Aim | Weakness |
|---|---|---|
| **Interstate Commerce Act** (1887) | Fair railroad rates | Little power to enforce them |
| **Sherman Antitrust Act** (1890) | Ban trusts that limit trade | Courts read it narrowly |

In *U.S. v. E. C. Knight* (1895), the Supreme Court let a company keep 98% of sugar refining. It said that **manufacturing** wasn't commerce.

Weak laws still matter. They were a **change**: the federal government had claimed the right to regulate business. Reformers used it in the next period.

### Foreign policy
Leaders also looked for **markets and resources** in the Pacific, Asia and Latin America. The U.S. bought Alaska in 1867 and made a trade deal with Hawaii in 1875.`,
      blocks: [
        sort('Laissez-faire, or government stepping in?', ['Laissez-faire', 'Stepping in'],
          ['Congress puts a high tariff on foreign steel.', 'Stepping in', 'It protects American companies.'],
          ['Cleveland refuses aid to farmers in a drought.', 'Laissez-faire', 'He says it isn’t the government’s job.'],
          ['The Supreme Court lets a sugar trust stand.', 'Laissez-faire', 'It limits federal power over business.'],
          ['Railroads receive millions of acres of public land.', 'Stepping in', 'It is a large subsidy.'],
          ['Congress creates a commission to watch railroad rates.', 'Stepping in', 'This is the act of 1887.']),
      ],
      precheck: ask('What did supporters of laissez-faire believe about economic downturns?',
        ['The government should not intervene', 'They thought competition would restore growth.'],
        ['The government should create jobs', 'Coxey’s Army asked for that.'],
        ['The government should own the banks', 'That is much more than they would accept.'],
        ['Downturns were caused by farmers’ clubs', 'That wasn’t the argument.']),
      checkpoints: [
        ask('Why was the Sherman Antitrust Act weak at first?',
          ['Courts interpreted it narrowly', 'In 1895 the Court let a sugar monopoly stand.'],
          ['It applied only to farmers', 'It covered combinations that limited trade.'],
          ['It was repealed after one year', 'It is still law.'],
          ['It made trusts legal', 'It was written to stop them.']),
        ask('Which evidence best shows that laissez-faire was applied unevenly?',
          ['Railroads received land grants while drought relief was refused', 'Business got help that farmers didn’t.'],
          ['Prices fell in the 1880s', 'That is about markets, not policy.'],
          ['Carnegie built libraries', 'That was private giving.'],
          ['Immigrants settled in cities', 'It isn’t about government help.']),
      ],
      revisit:
        'Laissez-faire opposed intervention, even in a crisis. Yet government gave tariffs, land and troops to business. The Interstate Commerce Act (1887) and Sherman Act (1890) were weak but new.',
    },
    {
      id: '6.13',
      ced: 'KC-6.1.III.C, KC-6.3.II.A, KC-6.2.I.D',
      title: 'Politics in the Gilded Age',
      minutes: 9,
      summary:
        'The two main parties fought over tariffs, money and memories of the Civil War. City machines traded services for votes. Angry farmers formed the People’s Party and asked for a much stronger government.',
      body: String.raw`### Two parties, close elections
| | Republicans | Democrats |
|---|---|---|
| **Base** | North, business, Black voters | White South, many city immigrants |
| **Tariff** | **High** | **Lower** |
| **Civil War** | "Vote as you shot" | Defended the white South |

Reformers said that greed had corrupted **every level** of government. After an angry office seeker shot President Garfield, the **Pendleton Act** (1883) made some federal workers pass exams for their jobs.

### Political machines
Cities grew faster than their services. **Machines** such as New York's **Tammany Hall** filled the gap.

- They gave immigrants and the poor **jobs, coal and help**.
- In return they wanted **votes**.
- Leaders took bribes and padded contracts.

A strong answer gives **both** sides: they were corrupt, and they did help people whom no one else helped.

### The Populists
Go back to the wheat simulation. Farmers wanted **more money in circulation**, so that prices would stop falling. In 1892 they formed the **People's (Populist) Party**. Its **Omaha Platform** said, "The fruits of the toil of millions are boldly stolen to build up colossal fortunes for a few."

It asked for:
- **free coinage of silver**
- a **graduated income tax**
- government ownership of the **railroads**
- a secret ballot and direct election of senators

### Gold or silver
| | Gold standard | Free silver |
|---|---|---|
| **Amount of money** | Less | More |
| **Prices** | Stay low | Rise |
| **Helps** | **Lenders** | People in **debt** |

In 1896 the Democrats took up silver and chose **William Jennings Bryan**. He told them, "you shall not crucify mankind upon a cross of gold." Populists backed him too. The Republican **William McKinley** won, helped by business and city workers, and the Populist Party faded.

Its ideas didn't. An income tax and the direct election of senators both became law in **1913**.`,
      blocks: [
        sort('Who wants this in the 1890s?', ['Populist farmer', 'Eastern banker'],
          ['More money in circulation', 'Populist farmer', 'Rising prices make debts easier to repay.'],
          ['The gold standard', 'Eastern banker', 'Loans are repaid in dollars that keep their value.'],
          ['Government ownership of railroads', 'Populist farmer', 'It would end unfair rates.'],
          ['A tax that takes more from high incomes', 'Populist farmer', 'It was in the Omaha Platform.'],
          ['A victory for McKinley in 1896', 'Eastern banker', 'He defended gold.']),
        timeline('Politics from 1883 to 1896',
          [1883, 'The Pendleton Act sets exams for some federal jobs'],
          [1887, 'Congress begins to regulate railroads'],
          [1890, 'The Sherman Antitrust Act is passed'],
          [1892, 'The People’s Party adopts the Omaha Platform'],
          [1896, 'McKinley defeats Bryan']),
      ],
      precheck: ask('Why did indebted farmers want free silver?',
        ['More money in circulation would raise prices and make debts easier to repay', 'They needed less wheat to earn each dollar.'],
        ['Silver would lower crop prices', 'They wanted prices to rise.'],
        ['They owned most of the silver mines', 'Mining companies owned them.'],
        ['Silver would end the tariff', 'These were separate issues.']),
      checkpoints: [
        ask('Which best describes city political machines?',
          ['They gave the poor services in exchange for votes, and were often corrupt', 'Both halves belong in the answer.'],
          ['They were farm cooperatives', 'Those were rural groups.'],
          ['They were unions of skilled workers', 'That is the AFL.'],
          ['They opposed helping immigrants', 'Immigrants were a main source of their votes.']),
        ask('How did the Populists’ view of government differ from laissez-faire?',
          ['They wanted government to regulate the economy much more', 'They even wanted it to own the railroads.'],
          ['They wanted no government at all', 'They wanted a stronger one.'],
          ['They agreed that government should stay out', 'They rejected that view.'],
          ['They wanted states to leave the Union', 'That wasn’t part of the platform.']),
      ],
      revisit:
        'Parties fought over tariffs and currency. Machines traded help for votes. Populists (1892) wanted free silver, an income tax and public railroads. Bryan lost in 1896, but several Populist ideas became law later.',
    },
    {
      id: '6.14',
      ced: 'KC-6.1, KC-6.2, KC-6.3',
      title: 'Continuity and Change in Period 6',
      minutes: 7,
      summary:
        'Industrialization changed work, cities and business. Other things barely moved: racial inequality, rural poverty in the South and close ties between government and business. Essays need both.',
      body: String.raw`### Sort what you know
| Big change | Strong continuity |
|---|---|
| Farms and workshops to **factories** | **Sharecropping** in the South |
| Small firms to **trusts** | **Racial inequality** |
| Rural to **urban** | Government **support for business** |
| First federal **regulation** | Pushing Native nations **off their land** |

### Answer "to what extent"
"To what extent" asks **how much**. Take a side and limit it.

**Weak:** "Industrialization changed many things, and some things stayed the same."

**Strong:** "Industrialization transformed how most northerners worked and lived, but it did far less to change the South, where sharecropping and racial violence continued."

The strong version names **what** changed, **for whom**, and what didn't.

### Context comes first
Open an essay with something **earlier** that leads into the topic. Good choices here:
- The **market revolution** began to tie farms to markets.
- The **Civil War** gave federal power and northern industry a push.
- **Reconstruction** ended in 1877 without protecting Black southerners.`
        + '\n\n' + steps({
          title: 'Plan an essay: To what extent did industrialization change the lives of workers from 1865 to 1898?',
          steps: [
            { title: 'Context', body: 'Before 1865 most Americans farmed or worked in small shops. The market revolution had begun to change that.' },
            { title: 'Thesis', body: 'Industrialization greatly changed where and how people worked, but it did little to give workers power over their pay and conditions.' },
            { title: 'Evidence of change', body: 'Factory jobs, migration to cities, and higher real wages as goods became cheaper.' },
            { title: 'Evidence of limits', body: 'Homestead and Pullman failed, and troops and courts helped the owners.' },
            { title: 'Complexity', body: 'Compare groups: skilled workers in the AFL gained more than unskilled workers, children or sharecroppers.' },
          ],
          answer: 'The thesis takes a side on how much, the two evidence paragraphs match its two halves, and the comparison of groups adds complexity.',
        }),
      blocks: [
        timeline('Period 6 in seven steps',
          [1869, 'The first transcontinental railroad is finished'],
          [1877, 'Reconstruction ends'],
          [1882, 'The Chinese Exclusion Act is passed'],
          [1887, 'The Dawes Act divides Native land'],
          [1890, 'U.S. troops kill Lakota families at Wounded Knee'],
          [1893, 'A financial panic begins a deep depression'],
          [1896, 'Plessy v. Ferguson allows segregation']),
      ],
      precheck: ask('Which was a continuity from 1865 to 1898?',
        ['Most Black southerners farmed land they didn’t own', 'Sharecropping lasted through the whole period.'],
        ['Most steel was made in small shops', 'Huge mills took over.'],
        ['The federal government never regulated business', 'It began to do so in 1887.'],
        ['The population of cities stayed the same', 'Cities grew quickly.']),
      checkpoints: [
        ask('Which thesis best answers “to what extent did government policy toward the economy change”?',
          ['Government began to regulate business after 1887, but it mostly continued to favor it.', 'It measures the change and names the continuity.'],
          ['Government policy changed in many ways.', 'It doesn’t say how, or how much.'],
          ['The Sherman Antitrust Act was passed in 1890.', 'It is a fact, not an argument.'],
          ['Trusts were bad for America.', 'It gives an opinion on a different question.']),
        ask('Which is the best context for an essay on the Populists?',
          ['Falling crop prices and rising debt after the Civil War', 'They explain why farmers became angry.'],
          ['The direct election of senators in 1913', 'It came later, so it is an effect.'],
          ['The founding of Hull House', 'It is from the same time but doesn’t explain farmers’ anger.'],
          ['The invention of the telephone', 'It is not closely related.']),
      ],
      revisit:
        'Changes: factories, trusts, cities, first regulation. Continuities: sharecropping, racial inequality, government support for business. “To what extent” = take a side and limit it. Context comes from before the topic.',
    },
  ],
};

export default pack;
