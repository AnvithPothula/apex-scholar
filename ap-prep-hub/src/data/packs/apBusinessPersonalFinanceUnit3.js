/**
 * AP Business with Personal Finance Unit 3: Personal Saving and Borrowing
 * (Part 1) and Business Finance and Accounting (Part 2) — study pack.
 *
 * Written against the AP Business with Personal Finance CED effective Fall
 * 2026 (topics 3.1–3.9) and the national personal finance standards the CED
 * links to them. Follows the 3.6 exclusions: no net sales adjustments, no
 * breakdown of COGS, and nothing below the bottom line.
 *
 * McCreary's Personal Finance chapters 2, 4, 5 and 8 cover saving and credit
 * at a general level (FICO weights, named banks, app features) that this exam
 * doesn't ask for, so nothing was adapted. The six simulations are Apex
 * components. Businesses and households in the examples are made up.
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
const sort = (title, buckets, ...items) => ({
  type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-business-with-personal-finance/unit-3',
  subject: 'AP Business with Personal Finance',
  unit: 'Unit 3: Personal Saving and Borrowing; Business Finance and Accounting',
  examWeight: '25–35% of the exam (Parts 1 and 2 together)',
  intro:
    'How people and businesses manage money. Part 1 covers saving, borrowing, credit and debt. Part 2 covers business costs, raising ' +
    'capital, break-even, the income statement, the balance sheet, the cash flow statement, and ethics in financial reporting.',
  sections: [
    {
      id: '3.1.A',
      ced: '3.1.A',
      title: 'Why People Save and What Gets in the Way',
      minutes: 6,
      summary:
        'People save for large purchases, emergencies and retirement. Savings are a personal asset that may earn interest. Uneven ' +
        'income, high expenses and psychological pulls such as instant gratification make saving hard; automated plans and tax-advantaged accounts help.',
      body: String.raw`### Where income comes from
Most people **earn income** by working for an organization. Other sources include self-employment, rental property, government programs, investments and retirement accounts.

### Why save?
- **Large purchases:** a car, a home, college
- **Emergencies:** losing a job, getting sick
- **Retirement:** income after you stop working. People often combine Social Security, employer plans and their own savings.

Savings are a **personal asset**, and they may earn **interest**. How much depends on the **interest rate**, the **amount saved**, the **type of account** and **conditions in the economy**.

### What gets in the way
| Barrier | Example |
|---|---|
| **Inconsistent income** | Hours change every week |
| **Expenses above income** | Rent and food use up the paycheck |
| **Instant gratification** | A new phone now feels better than a car next year |
| **Lifestyle inflation** | A raise leads to a bigger apartment |
| **Impulse buying** | Unplanned purchases at the checkout |

The last three are **psychological**.

### What helps
- **Automated savings plans** move a set amount to savings **every pay period**, before you can spend it.
- **Retirement savings plans** let people **save on taxes** while saving for retirement. Some employers match part of what workers put in.
- **Health savings accounts** also save on taxes, for money set aside for **health expenses**.

${steps({
  title: 'Build an emergency fund',
  steps: [
    { title: 'Set a goal', body: 'Necessary expenses are \\$1,900 a month. A fund for 3 months needs 3 × 1,900 = \\$5,700.' },
    { title: 'Choose an amount', body: 'Take-home pay leaves \\$300 a month after expenses. Save \\$190 of it.' },
    { title: 'Find the time', body: '5,700 ÷ 190 = 30 months.' },
    { title: 'Deal with a barrier', body: 'Impulse buying is the main problem, so set up an automatic transfer on payday.' },
  ],
  answer: 'A strong savings plan has a goal, an amount, a timeline and a way around the main barrier.',
})}`,
      blocks: [
        sort('Which barrier to saving is it?', ['Inconsistent income', 'Instant gratification', 'Lifestyle inflation', 'Impulse buying'],
          ['A landscaper earns little in the winter months', 0, 'Income changes with the season.'],
          ['After a promotion, someone moves to a more expensive apartment', 2, 'Spending rose along with income.'],
          ['Someone takes a trip now instead of saving for a home', 1, 'The reward today wins over a larger one later.'],
          ['Someone adds candy and a magazine while waiting to pay', 3, 'The purchase wasn\'t planned.']),
      ],
      precheck: ask('Why does an automated savings plan help people save?',
        ['The money is moved before they have a chance to spend it', 'It takes away the temptation to spend first and save what is left.'],
        ['It raises the interest rate on the account', 'The rate depends on the account, not on how deposits are made.'],
        ['It removes the need for a budget', 'You still have to know how much you can afford to save.'],
        ['It guarantees that income never changes', 'It has no effect on income.']),
      checkpoints: [
        ask('Rae gets a 10% raise, leases a nicer car and still saves nothing. Which barrier is this?',
          ['Lifestyle inflation', 'Spending rose with income, so there is still nothing left to save.'],
          ['Inconsistent income', 'Rae\'s income went up and stayed up. It isn\'t irregular.'],
          ['Inflation', 'Inflation is a rise in prices across the economy, not in one person\'s lifestyle.'],
          ['A tax incentive', 'Tax incentives encourage saving.']),
        ask('A family needs \\$7,200 for an emergency fund and can save \\$240 a month. How long will it take, ignoring interest?',
          ['30 months', '7,200 ÷ 240 = 30.'],
          ['3 months', 'Three months might be how long the fund lasts, not how long it takes to build.'],
          ['24 months', '24 × 240 = \\$5,760, which is short of the goal.'],
          ['36 months', '36 × 240 = \\$8,640, which is more than needed.']),
      ],
      revisit:
        'Save for large purchases, emergencies, retirement. Barriers: uneven income, high expenses, instant gratification, lifestyle ' +
        'inflation, impulse buying. Help: automated plans, retirement plans and health savings accounts (tax savings).',
    },
    {
      id: '3.1.B–C',
      ced: '3.1.B–C',
      title: 'Choosing Where to Keep Savings',
      minutes: 9,
      summary:
        'Inflation reduces what savings can buy, and tax policy and bank regulation affect the incentive to save. Savings accounts, ' +
        'money market accounts and CDs trade off interest, fees, minimum deposits and access. Deposits at insured institutions are ' +
        'federally protected; most payment apps and crypto accounts are not.',
      body: String.raw`### PESTEL factors and saving
- **Economic:** in a **weak** economy people lose income. In a **strong** one the cost of living can rise. Both leave less to save.
- **Inflation:** a rise in prices. It **erodes the purchasing power** of savings, which can discourage saving.
- **Political:** tax policy can reward saving, such as not taxing income put into certain retirement, health or childcare accounts.
- **Legal:** government agencies **regulate banks and credit unions** to protect consumers.

### Is your money growing or shrinking?
Compare the **interest rate** with **inflation**.
- Interest above inflation: savings gain purchasing power.
- Interest below inflation: the balance rises, but it buys **less**.

### Where to keep money
| Account | Good for | Trade-off |
|---|---|---|
| **Checking** | Daily spending, debit cards | Little or no interest; possible fees |
| **Savings** | Emergencies, short goals | Modest interest |
| **Money market** | Larger balances you may need | Often a higher minimum deposit and fees |
| **Certificate of deposit (CD)** | Money you won't need for a while | Highest rate, but locked in for a **set time** |

All four are **federally insured** at insured banks and credit unions, up to a limit (\$250,000 as of 2024). If the bank fails, you keep your deposit up to that amount.

**Payment apps** and **cryptocurrency accounts** are different. Unless an insured institution offers them, they **aren't federally insured** and typically pay **no interest**. Crypto can also lose value.

### Evaluating a savings plan
Match the account to the **goal**, the **time frame** and the **amount**. Then compare interest, fees, minimum deposit, risk, location and convenience.

${steps({
  title: 'Recommend a plan: \\$5,000 saved, a car needed in 2 years, no emergency fund',
  steps: [
    { title: 'Separate the goals', body: 'An emergency could happen tomorrow. The car is 2 years away.' },
    { title: 'Emergency money', body: 'Keep \\$2,000 in a savings account at 2%. It earns about \\$40 a year and can be withdrawn at any time.' },
    { title: 'Car money', body: 'Put \\$3,000 in a 2-year CD at 4%. It earns about \\$120 in the first year.' },
    { title: 'Name the trade-off', body: 'Taking money out of the CD early usually costs a penalty, so the emergency fund has to stay separate.' },
  ],
  answer: 'Recommend both accounts, and tie each one to a goal and a time frame.',
})}`,
      blocks: [
        { type: 'sim', sim: 'savings-lab' },
        sort('Which account fits best?', ['Checking', 'Savings', 'Certificate of deposit', 'Not federally insured'],
          ['Money for rent and groceries this week', 0, 'Checking accounts are built for frequent payments.'],
          ['An emergency fund you may need any day', 1, 'It earns some interest and you can take it out when you need it.'],
          ['$4,000 for tuition due in exactly two years', 2, 'You know when you need it, so locking it in for a higher rate makes sense.'],
          ['A cryptocurrency account someone hopes will rise in value', 3, 'It has no deposit insurance and can lose value.']),
      ],
      precheck: ask('A savings account pays 2% while prices rise 5% a year. After one year, the money in the account:',
        ['Has a higher balance but buys less', 'The balance grows 2%, but things cost 5% more.'],
        ['Has a higher balance and buys more', 'That would need interest above inflation.'],
        ['Has a lower balance', 'Inflation doesn\'t take dollars out of the account. It reduces what they buy.'],
        ['Buys exactly the same amount', 'That would need interest equal to inflation.']),
      checkpoints: [
        ask('Which is a reason to choose a savings account over a CD that pays more?',
          ['You may need the money at any time', 'A CD restricts withdrawals for a set period.'],
          ['Only savings accounts are federally insured', 'CDs at insured institutions are covered too.'],
          ['CDs lose value when a company does badly', 'That describes stock. A CD pays a set rate.'],
          ['CDs usually charge higher monthly fees', 'CDs typically have no monthly fee.']),
        ask('Congress lets workers avoid income tax on money they put into retirement accounts. Which PESTEL factor is this, and what is its effect?',
          ['Political; it encourages saving', 'Government tax policy makes saving more rewarding.'],
          ['Economic; it causes inflation', 'This is a tax policy, not a change in prices.'],
          ['Legal; it insures bank deposits', 'Deposit insurance is a separate protection.'],
          ['Social; it discourages saving', 'Lower taxes reward saving, and the policy comes from government.']),
      ],
      revisit:
        'Interest below inflation = less purchasing power. Checking: spending. Savings: access. Money market: larger minimum. CD: higher ' +
        'rate, locked in. Insured up to a limit (\\$250,000 as of 2024); payment apps and crypto usually aren\'t.',
    },
    {
      id: '3.2.A–B',
      ced: '3.2.A–B',
      title: 'Borrowing and Creditworthiness',
      minutes: 8,
      summary:
        'People borrow to buy things that cost more than their income and savings, for emergencies, or for convenience. Secured loans ' +
        'cost less than unsecured ones. Lenders judge the risk of default from income, savings, debt and credit reports, and charge ' +
        'riskier borrowers more.',
      body: String.raw`### Why people borrow
- to buy something that costs more than their **income and savings**, such as a car, a home or college
- to handle an **emergency**
- to **keep their savings**, or for **convenience**

A loan is a **personal liability** (a debt). It must be repaid **with interest**.

### Secured or unsecured?
| | Secured loan | Unsecured loan |
|---|---|---|
| **Backed by** | **Collateral** the lender can take, such as the car or house | Only your promise to pay |
| **Interest rate** | Usually **lower** | Usually **higher** |
| **Examples** | Mortgage, car loan | Most credit cards, personal loans |

### Who lends?
**Banks and credit unions** lend out the money that savers deposit. Credit card companies, stores and mortgage lenders lend too.

**Alternative financial services**, such as payday loans, check-cashing services and instant tax refunds, are easy to get but **often very expensive**.

**Consumer protection laws** make lenders state credit terms clearly. They also limit debt collection tactics and ban discriminatory lending.

### How lenders judge you
The risk to a lender is **default**: the borrower doesn't repay. Lenders prefer borrowers with **low debt**, **high income and savings**, and a record of **paying on time**.

- **Credit bureaus** collect information each time you deal with a financial institution and put it in a **credit report**.
- A **credit score** is a number that sums up your past use of credit.
- Lenders, landlords, insurance companies, government agencies and possible employers may see the report.

Riskier borrowers pay **higher interest rates**.

${steps({
  title: 'What does a payday loan really cost?',
  steps: [
    { title: 'The offer', body: 'Borrow \\$300 for two weeks. The fee is \\$45.' },
    { title: 'Rate for two weeks', body: '45 ÷ 300 = 15%.' },
    { title: 'Rate for a year', body: 'A year has 26 two-week periods: 15% × 26 = 390%.' },
    { title: 'Compare', body: 'A credit card at 24% a year would charge about \\$3 for the same two weeks.' },
  ],
  answer: 'The annual percentage rate (APR) puts loans on the same scale. Always compare APRs, not fees.',
})}`,
      blocks: [
        sort('What does this do to someone\'s creditworthiness?', ['Improves it', 'Hurts it'],
          ['Paying every bill on time for five years', 0, 'A history of repaying on time lowers the risk of default.'],
          ['Using almost all of the limit on three credit cards', 1, 'High existing debt makes new payments harder to keep up with.'],
          ['Paying off a car loan', 0, 'It shows repayment and lowers existing debt.'],
          ['Missing two loan payments', 1, 'Late payments suggest a higher risk of default.'],
          ['Building up a large savings account', 0, 'Savings can cover payments if income falls.'],
          ['Losing a steady job', 1, 'Lower income makes repayment less certain.']),
      ],
      precheck: ask('Why does a car loan usually have a lower interest rate than a credit card?',
        ['The lender can take the car if the borrower defaults', 'Collateral lowers the lender\'s risk.'],
        ['Car loans are always for smaller amounts', 'Car loans are usually larger than card balances.'],
        ['Credit cards don\'t have to be repaid', 'All borrowed money has to be repaid with interest.'],
        ['Car loans are insured by the federal government', 'Federal insurance covers deposits, not car loans.']),
      checkpoints: [
        ask('Two people apply for the same loan. Ana has no debt and always pays on time. Ben missed several payments last year. What will most likely happen?',
          ['Ben is offered a higher rate or turned down', 'Lenders charge more, or refuse, when the risk of default is higher.'],
          ['Both get the same rate, because laws require it', 'Laws ban discrimination, but lenders may set rates by credit history.'],
          ['Ana pays more, because she has little debt', 'Low debt makes Ana less risky, so Ana should pay less.'],
          ['Ben gets a lower rate to help him catch up', 'Lenders set rates by risk, and Ben\'s risk is higher.']),
        ask('A \\$200 payday loan has a \\$30 fee and is due in two weeks. What is its rate for a full year (26 periods)?',
          ['390%', '30 ÷ 200 = 15% for two weeks, and 15% × 26 = 390%.'],
          ['15%', 'That is the rate for only two weeks.'],
          ['30%', 'This reads the \\$30 fee as a percentage.'],
          ['180%', 'This multiplies 15% by 12, but there are 26 two-week periods in a year.']),
      ],
      revisit:
        'Secured loans have collateral and lower rates. Lenders fear default, so they check income, savings, debt and credit reports. ' +
        'Riskier borrowers pay more. Compare loans by APR; payday loans are easy to get and very expensive.',
    },
    {
      id: '3.2.C',
      ced: '3.2.C',
      title: 'Managing Debt',
      minutes: 7,
      summary:
        'Debt payments reduce money for saving and other expenses. Borrowers can manage debt by keeping a high credit score, seeking ' +
        'better terms, making down payments, and paying off high-interest loans first. Debt assistance and bankruptcy are options when debt can\'t be managed.',
      body: String.raw`### Why too much debt hurts
Payments leave less income for **saving** and **other expenses**. A **larger debt** or a **higher rate** means a higher monthly payment.

People fall behind when they **lose income** or when payments are more than they can **afford**.

### Strategies
1. **Pay high-interest debt first**, such as credit cards, as fast as you can.
2. **Raise your credit score:** pay on time, pay down debt, use credit cards less.
3. **Get better terms:** compare rates and fees from several lenders.
4. **Make a down payment.** Paying part of the price from savings means borrowing **less**.

### When debt is unmanageable
Lenders may seize property. **Debt management assistance** can help. **Bankruptcy** is a legal process that eliminates some debts and sets up a repayment plan for others.

### The personal finance free-response question
It describes a household and asks for a **recommendation**. Use **their numbers**, state the choice, explain why it helps them reach their goal, and name a trade-off.

${steps({
  title: 'Jo has \\$200 extra a month and two debts. Where should it go?',
  steps: [
    { title: 'Find the interest on each', body: 'Credit card: \\$2,000 at 24%. That is 2,000 × 0.24 ÷ 12 = \\$40 a month. Car loan: \\$8,000 at 6%, or 8,000 × 0.06 ÷ 12 = \\$40 a month.' },
    { title: 'Compare what \\$200 saves', body: 'On the card, each month of interest falls by 200 × 0.24 ÷ 12 = \\$4. On the car loan, by 200 × 0.06 ÷ 12 = \\$1.' },
    { title: 'Recommend', body: 'Jo should pay the minimum on the car loan and put the extra \\$200 toward the credit card.' },
    { title: 'Name a trade-off', body: 'Jo won\'t be adding to savings, so an emergency could mean borrowing again. A small emergency fund first may be wise.' },
  ],
  answer: 'The debts cost the same today, but each dollar paid on the 24% card saves four times as much interest.',
})}`,
      blocks: [{ type: 'sim', sim: 'debt-lab' }],
      precheck: ask('Someone has a 22% credit card, a 7% car loan and a 4% student loan. Where should extra money go first to save the most interest?',
        ['The credit card', 'Each dollar paid there saves 22 cents of interest a year.'],
        ['The student loan', 'At 4%, each dollar paid saves only 4 cents a year.'],
        ['The car loan', 'At 7%, it saves less than the credit card does.'],
        ['Split evenly among the three', 'Money sent to the lower-rate loans saves less interest.']),
      checkpoints: [
        ask('A car costs \\$20,000. Kai makes a 15% down payment. How much does Kai borrow?',
          ['\\$17,000', '15% of 20,000 is 3,000, and 20,000 − 3,000 = 17,000.'],
          ['\\$3,000', 'That is the down payment.'],
          ['\\$23,000', 'A down payment lowers the loan. It isn\'t added to the price.'],
          ['\\$19,985', 'This subtracts \\$15 instead of 15%.']),
        ask('A card has a \\$5,000 balance at 24% a year. The owner pays \\$100 a month and buys nothing new. What happens to the balance?',
          ['It stays at \\$5,000', 'Interest is 5,000 × 0.24 ÷ 12 = \\$100, so the payment only covers the interest.'],
          ['It is paid off in 50 months', '5,000 ÷ 100 = 50 ignores the interest.'],
          ['It falls by \\$100 a month', 'All \\$100 goes to interest, so none of it reduces the balance.'],
          ['It grows by \\$24 a month', '24 is the yearly rate. The interest is \\$100 a month, and the payment covers it.']),
      ],
      revisit:
        'Pay high-interest debt first, pay on time, compare lenders, make a down payment. If a payment only covers interest, the debt ' +
        'never shrinks. Last resorts: debt management assistance, bankruptcy.',
    },
    {
      id: '3.3',
      ced: '3.3.A–B',
      title: 'Accounting and Financial Management',
      minutes: 5,
      summary:
        'Businesses record every transaction and turn the records into financial statements that guide decisions and inform investors, ' +
        'lenders and government. Accountants prepare the information; finance departments analyze it and recommend strategies.',
      body: String.raw`### Why track money?
Every transaction changes what a business **owns** (assets), what it **owes** (liabilities) and **owners' equity**, the value of the business to its owners.

**Financial statements** help a business:
- check its **financial health**
- **make decisions**
- give accurate information to **shareholders, investors and lenders**
- **follow laws** and reporting rules

**Generally accepted accounting principles (GAAP)** require corporations that sell shares to the public to disclose **all** financial information, **good and bad**, every quarter or year.

**Consumers** usually don't have to keep records. A **budget** still helps them watch their finances and reach their goals.

### Who does what?
| Role | Job | Works for |
|---|---|---|
| **Accounting department** | Records transactions, prepares statements | The business |
| **Managerial accountant** | Gives analysis for planning and decisions | **Internal** stakeholders, such as managers |
| **Financial accountant** | Gives information on performance | **External** stakeholders: shareholders, investors, lenders |
| **Finance department** | **Analyzes** the data and **recommends** strategies | The business |

People may hire **financial advisors** or **accountants** for planning and taxes. Compare their licenses, certifications, experience and cost.

### The three statements in this unit
- **Income statement:** did the business make a profit **over a period**?
- **Balance sheet:** what does it own and owe **at one moment**?
- **Cash flow statement:** how did cash move **in and out** over a period?`,
      blocks: [
        sort('Who does this job?', ['Accounting department', 'Managerial accountant', 'Financial accountant', 'Finance department'],
          ['Records every sale and payment for the month', 0, 'Identifying and recording transactions is the accounting department\'s job.'],
          ['Shows a store manager which products cost too much to make', 1, 'The information is for planning inside the business.'],
          ['Prepares performance information for shareholders', 2, 'Shareholders are external stakeholders.'],
          ['Recommends paying off a loan early after studying the statements', 3, 'Finance analyzes the data and recommends strategies.']),
      ],
      precheck: ask('A lender wants to know whether a company can repay a loan. Whose work is mainly meant for this reader?',
        ['A financial accountant', 'Financial accountants serve external stakeholders such as lenders.'],
        ['A managerial accountant', 'Managerial accountants serve managers inside the business.'],
        ['A marketing manager', 'Marketing deals with customers, not financial reporting.'],
        ['A customer', 'Customers don\'t prepare financial information.']),
      checkpoints: [
        ask('A public corporation reports its record sales but leaves out a large loss. Which rule does this break?',
          ['GAAP, which requires all positive and negative financial information', 'Consistent, full disclosure is required in every reporting period.'],
          ['A budget, which every company must publish', 'Budgets are internal plans.'],
          ['Consumer protection law on lending', 'That covers how lenders treat borrowers.'],
          ['No rule, because the sales figure is true', 'Leaving out bad news misleads investors, so it isn\'t allowed.']),
        ask('Which question does a balance sheet answer?',
          ['What did the business own and owe on December 31?', 'A balance sheet shows one point in time.'],
          ['How much profit did the business make this year?', 'That is the income statement.'],
          ['How much cash came in from customers this quarter?', 'That is the cash flow statement.'],
          ['Which customers should the business target?', 'That is a marketing question.']),
      ],
      revisit:
        'Managerial accountants serve people inside the business; financial accountants serve investors and lenders. Accounting records, ' +
        'finance analyzes and recommends. GAAP: public companies disclose good and bad news.',
    },
    {
      id: '3.4',
      ced: '3.4.A–B',
      title: 'Startup Costs and Business Expenses',
      minutes: 8,
      summary:
        'Startup costs are one-time expenditures plus the first round of ongoing expenses. Recurring costs are direct (COGS or cost of ' +
        'sales) or indirect (operating expenses), and fixed or variable. Insurance protects against losses.',
      body: String.raw`### Startup costs
Startup costs have two parts:
- **One-time expenditures:** legal fees, incorporation and licensing fees, sometimes equipment
- **Initial expenses:** rent and other occupancy costs, research and development, marketing, insurance, and the first inventory. These become **ongoing** once the business opens.

### Two ways to classify recurring costs
**1. Direct or indirect?**
- **Direct costs** are tied to making or delivering **specific products**. For goods they are called **cost of goods sold (COGS)**; for services, **cost of sales**.
- **Indirect costs**, or **operating expenses**, come from **running the business**: office salaries, marketing, office rent, insurance.

**2. Fixed or variable?**
- **Fixed** costs **don't change** with how much you produce.
- **Variable** costs **rise** as you produce more.

The two questions are separate:

| Cost | Direct? | Fixed? |
|---|---|---|
| Flour for a bakery | Direct | Variable |
| Rent for a **factory** | Direct | Fixed |
| Rent for an **office** | Indirect | Fixed |

${steps({
  title: 'How much does it take to open a food truck?',
  steps: [
    { title: 'One-time costs', body: 'Used truck \\$24,000, permits \\$1,500, legal fees \\$500. Total \\$26,000.' },
    { title: 'Initial expenses', body: 'Insurance \\$600, first ingredients \\$1,400, marketing \\$800, parking spot \\$1,200. Total \\$4,000.' },
    { title: 'Add them', body: '26,000 + 4,000 = \\$30,000 to open.' },
    { title: 'Plan ahead', body: 'Insurance, ingredients, marketing and parking come back every month, so \\$30,000 only gets the truck open.' },
  ],
  answer: 'Startup costs are \\$30,000. The owner also needs cash to keep going until sales cover the monthly costs.',
})}

### Insurance
Businesses and people buy insurance to protect against losses from **accidents, injuries and property damage**. Some is **required**, such as workers' compensation. Much is **optional**, and the choice depends on the price and on how much risk someone will accept.`,
      blocks: [
        sort('A T-shirt company. Which kind of cost is it?', ['One-time startup cost', 'Direct and variable', 'Direct and fixed', 'Operating expense'],
          ['The fee to incorporate the business', 0, 'It is paid once, when the business is set up.'],
          ['Cotton fabric', 1, 'Each extra shirt needs more fabric.'],
          ['Rent on the factory where shirts are sewn', 2, 'It is tied to production but stays the same however many shirts are made.'],
          ['Salaries for office staff', 3, 'Office work supports the whole business, not a specific shirt.'],
          ['Online ads', 3, 'Marketing is an indirect cost of running the business.'],
          ['Ink for printing designs', 1, 'More shirts use more ink.']),
      ],
      precheck: ask('A cafe pays \\$2,000 a month in rent whether it sells 100 coffees or 5,000. The rent is:',
        ['A fixed cost', 'It doesn\'t change with the number of coffees sold.'],
        ['A variable cost', 'A variable cost would rise with sales, as coffee beans do.'],
        ['A one-time cost', 'Rent is paid every month.'],
        ['Revenue', 'Revenue is money coming in from sales.']),
      checkpoints: [
        ask('Which is a direct cost for a house-painting service?',
          ['Wages for the painters on a job', 'Labor to deliver the service is part of the cost of sales.'],
          ['The owner\'s office rent', 'Office rent supports the whole business, so it is an operating expense.'],
          ['A radio ad', 'Marketing is an operating expense.'],
          ['Insurance on the office', 'Insurance is an operating expense.']),
        ask('A toy factory doubles its production. Which cost will change the most?',
          ['Plastic used to make the toys', 'Raw materials are variable, so twice the toys need about twice the plastic.'],
          ['The accountant\'s salary', 'Office salaries are typically fixed.'],
          ['Factory rent', 'Rent is direct for a factory, but it is still fixed.'],
          ['The license to open the business', 'That was a one-time startup cost.']),
      ],
      revisit:
        'Startup = one-time costs + initial expenses. Direct (COGS, cost of sales) is tied to a product; indirect (operating expenses) ' +
        'runs the business. Fixed stays the same; variable rises with production. Factory rent is direct and fixed.',
    },
    {
      id: '3.5.A–B',
      ced: '3.5.A–B',
      title: 'Break-Even and Sources of Capital',
      minutes: 9,
      summary:
        'Entrepreneurs seek outside money when their own funds can\'t cover startup and operating costs until they break even. Loans must ' +
        'be repaid with interest; equity financing gives up ownership, some control and part of future profits.',
      body: String.raw`### Do you need outside money?
Many entrepreneurs start by **bootstrapping**: using personal savings, bank loans or credit. They look for **external capital** if that isn't enough to last until they **break even**.

**Break-even** is the number of sales that covers **all costs** for the period:

$$\text{units} = \frac{\text{fixed costs}}{\text{price} - \text{variable cost}}$$

**Established businesses** raise capital too, to develop products, replace equipment, grow sales, or **manage cash flow** when customers pay irregularly but bills don't wait.

${steps({
  title: 'How much money does the food truck need?',
  steps: [
    { title: 'Break-even', body: 'Fixed costs are \\$4,200 a month. Meals sell for \\$11 and cost \\$4 to make: 4,200 ÷ (11 − 4) = 600 meals a month.' },
    { title: 'Time to get there', body: 'The owner expects to reach 600 meals in month 4, so three months may run short.' },
    { title: 'Cash needed', body: 'Startup costs of \\$30,000 plus up to 3 × 4,200 = \\$12,600 to stay open. Total \\$42,600.' },
    { title: 'Compare with savings', body: 'The owner has \\$18,000. 42,600 − 18,000 = \\$24,600.' },
  ],
  answer: 'The owner should raise about \\$24,600 to be safe.',
})}

### Loan or equity?
| | Loan | Equity financing |
|---|---|---|
| **You get** | Cash to repay **with interest** | Cash you **don't** repay |
| **You give up** | Interest, a business expense | **Ownership**, some control, part of future profits |
| **If sales are slow** | Payments are still due | No payments due |

### Who usually uses what?
- **New businesses** (under about 2 years): friends and family, or selling ownership shares to them or to outside investors
- **Established businesses** (2 years or more, with proven revenue): **bank loans**
- **Corporations:** **bonds**, which are loans from investors, or **stock**, which is ownership`,
      blocks: [
        { type: 'sim', sim: 'break-even-lab' },
        sort('Loan or equity?', ['Loan', 'Equity'],
          ['A corporation sells bonds', 0, 'A bond is a loan from an investor to the business.'],
          ['An investor pays $40,000 for a 10% share', 1, 'The investor becomes a part owner.'],
          ['A bakery borrows from a credit union to buy an oven', 0, 'The money must be repaid with interest.'],
          ['A company sells stock to the public', 1, 'Stock is an ownership share.'],
          ['An aunt lends $5,000, to be repaid in two years', 0, 'Money that has to be repaid is a loan, even from family.']),
      ],
      precheck: ask('Fixed costs are \\$2,000 a month. Each haircut brings in \\$25 and uses \\$5 of supplies. How many haircuts break even?',
        ['100', '2,000 ÷ (25 − 5) = 100.'],
        ['80', 'This divides by the \\$25 price and ignores the cost of supplies.'],
        ['400', 'This divides fixed costs by the \\$5 variable cost.'],
        ['67', 'This adds 25 and 5 instead of subtracting.']),
      checkpoints: [
        ask('A founder wants to keep full control and expects steady sales from the first month. Which source fits best?',
          ['A loan', 'Steady sales can cover the payments, and lenders don\'t become owners.'],
          ['Selling stock to outside investors', 'That gives up ownership and some control.'],
          ['Giving a partner half the business', 'This gives up the most control.'],
          ['Neither source would ever provide money', 'Both do. The question is what the founder gives up.']),
        ask('A shop\'s price is \\$20, its variable cost is \\$12 and its fixed costs are \\$2,400 a month. It raises the price to \\$22. What happens to break-even, if nothing else changes?',
          ['It falls from 300 to 240 units', '2,400 ÷ 8 = 300 and 2,400 ÷ 10 = 240.'],
          ['It rises from 240 to 300 units', 'The numbers are reversed. A higher price means fewer sales are needed.'],
          ['It stays at 300 units', 'Each unit now adds \\$10 instead of \\$8.'],
          ['It falls from 120 to 109 units', 'This divides by the price and ignores the variable cost.']),
      ],
      revisit:
        'Break-even units = fixed costs ÷ (price − variable cost). Loans: repay with interest, keep ownership. Equity: no repayment, give ' +
        'up ownership and future profit. New firms: friends, family, shares. Established firms: bank loans. Corporations: bonds, stock.',
    },
    {
      id: '3.5.C–D',
      ced: '3.5.C–D',
      title: 'Investors, Returns, and the Pitch',
      minutes: 8,
      summary:
        'Lenders earn interest; investors may earn dividends and capital gains. Annual rate of return is total dollars gained divided by ' +
        'price paid. Riskier assets must offer higher expected returns. A pitch succeeds with evidence of product-market fit and sound projections.',
      body: String.raw`### What do they get?
| | Lender (loan or bond) | Investor (stock) |
|---|---|---|
| **Role** | Is owed money | Owns part of the business |
| **Income** | **Interest** | **Dividends**, if the business pays them |
| **Main risk** | Missed interest, unpaid loan | Lower dividends and stock price; could lose everything |

- Some corporations **reinvest** their profits instead of paying dividends.
- A **capital gain** is selling an asset for **more** than you paid.
- Bonds and stocks can be resold in a **secondary market**. Buying a bond there makes you a **lender**; buying stock makes you an **owner**.
- Prices move with **business performance**, **investor demand** and **PESTEL forces**.

### Rate of return
$$\text{return} = \frac{\text{income} + \text{capital gain}}{\text{price paid}}$$

${steps({
  title: 'Find the annual return on a share of stock',
  steps: [
    { title: 'Income', body: 'You buy a share for \\$50. During the year it pays \\$2 in dividends.' },
    { title: 'Capital gain', body: 'You sell it for \\$54: 54 − 50 = \\$4.' },
    { title: 'Total gain', body: '2 + 4 = \\$6.' },
    { title: 'Divide by the price paid', body: '6 ÷ 50 = 0.12, or 12%.' },
  ],
  answer: 'The annual rate of return is 12%. If the price had fallen to \\$45, it would be (2 − 5) ÷ 50 = −6%.',
})}

### Risk and return
**Risk tolerance** is how willing someone is to take financial risks. Some lenders and investors fund unproven ideas; others are cautious. Everyone expects a **higher return for a riskier asset**.

### A strong pitch
Lenders and investors often want a **business plan** with:
- the **value proposition**
- **market research** and **marketing strategy**
- **financial projections** that support the amount requested

They look for **evidence of product-market fit**, a **basis for the projections**, a **qualified team**, and a mission that fits their goals. They prefer **lower risk and higher projected returns**.

For an established business, they use financial reports and industry data to estimate its **valuation**, or what the whole business is worth. If \$50,000 buys 20% of a business, the business is being valued at 50,000 ÷ 0.20 = **\$250,000**.`,
      blocks: [
        sort('What kind of return is it?', ['Interest', 'Dividend', 'Capital gain'],
          ['A corporation pays you $30 for each bond you hold', 0, 'Bonds are loans, and loans pay interest.'],
          ['A company shares part of its profit with stockholders', 1, 'A dividend is a share of the profits.'],
          ['You sell stock for $15 more than you paid', 2, 'The gain comes from a higher price.'],
          ['A bank earns 7% on a business loan', 0, 'Lenders earn interest.'],
          ['You resell a bond for more than you paid', 2, 'Bonds can also be sold at a gain.']),
      ],
      precheck: ask('You buy stock for \\$100. It pays a \\$3 dividend and you sell it a year later for \\$105. What was your rate of return?',
        ['8%', '(3 + 5) ÷ 100 = 8%.'],
        ['5%', 'This leaves out the dividend.'],
        ['3%', 'This leaves out the capital gain.'],
        ['105%', 'This uses the sale price instead of the gain.']),
      checkpoints: [
        ask('You buy a bond for \\$1,000. It pays \\$50 in interest, and you sell it a year later for \\$980. What was your return?',
          ['3%', '(50 − 20) ÷ 1,000 = 3%.'],
          ['5%', 'This ignores the \\$20 loss on the price.'],
          ['7%', 'This adds the \\$20 loss instead of subtracting it.'],
          ['−2%', 'This ignores the \\$50 of interest.']),
        ask('Which pitch is most likely to win a cautious lender\'s support?',
          ['A shop with three years of rising sales and projections based on them', 'Proven revenue lowers the lender\'s risk and supports the projections.'],
          ['An untested invention with "unlimited potential"', 'With no evidence of product-market fit, the risk is high.'],
          ['A plan that promises huge returns but shows no numbers', 'Projections need a basis.'],
          ['A business that asks for money without saying how much', 'A funding request has to be specific and justified.']),
      ],
      revisit:
        'Return = (income + capital gain) ÷ price paid. Lenders earn interest; owners earn dividends and capital gains. More risk needs a ' +
        'higher expected return. Pitch: value proposition, research, projections with a basis, a qualified team.',
    },
    {
      id: '3.6.A, D',
      ced: '3.6.A, 3.6.D',
      title: 'The Income Statement',
      minutes: 9,
      summary:
        'An income statement subtracts costs from revenue over a period: revenue − COGS = gross profit; − operating expenses = operating ' +
        'profit; − interest = pretax income; − taxes = net profit, the bottom line.',
      body: String.raw`### Read it from the top
An **income statement** (or statement of profit and loss) compares total **revenue** with total **costs** over a **period** of time.

| Line | How to get it | What it tells you |
|---|---|---|
| **Revenue** | Sales from core activities | How much customers paid |
| **Gross profit** | Revenue − **COGS** | Profit after **direct** costs |
| **Operating profit** | Gross profit − **operating expenses** | Profit from running the business |
| **Pretax income** | Operating profit − **interest** | Profit after the cost of borrowing |
| **Net profit** | Pretax income − **taxes** | The **bottom line**: what owners earned |

- **Operating expenses** include **selling** expenses (ads, salespeople), **general and administrative** expenses (office salaries, office rent, insurance) and **research and development**.
- Taxes are owed only if pretax income is **positive**.

${steps({
  title: 'Build an income statement for a juice shop',
  steps: [
    { title: 'Revenue', body: '\\$300,000 of juice sold this year.' },
    { title: 'Gross profit', body: 'Fruit, cups and juice makers\' wages (COGS) are \\$120,000. 300,000 − 120,000 = \\$180,000.' },
    { title: 'Operating profit', body: 'Marketing, manager salaries, insurance and office costs are \\$130,000. 180,000 − 130,000 = \\$50,000.' },
    { title: 'Pretax income', body: 'Loan interest is \\$10,000. 50,000 − 10,000 = \\$40,000.' },
    { title: 'Net profit', body: 'Taxes at 25% are \\$10,000. 40,000 − 10,000 = \\$30,000.' },
  ],
  answer: 'The net profit is \\$30,000. Always subtract in this order, because each line has its own meaning.',
})}

### Projected income statements
These use **estimates** for a future period:
- **Revenue** comes from the **pricing strategy** and **market research** on demand and industry trends.
- **Costs** come from planned production, supply chain costs, rent, marketing, salaries, and research and development.`,
      blocks: [
        { type: 'sim', sim: 'income-statement-lab' },
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Order the lines of an income statement',
            instruction: 'tap them from top to bottom',
            hideYears: true,
            events: [
              { year: 1, label: 'Revenue' },
              { year: 2, label: 'Gross profit' },
              { year: 3, label: 'Operating profit' },
              { year: 4, label: 'Pretax income' },
              { year: 5, label: 'Net profit' },
            ],
          },
        },
      ],
      precheck: ask('Revenue is \\$90,000 and COGS is \\$50,000. What is gross profit?',
        ['\\$40,000', '90,000 − 50,000 = 40,000.'],
        ['\\$140,000', 'This adds the costs instead of subtracting them.'],
        ['\\$90,000', 'That is revenue, before any costs.'],
        ['\\$50,000', 'That is COGS.']),
      checkpoints: [
        ask('Revenue \\$500,000; COGS \\$200,000; operating expenses \\$220,000; interest \\$20,000; tax rate 25%. What is net profit?',
          ['\\$45,000', '500 − 200 − 220 − 20 = 60 (thousand). Taxes are 15, so 45 is left.'],
          ['\\$60,000', 'That is pretax income. Taxes still have to come out.'],
          ['\\$80,000', 'That is operating profit, before interest and taxes.'],
          ['\\$300,000', 'That is gross profit.']),
        ask('A company\'s gross profit rose, but its operating profit fell. What is the most likely reason?',
          ['Operating expenses rose by more than gross profit did', 'Operating profit is gross profit minus operating expenses.'],
          ['Its cost of goods sold rose', 'That would lower gross profit, but gross profit rose.'],
          ['Its interest payments rose', 'Interest is subtracted after operating profit.'],
          ['Its tax rate rose', 'Taxes come out last and don\'t affect operating profit.']),
      ],
      revisit:
        'Revenue − COGS = gross profit. − operating expenses = operating profit. − interest = pretax income. − taxes = net profit (the ' +
        'bottom line). Covers a period of time. Projected statements use estimates.',
    },
    {
      id: '3.6.B–C',
      ced: '3.6.B–C',
      title: 'Profit Margins, Trends, and Budgets',
      minutes: 9,
      summary:
        'Margins divide each kind of profit by revenue, so businesses of different sizes and different years can be compared. Percent ' +
        'change measures trends. Budgets and projected statements help businesses and consumers plan.',
      body: String.raw`### Three margins
Each one is a **profit divided by revenue**.

| Margin | Uses | Shows how well the business... |
|---|---|---|
| **Gross** | Gross profit | sets **prices** and manages **direct costs** |
| **Operating** | Operating profit | sells, runs itself and controls **operating expenses** |
| **Net** | Net profit | does **overall**: the share of revenue that owners keep |

A margin means little alone. Compare it with **projections**, **past performance** and **competitors**.

### Percent change
$$\text{change} = \frac{\text{new} - \text{old}}{\text{old}} \times 100$$

Always divide by the **old** value.

${steps({
  title: 'Sales are up 50%. Is this business doing better?',
  steps: [
    { title: 'Last year', body: 'Revenue \\$200,000, COGS \\$80,000, net profit \\$24,000. Gross margin 120 ÷ 200 = 60%. Net margin 24 ÷ 200 = 12%.' },
    { title: 'This year', body: 'Revenue \\$300,000, COGS \\$150,000, net profit \\$27,000. Gross margin 150 ÷ 300 = 50%. Net margin 27 ÷ 300 = 9%.' },
    { title: 'Percent changes', body: 'Revenue: 100 ÷ 200 = +50%. COGS: 70 ÷ 80 = +87.5%. Net profit: 3 ÷ 24 = +12.5%.' },
    { title: 'Explain', body: 'Direct costs grew faster than revenue, so each dollar of sales now earns less.' },
    { title: 'Recommend', body: 'Look for cheaper suppliers or raise prices, because the problem shows up in the gross margin.' },
  ],
  answer: 'Profit rose in dollars, but the margins fell. A good exam answer uses both.',
})}

### Planning ahead
Income and expenses change with needs, competition and PESTEL forces, so both businesses and people plan.

- **Business** budgets and projected statements help plan for **costs**, spot **funding needs**, and keep **enough cash**.
- A **consumer budget** starts with **net pay** (income after taxes and other deductions). It lists planned **savings** and **expenses**, including **debt payments**. It shows spending patterns and helps people save, manage debt and donate to causes they support.`,
      blocks: [
        sort('Where should this business look first?', ['Direct costs or prices', 'Operating expenses', 'Interest'],
          ['Gross margin fell from 55% to 42%', 0, 'Gross margin depends only on revenue and direct costs.'],
          ['Gross margin is steady, but operating margin fell', 1, 'Something between gross and operating profit grew: operating expenses.'],
          ['Operating profit is steady, but pretax income fell', 2, 'Only interest comes between those two lines.'],
          ['A supplier raised the price of materials by 30%', 0, 'Materials are a direct cost.'],
          ['The company hired ten more office managers', 1, 'Office salaries are an operating expense.']),
      ],
      precheck: ask('Net profit is \\$12,000 on revenue of \\$80,000. What is the net profit margin?',
        ['15%', '12,000 ÷ 80,000 = 0.15.'],
        ['12%', 'The profit is \\$12 thousand, but it has to be divided by revenue.'],
        ['85%', 'That is the share of revenue that went to costs.'],
        ['667%', 'This divides revenue by profit.']),
      checkpoints: [
        ask('Revenue went from \\$40,000 to \\$50,000. What is the percent change?',
          ['25%', '10,000 ÷ 40,000 = 25%.'],
          ['20%', 'This divides by the new value.'],
          ['10%', 'The change is \\$10 thousand, not 10%.'],
          ['125%', 'The new value is 125% of the old one, so the change is 25%.']),
        ask('Store A earns \\$50,000 on revenue of \\$1,000,000. Store B earns \\$30,000 on revenue of \\$200,000. Which is right?',
          ['A has more profit, but B has the higher net margin', 'A keeps 5% of its revenue. B keeps 15%.'],
          ['A has more profit and the higher net margin', 'A\'s margin is only 50 ÷ 1,000 = 5%.'],
          ['B has more profit and the higher net margin', 'B\'s margin is higher, but \\$30,000 is less than \\$50,000.'],
          ['Margins can\'t be compared, because the stores differ in size', 'Comparing businesses of different sizes is what margins are for.']),
      ],
      revisit:
        'Margin = profit ÷ revenue. Gross: prices and direct costs. Operating: operating expenses. Net: overall. Percent change = (new − ' +
        'old) ÷ old × 100. Compare with projections, the past and rivals. Consumer budgets start from net pay.',
    },
    {
      id: '3.7',
      ced: '3.7.A–C',
      title: 'The Balance Sheet and Net Worth',
      minutes: 10,
      summary:
        'A balance sheet shows assets, liabilities and owners\' equity at one point in time, and assets always equal liabilities plus ' +
        'owners\' equity. Current assets should cover current liabilities. Personal net worth is household assets minus liabilities.',
      body: String.raw`### The balance sheet equation
$$\text{assets} = \text{liabilities} + \text{owners' equity}$$

It holds at every moment. Everything a business has was paid for with money it **owes** or money that belongs to its **owners**.

### Assets, from most to least liquid
**Liquidity** is how easily an asset can be turned into cash.

- **Current assets** pay for daily operations: cash, short-term investments, **accounts receivable** (money customers owe) and inventory.
- **Long-term assets:** **fixed assets** such as buildings and equipment, and long-term investments.
- **Intangible assets** aren't physical: patents, brand names, trademarks.

### Liabilities, by when they are due
- **Current liabilities** are due **within one year**: **accounts payable** (money owed to suppliers), short-term debt, this year's loan payments and unpaid expenses.
- **Long-term liabilities** are due **later**: mortgages, bank loans, long-term bonds.

**Owners' equity** is often made up of **stock** and **retained earnings** (past profits not paid out as dividends).

### Reading one
Ask three questions:
1. Is **net worth positive**?
2. Do **current assets cover current liabilities**? The difference is **working capital**.
3. Is the **debt level** similar to that of similar businesses?

${steps({
  title: 'Read a bike shop\'s balance sheet (in thousands)',
  steps: [
    { title: 'Assets', body: 'Cash \\$12, accounts receivable \\$6, inventory \\$30, equipment \\$50, trademark \\$2. Total \\$100.' },
    { title: 'Liabilities', body: 'Accounts payable \\$15, short-term debt \\$10, bank loan \\$35. Total \\$60.' },
    { title: 'Owners\' equity', body: '100 − 60 = \\$40.' },
    { title: 'Working capital', body: 'Current assets 12 + 6 + 30 = \\$48. Current liabilities 15 + 10 = \\$25. 48 − 25 = \\$23.' },
    { title: 'Look closer', body: 'Most current assets are bikes. If they don\'t sell, \\$12 of cash won\'t cover \\$25 of bills.' },
  ],
  answer: 'The shop has positive net worth and enough working capital, but it depends on selling its inventory.',
})}

If a business can't fund its operations, its owners may **shut it down** or use **bankruptcy**, a legal process for selling assets, dealing with debts, and closing or reorganizing.

### Personal net worth
**Household assets − household liabilities.** Lenders may ask for it, and people use it to judge whether they have saved enough to **retire**.`,
      blocks: [
        { type: 'sim', sim: 'balance-sheet-lab' },
        sort('Where does it go on the balance sheet?', ['Current asset', 'Long-term asset', 'Intangible asset', 'Current liability', 'Long-term liability'],
          ['Money customers owe the business', 0, 'Accounts receivable should turn into cash soon.'],
          ['A delivery truck', 1, 'Vehicles are fixed assets used to run the business.'],
          ['A patent', 2, 'It has value but isn\'t a physical item.'],
          ['A bill from a supplier due next month', 3, 'Accounts payable are due within a year.'],
          ['A 15-year mortgage on the store', 4, 'Most of it is due after more than a year.'],
          ['Unsold inventory', 0, 'The business expects to turn inventory into cash.']),
      ],
      precheck: ask('A business has \\$240,000 in assets and \\$150,000 in liabilities. What is its owners\' equity?',
        ['\\$90,000', '240,000 − 150,000 = 90,000.'],
        ['\\$390,000', 'Assets minus liabilities, not plus.'],
        ['\\$150,000', 'That is what it owes.'],
        ['\\$240,000', 'Only a business with no debt has equity equal to its assets.']),
      checkpoints: [
        ask('A business buys a \\$10,000 machine with a \\$10,000 bank loan. What happens on its balance sheet?',
          ['Assets and liabilities both rise by \\$10,000', 'It gains a machine and a loan of the same size, so equity stays the same.'],
          ['Assets rise and owners\' equity rises', 'The money was borrowed, so it doesn\'t belong to the owners.'],
          ['Nothing changes', 'Total assets rise. Nothing would change in total if it had paid cash.'],
          ['Liabilities rise and assets fall', 'The machine is an asset, so assets rise.']),
        ask('A household has a \\$250,000 home, a \\$12,000 car and \\$18,000 in savings. It owes \\$190,000 on a mortgage and \\$22,000 in other debt. What is its net worth?',
          ['\\$68,000', 'Assets are 280,000 and liabilities are 212,000.'],
          ['\\$280,000', 'That is total assets. Debts still have to come out.'],
          ['\\$60,000', 'This subtracts only the mortgage from the value of the home.'],
          ['\\$90,000', 'This leaves out the \\$22,000 of other debt.']),
      ],
      revisit:
        'Assets = liabilities + owners\' equity, at one moment. Current = within a year. Receivable: customers owe us. Payable: we owe ' +
        'suppliers. Working capital = current assets − current liabilities. Personal net worth = assets − liabilities.',
    },
    {
      id: '3.8',
      ced: '3.8.A–B',
      title: 'The Cash Flow Statement',
      minutes: 7,
      summary:
        'A cash flow statement shows cash coming in and going out over a period. A business can report a profit and still run out of ' +
        'cash. Fixes include collecting from customers faster, better terms from suppliers and lenders, and raising more funds.',
      body: String.raw`### In and out
| Cash inflows | Cash outflows |
|---|---|
| Payments from customers | Pay for employees and suppliers |
| Interest or dividends received | Interest and taxes paid |
| Money from selling assets | Buying assets |
| New loans or investments | Repaying debt, paying dividends |

$$\text{ending cash} = \text{starting cash} + \text{in} - \text{out}$$

Businesses watch cash so they can pay **recurring bills**, repay **lenders** and handle **surprises**.

### Profit isn't cash
- A **sale on credit** adds to **revenue** now, but the cash comes **later**.
- A **new loan** brings in **cash**, but it isn't **revenue**.
- **Repaying a loan** uses cash, but only the **interest** part is an expense.

So a business with positive net income can still have **negative cash flow**. If it can't pay its bills, it may shut down or go bankrupt.

${steps({
  title: 'Prepare a bakery\'s cash flow for the quarter (in thousands)',
  steps: [
    { title: 'Starting cash', body: 'The bakery begins with \\$20.' },
    { title: 'Inflows', body: 'Customers pay \\$60 and a new loan brings \\$15. Total \\$75.' },
    { title: 'Outflows', body: 'Suppliers \\$30, payroll \\$25, a new oven \\$18, loan repayment \\$4, interest \\$1. Total \\$78.' },
    { title: 'Net cash flow', body: '75 − 78 = −\\$3.' },
    { title: 'Ending cash', body: '20 − 3 = \\$17.' },
  ],
  answer: 'Cash flow is negative because of the oven, a one-time purchase. Daily operations still brought in more than they used.',
})}

### Fixing a cash problem
- **Collect accounts receivable faster**, such as with a discount for paying early
- Get **better terms** from suppliers and lenders, such as more time to pay
- **Raise more funds** from lenders or investors`,
      blocks: [
        { type: 'sim', sim: 'cash-flow-lab' },
        sort('What does it do to cash today?', ['Cash inflow', 'Cash outflow', 'No cash moves yet'],
          ['A customer pays last month\'s invoice', 0, 'Cash arrives now, even though the sale was earlier.'],
          ['The business sells an old van', 0, 'Selling an asset brings in cash.'],
          ['A customer buys $2,000 of furniture on credit', 2, 'It counts as revenue, but no cash has arrived.'],
          ['The business pays dividends to its owners', 1, 'Dividends are paid in cash.'],
          ['A supplier delivers flour, with payment due in 30 days', 2, 'Accounts payable rises. Cash leaves when the bill is paid.'],
          ['The business takes out a bank loan', 0, 'Borrowed money is a cash inflow, but not revenue.']),
      ],
      precheck: ask('A business sells \\$5,000 of goods in May, and the customer will pay in July. When does the cash inflow happen?',
        ['July', 'Cash flow is recorded when the money arrives.'],
        ['May', 'The sale adds to May revenue, but no cash has come in.'],
        ['Half in May and half in July', 'The customer pays everything in July.'],
        ['It is never a cash inflow', 'Payments from customers are the main cash inflow.']),
      checkpoints: [
        ask('A shop starts with \\$8,000. It receives \\$22,000 from customers and \\$5,000 for an old van, and pays \\$32,000 in total. How much cash does it end with?',
          ['\\$3,000', '8,000 + 27,000 − 32,000 = 3,000.'],
          ['−\\$5,000', 'That is net cash flow. Add the starting cash.'],
          ['−\\$2,000', 'This leaves out the \\$5,000 from selling the van.'],
          ['\\$35,000', 'This leaves out the payments.']),
        ask('A growing company reports a profit but can\'t make payroll because customers take 90 days to pay. What is the best first step?',
          ['Offer customers a small discount for paying within 10 days', 'It speeds up collection, which is the cause of the shortage.'],
          ['Buy a larger building', 'That uses even more cash.'],
          ['Pay owners a larger dividend', 'Dividends are an outflow.'],
          ['Nothing, because a profitable company can\'t fail', 'A profitable company can still run out of cash and shut down.']),
      ],
      revisit:
        'Ending cash = starting cash + inflows − outflows. Loans are inflows but not revenue. Sales on credit are revenue but not cash yet. ' +
        'Profitable businesses can fail from lack of cash: collect faster, get better terms, raise funds.',
    },
    {
      id: '3.9',
      ced: '3.9.A–B',
      title: 'Ethics and Financial Reporting',
      minutes: 5,
      summary:
        'Access to cash and the chance to influence stock prices, loans or taxes can tempt people to act unethically. Laws, independent ' +
        'audits, professional codes and internal controls encourage honest reporting.',
      body: String.raw`### Unethical practices
| Practice | Meaning |
|---|---|
| **Embezzlement** | Stealing money you were trusted to manage |
| **Bribery** | Paying someone to influence a decision |
| **Tax evasion** | Illegally avoiding taxes you owe |
| **Fraud** | Deceiving others for gain, including **falsifying financial statements** |
| **Misuse of funds** | Spending money on something it wasn't meant for |
| **Lack of transparency** | Hiding information people should have |

### Why would anyone do it?
- **Personal gain:** one person has access to large sums of cash.
- **Making the business look better** than it is, to **raise its stock price** or get **better loan terms**.
- **Making it look worse** than it is, to **avoid taxes**.

### What keeps reporting honest?
- **Laws:** these practices are illegal in most countries, but punishments differ.
- **Independent audits:** U.S. publicly held corporations must have their records audited **every year** by an **outside** accounting firm.
- **Financial market regulations** give investors accurate information and protect them from fraud.
- **Professional codes** stress honesty, integrity, transparency, objectivity and confidentiality.
- **Internal controls:** codes of conduct, audits, and rules for handling cash.

${steps({
  title: 'Evaluate a situation',
  steps: [
    { title: 'The situation', body: 'A manager is behind on a sales target tied to a bonus. They record January\'s expected sales in December.' },
    { title: 'Name the practice', body: 'This is fraud: the income statement is falsified.' },
    { title: 'Find the incentive', body: 'The bonus gives the manager a personal reason to overstate revenue.' },
    { title: 'Say who is harmed', body: 'Investors and lenders make decisions using false numbers.' },
    { title: 'Suggest a control', body: 'Have someone other than the manager match recorded sales to delivery records.' },
  ],
  answer: 'Name the practice, the incentive, who is harmed, and a control that would prevent it.',
})}`,
      blocks: [
        sort('Which practice is it?', ['Embezzlement', 'Bribery', 'Tax evasion', 'Falsified statements'],
          ['A bookkeeper moves company money into their own account', 0, 'They stole money they were trusted to manage.'],
          ['A company gives an inspector cash to approve a building', 1, 'It pays to influence a decision.'],
          ['An owner hides cash sales from the government', 2, 'It illegally avoids taxes that are owed.'],
          ['A company leaves a large loan off its balance sheet', 3, 'It misleads people about what the company owes.']),
      ],
      precheck: ask('Why must a public corporation\'s auditor come from an outside firm?',
        ['An independent auditor has less reason to hide problems', 'An insider could benefit from making the numbers look good.'],
        ['Outside firms are the only ones that can prepare a budget', 'Any business can prepare its own budget.'],
        ['Employees aren\'t allowed to do accounting', 'Accounting departments prepare the statements. Auditors check them.'],
        ['The auditor sets the company\'s stock price', 'Investors\' demand moves the stock price.']),
      checkpoints: [
        ask('A company applying for a loan reports sales that never happened. What is its most likely incentive?',
          ['Better loan terms', 'Higher sales make the company look less risky to a lender.'],
          ['Lower stock prices', 'False sales would push the stock price up, not down.'],
          ['Lower taxes', 'Reporting more income usually means more tax.'],
          ['A stricter audit', 'No company falsifies records to be examined more closely.']),
        ask('One employee at a shop collects cash, counts it and records it. Which change would best prevent embezzlement?',
          ['Have a second person count and record the cash', 'Splitting the job means one person can\'t take money and hide it.'],
          ['Give the employee a larger register', 'This does nothing to check the amounts.'],
          ['Stop recording cash sales', 'Without records, theft would be harder to find.'],
          ['Audit the shop only if money is missing', 'With one person in charge of the records, nobody would know.']),
      ],
      revisit:
        'Embezzlement: stealing entrusted money. Bribery: paying for influence. Tax evasion: hiding income. Fraud: false statements. ' +
        'Controls: laws, yearly independent audits, professional codes, cash-handling rules.',
    },
  ],
};

export default pack;
