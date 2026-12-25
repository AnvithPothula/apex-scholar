/**
 * AP Physics C: Electricity and Magnetism Unit 12: Magnetic Fields and
 * Electromagnetism — study pack.
 *
 * Written against the AP Physics C: E&M CED (topics 12.1–12.4) and its
 * boundary statements: the Biot–Savart law is used for the perpendicular
 * bisector of a straight wire, the axis of a loop and the center of an arc;
 * Ampère's law for long wires, solenoids, slabs and cylinders; and Maxwell's
 * addition to it is conceptual only. The Hall voltage formula isn't on the
 * equation sheet, so the pack derives it.
 * Where Physics 2 Unit 12 covers the same idea, this pack adds the calculus.
 * Simulations, all original to Apex: magnet-force-lab, wire-field-lab,
 * biot-savart-lab, ampere-lab. The textbook map has no match for this unit.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-physics-c-electricity-and-magnetism/unit-12',
  subject: 'AP Physics C: Electricity and Magnetism',
  unit: 'Unit 12: Magnetic Fields and Electromagnetism',
  examWeight: '10–20% of the exam',
  intro:
    'Moving charges make magnetic fields, and magnetic fields push on moving charges. Two laws give you the field of a current: Biot–Savart adds up small pieces, ' +
    'and Ampère uses symmetry, the way Gauss’s law does for charge. On the exam, naming the right-hand rule isn’t enough. Say which way the current or velocity, the field and the force point.',
  sections: [
    {
      id: '12.1a', ced: '12.1.A, 12.1.B.1–2, 12.1.B.4', title: 'Magnetic Fields and Gauss’s Law for Magnetism', minutes: 7,
      summary: 'Magnetic poles come in pairs, so magnetic field lines are closed loops. That makes the magnetic flux through any closed surface zero.',
      body: String.raw`### What a magnetic field does
A **magnetic field** $\vec{B}$ is a vector field, measured in **tesla** (T). It gives the force on **moving charges**, **currents** and **magnetic materials**.

### Dipoles, never monopoles
Every magnet is a **dipole** with a **north** and a **south** pole. Break a bar magnet in half, and each half is a complete dipole. A single pole has never been found.
- Like poles repel, and opposite poles attract.
- The field gets weaker with distance.
- Dipoles come from charge that moves in circles or spins. In a material, that means its electrons.

### Closed loops
**Outside** a bar magnet, lines run from north to south. **Inside**, they run from south to north. So every line closes on itself.

That gives **Gauss’s law for magnetism**, one of Maxwell’s equations:

$$\oint \vec{B}\cdot d\vec{A} = 0$$

Whatever goes into a closed surface also comes out. Compare it with electric fields:

| | Electric | Magnetic |
|---|---|---|
| **Closed-surface flux** | $q_{\text{enc}}/\varepsilon_0$ | always 0 |
| **Lines** | start and end on charges | closed loops |
| **Single source** | one charge | none |

The flux through an **open** surface, such as a loop of wire, doesn’t have to be zero. You will use that in Unit 13.

### Compasses and Earth
A compass needle is a dipole, and it turns until it **lines up** with the field. Earth’s field is roughly a dipole field. The north end of a compass points to the Arctic, so the magnetic pole there is a **south** pole.`
        + '\n\n' + steps({
          title: 'A flux of 0.030 Wb enters the flat end of a closed cup. What is the flux through the curved part?',
          steps: [
            { title: 'Use the whole closed surface', body: 'The flat end and the curved part make one closed surface, so their fluxes add to zero.' },
            { title: 'Signs', body: 'Area vectors point outward. Flux that enters is negative: $-0.030$ Wb.' },
            { title: 'Solve', body: '$-0.030 + \\Phi = 0$, so $\\Phi = +0.030$ Wb' },
          ],
          answer: '0.030 Wb comes out through the curved part. You don’t need to know its shape.',
        }),
      blocks: [
        sort('Which fields does it describe?', ['Electric only', 'Magnetic only', 'Both'],
          ['The flux through any closed surface is zero.', 'Magnetic only', 'There are no magnetic monopoles.'],
          ['Lines can end on a negative charge.', 'Electric only', 'Magnetic lines never end.'],
          ['Closer lines mean a stronger field.', 'Both', 'All field-line drawings work this way.'],
          ['It pushes on a charge that is at rest.', 'Electric only', 'A magnetic field acts only on moving charge.'],
          ['It is a vector at every point.', 'Both', 'Both have size and direction.']),
      ],
      precheck: ask('A closed surface surrounds only the north end of a bar magnet. What is the magnetic flux through it?',
        ['Zero', 'As many lines come in through the magnet as go out.'],
        ['Positive', 'That would need a single north pole.'],
        ['Negative', 'That would need a single south pole.'],
        ['It depends on how strong the magnet is', 'It is zero for every magnet.']),
      checkpoints: [
        ask('Why is the magnetic flux through every closed surface zero?',
          ['Magnetic monopoles don’t exist, so field lines are closed loops', 'Each line that enters must also leave.'],
          ['Magnetic fields are always uniform', 'They usually aren’t.'],
          ['Magnetic fields don’t pass through surfaces', 'They do, in both directions.'],
          ['The field is zero at every point of the surface', 'Only the total flux is zero.']),
        ask('Which way does the field point at the center of a bar magnet?',
          ['From its south pole to its north pole', 'The lines close inside the magnet.'],
          ['From its north pole to its south pole', 'That is the direction outside.'],
          ['Nowhere, because the field is zero there', 'The field is strong inside.'],
          ['At a right angle to the magnet', 'It runs along the magnet.']),
      ],
      revisit: 'No monopoles, so every line is a closed loop: north to south outside, south to north inside. The flux through any closed surface is zero. A compass lines up with the field.',
    },
    {
      id: '12.1b', ced: '12.1.B.1, 12.1.B.3, 12.1.C', title: 'Magnetic Materials and Permeability', minutes: 5,
      summary: 'Materials differ in how their dipoles line up in an outside field. Permeability measures the response. It is constant only for empty space.',
      body: String.raw`### Three kinds of behavior
| Kind | In an outside field |
|---|---|
| **Ferromagnetic** | dipoles line up **strongly** and can **stay** lined up |
| **Paramagnetic** | dipoles line up **weakly**, and only while the field is on |
| **Diamagnetic** | dipoles line up weakly **against** the field |

- **Ferromagnetic:** iron, nickel, cobalt. They have **domains**, regions where the dipoles already agree.
- **Paramagnetic:** aluminum, titanium, magnesium.
- **Diamagnetic:** **every** material has this effect. It is usually hidden.

**Permanent** and **induced** magnetism are both properties of a system. Both come from dipoles that line up. A nail near a magnet becomes a magnet for a while. The opposite pole forms on the near side, so either end of the magnet attracts it.

### Permeability
**Magnetic permeability** measures how much a material magnetizes in an outside field.
- Empty space has a constant value, the **vacuum permeability**:

$$\mu_0 = 4\pi\times10^{-7}\ \text{T}\cdot\text{m/A}$$

- For matter, it is **not** a constant. It changes with temperature, orientation and the strength of the field.

An iron core makes a coil’s field much stronger, because iron’s dipoles line up and add their own field.`,
      blocks: [
        sort('Which behavior is it?', ['Ferromagnetic', 'Paramagnetic', 'Diamagnetic'],
          ['Cobalt stays magnetized after the outside field is gone.', 'Ferromagnetic', 'Its domains stay lined up.'],
          ['Titanium is weakly attracted while the field is on.', 'Paramagnetic', 'The effect ends with the field.'],
          ['Every material has at least this effect.', 'Diamagnetic', 'It is usually too weak to notice.'],
          ['Dipole moments point against the outside field.', 'Diamagnetic', 'So the material is weakly repelled.'],
          ['An iron core makes a coil much stronger.', 'Ferromagnetic', 'Iron responds strongly.']),
      ],
      precheck: ask('Which quantity is the same everywhere in empty space but changes for matter?',
        ['Magnetic permeability', 'For matter it depends on temperature, orientation and field strength.'],
        ['Magnetic flux through a closed surface', 'That is always zero.'],
        ['The charge of an electron', 'That never changes.'],
        ['The magnetic field', 'It varies from place to place, even in empty space.']),
      checkpoints: [
        ask('A magnetized iron bar is heated until it loses its magnetism. What happened inside?',
          ['The dipoles no longer line up', 'Their fields now point in random directions and cancel.'],
          ['The electrons stopped moving', 'They still move.'],
          ['The north poles left the bar', 'Poles can’t be separated.'],
          ['The bar lost its electric charge', 'It was neutral all along.']),
        ask('Aluminum is placed in a strong field, and then the field is removed. What is left?',
          ['Almost no magnetization', 'Paramagnetic dipoles don’t stay lined up.'],
          ['A permanent magnet', 'That needs a ferromagnetic material.'],
          ['A single north pole', 'Poles come in pairs.'],
          ['A magnetization opposite to the field', 'Nothing holds the dipoles in place.']),
      ],
      revisit: 'Ferromagnetic: iron, nickel, cobalt; strong and can last. Paramagnetic: aluminum, titanium, magnesium; weak and temporary. Diamagnetic: every material, weak and opposite. Vacuum permeability is constant, but a material’s isn’t.',
    },
    {
      id: '12.2a', ced: '12.2.A, 12.2.B.1', title: 'The Force on a Moving Charge', minutes: 10,
      summary: 'The magnetic force is a cross product. It is perpendicular to the velocity and the field, does no work, and bends paths into circles or helixes.',
      body: String.raw`### A cross product

$$\vec{F}_B = q\,(\vec{v}\times\vec{B})$$

Its size is $F_B = |q|vB\sin\theta$, where $\theta$ is the angle between $\vec{v}$ and $\vec{B}$. At rest, or moving **along** the field, a charge feels **no** force.

**Direction:** point your right fingers along $\vec{v}$ and curl them toward $\vec{B}$. Your thumb gives the force on a **positive** charge. **Reverse** it for a negative charge. In drawings, × is a field into the page and • is a field out of the page.

### With components
Use $\hat{\imath}\times\hat{\jmath}=\hat{k}$, $\hat{\jmath}\times\hat{k}=\hat{\imath}$ and $\hat{k}\times\hat{\imath}=\hat{\jmath}$. Swapping the order changes the sign.`
        + '\n\n' + steps({
          title: 'A proton has v = (3.0 î + 4.0 ĵ) × 10⁵ m/s. The field is 0.50 T in the +z direction. Find the force.',
          steps: [
            { title: 'First part', body: '$3.0\\,\\hat{\\imath}\\times0.50\\,\\hat{k} = -1.5\\,\\hat{\\jmath}$' },
            { title: 'Second part', body: '$4.0\\,\\hat{\\jmath}\\times0.50\\,\\hat{k} = 2.0\\,\\hat{\\imath}$' },
            { title: 'Multiply by the charge', body: '$1.6\\times10^{-19}\\cdot10^{5} = 1.6\\times10^{-14}$, so $\\vec{F} = (3.2\\,\\hat{\\imath} - 2.4\\,\\hat{\\jmath})\\times10^{-14}$ N' },
            { title: 'Check', body: 'The velocity is at 90° to the field, so $F = qvB$ with $v = 5.0\\times10^{5}$ m/s. That gives $4.0\\times10^{-14}$ N, the same size.' },
          ],
          answer: '$\\vec{F} = (3.2\\,\\hat{\\imath} - 2.4\\,\\hat{\\jmath})\\times10^{-14}$ N',
        })
        + String.raw`

### Circles
The force is always perpendicular to $\vec{v}$, so it does **no work**, and the speed never changes. If $\vec{v}$ is perpendicular to a uniform field, the path is a **circle**:

$$|q|vB = \frac{mv^2}{r} \;\Rightarrow\; r = \frac{mv}{|q|B}$$

One turn takes

$$T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}$$

The period does **not** depend on the speed. Faster charges make larger circles in the same time.

### Helixes
If the velocity also has a part **along** the field, that part doesn’t change. The charge circles while it drifts, so the path is a **helix**. Use $v\sin\theta$ for the radius and $v\cos\theta$ for the drift.`
        + '\n\n' + steps({
          title: 'A proton moves at 4.0 × 10⁵ m/s, at 60° to a 0.10 T field. Find the radius and the drift in each turn.',
          steps: [
            { title: 'Split the velocity', body: 'Across the field: $4.0\\times10^{5}\\sin60° = 3.46\\times10^{5}$ m/s. Along it: $2.0\\times10^{5}$ m/s.' },
            { title: 'Radius', body: '$r = \\frac{(1.67\\times10^{-27})(3.46\\times10^{5})}{(1.6\\times10^{-19})(0.10)} = 0.036$ m' },
            { title: 'Period', body: '$T = \\frac{2\\pi(1.67\\times10^{-27})}{(1.6\\times10^{-19})(0.10)} = 6.6\\times10^{-7}$ s' },
            { title: 'Drift in one turn', body: '$(2.0\\times10^{5})(6.6\\times10^{-7}) = 0.13$ m' },
          ],
          answer: 'A helix with a radius of 3.6 cm that moves 13 cm along the field in each turn',
        })
        + String.raw`

### A moving charge also makes a field
The field of a moving charge is **stronger** if the charge is faster and **weaker** farther away. It is perpendicular to both the velocity and the line from the charge to the point. It is largest directly **beside** the charge and zero straight ahead of it.`,
      blocks: [
        sim('magnet-force-lab', { preset: 'circle' }),
        sort('A charge circles in a uniform field. What happens to the radius and the period?', ['Radius only', 'Period only', 'Both', 'Neither'],
          ['The speed doubles.', 'Radius only', 'The period doesn’t depend on speed.'],
          ['The field doubles.', 'Both', 'Both are divided by 2.'],
          ['The mass doubles.', 'Both', 'Both are proportional to m.'],
          ['The charge changes from +e to −e.', 'Neither', 'Only the direction of the circle changes.'],
          ['The speed and the field both double.', 'Period only', 'The radius stays the same, and the period halves.']),
      ],
      precheck: ask('A charge moves parallel to a uniform magnetic field. What is its path?',
        ['A straight line at constant speed', 'The cross product of parallel vectors is zero.'],
        ['A circle', 'That needs a velocity across the field.'],
        ['A helix', 'That needs a part of the velocity across the field.'],
        ['A straight line with growing speed', 'There is no force along the field.']),
      checkpoints: [
        ask('Two protons enter the same uniform field at right angles. One is twice as fast. Which finishes one circle first?',
          ['Neither, because they take the same time', 'The period is 2πm/(qB), with no speed in it.'],
          ['The faster one', 'It also has twice as far to go.'],
          ['The slower one', 'Its circle is smaller, but it also moves more slowly.'],
          ['It depends on the direction of the field', 'The direction only sets which way they turn.']),
        ask('An electron moves in the +x direction in a field that points in the +y direction. Which way is the force?',
          ['−z', 'x cross y is +z, and the negative charge reverses it.'],
          ['+z', 'That is for a positive charge.'],
          ['−y', 'The force is never along the field.'],
          ['−x', 'The force is never along the velocity.']),
      ],
      revisit: 'Force is charge times velocity cross field. Fingers along v, curl toward B, thumb is the force on a positive charge. No work. Radius is mv over qB, and the period doesn’t depend on speed. A velocity part along the field makes a helix.',
    },
    {
      id: '12.2b', ced: '12.2.B.2–3', title: 'Crossed Fields and the Hall Effect', minutes: 7,
      summary: 'Electric and magnetic forces act independently. When they cancel, v = E/B. In a conductor, that balance gives the Hall voltage.',
      body: String.raw`### Two independent forces

$$\vec{F} = q\vec{E} + q\,(\vec{v}\times\vec{B})$$

Find each force alone, then add the vectors. The electric force acts even on a charge at rest and can change its speed. The magnetic force can’t.

### Velocity selector
If the fields are perpendicular and the forces point in opposite directions, a charge goes straight when

$$qE = qvB \;\Rightarrow\; v = \frac{E}{B}$$

The charge cancels, and the mass never appears. A **faster** charge follows the magnetic force, and a **slower** one follows the electric force.

### The Hall effect
A strip carries a current $I$. A field $B$ goes straight through its face.
1. The magnetic force pushes the moving charges to one **edge**.
2. Charge builds up there and makes an electric field **across** the strip.
3. The buildup stops when the two forces balance.

Let the strip have width $w$ and thickness $t$, where $t$ is measured along $\vec{B}$. At balance, $E = v_dB$, so the voltage across the width is $V_H = v_dBw$. From Unit 11, $I = nqv_d(wt)$. Put in $v_d$, and the width cancels:

$$V_H = \frac{IB}{nqt}$$

- A **thinner** strip or **fewer** carriers give a larger voltage. That is why sensors use thin semiconductors.
- The **sign** of the voltage shows the sign of the carriers. In metals, they are electrons.`
        + '\n\n' + steps({
          title: 'A copper strip 0.10 mm thick carries 10 A in a 1.5 T field. Use n = 8.5 × 10²⁸ per m³. Find the Hall voltage.',
          steps: [
            { title: 'Top', body: '$IB = (10)(1.5) = 15$' },
            { title: 'Bottom', body: '$nqt = (8.5\\times10^{28})(1.6\\times10^{-19})(1.0\\times10^{-4}) = 1.36\\times10^{6}$' },
            { title: 'Divide', body: '$V_H = \\frac{15}{1.36\\times10^{6}} = 1.1\\times10^{-5}$ V' },
          ],
          answer: 'About 11 µV. It is tiny because copper has so many carriers.',
        }),
      blocks: [
        sim('magnet-force-lab', { preset: 'both' }),
        sort('What happens to the Hall voltage?', ['Doubles', 'Halves', 'Stays the same'],
          ['The current doubles.', 'Doubles', 'The carriers drift twice as fast.'],
          ['The strip is twice as thick, along the field.', 'Halves', 'The same current drifts half as fast.'],
          ['The strip is twice as wide, with the same current.', 'Stays the same', 'The drift speed halves, but the width doubles.'],
          ['The material has twice as many carriers per volume.', 'Halves', 'They drift half as fast.'],
          ['The magnetic field doubles.', 'Doubles', 'It takes twice the electric field to balance.']),
      ],
      precheck: ask('A proton goes straight through crossed fields at speed E/B. An alpha particle enters at the same speed. What does it do?',
        ['It also goes straight', 'Neither charge nor mass matters.'],
        ['It curves toward the electric force', 'That happens to slower particles.'],
        ['It curves toward the magnetic force', 'That happens to faster particles.'],
        ['It stops', 'The net force is zero.']),
      checkpoints: [
        ask('In a velocity selector, a positive charge moves faster than E/B. What happens?',
          ['It curves in the direction of the magnetic force', 'The magnetic force grows with speed, and the electric force doesn’t.'],
          ['It curves in the direction of the electric force', 'That happens below E/B.'],
          ['It goes straight', 'Only charges at exactly E/B do.'],
          ['It slows down to E/B and then goes straight', 'It leaves the straight path at once.']),
        ask('Two strips have the same shape, current and field, but opposite Hall voltages. What is different?',
          ['The sign of their charge carriers', 'Both signs are pushed to the same edge, so the voltage reverses.'],
          ['The number of their charge carriers', 'That changes the size but not the sign.'],
          ['Their resistance', 'It doesn’t affect the sign.'],
          ['The direction of their conventional current', 'The currents are the same.']),
      ],
      revisit: 'Add the electric and magnetic forces as vectors. They cancel at v = E/B. The Hall voltage appears when charge at the edges balances the magnetic force. It is IB over nqt, and its sign shows the sign of the carriers.',
    },
    {
      id: '12.3a', ced: '12.3.A.1–2', title: 'The Biot–Savart Law: Straight Wires', minutes: 9,
      summary: 'Biot–Savart gives the field from a tiny piece of current. Integrate over the wire to get the total. A very long wire gives a field that falls as 1/r.',
      body: String.raw`### The law

$$d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,(d\vec{\ell}\times\hat{r})}{r^2}$$

- $d\vec{\ell}$ is a tiny piece of wire, along the current.
- $\hat{r}$ points **from the piece to the point** where you want the field.
- The size is $dB = \frac{\mu_0}{4\pi}\frac{I\,d\ell\,\sin\theta}{r^2}$.

It is like Coulomb’s law with $1/r^2$, but with a **cross product**. So the field is **tangent** to circles around the wire. It never points toward the wire, away from it, or along it. A piece that points **straight at** the point gives nothing.

### Direction
Point your right **thumb** along the current. Your **fingers** curl the way the field goes around.

### How to do an integral
1. Draw one piece and the line $r$ to the point.
2. Decide which way $d\vec{B}$ points. For a straight wire, all the pieces agree.
3. Write $r$ and $\sin\theta$ with one variable.
4. Integrate over the wire.

For a point at distance $d$ from the **middle** of a wire that runs from $-L$ to $L$, $r = \sqrt{x^2+d^2}$ and $\sin\theta = d/r$:

$$B = \frac{\mu_0 I}{4\pi}\int_{-L}^{L}\frac{d\;dx}{(x^2+d^2)^{3/2}}$$

$$B = \frac{\mu_0 I}{2\pi d}\,\frac{L}{\sqrt{L^2+d^2}}$$

### A very long wire
If $L$ is much larger than $d$, the fraction becomes 1:

$$B = \frac{\mu_0 I}{2\pi d}$$

Twice as far away, the field is **half** as strong, not a quarter. The shortcut $\mu_0/2\pi = 2\times10^{-7}$ saves time.`
        + '\n\n' + steps({
          title: 'A 6.0 cm straight piece of a circuit carries 5.0 A. Find its field 4.0 cm from its middle.',
          steps: [
            { title: 'Name the lengths', body: '$L = 0.030$ m and $d = 0.040$ m, so $\\sqrt{L^2+d^2} = 0.050$ m' },
            { title: 'Long-wire part', body: '$\\frac{(2\\times10^{-7})(5.0)}{0.040} = 2.5\\times10^{-5}$ T' },
            { title: 'Multiply by the fraction', body: '$\\frac{0.030}{0.050} = 0.60$, so $B = 1.5\\times10^{-5}$ T' },
          ],
          answer: '$1.5\\times10^{-5}$ T. The formula for a long wire would be far too large here.',
        }),
      blocks: [
        sim('biot-savart-lab', { preset: 'line' }),
        sort('Does this piece of current make a field at the point?', ['Yes', 'No'],
          ['The point is directly beside the piece.', 'Yes', 'The angle is 90°, so the effect is largest.'],
          ['The point is straight ahead of the piece, on the line of the current.', 'No', 'The angle is 0°.'],
          ['The point is behind the piece, on the line of the current.', 'No', 'The angle is 180°.'],
          ['The point is at 30° to the piece.', 'Yes', 'The sine of 30° is 0.5.']),
      ],
      precheck: ask('In the Biot–Savart law, which way does the unit vector r-hat point?',
        ['From the piece of current to the point where you want the field', 'It goes from the source to the field point.'],
        ['From the point to the piece of current', 'That reverses the direction of the field.'],
        ['Along the current', 'That is the direction of the length vector.'],
        ['Along the magnetic field', 'The field is perpendicular to it.']),
      checkpoints: [
        ask('The field is 60 µT at 2.0 cm from a very long wire. What is it at 6.0 cm?',
          ['20 µT', 'Three times the distance gives a third of the field.'],
          ['6.7 µT', 'That uses 1/r². The field of a long wire falls as 1/r.'],
          ['180 µT', 'The field gets weaker with distance.'],
          ['30 µT', 'That is the field at 4.0 cm.']),
        ask('A wire runs straight toward point P and ends just before it. What is its field at P?',
          ['Zero', 'Every piece points straight at P, so the cross product is zero.'],
          ['Largest, because the wire is so close', 'Distance doesn’t matter when the angle is 0°.'],
          ['μ₀I/(2πd)', 'That is for a point beside a long wire.'],
          ['Half the field of a long wire', 'That is for a point beside the end of a long wire.']),
      ],
      revisit: 'Biot–Savart: the field of a piece depends on current, length, the sine of the angle and one over the distance squared. The field circles the wire. Integrate to get the total. A very long wire gives a field that falls as one over the distance.',
    },
    {
      id: '12.3b', ced: '12.3.A.3', title: 'The Biot–Savart Law: Loops and Arcs', minutes: 8,
      summary: 'At the center of an arc, every piece is equally far away and points the same way. On the axis of a loop, sideways parts cancel.',
      body: String.raw`### Center of an arc
Every piece of a circle is at the same distance $R$ from the center, at 90° to $\hat{r}$. So the integral is just the length of the arc, $R\phi$:

$$B = \frac{\mu_0 I}{4\pi R^2}\,(R\phi) = \frac{\mu_0 I\phi}{4\pi R}$$

Here $\phi$ is in **radians**. For a full circle, $\phi = 2\pi$:

$$B_{\text{center of loop}} = \frac{\mu_0 I}{2R}$$

**Direction:** curl your right fingers with the current, and your thumb gives the field at the center.

### On the axis of a loop
At a distance $z$ from the center, every piece is at $r = \sqrt{R^2+z^2}$. The field of one piece is tilted. The parts **perpendicular** to the axis **cancel** in pairs. The parts **along** the axis add:

$$B = \frac{\mu_0 I R^2}{2\,(R^2+z^2)^{3/2}}$$

- At $z = 0$, this becomes $\mu_0I/(2R)$.
- Far away, it falls as $1/z^3$, the way a **dipole** field does. A current loop is a magnetic dipole.

### Shapes made of pieces
Split the wire into arcs and straight parts. A straight part that points **at** the center gives nothing. Add the rest with signs: out of the page or into it.`
        + '\n\n' + steps({
          title: 'Half circles of radius 0.10 m and 0.20 m share a center and carry 4.0 A in one circuit. Find B at the center.',
          steps: [
            { title: 'The two straight parts', body: 'They join the half circles along lines through the center, so they give nothing.' },
            { title: 'Half circle formula', body: 'With $\\phi = \\pi$, $B = \\frac{\\mu_0 I}{4R}$.' },
            { title: 'Small half circle', body: '$\\frac{(4\\pi\\times10^{-7})(4.0)}{4(0.10)} = 1.26\\times10^{-5}$ T' },
            { title: 'Large half circle', body: 'Twice the radius gives half as much: $6.3\\times10^{-6}$ T.' },
            { title: 'Directions', body: 'Both half circles are on the same side. The current goes around one clockwise and around the other counterclockwise, so subtract.' },
          ],
          answer: '$6.3\\times10^{-6}$ T, in the direction of the field of the small half circle',
        })
        + '\n\n' + steps({
          title: 'A loop of radius 5.0 cm carries 3.0 A. Find B at its center and 12 cm away on its axis.',
          steps: [
            { title: 'Center', body: '$\\frac{(4\\pi\\times10^{-7})(3.0)}{2(0.050)} = 3.8\\times10^{-5}$ T' },
            { title: 'Distance to the pieces', body: '$\\sqrt{0.050^2 + 0.12^2} = 0.13$ m' },
            { title: 'On the axis', body: '$\\frac{(4\\pi\\times10^{-7})(3.0)(0.050)^2}{2(0.13)^3} = 2.1\\times10^{-6}$ T' },
          ],
          answer: '38 µT at the center and 2.1 µT on the axis, about 18 times weaker',
        }),
      blocks: [
        sim('biot-savart-lab', { preset: 'loop' }),
        sort('Compare with a full loop of radius R and current I. What is B at the center?', ['Twice as large', 'Half as large', 'A quarter as large'],
          ['A half circle of radius R', 'Half as large', 'Half the length at the same distance.'],
          ['A full loop of radius 2R', 'Half as large', 'The center field goes as 1/R.'],
          ['A full loop of radius R with current 2I', 'Twice as large', 'The field is proportional to I.'],
          ['A quarter circle of radius R', 'A quarter as large', 'A quarter of the length.'],
          ['A half circle of radius 2R', 'A quarter as large', 'Half for the arc and half for the radius.'],
          ['A full loop of radius R/2', 'Twice as large', 'Every piece is closer.']),
      ],
      precheck: ask('A loop lies flat on the page and carries a counterclockwise current. Which way does the field point at its center?',
        ['Out of the page', 'Curl your fingers counterclockwise, and your thumb points at you.'],
        ['Into the page', 'That is for clockwise current.'],
        ['Counterclockwise', 'That is the direction of the current.'],
        ['It is zero, because opposite sides cancel', 'Every piece gives a field in the same direction there.']),
      checkpoints: [
        ask('Why does the field on the axis of a loop point along the axis?',
          ['The perpendicular parts from opposite pieces cancel', 'Only the parts along the axis are left.'],
          ['Each piece makes a field exactly along the axis', 'That is true only at the center.'],
          ['The current flows along the axis', 'It flows around the loop.'],
          ['Magnetic fields always point along an axis', 'They usually don’t.']),
        ask('Which expression gives the field at the center of a quarter circle of radius R with current I?',
          ['μ₀I/(8R)', 'It is a quarter of μ₀I/(2R).'],
          ['μ₀I/(4R)', 'That is a half circle.'],
          ['μ₀I/(2R)', 'That is a full circle.'],
          ['μ₀I/(8πR)', 'The angle π/2 cancels the π.']),
      ],
      revisit: 'At the center of an arc, the field is the full-loop value times the fraction of the circle. Straight parts that point at the center give nothing. On the axis, sideways parts cancel, and far away the field falls as one over the distance cubed.',
    },
    {
      id: '12.3c', ced: '12.3.B', title: 'The Force on a Current-Carrying Wire', minutes: 8,
      summary: 'A field pushes on every piece of a current. Integrate if the field or the direction changes. Parallel currents attract, and opposite currents repel.',
      body: String.raw`### The law

$$\vec{F}_B = \int I\,(d\vec{\ell}\times\vec{B})$$

For a **straight** wire in a **uniform** field, it becomes $\vec{F} = I\vec{\ell}\times\vec{B}$, with size $I\ell B\sin\theta$. Only the length **inside** the field counts.

**Direction:** fingers along the current, curl toward $\vec{B}$, thumb is the force. Current is a flow of positive charge, so there is no sign to reverse.

### A bent wire in a uniform field
$I$ and $\vec{B}$ come out of the integral. What is left is the sum of the pieces $d\vec{\ell}$. That is the **straight line from start to end**.
- A half circle of radius $R$ feels the same force as a straight wire of length $2R$.
- A **closed loop** in a uniform field feels **zero** net force. It can still **turn**, and that is how a motor works.

### Two long parallel wires
Wire 1 makes $B_1 = \mu_0I_1/(2\pi d)$ at wire 2. The force on a length $\ell$ of wire 2 is

$$F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d}$$

- Currents in the **same** direction **attract**.
- Currents in **opposite** directions **repel**.
- The forces on the two wires are **equal and opposite**, even if one current is larger.

### When the field changes along the wire
Then each piece feels a different force, and you must integrate.`
        + '\n\n' + steps({
          title: 'A long wire carries 20 A. A second wire with 5.0 A points straight away from it, from 2.0 to 6.0 cm. Find the force.',
          steps: [
            { title: 'Force on one piece', body: 'At a distance $x$, $dF = I_2B\\,dx = I_2\\,\\frac{\\mu_0I_1}{2\\pi x}\\,dx$' },
            { title: 'Integrate', body: '$F = \\frac{\\mu_0I_1I_2}{2\\pi}\\ln\\frac{0.060}{0.020}$' },
            { title: 'Substitute', body: '$(2\\times10^{-7})(20)(5.0)\\ln 3 = 2.2\\times10^{-5}$ N' },
          ],
          answer: '$2.2\\times10^{-5}$ N. The end near the long wire feels the most.',
        })
        + '\n\n' + steps({
          title: 'A half circle of wire with R = 0.10 m carries 2.0 A in a uniform 0.50 T field out of the page. Find the force.',
          steps: [
            { title: 'Replace the curve', body: 'The straight line from start to end has a length of $2R = 0.20$ m.' },
            { title: 'Use the straight-wire formula', body: '$F = I(2R)B = (2.0)(0.20)(0.50) = 0.20$ N' },
          ],
          answer: '0.20 N, at a right angle to the line between the ends',
        }),
      blocks: [
        sim('wire-field-lab', { preset: 'two' }),
        sort('Is there a net magnetic force?', ['Yes', 'No'],
          ['A closed square loop with a current, in a uniform field', 'No', 'The pieces add up to zero displacement.'],
          ['A closed square loop with a current, beside a long wire with a current', 'Yes', 'The near side is in a stronger field than the far side.'],
          ['A straight wire with a current, parallel to a uniform field', 'No', 'The cross product is zero.'],
          ['A half circle with a current, in a uniform field perpendicular to its plane', 'Yes', 'It acts like a straight wire of length 2R.'],
          ['A wire with no current, in a strong field', 'No', 'There is no net motion of charge.']),
      ],
      precheck: ask('Two parallel wires carry current in the same direction. What do they do?',
        ['They attract each other', 'Each sits in the other’s field, and the forces point inward.'],
        ['They repel each other', 'That is for opposite currents.'],
        ['Nothing, because the wires are neutral', 'Magnetic forces act on moving charge, not on net charge.'],
        ['Only the one with less current moves', 'The forces are equal.']),
      checkpoints: [
        ask('The distance between two long parallel wires doubles, and both currents double. What happens to the force?',
          ['It doubles', 'Four times from the currents, and half from the distance.'],
          ['It stays the same', 'The product of the currents is four times as large.'],
          ['It becomes four times as large', 'That leaves out the distance.'],
          ['It halves', 'That leaves out the currents.']),
        ask('Why is the net force on a closed current loop in a uniform field zero?',
          ['The vector sum of all its pieces is zero', 'I and B come out of the integral.'],
          ['The field inside the loop is zero', 'The outside field is everywhere.'],
          ['No piece of the loop feels a force', 'Pieces do, but the forces cancel.'],
          ['The current adds up to zero', 'The same current flows in every part.']),
      ],
      revisit: 'Force is the integral of I times length cross field. In a uniform field, a bent wire acts like the straight line between its ends, and a closed loop has no net force. Same-direction currents attract. If the field varies, integrate.',
    },
    {
      id: '12.4a', ced: '12.4.A.1, 12.4.A.2', title: 'Ampère’s Law: Wires and Cylinders', minutes: 10,
      summary: 'Around any closed loop, the line integral of the field equals μ₀ times the current that goes through it. With enough symmetry, that gives the field directly.',
      body: String.raw`### The law

$$\oint \vec{B}\cdot d\vec{\ell} = \mu_0 I_{\text{enc}}$$

The **Amperian loop** is an imaginary closed path. $I_{\text{enc}}$ is the **net** current through it. Curl your right fingers around the loop, and currents along your thumb are positive.

The law is true for **every** loop. It is **useful** only if symmetry makes $B$ constant along the path, or zero, or perpendicular to it.

### A long straight wire
Choose a circle of radius $r$ around the wire. $B$ is constant and points along the path:

$$B\,(2\pi r) = \mu_0 I \;\Rightarrow\; B = \frac{\mu_0 I}{2\pi r}$$

That is one line, instead of the Biot–Savart integral.

### Inside a solid wire
Let the current be spread **evenly** over a wire of radius $a$. A loop with $r < a$ encloses only part of it, in proportion to the **area**:

$$I_{\text{enc}} = I\,\frac{r^2}{a^2} \;\Rightarrow\; B = \frac{\mu_0 I r}{2\pi a^2}$$

- **Inside:** $B$ grows as $r$, from zero at the center.
- **Outside:** $B$ falls as $1/r$, as if all the current were on the axis.
- $B$ is largest **at the surface**.

### Hollow pipes and cables
- In the **hole** of a pipe, the loop encloses no current. So $B = 0$.
- A **coaxial cable** has equal and opposite currents. Outside it, $I_{\text{enc}} = 0$ and $B = 0$.

### If the current density isn’t uniform
Add up thin rings of area $2\pi r'\,dr'$:

$$I_{\text{enc}} = \int_0^r J(r')\,2\pi r'\,dr'$$`
        + '\n\n' + steps({
          title: 'A wire of radius a has J = βr. Find B inside and outside.',
          steps: [
            { title: 'Current inside a loop with r < a', body: '$\\int_0^r \\beta r\'\\,2\\pi r\'\\,dr\' = \\frac{2\\pi\\beta r^3}{3}$' },
            { title: 'Ampère’s law inside', body: '$B(2\\pi r) = \\mu_0\\frac{2\\pi\\beta r^3}{3}$, so $B = \\frac{\\mu_0\\beta r^2}{3}$' },
            { title: 'Current inside a loop with r > a', body: 'All of it: $\\frac{2\\pi\\beta a^3}{3}$' },
            { title: 'Ampère’s law outside', body: '$B = \\frac{\\mu_0\\beta a^3}{3r}$' },
            { title: 'Check at the surface', body: 'With $r = a$, both give $\\frac{\\mu_0\\beta a^2}{3}$.' },
          ],
          answer: 'Inside, B grows as r². Outside, it falls as 1/r.',
        })
        + '\n\n' + steps({
          title: 'A solid wire of radius 2.0 mm carries 10 A evenly. Find B at 1.0 mm, 2.0 mm and 4.0 mm from the axis.',
          steps: [
            { title: 'At the surface', body: '$\\frac{(2\\times10^{-7})(10)}{0.0020} = 1.0\\times10^{-3}$ T' },
            { title: 'At 1.0 mm', body: 'Inside, $B$ is proportional to $r$. Half the radius gives half the field: $5.0\\times10^{-4}$ T.' },
            { title: 'At 4.0 mm', body: 'Outside, twice the distance gives half the field: $5.0\\times10^{-4}$ T.' },
          ],
          answer: '0.50 mT, 1.0 mT and 0.50 mT',
        }),
      blocks: [
        sim('ampere-lab', { shape: 'solid' }),
        sort('How does B change with r?', ['Grows as r', 'Falls as 1/r', 'Zero'],
          ['Inside a solid wire with even current', 'Grows as r', 'The enclosed current grows as r².'],
          ['Outside a solid wire', 'Falls as 1/r', 'All the current is enclosed.'],
          ['In the hole of a pipe that carries current', 'Zero', 'No current is enclosed.'],
          ['Outside a coaxial cable with equal and opposite currents', 'Zero', 'The net current is zero.'],
          ['Between the wire and the outer tube of a coaxial cable', 'Falls as 1/r', 'Only the inner current is enclosed.']),
      ],
      precheck: ask('What does I_enc mean in Ampère’s law?',
        ['The net current that passes through the loop', 'Opposite currents count with opposite signs.'],
        ['The current that flows along the loop', 'The loop is imaginary.'],
        ['The total current in the circuit', 'Only the part through the loop counts.'],
        ['The current in the nearest wire', 'It counts only if it passes through the loop.']),
      checkpoints: [
        ask('A solid wire of radius a carries a uniform current. Where is B equal to half its surface value?',
          ['At a/2 and at 2a', 'It grows as r inside and falls as 1/r outside.'],
          ['Only at a/2', 'The field outside also falls to half.'],
          ['Only at 2a', 'The field inside also passes half.'],
          ['At a/4 and at 4a', 'Those points have a quarter of the surface value.']),
        ask('A loop encloses 3 A into the page and 5 A out of the page. What is the line integral of B around it, counterclockwise?',
          ['μ₀(2 A)', 'Out of the page is positive for a counterclockwise loop.'],
          ['μ₀(8 A)', 'Opposite currents subtract.'],
          ['μ₀(−2 A)', 'That is for a clockwise loop.'],
          ['0', 'The currents aren’t equal.']),
      ],
      revisit: 'The line integral of B around a closed loop is vacuum permeability times the net enclosed current. Inside a uniform wire, B grows with r. Outside, it falls as one over r. In a hole, it is zero. For uneven current, integrate rings to find the enclosed current.',
    },
    {
      id: '12.4b', ced: '12.4.A.1, 12.4.A.3–4', title: 'Solenoids, Slabs and Maxwell’s Addition', minutes: 8,
      summary: 'A long solenoid has a uniform field inside and almost none outside. Fields of several conductors add as vectors. A changing electric field also makes a magnetic field.',
      body: String.raw`### A long solenoid
A **solenoid** is a long coil with $n$ turns for each meter. On this exam it is assumed to be very long: the field is **uniform inside** and **negligible outside**.

Choose a **rectangle** with one side of length $\ell$ inside, along the axis.
- Inside side: $B\ell$.
- Two short sides: zero, because $\vec{B}$ is perpendicular to them.
- Outside side: zero, because there is no field.

The rectangle encloses $n\ell$ turns, each with current $I$:

$$B\ell = \mu_0(n\ell)I \;\Rightarrow\; B_{\text{sol}} = \mu_0nI$$

The field doesn’t depend on the **radius** or on **where** you are inside.

**Direction:** curl your right fingers with the current, and your thumb gives the field. A solenoid acts like a bar magnet.`
        + '\n\n' + steps({
          title: 'A solenoid is 0.25 m long, has 500 turns and carries 1.5 A. Find the field inside.',
          steps: [
            { title: 'Turns for each meter', body: '$n = \\frac{500}{0.25} = 2{,}000$ per meter' },
            { title: 'Field', body: '$B = (4\\pi\\times10^{-7})(2{,}000)(1.5) = 3.8\\times10^{-3}$ T' },
          ],
          answer: '3.8 mT. Remember to use turns per meter, not the total number of turns.',
        })
        + String.raw`

### A flat slab
A wide slab of thickness $D$ carries a uniform current density $J$. By symmetry, $B$ is parallel to the faces, and it points in **opposite** directions on the two sides. Use a rectangle that is centered on the middle, with sides of length $w$ parallel to the faces:

$$B(2w) = \mu_0 I_{\text{enc}}$$

- **Outside:** $I_{\text{enc}} = JwD$, so $B = \mu_0JD/2$. It is the same at every distance.
- **Inside**, at a distance $y$ from the middle: $I_{\text{enc}} = Jw(2y)$, so $B = \mu_0Jy$.

### Superposition
Find each conductor’s field at the point, with its direction. Then add the vectors. You can also **subtract**: a wire with an off-center hole is a full wire plus a small wire with the opposite current.

### Maxwell’s addition
Ampère’s law isn’t complete. Between the plates of a charging capacitor there is no current, but there **is** a magnetic field. Maxwell added a term:

$$\oint \vec{B}\cdot d\vec{\ell} = \mu_0I_{\text{enc}} + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}$$

You don’t have to calculate with the new term. Know what it says: a **changing electric field** makes a **magnetic field**, just as a current does.`,
      blocks: [
        sort('What happens to the field in the middle of a long solenoid?', ['Doubles', 'Halves', 'Stays the same'],
          ['The current doubles.', 'Doubles', 'B is proportional to I.'],
          ['The radius doubles.', 'Stays the same', 'The radius isn’t in the formula.'],
          ['The coil is stretched to twice its length.', 'Halves', 'There are half as many turns per meter.'],
          ['A second, equal layer is wound on top in the same direction.', 'Doubles', 'There are twice as many turns per meter.'],
          ['Length and number of turns both double.', 'Stays the same', 'The number of turns per meter is unchanged.']),
        sort('Which law or idea fits best?', ['Ampère’s law', 'Biot–Savart law', 'Maxwell’s addition'],
          ['Field inside a very long solenoid', 'Ampère’s law', 'The symmetry makes the loop easy.'],
          ['Field at the center of a quarter circle', 'Biot–Savart law', 'No loop has a constant B here.'],
          ['Field between the plates of a charging capacitor', 'Maxwell’s addition', 'The electric field is changing.'],
          ['Field on the axis of a single loop', 'Biot–Savart law', 'There isn’t enough symmetry for Ampère’s law.'],
          ['Field inside a thick wire', 'Ampère’s law', 'Use a circular loop.']),
      ],
      precheck: ask('Which change makes the field inside a long solenoid stronger?',
        ['More turns for each meter', 'B is proportional to turns per meter.'],
        ['A larger radius', 'The radius doesn’t matter.'],
        ['Moving from the axis toward the wire', 'The field inside is uniform.'],
        ['A longer solenoid with the same number of turns', 'That lowers the turns per meter.']),
      checkpoints: [
        ask('Which part of the rectangular loop gives a nonzero line integral for a long solenoid?',
          ['Only the side inside, parallel to the axis', 'The field is along that side.'],
          ['All four sides', 'B is zero outside and perpendicular to the short sides.'],
          ['The two short sides', 'B is perpendicular to them.'],
          ['Only the side outside', 'The field there is negligible.']),
        ask('A capacitor is charging. Why is there a magnetic field between its plates?',
          ['The electric field there is changing', 'This is Maxwell’s addition to Ampère’s law.'],
          ['Charge jumps across the gap', 'No charge crosses an ideal capacitor.'],
          ['The plates are permanent magnets', 'They don’t have to be magnetic.'],
          ['The electric field there is constant', 'A constant electric field makes no magnetic field.']),
      ],
      revisit: 'Inside a long solenoid, the field is vacuum permeability times turns per meter times current, whatever the radius. Outside, it is about zero. A wide slab has a constant field outside. Add fields as vectors. A changing electric field also makes a magnetic field.',
    },
  ],
};

export default pack;
