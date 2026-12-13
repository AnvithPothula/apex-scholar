/**
 * AP World History: Modern Unit 3: Land-Based Empires (c. 1450–c. 1750) —
 * study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 3.1–3.4; KC-4.3.I, 4.3.II, 4.3.III.i and 4.1.VI). The unit follows the
 * gunpowder empires (Ottoman, Safavid, Mughal and the Manchu Qing), how
 * rulers held them together, and the religious splits of the period. The
 * CED's illustrative examples (devshirme, salaried samurai, zamindars, tax
 * farming, tribute lists, Ming silver taxes, Versailles, the Taj Mahal) are
 * used as the evidence. The CED has no exclusion statements for this unit;
 * maritime empires and the Columbian Exchange are left to Unit 4.
 *
 * Activities: a timeline of expansion and rivalry (3.1); revenue-lab, a model
 * of four tax systems under good and bad harvests (3.2); and a sort of
 * methods by empire (3.4). The textbook map lists no intelligent textbook for
 * this unit, so it is written from the CED alone.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-world-history-modern/unit-3',
  subject: 'AP World History: Modern',
  unit: 'Unit 3: Land-Based Empires',
  examWeight: '12–15% of the exam',
  intro:
    'Between 1450 and 1750, a few rulers built huge empires across Asia, the Middle East and southeastern Europe with cannons and ' +
    'trained gunpowder armies. Holding them took more than guns: loyal officials, tax systems, religion and grand buildings. Religion ' +
    'also split, as Christianity broke into Catholic and Protestant churches and the Sunni–Shi\'a divide hardened into a rivalry between states.',
  sections: [
    {
      id: '3.1',
      ced: 'KC-4.3.II, KC-4.3.II.B, KC-4.3.III.i',
      title: 'Empires Expand',
      minutes: 8,
      summary:
        'Gunpowder, cannons and armed trade let rulers build large empires. The CED\'s land empires are the Ottoman, Safavid, Mughal and ' +
        'Manchu (Qing). Political and religious disputes turned neighbors into rivals, such as the Safavids and Mughals, and Songhai and Morocco.',
      body: String.raw`### Why gunpowder mattered
Cannons could knock down walls that had stopped armies for centuries, and handguns let trained infantry beat cavalry. Both were expensive. A ruler who could pay for foundries, gunners and a standing army could beat local lords who couldn't, so power **centralized**. That's why these states are often called **gunpowder empires**.

### The four land empires in the CED
- **Ottoman** (Southern Europe, the Middle East, North Africa). **Mehmed II** used giant cannons to take **Constantinople in 1453**. Under **Suleiman** (ruled 1520–1566) the empire reached Hungary and besieged Vienna. Its elite infantry, the **janissaries**, carried firearms.
- **Safavid** (the Middle East, in today's Iran). **Ismail I** founded it in **1501** and made **Shi'a Islam** the state religion. **Shah Abbas I** (ruled 1588–1629) rebuilt the army with gunpowder units.
- **Mughal** (South and Central Asia). **Babur**, from Central Asia, used guns and field cannons to win the **First Battle of Panipat (1526)** and take over northern India. **Akbar** (ruled 1556–1605) expanded and organized it.
- **Manchu**, or **Qing** (Central and East Asia). Manchu armies took **Beijing in 1644** and replaced the Ming. Emperors such as **Kangxi** (ruled 1661–1722) pushed into Taiwan, Mongolia and Central Asia.

### Rivalries
Expansion brought empires into conflict over land, trade and religion:
- **Ottoman–Safavid**: Sunni against Shi'a, fought over Iraq and the Caucasus. Ottoman cannons and janissaries won at **Chaldiran (1514)**.
- **Safavid–Mughal**: both wanted the trade city of **Kandahar**, which changed hands several times in the 1600s.
- **Songhai–Morocco**: a Moroccan army with firearms crossed the Sahara and defeated Songhai at **Tondibi (1591)**, breaking the largest empire in West Africa.

Put the events below in order.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Expansion and rivalry, 1450–1750',
            events: [
              { year: 1453, label: 'Ottomans take Constantinople' },
              { year: 1501, label: 'Ismail I founds the Safavid state' },
              { year: 1514, label: 'Ottomans defeat the Safavids at Chaldiran' },
              { year: 1526, label: 'Babur wins at Panipat, founding Mughal rule' },
              { year: 1591, label: 'Morocco defeats Songhai at Tondibi' },
              { year: 1644, label: 'Manchu armies take Beijing' },
              { year: 1683, label: 'Ottoman siege of Vienna fails' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which development best explains the growth of large land-based empires between 1450 and 1750?',
        choices: [
          'Rulers used gunpowder weapons and trained armies to conquer and hold territory',
          'Empires stopped fighting each other and expanded by treaty',
          'Nomadic cavalry became more powerful than ever',
          'Trade routes across Eurasia closed, so empires conquered land instead',
        ],
        answer: 0,
        explanations: [
          'Correct. The CED ties imperial expansion to gunpowder, cannons and armed trade.',
          'Incorrect. Expansion came through war, and rivalries between empires were common.',
          'Incorrect. Gunpowder armies began to beat cavalry, which is why settled empires grew.',
          'Incorrect. Trade grew in this period; it didn\'t close.',
        ],
      },
      checkpoints: [
        {
          question: 'Which pair of rival states fought partly because one was Sunni and the other Shi\'a?',
          choices: [
            'The Ottoman and Safavid empires',
            'The Mughal and Qing empires',
            'Songhai and Morocco',
            'The Ming and Qing dynasties',
          ],
          answer: 0,
          explanations: [
            'Correct. The Sunni Ottomans and the Shi\'a Safavids were political and religious rivals, as at Chaldiran in 1514.',
            'Incorrect. The Mughals and Qing were not major rivals, and the Qing were not a Muslim state.',
            'Incorrect. Both Songhai and Morocco were Sunni; their war was about gold and the trans-Saharan trade.',
            'Incorrect. The Qing replaced the Ming in a conquest, not a Sunni–Shi\'a conflict.',
          ],
        },
        {
          question: 'Babur\'s victory at Panipat in 1526 and Morocco\'s victory at Tondibi in 1591 both show that',
          choices: [
            'armies with firearms could defeat larger forces without them',
            'religious unity decided the outcome of battles',
            'naval power was the key to building land empires',
            'nomadic cavalry still beat settled armies',
          ],
          answer: 0,
          explanations: [
            'Correct. In both battles, gunpowder weapons gave the smaller invading army the edge.',
            'Incorrect. Both sides in each battle were Muslim, so religion doesn\'t explain the results.',
            'Incorrect. Both were land battles; armed trade at sea belongs to Unit 4.',
            'Incorrect. The winners relied on guns, which is why cavalry was losing its advantage.',
          ],
        },
        {
          question: 'Which empire did the Manchu found after taking Beijing in 1644?',
          choices: ['The Qing', 'The Ming', 'The Yuan', 'The Mughal'],
          answer: 0,
          explanations: [
            'Correct. The Manchu Qing dynasty replaced the Ming and ruled China until 1912.',
            'Incorrect. The Ming were the dynasty the Manchu overthrew.',
            'Incorrect. The Yuan was the Mongol dynasty of the 1200s and 1300s.',
            'Incorrect. The Mughals ruled South Asia, not China.',
          ],
        },
      ],
      revisit: 'Gunpowder empires: Ottoman (Constantinople 1453), Safavid (1501, Shi\'a), Mughal (Panipat 1526), Qing (Beijing 1644). Rivalries: Ottoman–Safavid, Safavid–Mughal, Songhai–Morocco.',
    },
    {
      id: '3.2',
      ced: 'KC-4.3.I.A, KC-4.3.I.C, KC-4.3.I.D',
      title: 'Empires: Administration',
      minutes: 10,
      summary:
        'Rulers legitimized and consolidated power in four main ways: bureaucratic elites and professional soldiers loyal to the ruler, ' +
        'religious ideas, art and monumental architecture, and tax or tribute systems that paid for the state.',
      body: String.raw`**Legitimize** means convincing people the ruler has the right to rule. **Consolidate** means tightening control over land, people and money. Each method below does one or both.

### 1. Bureaucratic elites and military professionals
Rulers wanted officials and soldiers who owed everything to them, not to a local family or region.
- **Ottoman devshirme**: Christian boys from the Balkans were taken, converted to Islam and trained. The best became officials; many became **janissaries**. With no family power base, they were loyal to the sultan.
- **Salaried samurai**: in Tokugawa Japan (from 1603), samurai were moved into castle towns and paid stipends in rice instead of holding land. A warrior without his own land couldn't build a rival power base.
- The Qing kept China's Confucian **civil service exams** and paired Manchu and Han Chinese officials in top posts.

### 2. Religious ideas
- **Divine right** in Europe: kings such as Louis XIV of France claimed their power came from God.
- **Mexica human sacrifice** presented the ruler as feeding the sun god, which justified war to take captives.
- **Songhai promotion of Islam**: Askia Muhammad made the pilgrimage to Mecca and supported Muslim scholars in Timbuktu.
- **Akbar** went the other way: he ended the **jizya** (a tax on non-Muslims) in 1564 to win over his Hindu majority. Aurangzeb brought it back in 1679, which deepened opposition.

### 3. Art and monumental architecture
Buildings and images showed power and piety.
- **Mughal** mosques and tombs, such as the **Taj Mahal**.
- **Versailles**, the palace where Louis XIV kept nobles close and under watch.
- **Qing imperial portraits** showing the emperor as a Confucian ruler.
- The **Inca sun temple** in Cuzco, which tied the Inca ruler to the sun god Inti.

### 4. Taxes and tribute
Revenue paid for armies, officials and buildings. The CED's examples:
- **Ottoman tax farming**: the state sold the right to collect a district's taxes. The tax farmer paid up front and kept what he collected above that.
- **Mughal zamindars**: local landholders collected land taxes for the state and kept a share.
- **Mexica tribute lists**: conquered city-states sent fixed amounts of goods, recorded on lists.
- **Ming taxes in hard currency**: taxes were paid in **silver**, much of it from the Americas.

Try each system in the model below. Lower the harvest and watch who still gets paid.`,
      blocks: [{ type: 'sim', sim: 'revenue-lab' }],
      precheck: {
        question: 'The Ottoman devshirme system mainly helped the sultan by',
        choices: [
          'creating officials and soldiers whose loyalty was to the sultan rather than to a powerful family',
          'collecting taxes from merchants in silver',
          'converting the empire\'s majority to Shi\'a Islam',
          'building mosques to show the sultan\'s piety',
        ],
        answer: 0,
        explanations: [
          'Correct. Boys taken young and trained by the state had no local power base, so they depended on the sultan.',
          'Incorrect. That describes a tax system, not the devshirme.',
          'Incorrect. The Ottomans were Sunni; the Safavids were the Shi\'a state.',
          'Incorrect. That is monumental architecture, a different method of legitimizing rule.',
        ],
      },
      checkpoints: [
        {
          question: 'Which is the best example of a ruler using monumental architecture to legitimize power?',
          choices: [
            'Louis XIV building the palace of Versailles',
            'Ottoman tax farmers bidding for districts',
            'Tokugawa shoguns paying samurai stipends',
            'Mexica rulers recording tribute on lists',
          ],
          answer: 0,
          explanations: [
            'Correct. Versailles displayed royal power and kept nobles under the king\'s eye.',
            'Incorrect. Tax farming is a revenue system.',
            'Incorrect. Salaried samurai are an example of controlling military elites.',
            'Incorrect. Tribute lists are a revenue system.',
          ],
        },
        {
          question: 'Under Ottoman tax farming, who carried the risk of a bad harvest?',
          choices: [
            'The tax farmer, who had already paid the state, and the villagers he squeezed to recover it',
            'The sultan, whose income fell with every bad harvest',
            'Salaried officials, whose pay was cut',
            'No one, because taxes were forgiven in bad years',
          ],
          answer: 0,
          explanations: [
            'Correct. The state was paid in advance, so the farmer bore the loss and had a reason to tax harder.',
            'Incorrect. The sultan received the agreed sum up front, whatever the harvest.',
            'Incorrect. Tax farming replaced salaried collectors with private bidders.',
            'Incorrect. The farmer needed to recover what he paid, which pushed taxes up, not down.',
          ],
        },
        {
          question: 'Akbar\'s decision to end the jizya in 1564 is best understood as a way to',
          choices: [
            'win the loyalty of the Hindu majority he ruled',
            'force Hindus to convert to Islam',
            'raise more revenue for the army',
            'strengthen Shi\'a Islam in the empire',
          ],
          answer: 0,
          explanations: [
            'Correct. Ending a tax on non-Muslims was a religious policy aimed at consolidating his rule over a Hindu-majority empire.',
            'Incorrect. Removing the tax eased pressure on non-Muslims to convert.',
            'Incorrect. Ending a tax lowers revenue.',
            'Incorrect. The jizya was a tax on non-Muslims; ending it wasn\'t about Sunni or Shi\'a Islam.',
          ],
        },
      ],
      revisit: 'Four methods: loyal elites and soldiers (devshirme, salaried samurai), religion (divine right, sacrifice, Islam in Songhai), buildings (Versailles, Taj Mahal), revenue (tax farming, zamindars, tribute, silver).',
    },
    {
      id: '3.3',
      ced: 'KC-4.1.VI.i, KC-4.1.VI.ii, KC-4.1.VI.iii; skill 2.B',
      title: 'Empires: Belief Systems',
      minutes: 8,
      summary:
        'The Protestant Reformation split Western Christianity, and both Protestant and Catholic reformations spread Christianity further. ' +
        'Ottoman–Safavid rivalry hardened the Sunni–Shi\'a split in Islam. Sikhism grew in South Asia out of contact between Hinduism and Islam.',
      body: String.raw`### Christianity: Protestant and Catholic reformations
- In **1517** **Martin Luther**, a German monk, attacked the Catholic Church's sale of **indulgences** (payments to reduce punishment for sins). He went on to argue that faith alone saves and that the Bible, not the pope, is the final authority.
- The **printing press** spread his ideas fast. Other reformers, such as **John Calvin**, followed, and **Henry VIII** broke England from Rome in 1534.
- The Catholic Church answered with the **Catholic Reformation**: the **Council of Trent** (1545–1563) reformed abuses and restated doctrine, and the new **Jesuit** order founded schools and sent missionaries abroad.
- The result was a **break** (Western Christianity split for good, and religious wars followed in Europe) and **growth** (missionaries from both sides spread Christianity around the world).

### Islam: Sunni and Shi'a
The split dates back to an early dispute over who should lead Muslims after Muhammad. Between 1450 and 1750 it became a rivalry between states:
- The **Safavids** made Shi'a Islam the state religion and spread it in Persia.
- The **Ottomans**, Sunni, claimed leadership of the Muslim world after conquering Egypt and the holy cities in 1517, and persecuted Shi'a in their lands.
- War between them, starting at Chaldiran in 1514, made the religious line a political border.

### Sikhism
**Guru Nanak** (1469–1539) founded Sikhism in the **Punjab**, where Hindu and Muslim communities lived side by side. It teaches devotion to one God, like Islam, while sharing ideas such as karma and rebirth with Hinduism, and it rejected caste. Later gurus faced Mughal persecution, and in 1699 Guru Gobind Singh founded the **Khalsa**, a community of committed Sikhs ready to defend the faith.

### Sourcing a document (skill 2.B)
The exam asks you to explain a source's **point of view, purpose, historical situation or audience**. Take Luther's **Ninety-Five Theses** (1517):
- **Point of view**: a monk and university teacher who believed the Church was misleading ordinary Christians.
- **Purpose**: to start a debate and stop the sale of indulgences.
- **Historical situation**: the Church was raising money to rebuild St. Peter's Basilica in Rome, and printing made pamphlets cheap.
- **Audience**: first churchmen and scholars (it was written in Latin), then the wider public once printed translations spread.

Say **how** the feature shapes the source, not just what it is: "Because Luther was writing to start a scholarly debate, he framed his attack as questions and propositions rather than a call to break from the Church."`,
      precheck: {
        question: 'Which development intensified the split between Sunni and Shi\'a Islam from 1450 to 1750?',
        choices: [
          'Political rivalry between the Sunni Ottoman Empire and the Shi\'a Safavid Empire',
          'The Mughal Empire\'s conversion to Shi\'a Islam',
          'The spread of Sikhism in the Punjab',
          'The Council of Trent',
        ],
        answer: 0,
        explanations: [
          'Correct. The CED ties the hardening split to Ottoman–Safavid rivalry.',
          'Incorrect. The Mughal rulers were Sunni, and the empire didn\'t convert to Shi\'a Islam.',
          'Incorrect. Sikhism grew from Hindu–Muslim contact; it didn\'t drive the Sunni–Shi\'a split.',
          'Incorrect. The Council of Trent was part of the Catholic Reformation in Europe.',
        ],
      },
      checkpoints: [
        {
          question: 'Which statement best describes the effect of the Protestant and Catholic reformations?',
          choices: [
            'They split Western Christianity but both helped Christianity grow',
            'They reunited the Catholic and Protestant churches',
            'They ended Christian missionary work',
            'They caused Christianity to shrink worldwide',
          ],
          answer: 0,
          explanations: [
            'Correct. The CED names both the break with existing traditions and the growth of Christianity.',
            'Incorrect. The split became permanent.',
            'Incorrect. Jesuits and other missionaries expanded abroad in this period.',
            'Incorrect. Missionaries from both sides spread Christianity further.',
          ],
        },
        {
          question: 'Sikhism developed in South Asia in a context of',
          choices: [
            'interactions between Hinduism and Islam',
            'Christian missions from Portugal',
            'the spread of Buddhism from China',
            'Safavid conquest of the Punjab',
          ],
          answer: 0,
          explanations: [
            'Correct. Guru Nanak taught in the Punjab, where Hindu and Muslim traditions met.',
            'Incorrect. Portuguese missions were on the coast and didn\'t shape Sikhism.',
            'Incorrect. Buddhism had largely faded in India by then.',
            'Incorrect. The Punjab was under Mughal, not Safavid, rule.',
          ],
        },
        {
          question: 'Luther wrote the Ninety-Five Theses in Latin. Which feature of the source does this best help explain?',
          choices: [
            'Its intended audience of churchmen and scholars',
            'Its purpose of raising money for St. Peter\'s',
            'The point of view of the pope',
            'The historical situation of the Council of Trent',
          ],
          answer: 0,
          explanations: [
            'Correct. Latin was the language of the Church and universities, so it was aimed at learned readers first.',
            'Incorrect. Luther opposed the indulgence sales that raised money for St. Peter\'s.',
            'Incorrect. Luther was criticizing the pope\'s Church, not writing for it.',
            'Incorrect. The Council of Trent began in 1545, after the Theses.',
          ],
        },
      ],
      revisit: 'Reformations split Western Christianity and spread it; Ottoman–Safavid rivalry hardened Sunni–Shi\'a; Sikhism grew from Hindu–Muslim contact in the Punjab. Sourcing: say how POV, purpose, situation or audience shapes the source.',
    },
    {
      id: '3.4',
      ced: 'Unit 3 LO D; KC-4.1, KC-4.3; skill 6.B',
      title: 'Comparison in Land-Based Empires',
      minutes: 7,
      summary:
        'Compare how empires increased and kept their power. Most used the same toolkit (gunpowder armies, loyal elites, religion, buildings, ' +
        'revenue), but each used it differently, especially in how it treated people of other faiths and ethnicities.',
      body: String.raw`### Similarities
- All four relied on **gunpowder armies** to expand.
- All built **loyal elites**: devshirme officials, Mughal nobles given ranks and land revenue, Qing Manchu bannermen.
- All used **religion** and **monumental buildings** to legitimize rule.
- All ruled **diverse peoples** who didn't share the ruler's religion or ethnicity.

### Differences
| Empire | Ruling group | How it handled diversity |
|---|---|---|
| Ottoman | Sunni Turks | Non-Muslims paid a tax but ran their own communities (the millet system) |
| Safavid | Shi'a dynasty ruling Persia | Imposed Shi'a Islam as the state faith |
| Mughal | Sunni Muslims over a Hindu majority | Akbar tolerated; Aurangzeb returned to stricter Islamic rule |
| Qing | Manchu over a Han majority | Adopted Confucian rule but required the Manchu queue hairstyle |

### Making the argument (skill 6.B)
Support a claim with **specific** evidence and explain **how** it supports the claim.

Claim: "The Ottoman and Mughal empires both tolerated religious minorities to hold their empires together, but Mughal tolerance depended more on the ruler."

Evidence: Ottoman millets let Christians and Jews run their own communities across several centuries. Akbar ended the jizya in 1564, but Aurangzeb brought it back in 1679.

Explanation: the Ottoman policy was built into institutions, while the Mughal policy changed with the emperor.

Sort each method to the empire that used it.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which empire?',
            buckets: ['Ottoman', 'Safavid', 'Mughal', 'Qing'],
            items: [
              { label: 'Christian boys trained as janissaries (devshirme)', bucket: 0, why: 'The devshirme was the Ottoman system for recruiting loyal soldiers and officials.' },
              { label: 'Tax farming: districts sold to the highest bidder', bucket: 0, why: 'The CED names Ottoman tax farming.' },
              { label: 'Shi\'a Islam made the state religion', bucket: 1, why: 'Ismail I made Shi\'a Islam the Safavid state faith.' },
              { label: 'Shah Abbas I rebuilds the army with gunpowder units', bucket: 1, why: 'Shah Abbas I ruled the Safavid Empire from 1588 to 1629.' },
              { label: 'Zamindars collect land taxes', bucket: 2, why: 'Zamindars were the Mughal Empire\'s local tax collectors.' },
              { label: 'The Taj Mahal', bucket: 2, why: 'Shah Jahan built the Taj Mahal, a Mughal mausoleum.' },
              { label: 'Han men required to wear the queue', bucket: 3, why: 'The Manchu Qing ordered Han Chinese men to adopt the Manchu hairstyle.' },
              { label: 'Confucian civil service exams kept', bucket: 3, why: 'The Qing kept the exams to win over Han scholar-officials.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which is a similarity among the Ottoman, Safavid, Mughal and Qing empires?',
        choices: [
          'All used gunpowder armies to expand and ruled peoples of many faiths or ethnicities',
          'All made Shi\'a Islam the state religion',
          'All collected taxes mainly through tribute lists',
          'All were founded by Europeans',
        ],
        answer: 0,
        explanations: [
          'Correct. Gunpowder expansion and diverse populations are common to all four.',
          'Incorrect. Only the Safavids were Shi\'a; the Qing weren\'t Muslim at all.',
          'Incorrect. Tribute lists are the CED\'s Mexica example.',
          'Incorrect. None of the four was European.',
        ],
      },
      checkpoints: [
        {
          question: 'Which comparison of Ottoman and Safavid religious policy is most accurate?',
          choices: [
            'The Ottomans let non-Muslim communities run their own affairs, while the Safavids imposed Shi\'a Islam',
            'Both empires imposed Shi\'a Islam on their subjects',
            'The Safavids tolerated all faiths, while the Ottomans banned Christianity',
            'Neither empire had an official religion',
          ],
          answer: 0,
          explanations: [
            'Correct. Ottoman millets organized non-Muslim communities, while the Safavids made Shi\'a Islam the faith of the state.',
            'Incorrect. The Ottomans were Sunni.',
            'Incorrect. The Ottomans allowed Christians and Jews to worship, paying a tax.',
            'Incorrect. Both had an official form of Islam.',
          ],
        },
        {
          question: 'Which piece of evidence best supports the claim that Mughal religious policy depended on the ruler?',
          choices: [
            'Akbar ended the jizya in 1564, and Aurangzeb restored it in 1679',
            'Babur won the Battle of Panipat with cannons',
            'Zamindars collected taxes for the state',
            'Shah Jahan built the Taj Mahal',
          ],
          answer: 0,
          explanations: [
            'Correct. The same policy changed between rulers, which directly supports the claim.',
            'Incorrect. That is evidence about military expansion, not religious policy.',
            'Incorrect. That is evidence about revenue.',
            'Incorrect. That shows architecture, not a change in religious policy.',
          ],
        },
      ],
      revisit: 'Same toolkit (guns, elites, religion, buildings, revenue), different use. Ottoman millets vs Safavid Shi\'a state vs Mughal policy shifting by ruler vs Qing Manchu rule with Confucian exams.',
    },
  ],
};

export default pack;
