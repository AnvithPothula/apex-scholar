/**
 * AP European History Unit 3: Absolutism and Constitutionalism — study pack.
 *
 * Written against the AP European History CED effective Fall 2026 (topics
 * 3.1–3.8, c. 1648–1815; KC-1.5, 2.1 and 2.2). Its illustrative examples
 * (Richelieu, the Fronde, the Catalan revolt, Czech identity; James I to the
 * Bill of Rights; insurance and the Bank of England; the Middle Passage; Louis
 * XIV's wars; intendants; Peter's reforms) are the evidence. Topics 3.2, 3.6
 * and 3.7 are split in two. The quotations from James I and the English Bill of
 * Rights are public domain. Army sizes are Geoffrey Parker's estimates. The
 * slave trade figures follow the SlaveVoyages database.
 *
 * One Apex simulation: coalition-lab (alliances against the strongest state).
 * The textbook map lists no intelligent textbook for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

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
  slug: 'ap-european-history/unit-3',
  subject: 'AP European History',
  unit: 'Unit 3: Absolutism and Constitutionalism',
  examWeight: '10–15% of the exam',
  intro:
    'After 1648, European states asked one question: who has the final say? In France and Russia the answer was the monarch. In England and the Dutch Republic it was ' +
    'an assembly of rich men. This unit follows both paths, along with the trade and the wars that paid for them or broke them.',
  sections: [
    {
      id: '3.1',
      ced: 'KC-1.5.I, KC-1.5.III',
      title: 'State Building: Who Has the Final Say?',
      minutes: 5,
      summary:
        'Sovereignty is the final power to make laws, tax and wage war. In the 1600s, monarchs tried to take it from nobles, towns and regions, and those groups fought back.',
      body: String.raw`### Sovereignty
For centuries, power was shared. Nobles, towns, churches and assemblies each had their own rights. In the 1600s, thinkers and rulers argued that a state needs **one** highest authority. That idea is **sovereignty**.

The question was who should hold it.

| Path | Who is sovereign | Examples |
|---|---|---|
| **Absolutism** | The monarch | France, Russia |
| **Constitutionalism** | The ruler shares power under law | England, Dutch Republic |

### Who resisted, and why
- **Nobles** wanted to keep their share in government.
- **Regions and language groups** wanted to keep their own laws and customs.

### Examples to know
- **Richelieu**, chief minister of **Louis XIII** of France, had nobles' castles pulled down and sent royal officials to the provinces.
- **The Fronde** (1648–1653) was a revolt of French judges and nobles against new taxes and royal power. The boy king **Louis XIV** had to flee Paris. He never forgot it.
- **The Catalan revolt** (from 1640) was a region of Spain fighting demands for money and troops from Madrid.
- **Bohemia:** Czech nobles threw royal officials from a window in Prague in 1618. The Habsburgs crushed them in 1620.
- **Ireland, Scotland and Brittany** kept their own Celtic languages and often resisted rule from London or Paris.`,
      blocks: [
        sort('Who is resisting the crown?', ['Nobles and elites', 'A region or language group'],
          ['French judges and princes lead the Fronde', 'Nobles and elites', 'They wanted to keep their share of power.'],
          ['Catalans rise against Madrid', 'A region or language group', 'They defended their own laws.'],
          ['Irish speakers resist rule from London', 'A region or language group', 'Language, religion and land were at stake.'],
          ['French lords protest the loss of their castles', 'Nobles and elites', 'Richelieu weakened their military power.']),
      ],
      precheck: ask('What does sovereignty mean?',
        ['The highest authority to rule within a state', 'The sovereign makes laws, taxes and wages war.'],
        ['The right of every person to vote', 'That idea comes much later.'],
        ['The wealth a state earns from trade', 'That is closer to mercantilism.'],
        ['The land owned by the Church', 'Sovereignty is about political power.']),
      checkpoints: [
        ask('How did the Fronde affect Louis XIV’s later rule?',
          ['It made him determined to control the nobility', 'He had been forced out of Paris as a child.'],
          ['It convinced him to share power with judges', 'He did the opposite.'],
          ['It led him to become a Protestant', 'He later outlawed French Protestantism.'],
          ['It ended the French monarchy', 'The crown won.']),
        ask('What did the Catalan revolt and the Bohemian revolt have in common?',
          ['A region defended its own rights against a Habsburg ruler', 'Both resisted control from the center.'],
          ['Both created lasting independent states', 'Neither did.'],
          ['Both were led by Louis XIV', 'Neither was. He wasn’t born until 1638.'],
          ['Both began over trade in sugar', 'They were about local rights, taxes and religion.']),
      ],
      revisit:
        'Sovereignty = the final say. Absolutism: the monarch. Constitutionalism: shared under law. Resistance came from nobles (the Fronde) and regions (Catalonia, Bohemia, Ireland).',
    },
    {
      id: '3.2a',
      ced: 'KC-1.5.III.A',
      title: 'The English Civil War',
      minutes: 7,
      summary:
        'English kings needed Parliament’s consent to tax, but claimed to answer only to God. Fights over money and religion led to war, the execution of a king and military rule.',
      body: String.raw`### The problem
In England, the king could not raise new taxes without **Parliament**, which was led by nobles and rich landowners called the **gentry**.

**James I** (ruled 1603–1625) believed in the **divine right of kings**. In 1610 he told Parliament:

> The state of monarchy is the supremest thing upon earth.

### Charles I makes it worse
- Parliament made him accept the **Petition of Right** (1628): no taxes without its consent, and no jail without cause.
- He then ruled for **eleven years** without calling Parliament and raised money in other ways, such as **ship money**.
- **Puritans** feared that he was making the Church of England too Catholic.
- When he forced a new prayer book on Scotland, the Scots rebelled. He needed money for an army, so in 1640 he had to call Parliament back.

### War and its results
| | Royalists | Parliament |
|---|---|---|
| **Who** | Many nobles, the north and west | Many gentry, merchants, Puritans, London |
| **Goal** | The king's authority | A stronger Parliament, a reformed church |

Parliament won, thanks to the **New Model Army** and **Oliver Cromwell**. In **1649** Charles I was tried and beheaded. This shocked Europe.

Cromwell ruled as Lord Protector, with the army behind him. He closed Parliament when it opposed him and used great violence in **Ireland**. After his death, people were tired of military rule. In **1660** Parliament invited Charles II back. This is the **Restoration**.`,
      blocks: [
        timeline('Put the English Civil War in order', [
          [1628, 'Petition of Right'],
          [1629, 'Charles I begins to rule without Parliament'],
          [1642, 'Civil war breaks out'],
          [1649, 'Charles I is executed'],
          [1653, 'Cromwell becomes Lord Protector'],
          [1660, 'The monarchy is restored'],
        ]),
      ],
      precheck: ask('Why did English kings need Parliament?',
        ['It had to agree to new taxes', 'This gave Parliament power over the king.'],
        ['It chose the pope', 'It had no role in that.'],
        ['It owned all the land', 'Many people owned land.'],
        ['It wrote the Bible in English', 'That was the work of scholars.']),
      checkpoints: [
        ask('Which event forced Charles I to call Parliament in 1640?',
          ['A rebellion in Scotland that he couldn’t afford to fight', 'He needed tax money for an army.'],
          ['The death of Oliver Cromwell', 'Cromwell died in 1658.'],
          ['A French invasion', 'France didn’t invade.'],
          ['The founding of the Bank of England', 'That came in 1694.']),
        ask('Why is it hard to call Cromwell a champion of representative government?',
          ['He ruled with the army and closed Parliament when it opposed him', 'He fought for Parliament and then set it aside.'],
          ['He fought for Charles I', 'He led Parliament’s army.'],
          ['He made himself king', 'He refused the crown.'],
          ['He gave the vote to all men', 'He did not.']),
      ],
      revisit:
        'Money and religion: James I’s divine right, Charles I’s rule without Parliament, Scots revolt, war in 1642, king executed in 1649, Cromwell’s army rule, Restoration in 1660.',
    },
    {
      id: '3.2b',
      ced: 'KC-2.1.II.A',
      title: 'The Glorious Revolution',
      minutes: 5,
      summary:
        'In 1688, Parliament replaced a Catholic king with William and Mary. The Bill of Rights put Parliament above the crown and protected the property of the wealthy.',
      body: String.raw`### What happened
**James II** (ruled 1685–1688) was openly Catholic, gave offices to Catholics and set aside laws on his own authority. When he had a son, Protestants feared a line of Catholic kings.

Leading members of Parliament invited **William of Orange**, the Dutch leader, and his wife **Mary**, James's Protestant daughter. James fled. There was little fighting in England, so its supporters called it the **Glorious Revolution**. In Ireland and Scotland there was war.

### The Bill of Rights (1689)
William and Mary accepted limits before they were crowned. The bill says that

> levying money for or to the use of the crown by pretence of prerogative, without grant of Parliament ... is illegal.

It also ruled out:
- setting aside laws without Parliament
- keeping an army in peacetime without Parliament's consent
- punishing members for what they say in Parliament

### What it meant
- **Parliamentary sovereignty:** the king rules, but **under** laws made by Parliament.
- It protected the **gentry and aristocracy** from absolutism. Most people still couldn't vote, so this was **not democracy**.
- Lenders trusted a government controlled by Parliament. That made it cheaper for England to borrow for its wars.
- **John Locke** defended the idea that rulers who break their trust can be replaced. You'll meet him in Unit 4.`,
      blocks: [
        sort('Before or after the Bill of Rights?', ['James II could try it', 'Illegal after 1689'],
          ['Taxing without Parliament’s consent', 'Illegal after 1689', 'The bill says this plainly.'],
          ['Setting aside a law by royal order', 'Illegal after 1689', 'James II had done it to help Catholics.'],
          ['Choosing his own ministers', 'James II could try it', 'William kept this power as well.'],
          ['Keeping a peacetime army without asking Parliament', 'Illegal after 1689', 'Parliament now controlled the army.'],
          ['Being king as a Catholic', 'James II could try it', 'After 1689, Catholics were barred from the throne.']),
      ],
      precheck: ask('Why did Parliament’s leaders turn against James II?',
        ['He favored Catholics and set aside laws', 'His new son might have continued both.'],
        ['He wanted to make England a republic', 'He wanted a strong monarchy.'],
        ['He refused to have an army', 'He built up his army.'],
        ['He was too young to rule', 'He was in his fifties.']),
      checkpoints: [
        ask('Who gained most from the Glorious Revolution?',
          ['Landowners and nobles in Parliament', 'It protected their rights and property from the crown.'],
          ['Irish Catholics', 'They lost land and rights.'],
          ['Poor farm workers', 'They still had no vote.'],
          ['The French king', 'England became his strong enemy.']),
        ask('How did the settlement of 1689 strengthen the English state?',
          ['Lenders trusted Parliament to repay, so the government could borrow more', 'Limits on the king made the state richer.'],
          ['It gave the king power to tax freely', 'It did the opposite.'],
          ['It ended all wars with France', 'England fought France many times after this.'],
          ['It gave every adult the vote', 'Very few could vote.']),
      ],
      revisit:
        '1688: James II out, William and Mary in. Bill of Rights 1689: no taxes, army or suspended laws without Parliament. A win for elites, not democracy. Trust in Parliament made borrowing easier.',
    },
    {
      id: '3.3',
      ced: 'KC-2.2.I',
      title: 'A Market Economy Grows',
      minutes: 6,
      summary:
        'New farming methods fed more people, rural families spun and wove for merchants, and banks and insurance turned savings into investment. Most people still lived on the land.',
      body: String.raw`### Farming changes
The **Agricultural Revolution** was a rise in output from the 1600s on, first in the Low Countries and England.

- **Crop rotation** with clover and turnips fed animals and restored the soil, so fields no longer lay empty.
- **Enclosure** joined open strips and shared land into private farms. Output rose, but many poor villagers lost land they had used for generations.
- **American crops** such as the **potato** and **maize** gave more food from the same land.

### Making things at home
In the **putting-out system**, or cottage industry, a merchant brings raw wool to rural homes, pays by the piece and sells the finished cloth.

- Merchants avoided the strict rules of town **guilds**.
- Families earned cash in the winter. Women and children did much of the work.

### New tools for money
| Tool | What it does |
|---|---|
| **Insurance** | Shares the risk of a lost ship |
| **Joint-stock company** | Many investors each own a part |
| **Bank of England** (1694) | Lends to the state and issues notes |
| **Property rights** | Protect owners from having goods seized |

### Change and continuity
- **Change:** labor and trade were freer from guilds and old rules, and more goods were made for the market.
- **Continuity:** most Europeans were still peasants. Bad harvests still caused hunger, and **serfdom** grew harsher in the east.`,
      blocks: [
        sort('Change or continuity from 1648 to 1815?', ['Change', 'Continuity'],
          ['Families weave cloth for a merchant to sell far away', 'Change', 'Cottage industry spread quickly.'],
          ['Most people live in villages and farm', 'Continuity', 'Europe was still mostly rural.'],
          ['Clover and turnips replace the empty field', 'Change', 'This was part of the Agricultural Revolution.'],
          ['A bad harvest makes bread too expensive', 'Continuity', 'This was still a danger in 1789.'],
          ['A national bank lends to the government', 'Change', 'The Bank of England opened in 1694.']),
      ],
      precheck: ask('In the putting-out system, who owned the raw materials?',
        ['The merchant', 'The merchant supplied wool and paid for each finished piece.'],
        ['The king', 'It was private business.'],
        ['The guild', 'Merchants used it to avoid guilds.'],
        ['The factory owner', 'The work was done at home, not in a factory.']),
      checkpoints: [
        ask('Why did merchants like to use rural workers?',
          ['They could avoid guild rules and pay less', 'Guilds controlled wages and methods in towns.'],
          ['Rural workers had steam engines', 'They worked with hand tools.'],
          ['The law banned work in towns', 'Towns had plenty of work.'],
          ['Rural workers were all guild masters', 'Most had no link to a guild.']),
        ask('Which was a cost of enclosure?',
          ['Poor villagers lost the use of common land', 'Some became wage workers or left.'],
          ['Farms produced less food', 'Output rose.'],
          ['Landlords lost their property', 'Landlords gained.'],
          ['Clover and turnips were banned', 'They spread.']),
      ],
      revisit:
        'Agricultural Revolution: rotation, enclosure, potatoes. Putting-out: merchants supply homes, avoid guilds. Finance: insurance, shares, Bank of England 1694. Continuity: peasants, bad harvests, eastern serfdom.',
    },
    {
      id: '3.4',
      ced: 'KC-2.2.II',
      title: 'Mercantilism and the Atlantic Economy',
      minutes: 7,
      summary:
        'States tried to get rich by selling more than they bought and by taking resources from colonies. Sugar and tobacco for European buyers were grown by enslaved Africans.',
      body: String.raw`### Mercantilism
**Mercantilism** is the idea that a state grows strong by gathering wealth, mostly gold and silver, and that there is only so much to go around. So a state should:
- **export** more than it imports
- tax or ban foreign goods with **tariffs**
- use **colonies** for raw materials and as buyers of its goods

England's **Navigation Acts** (from 1651) made colonial trade use English ships. They were aimed at the **Dutch**.

### The slave-labor system
Demand for sugar led planters to use more and more enslaved workers. Across the whole trade, about **12.5 million** Africans were forced onto ships, and nearly **2 million** died on the way.

- The crossing is called the **Middle Passage**. People were chained in crowded holds with little air or water.
- In the **triangle trade**, European goods went to Africa, enslaved people to the Americas, and sugar, tobacco and rum to Europe.
- Profits helped build ports such as Liverpool, Bristol and Nantes, as well as banks and insurers.

### A consumer revolution
**Tea, coffee, sugar, tobacco, silk and cotton** had been rare luxuries. By the 1700s, many ordinary families bought some of them. **Coffeehouses** became places for news, business and debate.

### Follow the links
Foreign lands gave Europe raw materials, finished goods, workers and markets. That feeds the industrial growth in Unit 6.`,
      blocks: [
        sort('What would a mercantilist say?', ['Do it', 'Avoid it'],
          ['Sell more abroad than you buy', 'Do it', 'It brings in gold and silver.'],
          ['Let colonies trade freely with your rivals', 'Avoid it', 'Colonial trade should help the home country.'],
          ['Put a high tax on foreign cloth', 'Do it', 'A tariff protects home producers.'],
          ['Ship colonial sugar in Dutch vessels', 'Avoid it', 'The Navigation Acts banned this for England.'],
          ['Give money to start new industries at home', 'Do it', 'Colbert did this in France.']),
      ],
      precheck: ask('What was the main goal of mercantilist policy?',
        ['To export more than the country imports', 'The surplus brings in gold and silver.'],
        ['To end all taxes on trade', 'Mercantilists used tariffs.'],
        ['To give colonies independence', 'Colonies were meant to serve the home country.'],
        ['To share wealth equally between states', 'They thought one state’s gain was another’s loss.']),
      checkpoints: [
        ask('How did European tastes help expand slavery?',
          ['Growing demand for sugar and tobacco led planters to buy more enslaved workers', 'Consumer goods depended on forced labor.'],
          ['Buyers refused goods made in the colonies', 'They wanted more of them.'],
          ['Tea was grown by enslaved Africans in England', 'Tea came mainly from China.'],
          ['Coffeehouses banned sugar', 'They sold sweetened drinks.']),
        ask('Whom were England’s first Navigation Acts mainly meant to hurt?',
          ['The Dutch, who carried much of Europe’s trade', 'Dutch ships were cheap and everywhere.'],
          ['The Russians, who ruled the Atlantic', 'They did not.'],
          ['The Poles, who had many colonies', 'They had none.'],
          ['English merchants', 'The acts were meant to help them.']),
      ],
      revisit:
        'Mercantilism: export more, tariffs, colonies serve the home country. Navigation Acts vs the Dutch. About 12.5 million Africans shipped, nearly 2 million died. Consumer goods: sugar, tea, coffee, tobacco.',
    },
    {
      id: '3.5',
      ced: 'KC-2.1.II.B',
      title: 'The Dutch Golden Age',
      minutes: 5,
      summary:
        'The Dutch broke free from Spain and built a republic run by rich merchants. Trade, finance and toleration made a small country a great power for most of the 1600s.',
      body: String.raw`### How it began
Protestant provinces in the north of the Netherlands revolted against their Catholic **Habsburg** king, Philip II of Spain. The fight began in the 1560s. Spain accepted their independence in **1648**.

### Who ruled
The Dutch Republic had **no king**. It was an **oligarchy**, rule by a small group:
- Rich urban families called **regents**, together with rural landholders, ran the towns and provinces.
- Each province kept its own rights. All had to agree on big matters in the **States General**.
- A **stadtholder**, usually from the House of **Orange**, led the army. In wartime he gained power, and in peace the regents took it back.

So this was another answer to absolutism, but it wasn't democracy.

### Why it got rich
- **Shipping:** cheap cargo ships carried much of Europe's goods.
- **Finance:** Amsterdam had a trusted bank and a stock exchange.
- **Empire:** the **Dutch East India Company** (1602) controlled much of the spice trade in Asia, often by force.
- **Toleration:** Jews, Catholics and French Protestants could live there. Many brought skills and money.

### Art for buyers at home
The state church was Calvinist, so it bought few religious paintings. Merchants bought portraits, landscapes and scenes of daily life by artists such as **Rembrandt** and **Vermeer**.

### Decline
Wars with **England** and with **France** (1672) were costly. By 1700, larger states with more people had passed them.`,
      blocks: [],
      precheck: ask('Who held most of the power in the Dutch Republic?',
        ['Rich merchant families in the towns', 'They were called regents.'],
        ['An absolute king', 'The republic had no king.'],
        ['The pope’s representatives', 'It was a mostly Protestant state.'],
        ['All adult men by vote', 'Few people had any say.']),
      checkpoints: [
        ask('How did religious toleration help the Dutch economy?',
          ['Skilled people who were persecuted elsewhere moved there', 'Jews and Huguenots brought trade links and money.'],
          ['It let the Church collect more taxes', 'The Church did not gain in this way.'],
          ['It ended the need for ships', 'Shipping was the heart of the economy.'],
          ['It brought back Spanish rule', 'Independence was won from Spain.']),
        ask('What did Dutch and English government have in common by 1700?',
          ['Wealthy elites limited the power of one ruler', 'Regents and Parliament both checked the executive.'],
          ['Both had abolished their armies', 'Both fought large wars.'],
          ['Both gave power to peasants', 'Neither did.'],
          ['Both were ruled from Madrid', 'Neither was.']),
      ],
      revisit:
        'Revolt against Habsburg Spain, independence 1648. Oligarchy of regents and landholders, strong provinces, stadtholder of Orange. Shipping, banking, East India Company, toleration. Art for merchants.',
    },
    {
      id: '3.6a',
      ced: 'KC-1.5.II, KC-2.1.III.C',
      title: 'New Armies and the Balance of Power',
      minutes: 8,
      summary:
        'Guns and forts made war hugely expensive, so states that could tax and organize pulled ahead. When France grew too strong, the others joined together against it.',
      body: String.raw`### The military revolution
New weapons changed war from about 1500 on:
- **Infantry with firearms** mattered more than knights.
- **Mobile cannon** broke old walls, so towns built low, thick, star-shaped **forts**.
- Armies became huge and permanent. They needed **heavier taxes** and a larger **bureaucracy** to feed and pay them.

| About | Spain | France |
|---|---|---|
| **1595** | 200,000 | 80,000 |
| **1635** | 300,000 | 150,000 |
| **1705** | 50,000 | 400,000 |

States that could raise the money rose, such as **Sweden** under **Gustavus Adolphus**, and France. Those that couldn't fell behind.

### The balance of power
After **Westphalia** (1648), religion mattered less as a cause of war. States fought for **dynasty**, land and trade. A new rule guided their alliances: **don't let any one state dominate**. This is the **balance of power**.

### Louis XIV's wars
| War | What happened |
|---|---|
| **Dutch War** (1672–1678) | Louis attacks the Dutch and gains some land |
| **Nine Years' War** (1688–1697) | A wide alliance, led by William III, holds him back |
| **War of the Spanish Succession** (1701–1714) | Europe fights to keep France and Spain apart |

In 1700 the last Habsburg king of Spain left his crown to Louis's **grandson**. The **Peace of Utrecht** (1713) let him keep Spain, but the two crowns could never be joined. Britain gained **Gibraltar** and trading rights.

### Try it
Add allies one at a time. How many does it take to match France?`,
      blocks: [sim('coalition-lab')],
      precheck: ask('What does “balance of power” mean?',
        ['States join together so that no single state can dominate', 'Alliances shift against the strongest.'],
        ['Every state has the same number of soldiers', 'Sizes differed a lot.'],
        ['The king and nobles share power equally', 'That is about government inside a state.'],
        ['Exports equal imports', 'That is a balance of trade.']),
      checkpoints: [
        ask('Why did so many states fight France in 1701?',
          ['France and Spain might be joined under one family', 'That would have upset the balance of power.'],
          ['France had become Protestant', 'Louis XIV was Catholic.'],
          ['The pope ordered a crusade', 'Religion was no longer the main cause.'],
          ['France had no army', 'It had the largest army in western Europe.']),
        ask('How did the military revolution help build stronger states?',
          ['Paying for large armies required more taxes and officials', 'War pushed governments to organize.'],
          ['Forts made taxes unnecessary', 'Forts were very costly.'],
          ['Knights took control of government', 'Knights lost importance.'],
          ['Soldiers no longer needed pay or food', 'Feeding and paying them was the main problem.']),
      ],
      revisit:
        'Firearms, cannon and star forts → bigger armies → more taxes and officials. After 1648: dynasty and trade over religion. Louis XIV’s wars bring coalitions. Utrecht 1713 keeps France and Spain apart.',
    },
    {
      id: '3.6b',
      ced: 'KC-2.1.I.D, KC-2.1.III.B',
      title: 'Losers and Winners in the East',
      minutes: 5,
      summary:
        'In eastern Europe, the Ottomans stopped expanding after 1683, and Poland was divided by its neighbors because its nobles would not accept a strong king.',
      body: String.raw`### The Ottomans turn back
In **1683**, an Ottoman army besieged **Vienna**, the Habsburg capital. Austrian, German and Polish forces broke the siege. King **Jan Sobieski** of Poland led the final attack.

After that, the Ottomans no longer expanded west. Austria took **Hungary** by 1699.

### Poland disappears
Poland was one of the largest states in Europe, but its king was weak:
- Nobles **elected** the king and made him promise to respect their freedoms.
- In the parliament, one noble could stop everything by saying no. This is the **liberum veto**.
- So the king couldn't raise taxes or a large army.

Three stronger neighbors, **Prussia, Russia and Austria**, took it apart in three **partitions**: **1772**, **1793** and **1795**. Poland vanished from the map until 1918.

> **The lesson for an essay:** nobles limited the king in both England and Poland. In England, Parliament could still tax, pass laws and act. In Poland, no one could.

### Prussia rises
**Frederick William**, the Great Elector, and later **Frederick William I** made a deal with their nobles, the **Junkers**. The nobles kept control over their serfs. In return, they served in the army and accepted royal taxes. A small, poor state built one of the best armies in Europe.`,
      blocks: [
        timeline('Put these turning points in order', [
          [1648, 'Peace of Westphalia'],
          [1683, 'The Ottoman siege of Vienna fails'],
          [1701, 'War of the Spanish Succession begins'],
          [1713, 'Peace of Utrecht'],
          [1772, 'First partition of Poland'],
          [1795, 'Poland disappears from the map'],
        ]),
      ],
      precheck: ask('What was the liberum veto?',
        ['The right of one Polish noble to block any decision', 'It made strong government almost impossible.'],
        ['The king’s right to reject laws', 'It belonged to nobles, not the king.'],
        ['A treaty that ended the Dutch revolt', 'It was a rule in Poland’s parliament.'],
        ['A tax on serfs in Prussia', 'It was about voting.']),
      checkpoints: [
        ask('Which best explains why Poland was partitioned?',
          ['Its monarchy couldn’t control the nobility or fund an army', 'Stronger neighbors took advantage.'],
          ['It attacked Prussia, Russia and Austria at once', 'It was too weak to attack.'],
          ['Its king was too powerful', 'He was too weak.'],
          ['It was the smallest state in Europe', 'It was one of the largest.']),
        ask('How did Prussia’s rulers deal with their nobles?',
          ['They let nobles rule their serfs in return for army service and taxes', 'The Junkers became officers.'],
          ['They ended noble privileges completely', 'Privileges continued.'],
          ['They let any noble veto a law', 'That was Poland.'],
          ['They sent nobles to live at Versailles', 'That was France.']),
      ],
      revisit:
        '1683 Vienna: Ottoman expansion ends. Poland: elected king, liberum veto, partitions of 1772, 1793 and 1795 by Prussia, Russia and Austria. Prussia: deal with the Junkers, strong army.',
    },
    {
      id: '3.7a',
      ced: 'KC-2.1.I.A–B',
      title: 'Louis XIV and French Absolutism',
      minutes: 7,
      summary:
        'Louis XIV tied nobles to his court, sent his own officials into the provinces and demanded one religion. He was powerful, but he still had to bargain and he left huge debts.',
      body: String.raw`### Taking control
Louis XIV became king at age four in 1643. In **1661** he announced that he would have no chief minister. His symbol was the sun, with everything turning around him.

### Four kinds of control
| Area | What he did |
|---|---|
| **Administration** | Used **intendants**, royal officials from outside the region, to collect taxes and enforce the law |
| **Finance** | Finance minister **Colbert** used mercantilism: tariffs, new industries, roads and trading companies |
| **Military** | Built a large army that was paid, supplied and commanded by the state |
| **Religion** | Ended the **Edict of Nantes** in **1685**, which made Protestantism illegal |

About 200,000 **Huguenots** fled to places such as the Dutch Republic, England and Prussia, and took their skills with them.

### Versailles
The palace kept great nobles close and busy with ceremony. Favor came from being near the king. Nobles lost much of their part in **governing**, but they kept their **status, land and freedom from many taxes**. This trade is the key to absolutism.

### Limits
Absolute never meant total.
- Provinces kept many old laws and privileges. Louis had to **bargain** with local elites.
- The rich paid the least tax, so the burden fell on peasants.
- His wars and buildings left **large debts**. They would help bring down the monarchy in 1789.`,
      blocks: [
        sort('What did nobles lose, and what did they keep?', ['Lost', 'Kept'],
          ['A leading role in the king’s council', 'Lost', 'Louis preferred ministers who depended on him.'],
          ['Freedom from many taxes', 'Kept', 'Privilege was the price of loyalty.'],
          ['Private armies', 'Lost', 'The state now controlled the military.'],
          ['High social rank', 'Kept', 'Court life put rank on display.'],
          ['Control of tax collection in their province', 'Lost', 'Intendants took over much of it.']),
      ],
      precheck: ask('What was an intendant?',
        ['A royal official sent to govern in a province', 'Intendants depended on the king, not on local nobles.'],
        ['A noble who lived at Versailles', 'That is a courtier.'],
        ['A French Protestant', 'That is a Huguenot.'],
        ['A soldier who guarded the king', 'Intendants were administrators.']),
      checkpoints: [
        ask('What was one result of ending the Edict of Nantes?',
          ['Many skilled Protestants left France', 'They helped the economies of France’s rivals.'],
          ['France became mostly Protestant', 'Protestant worship was banned.'],
          ['The pope became king of France', 'He did not.'],
          ['The nobles closed Versailles', 'The court stayed there.']),
        ask('Which statement best describes Louis XIV’s absolutism?',
          ['He reduced nobles’ political power but protected their privileges', 'Both halves are needed for a full answer.'],
          ['He made nobles and peasants equal before the law', 'Privilege continued.'],
          ['He shared lawmaking with an elected parliament', 'He never called the Estates General.'],
          ['He controlled every part of life in every village', 'His reach had real limits.']),
      ],
      revisit:
        'Personal rule from 1661. Intendants, Colbert, state army, end of the Edict of Nantes in 1685. Versailles: nobles lose power but keep privilege. Limits: bargaining, unfair taxes, debt.',
    },
    {
      id: '3.7b',
      ced: 'KC-2.1.I.E',
      title: 'Peter, Catherine and Russia',
      minutes: 6,
      summary:
        'Peter the Great used force to bring western technology, dress and schooling to Russia, mainly to win wars. Catherine continued his work, and serfs paid the price.',
      body: String.raw`### Peter the Great (ruled 1682–1725)
Peter toured western Europe in disguise and even worked in a Dutch shipyard. He saw that Russia was behind in ships, guns and science. He set out to **westernize** it.

| Area | Change |
|---|---|
| **Military** | A modern army of drafted peasants, and Russia's first real navy |
| **Government** | **Table of Ranks** (1722): nobles rise by **serving the state** |
| **Church** | The patriarch was replaced by the **Holy Synod**, a council under the tsar |
| **Culture** | Western clothes, a **tax on beards**, technical schools, the **Academy of Sciences** |

### Why he did it
The main goal was **power**. In the **Great Northern War** (1700–1721) he beat **Sweden** and won land on the Baltic Sea. There he built a new capital, **St. Petersburg**, his "window on the West." Thousands of forced laborers died building it.

### Catherine the Great (ruled 1762–1796)
- She wrote to French thinkers, supported schools and the arts, and began work on a new law code that was never finished.
- She gained land from the **Ottomans** and from **Poland**.
- After a huge peasant revolt led by **Pugachev** (1773–1775), she relied on the nobles even more and confirmed their **control over serfs**.

### Change and continuity
- **Change:** army, navy, dress, schools and the capital
- **Continuity:** the tsar's unlimited power and **serfdom**, which became harsher

Compare Prussia and Poland in 3.6. Peter forced nobles to serve, Prussia made a deal with them, and Poland's kings could do neither.`,
      blocks: [
        sort('Did Russia change or stay the same?', ['Changed', 'Stayed the same'],
          ['Nobles rise in rank by serving the state', 'Changed', 'This was the Table of Ranks.'],
          ['Peasants are bound to their lord’s land', 'Stayed the same', 'Serfdom even grew harsher.'],
          ['The Church is led by a council under the tsar', 'Changed', 'The Holy Synod replaced the patriarch.'],
          ['The tsar’s power has no legal limits', 'Stayed the same', 'Peter’s reforms made it stronger.'],
          ['Nobles shave and wear western coats', 'Changed', 'Peter taxed men who kept their beards.']),
      ],
      precheck: ask('What was the main reason Peter westernized Russia?',
        ['To make the state strong enough to win wars', 'The army and navy came first.'],
        ['To give peasants more freedom', 'Serfs lost ground.'],
        ['To create an elected parliament', 'He kept total power.'],
        ['To join the Catholic Church', 'Russia stayed Orthodox.']),
      checkpoints: [
        ask('How did the Table of Ranks change the nobility?',
          ['Rank now depended on service to the state', 'It tied nobles to the tsar.'],
          ['It ended the nobility', 'Nobles remained.'],
          ['It let nobles elect the tsar', 'That was Poland.'],
          ['It freed nobles from army service', 'It pushed them to serve.']),
        ask('Which shows a limit of westernization in Russia?',
          ['Serfdom continued and grew harsher', 'Reforms reached elites far more than peasants.'],
          ['Russia never gained a port on the Baltic', 'It won one from Sweden.'],
          ['Peter refused to build ships', 'He created a navy.'],
          ['The capital stayed in Moscow under Peter', 'He moved it to St. Petersburg.']),
      ],
      revisit:
        'Peter: army, navy, Table of Ranks, Holy Synod, beards, Academy, St. Petersburg, victory over Sweden. Catherine: arts, land from Poland and the Ottomans, more power for nobles over serfs.',
    },
    {
      id: '3.8',
      ced: 'KC-1.5, KC-2.1, KC-2.2',
      title: 'Comparison: Writing the Argument',
      minutes: 7,
      summary:
        'Compare states by asking the same questions of each: who taxes, who makes law, what nobles got, and what limited the ruler. Then support a claim with specific evidence.',
      body: String.raw`### Same questions for every state
| State | Who has the final say | What elites got |
|---|---|---|
| **France** | The king | Privilege, but less power |
| **Russia** | The tsar | Control of serfs, in return for service |
| **England** | King in Parliament | Control of taxes and law |
| **Dutch Republic** | Regents in towns and provinces | Control of nearly everything |
| **Poland** | Nobles, with a weak king | A veto, and then no state at all |

### A similarity that surprises people
Both paths built **stronger states**. After 1689 Parliament taxed the English more heavily per person than Louis taxed the French. Consent made people more willing to pay.

### Build the paragraph
**Prompt:** Evaluate the most significant difference between absolutism in France and constitutionalism in England from 1648 to 1815.

- **Claim:** The most significant difference was who controlled taxation, because it decided whether the crown could act alone.
- **Specific evidence:** Louis XIV used intendants to collect taxes and never called the Estates General. The English Bill of Rights made taxes without Parliament illegal.
- **Reasoning:** So Louis could begin wars on his own, while William III had to ask Parliament for money.
- **Complexity:** Even so, both governments protected landed elites, and neither gave power to common people.

### Name it, then explain it
**Naming** an example earns less than **using** it. After each fact, add "This shows ... because ..."`,
      blocks: [
        sort('Which state is it?', ['France', 'Russia', 'England', 'Dutch Republic', 'Poland'],
          ['Intendants carry out royal orders in the provinces', 'France', 'They served Louis XIV.'],
          ['Merchant regents run a state with no king', 'Dutch Republic', 'It was an oligarchy.'],
          ['One noble can block a law', 'Poland', 'This is the liberum veto.'],
          ['The crown can’t tax without Parliament', 'England', 'The Bill of Rights made this law.'],
          ['Nobles are ranked by service to the tsar', 'Russia', 'This is the Table of Ranks.']),
      ],
      precheck: ask('Which question would best help you compare France and England?',
        ['Who had to agree to new taxes?', 'It shows where the final say lay.'],
        ['Which king had more children?', 'It doesn’t compare political power.'],
        ['Which country is closer to Spain?', 'Location alone doesn’t explain government.'],
        ['Which palace is older?', 'It says little about who held power.']),
      checkpoints: [
        ask('Which sentence is the strongest claim for a comparison essay?',
          ['France and England both built strong states, but only England made elites partners in taxation', 'It gives a similarity and a difference that can be proved.'],
          ['France and England were different', 'It doesn’t say how.'],
          ['Louis XIV lived at Versailles', 'That is a fact, not a claim.'],
          ['England was better than France', 'That is a judgment without a historical argument.']),
        ask('Which evidence best shows that nobles could weaken a state?',
          ['The liberum veto and the partitions of Poland', 'Nobles blocked taxes and an army.'],
          ['The Bill of Rights and the Bank of England', 'These made England stronger.'],
          ['The Table of Ranks', 'It tied nobles to the state.'],
          ['The Dutch East India Company', 'It was a source of strength.']),
      ],
      revisit:
        'Ask each state: who taxes, who makes law, what did elites get? Both paths built stronger states. Claim, specific evidence, then “this shows ... because ...”',
    },
  ],
};

export default pack;
