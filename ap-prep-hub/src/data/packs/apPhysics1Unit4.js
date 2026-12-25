/**
 * AP Physics 1 Unit 4: Linear Momentum — study pack.
 *
 * Written against the AP Physics 1: Algebra-Based CED (effective Fall 2024,
 * topics 4.1–4.4). Boundary statements followed: "momentum" means linear
 * momentum; no systems whose mass changes with time; conservation in one
 * dimension with numbers and in two dimensions semiquantitatively; no
 * simultaneous equations to solve (students set them up and reason about
 * them). g = 10 m/s² and every number was recomputed.
 *
 * Activities: collision-lab (Apex), impulse-lab (rebuilt from the "Force vs
 * Time Impact Comparison" MicroSim in Dan McCreary's Introduction to Physics,
 * CC BY-NC-SA 4.0; see `credits`), and a
 * sort of collision types.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);

const pack = {
  slug: 'ap-physics-1/unit-4',
  subject: 'AP Physics 1: Algebra-Based',
  unit: 'Unit 4: Linear Momentum',
  examWeight: '10–15% of the exam',
  intro:
    'Forces in a crash are huge, last milliseconds and are hard to measure. Momentum lets you skip them: compare before and after, and the total stays ' +
    'the same unless something outside the system pushes. You will connect force and time to momentum, choose systems, and tell elastic from inelastic collisions.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The "Soften the stop" simulation is rebuilt from its Force vs Time Impact Comparison MicroSim.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: '4.1.A',
      title: 'Linear Momentum',
      minutes: 5,
      summary:
        'Momentum is mass times velocity, $\\vec p = m\\vec v$. It is a vector that points the same way as the velocity. Collisions and explosions are analyzed by comparing momentum before and after.',
      body: String.raw`### The definition

$$\vec{p} = m\vec{v}$$

Momentum is measured in **kg·m/s**. A slow truck and a fast baseball can both be hard to stop, because momentum depends on both mass and velocity.

### Direction matters
Momentum is a **vector**. In one dimension, choose a positive direction and use signs. If right is positive, a 2 kg cart moving left at 3 m/s has

$$p = (2)(-3) = -6\ \text{kg}\cdot\text{m/s}$$

For a system, **add the momenta with their signs**. Two equal carts moving toward each other at the same speed have a total momentum of zero, even though both are moving.

### Momentum and kinetic energy
| | Momentum | Kinetic energy |
|---|---|---|
| Equation | $mv$ | $\frac{1}{2}mv^2$ |
| Type | Vector | Scalar, never negative |
| Speed doubles | Doubles | Quadruples |

### Two models
- **Collision:** objects push on each other with forces much larger than any outside force during the short contact. We only look at the states just before and just after, so each object can be treated as a point.
- **Explosion:** forces **inside** the system push its parts away from each other, such as a spring released between two carts.`,
      precheck: {
        question: 'A 0.5 kg ball moves left at 8 m/s. If right is positive, what is its momentum?',
        choices: ['−4 kg·m/s', '4 kg·m/s', '−16 kg·m/s', '16 kg·m/s'],
        answer: 0,
        explanations: [
          'Correct. $p = (0.5)(-8) = -4$ kg·m/s.',
          'Incorrect. The size is right, but left is negative.',
          'Incorrect. That divides by the mass instead of multiplying.',
          'Incorrect. That divides by the mass and drops the sign.',
        ],
      },
      checkpoints: [
        {
          question: 'Cart X (3 kg) moves right at 2 m/s. Cart Y (1 kg) moves left at 4 m/s. What is the total momentum of the two carts?',
          choices: ['2 kg·m/s to the right', '10 kg·m/s to the right', '2 kg·m/s to the left', 'Zero'],
          answer: 0,
          explanations: [
            'Correct. $(3)(2) + (1)(-4) = 6 - 4 = 2$ kg·m/s, which is to the right.',
            'Incorrect. That adds the sizes and ignores direction.',
            'Incorrect. Cart X has more momentum, so the total points right.',
            'Incorrect. The momenta have different sizes: 6 and 4 kg·m/s.',
          ],
        },
        {
          question: 'A cart’s speed triples. What happens to its momentum and kinetic energy?',
          choices: [
            'Momentum triples and kinetic energy is 9 times as large',
            'Both triple',
            'Momentum is 9 times as large and kinetic energy triples',
            'Both are 9 times as large',
          ],
          answer: 0,
          explanations: [
            'Correct. $p \\propto v$ and $K \\propto v^2$.',
            'Incorrect. Kinetic energy depends on the square of the speed.',
            'Incorrect. That swaps the two relationships.',
            'Incorrect. Momentum isn’t squared.',
          ],
        },
      ],
      revisit: '$\\vec p = m\\vec v$, in kg·m/s. A vector: use signs. For a system, add momenta. Collisions: internal forces much larger than external. Explosions: internal forces push parts away.',
    },
    {
      id: '4.2',
      ced: '4.2.A–B',
      title: 'Change in Momentum and Impulse',
      minutes: 9,
      summary:
        'Impulse is average force times time, and it equals the change in momentum. It is the area under a force–time graph. Net force is the slope of a momentum–time graph. For the same change in momentum, more time means less force.',
      body: String.raw`### Impulse
**Impulse** $\vec{J}$ is the average force times how long it acts:

$$\vec{J} = \vec{F}_{avg}\,\Delta t$$

Its unit is N·s, which is the same as kg·m/s. It points the same way as the net force.

### The impulse–momentum theorem

$$\vec{J} = \Delta\vec{p} = \vec{p} - \vec{p}_0$$

Set the two equal and divide by time, and you get Newton's second law. If the mass is constant:

$$\vec{F}_{net} = \frac{\Delta\vec{p}}{\Delta t} = m\frac{\Delta\vec{v}}{\Delta t} = m\vec{a}$$

### Reading graphs
| Graph | What to find | What it means |
|---|---|---|
| Force vs. time | **Area** under the curve | Impulse, or change in momentum |
| Momentum vs. time | **Slope** | Net force |

Area **below** the time axis is a negative impulse.

### Why airbags work
To stop a moving person, the change in momentum is fixed. An airbag makes the stop take **longer**, so the average force is smaller. Try it in the simulation.

` + steps({
        title: 'A 0.15 kg ball hits a wall at 20 m/s and bounces straight back at 16 m/s. Contact lasts 0.03 s. Find the average force.',
        steps: [
          { title: 'Choose a positive direction', body: 'Let toward the wall be positive. Then $v_0 = +20$ m/s and $v = -16$ m/s.' },
          { title: 'Find the change in momentum', body: '$\\Delta p = m(v - v_0) = (0.15)(-16 - 20) = -5.4$ kg·m/s' },
          { title: 'Divide by the time', body: '$F_{avg} = \\dfrac{\\Delta p}{\\Delta t} = \\dfrac{-5.4}{0.03} = -180$ N' },
        ],
        answer: '180 N, away from the wall. The velocity changed by 36 m/s, not 4 m/s, because the ball turned around.',
      }),
      blocks: [{ type: 'sim', sim: 'impulse-lab' }],
      precheck: {
        question: 'What does the area under a graph of net force against time represent?',
        choices: ['Impulse', 'Work', 'Acceleration', 'Power'],
        answer: 0,
        explanations: [
          'Correct. It equals the change in momentum.',
          'Incorrect. Work is the area under a force–**distance** graph.',
          'Incorrect. Acceleration is net force divided by mass.',
          'Incorrect. Power is the rate at which energy is transferred.',
        ],
      },
      checkpoints: [
        {
          question: 'A net force on a 2 kg cart rises steadily from 0 to 12 N in 1 s, then falls steadily to 0 over the next 3 s. The cart starts from rest. What is its final speed?',
          choices: ['12 m/s', '24 m/s', '6 m/s', '3 m/s'],
          answer: 0,
          explanations: [
            'Correct. The area is $\\frac{1}{2}(4)(12) = 24$ N·s, and $v = 24/2 = 12$ m/s.',
            'Incorrect. That is the impulse. Divide by the mass.',
            'Incorrect. That uses the peak force for 1 s: $12/2 = 6$.',
            'Incorrect. That uses only the first second: $\\frac{1}{2}(1)(12)/2 = 3$.',
          ],
        },
        {
          question: 'Ball 1 hits a wall and sticks. Ball 2 has the same mass and speed but bounces straight back at that speed. Compare the sizes of the impulses from the wall.',
          choices: [
            'Ball 2 gets twice the impulse',
            'They get equal impulses',
            'Ball 1 gets twice the impulse',
            'Ball 2 gets no impulse, because its speed doesn’t change',
          ],
          answer: 0,
          explanations: [
            'Correct. Ball 1 changes by $mv$. Ball 2 changes from $+mv$ to $-mv$, which is $2mv$.',
            'Incorrect. The final momenta are different.',
            'Incorrect. Bouncing needs more impulse than stopping.',
            'Incorrect. Momentum is a vector, and its direction reversed.',
          ],
        },
      ],
      revisit: '$\\vec J = \\vec F_{avg}\\Delta t = \\Delta\\vec p$. Area under F–t = impulse; slope of p–t = net force. Bouncing gives a larger $\\Delta p$ than stopping. Longer time, smaller force.',
    },
    {
      id: '4.3',
      ced: '4.3.A–B',
      title: 'Conservation of Linear Momentum',
      minutes: 10,
      summary:
        'If the net external force on a system is zero, its total momentum stays constant, and so does the velocity of its center of mass. Whether momentum of a system changes depends on which objects you include.',
      body: String.raw`### Why it is conserved
When A pushes on B, B pushes back on A with an equal and opposite force for the same time. So the two impulses are equal and opposite. Whatever momentum A loses, B gains.

If no outside force acts, the total can't change:

$$m_1\vec{v}_{1,i} + m_2\vec{v}_{2,i} = m_1\vec{v}_{1,f} + m_2\vec{v}_{2,f}$$

### Choose the system
| Net external force on the system | Total momentum of the system |
|---|---|
| Zero | Constant |
| Not zero | Changes by the impulse from outside |

**Example:** a ball falls toward the ground. For the **ball alone**, Earth's pull is an outside force, so its momentum changes. For the **ball and Earth** together, that pull is internal, so the total is constant. Momentum is never lost. It moves between the system and its surroundings.

### Center of mass
A system can be treated as one object moving with its center-of-mass velocity:

$$\vec{v}_{cm} = \frac{\sum m_i\vec{v}_i}{\sum m_i} = \frac{\sum \vec{p}_i}{\sum m_i}$$

With no net external force, $\vec{v}_{cm}$ is constant, whatever the parts do.

### Two dimensions
Momentum is conserved in x and in y **separately**. If a ball moving in the +x direction hits a still ball and moves off at an angle upward, the other ball must move partly **downward**, so that the y-momenta still add to zero. On the exam you may need to set up these equations or reason with them, but you won't have to solve two at once.

` + steps({
        title: 'A 60 kg skater at rest throws a 3 kg ball forward at 10 m/s. The ice has no friction. How fast does the skater move?',
        steps: [
          { title: 'Choose the system', body: 'Skater and ball. The throw is an internal force, and there is no friction, so horizontal momentum is constant.' },
          { title: 'Write the total before', body: 'Everything is at rest, so $p_i = 0$.' },
          { title: 'Set the total after equal to it', body: '$0 = (3)(10) + (60)v$' },
          { title: 'Solve', body: '$v = -\\dfrac{30}{60} = -0.5$ m/s' },
        ],
        answer: '0.5 m/s backward. The skater and ball have equal and opposite momenta of 30 kg·m/s.',
      }),
      precheck: {
        question: 'When is the total momentum of a system constant?',
        choices: [
          'When the net external force on it is zero',
          'Only when no kinetic energy is lost',
          'Only when nothing in the system moves',
          'When the objects have equal masses',
        ],
        answer: 0,
        explanations: [
          'Correct. Internal forces can’t change the total.',
          'Incorrect. Momentum is conserved in inelastic collisions too.',
          'Incorrect. The parts can move in any way.',
          'Incorrect. The masses don’t matter for this rule.',
        ],
      },
      checkpoints: [
        {
          question: 'A 4 kg cart moving right at 3 m/s hits a 2 kg cart at rest. Afterward, the 2 kg cart moves right at 4 m/s. What is the velocity of the 4 kg cart?',
          choices: ['1 m/s to the right', '1 m/s to the left', '3 m/s to the right', '2 m/s to the right'],
          answer: 0,
          explanations: [
            'Correct. $12 = 4v + (2)(4)$, so $v = 1$ m/s.',
            'Incorrect. $12 - 8 = +4$, so the cart keeps moving right.',
            'Incorrect. It gave momentum to the other cart, so it must slow down.',
            'Incorrect. That is the speed if they had stuck together: $12/6 = 2$.',
          ],
        },
        {
          question: 'A firework moving straight up explodes into many pieces. Ignoring air resistance, how does the center of mass move just after the explosion?',
          choices: [
            'At the same velocity as just before the explosion',
            'It stops, because the pieces go in all directions',
            'Straight down at once',
            'In the direction of the largest piece',
          ],
          answer: 0,
          explanations: [
            'Correct. The explosion’s forces are internal. Only gravity, an external force, changes the motion of the center of mass.',
            'Incorrect. The pieces’ momenta add to the total from before.',
            'Incorrect. Gravity slows it gradually. It doesn’t reverse in an instant.',
            'Incorrect. No single piece decides the motion of the center of mass.',
          ],
        },
      ],
      revisit: 'Net external force = 0 → total $\\vec p$ and $\\vec v_{cm}$ constant. Internal impulses are equal and opposite. Pick the system first. In 2-D, conserve x and y separately.',
    },
    {
      id: '4.4',
      ced: '4.4.A',
      title: 'Elastic and Inelastic Collisions',
      minutes: 9,
      summary:
        'Momentum is conserved in every collision of an isolated system. Kinetic energy is conserved only in elastic ones. In a perfectly inelastic collision the objects stick together.',
      body: String.raw`### Three kinds
| Collision | Total momentum | Total kinetic energy |
|---|---|---|
| **Elastic** | Same | Same |
| **Inelastic** | Same | Decreases |
| **Perfectly inelastic** (they stick) | Same | Decreases the most possible |

In an inelastic collision, the missing kinetic energy becomes thermal energy, sound, or energy used to bend the objects. The total energy is still conserved.

In an elastic collision, each object's kinetic energy can change. Only the **total** stays the same.

### How to tell
1. Use momentum to find any missing velocity.
2. Add up $\frac{1}{2}mv^2$ before and after.
3. Same total: elastic. Smaller total: inelastic. If the objects move together afterward: perfectly inelastic.

If a problem gives a total that is **larger** afterward, energy was released inside the system, as in an explosion.

### Sticking together
Both objects have the same final velocity:

$$m_1v_1 + m_2v_2 = (m_1 + m_2)v_f$$

` + steps({
        title: 'A 2 kg cart at 6 m/s hits a 4 kg cart at rest, and they stick. Find the final speed and the kinetic energy lost.',
        steps: [
          { title: 'Conserve momentum', body: '$(2)(6) + 0 = (2 + 4)v_f$, so $v_f = 2$ m/s' },
          { title: 'Kinetic energy before', body: '$K_i = \\frac{1}{2}(2)(6)^2 = 36$ J' },
          { title: 'Kinetic energy after', body: '$K_f = \\frac{1}{2}(6)(2)^2 = 12$ J' },
          { title: 'Compare', body: '$36 - 12 = 24$ J became other kinds of energy.' },
        ],
        answer: '2 m/s, with 24 J of kinetic energy lost, which is two-thirds of it. Momentum was 12 kg·m/s before and after.',
      }) + String.raw`

### A common exam setup
A block hits another, they stick, and then they slide up a ramp or swing on a string. Use **momentum for the collision**, then **energy for the motion after it**. Don't use energy through the collision, because kinetic energy is lost there.`,
      blocks: [
        { type: 'sim', sim: 'collision-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'What kind of collision?',
            buckets: ['Elastic', 'Inelastic', 'Perfectly inelastic'],
            items: [
              { label: 'Two train cars couple together', bucket: 2, why: 'They move with one velocity afterward.' },
              { label: 'Total kinetic energy: 20 J before, 20 J after', bucket: 0, why: 'The total kinetic energy didn’t change.' },
              { label: 'A dropped ball bounces to 60% of its first height', bucket: 1, why: 'It leaves the floor slower than it arrived, but it doesn’t stick.' },
              { label: 'A dart sticks in a hanging block of wood', bucket: 2, why: 'The dart and the block move together.' },
              { label: 'Carts with magnets push each other away without touching, and no energy is lost', bucket: 0, why: 'Contact isn’t needed. The total kinetic energy is the same afterward.' },
              { label: 'Two cars crash, crumple and bounce apart', bucket: 1, why: 'Bending metal uses kinetic energy, and they don’t stick.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What is conserved in an elastic collision but not in an inelastic one?',
        choices: ['Total kinetic energy', 'Total momentum', 'Total energy', 'Total mass'],
        answer: 0,
        explanations: [
          'Correct. That is what makes a collision elastic.',
          'Incorrect. Momentum is conserved in both, if the system is isolated.',
          'Incorrect. Total energy is always conserved. It only changes form.',
          'Incorrect. Mass is the same in both.',
        ],
      },
      checkpoints: [
        {
          question: 'A 1 kg cart at 4 m/s hits a 3 kg cart at rest. Afterward the 1 kg cart moves at −2 m/s and the 3 kg cart at 2 m/s. What kind of collision is it?',
          choices: [
            'Elastic, because the total kinetic energy is 8 J before and after',
            'Inelastic, because the first cart slowed down',
            'Perfectly inelastic, because both have the same speed afterward',
            'Impossible, because momentum isn’t conserved',
          ],
          answer: 0,
          explanations: [
            'Correct. Before: $\\frac{1}{2}(1)(16) = 8$ J. After: $\\frac{1}{2}(1)(4) + \\frac{1}{2}(3)(4) = 2 + 6 = 8$ J.',
            'Incorrect. One cart can lose kinetic energy while the total stays the same.',
            'Incorrect. They have the same speed but opposite directions, so they aren’t stuck together.',
            'Incorrect. Before: 4 kg·m/s. After: $-2 + 6 = 4$ kg·m/s.',
          ],
        },
        {
          question: 'A 1 kg block of clay moving at 6 m/s sticks to a 2 kg block at rest on a frictionless surface. They slide up a frictionless ramp. How high do they go? (g = 10 m/s²)',
          choices: ['0.2 m', '1.8 m', '0.6 m', '0.4 m'],
          answer: 0,
          explanations: [
            'Correct. Momentum gives $v = 6/3 = 2$ m/s. Then energy gives $h = v^2/(2g) = 4/20 = 0.2$ m.',
            'Incorrect. That uses 6 m/s for the ramp, as if the collision changed nothing.',
            'Incorrect. That conserves kinetic energy through the collision: $18 = (3)(10)h$. Sticking loses kinetic energy.',
            'Incorrect. That leaves out the 1/2 in kinetic energy.',
          ],
        },
      ],
      revisit: 'Isolated system: $\\vec p$ always conserved. Elastic: total K same. Inelastic: K drops. Stick: $m_1v_1 + m_2v_2 = (m_1+m_2)v_f$. Momentum for the crash, then energy for the ramp or swing.',
    },
  ],
};

export default pack;
