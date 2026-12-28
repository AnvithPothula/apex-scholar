/**
 * AP Physics 2 Unit 12: Magnetism and Electromagnetism — study pack.
 *
 * Written against the AP Physics 2: Algebra-Based CED (topics 12.1–12.4) and
 * its boundary statement: the size of the magnetic force on a moving charge is
 * calculated only for 0°, 90° and 180°, and other angles are qualitative. The
 * equation sheet has no number of turns, so coils here are single loops.
 * Simulations, all original to Apex: magnet-force-lab, wire-field-lab,
 * flux-lab, induction-lab. The textbook map's partial match (inductors) isn't tested in
 * this course, so nothing is adapted.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const graph = (spec) => '```apex-graph\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: { preset } });

const pack = {
  slug: 'ap-physics-2/unit-12',
  subject: 'AP Physics 2: Algebra-Based',
  unit: 'Unit 12: Magnetism and Electromagnetism',
  examWeight: '12–15% of the exam',
  intro:
    'Moving charges make magnetic fields, and magnetic fields push on moving charges. A changing field can even make a current. ' +
    'Most of this unit is about direction, so keep your right hand free. On the exam, “because of the right-hand rule” is not a full answer: say which way the velocity, the field and the force point.',
  sections: [
    {
      id: '12.1a',
      ced: '12.1.A, 12.1.B.1–2, 12.1.B.4',
      title: 'Magnetic Fields and Poles',
      minutes: 6,
      summary:
        'Every magnet has a north and a south pole, and you can’t separate them. Field lines leave the north pole, enter the south pole and close up inside the magnet.',
      body: String.raw`### What a magnetic field does
A **magnetic field** $\vec{B}$ is a vector field. It tells you the force on **moving charges**, **currents** and **magnetic materials**. Its unit is the **tesla** (T).

### Poles always come in pairs
A magnet is a **dipole**: it has a **north** and a **south** pole. Cut a bar magnet in half, and you get two smaller magnets, each with both poles. A single pole (a **monopole**) has never been found.

- **Like** poles repel.
- **Opposite** poles attract.
- The field gets **weaker** with distance.

### Field lines
- **Outside** the magnet, lines go from **north to south**.
- **Inside**, they go from **south to north**.
- So every line is a **closed loop**. This is different from electric field lines, which start and end on charges.
- Lines that are close together mean a **strong** field.

### Compasses
A compass needle is a small dipole. It turns until it **lines up with the field**. Its north end points the way $\vec{B}$ points.

### Earth
Earth’s field looks roughly like the field of a dipole. The north end of a compass points toward the Arctic. Opposite poles attract, so the magnetic pole in the Arctic is a magnetic **south** pole.

### Where the field comes from
Magnetism comes from **charge that moves in circles or spins**. In a material, that is the motion of its electrons.`,
      blocks: [
        sort('Electric or magnetic field lines?', ['Electric field', 'Magnetic field', 'Both'],
          ['Lines can start on a single charge', 'Electric field', 'A positive charge alone makes an electric field.'],
          ['Every line is a closed loop', 'Magnetic field', 'There are no magnetic monopoles.'],
          ['Closer lines mean a stronger field', 'Both', 'This is how all field-line drawings work.'],
          ['A compass lines up with it', 'Magnetic field', 'The needle is a magnetic dipole.'],
          ['It is a vector field', 'Both', 'Each has a size and a direction at every point.']),
      ],
      precheck: ask('You cut a bar magnet in half. What do you have?',
        ['Two magnets, each with a north and a south pole', 'Poles always come in pairs.'],
        ['One north pole and one south pole', 'A single pole has never been found.'],
        ['Two pieces that aren’t magnetic', 'The dipoles inside are still lined up.'],
        ['Two north poles', 'Each piece has both kinds.']),
      checkpoints: [
        ask('Inside a bar magnet, which way does the magnetic field point?',
          ['From the south pole to the north pole', 'The lines close up inside the magnet.'],
          ['From the north pole to the south pole', 'That is the direction outside.'],
          ['There is no field inside', 'The field lines continue through the magnet.'],
          ['Out through the sides, away from the center', 'The lines run along the magnet inside.']),
        ask('You place a compass next to the middle of the long side of a bar magnet. Which way does its north end point?',
          ['Parallel to the magnet, toward its south end', 'Outside, the field runs from north to south.'],
          ['Straight at the magnet', 'The field beside the middle is parallel to the magnet.'],
          ['Toward the magnet’s north end', 'Like poles repel, and the field points the other way.'],
          ['Always toward the Arctic', 'Near a magnet, the magnet’s field is much stronger than Earth’s.']),
      ],
      revisit:
        'Magnets are dipoles, never single poles. Lines are closed loops: north to south outside, south to north inside. Compasses line up with the field. Earth’s magnetic south pole is in the Arctic.',
    },
    {
      id: '12.1b',
      ced: '12.1.B.3, 12.1.C',
      title: 'Magnetic Materials and Permeability',
      minutes: 5,
      summary:
        'Materials differ in how their tiny dipoles line up with an outside field. Iron, nickel and cobalt can stay magnetized. Permeability measures how strongly a material responds.',
      body: String.raw`### Three kinds of response
| Kind | In an outside field |
|---|---|
| **Ferromagnetic** | Lines up **strongly** and can **stay** lined up |
| **Paramagnetic** | Lines up **weakly**, then **loses** it |
| **Diamagnetic** | Lines up weakly **against** the field |

- **Ferromagnetic:** iron, nickel, cobalt. They have **domains**, regions where the dipoles already point the same way. An outside field makes the domains line up, and this can make a **permanent magnet**.
- **Paramagnetic:** aluminum, titanium, magnesium. When the field is removed, the dipoles go back to random directions.
- **Diamagnetic:** **all** materials have this effect. It is usually so weak that you don’t notice it.

### Why a paper clip sticks to a magnet
The magnet’s field lines up the domains in the iron. The clip becomes a magnet for a while, with the **opposite** pole nearest to the magnet. So it is **attracted**, whichever pole you bring close. This is **induced magnetism**.

### Permeability
**Magnetic permeability** $\mu$ measures how much a material becomes magnetized in an outside field.

- Empty space has a **constant** value, the **vacuum permeability** $\mu_0$:

$$\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$$

- For matter, $\mu$ is **not** a constant. It depends on the material, its temperature, its orientation and the strength of the field.

An iron core makes an electromagnet much stronger because iron’s permeability is far larger than $\mu_0$.`,
      blocks: [
        sort('What kind of behavior is it?', ['Ferromagnetic', 'Paramagnetic', 'Diamagnetic'],
          ['A nail stays magnetic after you stroke it with a magnet', 'Ferromagnetic', 'Its domains stay lined up.'],
          ['Aluminum is attracted very weakly, only while the field is on', 'Paramagnetic', 'The dipoles don’t stay lined up.'],
          ['Water is pushed away very weakly by a strong magnet', 'Diamagnetic', 'Its dipoles line up against the field.'],
          ['Cobalt in a permanent magnet', 'Ferromagnetic', 'Iron, nickel and cobalt are the examples to know.'],
          ['An effect that every material has', 'Diamagnetic', 'It is often hidden by a stronger effect.']),
      ],
      precheck: ask('Which metal can become a permanent magnet?',
        ['Nickel', 'Nickel is ferromagnetic, like iron and cobalt.'],
        ['Aluminum', 'It is paramagnetic.'],
        ['Titanium', 'It is paramagnetic.'],
        ['Magnesium', 'It is paramagnetic.']),
      checkpoints: [
        ask('Why can either pole of a magnet pick up an iron nail?',
          ['The field lines up the nail’s domains so that the opposite pole is nearest.', 'The nail becomes a magnet that is always attracted.'],
          ['The nail is already a permanent magnet.', 'Then one of the poles would repel it.'],
          ['The nail has a net electric charge.', 'This force is magnetic, and the nail is neutral.'],
          ['Iron contains only south poles.', 'Poles come in pairs.']),
        ask('Which statement about permeability is correct?',
          ['It is constant for empty space but can change for a material.', 'Temperature and field strength affect a material’s value.'],
          ['It is the same number for every material.', 'Iron’s is far larger than that of air.'],
          ['It measures how well a material conducts current.', 'That is conductivity.'],
          ['It is zero for empty space.', 'Empty space has the value of the vacuum permeability.']),
      ],
      revisit:
        'Ferromagnetic (iron, nickel, cobalt): strong and can stay. Paramagnetic (aluminum, titanium, magnesium): weak and temporary. Diamagnetic: all materials, weak, opposite. Vacuum permeability is a constant; a material’s isn’t.',
    },
    {
      id: '12.2a',
      ced: '12.2.A, 12.2.B.1–2',
      title: 'The Force on a Moving Charge',
      minutes: 9,
      summary:
        'A magnetic field pushes on a charge only if the charge moves across the field. The force is perpendicular to both the velocity and the field, so it bends the path.',
      body: String.raw`### The size of the force

$$F_B = qvB\sin\theta$$

$\theta$ is the angle between $\vec{v}$ and $\vec{B}$.

- Moving **along** the field (0° or 180°): **no force**.
- Moving **across** the field (90°): the **largest** force, $qvB$.
- **At rest**: no force.

The exam asks for numbers only at 0°, 90° and 180°. For other angles, know that the force is somewhere in between.

### The direction: right-hand rule
1. Point your **fingers** along $\vec{v}$.
2. **Curl** them toward $\vec{B}$. Turn your hand if you need to.
3. Your **thumb** points along the force on a **positive** charge.
4. For a **negative** charge, **reverse** the answer.

In drawings, **×** is a field **into** the page and **•** is a field **out of** the page.

### Circles
The force always points sideways, so it does **no work**. The speed stays the same and the path bends. In a uniform field, a charge that moves across it goes in a **circle**. The magnetic force is the centripetal force:

$$qvB = \frac{mv^2}{r} \quad\Rightarrow\quad r = \frac{mv}{qB}$$

A faster or heavier particle makes a **larger** circle. A stronger field makes a **smaller** one.

${steps({
        title: 'A proton moves at 2.0 × 10⁶ m/s across a 0.30 T field. Find the force and the radius.',
        steps: [
          { title: 'Force', body: 'The angle is 90°, so $F_B = qvB = (1.6\\times10^{-19})(2.0\\times10^{6})(0.30) = 9.6\\times10^{-14}$ N.' },
          { title: 'Set it equal to the centripetal force', body: '$qvB = \\frac{mv^2}{r}$, so $r = \\frac{mv}{qB}$.' },
          { title: 'Substitute', body: '$r = \\frac{(1.67\\times10^{-27})(2.0\\times10^{6})}{(1.6\\times10^{-19})(0.30)}$' },
          { title: 'Check the size', body: 'About 7 cm is a sensible size for a lab magnet.' },
        ],
        answer: '$F_B = 9.6\\times10^{-14}$ N and $r = 0.070$ m',
      })}

### A moving charge also makes a field
A moving charge makes its **own** magnetic field. The field is **stronger** if the charge is faster and **weaker** farther away. It is largest directly to the **side** of the motion. Point your right thumb along the velocity of a positive charge, and your fingers curl the way the field goes around.`,
      blocks: [
        sim('magnet-force-lab', 'circle'),
        sort('Which way is the force?', ['Up', 'Down', 'Left', 'Right', 'No force'],
          ['Proton moving right, field into the page', 'Up', 'Fingers right, curl into the page, thumb up.'],
          ['Electron moving right, field into the page', 'Down', 'Reverse the proton’s answer.'],
          ['Proton moving right, field out of the page', 'Down', 'Reversing the field reverses the force.'],
          ['Proton moving up, field into the page', 'Left', 'Fingers up, curl into the page, thumb left.'],
          ['Proton moving right, field to the right', 'No force', 'It moves along the field.'],
          ['Proton moving down, field into the page', 'Right', 'This is opposite to moving up.']),
      ],
      precheck: ask('A proton sits at rest in a strong magnetic field. What force does the field put on it?',
        ['None', 'With v = 0, qvB is zero.'],
        ['A force along the field', 'Magnetic forces are never along the field.'],
        ['A force that pushes it in a circle', 'It must already be moving.'],
        ['A force that depends on its mass', 'The force formula has no mass in it.']),
      checkpoints: [
        ask('A charge moves in a circle in a uniform magnetic field. Its speed doubles. What happens to the radius?',
          ['It doubles', 'r = mv/(qB), so r is proportional to v.'],
          ['It halves', 'That would happen if the field doubled.'],
          ['It becomes four times as large', 'The force also doubles, so only one factor of 2 is left.'],
          ['It stays the same', 'The time for one circle stays the same, but not the radius.']),
        ask('Why does a magnetic field never change the speed of a charge?',
          ['The force is always perpendicular to the velocity, so it does no work.', 'With no work, the kinetic energy stays the same.'],
          ['The force is always zero.', 'The force bends the path.'],
          ['The force points along the velocity.', 'Then the speed would change.'],
          ['The charge has no mass.', 'Charged particles have mass.']),
      ],
      revisit:
        'F = qvB sin θ: zero along the field, largest across it. Fingers v, curl to B, thumb F for a positive charge; reverse for negative. No work, constant speed. r = mv/(qB).',
    },
    {
      id: '12.2b',
      ced: '12.2.B.3–4',
      title: 'Electric and Magnetic Fields Together',
      minutes: 7,
      summary:
        'Electric and magnetic forces on a charge are independent, so add them as vectors. If they cancel, the charge goes straight. In a conductor, the magnetic force makes the Hall voltage.',
      body: String.raw`### Two separate forces
| | Electric force | Magnetic force |
|---|---|---|
| **Size** | $qE$ | $qvB$ (across the field) |
| **Direction** | Along $\vec{E}$ | Perpendicular to $\vec{B}$ and $\vec{v}$ |
| **At rest** | Still acts | Zero |
| **Work** | Can change the speed | None |

If both fields are present, find each force **alone** and then add them.

### A velocity selector
Let the fields be perpendicular, so that the two forces point in **opposite** directions. A charge goes straight if

$$qE = qvB \quad\Rightarrow\quad v = \frac{E}{B}$$

The charge $q$ **cancels**, and the mass never appears. So every particle with this speed goes straight, whatever its charge or mass.

- **Too fast:** $qvB$ is larger, and the magnetic force wins.
- **Too slow:** $qE$ is larger, and the electric force wins.

${steps({
        title: 'Plates make a 6.0 × 10⁴ V/m field. A 0.20 T field crosses it. What speed goes straight?',
        steps: [
          { title: 'Balance the forces', body: '$qE = qvB$' },
          { title: 'Cancel the charge', body: '$v = \\frac{E}{B} = \\frac{6.0\\times10^{4}}{0.20}$' },
        ],
        answer: '$v = 3.0\\times10^{5}$ m/s',
      })}

### The Hall effect
Send a current along a flat strip in a magnetic field that goes through its face.

1. The moving charges feel a **sideways** magnetic force.
2. They pile up along **one edge**.
3. That edge gets one sign of charge, and the other edge gets the opposite sign.
4. So there is a **potential difference** across the strip.

This is the **Hall effect**. The sign of the voltage shows whether the moving charges are positive or negative. In metals they are **electrons**.

The buildup stops when the electric force from the edges balances the magnetic force. It is a velocity selector that sets itself.`,
      blocks: [
        sim('magnet-force-lab', 'both'),
        sort('Which force is it?', ['Electric only', 'Magnetic only', 'Either one'],
          ['It acts on a charge at rest', 'Electric only', 'The magnetic force needs motion.'],
          ['It can speed a charge up', 'Electric only', 'Magnetic forces do no work.'],
          ['It is zero if the charge moves along the field', 'Magnetic only', 'sin 0° = 0.'],
          ['It reverses if the charge changes sign', 'Either one', 'Both are proportional to q.'],
          ['It can bend a path', 'Either one', 'Any sideways force bends a path.']),
      ],
      precheck: ask('A proton goes straight through crossed electric and magnetic fields. What can you conclude?',
        ['The two forces on it are equal and opposite', 'The net force is zero.'],
        ['Both fields are zero', 'The forces can cancel without being zero.'],
        ['The proton isn’t moving', 'It passes through.'],
        ['The magnetic force does work on it', 'Magnetic forces never do work.']),
      checkpoints: [
        ask('A velocity selector lets protons through at 3.0 × 10⁵ m/s. An electron enters at the same speed. What happens?',
          ['It also goes straight', 'v = E/B doesn’t depend on charge or mass.'],
          ['It curves the opposite way', 'Both forces reverse, so they still cancel.'],
          ['It curves more because it is lighter', 'With zero net force, mass doesn’t matter.'],
          ['It stops', 'No net force acts on it.']),
        ask('Current flows to the right in a metal strip, and the magnetic field points into the page. Which edge becomes negative?',
          ['The top edge', 'Electrons move left. The rule gives down for a positive charge, so electrons go up.'],
          ['The bottom edge', 'That is the edge that loses electrons.'],
          ['The left end', 'The buildup is sideways, not along the current.'],
          ['Neither edge', 'The magnetic force moves electrons to one side.']),
      ],
      revisit:
        'Find qE and qvB separately, then add. They cancel at v = E/B, for any charge and mass. Hall effect: charges pushed to one edge make a voltage across the strip, and its sign shows the sign of the carriers.',
    },
    {
      id: '12.3a',
      ced: '12.3.A',
      title: 'Magnetic Fields of Wires and Loops',
      minutes: 8,
      summary:
        'A long straight wire makes a field that circles around it. The field is proportional to the current and gets weaker as 1/r. Fields from several wires add as vectors.',
      body: String.raw`### A long straight wire

$$B = \frac{\mu_0 I}{2\pi r}$$

$r$ is the perpendicular distance from the wire. A useful shortcut is $\frac{\mu_0}{2\pi} = 2\times10^{-7}\ \text{T}\cdot\text{m/A}$.

- **Double the current**, and the field doubles.
- **Double the distance**, and the field is **half** as strong. It is $1/r$ and not $1/r^2$.

### The direction
Point your right **thumb** along the current. Your **fingers** curl the way the field circles the wire. The field is always **tangent** to a circle around the wire. It never points toward the wire, away from it or along it.

### A loop
At the center of a loop, the field points along its **axis**. Curl your fingers with the current, and your thumb shows the field.
- Counterclockwise current: field **out of** the page at the center.
- Clockwise current: field **into** the page.

### Two or more wires
Find each wire’s field **at the point**, with its direction. Then add the vectors.

${steps({
        title: 'Parallel wires 8.0 cm apart each carry 6.0 A the same way. Find B halfway and 4.0 cm outside one wire.',
        steps: [
          { title: 'Halfway: sizes', body: 'Each wire is 0.040 m away, so each gives $B = \\frac{(2\\times10^{-7})(6.0)}{0.040} = 3.0\\times10^{-5}$ T.' },
          { title: 'Halfway: directions', body: 'The point is on opposite sides of the two wires. The fields point in opposite directions, so the total is **zero**.' },
          { title: 'Outside: sizes', body: 'The near wire gives $3.0\\times10^{-5}$ T. The far wire is 0.120 m away and gives $1.0\\times10^{-5}$ T.' },
          { title: 'Outside: directions', body: 'The point is on the same side of both wires, so the fields point the same way and add.' },
        ],
        answer: '0 halfway, and $4.0\\times10^{-5}$ T outside',
      })}

### Lab: find $\mu_0$ with a wire
1. Hold the current in a long wire constant and measure it with an ammeter.
2. Measure $B$ with a magnetic field sensor at several distances $r$. Subtract the reading with the current off, because Earth’s field is there too.
3. Plot $B$ against $1/r$. The graph is a straight line with slope $\frac{\mu_0 I}{2\pi}$.`,
      blocks: [
        sim('wire-field-lab', 'one'),
        sort('What happens to B?', ['Doubles', 'Halves', 'Same size', 'Four times as large'],
          ['The current doubles', 'Doubles', 'B is proportional to I.'],
          ['The distance doubles', 'Halves', 'B is proportional to 1/r.'],
          ['The current and the distance both double', 'Same size', 'The two changes cancel.'],
          ['The current reverses', 'Same size', 'Only the direction changes.'],
          ['The current doubles and the distance halves', 'Four times as large', 'Each change doubles B.']),
      ],
      precheck: ask('A wire carries current straight toward you. How does its field circle, as you see it?',
        ['Counterclockwise', 'Thumb toward you, fingers curl counterclockwise.'],
        ['Clockwise', 'That is for current away from you.'],
        ['It points straight away from the wire', 'The field circles the wire.'],
        ['It points toward you', 'The field has no part along the wire.']),
      checkpoints: [
        ask('The field is 40 µT at 2.0 cm from a long wire. What is it at 8.0 cm?',
          ['10 µT', 'Four times the distance gives one quarter of the field.'],
          ['2.5 µT', 'That uses 1/r².'],
          ['20 µT', 'That is the value at 4.0 cm.'],
          ['160 µT', 'The field gets weaker with distance.']),
        ask('A loop in the plane of the page carries a clockwise current. Which way does the field point at its center?',
          ['Into the page', 'Curl your fingers clockwise, and your thumb points away from you.'],
          ['Out of the page', 'That is for counterclockwise current.'],
          ['Clockwise around the loop', 'That is the direction of the current.'],
          ['Zero field, because the sides cancel', 'Every part of the loop gives a field into the page there.']),
      ],
      revisit:
        'B = μ₀I/(2πr), and μ₀/2π = 2 × 10⁻⁷. Thumb along I, fingers curl with B. Loop: fingers with I, thumb shows B at the center. Several wires: find each field, then add vectors.',
    },
    {
      id: '12.3b',
      ced: '12.3.B',
      title: 'The Force on a Current-Carrying Wire',
      minutes: 7,
      summary:
        'A current is moving charge, so a magnetic field pushes on it with F = IℓB sin θ. Parallel currents attract, opposite currents repel, and a loop in a field turns like a motor.',
      body: String.raw`### The size of the force

$$F_B = I\ell B\sin\theta$$

- $\ell$ is the length of wire **inside** the field.
- $\theta$ is the angle between the **current** and $\vec{B}$. A wire **along** the field feels no force.

### The direction
Use the same right-hand rule. Point your **fingers** along the current, **curl** them toward $\vec{B}$, and your **thumb** shows the force. Current is defined as the flow of **positive** charge, so you never need to reverse.

${steps({
        title: 'A horizontal 0.50 m wire of mass 0.015 kg carries 4.0 A. What field holds it up?',
        steps: [
          { title: 'Balance the forces', body: 'The magnetic force must be up and equal to the weight: $I\\ell B = mg$.' },
          { title: 'Solve for B', body: '$B = \\frac{mg}{I\\ell} = \\frac{(0.015)(10)}{(4.0)(0.50)}$' },
          { title: 'Direction', body: 'If the current is to the right, the field must point into the page: fingers right, curl into the page, thumb up.' },
        ],
        answer: '$B = 0.075$ T',
      })}

### Two parallel wires
Wire 1 makes a field at wire 2, and that field pushes on wire 2.

$$F = I_2\ell B_1 = \frac{\mu_0 I_1 I_2 \ell}{2\pi r}$$

- Currents in the **same** direction **attract**.
- Currents in **opposite** directions **repel**.

This is the reverse of what charges do. The forces on the two wires are **equal and opposite**, even if one current is larger. That is Newton’s third law.

### How a motor works
Put a rectangular loop in a magnetic field. The current goes **one way** on one side and the **other way** on the opposite side. The two forces are opposite, so the net force is zero, but the loop **turns**. A motor reverses the current every half turn to keep it turning.`,
      blocks: [
        sim('wire-field-lab', 'two'),
        sort('Attract, repel or no force?', ['Attract', 'Repel', 'No force'],
          ['Two parallel wires, both currents up', 'Attract', 'Same direction attracts.'],
          ['Two parallel wires, one up and one down', 'Repel', 'Opposite directions repel.'],
          ['Two parallel wires, only one has a current', 'No force', 'A field with no current in it pushes on nothing.'],
          ['Two parallel wires, both currents reversed from up to down', 'Attract', 'They still go the same way.']),
      ],
      precheck: ask('When does a wire in a magnetic field feel no force, even with a current?',
        ['When it is parallel to the field', 'sin 0° = 0.'],
        ['When it is perpendicular to the field', 'That gives the largest force.'],
        ['When the current is large', 'More current gives more force.'],
        ['When the wire is long', 'More length in the field gives more force.']),
      checkpoints: [
        ask('A 0.20 m wire carries 3.0 A at a right angle to a 0.50 T field. What is the force?',
          ['0.30 N', '(3.0)(0.20)(0.50) = 0.30 N.'],
          ['1.5 N', 'That leaves out the length.'],
          ['0.10 N', 'That leaves out the current.'],
          ['0', 'The force is zero only if the wire is parallel to the field.']),
        ask('Wire 1 carries 10 A and wire 2 carries 2 A, parallel to each other. How do the forces on them compare?',
          ['They are equal in size', 'Newton’s third law. Each force depends on the product of both currents.'],
          ['The force on wire 1 is five times as large', 'Its larger current sits in a weaker field.'],
          ['The force on wire 2 is five times as large', 'It is in a stronger field but has less current.'],
          ['Only wire 2 feels a force', 'Both wires are in a field and have a current.']),
      ],
      revisit:
        'F = IℓB sin θ, with ℓ inside the field. Fingers I, curl to B, thumb F. Same-direction currents attract, opposite repel, always with equal forces. A loop in a field turns: a motor.',
    },
    {
      id: '12.4a',
      ced: '12.4.A.1–3',
      title: 'Magnetic Flux and Faraday’s Law',
      minutes: 9,
      summary:
        'Flux measures how much field goes through an area. A changing flux makes an emf. A large flux that stays the same makes nothing.',
      body: String.raw`### Magnetic flux

$$\Phi_B = BA\cos\theta$$

$\theta$ is the angle between $\vec{B}$ and the **area vector**, which is **perpendicular** to the surface. The unit is $\text{T}\cdot\text{m}^2$.

- Loop **facing** the field ($\theta = 0$): the flux is largest, $BA$.
- Loop **edge-on** ($\theta = 90°$): the flux is zero.
- The flux is **negative** if the field points against the area vector.

${graph({
        title: 'Flux through a loop as it turns',
        x: [0, 360],
        y: [-1.2, 1.2],
        xLabel: 'angle (degrees)',
        yLabel: 'flux (T·m²)',
        curves: [{ expr: 'B*A*cos(pi*x/180)', label: 'flux' }],
        params: { B: { min: 0, max: 1, value: 0.8, step: 0.1, label: 'Field B (T)' }, A: { min: 0.2, max: 1, value: 1, step: 0.1, label: 'Area A (m²)' } },
      })}

### Faraday’s law

$$|\mathcal{E}| = \left|\frac{\Delta\Phi_B}{\Delta t}\right|$$

The induced **emf** is how fast the flux **changes**. You can change the flux in three ways:
1. change the **field** $B$;
2. change the **area** $A$ inside the field;
3. **turn** the loop, which changes $\theta$.

On a graph of flux against time, the emf is the size of the **slope**.

${steps({
        title: 'A 0.020 m² loop faces a field that grows from 0.10 T to 0.50 T in 0.20 s. Find the emf.',
        steps: [
          { title: 'What changes?', body: 'Only $B$ changes, and $\\cos 0° = 1$. So $\\Delta\\Phi_B = A\\,\\Delta B$.' },
          { title: 'Change in flux', body: '$(0.020)(0.50 - 0.10) = 0.0080\\ \\text{T}\\cdot\\text{m}^2$' },
          { title: 'Divide by the time', body: '$|\\mathcal{E}| = \\frac{0.0080}{0.20}$' },
        ],
        answer: '$|\\mathcal{E}| = 0.040$ V',
      })}

### A loop crossing a field
First tilt a loop until its flux is zero. In the second simulation, a loop goes through a region with a field:
- **Entering:** the flux grows, so there is an emf.
- **Fully inside:** the flux is large but **constant**, so there is **no** emf.
- **Leaving:** the flux shrinks, so there is an emf with the **opposite** sign.

Double the speed, and the flux changes in half the time. The emf is **twice** as large but lasts **half** as long.`,
      blocks: [
        sim('flux-lab', 'flux'),
        sim('induction-lab', 'loop'),
        sort('Is there an induced emf?', ['Yes', 'No'],
          ['A loop sits still in a strong, steady field', 'No', 'The flux isn’t changing.'],
          ['A magnet moves toward a loop', 'Yes', 'The field through the loop grows.'],
          ['A loop turns in a steady field', 'Yes', 'The angle changes. This is a generator.'],
          ['A loop slides sideways inside a large uniform field', 'No', 'B, A and the angle all stay the same.'],
          ['The current in a nearby wire is switched off', 'Yes', 'The field through the loop drops to zero.']),
      ],
      precheck: ask('What makes an induced emf in a loop?',
        ['A changing magnetic flux', 'Faraday’s law is about the rate of change.'],
        ['A large magnetic flux', 'A large flux that is constant gives no emf.'],
        ['Any magnetic field', 'It must change, or the loop must move or turn.'],
        ['A large resistance', 'Resistance affects the current and not the emf.']),
      checkpoints: [
        ask('The plane of a loop is parallel to the magnetic field. What is the flux through it?',
          ['Zero', 'The field runs along the surface, so none goes through.'],
          ['BA', 'That is for a loop that faces the field.'],
          ['−BA', 'That is for a field opposite to the area vector.'],
          ['BA/2', 'cos 90° is 0, not one half.']),
        ask('The flux through a loop grows steadily from 0 to 6.0 mT·m² in 3.0 s, and then stays at 6.0 mT·m². What is the emf at t = 5.0 s?',
          ['0', 'The flux is constant then, so its slope is zero.'],
          ['2.0 mV', 'That is the emf during the first 3.0 s.'],
          ['1.2 mV', 'That divides by 5.0 s, but use the slope at that moment.'],
          ['6.0 mV', 'That is the value of the flux, not its rate of change.']),
      ],
      revisit:
        'Flux = BA cos θ, with θ measured from the area vector. emf = size of ΔΦ/Δt, the slope of flux against time. Change B, A or the angle. Constant flux gives no emf.',
    },
    {
      id: '12.4b',
      ced: '12.4.A.4–5',
      title: 'Lenz’s Law and the Rod on Rails',
      minutes: 9,
      summary:
        'The induced current makes a field that opposes the change in flux. For a rod sliding on rails, the emf is Bℓv, and the magnetic force always resists the motion.',
      body: String.raw`### Lenz’s law

$$\mathcal{E} = -\frac{\Delta\Phi_B}{\Delta t}$$

The minus sign means that the induced current’s own field **opposes the change** in flux. It doesn’t always oppose the field.

### Four steps for the direction
1. Which way does the **outside field** go through the loop?
2. Is the flux **growing or shrinking**?
3. The induced field points **against** the outside field if the flux grows, and **with** it if the flux shrinks.
4. Curl your right hand so that your **thumb** points along the **induced** field inside the loop. Your fingers show the current.

${steps({
        title: 'A magnet’s north pole moves toward a loop from your side. Which way is the current, as you see it?',
        steps: [
          { title: 'Outside field', body: 'Field lines leave the north pole, so the field goes through the loop **away from you**.' },
          { title: 'Change', body: 'The magnet gets closer, so this flux **grows**.' },
          { title: 'Induced field', body: 'It opposes the growth, so it points **toward you**.' },
          { title: 'Right hand', body: 'Thumb toward you, and the fingers curl counterclockwise.' },
        ],
        answer: 'Counterclockwise. The loop’s near side acts like a north pole and repels the magnet.',
      })}

### Why it must oppose
If the current **helped** the change, the magnet would speed up by itself and the current would grow forever. Lenz’s law is **conservation of energy**.

### A rod on rails
A rod of length $\ell$ slides at speed $v$ on two rails. The area grows by $\ell v\,\Delta t$, so

$$\mathcal{E} = B\ell v$$

The current in the rod is in a magnetic field, so there is a force $F = I\ell B$ on it. It always points **against the motion**.

${steps({
        title: 'A 0.25 m rod moves at 3.0 m/s in a 0.40 T field. The circuit has 0.60 Ω. Find I, F and the power.',
        steps: [
          { title: 'emf', body: '$\\mathcal{E} = B\\ell v = (0.40)(0.25)(3.0) = 0.30$ V' },
          { title: 'Current', body: '$I = \\frac{0.30}{0.60} = 0.50$ A' },
          { title: 'Force to keep it moving', body: '$F = I\\ell B = (0.50)(0.25)(0.40) = 0.050$ N' },
          { title: 'Check with energy', body: 'Pulling power: $Fv = (0.050)(3.0) = 0.15$ W. Heat in the resistor: $I^2R = (0.50)^2(0.60) = 0.15$ W. They match.' },
        ],
        answer: '$I = 0.50$ A, $F = 0.050$ N, $P = 0.15$ W',
      })}

### Everyday uses
- **Generator:** turning a coil in a field makes an emf.
- **Induction stove:** a changing field makes currents in the **pan**, and the pan’s resistance heats it. The glass isn’t a conductor, so it gets hot only from the pan.`,
      blocks: [
        sim('induction-lab', 'rod'),
        sort('Which way is the induced current?', ['Clockwise', 'Counterclockwise', 'No current'],
          ['Field into the page, getting stronger', 'Counterclockwise', 'The induced field points out of the page.'],
          ['Field into the page, getting weaker', 'Clockwise', 'The induced field points into the page to keep the flux up.'],
          ['Field out of the page, getting stronger', 'Clockwise', 'The induced field points into the page.'],
          ['Field out of the page, staying the same', 'No current', 'The flux isn’t changing.'],
          ['Field out of the page, and the loop is pulled out of it', 'Counterclockwise', 'The flux shrinks, so the induced field points out of the page.']),
      ],
      precheck: ask('What does the field of an induced current oppose?',
        ['The change in flux', 'That is Lenz’s law.'],
        ['The outside field, always', 'If the flux shrinks, the induced field points the same way as the outside field.'],
        ['The resistance of the loop', 'Resistance only limits the current.'],
        ['Gravity', 'Gravity has nothing to do with this law.']),
      checkpoints: [
        ask('A rod slides on rails at a constant speed. Someone doubles the speed. What happens to the force needed to pull it?',
          ['It doubles', 'emf and current double, and F = IℓB.'],
          ['It stays the same', 'The current depends on the speed.'],
          ['It becomes four times as large', 'The power becomes four times as large, not the force.'],
          ['It halves', 'A faster rod has a larger emf.']),
        ask('You drop a magnet through a copper pipe. It falls much more slowly than a wooden block. Why?',
          ['The changing flux makes currents in the pipe that oppose the motion.', 'Copper conducts, so induced currents push back on the magnet.'],
          ['Copper is ferromagnetic and sticks to the magnet.', 'Copper isn’t attracted in that way.'],
          ['The magnet weighs less inside the pipe.', 'Its weight is the same.'],
          ['The pipe’s flux is constant.', 'It changes as the magnet passes.']),
      ],
      revisit:
        'Lenz: the induced field opposes the change in flux. Growing: against the outside field. Shrinking: with it. Rod on rails: emf = Bℓv, the force resists the motion, and pulling power equals heat.',
    },
  ],
};

export default pack;
