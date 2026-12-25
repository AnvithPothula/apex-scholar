/**
 * AP Physics 1 Unit 5: Torque and Rotational Dynamics — study pack.
 *
 * Written against the AP Physics 1: Algebra-Based CED (topics 5.1–5.6).
 * Boundary statements followed: directions are only clockwise or
 * counterclockwise; the vector direction of torque isn't used; rotational
 * inertia is calculated for five or fewer objects, and formulas for extended
 * bodies are always given; rotation stays in one plane. g = 10 m/s² and every
 * number was recomputed.
 *
 * Activities: torque-lab ("One force" is rebuilt from the Interactive Torque
 * Diagram MicroSim in Dan McCreary's Introduction to Physics, CC BY-NC-SA 4.0;
 * "Balance a beam" is Apex's own), spin-lab (Apex), a graph of angular velocity
 * and two sorts.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-1/unit-5',
  subject: 'AP Physics 1: Algebra-Based',
  unit: 'Unit 5: Torque and Rotational Dynamics',
  examWeight: '10–15% of the exam',
  intro:
    'Everything you know about straight-line motion has a twin for rotation. Position becomes angle, force becomes torque, and mass becomes rotational inertia. ' +
    'Learn the pairs, and you can reuse the same equations and the same reasoning.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The "One force" view of the torque simulation is rebuilt from its Interactive Torque Diagram MicroSim.',
    },
  ],
  sections: [
    {
      id: '5.1',
      ced: '5.1.A',
      title: 'Rotational Kinematics',
      minutes: 8,
      summary:
        'Angular displacement, angular velocity and angular acceleration describe rotation. They follow the same equations as straight-line motion, as long as the angular acceleration is constant and angles are in radians.',
      body: String.raw`### Three quantities
| Quantity | Linear twin | Unit |
|---|---|---|
| Angular displacement, $\Delta\theta$ | $\Delta x$ | rad |
| Angular velocity, $\omega$ | $v$ | rad/s |
| Angular acceleration, $\alpha$ | $a$ | rad/s² |

The averages are rates of change:

$$\omega_{avg} = \frac{\Delta\theta}{\Delta t} \qquad \alpha_{avg} = \frac{\Delta\omega}{\Delta t}$$

One full turn is $2\pi$ radians, about 6.28 rad. Choose one direction, clockwise or counterclockwise, to be positive.

### Rigid systems
A **rigid system** keeps its shape as it turns. Its points move in different directions, so you can't model it as a single object. The exception is when its spin doesn't matter. For example, Earth's spin can be ignored when you study its orbit around the Sun.

### Constant angular acceleration
Swap each letter for its twin:

$$\omega = \omega_0 + \alpha t$$

$$\theta = \theta_0 + \omega_0 t + \tfrac{1}{2}\alpha t^2$$

$$\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)$$

### Graphs
The rules don't change either:
- The **slope** of a $\theta$–$t$ graph is $\omega$.
- The **slope** of an $\omega$–$t$ graph is $\alpha$.
- The **area** under an $\omega$–$t$ graph is $\Delta\theta$.

${graph({
  title: 'Angular velocity over time',
  x: [0, 6], y: [-20, 20],
  xLabel: 't (s)', yLabel: 'ω (rad/s)',
  curves: [{ expr: 'w + a*x', label: 'ω = ω₀ + αt' }],
  params: {
    w: { min: -8, max: 8, value: 8, step: 1, label: 'ω₀' },
    a: { min: -3, max: 2, value: -2, step: 0.5, label: 'α' },
  },
})}

With $\omega_0 = 8$ and $\alpha = -2$, the line crosses zero at 4 s. The wheel stops for an instant and then turns the other way.

${steps({
  title: 'A fan speeds up from rest to 30 rad/s in 5.0 s. How many turns does it make?',
  steps: [
    { title: 'Find the angular acceleration', body: '$\\alpha = \\frac{\\Delta\\omega}{\\Delta t} = \\frac{30 - 0}{5.0} = 6.0$ rad/s²' },
    { title: 'Find the angular displacement', body: '$\\Delta\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2 = 0 + \\frac{1}{2}(6.0)(5.0)^2 = 75$ rad' },
    { title: 'Change radians to turns', body: '$75 \\div 2\\pi \\approx 12$ turns' },
    { title: 'Check with the graph', body: 'The area under the line is a triangle: $\\frac{1}{2}(5.0)(30) = 75$ rad.' },
  ],
  answer: 'About 12 turns.',
})}`,
      precheck: q(
        'A wheel turns at 4 rad/s and speeds up at 2 rad/s². What is its angular velocity after 3 s?',
        ['10 rad/s', '6 rad/s', '8 rad/s', '21 rad/s'],
        [
          'Correct. $\\omega = 4 + (2)(3) = 10$ rad/s.',
          'Incorrect. This is only the change. Add the 4 rad/s it started with.',
          'Incorrect. This multiplies 4 by 2. Use $\\omega = \\omega_0 + \\alpha t$.',
          'Incorrect. This is the angular displacement, $(4)(3) + \\frac{1}{2}(2)(3)^2 = 21$ rad.',
        ]
      ),
      checkpoints: [
        q(
          'A wheel turning at 20 rad/s slows at a constant rate and stops after turning 50 rad. What is its angular acceleration?',
          ['−4 rad/s²', '−0.4 rad/s²', '−8 rad/s²', '−2.5 rad/s²'],
          [
            'Correct. $0 = 20^2 + 2\\alpha(50)$, so $\\alpha = -400/100 = -4$ rad/s².',
            'Incorrect. This is −20/50, which divides an angular velocity by an angle.',
            'Incorrect. This leaves out the 2 in $2\\alpha\\Delta\\theta$.',
            'Incorrect. This is −50/20. Use $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$.',
          ]
        ),
        q(
          'An ω–t graph is a straight line from 2 rad/s at t = 0 to 6 rad/s at t = 4 s. What is the angular displacement in those 4 s?',
          ['16 rad', '24 rad', '1 rad', '8 rad'],
          [
            'Correct. The area is the average, 4 rad/s, times 4 s.',
            'Incorrect. This uses the final value, 6 rad/s, for the whole time.',
            'Incorrect. This is the slope, which is the angular acceleration.',
            'Incorrect. This is only the triangle or only the rectangle. Add both parts of the area.',
          ]
        ),
      ],
      revisit:
        'Pairs: Δθ with Δx, ω with v, α with a. The constant-acceleration equations have the same form. On an ω–t graph, the slope is α and the area is Δθ. One turn is 2π rad.',
    },
    {
      id: '5.2',
      ced: '5.2.A',
      title: 'Connecting Linear and Rotational Motion',
      minutes: 5,
      summary:
        'Every point on a rigid system has the same angular velocity and angular acceleration. A point farther from the axis moves a longer distance and has a greater speed.',
      body: String.raw`### Three bridges
Multiply an angular quantity by the distance $r$ from the axis to get its linear twin:

$$s = r\theta \qquad v = r\omega \qquad a_T = r\alpha$$

These work only with **radians**. $a_T$ is the **tangential** acceleration. It changes a point's speed.

### Same ω, different v
Two children ride a merry-go-round. One is 1 m from the center, and the other is 2 m from it.

| | Inner child | Outer child |
|---|---|---|
| Angular velocity | $\omega$ | $\omega$, the same |
| Speed | $(1)\omega$ | $(2)\omega$, twice as much |
| Angle in 1 s | the same | the same |
| Distance in 1 s | $s$ | $2s$ |

This is the most common mistake in the unit. "Which one moves faster?" can mean $v$ or $\omega$. Say which one you mean.

### Two accelerations
A point on a turning wheel can have two accelerations at once:
- **Tangential**, $a_T = r\alpha$, along the motion. It's zero if the wheel turns at a steady rate.
- **Centripetal**, $a_c = v^2/r$, toward the axis. It's there whenever the wheel turns.

${steps({
  title: 'A bicycle wheel has a radius of 0.40 m. The bicycle rolls 12 m in 3.0 s at a steady speed. Find ω and the angle turned.',
  steps: [
    { title: 'Find the speed', body: '$v = \\frac{12}{3.0} = 4.0$ m/s' },
    { title: 'Change it to angular velocity', body: '$\\omega = \\frac{v}{r} = \\frac{4.0}{0.40} = 10$ rad/s' },
    { title: 'Find the angle', body: '$\\Delta\\theta = \\frac{s}{r} = \\frac{12}{0.40} = 30$ rad' },
    { title: 'Check', body: '$\\omega t = (10)(3.0) = 30$ rad, which matches.' },
  ],
  answer: 'ω = 10 rad/s, and the wheel turns 30 rad.',
})}`,
      precheck: q(
        'Point A is on the rim of a spinning disk. Point B is halfway to the center. How do they compare?',
        [
          'They have the same angular velocity, and A has twice the speed',
          'They have the same speed, and A has twice the angular velocity',
          'They have the same speed and the same angular velocity',
          'A has twice the speed and twice the angular velocity',
        ],
        [
          'Correct. They turn through the same angle in the same time, but A travels a larger circle.',
          'Incorrect. All points on a rigid disk share one angular velocity.',
          'Incorrect. A covers more distance in the same time.',
          'Incorrect. The angular velocity is the same for both.',
        ]
      ),
      checkpoints: [
        q(
          'A disk of radius 0.30 m has an angular acceleration of 4.0 rad/s². What is the tangential acceleration of a point on its rim?',
          ['1.2 m/s²', '13 m/s²', '4.0 m/s²', '4.8 m/s²'],
          [
            'Correct. $a_T = r\\alpha = (0.30)(4.0) = 1.2$ m/s².',
            'Incorrect. This divides 4.0 by 0.30. Multiply by the radius.',
            'Incorrect. This is the angular acceleration.',
            'Incorrect. This is $r\\omega^2$ with 4.0 used as an angular velocity.',
          ]
        ),
        q(
          'A wheel turns at a constant angular velocity. Which describes a point on its rim?',
          [
            'Its tangential acceleration is zero, but its centripetal acceleration is not',
            'Both of its accelerations are zero',
            'Its centripetal acceleration is zero, but its tangential acceleration is not',
            'Its linear velocity is constant',
          ],
          [
            'Correct. Its speed is constant, but its direction keeps changing.',
            'Incorrect. Moving in a circle always takes a centripetal acceleration.',
            'Incorrect. With no angular acceleration, $a_T = r\\alpha = 0$.',
            'Incorrect. Its speed is constant, but the direction of its velocity changes.',
          ]
        ),
      ],
      revisit:
        'Multiply by r: s = rθ, v = rω, and tangential acceleration = rα (radians only). All points share ω and α. Points farther out have more speed.',
    },
    {
      id: '5.3',
      ced: '5.3.A, 5.3.B',
      title: 'Torque',
      minutes: 7,
      summary:
        'Torque is how strongly a force turns a system about an axis. It depends on the force, on how far from the axis it acts, and on the angle. Only the part of the force perpendicular to the position vector counts.',
      body: String.raw`### The equation

$$\tau = r_\perp F = rF\sin\theta$$

- $r$ is the distance from the axis to where the force acts.
- $\theta$ is the angle between the force and the line from the axis to that point.
- $r_\perp = r\sin\theta$ is the **lever arm**.

Torque is measured in **N·m**. Don't call this a joule. A joule is energy.

### Two ways to see it
1. **Split the force.** Only the part perpendicular to $r$, which is $F\sin\theta$, turns the system.
2. **Use the lever arm.** Extend the force into a long line, called the **line of action**. The lever arm is the shortest distance from the axis to that line.

Both give the same number. The lever arm is often faster when the drawing already shows a perpendicular distance.

### When torque is zero
- The force acts **at the axis**, so $r = 0$.
- The force points **straight at or away from the axis**, so $\sin\theta = 0$.

That's why you can't open a door by pushing on its hinges, or by pushing its edge toward the hinges.

### Force diagrams
A **free-body diagram** treats the object as a dot. That isn't enough here, because torque depends on **where** each force acts. A **force diagram** draws the object's shape and puts each force's tail where it acts. Weight acts at the center of mass.

${steps({
  title: 'You push with 40 N on a wrench, 0.25 m from the bolt, at 30° to the handle. Find the torque.',
  steps: [
    { title: 'Find the lever arm', body: '$r_\\perp = r\\sin\\theta = (0.25)\\sin 30° = 0.125$ m' },
    { title: 'Multiply by the force', body: '$\\tau = (0.125)(40) = 5.0$ N·m' },
    { title: 'Compare with a perpendicular push', body: 'At 90°, the torque is $(0.25)(40) = 10$ N·m, which is twice as much.' },
  ],
  answer: '5.0 N·m',
})}`,
      blocks: [sim('torque-lab', 'angle')],
      precheck: q(
        'Where should you push on a door to open it with the least force?',
        [
          'At the edge far from the hinges, perpendicular to the door',
          'Near the hinges, perpendicular to the door',
          'At the edge far from the hinges, toward the hinges',
          'It doesn’t matter, because the door’s mass is the same',
        ],
        [
          'Correct. This makes the lever arm as long as possible.',
          'Incorrect. The lever arm is short, so you need a larger force.',
          'Incorrect. This force points at the axis, so its torque is zero.',
          'Incorrect. Torque depends on where and how you push.',
        ]
      ),
      checkpoints: [
        q(
          'A 20 N force acts 0.50 m from an axis, at 90° to the position vector. The angle is changed to 30°. What happens to the torque?',
          [
            'It falls from 10 N·m to 5 N·m',
            'It falls from 10 N·m to 3.3 N·m',
            'It stays at 10 N·m',
            'It rises from 5 N·m to 10 N·m',
          ],
          [
            'Correct. $\\sin 30° = 0.5$, so the torque is halved.',
            'Incorrect. Torque depends on the sine of the angle, not on the angle itself.',
            'Incorrect. The angle changes the lever arm.',
            'Incorrect. The torque is greatest at 90°, so moving away from 90° lowers it.',
          ]
        ),
        q(
          'Why do you need a force diagram, and not a free-body diagram, to analyze torque?',
          [
            'Torque depends on where each force acts, and a dot can’t show that',
            'A free-body diagram leaves out the weight',
            'A free-body diagram can’t show directions',
            'Torque doesn’t depend on forces',
          ],
          [
            'Correct. A force diagram shows each force’s location relative to the axis.',
            'Incorrect. Weight belongs on both.',
            'Incorrect. Both show directions.',
            'Incorrect. Torques come from forces.',
          ]
        ),
      ],
      revisit:
        'Torque = rF sin θ = lever arm × force, in N·m. The lever arm is the perpendicular distance from the axis to the line of action. A force through the axis has no torque. Force diagrams show where forces act.',
    },
    {
      id: '5.4',
      ced: '5.4.A, 5.4.B',
      title: 'Rotational Inertia',
      minutes: 7,
      summary:
        'Rotational inertia is how hard it is to change a system’s rotation. It depends on mass and, even more, on how far that mass is from the axis. It’s smallest about an axis through the center of mass.',
      body: String.raw`### The definition
For one small object a distance $r$ from the axis:

$$I = mr^2$$

For several objects, add them:

$$I_{tot} = \sum m_i r_i^2$$

The unit is **kg·m²**. The distance is **squared**, so moving a mass twice as far out makes its rotational inertia four times as large. Doubling the mass only doubles it.

### Same mass, different shapes
A hoop and a solid disk have the same mass and radius. The hoop has **more** rotational inertia, because all of its mass is at the edge. Much of the disk's mass is near the center.

You don't need to memorize formulas for shapes. The exam gives them. You do need to rank shapes by asking: **how far is the mass from the axis?**

### Moving the axis
Rotational inertia is always measured **about an axis**. It's smallest when the axis goes through the center of mass. For a parallel axis a distance $d$ away, use the **parallel axis theorem**:

$$I' = I_{cm} + Md^2$$

${steps({
  title: 'Two 2.0 kg balls are joined by a light rod 1.0 m long. Compare I about the middle and about one end.',
  steps: [
    { title: 'About the middle', body: 'Each ball is 0.50 m away. $I = 2(2.0)(0.50)^2 = 1.0$ kg·m²' },
    { title: 'About one end', body: 'One ball is at 0, and the other is at 1.0 m. $I = 0 + (2.0)(1.0)^2 = 2.0$ kg·m²' },
    { title: 'Check with the parallel axis theorem', body: '$M = 4.0$ kg and $d = 0.50$ m. $I = 1.0 + (4.0)(0.50)^2 = 2.0$ kg·m²' },
  ],
  answer: '1.0 kg·m² about the middle and 2.0 kg·m² about the end. The middle is the center of mass, so it gives the smaller value.',
})}`,
      blocks: [
        sort('What happens to the rotational inertia?', ['Increases', 'Decreases', 'Stays the same'], [
          ['A skater stretches out their arms', 0, 'Mass moves farther from the axis.'],
          ['A diver tucks their knees to their chest', 1, 'Mass moves closer to the axis.'],
          ['A disk spins faster', 2, 'Rotational inertia doesn’t depend on speed.'],
          ['A rod’s axis is moved from its middle to its end', 0, 'It’s smallest about the center of mass.'],
          ['A disk is replaced by a hoop of the same mass and radius', 0, 'All of the hoop’s mass is at the edge.'],
          ['The torque on a wheel is doubled', 2, 'Torque changes the motion, not the inertia.'],
        ]),
      ],
      precheck: q(
        'A small mass is moved from 1 m to 3 m from the axis. What happens to its rotational inertia?',
        ['It becomes 9 times as large', 'It becomes 3 times as large', 'It becomes 6 times as large', 'It stays the same'],
        [
          'Correct. $I = mr^2$, and $3^2 = 9$.',
          'Incorrect. The distance is squared.',
          'Incorrect. This is 3 times 2. The distance is squared, not doubled.',
          'Incorrect. The mass is the same, but its distance from the axis changed.',
        ]
      ),
      checkpoints: [
        q(
          'A light rod has a 1 kg mass at 2 m from the axis and a 4 kg mass at 1 m from it. Which adds more to the rotational inertia?',
          [
            'Neither, because both add 4 kg·m²',
            'The 4 kg mass, because it’s heavier',
            'The 1 kg mass, because it’s farther away',
            'The 4 kg mass, because it’s closer to the axis',
          ],
          [
            'Correct. $(1)(2)^2 = 4$ and $(4)(1)^2 = 4$.',
            'Incorrect. Distance matters too, and it’s squared.',
            'Incorrect. The greater distance only makes up for the smaller mass.',
            'Incorrect. Being closer lowers its contribution.',
          ]
        ),
        q(
          'A 3.0 kg rod has a rotational inertia of 1.0 kg·m² about its center. What is it about a parallel axis 1.0 m from the center?',
          ['4.0 kg·m²', '3.0 kg·m²', '2.0 kg·m²', '1.0 kg·m²'],
          [
            'Correct. $I = I_{cm} + Md^2 = 1.0 + (3.0)(1.0)^2 = 4.0$ kg·m².',
            'Incorrect. This is only $Md^2$. Add the value about the center.',
            'Incorrect. This adds 1.0 and 1.0 and leaves out the mass.',
            'Incorrect. Moving the axis away from the center of mass increases it.',
          ]
        ),
      ],
      revisit:
        'For a small object, I = mr². Add them for a system. Distance is squared. Hoop > disk for the same mass and radius. I is smallest about the center of mass, and I′ = I(cm) + Md² for a parallel axis.',
    },
    {
      id: '5.5',
      ced: '5.5.A',
      title: 'Rotational Equilibrium',
      minutes: 7,
      summary:
        'If the net torque on a system is zero, its angular velocity stays constant. A system can be in rotational equilibrium without being in translational equilibrium, and the other way around.',
      body: String.raw`### Newton's first law for rotation

$$\sum \tau = 0 \quad \Rightarrow \quad \omega \text{ is constant}$$

**Constant** includes zero, but it doesn't have to be zero. A ceiling fan turning at a steady rate is in rotational equilibrium. The motor's torque is balanced by the torque from friction and air.

### Two separate conditions
| Condition | What it tells you |
|---|---|
| $\sum F = 0$ | The center of mass has constant velocity |
| $\sum \tau = 0$ | The angular velocity is constant |

One can be true without the other. Two equal and opposite forces on opposite edges of a disk have a net force of zero, but they both turn it the same way. The disk speeds up its rotation while its center stays put.

### Solving a balance problem
1. Draw a **force diagram**. Put the weight of a uniform beam at its center.
2. **Choose an axis.** If the system isn't rotating at all, any point works. Choose one where an unknown force acts, because that force then has no torque.
3. Set the clockwise torques equal to the counterclockwise torques.
4. Use $\sum F = 0$ for anything left.

${steps({
  title: 'A 60 kg person stands on a plank held up at both ends. Find both support forces.',
  steps: [
    { title: 'List what you know', body: 'The plank is uniform, 4.0 m long and 10 kg. The person stands 1.0 m from the left end.' },
    { title: 'Choose the left end as the axis', body: 'The left support force acts there, so its torque is zero.' },
    { title: 'Balance the torques', body: '$F_R(4.0) = (100)(2.0) + (600)(1.0) = 800$ N·m, so $F_R = 200$ N' },
    { title: 'Balance the forces', body: '$F_L + F_R = 100 + 600 = 700$ N, so $F_L = 500$ N' },
    { title: 'Check that it makes sense', body: 'The person is closer to the left end, so the left support pushes harder.' },
  ],
  answer: 'The left support pushes with 500 N, and the right support pushes with 200 N.',
})}`,
      blocks: [
        sim('torque-lab', 'balance'),
        sort('Which kind of equilibrium?', ['Rotational only', 'Translational only', 'Both'], [
          ['A ceiling fan turns at a steady rate in place', 2, 'Its center is still, and its angular velocity is constant.'],
          ['A block slides down a ramp and speeds up without turning', 0, 'It accelerates, but its angular velocity stays zero.'],
          ['Equal and opposite forces on opposite edges start a disk spinning', 1, 'The net force is zero, but the net torque isn’t.'],
          ['A balanced seesaw is at rest', 2, 'Neither its velocity nor its angular velocity changes.'],
          ['A falling book doesn’t turn as it speeds up', 0, 'Gravity acts at its center of mass and makes no torque about it.'],
        ]),
      ],
      precheck: q(
        'A wheel turns at a constant 5 rad/s. What is the net torque on it?',
        ['Zero', 'Positive and constant', 'Negative and constant', 'It depends on its rotational inertia'],
        [
          'Correct. A constant angular velocity means there is no net torque.',
          'Incorrect. A net torque would change the angular velocity.',
          'Incorrect. This would slow it down.',
          'Incorrect. If the angular acceleration is zero, the net torque is zero for any inertia.',
        ]
      ),
      checkpoints: [
        q(
          'A 30 kg child sits 1.5 m from the center of a balanced seesaw. Where should a 45 kg child sit on the other side?',
          ['1.0 m from the center', '1.5 m from the center', '2.25 m from the center', '0.67 m from the center'],
          [
            'Correct. $(30)(1.5) = 45 = (45)(1.0)$.',
            'Incorrect. The heavier child would then have the greater torque.',
            'Incorrect. This puts the heavier child farther out. They need to be closer.',
            'Incorrect. This is 30 divided by 45. Multiply it by 1.5 m.',
          ]
        ),
        q(
          'Two equal and opposite forces act on opposite edges of a disk, and both turn it clockwise. Which describes the disk?',
          [
            'The net force is zero, and the net torque isn’t zero',
            'The net torque is zero, and the net force isn’t zero',
            'The net force and the net torque are both zero',
            'Neither the net force nor the net torque is zero',
          ],
          [
            'Correct. Its center stays put while its rotation speeds up.',
            'Incorrect. The forces cancel, but both torques are clockwise.',
            'Incorrect. The torques point the same way, so they add.',
            'Incorrect. Equal and opposite forces add to zero.',
          ]
        ),
      ],
      revisit:
        'Net torque zero means ω is constant, not always zero. Net force zero is a separate condition. For balance problems, put the axis where an unknown force acts, and set clockwise torque equal to counterclockwise torque.',
    },
    {
      id: '5.6',
      ced: '5.6.A',
      title: 'Newton’s Second Law in Rotational Form',
      minutes: 9,
      summary:
        'A net torque gives a system an angular acceleration. It’s proportional to the net torque and inversely proportional to the rotational inertia. Problems with a hanging block need one equation for the block and one for the pulley.',
      body: String.raw`### The equation

$$\alpha_{sys} = \frac{\sum \tau}{I_{sys}}$$

It's the twin of $a = \frac{\sum F}{m}$. The angular acceleration points the same way as the net torque: clockwise or counterclockwise.

| Change | Effect on α |
|---|---|
| Net torque doubles | Doubles |
| Rotational inertia doubles | Halves |
| Masses move twice as far out | About a quarter, if the masses are most of $I$ |

### Hanging block and pulley
When a pulley has mass, the string's tension is **not** equal to the weight of the block. Treat the parts separately:

1. **Block (linear):** $mg - T = ma$
2. **Pulley (rotational):** $TR = I\alpha$
3. **Link:** the string doesn't slip, so $a = R\alpha$

If the block falls and speeds up, $T$ must be **less than** $mg$. If $T$ equaled $mg$, the block wouldn't accelerate.

${steps({
  title: 'A 2.0 kg block hangs from a string around a 4.0 kg pulley. Find its acceleration and the tension.',
  steps: [
    { title: 'List what you know', body: 'The pulley has $R = 0.50$ m and $I = \\frac{1}{2}MR^2$. Both are given on the exam.' },
    { title: 'Block', body: '$mg - T = ma$, so $20 - T = 2.0a$' },
    { title: 'Pulley', body: '$TR = \\frac{1}{2}MR^2 \\cdot \\frac{a}{R}$. The $R$ cancels, so $T = \\frac{1}{2}Ma = 2.0a$' },
    { title: 'Combine', body: '$20 - 2.0a = 2.0a$, so $a = 5.0$ m/s²' },
    { title: 'Find the tension', body: '$T = 2.0(5.0) = 10$ N. This is less than the 20 N weight, as it should be.' },
  ],
  answer: 'a = 5.0 m/s² and T = 10 N.',
})}

### In the simulation
Keep the pull the same and move the masses from 0.20 m to 0.40 m. The angular acceleration drops to less than half. Then compare that with doubling the mass.`,
      blocks: [sim('spin-lab'), sim('pulley-lab', 'one')],
      precheck: q(
        'The net torque on a wheel is 6 N·m, and its rotational inertia is 2 kg·m². What is its angular acceleration?',
        ['3 rad/s²', '12 rad/s²', '0.33 rad/s²', '8 rad/s²'],
        [
          'Correct. $\\alpha = 6/2 = 3$ rad/s².',
          'Incorrect. Divide by the rotational inertia. Don’t multiply.',
          'Incorrect. This is upside down.',
          'Incorrect. This adds the two numbers.',
        ]
      ),
      checkpoints: [
        q(
          'A hoop and a solid disk have the same mass and radius. The same net torque acts on each. Which has the greater angular acceleration?',
          [
            'The disk, because its rotational inertia is smaller',
            'The hoop, because its rotational inertia is larger',
            'Both are the same, because their masses are equal',
            'Both are the same, because the torques are equal',
          ],
          [
            'Correct. More of the disk’s mass is near the axis.',
            'Incorrect. A larger rotational inertia gives a smaller angular acceleration.',
            'Incorrect. The mass is arranged differently.',
            'Incorrect. Angular acceleration also depends on rotational inertia.',
          ]
        ),
        q(
          'A block hangs from a string wrapped around a pulley that has mass. The block falls and speeds up. How does the tension compare with the block’s weight?',
          [
            'The tension is less than the weight',
            'The tension equals the weight',
            'The tension is greater than the weight',
            'The tension is zero',
          ],
          [
            'Correct. The net force on the block is downward.',
            'Incorrect. Then the block wouldn’t accelerate.',
            'Incorrect. Then the block would accelerate upward.',
            'Incorrect. The string must pull on the pulley to turn it.',
          ]
        ),
      ],
      revisit:
        'α = net torque ÷ I. For a block on a massive pulley: mg − T = ma for the block, TR = Iα for the pulley, and a = Rα to link them. The tension is less than the weight when the block speeds up as it falls.',
    },
  ],
};

export default pack;
