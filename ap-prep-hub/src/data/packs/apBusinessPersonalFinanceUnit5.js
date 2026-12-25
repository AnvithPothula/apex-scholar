/**
 * AP Business with Personal Finance Unit 5: Personal Goals, Budgeting, and
 * Investing — study pack.
 *
 * Written against the AP Business with Personal Finance CED effective Fall
 * 2026 (topics 5.1–5.3). The CED says Unit 5 is not assessed on the AP Exam,
 * and the pack says so too.
 *
 * Federal tax figures are the 2026 ones for a single filer (IRS IR-2025-103)
 * and need updating each year, together with PaycheckLab.jsx. The start-early
 * simulation is rebuilt from McCreary's Retirement Savings Calculator; the
 * others are Apex components. People in the examples are made up.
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
  slug: 'ap-business-with-personal-finance/unit-5',
  subject: 'AP Business with Personal Finance',
  unit: 'Unit 5: Personal Goals, Budgeting, and Investing',
  examWeight: 'Not on the AP Exam',
  intro:
    'This unit is part of the course, but the College Board doesn’t test it on the AP Exam. If your exam is close, review Units 1–4 first. ' +
    'Use this one for class and for your own money: taxes, pay stubs, insurance, fraud, home loans, and investing for long-term goals.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Economics Course',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/economics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The “Start early or start late?” simulation is rebuilt from its Retirement Savings Calculator MicroSim.',
    },
  ],
  sections: [
    {
      id: '5.1.A',
      ced: '5.1.A',
      title: 'Types of Taxes',
      minutes: 5,
      summary:
        'People pay income, payroll, capital gains, property and sales taxes. Which ones you pay, and how much, depends on your income, what you own, what you buy and where you live.',
      body: R`### Five taxes
| Tax | Based on | How it's paid |
|---|---|---|
| **Income** | What you earn | Taken from each paycheck, then settled on a yearly return |
| **Payroll** | Wages | Taken from each paycheck |
| **Capital gains** | Profit from selling an investment | With your yearly return |
| **Property** | Value of a house, land or car | A bill |
| **Sales** | Price of an item | At the store |

### Income tax and refunds
Your employer **withholds** income tax: it sends part of each paycheck to the government. Once a year you file a **tax return**.

- Too little withheld → you **pay the rest**
- Too much withheld → you get a **refund**

A refund isn't a gift. It's your own money coming back.

### Payroll tax pays for specific programs
These include **Social Security**, **Medicare**, **Medicaid** and **unemployment benefits**.

- **Employees:** the employer pays half.
- **Self-employed and contract workers:** they pay **both halves** themselves, and they send in their own income tax.

So a contract job with the same pay leaves you with less.

### Capital gains
You buy a stock for \$500 and sell it for \$800. The \$300 profit is a capital gain. The rate is typically **lower** than for income tax.`,
      blocks: [
        sort('Which tax is it?', ['Income', 'Payroll', 'Capital gains', 'Property', 'Sales'],
          ['Part of a nurse’s wages goes to Medicare', 1, 'Medicare is funded by a payroll tax.'],
          ['A family gets a yearly bill based on the value of its house', 3, 'It’s based on the value of property.'],
          ['A $20 shirt costs $21.20 at the register', 4, 'The store collects it and sends it to the government.'],
          ['An investor sells shares for $2,000 more than they cost', 2, 'The profit from the sale is a capital gain.'],
          ['A cook’s employer withholds money for the yearly tax return', 0, 'This is income tax paid during the year.']),
      ],
      precheck: ask('You get a \\$600 federal tax refund. What does that mean?',
        ['Too much income tax was withheld from your pay', 'The government returns the extra.'],
        ['The government gave you a bonus', 'It’s your own money.'],
        ['You paid no tax this year', 'You paid more than you owed.'],
        ['You owe \\$600', 'If you owed money, you’d pay it with your return.']),
      checkpoints: [
        ask('Two people each earn \\$50,000. One is an employee, and the other is a contract worker. Who pays more payroll tax out of their own pocket?',
          ['The contract worker', 'Contract workers pay both halves. An employer pays half for an employee.'],
          ['The employee', 'The employer pays half of an employee’s payroll tax.'],
          ['They pay the same', 'The contract worker has no employer to pay half.'],
          ['Neither pays any', 'Both owe payroll tax on their earnings.']),
        ask('Which tax depends most directly on how much you spend?',
          ['Sales tax', 'It’s a percentage of the price of what you buy.'],
          ['Payroll tax', 'It depends on wages.'],
          ['Property tax', 'It depends on the value of property you own.'],
          ['Capital gains tax', 'It depends on investment profit.']),
      ],
      revisit: 'Income, payroll, capital gains, property, sales. Withholding too high → refund. Employers pay half of payroll tax. Contract workers pay all of it. Capital gains usually have a lower rate than income.',
    },
    {
      id: '5.1.B',
      ced: '5.1.B',
      title: 'Why Tax Bills Differ',
      minutes: 7,
      summary:
        'Federal income tax is progressive: higher layers of income have higher rates. Deductions lower taxable income. Credits lower the tax itself.',
      body: R`### Progressive tax
In a **progressive** tax, people with higher incomes pay higher rates. The U.S. does this in **layers**, called brackets.

Federal rates for one single person in **2026**:

| Taxable income | Rate on that layer |
|---|---|
| \$0 to \$12,400 | 10% |
| \$12,400 to \$50,400 | 12% |
| \$50,400 to \$105,700 | 22% |

Higher layers go up to 37%.

### The most common mistake
"If I earn more, I'll move into a higher bracket and take home less." **False.** The higher rate applies only to the dollars **inside** that layer.

${steps({
  title: 'Tax on \\$60,000 of taxable income',
  steps: [
    { title: 'First layer', body: '12,400 × 10% = \\$1,240' },
    { title: 'Second layer', body: '(50,400 − 12,400) × 12% = 38,000 × 12% = \\$4,560' },
    { title: 'Third layer', body: 'Only the part above 50,400: 9,600 × 22% = \\$2,112' },
    { title: 'Add the layers', body: '1,240 + 4,560 + 2,112 = \\$7,912' },
    { title: 'Compare with the top rate', body: '7,912 ÷ 60,000 = 13.2%. This is much less than 22%.' },
  ],
  answer: '\\$7,912, or about 13% of taxable income',
})}

### Deduction or credit?
| | What it lowers | \$1,000 is worth |
|---|---|---|
| **Deduction** | **Taxable income** | \$220 to someone in the 22% layer |
| **Credit** | The **tax you owe** | The full \$1,000 |

**Deductions** can include mortgage interest, retirement contributions, charitable gifts, state and local taxes, and some medical costs.

**Credits** can include a child tax credit, a credit for child care, and an education credit.`,
      blocks: [
        sort('Deduction or credit?', ['Deduction', 'Credit'],
          ['$2,000 comes off the tax you owe because you have a child', 1, 'It lowers the tax itself.'],
          ['$8,000 of mortgage interest comes off your taxable income', 0, 'It lowers the income that’s taxed.'],
          ['A $500 gift to a food bank lowers your taxable income', 0, 'Charitable gifts can be deducted.'],
          ['College costs cut your tax bill by $1,500', 1, 'An education credit lowers the bill directly.'],
          ['Money put in a retirement account isn’t counted as taxable income', 0, 'It lowers taxable income.']),
      ],
      precheck: ask('A raise moves the last \\$1,000 of your income into a higher bracket. What happens?',
        ['Only that \\$1,000 is taxed at the higher rate', 'The lower layers keep their lower rates, so you still take home more.'],
        ['All your income is taxed at the higher rate', 'Each rate applies only to its own layer.'],
        ['You take home less than before the raise', 'You keep most of the \\$1,000.'],
        ['The \\$1,000 isn’t taxed', 'It’s taxed at the rate of the layer it falls in.']),
      checkpoints: [
        ask('A family owes \\$5,000 in federal income tax. Then it qualifies for a \\$2,000 credit. How much does it owe?',
          ['\\$3,000', 'A credit comes straight off the tax: 5,000 − 2,000.'],
          ['\\$4,560', 'This treats the credit like a deduction at 22%.'],
          ['\\$7,000', 'A credit lowers the bill.'],
          ['\\$5,000', 'The credit does change what the family owes.']),
        ask('Using the 2026 rates above, what is the tax on \\$20,000 of taxable income?',
          ['\\$2,152', '12,400 × 10% + 7,600 × 12% = 1,240 + 912.'],
          ['\\$2,400', 'This taxes all \\$20,000 at 12%.'],
          ['\\$2,000', 'This taxes all \\$20,000 at 10%.'],
          ['\\$912', 'This leaves out the first layer.']),
      ],
      revisit: 'Progressive tax: each rate applies only inside its layer, so a raise never lowers take-home pay through brackets. Deduction → lowers taxable income. Credit → lowers the tax, dollar for dollar.',
    },
    {
      id: '5.1.C',
      ced: '5.1.C',
      title: 'Reading a Pay Stub',
      minutes: 8,
      summary:
        'Gross pay is what you earn. Mandatory and voluntary deductions come out of it. Net pay is what reaches your account, so build your budget on net pay.',
      body: R`### The formula
$$\text{net pay} = \text{gross pay} - \text{deductions}$$

| Part | Examples |
|---|---|
| **Gross pay** | All you earned in the pay period |
| **Mandatory deductions** | Income tax, payroll taxes |
| **Voluntary deductions** | Health and life insurance, retirement savings, union dues |
| **Net pay** | Your paycheck |

### Finding gross pay
- **Salary:** yearly pay ÷ number of pay periods
- **Hourly:** rate × hours

A \$52,000 salary paid every two weeks is 52,000 ÷ 26 = \$2,000.

### Pretax deductions
A **pretax** deduction comes out **before** income tax is figured. So it lowers your taxable income. That's a reason to save: \$100 of pretax retirement savings lowers your take-home pay by **less than** \$100.

${steps({
  title: 'From gross pay to net pay',
  steps: [
    { title: 'Read the stub', body: 'Gross pay: \\$4,000. Federal tax: \\$262. State tax: \\$120. Social Security and Medicare: \\$298. Health insurance: \\$100. Retirement: \\$200.' },
    { title: 'Add mandatory deductions', body: '262 + 120 + 298 = \\$680' },
    { title: 'Add voluntary deductions', body: '100 + 200 = \\$300' },
    { title: 'Subtract both', body: '4,000 − 680 − 300 = \\$3,020' },
  ],
  answer: 'Net pay is \\$3,020, about 76% of gross pay.',
})}

### Budget with net pay
A **budget** is a plan for your income. Rent and food are paid from **net** pay, so a budget based on gross pay will run short.

In the simulation, raise the yearly pay slowly and watch the layers fill. Then compare what you save for retirement with how much take-home pay you give up.`,
      blocks: [
        sim('paycheck-lab'),
        sort('What is this line on the pay stub?', ['Gross pay', 'Mandatory deduction', 'Voluntary deduction', 'Net pay'],
          ['80 hours × $21', 0, 'It’s everything earned in the period.'],
          ['Social Security', 1, 'The law requires it.'],
          ['Retirement plan, 6%', 2, 'The employee chose to save it.'],
          ['State income tax', 1, 'It must be withheld where the state has this tax.'],
          ['Union dues', 2, 'The CED lists these with voluntary deductions.'],
          ['The amount sent to your bank', 3, 'It’s what’s left after all deductions.']),
      ],
      precheck: ask('Your job pays \\$3,000 a month. Which amount should your budget start from?',
        ['Your net pay, which is less than \\$3,000', 'Only net pay reaches you.'],
        ['\\$3,000', 'That’s gross pay. Taxes and other deductions come out first.'],
        ['Your yearly pay, \\$36,000', 'It’s also gross pay, and a monthly budget needs a monthly amount.'],
        ['Your total deductions', 'That money doesn’t reach you.']),
      checkpoints: [
        ask('Gross pay is \\$2,500. Mandatory deductions are \\$450, and voluntary deductions are \\$250. What is net pay?',
          ['\\$1,800', '2,500 − 450 − 250.'],
          ['\\$2,050', 'This subtracts only the mandatory deductions.'],
          ['\\$2,250', 'This subtracts only the voluntary deductions.'],
          ['\\$700', 'This is the total of the deductions.']),
        ask('Why does a \\$100 pretax retirement contribution lower take-home pay by less than \\$100?',
          ['It lowers taxable income, so less income tax is withheld', 'Part of the \\$100 would have gone to tax.'],
          ['The government adds the rest to your paycheck', 'Nothing is added. Less tax is taken.'],
          ['Retirement contributions are mandatory', 'They’re voluntary.'],
          ['It’s taken out after taxes', 'Then take-home pay would fall by the full \\$100.']),
      ],
      revisit: 'Net = gross − mandatory (income and payroll tax) − voluntary (insurance, retirement, dues). Pretax deductions lower taxable income. Build a budget on net pay.',
    },
    {
      id: '5.2.A–B',
      ced: '5.2.A–B',
      title: 'Risks and Insurance',
      minutes: 7,
      summary:
        'Insurance covers losses that happen by chance and can be estimated. There are personal, property and liability risks. You pay a premium, and you file a claim after a loss.',
      body: R`### What can be insured?
An **insurable risk** must be:

1. a possible **loss** caused by **chance**, such as a storm
2. **quantifiable:** the cost can be estimated
3. **predictable for a large group:** an insurer can estimate how often it happens

Losing money because your business idea was unpopular doesn't fit. It isn't due to chance alone, and it's hard to predict.

### Three kinds of insurable risk
| Risk | Loss to | Example |
|---|---|---|
| **Personal** | Your health or life | You break a leg |
| **Property** | Things you own | Hail damages your car |
| **Liability** | **Someone else** or their property | You hit a parked car |

One crash can involve all three.

### How it works
You pay a **premium**, and the policy gives you **coverage**. After a loss you file a **claim**. You pay the **deductible** first, and then the insurer pays up to the policy's limit.

### Types of insurance
| Type | Pays for |
|---|---|
| **Health** | Needed medical care, and some preventive care |
| **Auto** | Your car, and harm you cause to others |
| **Homeowner's** | Your home and belongings, and liability |
| **Renter's** | Your belongings and liability. The **landlord** insures the building. |
| **Life** | Money for your **beneficiaries** if you die |

An **extended warranty** on a phone or car is also a type of insurance.`,
      blocks: [
        sort('Personal, property or liability?', ['Personal', 'Property', 'Liability'],
          ['A fire destroys your furniture', 1, 'You lose things you own.'],
          ['Your dog bites a neighbor', 2, 'Someone else is hurt, and you may have to pay.'],
          ['You need surgery after a fall', 0, 'Your own health is affected.'],
          ['You back your car into a neighbor’s fence', 2, 'You damaged someone else’s property.'],
          ['A thief takes your bike', 1, 'It’s a loss of your property.'],
          ['An illness keeps you from working for a year', 0, 'It affects your health and your ability to earn.']),
      ],
      precheck: ask('A visitor slips on your icy steps and is hurt. Which type of risk is this for you?',
        ['Liability', 'Someone else was harmed, and you could be responsible.'],
        ['Property', 'Nothing you own was damaged.'],
        ['Personal', 'Your own health isn’t affected.'],
        ['It isn’t insurable', 'Homeowner’s and renter’s insurance can cover this.']),
      checkpoints: [
        ask('A pipe breaks in a rented apartment and ruins the tenant’s laptop. Which policy pays the tenant?',
          ['The tenant’s renter’s insurance', 'It covers the tenant’s own belongings.'],
          ['The landlord’s insurance on the building', 'It covers the building, not the tenant’s things.'],
          ['Life insurance', 'It pays beneficiaries after a death.'],
          ['Health insurance', 'It pays for medical care.']),
        ask('Your health plan has a \\$1,000 deductible. Then it pays 100% of covered costs. You have one \\$6,000 covered bill. How much do you pay, besides premiums?',
          ['\\$1,000', 'You pay the deductible, and the insurer pays the other \\$5,000.'],
          ['\\$6,000', 'You’d pay this without insurance.'],
          ['\\$5,000', 'This is the insurer’s share.'],
          ['\\$0', 'The deductible comes first.']),
      ],
      revisit: 'Insurable = chance, quantifiable, predictable. Personal (you), property (your things), liability (harm to others). Premium → coverage → claim → deductible first. Renter’s covers belongings, not the building.',
    },
    {
      id: '5.2.C',
      ced: '5.2.C',
      title: 'Choosing Coverage',
      minutes: 7,
      summary:
        'How much insurance to buy depends on the law, your tolerance for risk, your savings and who depends on you. A higher deductible means a lower premium but a bigger bill after a loss.',
      body: R`### Four questions
1. **Is it required?** Most states require auto **liability** insurance. Mortgage lenders require insurance on the home.
2. **What is your risk tolerance?** How much uncertainty can you accept?
3. **Who depends on you?** Dependents usually mean more life and health insurance.
4. **Could your savings pay the deductible?**

### The trade-off
| | Low deductible | High deductible |
|---|---|---|
| **Premium** | Higher | Lower |
| **Bill after a loss** | Smaller | Larger |
| **Fits** | Low risk tolerance, little savings | High risk tolerance, enough savings |

### Ways to lower a premium
Insurers charge less when a loss is less likely or less costly to them:

- Keep a **safe driving** record
- **Don't smoke** (life insurance)
- Choose a **higher deductible**

### Insurance fraud
Fraud is a **crime** for both sides. A **buyer** might report a fake theft. A **seller** might lie about what a policy covers.

### Writing a recommendation
**coverage** + **a fact about the person** + **why it fits**

"Priya should buy a large life insurance policy because two children depend on that income."

In the simulation, find the number of accidents where the two deductibles cost the same. Then lower the emergency savings.`,
      blocks: [sim('insurance-lab')],
      precheck: ask('Two plans cover the same car. Plan A has a \\$250 deductible, and Plan B has a \\$1,500 deductible. Which plan usually has the lower premium?',
        ['Plan B', 'You accept more of each loss, so the insurer charges less.'],
        ['Plan A', 'The insurer pays more of each loss, so it charges more.'],
        ['They cost the same', 'The deductible affects the premium.'],
        ['The one bought by the younger driver', 'The question is about deductibles for the same car and driver.']),
      checkpoints: [
        ask('Plan A costs \\$700 a year with a \\$1,000 deductible. Plan B costs \\$1,000 a year with a \\$400 deductible. With one large claim in a year, which plan costs less in total?',
          ['Plan B, by \\$300', 'A: 700 + 1,000 = 1,700. B: 1,000 + 400 = 1,400.'],
          ['Plan A, by \\$300', 'This compares only the premiums.'],
          ['Plan B, by \\$600', 'This compares only the deductibles.'],
          ['They cost the same', 'The totals are \\$1,700 and \\$1,400.']),
        ask('Which person most needs life insurance?',
          ['A parent whose income supports three children', 'The payment would replace income the children need.'],
          ['A student with no dependents and no debts', 'No one relies on this person’s income.'],
          ['A retired person whose children support themselves', 'There’s little income to replace.'],
          ['A child who has a savings account', 'No one relies on a child’s income.']),
      ],
      revisit: 'Ask: required? risk tolerance? dependents? savings? High deductible = low premium + bigger bill later. Safe habits lower premiums. Fraud by a buyer or a seller is a crime.',
    },
    {
      id: '5.2.D',
      ced: '5.2.D',
      title: 'Protecting Yourself from Fraud',
      minutes: 5,
      summary:
        'Scammers and predatory lenders use pressure and deception. Slow down, compare offers, check who you’re dealing with, protect your information and freeze your credit if you need to.',
      body: R`### Know the threats
| Threat | What it looks like |
|---|---|
| **Predatory lending** | Deception and pressure to sign a loan with bad terms |
| **Phishing** | A fake message that asks for passwords or account numbers |
| **Identity theft** | Someone uses your information to borrow or buy |
| **Online scams** | Fake stores, jobs, prizes or investments |

### Before you sign a loan
1. **Compare** terms from several lenders.
2. **Don't let anyone rush you.**
3. Ask a **nonprofit credit counselor**.

### Against fraud
- **Check the offer.** Contact the company with a number from its own website, not from the message.
- **Don't share** personal or financial information under pressure.
- **Freeze your credit.** Then lenders can't see your credit report, so it's hard for a thief to open an account in your name.
- **Get legal aid** if you've been scammed.

### Warning signs
"Act now." "Guaranteed profit." "Pay with gift cards." "Don't tell anyone."

### A freeze has limits
It stops most **new** accounts. It doesn't stop someone from using a card you **already** have. Check your statements for that.`,
      blocks: [
        sort('Safe step or warning sign?', ['Safe step', 'Warning sign'],
          ['“Your account closes in 10 minutes. Send your password now.”', 1, 'It uses pressure and asks for a password.'],
          ['You call the bank with the number on your card', 0, 'You know this number is real.'],
          ['“Guaranteed 30% return with no risk”', 1, 'High returns always come with risk.'],
          ['You compare the terms of loans from three lenders', 0, 'This helps you spot a bad deal.'],
          ['A lender says you must sign before you read the terms', 1, 'Pressure to sign is a sign of predatory lending.'],
          ['You freeze your credit after a data leak', 0, 'It makes opening accounts in your name hard.']),
      ],
      precheck: ask('A text says it’s from your bank and asks you to “confirm” your PIN with a link. What should you do?',
        ['Don’t use the link. Call the bank with the number on your card', 'This checks the message without giving information to a scammer.'],
        ['Reply and ask if it’s real', 'A scammer would say yes.'],
        ['Open the link but enter only half the PIN', 'The link itself can be harmful.'],
        ['Send the PIN quickly so the account stays open', 'Banks don’t ask for your PIN by text.']),
      checkpoints: [
        ask('A thief has your Social Security number. Which action best stops new loans in your name?',
          ['Freezing your credit', 'Lenders can’t check your report, so they usually won’t approve a new loan.'],
          ['Changing your email password', 'It’s a good idea, but it doesn’t stop loans.'],
          ['Closing your savings account', 'The thief wants to borrow in your name, not use that account.'],
          ['Buying an extended warranty', 'It covers product repairs.']),
        ask('Which lender’s behavior is the clearest sign of predatory lending?',
          ['It says the offer ends in one hour and won’t explain the fees', 'It combines pressure and deception.'],
          ['It asks for proof of income', 'Responsible lenders check that you can repay.'],
          ['It charges interest', 'Almost all lenders charge interest.'],
          ['It gives you the terms in writing to take home', 'This lets you compare.']),
      ],
      revisit: 'Pressure is the main warning sign. Loans: compare, don’t rush, ask a nonprofit counselor. Fraud: check the source, don’t share information, freeze your credit, get legal aid. A freeze stops new accounts, not old ones.',
    },
    {
      id: '5.3.A.1–3',
      ced: '5.3.A',
      title: 'Paying for College and a Home',
      minutes: 9,
      summary:
        'College is usually paid for with savings, grants, scholarships, work-study and loans. A home is usually paid for with a down payment and a mortgage. The loan’s size, length and rate set the monthly payment.',
      body: R`### Paying for education
| Source | Pay it back? |
|---|---|
| **Savings** | No, it's your money |
| **Grants** and **scholarships** | No |
| **Work-study** | No, you earn it by working |
| **Student loans** | **Yes, with interest** |

Use money you don't repay first.

**Federal loans** often have **lower rates** and **better repayment terms** than private loans. Some are **subsidized**, which means the government pays part of the cost, such as the interest while you study.

What to study and where depend on your **career goals** and your **available funding**.

### Rent or buy?
| Rent | Buy |
|---|---|
| Easier to move | You build ownership (equity) |
| The landlord pays for repairs | You pay for repairs, tax and insurance |
| Small amount due at the start | Needs a down payment and loan approval |

Neither is always better. It depends on your plans, preferences and money.

### Mortgages
$$\text{loan} = \text{price} - \text{down payment}$$

Three things raise the **monthly payment**: a **larger loan**, a **higher rate**, and a **shorter** repayment period.

A longer period lowers the payment but raises the **total interest**.

- **Fixed rate:** stays the same
- **Adjustable rate:** can go up or down

${steps({
  title: 'Two ways to repay \\$240,000 at 6%',
  steps: [
    { title: 'Over 30 years', body: 'The payment is \\$1,439 a month. In total: 1,439 × 360 = \\$518,040.' },
    { title: 'Over 15 years', body: 'The payment is \\$2,025 a month. In total: 2,025 × 180 = \\$364,500.' },
    { title: 'Compare', body: 'The 15-year loan costs \\$586 more each month but saves about \\$153,500 in total.' },
    { title: 'Decide', body: 'It’s the better choice only if the household can pay \\$2,025 every month and still save for emergencies.' },
  ],
  answer: 'Shorter loan: higher payment, much less interest.',
})}`,
      blocks: [sim('mortgage-lab')],
      precheck: ask('Two mortgages have the same loan amount and rate. One lasts 15 years, and the other lasts 30. Which is true?',
        ['The 30-year loan has a lower payment but more total interest', 'You repay more slowly, so you owe interest for longer.'],
        ['The 30-year loan has a higher payment', 'Spreading the loan over more months lowers each payment.'],
        ['The 15-year loan has more total interest', 'You borrow for less time, so you pay less interest.'],
        ['Both have the same total interest', 'Interest is charged for each month you owe.']),
      checkpoints: [
        ask('A student needs \\$12,000 for a year of college. Which list is the best order for paying?',
          ['Grants and scholarships, then work-study, then federal loans, then private loans', 'It starts with money you don’t repay and ends with the least favorable terms.'],
          ['Private loans, then federal loans, then grants', 'Loans must be repaid with interest, so they shouldn’t come first.'],
          ['Federal loans, then scholarships, then savings', 'Scholarships don’t need to be repaid, so use them before a loan.'],
          ['Private loans only, because one lender is simpler', 'Federal loans usually have better terms.']),
        ask('A buyer pays 20% down on a \\$250,000 home. How much must they borrow?',
          ['\\$200,000', '250,000 − 50,000 = 200,000.'],
          ['\\$50,000', 'This is the down payment.'],
          ['\\$230,000', 'This subtracts \\$20,000, not 20%.'],
          ['\\$300,000', 'The down payment lowers the loan.']),
      ],
      revisit: 'College: free money first, then federal loans, then private. Home: down payment + mortgage. Bigger loan, higher rate or shorter period → higher payment. Longer period → more total interest.',
    },
    {
      id: '5.3.A.4–7',
      ced: '5.3.A',
      title: 'Retirement, Family Goals and Giving',
      minutes: 5,
      summary:
        'Retirement income usually comes from several sources. Sharing goals helps families avoid conflict, and automatic saving makes it easier to reach them. Giving should match your goals and the group’s mission.',
      body: R`### Four sources of retirement income
1. **Social Security** (in the U.S.)
2. **Employer plans**
3. **Personal investments**
4. **Continued work**

When to retire and where to live depend on your **preferences**, your **health** and your **funding**.

### Families with shared money
Couples who combine their finances can avoid conflict if they **talk about long-term goals** and share information early.

### Make saving automatic
It's hard to save money that you can see and spend. Two tools help:

- **Payroll deduction** sends money to your retirement account before you're paid.
- **Automated savings plans** move money on a set day.

You decide once, and it happens every month.

### Employer match
Some employers add money when you save. If yours matches 100% of the first 4% of your pay, save at least 4%. Otherwise you give up part of your pay.

### Charitable giving
| Type | Meaning |
|---|---|
| **One-time** | A single gift |
| **Recurring** | A regular gift, such as monthly |
| **Legacy** | Money or property given through a will |

Choose a **nonprofit** whose **mission** and **impact** fit your goals. A gift may also lower your taxes through a **deduction**.`,
      blocks: [
        sort('Which goal does it support best?', ['Education', 'Housing', 'Retirement', 'Giving'],
          ['Leave part of your money to a museum in your will', 3, 'This is a legacy gift.'],
          ['Save for a down payment', 1, 'It lowers the mortgage you’ll need.'],
          ['Apply for a grant and work-study', 0, 'Both help to pay for college.'],
          ['Have 6% of each paycheck sent to your employer’s plan', 2, 'This is payroll deduction for a retirement account.'],
          ['Send $15 a month to an animal shelter', 3, 'This is a recurring donation.']),
      ],
      precheck: ask('Why does payroll deduction help people save?',
        ['The money is saved before they can spend it', 'It removes a barrier to saving, because there’s no monthly decision.'],
        ['It guarantees a high return', 'The return depends on the investment.'],
        ['It replaces Social Security', 'They’re separate sources.'],
        ['It raises gross pay', 'Gross pay stays the same.']),
      checkpoints: [
        ask('An employer matches 100% of what you save, up to 5% of pay. You earn \\$40,000 and save 3%. How much match do you miss each year?',
          ['\\$800', 'You miss 2% of 40,000. The match would be 2,000 and you get 1,200.'],
          ['\\$2,000', 'This is the full match. You do get part of it.'],
          ['\\$1,200', 'This is the match you get.'],
          ['\\$0', 'You save less than 5%, so you miss part of the match.']),
        ask('What’s the best first step for a couple that plans to combine finances?',
          ['Share their income, debts and long-term goals with each other', 'Talking about goals early lowers the chance of conflict.'],
          ['Hide old debts to avoid an argument', 'Hidden debts often cause more conflict later.'],
          ['Let one person make all the decisions', 'Goals should be discussed and shared.'],
          ['Put all their money in one stock', 'This is risky, and it ignores their goals.']),
      ],
      revisit: 'Retirement income: Social Security, employer plan, investments, work. Automate saving. Take the full employer match. Couples: share goals early. Giving: one-time, recurring, legacy, and it may be deductible.',
    },
    {
      id: '5.3.B',
      ced: '5.3.B',
      title: 'What Changes Your Return',
      minutes: 9,
      summary:
        'Time and compounding raise your balance. Fees, taxes, inflation and behavioral biases reduce what you keep. Assets with higher expected returns have higher risk.',
      body: R`### Where to put the money
| Asset | Risk | Expected return |
|---|---|---|
| **Insured savings, CDs** | Lowest | Lowest |
| **Bonds** | Lower | Lower |
| **Mutual funds** | Depends on what they hold | Depends |
| **Individual stocks** | High | Higher |

A **mutual fund** pools money from many people to buy many stocks or bonds.

### What helps: time
With **compounding**, you earn returns on past returns. So the first years you save matter most.

### What takes some away
| Cost | Example |
|---|---|
| **Fees** | Trading, management or advice |
| **Taxes** | On interest, dividends and capital gains |
| **Inflation** | Each dollar buys less |

**Nominal return** is the number you see. **Real return** takes out inflation:

$$\text{real return} \approx \text{nominal} - \text{inflation}$$

You need a **broker** to buy stocks or bonds. **Discount brokers** charge less but give less advice than **full-service** firms.

${steps({
  title: 'What did the investment really earn?',
  steps: [
    { title: 'Read the facts', body: 'A fund grows 7%. Its fee is 1%. Inflation is 3%.' },
    { title: 'Take off the fee', body: '7% − 1% = 6%' },
    { title: 'Take off inflation', body: '6% − 3% = about 3%' },
    { title: 'Say what it means', body: 'Purchasing power grew about 3%, before any tax on the gain.' },
  ],
  answer: 'A real return of about 3%',
})}

### What people do wrong
- **Overconfidence:** "I know this stock will rise." It leads to too much risk.
- **Loss aversion:** losses feel worse than gains feel good, so people **sell too early** after a drop and turn a temporary loss into a real one.

In the simulation, let Ana and Ben start 10 years apart. Then add a 1% fee.`,
      blocks: [
        sim('early-lab'),
        sort('What is affecting the return?', ['Fees', 'Taxes', 'Inflation', 'Bias'],
          ['A fund keeps 1% of your balance each year', 0, 'This is a management fee.'],
          ['You sell in a panic one week after prices fall', 3, 'This is loss aversion.'],
          ['Prices rise 4% while your account earns 3%', 2, 'Your money buys less than before.'],
          ['Part of your dividends goes to the government', 1, 'Investment income is often taxed.'],
          ['You put everything in one stock because you “can’t be wrong”', 3, 'This is overconfidence.'],
          ['A broker charges $50 for each trade', 0, 'This is a transaction fee.']),
      ],
      precheck: ask('A savings account pays 2%, and inflation is 3%. What happens to your purchasing power?',
        ['It falls by about 1% a year', 'The balance grows more slowly than prices.'],
        ['It rises by 2% a year', 'This ignores inflation.'],
        ['It rises by 5% a year', 'Inflation is subtracted, not added.'],
        ['It doesn’t change', 'It would stay the same only if both rates were equal.']),
      checkpoints: [
        ask('Two people save \\$200 a month until age 65 and earn 7% a year. One starts at 25, and the other starts at 35. How do their balances compare?',
          ['The earlier saver has more than twice as much', 'About \\$525,000 compared with \\$244,000. Ten extra years give growth more time to compound.'],
          ['The earlier saver has \\$24,000 more', 'This counts only the extra deposits and leaves out growth.'],
          ['They have the same amount', 'They save the same each month, but not for the same time.'],
          ['The later saver has more', 'The later saver has fewer deposits and less growth.']),
        ask('Prices drop 15%. An investor who won’t need the money for 25 years sells everything. Which bias is this?',
          ['Loss aversion', 'Fear of losses leads to selling early and missing a possible recovery.'],
          ['Overconfidence', 'An overconfident investor would take too much risk.'],
          ['Compounding', 'This is how returns grow, not a bias.'],
          ['Diversification', 'This is a strategy for lowering risk.']),
      ],
      revisit: 'Early start + compounding = growth. Fees, taxes and inflation reduce it. Real return ≈ nominal − inflation. Higher expected return means higher risk. Biases: overconfidence, loss aversion.',
    },
    {
      id: '5.3.C',
      ced: '5.3.C',
      title: 'Recommending a Plan',
      minutes: 8,
      summary:
        'Match assets to the goal, the time horizon and the person’s tolerance for risk. A long horizon can handle more risk because there’s time to recover. Diversify, and compare results with a benchmark.',
      body: R`### Five facts to collect
1. How much is **needed**?
2. How much can they **save** each pay period?
3. When is it needed? (**time horizon**)
4. What is their **risk tolerance**?
5. What **return** can each asset be expected to earn?

### Time horizon
| Need the money in | Usually fits | Why |
|---|---|---|
| **Under about 5 years** | Insured savings, CDs | You might have to sell during a drop |
| **Decades** | More stocks and stock funds | There's time to recover |

### Risk tolerance
**Low:** insured savings and CDs, with a lower return. **High:** more stocks and stock funds.

If the two **disagree**, be careful. A person who loves risk still shouldn't put next year's tuition in stocks.

### Diversification
**Diversification** means spreading money over assets with different risks and returns. One failure then hurts less. It **lowers** risk but can't remove it: in a crash, many assets fall together.

### Getting help
Compare advisors by **license**, **certifications**, **education**, **experience** and **cost**.

### Is the plan working?
Compare results with a **benchmark**, such as a stock or bond **index**. A 6% gain is weak if the index gained 11%.

${steps({
  title: 'Recommend a plan for Sam',
  steps: [
    { title: 'Read the case', body: 'Sam is 30 and wants \\$20,000 for a down payment in 2 years. Sam also wants to retire at 65, and accepts some risk.' },
    { title: 'Goal 1: home, 2 years', body: 'The horizon is short. Use insured savings or a 2-year CD, because a drop could delay the purchase.' },
    { title: 'Goal 2: retirement, 35 years', body: 'The horizon is long. Use the employer’s plan with a diversified mix that is mostly stock funds.' },
    { title: 'Check the plan', body: 'Compare the fund with an index once a year. Move toward safer assets as retirement gets closer.' },
  ],
  answer: 'One person can need two different plans, because each goal has its own time horizon.',
})}

In the simulation, put 100% in stocks. Find how many years you need to catch up with savings after a crash in year 3.`,
      blocks: [
        sim('mix-lab'),
        sort('Safer assets or more stocks?', ['Mostly safe assets', 'Mostly stocks'],
          ['Tuition due in 10 months', 0, 'There’s no time to recover from a drop.'],
          ['Retirement in 38 years, high risk tolerance', 1, 'Both the horizon and the tolerance fit stocks.'],
          ['An emergency fund', 0, 'You might need it at any time.'],
          ['College for a newborn, in 18 years, with some risk accepted', 1, 'The horizon is long. Move to safer assets later.'],
          ['A down payment next year', 0, 'You may have to sell when prices are low.']),
      ],
      precheck: ask('Why can someone with a long time horizon usually take more risk?',
        ['There’s time for prices to recover after a drop', 'They don’t have to sell while prices are low.'],
        ['Stocks can’t fall over long periods', 'They can. Recovery is likely, not certain.'],
        ['Long-term investments have no fees', 'Fees still apply.'],
        ['Inflation stops after 10 years', 'Inflation continues.']),
      checkpoints: [
        ask('Lena will need \\$15,000 for tuition in one year and has a high risk tolerance. What’s the best recommendation?',
          ['An insured savings account or a one-year CD', 'The short horizon matters more than the tolerance for risk here.'],
          ['Individual stocks, because Lena likes risk', 'A drop just before tuition is due would be a serious problem.'],
          ['A 30-year retirement fund', 'The horizon doesn’t match the goal.'],
          ['One company’s stock, to grow faster', 'It’s the riskiest choice, and it isn’t diversified.']),
        ask('A mutual fund rose 6% last year. A similar stock index rose 9%. What is the best conclusion?',
          ['The fund did worse than its benchmark', 'It gained less than the index that it’s compared with.'],
          ['The fund did well because 6% is positive', 'A gain means little without a benchmark.'],
          ['The index is riskier, so it can’t be compared', 'A similar index is a normal benchmark.'],
          ['The fund lost 3% of its value', 'It gained 6%. It was 3 points behind.']),
      ],
      revisit: 'Match assets to the goal: short horizon → insured savings and CDs; long horizon → more stocks. Diversify to lower risk. Compare advisors by license, education, experience and cost. Judge results against an index.',
    },
  ],
};

export default pack;
