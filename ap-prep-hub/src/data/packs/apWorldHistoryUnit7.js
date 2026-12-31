/**
 * AP World History: Modern Unit 7: Global Conflict (c. 1900 to the present) — study pack.
 *
 * Written against the AP World History: Modern CED (2026 edition, topics
 * 7.1–7.9; KC-6.1.III.C, 6.2.I, 6.2.II.D, 6.2.III.C, 6.2.IV and 6.3.I). The
 * CED's illustrative examples are the evidence. Quotations are public domain:
 * the Treaty of Versailles (articles 22 and 231, 1919) and a 1915 British poster.
 *
 * Three Apex simulations: promises-lab (a model of the 1914 alliances),
 * slump-lab (Maddison Project incomes, 1929–1940) and total-war-lab (Mark
 * Harrison's tables for 1940–1944). Death tolls are given as ranges where
 * historians disagree. The textbook map lists no intelligent textbook for
 * this unit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });

const pack = {
  slug: 'ap-world-history-modern/unit-7',
  subject: 'AP World History: Modern',
  unit: 'Unit 7: Global Conflict',
  examWeight: '8–10% of the exam',
  intro:
    'In 1900 a few empires ruled most of the world. By 1945 old empires had fallen, two world wars had killed tens of millions, and governments had more power over daily life than ever. ' +
    'This unit asks why, and how the conflicts were connected.',
  sections: [
    {
      id: '7.1',
      ced: 'KC-6.2.I, KC-6.2.I.A, KC-6.2.II.D',
      title: 'Shifting Power After 1900',
      minutes: 9,
      summary:
        'The Ottoman, Russian and Qing empires collapsed from problems inside and pressure from outside. Russia’s collapse led to a communist state. In Mexico, a political crisis became a revolution.',
      body: String.raw`### Three old empires fall
All three were **land-based empires**. Each had trouble at home **and** pressure from abroad.

| Empire | Problems inside | Pressure outside |
|---|---|---|
| **Qing** (ends 1912) | Poverty, corruption, rebellions | Lost wars to Britain and Japan |
| **Russian** (ends 1917) | Peasants want land, workers strike, a weak tsar | Lost to Japan in 1905, then World War I |
| **Ottoman** (ends 1922) | Debt, and peoples who want their own states | Lost land in the Balkans, then World War I |

### What replaced them
- **China:** a republic, linked to **Sun Yat-sen**. Generals soon fought each other for control.
- **Russia:** the tsar fell early in 1917. Later that year **Lenin** and the **Bolsheviks** took power and promised "peace, land and bread." They built the first **communist** state, the Soviet Union.
- **Ottoman lands:** **Mustafa Kemal**, later called Atatürk, founded the Republic of **Turkey** in 1923. Britain and France took the Arab lands.

**Communism** means that the state owns farms and factories in the name of the workers.

### The Mexican Revolution (1910–1920)
**Porfirio Díaz** had ruled Mexico for about 30 years. A few families and foreign companies owned much of the land. In 1910 Díaz jailed his opponent, **Francisco Madero**, and won another election.

- **Emiliano Zapata** fought in the south for land for farmers.
- **Pancho Villa** fought in the north.
- The **Constitution of 1917** promised land reform and workers' rights. It also said that the nation owns the oil and minerals.

### Use both kinds of cause
A strong answer names one **internal** factor and one **external** factor, and links them. Losing a war made Russians doubt the tsar. That is outside pressure making an inside problem worse.`,
      blocks: [
        sort('Internal problem or external pressure?', ['Internal', 'External'],
          ['Russian peasants demand land.', 'Internal', 'The conflict is between people in the empire.'],
          ['Japan defeats Russia in 1905.', 'External', 'A foreign state does the damage.'],
          ['Arabs in the Ottoman Empire want their own state.', 'Internal', 'They were subjects of the empire.'],
          ['Britain forces China to open its ports.', 'External', 'The pressure comes from another state.'],
          ['Qing officials take bribes.', 'Internal', 'It weakens the government from inside.'],
          ['Germany’s army pushes into Russia in 1915.', 'External', 'It is an invasion.']),
        timeline('Old governments fall',
          [1905, 'Russia loses a war to Japan, and Russians protest.'],
          [1910, 'Revolution begins in Mexico.'],
          [1912, 'China’s last emperor gives up the throne.'],
          [1917, 'The Bolsheviks take power in Russia.'],
          [1923, 'A republic replaces the Ottoman sultan.']),
      ],
      precheck: ask('What did the Ottoman, Russian and Qing empires have in common?',
        ['Problems at home and pressure from abroad brought each one down', 'Both kinds of factor mattered.'],
        ['Each was a small island empire ruled from overseas', 'They were large land-based empires.'],
        ['Each became communist right after it collapsed', 'Only Russia did.'],
        ['Each won World War I and grew larger', 'The Qing had already fallen, and the other two collapsed.']),
      checkpoints: [
        ask('How did World War I help the Bolsheviks take power?',
          ['Huge losses and hunger destroyed trust in Russia’s government', 'The Bolsheviks promised to end the war.'],
          ['Russia won quickly, and soldiers thanked Lenin', 'Russia was losing badly.'],
          ['Germany gave Russia new farmland', 'Germany took land from Russia.'],
          ['The tsar asked Lenin to lead the army', 'The Bolsheviks opposed the tsar.']),
        ask('Which goal did both the Mexican and Russian revolutions share?',
          ['Moving land from rich owners to ordinary farmers', 'Land was a central demand in both.'],
          ['Restoring a king to the throne', 'Both removed an old ruler.'],
          ['Joining the British Empire', 'Neither wanted foreign rule.'],
          ['Ending all state control of the economy', 'Both gave the state a larger role.']),
      ],
      revisit:
        'Qing (1912), Russian (1917) and Ottoman (1922) empires fell from internal and external causes. Russia became communist. Mexico’s revolution led to the Constitution of 1917: land, workers’ rights and national ownership of oil.',
    },
    {
      id: '7.2',
      ced: 'KC-6.2.IV.B.i',
      title: 'Causes of World War I',
      minutes: 8,
      summary:
        'Empires competed for land and resources. Regional conflicts, a flawed alliance system and strong nationalism then turned one crisis in the Balkans into a world war.',
      body: String.raw`### Four long-term causes
| Cause | What it did |
|---|---|
| **Imperialism** | Powers competed for colonies and resources, as in Morocco |
| **Nationalism** | Nations wanted glory, and peoples such as the Serbs wanted their own land |
| **Alliances** | A quarrel between two states could pull in the rest |
| **Regional conflicts** | Austria-Hungary, Russia and Serbia all wanted influence in the **Balkans** |

The states had also built bigger armies and navies for years. This is called **militarism**.

### Two camps
- **Triple Alliance:** Germany, Austria-Hungary and Italy
- **Triple Entente:** France, Russia and Britain

The alliances were meant to **prevent** war by making it too dangerous. They were flawed. Each state feared losing its friends, so nobody wanted to back down.

### The spark
On June 28, 1914, a Bosnian Serb nationalist killed **Archduke Franz Ferdinand**, the heir to Austria-Hungary's throne, in **Sarajevo**. Austria-Hungary blamed Serbia and declared war a month later.

The killing was the **short-term cause**. Without the long-term causes, it might have stayed a local crisis.

### Consequences to know
- The Ottoman, Russian, German and Austro-Hungarian empires were gone by 1923.
- The peace treaty blamed Germany. Many Germans never accepted it.
- European states were in debt, and people in the colonies expected change.

### Try it
The simulation shows the links between states in 1914. Turn one off and see how far the war spreads.`,
      blocks: [
        { type: 'sim', sim: 'promises-lab' },
        sort('Which cause is it?', ['Imperialism', 'Nationalism', 'Alliances'],
          ['France and Germany almost fight over Morocco.', 'Imperialism', 'They compete for control of a territory.'],
          ['Serbs in Bosnia want to join Serbia.', 'Nationalism', 'A people wants its own state.'],
          ['Russia and France agree to help each other in a war.', 'Alliances', 'It ties two states together.'],
          ['Germany wants colonies like Britain’s.', 'Imperialism', 'It wants its own “place in the sun.”'],
          ['Crowds in many capitals cheer for war in 1914.', 'Nationalism', 'They believe their nation is right and will win.'],
          ['Germany promises to stand by Austria-Hungary.', 'Alliances', 'The promise makes Austria-Hungary bolder.']),
      ],
      precheck: ask('Why did a crisis in the Balkans spread so widely in 1914?',
        ['Alliances pulled other states into the quarrel', 'Each state stood by its partners.'],
        ['Every state in the world had signed one treaty', 'There were two rival camps in Europe.'],
        ['The League of Nations ordered it', 'The League was created after the war.'],
        ['Serbia attacked Britain', 'Austria-Hungary declared war on Serbia.']),
      checkpoints: [
        ask('Which statement best separates long-term causes from the short-term cause?',
          ['Rivalry and alliances built tension, and the killing in Sarajevo set it off', 'It names both kinds of cause and connects them.'],
          ['The killing in Sarajevo created the alliance system', 'The alliances were older.'],
          ['The war had only one cause, Germany', 'It ignores several causes.'],
          ['The alliances ended before the killing', 'They were still in force.']),
        ask('How did imperialism help cause the war?',
          ['Powers that competed for colonies came to distrust each other', 'Crises over places such as Morocco raised tension.'],
          ['Colonies in Africa invaded Europe in 1914', 'They were ruled by Europeans.'],
          ['Empires had agreed to give up all their colonies', 'They wanted to keep and add colonies.'],
          ['It gave every European state the same amount of land', 'Some had far more, and others were jealous.']),
      ],
      revisit:
        'Long-term: imperialism, nationalism, flawed alliances, Balkan conflicts, militarism. Short-term: Sarajevo, June 1914. Always explain how a cause turned a local crisis into a wide war.',
    },
    {
      id: '7.3',
      ced: 'KC-6.2.IV.A.i, KC-6.1.III.C.i',
      title: 'Conducting World War I',
      minutes: 9,
      summary:
        'World War I was the first total war. Governments used propaganda, art, media and nationalism to mobilize people at home and in the colonies. New weapons caused huge losses.',
      body: String.raw`### What is total war?
In a **total war**, a state uses its whole society and economy to fight. Civilians matter as much as soldiers.

| Method | Example |
|---|---|
| **Propaganda** | Posters, films and songs that praise the nation and make the enemy look evil |
| **Conscription** | Laws that force men to join the army |
| **Control of the economy** | Governments ration food and tell factories what to make |
| **New workers** | Women take jobs in weapons factories |
| **Censorship** | Newspapers can't print bad news from the front |

**Propaganda** is information that is made to persuade, not to give a full picture.

### The colonies fight too
This is why it was a **world** war.
- More than **1 million** Indian soldiers served overseas, in France, the Middle East and Africa.
- France recruited more than **160,000** men in West Africa, many by force.
- Australia, New Zealand and Canada sent hundreds of thousands of men.
- Many Africans carried supplies in East Africa, and large numbers died of disease.

Many colonial subjects expected more rights in return. This matters in topic 7.5.

### New weapons, more deaths
**Machine guns**, **poison gas**, **tanks**, **submarines** and heavy artillery were used on a huge scale. Generals still ordered men to run at machine guns. The Western Front became two lines of **trenches** that hardly moved for years.

On the first day of the Battle of the Somme in 1916, more than 57,000 British soldiers were killed, wounded or missing. In all, about **9 to 10 million** soldiers died in the war.

### Read a poster like a historian
${steps({
  title: 'Source it: the British poster “Women of Britain say Go!” (1915)',
  steps: [
    { title: 'What it shows', body: 'Two women and a child watch from a window as soldiers march away.' },
    { title: 'Who made it, and for whom', body: 'A government recruiting group made it. It speaks to women, and through them to men who haven’t joined.' },
    { title: 'Why then', body: 'Britain had no conscription until 1916, so the army needed volunteers.' },
    { title: 'How far you can trust it', body: 'It is good evidence of what the government **wanted** women to say. It doesn’t show what most women **thought**.' },
  ],
})}`,
      blocks: [
        sort('Which method of total war is it?', ['Persuading people', 'Controlling the economy', 'Finding soldiers'],
          ['A poster shows the enemy as a monster.', 'Persuading people', 'It is propaganda.'],
          ['Families get cards that limit how much sugar they can buy.', 'Controlling the economy', 'It is rationing.'],
          ['France drafts young men in West Africa.', 'Finding soldiers', 'It is conscription in a colony.'],
          ['A car factory is told to make shells.', 'Controlling the economy', 'The state decides what is produced.'],
          ['A film celebrates a victory and leaves out the losses.', 'Persuading people', 'Media can be propaganda too.'],
          ['Recruiters promise pay to farmers in the Punjab.', 'Finding soldiers', 'Britain relied on Indian volunteers.']),
      ],
      precheck: ask('What makes a war a “total war”?',
        ['A state uses its whole society and economy to fight', 'Civilians and factories are part of it.'],
        ['Every country in the world takes part', 'It is about how a state fights, not how many states do.'],
        ['One side destroys the other in a single battle', 'Total wars often last for years.'],
        ['Only professional soldiers are involved', 'Ordinary people are mobilized.']),
      checkpoints: [
        ask('Why was the war so deadly?',
          ['New weapons such as machine guns and artillery killed men who attacked trenches', 'Technology changed faster than tactics.'],
          ['Armies used only swords and horses', 'They used industrial weapons.'],
          ['Most fighting took place at sea', 'Most soldiers died on land.'],
          ['Neither side had any doctors', 'Both had medical services.']),
        ask('What does the use of Indian and West African troops best show?',
          ['European states mobilized their colonies as well as their home countries', 'Empires turned a European war into a global one.'],
          ['The colonies had already become independent', 'They were still under European rule.'],
          ['India and West Africa started the war', 'It began in Europe.'],
          ['Colonies refused to take part', 'Large numbers served, some by force.']),
      ],
      revisit:
        'Total war = whole society and economy. Methods: propaganda, conscription, rationing, factory control, colonial troops. New weapons + trenches = 9 to 10 million soldiers dead.',
    },
    {
      id: '7.4',
      ced: 'KC-6.3.I.B, KC-6.3.I.A.i',
      title: 'Economy in the Interwar Period',
      minutes: 9,
      summary:
        'After World War I and in the Great Depression, governments took a more active role in the economy. The Soviet Union controlled everything through Five-Year Plans, often with brutal results.',
      body: String.raw`### Why the crisis became global
European states owed money for World War I. Germany paid the winners with American loans. When the U.S. stock market crashed in **1929**, the loans stopped. Then countries raised **tariffs**, which are taxes on imports, and world trade collapsed.

The **Great Depression** hit exporters hard. Brazil couldn't sell its coffee, and Japan couldn't sell its silk.

### Four kinds of response
| Where | What the government did |
|---|---|
| **United States** | **New Deal:** public jobs, bank rules, Social Security |
| **Italy and Germany** | **Fascist corporatism:** private owners stay, but the state directs them and bans strikes |
| **Brazil and Mexico** | Popular leaders support new industry. **Mexico** takes over its foreign oil companies in 1938 |
| **Soviet Union** | The state owns and plans almost everything |

In the first three, most businesses stayed private. That is the main difference from the Soviet Union.

### The Five-Year Plans
**Stalin** began the first **Five-Year Plan** in 1928. Its goal was to build heavy industry, fast.
- Farms were joined into large state-controlled ones. This is **collectivization**.
- Farmers who resisted were arrested, sent away or killed.
- The state took grain even when people were starving. In 1932–33 famine killed millions, above all in **Ukraine**.
- Steel, coal and machine output rose quickly.

Use both sides on the exam. The plans built industry **and** caused terrible suffering.

### Try it
Choose a country in the simulation. How far did its income fall, and when did it recover?`,
      blocks: [
        { type: 'sim', sim: 'slump-lab' },
        sort('Whose policy is it?', ['United States', 'Fascist states', 'Soviet Union', 'Mexico'],
          ['The state joins small farms into large ones by force.', 'Soviet Union', 'This is collectivization.'],
          ['Social Security pays older people.', 'United States', 'It was part of the New Deal.'],
          ['Owners keep their factories, but strikes are banned and the state sets goals.', 'Fascist states', 'This is corporatism.'],
          ['The government takes over foreign oil companies.', 'Mexico', 'Lázaro Cárdenas did this in 1938.'],
          ['A five-year target is set for every steel mill.', 'Soviet Union', 'The state plans the whole economy.'],
          ['The government pays the jobless to build roads and parks.', 'United States', 'New Deal agencies created public jobs.']),
      ],
      precheck: ask('How did many governments respond to the Great Depression?',
        ['They took a more active role in economic life', 'This was true of very different governments.'],
        ['They stopped collecting taxes for good', 'They needed money for new programs.'],
        ['They all became communist', 'Most kept private property.'],
        ['They gave up tariffs and opened trade', 'Many raised tariffs.']),
      checkpoints: [
        ask('How were the New Deal and the Five-Year Plans different?',
          ['The New Deal kept private business, and the Plans put the state in charge of it', 'One changed capitalism, and the other replaced it.'],
          ['The New Deal banned private business, and the Plans protected it', 'It is the other way around.'],
          ['The New Deal was in Germany, and the Plans were in Italy', 'They were in the United States and the Soviet Union.'],
          ['There was no difference', 'Ownership was very different.']),
        ask('Which claim about the Five-Year Plans is best supported?',
          ['They built heavy industry quickly at a terrible human cost', 'It uses evidence from both sides.'],
          ['They made life easier for most farmers', 'Farmers faced famine and arrest.'],
          ['They left farms in private hands', 'Farms were collectivized.'],
          ['They failed to build any industry', 'Steel and coal output rose quickly.']),
      ],
      revisit:
        'Crash of 1929 + tariffs = global Depression. Responses: New Deal, fascist corporatism, Brazil and Mexico’s state-led growth, Soviet Five-Year Plans. All used more state power. Only the Soviets ended private ownership.',
    },
    {
      id: '7.5',
      ced: 'KC-6.2.I.B',
      title: 'Unresolved Tensions After World War I',
      minutes: 8,
      summary:
        'Between the wars, Western powers and Japan mostly kept their colonies, and some gained more through treaties or conquest. In India, West Africa and elsewhere, people organized against imperial rule.',
      body: String.raw`### Who gained land?
| How | Example |
|---|---|
| **Treaty:** the **mandate system** | Britain and France take former German and Ottoman lands |
| **Conquest** | Japan takes **Manchuria** in 1931 and calls it **Manchukuo** |

The **League of Nations** gave **mandates** to the winners of the war. In theory, the ruling state prepared the people for self-government. The League's rules described "peoples not yet able to stand by themselves." In practice, a mandate worked much like a colony.

- **France:** Syria, Lebanon, and most of Cameroon and Togo
- **Britain:** Iraq, Palestine, Transjordan and Tanganyika

Later Japan spoke of a **Greater East Asia Co-Prosperity Sphere**. It promised "Asia for Asians." In fact, Japan took food, oil and workers from the lands it ruled.

### Why people were angry
U.S. President Wilson had talked about **self-determination**, the idea that peoples should choose their own government. The peace treaties used it in parts of Europe and not in Asia or Africa.

### People resist
- **India:** the **Indian National Congress** became a mass movement. **Mohandas Gandhi** led boycotts, strikes and the **Salt March** of 1930. In 1919, British troops had shot hundreds of peaceful people at **Amritsar**.
- **West Africa:** workers under French rule went on **strike**, as railway workers did in Senegal in 1938. Educated Africans held **congresses** to demand rights.

### Continuity and change, 1900–1939
- **Continuity:** empires still ruled most of Africa and much of Asia.
- **Change:** the Ottoman and German empires were gone, Japan's empire grew, and resistance was larger and better organized.`,
      blocks: [
        sort('Gained by treaty, gained by conquest, or resistance?', ['Treaty', 'Conquest', 'Resistance'],
          ['France rules Syria under a League of Nations mandate.', 'Treaty', 'It came from the peace settlement.'],
          ['Japan creates Manchukuo.', 'Conquest', 'Its army took Manchuria from China.'],
          ['Gandhi leads a march to the sea to make salt.', 'Resistance', 'It broke a British law on purpose.'],
          ['Britain takes over German Tanganyika.', 'Treaty', 'It was a mandate.'],
          ['Railway workers in Senegal go on strike.', 'Resistance', 'They challenged a French-run company.'],
          ['Indians refuse to buy British cloth.', 'Resistance', 'It is a boycott.']),
      ],
      precheck: ask('What was a League of Nations mandate?',
        ['A former German or Ottoman land ruled by a winning power', 'In practice it was much like a colony.'],
        ['An order to end every empire', 'Empires mostly survived.'],
        ['A loan to rebuild European cities', 'It was about territory.'],
        ['A new state with full independence', 'The people there didn’t govern themselves.']),
      checkpoints: [
        ask('Why did the peace settlement disappoint many people in Asia and Africa?',
          ['Self-determination was used in Europe but not in the colonies', 'They saw a double standard.'],
          ['It gave every colony independence too quickly', 'Almost none became independent.'],
          ['It forced Britain and France to leave Africa', 'They gained land there.'],
          ['It banned trade with Europe', 'Trade continued.']),
        ask('What did the mandate system and Manchukuo have in common?',
          ['An imperial power gained control and claimed that it was helping', 'Both used kind words for foreign rule.'],
          ['Both were set up by the Indian National Congress', 'The Congress opposed imperial rule.'],
          ['Both gave local people full power', 'Outsiders held the real power.'],
          ['Both ended Japanese expansion', 'Manchukuo was part of it.']),
      ],
      revisit:
        'Interwar empires mostly stayed. Gains by treaty (mandates) and by conquest (Manchukuo). Resistance: Indian National Congress and Gandhi, West African strikes and congresses. Self-determination was not for colonies.',
    },
    {
      id: '7.6',
      ced: 'KC-6.2.IV.B.ii',
      title: 'Causes of World War II',
      minutes: 9,
      summary:
        'The peace settlement of 1919 could not last. The Great Depression, imperialist aims and above all the rise of fascist and totalitarian states led to a second world war.',
      body: String.raw`### Four causes
| Cause | How it led to war |
|---|---|
| **The peace settlement** | Germany lost land, its army was cut, and it had to pay **reparations** |
| **The Great Depression** | People without jobs or hope turned to extreme leaders |
| **Imperialism** | Germany, Italy and Japan wanted land and resources |
| **Fascist and totalitarian states** | Hitler's Germany used threats and force to expand |

The course guide puts the most weight on the **last** cause.

### The treaty and its problem
The **Treaty of Versailles** (1919) made Germany accept responsibility for "all the loss and damage" of the war. Germans of all parties hated it. It was harsh enough to cause anger, and too weak to stop Germany from rebuilding its army.

### Key terms
- **Fascism:** extreme nationalism, a single strong leader, love of military power, and no opposition. **Mussolini** ruled Italy from 1922, and **Hitler** ruled Germany from 1933.
- **Totalitarian state:** a government that tries to control all of public and private life. Nazi Germany and Stalin's Soviet Union are examples.

Not every totalitarian state is fascist. The Soviet Union was **communist**.

### Three states expand
- **Japan** took Manchuria in 1931 and attacked the rest of China in 1937.
- **Italy** invaded **Ethiopia** in 1935. The League of Nations protested but didn't stop it.
- **Germany** took Austria and part of Czechoslovakia in 1938.

At **Munich** in 1938, Britain and France let Hitler have the Czech borderlands to avoid a war. This policy is called **appeasement**. In 1939 Hitler made a pact with Stalin and invaded **Poland**. Britain and France declared war.

### Link the causes
${steps({
  title: 'Build a chain: from the Depression to war',
  steps: [
    { title: 'Start with the cause', body: 'After 1929, millions of Germans lost their jobs.' },
    { title: 'Add the political effect', body: 'In 1932 the Nazis became the largest party. They blamed the treaty, communists and Jews.' },
    { title: 'Add what the new state did', body: 'Hitler ended democracy, rebuilt the army and took land from his neighbors.' },
    { title: 'Connect it to the war', body: 'The Depression didn’t cause the war by itself. It helped to bring to power a government that **wanted** to expand.' },
  ],
})}`,
      blocks: [
        timeline('The road to World War II',
          [1919, 'The Treaty of Versailles punishes Germany.'],
          [1931, 'Japan takes Manchuria.'],
          [1933, 'Hitler takes power in Germany.'],
          [1935, 'Italy invades Ethiopia.'],
          [1937, 'Japan starts a full war with China.'],
          [1938, 'Britain and France give way at Munich.'],
          [1939, 'Germany invades Poland.']),
        sort('Fascist, communist or both?', ['Fascist Italy or Germany', 'Communist Soviet Union', 'Both'],
          ['It says that the workers own the factories, through the state.', 'Communist Soviet Union', 'It rejected private ownership.'],
          ['It bans all other parties.', 'Both', 'Neither allowed opposition.'],
          ['It lets private owners keep their companies.', 'Fascist Italy or Germany', 'The state directed them but did not take most of them.'],
          ['Secret police arrest its critics.', 'Both', 'Terror kept people silent.'],
          ['It puts the nation above everything else.', 'Fascist Italy or Germany', 'Extreme nationalism is central to fascism.'],
          ['Posters of the leader are everywhere.', 'Both', 'Hitler, Mussolini and Stalin all built a personal cult.']),
      ],
      precheck: ask('Which cause of World War II does the course stress most?',
        ['The rise of fascist and totalitarian states, above all Nazi Germany', 'Their aggression started the war.'],
        ['The killing of Archduke Franz Ferdinand', 'That was in 1914.'],
        ['The success of the League of Nations', 'The League failed to stop aggression.'],
        ['The end of the Cold War', 'The Cold War came after World War II.']),
      checkpoints: [
        ask('Why is the 1919 settlement called “unsustainable”?',
          ['It left Germany angry but still able to become strong again', 'It couldn’t keep the peace.'],
          ['It gave Germany more land than it had before', 'Germany lost land.'],
          ['It was never signed', 'It was signed in June 1919.'],
          ['It put Germany in charge of the League of Nations', 'Germany wasn’t even a member at first.']),
        ask('What do Manchuria in 1931 and Ethiopia in 1935 best show?',
          ['Aggressive states expanded, and the League of Nations failed to stop them', 'Weak responses encouraged more expansion.'],
          ['The League of Nations had a strong army', 'It had no army.'],
          ['Colonial empires had already ended', 'New ones were being built.'],
          ['Britain and France attacked Asia and Africa together', 'The attackers were Japan and Italy.']),
      ],
      revisit:
        'Causes of World War II: an unsustainable settlement, the Depression, imperialist aims, and above all fascist and totalitarian states. Appeasement at Munich in 1938. Poland in 1939.',
    },
    {
      id: '7.7',
      ced: 'KC-6.2.IV.A.ii, KC-6.1.III.C.ii',
      title: 'Conducting World War II',
      minutes: 9,
      summary:
        'World War II was also a total war. Democracies and totalitarian states both mobilized everyone, but totalitarian states also crushed basic freedoms. New weapons and tactics killed millions of civilians.',
      body: String.raw`### The two sides
- **Allies:** Britain, the Soviet Union, the United States and China were the largest.
- **Axis:** Germany, Italy and Japan.

### How states mobilized
Both kinds of state used propaganda, conscription, rationing and war factories. They differed in these ways:

| | Democracies | Totalitarian states |
|---|---|---|
| **Leaders** | **Churchill** in Britain, **Roosevelt** in the U.S. | **Hitler** in Germany, **Stalin** in the USSR |
| **Critics** | Some open criticism, and elected lawmakers | Secret police, and no opposition |
| **Workers** | Women join or are called up for war work | Millions of prisoners do **forced labor** |

Democracies limited freedom too. The United States held about 120,000 Japanese Americans in camps.

**Ideology** was a tool. Nazi Germany told people that they were a superior race. The Soviet Union called the war the defense of the homeland and of communism.

### Colonies and former colonies
About **2.5 million** Indians served in the largest volunteer army of the war. Soldiers also came from across Africa. In 1943 a famine in **Bengal** killed about 3 million people while Britain put the war first.

### New weapons and tactics
| Weapon or tactic | Effect |
|---|---|
| **Fire-bombing** | A single raid on **Tokyo** in March 1945 killed about 100,000 people |
| **Atomic bomb** | The U.S. bombed **Hiroshima** and **Nagasaki** in August 1945 |
| **Fast tank attacks** | Germany beat Poland and France in weeks |

At least **60 million** people died. **More than half were civilians.**

### Try it
Compare what each country put into the war. Then switch to aircraft. Did the country that spent the largest share build the most?`,
      blocks: [
        { type: 'sim', sim: 'total-war-lab' },
        sort('World War I, World War II or both?', ['World War I', 'World War II', 'Both'],
          ['Governments use posters to win support.', 'Both', 'Propaganda was used in each war.'],
          ['An atomic bomb destroys a city.', 'World War II', 'It happened in August 1945.'],
          ['Soldiers from India fight far from home.', 'Both', 'Britain mobilized India twice.'],
          ['Two lines of trenches hardly move for years.', 'World War I', 'This was the Western Front.'],
          ['Bombers burn whole cities.', 'World War II', 'Fire-bombing hit cities such as Tokyo and Dresden.'],
          ['The state rations food.', 'Both', 'It is part of total war.']),
      ],
      precheck: ask('How were democracies and totalitarian states alike in World War II?',
        ['Both used propaganda and controlled the economy for the war', 'Total war needed both.'],
        ['Both held free elections in every occupied country', 'Totalitarian states held none.'],
        ['Both refused to use colonies or subject peoples', 'Both used them.'],
        ['Both allowed newspapers to print anything', 'Both used censorship.']),
      checkpoints: [
        ask('Which difference between the two kinds of state is best supported?',
          ['Totalitarian states relied much more on terror and forced labor', 'Germany used millions of forced workers.'],
          ['Only totalitarian states used propaganda', 'Democracies used it too.'],
          ['Only democracies built weapons', 'Both built huge numbers.'],
          ['Democracies kept every freedom unchanged', 'The U.S. held Japanese Americans in camps.']),
        ask('Why were so many civilians killed in World War II?',
          ['States bombed cities and targeted whole populations', 'Bombing, famine and genocide all killed civilians.'],
          ['Armies fought only in trenches far from cities', 'That fits World War I better.'],
          ['Civilians chose to leave safe areas', 'The war came to them.'],
          ['New weapons were less powerful than old ones', 'They were far more powerful.']),
      ],
      revisit:
        'Both sides fought a total war with propaganda, rationing and conscription. Totalitarian states added terror and forced labor. Fire-bombing and atomic bombs. At least 60 million dead, more than half civilians.',
    },
    {
      id: '7.8',
      ced: 'KC-6.2.III.C',
      title: 'Mass Atrocities After 1900',
      minutes: 9,
      summary:
        'When extremist groups held power, they tried to destroy whole peoples. The Nazis murdered six million Jews in the Holocaust. Other atrocities took place in the Ottoman Empire, Ukraine, Cambodia and Rwanda.',
      body: String.raw`### Key term
**Genocide** is the attempt to destroy a national, ethnic, racial or religious group. The word was created in 1944. In 1948 the United Nations made genocide a crime under international law.

### The Holocaust (1933–1945)
The **Holocaust** was the Nazi murder of about **6 million Jews**. It happened in stages:
1. **Laws** took away the rights of German Jews.
2. Jews in occupied lands were forced into closed areas called **ghettos**.
3. From 1941, killing squads shot whole communities.
4. **Death camps** such as **Auschwitz** were built for mass murder.

The Nazis also killed at least 250,000 Roma, more than 250,000 people with disabilities, and about 3.3 million Soviet prisoners of war.

### Other cases
| Where and when | What happened |
|---|---|
| **Armenians**, Ottoman Empire, 1915–1923 | Shot or marched into the desert. Estimates run from 600,000 to 1.5 million dead |
| **Ukraine**, Soviet Union, 1932–33 | The state took grain and kept starving people from leaving. About 3 to 5 million died |
| **Cambodia**, 1975–79 | The **Khmer Rouge** forced people out of cities. About 1.5 to 2 million died |
| **Rwanda**, 1994 | Hutu extremists killed 500,000 to 800,000 people in about 100 days, mostly **Tutsi** |

Death tolls are estimates, partly because records were hidden or destroyed. Historians agree that all of these happened. They still debate whether the famine in Ukraine was genocide.

### Causes they share
- An **extremist** group holds power.
- Propaganda describes a group as a danger or as less than human.
- **War or crisis** makes it easier to act and to hide it.
- The outside world does too little.

### Consequences
Survivors became refugees, and communities were destroyed. The Nazi leaders were tried at **Nuremberg** (1945–46). Support grew for a Jewish state, and **Israel** was founded in 1948. The UN adopted the **Universal Declaration of Human Rights** in 1948. Even so, genocide happened again.`,
      blocks: [
        sort('Cause or consequence?', ['Cause', 'Consequence'],
          ['A radio station in Rwanda calls Tutsi “cockroaches.”', 'Cause', 'Propaganda like this prepared people to kill.'],
          ['Nazi leaders are put on trial at Nuremberg.', 'Consequence', 'The trials followed the war.'],
          ['The Ottoman government treats Armenians as enemies during World War I.', 'Cause', 'War and suspicion came before the killings.'],
          ['The United Nations makes genocide a crime.', 'Consequence', 'It was a response to the Holocaust.'],
          ['An extremist party gains full power.', 'Cause', 'It could then use the state to kill.'],
          ['Hundreds of thousands of survivors become refugees.', 'Consequence', 'They had lost their homes and families.']),
      ],
      precheck: ask('What do most mass atrocities of the 20th century have in common?',
        ['An extremist group in power targeted a specific population', 'The course guide names this as the main cause.'],
        ['They happened only in Europe', 'Asia, Africa and the Middle East saw them too.'],
        ['They ended after the United Nations was created', 'Cambodia and Rwanda came later.'],
        ['They were natural disasters', 'Governments and armed groups caused them.']),
      checkpoints: [
        ask('How did war make genocide more likely?',
          ['It let governments call a group an enemy and hide the killing', 'This is true of 1915 and of World War II.'],
          ['It gave minorities more protection', 'It usually removed protection.'],
          ['It stopped the use of propaganda', 'Propaganda increased.'],
          ['It made governments weaker in every case', 'Many gained emergency powers.']),
        ask('What does the genocide in Rwanda show about the years after 1948?',
          ['International laws did not always prevent mass killing', 'The UN had troops there but did not stop it.'],
          ['Genocide had become impossible', 'It happened in 1994.'],
          ['Only states in Europe committed genocide', 'Rwanda is in Africa.'],
          ['The United Nations no longer existed', 'It did exist, and it was criticized for doing little.']),
      ],
      revisit:
        'Extremists in power + propaganda + war or crisis = atrocity. Holocaust (6 million Jews), Armenians, Ukraine, Cambodia, Rwanda. Consequences: Nuremberg, the 1948 genocide law and refugees.',
    },
    {
      id: '7.9',
      ced: 'KC-6.1, KC-6.2, KC-6.2.I, KC-6.2.II.D',
      title: 'Causation in Global Conflict',
      minutes: 8,
      summary:
        'The final topic asks which causes of global conflict mattered most. Rank them, link the two wars, and use evidence from more than one region.',
      body: String.raw`### Causes at a glance
| Cause | World War I | World War II |
|---|---|---|
| **Imperialism** | Rivalry over colonies | Japan, Italy and Germany want land |
| **Nationalism** | Serbia, and pride in every state | Fascism, and Nazi ideas about race |
| **Failed diplomacy** | Alliances spread the war | Appeasement, and a weak League |
| **Economy** | Competition for markets | The Great Depression |

### Does one war explain the other?
Many historians see 1914–1945 as **one long conflict**. The peace of 1919 left anger, debt and weak new states. Others stress choices. Germany in the 1920s was becoming more stable, and Hitler won mass support only after the Depression hit.

Either view can earn points if you support it.

### Three ways to show complexity
- **Several causes:** old anger over the treaty mattered **because** the Depression gave Hitler an audience.
- **More than Europe:** for China, the war began in 1937, or even in 1931.
- **Across periods:** compare the scramble for Africa with Japan's drive into Asia.

### Plan an essay
${steps({
  title: 'Plan: Which cause of global conflict after 1900 mattered most?',
  steps: [
    { title: 'Context', body: 'By 1900 a few industrial states had divided most of Africa and Asia.' },
    { title: 'Thesis', body: 'Imperialism mattered most, because the wish for land and resources helped to cause both wars, although fascist governments made the second one far more aggressive.' },
    { title: 'Evidence 1', body: 'Before 1914, rivalry over Morocco and the Balkans divided the powers into two camps.' },
    { title: 'Evidence 2', body: 'Japan took Manchuria for coal and iron, and Hitler wanted land in eastern Europe.' },
    { title: 'Reasoning', body: 'Explain **how** each example led to war. Then say why another cause, such as alliances, mattered less.' },
  ],
})}

### On the exam
This unit can appear in any part of the exam. The document-based question and the short answers cover 1200 to 2001. The long essay is **required** and covers about half of the course.`,
      blocks: [
        sort('Is it a good link between two events?', ['Strong link', 'Weak link'],
          ['Losing World War I helped to destroy the tsar’s government.', 'Strong link', 'Defeat and hunger turned Russians against it.'],
          ['The Great Depression helped Hitler win votes.', 'Strong link', 'The Nazi vote rose sharply after 1929.'],
          ['The Mexican Revolution caused Japan to invade China.', 'Weak link', 'Nothing connects them.'],
          ['Colonial soldiers came home and demanded more rights.', 'Strong link', 'They had been promised rewards for service.'],
          ['The atomic bomb caused the Treaty of Versailles.', 'Weak link', 'The treaty came 26 years earlier.'],
          ['Silk prices fell, so some Japanese leaders wanted a bigger empire.', 'Strong link', 'The Depression strengthened the military.']),
        timeline('Global conflict in seven steps',
          [1912, 'The Qing Empire ends.'],
          [1914, 'World War I begins.'],
          [1917, 'The Bolsheviks take power.'],
          [1929, 'The Great Depression begins.'],
          [1933, 'Hitler takes power.'],
          [1941, 'Japan attacks Pearl Harbor.'],
          [1945, 'Atomic bombs fall on two Japanese cities.']),
      ],
      precheck: ask('What should an essay on “relative significance” do?',
        ['Rank the causes and explain why one mattered more', 'A ranking needs reasons.'],
        ['List as many dates as possible', 'A list isn’t an argument.'],
        ['Describe one battle in detail', 'It asks for a judgment about causes.'],
        ['Say that every cause mattered equally', 'That avoids the question.']),
      checkpoints: [
        ask('Which thesis best answers “Which cause of World War II was most important?”',
          ['Fascist aggression mattered most, because it turned anger and unemployment into plans for conquest.', 'It ranks a cause and links it to others.'],
          ['World War II had many causes and many effects around the world.', 'It doesn’t rank anything.'],
          ['World War II began in 1939 when Germany invaded Poland with a very large army.', 'It is a fact, not an argument.'],
          ['World War II was the worst event in history, and nobody should forget it.', 'It is an opinion that doesn’t explain causes.']),
        ask('Which evidence best supports the idea that 1914–1945 was one long conflict?',
          ['Anger over the 1919 treaty helped the Nazis win support', 'It connects the end of one war to the start of the next.'],
          ['Both wars used the same generals on every side', 'It isn’t true.'],
          ['There was no peace at all between 1919 and 1939', 'Most of Europe was at peace for much of that time.'],
          ['The atomic bomb was used in both wars', 'It was used only in 1945.']),
      ],
      revisit:
        'Rank causes and give reasons. Link the wars: treaty, Depression, fascism, expansion. Use evidence from Asia and Africa as well as Europe.',
    },
  ],
};

export default pack;
