/**
 * AP Business with Personal Finance Unit 4: Management and Strategy — study pack.
 *
 * Written against the AP Business with Personal Finance CED effective Fall
 * 2026 (topics 4.1–4.4) and the personal finance standards the CED links to
 * it (Earning Income 12-1 to 12-4, Managing Risk 12-5 and 12-6).
 *
 * McCreary's entrepreneurship books cover pitching and startup teams, not KPIs,
 * PACED or the strategic frameworks, so nothing was adapted. The simulations
 * (pay-lab, kpi-lab, decision-lab, forces-lab) are Apex components. Businesses
 * in the examples are made up.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => `\`\`\`apex-steps\n${JSON.stringify(spec)}\n\`\`\``;

/** A question from [choice, why] pairs, the right one first (the app shuffles them). */
const ask = (question, ...options) => ({
  question,
  choices: options.map(([choice]) => choice),
  answer: 0,
  explanations: options.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
const sort = (title, buckets, ...items) => ({
  type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});
const sim = (id) => ({ type: 'sim', sim: id, props: {} });

const pack = {
  slug: 'ap-business-with-personal-finance/unit-4',
  subject: 'AP Business with Personal Finance',
  unit: 'Unit 4: Management and Strategy',
  examWeight: '15–20% of the exam',
  intro:
    'How managers lead people, measure results and choose what to do next. You will compare pay plans, read KPIs against benchmarks, ' +
    'make a decision with the PACED model, and use Porter’s Five Forces and SWOT.',
  sections: [
    {
      id: '4.1.A–B',
      ced: '4.1.A–B',
      title: 'Management and Leadership',
      minutes: 6,
      summary:
        'Management is planning, organizing, leading and evaluating how a business uses its people, money and physical resources to meet its goals. Good leaders share a vision, build teams, settle conflicts and motivate people.',
      body: R`### What managers do
**Management** is a process with four parts:

| Part | Example at a restaurant |
|---|---|
| **Planning** | Set a goal: add lunch service by June |
| **Organizing** | Decide who works lunch, and buy equipment |
| **Leading** | Explain why lunch matters, and train the team |
| **Evaluating** | Compare lunch sales with the goal |

Managers do this with three kinds of resources: **human** (people), **financial** (money) and **physical** (buildings, equipment).

There are managers at **every level**, from executives to shift supervisors. Department managers keep their team's work in line with the business's **vision and mission**.

### Leadership skills
- Explain the **vision and mission** clearly
- Build **productive teams**
- **Negotiate** conflicts
- **Motivate** people

Why motivation matters: motivated employees are **more productive**, **more likely to stay**, and build better relationships with customers.

### Communication skills
- Express ideas **clearly**
- Communicate **persuasively**
- Listen **with empathy**
- Understand **feedback** and respond to it

Leaders talk to many **stakeholders**: employees, customers, lenders, investors and the public.

### On the exam
Don't just say "good communication." Name the **skill**, say who it's used with, and connect it to a **result** for the business.`,
      blocks: [
        sort('Which part of management is it?', ['Planning', 'Organizing', 'Leading', 'Evaluating'],
          ['Set a goal to cut delivery time to 2 days', 0, 'A goal comes first. It’s planning.'],
          ['Assign six workers to the new packing line', 1, 'This puts people where they’re needed.'],
          ['Meet with a tired team and explain how their work helps patients', 2, 'It motivates people and connects work to the mission.'],
          ['Compare this month’s delivery times with the 2-day goal', 3, 'It checks results against the goal.'],
          ['Rent a warehouse and schedule the trucks', 1, 'This arranges physical resources.']),
      ],
      precheck: ask('Which is the best description of management?',
        ['Planning, organizing, leading and evaluating the use of resources to meet goals', 'This is the full process, and it covers people, money and physical resources.'],
        ['Giving orders to employees', 'Leading is only one part, and it’s more than giving orders.'],
        ['Owning most of a company’s shares', 'That’s ownership. Many managers own nothing.'],
        ['Advertising products to customers', 'That’s marketing.']),
      checkpoints: [
        ask('Two chefs argue about the schedule. The manager hears each side and helps them agree on a plan. Which skill is this?',
          ['Negotiating a conflict', 'The manager listens and helps both sides reach an agreement.'],
          ['Setting a sales goal', 'The manager is solving a problem between people.'],
          ['Evaluating financial results', 'No financial data is involved.'],
          ['Outsourcing a task', 'No work is given to another company.']),
        ask('Why does employee motivation affect business performance?',
          ['Motivated employees are more productive and more likely to stay', 'Both effects save money and improve service.'],
          ['Motivated employees never need training', 'All employees need training for new tasks.'],
          ['Motivation removes the need for managers', 'Managers still plan, organize and evaluate.'],
          ['Motivated employees always accept lower pay', 'Motivation doesn’t mean people work for less.']),
      ],
      revisit: 'Management: plan, organize, lead, evaluate people, money and physical resources. Leaders share the vision, build teams, negotiate and motivate. Connect each skill to a result.',
    },
    {
      id: '4.1.C',
      ced: '4.1.C',
      title: 'Hiring and Training',
      minutes: 5,
      summary:
        'A business needs people with different core competencies because it has different tasks. Tasks outside its competencies may be outsourced. Employees without the right skills can cost a business customers, reputation and revenue.',
      body: R`### Why hire a variety of people?
A business has many kinds of work: making products, marketing, selling, and managing money. No one is good at all of them. So it hires people with different **core competencies**, **experiences** and **backgrounds**.

### Hire or outsource?
**Outsourcing** means paying another business to do a task.

| Hire when | Outsource when |
|---|---|
| The task is **central** to what you sell | The task is **outside** your core competencies |
| You need it every day | You need it only sometimes |

A bakery hires bakers. It outsources its tax return.

### What happens with the wrong skills
untrained staff → flawed products or poor service → lost **customers** → damaged **reputation** → less **revenue**

Use this whole chain in a written answer.

### Kinds of training
- **College** or another program after high school
- **Apprenticeship:** learn a trade while working with an expert
- **On-the-job** training
- **Online** training
- **Continuing education:** keep learning during a career

### Personal finance link
Training costs you time and money now, but it can raise what you **earn** later. Before you pay for it, compare the cost with the extra income you expect. Some employers pay part of the cost.`,
      precheck: ask('A small toy company needs a website once. Nobody there can build one. What makes the most sense?',
        ['Outsource the website to a web design business', 'It’s a one-time task outside the company’s core competencies.'],
        ['Hire a full-time web designer for ten years', 'The company needs this only once.'],
        ['Outsource toy design instead', 'Designing toys is the company’s main competency, so it should keep that.'],
        ['Ask the accountant to build it', 'An accountant has different skills. The website could be poor.']),
      checkpoints: [
        ask('A hotel stops training new front-desk staff to save money. What’s the most likely long-term effect?',
          ['Worse service, bad reviews and lower revenue', 'Customers leave when service is poor, and the brand suffers.'],
          ['Higher customer loyalty', 'Untrained staff usually make more mistakes.'],
          ['Lower costs with no other effect', 'Savings now can lead to lost customers later.'],
          ['More competencies in the business', 'Without training, staff gain fewer skills.']),
        ask('Which is an apprenticeship?',
          ['Working with an experienced electrician while learning the trade', 'The learner works and trains at the same time.'],
          ['Watching a one-hour safety video', 'This is online training.'],
          ['Paying another company to do the wiring', 'This is outsourcing.'],
          ['Hiring an electrician who already has a license', 'This person is already trained.']),
      ],
      revisit: 'Different tasks need different core competencies. Outsource work outside them. Poor skills → flawed product or service → lost customers, reputation, revenue. Training: college, apprenticeship, on the job, online, continuing education.',
    },
    {
      id: '4.1.D',
      ced: '4.1.D',
      title: 'Pay, Benefits and Keeping Good People',
      minutes: 9,
      summary:
        'Businesses pay by the hour, by salary, by commission, by the piece or by sharing profit. Benefits such as health insurance are part of compensation. Keeping a good employee usually costs less than hiring and training a new one.',
      body: R`### Types of workers
**Full-time**, **part-time**, **temporary** (for a short period) and **contract** (hired for one project).

### Five ways to pay
| Type | Paid for | Works well when |
|---|---|---|
| **Hourly wage** | Each hour | Hours change |
| **Salary** | A fixed amount each year | Work isn't measured in hours |
| **Commission** | A share of **sales** | Selling is the job |
| **Piece rate** | Each **item** made | Output is easy to count |
| **Profit sharing** | A share of **profit** | You want everyone to care about results |

**Commission or profit sharing?** Commission depends on what **one person sells**. Profit sharing depends on how the **whole business** does.

What decides the amount: education, skills and productivity, the industry, the law (**minimum wage**), and what **rivals** pay.

### Benefits are part of pay
- **Health insurance:** pays part of medical costs
- **Health savings plan:** money set aside for health costs
- **Disability insurance:** replaces part of your income if illness or injury stops you from working
- **Retirement plan** contributions
- **Educational reimbursement**
- **Paid time off**

### Keeping people
Hiring means ads, interviews, training and weeks of slow work. So **retention** usually costs less than **replacement**.

| With money | Without much money |
|---|---|
| Raises, promotions, bonuses | Autonomy, flexible hours or location, recognition, a positive culture |

${steps({
  title: 'Which job offer is better?',
  steps: [
    { title: 'Read the offers', body: 'Job A pays \\$52,000 and has no benefits. Job B pays \\$47,000. It also pays \\$6,000 for health insurance and matches \\$1,900 in a retirement plan.' },
    { title: 'Add the benefits', body: 'Job B: 47,000 + 6,000 + 1,900 = \\$54,900.' },
    { title: 'Compare', body: '54,900 − 52,000 = \\$2,900 more each year at Job B.' },
    { title: 'Check what matters to you', body: 'If you already have insurance through your family, the \\$6,000 is worth less to you. Look at flexible hours and training too.' },
  ],
  answer: 'Job B pays \\$2,900 more in total compensation, if you’d use the benefits.',
})}`,
      blocks: [
        sim('pay-lab'),
        sort('How is this person paid?', ['Hourly wage', 'Salary', 'Commission', 'Piece rate', 'Profit sharing'],
          ['A real estate agent gets 3% of each home sold', 2, 'It’s a share of this person’s sales.'],
          ['A tailor gets $6 for every shirt sewn', 3, 'It’s paid for each item.'],
          ['A manager earns $68,000 a year', 1, 'It’s a fixed yearly amount.'],
          ['A lifeguard earns $16 for each hour at the pool', 0, 'It depends on hours worked.'],
          ['All staff split 5% of what the company earns after costs', 4, 'It depends on the profit of the whole business.']),
      ],
      precheck: ask('Which pay plan puts the most risk of a slow month on the worker?',
        ['Commission only', 'No sales means no commission.'],
        ['Salary', 'A salary is the same each month, so the business carries the risk.'],
        ['Hourly wage with set hours', 'Pay depends on hours, not sales.'],
        ['Salary with health insurance', 'Both parts stay the same in a slow month.']),
      checkpoints: [
        ask('A company gives staff flexible hours and public recognition instead of a bonus. What is its goal?',
          ['To motivate and keep employees with intangible benefits', 'These cost less than cash and can still make people want to stay.'],
          ['To avoid paying the minimum wage', 'Pay must still follow the law. These are extra.'],
          ['To raise the cost of each sale', 'These benefits cost little.'],
          ['To change salaried workers into contract workers', 'Nothing about the type of worker changes.']),
        ask('Losing an employee costs a firm \\$9,000 for hiring and training. A \\$3,000 raise would keep them for another year. Which statement is best?',
          ['The raise saves \\$6,000 this year', '9,000 − 3,000 = \\$6,000. Retention costs less than replacement here.'],
          ['The raise loses \\$3,000 this year', 'This ignores the \\$9,000 the firm avoids.'],
          ['The raise saves \\$12,000 this year', 'The costs should be subtracted, not added.'],
          ['The two choices cost the same', '\\$3,000 is less than \\$9,000.']),
      ],
      revisit: 'Hourly, salary, commission (own sales), piece rate (items), profit sharing (whole business). Benefits are part of pay: add them before comparing jobs. Keeping people usually costs less than replacing them.',
    },
    {
      id: '4.2',
      ced: '4.2.A–C',
      title: 'KPIs and Benchmarks',
      minutes: 9,
      summary:
        'A key performance indicator (KPI) is a data point that shows progress toward a goal. Compare it with a benchmark, such as last year or the industry average, to know if it’s good.',
      body: R`### What makes a good KPI
A **KPI** is a data point that measures performance. It must be **measurable** and connected to a **goal**.

- Weak: "better marketing"
- Strong: "new customers each month"

A KPI should fit the business. A hotel tracks rooms filled. An online store tracks order accuracy.

### Three groups
| Finance | Marketing and sales | Operations |
|---|---|---|
| Revenue | Customer acquisition cost | Cost per unit |
| Gross and operating profit margin | Customer lifetime value | Delivery cost |
| COGS and operating expenses | Satisfaction and retention | Order accuracy |
| Cash flow | Market share | Deliveries on time |

### Formulas to know
$$\text{gross margin} = \frac{\text{revenue} - \text{COGS}}{\text{revenue}}$$

$$\text{operating margin} = \frac{\text{operating profit}}{\text{revenue}}$$

$$\text{market share} = \frac{\text{your sales}}{\text{all sales in the market}}$$

### Benchmarks
One number means little alone. Is a 12% margin good? You need a **benchmark**: a reference point to compare with.

- **Internal:** your own past data, such as last year
- **External:** an industry standard

A business can beat **last year** and still trail the **industry**. Say which one you used.

### Direction trap
For some KPIs, **lower is better**: acquisition cost, cost per unit, delivery cost.

${steps({
  title: 'Read three KPIs for a juice bar',
  steps: [
    { title: 'Read the data', body: 'Revenue: \\$80,000. COGS: \\$32,000. Operating expenses: \\$40,000. The industry averages are 65% gross margin and 8% operating margin.' },
    { title: 'Gross margin', body: '(80,000 − 32,000) ÷ 80,000 = 60%. This is below 65%.' },
    { title: 'Operating margin', body: 'Operating profit is 48,000 − 40,000 = \\$8,000. 8,000 ÷ 80,000 = 10%. This is above 8%.' },
    { title: 'Say what it means', body: 'Ingredients cost more than they do at similar shops, but the bar keeps its other expenses low.' },
    { title: 'Say what to do', body: 'Look for a cheaper fruit supplier. Leave rent and staff alone for now.' },
  ],
  answer: 'Gross margin 60% (weak), operating margin 10% (strong). Work on ingredient costs first.',
})}

In the simulation, start by comparing the shop with last year. Then change the benchmark and see what happens to the same numbers.`,
      blocks: [
        sim('kpi-lab'),
        sort('Which group does the KPI belong to?', ['Finance', 'Marketing and sales', 'Operations'],
          ['Percentage of packages that arrive on time', 2, 'Delivery is part of operations.'],
          ['Operating profit margin', 0, 'It measures financial health.'],
          ['Share of customers who buy again within a year', 1, 'This is customer retention.'],
          ['Cost to make one chair', 2, 'Cost per unit measures production.'],
          ['Marketing cost for each new customer', 1, 'This is customer acquisition cost.'],
          ['Cash flow this month', 0, 'It shows if the business can pay its bills.']),
      ],
      precheck: ask('Which is the best KPI for the goal “make customers more loyal”?',
        ['Percentage of customers who buy again within 6 months', 'It’s measurable and shows loyalty directly.'],
        ['Number of chairs in the store', 'It’s measurable, but it doesn’t show loyalty.'],
        ['Better customer feelings', 'It can’t be measured as written.'],
        ['Cost of electricity', 'It relates to expenses, not loyalty.']),
      checkpoints: [
        ask('Revenue is \\$200,000, COGS is \\$90,000 and operating expenses are \\$80,000. What is the operating profit margin?',
          ['15%', '200,000 − 90,000 − 80,000 = \\$30,000, and 30,000 ÷ 200,000 = 15%.'],
          ['55%', 'This is the gross margin: 110,000 ÷ 200,000.'],
          ['60%', 'This subtracts only operating expenses: 120,000 ÷ 200,000.'],
          ['30%', 'Operating profit is \\$30,000, but it must be divided by \\$200,000.']),
        ask('A gym’s customer acquisition cost fell from \\$60 to \\$45. The industry average is \\$38. Which statement is best?',
          ['It improved over last year but is still worse than the industry', 'Lower is better. \\$45 beats \\$60 but not \\$38.'],
          ['It’s better than the industry because 45 is greater than 38', 'For a cost, lower is better.'],
          ['It got worse because the number fell', 'A lower cost for each new customer is an improvement.'],
          ['It can’t be judged without the gym’s revenue', 'Two benchmarks are given, and that’s enough to compare.']),
      ],
      revisit: 'KPI = measurable and tied to a goal. Benchmark = last year (internal) or the industry (external). Gross margin = (revenue − COGS) ÷ revenue. Operating margin = operating profit ÷ revenue. For costs, lower is better.',
    },
    {
      id: '4.3.A',
      ced: '4.3.A',
      title: 'Strategy and Tactics',
      minutes: 5,
      summary:
        'A strategy is a plan to reach a goal. Tactics are the actions that carry it out. Businesses use data to define a strategy, check it and change it.',
      body: R`### Goal, strategy, tactic
| | Question | Example: a bike shop |
|---|---|---|
| **Goal** | What do we want? | Raise revenue 20% this year |
| **Strategy** | How will we get there? | Become the best repair shop for commuters |
| **Tactics** | What will we do? | Open at 7 a.m., offer 24-hour repairs, put ads at train stations |

To check a tactic, ask: **does it advance the strategy?** Selling toys for children might earn money, but it doesn't fit this one.

### Why have a clear strategy?
It lines up people, money and time behind one goal. Without it, each department goes its own way.

### Why do strategies differ?
Businesses have different **capabilities**, **competitors** and **industries**. A small shop can't win on price against a giant chain, so it may win on service.

### Strategy needs data
1. **Define** it with data on customers, competitors, finances and trends.
2. **Evaluate** it with KPIs.
3. **Modify** it if the KPIs miss their benchmarks.`,
      blocks: [
        sort('Goal, strategy or tactic?', ['Goal', 'Strategy', 'Tactic'],
          ['Increase profit by 10% in two years', 0, 'It says what the business wants, with a number.'],
          ['Become the low-cost leader in office supplies', 1, 'It’s the overall approach to winning.'],
          ['Send a 15% off coupon this Friday', 2, 'It’s one specific action.'],
          ['Win customers with the fastest delivery in the city', 1, 'It’s the plan. Many actions could support it.'],
          ['Buy three more delivery vans', 2, 'It’s an action that supports fast delivery.'],
          ['Reach 30% market share by 2030', 0, 'It’s a result to reach.']),
      ],
      precheck: ask('What’s the difference between a strategy and a tactic?',
        ['A strategy is the overall plan, and a tactic is an action that supports it', 'Tactics carry out the strategy.'],
        ['A tactic is the overall plan, and a strategy is one action', 'This is reversed.'],
        ['A strategy is for people, and a tactic is for money', 'Both can involve people and money.'],
        ['They mean the same thing', 'A strategy guides which tactics to choose.']),
      checkpoints: [
        ask('A hotel’s strategy is to be the quietest place to stay near the airport. Which tactic fits best?',
          ['Install windows that block noise', 'It directly supports the plan to be quiet.'],
          ['Add a nightclub on the first floor', 'This would make the hotel louder.'],
          ['Set a goal of 90% of rooms filled', 'This is a goal, not a tactic.'],
          ['Cut the price to the lowest in the city', 'This fits a low-cost strategy, not this one.']),
        ask('Six months into a new strategy, customer retention is below its benchmark. What should managers do first?',
          ['Use data to find out why, and then adjust the strategy or tactics', 'Businesses evaluate a strategy with KPIs and modify it.'],
          ['Stop tracking retention', 'This hides the problem.'],
          ['Keep everything the same, because strategies never change', 'Strategies are changed when data shows a problem.'],
          ['Change the benchmark so that the KPI looks good', 'The result for customers would stay the same.']),
      ],
      revisit: 'Goal = what. Strategy = how. Tactic = an action that supports the strategy. Data defines, checks and changes a strategy. Different capabilities, rivals and industries → different strategies.',
    },
    {
      id: '4.3.B',
      ced: '4.3.B',
      title: 'Making a Decision with PACED',
      minutes: 9,
      summary:
        'PACED is a careful way to decide: define the Problem, list Alternatives, set Criteria, Evaluate each option, Decide. Criteria include costs and benefits you can count and ones you can’t.',
      body: R`### The five steps
| Letter | Step |
|---|---|
| **P** | Define the **problem** |
| **A** | List the **alternatives** |
| **C** | Choose the **criteria** |
| **E** | **Evaluate** each alternative against the criteria |
| **D** | **Decide** |

Order matters. Choose the criteria **before** you evaluate. Otherwise it's easy to pick a favorite and then find reasons for it.

### Kinds of criteria
| Type | Question |
|---|---|
| **Financial** | Which has the best return on investment? |
| **Market** | Does it make us more competitive? |
| **Operational** | Does it add risk to the supply chain? |
| **Organizational** | How does it affect employees? |

Some costs and benefits are **quantifiable**: you can put a number on sales or production cost. Others are **intangible**: reputation, mission and values. Use both.

### Return on investment
$$\text{ROI} = \frac{\text{additional profit}}{\text{cost of the investment}}$$

${steps({
  title: 'Which investment has the better ROI?',
  steps: [
    { title: 'Read the options', body: 'A new oven costs \\$20,000 and adds \\$5,000 of profit. A delivery bike costs \\$4,000 and adds \\$1,600 of profit.' },
    { title: 'ROI of the oven', body: '5,000 ÷ 20,000 = 0.25 = 25%' },
    { title: 'ROI of the bike', body: '1,600 ÷ 4,000 = 0.40 = 40%' },
    { title: 'Read the result with care', body: 'The bike has the better ROI. The oven adds more total profit. State which one matters for the goal.' },
  ],
  answer: 'The bike: 40% compared with 25%',
})}

### Real decisions aren't perfect
Criteria can **conflict**: the cheapest option may be the riskiest. Data can be **missing**. So managers set priorities. A good answer says **which criterion mattered most, and why**.

In the simulation, find settings that make each of the three options win.`,
      blocks: [sim('decision-lab')],
      precheck: ask('In the PACED model, what comes right after listing the alternatives?',
        ['Choosing the criteria', 'C comes after A. You decide how to judge before you judge.'],
        ['Making the decision', 'D is the last step.'],
        ['Defining the problem', 'P is the first step.'],
        ['Evaluating each alternative', 'E comes after the criteria are set.']),
      checkpoints: [
        ask('A \\$50,000 machine adds \\$15,000 of profit. What is the ROI?',
          ['30%', '15,000 ÷ 50,000 = 0.30.'],
          ['333%', 'This divides the cost by the profit.'],
          ['\\$35,000', 'This subtracts. ROI is a ratio.'],
          ['65%', 'This divides the sum, 65,000, by 100,000. Divide the profit by the cost.']),
        ask('A clothing company must choose a factory. Which criterion is intangible?',
          ['How the choice affects the brand’s reputation', 'It matters, but it’s hard to put a number on it.'],
          ['Cost of each shirt', 'This is a number, so it’s quantifiable.'],
          ['Expected change in sales', 'This can be estimated in dollars.'],
          ['Shipping cost', 'This can be measured.']),
      ],
      revisit: 'PACED: Problem, Alternatives, Criteria, Evaluate, Decide. Set criteria before evaluating. Use quantifiable and intangible criteria. ROI = additional profit ÷ cost. Say which criterion mattered most.',
    },
    {
      id: '4.4.A–B',
      ced: '4.4.A–B',
      title: 'Porter’s Five Forces',
      minutes: 9,
      summary:
        'The five forces are rivalry, new entrants, substitutes, customer power and supplier power. Strong forces hold profits down and make a market less attractive.',
      body: R`### The five forces
| Force | Strong when |
|---|---|
| **Competitive rivalry** | Many rivals sell similar products |
| **Threat of new entrants** | **Barriers to entry are low** |
| **Threat of substitutes** | Customers can meet the need another way |
| **Customer power** | Few, large customers who can switch easily |
| **Supplier power** | Few suppliers, and it's expensive to change |

**Rivalry** is usually the strongest force.

### How to judge a market
- Strong forces → low profits → **less attractive**
- Weak forces → higher profits → **more attractive**

"Strong" is bad news for a business in that market. Students often reverse this.

### Three pairs that get mixed up
**Rival or substitute?** A rival sells the **same kind** of product. A substitute meets the **same need** in a different way. For an airline, another airline is a rival. A train or a video call is a substitute.

**Barriers and entrants go opposite ways.** **High** barriers mean a **weak** threat of new entrants.

**Switching costs** are the money, time and trouble of changing brands. **High** switching costs make **customers weak**. When it's costly to change **suppliers**, suppliers are **strong**.

### Writing it up
For each force: **rating** + **evidence** + **effect on profit**.

"Supplier power is strong because only one company makes the battery, so it can raise its price and lower our profit."

### When is it used?
Before entering a new market, or before choosing a pricing strategy.`,
      blocks: [
        sim('forces-lab'),
        sort('Which force is it?', ['Rivalry', 'New entrants', 'Substitutes', 'Customer power', 'Supplier power'],
          ['Only one farm grows the special pepper a sauce company needs', 4, 'One supplier can raise its price.'],
          ['Anyone with a phone can start a photography business', 1, 'Low barriers make it easy to enter.'],
          ['Five gyms on one street keep cutting their prices', 0, 'These are direct competitors.'],
          ['Commuters start riding e-scooters instead of taking taxis', 2, 'Scooters meet the same need in a different way.'],
          ['One store chain buys 70% of a toy maker’s products', 3, 'The toy maker can’t afford to lose this buyer.']),
      ],
      precheck: ask('In Porter’s model, what do strong forces mean for a business in that market?',
        ['Lower possible profit', 'Rivals, buyers or suppliers can push prices down or costs up.'],
        ['Higher possible profit', 'Weak forces allow higher profit.'],
        ['No competition', 'Strong forces mean more competition.'],
        ['The government controls prices', 'The model describes market forces, not government control.']),
      checkpoints: [
        ask('A new drug needs ten years of testing and a government license. What does this say about the threat of new entrants?',
          ['It’s weak, because barriers to entry are high', 'Time, cost and licenses keep new businesses out.'],
          ['It’s strong, because barriers to entry are high', 'High barriers make entry harder, so the threat is weak.'],
          ['It’s strong, because the drug is popular', 'Popularity attracts entrants, but the barriers still stop them.'],
          ['It has no effect on new entrants', 'Barriers to entry are exactly what decides this force.']),
        ask('A software company’s customers would need months to move their data to a rival. How does this affect customer power?',
          ['It weakens it, because switching costs are high', 'Customers can’t easily leave, so they have less power to demand lower prices.'],
          ['It strengthens it, because customers have more data', 'The amount of data makes leaving harder.'],
          ['It strengthens supplier power', 'These are customers. Supplier power is about the company’s own suppliers.'],
          ['It raises the threat of substitutes', 'High switching costs make changing to anything else harder.']),
      ],
      revisit: 'Rivalry, new entrants, substitutes, customer power, supplier power. Strong forces → less profit → unattractive. High barriers → weak threat of entry. High switching costs → weak customers. Write rating + evidence + effect.',
    },
    {
      id: '4.4.C–D',
      ced: '4.4.C–D',
      title: 'SWOT Analysis',
      minutes: 7,
      summary:
        'SWOT lists strengths and weaknesses, which are internal, and opportunities and threats, which are external. The result should lead to a decision.',
      body: R`### Four boxes, two questions
| | Helps | Hurts |
|---|---|---|
| **Internal** (you control it) | **Strengths** | **Weaknesses** |
| **External** (you don't) | **Opportunities** | **Threats** |

### Examples
**Strengths:** well-known brand, patents, skilled staff, plenty of cash

**Weaknesses:** product flaws, old technology, poor service, little money

**Opportunities:** a growing market, a rival closing, new technology, helpful changes in the law

**Threats:** rising input costs, natural disasters, stricter laws, **disruptive innovation** that changes how customers meet a need

### The trap: internal or external?
Ask: **"Would this still be true if our business didn't exist?"**

- Yes → external: opportunity or threat
- No → internal: strength or weakness

"We could open a store in Dallas" isn't an opportunity. It's a possible **decision**. The opportunity is that Dallas is **growing**.

### Strength compared with what?
A 4% return rate is a strength if rivals have 9%. Compare with **rivals**, **industry benchmarks** or **your past**.

### How the tools fit together
**PESTEL** and **Five Forces** describe the outside world, so they help fill in the **O** and the **T**.

${steps({
  title: 'Turn a SWOT into a decision',
  steps: [
    { title: 'Read the case', body: 'A local coffee roaster has loyal customers but an old website. More people are buying coffee online. The price of coffee beans is rising.' },
    { title: 'Sort the facts', body: 'Strength: loyal customers. Weakness: old website. Opportunity: online buying is growing. Threat: bean prices are rising.' },
    { title: 'Connect two boxes', body: 'The weakness blocks the opportunity. Fixing the website would let the roaster sell online.' },
    { title: 'Use a strength', body: 'Loyal customers could buy a monthly subscription. Steady orders also help the roaster plan for higher bean prices.' },
    { title: 'Recommend', body: 'Build a new website with subscriptions.' },
  ],
  answer: 'Build on strengths, fix weaknesses, use opportunities and prepare for threats.',
})}`,
      blocks: [
        sort('A bookstore writes its SWOT', ['Strength', 'Weakness', 'Opportunity', 'Threat'],
          ['Staff know books very well', 0, 'It’s internal and helps.'],
          ['The checkout system breaks every week', 1, 'It’s internal and hurts.'],
          ['A university will open two blocks away', 2, 'It’s external and could bring customers.'],
          ['Paper costs are rising, so books cost more', 3, 'It’s external and raises costs.'],
          ['More people listen to audiobooks on their phones', 3, 'It changes how people meet the same need.'],
          ['The only other bookstore in town is closing', 2, 'Less competition is an external change that helps.'],
          ['The store has only one month of cash', 1, 'Limited funds are an internal problem.']),
      ],
      precheck: ask('Which two parts of SWOT are external?',
        ['Opportunities and threats', 'They come from outside the business.'],
        ['Strengths and weaknesses', 'These are internal.'],
        ['Strengths and opportunities', 'These both help, but strengths are internal.'],
        ['Weaknesses and threats', 'These both hurt, but weaknesses are internal.']),
      checkpoints: [
        ask('A phone maker’s SWOT lists “we could sell in Brazil” as an opportunity. What’s the best correction?',
          ['Write “the number of phone buyers in Brazil is growing”', 'An opportunity is an external fact. Selling there is a decision based on it.'],
          ['Move it to strengths', 'A strength is something the business already has.'],
          ['Move it to threats', 'Selling in Brazil isn’t something that hurts the business.'],
          ['Leave it, because all plans are opportunities', 'Plans come after the analysis.']),
        ask('A bus company has old buses. A new law will ban old engines in two years. Which pair is correct?',
          ['Old buses are a weakness, and the law is a threat', 'The buses are internal. The law comes from outside.'],
          ['Old buses are a threat, and the law is a weakness', 'This reverses internal and external.'],
          ['Both are weaknesses', 'The company doesn’t control the law.'],
          ['Old buses are a strength, and the law is an opportunity', 'Both hurt this company as things stand.']),
      ],
      revisit: 'Internal: strengths, weaknesses. External: opportunities, threats. Test: would it be true if our business didn’t exist? Compare with rivals or benchmarks. Finish with a decision that connects the boxes.',
    },
  ],
};

export default pack;
