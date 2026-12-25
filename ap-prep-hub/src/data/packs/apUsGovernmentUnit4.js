/**
 * AP U.S. Government and Politics Unit 4: American Political Ideologies and
 * Beliefs — study pack.
 *
 * Written against the AP U.S. Government and Politics CED (topics 4.1–4.10).
 * The unit has no required cases or documents. Liberal, conservative and
 * libertarian positions follow the CED's own wording, and the pack doesn't
 * argue for any of them. The poll numbers in examples are made up unless a
 * year is given.
 *
 * Simulations: poll-lab (from the margin-of-error MicroSim outline in Dan
 * McCreary's "US Government", chapter 9, CC BY-NC-SA 4.0; see `credits`) and
 * economy-lab (original). Two sorts and one worked example.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-us-government-and-politics/unit-4',
  subject: 'AP U.S. Government and Politics',
  unit: 'Unit 4: American Political Ideologies and Beliefs',
  examWeight: '10–15% of the exam',
  intro:
    'What do Americans believe about government, where do those beliefs come from, and how do we measure them? This unit covers shared values, ' +
    'polling, and what liberals, conservatives and libertarians want from government. It’s also where you practice reading data for the exam.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'US Government',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/us-government/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The polling simulation is built from its margin-of-error MicroSim outline.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: 'LO 4.1.A',
      title: 'American Attitudes About Government',
      minutes: 5,
      summary:
        'Americans share four core values: individualism, equality of opportunity, free enterprise and rule of law. They disagree about what those ' +
        'values mean, and that shapes what they want from government.',
      body: String.raw`### Four core values
| Value | Meaning |
|---|---|
| **Individualism** | People shape their own lives through the choices they make. |
| **Equality of opportunity** | Everyone gets an equal chance to compete. |
| **Free enterprise** | Businesses compete for profit with limited government regulation. Adam Smith made this case in *The Wealth of Nations*. |
| **Rule of law** | Everyone follows the same laws, including people in power. |

Equality of **opportunity** is about the starting line. It doesn't promise equal results.

### Same value, different conclusions
People can share a value and still disagree about policy. Take equality of opportunity:
- One person says the government should fund preschool, so every child starts with a fair chance.
- Another says the government should stay out, so no one gets special treatment.

Both appeal to the same value. The disagreement is about **how much government should do**.

### On the exam
A question often describes a person or a law and asks which core value it shows. Look for the reason given, not the policy. "She earned it herself" is individualism. "Even the president must obey the court" is rule of law.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which core value does each statement show?',
            buckets: ['Individualism', 'Equality of opportunity', 'Free enterprise', 'Rule of law'],
            items: [
              { label: 'A governor is charged with the same crime anyone else would be', bucket: 3, why: 'People in power answer to the same laws.' },
              { label: 'Whether I succeed is up to me and the choices I make', bucket: 0, why: 'It puts responsibility on the individual.' },
              { label: 'Every student should be able to apply to any public college', bucket: 1, why: 'It asks for an equal chance, not an equal result.' },
              { label: 'Let companies compete and let customers decide who wins', bucket: 2, why: 'Competition, not government, sorts out the market.' },
              { label: 'A new business shouldn’t need ten permits to open', bucket: 2, why: 'It asks for limited regulation of business.' },
              { label: 'The president must follow a court’s order', bucket: 3, why: 'The law binds officials too.' },
              { label: 'Employers should judge every applicant by the same standard', bucket: 1, why: 'It’s about a fair chance to compete.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which statement best describes equality of opportunity?',
        choices: [
          'Everyone should have a fair chance to compete',
          'Everyone should end up with about the same income',
          'Everyone should depend on themselves alone',
          'Everyone should be free from business regulation',
        ],
        answer: 0,
        explanations: [
          'Correct. It is about the chance to compete, not the outcome.',
          'Incorrect. That is equality of results, which isn’t one of the four core values.',
          'Incorrect. That is closer to individualism.',
          'Incorrect. That is closer to free enterprise.',
        ],
      },
      checkpoints: [
        {
          question: 'Two senators both say they want “a fair chance for every child.” One supports a federal preschool program, and the other opposes it. What does this show?',
          choices: [
            'People can interpret the same core value differently when deciding what government should do',
            'One of the senators rejects equality of opportunity',
            'Core values have no effect on views about government',
            'Americans have no shared political values',
          ],
          answer: 0,
          explanations: [
            'Correct. They share a value but disagree about the role of government in reaching it.',
            'Incorrect. Both senators name the same value as their goal.',
            'Incorrect. Both use the value to explain their position.',
            'Incorrect. The value is shared. The disagreement is about how to apply it.',
          ],
        },
        {
          question: 'A mayor is fined for breaking the city’s own building rules. Which core value does this illustrate?',
          choices: ['Rule of law', 'Individualism', 'Free enterprise', 'Equality of opportunity'],
          answer: 0,
          explanations: [
            'Correct. An official is held to the same law as everyone else.',
            'Incorrect. Individualism is about shaping your life through your own choices.',
            'Incorrect. Free enterprise is about competition with limited regulation.',
            'Incorrect. Equality of opportunity is about an equal chance to compete.',
          ],
        },
      ],
      revisit:
        'Individualism, equality of opportunity (a fair chance, not equal results), free enterprise, rule of law. Americans share these values but ' +
        'interpret them differently, so they want different things from government.',
    },
    {
      id: '4.2',
      ced: 'LO 4.2.A',
      title: 'Political Socialization',
      minutes: 5,
      summary:
        'Political socialization is how people develop political beliefs. Family, schools, peers, media, and civic and religious groups all play a part. ' +
        'Globalization also spreads values into and out of the United States.',
      body: String.raw`### What it means
**Political socialization** is the process of developing political beliefs, values, opinions and behaviors. It starts in childhood and continues for life.

### What shapes it
- **Family** comes first. Many people grow up hearing about politics at home, and many adopt a parent's party.
- **Schools** teach how government works and habits such as voting and saying the Pledge.
- **Peers** matter more in the teenage years and later at work.
- **Media** shape which issues people think about.
- **Civic and religious groups** connect beliefs to political questions.

These are influences, not rules. Two people from the same family can end up with different politics.

### Political culture and globalization
**Political culture** is the set of democratic ideals, principles and core values that a country shares. Political **ideology** is one person's set of beliefs about what government should do.

**Globalization** is the growing connection between countries through trade, travel, migration and media. It works in both directions:
- U.S. ideas such as free elections and free markets have influenced other countries.
- Ideas from other countries have influenced views in the United States, for example on the environment and health care.`,
      blocks: [],
      precheck: {
        question: 'Which is an example of political socialization?',
        choices: [
          'A teenager picks up views about taxes from dinner conversations with their parents',
          'A senator votes for a tax bill in return for support on another bill',
          'A court rules that a tax law is constitutional',
          'A state sends out ballots for an election',
        ],
        answer: 0,
        explanations: [
          'Correct. The family is passing on political beliefs.',
          'Incorrect. That is logrolling in Congress.',
          'Incorrect. That is judicial review.',
          'Incorrect. That is election administration. It doesn’t describe how beliefs develop.',
        ],
      },
      checkpoints: [
        {
          question: 'A survey (made-up data) finds that 70% of teenagers whose parents both support the same party also support it. Among teenagers whose parents support different parties, no party gets more than 40%. What does the data best support?',
          choices: [
            'A consistent message at home is linked to teenagers sharing their parents’ party',
            'Teenagers always support the same party as their parents',
            'Schools have more influence than parents',
            'Parents who disagree raise children who don’t vote',
          ],
          answer: 0,
          explanations: [
            'Correct. The link is stronger when both parents agree.',
            'Incorrect. 30% of the first group don’t share their parents’ party, so “always” is wrong.',
            'Incorrect. The survey has no data about schools.',
            'Incorrect. The data is about party support, not voting.',
          ],
        },
        {
          question: 'After following news from other countries online, more Americans support a climate policy that began in Europe. What does this show?',
          choices: [
            'Globalization can influence U.S. political culture',
            'Generational effects are stronger than media effects',
            'Political culture can’t change',
            'The United States has stopped influencing other countries',
          ],
          answer: 0,
          explanations: [
            'Correct. Ideas from other countries are shaping American views.',
            'Incorrect. Nothing here compares age groups.',
            'Incorrect. The example shows views changing.',
            'Incorrect. Influence can run both ways. This example shows only one direction.',
          ],
        },
      ],
      revisit:
        'Political socialization: family, schools, peers, media, civic and religious groups shape beliefs over a lifetime. Political culture is shared by ' +
        'a country; ideology belongs to a person. Globalization carries values both ways.',
    },
    {
      id: '4.3–4.4',
      ced: 'LO 4.3.A, 4.4.A',
      title: 'How Age and Events Change Ideology',
      minutes: 6,
      summary:
        'Generational effects come from what an age group lived through. Life cycle effects come from the stage of life a person is in. Major events ' +
        'such as wars and economic crises shape beliefs, especially for young people.',
      body: String.raw`### Two effects that look alike
| | Generational effect | Life cycle effect |
|---|---|---|
| Cause | An experience an age group **shared** | A **stage of life** everyone passes through |
| Example | People who came of age in the Great Depression supported government aid for decades | People care more about property taxes after they buy a home |
| Over time | Stays with the group as it ages | Changes as a person ages |

### How to tell them apart
Follow **one group of people** over time.
- If their views stay the same as they age, it's generational.
- If their views change, and each younger group changes the same way at the same age, it's life cycle.

A single poll that compares ages can't tell you which one it is.

### Major events
Major events are part of political socialization, which in turn influences ideology.
- The **Great Depression** raised support for a larger federal role in the economy.
- **Vietnam and Watergate** lowered trust in government.
- The **September 11 attacks** raised trust in government for a time, and support for security measures.

The same event can affect people differently. Someone who is 18 when it happens is often influenced more than someone who is 60, because their beliefs are still forming.`,
      blocks: [],
      precheck: {
        question: 'Many people start to care more about Social Security as they near retirement, in every generation. What kind of effect is this?',
        choices: ['Life cycle effect', 'Generational effect', 'Globalization', 'Sampling error'],
        answer: 0,
        explanations: [
          'Correct. It comes from a stage of life that every generation reaches.',
          'Incorrect. A generational effect belongs to one age group because of what it lived through.',
          'Incorrect. No influence from other countries is involved.',
          'Incorrect. Sampling error is about polls, not about why people change their minds.',
        ],
      },
      checkpoints: [
        {
          question: 'Researchers follow people who were 18 to 24 during a severe recession. Thirty years later they still support government job programs more than people five years younger or older. What does this suggest?',
          choices: [
            'A generational effect, because a shared experience had a lasting influence',
            'A life cycle effect, because their views changed as they aged',
            'A life cycle effect, because they were young at the time',
            'No effect, because their views stayed the same',
          ],
          answer: 0,
          explanations: [
            'Correct. The group kept its view for 30 years, and it stands out from people close in age.',
            'Incorrect. Their views didn’t change as they aged.',
            'Incorrect. Being young explains why the event mattered to them, but the view stayed after they were no longer young.',
            'Incorrect. Staying different from other age groups is the effect.',
          ],
        },
        {
          question: 'One poll from this year shows that people over 65 are more conservative than people under 30. Which conclusion does the poll alone support?',
          choices: [
            'The two age groups differ, but the reason is unclear',
            'People become more conservative as they age',
            'The older group had a shared experience that made it conservative',
            'People under 30 will be conservative at 65',
          ],
          answer: 0,
          explanations: [
            'Correct. One poll can’t separate a life cycle effect from a generational effect.',
            'Incorrect. That is a life cycle claim. You’d have to follow the same people over time.',
            'Incorrect. That is a generational claim, and this poll has no evidence for the cause.',
            'Incorrect. The poll describes today. It can’t show how a group will change.',
          ],
        },
      ],
      revisit:
        'Generational effect: a shared experience that stays with an age group. Life cycle effect: views that change with stage of life. Major events ' +
        'socialize people, young adults most. One poll can’t tell the two effects apart.',
    },
    {
      id: '4.5',
      ced: 'LO 4.5.A',
      title: 'Measuring Public Opinion',
      minutes: 8,
      summary:
        'Scientific polls use random samples, neutral questions and honest reporting. The margin of error shrinks as the sample grows. Know four types: ' +
        'opinion, benchmark, tracking and exit polls.',
      body: String.raw`### Four types of polls
| Type | What it does |
|---|---|
| **Opinion poll** | Measures views on issues |
| **Benchmark poll** | Sets a starting point for how people see a candidate |
| **Tracking poll** | Repeats during a campaign to see how support changes |
| **Exit poll** | Asks people leaving the polls how they voted and why |

### What makes a poll scientific
1. **An accurate sample.** In a **random sample**, everyone in the population has an equal chance of being picked. About 1,000 people can represent the whole country if they're picked at random.
2. **A margin of error.** It says how far the result may be from the real number because only some people were asked.
3. **Neutral questions.** The wording can't push people toward an answer.
4. **Accurate reporting.** The poll says who was asked, how, and when, and its conclusions fit the data.

### Reading a margin of error
A poll has Rivera at 48% and Chen at 45%, with a margin of ±3 points. Rivera's support could be 45% to 51%. Chen's could be 42% to 48%. The ranges overlap, so the race is **too close to call**.

### Bigger isn't always better
In 1936 *Literary Digest* got more than 2 million replies and predicted that Alf Landon would beat Franklin Roosevelt. Roosevelt won 46 of 48 states. The magazine had mailed ballots to people on lists such as car owners and phone subscribers, and only those who cared enough wrote back. A large sample doesn't fix a biased one.

### Try it
Run polls with a random sample. Slide the number of people from 100 to 5,000 and watch the ranges shrink. Then switch to website visitors and try to fix the result with a bigger sample.`,
      blocks: [{ type: 'sim', sim: 'poll-lab' }],
      precheck: {
        question: 'A news site asks visitors to click “yes” or “no,” and 200,000 people answer. What is the main problem with the poll?',
        choices: [
          'The people who answered chose themselves, so they may not represent the public',
          'The sample is too small',
          'The margin of error is too large',
          'It should have asked only people who voted',
        ],
        answer: 0,
        explanations: [
          'Correct. It isn’t a random sample, and the size doesn’t fix that.',
          'Incorrect. 200,000 is far more than most scientific polls use.',
          'Incorrect. The margin would be tiny if this were a random sample. The bias is the problem.',
          'Incorrect. A poll of voters could also be biased if people choose themselves.',
        ],
      },
      checkpoints: [
        {
          question: 'A poll of 1,000 likely voters has Candidate A at 49% and Candidate B at 46%, with a margin of error of ±3 points. What can you conclude?',
          choices: [
            'The race is too close to call',
            'Candidate A will win by 3 points',
            'Candidate A is clearly ahead',
            'The poll is invalid, because 5% didn’t pick either candidate',
          ],
          answer: 0,
          explanations: [
            'Correct. A’s range is 46–52% and B’s is 43–49%, so the ranges overlap.',
            'Incorrect. A poll is an estimate from one day, not a prediction of the exact result.',
            'Incorrect. The 3-point lead is within what the margin allows for.',
            'Incorrect. Undecided voters are normal and don’t make a poll invalid.',
          ],
        },
        {
          question: 'A campaign polls the same state every week from August to November to see whether its ads are working. What type of poll is this?',
          choices: ['Tracking poll', 'Benchmark poll', 'Exit poll', 'Opt-in poll'],
          answer: 0,
          explanations: [
            'Correct. It repeats over time to follow changes.',
            'Incorrect. A benchmark poll is taken at the start to set a baseline.',
            'Incorrect. An exit poll asks people who have just voted.',
            'Incorrect. Opt-in describes how people are sampled. Nothing here says they chose themselves.',
          ],
        },
      ],
      revisit:
        'Opinion, benchmark (baseline), tracking (over time), exit (after voting). Scientific = random sample, margin of error, neutral wording, honest ' +
        'reporting. A bigger sample cuts the margin of error, not the bias. Overlapping ranges = too close to call.',
    },
    {
      id: '4.6',
      ced: 'LO 4.6.A',
      title: 'Evaluating Public Opinion Data',
      minutes: 6,
      summary:
        'Before trusting a claim based on a poll, check who was asked, how, when, by whom, and whether the claim goes beyond the data. Polls also ' +
        'influence elections and policy debates.',
      body: String.raw`### Five questions to ask
1. **Who was asked?** All adults, registered voters and likely voters can give different answers.
2. **How were they picked?** Random or self-selected?
3. **What was the wording?** Neutral or loaded?
4. **When was it taken?** An old poll misses later events.
5. **Who paid for it?** A campaign may release only the polls it likes.

${steps({
  title: '“Voters support the park tax.” Poll of 400 adults: 52% yes, 48% no, ±5 points. Is the claim right?',
  steps: [
    { title: 'Check who was asked', body: 'The poll asked **adults**. The headline says **voters**. Not every adult votes.' },
    { title: 'Apply the margin of error', body: 'Yes could be 47% to 57%. No could be 43% to 53%. The ranges overlap.' },
    { title: 'Compare the claim with the data', body: 'The data can’t show that a majority supports the tax, and it doesn’t describe voters.' },
    { title: 'Write what it does show', body: 'Adults were closely divided on the tax at the time of the poll.' },
  ],
  answer: 'No. The result is too close to call, and the poll asked adults, not voters.',
})}

### Why polls matter
- **In elections,** polls affect who gets donations, news coverage and debate invitations.
- **In policy debates,** officials point to polls to support a bill, or back away from an unpopular one.
- So a bad poll can do real damage, and a good one can still be misread.

### When polls miss
In 2016 most national polls had Hillary Clinton ahead by about 3 points. Clinton won the popular vote by about 2, so those polls were close. But several **state** polls missed, and Donald Trump won the Electoral College. Possible reasons include voters who decided late and samples with too few voters without college degrees.

National polls measure the popular vote. The Electoral College is decided state by state.`,
      blocks: [],
      precheck: {
        question: 'Which fact would most weaken a claim that “most Americans support the bill”?',
        choices: [
          'The poll asked only members of one party',
          'The poll was a random sample of 1,200 adults',
          'The poll reported its margin of error',
          'The poll was taken last week',
        ],
        answer: 0,
        explanations: [
          'Correct. One party’s members don’t represent all Americans.',
          'Incorrect. That makes the claim stronger.',
          'Incorrect. Reporting the margin is a sign of a careful poll.',
          'Incorrect. A recent poll is better evidence than an old one.',
        ],
      },
      checkpoints: [
        {
          question: 'An interest group reports that 81% of people agree with this question: “Should politicians be allowed to waste your money on a wall-to-wall bike path?” What is the best criticism?',
          choices: [
            'The wording pushes people toward one answer',
            'The percentage is too high to be real',
            'Bike paths aren’t a political issue',
            'It should have been a tracking poll',
          ],
          answer: 0,
          explanations: [
            'Correct. “Waste your money” is loaded language.',
            'Incorrect. High agreement is possible. The question itself is the problem.',
            'Incorrect. Spending public money is a political issue.',
            'Incorrect. Repeating a loaded question would repeat the bias.',
          ],
        },
        {
          question: 'A national poll shows a candidate ahead by 2 points, but the candidate loses the election. Which explanation doesn’t require the poll to be wrong?',
          choices: [
            'The candidate won the popular vote but lost the Electoral College',
            'The poll’s sample left out rural voters',
            'The poll used a loaded question',
            'The poll reported the wrong candidate as ahead',
          ],
          answer: 0,
          explanations: [
            'Correct. A national poll measures the popular vote, and states decide the Electoral College.',
            'Incorrect. That would make the sample inaccurate.',
            'Incorrect. That would bias the results.',
            'Incorrect. That would be an error in reporting.',
          ],
        },
      ],
      revisit:
        'Ask who, how, what wording, when and who paid. Check the claim against the population and the margin of error. Polls influence elections and ' +
        'policy. National polls measure the popular vote, not the Electoral College.',
    },
    {
      id: '4.7–4.8',
      ced: 'LO 4.7.A, 4.8.A',
      title: 'Ideology, Parties and Policymaking',
      minutes: 6,
      summary:
        'Democratic platforms generally align with liberal positions and Republican platforms with conservative ones. Policy reflects the people who ' +
        'take part in politics at the time, and it balances liberty against order.',
      body: String.raw`### Ideology and party
An **ideology** is a set of beliefs about what government should do. A **party** is an organization that tries to win elections.

- The **Democratic Party** platform generally aligns with **liberal** positions.
- The **Republican Party** platform generally aligns with **conservative** positions.

"Generally" matters. A Democrat can hold some conservative views, and a Republican can hold some liberal ones.

### Where the ideologies differ
| | Liberal | Conservative | Libertarian |
|---|---|---|---|
| Regulating business | More | Less | Little or none |
| National role in education, health | Larger | Smaller; leave more to states | Little at any level |

Libertarians want little government in **both** areas, so they don't fit neatly in either major party.

### Whose views become policy?
Public policy reflects the beliefs of citizens **who take part in politics at that time**. If older people vote at higher rates, officials pay more attention to what older people want. As participation changes, so does policy.

### Liberty and order
Many debates come down to a trade-off:
- **Individual liberty:** freedom from government control
- **Stability and order:** government action to keep people safe

After the September 11 attacks, Congress passed the USA PATRIOT Act, which expanded surveillance. In 2015 the USA FREEDOM Act limited part of that power. The balance moved toward order and then partway back.`,
      blocks: [],
      precheck: {
        question: 'A voter wants lower business regulation and also wants the government to stay out of personal decisions. Which ideology fits best?',
        choices: ['Libertarian', 'Liberal', 'Conservative', 'Keynesian'],
        answer: 0,
        explanations: [
          'Correct. Libertarians want little government in both economic and personal matters.',
          'Incorrect. Liberals generally favor more regulation of the marketplace.',
          'Incorrect. Conservatives favor less regulation of business, but staying out of personal decisions across the board is the libertarian position.',
          'Incorrect. Keynesian describes a view of fiscal policy, not a political ideology.',
        ],
      },
      checkpoints: [
        {
          question: 'Turnout among voters under 30 rises sharply for several elections, and Congress then debates more bills on student debt. What does this best illustrate?',
          choices: [
            'Policy reflects the views of the people who take part in politics',
            'Policy reflects the views of all citizens equally',
            'Young people are becoming more conservative',
            'Parties don’t respond to voters',
          ],
          answer: 0,
          explanations: [
            'Correct. As a group takes part more, officials respond to its concerns.',
            'Incorrect. If that were true, turnout wouldn’t change what Congress debates.',
            'Incorrect. The question gives turnout, not ideology.',
            'Incorrect. The example shows officials responding.',
          ],
        },
        {
          question: 'Congress debates letting police collect phone location data without a warrant. Supporters cite public safety, and opponents cite privacy. Which tension is this?',
          choices: [
            'Individual liberty versus stability and order',
            'Free enterprise versus regulation',
            'Fiscal policy versus monetary policy',
            'Generational effects versus life cycle effects',
          ],
          answer: 0,
          explanations: [
            'Correct. Privacy is a liberty claim, and public safety is an order claim.',
            'Incorrect. The debate is about police power, not business.',
            'Incorrect. Those are ways to manage the economy.',
            'Incorrect. Those explain why views differ by age.',
          ],
        },
      ],
      revisit:
        'Democratic platforms lean liberal; Republican platforms lean conservative; libertarians want little government in both economic and social ' +
        'matters. Policy reflects those who participate. Many debates weigh liberty against order.',
    },
    {
      id: '4.9',
      ced: 'LO 4.9.A–B',
      title: 'Ideology and Economic Policy',
      minutes: 8,
      summary:
        'Liberals favor more regulation of the market, conservatives less, libertarians little or none. Congress and the president use fiscal policy ' +
        '(taxes and spending). The Federal Reserve uses monetary policy (interest rates).',
      body: String.raw`### Regulating the market
- **Liberal:** more regulation, for example a higher minimum wage or stricter pollution limits.
- **Conservative:** fewer regulations, so businesses can compete and grow.
- **Libertarian:** little or none, beyond protecting **property rights** and **voluntary trade**.

### Fiscal or monetary?
| | Fiscal policy | Monetary policy |
|---|---|---|
| Who | Congress and the president | The **Federal Reserve** (the Fed) |
| Tools | Taxes and spending | Interest rates |
| Elected? | Yes | No, the Fed is **independent** |

The Fed has two goals: **maximum employment** and **price stability**. Its leaders are appointed by the president and confirmed by the Senate, but they don't need approval for each decision. That lets them make unpopular choices, such as raising rates.

### Two views of fiscal policy
- **Keynesian:** in a recession, the government should spend more or cut taxes to raise demand, even if the deficit grows. Liberals tend to favor this view.
- **Supply-side:** cut taxes and regulation so that people and businesses work, invest and produce more. Conservatives tend to favor this view.

Both can include a tax cut. The **reason** separates them: raising demand or encouraging production.

### Try it
Start in a recession. Bring both bars into the green using fiscal policy only, and watch the deficit. Then reset and pair one fiscal tool with the Fed. How does the deficit compare? Now switch to high inflation and find what has to change.`,
      blocks: [{ type: 'sim', sim: 'economy-lab' }],
      precheck: {
        question: 'Which action is monetary policy?',
        choices: [
          'The Federal Reserve raises interest rates',
          'Congress cuts income taxes',
          'The president signs a bill to build highways',
          'Congress raises the minimum wage',
        ],
        answer: 0,
        explanations: [
          'Correct. The Fed influences the economy through interest rates.',
          'Incorrect. Tax changes are fiscal policy.',
          'Incorrect. Government spending is fiscal policy.',
          'Incorrect. That is a regulation of the marketplace.',
        ],
      },
      checkpoints: [
        {
          question: 'During a recession, a senator says, “Private spending has collapsed, so the government has to step in and spend.” Which view is this?',
          choices: ['Keynesian', 'Supply-side', 'Libertarian', 'Monetary'],
          answer: 0,
          explanations: [
            'Correct. Keynesians want government to raise demand in a recession.',
            'Incorrect. Supply-side supporters would cut taxes and regulation to encourage production.',
            'Incorrect. Libertarians want little government role in the economy.',
            'Incorrect. Monetary policy uses interest rates, and the Fed decides it.',
          ],
        },
        {
          question: 'A president publicly asks the Fed to lower interest rates before an election, and the Fed keeps them the same. What does this show?',
          choices: [
            'The Fed is independent, so it can set policy without the president’s approval',
            'The Fed has to follow orders from Congress instead',
            'The president controls monetary policy',
            'The Fed can change tax rates',
          ],
          answer: 0,
          explanations: [
            'Correct. Independence lets the Fed pursue its goals without direct political control.',
            'Incorrect. Congress created the Fed and oversees it, but doesn’t order individual rate decisions.',
            'Incorrect. The Fed’s refusal shows that the president doesn’t control it.',
            'Incorrect. Only Congress, with the president’s signature, changes taxes.',
          ],
        },
      ],
      revisit:
        'Regulation: liberals more, conservatives less, libertarians little or none. Fiscal = Congress and president (taxes, spending). Monetary = the ' +
        'independent Fed (interest rates; jobs and stable prices). Keynesian raises demand; supply-side encourages production.',
    },
    {
      id: '4.10',
      ced: 'LO 4.10.A–B',
      title: 'Ideology and Social Policy',
      minutes: 5,
      summary:
        'On social issues such as education and public health, liberals generally favor more national involvement, conservatives favor leaving more to the ' +
        'states, and libertarians favor little government at any level.',
      body: String.raw`### Who should act?
| Ideology | On education, public health and similar issues |
|---|---|
| **Liberal** | More **national** involvement, less left to the states |
| **Conservative** | Less national involvement, **more left to the states** |
| **Libertarian** | Little from **either**, except to protect property or individual liberty |

This connects to federalism from Unit 1. A conservative who opposes a national program may support the same program run by a state. A libertarian would likely oppose both.

### Example: school choice
Some states give families vouchers to pay for private school.
- Many **conservatives** support them, because they give parents and states more control.
- Many **liberals** oppose them, because they may take money from public schools.
- **Libertarians** often support them over public schools alone, because families choose. Some would prefer no government funding at all.

### How policy changes over time
Policy moves with the side that is winning elections. In the 1960s, liberal majorities created Medicare and Medicaid. In 1996, a Republican Congress and a Democratic president, Bill Clinton, changed welfare to give states more control. The level of government involvement reflects which view is more successful **within the parties** at the time.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which ideology does each position fit best?',
            buckets: ['Liberal', 'Conservative', 'Libertarian'],
            items: [
              { label: 'Congress should set health coverage standards for every state', bucket: 0, why: 'It asks for a larger national role in public health.' },
              { label: 'Each state should design its own health program', bucket: 1, why: 'It leaves the issue to the states instead of the national government.' },
              { label: 'Neither Congress nor the states should run health programs', bucket: 2, why: 'It wants little government at any level.' },
              { label: 'Close the federal education department and let states decide', bucket: 1, why: 'It moves responsibility from the national government to the states.' },
              { label: 'Federal money should go to schools in low-income areas', bucket: 0, why: 'It uses national action to address a social issue.' },
              { label: 'Government should protect property and otherwise leave people alone', bucket: 2, why: 'Protecting property and liberty is the exception libertarians accept.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A candidate says public health should be handled by state governments, not Washington. Which ideology does this fit best?',
        choices: ['Conservative', 'Liberal', 'Libertarian', 'Keynesian'],
        answer: 0,
        explanations: [
          'Correct. Conservatives generally favor leaving more social policy to the states.',
          'Incorrect. Liberals generally favor more national involvement.',
          'Incorrect. A libertarian would generally want little state involvement either.',
          'Incorrect. Keynesian is a view of fiscal policy.',
        ],
      },
      checkpoints: [
        {
          question: 'Which pair of positions would a libertarian most likely hold?',
          choices: [
            'Oppose a national school curriculum and oppose a state one',
            'Oppose a national school curriculum and support a state one',
            'Support a national school curriculum and oppose a state one',
            'Support both a national and a state school curriculum',
          ],
          answer: 0,
          explanations: [
            'Correct. Libertarians want little government involvement at either level.',
            'Incorrect. Leaving it to the states is closer to the conservative position.',
            'Incorrect. A larger national role is closer to the liberal position.',
            'Incorrect. That is more government at both levels.',
          ],
        },
        {
          question: 'After an election, the winning party replaces a national program with grants that let states make their own rules. What does this change best illustrate?',
          choices: [
            'Social policy shifts with the ideology that is more successful at the time',
            'Social policy is set by the Federal Reserve',
            'The national government can’t address social issues',
            'Both parties hold the same view of federalism',
          ],
          answer: 0,
          explanations: [
            'Correct. Moving control to the states reflects a conservative view gaining influence.',
            'Incorrect. The Fed sets monetary policy.',
            'Incorrect. The program existed, so it can. The winners chose a different approach.',
            'Incorrect. The change came because a party with a different view won.',
          ],
        },
      ],
      revisit:
        'Liberal: more national involvement. Conservative: less national, more state. Libertarian: little at any level, except to protect property and ' +
        'liberty. Policy trends follow whichever view is winning.',
    },
  ],
};

export default pack;
