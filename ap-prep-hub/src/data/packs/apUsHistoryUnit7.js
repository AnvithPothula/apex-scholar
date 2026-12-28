/**
 * AP U.S. History Unit 7: Period 7, 1890–1945 — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics
 * 7.1–7.15, key concepts KC-7.1, KC-7.2 and KC-7.3). The CED names few people
 * and events, so the ones here are standard evidence for its key concepts.
 * Quotations are public domain or U.S. government works: the Anti-Imperialist
 * League 1899, Sinclair 1906, Muir 1912, Wilson 1917, Holmes 1919, Roosevelt
 * 1933 and 1941.
 *
 * Four Apex simulations, all on real data: league-vote-lab (roll calls from
 * Voteview, counted by party), quota-lab (the yearly quotas of the 1921 and
 * 1924 laws), margin-lab (the Dow's real falls; the purchase is made up) and
 * jobs-lab (Lebergott's and Darby's unemployment estimates). McCreary's
 * MicroSims for this period are diagrams and card explorers, so nothing here is
 * adapted from them.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-us-history/unit-7',
  subject: 'AP U.S. History',
  unit: 'Unit 7: Period 7, 1890–1945',
  examWeight: '10–17% of the exam',
  intro:
    'In these 55 years the United States took an overseas empire, fought two world wars, and went through its worst depression. ' +
    'Two arguments run through all of it. How much should the government do about the economy? And how much should the country do about the rest of the world?',
  sections: [
    {
      id: '7.1–7.2',
      ced: 'KC-7.1, KC-7.2, KC-7.3, KC-7.3.I.A–B',
      title: 'Context, and the Debate Over Empire',
      minutes: 8,
      summary:
        'By the 1890s the country was industrial, and many believed the frontier was closed. Imperialists wanted markets, bases and influence overseas. Anti-imperialists said that ruling other peoples broke American principles.',
      body: String.raw`### Three stories to follow
- **Reform:** Progressives, then the New Deal, gave government a larger job.
- **Culture and movement:** radio, film, migration and new limits on immigration.
- **War:** 1898, 1917 and 1941 each pulled the country further into world affairs.

### Why look overseas in the 1890s?
| Reason | Example |
|---|---|
| **Markets** | Factories made more than Americans could buy |
| **Rivalry** | European empires were dividing Africa and Asia |
| **The "closed" frontier** | The 1890 census found no clear frontier line. **Frederick Jackson Turner** (1893) said that the frontier had shaped America |
| **Navy** | **Alfred Thayer Mahan** argued in 1890 that great nations need sea power and bases |
| **Racial theories** | Many claimed that white Americans had a duty to rule others |

**Hawaii** shows several at once. American sugar planters helped to overthrow **Queen Liliʻuokalani** in 1893. The U.S. annexed the islands in 1898.

### The other side
The **Anti-Imperialist League** (1898) included Mark Twain, Andrew Carnegie and Jane Addams. Its arguments:

- **Self-determination:** people have the right to govern themselves.
- **Tradition:** the U.S. should stay out of foreign affairs.
- **Race:** some opposed empire because they didn't want nonwhite people to become citizens.

*Careful:* **both sides used racial theories.** This is an easy complexity point.

${steps({
  title: 'Source a line from the Anti-Imperialist League (1899): imperialism “is hostile to liberty”',
  steps: [
    { title: 'Who and when', body: 'A group opposed to empire, writing in 1899, soon after the U.S. took the Philippines.' },
    { title: 'Purpose', body: 'It wants voters and Congress to give the islands their independence.' },
    { title: 'Why the purpose matters', body: 'So it reminds readers of the American Revolution, when Americans refused to be ruled without consent.' },
  ],
  answer: 'Because the League wanted to turn voters against holding the Philippines, it presents empire as a betrayal of America’s own founding ideas.',
})}`,
      blocks: [
        sort('Imperialist or anti-imperialist?', ['Imperialist', 'Anti-imperialist'],
          ['“Our factories need customers in Asia.”', 'Imperialist', 'It is the argument about markets.'],
          ['“We fought a king in 1776. We can’t become one.”', 'Anti-imperialist', 'It is about self-determination.'],
          ['“A great nation needs a navy with bases across the Pacific.”', 'Imperialist', 'This is Mahan’s argument.'],
          ['“Washington warned us to stay out of foreign quarrels.”', 'Anti-imperialist', 'It uses the tradition of isolationism.'],
          ['“The frontier at home is closed, so we must look abroad.”', 'Imperialist', 'It builds on Turner’s idea.'],
          ['“If we don’t take the islands, Germany will.”', 'Imperialist', 'It is about competition with European empires.']),
      ],
      precheck: ask('What did imperialists mean when they said that the frontier was “closed”?',
        ['There was no large unsettled region left in the West', 'So they argued that Americans had to expand overseas.'],
        ['Immigrants couldn’t enter the country', 'It was about land, not immigration.'],
        ['Native nations had won back the West', 'They had been forced onto reservations.'],
        ['Railroads had stopped running', 'Railroads helped to settle the West.']),
      checkpoints: [
        ask('Which argument was used by people on both sides of the debate over empire?',
          ['Ideas about racial differences', 'Some wanted to rule nonwhite peoples, and others wanted to keep them out of the nation.'],
          ['The need for naval bases', 'Only imperialists used it.'],
          ['The right of self-determination', 'It was an anti-imperialist argument.'],
          ['The need for new markets', 'It was mostly an imperialist argument.']),
        ask('Which earlier development best helps explain why business leaders wanted overseas markets in the 1890s?',
          ['Industrial growth after the Civil War', 'Factories produced more than Americans could buy.'],
          ['The end of the slave trade in 1808', 'It is too early and about something else.'],
          ['The Louisiana Purchase', 'It added land at home in 1803.'],
          ['The New Deal', 'It came forty years later.']),
      ],
      revisit:
        'Imperialists: markets, rivalry, Mahan’s navy, a closed frontier, racial theories. Anti-imperialists: self-determination, isolationism, and also race. Hawaii: queen overthrown 1893, annexed 1898.',
    },
    {
      id: '7.3',
      ced: 'KC-7.3.I.C',
      title: 'The Spanish–American War',
      minutes: 7,
      summary:
        'In 1898 the U.S. beat Spain in a few months. It gained Puerto Rico, Guam and the Philippines, controlled Cuba, and then fought Filipinos who wanted independence.',
      body: String.raw`### How it started
Cubans were fighting Spain for independence. **Yellow journalism**, meaning newspapers full of shocking and exaggerated stories, made Americans angry at Spain. In February 1898 the battleship ***Maine*** exploded in Havana, and more than 260 sailors died. The cause was unclear, but the papers blamed Spain. Congress declared war in April.

### What the U.S. gained
| Place | What happened |
|---|---|
| **Puerto Rico, Guam** | Became U.S. territories |
| **Philippines** | Bought from Spain for \$20 million |
| **Cuba** | Independent on paper. The **Platt Amendment** (1901) let the U.S. step in |

### The war after the war
Filipinos led by **Emilio Aguinaldo** had fought Spain and expected independence. When the U.S. stayed, they fought the U.S. too, from 1899 to 1902. About 4,200 American soldiers and at least 200,000 Filipino civilians died, most of them from hunger and disease.

This is the strongest evidence for anti-imperialists: a nation born in a revolt against empire had crushed one.

### A larger role in the world
- **Asia:** the **Open Door** policy (1899) asked that all nations be free to trade in China.
- **Latin America:** the **Roosevelt Corollary** (1904) said that the U.S. could act as a police power in the Western Hemisphere.
- **Panama Canal:** opened in 1914, it let the navy move quickly between two oceans.

*Compare:* the Monroe Doctrine (1823) told **Europe** to stay out. The Roosevelt Corollary said that the **U.S.** could go in.`,
      blocks: [
        sort('Cause or effect of the war of 1898?', ['Cause', 'Effect'],
          ['Newspapers print shocking stories about Spain.', 'Cause', 'Yellow journalism stirred up anger.'],
          ['The U.S. takes control of the Philippines.', 'Effect', 'Spain gave it up in the peace treaty.'],
          ['The Maine explodes in Havana harbor.', 'Cause', 'The papers blamed Spain.'],
          ['Filipinos fight American troops.', 'Effect', 'They expected independence after the war.'],
          ['Cubans revolt against Spanish rule.', 'Cause', 'Many Americans supported them.'],
          ['The Platt Amendment limits Cuba’s independence.', 'Effect', 'It came in 1901.']),
      ],
      precheck: ask('What did the United States gain from the war with Spain?',
        ['Territories in the Caribbean and the Pacific', 'Puerto Rico, Guam and the Philippines.'],
        ['Texas and California', 'They came from Mexico in the 1840s.'],
        ['Alaska', 'It was bought from Russia in 1867.'],
        ['Colonies in Africa', 'It gained none there.']),
      checkpoints: [
        ask('Why did Filipinos fight the United States after 1898?',
          ['The U.S. took control and refused them independence', 'They had fought Spain for self-rule.'],
          ['They wanted Spain to return', 'They had been fighting Spain.'],
          ['The U.S. refused to trade with them', 'Trade was one reason that it stayed.'],
          ['They supported Japan in World War II', 'That war came forty years later.']),
        ask('How did the Roosevelt Corollary change the Monroe Doctrine?',
          ['It claimed a right for the U.S. to step into Latin American countries', 'The older doctrine only warned Europe to stay out.'],
          ['It invited Europe to build new colonies', 'It aimed to keep Europe out.'],
          ['It ended U.S. interest in Latin America', 'It increased it.'],
          ['It gave Cuba full independence', 'Cuba stayed under U.S. influence.']),
      ],
      revisit:
        '1898: yellow journalism, the Maine, a short war. Gains: Puerto Rico, Guam, Philippines, and control over Cuba (Platt Amendment). Filipinos fought U.S. rule, 1899–1902. Then the Open Door, the Roosevelt Corollary and the Panama Canal.',
    },
    {
      id: '7.4a',
      ced: 'KC-7.1.II.A, KC-7.1.II.B, KC-7.1.II.D',
      title: 'The Progressives',
      minutes: 10,
      summary:
        'Journalists and middle-class reformers, many of them women, asked government to fix corruption, dangerous work and unfair business. They won laws and four amendments, but they disagreed about race, immigration and experts.',
      body: String.raw`### Who they were
Progressives were often **middle and upper class**, lived in cities, and included many **women**. Unlike the Populists, they were not mostly farmers.

**Muckrakers** were journalists who exposed problems:

| Writer | Target |
|---|---|
| **Ida Tarbell** | Standard Oil |
| **Lincoln Steffens** | Corrupt city governments |
| **Upton Sinclair**, *The Jungle* (1906) | Meatpacking plants |
| **Ida B. Wells** | Lynching |

Sinclair wanted help for the workers. Readers worried about their meat. He said, "I aimed at the public's heart, and by accident I hit it in the stomach."

### What they changed
| Goal | Result |
|---|---|
| **Regulate business** | Pure Food and Drug Act (1906), Federal Reserve (1913), Clayton Antitrust Act (1914) |
| **More democracy** | Direct primary, initiative, referendum, recall |
| **Moral reform** | Prohibition |
| **City life** | Settlement houses, building rules, child labor laws |

### Four amendments
- **16th** (1913): income tax
- **17th** (1913): voters elect senators
- **18th** (1919): no alcohol
- **19th** (1920): women can vote

### Where they disagreed
- **Race:** many supported or ignored segregation. President Wilson let his departments separate Black and white workers. **W. E. B. Du Bois** and others founded the **NAACP** in 1909.
- **Who decides:** some trusted voters. Others wanted **experts** to run government.
- **Immigration:** some helped immigrants settle. Others wanted to keep them out.`,
      blocks: [
        sort('Which Progressive goal?', ['Regulate business', 'More democracy', 'Moral reform'],
          ['The Federal Reserve is created to steady the banks', 'Regulate business', 'It dates from 1913.'],
          ['Voters, not state legislatures, choose senators', 'More democracy', 'This is the 17th Amendment.'],
          ['Alcohol is banned', 'Moral reform', 'This is the 18th Amendment.'],
          ['Inspectors check meatpacking plants', 'Regulate business', 'It followed The Jungle.'],
          ['Citizens can propose a law by collecting signatures', 'More democracy', 'This is the initiative.'],
          ['Women win the vote nationwide', 'More democracy', 'This is the 19th Amendment.']),
        timeline('Progressive reforms in order',
          [1904, 'Ida Tarbell publishes her history of Standard Oil.'],
          [1906, 'Congress passes the Pure Food and Drug Act.'],
          [1909, 'The NAACP is founded.'],
          [1913, 'The 16th and 17th Amendments are ratified.'],
          [1920, 'The 19th Amendment is ratified.']),
      ],
      precheck: ask('What was a muckraker?',
        ['A journalist who exposed corruption and injustice', 'Tarbell and Sinclair are examples.'],
        ['A farmer in the Populist Party', 'Muckrakers were writers.'],
        ['A boss of a city machine', 'Muckrakers attacked bosses.'],
        ['A soldier in the Spanish–American War', 'The word is about journalism.']),
      checkpoints: [
        ask('Which statement best describes a limit of the Progressive movement?',
          ['Many Progressives accepted or ignored racial segregation', 'Wilson’s government even extended it.'],
          ['Progressives never passed a national law', 'They passed many.'],
          ['Women were not allowed to take part', 'Women were central to it.'],
          ['Progressives opposed all government action', 'They called for more of it.']),
        ask('Direct primaries, the initiative and the recall all aimed to',
          ['take power from party bosses and give it to voters', 'They expanded popular participation.'],
          ['give experts control of city government', 'That was a different Progressive idea.'],
          ['stop immigration', 'They were about elections.'],
          ['raise tariffs', 'They have nothing to do with trade.']),
      ],
      revisit:
        'Middle-class reformers and muckrakers (Tarbell, Steffens, Sinclair, Wells). Aims: regulate the economy, expand democracy, moral reform. Amendments 16–19. Divided over segregation, experts and immigration.',
    },
    {
      id: '7.4b',
      ced: 'KC-7.1.II.C',
      title: 'Preservation or Conservation?',
      minutes: 4,
      summary:
        'Both groups supported national parks. Preservationists wanted to leave nature alone. Conservationists wanted government to manage its use, so that it would last.',
      body: String.raw`### Two answers to overuse
| | Preservationist | Conservationist |
|---|---|---|
| **Leader** | **John Muir** | **Gifford Pinchot** |
| **Nature is** | Valuable in itself | A resource to use carefully |
| **Government should** | Protect it from use | Plan its use |

**They agreed** on national parks and on stopping waste. **They disagreed** on whether protected land could be used.

### The test: Hetch Hetchy
San Francisco wanted to dam the **Hetch Hetchy** valley, inside Yosemite National Park, for water. Pinchot said yes: many people would benefit. Muir compared it to destroying churches: "As well dam for water-tanks the people's cathedrals." Congress allowed the dam in **1913**.

### What government did
President **Theodore Roosevelt**, a conservationist, protected about 230 million acres of public land. The **National Park Service** followed in 1916.

*Memory help:* **pre**serve means keep it as it was **before**. **Con**serve means use it **with** care.`,
      blocks: [
        sort('Muir or Pinchot?', ['Preservationist (Muir)', 'Conservationist (Pinchot)'],
          ['“Cut some trees, and plant new ones for our children to cut.”', 'Conservationist (Pinchot)', 'It is planned use.'],
          ['“No road, no dam and no saw should enter this valley.”', 'Preservationist (Muir)', 'It protects nature from use.'],
          ['“A dam here gives clean water to a whole city.”', 'Conservationist (Pinchot)', 'It weighs the benefit to many people.'],
          ['“Mountains have a value that can’t be counted in dollars.”', 'Preservationist (Muir)', 'Nature is valuable in itself.']),
      ],
      precheck: ask('What did preservationists and conservationists agree on?',
        ['The country needed national parks', 'They differed on how land could be used.'],
        ['All forests should be cut down', 'Both opposed waste.'],
        ['Hetch Hetchy should be dammed', 'Muir fought against it.'],
        ['Government should ignore the land', 'Both wanted it to act.']),
      checkpoints: [
        ask('A forester says that logging should continue but with limits, so the forest never runs out. This view is',
          ['conservationist', 'It is planned use.'],
          ['preservationist', 'A preservationist would stop the logging.'],
          ['laissez-faire', 'That view would set no limits.'],
          ['isolationist', 'That word is about foreign policy.']),
        ask('Why is the fight over Hetch Hetchy good evidence for a comparison?',
          ['It shows two groups that both loved parks and disagreed on their use', 'You can show a similarity and a difference.'],
          ['It shows that everyone agreed about nature', 'It shows a disagreement.'],
          ['It ended the national parks', 'The Park Service began three years later.'],
          ['It was a fight between two foreign countries', 'It was inside California.']),
      ],
      revisit:
        'Preservation (Muir): protect nature from use. Conservation (Pinchot, Theodore Roosevelt): manage its use. Both supported parks. Hetch Hetchy, 1913.',
    },
    {
      id: '7.5',
      ced: 'KC-7.3.II.A–C',
      title: 'World War I: Military and Diplomacy',
      minutes: 9,
      summary:
        'The U.S. stayed neutral until 1917, when German submarines and the Zimmermann Telegram helped bring it in. American troops tipped the balance. Wilson planned a new world order, but the Senate rejected his treaty.',
      body: String.raw`### From neutral to war
War began in Europe in 1914. Wilson declared the U.S. neutral, but the country sold and lent far more to Britain and France than to Germany. Then:

1. **1915:** a German submarine sank the ***Lusitania***, and 128 Americans died.
2. **Early 1917:** Germany began to sink **all** ships near Britain, including American ones.
3. **March 1917:** newspapers printed the **Zimmermann Telegram**. Germany offered to help Mexico win back Texas, New Mexico and Arizona.
4. **April 1917:** Congress declared war.

Wilson said, "The world must be made safe for democracy." This broke with the old tradition of staying out of **Europe's** wars.

### What American forces did
About **2 million** soldiers of the **American Expeditionary Forces** went to France. They fought for only a short time, mostly in 1918. But fresh troops and supplies helped tip the balance toward the Allies when both sides were worn out.

### Why Wilson lost the peace
His **Fourteen Points** asked for free trade, self-determination and a **League of Nations**. Britain and France wanted Germany to pay, so the **Treaty of Versailles** was harsh. It did include the League.

The Senate split three ways:

| Group | Position |
|---|---|
| **Wilson's Democrats** | Accept it without changes |
| **Reservationists**, led by **Henry Cabot Lodge** | Accept it with changes |
| **Irreconcilables** | Never |

The fight was mostly about **Article X**, which asked members to defend each other. Critics feared that it would take the power to go to war away from Congress. Wilson refused Lodge's changes, and the treaty failed. The U.S. **never joined the League**.`,
      blocks: [
        sim('league-vote-lab'),
        timeline('Into the war and out of the League',
          [1914, 'War begins in Europe, and Wilson declares neutrality.'],
          [1915, 'A German submarine sinks the Lusitania.'],
          [1917, 'Congress declares war on Germany.'],
          [1918, 'The fighting ends in November.'],
          [1920, 'The Senate rejects the treaty for the last time.']),
      ],
      precheck: ask('Why did the U.S. not join the League of Nations?',
        ['The Senate refused to approve the treaty that created it', 'A treaty needs two thirds of the Senate.'],
        ['Wilson opposed the League', 'It was his idea.'],
        ['Britain and France didn’t invite the U.S.', 'They wanted it to join.'],
        ['The Supreme Court ruled against it', 'The Court played no part.']),
      checkpoints: [
        ask('In what way was the decision to enter World War I a change in U.S. foreign policy?',
          ['The U.S. broke its tradition of staying out of European wars', 'That tradition went back to Washington.'],
          ['It was the first war that the U.S. ever fought', 'It had fought several.'],
          ['It was the first time that the U.S. traded with Europe', 'Trade was very old.'],
          ['The U.S. fought to gain colonies in Europe', 'It took none there.']),
        ask('What did Lodge and the reservationists fear most about the League?',
          ['It could commit the country to war without a vote of Congress', 'This was the problem with Article X.'],
          ['It would end slavery', 'Slavery ended in 1865.'],
          ['It would let women vote', 'That was a separate question.'],
          ['It would make Germany a member of Congress', 'Nobody proposed that.']),
      ],
      revisit:
        'Neutral 1914–17; Lusitania, submarines, Zimmermann Telegram; war in April 1917. The AEF tipped the balance. Fourteen Points and the League. The Senate rejected Versailles, mostly over Article X.',
    },
    {
      id: '7.6',
      ced: 'KC-7.2.I.C, KC-7.2.II.A.i, KC-7.2.II.B.i, KC-7.2.II.C',
      title: 'World War I: Home Front',
      minutes: 9,
      summary:
        'War brought limits on speech, fear of radicals and new immigration quotas. Factory jobs pulled people to cities. In the Great Migration, many African Americans left the South.',
      body: String.raw`### Limits on speech
The **Espionage Act** (1917) and **Sedition Act** (1918) made it a crime to interfere with the draft or insult the government. In ***Schenck v. United States*** (1919), the Supreme Court agreed that speech can be punished if it creates "a clear and present danger." The socialist **Eugene Debs** went to prison for a speech.

### The first Red Scare
In 1917 communists took power in Russia. In 1919 millions of Americans went on strike, and some radicals sent bombs. In the **Palmer Raids** (1919–1920), agents arrested thousands of immigrants and radicals, often without warrants. The fear hurt **unions** and **immigrant culture**.

### The door closes
European immigration peaked in the years just before the war. **Nativists** then won new laws:

| Law | Rule |
|---|---|
| **1921** | Quotas from the **1910** census |
| **1924** | Smaller quotas from the **1890** census, and almost no Asian immigration |

Why go **back** to 1890? Because few southern and eastern Europeans had arrived by then.

### The Great Migration
| Push from the South | Pull to the North and West |
|---|---|
| Segregation and lynching | Factory jobs left by soldiers and immigrants |
| Poor pay and sharecropping | Higher wages |
| Few could vote | Better schools, and the right to vote |

They still met **discrimination** in housing and work. In the **Red Summer** of 1919, white mobs attacked Black neighborhoods in Chicago and many other cities.`,
      blocks: [
        sim('quota-lab'),
        sort('Push or pull in the Great Migration?', ['Push from the South', 'Pull to the North'],
          ['Factories hire because immigration from Europe has stopped.', 'Pull to the North', 'War cut off the usual supply of workers.'],
          ['Mobs lynch Black people, and courts do nothing.', 'Push from the South', 'Racial violence drove people out.'],
          ['Sharecroppers stay in debt every year.', 'Push from the South', 'There was little economic opportunity.'],
          ['The Chicago Defender prints ads for jobs.', 'Pull to the North', 'Black newspapers spread the news.'],
          ['Jim Crow laws separate schools and trains.', 'Push from the South', 'Segregation was a main reason to leave.'],
          ['Black men can vote in Chicago.', 'Pull to the North', 'They had more political power there.']),
      ],
      precheck: ask('What was the Great Migration?',
        ['African Americans moving from the South to the North and West', 'It began around World War I.'],
        ['Europeans moving to the United States before 1914', 'That is a different movement.'],
        ['Farmers moving to Oregon in the 1840s', 'That is the Oregon Trail.'],
        ['Soldiers moving to France', 'They were the AEF.']),
      checkpoints: [
        ask('Why did Congress base the 1924 quotas on the census of 1890?',
          ['To cut immigration from southern and eastern Europe', 'Few of them lived in the U.S. in 1890.'],
          ['It was the most recent census', 'There were censuses in 1900, 1910 and 1920.'],
          ['To increase immigration from Asia', 'The law almost ended it.'],
          ['To limit immigration from Britain most of all', 'Britain kept a large quota.']),
        ask('Which development in 1917 helped cause the Red Scare?',
          ['Communists took power in Russia', 'Americans feared that revolution would spread.'],
          ['The stock market crashed', 'That was in 1929.'],
          ['The Dust Bowl began', 'That was in the 1930s.'],
          ['Women won the vote nationwide', 'That was in 1920, and it isn’t a cause.']),
      ],
      revisit:
        'Espionage and Sedition Acts, Schenck (“clear and present danger”). Red Scare: Palmer Raids, attacks on unions. Quotas in 1921 and 1924 (1890 census). Great Migration: segregation and violence push, jobs pull; discrimination in the North too.',
    },
    {
      id: '7.7',
      ced: 'KC-7.1.I.A, KC-7.2.I.A',
      title: '1920s: Innovations in Communication and Technology',
      minutes: 6,
      summary:
        'Assembly lines and electricity filled homes with consumer goods. Cars gave people freedom to move. Radio and movies spread one national culture.',
      body: String.raw`### Making more for less
Henry Ford's **moving assembly line** (1913) brought each car to the workers. A Model T cost \$825 in 1909 and \$260 in 1925. Factories now focused on **consumer goods**: cars, radios, refrigerators and washing machines.

Many people bought them on the **installment plan**, a little each month. That raised sales, and it also raised **debt**.

### What the car changed
- **Where people lived:** suburbs grew.
- **Other industries:** steel, rubber, glass, oil and road building.
- **Daily life:** young people had more freedom, and farm families were less alone.

### One national culture
| Medium | Effect |
|---|---|
| **Radio** | People across the country heard the same shows, news and ads |
| **Movies** | Millions went every week. Sound came in 1927 |
| **Advertising** | Sold the same brands everywhere |

Mass media also let Americans hear **regional** cultures. Jazz from New Orleans and country music from the South found listeners far away.

### Who was left out
Farmers had low prices all through the 1920s, and many farms had no electricity. Black, Mexican American and Native American workers got the worst-paid jobs. "Better living" was real, but it wasn't shared equally.`,
      blocks: [
        sort('What did it lead to?', ['Consumer goods', 'Mobility', 'National culture'],
          ['Millions hear the same comedy on the radio.', 'National culture', 'Everyone shares one program.'],
          ['Families move to a suburb and drive to work.', 'Mobility', 'The car made it possible.'],
          ['A washing machine is sold for a few dollars a month.', 'Consumer goods', 'This is the installment plan.'],
          ['Fans in every state know the same movie stars.', 'National culture', 'Movies played everywhere.'],
          ['Tourists stop at roadside motels.', 'Mobility', 'They travel by car.'],
          ['An assembly line cuts the price of a refrigerator.', 'Consumer goods', 'Mass production makes goods cheaper.']),
      ],
      precheck: ask('How did the assembly line change the price of cars?',
        ['It lowered it, so many more people could buy one', 'Mass production cut the cost of each car.'],
        ['It raised it, because machines were expensive', 'The cost was spread over millions of cars.'],
        ['It had no effect', 'The price fell by more than half.'],
        ['It made cars free', 'They still cost several hundred dollars.']),
      checkpoints: [
        ask('Which claim about radio and movies in the 1920s is best supported?',
          ['They spread a national culture and also made regional cultures better known', 'Both effects are true.'],
          ['They made all regional cultures disappear', 'Jazz and country music gained listeners.'],
          ['They were used only by the government', 'Private companies ran them.'],
          ['They reached only New York', 'They reached the whole country.']),
        ask('How did the installment plan help the economy and also make it weaker?',
          ['It raised sales now, but families took on debt', 'When jobs were lost, they couldn’t pay.'],
          ['It lowered sales, but families saved more', 'Sales went up.'],
          ['It gave factories to the workers', 'It was a way to pay for goods.'],
          ['It ended advertising', 'Advertising grew.']),
      ],
      revisit:
        'Assembly line and electricity → cheap consumer goods, often bought with debt. Cars → suburbs and mobility. Radio and movies → national culture, and more awareness of regional ones. Farmers were left out.',
    },
    {
      id: '7.8',
      ced: 'KC-7.2.I.B, KC-7.2.I.D, KC-7.2.II.A.i',
      title: '1920s: Cultural and Political Controversies',
      minutes: 7,
      summary:
        'By 1920 more Americans lived in towns and cities than on farms. New art, new roles for women and modern science excited some people and alarmed others.',
      body: String.raw`### New voices
The **Harlem Renaissance** grew out of the Great Migration. Writers such as **Langston Hughes** and **Zora Neale Hurston**, and musicians such as **Duke Ellington**, expressed pride in Black life. **Marcus Garvey** called for Black-owned businesses and ties to Africa.

Writers of the **Lost Generation**, such as Hemingway, were disappointed by the war and by a culture of money.

### The arguments of the decade
| Issue | One side | Other side |
|---|---|---|
| **Science and religion** | Teach evolution | Teach the Bible (**fundamentalists**) |
| **Alcohol** | Prohibition is hard to enforce and feeds crime | Alcohol destroys families |
| **Women** | Voting, jobs, the **flapper** style | Traditional roles |
| **Immigration** | America is a mix of cultures | Keep it "American": quotas |

In the **Scopes trial** (1925), a teacher in Tennessee was convicted for teaching evolution. People across the country followed it in newspapers and on the radio.

### The new Klan
The **Ku Klux Klan** came back and had millions of members, in the North and Midwest as well as the South. It attacked **Black Americans, Catholics, Jews and immigrants**. It fell apart quickly after scandals in the mid-1920s.

### A useful way to see it
Many of these fights were between **modern** and **traditional** values. City against country is part of it, but don't overstate it. The Klan was strong in some cities, and many rural families loved the radio.`,
      blocks: [
        sort('Which side of the 1920s?', ['Modern', 'Traditional'],
          ['A young woman cuts her hair short and works in an office.', 'Modern', 'She is a flapper.'],
          ['A state bans the teaching of evolution.', 'Traditional', 'This led to the Scopes trial.'],
          ['A poet in Harlem writes in the rhythm of jazz.', 'Modern', 'This is like Langston Hughes.'],
          ['A preacher asks for strict enforcement of Prohibition.', 'Traditional', 'It was a cause of many Protestants.'],
          ['The Klan marches against Catholics and immigrants.', 'Traditional', 'It claimed to defend an older America.'],
          ['A lawyer defends teaching the theory of evolution.', 'Modern', 'Clarence Darrow did this in 1925.']),
      ],
      precheck: ask('What was the Harlem Renaissance?',
        ['A growth of Black art, music and writing in New York', 'It followed the Great Migration.'],
        ['A return to art from Italy', 'The name only borrows the word.'],
        ['A program of the New Deal', 'It came earlier and wasn’t a government program.'],
        ['A law that ended segregation', 'Segregation went on.']),
      checkpoints: [
        ask('Which development was a direct cause of the Harlem Renaissance?',
          ['The Great Migration', 'It brought many Black Americans together in northern cities.'],
          ['The Dust Bowl', 'It came in the 1930s.'],
          ['The Platt Amendment', 'It was about Cuba.'],
          ['The Wagner Act', 'It was a labor law of 1935.']),
        ask('The Scopes trial, the 1924 quotas and the new Klan all show',
          ['a reaction against rapid cultural change', 'Each defended an older idea of America.'],
          ['wide support for modern science', 'The trial was an attack on it.'],
          ['growing support for unions', 'None of them was about unions.'],
          ['the success of the New Deal', 'It had not begun.']),
      ],
      revisit:
        'Harlem Renaissance (Hughes, Hurston) from the Great Migration. Controversies: gender roles, evolution (Scopes, 1925), Prohibition, immigration, race. A new Klan with millions of members. Modern against traditional.',
    },
    {
      id: '7.9',
      ced: 'KC-7.1.I, KC-7.1.I.C, KC-7.1.III',
      title: 'The Great Depression',
      minutes: 9,
      summary:
        'The crash of 1929 exposed deep weaknesses: debt, speculation, shaky banks and wealth in few hands. By 1933 a quarter of workers had no job, and people wanted the government to act.',
      body: String.raw`### The crash was the start, not the only cause
| Weakness | How it hurt |
|---|---|
| **Too many goods** | Factories and farms made more than people could buy |
| **Unequal incomes** | Most families had little to spend |
| **Speculation** | People bought stocks **on margin**, with borrowed money |
| **Weak banks** | No insurance. Nearly 10,000 failed from 1929 to 1933 |
| **Trade** | The **Smoot–Hawley Tariff** (1930) led other countries to raise theirs |

### How it fed itself
People spent less, so companies sold less. Companies cut workers, so people spent even less. When a bank failed, families lost their savings, and others rushed to take their money out. That made more banks fail.

${steps({
  title: 'You buy 1,000 dollars of stock with 100 of your own and a loan of 900. The price falls 10%. What do you have left?',
  steps: [
    { title: 'Find the new value', body: '10% of 1,000 dollars is 100 dollars, so the stock is worth **900 dollars**.' },
    { title: 'Pay back the loan', body: 'You owe 900 dollars, and the loan doesn’t shrink. 900 − 900 = **0**.' },
  ],
  answer: 'Nothing. A 10% fall wiped out 100% of your money. In 1929 thousands of people had to sell at the same moment, so prices fell even faster.',
})}

### What it did to people
- About **1 worker in 4** was unemployed in 1933.
- Homeless people built shacks that they called **Hoovervilles**.
- On the Great Plains, drought and overplowed soil caused the **Dust Bowl**. Many families left for California.
- Officials pressed hundreds of thousands of people of Mexican descent to leave the country, including U.S. citizens.

### Hoover's answer
**Herbert Hoover** wasn't idle. He asked businesses to keep wages up, and in 1932 he lent money to banks and railroads. But he believed that direct relief from Washington would weaken people's independence. In 1932 the army drove the **Bonus Army**, thousands of unpaid veterans, out of Washington. That fall voters chose **Franklin D. Roosevelt**.`,
      blocks: [
        sim('margin-lab'),
        sort('Cause or effect of the Depression?', ['Cause', 'Effect'],
          ['Investors buy stocks with borrowed money.', 'Cause', 'It made the market fragile.'],
          ['Families live in shacks called Hoovervilles.', 'Effect', 'They had lost their homes.'],
          ['Banks have no insurance for savings.', 'Cause', 'One rumor could start a bank run.'],
          ['Farms and factories produce more than people can buy.', 'Cause', 'Unsold goods led to layoffs.'],
          ['A quarter of workers have no job.', 'Effect', 'This was the worst year, 1933.'],
          ['People call for strict rules for banks.', 'Effect', 'The crisis led to financial regulation.']),
      ],
      precheck: ask('What does it mean to buy stock “on margin”?',
        ['To pay part of the price and borrow the rest', 'A small fall in price can then wipe you out.'],
        ['To buy only one share', 'It is about borrowing.'],
        ['To buy stock at the lowest price of the year', 'It doesn’t describe the price.'],
        ['To buy stock in a foreign company', 'It has nothing to do with the country.']),
      checkpoints: [
        ask('Why did bank failures make the Depression worse?',
          ['People lost savings and stopped spending', 'Deposits weren’t insured before the FDIC.'],
          ['Banks gave away too much gold', 'The problem was lost deposits and less lending.'],
          ['The government owned all the banks', 'They were private.'],
          ['Bank failures raised wages', 'Wages fell.']),
        ask('Which statement about Hoover is most accurate?',
          ['He acted, but he opposed direct federal relief to individuals', 'He preferred voluntary help and loans to business.'],
          ['He did nothing at all', 'He took several steps.'],
          ['He created Social Security', 'That was Roosevelt in 1935.'],
          ['He started the WPA', 'That was part of the New Deal.']),
      ],
      revisit:
        'Causes: overproduction, unequal incomes, margin buying, weak banks, tariffs. A quarter unemployed in 1933; Hoovervilles, the Dust Bowl, Mexican repatriation. Hoover opposed direct relief. The result was a demand for regulation.',
    },
    {
      id: '7.10',
      ced: 'KC-7.1.III.A–C, KC-7.2.II.B.ii',
      title: 'The New Deal',
      minutes: 10,
      summary:
        'Roosevelt used government power for relief, recovery and reform. Critics on the left wanted more, and conservatives and the Supreme Court wanted less. The New Deal didn’t end the Depression, but it changed what Americans expect from government.',
      body: String.raw`### The three R's
| Aim | Meaning | Examples |
|---|---|---|
| **Relief** | Help people now | **CCC**, **WPA** (jobs) |
| **Recovery** | Restart the economy | **AAA** (farm prices), **NRA** (industry) |
| **Reform** | Stop it from happening again | **FDIC** (bank deposits), **SEC** (stock market), **Social Security** |

Roosevelt took office in March 1933 and told Americans that "the only thing we have to fear is fear itself." He closed every bank for a few days, and the sound ones reopened. People brought their money back.

### Pressure from both sides
| Wanted more | Wanted less |
|---|---|
| **Huey Long:** tax the rich and share the wealth | **Conservatives in Congress:** it costs too much and hurts business |
| **Francis Townsend:** pensions for the old | **Supreme Court:** struck down the NRA (1935) and the AAA (1936) |
| **Unions:** the right to organize | |

The left pushed Roosevelt toward the **Second New Deal** of 1935: the WPA, **Social Security**, and the **Wagner Act**, which protected unions.

In 1937 he tried to add justices to the Supreme Court. This **court-packing plan** failed and cost him support, but the Court stopped striking down his laws.

### Did it work?
- **It didn't end the Depression.** Unemployment was still about 17% in 1939. The war ended it.
- **It did leave a legacy:** a limited **welfare state**, new agencies, and a new idea of **liberalism**, in which government protects people from economic disaster.

### A new coalition
African Americans, many ethnic groups, union members and working-class families moved to the **Democratic Party**. Many Black voters left the party of Lincoln, although New Deal programs often **discriminated** and left out farm and house workers.`,
      blocks: [
        sim('jobs-lab'),
        sort('Relief, recovery or reform?', ['Relief', 'Recovery', 'Reform'],
          ['The WPA hires people to build schools and roads.', 'Relief', 'It gives work now.'],
          ['The FDIC insures bank deposits.', 'Reform', 'It prevents future bank runs.'],
          ['The AAA pays farmers to grow less, so prices rise.', 'Recovery', 'It tries to restart farming.'],
          ['The SEC makes rules for the stock market.', 'Reform', 'It aims to prevent another crash.'],
          ['The CCC pays young men to plant trees.', 'Relief', 'They sent most of their pay home.'],
          ['The NRA sets fair prices and wages for industries.', 'Recovery', 'It tried to restart industry.']),
      ],
      precheck: ask('Which program is an example of reform?',
        ['The FDIC, which insures bank deposits', 'It was meant to prevent future crises, and it still exists.'],
        ['The CCC, which hired young men', 'That is relief.'],
        ['The WPA, which built roads', 'That is relief.'],
        ['The Bonus Army', 'It was a protest by veterans.']),
      checkpoints: [
        ask('Which statement best explains why Roosevelt’s program became more ambitious in 1935?',
          ['Critics such as Huey Long and union members demanded more', 'Pressure from the left pushed him.'],
          ['The Supreme Court ordered him to spend more', 'The Court struck down his laws.'],
          ['The Depression had ended', 'About 20% were still unemployed.'],
          ['The U.S. had entered World War II', 'That came in 1941.']),
        ask('What was a long-term political effect of the New Deal?',
          ['African Americans, ethnic groups and workers moved to the Democrats', 'This realignment lasted for decades.'],
          ['The Republican Party disappeared', 'It continued.'],
          ['Farmers formed the People’s Party', 'That was in the 1890s.'],
          ['The South became Republican at once', 'It stayed Democratic for a generation.']),
      ],
      revisit:
        'Relief, recovery, reform. FDIC, SEC and Social Security last. Long, Townsend and unions pushed for more; the Court and conservatives for less (court-packing fails, 1937). It didn’t end the Depression. Legacy: welfare state, new liberalism, new Democratic coalition.',
    },
    {
      id: '7.11',
      ced: 'KC-7.3.II.D–E',
      title: 'Interwar Foreign Policy',
      minutes: 7,
      summary:
        'After World War I the U.S. acted alone: it lent money, signed peace treaties and sent troops to Latin America, but it avoided alliances. In the 1930s most Americans opposed war until Pearl Harbor.',
      body: String.raw`### Isolationist, but not absent
In the 1920s the U.S. stayed out of the League. It still acted, on its own terms. This is a **unilateral** policy.

| Tool | Example |
|---|---|
| **Investment** | **Dawes Plan** (1924): American loans helped Germany pay its war debts |
| **Peace treaties** | **Washington Naval Conference** (1921–22) limited warships. **Kellogg–Briand Pact** (1928) declared war illegal |
| **Troops** | U.S. forces stayed in **Haiti** from 1915 to 1934 |

Kellogg–Briand had no way to punish a country that broke it.

### The 1930s: watch, but stay out
Japan invaded Manchuria in 1931 and China in 1937. Hitler took power in 1933. Most Americans were worried, but they remembered 1917. The **Neutrality Acts** (from 1935) banned selling arms to countries at war. The **America First Committee** spoke against joining.

### Step by step toward war
1. **1939:** *cash and carry*. Britain and France may buy arms if they pay and carry them.
2. **1940:** old destroyers go to Britain in return for bases.
3. **March 1941:** the **Lend-Lease Act** lets the U.S. lend or give supplies.
4. **Summer 1941:** the U.S. stops selling oil to Japan, to protest its expansion.
5. **December 7, 1941:** Japan attacks **Pearl Harbor**. Roosevelt calls it "a date which will live in infamy," and Congress declares war.

### Compare the two wars
| | Before World War I | Before World War II |
|---|---|---|
| **Alike** | Neutral, then aid to Britain | Neutral, then aid to Britain |
| **Different** | Entered over submarines | Entered after a direct attack |`,
      blocks: [
        timeline('From neutrality to Pearl Harbor',
          [1924, 'The Dawes Plan sends American loans to Germany.'],
          [1928, 'The Kellogg–Briand Pact declares war illegal.'],
          [1935, 'Congress passes the first Neutrality Act.'],
          [1939, 'Britain and France may buy arms with cash.'],
          [1941, 'Japan attacks Pearl Harbor.']),
        sort('Does it show involvement or isolationism?', ['Involvement', 'Isolationism'],
          ['American banks lend money to Germany.', 'Involvement', 'This is the Dawes Plan.'],
          ['The Senate keeps the U.S. out of the League.', 'Isolationism', 'It avoided a lasting commitment.'],
          ['Marines stay in Haiti.', 'Involvement', 'It was a military intervention.'],
          ['Congress bans arms sales to countries at war.', 'Isolationism', 'These are the Neutrality Acts.'],
          ['The U.S. hosts a conference to limit warships.', 'Involvement', 'It led in arms control.'],
          ['The America First Committee holds rallies.', 'Isolationism', 'It opposed joining the war.']),
      ],
      precheck: ask('What finally brought the U.S. into World War II?',
        ['The Japanese attack on Pearl Harbor', 'It happened on December 7, 1941.'],
        ['The sinking of the Lusitania', 'That was in 1915.'],
        ['The German invasion of Poland', 'It started the war in Europe in 1939, but the U.S. stayed out.'],
        ['The Zimmermann Telegram', 'That was in 1917.']),
      checkpoints: [
        ask('Which phrase best describes U.S. foreign policy in the 1920s?',
          ['Active in the world, but without binding alliances', 'It used loans, treaties and some troops.'],
          ['Complete withdrawal from world affairs', 'The U.S. was active in finance and disarmament.'],
          ['Leadership of the League of Nations', 'It never joined.'],
          ['A war to gain new colonies', 'It fought no such war.']),
        ask('How did the Lend-Lease Act change U.S. policy?',
          ['It moved the U.S. from neutral toward open support for the Allies', 'Supplies no longer had to be paid for at once.'],
          ['It made the U.S. fully neutral', 'It took a side.'],
          ['It sent American troops to France', 'It sent supplies.'],
          ['It ended trade with Britain', 'It increased aid to Britain.']),
      ],
      revisit:
        '1920s: unilateral. Dawes Plan, Kellogg–Briand, troops in Haiti, no League. 1930s: Neutrality Acts and America First. Then cash and carry, destroyers, Lend-Lease, an oil embargo, and Pearl Harbor (December 7, 1941).',
    },
    {
      id: '7.12',
      ced: 'KC-7.3.III.B, KC-7.3.III.C.i, KC-7.2.II.D, KC-7.2.II.B.ii',
      title: 'World War II: Mobilization',
      minutes: 8,
      summary:
        'War production ended the Depression. Women and minorities found new jobs, and they used the fight for democracy abroad to demand it at home. Japanese Americans were forced into camps.',
      body: String.raw`### Factories go to war
Car makers built tanks and planes. The government told industry what to make, rationed food and gasoline, and sold war bonds. Unemployment fell from about 15% in 1940 to about **1% in 1944**. American industry supplied its own forces **and** its allies.

### New chances, old limits
| Group | Opportunity | Limit |
|---|---|---|
| **Women** | About 6 million took war jobs ("Rosie the Riveter") | Lower pay. Most were expected to leave in 1945 |
| **African Americans** | Factory jobs, and another wave of the Great Migration | Segregated army and housing |
| **Mexican Americans** | War jobs and military service | The **Zoot Suit Riots** (Los Angeles, 1943) |

**A. Philip Randolph** threatened a march on Washington in 1941. Roosevelt answered with **Executive Order 8802**, which banned discrimination in defense jobs. The **Double V** campaign asked for victory over fascism abroad **and** over racism at home.

### Mexican workers: a contradiction
In the 1930s officials pushed people of Mexican descent out. In 1942 the **Bracero Program** invited Mexican workers back to harvest crops. Policy followed the need for labor.

### Japanese American incarceration
In February 1942 Roosevelt signed **Executive Order 9066**. The army moved about **120,000** people of Japanese descent from the West Coast to camps. About two thirds were **U.S. citizens**. No Japanese American was convicted of spying for Japan during the war. In ***Korematsu v. United States*** (1944), the Supreme Court allowed it.

*For an essay:* the war both **expanded** opportunity and **violated** civil liberties. Use one example of each.`,
      blocks: [
        sort('Did the war expand opportunity, or limit rights?', ['Expanded opportunity', 'Limited rights'],
          ['Women are hired as welders in shipyards.', 'Expanded opportunity', 'About 6 million women took war jobs.'],
          ['Families are sent to camps because of their ancestry.', 'Limited rights', 'This followed Executive Order 9066.'],
          ['Defense companies may no longer refuse Black workers.', 'Expanded opportunity', 'This is Executive Order 8802.'],
          ['The army keeps Black soldiers in separate units.', 'Limited rights', 'The armed forces were segregated until 1948.'],
          ['Mexican workers get contracts for farm work.', 'Expanded opportunity', 'This is the Bracero Program, although many were treated badly.'],
          ['The Supreme Court upholds the removal of Fred Korematsu.', 'Limited rights', 'The case was decided in 1944.']),
      ],
      precheck: ask('What ended mass unemployment in the United States?',
        ['Production for World War II', 'Factories and the armed forces needed everyone.'],
        ['The Dawes Plan', 'It was a loan plan for Germany in 1924.'],
        ['The Smoot–Hawley Tariff', 'It made things worse.'],
        ['The end of Prohibition', 'It created some jobs, but few.']),
      checkpoints: [
        ask('What did the Double V campaign argue?',
          ['Fighting fascism abroad and accepting segregation at home was a contradiction', 'It asked for two victories.'],
          ['The U.S. should fight only in the Pacific', 'It was about racism.'],
          ['Women should leave the factories', 'It was about civil rights.'],
          ['The U.S. should stay out of the war', 'It supported the war.']),
        ask('Which pair shows the contradiction in policy toward Mexican immigration?',
          ['Repatriation in the 1930s and the Bracero Program in 1942', 'People were pushed out, and then workers were invited in.'],
          ['The 1924 quotas and the Platt Amendment', 'Neither was a policy on Mexican immigration.'],
          ['Lend-Lease and the Neutrality Acts', 'They are about foreign aid.'],
          ['The CCC and the WPA', 'They are New Deal job programs.']),
      ],
      revisit:
        'War production ended the Depression. Women, Black and Mexican American workers gained jobs. Executive Order 8802, Double V. Bracero Program after repatriation. Executive Order 9066: 120,000 incarcerated, most of them citizens; Korematsu.',
    },
    {
      id: '7.13–7.14',
      ced: 'KC-7.3.III.A, KC-7.3.III.C.ii, KC-7.3.III.D–E',
      title: 'World War II: Victory and Postwar Diplomacy',
      minutes: 9,
      summary:
        'The Allies won through cooperation, science, industry and huge campaigns such as D-Day. Atomic bombs hastened the end and started a moral debate. The U.S. came out as the strongest nation on Earth.',
      body: String.raw`### Why Americans fought
Most saw the war as a fight for **freedom and democracy** against fascism and militarism. News of Japanese wartime atrocities and the discovery of Nazi **concentration camps** made this feeling stronger. In the **Holocaust**, the Nazis murdered six million Jews and millions of other people.

### How the Allies won
| Factor | Example |
|---|---|
| **Cooperation** | The U.S., Britain and the Soviet Union agreed to beat Germany first |
| **Campaigns** | **D-Day** (June 6, 1944): about 156,000 troops landed in France |
| **Pacific strategy** | **Island-hopping:** take key islands and go around the others |
| **Science** | Radar, code breaking, penicillin, the atomic bomb |
| **People** | About 16 million Americans served |

Minorities served with distinction, mostly in segregated units: the **Tuskegee Airmen**, the Japanese American **442nd** Regiment and the **Navajo Code Talkers**. Many came home ready to demand equal rights.

### The atomic bombs
In August 1945 the U.S. dropped atomic bombs on **Hiroshima** and **Nagasaki**. Japan surrendered within days.

| Reasons given for using it | Reasons given against |
|---|---|
| An invasion could cost a huge number of lives | It killed mostly civilians |
| It would end the war quickly | Japan may have been close to surrender |
| It would show power to the Soviets | It opened the nuclear age |

On the exam, explain the debate. You don't have to settle it.

### Planning the peace
- **Yalta** (February 1945): the Allies planned to divide Germany, and Stalin promised free elections in Poland.
- **Potsdam** (July 1945): they argued over Eastern Europe.
- **United Nations** (1945): this time, the U.S. **joined**.

### Why the U.S. was so powerful in 1945
Europe and Asia were in ruins. American cities and factories weren't. The U.S. had the strongest economy, the largest navy and the only atomic bomb. This leads straight into the **Cold War**.`,
      blocks: [
        timeline('World War II in order',
          [1941, 'Japan attacks Pearl Harbor.'],
          [1942, 'The U.S. Navy wins the Battle of Midway.'],
          [1944, 'Allied troops land in France on D-Day.'],
          [1945, 'Atomic bombs fall on Hiroshima and Nagasaki.']),
        sort('After which war?', ['World War I', 'World War II'],
          ['The U.S. joins an international peace organization.', 'World War II', 'It joined the United Nations.'],
          ['The Senate rejects the peace treaty.', 'World War I', 'This was the Treaty of Versailles.'],
          ['U.S. troops stay to occupy and rebuild Japan.', 'World War II', 'They stayed until 1952.'],
          ['The country limits immigration and avoids alliances.', 'World War I', 'This was the policy of the 1920s.'],
          ['The U.S. is the most powerful nation on Earth.', 'World War II', 'Its rivals and allies were in ruins.']),
      ],
      precheck: ask('What was island-hopping?',
        ['Taking key Pacific islands and going around others', 'It brought U.S. forces closer to Japan.'],
        ['Moving Japanese Americans to camps', 'That was in the United States.'],
        ['Landing in France', 'That was D-Day.'],
        ['Trading destroyers for bases', 'That was a deal with Britain in 1940.']),
      checkpoints: [
        ask('Which fact best explains why the U.S. was the most powerful nation in 1945?',
          ['Its industry grew during the war while Europe and Asia were destroyed', 'The damage elsewhere made the gap larger.'],
          ['It had stayed neutral', 'It fought from 1941.'],
          ['It took over all of Germany', 'Germany was divided among four powers.'],
          ['It won without allies', 'Cooperation was essential.']),
        ask('How did U.S. diplomacy after World War II differ most from the 1920s?',
          ['The U.S. joined an international organization and took a leading role', 'After World War I it refused to join the League.'],
          ['The U.S. withdrew all its troops and avoided Europe', 'It kept troops in Europe and Asia.'],
          ['The U.S. refused to sign any agreement', 'It helped to found the United Nations.'],
          ['The U.S. asked Germany to lead Europe', 'Germany was occupied.']),
      ],
      revisit:
        'Seen as a war for democracy; the Holocaust reinforced this. Won by cooperation, industry, science, D-Day and island-hopping. Atomic bombs: quick end, moral debate. Yalta, Potsdam, United Nations. The U.S. was the strongest nation in 1945.',
    },
    {
      id: '7.15',
      ced: 'KC-7.1, KC-7.2, KC-7.3',
      title: 'Comparison in Period 7',
      minutes: 7,
      summary:
        'Compare the great events of the period and decide which changed American identity most. A strong comparison gives a reason for a similarity or difference, not only a list.',
      body: String.raw`### Pairs worth knowing
| Compare | Alike | Different |
|---|---|---|
| **Progressives and New Deal** | Government should fix the economy | The New Deal gave **direct aid** and faced a much larger crisis |
| **After 1918 and after 1945** | The U.S. came out stronger | It **refused** the League and **joined** the UN |
| **Rights in both wars** | Fear led to limits | Speech in 1917–18. Japanese Americans in 1942 |
| **Women in both wars** | War opened jobs | In 1920 it helped win the **vote**. After 1945 many lost the jobs |

### How to earn the points
1. **Say what you compare.** Name both sides in the thesis.
2. **Give evidence for each side.**
3. **Explain why** they were alike or different.

${steps({
  title: 'Plan an essay: Compare the effects of World War I and World War II on American society',
  steps: [
    { title: 'Context', body: 'By 1914 the country was industrial and urban, but it usually stayed out of European wars.' },
    { title: 'Thesis', body: 'Both wars opened jobs to women and African Americans while fear limited civil liberties, but World War II changed society more, because mobilization was larger and lasted longer.' },
    { title: 'Similarity', body: 'The Great Migration grew in both. The Sedition Act and Executive Order 9066 both limited rights.' },
    { title: 'Difference', body: 'World War I was followed by quotas and isolationism. World War II ended a depression and led to world leadership.' },
    { title: 'Complexity', body: 'Gains weren’t permanent or equal: most women left war jobs in 1945, and the army stayed segregated.' },
  ],
  answer: 'The thesis takes a position, names a similarity and a difference, and gives a reason. That is what the rubric asks for.',
})}`,
      blocks: [
        sort('Progressive Era or New Deal?', ['Progressive Era', 'New Deal'],
          ['The government pays old people a pension.', 'New Deal', 'Social Security began in 1935.'],
          ['Voters gain the right to elect senators.', 'Progressive Era', 'This is the 17th Amendment.'],
          ['A federal agency insures bank accounts.', 'New Deal', 'This is the FDIC.'],
          ['Journalists expose the oil trust.', 'Progressive Era', 'Tarbell wrote about Standard Oil.'],
          ['Washington hires millions of people without jobs.', 'New Deal', 'This is the WPA.'],
          ['An amendment bans alcohol.', 'Progressive Era', 'The New Deal years ended Prohibition.']),
        timeline('Period 7 in seven steps',
          [1898, 'The U.S. defeats Spain and gains overseas territory.'],
          [1913, 'The income tax and the Federal Reserve begin.'],
          [1917, 'The U.S. enters World War I.'],
          [1924, 'Congress cuts immigration with new quotas.'],
          [1929, 'The stock market crashes.'],
          [1933, 'Roosevelt begins the New Deal.'],
          [1941, 'The U.S. enters World War II.']),
      ],
      precheck: ask('Which sentence is a real comparison?',
        ['Both reform movements regulated business, but the New Deal also gave direct aid', 'It names a similarity and a difference.'],
        ['The Progressives passed many laws', 'It describes only one side.'],
        ['The New Deal began in 1933', 'It is only a date.'],
        ['Both movements happened in America', 'It is true, but it says nothing useful.']),
      checkpoints: [
        ask('What did the Progressives and the New Dealers share?',
          ['A belief that government should act to fix economic problems', 'This links the two reform eras.'],
          ['Support for laissez-faire', 'Both moved away from it.'],
          ['A plan to end segregation', 'Neither movement made it a priority.'],
          ['Opposition to unions', 'The Wagner Act protected unions.']),
        ask('A thesis says: “World War II affected American identity more than World War I.” What would improve it most?',
          ['A reason, such as the lasting role as a world power after 1945', 'A claim needs reasoning.'],
          ['A longer list of battles', 'Battles don’t explain identity.'],
          ['The birth dates of the presidents', 'They aren’t evidence for the claim.'],
          ['A statement that both wars were bad', 'It doesn’t support the comparison.']),
      ],
      revisit:
        'Progressives and New Deal: both used government; only the New Deal gave large direct aid. After 1918 the U.S. stepped back; after 1945 it led. In both wars jobs opened and rights were limited. Always explain why.',
    },
  ],
};

export default pack;
