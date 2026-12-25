/**
 * AP Chemistry Unit 7: Equilibrium — study pack.
 *
 * Written against the AP Chemistry CED (effective Fall 2024, topics 7.1–7.12). Follows its exclusion statements: no
 * conversion between Kc and Kp, and no calculations with a gas in equilibrium with the same dissolved species.
 *
 * Simulations: equilibrium-lab (7.1, 7.8) is original. le-chatelier-lab (7.9, 7.10) and the mixing half of ksp-lab (7.11)
 * are rebuilt from MicroSims in Dan McCreary's "Chemistry", chapters 14 and 15, so the pack carries his license and a
 * credit. Ksp values are for 25 °C; tables differ a little.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-chemistry/unit-7',
  subject: 'AP Chemistry',
  unit: 'Unit 7: Equilibrium',
  examWeight: '7–9% of the exam',
  intro:
    'Many reactions can run both ways. This unit is about the point where the two directions balance: how to describe it with K, ' +
    'how to calculate the mixture, what a change does to it, and how much of a salt dissolves.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Chemistry',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/chemistry/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The Le Châtelier and precipitation simulations are rebuilt from its MicroSims.',
    },
  ],
  sections: [
    {
      id: '7.1–7.2',
      ced: '7.1.A, 7.2.A',
      title: 'Reversible Reactions and Equilibrium',
      minutes: 9,
      summary:
        'At equilibrium, the forward and reverse reactions run at the same rate. Nothing seems to happen, but the particles never stop reacting. Equal rates does not mean equal amounts.',
      body: R`### Two directions at once
Many processes are **reversible**. The double arrow ⇌ shows it.

- Water evaporates and condenses.
- A salt dissolves and precipitates.
- Acids and bases pass a proton back and forth.

### Which way does it go?
Compare the two rates.

| Rates | Net change |
|---|---|
| Forward is faster | Reactants → products |
| Reverse is faster | Products → reactants |
| Equal | None: **equilibrium** |

A mixture that starts with only reactants has a fast forward reaction and no reverse reaction. As products build up, the reverse reaction speeds up and the forward one slows down, until they meet.

### What you see at equilibrium
- Concentrations and partial pressures stay **constant**.
- Reactants and products are **both** present.
- Both reactions keep going. The equilibrium is **dynamic**.

### Read the graph
- **Concentration against time**: the curves go **flat**. They usually level off at different heights.
- **Rate against time**: the two curves **meet** and stay together.

So equilibrium starts where the concentration curves go flat, not where they cross.

In the simulation, let the time run to the end and watch the counters. The reactions keep adding up while the graph is flat.`,
      blocks: [sim('equilibrium-lab')],
      precheck: ask('What is equal at chemical equilibrium?',
        ['The rates of the forward and reverse reactions', 'As much forms as reacts away, so the amounts stay constant.'],
        ['The concentrations of reactants and products', 'They are constant, but they are usually not equal.'],
        ['The masses of reactants and products', 'The amounts depend on K and on the starting mixture.'],
        ['The rates, because both reactions have stopped', 'The rates are equal, but they aren’t zero. Both reactions continue.']),
      checkpoints: [
        ask('A flask holds only NO₂. The reaction is N₂O₄ ⇌ 2 NO₂. What happens first?',
          ['There is a net change from NO₂ to N₂O₄', 'Without N₂O₄, the forward rate is zero. Only the reverse reaction can run.'],
          ['There is a net change from N₂O₄ to NO₂', 'There is no N₂O₄ yet.'],
          ['Nothing, because a reaction needs reactants on the left', 'Equilibrium can be reached from either side.'],
          ['Both reactions run at the same rate', 'The forward rate starts at zero.']),
        ask('On a graph of concentration against time, when has the reaction reached equilibrium?',
          ['When both curves have become flat', 'Flat means that the concentrations no longer change.'],
          ['When the two curves cross', 'There the concentrations are equal for a moment, but they still change.'],
          ['When the reactant curve reaches zero', 'At equilibrium, some reactant is always left.'],
          ['When the product curve starts to rise', 'That is the beginning of the reaction.']),
      ],
      revisit:
        'Equilibrium means equal rates, not equal amounts. Concentrations stay constant while both reactions keep going. If the forward reaction is faster, there is a net change to products. On a concentration graph, look for the place where the curves go flat.',
    },
    {
      id: '7.3',
      ced: '7.3.A',
      title: 'The Reaction Quotient and K',
      minutes: 8,
      summary:
        'Q compares products with reactants at any moment. K is the value of Q at equilibrium. Products go on top, reactants go below, and each coefficient becomes an exponent. Leave out solids and pure liquids.',
      body: R`### Write the expression
For a reaction $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$:

$$Q_c = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}$$

At equilibrium, $Q_c = K_c$. The formula is the same. Only the **moment** is different.

For gases, you can use partial pressures instead:

$$Q_p = \frac{(P_\text{C})^c(P_\text{D})^d}{(P_\text{A})^a(P_\text{B})^b}$$

$K_c$ and $K_p$ usually have different values, so check which one the question gives you. You won't have to convert one into the other on the exam.

### What to leave out
**Solids** and **pure liquids** don't go into the expression. Their concentration doesn't depend on how much there is.

| Reaction | Expression |
|---|---|
| N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) | $\frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}$ |
| CaCO₃(s) ⇌ CaO(s) + CO₂(g) | $P_{\text{CO}_2}$ |
| CO₂(g) + C(s) ⇌ 2 CO(g) | $\frac{(P_\text{CO})^2}{P_{\text{CO}_2}}$ |

### Three common mistakes
- A **plus** sign between the terms. Multiply them.
- The coefficient in **front**: $2[\text{NH}_3]$. It belongs in the exponent.
- **Water**: leave it out as a liquid, but keep it in as a **gas**.`,
      blocks: [
        sort('Does it go into the expression for Q?', ['Yes', 'No'],
          ['H₂O(g) in CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)', 'Yes', 'Water is a gas here, so its amount changes its concentration.'],
          ['H₂O(l) in an acid–base reaction in water', 'No', 'Water is the solvent, a nearly pure liquid.'],
          ['CaO(s) in CaCO₃(s) ⇌ CaO(s) + CO₂(g)', 'No', 'It is a solid.'],
          ['Ag⁺(aq) in AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)', 'Yes', 'Dissolved ions have a concentration that can change.'],
          ['CO₂(g) in CO₂(g) + C(s) ⇌ 2 CO(g)', 'Yes', 'It is a gas.'],
          ['C(s) in the same reaction', 'No', 'A bigger lump of carbon isn’t more concentrated.']),
      ],
      precheck: ask('Which expression is right for 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)?',
        ['K = [SO₃]² / ([SO₂]²[O₂])', 'Products are on top, and each coefficient is an exponent.'],
        ['K = [SO₂]²[O₂] / [SO₃]²', 'This is upside down. It belongs to the reverse reaction.'],
        ['K = 2[SO₃] / (2[SO₂] + [O₂])', 'Coefficients become exponents, and terms are multiplied.'],
        ['K = [SO₃] / ([SO₂][O₂])', 'The exponents are missing.']),
      checkpoints: [
        ask('What is the expression for Kp of NH₄Cl(s) ⇌ NH₃(g) + HCl(g)?',
          ['Kp = P(NH₃) × P(HCl)', 'The solid is left out, so nothing stays on the bottom.'],
          ['Kp = P(NH₃) × P(HCl) / P(NH₄Cl)', 'A solid has no place in the expression.'],
          ['Kp = P(NH₃) + P(HCl)', 'The pressures are multiplied, not added.'],
          ['Kp = 1 / (P(NH₃) × P(HCl))', 'Products go on top.']),
        ask('What is the difference between Q and K?',
          ['Q can be found at any moment, and K only fits the mixture at equilibrium', 'They share one formula. K is the value Q reaches in the end.'],
          ['Q uses pressures and K uses concentrations', 'Both can use either one.'],
          ['Q has reactants on top', 'Products are on top in both.'],
          ['Q includes solids and K doesn’t', 'Neither one includes solids.']),
      ],
      revisit:
        'Products over reactants, coefficients as exponents. Q is for any moment, and K is Q at equilibrium. Leave out solids and pure liquids, but keep water when it is a gas. Check whether the question gives you Kc or Kp.',
    },
    {
      id: '7.4',
      ced: '7.4.A',
      title: 'Calculating K from Data',
      minutes: 8,
      summary:
        'Put equilibrium values into the expression. If the question gives starting amounts and one equilibrium value, find the other values first with a table: initial, change, equilibrium.',
      body: R`### If you have every equilibrium value
Put the numbers in. That is all.

### If you have a start and one end value
Make an **ICE table**: **I**nitial, **C**hange, **E**quilibrium. The **change** row follows the coefficients. The other two rows don't.

${steps({
  title: 'Find Kc for H₂(g) + I₂(g) ⇌ 2 HI(g)',
  steps: [
    { title: 'Read the data', body: 'At the start, [H₂] = [I₂] = 0.200 M and there is no HI. At equilibrium, [HI] = 0.320 M.' },
    { title: 'Find the change', body: 'HI went up by 0.320 M. The coefficients are 1 : 1 : 2, so H₂ and I₂ each went down by half of that, 0.160 M.' },
    { title: 'Find the equilibrium values', body: '[H₂] = [I₂] = 0.200 − 0.160 = 0.040 M' },
    { title: 'Put them into K', body: R`$K_c = \frac{(0.320)^2}{(0.040)(0.040)} = 64$` },
  ],
  answer: R`$K_c = 64$`,
})}

### With gas pressures
The total pressure can be the missing piece.

${steps({
  title: 'Find Kp for PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)',
  steps: [
    { title: 'Read the data', body: 'A flask starts with 1.50 atm of PCl₅. At equilibrium, the total pressure is 2.10 atm.' },
    { title: 'Write the equilibrium row with x', body: R`PCl₅: $1.50 - x$. PCl₃: $x$. Cl₂: $x$.` },
    { title: 'Use the total', body: R`$1.50 - x + x + x = 2.10$, so $x = 0.60$ atm.` },
    { title: 'Put the values into K', body: R`$K_p = \frac{(0.60)(0.60)}{0.90} = 0.40$` },
  ],
  answer: R`$K_p = 0.40$`,
})}

### Two traps
- If you get **moles**, divide by the volume first.
- **Starting** values never go into K. Only equilibrium values do.`,
      precheck: ask('Which values go into the expression for K?',
        ['Concentrations at equilibrium', 'K describes the mixture at equilibrium and no other.'],
        ['Starting concentrations', 'They give Q at the start.'],
        ['The changes in concentration', 'They help you to find the equilibrium values.'],
        ['Moles, whatever the volume is', 'Moles have to be divided by the volume in liters.']),
      checkpoints: [
        ask('For A(g) ⇌ 2 B(g), a flask starts with 0.50 M A and no B. At equilibrium, [B] = 0.40 M. What is Kc?',
          ['0.53', 'A falls by 0.20 to 0.30 M. Then 0.40² ÷ 0.30 = 0.53.'],
          ['1.6', 'This is 0.40² ÷ 0.10. A falls by half as much as B rises, so 0.30 M is left.'],
          ['1.3', 'This is 0.40 ÷ 0.30. The coefficient 2 becomes an exponent.'],
          ['0.32', 'This uses the starting value 0.50 M for A.']),
        ask('A 2.0 L flask holds 0.40 mol N₂O₄ and 0.20 mol NO₂ at equilibrium. What is Kc for N₂O₄ ⇌ 2 NO₂?',
          ['0.050', 'The concentrations are 0.20 M and 0.10 M, and 0.10² ÷ 0.20 = 0.050.'],
          ['0.10', 'This uses moles. Divide by 2.0 L first.'],
          ['0.50', 'This is 0.10 ÷ 0.20. NO₂ has to be squared.'],
          ['20', 'This is upside down.']),
      ],
      revisit:
        'K takes equilibrium values only. Use an ICE table when some are missing: the change row follows the coefficients. Turn moles into concentrations first. With gases, the total pressure can give you x.',
    },
    {
      id: '7.5–7.6',
      ced: '7.5.A, 7.6.A',
      title: 'The Size and the Rules of K',
      minutes: 8,
      summary:
        'A very big K means almost all products. A very small K means almost all reactants. When you change the equation, K changes too: flip it, raise it to a power, or multiply two of them.',
      body: R`### What the size tells you

| K | At equilibrium |
|---|---|
| Very big, like $10^{10}$ | Almost only products |
| Near 1 | A real mixture of both |
| Very small, like $10^{-10}$ | Almost only reactants |

A big K says nothing about **speed**. Hydrogen and oxygen have a huge K for making water, but at room temperature they can sit together for years. Speed depends on the activation energy (Unit 5).

### Three rules

| What you do to the equation | What happens to K |
|---|---|
| Reverse it | $1/K$ |
| Multiply the coefficients by $n$ | $K^n$ |
| Add two reactions | $K_1 \cdot K_2$ |

Compare this with Hess's law in Unit 6. There you change the sign, multiply and **add**. Here you invert, use a power and **multiply**. The same rules work for Q.

${steps({
  title: 'Reverse and double',
  steps: [
    { title: 'What you know', body: R`SO₂(g) + ½ O₂(g) ⇌ SO₃(g), with $K = 20$` },
    { title: 'What you need', body: 'K for 2 SO₃(g) ⇌ 2 SO₂(g) + O₂(g)' },
    { title: 'Reverse it', body: R`SO₃ ⇌ SO₂ + ½ O₂ has $K = 1/20 = 0.050$.` },
    { title: 'Double the coefficients', body: R`$K = (0.050)^2 = 0.0025$` },
  ],
  answer: R`$K = 2.5\times10^{-3}$`,
})}

${steps({
  title: 'Add two reactions: silver chloride in ammonia',
  steps: [
    { title: 'Reaction 1', body: R`AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), with $K_1 = 1.8\times10^{-10}$` },
    { title: 'Reaction 2', body: R`Ag⁺(aq) + 2 NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq), with $K_2 = 1.7\times10^{7}$` },
    { title: 'Add them', body: 'Ag⁺ cancels: AgCl(s) + 2 NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq) + Cl⁻(aq)' },
    { title: 'Multiply the constants', body: R`$K = (1.8\times10^{-10})(1.7\times10^{7}) = 3.1\times10^{-3}$` },
  ],
  answer: 'K is 0.0031, millions of times bigger than K for reaction 1. Ammonia helps silver chloride to dissolve.',
})}`,
      blocks: [
        cards(
          ['Reverse the reaction', 'Take 1/K'],
          ['Double every coefficient', 'Square K'],
          ['Cut every coefficient in half', 'Take the square root of K'],
          ['Add two reactions', 'Multiply their K values'],
          ['K is much bigger than 1', 'Mostly products at equilibrium'],
          ['K is much smaller than 1', 'Mostly reactants at equilibrium'],
        ),
      ],
      precheck: ask('A reaction has K = 4.0 × 10¹². What do you know?',
        ['At equilibrium, there are almost only products', 'The top of the expression is far bigger than the bottom.'],
        ['The reaction is very fast', 'K says nothing about the rate.'],
        ['At equilibrium, there are almost only reactants', 'This would need a very small K.'],
        ['The reaction can’t go backward', 'Every equilibrium has a reverse reaction. Here very little product goes back.']),
      checkpoints: [
        ask('N₂ + 3 H₂ ⇌ 2 NH₃ has K = 0.50. What is K for 4 NH₃ ⇌ 2 N₂ + 6 H₂ at the same temperature?',
          ['4.0', 'Reversed: 1 ÷ 0.50 = 2.0. Doubled: 2.0² = 4.0.'],
          ['0.25', 'This doubles the equation but doesn’t reverse it.'],
          ['1.0', 'This multiplies K by 2. Doubling the coefficients squares K.'],
          ['2.0', 'This reverses the equation but doesn’t double it.']),
        ask('A ⇌ B has K = 3.0, and B ⇌ 2 C has K = 0.20. What is K for A ⇌ 2 C?',
          ['0.60', 'Adding reactions multiplies their constants: 3.0 × 0.20.'],
          ['3.2', 'Constants are multiplied, not added.'],
          ['15', 'This is 3.0 ÷ 0.20. You would divide if the second reaction were reversed.'],
          ['0.067', 'This is 0.20 ÷ 3.0.']),
      ],
      revisit:
        'Big K: mostly products. Small K: mostly reactants. K is not about speed. Reverse the equation and invert K. Multiply the coefficients and raise K to that power. Add equations and multiply their K values.',
    },
    {
      id: '7.7',
      ced: '7.7.A',
      title: 'Calculating Equilibrium Concentrations',
      minutes: 11,
      summary:
        'First compare Q with K to see which way the reaction goes. Then write the equilibrium amounts with x, put them into K and solve. If K is very small, you can often leave out the x that you subtract.',
      body: R`### Q tells you the direction

| Compare | Net change |
|---|---|
| $Q < K$ | To the **right**: more products |
| $Q > K$ | To the **left**: more reactants |
| $Q = K$ | None: already at equilibrium |

Think of Q as a number that always moves **toward K**.

### Solve with x
For H₂(g) + I₂(g) ⇌ 2 HI(g), $K_c = 64$. Start with 0.50 M of H₂ and 0.50 M of I₂.

| | H₂ | I₂ | 2 HI |
|---|---|---|---|
| **I** | 0.50 | 0.50 | 0 |
| **C** | $-x$ | $-x$ | $+2x$ |
| **E** | $0.50 - x$ | $0.50 - x$ | $2x$ |

${steps({
  title: 'Solve for x when both sides are perfect squares',
  steps: [
    { title: 'Put the E row into K', body: R`$\frac{(2x)^2}{(0.50 - x)^2} = 64$` },
    { title: 'Take the square root', body: R`$\frac{2x}{0.50 - x} = 8$` },
    { title: 'Solve', body: R`$2x = 4.0 - 8x$, so $x = 0.40$.` },
    { title: 'Find the concentrations', body: '[H₂] = [I₂] = 0.10 M and [HI] = 0.80 M' },
    { title: 'Check', body: R`$\frac{(0.80)^2}{(0.10)^2} = 64$. It fits.` },
  ],
  answer: '[H₂] = [I₂] = 0.10 M, [HI] = 0.80 M',
})}

### When K is very small
Then hardly anything reacts, and x is tiny next to the starting amount.

${steps({
  title: 'COCl₂(g) ⇌ CO(g) + Cl₂(g) with a very small K',
  steps: [
    { title: 'Set it up', body: R`$K_c = 2.2\times10^{-10}$, and the start is 0.100 M COCl₂: $\frac{x^2}{0.100 - x} = 2.2\times10^{-10}$` },
    { title: 'Leave out the small x', body: R`$0.100 - x \approx 0.100$, so $x^2 = 2.2\times10^{-11}$.` },
    { title: 'Solve', body: R`$x = 4.7\times10^{-6}$` },
    { title: 'Check the shortcut', body: R`$4.7\times10^{-6}$ is far less than 5% of 0.100, so it was safe.` },
  ],
  answer: R`[CO] = [Cl₂] = $4.7\times10^{-6}$ M, and [COCl₂] stays at 0.100 M.`,
})}

You may leave out an x only where it is **added or subtracted**. Never drop the x that stands alone.`,
      precheck: ask('A mixture has Q = 12, and K = 3. What happens?',
        ['Products turn into reactants until Q = 3', 'Q is too big, so the top of the expression has to shrink.'],
        ['Reactants turn into products until Q = 3', 'This would make Q even bigger.'],
        ['K rises until it is 12', 'K changes only with the temperature.'],
        ['Nothing, because the mixture is at equilibrium', 'At equilibrium, Q equals K.']),
      checkpoints: [
        ask('For N₂ + 3 H₂ ⇌ 2 NH₃, Kc = 0.50. A flask holds 0.40 M N₂, 0.50 M H₂ and 0.30 M NH₃. Which way does the reaction go?',
          ['To the left, because Q = 1.8', '0.30² ÷ (0.40 × 0.50³) = 1.8, which is bigger than K.'],
          ['To the right, because Q = 1.8', 'Q is bigger than K, so it has to fall.'],
          ['To the right, because Q = 0.45', 'This is 0.30² ÷ (0.40 × 0.50). H₂ has to be cubed.'],
          ['To the left, because there is less NH₃ than H₂', 'You can’t tell from the amounts alone. Compare Q with K.']),
        ask('For A(g) ⇌ B(g), K = 4.0. A flask starts with 1.0 M A and no B. What is [B] at equilibrium?',
          ['0.80 M', 'x ÷ (1.0 − x) = 4.0 gives x = 0.80.'],
          ['4.0 M', 'There is only 1.0 M to begin with.'],
          ['0.20 M', 'This is what is left of A.'],
          ['0.25 M', 'This is 1 ÷ 4.0. Set up x ÷ (1.0 − x) = 4.0 instead.']),
      ],
      revisit:
        'Q moves toward K. If Q is smaller, the reaction makes products. If Q is bigger, it makes reactants. Write the E row with x, put it into K and solve. For a very small K, leave out the x that is subtracted, and check that it is under 5%. Put the answer back into K at the end.',
    },
    {
      id: '7.8',
      ced: '7.8.A',
      title: 'Particle Pictures of Equilibrium',
      minutes: 7,
      summary:
        'Exam questions often show a box with particles. Count each kind, turn the counts into concentrations and compare Q with K. At equilibrium, the counts stay the same, although particles keep changing.',
      body: R`### From a picture to K
1. **Count** each kind of particle.
2. Turn the counts into **concentrations** if the question gives a scale.
3. Put them into the expression.

${steps({
  title: 'A(g) ⇌ 2 B(g): 4 A and 4 B in the box',
  steps: [
    { title: 'Use the scale', body: 'Each particle stands for 0.10 mol, and the box holds 1.0 L. So [A] = 0.40 M and [B] = 0.40 M.' },
    { title: 'Put the values into K', body: R`$K_c = \frac{(0.40)^2}{0.40} = 0.40$` },
    { title: 'See what counting alone gives', body: R`$\frac{4^2}{4} = 4$. This isn't K, because the two sides have different numbers of particles.` },
  ],
  answer: R`$K_c = 0.40$. Use the scale unless both sides of the equation have the same number of particles.`,
})}

### Which box is at equilibrium?
Work out Q for every box. The one with $Q = K$ is at equilibrium. If you see several boxes over time, equilibrium starts with the first box after which the counts **stop changing**.

### Draw it yourself
- **Count atoms.** The number of each kind of atom must be the same before and after.
- **Follow the coefficients.** In A ⇌ 2 B, one A disappears for every two B.
- **Show both.** At equilibrium, draw some reactants and some products.

In the simulation, choose K = 3, start with different amounts of B, and see that you always end with 10 A and 30 B.`,
      blocks: [sim('equilibrium-lab')],
      precheck: ask('A box shows a reaction at equilibrium. What does the next picture, a minute later, show?',
        ['The same number of each kind of particle', 'The rates are equal, so the counts stay the same.'],
        ['Only products', 'At equilibrium, both sides are present.'],
        ['The same particles, and none has reacted', 'Particles keep reacting in both directions.'],
        ['Equal numbers of reactants and products', 'The numbers are constant, but not always equal.']),
      checkpoints: [
        ask('A + B ⇌ C + D has K = 4. Which box is at equilibrium?',
          ['2 A, 2 B, 4 C, 4 D', '(4 × 4) ÷ (2 × 2) = 4.'],
          ['4 A, 4 B, 4 C, 4 D', 'Q = 1, so more products will form.'],
          ['1 A, 1 B, 4 C, 4 D', 'Q = 16, so it is too big.'],
          ['4 A, 4 B, 2 C, 2 D', 'Q = 0.25. This would be K for the reverse reaction.']),
        ask('X₂ ⇌ 2 X starts with 6 X₂ and no X. Which box is possible later on?',
          ['4 X₂ and 4 X', 'Two X₂ broke up into four X. That makes 12 atoms, as before.'],
          ['4 X₂ and 2 X', 'This has only 10 atoms. Two are missing.'],
          ['3 X₂ and 3 X', 'Each X₂ gives two X, so there would be 6.'],
          ['6 X₂ and 6 X', 'New atoms can’t appear.']),
      ],
      revisit:
        'Count, use the scale, put the values into the expression. At equilibrium, the counts stay the same from picture to picture. Atoms never appear or vanish, and changes follow the coefficients. Counting particles alone gives K only if both sides have the same number of them.',
    },
    {
      id: '7.9',
      ced: '7.9.A',
      title: 'Le Châtelier’s Principle',
      minutes: 9,
      summary:
        'If you disturb an equilibrium, it shifts in the direction that partly undoes the change. You can see it as a new color, a new pH or a new temperature.',
      body: R`### The changes and the shifts

| Change | Shift |
|---|---|
| Add a reactant | Right |
| Add a product | Left |
| Remove a product | Right |
| Smaller volume (gases) | To the side with **fewer** moles of gas |
| Bigger volume (gases) | To the side with **more** moles of gas |
| Add water to a solution | To the side with **more** dissolved particles |
| Heat an endothermic reaction | Right |
| Heat an exothermic reaction | Left |

**Tip for temperature:** write heat into the equation. In an exothermic reaction, heat is a product. Then adding heat works like adding a product.

### Changes that do nothing
- A **catalyst**. You reach equilibrium sooner, but it is the same equilibrium.
- More of a **solid** or a pure liquid, as long as some is already there.
- An **inert gas** at constant volume. The partial pressures of the reacting gases stay the same.
- A new volume when both sides have the **same** number of moles of gas.

### See it in the lab
A cobalt solution contains this equilibrium. The forward reaction is **endothermic**.

Co(H₂O)₆²⁺ (pink) + 4 Cl⁻ ⇌ CoCl₄²⁻ (blue) + 6 H₂O

- Heat it, and it turns **blue**.
- Put it in ice, and it turns **pink**.
- Add water, and it turns **pink**.
- Add AgNO₃: AgCl precipitates and takes Cl⁻ away. It turns **pink**.

### Why do paramedics give pure oxygen?
Carbon monoxide takes the place of oxygen on hemoglobin (Hb):

HbO₂ + CO ⇌ HbCO + O₂

More O₂ shifts this to the **left**. Oxygen gets its place back, and the CO leaves.`,
      blocks: [sim('le-chatelier-lab', 'thiocyanate')],
      precheck: ask('N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) is at equilibrium. You make the container smaller. What happens?',
        ['It shifts to the right, to fewer moles of gas', 'Four moles of gas become two, so the pressure goes partly back down.'],
        ['It shifts to the left, to more moles of gas', 'This happens when the volume gets bigger.'],
        ['Nothing, because K doesn’t change', 'K stays the same, but the concentrations have changed, so Q isn’t K anymore.'],
        ['It shifts to the right because K gets bigger', 'The direction is right, but only a change in temperature changes K.']),
      checkpoints: [
        ask('CaCO₃(s) ⇌ CaO(s) + CO₂(g) is at equilibrium in a closed container. Which change makes more CO₂?',
          ['Heating it, because the reaction is endothermic', 'Heat acts like a reactant here, so the reaction shifts to the right.'],
          ['Adding more CaCO₃(s)', 'More solid doesn’t change any concentration.'],
          ['Adding a catalyst', 'A catalyst doesn’t move the equilibrium.'],
          ['Making the container smaller', 'This pushes the reaction to the side without gas, the left.']),
        ask('A pink cobalt solution turns blue when it is heated: pink + 4 Cl⁻ ⇌ blue + 6 H₂O. What does this show?',
          ['The forward reaction absorbs heat', 'Adding heat shifted it to the right, so heat is on the left side.'],
          ['The forward reaction releases heat', 'Then heating would shift it to the left, toward pink.'],
          ['Heat is a catalyst', 'A catalyst wouldn’t change the color at equilibrium.'],
          ['The water boiled away', 'The color goes back to pink when the solution cools.']),
      ],
      revisit:
        'The system partly undoes the change. More of one side: it shifts to the other. Smaller volume: fewer moles of gas. Heat: treat it as a reactant or a product. A catalyst, more solid, and an inert gas at constant volume do nothing.',
    },
    {
      id: '7.10',
      ced: '7.10.A',
      title: 'Explaining Shifts with Q and K',
      minutes: 9,
      summary:
        'Scorers want a reason, not only a direction. Say what the change does to Q or to K, compare the two, and then name the shift. Only temperature changes K.',
      body: R`### Two kinds of change

| Change | What moves? |
|---|---|
| Concentration, pressure, volume, dilution | **Q** changes. K stays the same. |
| Temperature | **K** changes. Q is the same at first. |

After either change, $Q \neq K$. The reaction then runs until they are equal again.

### Temperature and K
- **Endothermic**: a higher temperature makes K **bigger**.
- **Exothermic**: a higher temperature makes K **smaller**.

### Prove a shift with numbers

${steps({
  title: 'Double the volume of N₂O₄(g) ⇌ 2 NO₂(g)',
  steps: [
    { title: 'Before', body: R`[N₂O₄] = 0.090 M and [NO₂] = 0.180 M: $K_c = \frac{(0.180)^2}{0.090} = 0.36$` },
    { title: 'Right after', body: 'Both concentrations are cut in half: 0.045 M and 0.090 M.' },
    { title: 'Find Q', body: R`$Q_c = \frac{(0.090)^2}{0.045} = 0.18$` },
    { title: 'Compare', body: R`$Q < K$, so the reaction makes products.` },
  ],
  answer: 'It shifts to the right, the side with more moles of gas. Q shows why.',
})}

### Write the full reason
**Weak:** “It shifts right to relieve the stress.”

**Strong:** “Adding N₂ makes the denominator of Q bigger, so Q is less than K. The forward reaction is then faster than the reverse reaction until Q equals K again.”

### After the shift
The change is undone only **partly**. If you add N₂, some of it reacts, but the new [N₂] is still higher than before.

Predict each change in the simulation, and read the values of Q and K.`,
      blocks: [
        sim('le-chatelier-lab', 'ammonia'),
        sort('What changes first?', ['Q', 'K', 'Neither'],
          ['Add a reactant that is dissolved', 'Q', 'The bottom of the expression gets bigger.'],
          ['Raise the temperature', 'K', 'Temperature is the only thing that changes K.'],
          ['Add a catalyst', 'Neither', 'Both rates go up by the same factor.'],
          ['Halve the volume when there are more moles of gas on the left', 'Q', 'All concentrations double, but the exponents are different on the two sides.'],
          ['Cool the mixture in ice', 'K', 'A lower temperature also changes K.'],
          ['Add argon at constant volume', 'Neither', 'No reacting gas changes its concentration.'],
          ['Let a gas product escape', 'Q', 'The top of the expression gets smaller.']),
      ],
      precheck: ask('Which change gives a new value of K?',
        ['Heating the mixture', 'K depends on the temperature and on nothing else.'],
        ['Adding more reactant', 'This changes Q. The reaction then goes back to the same K.'],
        ['Halving the volume', 'This changes Q.'],
        ['Adding a catalyst', 'This changes neither Q nor K.']),
      checkpoints: [
        ask('For an exothermic reaction, the temperature goes up. Which explanation is best?',
          ['K gets smaller, so Q is now bigger than K and products turn into reactants', 'It names the change in K, compares it with Q and gives the direction.'],
          ['Q gets smaller, so reactants turn into products', 'A new temperature changes K, not Q.'],
          ['K gets bigger, so products form', 'This fits an endothermic reaction.'],
          ['The reaction goes faster, so more products form', 'Both directions go faster. Speed doesn’t decide the shift.']),
        ask('Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ is at equilibrium. You add Fe³⁺ and wait. How does the new equilibrium compare with the old one?',
          ['More FeSCN²⁺, less SCN⁻ and more Fe³⁺', 'Some of the added Fe³⁺ reacts, but not all of it.'],
          ['More FeSCN²⁺, less SCN⁻ and the same Fe³⁺', 'The shift undoes the change only partly.'],
          ['More of all three', 'SCN⁻ is used up to make FeSCN²⁺.'],
          ['The same amounts, because K is the same', 'K is the same, but many mixtures fit one K.']),
      ],
      revisit:
        'Concentration, volume and pressure change Q. Temperature changes K. Heat makes K bigger for an endothermic reaction and smaller for an exothermic one. A full answer says what happens to Q or K, compares them and names the direction. The change is undone only partly.',
    },
    {
      id: '7.11',
      ced: '7.11.A',
      title: 'Solubility and Ksp',
      minutes: 10,
      summary:
        'Dissolving a salt is an equilibrium too. Its constant is Ksp, the product of the ion concentrations. From Ksp you can find how much dissolves, and you can tell if a solid will form when you mix two solutions.',
      body: R`### The expression
The solid is left out, so only the ions are there.

| Salt | Expression |
|---|---|
| AgCl(s) ⇌ Ag⁺ + Cl⁻ | $K_{sp} = [\text{Ag}^+][\text{Cl}^-]$ |
| PbI₂(s) ⇌ Pb²⁺ + 2 I⁻ | $K_{sp} = [\text{Pb}^{2+}][\text{I}^-]^2$ |

The **molar solubility** $s$ is the number of moles of salt that dissolve in one liter.

### From Ksp to solubility

${steps({
  title: 'How much PbI₂ dissolves in pure water?',
  steps: [
    { title: 'Write the ions with s', body: R`$[\text{Pb}^{2+}] = s$ and $[\text{I}^-] = 2s$` },
    { title: 'Put them into Ksp', body: R`$7.1\times10^{-9} = s(2s)^2 = 4s^3$` },
    { title: 'Solve', body: R`$s^3 = 1.8\times10^{-9}$, so $s = 1.2\times10^{-3}$ M.` },
  ],
  answer: R`$s = 1.2\times10^{-3}$ M`,
})}

For a salt with two ions like AgCl, $K_{sp} = s^2$. Going the other way, from solubility to $K_{sp}$, uses the same expressions: find the ion concentrations, then multiply.

### Comparing salts
You can compare $K_{sp}$ values directly only if the salts give the **same number of ions**.

| Salt | Ksp | Solubility |
|---|---|---|
| AgCl | $1.8\times10^{-10}$ | $1.3\times10^{-5}$ M |
| Ag₂CrO₄ | $1.1\times10^{-12}$ | $6.5\times10^{-5}$ M |

Silver chromate has the smaller $K_{sp}$, but **more** of it dissolves. Salts that the solubility rules call soluble have $K_{sp}$ values above 1.

### Will a solid form?
Mix two solutions and work out Q with the ion concentrations **after mixing**.

- $Q > K_{sp}$: a solid forms.
- $Q < K_{sp}$: everything stays dissolved.
- $Q = K_{sp}$: the solution is just saturated.

${steps({
  title: '50.0 mL of 0.0020 M Ca(NO₃)₂ and 50.0 mL of 0.0020 M NaF',
  steps: [
    { title: 'Dilute', body: R`The volume doubles, so $[\text{Ca}^{2+}] = [\text{F}^-] = 0.0010$ M.` },
    { title: 'Find Q', body: R`$Q = [\text{Ca}^{2+}][\text{F}^-]^2 = (0.0010)(0.0010)^2 = 1.0\times10^{-9}$` },
    { title: 'Compare', body: R`For CaF₂, $K_{sp} = 3.5\times10^{-11}$. Q is bigger.` },
  ],
  answer: 'CaF₂ precipitates.',
})}`,
      blocks: [sim('ksp-lab', 'mix')],
      precheck: ask('What is the Ksp expression for Ag₂CrO₄(s) ⇌ 2 Ag⁺ + CrO₄²⁻?',
        ['Ksp = [Ag⁺]²[CrO₄²⁻]', 'The coefficient 2 becomes an exponent, and the solid is left out.'],
        ['Ksp = [Ag⁺][CrO₄²⁻]', 'The exponent of Ag⁺ is missing.'],
        ['Ksp = [Ag⁺]²[CrO₄²⁻] / [Ag₂CrO₄]', 'A solid doesn’t belong in the expression.'],
        ['Ksp = 2[Ag⁺][CrO₄²⁻]', 'The 2 is an exponent, not a factor.']),
      checkpoints: [
        ask('The molar solubility of a salt MX₂ is 1.0 × 10⁻³ M. What is its Ksp?',
          ['4.0 × 10⁻⁹', '[M] = 1.0 × 10⁻³ and [X] = 2.0 × 10⁻³, so Ksp = (1.0 × 10⁻³)(2.0 × 10⁻³)².'],
          ['1.0 × 10⁻⁶', 'This is s², which fits a salt with two ions.'],
          ['1.0 × 10⁻⁹', 'This is s³. [X] is 2s, so you get 4s³.'],
          ['2.0 × 10⁻⁹', 'The 2 has to be squared together with s.']),
        ask('You mix equal volumes of 2.0 × 10⁻⁴ M AgNO₃ and 2.0 × 10⁻⁶ M NaCl. Ksp of AgCl is 1.8 × 10⁻¹⁰. What happens?',
          ['No solid forms, because Q = 1.0 × 10⁻¹⁰', 'Each concentration is cut in half: (1.0 × 10⁻⁴)(1.0 × 10⁻⁶). This is less than Ksp.'],
          ['AgCl forms, because Q = 4.0 × 10⁻¹⁰', 'This forgets that mixing dilutes both solutions.'],
          ['AgCl forms, because all silver salts are insoluble', 'A little always dissolves. Compare Q with Ksp.'],
          ['No solid forms, because NaCl is soluble', 'The possible solid is AgCl, not NaCl.']),
      ],
      revisit:
        'Ksp is the product of the ion concentrations, with coefficients as exponents. Write each ion with s: two iodide ions means 2s, and then the square. Compare Ksp values only for salts with the same number of ions. When you mix, dilute first, then compare Q with Ksp.',
    },
    {
      id: '7.12',
      ced: '7.12.A',
      title: 'The Common-Ion Effect',
      minutes: 7,
      summary:
        'A salt dissolves less well in a solution that already contains one of its ions. Le Châtelier explains the direction, and Ksp gives the number. Ksp itself stays the same.',
      body: R`### Why less dissolves
AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)

Put AgCl into salt water. The Cl⁻ from the NaCl is a product of this reaction, so the equilibrium lies further to the **left**. Less AgCl dissolves.

### Calculate it

${steps({
  title: 'Solubility of AgCl in 0.10 M NaCl',
  steps: [
    { title: 'Write the ions', body: R`$[\text{Ag}^+] = s$ and $[\text{Cl}^-] = 0.10 + s$` },
    { title: 'Leave out the small s', body: R`$s$ is tiny, so $[\text{Cl}^-] \approx 0.10$ M.` },
    { title: 'Solve', body: R`$1.8\times10^{-10} = s(0.10)$, so $s = 1.8\times10^{-9}$ M.` },
    { title: 'Compare with pure water', body: R`There, $s = 1.3\times10^{-5}$ M. The common ion makes the solubility more than $7{,}000$ times smaller.` },
  ],
  answer: R`$s = 1.8\times10^{-9}$ M`,
})}

### If the coefficients aren't 1
For PbI₂ in 0.10 M KI, the iodide comes almost only from the KI:

$$7.1\times10^{-9} = s(0.10)^2$$

So $s = 7.1\times10^{-7}$ M. Don't double the 0.10: it is the real concentration of I⁻.

### What doesn't change
- **Ksp.** It depends only on the temperature.
- The solubility, if the added salt has **no** ion in common. (Exam questions ignore small effects of other ions.)

### In the lab
Do you want to lose as little of a precipitate as possible while you wash it? Use a solution with a common ion instead of pure water.`,
      blocks: [sim('ksp-lab', 'common')],
      precheck: ask('In which liquid does the least AgCl dissolve?',
        ['0.10 M CaCl₂', 'It holds 0.20 M Cl⁻, the most of the common ion.'],
        ['0.10 M NaCl', 'It holds 0.10 M Cl⁻. The CaCl₂ solution has twice as much.'],
        ['0.10 M NaNO₃', 'It has no common ion.'],
        ['Pure water', 'Here the most dissolves.']),
      checkpoints: [
        ask('CaF₂ has Ksp = 3.5 × 10⁻¹¹. What is its molar solubility in 0.10 M NaF?',
          ['3.5 × 10⁻⁹ M', 'Ksp = s(0.10)², so s = 3.5 × 10⁻¹¹ ÷ 0.010.'],
          ['3.5 × 10⁻¹⁰ M', 'This divides by 0.10 only once. [F⁻] is squared.'],
          ['2.1 × 10⁻⁴ M', 'This is the solubility in pure water.'],
          ['8.8 × 10⁻¹⁰ M', 'This uses 0.20 M for F⁻. The NaF solution holds 0.10 M.']),
        ask('A student adds solid NaCl to a saturated solution of AgCl. What happens to Ksp and to [Ag⁺]?',
          ['Ksp stays the same and [Ag⁺] falls', 'More Cl⁻ makes AgCl precipitate until the product is Ksp again.'],
          ['Ksp falls and [Ag⁺] falls', 'Ksp changes only with the temperature.'],
          ['Ksp stays the same and [Ag⁺] rises', 'The reaction shifts to the left, so Ag⁺ is used up.'],
          ['Ksp rises and [Ag⁺] stays the same', 'Q rises for a moment, but not Ksp.']),
      ],
      revisit:
        'A common ion pushes the dissolving reaction to the left, so less salt dissolves. Put the concentration of the common ion into Ksp and solve for s. Leave out the small s that is added. Ksp stays the same. Only a new temperature changes it.',
    },
  ],
};

export default pack;
