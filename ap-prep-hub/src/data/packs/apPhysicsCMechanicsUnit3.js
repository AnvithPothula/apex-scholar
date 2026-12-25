/**
 * AP Physics C: Mechanics Unit 3: Work, Energy, and Power — study pack.
 *
 * Written against the AP Physics C: Mechanics CED (topics 3.1–3.5). Boundary
 * statements followed: students analyze mechanical energy only, but should know
 * it can be dissipated as thermal energy or sound. The calculus is what this
 * course adds to AP Physics 1 Unit 3: work as an integral, the dot product,
 * F = −dU/dx, energy graphs with stable and unstable equilibrium, and P = dW/dt.
 * g = 10 m/s² and every number was recomputed.
 *
 * Simulations: work-lab and well-lab are rebuilt from the Variable Force Work
 * Calculation and Energy Diagram Explorer MicroSims in Dan McCreary's
 * Introduction to Physics (CC BY-NC-SA 4.0; see `credits`). energy-track is
 * Apex's own and is shared with AP Physics 1 Unit 3.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-c-mechanics/unit-3',
  subject: 'AP Physics C: Mechanics',
  unit: 'Unit 3: Work, Energy, and Power',
  examWeight: '15–25% of the exam',
  intro:
    'Energy lets you skip the messy middle of a problem and compare only the start and the end. In this course the forces can change along the way, so work becomes an integral, ' +
    'force becomes the slope of a potential energy graph, and power becomes a derivative.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The work and energy valley simulations are rebuilt from its Variable Force Work Calculation and Energy Diagram Explorer MicroSims.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: '3.1.A',
      title: 'Translational Kinetic Energy',
      minutes: 4,
      summary:
        'Kinetic energy is the energy of motion, $K = \\frac{1}{2}mv^2$. It’s a scalar and is never negative. Observers who move at different speeds measure different values.',
      body: String.raw`### The definition

$$K = \frac{1}{2}mv^2$$

The unit is the **joule**, J. One joule is 1 kg·m²/s².

- It depends on speed **squared**. Doubling the speed makes $K$ four times as large.
- It's a **scalar**, so it has no direction and no components. Don't split it into an $x$ part and a $y$ part with separate signs.
- It's never negative.

If you're given a velocity vector, find the speed first:

$$v^2 = v_x^2 + v_y^2$$

A 2 kg object with $\vec{v} = (3\hat{i} - 4\hat{j})$ m/s has $v^2 = 9 + 16 = 25$, so $K = 25$ J.

### It depends on who's watching
A 0.20 kg ball is thrown forward at 5 m/s inside a train that moves at 20 m/s.

| Observer | Speed | Kinetic energy |
|---|---|---|
| On the train | 5 m/s | 2.5 J |
| On the ground | 25 m/s | 62.5 J |

Both are correct. Pick one frame of reference and use it for the whole problem.`,
      precheck: q(
        'An object’s speed triples. What happens to its kinetic energy?',
        ['It becomes 9 times as large', 'It becomes 3 times as large', 'It becomes 6 times as large', 'It stays the same'],
        [
          'Correct. $K$ depends on $v^2$, and $3^2 = 9$.',
          'Incorrect. This would be true if $K$ depended on $v$. It depends on $v^2$.',
          'Incorrect. Square the 3. Don’t double it.',
          'Incorrect. Kinetic energy grows with speed.',
        ]
      ),
      checkpoints: [
        q(
          'A 4.0 kg object has velocity $(2\\hat{i} + \\hat{j})$ m/s. What is its kinetic energy?',
          ['10 J', '18 J', '6 J', '20 J'],
          [
            'Correct. $v^2 = 4 + 1 = 5$, so $K = \\frac{1}{2}(4.0)(5) = 10$ J.',
            'Incorrect. This adds the components first and squares 3. Square each one, then add.',
            'Incorrect. This doesn’t square the components.',
            'Incorrect. This leaves out the $\\frac{1}{2}$.',
          ]
        ),
        q(
          'A passenger holds a book on a moving train. Which statement about the book’s kinetic energy is correct?',
          [
            'It’s zero for the passenger and positive for someone on the ground',
            'It’s zero for both observers',
            'It’s positive and equal for both observers',
            'Only the value measured from the ground is correct',
          ],
          [
            'Correct. The book is at rest in the train’s frame but moves in the ground’s frame.',
            'Incorrect. The book moves relative to the ground.',
            'Incorrect. The two observers measure different speeds.',
            'Incorrect. Each value is correct in its own frame.',
          ]
        ),
      ],
      revisit: 'K = ½mv². Scalar, never negative, and it depends on speed squared. Find the speed from the components before you use it. Its value depends on the frame of reference.',
    },
    {
      id: '3.2a',
      ced: '3.2.A.2–3.2.A.5',
      title: 'Work as an Integral',
      minutes: 9,
      summary:
        'Work is energy moved by a force acting over a distance. When the force changes, work is the integral of the force along the path, which is the area under a graph of parallel force against position. Net work equals the change in kinetic energy.',
      body: String.raw`### The general definition

$$W = \int_a^b \vec{F}(r)\cdot d\vec{r}$$

The **dot product** keeps only the part of the force **parallel** to the motion:

$$\vec{A}\cdot\vec{B} = AB\cos\theta$$

With components, multiply matching parts and add: $\vec{A}\cdot\vec{B} = A_xB_x + A_yB_y$. The result is a **scalar**. For $\vec{F} = (3\hat{i} + 4\hat{j})$ N and $\vec{d} = (2\hat{i} - \hat{j})$ m, the work is $6 - 4 = 2$ J.

### When is it just force times distance?
Only when the parallel part of the force is **constant**:

$$W = F_{\parallel}d = Fd\cos\theta$$

| Angle | Work | Example |
|---|---|---|
| Less than 90° | Positive | Pushing a cart forward |
| 90° | Zero | The normal force on level ground |
| More than 90° | Negative | Friction on a sliding box |

A force perpendicular to the motion can turn an object without changing its speed. That's why the force that keeps a satellite in a circular orbit does no work.

### Work is an area
On a graph of $F_{\parallel}$ against position, work is the **area** between the graph and the axis. Area below the axis counts as negative.

### The work–energy theorem

$$\Delta K = \sum W_i$$

Add the work done by **every** force. The total equals the change in kinetic energy.

${steps({
  title: 'A net force F = 3x² + 2 (in newtons) pushes a 2.0 kg cart from rest, from x = 0 to 2.0 m. Find its final speed.',
  steps: [
    { title: 'Notice that the force changes', body: 'You can’t use $F = ma$ with the constant-acceleration equations. Use work.' },
    { title: 'Integrate', body: '$W = \\int_0^2 (3x^2 + 2)\\,dx = \\left[x^3 + 2x\\right]_0^2 = 8 + 4 = 12$ J' },
    { title: 'Use the work–energy theorem', body: '$12 = \\frac{1}{2}(2.0)v^2 - 0$, so $v^2 = 12$' },
    { title: 'Take the square root', body: '$v \\approx 3.5$ m/s' },
  ],
  answer: 'About 3.5 m/s.',
})}`,
      blocks: [sim('work-lab')],
      precheck: q(
        'A force that depends on position pushes a box from x = 1 m to x = 4 m. How do you find the work it does?',
        [
          'Integrate the force from 1 m to 4 m',
          'Multiply the force at 4 m by 3 m',
          'Multiply the force at 1 m by 3 m',
          'Differentiate the force with respect to position',
        ],
        [
          'Correct. The integral adds up the work over each tiny step.',
          'Incorrect. The force isn’t the same along the whole path.',
          'Incorrect. This works only if the force stays constant.',
          'Incorrect. A derivative gives a rate of change, not a total.',
        ]
      ),
      checkpoints: [
        q(
          'A force $F = 6x$ (in newtons) acts on an object from x = 1 m to x = 3 m. How much work does it do?',
          ['24 J', '27 J', '12 J', '36 J'],
          [
            'Correct. $\\left[3x^2\\right]_1^3 = 27 - 3 = 24$ J.',
            'Incorrect. This forgets to subtract the value at the lower limit.',
            'Incorrect. This uses the force at 1 m, 6 N, times 2 m.',
            'Incorrect. This uses the force at 3 m, 18 N, times 2 m.',
          ]
        ),
        q(
          'A graph of net force against position has 10 J of area above the axis and then 4 J below it. The object starts at rest. What is its kinetic energy at the end?',
          ['6 J', '14 J', '10 J', '−4 J'],
          [
            'Correct. The net work is $10 - 4 = 6$ J.',
            'Incorrect. Area below the axis is negative work, so subtract it.',
            'Incorrect. This is its greatest kinetic energy, before the force reverses.',
            'Incorrect. Kinetic energy is never negative.',
          ]
        ),
      ],
      revisit:
        'Work = ∫ F · dr. The dot product keeps the parallel part. Use Fd cos θ only for a constant force. Work is the area under a graph of parallel force against position. Net work = ΔK.',
    },
    {
      id: '3.2b',
      ced: '3.2.A.1, 3.2.A.4',
      title: 'Conservative Forces and Systems',
      minutes: 6,
      summary:
        'The work done by a conservative force depends only on where you start and end. The work done by friction depends on the path. For a system that changes shape, use the displacement of the point where the force acts.',
      body: String.raw`### Conservative forces
For a **conservative** force, such as gravity or an ideal spring:
- The work is **path-independent**. Only the starting and ending positions matter.
- The work around a **closed loop**, back to the start, is **zero**.
- You can define a **potential energy** for it.

A **nonconservative** force, such as friction or air resistance, does work that depends on the path. It has no potential energy.

### Friction

$$\Delta E_{mech} = F_f d\cos\theta$$

Friction points opposite to the motion, so $\cos\theta = -1$. The distance $d$ is the **length of the path**, not the displacement.

Push a box 3 m to the right and 3 m back against a 5 N friction force. Its displacement is zero, but friction does

$$W = -(5)(6) = -30\ \text{J}$$

Gravity's work over the same trip is zero.

### Where does the force act?
Work uses the displacement of the **point where the force is applied**. Usually that point moves with the object, and you can treat the system as a single object.

It's different when the system changes shape. A skater pushes off a wall and glides away. The wall pushes on the skater, but the point where it pushes, at the hand, **doesn't move**. The wall does no work. The skater's kinetic energy comes from energy stored in their own body.`,
      blocks: [
        sort('Conservative or not?', ['Conservative', 'Nonconservative'], [
          ['Gravity on a hiker who climbs a hill', 0, 'Its work depends only on the change in height.'],
          ['Air resistance on a cyclist', 1, 'A longer path loses more energy.'],
          ['An ideal spring pushing a block', 0, 'Its work depends only on the starting and ending stretch.'],
          ['Kinetic friction on a sled', 1, 'Its work depends on the length of the path.'],
          ['The gravitational pull of the Sun on a comet', 0, 'It has a potential energy that depends only on distance.'],
          ['A force whose work around a closed loop is −12 J', 1, 'A conservative force would do zero work around a loop.'],
        ]),
      ],
      precheck: q(
        'A ball is carried up a spiral staircase and then back to its starting point. How much total work does gravity do?',
        ['Zero', 'A positive amount', 'A negative amount', 'It depends on the shape of the stairs'],
        [
          'Correct. Gravity is conservative, so its work around a closed path is zero.',
          'Incorrect. The positive work on the way down cancels the negative work on the way up.',
          'Incorrect. The work on the way down cancels it.',
          'Incorrect. Gravity’s work doesn’t depend on the path.',
        ]
      ),
      checkpoints: [
        q(
          'A block slides once around a flat circular track of radius 2.0 m. Friction is a constant 3.0 N. How much work does friction do?',
          ['About −38 J', 'Zero', 'About −12 J', 'About 38 J'],
          [
            'Correct. The path length is $2\\pi(2.0) \\approx 12.6$ m, and $-(3.0)(12.6) \\approx -38$ J.',
            'Incorrect. The displacement is zero, but friction’s work depends on path length.',
            'Incorrect. This uses the diameter, 4.0 m, for the distance.',
            'Incorrect. Friction acts opposite to the motion, so its work is negative.',
          ]
        ),
        q(
          'A person standing on the ground jumps straight up. How much work does the ground do on the person while their feet are still on it?',
          [
            'Zero, because the point where the ground pushes doesn’t move',
            'A positive amount, equal to the kinetic energy gained',
            'A negative amount, because the ground resists the person',
            'A positive amount, equal to the weight times the height reached',
          ],
          [
            'Correct. The energy comes from inside the person’s body.',
            'Incorrect. The ground’s force speeds up the center of mass, but it transfers no energy, because the feet don’t move.',
            'Incorrect. The force is upward, but its point of application doesn’t move.',
            'Incorrect. That energy comes from the person’s muscles, not the ground.',
          ]
        ),
      ],
      revisit:
        'Conservative: path-independent, zero around a loop, has a potential energy. Friction: use the path length, and the work is negative. Work uses the displacement of the point where the force acts, so the ground does no work on a jumper.',
    },
    {
      id: '3.3a',
      ced: '3.3.A.1–3.3.A.5, 3.3.A.7–8',
      title: 'Potential Energy and Force',
      minutes: 8,
      summary:
        'Potential energy belongs to a system of objects that interact through conservative forces. Integrate the force to get the potential energy. Take the negative slope of the potential energy to get the force back.',
      body: String.raw`### Two directions

$$\Delta U = -\int_a^b \vec{F}_{cf}(r)\cdot d\vec{r}$$

$$F_x = -\frac{dU}{dx}$$

The **minus sign** means a conservative force points toward **lower** potential energy.

A single object can't have potential energy. It belongs to a **system**, such as a ball **and** Earth.

You choose where $U = 0$. Only **changes** in $U$ affect the motion.

### Three to know
| System | Potential energy | Zero at |
|---|---|---|
| Ideal spring | $\frac{1}{2}k(\Delta x)^2$ | Natural length |
| Near a planet's surface | $\Delta U = mg\Delta y$ | Where you choose |
| Two spheres | $-\frac{Gm_1m_2}{r}$ | Infinitely far apart |

The last one is **negative** because you'd have to add energy to pull the spheres apart to infinity, where $U = 0$. Watch the power of $r$: potential energy has $\frac{1}{r}$, and force has $\frac{1}{r^2}$.

### More than two objects
Add the potential energy of **every pair**. Three objects make three pairs. Four make six.

For three equal masses at the corners of a triangle with sides $d$:

$$U = -\frac{3Gm^2}{d}$$

${steps({
  title: 'A stiffening spring pulls back with F = −(50x + 40x³), in newtons. How much energy does it store when stretched 1.0 m?',
  steps: [
    { title: 'Don’t use ½kx²', body: 'That formula is only for an ideal spring, where the force is $-kx$.' },
    { title: 'Set up the integral', body: '$U = -\\int_0^1 -(50x + 40x^3)\\,dx$' },
    { title: 'Integrate', body: '$U = \\left[25x^2 + 10x^4\\right]_0^1 = 35$ J' },
    { title: 'Check by differentiating', body: '$-\\frac{dU}{dx} = -(50x + 40x^3)$, which is the force you started with.' },
  ],
  answer: '35 J',
})}`,
      precheck: q(
        'A system’s potential energy is $U = 4x^2$, in joules. What is the force at x = 1 m?',
        ['−8 N', '8 N', '−4 N', '4 N'],
        [
          'Correct. $F = -\\frac{dU}{dx} = -8x = -8$ N.',
          'Incorrect. Don’t forget the minus sign. The force points toward lower $U$.',
          'Incorrect. This is $-U$. Take the derivative first.',
          'Incorrect. This is the value of $U$, in joules.',
        ]
      ),
      checkpoints: [
        q(
          'The distance between a planet and its moon doubles. What happens to the gravitational potential energy of the system?',
          [
            'It increases, to half of its original negative value',
            'It decreases, to twice its original negative value',
            'It increases, to one-fourth of its original negative value',
            'It stays the same, because the masses don’t change',
          ],
          [
            'Correct. $U = -\\frac{Gm_1m_2}{r}$. A negative number closer to zero is greater.',
            'Incorrect. Doubling $r$ halves the size of $U$.',
            'Incorrect. The force falls to one-fourth. Potential energy has $r$, not $r^2$.',
            'Incorrect. It also depends on the distance.',
          ]
        ),
        q(
          'For a certain system, $U = x^3 - 6x^2$, in joules. What is the force at x = 1 m?',
          ['9 N', '−9 N', '5 N', '−5 N'],
          [
            'Correct. $F = -(3x^2 - 12x) = -(3 - 12) = 9$ N.',
            'Incorrect. This is the slope of $U$. The force is the negative of it.',
            'Incorrect. This is $-U$ at x = 1. Take the derivative.',
            'Incorrect. This is the value of $U$ at x = 1.',
          ]
        ),
      ],
      revisit:
        'ΔU = −∫F dx and F = −dU/dx. Force points toward lower U. Spring: ½k(Δx)². Two spheres: −Gm₁m₂/r, with r and not r². For several objects, add every pair.',
    },
    {
      id: '3.3b',
      ced: '3.3.A.6',
      title: 'Reading Energy Graphs',
      minutes: 8,
      summary:
        'On a graph of potential energy against position, the slope gives the force, low points are stable equilibrium and high points are unstable equilibrium. A horizontal line for the total energy shows where the object can go.',
      body: String.raw`### What to look for
| Feature | Meaning |
|---|---|
| Slope of $U$ | $-F$. A steep graph means a large force |
| Flat point | $F = 0$, so it's an equilibrium |
| Local minimum | **Stable** equilibrium |
| Local maximum | **Unstable** equilibrium |

**Stable:** move the object a little, and the force pushes it **back**.

**Unstable:** move it a little, and the force pushes it **farther away**.

### Add the total energy line
If only conservative forces act, the total energy $E$ is a horizontal line.
- $K$ is the **gap** between the line and the curve: $K = E - U$.
- Where the line meets the curve, $K = 0$. These are the **turning points**.
- The object can't go where $U$ is above the line, because $K$ can't be negative.
- It's fastest where $U$ is lowest.

${steps({
  title: 'A system has U = x³ − 3x, in joules. Find its equilibrium positions and say whether each is stable.',
  steps: [
    { title: 'Set the slope to zero', body: '$\\frac{dU}{dx} = 3x^2 - 3 = 0$, so $x = 1$ m and $x = -1$ m' },
    { title: 'Take the second derivative', body: '$\\frac{d^2U}{dx^2} = 6x$' },
    { title: 'Check x = 1 m', body: 'It’s positive, so $U$ has a minimum there. This is **stable**.' },
    { title: 'Check x = −1 m', body: 'It’s negative, so $U$ has a maximum there. This is **unstable**.' },
  ],
  answer: 'Stable at x = 1 m, unstable at x = −1 m.',
})}

### In the simulation
Choose two valleys. Find the release points where the ball stays in one valley and where it crosses to the other. The hill between them is 4.5 J high.`,
      blocks: [
        sim('well-lab', 'double'),
        sort('Read the graph of U against x', ['Stable equilibrium', 'Unstable equilibrium', 'Not an equilibrium'], [
          ['U has a local minimum', 0, 'The force pushes the object back from both sides.'],
          ['U has a local maximum', 1, 'The force pushes the object away on both sides.'],
          ['U has a steep downward slope', 2, 'The slope isn’t zero, so there is a force.'],
          ['A pencil balanced on its point', 1, 'The smallest push makes it fall.'],
          ['A marble at rest in the bottom of a bowl', 0, 'It rolls back if you move it.'],
          ['A turning point halfway up a valley wall', 2, 'It stops there only for an instant. The force is not zero.'],
        ]),
      ],
      precheck: q(
        'At which place on a graph of U against x is an object in stable equilibrium?',
        ['At a local minimum', 'At a local maximum', 'Where the slope is steepest', 'Where U equals zero'],
        [
          'Correct. A small push in either direction is met by a force back toward the minimum.',
          'Incorrect. The slope is zero, but a small push sends the object away.',
          'Incorrect. A steep slope means a large force.',
          'Incorrect. The zero of $U$ is your choice and says nothing about the force.',
        ]
      ),
      checkpoints: [
        q(
          'A 1 kg object moves with $U = 2x^2$ and a total energy of 8 J. Where are its turning points?',
          ['At x = −2 m and x = 2 m', 'At x = −4 m and x = 4 m', 'At x = 0 only', 'At x = −8 m and x = 8 m'],
          [
            'Correct. At a turning point $K = 0$, so $2x^2 = 8$ and $x = \\pm 2$ m.',
            'Incorrect. This solves $x^2 = 16$. Divide 8 by 2 instead of multiplying.',
            'Incorrect. The object is fastest at x = 0, where $U$ is lowest.',
            'Incorrect. This uses the energy as a position.',
          ]
        ),
        q(
          'For the same object ($U = 2x^2$, total energy 8 J, mass 1 kg), what is its greatest speed?',
          ['4 m/s', '2 m/s', '8 m/s', '2.8 m/s'],
          [
            'Correct. At x = 0, $K = 8 = \\frac{1}{2}(1)v^2$, so $v = 4$ m/s.',
            'Incorrect. This is the turning point position.',
            'Incorrect. This is the kinetic energy in joules.',
            'Incorrect. This leaves out the $\\frac{1}{2}$ in $K = \\frac{1}{2}mv^2$.',
          ]
        ),
      ],
      revisit:
        'Force = −slope of U. Minimum = stable, maximum = unstable. K is the gap between the total energy line and the curve. Turning points are where they meet. A turning point is not an equilibrium.',
    },
    {
      id: '3.4',
      ced: '3.4.A–3.4.C',
      title: 'Conservation of Energy',
      minutes: 7,
      summary:
        'Energy is always conserved, but a system’s mechanical energy stays constant only if no outside work is done on it and nothing inside it, such as friction, removes mechanical energy. The system you choose decides how you write the equation.',
      body: String.raw`### Mechanical energy

$$E = K + U$$

It's **constant** when both are true:
1. The net work done on the system from **outside** is zero.
2. No **nonconservative** forces, such as friction, act **inside** it.

Otherwise, count what enters or leaves:

$$K_i + U_i + W_{ext} - F_f d = K_f + U_f$$

### Your system decides
A ball falls toward Earth.

| System | What happens |
|---|---|
| Ball only | It has only $K$. Earth does work $mgh$ on it from outside |
| Ball and Earth | $U_g$ becomes $K$. No outside work |

Both give the same speed. Never do both at once. If Earth is in your system, gravity is already counted in $U_g$, so don't add work by gravity too.

A system of **one object** can have only kinetic energy.

${steps({
  title: 'A spring launches a 0.50 kg block across a rough patch and up a smooth ramp. How high does it go?',
  steps: [
    { title: 'List what you know', body: '$k = 200$ N/m, compressed 0.30 m. The patch is 2.0 m long, with $\\mu = 0.20$.' },
    { title: 'Energy stored in the spring', body: '$U_s = \\frac{1}{2}(200)(0.30)^2 = 9.0$ J' },
    { title: 'Energy lost on the patch', body: '$\\mu mgd = (0.20)(0.50)(10)(2.0) = 2.0$ J' },
    { title: 'What’s left becomes height', body: '$9.0 - 2.0 = mgh = (0.50)(10)h$, so $h = 1.4$ m' },
  ],
  answer: '1.4 m',
})}`,
      blocks: [sim('energy-track', 'friction')],
      precheck: q(
        'When is a system’s mechanical energy constant?',
        [
          'When no outside work is done on it and no friction acts inside it',
          'Always, because energy is conserved',
          'Whenever its momentum is constant',
          'Only when its speed is constant',
        ],
        [
          'Correct. Then $K + U$ can’t change.',
          'Incorrect. Total energy is always conserved, but mechanical energy can become thermal energy.',
          'Incorrect. In an inelastic collision, momentum is constant but mechanical energy isn’t.',
          'Incorrect. $K$ and $U$ can trade back and forth while their sum stays the same.',
        ]
      ),
      checkpoints: [
        q(
          'A student writes $mgh + W_{gravity} = \\frac{1}{2}mv^2$ for a ball that falls from rest. What is wrong?',
          [
            'Gravity is counted twice',
            'The kinetic energy should be negative',
            'The ball’s mass should cancel before adding',
            'Nothing is wrong',
          ],
          [
            'Correct. Use $mgh$ for the ball–Earth system, or work by gravity for the ball alone. Never use both.',
            'Incorrect. Kinetic energy is never negative.',
            'Incorrect. Canceling the mass doesn’t fix the extra term.',
            'Incorrect. This equation gives a speed that is too large.',
          ]
        ),
        q(
          'A 2.0 kg block slides from rest down a 3.0 m high ramp and has a speed of 6.0 m/s at the bottom. How much mechanical energy was dissipated?',
          ['24 J', '60 J', '36 J', '96 J'],
          [
            'Correct. $mgh = 60$ J and $K = 36$ J, so 24 J was dissipated.',
            'Incorrect. This is the starting potential energy.',
            'Incorrect. This is the kinetic energy at the bottom.',
            'Incorrect. This adds the two. Subtract to find what was lost.',
          ]
        ),
      ],
      revisit:
        'E = K + U stays constant with no outside work and no friction inside. Friction removes force × path length. Pick a system first. If Earth is in it, use mgh and leave out the work by gravity.',
    },
    {
      id: '3.5',
      ced: '3.5.A',
      title: 'Power',
      minutes: 6,
      summary:
        'Power is how fast energy is transferred or changed from one type to another. Average power is energy divided by time. Instantaneous power is a derivative, and it also equals the force times the velocity parallel to it.',
      body: String.raw`### Average and instantaneous

$$P_{avg} = \frac{\Delta E}{\Delta t} = \frac{W}{\Delta t}$$

$$P_{inst} = \frac{dW}{dt}$$

The unit is the **watt**. One watt is one joule per second.

### Power from force and velocity

$$P_{inst} = F_{\parallel}v = Fv\cos\theta$$

A constant force does **not** mean constant power. As an object speeds up, the same force delivers more power, because the object covers more distance each second.

### Work from power
Power is the derivative of work, so work is the **integral** of power:

$$W = \int P\,dt$$

On a graph of power against time, work is the **area**.

${steps({
  title: 'A 6.0 N net force acts on a 2.0 kg cart from rest. Find the power at 2.0 s and the average power up to then.',
  steps: [
    { title: 'Find the speed', body: '$a = \\frac{6.0}{2.0} = 3.0$ m/s², so $v = 3.0t = 6.0$ m/s at 2.0 s' },
    { title: 'Instantaneous power', body: '$P = Fv = (6.0)(6.0) = 36$ W' },
    { title: 'Average power', body: 'The work is $\\Delta K = \\frac{1}{2}(2.0)(6.0)^2 = 36$ J, so $P_{avg} = \\frac{36}{2.0} = 18$ W' },
    { title: 'Compare', body: 'The average is half of the final value, because the power grows steadily from zero.' },
  ],
  answer: '36 W at 2.0 s, and an average of 18 W.',
})}`,
      precheck: q(
        'A motor lifts a 500 N crate at a steady 0.80 m/s. How much power does it deliver to the crate?',
        ['400 W', '625 W', '500 W', '4000 W'],
        [
          'Correct. $P = Fv = (500)(0.80) = 400$ W.',
          'Incorrect. This divides the force by the speed. Multiply them.',
          'Incorrect. This is the force. Multiply it by the speed.',
          'Incorrect. The 500 N is already a weight, so don’t multiply by $g$.',
        ]
      ),
      checkpoints: [
        q(
          'The power delivered to an object is $P = 6t^2$, in watts. How much work is done from t = 0 to t = 2 s?',
          ['16 J', '24 J', '48 J', '12 J'],
          [
            'Correct. $W = \\int_0^2 6t^2\\,dt = \\left[2t^3\\right]_0^2 = 16$ J.',
            'Incorrect. This is the power at 2 s.',
            'Incorrect. This multiplies the final power by the time, but the power wasn’t constant.',
            'Incorrect. This is the average of the starting and final power. The power doesn’t rise in a straight line.',
          ]
        ),
        q(
          'A car’s engine supplies constant power, and there’s no air resistance. As the car speeds up, what happens to the forward force on it?',
          ['It decreases', 'It increases', 'It stays the same', 'It becomes zero at once'],
          [
            'Correct. $F = P/v$, so a greater speed means a smaller force.',
            'Incorrect. That would make the power increase.',
            'Incorrect. A constant force would need more and more power as the car speeds up.',
            'Incorrect. It gets smaller as the speed grows, but it isn’t zero.',
          ]
        ),
      ],
      revisit:
        'Average power = W/t. Instantaneous power = dW/dt = Fv cos θ. Work is the integral of power. A constant force on an object that speeds up delivers more and more power.',
    },
  ],
};

export default pack;
