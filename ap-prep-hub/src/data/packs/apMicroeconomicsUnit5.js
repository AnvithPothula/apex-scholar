/**
 * AP Microeconomics Unit 5: Factor Markets — study pack.
 *
 * Written against the AP Microeconomics CED (topics 5.1–5.4): factor demand
 * and supply, derived demand and its shifters, hiring where MRP = MFC in a
 * perfectly competitive labor market, the least-cost input rule, and
 * monopsony (MFC above the labor supply curve). The CED calls factor markets
 * one of the biggest challenge areas on the exam, so every calculation the
 * unit asks for has a worked example.
 *
 * The simulation (labor-lab) is an Apex component written from the CED, with
 * exam-style worker-by-worker rows. McCreary's ECON 08 chapter covers labor
 * markets in general terms, without MRP tables or monopsony graphs, so
 * nothing is adapted from it. Every number was recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);

const pack = {
  slug: 'ap-microeconomics/unit-5',
  subject: 'AP Microeconomics',
  unit: 'Unit 5: Factor Markets',
  examWeight: '10–13% of the exam',
  intro:
    'Firms don\'t just sell in markets; they also buy labor, capital and land. This unit turns the product-market tools around: ' +
    'how much a worker is worth to a firm (marginal revenue product), why firms hire until that equals the cost of one more worker, ' +
    'what shifts labor demand and supply, how to mix inputs at the lowest cost, and why a single big employer hires fewer people at a lower wage.',
  sections: [
    {
      id: '5.1',
      ced: 'PRD-4.A.1–4.A.2',
      title: 'Introduction to Factor Markets',
      minutes: 6,
      summary:
        'Factors of production (labor, capital, land) earn factor prices (wages, interest, rent). Households supply factors and firms ' +
        'demand them. A firm\'s demand for a factor is derived from the demand for what it produces, and it depends on how productive ' +
        'the factor is and what the output sells for.',
      body: String.raw`### Product markets, turned around
In product markets, households buy and firms sell. In **factor markets** it's the other way round: households **sell** the factors of production and firms **buy** them.

| Factor | What it earns |
|---|---|
| Labor | Wages |
| Capital | Interest |
| Land (natural resources) | Rent |

Factor prices send signals. A high wage for nurses tells workers that training as a nurse pays off, and tells hospitals that nurses are scarce.

### Derived demand
No firm wants workers for their own sake. It hires a baker because people buy bread. The demand for a factor is **derived demand**: it comes from the demand for the product the factor helps make.

### What a worker is worth to the firm
Two numbers decide whether hiring one more worker pays:
- **Marginal product (MP)**: the extra output the worker makes.
- **Marginal revenue product (MRP)**: the extra revenue that output brings in.

$$\text{MRP} = \text{MP} \times \text{MR}$$

It can also be found straight from revenue: MRP = change in total revenue ÷ change in workers. On the other side is the **marginal factor cost (MFC)**, also called marginal resource cost (MRC): the extra cost of hiring that worker. In a competitive labor market it's just the wage.

Because of diminishing marginal returns (Unit 3), MP falls as more workers are added, so MRP falls too. That falling MRP curve is the firm's **demand curve for labor**.

### The labor market
In the market for a type of labor:
- Labor **demand** slopes down: at a higher wage, firms hire fewer workers.
- Labor **supply** slopes up: at a higher wage, more people are willing to work.

The wage and the number of workers employed are set where they cross, just as price and quantity are in a product market.`,
      blocks: [],
      precheck: {
        question: 'A bakery sells bread for \\$3 a loaf. Hiring a fourth baker raises output from 27 to 34 loaves a day. The fourth baker\'s marginal revenue product is',
        choices: ['\\$21', '\\$7', '\\$102', '\\$81'],
        answer: 0,
        explanations: [
          'Correct. MP = 34 − 27 = 7 loaves, and each sells for \\$3, so MRP = 7 × \\$3 = \\$21.',
          'Incorrect. 7 loaves is the marginal product; MRP turns it into dollars.',
          'Incorrect. \\$102 is the total revenue from all 34 loaves, not the change.',
          'Incorrect. \\$81 is the revenue from the first 27 loaves.',
        ],
      },
      checkpoints: [
        {
          question: 'The demand for carpenters is called a derived demand because it',
          choices: [
            'comes from the demand for the houses and furniture carpenters help make',
            'is set by the government',
            'depends only on the wage carpenters ask for',
            'rises when carpenters become less productive',
          ],
          answer: 0,
          explanations: [
            'Correct. Firms hire carpenters because people buy what carpenters build.',
            'Incorrect. Derived demand is about where demand comes from, not who sets it.',
            'Incorrect. The wage moves firms along the demand curve; derived demand explains the curve itself.',
            'Incorrect. Lower productivity reduces MRP, so demand for carpenters falls.',
          ],
        },
        {
          question: 'Why does a firm\'s marginal revenue product of labor curve slope downward?',
          choices: [
            'Each additional worker adds less output than the one before (diminishing marginal returns)',
            'Wages rise as the firm hires more workers',
            'Fixed costs rise with each worker',
            'Workers are less willing to work at higher wages',
          ],
          answer: 0,
          explanations: [
            'Correct. Falling marginal product means each new worker brings in less extra revenue.',
            'Incorrect. That describes the cost of labor, not how much revenue a worker adds.',
            'Incorrect. Fixed costs don\'t change with the number of workers.',
            'Incorrect. Higher wages draw more people into work; that is about labor supply.',
          ],
        },
      ],
      revisit:
        'Factors: labor (wages), capital (interest), land (rent); households sell, firms buy. Derived demand. MRP = MP × MR ' +
        '= ΔTR ÷ ΔL; falls with diminishing returns, and the MRP curve is the firm\'s labor demand. Labor D slopes down, labor S slopes up.',
    },
    {
      id: '5.2',
      ced: 'PRD-4.B.1–4.B.2',
      title: 'Changes in Factor Demand and Factor Supply',
      minutes: 6,
      summary:
        'A change in the wage moves firms and workers along the curves. Labor demand shifts with the price of the output and workers\' ' +
        'productivity. Labor supply shifts with things like immigration, education requirements, working conditions, the age of the ' +
        'population, other job options and preferences for leisure.',
      body: String.raw`### Along the curve or a shift?
A change in the **wage** itself is a movement **along** the labor demand and supply curves. Anything else that changes how many workers firms want, or how many people want to work, at **every** wage shifts a curve.

### What shifts labor demand
Labor demand is MRP = MP × MR, so it shifts when either part changes:
- **Price of the output.** Demand for bread rises, so bread's price rises, so each baker's MRP rises: labor demand shifts **right**.
- **Productivity.** Better ovens or training raise each worker's MP: demand shifts **right**.

### What shifts labor supply
- **Immigration**: more workers arrive, supply shifts right.
- **Education or licensing requirements**: fewer people qualify, supply shifts left.
- **Working conditions**: safer, more pleasant jobs attract workers, supply shifts right.
- **Age distribution**: more people of working age, supply shifts right.
- **Other options**: higher pay in other jobs pulls workers away, supply shifts left.
- **Preferences for leisure** and **cultural expectations** about work.

### Reading the market graph
Shifts work just like in a product market:

| Change | Wage | Employment |
|---|---|---|
| Demand rises | Up | Up |
| Demand falls | Down | Down |
| Supply rises | Down | Up |
| Supply falls | Up | Down |`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Shift or movement? (market for bakery workers)',
            buckets: ['Shifts labor demand', 'Shifts labor supply', 'Movement along a curve'],
            items: [
              { label: 'The price of bread rises', bucket: 0, why: 'A higher output price raises MRP = MP × P, so firms want more bakers at every wage.' },
              { label: 'New ovens let each baker make more loaves', bucket: 0, why: 'Higher productivity raises MP, and so MRP: labor demand shifts right.' },
              { label: 'Many bakers move to the region from abroad', bucket: 1, why: 'Immigration adds workers at every wage: supply shifts right.' },
              { label: 'Bakers now need a two-year certificate to work', bucket: 1, why: 'Fewer people qualify, so labor supply shifts left.' },
              { label: 'More people would rather have free time than extra pay', bucket: 1, why: 'A stronger preference for leisure shifts labor supply left.' },
              { label: 'Bakeries hire fewer workers because the market wage rose', bucket: 2, why: 'A change in the wage itself moves firms along the labor demand curve.' },
              { label: 'More people apply to bakeries because the wage rose', bucket: 2, why: 'A higher wage raises the quantity of labor supplied: a movement along supply.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Demand for electric cars rises sharply. In the market for workers who build electric cars, what happens?',
        choices: [
          'Labor demand shifts right, so the wage and employment both rise',
          'Labor supply shifts right, so the wage falls',
          'Labor demand shifts left, so the wage falls',
          'Nothing changes, because the workers didn\'t change',
        ],
        answer: 0,
        explanations: [
          'Correct. Labor demand is derived from car demand: a higher car price raises each worker\'s MRP.',
          'Incorrect. The change starts with firms\' demand for workers, not with the workers.',
          'Incorrect. More demand for the product means more demand for the workers who make it.',
          'Incorrect. Workers\' MRP rises even though the workers are the same, because their output is worth more.',
        ],
      },
      checkpoints: [
        {
          question: 'A large number of nurses immigrate into a country. In that country\'s market for nurses,',
          choices: [
            'the wage falls and the number of nurses employed rises',
            'the wage rises and employment rises',
            'the wage falls and employment falls',
            'the wage rises and employment falls',
          ],
          answer: 0,
          explanations: [
            'Correct. Labor supply shifts right: down along the demand curve to a lower wage and more employment.',
            'Incorrect. A rise in both comes from an increase in demand, not supply.',
            'Incorrect. A fall in both comes from a decrease in demand.',
            'Incorrect. A higher wage with fewer workers comes from a decrease in supply.',
          ],
        },
        {
          question: 'Which would shift a firm\'s demand for labor to the left?',
          choices: [
            'A fall in the price of the good the workers produce',
            'A rise in the market wage',
            'A rise in workers\' productivity',
            'Fewer people willing to work in the industry',
          ],
          answer: 0,
          explanations: [
            'Correct. A lower output price lowers MRP = MP × P at every number of workers.',
            'Incorrect. A wage change moves the firm along its labor demand curve.',
            'Incorrect. Higher productivity raises MRP and shifts demand right.',
            'Incorrect. That decreases labor supply, not demand.',
          ],
        },
      ],
      revisit:
        'Wage change = movement along. Labor D shifts with output price and productivity (MRP = MP × P). Labor S shifts with immigration, ' +
        'education/licensing, working conditions, age distribution, other options, leisure preferences, culture. D↑: W↑ L↑. S↑: W↓ L↑.',
    },
    {
      id: '5.3',
      ced: 'PRD-4.C.1–4.C.4',
      title: 'Profit-Maximizing Behavior in Perfectly Competitive Factor Markets',
      minutes: 10,
      summary:
        'In a perfectly competitive labor market each firm is a wage taker: it can hire as many workers as it wants at the market wage, ' +
        'so MFC = wage. It hires until MRP = MFC. To produce at the lowest cost, it mixes inputs so the last dollar spent on each one ' +
        'buys the same marginal product.',
      body: String.raw`### Wage takers
In a perfectly competitive labor market there are many firms hiring the same kind of worker. The market sets the wage, and each firm can hire as many workers as it likes at that wage. So the firm faces a **horizontal labor supply curve** at the market wage, and

$$\text{MFC} = \text{wage}$$

A firm can be a wage taker in the labor market even if it has market power when it sells its output.

### The hiring rule
Hire another worker as long as that worker's MRP is at least the wage. Stop where **MRP = MFC**. It's the same marginal thinking as MR = MC, applied to inputs instead of output.

If the firm also sells in a perfectly competitive output market, MR is the price, so MRP equals the **value of the marginal product**: VMP = MP × P.

${steps({
  title: 'Bread sells for \\$3 and the wage is \\$22. How many bakers should the bakery hire?',
  steps: [
    { title: 'The data', body: 'Total product with 1 to 5 bakers: 10, 19, 27, 34 and 40 loaves' },
    { title: 'Marginal product', body: '10, 9, 8, 7, 6 loaves' },
    { title: 'MRP = MP × P', body: '\\$30, \\$27, \\$24, \\$21, \\$18' },
    { title: 'Compare with the wage', body: 'Bakers 1 to 3 bring in more than \\$22 (the third brings \\$24). The fourth brings only \\$21.' },
  ],
  answer: 'Hire 3 bakers. The fourth would add \\$21 of revenue but cost \\$22.',
})}

### The least-cost combination of inputs
Firms use several inputs, such as labor and capital. To make a given output at the **lowest cost**, the last dollar spent on each input should buy the same extra output:

$$\frac{MP_L}{W} = \frac{MP_K}{r}$$

Here W is the wage and r is the price (rental rate) of capital. If labor gives more output per dollar, use more labor and less capital: as you do, MP of labor falls and MP of capital rises until the ratios match.

To **maximize profit**, the firm goes one step further and hires each input until its MRP equals its price, so both ratios of MRP to price equal 1.

${steps({
  title: 'Is this firm using the least-cost mix of labor and capital?',
  steps: [
    { title: 'The data', body: 'Wage \\$10, last worker\'s MP 40 units. Machine rent \\$20, last machine\'s MP 60 units.' },
    { title: 'Output per dollar of labor', body: '40 ÷ \\$10 = 4 units per dollar' },
    { title: 'Output per dollar of capital', body: '60 ÷ \\$20 = 3 units per dollar' },
    { title: 'Compare', body: 'Labor gives more per dollar, so shift spending from capital to labor until the ratios are equal.' },
  ],
  answer: 'No. Use more labor and less capital: 4 units per dollar from labor beats 3 from capital.',
})}

### Try it
The bakery in the simulation sells at \$4 and pays the market wage of \$18. It hires 6 workers: the sixth adds \$20, the seventh only \$16. Raise the bread price to \$5 or productivity to 150% and labor demand shifts right, so it hires more. Raise the wage and it hires fewer.`,
      blocks: [{ type: 'sim', sim: 'labor-lab', props: { preset: 'competitive' } }],
      precheck: {
        question: 'In a perfectly competitive labor market, a firm should hire workers up to the point where',
        choices: [
          'the marginal revenue product of labor equals the wage',
          'the marginal product of labor equals the wage',
          'total revenue equals total labor cost',
          'the marginal product of labor is at its highest',
        ],
        answer: 0,
        explanations: [
          'Correct. MRP is the worker\'s value to the firm and the wage is the cost of one more worker (MFC).',
          'Incorrect. MP is in units of output; it must be turned into dollars (× MR) before comparing with the wage.',
          'Incorrect. Decisions are made at the margin, not by comparing totals.',
          'Incorrect. Hiring stops much later, once MRP has fallen to the wage.',
        ],
      },
      checkpoints: [
        {
          question: 'Hiring a fifth worker raises a firm\'s total revenue from \\$300 to \\$340. The market wage is \\$35. The firm should',
          choices: [
            'hire the fifth worker, because the MRP of \\$40 is more than the wage',
            'not hire the fifth worker, because its MRP of \\$40 is less than the total wage bill of 5 × \\$35 = \\$175',
            'not hire, because the fifth worker adds less revenue than the fourth did',
            'hire only if the worker\'s marginal product is above \\$35',
          ],
          answer: 0,
          explanations: [
            'Correct. MRP = \\$340 − \\$300 = \\$40, which beats the \\$35 wage, so profit rises by \\$5.',
            'Incorrect. That compares a marginal amount with a total. The fifth worker adds \\$35 to costs, not \\$175.',
            'Incorrect. Diminishing returns are normal; a worker is worth hiring as long as their MRP beats the wage.',
            'Incorrect. MP is in units of output, not dollars; MRP is what gets compared with the wage.',
          ],
        },
        {
          question: 'The wage is \\$15 and the last worker\'s marginal product is 30 units. Capital costs \\$25 per unit and the last unit of capital\'s marginal product is 75 units. To produce at the lowest cost, the firm should',
          choices: [
            'use more capital and less labor',
            'use more labor and less capital',
            'keep the same mix, since it is already least-cost',
            'use more of both, since both marginal products are positive',
          ],
          answer: 0,
          explanations: [
            'Correct. Capital gives 75 ÷ \\$25 = 3 units per dollar; labor gives 30 ÷ \\$15 = 2.',
            'Incorrect. Labor gives less output per dollar (2 vs 3).',
            'Incorrect. The least-cost mix needs equal ratios, and 2 ≠ 3.',
            'Incorrect. The least-cost rule is about the mix for a given output, not adding more of everything.',
          ],
        },
        {
          question: 'A firm is a monopoly in the market for its product but hires workers in a perfectly competitive labor market. Its marginal revenue product of labor is',
          choices: [
            'MP × MR, which is less than MP × P because MR is below price',
            'MP × P, the same as for a competitive firm',
            'equal to the wage at every level of employment',
            'MP × the wage',
          ],
          answer: 0,
          explanations: [
            'Correct. A monopoly must lower its price to sell the extra output, so each unit adds MR, which is less than P.',
            'Incorrect. MP × P (the value of the marginal product) is MRP only when the firm sells in a competitive output market.',
            'Incorrect. The wage is what the firm pays; MRP is what the worker brings in, and it falls as hiring rises.',
            'Incorrect. Multiplying output by the wage mixes up revenue and cost.',
          ],
        },
      ],
      revisit:
        'Competitive labor market: firm is a wage taker, horizontal labor S, MFC = W. Hire to MRP = MFC (= W). Competitive output: MRP = VMP = MP × P; ' +
        'imperfect output: MRP = MP × MR < MP × P. Least cost: $MP_L/W = MP_K/r$. Profit max: $MRP_L = W$ and $MRP_K = r$.',
    },
    {
      id: '5.4',
      ced: 'PRD-4.D.1–4.D.2',
      title: 'Monopsonistic Markets',
      minutes: 8,
      summary:
        'A monopsony is the only buyer of a type of labor. To hire one more worker it must raise the wage for everyone, so its marginal ' +
        'factor cost is above the supply curve. It hires where MRP = MFC and pays the lower wage from the supply curve: fewer workers at a ' +
        'lower wage than a competitive labor market.',
      body: String.raw`### One buyer of labor
A **monopsony** is a market with a single buyer: a mining company that is the only employer in its town, or a hospital that is the only one hiring nurses for miles. Unlike a wage taker, the monopsony faces the whole **upward-sloping labor supply curve**. To hire more workers it must offer a higher wage, and (as in most labor markets) it pays that wage to everyone.

### Marginal factor cost is above the wage
The cost of one more worker is that worker's wage **plus** the raise given to all the workers already hired:

| Workers | Wage needed | Total labor cost | MFC |
|---|---|---|---|
| 1 | \$6 | \$6 | \$6 |
| 2 | \$8 | \$16 | \$10 |
| 3 | \$10 | \$30 | \$14 |
| 4 | \$12 | \$48 | \$18 |
| 5 | \$14 | \$70 | \$22 |

The fourth worker is paid \$12, but the first three each get \$2 more too, so the fourth worker really costs \$12 + 3 × \$2 = \$18. The MFC curve lies **above** the supply curve, just as a monopoly's MR curve lies below demand.

### The monopsony graph
1. Hire where **MRP = MFC**.
2. Go **down to the supply curve** to read the wage. Workers only need that wage to supply that much labor.

Compared with a competitive labor market (where MRP meets supply), a monopsony hires **fewer** workers at a **lower** wage, and each worker's wage is less than their MRP.

${steps({
  title: 'A monopsony employs 3 workers at \\$10 each. To hire a 4th it must pay all 4 workers \\$12. What is the 4th worker\'s MFC?',
  steps: [
    { title: 'Total labor cost with 3', body: '3 × \\$10 = \\$30' },
    { title: 'Total labor cost with 4', body: '4 × \\$12 = \\$48' },
    { title: 'MFC', body: '\\$48 − \\$30 = \\$18: the new worker\'s \\$12 plus a \\$2 raise for each of the other 3' },
  ],
  answer: 'The 4th worker\'s MFC is \\$18, more than the \\$12 wage.',
})}

### Try it
This firm uses the wages in the table above (\$4 + \$2 per worker). At a bread price of \$4 it hires 5 workers, where MRP (\$24) still beats MFC (\$22), and pays \$14. Show the competitive outcome: a competitive labor market would hire 6 at \$16.`,
      blocks: [{ type: 'sim', sim: 'labor-lab', props: { preset: 'monopsony' } }],
      precheck: {
        question: 'Compared with a perfectly competitive labor market with the same labor supply and MRP, a monopsony',
        choices: [
          'hires fewer workers and pays a lower wage',
          'hires more workers and pays a higher wage',
          'hires the same number of workers at a lower wage',
          'hires fewer workers but pays a higher wage',
        ],
        answer: 0,
        explanations: [
          'Correct. Because MFC is above supply, the monopsony stops hiring sooner and reads a lower wage off the supply curve.',
          'Incorrect. That reverses the result.',
          'Incorrect. Hiring less is how the monopsony keeps the wage down; the supply curve links the two.',
          'Incorrect. Along an upward-sloping supply curve, fewer workers means a lower wage.',
        ],
      },
      checkpoints: [
        {
          question: 'A monopsony employs 4 workers at \\$10 an hour. To hire a 5th worker it must pay all 5 workers \\$11 an hour. The marginal factor cost of the 5th worker is',
          choices: ['\\$15', '\\$11', '\\$55', '\\$1'],
          answer: 0,
          explanations: [
            'Correct. Total cost goes from 4 × \\$10 = \\$40 to 5 × \\$11 = \\$55, so MFC = \\$15.',
            'Incorrect. \\$11 is the wage; it leaves out the \\$1 raise for the other 4 workers.',
            'Incorrect. \\$55 is the total labor cost with 5 workers.',
            'Incorrect. \\$1 is the raise each worker gets, not the cost of the new worker.',
          ],
        },
        {
          question: 'A profit-maximizing monopsony hires workers until',
          choices: [
            'MRP equals MFC, then pays the wage on the labor supply curve',
            'MRP equals the wage on the supply curve',
            'MFC equals the wage',
            'MRP is at its highest',
          ],
          answer: 0,
          explanations: [
            'Correct. Hire where MRP = MFC, then pay only the wage workers need to supply that many hours.',
            'Incorrect. That is the competitive outcome; the monopsony stops sooner because MFC is above the wage.',
            'Incorrect. For a monopsony MFC is above the wage at every level beyond the first worker.',
            'Incorrect. MRP is highest for the first worker; hiring continues well past that.',
          ],
        },
      ],
      revisit:
        'Monopsony = single buyer of labor; faces upward labor S, pays everyone the same wage. MFC = new wage + raises for existing workers ' +
        '> wage. Hire where MRP = MFC, pay the wage on S. Fewer workers and a lower wage than competitive (where MRP meets S).',
    },
  ],
};

export default pack;
