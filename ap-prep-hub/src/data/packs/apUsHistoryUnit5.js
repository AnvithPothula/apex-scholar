/**
 * AP U.S. History Unit 5: Period 5, 1844–1877 — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics
 * 5.1–5.12, key concepts KC-5.1, KC-5.2 and KC-5.3). The CED names few people
 * and events, so the ones here are standard evidence for its key concepts.
 * Quotations are public domain (O'Sullivan 1845, Dred Scott 1857, Lincoln 1858
 * and 1863, the Emancipation Proclamation).
 *
 * Figures: Union and Confederate resources are the National Park Service's
 * (border states left out). The death toll is from Barceló et al., PNAS 2024.
 * The numbers in sharecrop-lab are a made-up farm.
 *
 * Two Apex simulations: territory-lab (where slavery was allowed, 1848–1865)
 * and sharecrop-lab (debt under the crop-lien system). No McCreary material.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });

const pack = {
  slug: 'ap-us-history/unit-5',
  subject: 'AP U.S. History',
  unit: 'Unit 5: Period 5, 1844–1877',
  examWeight: '10–17% of the exam',
  intro:
    'Between 1844 and 1877 the United States reached the Pacific, broke apart over slavery, fought the deadliest war in its history, and tried to ' +
    'rebuild. Follow one question through the whole unit: would slavery spread into new land? Each attempt to answer it made the next fight worse.',
  sections: [
    {
      id: '5.1–5.2',
      ced: 'KC-5.1.I.A, B, D, E',
      title: 'Manifest Destiny',
      minutes: 7,
      summary:
        'Many Americans believed the country was meant to reach the Pacific. Land, gold and religious freedom drew migrants west, federal laws in the 1860s ' +
        'sped this up, and the U.S. looked across the ocean for trade with Asia.',
      body: String.raw`### The idea
In 1845 the editor John O'Sullivan wrote of "our manifest destiny to overspread the continent allotted by Providence." **Manifest Destiny** was the belief that the United States was meant to expand to the Pacific, and that its institutions were superior.

The idea justified taking land that belonged to others. It led to conflict with Mexico, Britain and Native nations.

### Why people went west
| Reason | Example |
|---|---|
| **Land** | Families on the Oregon Trail to the Willamette Valley |
| **Minerals** | The California Gold Rush, from 1848 |
| **Religious refuge** | Mormons to Utah, 1847 |

### How the land was added
- **Texas** was annexed in 1845. It had broken away from Mexico in 1836.
- **Oregon** was divided with Britain in 1846, at the 49th parallel.
- **The Mexican Cession** came from war in 1848 (the next lesson).

### Laws that helped settlers
Southern members had blocked some western laws. After they left Congress in 1861, Republicans passed three in 1862:
1. **Homestead Act**: 160 acres to a family that farmed the land for five years.
2. **Pacific Railway Act**: land and loans for a transcontinental railroad, finished in 1869.
3. **Morrill Land-Grant Act**: land to pay for state colleges.

### Looking across the Pacific
A Pacific coast made trade with Asia easier. The **Treaty of Wangxia** (1844) opened Chinese ports to American trade. In 1853–1854, Commodore **Matthew Perry** used warships to pressure Japan into opening ports to American ships.`,
      blocks: [
        timeline('Reaching the Pacific', [
          [1845, 'The United States annexes Texas'],
          [1846, 'Britain and the U.S. divide Oregon'],
          [1848, 'Mexico gives up California and New Mexico'],
          [1854, 'Japan agrees to open ports to American ships'],
          [1862, 'The Homestead Act offers 160 acres to settlers'],
          [1869, 'The transcontinental railroad is finished'],
        ]),
      ],
      precheck: q(
        'Which statement best describes Manifest Destiny?',
        [
          'The belief that the United States was meant to expand across the continent',
          'A law that gave land to settlers in the West',
          'A treaty that ended the Mexican–American War',
          'The view that the federal government should stay out of Europe’s wars',
        ],
        [
          'Correct. Supporters used the idea to justify taking new territory.',
          'Incorrect. That is the Homestead Act of 1862.',
          'Incorrect. That is the Treaty of Guadalupe Hidalgo.',
          'Incorrect. That is closer to the foreign policy advice of Washington.',
        ]
      ),
      checkpoints: [
        q(
          'Why did Congress pass the Homestead Act and the Pacific Railway Act in 1862, and not in the 1850s?',
          [
            'Southern members who had opposed such laws left Congress when their states seceded',
            'Gold was discovered in California that year',
            'Mexico sold its northern lands to the United States that year',
            'The Supreme Court had banned western settlement until then',
          ],
          [
            'Correct. Without Southern opposition, Republicans could pass their western program.',
            'Incorrect. Gold was discovered in 1848.',
            'Incorrect. Mexico gave up this land in 1848.',
            'Incorrect. No such ruling existed.',
          ]
        ),
        q(
          'How did gaining California most affect U.S. foreign policy?',
          [
            'It increased interest in trade with Asia',
            'It ended U.S. trade with Europe',
            'It led the U.S. to form an alliance with Mexico',
            'It ended conflict with Native nations in the West',
          ],
          [
            'Correct. Pacific ports made ties with China and Japan more practical and attractive.',
            'Incorrect. Trade with Europe continued.',
            'Incorrect. The land was taken from Mexico in a war.',
            'Incorrect. Conflict with Native nations increased.',
          ]
        ),
      ],
      revisit:
        'Manifest Destiny: the belief that the U.S. should reach the Pacific. Causes of migration: land, minerals, religious refuge. 1862 laws: Homestead, ' +
        'Pacific Railway, Morrill. Asia: Treaty of Wangxia, and Perry in Japan.',
    },
    {
      id: '5.3',
      ced: 'KC-5.1.I.C, KC-5.1.II.C',
      title: 'The Mexican–American War',
      minutes: 6,
      summary:
        'A border dispute and the wish for California led to war in 1846. Mexico lost about half its territory. The new land raised a question the country ' +
        'couldn’t settle: would it have slavery?',
      body: String.raw`### Causes
- Mexico never accepted the loss of **Texas**, so annexation in 1845 angered it.
- The two countries disagreed about the border. Texas claimed the **Rio Grande**. Mexico said the **Nueces River**, farther north.
- President **James K. Polk** wanted California. Mexico wouldn't discuss a sale.

Polk sent troops into the disputed area. After a fight there in 1846, he told Congress that Mexico had "shed American blood upon the American soil."

### The Treaty of Guadalupe Hidalgo, 1848
- Mexico gave up California and most of today's Southwest: the **Mexican Cession**.
- The U.S. paid \$15 million.
- Mexicans in the region could become U.S. citizens and were promised they could keep their property.

### Effects on the people living there
| Group | What happened |
|---|---|
| **Mexican Americans** | Many lost land in court cases, because they had to prove ownership under U.S. law |
| **American Indians** | Settlers and soldiers took land and destroyed food sources. In California, disease and violence killed most of the Native population |

Both groups lost economic self-sufficiency, and their cultures were put under pressure.

### Effect on politics
In 1846, Representative David Wilmot proposed banning slavery in any land taken from Mexico. The **Wilmot Proviso** passed the House, where the North had more votes, but failed in the Senate. The vote split by **region**, not by party. That was a warning.

Some opposed the war itself. Frederick Douglass said it served enslavers. Henry David Thoreau spent a night in jail for refusing to pay a tax and wrote "Civil Disobedience."`,
      blocks: [
        sort('Cause or effect of the war?', ['Cause', 'Effect'], [
          ['The United States annexes Texas', 0, 'Mexico still claimed Texas.'],
          ['Polk wants California’s ports', 0, 'He tried to buy it before the war.'],
          ['Many Californios lose their land in court', 1, 'It followed the change to U.S. rule.'],
          ['Congress argues about slavery in new territories', 1, 'The Mexican Cession raised the question.'],
          ['Texas and Mexico disagree over where the border is', 0, 'The fighting began in the disputed area.'],
          ['The United States reaches the Pacific in California', 1, 'The treaty gave California to the U.S.'],
        ]),
      ],
      precheck: q(
        'What would the Wilmot Proviso have done?',
        [
          'Banned slavery in land gained from Mexico',
          'Let settlers vote on slavery in new territories',
          'Returned the Southwest to Mexico',
          'Admitted Texas as a free state',
        ],
        [
          'Correct. It passed the House but not the Senate.',
          'Incorrect. That is popular sovereignty.',
          'Incorrect. It was about slavery, not about returning land.',
          'Incorrect. Texas was already a slave state.',
        ]
      ),
      checkpoints: [
        q(
          'What did the vote on the Wilmot Proviso show about politics in the late 1840s?',
          [
            'Slavery in the territories could divide Americans by region instead of by party',
            'Most Americans wanted to end slavery everywhere',
            'The two parties agreed on slavery in the territories',
            'Northern voters opposed gaining any land from Mexico',
          ],
          [
            'Correct. Northern Whigs and Democrats voted against Southern Whigs and Democrats.',
            'Incorrect. The proviso was only about new land.',
            'Incorrect. Members of both parties split.',
            'Incorrect. Many Northerners wanted the land, but without slavery.',
          ]
        ),
        q(
          'Which was a long-term effect of the war on Mexican Americans in the Southwest?',
          [
            'Many lost land and economic independence even though the treaty promised to protect property',
            'They were required to move to Mexico',
            'They gained control of the new state governments',
            'They were given land under the Homestead Act',
          ],
          [
            'Correct. Legal costs and unfriendly courts took much of the land.',
            'Incorrect. They could stay and become U.S. citizens.',
            'Incorrect. Anglo American settlers held most of the power.',
            'Incorrect. The act came later and wasn’t meant to repay them.',
          ]
        ),
      ],
      revisit:
        'Causes: Texas annexation, border dispute, Polk’s goal of California. Treaty of Guadalupe Hidalgo (1848): the Mexican Cession. Effects: Mexican ' +
        'Americans and American Indians lost land, and the Wilmot Proviso split Congress by region.',
    },
    {
      id: '5.4',
      ced: 'KC-5.2.II.A, KC-5.2.II.B.i',
      title: 'The Compromise of 1850',
      minutes: 6,
      summary:
        'California asked to join as a free state, which would upset the balance in the Senate. The Compromise of 1850 gave something to each side, but its ' +
        'Fugitive Slave Act made many Northerners angrier than before.',
      body: String.raw`### The problem
In 1849 there were 15 free states and 15 slave states. California had grown quickly in the Gold Rush and wanted to join as a **free** state. That would give free states a majority in the Senate.

### The deal
Henry Clay proposed it, and Stephen Douglas got it through Congress as separate bills.

| For the North | For the South |
|---|---|
| California is a free state | A stronger **Fugitive Slave Act** |
| The slave trade ends in Washington, D.C. | Slavery itself stays legal in D.C. |
| Texas gives up its claim to part of New Mexico | The U.S. pays Texas's debt |

In the Utah and New Mexico territories, settlers would decide about slavery. This is **popular sovereignty**.

### Why it didn't last
The **Fugitive Slave Act** required people in free states to help capture those who escaped. Accused people had no jury trial. Northerners who had ignored slavery now saw it in their own towns.

- Some states passed **personal liberty laws** to block the act.
- Abolitionists helped more people flee to Canada.
- In 1852, Harriet Beecher Stowe published ***Uncle Tom's Cabin*** in response. It sold hundreds of thousands of copies.

Southerners saw this as proof that the North wouldn't keep its side of the deal.

### In the simulation
Move through the years. Watch how the area where slavery could spread grows from 1850 to 1857, then tap places to see why.`,
      blocks: [{ type: 'sim', sim: 'territory-lab' }],
      precheck: q(
        'Which part of the Compromise of 1850 most angered Northerners?',
        [
          'The Fugitive Slave Act',
          'The admission of California as a free state',
          'The end of the slave trade in Washington, D.C.',
          'The payment of Texas’s debt',
        ],
        [
          'Correct. It forced people in free states to take part in slavery.',
          'Incorrect. This was what the North wanted.',
          'Incorrect. This was also a gain for opponents of slavery.',
          'Incorrect. This caused little public anger.',
        ]
      ),
      checkpoints: [
        q(
          'What does “popular sovereignty” mean in the debates of the 1850s?',
          [
            'Settlers in a territory decide whether to allow slavery',
            'Congress decides whether a territory allows slavery',
            'The Supreme Court decides whether a territory allows slavery',
            'All adult men may vote for president',
          ],
          [
            'Correct. It was used in Utah and New Mexico, and later in Kansas and Nebraska.',
            'Incorrect. Popular sovereignty took this decision away from Congress.',
            'Incorrect. The Court later ruled in Dred Scott, but that isn’t popular sovereignty.',
            'Incorrect. It was about slavery in the territories.',
          ]
        ),
        q(
          'How did the Compromise of 1850 affect the conflict between North and South?',
          [
            'It delayed war for a time, but the Fugitive Slave Act increased Northern opposition to slavery',
            'It ended the debate over slavery in the territories for good',
            'It led directly to the secession of South Carolina that year',
            'It banned slavery in all land taken from Mexico',
          ],
          [
            'Correct. A short-term agreement had a long-term cost.',
            'Incorrect. The Kansas–Nebraska Act reopened it in 1854.',
            'Incorrect. South Carolina seceded in December 1860.',
            'Incorrect. That was the Wilmot Proviso. In Utah and New Mexico, settlers would decide.',
          ]
        ),
      ],
      revisit:
        'Compromise of 1850: California free, popular sovereignty in Utah and New Mexico, slave trade ended in D.C., stronger Fugitive Slave Act. The act ' +
        'turned many Northerners against slavery. Uncle Tom’s Cabin came out in 1852.',
    },
    {
      id: '5.5a',
      ced: 'KC-5.1.II.A–B',
      title: 'Regional Differences: Immigration and Nativism',
      minutes: 5,
      summary:
        'Large numbers of Irish and German immigrants arrived, along with Chinese immigrants in the West. Many settled in ethnic communities. An ' +
        'anti-Catholic nativist movement tried to limit their power.',
      body: String.raw`### Who came
| Group | Why | Where many settled |
|---|---|---|
| **Irish** | The potato famine that began in 1845 | Northeastern cities, working in factories and building canals and railroads |
| **Germans** | Crop failures and failed revolutions in 1848 | Midwestern farms and cities such as Milwaukee and St. Louis |
| **Chinese** | The Gold Rush, and later railroad jobs | California and the West |

Most immigrants avoided the South. Enslaved labor meant fewer paid jobs there.

### Ethnic communities
Immigrants often lived near people from home. They kept their languages and customs through churches, newspapers, schools and clubs. For example, Germans built beer gardens and started kindergartens, and Irish Catholics built parish schools.

### Nativism
**Nativism** is hostility to immigrants from people born in the country. Many Protestants feared that Catholic immigrants would obey the pope and not the Constitution. Some workers feared that immigrants would accept lower wages.

The **Know-Nothings**, or American Party, wanted to make immigrants wait 21 years for citizenship and to keep Catholics out of office. The party grew quickly in 1854 and 1855. Then it split over slavery, like the other parties.

### Why this matters for the war
Immigration made the North's population and workforce larger. That mattered when the war came. Nativism also helped break up the Whig Party (topic 5.6).`,
      precheck: q(
        'What did the Know-Nothing (American) Party want most?',
        [
          'To limit the political power of immigrants, especially Catholics',
          'To end slavery in the territories',
          'To give free land to immigrants',
          'To annex Mexico',
        ],
        [
          'Correct. It was a nativist party.',
          'Incorrect. That was the goal of the free-soil movement and the Republicans.',
          'Incorrect. Nativists opposed policies that attracted immigrants.',
          'Incorrect. This wasn’t its focus.',
        ]
      ),
      checkpoints: [
        q(
          'Which evidence best supports the claim that immigrants preserved their cultures in the United States?',
          [
            'German-language newspapers and schools in Midwestern cities',
            'Irish workers in textile factories',
            'The rise of the Know-Nothing Party',
            'The number of immigrants arriving in New York',
          ],
          [
            'Correct. Newspapers and schools kept the language alive.',
            'Incorrect. This shows where people worked, not what they preserved.',
            'Incorrect. This shows how others reacted to immigrants.',
            'Incorrect. This shows how many came.',
          ]
        ),
        q(
          'Why did far more immigrants settle in the North than in the South before the Civil War?',
          [
            'The North had more wage-paying jobs, while the South relied on enslaved labor',
            'Southern states banned all immigrants',
            'The North offered free homesteads in the 1840s',
            'Nativism existed only in the South',
          ],
          [
            'Correct. Factories, canals and railroads offered paid work.',
            'Incorrect. No such ban existed.',
            'Incorrect. The Homestead Act came in 1862 and applied to western land.',
            'Incorrect. Nativism was strong in Northern cities.',
          ]
        ),
      ],
      revisit:
        'Irish (famine) in Northeastern cities, Germans in the Midwest, Chinese in the West. They kept languages and customs in ethnic communities. ' +
        'Nativists, such as the Know-Nothings, were strongly anti-Catholic.',
    },
    {
      id: '5.5b',
      ced: 'KC-5.2.I.A–C',
      title: 'Regional Differences: The Argument over Slavery',
      minutes: 7,
      summary:
        'The North’s economy ran on free labor and the South’s on enslaved labor. Free-soilers wanted slavery kept out of the West, abolitionists wanted ' +
        'it ended, and its defenders called it a positive good.',
      body: String.raw`### Two economies
The North had growing factories and **free labor**: people worked for wages and hoped to own a farm or shop one day. The South's cotton economy depended on **enslaved labor**, and most Southern wealth was in land and enslaved people.

### Free soil is not abolition
This is the difference students miss most often.

| | Free-soilers | Abolitionists |
|---|---|---|
| Goal | Keep slavery **out of new territories** | **End** slavery everywhere |
| Main reason | Slavery hurts free workers, who can't compete with unpaid labor | Slavery is morally wrong |
| How many | A large movement in the North | A small, visible minority |

Many free-soilers didn't care about the rights of Black Americans. Some wanted the West for white settlers only.

### How abolitionists worked
- **Moral arguments**: Frederick Douglass's speeches and newspaper, the *North Star*
- **Helping people escape**: Harriet Tubman and the Underground Railroad
- **Violence, for a few**: in 1859 **John Brown** led a raid on the federal arsenal at **Harpers Ferry**, Virginia, hoping to start an uprising. He was captured and hanged.

Many Northerners condemned Brown's raid, but some called him a hero. That frightened white Southerners.

### How defenders argued
1. **Racial doctrines**: false claims that Black people were inferior.
2. **A positive good**: John C. Calhoun and George Fitzhugh claimed that slavery cared for enslaved people better than factories cared for workers.
3. **The Constitution and states' rights**: they said the Constitution protected slavery as property.

Compare this with 1787, when many Southern leaders had called slavery a **necessary evil**. By the 1850s its defenders no longer apologized for it.`,
      blocks: [
        sort('Who would say this?', ['Free-soiler', 'Abolitionist', 'Defender of slavery'], [
          ['“Slavery is a sin and must end at once”', 1, 'It’s a moral argument for ending slavery everywhere.'],
          ['“Keep slavery out of Kansas so white farmers can get ahead”', 0, 'The worry is competition with free workers.'],
          ['“The Constitution protects my property wherever I take it”', 2, 'It treats enslaved people as property.'],
          ['“I don’t mind slavery where it is, but it must not spread”', 0, 'Free soil was about expansion only.'],
          ['“Our workers are better cared for than your factory hands”', 2, 'This is the “positive good” argument.'],
          ['“I will help anyone who escapes reach Canada”', 1, 'Abolitionists assisted escapes.'],
        ]),
      ],
      precheck: q(
        'Which best describes the free-soil position?',
        [
          'Slavery should not expand into the western territories',
          'Slavery should be ended at once in every state',
          'Slavery should be allowed in every territory',
          'Settlers in each territory should vote on slavery',
        ],
        [
          'Correct. Many free-soilers accepted slavery where it already existed.',
          'Incorrect. That is abolitionism.',
          'Incorrect. That was the view of many Southern leaders.',
          'Incorrect. That is popular sovereignty.',
        ]
      ),
      checkpoints: [
        q(
          'In an 1850s speech, a politician says slavery “degrades the free workingman” and must be kept from the West. Which group does the speaker most likely belong to?',
          [
            'Free-soilers, because the argument is about free labor',
            'Abolitionists, because the argument is about the rights of enslaved people',
            'Defenders of slavery, because the argument is about property',
            'Nativists, because the argument is about immigrants',
          ],
          [
            'Correct. The speaker worries about workers, not about enslaved people.',
            'Incorrect. The speaker says nothing about their rights.',
            'Incorrect. The speaker opposes the spread of slavery.',
            'Incorrect. Immigration isn’t mentioned.',
          ]
        ),
        q(
          'How did John Brown’s raid most affect the sectional conflict?',
          [
            'It made many white Southerners believe the North wanted to attack slavery by force',
            'It started a successful uprising across Virginia',
            'It led Congress to end slavery in the territories',
            'It united Northerners and Southerners against violence',
          ],
          [
            'Correct. Praise for Brown in the North increased Southern fear.',
            'Incorrect. The raid failed within two days.',
            'Incorrect. Congress didn’t act on it.',
            'Incorrect. It pushed the regions further apart.',
          ]
        ),
      ],
      revisit:
        'Free-soilers: stop slavery’s spread, to protect free labor. Abolitionists: end slavery on moral grounds (Douglass, Tubman, John Brown). Defenders: ' +
        'racial doctrines, “positive good,” and states’ rights.',
    },
    {
      id: '5.6',
      ced: 'KC-5.2.II.B.ii, KC-5.2.II.C',
      title: 'Failure of Compromise',
      minutes: 7,
      summary:
        'The Kansas–Nebraska Act and the Dred Scott decision were meant to settle the question of slavery in the territories. Both made it worse. The Whig ' +
        'Party collapsed, and the Republican Party formed in the North.',
      body: String.raw`### Kansas–Nebraska Act, 1854
Stephen Douglas wanted a railroad through the area. To win Southern votes, his act **repealed the Missouri Compromise line** and used **popular sovereignty** in Kansas and Nebraska. Slavery could now go where it had been banned for 34 years.

Settlers for and against slavery rushed to Kansas. They set up rival governments and killed each other. The press called it **"Bleeding Kansas."** In 1856 the violence reached the Senate, where Representative Preston Brooks beat Senator Charles Sumner with a cane.

### Dred Scott v. Sandford, 1857
Dred Scott was enslaved. He had lived with his enslaver in a free state and a free territory, and he sued for his freedom. Chief Justice **Roger Taney** ruled that:
1. Black Americans were **not citizens**, so Scott couldn't sue in federal court.
2. **Congress couldn't ban slavery in any territory**, because that would take away property.

The second point made the Missouri Compromise unconstitutional. It also rejected the main goal of the Republican Party.

### The party system breaks down
The **Second Party System** (Whigs and Democrats) had members in both regions, which held the country together. Slavery and nativism broke it.

| Party | What happened |
|---|---|
| **Whigs** | Split over slavery and disappeared after 1854 |
| **Know-Nothings** | Nativists. Grew fast, then split over slavery |
| **Republicans** | Formed in 1854 to stop the spread of slavery. Almost no Southern support |
| **Democrats** | Survived, but split into Northern and Southern halves in 1860 |

With sectional parties, an election could now be won by one region alone.

${steps({
  title: 'Build a causation argument for the war',
  steps: [
    { title: 'Start with the source of the problem', body: 'The Mexican Cession (1848) opened the question of slavery in new land.' },
    { title: 'Show the attempts to solve it', body: 'The Compromise of 1850, the Kansas–Nebraska Act (1854) and Dred Scott (1857) each tried to settle it.' },
    { title: 'Explain why each one failed', body: 'Each one opened more land to slavery or forced the North to take part. So opposition in the North grew, and Southerners felt more threatened.' },
    { title: 'Connect to politics', body: 'The Whigs collapsed and the Republicans formed. National parties no longer pushed people to compromise.' },
  ],
  answer: 'Thesis: Political attempts to settle slavery in the territories between 1850 and 1857 led to war, because they destroyed the national parties and turned each region against the other.',
})}`,
      blocks: [
        timeline('The road to war', [
          [1846, 'The Wilmot Proviso passes the House but fails in the Senate'],
          [1850, 'A compromise makes California a free state'],
          [1852, 'Uncle Tom’s Cabin is published'],
          [1854, 'The Kansas–Nebraska Act repeals the Missouri Compromise'],
          [1857, 'The Supreme Court decides Dred Scott'],
          [1859, 'John Brown raids Harpers Ferry'],
          [1860, 'Abraham Lincoln is elected president'],
        ]),
      ],
      precheck: q(
        'Why did the Kansas–Nebraska Act cause so much anger in the North?',
        [
          'It allowed slavery in land where the Missouri Compromise had banned it',
          'It admitted Kansas as a slave state right away',
          'It required Northerners to return people who escaped',
          'It ended popular sovereignty in the territories',
        ],
        [
          'Correct. Northerners had thought the ban was permanent.',
          'Incorrect. It let settlers decide. Kansas joined as a free state in 1861.',
          'Incorrect. That was the Fugitive Slave Act of 1850.',
          'Incorrect. It used popular sovereignty.',
        ]
      ),
      checkpoints: [
        q(
          'How did the Dred Scott decision affect the Republican Party?',
          [
            'It said that the party’s main goal, banning slavery in the territories, was unconstitutional',
            'It gave the party strong support in the South',
            'It ended the party by banning it from elections',
            'It accepted the party’s view that Black Americans were citizens',
          ],
          [
            'Correct. This made Republicans more determined to win power and change the Court.',
            'Incorrect. The party had almost no Southern support.',
            'Incorrect. The Court didn’t ban any party.',
            'Incorrect. Taney ruled that Black Americans weren’t citizens.',
          ]
        ),
        q(
          'Why did the end of the Second Party System make war more likely?',
          [
            'Parties were no longer national, so leaders had less reason to compromise across regions',
            'It left the country with only one political party',
            'It took away the right to vote from most Southerners',
            'It gave the Supreme Court control of elections',
          ],
          [
            'Correct. A party with votes in only one region doesn’t need to please the other.',
            'Incorrect. Several parties ran in 1860.',
            'Incorrect. White men in the South could still vote.',
            'Incorrect. The Court didn’t run elections.',
          ]
        ),
      ],
      revisit:
        'Kansas–Nebraska Act (1854): repealed the Missouri Compromise and led to Bleeding Kansas. Dred Scott (1857): Black Americans aren’t citizens, and ' +
        'Congress can’t ban slavery in territories. Whigs collapsed, and the sectional Republican Party formed.',
    },
    {
      id: '5.7',
      ced: 'KC-5.2.II.D',
      title: 'Election of 1860 and Secession',
      minutes: 5,
      summary:
        'Lincoln won in 1860 on a free-soil platform without a single Southern electoral vote. After debates about secession, eleven slave states left the ' +
        'Union, and the war began at Fort Sumter.',
      body: String.raw`### Four candidates
| Candidate | Party | Position on slavery in the territories |
|---|---|---|
| **Abraham Lincoln** | Republican | Ban it |
| **Stephen Douglas** | Northern Democrat | Let settlers decide |
| **John Breckinridge** | Southern Democrat | Protect it everywhere |
| **John Bell** | Constitutional Union | Avoid the issue |

Lincoln won about 40% of the popular vote but a clear majority of electoral votes: 180 of 303. He won **no** electoral votes in the South, and in most Southern states he wasn't on the ballot.

### What Lincoln said
Lincoln's platform was **free-soil**, not abolitionist. He promised not to touch slavery where it already existed. Many white Southerners didn't believe him. They saw that a president could now be elected without them, and they expected to lose more and more power.

### Secession
1. **December 1860**: South Carolina leaves the Union.
2. **By February 1861**: six more Deep South states follow and form the **Confederate States of America**, led by Jefferson Davis.
3. **April 1861**: Confederates fire on **Fort Sumter**, South Carolina. Lincoln calls for troops.
4. **Then** four more states leave: Virginia, Arkansas, North Carolina and Tennessee.

Southern debates were contested, and many voters in the Upper South opposed secession at first.

Four slave states **stayed**: Delaware, Maryland, Kentucky and Missouri. These **border states** mattered for their people, factories and location. Lincoln was careful not to push them away.

### Why did they secede?
The states explained it themselves. South Carolina's declaration complained that Northern states had failed to return people who escaped and had elected a president "hostile to slavery." The states' right they were defending was the right to keep slavery.`,
      precheck: q(
        'What was Lincoln’s position on slavery in the election of 1860?',
        [
          'It should not spread into the territories, but he wouldn’t interfere where it existed',
          'It should be ended at once in every state',
          'Settlers should decide in each territory',
          'The federal government should protect it in the territories',
        ],
        [
          'Correct. This was the Republican free-soil platform.',
          'Incorrect. That was the abolitionist position.',
          'Incorrect. That was Stephen Douglas’s position.',
          'Incorrect. That was John Breckinridge’s position.',
        ]
      ),
      checkpoints: [
        q(
          'Why did Lincoln’s election lead Deep South states to secede before he took office?',
          [
            'It showed that a party opposed to slavery’s expansion could win without any Southern support',
            'Lincoln had signed a law ending slavery',
            'Lincoln had won by cheating in the Southern states',
            'The Supreme Court had approved secession',
          ],
          [
            'Correct. They feared permanent minority status and the end of slavery over time.',
            'Incorrect. He wasn’t yet president and had promised not to end slavery in the states.',
            'Incorrect. He wasn’t even on the ballot in most of them.',
            'Incorrect. The Court never did this.',
          ]
        ),
        q(
          'What did Virginia, Arkansas, North Carolina and Tennessee have in common?',
          [
            'They seceded only after the fighting began at Fort Sumter',
            'They were the first states to secede',
            'They were slave states that stayed in the Union',
            'They voted for Lincoln in 1860',
          ],
          [
            'Correct. Lincoln’s call for troops pushed them to choose a side.',
            'Incorrect. South Carolina and the Deep South left first.',
            'Incorrect. Those were Delaware, Maryland, Kentucky and Missouri.',
            'Incorrect. Lincoln won no Southern electoral votes.',
          ]
        ),
      ],
      revisit:
        'Lincoln won in 1860 with a free-soil platform and no Southern electoral votes. South Carolina seceded first (December 1860), then six more. After ' +
        'Fort Sumter, four more left. Four border states stayed in the Union.',
    },
    {
      id: '5.8',
      ced: 'KC-5.3.I.A, KC-5.3.I.D',
      title: 'Military Conflict in the Civil War',
      minutes: 7,
      summary:
        'The Confederacy won many early battles, but the Union had more people, factories and railroads. Better leadership, key victories and the ' +
        'destruction of Southern infrastructure brought a Union victory in 1865.',
      body: String.raw`### Resources in 1861
| | Union | Confederacy |
|---|---|---|
| People | 18.5 million | 9 million, about 3.5 million of them enslaved |
| Factories | 101,000 | 21,000 |
| Factory workers | 1.1 million | 111,000 |
| Miles of railroad | 20,000 | 9,000 |

The border states aren't counted here. They would add to the Union's lead.

The Confederacy had advantages too. It fought a **defensive** war on land it knew, and it had experienced officers such as Robert E. Lee. It didn't need to conquer the North. It only had to last until the North gave up.

### Why the Union won
1. **Leadership and strategy.** Lincoln tried several generals before **Ulysses S. Grant**. Grant attacked on several fronts at once and kept going after losses.
2. **Key victories.** See the table below.
3. **Resources.** The Union could replace soldiers and supplies. The navy **blockaded** Southern ports.
4. **Destruction of infrastructure.** In 1864, **William T. Sherman** marched through Georgia, destroying railroads, farms and factories.

| Battle | Why it mattered |
|---|---|
| **Antietam**, September 1862 | Stopped Lee's invasion and let Lincoln announce emancipation |
| **Gettysburg**, July 1863 | Ended Lee's second invasion of the North |
| **Vicksburg**, July 1863 | Gave the Union the Mississippi River and split the Confederacy |

Lee surrendered to Grant at **Appomattox Court House** in April 1865. A recent study estimates about 698,000 deaths, more than in any other American war.

### Opposition at home
Both governments **drafted** soldiers, raised taxes and printed money. Both faced protests.
- **Union:** the 1863 **New York City draft riots**, where white mobs attacked Black residents. Antiwar Democrats were called **Copperheads**. Lincoln suspended **habeas corpus** and jailed some critics.
- **Confederacy:** bread riots in Richmond, and anger that men who enslaved twenty or more people could avoid the draft. People called it "a rich man's war and a poor man's fight."`,
      blocks: [
        sort('Whose advantage was it?', ['Union', 'Confederacy'], [
          ['Most of the country’s factories', 0, 'The Union had about five times as many.'],
          ['Fighting on land it knew, to defend it', 1, 'The Union had to invade and hold territory.'],
          ['A navy that could close the other side’s ports', 0, 'The blockade cut off trade.'],
          ['Many of the experienced officers at the start', 1, 'Robert E. Lee and others joined the Confederacy.'],
          ['A larger railroad network', 0, 'Railroads moved troops and supplies.'],
          ['It could win by not losing', 1, 'It only had to outlast the North’s will to fight.'],
        ]),
      ],
      precheck: q(
        'Which Union advantage mattered most in a long war?',
        [
          'More people and industry to replace losses',
          'More experienced generals at the start',
          'Fighting mostly on its own land',
          'Support from Britain and France',
        ],
        [
          'Correct. The longer the war lasted, the more resources mattered.',
          'Incorrect. The Confederacy had an early advantage in leadership.',
          'Incorrect. Most of the war was fought in the South.',
          'Incorrect. Britain and France stayed neutral.',
        ]
      ),
      checkpoints: [
        q(
          'Why was the capture of Vicksburg in July 1863 important?',
          [
            'It gave the Union control of the Mississippi River and split the Confederacy',
            'It ended the war in the East',
            'It let the Confederacy invade Pennsylvania',
            'It brought Britain into the war for the Union',
          ],
          [
            'Correct. Texas, Arkansas and Louisiana were cut off from the rest.',
            'Incorrect. The war went on until 1865.',
            'Incorrect. Lee had already invaded Pennsylvania and lost at Gettysburg.',
            'Incorrect. Britain never joined.',
          ]
        ),
        q(
          'What do the New York City draft riots and the Richmond bread riots have in common?',
          [
            'They show that both sides faced opposition at home',
            'They were led by abolitionists',
            'They forced both governments to end the draft',
            'They happened after the war ended',
          ],
          [
            'Correct. Both governments fought the war despite home front unrest.',
            'Incorrect. The rioters in New York attacked Black residents and abolitionists.',
            'Incorrect. Both drafts continued.',
            'Incorrect. Both happened in 1863.',
          ]
        ),
      ],
      revisit:
        'Union advantages: people, industry, railroads, navy. Turning points: Antietam (1862), Gettysburg and Vicksburg (July 1863), Sherman’s march (1864). ' +
        'Both sides used drafts and faced home front opposition.',
    },
    {
      id: '5.9',
      ced: 'KC-5.3.I.B–C',
      title: 'Government Policies During the Civil War',
      minutes: 6,
      summary:
        'Lincoln began the war to save the Union. The Emancipation Proclamation made it a war against slavery too, helped keep Europe out, and opened the ' +
        'army to Black soldiers. The Gettysburg Address tied the war to the nation’s founding ideals.',
      body: String.raw`### Lincoln's first goal: the Union
In 1862 Lincoln wrote, "My paramount object in this struggle is to save the Union, and is not either to save or to destroy slavery." Most Union supporters felt the same way in 1861.

Enslaved people changed the question. Thousands fled to Union lines, and the army had to decide what to do with them.

### The Emancipation Proclamation, January 1, 1863
It declared free all enslaved people in areas **still in rebellion**.

| It did | It didn't |
|---|---|
| Make ending slavery a goal of the war | Free people in the border states |
| Help stop Britain and France from recognizing the Confederacy | Free people in Confederate areas the Union already held |
| Let Black men join the army and navy | End slavery permanently (the 13th Amendment did that) |

Lincoln used his power as commander in chief, so he called it a **war measure**. That's why it covered only enemy territory.

### Black Americans in the war
About 180,000 Black men served in the Union Army, many of them formerly enslaved. The **54th Massachusetts** became famous for its attack on Fort Wagner. Black soldiers were paid less than white soldiers until 1864.

Each person who left a plantation took labor from the Confederacy and often gave it to the Union.

### The Gettysburg Address, November 1863
Lincoln began, "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal."

Count back 87 years from 1863 and you reach **1776**, the Declaration of Independence, not the Constitution. Lincoln was saying that the war was about finishing what the founders began: "a new birth of freedom."

### Sourcing the address
- **Purpose:** to give meaning to the deaths and keep up support for the war.
- **Audience:** Northerners, many of them tired of the fighting.
- **Situation:** four months after a costly victory, and a year before an election.`,
      precheck: q(
        'Whom did the Emancipation Proclamation declare free?',
        [
          'Enslaved people in areas still in rebellion against the Union',
          'All enslaved people in the United States',
          'Enslaved people in the border states only',
          'Only enslaved people who joined the Union Army',
        ],
        [
          'Correct. It was a war measure against the Confederacy.',
          'Incorrect. The 13th Amendment did that in 1865.',
          'Incorrect. The border states were left out.',
          'Incorrect. It covered everyone in the areas in rebellion.',
        ]
      ),
      checkpoints: [
        q(
          'How did the Emancipation Proclamation affect relations with Britain?',
          [
            'It made it harder for Britain to support the Confederacy, because the war was now against slavery',
            'It led Britain to declare war on the Union',
            'It ended the cotton trade between Britain and the North',
            'It convinced Britain to recognize the Confederacy',
          ],
          [
            'Correct. Britain had ended slavery in its empire, and its public opposed fighting for it.',
            'Incorrect. Britain stayed neutral.',
            'Incorrect. Cotton came from the South, and the blockade reduced that trade.',
            'Incorrect. Britain never recognized the Confederacy.',
          ]
        ),
        q(
          'Why did Lincoln refer to 1776 in the Gettysburg Address?',
          [
            'To connect the war to the Declaration’s promise that all men are created equal',
            'To remind listeners of the Constitution’s protection of slavery',
            'To celebrate the anniversary of the battle',
            'To argue that states had a right to secede',
          ],
          [
            'Correct. He presented the war as the fulfillment of founding ideals.',
            'Incorrect. The Constitution was written in 1787, and Lincoln didn’t mention it.',
            'Incorrect. The battle was in July 1863.',
            'Incorrect. He was fighting to prevent secession.',
          ]
        ),
      ],
      revisit:
        'The war’s goal grew from saving the Union to ending slavery. The Emancipation Proclamation (1863) covered areas in rebellion, kept Europe from ' +
        'backing the Confederacy, and opened the army to Black men. Gettysburg Address: equality from 1776.',
    },
    {
      id: '5.10',
      ced: 'KC-5.3.II.A–C, KC-5.3.II.ii',
      title: 'Reconstruction',
      minutes: 8,
      summary:
        'Three amendments ended slavery, made Black Americans citizens and gave Black men the vote. Congress and President Johnson fought over how to ' +
        'rebuild the South. The gains were real but short.',
      body: String.raw`### Three amendments
| Amendment | Year | What it did |
|---|---|---|
| **13th** | 1865 | Ended slavery |
| **14th** | 1868 | Citizenship, due process and equal protection of the laws |
| **15th** | 1870 | No denying the vote because of race |

One way to remember the order: **free, citizens, vote**.

The 14th changed the relationship between the states and the federal government. Now the federal government could protect people's rights **from their own states**.

### Two plans
| | Presidential Reconstruction | Congressional (Radical) Reconstruction |
|---|---|---|
| Years | 1865–1867 | 1867–1877 |
| Leaders | Andrew Johnson | Thaddeus Stevens, Charles Sumner |
| Approach | Quick return, pardons for most Confederates | Army in the South, new state constitutions, votes for Black men |

Under Johnson, Southern states passed **Black Codes**, laws that limited where Black people could work and live. Johnson vetoed civil rights bills. In 1866 voters elected a Congress that could override him.

The **Reconstruction Acts** of 1867 divided the South into military districts. In 1868 the House **impeached** Johnson. The Senate came one vote short of removing him.

### What changed
- The **Freedmen's Bureau** provided food, legal help and schools.
- Black men voted and held office. **Hiram Revels** and **Blanche K. Bruce** became U.S. senators.
- Black Southerners reunited families, built churches and started colleges.
- New state governments opened the South's first widespread public schools.

### The women's movement divides
The 14th Amendment used the word "male," and the 15th said nothing about sex. Women who had worked for abolition were angry.
- **Elizabeth Cady Stanton** and **Susan B. Anthony** opposed the 15th because it left out women.
- **Lucy Stone** and Frederick Douglass supported it and planned to work for women's votes next.

In 1869 the movement split into two organizations.`,
      blocks: [
        sort('Which amendment applies?', ['13th', '14th', '15th'], [
          ['A person can’t be held in slavery', 0, 'It ended slavery in 1865.'],
          ['A man can’t be turned away from voting because of his race', 2, 'It protects the vote from racial limits.'],
          ['A child born in Georgia is a U.S. citizen', 1, 'It grants citizenship by birth.'],
          ['A state must give people equal protection of its laws', 1, 'This is the Equal Protection Clause.'],
          ['It reversed Dred Scott’s rule on citizenship', 1, 'Dred Scott had said Black Americans weren’t citizens.'],
        ]),
      ],
      precheck: q(
        'What did the 14th Amendment do?',
        [
          'It granted citizenship and equal protection of the laws',
          'It ended slavery',
          'It gave Black men the right to vote',
          'It gave women the right to vote',
        ],
        [
          'Correct. It also promised due process.',
          'Incorrect. That was the 13th.',
          'Incorrect. That was the 15th.',
          'Incorrect. That was the 19th, in 1920.',
        ]
      ),
      checkpoints: [
        q(
          'How did Radical Republicans in Congress differ from President Johnson?',
          [
            'They wanted federal power to protect the rights of Black Southerners, while he wanted a quick return to the Union',
            'They wanted to let former Confederates govern at once, while he wanted military rule',
            'They opposed the 14th Amendment, while he supported it',
            'They wanted to bring back slavery, while he wanted to end it',
          ],
          [
            'Correct. This fight led to the Reconstruction Acts and Johnson’s impeachment.',
            'Incorrect. This reverses the two positions.',
            'Incorrect. Radicals passed it, and Johnson opposed it.',
            'Incorrect. Neither wanted this. The 13th Amendment had ended slavery.',
          ]
        ),
        q(
          'Why did the women’s rights movement split in 1869?',
          [
            'Its members disagreed about supporting an amendment that protected Black men’s votes but not women’s',
            'Some members wanted to bring back slavery',
            'Congress had given women the vote in some states only',
            'Its leaders joined different political parties',
          ],
          [
            'Correct. Stanton and Anthony opposed the 15th Amendment, and Stone supported it.',
            'Incorrect. The movement had grown out of abolitionism.',
            'Incorrect. Congress hadn’t given women the vote anywhere.',
            'Incorrect. The amendment was the issue.',
          ]
        ),
      ],
      revisit:
        '13th: ended slavery. 14th: citizenship and equal protection. 15th: vote regardless of race. Johnson’s quick plan allowed Black Codes. Congress took ' +
        'over in 1867. Black men voted and held office. The women’s movement split over the 15th.',
    },
    {
      id: '5.11',
      ced: 'KC-5.3.II.D–E',
      title: 'Failure of Reconstruction',
      minutes: 7,
      summary:
        'White Southern violence and fading Northern support ended Reconstruction by 1877. Sharecropping kept many families in debt. Even so, the 14th and ' +
        '15th Amendments became the basis for civil rights victories in the 20th century.',
      body: String.raw`### Land and debt
Formerly enslaved people wanted land of their own. Most never got it, because plantation owners kept most of the land. Without money or land, many turned to **sharecropping**:
1. A family farms part of an owner's land.
2. It pays with a **share of the crop**, often half.
3. It buys food, seed and tools on **credit** from a store. The store holds a claim on the crop, called a **crop lien**.
4. At harvest, the owner and the store are paid first. Often nothing is left, and the debt carries over.

Poor white farmers were trapped in the same system. Stores wanted cotton, so farmers planted it every year. This wore out the soil and helped keep prices low.

### How Black Americans lost their rights
- **Violence.** The **Ku Klux Klan** and other groups attacked Black voters and Republicans.
- **Supreme Court decisions.** *United States v. Cruikshank* (1876) made it hard for the federal government to punish mob violence.
- **Local tactics.** Later came poll taxes, literacy tests and segregation laws.

### Why the North gave up
- The **Panic of 1873** turned attention to jobs and money.
- Scandals in President Grant's administration hurt Republicans.
- Many white Northerners were tired of the issue and shared the South's racism.

The **Compromise of 1877** settled the disputed election of 1876. Rutherford B. Hayes became president, and the last federal troops protecting Republican governments in the South were withdrawn. White Democrats called their takeover "**Redemption**."

### Continuity and change
| Changed | Stayed the same |
|---|---|
| Slavery was over | Plantation owners kept most of the land |
| Black families, churches and schools grew | Most Black Southerners still did farm work for white landowners |
| The Constitution promised equal protection | States ignored the promise for decades |

The amendments stayed in the Constitution. In the 20th century, courts used the 14th in cases such as *Brown v. Board of Education* (1954).`,
      blocks: [{ type: 'sim', sim: 'sharecrop-lab' }],
      precheck: q(
        'Why did many sharecroppers stay in debt?',
        [
          'They paid a share of the crop and also owed interest on supplies bought on credit',
          'They were paid high wages but spent them quickly',
          'They had to pay for the land they owned',
          'They were taxed by the Freedmen’s Bureau',
        ],
        [
          'Correct. Often the family’s share didn’t cover the debt.',
          'Incorrect. Sharecroppers weren’t paid wages.',
          'Incorrect. They didn’t own the land.',
          'Incorrect. The Bureau gave aid and closed in 1872.',
        ]
      ),
      checkpoints: [
        q(
          'Which best explains why Reconstruction ended?',
          [
            'White Southern resistance continued while Northern support faded',
            'Black Southerners had gained full equality',
            'The Supreme Court ended the 14th Amendment',
            'Southern states agreed to give land to formerly enslaved people',
          ],
          [
            'Correct. Violence in the South and a lack of will in the North worked together.',
            'Incorrect. Rights were being taken away.',
            'Incorrect. The Court read it narrowly, but it stayed in the Constitution.',
            'Incorrect. Most land stayed with plantation owners.',
          ]
        ),
        q(
          'A historian writes that Reconstruction was “a failure in its time but a foundation for later.” Which evidence best supports the second part?',
          [
            'Courts in the 20th century used the 14th Amendment to strike down segregation',
            'Sharecropping spread across the South after 1870',
            'Federal troops left the South in 1877',
            'The Ku Klux Klan formed in 1866',
          ],
          [
            'Correct. The amendments became the legal basis for later victories.',
            'Incorrect. This supports the idea of failure.',
            'Incorrect. This also supports the idea of failure.',
            'Incorrect. This shows resistance at the time.',
          ]
        ),
      ],
      revisit:
        'Sharecropping and crop liens kept families in debt. Violence, Court decisions and local laws took away rights. The Panic of 1873 and tired Northern ' +
        'voters led to the Compromise of 1877. The 14th and 15th Amendments mattered later.',
    },
    {
      id: '5.12',
      ced: 'KC-5.1–5.3 review',
      title: 'Comparison in Period 5',
      minutes: 6,
      summary:
        'The Civil War settled slavery and secession. It left open how much power the federal government has and what citizenship means. Comparing what ' +
        'changed most is the skill for this topic.',
      body: String.raw`### Settled and unsettled
| Settled by 1877 | Still argued about |
|---|---|
| Slavery was over | What equal citizenship means in practice |
| States can't secede | How far federal power can go to protect rights |
| The Union reaches the Pacific | The place of Native nations and immigrants |

### Comparing effects
The learning objective asks you to compare the **relative significance** of the war's effects on American values. That means saying which mattered **more**, and why.

A weak answer lists effects. A strong answer ranks them and gives a reason.

${steps({
  title: 'Write a comparison thesis',
  steps: [
    { title: 'Choose two effects', body: 'For example, the end of slavery and the growth of federal power.' },
    { title: 'Name a similarity', body: 'Both came from the war, and both changed what the federal government could tell a state to do.' },
    { title: 'Name a difference that matters', body: 'Ending slavery was permanent. The use of federal power to protect Black citizens faded by 1877.' },
    { title: 'Judge and explain', body: 'Say which effect was more significant, and use “because.”' },
  ],
  answer: 'Although the war greatly expanded federal power, ending slavery was its more significant effect, because emancipation lasted while federal protection of rights was given up by 1877.',
})}

### Evidence to have ready
- **Expansion:** Texas, Mexican Cession, Homestead Act
- **Conflict:** Fugitive Slave Act, Bleeding Kansas, Dred Scott
- **War:** Emancipation Proclamation, Gettysburg, Sherman's march
- **Reconstruction:** the three amendments, Freedmen's Bureau, sharecropping, Compromise of 1877`,
      blocks: [
        timeline('Period 5 at a glance', [
          [1848, 'The Treaty of Guadalupe Hidalgo ends the war with Mexico'],
          [1854, 'The Republican Party forms'],
          [1861, 'Confederates fire on Fort Sumter'],
          [1863, 'The Emancipation Proclamation takes effect'],
          [1865, 'Lee surrenders to Grant'],
          [1870, 'The 15th Amendment is ratified'],
          [1877, 'The last federal troops stop protecting Southern governments'],
        ]),
      ],
      precheck: q(
        'Which question did the Civil War settle?',
        [
          'Whether a state could leave the Union',
          'Whether all citizens would be treated equally',
          'How much power the federal government should have',
          'Whether women should vote',
        ],
        [
          'Correct. The Union victory ended the claim that states could secede.',
          'Incorrect. This stayed unresolved after 1877.',
          'Incorrect. This is still debated.',
          'Incorrect. That came with the 19th Amendment in 1920.',
        ]
      ),
      checkpoints: [
        q(
          'Which thesis best compares the significance of two effects of the Civil War?',
          [
            'The end of slavery changed American life more than the growth of federal power did, because it was permanent and reached millions of people',
            'The Civil War had many important effects on the United States',
            'The Civil War ended slavery and increased federal power',
            'The Civil War began in 1861 and ended in 1865',
          ],
          [
            'Correct. It ranks two effects and gives a reason.',
            'Incorrect. It’s too general and compares nothing.',
            'Incorrect. It lists two effects without comparing them.',
            'Incorrect. It’s a fact, not an argument.',
          ]
        ),
        q(
          'Which pair shows both a change and a continuity in the South after 1865?',
          [
            'Slavery ended, but plantation owners kept most of the land',
            'Slavery ended, and Black men gained the vote',
            'Plantation owners kept their land, and cotton remained the main crop',
            'The Confederacy fell, and its president was captured',
          ],
          [
            'Correct. The first part is a change. The second part is a continuity.',
            'Incorrect. Both are changes.',
            'Incorrect. Both are continuities.',
            'Incorrect. Both are changes.',
          ]
        ),
      ],
      revisit:
        'The war settled slavery and secession, but not citizenship or federal power. A comparison thesis ranks two effects and says why with “because.”',
    },
  ],
};

export default pack;
