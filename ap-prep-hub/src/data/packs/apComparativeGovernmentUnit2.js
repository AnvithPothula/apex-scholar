/**
 * AP Comparative Government and Politics Unit 2: Political Institutions — study pack.
 *
 * Written against the AP Comparative Government and Politics CED effective
 * Fall 2026 (topics 2.1–2.9; 2.3 is split by country). No open textbook covers
 * this unit, so it is written from the CED. Vote thresholds in the seats-lab sim
 * come from the constitutions themselves (Mexico arts. 110–111, Nigeria s. 143,
 * Russia art. 93). The CED still lists Mexico's old Supreme Court rules (Senate
 * approval, 15 years); 2.8 teaches those and the elected court seated in
 * September 2025. No officeholders are named, so the pack doesn't go stale.
 * Quotations: Bagehot (1867) and Montesquieu (1758 translation) are public
 * domain; the Iranian line is from the constitution.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-comparative-government-and-politics/unit-2',
  subject: 'AP Comparative Government and Politics',
  unit: 'Unit 2: Political Institutions',
  examWeight: '22–33% of the exam',
  intro:
    'The heaviest unit on the exam. It covers who holds power in each of the six course countries and who can stop them: executives, legislatures ' +
    'and courts, how leaders are chosen, how long they can stay, how they can be removed, and how independent the other branches really are.',
  sections: [
    {
      id: '2.1', ced: 'PAU-3.A', title: 'Parliamentary, Presidential and Semi-Presidential Systems', minutes: 6,
      summary: 'In a parliamentary system the legislature picks the head of government and can remove them. In a presidential system voters elect the president and the legislature separately. A semi-presidential system has an elected president and a prime minister whom the legislature must approve.',
      body: String.raw`### Three systems
| | Who picks the leader? | Course countries |
|---|---|---|
| **Parliamentary** | The legislature | UK |
| **Presidential** | Voters, in a separate election | Mexico, Nigeria |
| **Semi-presidential** | Voters pick the president, who nominates a prime minister | Russia |

China and Iran don’t fit these labels well. China has one ruling party. Iran is a theocracy with an elected president below a Supreme Leader.

### Parliamentary: powers combined
The same people make the laws and run the government. The **prime minister** and the **cabinet** are members of the legislature, which can select them and remove them.

### Presidential: powers separate
- The president and the legislature are elected separately, for **fixed terms**.
- The president is both **head of state** and **head of government**.
- The cabinet answers mostly to the president. The legislature can remove a cabinet member only by **impeachment**.

### Semi-presidential: a mix
- The president and the legislature are elected separately.
- The president nominates a **prime minister**, and the legislature must approve the choice.
- The cabinet answers to **both** the president and the legislature.

### Head of state or head of government?
| Role | Job |
|---|---|
| **Head of state** | Represents the country |
| **Head of government** | Runs the government day to day |

In Mexico and Nigeria one person does both jobs. In the UK, Russia and China two people do.`,
      blocks: [
        sort('Which system does this describe?', ['Parliamentary', 'Presidential', 'Semi-presidential'],
          ['The legislature can vote out the head of government', 'Parliamentary', 'The legislature selects and removes the head of government.'],
          ['One elected person is head of state and head of government', 'Presidential', 'As in Mexico and Nigeria.'],
          ['The cabinet answers to both the president and the legislature', 'Semi-presidential', 'As in Russia.'],
          ['Cabinet ministers are also members of the legislature', 'Parliamentary', 'Lawmaking and executive powers are combined.'],
          ['The legislature can remove cabinet members only by impeachment', 'Presidential', 'The cabinet answers mostly to the president.'],
          ['An elected president nominates a prime minister', 'Semi-presidential', 'The legislature must approve the nominee.']),
      ],
      precheck: ask('Who chooses the head of government in a parliamentary system?',
        ['The legislature', 'The national legislature selects and can remove the head of government.'],
        ['Voters, in a separate election', 'That describes a presidential system.'],
        ['The highest court', 'Courts don’t choose the executive in any of these systems.'],
        ['The previous leader', 'Leaders don’t name their own successors under these rules.']),
      checkpoints: [
        ask('Which feature do Mexico and Nigeria share?',
          ['One elected person is both head of state and head of government', 'Both are presidential systems.'],
          ['The legislature elects the head of government', 'That is parliamentary. In both countries voters elect the president.'],
          ['A president and a prime minister share executive power', 'That is semi-presidential, as in Russia.'],
          ['The legislature can end the president’s term over a lost policy vote', 'Presidents have fixed terms. Removal takes impeachment.']),
        ask('Which fact shows that Russia is semi-presidential on paper?',
          ['The president nominates a prime minister, and the Duma must approve', 'An elected president and an approved prime minister are the mark of this system.'],
          ['The Duma elects the president', 'Russian voters elect the president in a separate election.'],
          ['There is no prime minister', 'Russia has one, who is head of government.'],
          ['A monarch serves as head of state', 'That is the UK. Russia’s head of state is the president.']),
      ],
      revisit: 'Parliamentary: the legislature selects and removes the head of government (UK). Presidential: separate elections, fixed terms, one person in both roles (Mexico, Nigeria). Semi-presidential: elected president plus an approved prime minister (Russia).',
    },
    {
      id: '2.2', ced: 'PAU-3.B', title: 'Comparing the Systems', minutes: 7,
      summary: 'Parliamentary systems face fewer obstacles to passing policy, because the executive usually controls a majority. Presidential systems divide power, so they can deadlock. Parliaments still check the executive by censure, by refusing bills, by questioning ministers and by limiting how long a government can wait to call an election.',
      body: String.raw`### Why parliaments move faster
A prime minister usually leads the majority in the legislature. If the party stays loyal, the government’s bills pass.

A president may face a legislature run by **another party**. Both were elected separately, so neither has to give way. The result can be **gridlock**.

### Try it
Start with the bill vote. Lower the party’s seats below half, or add rebels, and see which countries block the bill. Then switch to removal and compare the UK with the others.

### Checks inside a parliamentary system
“Fewer obstacles” does not mean “no checks.” Parliaments can:
- **censure** a cabinet minister (a formal vote of disapproval);
- **refuse to pass** a bill the executive proposes;
- **question** the prime minister and the ministers in public;
- set a **deadline** for calling the next election. In the UK, a Parliament can last five years at most.

### Trade-offs
| System | Advantage | Risk |
|---|---|---|
| **Parliamentary** | Policy passes quickly; a failed leader can go at any time | Few brakes on a large majority |
| **Presidential** | Separate branches check each other; terms are predictable | Gridlock; hard to remove a weak leader |`,
      blocks: [
        sim('seats-lab', { preset: 'bill' }),
        sort('Can a parliament do this to its executive?', ['Yes, a check', 'No'],
          ['Ask the prime minister questions in public', 'Yes, a check', 'Questioning the executive and ministers is a regular check.'],
          ['Censure a cabinet minister', 'Yes, a check', 'A censure is a formal vote of disapproval.'],
          ['Vote down a government bill', 'Yes, a check', 'The executive needs a majority for its bills.'],
          ['Stop voters from choosing members of parliament', 'No', 'Members are elected. Parliament doesn’t check the executive this way.'],
          ['Set a deadline for the next election', 'Yes, a check', 'A government can’t put off an election forever.'],
          ['Make its leader both head of state and head of government', 'No', 'That combination belongs to presidential systems.']),
      ],
      precheck: ask('Why do parliamentary systems usually pass policy with fewer obstacles?',
        ['The executive usually leads the majority in the legislature', 'Lawmaking and executive powers are combined, so the two rarely deadlock.'],
        ['There are no elections to worry about', 'Parliaments are elected, and must call new elections by a deadline.'],
        ['The courts write the laws', 'The legislature writes laws.'],
        ['The opposition is not allowed to vote', 'Opposition members vote. They are usually outnumbered.']),
      checkpoints: [
        ask('A president’s party holds 40% of the seats, and the other parties vote together. What is most likely?',
          ['The president’s bills fail, but the president stays in office', 'This is gridlock. A fixed term protects the president from a lost vote.'],
          ['The president must resign after the first lost vote', 'Losing a policy vote doesn’t end a fixed term.'],
          ['The legislature elects a new president', 'Voters elect presidents in these systems.'],
          ['The president’s bills pass without a vote', 'The legislature must approve bills.']),
        ask('Which comparison between the UK and Mexico is accurate?',
          ['A UK prime minister can fall by losing support; a Mexican president can’t', 'In Mexico, removal needs an impeachment process and a serious crime.'],
          ['Both leaders are chosen by the legislature', 'Mexican voters elect the president directly.'],
          ['The UK Parliament has no checks on the prime minister', 'It can censure, question, refuse bills and vote no confidence.'],
          ['Mexico’s Congress can dismiss the president over a policy dispute', 'A policy dispute is not grounds for removal in Mexico.']),
      ],
      revisit: 'Parliamentary: fewer obstacles, because the executive leads the majority. Checks: censure, refusing bills, questions, election deadlines. Presidential: divided power, so gridlock is possible and removal is hard.',
    },
    {
      id: '2.3a', ced: 'PAU-3.C.1–2', title: 'Executives: China, Iran and Russia', minutes: 7,
      summary: 'China’s president gets most of the job’s power from leading the Communist Party and the military; the premier heads the government. Iran’s unelected Supreme Leader outranks its elected president. Russia’s president dominates a prime minister who runs the civil service.',
      body: String.raw`### What executives do
Executives **formulate**, **implement** and **enforce** policy. Titles and powers differ, so learn who does what in each country.

### China
| Office | Role |
|---|---|
| **President** | Commander in chief, chair of the Military Commission, and **General Secretary** of the Chinese Communist Party (CCP) |
| **Premier** | Head of government; oversees the civil service |

The president nominates the premier. Changes at the top are settled **behind closed doors** inside the party, not by a competitive election. The party post matters most.

The exam may write the party’s name as CCP or CPC. They are the same party.

### Iran
| Office | Role |
|---|---|
| **Supreme Leader** | Sets the political agenda; commander in chief; appoints top ministers, the Expediency Council, half of the Guardian Council and the head of the judiciary |
| **President** | Elected for up to two four-year terms; oversees the civil service; conducts foreign policy |

The Supreme Leader is **not elected by voters**. A body of clerics, the Assembly of Experts, chooses the leader.

### Russia
| Office | Role |
|---|---|
| **President** | Elected head of state; commander in chief; appoints top ministers; conducts foreign policy; can preside over the Duma under certain conditions |
| **Prime minister** | Head of government; oversees the civil service |

### The common trap
In all three, the person who runs the **civil service** is not the most powerful person in the country.`,
      blocks: [
        sort('Which office holds this power?', ['China’s president', 'Iran’s Supreme Leader', 'Iran’s president', 'Russia’s prime minister'],
          ['Appoints the head of the judiciary', 'Iran’s Supreme Leader', 'The Supreme Leader also appoints half of the Guardian Council.'],
          ['Serves as General Secretary of the ruling party', 'China’s president', 'The party post is the main source of power.'],
          ['Elected to a four-year term, at most twice in a row', 'Iran’s president', 'The president is elected but ranks below the Supreme Leader.'],
          ['Head of government who oversees the civil service, under an elected president who is head of state', 'Russia’s prime minister', 'The president is head of state and commander in chief.'],
          ['Nominates the premier', 'China’s president', 'The premier then serves as head of government.'],
          ['Sets the political agenda without facing voters', 'Iran’s Supreme Leader', 'Clerics in the Assembly of Experts choose the leader.']),
      ],
      precheck: ask('Who is commander in chief in Iran?',
        ['The Supreme Leader', 'The unelected Supreme Leader commands the armed forces.'],
        ['The president', 'The president oversees the civil service and conducts foreign policy.'],
        ['The Guardian Council', 'The council reviews laws and candidates.'],
        ['The speaker of the Majles', 'The Majles is the legislature.']),
      checkpoints: [
        ask('A student writes: “Iran’s president is its most powerful official because voters elect the president.” What is the error?',
          ['Being elected doesn’t outrank the Supreme Leader’s powers', 'The Supreme Leader commands the military, sets the agenda and appoints key bodies.'],
          ['Iran’s president is not elected', 'Voters do elect the president, from approved candidates.'],
          ['Iran has no president', 'It has one, limited to two terms in a row.'],
          ['The Majles is more powerful than both', 'The Guardian Council can block the Majles, and the Supreme Leader outranks it.']),
        ask('How are changes in China’s top leadership made?',
          ['By party leaders, behind closed doors', 'The legislature then formally elects the president.'],
          ['By a national popular vote', 'China’s voters don’t choose the president.'],
          ['By a vote of no confidence', 'That is a parliamentary tool.'],
          ['By a ruling of the highest court', 'China’s courts follow the party.']),
      ],
      revisit: 'China: president = party, military and state; premier runs the government. Iran: Supreme Leader above an elected president. Russia: president dominates; the prime minister runs the civil service.',
    },
    {
      id: '2.3b', ced: 'PAU-3.C.2', title: 'Executives: Mexico, Nigeria and the UK', minutes: 6,
      summary: 'Mexico and Nigeria each elect one president who is head of state, head of government and commander in chief. In the UK a monarch is a ceremonial head of state, and the prime minister leads the government as long as the House of Commons supports them.',
      body: String.raw`### Mexico and Nigeria
Both presidents are elected, and both hold these roles at once:
- head of state **and** head of government;
- commander in chief;
- head of the bureaucracy or civil service;
- approves domestic laws and leads foreign policy.

The big difference is time. Mexico’s president serves **one term**, ever. Nigeria’s can serve **two**.

### The United Kingdom
| Office | Role |
|---|---|
| **Monarch** | Ceremonial head of state; formally appoints the prime minister |
| **Prime minister** | Leads the party or coalition with the most seats in the House of Commons; calls elections; sets the foreign policy agenda; acts as commander in chief and runs the civil service |

The CED says the prime minister is **de facto** commander in chief. *De facto* means “in practice.” On paper the role belongs to the monarch.

### All six at a glance
| Country | Head of state | Head of government |
|---|---|---|
| **China** | President | Premier |
| **Iran** | Supreme Leader | President |
| **Mexico** | President | President |
| **Nigeria** | President | President |
| **Russia** | President | Prime minister |
| **UK** | Monarch | Prime minister |`,
      blocks: [
        cards(
          ['Head of government in China', 'The premier, who oversees the civil service'],
          ['Head of government in Russia', 'The prime minister'],
          ['Ceremonial head of state', 'The UK monarch'],
          ['Presidents who hold both executive roles', 'Mexico and Nigeria'],
          ['Can call an election', 'The UK prime minister'],
          ['Most powerful official who never faces voters', 'Iran’s Supreme Leader'],
          ['Commander in chief in practice, but not on paper', 'The UK prime minister']),
      ],
      precheck: ask('Who formally appoints the UK prime minister?',
        ['The monarch', 'The monarch appoints the leader of the party or coalition with the most Commons seats.'],
        ['The House of Lords', 'The Lords review bills.'],
        ['The Supreme Court', 'The court hears appeals.'],
        ['Voters, on a separate ballot', 'Voters elect members of the Commons, not the prime minister.']),
      checkpoints: [
        ask('Which pair correctly matches a country with its head of government?',
          ['China: the premier', 'The president is head of state; the premier oversees the civil service.'],
          ['Russia: the president', 'Russia’s president is head of state. The prime minister is head of government.'],
          ['UK: the monarch', 'The monarch is the ceremonial head of state.'],
          ['Nigeria: the prime minister', 'Nigeria has no prime minister. The president holds both roles.']),
        ask('Which power belongs to the UK prime minister but not to the presidents of Mexico and Nigeria?',
          ['Calling an early general election', 'Presidents and legislatures there serve fixed terms.'],
          ['Leading foreign policy', 'All three leaders do this.'],
          ['Running the civil service', 'All three leaders do this.'],
          ['Directing the armed forces', 'All three do. The prime minister does so in practice.']),
      ],
      revisit: 'Mexico and Nigeria: one elected president in every executive role. UK: ceremonial monarch, and a prime minister who can call elections and depends on the Commons.',
    },
    {
      id: '2.4', ced: 'PAU-3.C.3', title: 'Executive Term Limits', minutes: 7,
      summary: 'Term limits check executive power, keep leaders focused on governing and bring in new ideas. They also force out good leaders, cut off long projects, weaken accountability and create lame ducks. Know the limit in each course country and be ready to argue either side.',
      body: String.raw`### The limits in each country
| Country | Limit on the top executive |
|---|---|
| **China** | None. The two-term limit was removed in **2018** |
| **Iran** | President: two four-year terms in a row. Supreme Leader: none |
| **Mexico** | One six-year term, with no reelection |
| **Nigeria** | Two four-year terms |
| **Russia** | Two six-year terms. A 2020 change didn’t count earlier terms of the sitting president |
| **UK** | None, but an election is due at least every five years |

### For and against
| Advantages | Disadvantages |
|---|---|
| Checks power and helps prevent a dictator or **personality rule** | Forces good leaders out |
| Leaders focus on governing, not on the next election | Too little time to reach goals; policy may be poorly designed |
| New leaders bring new ideas | Less **policy continuity** and less experience |
| | Weaker **accountability**, and a **lame-duck** period |

A **lame duck** is a leader who is about to leave, so others have less reason to cooperate.

### Practice the argument essay
${steps({
        title: 'Prompt: Do executive term limits make a country more stable or less stable? Write a claim you can defend.',
        steps: [
          { title: 'Take a side', body: 'Weak: “Term limits have pros and cons.” That restates the topic. Pick **more** stable or **less** stable.' },
          { title: 'Add the reason', body: '“Term limits make a country more stable **because** they force a regular transfer of power.” Now there is a line of reasoning.' },
          { title: 'Add evidence from a course country', body: 'Mexico: each president leaves after one term, so rival parties can wait for the next election instead of fighting the system.' },
          { title: 'Answer the other side', body: 'China removed its limit and still has long-term policy. Reply: with no set end date, nobody outside the party knows how or when power will pass.' },
        ],
        answer: 'Term limits make a country more stable because they force a regular, predictable transfer of power, as in Mexico. A leader with no limit may offer continuity, but leaves the succession uncertain.',
      })}`,
      blocks: [
        sort('Argument for term limits, or against them?', ['For', 'Against'],
          ['They stop one person from building personal rule', 'For', 'This is the main check on power.'],
          ['A popular, effective leader has to leave', 'Against', 'Good executives are forced out.'],
          ['A leader who can’t run again answers to nobody at the next election', 'Against', 'Accountability gets weaker.'],
          ['The leader can govern instead of campaigning', 'For', 'There is no next election to win.'],
          ['Projects stop when a new leader takes over', 'Against', 'Policy continuity suffers.'],
          ['New people bring new goals into office', 'For', 'Turnover opens the way for new ideas.']),
      ],
      precheck: ask('Which country’s president may serve only one term?',
        ['Mexico', 'One six-year term, with no reelection.'],
        ['Nigeria', 'Nigeria allows two four-year terms.'],
        ['Russia', 'Russia allows two six-year terms.'],
        ['China', 'China removed its presidential limit in 2018.']),
      checkpoints: [
        ask('Which is a defensible claim about term limits?',
          ['Term limits weaken accountability, because a leader in a final term never faces voters again', 'It takes a side and gives a reason.'],
          ['Term limits exist in several countries', 'That is a fact, not a claim to defend.'],
          ['There are advantages and disadvantages to term limits', 'It doesn’t take a side.'],
          ['This essay will discuss term limits', 'It announces a topic without making a claim.']),
        ask('What did China change in 2018?',
          ['It removed the limit on presidential terms', 'A president can now stay beyond two terms.'],
          ['It began direct presidential elections', 'The National People’s Congress still elects the president.'],
          ['It limited the president to a single term', 'It did the opposite.'],
          ['It gave courts the power to remove the president', 'China’s courts follow the party.']),
      ],
      revisit: 'China: none since 2018. Iran: two in a row (president). Mexico: one. Nigeria: two. Russia: two. UK: none. For: checks power, focus, new ideas. Against: loses good leaders, continuity and accountability; lame ducks.',
    },
    {
      id: '2.5', ced: 'PAU-3.D', title: 'Removal of Executives', minutes: 7,
      summary: 'Legislatures in all six countries can remove an executive on paper, but the bar differs. A UK prime minister falls to a simple majority with no crime needed. The presidents of Mexico, Nigeria and Russia can be removed only through impeachment with very large majorities.',
      body: String.raw`### Six procedures
| Country | How the legislature can remove the leader |
|---|---|
| **UK** | **Vote of no confidence** by more than half of the Commons |
| **Mexico** | The Chamber accuses; two thirds of the Senate convicts |
| **Nigeria** | Two thirds of **both** houses, after a panel finds gross misconduct |
| **Russia** | Two thirds of **both** houses, plus court rulings that confirm a serious crime |
| **Iran** | The **Majles** can vote that the president is incompetent; the Supreme Leader then dismisses. The **Assembly of Experts** can dismiss the Supreme Leader |
| **China** | The **National People’s Congress** can remove the president |

Each one exists to control **abuse of power**.

### On paper and in practice
In China and Russia the legislature is loyal to the leader, so the power is rarely a real threat. Say this on the exam: a rule can exist without being used.

### Read a source
Walter Bagehot, a British journalist, wrote in *The English Constitution* (1867):

> The efficient secret of the English Constitution may be described as the close union, the nearly complete fusion, of the executive and legislative powers.

- **His claim:** the UK works well because the two branches are joined, not separated.
- **The link to removal:** if the government comes out of the Commons, the Commons can also end it.
- **What a critic would say:** with powers joined, a large, loyal majority faces few checks.`,
      blocks: [
        sim('seats-lab', { preset: 'remove' }),
        sort('Would this remove the leader?', ['Yes', 'No'],
          ['UK: 340 of 650 members of the Commons vote no confidence', 'Yes', 'More than half is 326.'],
          ['Mexico: 60% of both houses are angry about the budget', 'No', 'It takes a serious crime, and two thirds of the Senate.'],
          ['Nigeria: 70% of the House and 55% of the Senate vote for removal', 'No', 'Both houses need two thirds.'],
          ['Nigeria: the panel finds gross misconduct, and 70% of each house votes for removal', 'Yes', 'Both houses are past two thirds and the panel agreed.'],
          ['Russia: the Duma votes to accuse the president, but the Federation Council does not', 'No', 'Both houses need two thirds.']),
      ],
      precheck: ask('What does a vote of no confidence do in the UK?',
        ['It lets the Commons force out the government', 'The prime minister must resign or call an election.'],
        ['It lets voters remove a member of the Lords', 'Voters don’t elect the Lords.'],
        ['It charges the prime minister with a crime', 'No crime is needed. Losing support is enough.'],
        ['It ends the monarch’s reign', 'The vote is about the government.']),
      checkpoints: [
        ask('Why is a UK prime minister easier to remove than Nigeria’s president?',
          ['A simple majority of one house is enough, and no misconduct is needed', 'Nigeria needs two thirds of both houses and a finding of gross misconduct.'],
          ['UK voters can recall the prime minister at any time', 'There is no such vote.'],
          ['Nigeria’s constitution has no removal process', 'It has one, with a higher bar.'],
          ['The UK monarch can dismiss the prime minister over policy', 'The monarch’s role is ceremonial.']),
        ask('How does Bagehot’s claim connect to the way the UK removes leaders?',
          ['If the executive comes from the legislature, the legislature can also end it', 'He describes the fusion of the two powers.'],
          ['He argues that the courts should remove leaders', 'The passage is about the executive and the legislature.'],
          ['He says the powers are fully separate', 'He says they are almost completely fused.'],
          ['He argues for fixed presidential terms', 'He is praising the parliamentary system.']),
      ],
      revisit: 'UK: simple majority, no confidence. Mexico: Chamber accuses, two thirds of the Senate convicts. Nigeria and Russia: two thirds of both houses. Iran: Majles vote, then the Supreme Leader. China: the National People’s Congress, on paper.',
    },
    {
      id: '2.6', ced: 'PAU-3.E', title: 'Legislative Systems', minutes: 8,
      summary: 'China and Iran have one-house legislatures; Mexico, Nigeria, Russia and the UK have two houses. Know each house’s name, whether it is elected, and the one or two powers that only it holds.',
      body: String.raw`### One house or two?
**Unicameral** means one house. **Bicameral** means two.

| Country | Lower (or only) house | Upper house |
|---|---|---|
| **China** | National People’s Congress | None |
| **Iran** | Majles | None |
| **Mexico** | Chamber of Deputies | Senate |
| **Nigeria** | House of Representatives | Senate |
| **Russia** | Duma | Federation Council (**appointed**) |
| **UK** | House of Commons | House of Lords (**appointed**) |

### One house
- **China’s NPC** is the most powerful institution according to the constitution. It elects the president, approves the premier and **legitimizes** the executive’s policies. The party controls it.
- **Iran’s Majles** is elected. It approves laws, oversees the budget and confirms the president’s cabinet nominees. The **Guardian Council** checks that its laws fit Islam and Sharia law.

### Two elected houses
- **Mexico, Chamber of Deputies:** approves laws, levies taxes, verifies election outcomes.
- **Mexico, Senate:** approves treaties and federal intervention in the states. The CED also lists confirming Supreme Court nominees (see 2.8 for what changed).
- **Nigeria:** both houses approve laws. Only the **Senate** confirms appointments and holds special impeachment powers.

### One elected house, one appointed
- **Russia, Duma:** passes laws and confirms the prime minister.
- **Russia, Federation Council:** approves budget laws, treaties, judges and the use of troops.
- **UK, Commons:** approves laws. Its majority decides who is prime minister.
- **UK, Lords:** reviews and amends bills. It can **delay** a law, not stop it.`,
      blocks: [
        sort('Which legislature does this?', ['China', 'Iran', 'Mexico', 'Nigeria', 'Russia', 'UK'],
          ['An appointed upper house can delay a bill but not block it', 'UK', 'The House of Lords.'],
          ['An appointed upper house approves troop deployment', 'Russia', 'The Federation Council.'],
          ['One house elects the president and approves the premier', 'China', 'The National People’s Congress.'],
          ['A council checks every law of the elected house against Islamic law', 'Iran', 'The Guardian Council checks the Majles.'],
          ['The lower house levies taxes and verifies election outcomes', 'Mexico', 'The Chamber of Deputies.'],
          ['An elected Senate confirms the president’s choices, beside a House of Representatives', 'Nigeria', 'The lower house is the House of Representatives.']),
      ],
      precheck: ask('Which two course countries have a one-house legislature?',
        ['China and Iran', 'The National People’s Congress and the Majles are unicameral.'],
        ['Mexico and Nigeria', 'Both have a lower house and a Senate.'],
        ['Russia and the UK', 'Both have an appointed upper house.'],
        ['Iran and the UK', 'Iran has one house. The UK has two.']),
      checkpoints: [
        ask('What do Russia’s Federation Council and the UK’s House of Lords have in common?',
          ['Neither is elected by voters', 'Both are appointed upper houses.'],
          ['Both choose the prime minister', 'The Duma confirms Russia’s prime minister, and the Commons majority decides the UK’s.'],
          ['Both approve troop deployment', 'That is a power of the Federation Council.'],
          ['Both can only delay laws', 'That is true of the Lords.']),
        ask('Which best describes the gap between China’s constitution and practice?',
          ['The NPC is named the top institution, but it approves what the party decides', 'It legitimizes the executive’s policies.'],
          ['The NPC is appointed on paper, but voters elect it directly', 'It is elected, through a party-controlled process.'],
          ['The NPC has two houses on paper but one in practice', 'It is unicameral.'],
          ['The NPC is weak on paper but blocks most party policies', 'It is powerful on paper and approves the party’s policies.']),
      ],
      revisit: 'Unicameral: China, Iran. Bicameral: Mexico, Nigeria, Russia, UK. Appointed upper houses: Federation Council, Lords. The Lords only delay. The NPC is supreme on paper. The Guardian Council reviews Majles laws.',
    },
    {
      id: '2.7', ced: 'PAU-3.F', title: 'Independent Legislatures', minutes: 7,
      summary: 'A legislature can be limited by bodies it doesn’t control. In China the Politburo Standing Committee and the NPC Standing Committee hold the real power. In Iran the Guardian Council can reject laws and candidates, and the Expediency Council settles disputes. A freer legislature can build legitimacy and stability.',
      body: String.raw`### China: two standing committees
The names are similar, so keep them apart.

| Body | What it does |
|---|---|
| **Politburo Standing Committee** | A **party** body. The actual center of power in the Chinese state |
| **NPC Standing Committee** | A **legislative** body. Does the NPC’s work for most of the year, sets its agenda, supervises the election of its members, and interprets the constitution and laws |

### Iran: two councils
| Body | What it does |
|---|---|
| **Guardian Council** | Vets candidates for office; checks that laws from the Majles comply with Islamic law |
| **Expediency Council** | Chosen by the Supreme Leader to advise, and to settle disputes between the Majles and the Guardian Council |

### Read a source
Article 93 of Iran’s constitution begins:

> The Islamic Consultative Assembly does not hold any legal status if there is no Guardian Council in existence

The *Islamic Consultative Assembly* is the Majles.

- **What it says:** the elected legislature has no legal standing without the council that reviews it.
- **What it implies:** voters choose the Majles, but a body they don’t elect decides who can run and which laws survive.

### What an independent legislature can do
Legislatures can strengthen **legitimacy** and **stability** when they:
- respond to public demand;
- debate policy openly;
- help factions **compromise**;
- extend civil liberties;
- restrict the executive’s power.`,
      blocks: [
        plot('Follow a disputed bill through Iran’s system.',
          'The Majles debates a bill and approves it',
          'The Guardian Council says the bill conflicts with Islamic law',
          'The Majles refuses to change the bill',
          'The dispute goes to the Expediency Council',
          'The Expediency Council settles which version stands'),
        sort('Match the job to the body.', ['Politburo Standing Committee', 'NPC Standing Committee', 'Guardian Council', 'Expediency Council'],
          ['Settles disputes over laws', 'Expediency Council', 'It steps in when the Majles and the Guardian Council disagree.'],
          ['Decides who may run for the Majles', 'Guardian Council', 'Vetting candidates limits voters’ choices.'],
          ['Interprets China’s constitution', 'NPC Standing Committee', 'In China this is not a job for the courts.'],
          ['Makes the key decisions for the party that rules China', 'Politburo Standing Committee', 'It is the actual center of power.'],
          ['Handles lawmaking while the full congress is not meeting', 'NPC Standing Committee', 'The full NPC is not in session for most of the year.'],
          ['Rejects laws that conflict with Islamic law', 'Guardian Council', 'Every law from the Majles goes to it.']),
      ],
      precheck: ask('What is the actual center of power in the Chinese state?',
        ['The Politburo Standing Committee', 'It is a small group at the top of the party.'],
        ['The full National People’s Congress', 'It is supreme on paper, but approves party decisions.'],
        ['The Supreme People’s Court', 'China’s courts follow the party.'],
        ['The premier’s office', 'The premier runs the civil service.']),
      checkpoints: [
        ask('How does the Guardian Council limit the Majles before a single bill is written?',
          ['It vets the candidates who can run', 'Only approved candidates reach the ballot.'],
          ['It appoints all of the members of the Majles', 'Voters elect the Majles.'],
          ['It sets the state budget itself', 'The Majles oversees the budget.'],
          ['It commands the armed forces', 'The Supreme Leader does that.']),
        ask('Which action by a legislature would most likely strengthen a regime’s legitimacy?',
          ['Debating a policy openly and changing it after public criticism', 'Open debate and responding to demand build legitimacy.'],
          ['Approving every executive bill without discussion', 'That shows little independence.'],
          ['Letting an unelected council choose its members', 'That takes away the voters’ choice.'],
          ['Cancelling its sessions during a crisis', 'That removes a place for compromise.']),
      ],
      revisit: 'China: Politburo Standing Committee (party, real power) and NPC Standing Committee (acts for the NPC). Iran: Guardian Council (vets candidates and laws) and Expediency Council (settles disputes). Responsive, open legislatures build legitimacy.',
    },
    {
      id: '2.8', ced: 'PAU-3.G', title: 'Judicial Systems', minutes: 8,
      summary: 'China has rule by law: courts follow the party. Iran’s courts apply Sharia law. Mexico and Nigeria have judicial review, and both are trying to repair trust in their courts. Russia’s courts have judicial review on paper but don’t use it against the government. The UK uses common law.',
      body: String.raw`### Rule of law or rule by law?
- **Rule of law:** everyone must obey the law, including the government.
- **Rule by law:** the government uses the law as a tool and stands above it.

**Judicial review** is a court’s power to strike down a law or action that breaks the constitution.

### The six systems
| Country | What the courts are like |
|---|---|
| **China** | Rule **by** law. Courts follow the party, which controls most judicial appointments |
| **Iran** | Law is based on religion, so judges must be trained in **Sharia** law |
| **Mexico** | In transition. The Supreme Court has judicial review, and amendments aim for more independent, effective courts |
| **Nigeria** | Judicial review. Efforts to reduce corruption. **Sharia courts** exist in the north under federalism |
| **Russia** | Judicial review on paper, not used to limit those in power. Courts are used to target the opposition |
| **UK** | **Common law**. The Supreme Court is the final court of appeal, protects rights and rules on **devolution** disputes |

### How top judges get the job
| Country | Method |
|---|---|
| **China** | Controlled by the party |
| **Iran** | The Supreme Leader appoints the head of the judiciary, who nominates half of the Guardian Council for the Majles to approve |
| **Nigeria** | A judicial council recommends, the president appoints, the Senate confirms |
| **Russia** | The president nominates, the Federation Council approves |

### Mexico: know the old rule and the new one
The CED describes the older system: the **president nominates**, the **Senate approves**, for a **15-year** term.

Mexico has since changed it. A 2024 amendment has **voters elect** judges. The new Supreme Court has **nine** members with **12-year** terms and took office in September 2025.

If a question gives you a passage, follow the passage. In an essay, the change itself is good evidence: supporters say it makes courts answer to the people, and critics say it makes them less independent.`,
      blocks: [
        sort('Whose courts are these?', ['China', 'Iran', 'Nigeria', 'Russia', 'UK'],
          ['Judges must be trained in Sharia law', 'Iran', 'The legal system is based on religious law.'],
          ['The top court rules on disputes with devolved governments', 'UK', 'Such as disputes that involve Scotland.'],
          ['Sharia courts operate in northern states only', 'Nigeria', 'Federalism lets states set them up.'],
          ['The ruling party controls most judicial appointments', 'China', 'This is rule by law.'],
          ['Judicial review exists on paper but doesn’t limit the president', 'Russia', 'The courts are also used against the opposition.'],
          ['Past rulings guide later cases under common law', 'UK', 'Common law is built from court decisions.']),
      ],
      precheck: ask('What does “rule by law” mean in China?',
        ['The party uses the law and is not limited by it', 'Courts are subservient to the party’s decisions.'],
        ['Courts can overrule the party', 'That would be closer to rule of law.'],
        ['Voters approve each law directly', 'China doesn’t make laws by popular vote.'],
        ['Religious scholars write the laws', 'Religious law shapes Iran’s courts.']),
      checkpoints: [
        ask('Which statement compares judicial review in Nigeria and Russia accurately?',
          ['Both constitutions allow it, but Russia’s courts don’t use it to limit those in power', 'The power exists on paper in both.'],
          ['Only Russia’s constitution allows it', 'Nigeria’s courts have it too.'],
          ['Neither country has a top court', 'Both do.'],
          ['Nigeria’s courts must follow the ruling party by law', 'Nigeria is working to rebuild independence and reduce corruption.']),
        ask('How do Nigeria’s Supreme Court judges get their jobs?',
          ['A judicial council recommends, the president appoints and the Senate confirms', 'Three bodies share the decision.'],
          ['Voters elect them to 12-year terms', 'That is Mexico’s new system.'],
          ['The Supreme Leader appoints them', 'That is part of Iran’s system.'],
          ['The Federation Council approves the president’s nominees', 'That is Russia.']),
      ],
      revisit: 'China: rule by law. Iran: Sharia. Mexico: judicial review, now with elected judges. Nigeria: judicial review, Sharia courts in the north. Russia: review on paper only. UK: common law, final appeals, devolution disputes.',
    },
    {
      id: '2.9', ced: 'PAU-3.H', title: 'Independent Judiciaries', minutes: 7,
      summary: 'Five things show how independent a court is: whether it can overrule the other branches, how judges get their jobs, how long they serve, what background they need and how they can be removed. Independent courts check power, protect rights and support the rule of law.',
      body: String.raw`### Five things to check
| Ask | More independent | Less independent |
|---|---|---|
| Can it **overrule** the other branches? | Yes, and it does | No, or it never does |
| How do judges **get the job**? | Several bodies share the choice | One leader or party decides |
| How long are the **terms**? | Long and fixed | Short, or ended at will |
| What **background** is needed? | Legal training | Loyalty |
| How are judges **removed**? | Only for serious misconduct | Whenever a ruling displeases someone |

### Why it matters
Independent courts strengthen democracy because they:
- maintain **checks and balances**;
- protect **rights and liberties**;
- establish the **rule of law**;
- keep powers **separate**.

### Read a source
Montesquieu wrote in *The Spirit of Laws* (1748, in an 18th-century translation):

> Again, there is no liberty, if the power of judging be not separated from the legislative and executive powers.

- **His claim:** without separate courts, people aren’t free.
- **A course country that supports him:** in Russia, courts under the government’s influence are used against the opposition.
- **A country that complicates it:** in the UK, the executive and the legislature are joined, yet the courts are independent.

### Turn evidence into an argument
${steps({
        title: 'Claim: “Russia’s courts are less independent than the UK’s.” Build the paragraph.',
        steps: [
          { title: 'Name the measure', body: 'Use the first question: can the court overrule the other branches?' },
          { title: 'Give specific evidence', body: 'Russia’s constitution grants judicial review, but the courts haven’t used it to limit the governing branches.' },
          { title: 'Compare on the same measure', body: 'The UK Supreme Court protects civil liberties and settles disputes between the central and devolved governments.' },
          { title: 'Explain why it matters', body: 'If no court will rule against the president, the constitution can’t protect the president’s opponents.' },
        ],
        answer: 'Same measure, specific evidence from both countries, and a reason. Those are the parts readers look for in a comparison.',
      })}`,
      blocks: [
        sort('Does this make a court more independent or less?', ['More', 'Less'],
          ['Judges serve one long, fixed term', 'More', 'They don’t have to please anyone to keep the job.'],
          ['The ruling party can dismiss a judge at any time', 'Less', 'Judges will fear losing the job.'],
          ['A council, the president and the Senate all take part in an appointment', 'More', 'No single person controls the court.'],
          ['The court has never ruled against the president', 'Less', 'A power that is never used doesn’t limit anyone.'],
          ['Judges must be qualified lawyers', 'More', 'Skill matters more than loyalty.'],
          ['One leader picks every top judge alone', 'Less', 'Judges may owe loyalty to that leader.']),
      ],
      precheck: ask('Which is a sign of an independent judiciary?',
        ['Courts can overrule executive actions', 'Authority over the other branches is a key measure.'],
        ['Judges lose their jobs after unpopular rulings', 'That puts pressure on judges.'],
        ['The ruling party appoints the judges', 'That ties the courts to the party.'],
        ['Courts ask the executive how to rule', 'That is the opposite of independence.']),
      checkpoints: [
        ask('Which evidence best supports the claim that China’s judiciary is not independent?',
          ['The party controls most judicial appointments', 'How judges get their jobs is one of the measures.'],
          ['China has a unicameral legislature', 'That describes the legislature, not the courts.'],
          ['China has a premier', 'That describes the executive.'],
          ['China’s courts hear criminal cases', 'Courts everywhere do that.']),
        ask('How can an independent judiciary strengthen democracy?',
          ['By protecting rights even when the government objects', 'It checks power and supports the rule of law.'],
          ['By choosing the head of government', 'Courts don’t do this.'],
          ['By writing the national budget', 'That is the work of the executive and the legislature.'],
          ['By making sure the ruling party stays in power', 'That would weaken democracy.']),
      ],
      revisit: 'Measures: power to overrule, selection, term length, background, removal. Benefits: checks and balances, rights, rule of law, separation of powers. On paper is not enough: Russia has judicial review and doesn’t use it.',
    },
  ],
};

export default pack;
