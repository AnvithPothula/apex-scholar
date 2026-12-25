/**
 * AP Physics C: Electricity and Magnetism Unit 10: Conductors and Capacitors — study pack.
 *
 * Written against the AP Physics C: E&M CED (effective Fall 2024, topics
 * 10.1–10.4). Topics 10.1 and 10.3 are split. Follows the boundary statement:
 * only parallel-plate, concentric spherical and coaxial cylindrical capacitors
 * are analyzed. k = 9.0 × 10⁹, ε₀ = 8.85 × 10⁻¹².
 * Simulations: shell-lab, spheres-lab, charging-lab, capacitor-lab.
 *
 * The textbook map lists CIRC 05 as a partial match, at algebra level, so only
 * the charging simulation comes from Dan McCreary's books.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-physics-c-electricity-and-magnetism/unit-10',
  subject: 'AP Physics C: Electricity and Magnetism',
  unit: 'Unit 10: Conductors and Capacitors',
  examWeight: '10–15% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The charging simulation is adapted from its Charging by Induction MicroSim.',
    },
  ],
  intro:
    'Charge in a conductor moves until nothing pushes it any more. That one idea gives you the field inside, the charge on the surfaces and the potential. ' +
    'Then you use two conductors to store charge and energy, and derive the capacitance of three shapes from Gauss’s law.',
  sections: [
    {
      id: '10.1a',
      ced: '10.1.A.1–10.1.A.5',
      title: 'Conductors in Equilibrium',
      minutes: 7,
      summary:
        'In electrostatic equilibrium, the field inside a conductor is zero, excess charge is on the surface, and the whole conductor is at one potential. Just outside, the field is perpendicular to the surface and equals σ/ε₀.',
      body: String.raw`### One idea, many results
In an **ideal conductor**, electrons move freely. If there were a field inside, they would move. **Electrostatic equilibrium** means they have stopped, so the field inside must be **zero**. Getting there takes almost no time.

Everything else follows:

| Result | Why |
|---|---|
| $E = 0$ inside the metal | Otherwise charges would still be moving |
| Excess charge is on the **surface** | Gauss's law: with $E = 0$, any closed surface inside the metal holds no net charge |
| The whole conductor is at **one potential** | $\Delta V = -\int \vec E\cdot d\vec r = 0$ between any two of its points |
| Outside, $\vec E$ is **perpendicular** to the surface | A component along the surface would push charges along it |

Zero field does **not** mean zero potential. Inside a charged sphere, $E = 0$, but $V$ equals the potential at the surface.

### Field just outside
Take a small Gaussian cylinder that crosses the surface. Flux leaves only through the outer end:

$$EA = \frac{\sigma A}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{\sigma}{\varepsilon_0}$$

A large **sheet** of charge has $E = \sigma/(2\varepsilon_0)$, because its flux leaves on **both** sides. This is a common mix-up.

${steps({
  title: 'A metal sphere of radius 0.10 m has a charge of +2.0 nC. Find E just outside, E at the center, and V at the center.',
  steps: [
    { title: 'Just outside', body: '$E = \\frac{kQ}{R^2} = \\frac{(9.0\\times10^9)(2.0\\times10^{-9})}{(0.10)^2} = 1800$ N/C' },
    { title: 'At the center', body: '$E = 0$, because the center is inside a conductor.' },
    { title: 'Potential at the center', body: 'It equals the surface potential: $V = \\frac{kQ}{R} = \\frac{18}{0.10} = 180$ V' },
  ],
  answer: '1800 N/C, 0 and 180 V',
})}

### Shape matters
On a sphere, the charge spreads evenly. On other shapes, the surface charge density is **greater at points and edges**, so the field is stronger there. That is why a lightning rod is pointed.`,
      blocks: [
        sort('A charged metal sphere: zero or not zero?', ['Zero', 'Not zero'],
          ['The electric field at its center', 'Zero', 'There is no field inside a conductor in equilibrium.'],
          ['The potential at its center', 'Not zero', 'It equals the potential at the surface.'],
          ['The potential difference between two points on its surface', 'Zero', 'The surface is an equipotential.'],
          ['The net charge in a small volume inside the metal', 'Zero', 'Excess charge is only on the surface.'],
          ['The field just outside its surface', 'Not zero', 'It equals σ/ε₀.']),
      ],
      precheck: ask('Extra electrons are put on a solid copper ball. Where are they once everything settles?',
        ['Spread over its surface', 'They repel each other and move as far apart as they can.'],
        ['Spread through its whole volume', 'That can happen in an insulator, where charge can’t move.'],
        ['At its center', 'Repulsion pushes them outward.'],
        ['At the spot where they were added', 'Electrons move freely in copper.']),
      checkpoints: [
        ask('Why must the electric field at the surface of a conductor in equilibrium be perpendicular to the surface?',
          ['A component along the surface would make charges move', 'Then the conductor wouldn’t be in equilibrium.'],
          ['Gauss’s law allows only perpendicular fields', 'Gauss’s law works for any field direction.'],
          ['The charge density is the same everywhere on it', 'It is larger at points and edges.'],
          ['The potential of the surface is zero', 'It is constant, but not always zero.']),
        ask('At a point just outside a charged conductor, the surface charge density is σ. The field there is:',
          ['σ/ε₀', 'All of the flux leaves through one end of the Gaussian cylinder.'],
          ['σ/(2ε₀)', 'That is for a thin sheet of charge, where flux leaves on both sides.'],
          ['Zero', 'It is zero inside the metal, not outside.'],
          ['2σ/ε₀', 'Gauss’s law gives σA/ε₀ for flux EA.']),
      ],
      revisit:
        'Inside a conductor: E = 0, no net charge, one potential. Outside: E is perpendicular and equals σ/ε₀, twice that of a sheet. Zero field doesn’t mean zero potential. Charge crowds at points.',
    },
    {
      id: '10.1b',
      ced: '10.1.A.4–10.1.A.7',
      title: 'Shells, Induced Charge and Shielding',
      minutes: 8,
      summary:
        'Put a charge q in the cavity of a conducting shell, and the inner surface gets −q. The rest of the shell’s charge goes to the outer surface. An empty cavity has no field, whatever happens outside.',
      body: String.raw`### Induced charge
A neutral conductor in an external field becomes **polarized**: electrons shift until the field inside is zero. Its net charge stays zero.

### A charge inside a shell
A point charge $q$ is at the center of a conducting shell that has a net charge $Q$. Work from the inside out:

1. Draw a Gaussian sphere **inside the metal**. There $E = 0$, so it holds zero net charge.
2. The **inner** surface must therefore have $-q$.
3. The shell's charges must add to $Q$, so the **outer** surface has $Q + q$.

| Region | Enclosed charge | Field |
|---|---|---|
| **Cavity** | $q$ | $kq/r^2$ |
| **Metal** | 0 | 0 |
| **Outside** | $Q + q$ | $k(Q + q)/r^2$ |

**Example.** A +2 nC charge is at the center of a conducting shell with a net charge of +1 nC. The shell's radii are 3 cm and 5 cm.

${steps({
  title: 'Find E at 10 cm from the center, and the potential of the shell.',
  steps: [
    { title: 'Charge on each surface', body: 'Inner: $-2$ nC. Outer: $1 - (-2) = +3$ nC.' },
    { title: 'Field at 10 cm', body: '$E = \\frac{(9.0\\times10^9)(3\\times10^{-9})}{(0.10)^2} = 2700$ N/C, outward' },
    { title: 'Potential of the shell', body: 'Outside, it looks like a 3 nC point charge. At the outer surface, $V = \\frac{27}{0.05} = 540$ V.' },
  ],
  answer: '2700 N/C outward and 540 V',
})}

The simulation starts with exactly these numbers.

### Graphs of E and V
- $E$ **jumps** at each charged surface.
- $V$ never jumps. It is **flat** wherever $E = 0$.
- The slope of $V$ is $-E$, as in Unit 9.

### Electrostatic shielding
If the cavity is **empty**, the field in it is zero, even when there are strong fields outside. The surface charges arrange themselves to cancel everything inside. A closed metal box protects electronics this way.

It doesn't work the other way around. A charge **inside** an ungrounded shell still makes a field **outside**. If you **ground** the shell, charge flows until $V = 0$, and then the outside field disappears too.`,
      blocks: [sim('shell-lab')],
      precheck: ask('A neutral metal shell surrounds a +5 nC charge that doesn’t touch it. The charge on the shell’s inner surface is:',
        ['−5 nC', 'It must cancel the enclosed charge so that E = 0 in the metal.'],
        ['+5 nC', 'That is the charge on the outer surface.'],
        ['0', 'The shell is neutral overall, but charge separates.'],
        ['−2.5 nC', 'Half would leave a field in the metal.']),
      checkpoints: [
        ask('A −4 nC charge is at the center of a conducting shell whose net charge is +1 nC. The outer surface has:',
          ['−3 nC', 'The inner surface has +4 nC, so the outer one has 1 − 4 = −3.'],
          ['+1 nC', 'That is the shell’s total, not the charge on its outer surface.'],
          ['+5 nC', 'That adds the inner +4. The two surfaces must sum to +1.'],
          ['−4 nC', 'That would be right for a neutral shell.']),
        ask('An empty, uncharged metal box is placed near a large charge. Inside the box:',
          ['E = 0 and V is constant', 'Charge on the outside of the box shields the inside.'],
          ['E = 0 and V must be 0', 'V is constant, but it isn’t always zero.'],
          ['E is not zero, because the box is uncharged', 'The box polarizes and cancels the field.'],
          ['E is stronger than outside', 'The induced charge cancels the field.']),
      ],
      revisit:
        'Gaussian surface in the metal gives −q on the inner surface and Q + q on the outer. E jumps at charged surfaces, V never does. Empty cavity: no field. Grounding the shell also removes the field outside.',
    },
    {
      id: '10.2',
      ced: '10.2.A',
      title: 'Redistribution of Charge Between Conductors',
      minutes: 7,
      summary:
        'Conductors that touch share charge until their potentials are equal, not until their charges are equal. The ground is a conductor at zero potential that can give or take any amount of charge.',
      body: String.raw`### Equal potential is the rule
When two conductors are in contact, they become one conductor. Charge moves until the **potential** is the same everywhere. Total charge is conserved.

For two spheres joined by a long thin wire:

$$\frac{kQ_1}{R_1} = \frac{kQ_2}{R_2} \quad\Rightarrow\quad \frac{Q_1}{Q_2} = \frac{R_1}{R_2}$$

The **larger** sphere gets **more charge**. But compare the fields at their surfaces. Because $E = V/R$ for a sphere:

$$\frac{E_1}{E_2} = \frac{\sigma_1}{\sigma_2} = \frac{R_2}{R_1}$$

The **smaller** sphere has the **stronger field** and the greater charge density. This is the reason charge crowds at sharp points, which act like tiny spheres.

**Example.** A 6 cm sphere has +9 nC. A long wire connects it to a neutral 3 cm sphere far away.

${steps({
  title: 'Find the final charge on each sphere and their potential.',
  steps: [
    { title: 'Share in the ratio of the radii', body: '$Q_1 = 9\\cdot\\frac{6}{6+3} = 6$ nC and $Q_2 = 3$ nC' },
    { title: 'Potential', body: '$V = \\frac{(9.0\\times10^9)(6\\times10^{-9})}{0.06} = 900$ V' },
    { title: 'Check the other sphere', body: '$\\frac{(9.0\\times10^9)(3\\times10^{-9})}{0.03} = 900$ V' },
  ],
  answer: '6 nC and 3 nC, both at 900 V',
})}

Identical spheres are the special case where the charge splits **equally**.

### Ground
**Ground** is an ideal reference at $V = 0$. It can absorb or supply any amount of charge without changing its potential.

Grounding a conductor makes its **potential** zero. It does **not** always make its charge zero. If another charge is nearby, a grounded conductor holds an induced charge.

### Charging by induction
1. Bring a charged rod **near** a neutral conductor. The conductor polarizes.
2. **Ground** it while the rod is there. Charge of the same sign as the rod leaves.
3. Remove the **ground** first, and then the rod.

The conductor keeps a charge **opposite** to the rod's.`,
      blocks: [sim('spheres-lab'), sim('charging-lab', { preset: 'induction' })],
      precheck: ask('Two charged metal spheres of different sizes are joined by a wire. After a moment they must have the same:',
        ['Potential', 'Charge flows until there is no potential difference.'],
        ['Charge', 'That is true only if the spheres are identical.'],
        ['Surface charge density', 'The smaller sphere has the greater density.'],
        ['Field at the surface', 'The smaller sphere has the stronger field.']),
      checkpoints: [
        ask('Sphere X has radius R and sphere Y has radius 3R. They are far apart and joined by a wire. The total charge is 8 nC. The charge on Y is:',
          ['6 nC', 'Y gets 3/4 of the total, because charge goes as the radius.'],
          ['4 nC', 'Equal shares happen only for equal radii.'],
          ['2 nC', 'That is the charge on X.'],
          ['7.2 nC', 'That uses the ratio of areas, 9 to 1. The potential depends on R, not R².']),
        ask('A positive rod is held near a metal sphere. The sphere is grounded, then the ground is removed, then the rod. The sphere ends up:',
          ['Negative', 'Electrons came up from the ground, attracted by the rod.'],
          ['Positive', 'That takes contact with the rod.'],
          ['Neutral', 'The ground was removed while extra electrons were there.'],
          ['Positive on one side and negative on the other, with no net charge', 'That describes the sphere before it was grounded.']),
      ],
      revisit:
        'Touching conductors reach equal potential. For distant spheres, Q goes as R, and E and σ go as 1/R. Ground is V = 0, not Q = 0. Induction leaves the opposite sign: remove the ground before the rod.',
    },
    {
      id: '10.3a',
      ced: '10.3.A.1–10.3.A.3',
      title: 'Parallel-Plate Capacitors',
      minutes: 7,
      summary:
        'Capacitance is the charge stored per volt. It depends only on the shape and the material between the plates. For parallel plates, Gauss’s law gives a uniform field and C = ε₀A/d.',
      body: String.raw`### Capacitance
A capacitor is two conductors with charges $+Q$ and $-Q$.

$$C = \frac{Q}{\Delta V}$$

The unit is the **farad**, one coulomb per volt. $C$ depends only on the **geometry** and the **material** between the conductors. Doubling the voltage doubles the charge, and $C$ stays the same.

### Deriving C for parallel plates
Use the same four steps for **any** capacitor:

1. Put $+Q$ and $-Q$ on the conductors.
2. Find $E$ between them with **Gauss's law**.
3. Integrate $E$ to get $\Delta V$.
4. Divide: $C = Q/\Delta V$. The $Q$ always cancels.

For large plates close together, each plate makes a field $\sigma/(2\varepsilon_0)$. Between the plates the two fields **add**. Outside, they **cancel**.

$$E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A} \qquad \Delta V = Ed = \frac{Qd}{\varepsilon_0 A}$$

$$C = \frac{\varepsilon_0 A}{d}$$

The field is uniform, except near the edges. A charge between the plates has **constant acceleration** and moves like a projectile.

${steps({
  title: 'Plates of area 0.020 m² are 1.0 mm apart and connected to 12 V. Find C, Q and E.',
  steps: [
    { title: 'Capacitance', body: '$C = \\frac{(8.85\\times10^{-12})(0.020)}{1.0\\times10^{-3}} = 1.8\\times10^{-10}$ F' },
    { title: 'Charge', body: '$Q = C\\,\\Delta V = (1.77\\times10^{-10})(12) = 2.1\\times10^{-9}$ C' },
    { title: 'Field', body: '$E = \\frac{\\Delta V}{d} = \\frac{12}{1.0\\times10^{-3}} = 1.2\\times10^4$ V/m' },
  ],
  answer: '180 pF, 2.1 nC and 12,000 V/m',
})}

### What stays fixed?
Before you change a capacitor, ask one question:

- **Battery still connected:** $\Delta V$ is fixed. $Q$ adjusts.
- **Battery disconnected (isolated):** $Q$ is fixed. $\Delta V$ adjusts.

For example, pull the plates apart. $C$ goes down in both cases. With the battery connected, $E = \Delta V/d$ gets **weaker**. When isolated, $E = Q/(\varepsilon_0 A)$ **doesn't change**.`,
      blocks: [sim('capacitor-lab', { preset: 'on' })],
      precheck: ask('The voltage across a capacitor is doubled. Its capacitance:',
        ['Stays the same', 'The charge doubles too, so Q/ΔV is unchanged.'],
        ['Doubles', 'The charge doubles. The capacitance depends only on the shape and material.'],
        ['Halves', 'C isn’t set by the voltage.'],
        ['Becomes four times as large', 'The energy does that, not C.']),
      checkpoints: [
        ask('An isolated, charged parallel-plate capacitor has its plates pulled to twice the separation. The field between them:',
          ['Stays the same', 'E = Q/(ε₀A), and neither Q nor A changed.'],
          ['Is halved', 'That happens if a battery keeps the voltage fixed.'],
          ['Doubles', 'The voltage doubles, not the field.'],
          ['Becomes zero', 'The charge is still on the plates.']),
        ask('Just outside the plates of an ideal parallel-plate capacitor, the field is about zero because:',
          ['The fields of the two plates have equal size and opposite direction there', 'Each is σ/(2ε₀), and outside they cancel.'],
          ['Neither plate makes a field outside', 'Each one does. The two fields cancel.'],
          ['The plates have no charge', 'They have +Q and −Q.'],
          ['Air blocks the field', 'Air has almost no effect.']),
      ],
      revisit:
        'C = Q/ΔV, set by shape and material. Steps: Q, Gauss for E, integrate for ΔV, divide. Plates: E = σ/ε₀, C = ε₀A/d. Connected: ΔV fixed. Isolated: Q fixed.',
    },
    {
      id: '10.3b',
      ced: '10.3.A.2, boundary statement',
      title: 'Cylindrical and Spherical Capacitors',
      minutes: 9,
      summary:
        'The same four steps work for a coaxial cable and for concentric spheres. The field is not uniform, so you must integrate to get the potential difference.',
      body: String.raw`The exam can ask you to derive the capacitance of **three** shapes: parallel plates, coaxial cylinders and concentric spheres.

### Coaxial cylinders
The inner cylinder has radius $a$ and charge $+Q$. The outer one has radius $b$ and charge $-Q$. Both have length $L$, and $L$ is much larger than $b$.

${steps({
  title: 'Derive the capacitance of the coaxial cylinders.',
  steps: [
    { title: 'Gauss’s law for a < r < b', body: '$E(2\\pi r L) = \\frac{Q}{\\varepsilon_0}$, so $E = \\frac{Q}{2\\pi\\varepsilon_0 L r}$' },
    { title: 'Integrate', body: '$\\Delta V = \\int_a^b \\frac{Q}{2\\pi\\varepsilon_0 L r}\\,dr = \\frac{Q}{2\\pi\\varepsilon_0 L}\\ln\\frac{b}{a}$' },
    { title: 'Divide', body: '$C = \\frac{Q}{\\Delta V} = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$' },
  ],
  answer: 'C = 2πε₀L / ln(b/a)',
})}

### Concentric spheres
The inner sphere has radius $a$ and the outer one has radius $b$.

${steps({
  title: 'Derive the capacitance of the concentric spheres.',
  steps: [
    { title: 'Gauss’s law for a < r < b', body: '$E(4\\pi r^2) = \\frac{Q}{\\varepsilon_0}$, so $E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}$' },
    { title: 'Integrate', body: '$\\Delta V = \\int_a^b \\frac{Q}{4\\pi\\varepsilon_0 r^2}\\,dr = \\frac{Q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$' },
    { title: 'Divide', body: '$C = \\frac{4\\pi\\varepsilon_0\\,ab}{b - a}$' },
  ],
  answer: 'C = 4πε₀ab / (b − a)',
})}

### Check your answer
Good derivations pass these tests:

- **Units:** $\varepsilon_0$ times a **length**. ($A/d$, $L$ and $ab/(b-a)$ are all lengths.)
- **Small gap:** let $b$ get close to $a$. Both formulas turn into $\varepsilon_0 A/d$, with $d = b - a$.
- **One sphere alone:** let $b \to \infty$. Then $C = 4\pi\varepsilon_0 a$. A single sphere has a capacitance too.

### Two common mistakes
- Using $\Delta V = Ed$. That works only when $E$ is **uniform**.
- Integrating from $0$ to $b$. The field exists only **between** the conductors, from $a$ to $b$.`,
      blocks: [
        sort('Which capacitor?', ['Coaxial cylinders', 'Concentric spheres', 'Parallel plates'],
          ['E between the conductors goes as 1/r', 'Coaxial cylinders', 'The Gaussian surface has area 2πrL.'],
          ['E between the conductors goes as 1/r²', 'Concentric spheres', 'The Gaussian surface has area 4πr².'],
          ['E is the same everywhere between the conductors', 'Parallel plates', 'Only here can you use ΔV = Ed.'],
          ['ΔV has a natural logarithm in it', 'Coaxial cylinders', 'It comes from the integral of 1/r.'],
          ['C is proportional to the length L', 'Coaxial cylinders', 'A cable twice as long has twice the capacitance.']),
      ],
      precheck: ask('Why can’t you use ΔV = Ed for a coaxial cable?',
        ['The field between the conductors is not uniform', 'It goes as 1/r, so you have to integrate.'],
        ['The field between the conductors is zero', 'There is a field there. It is zero inside the metal.'],
        ['The conductors have the same charge', 'They have opposite charges.'],
        ['Gauss’s law doesn’t work for cylinders', 'It works very well for long cylinders.']),
      checkpoints: [
        ask('For coaxial cylinders with charge Q and length L, the potential difference is the integral, from a to b, of:',
          ['$\\frac{Q}{2\\pi\\varepsilon_0 L r}\\,dr$', 'Gauss’s law with a cylinder of area 2πrL gives this field.'],
          ['$\\frac{Q}{4\\pi\\varepsilon_0 r^2}\\,dr$', 'That field is for spheres.'],
          ['$\\frac{Q}{\\varepsilon_0 L^2}\\,dr$', 'The field must depend on r.'],
          ['$\\frac{Q r}{2\\pi\\varepsilon_0 L}\\,dr$', 'The field gets weaker with distance, not stronger.']),
        ask('An isolated conducting sphere has its radius doubled. Its capacitance:',
          ['Doubles', 'C = 4πε₀a, so it is proportional to the radius.'],
          ['Becomes four times as large', 'The surface area does that. C goes as the radius.'],
          ['Is halved', 'A larger sphere holds more charge at the same potential.'],
          ['Stays the same', 'Capacitance depends on size.']),
      ],
      revisit:
        'Gauss, integrate from a to b, divide. Cylinders: E ∝ 1/r, C = 2πε₀L/ln(b/a). Spheres: E ∝ 1/r², C = 4πε₀ab/(b − a). Check that C is ε₀ times a length and becomes ε₀A/d for a small gap.',
    },
    {
      id: '10.3c',
      ced: '10.3.A.4–10.3.A.5',
      title: 'Energy in a Capacitor',
      minutes: 6,
      summary:
        'The stored energy is the work done to move the charge from one plate to the other. It comes from integrating V dq, which gives the factor of one half.',
      body: String.raw`### Where the one half comes from
To charge a capacitor, you move charge a little at a time. When the plates already have charge $q$, the voltage is $q/C$. Moving another $dq$ takes work $dW = \frac{q}{C}\,dq$. Add it all up:

$$U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}$$

The first charges move for free, and the last ones have to climb the full $\Delta V$. On average they climb **half** of it. That gives three equal forms:

$$U = \frac{1}{2}Q\,\Delta V = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C}$$

On a graph of $\Delta V$ against $Q$, the energy is the **area** under the line, a triangle.

### Pick the form with the fixed quantity
- Battery **connected** ($\Delta V$ fixed): use $\frac{1}{2}C(\Delta V)^2$. More $C$, **more** energy.
- **Isolated** ($Q$ fixed): use $Q^2/(2C)$. More $C$, **less** energy.

**Example.** A 100 pF capacitor is charged to 50 V and then disconnected. Its plates are pulled to twice the separation.

${steps({
  title: 'How much work does the person pulling the plates do?',
  steps: [
    { title: 'Starting energy', body: '$U = \\frac{1}{2}(100\\times10^{-12})(50)^2 = 1.25\\times10^{-7}$ J' },
    { title: 'Charge is fixed and C is halved', body: '$U = \\frac{Q^2}{2C}$, so the energy doubles to $2.50\\times10^{-7}$ J' },
    { title: 'Work done', body: '$W = \\Delta U = 1.25\\times10^{-7}$ J. It is positive, because the plates attract each other.' },
  ],
  answer: '1.25 × 10⁻⁷ J',
})}

### If the battery stays connected
Pull the plates apart with the battery **connected** and the stored energy goes **down**, even though you still do positive work. Charge flows back into the battery, and it takes energy with it. When you use energy conservation, include the **battery**.`,
      precheck: ask('A capacitor holds charge Q at voltage ΔV. Why is the stored energy not QΔV?',
        ['The voltage was smaller while the first charges were moved', 'It grows from zero to ΔV, so the average is half.'],
        ['Half of the charge is lost', 'All of the charge is stored.'],
        ['Each plate has only half of the charge', 'Each plate has the full amount, Q.'],
        ['Half of the energy is in the plates’ metal', 'The factor comes from the average voltage.']),
      checkpoints: [
        ask('A capacitor stays connected to a battery while its capacitance is tripled. The stored energy:',
          ['Triples', 'ΔV is fixed, so U = ½C(ΔV)² goes as C.'],
          ['Falls to one third', 'That is the isolated case, U = Q²/(2C).'],
          ['Becomes nine times as large', 'U goes as the first power of C here.'],
          ['Stays the same', 'More charge at the same voltage stores more energy.']),
        ask('On a graph with ΔV on the vertical axis and Q on the horizontal axis, what are the slope and the area for a charging capacitor?',
          ['The slope is 1/C and the area is the energy', 'ΔV = Q/C, and the area adds up V dq.'],
          ['The slope is C and the area is the energy', 'C is Q/ΔV, so the slope here is its inverse.'],
          ['The slope is 1/C and the area is the current', 'V dq is work, so the area is energy.'],
          ['The slope is the energy and the area is C', 'Check the units: volts times coulombs is joules.']),
      ],
      revisit:
        'U is the integral of q/C dq = Q²/(2C) = ½QΔV = ½C(ΔV)². Fixed ΔV: energy grows with C. Fixed Q: energy falls as C grows. With a battery connected, count the battery’s energy too.',
    },
    {
      id: '10.4',
      ced: '10.4.A',
      title: 'Dielectrics',
      minutes: 9,
      summary:
        'An insulator between the plates polarizes and makes a field that opposes the original one. That raises the capacitance by the factor κ. What happens to Q, V, E and U depends on whether the battery is still connected.',
      body: String.raw`### What a dielectric does
In a **dielectric** (an insulator), charges can't travel, but the molecules **polarize**. That leaves a thin layer of charge on each face of the slab. These layers make a field **opposite** to the original field, so the total field is weaker.

$$\kappa = \frac{\varepsilon}{\varepsilon_0} \qquad C = \kappa C_0 = \frac{\kappa\varepsilon_0 A}{d}$$

The **dielectric constant** $\kappa$ is 1 for a vacuum, very close to 1 for air, and larger for other materials.

For an **isolated** capacitor, the field drops to $E = E_0/\kappa$.

### Put in a slab with constant κ
| | Isolated (Q fixed) | Battery connected (ΔV fixed) |
|---|---|---|
| **C** | × κ | × κ |
| **Q** | same | × κ |
| **ΔV** | ÷ κ | same |
| **E** | ÷ κ | same |
| **U** | ÷ κ | × κ |

Don't memorize the table. Write $C \to \kappa C$, decide what is fixed, and work out the rest from $Q = C\,\Delta V$ and $E = \Delta V/d$.

When isolated, the capacitor **pulls** the slab in, and the energy it loses becomes work done on the slab.

### Partly filled capacitors
Treat the parts as separate capacitors.

- Slab covers **half of the area**: two capacitors side by side, in **parallel**.
- Slab fills **half of the gap**: two capacitors stacked, in **series**.

${steps({
  title: 'A capacitor C₀ gets a slab with κ = 3 that fills half of the gap across the whole area. Find the new capacitance.',
  steps: [
    { title: 'The empty half', body: 'The area is the same and the gap is half: $C_1 = 2C_0$' },
    { title: 'The filled half', body: '$C_2 = 3(2C_0) = 6C_0$' },
    { title: 'Combine in series', body: '$\\frac{1}{C} = \\frac{1}{2C_0} + \\frac{1}{6C_0} = \\frac{4}{6C_0}$' },
    { title: 'Answer', body: '$C = 1.5C_0$' },
  ],
  answer: '1.5 C₀',
})}

If the same slab covered half of the **area** instead, you would add: $\frac{C_0}{2} + \frac{3C_0}{2} = 2C_0$.

A **metal** slab is different. The field inside it is zero, so it just makes the gap smaller by its own thickness.

### Lab: measure κ
Measure $C$ for several plate separations $d$ with the material filling the gap. Plot $C$ against $1/d$. The line's slope is $\kappa\varepsilon_0 A$, so divide by $\varepsilon_0 A$.`,
      blocks: [
        sim('capacitor-lab', { preset: 'off' }),
        sort('A dielectric is slid into a charged capacitor. Which case is it?', ['Isolated', 'Battery connected'],
          ['The field between the plates gets weaker', 'Isolated', 'ΔV falls while d stays the same.'],
          ['More charge flows onto the plates', 'Battery connected', 'The battery keeps ΔV fixed while C rises.'],
          ['The stored energy goes up', 'Battery connected', 'U = ½C(ΔV)² with ΔV fixed.'],
          ['The voltage drops', 'Isolated', 'Q is fixed and C rises.'],
          ['The stored energy goes down', 'Isolated', 'U = Q²/(2C) with Q fixed.']),
      ],
      precheck: ask('Why does a dielectric weaken the field in an isolated capacitor?',
        ['It polarizes, and its own field points the opposite way', 'The two fields partly cancel.'],
        ['It lets charge leak from one plate to the other', 'It is an insulator, so the charge stays on the plates.'],
        ['It moves the plates apart', 'The separation doesn’t change.'],
        ['It takes charge off the plates', 'The plates are isolated, so Q is fixed.']),
      checkpoints: [
        ask('An isolated capacitor with stored energy U is filled with a dielectric of κ = 4. The energy becomes:',
          ['U/4', 'Q is fixed, so U = Q²/(2C) falls by the factor that C rises.'],
          ['4U', 'That happens with the battery connected.'],
          ['U', 'The field does work on the slab as it goes in.'],
          ['U/16', 'Only C changes in Q²/(2C).']),
        ask('A slab with κ = 5 covers half of the area of a capacitor C₀ and fills the full gap there. The new capacitance is:',
          ['3C₀', 'The halves are in parallel: C₀/2 + 5C₀/2.'],
          ['5C₀', 'That needs the slab to cover the whole area.'],
          ['2.5C₀', 'That leaves out the empty half, which adds C₀/2.'],
          ['5C₀/3', 'That is the result for a slab that fills half of the gap.']),
      ],
      revisit:
        'A dielectric polarizes and opposes the field. C → κC. Isolated: Q fixed, so ΔV, E and U all fall by κ. Connected: ΔV and E fixed, so Q and U rise by κ. Half the area: parallel. Half the gap: series.',
    },
  ],
};

export default pack;
