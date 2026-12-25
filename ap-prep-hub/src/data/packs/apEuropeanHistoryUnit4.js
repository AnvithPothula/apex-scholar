/**
 * AP European History Unit 4: Scientific, Philosophical, and Political
 * Developments — study pack.
 *
 * Written against the AP European History CED effective Fall 2026 (topics
 * 4.1–4.7, c. 1648–1815; KC-1.1, 2.1, 2.3 and 2.4). Its illustrative examples
 * (Paracelsus and Vesalius; Montesquieu and Beccaria; Wollstonecraft and
 * Condorcet; the physiocrats; Hume and d’Holbach; Montagu; the boudoir and the
 * coffeehouse; Frederick II, Joseph II and Maria Theresa) are the evidence.
 * Topics 4.2–4.6 are split in two. The quotations (Locke, Smith,
 * Wollstonecraft) are public domain and were checked against the texts. The
 * Boston smallpox counts are the 1721 records; the population figures are
 * Haines’s, without Russia.
 *
 * One Apex simulation: venus-lab (Galileo’s test of the two systems). The
 * textbook map lists no intelligent textbook for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-european-history/unit-4',
  subject: 'AP European History',
  unit: 'Unit 4: Scientific, Philosophical, and Political Developments',
  examWeight: '10–15% of the exam',
  intro:
    'First, a few people measured the sky and the body and found that ancient books were wrong. Then others asked a dangerous question: if reason can explain nature, ' +
    'can it also judge kings, churches and laws? This unit follows that question, and the ordinary lives that were changing around it.',
  sections: [
    {
      id: '4.1',
      ced: 'KC-1.1, KC-2.3, KC-2.4',
      title: 'Context: Why Ideas Changed',
      minutes: 5,
      summary:
        'The Renaissance, the Reformation, printing and exploration had already weakened old authorities. The Scientific Revolution and the Enlightenment grew from that ground.',
      body: String.raw`### Who had the answers before?
In 1500, most educated Europeans trusted two sources: the **Church** and **ancient writers** such as Aristotle, Ptolemy (the sky) and Galen (the body).

### What had weakened them
- **Humanists** found and compared ancient texts, and saw that the ancients disagreed with each other.
- The **Reformation** split the Church, so people had to ask how we know what is true.
- **Exploration** brought back plants, animals and peoples that no ancient book described.
- **Printing** let new ideas and data spread fast and in exact copies.

### Two movements, one line
| Movement | Its question |
|---|---|
| **Scientific Revolution** (1500s–1600s) | How does **nature** work? |
| **Enlightenment** (late 1600s–1700s) | Can the same method improve **society**? |

### Be careful with “revolution”
Change was slow, and it reached few people at first. Most villagers still explained events by God, spirits and luck. Many scientists were deeply religious. On the exam, a strong context paragraph mentions **both** change and continuity.`,
      blocks: [
        sort('Which old authority did it weaken?', ['The Church’s single voice', 'Ancient writers'],
          ['Sailors find lands that Ptolemy never mapped', 'Ancient writers', 'His geography was incomplete.'],
          ['Luther breaks with Rome', 'The Church’s single voice', 'There were now rival Christian truths.'],
          ['A doctor cuts open a body and finds that Galen was wrong', 'Ancient writers', 'Galen had been the authority on the body.'],
          ['New plants arrive that Aristotle never described', 'Ancient writers', 'Books could no longer hold all knowledge.'],
          ['Pamphlets let people read about religious quarrels', 'The Church’s single voice', 'Printing carried the debate to readers.']),
      ],
      precheck: ask('How is the Enlightenment connected with the Scientific Revolution?',
        ['It applied the same trust in reason to society and government', 'Thinkers wanted laws of society like the laws of nature.'],
        ['It rejected science', 'It admired science, above all Newton.'],
        ['It came first', 'The Scientific Revolution began earlier.'],
        ['There is no connection', 'The connection is the main idea of this unit.']),
      checkpoints: [
        ask('Which development best explains why new scientific data spread quickly across Europe?',
          ['The printing press', 'It made exact copies of text, tables and pictures.'],
          ['The end of all religious conflict', 'Religious conflict continued.'],
          ['A single European government', 'Europe was divided into many states.'],
          ['Universal schooling', 'Most Europeans still couldn’t read in 1600.']),
        ask('Which statement about ordinary Europeans in the 1600s is most accurate?',
          ['Many still believed that spiritual forces ruled the world', 'New science changed the elite first.'],
          ['Most had read Newton', 'His great work was in Latin and full of mathematics.'],
          ['Most had left Christianity', 'Christianity stayed central to daily life.'],
          ['They had stopped using astrology', 'Astrology stayed popular.']),
      ],
      revisit:
        'Old authorities: the Church, Aristotle, Ptolemy, Galen. Humanism, Reformation, exploration and printing weakened them. Science asked about nature, and the Enlightenment asked about society. Change was slow and uneven.',
    },
    {
      id: '4.2a',
      ced: 'KC-1.1.IV.A',
      title: 'A New Sky: Copernicus to Newton',
      minutes: 9,
      summary:
        'Copernicus put the Sun in the center, Galileo found evidence with a telescope, and Newton explained the motion with one law. Ancient authority lost to observation and mathematics.',
      body: String.raw`### The old picture
In the **geocentric** system of **Ptolemy** and Aristotle, the Earth stands still in the center. It fit common sense, and it fit certain passages of the Bible.

### Four people to know
- **Nicolaus Copernicus** (1543) proposed a **heliocentric** system: the Earth and the planets go around the Sun. He had better mathematics but little proof.
- **Johannes Kepler** (1609) used careful data to show that planets move in **ellipses**, not circles.
- **Galileo Galilei** (1610) turned a **telescope** to the sky. He saw mountains on the Moon, four moons around Jupiter and the phases of Venus.
- **Isaac Newton** (1687) showed in the *Principia* that one force, **gravity**, moves both a falling apple and the Moon. The universe follows laws that people can discover.

### Test the systems yourself
Move Venus along its circle in the simulation. In both systems it stands in the **same place** in the sky, so the naked eye can’t decide between them. A telescope can.

**Limit of the evidence:** the phases of Venus proved Ptolemy wrong. They didn’t prove Copernicus right. **Tycho Brahe** had a third system, in which the planets go around the Sun and the Sun goes around the Earth. It fits the phases too.

### Galileo and the Church
In 1633 the Inquisition tried Galileo. He had to say that the Earth doesn’t move, and he spent the rest of his life under house arrest. The issue was not only astronomy. It was **who has the authority to say what is true.**`,
      blocks: [
        sim('venus-lab'),
        timeline('From one center to another', [
          [1543, 'Copernicus publishes his Sun-centered system'],
          [1609, 'Kepler describes orbits as ellipses'],
          [1610, 'Galileo publishes what he saw through a telescope'],
          [1633, 'The Inquisition tries Galileo'],
          [1687, 'Newton publishes the Principia'],
        ]),
      ],
      precheck: ask('What does “heliocentric” mean?',
        ['The Sun is in the center', 'Helios is the Greek word for sun.'],
        ['The Earth is in the center', 'That is geocentric.'],
        ['The Moon is in the center', 'No major system put the Moon there.'],
        ['The universe has no order', 'All of these systems describe an order.']),
      checkpoints: [
        ask('Why did the phases of Venus hurt Ptolemy’s system?',
          ['In his system Venus could never look nearly full', 'Venus always stayed between the Earth and the Sun.'],
          ['In his system Venus didn’t exist', 'Ptolemy knew Venus well.'],
          ['They showed that Venus is a star', 'Phases show that it shines by reflected sunlight.'],
          ['They showed that Venus goes around Jupiter', 'Galileo saw four other bodies around Jupiter.']),
        ask('What was Newton’s most important step beyond Copernicus and Galileo?',
          ['One mathematical law explained motion on Earth and in the sky', 'Gravity joined the two.'],
          ['He invented the telescope', 'It was invented in the Netherlands around 1608.'],
          ['He proved that the Earth is flat', 'Educated people already knew that it is round.'],
          ['He put the Earth back in the center', 'His laws supported the Sun-centered system.']),
      ],
      revisit:
        'Ptolemy: geocentric. Copernicus 1543: heliocentric. Kepler: ellipses. Galileo: telescope, trial in 1633. Newton 1687: universal gravity. The phases of Venus ruled out Ptolemy but fit both Copernicus and Tycho.',
    },
    {
      id: '4.2b',
      ced: 'KC-1.1.IV.B–D',
      title: 'The Body, the Method and Old Beliefs',
      minutes: 7,
      summary:
        'Doctors studied real bodies and corrected Galen. Bacon and Descartes explained how to reach reliable knowledge. Alchemy and astrology stayed alive beside the new science.',
      body: String.raw`### Medicine
For more than a thousand years, doctors had followed **Galen**, who taught that health is a balance of four fluids, or **humors**: blood, phlegm, yellow bile and black bile.

- **Paracelsus** rejected the humors and treated diseases with chemicals.
- **Andreas Vesalius** (1543) cut open human bodies and drew what he saw. He corrected many of Galen’s errors.
- **William Harvey** (1628) showed that the heart is a pump and that the same blood **circulates** through the body. The body is **one connected system**.

### Two roads to truth
| Thinker | Method | Direction |
|---|---|---|
| **Francis Bacon** | **Inductive** | Many observations → a general rule |
| **René Descartes** | **Deductive** | A certain principle → conclusions |

Bacon wanted experiments. Descartes doubted everything until he found something certain: he was thinking, so he existed. Together, experiment and mathematics became the **scientific method**.

### What didn’t change
- **Alchemy** tried to turn cheap metal into gold. **Astrology** read the future in the stars. Kepler cast horoscopes, and Newton wrote a great deal about alchemy.
- These ideas fit with science in one way: they also assumed that nature follows a **hidden order that people can learn**.
- Most people still believed in spirits, miracles and magic.

**Exam tip.** “Newton the scientist studied alchemy” is excellent evidence for a **continuity** or complexity argument.`,
      blocks: [
        sort('Inductive or deductive?', ['Inductive', 'Deductive'],
          ['Record 500 patients, then state a rule about the disease', 'Inductive', 'Many cases lead to a general rule.'],
          ['Start from one certain truth and reason step by step', 'Deductive', 'This is how Descartes worked.'],
          ['Repeat an experiment many times and look for a pattern', 'Inductive', 'Bacon asked for this.'],
          ['Prove a statement in geometry from basic rules', 'Deductive', 'Conclusions follow from principles.']),
        sort('New science or older belief?', ['New science', 'Older belief'],
          ['The heart pumps blood in a circle', 'New science', 'Harvey, 1628.'],
          ['Illness comes from too much of one humor', 'Older belief', 'This was Galen’s theory.'],
          ['The position of the planets shapes your future', 'Older belief', 'This is astrology.'],
          ['Drawings based on cutting open real bodies', 'New science', 'Vesalius, 1543.']),
      ],
      precheck: ask('What did William Harvey discover?',
        ['Blood circulates, pumped by the heart', 'He showed the body as one connected system.'],
        ['Planets move in ellipses', 'That was Kepler.'],
        ['The four humors', 'The idea of humors is ancient.'],
        ['A vaccine for smallpox', 'Edward Jenner developed that in 1796.']),
      checkpoints: [
        ask('How did Harvey’s work challenge Galen?',
          ['It described the body as one system driven by a pump, not a balance of fluids', 'The same blood keeps moving in a circle.'],
          ['It proved that the four humors exist', 'It weakened that theory.'],
          ['It said that doctors shouldn’t study bodies', 'Harvey depended on dissection and experiment.'],
          ['It explained disease by the stars', 'That was astrology.']),
        ask('Why could a scientist such as Newton also study alchemy?',
          ['Both assumed that nature has an order that can be learned', 'The line between them wasn’t clear yet.'],
          ['Alchemy was required by law', 'No law required it.'],
          ['He wanted to make fun of it', 'He studied it seriously and mostly in private.'],
          ['Alchemy had already been proven', 'Nobody turned cheap metal into gold.']),
      ],
      revisit:
        'Galen: humors. Paracelsus: chemicals. Vesalius: dissection. Harvey: circulation. Bacon: inductive. Descartes: deductive. Alchemy and astrology continued, even among scientists such as Kepler and Newton.',
    },
    {
      id: '4.3a',
      ced: 'KC-2.3.I, KC-2.3.III.A',
      title: 'The Enlightenment: Rights and Government',
      minutes: 9,
      summary:
        'Philosophes asked where power should come from. Locke and Rousseau answered with natural rights and a social contract, and women writers asked why the promise left them out.',
      body: String.raw`### The basic claim
Thinkers known as **philosophes** believed that **reason** could uncover the laws of society and then improve it. They used **empiricism** (knowledge comes from experience) and **skepticism** (doubt every claim until there is evidence).

### Who argued what
- **John Locke:** people are born with **natural rights**. They form a government by agreement, a **social contract**, to protect those rights. If it fails, they may replace it. In the state of nature, he wrote, “no one ought to harm another in his life, health, liberty, or possessions.”
- **Montesquieu**, *The Spirit of the Laws* (1748): **separate the powers** to make, carry out and judge laws, so that no one can be a tyrant.
- **Voltaire:** attacked religious intolerance and censorship. He admired England but trusted an educated **king** more than the people.
- **Denis Diderot:** edited the **Encyclopédie**, which gathered all knowledge and quietly criticized Church and state.
- **Jean-Jacques Rousseau**, *The Social Contract* (1762): real authority comes from the **general will**, the common good of the whole people.
- **Cesare Beccaria**, *On Crimes and Punishments* (1764): end **torture**. Punishment should prevent crime, not take revenge.

### Compare Locke and Rousseau
| Locke | Rousseau |
|---|---|
| Protect the **individual** and property | Serve the **community** |
| Limited government | Direct rule by the people |

### Equality for whom?
Rousseau wrote that women should be educated to please men and kept out of politics.
- **Mary Wollstonecraft** answered in 1792: women seem weaker because they are denied education. “I do not wish them to have power over men; but over themselves.”
- The **Marquis de Condorcet** argued that women should have full political rights.`,
      blocks: [
        sort('Who would say it?', ['Locke', 'Montesquieu', 'Rousseau', 'Wollstonecraft'],
          ['Divide power among three branches', 'Montesquieu', 'He feared power in one pair of hands.'],
          ['Give girls the same education as boys', 'Wollstonecraft', 'Education makes people independent.'],
          ['Government exists to protect life, liberty and property', 'Locke', 'These are natural rights.'],
          ['Laws should express the general will', 'Rousseau', 'The people as a whole are sovereign.'],
          ['If the ruler breaks the contract, the people may replace him', 'Locke', 'This also defended the revolution of 1688.']),
      ],
      precheck: ask('What is a social contract?',
        ['The idea that government comes from the agreement of the people', 'It replaces divine right.'],
        ['A marriage agreement between two royal families', 'That is a dynastic marriage.'],
        ['A trade agreement between two empires', 'It is an idea about government.'],
        ['God’s promise to a king', 'That is closer to divine right.']),
      checkpoints: [
        ask('How did Locke’s theory threaten absolutism?',
          ['It said that rulers get power from the consent of the governed', 'A king could lose that consent.'],
          ['It said that kings answer only to God', 'That is divine right, which supports absolutism.'],
          ['It said that only nobles may vote', 'His argument was about natural rights and consent.'],
          ['It rejected all government', 'He wanted limited government.']),
        ask('What was Wollstonecraft’s main argument against Rousseau?',
          ['Women lack education, not reason', 'With equal education they could be independent citizens.'],
          ['Women should rule over men', 'She wrote that she didn’t wish them to have power over men.'],
          ['Only noble women should study', 'She argued for women in general.'],
          ['Reason is useless', 'She used Enlightenment reason to make her case.']),
      ],
      revisit:
        'Locke: natural rights, consent. Montesquieu: separation of powers. Voltaire: tolerance. Diderot: Encyclopédie. Rousseau: general will. Beccaria: against torture. Wollstonecraft and Condorcet: rights for women.',
    },
    {
      id: '4.3b',
      ced: 'KC-2.3.II.A, KC-2.3.III.B, KC-2.3.IV',
      title: 'New Ideas about Money and God, and How They Spread',
      minutes: 8,
      summary:
        'Adam Smith and the physiocrats attacked mercantilism. Deists, skeptics and atheists questioned the churches. Salons, coffeehouses and lodges gave the new ideas an audience.',
      body: String.raw`### Economics: let trade be free
**Mercantilism** (Unit 3) said that a state should control trade to gain gold. New thinkers disagreed.
- The **physiocrats**, such as **François Quesnay** and **Turgot**, said that wealth comes from **land**, and that the state should leave farming and trade alone.
- **Adam Smith**, *The Wealth of Nations* (1776), said that wealth comes from **labor** and **free markets**. People who follow their own interest also serve others: “It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.”

### Religion: from public duty to private belief
| View | Idea |
|---|---|
| **Deism** (Voltaire) | God made the world like a clock and doesn’t interfere |
| **Skepticism** (David Hume) | We can’t prove religious claims |
| **Atheism** (Baron d’Holbach) | There is no God, only matter |

Religion came to be seen more as a **private** matter. This supported **toleration**.

**It wasn’t all doubt.** In Germany, **Pietism** revived a warm, personal faith based on prayer and Bible reading. It also made religion more private, but for the opposite reason.

### Where people met ideas
- **Salons:** discussions in private homes in Paris, often led by women such as Madame Geoffrin. The hostess chose the guests and guided the talk.
- **Coffeehouses:** open to men who could pay for a cup, full of newspapers.
- **Academies, lending libraries and Masonic lodges** brought together people of different ranks.

These places created a **public** that could judge its rulers.`,
      blocks: [
        sort('Mercantilist or free market?', ['Mercantilist', 'Free market'],
          ['Put high taxes on foreign goods', 'Mercantilist', 'The state protects its gold.'],
          ['Let prices follow supply and demand', 'Free market', 'Smith trusted markets.'],
          ['A colony may trade only with its mother country', 'Mercantilist', 'Colonies serve the state.'],
          ['Each person’s own interest helps to feed the city', 'Free market', 'This is the point about the butcher and the baker.'],
          ['Count a nation’s wealth in gold and silver', 'Mercantilist', 'Smith counted what labor produces.']),
        sort('Which view of religion?', ['Deism', 'Atheism', 'Pietism'],
          ['God built the universe and then left it to run', 'Deism', 'The image is a clockmaker.'],
          ['Faith is a warm feeling, found in prayer', 'Pietism', 'It was a religious revival.'],
          ['Only matter exists', 'Atheism', 'D’Holbach argued this.'],
          ['Nature shows a maker, but miracles don’t happen', 'Deism', 'Reason replaces revelation.']),
      ],
      precheck: ask('Which policy did Adam Smith argue against?',
        ['Mercantilism', 'He wanted trade with fewer controls.'],
        ['Free trade', 'He supported it.'],
        ['The division of labor', 'He praised it.'],
        ['Competition', 'He thought that competition helps buyers.']),
      checkpoints: [
        ask('Why were salons important to the Enlightenment?',
          ['They spread ideas and gave some women a role in intellectual life', 'Hostesses guided discussion among writers and nobles.'],
          ['They were schools for the poor', 'Guests were mostly educated and wealthy.'],
          ['They were run by the king’s ministers', 'They were private.'],
          ['They banned discussion of politics', 'Politics, religion and books were all discussed.']),
        ask('How did Pietism differ from deism?',
          ['It deepened personal faith instead of reducing religion to reason', 'It was a revival based on feeling.'],
          ['It said that God doesn’t exist', 'That is atheism.'],
          ['It was a theory about trade', 'It was a religious movement.'],
          ['It supported the four humors', 'That was an old medical theory.']),
      ],
      revisit:
        'Physiocrats: land. Smith 1776: labor, free markets, self-interest. Deism: clockmaker God. Hume: skeptic. D’Holbach: atheist. Pietism: personal faith. Salons, coffeehouses, lodges and libraries built a public.',
    },
    {
      id: '4.4a',
      ced: 'KC-2.4.I',
      title: 'Food, Disease and a Growing Population',
      minutes: 8,
      summary:
        'In the 1600s bad harvests still killed. In the 1700s better farming, better transport, the end of plague and inoculation let Europe’s population grow steadily.',
      body: String.raw`### The 1600s: life at the edge
Farms were small and produced little. Roads were bad, so food couldn’t reach a hungry region. The weather was often cold and wet. When a harvest failed, there was **famine**, and deaths rose above births.

### The 1700s: the balance shifts
**1. More food: the Agricultural Revolution**
- **Crop rotation** with clover and turnips fed the soil and the animals, so fields no longer had to rest every third year.
- **Enclosure** joined small strips into large fenced farms. Output rose, but many poor families lost their use of common land.
- New crops from the Americas, above all the **potato**, gave more food per acre.
- Better roads and **canals** moved food to where it was needed.

**2. Fewer epidemics**
- **Plague** disappeared as a major killer. The last great outbreak in western Europe struck Marseille in 1720.
- **Lady Mary Wortley Montagu** saw **inoculation** against smallpox in the Ottoman Empire and had her own children treated. A small dose from a sick person usually caused a mild case.

${steps({
        title: 'Boston, 1721: did inoculation work?',
        steps: [
          { title: 'People who caught smallpox naturally', body: '844 of 5,759 died. That is about $844 \\div 5759 = 0.147$, or 15 in 100.' },
          { title: 'People who were inoculated', body: '6 of 282 died. That is about $6 \\div 282 = 0.021$, or 2 in 100.' },
          { title: 'Compare', body: 'Inoculation was not safe, but the risk of death was about seven times lower.' },
        ],
        answer: 'Counting deaths was itself a new, scientific way to settle an argument.',
      })}

### The result
Without Russia, Europe grew from about **125 million** people in 1750 to about **152 million** in 1800. That is roughly 20% in 50 years.

**Don’t mix them up:** inoculation used real smallpox. **Vaccination**, which used the milder cowpox, came with Edward Jenner in 1796.`,
      blocks: [
        sort('What did it change?', ['More food', 'Less disease'],
          ['Clover and turnips in the crop rotation', 'More food', 'No field had to rest.'],
          ['Inoculation against smallpox', 'Less disease', 'It cut the risk of death.'],
          ['Potatoes from the Americas', 'More food', 'They gave more food per acre.'],
          ['Plague fades after 1720 in western Europe', 'Less disease', 'A major killer was gone.'],
          ['Canals carry grain to hungry regions', 'More food', 'A local bad harvest no longer meant famine.']),
      ],
      precheck: ask('Why did population grow steadily in the 1700s?',
        ['Food supply improved and fewer people died in epidemics', 'Deaths fell, so births stayed ahead.'],
        ['Everyone moved to the Americas', 'Emigration makes a population smaller.'],
        ['People married at 14', 'In western Europe people married late.'],
        ['Modern hospitals cured most diseases', 'Medicine could still cure very little.']),
      checkpoints: [
        ask('Which group was most likely to be hurt by enclosure?',
          ['Poor villagers who used common land', 'They lost grazing and firewood.'],
          ['Large landowners', 'They gained the most.'],
          ['Grain merchants', 'They had more to sell.'],
          ['City bakers', 'More grain helped them.']),
        ask('Why were famines so common in the 1600s?',
          ['Low output, poor transport and bad weather', 'One bad harvest could empty a region.'],
          ['Too many potatoes', 'Potatoes were not yet widespread.'],
          ['Free trade in grain', 'Trade was limited and slow.'],
          ['Farmers had moved to factories', 'Factories came much later.']),
      ],
      revisit:
        '1600s: small farms, bad roads, cold weather, famine. 1700s: crop rotation, enclosure, potatoes, canals. Plague fades, inoculation (Montagu). Population about 125 to 152 million, 1750–1800, without Russia.',
    },
    {
      id: '4.4b',
      ced: 'KC-2.4.III–IV',
      title: 'Families and Cities',
      minutes: 7,
      summary:
        'Late marriage kept families from growing too fast. Fewer babies died, so parents gave children more attention. Rural workers moved to crowded cities, where poverty became a public problem.',
      body: String.raw`### The European marriage pattern
In western Europe people married **late**, often in their middle twenties, and many never married. A couple waited until it could support a household. Late marriage meant **fewer births**. In some areas couples also used **birth control**.

At the same time, births **outside marriage** rose in the 1700s. Young people moved away from the villages where family and priest had pushed couples to marry.

### A new idea of childhood
As **fewer babies and children died** and trade made some families richer, parents spent more on their children.
- **Rousseau’s *Émile*** (1762) said that children aren’t small adults. They should learn from nature and experience.
- Rich families had **portraits** painted with children at play, and bought toys and books for them.

This began with families who had money. Poor children still worked.

### To the city
The Agricultural Revolution grew **more food with fewer workers**. People without land went to the cities. London grew from more than half a million people in 1700 to nearly a million in 1800.

| Cities offered | Cities also brought |
|---|---|
| Work and wages | Crowding and dirty water |
| Freedom from the village | Loss of old community ties |
| Shops and theaters | Poverty, crime, prostitution |

City governments couldn’t keep up. Officials began to see poverty as a **social problem**, and to **police** people they feared: beggars, thieves and prostitutes. In London the novelist Henry Fielding, who was also a judge, set up the **Bow Street Runners** in 1749, an early police force.`,
      blocks: [
        sort('Cause or effect of moving to the city?', ['Cause', 'Effect'],
          ['Farms need fewer workers', 'Cause', 'The Agricultural Revolution freed labor.'],
          ['Village customs lose their hold', 'Effect', 'Neighbors no longer watch and help in the same way.'],
          ['Common land is fenced off', 'Cause', 'Poor families lost a way to live.'],
          ['Governments start to police the poor', 'Effect', 'Crowded poverty frightened officials.'],
          ['Water becomes dirty and unsafe', 'Effect', 'Cities grew faster than their services.']),
      ],
      precheck: ask('How did the European marriage pattern limit population growth?',
        ['People married late, so they had fewer children', 'Many also never married.'],
        ['Large families paid a special tax', 'No such general tax existed.'],
        ['Marriage was forbidden in cities', 'It was not.'],
        ['Women married at about 15', 'That would raise the number of births.']),
      checkpoints: [
        ask('Why did wealthier parents invest more in children during the 1700s?',
          ['More children survived, and trade had made these families richer', 'Attitudes and money changed together.'],
          ['The law required toys', 'No law did.'],
          ['Children had become the main wage earners in rich families', 'Poor children worked, and rich children didn’t.'],
          ['Rousseau told parents to treat them as adults', 'He argued the opposite.']),
        ask('How did the Agricultural Revolution help cities to grow?',
          ['It produced more food with fewer workers', 'Cities got both food and people.'],
          ['It moved farms into cities', 'Farms stayed in the countryside.'],
          ['It ended enclosure', 'Enclosure was part of it.'],
          ['It made villages rich, so nobody left', 'Many villagers had to leave.']),
      ],
      revisit:
        'European marriage pattern: late marriage, fewer births. More births outside marriage. Childhood: Émile, portraits, toys. Migration to cities: jobs, crowding, weaker community. Poverty and crime lead to policing.',
    },
    {
      id: '4.5a',
      ced: 'KC-2.3.II.B–C, KC-2.3.V.A–B',
      title: 'Print, Art and Public Opinion',
      minutes: 8,
      summary:
        'More people could read, and censors couldn’t stop the flood of print. Art moved from the glory of God and kings to private life, commercial society and civic virtue.',
      body: String.raw`### Print creates a public
**Newspapers, periodicals, pamphlets and books** multiplied. States **censored** them, but printers worked abroad, used false names and smuggled their books. The **Encyclopédie** was banned for a time and still sold thousands of sets.

When many people read and argue about the same news, a new force appears: **public opinion**. Rulers had to pay attention to it.

Travel books, natural history and novels also showed readers **peoples outside Europe**. Some used the comparison to question Europe. In Montesquieu’s *Persian Letters* (1721), two Persian visitors find France very strange. Many other writers used it to claim that Europeans were superior.

### Art changes its subject
| Style | Serves | Examples |
|---|---|---|
| **Baroque** (to about 1750) | Church and monarchs | Bernini, Velázquez, Handel, Bach |
| **Dutch painting** | Merchants and homes | Rembrandt, Vermeer |
| **Neoclassical** | Citizens and virtue | David, the Pantheon in Paris |

- **Baroque** art moves the emotions with drama and size, so it was good for **faith** and **royal power**.
- **Neoclassicism** uses the calm forms of Greece and Rome to praise **duty and citizenship**, which are Enlightenment ideals.

### The novel
**Novels** were about ordinary people with private feelings.
- **Daniel Defoe**, *Robinson Crusoe*: a practical man who trusts his own work.
- **Samuel Richardson**, *Pamela*: a servant tells her story in letters.
- **Goethe**, *The Sorrows of Young Werther*: a young man is overcome by love. It points toward **Romanticism** (Unit 5).
- **Jane Austen**: money, marriage and good judgment.`,
      blocks: [
        sort('Baroque, Dutch or Neoclassical?', ['Baroque', 'Dutch', 'Neoclassical'],
          ['A quiet room where a woman pours milk', 'Dutch', 'Vermeer painted private life.'],
          ['Roman heroes swear an oath to the state', 'Neoclassical', 'David praised civic duty.'],
          ['A huge church square that sweeps up the crowd', 'Baroque', 'Bernini designed it for Rome.'],
          ['Grand music for a king’s coronation', 'Baroque', 'Handel wrote such works.'],
          ['A building with a Greek temple front and a dome, in Paris', 'Neoclassical', 'This is the Pantheon.']),
      ],
      precheck: ask('What is public opinion?',
        ['The shared views of people who read and debate, outside the government', 'Print made it possible.'],
        ['The official view of the king', 'That is the state’s view.'],
        ['A vote in parliament', 'Most people couldn’t vote.'],
        ['A law against printing', 'That is censorship.']),
      checkpoints: [
        ask('Which change in the arts best reflects the rise of commercial society?',
          ['Paintings of merchants’ homes and novels about ordinary people', 'The buyers were middle-class.'],
          ['More paintings of kings as gods', 'That reflects royal power.'],
          ['The end of all music', 'Music found new public audiences.'],
          ['A ban on portraits', 'Portraits were popular.']),
        ask('How did writing about distant peoples sometimes challenge European society?',
          ['It let authors criticize Europe through an outsider’s eyes', 'Persian Letters does this.'],
          ['It proved that Europeans had no customs', 'It made readers notice their customs.'],
          ['It was always kind to other peoples', 'Much of it claimed European superiority.'],
          ['It ended colonial trade', 'Colonial trade kept growing.']),
      ],
      revisit:
        'Print grows despite censorship, and public opinion appears. Baroque to about 1750: faith and kings. Dutch art and novels: private, middle-class life. Neoclassicism: civic virtue. Persian Letters: an outsider’s view.',
    },
    {
      id: '4.5b',
      ced: 'KC-2.3.V, KC-2.4.II',
      title: 'The Consumer Revolution and Private Life',
      minutes: 6,
      summary:
        'Ordinary buyers could now afford cotton, china and mirrors. Homes gained private rooms, and cities gained coffeehouses and theaters. Much of this comfort depended on empire and slavery.',
      body: String.raw`### Buying more than you need
In the 1700s, many more families bought goods for comfort and style. Historians call this the **consumer revolution**. It happened **before** factories were common.

**For the home**
- **Porcelain** dishes, first from China and later from European makers
- **Cotton and linen** for clothes, sheets and curtains
- **Mirrors** and **prints** for the walls

**For free time**
- **Coffeehouses, taverns, theaters and opera houses**

### A new wish for privacy
Older houses had rooms that opened into each other, so everyone passed through. New houses had **hallways** and rooms with one purpose. A wealthy woman might have a **boudoir**, a small room of her own. **Novels**, read alone and in silence, encouraged people to think about their own feelings.

### Who paid for it?
Sugar, coffee, tobacco and cotton came to Europe through colonial trade. Much of it was grown by **enslaved Africans** in the Americas (Unit 3). A cup of sweet coffee in Paris joins this topic to the Atlantic economy.

### How far did it reach?
It was strongest in **Britain, the Dutch Republic and northern France**, and among the middle class. Many peasants in eastern Europe bought almost nothing new. **Limits like these make an argument stronger.**`,
      blocks: [
        sort('Private comfort or public leisure?', ['Private comfort', 'Public leisure'],
          ['A boudoir with a door that closes', 'Private comfort', 'It is a room of one’s own.'],
          ['An evening at the opera house', 'Public leisure', 'Anyone who bought a ticket could go.'],
          ['Porcelain cups in a merchant’s home', 'Private comfort', 'It was a sign of taste.'],
          ['Newspapers and debate over coffee', 'Public leisure', 'Coffeehouses were open to paying men.'],
          ['A novel read alone', 'Private comfort', 'Silent reading encouraged private feeling.']),
      ],
      precheck: ask('What was the consumer revolution?',
        ['More families bought goods for comfort and style', 'Demand grew across the middle class.'],
        ['A revolt by hungry shoppers', 'It was a change in buying habits.'],
        ['The first factories', 'It began before factories were common.'],
        ['A ban on foreign goods', 'Foreign goods were at its center.']),
      checkpoints: [
        ask('Which evidence best links the consumer revolution with the Atlantic economy?',
          ['Sugar grown by enslaved Africans was sold in European coffeehouses', 'Comfort in Europe depended on forced labor.'],
          ['Peasants baked their own bread', 'This is local production.'],
          ['Nobles paid no taxes', 'This is about privilege.'],
          ['Newton published the Principia', 'This is science.']),
        ask('What does the boudoir show about the 1700s?',
          ['A new concern for privacy in the home', 'Rooms came to have one purpose and one owner.'],
          ['The power of the Catholic Church', 'It isn’t a religious space.'],
          ['The end of family life', 'Family life became more valued.'],
          ['Equal wealth for all', 'Only the wealthy had one.']),
      ],
      revisit:
        'Consumer revolution: porcelain, cotton, mirrors, prints. Privacy: hallways, boudoir, novels. Leisure: coffeehouses, theaters, opera. It depended on colonial trade and slavery, and it was strongest in northwest Europe.',
    },
    {
      id: '4.6a',
      ced: 'KC-2.1.I.C, KC-2.3.IV.C',
      title: 'Enlightened Absolutism and Toleration',
      minutes: 7,
      summary:
        'Some monarchs in central and eastern Europe used Enlightenment ideas to make their states stronger. They reformed law, schools and religion, but they didn’t share power.',
      body: String.raw`### An odd pair of words
**Enlightened absolutism** means that a ruler keeps **all the power** but uses **reason** to govern. The motto could be: everything for the people, nothing by the people.

### The rulers
**Frederick II (“the Great”) of Prussia**, 1740–1786
- He called himself the **first servant of the state** and invited Voltaire to his court.
- He ended most torture, allowed religious toleration and improved farming.
- He kept **serfdom** on noble land, because his army needed the nobles as officers.

**Joseph II of Austria**, 1780–1790
- The most radical. He granted **toleration** to Protestants and Orthodox Christians in 1781, eased restrictions on **Jews**, abolished personal **serfdom** and closed many monasteries.
- He forced change too fast. Nobles and peasants resisted, and much of it was **reversed**.

**Catherine the Great of Russia** (Unit 3) wrote to philosophes and planned a new law code, but serfdom grew under her rule.

### Was it real?
| Enlightened | Absolutist |
|---|---|
| Toleration, fairer laws | No elected assembly |
| Schools, better farming | Reforms ordered from above |
| Less torture | Serfdom mostly stayed |

Reform also made states **stronger**: more taxpayers, better officials and loyal minorities.

### Toleration by 1800
Most governments in western and central Europe tolerated **Christian minorities**. Some gave **Jews civil equality**, as France did in 1790–1791. Toleration wasn’t the same as equality everywhere, and it could be taken back.`,
      blocks: [
        sort('Frederick II or Joseph II?', ['Frederick II of Prussia', 'Joseph II of Austria'],
          ['Abolished personal serfdom', 'Joseph II of Austria', 'Much of his work was later undone.'],
          ['Called himself the first servant of the state', 'Frederick II of Prussia', 'The state came before the ruler.'],
          ['Closed many monasteries', 'Joseph II of Austria', 'He thought that they weren’t useful.'],
          ['Kept serfdom to please noble officers', 'Frederick II of Prussia', 'The army came first.'],
          ['Hosted Voltaire at his court', 'Frederick II of Prussia', 'They later quarreled.']),
      ],
      precheck: ask('What did enlightened absolutists refuse to do?',
        ['Share political power', 'They reformed from above.'],
        ['Read philosophes', 'Many read them and wrote to them.'],
        ['Reform laws', 'They reformed many laws.'],
        ['Collect taxes', 'They wanted better taxation.']),
      checkpoints: [
        ask('Why did many of Joseph II’s reforms fail?',
          ['He imposed them quickly, against nobles, clergy and even peasants', 'He had little support.'],
          ['He had never heard of the Enlightenment', 'He was the most radical enlightened ruler.'],
          ['Parliament voted them down', 'Austria had no parliament of that kind.'],
          ['He refused all religious toleration', 'He granted it in 1781.']),
        ask('Which piece of evidence best shows the limits of Frederick II’s enlightenment?',
          ['He kept serfdom on noble estates', 'He needed the nobles for his army.'],
          ['He played the flute', 'It says nothing about his policies.'],
          ['He allowed several religions', 'This supports his enlightened image.'],
          ['He limited torture', 'This also supports it.']),
      ],
      revisit:
        'Enlightened absolutism: reform from above, no shared power. Frederick II: servant of the state, toleration, serfdom kept. Joseph II: toleration 1781, serfdom ended, reforms reversed. Toleration spread by 1800.',
    },
    {
      id: '4.6b',
      ced: 'KC-2.1.III.A',
      title: 'Prussia Rises, Austria Turns East',
      minutes: 7,
      summary:
        'The Peace of Westphalia left the Holy Roman Empire weak. Prussia used that space to become a great power, while the Habsburgs built an empire in the southeast.',
      body: String.raw`### An empty center
The **Peace of Westphalia** (1648) let hundreds of German princes run their own states. The **emperor** was a Habsburg, but he couldn’t rule Germany. The dream of one Christian Europe under pope and emperor was over.

Two states filled the gap in different ways.

### Prussia: an army with a state
- The **Hohenzollern** family ruled scattered lands with few resources. In 1701 Prussia became a kingdom.
- **Frederick William I**, “the Soldier King” (1713–1740), saved money, trained officials and doubled the army to about **80,000**.
- Nobles, called **Junkers**, gave the army its officers. In return they kept control over their peasants.
- **Frederick II** used that army at once. In 1740 he took the rich province of **Silesia** from Austria.

### Austria: an empire in the east
- The Habsburgs pushed the **Ottomans** back after the siege of Vienna in 1683 and gained **Hungary**.
- Their empire held many peoples and languages: Germans, Hungarians, Czechs, Croats and more.
- **Maria Theresa** (1740–1780) inherited it as a young woman and was attacked at once. She lost Silesia but **saved the state**: she taxed nobles, built a central administration and required elementary schooling in 1774.

### Two wars
| War | Result |
|---|---|
| **Austrian Succession**, 1740–1748 | Prussia keeps Silesia |
| **Seven Years’ War**, 1756–1763 | Prussia survives against Austria, France and Russia |

**Why it matters:** from now on, two powers competed to lead Germany. That rivalry lasted until 1866 (Unit 7).`,
      blocks: [
        sort('Prussia or Austria?', ['Prussia', 'Austria'],
          ['Gained Hungary from the Ottomans', 'Austria', 'It turned southeast.'],
          ['Junkers served as army officers', 'Prussia', 'Nobles and the army were tied together.'],
          ['Took Silesia in 1740', 'Prussia', 'Frederick II struck in his first year.'],
          ['Many peoples and languages in one empire', 'Austria', 'This became a problem in the 1800s.'],
          ['The Soldier King doubled the army', 'Prussia', 'This was Frederick William I.'],
          ['Its ruler required elementary schooling in 1774', 'Austria', 'Maria Theresa’s reform.']),
        timeline('The struggle for central Europe', [
          [1648, 'The Peace of Westphalia limits the emperor'],
          [1683, 'The Ottoman siege of Vienna fails'],
          [1701, 'Prussia becomes a kingdom'],
          [1740, 'Frederick II invades Silesia'],
          [1756, 'The Seven Years’ War begins in Europe'],
        ]),
      ],
      precheck: ask('How did the Peace of Westphalia help Prussia?',
        ['It weakened the emperor, so German princes could build their own power', 'Prussia had room to grow.'],
        ['It gave Silesia to Prussia', 'Prussia took Silesia in 1740.'],
        ['It united Germany under Prussia', 'Germany was united in 1871.'],
        ['It ended the Prussian army', 'The army grew later.']),
      checkpoints: [
        ask('Why did the Habsburgs shift their attention eastward?',
          ['They had lost real control in Germany and could gain land from the Ottomans', 'Hungary was the main prize.'],
          ['France gave them Poland', 'France did no such thing.'],
          ['They wanted to join Russia', 'Russia was a separate power.'],
          ['They had become Protestant', 'They stayed Catholic.']),
        ask('What did Maria Theresa’s reforms and Prussia’s army-building have in common?',
          ['Both made the central state stronger to survive war', 'Competition drove reform.'],
          ['Both ended monarchy', 'Both rulers stayed absolute.'],
          ['Both gave the vote to peasants', 'Neither did.'],
          ['Both reduced taxes on the poor to zero', 'Both states needed money.']),
      ],
      revisit:
        'Westphalia weakened the emperor. Prussia: Hohenzollerns, Junkers, army of about 80,000, Silesia 1740. Austria: Hungary, many peoples, Maria Theresa’s reforms. A long rivalry for Germany begins.',
    },
    {
      id: '4.7',
      ced: 'KC-1.1, KC-2.3, KC-2.4',
      title: 'Causation: Writing the Argument',
      minutes: 8,
      summary:
        'This topic is about causation. Practice linking science, Enlightenment and politics, and show both how far old authority was challenged and where it held on.',
      body: String.raw`### The chain
1. **Observation and mathematics** show that nature follows laws.
2. **Thinkers** look for laws of society and find natural rights, separate powers and free markets.
3. **Print, salons and coffeehouses** carry the ideas to a public.
4. **Rulers and reformers** act: toleration, legal reform and, later, revolution.

### Causation words that earn points
*led to, made it possible for, weakened, encouraged, was a condition for.* Avoid *then* and *after that*, which show order and not cause.

### Build a paragraph
${steps({
        title: 'Evaluate the extent to which the Scientific Revolution challenged traditional authority.',
        steps: [
          { title: 'Thesis', body: 'Although most Europeans kept their traditional beliefs, the Scientific Revolution seriously challenged authority because it replaced ancient texts with observation and gave thinkers a method to use against kings and churches.' },
          { title: 'Evidence', body: 'Galileo’s telescope showed phases of Venus that Ptolemy’s system couldn’t produce.' },
          { title: 'Explain', body: 'So an ancient authority accepted for over a thousand years was shown to be wrong by a tool that others could use and check.' },
          { title: 'Connect', body: 'Voltaire and Montesquieu admired this method and applied it to religion and government.' },
          { title: 'Complicate', body: 'But Newton studied alchemy, and the Church could still silence Galileo in 1633. The challenge was real, and it was slow.' },
        ],
        answer: 'The thesis makes a claim with a limit, and each piece of evidence is tied back to it.',
      })}

### Continuity that is easy to forget
- Most people were **peasants**, and their world was still religious.
- **Monarchy** was still the normal form of government.
- **Women** were still shut out of politics and most universities.`,
      blocks: [
        sort('Challenge or continuity?', ['Challenge to old authority', 'Continuity'],
          ['Locke says that power comes from consent', 'Challenge to old authority', 'It denies divine right.'],
          ['Peasants fear witches and read signs in the sky', 'Continuity', 'Spiritual explanations stayed common.'],
          ['Harvey corrects Galen', 'Challenge to old authority', 'Experiment beats the ancient text.'],
          ['Joseph II rules without an assembly', 'Continuity', 'He reformed, but he kept absolute power.'],
          ['Smith attacks mercantilism', 'Challenge to old authority', 'He questioned state control of trade.'],
          ['Rousseau wants women kept out of politics', 'Continuity', 'An old exclusion in a new theory.']),
      ],
      precheck: ask('Which sentence shows causation and not only order?',
        ['Newton’s success encouraged thinkers to look for laws of society', '“Encouraged” explains how one thing influenced another.'],
        ['Newton published, and then Montesquieu published', 'This gives only the order.'],
        ['Newton and Montesquieu were both famous', 'This is a comparison without a cause.'],
        ['Newton lived in England', 'This is a fact without a link.']),
      checkpoints: [
        ask('Which thesis is strongest for “Evaluate the extent to which the Enlightenment changed European politics by 1789”?',
          ['Enlightenment ideas led some rulers to reform law and religion, but few gave up any power, so change before 1789 was limited', 'It takes a position, gives reasons and sets a limit.'],
          ['The Enlightenment was very important', 'It is too general to argue.'],
          ['Many philosophes lived in the 1700s', 'This is a fact, not an argument.'],
          ['This essay will discuss the Enlightenment', 'This announces a topic and makes no claim.']),
        ask('Which evidence would best add complexity to an argument that science replaced superstition?',
          ['Newton spent years on alchemy', 'The same person held both kinds of belief.'],
          ['Newton described gravity', 'This supports the simple argument.'],
          ['Vesalius drew the human body', 'This also supports it.'],
          ['Kepler described ellipses', 'This supports it as well.']),
      ],
      revisit:
        'Chain: laws of nature, laws of society, a reading public, reform. Use causation words. Thesis: claim, reasons, limit. Complexity: Newton’s alchemy, Galileo’s trial, peasants, women shut out, monarchy still normal.',
    },
  ],
};

export default pack;
