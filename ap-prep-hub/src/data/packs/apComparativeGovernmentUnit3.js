/**
 * AP Comparative Government and Politics Unit 3: Political Culture and
 * Participation — study pack.
 *
 * Written against the AP Comparative Government and Politics CED effective
 * Fall 2026 (topics 3.1–3.9; 3.8 is split). No open textbook covers this unit,
 * so it is written from the CED. The scores in freedom-lab and in 3.7b are
 * Freedom House's, from its Freedom in the World country pages (editions
 * 2017–2026). Constitution quotations (China art. 35, Iran arts. 13 and 24,
 * Russia art. 29, Nigeria s. 14) are the English texts on constituteproject.org.
 * The survey in 3.4 is invented and says so.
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
  slug: 'ap-comparative-government-and-politics/unit-3',
  subject: 'AP Comparative Government and Politics',
  unit: 'Unit 3: Political Culture and Participation',
  examWeight: '11–18% of the exam',
  intro:
    'This unit is about people: what they believe about power, how they take part in politics, which rights they really have, and which divisions pull ' +
    'a country apart. For each idea, be ready with an example from at least two course countries.',
  sections: [
    {
      id: '3.1', ced: 'IEF-1.A–B', title: 'Civil Society', minutes: 6,
      summary: 'Civil society is the range of voluntary groups that are independent of the state. A strong one helps democracy grow, and authoritarian governments limit it with registration and monitoring rules.',
      body: String.raw`### What counts?
**Civil society** is made up of **voluntary** associations that are **autonomous from the state**:
- religious and neighborhood organizations
- news media
- business and professional associations
- **nongovernmental organizations (NGOs)**

Two tests decide it: did people join by **choice**, and is it **independent** of the government? A youth league run by the ruling party fails the second test.

### What it does
Civil society groups don’t have to be political. A chess club counts. Still, a robust civil society is an **agent of democratization**, because groups can:
1. **Monitor and lobby** the government.
2. **Expose** wrongdoing by officials.
3. **Represent** their members’ interests.
4. Give members **experience in organizing**: running meetings, electing officers, raising money.

### How governments limit it
| Country | A limit on civil society |
|---|---|
| **Russia** | Groups with foreign funding or influence can be labeled “foreign agents,” with heavy reporting duties |
| **China** | NGOs must register, and few that push for policy change can operate |
| **Iran** | Groups and media need permission and can lose it |
| **UK** | Charities register too, but independent groups criticize the government freely |

**Registration alone isn’t repression.** Ask what happens to a group that criticizes the government.

Limits on NGOs often reveal a gap between **what a constitution promises** and what the state does. China’s constitution, Article 35, says that citizens “enjoy freedom of speech, of the press, of assembly, of association.” In practice, these freedoms are closely controlled.`,
      blocks: [sort('Is it part of civil society?', ['Civil society', 'Not civil society'],
        ['A neighborhood group that cleans a river', 'Civil society', 'It is voluntary and independent of the state.'],
        ['A youth organization run by the ruling party', 'Not civil society', 'It isn’t autonomous.'],
        ['A lawyers’ association that sets its own rules', 'Civil society', 'Professional associations are on the course’s list.'],
        ['The national tax office', 'Not civil society', 'It is part of the state.'],
        ['An NGO that counts votes to check an election', 'Civil society', 'It monitors the government from outside.'],
        ['A TV channel owned and directed by the government', 'Not civil society', 'News media count only when they are independent.'])],
      precheck: ask('What makes an organization part of civil society?',
        ['It is voluntary and independent of the state', 'These are the two parts of the definition.'],
        ['It supports the government', 'Support isn’t required, and state-run groups don’t count.'],
        ['It runs candidates in elections', 'That describes a political party.'],
        ['It is paid for by taxes', 'Agencies paid for by taxes belong to the state.']),
      checkpoints: [
        ask('How can a sports club with no political goals still help democracy grow?',
          ['Members learn to organize, vote on rules and choose leaders', 'The course says that these groups give members organizational experience.'],
          ['It replaces the national legislature', 'Clubs don’t make law.'],
          ['It must support the opposition', 'Civil society groups don’t have to be political.'],
          ['It is controlled by the state', 'Then it wouldn’t be part of civil society.']),
        ask('A government requires every NGO to report its foreign donations and then closes the groups that criticized an election. What does this best show?',
          ['Registration rules used to limit civil society', 'The rule is a tool here. The closed groups were the critical ones.'],
          ['A robust civil society', 'Critics were shut down.'],
          ['Rule of law', 'Under rule of law, the government couldn’t pick targets for their opinions.'],
          ['Political socialization by peers', 'No beliefs are being passed on between friends.'])],
      revisit: 'Civil society: voluntary, autonomous groups such as NGOs, media and religious groups. They monitor, expose, represent and train. Registration and monitoring can limit them. Compare what the constitution promises with what happens.',
    },
    {
      id: '3.2', ced: 'IEF-1.C.1–5', title: 'Political Culture', minutes: 6,
      summary: 'Political culture is the shared attitudes, values and beliefs about power. Geography, religion and history shape it, and political socialization passes it on through family, school, media and the state.',
      body: String.raw`### What is political culture?
**Political culture** is the collective attitudes, values and beliefs of citizens, and the **norms of behavior** in the political system. It sets expectations about how power should be used, and it strikes a balance between **social order** and **individual liberty**.

| Shaped by | Example |
|---|---|
| **Geography** | Russia’s long, open borders and history of invasions are often linked to support for a strong state |
| **Religion** | Shi’a Islam shapes ideas about who should rule in Iran |
| **History** | The UK’s slow change over centuries supports respect for tradition and for limits on power |

### How it is passed on
**Political socialization** is the **lifelong** process of acquiring beliefs, values and orientations toward the political system. Its agents are:
- family
- schools
- peers
- religious institutions
- media
- social environments, such as civic organizations
- the government itself

### The difference between regimes
The agents are **similar** everywhere. What differs is the **pressure**. Authoritarian regimes make a more **concerted** effort to socialize citizens around **conforming** beliefs, for example through a required curriculum on the ruling party’s ideas or patriotic programs for children. Democratic governments teach civics too, but families, media and groups with other views compete openly.

**Be precise on the exam.** Don’t write that only authoritarian regimes socialize their citizens. Write that they do so **more forcefully and with less competition**.`,
      blocks: [sort('Which agent of socialization is at work?', ['Family', 'School', 'Media', 'Government'],
        ['A girl hears her grandparents argue about elections at dinner', 'Family', 'Political ideas pass between generations at home.'],
        ['A history course teaches how the constitution was written', 'School', 'Classes shape ideas about the political system.'],
        ['A podcast convinces a listener that politicians can’t be trusted', 'Media', 'It affects attitudes toward the system.'],
        ['The state holds a parade that praises the national leader', 'Government', 'The state is shaping beliefs directly.'],
        ['A ministry pays for posters about loyalty to the nation', 'Government', 'It is an official campaign.'],
        ['Parents take their children along when they vote', 'Family', 'Children learn a norm of behavior by watching.'])],
      precheck: ask('When does political socialization end?',
        ['It continues through a person’s whole life', 'The course calls it a lifelong process.'],
        ['When a person finishes school', 'Media, peers and events keep shaping beliefs.'],
        ['When a person votes for the first time', 'Voting is a form of participation.'],
        ['When a person moves away from home', 'Family is only one of the agents.']),
      checkpoints: [
        ask('Which statement compares socialization in China and the UK accurately?',
          ['Both use schools, but China’s government pushes conformity more strongly', 'The agents are alike. The amount of government pressure differs.'],
          ['Only China has political socialization', 'It takes place in every country.'],
          ['Only the UK uses the media', 'Both countries have media that shape beliefs.'],
          ['The UK bans political ideas in schools', 'Schools in the UK teach citizenship.']),
        ask('Many citizens of a country accept strict rules because of a history of invasion and civil war. What does this example show?',
          ['History shaping political culture', 'Past disorder can lead people to value order over liberty.'],
          ['A change of government', 'No leader or party changes here.'],
          ['Civil society limiting the state', 'No independent group is mentioned.'],
          ['A referendum', 'Nobody votes on a policy.'])],
      revisit: 'Political culture: shared attitudes and norms about power; order against liberty. Shaped by geography, religion and history. Socialization is lifelong: family, school, peers, religion, media, state. Authoritarian regimes press harder for conformity.',
    },
    {
      id: '3.3', ced: 'IEF-1.C.6', title: 'Political Ideologies', minutes: 6,
      summary: 'An ideology is a set of beliefs about what government should do. Know six: individualism, neoliberalism, communism, socialism, fascism and populism.',
      body: String.raw`### Six ideologies
A **political ideology** is a set of values and beliefs about the **goals** of government, public policy or politics.

| Ideology | Core belief |
|---|---|
| **Individualism** | Individual civil liberties and freedom come before government restrictions |
| **Neoliberalism** | **Limited** government in the economy: privatization, free trade, deregulation, no state subsidies |
| **Communism** | **Abolish** private property, with near-total government control of the economy |
| **Socialism** | **Reduce** income gaps and nationalize major private industries |
| **Fascism** | Extreme nationalism, authoritarian rule, the ethnic majority above minorities and opponents |
| **Populism** | The interests of **common people** over those of **elites** |

### Three pairs that get mixed up
- **Communism and socialism.** Communism ends private property. Socialism keeps much of it but takes over major industries and shrinks income gaps.
- **Neoliberalism and “liberal.”** In US news, a *liberal* often wants more government spending. **Neoliberalism** wants **less** government in the economy.
- **Fascism and populism.** Both may speak for “the people.” Fascism favors an **ethnic** majority and rejects democracy. Populism opposes **elites** and can be on the left or the right.

### Policies tell you the ideology
Course countries mix ideologies. China’s ruling party is called communist, but the country has allowed private business since the late 1970s. Look at the **policy**, not the name.`,
      blocks: [sort('Which ideology fits the policy?', ['Neoliberalism', 'Socialism', 'Communism', 'Populism', 'Fascism', 'Individualism'],
        ['Sell the state phone company and cut tariffs', 'Neoliberalism', 'Privatization and free trade reduce the state’s role.'],
        ['Nationalize the railroads and raise benefits for the poor', 'Socialism', 'It takes over a major industry and narrows income gaps.'],
        ['End all private ownership of land and factories', 'Communism', 'Abolishing private property is the key belief.'],
        ['“The elites have betrayed ordinary people!”', 'Populism', 'It sets common people against elites.'],
        ['Ban opposition parties and take rights from an ethnic minority', 'Fascism', 'It combines authoritarian rule with extreme nationalism.'],
        ['Repeal a law that limits private speech', 'Individualism', 'Personal liberty comes before government restrictions.'])],
      precheck: ask('A president sells state-owned companies and removes trade barriers. Which ideology does this reflect?',
        ['Neoliberalism', 'Privatization and free trade are two of its main policies.'],
        ['Communism', 'Communism wants government control of the economy.'],
        ['Fascism', 'Fascism is defined by nationalism and authoritarian rule.'],
        ['Socialism', 'Socialism would nationalize major industries.']),
      checkpoints: [
        ask('What is the clearest difference between communism and socialism?',
          ['Communism would abolish private property, while socialism would nationalize major industries', 'Socialism leaves room for private ownership.'],
          ['Communism supports free trade, while socialism opposes it', 'Free trade belongs to neoliberalism.'],
          ['Socialism favors an ethnic majority, while communism doesn’t', 'That belief belongs to fascism.'],
          ['There is no difference', 'They differ in how far government control goes.']),
        ask('A candidate says that judges, bankers and party leaders ignore “real citizens” and promises to give power back to them. Which term fits best?',
          ['Populism', 'The message sets common people against elites.'],
          ['Neoliberalism', 'It says nothing about markets.'],
          ['Individualism', 'It is about a group, the people, and not about individual liberties.'],
          ['Post-materialism', 'That is about quality of life and self-expression.'])],
      revisit: 'Individualism: liberty first. Neoliberalism: less government in the economy. Communism: no private property. Socialism: smaller income gaps, major industries nationalized. Fascism: ethnic nationalism, authoritarian. Populism: people over elites.',
    },
    {
      id: '3.4', ced: 'IEF-1.D', title: 'Political Values and Beliefs', minutes: 7,
      summary: 'Rule of law limits the state by the same rules as its citizens. Rule by law uses the law to strengthen the state. Beliefs about equality and quality of life also shape what citizens ask for.',
      body: String.raw`### Rule of law, rule by law
| | Rule **of** law | Rule **by** law |
|---|---|---|
| **The state is** | **Limited** by the same rules as citizens | **Above** the rules it uses |
| **Law is used to** | Protect rights and restrain power | **Reinforce** the state’s authority |
| **Linked to** | Democratic regimes | Authoritarian regimes |

**Corruption** shows the difference. Under rule of law, independent courts can convict a powerful minister. Under rule by law, a corruption case may be used against a rival while allies are left alone.

### Who should look after people?
Citizens of democratic **and** authoritarian regimes can believe in social and economic equality. What differs is **how much responsibility** goes to the government and **how much choice** people keep. The range runs from **limited social protections** to a **welfare state**, which offers broad benefits such as public health care. The UK’s National Health Service is an example of a welfare-state program.

### Post-materialism
**Post-materialism** is the social valuing of **self-expression** and **quality of life**. It leads people to press governments on **environmental issues** and on **social and economic equality**. It tends to grow when people feel secure about basic needs.

### Reading survey data
This survey is **invented** for practice. It asks adults for their top priority.

| Priority | Ages 18–34 | Ages 65 and over |
|---|---|---|
| **Jobs and prices** | 38% | 61% |
| **Environment** | 34% | 14% |
| **Free expression** | 28% | 25% |

${steps({ title: 'Describe a pattern in the survey and draw a conclusion about political values.', steps: [
        { title: 'State the pattern with numbers', body: 'Younger adults name the environment as their top priority far more often: 34% compared with 14%.' },
        { title: 'Name the concept', body: 'Concern for the environment and self-expression is part of post-materialism.' },
        { title: 'Draw a conclusion', body: 'Post-materialist values are more common among the young in this survey, so pressure for environmental policy may grow as this group ages.' },
        { title: 'State a limit', body: 'One survey at one time can’t show whether people keep these values as they get older.' }],
        answer: 'Pattern, concept, conclusion, limit. The numbers alone earn little without the concept.' })}`,
      blocks: [sort('Rule of law or rule by law?', ['Rule of law', 'Rule by law'],
        ['A court orders the prime minister to follow a statute', 'Rule of law', 'The leader is bound by the same rules.'],
        ['A vague law against “insulting the state” is used on critics only', 'Rule by law', 'The law serves the state’s power.'],
        ['A ruling-party official is convicted by an independent court', 'Rule of law', 'Power doesn’t protect the official.'],
        ['Tax inspectors visit only companies that support the opposition', 'Rule by law', 'The rules are used as a weapon.'],
        ['The government loses a case and pays a citizen damages', 'Rule of law', 'The state accepts a limit.'],
        ['Judges are told how to decide a political trial', 'Rule by law', 'The court carries out the state’s wishes.'])],
      precheck: ask('Which question best separates rule of law from rule by law?',
        ['Does the law also limit the people in power?', 'Under rule of law, the state follows the same rules as citizens.'],
        ['Does the country have laws?', 'Both kinds of regime have laws.'],
        ['Are the laws written down?', 'Authoritarian regimes write laws too.'],
        ['Are there police?', 'Every state has some form of police.']),
      checkpoints: [
        ask('Citizens with secure jobs march for cleaner air and more say in city planning. Which concept fits best?',
          ['Post-materialism', 'They ask for quality of life and self-expression.'],
          ['Neoliberalism', 'They aren’t asking for less government in the economy.'],
          ['Rule by law', 'No law is being used to strengthen the state.'],
          ['Fascism', 'There is no ethnic nationalism or authoritarian demand.']),
        ask('A president fights corruption by arresting only rivals, under laws that allies also break. What does this show?',
          ['Rule by law', 'The law is applied to protect the ruler’s power.'],
          ['Rule of law', 'It would require the same treatment for allies.'],
          ['A welfare state', 'That is about social benefits.'],
          ['Post-materialism', 'That is about quality of life.'])],
      revisit: 'Rule of law limits the state. Rule by law serves it. Beliefs about equality range from limited protections to a welfare state. Post-materialism: self-expression, environment, quality of life. Data answers: pattern, concept, conclusion, limit.',
    },
    {
      id: '3.5', ced: 'DEM-1.A', title: 'Political Participation', minutes: 7,
      summary: 'Participation can be voluntary or coerced, and can support or oppose a regime. Democracies use elections to let citizens control policy. Authoritarian regimes use them more for show and to intimidate opponents.',
      body: String.raw`### Three questions to ask
1. **Voluntary or coerced?** Did people choose to take part, or did an employer or official make them?
2. **Alone or in a group?** A letter to a newspaper, or a march?
3. **For or against the regime?** Participation ranges from support to behavior that tries to change policy or **overthrow** the regime.

### Why hold elections at all?
**Every** regime type can gain from formal participation:
- It builds **legitimacy**.
- It **gathers input** about what people want.
- It works as a **safety valve** that lets out frustration.
- It can **check** government policies.

| | Democratic regimes | Authoritarian regimes |
|---|---|---|
| **Main use** | Let citizens **control** policy making | **Intimidate** the opposition, or give an **illusion of influence** |

### When politics turns violent
Violent political behavior is more likely when citizens feel that **conventional options don’t work** or **aren’t available**. If elections are rigged and protests are banned, some people turn to force.

### Referenda
In a **referendum**, citizens vote **directly** on a policy question. Governments use one to:
- promote **democratic** policy making
- let a chief executive **bypass the legislature**
- make **citizens** take a difficult and possibly unpopular decision

The UK is the main example:

| Year | Question | Result |
|---|---|---|
| **1997** | Should Scotland and Wales have their own assemblies? | Yes (**devolution**) |
| **2014** | Should Scotland be an independent country? | No, about 55% to 45% |
| **2016** | Should the UK leave the European Union? | Yes, about 52% to 48% |

In 2020, Russia held a national vote on changes to its constitution. One of them let the president run again.`,
      blocks: [sort('What is the government using it for?', ['Legitimacy', 'Safety valve', 'Intimidation', 'Citizen control'],
        ['A ruler points to a 90% result as proof that the people approve', 'Legitimacy', 'The vote is used to justify the ruler’s power.'],
        ['State workers must join a huge rally so that opponents feel outnumbered', 'Intimidation', 'Coerced participation is a show of strength.'],
        ['Officials allow small local protests about pollution to calm anger', 'Safety valve', 'Letting people complain can prevent something bigger.'],
        ['Voters replace the ruling party, and policy changes', 'Citizen control', 'The vote decides who makes policy.'],
        ['An online form lets people complain about roads, but nothing else', 'Safety valve', 'Frustration is released without a threat to the regime.'])],
      precheck: ask('In which kind of regime can elections be held?',
        ['Democratic and authoritarian regimes', 'Both hold them, but for partly different reasons.'],
        ['Democratic regimes only', 'Russia and Iran hold elections too.'],
        ['Authoritarian regimes only', 'Elections are central to democracy.'],
        ['Neither, unless there is a referendum', 'A referendum is a vote on a policy question.']),
      checkpoints: [
        ask('Why might a prime minister call a referendum on a question that divides the governing party?',
          ['To let citizens make a difficult decision', 'The responsibility moves from party leaders to the voters. The 2016 vote in the UK is an example.'],
          ['To choose new members of the legislature', 'That is a general election.'],
          ['To stop citizens from taking part', 'A referendum is a form of participation.'],
          ['To give judges more power', 'Judges don’t decide a referendum.']),
        ask('A regime bans opposition parties and closes newspapers. According to the course, what becomes more likely?',
          ['Violent political behavior', 'People may turn to force when conventional options are unavailable.'],
          ['Higher trust in elections', 'Voters have less reason to trust them.'],
          ['A stronger civil society', 'Independent groups are losing space.'],
          ['More referenda on policy', 'Nothing here suggests direct votes.'])],
      revisit: 'Participation: voluntary or coerced, alone or in groups, for or against. Elections give legitimacy, input, a safety valve and a check. Democracies: citizen control. Authoritarian: illusion or intimidation. UK referenda: 1997, 2014, 2016.',
    },
    {
      id: '3.6', ced: 'DEM-1.B', title: 'How Regimes Shape Participation', minutes: 6,
      summary: 'Both kinds of regime hold elections and set limits on protest and voting. They differ in how open and competitive the elections are, and in how much criticism they accept.',
      body: String.raw`### Same forms, different effect
People vote, protest and post online under both kinds of regime. The question is **how much their participation changes policy**.

| | Democratic | Authoritarian |
|---|---|---|
| **Elections** | Open and competitive | Few real opposition candidates; the state helps its favorites win |
| **Protests** | Allowed, with limits on violence and disruption | Less tolerated; **public order** comes before liberties |
| **Online criticism** | Mostly tolerated | Often blocked or punished |
| **Limits on voting** | Some, such as ID rules | Far more control over who can run and take part |

### Course country examples
- **Iran.** The **Guardian Council** decides who may run for president or for the legislature. Voters choose, but from a list that has already been filtered.
- **China.** Citizens vote directly for **local** people’s congresses only, and the Communist Party controls the candidates.
- **Russia.** Elections include several parties, but strong opponents have been kept off the ballot.
- **UK.** Protests are common. Even so, laws passed in 2022 and 2023 gave the police more power to stop **disruptive** ones.
- **Nigeria.** Elections are competitive, but violence and long delays have lowered trust and turnout.

### The trap
**“Democracies allow everything”** is wrong. Democratic regimes also regulate voting and stop violent protest. The difference is one of **degree**: authoritarian regimes manage and limit participation **to a much greater extent**.

${steps({ title: 'Compare how protest is treated in the UK and Iran. Then explain why the difference matters.', steps: [
        { title: 'UK', body: 'The UK allows large protests against the government but lets police stop those that are violent or seriously disruptive.' },
        { title: 'Iran', body: 'Iran met the mass protests of 2022 with force and arrested thousands of people.' },
        { title: 'Name the difference', body: 'Both states set limits, but Iran puts public order above individual liberties to a much greater extent.' },
        { title: 'Explain why', body: 'The UK’s leaders can lose an election and can gain legitimacy by listening. In Iran, mass protest challenges the religious authority on which the regime rests.' }],
        answer: 'A full comparison describes both countries, names the difference, and gives a reason that is tied to regime type.' })}`,
      blocks: [sort('More typical of which regime?', ['Democratic', 'Authoritarian', 'Both'],
        ['Violent protests are not allowed', 'Both', 'Every state tries to prevent violence.'],
        ['An official council removes most opposition candidates from the ballot', 'Authoritarian', 'The choice is limited before anyone votes.'],
        ['Citizens cast votes in public elections', 'Both', 'The act is the same. Its effect differs.'],
        ['The ruling party can lose power in an election', 'Democratic', 'The result is open.'],
        ['People are jailed for mild criticism on social media', 'Authoritarian', 'Critical views are tolerated less.'],
        ['There are rules about who may vote', 'Both', 'Both regulate voting, for example by age.'])],
      precheck: ask('What most separates an election in a democratic regime from one in an authoritarian regime?',
        ['How open and competitive it is', 'Citizens have more effect on policy when the outcome is open.'],
        ['Whether ballots are used', 'Both may use ballots.'],
        ['Whether a result is announced', 'Both announce results.'],
        ['Whether there are any rules', 'Both have rules for voting.']),
      checkpoints: [
        ask('How does Iran’s Guardian Council affect voters’ influence?',
          ['It decides which candidates voters may choose from', 'Influence is limited before the vote takes place.'],
          ['It counts votes twice', 'Its power over elections comes mainly from approving candidates.'],
          ['It lets every citizen run for office', 'It rejects many candidates.'],
          ['It is elected to replace the president', 'It is not an elected replacement for the president.']),
        ask('The UK lets police stop protests that seriously disrupt daily life. What does this example show?',
          ['Democratic regimes also regulate participation', 'The course says that both types set limits. The degree is what differs.'],
          ['The UK is an authoritarian regime', 'One limit on protest isn’t enough to change its regime type.'],
          ['Protest is a form of coerced participation', 'People choose to protest.'],
          ['Elections in the UK have no effect', 'Protest rules say nothing about that.'])],
      revisit: 'Same forms, different effect. Open and competitive elections give citizens influence. Iran’s Guardian Council filters candidates. China: direct votes only for local congresses. Both regimes set limits; authoritarian ones go much further.',
    },
    {
      id: '3.7a', ced: 'DEM-1.C.1–4', title: 'Civil Liberties, Media and Transparency', minutes: 7,
      summary: 'All regimes put some limits on the media, but authoritarian ones do it to keep political control. China filters the internet, Iran takes away media licenses, and Russia nationalized most broadcasting.',
      body: String.raw`### Two terms
- **Civil liberties** are **freedoms from** government interference, such as speech, press and religion.
- **Civil rights** are guarantees of **equal treatment**, such as protection from discrimination.

### Why protect the media?
Both kinds of regime limit the media in some ways, to protect citizens and keep order. **Democratic** regimes tolerate a **high degree** of media freedom because it helps citizens:
- **control the political agenda**
- **check** political power
- expose **corruption**

### How authoritarian regimes control it
| Country | Method |
|---|---|
| **China** | The Communist Party uses the **Great Firewall** to limit political criticism on social media |
| **Iran** | A court can **suspend or revoke a media license** when a jury finds the owner guilty of publishing anti-religious material or information that harms the national interest |
| **Russia** | The government **nationalized most broadcast media** and tightly controls news about the opposition |

### Promise and practice
| Constitution | What it says |
|---|---|
| **Russia, Art. 29** | “Everyone shall be guaranteed freedom of thought and speech.” |
| **Iran, Art. 24** | The press has freedom of expression “except when it is detrimental to the fundamental principles of Islam or the rights of the public.” |

Read the **exception** in Iran’s text. It gives the state a legal way to close a newspaper.

### Transparency
A government is **transparent** when information about government and policy making can **circulate openly**. Authoritarian regimes tend to prefer **secret or closed** proceedings, to keep order. In a transparent system, a citizen can find out how a contract was awarded. In a closed one, the citizen may be punished for asking.`,
      blocks: [sort('Which country uses this method?', ['China', 'Iran', 'Russia', 'UK'],
        ['A filter blocks foreign social media sites across the country', 'China', 'This is the Great Firewall.'],
        ['The state took over most national TV channels', 'Russia', 'Most broadcast media were nationalized.'],
        ['A jury finds a publisher guilty, and the court cancels the license', 'Iran', 'The court can act on anti-religious material or harm to the national interest.'],
        ['Newspapers openly attack the prime minister every day', 'UK', 'Media freedom is high.'],
        ['Posts that criticize the ruling party are deleted from social media', 'China', 'The party limits political criticism online.'],
        ['News about opposition leaders on TV is tightly controlled', 'Russia', 'The course names controls on opposition news.'])],
      precheck: ask('Which of these is a civil liberty?',
        ['Freedom of speech', 'It protects people from government interference.'],
        ['The right to equal pay regardless of race', 'Equal treatment is a civil right.'],
        ['The duty to pay taxes', 'This is an obligation.'],
        ['The power to sign treaties', 'This belongs to the government.']),
      checkpoints: [
        ask('Why do democratic regimes generally tolerate harsh criticism in the media?',
          ['It helps citizens check power and expose corruption', 'The course gives these reasons for media freedom.'],
          ['They have no laws about the media', 'They have some, for example against libel.'],
          ['The media always support the government', 'They often criticize it.'],
          ['Criticism has no effect on voters', 'Its effect is one reason why it matters.']),
        ask('A constitution protects the press “except when it harms public order,” and officials use the phrase to close critical papers. What does this example show?',
          ['A legal exception can be used to limit a promised freedom', 'The text and the practice have to be compared.'],
          ['The country has no constitution', 'The question quotes it.'],
          ['The government is fully transparent', 'Closing critical papers reduces the flow of information.'],
          ['Civil rights and civil liberties are the same', 'The example is only about a liberty.'])],
      revisit: 'Civil liberties: freedom from interference. Civil rights: equal treatment. China: Great Firewall. Iran: licenses revoked by a court. Russia: broadcasting nationalized. Transparency: information circulates openly. Check exceptions in constitutions.',
    },
    {
      id: '3.7b', ced: 'DEM-1.C.5–6', title: 'Placing Regimes with Data', minutes: 8,
      summary: 'Russia is a competitive authoritarian regime, or illiberal democracy: it holds contested elections with little real competition. Scores for civil liberties over time help you place a country on the scale.',
      body: String.raw`### Between the two
A **competitive authoritarian** regime is a **hybrid**. It mixes democratic and authoritarian features. The course gives **Russia** as the example, and also calls it an **illiberal democracy**:

| Looks democratic | Is not |
|---|---|
| Elections with more than one candidate | Competition is **limited** |
| A constitution that lists rights | **Minimal** protection of civil liberties |
| A legislature and courts | **Little** transparency |

### Using scores
**Freedom House** scores each country every year: **political rights** out of 40 and **civil liberties** out of 60. Look at two things:
- the **level**: where does the country stand?
- the **direction**: is it moving toward democracy or away from it?

| Civil liberties | 2017 | 2026 |
|---|---|---|
| **UK** | 55 | 53 |
| **Mexico** | 37 | 32 |
| **Russia** | 15 | 8 |

Compare Russia with Mexico. Russia lost 7 points and Mexico lost 5. But 7 points is almost **half** of Russia’s score, and 5 points is about a **seventh** of Mexico’s.

### Limits of the data
- Experts **judge** the scores. Another index may use other questions.
- A score shows **what** changed. It doesn’t show **why**.
- One number hides differences between regions and groups.

${steps({ title: 'Use the table to explain what the data suggests about Russia’s regime.', steps: [
        { title: 'Describe the trend', body: 'Russia’s civil liberties score fell from 15 to 8 out of 60 between the 2017 and 2026 editions.' },
        { title: 'Name the concept', body: 'Civil liberties protect people from the government. Competitive authoritarian regimes protect them only minimally.' },
        { title: 'Say what it implies', body: 'The low and falling score suggests that Russia is moving further toward the authoritarian end of the scale, even though it still holds elections.' },
        { title: 'Keep the claim careful', body: 'The score doesn’t say why. You would need evidence, such as laws passed after the 2022 invasion of Ukraine that punish criticism of the war.' }],
        answer: 'Trend with numbers, concept, implication for regime type, and a cause supported by evidence from outside the table.' })}`,
      blocks: [sim('freedom-lab'), cards(['Competitive authoritarian', 'A hybrid regime: contested elections with little real competition, and few protected liberties.'], ['Illiberal democracy', 'Another name the course uses for Russia: elections without strong civil liberties.'], ['Freedom House', 'An organization that scores political rights (of 40) and civil liberties (of 60) every year.'], ['Transparency', 'Information about government and policy making can circulate openly.'])],
      precheck: ask('Which feature makes Russia’s regime a hybrid?',
        ['It holds contested elections but limits real competition', 'It has a democratic form with authoritarian practice.'],
        ['It has no elections at all', 'Russia holds elections.'],
        ['It has a king and a parliament', 'Russia has a president.'],
        ['It protects civil liberties more than the UK does', 'Its score is far lower.']),
      checkpoints: [
        ask('Country A’s civil liberties score goes from 50 to 45. Country B’s goes from 12 to 7. Which statement is best supported?',
          ['Both lost 5 points, but B lost a much larger share of its score', '5 is a tenth of 50 but more than 40% of 12.'],
          ['A is now less free than B', 'A’s score of 45 is still far above 7.'],
          ['B became more democratic', 'Its score fell.'],
          ['Both governments passed the same laws', 'Scores don’t show causes.']),
        ask('What can’t a falling civil liberties score tell you by itself?',
          ['Why the change took place', 'You need other evidence to explain a cause.'],
          ['Whether the score went up or down', 'The numbers show this.'],
          ['How large the change was', 'You can subtract the two scores.'],
          ['Which of two countries has the higher score', 'You can compare them directly.'])],
      revisit: 'Competitive authoritarian, or illiberal democracy: Russia. Contested elections, little competition, few liberties, little transparency. Data: check level and direction, give numbers, name the concept, and remember that scores don’t show causes.',
    },
    {
      id: '3.8a', ced: 'LEG-2.A', title: 'Cleavages in Six Countries', minutes: 8,
      summary: 'A cleavage is an internal division based on class, ethnicity, religion or territory. Know the main ones: Han and minorities in China, Shi’a and Sunni in Iran, north and south in Mexico and Nigeria, Russians and Chechens, and the UK’s nations.',
      body: String.raw`### What is a cleavage?
A **social or political cleavage** is an internal division that structures a society. It may be based on **class**, **ethnicity**, **religion** or **territory**.

### The six countries
| Country | Main cleavages |
|---|---|
| **China** | **Ethnic:** the Han majority and at least 55 recognized minorities, such as the **Uighurs** in the northwest and the **Tibetans** in the southwest. **Regional:** areas that developed at different speeds. |
| **Iran** | **Religious:** the Shi’a majority and Sunni Muslims, and Christians, Jews and Zoroastrians. **Ethnic:** Persians and minorities such as **Azerbaijanis** and **Kurds**. |
| **Mexico** | **Ethnic:** indigenous people, and whites and mestizos. **Regional:** north and south. |
| **Nigeria** | **Ethnic:** more than 250 groups, including **Hausa-Fulani**, **Yoruba** and **Igbo**. **Religious and regional:** a mostly Muslim north, and a south where Christians and animists are concentrated. |
| **Russia** | **Ethnic and religious:** ethnic Russians, who tend to be Russian Orthodox, and minorities such as the mostly Muslim **Chechens** in the Caucasus. |
| **UK** | **National and regional:** English, Scottish, Welsh and Irish. **Religious:** Protestants and Catholics in Northern Ireland. **Racial:** whites and minorities with roots in former colonies. |

### When divisions line up
In Nigeria, the religious line and the regional line are close to each other: the north is mostly Muslim, and the south is not. When several divisions **line up**, each election can feel like a contest between two whole communities. When they **cross**, people who disagree on one issue may agree on another, and politics is calmer.

### Recognition isn’t safety
Iran’s constitution, Article 13, names Zoroastrian, Jewish and Christian Iranians as “the only recognized religious minorities.” They even have seats in the legislature. The course still describes a **threatening atmosphere** for them. Groups that aren’t named have less protection.`,
      blocks: [sort('Which country has this cleavage?', ['China', 'Iran', 'Mexico', 'Nigeria', 'Russia', 'UK'],
        ['Uighurs and the Han majority', 'China', 'Uighurs live mainly in the northwest.'],
        ['Hausa-Fulani, Yoruba and Igbo', 'Nigeria', 'They are three of more than 250 ethnic groups.'],
        ['Chechens and the Orthodox majority', 'Russia', 'Chechens live in the Caucasus and are mostly Muslim.'],
        ['Persians, Azerbaijanis and Kurds', 'Iran', 'These are ethnic divisions within one state.'],
        ['Protestants and Catholics in one of its nations', 'UK', 'This cleavage is strongest in Northern Ireland.'],
        ['Indigenous people, and whites and mestizos', 'Mexico', 'The ethnic division overlaps with a poorer south.']),
      cards(['Cleavage', 'An internal division based on class, ethnicity, religion or territory.'], ['Uighurs', 'A minority in northwest China.'], ['Zoroastrians', 'A recognized religious minority in Iran.'], ['Igbo', 'One of Nigeria’s three largest ethnic groups, based in the southeast.'], ['Chechens', 'A mostly Muslim people in Russia’s Caucasus region.'], ['Mestizo', 'A person of mixed indigenous and European ancestry.'])],
      precheck: ask('What is a social cleavage?',
        ['An internal division that structures a society', 'It may be based on class, ethnicity, religion or territory.'],
        ['A war between two countries', 'Cleavages are divisions inside one country.'],
        ['A vote on a policy question', 'That is a referendum.'],
        ['A law that limits the media', 'It has nothing to do with a division between groups.']),
      checkpoints: [
        ask('Which two countries have an important north-south divide, according to the course?',
          ['Mexico and Nigeria', 'In Nigeria it is also religious, and in Mexico it goes with ethnic and economic differences.'],
          ['Iran and Russia', 'Their main divisions are ethnic and religious.'],
          ['China and Iran', 'China’s regional divide isn’t described as north and south.'],
          ['Russia and the UK', 'The UK’s regional divide is mostly between its nations.']),
        ask('Why can overlapping ethnic, religious and regional lines make politics more tense?',
          ['The same people face each other on every issue', 'There are few shared interests across the line to soften the conflict.'],
          ['There are too many political parties to count', 'The number of parties isn’t the cause.'],
          ['Everybody agrees on religion', 'Then religion wouldn’t be a cleavage.'],
          ['It makes the country smaller', 'The size of the country doesn’t change.'])],
      revisit: 'Cleavages: class, ethnicity, religion, territory. China: Han and 55 minorities. Iran: Shi’a and Sunni, Persians and Kurds. Mexico: indigenous, north-south. Nigeria: 250 groups, Muslim north. Russia: Chechens. UK: four nations, Northern Ireland.',
    },
    {
      id: '3.8b', ced: 'LEG-2.B.1–4', title: 'How States Respond to Cleavages', minutes: 8,
      summary: 'Responses range from brute repression to recognition, autonomous regions and seats in government. Some groups want independence and others only autonomy, and leaders can use a cleavage to hold on to power.',
      body: String.raw`### A range of responses
**Repression → recognition → representation → autonomy**

| Response | Example |
|---|---|
| **Repression** | China’s mass detention of Uighurs; Russia’s two wars in Chechnya |
| **Recognition** | Iran names three religious minorities in its constitution |
| **Representation** | Iran reserves seats in the legislature for them; Nigeria’s constitution says that the government must reflect the country’s **“federal character”** |
| **Autonomy** | The UK created assemblies for Scotland, Wales and Northern Ireland; China has five autonomous regions |

**Look past the label.** China calls Tibet and Xinjiang autonomous, but the Communist Party holds the real power there.

### Autonomy or independence?
- **Autonomy** means more self-rule **inside** the state.
- **Separatism** wants to **leave** the state.

| Goal | Where the course places it |
|---|---|
| **Separatist movements** | China, Iran, Nigeria, Russia, UK |
| **Autonomy, but not independence** | Mexico, UK |

The UK is on both lists. In Mexico, the **Zapatistas** in the southern state of Chiapas rose up in 1994 and demanded indigenous rights and self-rule, not a new country.

### Why Nigeria and Mexico differ
Ethnicity plays a **bigger** political role in Nigeria than in Mexico. The course gives three reasons:
1. **Different colonial histories.**
2. **Greater diversity** in Nigeria.
3. **More politicization** of ethnic and religious identity in Nigeria.

### A cleavage can help a leader
Leaders in all course countries have used divisions to **strengthen legitimacy**, for example by claiming to defend the majority against a threat. The same division can also lead to **conflict** and **undermine** legitimacy.`,
      blocks: [sort('What kind of response is it?', ['Repression', 'Representation', 'Autonomy'],
        ['An army is sent to crush a separatist region', 'Repression', 'The state uses force.'],
        ['Seats in the legislature are reserved for religious minorities', 'Representation', 'The group has a voice in a national institution.'],
        ['A region gets its own parliament with power over schools', 'Autonomy', 'It rules itself on some matters inside the state.'],
        ['A minority language is banned in schools', 'Repression', 'The state suppresses the group’s identity.'],
        ['A cabinet must include members from every state', 'Representation', 'Nigeria follows this principle.']),
      timeline('Cleavages in the course countries', [[1967, 'Nigeria’s civil war begins after Biafra declares independence'], [1994, 'The Zapatistas rise up in Chiapas, Mexico'], [1998, 'The Good Friday Agreement is signed in Northern Ireland'], [1999, 'Russia begins its second war in Chechnya'], [2014, 'Scotland votes against independence']])],
      precheck: ask('A group wants its own regional government but plans to stay in the country. What is its goal?',
        ['Autonomy', 'It wants more self-rule inside the state.'],
        ['Secession', 'That means leaving the state.'],
        ['Repression', 'That is something a state does to a group.'],
        ['Privatization', 'That is an economic policy.']),
      checkpoints: [
        ask('Why has ethnicity played a larger role in Nigerian politics than in Mexican politics?',
          ['Nigeria is more diverse, and ethnic and religious identity is more politicized', 'The course adds that the two countries have different colonial histories.'],
          ['Mexico has no indigenous population', 'Its indigenous population is one side of a main cleavage.'],
          ['Nigeria has only one ethnic group', 'It has more than 250.'],
          ['Mexico is a theocracy', 'Mexico is a federal republic with a secular state.']),
        ask('China’s Xinjiang is officially an autonomous region. Why should you be careful with this example?',
          ['The Communist Party keeps real control there', 'The name suggests self-rule that doesn’t exist in practice.'],
          ['It is in another country', 'It is in northwest China.'],
          ['It has no minority population', 'It is the home region of the Uighurs.'],
          ['It voted to leave China', 'No such vote was held.'])],
      revisit: 'Responses: repression, recognition, representation, autonomy. Separatism: China, Iran, Nigeria, Russia, UK. Autonomy only: Mexico, UK. Nigeria and Mexico differ in colonial history, diversity and politicization. Leaders can use cleavages.',
    },
    {
      id: '3.9', ced: 'LEG-2.B.5', title: 'Holding a Divided State Together', minutes: 8,
      summary: 'Multinational states face four challenges: competing groups and parties, doubts about the government’s authority, pressure for autonomy or secession, and neighbors who sense weakness.',
      body: String.raw`### Four challenges
A **multinational state** contains more than one nation. Its government may face:

| Challenge | Example |
|---|---|
| **Competition** among groups and parties | In Nigeria, parties and voters often divide along regional lines |
| **Doubts about authority** and legitimacy | A region believes that the central government doesn’t represent it |
| **Autonomy, secession, conflict, terrorism, civil war** | Boko Haram in northeastern Nigeria; decades of violence in Northern Ireland |
| **Neighbors** that sense weakness | A foreign state sends troops or supports rebels across the border |

These challenges **feed each other**. If a government can’t stop violence, people trust it less. Lower trust gives separatists more support, and a weak center invites pressure from outside.

### Build an argument
The **argument essay** gives you a question and a list of course concepts. You need a **thesis with a line of reasoning**, **evidence** from course countries, an explanation of **why** the evidence supports you, and a **response** to another view.

${steps({ title: 'Prompt: Does granting autonomy to minority groups make a state more stable or less stable?', steps: [
        { title: 'Thesis with reasoning', body: 'Granting autonomy usually makes a multinational state more stable, because groups that can govern themselves have less reason to fight or leave.' },
        { title: 'First evidence', body: 'In the UK, the Good Friday Agreement of 1998 created a shared government for Northern Ireland. Violence fell sharply, because both communities had a role in ruling.' },
        { title: 'Second evidence', body: 'Russia answered Chechnya’s attempt to leave with force. Two wars and years of terrorist attacks followed, which shows the cost of refusing to share power.' },
        { title: 'Answer another view', body: 'Some argue that autonomy leads to secession, and Scotland did vote on independence after it got its own parliament. But voters chose to stay, and the question was settled with ballots instead of force.' }],
        answer: 'The thesis gives a reason, each example is tied to that reason, and the last step admits a real point before answering it.' })}

### Words that show reasoning
*because*, *this shows that*, *as a result*, *in contrast*, *although … still*. If a sentence only describes, add one that explains.`,
      blocks: [sort('Which challenge does it show?', ['Group competition', 'Weak legitimacy', 'Secession or violence', 'Outside pressure'],
        ['Two parties each win almost only their own region’s votes', 'Group competition', 'Parties follow a regional line.'],
        ['A neighboring country sends weapons to rebels', 'Outside pressure', 'It takes advantage of a divided state.'],
        ['A province declares independence, and fighting begins', 'Secession or violence', 'The state’s unity is directly challenged.'],
        ['Citizens in one region ignore courts that they see as foreign', 'Weak legitimacy', 'They don’t accept the government’s authority.'],
        ['An extremist group attacks schools in one region', 'Secession or violence', 'Terrorism is on the course’s list.'],
        ['Ethnic groups argue over shares of oil money', 'Group competition', 'Their interests conflict.'])],
      precheck: ask('What is a multinational state?',
        ['A state that contains more than one nation', 'Several groups with their own identity live under one government.'],
        ['A company that works in many countries', 'That is a multinational corporation.'],
        ['A group of states with a treaty', 'That is an alliance or an international organization.'],
        ['A state with several presidents', 'The word nation refers to a people here.']),
      checkpoints: [
        ask('Which sentence is the strongest thesis for the prompt about autonomy and stability?',
          ['Autonomy supports stability because it gives minorities a reason to work within the state', 'It takes a position and gives a reason that can be supported.'],
          ['Autonomy is an important topic in many countries', 'It takes no position.'],
          ['The UK has a parliament in Scotland', 'This is a fact that could serve as evidence.'],
          ['This essay will discuss autonomy and stability', 'It announces a topic without a claim.']),
        ask('Why might a neighboring state act when a multinational state is torn by internal conflict?',
          ['It senses weakness and a chance to gain', 'The course lists encroachment by neighbors as one of the challenges.'],
          ['It is legally required to invade', 'No such rule exists.'],
          ['Internal conflict makes a state stronger', 'It usually weakens the government.'],
          ['Neighbors never react to internal conflict', 'They sometimes do.'])],
      revisit: 'Challenges: competing groups, weak legitimacy, secession and violence, outside pressure. They feed each other. Argument essay: thesis with a reason, evidence tied to the reason, and an answer to another view. UK 1998, Chechnya, Boko Haram.',
    },
  ],
};

export default pack;
