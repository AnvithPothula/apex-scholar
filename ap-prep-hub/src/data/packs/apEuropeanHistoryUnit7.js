/**
 * AP European History Unit 7: 19th-Century Perspectives and Political Developments — study pack.
 *
 * Written against the AP European History CED effective Fall 2026 (topics 7.1–7.9, 1815–1914; KC-3.3.I.F–G, 3.4.II–III, 3.5, 3.6). Its
 * illustrative examples (Fichte, the Grimms, Mazzini, Pan-Slavists; Dreyfus, Stoecker's party, Lueger, Herzl; Bismarck's treaties and the Balkan
 * crises; Nietzsche, Sorel, Bergson, Planck; the weapons, transport and medicine of empire; Fashoda, Morocco, Hobson, Lenin, the Congo Reform
 * Association; the Sepoy Mutiny, the Zulu, the Boxers, Meiji Japan; the listed artists and writers) are the evidence. Topics 7.2, 7.3, 7.5, 7.6,
 * 7.7 and 7.8 are split.
 * Quotations (Fichte 1808, Bismarck 1862, Herzl 1896, Darwin 1859, Nietzsche 1882, Ferry 1884, Kipling 1899, Hobson 1902) were checked against
 * Project Gutenberg, the Fordham sourcebooks and the text of Bismarck's speech.
 *
 * Simulations: unification-lab, alliance-lab and fever-lab (new), and coaling-lab from World History 6. The textbook map lists no intelligent
 * textbook for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-european-history/unit-7',
  subject: 'AP European History',
  unit: 'Unit 7: 19th-Century Perspectives and Political Developments',
  examWeight: '10–15% of the exam',
  intro:
    'Between 1815 and 1914, nationalism built two new great powers, Italy and Germany, and shook three old empires. European states took over most of Africa and much of Asia. ' +
    'At the same time, science, philosophy and art moved from confidence to doubt. For each change, ask what it did to the balance of power.',
  sections: [
    {
      id: '7.1', ced: 'KC-3.4–3.6', title: 'Context: Nations, Empires and New Ideas', minutes: 5,
      summary: 'In 1815, the great powers agreed to keep the peace and stop revolutions. That agreement broke down after the 1850s. Nation-states, overseas empires and new ideas then changed Europe together.',
      body: R`### Where Unit 6 left us
| Already in place | What it leads to here |
|---|---|
| **Concert of Europe** (1815) | It holds until the **Crimean War** |
| **Revolutions of 1848** fail | Nationalists turn to **states and armies** |
| **Second Industrial Revolution** | Steel, steam and telegraphs for **empire** |

### Three stories in this unit
1. **Nations.** Italy and Germany unite. The balance of power changes, and a new system of alliances grows.
2. **Empires.** European states compete for land in Africa and Asia.
3. **Ideas.** After 1848, many people trust **facts, science and material causes**. By 1900, thinkers and artists doubt that anyone can see the world objectively.

### How the stories connect
Industry gives states **weapons and railroads**. Nationalism gives them **a public that cares about glory**. Both push them toward **rivalry**, first in Europe and then overseas.`,
      blocks: [sort('Which story is it part of?', ['Nations', 'Empires', 'Ideas'],
        ['Rome becomes the capital of Italy', 'Nations', 'This finishes Italian unification.'],
        ['France and Britain face each other in Sudan', 'Empires', 'This is the Fashoda crisis of 1898.'],
        ['A physicist says that energy comes in small packets', 'Ideas', 'Max Planck proposed this in 1900.'],
        ['Hungary gets its own parliament again', 'Nations', 'The dual monarchy dates from 1867.'],
        ['European states set rules for claiming African coasts', 'Empires', 'They met in Berlin in 1884–1885.'],
        ['A painter shows workers breaking stones', 'Ideas', 'Courbet’s Realism showed ordinary life.'])],
      precheck: ask('What was the Concert of Europe?',
        ['Great powers working together to keep the settlement of 1815', 'They met to prevent wars and revolutions.'],
        ['A music festival held each year in the city of Vienna', 'The name means acting “in concert,” or together.'],
        ['A military alliance of the small German states', 'It was an agreement among the great powers.'],
        ['A trade union for all of Europe’s workers', 'It was made by governments, not workers.']),
      checkpoints: [
        ask('Which change best explains why Italy and Germany could unite after the 1850s?',
          ['The great powers stopped working together to defend the old order', 'The Crimean War had divided them.'],
          ['The great powers agreed at Vienna that both should unite', 'Vienna kept both of them divided.'],
          ['The revolutions of 1848 had already united both countries', 'Those revolutions failed.'],
          ['Austria asked its neighbors to create two new states', 'Austria fought against both.']),
        ask('How did European thought change between about 1850 and 1914?',
          ['From trust in facts and science toward doubt and subjectivity', 'Realism and positivism came first, and modernism followed.'],
          ['From doubt and subjectivity back toward medieval religion', 'Modernism didn’t return to the Middle Ages.'],
          ['From an interest in science toward a complete lack of it', 'Science advanced quickly, but it became less certain.'],
          ['It stayed the same, because most people couldn’t read', 'Literacy rose, and ideas changed a lot.'])],
      revisit: 'The Concert of Europe broke down after the Crimean War. That opened the way for new nation-states. Industry made empire easier. Ideas moved from realism and positivism to modernist doubt.',
    },
    {
      id: '7.2a', ced: 'KC-3.3.I.F, KC-3.4.II.B–C', title: 'Nationalism: From Poets to Prime Ministers', minutes: 9,
      summary: 'Nationalism says that a people with a shared language and past should have its own state. It began as a dream of writers and liberals. After 1848, conservative leaders used it to make their states stronger.',
      body: R`### What nationalists said
| Kind of nationalism | Idea | Example |
|---|---|---|
| **Romantic idealism** | A people has its own spirit, language and stories | **Fichte**, the **Grimm brothers** |
| **Liberal reform** | Free nations will live in peace | **Mazzini** and Young Italy |
| **Political unification** | One people needs one state | **Cavour**, **Bismarck** |
| **Wider "pan" movements** | Related peoples should stand together | **Pan-Slavists** |
| **Chauvinism and racialism** | My nation is better than yours | The Pan-German League |

**Johann Gottlieb Fichte**, *Addresses to the German Nation* (1808), given while Napoleon's army held Berlin:
> "Those who speak the same language are joined to each other by a multitude of invisible bonds."

The Grimm brothers collected **folk tales** and began a great German **dictionary**. That was political too: it told Germans that they were one people before they had one state.

### Conservatives take over the idea
Before 1848, kings feared nationalism. After 1848, a new generation learned to **use** it.
- **Napoleon III** (France) held votes for all men, built railroads and rebuilt Paris. He fought for French glory abroad.
- **Cavour** (Sardinia-Piedmont) made his small kingdom modern and then made it the center of Italy.
- **Bismarck** (Prussia) used wars to win over liberals who wanted a united Germany.

### Austria-Hungary: a state with too many nations
Nationalism could **build** a state, or **break** one. The Habsburg Empire held Germans, Magyars, Czechs, Poles, Croats, Italians and more. After it lost to Prussia in 1866, Emperor Franz Joseph made the **Compromise of 1867**:
- **Two states**, Austria and Hungary, each with its own parliament and government.
- **One ruler**, with a shared army and foreign policy.

The deal gave power to the **Magyars**, the largest minority. It gave much less to the **Slavs**, and they noticed.`,
      blocks: [sort('What did nationalism do here?', ['Joined people together', 'Pulled an empire apart'],
        ['The Grimm brothers collect German folk tales', 'Joined people together', 'Shared stories made a shared identity.'],
        ['Magyars demand their own parliament', 'Pulled an empire apart', 'They won it in 1867.'],
        ['Mazzini founds Young Italy', 'Joined people together', 'He wanted one Italian republic.'],
        ['Czechs ask Vienna for the same rights as Hungary', 'Pulled an empire apart', 'The Compromise left the Slavs out.'],
        ['Serbs under Habsburg rule look to Serbia', 'Pulled an empire apart', 'This threatened Austria-Hungary directly.'],
        ['Northern and southern Germans join one empire', 'Joined people together', 'This happened in 1871.'])],
      precheck: ask('What do nationalists believe?',
        ['People with a shared identity should have their own state', 'Language, history and culture can all build that identity.'],
        ['Workers of all countries should unite against owners', 'That is Marxism.'],
        ['The government should leave trade and business alone', 'That is economic liberalism.'],
        ['Kings rule because God has chosen them', 'That is divine right.']),
      checkpoints: [
        ask('Why did conservative leaders such as Bismarck begin to use nationalism?',
          ['It won popular support for a strong state without a revolution', 'They took the liberals’ best cause.'],
          ['They wanted to break up their own states into small nations', 'They used it to make their states stronger.'],
          ['They hoped to give all their power to elected parliaments', 'Bismarck kept the parliament weak.'],
          ['They believed that all nations were equal and should disarm', 'They used wars to win.']),
        ask('What did the Compromise of 1867 do?',
          ['It made Hungary an equal partner with Austria under one ruler', 'It tried to make the empire stable.'],
          ['It gave every national group in the empire its own parliament', 'Most Slavs were left out.'],
          ['It joined Austria to the new German Empire under Prussia', 'Austria stayed outside Germany.'],
          ['It made Hungary fully independent with its own king', 'Franz Joseph ruled both.'])],
      revisit: 'Fichte, the Grimms and Mazzini imagined nations. Napoleon III, Cavour and Bismarck used nationalism to strengthen states. The Compromise of 1867 shared power with the Magyars and left out the Slavs.',
    },
    {
      id: '7.2b', ced: 'KC-3.3.I.F–G', title: 'Anti-Semitism and Zionism', minutes: 7,
      summary: 'Many Jews in western Europe gained equal rights in the 19th century. But racial nationalism turned old religious hatred into a modern political movement. Zionism was one answer to it.',
      body: R`### Two trends at once
**Acculturation.** In western and central Europe, Jews gained legal equality, went to universities and took part in national life. Many saw themselves as French or German citizens who happened to be Jewish.

**A new anti-Semitism.** Older hatred was mostly about **religion**, and a person could convert. The new kind claimed that Jews were a separate **race**, so nothing they did could ever make them belong. Politicians found that it won votes from people who felt hurt by economic change.

| Example | What happened |
|---|---|
| **Christian Social Party** (Germany, 1878) | The court preacher **Adolf Stoecker** mixed social reform with anti-Semitism |
| **Karl Lueger** (Vienna, mayor from 1897) | He won elections with city services **and** anti-Semitic speeches |
| **Pogroms** (Russian Empire) | Mobs attacked Jewish communities, and millions of Jews emigrated |

### The Dreyfus affair
${steps({ title: 'One trial splits France', steps: [
        { title: '1894: a Jewish officer is accused', body: 'Captain **Alfred Dreyfus** is convicted of selling secrets to Germany. The evidence is weak and partly secret.' },
        { title: 'The army hides the truth', body: 'Evidence points to another officer. The army protects its reputation and uses forged papers.' },
        { title: '1898: “J’Accuse…!”', body: 'The writer **Émile Zola** publishes an open letter that accuses the army and the government.' },
        { title: 'France takes sides', body: 'Republicans and socialists defend Dreyfus. Many in the army and the Church, and many monarchists, oppose him.' },
        { title: '1906: he is cleared', body: 'France separates **church and state** in 1905, partly because of this fight.' }] })}

### Herzl and Zionism
**Theodor Herzl** was a journalist from Austria-Hungary who worked in Paris during the Dreyfus trial. He concluded that acculturation could not protect Jews. In *The Jewish State* (1896), he wrote:
> "We are one people—our enemies have made us one without our consent."

In 1897, he called the **First Zionist Congress** in Basel. **Zionism** is a form of **nationalism**: it uses the same argument as Italian or German nationalists, that a people needs its own state.`,
      blocks: [cards(
        ['Acculturation', 'Taking on the language, dress and customs of the wider society while often keeping one’s own religion.'],
        ['How was the new anti-Semitism different from the old?', 'It claimed that Jews were a race, not only a religion. So conversion or loyalty could not change anything.'],
        ['Dreyfus affair', 'France, 1894–1906. A Jewish officer was wrongly convicted of treason, and the country split over it.'],
        ['Karl Lueger', 'Mayor of Vienna from 1897. He combined popular city services with anti-Semitic politics.'],
        ['Zionism', 'Jewish nationalism: the movement for a Jewish homeland. Herzl organized it in the 1890s.'])],
      precheck: ask('What is Zionism?',
        ['A movement for a Jewish national homeland', 'It grew at the end of the 19th century.'],
        ['A political party that wanted to keep Jews out of public life', 'That describes anti-Semitic parties.'],
        ['A religious order that began in the Middle Ages', 'It was a modern national movement.'],
        ['A plan to unite all of the Slavic peoples', 'That is Pan-Slavism.']),
      checkpoints: [
        ask('Why did the Dreyfus affair matter to people outside the army?',
          ['It forced France to choose between equal rights and national honor', 'Each side had its own idea of France.'],
          ['It started a war between France and the German Empire', 'No war came from it.'],
          ['It proved that French officers had sold secrets for years', 'Dreyfus was innocent.'],
          ['It ended the French Republic and brought back a king', 'The Republic survived and grew stronger.']),
        ask('Which statement best explains the rise of Zionism?',
          ['Even where Jews had equal rights, anti-Semitism was growing', 'Herzl decided that acculturation wasn’t enough.'],
          ['Jews in western Europe had never gained any legal rights', 'Many had gained full equality.'],
          ['Nationalism had almost disappeared from Europe by the 1890s', 'It was at its strongest.'],
          ['The great powers had already offered Jews a state in Europe', 'No such offer was made.'])],
      revisit: 'Western Jews gained rights, but racial anti-Semitism grew (Stoecker, Lueger, Dreyfus). Herzl answered with Zionism, a Jewish form of nationalism (1896–1897).',
    },
    {
      id: '7.3a', ced: 'KC-3.4.II.A, KC-3.4.III.A', title: 'The Crimean War and Italy', minutes: 9,
      summary: 'The Crimean War ended the friendship between Austria and Russia and broke the Concert of Europe. Cavour used the gap. With French help from the north and Garibaldi’s volunteers in the south, Italy was united between 1859 and 1870.',
      body: R`### The Crimean War (1853–1856)
**Russia** wanted influence over the weak **Ottoman Empire**. Britain, France and later Sardinia fought beside the Ottomans, and Russia lost.

| Result | Why it matters |
|---|---|
| The Ottoman Empire looks **weak** | The Balkans become a danger zone |
| **Austria** did not help Russia, which had saved it in 1849 | The two conservative powers are no longer friends |
| **Russia** turns to reform at home | It won't defend the settlement of 1815 |

So by 1856, nobody was ready to **protect the old map**. That is why this war opens the story of Italy and Germany.

### Two very different men
| | **Cavour** | **Garibaldi** |
|---|---|---|
| Place | Prime minister of Sardinia-Piedmont | Soldier and popular hero |
| Method | Diplomacy, railroads, a French alliance | Volunteers in red shirts |
| Wanted | A strong northern kingdom | All of Italy, at first as a republic |

### How it happened
${steps({ title: 'Italy, 1858 to 1870', steps: [
        { title: '1858: a secret deal', body: 'At **Plombières**, Napoleon III agrees to help Sardinia against Austria. France will get **Savoy and Nice**.' },
        { title: '1859: war with Austria', body: 'France and Sardinia win. Sardinia gets **Lombardy**, but Napoleon III stops early, and Austria keeps Venetia.' },
        { title: '1860: votes in the center', body: 'Tuscany, Parma, Modena and the Romagna vote to join Sardinia.' },
        { title: '1860: Garibaldi takes the south', body: 'He lands in Sicily with about a **thousand** men and wins the Kingdom of the Two Sicilies. He then gives it to **King Victor Emmanuel II**.' },
        { title: '1866 and 1870: other people’s wars', body: 'Prussia beats Austria, and Italy gets **Venetia**. Prussia fights France, French troops leave, and Italy takes **Rome**.' }] })}

### What unification didn't solve
The new state used Piedmont's king, laws and taxes. The poor **south** often felt conquered, and the **pope** refused to accept the loss of Rome.`,
      blocks: [sim('unification-lab'), timeline('Put Italian unification in order',
        [1855, 'Sardinia joins the Crimean War'],
        [1859, 'France and Sardinia defeat Austria'],
        [1860, 'Garibaldi lands in Sicily'],
        [1861, 'Victor Emmanuel II becomes king of Italy'],
        [1866, 'Austria gives up Venetia'],
        [1870, 'Italian troops enter Rome'])],
      precheck: ask('Which country ruled much of northern Italy before 1859?',
        ['Austria', 'It held Lombardy and Venetia.'],
        ['Russia', 'Russia had no land in Italy.'],
        ['Britain', 'Britain had no land in northern Italy.'],
        ['Prussia', 'Prussia was in northern Germany.']),
      checkpoints: [
        ask('How did the Crimean War help Italy to unite?',
          ['It separated Austria from Russia, so Austria stood alone', 'Nobody defended the order of 1815 any longer.'],
          ['It gave Sardinia a large part of the Ottoman Empire', 'Sardinia gained attention, not land.'],
          ['It made Russia the main protector of Italian nationalists', 'Russia was dealing with its own reforms.'],
          ['It destroyed the French army, so Italy was left in peace', 'France won and later helped Sardinia.']),
        ask('Which statement about Italian unification is best supported?',
          ['It depended on diplomacy, volunteers and the wars of others', 'Cavour, Garibaldi and Prussia all played a part.'],
          ['It was a peaceful process that every state voted for freely', 'Several parts came after wars.'],
          ['It was led from the start by the pope in Rome', 'The pope opposed it.'],
          ['It was the work of southern armies that conquered the north', 'The northern kingdom led it.'])],
      revisit: 'Crimea broke the Concert and separated Austria from Russia. Cavour used French help (1859), votes joined the center, Garibaldi won the south (1860), and Prussia’s wars brought Venetia (1866) and Rome (1870).',
    },
    {
      id: '7.3b', ced: 'KC-3.4.III.B', title: 'Bismarck Unites Germany', minutes: 8,
      summary: 'Bismarck used Realpolitik: he cared about power and results, not ideals. Three short wars against Denmark, Austria and France created a German Empire led by Prussia in 1871.',
      body: R`### Realpolitik
In 1862, Prussia's parliament refused to pay for a bigger army. King William I made **Otto von Bismarck** his prime minister. Bismarck collected the taxes without parliament's approval and told it:
> The great questions of the day are not decided by speeches and majority votes, but "by **iron and blood**."

**Realpolitik** means politics based on **power and interest**, not on principles.

### Three wars, three purposes
| War | Bismarck's move | Result |
|---|---|---|
| **Denmark, 1864** | Fights beside Austria for Schleswig and Holstein | He gets a quarrel with Austria |
| **Austria, 1866** | Keeps France and Russia out; wins in seven weeks | Austria is pushed out of Germany; the north joins Prussia |
| **France, 1870–1871** | Shortens the **Ems telegram** so that it insults France | The southern states join; Germany takes **Alsace-Lorraine** |

On January 18, 1871, the **German Empire** was proclaimed in the Hall of Mirrors at **Versailles**. France did not forget it.

### The tools
- **Diplomacy:** He fought one enemy at a time and kept the others neutral.
- **Industry:** **Railroads** moved troops quickly. The **breech-loading rifle** beat Austria's slower guns, and Krupp's steel cannon beat France.
- **Democratic methods, used from above:** All men could vote for the **Reichstag**. But the chancellor answered to the **emperor**, and Prussia controlled the upper house.

After the victory of 1866, many liberals **forgave** Bismarck for breaking the constitution. They got the nation that they wanted, and he kept the power.

### Compare
Go back to the simulation in 7.3a and choose **Germany**. With its gains of 1866, Prussia held about **60%** of the new empire's people. Sardinia-Piedmont held only about **20%** of Italy's.`,
      blocks: [timeline('Put German unification in order',
        [1862, 'Bismarck becomes prime minister of Prussia'],
        [1864, 'Prussia and Austria beat Denmark'],
        [1866, 'Austria loses to Prussia'],
        [1867, 'The North German Confederation begins'],
        [1870, 'The Ems telegram is published'],
        [1871, 'An empire is proclaimed at Versailles'])],
      precheck: ask('What does “Realpolitik” mean?',
        ['Politics based on power and practical results', 'Ideals come second.'],
        ['Politics based on the will of the elected parliament', 'Bismarck ignored parliament when he could.'],
        ['Politics based on the teachings of the Church', 'He even fought the Catholic Church in the 1870s.'],
        ['Politics based on the rights of small nations', 'He used nations for the state’s power.']),
      checkpoints: [
        ask('Why did the war with France help Bismarck unite Germany?',
          ['A common enemy brought the southern states to Prussia’s side', 'Bavaria and the others joined during the war.'],
          ['France agreed to become a member of the new German Empire', 'France was the enemy.'],
          ['Austria joined the war and then entered the German Empire', 'Austria stayed out of both.'],
          ['The French defeat gave Prussia its first railroad network', 'Prussia already had railroads, and it used them to win.']),
        ask('Which feature of the German Empire shows “democratic mechanisms” controlled from above?',
          ['All men elected the Reichstag, but it couldn’t remove the chancellor', 'The chancellor answered to the emperor.'],
          ['The Reichstag chose the emperor in an election every five years', 'The emperor was the king of Prussia.'],
          ['Women could vote for the Reichstag, but men could not', 'Only men could vote.'],
          ['The empire had no parliament or elections of any kind', 'It had both.'])],
      revisit: 'Realpolitik: power over ideals. Denmark 1864, Austria 1866, France 1870–1871. Diplomacy, railroads and rifles won the wars. All men voted, but the emperor and chancellor held power.',
    },
    {
      id: '7.3c', ced: 'KC-3.4.III.C–D', title: 'Alliances: Bismarck’s System and Its Collapse', minutes: 9,
      summary: 'After 1871, Bismarck wanted peace, and he used treaties to keep France alone. After he was dismissed in 1890, Russia and France became allies. Europe slowly divided into two camps.',
      body: R`### The problem after 1871
Germany now had what it wanted. **France** wanted Alsace-Lorraine back, but it couldn't win alone. So Bismarck's aim was simple: **never let France find an ally**, and never let Germany fight on **two fronts**.

### Bismarck's web
| Treaty | Members | Promise |
|---|---|---|
| **Three Emperors' League** (1873, renewed 1881) | Germany, Austria-Hungary, Russia | Consult; later, stay neutral |
| **Dual Alliance** (1879) | Germany, Austria-Hungary | Fight together if **Russia** attacks |
| **Triple Alliance** (1882) | + Italy | Help against a **French** attack |
| **Reinsurance Treaty** (1887) | Germany, Russia | Stay neutral in most wars |

The weak point was the **Balkans**. Austria-Hungary and Russia both wanted influence there, and Bismarck needed both as friends.

### After 1890
${steps({ title: 'From one web to two camps', steps: [
        { title: '1890: Bismarck is dismissed', body: 'The young emperor **William II** wants to rule himself. Germany lets the Reinsurance Treaty **end**.' },
        { title: '1894: Russia finds France', body: 'Russia is alone and needs loans. The **Franco-Russian Alliance** gives Germany enemies on two sides.' },
        { title: '1898 on: Germany builds a navy', body: 'This worries **Britain**, which depends on the sea.' },
        { title: '1904 and 1907: Britain settles old quarrels', body: 'It makes the **Entente Cordiale** with France and then an agreement with Russia. These are **not** promises to fight.' },
        { title: 'By 1907: two groups', body: 'The **Triple Alliance** faces the **Triple Entente**. Every crisis now tests both.' }] })}

### Use the simulation
Choose "France attacks Germany" in **1888** and then in **1900**. Then try "Germany attacks France." Notice that these alliances were **defensive**: who starts the war matters.`,
      blocks: [sim('alliance-lab')],
      precheck: ask('After 1871, which country did Bismarck want to keep without allies?',
        ['France', 'It wanted Alsace-Lorraine back.'],
        ['Austria-Hungary', 'It became Germany’s closest ally.'],
        ['Italy', 'It joined the Triple Alliance.'],
        ['Russia', 'He worked hard to keep it friendly.']),
      checkpoints: [
        ask('Why did Bismarck sign the Reinsurance Treaty with Russia?',
          ['To keep Russia away from France and avoid a two-front war', 'It was the key to isolating France.'],
          ['To get Russian help for a new German attack on Austria', 'Austria-Hungary was his ally.'],
          ['To divide the lands of the Ottoman Empire with Britain', 'Britain wasn’t part of it.'],
          ['To win Russian support for a large German navy', 'The naval race came after him.']),
        ask('What was the most important result of ending the Reinsurance Treaty in 1890?',
          ['Russia looked for a new partner and found it in France', 'Their alliance was in force by 1894.'],
          ['Russia and Germany went to war with each other at once', 'That war came in 1914.'],
          ['Italy left the Triple Alliance and joined Russia in the same year', 'Italy stayed in it until World War I.'],
          ['Britain signed a military alliance with Austria-Hungary', 'Britain made no such alliance.'])],
      revisit: 'Bismarck isolated France with the Three Emperors’ League, the Dual and Triple Alliances and the Reinsurance Treaty. After 1890, France and Russia joined (1894). Britain settled with both (1904, 1907).',
    },
    {
      id: '7.3d', ced: 'KC-3.4.III.E', title: 'Crises in the Balkans', minutes: 7,
      summary: 'As the Ottoman Empire weakened, new Balkan states grew, and Austria-Hungary and Russia competed over them. Each crisis from 1878 to 1913 left someone angry and made a general war more likely.',
      body: R`### Why the Balkans?
Three forces met in one place:
1. The **Ottoman Empire** was losing control.
2. **Balkan peoples** (Serbs, Bulgarians, Greeks, Romanians) wanted their own, larger states.
3. **Austria-Hungary** feared Slavic nationalism, and **Russia** claimed to protect the Slavs.

### Four crises
| Crisis | What happened | Who was left angry |
|---|---|---|
| **Congress of Berlin, 1878** | After Russia beat the Ottomans, the powers cut back its gains. Serbia, Romania and Montenegro became independent. Austria-Hungary **occupied Bosnia** | **Russia**, Serbia |
| **Bosnia, 1908** | Austria-Hungary **annexed** Bosnia-Herzegovina. Germany backed it, and Russia gave way | **Serbia**, Russia |
| **First Balkan War, 1912–1913** | Serbia, Bulgaria, Greece and Montenegro took most of the Ottomans' land in Europe | The Ottomans; Serbia, which was kept from the sea |
| **Second Balkan War, 1913** | Bulgaria attacked its old allies and lost | **Bulgaria** |

### The result by 1913
- **Serbia** was larger and more confident. Many Serbs still lived under Austria-Hungary.
- **Austria-Hungary** saw Serbia as a deadly threat.
- **Russia** had given way in 1908 and didn't want to do so again.

Bismarck had warned that the Balkans weren't worth a war to Germany. By 1914, Germany's closest ally thought that they were.`,
      blocks: [timeline('Put the Balkan crises in order',
        [1878, 'The Congress of Berlin redraws the map'],
        [1908, 'Austria-Hungary annexes Bosnia'],
        [1912, 'The Balkan League attacks the Ottomans'],
        [1913, 'Bulgaria turns on its former allies'],
        [1914, 'A Serb shoots an archduke in Sarajevo'])],
      precheck: ask('Which empire was losing its land in the Balkans during the 19th century?',
        ['The Ottoman Empire', 'People called it “the sick man of Europe.”'],
        ['The British Empire', 'Its land was mostly overseas.'],
        ['The German Empire', 'It had no land in the Balkans.'],
        ['The French Empire', 'It had no land in the Balkans after Napoleon.']),
      checkpoints: [
        ask('Why did the annexation of Bosnia in 1908 anger Serbia?',
          ['Many Serbs lived there, and Serbia hoped to gain it', 'It blocked the dream of a larger Serb state.'],
          ['Bosnia had been a province of Serbia since the year 1815', 'It had been Ottoman, and Austria-Hungary ran it from 1878.'],
          ['Austria-Hungary gave the province to Bulgaria as a gift', 'Austria-Hungary kept it.'],
          ['Serbia had just paid Austria-Hungary for the province', 'There was no such sale.']),
        ask('What did the Balkan crises have in common?',
          ['Local nationalism pulled rival great powers into the quarrel', 'Russia and Austria-Hungary were on opposite sides.'],
          ['They were caused by colonies that Germany held in the region', 'Germany had no colonies there.'],
          ['Each one ended with a treaty that satisfied all of the states', 'Each one left someone angry.'],
          ['They were settled without any part for the great powers', 'The powers stepped in every time.'])],
      revisit: 'Ottoman decline + Balkan nationalism + Austro-Russian rivalry. Berlin 1878, Bosnia 1908, Balkan Wars 1912–1913. Serbia grew, Austria-Hungary felt threatened, and Russia didn’t want to give way again.',
    },
    {
      id: '7.4', ced: 'KC-3.6.II.B', title: 'Darwin and Social Darwinism', minutes: 7,
      summary: 'Darwin explained how species change through natural causes. Others took his words out of biology and used them to defend inequality, racism and empire. That use is called Social Darwinism.',
      body: R`### What Darwin argued
In *On the Origin of Species* (1859), Charles Darwin used evidence from fossils, animal breeding and his voyage on the *Beagle*.
1. Living things **vary**, and they have more young than can survive.
2. Some variations **help** an individual to survive and have young.
3. These helpful traits become more common over many generations.

> "I have called this principle, by which each slight variation, if useful, is preserved, by the term of **Natural Selection**."

In *The Descent of Man* (1871), he included **humans**. This was a **material** explanation: it needed no plan and no special creation. It fit the realist mood after 1848, and it troubled many religious readers.

### What others did with it
**Social Darwinism** applied "survival of the fittest" to classes, nations and so-called races. The phrase came from the philosopher **Herbert Spencer**, not from Darwin.

| Claim made in Darwin's name | Used to defend |
|---|---|
| The rich are rich because they are "fitter" | No help for the poor |
| Nations must struggle or die | Armies and war |
| Europeans are a "higher race" | Empire and racial laws |

### Why it was wrong
- "Fit" means **suited to an environment**. It doesn't mean better, stronger or more moral.
- Natural selection describes what **happens**. It can't tell anyone what they **should** do.
- The differences that Social Darwinists pointed to came from **history**: weapons, wealth and industry.

The course guide uses the word **"inadvertently"**: Darwin didn't write to justify racism, but his theory was used that way.`,
      blocks: [sort('Darwin’s science, or Social Darwinism?', ['Darwin’s science', 'Social Darwinism'],
        ['Birds with useful beaks leave more young', 'Darwin’s science', 'This is natural selection.'],
        ['Poor people should not be helped, because they are unfit', 'Social Darwinism', 'It turns biology into a social rule.'],
        ['Species change over many generations', 'Darwin’s science', 'This is evolution.'],
        ['Strong nations have a right to conquer weak ones', 'Social Darwinism', 'It was used to defend empire.'],
        ['Humans and apes share ancestors', 'Darwin’s science', 'He argued this in 1871.'],
        ['War makes a people healthier', 'Social Darwinism', 'Militarists used this claim.'])],
      precheck: ask('What is natural selection?',
        ['Useful traits spread because their owners leave more young', 'It works over many generations.'],
        ['Animals choose which new traits they would like to have', 'No choice is involved.'],
        ['The strongest animal in each group kills all the others', 'Fitness isn’t the same as strength.'],
        ['Species stay exactly the same from the day they appear', 'Darwin argued that they change.']),
      checkpoints: [
        ask('A speaker in 1890 says, “Empire is only nature’s law: the fit rule the unfit.” What is the problem with this argument?',
          ['It uses a theory about biology to justify a political choice', 'It also treats power as proof of merit.'],
          ['It gives a correct summary of what Darwin wrote in 1859', 'The *Origin* says nothing like this about empires.'],
          ['It shows that Darwin was a member of the government', 'He was a scientist.'],
          ['It rejects the idea that nations compete with each other', 'It takes that idea too far.']),
        ask('Why is Darwin’s theory called a “material” explanation of life?',
          ['It relies on natural causes that can be observed', 'It doesn’t need a plan or a purpose.'],
          ['It says that people should try to own more things', 'That is a different meaning of the word.'],
          ['It was paid for by the owners of textile factories', 'That has nothing to do with the term.'],
          ['It claims that feelings are more important than facts', 'That is closer to Romanticism.'])],
      revisit: 'Darwin (1859, 1871): natural selection, a material explanation. Social Darwinists such as Spencer applied “survival of the fittest” to society. It was used to defend inequality, racism and empire.',
    },
    {
      id: '7.5a', ced: 'KC-3.6.II.A, KC-3.6.III.C', title: 'Positivism and the New Physics', minutes: 6,
      summary: 'Positivists believed that science could explain everything, even society. Around 1900, physics itself became strange. Planck and Einstein showed that Newton’s laws were not the whole truth.',
      body: R`### Positivism: science for everything
**Positivism** says that only **science**, based on observed facts, gives real knowledge. The French thinker **Auguste Comte** wanted to study society the same way and gave us the word **sociology**.

It was a confident philosophy for a confident time. Look at what people had seen: railroads, vaccines, electric light and steel.

### Then the ground moved
Since Newton (Unit 4), the universe had looked like a **machine**: the same laws, everywhere, with exact results.

| Scientist | Discovery | Why it was a shock |
|---|---|---|
| **Marie and Pierre Curie** (1898) | Radioactive elements | Atoms aren't solid and permanent |
| **Max Planck** (1900) | Energy comes in small packets, or **quanta** | Nature isn't smooth and continuous |
| **Albert Einstein** (1905) | **Relativity**: time and space depend on the observer's motion | There is no single, fixed clock |

### Be careful with the claim
Newton's laws still work for bridges and planets. What ended was the belief that they were a **complete and final** picture. If even physics wasn't certain, people asked, what was?

Don't write that Einstein proved "everything is relative." His theory has exact laws. But the **word** became popular, and it joined a wider mood of doubt.`,
      blocks: [cards(
        ['Positivism', 'The philosophy that science alone gives knowledge. Auguste Comte wanted to use it to study society.'],
        ['Max Planck', 'In 1900, he proposed that energy comes in small packets (quanta). This began quantum physics.'],
        ['Einstein’s relativity', '1905: measurements of time and space depend on how the observer moves. It showed the limits of Newton’s physics.'],
        ['Marie and Pierre Curie', 'They found new radioactive elements in 1898. Atoms could change, so they weren’t permanent.'],
        ['Why did the new physics matter outside science?', 'If Newton’s laws weren’t the final truth, people were less sure that anything could be known objectively.'])],
      precheck: ask('What did positivists trust most?',
        ['Observed facts and the scientific method', 'They thought that science alone gives knowledge.'],
        ['Emotion, imagination and the beauty of nature', 'Those are Romantic ideas.'],
        ['The traditions of kings and the Church', 'Those are conservative ideas.'],
        ['Dreams and the hidden parts of the mind', 'That is closer to Freud.']),
      checkpoints: [
        ask('How did Planck and Einstein affect the older view of nature?',
          ['They showed that Newton’s physics wasn’t a complete description', 'It fails for the very small and the very fast.'],
          ['They proved that every calculation Newton made was useless', 'His laws still work for most things.'],
          ['They confirmed that the universe runs like a simple machine', 'Their work made it look less simple.'],
          ['They argued that science should be replaced with religion', 'Neither one argued this.']),
        ask('Which person would a positivist most admire?',
          ['A researcher who counts crimes to find the causes of crime', 'This uses the methods of science on society.'],
          ['A poet who writes about the mystery of an old ruin', 'That is Romanticism.'],
          ['A philosopher who praises instinct over reason', 'That is closer to Nietzsche.'],
          ['A king who rules by the will of God', 'Positivists wanted evidence.'])],
      revisit: 'Positivism (Comte): only science gives knowledge. Then the Curies, Planck (quanta, 1900) and Einstein (relativity, 1905) showed that Newton’s physics wasn’t the final truth.',
    },
    {
      id: '7.5b', ced: 'KC-3.6.III.A–B', title: 'The Irrational: Nietzsche, Bergson, Sorel, Freud', minutes: 7,
      summary: 'By the end of the century, some thinkers said that reason doesn’t rule human life. They pointed to will, instinct, myth and the unconscious mind. This loss of confidence is the start of modernism.',
      body: R`### Four thinkers against pure reason
| Thinker | Main idea | Word to remember |
|---|---|---|
| **Friedrich Nietzsche** | Old Christian and middle-class values are dead; strong individuals must create new ones | **Will to power** |
| **Henri Bergson** | Life is a flowing creative force; **intuition** understands it better than analysis | *Élan vital* (life force) |
| **Georges Sorel** | People act because of powerful **myths**, such as the general strike; violence can renew society | **Myth** |
| **Sigmund Freud** | Much of the mind is **unconscious**; hidden desires fight with the rules of society | **The unconscious** |

### Nietzsche in his own words
*The Joyful Wisdom* (1882):
> "God is dead! God remains dead! And we have killed him!"

He wasn't celebrating. He meant that educated Europeans no longer really **believed**, and that they hadn't seen what would follow if the base of their morals was gone.

### Freud's picture of the mind
In *The Interpretation of Dreams* (1899), Freud, a doctor in Vienna, said that dreams show wishes that we hide even from ourselves. Later he described three parts:
- **Id:** desires that want everything now.
- **Superego:** the rules we learn from parents and society.
- **Ego:** the part that tries to manage both.

Many of his claims aren't accepted today. His **influence** on art, writing and everyday language was huge.

### Why it belongs in a history course
- It broke with the **Enlightenment** belief that people are mainly rational.
- The idea that **struggle brings progress** fit with militarism and Social Darwinism.
- Later, extreme movements used parts of Nietzsche and Sorel. That isn't proof that these writers wanted fascism.`,
      blocks: [sort('Who would say it?', ['Nietzsche', 'Bergson', 'Sorel', 'Freud'],
        ['Your dreams show wishes you hide from yourself', 'Freud', 'He studied the unconscious.'],
        ['The old morality is finished, so create your own values', 'Nietzsche', 'This follows from “God is dead.”'],
        ['A great strike is a myth that moves workers to act', 'Sorel', 'He wrote about this in 1908.'],
        ['Intuition grasps life better than cold analysis', 'Bergson', 'Life is a creative flow for him.'],
        ['Desire and social rules struggle inside each of us', 'Freud', 'The ego must manage both.'],
        ['Most people follow the herd and fear greatness', 'Nietzsche', 'He attacked “herd” morality.'])],
      precheck: ask('What did Freud study?',
        ['The unconscious mind', 'He believed that hidden wishes shape behavior.'],
        ['The movement of the planets', 'That is astronomy.'],
        ['The prices of goods in cities', 'That is economics.'],
        ['The origin of species', 'That was Darwin.']),
      checkpoints: [
        ask('What do Nietzsche, Bergson, Sorel and Freud have in common?',
          ['They doubted that reason is the main force in human life', 'They stressed will, intuition, myth and the unconscious.'],
          ['They believed that science would soon answer every question', 'That is positivism.'],
          ['They wanted Europe to return to the rule of the Church', 'Nietzsche attacked Christian morality.'],
          ['They worked together to unite the German states', 'Two of them were French, and none did this.']),
        ask('How did these ideas challenge the Enlightenment?',
          ['The Enlightenment saw people as rational beings; they didn’t', 'This is the key contrast for an essay.'],
          ['The Enlightenment rejected science, and they defended it', 'The Enlightenment admired science.'],
          ['The Enlightenment was about emotion, and they were about order', 'This is the wrong way around.'],
          ['They repeated its arguments in simpler language', 'They broke with it.'])],
      revisit: 'Nietzsche: “God is dead,” will to power. Bergson: intuition and life force. Sorel: myth and violence. Freud: the unconscious. All of them doubted that reason rules people.',
    },
    {
      id: '7.6a', ced: 'KC-3.5.I', title: 'New Imperialism: Why?', minutes: 7,
      summary: 'After about 1870, European states took over most of Africa and large parts of Asia. Rivalry, markets and raw materials pushed them. Claims of racial and cultural superiority told them that they were right.',
      body: R`### What was "new"?
| Older empire (1500–1800) | New Imperialism (after c. 1870) |
|---|---|
| Mostly the **Americas** and trading posts | Mostly **Africa and Asia** |
| Settlers, plantations, coastal forts | Direct rule or control over **large areas inland** |
| Joint-stock companies, slave trade | Industrial states, steamships, machine guns |

In 1870, Europeans controlled about **10%** of Africa. By 1914, it was about **90%**. Only **Ethiopia** and **Liberia** stayed independent.

### Three kinds of motive
**1. Political and strategic.** A colony gave a state **prestige** and bases. Britain took control of **Egypt** in 1882 to protect the Suez Canal, the way to India. Often a state took land mainly so that its rival couldn't.

**2. Economic.** Factories needed **rubber, cotton, palm oil and tin**. Owners wanted new **markets** and places to invest. In fact, many colonies cost governments more than they brought in, but private companies could still get rich.

**3. Cultural and racial.** Imperialists claimed that they were helping "lower" peoples.
- **Jules Ferry**, France, 1884: the higher races "have a right over the lower races." He called it a **duty to civilize**, the *mission civilisatrice*.
- **Rudyard Kipling**, "The White Man's Burden" (1899), written to the United States about the Philippines:
> "Take up the White Man's burden— / Send forth the best ye breed—"

### Read these sources with care
Ask **who is speaking, and to whom**. Ferry was a politician defending the cost of colonies in parliament. He gave economic reasons in the same speech. A claim about "duty" can be sincere and still hide an interest.`,
      blocks: [sort('Which motive is it?', ['Political or strategic', 'Economic', 'Cultural or racial'],
        ['A company wants cheap rubber for tires', 'Economic', 'Raw materials drove many claims.'],
        ['Britain wants to guard the canal to India', 'Political or strategic', 'It took control of Egypt in 1882.'],
        ['A minister speaks of a duty to civilize', 'Cultural or racial', 'This is the mission civilisatrice.'],
        ['A state claims a desert so that its rival cannot', 'Political or strategic', 'Rivalry made poor land look valuable.'],
        ['Factory owners look for new customers', 'Economic', 'They wanted markets for their goods.'],
        ['A writer calls empire a burden for white men', 'Cultural or racial', 'This is Kipling in 1899.'])],
      precheck: ask('What was the New Imperialism?',
        ['European control of much of Africa and Asia after about 1870', 'It was faster and went farther inland than before.'],
        ['The Spanish conquest of the Aztec and Inca empires', 'That was in the 16th century.'],
        ['The spread of French rule in Europe under Napoleon', 'That ended in 1815.'],
        ['The independence of the colonies in Latin America', 'That was the opposite, in the early 1800s.']),
      checkpoints: [
        ask('Which evidence best supports the claim that strategy mattered more than profit?',
          ['States spent money to hold land that brought in very little', 'Governments paid for prestige and position.'],
          ['Rubber companies in the Congo made very large profits', 'This supports the economic argument.'],
          ['Cotton mills in Britain needed more raw cotton each year', 'This supports the economic argument.'],
          ['Missionaries opened schools in many African towns', 'This is about cultural motives.']),
        ask('Why should a historian be careful with Ferry’s speech?',
          ['He was trying to win support for a costly policy', 'His purpose shaped the reasons that he gave.'],
          ['He was a private citizen with no link to politics', 'He was a leading politician.'],
          ['He opposed all colonies and attacked those who had them', 'He defended them.'],
          ['He spoke in 1984, a century after the events', 'He spoke in 1884.'])],
      revisit: 'Motives: rivalry and strategy (Egypt, 1882), raw materials and markets, and claims of superiority (Ferry, Kipling, Social Darwinism). Africa went from about 10% to about 90% under European control.',
    },
    {
      id: '7.6b', ced: 'KC-3.5.II', title: 'New Imperialism: How?', minutes: 8,
      summary: 'Europeans had wanted land in Africa and Asia for centuries. What changed was technology. New weapons, ships, telegraphs and medicine made conquest cheaper and quicker.',
      body: R`### Tools of empire
| Tool | Examples | What it changed |
|---|---|---|
| **Weapons** | **Minié ball**, **breech-loading rifle**, **machine gun** | Small armies could beat large ones |
| **Transport** | **Steamships**, railroads, the **Suez Canal** (1869) | Troops and goods moved up rivers and across oceans |
| **Communication** | **Telegraph**, **photography** | London could send orders in hours; photos sold empire at home |
| **Medicine** | **Quinine**, **germ theory**, **antiseptics**, **anesthesia** | More Europeans survived |

### A few details that earn points
- The **Minié ball** (1840s) made rifles quick to load, so soldiers could hit targets from much farther away.
- A **breech-loader** loads from the back, so a soldier can lie down and still fire quickly.
- At **Omdurman** (Sudan, 1898), British and Egyptian troops with machine guns killed more than 10,000 of the Mahdi's followers and lost fewer than 50 men.

### Medicine: more than one pill
In 1841, a British expedition went up the **Niger River**. Of about 150 Europeans, more than 40 soon died of fever. In 1854, another Niger expedition took **quinine** every day, and **nobody died**.

But quinine was only part of it. In **India**, the army cut deaths mainly with **clean water and drains**. That is a **public health** project, like those in European cities (Unit 6). **Louis Pasteur's** germ theory later explained why this worked.

### An exam habit
Technology explains **how** and **when**. It doesn't explain **why**. A strong essay uses both: motives made Europeans **want** empire, and tools made it **possible**.`,
      blocks: [sim('fever-lab'), sim('coaling-lab')],
      precheck: ask('Which disease does quinine help to fight?',
        ['Malaria', 'It had killed many Europeans in West Africa.'],
        ['Cholera', 'Clean water prevents cholera.'],
        ['Smallpox', 'A vaccine prevents smallpox.'],
        ['Influenza', 'Quinine doesn’t cure it.']),
      checkpoints: [
        ask('Why did most of inland Africa stay outside European control until the late 1800s?',
          ['Disease and African resistance made conquest too costly', 'Quinine, steamers and new guns changed this.'],
          ['Europeans didn’t know that Africa existed before 1850', 'They had traded on its coasts since the 1400s.'],
          ['European states had agreed never to enter the continent', 'There was no such agreement.'],
          ['There were no people or states in the interior of Africa', 'There were many states and peoples.']),
        ask('Which statement best shows how two tools worked together?',
          ['Steamers carried troops upriver, and quinine kept them alive', 'Either one alone would have done much less.'],
          ['Photography replaced the machine gun in most battles', 'They had completely different uses.'],
          ['The telegraph carried soldiers from London to Bombay', 'It carried messages.'],
          ['Anesthesia allowed ships to travel without any coal', 'It lets doctors operate without pain.'])],
      revisit: 'Weapons (Minié ball, breech-loader, machine gun), transport (steamships, Suez), communication (telegraph, photography) and medicine (quinine, germ theory, public health) made empire possible.',
    },
    {
      id: '7.7a', ced: 'KC-3.5.III.A–B', title: 'Empire Comes Home: Rivalry and Debate', minutes: 8,
      summary: 'Competition for colonies caused crises between European states. It also changed European art and writing, and started a hot argument about whether empire was right, or even useful.',
      body: R`### Diplomatic tension
| Event | What happened | Effect |
|---|---|---|
| **Berlin Conference, 1884–1885** | Bismarck hosted the powers. They set rules for claiming African coasts. **No African ruler was invited** | Claims came faster |
| **Fashoda, 1898** | French and British forces met in Sudan. **France withdrew** | It almost led to war, but later the two became friends |
| **First Moroccan Crisis, 1905** | William II spoke in Tangier against French control | Britain **supported France** |
| **Second Moroccan Crisis, 1911** | Germany sent the gunboat *Panther* to Agadir | Britain and France moved **closer** |

Germany hoped to **split** the Entente in Morocco. It did the opposite.

### The debate about empire
| For | Against |
|---|---|
| **Pan-German League** (1890s): Germany must expand | **J. A. Hobson**, *Imperialism* (1902): a few investors gain, and the nation pays |
| Colonial societies, popular newspapers | **Lenin** (1916): imperialism is the highest stage of **capitalism** and leads to war |
| Many missionaries and traders | **Congo Reform Association** (1904): exposes murder and forced labor |

Hobson said that too much money looking for profit was "the **taproot** of Imperialism." He wanted higher wages at home instead of colonies.

### The Congo
King **Leopold II** of Belgium held the Congo as his **own private property**. His agents took rubber with hostage-taking, mutilation and killing. **E. D. Morel** noticed that ships brought rubber out and took mostly **guns** back. His campaign used **photographs** and public meetings. In 1908, the Belgian state took the colony from the king.

### Empire in art and books
- **Japanese prints** gave Monet, Degas and Van Gogh new ideas about flat color and unusual angles.
- **African masks** influenced Picasso and early Cubism.
- **Joseph Conrad's** *Heart of Darkness* (1899) showed greed behind talk of civilization.`,
      blocks: [sort('Supporter or critic of empire?', ['Supporter', 'Critic'],
        ['The Pan-German League asks for more colonies', 'Supporter', 'It wanted Germany to expand.'],
        ['Hobson says that only investors gain', 'Critic', 'He wanted higher wages at home instead.'],
        ['Morel publishes reports about forced labor', 'Critic', 'He helped to found the Congo Reform Association.'],
        ['Ferry speaks of a duty to civilize', 'Supporter', 'He defended French colonies.'],
        ['Lenin links empire to the crisis of capitalism', 'Critic', 'He saw it as a cause of war.'],
        ['Kipling asks Americans to take up a burden', 'Supporter', 'The poem calls them to rule the Philippines.'])],
      precheck: ask('What did the Berlin Conference of 1884–1885 do?',
        ['It set rules for European claims in Africa', 'African rulers weren’t invited.'],
        ['It ended European rule in Africa', 'It made the claims come faster.'],
        ['It divided Germany into two states', 'That was after World War II.'],
        ['It gave Bosnia to Austria-Hungary', 'That was the Congress of Berlin in 1878.']),
      checkpoints: [
        ask('What was the main effect of the Moroccan crises?',
          ['Britain and France grew closer against Germany', 'Germany had hoped to separate them.'],
          ['Germany gained Morocco as its largest colony', 'France took Morocco in 1912.'],
          ['France and Germany became close military allies', 'Their relations became worse.'],
          ['Britain left the Entente and joined Germany', 'Britain supported France.']),
        ask('How did Hobson and Lenin differ from Kipling?',
          ['They explained empire by economic interest, not by duty', 'Both linked it to capital looking for profit.'],
          ['They argued that empire was good for the people it ruled', 'That is closer to Kipling’s claim.'],
          ['They thought that Britain should have a larger empire', 'They were critics of empire.'],
          ['They believed that empire had no link to money at all', 'Money was the center of their argument.'])],
      revisit: 'Fashoda (1898) and Morocco (1905, 1911) tested alliances and pushed Britain toward France. Hobson, Lenin and the Congo Reform Association attacked empire; the Pan-German League wanted more. Asian and African art influenced Europe.',
    },
    {
      id: '7.7b', ced: 'KC-3.5.III.C', title: 'Answers to Empire: Resistance and Reform', minutes: 8,
      summary: 'People in Asia and Africa fought, negotiated, organized and modernized. Over time, leaders with a European education used European ideas, such as rights and nationhood, against European rule.',
      body: R`### Five responses
| Response | What happened | Result |
|---|---|---|
| **Sepoy Mutiny** (India, 1857–1858) | Indian soldiers and many others rose up. One spark was a new **rifle cartridge** said to be greased with cow and pig fat | It was crushed. The **Crown** replaced the East India Company |
| **Zulu resistance** (southern Africa, 1879) | The Zulu destroyed a British force at **Isandlwana** | Britain sent more troops and won within months |
| **Boxer Rebellion** (China, 1899–1901) | Fighters attacked foreigners and Chinese Christians and besieged the foreign legations in Beijing | **Eight powers** sent troops; China had to pay a huge sum |
| **Indian National Congress** (1885) | Educated Indians asked for a larger part in government | It later led the **independence** movement |
| **Meiji Restoration** (Japan, from 1868) | Japan built industry, an army and a constitution with foreign models | It stayed **independent** and became an empire itself |

The course guide calls the Congress the "Indian Congress Party."

### Two patterns
**Early resistance** often used local armies and beliefs, and it was usually defeated by better weapons. **Later movements** used newspapers, parties, law and Western ideas of **rights and nations**.

This is a **contradiction** at the center of empire. European schools taught liberty and self-government, and European officials refused both to the people they ruled.

### Don't stop at failure
Resistance changed things even when it lost. After 1857, Britain governed India differently. **Ethiopia** beat Italy at **Adwa** in 1896 and stayed free. In 1905, **Japan** beat Russia, and people across Asia took notice.`,
      blocks: [sort('Which kind of response is it?', ['Armed resistance', 'Political movement', 'Modernization'],
        ['Zulu warriors win at Isandlwana', 'Armed resistance', 'Britain then sent more troops.'],
        ['Educated Indians meet as a Congress in 1885', 'Political movement', 'They asked for a part in government.'],
        ['Japan sends students abroad and builds railroads', 'Modernization', 'This is Meiji reform.'],
        ['Boxers besiege the foreign legations in Beijing', 'Armed resistance', 'Eight powers sent troops.'],
        ['Sepoys turn against their officers in 1857', 'Armed resistance', 'The revolt spread beyond the army.'],
        ['Japan writes a constitution based on foreign models', 'Modernization', 'It came into force in 1890.'])],
      precheck: ask('Who were the sepoys?',
        ['Indian soldiers in the army of the East India Company', 'They rose up in 1857.'],
        ['British officials who collected taxes in India', 'Sepoys were soldiers, and they were Indian.'],
        ['Chinese fighters who attacked foreign churches', 'Those were the Boxers.'],
        ['Japanese nobles who opposed the emperor', 'Those were some of the samurai.']),
      checkpoints: [
        ask('How did Japan’s response to the West differ from China’s before 1900?',
          ['Japan’s government led quick reforms and kept control of the country', 'China’s reforms were slower and often blocked.'],
          ['Japan refused all contact with foreigners and closed its ports', 'It opened its ports and then used foreign ideas.'],
          ['Japan became a colony of Britain, and China became a colony of France', 'Neither one became a formal colony.'],
          ['Japan gave up its emperor, and China kept a republic', 'Japan kept its emperor. China became a republic in 1912.']),
        ask('Why did a European education sometimes weaken European rule?',
          ['It gave colonized people arguments about rights and nations', 'They turned these ideas against the empire.'],
          ['It taught colonized people that empires were always natural', 'This would support European rule.'],
          ['It was given to everyone, so there were no workers left', 'Very few people received it.'],
          ['It trained colonized people only in farming methods', 'Many studied law and politics.'])],
      revisit: 'Sepoy Mutiny 1857, Zulu 1879, Boxers 1899–1901: armed resistance. Indian National Congress 1885: political movement. Meiji Japan from 1868: modernization. Western ideas of rights were turned against empire.',
    },
    {
      id: '7.8a', ced: 'KC-3.6.I', title: 'Romanticism', minutes: 7,
      summary: 'Romantic artists turned away from the order and reason of Neoclassicism. They cared about emotion, nature, the individual, the supernatural and the national past.',
      body: R`### From rules to feeling
| Neoclassicism (before) | Romanticism (c. 1800–1850) |
|---|---|
| **Reason**, balance, calm | **Emotion**, movement, drama |
| Greece and Rome | The Middle Ages, folk tales, faraway places |
| Rules for good art | The **genius** of the individual |
| Nature in order | Nature as **wild and powerful** |

### Artists
- **Francisco Goya**, *The Third of May 1808*: French soldiers shoot Spanish prisoners. There is no glory in it.
- **Caspar David Friedrich**, *Wanderer above the Sea of Fog*: one man faces huge nature.
- **J. M. W. Turner**: storms, light and a small ship. **John Constable**: the quiet English countryside, as industry was changing it.
- **Eugène Delacroix**, *Liberty Leading the People*: the revolution of **1830** as a heroic scene.

### Composers
**Beethoven** made the symphony bigger and more personal. **Chopin** used Polish dances. **Wagner** built operas from German myths. **Tchaikovsky** wrote ballets and the *1812 Overture*, about Napoleon's defeat in Russia.

### Writers
| Writer | Work | Theme |
|---|---|---|
| **Goethe** | *Faust* | A man who wants to know and feel everything |
| **Wordsworth**, **Keats** | Poems | Nature and beauty, away from the factory city |
| **Byron**, **Percy Shelley** | Poems | The rebel; hatred of tyranny |
| **Mary Shelley** | *Frankenstein* (1818) | Science without limits |
| **Victor Hugo** | *Les Misérables* | The poor and the outcast |

### Why it fits the time
Romantics were **answering events**: factories, the Napoleonic Wars and new revolutions. And because they loved folk songs and national history, Romanticism and **nationalism** grew together.`,
      blocks: [cards(
        ['Romanticism', 'A movement (c. 1800–1850) that valued emotion, nature, the individual, the supernatural and national history over reason and rules.'],
        ['How is Romanticism linked to nationalism?', 'Artists used folk tales, folk music, myths and national history. Examples: Chopin’s Polish dances and Wagner’s German myths.'],
        ['Delacroix, Liberty Leading the People', 'It shows the revolution of 1830 in Paris as a heroic, emotional scene.'],
        ['Mary Shelley, Frankenstein (1818)', 'A scientist creates life and can’t control it. It is a Romantic warning about science without limits.'],
        ['Friedrich, Wanderer above the Sea of Fog', 'A lone person before huge, mysterious nature. This is the Romantic individual.'])],
      precheck: ask('What did Romantic artists value most?',
        ['Emotion and imagination', 'They reacted against cool reason.'],
        ['Strict classical rules', 'That is Neoclassicism.'],
        ['Exact scientific data', 'That is closer to positivism.'],
        ['Simple geometric shapes', 'That is closer to Cubism.']),
      checkpoints: [
        ask('Which painting is the most typical of Romanticism?',
          ['A lonely figure looks out over wild mountains and mist', 'Nature is huge, and feeling matters most.'],
          ['Roman heroes stand in a balanced group and swear an oath', 'That is Neoclassicism.'],
          ['Three women pick up leftover grain in a flat field', 'That is Millet’s Realism.'],
          ['A violin is broken into flat shapes seen from many sides', 'That is Cubism.']),
        ask('How did Romantic writers respond to the Industrial Revolution?',
          ['They praised nature and feared what machines did to people', 'Wordsworth’s poems are one example.'],
          ['They wrote manuals to help factory owners raise output', 'They were critics, not engineers.'],
          ['They ignored it completely, because it began after 1900', 'It began in the 18th century.'],
          ['They argued that cities were the best place for the soul', 'Most of them preferred nature.'])],
      revisit: 'Romanticism: emotion, nature, individual, supernatural, national past. Goya, Friedrich, Turner, Constable, Delacroix; Beethoven, Chopin, Wagner; Goethe, Wordsworth, the Shelleys, Hugo.',
    },
    {
      id: '7.8b', ced: 'KC-3.6.II.D, KC-3.6.III.D', title: 'Realism to Modern Art', minutes: 8,
      summary: 'After 1848, Realists showed ordinary people and social problems as they were. From the 1870s, modern artists stopped copying the visible world. They painted light, feeling and form, and many viewers were shocked.',
      body: R`### Realism (from c. 1848)
Realists showed **peasants, workers and the poor** without making them pretty. The style fits the **material** outlook after 1848.

| Realist | Example | Shows |
|---|---|---|
| **Courbet** | *The Stone Breakers* | Hard labor, life size |
| **Millet** | *The Gleaners* | Poor women who pick up leftover grain |
| **Daumier** | *The Third-Class Carriage* | Tired travelers; he also mocked politicians |
| **Dickens** | *Hard Times* | Factory towns |
| **Balzac**, **George Eliot**, **Hardy** | Novels | Money, class and village life |
| **Zola** | *Germinal* | A miners' strike |
| **Tolstoy**, **Dostoevsky** | *War and Peace*; *Crime and Punishment* | Russian society and the troubled mind |

### Modern art (from c. 1870)
**Photography** could now copy the world. So what was painting for?

| Style | Idea | Artists |
|---|---|---|
| **Impressionism** | Catch a passing moment of **light** with quick strokes | **Monet**, **Degas** |
| **Post-Impressionism** | Use color and form to show **feeling or structure** | **Van Gogh**, **Cézanne** |
| **Early 20th century** | Strong, unnatural color (**Matisse**); many views at once in **Cubism** | **Matisse**, **Picasso** |

### Why were people angry?
Many believed that art should show **beauty, morality and patriotism** that everyone shared. Modern artists showed a **personal** view. A critic used the title of Monet's *Impression, Sunrise* to make fun of the group in 1874, and the name stayed.

### The long line
**Romanticism:** how I *feel*. **Realism:** what is *there*. **Modern art:** how I *see*.

This matches the thought of the time: positivism and Realism trust facts, and Freud, Einstein and Picasso ask whether there is only one view.`,
      blocks: [sort('Romantic, Realist or modern?', ['Romantic', 'Realist', 'Modern'],
        ['Courbet paints two men breaking stones', 'Realist', 'It shows ordinary labor without beauty added.'],
        ['Turner paints a ship in a wild storm', 'Romantic', 'Nature is powerful and full of drama.'],
        ['Monet paints the light on a harbor at sunrise', 'Modern', 'This is Impressionism.'],
        ['Picasso shows a face from several sides at once', 'Modern', 'This is Cubism.'],
        ['Zola writes about a strike in a coal mine', 'Realist', 'Germinal draws attention to a social problem.'],
        ['Mary Shelley writes about a man-made monster', 'Romantic', 'It is about the supernatural and the limits of science.'],
        ['Van Gogh paints a night sky with swirling color', 'Modern', 'Post-Impressionists used color to show feeling.'],
        ['Dickens describes children in a factory town', 'Realist', 'Realist novels showed how the poor lived.'])],
      precheck: ask('Who were the usual subjects of Realist art?',
        ['Ordinary people at work', 'Realists showed peasants and workers.'],
        ['Greek gods and heroes', 'Those belong to Neoclassicism.'],
        ['Ghosts and medieval knights', 'Those belong to Romanticism.'],
        ['Shapes with no real subject', 'That is abstract art.']),
      checkpoints: [
        ask('How did modern art differ from Realism?',
          ['It showed the artist’s own way of seeing, not a faithful copy', 'It moved from the objective to the subjective.'],
          ['It went back to the rules of ancient Greek sculpture', 'It broke with those rules.'],
          ['It tried to look more like a photograph than Realism did', 'Photography pushed painters away from copying.'],
          ['It was paid for by governments to teach patriotism', 'Many officials and critics disliked it.']),
        ask('Which social change does Realism reflect most directly?',
          ['Growing concern about workers and the poor after 1848', 'Realists drew attention to social problems.'],
          ['The return of the nobility to power all over Europe', 'Realists painted ordinary people.'],
          ['A loss of interest in the lives of real people', 'It was the opposite.'],
          ['The discovery of quantum physics by Max Planck', 'That came in 1900 and fits modernism better.'])],
      revisit: 'Realism (Courbet, Millet, Dickens, Zola): ordinary life and social problems. Modern art: Impressionism (light), Post-Impressionism (feeling, structure), Cubism (many views). It was subjective, and it shocked people.',
    },
    {
      id: '7.9', ced: 'KC-3.4–3.6', title: 'Causation: How Did Nationalism and Empire Shake Europe?', minutes: 8,
      summary: 'This topic asks you to argue. How far did nationalist and imperialist movements make Europe and the world less stable between 1815 and 1914?',
      body: R`### Build the chain
**Crimean War** breaks the Concert → **Italy and Germany** unite → **France** wants revenge → **alliances** grow → **colonies and the Balkans** create crises → two camps face each other in **1914**

### Sort your evidence
| Less stable | More stable, at least for a time |
|---|---|
| Wars of unification, 1859–1871 | No war between great powers in Europe, **1871–1914** |
| Balkan crises, 1878–1913 | Bismarck's alliances, 1873–1890 |
| Fashoda and Morocco | Conferences: Berlin 1878 and 1884–1885, Algeciras 1906 |
| Wars and revolts in Africa and Asia | Austria-Hungary's Compromise of 1867 |

Be careful with "stable." Europe was at peace for much of this time, and **Africa and Asia** were not.

### From claim to argument
${steps({ title: 'Improve a thesis', steps: [
        { title: 'Weak', body: '“Nationalism and imperialism caused many problems in Europe.” It doesn’t say which problems, or how.' },
        { title: 'Better', body: '“Nationalism made Europe less stable, because it created a strong Germany and weakened Austria-Hungary.” Now there is a reason.' },
        { title: 'Strong', body: '“Imperial rivalries caused crises that diplomats could still settle, but **nationalism** did more to upset Europe, because it created a powerful Germany and threatened the empires from inside.”' },
        { title: 'Why it works', body: 'It **compares** two causes, takes a **position**, and gives a **line of reasoning** for the essay.' }] })}

### Add complexity
- **Look at both sides:** nationalism **united** Germany and Italy, and it **divided** Austria-Hungary.
- **Link the topics:** Social Darwinism served nationalists **and** imperialists.
- **Limit your claim:** say when it was true. Germany's alliances kept the peace **under Bismarck**, and helped to spread a war **after** him.`,
      blocks: [timeline('Put the road from Crimea to 1914 in order',
        [1853, 'The Crimean War begins'],
        [1871, 'A German Empire is proclaimed'],
        [1882, 'Italy joins the Triple Alliance'],
        [1890, 'William II dismisses Bismarck'],
        [1898, 'France backs down at Fashoda'],
        [1908, 'Austria-Hungary annexes Bosnia'],
        [1911, 'The Panther sails to Agadir'])],
      precheck: ask('What must a thesis for a causation essay do?',
        ['Make a claim about causes that can be defended', 'It needs a line of reasoning too.'],
        ['List every event between 1815 and 1914', 'A list isn’t an argument.'],
        ['Repeat the question in different words', 'That earns no point.'],
        ['Tell the reader what you will write about', 'It must take a position.']),
      checkpoints: [
        ask('Which piece of evidence best supports the claim that nationalism made Europe less stable?',
          ['Serbian hopes for a larger state threatened Austria-Hungary', 'This pulled in Russia and Germany.'],
          ['The Impressionists held their first show in Paris in 1874', 'This is about art.'],
          ['Quinine lowered the number of deaths in West Africa', 'This is about medicine and empire.'],
          ['The powers met in Berlin to set rules for African claims', 'This shows cooperation over empire.']),
        ask('A student writes, “Alliances always make war more likely.” Which evidence best challenges this?',
          ['Bismarck’s alliances helped to keep peace among the powers for years', 'The answer depends on how alliances are used.'],
          ['France and Russia made an alliance that surrounded Germany', 'This supports the student’s claim.'],
          ['Austria-Hungary could count on German help against Serbia', 'This supports the student’s claim.'],
          ['Germany let its treaty with Russia end in the year 1890', 'This shows a treaty ending.'])],
      revisit: 'Chain: Crimea → unification → alliances → colonial and Balkan crises → two camps. Compare causes, take a position, and limit your claim by time and place.',
    },
  ],
};

export default pack;
