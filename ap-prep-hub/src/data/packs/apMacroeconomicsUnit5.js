/**
 * AP Macroeconomics Unit 5: Long-Run Consequences of Stabilization Policies —
 * study pack.
 *
 * Written against the AP Macroeconomics CED (topics 5.1–5.7: POL-1.F, MOD-3,
 * POL-3, MEA-2.B, MOD-1.C, POL-4). All economies are invented, and every number
 * was recomputed. The rule of 70 isn't in the CED and is marked as a shortcut.
 *
 * The textbook map marks Dan McCreary's Economics chapter 11 as partial.
 * phillips-lab is based on its Phillips Curve Explorer MicroSim, policy-mix-lab
 * on its Policy Dashboard and adas-lab on its AD–AS model (CC BY-NC-SA 4.0; see
 * `credits`). interest-lab, national-debt-lab and the graphs are our own.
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
  slug: 'ap-macroeconomics/unit-5',
  subject: 'AP Macroeconomics',
  unit: 'Unit 5: Long-Run Consequences of Stabilization Policies',
  examWeight: '20–30% of the exam',
  intro:
    'Policies that help this year can cost something later. This unit combines fiscal and monetary policy, adds one new graph (the Phillips curve), ' +
    'and asks what printing money, running deficits and investing in people do in the long run.',
  license: 'CC BY-NC-SA 4.0',
  credits: [{
    title: 'Economics', author: 'Dan McCreary', url: 'https://dmccreary.github.io/economics-course/',
    license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    note: 'The Phillips curve, policy mix and AD–AS simulations are based on its Phillips Curve Explorer, Policy Dashboard and AD–AS Model MicroSims.',
  }],
  sections: [
    {
      id: '5.1', ced: 'POL-1.F', title: 'Fiscal and Monetary Policy Together', minutes: 8,
      summary: 'Both policies move aggregate demand. They move interest rates in opposite directions, so some results of a mix can’t be known without the sizes.',
      body: String.raw`### Who does what?
| | Fiscal policy | Monetary policy |
|---|---|---|
| **Who** | Congress and the president | the central bank |
| **To expand** | spend more, or tax less | lower interest rates |
| **To contract** | spend less, or tax more | raise interest rates |

### What happens to interest rates?
- **Expansionary fiscal** policy means more borrowing. Interest rates go **up**.
- **Expansionary monetary** policy pushes interest rates **down**.

The two policies move AD in the **same** way but interest rates in **opposite** ways.

### The four mixes
| Fiscal and monetary | AD, output, prices | Interest rate |
|---|---|---|
| **Both expand** | up | **can't tell** |
| **Both contract** | down | **can't tell** |
| **Fiscal expands, monetary contracts** | **can't tell** | up |
| **Fiscal contracts, monetary expands** | **can't tell** | down |

On the exam, "can't tell" is called **indeterminate**. It is a correct answer when two effects pull in opposite directions and you don't know their sizes.

### Matching the mix to the problem
- **Recessionary gap:** expand.
- **Inflationary gap:** contract.
- To help private **investment** as well, use a mix that keeps the interest rate low: expand with **monetary** policy.`
        + '\n\n' + steps({
          title: 'A gap of \\$400 billion, MPC 0.75. The government raises spending by \\$60 billion. How much more investment is needed?',
          steps: [
            { title: 'Find the multiplier', body: '$1 \\div (1 - 0.75) = 4$' },
            { title: 'Effect of fiscal policy', body: '$60 \\cdot 4 = 240$ billion dollars' },
            { title: 'What is left', body: '$400 - 240 = 160$ billion dollars' },
            { title: 'Investment that monetary policy must bring', body: 'Investment has the same multiplier: $160 \\div 4 = 40$ billion dollars' },
          ],
          answer: '\\$40 billion. The central bank would have to lower interest rates far enough to raise investment by that much.',
        }),
      blocks: [
        sim('policy-mix-lab'),
        sort('What happens to the interest rate?', ['Rises', 'Falls', 'Can’t tell'],
          ['Taxes are cut, and the central bank raises its rates.', 'Rises', 'Both push the rate up.'],
          ['Government spending falls, and the central bank lowers its rates.', 'Falls', 'Both push the rate down.'],
          ['Government spending rises, and the central bank lowers its rates.', 'Can’t tell', 'One pushes up, and the other pushes down.'],
          ['Taxes rise, and the central bank raises its rates.', 'Can’t tell', 'Higher taxes push the rate down, and the central bank pushes it up.'],
          ['Government spending rises, and the central bank does nothing.', 'Rises', 'The government borrows more.']),
      ],
      precheck: ask('In a recession, the government spends more and the central bank lowers interest rates. What is certain?',
        ['Aggregate demand rises', 'Both policies push it to the right.'],
        ['Interest rates rise', 'Fiscal policy pushes them up, but monetary policy pushes them down.'],
        ['Interest rates fall', 'Government borrowing pushes them up.'],
        ['The price level falls', 'Higher AD raises the price level.']),
      checkpoints: [
        ask('Taxes rise while the central bank expands. What happens to real output and the interest rate in the short run?',
          ['Output can’t be determined, and the interest rate falls', 'The policies push AD in opposite ways. Both lower the rate.'],
          ['Output rises, and the interest rate falls', 'Higher taxes lower AD, so output depends on the sizes.'],
          ['Output falls, and the interest rate rises', 'Neither policy pushes the rate up.'],
          ['Output can’t be determined, and neither can the interest rate', 'Both policies push the rate down.']),
        ask('Which mix closes an inflationary gap and is sure to raise interest rates?',
          ['Monetary contraction with no change in fiscal policy', 'AD falls, and the central bank raises rates.'],
          ['Fiscal and monetary contraction together', 'The gap closes, but the effect on the rate can’t be known.'],
          ['Fiscal contraction with no change in monetary policy', 'Less borrowing lowers the rate.'],
          ['Fiscal expansion with monetary contraction', 'The rate rises, but AD might not fall.']),
      ],
      revisit: 'Fiscal and monetary expansion both raise AD. Fiscal expansion raises interest rates, and monetary expansion lowers them. When two effects are opposite and the sizes are unknown, the answer is indeterminate.',
    },
    {
      id: '5.2', ced: 'MOD-3.A–B', title: 'The Phillips Curve', minutes: 10,
      summary: 'In the short run, lower unemployment comes with higher inflation. In the long run, unemployment returns to its natural rate whatever inflation is.',
      body: String.raw`### Draw it
| Part | What to label |
|---|---|
| **Vertical axis** | Inflation rate |
| **Horizontal axis** | Unemployment rate |
| **SRPC** | slopes **down**: the short-run trade-off |
| **LRPC** | **vertical** at the **natural rate** of unemployment |

**Long-run equilibrium** is where the two curves cross. The economy is always **on** the SRPC.
- **Left** of the LRPC: unemployment is low. There is an **inflationary** gap.
- **Right** of the LRPC: unemployment is high. There is a **recessionary** gap.

### Move or shift?
| On the AD–AS graph | On the Phillips curve graph |
|---|---|
| **AD** shifts right | move **up and left** along the SRPC |
| **AD** shifts left | move **down and right** along the SRPC |
| **SRAS** shifts left | SRPC shifts **right** (up) |
| **SRAS** shifts right | SRPC shifts **left** (down) |
| **LRAS** shifts right, because the natural rate falls | LRPC shifts **left** |

**Demand** shocks move the point. **Supply** shocks shift the curve. The two graphs are like mirror images: SRAS left means SRPC right.

### From the short run to the long run
Suppose AD rises. Unemployment falls and inflation goes up. Soon people **expect** more inflation and ask for higher wages. The SRPC shifts **right** until unemployment is back at the natural rate.

So there is **no trade-off in the long run**. Policy can't keep unemployment below the natural rate forever. It only gets more inflation.

### Try it
Choose a shock. Before you look, say what each graph will do. Then press **Long run**.`,
      blocks: [
        sim('phillips-lab', { event: 'demand-up' }),
        sort('What happens on the Phillips curve graph?', ['Move along the SRPC', 'SRPC shifts', 'LRPC shifts'],
          ['Consumers become confident and spend more.', 'Move along the SRPC', 'It is a demand shock.'],
          ['The price of oil doubles.', 'SRPC shifts', 'It is a supply shock, so the curve shifts right.'],
          ['The central bank raises interest rates.', 'Move along the SRPC', 'AD falls, so the point moves down and to the right.'],
          ['Workers now expect higher inflation.', 'SRPC shifts', 'It shifts right.'],
          ['Better job websites reduce frictional unemployment for good.', 'LRPC shifts', 'The natural rate falls, so it shifts left. The SRPC moves too.'],
          ['The government cuts its spending.', 'Move along the SRPC', 'AD falls.']),
      ],
      precheck: ask('Government spending rises. What happens on a Phillips curve graph in the short run?',
        ['The economy moves up and to the left along the SRPC', 'Unemployment falls, and inflation rises.'],
        ['The SRPC shifts to the right', 'A supply shock or higher expected inflation does that.'],
        ['The LRPC shifts to the left', 'Only a lower natural rate does that.'],
        ['The economy moves down and to the right along the SRPC', 'That happens when demand falls.']),
      checkpoints: [
        ask('Unemployment and inflation both rise. What most likely happened?',
          ['The SRPC shifted to the right', 'A supply shock, such as higher oil prices, causes stagflation.'],
          ['The economy moved along the SRPC', 'Along the curve, one goes up while the other goes down.'],
          ['AD shifted to the right', 'That lowers unemployment.'],
          ['The LRPC shifted to the left', 'That would mean a lower natural rate.']),
        ask('The economy is in long-run equilibrium, and then AD falls. With no policy action, what is true in the long run?',
          ['Unemployment is at the natural rate, and inflation is lower than at the start', 'Expected inflation falls, and the SRPC shifts left.'],
          ['Unemployment stays above the natural rate, and inflation is lower', 'Wages adjust in the long run.'],
          ['Unemployment is at the natural rate, and inflation is higher than at the start', 'Lower demand means lower inflation.'],
          ['Unemployment is below the natural rate, and inflation is higher', 'Falling AD does the opposite.']),
      ],
      revisit: 'Inflation is on the vertical axis, and unemployment is on the horizontal axis. The LRPC is vertical at the natural rate. Demand shocks move along the SRPC. Supply shocks and expected inflation shift it, opposite to SRAS. There is no long-run trade-off.',
    },
    {
      id: '5.3', ced: 'POL-3.A', title: 'Money Growth and Inflation', minutes: 7,
      summary: 'In the long run, more money only means higher prices. The quantity theory, MV = PY, lets you calculate how much.',
      body: String.raw`### The quantity theory of money

$$M \cdot V = P \cdot Y$$

| Letter | Meaning |
|---|---|
| **M** | money supply |
| **V** | **velocity**: how many times a dollar is spent in a year |
| **P** | price level |
| **Y** | **real** output |

$P \cdot Y$ is **nominal** GDP.

### Why money causes inflation
In the long run, output is at full employment. It depends on workers, capital and technology, **not** on money. Velocity is fairly stable. So if M grows, only **P** is left to grow.

This is **money neutrality**: in the long run, money changes prices but not real output.

### Growth rates

$$\%\Delta M + \%\Delta V = \%\Delta P + \%\Delta Y$$

If velocity is constant, inflation is **money growth minus growth in real output**.

### Short run and long run
| The central bank expands | Real output | Price level |
|---|---|---|
| **Short run** | up | up |
| **Long run**, from full employment | **no change** | up more |

If the money supply grows very fast for a long time, prices do too. Germany in 1923 and Zimbabwe in 2008 are examples. Some prices doubled within days.`
        + '\n\n' + graph({
          title: 'Price level when real output is 1,000', x: [0, 1000], y: [0, 6], xLabel: 'money supply', yLabel: 'price level',
          curves: [{ expr: 'v*x/1000', label: 'P = MV / Y' }],
          params: { v: { min: 1, max: 6, value: 4, step: 1, label: 'velocity' } },
        })
        + '\n\n' + steps({
          title: 'M = \\$500 billion, V = 4 and Y = 1,000 billion. Find P. Then the money supply rises 10%.',
          steps: [
            { title: 'Nominal GDP', body: '$M \\cdot V = 500 \\cdot 4 = 2{,}000$ billion dollars' },
            { title: 'Price level', body: '$P = 2{,}000 \\div 1{,}000 = 2.0$' },
            { title: 'More money', body: '$M = 550$. V and Y don’t change, so $P = 550 \\cdot 4 \\div 1{,}000 = 2.2$' },
            { title: 'Inflation', body: '$(2.2 - 2.0) \\div 2.0 = 0.10$, or 10%' },
          ],
          answer: 'Prices rise 10%, the same as the money supply.',
        })
        + '\n\n' + steps({
          title: 'The money supply grows 7% a year, and real output grows 3%. Velocity is constant. Find inflation.',
          steps: [
            { title: 'Write the growth equation', body: '$7 + 0 = \\%\\Delta P + 3$' },
            { title: 'Solve', body: '$\\%\\Delta P = 7 - 3 = 4$' },
          ],
          answer: '4% a year. For zero inflation, the money supply should grow 3% a year, like output.',
        }),
      blocks: [
        sort('In the long run, what does more money change?', ['It rises', 'No change'],
          ['Price level', 'It rises', 'This is what the quantity theory predicts.'],
          ['Real GDP', 'No change', 'It depends on resources and technology.'],
          ['Nominal GDP', 'It rises', 'Prices are higher.'],
          ['Unemployment rate', 'No change', 'It returns to the natural rate.'],
          ['Nominal wages', 'It rises', 'They catch up with prices.'],
          ['Real wages', 'No change', 'Wages and prices rise together.']),
      ],
      precheck: ask('An economy is at full employment, and its money supply doubles. What happens in the long run?',
        ['The price level doubles, and real output doesn’t change', 'Money is neutral in the long run.'],
        ['Real output doubles, and the price level doesn’t change', 'Printing money doesn’t make more workers or machines.'],
        ['Both double', 'Then nominal GDP would be four times as large.'],
        ['Velocity falls to half, so nothing changes', 'The theory takes velocity as constant.']),
      checkpoints: [
        ask('Nominal GDP is \\$900 billion, and the money supply is \\$300 billion. What is velocity?',
          ['3', '900 divided by 300 is 3.'],
          ['0.33', 'That is money divided by GDP.'],
          ['600', 'Divide. Don’t subtract.'],
          ['1,200', 'Divide. Don’t add.']),
        ask('Money grows 8% a year, velocity is constant, and inflation is 5%. How fast does real output grow?',
          ['3%', 'Money growth equals inflation plus the growth of real output.'],
          ['13%', 'Subtract inflation. Don’t add it.'],
          ['1.6%', 'Growth rates are subtracted, not divided.'],
          ['0%', 'Then inflation would be 8%.']),
      ],
      revisit: 'Money times velocity equals the price level times real output, which is nominal GDP. In the long run, real output doesn’t depend on money, so faster money growth means faster inflation. With constant velocity, inflation is money growth minus real growth.',
    },
    {
      id: '5.4', ced: 'POL-3.B', title: 'Government Deficits and the National Debt', minutes: 7,
      summary: 'A deficit is one year’s shortfall. The debt is all past deficits added up, minus surpluses. Interest on the debt uses money that could go elsewhere.',
      body: String.raw`### Two different words
| | **Deficit** | **Debt** |
|---|---|---|
| **What** | the shortfall in **one year** | the **total** owed |
| **Compare** | water flowing in | water in the tub |

The budget balance in one year is:

$$\text{taxes} - (\text{purchases} + \text{transfers})$$

- **Negative:** a deficit. The government borrows, and the debt **grows**.
- **Positive:** a surplus. The debt can shrink.

A **smaller** deficit still **adds** to the debt.

### What pushes the budget into deficit?
- **Policy:** tax cuts or more spending.
- **A recession:** incomes fall, so tax revenue falls, and transfers such as unemployment benefits rise. No new law is needed. These are the **automatic stabilizers** from Unit 3.

### The burden of the debt
1. The government must pay **interest**. If it borrows to pay it, the debt grows even more.
2. Money spent on interest **can't be used** for schools, roads or defense. That is an **opportunity cost**.
3. Borrowing can push up interest rates and reduce private investment. That is **crowding out**, in 5.5.

### Compare debt with GDP
A large economy can carry more debt, so economists often use debt as a **percentage of GDP**. The percentage can fall even while the debt grows, if GDP grows faster.`
        + '\n\n' + steps({
          title: 'Taxes 900, purchases 700, transfers 250, debt 1,200 (all in \\$ billions). Find the balance and the new debt.',
          steps: [
            { title: 'Add the spending', body: '$700 + 250 = 950$' },
            { title: 'Find the balance', body: '$900 - 950 = -50$, a deficit of \\$50 billion' },
            { title: 'Add it to the debt', body: '$1{,}200 + 50 = 1{,}250$ billion dollars' },
            { title: 'Interest next year, at 4%', body: '$0.04 \\cdot 1{,}250 = 50$ billion dollars' },
          ],
          answer: 'A deficit of \\$50 billion and a debt of \\$1,250 billion. Next year’s interest alone is another \\$50 billion.',
        }),
      blocks: [
        sim('national-debt-lab'),
        sort('Does it raise the deficit or lower it?', ['Raises the deficit', 'Lowers the deficit'],
          ['A recession begins.', 'Raises the deficit', 'Taxes fall, and transfers rise.'],
          ['Congress cuts income taxes.', 'Raises the deficit', 'Revenue falls.'],
          ['Incomes grow quickly.', 'Lowers the deficit', 'Tax revenue rises.'],
          ['Unemployment benefits are paid to more people.', 'Raises the deficit', 'They are transfer payments.'],
          ['The government buys fewer planes.', 'Lowers the deficit', 'Purchases fall.'],
          ['The interest rate on government debt goes up.', 'Raises the deficit', 'Interest payments rise.']),
      ],
      precheck: ask('The deficit falls from 400 billion to 300 billion dollars. What happens to the national debt?',
        ['It grows by 300 billion dollars', 'Any deficit adds to the debt.'],
        ['It falls by 100 billion dollars', 'The debt falls only with a surplus.'],
        ['It stays the same', 'There is still a deficit.'],
        ['It falls by 300 billion dollars', 'That would need a surplus of 300 billion.']),
      checkpoints: [
        ask('Why does the budget deficit usually grow in a recession, even with no new laws?',
          ['Tax revenue falls, and transfer payments rise', 'These are automatic stabilizers.'],
          ['The central bank prints less money', 'That isn’t part of the budget.'],
          ['Interest rates always rise in a recession', 'They usually fall.'],
          ['Government purchases must fall', 'That would make the deficit smaller.']),
        ask('What is the opportunity cost of paying interest on the national debt?',
          ['The other things that the government could have done with the money', 'It could have been spent on schools or roads.'],
          ['The total size of the debt', 'The debt isn’t the cost of the interest payment.'],
          ['The interest that lenders receive', 'That is a payment, not what is given up.'],
          ['The tax revenue that was collected', 'That is where the money came from.']),
      ],
      revisit: 'A deficit is a shortfall in one year. The debt is the total. Balance is taxes minus purchases and transfers. Even a small deficit adds to the debt. Recessions raise deficits automatically. Interest has an opportunity cost, and borrowing to pay it makes the debt grow.',
    },
    {
      id: '5.5', ced: 'POL-3.C', title: 'Crowding Out', minutes: 7,
      summary: 'Government borrowing raises the real interest rate, so private firms invest less. In the long run, that can mean less capital and slower growth.',
      body: String.raw`### The chain
1. The government runs a **deficit**, so it **borrows**.
2. In the loanable funds market, **demand** shifts **right**.
3. The **real interest rate rises**.
4. Firms and households borrow less. **Private investment falls**.

Step 4 is **crowding out**: public borrowing pushes out private borrowing.

You may also see step 2 drawn as a fall in the **supply** of loanable funds, because public saving falls. The interest rate rises in both versions.

### Short run
Crowding out makes fiscal policy **weaker**. Government spending raises AD, but the fall in investment takes some of it back.

### Long run
Investment means new machines, buildings and tools. With less of it:
- the stock of **physical capital** grows more slowly,
- workers are less productive than they could have been, and
- **LRAS** shifts right more slowly, so there is **less economic growth**.

### When is it small?
In a deep recession, few firms want to borrow, so there is less to push out. If the government spends on things that raise productivity, such as roads, that can make up for part of the loss.

### Common mistakes
- Use the **loanable funds** graph with the **real** interest rate, not the money market.
- Crowding out is about **private** spending that falls. It isn't the deficit itself.`
        + '\n\n' + steps({
          title: 'Loanable funds are 500 at 4%. The government borrows 100. The new equilibrium is 560 at 5%. How much is crowded out?',
          steps: [
            { title: 'Before', body: 'The government borrowed nothing, so private borrowing was \\$500 billion.' },
            { title: 'After', body: 'Total borrowing is \\$560 billion, and \\$100 billion of it goes to the government.' },
            { title: 'Private borrowing now', body: '$560 - 100 = 460$ billion dollars' },
            { title: 'Compare', body: '$500 - 460 = 40$ billion dollars' },
          ],
          answer: '\\$40 billion of private borrowing was crowded out. The other \\$60 billion came from extra saving at the higher rate.',
        }),
      blocks: [
        sim('interest-lab', { market: 'funds', event: 'deficit' }),
        plot('How a deficit slows growth', 'The government cuts taxes and runs a deficit', 'The government borrows, and demand for loanable funds shifts right', 'The real interest rate rises', 'Firms invest in fewer machines', 'The capital stock grows more slowly', 'Potential output grows more slowly'),
        sort('Does it make crowding out larger or smaller?', ['Larger', 'Smaller'],
          ['Firms’ investment reacts strongly to interest rates.', 'Larger', 'A small rise in the rate stops many projects.'],
          ['The economy is in a deep recession.', 'Smaller', 'Few firms want to borrow.'],
          ['The government borrows twice as much.', 'Larger', 'The rate rises more.'],
          ['The central bank lowers interest rates at the same time.', 'Smaller', 'This works against the rise.']),
      ],
      precheck: ask('What is crowded out when the government borrows more?',
        ['Private investment', 'The higher real interest rate makes borrowing more expensive for firms.'],
        ['Government spending', 'That is what the borrowing pays for.'],
        ['Household saving', 'A higher interest rate encourages saving.'],
        ['Tax revenue', 'Taxes aren’t traded in the loanable funds market.']),
      checkpoints: [
        ask('Which long-run result can crowding out have?',
          ['Slower growth of physical capital and of potential output', 'Firms invested less in machines and buildings.'],
          ['A higher natural rate of unemployment', 'Crowding out acts through capital.'],
          ['A lower price level', 'It isn’t a direct result.'],
          ['A leftward shift of the PPC', 'The PPC still grows, but more slowly.']),
        ask('Which graph shows crowding out best?',
          ['Loanable funds, with demand shifting right and a higher real interest rate', 'The government joins the borrowers.'],
          ['The money market, with money supply shifting left', 'That is monetary policy.'],
          ['AD–AS, with LRAS shifting left', 'Potential output doesn’t fall.'],
          ['The Phillips curve, with the SRPC shifting right', 'That is a supply shock.']),
      ],
      revisit: 'Deficits mean borrowing. Demand for loanable funds rises, the real interest rate rises, and private investment falls. In the short run, fiscal policy is weaker. In the long run, there is less physical capital and slower growth.',
    },
    {
      id: '5.6', ced: 'MEA-2.B, MOD-1.C', title: 'Economic Growth', minutes: 9,
      summary: 'Growth means more real GDP per person over time. It comes from more physical capital, more human capital and better technology per worker.',
      body: String.raw`### How to measure it
Economic growth is the growth rate of **real GDP per capita**.
- **Real**, so that inflation doesn't count.
- **Per capita** (per person), so that a larger population doesn't count.

$$\text{real GDP per capita} = \frac{\text{real GDP}}{\text{population}}$$

### Productivity
**Labor productivity** is output per **worker**. It depends on three things:

| Determinant | Example |
|---|---|
| **Physical capital** per worker | machines, buildings, computers |
| **Human capital** per worker | education, training, health |
| **Technology** | better methods and ideas |

### The aggregate production function
It shows output per person as capital per person rises. The curve goes **up**, but it gets **flatter**. The tenth machine helps a worker less than the first one did. That is **diminishing returns**.
- **More capital:** move **along** the curve.
- **Better technology:** the whole curve shifts **up**.

### On other graphs
Long-run growth is:
- the **PPC** shifting **outward**, or
- **LRAS** shifting **right**.

They show the same thing. **Moving** from inside the PPC to a point on it isn't long-run growth. It is a recovery from a recession.

### Small differences add up
A shortcut that isn't in the course guide: divide **70** by the growth rate to get the years it takes to **double**. At 2% it takes 35 years. At 7% it takes 10.`
        + '\n\n' + graph({
          title: 'Aggregate production function', x: [0, 100], y: [0, 30], xLabel: 'capital per worker', yLabel: 'output per worker',
          curves: [{ expr: 'a*x^0.5', label: 'output per worker' }],
          params: { a: { min: 1, max: 3, value: 1.5, step: 0.1, label: 'technology' } },
        })
        + '\n\n' + graph({
          title: 'Two countries that both start at 100', x: [0, 50], y: [0, 800], xLabel: 'years', yLabel: 'real GDP per capita',
          curves: [{ expr: '100*(1+a/100)^x', label: 'country A' }, { expr: '100*(1+b/100)^x', label: 'country B' }],
          params: { a: { min: 0, max: 4, value: 2, step: 0.5, label: 'growth of A (%)' }, b: { min: 0, max: 4, value: 3, step: 0.5, label: 'growth of B (%)' } },
        })
        + '\n\n' + steps({
          title: 'Real GDP grows from \\$2,000 to \\$2,120 billion. Population grows from 100 to 102 million. Find economic growth.',
          steps: [
            { title: 'Per person before', body: '$2{,}000$ billion divided by $100$ million is \\$20,000.' },
            { title: 'Per person after', body: '$2{,}120$ billion divided by $102$ million is about \\$20,784.' },
            { title: 'Growth rate', body: '$784 \\div 20{,}000 \\approx 0.039$, or about 3.9%' },
          ],
          answer: 'About 3.9%. Real GDP grew 6%, but there are also 2% more people.',
        }),
      blocks: [
        sim('adas-lab', { event: 'grow' }),
        sort('Which determinant of productivity is it?', ['Physical capital', 'Human capital', 'Technology'],
          ['A bakery buys a second oven.', 'Physical capital', 'It is equipment.'],
          ['Nurses take a training course.', 'Human capital', 'Their skills improve.'],
          ['An engineer finds a way to make solar panels with less material.', 'Technology', 'The same inputs make more output.'],
          ['More students finish college.', 'Human capital', 'Education raises skills.'],
          ['A country builds new factories.', 'Physical capital', 'Buildings are capital too.'],
          ['Vaccines keep workers healthy.', 'Human capital', 'Health helps people to work.']),
      ],
      precheck: ask('Real GDP grows 2%, and population grows 3%. What happens to real GDP per capita?',
        ['It falls by about 1%', 'Output per person shrinks when population grows faster.'],
        ['It grows by about 5%', 'Subtract population growth. Don’t add it.'],
        ['It grows by 2%', 'That ignores the new people.'],
        ['It doesn’t change', 'The two rates are different.']),
      checkpoints: [
        ask('Which change shifts the aggregate production function up?',
          ['A new technology that lets the same machines make more', 'Output is higher at every level of capital.'],
          ['More machines for each worker', 'That is a move along the curve.'],
          ['A rise in the money supply', 'It doesn’t change real output in the long run.'],
          ['A rise in the price level', 'The function uses real output.']),
        ask('An outward shift of the PPC corresponds to which change in the AD–AS model?',
          ['LRAS shifts right', 'Both show a higher full-employment output.'],
          ['AD shifts right', 'That changes output only in the short run.'],
          ['SRAS shifts left', 'That lowers output in the short run.'],
          ['A move along SRAS', 'That comes from a change in AD.']),
      ],
      revisit: 'Growth is the growth rate of real GDP per person. Productivity depends on physical capital, human capital and technology. More capital moves along the production function, and technology shifts it. An outward PPC shift is the same as a rightward LRAS shift.',
    },
    {
      id: '5.7', ced: 'POL-4.A', title: 'Public Policy and Economic Growth', minutes: 7,
      summary: 'Governments can raise growth by investing in people, infrastructure and technology, and by changing incentives to work and invest.',
      body: String.raw`### Policies for long-run growth
| Policy | What it raises |
|---|---|
| **Education and training** | human capital |
| **Infrastructure**, such as roads, ports and internet | physical capital |
| **Research** funding and patents | technology |
| **Tax credits** for investment | physical capital |
| **Child care**, or lower taxes on wages | labor force participation |

Each one raises **productivity** or the number of people who **work**. Then LRAS shifts right.

### Supply-side fiscal policy
**Supply-side** policies change **incentives**. A lower tax on wages can make people work more. A lower tax on business can make firms invest more.

These policies act on **both sides**:

| When | What shifts |
|---|---|
| **Short run** | **AD** shifts right, because people and firms have more to spend. SRAS can shift right too |
| **Long run** | **LRAS** shifts right, if work and investment really increase |

Economists disagree about **how large** the effect on LRAS is. A tax cut can also raise the deficit, and that can crowd out investment.

### Just spending, or growth?
Any increase in government spending raises AD in the short run. Only spending that adds **capital, skills or technology** raises potential output.

### How to write the answer
Name the determinant, and then follow it to the end:

*The training program raises human capital. Workers become more productive. The economy can produce more at full employment, so LRAS shifts right and real GDP per capita grows.*`,
      blocks: [
        sort('Does it raise long-run growth, or only demand in the short run?', ['Raises long-run growth', 'Only short-run demand'],
          ['The government builds a new rail line.', 'Raises long-run growth', 'It is infrastructure, so it adds physical capital.'],
          ['Every family gets a one-time check.', 'Only short-run demand', 'Consumption rises, but productivity doesn’t.'],
          ['The government pays for research on batteries.', 'Raises long-run growth', 'It improves technology.'],
          ['The government pays people to dig holes and fill them in.', 'Only short-run demand', 'It adds no useful capital or skills.'],
          ['Community college becomes free.', 'Raises long-run growth', 'It raises human capital.'],
          ['Firms get a tax credit for buying equipment.', 'Raises long-run growth', 'It encourages investment.']),
        plot('From a training program to growth', 'The government pays for job training', 'Workers have more human capital', 'Output per worker rises', 'LRAS shifts right', 'Real GDP per capita is higher'),
      ],
      precheck: ask('Which policy is most likely to raise long-run growth?',
        ['Funding for schools and research', 'It raises human capital and technology.'],
        ['A one-time payment to every household', 'It mainly raises demand in the short run.'],
        ['A larger money supply', 'It raises prices in the long run.'],
        ['A minimum price for wheat', 'It doesn’t raise productivity.']),
      checkpoints: [
        ask('Congress lowers taxes on business investment. What can happen to AD and LRAS?',
          ['Both can shift right', 'Investment is part of AD now, and it adds capital later.'],
          ['Only AD can shift right', 'New capital also raises potential output.'],
          ['Only LRAS can shift right', 'More investment raises AD in the short run.'],
          ['AD shifts left, and LRAS shifts right', 'Investment adds to AD.']),
        ask('A tax cut raises the deficit. Why might it raise growth less than supporters hope?',
          ['Government borrowing can raise real interest rates and reduce private investment', 'This is crowding out.'],
          ['Tax cuts always lower AD', 'They raise it.'],
          ['Lower taxes make people save nothing', 'People save part of a tax cut.'],
          ['Growth depends only on the money supply', 'Money doesn’t change real output in the long run.']),
      ],
      revisit: 'Policies raise growth through human capital, infrastructure, technology, investment and labor force participation. Supply-side policies change incentives and can shift AD, SRAS and LRAS. Spending that adds no capital, skills or technology raises only demand.',
    },
  ],
};

export default pack;
