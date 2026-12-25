/**
 * AP Physics C: Electricity and Magnetism Unit 9: Electric Potential — study pack.
 *
 * Written against the AP Physics C: E&M CED (effective Fall 2024, topics
 * 9.1–9.3). Topic 9.2 is long, so it is three sections. Follows the boundary
 * statement: calculus for potential only for a long wire or cylinder, a ring on
 * its axis, a semicircular arc at its center, and a finite line on its axis or
 * perpendicular bisector. Constants from the equation sheet: k = 9.0 × 10⁹.
 *
 * The textbook map lists PHYS 12 and CIRC 01 as partial matches. Both are
 * algebra level, so only the two-charge simulation comes from them.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
// The right choice comes first; the app shuffles.
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-physics-c-electricity-and-magnetism/unit-9',
  subject: 'AP Physics C: Electricity and Magnetism',
  unit: 'Unit 9: Electric Potential',
  examWeight: '10–20% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The two-charge simulation is adapted from its Coulomb’s Law MicroSim.',
    },
  ],
  intro:
    'Unit 8 described charges with forces and fields, which are vectors. This unit describes the same charges with energy and potential, which are ' +
    'scalars. That makes many problems shorter. You will add up potentials with integrals, move between V and E with calculus, and use energy ' +
    'conservation to find speeds.',
  sections: [
    {
      id: '9.1',
      ced: '9.1.A',
      title: 'Electric Potential Energy',
      minutes: 6,
      summary:
        'Two point charges store energy U = kq₁q₂/r, with zero at infinite distance. It equals the work an outside force does to bring them ' +
        'together from far away. Like charges have positive energy and opposite charges negative. For a system, add the energy of every pair.',
      body: String.raw`### Two point charges
The **electric potential energy** of two point charges is the work an external force does to bring them to their positions from infinitely far away, without giving them any kinetic energy.

$$U_E = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r} = k\frac{q_1q_2}{r}$$

- **Keep the signs.** Like charges give $U > 0$. Opposite charges give $U < 0$.
- $U = 0$ when the charges are infinitely far apart.
- It depends on $1/r$, not $1/r^2$.
- Energy belongs to the **system** of both charges, not to one of them.

### Where it comes from
The external force must cancel the electric force, so it pushes inward while $r$ shrinks from infinity:

$$W = -\int_\infty^r \frac{kq_1q_2}{r'^2}\,dr' = \frac{kq_1q_2}{r}$$

Going the other way, the electric force is $F = -dU/dr$. It always points toward lower potential energy.

### More than two charges
Add the energy of **every pair once**. Three charges have 3 pairs and four charges have 6.

$$U = k\left(\frac{q_1q_2}{r_{12}} + \frac{q_1q_3}{r_{13}} + \frac{q_2q_3}{r_{23}}\right)$$

${steps({
  title: 'Charges of +2.0, +3.0 and −4.0 μC sit at the corners of a triangle with 0.30 m sides. Find U.',
  steps: [
    { title: 'List the pairs', body: 'There are three pairs, all with $r = 0.30$ m.' },
    { title: 'Add the products, with signs', body: '$(2)(3) + (2)(-4) + (3)(-4) = 6 - 8 - 12 = -14$, in units of $10^{-12}\\ \\text{C}^2$.' },
    { title: 'Multiply by k and divide by r', body: '$U = \\frac{(9.0\\times10^9)(-14\\times10^{-12})}{0.30} = -0.42\\text{ J}$' },
    { title: 'Read the sign', body: 'Negative energy means you must do 0.42 J of work to pull the three charges far apart.' },
  ],
  answer: '−0.42 J',
})}`,
      blocks: [
        sim('coulomb-lab', { preset: 'energy' }),
        sort('Does the potential energy go up or down?', ['Increases', 'Decreases'],
          ['Two protons are pushed closer together', 0, 'The energy is positive and grows as r shrinks.'],
          ['An electron and a proton are pulled apart', 0, 'The energy is negative and rises toward zero.'],
          ['Two electrons fly apart after release', 1, 'Their positive energy turns into kinetic energy.'],
          ['An electron moves closer to a proton', 1, 'The energy becomes more negative.'],
          ['A free charge moves the way the electric force pushes it', 1, 'A force always points toward lower potential energy.']),
      ],
      precheck: ask('Two charges have potential energy U when they are r apart. What is it when they are 2r apart?',
        ['U/2', 'Potential energy goes as 1/r.'],
        ['U/4', 'That is how the force changes, because force goes as 1/r².'],
        ['2U', 'The size of the energy gets smaller with distance.'],
        ['4U', 'The size of the energy gets smaller with distance, and it isn’t squared.']),
      checkpoints: [
        ask('Four identical charges +q sit at the corners of a square. How many terms are in the sum for the total potential energy?',
          ['6', 'Each pair counts once: 4 sides and 2 diagonals.'],
          ['4', 'That counts only the sides. The two diagonal pairs count too.'],
          ['12', 'That counts every pair twice.'],
          ['3', 'That is the number of pairs that include one chosen charge.']),
        ask('The potential energy of a system is U(r) = A/r², where A is positive. What is the force between the two objects?',
          ['2A/r³, pushing them apart', 'F = −dU/dr = 2A/r³. It is positive, so it points toward larger r.'],
          ['2A/r³, pulling them together', 'The energy drops as r grows, so the force points outward.'],
          ['A/r³, pushing them apart', 'The derivative of r⁻² is −2r⁻³, so there is a factor of 2.'],
          ['A/r, pulling them together', 'That integrates instead of taking the derivative.']),
      ],
      revisit: 'Write kq₁q₂/r with signs for each pair, and add the pairs. Force is the negative derivative of energy.',
    },
    {
      id: '9.2a',
      ced: '9.2.A',
      title: 'Potential of Point Charges',
      minutes: 6,
      summary:
        'Potential is potential energy per unit charge, measured in volts. A point charge makes V = kq/r. For several charges, add the potentials as ' +
        'signed numbers with no components. Potential difference is the change in energy per charge between two points.',
      body: String.raw`### Energy per charge
**Electric potential** $V$ is the electric potential energy per unit charge at a point in space. It is a **scalar**, measured in volts: 1 V = 1 J/C.

$$V = \frac{U_E}{q} \qquad \Delta V = \frac{\Delta U_E}{q}$$

The source charges make $V$. A charge doesn’t have to be at the point for it to have a potential.

### Point charges

$$V = k\sum_i \frac{q_i}{r_i}$$

Use the sign of each charge and its distance to the point. **There are no components to find.**

| | Field $\vec E$ | Potential $V$ |
|---|---|---|
| Type | vector | scalar |
| Point charge | $kq/r^2$ | $kq/r$ |
| Units | N/C or V/m | V |

${steps({
  title: 'Charges of +2.0, +2.0, −1.0 and −1.0 nC are at the corners of a square with 0.20 m sides. Find V at the center.',
  steps: [
    { title: 'Find the distance', body: 'Each corner is half a diagonal away: $r = \\frac{0.20\\sqrt2}{2} = 0.141$ m.' },
    { title: 'Add the charges', body: 'The distances are equal, so $\\sum q = 2 + 2 - 1 - 1 = +2.0$ nC.' },
    { title: 'Find V', body: '$V = \\frac{(9.0\\times10^9)(2.0\\times10^{-9})}{0.141} = 130\\text{ V}$' },
    { title: 'Notice what didn’t matter', body: 'It makes no difference which corner each charge is on. The field would depend on that.' },
  ],
  answer: 'About 130 V',
})}

### Potential difference
Only **differences** in potential can be measured, so you may choose where $V = 0$. For point charges it is usually at infinity.

A **battery** also creates a potential difference. Chemical processes inside it separate positive and negative charge.`,
      precheck: ask('At a point, the potential is +50 V. How much potential energy does a −2 μC charge have there?',
        ['−100 μJ', 'U = qV = (−2 μC)(50 V).'],
        ['+100 μJ', 'The charge is negative, so the energy is negative.'],
        ['−25 μJ', 'Multiply the charge by the potential. Don’t divide.'],
        ['+50 μJ', 'Potential is energy per coulomb, so you must multiply by the charge.']),
      checkpoints: [
        ask('Charges of +Q and −Q are a distance d apart. What are V and E at the midpoint?',
          ['V is zero, and E is not zero', 'The potentials cancel as numbers. Both fields point toward −Q, so they add.'],
          ['V is not zero, and E is zero', 'That is the result for two equal charges with the same sign.'],
          ['Both are zero', 'The two fields point the same way, so they can’t cancel.'],
          ['Neither is zero', 'kQ/(d/2) and −kQ/(d/2) add to zero.']),
        ask('A +q charge is at x = 0 and a −3q charge is at x = 4 m. Where between them is V = 0?',
          ['x = 1 m', 'Set q/x = 3q/(4 − x). Then 4 − x = 3x, so x = 1 m.'],
          ['x = 2 m', 'The charges have different sizes, so it isn’t the midpoint.'],
          ['x = 3 m', 'That is closer to the larger charge, where its potential wins.'],
          ['x = 1.5 m', 'At 1.5 m the terms are q/1.5 and 3q/2.5, which are not equal.']),
      ],
      revisit: 'Potential is a signed number. Add kq/r for each charge, with no directions.',
    },
    {
      id: '9.2b',
      ced: '9.2.A',
      title: 'Potential by Integration',
      minutes: 9,
      summary:
        'For a charged object, split it into small charges dq, write V = k∫dq/r, and use the charge density to integrate. The ring and the arc need no ' +
        'real integral because r is constant. The rod gives a logarithm. For a long wire, integrate the field to get a potential difference.',
      body: String.raw`### The setup
Treat the object as many small charges $dq$. Each one adds $k\,dq/r$.

$$V = k\int \frac{dq}{r}$$

1. Draw a piece $dq$ and mark its distance $r$ to the point.
2. Write $dq$ with the charge density, such as $dq = \lambda\,dx$ or $dq = \lambda R\,d\theta$.
3. Write $r$ with the same variable.
4. Set the limits from one end of the object to the other, and integrate.

You never need components, so this is often easier than integrating for the field.

### Ring, on its axis
Every piece is $\sqrt{x^2 + R^2}$ from the point, so $r$ comes out of the integral.

$$V = \frac{k}{\sqrt{x^2+R^2}}\int dq = \frac{kQ}{\sqrt{x^2+R^2}}$$

### Semicircle or arc, at its center
Every piece is $R$ away, so $V = kQ/R$ for an arc of **any** angle.

${steps({
  title: 'A rod of length L and charge Q lies on the x-axis. Find V at a distance d past its end.',
  steps: [
    { title: 'Choose a variable', body: 'Let $r$ be the distance from the point to a piece of the rod. Then $dq = \\lambda\\,dr$, with $\\lambda = Q/L$.' },
    { title: 'Set the limits', body: 'The near end is at $r = d$. The far end is at $r = d + L$.' },
    { title: 'Integrate', body: '$V = k\\lambda\\int_d^{d+L}\\frac{dr}{r} = \\frac{kQ}{L}\\ln\\frac{d+L}{d}$' },
    { title: 'Check a limit', body: 'When $d$ is much larger than $L$, $\\ln(1 + L/d) \\approx L/d$, so $V \\approx kQ/d$. From far away the rod looks like a point charge.' },
  ],
  answer: 'V = (kQ/L) ln[(d + L)/d]',
})}

### Rod, beside its middle
Here $r = \sqrt{y^2 + d^2}$, and $y$ runs from $-L/2$ to $L/2$.

$$V = k\lambda\int_{-L/2}^{L/2}\frac{dy}{\sqrt{y^2+d^2}}$$

The exam cares most about this setup: the right $dq$, the right $r$ and the right limits.

### Long wire or cylinder
An infinite wire has infinite charge, so you can’t set $V = 0$ at infinity. Find a **difference** from the field instead. Gauss’s law gives $E = 2k\lambda/r$, so

$$V_b - V_a = -\int_a^b \frac{2k\lambda}{r}\,dr = -2k\lambda\ln\frac{b}{a}$$

For $\lambda = 2.0$ nC/m, moving from 0.10 m to 0.20 m changes $V$ by $-36\ln 2 = -25$ V.

These are the only shapes that the exam asks you to integrate for potential.`,
      blocks: [sim('charge-sum-lab')],
      precheck: ask('Why is the potential at the center of a charged semicircle so easy to find?',
        ['Every piece of charge is the same distance from the center', 'r is constant, so V = k∫dq/r is just kQ/R.'],
        ['The potentials from the two halves cancel', 'All the pieces have the same sign, so their potentials add.'],
        ['The field is zero at the center', 'The field there isn’t zero, and it wouldn’t give V anyway.'],
        ['The charge is all at one point', 'It is spread along the arc.']),
      checkpoints: [
        ask('Charge Q is spread over a quarter circle of radius R. More charge Q is spread over a full circle of radius R. How do the potentials at their centers compare?',
          ['They are equal', 'All of the charge is R away in both cases, so V = kQ/R.'],
          ['The quarter circle’s is 4 times larger', 'The shape doesn’t matter if every piece is the same distance away.'],
          ['The full circle’s is 4 times larger', 'Both objects have the same total charge Q.'],
          ['The full circle’s is zero', 'The field at its center is zero, but potentials don’t cancel by direction.']),
        ask('A rod from x = 0 to x = L has charge density λ = cx. Which integral gives V at x = L + d on the axis?',
          ['$k\\int_0^L \\frac{cx\\,dx}{L+d-x}$', 'dq = cx dx, and the piece at x is L + d − x from the point.'],
          ['$k\\int_0^L \\frac{cx\\,dx}{(L+d-x)^2}$', 'The square belongs in the field integral.'],
          ['$kc\\int_0^L \\frac{dx}{L+d-x}$', 'The density depends on x, so x must stay inside the integral.'],
          ['$k\\int_d^{L+d} \\frac{cx\\,dx}{x}$', 'This mixes two meanings of x: position on the rod and distance to the point.']),
      ],
      revisit: 'Write dq with the density, write r with the same variable, and check the limits before you integrate.',
    },
    {
      id: '9.2c',
      ced: '9.2.B',
      title: 'Field and Potential',
      minutes: 8,
      summary:
        'The field is the negative slope of the potential, E = −dV/dx, and the change in potential is the negative integral of the field. The field ' +
        'points toward lower potential and crosses equipotential lines at right angles. Where V is zero, E need not be, and the reverse.',
      body: String.raw`### From V to E: a derivative
The field in any direction is the **negative rate of change** of potential in that direction.

$$E_x = -\frac{dV}{dx}$$

- A steep $V$ graph means a strong field. A flat one means zero field.
- Where $V$ falls to the right, $E$ points to the right.
- Units: 1 V/m = 1 N/C.

### From E to V: an integral

$$\Delta V = V_b - V_a = -\int_a^b \vec E\cdot d\vec r$$

This is the **negative area** under a graph of $E$ against position. The path doesn’t matter. In a uniform field it becomes $|\Delta V| = Ed$.

${steps({
  title: 'Along the x-axis, V(x) = 3x² − 12x, with x in meters and V in volts. Where is E zero, and what is V there?',
  steps: [
    { title: 'Take the derivative', body: '$E_x = -\\frac{dV}{dx} = -(6x - 12) = 12 - 6x$' },
    { title: 'Set it to zero', body: '$12 - 6x = 0$ gives $x = 2$ m.' },
    { title: 'Find V there', body: '$V(2) = 12 - 24 = -12$ V. The field is zero, but the potential is not.' },
  ],
  answer: 'x = 2 m, where V = −12 V',
})}

${steps({
  title: 'The field along the x-axis is E = 6x, in V/m. Find the change in V from x = 1 m to x = 3 m.',
  steps: [
    { title: 'Set up the integral', body: '$\\Delta V = -\\int_1^3 6x\\,dx$' },
    { title: 'Integrate', body: '$\\Delta V = -[3x^2]_1^3 = -(27 - 3) = -24$ V' },
    { title: 'Check the sign', body: 'The field points toward $+x$, so the potential must fall as you move that way.' },
  ],
  answer: '−24 V',
})}

### Equipotential lines
An **equipotential line**, or isoline, joins points with the same potential.

- The field is **perpendicular** to every isoline. It has no component along one.
- The field points from high potential to **low** potential.
- Lines close together mean a strong field, if the steps in $V$ are equal.
- Moving a charge along an isoline takes no work.

To estimate a field from a map, divide: $E \approx |\Delta V|/\Delta s$, with $\Delta s$ measured straight across the lines.`,
      blocks: [
        sim('potential-lab'),
        sim('field-map', { preset: 'dipole', equipotentials: true }),
        sort('Which quantity is zero?', ['Only E is zero', 'Only V is zero', 'Neither is zero'],
          ['Midpoint between two equal + charges', 0, 'The fields cancel, but the positive potentials add.'],
          ['Midpoint between +q and −q', 1, 'The potentials cancel, but the fields point the same way.'],
          ['Center of a charged ring', 0, 'The field cancels by symmetry, but V = kQ/R.'],
          ['A point near a single + charge', 2, 'Both kq/r and kq/r² are positive there.'],
          ['The peak of a V graph at 300 V', 0, 'The slope is zero at a peak.']),
      ],
      precheck: ask('The potential is the same everywhere in a region. What is the electric field there?',
        ['Zero', 'E is the negative slope of V, and a constant has zero slope.'],
        ['Uniform, but not zero', 'A uniform field needs a potential that changes steadily.'],
        ['Equal to V', 'They have different units. The field depends on how V changes.'],
        ['Impossible to know', 'The slope of a constant potential is known: it is zero.']),
      checkpoints: [
        ask('Equipotential lines at 40 V, 30 V and 20 V run from left to right across a page, 2 cm apart, with 40 V at the top. What is the field?',
          ['500 V/m, toward the bottom of the page', '10 V over 0.02 m is 500 V/m, pointing toward lower potential.'],
          ['500 V/m, toward the top of the page', 'The field points toward lower potential, not higher.'],
          ['5 V/m, toward the right', 'Change the distance to meters. The field also can’t point along an isoline.'],
          ['1,500 V/m, toward the bottom of the page', 'Use the change in potential, not the 30 V value.']),
        ask('Along the x-axis V = A/x², where A is positive. What is the field at positive x?',
          ['$2A/x^3$, toward $+x$', '−d(Ax⁻²)/dx = 2Ax⁻³, which is positive.'],
          ['$2A/x^3$, toward $-x$', 'The minus sign in E = −dV/dx cancels the one from the derivative.'],
          ['$A/x^3$, toward $+x$', 'The power −2 comes down as a factor of 2.'],
          ['$A/x$, toward $+x$', 'That integrates V. The field is a derivative.']),
      ],
      revisit: 'E is the negative slope of V. V changes by the negative area under E. Zero of one doesn’t mean zero of the other.',
    },
    {
      id: '9.3',
      ced: '9.3.A',
      title: 'Conservation of Electric Energy',
      minutes: 7,
      summary:
        'When a charge moves through a potential difference, the energy of the system changes by qΔV. If only the electric force does work, kinetic ' +
        'energy changes by the opposite amount. Free positive charges speed up toward low potential and negative ones toward high potential.',
      body: String.raw`### Energy and potential difference

$$\Delta U_E = q\,\Delta V$$

If the electric force is the only one doing work, total energy stays the same:

$$\Delta K = -q\,\Delta V$$

This works even when the field changes from place to place, where constant-acceleration equations fail.

| Released from rest | Moves toward | $\Delta U$ | $\Delta K$ |
|---|---|---|---|
| positive charge | lower $V$ | negative | positive |
| negative charge | higher $V$ | negative | positive |

An **electronvolt** is the energy that a charge $e$ gains across 1 V: $1\text{ eV} = 1.6\times10^{-19}$ J.

${steps({
  title: 'A +3.0 μC charge is fixed. A 0.020 kg ball with charge +5.0 μC is released 0.30 m away. Find its speed far away.',
  steps: [
    { title: 'Find the starting energy', body: '$U = \\frac{(9.0\\times10^9)(3.0\\times10^{-6})(5.0\\times10^{-6})}{0.30} = 0.45\\text{ J}$' },
    { title: 'Conserve energy', body: 'Far away $U = 0$, so $\\frac12mv^2 = 0.45\\text{ J}$.' },
    { title: 'Solve', body: '$v = \\sqrt{\\frac{2(0.45)}{0.020}} = 6.7\\text{ m/s}$' },
    { title: 'Why not use F = ma?', body: 'The force shrinks as the ball moves away, so the acceleration isn’t constant.' },
  ],
  answer: '6.7 m/s',
})}

${steps({
  title: 'A charge −q of mass m is released on the axis of a +Q ring, a distance x away. Find its speed at the center.',
  steps: [
    { title: 'Potential at each point', body: 'The ring has radius $R$. At $x$, $V = \\frac{kQ}{\\sqrt{x^2+R^2}}$. At the center, $V = \\frac{kQ}{R}$.' },
    { title: 'Conserve energy', body: '$\\frac12mv^2 = -(-q)\\,\\Delta V = qkQ\\left(\\frac1R - \\frac{1}{\\sqrt{x^2+R^2}}\\right)$' },
    { title: 'Solve for v', body: '$v = \\sqrt{\\frac{2kqQ}{m}\\left(\\frac1R - \\frac{1}{\\sqrt{x^2+R^2}}\\right)}$' },
    { title: 'What happens next', body: 'It passes through the center, slows down, stops at $-x$, and comes back. It oscillates.' },
  ],
  answer: 'v = √[(2kqQ/m)(1/R − 1/√(x² + R²))]',
})}

### Work by an outside force
If you move a charge slowly, so that $K$ doesn’t change, your work is $W = q\,\Delta V$. The electric force does the opposite amount of work, $-q\,\Delta V$.`,
      blocks: [
        sim('plate-lab'),
        sort('Does the charge speed up or slow down?', ['Speeds up', 'Slows down', 'Same speed'],
          ['A proton moves from 100 V to 20 V', 0, 'qΔV is negative, so kinetic energy rises.'],
          ['An electron moves from 100 V to 20 V', 1, 'qΔV is positive for a negative charge.'],
          ['An electron moves from −50 V to 0 V', 0, 'Electrons gain kinetic energy as they move to higher potential.'],
          ['A proton moves between two points at 60 V', 2, 'ΔV is zero, so the total work is zero.'],
          ['A proton moves from −30 V to −10 V', 1, 'The potential rises by 20 V.']),
      ],
      precheck: ask('A proton and an electron each start from rest and move through 500 V in the direction they are pushed. Which gains more kinetic energy?',
        ['They gain the same amount', 'The gain is |q|ΔV, and their charges are the same size.'],
        ['The electron', 'It ends up faster because it is lighter, but its energy is the same.'],
        ['The proton', 'Its mass doesn’t affect the energy it gains.'],
        ['Neither gains any', 'Both are pushed by the field, so both speed up.']),
      checkpoints: [
        ask('An alpha particle (charge 2e, mass 4m) and a proton (charge e, mass m) start from rest and cross the same potential difference. What is the ratio of their speeds, alpha to proton?',
          ['$1/\\sqrt2$', 'v = √(2qΔV/m). The ratio is √(2/4).'],
          ['$1/2$', 'The speed depends on the square root of q/m.'],
          ['$\\sqrt2$', 'The alpha particle has twice the charge but four times the mass, so it is slower.'],
          ['$2$', 'That is the ratio of their kinetic energies.']),
        ask('A particle of charge q and mass m is shot at a fixed charge Q with the same sign, from far away with speed v. How close does it get?',
          ['$2kqQ/(mv^2)$', 'All of its kinetic energy becomes potential energy: ½mv² = kqQ/r.'],
          ['$kqQ/(mv^2)$', 'The ½ in the kinetic energy was dropped.'],
          ['$\\sqrt{2kqQ/(mv^2)}$', 'Potential energy goes as 1/r, so there is no square root.'],
          ['$2kqQ/(mv)$', 'Kinetic energy depends on the speed squared.']),
      ],
      revisit: 'Write qV or kqQ/r at the start and the end, and let the change in kinetic energy balance it.',
    },
  ],
};

export default pack;
