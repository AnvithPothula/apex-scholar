/**
 * AP U.S. History Unit 8: Period 8, 1945–1980 — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics
 * 8.1–8.15, key concepts KC-8.1, KC-8.2 and KC-8.3). The CED names few people
 * and events, so the ones here are standard evidence for its key concepts.
 * Quotations are short and from U.S. government works: Truman 1947,
 * Eisenhower 1961, Johnson 1964.
 *
 * Five Apex simulations, all on real data: warhead-lab (Federation of
 * American Scientists estimates), vietnam-lab (Defense Department
 * troop counts and Gallup polls), rights-vote-lab (Voteview roll calls on the
 * Civil Rights Act), voter-roll-lab (U.S. Commission on Civil Rights, 1968) and
 * stagflation-lab (Bureau of Labor Statistics). McCreary's MicroSims for this
 * period are timelines and card explorers, so nothing here is adapted from them.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-us-history/unit-8',
  subject: 'AP U.S. History',
  unit: 'Unit 8: Period 8, 1945–1980',
  examWeight: '10–17% of the exam',
  intro:
    'After 1945 the United States was rich, powerful and worried about communism. At home, the civil rights movement led many other groups to demand equality. ' +
    'Watch one thing in particular: trust in government rises to a high point in the mid-1960s, and then it falls.',
  sections: [
    {
      id: '8.1–8.2',
      ced: 'KC-8.1.I, KC-8.1.I.A, KC-8.1.I.B.i, KC-8.1.I.C',
      title: 'Context, and the Cold War from 1945 to 1980',
      minutes: 10,
      summary:
        'The U.S. and the Soviet Union became rivals after World War II. The U.S. tried to contain communism with aid, alliances and war in Korea. The rivalry moved between dangerous crises and calmer periods, called détente.',
      body: String.raw`### Three stories to follow
- **The Cold War** shapes foreign policy, spending and fear at home.
- **Rights movements** ask the country to keep the promises of Reconstruction.
- **Liberalism** peaks in the 1960s. A conservative movement then grows against it.

### Why the alliance broke
The U.S. and the Soviet Union had fought Hitler together. After the war, the Soviets kept communist governments in power across Eastern Europe. Americans saw expansion. The Soviets, invaded twice in thirty years, said that they needed friendly neighbors.

The American answer was **containment**: stop communism from spreading, without attacking it where it already existed. The diplomat **George Kennan** developed the idea in 1946.

### The tools of containment
| Tool | Example |
|---|---|
| **Aid** | **Truman Doctrine** (1947): help for Greece and Turkey. **Marshall Plan** (1948): about \$13 billion to rebuild Western Europe |
| **Economic institutions** | The **World Bank** and the **IMF** supported trade and stable money |
| **Collective security** | **NATO** (1949): an attack on one member is an attack on all |
| **War** | **Korea** (1950–1953) |

NATO was a real break with the past. The U.S. had never before made a peacetime military alliance with countries in Europe.

**Korea:** communist North Korea invaded the South in 1950. UN forces, mostly American, pushed back, and then China joined the North. The war ended about where it began, near the **38th parallel**. About 36,500 Americans died. Communism was contained, not defeated.

### Hot and cold
| Confrontation | Coexistence |
|---|---|
| **Berlin** (1948–49): Stalin blocks the roads, and the U.S. flies in supplies | **Détente** (1970s): a calmer period |
| **Cuban Missile Crisis** (1962): thirteen days close to nuclear war | Nixon visits **China** (1972) |
| **Proxy wars**, where each side helps a different local army | **SALT I** (1972) limits some nuclear weapons |

Détente ended when the Soviets invaded **Afghanistan** in 1979.

${steps({
  title: 'Source the Truman Doctrine (March 1947): the U.S. must “support free peoples who are resisting attempted subjugation”',
  steps: [
    { title: 'Situation', body: 'Britain had just said that it could no longer afford to help Greece, where the government was fighting communists.' },
    { title: 'Audience', body: 'Truman is speaking to Congress, which controls the money. Many members wanted to spend less.' },
    { title: 'Why it matters', body: 'So he describes a worldwide struggle between freedom and force, instead of two small aid programs.' },
  ],
  answer: 'Because Truman needed votes from a Congress that was tired of spending, he presented aid to two countries as a defense of freedom everywhere. That wide promise later helped to justify wars in Korea and Vietnam.',
})}`,
      blocks: [
        sim('warhead-lab'),
        timeline('The Cold War in order',
          [1947, 'Truman asks Congress for aid to Greece and Turkey.'],
          [1949, 'The U.S. joins NATO.'],
          [1950, 'North Korea invades South Korea.'],
          [1962, 'Soviet missiles are found in Cuba.'],
          [1972, 'Nixon visits China and signs SALT I.'],
          [1979, 'The Soviet Union invades Afghanistan.']),
        sort('Confrontation or coexistence?', ['Confrontation', 'Coexistence'],
          ['Stalin blocks the roads to West Berlin.', 'Confrontation', 'The U.S. answered with an airlift.'],
          ['Nixon and Brezhnev agree to limit missiles.', 'Coexistence', 'This is SALT I, part of détente.'],
          ['The U.S. Navy surrounds Cuba.', 'Confrontation', 'It stopped Soviet ships during the missile crisis.'],
          ['An American president visits communist China.', 'Coexistence', 'Nixon went in 1972.'],
          ['American and Chinese soldiers fight in Korea.', 'Confrontation', 'It was a major war of containment.']),
      ],
      precheck: ask('What did containment mean?',
        ['Stopping communism from spreading to new places', 'It didn’t aim to remove it where it already existed.'],
        ['Invading the Soviet Union', 'Containment avoided a direct war.'],
        ['Staying out of world affairs', 'That is isolationism.'],
        ['Limiting immigration', 'It was a foreign policy toward communism.']),
      checkpoints: [
        ask('How did joining NATO show a change in American foreign policy?',
          ['The U.S. promised in peacetime to defend countries in Europe', 'It had avoided alliances like this since the 1700s.'],
          ['The U.S. stopped working with Britain', 'Britain was a member.'],
          ['The U.S. gave up nuclear weapons', 'It built more of them.'],
          ['The U.S. returned to the isolationism of the 1920s', 'It was the opposite.']),
        ask('Which event is the best evidence of détente?',
          ['The SALT I agreement of 1972', 'The two sides agreed to limit some weapons.'],
          ['The Berlin Airlift', 'It was a confrontation in 1948–49.'],
          ['The Korean War', 'It was a war of containment.'],
          ['The Cuban Missile Crisis', 'It was the most dangerous confrontation.']),
      ],
      revisit:
        'Containment (Kennan). Truman Doctrine 1947, Marshall Plan 1948, NATO 1949, World Bank and IMF. Korea 1950–53 ended near the 38th parallel. Crises (Berlin, Cuba 1962) and détente (China and SALT I, 1972), until Afghanistan, 1979.',
    },
    {
      id: '8.3',
      ced: 'KC-8.1.II.A',
      title: 'The Red Scare',
      minutes: 7,
      summary:
        'After 1945 Americans feared that communists were working in secret inside the country. Loyalty checks, hearings and accusations cost many people their jobs. Both parties wanted to contain communism, but they argued about these methods.',
      body: String.raw`### Why fear grew
- **1949:** the Soviets test an atomic bomb, years earlier than expected.
- **1949:** communists win the civil war in China.
- **1950:** war begins in Korea.
- **Real spies:** a few people had passed atomic secrets to the Soviets. **Julius and Ethel Rosenberg** were executed for it in 1953.

### How suspects were exposed
| Method | What it did |
|---|---|
| **Loyalty program** (Truman, 1947) | Checked millions of federal workers |
| **HUAC**, a House committee | Questioned people in public. Ten writers, directors and others from Hollywood went to prison for refusing to answer |
| **Blacklists** | Employers refused to hire suspects |
| **Senator Joseph McCarthy** (from 1950) | Said that communists filled the State Department, and never proved it |

In the **Lavender Scare**, thousands of gay and lesbian federal workers were forced out. Officials claimed that they were a security risk.

### The debate
**McCarthyism** now means making serious accusations without proof. In 1950 Senator **Margaret Chase Smith**, a Republican like McCarthy, spoke against his methods. In 1954 he attacked the army in hearings shown on television. Viewers saw him bully witnesses, and the Senate condemned him.

*Careful:* critics of McCarthy were usually **anti-communist too**. The argument was about **methods** and **civil liberties**, not about whether to contain communism.

### Compare the two Red Scares
| | After World War I | After World War II |
|---|---|---|
| **Set off by** | Revolution in Russia, strikes, bombs | Soviet bomb, China, Korea, spies |
| **Main targets** | Immigrants and radicals | Government workers, teachers, Hollywood |
| **Length** | About two years | About ten years |`,
      blocks: [
        sort('Which Red Scare?', ['After World War I', 'After World War II'],
          ['Agents arrest immigrants in the Palmer Raids.', 'After World War I', 'They took place in 1919–1920.'],
          ['Senator McCarthy accuses the State Department.', 'After World War II', 'He began in 1950.'],
          ['Film writers can’t find work because of a blacklist.', 'After World War II', 'It followed the HUAC hearings of 1947.'],
          ['Revolution in Russia frightens employers during a wave of strikes.', 'After World War I', 'The revolution was in 1917.'],
          ['Federal workers must pass loyalty checks.', 'After World War II', 'Truman ordered them in 1947.']),
      ],
      precheck: ask('What is McCarthyism?',
        ['Accusing people of disloyalty without proof', 'It is named for Senator Joseph McCarthy.'],
        ['Sending aid to Europe', 'That is the Marshall Plan.'],
        ['Ending segregation in the army', 'Truman ordered that in 1948.'],
        ['Building highways', 'That was a law of 1956.']),
      checkpoints: [
        ask('Which statement best describes the debate over the Red Scare?',
          ['Most leaders agreed on containing communism but disagreed on how to look for communists at home', 'Both parties supported containment.'],
          ['Democrats supported the Soviet Union', 'Truman created containment.'],
          ['Republicans all supported McCarthy', 'Margaret Chase Smith criticized him.'],
          ['Nobody lost a job because of it', 'Thousands did.']),
        ask('Which event helped cause the Red Scare?',
          ['The Soviet Union tested an atomic bomb in 1949', 'Americans asked whether spies had helped.'],
          ['The Tet Offensive', 'It was in 1968.'],
          ['The Great Society', 'It began in 1964.'],
          ['The oil embargo', 'It was in 1973.']),
      ],
      revisit:
        'Causes: Soviet bomb and China (1949), Korea, real spies. Methods: loyalty program, HUAC, blacklists, McCarthy, Lavender Scare. The debate was about methods and civil liberties, not about containment. The Senate condemned McCarthy in 1954.',
    },
    {
      id: '8.4',
      ced: 'KC-8.3.I.A, KC-8.3.I.B',
      title: 'Economy after 1945',
      minutes: 8,
      summary:
        'Private business, government spending, the baby boom and new technology drove a long boom. Many middle-class families moved to suburbs and to the Sun Belt. Black families were often shut out.',
      body: String.raw`### Four causes of growth
| Cause | Example |
|---|---|
| **Private sector** | Families spent wartime savings on cars, homes and appliances |
| **Federal spending** | Defense, the **GI Bill** (1944) and the **Interstate Highway Act** (1956) |
| **Baby boom** | About 76 million births from 1946 to 1964, so more homes, schools and goods |
| **Technology** | Television, plastics, jet planes, early computers |

The **GI Bill** paid for veterans' college and training and helped them buy homes. More than 2 million went to college with it.

### Moving out: the suburbs
Cheap loans, new roads and mass-built towns such as **Levittown** made houses affordable. In 1940 about 44% of households owned their home. In 1960 it was 62%.

**Who was left out?** Levittown refused to sell to Black families. Banks and federal housing agencies marked Black neighborhoods as bad risks, which is called **redlining**. Many Black veterans couldn't use their GI Bill benefits. As white families and businesses left, cities lost tax money.

### Moving south and west: the Sun Belt
The **Sun Belt** runs from Florida to California. It grew because of:

- military bases and defense factories
- lower taxes and wages, and fewer unions
- air conditioning and highways

**Effect:** the region gained people, so it gained seats in Congress. Presidents Johnson, Nixon, Carter and Reagan all began their careers there. This matters for the rise of conservatism.

${steps({
  title: 'Turn a number into evidence: home ownership rose from 44% (1940) to 62% (1960)',
  steps: [
    { title: 'Describe', body: 'The share of households that owned a home rose by 18 percentage points in twenty years.' },
    { title: 'Explain', body: 'Federal loans, highways and mass building made suburban houses affordable for the middle class.' },
    { title: 'Limit', body: 'The average hides a gap. Redlining and builders’ rules kept many Black families out.' },
  ],
  answer: 'Home ownership jumped from 44% to 62% because the federal government paid for loans and roads. But the same agencies refused many Black families, so the boom also widened inequality.',
})}`,
      blocks: [
        sort('Which cause of growth?', ['Private sector', 'Federal spending', 'Baby boom'],
          ['Veterans go to college on the GI Bill.', 'Federal spending', 'Washington paid.'],
          ['A company sells millions of refrigerators.', 'Private sector', 'Consumer demand drove business.'],
          ['Towns build thousands of new elementary schools.', 'Baby boom', 'There were many more children.'],
          ['Workers build 41,000 miles of interstate highway.', 'Federal spending', 'The law passed in 1956.'],
          ['Toy and diaper makers grow quickly.', 'Baby boom', 'More children meant more buyers.'],
          ['Banks offer the first credit cards for everyday shopping.', 'Private sector', 'It made buying easier.']),
      ],
      precheck: ask('What was the baby boom?',
        ['A sharp rise in births from 1946 to 1964', 'About 76 million children were born.'],
        ['A rise in immigration in the 1920s', 'Quotas cut immigration then.'],
        ['A jump in the stock market', 'It is about births.'],
        ['A new weapon', 'It is about population.']),
      checkpoints: [
        ask('Which federal action did most to help the growth of suburbs?',
          ['Home loans and highway building', 'They made it possible to live outside the city and drive in.'],
          ['The loyalty program', 'It checked federal workers.'],
          ['The Marshall Plan', 'It rebuilt Western Europe.'],
          ['The Truman Doctrine', 'It aided Greece and Turkey.']),
        ask('What was a political effect of the growth of the Sun Belt?',
          ['The South and West gained seats in Congress and more influence', 'Seats follow population.'],
          ['The Northeast gained most of the new seats', 'It lost seats.'],
          ['Defense spending ended', 'Defense jobs helped the region to grow.'],
          ['The South and West lost population', 'They grew.']),
      ],
      revisit:
        'Growth: private spending, federal spending (GI Bill, highways, defense), baby boom, technology. Middle class to the suburbs; redlining kept Black families out. Sun Belt: defense jobs, low taxes, air conditioning, then political power.',
    },
    {
      id: '8.5',
      ced: 'KC-8.3.II.A',
      title: 'Culture after 1945',
      minutes: 5,
      summary:
        'Television, advertising and suburbs made American life more alike. Beat writers, artists, social critics and young rock and roll fans pushed back against this conformity.',
      body: String.raw`### One mass culture
In 1950 about 9% of homes had a television. In 1960 it was 87%. Families across the country watched the same shows and the same ads. Most shows had the same kind of family: white, suburban, with a father at work and a mother at home.

**Conformity** means acting like everyone else. Several things encouraged it:

- **Television and advertising** showed one ideal.
- **Suburbs** put similar families in similar houses.
- **The Cold War** made it risky to look different or radical.
- **Religion:** church membership grew, and "under God" joined the Pledge of Allegiance in 1954.

### The challengers
| Group | How they pushed back |
|---|---|
| **Beat writers** | Jack Kerouac and Allen Ginsberg rejected jobs, money and rules |
| **Intellectuals** | *The Lonely Crowd* (1950) said that Americans cared more and more about fitting in |
| **Artists** | Jackson Pollock dripped paint and ignored tradition |
| **Rebellious youth** | **Rock and roll** grew from Black rhythm and blues. Chuck Berry and Elvis Presley worried many parents |

### Connect it
The 1920s also had a new mass culture (radio and movies) and critics of it (the Lost Generation). The Beats lead on to the counterculture of the 1960s.

*Careful:* not everyone lived the television ideal. About a third of women had paid jobs, and about one in five Americans was poor.`,
      blocks: [
        sort('Conformity or challenge?', ['Conformity', 'Challenge to it'],
          ['A family buys the same house and car as its neighbors.', 'Conformity', 'Suburbs and ads encouraged this.'],
          ['A poet writes about madness, drugs and hating big business.', 'Challenge to it', 'This describes Allen Ginsberg.'],
          ['Teenagers dance to music that their parents call dangerous.', 'Challenge to it', 'This is rock and roll.'],
          ['A comedy shows a cheerful mother cooking in a perfect kitchen.', 'Conformity', 'Television repeated one ideal.'],
          ['A book warns that office workers have lost their own opinions.', 'Challenge to it', 'Several social critics wrote about this.']),
      ],
      precheck: ask('What does it mean that mass culture became homogeneous?',
        ['People across the country shared the same shows, products and styles', 'Homogeneous means all alike.'],
        ['Every region kept a separate culture', 'That is the opposite.'],
        ['Only the rich watched television', 'Most homes had one by 1960.'],
        ['The government chose what people could watch', 'Companies and advertisers mostly did.']),
      checkpoints: [
        ask('What did Beat writers and rock and roll fans have in common?',
          ['Both rejected the conformity of the 1950s', 'They did it in different ways.'],
          ['Both supported Senator McCarthy', 'Neither is known for that.'],
          ['Both were led by the government', 'They grew from artists and young people.'],
          ['Both wanted families to move to the suburbs', 'They mocked suburban life.']),
        ask('Which earlier period is the best comparison for television’s effect in the 1950s?',
          ['The 1920s, when radio and movies spread a national culture', 'New media made culture more alike in both.'],
          ['The 1790s, when the first parties formed', 'It was about politics.'],
          ['The 1840s, when settlers went to Oregon', 'It was about migration.'],
          ['The 1870s, when Reconstruction ended', 'It was about rights and power in the South.']),
      ],
      revisit:
        'Television (9% of homes in 1950, 87% in 1960), ads and suburbs made culture more alike. Challenges: Beats, critics such as the author of The Lonely Crowd, abstract artists, rock and roll. Compare the 1920s. Leads on to the 1960s counterculture.',
    },
    {
      id: '8.6',
      ced: 'KC-8.2.I, KC-8.2.I.B.i',
      title: 'Early Steps in the Civil Rights Movement',
      minutes: 9,
      summary:
        'Activists went to court and into the streets. All three branches of the federal government took some steps, such as Brown v. Board of Education in 1954. Resistance was fierce, and real change was slow.',
      body: String.raw`### Why then?
- **World War II:** a million Black Americans had served in uniform. Many came home ready to fight for rights.
- **The Great Migration** gave Black voters more power in northern cities.
- **The Cold War:** segregation embarrassed a country that claimed to lead the free world.

### What each branch did
| Branch | Step |
|---|---|
| **President** | Truman ordered the **armed forces desegregated** (1948). Eisenhower sent troops to **Little Rock** (1957) |
| **Supreme Court** | ***Brown v. Board of Education*** (1954) |
| **Congress** | **Civil Rights Act of 1957**, the first since Reconstruction, but weak |

### Brown v. Board
**Thurgood Marshall** and the **NAACP** had won smaller school cases for years. In *Brown*, all nine justices agreed that separate schools are unequal, and that they break the **14th Amendment**. This overturned *Plessy v. Ferguson* (1896) for schools.

A year later the Court told schools to change "with all deliberate speed." It set no date, so many did nothing.

### People act
- **1955:** two white men murdered **Emmett Till**, aged 14, in Mississippi. A jury let them go. His mother held an open-casket funeral, and the whole country saw the photographs.
- **1955–1956:** after **Rosa Parks** was arrested, Black residents of **Montgomery** refused to ride the buses for 381 days. Women's groups helped to organize it, and it made **Martin Luther King Jr.** known. A court case ended bus segregation there.

### Resistance
About a hundred southern members of Congress signed a statement against *Brown*. In **Little Rock**, the governor used soldiers to keep nine Black students out, until Eisenhower sent the army to protect them.

**Ten years after *Brown*,** fewer than 3 in 100 Black children in the former Confederate states went to school with white children. This is your best evidence that progress was **slow**.`,
      blocks: [
        timeline('Early steps in order',
          [1948, 'Truman orders the armed forces desegregated.'],
          [1954, 'The Supreme Court decides Brown v. Board of Education.'],
          [1955, 'The Montgomery bus boycott begins.'],
          [1957, 'Federal troops protect students in Little Rock.'],
          [1960, 'Students sit in at a lunch counter in Greensboro.']),
        sort('Who acted?', ['President', 'Supreme Court', 'Activists'],
          ['Troops escort nine students into a high school.', 'President', 'Eisenhower sent them in 1957.'],
          ['Separate schools are ruled unequal.', 'Supreme Court', 'This is Brown.'],
          ['Thousands walk to work instead of riding the bus.', 'Activists', 'This is the Montgomery boycott.'],
          ['The army ends separate Black units.', 'President', 'Truman gave the order in 1948.'],
          ['NAACP lawyers collect evidence from segregated schools.', 'Activists', 'They brought the cases to court.']),
      ],
      precheck: ask('What did Brown v. Board of Education decide?',
        ['Segregated public schools are unconstitutional', 'They break the 14th Amendment.'],
        ['Separate but equal is allowed', 'That was Plessy v. Ferguson in 1896.'],
        ['Black men have the right to vote', 'That is the 15th Amendment.'],
        ['Segregated buses are allowed', 'The case was about schools.']),
      checkpoints: [
        ask('Which fact best supports the claim that progress toward equality was slow?',
          ['Ten years after Brown, very few Black children in the South attended school with white children', 'The ruling was not enforced.'],
          ['The Court’s decision in Brown was unanimous', 'It shows agreement, not slow progress.'],
          ['Truman desegregated the armed forces', 'It shows progress.'],
          ['The Montgomery boycott succeeded', 'It shows progress.']),
        ask('Why can historians say that activists wanted to finish the work of Reconstruction?',
          ['They used the 14th and 15th Amendments to demand rights promised in the 1860s and 1870s', 'Those promises had not been kept.'],
          ['They wanted to bring back sharecropping', 'It had trapped many Black farmers.'],
          ['They wanted the army to rule the South again', 'It was not their goal.'],
          ['They wanted to end the 13th Amendment', 'It abolished slavery.']),
      ],
      revisit:
        'Causes: World War II service, migration, the Cold War. President: armed forces 1948, Little Rock 1957. Court: Brown 1954, against Plessy. Congress: weak 1957 act. Activists: NAACP, Montgomery. Strong resistance, so slow progress.',
    },
    {
      id: '8.7',
      ced: 'KC-8.1.I.D.i, KC-8.1.I.E, KC-8.1.II.C.i',
      title: 'America as a World Power',
      minutes: 8,
      summary:
        'New nations were appearing in Africa, Asia and the Middle East, and both sides wanted them as allies. In Latin America the U.S. supported anti-communist governments, even undemocratic ones. At home, Americans debated nuclear weapons and the power of the defense industry.',
      body: String.raw`### Competing for new nations
**Decolonization** means that colonies became independent. Between 1945 and 1980, dozens of countries did. Both sides offered money and weapons.

Many leaders refused to choose. India, Egypt and Ghana led the **nonaligned** nations.

| Place | What the U.S. did |
|---|---|
| **Iran** (1953) | The CIA helped to overthrow a popular prime minister who had taken over foreign-owned oil. The shah took full power |
| **Egypt** (1956) | When Britain, France and Israel attacked over the **Suez Canal**, the U.S. pushed its **own allies** to leave |
| **Egypt and Israel** (1978) | Carter helped them to make peace in the **Camp David Accords** |

### Latin America
The aim was to stop communism. Democracy often came second.

- **Guatemala (1954):** the CIA helped to remove an elected president who was giving land to poor farmers.
- **Cuba (1959–1962):** Fidel Castro took power and turned to the Soviets. In 1961 about 1,400 Cuban exiles, trained by the CIA, landed at the **Bay of Pigs** and lost.
- **Alliance for Progress (1961):** Kennedy offered aid for schools, homes and land reform.
- **Chile (1970–1973):** the U.S. worked against the elected socialist Salvador Allende. A military dictator replaced him.

*For an essay:* compare this with the Roosevelt Corollary. The U.S. had claimed a right to step in long before the Cold War.

### The debate at home
Both sides built thousands of nuclear weapons. In 1967 the U.S. had about 31,000.

| For a large arsenal | Against it |
|---|---|
| **Mutually assured destruction:** nobody attacks if both would be destroyed | One mistake could end civilization |
| Defense work created jobs | The money could build schools and homes |

In his farewell speech of 1961, President **Eisenhower**, a former general, warned about the power of the "**military-industrial complex**." He meant the close ties between the armed forces and the companies that sell them weapons.`,
      blocks: [
        sort('What did the U.S. use?', ['Secret action', 'Aid or diplomacy'],
          ['The CIA helps to overthrow the leader of Iran.', 'Secret action', 'This was in 1953.'],
          ['Carter brings the leaders of Egypt and Israel together.', 'Aid or diplomacy', 'These are the Camp David Accords.'],
          ['The Alliance for Progress pays for schools.', 'Aid or diplomacy', 'Kennedy began it in 1961.'],
          ['Exiles trained by the CIA land in Cuba.', 'Secret action', 'This is the Bay of Pigs.'],
          ['Eisenhower presses Britain and France to leave Egypt.', 'Aid or diplomacy', 'This is the Suez crisis.'],
          ['The CIA helps to remove Guatemala’s president.', 'Secret action', 'This was in 1954.']),
      ],
      precheck: ask('What was a nonaligned nation?',
        ['A country that refused to join either side in the Cold War', 'India and Egypt are examples.'],
        ['A country that joined NATO', 'NATO members took a side.'],
        ['A country ruled by the Soviet Union', 'That would be aligned.'],
        ['A country without a government', 'It is about foreign policy.']),
      checkpoints: [
        ask('Which statement best describes U.S. policy in Latin America in this period?',
          ['It supported anti-communist governments, including some that weren’t democratic', 'Guatemala and Chile are examples.'],
          ['It supported every elected government', 'It worked against elected leaders in Guatemala and Chile.'],
          ['It ignored the region', 'It acted there often.'],
          ['It tried to make the countries into U.S. colonies', 'It wanted allies, not colonies.']),
        ask('What did Eisenhower warn about in 1961?',
          ['The growing influence of the military and the defense industry', 'He called it the military-industrial complex.'],
          ['The danger of making peace in Korea', 'That was in 1953.'],
          ['The cost of the Great Society', 'It began after he left office.'],
          ['The Soviet invasion of Afghanistan', 'It was in 1979.']),
      ],
      revisit:
        'Decolonization: both sides sought allies, and many nations stayed nonaligned. Iran 1953, Guatemala 1954, Suez 1956, Bay of Pigs 1961, Chile 1973, Camp David 1978. Debate: large nuclear arsenal and Eisenhower’s “military-industrial complex.”',
    },
    {
      id: '8.8',
      ced: 'KC-8.1.I.B.ii, KC-8.1.I.D.ii, KC-8.1.II.C.ii',
      title: 'The Vietnam War',
      minutes: 9,
      summary:
        'The U.S. fought in Vietnam to contain communism, but many Vietnamese were fighting for independence. The war divided Americans and ended in failure. It also started a debate about how much power presidents should have to fight.',
      body: String.raw`### Why the U.S. went in
Vietnam was a French colony. **Ho Chi Minh** led a movement that was both communist and nationalist. It beat France in 1954, and Vietnam was divided into a communist North and a non-communist South.

American leaders believed in the **domino theory**: if one country fell to communism, its neighbors would follow.

| President | Step |
|---|---|
| **Eisenhower** | Money and advisers for the South |
| **Kennedy** | More advisers, about 16,000 by the end of 1963 |
| **Johnson** | Bombing, then combat troops: more than 500,000 in 1968 |
| **Nixon** | **Vietnamization**: Americans leave, while bombing grows and spreads to Cambodia |

### Why it failed
- The enemy moved among the villagers and used surprise attacks.
- The South's government was corrupt and had little support.
- Bombing killed many civilians and turned people against the U.S.
- In the **Tet Offensive** (1968), communist forces attacked cities across the South. They lost the battles. But Americans had been told that victory was close, and they stopped believing it.

A peace deal was signed in January 1973. North Vietnam took Saigon in **1975**. More than 58,000 Americans and well over a million Vietnamese died.

### Who can start a war?
The Constitution gives Congress the power to declare war. In the **Gulf of Tonkin Resolution** (1964), it let Johnson use force without a declaration. The reports of an attack that he used were partly false.

In 1971 the **Pentagon Papers**, a secret government history, showed that leaders had misled the public. In **1973** Congress passed the **War Powers Act**. A president must tell Congress within 48 hours of sending troops into fighting, and must bring them home after 60 days unless Congress agrees.

### Compare with Korea
| | Korea | Vietnam |
|---|---|---|
| **Goal** | Containment | Containment |
| **Result** | The South stayed non-communist | The South fell |
| **At home** | Little protest | Large protests |`,
      blocks: [
        sim('vietnam-lab'),
        timeline('Vietnam in order',
          [1954, 'France loses, and Vietnam is divided.'],
          [1964, 'Congress passes the Gulf of Tonkin Resolution.'],
          [1968, 'The Tet Offensive shocks Americans.'],
          [1971, 'The Pentagon Papers are published.'],
          [1973, 'A peace deal is signed, and the War Powers Act passes.'],
          [1975, 'Saigon falls to North Vietnam.']),
      ],
      precheck: ask('What was the domino theory?',
        ['If one country became communist, its neighbors would too', 'It was used to justify going into Vietnam.'],
        ['Wars always end quickly', 'It is about the spread of communism.'],
        ['The U.S. should trade with communist countries', 'It was a reason to fight.'],
        ['Colonies should stay colonies', 'It isn’t about colonial rule.']),
      checkpoints: [
        ask('Why was the Tet Offensive a turning point, even though communist forces lost the battles?',
          ['It convinced many Americans that they had been misled about progress in the war', 'Support for the war dropped.'],
          ['It ended the war at once', 'The war went on for years.'],
          ['It brought China into the war against the U.S.', 'That happened in Korea.'],
          ['It made North Vietnam surrender', 'North Vietnam won in 1975.']),
        ask('What was the purpose of the War Powers Act of 1973?',
          ['To limit the president’s power to keep troops in combat without Congress', 'It answered the way that the war had grown.'],
          ['To let the president declare war alone', 'It did the opposite.'],
          ['To start the draft', 'The draft already existed, and it ended in 1973.'],
          ['To send more troops to Vietnam', 'The American role was over.']),
      ],
      revisit:
        'Containment and the domino theory met a nationalist movement. Gulf of Tonkin 1964, more than 500,000 troops in 1968, Tet, Vietnamization, peace 1973, Saigon falls 1975. Pentagon Papers and the War Powers Act: a debate about presidential power.',
    },
    {
      id: '8.9',
      ced: 'KC-8.2.II.C, KC-8.2.III.A, KC-8.2.III.B.i, KC-8.3.I.C',
      title: 'The Great Society',
      minutes: 8,
      summary:
        'Liberals believed that government could solve social problems. In the mid-1960s President Johnson’s programs attacked poverty, discrimination and poor health care. A 1965 law also opened immigration to the whole world.',
      body: String.raw`### Poverty in a rich country
Michael Harrington's book ***The Other America*** (1962) showed that millions were poor in the middle of a boom. Many were old, Black, or lived in places like Appalachia.

### Liberalism at its peak
Postwar **liberalism** had two parts: fight communism abroad, and use government to fix problems at home. After Kennedy's death, **Lyndon Johnson** declared "unconditional war on poverty." He won the 1964 election by a huge margin, with a very liberal Congress.

| Problem | Great Society program |
|---|---|
| **Poverty** | Food stamps, job training |
| **Health** | **Medicare** (people over 65) and **Medicaid** (people with low incomes), 1965 |
| **Education** | **Head Start**, and federal money for schools with poor students |
| **Discrimination** | Civil Rights Act (1964), Voting Rights Act (1965) |
| **Immigration** | Immigration Act (1965) |

### Did it work?
The poverty rate fell from about **19% in 1964 to 12% in 1969**. A strong economy helped too, so historians argue about how much credit the programs deserve.

| Critics | What they said |
|---|---|
| **Conservatives** | It cost too much, and it made people depend on government |
| **The left** | It didn't change who had power, and Vietnam took the money |

### The Immigration Act of 1965
It ended the quotas of the 1920s, which had favored northern and western Europe. Family ties and skills now mattered most. Sponsors expected little change. They were wrong:

- In the **1950s**, more than half of immigrants came from Europe.
- In the **1970s**, only about one in five did. Most came from **Latin America and Asia**.

### New Deal or Great Society?
Both used federal power to help people. The New Deal answered a **depression**. The Great Society came in **good times** and did more about **race**.`,
      blocks: [
        sort('New Deal or Great Society?', ['New Deal', 'Great Society'],
          ['Medicare pays hospital bills for people over 65.', 'Great Society', 'It passed in 1965.'],
          ['Social Security begins.', 'New Deal', 'It passed in 1935.'],
          ['Head Start prepares poor children for school.', 'Great Society', 'It began in 1965.'],
          ['The WPA hires people to build roads and bridges.', 'New Deal', 'It answered the Depression.'],
          ['A law ends immigration quotas by country of origin.', 'Great Society', 'This is the Immigration Act of 1965.'],
          ['The FDIC insures bank accounts.', 'New Deal', 'Banks had failed in the Depression.']),
      ],
      precheck: ask('What was the Great Society?',
        ['Johnson’s programs against poverty and discrimination', 'Medicare and Head Start are examples.'],
        ['Roosevelt’s programs in the Depression', 'That is the New Deal.'],
        ['A plan to rebuild Europe', 'That is the Marshall Plan.'],
        ['A group of Beat writers', 'It was a government program.']),
      checkpoints: [
        ask('How did the Immigration Act of 1965 change immigration?',
          ['It ended national quotas, and far more people came from Latin America and Asia', 'The old quotas had favored Europe.'],
          ['It ended all immigration', 'Immigration rose.'],
          ['It allowed only Europeans to enter', 'It ended the preference for Europe.'],
          ['It created the quotas based on the 1890 census', 'That was the law of 1924.']),
        ask('What did the New Deal and the Great Society have in common?',
          ['Both used the federal government to solve social and economic problems', 'This is the core of modern liberalism.'],
          ['Both began during a depression', 'The Great Society began in a boom.'],
          ['Both put civil rights at the center', 'The New Deal mostly left segregation alone.'],
          ['Both had the support of conservatives', 'Conservatives criticized both.']),
      ],
      revisit:
        'Poverty in a rich country (The Other America). Liberalism peaks in the mid-1960s. Medicare, Medicaid, Head Start, civil rights laws. Poverty 19% to 12%. Immigration Act of 1965 ends quotas: more people from Latin America and Asia. Critics on right and left.',
    },
    {
      id: '8.10a',
      ced: 'KC-8.2.I.A, KC-8.2.I.C',
      title: 'Civil Rights in the 1960s: Strategies and Resistance',
      minutes: 9,
      summary:
        'Activists used lawsuits, direct action and nonviolent protest. Violent resistance slowed them down. After 1965 the movement debated whether nonviolence was enough.',
      body: String.raw`### Three strategies
| Strategy | How it works | Example |
|---|---|---|
| **Legal challenges** | Use the courts | NAACP cases such as *Brown* |
| **Direct action** | Break or test an unjust rule | **Sit-ins** (1960), **Freedom Rides** (1961) |
| **Mass protest** | Fill the streets without violence | **Birmingham** and the **March on Washington** (1963) |

**Martin Luther King Jr.** led the **SCLC**. Young people formed **SNCC** in 1960, with help from **Ella Baker**. She believed in training local people, instead of depending on one famous leader.

### Why nonviolence worked
In **Birmingham** (1963), police used dogs and fire hoses on children. In **Selma** (1965), police beat marchers on a bridge. Television showed it to the world. Public anger pushed Congress to act.

### Resistance
- Officials closed schools and swimming pools so that they wouldn't have to share them.
- In 1963 a bomb killed four girls in a Birmingham church.
- In **Freedom Summer** (1964), volunteers registered Black voters in Mississippi. Three of them were murdered.

### After 1965: is nonviolence enough?
New laws ended legal segregation. They did not end poverty, police violence or housing discrimination, in the North or the South. Anger led to uprisings in **Watts** (Los Angeles, 1965), **Detroit** (1967) and more than a hundred cities after King was killed in **1968**.

| Nonviolence and integration | Black Power |
|---|---|
| King, SCLC, John Lewis | **Malcolm X**, **Stokely Carmichael**, the **Black Panthers** |
| Work with white allies | Black people should lead and control their own communities |
| Never use violence | Self-defense is a right |
| Change the law | Change who holds economic and political power |

*Careful:* these were not total opposites. Black Panthers also ran free breakfast programs for children. In his last years, King also fought against poverty and the Vietnam War.`,
      blocks: [
        sort('Which strategy?', ['Legal challenge', 'Direct action', 'Mass protest'],
          ['Four students sit at a whites-only lunch counter in Greensboro.', 'Direct action', 'They tested an unjust rule.'],
          ['NAACP lawyers argue a case before the Supreme Court.', 'Legal challenge', 'They used the courts.'],
          ['About 250,000 people march in Washington.', 'Mass protest', 'This was in August 1963.'],
          ['Black and white riders test segregation at bus stations.', 'Direct action', 'These are the Freedom Rides.'],
          ['Marchers cross a bridge in Selma for voting rights.', 'Mass protest', 'This was in March 1965.'],
          ['A lawsuit asks a judge to open a state university to Black students.', 'Legal challenge', 'It asks a court to apply the 14th Amendment.']),
        timeline('The movement in order',
          [1960, 'Sit-ins begin in Greensboro.'],
          [1961, 'Freedom Riders test bus stations in the South.'],
          [1963, 'About 250,000 people join the March on Washington.'],
          [1965, 'Police attack voting rights marchers in Selma.'],
          [1966, 'The Black Panther Party is founded in Oakland.'],
          [1968, 'Martin Luther King Jr. is killed.']),
      ],
      precheck: ask('What was the goal of a sit-in?',
        ['To challenge segregation by peacefully refusing to leave', 'It is a form of direct action.'],
        ['To win a case in the Supreme Court', 'That is a legal challenge.'],
        ['To elect a president', 'It was aimed at segregated businesses.'],
        ['To start a fight with the police', 'Sit-ins were nonviolent.']),
      checkpoints: [
        ask('Why did some activists turn away from nonviolence after 1965?',
          ['New laws had not ended poverty, police violence or discrimination in housing', 'They wanted faster and deeper change.'],
          ['Nonviolence had never won anything', 'It had helped to win major laws.'],
          ['Congress had banned protests', 'It had not.'],
          ['King asked them to', 'He supported nonviolence until his death.']),
        ask('How did television help the movement in Birmingham and Selma?',
          ['Viewers saw police attack peaceful people, and support for new laws grew', 'The contrast was powerful.'],
          ['It kept the protests secret', 'It did the opposite.'],
          ['It persuaded the police to join the marches', 'They attacked the marchers.'],
          ['It showed only the views of segregationists', 'The images turned many viewers against them.']),
      ],
      revisit:
        'Strategies: courts, direct action (sit-ins, Freedom Rides), mass protest (Birmingham, Washington, Selma). Violent resistance. After 1965: debate over nonviolence, Black Power, Malcolm X, Black Panthers; uprisings in cities. King killed in 1968.',
    },
    {
      id: '8.10b',
      ced: 'KC-8.2.I.B.ii, KC-8.2.III.B.ii',
      title: 'Civil Rights in the 1960s: The Government Responds',
      minutes: 8,
      summary:
        'The Civil Rights Act of 1964 and the Voting Rights Act of 1965 ended legal segregation and opened the vote. The Supreme Court under Earl Warren also expanded individual rights.',
      body: String.raw`### The two great laws
| Law | What it did |
|---|---|
| **Civil Rights Act** (1964) | Banned segregation in hotels, restaurants and other public places. Banned job discrimination by race, religion, **sex** or national origin |
| **Voting Rights Act** (1965) | Banned literacy tests where few people could vote, and sent federal officials to register voters |

Also know the **24th Amendment** (1964), which banned the poll tax in federal elections, and the **Fair Housing Act** (1968).

Southern senators blocked the Civil Rights Act for 72 days with a **filibuster**, which means talking to prevent a vote. It took both parties to end it.

### The Warren Court
| Case | What it decided |
|---|---|
| *Engel v. Vitale* (1962) | Public schools can't lead prayers |
| *Gideon v. Wainwright* (1963) | Poor defendants get a lawyer |
| *Griswold v. Connecticut* (1965) | Married couples may use birth control. There is a right to privacy |
| *Miranda v. Arizona* (1966) | Police must tell suspects their rights |
| *Loving v. Virginia* (1967) | States can't ban marriage between races |

Many conservatives said that the Court was making laws and protecting criminals. This anger helped the conservative movement to grow.

### Three branches together
**President:** Kennedy proposed the civil rights bill, and Johnson pushed it through. **Congress** passed it. The **Court** upheld it.

*For an essay:* the government mostly acted **after** pressure from activists. Birmingham came before the Civil Rights Act, and Selma came before the Voting Rights Act.`,
      blocks: [
        sim('rights-vote-lab'),
        sim('voter-roll-lab'),
        sort('Which law or case?', ['Civil Rights Act', 'Voting Rights Act', 'Warren Court case'],
          ['A hotel can’t refuse Black guests.', 'Civil Rights Act', 'It covers public places.'],
          ['Officials can’t use a literacy test to turn voters away.', 'Voting Rights Act', 'It applied where few people could vote.'],
          ['Police must read suspects their rights.', 'Warren Court case', 'This is Miranda v. Arizona.'],
          ['An employer can’t refuse to hire someone because of her sex.', 'Civil Rights Act', 'It covers jobs as well as places.'],
          ['Federal officials register voters in Mississippi.', 'Voting Rights Act', 'Local officials had refused to.'],
          ['A poor man on trial gets a free lawyer.', 'Warren Court case', 'This is Gideon v. Wainwright.']),
      ],
      precheck: ask('What did the Voting Rights Act of 1965 do?',
        ['It banned literacy tests in places where few people could vote', 'It also sent federal officials to register voters.'],
        ['It gave women the vote', 'That was the 19th Amendment in 1920.'],
        ['It ended segregation in restaurants', 'That was the Civil Rights Act of 1964.'],
        ['It lowered the voting age to 18', 'That was the 26th Amendment in 1971.']),
      checkpoints: [
        ask('Which statement about the vote on the Civil Rights Act is accurate?',
          ['Region explains the vote better than party does', 'Almost all southern members voted no, in both parties.'],
          ['Every Democrat voted no', 'Most Democrats from outside the South voted yes.'],
          ['Every Republican voted no', 'Most Republicans voted yes.'],
          ['Only southerners voted for it', 'Almost none of them did.']),
        ask('How did decisions of the Warren Court affect politics?',
          ['They expanded individual rights and angered many conservatives', 'School prayer and suspects’ rights were central complaints.'],
          ['They ended the Supreme Court’s power', 'The Court used its power often.'],
          ['They brought back segregated schools', 'The Court had ruled against them.'],
          ['They limited the rights of people accused of crimes', 'They expanded those rights.']),
      ],
      revisit:
        'Civil Rights Act 1964: public places and jobs. Voting Rights Act 1965: no literacy tests, federal registrars. Region mattered more than party. Warren Court: Engel, Gideon, Griswold, Miranda, Loving. Activists’ pressure came first.',
    },
    {
      id: '8.11',
      ced: 'KC-8.2.II.A, KC-8.2.II.B, KC-8.3.II.B.i',
      title: 'The Civil Rights Movement Expands',
      minutes: 9,
      summary:
        'Latino, American Indian, Asian American, feminist and LGBTQ+ activists learned from the Black freedom struggle. Each demanded equality, and several demanded justice for past wrongs.',
      body: String.raw`### Many movements
| Movement | Demand | Know this |
|---|---|---|
| **Latino** | Fair pay, better schools, political power | **César Chávez** and **Dolores Huerta** led farm workers in a grape strike and boycott (1965–1970) |
| **American Indian** | Treaty rights, self-government | **AIM** (1968). Activists held **Alcatraz** island (1969–71) and **Wounded Knee** (1973) |
| **Asian American** | An end to stereotypes, and college courses on their history | **Filipino** farm workers began the grape strike. Students went on strike in California (1968–69) |
| **LGBTQ+** | Safety and equal treatment | The **Stonewall** uprising in New York (1969) |

**A win for Native nations:** in the 1950s the government had tried to end the legal status of tribes, a policy called **termination**. In **1975** a new law gave tribes more control of their own schools and services.

### The women's movement
In ***The Feminine Mystique*** (1963), **Betty Friedan** wrote that many housewives felt trapped. She helped to found **NOW** in 1966.

| Win | What it did |
|---|---|
| **Title VII** (1964) | Banned job discrimination by sex. It is part of the Civil Rights Act |
| **Title IX** (1972) | Banned discrimination by sex in schools that get federal money |
| ***Roe v. Wade*** (1973) | Recognized a constitutional right to abortion. The Court overturned it in 2022 |

**One loss:** Congress passed the **Equal Rights Amendment** in 1972, but too few states approved it. **Phyllis Schlafly** led the campaign against it. She said that it would take away protections from women.

Younger feminists from the **counterculture** went further. They questioned marriage, family roles and the rules about sex.

### What the movements shared
- **Methods** from the Black freedom struggle: marches, boycotts, sit-ins and lawsuits.
- **Pride in identity:** "Black Power" was followed by Chicano, Red and Gay Power.
- **Limits:** many Black and Latina women said that the women's movement ignored them.`,
      blocks: [
        sort('Which movement?', ['Latino', 'American Indian', 'Women’s', 'LGBTQ+'],
          ['Shoppers stop buying grapes to support a strike.', 'Latino', 'Chávez and Huerta led the farm workers.'],
          ['Activists take over Alcatraz island.', 'American Indian', 'They held it from 1969 to 1971.'],
          ['A law opens school sports to girls.', 'Women’s', 'This is Title IX.'],
          ['People fight back during a police raid on a bar.', 'LGBTQ+', 'This is Stonewall, in 1969.'],
          ['Protesters demand that old treaties be respected.', 'American Indian', 'Treaty rights were a main goal.'],
          ['A new group, NOW, sues employers.', 'Women’s', 'It was founded in 1966.']),
      ],
      precheck: ask('How did the Black civil rights movement affect other groups?',
        ['It gave them methods and inspiration', 'They used marches, boycotts and lawsuits too.'],
        ['It stopped them from organizing', 'Many new movements followed it.'],
        ['It opposed their goals', 'Many activists worked in several movements.'],
        ['It had no effect', 'The influence is clear.']),
      checkpoints: [
        ask('Which goal was most specific to American Indian activists?',
          ['Recognition of treaty rights and self-government', 'Tribes are nations with treaties.'],
          ['An end to literacy tests in the South', 'That was the goal of the voting rights campaign.'],
          ['Equal pay for women', 'That was a goal of the women’s movement.'],
          ['Better contracts for grape pickers', 'That was a goal of the farm workers.']),
        ask('What does the defeat of the Equal Rights Amendment show?',
          ['Many conservatives, including women, organized against changes in gender roles', 'Schlafly led the campaign.'],
          ['Congress never supported it', 'Congress passed it in 1972.'],
          ['The Supreme Court struck it down', 'Too few states approved it.'],
          ['The women’s movement won nothing', 'Title VII and Title IX were wins.']),
      ],
      revisit:
        'Farm workers (Chávez, Huerta). AIM, Alcatraz, Wounded Knee, 1975 self-determination law. Asian American student strikes. Stonewall 1969. Women: Friedan, NOW, Title VII, Title IX, Roe; the ERA failed (Schlafly). Shared methods and pride in identity.',
    },
    {
      id: '8.12',
      ced: 'KC-8.1.II.B, KC-8.2.III.D, KC-8.3.II.B.ii',
      title: 'Youth Culture of the 1960s',
      minutes: 7,
      summary:
        'The war in Vietnam set off large protests, most of all among students. Some on the left said that liberals did too little. The counterculture rejected the values of its parents.',
      body: String.raw`### Three groups that overlapped
| Group | What they wanted |
|---|---|
| **Antiwar movement** | End the war and the draft |
| **New Left** | Change a system that liberals only repaired |
| **Counterculture** | Live by different values |

### Against the war
Early in the Cold War, few Americans questioned foreign policy. Vietnam changed that. Protests **grew as the war grew**:

- **1965:** teach-ins at universities
- **1967:** about 100,000 people march in Washington
- **1969:** millions join a national day of protest
- **1970:** Nixon sends troops into Cambodia. At **Kent State** in Ohio, guardsmen kill four students. Police kill two at **Jackson State** in Mississippi

The **draft** made the war personal. Students could put it off, so poor and working-class men were more likely to go. In 1971 the **26th Amendment** lowered the voting age to 18. Its supporters asked how a man could be old enough to fight and too young to vote.

### The New Left
**Students for a Democratic Society** (SDS) said in 1962 that ordinary people should have a real voice in decisions. They criticized **liberals** for moving too slowly on race and poverty at home, and for fighting an immoral war abroad.

*This is easy to miss:* Johnson was attacked from **both sides**. Conservatives said that he did too much. The left said that he did too little.

### The counterculture
"Hippies" rejected money, careers and formal manners. They chose long hair, rock music, drugs and shared homes. The birth control **pill** (approved in 1960) helped to change ideas about sex. About 400,000 people came to **Woodstock** in 1969.

**Lasting effects:** more informal clothes and speech, new ideas about sex and marriage, and a strong **backlash** from people who thought that the country was falling apart.`,
      blocks: [
        sort('Who is speaking?', ['Antiwar protester', 'New Left critic', 'Counterculture'],
          ['“Stop the draft. Bring the troops home.”', 'Antiwar protester', 'The focus is on the war.'],
          ['“Liberals patch a system that keeps the poor powerless.”', 'New Left critic', 'It attacks liberalism from the left.'],
          ['“I left my job to live on a farm with friends.”', 'Counterculture', 'It rejects the parents’ way of life.'],
          ['“My lottery number came up, and I won’t go.”', 'Antiwar protester', 'It is about the draft.'],
          ['“Students need a real say in how universities are run.”', 'New Left critic', 'SDS called this participatory democracy.'],
          ['“Why should we dress and love by our parents’ rules?”', 'Counterculture', 'It is about values and customs.']),
      ],
      precheck: ask('What happened to protests as the war in Vietnam grew?',
        ['They became larger and more frequent', 'Some ended in violence.'],
        ['They stopped after 1965', 'Most came later.'],
        ['They were only held by soldiers', 'Students were central.'],
        ['They supported sending more troops', 'They opposed it.']),
      checkpoints: [
        ask('How did the New Left differ from liberals such as Lyndon Johnson?',
          ['It said that liberal reforms did too little and that the war was immoral', 'It criticized liberalism from the left.'],
          ['It wanted lower taxes and smaller government', 'That was the conservative criticism.'],
          ['It supported segregation', 'It supported civil rights.'],
          ['It wanted a larger war', 'It opposed the war.']),
        ask('Which was a lasting effect of the counterculture?',
          ['More informal manners and new ideas about sex', 'These spread far beyond the hippies.'],
          ['The end of rock music', 'It grew.'],
          ['A return to the customs of the 1950s', 'It rejected them.'],
          ['The end of all opposition from conservatives', 'It caused a backlash.']),
      ],
      revisit:
        'Protest grew with the war: teach-ins 1965, Washington 1967, Kent State 1970. Draft, then the 26th Amendment. New Left (SDS): liberals did too little. Counterculture: informality, new sexual norms, Woodstock. Then a backlash.',
    },
    {
      id: '8.13',
      ced: 'KC-8.1.II.D, KC-8.2.II.D',
      title: 'The Environment and Natural Resources, 1968–1980',
      minutes: 7,
      summary:
        'Pollution and accidents built a movement that won strong national laws. Oil crises in the Middle East pushed the government to try to create a national energy policy.',
      body: String.raw`### From accident to law
| Problem | Response |
|---|---|
| **Pesticides:** Rachel Carson's *Silent Spring* (1962) | DDT banned for most uses (1972) |
| **Oil spill** in Santa Barbara and a **burning river** in Cleveland (1969) | First **Earth Day**, with about 20 million people (1970) |
| **Dirty air and water** | **EPA** and Clean Air Act (1970), Clean Water Act (1972) |
| **Toxic waste** under homes at **Love Canal** (1978) | A cleanup fund, **Superfund** (1980) |
| **Three Mile Island** nuclear accident (1979) | Tighter rules, and few new plants |

The laws passed with votes from **both parties**, and a Republican president, **Nixon**, created the EPA.

### Oil and the Middle East
The U.S. cared about the Middle East for three reasons: **oil**, **the Cold War** and support for **Israel**.

1. **October 1973:** Egypt and Syria attack Israel. The U.S. helps Israel.
2. Arab oil producers stop selling oil to the U.S. The price goes from about \$3 a barrel to nearly \$12.
3. Drivers wait in long lines for gas.
4. **1979:** a revolution in **Iran** cuts supply again.

### Trying to make an energy policy
- A national speed limit of 55 miles per hour (1974)
- An emergency store of oil (1975)
- A new **Department of Energy** (1977), under Carter
- Support for coal, nuclear, solar and wind power

Carter asked Americans to use less. Many didn't want to. The country still imported a great deal of oil in 1980, so this is a story of **attempts**, not success.

### Compare with the Progressive Era
| | Early 1900s | 1960s and 1970s |
|---|---|---|
| **Main worry** | Wasting forests and wild land | Pollution and health |
| **Who acted** | Experts and presidents | A mass movement |
| **Method** | Parks and forests | Rules for factories, cars and cities |`,
      blocks: [
        timeline('Environment and energy in order',
          [1962, 'Rachel Carson publishes Silent Spring.'],
          [1970, 'Millions join the first Earth Day, and the EPA begins.'],
          [1973, 'Arab oil producers stop selling to the U.S.'],
          [1977, 'Congress creates the Department of Energy.'],
          [1979, 'A nuclear plant has an accident at Three Mile Island.']),
        sort('Progressive Era or 1970s?', ['Progressive Era', '1970s'],
          ['A federal agency sets limits on smoke from factories.', '1970s', 'The EPA began in 1970.'],
          ['Theodore Roosevelt protects forests from waste.', 'Progressive Era', 'He was president from 1901 to 1909.'],
          ['Families learn that their homes stand on toxic waste.', '1970s', 'This is Love Canal.'],
          ['Muir and Pinchot argue over Hetch Hetchy.', 'Progressive Era', 'Congress allowed the dam in 1913.'],
          ['Twenty million people join Earth Day.', '1970s', 'It was a mass movement in 1970.']),
      ],
      precheck: ask('Why did Arab countries stop selling oil to the U.S. in 1973?',
        ['The U.S. had helped Israel in a war', 'Egypt and Syria had attacked Israel in October.'],
        ['The U.S. had too much oil', 'It depended on imports.'],
        ['The EPA had banned oil', 'It had not.'],
        ['The Soviet Union had invaded Iran', 'It hadn’t. It invaded Afghanistan in 1979.']),
      checkpoints: [
        ask('How did the environmental movement of the 1970s differ from that of the Progressive Era?',
          ['It was a mass movement focused on pollution and health', 'The earlier one focused on land and resources.'],
          ['It wanted to protect forests only', 'It was much wider.'],
          ['It asked for no government action', 'It won many federal laws.'],
          ['It was led only by presidents', 'Millions of ordinary people took part.']),
        ask('The oil crises of the 1970s led directly to',
          ['attempts at a national energy policy', 'The Department of Energy is an example.'],
          ['the Marshall Plan', 'It was in 1948.'],
          ['the creation of NATO', 'It was in 1949.'],
          ['the end of oil imports', 'The U.S. kept importing oil.']),
      ],
      revisit:
        'Silent Spring, Santa Barbara, the Cleveland river, Love Canal, Three Mile Island. Earth Day and the EPA (1970), Clean Air and Clean Water Acts. Oil crises of 1973 (Israel) and 1979 (Iran), so a Department of Energy (1977). Compare Muir and Pinchot.',
    },
    {
      id: '8.14',
      ced: 'KC-8.2.III.C, KC-8.2.III.E, KC-8.2.III.F, KC-8.3.II.C',
      title: 'Society in Transition',
      minutes: 9,
      summary:
        'In the 1970s, Watergate, Vietnam and a weak economy destroyed trust in government. Conservatives gained strength, with help from evangelical Christians. The two sides fought over race, family and rights.',
      body: String.raw`### Trust falls
In 1964 about **77%** of Americans trusted the federal government to do what is right most of the time. In 1974 it was **36%**.

| Kind of problem | Example |
|---|---|
| **Political scandal** | **Watergate:** Nixon's campaign paid burglars, and he hid it. He resigned in August 1974 |
| **Economic trouble** | **Stagflation:** high prices **and** high unemployment together |
| **Foreign crisis** | Saigon falls (1975). Iranians hold 52 Americans **hostage** for 444 days (1979–81) |

Normally prices rise slowly when many people are out of work. In the 1970s, inflation and unemployment were both high, and the usual tools could fix only one at a time.

### Conservatives grow stronger
Conservatives wanted a **smaller federal government**, lower taxes, traditional values and a **stronger stand** against communism.

- **1964:** **Barry Goldwater** loses badly to Johnson, but his campaign trains a new generation.
- **1968:** Nixon wins with promises of "law and order," and he appeals to white southerners who were angry about civil rights.
- **1978:** California voters cut their property taxes with **Proposition 13**.

### The religious right
**Evangelical** churches grew quickly. They stress being "born again" and the authority of the Bible. For years many had stayed out of politics. Decisions on school prayer and abortion changed that. **Jerry Falwell** founded the **Moral Majority** in 1979.

### Clashes of the 1970s
| Issue | Liberal view | Conservative view |
|---|---|---|
| **Busing** students to integrate schools | It is needed for equality | It takes away local control |
| **Affirmative action** | It repairs past discrimination | It is unfair to individuals |
| **Abortion** | It is a woman's right | It takes a life |
| **ERA** | It guarantees equality | It harms the family |

In ***Bakke*** (1978), the Supreme Court split the difference. Colleges could consider race, but they could not set aside a fixed number of places.`,
      blocks: [
        sim('stagflation-lab'),
        sort('Why did trust fall?', ['Political scandal', 'Economic trouble', 'Foreign crisis'],
          ['Nixon’s own tapes show that he hid a crime.', 'Political scandal', 'This is Watergate.'],
          ['Prices and unemployment rise at the same time.', 'Economic trouble', 'This is stagflation.'],
          ['Iranian students take over the American embassy.', 'Foreign crisis', 'It began in November 1979.'],
          ['North Vietnam captures Saigon.', 'Foreign crisis', 'This was in 1975.'],
          ['Inflation passes 13% in 1980.', 'Economic trouble', 'It was the highest rate since the 1940s.'],
          ['President Ford pardons Nixon.', 'Political scandal', 'Many people thought that it was unfair.']),
      ],
      precheck: ask('What is stagflation?',
        ['High inflation and high unemployment at the same time', 'It was the main economic problem of the 1970s.'],
        ['Falling prices and full employment', 'It is nearly the opposite.'],
        ['A rise in births', 'That is a baby boom.'],
        ['A tax on imports', 'That is a tariff.']),
      checkpoints: [
        ask('Which pair best explains the fall in trust in government between 1964 and 1974?',
          ['The Vietnam War and Watergate', 'In both, leaders had misled the public.'],
          ['The Marshall Plan and NATO', 'They were early in the Cold War and had wide support.'],
          ['The GI Bill and the baby boom', 'They belong to the good years after 1945.'],
          ['Medicare and Head Start', 'These programs came when trust was high.']),
        ask('What brought many evangelical Christians into politics in the 1970s?',
          ['Court decisions on school prayer and abortion, and changing family roles', 'They saw a moral decline.'],
          ['Support for the counterculture', 'They opposed it.'],
          ['A wish to end the Cold War by giving in to the Soviets', 'Most wanted a strong stand.'],
          ['Support for the Equal Rights Amendment', 'Most opposed it.']),
      ],
      revisit:
        'Trust: 77% in 1964, 36% in 1974. Vietnam, Watergate, stagflation, the Iran hostage crisis. Conservatives: Goldwater 1964, Nixon 1968, Proposition 13. Evangelicals and the Moral Majority (1979). Clashes: busing, affirmative action (Bakke), abortion, ERA.',
    },
    {
      id: '8.15',
      ced: 'KC-8.1, KC-8.2, KC-8.3',
      title: 'Continuity and Change in Period 8',
      minutes: 7,
      summary:
        'Decide how far the years from 1945 to 1980 changed American identity. A strong answer names a change, names something that stayed the same, and weighs them.',
      body: String.raw`### What changed, and what didn't
| Topic | Change | Continuity |
|---|---|---|
| **Foreign policy** | Permanent alliances and a huge peacetime army | A belief that America should spread its values |
| **Race** | Legal segregation ends, and millions can vote | Gaps in wealth, housing and schools |
| **Women** | New rights at work and in school | Lower pay, and most of the housework |
| **Role of government** | Medicare, civil rights laws, the EPA | The old argument about how much it should do |
| **Immigration** | More people from Asia and Latin America | Newcomers still come for work and family |

### Three ways to show complexity
- **More than one side:** liberalism was attacked from the left and from the right.
- **Across periods:** compare the civil rights laws with Reconstruction, or the Great Society with the New Deal.
- **Limits of the evidence:** a law shows what was promised. School or voting numbers show what happened.

${steps({
  title: 'Plan an essay: How far did the civil rights movement change American society from 1945 to 1980?',
  steps: [
    { title: 'Context', body: 'After Reconstruction, southern states had segregated public life and taken away the vote, and the federal government had allowed it.' },
    { title: 'Thesis', body: 'The movement ended legal segregation and gave other groups a model for change, but it did less about economic inequality.' },
    { title: 'Evidence of change', body: 'The Civil Rights Act opened public places and jobs. In Mississippi, registration of Black adults rose from about 7% to 60% within three years of the Voting Rights Act.' },
    { title: 'Evidence of continuity', body: 'Redlining had shut families out of owning homes, and cities such as Watts still had high unemployment and conflict with the police.' },
    { title: 'Complexity', body: 'The movement’s success helped to cause a conservative reaction, and so it changed politics in two directions.' },
  ],
  answer: 'The thesis answers “how far,” gives a change and a limit, and can be argued with. The evidence uses laws and numbers, not only laws.',
})}`,
      blocks: [
        sort('Change or continuity, 1945 to 1980?', ['Change', 'Continuity'],
          ['The U.S. belongs to a permanent alliance with Europe.', 'Change', 'It had avoided this before NATO.'],
          ['Americans argue about how large the federal government should be.', 'Continuity', 'The argument is as old as the country.'],
          ['Hotels can’t refuse guests because of race.', 'Change', 'This followed the act of 1964.'],
          ['Black families own much less wealth than white families.', 'Continuity', 'Laws didn’t close this gap.'],
          ['Most new immigrants come from Latin America and Asia.', 'Change', 'This followed the act of 1965.'],
          ['Women earn less than men on average.', 'Continuity', 'New laws did not end the gap.']),
        timeline('Period 8 in seven steps',
          [1947, 'The Truman Doctrine begins containment.'],
          [1954, 'Brown v. Board rules against segregated schools.'],
          [1962, 'The Cuban Missile Crisis brings the world close to nuclear war.'],
          [1965, 'Congress passes the Voting Rights Act.'],
          [1968, 'The Tet Offensive turns opinion against the war.'],
          [1974, 'Nixon resigns after Watergate.'],
          [1979, 'Iranians take Americans hostage in Tehran.']),
      ],
      precheck: ask('Which sentence shows both change and continuity?',
        ['Segregation became illegal, but large gaps in wealth remained', 'It names one thing that changed and one that didn’t.'],
        ['The Civil Rights Act passed in 1964', 'It is one fact.'],
        ['Many people protested', 'It is too general.'],
        ['Everything changed after 1945', 'It leaves out continuity, and it isn’t true.']),
      checkpoints: [
        ask('Which claim is best supported by the evidence from Period 8?',
          ['The federal government’s role in protecting rights grew, and so did opposition to it', 'The laws of the 1960s and the conservative reaction both support it.'],
          ['The federal government did less in 1980 than in 1945', 'Its programs grew.'],
          ['Americans agreed on social issues by 1980', 'They were deeply divided.'],
          ['The Cold War had no effect at home', 'It shaped fear, spending and protest.']),
        ask('An essay argues that the Great Society was “a second New Deal.” Which evidence best qualifies this claim?',
          ['The Great Society took on racial discrimination, which the New Deal mostly left alone', 'It shows an important difference.'],
          ['Both created federal programs', 'It supports the claim.'],
          ['Social Security and Medicare both help older people', 'It supports the claim.'],
          ['Johnson admired Franklin Roosevelt', 'It supports the claim.']),
      ],
      revisit:
        'Weigh change (alliances, end of legal segregation, new immigration) against continuity (wealth gaps, the debate over government). Show complexity: attacks from both sides, links to Reconstruction and the New Deal, promises compared with results.',
    },
  ],
};

export default pack;
