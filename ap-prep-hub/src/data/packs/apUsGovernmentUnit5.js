/**
 * AP U.S. Government and Politics Unit 5: Political Participation — study pack.
 *
 * Written against the AP U.S. Government and Politics CED (topics 5.1–5.13).
 * Citizens United v. FEC (2010) is this unit's required case; the pack ties
 * Federalist No. 10 to interest groups. It takes no side on voting laws,
 * campaign money or media bias.
 *
 * Real figures: turnout is from Ballotpedia's table of the voting-eligible
 * population; the 2024 rate for ages 65+ is from the Census Bureau; House
 * re-election is OpenSecrets data (1964–2022); the contribution limits are the
 * FEC's for 2025–26 and change every two years.
 *
 * Simulations: electoral-lab (idea from a MicroSim outline in Dan McCreary's
 * "US Government", chapter 10, CC BY-NC-SA 4.0; see `credits`) and
 * third-party-lab (original). One timeline, five sorts, two worked examples.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });

const pack = {
  slug: 'ap-us-government-and-politics/unit-5',
  subject: 'AP U.S. Government and Politics',
  unit: 'Unit 5: Political Participation',
  examWeight: '20–27% of the exam',
  intro:
    'Who votes, how do they decide, and who tries to influence them? This unit covers voting rights, turnout, parties, interest groups, elections, ' +
    'campaign money and the media. It’s one of the two most heavily tested units.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'US Government',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/us-government/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The Electoral College simulation takes its idea from the Electoral College MicroSim outline in chapter 10.',
    },
  ],
  sections: [
    {
      id: '5.1',
      ced: 'LO 5.1.A–B',
      title: 'Voting Rights and Models of Voting Behavior',
      minutes: 7,
      summary:
        'Amendments and laws opened voting to more people over time. Four models explain how voters decide: rational choice, retrospective, prospective ' +
        'and straight ticket.',
      body: String.raw`### Amendments that expanded participation
| Amendment | Year | What it did |
|---|---|---|
| **14th** | 1868 | Made everyone born or naturalized in the U.S. a citizen, including formerly enslaved people |
| **15th** | 1870 | Gave African American men the right to vote |
| **17th** | 1913 | Let the people elect senators directly, instead of state legislatures |
| **19th** | 1920 | Gave women the right to vote |
| **24th** | 1964 | Ended poll taxes in federal elections |
| **26th** | 1971 | Lowered the voting age to 18 |

A right on paper wasn't always a right in practice. After the 15th Amendment, many states kept Black citizens from voting with literacy tests, poll taxes and violence. The **Voting Rights Act of 1965** banned literacy tests and let the federal government oversee elections in places with a history of discrimination.

### Four models of voting
| Model | The voter asks |
|---|---|
| **Rational choice** | Which choice is best for me? |
| **Retrospective** | How did the party or person in power do recently? |
| **Prospective** | What will each candidate do in the future? |
| **Straight ticket** | Which candidates belong to my party? |

### Telling them apart
- **Re**trospective looks **back**. **Pro**spective looks **forward**.
- Straight-ticket voting is about the ballot: the voter picks the same party for every office.
- A rational choice voter weighs personal interest. If the reason given is a benefit to the voter, choose this one.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Voting rights in order',
            events: [
              { year: 1868, label: '14th Amendment: citizenship for everyone born or naturalized here' },
              { year: 1870, label: '15th Amendment: African American men can vote' },
              { year: 1913, label: '17th Amendment: people elect their senators' },
              { year: 1920, label: '19th Amendment: women can vote' },
              { year: 1965, label: 'Voting Rights Act: literacy tests are banned' },
              { year: 1971, label: '26th Amendment: 18-year-olds can vote' },
            ],
          },
        },
        sort('Which model of voting is this?', ['Rational choice', 'Retrospective', 'Prospective', 'Straight ticket'], [
          ['“Prices went up under this president, so I’m voting for the other party”', 1, 'The voter judges the recent past.'],
          ['“I like her plan to build more housing over the next four years”', 2, 'The voter is predicting what the candidate will do.'],
          ['“His tax plan would save my family the most money”', 0, 'The voter picks what is in their own best interest.'],
          ['“I vote for every candidate from my party, from president to county clerk”', 3, 'One party for every office on the ballot.'],
          ['“The mayor fixed the roads, so she earned another term”', 1, 'The mayor’s record is the reason.'],
          ['“This party would handle the next crisis better”', 2, 'It’s a prediction about the future.'],
        ]),
      ],
      precheck: q(
        'A voter supports the president’s party because the economy grew over the last two years. Which model fits best?',
        ['Retrospective voting', 'Prospective voting', 'Straight-ticket voting', 'Rational choice voting'],
        [
          'Correct. The voter looks back at how the party in power performed.',
          'Incorrect. Prospective voting is based on a prediction about the future.',
          'Incorrect. Nothing says the voter chose the same party for every office.',
          'Incorrect. Rational choice is about the voter’s own best interest. The reason given here is the party’s record.',
        ]
      ),
      checkpoints: [
        q(
          'Before 1964, some states charged a fee to vote. Which best describes the constitutional response?',
          [
            'The 24th Amendment eliminated poll taxes in federal elections',
            'The 15th Amendment ended voting fees for all citizens',
            'The 17th Amendment gave states control over voting fees',
            'The 26th Amendment replaced fees with an age requirement',
          ],
          [
            'Correct. The 24th Amendment removed this structural barrier.',
            'Incorrect. The 15th Amendment banned denying the vote because of race. States then used poll taxes to get around it.',
            'Incorrect. The 17th Amendment is about the direct election of senators.',
            'Incorrect. The 26th Amendment lowered the voting age to 18.',
          ]
        ),
        q(
          'Which pair correctly matches a voting model with a reason?',
          [
            'Prospective: “I trust her to lower health costs next year”',
            'Retrospective: “I agree with what he promises to do”',
            'Straight ticket: “I pick the best person for each office”',
            'Rational choice: “I always vote the way my parents do”',
          ],
          [
            'Correct. The voter is predicting future performance.',
            'Incorrect. A promise is about the future, so this is prospective.',
            'Incorrect. Straight-ticket voters choose one party for all offices.',
            'Incorrect. Following family isn’t a judgment about one’s own best interest.',
          ]
        ),
      ],
      revisit:
        '14th citizenship, 15th race, 17th direct election of senators, 19th women, 24th poll taxes, 26th age 18. Voting models: rational choice (best ' +
        'for me), retrospective (past), prospective (future), straight ticket (one party for every office).',
    },
    {
      id: '5.2',
      ced: 'LO 5.2.A',
      title: 'Voter Turnout',
      minutes: 7,
      summary:
        'Turnout depends on state rules, the type of election, demographics and political efficacy. Presidential elections bring out far more voters ' +
        'than midterms.',
      body: String.raw`### What affects whether people vote
- **Structural barriers**: rules and conditions that make voting harder, such as short polling hours or few absentee ballots.
- **Political efficacy**: the belief that your participation makes a difference. People with high efficacy are more likely to vote.
- **Demographics**: turnout rises with age, education and income.

### States run elections
States make most election rules, so voting is easier in some places than in others. Rules that differ include:
- polling hours and the number of polling places
- **voter ID** laws
- early voting, absentee voting and voting by mail
- how to register: in person, online or automatically

### The type of election matters
Share of the voting-eligible population that voted:

| Year | Election | Turnout |
|---|---|---|
| 2016 | Presidential | 60% |
| 2018 | Midterm | 50% |
| 2020 | Presidential | 67% |
| 2022 | Midterm | 46% |
| 2024 | Presidential | 64% |

Every midterm is lower than every presidential election. Midterms get less attention, and there is no presidential race at the top of the ballot.

Age matters too. In 2024, citizens aged 65 and over voted at the highest rate of any age group, about 75%.

### What shapes the choice itself
Once people decide to vote, these factors influence **who** they vote for:
- party identification and ideology (party identification is a strong predictor)
- the candidate's characteristics
- current political issues
- religion, age, gender, race and ethnicity

Keep the two questions separate. "Will they vote?" is turnout. "Whom will they choose?" is voter choice.

${steps({
  title: 'Answer a data question with the turnout table',
  steps: [
    { title: 'Identify', body: 'Read the table for one fact. Turnout in 2022 was 46%, the lowest of the five elections.' },
    { title: 'Describe a pattern', body: 'Compare groups, not single years. The three presidential elections run from 60% to 67%. The two midterms are 46% and 50%.' },
    { title: 'Draw a conclusion and explain it', body: 'More people vote when the presidency is on the ballot, because those races get more media coverage and campaign spending.' },
    { title: 'Name a limit of the data', body: 'The table shows turnout for the whole country. It can’t tell you why people stayed home, or how turnout differed by state or age.' },
  ],
  answer: 'Turnout is higher in presidential elections than in midterms, but this table alone doesn’t show the cause.',
})}`,
      blocks: [
        sort('Why might this change turnout?', ['State rule', 'Political efficacy', 'Type of election', 'Demographics'], [
          ['Polls close at 6 p.m., before many people leave work', 0, 'Polling hours are set by the state.'],
          ['“My vote never changes anything, so why bother?”', 1, 'The person doubts that participating matters.'],
          ['There is no presidential race this year', 2, 'Midterms draw fewer voters.'],
          ['A county has many residents over 65', 3, 'Age is a demographic characteristic, and older people vote more.'],
          ['Drivers are registered automatically when they renew a license', 0, 'Registration procedures are state rules.'],
          ['After winning a local fight over a park, neighbors start to vote', 1, 'Seeing results raises political efficacy.'],
        ]),
      ],
      precheck: q(
        'Which is the best example of a structural barrier to voting?',
        [
          'A state allows no early voting and closes polls at 6 p.m.',
          'A citizen believes voting makes no difference',
          'A voter dislikes both candidates',
          'A voter switches parties because of one issue',
        ],
        [
          'Correct. Rules about when people can vote are structural.',
          'Incorrect. That is low political efficacy.',
          'Incorrect. That is a personal view of the candidates.',
          'Incorrect. That is about which candidate to choose, not about whether voting is difficult.',
        ]
      ),
      checkpoints: [
        q(
          'State X has higher turnout than State Y in the same election. Which difference in state law could best explain it?',
          [
            'State X mails a ballot to every registered voter',
            'State X has more members in the House of Representatives',
            'State X requires registration a month before the election',
            'State X has fewer polling places for each voter',
          ],
          [
            'Correct. Voting by mail lowers the time and effort needed to vote.',
            'Incorrect. House seats follow population. They don’t make voting easier.',
            'Incorrect. An early deadline is a barrier that would tend to lower turnout.',
            'Incorrect. Fewer polling places usually mean longer lines, which lowers turnout.',
          ]
        ),
        q(
          'A midterm has 48% turnout, and the presidential election two years later has 64%. Which conclusion does this data support?',
          [
            'Turnout was higher when the presidency was on the ballot',
            'New voting laws caused turnout to rise',
            'Older voters stopped voting in the midterm',
            'The same people voted in both elections',
          ],
          [
            'Correct. It states only what the numbers show.',
            'Incorrect. The data says nothing about laws, so it can’t show a cause.',
            'Incorrect. The data isn’t broken down by age.',
            'Incorrect. Turnout is a total. It doesn’t show which individuals voted.',
          ]
        ),
      ],
      revisit:
        'Turnout depends on state rules (ID, hours, registration, mail and early voting), election type (presidential above midterm), political efficacy ' +
        'and demographics. Voter choice depends on party identification, candidates, issues and demographics.',
    },
    {
      id: '5.3',
      ced: 'LO 5.3.A–B',
      title: 'Political Parties',
      minutes: 6,
      summary:
        'Parties, interest groups, elections and the media are linkage institutions: they connect people to policymakers. Parties do this by mobilizing ' +
        'voters, writing platforms, recruiting candidates, running campaigns and organizing legislatures.',
      body: String.raw`### Linkage institutions
A **linkage institution** is a channel that lets people communicate their preferences to policymakers. There are four:
1. **Political parties**
2. **Interest groups**
3. **Elections**
4. **Media**

Congress, the president and the courts are **not** linkage institutions. They are the policymakers at the other end.

### Party or interest group?
A **party** wants to win offices and run the government. An **interest group** wants to influence policy, whoever holds office. Parties nominate candidates. Interest groups don't.

### What parties do
| Function | Example |
|---|---|
| **Mobilize and educate voters** | Registration drives, rides to the polls, mailers |
| **Write a platform** | A statement of the party's goals, adopted at the national convention |
| **Recruit candidates** | Asking a popular mayor to run for Congress |
| **Manage campaigns** | Raising money and planning media strategy |
| **Organize legislatures** | Choosing leaders and committee chairs |

The last one is easy to forget. The majority party in the House picks the Speaker, and in both chambers it chairs the committees. So parties affect the government as well as voters.`,
      blocks: [
        sort('Which party function is this?', ['Mobilize and educate voters', 'Platform', 'Recruit candidates', 'Manage campaigns', 'Organize legislatures'], [
          ['Volunteers knock on doors to remind people to vote', 0, 'They are getting supporters to the polls.'],
          ['Delegates adopt a statement of the party’s goals', 1, 'A platform lists what the party stands for.'],
          ['State leaders ask a school superintendent to run for the Senate', 2, 'The party is finding someone to run.'],
          ['The party holds a dinner to raise money for its ads', 3, 'Fundraising and media strategy are campaign management.'],
          ['The majority party chooses who chairs each House committee', 4, 'Parties run the committee and leadership systems.'],
          ['A party website explains how to register', 0, 'It’s voter education.'],
        ]),
      ],
      precheck: q(
        'Which of these is a linkage institution?',
        ['The news media', 'The Supreme Court', 'The Department of Justice', 'The House Ways and Means Committee'],
        [
          'Correct. Media, parties, interest groups and elections connect people to policymakers.',
          'Incorrect. The Court is a policymaking institution, not a link to one.',
          'Incorrect. It’s part of the bureaucracy, which carries out policy.',
          'Incorrect. A congressional committee makes policy.',
        ]
      ),
      checkpoints: [
        q(
          'What most clearly separates a political party from an interest group?',
          [
            'A party nominates candidates and tries to control the government',
            'A party tries to influence public policy',
            'A party raises money for political activity',
            'A party communicates people’s views to officials',
          ],
          [
            'Correct. Interest groups try to influence officials but don’t nominate their own candidates.',
            'Incorrect. Both do this.',
            'Incorrect. Both raise money.',
            'Incorrect. Both are linkage institutions.',
          ]
        ),
        q(
          'After an election, one party wins most seats in the House. How does this most directly affect the way the House works?',
          [
            'The majority party chooses the Speaker and leads the committees',
            'The majority party can pass laws without the Senate',
            'The majority party appoints members to fill all other seats',
            'The majority party’s platform automatically becomes law',
          ],
          [
            'Correct. Committee and leadership systems are organized by party.',
            'Incorrect. Bills must pass both chambers.',
            'Incorrect. House members are elected, not appointed.',
            'Incorrect. A platform is a statement of goals. Each bill still has to pass.',
          ]
        ),
      ],
      revisit:
        'Linkage institutions: parties, interest groups, elections, media. Parties mobilize and educate voters, write platforms, recruit candidates, manage ' +
        'campaigns, and organize the leadership and committees of legislatures.',
    },
    {
      id: '5.4',
      ced: 'LO 5.4.A',
      title: 'How and Why Political Parties Change and Adapt',
      minutes: 6,
      summary:
        'Campaigns now center on candidates, and primaries let voters choose nominees, so parties have lost some control. They adapt by appealing to new ' +
        'groups and by using data and technology. Critical elections bring realignment.',
      body: String.raw`### Parties have less control over nominees
Party leaders once chose candidates behind closed doors. Today voters choose most nominees in **primaries**, so a candidate can win without the support of party leaders.

Campaigns are also **candidate-centered**. The public pays attention to the person, not the party. Candidates raise their own money, hire their own staff and speak directly to voters on social media.

### Parties appeal to coalitions
A **coalition** is a set of groups that support the same party. Parties change their policies and messages to win over groups such as young voters, suburban parents or union members.

### What has changed party structure
| Cause | Effect |
|---|---|
| **Critical elections** | Groups of voters switch parties for a long time. This is **realignment**. |
| **Campaign finance law** | Limits on money given to parties push donors toward outside groups. |
| **Communication and data technology** | Parties can send each voter a message made for them. |

The classic critical election is **1932**. During the Great Depression, Franklin Roosevelt brought urban workers, Black voters, Southern whites and others into a New Deal coalition that kept Democrats strong for decades.

### Realignment or dealignment?
- **Realignment**: voters move from one party to another.
- **Dealignment**: voters leave parties and become independents. (This word isn't in the course framework, but it appears in many textbooks.)

### Data
Parties keep files on voters: whether they vote, where they live, what they care about. They use the data to decide whose door to knock on. This is **microtargeting**.`,
      blocks: [
        sort('What is making the party change?', ['Candidate-centered campaigns', 'New coalition', 'Critical election', 'Data and technology'], [
          ['A celebrity with no party ties wins a primary by speaking to fans online', 0, 'The focus is on the candidate, and party leaders had little say.'],
          ['A party adds child care to its message to win over young parents', 1, 'It’s changing policy to attract a demographic group.'],
          ['In one election, factory towns switch parties and stay switched for 30 years', 2, 'A lasting shift is a realignment.'],
          ['An app tells volunteers which houses hold undecided voters', 3, 'The party uses voter data to reach people.'],
          ['Ads show the candidate’s family and never name the party', 0, 'The person is the focus, not the party.'],
          ['A party runs ads in Spanish to reach more Latino voters', 1, 'It’s adapting its messaging to a group.'],
        ]),
      ],
      precheck: q(
        'Which change most weakened party leaders’ control over who gets nominated?',
        [
          'Voters choosing nominees in primary elections',
          'Parties writing national platforms',
          'Parties collecting data about voters',
          'Congress organizing its committees by party',
        ],
        [
          'Correct. Primaries moved the choice from leaders to voters.',
          'Incorrect. Platforms state goals. They don’t decide nominations.',
          'Incorrect. Data helps parties reach voters.',
          'Incorrect. This gives parties influence inside Congress.',
        ]
      ),
      checkpoints: [
        q(
          'In one election, a region that voted for Party A for decades switches to Party B, and it stays with Party B for a generation. What is this called?',
          ['A party realignment', 'Split-ticket voting', 'A candidate-centered campaign', 'Prospective voting'],
          [
            'Correct. A lasting shift of voters between parties is a realignment, and the election that starts it is a critical election.',
            'Incorrect. That means choosing different parties for different offices on one ballot.',
            'Incorrect. That describes a campaign focused on the person.',
            'Incorrect. That is a way for one voter to decide.',
          ]
        ),
        q(
          'A party uses shopping and voting records to send different messages to different voters. Which statement best explains why?',
          [
            'It lets the party reach and mobilize the people most likely to respond',
            'It lets the party choose its nominee without a primary',
            'It is required by campaign finance law',
            'It keeps other parties off the ballot',
          ],
          [
            'Correct. Parties use data to improve outreach and mobilization.',
            'Incorrect. Data doesn’t replace primaries.',
            'Incorrect. No law requires it.',
            'Incorrect. Ballot access is set by state law.',
          ]
        ),
      ],
      revisit:
        'Candidate-centered campaigns and primaries weakened party control of nominations. Parties adapt to demographic coalitions, critical elections ' +
        '(realignment), campaign finance law, and data and communication technology.',
    },
    {
      id: '5.5',
      ced: 'LO 5.5.A',
      title: 'Third-Party Politics',
      minutes: 7,
      summary:
        'Winner-take-all districts make it hard for third parties to win seats. When a third party’s idea becomes popular, a major party often adopts it, ' +
        'which takes away the reason to vote for the third party.',
      body: String.raw`### Barrier 1: winner-take-all
In a **winner-take-all** district, the candidate with the most votes gets the only seat. Second and third place get nothing.

In a **proportional** system, a party with 20% of the votes gets about 20% of the seats. Many democracies use it, and they often have several parties.

Winner-take-all helps the two-party system in three ways:
1. A party with 15% support everywhere can win zero seats.
2. Voters worry about **wasting** their vote, so they choose a major party.
3. A third party can be a **spoiler**. It takes votes from the major party closest to it, and the other major party wins.

In 1992, Ross Perot won about 19% of the popular vote and **no** electoral votes.

### Barrier 2: major parties borrow the ideas
When a third party's issue catches on, a major party adds it to its own platform. The third party loses voters, even though its idea wins. In the 1890s, the Populist Party called for a graduated income tax and the direct election of senators. Both later became constitutional amendments, but the party disappeared.

### Other barriers
Third parties also face ballot access rules, which vary by state, and they get less money and less news coverage. If a question asks for a **structural** barrier, winner-take-all is the safest answer.

### In the simulation
1. Start with voters spread everywhere at 18%. Compare the two seat counts.
2. Put the third party's voters mostly in districts 5 and 6.
3. Set the votes to come mostly from teal, and see who gains.`,
      blocks: [{ type: 'sim', sim: 'third-party-lab' }],
      precheck: q(
        'A third party wins 15% of the vote in every district but no seats. What best explains this?',
        [
          'Each district gives its only seat to the candidate with the most votes',
          'Third parties aren’t allowed to run for Congress',
          'Seats are divided by each party’s share of the vote',
          'The Constitution requires two parties',
        ],
        [
          'Correct. Winner-take-all gives nothing to a party that never comes first.',
          'Incorrect. They can run, but they face barriers.',
          'Incorrect. That is a proportional system, and it would give the party seats.',
          'Incorrect. The Constitution doesn’t mention parties.',
        ]
      ),
      checkpoints: [
        q(
          'A small party runs on banning a chemical in food. The next year, a major party adds the ban to its platform. What will most likely happen to the small party?',
          [
            'It will lose voters, because they can support the idea through a major party',
            'It will win more seats, because its idea became popular',
            'It will be required to merge with the major party',
            'It will gain seats through proportional representation',
          ],
          [
            'Correct. Adopting a third party’s agenda is a barrier to its success.',
            'Incorrect. The idea gains support, but the small party no longer owns it.',
            'Incorrect. No rule requires a merger.',
            'Incorrect. U.S. elections for Congress are winner-take-all.',
          ]
        ),
        q(
          'Two districts have the same voters. In District 1, the result is teal 48%, amber 52%. In District 2, a third party runs and the result is teal 40%, amber 46%, third 14%. Which claim does the data support?',
          [
            'The third party drew voters from both major parties, and amber won both districts',
            'The third party caused teal to lose a district it would have won',
            'The third party won a seat under winner-take-all rules',
            'Amber lost the most voters to the third party',
          ],
          [
            'Correct. Teal fell by 8 points and amber by 6, and amber finished first each time.',
            'Incorrect. Teal lost District 1 too, with no third party running.',
            'Incorrect. With 14%, it came in last.',
            'Incorrect. Teal lost 8 points, and amber lost 6.',
          ]
        ),
      ],
      revisit:
        'Winner-take-all districts are a structural barrier: no seat without finishing first. Proportional systems give seats by vote share. Major parties ' +
        'also adopt third-party ideas, which takes their voters.',
    },
    {
      id: '5.6',
      ced: 'LO 5.6.A–B',
      title: 'Interest Groups Influencing Policymaking',
      minutes: 8,
      summary:
        'Interest groups educate, lobby, draft bills, mobilize members and file amicus briefs. Their influence depends on members, money and access. Free ' +
        'riders are a problem that groups solve with selective benefits.',
      body: String.raw`### What interest groups do
- **Educate** voters and officeholders
- **Lobby**: meet with officials to persuade them
- **Draft legislation**
- **Mobilize members** to put pressure on officials
- File an **amicus curiae brief**: a "friend of the court" document with extra information for the justices

An interest group doesn't write a court's opinion or vote on a bill. It supplies information and pressure.

### Iron triangles and issue networks
| | Iron triangle | Issue network |
|---|---|---|
| Who | One interest group, one congressional committee, one agency | Many groups, experts, media and officials |
| How long | Long and stable | Forms around an issue, then breaks up |
| Example | Farm groups, the agriculture committees, the Department of Agriculture | Everyone working on internet privacy |

In an iron triangle, each side gives the others something. The group gives election support to the committee. The committee gives funding to the agency. The agency gives favorable rules to the group.

### Why some groups have more influence
1. **Members.** AARP can mobilize millions of older Americans.
2. **Money.** Large reserves pay for lobbyists and ads.
3. **Access.** Some groups talk to policymakers often and directly.

### The free rider problem
A **free rider** benefits from a group's work without paying. If a group wins cleaner air, everyone breathes it, members or not. So why join?

Groups answer with **selective benefits**: goods and services only for members, such as discounts, insurance or a magazine.

### Good or bad?
In Federalist No. 10, James Madison warned about **factions**, but he argued that a large republic would have so many that no single one could take over. That supports a pluralist view: groups compete, and policy is a compromise. Critics reply that groups with more money and access win more often.`,
      blocks: [
        sort('What does each example show?', ['Iron triangle', 'Issue network', 'Free rider', 'Selective benefit'], [
          ['A defense contractor group, the armed services committees and the Defense Department work together for decades', 0, 'One group, congressional committees and an agency in a lasting bond.'],
          ['Doctors, tech firms, parents and reporters push for rules on children’s apps, then move on', 1, 'Many different actors come together around one issue.'],
          ['A worker gets the raise a union won but doesn’t pay dues', 2, 'The worker benefits without supporting the group.'],
          ['Members get cheaper car insurance', 3, 'Only members receive it, so it’s a reason to join.'],
          ['A hiker enjoys land that a conservation group saved but never donates', 2, 'The hiker gains without paying.'],
          ['A teachers’ group offers free legal help to members', 3, 'The service is limited to members.'],
        ]),
      ],
      precheck: q(
        'Why might an interest group give its members discounts on hotels?',
        [
          'To encourage people to join instead of being free riders',
          'To form an iron triangle with hotels',
          'To file an amicus curiae brief',
          'To nominate a candidate for Congress',
        ],
        [
          'Correct. Selective benefits go only to members.',
          'Incorrect. An iron triangle joins a group, a committee and an agency.',
          'Incorrect. An amicus brief is sent to a court.',
          'Incorrect. Parties nominate candidates.',
        ]
      ),
      checkpoints: [
        q(
          'An environmental group wants to influence a case that the Supreme Court has agreed to hear. Which action is it most likely to take?',
          [
            'File an amicus curiae brief',
            'Lobby the justices in private meetings',
            'Give money to a justice’s campaign',
            'Draft the Court’s opinion',
          ],
          [
            'Correct. An amicus brief gives the justices more information to consider.',
            'Incorrect. Lobbying is aimed at lawmakers and agencies, not judges.',
            'Incorrect. Justices are appointed for life and don’t run campaigns.',
            'Incorrect. Justices write opinions.',
          ]
        ),
        q(
          'Which best explains how a group’s resources affect its influence?',
          [
            'A group with large funds and frequent contact with lawmakers can shape policy more easily than a small group',
            'Every group has equal influence, because the First Amendment protects them all',
            'A group’s influence depends only on how popular its cause is',
            'Groups with more members have fewer free riders',
          ],
          [
            'Correct. Unequal money, membership and access lead to unequal influence.',
            'Incorrect. The right to organize is equal, but resources aren’t.',
            'Incorrect. Popular causes can lose to groups with more money and access.',
            'Incorrect. A large group can have many free riders, because one person’s dues seem to matter less.',
          ]
        ),
      ],
      revisit:
        'Interest groups educate, lobby, draft bills, mobilize members and file amicus briefs. Iron triangle: group, committee, agency (stable). Issue ' +
        'network: many actors (temporary). Selective benefits reduce free riding.',
    },
    {
      id: '5.7',
      ced: 'LO 5.7.A',
      title: 'Groups Influencing Policy Outcomes',
      minutes: 5,
      summary:
        'Single-issue groups, social movements and protest movements form to change policy. They compete with interest groups, professional organizations, ' +
        'the military and agencies at key stages of policymaking.',
      body: String.raw`### Kinds of groups
| Group | What it is | Example |
|---|---|---|
| **Single-issue group** | Works on one topic | The National Rifle Association on gun rights |
| **Ideological or social movement** | Broad effort to change society | The civil rights movement |
| **Protest movement** | Shows public anger or support in the streets | Marches against the Vietnam War |

A movement is bigger and looser than an interest group. It often has no single leader or office, and many separate groups can belong to it.

### Many actors, one budget
Take the federal budget. At different stages, these actors push for what they want:
1. **Agencies** ask for money for their programs.
2. **The military** explains what it says it needs.
3. **Professional organizations**, such as groups of doctors, testify about effects.
4. **Interest groups** lobby the appropriations committees.
5. **Social movements** raise public attention, so lawmakers feel pressure.

Not all of them have equal influence at each stage. An agency has the most when the president's budget is being written. Lobbyists have more once the bill reaches Congress.

### Elections can shift policy
A big election win can bring a major change in policy, and sometimes a **realignment** of voters. After 1932, Congress passed the New Deal, and new groups became loyal Democrats.

### On the exam
Concept application questions describe a real or invented group and ask how it could influence policy. Name the **action** (lobby, protest, testify, sue), the **institution** it targets, and the **result** you would expect.`,
      precheck: q(
        'Which is the best example of a single-issue group?',
        [
          'An organization that works only on drunk-driving laws',
          'A party that runs candidates for every office',
          'A federal agency that enforces safety rules',
          'A business association that lobbies on taxes, trade and labor',
        ],
        [
          'Correct. It focuses on one topic.',
          'Incorrect. A party takes positions on many issues and nominates candidates.',
          'Incorrect. An agency is part of the government.',
          'Incorrect. It works on several issues.',
        ]
      ),
      checkpoints: [
        q(
          'A protest movement wants Congress to fund clean water projects. Which action most directly targets a key stage of the budget process?',
          [
            'Bringing members to testify before an appropriations subcommittee',
            'Filing an amicus brief in a case about free speech',
            'Asking the Supreme Court to write a spending bill',
            'Registering voters after the budget has been signed',
          ],
          [
            'Correct. Appropriations subcommittees decide how much programs receive.',
            'Incorrect. A free speech case has nothing to do with water funding.',
            'Incorrect. Courts don’t write spending bills. Congress controls the purse.',
            'Incorrect. This could help later, but it’s too late for this budget.',
          ]
        ),
        q(
          'How do elections most directly lead to major shifts in policy?',
          [
            'A party that wins control of Congress and the presidency can pass its agenda',
            'Voters write new laws when they choose candidates',
            'Agencies must close when a new party wins',
            'Interest groups stop lobbying after an election',
          ],
          [
            'Correct. New majorities can bring new policy, and sometimes a realignment.',
            'Incorrect. In federal elections, voters choose people, not laws.',
            'Incorrect. Agencies continue, though their leaders may change.',
            'Incorrect. Lobbying continues whoever wins.',
          ]
        ),
      ],
      revisit:
        'Single-issue groups, social movements and protest movements all try to change policy. They compete with professional organizations, the military ' +
        'and agencies at key stages, such as the budget. Elections can bring big policy shifts and realignment.',
    },
    {
      id: '5.8',
      ced: 'LO 5.8.A–B',
      title: 'Electing a President',
      minutes: 9,
      summary:
        'Candidates win nominations in primaries and caucuses, are confirmed at conventions, and then need 270 of 538 electoral votes. Most states are ' +
        'winner-take-all, so a candidate can win the popular vote and lose.',
      body: String.raw`### The path to the White House
1. **Primaries and caucuses.** Voters in each state choose delegates for a candidate.
   - **Closed primary**: only registered party members vote.
   - **Open primary**: any voter may take part in one party's primary.
   - **Caucus**: party members meet and discuss before choosing. It takes more time, so fewer people come.
2. **Party convention.** Delegates make the nomination official and adopt a platform.
3. **General election.** Voters choose between the parties' nominees.
4. **Electoral College.** Electors from each state choose the president.

### How the Electoral College works
- Each state gets electors equal to its House seats **plus 2** for its senators. Washington, D.C. gets 3.
- The total is **538**. A candidate needs a majority: **270**.
- States decide how to give out their electors. In 48 states and D.C., the statewide winner gets **all** of them. Maine and Nebraska give some by congressional district.
- If nobody gets 270, the House chooses the president, with **one vote per state**.

### Why it matters
**Swing states get the attention.** A candidate gains nothing by winning a safe state by more, so campaigns spend their time where the result is close.

**The popular vote winner can lose.** This happened in 2000 and 2016.

${steps({
  title: 'How can the popular vote winner lose?',
  steps: [
    { title: 'Set up three states', body: 'State A has 10 electors and 1,000,000 voters. States B and C have 6 electors and 500,000 voters each. All use winner-take-all.' },
    { title: 'Count the votes', body: 'Teal wins A 700,000 to 300,000. Amber wins B and C, each by 260,000 to 240,000.' },
    { title: 'Add the popular vote', body: 'Teal: 700,000 + 240,000 + 240,000 = 1,180,000. Amber: 300,000 + 260,000 + 260,000 = 820,000.' },
    { title: 'Add the electors', body: 'Teal gets 10. Amber gets 6 + 6 = 12, which is a majority of 22.' },
  ],
  answer: 'Amber becomes president with 41% of the popular vote. Teal’s big lead in State A earned no extra electors.',
})}

### The debate
| Keep it | Change it |
|---|---|
| Candidates must win support in many states | The popular vote winner should win |
| Small states keep a voice | A vote counts more in some states than in others |
| It usually gives a clear winner | Safe states get ignored |

### Incumbency advantage
A sitting president running again has benefits: name recognition, media coverage, a record to point to, and experience raising money.`,
      blocks: [{ type: 'sim', sim: 'electoral-lab' }],
      precheck: q(
        'How does a candidate win the presidency?',
        [
          'By winning a majority of electoral votes',
          'By winning the most votes across the country',
          'By winning the most states',
          'By winning the most delegates at the convention',
        ],
        [
          'Correct. That means at least 270 of 538.',
          'Incorrect. The popular vote winner lost in 2000 and 2016.',
          'Incorrect. States have different numbers of electors.',
          'Incorrect. That wins the party’s nomination.',
        ]
      ),
      checkpoints: [
        q(
          'A state has 9 members in the House. How many electors does it have, and who gets them in most states?',
          [
            '11, all to the statewide winner',
            '9, all to the statewide winner',
            '11, split by each candidate’s share of the vote',
            '9, one for each congressional district’s winner',
          ],
          [
            'Correct. 9 House seats plus 2 senators is 11, and most states are winner-take-all.',
            'Incorrect. Add 2 for the state’s senators.',
            'Incorrect. The number is right, but most states don’t split their electors.',
            'Incorrect. Add 2 for the senators. Only Maine and Nebraska give electors by district.',
          ]
        ),
        q(
          'Why do presidential campaigns spend most of their time in a few states?',
          [
            'In a winner-take-all state that isn’t close, extra votes don’t change the electors',
            'Federal law limits how many states a campaign may visit',
            'Only swing states have electors',
            'Safe states hold their elections later',
          ],
          [
            'Correct. Winner-take-all makes close states worth the effort.',
            'Incorrect. No such law exists.',
            'Incorrect. Every state has at least 3 electors.',
            'Incorrect. The general election is on the same day in every state.',
          ]
        ),
      ],
      revisit:
        'Primaries (open or closed) and caucuses, then conventions, then the general election and Electoral College. Electors = House seats + 2. 270 of 538 ' +
        'wins. Winner-take-all creates swing states and lets the popular vote winner lose.',
    },
    {
      id: '5.9',
      ced: 'LO 5.9.A',
      title: 'Congressional Elections',
      minutes: 5,
      summary:
        'Members of Congress win nominations in primaries or caucuses and face a general election in presidential or midterm years. Incumbents almost ' +
        'always win, especially in the House.',
      body: String.raw`### House and Senate elections
| | House | Senate |
|---|---|---|
| Term | 2 years | 6 years |
| Up for election | All 435 seats every 2 years | About one third every 2 years |
| Voters | One district | The whole state |

There is no Electoral College here. The candidate with the most votes in the general election wins. (A few states hold a runoff or use ranked choices.)

### Presidential years and midterms
Congressional elections happen every two years. Half of them fall in a presidential year. The others are **midterms**, halfway through a president's term.

Midterms have lower turnout, and the president's party **usually loses seats** in the House. Many voters treat a midterm as a chance to judge the president, which is retrospective voting.

### Why incumbents win
From 1964 to 2022, at least 85% of House members who ran again were re-elected, every single time. Their advantages:
- **Name recognition** and news coverage
- **Money**: donors prefer likely winners
- **Franking privilege**: free mail to constituents for official business
- **Casework**: helping people with federal agencies
- **Safe districts**: many are drawn so one party almost always wins

Senators have an advantage too, but it's usually smaller. A whole state is more varied than a district, and Senate races attract stronger challengers.

### Primaries matter most in safe districts
If one party always wins the general election, the real contest is the **primary**. Primary voters tend to be more committed to their party, so candidates may take stronger positions to win them.`,
      precheck: q(
        'Which best explains why most House members win re-election?',
        [
          'They are better known and raise more money than their challengers',
          'They can’t be challenged in a primary',
          'They run only once every six years',
          'The Electoral College protects them',
        ],
        [
          'Correct. These are parts of the incumbency advantage.',
          'Incorrect. Incumbents can face primary challengers.',
          'Incorrect. That is the Senate’s term. House members run every two years.',
          'Incorrect. The Electoral College is only for the president.',
        ]
      ),
      checkpoints: [
        q(
          'A House district has elected the same party for 40 years. Where is a member from that party most likely to face a real challenge?',
          [
            'In the party’s primary',
            'In the general election',
            'In the Electoral College',
            'At the national convention',
          ],
          [
            'Correct. In a safe district, the nomination nearly decides the seat.',
            'Incorrect. The other party rarely wins there.',
            'Incorrect. It plays no role in congressional elections.',
            'Incorrect. The convention nominates a president.',
          ]
        ),
        q(
          'Which statement correctly compares House and Senate elections?',
          [
            'All House seats are up every two years, but only about a third of Senate seats are',
            'Both chambers have all their seats up every two years',
            'Senate incumbents always win more often than House incumbents',
            'House members are elected statewide, and senators by district',
          ],
          [
            'Correct. Senators serve staggered six-year terms.',
            'Incorrect. That is true only for the House.',
            'Incorrect. Senate races are usually more competitive.',
            'Incorrect. It’s the other way around.',
          ]
        ),
      ],
      revisit:
        'House: 2-year terms, all seats, by district. Senate: 6-year terms, a third at a time, statewide. Midterms have lower turnout, and the president’s ' +
        'party usually loses seats. Incumbents have name recognition, money, casework and safe districts.',
    },
    {
      id: '5.10',
      ced: 'LO 5.10.A',
      title: 'Modern Campaigns',
      minutes: 5,
      summary:
        'Modern campaigns depend on paid consultants, cost more, last longer and rely on social media. Each of these has benefits and drawbacks.',
      body: String.raw`### Four features, two sides each
| Feature | Benefit | Drawback |
|---|---|---|
| **Professional consultants** | Expert polling, ads and strategy | Expensive, and messages can feel scripted |
| **Rising costs and nonstop fundraising** | Pays for reaching more voters | Officeholders spend time raising money instead of governing |
| **Long election cycles** | Voters get more time to learn about candidates | Voters get tired, and costs go up |
| **Social media** | Cheap and direct, and small donors can give online | Spreads false claims quickly, and skips reporters who check facts |

### How these connect
A longer campaign costs more. Higher costs mean more fundraising. More fundraising means more consultants. Social media can lower some costs, but campaigns still spend heavily on online ads.

**Frontloading** makes the cycle longer. States move their primaries earlier to get more attention, so candidates have to start earlier.

### Writing about it
The argument essay asks for a claim, evidence and **reasoning**. Don't stop at the fact. Say why it matters.
- *Fact only:* "Campaigns cost a lot of money."
- *With reasoning:* "Campaigns cost a lot of money, so members of Congress spend hours calling donors. That gives donors access that other constituents don't have."`,
      blocks: [
        sort('Benefit or drawback?', ['Benefit', 'Drawback'], [
          ['A candidate with little money becomes known through short videos', 0, 'Social media is a cheap way to reach voters.'],
          ['A senator misses hearings to call donors', 1, 'Constant fundraising takes time from governing.'],
          ['Voters stop paying attention after 18 months of ads', 1, 'Long cycles cause fatigue.'],
          ['Thousands of people each give $10 online', 0, 'Online fundraising brings in small donors.'],
          ['A false rumor reaches millions before anyone corrects it', 1, 'Social media spreads claims without fact-checking.'],
          ['A pollster finds out which issues matter to undecided voters', 0, 'Professionals bring skills the candidate lacks.'],
        ]),
      ],
      precheck: q(
        'Which is a drawback of long election cycles?',
        [
          'They raise costs, so candidates must spend more time fundraising',
          'They give voters more time to learn about candidates',
          'They let unknown candidates build support slowly',
          'They end the need for professional consultants',
        ],
        [
          'Correct. A longer race costs more to run.',
          'Incorrect. That is a benefit.',
          'Incorrect. That is also a benefit.',
          'Incorrect. Longer campaigns usually need more consultants.',
        ]
      ),
      checkpoints: [
        q(
          'Which best explains why candidates use social media to raise money?',
          [
            'They can reach many small donors at low cost',
            'Donations made online have no legal limits',
            'It’s the only legal way to raise money',
            'It ensures that every message is checked for accuracy',
          ],
          [
            'Correct. It’s cheap and direct.',
            'Incorrect. The same contribution limits apply online.',
            'Incorrect. Candidates also use events, mail and phone calls.',
            'Incorrect. Weak fact-checking is a drawback of social media.',
          ]
        ),
        q(
          'Claim: “Rising campaign costs weaken representation.” Which sentence gives the best reasoning for it?',
          [
            'Because candidates need donors, they may give more time to donors’ concerns than to other constituents’',
            'Campaigns cost more today than they did in the past',
            'Many candidates hire professional consultants',
            'Some voters enjoy watching campaign ads',
          ],
          [
            'Correct. It explains how costs lead to weaker representation.',
            'Incorrect. This is a fact, but it doesn’t connect to representation.',
            'Incorrect. This describes campaigns without supporting the claim.',
            'Incorrect. This has nothing to do with the claim.',
          ]
        ),
      ],
      revisit:
        'Modern campaigns: professional consultants, rising costs and constant fundraising, long election cycles, and social media. Know a benefit and a ' +
        'drawback of each.',
    },
    {
      id: '5.11',
      ced: 'LO 5.11.A',
      title: 'Campaign Finance',
      minutes: 8,
      summary:
        'The Bipartisan Campaign Reform Act of 2002 tried to ban soft money. In Citizens United v. FEC (2010), the Supreme Court ruled that independent ' +
        'political spending by corporations, associations and unions is protected speech.',
      body: String.raw`### Words you need
- **Hard money**: contributions given directly to a candidate. Limited by law and reported.
- **Soft money**: money given to parties for general activities, once without limits.
- **Independent expenditure**: spending on a campaign that isn't coordinated with the candidate.

### Bipartisan Campaign Reform Act (BCRA), 2002
- Tried to ban **soft money** to national parties
- Tried to reduce attack ads with the **"Stand by Your Ad"** provision: "I'm [name], and I approve this message"
- Limited ads paid for by corporations and unions shortly before an election

### Required case: Citizens United v. FEC (2010)
| | |
|---|---|
| **Facts** | Citizens United, a nonprofit corporation, wanted to show a film critical of Hillary Clinton close to the 2008 primaries. BCRA limited this. |
| **Issue** | Does the First Amendment protect political spending by corporations? |
| **Holding** | Yes. The government can't limit **independent** political spending by corporations, associations or labor unions. |
| **Reasoning** | Political spending is a form of speech, and speech doesn't lose protection because the speaker is a corporation. |
| **Dissent** | Large corporate spending can corrupt elections and drown out other voices. |

**What it didn't do:** corporations still can't give money directly to a federal candidate. The case was about independent spending.

### Types of PACs
| | Regular PAC | Super PAC |
|---|---|---|
| Gives to candidates | Yes, up to \$5,000 per election | **No** |
| Independent spending | Yes | **Unlimited** |
| Raises money | Limited amounts from each person | Any amount from people, corporations and unions |

Both must report their donors. Some nonprofit groups can spend on politics without naming donors, which critics call **dark money**.

For 2025–26, one person can give a federal candidate up to \$3,500 per election. This limit is adjusted every two years, so you don't need to memorize it.

### The debate
- **Fewer limits:** spending money to share political ideas is free speech, and more speech informs voters.
- **More limits:** unlimited money gives wealthy donors more influence and makes elections less fair.

Both sides can use the First Amendment and Federalist No. 10. Madison expected factions, and he trusted competition to control them.`,
      blocks: [
        sort('Legal or not under federal law today?', ['Allowed', 'Not allowed'], [
          ['A super PAC spends $50 million on its own ads for a candidate', 0, 'Independent spending can’t be limited.'],
          ['A corporation gives $10,000 from its bank account to a Senate candidate', 1, 'Corporations can’t give directly to federal candidates.'],
          ['A labor union gives $1 million to a super PAC', 0, 'Super PACs may accept any amount from unions.'],
          ['A super PAC gives $5,000 to a candidate’s campaign', 1, 'Super PACs can’t contribute to candidates.'],
          ['A citizen gives $100 to a House candidate', 0, 'Individual gives within the limit.'],
          ['A super PAC and a candidate plan an ad together', 1, 'Coordinated spending counts as a contribution, not as independent spending.'],
        ]),
      ],
      precheck: q(
        'What did Citizens United v. FEC (2010) decide?',
        [
          'The First Amendment protects independent political spending by corporations and unions',
          'Corporations may give unlimited money directly to candidates',
          'All limits on individual contributions are unconstitutional',
          'Super PACs must be paid for by the government',
        ],
        [
          'Correct. The Court treated this spending as protected speech.',
          'Incorrect. Direct contributions from corporations are still banned in federal elections.',
          'Incorrect. Limits on contributions to candidates remain.',
          'Incorrect. Super PACs raise private money.',
        ]
      ),
      checkpoints: [
        q(
          'What do BCRA and Citizens United v. FEC show together?',
          [
            'A continuing debate over whether limits on campaign money protect elections or restrict speech',
            'Agreement between Congress and the Court that spending should be limited',
            'A decision to end the role of parties in elections',
            'The Court’s power to pass campaign finance laws',
          ],
          [
            'Correct. Congress limited money, and the Court struck down part of the law as a limit on speech.',
            'Incorrect. The Court overturned a part of the law.',
            'Incorrect. Neither one did this.',
            'Incorrect. Courts review laws. Congress passes them.',
          ]
        ),
        q(
          'Which action is open to a super PAC but not to a regular PAC?',
          [
            'Accepting a \\$1 million donation from a corporation',
            'Giving money to a candidate’s campaign',
            'Spending money on ads about an election',
            'Reporting its donors to the government',
          ],
          [
            'Correct. Super PACs have no limit on donations, because they only spend independently.',
            'Incorrect. A regular PAC can do this, but a super PAC can’t.',
            'Incorrect. Both can.',
            'Incorrect. Both must.',
          ]
        ),
      ],
      revisit:
        'BCRA (2002): banned soft money, “Stand by Your Ad.” Citizens United (2010): independent political spending by corporations, associations and ' +
        'unions is protected speech. PACs give limited amounts to candidates. Super PACs spend without limit but can’t give to candidates.',
    },
    {
      id: '5.12',
      ced: 'LO 5.12.A',
      title: 'The Media',
      minutes: 5,
      summary:
        'The media link people and government by reporting news, investigating, covering elections and giving commentary. They shape what people think ' +
        'about (agenda setting), and heavy use of polls can turn elections into horse races.',
      body: String.raw`### The media as a linkage institution
People get political information from newspapers, television, websites and social media. Types of coverage include:
- **News events**: what happened today
- **Investigative journalism**: digging up what officials would rather hide
- **Election coverage**: candidates, debates and results
- **Political commentary**: opinion and analysis

News reports and commentary aren't the same thing. A report says what happened. Commentary says what to think about it.

### Agenda setting
**Agenda setting** is the media's power to influence which issues people see as important. If the news covers crime every night, more people name crime as a top problem, even if crime is falling.

The media are better at telling people **what to think about** than what to think.

### Horse-race journalism
**Horse-race** coverage focuses on who is ahead: polls, money and strategy. It treats an election as a contest and gives less attention to qualifications and platforms.

- *Horse race:* "She's up three points in the latest poll."
- *Issue coverage:* "Here's how her health plan would work."

Polls about trust in government can also shape elections. If a poll says confidence is low, candidates may run against "Washington."

### In an argument essay
You need to answer the other side with a **rebuttal** or **refutation**. For example: "Some argue that polls inform voters. But constant poll coverage leaves less time for platforms, so voters may know who's winning without knowing why."`,
      blocks: [
        sort('What kind of coverage is this?', ['Agenda setting', 'Horse race', 'Investigative journalism', 'Commentary'], [
          ['After a week of stories about train safety, voters call it a top issue', 0, 'Coverage made the issue seem important.'],
          ['“With ten days left, he trails by two points in the polls”', 1, 'The story is about who is ahead.'],
          ['Reporters study records for months and find that a mayor hid a contract', 2, 'They uncovered hidden information.'],
          ['A columnist explains why she thinks the bill is a mistake', 3, 'It’s an opinion.'],
          ['“Can her campaign raise enough money to catch up?”', 1, 'It’s about strategy and standing, not policy.'],
        ]),
      ],
      precheck: q(
        'News programs cover immigration heavily for a month, and polls then show more people naming it as a top issue. What does this show?',
        ['Agenda setting', 'Horse-race journalism', 'An issue network', 'Selective benefits'],
        [
          'Correct. Coverage influenced which issue people saw as important.',
          'Incorrect. Horse-race coverage is about who is winning an election.',
          'Incorrect. An issue network is a group of people working on a policy.',
          'Incorrect. These are rewards for joining an interest group.',
        ]
      ),
      checkpoints: [
        q(
          'Which criticism is most often made of horse-race journalism?',
          [
            'It gives more attention to popularity than to candidates’ qualifications and platforms',
            'It explains policy in too much detail',
            'It keeps polls secret from the public',
            'It is controlled by the federal government',
          ],
          [
            'Correct. Voters learn who’s ahead but not what candidates would do.',
            'Incorrect. It tends to leave policy out.',
            'Incorrect. It depends on publishing polls.',
            'Incorrect. The First Amendment protects a free press.',
          ]
        ),
        q(
          'How do the media act as a linkage institution?',
          [
            'They carry information between the public and policymakers',
            'They pass laws that reflect public opinion',
            'They nominate candidates for office',
            'They decide whether laws are constitutional',
          ],
          [
            'Correct. People learn about government, and officials learn what people think.',
            'Incorrect. Legislatures pass laws.',
            'Incorrect. Parties nominate candidates.',
            'Incorrect. Courts do that.',
          ]
        ),
      ],
      revisit:
        'The media are a linkage institution: news, investigations, election coverage, commentary. Agenda setting shapes which issues seem important. ' +
        'Horse-race coverage focuses on polls and popularity instead of qualifications and platforms.',
    },
    {
      id: '5.13',
      ced: 'LO 5.13.A',
      title: 'Changing Media',
      minutes: 5,
      summary:
        'More media choices mean more ideologically oriented programming and news that reinforces what people already believe. This raises debates about ' +
        'bias, ownership and credibility, and it affects how much people know.',
      body: String.raw`### From three channels to thousands
In the 1960s, most Americans got national news from a few newspapers and three television networks. They saw similar stories. Today, people choose from cable channels, websites, podcasts and social media feeds.

### What more choice does
| Change | Effect on democracy |
|---|---|
| **More media choices** | People can find more views, or avoid politics completely |
| **Ideologically oriented programming** | Outlets aim at liberals or conservatives |
| **Consumer-driven media** | Outlets and apps show people more of what they already like |
| **Uncertain credibility** | It's harder to tell which sources to trust |

### Two ideas to know
- **Confirmation bias**: people prefer information that supports what they already believe.
- **Echo chamber**: a person hears mostly views like their own, so those views get stronger.

These can increase **polarization**, because people on each side start from different facts.

### Bias and ownership
People also debate **media bias**, partisan news sites, and what happens when a few companies own many outlets. An owner could influence what gets covered. Others answer that anyone can now publish, so no owner controls the news.

### A link to a required case
In *New York Times Co. v. United States* (1971), the Court made it very hard for the government to stop publication ahead of time (**prior restraint**). Because the press is protected, the answer to unreliable news is mostly up to readers and platforms, not a government censor.

### Checking a source
Ask who runs it, whether other outlets report the same fact, and whether it's news or opinion.`,
      precheck: q(
        'A voter follows only accounts that share their views, and their opinions become stronger. What does this best illustrate?',
        [
          'Media that reinforce existing beliefs',
          'Horse-race journalism',
          'Prior restraint',
          'Investigative journalism',
        ],
        [
          'Correct. Consumer-driven media can create an echo chamber.',
          'Incorrect. Horse-race coverage is about who’s ahead.',
          'Incorrect. Prior restraint is when the government stops publication.',
          'Incorrect. That means uncovering hidden information.',
        ]
      ),
      checkpoints: [
        q(
          'Which effect of increased media choice is most likely to lower political knowledge?',
          [
            'People can skip news completely and watch only entertainment',
            'People can read reports from several countries',
            'People can watch committee hearings online',
            'People can compare how two outlets cover one event',
          ],
          [
            'Correct. With so many choices, it’s easy to avoid news.',
            'Incorrect. More sources can raise knowledge.',
            'Incorrect. This gives direct access to government.',
            'Incorrect. Comparing sources helps people judge credibility.',
          ]
        ),
        q(
          'A cable channel builds its audience by presenting news from one ideological viewpoint. Which result is most likely?',
          [
            'Viewers’ existing beliefs are reinforced',
            'Viewers become less attached to their party',
            'The government closes the channel for bias',
            'All viewers begin to agree on the facts',
          ],
          [
            'Correct. Ideologically oriented programming attracts people who already agree.',
            'Incorrect. It tends to strengthen party loyalty.',
            'Incorrect. The First Amendment protects the channel.',
            'Incorrect. Audiences of different channels may disagree even about facts.',
          ]
        ),
      ],
      revisit:
        'More media choices, ideological programming and consumer-driven outlets can reinforce beliefs and add to polarization. Debates continue over bias, ' +
        'ownership, partisan sites and which sources to trust.',
    },
  ],
};

export default pack;
