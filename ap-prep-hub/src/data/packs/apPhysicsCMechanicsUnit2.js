/**
 * AP Physics C: Mechanics Unit 2: Force and Translational Dynamics — study
 * pack.
 *
 * Written against the AP Physics C: Mechanics CED (effective Fall 2024,
 * topics 2.1–2.10). Boundary statements followed: free-body diagrams show
 * forces, never components; the shell theorem is used but not proved; springs
 * are combined in series or in parallel, not both at once; Kepler's first and
 * second laws are left out. g = 10 m/s² and every number was recomputed.
 *
 * Simulations: planet-lab (2.6), drag-lab (2.9) and loop-lab (2.10) are Apex
 * components written for this pack. incline-lab (2.7) is shared with AP
 * Physics 1 Unit 2 and was rebuilt from Dan McCreary's Introduction to
 * Physics (CC BY-NC-SA 4.0); see `credits`.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);

const pack = {
  slug: 'ap-physics-c-mechanics/unit-2',
  subject: 'AP Physics C: Mechanics',
  unit: 'Unit 2: Force and Translational Dynamics',
  examWeight: '20–25% of the exam',
  intro:
    'Unit 1 described motion. This unit explains it. Newton’s laws are the same ones as in AP Physics 1, but now forces can change with time, speed or position, so you ' +
    'will set up integrals and solve a differential equation. You will also find centers of mass, use the shell theorem and combine springs.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The incline simulation is rebuilt from its inclined-plane and static friction MicroSims.',
    },
  ],
  sections: [
    {
      id: '2.1',
      ced: '2.1.A–B',
      title: 'Systems and Center of Mass',
      minutes: 7,
      summary:
        'A system can be treated as one object at its center of mass. For separate objects, use a weighted average. For a solid with changing density, integrate: find the total mass, then divide $\\int x\\,dm$ by it.',
      body: String.raw`### Systems
A **system** is the set of objects you choose to study. If what happens inside doesn't matter for the question, treat the system as a single object at its **center of mass**.

### Separate objects

$$x_{cm} = \frac{\sum m_i x_i}{\sum m_i}$$

If the mass is spread symmetrically, the center of mass is on the line of symmetry.

### Solids with changing density
Cut the object into tiny pieces of mass $dm$ and add them up:

$$x_{cm} = \frac{\int x\,dm}{\int dm}$$

For a thin rod, use the **linear mass density** $\lambda$, the mass per unit length:

$$\lambda = \frac{dm}{dx} \quad\Rightarrow\quad dm = \lambda\,dx$$

The bottom integral is just the total mass, $M = \int \lambda\,dx$.

` + steps({
        title: 'A 2 m rod has density λ = 3x (kg/m), where x is measured from the left end. Find its center of mass.',
        steps: [
          { title: 'Find the total mass', body: '$M = \\int_0^2 3x\\,dx = \\left[\\tfrac{3}{2}x^2\\right]_0^2 = 6$ kg' },
          { title: 'Find the top integral', body: '$\\int_0^2 x(3x)\\,dx = \\left[x^3\\right]_0^2 = 8$ kg·m' },
          { title: 'Divide', body: '$x_{cm} = \\dfrac{8}{6} = 1.33$ m' },
        ],
        answer: '1.33 m from the left end. The rod is heavier on the right, so the answer should be past the middle (1 m), and it is.',
      }),
      precheck: {
        question: 'A 2 kg mass is at x = 0 and a 3 kg mass is at x = 5 m. Where is the center of mass?',
        choices: ['3 m', '2.5 m', '2 m', '15 m'],
        answer: 0,
        explanations: [
          'Correct. $x_{cm} = (0 + 15)/5 = 3$ m.',
          'Incorrect. That is the midpoint, which works only for equal masses.',
          'Incorrect. The center of mass is closer to the larger mass.',
          'Incorrect. Divide by the total mass.',
        ],
      },
      checkpoints: [
        {
          question: 'A 1 m rod has λ = 6x² (kg/m), with x measured from the left end. Where is its center of mass?',
          choices: ['0.75 m', '0.5 m', '0.67 m', '1.5 m'],
          answer: 0,
          explanations: [
            'Correct. $M = \\int_0^1 6x^2dx = 2$ kg and $\\int_0^1 6x^3dx = 1.5$, so $x_{cm} = 0.75$ m.',
            'Incorrect. That is for a uniform rod.',
            'Incorrect. That is the answer when λ is proportional to $x$, not $x^2$.',
            'Incorrect. Divide by the mass. This point isn’t even on the rod.',
          ],
        },
        {
          question: 'Two skaters on frictionless ice push off each other. What happens to the center of mass of the pair?',
          choices: [
            'Its motion doesn’t change, because the pushes are internal',
            'It moves toward the lighter skater',
            'It speeds up in the direction of the stronger skater’s push',
            'It moves toward the heavier skater',
          ],
          answer: 0,
          explanations: [
            'Correct. Only a net external force can accelerate the center of mass.',
            'Incorrect. The lighter skater moves faster, which exactly balances the smaller mass.',
            'Incorrect. The two pushes are equal and opposite.',
            'Incorrect. The weighted average of their positions stays put.',
          ],
        },
      ],
      revisit: '$x_{cm} = \\frac{\\sum m_ix_i}{\\sum m_i} = \\frac{\\int x\\,dm}{\\int dm}$, with $dm = \\lambda\\,dx$. Symmetry puts it on the line of symmetry. Internal forces never move it.',
    },
    {
      id: '2.2–2.3',
      ced: '2.2.A–B, 2.3.A',
      title: 'Free-Body Diagrams and Newton’s Third Law',
      minutes: 7,
      summary:
        'A force is an interaction between two objects. A free-body diagram shows every outside force on one object as an arrow from a dot. Forces come in equal and opposite pairs that act on different objects. In an ideal string, tension is the same everywhere.',
      body: String.raw`### Drawing a free-body diagram
1. Draw a dot for the object or system.
2. Draw one straight arrow from the dot for each outside force, pointing the way it pushes or pulls.
3. Label each arrow: $F_g$, $F_N$, $F_f$, $F_T$.

On the exam:
- Draw **forces only**. Don't draw components, velocity, or "$ma$."
- Two forces in the same direction go **side by side**, not on top of each other.
- Tilt your axes so that one of them points along the acceleration. For a ramp, that means along the surface.

### Newton's third law

$$\vec{F}_{A\text{ on }B} = -\vec{F}_{B\text{ on }A}$$

The two forces in a pair:
- have equal size and opposite direction
- are the same kind of force
- act on **different** objects, so they never cancel

The normal force and the weight of a book on a table are **not** a pair. Both act on the book.

### Strings and pulleys
| Model | Meaning |
|---|---|
| Ideal string | No mass, doesn't stretch. The tension is the **same** all along it. |
| Ideal pulley | No mass, no friction. It only changes the direction of the string. |
| String with mass | The tension **can change** along it, because each piece needs its own net force. |`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Third-law pair, or not?',
            buckets: ['A third-law pair', 'Not a pair'],
            items: [
              { label: 'Earth pulls a ball down; the ball pulls Earth up', bucket: 0, why: 'The same kind of force between the same two objects.' },
              { label: 'Weight of a book down; normal force on the book up', bucket: 1, why: 'Both forces act on the book.' },
              { label: 'A bat pushes a ball; the ball pushes the bat', bucket: 0, why: 'Equal sizes, even though the ball accelerates much more.' },
              { label: 'A rope pulls a box right; friction pulls the box left', bucket: 1, why: 'Both act on the box, and they come from different objects.' },
              { label: 'A tire pushes the road back; the road pushes the tire forward', bucket: 0, why: 'This is the pair that moves a car.' },
              { label: 'The two tensions on a hanging sign held by two ropes', bucket: 1, why: 'Both act on the sign.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A book rests on a table. What is the third-law pair of Earth’s gravitational pull on the book?',
        choices: [
          'The book’s gravitational pull on Earth',
          'The table’s normal force on the book',
          'The book’s push on the table',
          'The friction between the book and the table',
        ],
        answer: 0,
        explanations: [
          'Correct. Swap the two objects and keep the kind of force the same.',
          'Incorrect. That also acts on the book, so it can’t be the pair.',
          'Incorrect. Its pair is the table’s push on the book.',
          'Incorrect. There is no friction here, and it isn’t gravity.',
        ],
      },
      checkpoints: [
        {
          question: 'A 1 kg rope pulls a 3 kg block across a frictionless floor. You pull the free end of the rope with 12 N. What is the tension where the rope meets the block?',
          choices: ['9 N', '12 N', '3 N', '10.5 N'],
          answer: 0,
          explanations: [
            'Correct. $a = 12/4 = 3$ m/s², and the block needs $(3)(3) = 9$ N.',
            'Incorrect. That would be true only for a rope with no mass.',
            'Incorrect. That is the net force on the rope: $(1)(3)$.',
            'Incorrect. That is the tension at the middle of the rope.',
          ],
        },
        {
          question: 'A truck hits a small car. During the crash, how do the forces they exert on each other compare?',
          choices: [
            'They are equal in size at every moment',
            'The truck’s force on the car is larger, because it has more mass',
            'The car’s force on the truck is larger, because it stops faster',
            'They are equal only if both have the same speed',
          ],
          answer: 0,
          explanations: [
            'Correct. The car has the larger acceleration because its mass is smaller.',
            'Incorrect. More mass means a smaller acceleration, not a larger force.',
            'Incorrect. The accelerations differ, but the forces don’t.',
            'Incorrect. The third law holds at any speed.',
          ],
        },
      ],
      revisit: 'One dot, one arrow per outside force, no components. Third-law pairs act on different objects. Ideal string: same tension everywhere. String with mass: tension can change.',
    },
    {
      id: '2.4–2.5',
      ced: '2.4.A, 2.5.A',
      title: 'Newton’s First and Second Laws',
      minutes: 9,
      summary:
        'Zero net force means constant velocity. Otherwise $\\vec a = \\vec F_{net}/m$. When the force depends on time, integrate the acceleration to find the velocity. For connected objects, treat them as one system to find $a$, then one object to find the tension.',
      body: String.raw`### First law
If the net force is zero, the velocity stays constant. This is **translational equilibrium**, and it includes objects that move at a steady speed in a straight line. An **inertial frame** is one where this law holds.

Forces can balance in one direction and not in another. Then the velocity changes only along the unbalanced direction.

### Second law

$$\vec{a}_{cm} = \frac{\sum\vec{F}}{m_{sys}}$$

Only **external** forces count. Write one equation for each axis.

### When the force changes with time
Divide by the mass, then integrate:

$$v(t) = v_0 + \frac{1}{m}\int_0^t F(t')\,dt'$$

If $F = 6t$ acts on a 2 kg cart at rest, then $a = 3t$ and $v = 1.5t^2$. At 2 s, $v = 6$ m/s. Don't use $v = v_0 + at$ here, because $a$ isn't constant.

### Connected objects

` + steps({
        title: 'Two blocks, 3 kg and 2 kg, hang from a string over an ideal pulley. Find the acceleration and the tension.',
        steps: [
          { title: 'Treat both as one system', body: 'The tension is internal. The outside forces along the string are the weights, 30 N and 20 N, pulling opposite ways.' },
          { title: 'Find the acceleration', body: '$a = \\dfrac{30 - 20}{3 + 2} = 2$ m/s²' },
          { title: 'Look at one block', body: 'The 2 kg block goes up: $F_T - 20 = (2)(2)$, so $F_T = 24$ N.' },
          { title: 'Check with the other block', body: 'The 3 kg block goes down: $30 - F_T = (3)(2)$, so $F_T = 24$ N.' },
        ],
        answer: '2 m/s² and 24 N. The tension is between the two weights, as it must be.',
      }),
      precheck: {
        question: 'A crate moves at a constant 3 m/s to the right. What is the net force on it?',
        choices: ['Zero', 'To the right', 'To the left', 'It depends on the crate’s mass'],
        answer: 0,
        explanations: [
          'Correct. Constant velocity means zero acceleration.',
          'Incorrect. A net force to the right would make it speed up.',
          'Incorrect. A net force to the left would make it slow down.',
          'Incorrect. With $a = 0$, the net force is zero for any mass.',
        ],
      },
      checkpoints: [
        {
          question: 'A net force F = 4t (in newtons) acts on a 2 kg cart that starts from rest. What is its speed at t = 3 s?',
          choices: ['9 m/s', '18 m/s', '6 m/s', '36 m/s'],
          answer: 0,
          explanations: [
            'Correct. $a = 2t$, so $v = t^2 = 9$ m/s.',
            'Incorrect. That uses the final acceleration, 6 m/s², for all 3 s.',
            'Incorrect. That is the acceleration at 3 s.',
            'Incorrect. That is the final force times the time.',
          ],
        },
        {
          question: 'A 2 kg block on a frictionless table is tied to a 3 kg block that hangs over an ideal pulley. What is the tension in the string?',
          choices: ['12 N', '30 N', '18 N', '20 N'],
          answer: 0,
          explanations: [
            'Correct. $a = 30/5 = 6$ m/s², and the tension pulls the 2 kg block: $(2)(6) = 12$ N.',
            'Incorrect. If the tension equaled the weight, the hanging block wouldn’t accelerate.',
            'Incorrect. That is the net force on the hanging block.',
            'Incorrect. That is the weight of the block on the table.',
          ],
        },
      ],
      revisit: '$\\sum\\vec F = 0$ → constant $\\vec v$. $\\vec a = \\sum\\vec F/m$. $F(t)$: integrate $F/m$. Connected objects: whole system for $a$, one object for $F_T$.',
    },
    {
      id: '2.6',
      ced: '2.6.A–E',
      title: 'Gravitational Force',
      minutes: 10,
      summary:
        'Gravity follows $F_g = Gm_1m_2/r^2$, so $g = GM/r^2$. Apparent weight is the normal force. A thin shell pulls on nothing inside it, so inside a uniform planet the force is proportional to the distance from the center.',
      body: String.raw`### Newton's law of gravitation

$$F_g = \frac{Gm_1m_2}{r^2}$$

Measure $r$ between the **centers**. The force always attracts. Divide by the small mass to get the **gravitational field**:

$$g = \frac{F_g}{m} = \frac{GM}{r^2}$$

Near Earth's surface, $r$ hardly changes, so $g \approx 10$ N/kg is treated as constant.

### Apparent weight
Your **apparent weight** is the normal force on you. In an elevator that accelerates upward:

$$F_N - mg = ma \quad\Rightarrow\quad F_N = m(g + a)$$

In free fall, $a = -g$ and $F_N = 0$. You feel weightless, although gravity still pulls. The **equivalence principle** says you can't tell, from inside a closed box, whether the box is accelerating or sitting in a gravitational field.

**Inertial mass** measures resistance to acceleration. **Gravitational mass** measures attraction. Experiments find that they are equal.

### The shell theorem
For a thin, uniform spherical shell:
- **Inside:** the net gravitational force is **zero**.
- **Outside:** it pulls as if all its mass were at its center.

So inside a uniform solid planet, only the mass **closer to the center than you** pulls.

` + steps({
        title: 'Show that the force on a mass m inside a uniform planet (mass M, radius R) is proportional to r.',
        steps: [
          { title: 'Find the mass that pulls', body: 'Density is the same everywhere, so the share of the mass is the share of the volume: $M_{in} = M\\dfrac{r^3}{R^3}$' },
          { title: 'Use Newton’s law with that mass', body: '$F = \\dfrac{GmM_{in}}{r^2} = \\dfrac{Gm}{r^2}\\cdot\\dfrac{Mr^3}{R^3}$' },
          { title: 'Simplify', body: '$F = \\left(\\dfrac{GMm}{R^3}\\right)r$, toward the center' },
        ],
        answer: 'F = −kr with k = GMm/R³. It has the same form as a spring force, so an object dropped through a tunnel would oscillate.',
      }),
      blocks: [{ type: 'sim', sim: 'planet-lab' }],
      precheck: {
        question: 'A satellite is one Earth radius above the surface. What is g there, compared with g at the surface?',
        choices: ['1/4 as large', '1/2 as large', 'The same', 'Zero'],
        answer: 0,
        explanations: [
          'Correct. It is 2 radii from the center, and $1/2^2 = 1/4$.',
          'Incorrect. The force depends on the square of the distance.',
          'Incorrect. That is a good approximation only near the surface.',
          'Incorrect. Gravity is what keeps satellites in orbit.',
        ],
      },
      checkpoints: [
        {
          question: 'A uniform planet has g = 9 m/s² at its surface. What is g at a point one-third of the way from the center to the surface?',
          choices: ['3 m/s²', '81 m/s²', '1 m/s²', '9 m/s²'],
          answer: 0,
          explanations: [
            'Correct. Inside, g is proportional to $r$, so $9 \\times \\frac{1}{3} = 3$ m/s².',
            'Incorrect. That uses $1/r^2$ with the planet’s whole mass, which works only outside.',
            'Incorrect. That uses $r^2$ instead of $r$.',
            'Incorrect. Less mass pulls on you there.',
          ],
        },
        {
          question: 'A 60 kg person stands on a scale in an elevator that accelerates downward at 2 m/s². What does the scale read, in newtons?',
          choices: ['480 N', '720 N', '600 N', '120 N'],
          answer: 0,
          explanations: [
            'Correct. $F_N = m(g - a) = 60(10 - 2) = 480$ N.',
            'Incorrect. That is for an upward acceleration.',
            'Incorrect. That is the person’s weight, which the scale shows only when $a = 0$.',
            'Incorrect. That is the net force, $ma$.',
          ],
        },
      ],
      revisit: '$F_g = Gm_1m_2/r^2$, $g = GM/r^2$. Apparent weight = $F_N = m(g + a)$. Shell: zero inside, point mass outside. Inside a uniform planet, $F \\propto r$.',
    },
    {
      id: '2.7',
      ced: '2.7.A–B',
      title: 'Kinetic and Static Friction',
      minutes: 8,
      summary:
        'Kinetic friction is $\\mu_kF_N$ and opposes sliding. Static friction takes whatever value prevents sliding, up to $\\mu_sF_N$. Find the normal force first: it often isn’t $mg$.',
      body: String.raw`### Two kinds

$$F_{f,k} = \mu_k F_N$$

$$F_{f,s} \le \mu_s F_N$$

| | Kinetic | Static |
|---|---|---|
| When | The surfaces slide | The surfaces don't slide |
| Size | Fixed by $\mu_k F_N$ | **Whatever is needed**, up to a maximum |
| Direction | Against the sliding | Against the sliding that would happen |

Usually $\mu_s > \mu_k$, so it is harder to start something moving than to keep it moving. Friction doesn't depend on the area of contact.

### Find the normal force first
Use the axis perpendicular to the surface. On a ramp, $F_N = mg\cos\theta$. If you pull a block up at an angle, you lift part of its weight, and $F_N$ is **less** than $mg$.

` + steps({
        title: 'A 5 kg block is pulled by 30 N at 37° above the floor, with μk = 0.2. Find its acceleration.',
        steps: [
          { title: 'Vertical forces balance', body: 'Use $\\sin 37° = 0.6$ and $\\cos 37° = 0.8$. Then $F_N + (30)(0.6) = 50$, so $F_N = 32$ N' },
          { title: 'Friction', body: '$F_f = (0.2)(32) = 6.4$ N' },
          { title: 'Horizontal second law', body: '$(30)(0.8) - 6.4 = 5a$, so $a = 3.52$ m/s²' },
        ],
        answer: '3.52 m/s². Using mg = 50 N for the normal force would have given too much friction.',
      }) + String.raw`

### When does a block slip on a ramp?
Just before it slips, $mg\sin\theta = \mu_s mg\cos\theta$, so

$$\mu_s = \tan\theta_{max}$$

The mass cancels. Raise the ramp in the simulation until the block lets go.`,
      blocks: [{ type: 'sim', sim: 'incline-lab' }],
      precheck: {
        question: 'A 4 kg block sits on a floor with μs = 0.5 and μk = 0.3. You push it sideways with 15 N. What is the friction force?',
        choices: ['15 N', '20 N', '12 N', '40 N'],
        answer: 0,
        explanations: [
          'Correct. Static friction can reach 20 N, so it matches your 15 N and the block stays still.',
          'Incorrect. That is the maximum. Static friction is only as large as it needs to be.',
          'Incorrect. That is kinetic friction, but the block isn’t sliding.',
          'Incorrect. That is the normal force.',
        ],
      },
      checkpoints: [
        {
          question: 'A block slides down a ramp at constant speed. For the ramp, sin θ = 0.6 and cos θ = 0.8. What is μk?',
          choices: ['0.75', '0.6', '0.8', '1.33'],
          answer: 0,
          explanations: [
            'Correct. At constant speed, $mg\\sin\\theta = \\mu_kmg\\cos\\theta$, so $\\mu_k = 0.6/0.8 = 0.75$.',
            'Incorrect. The normal force is $mg\\cos\\theta$, not $mg$.',
            'Incorrect. Divide sine by cosine.',
            'Incorrect. That is cosine divided by sine.',
          ],
        },
        {
          question: 'You push down at an angle on a box as you slide it along a rough floor. How does the friction compare with pushing it horizontally?',
          choices: [
            'It is larger, because the normal force is larger',
            'It is smaller, because part of the push points down',
            'It is the same, because the box’s weight is the same',
            'It is zero, because the box is moving',
          ],
          answer: 0,
          explanations: [
            'Correct. The floor must hold up the weight and the downward part of your push.',
            'Incorrect. A downward push presses the box into the floor.',
            'Incorrect. Friction depends on the normal force, not the weight.',
            'Incorrect. Kinetic friction acts on sliding objects.',
          ],
        },
      ],
      revisit: '$F_{f,k} = \\mu_kF_N$; $F_{f,s} \\le \\mu_sF_N$ (as large as needed). Find $F_N$ from the perpendicular axis. Slip angle: $\\tan\\theta = \\mu_s$.',
    },
    {
      id: '2.8',
      ced: '2.8.A–B',
      title: 'Spring Forces',
      minutes: 6,
      summary:
        'An ideal spring pulls back toward its relaxed length with $F = -k\\Delta x$. Springs in parallel add. Springs in series add as inverses, which makes the combination softer than either one.',
      body: String.raw`### Hooke's law

$$\vec{F}_s = -k\,\Delta\vec{x}$$

- $\Delta x$ is the stretch or compression from the **relaxed length**, not the total length.
- $k$ is the spring constant in N/m. A stiffer spring has a larger $k$.
- The minus sign says that the force points back toward equilibrium.

An **ideal** spring has almost no mass and follows this law exactly. For a **nonideal** spring, the graph of force against stretch isn't a straight line.

### Combining springs
| Arrangement | What they share | Combined $k$ |
|---|---|---|
| **Parallel** (side by side) | The same stretch. The forces add. | $k_1 + k_2$ |
| **Series** (end to end) | The same force. The stretches add. | See below |

$$\frac{1}{k_{eq}} = \frac{1}{k_1} + \frac{1}{k_2}$$

In series, the combined $k$ is always **smaller than the smallest** one.

` + steps({
        title: 'Springs of 200 N/m and 300 N/m are joined. Find the combined constant in parallel and in series.',
        steps: [
          { title: 'Parallel', body: '$k_{eq} = 200 + 300 = 500$ N/m' },
          { title: 'Series', body: '$\\dfrac{1}{k_{eq}} = \\dfrac{1}{200} + \\dfrac{1}{300} = \\dfrac{5}{600}$, so $k_{eq} = 120$ N/m' },
          { title: 'Check', body: '120 is smaller than 200, as it should be for series.' },
        ],
        answer: '500 N/m in parallel and 120 N/m in series.',
      }),
      precheck: {
        question: 'A spring is 20 cm long when relaxed and 26 cm long when it holds a 3 N weight. What is k?',
        choices: ['50 N/m', '11.5 N/m', '15 N/m', '0.5 N/m'],
        answer: 0,
        explanations: [
          'Correct. $k = 3/0.06 = 50$ N/m.',
          'Incorrect. That divides by the full length, 0.26 m.',
          'Incorrect. That divides by the relaxed length, 0.20 m.',
          'Incorrect. Convert 6 cm to 0.06 m.',
        ],
      },
      checkpoints: [
        {
          question: 'Two 100 N/m springs hang end to end and hold a 2 kg mass at rest. What is the total stretch?',
          choices: ['0.4 m', '0.1 m', '0.2 m', '0.8 m'],
          answer: 0,
          explanations: [
            'Correct. In series, $k = 50$ N/m, and $20/50 = 0.4$ m.',
            'Incorrect. That treats them as parallel, with $k = 200$ N/m.',
            'Incorrect. Each spring stretches 0.2 m, and there are two.',
            'Incorrect. In series, $k$ is 50 N/m, not 25 N/m.',
          ],
        },
        {
          question: 'Springs of 60 N/m and 30 N/m are side by side and both stretch 0.1 m. What is the total force?',
          choices: ['9 N', '2 N', '6 N', '4.5 N'],
          answer: 0,
          explanations: [
            'Correct. In parallel, $k = 90$ N/m, and $(90)(0.1) = 9$ N.',
            'Incorrect. That uses the series value, $k = 20$ N/m.',
            'Incorrect. That counts only the stiffer spring.',
            'Incorrect. That uses the average of the two constants.',
          ],
        },
      ],
      revisit: '$F = -k\\Delta x$ from the relaxed length. Parallel: $k_1 + k_2$. Series: $1/k_{eq} = 1/k_1 + 1/k_2$, softer than either.',
    },
    {
      id: '2.9',
      ced: '2.9.A',
      title: 'Resistive Forces',
      minutes: 10,
      summary:
        'A resistive force $\\vec F_r = -k\\vec v$ grows with speed, so the acceleration isn’t constant. Write Newton’s second law as a differential equation, separate the variables and integrate. Speed approaches terminal velocity, where the net force is zero.',
      body: String.raw`### Drag that depends on speed

$$\vec{F}_r = -k\vec{v}$$

The faster it moves, the harder it is pushed back. For an object falling (down is positive):

$$m\frac{dv}{dt} = mg - kv$$

### Terminal velocity
As the speed rises, drag grows until it balances the weight. Set $dv/dt = 0$:

$$v_T = \frac{mg}{k}$$

### Solve for v(t)

` + steps({
        title: 'An object is dropped from rest with drag kv. Find v(t).',
        steps: [
          { title: 'Separate the variables', body: '$\\dfrac{dv}{g - \\frac{k}{m}v} = dt$. All the $v$ is on one side and all the $t$ on the other.' },
          { title: 'Integrate with limits', body: '$\\displaystyle\\int_0^v \\frac{dv\'}{g - \\frac{k}{m}v\'} = \\int_0^t dt\'$' },
          { title: 'Do the integrals', body: '$-\\dfrac{m}{k}\\ln\\left(\\dfrac{g - \\frac{k}{m}v}{g}\\right) = t$' },
          { title: 'Solve for v', body: '$v = \\dfrac{mg}{k}\\left(1 - e^{-kt/m}\\right)$' },
        ],
        answer: 'The limits check out: v = 0 at t = 0, and v approaches mg/k as t grows. The −m/k in front of the logarithm is the part most often forgotten.',
      }) + String.raw`

Differentiate to get the acceleration, and integrate to get the position:

$$a = g\,e^{-kt/m}$$

### Reading the curves
- $m/k$ is the **time constant**. After one, the speed is 63% of terminal velocity.
- The acceleration starts at $g$ and falls toward zero.
- If the object starts **faster** than terminal velocity, it slows down to it.

### No driving force
If only drag acts, as on a coasting boat, then $m\,dv/dt = -kv$ and

$$v = v_0e^{-kt/m}$$

The boat never quite stops, but it covers only a limited distance, $mv_0/k$.`,
      blocks: [{ type: 'sim', sim: 'drag-lab' }],
      precheck: {
        question: 'What is true at terminal velocity?',
        choices: [
          'The net force and the acceleration are zero',
          'The velocity is zero',
          'The drag force is zero',
          'The acceleration equals g',
        ],
        answer: 0,
        explanations: [
          'Correct. Drag has grown until it balances the weight.',
          'Incorrect. The object falls at a constant, nonzero velocity.',
          'Incorrect. Drag is at its largest, equal to $mg$.',
          'Incorrect. That is true only at the moment it is dropped.',
        ],
      },
      checkpoints: [
        {
          question: 'A ball falls with drag kv. If its mass doubles and k stays the same, what happens to its terminal velocity?',
          choices: ['It doubles', 'It stays the same', 'It is cut in half', 'It is 4 times as large'],
          answer: 0,
          explanations: [
            'Correct. $v_T = mg/k$ is proportional to the mass.',
            'Incorrect. That is true without drag, where all masses fall alike.',
            'Incorrect. A heavier ball needs more drag, so it must go faster.',
            'Incorrect. The relationship is linear.',
          ],
        },
        {
          question: 'A 4 kg model boat coasts at 6 m/s, slowed only by drag with k = 2 kg/s. How far does it travel in total?',
          choices: ['12 m', '3 m', '2 m', 'There is no limit, because it never fully stops'],
          answer: 0,
          explanations: [
            'Correct. $\\int_0^\\infty 6e^{-t/2}dt = (6)(2) = 12$ m.',
            'Incorrect. That is $kv_0/m$, which is the starting deceleration in m/s².',
            'Incorrect. That is the time constant $m/k$, in seconds.',
            'Incorrect. The speed falls fast enough that the area under $v(t)$ is finite.',
          ],
        },
      ],
      revisit: '$m\\,dv/dt = mg - kv$. $v_T = mg/k$. $v = v_T(1 - e^{-kt/m})$, $a = ge^{-kt/m}$, time constant $m/k$. Drag only: $v = v_0e^{-kt/m}$, distance $mv_0/k$.',
    },
    {
      id: '2.10',
      ced: '2.10.A–B',
      title: 'Circular Motion',
      minutes: 11,
      summary:
        'Moving in a circle takes a net force toward the center: $a_c = v^2/r$. At the top of a loop the least speed is $\\sqrt{gr}$. If the speed also changes, add a tangential acceleration. For circular orbits, $T^2 = 4\\pi^2r^3/(GM)$.',
      body: String.raw`### Centripetal acceleration

$$a_c = \frac{v^2}{r}$$

It points toward the center. "Centripetal force" isn't a new force, so never draw it on a free-body diagram. It is the **net** of the real forces toward the center: tension, gravity, the normal force, friction, or parts of them.

### If the speed changes too
The **tangential acceleration** $a_t = dv/dt$ points along the path. The two parts are perpendicular:

$$a = \sqrt{a_c^2 + a_t^2}$$

### Four common setups
| Setup | Toward the center |
|---|---|
| Top of a loop, at the least speed | Gravity alone: $mg = \frac{mv^2}{r}$, so $v = \sqrt{gr}$ |
| Flat curve | Static friction |
| Banked curve | Part of the normal force, and maybe friction |
| Conical pendulum | The horizontal part of the tension |

` + steps({
        title: 'A curve has radius 50 m. At what angle should it be banked so that a car at 15 m/s needs no friction?',
        steps: [
          { title: 'Vertical forces balance', body: '$F_N\\cos\\theta = mg$' },
          { title: 'Horizontal force turns the car', body: '$F_N\\sin\\theta = \\dfrac{mv^2}{r}$' },
          { title: 'Divide the second by the first', body: '$\\tan\\theta = \\dfrac{v^2}{rg} = \\dfrac{225}{500} = 0.45$' },
        ],
        answer: 'θ = 24°. The mass cancels, so one angle works for every car at that speed. Use horizontal and vertical axes here, because the acceleration is horizontal.',
      }) + String.raw`

### Period and frequency
At constant speed, one trip around takes

$$T = \frac{2\pi r}{v} = \frac{1}{f}$$

### Orbits and Kepler's third law
In a circular orbit, gravity is the only force: $\frac{GMm}{r^2} = \frac{mv^2}{r}$. Put in $v = 2\pi r/T$ and solve:

$$T^2 = \frac{4\pi^2}{GM}r^3$$

$M$ is the mass of the **central** body. The satellite's own mass cancels.`,
      blocks: [{ type: 'sim', sim: 'loop-lab' }],
      precheck: {
        question: 'What is the least speed a cart can have at the top of a vertical loop of radius 2.5 m and still stay on the track? (g = 10 m/s²)',
        choices: ['5 m/s', '25 m/s', '11.2 m/s', 'Zero'],
        answer: 0,
        explanations: [
          'Correct. $v = \\sqrt{gr} = \\sqrt{25} = 5$ m/s.',
          'Incorrect. That is $v^2$. Take the square root.',
          'Incorrect. That is the speed needed at the **bottom**, $\\sqrt{5gr}$.',
          'Incorrect. A cart that stops at the top falls off.',
        ],
      },
      checkpoints: [
        {
          question: 'A car on a curve of radius 25 m has a speed of 10 m/s and is speeding up at 3 m/s². What is the size of its total acceleration?',
          choices: ['5 m/s²', '4 m/s²', '7 m/s²', '3 m/s²'],
          answer: 0,
          explanations: [
            'Correct. $a_c = 100/25 = 4$, and $\\sqrt{4^2 + 3^2} = 5$ m/s².',
            'Incorrect. That is only the centripetal part.',
            'Incorrect. The two parts are perpendicular, so they don’t simply add.',
            'Incorrect. That is only the tangential part.',
          ],
        },
        {
          question: 'Satellite B orbits a planet at 4 times the radius of satellite A. How do their periods compare?',
          choices: ['B’s is 8 times A’s', 'B’s is 4 times A’s', 'B’s is 16 times A’s', 'B’s is 64 times A’s'],
          answer: 0,
          explanations: [
            'Correct. $T^2 \\propto r^3$, so $T \\propto 4^{3/2} = 8$.',
            'Incorrect. That would need $T \\propto r$.',
            'Incorrect. That would need $T \\propto r^2$.',
            'Incorrect. $4^3 = 64$ is the ratio of $T^2$. Take the square root.',
          ],
        },
      ],
      revisit: '$a_c = v^2/r$ toward the center, from real forces. $a = \\sqrt{a_c^2 + a_t^2}$. Loop top: $\\sqrt{gr}$. Bank: $\\tan\\theta = v^2/(rg)$. $T = 2\\pi r/v$. $T^2 = 4\\pi^2r^3/(GM)$.',
    },
  ],
};

export default pack;
