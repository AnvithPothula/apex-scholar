/**
 * AP European History Unit 2: Age of Reformation — study pack.
 *
 * Written against the AP European History CED effective Fall 2026 (topics
 * 2.1–2.8, c. 1450–1648; KC-1.1, 1.2, 1.4 and 1.5). Its illustrative examples
 * (Huguenots, Puritans, nobles in Poland; the French wars; Teresa of Ávila,
 * the Ursulines, the Index; charivari and Carnival; El Greco, Gentileschi,
 * Bernini, Rubens) are the evidence. Topics 2.2, 2.4 and 2.6 are split in two.
 * The Luther quotation is public domain.
 *
 * One Apex simulation: pamphlet-lab (print, rulers and the spread of ideas).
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
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });

const pack = {
  slug: 'ap-european-history/unit-2',
  subject: 'AP European History',
  unit: 'Unit 2: Age of Reformation',
  examWeight: '10–15% of the exam',
  intro:
    'In 1500, almost everyone in western Europe belonged to one Church. By 1648, there were many, and Europe had fought over a century of wars about it. ' +
    'This unit explains how that happened, and why religion and politics are so hard to pull apart.',
  sections: [
    {
      id: '2.1',
      ced: 'KC-1.2, KC-1.4, KC-1.5',
      title: 'The World Before the Reformation',
      minutes: 4,
      summary:
        'Around 1500 the Church was rich, powerful and widely criticized. Humanists, printers and ambitious rulers made it possible for a protest about indulgences to split Europe.',
      body: String.raw`### Why people were unhappy with the Church
- **Indulgences:** payments that were said to shorten time in purgatory
- **Simony:** buying and selling Church offices
- **Pluralism and absenteeism:** one man held several offices and never visited some of them

Reformers had complained before. **Jan Hus** was burned for it in Bohemia in 1415. So why did protest succeed in 1517?

### What was different this time
| Change | How it helped reformers |
|---|---|
| **Humanism** | Scholars read the Bible in Greek and Hebrew and found mistakes in the Church's Latin version |
| **Printing** | Ideas spread faster than anyone could stop them |
| **Stronger rulers** | Some princes wanted Church land, money and control |
| **A weak center** | The Holy Roman Empire had hundreds of states, and the emperor couldn't control them all |

### What stayed the same
Most people still farmed. Family, village and rank still shaped their lives. Nearly everyone still believed that religion and government belonged together. That is why a change in one shook the other.`,
      blocks: [],
      precheck: ask('What was an indulgence?',
        ['A payment said to reduce punishment for sin after death', 'Selling them set off Luther’s protest.'],
        ['A tax paid by peasants to their lord', 'That was a manorial due.'],
        ['A Bible translated into German', 'That is a vernacular Bible.'],
        ['A meeting of all the bishops', 'That is a council.']),
      checkpoints: [
        ask('Why did Luther succeed when Jan Hus, a century earlier, did not?',
          ['He had the printing press and the protection of a prince', 'Hus had neither, and he was executed.'],
          ['He had the support of the pope', 'The pope excommunicated him.'],
          ['The Church had no problems in Hus’s time', 'Hus criticized many of the same abuses.'],
          ['Hus didn’t criticize the Church', 'He was burned for doing so.']),
        ask('How did the political shape of the Holy Roman Empire help the Reformation?',
          ['Many princes could each choose to protect reformers', 'The emperor couldn’t force every state to obey.'],
          ['One strong king made everyone Protestant', 'The Empire had no such king.'],
          ['It had no princes', 'It had a great many.'],
          ['It was ruled directly by the pope', 'The pope ruled the Papal States in Italy.']),
      ],
      revisit:
        'Before 1517: indulgences, simony, absent clergy. New help for reformers: humanism, print, ambitious princes, a divided Empire. Unchanged: farming, family, rank, and faith tied to government.',
    },
    {
      id: '2.2a',
      ced: 'KC-1.2.I.B',
      title: 'Luther Breaks with Rome',
      minutes: 7,
      summary:
        'Martin Luther taught that faith alone saves and that the Bible outranks the pope. German princes protected him. Peasants used his ideas to demand change, and he turned against them.',
      body: String.raw`### 1517
**Martin Luther** was a monk and professor in Wittenberg. In October **1517** he wrote the **95 Theses**, an attack on the sale of indulgences.

Within a few years he was rejecting the pope's authority altogether. The pope excommunicated him in 1521. At the **Diet of Worms** that year, Emperor **Charles V** ordered him to take back his writings. He refused: "my conscience is captive to the Word of God."

**Frederick the Wise**, the ruler of Saxony, hid him in a castle. There he translated the New Testament into German.

### What he taught
| Luther's idea | What it challenged |
|---|---|
| **Salvation by faith alone** | The Church's teaching that faith and good works both matter |
| **Primacy of scripture** (the Bible alone) | The authority of popes and councils |
| **Priesthood of all believers** | The special power of priests |

He kept two of the seven sacraments: baptism and communion. He also closed monasteries and married a former nun, **Katharina von Bora**.

### The Peasants' War, 1524–1525
German peasants demanded lower dues and an end to serfdom. They quoted Luther on Christian freedom.

Luther sided with the lords. He meant freedom of the **soul**, not a social revolution. The revolt was crushed, and perhaps 100,000 people died.

After this, Lutheranism spread mostly **from the top down**, through princes and city councils.`,
      blocks: [
        timeline('Put Luther’s break with Rome in order', [
          [1517, 'Luther writes the 95 Theses'],
          [1521, 'Luther refuses to back down at the Diet of Worms'],
          [1522, 'His German New Testament is published'],
          [1525, 'The Peasants’ War is crushed'],
          [1555, 'The Peace of Augsburg lets princes choose Lutheranism'],
        ]),
      ],
      precheck: ask('What does “salvation by faith alone” mean?',
        ['Belief in God saves a person, and good works don’t earn it', 'It was the center of Luther’s teaching.'],
        ['Buying indulgences saves a person', 'Luther attacked this idea.'],
        ['Only priests can be saved', 'Luther taught the priesthood of all believers.'],
        ['God picks who is saved before they are born', 'That is predestination, which Calvin stressed.']),
      checkpoints: [
        ask('Why did many German princes support Luther?',
          ['They could take Church land and gain control of religion', 'Belief mattered too, but reform also brought wealth and power.'],
          ['Luther promised to make them pope', 'He rejected the pope’s authority.'],
          ['Charles V ordered them to', 'Charles stayed Catholic and opposed Luther.'],
          ['They wanted to free the peasants', 'The princes crushed the peasants.']),
        ask('Why did Luther oppose the Peasants’ War?',
          ['He thought spiritual freedom didn’t justify rebellion against rulers', 'He also depended on the princes’ protection.'],
          ['The peasants were Catholic', 'Many of them quoted his own ideas.'],
          ['The peasants wanted to restore indulgences', 'They wanted lower dues and an end to serfdom.'],
          ['He had returned to the Catholic Church', 'He never did.']),
      ],
      revisit:
        '1517 Theses → 1521 Worms → German Bible. Faith alone, scripture first, priesthood of all believers. Princes protected Luther. Peasants’ War 1524–25: Luther backed the lords.',
    },
    {
      id: '2.2b',
      ced: 'KC-1.2.I.B–C, KC-1.2.II.B',
      title: 'Calvin and the Radicals',
      minutes: 6,
      summary:
        'John Calvin taught predestination and built a strict community in Geneva. Some Calvinists saw success as a sign of God’s favor. Anabaptists went further and wanted a church separate from the state.',
      body: String.raw`### Calvin in Geneva
**John Calvin**, a French lawyer, published the *Institutes of the Christian Religion* in 1536. His central idea was **predestination**: God has already chosen who will be saved, and nobody can change it.

In **Geneva**, church leaders and the city government worked together. A council called the **Consistory** punished drinking, dancing and missing church.

### Work and wealth
If your fate is already decided, how do you know whether you are among the **elect**, the saved? Many Calvinists looked for signs. A disciplined life, hard work and even **wealth** came to be seen as signs of God's favor.

This was a change. The medieval Church had been suspicious of profit.

### The Anabaptists
**Anabaptists** baptized adults, because they thought only a believer could choose to join the church. Most refused to swear oaths, fight in wars or hold office. They wanted **the church completely separate from the state**.

Catholics and Protestants both persecuted them. In 1534 a radical group took over the city of **Münster**, and rulers everywhere used it as a warning.

### Who had authority over the church?
| Group | Answer |
|---|---|
| Lutherans | The prince protects and runs the church |
| Calvinists | The church governs itself, and guides the state |
| Anabaptists | The church has nothing to do with the state |
| Church of England | The monarch is its head |`,
      blocks: [
        sort('Who would say this?', ['Catholic', 'Lutheran', 'Calvinist', 'Anabaptist'],
          ['God decided before you were born whether you will be saved.', 2, 'This is predestination.'],
          ['Only adults who choose the faith should be baptized.', 3, 'The name means “baptized again.”'],
          ['Faith and good works both matter, and the pope leads the Church.', 0, 'The Council of Trent repeated this.'],
          ['Faith alone saves, and the prince should run the church in his lands.', 1, 'Luther relied on princes.'],
          ['A Christian must not serve in the government or the army.', 3, 'Most Anabaptists kept apart from the state.'],
          ['The church should guide the city’s laws and check people’s behavior.', 2, 'This was Geneva’s Consistory.']),
      ],
      precheck: ask('Which idea is most closely tied to Calvin?',
        ['Predestination', 'God has already chosen the saved.'],
        ['Adult baptism', 'That is Anabaptist.'],
        ['Papal supremacy', 'That is Catholic.'],
        ['The sale of indulgences', 'All Protestants rejected it.']),
      checkpoints: [
        ask('Why were some Calvinists comfortable with earning wealth?',
          ['They saw success from hard work as a sign of God’s favor', 'It could suggest that a person was among the elect.'],
          ['They believed wealth could buy salvation', 'Nothing could change predestination.'],
          ['They rejected all rules about behavior', 'Geneva was very strict.'],
          ['The pope told them to', 'They rejected the pope.']),
        ask('Why did both Catholic and Protestant rulers fear the Anabaptists?',
          ['They rejected the link between church and state', 'Refusing oaths and army service looked like a threat to order.'],
          ['They supported stronger kings', 'They stayed out of government.'],
          ['They controlled the largest army in Europe', 'Most were pacifists.'],
          ['They wanted to bring back the pope’s power', 'They were more radical than Luther.']),
      ],
      revisit:
        'Calvin: Institutes, predestination, Geneva, Consistory. Wealth and hard work as signs of favor. Anabaptists: adult baptism, no oaths or war, church apart from state; persecuted by all sides.',
    },
    {
      id: '2.3',
      ced: 'KC-1.1.II.B, KC-1.2.II.B–C',
      title: 'Print, Protest and Power',
      minutes: 7,
      summary:
        'Cheap printed pamphlets and vernacular Bibles spread reform quickly. Once people disagreed with their ruler’s religion, faith became a reason to challenge the ruler.',
      body: String.raw`### The first media revolution
Luther wrote short, angry, funny pamphlets **in German**. Printers sold them cheaply, often with woodcut pictures for people who couldn't read. By the early 1520s he was the best-selling author in Europe.

**Vernacular Bibles** let ordinary people read scripture for themselves. That fitted Luther's message: you don't need a priest between you and God.

Printing didn't cause the Reformation by itself. It made it **too fast and too wide to stop**.

### When your king has the wrong religion
Religion gave people a cause that was bigger than the king. Groups used it to challenge royal control of the church.

| Group | Where | What they wanted |
|---|---|---|
| **Huguenots** | France | Calvinists, many of them nobles, who wanted freedom to worship |
| **Puritans** | England | Calvinists who wanted to remove Catholic habits from the Church of England |
| **Nobles in Poland** | Poland | Freedom to choose their faith, as a limit on the king |

### Two directions at once
Religious reform **strengthened** some rulers. Henry VIII became head of the Church of England and took its monasteries.

It also **weakened** others, because it gave their opponents a reason to resist. A strong essay shows both.`,
      blocks: [
        { type: 'sim', sim: 'pamphlet-lab', props: {} },
        sort('Did religion strengthen or challenge the ruler?', ['Strengthened', 'Challenged'],
          ['Henry VIII takes over the English monasteries', 0, 'The crown gained land and control.'],
          ['Huguenot nobles fight for the right to worship', 1, 'They resisted the French crown.'],
          ['A Lutheran prince appoints the clergy in his state', 0, 'The church came under his control.'],
          ['Puritans demand changes to the Church of England', 1, 'The monarch was its head, so this challenged royal power.'],
          ['Polish nobles win the right to choose their faith', 1, 'It limited what the king could command.']),
      ],
      precheck: ask('Why did Luther write in German as well as Latin?',
        ['Ordinary people could read it or hear it read aloud', 'Latin reached only the educated.'],
        ['He didn’t know Latin', 'He was a professor and wrote in Latin too.'],
        ['The pope banned Latin', 'Latin was the Church’s own language.'],
        ['Printers couldn’t print Latin', 'Many early printed books were in Latin.']),
      checkpoints: [
        ask('Which claim about printing and the Reformation is strongest?',
          ['Printing spread reform so fast that authorities couldn’t contain it', 'It explains how print mattered without saying it was the only cause.'],
          ['Printing alone caused the Reformation', 'Abuses, ideas and princes mattered too.'],
          ['Printing had no effect, because few people could read', 'Pamphlets were read aloud and had pictures.'],
          ['Printing helped only the Catholic Church', 'Reformers used it first and best.']),
        ask('What did Huguenots, Puritans and Polish nobles have in common?',
          ['They challenged the monarch’s control over religion', 'Each used faith to push back against royal power.'],
          ['They were all Lutherans', 'Huguenots and Puritans were Calvinists.'],
          ['They all lived in the Holy Roman Empire', 'They lived in France, England and Poland.'],
          ['They all wanted the pope’s power restored', 'They opposed it or wanted choice.']),
      ],
      revisit:
        'Pamphlets, woodcuts and vernacular Bibles spread reform beyond control. Reform strengthened some rulers (Henry VIII) and gave others’ opponents a cause: Huguenots, Puritans, Polish nobles.',
    },
    {
      id: '2.4a',
      ced: 'KC-1.2.III.A–D',
      title: 'Wars of Religion: France, Spain and the Empire',
      minutes: 8,
      summary:
        'Religious quarrels mixed with struggles for power. In France, nobles fought the crown for decades until the Edict of Nantes. The Habsburgs failed to keep Europe Catholic while also fighting the Ottomans.',
      body: String.raw`### Charles V has too many enemies
**Charles V** was a **Habsburg**. He ruled Spain, the Netherlands, much of Italy, the Americas and the Holy Roman Empire. He wanted one Catholic Europe.

But he also had to fight France and the **Ottoman Empire**, which besieged **Vienna** in 1529. He needed the Protestant princes' money and soldiers, so he couldn't crush them.

The **Peace of Augsburg (1555)** let each prince choose **Lutheran or Catholic** for his state. Calvinists were left out, which caused trouble later.

### France: 1562–1598
Three kings were young or weak. Great noble families, some Catholic and some Huguenot, fought for control.
- **Catherine de' Medici**, the queen mother, tried to balance the two sides.
- In 1572, thousands of Huguenots were killed in the **St. Bartholomew's Day massacre**. It began in Paris during a royal wedding meant to bring peace.
- The **War of the Three Henrys** ended with a Huguenot, **Henry IV**, inheriting the throne. He became Catholic to win over Paris.
- His **Edict of Nantes (1598)** let Huguenots worship in certain places.

Henry put peace ahead of religious unity. People who thought this way were called ***politiques***.

### Spain, the Dutch and England
**Philip II** of Spain, Charles's son, fought for Catholicism. The Protestant north of the **Netherlands** rebelled and won independence. England helped the Dutch, so Philip sent the **Spanish Armada** in 1588. It failed.

### States that allowed more than one faith
France, **Poland** and the **Netherlands** each allowed some religious variety. The reason was usually **peace and trade**, not a belief that all faiths are equal.`,
      blocks: [
        timeline('Put these conflicts and settlements in order', [
          [1529, 'Ottomans besiege Vienna'],
          [1555, 'Peace of Augsburg'],
          [1572, 'St. Bartholomew’s Day massacre'],
          [1588, 'Spanish Armada fails'],
          [1598, 'Edict of Nantes'],
        ]),
      ],
      precheck: ask('What did the Peace of Augsburg decide?',
        ['Each German prince could choose Lutheranism or Catholicism', 'Subjects were expected to follow or move away.'],
        ['Everyone could choose any religion', 'Only rulers chose, and only between two faiths.'],
        ['Calvinism became legal everywhere', 'Calvinists were left out.'],
        ['The Empire became fully Catholic again', 'It accepted the division.']),
      checkpoints: [
        ask('Why did Henry IV issue the Edict of Nantes?',
          ['To end decades of civil war', 'He allowed limited Huguenot worship to bring peace.'],
          ['To make France Protestant', 'France stayed officially Catholic, and so did he.'],
          ['To please Philip II of Spain', 'Spain had backed his Catholic enemies.'],
          ['To expel the Huguenots', 'That came in 1685, when Louis XIV cancelled the edict.']),
        ask('How did the Ottoman Empire help Protestantism survive?',
          ['Fighting it kept Charles V from crushing the Protestant princes', 'He needed their soldiers and money.'],
          ['It converted to Lutheranism', 'It was a Muslim empire.'],
          ['It conquered Germany', 'It failed to take Vienna.'],
          ['It wrote the Peace of Augsburg', 'That was an agreement within the Empire.']),
      ],
      revisit:
        'Habsburg Charles V vs. France, Ottomans, Protestants → Augsburg 1555 (Lutheran or Catholic). France: Catherine, 1572 massacre, Henry IV, Nantes 1598. Philip II: Dutch revolt, Armada. Toleration for peace.',
    },
    {
      id: '2.4b',
      ced: 'KC-1.2.III.C, KC-1.5.I.B',
      title: 'The Thirty Years’ War and Westphalia',
      minutes: 7,
      summary:
        'A religious revolt in Bohemia grew into a war for power across Europe. The Peace of Westphalia in 1648 gave local rulers control of religion and ended the idea of one united Christian Europe.',
      body: String.raw`### From religion to power
The war began in **1618**, when Protestant nobles in **Bohemia** threw two Catholic officials out of a window in Prague. (They lived.)

| Stage | Who joined | Why |
|---|---|---|
| Bohemian, 1618–1625 | Czech Protestants against the Habsburg emperor | Mostly religion |
| Danish, 1625–1629 | **Denmark**, for the Protestants | Religion and territory |
| Swedish, 1630–1635 | **Sweden**, led by Gustavus Adolphus | Religion and control of the Baltic |
| French, 1635–1648 | Catholic **France**, on the *Protestant* side | To weaken the Habsburgs |

The last row is the most useful evidence in the unit. **Cardinal Richelieu**, a leader of the Church, helped Protestants because it was good for France. The state's interest came first.

### The cost
Armies lived off the land. Hunger and disease killed far more people than battle did. The German lands lost perhaps a fifth or more of their people.

### The Peace of Westphalia, 1648
- **Princes, bishops and other local rulers** controlled religion in their own lands. **Calvinism** was now allowed.
- The **Holy Roman Empire** grew weaker, because its states could make their own treaties.
- The **Dutch Republic** and Switzerland were recognized as independent.
- The medieval ideal of **one universal Christendom** was over in practice.

From then on, European politics was mostly about **sovereign states**, not one Church and one emperor.`,
      blocks: [
        sort('Mostly religion or mostly power?', ['Religion', 'Power'],
          ['Catholic France pays Protestant Sweden to fight the Habsburgs', 1, 'France wanted a weaker rival.'],
          ['Bohemian Protestants fear losing their right to worship', 0, 'This set off the war.'],
          ['Sweden wants control of the Baltic coast', 1, 'Faith mattered to Sweden too, but this goal is about power.'],
          ['The emperor orders Church land returned to Catholics in 1629', 0, 'The Edict of Restitution tried to undo Protestant gains.'],
          ['German states win the right to make their own treaties', 1, 'It made them more independent of the emperor.']),
      ],
      precheck: ask('Which fact best shows that the Thirty Years’ War was not only about religion?',
        ['Catholic France fought on the Protestant side', 'It wanted to weaken the Catholic Habsburgs.'],
        ['The war began in Bohemia', 'That revolt was largely religious.'],
        ['Both sides said prayers', 'This doesn’t show political motives.'],
        ['The war lasted 30 years', 'Length doesn’t show motive.']),
      checkpoints: [
        ask('How did Westphalia change the Holy Roman Empire?',
          ['Local rulers gained more control, and the emperor lost power', 'The Empire’s decline sped up.'],
          ['It became one centralized nation', 'It stayed divided into hundreds of states.'],
          ['It was abolished in 1648', 'It lasted, weakly, until 1806.'],
          ['It became part of France', 'France gained some land, not the whole Empire.']),
        ask('What did Westphalia add to the Peace of Augsburg?',
          ['It recognized Calvinism', 'Augsburg had covered only Lutherans and Catholics.'],
          ['It banned Lutheranism', 'Lutheranism stayed legal.'],
          ['It gave the pope control of Germany', 'The pope protested against the treaty.'],
          ['It gave every person freedom of religion', 'Rulers still set the official faith.']),
      ],
      revisit:
        '1618 Prague → Denmark → Sweden → France. Catholic France helped Protestants: state interest. Westphalia 1648: local rulers control religion, Calvinism allowed, Empire weaker, Christendom’s unity over.',
    },
    {
      id: '2.5',
      ced: 'KC-1.2.I.D',
      title: 'The Catholic Reformation',
      minutes: 6,
      summary:
        'The Catholic Church cleaned up its abuses, trained better priests and won people back. It also refused to compromise on doctrine, so the split in Christianity became permanent.',
      body: String.raw`### Reform and resistance
Historians use two names. **Catholic Reformation** stresses the renewal inside the Church. **Counter-Reformation** stresses the fight against Protestants. Both happened.

### The Council of Trent, 1545–1563
| What it changed | What it kept |
|---|---|
| Ended the sale of indulgences | The value of indulgences themselves |
| Bishops must live in their dioceses | Seven sacraments |
| New **seminaries** to train priests | Faith **and** good works |
| | The authority of the pope and tradition |

Trent fixed the **behavior** that Luther had attacked. It didn't move on **belief**.

### New energy
- The **Jesuits** (Society of Jesus) were founded by **Ignatius of Loyola** and approved in 1540. They ran excellent schools, advised kings and sent missionaries to Asia and the Americas.
- **St. Teresa of Ávila** reformed convents in Spain and wrote about intense, personal prayer.
- The **Ursulines** were an order of women who taught girls.

### Control
- The **Roman Inquisition** (1542) put suspected heretics on trial.
- The **Index of Prohibited Books** (1559) listed what Catholics were not allowed to read.

### Results
Poland, southern Germany and Hungary became more firmly Catholic. But with both sides now sure of their doctrine, **the division was permanent**.`,
      blocks: [
        sort('Did Trent change it or keep it?', ['Changed', 'Kept'],
          ['Selling indulgences for money', 0, 'The abuse was banned.'],
          ['The pope’s authority', 1, 'Trent confirmed it.'],
          ['Poorly trained priests', 0, 'Each diocese was to have a seminary.'],
          ['Seven sacraments', 1, 'Protestants accepted fewer.'],
          ['Bishops who never visited their dioceses', 0, 'Bishops had to live there.'],
          ['Good works as part of salvation', 1, 'This was the main difference with Luther.']),
      ],
      precheck: ask('What was the main job of the Jesuits?',
        ['Teaching and missionary work', 'They ran schools and traveled the world.'],
        ['Selling indulgences', 'Trent banned the sale.'],
        ['Leading the Peasants’ War', 'That was in 1524–1525, before the order existed.'],
        ['Translating the Bible for Luther', 'They worked against Protestantism.']),
      checkpoints: [
        ask('Which statement best describes the Council of Trent?',
          ['It corrected abuses but confirmed Catholic doctrine', 'Behavior changed, and belief did not.'],
          ['It accepted Luther’s main ideas', 'It rejected faith alone.'],
          ['It abolished the papacy', 'It strengthened the pope.'],
          ['It reunited Protestants and Catholics', 'It made the split harder to heal.']),
        ask('Which is the best example of continuity in the Church between 1450 and 1648?',
          ['The pope remained its leader', 'His authority was confirmed at Trent.'],
          ['Every European still belonged to it', 'Large areas had become Protestant.'],
          ['Indulgences were still sold openly', 'The sale was banned.'],
          ['Priests still had no required training', 'Seminaries changed this.']),
      ],
      revisit:
        'Trent 1545–63: abuses fixed, doctrine kept. Jesuits (Loyola): schools and missions. Teresa of Ávila, Ursulines. Roman Inquisition, Index. Revived the Church but made the split permanent.',
    },
    {
      id: '2.6a',
      ced: 'KC-1.4.I.C, KC-1.4.IV.A–B',
      title: 'Rank, Family and Women',
      minutes: 6,
      summary:
        'Class, religion and gender still decided a person’s place. Families worked as teams. The Renaissance and Reformation started new arguments about women’s education and roles, but changed less in practice.',
      body: String.raw`### Rank still ruled
Merchants grew richer in this period, but **land** still brought the most respect. Nobles paid fewer taxes, collected fees from peasants and had their own legal protections. Rich merchants often bought land and titles to join them.

### The household as a team
Most families were small: parents and children, sometimes with servants. Everyone worked, at **separate but matching tasks**.

| Setting | Men | Women |
|---|---|---|
| Farm | Plowing, heavy field work | Dairy, garden, spinning, harvest help |
| Town | The craft or shop, guild meetings | Selling, bookkeeping, spinning, brewing |

People in northwestern Europe married late, often in their mid-20s, after saving for a home.

### An argument about women
***La Querelle des Femmes*** ("the debate about women") was a long exchange of books on whether women were as intelligent and moral as men. **Christine de Pizan** had defended women in the early 1400s, and others followed.

### Did the Reformation help women?
| Gains | Losses |
|---|---|
| Girls taught to read the Bible | Convents closed, ending one life outside marriage |
| Marriage praised as a good life | Husbands' authority over wives stressed |
| Divorce possible in some Protestant places | Women as **preachers** mostly silenced |

Women stayed shut out of politics, universities and most guilds. A few queens, such as Elizabeth I, were exceptions by birth.`,
      blocks: [
        sort('Change or continuity for women?', ['Change', 'Continuity'],
          ['Protestant schools teach girls to read the Bible', 0, 'Literacy for girls grew in some areas.'],
          ['Women can’t hold public office', 1, 'Political exclusion lasted.'],
          ['Convents close in Protestant lands', 0, 'One of women’s few careers disappeared.'],
          ['Husbands are the legal heads of households', 1, 'Both faiths supported this.'],
          ['Writers debate in print whether women are men’s equals', 0, 'Printing made the old debate louder.']),
      ],
      precheck: ask('What was La Querelle des Femmes?',
        ['A debate about women’s abilities and roles', 'Writers argued it for centuries.'],
        ['A war between French queens', 'It was fought with books.'],
        ['A law that gave women the vote', 'Women had no such right.'],
        ['An order of teaching nuns', 'Those were the Ursulines.']),
      checkpoints: [
        ask('Why did rich merchants buy country estates?',
          ['Owning land still brought the most prestige', 'Money alone didn’t make someone a noble.'],
          ['Trade had become illegal', 'Trade was growing.'],
          ['Nobles paid the highest taxes', 'Nobles had tax privileges.'],
          ['They wanted to become peasants', 'They wanted higher status.']),
        ask('Which is the best evidence that the Reformation limited some women?',
          ['Convents were closed in Protestant areas', 'Nuns lost a life of learning and self-government.'],
          ['Girls were taught to read', 'This widened their chances.'],
          ['Marriage was praised', 'This raised the status of wives in theory.'],
          ['Some areas allowed divorce', 'This gave a few women a way out.']),
      ],
      revisit:
        'Land = prestige; nobles kept tax and legal privileges. Households worked as units with matching tasks. Querelle des Femmes. Reformation: more reading and praise for marriage, but no convents and little preaching.',
    },
    {
      id: '2.6b',
      ced: 'KC-1.4.III.C, KC-1.4.V.A–C',
      title: 'Festivals, Shame and Witch Trials',
      minutes: 6,
      summary:
        'Popular culture followed the church calendar and the farming year. Communities punished rule-breakers in public. In a time of upheaval, accusations of witchcraft peaked between 1580 and 1650.',
      body: String.raw`### Fun together
Leisure was shared, and it followed the **religious calendar** and the **farming year**:
- **Saints' days** with feasts and dancing
- **Carnival** before Lent, when people wore masks and made fun of the powerful
- **Blood sports** such as bear-baiting and cockfighting

### New rules
Cities grew quickly. The Reformation had also shaken the Church's authority in many places. So **city governments** took over the job of policing morals. They passed laws on private life, cracked down on **prostitution and begging**, and limited or banned **Carnival**.

### Public shame
Villages kept order with humiliation:
- **Charivari:** a noisy crowd mocked a couple who broke the rules, such as a widow who married a much younger man
- the **stocks**, public whipping and branding

### The witch trials
Accusations peaked between **1580 and 1650**. Historians estimate that 40,000 to 60,000 people were executed across the whole early modern period.

| Factor | How it worked |
|---|---|
| **Folk beliefs** | Most people already believed in harmful magic |
| **Upheaval** | War, bad harvests and disease made people look for someone to blame |
| **Gender** | About three-quarters or more of the victims were women, often older or poor |
| **Region** | Trials were most common where many small courts had power, as in the Holy Roman Empire |

Both Catholics and Protestants held trials. Few trials happened in Spain and Italy, where the Inquisition demanded stronger evidence.`,
      blocks: [
        sort('Which factor does this show?', ['Folk beliefs', 'Upheaval', 'Gender', 'Region'],
          ['Trials rise after a run of cold summers and failed harvests', 1, 'People looked for someone to blame.'],
          ['A widow who lives alone is accused', 2, 'Older women without protection were easy targets.'],
          ['A small German territory holds more trials than all of Italy', 3, 'Local courts with little oversight held more trials.'],
          ['Villagers think a neighbor’s curse has killed a cow', 0, 'Belief in harmful magic was common.'],
          ['A town torn apart by war starts to hunt witches', 1, 'Social disorder fed fear.']),
      ],
      precheck: ask('What was a charivari?',
        ['A noisy public mocking of people who broke community norms', 'It used shame to enforce the rules.'],
        ['A trial before the pope', 'It was local and informal.'],
        ['A holiday before Lent', 'That is Carnival.'],
        ['A kind of tax', 'It had nothing to do with money.']),
      checkpoints: [
        ask('Why did city governments start to regulate morals more?',
          ['Growing cities and a weakened Church left them with the job', 'Social change and religious change came together.'],
          ['Cities were shrinking', 'They were growing.'],
          ['The pope ordered Protestant cities to do so', 'They no longer obeyed him.'],
          ['People had stopped celebrating festivals', 'Festivals were popular, which is why officials tried to control them.']),
        ask('Which explanation of the witch trials is best supported?',
          ['Old beliefs in magic met war, hardship and local courts', 'It combines several causes.'],
          ['Only Catholics held them', 'Protestants did too.'],
          ['They peaked in the Middle Ages', 'They peaked in 1580–1650.'],
          ['Victims were mostly wealthy men', 'Most were women, and many were poor.']),
      ],
      revisit:
        'Leisure: communal, church and farming calendar, Carnival. City governments police morals. Charivari, stocks. Witch trials peak 1580–1650: folk belief, upheaval, women, weakly supervised courts.',
    },
    {
      id: '2.7',
      ced: 'KC-1.1.III.C',
      title: 'Mannerism and Baroque Art',
      minutes: 5,
      summary:
        'Mannerist artists stretched and twisted the calm forms of the Renaissance. Baroque artists used drama, light and illusion. Churches and rulers paid for this art to show their power.',
      body: String.raw`### Three styles
| Style | Look | Example |
|---|---|---|
| **High Renaissance** | Balanced, calm, clear | Raphael, *School of Athens* |
| **Mannerism** (from c. 1520) | Stretched bodies, odd colors, crowded or tense scenes | **El Greco**, *Burial of the Count of Orgaz* |
| **Baroque** (from c. 1600) | Drama, movement, strong light and dark | **Bernini**, *Ecstasy of St. Teresa* |

### Names to know
- **El Greco** worked in Spain. His long, flame-like figures suit an age of intense faith.
- **Artemisia Gentileschi** painted strong women in violent, brightly lit scenes, such as *Judith Slaying Holofernes*. She was one of very few women with a major career in painting.
- **Gian Lorenzo Bernini** designed the great square and columns in front of **St. Peter's** in Rome.
- **Peter Paul Rubens** painted huge, energetic works for kings and queens.

### Who paid, and why?
The **Catholic Church** wanted art that moved people's hearts and brought them back. Protestants had taken images out of many churches, so rich decoration was also a statement.

**Monarchs and city-states** used the same style to look grand. Rubens painted 24 scenes of the life of Marie de' Medici, queen of France, as if she were a hero from myth.

In an essay, connect the **look** to the **purpose**: drama draws people in, and scale impresses them.`,
      blocks: [
        sort('Renaissance, Mannerist or Baroque?', ['High Renaissance', 'Mannerist', 'Baroque'],
          ['A calm scene with figures arranged evenly around a center', 0, 'Balance is the main sign.'],
          ['Saints with very long bodies and small heads', 1, 'Mannerists stretched the figure.'],
          ['A dark room, one strong beam of light and a violent action', 2, 'Baroque art uses drama and contrast.'],
          ['A ceiling painted so that it seems to open to the sky', 2, 'Baroque art loved illusion.'],
          ['Strange, acid colors and a crowded, tense scene', 1, 'Mannerism unsettles the viewer on purpose.']),
      ],
      precheck: ask('What did the Catholic Church want from Baroque art?',
        ['To stir strong religious feeling', 'It was meant to win people back to the Church.'],
        ['To make churches plainer', 'Protestants often did that.'],
        ['To support Luther’s ideas', 'It answered them.'],
        ['To avoid showing saints', 'Saints were favorite subjects.']),
      checkpoints: [
        ask('Which feature would best identify a painting as Mannerist?',
          ['Unnaturally long figures', 'Distortion is typical of the style.'],
          ['Perfect balance and natural proportions', 'That is the High Renaissance.'],
          ['No people at all', 'Mannerists painted many figures.'],
          ['Photographs of daily life', 'Photography came in the 1800s.']),
        ask('Why did Marie de’ Medici hire Rubens to paint her life?',
          ['To promote her status and power', 'Grand, heroic scenes made her look important.'],
          ['To show that she was humble', 'The scenes compare her to figures from myth.'],
          ['To attack the monarchy', 'She was the queen mother.'],
          ['To support the Protestant cause', 'She was Catholic.']),
      ],
      revisit:
        'Mannerism: stretched, tense (El Greco). Baroque: drama, light, illusion (Gentileschi, Bernini, Rubens). The Church and rulers paid for it to move people and promote their own power.',
    },
    {
      id: '2.8',
      ced: 'KC-1.2, KC-1.4, KC-1.5',
      title: 'Causation: Writing the Essay',
      minutes: 6,
      summary:
        'This unit is a favorite for causation questions. A strong essay ranks its causes, uses specific evidence, and explains how each piece of evidence proves the point.',
      body: String.raw`### The chain
Abuses and humanist learning → Luther's protest → print and princes spread it → rulers and nobles take sides → wars → settlements that let states decide religion.

### From weak to strong
**Prompt:** Evaluate the most significant cause of religious conflict in Europe from 1517 to 1648.

- **Weak claim:** "There were many causes of religious conflict."
- **Strong claim:** "Although disagreements over doctrine started the conflicts, the ambitions of rulers and nobles did most to turn them into long wars."

The strong claim can be argued with. It ranks two causes and says what each one did.

### Make evidence do some work
| Step | Example |
|---|---|
| **Evidence** | Catholic France joined the Protestant side in 1635 |
| **Explain** | France put a weaker Habsburg empire ahead of a Catholic victory |
| **Link** | This shows that power, more than faith, kept the war going |

Evidence without the last two steps is only a fact.

### Evidence bank
- **Religion as a cause:** 95 Theses, predestination, Council of Trent, revolt in Bohemia
- **Politics as a cause:** Church land taken by princes, French noble families, Richelieu
- **Effects:** Peace of Augsburg, Edict of Nantes, Westphalia, new schools, witch trials, Baroque art`,
      blocks: [
        timeline('Review the whole unit', [
          [1517, '95 Theses'],
          [1536, 'Calvin publishes the Institutes'],
          [1545, 'Council of Trent opens'],
          [1555, 'Peace of Augsburg'],
          [1598, 'Edict of Nantes'],
          [1618, 'Thirty Years’ War begins'],
          [1648, 'Peace of Westphalia'],
        ]),
      ],
      precheck: ask('What makes a claim strong enough for the thesis point?',
        ['It takes a position that evidence can support', 'It answers the question and gives a line of reasoning.'],
        ['It repeats the question', 'Restating the prompt earns nothing.'],
        ['It lists as many facts as possible', 'Facts belong in the body.'],
        ['It says that both sides are right', 'It has to commit to an argument.']),
      checkpoints: [
        ask('Which evidence best supports the claim that politics drove the wars of religion?',
          ['Cardinal Richelieu backed Protestant armies', 'A Catholic leader helped Protestants for the state’s benefit.'],
          ['Luther believed in faith alone', 'This is about doctrine.'],
          ['Calvin taught predestination', 'This is about doctrine too.'],
          ['Teresa of Ávila wrote about prayer', 'This is about Catholic renewal.']),
        ask('Which sentence explains its evidence, and doesn’t only state it?',
          ['The Edict of Nantes allowed Huguenot worship, which shows that Henry IV valued peace over religious unity', 'It says what the fact proves.'],
          ['The Edict of Nantes was issued in 1598', 'This is a fact with no explanation.'],
          ['Henry IV was king of France', 'This is a fact with no explanation.'],
          ['The Huguenots were French Calvinists', 'This is a definition.']),
      ],
      revisit:
        'Chain: abuses → protest → print and princes → wars → settlements. Rank your causes. Evidence, explain, link. Best fact for politics: Catholic France helping Protestants.',
    },
  ],
};

export default pack;
