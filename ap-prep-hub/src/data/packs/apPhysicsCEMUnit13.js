/**
 * AP Physics C: Electricity and Magnetism Unit 13: Electromagnetic Induction
 * — study pack.
 *
 * Written against the AP Physics C: E&M CED (topics 13.1–13.6). Topics 13.2
 * and 13.5 are split. Follows the boundary statement: the speed of light is
 * stated from Maxwell's equations, never derived.
 * Where Physics 2 Unit 12 covers the same idea, this pack adds the calculus:
 * Φ = ∫B·dA, emf = −dΦ/dt, and the LR and LC differential equations.
 * Simulations: flux-lab, induction-lab, lr-lab, lc-lab. lr-lab grew out of
 * rc-lab, which is adapted from Circuits 1, so the pack credits that book.
 * Its chapters on inductors (the map's partial match) weren't used.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-c-electricity-and-magnetism/unit-13',
  subject: 'AP Physics C: Electricity and Magnetism',
  unit: 'Unit 13: Electromagnetic Induction',
  examWeight: '10–20% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Circuits 1',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/circuits/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The resistor and inductor simulation is adapted from its Capacitor Charging MicroSim.',
    },
  ],
  intro:
    'A magnetic field that changes makes an electric field. That one idea gives you generators, braking magnets, inductors and light. ' +
    'Most of the unit is one habit: write the flux as a function of time, and then take its derivative. The circuits at the end use the same differential equations you met with capacitors and springs.',
  sections: [
    {
      id: '13.1', ced: '13.1.A', title: 'Magnetic Flux', minutes: 8,
      summary: 'Flux measures how much magnetic field goes through a surface. For a uniform field it is BA cos θ. If the field changes across the surface, you integrate.',
      body: String.raw`### A uniform field through a flat surface
$$\Phi_B = \vec{B}\cdot\vec{A} = BA\cos\theta$$

- The **area vector** $\vec{A}$ is **perpendicular** to the surface.
- $\theta$ is the angle between the field and the **area vector**, not between the field and the surface.
- The unit is the **weber**: 1 Wb = 1 T·m².

### The sign
The dot product gives the sign. Flux is **positive** when the field goes through along the area vector, and **negative** when it goes through against it.
- For a **closed** surface, the area vector points **outward**.
- For an **open** surface, such as a loop, you **choose** a side. Then keep that choice.

### A field that isn’t uniform
Add up small pieces:

$$\Phi_B = \int \vec{B}\cdot d\vec{A}$$

Cut the surface into strips so that $B$ is **the same everywhere on one strip**. Next to a long wire, that means thin strips **parallel to the wire**.`
        + '\n\n' + steps({
          title: 'A long wire carries I. A rectangle beside it has length ℓ along the wire and reaches from a to b. Find the flux.',
          steps: [
            { title: 'Pick a strip', body: 'At a distance $r$ from the wire, take a strip of length $\\ell$ and width $dr$. Its area is $dA = \\ell\\,dr$.' },
            { title: 'Field on the strip', body: '$B = \\frac{\\mu_0 I}{2\\pi r}$, perpendicular to the rectangle' },
            { title: 'Integrate', body: '$\\Phi_B = \\int_a^b \\frac{\\mu_0 I}{2\\pi r}\\,\\ell\\,dr = \\frac{\\mu_0 I\\ell}{2\\pi}\\ln\\frac{b}{a}$' },
            { title: 'Try numbers', body: 'With $I = 10$ A, $\\ell = 0.10$ m, $a = 2.0$ cm and $b = 8.0$ cm: $(2\\times10^{-7})(10)(0.10)\\ln 4 = 2.8\\times10^{-7}$ Wb' },
          ],
          answer: 'The flux depends on the ratio b/a, not on the width alone.',
        })
        + String.raw`

### Try it
Tilt the loop until no field goes through it. Then keep turning and watch the sign.`,
      blocks: [
        sim('flux-lab', 'flux'),
        sort('A flat loop lies in the page. Its area vector points out of the page. What is the flux?', ['Positive', 'Negative', 'Zero'],
          ['The field points out of the page.', 'Positive', 'The field and the area vector point the same way.'],
          ['The field points into the page.', 'Negative', 'The angle is 180°, and its cosine is −1.'],
          ['The field points to the right.', 'Zero', 'The field runs along the loop, so none goes through.'],
          ['The field makes 120° with the area vector.', 'Negative', 'The cosine of 120° is −0.5.'],
          ['The field makes 30° with the area vector.', 'Positive', 'The cosine of 30° is positive.']),
      ],
      precheck: ask('A 0.40 T field makes a 30° angle with the plane of a loop. The area is 0.050 m². What is the size of the flux?',
        ['0.010 Wb', 'The angle to the area vector is 60°, so the flux is (0.40)(0.050)(0.50).'],
        ['0.017 Wb', 'This uses cos 30°, but 30° is the angle to the plane.'],
        ['0.020 Wb', 'That is BA, for a field perpendicular to the loop.'],
        ['0', 'That would need a field that runs along the plane.']),
      checkpoints: [
        ask('You want the flux through a rectangle beside a long straight wire. Which strips should you use?',
          ['Thin strips parallel to the wire', 'Every point on such a strip is equally far from the wire, so B is constant on it.'],
          ['Thin strips perpendicular to the wire', 'B changes along each of these strips.'],
          ['Thin rings around the wire', 'Rings don’t lie in the rectangle.'],
          ['No strips: use B at the middle times the area', 'B isn’t a straight-line function of distance, so this is only an estimate.']),
        ask('A rectangle lies beside a long wire. Its length and its distances to the wire (near side and far side) all double. What happens to the flux?',
          ['It doubles', 'The length doubles, and ln(b/a) stays the same.'],
          ['It stays the same', 'The logarithm is unchanged, but the length is outside it.'],
          ['It becomes 4 times as large', 'The area is 4 times as large, but the field is weaker there.'],
          ['It halves', 'The field halves at each matching point, but the area is 4 times as large.']),
      ],
      revisit: 'Flux = BA cos θ, with θ measured from the area vector, which is perpendicular to the surface. If B changes across the surface, integrate over strips where B is constant. Beside a long wire you get a logarithm.',
    },
    {
      id: '13.2a', ced: '13.2.A.1', title: 'Faraday’s Law', minutes: 10,
      summary: 'An emf appears when the flux changes. Its size is the rate of change of the flux. A coil with N loops has N times the emf.',
      body: String.raw`### The law
$$\mathcal{E} = -\frac{d\Phi_B}{dt} = -\frac{d(\vec{B}\cdot\vec{A})}{dt}$$

The size of the emf is the **slope** of flux against time. A large flux that stays the same makes **nothing**. The minus sign gives the direction, which is the next section.

### Three ways to change the flux
| What changes | Size of the emf |
|---|---|
| the **field** | $A\cos\theta\,\left\lvert\dfrac{dB}{dt}\right\rvert$ |
| the **area** | $B\cos\theta\,\left\lvert\dfrac{dA}{dt}\right\rvert$ |
| the **angle** | $BA\,\left\lvert\dfrac{d(\cos\theta)}{dt}\right\rvert$ |

If two of them change at once, use the product rule on the whole flux.

### Many loops
Each loop of a coil or solenoid has the same emf, and they add:

$$|\mathcal{E}_{\text{sol}}| = N\left|\frac{d\Phi_B}{dt}\right|$$

Here $\Phi_B$ is the flux through **one** loop.`
        + '\n\n' + steps({
          title: 'A coil has 50 loops of area 0.020 m², facing a field B = 0.30t² (T, s). Its resistance is 4.0 Ω. Find I at 2.0 s.',
          steps: [
            { title: 'Flux through one loop', body: '$\\Phi_B = BA = (0.30t^2)(0.020) = 0.0060t^2$' },
            { title: 'Take the derivative', body: '$\\frac{d\\Phi_B}{dt} = 0.012t$, which is $0.024$ Wb/s at $t = 2.0$ s' },
            { title: 'Multiply by the loops', body: '$|\\mathcal{E}| = 50(0.024) = 1.2$ V' },
            { title: 'Ohm’s law', body: '$I = \\frac{1.2}{4.0} = 0.30$ A' },
          ],
          answer: '0.30 A. Put t = 2.0 s in after the derivative, never before.',
        })
        + String.raw`

### A coil that turns
Turn a coil at a steady angular speed $\omega$. Its angle is $\theta = \omega t$, so

$$\Phi_B = BA\cos\omega t$$

$$\mathcal{E} = NBA\omega\sin\omega t$$

The largest emf is $NBA\omega$. It comes when the flux is **zero**, because that is where the flux changes fastest. This is a generator.

### Try it
Play the coil and compare the two graphs. Then double the turns per second.`,
      blocks: [
        sim('flux-lab', 'spin'),
        sort('What is the emf like?', ['Zero', 'Constant, not zero', 'Changing'],
          ['A loop sits still in a strong, steady field.', 'Zero', 'The flux is large, but it doesn’t change.'],
          ['The field through a fixed loop is B = 3t.', 'Constant, not zero', 'The derivative of 3t is a constant.'],
          ['The field through a fixed loop is B = 5t².', 'Changing', 'The derivative is 10t.'],
          ['A loop turns steadily in a uniform field.', 'Changing', 'The emf is a sine function of time.'],
          ['A loop slides along inside a wide uniform field.', 'Zero', 'The same flux goes through it all the time.'],
          ['A rod slides along two rails at constant speed.', 'Constant, not zero', 'The area grows at a constant rate.']),
      ],
      precheck: ask('The field through a 0.10 m² loop rises steadily from 0.20 T to 0.80 T in 0.30 s. The loop faces the field. What is the emf?',
        ['0.20 V', 'The flux changes by 0.060 Wb in 0.30 s.'],
        ['0.060 V', 'That is the change in flux. Divide it by the time.'],
        ['2.0 V', 'That is dB/dt. Multiply it by the area.'],
        ['0.27 V', 'This uses the final flux instead of the change.']),
      checkpoints: [
        ask('A coil turns steadily in a uniform field. When is the size of the emf largest?',
          ['When the flux through it is zero', 'The flux graph is steepest where it crosses zero.'],
          ['When the flux through it is largest', 'The flux graph is flat there, so the emf is zero.'],
          ['When the area vector points along the field', 'That is where the flux is largest.'],
          ['It is always the same size', 'The emf follows a sine curve.']),
        ask('A generator coil is turned twice as fast. What happens to its largest emf?',
          ['It doubles', 'The largest emf is NBAω.'],
          ['It stays the same', 'The largest flux stays the same, but it changes twice as fast.'],
          ['It becomes 4 times as large', 'ω appears only once.'],
          ['It halves', 'The time for one turn halves, not the emf.']),
      ],
      revisit: 'The size of the emf is N times the rate of change of the flux through one loop. Write the flux as a function of time first, then take the derivative, then put in the time. A turning coil gives NBAω sin ωt.',
    },
    {
      id: '13.2b', ced: '13.2.A.2', title: 'Lenz’s Law', minutes: 7,
      summary: 'The induced current makes its own field, and that field opposes the change in flux. Three steps and a right-hand rule give the direction.',
      body: String.raw`### What the minus sign means
The induced current makes a magnetic field that **opposes the change** in flux. It doesn’t always oppose the outside field.

### Three steps
1. Which way does the **outside field** go through the loop?
2. Is that flux **growing or shrinking**?
3. If it is growing, the induced field points **against** the outside field. If it is shrinking, the induced field points **the same way**.

Then point your **right thumb** along the induced field inside the loop. Your **fingers** curl the way the current goes.

| Outside field | Flux | Induced field | Current, as you see it |
|---|---|---|---|
| out of the page | grows | into the page | clockwise |
| out of the page | shrinks | out of the page | counterclockwise |
| into the page | grows | out of the page | counterclockwise |
| into the page | shrinks | into the page | clockwise |

### Why it must be so
If the induced field helped the change, the flux would grow by itself, and so would the current. That would give you energy for nothing. Lenz’s law is **conservation of energy**.

If you push a magnet toward a ring, the ring pushes back. The work you do becomes the electrical energy.

### An open loop
Cut the ring. The flux still changes, so there is still an **emf** across the gap. But no current can flow, so there is no force on the magnet.`
        + '\n\n' + steps({
          title: 'A long wire carries a growing current up the page. A loop lies to its right. Which way is the loop’s current?',
          steps: [
            { title: 'Outside field', body: 'Right thumb up the page. To the right of the wire, the field points **into** the page.' },
            { title: 'Growing or shrinking?', body: 'The current grows, so the flux into the page grows.' },
            { title: 'Induced field', body: 'It opposes the growth, so it points **out of** the page.' },
            { title: 'Right-hand rule', body: 'Thumb out of the page: your fingers curl **counterclockwise**.' },
          ],
          answer: 'Counterclockwise. If the wire’s current were steady, there would be no current in the loop.',
        }),
      blocks: [
        sort('Which way does the current go in a loop that lies in the page?', ['Clockwise', 'Counterclockwise', 'No current'],
          ['The field points out of the page and grows.', 'Clockwise', 'The induced field points into the page.'],
          ['The field points into the page and grows.', 'Counterclockwise', 'The induced field points out of the page.'],
          ['The field points out of the page and shrinks.', 'Counterclockwise', 'The induced field also points out of the page.'],
          ['The field points into the page and shrinks.', 'Clockwise', 'The induced field also points into the page.'],
          ['The field out of the page is strong and steady.', 'No current', 'The flux doesn’t change.'],
          ['The field out of the page is steady, and the loop is squeezed smaller.', 'Counterclockwise', 'The flux out of the page shrinks, so the induced field points out.']),
      ],
      precheck: ask('You push the north end of a magnet toward a closed copper ring. What does the ring do?',
        ['It pushes the magnet away', 'The ring’s near side acts as a north end, which opposes the approach.'],
        ['It pulls the magnet closer', 'Then the magnet would speed up with no work done.'],
        ['Nothing, because copper isn’t magnetic', 'Copper isn’t a magnet, but it carries the induced current.'],
        ['It pushes only if the magnet stops inside', 'With the magnet at rest, the flux doesn’t change.']),
      checkpoints: [
        ask('The north end of a magnet moves toward a ring. You look at the ring from the magnet’s side. Which way is the current?',
          ['Counterclockwise', 'The magnet’s field points away from you and grows, so the induced field points toward you.'],
          ['Clockwise', 'That would add to the growing flux.'],
          ['There is no current', 'The flux changes as the magnet gets closer.'],
          ['It alternates many times each second', 'It keeps one direction while the magnet approaches.']),
        ask('A strong magnet falls slowly through a copper pipe. Why?',
          ['Currents in the pipe oppose the change in flux and push the magnet up', 'The energy the magnet loses heats the copper.'],
          ['Copper is attracted to magnets', 'Copper isn’t ferromagnetic.'],
          ['The magnet’s weight gets smaller inside the pipe', 'Gravity doesn’t change.'],
          ['The magnetic field pushes on the magnet’s charge', 'The magnet has no net charge.']),
      ],
      revisit: 'Find the outside field, decide whether its flux grows or shrinks, and choose the induced field that opposes the change. Then use the right-hand rule: thumb along the induced field, fingers along the current. A cut loop has an emf but no current.',
    },
    {
      id: '13.2c', ced: '13.2.A.3–4', title: 'Induced Electric Fields and Maxwell’s Equations', minutes: 8,
      summary: 'A changing magnetic flux makes an electric field, even in empty space. Together, Maxwell’s equations describe all of electromagnetism, light included.',
      body: String.raw`### What pushes the charges?
If the loop is at rest, no magnetic force can start its charges moving. There must be an **electric** field. That is **Maxwell’s third equation**, Faraday’s law in full:

$$\mathcal{E} = \oint \vec{E}\cdot d\vec{\ell} = -\frac{d\Phi_B}{dt}$$

The wire isn’t needed. A changing flux makes this electric field in **empty space** too.

### It isn’t like the field of charges
| | From charges | From a changing flux |
|---|---|---|
| **Field lines** | start and end on charges | closed loops |
| **Work around a closed path** | zero | not zero |
| **Electric potential** | works | doesn’t work |`
        + '\n\n' + steps({
          title: 'A long solenoid of radius R = 0.040 m has a field that grows at 2.0 T/s. Find E at 0.020 m and 0.080 m from its axis.',
          steps: [
            { title: 'Choose a circle', body: 'By symmetry, $E$ has the same size all along a circle around the axis: $\\oint \\vec{E}\\cdot d\\vec{\\ell} = E(2\\pi r)$.' },
            { title: 'Inside', body: 'The flux is $B\\pi r^2$, so $E(2\\pi r) = \\pi r^2\\frac{dB}{dt}$ and $E = \\frac{r}{2}\\frac{dB}{dt}$.' },
            { title: 'Outside', body: 'Only the solenoid has flux: $B\\pi R^2$. So $E = \\frac{R^2}{2r}\\frac{dB}{dt}$.' },
            { title: 'Numbers', body: 'Inside: $\\frac{0.020}{2}(2.0) = 0.020$ V/m. Outside: $\\frac{(0.040)^2}{2(0.080)}(2.0) = 0.020$ V/m.' },
          ],
          answer: '0.020 V/m at both. E grows in proportion to r inside, and falls as 1/r outside, where B itself is about zero.',
        })
        + String.raw`

### All four together
| Equation | It says |
|---|---|
| **Gauss’s law** | charges make electric fields |
| **Gauss’s law for magnetism** | there are no single magnetic poles |
| **Faraday’s law** | a changing magnetic field makes an electric field |
| **Ampère’s law** with Maxwell’s addition | currents and changing electric fields make magnetic fields |

### Light
Look at the last two. A changing $\vec{B}$ makes an $\vec{E}$, and a changing $\vec{E}$ makes a $\vec{B}$. Together they travel as an **electromagnetic wave**. In free space its speed is constant:

$$c = \frac{1}{\sqrt{\varepsilon_0\mu_0}} = 3.0\times10^{8}\ \text{m/s}$$

You need to know this result, but you **don’t** have to derive it.`,
      blocks: [
        sort('Which electric field does it describe?', ['From charges', 'From a changing flux', 'Both'],
          ['Its lines end on negative charges.', 'From charges', 'Induced field lines have no ends.'],
          ['Its lines are closed loops.', 'From a changing flux', 'Nothing starts or stops them.'],
          ['It pushes on a charge at rest.', 'Both', 'Every electric field does that.'],
          ['It does no net work around a closed path.', 'From charges', 'That is why potential works for it.'],
          ['It can drive a current around a ring that has no battery.', 'From a changing flux', 'The work around the ring is the emf.']),
      ],
      precheck: ask('A magnetic field in empty space is getting stronger. There is no wire. What else is there?',
        ['An electric field that forms closed loops', 'A changing flux makes an electric field with or without a wire.'],
        ['Nothing, because an emf needs a wire', 'The wire only lets a current flow.'],
        ['An electric field that starts on positive charges', 'There are no charges here.'],
        ['A current in the empty space', 'A current needs moving charge.']),
      checkpoints: [
        ask('A ring surrounds a long solenoid without touching it. The field at the ring itself is about zero. Why is there an emf when the solenoid’s current changes?',
          ['The flux through the area inside the ring changes', 'Faraday’s law uses the flux through the loop, not the field at the wire.'],
          ['There can’t be an emf there', 'The flux through the ring does change.'],
          ['Charges jump from the solenoid to the ring', 'They don’t touch.'],
          ['The ring is always moving', 'The ring is at rest.']),
        ask('What do Maxwell’s equations say about electromagnetic waves in free space?',
          ['They all travel at the same constant speed', 'The speed depends only on two constants of free space.'],
          ['Waves with a higher frequency travel faster', 'Frequency isn’t in the formula for the speed.'],
          ['They need charges all along their path', 'They travel through empty space.'],
          ['They have an electric field but no magnetic field', 'Each changing field makes the other.']),
      ],
      revisit: 'A changing magnetic flux makes an electric field in closed loops, even without a wire. The integral of E around a loop is the emf. Inside a solenoid E grows with r, and outside it falls as 1/r. The speed of light is $\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$.',
    },
    {
      id: '13.3', ced: '13.3.A', title: 'Induced Currents and Magnetic Forces', minutes: 11,
      summary: 'A loop with an induced current feels a magnetic force from the field that made it. The force opposes the motion, so Newton’s second law gives exponentials and terminal speeds.',
      body: String.raw`### A rod on rails
A rod of length $\ell$ slides at speed $v$ on rails joined by a resistance $R$. The field $B$ is perpendicular to the rails. The area grows by $\ell v$ each second, so:

$$\mathcal{E} = B\ell v \qquad I = \frac{B\ell v}{R}$$

The field then pushes on that current:

$$F = I\ell B = \frac{B^2\ell^2 v}{R}$$

The force points **against the motion**. It is proportional to the **speed**.

### Where the forces act
Only the parts of a loop that are **inside** the field feel a force.
- A loop that is **entering or leaving** has one side across the motion in the field. That side is pulled back.
- A loop **completely inside** a uniform field has no change in flux. It has no current and feels no force.
- The forces can also **turn** a loop, because they can make a torque.

### Energy
To keep the rod moving at constant speed, you must pull with a force $F$. Your power is $Fv$, and all of it goes into the resistor as $I^2R$.`
        + '\n\n' + steps({
          title: 'A 0.20 m rod moves at 3.0 m/s in a 0.50 T field. The circuit has 0.15 Ω. Find the current, the force and the power.',
          steps: [
            { title: 'emf', body: '$B\\ell v = (0.50)(0.20)(3.0) = 0.30$ V' },
            { title: 'Current', body: '$I = \\frac{0.30}{0.15} = 2.0$ A' },
            { title: 'Force', body: '$I\\ell B = (2.0)(0.20)(0.50) = 0.20$ N, against the motion' },
            { title: 'Power', body: '$Fv = (0.20)(3.0) = 0.60$ W, and $I^2R = (2.0)^2(0.15) = 0.60$ W' },
          ],
          answer: '2.0 A, 0.20 N and 0.60 W. The two powers match, as energy conservation says they must.',
        })
        + String.raw`

### Newton’s second law
**Let the rod go.** The magnetic force is the only force along the rails:

$$m\frac{dv}{dt} = -\frac{B^2\ell^2}{R}v$$

The rate of change of $v$ is proportional to $v$ itself, so the speed falls exponentially:

$$v = v_0e^{-t/\tau} \qquad \tau = \frac{mR}{B^2\ell^2}$$

**Pull with a constant force** or let a loop fall. It speeds up until the magnetic force balances the pull. Then it has a **terminal speed**.`
        + '\n\n' + steps({
          title: 'A 0.010 kg square loop with sides of 0.20 m and 0.050 Ω falls out of a 0.50 T field. Find its terminal speed.',
          steps: [
            { title: 'Balance the forces', body: 'Only the top side is still in the field: $\\frac{B^2\\ell^2v}{R} = mg$' },
            { title: 'Solve', body: '$v = \\frac{mgR}{B^2\\ell^2}$' },
            { title: 'Substitute', body: '$\\frac{(0.010)(10)(0.050)}{(0.50)^2(0.20)^2} = \\frac{0.0050}{0.010} = 0.50$ m/s, using $g = 10$ m/s²' },
          ],
          answer: '0.50 m/s, if the loop is long enough to reach it. A loop with less resistance falls more slowly.',
        }),
      blocks: [
        sim('induction-lab', 'loop'),
        sim('induction-lab', 'rod'),
        sort('A rod slides on rails. What happens to the magnetic force on it?', ['Doubles', 'Becomes 4 times as large', 'Halves', 'Becomes zero'],
          ['The speed doubles.', 'Doubles', 'v appears once in the formula.'],
          ['The field doubles.', 'Becomes 4 times as large', 'The current doubles, and so does the force on each ampere.'],
          ['The rails are moved twice as far apart, with the same resistance.', 'Becomes 4 times as large', 'The emf doubles, and so does the length that is pushed.'],
          ['The resistance doubles.', 'Halves', 'The current halves.'],
          ['A rail is cut between the resistor and the rod.', 'Becomes zero', 'There is an emf but no current.']),
      ],
      precheck: ask('A square loop moves at constant velocity. All of it is inside a uniform field. What is the magnetic force on the loop?',
        ['Zero, because no current is induced', 'The flux doesn’t change while the loop is completely inside.'],
        ['Against the motion', 'That happens only while the loop is entering or leaving.'],
        ['Along the motion', 'An induced current never helps the motion that causes it.'],
        ['Zero, because the forces on two large currents cancel', 'There is no current at all.']),
      checkpoints: [
        ask('A square loop is pulled out of a field at constant velocity. Where does the net magnetic force act?',
          ['On the side across the motion that is still inside, against the motion', 'The forces on the other two sides inside the field cancel.'],
          ['On the side that is already outside, against the motion', 'There is no field out there.'],
          ['On all four sides equally', 'Only the parts inside the field feel a force.'],
          ['On the side that is still inside, along the motion', 'The force always opposes the motion.']),
        ask('A rod on rails is given a push and let go. There is no friction. How does its speed change?',
          ['It falls exponentially, fast at first', 'The force is proportional to the speed.'],
          ['It falls along a straight line to zero', 'That needs a constant force.'],
          ['It stays constant', 'The induced current makes a force on the rod.'],
          ['It goes back and forth', 'Nothing pulls the rod back.']),
        ask('A rod on rails is pulled with a constant force. The resistance is doubled. What happens to the terminal speed?',
          ['It doubles', 'The terminal speed is FR/(B²ℓ²).'],
          ['It halves', 'With more resistance there is less current, so the rod must go faster to balance the pull.'],
          ['It stays the same', 'The magnetic force at each speed changes.'],
          ['It becomes 4 times as large', 'R appears only once.']),
      ],
      revisit: 'emf = Bℓv, then I = emf/R, then F = IℓB against the motion. Only the parts inside the field feel a force. The force is proportional to the speed, so a free rod slows exponentially and a pulled one reaches a terminal speed.',
    },
    {
      id: '13.4', ced: '13.4.A', title: 'Inductance', minutes: 8,
      summary: 'A coil opposes changes in its own current. Inductance measures how strongly. An inductor stores energy in its magnetic field.',
      body: String.raw`### A coil against itself
The current in a coil makes flux through the same coil. If the current changes, so does the flux, and an emf opposes the change:

$$\mathcal{E}_i = -L\frac{dI}{dt}$$

- $L$ is the **inductance**, in **henries** (H). 1 H = 1 V·s/A.
- An **inductor** opposes a **change** in current. It doesn’t oppose a steady current.
- A straight wire is treated as having **zero** inductance.

### A solenoid
$$L_{\text{sol}} = \frac{\mu_{\text{core}}N^2A}{\ell}$$

Only the shape and the core matter, **not the current**. The number of turns is squared because more turns make more field, **and** that field goes through more turns.`
        + '\n\n' + steps({
          title: 'Derive the inductance of a solenoid with an air core.',
          steps: [
            { title: 'Field inside', body: '$B = \\mu_0\\frac{N}{\\ell}I$' },
            { title: 'Flux through one loop', body: '$\\Phi_B = BA = \\frac{\\mu_0NA}{\\ell}I$' },
            { title: 'Faraday’s law for N loops', body: '$|\\mathcal{E}| = N\\frac{d\\Phi_B}{dt} = \\frac{\\mu_0N^2A}{\\ell}\\frac{dI}{dt}$' },
            { title: 'Compare with L dI/dt', body: '$L = \\frac{\\mu_0N^2A}{\\ell}$' },
            { title: 'Try numbers', body: '500 turns, $4.0\\times10^{-4}$ m² and 0.25 m: $\\frac{(4\\pi\\times10^{-7})(500)^2(4.0\\times10^{-4})}{0.25} = 5.0\\times10^{-4}$ H' },
          ],
          answer: 'About 0.50 mH. An iron core would make it much larger.',
        })
        + String.raw`

### Which way is the emf?
- Current **growing**: the emf points **against** the current.
- Current **falling**: the emf points **along** the current and tries to keep it going.

### Energy
$$U_L = \tfrac12LI^2$$

The energy is in the **magnetic field**. When the current falls, the energy can go to a **resistor** as thermal energy, or to a **capacitor**. The total is conserved.`
        + '\n\n' + steps({
          title: 'The current in a 0.20 H inductor falls steadily from 3.0 A to zero in 0.010 s. Find the emf and the energy it gives up.',
          steps: [
            { title: 'Rate of change', body: '$\\left|\\frac{dI}{dt}\\right| = \\frac{3.0}{0.010} = 300$ A/s' },
            { title: 'emf', body: '$L\\left|\\frac{dI}{dt}\\right| = (0.20)(300) = 60$ V, along the current' },
            { title: 'Energy', body: '$\\frac12(0.20)(3.0)^2 = 0.90$ J' },
          ],
          answer: '60 V and 0.90 J. The faster the current falls, the larger the emf.',
        }),
      blocks: [
        sort('What happens to the inductance of a solenoid?', ['Becomes 4 times as large', 'Doubles', 'Halves', 'Stays the same'],
          ['Twice as many turns in the same length', 'Becomes 4 times as large', 'N is squared.'],
          ['Twice the cross-sectional area', 'Doubles', 'L is proportional to A.'],
          ['Twice the radius', 'Becomes 4 times as large', 'The area is 4 times as large.'],
          ['The same turns stretched to twice the length', 'Halves', 'The length is in the bottom of the fraction.'],
          ['Twice the current', 'Stays the same', 'Current isn’t in the formula.'],
          ['Twice the turns and twice the length', 'Doubles', 'N² gives 4, and the length gives one half.']),
      ],
      precheck: ask('What does an inductor oppose?',
        ['A change in its current', 'The emf is proportional to dI/dt.'],
        ['Any current at all', 'That is what a resistor does. An ideal inductor lets a steady current through.'],
        ['A steady voltage', 'With a steady voltage across it, its current grows steadily.'],
        ['The motion of the coil', 'The coil doesn’t have to move.']),
      checkpoints: [
        ask('A steady 4.0 A runs through an ideal 0.50 H inductor. What is the potential difference across it?',
          ['0', 'The current isn’t changing, so dI/dt = 0.'],
          ['2.0 V', 'That is LI. The emf uses the rate of change of the current.'],
          ['4.0 V', 'The number 4.0 is the energy in joules, ½LI².'],
          ['8.0 V', 'This divides the current by the inductance.']),
        ask('Current runs from left to right through an inductor and is getting smaller. Which end is at the higher potential?',
          ['The right end', 'The inductor acts like a battery that keeps pushing the current to the right.'],
          ['The left end', 'That would be true if the current were growing.'],
          ['Neither, because the inductor is ideal', 'Ideal means no resistance. There is still an emf.'],
          ['The end nearer the battery', 'Only the change in current matters.']),
      ],
      revisit: 'The emf of an inductor is −L dI/dt. It opposes the change, so a steady current gives no emf. For a solenoid, L = μN²A/ℓ, whatever the current. The stored energy is ½LI², in the magnetic field.',
    },
    {
      id: '13.5a', ced: '13.5.A.2–3, 13.5.A.4.ii', title: 'LR Circuits: Current That Grows', minutes: 10,
      summary: 'With a battery, a resistor and an inductor, the current rises exponentially toward its final value. The time constant is L/R.',
      body: String.raw`### The differential equation
Kirchhoff’s loop rule for a battery, a resistor and an inductor in series:

$$\mathcal{E} = IR + L\frac{dI}{dt}$$

The battery’s voltage is shared. As the current grows, the resistor takes more, which leaves less for the inductor. So the current grows more and more slowly.`
        + '\n\n' + steps({
          title: 'Solve ℰ = IR + L dI/dt for a current that starts at zero.',
          steps: [
            { title: 'Separate', body: '$\\frac{dI}{\\mathcal{E}/R - I} = \\frac{R}{L}\\,dt$' },
            { title: 'Integrate from 0', body: '$-\\ln\\frac{\\mathcal{E}/R - I}{\\mathcal{E}/R} = \\frac{R}{L}t$' },
            { title: 'Undo the logarithm', body: '$\\frac{\\mathcal{E}}{R} - I = \\frac{\\mathcal{E}}{R}e^{-Rt/L}$' },
            { title: 'Solve for I', body: '$I = \\frac{\\mathcal{E}}{R}\\left(1 - e^{-Rt/L}\\right)$' },
          ],
          answer: 'The final value is ℰ/R, as if the inductor were a plain wire.',
        })
        + String.raw`

### The time constant
$$\tau = \frac{L}{R_{\text{eq}}}$$

- After one $\tau$, the current has about **63%** of its final value.
- If the current kept its **first** rate of change, it would reach the final value in exactly one $\tau$.
- More resistance means a **shorter** time constant. For a capacitor, it is the other way around.

### The other graphs
| Quantity | At the start | Long after |
|---|---|---|
| **Current** | 0 | $\mathcal{E}/R$ |
| **Resistor’s voltage** | 0 | $\mathcal{E}$ |
| **Inductor’s voltage** | $\mathcal{E}$ | 0 |
| **Energy stored** | 0 | $\frac12L(\mathcal{E}/R)^2$ |

The inductor’s voltage falls as $\mathcal{E}e^{-t/\tau}$.`
        + '\n\n' + steps({
          title: 'A 12 V battery is connected to 4.0 Ω and 2.0 H in series. Describe the current.',
          steps: [
            { title: 'Final value', body: '$\\frac{12}{4.0} = 3.0$ A' },
            { title: 'Time constant', body: '$\\frac{2.0}{4.0} = 0.50$ s' },
            { title: 'First rate of change', body: 'At $t = 0$ the inductor has all 12 V: $\\frac{dI}{dt} = \\frac{12}{2.0} = 6.0$ A/s' },
            { title: 'At 0.50 s', body: '$3.0(1 - e^{-1}) = 1.9$ A' },
            { title: 'Final energy', body: '$\\frac12(2.0)(3.0)^2 = 9.0$ J' },
          ],
          answer: 'It rises from 0 toward 3.0 A with a time constant of 0.50 s. Check: 6.0 A/s for 0.50 s is 3.0 A.',
        })
        + String.raw`

### Try it
The simulation starts with these numbers. Play it, and then look at all three graphs.`,
      blocks: [
        sim('lr-lab', 'on'),
        sort('The switch has just closed in a series LR circuit. How large is each quantity?', ['Zero', 'As large as it ever gets'],
          ['Current', 'Zero', 'The current in an inductor can’t jump.'],
          ['Voltage across the inductor', 'As large as it ever gets', 'It has all of the battery’s voltage.'],
          ['Voltage across the resistor', 'Zero', 'There is no current in it yet.'],
          ['Rate of change of the current', 'As large as it ever gets', 'It is the inductor’s voltage divided by L.'],
          ['Energy stored in the inductor', 'Zero', 'It is ½LI², and I is zero.']),
      ],
      precheck: ask('A switch closes and connects a battery to a resistor and an inductor in series. What is the current right after that?',
        ['Zero', 'The current in the inductor can’t change in an instant.'],
        ['The battery’s emf divided by R', 'That is the value long after.'],
        ['Half of its final value', 'It has to start from zero.'],
        ['Larger than its final value', 'It never goes above the final value.']),
      checkpoints: [
        ask('The resistance in a series LR circuit is doubled. The battery stays the same. What happens to the time constant and the final current?',
          ['Both halve', 'The time constant is L/R, and the final current is ℰ/R.'],
          ['Both double', 'R is in the bottom of both fractions.'],
          ['The time constant doubles, and the final current halves', 'That is what happens in an RC circuit.'],
          ['The time constant halves, and the final current stays the same', 'The final current also depends on R.']),
        ask('A 12 V battery is connected to a resistor and an inductor. What is the voltage across the inductor after one time constant?',
          ['4.4 V', 'It has fallen to 37% of 12 V.'],
          ['7.6 V', 'That is the resistor’s voltage, 63% of 12 V.'],
          ['6.0 V', 'One time constant isn’t a half-life.'],
          ['0', 'That takes many time constants.']),
      ],
      revisit: 'Start from $\\mathcal{E} = IR + L\\frac{dI}{dt}$. The current rises as $\\frac{\\mathcal{E}}{R}(1 - e^{-t/\\tau})$ with $\\tau = L/R$. The inductor’s voltage starts at $\\mathcal{E}$ and falls to zero. One time constant gets you 63% of the way.',
    },
    {
      id: '13.5b', ced: '13.5.A.1, 13.5.A.3.iv, 13.5.A.4', title: 'LR Circuits: Decay and Branches', minutes: 10,
      summary: 'Without the battery, the inductor keeps the current going while the resistor uses up its energy. In any circuit, ask how the inductor acts just after a change and long after it.',
      body: String.raw`### Take the battery away
Suppose the current is $I_0$, and the battery is replaced by a plain wire. The loop rule becomes

$$0 = IR + L\frac{dI}{dt}$$

and its solution is

$$I = I_0e^{-t/\tau} \qquad \tau = \frac{L}{R_{\text{eq}}}$$

- After one $\tau$, about **37%** of the current is left.
- The current keeps its **direction**.
- The resistor turns the stored energy into **thermal energy**. The energy depends on $I^2$, so after one $\tau$ only about 14% is left.

### Two questions for any circuit
| When | How the inductor acts |
|---|---|
| **Just after** a change, with no current before | like a **break** in the wire |
| **Just after** a change, with a current $I_0$ before | keeps the current at $I_0$ |
| **Long after** a change | like a **plain wire** |

You never need the differential equation for these. Redraw the circuit with the break or the wire, and use the rules for resistors.`
        + '\n\n' + steps({
          title: 'A 12 V battery, a switch and 4.0 Ω feed 6.0 Ω and an ideal 2.0 H inductor in parallel. Follow the currents.',
          steps: [
            { title: 'Just after the switch closes', body: 'The inductor is a break. The current is $\\frac{12}{4.0+6.0} = 1.2$ A, all through the 6.0 Ω.' },
            { title: 'Long after', body: 'The inductor is a plain wire, so it takes all the current: $\\frac{12}{4.0} = 3.0$ A. The 6.0 Ω has none.' },
            { title: 'Just after the switch opens', body: 'The inductor keeps 3.0 A. Its only path is through the 6.0 Ω, so the voltage there is $(3.0)(6.0) = 18$ V.' },
            { title: 'Then it decays', body: 'The inductor now sees only 6.0 Ω: $\\tau = \\frac{2.0}{6.0} = 0.33$ s' },
            { title: 'Energy', body: '$\\frac12(2.0)(3.0)^2 = 9.0$ J becomes thermal energy in the 6.0 Ω' },
          ],
          answer: 'For a moment, the 6.0 Ω has 18 V, more than the battery’s 12 V. The inductor supplies whatever voltage keeps its current going.',
        })
        + String.raw`

### Sparks
Open a switch in a circuit with a large inductor, and the current has to stop very quickly. Then $L\,dI/dt$ is huge, and a spark can jump across the switch.

### Try it
Run the decay, and look at the inductor’s voltage. Why is it negative?`,
      blocks: [
        sim('lr-lab', 'off'),
        sort('How does an ideal inductor act?', ['Like a break in the wire', 'Like a plain wire', 'Like a battery'],
          ['A switch has just closed, and there was no current before.', 'Like a break in the wire', 'The current stays zero for an instant.'],
          ['The switch has been closed for a very long time.', 'Like a plain wire', 'The current is steady, so there is no emf.'],
          ['The battery has just been taken out of the loop.', 'Like a battery', 'It keeps pushing the current.'],
          ['The current through it is falling.', 'Like a battery', 'Its emf points along the current.'],
          ['The current through it is steady.', 'Like a plain wire', 'With no change in current, the voltage is zero.']),
      ],
      precheck: ask('A steady 2.0 A runs through an inductor. The battery is suddenly replaced by a plain wire. What is the current right after that?',
        ['2.0 A in the same direction', 'The current in an inductor can’t jump.'],
        ['2.0 A in the opposite direction', 'The inductor keeps the current going the way it was.'],
        ['0', 'It falls to zero only after a long time.'],
        ['0.74 A', 'That is the value after one time constant.']),
      checkpoints: [
        ask('Just after a switch closes, how should you redraw an inductor that had no current?',
          ['As a break in the wire', 'Its current is still zero.'],
          ['As a plain wire', 'That is correct only long after.'],
          ['As a capacitor', 'An inductor stores energy in a magnetic field instead.'],
          ['As a resistor equal to L', 'Inductance isn’t resistance, and the units differ.']),
        ask('A decaying LR circuit starts with 8.0 J in its inductor. About how much energy has the resistor turned into thermal energy after a very long time?',
          ['8.0 J', 'All the stored energy goes to the resistor.'],
          ['5.1 J', 'This takes 63%, which applies to the current after one time constant.'],
          ['4.0 J', 'Nothing keeps the other half.'],
          ['0', 'The current in the resistor heats it.']),
      ],
      revisit: 'Decay: $I = I_0e^{-t/\\tau}$, with 37% left after one $\\tau$, and all the energy heats the resistor. Just after a change, the inductor keeps its old current: a break if that was zero. Long after, it is a plain wire. Use the resistance that the inductor sees to find τ.',
    },
    {
      id: '13.6', ced: '13.6.A', title: 'LC Circuits', minutes: 10,
      summary: 'A charged capacitor and an inductor trade energy back and forth. The charge follows the same equation as a mass on a spring, with ω = 1/√(LC).',
      body: String.raw`### Energy first
Connect a capacitor with charge $Q$ to an ideal inductor. There is no resistor, so the total energy is constant:

$$\frac{Q^2}{2C} = \frac{q^2}{2C} + \frac12LI^2$$

The current is largest when the capacitor is **empty**. Then all the energy is in the inductor:

$$\frac12LI_{\max}^2 = \frac{Q^2}{2C} \qquad I_{\max} = \frac{Q}{\sqrt{LC}}$$

The empty capacitor isn’t the end. The inductor keeps the current going, and that charges the capacitor **the other way around**.

### The differential equation
The loop rule gives

$$\frac{d^2q}{dt^2} = -\frac{1}{LC}q$$

This is **simple harmonic motion**. Compare it with $\frac{d^2x}{dt^2} = -\frac{k}{m}x$:

$$\omega = \frac{1}{\sqrt{LC}} \qquad T = 2\pi\sqrt{LC}$$

If the capacitor starts full, $q = Q\cos\omega t$.

| Mass on a spring | LC circuit |
|---|---|
| position $x$ | charge $q$ |
| velocity $v$ | current $I$ |
| mass $m$ | inductance $L$ |
| spring constant $k$ | $1/C$ |
| kinetic energy | $\frac12LI^2$ |
| spring energy | $q^2/2C$ |`
        + '\n\n' + steps({
          title: 'A 100 μF capacitor at 10 V is connected to an ideal 10 mH inductor. Find the largest current and when it first happens.',
          steps: [
            { title: 'Charge', body: '$Q = CV = (1.0\\times10^{-4})(10) = 1.0\\times10^{-3}$ C' },
            { title: 'Angular frequency', body: '$\\omega = \\frac{1}{\\sqrt{(0.010)(1.0\\times10^{-4})}} = 1{,}000$ rad/s' },
            { title: 'Largest current', body: '$I_{\\max} = \\omega Q = (1{,}000)(1.0\\times10^{-3}) = 1.0$ A' },
            { title: 'Period', body: '$T = \\frac{2\\pi}{1{,}000} = 6.3$ ms' },
            { title: 'When?', body: 'The capacitor is first empty after a quarter of a cycle: $1.6$ ms' },
          ],
          answer: '1.0 A after 1.6 ms.',
        })
        + '\n\n' + steps({
          title: 'You have several known capacitors and an unknown inductor. Which graph gives you L from a straight line?',
          steps: [
            { title: 'What to measure', body: 'Connect each capacitor to the inductor in turn, and measure the period $T$.' },
            { title: 'Square the formula', body: '$T = 2\\pi\\sqrt{LC}$ becomes $T^2 = (4\\pi^2L)\\,C$' },
            { title: 'Choose the axes', body: 'Plot $T^2$ against $C$. The slope is $4\\pi^2L$.' },
          ],
          answer: 'Divide the slope of T² against C by 4π² to get L.',
        })
        + String.raw`

### Try it
Pause at the moment the capacitor is empty. Where is the energy, and what is the current?`,
      blocks: [
        sim('lc-lab'),
        sort('When is it true in an LC circuit?', ['When the capacitor is full', 'When the capacitor is empty'],
          ['The current is zero.', 'When the capacitor is full', 'The charge is turning around, like a mass at the end of its swing.'],
          ['The current is largest.', 'When the capacitor is empty', 'All the energy is in the inductor.'],
          ['All the energy is in the electric field.', 'When the capacitor is full', 'The current is zero, so ½LI² is zero.'],
          ['The voltage across the inductor is zero.', 'When the capacitor is empty', 'It equals the capacitor’s voltage, q/C.'],
          ['The current changes fastest.', 'When the capacitor is full', 'The inductor has the largest voltage then.']),
        order('Half a cycle', 'Put half a cycle of an LC circuit in order. Start with a full capacitor.',
          'The capacitor is full, and the current is zero.',
          'The charge falls, and the current grows.',
          'The capacitor is empty, and the current is largest.',
          'The capacitor charges the other way around, and the current falls.',
          'The capacitor is full the other way around, and the current is zero.'),
      ],
      precheck: ask('A charged capacitor is connected to an ideal inductor. There is no resistance. What does the current do?',
        ['It goes back and forth without dying out', 'The energy moves between the two and is never lost.'],
        ['It falls exponentially to zero', 'That needs a resistor to use up the energy.'],
        ['It rises to a constant value', 'Nothing supplies a steady current here.'],
        ['It stops as soon as the capacitor is empty', 'The inductor keeps the current going.']),
      checkpoints: [
        ask('The inductance of an LC circuit is made 4 times as large. What happens to the time for one cycle?',
          ['It doubles', 'The period is 2π√(LC), and the square root of 4 is 2.'],
          ['It becomes 4 times as large', 'L is under a square root.'],
          ['It halves', 'That is what happens to the frequency.'],
          ['It stays the same', 'Both L and C set the period.']),
        ask('An LC circuit has 8.0 mJ in total. At one moment the inductor has 6.0 mJ. How much charge is on the capacitor then?',
          ['Half of the largest charge', 'The capacitor has a quarter of the energy, and energy depends on the charge squared.'],
          ['A quarter of the largest charge', 'That is the share of the energy, not of the charge.'],
          ['Three quarters of the largest charge', 'That is the inductor’s share of the energy.'],
          ['None', 'Then the inductor would have all 8.0 mJ.']),
      ],
      revisit: 'Energy moves between q²/2C and ½LI². The charge oscillates as Q cos ωt with ω = 1/√(LC). The current is zero when the capacitor is full and largest, Q/√(LC), when it is empty. It works like a mass on a spring.',
    },
  ],
};

export default pack;
