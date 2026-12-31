/**
 * AP Human Geography Unit 4: Political Patterns and Processes — study pack.
 *
 * Written against the AP Human Geography CED (effective Fall 2020, topics
 * 4.1–4.10, enduring understandings PSO-4, IMP-4 and SPS-4). Uses the types,
 * factors, countries and organizations that the essential knowledge names.
 *
 * Three simulations: independence-lab (4.2–4.3), gerrymander-lab (4.6) is rebuilt from a MicroSim in Dan
 * McCreary's "US Government", so the pack carries his license and a credit.
 * sea-zone-lab (4.5) is original and uses the limits in the UN Convention on
 * the Law of the Sea.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const sort = (title, buckets, items) => ({
  type: 'sim',
  sim: 'sort-buckets',
  props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-human-geography/unit-4',
  subject: 'AP Human Geography',
  unit: 'Unit 4: Political Patterns and Processes',
  examWeight: '12–17% of the exam',
  intro:
    'Who controls land, and how the map got its lines. You will learn the words for countries and peoples, the types of boundaries, ' +
    'how district lines change elections, and what holds a state together or pulls it apart.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'US Government',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/us-government/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The district-drawing simulation is rebuilt from its gerrymandering MicroSim.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: 'PSO-4.A',
      title: 'States, Nations and Everything Between',
      minutes: 7,
      summary:
        'A state is an independent country. A nation is a people with a shared identity. When they match, you have a nation-state. Other types are stateless nations, multinational states, multistate nations and autonomous regions.',
      body: String.raw`### State or nation?
- A **state** is an independent country. It has land, borders, people and a government that runs its own affairs.
- A **nation** is a group of **people** who share a culture, a history and a wish to govern themselves.

In this course, "state" almost never means a place like Texas. Independent states are the building blocks of the world political map.

### How they combine
| Type | Meaning | Example |
|---|---|---|
| **Nation-state** | One nation, one state | Japan, Iceland |
| **Stateless nation** | A nation with no state | Kurds |
| **Multinational state** | One state, many nations | Nigeria, Canada |
| **Multistate nation** | One nation, many states | Koreans, in North and South Korea |

### Regions that govern themselves
- An **autonomous region** runs many of its own affairs inside a larger state. Greenland, in the Kingdom of Denmark, is an example.
- A **semiautonomous region** has some self-rule, but less. **American Indian reservations** are the example to know.

No real state is a perfect nation-state. Japan has minority groups too. The word means **close to** one nation.`,
      blocks: [
        sort('Which type is it?', ['Nation-state', 'Stateless nation', 'Multinational state', 'Multistate nation'], [
          ['Almost everyone in Iceland is Icelandic', 0, 'One nation fits one state.'],
          ['Kurds live in Turkey, Iraq, Iran and Syria and have no country', 1, 'The nation has no state of its own.'],
          ['Nigeria includes Hausa, Yoruba, Igbo and many other peoples', 2, 'One state holds many nations.'],
          ['Koreans live in two countries that are both Korean', 3, 'One nation is spread over two states.'],
          ['Canada includes Québécois, First Nations and other peoples', 2, 'One state holds many nations.'],
        ]),
      ],
      precheck: {
        question: 'What is a nation, in human geography?',
        choices: [
          'A people with a shared identity who want to govern themselves',
          'An independent country with borders and a government',
          'One of the 50 parts of the United States',
          'Any group of countries that trade with each other',
        ],
        answer: 0,
        explanations: [
          'Correct. A nation is people, not land.',
          'Incorrect. That is a state.',
          'Incorrect. That everyday use of “state” isn’t the one in this course.',
          'Incorrect. That could be a trade bloc.',
        ],
      },
      checkpoints: [
        {
          question: 'A people with its own language and history lives in four countries and rules none of them. What is it?',
          choices: ['A stateless nation', 'A nation-state', 'A multinational state', 'An autonomous region'],
          answer: 0,
          explanations: [
            'Correct. It is a nation without a state.',
            'Incorrect. A nation-state has its own country.',
            'Incorrect. That is a country with several nations in it.',
            'Incorrect. That is an area with self-rule inside a state.',
          ],
        },
        {
          question: 'Which one is an example of a semiautonomous region?',
          choices: ['An American Indian reservation', 'Japan', 'The European Union', 'The high seas'],
          answer: 0,
          explanations: [
            'Correct. It has some self-rule inside the United States.',
            'Incorrect. Japan is an independent state.',
            'Incorrect. That is a supranational organization.',
            'Incorrect. Nobody governs the high seas.',
          ],
        },
      ],
      revisit: 'State: country. Nation: people. Nation-state: they match. Stateless nation: Kurds. Multinational state: Nigeria. Multistate nation: Koreans. Semiautonomous: American Indian reservations.',
    },
    {
      id: '4.2–4.3',
      ced: 'PSO-4.B, PSO-4.C',
      title: 'Political Processes and Power',
      minutes: 8,
      summary:
        'Sovereignty is a state’s right to govern itself. Self-determination is a nation’s right to choose its government. Colonialism, independence and devolution shaped today’s borders. Power over land shows in neocolonialism, shatterbelts and choke points.',
      body: String.raw`### Ideas that shape the map
- **Sovereignty:** a state has the final say over its own land and people.
- **Self-determination:** a nation has the right to choose its own government.

### Processes that shape the map
| Process | What happens |
|---|---|
| **Imperialism** | A state extends its power over other lands |
| **Colonialism** | It takes land, settles it and governs it |
| **Independence movements** | Colonies become states, as many in Africa and Asia did after 1945 |
| **Devolution** | A central government gives power to regions, often along national lines |

**Imperialism or colonialism?** Imperialism is the wider idea of control. Colonialism is one way to do it, with settlers and direct rule.

### Political power in space
Political power is control over **people, land and resources**.
- **Neocolonialism:** a former colony is independent, but outsiders still control much of its economy, for example through debt or foreign companies.
- **Shatterbelt:** a region caught between stronger outside powers that compete there. Eastern Europe during the Cold War is the classic example.
- **Choke point:** a narrow passage that a lot of trade must use. Whoever controls it has power. Examples are the **Strait of Hormuz**, the **Strait of Malacca** and the **Suez Canal**.

### Territoriality
**Territoriality** is the connection of people, their culture and their economy to the land. It explains why people will fight for land that has little money value.`,
      blocks: [
        { type: 'sim', sim: 'independence-lab' },
        sort('Which idea is it?', ['Neocolonialism', 'Shatterbelt', 'Choke point', 'Territoriality'], [
          ['A foreign company owns most of the mines in a former colony', 0, 'The control is economic, after independence.'],
          ['Oil tankers must pass through a narrow strait', 2, 'Many ships depend on one narrow passage.'],
          ['Two outside powers back different sides in a small region', 1, 'Stronger powers compete there.'],
          ['A people refuses to sell its sacred valley at any price', 3, 'Culture ties the people to the land.'],
          ['A former colony must follow the terms of a foreign lender', 0, 'Outsiders shape the economy of an independent state.'],
        ]),
      ],
      precheck: {
        question: 'What does sovereignty mean?',
        choices: [
          'A state has the final authority over its own territory',
          'A nation wants to join another state',
          'A country controls a narrow sea passage',
          'A group of states shares one currency',
        ],
        answer: 0,
        explanations: [
          'Correct. No outside power is above it.',
          'Incorrect. That is closer to irredentism.',
          'Incorrect. That is a choke point.',
          'Incorrect. Sharing a currency gives up some sovereignty.',
        ],
      },
      checkpoints: [
        {
          question: 'A country has been independent since 1960, but companies from its former ruler still own its main export industry. Which term fits?',
          choices: ['Neocolonialism', 'Colonialism', 'Self-determination', 'Devolution'],
          answer: 0,
          explanations: [
            'Correct. The control continues through the economy.',
            'Incorrect. The country isn’t governed by the former ruler any more.',
            'Incorrect. That is the right to choose a government.',
            'Incorrect. That moves power from a central government to regions.',
          ],
        },
        {
          question: 'Why does a choke point give a country political power?',
          choices: [
            'It can slow or stop trade that has no easy other route',
            'It has the most fertile soil',
            'It is always the capital city',
            'It has the largest population',
          ],
          answer: 0,
          explanations: [
            'Correct. Other countries depend on the passage.',
            'Incorrect. A choke point matters because of movement, not farming.',
            'Incorrect. It is usually a strait or a canal.',
            'Incorrect. Its value comes from its location.',
          ],
        },
      ],
      revisit: 'Sovereignty: final say. Self-determination: a nation chooses its government. Neocolonialism: economic control after independence. Shatterbelt: squeezed by outside powers. Choke point: narrow passage (Hormuz, Malacca, Suez).',
    },
    {
      id: '4.4',
      ced: 'IMP-4.A',
      title: 'Types of Political Boundaries',
      minutes: 7,
      summary:
        'Ask when the line was drawn, who drew it, and whether it still works. Antecedent comes before settlement and subsequent after. Consequent follows cultural lines. Superimposed is forced by outsiders. Geometric is straight. Relic no longer works as a border.',
      body: String.raw`### Six types
| Type | How to recognize it | Example |
|---|---|---|
| **Antecedent** | Drawn **before** many people settled there | US–Canada border along the 49th parallel |
| **Subsequent** | Developed **along with** the settlement and culture of the area | Many borders in Europe |
| **Consequent** | Drawn to **separate cultural groups** | India and Pakistan, 1947 |
| **Superimposed** | **Forced** by outsiders who ignored the cultures there | Many borders in Africa |
| **Geometric** | **Straight** lines, often latitude or longitude | Egypt and Sudan, along 22° north |
| **Relic** | **No longer a border**, but you can still see it | The Berlin Wall |

### Three questions to ask
1. **When?** Before settlement is antecedent. After it is subsequent.
2. **Who and why?** To separate cultures is consequent. By outside force is superimposed.
3. **Does it still work?** If not, it is a relic.

### One line can have two labels
The 49th parallel is **antecedent** because of its timing and **geometric** because of its shape. For Indigenous peoples who already lived there, it was **superimposed**. On the exam, pick the label that fits the reason in the question.`,
      blocks: [
        sort('Name the boundary', ['Antecedent', 'Consequent', 'Superimposed', 'Relic'], [
          ['A line drawn through land where almost nobody lived yet', 0, 'It came before settlement.'],
          ['European powers split one ethnic group between two colonies', 2, 'Outsiders forced it on the people there.'],
          ['An old city wall that tourists now visit', 3, 'It no longer works as a border.'],
          ['A line drawn to put two religious groups in different states', 1, 'It follows a cultural division.'],
          ['The former border between East and West Germany', 3, 'Germany is one state now, but traces remain.'],
        ]),
      ],
      precheck: {
        question: 'Outside powers draw a border and ignore the people who live there. Which type is it?',
        choices: ['Superimposed', 'Antecedent', 'Consequent', 'Relic'],
        answer: 0,
        explanations: [
          'Correct. It is placed on top of the existing cultures.',
          'Incorrect. That is drawn before many people live there.',
          'Incorrect. That follows cultural lines on purpose.',
          'Incorrect. That no longer works as a border.',
        ],
      },
      checkpoints: [
        {
          question: 'The border between India and Pakistan was drawn in 1947 to separate areas with Hindu and Muslim majorities. Which type fits this reason?',
          choices: ['Consequent', 'Antecedent', 'Geometric', 'Relic'],
          answer: 0,
          explanations: [
            'Correct. It was drawn along a cultural division.',
            'Incorrect. Many millions of people already lived there.',
            'Incorrect. The line isn’t straight.',
            'Incorrect. It is still a working border.',
          ],
        },
        {
          question: 'What do a geometric boundary and an antecedent boundary have in common?',
          choices: [
            'One line can be both, because one word is about shape and the other is about timing',
            'They are two words for the same thing',
            'Both always follow rivers',
            'Both no longer work as borders',
          ],
          answer: 0,
          explanations: [
            'Correct. The 49th parallel is an example.',
            'Incorrect. A straight line can also be drawn after settlement.',
            'Incorrect. A geometric boundary ignores physical features.',
            'Incorrect. That is a relic boundary.',
          ],
        },
      ],
      revisit: 'Antecedent: before people. Subsequent: with settlement. Consequent: separates cultures. Superimposed: forced by outsiders. Geometric: straight. Relic: no longer works.',
    },
    {
      id: '4.5',
      ced: 'IMP-4.B.1–4',
      title: 'What Boundaries Do',
      minutes: 9,
      summary:
        'Boundaries are defined, delimited, demarcated and administered, and they are often disputed. At sea, a country has a 12-mile territorial sea and a 200-mile exclusive economic zone. Beyond that are the high seas.',
      body: String.raw`### Four steps to make a boundary
1. **Define:** describe it in words, in a treaty.
2. **Delimit:** draw it on a **map**.
3. **Demarcate:** mark it on the **ground** with fences, posts or walls.
4. **Administer:** **manage** who and what crosses it.

**Memory tip:** de**LIM**it puts the **limits** on a map. de**MARC**ate leaves a **mark** on the land.

### Where the lines come from
Boundaries often match cultural, national or economic divisions. Some don't:
- The **Berlin Conference** (1884–85): European powers agreed on rules for dividing Africa. No Africans were invited.
- A **demilitarized zone (DMZ)**: a strip without armies, as between North and South Korea.

### What boundaries affect
They shape **identity**. They help or block **trade and movement**. They also cause **disputes over resources**, such as oil under a border or fish in the sea.

### Boundaries at sea
The **UN Convention on the Law of the Sea (UNCLOS)** sets the rules. Distances are in nautical miles from the coast.

| Zone | Reaches | What the country controls |
|---|---|---|
| **Territorial sea** | 12 miles | Everything, but peaceful ships may pass |
| **Contiguous zone** | 24 miles | Customs, tax, immigration and health laws |
| **Exclusive economic zone (EEZ)** | 200 miles | Fish, oil, gas and other **resources** |
| **High seas** | Beyond | Nothing. It belongs to nobody |

If two coasts are less than 400 miles apart, their zones overlap. The countries must agree on a line, often about halfway. That is why a small island can matter so much. In the **South China Sea**, several countries claim the same waters.`,
      blocks: [
        { type: 'sim', sim: 'sea-zone-lab' },
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Two countries make a new border',
            events: [
              { year: 1, label: 'They describe the line in a treaty' },
              { year: 2, label: 'Mapmakers draw the line on a map' },
              { year: 3, label: 'Workers put up posts and a fence' },
              { year: 4, label: 'Guards check trucks and passports' },
            ],
            hideYears: true,
            instruction: 'put the four steps in order',
          },
        },
      ],
      precheck: {
        question: 'How far from the coast does an exclusive economic zone reach?',
        choices: ['200 nautical miles', '12 nautical miles', '24 nautical miles', '400 nautical miles'],
        answer: 0,
        explanations: [
          'Correct. The country controls the resources there.',
          'Incorrect. That is the territorial sea.',
          'Incorrect. That is the contiguous zone.',
          'Incorrect. That is the distance between two coasts at which their zones stop overlapping.',
        ],
      },
      checkpoints: [
        {
          question: 'A foreign cargo ship sails 100 nautical miles from a country’s coast without fishing. Can the country stop it?',
          choices: [
            'No, because the EEZ covers resources and not passage',
            'Yes, because the EEZ is part of its territory',
            'Yes, because all ships need permission within 200 miles',
            'No, because this is the high seas',
          ],
          answer: 0,
          explanations: [
            'Correct. Foreign ships may sail through an EEZ.',
            'Incorrect. Only the first 12 miles are territory.',
            'Incorrect. Permission is needed to fish or drill, not to sail.',
            'Incorrect. The high seas begin beyond 200 miles.',
          ],
        },
        {
          question: 'Two countries build a line of concrete posts along their border. Which step is this?',
          choices: ['Demarcation', 'Delimitation', 'Definition', 'Administration'],
          answer: 0,
          explanations: [
            'Correct. The border is marked on the ground.',
            'Incorrect. That is drawing it on a map.',
            'Incorrect. That is describing it in a treaty.',
            'Incorrect. That is managing what crosses it.',
          ],
        },
      ],
      revisit: 'Define (words) → delimit (map) → demarcate (ground) → administer (manage). Sea: 12 territorial, 24 contiguous, 200 EEZ (resources only), then high seas. Berlin Conference divided Africa without Africans.',
    },
    {
      id: '4.6',
      ced: 'IMP-4.B.5',
      title: 'Voting Districts and Gerrymandering',
      minutes: 7,
      summary:
        'Voting districts are internal boundaries. After a census, states redraw them. Gerrymandering draws them to help one side, by packing the other side’s voters together or by cracking them apart. The same votes can then give different results.',
      body: String.raw`### Internal boundaries
Boundaries also exist **inside** a state: provinces, counties, cities and **voting districts**.

- **Reapportionment:** after each US census, the 435 House seats are divided again among the states.
- **Redistricting:** each state then redraws its district lines, so that every district has about the same number of people.

### Gerrymandering
**Gerrymandering** is drawing districts to help one party or group.

| Method | How it works |
|---|---|
| **Packing** | Put many of the other side's voters into **few** districts. They win those by a lot and waste votes |
| **Cracking** | **Spread** the other side's voters over many districts. They lose each one |

### Why scale matters
Suppose a party wins 40% of the votes in a state. It can win most of the seats, or none, depending on the lines. The votes at the **state** scale stay the same. The results at the **district** scale change.

In the simulation, compare the three maps. Then try to draw a map that lets amber win three seats.`,
      blocks: [{ type: 'sim', sim: 'gerrymander-lab' }],
      precheck: {
        question: 'What is gerrymandering?',
        choices: [
          'Drawing voting districts to help one side',
          'Counting the population every ten years',
          'Giving power to regional governments',
          'Moving a border after a war',
        ],
        answer: 0,
        explanations: [
          'Correct. The lines decide who wins, not only the votes.',
          'Incorrect. That is a census.',
          'Incorrect. That is devolution.',
          'Incorrect. Gerrymandering is about boundaries inside a state.',
        ],
      },
      checkpoints: [
        {
          question: 'A city votes strongly for one party. The other party splits the city into four slices and joins each slice to a large rural area. Which method is this?',
          choices: ['Cracking', 'Packing', 'Reapportionment', 'Devolution'],
          answer: 0,
          explanations: [
            'Correct. The city voters are spread out, so they are a minority in each district.',
            'Incorrect. Packing would keep them together in one district.',
            'Incorrect. That divides seats among states.',
            'Incorrect. That moves power to regions.',
          ],
        },
        {
          question: 'A party wins one district with 95% of the vote and loses three others with 45%. Which method was probably used against it?',
          choices: ['Packing', 'Cracking', 'Superimposing', 'Demarcation'],
          answer: 0,
          explanations: [
            'Correct. Many of its voters were put into one district, where the extra votes don’t help.',
            'Incorrect. In cracking, there would be no 95% district.',
            'Incorrect. That describes a type of international boundary.',
            'Incorrect. That is marking a border on the ground.',
          ],
        },
      ],
      revisit: 'Reapportionment: seats to states. Redistricting: redraw lines. Packing: crowd them into a few. Cracking: spread them thin. Same votes, different seats.',
    },
    {
      id: '4.7',
      ced: 'IMP-4.C, IMP-4.D',
      title: 'Unitary and Federal States',
      minutes: 5,
      summary:
        'In a unitary state, most power is in the central government. In a federal state, power is shared with regions. Federal states are often large or have many nations.',
      body: String.raw`### Where the power is
| | Unitary state | Federal state |
|---|---|---|
| **Power** | Mostly in the **center** | **Shared** with regions |
| **Direction** | Top-down | More local |
| **Laws** | About the same everywhere | Can differ by region |
| **Examples** | France, Japan | United States, Germany, Nigeria, India |

### When each one fits
**Unitary** often works in states that are **small** or have **one main culture**. Decisions are quick and rules are the same everywhere. Regions may feel ignored.

**Federal** often works in states that are **large** or have **many nations**. Regions can make rules that fit them. Services can be unequal, and governments may disagree.

These are patterns, not laws. China is very large and unitary. Belgium is small and federal.

### How it looks on the land
In a unitary state, roads, offices and money tend to gather around the **capital**. Paris is an example. In a federal state, there are usually **several** centers of power.`,
      precheck: {
        question: 'Which description fits a federal state?',
        choices: [
          'Regions share power with the central government',
          'The central government makes almost every decision',
          'Several countries share one army',
          'A nation has no country',
        ],
        answer: 0,
        explanations: [
          'Correct. Power is spread over several levels.',
          'Incorrect. That is a unitary state.',
          'Incorrect. That is closer to a military alliance.',
          'Incorrect. That is a stateless nation.',
        ],
      },
      checkpoints: [
        {
          question: 'Why might a large state with many ethnic groups choose a federal system?',
          choices: [
            'Each region can make some of its own rules, which can reduce conflict',
            'It makes every law the same everywhere',
            'It puts all power in the capital',
            'It is required by the United Nations',
          ],
          answer: 0,
          explanations: [
            'Correct. Local self-rule can keep different groups in one state.',
            'Incorrect. That is more typical of a unitary state.',
            'Incorrect. That is a unitary state.',
            'Incorrect. States choose their own form of government.',
          ],
        },
        {
          question: 'In one country, school rules, road plans and police are all decided in the capital. Which form of government is this most like?',
          choices: ['Unitary', 'Federal', 'Supranational', 'Stateless'],
          answer: 0,
          explanations: [
            'Correct. The center makes the decisions.',
            'Incorrect. Regions would decide some of these.',
            'Incorrect. That is above the level of a state.',
            'Incorrect. That describes a nation without a state.',
          ],
        },
      ],
      revisit: 'Unitary: top-down, central (France, Japan). Federal: shared, local (US, Germany, Nigeria, India). Large or multinational states are often federal, but not always.',
    },
    {
      id: '4.8–4.9',
      ced: 'SPS-4.A, SPS-4.B',
      title: 'Devolution and Challenges to Sovereignty',
      minutes: 10,
      summary:
        'Power can move down to regions, which is devolution, or up to groups of states, which is supranationalism. Both limit a state’s sovereignty. Causes of devolution include geography, ethnic separatism, economic problems and irredentism.',
      body: String.raw`### Two directions
- **Devolution:** power moves **down**, from the state to its regions.
- **Supranationalism:** power moves **up**. States join an organization and give up some control.

### Why states devolve
| Factor | What it means |
|---|---|
| **Physical geography** | Mountains, islands or distance divide groups |
| **Ethnic separatism** | A group wants its own government |
| **Ethnic cleansing** | A group is removed from an area by force |
| **Terrorism** | Violence for a political goal weakens the state |
| **Economic and social problems** | A region feels that it pays too much or gets too little |
| **Irredentism** | A state claims land in another state because its own people live there |

### How far it goes
- **Autonomous regions or provinces** get more power: **Spain** (Catalonia), **Belgium** (Flanders and Wallonia), **Canada** (Quebec, Nunavut) and **Nigeria**.
- The state **breaks apart**: the **Soviet Union** became 15 states in 1991. **South Sudan** left **Sudan** in 2011.

### Supranational organizations
| Organization | Main purpose |
|---|---|
| **UN** | Peace and cooperation worldwide |
| **NATO** | Military defense |
| **EU** | Trade and shared laws in Europe |
| **ASEAN** | Cooperation in Southeast Asia |
| **African Union** | Cooperation in Africa |
| **Arctic Council** | Issues in the Arctic |

**Why join?** Economies of scale, trade, defense, and problems that cross borders, such as climate change.
**What does it cost?** Some sovereignty. An EU member must follow EU trade rules, for example.

### Technology pushes both ways
Phones and social media help separatists organize (**devolution**). They also help states work together (**supranationalism**) and help people demand a voice (**democratization**).`,
      blocks: [
        sort('Which way does the power move?', ['Down (devolution)', 'Up (supranationalism)'], [
          ['Scotland gets its own parliament', 0, 'The United Kingdom gave power to a region.'],
          ['A country accepts the trade rules of the EU', 1, 'A group of states now makes the rule.'],
          ['Canada creates Nunavut, with a mostly Inuit population', 0, 'A region got its own government.'],
          ['States promise to defend each other in NATO', 1, 'They act together as an alliance.'],
          ['Belgium gives its Dutch- and French-speaking regions more control', 0, 'Power moves to regions.'],
          ['Eight Arctic states work together on pollution', 1, 'States cooperate above the national level.'],
        ]),
      ],
      precheck: {
        question: 'What is devolution?',
        choices: [
          'Power moves from a central government to regions',
          'Several states join an organization',
          'A state takes a colony',
          'A country changes its capital',
        ],
        answer: 0,
        explanations: [
          'Correct. Regions get more control.',
          'Incorrect. That is supranationalism.',
          'Incorrect. That is colonialism.',
          'Incorrect. Moving a capital doesn’t by itself give regions more power.',
        ],
      },
      checkpoints: [
        {
          question: 'A state claims part of its neighbor because people who speak its language live there. What is this?',
          choices: ['Irredentism', 'Devolution', 'Supranationalism', 'Neocolonialism'],
          answer: 0,
          explanations: [
            'Correct. The claim is based on shared culture across a border.',
            'Incorrect. That moves power to regions inside a state.',
            'Incorrect. That is states working together in an organization.',
            'Incorrect. That is economic control of a former colony.',
          ],
        },
        {
          question: 'How can membership in the European Union limit a state’s sovereignty?',
          choices: [
            'The state must follow some rules that it didn’t make alone',
            'The state loses its army',
            'The state becomes a province with no government',
            'The state can never leave',
          ],
          answer: 0,
          explanations: [
            'Correct. It gives up some control in return for benefits such as free trade.',
            'Incorrect. Members keep their own armies.',
            'Incorrect. Members are still independent states.',
            'Incorrect. The United Kingdom left in 2020.',
          ],
        },
      ],
      revisit: 'Devolution: down (Spain, Belgium, Canada, Nigeria). Break-up: USSR 1991, Sudan 2011. Supranationalism: up (UN, NATO, EU, ASEAN, AU, Arctic Council). Irredentism: claiming your people’s land in another state.',
    },
    {
      id: '4.10',
      ced: 'SPS-4.C',
      title: 'Centrifugal and Centripetal Forces',
      minutes: 6,
      summary:
        'Centrifugal forces pull a state apart and centripetal forces hold it together. Too much pull can lead to failed states and separatist movements. Unity can bring fair development, or a harmful ethnonationalism.',
      body: String.raw`### Pull apart or hold together
| | Centrifugal | Centripetal |
|---|---|---|
| **Effect** | Pulls a state **apart** | Holds a state **together** |
| **Examples** | Ethnic conflict, unequal wealth, competing languages | A shared language, a fair government, national holidays, good roads |

**Memory tip:** centri**F**ugal makes people **F**lee. centri**P**etal **P**ulls to the center.

### What they lead to
**Centrifugal** forces may lead to:
- **Failed states**, where the government can't provide safety or services
- **Uneven development** between regions
- **Stateless nations**
- **Ethnic nationalist movements**

**Centripetal** forces can lead to:
- **Ethnonationalism**, which is loyalty to one's ethnic nation
- **More equal infrastructure**, such as roads and schools in every region
- **Cultural cohesion**

### The same thing can be both
A national religion can **unite** most people and **push away** a minority. Ethnonationalism holds the majority together, but it can harm everyone else. On a free-response question, name the force, say **who** it affects, and explain **how**.`,
      blocks: [
        sort('Which force is it?', ['Centrifugal', 'Centripetal'], [
          ['A new railway joins poor regions to the capital', 1, 'Everyone gains from the connection.'],
          ['One region is rich, and the others feel forgotten', 0, 'Uneven development divides a state.'],
          ['The whole country cheers for one team', 1, 'A shared identity unites people.'],
          ['The government bans a minority language in schools', 0, 'The minority has a reason to resist.'],
          ['A court treats every ethnic group fairly', 1, 'Trust in government holds a state together.'],
        ]),
      ],
      precheck: {
        question: 'Which one is a centripetal force?',
        choices: [
          'A shared national language',
          'A civil war between two regions',
          'A large gap between rich and poor regions',
          'A separatist movement',
        ],
        answer: 0,
        explanations: [
          'Correct. It helps to hold a state together.',
          'Incorrect. War pulls a state apart.',
          'Incorrect. Uneven development is centrifugal.',
          'Incorrect. Separatists want to leave.',
        ],
      },
      checkpoints: [
        {
          question: 'A government can no longer collect taxes, run schools or stop armed groups. What is this called?',
          choices: ['A failed state', 'A nation-state', 'A federal state', 'A multistate nation'],
          answer: 0,
          explanations: [
            'Correct. It can’t do the basic jobs of a government.',
            'Incorrect. That is a state that matches one nation.',
            'Incorrect. That shares power with regions but still works.',
            'Incorrect. That is one nation in several states.',
          ],
        },
        {
          question: 'A state makes one group’s religion official. Why might this be both centripetal and centrifugal?',
          choices: [
            'It can unite the majority and push away minorities',
            'It affects only other countries',
            'It moves power to the United Nations',
            'It changes the shape of the state',
          ],
          answer: 0,
          explanations: [
            'Correct. The effect depends on the group.',
            'Incorrect. The effect is inside the state.',
            'Incorrect. That would be supranationalism.',
            'Incorrect. A religion doesn’t change the borders.',
          ],
        },
      ],
      revisit: 'Centrifugal: apart (failed states, uneven development, ethnic movements). Centripetal: together (fair infrastructure, cohesion, ethnonationalism). One policy can do both.',
    },
  ],
};

export default pack;
