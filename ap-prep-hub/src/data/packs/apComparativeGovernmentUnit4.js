/**
 * AP Comparative Government and Politics Unit 4: Party and Electoral Systems
 * and Citizen Organizations — study pack.
 *
 * Written against the AP Comparative Government and Politics CED effective
 * Fall 2026 (topics 4.1–4.6; 4.2 is split in three). No open textbook covers
 * this unit, so it is written from the CED. Where the CED is out of date, the
 * pack teaches the course's version and says what changed: Mexico's PRD lost
 * its national registration in 2024 and Morena now leads, Russia brought back
 * elections for governors in 2012, hereditary peers left the House of Lords in
 * 2026, and Nigeria has fewer registered parties than the CED's 30.
 * Results used: UK 2024 (UK Parliament), Russia 2026 (Central Election
 * Commission), Nigeria 2023 (INEC), Iran 2024 (ISNA), Mexico 2006.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-comparative-government-and-politics/unit-4',
  subject: 'AP Comparative Government and Politics',
  unit: 'Unit 4: Party and Electoral Systems and Citizen Organizations',
  examWeight: '13–18% of the exam',
  intro:
    'Election rules are never neutral. They decide how many parties survive, who gets on the ballot and how hard it is to remove the people in power. ' +
    'This unit covers those rules, the parties that live with them, and the movements and groups that push from outside.',
  sections: [
    {
      id: '4.1', ced: 'DEM-2.A', title: 'Electoral Systems and Rules', minutes: 8,
      summary: 'Legislatures are filled by districts, by party lists or by a mix. Know how each of the six countries chooses its lower house, and which ones really let voters choose.',
      body: String.raw`### Two basic systems
**Single-member district plurality (SMDP):** each district elects **one** person. The most votes wins, even without a majority. Another name is **first past the post**.

**Proportional representation (PR):** voters choose a **party**, and parties get seats in proportion to their votes. PR needs **multimember districts**, and it helps **several parties** win seats.

A **mixed** system uses both. A **threshold** is the smallest share of votes a party needs to win PR seats.

### The six lower houses
| Country | How members are chosen |
|---|---|
| **UK** Commons | 650 districts, SMDP |
| **Nigeria** House | 360 districts, SMDP; states with more people get more seats |
| **Mexico** Chamber | **Mixed:** 300 SMDP and 200 PR |
| **Russia** Duma | **Mixed:** 225 single-member districts and 225 PR with a 5% threshold |
| **Iran** Majles | 290 seats from single-member and multimember districts, sometimes with a second round |
| **China** NPC | **Indirect:** local congresses elect the next level up |

### Details worth knowing
- **Mexico's Senate** has 128 seats: 96 from three-seat constituencies and 32 by PR. **Gender quotas** for party lists helped raise the share of women, and now they hold about half of Congress.
- **Nigeria's Senate** has **three members per state**, however big the state is.
- **Iran** has no formal party structure in the Majles. The **Guardian Council** vets every candidate. Five seats are **reserved** for Christians, Jews and Zoroastrians.
- **Russia** used PR only, with a 7% threshold, in 2007 and 2011. Then it returned to the mixed system.

### Rules that stay, rules that move
In more democratic regimes, rules are stable and allow real **competition**. In others, leaders **change the rules often** to help themselves. Russia is the course's main example.`,
      blocks: [
        sort('How is this chamber chosen?', ['Districts only', 'Mixed', 'Indirect'],
          ['UK House of Commons', 'Districts only', 'First past the post in 650 districts.'],
          ['Mexico’s Chamber of Deputies', 'Mixed', '300 district seats and 200 PR seats.'],
          ['China’s National People’s Congress', 'Indirect', 'Voters choose only the lowest level.'],
          ['Russia’s Duma', 'Mixed', 'Half districts and half party lists.'],
          ['Nigeria’s House of Representatives', 'Districts only', 'One member per district.'],
          ['Iran’s Majles', 'Districts only', 'Some districts elect one member and some elect several.']),
        cards(['Threshold', 'The smallest share of the vote that wins a party any PR seats. Russia’s is 5%.'],
          ['Constituency', 'The district, or the people in it, that a legislator represents.'],
          ['Plurality', 'More votes than anyone else, even if it is less than half.'],
          ['Majority', 'More than half of the votes.']),
      ],
      precheck: ask('A candidate wins a UK district with 38% of the vote. How is that possible?',
        ['The seat goes to whoever has the most votes', 'That is a plurality.'],
        ['The candidate won a runoff', 'The UK has no runoffs for the Commons.'],
        ['The party list gave the candidate extra votes', 'Commons elections have no party lists.'],
        ['The monarch confirmed the candidate', 'The monarch has no role in it.']),
      checkpoints: [
        ask('How do Mexico and Russia compare in choosing their lower houses?',
          ['Both mix single-member districts with proportional representation', 'Mexico has 300 and 200, and Russia has 225 and 225.'],
          ['Both use only proportional representation', 'Russia did in 2007 and 2011, but not now.'],
          ['Mexico uses districts, and Russia uses indirect elections', 'China is the one with indirect elections.'],
          ['Both reserve seats for religious minorities', 'Iran does that.']),
        ask('What does a high threshold do?',
          ['It keeps small parties out of the legislature', 'Parties below it get no PR seats.'],
          ['It makes seats match votes more closely', 'Votes for small parties are lost, so the match gets worse.'],
          ['It guarantees seats to minorities', 'Reserved seats do that.'],
          ['It forces a runoff for president', 'Thresholds are for sharing legislative seats.']),
      ],
      revisit: 'UK and Nigeria: districts with plurality. Mexico and Russia: mixed. Iran: single-member and multimember districts, with vetted candidates and reserved seats. China: indirect. PR needs multimember districts and helps more parties win.',
    },
    {
      id: '4.2a', ced: 'DEM-2.B.1–2, DEM-2.B.6–7', title: 'What Election Rules Do', minutes: 8,
      summary: 'Proportional rules bring in more parties, women and minorities. Single-member districts push toward two big parties and give each voter one clear representative.',
      body: String.raw`### Compare the effects
| Question | SMDP | PR |
|---|---|---|
| How many parties? | tends toward **two** | **several** |
| Who gets in? | big parties, and small ones strong in **one region** | more **women and minority** candidates |
| Who is my representative? | **one person** you can blame or thank | often a list, so it is less clear |
| Geography | every area has a member | weaker link to a place |

SMDP is good for **constituency service** and **accountability**. PR is good for **representation**.

### Why SMDP hurts small parties
Second place wins nothing. So voters often leave a small party they like, to avoid "wasting" a vote.

There is one exception. A **regional** party can win where its voters live **close together**. In the UK in 2024, the Scottish National Party won 9 seats with 2.5% of the votes. Reform UK won 14.3%, but its voters were spread out, and it got only 5 seats.

### Changing the rules changes who is represented
Quotas, reserved seats, thresholds and district lines all affect which **religious, ethnic and economic** groups get seats.

### When elections happen
| Legislature | Term |
|---|---|
| UK Commons | up to 5 years |
| Russia's Duma, China's NPC | 5 years |
| Nigeria's Assembly, Iran's Majles | 4 years |
| Mexico's Chamber / Senate | 3 / 6 years |

**Term limits** matter here too. For decades, Mexican legislators couldn't run for reelection right away. A reform allowed it from 2018, and a 2025 reform brings the ban back.

### Try it
Start with the real UK result, and then switch to proportional rules. Set the threshold to 0, 3 and 5 and watch the SNP. Then try Russia.`,
      blocks: [
        sim('votes-seats-lab', { preset: 'uk' }),
        sort('Which system does it describe?', ['SMDP', 'PR'],
          ['It tends to produce two large parties.', 'SMDP', 'Second place wins nothing.'],
          ['A party with 8% of the votes gets about 8% of the seats.', 'PR', 'Seats follow votes.'],
          ['You can name the one person who represents your area.', 'SMDP', 'One member per district.'],
          ['More women are elected from balanced party lists.', 'PR', 'Parties can alternate women and men on a list.'],
          ['A party can win most seats with a third of the votes.', 'SMDP', 'Labour did in 2024.'],
          ['Coalition governments are more common.', 'PR', 'One party rarely wins a majority.']),
      ],
      precheck: ask('A country switches from SMDP to PR. What is the most likely result?',
        ['More parties win seats', 'Small parties no longer need to finish first anywhere.'],
        ['Only two parties are left', 'That is the usual effect of SMDP.'],
        ['Voters know their own representative better', 'That link is stronger under SMDP.'],
        ['Turnout falls to zero', 'Nothing in PR causes that.']),
      checkpoints: [
        ask('Why can the Scottish National Party win UK seats while a larger national party wins fewer?',
          ['Its voters are concentrated in one region, so it finishes first in some districts', 'SMDP rewards concentrated support.'],
          ['Seats are reserved for Scottish parties', 'There are no reserved party seats.'],
          ['The UK uses PR in Scotland for the Commons', 'All Commons seats use first past the post.'],
          ['The threshold is lower for regional parties', 'The Commons has no threshold.']),
        ask('Which argument best supports keeping SMDP?',
          ['Each voter has one representative to hold accountable', 'That is its main strength.'],
          ['It gives every party seats in proportion to votes', 'PR does that.'],
          ['It elects more minority candidates than PR', 'The course says PR does this.'],
          ['It makes coalitions necessary', 'It usually gives one party a majority.']),
      ],
      revisit: 'SMDP: two big parties, clear accountability, local representation, and a chance for regional parties. PR: more parties, more women and minorities, more coalitions. Rule changes decide which groups are represented.',
    },
    {
      id: '4.2b', ced: 'DEM-2.B.3', title: 'Rules for Electing Presidents', minutes: 7,
      summary: 'Mexico needs only a plurality. Iran and Russia need a majority, with a runoff if nobody has one. Nigeria adds a rule that support must come from many states.',
      body: String.raw`### Three rules
| Country | To win, a candidate needs |
|---|---|
| **Mexico** | a **plurality** of the national popular vote |
| **Iran, Russia** | an **absolute majority**. If nobody has one, the **top two** go to a second round |
| **Nigeria** | the **most votes** and at least **25%** of the vote in **two-thirds of the states** |

The **UK** and **China** have no popular election for their top leader. The Commons decides who can be prime minister. The NPC formally elects China's president.

### Real examples
- **Mexico, 2006:** Felipe Calderón won with less than 37% of the vote. He was only about half a point ahead of the runner-up.
- **Iran, 2024:** Masoud Pezeshkian led the first round with about 44%. That wasn't a majority, so he had to win a runoff a week later.
- **Nigeria, 2023:** Bola Tinubu won with about 37%. The election commission said he reached 25% in 29 states, and he needed 24.

### Why choose each rule?
- **Plurality** is quick and simple. But most voters may have wanted someone else.
- **A runoff** gives the winner a **national mandate**, a claim that most of the country chose them.
- **Nigeria's rule** reflects its **federalism**. A candidate can't win with only one region or ethnic group. They have to build support **across** the country's divisions.

The course calls the rules in Iran, Nigeria and Russia **majoritarian**, because they aim for that national mandate.

**A mandate from the rules isn't the same as a fair choice.** In Russia and Iran, officials decide who may run. A big majority says less when strong rivals were kept off the ballot.

### Try it
With the starting numbers, the three rules give three different results. Now make A win under every rule. What did you have to change?`,
      blocks: [
        sim('president-rules-lab'),
        sort('Which country’s rule decides this race?', ['Mexico', 'Iran or Russia', 'Nigeria'],
          ['A candidate wins in one round with 36%, and no other test applies.', 'Mexico', 'A plurality is enough.'],
          ['The leader has 44%, so two candidates face each other a week later.', 'Iran or Russia', 'Nobody had a majority.'],
          ['The leader has the most votes, but they come mostly from the north, so there is no winner yet.', 'Nigeria', 'Support must reach two-thirds of the states.'],
          ['A candidate gets 61% and wins at once.', 'Iran or Russia', 'An absolute majority ends it in round one.'],
          ['Campaigns must win support in several ethnic regions.', 'Nigeria', 'The 25% rule rewards broad support.']),
      ],
      precheck: ask('A candidate wins 42% of the vote, more than anyone else. In which country is that alone enough to become president?',
        ['Mexico', 'Mexico uses a plurality.'],
        ['Russia', 'Without a majority, there is a second round.'],
        ['Iran', 'Without a majority, there is a second round.'],
        ['Nigeria', 'The candidate must also reach 25% in two-thirds of the states.']),
      checkpoints: [
        ask('Why does Nigeria require 25% of the vote in two-thirds of the states?',
          ['So a president needs support across regions and ethnic groups', 'It reflects a federal, divided country.'],
          ['So small parties win seats in the legislature', 'The rule is only for the presidency.'],
          ['So the election always ends in one round', 'It can force another election.'],
          ['So the legislature can choose the president', 'Voters choose the president.']),
        ask('Which is a likely drawback of Mexico’s rule?',
          ['A president may take office although most voters chose someone else', 'A plurality can be far below half.'],
          ['The election takes several rounds', 'It takes one.'],
          ['Only regional candidates can win', 'The vote is national.'],
          ['Congress must confirm the winner by two-thirds', 'No such vote is needed.']),
      ],
      revisit: 'Mexico: plurality. Iran and Russia: majority, or a runoff between the top two. Nigeria: most votes plus 25% in two-thirds of the states. Runoffs and Nigeria’s rule aim for a national mandate. The rule doesn’t matter much if rivals can’t run.',
    },
    {
      id: '4.2c', ced: 'DEM-2.B.4–5', title: 'Who Gets on the Ballot, and Who Is Appointed', minutes: 7,
      summary: 'Some election bodies protect competition and others limit it. Some legislators are never elected at all, and that can widen debate or tighten control.',
      body: String.raw`### Election bodies
| Body | Effect on competition |
|---|---|
| **Iran: Guardian Council** | **Limits** it. It rejects reformers and people it says don't support Islamic values |
| **Mexico: National Electoral Institute** | **Raises** it. It runs elections independently and cuts fraud |
| **Nigeria: Independent National Electoral Commission (INEC)** | Meant to **raise** it, but voters still report delays and fraud |

Mexico and Nigeria created independent commissions **as part of their transition** to democracy. Mexico's was called the **IFE** until 2014, and it is now the **INE**. The course guide uses both names.

**A useful question for any election body:** who chooses its members, and can they say no to the ruling party?

### Appointed members
| Body | Who chooses the members? |
|---|---|
| **UK House of Lords** | The monarch approves names from the **prime minister** and an **independent commission** |
| **Iran's Guardian Council** | Six clerics chosen by the **Supreme Leader**, and six lawyers named by the **judiciary** and approved by the Majles |
| **Russia's Federation Council** | For each region, one from the **governor** and one from the **regional legislature** |

Appointments can bring **more viewpoints**, such as scientists and judges in the Lords. They can also **serve the people in power**.

In 2026 the UK removed the last seats that passed down in families, so almost everyone in the Lords is now appointed.

### How Russia's president gained power over the regions
- Putin grouped the regions into large **federal districts** and sent a **presidential envoy** to each. The course counts nine, including one for Crimea, which Russia annexed in 2014.
- From 2005 to 2012, governors were **not elected**. They were approved from the president's choices.
- Elections for governors came back in 2012, but candidates need signatures from local officials. Some regions let the **legislature** choose from the president's list.

So the Federation Council's members come from governors and legislatures that already depend on the Kremlin.`,
      blocks: [
        sort('Does it widen competition or limit it?', ['Widens', 'Limits'],
          ['An independent commission counts the votes.', 'Widens', 'Losing parties can trust the result more.'],
          ['A council of clerics and lawyers removes reformers from the ballot.', 'Limits', 'Voters choose only from approved names.'],
          ['A party must collect far more signatures than before.', 'Limits', 'Small parties can’t meet the rule.'],
          ['Every party gets free airtime.', 'Widens', 'Voters hear more than the ruling party.'],
          ['Regional legislatures pick governors from the president’s list.', 'Limits', 'Voters lose a direct choice.']),
        cards(['Guardian Council', 'Iran’s 12-member body that vets candidates and laws. Six clerics are chosen by the Supreme Leader.'],
          ['INE (once IFE)', 'Mexico’s independent election institute.'],
          ['INEC', 'Nigeria’s election commission.'],
          ['Ballot access', 'The rules about who may run.']),
      ],
      precheck: ask('How does Iran’s Guardian Council affect elections?',
        ['It decides which candidates may run', 'Vetting limits voters’ choices before they vote.'],
        ['It counts the votes for all parties', 'Its main power here is approving candidates.'],
        ['It is elected by the people every four years', 'None of its members is chosen by voters.'],
        ['It gives reformers extra seats', 'It often rejects them.']),
      checkpoints: [
        ask('Which pair of countries created independent election commissions during a democratic transition?',
          ['Mexico and Nigeria', 'The INE and INEC.'],
          ['Iran and China', 'Neither has an independent commission.'],
          ['Russia and Iran', 'Their election bodies don’t protect open competition.'],
          ['The UK and China', 'Neither was in a democratic transition.']),
        ask('What do appointments to the Lords and to Russia’s Federation Council have in common?',
          ['Voters don’t choose the members directly', 'Both are filled by appointment.'],
          ['An independent commission recommends the members of both', 'Only the UK has that.'],
          ['Both can block any law for good', 'The Lords can only delay most laws.'],
          ['Both are chosen by the Supreme Leader', 'That is Iran.']),
      ],
      revisit: 'Guardian Council: limits the ballot. INE and INEC: independent commissions meant to reduce fraud. The Lords, the Guardian Council and the Federation Council are appointed. Ask who appoints them, and whether that adds viewpoints or adds control.',
    },
    {
      id: '4.3', ced: 'PAU-4.A', title: 'Political Party Systems', minutes: 9,
      summary: 'China has one ruling party. Russia has many parties but one winner. Mexico moved away from one-party rule. Nigeria and the UK have two leading parties and several smaller ones.',
      body: String.raw`### From one party to many
| System | Country | What it looks like |
|---|---|---|
| **One-party** | China | The Communist Party alone controls power. Eight small parties may **advise** but can't compete |
| **Dominant party** | Russia | Other parties run, but **United Russia** always wins |
| **Multiparty** | Mexico | Several parties compete, and power has changed hands |
| **Multiparty, two strong** | Nigeria | **PDP** and **APC** lead, and a third party has some success |
| **Two-party tendency** | UK | **Labour** and the **Conservatives**, plus smaller parties |
| **No formal parties** | Iran | Loose political alliances |

China's leaders defend their system with two values: **centralism** and **order**.

### How Russia keeps one party on top
1. Make parties **harder to register**.
2. Let only registered parties run.
3. Use **courts** to disqualify candidates.
4. Limit the opposition's time in the **media**.
5. **Raise the threshold** for seats.
6. **End elections for governors.** (They came back in 2012, with limits.)

In 2026, United Russia won 349 of 450 Duma seats.

### How Mexico left one-party rule
The **PRI** won every presidential election from 1929 until **2000**. These changes opened the system:
- ending ***el dedazo***, the outgoing president's habit of naming the next candidate
- **privatizing** state companies, which left fewer jobs to hand out as **patronage**
- **decentralizing**, so other parties could win in the states
- creating an **independent election institute**

### More words for the exam
- **Catch-all party:** has a wide platform to attract very different groups.
- **Party discipline:** members vote as the party tells them. It is **strict** in the UK Commons, so a government with a majority usually passes its bills.

### Nigeria's count
The course says 30 registered parties. The number changes, and it was 22 in 2026. What matters is that only a few of them win many seats.`,
      blocks: [
        sort('Did it strengthen one-party power or weaken it?', ['Strengthened', 'Weakened'],
          ['Mexico’s president stops naming the next candidate.', 'Weakened', 'El dedazo had kept the PRI in control.'],
          ['Russia makes parties harder to register.', 'Strengthened', 'Fewer rivals can run.'],
          ['Mexico sells state-owned companies.', 'Weakened', 'The PRI lost jobs and contracts to hand out.'],
          ['Russian courts disqualify an opposition candidate.', 'Strengthened', 'A legal tool removes a rival.'],
          ['Mexico creates an independent election institute.', 'Weakened', 'The ruling party no longer runs the count.'],
          ['Russian state TV gives the opposition little time.', 'Strengthened', 'Voters rarely hear other views.']),
        cards(['El dedazo', '“The big finger”: Mexico’s president pointed to the PRI’s next candidate.'],
          ['Patronage', 'Giving jobs or favors in return for political support.'],
          ['Dominant party system', 'Other parties are legal, but one keeps winning.'],
          ['Catch-all party', 'A party with a wide platform that attracts many different groups.']),
      ],
      precheck: ask('What is the difference between China’s and Russia’s party systems?',
        ['Russia lets other parties run for power, but China doesn’t', 'China’s eight small parties only advise.'],
        ['China has no other parties at all', 'It allows eight, without real power.'],
        ['Russia’s ruling party often loses national elections', 'United Russia wins them.'],
        ['China has competitive elections between two parties', 'The Communist Party alone governs.']),
      checkpoints: [
        ask('How did privatization help end PRI dominance in Mexico?',
          ['The party had fewer jobs and contracts to trade for support', 'That weakened patronage.'],
          ['It gave the PRI’s rivals ownership of the companies', 'That wasn’t the link.'],
          ['It raised the threshold for seats', 'That is about election rules.'],
          ['It let the president name his successor', 'That was el dedazo, which ended.']),
        ask('A UK government with a large majority wants to pass a bill. Why does it usually succeed?',
          ['Party discipline is strict, so its members vote together', 'Members who rebel can be punished.'],
          ['The Lords must approve every bill', 'The Lords can delay, but not demand approval.'],
          ['The opposition can’t vote', 'It votes, but it is outnumbered.'],
          ['Courts can’t review any government action', 'This isn’t why bills pass.']),
      ],
      revisit: 'China: one party. Russia: dominant party, kept on top by registration rules, courts, media and thresholds. Mexico: opened by ending el dedazo, privatizing, decentralizing and creating an election institute. Nigeria and the UK: two strong parties plus others.',
    },
    {
      id: '4.4', ced: 'PAU-4.B', title: 'How Parties Link Citizens to Policy', minutes: 7,
      summary: 'Parties are supposed to carry people’s wishes into policy. How well they do it depends on the rules, the number of real choices and whether parties have roots among voters.',
      body: String.raw`### The link
Citizens join or vote for a party. The party wins seats. Then it turns its promises into policy. This link is strong when voters have **real choices** and can **remove** a party that fails them.

### Six countries
| Country | The link |
|---|---|
| **China** | The Communist Party has controlled the government **and the military** since 1949. Small parties fill minor offices |
| **Iran** | Loose alliances with **weak ties** to voters. Many form just before an election |
| **Mexico** | Parties may form **coalitions** to share a candidate |
| **Nigeria** | Parties must include people from many states, so none can represent only one ethnic group |
| **Russia** | One party dominates. Changes to thresholds and districts have hurt small and **regional** parties and **independents** |
| **UK** | Two large parties dominate. SMDP holds back small national parties but lets **regional** parties win |

### Mexico: what the course says and what is true now
The course guide names three leading parties: **PAN**, **PRD** and **PRI**. Learn them, because questions may use them.

But the picture has changed. **Morena**, founded by López Obrador, won the presidency in 2018 and again in 2024. The **PRD** lost its national registration in 2024, after it fell below 3% of the vote. If you use Mexico as evidence in a free-response answer, Morena is accurate.

### Why Russia's district rule matters
| Years | Rule | Effect |
|---|---|---|
| Before 2007 | half districts, half PR | independents and local figures could win |
| 2007 and 2011 | **all PR**, 7% threshold | no independents, and small parties got nothing |
| Since 2016 | half districts, half PR, 5% | districts are back, but United Russia wins almost all of them |

The same rule can have a different effect in a different regime. Single-member districts help **regional parties** in the UK. In Russia, where the state controls who can compete, they help the **ruling party**.`
        + '\n\n' + steps({
          title: 'Sample paragraph: do single-member districts strengthen democracy?',
          steps: [
            { title: 'Make a claim', body: 'Single-member districts strengthen democracy only where parties can compete freely.' },
            { title: 'Give specific evidence', body: 'In the UK, voters in Scotland have used them to elect Scottish National Party members to the Commons.' },
            { title: 'Explain the link', body: 'This gives a regional minority a voice in national policy, and voters can remove that member next time.' },
            { title: 'Answer the other side', body: 'Some say the districts themselves help the ruling party, as in Russia in 2026, where United Russia won 209 of 225. But there, courts and registration rules had removed strong rivals first. The districts weren’t the cause.' },
          ],
          answer: 'A claim, evidence from a course country, reasoning that connects them, and a reply to an opposing view. The argument essay on the exam asks for all four.',
        }),
      blocks: [
        sim('votes-seats-lab', { preset: 'russia' }),
        sort('Which country is it?', ['China', 'Iran', 'Nigeria', 'UK'],
          ['One party has led the government and the military since 1949.', 'China', 'The Communist Party of China.'],
          ['Alliances form around leaders, not lasting party organizations.', 'Iran', 'It has no formal party structure.'],
          ['Parties must have leaders from many states.', 'Nigeria', 'The rule prevents parties for one ethnic group.'],
          ['A regional party wins seats with a small share of the national vote.', 'UK', 'The SNP in Scotland.'],
          ['Small parties hold minor offices and give advice.', 'China', 'Eight of them exist.']),
      ],
      precheck: ask('Why are Iran’s political groups a weak link between citizens and policy?',
        ['They are loose alliances without lasting ties to voters', 'The course calls their link to constituents questionable.'],
        ['Iran has only one legal party', 'That is closer to China.'],
        ['Citizens can’t vote in Iran', 'They vote for president and the Majles.'],
        ['Its parties are too large', 'It lacks formal parties.']),
      checkpoints: [
        ask('In 2007 and 2011, Russia used only PR with a 7% threshold. Who lost the most?',
          ['Independents and small parties', 'Independents had no district to run in, and small parties missed the threshold.'],
          ['United Russia', 'It gained from the rule.'],
          ['The president', 'His party did well.'],
          ['Large national parties', 'They pass a threshold easily.']),
        ask('What is the best way to use Mexico’s parties in a free-response answer?',
          ['Name real, accurate parties, such as Morena, PAN or PRI, and explain what they show', 'Specific and correct evidence earns points.'],
          ['Say that Mexico has only one party', 'Several parties compete.'],
          ['Avoid all party names', 'Specific evidence is what the question asks for.'],
          ['Say that the PRI has never lost', 'It lost the presidency in 2000.']),
      ],
      revisit: 'Parties connect citizens to policy when voters have real choices. China: one party since 1949. Iran: loose alliances. Mexico: coalitions; learn PAN, PRD and PRI, and know Morena. Nigeria: parties must be national. Russia: rule changes hurt small parties. UK: two big parties plus regional ones.',
    },
    {
      id: '4.5', ced: 'IEF-2.A', title: 'Social Movements and Interest Groups', minutes: 9,
      summary: 'Interest groups are organized around one issue. Social movements are large and loose, and push for broad change. Know one movement from each of several countries.',
      body: String.raw`### Two ways to push
| | Interest group | Social movement |
|---|---|---|
| **Goal** | one interest or policy | **broad** social or political change |
| **People** | members of an organization | many groups and individuals |
| **Structure** | offices, leaders, staff | loose, with little hierarchy |

Neither one runs candidates to take over the government. **Parties** do that.

### Movements in the course
| Movement | Country | What it wanted |
|---|---|---|
| **Green Movement** (2009) | Iran | a fair count, after a presidential election many called stolen |
| **Zapatistas** (1994) | Mexico (Chiapas) | rights for **Indigenous** people, and an end to inequality made worse by **NAFTA** |
| **MOSOP** (1990) | Nigeria | rights and a clean environment for the **Ogoni** people of the oil region |
| **MEND** (2000s) | Nigeria | a bigger share of oil money for the **Niger Delta**, using attacks on oil sites |
| **Boko Haram** | Nigeria | an **Islamic state** in the north, using violence |
| **LGBTQ+ rights protests** (2013) | Russia | an end to a Duma law against same-sex couples and "propaganda" |

Notice the range. MOSOP used **peaceful** protest. MEND was **militant**. Boko Haram is a violent extremist group that attacks civilians. All three show citizens organizing against the state, but by very different means.

Newer examples also work as evidence. Nigerians marched against police abuse in 2020 (**#EndSARS**). Iranians protested in 2022 after **Mahsa Amini** died in the custody of the morality police.

### From the bottom up
**Grassroots** movements start **locally** and grow to the national or even international level.

### Loose structure: strength and weakness
- **Strength:** there is no single leader to arrest, so police and armies find a movement **hard to stop**.
- **Weakness:** it may struggle to **win over** other citizens. Nobody has the authority to **negotiate** with the government.

### Do they work?
Sometimes. The Zapatistas gained attention and some local self-rule. The Green Movement was crushed. A strong **civil society** (Unit 3) makes success more likely, and movements help build one.`,
      blocks: [
        timeline('Put these movements in order',
          [1990, 'MOSOP forms to defend the Ogoni people'],
          [1994, 'The Zapatistas rise up in Chiapas as NAFTA begins'],
          [2009, 'The Green Movement protests Iran’s election'],
          [2013, 'Russians protest a law against LGBTQ+ people'],
          [2020, 'Nigerians march against police abuse']),
        sort('Interest group, social movement or party?', ['Interest group', 'Social movement', 'Party'],
          ['A doctors’ association lobbies for higher health spending.', 'Interest group', 'It is organized around one interest.'],
          ['Thousands of people in many cities protest a stolen election.', 'Social movement', 'It is large, loose and wants broad change.'],
          ['An organization runs candidates in every district.', 'Party', 'Only parties try to win office.'],
          ['A farmers’ union asks the ministry to change one tax.', 'Interest group', 'One policy, one organized group.'],
          ['Villages, students and churches join a campaign for Indigenous rights.', 'Social movement', 'Many groups share a broad goal.']),
      ],
      precheck: ask('What makes a social movement different from an interest group?',
        ['It brings together many people and groups for broad change', 'Interest groups focus on a specific interest or policy.'],
        ['It is always violent', 'Most movements are peaceful.'],
        ['It runs candidates for office', 'Parties do that.'],
        ['It is created by the government', 'Movements usually push against the state.']),
      checkpoints: [
        ask('Why might a movement with no clear leader fail to get a deal from the government?',
          ['Nobody can negotiate for all of its members', 'The loose structure is a weakness here.'],
          ['The police can arrest its leader easily', 'Without a leader, that is harder.'],
          ['It has too much money', 'Money isn’t the problem described.'],
          ['Governments may talk only to foreign groups', 'No such rule exists.']),
        ask('What do MOSOP and MEND have in common?',
          ['Both protested how oil from the Niger Delta was produced and shared', 'They used very different methods.'],
          ['Both wanted an Islamic state', 'That is Boko Haram.'],
          ['Both used only peaceful protest', 'MEND attacked oil sites.'],
          ['Both are Mexican movements against NAFTA', 'That is the Zapatistas.']),
      ],
      revisit: 'Interest groups: one issue, organized. Social movements: broad, loose, hard to suppress, and hard to negotiate for. Examples: Green Movement (Iran), Zapatistas (Mexico), MOSOP, MEND and Boko Haram (Nigeria), LGBTQ+ rights protests (Russia).',
    },
    {
      id: '4.6', ced: 'IEF-2.B', title: 'Pluralist and Corporatist Interests', minutes: 6,
      summary: 'In a pluralist system, many independent groups compete for influence. In a corporatist system, the state decides which groups get a seat at the table.',
      body: String.raw`### Two systems
| | Pluralism | Corporatism |
|---|---|---|
| **Groups** | many, **autonomous** | few, **approved by the state** |
| **Access** | groups **compete** for it | the government **controls** it |
| **State control of input** | less | **more** |

In corporatism, the state often works through **single peak associations (SPAs)**. Each one speaks for a whole sector: **labor, business or agriculture**.

### Examples
- **UK (pluralist):** many unions, businesses and charities lobby and compete. None needs the state's permission to speak.
- **China (corporatist):** workers may join only unions under the official **All-China Federation of Trade Unions**.
- **Mexico (changed over time):** under the PRI, official groups for workers, peasants and other sectors were part of the party. They got benefits in return for support. As the PRI lost control, independent groups grew, and Mexico moved **toward pluralism**.

### Why would a government choose corporatism?
- It hears from major groups, but **on its own terms**.
- It can reward loyal groups and shut out critics.
- Fewer voices can mean **faster agreement** and more stability.

The cost is that people outside the approved groups have **no channel**. They may turn to protest.

### A common mix-up
Corporatism **isn't** rule by corporations. The word is about the state working with official bodies that represent sectors of society.

**Watch the change, too.** When a source says that independent unions are now allowed, it describes a move from corporatism toward pluralism, and often a step toward **democratization**.`,
      blocks: [
        sort('Pluralist or corporatist?', ['Pluralist', 'Corporatist'],
          ['Dozens of environmental groups compete for lawmakers’ attention.', 'Pluralist', 'Autonomous groups compete.'],
          ['Only the official labor federation may talk with the ministry.', 'Corporatist', 'It is a single peak association.'],
          ['Two rival business groups publish opposing reports on a tax.', 'Pluralist', 'Neither needs the state’s approval.'],
          ['The ruling party runs the farmers’ organization.', 'Corporatist', 'The group isn’t autonomous.'],
          ['The state gives benefits to groups that support it and ignores the rest.', 'Corporatist', 'The government controls access.'],
          ['Workers form a new union without asking the government.', 'Pluralist', 'Groups form freely.']),
        cards(['Pluralism', 'Many independent groups compete to influence policy.'],
          ['Corporatism', 'The state gives selected groups access to policy making.'],
          ['Single peak association (SPA)', 'One official group that represents a whole sector, such as labor.'],
          ['Autonomous', 'Independent of the state.']),
      ],
      precheck: ask('In which system does the government keep more control over what citizens can ask for?',
        ['Corporatism', 'It decides which groups have access.'],
        ['Pluralism', 'Independent groups compete there.'],
        ['Both equally', 'The course says corporatism gives the state more control.'],
        ['Neither, since interest groups are banned', 'Both systems have interest groups.']),
      checkpoints: [
        ask('Which change shows Mexico moving toward pluralism?',
          ['Independent groups grew as the PRI’s official ones lost their hold', 'Groups became autonomous from the state.'],
          ['The PRI added a new official union for teachers', 'That would be more corporatism.'],
          ['The government named one group to speak for all farmers', 'That is a single peak association.'],
          ['The state banned interest groups', 'That is neither system.']),
        ask('A source says: “Workers had one union, and the party chose its leaders.” What does it describe?',
          ['A corporatist system', 'One official group, controlled from above.'],
          ['A pluralist system', 'There is no competition between groups.'],
          ['A grassroots movement', 'It starts from the top, not from the bottom.'],
          ['Proportional representation', 'That is an electoral system.']),
      ],
      revisit: 'Pluralism: many autonomous groups compete. Corporatism: the state controls access through approved groups or single peak associations, so it keeps more control. Mexico moved from corporatism toward pluralism as the PRI lost power.',
    },
  ],
};

export default pack;
