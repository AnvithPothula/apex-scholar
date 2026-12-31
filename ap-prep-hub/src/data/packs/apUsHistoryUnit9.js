/**
 * AP U.S. History Unit 9: Period 9, 1980–Present — study pack.
 *
 * Written against the AP U.S. History CED effective Fall 2026 (topics 9.1–9.7,
 * key concepts KC-9.1, KC-9.2 and KC-9.3, and the exam overview for what the
 * free-response questions can cover). The CED names few people and events, so
 * the ones here are standard evidence for its key concepts. Quotations are
 * short and from U.S. government works: Reagan 1981 and 1987, Bush 2001.
 *
 * Three new Apex simulations, all on real data: reagan-budget-lab (Office of
 * Management and Budget and the Bureau of Economic Analysis), service-economy-lab
 * (Bureau of Labor Statistics) and house-seats-lab (Census Bureau), plus
 * stagflation-lab from Unit 8. McCreary's MicroSims for this period (party
 * realignment, polarization) don't match a CED topic, so nothing is adapted.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label]) => ({ year, label })) } });
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-us-history/unit-9',
  subject: 'AP U.S. History',
  unit: 'Unit 9: Period 9, 1980–Present',
  examWeight: '4–6% of the exam',
  intro:
    'After 1980, conservatives gained power, the Cold War ended, and computers changed how people work and live. ' +
    'This is a small part of the exam, so learn the main causes and effects instead of every event.',
  sections: [
    {
      id: '9.1',
      ced: 'KC-9.1, KC-9.2, KC-9.3',
      title: 'Contextualizing Period 9',
      minutes: 5,
      summary:
        'Three stories run through this period: conservatives gain influence, technology and migration change the country, and the U.S. looks for a new role after the Cold War. Each one grew out of Period 8.',
      body: String.raw`### Three stories to follow
- **Politics:** conservatives want a smaller government and traditional values.
- **Economy and people:** computers spread, factories shrink, and more people come from Latin America and Asia.
- **The world:** the Cold War ends. After 2001, the main enemy is terrorism.

### What came before
Context points often link an earlier period to a later one. These links are the most useful.

| Before 1980 | After 1980 |
|---|---|
| The **Great Society** makes government bigger | Conservatives argue that it is **too** big |
| **Détente** between the U.S. and the Soviets | Reagan takes a harder line, and then makes deals |
| World War II and Cold War **research** builds early computers | **Personal computers** and the internet |
| The **Immigration Act of 1965** ends national quotas | More people arrive from Asia and Latin America |
| **Environmental laws** of the 1970s | Arguments about climate change |

### Why voters wanted change in 1980
Prices rose 13.5% in 1980, and many people were out of work. Iran still held 52 American hostages. Vietnam and Watergate had already damaged trust in leaders. Ronald Reagan beat President Carter in 44 of the 50 states.

The first simulation below shows the economy that Reagan inherited.

### What the exam can ask
| Question type | Years it covers |
|---|---|
| **Multiple choice** | All periods |
| **Short answer** | 1491 to 2001 |
| **Document-based question** | 1754 to 1980, so **not** Period 9 |
| **Long essay** | About half of the course, and the prompt says which years |

Know the 1980s and 1990s best, and be ready for charts.`,
      blocks: [
        sim('stagflation-lab'),
        sort('Which story does it belong to?', ['Politics', 'Economy and people', 'The world'],
          ['Reagan promises to cut taxes and shrink government.', 'Politics', 'This is the rise of conservatism.'],
          ['The Berlin Wall falls.', 'The world', 'It is part of the end of the Cold War.'],
          ['Offices replace typewriters with computers.', 'Economy and people', 'New technology changed work.'],
          ['More families move from Ohio to Texas.', 'Economy and people', 'People kept moving to the Sun Belt.'],
          ['The U.S. sends troops to Afghanistan.', 'The world', 'This followed the attacks of September 11, 2001.'],
          ['Evangelical groups register voters.', 'Politics', 'They supported traditional values.']),
      ],
      precheck: ask('Which earlier development did conservatives of the 1980s react against most directly?',
        ['The growth of federal programs under the Great Society', 'They argued that government had become too big.'],
        ['The Treaty of Versailles', 'The Senate rejected it in 1919 and 1920.'],
        ['The Articles of Confederation', 'They belong to the 1780s.'],
        ['The Homestead Act', 'It gave away western land from 1862.']),
      checkpoints: [
        ask('Which statement gives the best context for Reagan’s victory in 1980?',
          ['High inflation, the hostage crisis and falling trust made many voters want a new direction', 'It names problems just before the election and connects them to it.'],
          ['Reagan was a popular president in the 1980s', 'It describes what came after, not the context.'],
          ['The Cold War had just ended', 'It ended about ten years later.'],
          ['The economy was strong, and prices were steady', 'Prices rose 13.5% in 1980.']),
        ask('Which earlier law best explains why more immigrants came from Asia and Latin America after 1980?',
          ['The Immigration Act of 1965', 'It ended the quotas that had favored northern and western Europe.'],
          ['The Immigration Act of 1924', 'It kept most Asians out.'],
          ['The GI Bill', 'It helped American veterans.'],
          ['The Interstate Highway Act', 'It paid for roads.']),
      ],
      revisit:
        'Three stories: conservatism, a new economy and new migration, and a new world role. Links back: Great Society, détente, wartime research, the 1965 immigration law, 1970s environmental laws. 1980: inflation, hostages, low trust. The DBQ stops at 1980, and short answers stop at 2001.',
    },
    {
      id: '9.2a',
      ced: 'KC-9.1.I.A, KC-9.1.I.B',
      title: 'Reagan and Conservatism: Taxes and the Size of Government',
      minutes: 9,
      summary:
        'Reagan won large tax cuts and continued to remove rules on business. He did not shrink the federal government much, because voters liked many of its programs and Democrats defended them.',
      body: String.raw`### The idea
In his first speech as president, Reagan said that in the present crisis, "**government is not the solution to our problem; government is the problem**."

Conservatives argued that liberal programs did harm. In their view, welfare made people depend on the government, and high taxes slowed the economy.

### What he did
| Policy | Example |
|---|---|
| **Tax cuts** | The top income tax rate fell from **70% to 28%** by 1988 |
| **Deregulation** | Fewer rules for oil, banks and television. It had begun under **Carter**, with airlines and trucks |
| **Against unions** | In 1981 he fired more than 11,000 **air traffic controllers** who were on strike |
| **Courts** | He named conservative judges, and also **Sandra Day O'Connor**, the first woman on the Supreme Court |

**Supply-side economics** says that lower taxes on businesses and investors lead to more investment, and then to more jobs for everyone. Critics called it "trickle-down." People also called Reagan's program **Reaganomics**.

### Did government shrink?
Some programs for poor families were cut. But the largest ones, **Social Security** and **Medicare**, were too popular to cut deeply, and Democrats controlled the House.

In the simulation below, compare 1980 with 1988. Look at spending, defense and debt.

${steps({
  title: 'Use the numbers: how far did Reagan reduce the size of government?',
  steps: [
    { title: 'What changed', body: 'The top tax rate dropped from 70% in 1980 to 28% in 1988.' },
    { title: 'What didn’t', body: 'Federal spending was 20.7% of the economy in 1980 and 20.3% in 1988.' },
    { title: 'Why', body: 'Defense grew from 6.4% to 7.3%. Social Security and Medicare were popular, so Congress protected them.' },
    { title: 'The result', body: 'The government borrowed the difference. The national debt rose from 31% of the economy to 49%.' },
  ],
  answer: 'Reagan changed how much Americans paid in taxes more than he changed how much the government spent. Conservatives won the argument on taxes, but popular programs and military spending kept the government large.',
})}

### Two views of the 1980s
| Supporters | Critics |
|---|---|
| Inflation fell, and about 16 million jobs were added | Gains went mostly to the rich |
| Lower taxes rewarded work | The debt grew quickly |
| Americans felt confident again | Help for the poor was cut |

*Careful:* high interest rates set by the **Federal Reserve** did the most to stop inflation, not tax cuts.`,
      blocks: [
        sim('reagan-budget-lab'),
        sort('Success for conservatives, or a limit?', ['Success', 'Limit'],
          ['Congress cuts the top income tax rate.', 'Success', 'It was a main goal.'],
          ['Social Security survives with only small changes.', 'Limit', 'It was too popular to cut deeply.'],
          ['Federal rules on banks and oil are reduced.', 'Success', 'This is deregulation.'],
          ['Democrats in the House block cuts to programs.', 'Limit', 'They held the House through the 1980s.'],
          ['The national debt grows as a share of the economy.', 'Limit', 'Many conservatives wanted a balanced budget.'],
          ['Conservative judges join the federal courts.', 'Success', 'They serve for life, so the effect lasted.']),
      ],
      precheck: ask('What was the main goal of Reagan’s economic policy?',
        ['Lower taxes and fewer rules, so that businesses would invest', 'This is supply-side economics.'],
        ['Higher taxes to pay for new social programs', 'This is closer to the Great Society.'],
        ['Government ownership of large companies', 'Conservatives opposed it.'],
        ['Stronger unions', 'He fired the striking air traffic controllers.']),
      checkpoints: [
        ask('Federal spending was about 21% of the economy in 1980 and about 20% in 1988. What does this best show?',
          ['Popular programs and defense spending limited how far conservatives could shrink government', 'Spending as a share of the economy hardly moved.'],
          ['Reagan ended Social Security', 'He signed a law that kept it going.'],
          ['Taxes were not cut', 'The top rate fell from 70% to 28%.'],
          ['Defense spending fell', 'It rose in the 1980s.']),
        ask('Which claim would a supporter of supply-side economics make?',
          ['Lower tax rates lead to investment and more jobs', 'They expected growth to help everyone.'],
          ['Government jobs are the best way to end a recession', 'This is closer to New Deal thinking.'],
          ['Only the rich should pay less tax, so that they can save it', 'Critics said this. Supporters said that everyone would gain.'],
          ['Higher tariffs create the most growth', 'Reagan generally favored freer trade.']),
      ],
      revisit:
        '1980: “government is the problem.” Top tax rate 70% to 28%, deregulation (begun by Carter), strike broken in 1981, conservative judges. Limits: Social Security and Medicare were popular, Democrats held the House, defense grew. Spending 20.7% to 20.3% of the economy, debt 31% to 49%.',
    },
    {
      id: '9.2b',
      ced: 'KC-9.1.I.C, KC-9.2.II.C',
      title: 'Reagan and Conservatism: The Debates Continue',
      minutes: 8,
      summary:
        'After Reagan, both parties kept arguing about trade, welfare, health care and banks. Americans also disagreed about abortion, gay rights, immigration and diversity. People called these fights the culture wars.',
      body: String.raw`### Conservatism after Reagan
- **1988:** Vice President **George H. W. Bush** wins. He later raises taxes, which angers many conservatives.
- **1992:** **Bill Clinton** wins as a moderate "New Democrat."
- **1994:** **Newt Gingrich** and Republicans offer the **Contract with America**: lower taxes, a balanced budget and less welfare. They win the House for the first time in 40 years.
- **1996:** Clinton says that "the era of big government is over," and signs **welfare reform**. It adds work rules and time limits.

This is strong evidence of conservative influence: a **Democratic** president accepted conservative ideas.

### Policy debates
| Debate | One side | The other side |
|---|---|---|
| **Free trade:** NAFTA (signed 1993) with Canada and Mexico | Lower prices and more exports | Factory jobs move away |
| **Safety net:** Affordable Care Act (2010) | More people get health insurance | Too much government and too much cost |
| **Finance:** bank rules loosened (1999), tightened again (2010) | Banks need freedom to grow | Risky banks helped to cause the **2008 crisis** |

*Careful:* NAFTA had supporters and opponents in **both** parties.

### The culture wars
| Issue | What happened |
|---|---|
| **AIDS** | Doctors first reported it in 1981. The activist group **ACT UP** (1987) demanded faster research and care |
| **Gay rights** | A 1996 law refused to recognize same-sex marriage. In ***Obergefell v. Hodges*** (2015), the Supreme Court made it legal in every state |
| **Abortion** | *Casey* (1992) kept the right to abortion but allowed more limits. *Dobbs* (2022) ended the federal right |
| **Immigration** | A 1986 law gave legal status to about 2.7 million people and punished employers who hired workers without papers |
| **Diversity** | Courts and voters argued about affirmative action |

The **Moral Majority** and Focus on the Family wanted government to protect traditional families. Others wanted equal rights for women, gay and lesbian Americans, and racial minorities.

### Compare
Arguments about values also divided the **1920s**: immigration quotas, Prohibition and the Scopes Trial. In both periods, quick social change led to a strong reaction.`,
      blocks: [
        timeline('Politics after Reagan',
          [1981, 'Reagan becomes president and cuts taxes.'],
          [1987, 'ACT UP begins to protest about AIDS.'],
          [1994, 'Republicans win Congress with the Contract with America.'],
          [1996, 'Clinton signs welfare reform.'],
          [2010, 'Congress passes the Affordable Care Act.'],
          [2015, 'The Supreme Court legalizes same-sex marriage nationwide.']),
        sort('What kind of debate?', ['Trade', 'Safety net', 'Finance', 'Culture'],
          ['Should poor parents have to work to get welfare?', 'Safety net', 'The law of 1996 said yes.'],
          ['Should goods from Mexico enter without a tax?', 'Trade', 'NAFTA removed most tariffs.'],
          ['Should the government save failing banks?', 'Finance', 'It did in 2008.'],
          ['Should schools teach about same-sex families?', 'Culture', 'It is about values and family.'],
          ['Should everyone be required to have health insurance?', 'Safety net', 'The Affordable Care Act first said yes.'],
          ['Will a trade deal send car jobs abroad?', 'Trade', 'Unions feared this.']),
      ],
      precheck: ask('What was the Contract with America?',
        ['A Republican plan in 1994 to cut taxes, welfare and the size of government', 'It helped Republicans to win Congress.'],
        ['A trade deal with Canada and Mexico', 'That is NAFTA.'],
        ['A law that gave land to farmers', 'That is the Homestead Act.'],
        ['A treaty with the Soviet Union', 'The INF Treaty was one, in 1987.']),
      checkpoints: [
        ask('Clinton’s support for welfare reform in 1996 is best used as evidence that',
          ['conservative ideas influenced Democrats as well as Republicans', 'A Democratic president accepted work rules and time limits.'],
          ['Democrats no longer supported any social programs', 'They still defended Medicare and Social Security.'],
          ['conservatives lost influence after Reagan', 'It shows the opposite.'],
          ['the Great Society was expanded', 'Welfare was cut back.']),
        ask('Which pair of developments best supports a comparison between the 1920s and the 1980s to 2000s?',
          ['The Scopes Trial and the Moral Majority', 'In both, religious conservatives reacted to social change.'],
          ['The New Deal and Reaganomics', 'The New Deal was in the 1930s, and the two had opposite goals.'],
          ['The Harlem Renaissance and NAFTA', 'One is about culture, and the other is about trade.'],
          ['Prohibition and the end of the Cold War', 'They have no clear link.']),
      ],
      revisit:
        'Contract with America (1994). Clinton: “the era of big government is over,” welfare reform 1996. Debates: NAFTA, health care (2010), banks (1999, 2008, 2010). Culture wars: AIDS and ACT UP, gay rights (Obergefell 2015), abortion, immigration (1986), affirmative action. Compare the 1920s.',
    },
    {
      id: '9.3',
      ced: 'KC-9.3.I.A, KC-9.3.I.B, KC-9.3.I.C',
      title: 'The End of the Cold War',
      minutes: 9,
      summary:
        'Reagan first built up the military and then made deals with Mikhail Gorbachev. Problems and protests inside the Soviet bloc mattered just as much. After 1991 the U.S. was the only superpower, and Americans argued about when to use its strength.',
      body: String.raw`### Reagan against communism
| Method | Example |
|---|---|
| **Speeches** | He called the Soviet Union an "**evil empire**" (1983) |
| **Military spending** | New weapons, and research on a missile shield, the **Strategic Defense Initiative** (1983). Critics called it "Star Wars" |
| **Small wars and secret aid** | Troops to **Grenada** (1983). Weapons for rebels in **Nicaragua** and **Afghanistan** |
| **Diplomacy** | Four summits with Gorbachev, and the **INF Treaty** (1987), which destroyed a whole class of nuclear missiles |

**Iran-Contra (1986):** Congress had banned military aid to the Nicaraguan rebels, called the Contras. Officials secretly sold weapons to Iran and used the money to help them. It was the biggest scandal of Reagan's presidency.

### Why the Cold War ended
No single cause is enough. Use at least two.

1. **Pressure from the U.S.:** the Soviets struggled to pay for the arms race.
2. **Diplomacy:** Reagan and Gorbachev learned to work together.
3. **Problems inside the Soviet bloc:** a weak economy, a failed war in Afghanistan, and workers' protests in **Poland**.
4. **Gorbachev's reforms:** ***glasnost*** (openness) and ***perestroika*** (rebuilding the economy). He also refused to send troops to save communist governments.

In 1987, in West Berlin, Reagan said: "**Mr. Gorbachev, tear down this wall!**" In November **1989**, East Germans crossed the wall freely. In December **1991**, the Soviet Union broke into fifteen countries.

${steps({
  title: 'Weigh the causes: did Reagan win the Cold War?',
  steps: [
    { title: 'Claim', body: 'Reagan’s military buildup put pressure on the Soviet economy, and his talks with Gorbachev made it safer to change.' },
    { title: 'Other evidence', body: 'The Soviet economy was already weak. Poles had been protesting since 1980.' },
    { title: 'Weigh them', body: 'American pressure had existed for forty years. What was new in the late 1980s was a Soviet leader who would not use force.' },
  ],
  answer: 'Reagan’s policies helped to end the Cold War, but Gorbachev’s reforms and protests in Eastern Europe were at least as important, because they explain why the change came in 1989 and not earlier.',
})}

### What next?
| Where | What the U.S. did |
|---|---|
| **Panama** (1989) | Invaded and removed its dictator |
| **Persian Gulf War** (1991) | Led a large coalition that pushed Iraq out of **Kuwait** |
| **Somalia** (1992–94) | Sent troops to protect food aid, and left after 18 soldiers died in one battle |
| **Bosnia** (1995) and **Kosovo** (1999) | Bombed with NATO to stop ethnic killing |

There were new partnerships too. Israel and the Palestinians signed the **Oslo Accords** at the White House (1993), and NATO took in former enemies such as Poland (1999).

**The debate:** should the U.S. protect human rights everywhere, or fight only when its own interests are in danger?`,
      blocks: [
        timeline('The end of the Cold War in order',
          [1983, 'Reagan calls the Soviet Union an “evil empire.”'],
          [1985, 'Gorbachev comes to power.'],
          [1987, 'The INF Treaty removes a class of nuclear missiles.'],
          [1989, 'The Berlin Wall falls.'],
          [1991, 'The Soviet Union breaks apart.'],
          [1995, 'NATO bombs Bosnian Serb forces.']),
        sort('Why did the Cold War end?', ['American pressure', 'Diplomacy', 'Change inside the Soviet bloc'],
          ['The U.S. spends far more on weapons.', 'American pressure', 'The Soviets struggled to keep up.'],
          ['Two leaders sign a treaty on missiles.', 'Diplomacy', 'This is the INF Treaty of 1987.'],
          ['Polish workers strike and form a union.', 'Change inside the Soviet bloc', 'The union was called Solidarity.'],
          ['Gorbachev allows more open debate.', 'Change inside the Soviet bloc', 'This is glasnost.'],
          ['American weapons reach rebels in Afghanistan.', 'American pressure', 'They made the Soviet war more costly.'],
          ['Reagan and Gorbachev meet in Geneva.', 'Diplomacy', 'It was the first of four summits, in 1985.']),
      ],
      precheck: ask('What was glasnost?',
        ['Gorbachev’s policy of more openness', 'It let people criticize the government.'],
        ['An American missile shield', 'That was the Strategic Defense Initiative.'],
        ['A Polish workers’ union', 'That was Solidarity.'],
        ['A peace deal in the Middle East', 'The Oslo Accords were one.']),
      checkpoints: [
        ask('A historian argues that events inside the Soviet bloc mattered more than Reagan’s policies in ending the Cold War. Which evidence best supports this?',
          ['Protests in Eastern Europe grew, and Gorbachev refused to stop them with troops', 'It shows change that came from inside.'],
          ['The U.S. raised its defense spending', 'It supports the role of American pressure.'],
          ['Reagan spoke at the Berlin Wall', 'It is about American policy.'],
          ['The U.S. sent troops to Grenada', 'It is an American action, and it had little effect on Moscow.']),
        ask('The Persian Gulf War and the bombing of Kosovo both show that after the Cold War the U.S.',
          ['still used its military abroad, often together with allies', 'Both were led by the U.S. with partners.'],
          ['returned to isolationism', 'It did the opposite.'],
          ['fought only against communist countries', 'Neither war was about communism.'],
          ['left NATO', 'NATO carried out the bombing of Kosovo.']),
      ],
      revisit:
        'Reagan: “evil empire,” SDI, Grenada, aid to rebels (Iran-Contra), then diplomacy (INF Treaty 1987). Causes of the end: U.S. pressure, diplomacy, Soviet problems, Gorbachev (glasnost, perestroika). Wall falls 1989, USSR ends 1991. Afterward: Gulf War, Somalia, Bosnia, Kosovo, and a debate about using force.',
    },
    {
      id: '9.4',
      ced: 'KC-9.2.I.A, KC-9.2.I.B, KC-9.2.I.C, KC-9.2.I.D',
      title: 'A Changing Economy',
      minutes: 8,
      summary:
        'Computers and the internet made businesses more productive and connected them to the world. Jobs moved from factories to services, unions shrank, and pay for most workers grew slowly while the rich gained more.',
      body: String.raw`### The digital revolution
| When | What | Effect |
|---|---|---|
| **1980s** | Personal computers | Offices do more work with fewer people |
| **1990s** | The World Wide Web | Shopping, news and jobs move online |
| **2000s** | Smartphones and social media | People are always connected |

**The digital divide:** in 1997, only about 18% of homes used the internet. Richer and better-educated families got it first.

### From factories to services
**Service** jobs are jobs where people do something for others instead of making a product. Nurses, teachers, cooks, programmers and drivers all work in services.

Why did factory jobs shrink?

- **Machines** did more of the work.
- **Globalization:** companies moved factories to places with lower wages.
- **Foreign rivals**, such as Japanese car makers, sold more in the U.S.

The industrial Midwest and Northeast became known as the **Rust Belt**. **Unions** had been strongest in factories, so they lost members too.

### Who gained?
In the simulation below, move from 1983 to today. An hour of work produces much more than it did. What an hour's pay can buy has grown far less.

**Real wages** are wages after inflation. They were flat or falling for most workers from the 1980s to the mid-1990s. Meanwhile, the incomes of the richest Americans grew quickly, so **inequality** rose.

### Boom and crash
- **1995–2001:** the **dot-com boom**, and then a crash in internet companies.
- **2007–2009:** banks had made risky home loans. House prices fell, and the **Great Recession** began. Unemployment reached **10%** in 2009, and the government rescued large banks.

### Compare with the Gilded Age
| | Late 1800s | After 1980 |
|---|---|---|
| **New technology** | Steel, railroads, electricity | Computers and the internet |
| **Jobs move** | From farms to factories | From factories to services |
| **Workers' response** | Unions grow | Unions shrink |
| **The gap** | Rich and poor pull apart | Rich and poor pull apart |`,
      blocks: [
        sim('service-economy-lab'),
        sort('Manufacturing or services?', ['Manufacturing', 'Services'],
          ['A worker puts doors on cars in Detroit.', 'Manufacturing', 'The worker makes a product.'],
          ['A nurse cares for patients.', 'Services', 'Health care is one of the largest service industries.'],
          ['A programmer keeps a bank’s website running.', 'Services', 'The work is not a factory product.'],
          ['A mill in Ohio rolls steel.', 'Manufacturing', 'Many mills like it closed.'],
          ['A driver delivers packages ordered online.', 'Services', 'Delivery grew with the internet.']),
      ],
      precheck: ask('How did American jobs change after 1980?',
        ['Service jobs grew, and factory jobs became a smaller share', 'Manufacturing fell from about 19% of jobs in 1983 to 8% in 2025.'],
        ['Most workers returned to farming', 'Farm jobs kept shrinking.'],
        ['Union membership doubled', 'It fell by half.'],
        ['Factories hired most new workers', 'They cut jobs.']),
      checkpoints: [
        ask('A graph shows output per hour rising quickly after 1983 while real wages hardly change. Which conclusion does it best support?',
          ['Workers produced more, but most did not share fully in the gains', 'The space between the lines shows this.'],
          ['Workers became less productive', 'Output per hour rose.'],
          ['Prices fell for forty years', 'Real wages already take out changes in prices.'],
          ['Unions grew stronger', 'The graph doesn’t show unions, and they shrank.']),
        ask('Which development helped most to cause the fall in union membership?',
          ['The loss of factory jobs, where unions were strongest', 'New service jobs were less often in a union.'],
          ['A law that banned all unions', 'Unions stayed legal.'],
          ['A rise in farm jobs', 'Farm jobs fell.'],
          ['The end of the Cold War', 'It has no direct link.']),
      ],
      revisit:
        'Computers, web, smartphones: more productivity, new habits, a digital divide. Factory jobs about 19% (1983) to 8% (2025). Union members 20% to 10%. Real wages nearly flat to the mid-1990s, inequality up. Dot-com boom, Great Recession 2007–09. Compare the Gilded Age.',
    },
    {
      id: '9.5',
      ced: 'KC-9.2.II.A, KC-9.2.II.B',
      title: 'Migration and Immigration in the 1990s and 2000s',
      minutes: 7,
      summary:
        'Americans kept moving to the South and West, and political power moved with them. Immigration from Latin America and Asia grew quickly. The newcomers changed American culture and did essential work.',
      body: String.raw`### Moving south and west
People followed jobs, cheaper homes, lower taxes and warm weather. Many Black families also moved back to southern cities such as Atlanta. This reversed the **Great Migration**.

**The political effect:** every ten years, seats in the House are shared out again by population. More seats also mean more votes in the Electoral College. The map at the end of this topic shows who gained and who lost.

${steps({
  title: 'Read the numbers: what changed between 1970 and 2020?',
  steps: [
    { title: 'Describe', body: 'After the 1970 census, the South and West had 210 of the 435 House seats. After 2020, they had 268.' },
    { title: 'Find the turning point', body: 'They passed half of the House after the 1980 census, with 227 seats.' },
    { title: 'Explain', body: 'Families and businesses moved to the Sun Belt, and many immigrants settled there.' },
    { title: 'Connect', body: 'Every president elected from 1976 to 2004 had built his career in the South or West.' },
  ],
  answer: 'Population moved to the South and West, so political power did too. New York lost 13 seats and Texas gained 14.',
})}

### New immigrants
| Born in | Share of immigrants in 1960 | Share in 2010 |
|---|---|---|
| **Europe** | 75% | 12% |
| **Latin America** | 9% | 53% |
| **Asia** | 5% | 28% |

Immigrants were about 6% of the population in 1980 and about 13% in 2010.

**Causes**
- **The law:** the Immigration Act of **1965** ended national quotas and let families reunite.
- **Push:** war in Central America and Southeast Asia, and poverty.
- **Pull:** jobs, and relatives who were already here.

**Effects**
- **Work:** farms, building, restaurants and home care depended on immigrants. So did hospitals and technology companies.
- **Culture:** Spanish-language television, new foods, music and places of worship.
- **Politics:** Latino and Asian American voters became more important.

### The debate
| Year | What happened |
|---|---|
| **1986** | Legal status for about 2.7 million people, and fines for employers |
| **1994** | California voters try to refuse public services to people without papers. A court stops it |
| **2012** | **DACA** protects some people who were brought to the U.S. as children |

*Compare:* around 1900, most newcomers came from southern and eastern Europe. They also worked in low-paid jobs, and they also faced **nativism**. In the 1920s, Congress answered with strict quotas.`,
      blocks: [
        sim('house-seats-lab'),
        sort('Cause or effect of the new immigration?', ['Cause', 'Effect'],
          ['The law of 1965 ends national quotas.', 'Cause', 'It opened the door to more countries.'],
          ['Spanish-language television gains millions of viewers.', 'Effect', 'Immigrants changed the culture.'],
          ['Civil war drives families out of El Salvador.', 'Cause', 'This is a push factor.'],
          ['Farms and builders rely on immigrant workers.', 'Effect', 'Immigrants became an important labor force.'],
          ['American companies offer jobs to engineers from India.', 'Cause', 'This is a pull factor.'],
          ['Candidates begin to run ads in Spanish.', 'Effect', 'Latino voters became more important.']),
      ],
      precheck: ask('Where did most immigrants to the U.S. come from after 1980?',
        ['Latin America and Asia', 'Together they made up about 8 in 10 immigrants by 2010.'],
        ['Northern Europe', 'It was the main source in the early 1800s.'],
        ['Southern and eastern Europe', 'It was the main source around 1900.'],
        ['Canada', 'Only a small share came from there.']),
      checkpoints: [
        ask('Between 1970 and 2020, New York lost 13 seats in the House and Florida gained 13. What best explains this?',
          ['People moved from the Northeast to the Sun Belt, and new immigrants settled there', 'House seats follow population.'],
          ['New York’s population fell to almost nothing', 'It is still one of the largest states.'],
          ['The Constitution gives extra seats to southern states', 'Seats depend only on population.'],
          ['Congress added 13 seats to the House', 'The total stayed at 435.']),
        ask('How was immigration after 1980 similar to immigration from 1890 to 1920?',
          ['Newcomers supplied important labor and faced calls for limits', 'Both waves met nativism.'],
          ['Most immigrants came from Europe', 'It is true only of the earlier period.'],
          ['Most immigrants became homesteaders', 'Most worked in cities in both periods.'],
          ['Congress ended all immigration', 'It never did.']),
      ],
      revisit:
        'South and West: 210 House seats after 1970, 227 after 1980 (more than half), 268 after 2020. Immigrants: Europe 75% to 12%, Latin America 9% to 53%, Asia 5% to 28% (1960 to 2010). Causes: the 1965 law, war, jobs, family. Effects: labor, culture, votes. Debates: 1986, 1994, DACA 2012.',
    },
    {
      id: '9.6',
      ced: 'KC-9.3.II.A, KC-9.3.II.B, KC-9.3.II.C, KC-9.3.II.D',
      title: 'Challenges of the 21st Century',
      minutes: 8,
      summary:
        'After the attacks of September 11, 2001, the U.S. fought long wars in Afghanistan and Iraq and increased security at home. Americans argued about civil liberties, oil and climate change. The U.S. remained the leading superpower.',
      body: String.raw`### September 11, 2001
Members of the terrorist group **al-Qaeda** took over four planes. They flew into the **World Trade Center** and the **Pentagon**, and one crashed in Pennsylvania. Nearly 3,000 people died.

President **George W. Bush** said: "**Our war on terror begins with Al Qaida, but it does not end there.**"

### Two wars
| | Afghanistan | Iraq |
|---|---|---|
| **Years** | 2001–2021 | 2003–2011 |
| **Reason given** | The Taliban government protected al-Qaeda | Saddam Hussein was said to have weapons of mass destruction |
| **Support at the start** | Very wide | Divided. The Senate voted 77 to 23 |
| **What happened** | The Taliban fell quickly, and returned to power in 2021 | Saddam fell quickly, no such weapons were found, and years of violence followed |

About 2,400 American troops died in Afghanistan and about 4,400 in Iraq. Many more Afghans and Iraqis died.

### Security or liberty?
| For more security | Concerns about rights |
|---|---|
| The **Patriot Act** (2001) let the government watch and search more easily | It could be used against people with no link to terrorism |
| The **Department of Homeland Security** (2002) joined 22 agencies | The government collected phone records of millions of Americans, as the public learned in 2013 |
| Suspects were held at **Guantánamo Bay** | Some were held for years without a trial, and some prisoners were tortured |

Only one senator, **Russ Feingold**, voted against the Patriot Act. Many Muslim Americans faced suspicion and attacks.

*Compare:* the Sedition Act of 1798, the Espionage Act of 1917 and Japanese American incarceration in World War II. In a crisis, the U.S. has often limited civil liberties.

### Oil and climate
Wars in the Middle East made people ask why the U.S. needed so much foreign **oil**. Scientists warned that burning **fossil fuels** was warming the planet.

- **1997:** in the **Kyoto Protocol**, rich countries agree to cut greenhouse gases. The U.S. never ratifies it.
- **2015:** the **Paris Agreement** is made. The U.S. joins, and later presidents leave and rejoin.
- **The debate:** protect the environment for the future, or protect jobs and cheap energy now? New drilling methods also increased American oil and gas.

### Still a superpower
Even with these wars and the Great Recession, the U.S. kept the world's largest economy and strongest military. In 2008, voters elected **Barack Obama**, the first Black president.`,
      blocks: [
        timeline('The 21st century in order',
          [2001, 'Al-Qaeda attacks New York and Washington.'],
          [2003, 'The U.S. invades Iraq.'],
          [2008, 'Barack Obama wins the election.'],
          [2015, 'Countries make the Paris Agreement on climate.'],
          [2021, 'The last American troops leave Afghanistan.']),
        sort('Security measure or concern about rights?', ['Security measure', 'Concern about rights'],
          ['Congress creates the Department of Homeland Security.', 'Security measure', 'It joined 22 agencies.'],
          ['A senator says that a law gives the police too much power.', 'Concern about rights', 'Russ Feingold voted against the Patriot Act.'],
          ['Airports begin much stricter checks.', 'Security measure', 'The federal government took over airport security.'],
          ['Lawyers ask for trials for prisoners at Guantánamo.', 'Concern about rights', 'Some were held for years without one.'],
          ['Muslim Americans report being watched because of their faith.', 'Concern about rights', 'This is about equal treatment.']),
      ],
      precheck: ask('Why did the U.S. attack Afghanistan in 2001?',
        ['Its government protected al-Qaeda, which had attacked the U.S.', 'The Taliban refused to hand over its leaders.'],
        ['It had invaded Kuwait', 'Iraq did that in 1990.'],
        ['It had joined the Soviet Union', 'The Soviet Union no longer existed.'],
        ['It refused to sell oil', 'It sold very little.']),
      checkpoints: [
        ask('The debate over the Patriot Act is most similar to the debate over',
          ['the Espionage Act of 1917', 'In both, the government limited liberties in the name of security.'],
          ['the Homestead Act of 1862', 'It was about western land.'],
          ['the Social Security Act of 1935', 'It was about help for older people.'],
          ['the Marshall Plan', 'It was about aid to Europe.']),
        ask('How did the war in Iraq differ from the war in Afghanistan at the start?',
          ['It was more controversial, because Iraq had not carried out the 2001 attacks', 'The reason given was weapons that were never found.'],
          ['It was a response to an attack by Iraq on the U.S.', 'Iraq had not attacked the U.S.'],
          ['It was fought against a communist government', 'Iraq was not communist.'],
          ['Congress refused to allow it', 'Congress voted for it in 2002.']),
      ],
      revisit:
        '9/11: al-Qaeda, nearly 3,000 killed. Afghanistan 2001–2021, Iraq 2003–2011 (no weapons of mass destruction). Patriot Act, Homeland Security, Guantánamo: security against civil liberties (compare 1798, 1917, World War II). Oil and climate: Kyoto, Paris. The U.S. stays the leading superpower.',
    },
    {
      id: '9.7',
      ced: 'KC-9.1, KC-9.2, KC-9.3',
      title: 'Causation in Period 9',
      minutes: 7,
      summary:
        'Decide which changes after 1980 mattered most, and why. A strong answer compares causes or effects instead of only listing them.',
      body: String.raw`### Causes and effects at a glance
| Cause | Effect | Limit or other side |
|---|---|---|
| **Conservative movement** | Lower taxes, welfare reform, conservative judges | Popular programs stay |
| **End of the Cold War** | The U.S. is the only superpower | New wars, and arguments about using force |
| **Digital technology** | More productivity, new ways to live | Fewer factory jobs, more inequality |
| **Immigration and the Sun Belt** | A more diverse country, and power in the South and West | Debates about the border and identity |
| **September 11** | War on terror and new security laws | Worries about civil liberties |

### How to weigh causes
Ask these questions about each cause:

- **How many people** did it affect?
- **How long** did it last?
- **Would it have happened anyway?**
- **Did it lead to other changes?**

### Three ways to show complexity
- **Several causes:** the Cold War ended because of pressure **and** reform.
- **Across periods:** compare inequality after 1980 with the Gilded Age, or the Patriot Act with 1917.
- **The other side:** a new trade deal helps shoppers and hurts some workers.

${steps({
  title: 'Plan an essay: How far did new technology change the American economy from 1945 to 2000?',
  steps: [
    { title: 'Context', body: 'Factories had made the U.S. rich before 1945, and research for World War II and the Cold War produced the first computers.' },
    { title: 'Thesis', body: 'New technology changed what work Americans did and raised output, but trade and government policy explain much of the growing gap between rich and poor.' },
    { title: 'Evidence of change', body: 'By 2000, factory jobs had fallen to about 13% of all jobs, from 25% in 1970. Personal computers and the internet created new industries.' },
    { title: 'Evidence for another cause', body: 'NAFTA and foreign rivals moved some factory jobs abroad, and unions had lost members, so workers had less power to ask for raises.' },
    { title: 'Complexity', body: 'Compare the Gilded Age. New machines raised output then too, and the gains were also shared unequally.' },
  ],
  answer: 'The thesis says how far technology mattered and names another cause. The evidence uses numbers, and the comparison links two periods.',
})}`,
      blocks: [
        sort('Cause or effect?', ['Cause', 'Effect'],
          ['Voters in 1980 are angry about inflation.', 'Cause', 'It helped Reagan to win.'],
          ['Texas gains seats in the House.', 'Effect', 'It followed migration to the Sun Belt.'],
          ['Gorbachev refuses to use force in Eastern Europe.', 'Cause', 'It let communist governments fall.'],
          ['Congress passes the Patriot Act.', 'Effect', 'It followed the attacks of 2001.'],
          ['Banks make risky home loans.', 'Cause', 'It led to the crisis of 2008.'],
          ['Unions lose members.', 'Effect', 'It followed the loss of factory jobs.']),
        timeline('Period 9 in seven steps',
          [1980, 'Reagan wins the election.'],
          [1989, 'The Berlin Wall falls.'],
          [1993, 'Congress approves NAFTA.'],
          [1996, 'Clinton signs welfare reform.'],
          [2001, 'Al-Qaeda attacks the U.S.'],
          [2008, 'The financial crisis leads to bank rescues.'],
          [2010, 'The Affordable Care Act becomes law.']),
      ],
      precheck: ask('Which sentence weighs causes instead of listing them?',
        ['Technology mattered more than trade, because factories that stayed in the U.S. also cut jobs', 'It compares two causes and gives a reason.'],
        ['Technology and trade changed the economy', 'It lists two causes without comparing them.'],
        ['The iPhone came out in 2007', 'It is one fact.'],
        ['The economy changed a lot', 'It is too general.']),
      checkpoints: [
        ask('Which evidence best qualifies the claim that conservatives transformed the federal government after 1980?',
          ['Social Security and Medicare continued to grow', 'It shows a limit to the change.'],
          ['The top income tax rate fell', 'It supports the claim.'],
          ['Congress passed welfare reform in 1996', 'It supports the claim.'],
          ['Rules on business were reduced', 'It supports the claim.']),
        ask('Which claim connects two developments of Period 9 as cause and effect?',
          ['As factories closed in the Midwest, people moved to the South and West, and House seats moved with them', 'Each step leads to the next.'],
          ['The Berlin Wall fell, and the iPhone was invented', 'They are not connected.'],
          ['Reagan was president, and Obama was president', 'It lists two facts.'],
          ['The Patriot Act caused the attacks of September 11', 'The order is wrong. The attacks came first.']),
      ],
      revisit:
        'Weigh causes: how many people, how long, would it have happened anyway, what else followed? Conservatism (limits: popular programs), end of the Cold War, technology, migration, September 11. Complexity: several causes, links to the Gilded Age or 1917, and the other side.',
    },
  ],
};

export default pack;
