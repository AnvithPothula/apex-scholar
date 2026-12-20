/**
 * AP Microeconomics Unit 3: Production, Cost, and the Perfect Competition
 * Model — study pack.
 *
 * Written against the AP Microeconomics CED (topics 3.1–3.7): the production
 * function and diminishing marginal returns, short-run and long-run costs,
 * accounting and economic profit, the MR = MC rule, the shutdown and
 * entry/exit decisions, and perfect competition with its efficiency results.
 * The unit has no exclusion statements.
 *
 * The firm simulation (firm-lab) is an Apex component modeled on the Cost
 * Curves Visualizer MicroSim in Dan McCreary's "Economics" (CC BY-NC-SA 4.0),
 * with the shutdown rule and long-run entry/exit added; see `credits`. Its
 * cost function (TVC = q³ − 12q² + 60q, fixed cost 98) is the one the cost
 * tables in 3.2 use, so the numbers on the page and in the sim agree. The
 * book's chapter 3 production table has a text/table mismatch, so the
 * production numbers here are our own. Every number was recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-microeconomics/unit-3',
  subject: 'AP Microeconomics',
  unit: 'Unit 3: Production, Cost, and the Perfect Competition Model',
  examWeight: '22–25% of the exam',
  intro:
    'This unit is about firms. It starts with how output responds to more workers, turns that into cost curves, and then uses ' +
    'one rule, produce where marginal revenue equals marginal cost, to decide how much a firm makes, when it shuts down and ' +
    'when firms enter or leave. Perfect competition, the benchmark for every market structure in Unit 4, closes it out.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Economics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/economics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The firm simulation is rebuilt from its Cost Curves Visualizer MicroSim.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: 'PRD-1.A.1–1.A.3',
      title: 'The Production Function',
      minutes: 6,
      summary:
        'The production function links inputs to output. Adding workers to a fixed amount of capital raises output, but past ' +
        'some point each extra worker adds less: diminishing marginal returns. Marginal product pulls average product up or down.',
      body: String.raw`### Short run and long run
The **short run** is any period in which at least one input (usually the building and machines, called **capital**) is fixed. In the **long run** every input can change. The **production function** says how much output each combination of inputs produces.

### Three measures of output
- **Total product (TP)**: all the output produced.
- **Marginal product (MP)**: the extra output from one more worker, $MP = \Delta TP \div \Delta L$.
- **Average product (AP)**: output per worker, $AP = TP \div L$.

A sandwich shop with one kitchen:

| Workers | Total product | Marginal product |
|---|---|---|
| 0 | 0 | |
| 1 | 10 | 10 |
| 2 | 25 | 15 |
| 3 | 45 | 20 |
| 4 | 60 | 15 |
| 5 | 70 | 10 |
| 6 | 75 | 5 |

Average product: 10, 12.5, 15, 15, 14 and 12.5 sandwiches per worker.

### Diminishing marginal returns
The second and third workers add more than the first: they **specialize** (one slices, one toasts). From the fourth worker on, each adds less, because they share the same kitchen. That's **diminishing marginal returns**: holding other inputs fixed, adding more of one input eventually adds less and less output. It's a short-run idea, and it is why marginal cost eventually rises (3.2).

Total product keeps rising as long as MP is positive, and peaks when MP reaches zero. If MP turns negative, workers get in each other's way.

### Marginal pulls the average
If the next worker's MP is **above** AP, AP rises; if **below**, AP falls. So MP crosses AP at AP's **maximum**. (A test score above your average raises the average.) In the table, the fourth worker's MP of 15 equals AP of 15, and AP falls after that.

Drag the slider: better tools stretch both curves up, but MP still crosses AP at its peak, and TP still peaks where MP hits zero (8 workers).

${graph({
  title: 'Marginal and average product as workers are added',
  x: [0, 9], y: [-6, 18],
  xLabel: 'Workers (L)', yLabel: 'Output per worker',
  curves: [
    { expr: 'k * (6*x - 0.75*x^2)', label: 'Marginal product' },
    { expr: 'k * (3*x - 0.25*x^2)', label: 'Average product' },
  ],
  params: { k: { min: 0.5, max: 1.5, value: 1, step: 0.1, label: 'Productivity (better tools)' } },
})}`,
      precheck: {
        question: 'A bakery goes from 3 to 4 workers and total output rises from 45 to 60 loaves. The marginal product of the fourth worker is',
        choices: ['15 loaves', '60 loaves', '15 loaves per worker on average', '105 loaves'],
        answer: 0,
        explanations: [
          'Correct. MP is the change in total product: 60 − 45 = 15.',
          'Incorrect. 60 is total product with 4 workers, not what the fourth worker added.',
          'Incorrect. Average product with 4 workers is 60 ÷ 4 = 15 too, but that\'s a coincidence here: MP is the change in output, not output per worker.',
          'Incorrect. The two totals are subtracted, not added.',
        ],
      },
      checkpoints: [
        {
          question: 'Diminishing marginal returns occur when',
          choices: [
            'adding more of one input, with other inputs fixed, eventually adds less and less output',
            'adding more of every input raises output by a smaller percentage',
            'total product falls as workers are added',
            'average product rises as workers are added',
          ],
          answer: 0,
          explanations: [
            'Correct. It is a short-run idea: one input varies while another (capital) is held fixed.',
            'Incorrect. Changing every input is the long run; that describes decreasing returns to scale (3.3).',
            'Incorrect. Total product keeps rising while MP is positive; diminishing returns means MP is falling, not negative.',
            'Incorrect. Rising average product is not what defines diminishing returns.',
          ],
        },
        {
          question: 'A firm\'s average product of labor is 20 units. The next worker hired has a marginal product of 12 units. Average product will',
          choices: ['fall', 'rise', 'stay at 20', 'fall to 12'],
          answer: 0,
          explanations: [
            'Correct. A marginal value below the average pulls the average down.',
            'Incorrect. Only a marginal product above 20 would raise the average.',
            'Incorrect. The average stays put only if the marginal product equals it.',
            'Incorrect. The average falls, but only part of the way: the other workers still average 20.',
          ],
        },
      ],
      revisit:
        'MP = ΔTP ÷ ΔL; AP = TP ÷ L. Specialization can make MP rise at first; then diminishing marginal returns (one input fixed). ' +
        'MP above AP pulls AP up, below pulls it down, so MP crosses AP at AP\'s max. TP peaks where MP = 0.',
    },
    {
      id: '3.2',
      ced: 'PRD-1.A.4–1.A.8',
      title: 'Short-Run Production Costs',
      minutes: 9,
      summary:
        'Total cost is fixed cost plus variable cost. Dividing by output gives the average costs, and the change in total cost from ' +
        'one more unit is marginal cost. Diminishing returns make MC rise, and MC crosses AVC and ATC at their lowest points.',
      body: String.raw`### Fixed and variable cost
- **Fixed cost (FC)** doesn't change with output, even at zero output: rent, insurance, a loan payment.
- **Variable cost (VC)** rises with output: materials, hourly wages, energy for the machines.
- **Total cost**: $TC = FC + VC$.

### Per-unit costs
- **Average fixed cost**: $AFC = FC \div Q$. It falls the whole way, as the same fixed cost is spread over more units.
- **Average variable cost**: $AVC = VC \div Q$.
- **Average total cost**: $ATC = TC \div Q = AFC + AVC$.
- **Marginal cost**: $MC = \Delta TC \div \Delta Q$, the cost of one more unit. Fixed cost doesn't change, so MC is also $\Delta VC \div \Delta Q$.

One firm with a fixed cost of \$98 (the same firm as the simulation in 3.6):

| Output | Total cost | Marginal cost |
|---|---|---|
| 0 | \$98 | |
| 4 | \$210 | \$13 |
| 5 | \$223 | \$13 |
| 6 | \$242 | \$19 |
| 7 | \$273 | \$31 |
| 8 | \$322 | \$49 |

| Output | AVC | ATC |
|---|---|---|
| 4 | \$28 | \$52.50 |
| 5 | \$25 | \$44.60 |
| 6 | \$24 | \$40.33 |
| 7 | \$25 | \$39 |
| 8 | \$28 | \$40.25 |

### Why the curves have their shapes
- **MC is U-shaped.** Specialization and the division of labor lower marginal cost at first. Then diminishing marginal returns set in: each worker adds less output, so each extra unit takes more labor and costs more. MC slopes up.
- **MC crosses AVC and ATC at their minimums**, for the same reason as MP and AP: a marginal cost below the average pulls it down, above pushes it up. In the table, the 7th unit (MC \$31) is below ATC, so ATC falls to \$39; the 8th (MC \$49) is above, so ATC rises.
- **The gap between ATC and AVC is AFC**, which shrinks as output grows, so the two curves get closer.

### What shifts cost curves
- A higher **wage or material price** raises VC, so MC, AVC and ATC all shift **up**.
- Higher **productivity** (better technology or training) lowers them.
- A change in **fixed cost** (a rent increase, a lump-sum license fee) moves only AFC and ATC. MC and AVC don't change, so the firm's best output doesn't either. That's a favorite exam question.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'A bakery\'s short-run costs: fixed or variable?',
            buckets: ['Fixed cost', 'Variable cost'],
            items: [
              { label: 'Monthly rent on the shop', bucket: 0, why: 'Rent is owed whether the bakery makes 0 loaves or 5,000.' },
              { label: 'Insurance premium', bucket: 0, why: 'The premium doesn\'t depend on how much is baked.' },
              { label: 'Payments on the loan for the ovens', bucket: 0, why: 'The loan is repaid on schedule regardless of output.' },
              { label: 'A yearly business license fee', bucket: 0, why: 'A lump-sum fee doesn\'t change with output.' },
              { label: 'Flour and butter', bucket: 1, why: 'More loaves need more ingredients.' },
              { label: 'Wages of hourly bakers', bucket: 1, why: 'Making more means paying for more labor hours.' },
              { label: 'Gas to run the ovens', bucket: 1, why: 'More baking burns more gas.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A firm\'s total cost rises from \\$500 to \\$540 when output rises from 20 to 21 units. Its marginal cost of the 21st unit is',
        choices: ['\\$40', '\\$540', '\\$25.71', '\\$27'],
        answer: 0,
        explanations: [
          'Correct. MC = ΔTC ÷ ΔQ = (540 − 500) ÷ 1.',
          'Incorrect. That\'s total cost, not the cost of one more unit.',
          'Incorrect. That\'s ATC at 21 units (540 ÷ 21), an average, not a marginal cost.',
          'Incorrect. That divides total cost by 20, which is neither the average nor the marginal cost.',
        ],
      },
      checkpoints: [
        {
          question: 'A city raises the yearly license fee every restaurant pays by a fixed amount. In the short run, a restaurant\'s',
          choices: [
            'ATC rises, but MC and AVC don\'t change',
            'MC, AVC and ATC all rise',
            'MC rises, so it produces less',
            'AVC rises, but ATC doesn\'t change',
          ],
          answer: 0,
          explanations: [
            'Correct. A lump-sum fee is a fixed cost: it raises AFC and so ATC, but leaves the cost of each extra unit unchanged.',
            'Incorrect. That would follow a higher per-unit cost, like a wage rise. A fixed fee doesn\'t touch variable cost.',
            'Incorrect. MC is the change in total cost from one more unit; a fixed fee is the same at every output, so MC is unchanged.',
            'Incorrect. It is the other way round: fixed cost is in ATC but not AVC.',
          ],
        },
        {
          question: 'A firm is producing where its marginal cost is below its average total cost. If it produces one more unit, ATC will',
          choices: ['fall', 'rise', 'stay the same', 'equal MC'],
          answer: 0,
          explanations: [
            'Correct. A unit that costs less than the current average pulls the average down.',
            'Incorrect. ATC rises only when MC is above it.',
            'Incorrect. ATC is unchanged only where MC equals ATC, at ATC\'s minimum.',
            'Incorrect. The new unit lowers the average, but the average of all units won\'t drop all the way to one unit\'s cost.',
          ],
        },
        {
          question: 'Why does a firm\'s marginal cost curve eventually slope upward in the short run?',
          choices: [
            'Diminishing marginal returns: each extra worker adds less output, so each extra unit needs more labor',
            'Fixed cost is spread over more units',
            'The firm must pay a higher price for its product',
            'Economies of scale',
          ],
          answer: 0,
          explanations: [
            'Correct. Falling marginal product means rising marginal cost.',
            'Incorrect. Spreading fixed cost lowers AFC; it doesn\'t affect MC at all.',
            'Incorrect. The product\'s price is revenue, not cost.',
            'Incorrect. Economies of scale are a long-run idea and lower average cost.',
          ],
        },
      ],
      revisit:
        'TC = FC + VC. AFC = FC/Q (always falling), AVC = VC/Q, ATC = TC/Q = AFC + AVC, MC = ΔTC/ΔQ. MC dips (specialization) then ' +
        'rises (diminishing returns) and crosses AVC and ATC at their minimums. Input prices shift MC, AVC, ATC; fixed cost moves only AFC and ATC.',
    },
    {
      id: '3.3',
      ced: 'PRD-1.A.9–1.A.12',
      title: 'Long-Run Production Costs',
      minutes: 6,
      summary:
        'In the long run every cost is variable, so a firm chooses its size. As it grows, long-run average total cost may fall ' +
        '(economies of scale), stay flat (constant returns) or rise (diseconomies). Where it first bottoms out, the minimum efficient ' +
        'scale, helps decide how many firms a market can hold.',
      body: String.raw`### Every cost is variable
In the long run a firm can build a bigger plant or move to a smaller one, so **all costs are variable**. The **long-run average total cost (LRATC)** curve shows the lowest average cost of producing each output when the firm picks the best plant size for it.

### Returns to scale
Scale up **every** input by the same proportion, and output can respond three ways:

| Double every input, output... | Returns to scale | Long-run ATC |
|---|---|---|
| more than doubles | Increasing | falls: **economies of scale** |
| exactly doubles | Constant | flat: **constant returns** |
| less than doubles | Decreasing | rises: **diseconomies of scale** |

**Economies of scale** come from specialized workers and machines, bulk buying, and spreading big setup costs. **Diseconomies** come from size itself: layers of management, slow communication, workers who are hard to coordinate.

Don't mix this up with diminishing marginal returns. That is a short-run idea (one input fixed); returns to scale is long-run (every input changes).

### Minimum efficient scale
The **minimum efficient scale (MES)** is the smallest output at which LRATC reaches its lowest level.
- **Small MES** compared with market demand (restaurants, hair salons): many small firms can each produce cheaply, so the market can hold many firms.
- **Large MES** (aircraft, electricity networks): a firm must be huge to have low costs, so only a few firms survive, or even one. That's a source of the concentrated market structures in Unit 4.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'A firm doubles all its inputs. Which range of LRATC is it in?',
            buckets: ['Economies of scale', 'Constant returns to scale', 'Diseconomies of scale'],
            items: [
              { label: 'Output goes from 1,000 to 2,500 units', bucket: 0, why: 'Output more than doubled, so average cost falls.' },
              { label: 'A bigger plant lets workers each specialize in one task', bucket: 0, why: 'Specialization at a larger scale lowers average cost.' },
              { label: 'Buying steel in bulk earns a large discount', bucket: 0, why: 'Bulk buying lowers cost per unit as the firm grows.' },
              { label: 'Output goes from 1,000 to 2,000 units', bucket: 1, why: 'Output exactly doubled, so average cost is unchanged.' },
              { label: 'Output goes from 1,000 to 1,600 units', bucket: 2, why: 'Output less than doubled, so average cost rises.' },
              { label: 'Five new layers of managers slow every decision', bucket: 2, why: 'Coordination problems of size raise average cost.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A firm triples its workers, machines and floor space, and its output triples. It is experiencing',
        choices: ['constant returns to scale', 'economies of scale', 'diminishing marginal returns', 'diseconomies of scale'],
        answer: 0,
        explanations: [
          'Correct. Output rose in the same proportion as every input, so long-run average cost is flat.',
          'Incorrect. Economies of scale need output to rise by more than the inputs.',
          'Incorrect. Diminishing returns is short run, with one input fixed. Here every input changed.',
          'Incorrect. Diseconomies need output to rise by less than the inputs.',
        ],
      },
      checkpoints: [
        {
          question: 'In an industry, a firm reaches its lowest long-run average cost only at an output equal to most of market demand. The industry is likely to have',
          choices: ['few firms', 'many small firms', 'many firms earning economic profit in the long run', 'no fixed costs'],
          answer: 0,
          explanations: [
            'Correct. A large minimum efficient scale leaves room for only a few low-cost firms.',
            'Incorrect. Small firms would have much higher average cost and couldn\'t compete.',
            'Incorrect. Minimum efficient scale says how many firms fit, not that profits persist.',
            'Incorrect. Plant size is a long-run choice; it doesn\'t mean fixed costs vanish in the short run.',
          ],
        },
        {
          question: 'Which describes the long run for a firm?',
          choices: [
            'All inputs are variable, so there are no fixed costs',
            'At least one input is fixed',
            'A period longer than one year',
            'The firm can change output but not plant size',
          ],
          answer: 0,
          explanations: [
            'Correct. The long run is defined by every input being adjustable, not by a length of time.',
            'Incorrect. That defines the short run.',
            'Incorrect. The long run is a planning idea, not a calendar length; it can be weeks for a food truck or years for a steel mill.',
            'Incorrect. Fixed plant size is the short run.',
          ],
        },
      ],
      revisit:
        'Long run: all inputs and costs variable. Double all inputs: output more than doubles = economies of scale (LRATC falls), ' +
        'doubles = constant, less = diseconomies (LRATC rises). MES = lowest output at minimum LRATC; large MES → few firms.',
    },
    {
      id: '3.4',
      ced: 'CBA-2.C.1–2.C.2',
      title: 'Types of Profit',
      minutes: 5,
      summary:
        'Accounting profit subtracts only explicit (money) costs. Economic profit also subtracts implicit costs: what the owner gives ' +
        'up to run the firm. Zero economic profit is normal profit, enough to keep the owner in the business. Firms respond to economic profit.',
      body: String.raw`### Explicit and implicit costs
- **Explicit costs** are money paid out: wages, rent, materials.
- **Implicit costs** are opportunities given up, with no money changing hands: the salary the owner could earn elsewhere, the interest their savings would earn, compensation for the risk they take.

### Two kinds of profit
- **Accounting profit** = total revenue − explicit costs
- **Economic profit** = total revenue − explicit costs − implicit costs

Economic profit is always less than or equal to accounting profit.

**Normal profit** is zero economic profit. Total revenue just covers every cost, including the owner's opportunity cost, so the owner earns exactly what they'd get in their best alternative. That's enough to stay, but there's no extra pull to enter. Firms respond to **economic** profit:
- **Positive** economic profit draws new firms in.
- **Zero** economic profit (normal profit) means no one wants to enter or leave.
- **Negative** economic profit (a loss) makes firms leave in the long run, even when accounting profit is positive.

${steps({
  title: 'Maya leaves a \\$60,000 job to run a bakery. Accounting and economic profit?',
  steps: [
    { title: 'The numbers', body: 'Revenue \\$200,000. She pays \\$130,000 for ingredients, staff and rent. She gives up her \\$60,000 salary and the \\$5,000 interest her \\$100,000 savings (now in the ovens) would have earned.' },
    { title: 'Accounting profit', body: '\\$200,000 − \\$130,000 = \\$70,000' },
    { title: 'Implicit costs', body: '\\$60,000 + \\$5,000 = \\$65,000' },
    { title: 'Economic profit', body: '\\$70,000 − \\$65,000 = \\$5,000' },
  ],
  answer: 'Accounting profit is \\$70,000; economic profit is \\$5,000, so the bakery is worth staying in, by a little.',
})}`,
      precheck: {
        question: 'A firm earns an accounting profit of \\$40,000. Its owner could earn \\$50,000 working elsewhere. Its economic profit is',
        choices: ['−\\$10,000', '\\$40,000', '\\$90,000', '\\$10,000'],
        answer: 0,
        explanations: [
          'Correct. Economic profit = accounting profit − implicit cost = 40,000 − 50,000.',
          'Incorrect. That\'s accounting profit; it leaves out the salary the owner gives up.',
          'Incorrect. The implicit cost is subtracted, not added.',
          'Incorrect. The sign is wrong: the implicit cost is larger, so this is a loss.',
        ],
      },
      checkpoints: [
        {
          question: 'A firm is earning a normal profit. This means',
          choices: [
            'its economic profit is zero, but its accounting profit can be positive',
            'its accounting profit is zero',
            'it will leave the market in the long run',
            'new firms are attracted to the market',
          ],
          answer: 0,
          explanations: [
            'Correct. Revenue covers every cost including the owner\'s opportunity cost; the accounting profit is what pays that implicit cost.',
            'Incorrect. Zero accounting profit would leave the owner\'s implicit costs uncovered, an economic loss.',
            'Incorrect. Normal profit is enough to stay: it matches the owner\'s best alternative.',
            'Incorrect. Only positive economic profit draws in new firms.',
          ],
        },
        {
          question: 'Which is an implicit cost of running a business?',
          choices: [
            'The interest the owner\'s savings would have earned if not invested in the firm',
            'Wages paid to employees',
            'Rent paid for the building',
            'Interest paid on a bank loan',
          ],
          answer: 0,
          explanations: [
            'Correct. No money is paid out; it is the return the owner gives up.',
            'Incorrect. Wages are paid in money, so they are explicit.',
            'Incorrect. Rent paid is an explicit cost.',
            'Incorrect. Interest actually paid to a bank is explicit. Interest the owner forgoes on their own money is implicit.',
          ],
        },
      ],
      revisit:
        'Accounting profit = TR − explicit costs. Economic profit = TR − explicit − implicit (forgone salary, forgone interest, risk). ' +
        'Normal profit = zero economic profit. Positive economic profit → entry; losses → exit in the long run.',
    },
    {
      id: '3.5',
      ced: 'CBA-2.D.1',
      title: 'Profit Maximization',
      minutes: 5,
      summary:
        'A firm makes the most profit by producing every unit whose marginal revenue is at least its marginal cost, and stopping where ' +
        'MR = MC. That single rule holds in every market structure.',
      body: String.raw`### The rule: MR = MC
**Marginal revenue (MR)** is the extra revenue from selling one more unit. If a unit brings in more than it costs ($MR > MC$), making it adds to profit; if it costs more than it brings in ($MR < MC$), making it lowers profit. So the firm keeps producing until $MR = MC$.

With a table, produce the **last unit where MR is at least MC** (on the rising part of MC). With a graph, find where the MR curve crosses the **upward-sloping** part of MC.

A firm that can sell every unit at \$18 (so MR = \$18), with fixed cost \$20:

| Output | Total cost | Marginal cost |
|---|---|---|
| 3 | \$44 | \$8 |
| 4 | \$56 | \$12 |
| 5 | \$72 | \$16 |
| 6 | \$94 | \$22 |

${steps({
  title: 'Price (and MR) is \\$18. How much should the firm make, and what is its profit?',
  steps: [
    { title: 'Compare MR with MC', body: 'The 4th unit costs \\$12 and the 5th \\$16, both below \\$18: make them. The 6th costs \\$22, more than \\$18: don\'t.' },
    { title: 'Output', body: 'q = 5' },
    { title: 'Profit', body: 'TR = \\$18 × 5 = \\$90. Profit = \\$90 − \\$72 = \\$18' },
    { title: 'Check the neighbors', body: 'At 4: \\$72 − \\$56 = \\$16. At 6: \\$108 − \\$94 = \\$14. Both are lower.' },
  ],
  answer: 'Produce 5 units for a profit of \\$18',
})}

Two traps:
- The goal is the most **profit**, not the most revenue or the lowest ATC. Profit-maximizing output is usually not where ATC is lowest.
- MR = MC gives the **best** output, which might still lose money. Whether to produce at all is the shutdown decision (3.6).`,
      precheck: {
        question: 'At its current output, a firm\'s marginal revenue is \\$30 and its marginal cost is \\$22. To raise profit it should',
        choices: ['produce more', 'produce less', 'keep output the same', 'shut down'],
        answer: 0,
        explanations: [
          'Correct. The next unit adds \\$30 of revenue and only \\$22 of cost, so profit rises until MR = MC.',
          'Incorrect. Cutting output would give up units that each add \\$8 to profit.',
          'Incorrect. Output is optimal only where MR = MC.',
          'Incorrect. Units with MR above MC add to profit; shutting down gives that up.',
        ],
      },
      checkpoints: [
        {
          question: 'A price-taking firm\'s marginal cost is \\$8 for its 3rd unit, \\$12 for its 4th, \\$16 for its 5th and \\$22 for its 6th. If the price is \\$13, its profit-maximizing output is',
          choices: ['4 units', '5 units', '3 units', '6 units'],
          answer: 0,
          explanations: [
            'Correct. The 4th unit costs \\$12, at most \\$13; the 5th costs \\$16, more than \\$13.',
            'Incorrect. The 5th unit costs \\$16, more than the \\$13 it brings in.',
            'Incorrect. The 4th unit still adds \\$1 to profit (13 − 12).',
            'Incorrect. The 6th unit costs \\$22, far above \\$13.',
          ],
        },
        {
          question: 'A firm is producing where MR = MC. Which must be true?',
          choices: [
            'No change in output can raise its profit',
            'Its economic profit is positive',
            'It is producing at minimum ATC',
            'It is maximizing total revenue',
          ],
          answer: 0,
          explanations: [
            'Correct. That is what MR = MC means: the best profit (or smallest loss) available.',
            'Incorrect. The best available result can still be a loss if price is below ATC.',
            'Incorrect. Minimum ATC is where MC = ATC, generally a different output.',
            'Incorrect. Revenue keeps rising with output in perfect competition; the firm stops where the extra cost catches up.',
          ],
        },
      ],
      revisit:
        'Produce while MR ≥ MC; stop at MR = MC on rising MC. It maximizes profit (or minimizes loss), not revenue, and isn\'t ' +
        'necessarily at minimum ATC. Whether to produce at all is a separate check: P vs AVC.',
    },
    {
      id: '3.6',
      ced: 'PRD-2.A.1–2.A.2',
      title: 'Short-Run Production and Long-Run Entry and Exit',
      minutes: 9,
      summary:
        'In the short run a firm keeps producing as long as price covers average variable cost, even at a loss, because shutting down ' +
        'still leaves it paying fixed cost. In the long run, with no barriers, profit draws firms in and losses push them out.',
      body: String.raw`### Short run: operate or shut down?
A firm that **shuts down** produces nothing and has no variable cost, but it still owes its fixed cost. So shutting down means losing exactly the fixed cost. Producing at a loss is better as long as revenue covers the variable cost:
- **Operate** if $TR \ge TVC$, which is the same as $P \ge AVC$.
- **Shut down** if $TR < TVC$, which is $P < AVC$.

The **shutdown point** is the minimum of AVC. The **break-even point** is the minimum of ATC. Between them the firm loses money but keeps producing, because its revenue covers all of its variable cost and some of its fixed cost.

| Price | Short-run result |
|---|---|
| Above minimum ATC | economic profit |
| Equal to minimum ATC | normal profit (break even) |
| Between min AVC and min ATC | a loss, but keep producing |
| Below minimum AVC | shut down: lose fixed cost |

For a price-taking firm, the part of MC above minimum AVC is its **short-run supply curve**: at each price, it produces where $P = MC$.

### Long run: enter or exit
In the long run nothing is fixed, so a firm can leave without paying anything. With **no barriers to entry or exit**:
- **Economic profit** draws firms in. Market supply shifts right and the price falls.
- **Economic losses** push firms out. Market supply shifts left and the price rises.

This continues until economic profit is zero. Entry and exit decisions look at ATC (all costs), not just AVC.

### Try it
The simulation is the firm from the 3.2 tables. At \$60 it makes 8 units for a \$158 profit. At \$30 it loses \$60.61 but keeps producing, since shutting down would lose all \$98 of fixed cost. Below \$24 it shuts down. Try raising the fixed cost: output and the shutdown price don't move, only ATC and the profit.`,
      blocks: [{ type: 'sim', sim: 'firm-lab' }],
      precheck: {
        question: 'A firm\'s fixed cost is \\$500. At its best output, total revenue is \\$1,200 and total variable cost is \\$1,000. In the short run the firm should',
        choices: [
          'keep producing, losing \\$300 rather than \\$500',
          'shut down, because it is losing money',
          'keep producing, because it earns a \\$200 profit',
          'shut down, losing \\$300',
        ],
        answer: 0,
        explanations: [
          'Correct. TR covers TVC with \\$200 left toward fixed cost: loss = 1,200 − 1,500 = −\\$300, better than −\\$500 from shutting down.',
          'Incorrect. Shutting down loses the whole \\$500 fixed cost, a bigger loss.',
          'Incorrect. That ignores the \\$500 fixed cost; total cost is \\$1,500.',
          'Incorrect. Shutting down loses the fixed cost, \\$500, not \\$300.',
        ],
      },
      checkpoints: [
        {
          question: 'A perfectly competitive firm\'s minimum AVC is \\$8 and its minimum ATC is \\$12. The market price is \\$10. In the short run the firm',
          choices: [
            'produces where P = MC and earns an economic loss',
            'shuts down',
            'produces and earns an economic profit',
            'produces and breaks even',
          ],
          answer: 0,
          explanations: [
            'Correct. \\$10 covers AVC (\\$8) but not ATC (\\$12): a loss, smaller than shutting down.',
            'Incorrect. It shuts down only below minimum AVC, \\$8.',
            'Incorrect. Price is below minimum ATC, so every output loses money.',
            'Incorrect. Breaking even needs price equal to minimum ATC, \\$12.',
          ],
        },
        {
          question: 'Firms in a market with no barriers to entry are earning economic losses. In the long run,',
          choices: [
            'firms exit, market supply decreases, and the price rises until economic profit is zero',
            'firms enter, and the price falls',
            'the losses continue, because fixed costs can\'t be avoided',
            'the government must set a price floor',
          ],
          answer: 0,
          explanations: [
            'Correct. Exit shifts market supply left, raising price to minimum ATC.',
            'Incorrect. Entry follows profit, not losses.',
            'Incorrect. In the long run no cost is fixed, so firms can leave.',
            'Incorrect. Exit restores normal profit without any policy.',
          ],
        },
        {
          question: 'In the simulation, the firm\'s fixed cost rises from \\$98 to \\$150 while the price stays at \\$60. Its profit-maximizing output',
          choices: ['stays at 8 units', 'falls below 8 units', 'rises above 8 units', 'falls to zero, because the firm shuts down'],
          answer: 0,
          explanations: [
            'Correct. Fixed cost doesn\'t change MC, so MR = MC at the same output; profit falls by \\$52 to \\$106.',
            'Incorrect. Only a change in MC (or price) moves the output where MR = MC.',
            'Incorrect. Nothing about the extra cost of each unit changed.',
            'Incorrect. Shutting down depends on price versus AVC, which fixed cost doesn\'t affect, and the firm is still profitable.',
          ],
        },
      ],
      revisit:
        'Short run: operate if P ≥ AVC (TR ≥ TVC), shut down if P < min AVC, losing FC. Loss but operate between min AVC and min ATC. ' +
        'Supply curve = MC above min AVC. Long run, no barriers: profit → entry (S right, P falls); loss → exit (S left, P rises) until zero economic profit.',
    },
    {
      id: '3.7',
      ced: 'PRD-3.A.1–3.A.9',
      title: 'Perfect Competition',
      minutes: 10,
      summary:
        'Perfectly competitive firms are price takers: each faces a horizontal demand curve at the market price, so P = MR. In the ' +
        'short run they can profit or lose; in the long run entry and exit drive the price to minimum ATC, where the market is both ' +
        'allocatively and productively efficient.',
      body: String.raw`### The model
- **Many** buyers and sellers, each too small to affect the price.
- An **identical** (standardized) product.
- **No barriers** to entry or exit.
- Good information: buyers and sellers know the price.

So each firm is a **price taker**: it can sell as much as it wants at the market price and nothing above it. Its demand curve is **horizontal** at that price, and every unit adds the price to revenue:

$$P = MR = AR = d$$

### Two graphs side by side
Exam graphs pair the **market** (downward demand, upward supply, setting the price) with one **firm** (that price drawn as the horizontal $MR = d$ line over the firm's cost curves). The firm produces where $MR = MC$. Profit or loss is the rectangle between price and ATC at that output:

$$\text{Profit} = (P - ATC) \times q$$

With $P = \$60$, $q = 8$ and $ATC = \$40.25$, that's $19.75 \times 8 = \$158$, the simulation's number in 3.6.

### From short run to long run
Short-run price can sit above or below its long-run level:
- **Above minimum ATC**: profit → firms enter → market supply shifts right → price falls.
- **Below minimum ATC**: losses → firms exit → market supply shifts left → price rises.

In **long-run equilibrium** every firm produces at its efficient scale and earns zero economic profit:

$$P = MR = MC = \text{minimum } ATC$$

### Why this market is efficient
- **Allocative efficiency**: $P = MC$. The price shows what the last unit is worth to buyers (marginal benefit), and MC shows what it costs to make. Equal means exactly the right amount is produced, and total surplus is as large as it can be.
- **Productive efficiency**: $P = \text{minimum } ATC$. Goods are made at the lowest possible average cost. This one holds only in long-run equilibrium.

Prices carry the information: a higher price tells producers buyers value more output, and gives them the incentive to make it.

### Constant, increasing and decreasing cost industries
After entry, does the new long-run price match the old one? It depends on what entry does to firms' costs:
- **Constant cost**: input prices don't change as the industry grows. Price returns to the same minimum ATC; long-run industry supply is **horizontal**.
- **Increasing cost**: more firms bid up input prices (land, skilled labor), raising every firm's costs. The new long-run price is **higher**; long-run supply slopes **up**.
- **Decreasing cost**: growth makes inputs cheaper (a bigger supplier network). The new long-run price is **lower**; long-run supply slopes **down**.`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Price taker', back: 'A firm too small to affect the market price; it faces a horizontal demand curve, so P = MR.' },
            { front: 'Short-run profit in perfect competition', back: 'P above ATC at q* (where MR = MC). Profit = (P − ATC) × q.' },
            { front: 'Long-run equilibrium', back: 'P = MR = MC = minimum ATC; zero economic profit; no entry or exit.' },
            { front: 'Allocative efficiency', back: 'P = MC: price (marginal benefit) equals marginal cost, so total surplus is maximized.' },
            { front: 'Productive efficiency', back: 'P = minimum ATC: output produced at the lowest possible average cost.' },
            { front: 'Increasing cost industry', back: 'Entry raises input prices, so the long-run price rises and long-run supply slopes up.' },
          ],
        },
      ],
      precheck: {
        question: 'A perfectly competitive firm sells its output at a market price of \\$15. Its marginal revenue from the next unit is',
        choices: ['\\$15', 'less than \\$15, because it must lower its price to sell more', 'more than \\$15', 'zero'],
        answer: 0,
        explanations: [
          'Correct. A price taker sells every unit at the market price, so MR = P.',
          'Incorrect. That describes a firm with market power (Unit 4). A price taker can sell all it wants at \\$15.',
          'Incorrect. It can\'t charge more than the market price, or buyers go elsewhere.',
          'Incorrect. Each unit sold still brings in \\$15.',
        ],
      },
      checkpoints: [
        {
          question: 'At a market price of \\$20, a perfectly competitive firm produces 100 units, where its ATC is \\$16. Its economic profit is',
          choices: ['\\$400', '\\$2,000', '\\$1,600', '\\$4'],
          answer: 0,
          explanations: [
            'Correct. (P − ATC) × q = (20 − 16) × 100.',
            'Incorrect. That is total revenue, before costs.',
            'Incorrect. That is total cost.',
            'Incorrect. That is profit per unit; multiply by the 100 units.',
          ],
        },
        {
          question: 'A perfectly competitive firm in a constant cost industry with no barriers to entry sells at \\$20, above its ATC of \\$16. In the long run,',
          choices: [
            'firms enter until the price falls to minimum ATC and economic profit is zero',
            'the firm keeps its profit, because it is a price taker',
            'firms exit, and the price rises',
            'the price falls below minimum ATC and stays there',
          ],
          answer: 0,
          explanations: [
            'Correct. Profit attracts entry; in a constant cost industry the price falls back to the same minimum ATC.',
            'Incorrect. With free entry, profits are competed away.',
            'Incorrect. Exit follows losses, not profits.',
            'Incorrect. Below minimum ATC firms would lose money and leave, pushing the price back up.',
          ],
        },
        {
          question: 'A perfectly competitive market in long-run equilibrium is',
          choices: [
            'both allocatively and productively efficient',
            'allocatively efficient but not productively efficient',
            'productively efficient but not allocatively efficient',
            'neither, because firms earn zero economic profit',
          ],
          answer: 0,
          explanations: [
            'Correct. P = MC (allocative) and P = minimum ATC (productive) both hold.',
            'Incorrect. In the long run firms also produce at minimum ATC, so it is productively efficient too.',
            'Incorrect. P = MC holds, so it is allocatively efficient as well.',
            'Incorrect. Zero economic profit is normal profit; it is the sign of efficiency, not its absence.',
          ],
        },
        {
          question: 'New firms enter a competitive industry, and their demand for specialized workers raises wages for every firm. The industry\'s long-run supply curve is',
          choices: ['upward sloping: an increasing cost industry', 'horizontal: a constant cost industry', 'downward sloping: a decreasing cost industry', 'vertical'],
          answer: 0,
          explanations: [
            'Correct. Entry raises costs, so each new long-run equilibrium price is higher.',
            'Incorrect. Constant cost needs input prices to stay the same as the industry grows.',
            'Incorrect. Decreasing cost needs entry to make inputs cheaper.',
            'Incorrect. Entry raises industry output, so long-run supply isn\'t vertical.',
          ],
        },
      ],
      revisit:
        'Many firms, identical product, no barriers → price takers: P = MR = AR = d. Produce at MR = MC; profit = (P − ATC) × q. ' +
        'Profit → entry, loss → exit, until P = MC = min ATC (zero economic profit). Allocative (P = MC) and productive (min ATC) efficiency. ' +
        'Constant cost: LR supply flat; increasing: up; decreasing: down.',
    },
  ],
};

export default pack;
