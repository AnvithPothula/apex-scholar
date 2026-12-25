/**
 * AP Macroeconomics Unit 4: Financial Sector — study pack.
 *
 * Written against the AP Macroeconomics CED (topics 4.1–4.7, MEA-3, POL-1,
 * POL-2, MKT-3, MKT-4), including its change to ample reserves: open market
 * operations move interest rates when reserves are limited, and administered
 * rates (interest on reserves) do when they are ample. Money measures follow
 * the Federal Reserve's H.6 release, which has counted savings deposits in M1
 * since 2020. All banks and economies are invented and were recomputed.
 *
 * The textbook map marks Dan McCreary's Economics chapter 10 as strong.
 * bank-lab is based on its Fractional Reserve Money Multiplier MicroSim and
 * adas-lab on its Aggregate Demand and Supply MicroSim (CC BY-NC-SA 4.0); see
 * `credits`. interest-lab and reserve-lab are our own.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const plot = (title, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction: 'tap the events in the order they happen', events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-macroeconomics/unit-4',
  subject: 'AP Macroeconomics',
  unit: 'Unit 4: Financial Sector',
  examWeight: '18–23% of the exam',
  intro:
    'How banks create money, what sets interest rates, and how a central bank steers the economy. Three graphs matter here: the money ' +
    'market, the reserve market and the loanable funds market. Know which interest rate goes on each.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Economics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/economics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The banking simulation is based on its Fractional Reserve Money Multiplier MicroSim, and the AD–AS simulation on its Aggregate Demand and Supply MicroSim.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: 'MEA-3.A',
      title: 'Financial Assets',
      minutes: 6,
      summary:
        'People can hold wealth as money, bonds or stocks. The assets differ in liquidity, return and risk. When interest rates rise, the price of ' +
        'bonds that already exist falls.',
      body: String.raw`### Three things to compare
| Attribute | The question it answers |
|---|---|
| **Liquidity** | How quickly can I spend it without losing value? |
| **Rate of return** | How much does it earn? |
| **Risk** | How likely am I to lose money? |

### Three kinds of asset
- **Money** (cash and **demand deposits**, such as a checking account) is the most liquid. It earns little or nothing.
- **Bonds** are loans to a government or a firm. They pay **interest**.
- **Stocks** are **equity**: a share of ownership. They have no promised return.

### The cost of holding money
The **opportunity cost** of holding money is the **interest** you could have earned on another asset, such as a bond. When interest rates rise, holding cash costs more, so people hold less of it.

### Bond prices and interest rates
**They move in opposite directions.** A bond promises **fixed** payments. If new bonds pay more, nobody will buy your old one unless you lower its price.

${steps({
        title: 'A bond pays \\$1,050 in one year. New bonds pay 5%. What happens to its price if rates rise to 10%?',
        steps: [
          { title: 'Price at 5%', body: 'A buyer wants 5%, so the price is $1050 \\div 1.05 = 1000$ dollars.' },
          { title: 'Price at 10%', body: 'Now a buyer wants 10%, so the price is $1050 \\div 1.10 \\approx 955$ dollars.' },
          { title: 'Why', body: 'The bond still pays \\$1,050. The only way to give the buyer a higher return is a lower price.' },
        ],
        answer: 'The price falls from \\$1,000 to about \\$955.',
      })}

Drag the slider to change the payment. The curve always slopes down.

${graph({ title: 'Price of a bond that pays C dollars in one year', x: [0, 12], y: [880, 1110], xLabel: 'Market interest rate (%)', yLabel: 'Price ($)', curves: [{ expr: 'C/(1+x/100)', label: 'Bond price' }], params: { C: { min: 1000, max: 1100, value: 1050, step: 10, label: 'Payment in one year' } } })}

This applies to **previously issued** bonds. A new bond is sold at today’s rate.`,
      blocks: [sort('Which asset is it?', ['Money', 'Bond', 'Stock'],
        ['A share of ownership in a company', 'Stock', 'Ownership is equity.'],
        ['The balance in a checking account', 'Money', 'Demand deposits can be spent at once.'],
        ['A loan to the government with fixed interest', 'Bond', 'The government is the borrower.'],
        ['The most liquid of the three', 'Money', 'It is already a means of payment.'],
        ['Its price falls when market interest rates rise, because its payments are fixed', 'Bond', 'Price and interest rate move in opposite directions.'])],
      precheck: ask('Interest rates rise. What happens to the price of a bond issued last year?',
        ['It falls', 'Its fixed payments look worse next to new bonds.'],
        ['It rises', 'That happens when rates fall.'],
        ['It stays the same, because its payments are fixed', 'The payments are fixed. The price buyers will pay isn’t.'],
        ['It becomes zero', 'It still pays money, so it still has value.']),
      checkpoints: [
        ask('What is the opportunity cost of keeping \\$1,000 in cash for a year?',
          ['The interest it could have earned in a bond', 'Interest is what you give up to stay liquid.'],
          ['The full \\$1,000', 'You still have the \\$1,000.'],
          ['Zero, because cash is safe', 'Safety doesn’t remove the lost interest.'],
          ['The price of the goods you will buy later', 'Opportunity cost is the best alternative use of the money now.']),
        ask('Which list goes from most liquid to least liquid?',
          ['Cash, bonds, a house', 'A bond can be sold fairly quickly. A house takes much longer.'],
          ['A house, cash, bonds', 'A house is the hardest of the three to spend.'],
          ['Bonds, a house, cash', 'Cash is the most liquid.'],
          ['A house, bonds, cash', 'This is the reverse order.']),
      ],
      revisit: 'Liquidity, return, risk. Money is the most liquid and earns the least. The opportunity cost of holding money is interest. Bond prices and interest rates move in opposite directions.',
    },
    {
      id: '4.2',
      ced: 'MEA-3.B',
      title: 'Nominal and Real Interest Rates',
      minutes: 6,
      summary:
        'The nominal rate is what the loan says. The real rate is what it is worth after inflation. Lenders set the nominal rate from expected ' +
        'inflation; the real rate actually earned depends on what inflation turns out to be.',
      body: String.raw`### Two rates
- **Nominal interest rate:** the rate paid on a loan, **not** adjusted for inflation.
- **Real interest rate:** the rate adjusted for inflation. It measures **purchasing power**.

### Before the loan and after it
**Before**, lenders and borrowers can only guess inflation:

$$\begin{aligned}\text{nominal} = {} & \text{expected real rate} \\ & + \text{expected inflation}\end{aligned}$$

**Afterwards**, use the inflation that really happened:

$$\text{real} = \text{nominal} - \text{actual inflation}$$

${steps({
        title: 'A lender wants a 3% real return and expects 4% inflation. Inflation turns out to be 6%. Who gains?',
        steps: [
          { title: 'Set the nominal rate', body: '$3 + 4 = 7$, so the loan charges 7%.' },
          { title: 'Find the real rate earned', body: '$7 - 6 = 1$, so the lender earns only 1% in real terms.' },
          { title: 'Compare', body: 'The lender wanted 3% and got 1%.' },
          { title: 'Decide', body: 'The borrower repays with dollars that buy less than expected.' },
        ],
        answer: 'The borrower gains and the lender loses, because inflation was higher than expected.',
      })}

### Who gains from a surprise?
| Inflation is | Real rate is | Who gains |
|---|---|---|
| **Higher** than expected | Lower than planned | Borrowers |
| **Lower** than expected | Higher than planned | Lenders |
| **Exactly** as expected | As planned | Neither |

A **negative** real rate is possible. At 2% nominal and 5% inflation, the real rate is $-3\%$.

If everyone expects **more inflation**, nominal rates rise by about the same amount, and the expected real rate doesn’t change.`,
      blocks: [sort('Who gains?', ['Borrower', 'Lender', 'Neither'],
        ['Expected inflation 2%, actual 5%', 'Borrower', 'The loan is repaid with cheaper dollars.'],
        ['Expected inflation 6%, actual 3%', 'Lender', 'The real rate earned is higher than planned.'],
        ['Expected inflation 4%, actual 4%', 'Neither', 'The real rate is the one they agreed on.'],
        ['Expected inflation 1%, prices fall instead', 'Lender', 'The dollars repaid buy more than expected.'],
        ['A central bank causes surprise inflation', 'Borrower', 'Unexpected inflation lowers the real rate.'])],
      precheck: ask('A savings account pays 5% and inflation is 3%. What is the real interest rate?',
        ['2%', '5 − 3 = 2.'],
        ['8%', 'That adds inflation. You subtract it to find the real rate.'],
        ['15%', 'The rates aren’t multiplied.'],
        ['5%', 'That is the nominal rate.']),
      checkpoints: [
        ask('Lenders want a 2% real return. Expected inflation rises from 3% to 5%. What happens to the nominal rate?',
          ['It rises from 5% to 7%', 'Nominal = expected real + expected inflation.'],
          ['It stays at 5%', 'Then the expected real rate would fall to 0%.'],
          ['It falls from 5% to 3%', 'Higher expected inflation raises nominal rates.'],
          ['It rises from 2% to 5%', 'The nominal rate already included 3% inflation.']),
        ask('A loan has a 6% nominal rate. Inflation was expected to be 2% and was 7%. What real rate did the lender earn?',
          ['−1%', '6 − 7 = −1. The money repaid buys less than the money lent.'],
          ['4%', 'That is the expected real rate.'],
          ['13%', 'That adds actual inflation.'],
          ['1%', 'The subtraction is in the wrong order.']),
      ],
      revisit: 'Before: nominal = expected real + expected inflation. After: real = nominal − actual inflation. Inflation higher than expected helps borrowers. Lower than expected helps lenders.',
    },
    {
      id: '4.3',
      ced: 'MEA-3.C',
      title: 'Money: Functions and Measures',
      minutes: 7,
      summary:
        'Money is anything accepted as payment. It is a medium of exchange, a unit of account and a store of value. The monetary base, M1 and M2 ' +
        'count it in different ways.',
      body: String.raw`### Three functions
| Function | What it means | Example |
|---|---|---|
| **Medium of exchange** | You pay with it | Buying lunch |
| **Unit of account** | Prices are stated in it | A \$12 price tag |
| **Store of value** | It keeps value over time | Saving \$50 for next month |

High **inflation** damages the third function first.

### Three measures
- **Monetary base (M0 or MB)** = currency in circulation + **bank reserves**
- **M1** = currency in circulation + demand deposits + other very liquid deposits, including savings
- **M2** = M1 + small time deposits (under \$100,000) + retail money market funds

**Careful with savings deposits.** The Federal Reserve moved them from M2 to **M1** in 2020. Older questions put them in M2. If a question gives its own definition or table, use that.

Two things that are **never** in M1 or M2: **bank reserves**, and **credit cards** (a card is a loan, not money). Reserves count only in the base.

${steps({
        title: 'Currency 2,300, demand deposits 5,000, savings 10,000, small time deposits 1,000, money funds 1,700, reserves 3,200',
        steps: [
          { title: 'Monetary base', body: 'Currency plus reserves: $2{,}300 + 3{,}200 = 5{,}500$' },
          { title: 'M1', body: 'Currency, demand deposits and savings: $2{,}300 + 5{,}000 + 10{,}000 = 17{,}300$' },
          { title: 'M2', body: 'Add small time deposits and money funds: $17{,}300 + 1{,}000 + 1{,}700 = 20{,}000$' },
        ],
        answer: 'In billions of dollars: base 5,500, M1 17,300, M2 20,000.',
      })}

### Moving money around
If you withdraw \$100 from checking, **M1 doesn’t change**. Deposits fall by \$100 and currency in circulation rises by \$100. The base doesn’t change either: the bank’s reserves fall and currency rises.

If you move \$100 from checking into a small time deposit, **M1 falls** and **M2 stays the same**.`,
      blocks: [sort('Which function of money?', ['Medium of exchange', 'Unit of account', 'Store of value'],
        ['Paying a bus fare with coins', 'Medium of exchange', 'Money changes hands for a service.'],
        ['Comparing two phones by their prices', 'Unit of account', 'Money is the measure of value.'],
        ['Keeping $200 in a drawer for a trip in June', 'Store of value', 'It holds purchasing power until later.'],
        ['A company reports its yearly sales in dollars', 'Unit of account', 'Dollars are the measure here.'],
        ['A farmer sells corn for cash and buys shoes with it', 'Medium of exchange', 'Money avoids a direct trade of corn for shoes.'],
        ['Prices double in a month, so savings buy half as much', 'Store of value', 'Inflation has damaged this function.'])],
      precheck: ask('Which of these is counted in the monetary base but not in M1?',
        ['Bank reserves', 'The base is currency in circulation plus reserves.'],
        ['Currency in circulation', 'It is counted in both.'],
        ['Demand deposits', 'They are in M1 and not in the base.'],
        ['Small time deposits', 'They are in M2.']),
      checkpoints: [
        ask('You withdraw \\$500 in cash from your checking account. What happens to M1?',
          ['No change', 'Deposits fall by \\$500 and currency in circulation rises by \\$500.'],
          ['It falls by \\$500', 'You still hold the money, as cash.'],
          ['It rises by \\$500', 'The cash replaces a deposit.'],
          ['It rises by \\$500 times the money multiplier', 'Taking cash out doesn’t expand lending.']),
        ask('Currency is \\$400 billion, demand and other liquid deposits are \\$1,600 billion and reserves are \\$300 billion. What are the base and M1?',
          ['Base \\$700 billion, M1 \\$2,000 billion', '400 + 300 = 700, and 400 + 1,600 = 2,000.'],
          ['Base \\$700 billion, M1 \\$2,300 billion', 'Reserves aren’t part of M1.'],
          ['Base \\$2,000 billion, M1 \\$700 billion', 'The two are switched.'],
          ['Base \\$400 billion, M1 \\$1,600 billion', 'The base also has reserves, and M1 also has currency.']),
      ],
      revisit: 'Medium of exchange, unit of account, store of value. Base = currency + reserves. M1 = currency + demand and other liquid deposits. M2 = M1 + small time deposits + retail money funds. Withdrawing cash doesn’t change M1.',
    },
    {
      id: '4.4',
      ced: 'POL-2.A',
      title: 'Banking and the Expansion of the Money Supply',
      minutes: 10,
      summary:
        'Banks keep a fraction of deposits as reserves and lend the rest. Each loan becomes a new deposit, so lending creates money. The most it can ' +
        'grow is excess reserves times one over the required reserve ratio.',
      body: String.raw`### A bank’s balance sheet
Banks list what they **own** and what they **owe**. The two sides are equal.

| Assets (owns) | Liabilities (owes) |
|---|---|
| Reserves \$80 | Demand deposits \$500 |
| Loans \$420 | |

A **loan is an asset** to the bank, because the borrower owes the bank. A **deposit is a liability**, because the bank owes the depositor.

### Fractional reserves
Banks keep only a **fraction** of deposits.

- **Required reserves** = required ratio × deposits
- **Excess reserves** = total reserves − required reserves

Only **excess** reserves can be lent out, so they are the basis of expansion.

### The money multiplier
$$\text{max multiplier} = \frac{1}{\text{required ratio}}$$

In general, the money multiplier is the ratio of the **money supply** to the **monetary base**.

${steps({
        title: 'Use the balance sheet above with a 10% required ratio. How much can be lent?',
        steps: [
          { title: 'Required reserves', body: '$0.10 \\cdot 500 = 50$ dollars' },
          { title: 'Excess reserves', body: '$80 - 50 = 30$ dollars' },
          { title: 'This bank alone', body: 'It can lend \\$30, its excess reserves.' },
          { title: 'The whole banking system', body: 'Multiplier $1 \\div 0.10 = 10$, so the money supply can grow by $30 \\cdot 10 = 300$ dollars.' },
        ],
        answer: 'One bank can lend \\$30. All banks together can create up to \\$300.',
      })}

**One bank or the whole system?** This is the most common mistake in the unit. Read the question twice.

### Where did the new deposit come from?
| \$1,000 comes from | Change in the money supply at 10% |
|---|---|
| **A customer’s cash** | Up to **\$9,000**: the cash was already money, so only the loans are new |
| **The central bank**, buying a bond | Up to **\$10,000**: the \$1,000 is new money too |

Check both in the simulation.

### Why the real result is smaller
The simple multiplier is a **maximum**. It overstates the change when:
- banks **keep excess reserves**
- the public **holds more cash** and deposits less`,
      blocks: [sim('bank-lab'), sort('Asset or liability for the bank?', ['Asset', 'Liability'],
        ['A car loan to a customer', 'Asset', 'The customer owes the bank.'],
        ['A checking account balance', 'Liability', 'The bank owes it to the customer.'],
        ['Cash in the vault', 'Asset', 'The bank owns its reserves.'],
        ['Government bonds that the bank bought', 'Asset', 'The government owes the bank.'],
        ['A savings account balance', 'Liability', 'It is another kind of deposit.'])],
      precheck: ask('A bank has \\$200 in deposits and \\$50 in reserves. The required ratio is 20%. What are its excess reserves?',
        ['\\$10', 'Required reserves are 0.20 × 200 = 40, and 50 − 40 = 10.'],
        ['\\$40', 'Those are the required reserves.'],
        ['\\$50', 'Those are total reserves.'],
        ['\\$150', 'That is deposits minus reserves.']),
      checkpoints: [
        ask('A customer deposits \\$200 in cash. The required ratio is 20% and banks lend all excess reserves. What is the maximum change in the money supply?',
          ['\\$800', 'Excess reserves are \\$160, and 160 × 5 = 800.'],
          ['\\$1,000', 'That counts the \\$200 of cash, which was already money.'],
          ['\\$160', 'That is the first loan only.'],
          ['\\$200', 'A cash deposit by itself doesn’t change the money supply.']),
        ask('The required ratio is 10%, but the money supply grows by less than the simple multiplier predicts. Which is a good reason?',
          ['Banks are holding excess reserves', 'Money that isn’t lent isn’t deposited again.'],
          ['Banks are lending all their excess reserves', 'That gives the maximum result.'],
          ['The public deposits all its cash', 'That brings the result closer to the maximum.'],
          ['The required ratio is a percentage', 'This doesn’t explain a smaller change.']),
      ],
      revisit: 'Loans are assets and deposits are liabilities. Excess = total − required. One bank lends its excess reserves. The system creates excess × 1/rr. A cash deposit isn’t new money. Extra reserves and extra cash make the multiplier smaller.',
    },
    {
      id: '4.5',
      ced: 'MKT-3.A–D',
      title: 'The Money Market',
      minutes: 8,
      summary:
        'Money demand slopes down because interest is the cost of holding money. The central bank fixes the supply, so it is vertical. Where they ' +
        'cross sets the nominal interest rate.',
      body: String.raw`### Draw it
| Part | What to label |
|---|---|
| **Vertical axis** | **Nominal** interest rate |
| **Horizontal axis** | Quantity of money |
| **MD** | Slopes **down** |
| **MS** | **Vertical** |

- **MD slopes down** because interest is the opportunity cost of holding money. At a high rate, people hold bonds instead.
- **MS is vertical** because, for a given monetary base, the money supply doesn’t depend on the interest rate.

### What shifts each curve
**Money demand** shifts when people need more or less money at every interest rate:
- the **price level** rises: right
- **real GDP** rises, so people buy more: right

**Money supply** shifts when the **central bank** acts, for example by buying or selling bonds.

**A change in the interest rate doesn’t shift MD.** It moves you **along** it.

### Getting back to equilibrium
| Rate is | There is | What people do | Rate |
|---|---|---|---|
| **Too low** | A **shortage** of money | Sell bonds to get money | Rises |
| **Too high** | A **surplus** of money | Buy bonds with it | Falls |

This is the bond rule from 4.1 at work. When people **sell** bonds, bond prices fall, and that means interest rates **rise**.

### In the simulation
Choose a change and look at **Before the rate moves** first. Name the shortage or surplus. Then predict which way the rate will go, and check.`,
      blocks: [sim('interest-lab', { market: 'money' }), sort('What happens in the money market?', ['MD shifts right', 'MD shifts left', 'MS shifts right', 'MS shifts left'],
        ['The price level rises', 'MD shifts right', 'People need more money for the same purchases.'],
        ['The central bank buys bonds', 'MS shifts right', 'It pays with new money.'],
        ['A recession cuts real GDP', 'MD shifts left', 'People buy less, so they hold less money.'],
        ['The central bank sells bonds', 'MS shifts left', 'Money leaves the economy.'],
        ['Real incomes grow', 'MD shifts right', 'People buy more.'])],
      precheck: ask('Why is the money supply curve vertical?',
        ['The quantity doesn’t depend on the interest rate', 'It follows from the monetary base that the central bank sets.'],
        ['People always want the same amount of money', 'That is about demand, and demand slopes down.'],
        ['Banks can’t lend', 'Banks lend at many interest rates.'],
        ['The price level is constant', 'The price level affects demand.']),
      checkpoints: [
        ask('The price level rises and the money supply doesn’t change. What happens to the nominal interest rate?',
          ['It rises, because money demand increases', 'At the old rate there is a shortage of money.'],
          ['It falls, because money demand increases', 'Higher demand with a fixed supply raises the rate.'],
          ['It rises, because money supply increases', 'Supply didn’t change, and an increase would lower the rate.'],
          ['It doesn’t change, because supply is vertical', 'With a vertical supply, all of the adjustment is in the rate.']),
        ask('The interest rate is above equilibrium. What do people do?',
          ['Buy bonds with extra money, which raises bond prices and lowers the rate', 'A surplus of money pushes the rate down.'],
          ['Sell bonds, which lowers bond prices and lowers the rate', 'Lower bond prices mean higher rates.'],
          ['Hold more cash, which shifts MD right', 'A change in the rate moves people along MD.'],
          ['Ask the central bank to print money', 'The market adjusts by itself.']),
      ],
      revisit: 'Nominal rate on the vertical axis. MD slopes down, MS is vertical. Price level and real GDP shift MD. The central bank shifts MS. Shortage: the rate rises. Surplus: the rate falls.',
    },
    {
      id: '4.6a',
      ced: 'POL-1.D',
      title: 'Monetary Policy Tools: Limited and Ample Reserves',
      minutes: 9,
      summary:
        'Central banks steer an overnight policy rate. With limited reserves they buy and sell bonds. With ample reserves, as in the United States ' +
        'today, they change the interest rate they pay on reserves.',
      body: String.raw`### The policy rate
Many central banks aim at a **target range** for the rate that banks charge each other for **overnight** loans. In the United States this is the **federal funds rate**. Other interest rates tend to follow it.

### The tools
| Tool | To lower interest rates |
|---|---|
| **Open market operations** | **Buy** bonds |
| **Interest on reserves** (an administered rate) | **Lower** it |
| **Discount rate** (what banks pay to borrow from the central bank) | **Lower** it |
| **Required reserve ratio** | **Lower** it |

To raise rates, do the opposite. A memory aid: **buy** bonds makes the money supply **bigger**; **sell** makes it **smaller**.

### Which tool works? It depends on reserves
| | Limited reserves | Ample reserves |
|---|---|---|
| **Banks hold** | Barely enough | Plenty |
| **Main tool** | Open market operations | **Interest on reserves** |
| **Buying bonds** | Lowers the rate | Doesn’t change the rate |

**The United States has ample reserves**, and the Federal Reserve’s key tool is **interest on reserves**. No bank will lend to another bank for less than the Fed pays it, so that rate acts as a floor.

### Read the reserve market
Demand slopes down when reserves are scarce and goes **flat** when they are ample. In the simulation:
1. Start with ample reserves. Add more. Does the policy rate move?
2. Change the interest rate on reserves. What happens now?
3. Drain reserves until supply crosses the sloping part. Now buying and selling bonds works.

### Calculate an open market purchase
A purchase raises reserves, and so it raises the **monetary base** by the same amount. With **limited** reserves, the money supply then rises by more, because of the multiplier.

${steps({
        title: 'With limited reserves and a 10% required ratio, the central bank buys \\$5 billion of bonds from banks. What changes?',
        steps: [
          { title: 'Monetary base', body: 'It rises by exactly the size of the purchase: \\$5 billion.' },
          { title: 'Excess reserves', body: 'Banks swapped bonds for reserves. Deposits didn’t change, so all \\$5 billion is excess.' },
          { title: 'Money supply', body: 'Up to $5 \\cdot 10 = 50$ billion dollars' },
        ],
        answer: 'The base rises by \\$5 billion and the money supply by up to \\$50 billion.',
      })}

The Fed has set its required ratio at **0%** since 2020. Exam problems with a reserve ratio describe an economy with **limited** reserves.`,
      blocks: [sim('reserve-lab'), sort('Expansionary or contractionary?', ['Expansionary', 'Contractionary'],
        ['The central bank lowers interest on reserves', 'Expansionary', 'Interest rates fall and spending rises.'],
        ['The central bank sells bonds', 'Contractionary', 'Reserves and the monetary base fall.'],
        ['The central bank raises the discount rate', 'Contractionary', 'Borrowing reserves costs more.'],
        ['The central bank buys bonds', 'Expansionary', 'Reserves and the monetary base rise.'],
        ['The central bank raises interest on reserves', 'Contractionary', 'The policy rate rises.'],
        ['The central bank lowers the required reserve ratio', 'Expansionary', 'Banks can lend more of their deposits.'])],
      precheck: ask('Banks hold ample reserves. How does the central bank raise its policy rate?',
        ['It raises the interest rate it pays on reserves', 'This is the Federal Reserve’s key tool today.'],
        ['It buys a small amount of bonds', 'With ample reserves this doesn’t move the rate, and a purchase would never raise it.'],
        ['It lowers the discount rate', 'That is expansionary.'],
        ['It raises government spending', 'That is fiscal policy.']),
      checkpoints: [
        ask('The central bank sells \\$4 billion of bonds. Reserves are limited and the required ratio is 20%. What is the maximum change in the money supply?',
          ['It falls by \\$20 billion', 'The base falls by 4, and 4 × 5 = 20.'],
          ['It falls by \\$4 billion', 'That is the change in the base.'],
          ['It rises by \\$20 billion', 'A sale takes money out.'],
          ['It falls by \\$80 billion', 'The multiplier is 1 ÷ 0.20 = 5, not 20.']),
        ask('Reserves are ample. The central bank buys a small amount of bonds. What happens to the policy rate?',
          ['It doesn’t change', 'Supply crosses the flat part of demand.'],
          ['It falls sharply', 'That can happen when reserves are limited.'],
          ['It rises', 'Buying bonds never raises the rate.'],
          ['It becomes negative', 'Interest on reserves acts as a floor.']),
      ],
      revisit: 'Limited reserves: buy or sell bonds. Ample reserves (the US today): change interest on reserves. The policy rate in the US is the federal funds rate. A purchase raises the base by its own size, and the money supply by up to base × multiplier.',
    },
    {
      id: '4.6b',
      ced: 'POL-1.D–E',
      title: 'Monetary Policy: Effects on the Economy',
      minutes: 8,
      summary:
        'Lower interest rates raise investment and consumption, so aggregate demand shifts right. Expansionary policy fights a recessionary gap, and ' +
        'contractionary policy fights an inflationary gap. Lags get in the way.',
      body: String.raw`### The chain
Most free-response questions want **every link**. For a recessionary gap:

1. The central bank uses **expansionary** policy.
2. The **nominal interest rate** falls.
3. Borrowing costs less, so **investment** and interest-sensitive **consumption** rise.
4. **AD** shifts right.
5. **Real output** and the **price level** rise, and unemployment falls.

**Don’t jump** from “the central bank buys bonds” to “output rises.” The interest rate and the spending in between earn points.

### Which policy for which gap?
| | Recessionary gap | Inflationary gap |
|---|---|---|
| **Policy** | Expansionary | Contractionary |
| **Interest rate** | Falls | Rises |
| **AD** | Right | Left |
| **Output, price level** | Rise | Fall |

### Fiscal or monetary?
| | Fiscal | Monetary |
|---|---|---|
| **Who decides** | Government | Central bank |
| **Tools** | Spending, taxes, transfers | Interest on reserves, bonds, discount rate |
| **First effect** | Spending or income | Interest rates |

In the simulation, choose “Demand falls,” then “Monetary policy.” Next try “Costs rise.” Like fiscal policy, monetary policy can’t fix falling output and rising prices at the same time.

### Lags
Monetary policy also takes time:
- to **recognize** the problem, because data arrive late
- for the economy to **adjust**, because firms and families take time to change their spending

Policy that arrives too late can push an economy that has already recovered.

A central bank’s goals usually include **price stability**. In the United States, Congress also asks the Fed to aim for maximum employment.`,
      blocks: [sim('adas-lab', { event: 'demand-down', next: 'monetary', policy: 'monetary' }), plot('Fighting a recession with ample reserves',
        'The central bank lowers interest on reserves',
        'The policy rate and other interest rates fall',
        'Firms borrow more and investment rises',
        'Aggregate demand shifts right',
        'Real output rises and unemployment falls')],
      precheck: ask('Which policy should a central bank use when output is above full employment?',
        ['Contractionary policy, which raises interest rates', 'It lowers spending and slows inflation.'],
        ['Expansionary policy, which lowers interest rates', 'That would make the inflationary gap larger.'],
        ['A tax increase', 'That is fiscal policy, and the central bank doesn’t set taxes.'],
        ['No policy, because central banks act only in recessions', 'They also act against inflation.']),
      checkpoints: [
        ask('How does a higher interest rate reduce aggregate demand?',
          ['Borrowing costs more, so investment and consumption fall', 'These are two parts of aggregate demand.'],
          ['The government spends less', 'Government spending is fiscal policy.'],
          ['Workers ask for lower wages', 'That affects short-run aggregate supply.'],
          ['Firms become less productive', 'That would shift aggregate supply.']),
        ask('Why are there lags in monetary policy?',
          ['It takes time to see a problem and for spending to respond', 'Data arrive late, and borrowers don’t react at once.'],
          ['The legislature must vote on each interest rate', 'The central bank decides. A vote is a fiscal policy lag.'],
          ['Banks are closed in a recession', 'They stay open.'],
          ['Interest rates never affect investment', 'They do, but with a delay.']),
      ],
      revisit: 'Write every link: policy, nominal interest rate, investment and consumption, AD, output and price level. Recessionary gap: expansionary. Inflationary gap: contractionary. Lags: recognition and adjustment.',
    },
    {
      id: '4.7a',
      ced: 'MKT-4.A, C–E',
      title: 'The Loanable Funds Market',
      minutes: 8,
      summary:
        'Savers supply loanable funds and borrowers demand them. They meet at the equilibrium real interest rate. Government borrowing and changes in ' +
        'saving shift the curves.',
      body: String.raw`### Draw it
| Part | What to label |
|---|---|
| **Vertical axis** | **Real** interest rate |
| **Horizontal axis** | Quantity of loanable funds |
| **D** (borrowers) | Slopes **down**: borrowing is cheaper at a low rate |
| **S** (savers) | Slopes **up**: saving pays more at a high rate |

### What shifts each curve
| Change | Shift | Real rate |
|---|---|---|
| Government **borrows** more | D right | Rises |
| **Investment tax credit** | D right | Rises |
| Firms expect lower profits | D left | Falls |
| Households **save** more | S right | Falls |
| Savers send money abroad | S left | Rises |

A government **deficit** means borrowing. Some teachers show it as a fall in supply, because public saving falls. **Both ways raise the real interest rate.** Choose one curve and explain it.

### Follow a deficit to the end
1. The government spends more than it collects, so it **borrows**.
2. Demand for loanable funds shifts **right**.
3. The **real interest rate rises**.
4. Private firms borrow and invest **less** than before.

Unit 5 calls the last step **crowding out**.

### Don’t mix up the two markets
| | Money market | Loanable funds |
|---|---|---|
| **Interest rate** | **Nominal** | **Real** |
| **Supply curve** | Vertical | Slopes up |
| **Who moves it** | Central bank; people who hold money | Savers, borrowers, the government |

A quick test: **central bank** in the question points to the money or reserve market. **Saving, borrowing or a deficit** points to loanable funds.`,
      blocks: [sim('interest-lab', { market: 'funds' }), sort('What happens to the real interest rate?', ['Rises', 'Falls'],
        ['The government runs a larger deficit', 'Rises', 'Demand for loanable funds increases.'],
        ['Families decide to save more', 'Falls', 'Supply of loanable funds increases.'],
        ['Firms expect lower profits from new factories', 'Falls', 'Demand for loanable funds decreases.'],
        ['Savers move their money to another country', 'Rises', 'Supply of loanable funds decreases.'],
        ['A new tax credit for investment', 'Rises', 'Demand for loanable funds increases.'],
        ['The government moves from a deficit to a surplus', 'Falls', 'The government borrows less.'])],
      precheck: ask('Which interest rate belongs on the vertical axis of a loanable funds graph?',
        ['The real interest rate', 'The nominal rate goes on the money market graph.'],
        ['The nominal interest rate', 'That belongs on the money market graph.'],
        ['The discount rate', 'That is a tool of the central bank.'],
        ['The inflation rate', 'It isn’t an interest rate.']),
      checkpoints: [
        ask('Households decide to save more. What happens in the loanable funds market?',
          ['Supply shifts right, the real rate falls and the quantity rises', 'More funds are available at every rate.'],
          ['Supply shifts right, the real rate rises and the quantity rises', 'More supply lowers the rate.'],
          ['Demand shifts right, the real rate rises and the quantity rises', 'Savers are on the supply side.'],
          ['Supply shifts left, the real rate rises and the quantity falls', 'That happens when saving falls.']),
        ask('The real interest rate is below equilibrium. What is true?',
          ['There is a shortage of loanable funds, and the rate will rise', 'Borrowers want more than savers offer.'],
          ['There is a surplus of loanable funds, and the rate will fall', 'A surplus appears above equilibrium.'],
          ['There is a shortage of loanable funds, and the rate will fall', 'A shortage pushes the rate up.'],
          ['The market is in equilibrium', 'Below equilibrium, the quantities aren’t equal.']),
      ],
      revisit: 'Real rate on the vertical axis. D: borrowers. S: savers. Deficits and investment tax credits raise the rate. More saving lowers it. Money market: nominal rate and vertical supply.',
    },
    {
      id: '4.7b',
      ced: 'MKT-4.B',
      title: 'National Savings and Investment',
      minutes: 6,
      summary:
        'National savings is private savings plus public savings. In a closed economy it equals investment. In an open economy, investment equals ' +
        'national savings plus net capital inflow.',
      body: String.raw`### Who saves?
- **Private savings:** what households keep after taxes and consumption
- **Public savings:** what the government keeps after its spending

$$\text{private} = Y - T - C$$

$$\text{public} = T - G$$

Public savings is **negative** when there is a budget **deficit**.

$$\text{national savings} = \text{private} + \text{public}$$

### Closed economy
With no foreign borrowing or lending, every dollar invested comes from national savings:

$$I = \text{national savings}$$

### Open economy
Foreign savers can lend here too:

$$I = \text{national savings} + \text{net inflow}$$

**Net capital inflow** is the money that flows in from abroad minus the money that flows out. It can be negative.

${steps({
        title: 'Y = 1,000, C = 700, T = 150, G = 180. Find investment when closed, and with a net capital inflow of 40.',
        steps: [
          { title: 'Private savings', body: '$1{,}000 - 150 - 700 = 150$' },
          { title: 'Public savings', body: '$150 - 180 = -30$, a deficit' },
          { title: 'National savings', body: '$150 + (-30) = 120$. In a closed economy, $I = 120$.' },
          { title: 'Check with GDP', body: '$I = Y - C - G = 1{,}000 - 700 - 180 = 120$, which matches.' },
          { title: 'Open economy', body: '$I = 120 + 40 = 160$' },
        ],
        answer: 'Investment is 120 when closed and 160 when open.',
      })}

### Why it matters
A deficit **lowers national savings**, which leaves less for investment. A **capital inflow** can make up the difference. This is how a country can invest more than it saves.

You can connect it to the graph in 4.7a: more national savings or more capital inflow means more **supply** of loanable funds.`,
      blocks: [sort('What happens to national savings?', ['Rises', 'Falls', 'No change'],
        ['Households consume less from the same income', 'Rises', 'Private savings rises.'],
        ['The government spends more, with taxes and consumption the same', 'Falls', 'Public savings falls.'],
        ['Foreign savers buy domestic bonds', 'No change', 'This is a capital inflow, and it is counted separately.'],
        ['The government turns a deficit into a surplus by cutting spending', 'Rises', 'Public savings goes from negative to positive.'],
        ['Taxes rise by 10 and consumption doesn’t change', 'No change', 'Public savings rises by 10 and private savings falls by 10.'])],
      precheck: ask('A government collects \\$300 billion in taxes and spends \\$340 billion. What is public savings?',
        ['−\\$40 billion', '300 − 340 = −40. It has a deficit.'],
        ['\\$40 billion', 'The sign is wrong. Spending is larger than revenue.'],
        ['\\$640 billion', 'You subtract spending from taxes.'],
        ['\\$300 billion', 'That is tax revenue only.']),
      checkpoints: [
        ask('Private savings is 250, public savings is −50 and net capital inflow is 30. What is investment?',
          ['230', 'National savings is 200, and 200 + 30 = 230.'],
          ['200', 'That is national savings and leaves out the inflow.'],
          ['330', 'Public savings is negative, so it must be subtracted.'],
          ['170', 'An inflow is added.']),
        ask('In a closed economy the deficit grows and private savings stays the same. What happens to investment?',
          ['It falls', 'National savings falls, and investment equals national savings.'],
          ['It rises', 'Government borrowing leaves less for firms.'],
          ['It stays the same', 'Lower public savings lowers national savings.'],
          ['It equals net capital inflow', 'A closed economy has no capital inflow.']),
      ],
      revisit: 'Private = Y − T − C. Public = T − G. National = private + public. Closed: investment = national savings. Open: investment = national savings + net capital inflow.',
    },
  ],
};

export default pack;
