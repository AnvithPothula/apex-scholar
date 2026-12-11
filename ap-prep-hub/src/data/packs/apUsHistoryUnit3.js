/**
 * AP U.S. History Unit 3: Period 3, 1754–1800 — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics
 * 3.1–3.13, key concepts KC-3.1, KC-3.2 and KC-3.3). The unit runs from the
 * Seven Years' War through independence, the Articles, the Constitution and
 * the first party system. Closely related topics are grouped (3.1–3.2, 3.8–3.9,
 * 3.11–3.13). Quotations are public domain (Paine 1776, the Declaration,
 * Abigail Adams 1776, Federalist No. 51, Washington 1796). One simulation,
 * government-builder (give the national government the powers the Articles
 * lacked and weigh the crises solved against Anti-Federalist objections),
 * plus a timeline and a sort.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-us-history/unit-3',
  subject: 'AP U.S. History',
  unit: 'Unit 3: Period 3, 1754–1800',
  examWeight: '10–17% of the exam',
  intro:
    'In 1754 the colonists were proud British subjects. By 1800 they had fought Britain, written two national constitutions, ' +
    'and split into political parties. This unit follows that path: a war that left Britain in debt, taxes that colonists saw ' +
    'as tyranny, a revolution built on Enlightenment ideas, and the long argument over how strong a national government should be.',
  sections: [
    {
      id: '3.1–3.2',
      ced: 'KC-3.1.I.A–C',
      title: 'Context and the Seven Years\' War',
      minutes: 7,
      summary:
        'British colonists pushing into the Ohio Valley collided with French–Indian trade networks, starting the Seven Years\' ' +
        'War (the French and Indian War). Britain won and took France\'s North American empire, but the war left it deeply in ' +
        'debt. Britain then tried to raise revenue from the colonies and stop westward settlement, which angered colonists and ' +
        'did not satisfy Native nations.',
      body: String.raw`### Two developments run through Period 3
- **Independence**: the colonies move from loyal British subjects to an independent republic.
- **Experiments in government**: the new nation tries state constitutions, the Articles of Confederation and finally the Constitution.

### Why the war started
The British colonial population was growing fast and moving west. In the **Ohio Valley** that threatened French trade with American Indians and the independence of Native nations. In 1754 Virginia militia under a young **George Washington** clashed with the French, and the fighting grew into a world war.

The same year, delegates met at Albany. Benjamin Franklin's **Albany Plan of Union** proposed a joint colonial council for defense. The colonies rejected it, but it was an early sign of thinking about union.

### What Britain won, and what it cost
The **Treaty of Paris (1763)** removed France from mainland North America. Britain gained Canada and the land east of the Mississippi; Spain gained Louisiana west of it.

| Effect | Why it mattered |
|---|---|
| Huge British war debt | Parliament decided the colonies should help pay for their own defense |
| France gone as a counterweight | Native nations could no longer play the two empires against each other |
| **Pontiac's War (1763)** | Native nations of the Great Lakes and Ohio Valley attacked British forts |
| **Proclamation of 1763** | Banned colonial settlement west of the Appalachians to avoid more war |

Colonists who had fought for western land saw the Proclamation as a betrayal. Native nations wanted to keep trading with Europeans while resisting settlers on their land.`,
      precheck: {
        question: 'Which was a major result of the Seven Years\' War (French and Indian War)?',
        choices: [
          'Britain gained France\'s North American lands but took on a large war debt',
          'France gained control of the Ohio Valley',
          'The colonies declared independence to end the war',
          'Spain lost Louisiana to Britain',
        ],
        answer: 0,
        explanations: [
          'Correct. Britain won territory but at a cost that led it to tax the colonies.',
          'Incorrect. France lost its mainland North American empire.',
          'Incorrect. Independence came more than a decade later.',
          'Incorrect. Spain gained Louisiana in the peace settlement.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did many colonists resent the Proclamation of 1763?',
          choices: [
            'It banned settlement west of the Appalachians, land colonists believed they had fought to win',
            'It taxed printed materials such as newspapers',
            'It required colonists to house British soldiers',
            'It closed the port of Boston',
          ],
          answer: 0,
          explanations: [
            'Correct. The line blocked the western expansion many colonists wanted.',
            'Incorrect. That was the Stamp Act (1765).',
            'Incorrect. That was the Quartering Act.',
            'Incorrect. That was one of the Coercive Acts (1774).',
          ],
        },
        {
          question: 'How did the British victory in 1763 affect American Indian nations east of the Mississippi?',
          choices: [
            'With France gone, they lost the ability to balance one European empire against another',
            'They gained full protection of their lands from the British army',
            'They were all moved west of the Mississippi immediately',
            'They became French citizens',
          ],
          answer: 0,
          explanations: [
            'Correct. That loss of leverage helped trigger Pontiac\'s War.',
            'Incorrect. The Proclamation tried to slow settlement but did not stop it.',
            'Incorrect. Removal policies came much later, in the 1830s.',
            'Incorrect. France left the continent.',
          ],
        },
      ],
      revisit:
        'Ohio Valley rivalry → Seven Years\' War (1754–1763). Treaty of Paris 1763: France out. Effects: British debt → taxes; ' +
        'Pontiac\'s War; Proclamation of 1763 angers colonists. Albany Plan: an early, rejected idea of union.',
    },
    {
      id: '3.3',
      ced: 'KC-3.1.II.A, C, D',
      title: 'Taxation Without Representation',
      minutes: 8,
      summary:
        'After 1763 Parliament taxed the colonies and tightened control. Colonists argued that only their own elected assemblies ' +
        'could tax them. Boycotts, protests and committees drew in merchants, artisans, laborers and women, and each British ' +
        'crackdown pushed more colonists toward resistance.',
      body: String.raw`### The argument
Parliament said the colonists had **virtual representation**: every member of Parliament represented the whole empire. Colonists answered that they elected no one in Parliament, so only their own assemblies could tax them: **no taxation without representation**.

### Action and reaction
| British action | Colonial response |
|---|---|
| **Stamp Act (1765)**: tax on printed paper | Stamp Act Congress, boycotts, Sons of Liberty; repealed in 1766, but the **Declaratory Act** said Parliament could legislate for the colonies "in all cases whatsoever" |
| **Townshend Acts (1767)**: taxes on imports like glass, paper and tea | New boycotts; women made homespun cloth instead of buying British goods |
| British troops in Boston | **Boston Massacre (1770)**: soldiers killed five colonists |
| **Tea Act (1773)**: cheaper East India tea, with the tax kept | **Boston Tea Party** |
| **Coercive (Intolerable) Acts (1774)**: closed Boston's port, limited town meetings | **First Continental Congress** (1774) coordinated a boycott |

### Who resisted
Not only elite leaders like Benjamin Franklin. Artisans and laborers joined crowds and committees, and women's boycotts and spinning bees made nonimportation work. When war brought shortages and British occupation, men and women supplied money, food and goods to the Patriot cause.

Fighting began at **Lexington and Concord** in April 1775.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'The road to revolution',
            events: [
              { year: 1763, label: 'Proclamation bans settlement west of the Appalachians' },
              { year: 1765, label: 'Stamp Act taxes printed paper' },
              { year: 1767, label: 'Townshend Acts tax imported goods' },
              { year: 1770, label: 'Boston Massacre' },
              { year: 1773, label: 'Boston Tea Party' },
              { year: 1774, label: 'Coercive Acts close Boston\'s port' },
              { year: 1775, label: 'Fighting at Lexington and Concord' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What did colonists mean by "no taxation without representation"?',
        choices: [
          'Only assemblies the colonists elected could tax them, and they elected no one to Parliament',
          'Colonists should pay no taxes of any kind',
          'Parliament should tax only British citizens living in Britain',
          'The colonies wanted seats in Parliament more than they wanted lower taxes',
        ],
        answer: 0,
        explanations: [
          'Correct. The objection was about consent, not the size of the tax.',
          'Incorrect. Colonists paid taxes voted by their own assemblies.',
          'Incorrect. Their argument was about who had the right to tax them, not who else Parliament taxed.',
          'Incorrect. Most leaders rejected seats in Parliament as impractical; they wanted their assemblies\' authority respected.',
        ],
      },
      checkpoints: [
        {
          question: 'What did the Declaratory Act (1766) do?',
          choices: [
            'It repealed the Stamp Act but asserted Parliament\'s right to make laws for the colonies in all cases',
            'It declared the colonies independent',
            'It placed a new tax on tea',
            'It created the First Continental Congress',
          ],
          answer: 0,
          explanations: [
            'Correct. Britain backed down on the tax but not on the principle.',
            'Incorrect. That was the Declaration of Independence in 1776.',
            'Incorrect. Tea was taxed under the Townshend Acts.',
            'Incorrect. The colonies created the Congress in 1774.',
          ],
        },
        {
          question: 'Why were women important to colonial resistance in the 1760s and 1770s?',
          choices: [
            'Their boycotts and homemade cloth made nonimportation agreements work',
            'They voted in colonial elections',
            'They served as delegates to the Stamp Act Congress',
            'They wrote the Townshend Acts',
          ],
          answer: 0,
          explanations: [
            'Correct. Households decided what to buy, so women\'s choices made boycotts effective.',
            'Incorrect. Women generally could not vote.',
            'Incorrect. The delegates were men.',
            'Incorrect. Parliament passed the Townshend Acts.',
          ],
        },
      ],
      revisit:
        'Virtual vs actual representation. Stamp Act 1765 → repeal + Declaratory Act; Townshend 1767 → boycotts; Massacre 1770; ' +
        'Tea Party 1773 → Coercive Acts 1774 → First Continental Congress. Artisans, laborers and women made resistance work.',
    },
    {
      id: '3.4',
      ced: 'KC-3.1.II.B, KC-3.2.I.A, B',
      title: 'Philosophical Foundations of the American Revolution',
      minutes: 6,
      summary:
        'Colonial leaders based resistance on the rights of British subjects, natural rights, local self-rule and Enlightenment ' +
        'ideas. Thomas Paine\'s Common Sense and the Declaration of Independence argued that republican government based on ' +
        'natural rights was better than monarchy.',
      body: String.raw`### Where the ideas came from
- **Enlightenment**: John Locke argued that people have natural rights to life, liberty and property, and that government rests on the consent of the governed. Many colonists came to value individual talent over inherited privilege.
- **Religion**: the Great Awakening had taught colonists to question established authority, and many saw Americans as a people blessed with liberty.
- **British traditions**: rights of Englishmen and a long habit of local self-government in colonial assemblies.

### Common Sense (January 1776)
Paine wrote in plain language for ordinary readers and attacked monarchy itself, not just bad policies:
> There is something very absurd, in supposing a continent to be perpetually governed by an island.

### The Declaration of Independence (July 1776)
> We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.

It states the theory (natural rights, consent of the governed, the right to change a government that destroys those rights) and then lists the king's offenses as evidence.

### Why it lasts
Later groups used its words to demand that the nation live up to them: abolitionists quoted "all men are created equal," and the women at Seneca Falls (1848) rewrote it as "all men and women are created equal."`,
      precheck: {
        question: 'Which Enlightenment idea most directly shaped the Declaration of Independence?',
        choices: [
          'Government rests on the consent of the governed and exists to protect natural rights',
          'Kings rule by divine right',
          'Colonies exist to enrich the mother country',
          'Religious toleration should be limited to Protestants',
        ],
        answer: 0,
        explanations: [
          'Correct. That is Locke\'s argument, restated in the Declaration.',
          'Incorrect. The Declaration rejects the authority of the king.',
          'Incorrect. That is mercantilism, which colonists resented.',
          'Incorrect. The Declaration does not address that.',
        ],
      },
      checkpoints: [
        {
          question: 'Why was Common Sense so influential?',
          choices: [
            'It made the case against monarchy in plain language that ordinary colonists read widely',
            'It was the official declaration of war',
            'It proposed the Articles of Confederation',
            'It was written by King George III',
          ],
          answer: 0,
          explanations: [
            'Correct. Its plain style and wide circulation moved opinion toward independence.',
            'Incorrect. It was a pamphlet, not a government act.',
            'Incorrect. The Articles were drafted by Congress.',
            'Incorrect. Thomas Paine wrote it.',
          ],
        },
        {
          question: 'A historian argues the Declaration\'s ideals "resonated throughout American history." Which evidence best supports this?',
          choices: [
            'Later reformers quoted "all men are created equal" to demand rights for excluded groups',
            'The Declaration created the three branches of government',
            'The Declaration ended slavery in 1776',
            'The Declaration was never published',
          ],
          answer: 0,
          explanations: [
            'Correct. Abolitionists and women\'s rights activists used its words against the limits of the time.',
            'Incorrect. The Constitution created the three branches.',
            'Incorrect. Slavery continued long after 1776.',
            'Incorrect. It was printed and read aloud across the states.',
          ],
        },
      ],
      revisit:
        'Ideas: Locke\'s natural rights and consent, talent over privilege, religion, British rights and self-rule. Common Sense ' +
        '(Jan 1776) attacked monarchy. Declaration (July 1776): theory + grievances; "all men are created equal" reused for centuries.',
    },
    {
      id: '3.5',
      ced: 'KC-3.1.II.E',
      title: 'The American Revolution',
      minutes: 5,
      summary:
        'Britain had a stronger army and navy, more money and many loyalist supporters. The Patriots won anyway, thanks to ' +
        'militias and the Continental Army, Washington\'s leadership, colonists\' commitment and resilience, and help from ' +
        'European allies, above all France.',
      body: String.raw`### Britain's advantages
- The world's strongest navy, a professional army and far more money.
- **Loyalists**: a large minority of colonists stayed loyal to the king, and some enslaved people and Native nations sided with Britain in hope of freedom or protection for their land.

### Why the Patriots won
- **Militias and the Continental Army**: militias controlled the countryside, and the army survived to keep fighting.
- **Washington's leadership**: he kept the army together through defeats and hard winters such as Valley Forge, and won morale-saving victories like Trenton.
- **Commitment and resilience**: Britain had to conquer a huge territory; the Patriots only had to avoid losing.
- **European allies**: after the American victory at **Saratoga (1777)**, France signed an alliance in 1778. French money, troops and ships were decisive at **Yorktown (1781)**, where the British army surrendered. Spain and the Netherlands also fought Britain.

### The peace
The **Treaty of Paris (1783)** recognized independence and set the western border at the Mississippi River.`,
      precheck: {
        question: 'Why was the Battle of Saratoga (1777) a turning point?',
        choices: [
          'It convinced France to ally with the United States',
          'It ended the war',
          'It was the first battle of the Revolution',
          'It led Britain to repeal the Stamp Act',
        ],
        answer: 0,
        explanations: [
          'Correct. The victory showed France the Americans could win, and the alliance followed in 1778.',
          'Incorrect. The war continued until Yorktown in 1781 and the treaty in 1783.',
          'Incorrect. Lexington and Concord came first, in 1775.',
          'Incorrect. The Stamp Act was repealed in 1766.',
        ],
      },
      checkpoints: [
        {
          question: 'Which factor was most important to the final American victory at Yorktown?',
          choices: [
            'French troops and a French fleet that trapped the British army',
            'Loyalist support in Virginia',
            'A British decision to stop fighting before the battle',
            'Spanish control of Boston',
          ],
          answer: 0,
          explanations: [
            'Correct. The French navy cut off British escape by sea while American and French troops besieged them.',
            'Incorrect. Loyalists supported Britain.',
            'Incorrect. The British surrendered after the siege.',
            'Incorrect. Spain never controlled Boston.',
          ],
        },
        {
          question: 'Why did some enslaved people side with Britain during the Revolution?',
          choices: [
            'British officials offered freedom to enslaved people who escaped Patriot owners and joined them',
            'Britain had abolished slavery in its colonies in 1776',
            'The Continental Congress banned enslaved people from fighting',
            'Britain paid them higher wages than the Continental Army',
          ],
          answer: 0,
          explanations: [
            'Correct. Offers like Lord Dunmore\'s 1775 proclamation promised freedom to escape and fight for the king.',
            'Incorrect. Britain abolished slavery in its colonies in the 1830s.',
            'Incorrect. Thousands of Black soldiers served on the Patriot side too.',
            'Incorrect. The offer was freedom, not wages.',
          ],
        },
      ],
      revisit:
        'Britain: navy, army, money, loyalists. Patriots won by militias + Continental Army, Washington, resilience, and allies: ' +
        'Saratoga 1777 → French alliance 1778 → Yorktown 1781 → Treaty of Paris 1783 (border at the Mississippi).',
    },
    {
      id: '3.6',
      ced: 'KC-3.2.I.C–E',
      title: 'The Influence of Revolutionary Ideals',
      minutes: 6,
      summary:
        'The Revolution\'s language of liberty and equality made inequalities harder to ignore. Northern states began to abolish ' +
        'slavery, some groups pushed for wider political participation, and "republican motherhood" gave women a new political ' +
        'role at home. Abroad, the Revolution inspired France, Haiti and Latin America.',
      body: String.raw`### Slavery
- Northern states began to end slavery, mostly gradually: Pennsylvania passed a gradual abolition law in 1780, and Massachusetts courts ended slavery in the 1780s.
- Some southern owners freed enslaved people, but slavery remained central to the southern economy.

### Political democracy
Some groups argued that people who fought for liberty deserved a voice, and a few states widened voting. Most states still kept **property requirements**.

### Women and republican motherhood
> …in the new Code of Laws which I suppose it will be necessary for you to make I desire you would Remember the Ladies…

Abigail Adams wrote this to her husband John in 1776. Women did not gain political rights, but the ideal of **republican motherhood** gave them a new importance: mothers would teach their sons the virtues a republic needed. That ideal also supported more education for women.

### Global impact
The Revolution and the Declaration inspired the **French Revolution (1789)**, the **Haitian Revolution** (1791–1804, which created the first Black republic) and **Latin American** independence movements in the early 1800s.`,
      precheck: {
        question: 'What was "republican motherhood"?',
        choices: [
          'The idea that women served the republic by raising virtuous citizens',
          'A movement for women\'s right to vote in the 1780s',
          'A law requiring women to serve in militias',
          'The belief that women should run for Congress',
        ],
        answer: 0,
        explanations: [
          'Correct. It gave women a political role inside the family, not at the ballot box.',
          'Incorrect. Women\'s suffrage campaigns came much later.',
          'Incorrect. No such law existed.',
          'Incorrect. Women could not hold federal office then.',
        ],
      },
      checkpoints: [
        {
          question: 'How did revolutionary ideals affect slavery in the northern states?',
          choices: [
            'Several northern states began to abolish slavery, often gradually',
            'Slavery expanded rapidly in New England',
            'The Continental Congress abolished slavery nationwide',
            'Northern states had never allowed slavery',
          ],
          answer: 0,
          explanations: [
            'Correct. Pennsylvania (1780) and Massachusetts are key examples.',
            'Incorrect. Slavery declined in the North.',
            'Incorrect. No national abolition came until the Thirteenth Amendment in 1865.',
            'Incorrect. Slavery existed in every colony before the Revolution.',
          ],
        },
        {
          question: 'Which event shows the global influence of the American Revolution?',
          choices: [
            'The Haitian Revolution, which created an independent Black republic',
            'The Glorious Revolution in England in 1688',
            'The Protestant Reformation',
            'The Seven Years\' War',
          ],
          answer: 0,
          explanations: [
            'Correct. Its leaders drew on ideals of liberty and equality, and went further by ending slavery.',
            'Incorrect. That happened almost a century earlier.',
            'Incorrect. That began in the 1500s.',
            'Incorrect. That came before the Revolution.',
          ],
        },
      ],
      revisit:
        'Ideals exposed inequality: gradual northern abolition (PA 1780, MA 1780s); some calls for wider democracy, but property ' +
        'requirements stayed; republican motherhood (Abigail Adams: "Remember the Ladies"). Global: France 1789, Haiti 1791–1804, Latin America.',
    },
    {
      id: '3.7',
      ced: 'KC-3.2.II.A, B, KC-3.3.I.C',
      title: 'The Articles of Confederation',
      minutes: 8,
      summary:
        'Fearing tyranny, the new states wrote constitutions with strong legislatures and created a national government with ' +
        'little power under the Articles of Confederation. It could not tax, regulate trade or enforce its laws, and problems ' +
        'with trade, debt, foreign relations and unrest such as Shays\' Rebellion led to calls for a stronger government. Its ' +
        'big success was the Northwest Ordinance.',
      body: String.raw`### State constitutions first
Having just fought a king, the states put most power in **elected legislatures** and kept governors weak. Many wrote declarations of rights. Most kept **property requirements** for voting.

### The Articles (ratified 1781)
- One house of Congress; **each state had one vote**.
- No executive and no national courts.
- Congress could not tax; it could only **request** money from the states.
- Major laws needed **9 of 13** states; amendments needed **all 13**.

### What went wrong
- **Debt**: Congress could not pay soldiers or foreign lenders.
- **Trade**: states taxed each other's goods, and Congress could not respond when Britain restricted American trade.
- **Foreign relations**: states ignored parts of the 1783 peace treaty, and Britain kept its forts in the Northwest.
- **Shays' Rebellion (1786–87)**: indebted Massachusetts farmers rose against foreclosures and taxes. Congress could not raise an army, and the state used a militia paid for by merchants. It convinced many leaders the government was too weak.

### The big success: western land
The **Land Ordinance of 1785** surveyed the Northwest into townships and set aside land for schools. The **Northwest Ordinance (1787)** created a process for territories to become **equal states**, encouraged public education, protected private property and **banned slavery** in the Northwest Territory.

Try building a government below. Start from the Articles, then add powers one at a time.`,
      blocks: [{ type: 'sim', sim: 'government-builder' }],
      precheck: {
        question: 'Which was a weakness of the Articles of Confederation?',
        choices: [
          'Congress could not levy taxes and had to request money from the states',
          'The president had too much power',
          'Large states had more votes than small states',
          'National courts overruled state courts',
        ],
        answer: 0,
        explanations: [
          'Correct. Without taxing power, Congress could not pay its debts.',
          'Incorrect. There was no president under the Articles.',
          'Incorrect. Each state had one vote.',
          'Incorrect. There were no national courts.',
        ],
      },
      checkpoints: [
        {
          question: 'Why did Shays\' Rebellion push leaders toward a stronger national government?',
          choices: [
            'Congress could not raise an army to restore order, which showed how weak the national government was',
            'The rebels demanded a king',
            'The British army supported the rebels',
            'It was led by members of Congress',
          ],
          answer: 0,
          explanations: [
            'Correct. Massachusetts had to rely on a privately funded militia.',
            'Incorrect. The rebels were protesting debts and taxes.',
            'Incorrect. Britain was not involved.',
            'Incorrect. It was led by farmers, including the veteran Daniel Shays.',
          ],
        },
        {
          question: 'Which describes the Northwest Ordinance of 1787?',
          choices: [
            'It set a process for admitting new states and banned slavery in the Northwest Territory',
            'It allowed slavery in all western territories',
            'It gave the western land back to Britain',
            'It created the national bank',
          ],
          answer: 0,
          explanations: [
            'Correct. New states would join as equals, and slavery was barred north of the Ohio River.',
            'Incorrect. It banned slavery in that territory.',
            'Incorrect. The land was U.S. territory under the 1783 treaty.',
            'Incorrect. The bank came in 1791 under the Constitution.',
          ],
        },
      ],
      revisit:
        'Fear of tyranny → strong state legislatures, weak Articles (1781): one vote per state, no tax power, no executive or courts, ' +
        '9/13 for laws, 13/13 to amend. Debt, trade, treaty and Shays\' Rebellion → push for change. Success: Northwest Ordinance (1787).',
    },
    {
      id: '3.8–3.9',
      ced: 'KC-3.2.II.C–E',
      title: 'The Constitution and the Ratification Debate',
      minutes: 9,
      summary:
        'Delegates in Philadelphia in 1787 compromised their way to a constitution: on representation, on counting enslaved ' +
        'people, and on the slave trade. It created a limited but stronger central government with federalism and separation of ' +
        'powers. Federalists won ratification against Anti-Federalists by promising a Bill of Rights.',
      body: String.raw`### Compromises at the Convention
| Issue | Compromise |
|---|---|
| Representation: by population (Virginia Plan) or equal per state (New Jersey Plan)? | **Great Compromise**: House by population, Senate with two senators per state |
| Do enslaved people count toward a state's population? | **Three-Fifths Compromise**: three of every five enslaved people counted for representation and direct taxes |
| Can Congress ban the Atlantic slave trade? | Not before **1808** (Congress banned it that year) |

The Constitution also required that people escaping slavery be returned. It never used the word "slavery," but it protected the institution in several places.

### The structure
- **Federalism**: power divided between the national government and the states.
- **Separation of powers** among three branches, with **checks and balances**. Madison, in Federalist No. 51:
> Ambition must be made to counteract ambition.

### The ratification debate
| Federalists | Anti-Federalists |
|---|---|
| Hamilton, Madison, Jay (*The Federalist Papers*) | Patrick Henry, George Mason, "Brutus" |
| A stronger national government was needed to fix the Articles' failures | A distant, powerful government would threaten liberty and the states |
| A large republic protects against faction | Only small republics stay close to the people |
| A bill of rights is unnecessary | No bill of rights means no protection for individual liberties |

Federalists won by **promising a Bill of Rights**. The first ten amendments were ratified in **1791** and explicitly limit the federal government.`,
      precheck: {
        question: 'What did the Great Compromise decide?',
        choices: [
          'Representation by population in the House and equal representation in the Senate',
          'Three-fifths of enslaved people would be counted for representation',
          'The slave trade could be banned after 1808',
          'A Bill of Rights would be added after ratification',
        ],
        answer: 0,
        explanations: [
          'Correct. It blended the Virginia and New Jersey plans.',
          'Incorrect. That was the Three-Fifths Compromise.',
          'Incorrect. That was a separate compromise over the slave trade.',
          'Incorrect. That was the Federalists\' promise during ratification.',
        ],
      },
      checkpoints: [
        {
          question: 'Which argument would an Anti-Federalist most likely make?',
          choices: [
            'Without a bill of rights, the new national government could violate individual liberties',
            'The Articles of Confederation gave the national government too little power to tax',
            'A large republic is the best protection against faction',
            'The Constitution should be ratified as written, without amendments',
          ],
          answer: 0,
          explanations: [
            'Correct. That was their central demand, and it shaped the outcome.',
            'Incorrect. That is a Federalist complaint about the Articles.',
            'Incorrect. That is Madison\'s argument in Federalist No. 10.',
            'Incorrect. Anti-Federalists wanted changes, above all a bill of rights.',
          ],
        },
        {
          question: 'How did the Constitution address slavery?',
          choices: [
            'It counted three-fifths of enslaved people for representation and protected the slave trade until 1808',
            'It abolished slavery in all states',
            'It banned slavery in new states',
            'It left the slave trade permanently beyond Congress\'s power',
          ],
          answer: 0,
          explanations: [
            'Correct. These compromises increased slave states\' power in Congress and delayed action on the trade.',
            'Incorrect. Abolition came with the Thirteenth Amendment in 1865.',
            'Incorrect. The Northwest Ordinance banned slavery in one territory; the Constitution did not ban it in new states.',
            'Incorrect. Congress could ban the trade from 1808, and did.',
          ],
        },
      ],
      revisit:
        'Compromises: Great (House by population, Senate equal), Three-Fifths, slave trade protected until 1808. Federalism + separation ' +
        'of powers + checks (Fed. 51). Federalists (Hamilton, Madison, Jay) vs Anti-Federalists (Henry, Mason, Brutus) → Bill of Rights 1791.',
    },
    {
      id: '3.10',
      ced: 'KC-3.2.III.A, B, KC-3.3.II.A–C',
      title: 'Shaping a New Republic',
      minutes: 9,
      summary:
        'Washington and Adams set precedents for the new government. Disagreements over Hamilton\'s financial plan, the ' +
        'Constitution\'s meaning and the war between Britain and France produced the first parties: Hamilton\'s Federalists and ' +
        'Jefferson and Madison\'s Democratic-Republicans. Washington\'s Farewell Address warned against parties and permanent alliances.',
      body: String.raw`### Precedents
Washington created a **cabinet**, served only two terms, and showed the new government could enforce its laws: in the **Whiskey Rebellion (1794)** he led a federal army against farmers protesting a tax on whiskey. Compare Shays' Rebellion, when Congress could do nothing.

### Hamilton's financial plan
- The federal government **assumed state debts** and paid the national debt in full.
- A **national bank** (1791).
- Tariffs and an excise tax to raise revenue.

Jefferson and Madison argued the Constitution did not authorize a bank (**strict construction**). Hamilton said it was "necessary and proper" to Congress's listed powers (**loose construction**).

### Foreign policy splits the country
When revolutionary France went to war with Britain, Washington declared **neutrality (1793)**. **Jay's Treaty (1794)** got Britain to leave its northwestern forts but did little about British seizures of American ships, and Democratic-Republicans attacked it as pro-British. **Pinckney's Treaty (1795)** won from Spain the right to navigate the Mississippi and use New Orleans.

Under Adams, the **XYZ Affair** led to an undeclared naval war with France. Federalists passed the **Alien and Sedition Acts (1798)**, which made criticizing the government a crime. Jefferson and Madison answered with the **Virginia and Kentucky Resolutions**, arguing states could judge federal laws unconstitutional.

### Washington's Farewell Address (1796)
He warned against "the baneful effects of the spirit of party" and urged the nation "to steer clear of permanent alliances with any portion of the foreign world." Both warnings shaped U.S. politics for generations.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which party in the 1790s held each position?',
            buckets: ['Federalists', 'Democratic-Republicans'],
            items: [
              { label: 'The national bank is constitutional because it is necessary and proper', bucket: 0, why: 'Hamilton\'s loose construction.' },
              { label: 'Closer ties with Britain, the country\'s main trading partner', bucket: 0, why: 'Federalists defended Jay\'s Treaty.' },
              { label: 'Strongest support among Northeast merchants and creditors', bucket: 0, why: 'Hamilton\'s financial plan helped them most.' },
              { label: 'The Alien and Sedition Acts protect the nation in a crisis', bucket: 0, why: 'A Federalist Congress passed them under Adams.' },
              { label: 'The Constitution allows only what it clearly states', bucket: 1, why: 'Jefferson and Madison\'s strict construction.' },
              { label: 'Sympathy for revolutionary France', bucket: 1, why: 'They saw France\'s revolution as a cousin of their own.' },
              { label: 'A nation of independent farmers, with power kept close to the states', bucket: 1, why: 'Jefferson\'s agrarian vision.' },
              { label: 'States may declare federal laws unconstitutional', bucket: 1, why: 'The Virginia and Kentucky Resolutions (1798).' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Why did Jefferson oppose Hamilton\'s national bank?',
        choices: [
          'He argued the Constitution did not give Congress the power to create a bank',
          'He wanted the bank to be larger',
          'He believed the bank would help farmers too much',
          'He thought the bank should be run by Britain',
        ],
        answer: 0,
        explanations: [
          'Correct. That is strict construction of the Constitution.',
          'Incorrect. He opposed the bank itself.',
          'Incorrect. He thought it favored merchants and creditors over farmers.',
          'Incorrect. No one proposed that.',
        ],
      },
      checkpoints: [
        {
          question: 'How did Washington\'s response to the Whiskey Rebellion differ from the response to Shays\' Rebellion?',
          choices: [
            'The new federal government raised an army and enforced its tax, which the Confederation Congress could not do',
            'Washington refused to act, just as Congress had in 1786',
            'Washington asked Britain to send troops',
            'Both rebellions were ended by state militias paid by merchants',
          ],
          answer: 0,
          explanations: [
            'Correct. It showed the Constitution had created a government able to enforce its laws.',
            'Incorrect. Washington led troops himself.',
            'Incorrect. Britain played no role.',
            'Incorrect. Only Shays\' Rebellion was ended that way.',
          ],
        },
        {
          question: 'What did Washington warn against in his Farewell Address?',
          choices: [
            'Political parties and permanent foreign alliances',
            'Trade with any foreign nation',
            'Westward expansion',
            'A national bank',
          ],
          answer: 0,
          explanations: [
            'Correct. Both concerns came from the bitter party fights over Britain and France.',
            'Incorrect. He favored trade, while avoiding political ties.',
            'Incorrect. He did not oppose expansion in the address.',
            'Incorrect. He had signed the bank bill.',
          ],
        },
      ],
      revisit:
        'Precedents: cabinet, two terms, Whiskey Rebellion 1794. Hamilton: assume debts, bank (loose vs strict construction), tariffs. ' +
        'Neutrality 1793, Jay\'s Treaty 1794, Pinckney\'s 1795; XYZ → Alien and Sedition Acts → VA/KY Resolutions. Farewell 1796: no parties, no permanent alliances.',
    },
    {
      id: '3.11–3.13',
      ced: 'KC-3.2.III.C, D, KC-3.3.I.A, B, D, E',
      title: 'American Identity, Movement West and Period 3 in Review',
      minutes: 7,
      summary:
        'A national culture grew in art, literature and architecture alongside strong regional differences. Settlers poured ' +
        'west, Native nations shifted alliances to defend their land, Spain built missions in California, and slavery expanded ' +
        'in the Deep South as antislavery feeling grew in the North.',
      body: String.raw`### A national culture
Americans expressed a new identity in **art** (portraits and history paintings of the Revolution), **literature** (Charles Brockden Brown's *Wieland*, an American Gothic novel, 1798), **language** (Noah Webster's American spellers) and **architecture** (classical styles for public buildings, linking the republic to ancient Greece and Rome).

### Movement west and conflict
- Settlers crossed the Appalachians in growing numbers, and frontier cultures fed social, political and ethnic tensions.
- **American Indian nations** kept adjusting alliances with Britain, Spain, other tribes and the United States to protect their land. British support for Native resistance in the Northwest strained U.S.–British relations.
- A Native confederacy defeated U.S. armies in the early 1790s, then lost at **Fallen Timbers (1794)**; the **Treaty of Greenville (1795)** ceded most of Ohio.
- The federal government's relationship with tribes was **ambiguous**: it made treaties with them like foreign nations, yet treated their land as its to acquire.
- **Spain** expanded missions into **California** from 1769, relying on the forced labor of local Native people. The missions also created cultural blending and gave some soldiers a chance to rise.

### Slavery becomes regional
Slavery grew in the Deep South and the lands to its west, especially after the **cotton gin (1793)** made short-staple cotton profitable. Meanwhile antislavery feeling grew in the North. The two regions started down different paths.

### Period 3 in review
| Continuity | Change |
|---|---|
| Fear of concentrated power, from the Stamp Act to the Anti-Federalists | From British colonies to an independent republic |
| Slavery and property requirements for voting | From the weak Articles to a stronger Constitution |
| Conflict over western land with Native nations | From no parties to two |`,
      precheck: {
        question: 'What did the Treaty of Greenville (1795) do?',
        choices: [
          'A Native confederacy ceded most of present-day Ohio to the United States after Fallen Timbers',
          'Spain gave the U.S. the right to use the Mississippi River',
          'Britain agreed to leave its forts in the Northwest',
          'It ended the Quasi-War with France',
        ],
        answer: 0,
        explanations: [
          'Correct. It followed the U.S. victory at Fallen Timbers in 1794.',
          'Incorrect. That was Pinckney\'s Treaty.',
          'Incorrect. That was Jay\'s Treaty.',
          'Incorrect. That conflict ended in 1800.',
        ],
      },
      checkpoints: [
        {
          question: 'Which development best explains why slavery expanded in the Deep South in the 1790s?',
          choices: [
            'The cotton gin made growing short-staple cotton highly profitable',
            'The Northwest Ordinance encouraged slavery',
            'The Constitution required every new state to allow slavery',
            'Northern states passed laws expanding slavery',
          ],
          answer: 0,
          explanations: [
            'Correct. Profitable cotton increased demand for enslaved labor in the Deep South and the Southwest.',
            'Incorrect. It banned slavery in the Northwest Territory.',
            'Incorrect. The Constitution had no such requirement.',
            'Incorrect. Northern states were moving toward abolition.',
          ],
        },
        {
          question: 'What is the best example of continuity across Period 3?',
          choices: [
            'Conflict with American Indian nations over western land',
            'The move from colonies to an independent nation',
            'The creation of the first political parties',
            'The replacement of the Articles by the Constitution',
          ],
          answer: 0,
          explanations: [
            'Correct. Land conflict runs from the Ohio Valley in 1754 to Fallen Timbers in 1794.',
            'Incorrect. That is the period\'s biggest change.',
            'Incorrect. Parties were new in the 1790s.',
            'Incorrect. That is a change in government.',
          ],
        },
      ],
      revisit:
        'National culture: art, literature (Brown), Webster, classical architecture. West: frontier tensions, shifting Native alliances, ' +
        'Fallen Timbers 1794 → Greenville 1795; California missions. Cotton gin 1793 → slavery grows in the Deep South, antislavery in the North.',
    },
  ],
};

export default pack;
