/**
 * AP Chemistry Unit 5: Kinetics — study pack.
 *
 * Written against the AP Chemistry CED (effective Fall 2024, topics 5.1–5.11).
 * Follows its exclusion statements: no calculations with the Arrhenius
 * equation, and no collection of data that detects an intermediate.
 *
 * Four simulations: initial-rates-lab (5.2) and boltzmann-lab (5.5) are
 * original. rate-graph-lab (5.3) and the catalyst view of energy-profile-lab
 * (5.6, 5.10, 5.11) are rebuilt from MicroSims in Dan McCreary's "Chemistry",
 * chapters 10–11, so the pack carries his license and a credit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const sort = (title, buckets, items) => ({
  type: 'sim',
  sim: 'sort-buckets',
  props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-chemistry/unit-5',
  subject: 'AP Chemistry',
  unit: 'Unit 5: Kinetics',
  examWeight: '7–9% of the exam',
  intro:
    'How fast reactions go, and why. You will find rate laws from data and from graphs, explain rates with collisions, ' +
    'read energy profiles, and connect a mechanism to its rate law.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Chemistry',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/chemistry/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The straight-line graph and catalyst simulations are rebuilt from its MicroSims.',
    },
  ],
  sections: [
    {
      id: '5.1–5.2',
      ced: '5.1.A, 5.2.A',
      title: 'Reaction Rates and Rate Laws',
      minutes: 12,
      summary:
        'Rate is the change in concentration per second. Coefficients relate the rates of each substance. A rate law multiplies k by each reactant concentration raised to its order, and the orders come from experiments, not from the overall equation.',
      body: R`### What rate means
The **rate** of a reaction is how much reactant turns into product per unit of time, usually in M/s.

The **coefficients** connect the rates. Take 2 N₂O₅ → 4 NO₂ + O₂. If N₂O₅ disappears at 0.040 M/s:
- NO₂ forms **twice** as fast: 0.080 M/s
- O₂ forms **half** as fast: 0.020 M/s

### What makes it faster
- Higher **concentration** of a reactant
- Higher **temperature**
- More **surface area** of a solid
- A **catalyst**

### The rate law

$$\text{rate} = k[\text{A}]^m[\text{B}]^n$$

- $m$ and $n$ are the **orders**. The **overall order** is $m + n$.
- $k$ is the **rate constant**. It changes with **temperature**, not with concentration.

**The orders come from experiments.** Don't copy them from the coefficients of the overall equation.

### The method of initial rates
Change **one** concentration and see what the rate does.

| When you double [A], the rate | Order in A |
|---|---|
| Stays the same | 0 |
| Doubles | 1 |
| Is 4 times as big | 2 |

### Units of k
The units make the rate come out in M/s.

| Overall order | Units of $k$ |
|---|---|
| 0 | $\text{M s}^{-1}$ |
| 1 | $\text{s}^{-1}$ |
| 2 | $\text{M}^{-1}\,\text{s}^{-1}$ |
| 3 | $\text{M}^{-2}\,\text{s}^{-1}$ |

${steps({
  title: 'Find the rate law and k from three trials',
  steps: [
    { title: 'Read the data', body: R`Trial 1: [A] = 0.10 M, [B] = 0.10 M, rate = $2.0\times10^{-3}$ M/s. Trial 2: 0.20, 0.10, $8.0\times10^{-3}$. Trial 3: 0.20, 0.20, $1.6\times10^{-2}$.` },
    { title: 'Order in A: compare trials 1 and 2', body: R`Only [A] changes. It doubles, and the rate is $8.0/2.0 = 4$ times as big. $2^m = 4$, so $m = 2$.` },
    { title: 'Order in B: compare trials 2 and 3', body: R`Only [B] changes. It doubles, and the rate doubles. $2^n = 2$, so $n = 1$.` },
    { title: 'Find k from any trial', body: R`Trial 1: $k = \dfrac{2.0\times10^{-3}}{(0.10)^2(0.10)} = 2.0$` },
    { title: 'Add the units', body: R`The overall order is $2 + 1 = 3$, so the units are $\text{M}^{-2}\,\text{s}^{-1}$.` },
  ],
  answer: R`rate = $k[\text{A}]^2[\text{B}]$ with $k = 2.0\ \text{M}^{-2}\,\text{s}^{-1}$`,
})}

In the simulation, find the hidden rate law of each reaction.`,
      blocks: [{ type: 'sim', sim: 'initial-rates-lab' }],
      precheck: {
        question: 'Where do the orders in a rate law come from?',
        choices: [
          'Experiments',
          'The coefficients of the overall balanced equation',
          'The molar masses of the reactants',
          'The number of products',
        ],
        answer: 0,
        explanations: [
          'Correct. You measure how the rate changes with each concentration.',
          'Incorrect. That works only for an elementary step, not for an overall reaction.',
          'Incorrect. Molar mass isn’t in the rate law.',
          'Incorrect. Products don’t set the orders.',
        ],
      },
      checkpoints: [
        {
          question: 'For N₂ + 3 H₂ → 2 NH₃, H₂ is used up at 0.60 M/s. How fast does NH₃ form?',
          choices: ['0.40 M/s', '0.60 M/s', '0.90 M/s', '0.20 M/s'],
          answer: 0,
          explanations: [
            'Correct. 0.60 × 2/3 = 0.40 M/s.',
            'Incorrect. The coefficients of H₂ and NH₃ are different.',
            'Incorrect. This multiplies by 3/2. NH₃ has the smaller coefficient.',
            'Incorrect. This is the rate for N₂.',
          ],
        },
        {
          question: 'A reaction has rate = k[X]²[Y]. [X] is tripled and [Y] stays the same. What happens to the rate?',
          choices: ['It is 9 times as big', 'It is 3 times as big', 'It is 6 times as big', 'It stays the same'],
          answer: 0,
          explanations: [
            'Correct. 3² = 9.',
            'Incorrect. That would be first order in X.',
            'Incorrect. This multiplies 3 by 2. You need 3 to the power of 2.',
            'Incorrect. The rate depends on [X].',
          ],
        },
      ],
      revisit: 'Rate law: k × each concentration to the power of its order. Orders come from data: double and see ×1 (0), ×2 (1), ×4 (2). k changes only with temperature. Units of k: M/s, 1/s, 1/(M s), 1/(M² s).',
    },
    {
      id: '5.3',
      ced: '5.3.A',
      title: 'Concentration Over Time',
      minutes: 11,
      summary:
        'The graph that is a straight line tells you the order: [A] for zero, ln[A] for first, 1/[A] for second. The slope gives k. A first-order reaction has a constant half-life, 0.693/k. Radioactive decay is first order.',
      body: R`### Find the straight line
Plot the same data three ways. **The straight graph shows the order.**

| Straight graph | Order | Slope |
|---|---|---|
| $[\text{A}]$ vs. time | 0 | $-k$ |
| $\ln[\text{A}]$ vs. time | 1 | $-k$ |
| $1/[\text{A}]$ vs. time | 2 | $+k$ |

### The equations
These are on the equation sheet.

Zero order:

$$[\text{A}]_t - [\text{A}]_0 = -kt$$

First order:

$$\ln[\text{A}]_t - \ln[\text{A}]_0 = -kt$$

Second order:

$$\frac{1}{[\text{A}]_t} - \frac{1}{[\text{A}]_0} = kt$$

### Half-life
The **half-life** is the time for half of the reactant to be used up. In a **first-order** reaction, it is **constant**:

$$t_{1/2} = \frac{0.693}{k}$$

**Radioactive decay** is first order. After 1, 2 and 3 half-lives, 1/2, 1/4 and 1/8 of the sample is left.

${steps({
  title: 'A first-order reaction has k = 0.0231 1/s and starts at 0.80 M. Find [A] after 90 s.',
  steps: [
    { title: 'Find the half-life', body: R`$t_{1/2} = \dfrac{0.693}{0.0231} = 30.0$ s` },
    { title: 'Count the half-lives', body: R`$90 / 30.0 = 3$ half-lives` },
    { title: 'Halve three times', body: R`$0.80 \to 0.40 \to 0.20 \to 0.10$ M` },
    { title: 'Check with the equation', body: R`$\ln[\text{A}]_t = \ln(0.80) - (0.0231)(90) = -0.223 - 2.079 = -2.302$, and $e^{-2.302} = 0.10$ M.` },
  ],
  answer: R`$[\text{A}] = 0.10$ M`,
})}

In the simulation, pick an order and find its straight graph. The two dots mark one and two half-lives.`,
      blocks: [{ type: 'sim', sim: 'rate-graph-lab' }],
      precheck: {
        question: 'A graph of ln[A] against time is a straight line. What is the order in A?',
        choices: ['First', 'Zero', 'Second', 'Third'],
        answer: 0,
        explanations: [
          'Correct. ln[A] against time is straight only for first order.',
          'Incorrect. For zero order, [A] against time is straight.',
          'Incorrect. For second order, 1/[A] against time is straight.',
          'Incorrect. The exam covers zero, first and second order graphs.',
        ],
      },
      checkpoints: [
        {
          question: 'It takes 20 s for [A] to fall from 0.80 M to 0.40 M, and another 20 s to fall to 0.20 M. What is the order?',
          choices: ['First order', 'Zero order', 'Second order', 'More data is needed'],
          answer: 0,
          explanations: [
            'Correct. The half-life is constant.',
            'Incorrect. In zero order, the second half-life would be 10 s.',
            'Incorrect. In second order, the second half-life would be 40 s.',
            'Incorrect. Two equal half-lives are enough to tell these three orders apart.',
          ],
        },
        {
          question: 'A graph of 1/[A] against time is a straight line with a slope of 0.25 M⁻¹ s⁻¹. What is k?',
          choices: ['0.25 M⁻¹ s⁻¹', '−0.25 M⁻¹ s⁻¹', '4.0 M⁻¹ s⁻¹', '2.8 M⁻¹ s⁻¹'],
          answer: 0,
          explanations: [
            'Correct. For second order, the slope is k.',
            'Incorrect. A rate constant is never negative. The slope is −k only for zero and first order.',
            'Incorrect. This is 1/0.25. The slope already equals k.',
            'Incorrect. This is 0.693/0.25, which is a first-order half-life.',
          ],
        },
      ],
      revisit: 'Straight: [A] → 0, ln[A] → 1, 1/[A] → 2. Slope: −k, −k, +k. First-order half-life is constant = 0.693/k. Radioactive decay is first order.',
    },
    {
      id: '5.4–5.5',
      ced: '5.4.A, 5.5.A',
      title: 'Elementary Reactions and Collisions',
      minutes: 9,
      summary:
        'An elementary reaction happens in one collision, so its coefficients are its orders. A collision works only with enough energy and the right orientation. At a higher temperature, a larger fraction of molecules has at least the activation energy.',
      body: R`### Elementary reactions
An **elementary reaction** happens in **one step**, exactly as written. Only here do the coefficients give the orders.

| Elementary step | Rate law |
|---|---|
| A → products | rate = $k[\text{A}]$ |
| A + B → products | rate = $k[\text{A}][\text{B}]$ |
| 2 A → products | rate = $k[\text{A}]^2$ |

Steps where **three** particles collide at once are **rare**.

### The collision model
Most collisions do nothing. A successful one needs both:
1. **Enough energy**: at least the **activation energy**, $E_a$
2. The right **orientation**, so the correct atoms meet

### Explain each factor with collisions
| Change | Why the rate goes up |
|---|---|
| Concentration ↑ | Collisions are **more frequent** |
| Surface area ↑ | More particles are exposed, so collisions are **more frequent** |
| Temperature ↑ | A **larger fraction** of collisions has enough energy. They are also more frequent |

### The Maxwell–Boltzmann curve
It shows how energy is spread among the particles. When it gets **hotter**, the peak moves **right** and gets **lower**. The **area stays the same**, because the number of particles is the same. The part past $E_a$ **grows**.

**A common mistake** is to write that heating lowers the activation energy. It doesn't. More particles have enough energy to get over it.`,
      blocks: [
        { type: 'sim', sim: 'boltzmann-lab' },
        sort('Why does the rate go up?', ['More frequent collisions', 'More with enough energy', 'Lower activation energy'], [
          ['Grind the solid into powder', 0, 'More surface is exposed, so particles meet more often.'],
          ['Add a catalyst', 2, 'It gives a path with a lower activation energy.'],
          ['Double the concentration of a reactant that is in the rate law', 0, 'More particles in the same volume collide more often.'],
          ['Heat the mixture (main reason)', 1, 'A larger fraction of particles passes the activation energy.'],
          ['Press a gas mixture into a smaller volume', 0, 'The particles are closer together.'],
        ]),
      ],
      precheck: {
        question: 'What two things does a collision need to cause a reaction?',
        choices: [
          'Enough energy and the right orientation',
          'Enough energy and a catalyst',
          'The right orientation and equal masses',
          'A high pressure and a high concentration',
        ],
        answer: 0,
        explanations: [
          'Correct. Without either one, the particles just bounce apart.',
          'Incorrect. A catalyst helps, but it isn’t required.',
          'Incorrect. The masses don’t have to be equal.',
          'Incorrect. These make collisions more frequent, not successful.',
        ],
      },
      checkpoints: [
        {
          question: 'A gas is heated. What happens to its Maxwell–Boltzmann curve?',
          choices: [
            'The peak moves right and gets lower, and the area stays the same',
            'The peak moves right and gets higher, and the area grows',
            'The whole curve moves right without changing shape',
            'The peak stays, and the activation energy moves left',
          ],
          answer: 0,
          explanations: [
            'Correct. The energies spread out, but the number of particles is the same.',
            'Incorrect. A larger area would mean more particles.',
            'Incorrect. The curve also gets wider and lower.',
            'Incorrect. Temperature doesn’t change the activation energy.',
          ],
        },
        {
          question: 'The step NO + O₃ → NO₂ + O₂ is elementary. What is its rate law?',
          choices: ['rate = k[NO][O₃]', 'rate = k[NO₂][O₂]', 'rate = k[NO]²[O₃]', 'It can’t be known without data'],
          answer: 0,
          explanations: [
            'Correct. One NO collides with one O₃.',
            'Incorrect. The rate law uses the reactants.',
            'Incorrect. Only one NO takes part.',
            'Incorrect. That is true for an overall reaction. For an elementary step, use the coefficients.',
          ],
        },
      ],
      revisit: 'Elementary step: coefficients = orders. Success = enough energy + orientation. Hotter: larger fraction ≥ Ea; Ea itself doesn’t change. Curve: peak right and lower, same area.',
    },
    {
      id: '5.6, 5.10',
      ced: '5.6.A, 5.10.A',
      title: 'Energy Profiles',
      minutes: 8,
      summary:
        'An energy profile goes from reactants, over a transition state, to products. Activation energy is reactants to peak. The overall change is reactants to products. Each peak is one step, and each dip between peaks is an intermediate.',
      body: R`### One step
| Part of the graph | What it is |
|---|---|
| **Peak** | The **transition state**: old bonds are breaking and new bonds are forming |
| **Reactants up to the peak** | **Activation energy**, $E_a$ |
| **Reactants to products** | The **overall energy change**, $\Delta E$ |

- Products **lower** than reactants: energy is **released** (exothermic).
- Products **higher** than reactants: energy is **absorbed** (endothermic).

For the reverse reaction, start from the products:

$$E_{a,\text{reverse}} = E_{a,\text{forward}} - \Delta E$$

### More than one step
- **One peak per step.** Two peaks mean two steps.
- The **dip** between two peaks is an **intermediate**.
- The step with the **largest activation energy** is the **slow step**. Measure from the start of **that step**, not from the reactants.

**Transition state or intermediate?** A transition state is a peak and lasts for an instant. An intermediate is a dip. It is a real substance that forms and is then used up.

You don't have to calculate with the Arrhenius equation on the exam. Do know what it says: a larger $E_a$ or a lower temperature means a **smaller** $k$.

${steps({
  title: 'The forward activation energy is 75 kJ/mol and the reaction releases 40 kJ/mol. Find the reverse activation energy.',
  steps: [
    { title: 'Choose the sign', body: R`Energy is released, so $\Delta E = -40$ kJ/mol.` },
    { title: 'Climb from the products', body: R`$E_{a,\text{reverse}} = 75 - (-40) = 115$ kJ/mol` },
    { title: 'Check', body: 'The products are lower than the reactants, so the reverse climb should be larger. It is.' },
  ],
  answer: '115 kJ/mol',
})}`,
      blocks: [{ type: 'sim', sim: 'energy-profile-lab', props: { preset: 'two' } }],
      precheck: {
        question: 'On an energy profile, what is the activation energy of the forward reaction?',
        choices: [
          'From the reactants up to the peak',
          'From the reactants to the products',
          'From the products up to the peak',
          'From zero up to the reactants',
        ],
        answer: 0,
        explanations: [
          'Correct. It is the climb to the transition state.',
          'Incorrect. That is the overall energy change.',
          'Incorrect. That is for the reverse reaction.',
          'Incorrect. That is just the energy of the reactants.',
        ],
      },
      checkpoints: [
        {
          question: 'An energy profile has three peaks. How many steps and intermediates are there?',
          choices: ['3 steps and 2 intermediates', '3 steps and 3 intermediates', '2 steps and 3 intermediates', '1 step and 3 intermediates'],
          answer: 0,
          explanations: [
            'Correct. Each peak is a step, and there are two dips between three peaks.',
            'Incorrect. The dips are between the peaks, so there is one fewer.',
            'Incorrect. The peaks count the steps, not the intermediates.',
            'Incorrect. Each peak is a separate step.',
          ],
        },
        {
          question: 'A reaction has a forward activation energy of 60 kJ/mol and ΔE = +25 kJ/mol. What is the reverse activation energy?',
          choices: ['35 kJ/mol', '85 kJ/mol', '60 kJ/mol', '25 kJ/mol'],
          answer: 0,
          explanations: [
            'Correct. 60 − 25 = 35 kJ/mol. The products start higher.',
            'Incorrect. This adds ΔE. That would be right if energy were released.',
            'Incorrect. The two are equal only if ΔE is zero.',
            'Incorrect. This is ΔE.',
          ],
        },
      ],
      revisit: 'Peak: transition state. Dip: intermediate. Ea: start of the step → its peak. Ea(reverse) = Ea(forward) − ΔE. Slow step: largest Ea.',
    },
    {
      id: '5.7–5.9',
      ced: '5.7.A, 5.8.A, 5.9.A',
      title: 'Reaction Mechanisms',
      minutes: 13,
      summary:
        'A mechanism is a series of elementary steps that add up to the overall equation. Intermediates are made and then used. The slow step sets the rate law. If a fast equilibrium comes first, use it to replace the intermediate.',
      body: R`### The parts of a mechanism
A **mechanism** is a list of elementary steps that **add up** to the overall equation.
- **Intermediate:** **made** in one step and **used up** in a later one.
- **Catalyst:** **used** in one step and **made again** in a later one.

Neither one is in the overall equation.

### How to judge a mechanism
It has to pass **both** tests:
1. The steps add up to the overall equation.
2. Its rate law matches the **experimental** rate law.

Passing doesn't prove it. Another mechanism might pass too. Detecting the intermediate in the lab is good evidence for a mechanism.

### The first step is slow
The **slow step** is the **rate-limiting step**. Its coefficients give the rate law.

${steps({
  title: 'NO₂ + CO → NO + CO₂: find the rate law',
  steps: [
    { title: 'Read the mechanism', body: 'Step 1 (slow): NO₂ + NO₂ → NO₃ + NO. Step 2 (fast): NO₃ + CO → NO₂ + CO₂.' },
    { title: 'Add the steps', body: 'Cancel NO₃ and one NO₂. You get NO₂ + CO → NO + CO₂, which matches.' },
    { title: 'Find the intermediate', body: 'NO₃ is made in step 1 and used up in step 2.' },
    { title: 'Use the slow step', body: R`Two NO₂ collide, so rate = $k[\text{NO}_2]^2$. CO isn't in it, because it reacts after the slow step.` },
  ],
  answer: R`rate = $k[\text{NO}_2]^2$`,
})}

### A fast equilibrium comes first
If a **later** step is slow, its rate law contains an **intermediate**. You can't leave it there. Replace it with the **pre-equilibrium approximation**.

${steps({
  title: '2 NO + O₂ → 2 NO₂: find the rate law',
  steps: [
    { title: 'Read the mechanism', body: 'Step 1 (fast, reversible): NO + NO ⇌ N₂O₂. Step 2 (slow): N₂O₂ + O₂ → 2 NO₂.' },
    { title: 'Write the slow step', body: R`rate = $k_2[\text{N}_2\text{O}_2][\text{O}_2]$. But N₂O₂ is an intermediate.` },
    { title: 'Set the fast rates equal', body: R`Forward = reverse: $k_1[\text{NO}]^2 = k_{-1}[\text{N}_2\text{O}_2]$` },
    { title: 'Solve for the intermediate', body: R`$[\text{N}_2\text{O}_2] = \dfrac{k_1}{k_{-1}}[\text{NO}]^2$` },
    { title: 'Substitute and combine the constants', body: R`rate = $\dfrac{k_1 k_2}{k_{-1}}[\text{NO}]^2[\text{O}_2]$. Call the whole fraction $k$.` },
  ],
  answer: R`rate = $k[\text{NO}]^2[\text{O}_2]$`,
})}`,
      blocks: [
        sort('H₂O₂ + I⁻ → H₂O + OI⁻ (slow), then H₂O₂ + OI⁻ → H₂O + O₂ + I⁻ (fast). What is each one?', ['Reactant', 'Product', 'Intermediate', 'Catalyst'], [
          ['H₂O₂', 0, 'It is used in both steps and never made.'],
          ['I⁻', 3, 'It is used in step 1 and made again in step 2.'],
          ['OI⁻', 2, 'It is made in step 1 and used up in step 2.'],
          ['O₂', 1, 'It is made in step 2 and stays.'],
          ['H₂O', 1, 'It is made in both steps and stays.'],
        ]),
      ],
      precheck: {
        question: 'In a mechanism, how do you recognize an intermediate?',
        choices: [
          'It is made in one step and used up in a later step',
          'It is used in one step and made again in a later step',
          'It is in the overall equation as a product',
          'It is the substance with the largest coefficient',
        ],
        answer: 0,
        explanations: [
          'Correct. It exists only while the reaction is going on.',
          'Incorrect. That is a catalyst.',
          'Incorrect. An intermediate cancels out of the overall equation.',
          'Incorrect. The coefficient doesn’t matter.',
        ],
      },
      checkpoints: [
        {
          question: 'Step 1 (slow): A + B → C. Step 2 (fast): C + B → D. What is the rate law?',
          choices: ['rate = k[A][B]', 'rate = k[A][B]²', 'rate = k[C][B]', 'rate = k[D]'],
          answer: 0,
          explanations: [
            'Correct. The slow step sets the rate law.',
            'Incorrect. This uses the overall equation, A + 2B → D.',
            'Incorrect. This is the fast step, and C is an intermediate.',
            'Incorrect. D is a product.',
          ],
        },
        {
          question: 'Step 1 (fast, reversible): X₂ ⇌ 2 X. Step 2 (slow): X + Y → XY. Which rate law fits?',
          choices: [
            R`rate = $k[\text{X}_2]^{1/2}[\text{Y}]$`,
            R`rate = $k[\text{X}][\text{Y}]$`,
            R`rate = $k[\text{X}_2][\text{Y}]$`,
            R`rate = $k[\text{X}_2]^2[\text{Y}]$`,
          ],
          answer: 0,
          explanations: [
            'Correct. From the equilibrium, [X]² is proportional to [X₂], so [X] is proportional to its square root.',
            'Incorrect. X is an intermediate, so it must be replaced.',
            'Incorrect. This forgets the square root. The equilibrium has [X]².',
            'Incorrect. You need the square root of [X₂], not its square.',
          ],
        },
      ],
      revisit: 'Steps must add up and match the data. Intermediate: made, then used. Catalyst: used, then made. Slow step → rate law. If an intermediate is in it, replace it using the fast equilibrium.',
    },
    {
      id: '5.11',
      ced: '5.11.A',
      title: 'Catalysis',
      minutes: 7,
      summary:
        'A catalyst speeds up a reaction with a different path that has a lower activation energy, or with more effective collisions. It isn’t used up, and it doesn’t change the overall energy change. Enzymes, acids and metal surfaces can be catalysts.',
      body: R`### What a catalyst does
A catalyst gives the reaction a **different path** with a **lower activation energy**, or it makes **more collisions effective**. The **mechanism changes**.

| Changes | Stays the same |
|---|---|
| Rate goes up | Overall energy change |
| Activation energy goes down | Reactants and products |
| The steps | **Net** amount of catalyst |

A catalyst is often **used** in the slow step and **made again** in a later step. That is why its net amount doesn't change, and why it can be in the rate law.

### Three kinds
- **Enzymes and other binding catalysts:** they hold the reactant in a **good orientation** or lower the activation energy. The catalyst with the reactant attached is a new **intermediate**.
- **Acid–base catalysis:** a reactant or intermediate **gains or loses a proton**, H⁺.
- **Surface catalysis:** a reactant or intermediate **binds to a solid surface**, such as platinum in a car's catalytic converter.

### What to write on the exam
"The catalyst provides an alternate path with a lower activation energy. At the same temperature, a larger fraction of collisions has enough energy to react, so the rate increases."

In the simulation, compare the two paths. The catalyzed path has two peaks, because the catalyst adds a step.`,
      blocks: [
        { type: 'sim', sim: 'energy-profile-lab', props: { preset: 'catalyst' } },
        sort('Which kind of catalysis is it?', ['Enzyme', 'Acid–base', 'Surface'], [
          ['Lactase breaks down the sugar in milk', 0, 'Lactase is a protein that binds the sugar.'],
          ['CO and NO react on platinum in an exhaust pipe', 2, 'The gases bind to the metal.'],
          ['H⁺ attaches to a molecule and leaves in a later step', 1, 'A proton is gained and then lost.'],
          ['N₂ and H₂ stick to solid iron and form NH₃', 2, 'The reaction happens on the solid.'],
        ]),
      ],
      precheck: {
        question: 'What does a catalyst do to the overall energy change of a reaction?',
        choices: ['Nothing', 'It makes it larger', 'It makes it smaller', 'It changes its sign'],
        answer: 0,
        explanations: [
          'Correct. The reactants and products are the same, so the difference is too.',
          'Incorrect. The start and the end don’t move.',
          'Incorrect. The activation energy gets smaller, not the overall change.',
          'Incorrect. A catalyst can’t turn an exothermic reaction into an endothermic one.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does adding a catalyst speed up a reaction at the same temperature?',
          choices: [
            'More of the collisions have at least the new, lower activation energy',
            'The particles move faster',
            'The reactants have more energy',
            'The products have less energy',
          ],
          answer: 0,
          explanations: [
            'Correct. The energies of the particles are the same, but the barrier is lower.',
            'Incorrect. Speed depends on temperature, and that is the same.',
            'Incorrect. A catalyst doesn’t change the energy of the reactants.',
            'Incorrect. A catalyst doesn’t change the energy of the products.',
          ],
        },
        {
          question: 'A student says, “This substance is in the rate law, so it can’t be a catalyst.” What is wrong?',
          choices: [
            'A catalyst can take part in the slow step and be made again later',
            'Nothing is wrong, because catalysts never react',
            'Only intermediates can be in a rate law',
            'A rate law shows only products',
          ],
          answer: 0,
          explanations: [
            'Correct. Its concentration then affects the rate, but its net amount stays the same.',
            'Incorrect. Catalysts do react. They are made again.',
            'Incorrect. Intermediates should be replaced in a final rate law.',
            'Incorrect. A rate law shows what affects the rate, usually reactants and catalysts.',
          ],
        },
      ],
      revisit: 'Catalyst: new path, lower Ea, same ΔE, not used up overall. Can be in the rate law. Enzyme (binds), acid–base (H⁺ moves), surface (binds to a solid).',
    },
  ],
};

export default pack;
