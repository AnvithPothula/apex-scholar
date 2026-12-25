/**
 * AP Business with Personal Finance Unit 2: Marketing — study pack.
 *
 * Written against the AP Business with Personal Finance CED effective Fall
 * 2026 (topics 2.1–2.7), with the national personal finance standards the CED
 * links to this unit (Spending 12-2 to 12-5 and 12-8, Managing Risk 12-11).
 * Follows the CED's exclusion: no calculating price elasticity of demand.
 *
 * The Eight-Hour Entrepreneur (McCreary) chapters 8 and 12–14 cover the same
 * ground for founders rather than for this exam, so nothing was adapted.
 * Businesses in the examples are made up.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, body) => `\`\`\`${lang}\n${typeof body === 'string' ? body : JSON.stringify(body)}\n\`\`\``;
const steps = (spec) => fence('apex-steps', spec);

/** A question from [choice, why] pairs, the right one first (the app shuffles them). */
const ask = (question, ...options) => ({
  question,
  choices: options.map(([choice]) => choice),
  answer: 0,
  explanations: options.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
const cards = (...pairs) => ({ type: 'flashcards', cards: pairs.map(([front, back]) => ({ front, back })) });
const sort = (title, buckets, ...items) => ({
  type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-business-with-personal-finance/unit-2',
  subject: 'AP Business with Personal Finance',
  unit: 'Unit 2: Marketing',
  examWeight: '20–30% of the exam',
  intro:
    'How businesses find their customers, learn what they want and persuade them to buy: customer data and segments, why people buy, ' +
    'Cialdini\'s principles of influence, market research and charts, product development and the product life cycle, pricing, ' +
    'marketing channels, and promotion.',
  sections: [
    {
      id: '2.1.A–B',
      ced: '2.1.A–B',
      title: 'Customer Data and Target Customers',
      minutes: 7,
      summary:
        'Marketing covers everything a business does to identify customers\' needs and to promote, sell and deliver products. Marketers ' +
        'collect demographic data (who people are) and psychographic data (how they think and live), group customers into segments, ' +
        'choose target customers, and describe one in a customer profile.',
      body: String.raw`### What marketing is
**Marketing** is everything a business does to **identify customers' problems, needs and wants**, and to **promote, sell and deliver** products. Advertising is only one part of it.

### Two kinds of customer data
| Data | What it tells you | Examples |
|---|---|---|
| **Demographic** | Measurable facts about a population | Age, sex, race, ethnicity, income, location |
| **Psychographic** | How people think and behave | Interests, activities, values, lifestyle |

Customer data helps a business decide **which customers to serve**, **which products to make** and **how to market them**.

It comes from:
- **digital tools**: subscriber lists, online accounts, click tracking, tracking apps, social media monitoring
- **traditional tools**: surveys and interviews
- **other businesses** that sell customer data

### From everyone to one person
1. **Market segmentation** groups possible customers by shared demographic and psychographic characteristics. Each group is a **market segment**.
2. **Target customers** are the buyers **most likely to purchase** the product.
3. A **customer profile** is a **fictional** description of one sample target customer: their data plus their wants, needs and preferences.

${steps({
  title: 'Build a customer profile for a meal-kit business',
  steps: [
    { title: 'Segment the market', body: 'People who might buy dinner kits include college students, working parents and retired couples.' },
    { title: 'Choose the target', body: 'Working parents have the strongest need: little time to shop and cook on weekdays.' },
    { title: 'Add demographic data', body: 'Dana, 38, lives in a suburb with two children. Household income is \\$95,000.' },
    { title: 'Add psychographic data', body: 'Dana values healthy food, exercises before work and dislikes planning meals.' },
    { title: 'Add wants, needs and preferences', body: 'Dana needs dinner in under 30 minutes and wants recipes the children will eat.' },
  ],
  answer: 'The profile points to choices: fast family recipes, delivery before the work week, and ads about saving time.',
})}

### Why bother?
A profile helps a business design the product, brand, price and ads for the people most likely to buy. That is usually **more effective and less costly** than trying to appeal to everyone.`,
      blocks: [
        sort('Which kind of customer data is it?', ['Demographic', 'Psychographic'],
          ['Lives in a rural county', 0, 'Location is a measurable fact about a person.'],
          ['Cares about buying from local farms', 1, 'This is a value.'],
          ['Household income is above average', 0, 'Income can be measured directly.'],
          ['Spends weekends rock climbing', 1, 'Activities and interests are psychographic.'],
          ['Is between 25 and 34 years old', 0, 'Age is demographic.'],
          ['Prefers a simple, minimalist lifestyle', 1, 'Lifestyle describes how someone lives, not who they are on paper.']),
      ],
      precheck: ask('A gym records that a member is 42 and enjoys hiking. Which part is psychographic?',
        ['The interest in hiking', 'Interests and activities are psychographic characteristics.'],
        ['The age of 42', 'Age is demographic because it is a measurable fact about a person.'],
        ['Both parts', 'The age is demographic. Only the interest is psychographic.'],
        ['Neither part', 'Interests are one of the main kinds of psychographic data.']),
      checkpoints: [
        ask('Which is the best example of a customer profile?',
          ['"Luis, 17, plays two sports, has \\$40 a month to spend and wants shoes that last a season"', 'It describes one fictional customer with demographics, psychographics and needs.'],
          ['"People aged 15 to 19 who live in cities"', 'That is a market segment. It describes a group and leaves out wants and needs.'],
          ['"Our shoes last twice as long as other brands"', 'That is a claim about the product, not a description of a customer.'],
          ['"We had 3,200 customers last month"', 'That is a sales figure. It says nothing about who the customers are.']),
        ask('A skateboard company stops advertising on national TV and advertises only at skate parks and on skating channels. What is the most likely benefit?',
          ['It reaches likely buyers at a lower cost', 'Marketing to target customers is usually more effective and less costly than marketing to everyone.'],
          ['It reaches more people in total', 'National TV reaches more people. The new plan reaches more of the right people.'],
          ['It no longer needs customer data', 'It needs data to know where its target customers spend time.'],
          ['It turns a psychographic segment into a demographic one', 'Changing where ads appear doesn\'t change what kind of data describes a segment.']),
      ],
      revisit:
        'Demographic = measurable facts (age, income, location). Psychographic = interests, values, lifestyle. Segment the market, ' +
        'choose target customers, then write a profile of one fictional customer. Targeting costs less and works better than marketing to everyone.',
    },
    {
      id: '2.1.C–D',
      ced: '2.1.C–D',
      title: 'Customer Relationships and Customer Data Risks',
      minutes: 7,
      summary:
        'Strong customer relationships lower customer acquisition cost, because happy customers refer others, and raise lifetime value, ' +
        'because loyal customers keep buying. Collecting customer data can violate privacy and lead to fraud or identity theft, so a ' +
        'business weighs its benefits against the risks.',
      body: String.raw`### Building relationships
Businesses build relationships with **personalized service**, **rewards programs** and **chances to give feedback**, such as satisfaction surveys. Social media and the internet make all three easier.

### Two numbers to know
**Customer acquisition cost** is what it costs to win one customer. Add up the marketing, advertising and sales costs, then divide:

$$\text{acquisition cost} = \frac{\text{total costs}}{\text{customers}}$$

**Lifetime value** is the estimated amount a customer will **spend** on the business's products over time.

| Strong relationships... | Because satisfied customers... |
|---|---|
| **lower** acquisition cost | **refer** new customers, who cost nothing extra to win |
| **raise** lifetime value | are **loyal** and buy again |

Both can increase profit.

${steps({
  title: 'A salon spends \\$4,500 on marketing and gains 90 customers',
  steps: [
    { title: 'Acquisition cost', body: '\\$4,500 ÷ 90 = \\$50 for each customer.' },
    { title: 'Lifetime value', body: 'A typical customer spends \\$35 a visit, 6 times a year, for 2 years: 35 × 6 × 2 = \\$420.' },
    { title: 'Add referrals', body: 'A "bring a friend" reward brings in 60 more customers for no extra marketing cost. Now \\$4,500 ÷ 150 = \\$30.' },
  ],
  answer: 'Referrals cut the acquisition cost from \\$50 to \\$30, and each customer is still worth \\$420 in sales.',
})}

### The risks of customer data
**For customers**
- **Privacy:** searches, purchases, posts and location may be collected without people knowing, or used in ways they didn't expect.
- **Data breaches, fraud and identity theft:** these can follow when data isn't stored securely.

**For businesses**
- losing customers
- breaking their own core values
- damage to their reputation

So a business must **balance** what the data can do for it against these risks.

### Protecting yourself
Share only what a purchase needs, check an app's privacy settings, use a different strong password for each account, and watch your statements for charges you don't recognize.`,
      blocks: [{ type: 'sim', sim: 'customer-value-lab' }],
      precheck: ask('A store spends \\$2,000 on marketing and gains 40 customers. What is its customer acquisition cost?',
        ['\\$50', '\\$2,000 ÷ 40 = \\$50 per customer.'],
        ['\\$80,000', 'This multiplies the cost by the customers. Divide to get a cost for each customer.'],
        ['\\$0.02', 'This divides customers by cost. It is the other way around.'],
        ['\\$2,000', 'That is the total cost, not the cost per customer.']),
      checkpoints: [
        ask('A bookstore starts a rewards program. Next year its customers visit twice as often, but the number of new customers and the marketing budget don\'t change. What happened?',
          ['Lifetime value rose, and acquisition cost stayed the same', 'Customers spend more over time, while cost ÷ customers has the same numbers as before.'],
          ['Acquisition cost fell, and lifetime value stayed the same', 'Acquisition cost depends on marketing cost and customers gained, and neither changed.'],
          ['Both acquisition cost and lifetime value rose', 'Only lifetime value rose. Nothing changed in the cost of winning customers.'],
          ['Neither changed', 'More visits mean more spending over time, which raises lifetime value.']),
        ask('A fitness app sells its users\' location history to advertisers without telling them. Which risk to the business is most direct?',
          ['Users leave and its reputation suffers', 'Losing customers and harm to reputation are risks a business takes when it misuses data.'],
          ['Its customer acquisition cost becomes zero', 'Lost trust usually makes customers harder and more expensive to win.'],
          ['Its data stops being psychographic', 'What kind of data it is has nothing to do with whether it was sold.'],
          ['It can no longer use market segmentation', 'Segmentation is still possible. The danger is losing trust and customers.']),
      ],
      revisit:
        'Acquisition cost = marketing, advertising and sales costs ÷ customers. Lifetime value = what a customer spends over time. ' +
        'Good relationships lower the first (referrals) and raise the second (loyalty). Data risks: privacy, breaches, fraud, identity theft, lost trust.',
    },
    {
      id: '2.2.A–B',
      ced: '2.2.A–B',
      title: 'How Consumers Decide What to Buy',
      minutes: 8,
      summary:
        'Prices, features, availability and advertising influence which rival product people choose. Big purchases often follow a ' +
        'rational process; small ones are habits. Personal, psychological, social and cultural, and situational factors shape ' +
        'decisions, and laws and technology change purchasing patterns.',
      body: String.raw`### Careful or automatic?
When rival products meet the same need, the choice depends on **price**, **product features**, **availability** and **advertising**.

- A **rational process** compares alternatives step by step. People tend to use it for big purchases, such as a home. It finds a better match but **costs time**.
- **Habit or routine** covers most small purchases, such as a morning coffee.

### Four kinds of influence
| Factor | Includes | How it works |
|---|---|---|
| **Personal** | Age, sex, education, income, budget, job, lifestyle | What you need and can afford |
| **Psychological** | Values, beliefs, perceptions, past experience, motivation | Your attitude toward a product |
| **Social and cultural** | Friends, family, status, norms, media | What seems acceptable or desirable |
| **Situational** | Store design, timing, availability | Temporary conditions at the moment you buy |

### Purchasing patterns
A **purchasing pattern** is a person's usual routine for buying: **when**, **how often** and **how much**.

- **Laws** change patterns when they limit what can be bought, where or when. **Consumer protection laws** help people avoid fraud and unsafe products. When a product becomes hard to get, people look for **substitutes**.
- **Technology** changes patterns by making new products and new ways to shop possible. The internet did this in the 1990s and smartphones did it in the 2010s.

### Your own spending
Before a big purchase, check:
- your **budget**, and the price of **alternatives**
- for something you'll keep for years: **durability**, **maintenance costs** and **features**
- whether the price is **fixed or negotiable**, and how it is advertised
- whether more **searching** is worth your time. An hour spent saving \$2 usually isn't.

If a product is unsafe or a seller is dishonest, the **Federal Trade Commission** and the **Consumer Financial Protection Bureau** are two agencies that can help.

${steps({
  title: 'Which laptop costs less to own?',
  steps: [
    { title: 'Laptop A', body: '\\$480, expected to last 3 years. 480 ÷ 3 = \\$160 a year.' },
    { title: 'Laptop B', body: '\\$700, expected to last 5 years. 700 ÷ 5 = \\$140 a year.' },
    { title: 'Check the budget', body: 'B costs less for each year, but only if you can pay \\$700 now without borrowing at a high rate.' },
  ],
  answer: 'B is cheaper per year of use. A can still be the better choice if \\$700 doesn\'t fit the budget.',
})}`,
      blocks: [
        sort('What is influencing this buyer?', ['Personal', 'Psychological', 'Social and cultural', 'Situational'],
          ['Buys gum because it is right next to the register', 3, 'Store layout is a temporary condition at the moment of buying.'],
          ['Buys the sneakers everyone on the team wears', 2, 'Peers shape what seems desirable.'],
          ['Picks a smaller car because the budget is tight', 0, 'Income and budget are personal factors.'],
          ['Avoids a brand after a bad experience with it', 1, 'Learning from past experience changes attitudes.'],
          ['Pays more for recycled paper because the environment matters to them', 1, 'Values and beliefs are psychological.'],
          ['Buys a suit after starting an office job', 0, 'Occupation is a personal factor.']),
      ],
      precheck: ask('Someone spends three weeks comparing used cars but buys the same cereal every week without thinking. What explains the difference?',
        ['Big purchases often get a rational process, and small ones become habits', 'The cost of a mistake makes careful comparison worth the time for a car.'],
        ['The cereal has no rivals', 'It has many rivals. The buyer just doesn\'t compare them each week.'],
        ['Cars have no situational influences', 'They can. The key difference is how much is at stake.'],
        ['Rational decisions take no time', 'Gathering information does take time, which is why people save it for important choices.']),
      checkpoints: [
        ask('A city bans single-use plastic bags. Soon many shoppers carry reusable ones. This shows how:',
          ['A law can change purchasing patterns and lead people to substitutes', 'When a product becomes harder to get, customers find another way to meet the need.'],
          ['Technology creates new products', 'The change came from a law, not from an invention.'],
          ['Habits can\'t be changed', 'The shoppers\' routine did change.'],
          ['A budget determines every purchase', 'The shoppers changed because of the ban, not because of income.']),
        ask('A store plays slow music and dims the lights so shoppers stay longer. Which factor is it using?',
          ['Situational', 'Store design, including noise and lighting, creates temporary conditions that affect buying.'],
          ['Personal', 'Personal factors belong to the buyer, such as age and income.'],
          ['Social and cultural', 'Those come from peers, family, norms and media.'],
          ['Legal', 'No law is involved in the store\'s music or lighting.']),
      ],
      revisit:
        'Big purchases: rational process, which costs time. Small ones: habit. Factors: personal (income, age), psychological (values, ' +
        'experience), social and cultural (peers, norms), situational (store design, timing). Laws and technology change purchasing patterns.',
    },
    {
      id: '2.2.C',
      ced: '2.2.C',
      title: 'Principles of Influence',
      minutes: 7,
      summary:
        'Robert Cialdini\'s seven principles describe why people say yes: scarcity, authority, consensus, liking, reciprocity, ' +
        'consistency and unity. Marketers build sales tactics on them.',
      body: String.raw`### Cialdini's seven principles
These are psychological reasons people **comply with a request**. Marketers build sales tactics on them.

| Principle | People tend to... | Sales tactic |
|---|---|---|
| **Scarcity** | want what seems rare | "Only one left at this price" |
| **Authority** | follow experts | A dentist recommends the toothpaste |
| **Consensus** | do what most people do | "9 in 10 customers would buy again" |
| **Liking** | agree with people they like or relate to | An ad starring people like the target customer |
| **Reciprocity** | return a favor | A free sample |
| **Consistency** | act in line with their self-image | "For runners who never skip a day" |
| **Unity** | listen to their own group | Members help design the next flavor |

### Three pairs people mix up
- **Liking or unity?** Liking: "this person is **like me**." Unity: "**we belong** to the same group."
- **Consensus or authority?** Consensus counts **many ordinary people**. Authority needs an **expert**.
- **Consistency or liking?** Consistency appeals to who **you** think you are. Liking is about how you feel toward **them**.

### Judging a tactic
On the exam, name the principle, say **how** the tactic uses it, and say why it suits **these** customers.

${steps({
  title: 'Evaluate this tactic: a skincare brand offers free samples at a pharmacy',
  steps: [
    { title: 'Name the principle', body: 'Reciprocity: people feel they should give something back after receiving something of value.' },
    { title: 'Explain the link', body: 'A shopper who takes a sample may feel they ought to buy the full-size bottle.' },
    { title: 'Judge the fit', body: 'It suits customers who worry about their skin, because they can test the product before paying.' },
    { title: 'Look for a weakness', body: 'Samples cost money, and some people will take one and never buy.' },
  ],
  answer: 'The tactic is a good fit if the extra sales are worth more than the samples.',
})}

As a buyer, notice when a tactic is working on you. A countdown timer says nothing about whether you need the product.`,
      blocks: [
        sort('Which principle does each tactic use?', ['Scarcity', 'Authority', 'Consensus', 'Liking', 'Reciprocity', 'Consistency'],
          ['"Sale ends at midnight"', 0, 'A limited time makes the offer seem rare and creates urgency.'],
          ['A nutritionist with a listed degree recommends the snack', 1, 'The expert\'s credentials do the persuading.'],
          ['"Our most popular plan" is printed on the middle option', 2, 'It suggests that most people chose it.'],
          ['A salesperson chats about a hometown they share with the buyer', 3, 'Building rapport makes the buyer like the person selling.'],
          ['A bakery hands out a free cookie at the door', 4, 'A gift makes people feel they should give something back.'],
          ['"You care about the planet. Your detergent should too."', 5, 'It asks buyers to act in line with how they see themselves.']),
        cards(
          ['Scarcity', 'The rarer something seems, the more people want it. "Limited-time offer."'],
          ['Authority', 'People follow experts. A doctor endorses the product.'],
          ['Consensus', 'People follow the group norm. Show positive customer reviews.'],
          ['Liking', 'People are influenced by those they like or relate to.'],
          ['Reciprocity', 'People feel they should return a favor. Free trials, samples and gifts.'],
          ['Consistency', 'People repeat behavior that fits their self-image. Appeal to identity.'],
          ['Unity', 'People are influenced by a group they feel part of. Exclusive communities, inventing products together.']),
      ],
      precheck: ask('A website shows "4.8 stars from 12,000 buyers." Which principle is it using?',
        ['Consensus', 'It shows that many customers like the product, and people tend to follow the group.'],
        ['Authority', 'These are ordinary buyers, not experts.'],
        ['Scarcity', 'Nothing suggests the product is rare or running out.'],
        ['Reciprocity', 'The shopper hasn\'t been given anything.']),
      checkpoints: [
        ask('A coffee brand starts a members-only online group where customers vote on the next roast. Which principle is this mainly?',
          ['Unity', 'It makes customers feel part of a group and lets them create the product together.'],
          ['Authority', 'The members are customers, not experts.'],
          ['Reciprocity', 'The appeal is belonging to the group, not returning a gift.'],
          ['Scarcity', 'The group is exclusive, but the coffee isn\'t presented as running out.']),
        ask('A guitar brand wants a tactic based on consistency. Which one fits?',
          ['An ad that says "You practice every day. Play like it."', 'It appeals to the buyer\'s image of themselves as a serious player.'],
          ['A famous teacher recommends the guitar', 'An expert\'s recommendation uses authority.'],
          ['A free set of strings for visiting the shop', 'A gift uses reciprocity.'],
          ['"Only 20 made this year"', 'A small number uses scarcity.']),
      ],
      revisit:
        'Scarcity: rare. Authority: expert. Consensus: most people. Liking: people like me. Reciprocity: a gift. Consistency: my ' +
        'self-image. Unity: our group.',
    },
    {
      id: '2.3.A–C',
      ced: '2.3.A–C',
      title: 'Market Research and Testing a Hypothesis',
      minutes: 10,
      summary:
        'Market research collects quantitative and qualitative data to check that a product is desirable, feasible and viable. ' +
        'Secondary research uses existing sources; primary research collects new data to test a hypothesis. The method depends on the ' +
        'data needed, and samples must be large, representative and free of leading questions.',
      body: String.raw`### Two kinds of data
| Data | Answers | Example |
|---|---|---|
| **Quantitative** (numbers) | How many? How much? How often? | 62% would pay for delivery |
| **Qualitative** (words, images) | Why? How? | "I forget to order until it's late" |

### What a new product has to be
- **Desirable:** it creates value by solving a customer problem (problem-solution fit).
- **Feasible:** the business can make and deliver it with its resources, technology, skills and time.
- **Viable:** it could be **profitable** in the market.

Businesses research this **before** spending heavily. Businesses with **existing** products use research to follow changing needs, find new ideas and keep or grow market share.

### Secondary, then primary
- **Secondary-source research** uses information others collected: government, commercial and academic sources. It is a **cost-effective** way to learn about market size, trends, segments and rivals.
- **Primary-source research** collects **new** data. Businesses use it to test a **hypothesis**: an assumption about a customer, product or market.

### Choosing a primary method
| Method | Use it when you need... |
|---|---|
| **Survey** | a large amount of **quantitative** data that reflects a population |
| **Focus group or interview** | in-depth **qualitative** data from a few people, with follow-up questions |
| **Experiment** | to see what people **do** in a controlled setting |
| **Observation** | to see what people **do** in a natural setting |
| **A/B test** | real responses to **two alternatives** |

### Keeping the data honest
Data is **skewed** when the sample is too small, when it doesn't match the population, or when a question pushes people toward an answer.

- Biased: "How much do you love our fast service?"
- Neutral: "How would you rate the speed of our service?"

${steps({
  title: 'A cafe wonders whether to open at 6 a.m. Design the research.',
  steps: [
    { title: 'Write a hypothesis', body: 'At least 20% of commuters who pass the cafe would buy coffee there before 7 a.m.' },
    { title: 'Check secondary sources', body: 'City traffic counts show how many commuters pass, and when.' },
    { title: 'Pick a primary method', body: 'People\'s opinions may not match what they do. Open early for two weeks as an experiment and count buyers.' },
    { title: 'Check the sample', body: 'Include ordinary weeks. Two holiday weeks would skew the count.' },
    { title: 'Decide', body: 'If about 8% buy, the hypothesis isn\'t supported, so the longer hours probably aren\'t worth it.' },
  ],
  answer: 'A good answer names the hypothesis, the method, the reason for the method, and what each result would lead to.',
})}

Research lowers risk but doesn't remove it. Businesses often decide with **limited, unclear or contradictory** data.`,
      blocks: [
        { type: 'sim', sim: 'ab-test-lab' },
        sort('Which research method fits?', ['Survey', 'Interview or focus group', 'Observation', 'A/B test', 'Secondary research'],
          ['Find out what share of 5,000 subscribers would pay for a premium plan', 0, 'A large amount of quantitative data calls for a survey.'],
          ['Understand why loyal customers feel frustrated with the app', 1, 'Follow-up questions bring out detailed reasons.'],
          ['See which aisle shoppers walk down first', 2, 'Watching people in the real store shows natural behavior.'],
          ['Learn which of two email subject lines gets opened more', 3, 'An A/B test measures real responses to two alternatives.'],
          ['Estimate the size of the national pet food market', 4, 'Government and industry reports already have this.']),
      ],
      precheck: ask('A bike maker wants to know the total yearly sales of electric bikes in the country. Where should it look first?',
        ['Secondary sources, such as industry reports', 'Market size has already been measured, so using existing data is cheaper.'],
        ['Interviews with ten riders', 'Ten riders can\'t tell you the size of a national market.'],
        ['An A/B test of two bike colors', 'That compares two options. It doesn\'t measure a market.'],
        ['A focus group of its own staff', 'Staff don\'t represent the market and don\'t know its total sales.']),
      checkpoints: [
        ask('A school lunch company asks 400 students: "Don\'t you agree our new menu is healthier and tastier?" What is the main problem?',
          ['The question pushes students toward one answer', 'Neutral wording would ask students to rate the menu.'],
          ['The sample is far too small', '400 students is a reasonable sample. The wording is the problem.'],
          ['Surveys can\'t collect quantitative data', 'Collecting a lot of quantitative data is what surveys do best.'],
          ['It is secondary-source research', 'The company is collecting new data itself, so this is primary research.']),
        ask('Market research shows customers love a design and would pay enough for a profit, but the company has no way to make it. The product is:',
          ['Desirable and viable, but not feasible', 'Customers want it and it could make money, but the company lacks the ability to produce it.'],
          ['Feasible and viable, but not desirable', 'Customers love it, so it is desirable. Being unable to make it means it isn\'t feasible.'],
          ['Desirable and feasible, but not viable', 'It could be profitable, so it is viable. The missing piece is the ability to make it.'],
          ['Desirable, feasible and viable', 'A product a company can\'t make isn\'t feasible.']),
      ],
      revisit:
        'Quantitative = how many, how much; qualitative = why, how. Desirable (solves a problem), feasible (can be made), viable (can profit). ' +
        'Secondary first because it is cheaper; primary to test a hypothesis. Skewed data: small or wrong sample, leading questions.',
    },
    {
      id: '2.3.D',
      ced: '2.3.D',
      title: 'Showing Findings in Charts',
      minutes: 6,
      summary:
        'Businesses choose the chart that best shows the pattern they want to communicate: bar charts compare separate values, stacked ' +
        'bars compare totals and their parts, line graphs show trends over time, and pie charts show parts of a whole.',
      body: String.raw`### Match the chart to the message
| Chart | Best for | Example |
|---|---|---|
| **Bar** | Comparing individual values | Revenue of four rivals |
| **Stacked bar** | Comparing totals **and** their parts | Yearly sales, split by product line |
| **Line** | A trend **over time** | Number of customers each year |
| **Pie** | Parts of **one whole** | Each rival's market share |

Start with the question you want to answer. Then pick the chart that makes the answer easiest to see.

### Reading a chart on the exam
Many exam questions come with data. Do these in order:
1. **Read the title, labels and units.** "Thousands of dollars" changes every number.
2. **Describe the pattern** with numbers from the chart.
3. **Say what it means** for the business's decision.

${steps({
  title: 'A stacked bar chart shows a shop\'s sales in thousands of dollars',
  steps: [
    { title: 'Read the data', body: '2024: online 40, in store 60. 2025: online 70, in store 55.' },
    { title: 'Compare the totals', body: '2024: 40 + 60 = 100. 2025: 70 + 55 = 125. Sales grew by \\$25,000, which is 25%.' },
    { title: 'Compare the parts', body: 'Online grew by \\$30,000 (75%). In-store sales fell by \\$5,000.' },
    { title: 'Give the insight', body: 'All of the growth came from online sales, so that is where more marketing money may pay off.' },
  ],
  answer: 'The total alone hides the fall in store sales. The parts explain what is happening.',
})}

### Easy mistakes
- A **pie chart** for changes over time. A pie shows one moment.
- A **line** joining separate businesses. There is no "between" two rivals.
- An axis that **doesn't start at zero** on a bar chart, which makes small differences look huge.`,
      blocks: [{ type: 'sim', sim: 'chart-lab' }],
      precheck: ask('Which chart best shows how a business\'s number of customers changed each month for two years?',
        ['Line graph', 'Line graphs show trends over time.'],
        ['Pie chart', 'A pie shows parts of a whole at one moment.'],
        ['Stacked bar chart', 'This is for totals split into parts. There is only one quantity here.'],
        ['Customer profile', 'A profile describes a customer. It isn\'t a chart.']),
      checkpoints: [
        ask('A manager wants to show that total sales rose for three years while snack sales shrank. Which chart fits best?',
          ['Stacked bar chart with one bar per year', 'It shows each year\'s total and how each product line changed inside it.'],
          ['Pie chart of this year\'s sales', 'One pie shows a single year, so it can\'t show the change.'],
          ['Bar chart of total sales only', 'It shows that the total rose but hides the fall in snack sales.'],
          ['Line graph of total sales only', 'It shows the trend in the total but not in snacks.']),
        ask('A chart titled "Revenue (thousands of dollars)" shows a bar at 250 for March and 200 for April. What happened?',
          ['Revenue fell by \\$50,000', '250 − 200 = 50, and the units are thousands of dollars.'],
          ['Revenue fell by \\$50', 'The units are thousands of dollars, so 50 means \\$50,000.'],
          ['Revenue fell by 50%', '50 is one fifth of 250, so the fall is 20%.'],
          ['Profit fell by \\$50,000', 'The chart shows revenue. Profit also depends on costs.']),
      ],
      revisit:
        'Bar: compare values. Stacked bar: totals and parts. Line: trend over time. Pie: parts of one whole. Read the units first, ' +
        'then the pattern, then what it means for the decision.',
    },
    {
      id: '2.4.A–B',
      ced: '2.4.A–B',
      title: 'Product Development and Branding',
      minutes: 8,
      summary:
        'New products usually pass through six stages: ideation, validation, design, messaging, production and launch. An MVP tests ' +
        'product-market fit, a value proposition says who the product is for and why it is better, and branding gives it an identity.',
      body: String.raw`### Six stages
| Stage | What happens |
|---|---|
| **1. Ideation** | Generate ideas from market research, R&D and brainstorming |
| **2. Validation** | Test the idea with possible customers, often with an **MVP** |
| **3. Design** | Source materials, build **prototypes**, estimate costs, choose features and get feedback |
| **4. Messaging** | Plan the marketing: **value proposition** and **product positioning** |
| **5. Production** | Set up the process and supply chain, use the feedback, and match output to demand |
| **6. Launch** | Take orders, deliver, and market to the target segment |

- A **minimum viable product (MVP)** is a simple version used to test an idea before building the full one.
- **Product-market fit** means customer demand is **high enough to make a profit**.
- **Product positioning** shapes how customers see the product **compared with rivals**.

### Writing a value proposition
It answers three questions: **who** is it for, **what problem** does it solve, and **why is it better** than the alternatives?

${steps({
  title: 'Write a value proposition for a folding bike helmet',
  steps: [
    { title: 'Who is it for?', body: 'Commuters who use shared city bikes.' },
    { title: 'What problem does it solve?', body: 'Carrying a full-size helmet all day is awkward, so many people ride without one.' },
    { title: 'Why is it better?', body: 'It folds to the size of a book. Rival helmets don\'t fold.' },
  ],
  answer: '"For commuters who use shared bikes, our helmet folds to the size of a book, so you can ride safely without carrying a bulky helmet all day."',
})}

### Branding
**Branding** develops an identity that **sets a product apart**, **raises awareness** and **builds loyalty**.

- The brand should fit the business's **vision** and the product's **value proposition**. A service that promises quick delivery might use a name and logo that suggest speed.
- A brand can be a **name, idea, term, symbol, design** or a mix. Businesses often protect these with a **trademark**.
- **Generic products** have no brand name. Some customers care more about the **lower price** than the brand, so many businesses sell both.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Developing a reusable lunch box',
            hideYears: true,
            events: [
              { year: 1, label: 'The team brainstorms ideas after reading survey results' },
              { year: 2, label: 'Fifty people try a rough version to see whether they would buy it' },
              { year: 3, label: 'Engineers build prototypes and pick the size and colors' },
              { year: 4, label: 'Marketers write the value proposition' },
              { year: 5, label: 'A factory makes the first 10,000 boxes' },
              { year: 6, label: 'The company takes orders and ships to customers' },
            ],
          },
        },
      ],
      precheck: ask('A startup lets 100 people use a basic version of its app to see whether they want it. This is:',
        ['An MVP in the validation stage', 'A minimum viable product tests whether the idea can achieve product-market fit.'],
        ['A prototype in the ideation stage', 'Ideation is generating ideas. Here an idea is already being tested with customers.'],
        ['The launch stage', 'Launch means selling and delivering the final product.'],
        ['Branding', 'Branding creates an identity. This is a test of the product.']),
      checkpoints: [
        ask('Which statement is the strongest value proposition?',
          ['"For renters with no yard, our shelf garden grows fresh herbs indoors without soil, unlike pots that spill"', 'It names the customer, the problem and why the product beats the alternative.'],
          ['"The best garden you can buy"', 'It names no customer, no problem and no reason it is better.'],
          ['"Our shelf garden costs \\$45 and comes in three colors"', 'These are details about the product. They don\'t say who it helps or how.'],
          ['"We want to be the leading garden company"', 'That is a goal for the business, not value for a customer.']),
        ask('Why would a grocery chain sell its own unbranded oatmeal next to a famous brand?',
          ['Some customers care more about price than brand', 'Generic products appeal to customers who put cost savings first.'],
          ['Generic products build more brand loyalty', 'Loyalty comes from branding, which generics don\'t have.'],
          ['Trademarks stop stores from selling brands', 'A trademark protects a brand\'s identity. Stores can still sell the product.'],
          ['Generic products skip the production stage', 'Every product has to be produced.']),
      ],
      revisit:
        'Ideation, validation (MVP), design (prototypes), messaging (value proposition), production, launch. Product-market fit = enough ' +
        'demand to profit. Value proposition = who, what problem, why better. Branding sets a product apart; generics compete on price.',
    },
    {
      id: '2.4.C',
      ced: '2.4.C',
      title: 'The Product Life Cycle',
      minutes: 6,
      summary:
        'Products move from introduction to growth, maturity and decline as demand changes. The marketing focus changes too: raise ' +
        'awareness, then differentiate, then protect market share, then cut costs or redesign.',
      body: String.raw`### Four stages
| Stage | Sales and revenue | Marketing focus |
|---|---|---|
| **Introduction** | Low | **Raise awareness** to create first demand |
| **Growth** | Rising at an **increasing rate** | **Differentiate** from new rivals, improve quality, promote the brand |
| **Maturity** | **Flat**; the market is saturated | **Keep market share**: loyalty, lower prices, innovation |
| **Decline** | **Falling** as customers switch to rivals or substitutes | **Cut costs or redesign**; the product may be discontinued |

The cycle starts where product development ends: **launch** begins the introduction stage.

### Telling the stages apart
- **Growth or maturity?** Look at how fast sales are changing, not how high they are. Maturity has high sales that have **stopped rising**.
- **Introduction or decline?** Both can have low sales. In introduction they are **starting to rise**; in decline they are **falling**.
- **Rivals** arrive during **growth**, because they can see the product sells.

${steps({
  title: 'A game console\'s yearly sales: 2, 5, 11, 12, 12 and 9 million',
  steps: [
    { title: 'Years 1 to 3', body: 'Sales rise by 3 and then by 6 million. They are growing at an increasing rate, so this is growth after a short introduction.' },
    { title: 'Years 4 and 5', body: 'Sales go from 11 to 12 and stay there. That is maturity.' },
    { title: 'Year 6', body: 'Sales fall to 9 million. The console is entering decline.' },
    { title: 'Recommend a strategy', body: 'Redesign it, such as a smaller, cheaper model, or cut costs while a new console is developed.' },
  ],
  answer: 'Use the change from year to year to name the stage, then match the marketing focus to it.',
})}`,
      blocks: [{ type: 'sim', sim: 'life-cycle-lab' }],
      precheck: ask('A product\'s sales are high but haven\'t changed in three years, and the market is full of rivals. Which stage is it in?',
        ['Maturity', 'Sales are flat and the market is saturated.'],
        ['Growth', 'In growth, sales rise at an increasing rate.'],
        ['Decline', 'In decline, sales are falling.'],
        ['Introduction', 'In introduction, sales are low because few people know the product.']),
      checkpoints: [
        ask('A new drink launched last month and few people have heard of it. What should its marketing focus on?',
          ['Raising brand awareness', 'In the introduction stage, customers have to learn that the product exists.'],
          ['Cutting costs to stay viable', 'That fits the decline stage.'],
          ['Protecting its existing market share', 'It has almost no market share yet. That fits maturity.'],
          ['Discontinuing older versions', 'It was just launched. Discontinuing products happens in decline.']),
        ask('Sales of a wireless speaker are rising faster every year. What is most likely to happen next, and how should the company respond?',
          ['Rivals enter, so it should show how its speaker is different', 'Growth attracts competitors, so the focus moves to differentiation and quality.'],
          ['Rivals leave, so it should stop advertising', 'Rising sales attract rivals. Advertising still matters in the growth stage.'],
          ['Sales fall at once, so it should discontinue the speaker', 'Growth is followed by maturity, not by an immediate decline.'],
          ['Demand disappears, so it should launch the speaker again', 'Demand is rising quickly in the growth stage.']),
      ],
      revisit:
        'Introduction: low sales, build awareness. Growth: sales speed up, rivals enter, differentiate. Maturity: flat sales, keep share ' +
        'with loyalty, price and innovation. Decline: falling sales, cut costs or redesign.',
    },
    {
      id: '2.5.A',
      ced: '2.5.A',
      title: 'Pricing Strategies',
      minutes: 8,
      summary:
        'A price must attract customers and cover per-unit cost. Value-based pricing uses perceived worth, competitive pricing uses ' +
        'rivals\' prices, cost-based pricing adds a chosen profit to cost, and penetration pricing starts low to win market share.',
      body: String.raw`### Start with per-unit cost
$$\text{per-unit profit} = \text{price} - \text{per-unit cost}$$

If the price is **equal to or below** per-unit cost, the product isn't profitable. A low price can still win market share.

### Four strategies
| Strategy | The price is based on... | Fits... |
|---|---|---|
| **Value-based** | what the product is **worth to customers** | Unique or highly differentiated products |
| **Competitive** | **rivals' prices** (price matching) | Products with close rivals |
| **Cost-based** | per-unit cost plus a **chosen profit** | Clear costs that can be explained to customers, such as construction |
| **Penetration** | a **low starting price**, raised later | Taking price-sensitive customers from rivals quickly |

With **competitive pricing**, a business that is different enough can charge **more** than rivals. One that isn't may charge the same or **less**, giving up per-unit profit for market share.

${steps({
  title: 'A candle costs \\$9 to make. Rivals charge \\$18. Compare three prices.',
  steps: [
    { title: 'Cost-based, aiming for \\$6 profit each', body: '9 + 6 = \\$15. If 500 sell, profit is 500 × 6 = \\$3,000.' },
    { title: 'Competitive, matching rivals', body: '\\$18, so profit is \\$9 each. If 400 sell, profit is 400 × 9 = \\$3,600.' },
    { title: 'Penetration, starting low', body: '\\$8 loses \\$1 on each candle. If 900 sell, that is a \\$900 loss for now.' },
    { title: 'Match to the goal', body: 'Price matching earns the most today. The low price wins the most customers, which only pays off if they stay when the price rises.' },
  ],
  answer: 'There is no single best strategy. Tie the choice to the business\'s goal: profit now, or market share.',
})}

### Watch the wording
- "Customers believe it's worth..." points to **value-based**.
- "The store down the street charges..." points to **competitive**.
- "Materials and labor plus 20%..." points to **cost-based**.
- "For the first six months..." points to **penetration**.`,
      blocks: [
        { type: 'sim', sim: 'pricing-lab' },
        sort('Name the pricing strategy', ['Value-based', 'Competitive', 'Cost-based', 'Penetration'],
          ['A builder adds up materials and labor, then adds 15%', 2, 'The price starts from cost and adds a chosen profit.'],
          ['A streaming service charges very little for its first year to win viewers', 3, 'A low price now, raised later, is meant to grow market share.'],
          ['A gas station changes its price when the station across the road does', 1, 'It sets its price by what a rival charges.'],
          ['A designer charges a lot because clients see the work as one of a kind', 0, 'The price reflects perceived worth.']),
      ],
      precheck: ask('A mug costs \\$7 to make and sells for \\$12. What is the per-unit profit?',
        ['\\$5', '12 − 7 = 5.'],
        ['\\$19', 'This adds the price and the cost. Subtract the cost.'],
        ['\\$12', 'That is the price. The cost still has to come out.'],
        ['\\$7', 'That is the cost of making the mug.']),
      checkpoints: [
        ask('A new grocery app charges less than its own cost for six months, planning to raise prices once it has many users. This is:',
          ['Penetration pricing', 'It starts low, possibly below cost, to gain market share and raises the price later.'],
          ['Cost-based pricing', 'That sets a price above cost to earn a chosen profit.'],
          ['Value-based pricing', 'The price isn\'t based on what the app is worth to customers.'],
          ['Price matching', 'It is going lower than rivals, not matching them.']),
        ask('Shop A sells 300 bags at \\$25. Shop B sells 200 of the same bag at \\$32. Each bag costs \\$15. Which shop earns more profit?',
          ['Shop B, by \\$400', 'A earns 300 × 10 = \\$3,000. B earns 200 × 17 = \\$3,400.'],
          ['Shop A, by \\$1,100', 'A has more revenue (\\$7,500 against \\$6,400), but profit subtracts the cost.'],
          ['Shop A, because it sells more bags', 'More sales don\'t guarantee more profit. A earns only \\$10 on each bag.'],
          ['They earn the same', 'A earns \\$3,000 and B earns \\$3,400.']),
      ],
      revisit:
        'Per-unit profit = price − per-unit cost. Value-based: worth to customers. Competitive: rivals\' prices. Cost-based: cost plus ' +
        'chosen profit. Penetration: low now, higher later, to win market share.',
    },
    {
      id: '2.5.B–C',
      ced: '2.5.B–C',
      title: 'Pricing Power and the Law',
      minutes: 6,
      summary:
        'Pricing power is the ability to raise prices without risking market share. Differentiation and weak competition increase it; ' +
        'customers who respond strongly to price (elastic demand) reduce it. Collusion, price gouging and some price discrimination are illegal.',
      body: String.raw`### Who has pricing power?
**Pricing power** is the ability to **raise prices without risking market share**.

| More pricing power | Less pricing power |
|---|---|
| Few rivals | Many rivals |
| Highly **differentiated** product | Product like everyone else's |
| Customers barely respond to price (**inelastic** demand) | Customers respond strongly to price (**elastic** demand) |

### Price elasticity of demand
It measures **how much customers respond** when a price changes, and so what happens to sales and revenue. (You won't have to calculate it on this exam.)

- **Elastic (responsive):** a price increase loses so many sales that **revenue can fall**.
- **Inelastic (less responsive):** a price increase loses few sales, so **revenue can rise**.

A price **cut** isn't always a win. If sales don't rise enough to make up for the lower price, revenue and profit fall.

${steps({
  title: 'Two shops raise a price from \\$10 to \\$12',
  steps: [
    { title: 'Before', body: 'Each sells 100 units. Revenue is 100 × 10 = \\$1,000.' },
    { title: 'Shop with a common product', body: 'Sales drop to 70. Revenue is 70 × 12 = \\$840.' },
    { title: 'Shop with a unique product', body: 'Sales drop to 95. Revenue is 95 × 12 = \\$1,140.' },
  ],
  answer: 'The unique product has more pricing power: its customers stayed, so its revenue rose.',
})}

### Legal limits
| Practice | What it is | The law |
|---|---|---|
| **Collusion** | Rivals **agree** on a price, usually a high one | Illegal in the U.S. and many countries |
| **Price gouging** | Raising a price because a **crisis** increased demand | Illegal in many U.S. states and many countries |
| **Price discrimination** | Charging customer groups **different prices** for the same product | Illegal when based on race, nationality, sex or another **protected status** |

Student and senior discounts are price discrimination too, and they are common. Watching a rival's public price and matching it isn't collusion, because there is **no agreement**.`,
      blocks: [
        sort('Legal, or against the law in the U.S. or many states?', ['Usually legal', 'Collusion', 'Price gouging', 'Illegal price discrimination'],
          ['Two airlines secretly agree to charge the same high fare', 1, 'An agreement between rivals on price is collusion.'],
          ['A store triples the price of bottled water after a hurricane', 2, 'It uses a crisis to raise the price of something people need.'],
          ['A museum charges students half price', 0, 'Student discounts aren\'t based on a protected status.'],
          ['A salon charges customers more because of their nationality', 3, 'Nationality is a protected status.'],
          ['A cafe sees a rival\'s price on a sign and matches it', 0, 'There was no agreement, so this is ordinary competitive pricing.']),
      ],
      precheck: ask('Which business most likely has the most pricing power?',
        ['The only maker of a patented medical device', 'It has no close rivals and a highly differentiated product.'],
        ['One of 30 similar pizza shops downtown', 'Customers can easily switch to another shop.'],
        ['A farmer selling ordinary corn', 'Ordinary corn is the same from every farm, so buyers won\'t pay extra.'],
        ['A shop selling the same phone cases as its rivals', 'With no difference, a higher price sends customers elsewhere.']),
      checkpoints: [
        ask('A theater cuts tickets from \\$12 to \\$9, and weekly sales rise from 400 to 480. What happened to revenue?',
          ['It fell from \\$4,800 to \\$4,320', '400 × 12 = 4,800 and 480 × 9 = 4,320. Sales didn\'t rise enough to make up for the lower price.'],
          ['It rose, because more tickets were sold', 'More sales don\'t always mean more revenue. Each ticket now brings in less.'],
          ['It stayed at \\$4,800', '480 × 9 = 4,320, which is less than 4,800.'],
          ['It rose from \\$3,600 to \\$4,320', '\\$3,600 would be 400 tickets at \\$9, but the old price was \\$12.']),
        ask('Three cement companies meet and agree not to sell below a certain price. Why is this illegal?',
          ['Rivals agreeing on a price is collusion', 'An agreement keeps prices above what competition would allow.'],
          ['Businesses may never charge the same price', 'Rivals often have the same price. The agreement is what breaks the law.'],
          ['It is price discrimination', 'That is charging different customer groups different prices for the same product.'],
          ['It is price gouging', 'Gouging takes advantage of a crisis. No crisis is mentioned.']),
      ],
      revisit:
        'Pricing power: few rivals, differentiated product, inelastic (less responsive) customers. Elastic demand: a price rise can cut ' +
        'revenue. Illegal: collusion, price gouging in many states, price discrimination based on protected status.',
    },
    {
      id: '2.6',
      ced: '2.6.A–B',
      title: 'Place and Marketing Channels',
      minutes: 6,
      summary:
        'Place is where and how customers get a product, and marketing channels are the people and businesses that deliver it. Direct ' +
        'channels give more control; indirect channels use wholesalers and retailers to reach more customers.',
      body: String.raw`### Key terms
- **Place:** where and how customers get products, such as retail stores, company-owned stores, club memberships or online.
- **Marketing channel** (or **distribution channel**): all the people and businesses needed to get a **finished** product to the final customer. It is the **last stage of the supply chain**.
- **B2C** channels sell to consumers: websites, retail stores. **B2B** channels sell to businesses: industrial distributors.

### Direct or indirect?
| | Direct | Indirect |
|---|---|---|
| **How it works** | Business sells straight to customers | **Intermediaries** (wholesalers, retailers) sit between |
| **Good for** | **Control** over price and customer experience | **Reach** and partners' **expertise**, often at lower cost |
| **Drawbacks** | Can **cost more to set up**, reaches fewer people, needs sales and delivery skills | Less control, and rivals may already fill the shelves |

Some products **must** use certain channels by law. Prescription medicine has to go through a pharmacy.

### Choosing a channel
Compare **three** things for each channel:
1. **cost and possible profit**
2. the **customer experience**
3. how well it **reaches the target customers**

${steps({
  title: 'A hot sauce costs \\$3 to make. Website or grocery stores?',
  steps: [
    { title: 'Website (direct)', body: 'Sells at \\$10. Shipping and packing cost \\$4. Profit per bottle: 10 − 3 − 4 = \\$3.' },
    { title: 'Grocery stores (indirect)', body: 'Stores pay \\$5 per bottle and set the shelf price. Profit per bottle: 5 − 3 = \\$2.' },
    { title: 'Add the expected sales', body: 'Website: 800 a month, so \\$2,400. Stores: 3,000 a month, so \\$6,000.' },
    { title: 'Weigh the rest', body: 'The website gives control and customer data. Stores reach people who already shop for sauce, if there is shelf space.' },
  ],
  answer: 'Stores earn more in total even though each bottle earns less. Many businesses use both.',
})}`,
      blocks: [
        sort('Direct or indirect channel?', ['Direct', 'Indirect'],
          ['A farmer sells vegetables at a weekend stand', 0, 'The producer sells straight to the customer.'],
          ['A toy maker sells to a wholesaler, which supplies toy shops', 1, 'The wholesaler and the shops are intermediaries.'],
          ['A shoe brand sells in its own store', 0, 'A company-owned store has no intermediary.'],
          ['A cereal brand is sold in supermarkets', 1, 'The supermarket is a retailer between the maker and the customer.'],
          ['A software company sells downloads on its own website', 0, 'Customers buy directly from the maker.']),
      ],
      precheck: ask('A soap maker sells to a wholesaler, who sells to shops, who sell to customers. This channel is:',
        ['Indirect', 'The wholesaler and the shops are intermediaries.'],
        ['Direct', 'A direct channel has no intermediaries.'],
        ['B2B only', 'The final buyers are consumers, so the channel ends as B2C.'],
        ['Company-owned', 'The wholesaler and shops are separate businesses.']),
      checkpoints: [
        ask('A luxury watch brand opens its own stores and stops selling through department stores. What is the most likely reason?',
          ['More control over prices and the customer experience', 'Direct channels let a business decide how its product is priced and presented.'],
          ['Lower setup costs', 'Opening stores usually costs more than selling through retailers.'],
          ['Reaching more shoppers', 'Department stores usually reach more people. The brand gives up reach for control.'],
          ['Avoiding the need for sales staff', 'It now has to hire and train its own.']),
        ask('A two-person snack company wants to sell nationwide quickly but has no delivery experience. Which channel fits best?',
          ['A distributor that already supplies grocery chains', 'An indirect channel offers the reach and expertise the company lacks.'],
          ['Its own stores in every state', 'Building stores would be slow and expensive for two people.'],
          ['A stand at the local farmers market', 'A stand is easy to run but can\'t reach the whole country.'],
          ['An industrial parts distributor', 'That is a B2B channel for business products, not snacks.']),
      ],
      revisit:
        'Channel = everyone who gets the finished product to the customer. Direct: control, but setup cost and limited reach. Indirect: ' +
        'reach and expertise, but less control. Compare cost and profit, customer experience, and reach.',
    },
    {
      id: '2.7',
      ced: '2.7.A–B',
      title: 'Promotion and Digital Marketing',
      minutes: 8,
      summary:
        'A marketing campaign combines tools from the promotional mix: media advertising, personal selling, sales promotion, direct ' +
        'marketing and public relations. Digital tools make marketing more personal, cheaper and easier to measure.',
      body: String.raw`### The promotional mix
A **marketing campaign** is a coordinated effort to promote a product with some or all of these five tools:

| Tool | Examples | Choose it to... |
|---|---|---|
| **Media advertising** | TV, radio, newspapers, billboards | reach **many people** with the **same message** at once |
| **Personal selling** | A sales pitch or demonstration | give **detailed information** one to one |
| **Sales promotion** | Discounts, coupons | get customers to **decide faster**, or clear unsold stock |
| **Direct marketing** | Flyers, brochures | send many people a **targeted** message |
| **Public relations** | Press releases, interviews | build a **good public image**, not one sale |

A **sales pitch** is a short presentation of the product's value proposition.

### Match the tool to the decision
- **Big purchase** (a car, solar panels): buyers want detail and answers, so use **personal selling**.
- **Routine purchase** (soap, soda): a quick message is enough, so use **media advertising** or **direct marketing**.

${steps({
  title: 'Plan a campaign for a company that installs home solar panels',
  steps: [
    { title: 'Know the customer', body: 'Homeowners making a \\$15,000 decision. They will compare options carefully.' },
    { title: 'Raise awareness', body: 'Send brochures (direct marketing) to neighborhoods with sunny roofs.' },
    { title: 'Close the sale', body: 'Offer a home visit (personal selling) to answer questions and estimate savings.' },
    { title: 'Speed up the decision', body: 'Give a discount for signing this month (sales promotion).' },
  ],
  answer: 'Each tool has a different job, and all of them carry the same message.',
})}

### Digital marketing
**Digital marketing** uses websites, email, social media and mobile apps to connect with customers. In the early 21st century, businesses moved spending from traditional ads to digital tools because they offer:

- **reach:** a global audience or one small segment
- **personalization** at a **lower cost**
- **big data:** large amounts of information about how customers respond and what makes them buy

A salesperson could always learn from customers, but only a few at a time. A billboard or TV ad doesn't tell you who saw it or what they did next.`,
      blocks: [
        sort('Which tool of the promotional mix is it?', ['Media advertising', 'Personal selling', 'Sales promotion', 'Direct marketing', 'Public relations'],
          ['A billboard beside a highway', 0, 'One message reaches everyone who drives past.'],
          ['A dealer walks a farmer through how a tractor works', 1, 'It gives detailed information to one buyer.'],
          ['"Buy one, get one free this weekend"', 2, 'A short-term offer pushes customers to decide quickly.'],
          ['Flyers sent to homes near a new gym', 3, 'A targeted message goes to a chosen group.'],
          ['A press release about the company\'s river cleanup', 4, 'It builds a good image rather than selling a product.'],
          ['Coupons to clear out last season\'s coats', 2, 'Sales promotions help reduce unsold inventory.']),
      ],
      precheck: ask('A company has too many winter jackets left in March. Which tool fits best?',
        ['Sales promotion', 'Discounts and coupons encourage fast decisions and reduce unsold inventory.'],
        ['Public relations', 'That builds a public image over time. It won\'t clear stock quickly.'],
        ['Personal selling', 'Jackets don\'t need detailed one-to-one explanations.'],
        ['A press interview', 'An interview is public relations, which isn\'t aimed at a specific sale.']),
      checkpoints: [
        ask('Why might a business prefer social media ads to a TV ad?',
          ['It can target a segment and measure how people respond', 'Digital tools offer personalization, lower cost and data on responses.'],
          ['Social media ads reach only people who already bought', 'They can reach new customers all over the world.'],
          ['TV ads can\'t reach large audiences', 'Reaching many people at once is the strength of TV.'],
          ['Social media ads are a form of personal selling', 'Personal selling is one-to-one contact, such as a demonstration.']),
        ask('A software company sells a \\$50,000 system to hospitals. Which plan fits this purchase best?',
          ['Demonstrations by a trained salesperson', 'An expensive, complex purchase calls for detailed, personal interaction.'],
          ['Radio ads with a catchy song', 'Mass media suits routine purchases, not a complex system.'],
          ['Coupons in a newspaper', 'A small discount won\'t answer a hospital\'s questions.'],
          ['Billboards near shopping malls', 'Billboards reach the general public, not hospital buyers.']),
      ],
      revisit:
        'Promotional mix: media advertising (many people, one message), personal selling (detail), sales promotion (speed), direct ' +
        'marketing (targeted), public relations (image). Digital: more personal, cheaper, and it produces big data.',
    },
  ],
};

export default pack;
