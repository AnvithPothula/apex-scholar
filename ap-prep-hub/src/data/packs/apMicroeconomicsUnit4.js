/**
 * AP Microeconomics Unit 4: Imperfect Competition — study pack.
 *
 * Written against the AP Microeconomics CED (topics 4.1–4.5): market power
 * and barriers to entry, monopoly (MR = MC, P > MC, natural monopoly), price
 * discrimination, monopolistic competition and oligopoly with game theory.
 * Follows the 4.5 exclusion: games stay at two players with two actions each,
 * with no mixed strategies and no extensive-form games.
 *
 * Both simulations are Apex components written from the CED. monopoly-lab
 * reuses the Unit 3 firm's cost curves (TVC = q³ − 12q² + 60q, fixed cost 98)
 * so students compare the same costs under two market structures. McCreary's
 * chapter 5 surveys market structures without the graphs or game theory the
 * exam asks for, so nothing is adapted from it. Every number was recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);

const pack = {
  slug: 'ap-microeconomics/unit-4',
  subject: 'AP Microeconomics',
  unit: 'Unit 4: Imperfect Competition',
  examWeight: '15–22% of the exam',
  intro:
    'Most real firms can set their own price, at least a little. This unit covers what that power does: why marginal revenue falls ' +
    'below price, how a monopoly picks its output, when firms charge different buyers different prices, why monopolistic competition ' +
    'leaves excess capacity, and how game theory explains oligopolies that would like to collude but struggle to.',
  sections: [
    {
      id: '4.1',
      ced: 'PRD-3.B.1–3.B.4',
      title: 'Introduction to Imperfectly Competitive Markets',
      minutes: 6,
      summary:
        'A firm with market power faces a downward-sloping demand curve, so it must lower its price to sell more, and marginal revenue falls ' +
        'below price. It charges more than marginal cost, which is inefficient. Barriers to entry keep rivals from competing that power away.',
      body: String.raw`### Four market structures
- **Perfect competition**: many firms, identical products, no barriers. Firms are price takers (Unit 3).
- **Monopolistic competition**: many firms, **differentiated** products, easy entry.
- **Oligopoly**: a **few** large firms whose choices affect each other, high barriers.
- **Monopoly**: **one** firm, no close substitutes, barriers that block entry.

The last three are **imperfectly competitive**. So is **monopsony**, a market with a single buyer of a resource, which comes up in Unit 5.

### To sell more, lower the price
A firm with market power faces the whole downward-sloping demand curve. To sell one more unit it must cut the price on **every** unit, so marginal revenue is less than price:

| Quantity and price | Total revenue | Marginal revenue |
|---|---|---|
| 1 at \$10 | \$10 | \$10 |
| 2 at \$9 | \$18 | \$8 |
| 3 at \$8 | \$24 | \$6 |
| 4 at \$7 | \$28 | \$4 |
| 5 at \$6 | \$30 | \$2 |

The third unit sells for \$8, but the first two now sell for \$1 less each, so revenue rises only \$8 − \$2 = \$6. With a straight-line demand curve, **MR starts at the same point and falls twice as fast**, so it lies below demand. Every imperfectly competitive graph has MR below D.

### Price above marginal cost
These firms still produce where MR = MC, but because price is above MR, **price ends up above marginal cost**. Buyers would pay more than it costs to make another unit, yet it isn't made: an inefficient (allocatively inefficient) outcome with deadweight loss.

### Barriers to entry
Profit normally draws in rivals. Barriers stop that:
- **High fixed or start-up costs** (a steel mill, a chip plant).
- **Legal barriers**: patents, copyrights, licenses, government franchises.
- **Exclusive ownership** of a key resource.
- **Economies of scale** so large that one firm can supply the market most cheaply.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which market structure fits best?',
            buckets: ['Perfect competition', 'Monopolistic competition', 'Oligopoly', 'Monopoly'],
            items: [
              { label: 'Thousands of farms selling identical wheat', bucket: 0, why: 'Many sellers of an identical product: each is a price taker.' },
              { label: 'Many hair salons, each with its own style and location', bucket: 1, why: 'Many firms, easy entry, but each service is a bit different.' },
              { label: 'Restaurants on a busy street, each with its own menu', bucket: 1, why: 'Differentiated products and free entry.' },
              { label: 'Three airlines run most flights at an airport', bucket: 2, why: 'A few large firms whose prices affect each other.' },
              { label: 'Four companies provide nearly all cell-phone service', bucket: 2, why: 'A few interdependent firms behind high barriers.' },
              { label: 'The only water utility in a city', bucket: 3, why: 'One seller and no close substitute: a natural monopoly.' },
              { label: 'A drug company with the patent on a new medicine', bucket: 3, why: 'A patent is a legal barrier that makes it the only seller.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A firm with market power sells 4 units at \\$7 each. To sell a 5th unit it must lower its price to \\$6 for all units. The marginal revenue of the 5th unit is',
        choices: ['\\$2', '\\$6', '\\$30', '−\\$1'],
        answer: 0,
        explanations: [
          'Correct. Revenue goes from 4 × \\$7 = \\$28 to 5 × \\$6 = \\$30, so MR = \\$2.',
          'Incorrect. \\$6 is the new price. The firm also loses \\$1 on each of the first 4 units.',
          'Incorrect. \\$30 is total revenue at 5 units, not the change.',
          'Incorrect. That is the price cut on one unit, not the change in total revenue.',
        ],
      },
      checkpoints: [
        {
          question: 'For a firm with market power and a straight-line demand curve, the marginal revenue curve',
          choices: ['lies below the demand curve', 'is the same as the demand curve', 'is horizontal at the market price', 'lies above the demand curve'],
          answer: 0,
          explanations: [
            'Correct. Selling another unit means cutting the price on all units, so MR is less than price.',
            'Incorrect. MR equals demand (price) only for a price taker in perfect competition.',
            'Incorrect. A horizontal MR belongs to a perfectly competitive firm.',
            'Incorrect. Lowering the price to sell more makes MR smaller than price, not larger.',
          ],
        },
        {
          question: 'Which is a barrier to entry?',
          choices: [
            'A patent that gives one firm the sole right to sell a product',
            'Many small firms selling an identical product',
            'Low start-up costs',
            'Buyers who know every seller\'s price',
          ],
          answer: 0,
          explanations: [
            'Correct. A patent is a legal barrier: rivals can\'t sell the product.',
            'Incorrect. That describes perfect competition, where entry is easy.',
            'Incorrect. Low start-up costs make entry easier, not harder.',
            'Incorrect. Good information helps competition; it doesn\'t keep rivals out.',
          ],
        },
      ],
      revisit:
        'Perfect competition, monopolistic competition (many, differentiated), oligopoly (few, interdependent), monopoly (one). Market power → ' +
        'lower price to sell more → MR below D (twice as steep for a straight line) → P > MC, inefficient. Barriers: start-up cost, legal, key resource, economies of scale.',
    },
    {
      id: '4.2',
      ced: 'PRD-3.B.5–3.B.7',
      title: 'Monopoly',
      minutes: 9,
      summary:
        'A monopoly produces where MR = MC and charges the highest price buyers will pay for that quantity, read off the demand curve. It ' +
        'produces less and charges more than a competitive market, creating deadweight loss, and barriers let it keep its profit in the long run.',
      body: String.raw`### The monopoly graph, step by step
1. Find the output where **MR = MC**.
2. Go **up to the demand curve** to read the price. Price is above MC.
3. Profit is the rectangle between price and **ATC** at that output:

$$\text{Profit} = (P - ATC) \times Q$$

4. **Consumer surplus** is the triangle under demand and above the price.
5. **Deadweight loss** is the triangle between demand and MC, from the monopoly output out to where demand meets MC (the efficient output).

Because barriers block entry, a monopoly can earn economic profit **in the long run** too, unlike a competitive firm. It can also make a loss in the short run, and it shuts down if price is below AVC, just like any firm.

### A monopoly stays on the elastic part of demand
Where demand is inelastic, MR is negative: selling more lowers revenue. Since MC is positive, MR = MC always happens where MR is positive, so a monopoly produces on the **elastic** part of its demand curve. It also has **no supply curve**: its output depends on the whole demand curve, not just the price.

${steps({
  title: 'Demand P = 100 − Q, so MR = 100 − 2Q. MC = ATC = \\$20. Find output, price, profit, CS and DWL.',
  steps: [
    { title: 'MR = MC', body: '100 − 2Q = 20, so Q = 40' },
    { title: 'Price from demand', body: 'P = 100 − 40 = \\$60, which is above MC of \\$20' },
    { title: 'Profit', body: '(\\$60 − \\$20) × 40 = \\$1,600' },
    { title: 'Consumer surplus', body: 'Triangle: ½ × 40 × (\\$100 − \\$60) = \\$800' },
    { title: 'Deadweight loss', body: 'The efficient output is where P = MC: 100 − Q = 20, Q = 80. DWL = ½ × (80 − 40) × (\\$60 − \\$20) = \\$800' },
  ],
  answer: 'Q = 40, P = \\$60, profit \\$1,600, CS \\$800, DWL \\$800. A competitive market would make 80 units at \\$20.',
})}

### Natural monopoly
In a **natural monopoly**, economies of scale continue across the whole market: long-run ATC is still falling where it meets demand. One firm can supply everyone more cheaply than two could, so the market supports only one. Water, power lines and rail networks are the usual examples.

### Try it
The simulation uses the same cost curves as the Unit 3 firm. At the starting demand it makes 6 units (MR = MC = \$24) and charges \$72, for a \$190 profit; the efficient output is 7.9 units. Raise the fixed cost: output and price stay put, only profit changes. Lower demand far enough and the firm makes a loss, then shuts down.`,
      blocks: [{ type: 'sim', sim: 'monopoly-lab', props: { preset: 'monopoly' } }],
      precheck: {
        question: 'A monopoly produces where marginal revenue equals marginal cost. Compared with that marginal cost, the price it charges is',
        choices: ['higher', 'equal', 'lower', 'equal to marginal revenue'],
        answer: 0,
        explanations: [
          'Correct. The price comes from the demand curve, which lies above MR, so P > MR = MC.',
          'Incorrect. P = MC is the competitive (efficient) outcome, not a monopoly\'s.',
          'Incorrect. A monopoly charges more than MC, not less.',
          'Incorrect. For a monopoly, price is above MR, because MR lies below demand.',
        ],
      },
      checkpoints: [
        {
          question: 'Compared with a perfectly competitive market with the same costs, a profit-maximizing monopoly',
          choices: [
            'produces less, charges more, and creates deadweight loss',
            'produces more and charges less',
            'produces the same amount at a higher price',
            'produces less but charges the same price',
          ],
          answer: 0,
          explanations: [
            'Correct. It restricts output to where MR = MC, which pushes price above MC and loses mutually beneficial trades.',
            'Incorrect. That reverses the result; restricting output is how a monopoly raises price.',
            'Incorrect. A higher price on the same demand curve means a lower quantity.',
            'Incorrect. Less output on a downward-sloping demand curve means a higher price.',
          ],
        },
        {
          question: 'A monopoly\'s demand is P = 100 − Q and its MC = ATC = \\$20. If its marginal cost fell to \\$10 per unit, its profit-maximizing output would be',
          choices: ['45 units', '40 units', '90 units', '50 units'],
          answer: 0,
          explanations: [
            'Correct. MR = 100 − 2Q = 10 gives Q = 45 (at a price of \\$55).',
            'Incorrect. 40 units is the answer when MC is \\$20.',
            'Incorrect. 90 is where demand meets MC (P = MC), the efficient output, not the monopoly\'s.',
            'Incorrect. 50 is where MR = 0, the revenue-maximizing output, which ignores cost.',
          ],
        },
        {
          question: 'A natural monopoly exists when',
          choices: [
            'economies of scale continue over the whole range of market demand',
            'the government owns the firm',
            'the firm controls a natural resource such as oil',
            'demand for the product is perfectly inelastic',
          ],
          answer: 0,
          explanations: [
            'Correct. Long-run ATC is still falling where it meets demand, so one firm can supply the market most cheaply.',
            'Incorrect. Ownership doesn\'t define it; many natural monopolies are private but regulated.',
            'Incorrect. Owning a key resource is a different barrier, not what makes a monopoly "natural".',
            'Incorrect. It is about costs (economies of scale), not how buyers respond to price.',
          ],
        },
      ],
      revisit:
        'Monopoly: Q where MR = MC, P read from demand (P > MC). Profit = (P − ATC) × Q, can last in the long run. CS = triangle above P; ' +
        'DWL = triangle from monopoly Q to where D meets MC. Produces on the elastic part of demand. Natural monopoly: LRATC falling across all of demand.',
    },
    {
      id: '4.3',
      ced: 'PRD-3.B.8–3.B.9',
      title: 'Price Discrimination',
      minutes: 6,
      summary:
        'Price discrimination is charging different buyers different prices for the same good, when the difference isn\'t due to cost. It ' +
        'raises profit by capturing consumer surplus. A perfectly price-discriminating monopoly produces the efficient quantity, P = MC, and ' +
        'takes all the surplus: no deadweight loss, no consumer surplus.',
      body: String.raw`### When a firm can price discriminate
1. It has **market power** (it sets prices).
2. It can tell buyers apart by how much they will pay (their elasticity): students, seniors, business travelers.
3. Buyers **can't resell** the good to each other.

Examples: student and senior movie tickets, airline fares that depend on how early you book, coupons, different prices for the same drug in different countries.

### Perfect price discrimination
Charge every buyer exactly the most they would pay. Then:
- The firm's **marginal revenue is the demand curve**: selling one more unit doesn't mean lowering the price on the others.
- It produces until **P = MC** for the last buyer, the same output as a competitive market.
- **Consumer surplus is zero**: the firm takes all of it.
- **Deadweight loss is zero**: every trade worth making happens.

So perfect price discrimination is efficient, but all the gains go to the producer.

${steps({
  title: 'Same monopoly: P = 100 − Q, MC = \\$20. What changes with perfect price discrimination?',
  steps: [
    { title: 'Output', body: 'Produce until P = MC: 100 − Q = 20, so Q = 80' },
    { title: 'Consumer surplus', body: 'Each buyer pays their maximum: CS = \\$0' },
    { title: 'Profit', body: 'All the area between demand and MC: ½ × 80 × (\\$100 − \\$20) = \\$3,200' },
    { title: 'Compare', body: 'Single price: profit \\$1,600 + CS \\$800 + DWL \\$800 = \\$3,200. Perfect discrimination turns the CS and the DWL into profit.' },
  ],
  answer: 'Q = 80, CS 0, DWL 0, profit \\$3,200: efficient, and the firm keeps all the surplus.',
})}

### Try it
Switch the simulation to perfect price discrimination: output jumps from 6 units to the efficient 7.9, the green area (profit plus fixed cost) covers all the surplus, and consumer surplus and deadweight loss both drop to zero.`,
      blocks: [{ type: 'sim', sim: 'monopoly-lab', props: { preset: 'discrimination' } }],
      precheck: {
        question: 'A monopoly that practices perfect price discrimination produces',
        choices: [
          'the quantity where price equals marginal cost, with no deadweight loss',
          'less than a single-price monopoly',
          'the same quantity as a single-price monopoly, at higher prices',
          'where marginal revenue is zero',
        ],
        answer: 0,
        explanations: [
          'Correct. Each unit sells at its buyer\'s maximum, so the firm keeps going until the last buyer\'s price equals MC.',
          'Incorrect. It produces more: it no longer has to cut the price on earlier units to sell another.',
          'Incorrect. Its marginal revenue is now the demand curve, so it produces more.',
          'Incorrect. MR = 0 maximizes revenue, not profit, and ignores cost.',
        ],
      },
      checkpoints: [
        {
          question: 'Which condition is needed for a firm to price discriminate?',
          choices: [
            'Buyers can\'t easily resell the good to each other',
            'The firm is a price taker',
            'Every buyer has the same willingness to pay',
            'The firm\'s costs differ for each group of buyers',
          ],
          answer: 0,
          explanations: [
            'Correct. If cheap buyers could resell to others, everyone would pay the lowest price.',
            'Incorrect. A price taker can\'t set prices at all; discrimination needs market power.',
            'Incorrect. Discrimination works only if buyers differ in what they will pay.',
            'Incorrect. Price differences that just reflect cost differences aren\'t price discrimination.',
          ],
        },
        {
          question: 'Compared with a single-price monopoly, perfect price discrimination',
          choices: [
            'raises total surplus but leaves consumers with none',
            'raises consumer surplus',
            'lowers output',
            'creates more deadweight loss',
          ],
          answer: 0,
          explanations: [
            'Correct. Deadweight loss disappears, so total surplus is as large as possible, but the firm captures all of it.',
            'Incorrect. Consumer surplus falls to zero.',
            'Incorrect. Output rises to the efficient level, where P = MC.',
            'Incorrect. Deadweight loss falls to zero.',
          ],
        },
      ],
      revisit:
        'Price discrimination needs market power, buyers who differ in willingness to pay, and no resale. Perfect discrimination: MR = D, ' +
        'produce where P = MC, CS = 0, DWL = 0, profit = all surplus (efficient, but all to the firm).',
    },
    {
      id: '4.4',
      ced: 'PRD-3.B.10',
      title: 'Monopolistic Competition',
      minutes: 7,
      summary:
        'Many firms sell differentiated products and entry is easy. In the short run a firm can profit or lose like a small monopoly. In the long run ' +
        'entry and exit push profit to zero, with demand tangent to ATC, but price stays above MC and output stays below minimum ATC: excess capacity.',
      body: String.raw`### The model
- **Many** firms, each with a product that's a bit different (brand, location, style, quality).
- **Easy entry and exit**.
- Each firm has a little market power, so it faces a **downward-sloping** demand curve, with MR below it.
- Firms compete with **advertising** and product differences, not just price.

### Short run
It looks like a monopoly graph: produce where MR = MC, price from demand. The firm can make an economic **profit**, break even, or take a **loss**.

### Long run
- **Profit** draws new firms in. They take customers, so each firm's demand **shifts left** (and gets more elastic) until profit is zero.
- **Losses** push firms out, and the remaining firms' demand shifts right.

In long-run equilibrium, the firm's demand curve is **tangent** to its ATC curve: P = ATC, zero economic profit, at the output where MR = MC.

### Why it's still inefficient
- **P > MC**: allocatively inefficient, with some deadweight loss.
- The tangency is on the **downward-sloping** part of ATC, so output is below the level that minimizes ATC. That gap is **excess capacity**: not productively efficient.

The upside is **variety**: buyers get many different products to choose from.

### Try it
This firm starts with a profit: 6.2 units at \$63.02. Press "Long run (monopolistic competition)": entry pulls demand down to the point of tangency. The firm then makes 5.0 units at \$44.73, where price equals ATC but is well above MC (\$14.87). ATC is lowest at 7 units, so the firm has excess capacity.`,
      blocks: [{ type: 'sim', sim: 'monopoly-lab', props: { preset: 'moncomp' } }],
      precheck: {
        question: 'In long-run equilibrium, a firm in monopolistic competition earns',
        choices: ['zero economic profit, with price above marginal cost', 'positive economic profit, protected by barriers to entry', 'zero economic profit, with price equal to marginal cost', 'an economic loss'],
        answer: 0,
        explanations: [
          'Correct. Free entry drives profit to zero (P = ATC), but the downward-sloping demand keeps P above MC.',
          'Incorrect. Entry is easy in monopolistic competition, so profits attract rivals until they are gone.',
          'Incorrect. P = MC is perfect competition; here P > MC because demand slopes down.',
          'Incorrect. Losses lead firms to exit until the rest break even.',
        ],
      },
      checkpoints: [
        {
          question: 'Restaurants in a town are earning economic profits. In the long run, new restaurants open and each existing restaurant\'s demand curve',
          choices: ['shifts left until it is tangent to ATC', 'shifts right', 'becomes horizontal', 'doesn\'t change, because each menu is unique'],
          answer: 0,
          explanations: [
            'Correct. Entrants take customers, shifting each firm\'s demand left until P = ATC.',
            'Incorrect. New rivals take business away; demand rises only when firms leave.',
            'Incorrect. Products stay differentiated, so demand still slopes down.',
            'Incorrect. Even with unique products, close substitutes nearby pull customers away.',
          ],
        },
        {
          question: 'A monopolistically competitive firm in long-run equilibrium has excess capacity because',
          choices: [
            'it produces less than the output that minimizes its average total cost',
            'its price is below average total cost',
            'it earns positive economic profit',
            'it produces where price equals marginal cost',
          ],
          answer: 0,
          explanations: [
            'Correct. Demand is tangent to ATC on its downward-sloping part, left of minimum ATC.',
            'Incorrect. In the long run P = ATC exactly, so profit is zero.',
            'Incorrect. Long-run profit is zero.',
            'Incorrect. Price is above marginal cost; P = MC would be the efficient output.',
          ],
        },
      ],
      revisit:
        'Many firms, differentiated products, easy entry, advertising. Short run: like a monopoly (profit or loss). Long run: entry/exit shifts demand ' +
        'until tangent to ATC (P = ATC, zero profit). Still P > MC (allocatively inefficient) and output below min ATC (excess capacity).',
    },
    {
      id: '4.5',
      ced: 'PRD-3.C.1–3.C.7',
      title: 'Oligopoly and Game Theory',
      minutes: 10,
      summary:
        'An oligopoly has a few interdependent firms behind high barriers. They would earn the most by colluding, but each has an incentive ' +
        'to cheat, like the prisoner\'s dilemma. Game theory finds each firm\'s dominant strategy and the Nash equilibrium in a payoff matrix.',
      body: String.raw`### Oligopoly
- A **few** large firms, high **barriers** to entry.
- **Interdependence**: each firm's best choice depends on what its rivals do.
- An incentive to **collude**, agreeing to limit output and raise prices like a single monopoly. A formal group that does this is a **cartel** (OPEC is the famous example; in the U.S. collusion is illegal).
- Collusion is hard to keep: each member gains by secretly cutting its price or raising output.

Even without collusion, prices are generally **higher** and quantities **lower** than in perfect competition, and the market is inefficient.

### Games
- A **game**: players whose payoffs depend on their own choice **and** the others' choices.
- A **strategy**: a complete plan of action for a player.
- A **payoff matrix** (the normal form) lists every combination of choices. Each cell shows (row player's payoff, column player's payoff).

Two firms deciding on prices (profits in millions of dollars):

| | B: High price | B: Low price |
|---|---|---|
| **A: High price** | 8, 8 | 2, 10 |
| **A: Low price** | 10, 2 | 4, 4 |

### Dominant strategies
A **dominant strategy** pays more **whatever** the other player does. Check one player at a time, one column (or row) at a time:
- If B charges High, A gets 8 with High or 10 with Low: Low is better.
- If B charges Low, A gets 2 with High or 4 with Low: Low is better.

So Low price is A's dominant strategy. B's payoffs are the same, so Low is B's dominant strategy too.

### Nash equilibrium
A **Nash equilibrium** is a cell where no player can do better by changing **only its own** choice. Here it's (Low, Low), with 4 each. A quick way to find it: mark each player's best response to each choice of the other; a cell with both marks is a Nash equilibrium. A game can have one, several or none.

### The prisoner's dilemma
Both firms would earn 8 at (High, High), which is the collusive outcome, but each one's dominant strategy leads them to (Low, Low) and 4 each. That's the **prisoner's dilemma**, and it's why cartels are unstable.

${steps({
  title: 'How large a reward for charging High would make High price A\'s dominant strategy?',
  steps: [
    { title: 'Find the gaps', body: 'If B charges High: Low pays A 10, High pays 8, a gap of 2. If B charges Low: 4 against 2, a gap of 2.' },
    { title: 'Beat the larger gap', body: 'High must pay more in both columns, so the reward must be more than the larger gap: more than 2 (million).' },
    { title: 'Check with 3', body: 'High pays 8 + 3 = 11 vs 10, and 2 + 3 = 5 vs 4. High is now better either way.' },
  ],
  answer: 'Any reward of more than \\$2 million for charging High makes High price A\'s dominant strategy.',
})}

The exam's games are limited to **two players with two choices each**. The simulation starts with this matrix; try the other games too, and edit the payoffs to see dominant strategies and equilibria appear or vanish.`,
      blocks: [{ type: 'sim', sim: 'game-lab', props: { preset: 'cartel' } }],
      precheck: {
        question: 'A Nash equilibrium is an outcome in which',
        choices: [
          'no player can raise their payoff by changing only their own choice',
          'the players\' combined payoff is as large as possible',
          'both players have a dominant strategy',
          'each player gets the same payoff',
        ],
        answer: 0,
        explanations: [
          'Correct. Given what the other player does, each is already making their best choice.',
          'Incorrect. That is the cooperative outcome, which in a prisoner\'s dilemma is not an equilibrium.',
          'Incorrect. A Nash equilibrium can exist when neither player has a dominant strategy.',
          'Incorrect. Payoffs at an equilibrium can be very unequal.',
        ],
      },
      checkpoints: [
        {
          question: 'In the price game, Firm A earns 8 at (High, High), 2 at (High, Low), 10 at (Low, High) and 4 at (Low, Low), where A\'s choice is listed first. If A\'s payoff at (Low, Low) fell to 1, which would be true?',
          choices: [
            'A no longer has a dominant strategy',
            'Low price is still A\'s dominant strategy',
            'High price becomes A\'s dominant strategy',
            'B\'s dominant strategy changes',
          ],
          answer: 0,
          explanations: [
            'Correct. Against B\'s High, Low still pays more (10 vs 8); against B\'s Low, High now pays more (2 vs 1). The best choice depends on B.',
            'Incorrect. Against B\'s Low price, High (2) now beats Low (1).',
            'Incorrect. Against B\'s High price, Low (10) still beats High (8).',
            'Incorrect. Only A\'s payoff changed; B\'s payoffs and best choices are the same.',
          ],
        },
        {
          question: 'Why do cartels tend to break down?',
          choices: [
            'Each member can raise its own profit by secretly cutting its price or raising output',
            'Members earn less by colluding than by competing',
            'The cartel price is below marginal cost',
            'Demand becomes perfectly elastic',
          ],
          answer: 0,
          explanations: [
            'Correct. Cheating is each member\'s dominant strategy, as in the prisoner\'s dilemma.',
            'Incorrect. Jointly they earn more by colluding; that\'s why they try.',
            'Incorrect. A cartel sets price above MC, like a monopoly.',
            'Incorrect. Cartel breakdown comes from members\' incentives, not from a change in demand.',
          ],
        },
        {
          question: 'Two firms choose whether to advertise. If both advertise, each earns \\$5 million; if neither does, \\$7 million each; if only one does, it earns \\$9 million and the other \\$3 million. The Nash equilibrium is',
          choices: ['both advertise', 'neither advertises', 'only one advertises', 'there is no Nash equilibrium'],
          answer: 0,
          explanations: [
            'Correct. Advertising pays more whatever the rival does (9 > 7 and 5 > 3), so both advertise and earn 5 each.',
            'Incorrect. That is the better joint outcome, but each firm would gain by switching to advertising.',
            'Incorrect. The firm that doesn\'t advertise would switch and raise its payoff from 3 to 5.',
            'Incorrect. Both firms have a dominant strategy, so there is an equilibrium.',
          ],
        },
      ],
      revisit:
        'Oligopoly: few interdependent firms, high barriers; incentive to collude, but cheating pays (prisoner\'s dilemma). Dominant strategy: best whatever ' +
        'the other does. Nash equilibrium: no one gains by changing only their own move. To change a dominant strategy: reward > the largest gap.',
    },
  ],
};

export default pack;
