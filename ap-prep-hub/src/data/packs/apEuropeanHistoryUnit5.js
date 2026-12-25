/**
 * AP European History Unit 5: Conflict, Crisis, and Reaction in the Late 18th
 * Century — study pack.
 *
 * Written against the AP European History CED effective Fall 2026 (topics
 * 5.1–5.9, c. 1648–1815; KC-2.1.III.D, 2.1.IV–V, 2.2.III and 2.3.VI). Its
 * illustrative examples (the Seven Years’ War and the American Revolution; the
 * Civil Constitution of the Clergy; Danton and Marat; the levée en masse; the
 * October march, Olympe de Gouges and the Revolutionary Republican Women;
 * Burke; the Civil Code and the Concordat; Spain, Russia and the German
 * states) are the evidence. Topics 5.4 and 5.6 are split. The quotations
 * (Declaration of the Rights of Man, Sieyès, de Gouges, the levée decree,
 * Robespierre, Burke, Paine) were checked against published translations.
 *
 * Two Apex simulations: estates-lab (voting by order or by head) and
 * russia-lab (the numbers on Charles Minard’s 1869 map, public domain). The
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
  slug: 'ap-european-history/unit-5',
  subject: 'AP European History',
  unit: 'Unit 5: Conflict, Crisis, and Reaction in the Late 18th Century',
  examWeight: '10–15% of the exam',
  intro:
    'Britain and France fight for trade across the world. The cost breaks the French king, and a revolution follows. Napoleon carries its ideas and his own rule across Europe, until Europe unites against him. ' +
    'As you read, keep asking who gained rights, who lost them and who never got them.',
  sections: [
    {
      id: '5.1',
      ced: 'KC-2.1.IV–V, KC-2.2.III, KC-2.3.VI',
      title: 'Context: Europe before the Storm',
      minutes: 5,
      summary:
        'By the 1700s, strong states competed for trade and land, wars were expensive, and new ideas about rights were spreading. These three pressures met in France in 1789.',
      body: String.raw`### Three pressures
| Pressure | Where it came from |
|---|---|
| **War costs money** | Kings kept large armies and fleets, and paid with taxes and loans |
| **Trade is global** | Sugar, enslaved people, cloth and tea made some merchants rich and gave states a reason to fight |
| **Ideas spread** | Locke, Montesquieu and Rousseau had asked where power comes from |

### The old order in 1750
- Most states were **monarchies**, and most people were **peasants**.
- Your rights depended on the group you were born into: clergy, nobles, townspeople or peasants. This is called a **society of orders**.
- Britain and the Dutch Republic were exceptions, with parliaments and strong merchants.

### What this unit adds
- The French Revolution challenged the whole order: king, Church and birth.
- Napoleon said that he defended the Revolution, but he ruled much of Europe by force.
- In reaction came **nationalism**, **Romanticism** and a new conservative peace.`,
      blocks: [
        sort('Which pressure is it?', ['War costs', 'Global trade', 'New ideas'],
          ['A king borrows money to build ships', 'War costs', 'Debt grew with every war.'],
          ['A pamphlet says that power comes from the people', 'New ideas', 'Rousseau and others spread this thought.'],
          ['Merchants in Bordeaux grow rich on sugar', 'Global trade', 'The sugar came from the Caribbean.'],
          ['A tax rises to pay soldiers', 'War costs', 'Wars were paid for by ordinary people.'],
          ['Readers discuss the separation of powers', 'New ideas', 'This is Montesquieu’s idea.'],
          ['Two companies fight over ports in India', 'Global trade', 'Trade rivalry led to war.']),
      ],
      precheck: ask('What does “society of orders” mean?',
        ['Your rights depend on the group you are born into', 'Clergy and nobles had privileges that others didn’t.'],
        ['Everyone obeys the same laws', 'This is what the revolutionaries wanted.'],
        ['The army runs the government', 'It describes social groups, not the military.'],
        ['People choose their own class', 'Birth decided it for most people.']),
      checkpoints: [
        ask('Which context best helps to explain the French Revolution?',
          ['Expensive wars, unequal privileges and new ideas about rights', 'It combines money, society and ideas before 1789.'],
          ['Napoleon’s defeat at Waterloo', 'This came after the Revolution.'],
          ['The rise of factories across France', 'Industry came to France mostly later.'],
          ['The end of all monarchies in Europe', 'Most monarchies survived.']),
        ask('How was Britain different from most of Europe in 1750?',
          ['Its Parliament shared power with the king', 'The settlement of 1689 had limited the monarch.'],
          ['It had no nobles', 'Nobles still sat in the House of Lords.'],
          ['It had no colonies', 'It had many.'],
          ['It had already given every man the vote', 'Only a small part of men could vote.']),
      ],
      revisit:
        'Three pressures: war debt, global trade, ideas about rights. A society of orders gave privileges by birth. Britain had a parliament. The Revolution, Napoleon and a conservative reaction follow.',
    },
    {
      id: '5.2',
      ced: 'KC-2.2.III.A–B',
      title: 'Global Markets and Rival Empires',
      minutes: 7,
      summary:
        'European sea powers fought for Atlantic trade all through the 1700s. In Asia, Portuguese, Dutch, French and British rivalry ended with Britain strongest in India and the Dutch in the East Indies.',
      body: String.raw`### Why trade led to war
Under **mercantilism**, governments thought that one country’s gain was another’s loss. So they passed laws to keep trade for themselves, and used **navies** to protect it.

### The Atlantic
- Caribbean **sugar** islands were worth more to Europe than huge areas of North America.
- The islands depended on **enslaved Africans**. In the 1700s, European ships forced more than **six million** people across the Atlantic. Britain became the largest carrier in this century.
- In 1713 Britain won the **asiento**, the right to sell enslaved people in Spanish America.
- Port cities such as Liverpool, Bristol, Nantes and Bordeaux grew rich.

### Asia
| Power | Result by 1815 |
|---|---|
| **Portugal** | First to arrive, but left with only a few ports, such as Goa and Macau |
| **Dutch Republic** | Controls the **East Indies** (Indonesia) from Batavia |
| **France** | Loses its power in India after 1763 and keeps a few trading posts |
| **Britain** | Dominates **India** through the East India Company |

- The turning point in India was the **Battle of Plassey (1757)**. The Company defeated the ruler of Bengal, who had French support, and in 1765 it won the right to collect Bengal’s taxes.
- A **trading company** now ruled millions of people. This was new.

### Effects in Europe
- Families bought sugar, tea, coffee and cotton cloth.
- Profits paid for ships, banks and insurance.
- Diplomacy followed trade: alliances changed when markets were at risk.`,
      blocks: [
        sort('Who came out ahead?', ['Britain', 'Dutch Republic', 'France', 'Portugal'],
          ['Rules Bengal through a company', 'Britain', 'This followed Plassey and 1765.'],
          ['Controls the spice trade from Batavia', 'Dutch Republic', 'Batavia is today’s Jakarta.'],
          ['Arrives first in India but keeps only a few ports', 'Portugal', 'Goa stayed Portuguese for centuries.'],
          ['Wins the asiento in 1713', 'Britain', 'It could sell enslaved people in Spanish America.'],
          ['Loses its influence in India after 1763', 'France', 'It kept only small trading posts.']),
      ],
      precheck: ask('Why did European states fight over trade in the 1700s?',
        ['They believed one country’s gain was another’s loss', 'This is the logic of mercantilism.'],
        ['They all wanted free trade', 'Free trade was a new idea, argued by Adam Smith.'],
        ['They needed coal from India', 'They wanted cloth, tea and spices.'],
        ['The pope told them to', 'Religion wasn’t the reason for these wars.']),
      checkpoints: [
        ask('What was the long-term result of European rivalry in Asia by 1815?',
          ['Britain dominated India and the Dutch the East Indies', 'France and Portugal kept only small posts.'],
          ['Portugal ruled all of India', 'It held a few ports.'],
          ['France controlled Indonesia', 'The Dutch did.'],
          ['All Europeans left Asia', 'Their power was growing.']),
        ask('How were Caribbean sugar and the slave trade connected?',
          ['Sugar plantations depended on the forced labor of enslaved Africans', 'High profits and high death rates kept the trade going.'],
          ['Sugar was grown by paid workers from Britain', 'Enslaved people did most of the work.'],
          ['The slave trade ended before sugar was planted', 'Both grew together.'],
          ['Sugar was only sold in Africa', 'It went mainly to Europe.']),
      ],
      revisit:
        'Mercantilism made trade a contest. Atlantic: sugar, slavery, asiento 1713. Asia: Portugal first, Dutch in the East Indies, Britain in India after Plassey 1757, France squeezed out.',
    },
    {
      id: '5.3',
      ced: 'KC-2.1.III.D',
      title: 'Britain against France',
      minutes: 7,
      summary:
        'Britain and France fought a series of world wars. Britain replaced France as the greatest European power because it had a stronger navy and could borrow money more cheaply. France won one round and went broke.',
      body: String.raw`### The wars
| War | Result |
|---|---|
| **Seven Years’ War** (1756–1763) | Britain takes Canada and wins in India. France loses most of its empire. |
| **American Revolution** (France joins in 1778) | Britain loses 13 colonies. France gets revenge, and a **huge debt**. |
| **Wars of the French Revolution and Napoleon** (1793–1815) | Britain’s navy rules the seas after Trafalgar (1805). France loses in the end. |

### Why Britain won
- **Money.** Parliament guaranteed the national debt, and the **Bank of England** (1694) managed loans. Lenders trusted Britain, so it paid **lower interest** than France.
- **Taxes.** Britain taxed goods that many people bought. In France, nobles and clergy avoided many taxes.
- **Navy.** Britain is an island and could put its money into ships. France also had to pay for a large army on land.
- **Allies.** Britain paid other states, such as Prussia, to fight on the continent.

### The victory that ruined the winner
France helped the Americans to beat Britain. The war cost a fortune, and in the late 1780s the payments on the debt took about **half** of the king’s spending. So a **success abroad** helped to cause a **revolution at home**. Exam questions like this link.

${steps({
        title: 'Explain ONE way the rivalry between Britain and France led to political change in France.',
        steps: [
          { title: 'Name the event', body: 'France entered the American Revolution in 1778 to weaken Britain.' },
          { title: 'Name the effect', body: 'It paid for the war with loans, and the debt became too large for its tax system.' },
          { title: 'Link to politics', body: 'Because the privileged groups refused new taxes, Louis XVI had to call the Estates-General in 1789, and that meeting opened the way to revolution.' },
        ],
        answer: 'Event, effect, link. The word “because” does the work.',
      })}`,
      blocks: [
        sort('Whose strength or weakness?', ['Britain', 'France'],
          ['Pays low interest because lenders trust Parliament', 'Britain', 'Trust made borrowing cheap.'],
          ['Must pay for a big army and a navy at once', 'France', 'It had long land borders.'],
          ['Privileged groups avoid many taxes', 'France', 'This left the crown short of money.'],
          ['Gains Canada in 1763', 'Britain', 'France gave it up in the Treaty of Paris.'],
          ['Wins in America but goes broke', 'France', 'The debt led to the crisis of 1789.'],
          ['Has a central bank from 1694', 'Britain', 'The Bank of England managed the debt.']),
      ],
      precheck: ask('Which war cost France most of its empire in North America?',
        ['The Seven Years’ War', 'It lost Canada in 1763.'],
        ['The American Revolution', 'France was on the winning side.'],
        ['The Thirty Years’ War', 'It was fought in Europe and ended in 1648.'],
        ['The Hundred Years’ War', 'It ended in 1453.']),
      checkpoints: [
        ask('Why could Britain pay for long wars more easily than France?',
          ['Parliament backed its debt, so lenders asked for lower interest', 'Trust in the government made loans cheaper.'],
          ['It had more people', 'France had about three times as many.'],
          ['It never borrowed money', 'It borrowed a lot, at good rates.'],
          ['Its nobles paid for everything', 'Taxes on goods and loans paid for war.']),
        ask('What was the most important effect of the American Revolution on France?',
          ['The debt pushed the monarchy into a crisis', 'The king had to call the Estates-General.'],
          ['France won back Canada', 'It didn’t.'],
          ['France became a republic in 1783', 'The Republic came in 1792.'],
          ['France and Britain became allies', 'They stayed rivals.']),
      ],
      revisit:
        'Seven Years’ War: Britain gains Canada and India. American Revolution: France wins and goes into debt. Britain’s advantages: trusted debt, taxes on goods, navy, paid allies. Debt links rivalry to 1789.',
    },
    {
      id: '5.4a',
      ced: 'KC-2.1.IV.A',
      title: 'Why France Broke: The Causes of 1789',
      minutes: 9,
      summary:
        'Long-term causes were unequal privileges, a weak monarchy and Enlightenment ideas. Short-term causes were debt, a bad harvest and expensive bread. A quarrel about how to count votes turned the crisis into a revolution.',
      body: String.raw`### Three estates
| Estate | Share of people | Privileges and burdens |
|---|---|---|
| **First:** clergy | under 1% | Collects the tithe and pays little tax |
| **Second:** nobles | about 1% | Best posts, and free from many taxes |
| **Third:** all others | about 98% | Pays most taxes, from poor peasants to rich lawyers (the **bourgeoisie**) |

### Long-term causes
- **Peasants** owed fees to lords and a tenth of the harvest to the Church.
- The **bourgeoisie** had money and education, but birth kept them from honors and power.
- **Enlightenment** ideas gave people words for their anger: rights, nation, citizen.

### Short-term causes
- **Debt**, above all from the American war. Nobles blocked every plan to tax them.
- **Bread.** The harvest of 1788 was terrible. By early 1789 a loaf that fed a family took most of a Paris worker’s daily pay.

### The spark
Louis XVI called the **Estates-General**, which hadn’t met since **1614**. The Third Estate got twice as many deputies, but nobody said how votes would be counted. Try both ways in the simulation.

On **June 17** the Third Estate called itself the **National Assembly**. On June 20 its members were locked out, and in the **Tennis Court Oath** they swore not to leave until France had a constitution.

### Compare two arguments
- **Abbé Sieyès**, *What Is the Third Estate?* (1789): “What is the Third Estate? Everything; but an everything shackled and oppressed.” The people who do the work **are** the nation.
- **The royal princes** wrote to the king in December 1788. They warned that attacks on privilege would endanger **property and the throne**.
- **The point of conflict:** Who is the nation? For Sieyès it is the useful majority. For the princes it is the king and the historic orders.`,
      blocks: [
        sim('estates-lab'),
        sort('Long-term or short-term cause?', ['Long-term', 'Short-term'],
          ['The harvest of 1788 fails', 'Short-term', 'Bread prices jumped within months.'],
          ['Nobles are free from many taxes', 'Long-term', 'This privilege was centuries old.'],
          ['Loans for the American war come due', 'Short-term', 'The debt crisis came in the 1780s.'],
          ['Readers discuss Rousseau and Montesquieu', 'Long-term', 'These ideas had spread for decades.'],
          ['The Estates-General quarrels about voting', 'Short-term', 'This was in May and June 1789.'],
          ['Peasants owe fees to their lords', 'Long-term', 'These were very old duties.']),
      ],
      precheck: ask('Who belonged to the Third Estate?',
        ['Everyone who wasn’t clergy or noble', 'It held peasants, workers, merchants and lawyers.'],
        ['Only the poor', 'It included some rich people.'],
        ['Only peasants', 'Townspeople belonged to it as well.'],
        ['The king’s family', 'The king stood above the estates.']),
      checkpoints: [
        ask('Why did the Third Estate demand one vote for each deputy?',
          ['Voting by estate let the two privileged estates win 2 to 1', 'With one vote per deputy, a few supporters were enough.'],
          ['It had fewer deputies than the nobles', 'It had about twice as many.'],
          ['The king had asked for it', 'He avoided the question.'],
          ['It wanted to protect the Church', 'It wanted equal taxes and rights.']),
        ask('Sieyès and the royal princes disagreed most about',
          ['who makes up the nation', 'One says the working majority, the other the king and the old orders.'],
          ['whether France had a debt', 'Both knew that it did.'],
          ['whether to fight Britain', 'This wasn’t the subject.'],
          ['the price of bread', 'They argued about privilege and power.']),
      ],
      revisit:
        'Long term: estates, peasant dues, shut-out bourgeoisie, Enlightenment. Short term: debt, 1788 harvest, bread, the voting quarrel. June 1789: National Assembly and Tennis Court Oath. Sieyès: the Third Estate is everything.',
    },
    {
      id: '5.4b',
      ced: 'KC-2.1.IV.B, KC-2.1.IV.E',
      title: 'The Liberal Phase, 1789–1792',
      minutes: 8,
      summary:
        'The first phase made France a constitutional monarchy, ended privileges of birth and put the Church under the state. Crowds and women pushed it forward, but only some people gained political rights.',
      body: String.raw`### 1789, month by month
- **July 14:** a Paris crowd takes the **Bastille**, a royal prison and weapons store.
- **Summer:** in the **Great Fear**, peasants attack manors and burn the lists of what they owe.
- **August 4:** the Assembly ends **hereditary privileges**.
- **August 26:** the **Declaration of the Rights of Man and of the Citizen**.
- **October 5–6:** thousands of women march to **Versailles** about bread. They bring the royal family back to Paris.

### What changed
| Area | Action |
|---|---|
| **Government** | The **Constitution of 1791** keeps the king but gives lawmaking to an elected assembly |
| **Vote** | Only men who pay enough tax are “active” citizens |
| **Church** | Its land is sold to pay the debt. Under the **Civil Constitution of the Clergy** (1790), voters elect priests and the state pays them |
| **Map** | Old provinces give way to 83 equal **departments** |

The Civil Constitution was a turning point. About half of the parish priests refused to swear loyalty to it, and many **religious peasants** turned against the Revolution.

### The Declaration and its answer
- **1789:** “Men are born and remain free and equal in rights.”
- **Olympe de Gouges, 1791:** “Woman is born free and remains equal to man in rights.” She also wrote that a woman who can mount the scaffold should be able to mount the speaker’s platform.
- **Why copy the text?** By changing one word, she shows who was left out.

### The king loses trust
In June **1791** Louis XVI tried to flee and was caught at **Varennes**. In April 1792 France went to war with Austria. In August a crowd stormed the palace, and in September France became a **republic**.`,
      blocks: [
        timeline('From meeting to republic', [
          [1, 'The Third Estate calls itself the National Assembly', 'June 1789'],
          [2, 'A crowd takes the Bastille', 'July 1789'],
          [3, 'The Assembly ends hereditary privileges', 'August 1789'],
          [4, 'Women march to Versailles', 'October 1789'],
          [5, 'Civil Constitution of the Clergy', 'July 1790'],
          [6, 'The king is caught at Varennes', 'June 1791'],
          [7, 'France becomes a republic', 'September 1792'],
        ]),
        sort('Who gained, and who was left out?', ['Gained by 1791', 'Left out in 1791'],
          ['Peasants who owed fees because of their lord’s privilege', 'Gained by 1791', 'Many old duties ended.'],
          ['Women who wanted to vote', 'Left out in 1791', 'De Gouges protested against this.'],
          ['Rich men of the bourgeoisie', 'Gained by 1791', 'They could vote and hold office.'],
          ['Men too poor to pay much tax', 'Left out in 1791', 'They were “passive” citizens.'],
          ['Enslaved people in the colonies', 'Left out in 1791', 'Slavery continued until 1794.'],
          ['Protestants and Jews in France', 'Gained by 1791', 'They received civil rights between 1789 and 1791.']),
      ],
      precheck: ask('What kind of government did the Constitution of 1791 create?',
        ['A constitutional monarchy', 'The king stayed, but an elected assembly made the laws.'],
        ['A republic without a king', 'This came in September 1792.'],
        ['An absolute monarchy', 'This is what it ended.'],
        ['A military empire', 'Napoleon became emperor in 1804.']),
      checkpoints: [
        ask('Why did the Civil Constitution of the Clergy divide France?',
          ['It put the Church under the state, and many priests and peasants refused it', 'Religion turned many people against the Revolution.'],
          ['It made every citizen a priest', 'It made priests state employees.'],
          ['It gave more land to the Church', 'Church land was taken and sold.'],
          ['It brought back the tithe', 'The tithe had been ended.']),
        ask('What is the main argument of Olympe de Gouges?',
          ['The rights of man must belong to women too', 'She rewrote the Declaration to show the gap.'],
          ['France should return to absolute monarchy', 'She argued about equal rights.'],
          ['Women should stay out of politics', 'She said the opposite.'],
          ['The Declaration has too many rights', 'She wanted to extend them.']),
      ],
      revisit:
        '1789: Bastille, Great Fear, end of privileges, Declaration, women’s march. 1790: Church under the state. 1791: constitution, voting by wealth, Varennes. De Gouges asks for women’s rights. Republic in September 1792.',
    },
    {
      id: '5.4c',
      ced: 'KC-2.1.IV.C–E',
      title: 'The Radical Phase and the Terror',
      minutes: 9,
      summary:
        'Under war and rebellion, the Jacobins executed the king, fixed prices, attacked the Church and used terror. They raised the first mass army. Women were active at first, but were shut out of politics by the end of 1793.',
      body: String.raw`### Why it turned radical
In 1793 the Republic faced **war** with most of Europe, **revolt** in the Vendée in the west, and **hunger** in the cities. The working people of Paris, the ***sans-culottes***, demanded action.

### What the Jacobins did
| Problem | Answer |
|---|---|
| The king | **Louis XVI** is executed in January 1793 |
| Enemies at home | The **Committee of Public Safety**, led by **Robespierre**, and the **Reign of Terror** (1793–94) |
| Hunger | The **Maximum** fixes prices and wages |
| Invasion | The ***levée en masse***, a mass draft (August 1793) |
| The Church | **De-Christianization**: churches close, and a new calendar has no Sundays |

### Three voices
- **Marat** used his newspaper to call for the death of “traitors.” Charlotte Corday killed him in his bath.
- **Danton** helped to build the Republic and later asked for mercy. He was executed.
- **Robespierre:** “Terror is nothing other than justice, prompt, severe, inflexible.”

### Who died?
Courts sentenced about **17,000** people to death, and many more died without trial. Most weren’t nobles. By one historian’s count, about **85%** came from the old Third Estate, because the Terror hit hardest where there was civil war.

### A nation in arms
The decree of 1793 gave everyone a job: “The young men shall go to battle; the married men shall forge arms.” Women were to make tents and clothing. War was no longer only a matter for kings. The huge army drove back the invaders and carried the Revolution **into the rest of Europe**.

### Women
In 1793 the **Society of Revolutionary Republican Women** asked for price controls and the right to carry arms. In October the government **closed all women’s clubs**, and in November **Olympe de Gouges** was executed. Easier divorce and equal inheritance remained for a time, but citizenship was for men.

### The end
In July 1794 other leaders feared that they were next. They arrested Robespierre and executed him. The **Directory** (1795–99) followed: moderate, corrupt and dependent on the army.`,
      blocks: [
        sort('Liberal phase or radical phase?', ['Liberal phase (1789–1792)', 'Radical phase (1792–1794)'],
          ['Declaration of the Rights of Man', 'Liberal phase (1789–1792)', 'It was adopted in August 1789.'],
          ['Prices and wages are fixed', 'Radical phase (1792–1794)', 'This was the Maximum.'],
          ['The king shares power with an assembly', 'Liberal phase (1789–1792)', 'This was the Constitution of 1791.'],
          ['A new calendar without Sundays', 'Radical phase (1792–1794)', 'It was part of de-Christianization.'],
          ['All young men are called to the army', 'Radical phase (1792–1794)', 'The levée en masse came in 1793.'],
          ['Provinces become departments', 'Liberal phase (1789–1792)', 'France got 83 departments in 1790.']),
        { type: 'flashcards', cards: [
          { front: 'Jacobins', back: 'The radical political club that led the Republic in 1793–94' },
          { front: 'Sans-culottes', back: 'Working people of Paris who pushed for lower prices and direct action' },
          { front: 'Committee of Public Safety', back: 'The small group that ran France during the Terror. Robespierre was its best-known member' },
          { front: 'Levée en masse', back: 'The mass draft of August 1793, which gave the whole nation a role in the war' },
          { front: 'De-Christianization', back: 'Closing churches and replacing Christian customs with new ones, such as the revolutionary calendar' },
          { front: 'Directory', back: 'The weak government of 1795–99, which Napoleon overthrew' },
        ] },
      ],
      precheck: ask('What was the Committee of Public Safety?',
        ['The small group that governed during the Terror', 'It was created in 1793 to save the Republic.'],
        ['A police force that protected the king', 'The king was already dead.'],
        ['A hospital for wounded soldiers', 'It was a political body.'],
        ['A club for women', 'Women’s clubs were closed in 1793.']),
      checkpoints: [
        ask('Which evidence best supports the claim that the Terror was a response to danger?',
          ['It was harshest in areas of civil war and near the front', 'Place and time match the threats to the Republic.'],
          ['Only nobles were executed', 'Most victims came from the old Third Estate.'],
          ['It began before the war', 'War started in 1792 and the Terror in 1793.'],
          ['It ended when the king came back', 'Louis XVI had been executed in 1793.']),
        ask('How did the levée en masse change war?',
          ['It made war the job of a whole nation of citizens', 'Armies grew far larger, and civilians had roles as well.'],
          ['It replaced soldiers with paid foreigners', 'It drafted French men.'],
          ['It ended the war at once', 'Fighting went on for years.'],
          ['It allowed only nobles to lead', 'Talent now opened careers in the army.']),
      ],
      revisit:
        'War, revolt and hunger led to the Jacobins: king executed, Terror, Maximum, de-Christianization, mass draft. About 17,000 death sentences, mostly commoners. Women’s clubs closed in 1793. Robespierre fell in July 1794.',
    },
    {
      id: '5.5',
      ced: 'KC-2.1.IV.F–G',
      title: 'Haiti, Burke and the World’s Reaction',
      minutes: 8,
      summary:
        'Enslaved people in Saint-Domingue used the ideals of 1789 to win their own freedom, and Haiti became independent in 1804. In Europe, some admired the Revolution and others, such as Burke, condemned its violence.',
      body: String.raw`### Saint-Domingue becomes Haiti
Saint-Domingue was France’s richest colony. About **500,000 enslaved people** grew sugar and coffee for about 30,000 to 40,000 whites. A group of about the same size was free people of color.

- **1791:** a great revolt begins. The rebels use the language of rights, and also African religion and military experience.
- **1794:** France **abolishes slavery** in its colonies, mainly because the rebels had already ended it in practice.
- **Toussaint L’Ouverture**, once enslaved, becomes the leader. He fights off British and Spanish armies and writes a constitution.
- **1802:** Napoleon sends an army to take control and brings back slavery in other colonies. L’Ouverture is tricked, arrested and dies in a French prison.
- **January 1, 1804:** after the French are defeated, **Haiti** declares independence. It is the first state created by a successful revolt of enslaved people.

**Why it matters:** the revolt tested the word *all*. If men are born free, can France own people?

### Two British readers
| Edmund Burke, 1790 | Thomas Paine, 1791 |
|---|---|
| **Condemns** the Revolution | **Defends** it |
| Society grows slowly, like a contract between the dead, the living and the unborn | Each generation can choose its own government |
| “The age of chivalry is gone.” | “He pities the plumage, but forgets the dying bird.” |

Paine means that Burke cries for the queen’s fine feathers and not for the hungry people. Burke’s book became a foundation of modern **conservatism**. Notice the date: Burke wrote **before** the Terror. When it came, many readers thought that he had been right.

### Use evidence as links
${steps({
        title: 'How did the French Revolution influence ideas outside France?',
        steps: [
          { title: 'Claim', body: 'The Revolution’s ideas spread in two opposite ways: they gave the oppressed a language of rights, and they made elites defend tradition.' },
          { title: 'Evidence 1', body: 'In Saint-Domingue, enslaved people claimed the liberty of 1789, and in 1794 France had to abolish slavery.' },
          { title: 'Evidence 2', body: 'In Britain, Burke argued that tearing down old institutions would lead to violence.' },
          { title: 'Connect them', body: 'Both took the claim of universal rights seriously. One group used it, and the other feared it.' },
        ],
        answer: 'The last step explains a relationship between two pieces of evidence, which is the skill for this topic.',
      })}`,
      blocks: [
        sort('Inspired or opposed?', ['Inspired by the Revolution', 'Opposed to the Revolution'],
          ['L’Ouverture leads formerly enslaved soldiers', 'Inspired by the Revolution', 'He claimed liberty for all.'],
          ['Burke defends tradition and gradual change', 'Opposed to the Revolution', 'He feared violence.'],
          ['Paine writes “Rights of Man”', 'Inspired by the Revolution', 'He answered Burke.'],
          ['Austria and Prussia promise to help Louis XVI', 'Opposed to the Revolution', 'Kings feared that it would spread.'],
          ['Wollstonecraft asks for the rights of woman', 'Inspired by the Revolution', 'She used its logic in 1792.'],
          ['Peasants in the Vendée fight for Church and king', 'Opposed to the Revolution', 'They rose in 1793.']),
      ],
      precheck: ask('What was special about the Haitian Revolution?',
        ['Enslaved people won their freedom and founded a state', 'No other revolt of enslaved people did this.'],
        ['It was led by French nobles', 'L’Ouverture and other formerly enslaved men led it.'],
        ['It ended without fighting', 'It was a long and bloody war.'],
        ['It took place in Africa', 'Saint-Domingue is in the Caribbean.']),
      checkpoints: [
        ask('Why did France abolish slavery in its colonies in 1794?',
          ['The revolt had already ended slavery in practice, and France needed allies there', 'Ideals mattered, but pressure from the rebels was decisive.'],
          ['Napoleon was against slavery', 'He brought it back in 1802.'],
          ['Plantation owners asked for it', 'They fought to keep slavery.'],
          ['Sugar no longer sold', 'Sugar was still very valuable.']),
        ask('What would Burke most likely say about the Declaration of the Rights of Man?',
          ['Abstract rights are dangerous when they destroy institutions that grew over time', 'He trusted tradition more than theory.'],
          ['It didn’t go far enough', 'This would be closer to de Gouges.'],
          ['Every generation should start again', 'This is close to Paine.'],
          ['Rights come from the general will', 'This is Rousseau’s language.']),
      ],
      revisit:
        'Saint-Domingue: revolt 1791, abolition 1794, L’Ouverture, Haiti independent 1804. Burke 1790: tradition, slow change. Paine 1791: rights and choice. The same ideas inspired some people and frightened others.',
    },
    {
      id: '5.6a',
      ced: 'KC-2.1.V.A',
      title: 'Napoleon at Home: Reform without Freedom',
      minutes: 7,
      summary:
        'Napoleon kept equality before the law, careers open to talent and an efficient state. He took away free speech, real elections and many rights of women. He looked like the choice of the people but ruled alone.',
      body: String.raw`### From general to emperor
- **1799:** he overthrows the Directory and becomes **First Consul**.
- **1804:** he crowns himself **emperor**.
- At each step he holds a **plebiscite**, a yes-or-no vote of the people. The results were changed to look better, so it was a **façade** of democracy.

### What he built
| Reform | What it did |
|---|---|
| **Civil Code** (1804) | One law for all of France: equality of men before the law, property, no privileges of birth |
| **Concordat of 1801** | Peace with the pope. The state still names bishops and keeps the Church lands that were sold |
| **Careers open to talent** | Jobs and medals go by merit, not by birth |
| **Schools** (*lycées*) | State high schools train officials and officers |
| **Central bureaucracy** | A **prefect** sent from Paris runs each department |

### What he took away
- **Press:** he closed most newspapers in Paris and used **censorship**.
- **Privacy:** **secret police** watched critics.
- **Women:** the Civil Code told wives to **obey** their husbands and made divorce harder for them.
- **Freedom in the colonies:** he brought back slavery in 1802.

### Tyrant or liberator?
Don’t choose one word and stop. A strong answer shows the exchange: **order and equality** for men, paid for with **liberty**.`,
      blocks: [
        sort('Keeps the Revolution, or breaks with it?', ['Keeps the Revolution', 'Breaks with it'],
          ['One law for all men', 'Keeps the Revolution', 'Privileges of birth stayed abolished.'],
          ['Censorship of newspapers', 'Breaks with it', 'The Declaration had promised free speech.'],
          ['Officers rise by talent', 'Keeps the Revolution', 'Birth no longer decides.'],
          ['One man crowned as emperor', 'Breaks with it', 'France had ended the monarchy in 1792.'],
          ['Church lands stay with their buyers', 'Keeps the Revolution', 'The Concordat accepted the sales.'],
          ['Slavery brought back in the colonies', 'Breaks with it', 'France had abolished it in 1794.']),
      ],
      precheck: ask('What did “careers open to talent” mean?',
        ['Jobs went to able men, whatever their birth', 'This kept a promise of 1789.'],
        ['Only artists could work for the state', '“Talent” means ability here.'],
        ['Women could become officers', 'Women stayed excluded.'],
        ['Nobles kept the best posts by law', 'This was the old system.']),
      checkpoints: [
        ask('Why are Napoleon’s plebiscites called a façade?',
          ['They looked democratic, but the results were controlled', 'Voters couldn’t choose another leader.'],
          ['Only nobles could vote', 'Many men could vote, but it had no real effect.'],
          ['They removed him from power', 'They confirmed his power.'],
          ['They were held only in the colonies', 'They were held in France.']),
        ask('How did the Civil Code affect women?',
          ['It put wives under the authority of their husbands', 'Equality before the law was meant for men.'],
          ['It gave them the vote', 'No woman could vote.'],
          ['It didn’t mention families', 'Family law was a large part of it.'],
          ['It opened state schools to them equally', 'The lycées were for boys.']),
      ],
      revisit:
        'Kept: Civil Code, merit, schools, central state, Church lands sold. Lost: free press, real votes, women’s rights, freedom in the colonies. Plebiscites were a façade. Order and equality for men, less liberty.',
    },
    {
      id: '5.6b',
      ced: 'KC-2.1.V.B–C',
      title: 'Napoleon’s Empire and the Nations’ Revolt',
      minutes: 9,
      summary:
        'New tactics gave Napoleon control of much of Europe and spread revolutionary reforms. But French taxes, drafts and rulers created nationalism. Spain, the German states and Russia turned against him.',
      body: String.raw`### Why he won
- **Mass armies** of citizens, inherited from the levée en masse
- **Speed:** divisions march apart, live off the land and join for battle
- **Focus:** he attacks the enemy’s army and wins in one big battle, as at **Austerlitz (1805)**

### What he brought to Europe
| For | Against |
|---|---|
| The Civil Code, the end of serfdom and of noble privilege in many places | Taxes and soldiers for France |
| Fewer, larger German states, and the end of the **Holy Roman Empire (1806)** | His brothers and friends as kings |
| Religious toleration | The **Continental System**, a ban on British trade that hurt Europe’s ports |

### Nations answer
- **Spain, from 1808:** small groups attack the French and disappear. This **guerrilla** (“little war”) ties down a huge army for years.
- **German states:** writers such as Fichte call on Germans to feel like **one people**. Students protest and volunteer. Prussia reforms its army and ends serfdom.
- **Russia, 1812:** the tsar leaves the Continental System, and Napoleon invades. The Russians go back and burn everything. This is **scorched earth**.

### What destroyed the army in Russia?
Most people say “winter.” Check it in the simulation, which uses the numbers of a famous map from 1869. Write down how many men were gone **before** the first hard frost.

### The end
In 1813 a great coalition wins at **Leipzig**. Napoleon is sent to Elba, comes back for the **Hundred Days**, and loses at **Waterloo** on June 18, 1815.

**The irony:** the French had taught Europe that a nation is a people with rights. Other peoples used the same idea against France.`,
      blocks: [
        sim('russia-lab'),
        sort('Which place answered this way?', ['Spain', 'German states', 'Russia'],
          ['Burns its own fields and stores', 'Russia', 'This is scorched earth.'],
          ['Small bands attack and vanish', 'Spain', 'The word guerrilla comes from here.'],
          ['Students and writers call for one people', 'German states', 'They built a national feeling.'],
          ['Leaves the Continental System and is invaded', 'Russia', 'This led to the campaign of 1812.'],
          ['Ends serfdom and rebuilds the army after defeat', 'German states', 'These were Prussia’s reforms.'],
          ['Fights against Napoleon’s brother as king', 'Spain', 'Joseph Bonaparte became king in 1808.']),
      ],
      precheck: ask('What was the Continental System?',
        ['A ban on trade between Europe and Britain', 'Napoleon hoped to ruin Britain’s economy.'],
        ['A new set of roads', 'It was an economic weapon.'],
        ['A plan to share power among kings', 'Napoleon wanted control.'],
        ['A system of schools', 'Those were the lycées.']),
      checkpoints: [
        ask('Which statement about the campaign of 1812 is best supported by Minard’s numbers?',
          ['Most of the main army was gone before the hard frost began', 'Heat, hunger, disease, desertion and battle came first.'],
          ['The army lost almost nobody until December', 'It had shrunk by about 70% when it reached Moscow.'],
          ['The Russians destroyed the army in one battle', 'Losses happened along the whole road.'],
          ['The army grew on the way to Moscow', 'It fell from 340,000 to about 100,000.']),
        ask('How did Napoleon’s rule help to create nationalism?',
          ['People united against foreign rule, taxes and drafts', 'Shared resistance made them feel like one nation.'],
          ['He asked each nation to leave his empire', 'He tried to hold them.'],
          ['He banned the French language', 'French rule spread it.'],
          ['He gave every people a free parliament', 'He put relatives and allies in charge.']),
      ],
      revisit:
        'Mass armies and speed won Europe. Reforms spread, but taxes, drafts and the Continental System angered people. Spain: guerrilla. German states: national feeling. Russia: scorched earth, most losses before the frost. Waterloo 1815.',
    },
    {
      id: '5.7',
      ced: 'KC-2.1.V.D',
      title: 'The Congress of Vienna',
      minutes: 7,
      summary:
        'The powers that beat Napoleon met in 1814–1815 to restore the balance of power and prevent new revolutions. The peace between the great powers lasted long, but it ignored nationalism and liberal ideas.',
      body: String.raw`### Who decided
**Metternich** (Austria), **Castlereagh** (Britain), Tsar **Alexander I** (Russia), Prussia, and **Talleyrand**, who won defeated France a seat at the table.

### Three principles
| Principle | Example |
|---|---|
| **Legitimacy:** bring back the old ruling families | The **Bourbons** return in France and Spain |
| **Balance of power:** no state may dominate | Prussia gains land on the **Rhine**, and Austria gains in Italy |
| **Containment:** put strong neighbors around France | A larger **Kingdom of the Netherlands** |

France went back to its old borders, but it wasn’t destroyed. The winners wanted a stable France, not one that seeks revenge.

### What they ignored
- **Poles, Italians, Belgians and Germans** weren’t asked. The new **German Confederation** had 39 states and no real unity.
- Demands for constitutions looked like the first step to a new 1789.

### Was it a success?
- **Yes:** there was no war among **all** the great powers until 1914. They agreed to meet when a crisis came (the **Concert of Europe**).
- **No:** revolutions broke out in 1820, 1830 and 1848.

### Support, modify or refute
A claim says: *“The Congress of Vienna turned back the clock to 1788.”*
- **Supports it:** the Bourbon kings return.
- **Modifies it:** Louis XVIII keeps the Civil Code and accepts a parliament.
- **Refutes it:** the Holy Roman Empire, with its more than 300 states, never comes back.`,
      blocks: [
        sort('Support, modify or refute? “Vienna turned back the clock.”', ['Supports', 'Modifies', 'Refutes'],
          ['A Bourbon king rules France again', 'Supports', 'The old family is back.'],
          ['The new king keeps the Civil Code', 'Modifies', 'An old dynasty, but with a reform of the Revolution.'],
          ['The Holy Roman Empire isn’t restored', 'Refutes', 'A main part of the old order is gone for good.'],
          ['The pope gets back his lands in Italy', 'Supports', 'An old state returns.'],
          ['Spain’s king returns and ends the constitution of 1812', 'Supports', 'Absolute rule comes back.'],
          ['France has a king and also a parliament', 'Modifies', 'It is a restoration with limits.']),
      ],
      precheck: ask('What was the main goal of the Congress of Vienna?',
        ['To restore a balance of power and prevent revolution', 'Stability came first.'],
        ['To punish France by dividing it', 'France kept its old borders.'],
        ['To give every nation its own state', 'National wishes were mostly ignored.'],
        ['To spread the ideas of 1789', 'The powers wanted to contain them.']),
      checkpoints: [
        ask('Why did the Congress enlarge Prussia and the Netherlands?',
          ['To put stronger states next to France', 'This is containment.'],
          ['To reward their revolutions', 'The Congress opposed revolutions.'],
          ['To weaken Britain', 'Britain supported the plan.'],
          ['To unite Germany', 'Germany stayed divided into 39 states.']),
        ask('Which fact best supports the view that the settlement was a success?',
          ['No war involved all the great powers until 1914', 'It shows that the balance worked for a long time.'],
          ['Revolutions broke out in 1830 and 1848', 'This shows its limits.'],
          ['Poles had no independent state', 'This shows what it ignored.'],
          ['Metternich was Austrian', 'This says nothing about success.']),
      ],
      revisit:
        'Vienna 1814–1815: legitimacy, balance of power, containment of France. Bourbons back, Prussia on the Rhine, bigger Netherlands, German Confederation. Long peace among great powers, but nationalism and liberalism were ignored.',
    },
    {
      id: '5.8',
      ced: 'KC-2.3.VI.A–D',
      title: 'Romanticism and the Power of Feeling',
      minutes: 7,
      summary:
        'Romantics said that reason alone can’t explain human life. They turned to emotion, nature, faith and the nation. Revolution and war showed how strong the feelings of a whole people could be.',
      body: String.raw`### Rousseau opens the door
**Rousseau** was a man of the Enlightenment, but he doubted that reason makes people good. **Feelings and conscience** guide us to improve ourselves and society, he said. His books made readers cry, and they were proud of it.

### Two ways to see the world

| Enlightenment | Romanticism |
|---|---|
| Reason | Emotion and imagination |
| Nature is a **machine** with laws | Nature is **alive**, wild and holy |
| What is true for all people | What is special in each person and people |
| Greece and Rome as models | The Middle Ages, folk tales, faraway places |

### Who to name
- **Goethe:** his young hero Werther (1774) feels too much to live. Readers across Europe copied his clothes.
- **Wordsworth:** in 1800 he called good poetry “the spontaneous overflow of powerful feelings.”
- **Beethoven:** he first linked his Third Symphony to Napoleon, then removed the name when Napoleon became emperor.
- **Goya:** *The Third of May 1808* shows terrified Spaniards before a French firing squad. The soldiers have no faces.

### Faith comes back
**John Wesley** founded **Methodism** in Britain. He preached in fields to miners and workers, and said that faith is something you **feel** in the heart. This religious revival went together with the Romantic spirit.

### Feeling and politics
Festivals, songs such as the *Marseillaise* and mass armies showed the **emotional power** of the nation. After 1789, no ruler could ignore it.

**Don’t say “Romantics hated reason.”** Many were educated in it. They said that it wasn’t **enough**.`,
      blocks: [
        sort('Enlightenment or Romanticism?', ['Enlightenment', 'Romanticism'],
          ['A storm at sea shows how small we are', 'Romanticism', 'Wild nature creates strong feeling.'],
          ['An encyclopedia puts all knowledge in order', 'Enlightenment', 'Diderot wanted to spread useful knowledge.'],
          ['Brothers collect old folk tales', 'Romanticism', 'They looked for the spirit of a people.'],
          ['A writer looks for laws of society', 'Enlightenment', 'Montesquieu did this.'],
          ['A preacher asks workers to feel their faith', 'Romanticism', 'Wesley’s revival fits this spirit.'],
          ['A poem describes ruins of an old abbey', 'Romanticism', 'The medieval past fascinated Romantics.']),
      ],
      precheck: ask('What did Romantics value most?',
        ['Emotion, imagination and nature', 'They thought reason alone was not enough.'],
        ['Mathematics and machines', 'This is closer to the Scientific Revolution.'],
        ['Strict rules from ancient Rome', 'This is Neoclassicism.'],
        ['Trade and low prices', 'These are economic ideas.']),
      checkpoints: [
        ask('Why is Methodism often linked with Romanticism?',
          ['Both stress personal feeling over cold reason', 'Wesley preached a faith of the heart.'],
          ['Wesley was a painter', 'He was a preacher.'],
          ['Both wanted to end religion', 'Methodism was a revival of religion.'],
          ['Both were led by Napoleon', 'Neither was.']),
        ask('How does Goya’s “The Third of May 1808” connect Romanticism and nationalism?',
          ['It uses strong emotion to show a people suffering under foreign rule', 'We feel with the victims, who stand for Spain.'],
          ['It shows calm heroes from ancient Rome', 'This would be Neoclassical.'],
          ['It celebrates the French army', 'The soldiers are faceless killers.'],
          ['It explains the laws of motion', 'It is a painting about feeling and war.']),
      ],
      revisit:
        'Rousseau: feeling improves us. Romantics: emotion, wild nature, the medieval past, the nation. Goethe, Wordsworth, Beethoven, Goya. Wesley’s Methodism: faith of the heart. Mass politics showed the power of emotion.',
    },
    {
      id: '5.9',
      ced: 'KC-2.1, KC-2.2, KC-2.3',
      title: 'Continuity and Change: Writing the Argument',
      minutes: 8,
      summary:
        'This topic is about continuity and change. Decide what was really different in 1815, what stayed the same, and for whom.',
      body: String.raw`### What changed, 1648–1815?
| Area | 1648 | 1815 |
|---|---|---|
| **Power** | Comes from God and birth | Must at least claim to serve the nation |
| **Law** | Differs by estate | One code for all men in much of Europe |
| **War** | Paid armies of kings | Mass armies of citizens |
| **First power** | Spain falls, France rises | Britain leads at sea and in trade |

### What stayed?
- **Kings** ruled almost everywhere in 1815.
- **Peasants** were still the majority.
- **Women** had no vote and fewer rights than they had for a moment in 1793.
- **Slavery** went on in most colonies.

### Look for the pattern
Connect events that look separate: rivalry → war → **debt** → crisis → revolution → war → **nationalism** → a conservative peace. Each step is a cause of the next.

${steps({
        title: 'Evaluate the extent to which the French Revolution changed European politics by 1815.',
        steps: [
          { title: 'Context', body: 'In the 1700s, wars for trade left kings in debt while Enlightenment writers asked where power comes from.' },
          { title: 'Thesis', body: 'Although kings returned to their thrones in 1815, the Revolution changed politics deeply, because rulers now had to deal with written laws, mass armies and the idea of the nation.' },
          { title: 'Evidence of change', body: 'The Bourbon king kept Napoleon’s Civil Code and accepted a parliament.' },
          { title: 'Evidence of continuity', body: 'At Vienna, a few men from old families drew the borders and didn’t ask Poles or Italians.' },
          { title: 'Complexity', body: 'So the change was greater in ideas than in who held power, and that gap led to the revolutions of 1830 and 1848.' },
        ],
        answer: 'The essay weighs change against continuity and explains why both are true.',
      })}`,
      blocks: [
        sort('Change or continuity by 1815?', ['Change', 'Continuity'],
          ['Nobles in France no longer have legal privileges', 'Change', 'The Civil Code stayed in force.'],
          ['Most Europeans work on the land', 'Continuity', 'Industry had only begun in Britain.'],
          ['Peoples begin to see themselves as nations', 'Change', 'Napoleon’s wars made this stronger.'],
          ['Women can’t vote', 'Continuity', 'Revolution and restoration both kept them out.'],
          ['Britain has replaced France as the first power', 'Change', 'This followed a century of wars.'],
          ['Old families rule from Madrid to Vienna', 'Continuity', 'Legitimacy brought many of them back.']),
        timeline('The whole unit', [
          [1713, 'Britain wins the asiento', '1713'],
          [1763, 'France loses Canada', '1763'],
          [1778, 'France joins the American war', '1778'],
          [1789, 'The Bastille falls', '1789'],
          [1793, 'The Terror begins', '1793'],
          [1804, 'Haiti is independent, and Napoleon becomes emperor', '1804'],
          [1812, 'Napoleon invades Russia', '1812'],
          [1815, 'The Congress of Vienna ends', '1815'],
        ]),
      ],
      precheck: ask('What does a continuity-and-change question ask you to do?',
        ['Weigh what became different against what stayed the same', 'You need evidence for both sides.'],
        ['List all events in order', 'A list isn’t an argument.'],
        ['Compare two countries in one year', 'This is comparison.'],
        ['Name only the causes of an event', 'This is causation.']),
      checkpoints: [
        ask('Which thesis is strongest?',
          ['Although kings returned in 1815, the Revolution lastingly changed law and the idea of the nation', 'It makes a claim, admits a limit and names areas of change.'],
          ['The French Revolution was a very important event', 'It is too general.'],
          ['The French Revolution began in 1789', 'This is a fact.'],
          ['In this essay I will write about change', 'This announces a topic.']),
        ask('Which link best connects the rivalry with Britain to the Congress of Vienna?',
          ['War debt led to revolution, revolution led to Napoleon, and his defeat led to the Congress', 'Each step causes the next.'],
          ['Both happened in Europe', 'This is true but explains nothing.'],
          ['Britain and France were always friends', 'They were rivals.'],
          ['The Congress caused the Seven Years’ War', 'The war came first, in 1756.']),
      ],
      revisit:
        'Change: nation, one law for men, mass armies, Britain first. Continuity: kings, peasants, no vote for women, slavery. Chain: rivalry, debt, revolution, Napoleon, nationalism, Vienna. Thesis: claim, limit, reasons.',
    },
  ],
};

export default pack;
