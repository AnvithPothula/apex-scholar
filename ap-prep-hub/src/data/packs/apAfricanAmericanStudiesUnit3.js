/**
 * AP African American Studies Unit 3: The Practice of Freedom — study pack.
 *
 * Written against the AP African American Studies CED effective Fall 2024
 * (topics 3.1–3.18). The textbook map has only a loose U.S. history match, so
 * this is written from the CED. The great-migration-lab sim and the numbers in
 * 3.16 are Census Bureau counts (Working Paper 56); sharecrop-lab is a made-up
 * farm. Quotations are public domain and checked against the original texts
 * (the amendments, Plessy, Dunbar, Du Bois, Washington, Cooper, Wells, Johnson,
 * McKay, Locke, Cullen). Photographs and paintings are described, not reproduced.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-african-american-studies/unit-3',
  subject: 'AP African American Studies',
  unit: 'Unit 3: The Practice of Freedom',
  examWeight: '20–25% of the exam',
  intro:
    'From the end of the Civil War to the 1940s: what freedom meant in law, how it was attacked, and what Black Americans built anyway. It covers ' +
    'Reconstruction and its defeat, Jim Crow and the nadir, churches, colleges and businesses, the Harlem Renaissance, and the Great Migration.',
  sections: [
    {
      id: '3.1', ced: '3.1.A–B', title: 'The Reconstruction Amendments', minutes: 6,
      summary: 'During Reconstruction (1865–1877), three amendments ended slavery, defined birthright citizenship with equal protection, and barred racial limits on voting. Nearly 2,000 African Americans held public office.',
      body: String.raw`### The goals of Reconstruction
**Reconstruction (1865–1877)** had two goals for the federal government: bring the former Confederate states back in, and protect the rights of free and formerly enslaved African Americans.

### Three amendments
| Amendment | What it did |
|---|---|
| **13th (1865)** | Abolished slavery and involuntary servitude, “except as a punishment for crime” |
| **14th (1868)** | **Birthright citizenship** and **equal protection**; overturned *Dred Scott* and state Black codes |
| **15th (1870)** | The vote can’t be denied “on account of race, color, or previous condition of servitude” |

**Two details that get tested**
- The 13th Amendment has an **exception**. Convict leasing (3.3) used it.
- The 15th Amendment gave the vote to Black **men**. It said nothing about sex, so women of every race were left out.

### Black political power
- Thousands of African Americans, many of them formerly enslaved, took part in Southern politics.
- Nearly **2,000** served in public office, from local posts to the US Senate.
- **Hiram Revels** of Mississippi was the first African American in Congress. **Blanche K. Bruce**, born enslaved, was the first elected to a full Senate term.

An engraving from the early 1880s shows five of these legislators, seated and formally dressed. Ask about its **purpose**: it presents Black lawmakers as dignified leaders at a time when their rights were being taken away.

Many of these rights were blocked during Jim Crow. In the 1960s, African Americans fought to **reclaim** rights they had already won in the 1870s.`,
      blocks: [sort('Which amendment is it?', ['13th', '14th', '15th'],
        ['A child born in Georgia to formerly enslaved parents is a citizen', '14th', 'This is birthright citizenship.'],
        ['Slavery is illegal in every state', '13th', 'It was ratified in 1865.'],
        ['A state can’t turn away a voter because of race', '15th', 'It protects the vote from racial limits.'],
        ['It has an exception for people convicted of a crime', '13th', 'Southern states used this exception.'],
        ['States must give all people equal protection of the laws', '14th', 'This clause was central to later civil rights cases.'],
        ['It overturned the Dred Scott decision', '14th', 'That decision had denied citizenship to Black people.'])],
      precheck: ask('Which amendment defined birthright citizenship?',
        ['The Fourteenth Amendment', 'It also promised equal protection.'],
        ['The Thirteenth Amendment', 'It abolished slavery.'],
        ['The Fifteenth Amendment', 'It dealt with voting.'],
        ['The Nineteenth Amendment', 'It gave women the vote in 1920.']),
      checkpoints: [
        ask('What was one direct effect of the Fifteenth Amendment?',
          ['Black men took part in formal politics as voters and officeholders', 'Nearly 2,000 African Americans held office during Reconstruction.'],
          ['Women won the right to vote', 'It didn’t mention sex.'],
          ['Slavery was abolished', 'That was the Thirteenth Amendment.'],
          ['Schools were desegregated', 'That fight lasted far into the twentieth century.']),
        ask('Why do scholars say that activists in the 1960s fought to “reclaim” rights?',
          ['Black Americans had won those rights in the 1870s and then had them blocked', 'Jim Crow laws and violence cut off rights that were already in the Constitution.'],
          ['The amendments had been repealed', 'They were never repealed. They weren’t enforced.'],
          ['The rights had never been written down', 'The Reconstruction Amendments state them.'],
          ['The rights had belonged only to northerners', 'The amendments covered the whole country.'])],
      revisit: '13th: slavery abolished, except as a punishment for crime. 14th: birthright citizenship, equal protection, overturns Dred Scott. 15th: no racial limits on voting. Nearly 2,000 Black officeholders. Revels and Bruce in the Senate.',
    },
    {
      id: '3.2', ced: '3.2.A–B', title: 'Families and the Freedmen’s Bureau', minutes: 6,
      summary: 'The Freedmen’s Bureau (1865–1872) helped formerly enslaved people with food, clothing, legal marriage and schools. Families placed newspaper ads and traveled to find relatives sold away from them.',
      body: String.raw`### The Freedmen’s Bureau, 1865–1872
Congress created the **Bureau of Refugees, Freedmen, and Abandoned Lands**. It managed land abandoned or seized in the war, but its **main job** was to help formerly enslaved people become citizens:
- clothing and food
- **legal marriages**
- **schools**

### Rebuilding families
Slavery had broken families apart. Relatives were sold, moved and renamed. After emancipation, people searched for them through:
- **newspapers**, such as *The Christian Recorder*, the paper of the AME Church
- **word of mouth**
- the **Freedmen’s Bureau**

### Reading an “information wanted” ad
In 1883, Clarissa Reed placed an ad in a New Orleans newspaper. She was looking for her mother, stepfather and siblings.

| Ask | Answer |
|---|---|
| **When?** | 1883, about eighteen years after slavery ended |
| **Audience?** | Readers and church members who might know the family |
| **Why does it matter?** | It shows both how long the damage lasted and how strong the bonds were |

### Marriage and names
Marriages between enslaved people weren’t legally binding. Many couples had **“jumped the broom”** as a symbol of their union. After abolition, thousands sought **legal marriage**. Many people also took a **new name** to show that they were free.

### A tradition that lasts
The search for lost relatives grew into the tradition of **family reunions**, which celebrate history, music and food today.`,
      blocks: [sort('What does the evidence show?', ['Bureau’s work', 'Search for family', 'New identity'],
        ['A woman asks newspaper readers about a brother sold in 1849', 'Search for family', 'Papers printed many of these notices.'],
        ['An office records the marriages of couples who had jumped the broom', 'Bureau’s work', 'It helped make marriages legal.'],
        ['A man chooses a last name that his enslaver never used', 'New identity', 'A name could represent free status.'],
        ['Teachers open a school for adults and children', 'Bureau’s work', 'Schools were one of its lasting achievements.'],
        ['A son walks to another state after hearing a rumor about his mother', 'Search for family', 'Many people traveled to find relatives.'])],
      precheck: ask('What was the main function of the Freedmen’s Bureau?',
        ['To help formerly enslaved people as they became citizens', 'It gave aid, legalized marriages and set up schools.'],
        ['To return land to former enslavers', 'President Johnson did this. It wasn’t the Bureau’s main function.'],
        ['To run political campaigns', 'It was a federal agency.'],
        ['To enforce Black codes', 'Black codes were state laws that undermined freedom.']),
      checkpoints: [
        ask('Why did so many formerly enslaved couples seek legal marriage?',
          ['Their marriages hadn’t been legally recognized under slavery', 'A legal marriage protected the family and marked their freedom.'],
          ['They needed it to leave the South', 'No such rule existed.'],
          ['The Thirteenth Amendment required it', 'The amendment doesn’t mention marriage.'],
          ['They wanted to end the tradition of jumping the broom', 'The tradition is still practiced.']),
        ask('An ad from 1883 looks for relatives last seen in the 1850s. What claim does it best support?',
          ['African Americans kept working to rebuild families long after slavery ended', 'The date shows how lasting the effort was.'],
          ['The Freedmen’s Bureau was still open in 1883', 'It closed in 1872.'],
          ['Slavery had little effect on families', 'The ad exists because a family was separated.'],
          ['Newspapers refused to help', 'A newspaper printed the ad.'])],
      revisit: 'Freedmen’s Bureau, 1865–1872: food, clothing, marriages, schools. Families searched through newspapers, word of mouth and the Bureau. Legal marriage and new names marked freedom. The search grew into family reunions.',
    },
    {
      id: '3.3', ced: '3.3.A–B', title: 'Black Codes, Land, and Labor', minutes: 8,
      summary: 'Black Codes controlled movement and labor. After President Johnson took back the promise of 40-acre plots, sharecropping, crop liens and convict leasing trapped many African Americans in debt or forced labor.',
      body: String.raw`### Black Codes, 1865–1866
Southern states passed **Black Codes** to bring back the control of the old slave codes. They:
- limited **property ownership**
- required yearly **labor contracts** with very little pay
- fined or jailed people without a contract for **vagrancy**
- let the state take children for unpaid **apprenticeships** without their parents’ consent

### Land promised, then taken back
1. **January 1865:** General Sherman’s **Special Field Orders No. 15** set aside about 400,000 acres between South Carolina and Florida, in plots of **40 acres**.
2. **Later in 1865:** President **Andrew Johnson** revoked the order. The land went back to former owners or was bought by northern investors.
3. **Result:** Black families were evicted or moved into **sharecropping**.

### Three labor systems
| System | How it worked | Why it trapped people |
|---|---|---|
| **Sharecropping** | The landowner gave land and tools and took a large share of the crop | Little was left to save |
| **Crop lien** | Farmers got food and supplies on credit, to be paid from the harvest | The crop often didn’t cover the debt, so it grew |
| **Convict leasing** | Prisons rented out prisoners to landowners and companies | Prisoners weren’t paid, and many had been arrested falsely or for minor charges |

Convict leasing leaned on the **exception** in the 13th Amendment.

### Try the account book
In the simulation, change one thing at a time. Which matters most: the price of cotton, the interest rate, or the landowner’s share?`,
      blocks: [sim('sharecrop-lab'), sort('Which system is it?', ['Black Codes', 'Sharecropping', 'Crop lien', 'Convict leasing'],
        ['A man without a labor contract is fined for vagrancy', 'Black Codes', 'These laws punished people for not having a contract.'],
        ['A family gives half of its cotton to the landowner', 'Sharecropping', 'The rent is a share of the crop.'],
        ['A farmer buys seed on credit against the next harvest', 'Crop lien', 'The future crop is the security for the loan.'],
        ['A prison rents men to a coal company', 'Convict leasing', 'The prison made a profit and the men weren’t paid.'],
        ['A state takes a child for an unpaid apprenticeship', 'Black Codes', 'Parents didn’t have to agree.'])],
      precheck: ask('What happened to the land set aside by Special Field Orders No. 15?',
        ['President Johnson revoked the order, and most families lost the land', 'Many of them then became sharecroppers.'],
        ['It was given to the families for good', 'The order was revoked within the same year.'],
        ['It became public schools', 'It went to former owners and investors.'],
        ['It was sold to pay for the Freedmen’s Bureau', 'That wasn’t the result.']),
      checkpoints: [
        ask('Why did crop liens create a “vicious cycle”?',
          ['The harvest often didn’t pay off the debt, so farmers had to borrow again', 'Each year began with last year’s debt.'],
          ['Farmers were paid too early', 'They had little or no cash at the start.'],
          ['The government forgave the debts every year', 'No such program existed.'],
          ['Landowners gave the land away', 'They kept it.']),
        ask('How were convict leasing and slavery alike, according to the course?',
          ['People worked without pay under harsh conditions', 'The course calls the conditions akin to those of slave labor.'],
          ['Both were illegal in 1900', 'Convict leasing was still legal in many states.'],
          ['Both let workers choose their employer', 'Prisoners had no choice.'],
          ['Both ended with the Fifteenth Amendment', 'That amendment was about voting.'])],
      revisit: 'Black Codes: contracts, vagrancy, limits on property, forced apprenticeships. Field Orders No. 15: 40 acres, revoked by Johnson. Sharecropping takes a share, crop liens build debt, convict leasing uses the 13th Amendment’s exception.',
    },
    {
      id: '3.4', ced: '3.4.A', title: 'The Defeat of Reconstruction', minutes: 6,
      summary: 'After the Compromise of 1877, states wrote segregation into law and blocked Black voters with poll taxes, literacy tests and grandfather clauses. Terror backed this up, and Plessy v. Ferguson (1896) made “separate but equal” legal.',
      body: String.raw`### How it was taken apart
After the **election of 1876** and the **Compromise of 1877**, states began to rewrite their constitutions. Three tools worked together:

| Tool | Examples |
|---|---|
| **Law** | *De jure* segregation (segregation **by law**) in state constitutions |
| **Voting rules** | **Poll taxes, literacy tests, grandfather clauses** |
| **Terror** | Lynching, and violence by groups such as the **Ku Klux Klan** |

### How did states get around the 15th Amendment?
The rules didn’t **mention** race. A **poll tax** kept out poor voters. A **literacy test** let officials decide who passed. A **grandfather clause** excused people whose grandfathers could vote before the war, and that meant white men.

### Plessy v. Ferguson, 1896
A Louisiana law required railroads to provide “equal but separate accommodations.” The Supreme Court **upheld** it. **“Separate but equal”** became the legal basis for segregation in much of American life.

One justice, John Marshall Harlan, disagreed: “Our constitution is color-blind.”

In practice, the ruling legalized separate and **unequal** schools, facilities and rights. It took ***Brown v. Board of Education* (1954)** to begin to undo it.

${steps({ title: 'Why did Reconstruction fail to protect Black voting rights? Build a claim with evidence.', steps: [
        { title: 'Claim with a reason', body: 'Black voting rights collapsed because the federal government stopped enforcing them, which let states use both law and violence.' },
        { title: 'Evidence from law', body: 'After 1877, states added poll taxes, literacy tests and grandfather clauses. None named race, but all were aimed at Black voters.' },
        { title: 'Evidence from violence', body: 'Groups such as the Ku Klux Klan attacked Black voters and officeholders, so even a qualified voter risked his life.' },
        { title: 'Tie it together', body: 'The 15th Amendment was still in the Constitution. What changed was that nobody enforced it.' }],
        answer: 'The strongest evidence shows both sides of the system: rules that looked neutral, and terror that made them work.' })}`,
      blocks: [timeline('From rights to segregation', [[1868, 'The 14th Amendment promises equal protection'], [1870, 'The 15th Amendment protects Black men’s vote'], [1877, 'A political compromise ends Reconstruction'], [1896, 'Plessy v. Ferguson allows “separate but equal”'], [1954, 'Brown v. Board of Education rejects segregated schools']]), cards(['De jure segregation', 'Segregation required by law.'], ['Poll tax', 'A fee to vote. It kept out poor voters.'], ['Grandfather clause', 'Excused men whose grandfathers could vote before the war, so it helped white voters.'], ['Separate but equal', 'The doctrine from Plessy v. Ferguson, 1896.'])],
      precheck: ask('What did the Supreme Court decide in Plessy v. Ferguson?',
        ['Segregated railroad cars were legal if they were “equal”', 'The doctrine spread to schools and other places.'],
        ['Segregated schools were illegal', 'That was Brown v. Board of Education, in 1954.'],
        ['Black men could not vote', 'The case was about railroad cars.'],
        ['Slavery was legal in Louisiana', 'Slavery had ended in 1865.']),
      checkpoints: [
        ask('How could a literacy test block Black voters without mentioning race?',
          ['Officials decided who passed, and they applied the test unequally', 'A rule that looks neutral can be used in a biased way.'],
          ['The test was given only in other languages', 'That isn’t how it worked.'],
          ['The Fifteenth Amendment required it', 'The amendment forbids racial limits on voting.'],
          ['Only women had to take it', 'Women couldn’t vote in most states then.']),
        ask('Which phrase best describes the effect of Plessy v. Ferguson in practice?',
          ['Separate and unequal', 'Black schools and facilities received far fewer resources.'],
          ['Separate and equal', 'This was the promise. It wasn’t the reality.'],
          ['Integrated and equal', 'The ruling allowed segregation.'],
          ['Integrated but unequal', 'The ruling allowed the races to be kept apart.'])],
      revisit: 'Compromise of 1877 ends Reconstruction. Law: de jure segregation. Voting: poll tax, literacy test, grandfather clause. Terror: lynching and the Klan. Plessy, 1896: separate but equal, in practice unequal. Brown, 1954, begins to undo it.',
    },
    {
      id: '3.5', ced: '3.5.A–B', title: 'Jim Crow and the Nadir', minutes: 6,
      summary: 'Jim Crow laws segregated public life and limited Black men’s vote. Scholars call the years from the end of Reconstruction to the Second World War the nadir. Writers such as Ida B. Wells and boycotts of streetcars fought back.',
      body: String.raw`### Jim Crow
**“Jim Crow”** began in the 1830s as an insulting stage character played by a white performer in blackface. The name was later used for **state and local laws** that:
- limited Black men’s **right to vote**
- segregated **hospitals, transportation, schools and cemeteries**

These laws were mostly, **but not only**, in the South. *Plessy v. Ferguson* protected them until the Civil Rights movement of the 1950s and 1960s.

### The nadir
**Nadir** means the lowest point. The historian **Rayford Logan** gave this name to the period between the **end of Reconstruction** and the **start of the Second World War**. It was marked by public racism, lynching and mob violence.

### Ida B. Wells-Barnett
Born into slavery, **Ida B. Wells-Barnett** became a journalist. Lynching was often excused as punishment for crimes. In *A Red Record* (1895) she used **published reports** to show that the excuses were false and that lynching was used to **terrorize** Black people who tried to advance.

In 1892 she wrote that “a Winchester rifle should have a place of honor in every black home.” She meant **self-defense**, because the law gave no protection.

### Ways to resist
| Strategy | Example |
|---|---|
| **Investigate and publish** | Wells’s reports on lynching |
| **Boycott** | Black riders refused to use segregated **trolleys** |
| **Work with the press** | Writers told the public about mistreatment and murder |

The trolley boycotts took place about half a century **before** the Montgomery bus boycott.`,
      blocks: [sort('Jim Crow or resistance?', ['Jim Crow', 'Resistance'],
        ['A city requires separate waiting rooms', 'Jim Crow', 'Public places were segregated by law.'],
        ['Riders walk to work so that they don’t use a segregated trolley', 'Resistance', 'A boycott puts economic pressure on the company.'],
        ['A journalist publishes the facts behind a lynching', 'Resistance', 'Wells exposed false excuses.'],
        ['A cemetery refuses to bury Black residents', 'Jim Crow', 'Segregation reached even cemeteries.'],
        ['A newspaper prints reports that white papers leave out', 'Resistance', 'Activists relied on the press.'],
        ['A polling place turns away a Black teacher', 'Jim Crow', 'The laws limited the right to vote.'])],
      precheck: ask('What does “the nadir” mean in African American Studies?',
        ['The lowest point of American race relations', 'It covers the years from the end of Reconstruction to the Second World War.'],
        ['The high point of Black political power', 'That came earlier, during Reconstruction.'],
        ['A style of jazz', 'It is a term from history.'],
        ['The name of a segregation law', 'It is the name of a period.']),
      checkpoints: [
        ask('How did Ida B. Wells-Barnett challenge lynching?',
          ['She used published reports to show that its excuses were false', 'Evidence was her main tool.'],
          ['She argued cases before the Supreme Court', 'She was a journalist and activist.'],
          ['She advised people not to speak about it', 'She did the opposite.'],
          ['She said that it happened only in the North', 'She documented it mainly in the South.']),
        ask('What do the trolley boycotts show about the nadir?',
          ['African Americans organized resistance even in the worst years', 'Oppression and resistance went on at the same time.'],
          ['Segregation ended before 1910', 'It lasted into the 1960s.'],
          ['Protest began with the bus boycott in Montgomery', 'The trolley boycotts were earlier.'],
          ['Streetcars were never segregated', 'Segregation is what people were protesting.'])],
      revisit: 'Jim Crow: state and local laws that segregated public life. Nadir: from the end of Reconstruction to the Second World War, named by Rayford Logan. Ida B. Wells-Barnett exposed lynching. Resistance: journalism, trolley boycotts, self-defense.',
    },
    {
      id: '3.6', ced: '3.6.A–B', title: 'White Supremacist Violence and the Red Summer', minutes: 7,
      summary: 'In the Red Summer of 1919, more than 30 urban race riots broke out. In 1921 a white mob destroyed Greenwood, Tulsa’s Black Wall Street. African Americans answered with activism, published accounts and armed self-defense.',
      body: String.raw`### The Red Summer, 1919
Between **1917 and 1921**, white supremacists set off a wave of violence. The worst months came in **1919**. The writer **James Weldon Johnson** named them the **Red Summer**. More than **30** urban race riots took place.

| Cause in 1919 | How it raised tension |
|---|---|
| **Global flu pandemic** | Fear and hardship |
| **Competition for jobs** | Soldiers came home, and Black workers were moving to cities |
| **Discrimination against Black veterans** | Men who had fought for the country expected equal treatment and met hostility |

### Tulsa, 1921
**Greenwood**, in Tulsa, Oklahoma, was known as **“Black Wall Street,”** one of the richest Black communities in the country. A mob of white residents and city officials attacked it. More than **1,250 homes and businesses** were destroyed.

**The long-term effect:** violence like this kept many Black families from **passing down wealth and property**. A burned store can’t be inherited.

### Responses
- **Political activism**
- **Published accounts** of the violence
- **Armed self-defense**

Claude McKay, a poet from Jamaica, wrote “If We Must Die” in 1919. It ends:

> Like men we’ll face the murderous, cowardly pack,  
> Pressed to the wall, dying, but fighting back!

“Pack” compares the attackers to wild animals. The speaker keeps his **dignity** and asks others to **resist**, even when they expect to lose.

Violence and the lack of jobs in the South also helped to start the **Great Migration** (3.16). Congress made lynching a federal crime only in **2022**.`,
      blocks: [sort('Cause, event or response?', ['Cause', 'Event', 'Response'],
        ['Competition for jobs after the war', 'Cause', 'It raised tension in the cities.'],
        ['Greenwood is burned', 'Event', 'This was the Tulsa race massacre.'],
        ['Residents take up arms to protect their neighborhood', 'Response', 'Self-defense was one form of resistance.'],
        ['A flu pandemic spreads', 'Cause', 'The course lists it as one factor in 1919.'],
        ['McKay publishes “If We Must Die”', 'Response', 'It calls for dignity and resistance.'],
        ['More than 30 riots break out in one summer', 'Event', 'This was the Red Summer.'])],
      precheck: ask('What was “Black Wall Street”?',
        ['A wealthy Black community in Tulsa, Oklahoma', 'Its name was Greenwood, and a white mob destroyed it in 1921.'],
        ['A bank in New York', 'It was a neighborhood of homes and businesses.'],
        ['A newspaper about business', 'It was a place.'],
        ['A part of Harlem', 'It was in Oklahoma.']),
      checkpoints: [
        ask('How did the destruction of Greenwood affect later generations?',
          ['Families lost homes and businesses that they could have passed down', 'The course links racial violence to lost wealth.'],
          ['It had no effect after 1921', 'Lost property affects children and grandchildren.'],
          ['It ended segregation in Oklahoma', 'Segregation continued.'],
          ['It started the First World War', 'The war had ended in 1918.']),
        ask('In McKay’s poem, what is the effect of calling the attackers a “pack”?',
          ['It presents them as animals and the people under attack as dignified', 'The contrast between men and pack supports the call to fight back.'],
          ['It praises their teamwork', 'They are “murderous” and “cowardly.”'],
          ['It shows that they are lost', 'They are attacking.'],
          ['It describes luggage for a journey', 'The word means a group of hunting animals here.'])],
      revisit: 'Red Summer, 1919: over 30 riots, named by James Weldon Johnson. Causes: flu, jobs, hostility to Black veterans. Tulsa, 1921: over 1,250 homes and businesses destroyed. Responses: activism, published accounts, self-defense. McKay’s poem.',
    },
    {
      id: '3.7', ced: '3.7.A', title: 'The Color Line and Double Consciousness', minutes: 6,
      summary: 'Dunbar’s mask and Du Bois’s Veil stand for Black Americans’ separation from full participation in society. The color line is segregation and discrimination. Double consciousness is the inner conflict they cause, and also a source of insight.',
      body: String.raw`### Two texts, two symbols
| Text | Symbol | Meaning |
|---|---|---|
| **Paul Laurence Dunbar, “We Wear the Mask”** (1895) | **The mask** | Hiding pain behind a smile |
| **W. E. B. Du Bois, *The Souls of Black Folk*** (1903) | **The Veil** | A barrier between Black people and the rest of society |

Dunbar’s poem begins:

> We wear the mask that grins and lies,  
> It hides our cheeks and shades our eyes,

The mask **“lies”** because the smile isn’t real. Notice **“we”**: the speaker talks for a whole people.

### The color line
Du Bois wrote: “The problem of the Twentieth Century is the problem of the color-line.” The **color line** is a metaphor for the racial discrimination and legal segregation that remained **after** slavery.

### Double consciousness
Du Bois described “this sense of always looking at one’s self through the eyes of others.” A person feels a “twoness,” being “an American, a Negro.”

**Double consciousness** is the **internal conflict** felt by a group that a society treats as lower. It has two sides:

| It comes from | It also gives |
|---|---|
| Alienation, racism and discrimination | A way to **examine** the unequal realities of American life |
| Being judged through hostile eyes | **Agency, adaptation and resistance** |

**Don’t stop at the first side.** Strong answers explain both the harm and the insight.

Each chapter of Du Bois’s book opens with lines of music from **spirituals**, which he called “Sorrow Songs.” That choice presents Black culture as worthy of serious study.`,
      blocks: [sort('Which idea does it show?', ['The mask', 'Color line', 'Double consciousness'],
        ['A worker smiles at an insult to keep his job', 'The mask', 'He hides what he feels.'],
        ['A law keeps Black passengers in a separate car', 'Color line', 'It is legalized segregation.'],
        ['A student sees herself with pride and also through the eyes of people who look down on her', 'Double consciousness', 'She holds two views of herself.'],
        ['A bank refuses loans to Black families', 'Color line', 'It is racial discrimination.'],
        ['A man feels that “American” and “Negro” pull him in two directions', 'Double consciousness', 'This is close to Du Bois’s own words.'])],
      precheck: ask('What does “the color line” mean in Du Bois’s writing?',
        ['Racial discrimination and segregation after slavery', 'He called it the problem of the twentieth century.'],
        ['A method of painting', 'It is a metaphor for race in society.'],
        ['The border between two states', 'It isn’t a place on a map.'],
        ['A line of railroad cars', 'Railroad cars were segregated, but the phrase is much wider.']),
      checkpoints: [
        ask('Which statement gives both sides of double consciousness?',
          ['It is a painful conflict caused by racism, and it also helps people see society’s inequalities', 'The course says that it fostered agency, adaptation and resistance.'],
          ['It is only a sign of weakness', 'This leaves out its insight.'],
          ['It means speaking two languages', 'It is about how people see themselves.'],
          ['It disappeared when slavery ended', 'Du Bois described it in 1903.']),
        ask('Why does Dunbar’s mask “lie”?',
          ['The smile hides pain that racism causes', 'What the world sees is different from what people feel.'],
          ['The speaker enjoys tricking friends', 'The mask is needed for protection.'],
          ['It is worn in a theater', 'It is a symbol.'],
          ['It shows the speaker’s real feelings', 'It hides them.'])],
      revisit: 'Dunbar, 1895: the mask hides pain. Du Bois, 1903: the Veil, the color line, double consciousness. Double consciousness harms and also gives insight, agency and resistance. Spirituals open his chapters.',
    },
    {
      id: '3.8', ced: '3.8.A–B', title: 'Lifting as We Climb: Uplift and Black Women’s Leadership', minutes: 7,
      summary: 'Booker T. Washington put industrial education and economic progress first. W. E. B. Du Bois demanded liberal arts education and civil rights. Black women led clubs, schools, churches and unions, and fought for suffrage.',
      body: String.raw`### Racial uplift
**Racial uplift** means social advancement for the whole community. Leaders agreed on the goal and argued about the way.

| | Booker T. Washington | W. E. B. Du Bois |
|---|---|---|
| **Education** | Industrial and vocational | Liberal arts |
| **Rights** | Economic progress **before** political rights | Civil rights **now** |
| **Place** | Stay in the South | A national civil rights agenda |

In the **Atlanta Exposition Address (1895)**, Washington said: “Cast down your bucket where you are.” He told a mostly white audience: “In all things that are purely social we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress.”

**Think about the audience.** Washington was speaking to white southerners at the height of racial violence. His moderate tone was partly a strategy.

### Black women lead
- **Anna Julia Cooper** wrote *A Voice from the South* (1892). She argued that Black women’s progress lifts everyone: “When and where I enter … then and there the whole Negro race enters with me.”
- **Nannie Helen Burroughs**, the daughter of enslaved people, founded a school for women and girls in Washington, DC, in 1909. The course also credits her with helping to establish the **National Association of Colored Women (1896)**.
- Black women **entered the workforce**, organized **labor unions**, ran **clubs** and church groups that fought stereotypes, and worked for **suffrage**.

“Lifting as we climb” was the motto of the National Association of Colored Women.

### “Lift Every Voice and Sing,” 1900
**James Weldon Johnson** wrote the words and his brother J. Rosamond Johnson wrote the music. It became known as the **Black National Anthem**. It looks back and forward at once: “Sing a song full of the hope that the present has brought us.”`,
      blocks: [sort('Whose idea is it?', ['Washington', 'Du Bois', 'Cooper'],
        ['Learn a trade first, and political rights will follow', 'Washington', 'He put economic progress first.'],
        ['Universities should train leaders in the liberal arts', 'Du Bois', 'He wanted a full education and civil rights.'],
        ['When Black women advance, the whole race advances', 'Cooper', 'This is the main claim of A Voice from the South.'],
        ['“Cast down your bucket where you are”', 'Washington', 'He told people to stay in the South and build there.'],
        ['Demand civil rights now', 'Du Bois', 'He rejected the idea of waiting.'],
        ['Histories that leave out Black women are incomplete', 'Cooper', 'She wrote about whose voices are missing.'])],
      precheck: ask('What did Booker T. Washington suggest that African Americans focus on first?',
        ['Industrial education and economic progress', 'He thought that political rights could come later.'],
        ['Moving to Africa', 'Marcus Garvey led a Back-to-Africa movement.'],
        ['A liberal arts education', 'Du Bois argued for this.'],
        ['Armed rebellion', 'His message was moderate.']),
      checkpoints: [
        ask('What is the main difference between Washington and Du Bois?',
          ['Whether civil rights should wait for economic progress', 'Washington would wait. Du Bois would not.'],
          ['Whether African Americans should have an education', 'Both strongly supported education.'],
          ['Whether slavery should have ended', 'Both opposed slavery.'],
          ['Whether women should go to school', 'That wasn’t the center of their debate.']),
        ask('Why is the audience important when you analyze the Atlanta Exposition Address?',
          ['Washington was speaking to many white southerners and chose a moderate message', 'Audience helps to explain his tone and what he left unsaid.'],
          ['The speech was given only to his students', 'It was a public address at an exposition.'],
          ['The audience wrote the speech', 'Washington wrote it.'],
          ['Audience never affects a source', 'Speakers shape their words for their listeners.'])],
      revisit: 'Washington: industrial education, economy first, 1895. Du Bois: liberal arts, civil rights now. Cooper: “When and where I enter.” Burroughs: school in 1909, NACW. Women led clubs, unions, churches and suffrage. Black National Anthem, 1900.',
    },
    {
      id: '3.9', ced: '3.9.A', title: 'Black Organizations and Institutions', minutes: 5,
      summary: 'Shut out of white institutions, African Americans built their own: newspapers, churches, banks and businesses. Madam C. J. Walker sold products that celebrated Black beauty and gave to community causes.',
      body: String.raw`### Build your own
African Americans were excluded from much of American society. In response, they created businesses and organizations that served Black customers and made communities more **self-sufficient**.

| Institution | What it gave |
|---|---|
| **The Black press** | Local and national news, a record of community life, a way to **protest** |
| **Black churches** | Safe spaces for organizing, worship and culture, and training for **leaders** |
| **Banks** | Savings and loans for people whom white banks refused |
| **Businesses** | Jobs, products and money for the community |

### Key names
- *Freedom’s Journal* (**1827**) was the first African American newspaper. The *Chicago Defender* (**1905**) later encouraged people to move north.
- The **African Methodist Episcopal (AME) Church**, founded in **1816**, was the first Black Christian denomination in the United States. The number of Black churches grew quickly after Reconstruction.
- **Citizens Savings Bank and Trust** in Nashville, founded in **1904** as the One Cent Savings Bank, is the oldest Black-owned bank that has never stopped operating.

### Madam C. J. Walker
**Madam C. J. Walker** sold hair and beauty products made for Black women. The course calls her the first woman millionaire in the United States. Her business:
1. highlighted the **beauty** of Black people
2. gave thousands of women **work** as sales agents
3. paid for **philanthropy**

A photograph from 1924 shows a **convention of Walker agents** at her mansion. It is evidence of a national network of Black businesswomen.`,
      blocks: [cards(['Freedom’s Journal', 'The first African American newspaper, 1827.'], ['AME Church', 'The first Black Christian denomination in the United States, 1816.'], ['Madam C. J. Walker', 'Entrepreneur whose beauty products and agents built Black economic power.'], ['Citizens Savings Bank and Trust', 'Began in 1904 as the One Cent Savings Bank.'], ['The Black press', 'News, community life and protest.']), sort('Which institution did it?', ['Press', 'Church', 'Business'],
        ['Published reports on lynching across the country', 'Press', 'Protest was one of its main roles.'],
        ['Gave future activists their first chance to lead', 'Church', 'Leadership grew there.'],
        ['Hired women as traveling sales agents', 'Business', 'Walker’s company did this.'],
        ['Offered a safe place for a political meeting', 'Church', 'Churches were centers for organizing.'],
        ['Told readers about jobs in Chicago', 'Press', 'The Defender supported migration.'])],
      precheck: ask('Why did many African Americans create their own banks, papers and businesses?',
        ['They were excluded from much of American society', 'These institutions made communities more self-sufficient.'],
        ['The federal government ordered them to', 'Communities took the initiative.'],
        ['They wanted segregation laws', 'They were responding to exclusion.'],
        ['There were no other businesses', 'Many existed but refused Black customers.']),
      checkpoints: [
        ask('How did Black churches support political change?',
          ['They were safe places to organize and to develop leaders', 'Activists, musicians and politicians got their start there.'],
          ['They stayed out of community life', 'They were at the center of it.'],
          ['They were run by state governments', 'They were independent.'],
          ['They printed money', 'Banks and businesses served economic needs.']),
        ask('What does the photograph of Walker’s agents best support?',
          ['Black women built a national business network', 'It shows many professional women who came together for their work.'],
          ['Black women couldn’t work outside the home', 'It shows the opposite.'],
          ['Walker had no employees', 'It shows a large group of agents.'],
          ['The company sold only to white customers', 'It served Black women.'])],
      revisit: 'Exclusion led to self-sufficiency. Press: Freedom’s Journal 1827, Chicago Defender 1905. Church: AME 1816, safe space and leadership. Bank: 1904, Nashville. Madam C. J. Walker: beauty, jobs, philanthropy.',
    },
    {
      id: '3.10', ced: '3.10.A–B', title: 'HBCUs and Black Education', minutes: 6,
      summary: 'Most HBCUs were founded after the Civil War. Fisk stood for the liberal arts and Tuskegee for vocational training. They trained most Black college graduates, supported scholarship and activism, and sent spirituals around the world.',
      body: String.raw`### How they began
Colleges shut out Black students, so African Americans built their own. Most **historically Black colleges and universities (HBCUs)** were founded **after the Civil War**.

| Step | Example |
|---|---|
| **First private colleges**, set up largely by white philanthropists | **Cheyney** (Pennsylvania, 1837) was the first HBCU |
| **First owned and run by African Americans** | **Wilberforce** (Ohio, 1856), founded by leaders of the AME Church |
| **Land-grant colleges** | The **Second Morrill Act (1890)** led to **18** more |

The **Second Morrill Act** gave states a choice: show that race isn’t a factor in admission, or create **separate** schools for Black students. Many states chose separate schools.

### Two models
- **Liberal arts:** **Fisk University**
- **Vocational and industrial:** **Tuskegee Institute**

This is the debate between Du Bois and Washington (3.8) in the form of real schools.

### What they changed
- HBCUs were the **main providers** of higher education to African Americans until the Black campus movement of the 1960s.
- They opened professions and helped many people **rise out of poverty**.
- They made space for **cultural pride, scholarship and activism**.
- Today they are about **3%** of US colleges, but **40%** of Black members of Congress and **80%** of Black judges graduated from one, according to the course.

### Two more traditions
- **Black Greek-letter organizations (BGLOs)** grew at HBCUs **and** at mostly white colleges. They support self-improvement, leadership and lifelong **service**.
- The **Fisk Jubilee Singers** toured the world and introduced audiences to **spirituals**.`,
      blocks: [sort('Which school or group is it?', ['Wilberforce', 'Fisk', 'Tuskegee', 'BGLOs'],
        ['The first university fully owned and run by African Americans', 'Wilberforce', 'AME leaders founded it.'],
        ['George Washington Carver taught agricultural science here', 'Tuskegee', 'It followed the vocational model.'],
        ['Its choir took spirituals around the world', 'Fisk', 'They were the Jubilee Singers.'],
        ['Members collect food for charity as part of lifelong service', 'BGLOs', 'Service is one of their main goals.'],
        ['The course’s example of the liberal arts model', 'Fisk', 'Tuskegee is the example of the other model.'])],
      precheck: ask('When were most HBCUs founded?',
        ['After the Civil War', 'Only a few, such as Cheyney and Wilberforce, are older.'],
        ['Before the American Revolution', 'The first dates from 1837.'],
        ['During the 1960s', 'By then they had taught students for about a century.'],
        ['After the year 2000', 'They are much older.']),
      checkpoints: [
        ask('How did the Second Morrill Act lead to new HBCUs?',
          ['States that kept race as a factor had to create separate schools for Black students', 'Eighteen land-grant HBCUs were set up.'],
          ['It closed all segregated colleges', 'It allowed separate schools.'],
          ['It paid Black students to study in Europe', 'It dealt with colleges in the states.'],
          ['It ended the vocational model', 'Many land-grant schools were vocational.']),
        ask('HBCUs are about 3% of US colleges but count 80% of Black judges among their graduates. What does this suggest?',
          ['HBCUs have had a very large effect on Black professional life', 'Their share of graduates in the profession is far larger than their share of colleges.'],
          ['Most US judges attended an HBCU', 'The figure is about Black judges only.'],
          ['HBCUs teach only law', 'They teach many subjects.'],
          ['There are more HBCUs than other colleges', 'They are about 3% of colleges.'])],
      revisit: 'Cheyney 1837, Wilberforce 1856 (owned and run by African Americans), Second Morrill Act 1890 (18 schools). Fisk: liberal arts. Tuskegee: vocational. BGLOs: service. Jubilee Singers: spirituals. Large effect on professions.',
    },
    {
      id: '3.11', ced: '3.11.A', title: 'The New Negro Movement and the Harlem Renaissance', minutes: 6,
      summary: 'The New Negro movement encouraged African Americans to define themselves and speak up politically. It included the Harlem Renaissance, a flowering of Black art, literature and thought in the 1920s and 1930s.',
      body: String.raw`### The New Negro
In the middle of the nadir’s violence, the **New Negro movement** asked African Americans to **define their own identity** and to **advocate** for themselves.

It aimed at a **Black aesthetic**: art that draws on Black life and history and doesn’t copy white standards.

### How the terms fit together
| Term | What it is |
|---|---|
| **New Negro movement** | The **larger** movement, political **and** cultural, from the late 1800s on |
| **Harlem Renaissance** | **Part** of it: literature, art and ideas in the 1920s and 1930s |

### Counternarratives
Blues, jazz, painting and literature served as **counternarratives**: they answered racist stereotypes with a different story. The new art also reflected **migration** from the South to cities in the North and Midwest.

### Two key texts
**Alain Locke**, *The New Negro* (1925). Locke was the first African American Rhodes Scholar. He described the migration as “a deliberate flight not only from countryside to city, but from medieval America to modern.” He told young artists that they didn’t have to **represent** the whole race. What mattered was an inner change of spirit.

**Langston Hughes**, “The Negro Artist and the Racial Mountain” (1926). Hughes criticized Black artists who wanted to be seen as white. The “mountain” is the pressure to follow white standards. He wanted artists to express themselves **without fear or shame**.

### Compare
Locke and Hughes both want **self-definition**. Locke stresses an inner shift in outlook. Hughes stresses everyday Black life, including jazz and the speech of ordinary people.`,
      blocks: [sort('Which one fits?', ['Locke', 'Hughes', 'Both'],
        ['Edited The New Negro in 1925', 'Locke', 'The book gathered essays, poetry and art.'],
        ['Wrote about a “racial mountain” that stands in the artist’s way', 'Hughes', 'The mountain is pressure to follow white standards.'],
        ['Wanted Black artists to define themselves', 'Both', 'Self-definition is the center of the movement.'],
        ['Saw migration as a move from “medieval America to modern”', 'Locke', 'He linked the city to a new way of thinking.'],
        ['Found art in jazz and in the lives of ordinary people', 'Hughes', 'He valued everyday Black culture.'])],
      precheck: ask('How are the New Negro movement and the Harlem Renaissance related?',
        ['The Harlem Renaissance was part of the New Negro movement', 'The larger movement was political and cultural.'],
        ['They are unrelated', 'The first includes the second.'],
        ['The Harlem Renaissance ended the New Negro movement', 'It was one of its high points.'],
        ['Both took place before the Civil War', 'They belong to the late 1800s and early 1900s.']),
      checkpoints: [
        ask('What is a counternarrative?',
          ['A story or work of art that answers a stereotype', 'New Negro artists used music, art and literature in this way.'],
          ['A repeat of a stereotype', 'It challenges the stereotype.'],
          ['A record of a debt', 'That is an account book.'],
          ['A law about publishing', 'The word is about ideas and stories.']),
        ask('What does Hughes’s “racial mountain” stand for?',
          ['Pressure on Black artists to follow white standards', 'He wanted them to climb over it and be themselves.'],
          ['A real mountain in Harlem', 'It is a metaphor.'],
          ['The success of jazz', 'Jazz was one of the forms he praised.'],
          ['The journey north by train', 'That is the Great Migration.'])],
      revisit: 'New Negro movement: self-definition, racial pride, politics and culture. Harlem Renaissance is part of it. Black aesthetic, counternarratives. Locke, 1925: inner shift. Hughes, 1926: racial mountain, everyday life, no fear or shame.',
    },
    {
      id: '3.12', ced: '3.12.A', title: 'Photography and Social Change', minutes: 5,
      summary: 'Black photographers answered racist images with pictures of real life. James Van Der Zee showed Harlem’s dignity and style, and Du Bois’s exhibit at the 1900 Paris Exposition combined photographs with data.',
      body: String.raw`### Why photographs?
Racist drawings and postcards were used to **justify** Jim Crow and mistreatment. Scholars, artists and activists used **photography** to answer them. Their work was grounded in:
- the beauty of **everyday** Black life
- **history** and folk culture
- pride in **African heritage**

### James Van Der Zee
**James Van Der Zee** photographed Harlem, especially its Black middle class. He used **props**, including luxury items, and careful **poses**. His pictures show work, study, worship, sport and home life.

| Photograph | What to notice |
|---|---|
| *Garveyite Family, Harlem* (1924) | A formal family portrait linked to Marcus Garvey’s movement: pride and discipline |
| *Swimming Team, Harlem* (1925) | Leisure and teamwork |
| *Couple, Harlem* (1932) | Wealth and style: a couple in fur coats with a luxury car |

### Paris, 1900
For the **Paris Exposition**, **W. E. B. Du Bois** curated the *Exhibit of American Negroes*. It had more than **300 photographs** and dozens of **charts** in English and French. Pictures showed people, and data showed progress.

${steps({ title: 'How does Couple, Harlem (1932) work as a counternarrative?', steps: [
        { title: 'Describe', body: 'A Black couple in fur coats pose with a shining luxury car on a Harlem street.' },
        { title: 'Context', body: 'It was made during the nadir, when many popular images mocked Black people, and during the Great Depression.' },
        { title: 'Purpose', body: 'Van Der Zee posed his subjects to show elegance and confidence.' },
        { title: 'Significance', body: 'The picture answers racist stereotypes with an image of dignity and success that the couple helped to shape.' }],
        answer: 'Move from what you see, to when it was made, to why, to what it changes. Description alone isn’t analysis.' })}`,
      blocks: [sort('Van Der Zee or the Paris exhibit?', ['Van Der Zee', 'Paris exhibit'],
        ['Data charts in English and French', 'Paris exhibit', 'Du Bois used sociology as evidence.'],
        ['Portraits of Harlem families with props', 'Van Der Zee', 'He arranged poses and objects with care.'],
        ['Organized by W. E. B. Du Bois', 'Paris exhibit', 'He was its curator.'],
        ['Photographs of a swimming team in 1925', 'Van Der Zee', 'He recorded leisure as well as work.'],
        ['Seen by an international audience at a world’s fair', 'Paris exhibit', 'It gave the movement a global reach.'])],
      precheck: ask('Why did Black activists and artists turn to photography?',
        ['To counter racist images', 'Those images were used to justify mistreatment.'],
        ['Because painting was illegal', 'Artists painted as well.'],
        ['To replace newspapers', 'Newspapers often printed photographs.'],
        ['To record only famous people', 'Everyday life was a main subject.']),
      checkpoints: [
        ask('Why does it matter that Van Der Zee used poses and luxury props?',
          ['They helped people present themselves with dignity and style', 'The choices are part of the picture’s purpose.'],
          ['They prove that everyone in Harlem was rich', 'Props show how people wanted to be seen, and not what all of them owned.'],
          ['They hide the people in the pictures', 'The people are the center.'],
          ['They show that the photographs are worthless as sources', 'The choices tell us about values and purpose.']),
        ask('What did the charts add to the photographs at the 1900 exhibit?',
          ['Data as evidence of Black progress and diversity', 'The charts were based on sociological research.'],
          ['Jokes for visitors', 'The exhibit was serious research.'],
          ['Prices for the photographs', 'The charts showed social data.'],
          ['Maps of Paris', 'They were about African Americans.'])],
      revisit: 'Photography answered racist images. Van Der Zee: Harlem, poses and props, dignity, everyday life. Paris, 1900: Du Bois’s exhibit, over 300 photographs plus charts. Analysis: describe, context, purpose, significance.',
    },
    {
      id: '3.13', ced: '3.13.A', title: 'Envisioning Africa in Harlem Renaissance Poetry', minutes: 5,
      summary: 'Harlem Renaissance poets explored both connection to and distance from Africa. Gwendolyn Bennett used vivid images to answer stereotypes, and Countee Cullen asked what Africa could mean to someone three centuries away from it.',
      body: String.raw`### Connection and detachment
Slavery and colonialism had cut African Americans off from their ancestors’ homelands. Harlem Renaissance writers explored **both** feelings:
- **connection** to African heritage
- **detachment** from a place they had never seen

### Two poems with one title
| | Gwendolyn Bennett, “Heritage” (1922) | Countee Cullen, “Heritage” (1925) |
|---|---|---|
| **Approach** | A series of wishes to see and hear Africa | A question, and an inner struggle |
| **Images** | Palm trees, dancers, rivers | Sun, jungle, birds, and rain at night |
| **Feeling** | Longing and pride | Doubt, desire and conflict |

Cullen’s poem opens with a question:

> What is Africa to me:

He calls himself “three centuries removed” from the places his ancestors loved.

### Two jobs for imagery
1. **Counter stereotypes.** Popular culture showed Africa as ugly or savage. These poets made its people and landscapes **beautiful**.
2. **Explore identity.** The poems use **personal reflection** to ask how Africa belongs to African American identity.

### Read with care
The Africa in these poems is **imagined**. That isn’t a mistake. The poets are writing about their **relationship** to Africa, and a gap in knowledge is part of the subject. Some of Cullen’s images even repeat ideas of a wild Africa, and his speaker struggles with them.`,
      blocks: [sort('Connection or detachment?', ['Connection', 'Detachment'],
        ['The speaker wants to hear songs from the land of ancestors', 'Connection', 'The wish expresses a bond.'],
        ['The speaker says that three centuries separate them', 'Detachment', 'Time and slavery created distance.'],
        ['African landscapes are described with pride', 'Connection', 'Beauty answers a stereotype.'],
        ['The speaker asks what Africa can mean to someone who has never been there', 'Detachment', 'The question shows distance.'],
        ['The poet feels a drumbeat in the blood', 'Connection', 'Heritage is felt in the body.'])],
      precheck: ask('Why did some Harlem Renaissance poets write about Africa?',
        ['To explore their heritage and answer negative stereotypes', 'Poems could show both pride and distance.'],
        ['To report news from the continent', 'The poems are personal and imaginative.'],
        ['To support colonial rule', 'They were responding to the harm it had done.'],
        ['Because they had all been born there', 'Most had never seen it.']),
      checkpoints: [
        ask('What does Cullen’s question “What is Africa to me” suggest?',
          ['His link to Africa is important but uncertain', 'The poem explores the question and doesn’t give a simple answer.'],
          ['He has no interest in Africa', 'The whole poem is about it.'],
          ['He is asking for travel directions', 'The question is about identity.'],
          ['He plans to write a geography book', 'It is a reflection on heritage.']),
        ask('How can a beautiful image of an African landscape be a political choice?',
          ['It answers stereotypes that showed Africa as savage or ugly', 'Imagery can challenge a harmful story.'],
          ['It gives voters instructions', 'The effect is on ideas.'],
          ['It hides the poet’s opinion', 'It expresses one.'],
          ['Images have no meaning in poetry', 'They carry much of the meaning.'])],
      revisit: 'Bennett and Cullen both wrote “Heritage.” Bennett: longing and pride. Cullen: “What is Africa to me,” doubt and conflict. Two feelings: connection and detachment. Imagery counters stereotypes and explores identity.',
    },
    {
      id: '3.14', ced: '3.14.A–B', title: 'Black Performance in Music, Theater, and Film', minutes: 6,
      summary: 'Blues grew from slavery and turned electric as people moved north. Jazz began in New Orleans and changed with migration. Radio and record labels spread both, and Black performers starred in cabarets, on Broadway and in film.',
      body: String.raw`### Why the audience grew
The **Harlem Renaissance** and the **Jazz Age** opened doors for Black record labels, musicians and singers. **Radio** carried blues, gospel and jazz across the nation.

### Blues and jazz
| | Blues | Jazz |
|---|---|---|
| **Roots** | Slavery; **acoustic** music in the South | Black communities in **New Orleans** |
| **Later** | **Electric** blues in northern cities | New styles in the North, Midwest and West |
| **Know this** | Despair and hope, love and loss | Often called the United States’ most distinctive contribution to the arts |

**Blues techniques:**
- **repetition**
- **call and response**: one voice or instrument answers another
- **vernacular language**: the everyday speech of a community

**The pattern to remember:** when people moved, the music changed. Migration is a cause you can use in an essay.

### On stage and screen
- Black performers did well in **cabarets**, on **Broadway** and in **film**.
- ***Cabin in the Sky***, on Broadway in 1940 and in film in 1943, was a musical with an **all-Black cast**.
- **Ethel Waters** starred in the film. She was also the first African American to star in her own television show (**1939**).
- **Katherine Dunham** danced in the stage version.
- **Duke Ellington** made the short film *Symphony in Black* (1934), with scenes of work, love and worship.

All-Black films gave performers leading roles that they were refused elsewhere. Hollywood studios still controlled them, and many roles followed stereotypes. You can argue **both** points.`,
      blocks: [sort('Blues, jazz or both?', ['Blues', 'Jazz', 'Both'],
        ['Began in New Orleans', 'Jazz', 'It developed among Black communities there.'],
        ['Has its roots in slavery and began as acoustic music in the South', 'Blues', 'The electric version came later.'],
        ['Changed when musicians moved to northern cities', 'Both', 'Migration reshaped both forms.'],
        ['Ranges from big band to free jazz', 'Jazz', 'It keeps changing today.'],
        ['Reached the whole country on the radio', 'Both', 'Radio spread gospel too.'],
        ['Became electric during the Great Migration', 'Blues', 'City clubs needed a louder sound.'])],
      precheck: ask('What is call and response?',
        ['One voice or instrument answers another', 'It is common in blues and has older roots.'],
        ['A phone call to a radio station', 'It is a musical technique.'],
        ['A song without words', 'It can have words.'],
        ['A dance from Broadway', 'It describes how music is performed.']),
      checkpoints: [
        ask('How did the Great Migration change the blues?',
          ['An electric version developed in northern cities', 'The music began as an acoustic form in the South.'],
          ['The blues disappeared', 'It reached a larger audience.'],
          ['The blues moved from New York to Mississippi', 'The movement was from South to North.'],
          ['It lost its emotion', 'Strong emotion remained at its center.']),
        ask('Which claim about all-Black Hollywood musicals is the most careful?',
          ['They gave Black performers leading roles, though studios still controlled the stories', 'It gives credit and also states a limit.'],
          ['They ended racism in film', 'Stereotypes and exclusion continued.'],
          ['They had no Black performers', 'The casts were all Black.'],
          ['They had no effect on American culture', 'They reached large audiences.'])],
      revisit: 'Radio and labels widened the audience. Blues: roots in slavery, acoustic to electric. Jazz: New Orleans, new styles with migration. Techniques: repetition, call and response, vernacular. Ethel Waters, Cabin in the Sky, Duke Ellington.',
    },
    {
      id: '3.15', ced: '3.15.A–B', title: 'Black History Education and African American Studies', minutes: 6,
      summary: 'Schools taught that Black people had contributed nothing. New Negro writers and teachers answered with research. Schomburg, Du Bois, Hurston and Woodson built a tradition that is much older than African American Studies departments.',
      body: String.raw`### The problem
New Negro educators believed that US schools taught students that Black people had made **no meaningful cultural contributions**. They wanted African Americans to become **agents of their own education**.

Carter G. Woodson made this argument in ***The Mis-Education of the Negro*** (1933): schooling that ignores a people’s history teaches them to think less of themselves.

Arturo Schomburg made a related point in “The Negro Digs Up His Past” (1925): recovering the past is needed to build a future.

### A long tradition
African American Studies became a college field in the **late 1960s**. The **Black intellectual tradition** began about **two centuries earlier**.

| Who or what | Contribution |
|---|---|
| **African Free School** (New York, late 1700s) | Taught children of enslaved and free Black families; prepared early abolitionists |
| **Arturo Schomburg** | A collection of books and documents that became the **Schomburg Center** |
| **W. E. B. Du Bois** | Some of the first **sociological** surveys of African Americans |
| **Zora Neale Hurston** | **Anthropology**: recorded Black culture and speech |
| **Carter G. Woodson** | Founded **Negro History Week** (1926), which became **Black History Month** |

### Who was Schomburg?
He was a Black Puerto Rican **bibliophile** (a collector of books). His collection included letters of Toussaint L’Ouverture, newspapers published by Frederick Douglass, and poems by Phillis Wheatley. It is itself an argument: these documents **prove** that Black history exists.`,
      blocks: [sort('Who did it?', ['Schomburg', 'Woodson', 'Hurston', 'Du Bois'],
        ['Collected books and letters that became a research center', 'Schomburg', 'The center is part of the New York Public Library.'],
        ['Founded the week that became Black History Month', 'Woodson', 'He was a historian.'],
        ['Recorded folk stories and everyday speech', 'Hurston', 'She worked as an anthropologist.'],
        ['Ran some of the first sociological surveys of African Americans', 'Du Bois', 'He used data as evidence.'],
        ['Wrote The Mis-Education of the Negro', 'Woodson', 'He criticized what schools taught.'])],
      precheck: ask('When did the Black intellectual tradition begin, according to the course?',
        ['About two centuries before African American Studies became a college field', 'It goes back to the 1700s.'],
        ['In the late 1960s', 'That is when the college field was formally introduced.'],
        ['In 1926', 'That is when Negro History Week began.'],
        ['In the year 2000', 'It is far older.']),
      checkpoints: [
        ask('What is the main claim of The Mis-Education of the Negro?',
          ['Schools that ignore Black history harm Black students', 'Woodson wanted students to learn about their own past.'],
          ['Black students shouldn’t go to school', 'He wanted better education.'],
          ['History isn’t an important subject', 'He spent his life on it.'],
          ['Schools already taught Black history well', 'He argued the opposite.']),
        ask('Why was Schomburg’s collection a form of argument?',
          ['Its documents showed that people of African descent had a rich history', 'The evidence answered the claim that they had none.'],
          ['It contained only his own essays', 'It held rare works by many people.'],
          ['It was kept secret', 'It went to a public library.'],
          ['It proved that schools taught Black history', 'It was a response to schools that did not.'])],
      revisit: 'Schools denied Black contributions; New Negro educators answered. African Free School, Schomburg’s collection, Du Bois’s surveys, Hurston’s anthropology, Woodson’s Negro History Week (1926) and Mis-Education (1933). The field followed in the 1960s.',
    },
    {
      id: '3.16', ced: '3.16.A–B', title: 'The Great Migration', minutes: 9,
      summary: 'From the 1910s to the 1970s, about six million African Americans left the South for the North, Midwest and West. War jobs pulled them; violence, floods and boll weevils pushed them. Cities and Black culture changed.',
      body: String.raw`### Push and pull
**Six million** African Americans moved in waves from the 1910s to the 1970s, one of the largest internal migrations in US history.

| Push (away from the South) | Pull (toward the North, Midwest and West) |
|---|---|
| Lynching and racial violence | **Factory jobs** during both world wars |
| Floods, **boll weevils** and spoiled crops | Hope of safety and better schools |
| Low pay and little power | Family and friends who had already gone |

**What made it possible?** New **railways**, and the **Black press**, which printed encouragement and advice.

### Effects
- **Cities:** New York, Chicago, Pittsburgh and Los Angeles gained Black southern culture, and a **shared culture** grew across the country.
- **People:** African Americans changed from a mostly **rural** to a mostly **urban** population.
- **The South:** employers lost cheap labor. Some resisted by having migrants **arrested** unjustly.
- **New groups:** the **National Urban League** (New York, 1910) helped newcomers find housing and jobs.

Jacob Lawrence painted the story in ***The Migration Series*** (1940–1941). Panel 1 shows a crowd at a station pressing toward gates marked with northern cities.

### Read the data
| Census | Black Americans in the South | Share of all |
|---|---|---|
| **1910** | 8,749,427 | 89% |
| **1970** | 11,969,961 | 53% |

${steps({ title: 'The South’s Black population grew, yet its share fell. How can both be true?', steps: [
        { title: 'Compare the counts', body: 'From 1910 to 1970, the number in the South rose from about 8.7 million to about 12.0 million.' },
        { title: 'Compare the totals', body: 'The number in the whole country rose faster, from about 9.8 million to about 22.6 million.' },
        { title: 'Explain', body: 'Births added people in the South while millions left. Those who left, and their children, are counted in other regions.' },
        { title: 'State a limit', body: 'A census shows where people live on one day. It doesn’t show who moved, when, or why.' }],
        answer: 'Always check whether a table shows a count or a share. A count can rise while a share falls.' })}`,
      blocks: [sim('great-migration-lab'), sort('Push, pull, or made it possible?', ['Push', 'Pull', 'Made it possible'],
        ['A boll weevil destroys the cotton crop', 'Push', 'Environmental damage left many people poor.'],
        ['A factory in Detroit needs workers during the war', 'Pull', 'War caused labor shortages in the North.'],
        ['A newspaper prints train times and advice', 'Made it possible', 'The Black press guided migrants.'],
        ['A lynching goes unpunished', 'Push', 'Families left for safety.'],
        ['A railroad line links Mississippi to Chicago', 'Made it possible', 'Trains gave people a way to travel.'],
        ['A cousin writes that her children go to a better school', 'Pull', 'Letters told families about opportunities.'])],
      precheck: ask('About how many African Americans took part in the Great Migration?',
        ['Six million', 'They moved between the 1910s and the 1970s.'],
        ['Six thousand', 'This is far too small.'],
        ['140,000', 'This is close to the number of Afro-Caribbean immigrants from 1899 to 1937.'],
        ['Sixty million', 'This is more than the whole Black population of the time.']),
      checkpoints: [
        ask('Why did the world wars increase migration to northern cities?',
          ['Industry faced labor shortages, so more jobs opened to Black workers', 'War cut the supply of workers and raised demand for goods.'],
          ['The government moved families by force', 'People chose to move.'],
          ['Farm wages in the South rose above factory wages', 'Low pay was one reason to leave.'],
          ['Railroads stopped running', 'Trains made the migration possible.']),
        ask('The South’s share of Black Americans fell from 89% to 53% between 1910 and 1970. Which conclusion does this support best?',
          ['Black Americans became spread much more widely across the country', 'Nearly half lived in other regions by 1970.'],
          ['The South’s Black population fell by 36%', 'A share isn’t a count. The number in the South rose.'],
          ['All migrants went to New York', 'The figures don’t show where they went.'],
          ['Violence was the only cause', 'The figures don’t show causes.'])],
      revisit: 'Six million people, 1910s–1970s. Push: violence, floods, boll weevils, low pay. Pull: war jobs, safety, schools. Railways and the Black press made it possible. Rural to urban. Urban League, 1910. Lawrence’s Migration Series. South: 89% to 53%.',
    },
    {
      id: '3.17', ced: '3.17.A–B', title: 'Afro-Caribbean Migration', minutes: 5,
      summary: 'More than 140,000 Afro-Caribbean immigrants came between 1899 and 1937, most of them to Florida and New York. They brought new religions, languages and radical ideas, along with some tension.',
      body: String.raw`### Why they came
Two causes, both linked to the wider world:
1. **Caribbean economies declined** during the First World War.
2. **US power grew** in the Caribbean, for example with the **Panama Canal** (1903).

People came for **economic, political and educational** opportunities. More than **140,000** arrived between **1899 and 1937**. Most settled in **Florida** and **New York**.

### Effects on Black communities
| Effect | Example |
|---|---|
| **Tension** | Competition for jobs, and differences in customs |
| **New blends of culture** | Music, food and festivals |
| **Religious diversity** | Many were **Catholic, Anglican or Episcopalian** |
| **Language diversity** | Some came from islands where English isn’t the main language |
| **Radical ideas** | Experience of Black **empowerment and autonomy** shaped social movements |

### Three people you already know
| Person | From |
|---|---|
| **Claude McKay**, poet (3.6) | Jamaica |
| **Arturo Schomburg**, collector (3.15) | Puerto Rico |
| **Marcus Garvey**, UNIA leader (3.18) | Jamaica |

### Compare the two migrations
| | Great Migration | Afro-Caribbean migration |
|---|---|---|
| **From** | The US South | Caribbean islands |
| **Type** | **Internal** | **International** |
| **Size** | About 6 million | More than 140,000 |
| **Shared cause** | Search for economic opportunity | Search for economic opportunity |

Both brought new people to Harlem, and there they met.`,
      blocks: [sort('Which migration does it describe?', ['Great Migration', 'Afro-Caribbean', 'Both'],
        ['People moved within one country', 'Great Migration', 'It was an internal migration.'],
        ['Many newcomers were Catholic or Anglican', 'Afro-Caribbean', 'They added to religious diversity.'],
        ['People looked for better economic opportunities', 'Both', 'This cause is shared.'],
        ['The growth of US power around the Panama Canal was one cause', 'Afro-Caribbean', 'US interests in the region expanded.'],
        ['Boll weevils destroyed cotton crops', 'Great Migration', 'This was a push from the US South.'],
        ['Harlem gained new residents', 'Both', 'The two groups met there.'])],
      precheck: ask('Where did most Afro-Caribbean immigrants settle in this period?',
        ['Florida and New York', 'More than 140,000 people came between 1899 and 1937.'],
        ['Mississippi and Alabama', 'Many Black southerners were leaving these states.'],
        ['Texas and Oklahoma', 'These weren’t the main destinations.'],
        ['California and Oregon', 'Most settled on the East Coast.']),
      checkpoints: [
        ask('How did Afro-Caribbean intellectuals affect Black political thought in the United States?',
          ['They brought experiences of Black empowerment into radical movements', 'Garvey is the best-known example.'],
          ['They asked people to avoid politics', 'Many were active and radical.'],
          ['They supported Jim Crow laws', 'They opposed racism.'],
          ['They had no contact with African Americans', 'They lived and worked in the same communities.']),
        ask('Which statement compares the two migrations correctly?',
          ['The Great Migration was internal and much larger, while Afro-Caribbean migration was international', 'Six million compared with more than 140,000.'],
          ['Both were caused by the boll weevil', 'This insect affected the US South.'],
          ['Both ended before 1900', 'Both belong mostly to the twentieth century.'],
          ['Afro-Caribbean migration was larger', 'It was much smaller.'])],
      revisit: 'Over 140,000 people, 1899–1937, to Florida and New York. Causes: economic decline in the First World War, US expansion, the Panama Canal. Effects: tension, new blends, religious and language diversity, radical thought. McKay, Schomburg, Garvey.',
    },
    {
      id: '3.18', ced: '3.18.A–B', title: 'Marcus Garvey and the UNIA', minutes: 6,
      summary: 'Marcus Garvey founded the Universal Negro Improvement Association, the largest pan-African movement in African American history. It called for Black institutions, pride in Africa and an end to colonialism, and shaped later Black nationalism.',
      body: String.raw`### The largest pan-African movement
**Marcus Garvey**, from Jamaica, founded the **Universal Negro Improvement Association (UNIA)**. Its aim was to **unite all Black people**. It had thousands of members across the Caribbean, Latin America and Africa.

**Pan-Africanism** is the belief that people of African descent everywhere share a common struggle and should work together.

### Methods
| Method | Purpose |
|---|---|
| **Back-to-Africa** and “Africa for the Africans” | Independence from colonial rule, and a homeland |
| **Black Star Line** | A steamship company to take people to Africa |
| ***Negro World*** newspaper | Spread ideas in more than **40** countries; cofounded by **Amy Ashwood** |
| **Separate Black institutions** | Industrial, political and educational advancement through **self-determination** |

### Three strategies
| | Washington | Du Bois | Garvey |
|---|---|---|---|
| **Path** | Economic progress in the South | Civil rights and liberal arts | **Separate** Black institutions and Africa |
| **Goal** | Economic independence | **Equal rights** in the US | **Black nationalism** |

Garvey and Washington both stressed Black **economic independence**. Garvey added pride in Africa and a **global** view.

### Lasting influence
- Garvey told people who faced violence to **embrace their African heritage**.
- The UNIA’s goal of liberation from **colonialism** became a **model** for later Black nationalist movements.
- Its **red, black and green flag** is still used around the world.

The Black Star Line failed as a business, and few people moved to Africa. Don’t judge the movement only by that. Its **ideas** spread much further than its ships.`,
      blocks: [sort('Whose strategy is it?', ['Washington', 'Du Bois', 'Garvey'],
        ['Start a Black-owned steamship line', 'Garvey', 'This was the Black Star Line.'],
        ['Demand civil rights and equal treatment in the United States', 'Du Bois', 'He promoted a civil rights agenda.'],
        ['Stay in the South and learn a trade', 'Washington', 'This was his advice in Atlanta.'],
        ['Unite people of African descent all over the world in one organization', 'Garvey', 'The UNIA had members on several continents.'],
        ['Train leaders through a liberal arts education', 'Du Bois', 'He opposed a focus on industrial training alone.'],
        ['Build separate Black institutions as a path to self-determination', 'Garvey', 'Separatism was central to his plan.']),
      timeline('The practice of freedom', [[1865, 'The Freedmen’s Bureau is created'], [1896, 'The Supreme Court decides Plessy v. Ferguson'], [1903, 'Du Bois publishes The Souls of Black Folk'], [1919, 'The Red Summer'], [1925, 'Alain Locke publishes The New Negro'], [1933, 'Woodson publishes The Mis-Education of the Negro'], [1941, 'Jacob Lawrence completes The Migration Series']])],
      precheck: ask('What was the main aim of the UNIA?',
        ['To unite all Black people', 'It was a pan-African organization with members in many countries.'],
        ['To elect a US senator', 'Its aims were global.'],
        ['To support colonial governments in Africa', 'It wanted to end colonial rule.'],
        ['To run a baseball league', 'It was a political and cultural movement.']),
      checkpoints: [
        ask('How did Garvey’s strategy differ from Du Bois’s?',
          ['Garvey stressed separate Black institutions, while Du Bois stressed equal rights in the United States', 'Both opposed racism but chose different paths.'],
          ['Garvey opposed pride in Africa', 'It was at the center of his message.'],
          ['Du Bois ran the Black Star Line', 'Garvey founded it.'],
          ['They agreed on everything', 'They were strong critics of each other.']),
        ask('The Black Star Line failed. Why is the UNIA still considered influential?',
          ['Its ideas and symbols became a model for later Black nationalist movements', 'The red, black and green flag is still in use.'],
          ['It moved most African Americans to Africa', 'Few people made the journey.'],
          ['It wrote the Fifteenth Amendment', 'That was in 1870.'],
          ['It ended colonialism by 1930', 'Colonial rule lasted for decades after that.'])],
      revisit: 'UNIA: the largest pan-African movement. “Africa for the Africans,” Black Star Line, Negro World (Amy Ashwood), separate institutions. Garvey compared with Washington and Du Bois. Legacy: Black nationalism, anticolonialism, the red, black and green flag.',
    },
  ],
};

export default pack;
