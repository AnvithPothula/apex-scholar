/**
 * AP Microeconomics Unit 6: Market Failure and the Role of Government — study
 * pack.
 *
 * Written against the AP Microeconomics CED (topics 6.1–6.5) and its two
 * exclusions: no graph of inefficiency from collusion, and no drawing of
 * Lorenz curves or calculating Gini coefficients. The market used throughout
 * (P = 100 − Q, P = 10 + Q) is the one from Unit 2, and the monopoly demand
 * matches Unit 4, so students can compare answers. Every number was
 * recomputed.
 *
 * Simulations: externality-lab, regulate-lab and lorenz-lab are Apex
 * components. commons-lab is built from the "Tragedy of the Commons" MicroSim
 * in Dan McCreary's "Economics Course", chapter 6 (CC BY-NC-SA 4.0).
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-microeconomics/unit-6',
  subject: 'AP Microeconomics',
  unit: 'Unit 6: Market Failure and the Role of Government',
  examWeight: '8–13% of the exam',
  intro:
    'Markets often reach the efficient quantity on their own. This unit is about when they don’t: pollution, public goods, overfished seas and ' +
    'monopolies. You’ll find the deadweight loss on a graph, pick a policy that removes it, and read measures of inequality.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Economics Course',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/economics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The shared fishery simulation is built from its Tragedy of the Commons MicroSim.',
    },
  ],
  sections: [
    {
      id: '6.1',
      ced: 'POL-2.A–C',
      title: 'Efficient and Inefficient Market Outcomes',
      minutes: 7,
      summary:
        'The efficient quantity is where marginal social benefit equals marginal social cost. Any other quantity creates deadweight loss. Markets miss it ' +
        'when there is market power, an externality, a public good or hidden information.',
      body: String.raw`### The efficient quantity
Total economic surplus is largest where the last unit is worth exactly what it costs society:

$$\text{MSB} = \text{MSC}$$

- **MSB**, marginal social benefit: the benefit of one more unit to **everyone**.
- **MSC**, marginal social cost: the cost of one more unit to **everyone**.

Buyers and sellers look only at their own, **private** benefit and cost (MPB and MPC). A perfectly competitive market is efficient when private and social are the same, because then the equilibrium is also where MSB = MSC.

### When markets miss it
| Cause | Compared with the efficient quantity |
|---|---|
| Monopoly, oligopoly, monopolistic competition | Too little |
| Negative externality | Too much |
| Positive externality | Too little |
| Public good | Too little, or none |
| **Asymmetric information**: one side knows more | Usually too few good trades |

A used-car seller who knows about a hidden fault has better information than the buyer. Buyers get suspicious, so some good cars go unsold.

### Calculating deadweight loss
Deadweight loss is a triangle between MSB and MSC, from the actual quantity to the efficient one.

${steps({
  title: 'Demand: P = 100 − Q. Supply: P = 10 + Q. No externalities. A rule limits output to 35. Deadweight loss?',
  steps: [
    { title: 'Efficient quantity', body: 'Set $100 - Q = 10 + Q$. So $Q = 45$.' },
    { title: 'Height at the actual quantity', body: 'At $Q = 35$, MSB is $100 - 35 = 65$ and MSC is $10 + 35 = 45$. The gap is \\$20.' },
    { title: 'Width', body: '$45 - 35 = 10$ units' },
    { title: 'Area', body: '$\\frac{1}{2} \\times 10 \\times 20 = 100$' },
  ],
  answer: '\\$100 of deadweight loss',
})}

### Choosing a policy
Policymakers use **cost-benefit analysis**: act if the marginal social benefit of a policy is at least its marginal social cost. A good policy moves the market to where MSB = MSC.`,
      blocks: [],
      precheck: {
        question: 'At the current quantity, marginal social benefit is \\$30 and marginal social cost is \\$18. What should happen to be efficient?',
        choices: ['Output should increase', 'Output should decrease', 'Output should stay the same', 'The price should be set at \\$12'],
        answer: 0,
        explanations: [
          'Correct. One more unit is worth more to society than it costs.',
          'Incorrect. Cutting output would give up units worth \\$30 that cost \\$18.',
          'Incorrect. Output is efficient only when MSB equals MSC.',
          'Incorrect. \\$12 is the gap between the two, not a price.',
        ],
      },
      checkpoints: [
        {
          question: 'Demand is P = 100 − Q and supply is P = 10 + Q, with no externalities. Output is pushed up to 55. What is the deadweight loss?',
          choices: ['\\$100', '\\$200', '\\$0', '\\$550'],
          answer: 0,
          explanations: [
            'Correct. At 55, MSC is \\$65 and MSB is \\$45. The triangle is ½ × 10 × 20 = 100.',
            'Incorrect. That is 10 × 20 without the ½.',
            'Incorrect. Producing too much also wastes resources, because the extra units cost more than they are worth.',
            'Incorrect. That multiplies 55 by 10. The width is 55 − 45 = 10 and the height is \\$20.',
          ],
        },
        {
          question: 'Why is a perfectly competitive market with no externalities efficient?',
          choices: [
            'Private benefits and costs equal social ones, so equilibrium is where MSB = MSC',
            'Firms earn economic profit in the long run',
            'The government sets the price at marginal cost',
            'Every person ends up with the same income',
          ],
          answer: 0,
          explanations: [
            'Correct. Buyers and sellers face all the benefits and costs of their choices.',
            'Incorrect. Long-run economic profit is zero in perfect competition.',
            'Incorrect. The market reaches P = MC without the government.',
            'Incorrect. Efficiency says nothing about how income is shared.',
          ],
        },
      ],
      revisit:
        'Efficient: MSB = MSC. Private decisions use MPB and MPC. Market power, externalities, public goods and asymmetric information cause market ' +
        'failure. Deadweight loss = ½ × quantity gap × gap between MSB and MSC.',
    },
    {
      id: '6.2',
      ced: 'POL-3.A–B',
      title: 'Externalities',
      minutes: 9,
      summary:
        'An externality is a cost or benefit to people outside the market. Negative externalities lead to too much output and positive ones to too little. ' +
        'A per-unit tax or subsidy equal to the externality makes the market efficient.',
      body: String.raw`### Costs and benefits that miss the price
An **externality** is a cost or benefit that falls on someone who isn't the buyer or the seller.

| | Example | Curves | Market makes |
|---|---|---|---|
| **Negative** | Factory pollution | MSC above MPC | Too much |
| **Positive** | Flu shots | MSB above MPB | Too little |

Consumption can also have external costs (secondhand smoke puts MSB below MPB), and production can have external benefits (shared research puts MSC below MPC).

Externalities come from **unclear property rights** or **high transaction costs**. No one owns the air, and thousands of neighbors can't easily bargain with one factory.

### Fixing it
- **Per-unit tax** on a negative externality, equal to the external cost
- **Per-unit subsidy** for a positive externality, equal to the external benefit
- **Regulation**, such as a limit on emissions
- **Public provision**, such as free vaccines
- **Property rights**: if someone owns the river, a polluter has to pay the owner. If bargaining is cheap, private deals can solve the problem.

${steps({
  title: 'Demand: P = 100 − Q. Supply: P = 10 + Q. Each unit causes \\$20 of pollution damage. What tax is efficient?',
  steps: [
    { title: 'Market quantity', body: '$100 - Q = 10 + Q$, so $Q = 45$ and $P = 55$.' },
    { title: 'Add the external cost', body: 'MSC is $10 + Q + 20 = 30 + Q$.' },
    { title: 'Efficient quantity', body: '$100 - Q = 30 + Q$, so $Q = 35$.' },
    { title: 'Deadweight loss without a tax', body: 'The gap at $Q = 45$ is \\$20, and the width is 10. So $\\frac{1}{2} \\times 10 \\times 20 = 100$.' },
    { title: 'Set the tax', body: 'A \\$20 tax makes sellers face the full cost. Buyers pay $100 - 35 = 65$ and sellers keep \\$45.' },
  ],
  answer: 'A \\$20 per-unit tax. Output falls to 35, and the \\$100 deadweight loss is gone.',
})}

### Try it
Match the worked example: factory waste with a \$20 external cost. Then raise the tax until the red triangle disappears, and keep going. What happens when the tax is too big? Repeat with flu shots.`,
      blocks: [{ type: 'sim', sim: 'externality-lab', props: { preset: 'neg-prod' } }],
      precheck: {
        question: 'A beekeeper’s bees pollinate the neighbor’s orchard for free. Without any policy, how much honey is made?',
        choices: [
          'Less than the efficient amount',
          'More than the efficient amount',
          'Exactly the efficient amount',
          'None at all',
        ],
        answer: 0,
        explanations: [
          'Correct. The beekeeper ignores the benefit to the orchard, so too little honey is made.',
          'Incorrect. That happens with an external cost. This is an external benefit.',
          'Incorrect. The orchard’s benefit isn’t part of the beekeeper’s decision.',
          'Incorrect. The beekeeper still gains from selling honey, so some is made.',
        ],
      },
      checkpoints: [
        {
          question: 'A good has an external cost of \\$8 per unit. The government sets a per-unit tax of \\$12. What is the result?',
          choices: [
            'Output is below the efficient quantity, and there is still deadweight loss',
            'Output is efficient, because the good is taxed',
            'Output is above the efficient quantity',
            'Output doesn’t change, because the tax is larger than the external cost',
          ],
          answer: 0,
          explanations: [
            'Correct. The tax is \\$4 too large, so output falls too far.',
            'Incorrect. Only an \\$8 tax would give the efficient quantity.',
            'Incorrect. That would happen with a tax below \\$8.',
            'Incorrect. A per-unit tax raises marginal cost, so output falls.',
          ],
        },
        {
          question: 'On a graph of the market for flu shots, where is marginal social benefit?',
          choices: [
            'Above demand, by the value of the protection given to other people',
            'Below demand, because some people don’t get the shot',
            'On top of demand, because buyers pay for the shot',
            'Above supply, by the cost of making the shot',
          ],
          answer: 0,
          explanations: [
            'Correct. MSB is MPB (demand) plus the external benefit.',
            'Incorrect. MSB lies below MPB only when consumption harms others.',
            'Incorrect. That would be true only if no one else gained from the shot.',
            'Incorrect. The externality is on the benefit side, so the supply curve isn’t affected.',
          ],
        },
      ],
      revisit:
        'Negative: MSC > MPC, or MSB < MPB; too much output; tax. Positive: MSB > MPB, or MSC < MPC; too little; subsidy. The right tax or subsidy ' +
        'equals the external cost or benefit per unit. Property rights and cheap bargaining can also fix it.',
    },
    {
      id: '6.3',
      ced: 'POL-3.C',
      title: 'Public and Private Goods',
      minutes: 7,
      summary:
        'Goods are rival if one person’s use leaves less for others, and excludable if non-payers can be kept out. Public goods are neither, so people free ' +
        'ride. Open-access resources are rival but not excludable, so they are overused.',
      body: String.raw`### Two questions
1. **Rival?** Does one person's use leave less for others?
2. **Excludable?** Can people who don't pay be kept out?

| | Excludable | Non-excludable |
|---|---|---|
| **Rival** | **Private good:** a sandwich | **Open-access resource:** fish in the ocean |
| **Non-rival** | A streaming service | **Public good:** national defense |

The definition is about the good, not who provides it. A public school seat is excludable and, in a full class, rival. Governments sometimes choose to provide **private goods** such as education for free.

### The free rider problem
Suppose a town needs a flood wall that would protect everyone. No one can be kept out, so each person hopes the others will pay. If everyone thinks that way, no private firm can sell it. That's why public goods usually have to be paid for by the **government**, with taxes.

### Open access and overuse
With a non-excludable, rival resource, each user gets the full value of what they take, but the cost of having less left is spread over everyone. So people take **more than the efficient amount**. Ways to fix it include limits, fees and giving someone ownership.

### Try it
Start with 2 boats and add more. Find the number at which the fish can't recover. Then turn on the shared limit with the same boats and compare the total catch over 20 years.`,
      blocks: [
        { type: 'sim', sim: 'commons-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Rival? Excludable?',
            buckets: ['Rival, excludable', 'Non-rival, excludable', 'Rival, non-excludable', 'Non-rival, non-excludable'],
            items: [
              { label: 'A slice of pizza', bucket: 0, why: 'Only one person can eat it, and you have to pay for it.' },
              { label: 'A fireworks show over a city', bucket: 3, why: 'Anyone nearby can watch, and one viewer doesn’t block another.' },
              { label: 'Fish in international waters', bucket: 2, why: 'A caught fish is gone, and no one can keep boats out.' },
              { label: 'A movie on a paid streaming service', bucket: 1, why: 'Many can watch at once, but only subscribers.' },
              { label: 'National defense', bucket: 3, why: 'It protects everyone in the country at once.' },
              { label: 'Water from a well that anyone may use', bucket: 2, why: 'Each bucket leaves less, and no one is kept out.' },
              { label: 'A pair of shoes', bucket: 0, why: 'One person wears them, and the store sells only to buyers.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which feature of a public good causes the free rider problem?',
        choices: [
          'It is non-excludable',
          'It is rival',
          'It is produced by the government',
          'It has no cost to produce',
        ],
        answer: 0,
        explanations: [
          'Correct. People who don’t pay still get the benefit, so they have little reason to pay.',
          'Incorrect. Public goods are non-rival.',
          'Incorrect. Government provision is a response to free riding, not its cause.',
          'Incorrect. Public goods can be very costly. National defense is one.',
        ],
      },
      checkpoints: [
        {
          question: 'A city library is free for everyone in town, but each book can be borrowed by only one person at a time. Which statement about a library book is correct?',
          choices: [
            'It is rival and excludable, even though the government provides it',
            'It is a public good, because the government provides it',
            'It is non-rival, because many people can borrow it over time',
            'It is non-excludable, because it is free',
          ],
          answer: 0,
          explanations: [
            'Correct. One person’s use blocks others, and the library can refuse people without a card.',
            'Incorrect. A public good is defined by being non-rival and non-excludable, not by who pays.',
            'Incorrect. At any one time, only one person can have the book.',
            'Incorrect. Being free is a choice. The library could still keep people out.',
          ],
        },
        {
          question: 'Ranchers share open grazing land. Why does each one add more cattle than is efficient?',
          choices: [
            'Each rancher gets the full benefit of another cow but bears only part of the cost',
            'Each rancher bears the full cost of another cow',
            'Grass is non-rival, so more cattle do no harm',
            'The government pays ranchers for each cow',
          ],
          answer: 0,
          explanations: [
            'Correct. The lost grass is shared by all, so each rancher’s private cost is below the social cost.',
            'Incorrect. If they did, they would stop at the efficient number.',
            'Incorrect. Grass eaten by one cow isn’t there for another. It is rival.',
            'Incorrect. Nothing in the question mentions a subsidy, and overuse happens without one.',
          ],
        },
      ],
      revisit:
        'Private: rival, excludable. Public: non-rival, non-excludable → free riders → government provides. Open access: rival, non-excludable → ' +
        'overuse. Who provides a good doesn’t decide what kind it is.',
    },
    {
      id: '6.4',
      ced: 'POL-4.A',
      title: 'Government Intervention in Different Markets',
      minutes: 10,
      summary:
        'Per-unit taxes and subsidies change marginal cost, so they change output. Lump-sum ones don’t. A price ceiling can make a monopoly produce more. ' +
        'A natural monopoly told to charge P = MC needs a lump-sum subsidy.',
      body: String.raw`### Per-unit or lump-sum?
| | Changes | Effect on output |
|---|---|---|
| **Per-unit** tax or subsidy | MC, AVC and ATC | **Changes** |
| **Lump-sum** tax or subsidy | Fixed cost, so AFC and ATC only | **No change** in the short run |

Firms choose output where MR = MC. If MC doesn't move, output doesn't either. A lump-sum tax only cuts profit.

### The same policy, different markets
- **Price ceiling in perfect competition:** causes a shortage and lowers output.
- **Price ceiling on a monopoly:** can **raise** output, because the firm can't gain by holding back units to push up the price.
- **Minimum wage in competitive labor markets:** cuts employment.
- **Minimum wage with a monopsony:** can **raise** employment, up to a point.
- **Per-unit tax on a monopoly:** output was already too low, so deadweight loss grows.

A binding ceiling is **below** the price the firm would choose. A binding floor is **above** it. Per-unit taxes cause less deadweight loss when demand or supply is **inelastic**, because quantity changes less.

### Regulating a natural monopoly
A **natural monopoly** has such a large fixed cost that ATC falls across the whole market, such as a water system. One firm can serve everyone at the lowest cost.

| Rule | Price | Result |
|---|---|---|
| None | MR = MC | Profit, largest deadweight loss |
| **Fair return** | **P = ATC** | Zero economic profit, some deadweight loss |
| **Socially optimal** | **P = MC** | No deadweight loss, but a **loss**; needs a lump-sum subsidy |

${steps({
  title: 'Demand: P = 100 − Q. MC is \\$20 and fixed cost is \\$1,200. Compare the three prices.',
  steps: [
    { title: 'No regulation', body: '$\\text{MR} = 100 - 2Q = 20$, so $Q = 40$ and $P = 60$. Profit is $(60 - 20) \\times 40 - 1200 = 400$.' },
    { title: 'P = MC', body: '$100 - Q = 20$, so $Q = 80$ and $P = 20$. Revenue covers only variable cost, so the firm loses \\$1,200.' },
    { title: 'P = ATC', body: 'At $Q = 60$, $P = 40$ and $\\text{ATC} = 20 + \\frac{1200}{60} = 40$. Profit is zero.' },
    { title: 'Deadweight loss', body: 'No rule: $\\frac{1}{2} \\times 40 \\times 40 = 800$. P = ATC: $\\frac{1}{2} \\times 20 \\times 20 = 200$. P = MC: 0.' },
  ],
  answer: 'P = MC is efficient but needs a \\$1,200 lump-sum subsidy. P = ATC needs none and leaves \\$200 of deadweight loss.',
})}

### Antitrust
**Antitrust policy** tries to keep markets competitive. The government can block mergers, ban price fixing or break up a firm.

### Try it
Check the three rows of the worked example with the price ceiling. Then try a lump-sum subsidy and a per-unit subsidy. Which one changes the quantity?`,
      blocks: [{ type: 'sim', sim: 'regulate-lab', props: { preset: 'ceiling' } }],
      precheck: {
        question: 'A city charges every restaurant a flat \\$500 license fee each year. What happens to a restaurant’s profit-maximizing output if it stays open?',
        choices: [
          'It stays the same, because marginal cost doesn’t change',
          'It falls, because total cost is higher',
          'It rises, because the restaurant must sell more to cover the fee',
          'It falls, because marginal cost is higher',
        ],
        answer: 0,
        explanations: [
          'Correct. The fee is a fixed cost, so MR = MC at the same output.',
          'Incorrect. Total cost is higher, but the output decision depends on marginal cost.',
          'Incorrect. Selling more units past MR = MC would lower profit.',
          'Incorrect. The fee doesn’t depend on how many meals are made, so marginal cost is unchanged.',
        ],
      },
      checkpoints: [
        {
          question: 'A monopoly charges \\$60 and sells 40 units. Demand is P = 100 − Q and marginal cost is \\$20. The government sets a price ceiling of \\$50. What happens?',
          choices: [
            'Output rises to 50',
            'Output falls to 30',
            'Output stays at 40, and there is a shortage',
            'The ceiling has no effect',
          ],
          answer: 0,
          explanations: [
            'Correct. At \\$50 buyers want 50 units, and each one sells for more than its \\$20 marginal cost.',
            'Incorrect. The firm still gains \\$30 on each unit, so it has no reason to cut output.',
            'Incorrect. Since \\$50 is above marginal cost, the firm serves everyone who wants to buy at that price.',
            'Incorrect. \\$50 is below the monopoly price of \\$60, so the ceiling is binding.',
          ],
        },
        {
          question: 'Regulators make a natural monopoly charge a price equal to marginal cost. What else is needed for the firm to stay in business?',
          choices: [
            'A lump-sum subsidy that covers its loss',
            'A per-unit tax that covers its loss',
            'A price floor above average total cost',
            'More firms entering the market',
          ],
          answer: 0,
          explanations: [
            'Correct. MC is below ATC, so P = MC causes a loss. A lump-sum subsidy covers it without changing output.',
            'Incorrect. A tax would make the loss larger.',
            'Incorrect. A floor above ATC conflicts with setting the price at marginal cost.',
            'Incorrect. Splitting the market would raise average cost for every firm.',
          ],
        },
      ],
      revisit:
        'Per-unit changes MC and output; lump-sum changes only fixed cost and profit. A ceiling on a monopoly or a minimum wage on a monopsony can raise ' +
        'quantity. Natural monopoly: P = ATC (zero profit) or P = MC (efficient, needs a lump-sum subsidy).',
    },
    {
      id: '6.5',
      ced: 'POL-5.A–B',
      title: 'Inequality',
      minutes: 6,
      summary:
        'The Lorenz curve and Gini coefficient measure how unequally income is shared. A Gini of 0 is perfect equality, and higher means more unequal. ' +
        'Taxes, education, inheritance and discrimination all affect inequality.',
      body: String.raw`### Reading a Lorenz curve
The **Lorenz curve** shows what share of all income goes to the poorest 20%, the poorest 40%, and so on.
- The diagonal is **perfect equality**: the poorest 20% earn 20% of income.
- The real curve sags below it. **The further it sags, the more unequal** the income.

The **Gini coefficient** turns the picture into one number, from **0** (everyone earns the same) to **1** (one person has it all). You can use it to compare countries, years or policies.

You need to read these. The exam doesn't ask you to draw a Lorenz curve or calculate a Gini coefficient.

### Income and wealth
**Income** is what someone earns in a year. **Wealth** is what they own minus what they owe. Wealth is usually shared less equally than income, partly because it's passed on.

### Where inequality comes from
In competitive markets, each factor of production is paid the value of its marginal product. Workers with rare skills that firms value earn more. Other sources:
- **Human capital:** education and training
- **Social capital:** useful connections
- **Inheritance**
- **Discrimination**
- **Access to financial markets**, such as loans to start a business
- **Mobility:** being able to move to where the jobs are
- **Bargaining power**, for example through a union

### Taxes
| Tax | Share of income paid as income rises | Effect on inequality |
|---|---|---|
| **Progressive** | Rises | Reduces |
| **Proportional** | Stays the same | No change |
| **Regressive** | Falls | Increases |

A sales tax is usually regressive. Lower-income families spend more of their income, so more of it is taxed.

### Try it
Set inequality to medium and note the Gini coefficient. Predict which way the curve will move for each tax before you pick it.`,
      blocks: [{ type: 'sim', sim: 'lorenz-lab' }],
      precheck: {
        question: 'Country A has a Gini coefficient of 0.28, and Country B has 0.52. What can you conclude?',
        choices: [
          'Income is shared more equally in Country A',
          'People in Country B are richer on average',
          'More people are poor in Country A',
          'Country A’s Lorenz curve is further from the line of equality',
        ],
        answer: 0,
        explanations: [
          'Correct. A lower Gini coefficient means a more equal distribution.',
          'Incorrect. The Gini coefficient measures how income is shared, not how much there is.',
          'Incorrect. It doesn’t show the poverty rate.',
          'Incorrect. A lower Gini coefficient means the curve is closer to the line.',
        ],
      },
      checkpoints: [
        {
          question: 'Person X earns \\$20,000 and pays \\$2,000 in a tax. Person Y earns \\$100,000 and pays \\$5,000 in the same tax. What type of tax is it?',
          choices: ['Regressive', 'Progressive', 'Proportional', 'Lump-sum'],
          answer: 0,
          explanations: [
            'Correct. X pays 10% of income and Y pays 5%, so the share falls as income rises.',
            'Incorrect. Y pays more dollars but a smaller share. The type depends on the share.',
            'Incorrect. A proportional tax would take the same percentage from both.',
            'Incorrect. A lump-sum tax would be the same number of dollars for both.',
          ],
        },
        {
          question: 'A country’s Lorenz curve moves closer to the line of perfect equality. Which policy could explain the change?',
          choices: [
            'Free job training for low-income workers',
            'Replacing an income tax with a sales tax',
            'Ending all taxes on inheritance',
            'Raising the cost of college',
          ],
          answer: 0,
          explanations: [
            'Correct. More human capital raises what low-income workers earn.',
            'Incorrect. A sales tax is usually regressive, which would move the curve away.',
            'Incorrect. That would let more wealth pass between generations, which tends to increase inequality.',
            'Incorrect. That makes human capital harder to get, especially for low-income families.',
          ],
        },
      ],
      revisit:
        'Lorenz curve further from the diagonal = more unequal = higher Gini (0 to 1). Sources: human and social capital, inheritance, discrimination, ' +
        'taxes, mobility, bargaining power. Progressive taxes reduce inequality; regressive taxes increase it.',
    },
  ],
};

export default pack;
