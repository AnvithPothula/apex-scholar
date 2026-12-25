/**
 * AP Human Geography Unit 3: Cultural Patterns and Processes — study pack.
 *
 * Written against the AP Human Geography CED (effective Fall 2020, the current
 * edition on AP Central; topics 3.1–3.8, enduring understandings PSO-3, IMP-3
 * and SPS-3). Sticks to the terms the essential knowledge names: relativism
 * and ethnocentrism, sequent occupancy, traditional and postmodern
 * architecture, centripetal and centrifugal forces, relocation and the three
 * kinds of expansion diffusion, creolization, lingua franca, time-space
 * convergence, universalizing and ethnic religions, and the four effects of
 * diffusion.
 *
 * The textbook map lists only a partial match (a US-only chapter), so this is
 * written from the CED. The diffusion-lab simulation is original and shows an
 * imaginary region.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const sort = (title, buckets, items) => ({
  type: 'sim',
  sim: 'sort-buckets',
  props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-human-geography/unit-3',
  subject: 'AP Human Geography',
  unit: 'Unit 3: Cultural Patterns and Processes',
  examWeight: '12–17% of the exam',
  intro:
    'What culture is, how you can read it in a landscape, and how it moves. You will learn to tell the types of diffusion apart, ' +
    'explain why some religions and languages spread so far, and name what happens when cultures meet.',
  sections: [
    {
      id: '3.1',
      ced: 'PSO-3.A',
      title: 'Introduction to Culture',
      minutes: 5,
      summary:
        'Culture is the shared practices, technologies, attitudes and behaviors that a society passes on. A cultural trait is one piece of it. Cultural relativism judges a culture by its own standards. Ethnocentrism judges it by yours.',
      body: String.raw`### What culture is
**Culture** is the shared practices, technologies, attitudes and behaviors that a society passes on. It is **learned**. Nobody is born with it.

A **cultural trait** is a single part of a culture:
- **Food preferences:** eating rice at most meals, or avoiding pork
- **Architecture:** steep roofs in snowy places, or courtyards in hot, dry ones
- **Land use:** terraces cut into hillsides, or long narrow farm lots along a river

Physical geography matters here. Climate and local resources limit what people can grow, eat and build with.

### Two ways to look at another culture
| Attitude | Meaning | Example |
|---|---|---|
| **Cultural relativism** | Understand a practice by that culture's **own** standards | "Eating with your hands is normal and polite there." |
| **Ethnocentrism** | Judge a practice by **your** culture's standards | "Eating with your hands is wrong." |

Geographers try to use cultural relativism. It doesn't mean that you must agree with every practice. It means that you explain it in its own context first.`,
      precheck: {
        question: 'Which one is a cultural trait?',
        choices: ['Building homes from sun-dried mud brick', 'A mountain range', 'Average yearly rainfall', 'Having brown eyes'],
        answer: 0,
        explanations: [
          'Correct. It is a learned practice that a society passes on.',
          'Incorrect. That is a physical feature.',
          'Incorrect. That is climate. It can influence culture, but it isn’t culture.',
          'Incorrect. That is inherited, not learned.',
        ],
      },
      checkpoints: [
        {
          question: 'A traveler writes, “Their shops close for hours every afternoon. These people are lazy.” Which attitude does this show?',
          choices: ['Ethnocentrism', 'Cultural relativism', 'Multiculturalism', 'Syncretism'],
          answer: 0,
          explanations: [
            'Correct. The traveler judges the practice by their own culture’s standards.',
            'Incorrect. Relativism would ask why the break makes sense there, such as the midday heat.',
            'Incorrect. Multiculturalism is many cultures living side by side.',
            'Incorrect. Syncretism is the blending of cultural traits.',
          ],
        },
        {
          question: 'Which statement best explains why building materials differ between regions?',
          choices: [
            'People often build with what the local environment provides',
            'Every culture has the same materials but different tastes',
            'Building methods are inherited biologically',
            'Climate has no effect on how people build',
          ],
          answer: 0,
          explanations: [
            'Correct. Cultural practices vary partly because of physical geography and resources.',
            'Incorrect. Available resources differ a lot from place to place.',
            'Incorrect. Culture is learned.',
            'Incorrect. Climate is one of the main influences on traditional building.',
          ],
        },
      ],
      revisit: 'Culture: shared and learned. Trait: one part (food, architecture, land use). Relativism: their standards. Ethnocentrism: my standards.',
    },
    {
      id: '3.2',
      ced: 'PSO-3.B–C',
      title: 'Cultural Landscapes',
      minutes: 7,
      summary:
        'A cultural landscape is the visible mark that people leave on the land. Religion, language, farming, industry and architecture all show in it. Sequent occupancy is the layers left by different groups over time. Attitudes toward ethnicity and gender also shape who uses which spaces.',
      body: String.raw`### Reading a landscape
A **cultural landscape** combines physical features with what people have done to them. Look for:

| Evidence | What it can tell you |
|---|---|
| **Religious buildings and cemeteries** | Which faiths are, or were, present |
| **Signs and street names** | Languages in use, and who has power |
| **Farms and factories** | How people earn a living |
| **Architecture** | Local materials, history and wealth |

### Traditional and postmodern architecture
- **Traditional** buildings use local materials and local styles. They suit the local climate.
- **Postmodern** buildings mix styles, shapes and colors on purpose. You see them in global cities, and they often look unlike anything around them.

### Sequent occupancy
**Sequent occupancy** is the idea that each group that lives in a place leaves its mark, and the marks build up in layers.

**Example: Mexico City.** The Spanish built their cathedral beside the ruins of the main Aztec temple. Modern buildings now surround both. One view shows three periods.

### Identity in the landscape
- **Ethnic neighborhoods**, such as a Chinatown, have shops, signs and places of worship that serve one group. They help newcomers find support.
- **Indigenous lands** often include sacred sites. The land's meaning, and not only its price, shapes how it should be used.
- **Gender:** beliefs about women's roles affect who uses certain spaces. As more women take paid jobs, places add childcare, different transport and new workplaces.`,
      precheck: {
        question: 'What does “cultural landscape” mean?',
        choices: [
          'The land as people have shaped it',
          'A painting of the countryside',
          'Land that people have never touched',
          'The part of a city with museums',
        ],
        answer: 0,
        explanations: [
          'Correct. It combines physical features with human activity.',
          'Incorrect. It is the real, visible place.',
          'Incorrect. That would be a natural landscape.',
          'Incorrect. Every place that people use has a cultural landscape.',
        ],
      },
      checkpoints: [
        {
          question: 'A building in Istanbul was built as a church, became a mosque, and later was a museum. Which concept does this show best?',
          choices: ['Sequent occupancy', 'Postmodern architecture', 'Stimulus diffusion', 'Time-space convergence'],
          answer: 0,
          explanations: [
            'Correct. Different societies left layers in the same place over time.',
            'Incorrect. Postmodern describes a recent mix of styles.',
            'Incorrect. That is an idea changing as it spreads to a new place.',
            'Incorrect. That is places feeling closer because of faster travel and communication.',
          ],
        },
        {
          question: 'A photo shows street signs in both English and Korean, Korean churches, and Korean grocery stores in Los Angeles. What does it show?',
          choices: [
            'An ethnic neighborhood that shapes the use of space',
            'A landscape with no cultural identity',
            'The loss of all immigrant culture through assimilation',
            'A government forcing one official language',
          ],
          answer: 0,
          explanations: [
            'Correct. Language, religion and shops mark the area as Koreatown.',
            'Incorrect. The identity is easy to see.',
            'Incorrect. The language and religion are still visible, so they aren’t lost.',
            'Incorrect. Two languages are shown.',
          ],
        },
      ],
      revisit: 'Cultural landscape: human marks on the land. Sequent occupancy: layers from different groups. Traditional: local materials. Postmodern: mixed styles. Ethnicity, gender and indigenous beliefs shape space.',
    },
    {
      id: '3.3',
      ced: 'PSO-3.D',
      title: 'Cultural Patterns',
      minutes: 6,
      summary:
        'Language, religion and ethnicity form regional patterns that give places their character. They can hold a country together, as a centripetal force, or pull it apart, as a centrifugal force. The same trait can do either.',
      body: String.raw`### Patterns make places feel different
Language, religion and ethnicity cluster in regions. These patterns give a place its **sense of place**: the feelings and meaning that people attach to it.

**Placemaking** is when people shape a space to show who they are, with murals, festivals, monuments and markets.

### Forces that unite or divide
| Force | Effect | Examples |
|---|---|---|
| **Centripetal** | Holds a country **together** | A shared language, a common religion, national holidays |
| **Centrifugal** | Pulls a country **apart** | Language divisions, religious conflict, unequal treatment of an ethnic group |

**Memory tip:** centri**p**etal **p**ulls in. Centri**f**ugal **f**lings out.

### The same trait can do both
- In **Belgium**, Dutch is spoken in the north and French in the south. The divide makes national politics harder. That is centrifugal.
- In **Québec**, French unites the people who live there. It is centripetal for the province. For Canada as a whole, it has fed a movement for independence. That is centrifugal.

On the exam, always name the **scale**. Uniting a group can divide a country.`,
      blocks: [
        sort('Does it unite or divide the country?', ['Centripetal', 'Centrifugal'], [
          ['Most citizens speak the same first language', 0, 'A shared language makes it easier to feel like one nation.'],
          ['Two regions refuse to use each other’s language', 1, 'The language divide pulls the regions apart.'],
          ['The whole country celebrates its independence day', 0, 'Shared traditions build national unity.'],
          ['One ethnic group is kept out of government', 1, 'Unequal treatment makes a group feel that it doesn’t belong.'],
          ['Fans of every religion support the national team', 0, 'A shared symbol brings different groups together.'],
          ['A religious minority starts an independence movement', 1, 'It wants to leave, which would break up the country.'],
        ]),
      ],
      precheck: {
        question: 'What does a centripetal force do to a country?',
        choices: ['It brings people together', 'It splits people apart', 'It moves the capital to the center', 'It makes people move away'],
        answer: 0,
        explanations: [
          'Correct. It pulls inward and unites.',
          'Incorrect. That is a centrifugal force.',
          'Incorrect. The term is about unity, not location.',
          'Incorrect. That is a push factor in migration.',
        ],
      },
      checkpoints: [
        {
          question: 'A region with its own language votes on leaving its country. At the national scale, the language is acting as which force?',
          choices: ['Centrifugal', 'Centripetal', 'Hierarchical', 'Ethnocentric'],
          answer: 0,
          explanations: [
            'Correct. It weakens the unity of the country.',
            'Incorrect. It unites the region, but the question asks about the national scale.',
            'Incorrect. That is a type of diffusion.',
            'Incorrect. That is an attitude toward other cultures.',
          ],
        },
        {
          question: 'Residents paint murals of local history and start a yearly street festival. What is this an example of?',
          choices: ['Placemaking', 'Sequent occupancy', 'Assimilation', 'Relocation diffusion'],
          answer: 0,
          explanations: [
            'Correct. They shape a space to express their identity.',
            'Incorrect. That needs layers left by different groups over time.',
            'Incorrect. Assimilation is losing a culture. They are displaying theirs.',
            'Incorrect. Nobody has moved to bring a trait here.',
          ],
        },
      ],
      revisit: 'Centripetal unites, centrifugal divides. Language, religion and ethnicity can do either, so name the scale. Sense of place: meaning. Placemaking: people creating it.',
    },
    {
      id: '3.4',
      ced: 'IMP-3.A',
      title: 'Types of Diffusion',
      minutes: 8,
      summary:
        'Diffusion is how a trait spreads from its hearth. In relocation diffusion, people move and take the trait. In expansion diffusion, the trait spreads and stays strong at the hearth. Expansion can be contagious, hierarchical or stimulus.',
      body: String.raw`### Start with one question
**Did people move to a new home and bring the trait with them?**
- **Yes:** it is **relocation diffusion**.
- **No, the idea itself spread:** it is **expansion diffusion**.

The place where a trait starts is its **hearth**.

### Three kinds of expansion diffusion
| Type | How it spreads | Example |
|---|---|---|
| **Contagious** | Person to person, to nearby places first | A new slang word goes around a school, then to the schools nearby |
| **Hierarchical** | Through levels: big city to small, or powerful people to others | A fashion goes from Paris and New York to smaller cities, then to towns |
| **Stimulus** | The idea spreads but is **changed** to fit | McDonald's in India sells a potato burger in place of beef |

### How to tell them apart
- Does **distance** decide who is next? Contagious.
- Does **size or status** decide who is next? Hierarchical.
- Is the trait **different** when it arrives? Stimulus.
- Is there a **gap** between the old place and the new one, because people moved? Relocation.

Try each type in the simulation. Before you press play, predict which place is next.`,
      blocks: [
        { type: 'sim', sim: 'diffusion-lab' },
        sort('Which type of diffusion?', ['Relocation', 'Contagious', 'Hierarchical', 'Stimulus'], [
          ['Italian immigrants open bakeries in Buenos Aires', 0, 'People moved and brought the trait.'],
          ['A game spreads from one street to the streets beside it', 1, 'It moves to the nearest people first.'],
          ['A king converts, and then the rest of the kingdom does', 2, 'It moves from a powerful person down to others.'],
          ['A pizza chain in Japan adds squid and corn toppings', 3, 'The idea spread, but it was changed to fit local tastes.'],
          ['A shop opens in the largest cities, then in smaller ones', 2, 'City size decides the order.'],
          ['Amish families settle in Ohio and keep their traditions', 0, 'The group moved and took its culture along.'],
        ]),
      ],
      precheck: {
        question: 'A trait spreads because the people who have it move to another country. Which type is this?',
        choices: ['Relocation', 'Contagious', 'Hierarchical', 'Stimulus'],
        answer: 0,
        explanations: [
          'Correct. The people carry it with them.',
          'Incorrect. That spreads between people who stay where they are.',
          'Incorrect. That spreads down through levels of size or status.',
          'Incorrect. That is when the trait changes as it spreads.',
        ],
      },
      checkpoints: [
        {
          question: 'A phone app is popular first in New York, Los Angeles and Chicago. Months later it reaches mid-size cities, and then small towns. Which type fits best?',
          choices: ['Hierarchical', 'Contagious', 'Relocation', 'Stimulus'],
          answer: 0,
          explanations: [
            'Correct. It moves down through city sizes.',
            'Incorrect. If it were contagious, small towns near New York would get it before Los Angeles.',
            'Incorrect. Nobody had to move to a new home.',
            'Incorrect. The app didn’t change.',
          ],
        },
        {
          question: 'Which pattern on a map is the best evidence of relocation diffusion?',
          choices: [
            'A cluster far from the hearth, with no trait in between',
            'A circle that grows outward from the hearth',
            'Dots on all of the largest cities first',
            'The trait in every place at the same time',
          ],
          answer: 0,
          explanations: [
            'Correct. The movers carried it past the places in between.',
            'Incorrect. That is contagious.',
            'Incorrect. That is hierarchical.',
            'Incorrect. That doesn’t show how it spread.',
          ],
        },
      ],
      revisit: 'Relocation: people move. Expansion: the idea spreads. Contagious = distance. Hierarchical = size or status. Stimulus = changed to fit.',
    },
    {
      id: '3.5–3.6',
      ced: 'SPS-3.A',
      title: 'Historical and Contemporary Causes of Diffusion',
      minutes: 9,
      summary:
        'Colonialism, imperialism and trade spread languages, religions and customs in the past, and created creoles and lingua francas. Today, urbanization, globalization, media and the internet do it faster. They can make cultures more alike (convergence) or more different (divergence).',
      body: String.raw`### In the past: empires and trade
**Colonialism, imperialism and trade** carried European languages and religions around the world. Spanish and Catholicism in Latin America are a clear example.

When cultures met, new forms appeared:

| Term | Meaning | Example |
|---|---|---|
| **Creolization** | Cultures or languages mix into a new one | Haitian Creole grew from French and West African languages |
| **Lingua franca** | A common language for people with different first languages | Swahili for trade in East Africa. English in air travel today |

A creole is somebody's **first** language. A lingua franca is a **shared second** language for most of its users.

### Today: faster and wider
Culture is **socially constructed**. People make it, so people can change it. Change happens at two scales:
- **Small scale:** families, friends and local communities.
- **Large scale:** **urbanization** brings different people into cities, and **globalization** connects countries through trade, media and politics.

**Time-space convergence** means that places feel closer together, because travel and communication take less time. A message that once took weeks by ship now takes a second.

### Two opposite results
| Result | What happens | Example |
|---|---|---|
| **Cultural convergence** | Cultures become **more alike** | The same songs, brands and English words are used on every continent |
| **Cultural divergence** | Cultures become **more different** | A group limits outside media to protect its traditions |

One cost of convergence is **language loss**. Many indigenous languages have few speakers left, as young people switch to a more widely used language. The internet can also help: some communities use it to teach and record their language.`,
      precheck: {
        question: 'What is a lingua franca?',
        choices: [
          'A common language used between people who speak different ones',
          'The official language of France',
          'A language that nobody speaks anymore',
          'A regional accent',
        ],
        answer: 0,
        explanations: [
          'Correct. It lets them trade and communicate.',
          'Incorrect. The term is about use, not about France.',
          'Incorrect. A lingua franca is widely used.',
          'Incorrect. An accent is a way of pronouncing one language.',
        ],
      },
      checkpoints: [
        {
          question: 'A pilot from Brazil and an air traffic controller in Japan speak to each other in English. What is English here?',
          choices: ['A lingua franca', 'A creole', 'A dialect', 'An ethnic language'],
          answer: 0,
          explanations: [
            'Correct. It is a shared language for people with different first languages.',
            'Incorrect. A creole is a new language made from a mixture.',
            'Incorrect. A dialect is a regional form of one language.',
            'Incorrect. It isn’t tied to the ethnic identity of either speaker.',
          ],
        },
        {
          question: 'Teenagers in many countries now listen to the same artists on the same apps. Which pair best describes the cause and the result?',
          choices: [
            'Communication technology, and cultural convergence',
            'Communication technology, and cultural divergence',
            'Colonialism, and creolization',
            'Migration, and sequent occupancy',
          ],
          answer: 0,
          explanations: [
            'Correct. The internet spreads the music, and tastes become more alike.',
            'Incorrect. The cause is right, but divergence means becoming more different.',
            'Incorrect. Apps are a contemporary cause, and no new mixed culture is described.',
            'Incorrect. Nobody has to move for this to happen.',
          ],
        },
      ],
      revisit: 'Past: colonialism, imperialism, trade. Creole = new mixed language. Lingua franca = shared second language. Now: urbanization, globalization, internet. Convergence = more alike. Divergence = more different.',
    },
    {
      id: '3.7',
      ced: 'IMP-3.B',
      title: 'Diffusion of Religion and Language',
      minutes: 9,
      summary:
        'Religions and languages spread from hearths. Universalizing religions welcome anyone and spread by expansion and relocation. Ethnic religions are tied to a people and place, and stay near the hearth or spread when people move. Language families, dialects and place names show the paths.',
      body: String.raw`### Two kinds of religion
| | Universalizing | Ethnic |
|---|---|---|
| **Who joins** | Seeks converts everywhere | Mostly people born into it |
| **How it spreads** | **Expansion and relocation** | **Relocation**, or stays near its hearth |
| **On a map** | Spread over many regions | Clustered, except where people migrated |

### Know these six
| Religion | Type | Hearth |
|---|---|---|
| **Christianity** | Universalizing | Eastern Mediterranean |
| **Islam** | Universalizing | Arabian Peninsula (Mecca) |
| **Buddhism** | Universalizing | Northern India and Nepal |
| **Sikhism** | Universalizing | Punjab, South Asia |
| **Hinduism** | Ethnic | South Asia |
| **Judaism** | Ethnic | Eastern Mediterranean |

**Exam tip:** ethnic religions can be far from their hearth too. Judaism spread widely because its people were forced to migrate. That is relocation, not conversion.

### Language: from big groups to small
1. A **language family** is a group of languages with one distant ancestor. **Indo-European** includes English, Spanish, Russian and Hindi.
2. A **language** is one member, such as Spanish.
3. A **dialect** is a regional form of a language, with its own words, grammar and pronunciation. British and American English are dialects.

Indo-European languages spread across Europe and South Asia long ago. Colonialism later carried English, Spanish, French and Portuguese to other continents.

### Clues on a map
A **toponym** is a place name. It shows who lived in or controlled a place.
- **San Francisco** and **Los Angeles:** Spanish settlement
- **Mississippi:** an Indigenous language
- **New York:** English colonists`,
      blocks: [
        sort('Universalizing or ethnic religion?', ['Universalizing', 'Ethnic'], [
          ['Islam', 0, 'It welcomes converts and spread through conquest, trade and missionaries.'],
          ['Hinduism', 1, 'It is closely tied to South Asia and spread mostly when people moved.'],
          ['Buddhism', 0, 'It spread from India along trade routes to people of many cultures.'],
          ['Judaism', 1, 'It is tied to one people, who carried it when they migrated.'],
          ['Christianity', 0, 'It seeks converts and is found on every inhabited continent.'],
          ['Sikhism', 0, 'It is open to everyone, although most followers still live in Punjab.'],
        ]),
      ],
      precheck: {
        question: 'Which kind of religion actively welcomes converts from any background?',
        choices: ['Universalizing', 'Ethnic', 'Traditional', 'Regional'],
        answer: 0,
        explanations: [
          'Correct. It tries to appeal to all people.',
          'Incorrect. Ethnic religions are tied to a certain people or place.',
          'Incorrect. This isn’t the term that the course uses for it.',
          'Incorrect. This describes where a religion is, not whom it welcomes.',
        ],
      },
      checkpoints: [
        {
          question: 'Large Hindu communities live in Fiji and Trinidad because workers from India were brought there in the 1800s. Which process does this show?',
          choices: [
            'Relocation diffusion of an ethnic religion',
            'Contagious diffusion of a universalizing religion',
            'Hierarchical diffusion of an ethnic religion',
            'Stimulus diffusion of a universalizing religion',
          ],
          answer: 0,
          explanations: [
            'Correct. The people moved and brought Hinduism, an ethnic religion.',
            'Incorrect. Hinduism is ethnic, and it didn’t spread person to person across the ocean.',
            'Incorrect. It didn’t spread from leaders or large cities downward.',
            'Incorrect. Hinduism is ethnic, and the example doesn’t describe a changed idea.',
          ],
        },
        {
          question: 'A map shows many towns in the southwestern United States with names that start with “San” or “Santa.” What does it suggest?',
          choices: [
            'Spanish-speaking Catholics once settled or ruled the area',
            'The towns were all built in the last 50 years',
            'English is a dialect of Spanish',
            'The area is the hearth of the Spanish language',
          ],
          answer: 0,
          explanations: [
            'Correct. Toponyms record the language and religion of earlier settlers.',
            'Incorrect. The names point to a much older history.',
            'Incorrect. They are separate languages in the same family.',
            'Incorrect. The hearth of Spanish is Spain. It arrived here by diffusion.',
          ],
        },
      ],
      revisit: 'Universalizing: Christianity, Islam, Buddhism, Sikhism, expansion and relocation. Ethnic: Hinduism, Judaism, near the hearth or relocation. Family → language → dialect. Toponym = place name.',
    },
    {
      id: '3.8',
      ced: 'SPS-3.B',
      title: 'Effects of Diffusion',
      minutes: 7,
      summary:
        'When cultures meet, there are four main results. Acculturation is adopting some traits and keeping your own. Assimilation is losing the original culture. Syncretism blends two into something new. Multiculturalism is several cultures living side by side.',
      body: String.raw`### Four results
| Effect | What happens to the original culture | Example |
|---|---|---|
| **Acculturation** | **Kept**, with some new traits added | An immigrant family speaks English at work and Vietnamese at home |
| **Assimilation** | **Mostly lost** and replaced | Great-grandchildren speak only English and follow no Norwegian traditions |
| **Syncretism** | **Blended** into something new | Day of the Dead in Mexico joins Aztec and Catholic traditions |
| **Multiculturalism** | **Kept** beside others in the same society | Toronto has many languages, faiths and festivals |

### Two that are often mixed up
Ask: **is the original culture still there?**
- Yes, with additions: **acculturation**.
- No: **assimilation**.

Assimilation can be forced. In the United States and Canada, governments sent Indigenous children to boarding schools that banned their languages.

### How it shows in the landscape
- **Syncretism:** a church built in a local style with local symbols.
- **Multiculturalism:** a mosque, a temple and a church on the same street.
- **Assimilation:** old signs and buildings of a group disappear.`,
      blocks: [
        sort('Which effect of diffusion?', ['Acculturation', 'Assimilation', 'Syncretism', 'Multiculturalism'], [
          ['A student wears jeans at school and a sari at family events', 0, 'New traits are added, and the original ones are kept.'],
          ['By the fourth generation, nobody in the family knows the old language', 1, 'The original culture has been replaced.'],
          ['Sikhs, Muslims and Catholics each hold festivals in one city', 3, 'Several cultures live side by side.'],
          ['Tex-Mex food combines Mexican and Texan cooking', 2, 'Two traditions form something new.'],
          ['Immigrants learn the local language and still cook their own food', 0, 'They adopt one trait and keep others.'],
          ['Vodou in Haiti joins West African beliefs with Catholic saints', 2, 'Two religions blend into a new one.'],
        ]),
      ],
      precheck: {
        question: 'Which term means that two cultures blend into something new?',
        choices: ['Syncretism', 'Assimilation', 'Acculturation', 'Ethnocentrism'],
        answer: 0,
        explanations: [
          'Correct. The result has parts of both.',
          'Incorrect. That is one culture being replaced by another.',
          'Incorrect. That is adding some traits and keeping the original culture.',
          'Incorrect. That is judging others by your own culture.',
        ],
      },
      checkpoints: [
        {
          question: 'A family that moved to Germany speaks German at work, follows German holidays, and still practices its own religion and speaks its own language at home. What is this?',
          choices: ['Acculturation', 'Assimilation', 'Syncretism', 'Cultural divergence'],
          answer: 0,
          explanations: [
            'Correct. It has adopted new traits and kept its own.',
            'Incorrect. The original language and religion are still there.',
            'Incorrect. The two cultures haven’t blended into a new one.',
            'Incorrect. The family is becoming more like its neighbors in some ways.',
          ],
        },
        {
          question: 'Which landscape is the best evidence of multiculturalism?',
          choices: [
            'A street with a synagogue, a Hindu temple and signs in four languages',
            'A town where every sign is in one language',
            'A church that replaced a temple after a conquest',
            'A suburb where all of the houses look alike',
          ],
          answer: 0,
          explanations: [
            'Correct. Several cultures are visible, and each keeps its identity.',
            'Incorrect. That shows one main culture.',
            'Incorrect. That shows sequent occupancy.',
            'Incorrect. That suggests uniform culture or development.',
          ],
        },
      ],
      revisit: 'Acculturation: add and keep. Assimilation: lose and replace. Syncretism: blend into new. Multiculturalism: side by side. Ask whether the original culture is still there.',
    },
  ],
};

export default pack;
