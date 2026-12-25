/**
 * AP Physics 2 Unit 10: Electric Force, Field, and Potential — study pack.
 *
 * Written against the AP Physics 2: Algebra-Based CED (effective Fall 2024,
 * topics 10.1–10.7) and its boundary statements: at most four point charges in
 * calculations (more only with high symmetry), fields inside insulators are
 * qualitative only, only parallel-plate capacitors, edge effects ignored.
 * k = 9.0 × 10⁹ N·m²/C², ε₀ = 8.85 × 10⁻¹² C²/(N·m²), e = 1.6 × 10⁻¹⁹ C.
 * Simulations: coulomb-lab, charging-lab, field-map, capacitor-lab, plate-lab.
 * The first two adapt MicroSims from Dan McCreary's Introduction to Physics.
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
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-physics-2/unit-10',
  subject: 'AP Physics 2: Algebra-Based',
  unit: 'Unit 10: Electric Force, Field, and Potential',
  examWeight: '15–18% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The two-charge and charging simulations are adapted from its Coulomb’s Law and Charging by Induction MicroSims.',
    },
  ],
  intro:
    'Charges push and pull on each other without touching. This unit describes that in four connected ways: force, field, potential energy and potential. ' +
    'Force and field are vectors. Energy and potential are plain numbers with signs. Keeping those apart is most of the unit.',
  sections: [
    {
      id: '10.1',
      ced: '10.1.A–10.1.C',
      title: 'Electric Charge and Electric Force',
      minutes: 8,
      summary:
        'Charge comes in multiples of e. Coulomb’s law says the force is proportional to each charge and to one over the distance squared. Like charges repel and opposites attract. Electric forces between particles are far stronger than gravity.',
      body: String.raw`### Charge
- Charge is **positive or negative**. An electron has $-e$, a proton has $+e$, and a neutron has none.
- $e = 1.6 \times 10^{-19}$ C is the smallest amount of charge you can isolate. Every net charge is a whole number of $e$.
- A **point charge** is a charged object small enough that its size doesn't matter.

### Coulomb's law

$$|F_E| = k\frac{|q_1 q_2|}{r^2} \qquad k = \frac{1}{4\pi\varepsilon_0}$$

with $k = 9.0 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$. The force acts **along the line** between the charges. **Like charges repel. Opposite charges attract.**

Use the size of each charge in the formula, then decide the direction from the signs. By Newton's third law, both charges feel the **same size** of force.

### Several charges
Find each force separately, then add them as **vectors**. The exam uses four charges or fewer, unless the arrangement is very symmetric.

${steps({
  title: 'Three charges sit on a line, 0.30 m apart: +2.0 μC, −3.0 μC, +4.0 μC. Find the net force on the middle one.',
  steps: [
    { title: 'Force from the left charge', body: '$F = \\frac{(9.0\\times10^9)(2.0\\times10^{-6})(3.0\\times10^{-6})}{(0.30)^2} = 0.60\\text{ N}$. Opposites attract, so it points left.' },
    { title: 'Force from the right charge', body: '$F = \\frac{(9.0\\times10^9)(3.0\\times10^{-6})(4.0\\times10^{-6})}{(0.30)^2} = 1.2\\text{ N}$. It also attracts, so it points right.' },
    { title: 'Add with directions', body: '$1.2 - 0.60 = 0.60$ N, to the right.' },
  ],
  answer: '0.60 N to the right',
})}

### Electric force and gravity
| | Electric | Gravitational |
|---|---|---|
| Depends on | Charge | Mass |
| Direction | Attracts or repels | Only attracts |
| Between two protons | Far stronger | About $10^{36}$ times weaker |

Gravity still wins for planets and stars, because large objects are almost exactly **neutral**. Everyday contact forces, such as friction and tension, come from electric forces between huge numbers of particles.

### Materials
- In a **conductor**, charge moves easily. In an **insulator**, it doesn't.
- **Polarization** is a small separation of positive and negative charge inside a material, caused by an electric field.
- **Permittivity** measures how much a material polarizes. For empty space it is $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$.`,
      blocks: [sim('coulomb-lab')],
      precheck: ask('Two charges are moved three times as far apart. What happens to the electric force?',
        ['It becomes 1/9 as large', 'The distance is squared, so $1/3^2 = 1/9$.'],
        ['It becomes 1/3 as large', 'That forgets to square the distance.'],
        ['It becomes 9 times as large', 'A larger distance makes the force weaker.'],
        ['It stays the same', 'The force depends on distance.']),
      checkpoints: [
        ask('One of two charges is doubled, and the distance between them is also doubled. The new force is:',
          ['1/2 of the original', 'Doubling a charge gives × 2, and doubling the distance gives × 1/4. Together that is 1/2.'],
          ['The same as the original', 'The distance is squared, so the two changes don’t cancel.'],
          ['2 times the original', 'That ignores the distance.'],
          ['1/4 of the original', 'That ignores the larger charge.']),
        ask('A +1 μC charge and a +5 μC charge repel each other. How do the forces on them compare?',
          ['They are equal in size', 'They are a Newton’s third law pair.'],
          ['The force on the +5 μC charge is 5 times larger', 'Both charges appear in one formula, which gives a single size.'],
          ['The force on the +1 μC charge is 5 times larger', 'The smaller charge may accelerate more, but the force is the same.'],
          ['Only the +1 μC charge feels a force', 'Forces always come in pairs.']),
      ],
      revisit:
        'Charge is a whole number of e. Force is proportional to each charge and to 1/r², along the line between them. Same size on both charges. Add several forces as vectors. Gravity wins at large scales because matter is neutral.',
    },
    {
      id: '10.2',
      ced: '10.2.A',
      title: 'Conservation of Charge and Charging',
      minutes: 6,
      summary:
        'A system’s net charge changes only when charge moves in or out, and usually it is electrons that move. Contact gives an object the same sign of charge. Induction gives it the opposite sign. A neutral object can be polarized and attracted.',
      body: String.raw`### Conservation of charge
Charge is never created or destroyed. If one object gains charge, another loses the same amount. Usually **electrons** move, because the protons are held in the nuclei.

- **Negative** object: it has extra electrons.
- **Positive** object: it is missing electrons.

### Ways to change the charge
| Method | What happens | Final sign |
|---|---|---|
| **Friction** | Rubbing moves electrons from one object to the other | Opposite signs on the two objects |
| **Contact** | Charge flows while they touch | Same sign as the charged object |
| **Induction** | A nearby charge pushes electrons to or from the ground | Opposite to the nearby charge |

If two **identical** conducting spheres touch, they share the total charge equally.

### Grounding
**Grounding** connects an object to something huge and nearly neutral, such as Earth. Electrons can flow either way.

### Polarization
A charged rod can attract a **neutral** object. The rod shifts the charge inside it, so the opposite charge ends up closer. The closer charge feels the stronger force, and the result is **attraction**. The object's net charge is still zero.

${steps({
  title: 'Identical metal spheres with +6.0 nC and −2.0 nC touch. Find each final charge and how many electrons moved.',
  steps: [
    { title: 'Total charge', body: '$+6.0 - 2.0 = +4.0$ nC, and touching can’t change it.' },
    { title: 'Share equally', body: 'The spheres are identical, so each has $+2.0$ nC.' },
    { title: 'Charge moved', body: 'The first sphere went from $+6.0$ to $+2.0$ nC, so it gained $-4.0$ nC of electrons.' },
    { title: 'Count the electrons', body: '$N = \\frac{4.0\\times10^{-9}}{1.6\\times10^{-19}} = 2.5\\times10^{10}$' },
  ],
  answer: '+2.0 nC each; 2.5 × 10¹⁰ electrons moved to the first sphere',
})}`,
      blocks: [
        sim('charging-lab', { preset: 'induction' }),
        sort('What happens to the object’s net charge?', ['Becomes positive', 'Becomes negative', 'Stays zero'],
          ['A neutral metal sphere touches a positive rod', 0, 'Electrons leave the sphere for the rod.'],
          ['A neutral metal sphere is grounded near a positive rod, then the wire and the rod are removed', 1, 'Electrons came up from Earth and were trapped.'],
          ['Bits of paper jump toward a charged comb', 2, 'They are only polarized.'],
          ['A balloon gains electrons when it is rubbed on hair', 1, 'Extra electrons make it negative.'],
          ['A negative rod is held near a neutral sphere on a plastic stand, then removed', 2, 'Nothing touched the sphere or connected it to the ground.'],
          ['Hair loses electrons to a balloon', 0, 'Missing electrons make it positive.']),
      ],
      precheck: ask('A neutral plastic ball is attracted to a negatively charged rod. What must be true?',
        ['The ball is polarized', 'Its positive side is closer to the rod, so the attraction is stronger than the repulsion.'],
        ['The ball has a positive net charge', 'It is described as neutral.'],
        ['The ball has a negative net charge', 'Like charges would repel.'],
        ['Electrons jumped from the ball to the rod', 'They never touched, and the ball is an insulator.']),
      checkpoints: [
        ask('To charge a sphere by induction, when must the ground wire be removed?',
          ['Before the rod is taken away', 'The rod is what holds the charge imbalance in place.'],
          ['After the rod is taken away', 'The charge would flow back and the sphere would be neutral again.'],
          ['Before the rod is brought near', 'Then no charge can flow to or from the ground.'],
          ['It never matters', 'The order decides whether charge is trapped.']),
        ask('Identical metal spheres with charges −8 nC and +2 nC touch and separate. Each ends with:',
          ['−3 nC', 'The total is −6 nC, shared equally.'],
          ['−5 nC', 'That adds the sizes and ignores the signs.'],
          ['−6 nC', 'That is the total for both spheres.'],
          ['0 nC', 'The charges cancel only partly.']),
      ],
      revisit:
        'Net charge changes only by transfer, usually of electrons. Contact: same sign. Induction: opposite sign, and remove the ground before the rod. Neutral objects can be polarized and are always attracted. Identical spheres share equally.',
    },
    {
      id: '10.3',
      ced: '10.3.A–10.3.B',
      title: 'Electric Fields',
      minutes: 8,
      summary:
        'The field is force per charge. It points away from positive charges and toward negative ones. Fields from several charges add as vectors. In a conductor at equilibrium, extra charge sits on the surface and the field inside is zero.',
      body: String.raw`### Definition

$$\vec{E} = \frac{\vec{F}_E}{q}$$

For a point charge, the size is:

$$|E| = k\frac{|q|}{r^2}$$

The field exists whether or not a second charge is there to feel it. We measure it with a **test charge**, which is small enough not to disturb it. The unit is N/C, the same as V/m.

### Direction
- The field points **away from positive** charges and **toward negative** charges.
- A **positive** charge is pushed **along** the field. A **negative** charge is pushed the **opposite** way.

### Pictures of a field
| Picture | How to read the strength |
|---|---|
| **Vector map** | Longer or darker arrows are stronger |
| **Field lines** | Lines closer together mean a stronger field |

### Adding fields
Find each charge's field at the point, then add the **vectors**.

${steps({
  title: 'Charges +4.0 nC and −4.0 nC are 0.20 m apart. Find the field halfway, and the force on an electron there.',
  steps: [
    { title: 'Field of each charge', body: '$E = \\frac{(9.0\\times10^9)(4.0\\times10^{-9})}{(0.10)^2} = 3600$ N/C' },
    { title: 'Directions', body: 'The positive charge’s field points away from it. The negative charge’s field points toward it. Between them, both point toward the negative charge.' },
    { title: 'Add', body: '$3600 + 3600 = 7200$ N/C, toward the negative charge.' },
    { title: 'Force on the electron', body: '$F = (1.6\\times10^{-19})(7200) = 1.2\\times10^{-15}$ N, toward the positive charge.' },
  ],
  answer: '7200 N/C toward the negative charge; 1.2 × 10⁻¹⁵ N toward the positive charge',
})}

### Conductors and insulators at equilibrium
| | Solid conductor | Insulator |
|---|---|---|
| Extra charge | On the **surface** | Inside and on the surface |
| Field inside | **Zero** | May not be zero |
| Field at the surface | **Perpendicular** to it | Any direction |

Outside a charged sphere with even symmetry, the field is the same as if all the charge were a point at the center.`,
      blocks: [sim('field-map', { preset: 'unequal' })],
      precheck: ask('An electron is in a field that points east. Which way is it pushed?',
        ['West', 'A negative charge is pushed opposite to the field.'],
        ['East', 'That is true for a positive charge.'],
        ['North', 'The electric force is along the line of the field.'],
        ['It isn’t pushed', 'Every charge in a field feels a force.']),
      checkpoints: [
        ask('Charges +q and +4q are a distance d apart. Where is the field zero?',
          ['Between them, d/3 from +q', 'At d/3 and 2d/3, $q/(d/3)^2$ equals $4q/(2d/3)^2$, and the directions are opposite.'],
          ['At the midpoint', 'The larger charge has the stronger field there.'],
          ['Between them, d/3 from +4q', 'The zero point must be closer to the smaller charge.'],
          ['Outside, beyond +q', 'Both fields point the same way there.']),
        ask('A solid metal ball has a net charge and is at equilibrium. The field at a point inside the metal is:',
          ['Zero', 'If it weren’t, the free charge would still be moving.'],
          ['The same as at the surface', 'The field jumps from zero to its surface value.'],
          ['Largest at the center', 'There is no charge inside to make it.'],
          ['Pointing toward the center', 'There is no field to have a direction.']),
      ],
      revisit:
        'Field is force per charge: away from positive, toward negative. Positive charges are pushed along it and negative charges against it. Add fields as vectors. Conductor at equilibrium: charge on the surface, zero field inside, perpendicular outside.',
    },
    {
      id: '10.4',
      ced: '10.4.A',
      title: 'Electric Potential Energy',
      minutes: 5,
      summary:
        'The potential energy of two point charges is the work needed to bring them together from far away. It is positive for like charges and negative for opposites. For several charges, add the energy of every pair.',
      body: String.raw`### Two charges

$$U_E = k\frac{q_1 q_2}{r}$$

Two things are different from Coulomb's law:
- It has $r$, **not** $r^2$.
- **Keep the signs** of the charges. There are no absolute value bars.

| Charges | Sign of U | Meaning |
|---|---|---|
| Like | Positive | You must do work to push them together |
| Opposite | Negative | You must do work to pull them apart |

$U = 0$ when the charges are infinitely far apart. The energy belongs to the **system** of charges, not to one of them.

### Several charges
Add $U$ for **every pair**. Three charges make 3 pairs, and four charges make 6. Energy is a scalar, so there are no directions or components.

${steps({
  title: 'Three +2.0 μC charges sit at the corners of a triangle with 0.30 m sides. Find the total potential energy.',
  steps: [
    { title: 'One pair', body: '$U = \\frac{(9.0\\times10^9)(2.0\\times10^{-6})^2}{0.30} = 0.12$ J' },
    { title: 'Count the pairs', body: 'There are 3 pairs, and each has the same distance.' },
    { title: 'Add', body: '$3 \\times 0.12 = 0.36$ J' },
  ],
  answer: '0.36 J',
})}

If these charges are released, they fly apart and the 0.36 J becomes kinetic energy.`,
      blocks: [sim('coulomb-lab', { preset: 'energy' })],
      precheck: ask('What is the sign of the potential energy of a proton and an electron?',
        ['Negative', 'The product of the charges is negative.'],
        ['Positive', 'That is true for like charges.'],
        ['Zero', 'It is zero only when they are infinitely far apart.'],
        ['It has a direction, not a sign', 'Energy is a scalar.']),
      checkpoints: [
        ask('Two like charges are moved to half their distance. Their potential energy:',
          ['Doubles', 'Energy goes as 1/r.'],
          ['Becomes 4 times as large', 'That is what happens to the force.'],
          ['Becomes half as large', 'Pushing like charges together takes work, so the energy rises.'],
          ['Stays the same', 'The energy depends on distance.']),
        ask('How many pairs do you add for four point charges?',
          ['6', 'AB, AC, AD, BC, BD and CD.'],
          ['4', 'That is the number of charges.'],
          ['3', 'That is the number of pairs for three charges.'],
          ['12', 'That counts each pair twice.']),
      ],
      revisit:
        'U has 1/r, not 1/r², and it keeps the signs. Like charges: positive. Opposites: negative. Zero at infinity. For several charges add every pair (3 charges have 3 pairs, 4 have 6). No components.',
    },
    {
      id: '10.5',
      ced: '10.5.A–10.5.B',
      title: 'Electric Potential',
      minutes: 8,
      summary:
        'Potential is potential energy per charge. It is a scalar, so potentials from several charges simply add with their signs. The field points toward lower potential, at right angles to the equipotential lines, and is strongest where the lines are close.',
      body: String.raw`### Definition
**Electric potential** $V$ is potential energy per unit charge at a point. Its unit is the volt: 1 V = 1 J/C. For point charges:

$$V = k\sum\frac{q_i}{r_i}$$

It is a **scalar**. Keep the signs and add. There are no components.

### Potential difference

$$\Delta V = \frac{\Delta U_E}{q}$$

A battery uses chemical processes to separate charge, and this keeps a potential difference between its terminals.

### Field and potential

$$|E| = \left|\frac{\Delta V}{\Delta r}\right|$$

- $\vec{E}$ points toward **decreasing** potential.
- **Equipotential lines** (isolines) join points with the same $V$.
- $\vec{E}$ is **perpendicular** to the isolines, and it has no part along them. Moving a charge along an isoline takes no work.
- Where isolines are **close together**, the field is **strong**. They work like contour lines on a map of a hill.

### Zero potential is not zero field

${steps({
  title: 'A point is 0.30 m from a +3.0 nC charge and 0.10 m from a −1.0 nC charge. Find the potential there.',
  steps: [
    { title: 'From the first charge', body: '$V_1 = \\frac{(9.0\\times10^9)(3.0\\times10^{-9})}{0.30} = +90$ V' },
    { title: 'From the second charge', body: '$V_2 = \\frac{(9.0\\times10^9)(-1.0\\times10^{-9})}{0.10} = -90$ V' },
    { title: 'Add', body: '$90 - 90 = 0$ V. The fields are 300 N/C and 900 N/C, so they can’t cancel.' },
  ],
  answer: '0 V, although the field is not zero',
})}

### Conductors that touch
When conductors are connected, electrons move until every surface is at the **same potential**. That doesn't mean the same charge: a larger sphere ends up with more.`,
      blocks: [
        sim('field-map', { preset: 'dipole', equipotentials: true }),
        sort('Scalar or vector?', ['Add with signs only', 'Add as vectors'],
          ['Electric potential from three charges', 0, 'Potential is a scalar.'],
          ['Electric field from three charges', 1, 'Each field has a direction.'],
          ['Electric force on one charge from two others', 1, 'Each force has a direction.'],
          ['Potential energy of three charges', 0, 'Energy is a scalar.']),
      ],
      precheck: ask('The electric field points:',
        ['Toward lower potential', 'It points “downhill” in potential.'],
        ['Toward higher potential', 'That is the way a free electron is pushed.'],
        ['Along the equipotential lines', 'It is perpendicular to them.'],
        ['Always toward positive charges', 'It points away from positive charges.']),
      checkpoints: [
        ask('Isolines of 20 V and 12 V are 0.040 m apart. The average field between them is:',
          ['200 V/m, toward the 12 V line', '$8/0.040 = 200$ V/m, toward lower potential.'],
          ['200 V/m, toward the 20 V line', 'The size is right, but the field points to lower potential.'],
          ['0.32 V/m, toward the 12 V line', 'That multiplies by the distance. Divide by it.'],
          ['500 V/m, toward the 12 V line', 'That uses 20 V. Use the difference, 8 V.']),
        ask('Halfway between a +q charge and a −q charge:',
          ['V is zero, but E is not', 'The potentials cancel. Both fields point toward −q.'],
          ['E is zero, but V is not', 'That happens between two equal like charges.'],
          ['Both are zero', 'The fields point the same way, so they add.'],
          ['Neither is zero', 'The potentials are equal and opposite.']),
      ],
      revisit:
        'Potential is energy per charge, a scalar: add with signs. The field points to lower potential, is perpendicular to isolines, and is strong where they are close. Its size is ΔV over distance. Zero V does not mean zero E. Connected conductors share one potential.',
    },
    {
      id: '10.6',
      ced: '10.6.A',
      title: 'Capacitors',
      minutes: 9,
      summary:
        'A capacitor stores equal and opposite charge on two plates. Its capacitance depends only on area, separation and the material between. Always ask first what is fixed: the voltage if a battery is connected, or the charge if it is not.',
      body: String.raw`### Capacitance

$$C = \frac{Q}{\Delta V} \qquad C = \frac{\kappa\varepsilon_0 A}{d}$$

$Q$ is the charge on **one** plate. The unit is the farad: 1 F = 1 C/V. Capacitance depends only on how the capacitor is **built**. More charge does not change $C$, because $\Delta V$ rises with it.

- Larger plate area $A$: larger $C$.
- Larger separation $d$: smaller $C$.
- A **dielectric** (insulator) between the plates: $C$ is multiplied by the dielectric constant $\kappa$.

### Field between the plates

$$E = \frac{Q}{\kappa\varepsilon_0 A} = \frac{\Delta V}{d}$$

The field is **uniform**: the same size and direction everywhere, except near the edges. A dielectric polarizes, which makes its own field in the **opposite** direction.

### Stored energy

$$U_C = \tfrac{1}{2}Q\,\Delta V = \tfrac{1}{2}C(\Delta V)^2$$

This equals the work done to separate the charge.

### What is fixed?
| | Battery connected | Battery disconnected |
|---|---|---|
| **Fixed** | $\Delta V$ | $Q$ |
| Pull the plates apart | $C$, $Q$, $E$ and $U$ fall | $C$ falls, $\Delta V$ and $U$ rise, $E$ stays |
| Insert a dielectric | $C$, $Q$ and $U$ rise, $E$ stays | $C$ rises, $\Delta V$, $E$ and $U$ fall |

${steps({
  title: 'Plates of area 0.010 m² are 1.0 mm apart in air and connected to a 12 V battery. Find C, Q, E and the stored energy.',
  steps: [
    { title: 'Capacitance', body: '$C = \\frac{(8.85\\times10^{-12})(0.010)}{1.0\\times10^{-3}} = 8.9\\times10^{-11}$ F' },
    { title: 'Charge', body: '$Q = C\\,\\Delta V = (8.85\\times10^{-11})(12) = 1.1\\times10^{-9}$ C' },
    { title: 'Field', body: '$E = \\frac{12}{1.0\\times10^{-3}} = 1.2\\times10^4$ V/m' },
    { title: 'Energy', body: '$U = \\frac{1}{2}(8.85\\times10^{-11})(12)^2 = 6.4\\times10^{-9}$ J' },
  ],
  answer: '89 pF, 1.1 nC, 12,000 V/m and 6.4 nJ',
})}

### In the lab
To find $\kappa$ or $\varepsilon_0$, measure $C$ for several separations and plot $C$ against $1/d$. The graph is a straight line, and its slope is $\kappa\varepsilon_0 A$.`,
      blocks: [
        sim('capacitor-lab', { preset: 'off' }),
        sort('The battery is disconnected and the plates are pulled apart. What happens to each?', ['Increases', 'Decreases', 'Stays the same'],
          ['Capacitance', 1, 'The separation is larger.'],
          ['Charge on each plate', 2, 'It has nowhere to go.'],
          ['Voltage between the plates', 0, 'Q is fixed and C fell, so ΔV = Q/C rises.'],
          ['Electric field between the plates', 2, 'It depends on Q and A, and neither changed.'],
          ['Stored energy', 0, 'You did work to pull the plates apart.']),
      ],
      precheck: ask('The charge on a capacitor is doubled. What happens to its capacitance?',
        ['It stays the same', 'Capacitance depends on how the capacitor is built. The voltage doubles too.'],
        ['It doubles', 'C = Q/ΔV, but ΔV also doubles.'],
        ['It becomes half as large', 'Neither the plates nor the gap changed.'],
        ['It becomes 4 times as large', 'That is the change in stored energy.']),
      checkpoints: [
        ask('A capacitor stays connected to a battery while a dielectric with κ = 3 is inserted. The charge on its plates:',
          ['Triples', 'ΔV is fixed and C triples, so Q = CΔV triples.'],
          ['Stays the same', 'That is true only if the battery is disconnected.'],
          ['Becomes 1/3 as large', 'More capacitance holds more charge at the same voltage.'],
          ['Becomes 9 times as large', 'Q is proportional to C, not to its square.']),
        ask('A charged capacitor is disconnected from its battery, and the plate separation is doubled. The stored energy:',
          ['Doubles', 'Q is fixed and ΔV doubles, so ½QΔV doubles.'],
          ['Becomes half as large', 'That happens if the battery stays connected.'],
          ['Stays the same', 'Pulling opposite charges apart takes work.'],
          ['Becomes 4 times as large', 'Only ΔV doubles. Q is fixed.']),
      ],
      revisit:
        'Capacitance depends on area, separation and dielectric, not on charge. The field between the plates is uniform. Ask what is fixed: ΔV with a battery connected, Q without one. Energy is ½QΔV. Plot C against 1/d to get a straight line.',
    },
    {
      id: '10.7',
      ced: '10.7.A, 10.6.A.3.ii',
      title: 'Conservation of Electric Energy',
      minutes: 7,
      summary:
        'When a charge moves through a potential difference, its potential energy changes by charge times ΔV, and its kinetic energy changes by the opposite amount. Between charged plates the acceleration is constant, so the path is a parabola.',
      body: String.raw`### Energy and potential difference

$$\Delta U_E = q\,\Delta V$$

If only the electric force does work, energy is conserved:

$$\Delta K = -q\,\Delta V$$

**Keep the sign of the charge.**

| Released from rest | Moves toward | U | K |
|---|---|---|---|
| **Positive** charge | Lower potential | Falls | Rises |
| **Negative** charge | Higher potential | Falls | Rises |

Every free charge moves so that its potential **energy** falls. For an electron, that means toward higher **potential**.

${steps({
  title: 'A proton (mass 1.67 × 10⁻²⁷ kg) starts at rest and moves through a potential difference of −500 V. Find its final speed.',
  steps: [
    { title: 'Kinetic energy gained', body: '$\\Delta K = -(1.6\\times10^{-19})(-500) = 8.0\\times10^{-17}$ J' },
    { title: 'Solve for the speed', body: '$v = \\sqrt{\\frac{2K}{m}} = \\sqrt{\\frac{2(8.0\\times10^{-17})}{1.67\\times10^{-27}}}$' },
    { title: 'Answer', body: '$v = 3.1\\times10^5$ m/s' },
  ],
  answer: '3.1 × 10⁵ m/s',
})}

The path doesn't matter. Only the two potentials do.

### A charge between two plates
The field between parallel plates is uniform, so the force and the acceleration are **constant**:

$$a = \frac{qE}{m} = \frac{q\,\Delta V}{md}$$

A charge fired in sideways moves like a **projectile**. It has constant velocity along the plates and constant acceleration across them, so the path is a **parabola**.

- A **positive** charge bends along the field, toward the negative plate.
- A **negative** charge bends the other way.
- Gravity is so small here that you can ignore it.`,
      blocks: [
        sim('plate-lab'),
        sort('A charge is released from rest. Which way does it go?', ['Toward higher potential', 'Toward lower potential'],
          ['A proton', 1, 'It moves along the field.'],
          ['An electron', 0, 'It moves against the field.'],
          ['An alpha particle, with charge +2e', 1, 'It is positive.'],
          ['An oil drop with extra electrons, if gravity is ignored', 0, 'It is negative.']),
      ],
      precheck: ask('An electron is released from rest in an electric field. As it speeds up, its potential energy:',
        ['Decreases', 'It becomes kinetic energy. The electron moves to a higher potential, but its charge is negative.'],
        ['Increases', 'The potential V increases, but U = qV falls because q is negative.'],
        ['Stays the same', 'The kinetic energy has to come from somewhere.'],
        ['Is always zero', 'Only changes in U matter, and here it falls.']),
      checkpoints: [
        ask('A proton and an electron each start at rest and are sped up through the same size of potential difference. Afterward:',
          ['They have the same kinetic energy, and the electron is faster', 'The gain is the same $e|\\Delta V|$. The electron has less mass, so it is faster.'],
          ['They have the same speed', 'The same energy with different masses gives different speeds.'],
          ['The proton has more kinetic energy', 'Mass doesn’t appear in qΔV.'],
          ['The electron has more kinetic energy', 'The charges have the same size.']),
        ask('A charge starts at rest. To double its final speed, the potential difference must be:',
          ['4 times as large', 'K goes as v², so twice the speed needs four times the energy.'],
          ['2 times as large', 'That gives only 1.4 times the speed.'],
          ['Half as large', 'A smaller potential difference gives less energy.'],
          ['The same', 'More speed needs more energy.']),
      ],
      revisit:
        'ΔU = qΔV and ΔK = −qΔV. Keep the sign of q. Positive charges fall to lower potential, electrons rise to higher potential, and both lose potential energy. Between plates the acceleration is constant and the path is a parabola.',
    },
  ],
};

export default pack;
