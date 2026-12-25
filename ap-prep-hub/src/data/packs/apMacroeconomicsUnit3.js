/**
 * AP Macroeconomics Unit 3: National Income and Price Determination — study pack.
 *
 * Written against the AP Macroeconomics CED (topics 3.1–3.9, enduring
 * understandings MOD-2 and POL-1). Follows its scope: AD and its three slope
 * effects, spending and tax multipliers, SRAS and sticky wages, LRAS and the
 * PPC, short- and long-run equilibrium, output gaps, demand-pull and cost-push
 * inflation, self-adjustment, fiscal policy with calculations and lags, and
 * automatic stabilizers. All economies and numbers are invented and were
 * recomputed. Multiplier answers assume a constant price level, as the exam does.
 *
 * The textbook map marks Dan McCreary's Economics chapters 9 and 11 as partial.
 * The two simulations are rebuilt from its Aggregate Demand and Supply and
 * Multiplier Effect MicroSims (CC BY-NC-SA 4.0); see `credits`.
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
  slug: 'ap-macroeconomics/unit-3',
  subject: 'AP Macroeconomics',
  unit: 'Unit 3: National Income and Price Determination',
  examWeight: '17–27% of the exam',
  intro:
    'One graph runs this unit: aggregate demand and aggregate supply. Learn to draw it, shift it, and say what happens to output, ' +
    'unemployment and the price level in the short run and the long run. Then use it to judge what the government should do.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Economics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/economics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The two simulations are rebuilt from its Aggregate Demand and Supply and Multiplier Effect MicroSims.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: 'MOD-2.A',
      title: 'Aggregate Demand',
      minutes: 7,
      summary:
        'Aggregate demand is all the spending on a country’s output at each price level: C + I + G + net exports. It slopes down for three reasons, ' +
        'and it shifts when one of those four parts changes for any reason other than the price level.',
      body: String.raw`### What the curve shows
**Aggregate demand (AD)** relates the **price level** to the quantity of goods and services demanded by everyone:

- households: **consumption** (C)
- firms: **investment** (I)
- government: **government spending** (G)
- the rest of the world: **net exports** ($X_n$)

Label the axes **Price level** and **Real GDP**. "Price" and "Quantity" belong to a single market and lose the point.

### Why it slopes down
When the price level **rises**:

| Effect | What happens | Falls |
|---|---|---|
| **Real wealth** | Savings buy less, so people feel poorer | C |
| **Interest rate** | People need more money, so interest rates rise | I |
| **Exchange rate** | Higher interest rates draw in foreign money, the currency gains value, and exports cost more abroad | $X_n$ |

Do not use the substitution effect. It explains one good getting expensive compared with others. Here **all** prices move.

### Move or shift?
- The **price level** changes: move **along** AD.
- C, I, G or $X_n$ changes for **any other reason**: AD **shifts**.

${graph({
        title: 'Shift aggregate demand',
        x: [0, 200], y: [0, 200], xLabel: 'Real GDP', yLabel: 'Price level',
        curves: [{ expr: '200 - x', label: 'AD₁' }, { expr: '200 - x + s', label: 'AD₂' }],
        params: { s: { min: -60, max: 60, value: 30, step: 10, label: 'change in spending' } },
      })}

At every price level, a shift to the right means more output is demanded.`,
      blocks: [
        sort('What happens to AD?', ['Shifts right', 'Shifts left', 'Move along AD'],
          ['Consumers feel sure about their jobs', 'Shifts right', 'Consumption rises at every price level.'],
          ['Firms expect lower profits', 'Shifts left', 'Investment falls at every price level.'],
          ['The price level falls and people feel richer', 'Move along AD', 'This is the real wealth effect. The cause is the price level.'],
          ['A trading partner’s economy booms', 'Shifts right', 'Foreigners buy more exports, so net exports rise.'],
          ['The government cancels highway projects', 'Shifts left', 'Government spending falls.'],
          ['A higher price level pushes up interest rates', 'Move along AD', 'This is the interest rate effect.']),
      ],
      precheck: ask('Which change shifts the aggregate demand curve?',
        ['An increase in government spending', 'G is a part of AD, and the change is not caused by the price level.'],
        ['A fall in the price level', 'That is a move along the curve.'],
        ['A rise in the price level', 'That is a move along the curve.'],
        ['A rise in wages paid by firms', 'Higher production costs shift short-run aggregate supply.']),
      checkpoints: [
        ask('The price level rises, savings lose buying power and people spend less. Which effect is this?',
          ['The real wealth effect', 'Savings are worth less in real terms, so consumption falls.'],
          ['The interest rate effect', 'That works through borrowing and investment.'],
          ['The exchange rate effect', 'That works through the currency and net exports.'],
          ['The substitution effect', 'That explains demand for one good, not aggregate demand.']),
        ask('Which labels belong on the axes of an AD graph?',
          ['Price level and real GDP', 'AD is about the whole economy.'],
          ['Price and quantity', 'Those label a single market, and the exam takes off a point.'],
          ['Interest rate and quantity of money', 'Those label the money market in Unit 4.'],
          ['Inflation rate and unemployment rate', 'Those label the Phillips curve in Unit 5.']),
      ],
      revisit: 'AD = C + I + G + net exports. It slopes down from the wealth, interest rate and exchange rate effects. The price level moves you along it.',
    },
    {
      id: '3.2',
      ced: 'MOD-2.B',
      title: 'Multipliers',
      minutes: 9,
      summary:
        'One person’s spending is another person’s income, so new spending raises total output by more than itself. The spending multiplier is 1 divided by the MPS. ' +
        'The tax multiplier is smaller and negative, because part of any tax cut is saved.',
      body: String.raw`### Spend it or save it
When disposable income rises, people spend part and save part.

$$\text{MPC} = \frac{\text{change in consumption}}{\text{change in disposable income}}$$

$$\text{MPC} + \text{MPS} = 1$$

If income rises by \$1,000 and spending rises by \$800, the **marginal propensity to consume** is 0.8, and the **marginal propensity to save** is 0.2.

### Two multipliers

$$\text{spending multiplier} = \frac{1}{\text{MPS}}$$

$$\text{tax multiplier} = -\frac{\text{MPC}}{\text{MPS}}$$

| MPC | Spending multiplier | Tax multiplier |
|---|---|---|
| 0.5 | 2 | −1 |
| 0.75 | 4 | −3 |
| 0.8 | 5 | −4 |
| 0.9 | 10 | −9 |

- The first works for a change in **C, I, G or net exports** (called **autonomous** spending).
- The tax multiplier is **negative**: when taxes go **up**, spending goes **down**.
- The tax multiplier is always **smaller by 1**. The government spends all of \$1 it adds to G, but households save part of a \$1 tax cut.
- A **transfer payment**, such as an unemployment benefit, works like a tax cut: MPC ÷ MPS, but positive.

### Watch it add up
Press play, then switch to the tax cut and compare round 1.

${steps({
        title: 'The MPC is 0.8. Compare \\$50 billion of new government spending with a \\$50 billion tax cut.',
        steps: [
          { title: 'Find the MPS', body: '$1 - 0.8 = 0.2$' },
          { title: 'New spending', body: 'Multiplier: $1 \\div 0.2 = 5$. Real GDP rises by up to $5 \\cdot 50 = 250$ billion dollars.' },
          { title: 'Tax cut', body: 'Multiplier: $-0.8 \\div 0.2 = -4$. Taxes change by $-50$, so $-4 \\cdot (-50) = +200$ billion dollars.' },
          { title: 'Explain the difference', body: 'Households save 20% of the tax cut, \\$10 billion, before any of it is spent. $10 \\cdot 5 = 50$, which is the whole gap.' },
        ],
        answer: 'Up to \\$250 billion from spending and \\$200 billion from the tax cut.',
      })}

The exam says "maximum" change because it assumes the price level stays constant. If prices rise too, real GDP rises by less.`,
      blocks: [sim('multiplier-lab')],
      precheck: ask('Income rises by \\$500 and consumption rises by \\$450. What is the MPC?',
        ['0.9', '450 ÷ 500 = 0.9.'],
        ['0.1', 'That is the MPS, the share saved.'],
        ['1.1', 'That is 500 ÷ 450. Put consumption on top.'],
        ['50', 'That is the amount saved, not a share.']),
      checkpoints: [
        ask('The MPC is 0.9. Government spending rises by \\$20 billion. What is the maximum change in real GDP?',
          ['An increase of \\$200 billion', 'The multiplier is 1 ÷ 0.1 = 10, and 10 × 20 = 200.'],
          ['An increase of \\$180 billion', 'That uses the tax multiplier, 9.'],
          ['An increase of \\$20 billion', 'That leaves out the later rounds of spending.'],
          ['An increase of \\$18 billion', 'That is only the second round, 0.9 × 20.']),
        ask('The MPC is 0.75. Taxes rise by \\$40 billion. What is the maximum change in real GDP?',
          ['A decrease of \\$120 billion', 'The tax multiplier is −0.75 ÷ 0.25 = −3, and −3 × 40 = −120.'],
          ['A decrease of \\$160 billion', 'That uses the spending multiplier, 4.'],
          ['An increase of \\$120 billion', 'Higher taxes reduce spending, so the change is negative.'],
          ['A decrease of \\$30 billion', 'That is only the first round, 0.75 × 40.']),
      ],
      revisit: 'Spending multiplier = 1 ÷ MPS. Tax multiplier = −MPC ÷ MPS, one smaller and negative, because part of a tax cut is saved.',
    },
    {
      id: '3.3',
      ced: 'MOD-2.C, MOD-2.D',
      title: 'Short-Run Aggregate Supply',
      minutes: 6,
      summary:
        'Short-run aggregate supply slopes up because wages and some prices are sticky. When the price level rises, firms earn more per item and hire more. ' +
        'Anything that changes production costs shifts the curve.',
      body: String.raw`### Why it slopes up
**Short-run aggregate supply (SRAS)** relates the price level to the output firms supply. It slopes up because of **sticky wages and prices**: many wages are set by contracts and change slowly.

Follow the chain when the price level **rises**:

1. Firms sell their output for more.
2. Wages have not changed yet.
3. Each item earns more profit.
4. Firms hire more workers and produce more.

### What shifts it
Anything that changes the **cost of production**:

| SRAS shifts left | SRAS shifts right |
|---|---|
| Oil or other inputs cost more | Inputs cost less |
| Wages rise | Wages fall |
| Workers and firms **expect higher inflation** | They expect lower inflation |
| Productivity falls | Productivity rises |

Expected inflation matters because workers who expect higher prices ask for higher pay **now**.

${graph({
        title: 'Shift short-run aggregate supply',
        x: [0, 200], y: [0, 200], xLabel: 'Real GDP', yLabel: 'Price level',
        curves: [{ expr: 'x', label: 'SRAS₁' }, { expr: 'x + c', label: 'SRAS₂' }],
        params: { c: { min: -60, max: 60, value: 30, step: 10, label: 'change in production cost' } },
      })}

Higher cost moves the curve **up and to the left**. Read it sideways: at the same price level, less is supplied.

### Inflation and unemployment
Moving **up along** SRAS, output rises. More output needs more workers, so unemployment falls. In the short run there is a **trade-off**: a higher price level comes with lower unemployment. Unit 5 turns this into the Phillips curve.`,
      blocks: [
        sort('What happens to SRAS?', ['Shifts left', 'Shifts right', 'Move along SRAS'],
          ['The price of oil doubles', 'Shifts left', 'Energy is an input for almost every firm.'],
          ['New software makes workers more productive', 'Shifts right', 'Each unit costs less to make.'],
          ['Workers expect 8% inflation and win raises', 'Shifts left', 'Expected inflation raises wage costs now.'],
          ['AD rises, so firms produce more at higher prices', 'Move along SRAS', 'The price level changed, not costs.'],
          ['A good harvest makes grain cheap', 'Shifts right', 'An input got cheaper.'],
          ['The price level falls and firms cut output', 'Move along SRAS', 'Wages are sticky, so profit per item shrinks.']),
      ],
      precheck: ask('Why does the SRAS curve slope up?',
        ['Wages and some prices are slow to change', 'When prices rise first, producing more is profitable.'],
        ['Consumers buy more when prices rise', 'Consumers are on the demand side.'],
        ['All prices and wages adjust at once', 'That describes the long run, where the curve is vertical.'],
        ['The government sets output each year', 'Firms decide how much to supply.']),
      checkpoints: [
        ask('People begin to expect higher inflation. What happens to SRAS?',
          ['It shifts left', 'Workers ask for higher wages, so production costs rise.'],
          ['It shifts right', 'Costs rise, so less is supplied at each price level.'],
          ['Output rises along the curve', 'Expected inflation changes costs, so the curve itself moves.'],
          ['It becomes vertical', 'Only long-run aggregate supply is vertical.']),
        ask('In the short run, output rises along the SRAS curve. What happens to unemployment?',
          ['It falls, because firms need more workers', 'This is the short-run trade-off between inflation and unemployment.'],
          ['It rises, because prices are higher', 'Higher prices with sticky wages lead firms to hire.'],
          ['It does not change, because the labor force is constant', 'With a constant labor force, more jobs means lower unemployment.'],
          ['It falls to zero at every price level', 'Some unemployment always remains.']),
      ],
      revisit: 'SRAS slopes up because wages are sticky. Production costs, including expected inflation, shift it. Along it, a higher price level means less unemployment.',
    },
    {
      id: '3.4',
      ced: 'MOD-2.E, MOD-2.F',
      title: 'Long-Run Aggregate Supply',
      minutes: 4,
      summary:
        'In the long run all wages and prices adjust, so the price level has no effect on output. Long-run aggregate supply is a vertical line at full employment, ' +
        'the same limit a production possibilities curve shows.',
      body: String.raw`### Short run and long run
| | Short run | Long run |
|---|---|---|
| **Wages and input prices** | Some are fixed | All are **fully flexible** |
| **Aggregate supply** | Slopes up | **Vertical** |
| **Inflation and unemployment** | Trade-off | **No** trade-off |

These are not a number of months. The long run is **however long it takes** wages and prices to adjust.

### Why LRAS is vertical
Suppose every price **and** every wage doubles. Firms earn twice as much per item and pay twice as much to make it. Real profit is the same, so they produce the same amount. Output does not depend on the price level.

LRAS sits at **full-employment output**, written $Y_f$. Full employment does not mean zero unemployment. It means unemployment is at its **natural rate**.

### Link to the PPC
The LRAS curve and the **production possibilities curve** show the same limit: the most an economy can keep producing when all resources are fully employed.

| Event | PPC | LRAS |
|---|---|---|
| More workers, capital or better technology | Shifts out | Shifts **right** |
| Resources sit idle | Point inside the curve | Output to the **left** of LRAS |
| War destroys factories | Shifts in | Shifts **left** |

A change in AD does **not** move LRAS.`,
      blocks: [],
      precheck: ask('What does the LRAS curve look like?',
        ['A vertical line at full-employment output', 'The price level has no effect on output in the long run.'],
        ['A horizontal line at the current price level', 'That would mean output can change with no change in prices.'],
        ['A line that slopes up', 'That is SRAS.'],
        ['A line that slopes down', 'That is AD.']),
      checkpoints: [
        ask('Which event shifts LRAS to the right?',
          ['Workers gain skills through better training', 'The economy can now produce more with full employment.'],
          ['Consumers spend more of their income', 'That shifts AD.'],
          ['The price level rises', 'LRAS does not depend on the price level.'],
          ['Unemployed workers find jobs', 'Output moves toward LRAS, but the limit stays the same.']),
        ask('In a recession, where is the economy on a PPC?',
          ['Inside the curve', 'Resources are idle, just as output is to the left of LRAS.'],
          ['On the curve', 'That means full employment.'],
          ['Outside the curve', 'That is beyond what the economy can keep up.'],
          ['On a curve that has shifted in', 'The economy still has its resources. It is not using them all.']),
      ],
      revisit: 'LRAS is vertical at full-employment output, like the PPC. Resources and technology shift it. The price level and AD do not.',
    },
    {
      id: '3.5',
      ced: 'MOD-2.G',
      title: 'Equilibrium and Output Gaps',
      minutes: 6,
      summary:
        'Short-run equilibrium is where AD crosses SRAS. If that point lies on LRAS, the economy is also in long-run equilibrium. Left of LRAS is a recessionary gap; ' +
        'right of it is an inflationary gap.',
      body: String.raw`### Two kinds of equilibrium
- **Short-run equilibrium:** AD crosses **SRAS**.
- **Long-run equilibrium:** all three curves cross at **one point**, so output is at full employment.

An economy is always in short-run equilibrium. It may or may not be in long-run equilibrium.

### Three possible positions
| Where AD crosses SRAS | Gap | Unemployment |
|---|---|---|
| **Left** of LRAS | **Recessionary** (negative) | **Above** the natural rate |
| **On** LRAS | None | At the natural rate |
| **Right** of LRAS | **Inflationary** (positive) | **Below** the natural rate |

How can output be **above** full employment? People work overtime and machines run without rest. It is possible for a while and cannot last.

### Drawing it for full credit
1. Vertical axis **Price level**, horizontal axis **Real GDP**.
2. Draw AD down, SRAS up, LRAS vertical. **Label each one.**
3. From the point where **AD and SRAS** cross, draw dashed lines to both axes. Label them $PL_1$ and $Y_1$.
4. Label full-employment output $Y_f$ where LRAS meets the horizontal axis.

${steps({
        title: 'Real GDP is \\$900 billion. Full-employment output is \\$1,000 billion. Describe the economy.',
        steps: [
          { title: 'Compare the two', body: '$900 - 1{,}000 = -100$. Output is \\$100 billion **below** full employment.' },
          { title: 'Name the gap', body: 'A negative gap is **recessionary**.' },
          { title: 'Unemployment', body: 'Firms need fewer workers than at full employment, so the actual rate is **above** the natural rate.' },
          { title: 'On the graph', body: 'AD and SRAS cross to the **left** of LRAS.' },
        ],
        answer: 'A recessionary gap of \\$100 billion, with unemployment above the natural rate.',
      })}`,
      blocks: [
        sort('Which gap is it?', ['Recessionary gap', 'Inflationary gap', 'No gap'],
          ['AD and SRAS cross to the left of LRAS', 'Recessionary gap', 'Output is below full employment.'],
          ['Unemployment is 3% and the natural rate is 5%', 'Inflationary gap', 'Unemployment below the natural rate means output is above full employment.'],
          ['All three curves cross at one point', 'No gap', 'This is long-run equilibrium.'],
          ['Factories run extra night shifts to keep up', 'Inflationary gap', 'Output is higher than the economy can keep up.'],
          ['Unemployment is 9% and the natural rate is 5%', 'Recessionary gap', 'Workers are idle, so output is below full employment.'],
          ['Unemployment equals the natural rate', 'No gap', 'That is what full employment means.']),
      ],
      precheck: ask('Where is short-run equilibrium on the AD–AS graph?',
        ['Where AD crosses SRAS', 'Total spending equals total output there.'],
        ['Where AD crosses LRAS', 'Actual output comes from AD and SRAS. LRAS only shows full employment.'],
        ['Where SRAS crosses LRAS', 'That leaves out demand.'],
        ['Where LRAS meets the horizontal axis', 'That marks full-employment output.']),
      checkpoints: [
        ask('Unemployment is 7% and the natural rate is 4.5%. What must be true?',
          ['Real GDP is below full-employment output', 'This is a recessionary gap.'],
          ['Real GDP is above full-employment output', 'Unemployment would then be below 4.5%.'],
          ['The economy is in long-run equilibrium', 'Unemployment would then equal the natural rate.'],
          ['LRAS has shifted left', 'High unemployment shows a gap, not a change in what the economy can produce.']),
        ask('What is true in long-run equilibrium?',
          ['Unemployment equals its natural rate', 'AD and SRAS cross on LRAS, at full employment.'],
          ['Unemployment equals zero', 'Frictional and structural unemployment remain.'],
          ['The price level is zero', 'Any price level is possible.'],
          ['Output is above full employment', 'That is an inflationary gap.']),
      ],
      revisit: 'Actual output is where AD meets SRAS. Left of LRAS: recessionary gap, high unemployment. Right of LRAS: inflationary gap, low unemployment.',
    },
    {
      id: '3.6',
      ced: 'MOD-2.H',
      title: 'Shocks in the Short Run',
      minutes: 7,
      summary:
        'A demand shock moves output and the price level in the same direction. A supply shock moves them in opposite directions. ' +
        'Inflation from rising demand is demand-pull; inflation from rising costs is cost-push.',
      body: String.raw`### The four shocks
| Shock | Price level | Output | Unemployment |
|---|---|---|---|
| AD shifts **right** | Up | Up | Down |
| AD shifts **left** | Down | Down | Up |
| SRAS shifts **right** | **Down** | Up | Down |
| SRAS shifts **left** | **Up** | Down | Up |

A shortcut: **demand** shocks move price level and output **together**. **Supply** shocks move them **apart**.

### Two causes of inflation
- **Demand-pull:** AD shifts right. Too much spending chases the goods available.
- **Cost-push:** SRAS shifts left. Rising costs push prices up while output falls. High inflation with high unemployment is often called **stagflation**.

To tell them apart, look at **output**. Rising output means demand-pull. Falling output means cost-push.

### Shift one curve
Most exam events move **one** curve in the short run. Do not also shift the other because "supply responds." That response is a move **along** the curve.

### Try it
For each event, predict the price level and output first. Then tap it. Leave the second row on "Short run."

${steps({
        title: 'Starting in long-run equilibrium, a drought doubles the cost of food and energy. What happens?',
        steps: [
          { title: 'Which curve?', body: 'Production costs change, so **SRAS**.' },
          { title: 'Which way?', body: 'Costs rise, so it shifts **left**.' },
          { title: 'New equilibrium', body: 'SRAS crosses AD higher and further left: the price level **rises** and real GDP **falls**.' },
          { title: 'Unemployment', body: 'Less output needs fewer workers, so unemployment **rises** above the natural rate.' },
        ],
        answer: 'Cost-push inflation with a recessionary gap.',
      })}`,
      blocks: [sim('adas-lab', { event: 'demand-up' })],
      precheck: ask('AD shifts right in the short run. What happens?',
        ['The price level and output both rise', 'Demand shocks move them in the same direction.'],
        ['The price level rises and output falls', 'That is what a leftward shift of SRAS does.'],
        ['The price level falls and output rises', 'That is what a rightward shift of SRAS does.'],
        ['Only the price level rises', 'That is the long-run result, after wages adjust.']),
      checkpoints: [
        ask('Inflation rises while real GDP falls. What is the most likely cause?',
          ['SRAS shifted left', 'Price level and output moved in opposite directions, so it is a supply shock.'],
          ['AD shifted right', 'Output would have risen.'],
          ['AD shifted left', 'The price level would have fallen.'],
          ['SRAS shifted right', 'The price level would have fallen and output risen.']),
        ask('A stock market crash makes households cut spending. What happens in the short run?',
          ['Output falls and unemployment rises', 'AD shifts left, and the price level falls too.'],
          ['Output falls and the price level rises', 'That is a supply shock.'],
          ['Output rises and unemployment falls', 'Less spending means less output.'],
          ['LRAS shifts left', 'The economy can still produce as much as before.']),
      ],
      revisit: 'Demand shocks move price level and output together; supply shocks move them apart. Demand-pull: AD right. Cost-push: SRAS left.',
    },
    {
      id: '3.7',
      ced: 'MOD-2.I',
      title: 'Long-Run Self-Adjustment',
      minutes: 7,
      summary:
        'If the government does nothing, wages adjust and SRAS shifts until output returns to full employment. ' +
        'A demand shock ends up changing only the price level. Growth is different: LRAS itself moves.',
      body: String.raw`### The rule
With **no policy action**, flexible wages and prices bring the economy back to full employment. The curve that moves is always **SRAS**.

| Gap | Labor market | Wages | SRAS shifts |
|---|---|---|---|
| **Recessionary** | Many jobless | **Fall** | **Right** |
| **Inflationary** | Workers scarce | **Rise** | **Left** |

AD does **not** shift back by itself. That is the most common wrong answer.

### Where it ends up
| Shock | Output in the long run | Price level in the long run |
|---|---|---|
| AD right | Back to $Y_f$ | **Higher** |
| AD left | Back to $Y_f$ | **Lower** |
| SRAS left or right | Back to $Y_f$ | Back to where it started |

### Try it
Start with "Demand falls," then tap **Wages adjust** and watch which curve moves. Repeat with "Demand rises."

${steps({
        title: 'Consumer spending rises. Trace the economy from long-run equilibrium back to long-run equilibrium.',
        steps: [
          { title: 'Short run', body: 'AD shifts right. Output rises above $Y_f$, the price level rises and unemployment falls below the natural rate.' },
          { title: 'Labor market', body: 'Workers are scarce and prices are higher, so workers win higher **nominal wages**.' },
          { title: 'Costs', body: 'Production costs rise, so **SRAS shifts left**.' },
          { title: 'Long run', body: 'It stops when output is back at $Y_f$. The price level has risen **twice**.' },
        ],
        answer: 'Same output and unemployment as before, at a higher price level.',
      })}

### Growth is not a gap
**Economic growth** is a rightward shift of **LRAS**. More resources or better technology raise full-employment output itself. Closing a recessionary gap only returns the economy to the output it could already produce.`,
      blocks: [
        sim('adas-lab', { event: 'demand-down', next: 'wages' }),
        plot('A recession corrects itself',
          'AD shifts left and output falls',
          'Unemployment rises above the natural rate',
          'Wages fall because many people want jobs',
          'SRAS shifts right as costs fall',
          'Output is back at full employment'),
      ],
      precheck: ask('An economy has a recessionary gap and the government does nothing. Which curve shifts in the long run?',
        ['SRAS shifts right', 'Wages fall, so production costs fall.'],
        ['AD shifts right', 'AD needs a new change in spending. Self-adjustment works through wages.'],
        ['LRAS shifts left', 'Full-employment output does not change.'],
        ['SRAS shifts left', 'That is the response to an inflationary gap.']),
      checkpoints: [
        ask('AD rises, and the economy then adjusts with no policy action. Compared with the start, what is different?',
          ['Only the price level, which is higher', 'Output and unemployment return to their starting values.'],
          ['Only real output, which is higher', 'Output returns to full employment.'],
          ['Both output and the price level are higher', 'That is the short-run result.'],
          ['Nothing at all', 'AD stays shifted, so the price level is permanently higher.']),
        ask('Why does SRAS shift left when there is an inflationary gap?',
          ['Workers are scarce, so wages rise', 'Higher wages raise production costs.'],
          ['Workers are laid off, so wages fall', 'That happens in a recessionary gap.'],
          ['The government raises taxes', 'Self-adjustment needs no policy.'],
          ['The economy loses capital', 'That would shift LRAS.']),
      ],
      revisit: 'Left alone, wages move SRAS until output is back at full employment. Demand shocks change only the price level in the long run. Growth shifts LRAS.',
    },
    {
      id: '3.8',
      ced: 'POL-1.A, POL-1.B',
      title: 'Fiscal Policy',
      minutes: 9,
      summary:
        'Fiscal policy uses government spending, taxes and transfers to move aggregate demand. Expansionary policy fights a recessionary gap; ' +
        'contractionary policy fights an inflationary gap. Lags make the timing hard.',
      body: String.raw`### Tools
**Fiscal policy** is the use of **government spending** and **taxes or transfers** to reach goals such as full employment.

| | Expansionary | Contractionary |
|---|---|---|
| **Use it in** | A **recessionary** gap | An **inflationary** gap |
| **Spending or transfers** | Raise | Cut |
| **Taxes** | Cut | Raise |
| **AD shifts** | Right | Left |
| **Output, price level** | Both rise | Both fall |

- Government spending changes AD **directly**.
- Taxes and transfers change AD **indirectly**: they change disposable income, and then consumption.

That is why the spending multiplier is larger.

### How much?
**Divide the gap by the multiplier.**

${steps({
        title: 'Output is \\$800 billion, full-employment output is \\$1,000 billion and the MPC is 0.8. Close the gap.',
        steps: [
          { title: 'Find the gap', body: '$1{,}000 - 800 = 200$. It is a **recessionary** gap, so use **expansionary** policy.' },
          { title: 'With spending alone', body: 'Multiplier $1 \\div 0.2 = 5$. Raise spending by $200 \\div 5 = 40$ billion dollars.' },
          { title: 'With taxes alone', body: 'Multiplier $-0.8 \\div 0.2 = -4$. Change taxes by $200 \\div (-4) = -50$: a tax **cut** of \\$50 billion.' },
          { title: 'Check', body: 'The tax cut must be larger, because households save part of it.' },
        ],
        answer: 'Raise spending by \\$40 billion, or cut taxes by \\$50 billion.',
      })}

These are the **minimum** changes, because they assume the price level stays constant.

### Policy or patience?
In the simulation, choose "Demand falls." Compare **Wages adjust** with **Fiscal policy**. Both restore full employment, but one ends at a lower price level and the other at the starting one. Then try "Costs rise." Expansionary policy brings back output and makes inflation worse.

### Lags
**Discretionary** fiscal policy is a deliberate choice by lawmakers. It takes time to:

1. notice the problem;
2. debate and pass a law;
3. spend the money or change the tax.

By then the economy may have changed, and the policy can push it the wrong way.`,
      blocks: [
        sim('adas-lab', { event: 'demand-down', next: 'fiscal' }),
        sort('Expansionary or contractionary?', ['Expansionary', 'Contractionary'],
          ['Cut income taxes', 'Expansionary', 'Disposable income and consumption rise.'],
          ['Build new railways', 'Expansionary', 'Government spending rises.'],
          ['Raise income taxes', 'Contractionary', 'Disposable income and consumption fall.'],
          ['Use it when unemployment is far above the natural rate', 'Expansionary', 'That is a recessionary gap.'],
          ['Use it when output is above full employment', 'Contractionary', 'That is an inflationary gap.'],
          ['Cut transfer payments', 'Contractionary', 'Households have less to spend.']),
      ],
      precheck: ask('Which policy fits a recessionary gap?',
        ['Raise government spending', 'AD shifts right and output rises.'],
        ['Raise income taxes', 'That lowers AD and makes the gap larger.'],
        ['Cut transfer payments', 'That lowers consumption and AD.'],
        ['Cut government spending', 'That is contractionary.']),
      checkpoints: [
        ask('Output is \\$150 billion above full employment and the MPC is 0.75. What change in taxes alone closes the gap?',
          ['Raise taxes by \\$50 billion', 'The tax multiplier is −3, and −150 ÷ −3 = +50.'],
          ['Raise taxes by \\$37.5 billion', 'That divides by the spending multiplier, 4.'],
          ['Cut taxes by \\$50 billion', 'A tax cut raises AD and makes an inflationary gap larger.'],
          ['Raise taxes by \\$150 billion', 'That ignores the multiplier.']),
        ask('Why is discretionary fiscal policy hard to time well?',
          ['It takes time to decide on and carry out', 'These lags mean it may arrive after the economy has changed.'],
          ['It has no effect on aggregate demand', 'It shifts AD.'],
          ['It works only at full employment', 'It is meant to close gaps.'],
          ['It is set automatically by the tax code', 'That describes automatic stabilizers.']),
      ],
      revisit: 'Expansionary for a recessionary gap, contractionary for an inflationary one. Change needed = gap ÷ multiplier. Lags make timing hard.',
    },
    {
      id: '3.9',
      ced: 'POL-1.C',
      title: 'Automatic Stabilizers',
      minutes: 5,
      summary:
        'Some policies fight the business cycle with no new law. In a recession tax revenue falls and transfer payments rise, which props up spending. ' +
        'In a boom the reverse happens and slows the economy.',
      body: String.raw`### What they are
**Automatic stabilizers** are parts of the tax and transfer system that change **by themselves** as GDP changes. No vote is needed, so there is little lag.

| | Recession | Expansion |
|---|---|---|
| **Tax revenue** | **Falls** as incomes fall | **Rises** as incomes rise |
| **Transfer payments** | **Rise** as more people qualify | **Fall** |
| **Effect on spending** | Falls less than it would | Rises less than it would |

Two examples: the **income tax** and **unemployment benefits**.

### They soften, they do not cure
Stabilizers make a recession **smaller**. They do not shift AD all the way back.

${steps({
        title: 'A worker’s income falls by \\$1,000. The tax rate is 20% and the MPC is 0.9. How much does spending fall?',
        steps: [
          { title: 'With no income tax', body: 'Disposable income falls by \\$1,000, so spending falls by $0.9 \\cdot 1{,}000 = 900$ dollars.' },
          { title: 'With the tax', body: 'The worker owes $0.2 \\cdot 1{,}000 = 200$ dollars less, so disposable income falls by only \\$800.' },
          { title: 'Spending now', body: '$0.9 \\cdot 800 = 720$ dollars' },
          { title: 'Compare', body: 'The tax system saved $900 - 720 = 180$ dollars of spending, and no one passed a law.' },
        ],
        answer: 'Spending falls by \\$720 instead of \\$900.',
      })}

### Automatic or discretionary?
Ask one question: **did lawmakers have to act?**

- More people collect benefits because more are unemployed: **automatic**.
- Congress votes to pay benefits for six more months: **discretionary**.

### The budget
In a recession, tax revenue falls and transfers rise, so the budget moves **toward a deficit** even if no law changes.`,
      blocks: [
        sort('Automatic or discretionary?', ['Automatic stabilizer', 'Discretionary policy'],
          ['Tax revenue falls because incomes fall', 'Automatic stabilizer', 'The tax rules are the same. Income changed.'],
          ['Congress passes a tax cut', 'Discretionary policy', 'It took a new law.'],
          ['More people qualify for food assistance in a recession', 'Automatic stabilizer', 'The program was already there.'],
          ['Lawmakers approve new highway spending', 'Discretionary policy', 'It took a new decision.'],
          ['A raise moves a worker into a higher tax bracket', 'Automatic stabilizer', 'Taxes rise by themselves as incomes grow.'],
          ['Congress sends every household a check', 'Discretionary policy', 'It is a new transfer that needs a vote.']),
      ],
      precheck: ask('What happens to tax revenue in a recession if no laws change?',
        ['It falls, because incomes fall', 'That leaves people with more to spend than they would have had.'],
        ['It rises, because the government needs money', 'Revenue depends on incomes, not on need.'],
        ['It stays the same, because rates are the same', 'The same rate on a smaller income brings in less.'],
        ['It falls to zero', 'Most people still have income and pay tax.']),
      checkpoints: [
        ask('How do automatic stabilizers act in an expansion?',
          ['Tax revenue rises and slows consumption', 'This helps keep the economy from overheating.'],
          ['Tax revenue falls and speeds up consumption', 'Revenue rises as incomes rise.'],
          ['Unemployment benefits rise', 'Fewer people are unemployed, so benefits fall.'],
          ['Congress must vote for each change', 'No new vote is needed.']),
        ask('Why do automatic stabilizers have shorter lags than discretionary policy?',
          ['They need no new law', 'The rules are already in place when the economy changes.'],
          ['They close every output gap completely', 'They reduce the size of a gap.'],
          ['They are run by the Federal Reserve', 'They are part of taxes and transfers.'],
          ['They are used only during expansions', 'They work in both directions.']),
      ],
      revisit: 'Taxes and transfers adjust by themselves: they support spending in a recession and slow it in a boom, with no new law and little lag.',
    },
  ],
};

export default pack;
