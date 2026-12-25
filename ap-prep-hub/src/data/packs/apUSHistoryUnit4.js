/**
 * AP U.S. History Unit 4: Period 4, 1800–1848 — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics
 * 4.1–4.14, key concepts KC-4.1, KC-4.2 and KC-4.3). Closely related topics are
 * grouped. The CED names few people and events, so the ones here are standard
 * evidence for its key concepts. Quotations are public domain (Jefferson 1801,
 * Monroe 1823, Declaration of Sentiments 1848).
 *
 * Two Apex simulations: freight-lab (what a canal did to the reach of a farm)
 * and suffrage-lab (who gained and lost the vote when property rules ended).
 * Freight prices: New York State Museum. Turnout: The American Presidency
 * Project, UC Santa Barbara (1824 from Henretta et al.).
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-us-history/unit-4',
  subject: 'AP U.S. History',
  unit: 'Unit 4: Period 4, 1800–1848',
  examWeight: '10–17% of the exam',
  intro:
    'Between 1800 and 1848 the United States doubled in size, built canals, railroads and factories, and gave the vote to nearly all white men. ' +
    'At the same time slavery spread west, Native nations were forced off their land, and reformers asked who the country’s ideals were for. ' +
    'Watch for one pattern: the same changes that tied the nation together also pulled its regions apart.',
  sections: [
    {
      id: '4.1–4.2',
      ced: 'KC-4.1.I.A–B, KC-4.3.I.A.i',
      title: 'Political Parties and the Era of Jefferson',
      minutes: 8,
      summary:
        'Federalists and Democratic-Republicans argued over tariffs, federal power and relations with Europe. The Supreme Court under John Marshall made itself ' +
        'the final judge of the Constitution and put federal law above state law. The Louisiana Purchase doubled the country’s size.',
      body: String.raw`### Three changes to track in Period 4
- **Politics:** more white men vote, and mass political parties form.
- **Economy:** the **market revolution** connects farms, factories and cities.
- **Territory:** the country expands, which reopens the fight over slavery.

### The election of 1800
Thomas Jefferson beat John Adams, and power passed peacefully from the **Federalists** to the **Democratic-Republicans**. In his inaugural address Jefferson said, "We are all Republicans, we are all Federalists." The parties still disagreed:

| Issue | Federalists | Democratic-Republicans |
|---|---|---|
| Federal power | Strong, loose reading of the Constitution | Limited, strict reading |
| Economy | Banks, trade, manufacturing | Farming |
| Europe | Favored Britain | Favored France |

### Jefferson's principles meet reality
- **Louisiana Purchase (1803):** the U.S. bought about 828,000 square miles from France for \$15 million. The Constitution doesn't mention buying land, so Jefferson had to stretch his strict reading.
- **Lewis and Clark (1804–1806)** explored the new land, mapped it and met with Native nations. This strengthened the U.S. claim to the West.
- **Embargo Act (1807):** Britain and France were seizing American ships, so Jefferson banned almost all foreign trade. It hurt New England's merchants far more than it hurt Europe.

### The Marshall Court
Chief Justice **John Marshall**, a Federalist, led the Supreme Court from 1801 to 1835.

| Case | Ruling |
|---|---|
| **Marbury v. Madison (1803)** | The Court can strike down laws that violate the Constitution (**judicial review**) |
| **McCulloch v. Maryland (1819)** | Congress can create a national bank, and a state can't tax it |
| **Gibbons v. Ogden (1824)** | Congress, not the states, controls trade between states |

Together these made the courts the judge of what the Constitution means, and made federal law **supreme** over state law.`,
      precheck: {
        question: 'What power did Marbury v. Madison (1803) establish?',
        choices: [
          'The Supreme Court can strike down laws that violate the Constitution',
          'States can cancel federal laws',
          'The president can buy foreign land',
          'Congress can create a national bank',
        ],
        answer: 0,
        explanations: [
          'Correct. This power is called judicial review.',
          'Incorrect. That is nullification, which South Carolina claimed in 1832.',
          'Incorrect. The Louisiana Purchase raised that question the same year, but the case was about the Court’s power.',
          'Incorrect. That was McCulloch v. Maryland in 1819.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did the Louisiana Purchase put Jefferson in a difficult position?',
          choices: [
            'He believed the government had only the powers the Constitution lists, and it doesn’t mention buying land',
            'He had promised never to expand the country',
            'The Federalists had already bought the land',
            'The Supreme Court had ruled the purchase illegal',
          ],
          answer: 0,
          explanations: [
            'Correct. He acted as a loose constructionist while believing in strict construction.',
            'Incorrect. Jefferson wanted more land for farmers.',
            'Incorrect. The U.S. bought it from France.',
            'Incorrect. The Court made no such ruling.',
          ],
        },
        {
          question: 'McCulloch v. Maryland and Gibbons v. Ogden are best used as evidence of which development?',
          choices: [
            'Federal law took priority over state law',
            'States gained control over trade',
            'The Court lost power to Congress',
            'Democratic-Republicans took control of the Court',
          ],
          answer: 0,
          explanations: [
            'Correct. In both cases a state law gave way to federal power.',
            'Incorrect. Gibbons gave control of trade between states to Congress.',
            'Incorrect. The Court’s own role as judge of the Constitution grew.',
            'Incorrect. Marshall was a Federalist, and these rulings match Federalist ideas.',
          ],
        },
      ],
      revisit:
        '1800: peaceful change of party. Louisiana 1803: doubled the country, stretched strict construction. Embargo 1807 hurt New England. ' +
        'Marshall Court: judicial review and federal supremacy.',
    },
    {
      id: '4.3',
      ced: 'KC-4.1.I.D, KC-4.2.III.D, KC-4.3.II.C',
      title: 'Politics and Regional Interests',
      minutes: 7,
      summary:
        'Leaders often put their region ahead of the nation. Henry Clay’s American System was meant to unite the economy, but regions disagreed about who gained. ' +
        'The Missouri Compromise eased the fight over slavery for a time without settling it.',
      body: String.raw`### The American System
After the War of 1812, **Henry Clay** proposed a plan to make the national economy stronger:

| Part | What it does | Who objected |
|---|---|---|
| **Protective tariff** | Taxes imports so that people buy American goods | The South, which bought imports and feared losing cotton sales abroad |
| **National bank** | Gives the country a stable currency and credit | Many Westerners and states' rights supporters |
| **Internal improvements** | Pays for roads and canals | People whose region got none, and strict constructionists |

Congress passed a tariff and created the **Second Bank of the United States** in 1816. Money for roads was harder to get. In 1817 President Madison vetoed one plan because he thought it was unconstitutional.

### The Missouri Compromise (1820)
In 1819 there were 11 free states and 11 slave states, so the **Senate** was evenly split. Then Missouri asked to join as a slave state. New York's James Tallmadge proposed gradually ending slavery there, and Congress split by **region**, not by party.

The compromise:
- **Missouri** joined as a slave state.
- **Maine** joined as a free state.
- In the rest of the Louisiana Purchase, slavery was banned north of **36°30′**.

Jefferson called the crisis "a fire bell in the night." The compromise lasted about 30 years, but it only delayed the question: would slavery spread into new land?

### On the exam
Regional disagreement is strong evidence for an essay about causes of the Civil War. Use the Missouri Compromise to show that conflict over the **expansion** of slavery started decades before 1861.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Whose interest is it?',
            buckets: ['Northern manufacturers', 'Southern planters', 'Western farmers'],
            items: [
              { label: 'A high tax on imported cloth', bucket: 0, why: 'It makes British cloth cost more, so factories here can charge more.' },
              { label: 'Low tariffs, so Britain keeps buying cotton', bucket: 1, why: 'Planters sold most of their cotton abroad and bought imported goods.' },
              { label: 'Federal money for roads across the Appalachians', bucket: 2, why: 'Western farms needed a cheap way to get crops to eastern buyers.' },
              { label: 'Slavery allowed in new territories', bucket: 1, why: 'Planters wanted fresh cotton land and equal votes in the Senate.' },
              { label: 'Cheap public land in small plots', bucket: 2, why: 'Small plots let ordinary settlers buy farms.' },
              { label: 'Tariff money that protects new textile mills', bucket: 0, why: 'New England mills were competing with older British ones.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What did the Missouri Compromise do?',
        choices: [
          'Admitted Missouri as a slave state and Maine as a free state, and drew a line at 36°30′',
          'Ended slavery in all of the Louisiana Purchase',
          'Let settlers in each territory vote on slavery',
          'Created a national bank in Missouri',
        ],
        answer: 0,
        explanations: [
          'Correct. It kept the Senate balanced and banned slavery north of the line in the rest of the Purchase.',
          'Incorrect. Slavery was still allowed south of the line and in Missouri.',
          'Incorrect. That is popular sovereignty, used in 1850 and 1854.',
          'Incorrect. The bank was part of the American System.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did many Southerners oppose a protective tariff?',
          choices: [
            'It raised the price of goods they imported and could hurt their cotton exports',
            'It taxed cotton grown in the South',
            'It ended the slave trade',
            'It gave money to Southern factories',
          ],
          answer: 0,
          explanations: [
            'Correct. The South had few factories to protect and depended on trade with Britain.',
            'Incorrect. A tariff taxes imports, not crops grown here.',
            'Incorrect. Congress banned importing enslaved people in 1808, in a separate law.',
            'Incorrect. The South had few factories. That was the reason they gained so little from it.',
          ],
        },
        {
          question: 'Which statement about the Missouri Compromise is best supported by later events?',
          choices: [
            'It eased the conflict over slavery for a time but didn’t resolve it',
            'It ended debate over slavery’s expansion',
            'It led directly to the War of 1812',
            'It convinced Southern leaders to give up slavery',
          ],
          answer: 0,
          explanations: [
            'Correct. The same question returned when the U.S. took land from Mexico in 1848.',
            'Incorrect. The debate came back in 1846 to 1854.',
            'Incorrect. That war ended five years earlier.',
            'Incorrect. Slavery kept growing after 1820.',
          ],
        },
      ],
      revisit:
        'American System: tariff, bank, internal improvements. Regions judged each by who gained. Missouri Compromise 1820: Missouri slave, Maine free, 36°30′. ' +
        'It delayed the conflict and didn’t end it.',
    },
    {
      id: '4.4',
      ced: 'KC-4.3.I, KC-4.3.I.A.ii',
      title: 'America on the World Stage',
      minutes: 7,
      summary:
        'The United States wanted to trade freely, stay independent of Europe and control more of North America. It used war, treaties, Indian removal and the ' +
        'Monroe Doctrine to do it.',
      body: String.raw`### Protecting trade
Barbary states in North Africa demanded payments from ships in the Mediterranean. Jefferson sent the navy instead of paying more (the **First Barbary War**, 1801–1805).

### The War of 1812
| Causes | Results |
|---|---|
| Britain seized American ships and forced sailors into its navy (**impressment**) | The Treaty of Ghent (1814) returned borders to where they were |
| Britain supported Native resistance in the Northwest | **Tecumseh**, who had united many Native nations, was killed in 1813 |
| "War Hawks" in Congress wanted land and national honor | National pride grew, and so did American factories |

New England Federalists opposed the war. At the **Hartford Convention** (1814–1815) they proposed limits on federal power. Then news arrived of peace and of Andrew Jackson's victory at New Orleans. The Federalists looked disloyal, and the party soon collapsed.

### Expanding by treaty
- **Adams–Onís Treaty (1819):** Spain gave Florida to the U.S. This came after Jackson invaded Florida while fighting the Seminoles.
- Agreements with Britain set the northern border at the 49th parallel to the Rocky Mountains and shared the Oregon Country.

### The Monroe Doctrine (1823)
Most of Spain's colonies in Latin America had won independence. President James Monroe warned Europe that the American continents were "not to be considered as subjects for future colonization by any European powers." The U.S. promised to stay out of Europe's affairs in return.

The U.S. was too weak to enforce this. Britain's navy did most of that work, because Britain wanted to trade with Latin America. The doctrine mattered more **later**, when the U.S. used it to justify acting in the region.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'America and the world, 1803–1823',
            instruction: 'put these in order, earliest first',
            events: [
              { year: 1803, label: 'The U.S. buys Louisiana from France' },
              { year: 1807, label: 'The Embargo Act stops foreign trade' },
              { year: 1812, label: 'Congress declares war on Britain' },
              { year: 1815, label: 'Jackson wins the Battle of New Orleans' },
              { year: 1819, label: 'Spain agrees to give up Florida' },
              { year: 1823, label: 'Monroe warns Europe not to colonize the Americas' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What did the Monroe Doctrine say?',
        choices: [
          'European powers should not set up new colonies in the Americas',
          'The U.S. would help Europe’s kings put down revolutions',
          'The U.S. would give Florida back to Spain',
          'All of the Americas belonged to the United States',
        ],
        answer: 0,
        explanations: [
          'Correct. In return, the U.S. would stay out of Europe’s affairs.',
          'Incorrect. It opposed Europe acting against the new Latin American republics.',
          'Incorrect. The U.S. had gained Florida four years earlier.',
          'Incorrect. It warned Europe away. It didn’t claim the land.',
        ],
      },
      checkpoints: [
        {
          question: 'Which was an effect of the War of 1812?',
          choices: [
            'The Federalist Party lost support and faded away',
            'The U.S. gained Canada',
            'Britain gave up all trade with the U.S.',
            'Native nations in the Northwest gained a protected homeland',
          ],
          answer: 0,
          explanations: [
            'Correct. Its opposition to the war, shown at the Hartford Convention, looked disloyal after the peace.',
            'Incorrect. American invasions of Canada failed.',
            'Incorrect. Trade with Britain grew again after the war.',
            'Incorrect. They lost their British ally and much of their land.',
          ],
        },
        {
          question: 'Why was the Monroe Doctrine hard for the U.S. to enforce in 1823?',
          choices: [
            'Its navy was small, so it depended on Britain’s interest in keeping others out',
            'Congress had declared it unconstitutional',
            'Latin American countries were still Spanish colonies',
            'It promised to send troops to Europe',
          ],
          answer: 0,
          explanations: [
            'Correct. Britain wanted open trade with Latin America, so its navy discouraged other powers.',
            'Incorrect. Congress made no such ruling, and only courts judge that.',
            'Incorrect. Most had already won independence.',
            'Incorrect. It promised to stay out of Europe.',
          ],
        },
      ],
      revisit:
        'War of 1812: impressment, Native alliances, War Hawks. Effects: pride, factories, Federalist collapse, Native losses. Florida 1819. Monroe Doctrine 1823: ' +
        'no new European colonies in the Americas.',
    },
    {
      id: '4.5',
      ced: 'KC-4.2.I.A–C, KC-4.2.III.B',
      title: 'The Market Revolution: Industrialization',
      minutes: 8,
      summary:
        'New machines, factories and transportation turned local exchange into a national market. Canals and railroads tied the North and Midwest together more than ' +
        'the South. Southern cotton fed Northern mills, banks and shipping.',
      body: String.raw`### From local to national
In 1800 most families made or traded for what they needed nearby. By 1848 many grew or made goods to **sell to strangers far away**, and bought what they needed with cash. That shift is the **market revolution**.

### New ways to produce
| Innovation | Effect |
|---|---|
| **Textile machinery** | Samuel Slater's mill (1790s), then the **Lowell** mills, put spinning and weaving under one roof |
| **Interchangeable parts** | Identical parts made guns, clocks and tools faster to build and repair |
| **Steam engine** | Powered riverboats, trains and factories |
| **Steel plow, mechanical reaper** | One farmer could plant and harvest far more in the Midwest |
| **Telegraph (1844)** | News and prices traveled instantly |
| **Cotton gin (1793)** | Cleaned cotton quickly, so planters grew more cotton and enslaved more people |

### New ways to move goods
- **Erie Canal (1825):** linked the Great Lakes to New York City. Shipping a ton of wheat from Buffalo to New York fell from about \$100 to about \$10.
- **Steamboats** let goods move upstream as well as down.
- **Railroads** began with the Baltimore and Ohio, chartered in 1827.

Governments helped. States paid for canals, legislatures chartered companies, and courts protected contracts and trade.

### Connected, but unevenly
Most canals and railroads ran **east to west**, joining the North and Midwest. The South shipped cotton by river and built fewer links to other regions.

The regions still depended on each other. Southern cotton supplied Northern mills. Northern banks lent planters money, and Northern ships carried their cotton to Britain. So the North profited from slavery too.

### Try it
Wheat was worth roughly \$35 a ton. Find the farthest farm that can sell it by wagon. Then switch to a canal boat.`,
      blocks: [{ type: 'sim', sim: 'freight-lab' }],
      precheck: {
        question: 'What was the market revolution?',
        choices: [
          'A shift to producing goods for sale in distant markets',
          'A revolt by farmers against high taxes',
          'The end of trade with Britain',
          'A law that created the stock market',
        ],
        answer: 0,
        explanations: [
          'Correct. Better transportation and machines made it possible.',
          'Incorrect. It was an economic change, not an armed revolt.',
          'Incorrect. Trade with Britain grew, especially in cotton.',
          'Incorrect. It wasn’t a single law.',
        ],
      },
      checkpoints: [
        {
          question: 'How did the Erie Canal change farming in the Midwest?',
          choices: [
            'Farmers could sell grain in eastern cities at a profit, so they grew more of it',
            'Farmers stopped growing crops and moved to New York',
            'It made Midwestern farmers depend on Southern ports',
            'It raised the cost of shipping grain east',
          ],
          answer: 0,
          explanations: [
            'Correct. Cheap shipping brought distant farms into the national market.',
            'Incorrect. Farming in the Midwest grew.',
            'Incorrect. It shifted trade away from New Orleans and toward New York.',
            'Incorrect. The cost fell by about 90%.',
          ],
        },
        {
          question: 'Which evidence best supports the claim that slavery shaped the Northern economy too?',
          choices: [
            'Northern mills, banks and shipping companies all did business in Southern cotton',
            'Most canals were built in the North',
            'The telegraph sped up news',
            'The steel plow was used on the prairies',
          ],
          answer: 0,
          explanations: [
            'Correct. Cotton grown by enslaved people was a source of Northern profit.',
            'Incorrect. This is true, but it doesn’t connect the North to slavery.',
            'Incorrect. This is true, but it isn’t about slavery.',
            'Incorrect. This describes Midwestern farming.',
          ],
        },
      ],
      revisit:
        'Market revolution: producing for distant buyers. Machines, interchangeable parts, steam, telegraph. Erie Canal 1825: shipping costs fell about 90%. ' +
        'North and Midwest linked most. Southern cotton fed Northern business.',
    },
    {
      id: '4.6',
      ced: 'KC-4.2.II.A–C, KC-4.2.III.A',
      title: 'The Market Revolution: Society and Culture',
      minutes: 6,
      summary:
        'Immigrants filled Northern cities while other Americans moved west. A larger middle class and a small wealthy elite grew, along with many laboring poor. ' +
        'Work moved out of the home, and a new ideal said that women belonged in the private sphere.',
      body: String.raw`### People on the move
- **Immigrants**, mostly Irish and German, moved to Northern cities. The Irish potato famine sent many more after 1845. Germans often went on to Midwestern farms.
- **Americans moved west** across the Appalachians. Cities such as Cincinnati and St. Louis grew on the Ohio and Mississippi rivers.
- Some native-born Protestants resented Catholic immigrants. This hostility is called **nativism**.

### Winners and losers
| Group | What changed |
|---|---|
| **Business elite** | A small group became very rich |
| **Middle class** | Grew quickly: clerks, managers, lawyers, shop owners |
| **Laboring poor** | Grew too: low pay, long hours, crowded housing |

Skilled craftspeople lost ground as factories split their work into simple steps. Workers formed early unions and political parties, such as the **Working Men's Party**.

### Women and work
The **Lowell mills** hired young, unmarried women from New England farms. They earned their own wages and lived in supervised boardinghouses. When owners cut pay in the 1830s, the women went on strike. In the 1840s they formed the **Lowell Female Labor Reform Association**.

### Separate spheres
As paid work moved out of the home, a new ideal divided life in two:
- **Public sphere:** work and politics, for men.
- **Private sphere:** home, children and morals, for women.

Historians call this the **cult of domesticity**. It described a goal for middle-class white families. Poor women, immigrant women and enslaved women had to work.`,
      precheck: {
        question: 'What did the idea of "separate spheres" say?',
        choices: [
          'Men belonged in public life, and women belonged in the home',
          'The North and South should be separate countries',
          'Rich and poor should live in different cities',
          'Church and state should be kept apart',
        ],
        answer: 0,
        explanations: [
          'Correct. It spread as paid work moved out of the home.',
          'Incorrect. That is secession.',
          'Incorrect. The idea was about gender, not wealth.',
          'Incorrect. That is a principle about religion and government.',
        ],
      },
      checkpoints: [
        {
          question: 'Which group fit the ideal of separate spheres most closely?',
          choices: [
            'Middle-class white families',
            'Enslaved families',
            'Irish immigrant families in cities',
            'Young women at the Lowell mills',
          ],
          answer: 0,
          explanations: [
            'Correct. One income could support them, so married women could stay home.',
            'Incorrect. Enslaved women were forced to work, often in the fields.',
            'Incorrect. Many immigrant women worked as servants or in factories.',
            'Incorrect. These women worked for wages outside the home.',
          ],
        },
        {
          question: 'Which describes an effect of the market revolution on workers?',
          choices: [
            'More people depended on wages, and some organized to protect their pay',
            'Most workers became wealthy factory owners',
            'Skilled craftspeople gained control over prices',
            'Fewer people worked for distant markets',
          ],
          answer: 0,
          explanations: [
            'Correct. The Lowell strikes and early unions are evidence.',
            'Incorrect. The wealthy elite stayed small.',
            'Incorrect. Factories weakened their position.',
            'Incorrect. More people did.',
          ],
        },
      ],
      revisit:
        'Irish and German immigrants to cities and the Midwest. Larger middle class, small elite, many laboring poor. Lowell women: wages, then strikes. ' +
        'Separate spheres: an ideal for middle-class white families.',
    },
    {
      id: '4.7–4.8',
      ced: 'KC-4.1.I, KC-4.1.I.C, KC-4.3.I.B',
      title: 'Expanding Democracy and the Age of Jackson',
      minutes: 9,
      summary:
        'States dropped property rules, so nearly all white men could vote, and turnout soared. Democrats led by Andrew Jackson and Whigs led by Henry Clay fought over ' +
        'the bank, tariffs and internal improvements. Federal power was used to force Native nations west.',
      body: String.raw`### More voters, but which ones?
States replaced **property** requirements with voting for **all adult white men**. New Western states often started that way. Rhode Island was a late holdout, which led to the **Dorr Rebellion** (1841–1842).

| Election | Turnout of eligible voters |
|---|---|
| 1824 | About 27% |
| 1828 | About 58% |
| 1840 | About 80% |

But several states took the vote away from free Black men in the same years, and women couldn't vote. See who gains and who loses in the simulation.

### New parties
In 1824 Jackson won the most votes, but the House chose John Quincy Adams. Jackson's supporters called it a "corrupt bargain" and built the **Democratic Party**. His opponents later formed the **Whigs**.

| Issue | Democrats (Jackson) | Whigs (Clay) |
|---|---|---|
| Federal role in the economy | Small | Active |
| National bank | Against | For |
| Protective tariff | Often against | For |
| Federal roads and canals | Mostly against | For |

### Jackson and federal power
- **Nullification Crisis (1832–1833):** South Carolina declared the tariff void in the state. Jackson threatened to use force. A lower tariff ended the crisis.
- **Bank War (1832):** Jackson vetoed a new charter for the Second Bank and called it a tool of the rich. He moved federal money to state banks. The **Panic of 1837** followed, partly because of reckless lending.

### Indian removal
Settlers wanted Native land, and Jackson supported them. The **Indian Removal Act (1830)** let the president push Native nations to trade their eastern land for land west of the Mississippi.

Native nations resisted. The **Cherokee** went to court, and in **Worcester v. Georgia (1832)** the Supreme Court ruled that Georgia's laws had no force on Cherokee land. The ruling wasn't enforced. In 1838–1839 U.S. troops forced the Cherokee west on the **Trail of Tears**, and about 4,000 people died. The **Seminoles** fought removal in Florida for years.

Notice the pattern: Jackson wanted a **weak** federal government on the bank, but a **strong** one on nullification and removal.`,
      blocks: [{ type: 'sim', sim: 'suffrage-lab' }],
      precheck: {
        question: 'How did voting change between 1800 and 1840?',
        choices: [
          'Most states ended property requirements for white men',
          'All adults gained the right to vote',
          'Only property owners could vote by 1840',
          'The Constitution gave Black men the vote',
        ],
        answer: 0,
        explanations: [
          'Correct. Race and sex still limited who could vote.',
          'Incorrect. Women and most Black men couldn’t vote.',
          'Incorrect. That was the older rule.',
          'Incorrect. That was the Fifteenth Amendment in 1870.',
        ],
      },
      checkpoints: [
        {
          question: 'Which best supports the claim that Jackson used federal power inconsistently?',
          choices: [
            'He opposed the national bank but backed federal removal of Native nations',
            'He won more votes in 1828 than in 1824',
            'He was a general before he was president',
            'He was a Democrat and Clay was a Whig',
          ],
          answer: 0,
          explanations: [
            'Correct. He limited federal power in one area and expanded it in another.',
            'Incorrect. This is about elections, not federal power.',
            'Incorrect. This says nothing about how he used power as president.',
            'Incorrect. This names the parties but isn’t evidence about his actions.',
          ],
        },
        {
          question: 'What happened after Worcester v. Georgia (1832)?',
          choices: [
            'The ruling for the Cherokee wasn’t enforced, and they were forced west',
            'Georgia returned all the land it had taken',
            'The Supreme Court ordered the Cherokee to leave',
            'Congress repealed the Indian Removal Act',
          ],
          answer: 0,
          explanations: [
            'Correct. Winning in court didn’t protect the Cherokee without enforcement.',
            'Incorrect. Georgia kept taking land.',
            'Incorrect. The Court ruled that Georgia’s laws didn’t apply on Cherokee land.',
            'Incorrect. The act stayed in force.',
          ],
        },
      ],
      revisit:
        'Property rules end: white men vote, others lose out. Turnout: 27% to 80%. Democrats: small federal role. Whigs: bank, tariff, improvements. Nullification, ' +
        'Bank War, Indian Removal Act 1830, Worcester, Trail of Tears.',
    },
    {
      id: '4.9–4.10',
      ced: 'KC-4.1.II.A.i, KC-4.1.II.B–C',
      title: 'American Culture and the Second Great Awakening',
      minutes: 6,
      summary:
        'Artists and writers mixed European ideas with American subjects. Romantic belief in human perfectibility shaped transcendentalism. The Second Great Awakening ' +
        'told ordinary people they could choose salvation and improve the world.',
      body: String.raw`### A national culture
Americans wanted art that felt like their own. They borrowed **Romanticism** from Europe, which valued emotion, nature and the individual, and used it on American subjects.

| Work | Example |
|---|---|
| **Painting** | The **Hudson River School** painted wild American landscapes |
| **Fiction** | Washington Irving and James Fenimore Cooper set stories in America |
| **Philosophy** | **Transcendentalists** Ralph Waldo Emerson and Henry David Thoreau trusted individual conscience over society |
| **Architecture** | Greek-style buildings linked the U.S. to ancient democracy |

Regions and groups also built cultures of their own. Enslaved people, for example, combined African traditions with Christianity in music and worship.

### The Second Great Awakening
A wave of Protestant revivals spread from about 1800 to the 1840s. Preachers such as **Charles Grandison Finney** taught that people could **choose** to be saved.

Why did it happen?
- **Democratic and individual beliefs:** if every man's vote counts, every person's choice of faith counts too.
- **A reaction to rationalism:** many felt that Enlightenment religion was cold.
- **The market revolution:** fast change and new towns left people looking for community. Western New York, along the Erie Canal, had so many revivals that it was called the **burned-over district**.
- **Mobility:** people who moved away from old churches were open to new ones. Baptists and Methodists grew the fastest.

Women were often the majority at revivals. Black churches grew as well, including the **African Methodist Episcopal Church**, founded in 1816.

If people could perfect themselves, maybe they could perfect society. That idea leads to the next topic: **reform**.`,
      precheck: {
        question: 'What did Second Great Awakening preachers such as Charles Finney teach?',
        choices: [
          'People could choose salvation and improve themselves',
          'God had already decided who would be saved',
          'Religion should be replaced by reason',
          'Only church leaders could understand the Bible',
        ],
        answer: 0,
        explanations: [
          'Correct. This fit the democratic and individual spirit of the time.',
          'Incorrect. That is predestination, an older Puritan belief.',
          'Incorrect. The revivals were partly a reaction against rationalism.',
          'Incorrect. Revivals spoke directly to ordinary people.',
        ],
      },
      checkpoints: [
        {
          question: 'How did the market revolution help cause the Second Great Awakening?',
          choices: [
            'It brought fast social change and moved people away from their old communities and churches',
            'It gave the government money to build churches',
            'It ended immigration to the United States',
            'It made people less likely to travel',
          ],
          answer: 0,
          explanations: [
            'Correct. The burned-over district along the Erie Canal is a good example.',
            'Incorrect. The government didn’t pay for the revivals.',
            'Incorrect. Immigration grew.',
            'Incorrect. People moved more than before.',
          ],
        },
        {
          question: 'Which work best shows European ideas used on an American subject?',
          choices: [
            'A Romantic landscape painting of the Hudson River valley',
            'A British novel sold in New York',
            'A state law ending property requirements for voting',
            'A steam engine built from a British design',
          ],
          answer: 0,
          explanations: [
            'Correct. It uses a European style to celebrate American nature.',
            'Incorrect. The subject and the author are both British.',
            'Incorrect. This is politics, not art.',
            'Incorrect. This is technology rather than national culture.',
          ],
        },
      ],
      revisit:
        'National culture = American + European + regional. Romanticism and human perfectibility: Hudson River School, transcendentalists. Second Great Awakening: ' +
        'choose salvation. Causes: democracy, reaction to rationalism, market revolution, mobility.',
    },
    {
      id: '4.11',
      ced: 'KC-4.1.II.A.ii, KC-4.1.III.A–C, KC-4.3.II.B.i',
      title: 'An Age of Reform',
      minutes: 7,
      summary:
        'Americans inspired by religion and democratic ideals formed voluntary groups to improve people and society. Temperance was the largest. Abolitionists ' +
        'demanded an end to slavery, and the Seneca Falls Convention demanded women’s rights.',
      body: String.raw`### Why so much reform?
The Second Great Awakening said people could be made better. The market revolution created visible problems, such as poverty and drinking, and a middle class with time to work on them. Most reformers worked **outside government**, in **voluntary organizations**.

| Movement | Goal | Name to know |
|---|---|---|
| **Temperance** | Less drinking, or none | American Temperance Society (1826) |
| **Education** | Free public schools | Horace Mann |
| **Asylums and prisons** | Humane treatment of people with mental illness | Dorothea Dix |
| **Utopian communities** | Build a perfect society | Brook Farm, Oneida |
| **New religious groups** | Live by a new faith | Latter-day Saints (Mormons) |

### Abolition
Northern states had ended slavery gradually, and the free Black population grew. But many Northern states limited Black people's rights to vote, testify or attend school.

The movement grew stronger in the 1830s:
- **David Walker**, a free Black writer in Boston, called on enslaved people to resist in his *Appeal* (1829).
- **William Lloyd Garrison** started *The Liberator* (1831) and demanded an immediate end to slavery.
- **Frederick Douglass**, who had escaped slavery, became its best-known speaker.

Abolitionists were a minority in the North, and mobs attacked some of them.

### Women's rights
Women did much of the work of reform, but they were often kept from speaking in public. In 1848 **Elizabeth Cady Stanton** and **Lucretia Mott** helped organize the **Seneca Falls Convention**. Its Declaration of Sentiments rewrote the Declaration of Independence: "all men and women are created equal." It called for the vote, property rights and education.

The movement was mostly led by white, middle-class women. **Sojourner Truth** and others insisted that it include Black women. That argument, over whether to narrow the goals to white women, continued for decades.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which movement?',
            buckets: ['Temperance', 'Abolition', 'Women’s rights', 'Education and asylums'],
            items: [
              { label: 'The Liberator is first printed in 1831', bucket: 1, why: 'Garrison’s newspaper called for an immediate end to slavery.' },
              { label: 'Members sign a pledge not to drink', bucket: 0, why: 'Pledges were the main tool of temperance societies.' },
              { label: 'The Declaration of Sentiments', bucket: 2, why: 'It was adopted at Seneca Falls in 1848.' },
              { label: 'Dorothea Dix reports on people held in jails', bucket: 3, why: 'She pushed states to build hospitals for people with mental illness.' },
              { label: 'David Walker’s Appeal', bucket: 1, why: 'Walker called on enslaved people to resist.' },
              { label: 'Horace Mann argues for free public schools', bucket: 3, why: 'He led school reform in Massachusetts.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What was the Seneca Falls Convention (1848)?',
        choices: [
          'A meeting that called for women’s rights, including the vote',
          'A meeting that founded the Whig Party',
          'A meeting that ended slavery in New York',
          'A meeting of Federalists against the War of 1812',
        ],
        answer: 0,
        explanations: [
          'Correct. Its Declaration of Sentiments was modeled on the Declaration of Independence.',
          'Incorrect. The Whigs formed in the 1830s.',
          'Incorrect. Slavery had already ended in New York, in 1827.',
          'Incorrect. That was the Hartford Convention.',
        ],
      },
      checkpoints: [
        {
          question: 'Which best explains why reform movements grew after 1820?',
          choices: [
            'Religious revivals taught that people and society could be improved',
            'The federal government paid reformers',
            'The market revolution ended poverty',
            'The Constitution required states to pass reforms',
          ],
          answer: 0,
          explanations: [
            'Correct. Belief in human perfectibility inspired people to act.',
            'Incorrect. Most worked through private, voluntary groups.',
            'Incorrect. It made poverty in cities easier to see.',
            'Incorrect. It has no such rule.',
          ],
        },
        {
          question: 'Why did the authors of the Declaration of Sentiments copy the style of the Declaration of Independence?',
          choices: [
            'To argue that the nation’s own ideals should apply to women',
            'To ask Britain to support women’s rights',
            'To declare that women were forming a new country',
            'To show that Jefferson had supported women’s suffrage',
          ],
          answer: 0,
          explanations: [
            'Correct. It used familiar words to show the gap between ideals and practice.',
            'Incorrect. Its audience was American.',
            'Incorrect. It asked for equal rights within the United States.',
            'Incorrect. Jefferson didn’t support it.',
          ],
        },
      ],
      revisit:
        'Awakening + market revolution → voluntary reform groups. Temperance was the largest. Abolition: Walker, Garrison, Douglass. Seneca Falls 1848: women’s rights, ' +
        'with a dispute over including Black women.',
    },
    {
      id: '4.12–4.13',
      ced: 'KC-4.1.II.D, KC-4.1.III.B.ii, KC-4.2.III.C, KC-4.3.II.A–B',
      title: 'African Americans and the Society of the South',
      minutes: 8,
      summary:
        'Enslaved and free African Americans built families, churches and communities, and resisted slavery in many ways. Cotton wore out Southeastern soil, so planters moved ' +
        'west and slavery grew. Most white Southerners owned no enslaved people, but most leaders defended slavery.',
      body: String.raw`### Community and resistance
**Enslaved people** protected their dignity and families under a system built to deny both.

| Strategy | Examples |
|---|---|
| **Family and community** | Marriages without legal protection, extended kin, naming children after relatives |
| **Religion and culture** | Secret worship, spirituals, stories |
| **Everyday resistance** | Working slowly, breaking tools, learning to read, running away |
| **Rebellion** | German Coast (1811), Denmark Vesey's plan (1822), **Nat Turner** (1831) |

Rebellions failed, and slaveholders answered with violence and harsher laws. After Nat Turner's rebellion, Southern states restricted Black people's reading, preaching and movement.

**Free African Americans**, in the North and in Southern cities, founded churches, schools and mutual aid societies. They held conventions and led antislavery work. In the *Amistad* case (1841) the Supreme Court freed Africans who had taken control of the ship that was carrying them into slavery.

### Cotton moves west
Growing cotton and tobacco year after year **wore out the soil** in the Southeast. Planters moved to richer land in Alabama, Mississippi and Louisiana.

They took slavery with them. About **1 million** enslaved people were moved from the Upper South to the Deep South between 1790 and 1860, many of them sold away from their families. Historians call this the **domestic slave trade**.

### A distinctive South
- The economy depended on **exporting staple crops**, mainly cotton. The South built fewer factories, cities and railroads than the North.
- **Most white Southerners owned no enslaved people.** Most were small farmers.
- Even so, most leaders argued that slavery was part of the Southern way of life. By the 1830s politicians such as **John C. Calhoun** called it a "positive good."

Why did many people who didn't own slaves support it? Some hoped to become owners. Many did business with planters. And slavery gave even poor white people a higher status than Black people.`,
      precheck: {
        question: 'Which statement about white Southerners before 1848 is true?',
        choices: [
          'Most owned no enslaved people, but most leaders defended slavery',
          'Most owned large plantations',
          'Most supported abolition',
          'Most worked in factories',
        ],
        answer: 0,
        explanations: [
          'Correct. Small farmers were the majority, and planters held most of the power.',
          'Incorrect. Large planters were a small group.',
          'Incorrect. Antislavery groups grew in the North, not the South.',
          'Incorrect. The South had few factories.',
        ],
      },
      checkpoints: [
        {
          question: 'How did the environment help spread slavery west?',
          choices: [
            'Overused soil in the Southeast pushed planters to richer land beyond the Appalachians',
            'Cold winters ended farming in Virginia',
            'Floods destroyed the ports of the Southeast',
            'The West had no land suited to cotton',
          ],
          answer: 0,
          explanations: [
            'Correct. Planters moved to places such as Alabama and Mississippi and took enslaved people with them.',
            'Incorrect. Farming went on in Virginia.',
            'Incorrect. Ports such as Charleston stayed in use.',
            'Incorrect. The Deep South had excellent cotton land.',
          ],
        },
        {
          question: 'Which is the best evidence that African Americans built communities to protect their dignity?',
          choices: [
            'Free African Americans founded churches, schools and mutual aid societies',
            'Planters moved enslaved people to the Deep South',
            'Calhoun called slavery a "positive good"',
            'Southern states passed harsher laws after 1831',
          ],
          answer: 0,
          explanations: [
            'Correct. These were institutions they ran for themselves.',
            'Incorrect. This broke communities apart.',
            'Incorrect. This is a defense of slavery by a white politician.',
            'Incorrect. This is an attempt to stop Black communities from organizing.',
          ],
        },
      ],
      revisit:
        'Resistance: family, religion, everyday acts, rebellion (Turner 1831). Free Black churches, schools and conventions. Worn-out soil → cotton and slavery move west. ' +
        'Most white Southerners owned no one, but leaders defended slavery.',
    },
    {
      id: '4.14',
      ced: 'KC-4.1–4.3',
      title: 'Causation in Period 4',
      minutes: 6,
      summary:
        'This topic is about building an argument. The question: how far did politics, economics and foreign policy create an American identity from 1800 to 1848? ' +
        'A strong answer explains both what united Americans and what divided them.',
      body: String.raw`### The big question
**How far did politics, economics and foreign policy help create an American identity from 1800 to 1848?**

| | United Americans | Divided Americans |
|---|---|---|
| **Politics** | Mass voting, national parties | Nullification, Missouri, who was left out |
| **Economy** | Canals, railroads, national market | Factories in the North, slavery in the South |
| **Foreign policy** | War of 1812, Monroe Doctrine | New land reopened the fight over slavery |

### Turn it into a thesis
A thesis needs a **claim** and a **line of reasoning**.

- **Weak:** "Many things changed in the United States from 1800 to 1848."
- **Strong:** "Although wars and new transportation gave Americans a shared identity, the market revolution strengthened regional identities more, because it tied the North to factories and the South to slavery."

The strong version takes a side, answers "how far," and says why. The word "although" makes room for the other side, which helps with the **complexity** point.

### Causes and effects
Don't just list events. Say how one led to the next:

1. The Erie Canal **cut the cost** of shipping.
2. **So** Midwestern farmers sold grain to eastern cities.
3. **As a result**, the North and Midwest became one economic region.
4. **This left** the South more isolated in Congress.

### Try it
Put the events in order. As you go, find two that are linked by cause and effect.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Period 4 at a glance',
            instruction: 'put these in order, earliest first',
            events: [
              { year: 1803, label: 'Marbury v. Madison establishes judicial review' },
              { year: 1820, label: 'The Missouri Compromise' },
              { year: 1825, label: 'The Erie Canal opens' },
              { year: 1830, label: 'The Indian Removal Act' },
              { year: 1832, label: 'Jackson vetoes the bank' },
              { year: 1838, label: 'The Cherokee are forced west on the Trail of Tears', when: '1838–1839' },
              { year: 1848, label: 'The Seneca Falls Convention' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which is the best thesis for an essay on the effects of the market revolution?',
        choices: [
          'The market revolution linked the North and Midwest but left the South dependent on slavery, which deepened regional conflict',
          'The market revolution happened between 1800 and 1848',
          'There were many effects of the market revolution',
          'The Erie Canal opened in 1825 and was 363 miles long',
        ],
        answer: 0,
        explanations: [
          'Correct. It makes a claim and explains the reasoning.',
          'Incorrect. This is a fact about dates, not an argument.',
          'Incorrect. This doesn’t say what the effects were.',
          'Incorrect. These are details that could be used as evidence.',
        ],
      },
      checkpoints: [
        {
          question: 'Which pair shows a cause and its effect?',
          choices: [
            'Worn-out soil in the Southeast, and the spread of slavery to the Deep South',
            'The Seneca Falls Convention, and the Louisiana Purchase',
            'The Trail of Tears, and the Indian Removal Act',
            'The Monroe Doctrine, and the War of 1812',
          ],
          answer: 0,
          explanations: [
            'Correct. Planters moved west to find fresh land and took slavery with them.',
            'Incorrect. The Purchase came 45 years before the convention.',
            'Incorrect. This is backwards. The act came first.',
            'Incorrect. This is backwards. The war came first.',
          ],
        },
        {
          question: 'Which evidence would best support the claim that Period 4 created a shared national identity?',
          choices: [
            'National pride after the War of 1812 and paintings of American landscapes',
            'South Carolina’s attempt to nullify a tariff',
            'The regional split in Congress over Missouri',
            'The Hartford Convention’s complaints',
          ],
          answer: 0,
          explanations: [
            'Correct. Both show Americans celebrating the nation as a whole.',
            'Incorrect. This shows a state resisting the nation.',
            'Incorrect. This shows regions voting against each other.',
            'Incorrect. This shows New England putting its own interests first.',
          ],
        },
      ],
      revisit:
        'Answer "how far" by weighing what united against what divided. Thesis = claim + reason. Link events with "so" and "as a result." The same change can unite some ' +
        'regions and divide others.',
    },
  ],
};

export default pack;
