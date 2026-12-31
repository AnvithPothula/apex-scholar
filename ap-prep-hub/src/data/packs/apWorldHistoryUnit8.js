/**
 * AP World History: Modern Unit 8: Cold War and Decolonization (c. 1900 to the present) — study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 8.1–8.9; KC-6.2.I, 6.2.II, 6.2.III, 6.2.IV.C–E, 6.2.V, 6.3.I.A and 6.3.I.C).
 * The CED's illustrative examples are the evidence. The one quotation is from
 * President Truman's speech to Congress of March 12, 1947 (public domain).
 *
 * Three Apex simulations: warhead-lab (Federation of American Scientists
 * estimates with the proxy wars the CED names), grain-lab (a model of the Great
 * Leap Forward, checked against Lin and Yang, 2000) and independence-lab (a
 * tile map of Africa, 1945–1995). Death tolls are given as ranges where
 * historians disagree. The textbook map lists no intelligent textbook for
 * this unit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });

const pack = {
  slug: 'ap-world-history-modern/unit-8',
  subject: 'AP World History: Modern',
  unit: 'Unit 8: Cold War and Decolonization',
  examWeight: '8–10% of the exam',
  intro:
    'After 1945 two things happened at once. The United States and the Soviet Union competed for influence everywhere, and the empires of Europe came apart. ' +
    'Follow how each one shaped the other: new states had to choose a side, or refuse to.',
  sections: [
    {
      id: '8.1',
      ced: 'KC-6.2.II, KC-6.2.IV.C.i',
      title: 'Setting the Stage for the Cold War and Decolonization',
      minutes: 7,
      summary:
        'World War II moved power away from Western Europe and toward the United States and the Soviet Union. It also weakened the empires, and colonial peoples who had hoped for self-government after World War I now demanded it.',
      body: String.raw`### Power moves
| | In 1945 |
|---|---|
| **Britain and France** | On the winning side, but in debt and badly damaged |
| **Germany and Japan** | Defeated and occupied |
| **United States** | A larger economy than before the war, and the atomic bomb |
| **Soviet Union** | About 27 million people dead, but a huge army in Eastern Europe and strong heavy industry |

Technology and economic gains made during the war put the two **superpowers** ahead of everyone else.

### Why empires were weaker
- Europe had less money and fewer soldiers to hold colonies.
- Japan had driven Europeans out of Southeast Asia. They no longer looked unbeatable.
- Colonial soldiers had fought for freedom in Europe and wanted it at home.
- The Allies had promised that peoples could choose their own government.

When the **United Nations** was founded in 1945, about **750 million** people lived in colonies. That was almost a third of the world.

### Compare two postwar moments
| | After World War I | After World War II |
|---|---|---|
| **Hope** | Self-determination | Self-determination |
| **Result** | Mostly not met. Winners took **mandates** | Most empires came apart in about 30 years |
| **Why** | Empires were still strong | Empires were weak, and movements were large and organized |

This comparison is a ready-made **context** paragraph for an essay.`,
      blocks: [
        sort('Whose position changed after 1945?', ['Gained power', 'Lost power'],
          ['The United States, whose factories were not bombed', 'Gained power', 'Its economy grew during the war.'],
          ['France, which must rebuild and pay its debts', 'Lost power', 'It had less money to hold an empire.'],
          ['The Soviet Union, whose army stands in Eastern Europe', 'Gained power', 'It could shape the governments there.'],
          ['Britain, which owes the United States money', 'Lost power', 'It gave up India two years later.'],
          ['Nationalist parties in the colonies', 'Gained power', 'They had more members and weaker opponents.'],
          ['Japan, which loses its whole empire', 'Lost power', 'Korea, Taiwan and Manchuria were taken away.']),
      ],
      precheck: ask('Why did anti-imperial movements succeed more often after World War II than after World War I?',
        ['European empires were weaker, and the movements were larger', 'Both changes mattered.'],
        ['European empires had already given up their colonies by 1939', 'Most still held them in 1945.'],
        ['The League of Nations ordered every empire to end', 'The League gave the winners mandates.'],
        ['Colonial peoples had not wanted self-government before 1945', 'They had asked for it for decades.']),
      checkpoints: [
        ask('Which change best explains why two superpowers emerged after 1945?',
          ['They made industrial and military gains while their rivals were ruined', 'Europe and Japan had to rebuild.'],
          ['Britain and France sold their empires to them', 'No such sale took place.'],
          ['The United Nations chose them to lead the world', 'Their power came from their economies and armies.'],
          ['They were the only states that had stayed out of the war', 'Both fought in it.']),
        ask('How did World War II weaken the idea that Europeans had a right to rule?',
          ['Japan had defeated European armies across Southeast Asia', 'Europeans no longer looked unbeatable.'],
          ['European states apologized for their empires in 1945', 'Most tried to keep them.'],
          ['Every colony had become independent during the war', 'Most did so later.'],
          ['Colonial soldiers refused to fight for the Allies', 'Millions served.']),
      ],
      revisit:
        '1945: two superpowers up, Western Europe down. Weak empires + organized nationalists = decolonization. Contrast with 1919, when hopes for self-government were mostly not met.',
    },
    {
      id: '8.2',
      ced: 'KC-6.2.IV.C.ii, KC-6.2.V.B',
      title: 'The Cold War',
      minutes: 8,
      summary:
        'The democratic, capitalist United States and the authoritarian, communist Soviet Union competed for influence across the globe. Many new states joined the Non-Aligned Movement and looked for another path.',
      body: String.raw`### Two systems
| | United States | Soviet Union |
|---|---|---|
| **Economy** | **Capitalism:** private owners and markets | **Communism:** the state owns and plans |
| **Politics** | Elections between several parties | One party holds all power |
| **Fear** | Communism will spread | Capitalist states will attack again |

It was a **cold** war because the two never fought each other directly.

### How it started
- The Soviet army stayed in **Eastern Europe**, and communist governments took power there.
- The U.S. answered with **containment**: stop communism from spreading further. The **Truman Doctrine** (1947) and the **Marshall Plan** (1948) sent money to states at risk.
- Germany was split into two states. In 1961 a **wall** divided Berlin.

### A third choice
In 1955, leaders of 29 Asian and African states met at **Bandung**, Indonesia. In 1961 many of them formed the **Non-Aligned Movement**.

- **Sukarno** of Indonesia hosted the meeting at Bandung.
- **Kwame Nkrumah** of Ghana wanted Africans to unite and avoid new foreign control.
- **Nehru** of India, **Nasser** of Egypt and **Tito** of Yugoslavia also led it.

Non-aligned did not mean silent. These leaders criticized both sides and took aid from both.

### Practice sourcing
${steps({
  title: 'Source it: Truman says every nation “must choose between alternative ways of life” (March 1947)',
  steps: [
    { title: 'Point of view', body: 'He is the U.S. president. He describes his own side as free and the other as rule by force.' },
    { title: 'Purpose', body: 'He wants Congress to pay for aid to Greece and Turkey.' },
    { title: 'Situation', body: 'Britain has just said that it can’t afford to help Greece any longer.' },
    { title: 'What it leaves out', body: 'It gives only two choices. Leaders such as Sukarno and Nkrumah would soon insist on a third.' },
  ],
})}`,
      blocks: [
        sort('Which position is it?', ['United States', 'Soviet Union', 'Non-Aligned Movement'],
          ['Private owners should run most businesses.', 'United States', 'This is capitalism.'],
          ['One party should lead, and the state should plan the economy.', 'Soviet Union', 'This is Soviet communism.'],
          ['New states should not join either military camp.', 'Non-Aligned Movement', 'It refused to pick a side.'],
          ['Money for Western Europe will keep communism out.', 'United States', 'This was the idea of the Marshall Plan.'],
          ['Friendly governments in Eastern Europe will protect us from invasion.', 'Soviet Union', 'Germany had invaded twice.'],
          ['Former colonies should work together against new foreign control.', 'Non-Aligned Movement', 'Nkrumah argued for this.']),
      ],
      precheck: ask('What was the main disagreement between the superpowers?',
        ['Whether capitalism or communism should shape the world', 'It was a struggle over systems and influence.'],
        ['Which of them should rule Germany’s old colonies', 'Those had been divided in 1919.'],
        ['Which of the two religions should lead the world', 'The conflict was political and economic.'],
        ['Whether to restore the League of Nations', 'The United Nations had replaced it.']),
      checkpoints: [
        ask('Why did many newly independent states choose non-alignment?',
          ['They did not want to trade one form of outside control for another', 'They had just left an empire.'],
          ['They had no interest in world politics', 'They spoke up often at the United Nations.'],
          ['They were not allowed to trade with either side', 'Many took aid from both.'],
          ['They had all fought against the Allies in World War II', 'Most had been colonies of the Allies.']),
        ask('Which statement describes containment?',
          ['Stopping communism from spreading beyond where it already ruled', 'It didn’t aim to attack the Soviet Union.'],
          ['Invading the Soviet Union to remove its government', 'The two sides avoided direct war.'],
          ['Sharing nuclear weapons with every new state', 'The superpowers tried to limit who had them.'],
          ['Closing the United States to all foreign trade', 'The U.S. supported trade with its allies.']),
      ],
      revisit:
        'U.S. = capitalism and democracy. USSR = communism and one-party rule. Containment, a divided Germany. Third path: Bandung (1955), Non-Aligned Movement, Sukarno and Nkrumah.',
    },
    {
      id: '8.3',
      ced: 'KC-6.2.IV.D',
      title: 'Effects of the Cold War',
      minutes: 9,
      summary:
        'The rivalry produced military alliances, a nuclear arms race, and proxy wars in Latin America, Africa and Asia.',
      body: String.raw`### Alliances
- **NATO** (1949): the U.S., Canada and Western European states. An attack on one is an attack on all.
- **Warsaw Pact** (1955): the Soviet Union and its allies in Eastern Europe.

### Nuclear weapons spread
**Nuclear proliferation** means that more weapons are built and more states get them. Britain, France, China and India all tested bombs by 1974.

Each side knew that a nuclear attack would destroy both of them. This made leaders careful, but the danger was real. In the **Cuban Missile Crisis** of 1962, the Soviets put missiles in Cuba, and the two powers came close to war.

### Proxy wars
In a **proxy war**, a great power supports one side of a conflict instead of fighting its rival directly.

| War | Backed by the Soviet side | Backed by the U.S. side |
|---|---|---|
| **Korea** (1950–1953) | The North, with Chinese troops | The South, with American and UN troops |
| **Angola** (from 1975) | The **MPLA**, with Cuban troops | **UNITA**, with help from South Africa |
| **Nicaragua** (1980s) | The **Sandinista** government | The **Contra** rebels |

These wars also had **local** causes. In Angola, rival movements had fought Portugal separately and then fought each other. Outside weapons made the wars longer and deadlier.

"Cold" describes the superpowers, not the people who lived through these wars. In Korea alone, between 2 and 3 million people died.

### Compare the methods
Both superpowers used money, weapons, spies, propaganda and friendly governments. They differed in control. The Soviet army crushed revolts in **Hungary** (1956) and **Czechoslovakia** (1968) to keep its allies. The U.S. mostly led by choice in Western Europe, but in places such as **Guatemala** (1954) it helped to remove elected leaders.

### Try it
Move the year in the simulation. When does the Soviet Union pass the United States? Where is the fighting then?`,
      blocks: [
        { type: 'sim', sim: 'warhead-lab' },
        sort('Which effect of the Cold War is it?', ['Alliance', 'Arms race', 'Proxy war'],
          ['Western states promise to defend each other.', 'Alliance', 'This is NATO.'],
          ['Cuban soldiers arrive in Angola with Soviet weapons.', 'Proxy war', 'The superpowers back rival sides.'],
          ['China tests an atomic bomb in 1964.', 'Arms race', 'Nuclear weapons spread to another state.'],
          ['The U.S. sends weapons to the Contras.', 'Proxy war', 'They fight the Sandinistas in Nicaragua.'],
          ['Eastern European armies join a pact led by Moscow.', 'Alliance', 'This is the Warsaw Pact.'],
          ['Each side builds thousands of warheads to match the other.', 'Arms race', 'Each fears falling behind.']),
      ],
      precheck: ask('What is a proxy war?',
        ['A war in which rival powers back opposite sides', 'It lets them compete without fighting each other directly.'],
        ['A war that is fought only with nuclear weapons', 'No proxy war used them.'],
        ['A war in which no outside state takes part', 'Outside support is what defines it.'],
        ['A trade dispute between two allies', 'It involves real fighting.']),
      checkpoints: [
        ask('How were the methods of the United States and the Soviet Union similar?',
          ['Both armed friendly governments and rebels in other countries', 'Angola and Nicaragua are examples.'],
          ['Both refused to join any military alliance', 'Each led one.'],
          ['Both held free elections in the states they influenced', 'Neither did this everywhere.'],
          ['Both gave up nuclear weapons after 1962', 'Soviet stockpiles kept growing for years.']),
        ask('Which claim about the war in Angola is best supported?',
          ['It had local causes, and foreign support made it worse', 'Rival movements already existed before 1975.'],
          ['It was caused only by the superpowers', 'This ignores the rival movements.'],
          ['It had nothing to do with the Cold War', 'Cuba, the Soviet Union, South Africa and the U.S. were involved.'],
          ['It began when Angola attacked the United States', 'It was a civil war after independence.']),
      ],
      revisit:
        'Effects: NATO and the Warsaw Pact, nuclear proliferation, proxy wars (Korea, Angola, Nicaragua). Proxy wars had local causes too.',
    },
    {
      id: '8.4',
      ced: 'KC-6.2.I.i, KC-6.3.I.A.ii, KC-6.2.II.D.i',
      title: 'Spread of Communism After 1900',
      minutes: 10,
      summary:
        'Internal tension and Japanese aggression helped communists take power in China in 1949. The Great Leap Forward led to a terrible famine. Movements to redistribute land also grew elsewhere in Asia, Africa and Latin America.',
      body: String.raw`### Why the communists won in China
| Cause | How it helped **Mao Zedong** |
|---|---|
| **Internal tension** | Poor farmers wanted land. The Nationalist government seemed corrupt, and prices rose out of control |
| **Japanese aggression** | The war weakened the Nationalists. Communists fought behind Japanese lines and won support in villages |

After four more years of civil war, Mao declared the **People's Republic of China** in 1949. The Nationalists moved to **Taiwan**.

### What the communists did
- **Land reform** took land from landlords and gave it to poor farmers. Many landlords were killed.
- In the **Great Leap Forward** (from 1958), the state joined farms into huge **communes** and told villagers to make steel in small furnaces.
- Officials reported harvests that did not exist. The state took grain based on those reports.
- From 1959 to 1961, famine killed tens of millions of people. Estimates run from about **15 to 45 million**.
- In the **Cultural Revolution** (1966–1976), Mao sent young people to attack teachers, officials and old traditions.

### Land and resources elsewhere
| Place | What happened | Communist or socialist? |
|---|---|---|
| **Vietnam** | Communists led the fight for independence and promised land to farmers | Yes |
| **Ethiopia** | **Mengistu Haile Mariam's** military government took over all rural land in 1975 | Yes |
| **Kerala, India** | An **elected** communist government began land reform for tenants in 1957 | Yes, by voting |
| **Iran** | The Shah's **White Revolution** (1963) gave land to many farmers | No. He hoped to prevent a revolution |

Iran is useful evidence. Land reform wasn't always communist. Sometimes it was meant to **stop** communism.

### Try it
Start the simulation at 1957, when the reports were true. Then choose 1959.`,
      blocks: [
        { type: 'sim', sim: 'grain-lab' },
        sort('Who redistributed the land?', ['Communist or socialist movement', 'Government that opposed communism'],
          ['Mao’s party divides the land of rich landlords.', 'Communist or socialist movement', 'It came before collective farms.'],
          ['The Shah of Iran buys large estates and sells plots to farmers.', 'Government that opposed communism', 'This was the White Revolution.'],
          ['Mengistu’s government ends private ownership of farmland.', 'Communist or socialist movement', 'It called itself socialist.'],
          ['An elected government in Kerala protects tenants.', 'Communist or socialist movement', 'Communists won the 1957 election there.'],
          ['Ho Chi Minh’s party promises land to Vietnamese farmers.', 'Communist or socialist movement', 'Land won it support in the villages.']),
        timeline('Communism in China',
          [1937, 'Japan begins a full invasion.'],
          [1949, 'Mao declares the People’s Republic.'],
          [1950, 'A law gives landlords’ fields to poor farmers.'],
          [1958, 'The Great Leap Forward begins.'],
          [1966, 'The Cultural Revolution begins.']),
      ],
      precheck: ask('Which two factors helped the communists take power in China?',
        ['Problems inside China and the war with Japan', 'The CED names both.'],
        ['Help from the Nationalists and a vote in the United Nations', 'The Nationalists were their enemies.'],
        ['A Soviet invasion and the fall of the Qing in 1949', 'The Qing had fallen in 1912.'],
        ['High wages in cities and rich harvests', 'Poverty and rising prices helped them.']),
      checkpoints: [
        ask('How did government policy help cause the famine of 1959–1961?',
          ['The state took too much grain because of false reports', 'Policy turned a poor harvest into a disaster.'],
          ['The state banned farming and closed every village', 'Farming went on in communes.'],
          ['The state gave all its grain to the villages', 'It took more from them than before.'],
          ['The state sold all farmland to foreign companies', 'The land was held by communes.']),
        ask('Why is Iran’s White Revolution different from land reform in China?',
          ['A monarch did it to win support and avoid a revolution', 'It wasn’t a communist program.'],
          ['It took land from poor farmers and gave it to landlords', 'It moved land toward farmers.'],
          ['It was led by Mao’s party', 'The Shah led it.'],
          ['It took place before World War I', 'It began in 1963.']),
      ],
      revisit:
        'China 1949: internal tension + Japanese aggression. Great Leap Forward (1958): communes, false reports, famine. Land reform also in Vietnam, Ethiopia, Kerala, and in Iran to prevent revolution.',
    },
    {
      id: '8.5',
      ced: 'KC-6.2.II.A, KC-6.2.I.C, KC-6.2.II.B',
      title: 'Decolonization After 1900',
      minutes: 10,
      summary:
        'Nationalist leaders and parties sought independence. Some colonies negotiated it, and others fought for it. Regional, religious and ethnic movements also challenged colonial rule and the borders it left behind.',
      body: String.raw`### Leaders and parties to know
| Leader or party | Place | Main method |
|---|---|---|
| **Indian National Congress** | British India | Mass protest, then talks |
| **Kwame Nkrumah** | Gold Coast (**Ghana**) | Strikes, boycotts and elections |
| **Ho Chi Minh** | French Indochina (**Vietnam**) | War |
| **Gamal Abdel Nasser** | Egypt | Removed the king in 1952 and took over the **Suez Canal** in 1956 |

### Two roads
**Negotiated independence**
- **India** (1947) after decades of protest led by Gandhi and Congress
- **Ghana** (1957), the first British colony in sub-Saharan Africa to win independence under Black majority rule
- **French West Africa** (mostly 1960)

**Armed struggle**
- **Algeria** fought France from 1954 to 1962.
- **Angola** fought Portugal from 1961 to 1974.
- **Vietnam** defeated France in 1954.

### Why the difference?
Look for **settlers** and for the **ruler's attitude**.
- About a million French settlers lived in Algeria, and France said that Algeria was part of France.
- Portugal was a dictatorship and refused to talk.
- Britain and France had few settlers in West Africa, so leaving cost them less.

"Negotiated" doesn't mean easy. Gandhi and Nkrumah both went to prison.

### Movements for a region, a religion or a people
Some groups wanted **autonomy** or a state of their own.
- The **Muslim League**, led by **Muhammad Ali Jinnah**, wanted a separate state for Muslims in British India.
- **Biafra:** the Igbo region left Nigeria in 1967. Nigeria won the war in 1970. At least half a million people died, most from hunger, and some estimates are far higher.
- **Québec:** a French-speaking movement wanted to leave Canada. Voters said no in 1980 and, very narrowly, in 1995.

### Try it
Choose **Portugal** in the simulation, and then **France**. Compare when and how their colonies became independent.`,
      blocks: [
        { type: 'sim', sim: 'independence-lab' },
        sort('How did it become independent?', ['Mainly by negotiation', 'Mainly by armed struggle'],
          ['Ghana', 'Mainly by negotiation', 'Nkrumah’s party won elections and then made a deal.'],
          ['Algeria', 'Mainly by armed struggle', 'The war lasted almost eight years.'],
          ['India', 'Mainly by negotiation', 'Britain agreed to leave, though the partition was violent.'],
          ['Angola', 'Mainly by armed struggle', 'Portugal would not negotiate.'],
          ['Vietnam', 'Mainly by armed struggle', 'It defeated the French army in 1954.'],
          ['Senegal, in French West Africa', 'Mainly by negotiation', 'France agreed to independence in 1960.']),
      ],
      precheck: ask('Which pair matches a colony with the way it became independent?',
        ['Ghana, by elections and talks', 'Independence came in 1957.'],
        ['Algeria, by a quick vote with no fighting', 'A long war came first.'],
        ['India, by defeating Britain in battle', 'It used mass protest and negotiation.'],
        ['Angola, by a gift from Portugal in 1945', 'It fought Portugal from 1961.']),
      checkpoints: [
        ask('Which factor best explains why Algeria’s independence was more violent than Senegal’s?',
          ['Many French settlers lived in Algeria and wanted it to stay French', 'France had more to lose there.'],
          ['Algeria was ruled by Portugal', 'France ruled both.'],
          ['Senegal had no nationalist leaders', 'It did, and they negotiated.'],
          ['Algeria became independent before World War II', 'It did so in 1962.']),
        ask('What do Biafra and Québec have in common?',
          ['A group with its own identity wanted to leave a larger state', 'One led to war, and the other to votes.'],
          ['Both became independent states', 'Neither did.'],
          ['Both were ruled by France in the 1960s', 'They were in Nigeria and Canada.'],
          ['Both movements wanted to restore a European empire', 'They wanted self-rule.']),
      ],
      revisit:
        'Negotiated: India, Ghana, French West Africa. Armed: Algeria, Angola, Vietnam. Settlers and stubborn rulers made war more likely. Regional and religious movements: Muslim League, Biafra, Québec.',
    },
    {
      id: '8.6',
      ced: 'KC-6.2.III.A.i, KC-6.2.III.A.ii, KC-6.3.I.C, KC-6.2.III.B',
      title: 'Newly Independent States',
      minutes: 10,
      summary:
        'New borders created new states, and some caused conflict and mass displacement. New governments often guided their economies. Many former colonial subjects moved to the old ruling country.',
      body: String.raw`### New borders, new states
| Change | Result |
|---|---|
| **Partition of India** (1947) | **India** and **Pakistan**. About 15 million people fled across the new borders |
| **Creation of Israel** (1948) | War with Arab neighbors, and more than 700,000 Palestinian refugees |
| **End of French Indochina** (1953–1954) | **Cambodia**, Laos and Vietnam |

**The Partition of India.** Britain left quickly and drew the border in about five weeks. Hindus and Sikhs moved toward India, and Muslims moved toward Pakistan. Violence killed between **200,000 and 2 million** people. The two states soon fought over **Kashmir**.

**Israel and the Palestinians.** Britain ruled Palestine as a mandate. Jewish and Arab communities both wanted a state there, and the Holocaust increased support for a Jewish one. In 1947 the UN proposed dividing the land. Jewish leaders accepted, and Arab leaders refused. Israel declared independence in May 1948, and neighboring Arab states invaded. Palestinians call their flight and expulsion the **Nakba**. In the following years, hundreds of thousands of Jews left Arab countries, many of them by force, and most moved to Israel.

### Governments lead the economy
Leaders wanted fast **development**, and they didn't trust the foreign companies of the colonial period.

| Leader | Policy |
|---|---|
| **Nasser**, Egypt | Nationalized the Suez Canal and built the **Aswan High Dam** |
| **Indira Gandhi**, India | Nationalized the largest banks and supported new farm methods |
| **Julius Nyerere**, Tanzania | **Ujamaa:** villages that farm together, with schools and clinics |
| **Sirimavo Bandaranaike**, Sri Lanka | Took over foreign oil companies and insurance |

To **nationalize** means to put a business under state ownership.

Results were mixed. In Tanzania many more people learned to read, but farm output fell and many families were forced to move.

### People move to the old ruling country
The **metropole** is the ruling country of an empire. After independence, many people moved there for work, usually to large cities.
- **South Asians** to Britain
- **Algerians** to France
- **Filipinos** to the United States

Shared language, family and jobs kept old colonial ties alive. This is a **continuity** after political change.`,
      blocks: [
        sort('Which result of decolonization is it?', ['New borders', 'State-led economy', 'Migration to the metropole'],
          ['Pakistan appears on the map in 1947.', 'New borders', 'British India was divided.'],
          ['Nurses from the Philippines take jobs in U.S. hospitals.', 'Migration to the metropole', 'The U.S. had ruled the Philippines.'],
          ['Egypt takes over the Suez Canal.', 'State-led economy', 'Nasser used its income for development.'],
          ['Workers from Algeria settle in Paris and Marseille.', 'Migration to the metropole', 'They moved to French cities.'],
          ['Tanzania’s government sets up shared farming villages.', 'State-led economy', 'This was ujamaa.'],
          ['Cambodia becomes a state after French Indochina breaks up.', 'New borders', 'One colony became three states.']),
        timeline('New states and big decisions',
          [1947, 'British India is divided.'],
          [1948, 'The state of Israel is declared.'],
          [1956, 'Nasser takes over the Suez Canal.'],
          [1960, 'Africa gains 17 independent states.'],
          [1967, 'Nyerere announces his plan for ujamaa.']),
      ],
      precheck: ask('What did the Partition of India and the creation of Israel have in common?',
        ['New borders led to war and mass displacement', 'The CED pairs them for this reason.'],
        ['Both were drawn by the United States alone', 'Britain and the UN were the main outside actors.'],
        ['Both ended religious conflict in the region', 'Conflict continued.'],
        ['Both happened before World War II', 'They happened in 1947 and 1948.']),
      checkpoints: [
        ask('Why did leaders such as Nasser and Bandaranaike nationalize businesses?',
          ['They wanted national control of resources that foreigners had owned', 'They linked economic control to real independence.'],
          ['They wanted to return the businesses to European owners', 'They took them from foreign owners.'],
          ['The Marshall Plan required it', 'That plan was for Western Europe.'],
          ['They wanted the state to have no role in the economy', 'They gave the state a larger role.']),
        ask('Migration from South Asia to Britain after 1947 is best used as evidence of what?',
          ['Colonial ties that lasted after independence', 'Language, work and family linked the two places.'],
          ['The end of all contact between Britain and South Asia', 'It shows that contact continued.'],
          ['Britain’s plan to rebuild its empire', 'Britain was giving up its empire.'],
          ['A lack of jobs in British cities', 'Britain needed workers.']),
      ],
      revisit:
        'New borders: India/Pakistan, Israel, Cambodia, with displacement. State-led development: Nasser, Indira Gandhi, Nyerere, Bandaranaike. Migration to the metropole kept ties alive.',
    },
    {
      id: '8.7',
      ced: 'KC-6.2.V, KC-6.2.V.A, KC-6.2.V.C, KC-6.2.V.D',
      title: 'Global Resistance to Established Power Structures After 1900',
      minutes: 9,
      summary:
        'Some people answered conflict with nonviolence. Some governments and militaries made conflict worse. Some movements attacked civilians to reach political goals.',
      body: String.raw`### Three kinds of response
| Response | Examples |
|---|---|
| **Nonviolence** | Gandhi, Martin Luther King Jr., Nelson Mandela |
| **States that intensified conflict** | Pinochet, Franco, Idi Amin |
| **Movements that attacked civilians** | Shining Path, Al-Qaeda |

### Nonviolence
- **Mohandas Gandhi** led mass **civil disobedience** in India. In the **Salt March** of 1930, Indians broke a British law by making their own salt.
- **Martin Luther King Jr.** studied Gandhi. He used marches and boycotts against segregation in the United States.
- **Nelson Mandela** opposed **apartheid**, South Africa's system of racial separation. After police killed peaceful protesters in 1960, he helped to start an armed group. He spent 27 years in prison. In the 1990s he chose talks over revenge and became president in 1994.

Mandela is a good example for **complexity**, because he used more than one method.

Nonviolence works by **showing injustice to the world**. A government that beats peaceful people loses support at home and abroad.

### States that made conflict worse
- **Francisco Franco** ruled Spain as a dictator after winning the civil war in 1939. He jailed and executed opponents.
- **Augusto Pinochet** removed Chile's elected president in a **coup** in 1973. The U.S. had worked against that president. Pinochet's government killed about 3,000 people and tortured tens of thousands.
- **Idi Amin** ruled Uganda from 1971 to 1979. He forced out its Asian community, and his government killed perhaps 100,000 to 500,000 people.
- The **military-industrial complex** is the close link between armed forces and the companies that sell weapons. President Eisenhower warned about it in 1961. The global weapons trade fed many wars.

### Movements that attacked civilians
- **Shining Path**, a Maoist group in Peru, began its war in 1980. Almost 70,000 people died in the conflict. Peru's truth commission blamed Shining Path for about half of the deaths and state forces for many others.
- **Al-Qaeda**, an extremist group, killed nearly 3,000 people in the United States on **September 11, 2001**.

Using violence against civilians for a political goal is called **terrorism**.`,
      blocks: [
        sort('Which kind of response is it?', ['Nonviolent resistance', 'State that intensified conflict', 'Violence against civilians by a movement'],
          ['Indians walk to the sea and make salt.', 'Nonviolent resistance', 'They broke an unfair law in public.'],
          ['Pinochet’s police arrest and torture opponents.', 'State that intensified conflict', 'The government used fear to rule.'],
          ['Shining Path kills villagers who refuse to help it.', 'Violence against civilians by a movement', 'Many victims were poor farmers.'],
          ['Black residents of Montgomery refuse to ride the buses.', 'Nonviolent resistance', 'King helped to lead this boycott.'],
          ['Idi Amin orders Uganda’s Asian community to leave.', 'State that intensified conflict', 'He gave them 90 days.'],
          ['Al-Qaeda crashes planes into buildings.', 'Violence against civilians by a movement', 'Its targets were mostly civilians.']),
      ],
      precheck: ask('What did Gandhi and Martin Luther King Jr. have in common?',
        ['They used nonviolent protest to change unjust laws', 'King learned from Gandhi’s example.'],
        ['They led armies against a colonial ruler', 'Neither led an army.'],
        ['They supported military governments', 'They challenged those in power.'],
        ['They believed that protest never works', 'They organized mass protest.']),
      checkpoints: [
        ask('How does nonviolent protest put pressure on a government?',
          ['It makes injustice visible, so the government loses support', 'Images of peaceful people being beaten changed opinions.'],
          ['It destroys the government’s army', 'It doesn’t use force.'],
          ['It depends on nobody noticing', 'It needs public attention.'],
          ['It replaces the government with a military one', 'Its goal is usually more rights.']),
        ask('Which claim about Nelson Mandela is most accurate?',
          ['He used more than one method against apartheid', 'He helped to start an armed group, and later he chose talks.'],
          ['He never supported any use of force', 'He helped to found an armed group in 1961.'],
          ['He ruled South Africa during apartheid', 'He was in prison for much of it.'],
          ['He wanted to keep the races separate', 'He fought to end apartheid.']),
      ],
      revisit:
        'Nonviolence: Gandhi, King, Mandela (who also used other methods). States that made conflict worse: Franco, Pinochet, Amin, the weapons trade. Violence against civilians: Shining Path, Al-Qaeda.',
    },
    {
      id: '8.8',
      ced: 'KC-6.2.IV.E',
      title: 'End of the Cold War',
      minutes: 8,
      summary:
        'American military and technological advances, the failed Soviet invasion of Afghanistan, and public discontent and weak economies in communist countries brought the Cold War and the Soviet Union to an end.',
      body: String.raw`### Three causes from the course
| Cause | What it did |
|---|---|
| **U.S. military and technology** | In the 1980s the U.S. spent more on weapons and led in computers. The Soviet Union struggled to keep up |
| **Afghanistan** (1979–1989) | The Soviet army couldn't defeat U.S.-backed rebels. About 15,000 Soviet soldiers and around a million Afghans died |
| **Discontent and weak economies** | Shops had few goods, and people wanted more freedom |

### Gorbachev's reforms
**Mikhail Gorbachev** became the Soviet leader in 1985. He wanted to **save** communism, not end it.
- **Perestroika** ("restructuring") allowed some private business.
- **Glasnost** ("openness") allowed more criticism of the government.

Reform made the problems easier to see and discuss. It didn't fill the shops.

### 1989 to 1991
- In **Poland**, the trade union **Solidarity**, which had about 10 million members in 1981, won elections in 1989.
- Gorbachev did not send the army this time. That is the big difference from 1956 and 1968.
- The **Berlin Wall** was opened in November 1989, and Germany reunited in 1990.
- In December 1991 the **Soviet Union** broke into 15 states.

### Weigh the causes
${steps({
  title: 'Build an argument: Which cause mattered most?',
  steps: [
    { title: 'Pick a cause', body: 'Weak economies and public discontent mattered most.' },
    { title: 'Connect the others to it', body: 'The arms race and Afghanistan mattered **because** the Soviet economy could not pay for them.' },
    { title: 'Use specific evidence', body: 'Poland’s Solidarity began in 1980 with a strike over prices and rights.' },
    { title: 'Answer the other side', body: 'Some historians stress American pressure. But people in Eastern Europe were protesting long before Reagan became president.' },
  ],
})}`,
      blocks: [
        sort('Which cause does it show?', ['U.S. military and technology', 'War in Afghanistan', 'Discontent and weak economies'],
          ['Polish workers strike when food prices rise.', 'Discontent and weak economies', 'The strikes led to Solidarity.'],
          ['Rebels with American missiles shoot down Soviet helicopters.', 'War in Afghanistan', 'The war became too costly.'],
          ['Reagan announces a plan for a high-tech missile defense.', 'U.S. military and technology', 'The Soviets feared the cost of matching it.'],
          ['Soviet shoppers stand in long lines for basic goods.', 'Discontent and weak economies', 'The planned economy failed to supply them.'],
          ['Soviet families receive news of sons killed in the mountains.', 'War in Afghanistan', 'The losses hurt trust in the government.'],
          ['American firms lead the world in computers.', 'U.S. military and technology', 'The Soviet Union fell behind.']),
        timeline('How the Cold War ended',
          [1979, 'Soviet troops enter Afghanistan.'],
          [1980, 'Polish workers form Solidarity.'],
          [1985, 'Gorbachev becomes the Soviet leader.'],
          [1989, 'Crowds pass through the open Berlin Wall.'],
          [1991, 'The Soviet Union breaks into 15 states.']),
      ],
      precheck: ask('Why did Gorbachev introduce reforms?',
        ['To repair a weak economy and save the communist system', 'He didn’t plan to end the Soviet Union.'],
        ['To prepare for an invasion of Western Europe', 'He wanted better relations with the West.'],
        ['To return Russia to the rule of a tsar', 'He was a communist.'],
        ['To reward the army for winning in Afghanistan', 'The army was not winning.']),
      checkpoints: [
        ask('Why did the revolutions of 1989 succeed when the revolt in Hungary in 1956 had failed?',
          ['Gorbachev refused to use the Soviet army to stop them', 'In 1956 Soviet tanks crushed the revolt.'],
          ['NATO armies invaded Eastern Europe', 'They did not.'],
          ['The United States had left the Cold War in 1970', 'It was still involved.'],
          ['Eastern Europe had no communist governments left in 1989', 'That is what the revolutions changed.']),
        ask('How did the war in Afghanistan weaken the Soviet Union?',
          ['It cost lives and money and damaged trust in the government', 'It also failed.'],
          ['It led to a direct nuclear war with the U.S.', 'The two never fought directly.'],
          ['It gave the Soviet Union rich new farmland', 'It gained nothing lasting.'],
          ['It made the Soviet economy grow quickly', 'It added to the strain.']),
      ],
      revisit:
        'Causes: U.S. military and technology, failure in Afghanistan, discontent and weak economies. Glasnost and perestroika opened the door. 1989: Eastern Europe. 1991: the Soviet Union ends.',
    },
    {
      id: '8.9',
      ced: 'KC-6.2, KC-6.2.II, KC-6.2.IV.C, KC-6.3, KC-6.3.I',
      title: 'Causation in the Age of the Cold War and Decolonization',
      minutes: 8,
      summary:
        'The final topic asks how similar the effects of the Cold War were in the Eastern and Western Hemispheres. Compare the same kind of effect in both, and link the Cold War to decolonization.',
      body: String.raw`### Compare the hemispheres
| Effect | Eastern Hemisphere | Western Hemisphere |
|---|---|---|
| **Proxy wars** | Korea, Vietnam, Angola, Afghanistan | Nicaragua |
| **Revolution** | China, Vietnam, Ethiopia | Cuba |
| **Outside interference** | Soviet tanks in Hungary | U.S. action against elected leaders in Guatemala and Chile |
| **Decolonization** | Most of Asia and Africa after 1945 | Mostly complete by the 1820s, except in the Caribbean |

The last row is the main **difference**. In Asia and Africa, the Cold War arrived **at the same time** as independence. Most of Latin America had been independent for more than a century, so the fight there was over land, reform and U.S. influence.

### How the two stories connect
- The superpowers offered aid and weapons to new states.
- Nationalists used the rivalry. Ho Chi Minh asked the U.S. for support in 1945, and later turned to China and the Soviet Union.
- Some European rulers called every independence movement "communist" to win American help.

### Three ways to show complexity
- **Local and global causes:** Angola's war had both.
- **Similar and different:** both hemispheres had coups and proxy wars, but only one was leaving empires on a large scale.
- **Across periods:** compare decolonization after 1945 with the Latin American revolutions after 1800.

### Plan an essay
${steps({
  title: 'Plan: How similar were the effects of the Cold War in the Eastern and Western Hemispheres?',
  steps: [
    { title: 'Context', body: 'World War II left two superpowers and weakened the empires of Europe.' },
    { title: 'Thesis', body: 'The effects were similar because both superpowers armed local allies in both hemispheres, but in Asia and Africa they were tied to the end of empires, which made the wars larger.' },
    { title: 'Evidence of similarity', body: 'The U.S. armed the Contras in Nicaragua and backed UNITA in Angola.' },
    { title: 'Evidence of difference', body: 'Vietnam’s war began as a fight against France. Nicaragua had been independent since the 1800s.' },
    { title: 'Reasoning', body: 'Explain **why** the timing of independence made a difference, and don’t just list the wars.' },
  ],
})}

### On the exam
The short answers and the document-based question cover 1200 to 2001, so all of this unit can appear there. The long essay is **required** and covers about half of the course.`,
      blocks: [
        sort('Is it a good link between two events?', ['Strong link', 'Weak link'],
          ['World War II drained Britain, so it could not hold India.', 'Strong link', 'Money and troops were short.'],
          ['Japan’s invasion of China helped Mao’s party grow.', 'Strong link', 'It weakened his rivals.'],
          ['The Berlin Wall opened, so Ghana became independent.', 'Weak link', 'Ghana was independent 32 years earlier.'],
          ['Portugal’s dictatorship fell, and Angola soon became independent.', 'Strong link', 'The new government ended the colonial wars.'],
          ['The Salt March caused the Cuban Missile Crisis.', 'Weak link', 'Nothing connects them.'],
          ['Soviet troops failed in Afghanistan, and trust in Moscow fell.', 'Strong link', 'The war was one cause of the Soviet collapse.']),
        timeline('The unit in seven steps',
          [1947, 'India and Pakistan become independent.'],
          [1949, 'Communists win China’s civil war.'],
          [1955, 'Asian and African leaders meet at Bandung.'],
          [1957, 'Ghana becomes independent.'],
          [1962, 'The superpowers face each other over Cuba.'],
          [1975, 'Angola becomes independent, and civil war follows.'],
          [1991, 'The Soviet Union ends.']),
      ],
      precheck: ask('What does “the extent to which effects were similar” ask you to do?',
        ['Judge how alike and how different they were', 'You need both sides and a judgment.'],
        ['Prove that nothing was different', 'Extent means a degree.'],
        ['Tell the whole story of one country', 'It asks for a comparison.'],
        ['List every war since 1945', 'A list isn’t an argument.']),
      checkpoints: [
        ask('Which thesis best answers the question about the two hemispheres?',
          ['Both saw proxy wars, but in Asia and Africa they were tied to independence, so they reshaped whole states.', 'It gives a similarity, a difference and a reason.'],
          ['The Cold War lasted from about 1945 to 1991 and had effects in many parts of the world.', 'It makes no comparison.'],
          ['The Cold War was a sad time, and nobody should want another one.', 'It is an opinion without an argument.'],
          ['The two hemispheres were exactly the same in every way.', 'It ignores decolonization.']),
        ask('Which evidence best shows how the Cold War and decolonization were connected?',
          ['Rival movements in newly independent Angola got weapons from opposite sides', 'It links independence to superpower rivalry.'],
          ['Spain’s colonies in South America became independent in the early 1800s', 'This was long before the Cold War.'],
          ['The U.S. and the Soviet Union fought together against Hitler', 'This was before the Cold War.'],
          ['Franco won the Spanish Civil War in 1939', 'It connects to neither.']),
      ],
      revisit:
        'Similar: proxy wars, coups, revolutions in both hemispheres. Different: in Asia and Africa the Cold War met decolonization. Give a judgment and explain why.',
    },
  ],
};

export default pack;
