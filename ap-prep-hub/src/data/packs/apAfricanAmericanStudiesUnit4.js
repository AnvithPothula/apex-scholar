/**
 * AP African American Studies Unit 4: Movements and Debates — study pack.
 *
 * Written against the AP African American Studies CED effective Fall 2024 (topics 4.1–4.21). The textbook map has only a
 * loose U.S. history match, so this is written from the CED. Sims are original to Apex: voting-rights-lab uses the U.S.
 * Commission on Civil Rights report "Political Participation" (1968), home-wealth-lab uses Census median home values with
 * two made-up families. Quotations are from public-domain government texts (the Brown opinion and the 1938 FHA manual) and
 * were checked against them. Copyrighted speeches, poems, songs and art are described, not quoted.
 * Where the CED differs from the record, the text says so: the Tuskegee study began in 1932 (CDC), and Crenshaw's article
 * on intersectionality came out in 1989.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-african-american-studies/unit-4',
  subject: 'AP African American Studies',
  unit: 'Unit 4: Movements and Debates',
  examWeight: '20–25% of the exam',
  intro:
    'From the 1930s to today: how Black people fought for freedom, and how they disagreed about the best way. It covers Négritude, the Second World War, ' +
    'the Civil Rights movement, Black Power, Black feminism, and Black life in politics, music, sports and science.',
  sections: [
    {
      id: '4.1', ced: '4.1.A–B', title: 'Négritude and Negrismo', minutes: 6,
      summary: 'Négritude (in French) and Negrismo (in Spanish) were movements of the 1930s to 1950s that celebrated African heritage. Their writers rejected the claim that colonialism civilized people.',
      body: R`### Two movements, one idea
| | Négritude | Negrismo |
|---|---|---|
| **Language** | French | Spanish |
| **Place** | Paris, Caribbean, Africa | Cuba and the Spanish Caribbean |
| **Focus** | Protest against colonialism and assimilation | African roots of Latin American music, folklore and art |
| **Name to know** | **Aimé Césaire** (Martinique) | **Wifredo Lam**, Nicolás Guillén (Cuba) |

Both were influenced by the **New Negro movement** in the United States (Unit 3). **Langston Hughes** connected all three. He translated works between English, French and Spanish.

The three movements shared **cultural pride** and the goal of **political liberation**. They did not always see Blackness, or Africa, in the same way.

### Why they attacked colonialism
European powers said that they "civilized" their colonies. In *Discourse on Colonialism*, Césaire turned this around. He argued that colonialism rested on racist ideas, violence and forced labor, and that it made the **colonizers** brutal.

African Americans saw the link to their own fight. **Jessie Redmon Fauset**, an editor of *The Crisis*, condemned racism and colonialism together.

### Two works of art
- ***Les Fétiches*** (**Loïs Mailou Jones**, 1938): five overlapping African masks and a red figure on a dark background. She painted it in **Paris**. It shows strength and protection in African heritage.
- ***The Jungle*** (**Wifredo Lam**, 1943): figures with mask-like faces stand in a **sugarcane** field. It points to slavery and colonialism in Cuba.`,
      blocks: [sort('Which movement does it fit best?', ['Négritude', 'Negrismo', 'Both'],
        ['It began with French-speaking writers', 'Négritude', 'Many of them met in Paris.'],
        ['It grew in the Spanish-speaking Caribbean', 'Negrismo', 'Cuba was a center.'],
        ['It was influenced by the New Negro movement', 'Both', 'Ideas moved between the United States, Paris and Cuba.'],
        ['Wifredo Lam painted The Jungle', 'Negrismo', 'Lam was an Afro-Cuban artist.'],
        ['Aimé Césaire wrote against colonialism', 'Négritude', 'He came from Martinique, a French colony.'],
        ['It celebrated African heritage', 'Both', 'This is what the movements share.'])],
      precheck: ask('What did the Négritude movement protest?',
        ['Colonialism and pressure to adopt European culture', 'Its writers affirmed African heritage instead.'],
        ['The Great Migration', 'This was a movement of people in the United States.'],
        ['Jazz in Paris clubs', 'Many people in the movement loved jazz.'],
        ['The use of French in poems', 'Its writers wrote in French.']),
      checkpoints: [
        ask('Which claim would Aimé Césaire reject?',
          ['Colonialism brought civilization to the colonies', 'He argued that it brought violence and exploitation.'],
          ['Racist ideas supported colonial rule', 'This is his own argument.'],
          ['African heritage has value', 'This is central to Négritude.'],
          ['Forced labor was part of colonialism', 'He said so himself.']),
        ask('Why does Wifredo Lam set The Jungle in a sugarcane field?',
          ['To connect the figures to slavery and colonialism in Cuba', 'Sugar was the crop that enslaved Africans were forced to grow there.'],
          ['To show a farm in Paris', 'Sugarcane doesn’t grow there.'],
          ['To advertise Cuban sugar', 'The painting is a critique.'],
          ['To show the Great Migration', 'This took place in the United States.'])],
      revisit: 'Négritude: French, Césaire, against colonialism and assimilation. Negrismo: Spanish, Cuba, Lam and Guillén. Both grew with the New Negro movement, and Hughes linked them. They shared pride and liberation but didn’t agree on everything.',
    },
    {
      id: '4.2', ced: '4.2.A–C', title: 'Anticolonialism and Black Political Thought', minutes: 6,
      summary: 'The Black Freedom movement (mid-1940s to 1970s) reached beyond the United States. African Americans visited newly independent African countries, and each side drew attention to the other’s struggle.',
      body: R`### The Black Freedom movement
This name covers the **mid-1940s to the 1970s**. It has two parts:

1. The **Civil Rights movement**, which ended Jim Crow laws
2. The **Black Power movement**, which raised Black consciousness and pride

### Ghana, 1957
**Ghana** won its independence from Britain in **1957**. Its leader, **Kwame Nkrumah**, had studied in the United States. Visitors included:
- **Martin Luther King Jr.** and **Malcolm X**
- the writer **Maya Angelou**
- the lawyer **Pauli Murray**
- the historian **W.E.B. Du Bois**

Many supported **pan-Africanism**, the unity of all people of African descent.

### Two more examples
- **1960, Cuba:** The boxer **Joe Louis** traveled there with a mostly Black group. The plan was to promote Cuba as a vacation spot **without Jim Crow**.
- **1963, Accra:** Maya Angelou, Julian Mayfield and others brought a petition to the US Embassy in Ghana. It supported the **March on Washington** and an end to **apartheid** in South Africa.

### It worked in both directions
| Effect in Africa | Effect in the United States |
|---|---|
| More attention for **decolonization** | A **worldwide audience** for the freedom movement |

**1960** is called the **Year of Africa**. **17** African nations became independent.

This solidarity still exists. In 2019, Ghana invited people of African descent to a "Year of Return."`,
      blocks: [timeline('Freedom on two continents', [1945, 'The Second World War ends'], [1957, 'Ghana becomes independent'], [1960, '17 African nations become independent'], [1963, 'Americans in Ghana support the March on Washington'], [2019, 'Ghana holds a Year of Return'])],
      precheck: ask('Why did many African American leaders travel to Ghana after 1957?',
        ['To show solidarity with a newly independent African nation', 'Ghana’s independence inspired them.'],
        ['To fight in a war there', 'Ghana became independent through politics.'],
        ['To buy land for cotton', 'This wasn’t the reason for the visits.'],
        ['To take part in the Olympic Games', 'The visits were political and cultural.']),
      checkpoints: [
        ask('What does the 1963 petition in Accra show about the Black Freedom movement?',
          ['It linked civil rights in the United States with freedom struggles in Africa', 'The petition named both the March on Washington and apartheid.'],
          ['It was limited to the American South', 'These activists were in West Africa.'],
          ['It ignored colonialism', 'It connected the two issues.'],
          ['It opposed the March on Washington', 'It supported the march.']),
        ask('What is the best description of pan-Africanism?',
          ['Political and cultural unity of all people of African descent', 'Du Bois and Garvey both supported forms of it.'],
          ['Rule of Africa by European powers', 'This is colonialism.'],
          ['Tourism between Cuba and the United States', 'This was one trip in 1960.'],
          ['Integration of public schools', 'This was a goal of the Civil Rights movement.'])],
      revisit: 'Black Freedom movement = Civil Rights + Black Power, mid-1940s to 1970s. Ghana, 1957: King, Malcolm X, Angelou, Murray, Du Bois. Joe Louis in Cuba, 1960. Year of Africa, 1960: 17 nations. Solidarity helped both sides.',
    },
    {
      id: '4.3', ced: '4.3.A–C', title: 'The Double V Campaign and the G.I. Bill', minutes: 6,
      summary: 'Black Americans served in a segregated military and called for a double victory: over fascism abroad and Jim Crow at home. After the war, the G.I. Bill promised equal benefits, but local offices often gave them to white veterans.',
      body: R`### Service in a segregated military
The armed forces were still **segregated**. Even so, over **2 million** African Americans registered or enlisted, and they served in every branch.

- **Tuskegee Airmen:** the first African American military pilots. They fought in Europe and North Africa and were called the "Red Tails."
- **6888th Central Postal Directory Battalion:** over **800 women** in England, led by Major **Charity Adams**. They cleared a huge backlog of mail for the troops.

### Double V
In **1942**, **James G. Thompson** wrote a letter to the *Pittsburgh Courier*, a Black newspaper. Why should he risk his life for a country that treated him as half a citizen? He called for **two victories**:

1. over **fascism** abroad
2. over **Jim Crow** at home

### The G.I. Bill of 1944
It gave veterans money for **college**, cheap **home loans**, and **business** loans. On paper it was **race-neutral**, and **1.2 million** Black veterans could apply.

| On paper | In practice |
|---|---|
| A federal law for all veterans | **Local** offices handed out the money |
| No mention of race | Jim Crow rules decided who got it |
| Equal help | White veterans got much more |

This is a pattern worth knowing: a law can be neutral in its **words** and unequal in its **results**. Look at who carries it out.`,
      blocks: [],
      precheck: ask('What were the two victories of the Double V Campaign?',
        ['Over fascism abroad and over Jim Crow at home', 'The campaign linked the war to civil rights.'],
        ['Over Germany and over Japan', 'The second victory was inside the United States.'],
        ['In the Army and in the Navy', 'The aim was wider than military service.'],
        ['In sports and in music', 'The campaign was about the war and citizenship.']),
      checkpoints: [
        ask('The G.I. Bill didn’t mention race. Why did Black veterans get less?',
          ['Local offices ran the program and discriminated', 'Jim Crow practices decided who got loans and places.'],
          ['Black veterans were not allowed to apply by federal law', 'The law was race-neutral on paper.'],
          ['The program ended in 1945', 'It ran for years after the war.'],
          ['Only pilots could apply', 'It was open to all veterans.']),
        ask('Which argument did James G. Thompson’s letter make?',
          ['A country that fights fascism should also end racism at home', 'This idea became Double V.'],
          ['Black Americans should refuse to serve', 'He asked for a fight on both fronts.'],
          ['Segregation made the army stronger', 'He criticized unequal treatment.'],
          ['The war had nothing to do with civil rights', 'He connected the two.'])],
      revisit: 'Over 2 million registered or enlisted in a segregated military. Tuskegee Airmen, 6888th Battalion. Double V: Thompson, Pittsburgh Courier, 1942. G.I. Bill, 1944: race-neutral on paper, unequal in practice because it was run locally.',
    },
    {
      id: '4.4', ced: '4.4.A–C', title: 'Segregation and Brown v. Board', minutes: 7,
      summary: 'In Brown v. Board of Education (1954), the Supreme Court ruled that segregated public schools violate the equal protection clause. Many places resisted, and schools stayed segregated in practice.',
      body: R`### Why a movement was needed
Black Americans in the **North and South** faced segregation in schools, housing, transport and voting. The rights were already in the **Reconstruction Amendments**. The movement wanted the federal government to **enforce** them.

### Brown v. Board of Education (1954)
The Court decided **five** cases about school segregation together, under the name ***Brown***.

| Question | Answer |
|---|---|
| **What did it overturn?** | "Separate but equal" from *Plessy v. Ferguson* (1896) |
| **Which clause?** | **Equal protection**, 14th Amendment |
| **What evidence?** | The **doll test** by **Mamie and Kenneth Clark** |

In the doll test, children chose between a Black doll and a white doll. Many Black children preferred the white one. The Clarks concluded that segregation harms children's **self-esteem**.

The Court wrote: "Separate educational facilities are inherently unequal." **Inherently** is the key word. Even with equal buildings and books, the separation itself does harm.

### Resistance
| Who | What they did |
|---|---|
| **States** | Cut money for integrated schools |
| **White families** | Moved to suburbs and private schools |
| **Police and officials** | Blocked Black students |
| **Some districts** | Closed their schools completely |

Many Black **teachers** lost their jobs when Black schools closed.

In **1957**, nine Black students, the **Little Rock Nine**, integrated Central High School in Arkansas. The governor used the National Guard to keep them out. The president then sent soldiers to protect them.

### Two kinds of segregation
- **De jure:** by law. *Brown* ended this in public schools.
- **De facto:** in fact, for example because of where people live. It **continued after Brown**, and some schools are still segregated today.`,
      blocks: [sort('De jure or de facto segregation?', ['De jure', 'De facto'],
        ['A state law orders separate schools', 'De jure', 'It is written in the law.'],
        ['A school is almost all white because of who can live nearby', 'De facto', 'No law about schools orders it, but it is a fact.'],
        ['A city rule assigns separate seats on buses', 'De jure', 'A rule by the city is law.'],
        ['White families move away after a school integrates', 'De facto', 'Private choices separate the students again.'],
        ['Louisiana requires separate railroad cars in the 1890s', 'De jure', 'Plessy v. Ferguson was about this law.'])],
      precheck: ask('On which part of the Constitution did the Court base Brown?',
        ['The equal protection clause of the Fourteenth Amendment', 'Segregated schools denied children equal protection.'],
        ['The First Amendment', 'It protects speech and religion.'],
        ['The Fifteenth Amendment', 'It protects voting.'],
        ['The Second Amendment', 'It is about arms.']),
      checkpoints: [
        ask('Why did the Court cite the doll test?',
          ['It suggested that segregation damages children’s view of themselves', 'This supported the claim that separate can’t be equal.'],
          ['It showed that Black schools had fewer dolls', 'The study wasn’t about supplies.'],
          ['It proved that children don’t notice race', 'The children noticed it clearly.'],
          ['It measured reading skills', 'It was about self-esteem.']),
        ask('Why were many schools still segregated years after 1954?',
          ['Officials resisted, and white families moved away or used private schools', 'De facto segregation replaced the laws.'],
          ['The Court changed its mind in 1955', 'The ruling stood.'],
          ['The ruling applied only to colleges', 'It was about public schools for children.'],
          ['No Black students tried to enroll', 'Students such as the Little Rock Nine did, at great risk.'])],
      revisit: 'Brown, 1954: segregated public schools violate equal protection, and Plessy’s “separate but equal” falls. Evidence: the Clarks’ doll test. Resistance: funding cuts, white flight, closed schools. Little Rock Nine, 1957. De facto segregation continued.',
    },
    {
      id: '4.5', ced: '4.5.A', title: 'Redlining and Housing Discrimination', minutes: 9,
      summary: 'Redlining kept mortgages from Black neighborhoods by calling them hazardous. Because a home is the main way that families save and pass on money, the effects lasted for generations.',
      body: R`### How it worked
**Redlining** means that lenders refuse mortgages in certain areas because of the people who live there. In the 1930s, a federal agency, the **Home Owners' Loan Corporation**, made maps of cities. Black neighborhoods were usually marked **red**, for "hazardous."

The **Federal Housing Administration** insured home loans. Its *Underwriting Manual* (**1938**) told lenders to protect segregation:

> "If a neighborhood is to retain stability it is necessary that properties shall continue to be occupied by the same social and racial classes."

So segregation in housing was not only private prejudice. It was **government policy**.

Families who did move into well-off white areas sometimes met **mob violence**. Lorraine Hansberry's play *A Raisin in the Sun* (**1959**) shows it on a smaller scale. A Black family in Chicago buys a house in a white neighborhood, and a neighbor offers them money to stay away.

The NAACP fought for years for the **Fair Housing Act**, passed in **1968**.

### Long-term effects
1. **Wealth:** Without a house, there was less to pass on to children.
2. **Services:** Redlined areas got less public transport, clean air and water, green space, healthy food and healthcare.
3. **Health:** These gaps made people sicker.

Communities answered with their own solutions, such as **jitneys** (small shared buses) and Black-owned bus companies.

### Try it
Set the date when Family B can finally buy a home. Then move the year to 2000.`,
      blocks: [sim('home-wealth-lab')],
      precheck: ask('What is redlining?',
        ['Refusing mortgages in an area because of who lives there', 'The areas were marked as hazardous.'],
        ['Drawing borders between states', 'It is about lending.'],
        ['Charging everyone the same price for a house', 'It treated people differently.'],
        ['A law against segregation in housing', 'The Fair Housing Act of 1968 was that law.']),
      checkpoints: [
        ask('How did redlining affect wealth in later generations?',
          ['Families without homes had less to pass on to their children', 'Home values rose for decades, and only owners gained.'],
          ['It had no effect after 1968', 'The lost wealth didn’t come back.'],
          ['It helped renters save more', 'Rent builds no ownership.'],
          ['It affected only bank employees', 'It shaped whole neighborhoods.']),
        ask('What does the 1938 FHA manual show?',
          ['The federal government supported housing segregation', 'It told lenders that racial change makes an area less stable.'],
          ['Segregation came only from private neighbors', 'This manual was a government document.'],
          ['The government wanted mixed neighborhoods', 'It wanted the same social and racial classes to stay.'],
          ['Black families preferred to rent', 'It says nothing about that.'])],
      revisit: 'Redlining: no mortgages in areas marked hazardous. FHA manual, 1938: segregation as government policy. A Raisin in the Sun, 1959. Fair Housing Act, 1968. Effects: less generational wealth, worse services, worse health.',
    },
    {
      id: '4.6a', ced: '4.6.A', title: 'The Big Four Civil Rights Organizations', minutes: 6,
      summary: 'The NAACP, CORE, SCLC and SNCC shared nonviolent, direct and racially inclusive protest. Each had its own strength: courts, sit-ins and rides, churches, or students.',
      body: R`### The Big Four
| Group | Started | Known for |
|---|---|---|
| **NAACP** | 1909 | **Lawsuits**, such as *Brown* |
| **CORE** | 1942 | Sit-ins and the **Freedom Rides** (1961) |
| **SCLC** | 1957 | **Churches**; King was its first president |
| **SNCC** | 1960 | **Students** and local organizing |

The full names:
- **NAACP:** National Association for the Advancement of Colored People
- **CORE:** Congress of Racial Equality
- **SCLC:** Southern Christian Leadership Conference
- **SNCC:** Student Nonviolent Coordinating Committee (say "snick")

**Ella Baker** helped the students found SNCC after the **Greensboro sit-ins**.

### Shared methods
**Nonviolent direct action** means that you break or challenge an unjust rule in public, without violence. The groups used:
- marches
- sit-ins
- lawsuits
- economic **boycotts**, such as the **Montgomery Bus Boycott** (1955)
- newspapers and **television**

Protesters were often attacked. Sometimes people then defended themselves.

### Why nonviolence?
In "Nonviolence and Racial Justice" (1957), **King** explained that the aim is to defeat **injustice**, not people. He drew on **Christianity** and on **Gandhi** in India.

### Not everybody agreed on the pace
At the March on Washington, SNCC's **John Lewis** gave a sharper speech. He stressed that people needed protection from violence **now**. The groups shared a goal, but they argued about speed and trust in the government.`,
      blocks: [sort('Which organization is it?', ['NAACP', 'CORE', 'SCLC', 'SNCC'],
        ['It fought segregation in court', 'NAACP', 'Its lawyers won Brown.'],
        ['It grew out of student sit-ins in 1960', 'SNCC', 'Ella Baker helped the students.'],
        ['Martin Luther King Jr. was its first president', 'SCLC', 'It worked through Black churches.'],
        ['Black and white students in Chicago started it in 1942', 'CORE', 'It later ran the Freedom Rides.'],
        ['It is the oldest of the four', 'NAACP', 'It dates from 1909.'],
        ['It helped lead the Selma march of 1965', 'SCLC', 'The march was for voting rights.'])],
      precheck: ask('Which method did the Big Four share?',
        ['Nonviolent direct action', 'They used marches, sit-ins, boycotts and lawsuits.'],
        ['Armed revolution', 'They were committed to nonviolence.'],
        ['A return to Africa', 'This was linked to Garvey.'],
        ['Silence until laws changed', 'They acted in public.']),
      checkpoints: [
        ask('Why was SNCC different from the SCLC?',
          ['It was led by students and focused on local organizing', 'The SCLC worked mainly through churches and ministers.'],
          ['It opposed voting rights', 'It registered voters.'],
          ['It was founded before the NAACP', 'It was founded in 1960, and the NAACP in 1909.'],
          ['It worked only in court', 'This describes the NAACP better.']),
        ask('Which two influences did King name for nonviolence?',
          ['Christianity and Gandhi', 'He joined the teaching of love with Gandhi’s methods.'],
          ['Garvey and Booker T. Washington', 'They stood for other strategies.'],
          ['Communism and the labor movement', 'These weren’t his sources in this essay.'],
          ['The Nation of Islam and Malcolm X', 'They criticized his approach.'])],
      revisit: 'NAACP 1909, courts. CORE 1942, Freedom Rides. SCLC 1957, churches and King. SNCC 1960, students and Ella Baker. Shared method: nonviolent, direct, racially inclusive protest. King drew on Christianity and Gandhi. Lewis pressed for more speed.',
    },
    {
      id: '4.6b', ced: '4.6.B–C', title: 'Campaigns That Changed the Law', minutes: 9,
      summary: 'Birmingham, the March on Washington and Freedom Summer showed injustice to the whole country. They led to the Civil Rights Act of 1964 and the Voting Rights Act of 1965.',
      body: R`### Three campaigns
| Campaign | What happened | Why it mattered |
|---|---|---|
| **Birmingham Children's Crusade**, 1963 | Police attacked young marchers | Television showed it to the **world** |
| **March on Washington**, 1963 | Over **250,000** people; "I Have a Dream" | It joined **jobs** and freedom |
| **Freedom Summer**, Mississippi, 1964 | Voter registration and **41 Freedom Schools** | It exposed violence against voters |

**Why children in Birmingham?** Adults could lose their **jobs or homes** for protesting. Children couldn't.

**A. Philip Randolph** and **Bayard Rustin** organized the March on Washington. Its full name was the March on Washington **for Jobs and Freedom**. Rustin was openly gay, and some leaders wanted to hide his role for this reason.

During Freedom Summer, three young activists, one Black and two Jewish, were murdered. This strengthened the movement and the new **Mississippi Freedom Democratic Party**.

### Two laws
| Law | What it did |
|---|---|
| **Civil Rights Act, 1964** | Ended legal segregation; banned discrimination by race, color and religion |
| **Voting Rights Act, 1965** | Banned barriers such as literacy tests |

### Cause and effect
${steps({ title: 'How did nonviolent protest lead to federal laws? Build a claim with evidence.', steps: [
        { title: 'Claim with a reason', body: 'Nonviolent campaigns led to federal laws because they made violence against peaceful people visible to the whole country.' },
        { title: 'Evidence 1', body: 'In Birmingham in 1963, television showed police attacking children. Many viewers were shocked.' },
        { title: 'Evidence 2', body: 'In Mississippi in 1964, the murder of three activists showed what people risked in order to vote.' },
        { title: 'Tie it together', body: 'The Civil Rights Act came in 1964, and the Voting Rights Act in 1965. Pressure from the public helped Congress to act.' }],
        answer: 'Visible, peaceful protest turned a local injustice into a national demand.' })}

### Read the data
In the simulation, compare the states before and after the Voting Rights Act.`,
      blocks: [sim('voting-rights-lab'),
        timeline('From Montgomery to the vote', [1955, 'The Montgomery Bus Boycott begins'], [1957, 'The Little Rock Nine integrate Central High School'], [1960, 'Students sit in at a lunch counter in Greensboro'], [1963, 'The March on Washington'], [1964, 'The Civil Rights Act and Freedom Summer'], [1965, 'The Voting Rights Act'])],
      precheck: ask('What did the Voting Rights Act of 1965 do?',
        ['It outlawed discriminatory barriers to voting', 'Literacy tests are the best-known example.'],
        ['It gave women the vote', 'This was the Nineteenth Amendment.'],
        ['It ended segregation in the army', 'This wasn’t its subject.'],
        ['It created the NAACP', 'This group dates from 1909.']),
      checkpoints: [
        ask('Why did leaders include children in the Birmingham protests?',
          ['Children couldn’t lose jobs or homes as punishment', 'Adults faced these penalties.'],
          ['Adults had no interest in the protests', 'Many adults took part in the movement.'],
          ['Police had promised not to act against anyone', 'Police attacked the marchers.'],
          ['Children could vote on the new law', 'They were too young to vote.']),
        ask('Black registration in Mississippi rose from 6.7 to 59.8 percent in about two years. What is the best conclusion?',
          ['Barriers, and not a lack of interest, had kept most people from registering', 'When the barriers fell, people registered in large numbers.'],
          ['Most Black residents had moved to Mississippi in 1966', 'Many people were leaving the state in these years.'],
          ['The gap to white registration had closed', 'White registration was 91.5 percent.'],
          ['The Voting Rights Act had little effect', 'A gain of 53 points is very large.'])],
      revisit: 'Birmingham Children’s Crusade and March on Washington, 1963. Freedom Summer, 1964: 41 Freedom Schools, three murders, MFDP. Civil Rights Act, 1964: segregation and discrimination. Voting Rights Act, 1965: Mississippi from 6.7 to 59.8 percent registered.',
    },
    {
      id: '4.7', ced: '4.7.A–B', title: 'Black Women’s Leadership and Organizing Beyond the South', minutes: 6,
      summary: 'Black women such as Ella Baker, Fannie Lou Hamer and Dorothy Height were central leaders, though they faced sexism inside the movement. Large protests also took place in Chicago and New York.',
      body: R`### Leaders
| Leader | What to know |
|---|---|
| **Ella Baker** | "Mother of the Civil Rights movement"; wanted **group-centered** leadership |
| **Fannie Lou Hamer** | Fought racism **and** sexism; voice of voters in Mississippi |
| **Dorothy Height** | Led the **National Council of Negro Women** for **40 years** |
| **Gloria Richardson** | Led a local movement in **Cambridge, Maryland** |

### Ella Baker's idea
Many groups depended on one famous man. Baker thought that ordinary people should lead **themselves**. She trusted young people and local groups. This is called **grassroots** organizing.

At SNCC's founding in **1960**, she argued that the sit-ins were about more than lunch. They were about full inclusion in **every part** of American life.

### Sexism in the movement
Women did much of the work, but men often got the titles and the microphone. In **1964**, women in SNCC wrote a **position paper** that compared the treatment of women in the movement with racial discrimination.

### Not only the South
- **Chicago, mid-1960s:** The **Coordinating Council of Community Organizations** protested school segregation. Later it worked on **jobs and housing**.
- **New York City, 1964:** **464,000 students**, almost half of the city's students, stayed home to protest segregated schools. The course calls it the largest **single-day** civil rights protest in US history.

The northern protests show that segregation wasn't only a southern problem. In the North it was usually **de facto** (4.4).`,
      blocks: [],
      precheck: ask('What kind of leadership did Ella Baker support?',
        ['Leadership by the group and by local people', 'She didn’t want movements to depend on one person.'],
        ['One strong national leader', 'She criticized this model.'],
        ['Leadership by elected officials only', 'She worked with ordinary people.'],
        ['Leadership by church ministers only', 'She encouraged students and local groups.']),
      checkpoints: [
        ask('What does the New York school boycott of 1964 show?',
          ['The fight against segregated schools also took place in the North', 'Almost half of the city’s students stayed home.'],
          ['Brown v. Board had solved the problem', 'Ten years later, schools were still segregated.'],
          ['Students in the North supported segregation', 'They protested against it.'],
          ['Protest was limited to colleges', 'These were public school students.']),
        ask('What did Ella Baker and Fannie Lou Hamer have in common?',
          ['Both said that the movement must fight sexism as well as racism', 'They built on a long tradition of Black women’s activism.'],
          ['Both led the Nation of Islam', 'Elijah Muhammad led it.'],
          ['Both opposed voter registration', 'Hamer risked her life for it.'],
          ['Both worked only in New York', 'Hamer worked in Mississippi.'])],
      revisit: 'Baker: grassroots, group-centered, SNCC. Hamer: Mississippi voters, racism and sexism. Height: National Council of Negro Women for 40 years. Chicago’s CCCO. New York school boycott, 1964: 464,000 students.',
    },
    {
      id: '4.8', ced: '4.8.A–B', title: 'The Arts, Music and Politics of Freedom', minutes: 6,
      summary: 'Poets and musicians brought the freedom struggle to audiences around the world. Freedom songs, many of them adapted from hymns and spirituals, gave protesters courage and unity.',
      body: R`### Art reaches the world
- **Nicolás Guillén** (Cuba) wrote the poem "Little Rock" (**1958**). It connects racism in the United States with racism in Latin America.
- **Charles Mingus**, a jazz bassist, wrote "Fables of Faubus" about **Orval Faubus**, the governor who blocked the Little Rock Nine. In **1959**, his record company **refused the lyrics**. In **1960**, he released it with words as "**Original Faubus Fables**." It uses **call and response** to mock segregation.
- **Josephine Baker** left the United States for France. She spoke about a country that praised democracy and kept segregation.

### Freedom songs
Most were **adapted** from older music:

| Source | Example of the change |
|---|---|
| **Hymns, spirituals, gospel** | New words about freedom |
| **Labor union songs** | New words about civil rights |

Black **churches** gave people a place to meet, sing and plan.

What the songs did:
1. They gave people **courage**.
2. They **unified** a crowd, because everyone sang.
3. They gave **direction** through their words.
4. They expressed **hope** for a fairer country.

**King** called "**We Shall Overcome**" the anthem of the movement. People sang it on marches, during arrests and in jail. In 1966, he gave a speech with the same title.

### Link to earlier units
Enslaved people used spirituals to resist and to share hope (Unit 2). Freedom songs **continue** this tradition. That is a good example of **continuity** for an essay.`,
      blocks: [],
      precheck: ask('Where did many freedom songs come from?',
        ['Older hymns, spirituals, gospel and union songs', 'People changed the words to fit the movement.'],
        ['Television advertisements', 'They came from churches and unions.'],
        ['Songs written by the government', 'They grew out of the movement itself.'],
        ['European operas', 'Their roots are in Black churches and labor unions.']),
      checkpoints: [
        ask('Why did Mingus release “Original Faubus Fables” in 1960?',
          ['His first record company hadn’t allowed the lyrics', 'The 1959 version had no words.'],
          ['He wanted to praise the governor', 'The song mocks Governor Faubus.'],
          ['The Little Rock Nine asked for an anthem', 'It is his own protest song.'],
          ['He wanted to sell spirituals', 'It is a jazz piece.']),
        ask('What do spirituals of the 1800s and freedom songs of the 1960s have in common?',
          ['Both used group singing to resist and to keep hope', 'This is a continuity across two centuries.'],
          ['Both were banned by the Civil Rights Act', 'The act was about segregation.'],
          ['Both were performed mainly by one star', 'Groups usually sang them.'],
          ['Both began in Paris', 'Both began in the United States.'])],
      revisit: 'Guillén linked racism in the US and Latin America. Mingus mocked Governor Faubus with call and response. Freedom songs came from hymns, spirituals, gospel and union songs. They gave courage, unity, direction and hope. “We Shall Overcome” was the anthem.',
    },
    {
      id: '4.9', ced: '4.9.A–B', title: 'The Nation of Islam and Black Power', minutes: 7,
      summary: 'In the mid-1960s, many people felt that integration and nonviolence weren’t enough. Malcolm X called for self-defense, dignity and Black-run institutions, and his ideas shaped Black Power.',
      body: R`### The Nation of Islam
- Founded in **Detroit** in **1930**
- Mixed basic **Islamic** practices with its own mythology and **Black nationalism**
- Led by **Elijah Muhammad** from **1934**, from Chicago
- Many members replaced their surname with **X**. It rejected the names of their families' enslavers.

### Malcolm X
**Malcolm X** was a Muslim minister in the Nation. He asked African Americans to:
1. build their **own** social, economic and political institutions, before integration
2. **vote**, and make politicians earn those votes
3. use the **Second Amendment** and defend themselves if the government would not protect them

In "**The Ballot or the Bullet**" (1964), he warned that people who are denied the vote will look for other ways to win freedom.

**His ideas changed.** Near the end of his life, he left the Nation, joined **orthodox Islam**, and took the name el-Hajj Malik el-Shabazz. He spoke of **human rights** and worked with Africans. He was murdered in **1965**.

### From civil rights to Black Power
| | Civil Rights movement | Black Power |
|---|---|---|
| **Goal** | Integration and equal rights | **Self-determination** |
| **Method** | Nonviolence | Self-defense; violence seen as a possible strategy |
| **Culture** | Equal citizenship | **Black pride** |

**Don't draw the line too hard.** Both wanted freedom and safety. Malcolm X supported voting. King also spoke about poverty and power. The two met only once, at the US Capitol in **1964**.`,
      blocks: [sort('Whose approach is it?', ['Civil Rights leaders', 'Black Power', 'Both'],
        ['Integration of public places is a main goal', 'Civil Rights leaders', 'Sit-ins and marches aimed at this.'],
        ['Self-defense is justified when the government gives no protection', 'Black Power', 'Malcolm X made this argument.'],
        ['Black people must be able to vote', 'Both', 'Malcolm X also told people to vote.'],
        ['Black communities should run their own institutions first', 'Black Power', 'This is self-determination.'],
        ['Protest must stay nonviolent', 'Civil Rights leaders', 'King saw it as a principle.'],
        ['Violence against Black people must end', 'Both', 'They disagreed about the method, not about this.'])],
      precheck: ask('Why did many members of the Nation of Islam use the letter X?',
        ['To reject the surnames of their families’ enslavers', 'The letter stood for a name that had been taken away.'],
        ['To show that they couldn’t write', 'It was a political symbol.'],
        ['To mark the tenth year of the group', 'It isn’t a number here.'],
        ['Because the law ordered it', 'It was their own choice.']),
      checkpoints: [
        ask('How did Malcolm X’s views change near the end of his life?',
          ['He left the Nation of Islam and spoke of human rights for Africans everywhere', 'He joined orthodox Islam and kept his Black nationalism.'],
          ['He became president of the SCLC', 'King led the SCLC.'],
          ['He gave up on politics', 'He became more active internationally.'],
          ['He called for a return to Jim Crow', 'He fought racism all his life.']),
        ask('Why did some activists turn to Black Power in the mid-1960s?',
          ['New laws and nonviolence hadn’t made their daily lives safe or fair', 'People still faced violence, poverty and little political power.'],
          ['The Voting Rights Act had been cancelled', 'It was passed in 1965.'],
          ['They wanted less pride in Black culture', 'Pride was at its center.'],
          ['The federal government asked them to', 'The government often worked against them.'])],
      revisit: 'Nation of Islam: Detroit, 1930, Elijah Muhammad, X. Malcolm X: own institutions, voting, self-defense, later orthodox Islam and human rights. Black Power: self-determination, pride, self-defense. The two movements shared goals and differed in method.',
    },
    {
      id: '4.10', ced: '4.10.A–B', title: 'The Black Arts Movement', minutes: 5,
      summary: 'From 1965 to 1975, Black artists used art as a political tool for liberation. The movement created Black magazines, publishers and theaters, and helped to start African American Studies.',
      body: R`### Art with a purpose
The **Black Arts movement (BAM)**, **1965–1975**, saw art as a **political tool** for Black liberation. Its artists, writers and musicians didn't agree on one style. They did agree that Black art is **distinct** in its inspiration, features and purpose.

### Compare it with the Harlem Renaissance
| | Harlem Renaissance | Black Arts movement |
|---|---|---|
| **When** | 1920s–1930s | 1965–1975 |
| **Political partner** | New Negro movement | **Black Power** |
| **Aim** | A new self-image | **Liberation** through art |

**Same:** pride, African influences, and a link to earlier Black artists.

### What it built
- Black **magazines** and **publishing houses**
- **Art houses** and **theaters**
- **Scholarly journals**
- Some of the first **African American Studies** programs at universities

This is why the course you are taking exists. The field became **interdisciplinary**: history, literature, art and politics together.

### A work to know
***Negro es Bello II*** (**Elizabeth Catlett**, 1969) is a print. It shows two faces in the style of African masks, and rows of small **black panthers** with the words "Black Is Beautiful." The title is **Spanish**.

Catlett was African American and became a citizen of **Mexico**. The print shows that Black Power crossed borders.`,
      blocks: [],
      precheck: ask('What did artists of the Black Arts movement believe about art?',
        ['It can be a tool for political liberation', 'Art and Black Power belonged together.'],
        ['It should stay out of politics', 'They thought the opposite.'],
        ['It should copy European styles', 'They stressed what is distinct in Black art.'],
        ['It must follow one single style', 'They had many styles.']),
      checkpoints: [
        ask('How did the Black Arts movement influence universities?',
          ['It helped to create African American Studies programs', 'New journals and publishers supported the field.'],
          ['It closed art departments', 'It expanded the study of art.'],
          ['It ended interdisciplinary work', 'The new field joined many subjects.'],
          ['It founded the first HBCU', 'HBCUs are much older.']),
        ask('What does the title Negro es Bello II, in Spanish, suggest?',
          ['The message of Black pride was spreading beyond the United States', 'Catlett lived in Mexico and joined several traditions.'],
          ['The work is about tourism in Spain', 'It refers to “Black Is Beautiful.”'],
          ['The artist rejected Black Power', 'The print shows black panthers.'],
          ['It was made in the 1700s', 'It dates from 1969.'])],
      revisit: 'BAM, 1965–1975: art as a political tool, partner of Black Power. It built magazines, publishers, theaters and African American Studies. Like the Harlem Renaissance, it stressed pride and African roots. Catlett’s Negro es Bello II shows its reach beyond the US.',
    },
    {
      id: '4.11', ced: '4.11.A', title: 'The Black Panther Party', minutes: 6,
      summary: 'The Black Panther Party joined armed self-defense with community service. Its Ten-Point Program demanded housing, jobs, education and healthcare, and its survival programs fed children and ran clinics.',
      body: R`### Origins
**Huey P. Newton** and **Bobby Seale**, two college students, founded the **Black Panther Party for Self-Defense** in **Oakland, California**, in **1966**. Malcolm X's ideas inspired them. So did the murder of Malcolm X, attacks on peaceful protesters, and police killings of unarmed Black people.

### The Ten-Point Program
It called for:
- freedom from oppression and imprisonment
- **housing**
- **healthcare**
- **education**
- **jobs**

### Two sides of the party
| Self-defense | Survival programs |
|---|---|
| Used the **Second Amendment** to justify carrying guns | **Free Breakfast for School Children** |
| Armed conflicts with police | Free **medical care** and clothing |
| The **FBI** treated the party as a threat to national security | **Legal aid** offices |

Many people know only the left side. A strong answer uses **both**.

### Women in the party
Women were about **half** of the members, and they often led local offices. The party had chapters in dozens of cities.

${steps({ title: 'Write a defensible claim: Was the Black Panther Party mainly about violence?', steps: [
        { title: 'Take a position', body: 'No. Its main goal was to meet needs that the government ignored.' },
        { title: 'Give evidence', body: 'The Ten-Point Program asked for housing, healthcare, education and jobs. The breakfast program fed children in many cities.' },
        { title: 'Deal with the other side', body: 'The party did carry guns, and there were armed conflicts. It presented this as self-defense against police violence.' },
        { title: 'Explain', body: 'So self-defense and social programs were two answers to the same problem: a lack of safety and support.' }],
        answer: 'The claim is defensible because it answers the question, uses evidence and handles a counterargument.' })}`,
      blocks: [],
      precheck: ask('What were the Black Panthers’ “survival programs”?',
        ['Free services such as breakfast for children and medical care', 'They helped low-income communities.'],
        ['Training for wilderness camps', 'They were services in cities.'],
        ['Plans to move to Africa', 'This was linked to Garvey.'],
        ['Courses for police officers', 'The party protested police violence.']),
      checkpoints: [
        ask('Which idea of Malcolm X did the party take up?',
          ['The right to armed self-defense', 'It used the Second Amendment as its argument.'],
          ['Trust in federal protection', 'He doubted that the government would protect people.'],
          ['Strict nonviolence', 'This was King’s principle.'],
          ['Support for the G.I. Bill', 'It wasn’t the center of his message.']),
        ask('Which fact corrects the common image of the party as a group of armed men?',
          ['About half of its members were women, who often led local offices', 'They ran many of the survival programs.'],
          ['It never carried weapons', 'It did carry them.'],
          ['It was founded in 1909', 'This is the NAACP.'],
          ['It worked for the FBI', 'The FBI worked against it.'])],
      revisit: 'Newton and Seale, Oakland, 1966. Ten-Point Program: housing, healthcare, education, jobs. Self-defense and the Second Amendment. Survival programs: breakfast, clinics, legal aid. About half the members were women. The FBI campaigned against it.',
    },
    {
      id: '4.12', ced: '4.12.A–C', title: 'Black Is Beautiful and Afrocentricity', minutes: 6,
      summary: 'Black Is Beautiful (1960s) rejected mainstream beauty standards. Afrocentricity (1970s) put Africa at the center of history. Both shaped Black culture and ethnic studies, and Afrocentricity also has critics.',
      body: R`### Two related movements
| | Black Is Beautiful | Afrocentricity |
|---|---|---|
| **When** | 1960s | 1970s |
| **What** | Pride in Black looks and style | A way to study **history** with **Africa at the center** |
| **Name** | **Kathleen Cleaver**, Grandassa models | **Molefi Asante** coined the word |

Both rejected the idea that Black people are inferior or must **conform** to white standards.

### How it looked
- **Hair:** afros and cornrows
- **Clothes:** **dashikis** and head wraps
- **Names:** African and Islamic names
- **Holidays:** **Kwanzaa**, from **1966**
- **Symbols:** **adinkra** signs of the Akan people, such as the **Sankofa** bird, which looks back to learn from the past

In New York, a group called **AJASS** held "Naturally" fashion shows. The **Grandassa models** wore natural hair and African styles.

A later effect: in **2019**, California passed the **CROWN Act**. It bans discrimination because of hairstyle and hair texture.

### Effect on universities
The movement rejected **cultural assimilation**. This prepared the ground for **multicultural** and **ethnic studies**.

### The debate about Afrocentricity
| Strength | Criticism |
|---|---|
| Puts the achievements of African people at the center | **Blurs** differences between ethnic groups in the diaspora |
| Challenges a history told only from Europe | Can **replace** Eurocentrism with the same kind of thinking |

The course title for this unit is Movements and **Debates**. Be ready to explain both sides.`,
      blocks: [],
      precheck: ask('What does Afrocentricity do?',
        ['It places Africa and its people at the center of history', 'It answers histories that focus on Europe.'],
        ['It asks people to conform to European standards', 'It rejects this.'],
        ['It studies only animals in Africa', 'It is about people and history.'],
        ['It bans the study of the Americas', 'It includes the diaspora.']),
      checkpoints: [
        ask('Which is a criticism of Afrocentricity?',
          ['It can hide differences between groups in the African diaspora', 'Africa and its diaspora are very diverse.'],
          ['It gives too little attention to Africa', 'Africa is at its center.'],
          ['It supports segregation laws', 'It isn’t a legal program.'],
          ['It began in the 1600s', 'The word dates from the 1970s.']),
        ask('Why was wearing an afro in 1968 a political act?',
          ['It rejected the idea that only straight hair is acceptable', 'Kathleen Cleaver spoke about natural hair in this way.'],
          ['It was required by the Civil Rights Act', 'The act says nothing about hair.'],
          ['It showed support for assimilation', 'It rejected assimilation.'],
          ['It was the uniform of the U.S. Army', 'It was a personal and political choice.'])],
      revisit: 'Black Is Beautiful, 1960s: natural hair, dashikis, Kwanzaa, Sankofa. Afrocentricity, 1970s, Asante: Africa at the center. Both led toward ethnic studies. Critics: it blurs differences and can copy Eurocentrism. CROWN Act, 2019.',
    },
    {
      id: '4.13', ced: '4.13.A', title: 'Black Feminism, Womanism and Intersectionality', minutes: 6,
      summary: 'Black feminists argued that racism and sexism must be fought together. The Combahee River Collective, Alice Walker’s “womanist” and Kimberlé Crenshaw’s “intersectionality” all build on earlier Black women’s activism.',
      body: R`### A long tradition
The movement of the **1970s** drew on women from Units 2 and 3, such as **Jarena Lee**, **Sojourner Truth** and **Harriet Tubman**.

Black women were often pushed aside **twice**:
- White feminist groups ignored **racism**.
- Black political groups ignored **sexism**.

### Three ideas
| Idea | Who and when | Meaning |
|---|---|---|
| **Combahee River Collective Statement** | Boston, **1977** | If Black women are free, **everyone** is free |
| **Womanist** | **Alice Walker**, 1980s | Against racism in feminism **and** sexism in Black communities |
| **Intersectionality** | **Kimberlé Crenshaw**, 1990s | Identities **interact** with systems of inequality |

The course gives the 1990s for Crenshaw. She first published the word in **1989**.

### The Combahee River Collective
This was a Black feminist and **lesbian** group. It took its name from **Harriet Tubman's raid** on the Combahee River in the Civil War, which freed over **700** people.

Why would the freedom of Black women free everyone? Because it would mean the end of **all** the systems that hold them down: racism, sexism, class inequality and homophobia.

### What intersectionality explains
Imagine a company that hires Black **men** for its factory and white **women** for its office, but no Black women.

- "We don't discriminate by race. We hire Black people."
- "We don't discriminate by sex. We hire women."

Looked at **one at a time**, there is no problem. Looked at **together**, Black women are shut out. That is what the word helps you see.`,
      blocks: [],
      precheck: ask('What does intersectionality mean?',
        ['Parts of a person’s identity interact and shape how they are treated', 'Race and gender together can create a distinct experience.'],
        ['Two streets meet at a corner', 'Crenshaw used this picture, but the idea is about identity.'],
        ['Race matters and gender doesn’t', 'It looks at both together.'],
        ['Everyone has the same experience', 'It explains differences.']),
      checkpoints: [
        ask('Why did the Combahee River Collective say that freeing Black women would free everyone?',
          ['It would require the end of all systems of oppression', 'Black women face several of them at once.'],
          ['Black women were the majority of voters', 'The argument isn’t about numbers.'],
          ['They wanted other groups to lose rights', 'They wanted freedom for all.'],
          ['The raid of 1863 had already done so', 'It freed over 700 people and gave the group its name.']),
        ask('What did Alice Walker’s word “womanist” respond to?',
          ['Racism among feminists and sexism in Black communities', 'It names a movement that fights both.'],
          ['The end of the Harlem Renaissance', 'This was decades earlier.'],
          ['A lack of women in jazz', 'It is wider than music.'],
          ['The G.I. Bill', 'This law dates from 1944.'])],
      revisit: 'Black feminism of the 1970s built on Lee, Truth and Tubman. Combahee River Collective, 1977: end all systems of oppression. Womanist: Alice Walker. Intersectionality: Kimberlé Crenshaw. Race and gender must be seen together.',
    },
    {
      id: '4.14', ced: '4.14.A–B', title: 'Interlocking Systems of Oppression', minutes: 5,
      summary: 'Patricia Hill Collins’s idea of interlocking systems looks at how institutions connect race, gender, class, sexuality and ability to produce unequal results. Writers such as Gwendolyn Brooks and Audre Lorde show it in daily life.',
      body: R`### The concept
**Interlocking systems of oppression** describes how social categories (race, gender, class, sexuality, ability) are **connected**, and how they work together with **social systems**. The course credits **Patricia Hill Collins** with the term.

### How is it different from intersectionality?
| | Intersectionality | Interlocking systems |
|---|---|---|
| **Name** | Crenshaw | Collins |
| **Focus** | The **person** and their identities | The **systems** and institutions |
| **Question** | What is it like to be here? | How are the parts connected? |

They overlap a lot. Both reject the habit of treating race, gender and class **one at a time**.

### Systems that lock together
One problem leads to the next:

1. **Housing:** A family lives in a redlined area.
2. **Education:** Local taxes pay for the school, so it has less money.
3. **Jobs:** Fewer qualifications mean lower pay.
4. **Health:** Lower pay means worse care.
5. **Wealth:** There is little to pass on. Go back to step 1.

### In literature
**Gwendolyn Brooks** was the first African American to win a **Pulitzer Prize** (1950). In her novel ***Maud Martha*** (**1953**), Maud and her husband go to a movie theater downtown and notice that they are the only Black people there. Nobody insults them. But they feel watched, and they enjoy the film and feel out of place at the same time.

The scene is about **race and class**: who feels at home in an expensive place?

**Audre Lorde** also wrote about being Black, a woman and a lesbian at the same time.`,
      blocks: [],
      precheck: ask('What does “interlocking” mean in this concept?',
        ['The systems are connected and strengthen each other', 'Housing, schools, jobs and health affect one another.'],
        ['Each system works alone', 'The concept says the opposite.'],
        ['Only one system matters', 'It looks at several.'],
        ['The systems cancel each other', 'They add to each other.']),
      checkpoints: [
        ask('Which example shows interlocking systems?',
          ['Low funding for schools in redlined areas later limits jobs and income', 'Housing, education and work are linked.'],
          ['A student forgets a book at home', 'This isn’t a social system.'],
          ['A team loses a game', 'This doesn’t involve institutions.'],
          ['A museum opens on Sunday', 'This has no link to inequality.']),
        ask('What does the theater scene in Maud Martha show?',
          ['Race and class affect how people feel in a public space', 'The couple feel out of place though nobody speaks to them.'],
          ['A lawsuit against segregation', 'There is no court case in the scene.'],
          ['A victory of the Double V Campaign', 'The scene is about daily life.'],
          ['The first Black-owned theater', 'They are the only Black people there.'])],
      revisit: 'Collins: race, gender, class, sexuality and ability connect through institutions such as housing, schools, health and prisons. Intersectionality starts from the person, interlocking systems from the structure. Brooks and Lorde show it in literature.',
    },
    {
      id: '4.15', ced: '4.15.A–C', title: 'Economic Growth and Political Representation', minutes: 7,
      summary: 'The Black middle class and the number of Black elected officials grew after the 1960s. But a large wealth gap remains: in 2016 the median white family had about ten times the wealth of the median Black family.',
      body: R`### Growth and limits
**What helped**
- **Desegregation** opened more schools and colleges. By **2019**, **23 percent** of Black adults had a bachelor's degree or more.
- **Cities** brought jobs and customers for Black **businesses**: restaurants, banks, publishers.

**What held people back**
- Earlier discrimination in **housing and jobs** left less wealth to pass on (4.5).

### Read the numbers
${steps({ title: 'In 2016, the median wealth was \\$17,150 for Black families and \\$171,000 for white families. What does this show?', steps: [
        { title: 'Describe', body: 'Divide: 171,000 ÷ 17,150 ≈ 10. The white median is about ten times as high.' },
        { title: 'Know the terms', body: 'Wealth is what a family owns minus what it owes. It isn’t the same as income. The median is the family in the middle.' },
        { title: 'Explain', body: 'Wealth passes from parents to children. So discrimination in the 1940s still shows up in 2016.' },
        { title: 'State a limit', body: 'A median hides differences inside each group, and one year doesn’t show a trend.' }],
        answer: 'A gap of about ten to one, with roots in earlier discrimination.' })}

### Political power
The **Voting Rights Act** (1965) led to more Black voters and then to more Black **officials**:

| Year | Black elected officials |
|---|---|
| 1970 | about 1,500 |
| 2006 | about 9,000 |

This is **six times** as many. The largest yearly increase came in **1971**.

### Political firsts
| Person | First |
|---|---|
| **Shirley Chisholm** | Black woman in Congress, elected 1968; helped to found the **Congressional Black Caucus**, 1971 |
| **Colin Powell** | Black secretary of state, 2001 |
| **Condoleezza Rice** | Black woman as secretary of state, 2005 |
| **Barack Obama** | Black president, elected 2008 |
| **Kamala Harris** | Black vice president and first woman in the office, elected 2020 |

### Two portraits, 2018
**Kehinde Wiley** painted **Barack Obama** on a chair in front of leaves and flowers. **Amy Sherald** painted **Michelle Obama** in a wide patterned dress, with **gray** skin tones. Both artists changed the tradition of the official portrait.`,
      blocks: [timeline('Black political firsts', [1965, 'The Voting Rights Act'], [1968, 'Shirley Chisholm is elected to Congress'], [1971, 'The Congressional Black Caucus is founded'], [2001, 'Colin Powell becomes secretary of state'], [2008, 'Barack Obama is elected president'], [2020, 'Kamala Harris is elected vice president'])],
      precheck: ask('What is the Congressional Black Caucus?',
        ['A group of Black members of Congress who support Black political power', 'Shirley Chisholm helped to found it in 1971.'],
        ['A court for civil rights cases', 'It is part of Congress.'],
        ['A college for politicians', 'It isn’t a school.'],
        ['A branch of the Black Panther Party', 'It is made up of members of Congress.']),
      checkpoints: [
        ask('From 1970 to 2006, Black elected officials rose from 1,500 to 9,000. Which law best explains this?',
          ['The Voting Rights Act of 1965', 'More voters could register, and they elected more Black officials.'],
          ['The G.I. Bill of 1944', 'It was about benefits for veterans.'],
          ['The Thirteenth Amendment', 'It ended slavery in 1865.'],
          ['The CROWN Act of 2019', 'It is about hair and came later.']),
        ask('Why can a large wealth gap remain while more Black Americans finish college?',
          ['Wealth is passed down, so earlier discrimination still has effects', 'A higher income doesn’t replace what earlier generations couldn’t build.'],
          ['A college degree lowers income', 'It usually raises income.'],
          ['Wealth and income are the same thing', 'Wealth is what you own minus what you owe.'],
          ['The gap closed in 1968', 'In 2016 it was about ten to one.'])],
      revisit: 'More degrees, businesses and officials after the 1960s, but a wealth gap of about ten to one in 2016. Officials: 1,500 in 1970, 9,000 in 2006. Chisholm and the Congressional Black Caucus, Powell, Rice, Obama, Harris. Portraits by Wiley and Sherald.',
    },
    {
      id: '4.16', ced: '4.16.A–B', title: 'Diversity in Black Communities Today', minutes: 6,
      summary: 'By 2019, about 47 million people in the United States identified as Black. The population is growing and becoming more diverse, with more immigrants, more multiracial people and more college graduates.',
      body: R`### A growing population
| Since 2000 | Change |
|---|---|
| **Black population** | Up **30 percent**, to about **47 million** in 2019 |
| **Share of the US** | Almost **14 percent** |
| **Black immigrants** | Almost **doubled**, mostly from **Africa and the Caribbean** |
| **College graduates** | More than **doubled** |
| **Hispanic or multiracial** | A growing number |

${steps({ title: 'The Black population grew by 30 percent to 47 million in 2019. How large was it in 2000?', steps: [
        { title: 'Write what 47 million is', body: 'It is 130 percent of the number in 2000.' },
        { title: 'Divide', body: '47 ÷ 1.3 ≈ 36' },
        { title: 'Avoid the trap', body: 'Don’t subtract 30 percent of 47. The 30 percent refers to the earlier number.' }],
        answer: 'About 36 million' })}

### One word, many identities
**Black** is a unifying term. It points to shared African heritage and shared experiences. It includes:
- descendants of people enslaved in the United States, who may say **African American**
- recent immigrants, who may use their nationality, such as **Afro-Colombian**
- **multiracial** people

### Religion
- **Two-thirds** of African American adults are **Protestant**.
- **20 percent** belong to **no** religion. Young adults are less often Protestant than older ones.

The **Black church** has been more than a place of worship:
1. It organized people for **civil rights**.
2. It was a place to discuss **values**: education, community and race relations.
3. It kept **culture** alive, such as music and language.`,
      blocks: [],
      precheck: ask('Where do most Black immigrants to the United States come from?',
        ['Africa and the Caribbean', 'Their number has almost doubled since 2000.'],
        ['Europe and Canada', 'These aren’t the main regions.'],
        ['East Asia', 'This isn’t a main region.'],
        ['Australia', 'This isn’t a main region.']),
      checkpoints: [
        ask('A chart shows that young Black adults are less often Protestant than older ones. Which conclusion is supported?',
          ['Religious life differs between generations', 'The chart compares age groups.'],
          ['Black churches have all closed', 'Two-thirds of adults are still Protestant.'],
          ['Young adults have no values', 'Religion and values aren’t the same thing.'],
          ['The Black population is shrinking', 'The chart isn’t about size, and the population is growing.']),
        ask('Why might one person choose “Afro-Colombian” and another “African American”?',
          ['They share African heritage but have different national histories', 'Both belong to the wide group that “Black” describes.'],
          ['Only one of them has African ancestors', 'Both do.'],
          ['The census forbids the word Black', 'It uses this word.'],
          ['The two words mean exactly the same', 'They point to different histories.'])],
      revisit: 'About 47 million people in 2019, up 30 percent since 2000, almost 14 percent of the US. Immigration from Africa and the Caribbean almost doubled. “Black” includes many identities. Two-thirds Protestant, 20 percent no religion. The church is a social and political home.',
    },
    {
      id: '4.17', ced: '4.17.A–D', title: 'From Spirituals to Hip-Hop', minutes: 8,
      summary: 'African American music builds on African elements such as improvisation, call and response and syncopation. It shaped rock and roll and Latin jazz, and in the 1970s Bronx it gave rise to hip-hop.',
      body: R`### Five African elements
| Element | Meaning |
|---|---|
| **Improvisation** | Making it up as you play |
| **Call and response** | A leader sings, and a group answers |
| **Syncopation** | Accents where you don't expect them |
| **Storytelling** | A song that tells what happened |
| **Music with dance** | The two belong together |

### A family of styles
**Spirituals → blues → jazz and gospel → R&B → hip-hop**

They influenced other music too:
- **Rock and roll:** **Sister Rosetta Tharpe**, **Bo Diddley** and **Little Richard** added new rhythms and **electric instruments** to gospel and blues.
- **Latin jazz**

This music expresses joy, hope and creativity, and also **social critique**.

### Hip-hop
Young **Black and Latino** people created hip-hop in the **Bronx**, New York, in the **1970s**. It is a whole **culture**:

| Part | What it is |
|---|---|
| **DJs** | **Grandmaster Flash** mixed and scratched records |
| **Rap** | Rhymes spoken over the beat |
| **Breakdancing** | **B-boys** and **b-girls**, alone or in crews |
| **Graffiti** | Older than the other parts; **Jean-Michel Basquiat** |

**The break:** DJs repeated the part of a song where the drums play almost alone. They got the idea from artists such as **James Brown**. The longer break gave dancers more time. That is where the word *breakdancing* comes from.

### Hip-hop and politics
Hip-hop came after the **Black Power** and **Black Arts** movements, and it took a lot from them: Panther and African fashion, Black nationalism, jazz and poetry. Artists from **Queen Latifah** to **Kendrick Lamar** bring political issues to listeners around the world.`,
      blocks: [sort('Which element do you hear?', ['Improvisation', 'Call and response', 'Syncopation', 'Storytelling'],
        ['A saxophone player invents a new solo every night', 'Improvisation', 'It is made up in the moment.'],
        ['A preacher sings a line, and the whole church answers', 'Call and response', 'A leader and a group take turns.'],
        ['The accents fall between the main beats', 'Syncopation', 'The rhythm surprises you.'],
        ['A rapper describes one day in the neighborhood', 'Storytelling', 'The song tells what happened.'],
        ['A rapper shouts a question, and the crowd shouts back', 'Call and response', 'The old pattern lives on in hip-hop.'],
        ['A freestyle rapper makes up rhymes on the spot', 'Improvisation', 'Freestyle is invented live.'])],
      precheck: ask('Where and when did hip-hop begin?',
        ['In the Bronx in the 1970s', 'Young Black and Latino people created it at community events.'],
        ['In Paris in the 1930s', 'This is where Négritude grew.'],
        ['In Detroit in 1930', 'The Nation of Islam was founded there.'],
        ['In New Orleans in the 1890s', 'This fits the early history of jazz.']),
      checkpoints: [
        ask('Why did DJs repeat “the break”?',
          ['To give dancers more time to show their moves', 'The drums play almost alone in this part.'],
          ['To rest their hands', 'Repeating it took skill and work.'],
          ['To hide a mistake in the record', 'It was a deliberate technique.'],
          ['Because the law limited songs to one minute', 'There was no such law.']),
        ask('Which is the best evidence that hip-hop continued earlier movements?',
          ['It used Black nationalist ideas, African fashion and social critique', 'These come from Black Power and the Black Arts movement.'],
          ['It was recorded with modern equipment', 'This is about technology.'],
          ['It became popular in many countries', 'This shows its reach, not its roots.'],
          ['It started in a city', 'Many kinds of music did.'])],
      revisit: 'African elements: improvisation, call and response, syncopation, storytelling, dance. Spirituals, blues, jazz, gospel, R&B, hip-hop. Tharpe, Diddley and Little Richard shaped rock and roll. Hip-hop: Bronx, 1970s, DJs, rap, breakdancing, graffiti, with roots in Black Power.',
    },
    {
      id: '4.18', ced: '4.18.A–B', title: 'Black Life in Theater, TV and Film', minutes: 5,
      summary: 'Black filmmakers, playwrights and television producers answered racist images with realistic, complex characters. The Great Migration and a growing middle class shaped what appeared on stage and screen.',
      body: R`### Film: Oscar Micheaux
Early films often showed racist stereotypes. **Oscar Micheaux** made almost **50 films** between the **1920s and 1940s**. He used **all-Black casts** and showed people as realistic and complex. He opened the way for later Black directors.

### Theater
Black theater companies grew in the **cities** where people settled during the **Great Migration**. Their plays dealt with politics and social issues, and also with Black **joy**.

A play to know: ***Fences*** by **August Wilson** (on Broadway in **1987**). A father who once played in the Negro leagues collects garbage in Pittsburgh. The family story is also a story about closed doors.

### Television
| Show | Years | What it shows |
|---|---|---|
| **Soul Train** | from 1971 | Black music and dance; created by **Don Cornelius** |
| **Good Times** | 1974–1979 | A **strong family** |
| **The Jeffersons** | 1975–1985 | **Upward mobility** |
| **The Fresh Prince of Bel-Air** | 1990–1996 | **Upward mobility** |
| **Black-ish** | 2014–2022 | A **strong family** |

*Soul Train* was modeled on *American Bandstand*, a dance show with mostly white performers.

### How to use this on the exam
Connect the **picture** with the **history**:
- *The Jeffersons* → the growing Black **middle class** (4.15)
- Urban theaters → the **Great Migration** (3.16)
- Micheaux → an answer to **stereotypes**, like the photographs in 3.12`,
      blocks: [],
      precheck: ask('What was new in Oscar Micheaux’s films?',
        ['Black characters who were realistic and complex', 'He worked with all-Black casts.'],
        ['They were the first films in color', 'This isn’t why he is known.'],
        ['They showed only sports', 'They showed many sides of Black life.'],
        ['They were made for television', 'He worked between the 1920s and 1940s.']),
      checkpoints: [
        ask('How did the Great Migration influence Black theater?',
          ['Theater companies grew in the cities where migrants settled', 'There were audiences and artists in one place.'],
          ['It closed all theaters in the North', 'The opposite happened.'],
          ['It moved theater to Paris', 'The migration was inside the United States.'],
          ['It had no influence', 'Urban communities supported new companies.']),
        ask('What does The Jeffersons reflect about the 1970s and 1980s?',
          ['The growth of the Black middle class', 'The show is about a family that becomes well-off.'],
          ['The start of Reconstruction', 'This was a century earlier.'],
          ['The end of the Black church', 'The show isn’t about this.'],
          ['The beginning of the Great Migration', 'It began in the 1910s.'])],
      revisit: 'Micheaux: almost 50 films, all-Black casts, complex characters. Theater companies grew with the Great Migration; Wilson’s Fences. Soul Train, Don Cornelius, 1971. The Jeffersons and Fresh Prince: upward mobility. Good Times and Black-ish: family.',
    },
    {
      id: '4.19', ced: '4.19.A–B', title: 'African Americans and Sports', minutes: 6,
      summary: 'Black athletes broke barriers and built their own leagues when they were shut out. Many also used their fame to protest, from Muhammad Ali to Tommie Smith and John Carlos to Colin Kaepernick.',
      body: R`### Early achievements
- **Horse racing:** **Oliver Lewis** won the first **Kentucky Derby** in **1875**. Black jockeys won most of the early races.
- **Hockey:** The **Colored Hockey League** started in Halifax, Canada, in **1895**, before the NHL.
- **Baseball:** The **Negro leagues** grew because of segregation. In **1947**, **Jackie Robinson** became the first Black player in modern Major League Baseball.
- **Olympics:** **Jesse Owens** won **four** gold medals in **1936** in Nazi Germany. Then he came home to **discrimination**.

### Athletes who protested
| Who | When | What | Issue |
|---|---|---|---|
| **Muhammad Ali** | 1967 | Refused to join the army | Vietnam War, racism at home |
| **Smith and Carlos** | 1968 | Raised fists on the Olympic podium | Support for the freedom movement |
| **Colin Kaepernick** | 2016 | Knelt during the anthem | Police brutality |

Ali gave **religious** reasons. He also said that his people's real enemy was in the United States.

### What the protests share
1. They were **nonviolent**.
2. They used a **moment that everybody watches**.
3. The athletes **paid a price**. Ali lost his title. Smith and Carlos were sent home. Kaepernick no longer had a team after that season.
4. They raised the same question as **Double V** (4.3): how can I represent a country that doesn't treat my people equally?`,
      blocks: [timeline('Athletes who changed the game', [1875, 'Oliver Lewis wins the first Kentucky Derby'], [1895, 'The Colored Hockey League starts in Halifax'], [1936, 'Jesse Owens wins four Olympic gold medals'], [1947, 'Jackie Robinson joins Major League Baseball'], [1968, 'Tommie Smith and John Carlos raise their fists'], [2016, 'Colin Kaepernick kneels during the anthem'])],
      precheck: ask('Why did Black athletes create leagues such as the Negro leagues?',
        ['Segregation kept them out of white leagues', 'They built their own institutions instead.'],
        ['They didn’t want to play in public', 'The games drew large crowds.'],
        ['The Olympic Games required it', 'The leagues had nothing to do with the Olympics.'],
        ['Baseball was banned in the South', 'It was played everywhere.']),
      checkpoints: [
        ask('What did Muhammad Ali, Tommie Smith and Colin Kaepernick have in common?',
          ['They used their fame to protest racism without violence', 'Each chose a moment that many people were watching.'],
          ['They all played the same sport', 'They were a boxer, a runner and a football player.'],
          ['They all protested in 1968', 'The years are 1967, 1968 and 2016.'],
          ['They lost nothing by protesting', 'Each paid a price in his career.']),
        ask('How does Jesse Owens’s story compare with the Double V Campaign?',
          ['Both show Black Americans who served or won for a country that still discriminated', 'Owens beat Nazi Germany’s athletes and came home to segregation.'],
          ['Both ended Jim Crow', 'Jim Crow lasted into the 1960s.'],
          ['Both took place in Ghana', 'The Olympics of 1936 were in Berlin.'],
          ['Both were led by the NAACP', 'Owens was an athlete, and Double V started with a letter to a newspaper.'])],
      revisit: 'Lewis and the Kentucky Derby, 1875. Colored Hockey League, 1895. Negro leagues, Robinson, 1947. Owens, 1936. Protest: Ali, 1967; Smith and Carlos, 1968; Kaepernick, 2016. Nonviolent, visible and costly.',
    },
    {
      id: '4.20', ced: '4.20.A–C', title: 'Science, Medicine and Technology', minutes: 8,
      summary: 'Black scientists and doctors made major advances and built their own schools and hospitals. At the same time, Black people were used in experiments without consent, and Black people with disabilities faced double discrimination.',
      body: R`### Scientists and doctors
| Person | Known for |
|---|---|
| **Onesimus** | An enslaved man in Boston who explained **variolation**, which helped against smallpox |
| **Daniel Hale Williams** | Founded **Provident Hospital** in Chicago (1891); an early successful **heart surgery** (1893) |
| **George Washington Carver** | Methods to stop farming from wearing out the **soil** |
| **Katherine Johnson** | Calculations for NASA's flights to the **moon** |
| **Mae Jemison** | First African American woman in **space** (1992) |
| **Kizzmekia Corbett** | Key work on the **Moderna Covid-19 vaccine** |

### Their own institutions
Black doctors were shut out of the **American Medical Association**. So they founded:
- the **National Medical Association**
- medical schools at **Howard**, **Meharry** and **Morehouse**
- hospitals that treated everybody

This is the pattern from Unit 3 again: excluded people **build their own institutions**.

### Abuse in the name of science
- **1840s:** Dr. **J. Marion Sims** operated on enslaved women without anesthesia. Three names are known: **Anarcha, Betsey and Lucy**.
- **1932–1972:** In the **Tuskegee** study, the US Public Health Service watched Black men with **syphilis** and gave them **no treatment**, even when penicillin was available. (The course guide prints 1942 as the start. The CDC gives **1932**.)
- **1951:** Doctors took cancer cells from **Henrietta Lacks** and used them without her permission. The **HeLa** cells are still used and have helped to develop vaccines.

This history helps to explain why some people **distrust** doctors today.

### Race and disability
In the early 1900s, **eugenics** claimed that some people were inferior because of race or disability. Black people with disabilities faced both. Some were locked in institutions or **sterilized by force**.

The **Americans with Disabilities Act** (**1990**) bans discrimination in housing, jobs and government programs. It builds on the **Civil Rights Act** of 1964.`,
      blocks: [cards(
        ['Onesimus', 'Explained variolation against smallpox in colonial Boston'],
        ['Daniel Hale Williams', 'Provident Hospital, 1891, and heart surgery, 1893'],
        ['Katherine Johnson', 'NASA mathematician'],
        ['Mae Jemison', 'First African American woman in space, 1992'],
        ['Henrietta Lacks', 'Her cells were taken without permission in 1951 (HeLa)'],
        ['Kizzmekia Corbett', 'Moderna Covid-19 vaccine'],
      )],
      precheck: ask('Why did Black doctors found the National Medical Association?',
        ['The American Medical Association kept them out', 'They built their own organization.'],
        ['They wanted to treat only soldiers', 'It supported all Black medical professionals.'],
        ['The law required two associations', 'It was a response to exclusion.'],
        ['They opposed medical schools', 'They founded some.']),
      checkpoints: [
        ask('What do the Tuskegee study and the case of Henrietta Lacks have in common?',
          ['Black patients were used for research without real consent', 'The men weren’t told the truth, and Lacks wasn’t asked.'],
          ['Both led to the first Black-owned hospital', 'Provident Hospital opened in 1891.'],
          ['Both took place in space programs', 'They took place in medicine.'],
          ['Both were stopped by the ADA', 'The ADA came in 1990 and is about disability.']),
        ask('How is the Americans with Disabilities Act linked to the Civil Rights movement?',
          ['It extended the ban on discrimination to people with disabilities', 'It built on laws such as the Civil Rights Act of 1964.'],
          ['It ended school segregation by race', 'This was Brown in 1954.'],
          ['It was written by Malcolm X', 'He died in 1965.'],
          ['It replaced the Voting Rights Act', 'It deals with a different issue.'])],
      revisit: 'Onesimus, Williams, Carver, Johnson, Jemison, Corbett. Own institutions: National Medical Association, Howard, Meharry, Morehouse. Abuse: Sims, Tuskegee (1932–1972), Henrietta Lacks. Eugenics hurt Black people with disabilities. ADA, 1990.',
    },
    {
      id: '4.21', ced: '4.21.A–B', title: 'Black Studies and Afrofuturism', minutes: 5,
      summary: 'African American Studies uses many disciplines to study Black life. Afrofuturism imagines Black pasts and futures through technology, science and art, from Phillis Wheatley to Sun Ra to Black Panther.',
      body: R`### The field today
**African American Studies** looks at history, literature, politics and art that older subjects often left out. It is **interdisciplinary**, and it keeps changing. It is still a main way to study:
- the global influence of **Black expression**
- **racial inequality**

### Afrofuturism
**Afrofuturism** joins Black history and culture with **technology and science**. It does two things:

1. It **reimagines the past**. What if there had been no oppression?
2. It **imagines the future**, with Black people at the center.

You find it in art, music, film, fashion, literature and architecture.

| Time | Example |
|---|---|
| **1700s** | **Phillis Wheatley**'s poems about future freedom |
| **1790s** | **Benjamin Banneker**'s study of the stars in his almanacs |
| **1960s** | **Nichelle Nichols** as Lieutenant **Uhura** in *Star Trek* |
| **1970s** | **Sun Ra**'s music and the film *Space Is the Place* |
| **2018** | The film ***Black Panther*** |

### Why imagine the future?
Many old science-fiction stories had no Black characters. That is a message too: it says who belongs in the future. Afrofuturism answers this.

It can also change real life. Nichols wanted to leave *Star Trek*, and **Martin Luther King Jr.** asked her to stay because the role mattered. Later she helped NASA to **recruit** women and people of color. **Mae Jemison** (4.20) said that Uhura inspired her.

### Look back at the whole course
| Theme | Where you saw it |
|---|---|
| **Resistance** | Spirituals, maroons, sit-ins, kneeling |
| **Own institutions** | Churches, HBCUs, Negro leagues, hospitals |
| **Diaspora** | Haiti, Garvey, Négritude, Ghana |
| **Debate** | Washington and Du Bois, King and Malcolm X |`,
      blocks: [sort('Does it reimagine the past, or picture the future?', ['Past', 'Future'],
        ['A novel in which colonialism never reached Africa', 'Past', 'It changes what happened in history.'],
        ['A film about Black astronauts who settle a new planet', 'Future', 'It places Black people in a time to come.'],
        ['A painting of an African kingdom in 1500 with flying machines', 'Past', 'It gives history a new technology.'],
        ['A song about a city in the year 3000', 'Future', 'It imagines a coming world.'],
        ['Phillis Wheatley writes about freedom that is still to come', 'Future', 'She looked ahead to a time after slavery.'])],
      precheck: ask('What does Afrofuturism combine?',
        ['Black history and culture with technology and science', 'It appears in music, film, art and books.'],
        ['European opera with ballet', 'It centers Black experiences.'],
        ['Farming with religion', 'It is about imagination and technology.'],
        ['Law with economics', 'It is an artistic and cultural movement.']),
      checkpoints: [
        ask('Why does the course name Phillis Wheatley and Benjamin Banneker as early Afrofuturists?',
          ['They looked toward future freedom and used science or imagination to do so', 'They did this long before the word existed.'],
          ['They acted in films', 'Film didn’t exist in the 1700s.'],
          ['They worked for NASA', 'NASA was founded in 1958.'],
          ['They invented the word in 1790', 'The word is from the late twentieth century.']),
        ask('How did Nichelle Nichols’s role affect the real world?',
          ['It inspired future astronauts, and she later recruited for NASA', 'Mae Jemison named her as an influence.'],
          ['It ended school segregation', 'This was a matter for the courts.'],
          ['It started the Harlem Renaissance', 'This was in the 1920s.'],
          ['It had no effect outside television', 'NASA’s astronauts became more diverse with her help.'])],
      revisit: 'African American Studies is interdisciplinary and keeps evolving. Afrofuturism reimagines pasts and pictures futures with technology: Wheatley, Banneker, Nichols, Sun Ra, Black Panther. Course themes: resistance, own institutions, diaspora, debate.',
    },
  ],
};

export default pack;
