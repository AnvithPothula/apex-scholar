/**
 * AP Physics C: Mechanics Unit 6: Energy and Momentum of Rotating Systems — study pack.
 *
 * Written against the AP Physics C: Mechanics CED (topics 6.1–6.6). Boundary
 * statement followed: rolling friction isn't covered. What this course adds to
 * AP Physics 1 Unit 6 is taught in full: work and angular impulse as integrals,
 * L as a cross product, τ = dL/dt, slipping worked out with numbers, and the
 * energy of a circular orbit derived. g = 10 m/s², GM = 4.0 × 10¹⁴ for Earth,
 * and every number was recomputed. The lab in 6.5 practises the straight-line
 * graph of the exam's experimental question.
 *
 * Simulations: flyby-lab and slip-lab are new and original to Apex. rolling-lab
 * and the skater view of skater-lab are built from MicroSims in Dan McCreary's
 * Introduction to Physics (CC BY-NC-SA 4.0; see `credits`); orbit-lab is Apex's.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-c-mechanics/unit-6',
  subject: 'AP Physics C: Mechanics',
  unit: 'Unit 6: Energy and Momentum of Rotating Systems',
  examWeight: '10–15% of the exam',
  intro:
    'Unit 5 gave you torque and rotational inertia. Now you use them with energy and momentum, which solve problems where the torque keeps changing. ' +
    'You will find the speed of a falling rod, work out when a sliding ball starts to roll, and derive the energy of a satellite.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The ramp race and the skater simulation are built from its Rotational Inertia Race, Energy Distribution and Figure Skater MicroSims.',
    },
  ],
  sections: [
    {
      id: '6.1',
      ced: '6.1.A',
      title: 'Rotational Kinetic Energy',
      minutes: 6,
      summary: 'Add up the kinetic energy of every piece of a turning body, and you get one half Iω². If the center of mass moves too, add its translational kinetic energy.',
      body: String.raw`### Where the formula comes from
A piece of mass $m_i$ at distance $r_i$ from the axis moves at $v_i = r_i\omega$. Add up the kinetic energy of all the pieces:

$$K = \sum \tfrac{1}{2}m_i(r_i\omega)^2 = \tfrac{1}{2}\Big(\sum m_i r_i^2\Big)\omega^2$$

The part in brackets is the rotational inertia, so

$$K_{\text{rot}} = \tfrac{1}{2}I\omega^2$$

This is not a new kind of energy. It is the ordinary kinetic energy of the pieces. It is a **scalar**, in joules, and it isn't zero when the center of mass is at rest.

### Moving and turning

$$K_{\text{tot}} = \tfrac{1}{2}Mv_{\text{cm}}^2 + \tfrac{1}{2}I_{\text{cm}}\omega^2$$

Use $I$ about the **center of mass** here.

### Two ways to count
If a body turns about a **fixed** axis, you have a choice:

- use $\tfrac{1}{2}I\omega^2$ with $I$ about that axis, and stop there, or
- split it into the motion of the center of mass and the rotation about it.

Don't mix them. If you use $I$ about the axis **and** add $\tfrac{1}{2}Mv_{\text{cm}}^2$, you count the same energy twice.`
        + '\n\n' + steps({
          title: 'A 3.0 kg, 2.0 m uniform rod turns about one end at 4.0 rad/s. Find K in both ways.',
          steps: [
            { title: 'About the fixed axis', body: '$I = \\frac{1}{3}(3.0)(2.0)^2 = 4.0$ kg·m², so $K = \\frac{1}{2}(4.0)(4.0)^2 = 32$ J' },
            { title: 'Now split it: the center of mass', body: 'It is 1.0 m from the axis, so $v_{cm} = 4.0$ m/s and $\\frac{1}{2}(3.0)(4.0)^2 = 24$ J' },
            { title: 'Rotation about the center of mass', body: '$I_{cm} = \\frac{1}{12}(3.0)(2.0)^2 = 1.0$ kg·m², so $\\frac{1}{2}(1.0)(4.0)^2 = 8.0$ J' },
            { title: 'Add', body: '$24 + 8.0 = 32$ J' },
          ],
          answer: '32 J both ways. This is the parallel axis theorem again, multiplied by ½ω².',
        }),
      blocks: [
        sort('A rod turns about its center. What does each change do to its kinetic energy?', ['Increases', 'Stays the same', 'Decreases'],
          ['Move the axis to the end and keep ω the same', 'Increases', 'I goes from one twelfth to one third of ML².'],
          ['Reverse the direction of the turn', 'Stays the same', 'ω is squared, and energy is a scalar.'],
          ['Halve ω and double I', 'Decreases', 'ω² falls to a quarter, so K is half as large.'],
          ['Move some mass toward the axis and keep ω the same', 'Decreases', 'I is smaller.'],
          ['Double ω and make I a quarter as large', 'Stays the same', 'ω² is four times as large, which cancels the change in I.']),
      ],
      precheck: ask('A hoop and a solid disk have the same mass, radius and angular velocity. Each turns about its center. Compare their kinetic energies.',
        ['The hoop has twice as much', 'Its rotational inertia is MR², and the disk’s is half of that.'],
        ['The disk has twice as much', 'The disk has less rotational inertia, not more.'],
        ['They are equal, because M, R and ω match', 'Where the mass is matters too.'],
        ['Both are zero, because the centers don’t move', 'The pieces of each body are moving.']),
      checkpoints: [
        ask('A uniform rod turns about its center. The axis is moved to its end, and ω stays the same. How does K change?',
          ['It is 4 times as large', 'I goes from 1/12 to 1/3 of ML².'],
          ['It is 2 times as large', 'The distance to the far end doubles, but distance is squared in I.'],
          ['It is 3 times as large', 'That is the 1/4 that you add divided by the 1/12 you started with. You still have the 1/12.'],
          ['It doesn’t change', 'I depends on the axis.']),
        ask('A 1.0 kg wrench flies at 6.0 m/s and turns at 10 rad/s about its center of mass, where I = 0.040 kg·m². What is its kinetic energy?',
          ['20 J', '18 J from moving and 2.0 J from turning.'],
          ['18 J', 'That leaves out the rotation.'],
          ['2.0 J', 'That is only the rotation.'],
          ['16 J', 'Add the two parts. Don’t subtract them.']),
      ],
      revisit: 'K = ½Iω² is the kinetic energy of all the pieces. A body that moves and turns has ½Mv² for the center of mass plus ½Iω² about the center of mass. For a fixed axis, ½Iω² about that axis is already the total.',
    },
    {
      id: '6.2',
      ced: '6.2.A',
      title: 'Torque and Work',
      minutes: 8,
      summary: 'Work by a torque is the integral of torque over angle. Net work changes the rotational kinetic energy, even when the torque keeps changing.',
      body: String.raw`### The integral

$$W = \int_{\theta_1}^{\theta_2} \tau\,d\theta$$

The angle is in **radians**. If $\tau$ is constant, this is just $\tau\,\Delta\theta$. On a graph of **torque against angle**, it is the **area**.

- Torque in the direction of the turn: positive work.
- Torque against the turn: negative work.
- No turning: no work.

### Work and energy

$$W_{\text{net}} = \tfrac{1}{2}I\omega_2^2 - \tfrac{1}{2}I\omega_1^2$$

Use this when the torque depends on **angle** and the question asks for a **speed**. The constant-$\alpha$ equations don't work there, because $\alpha$ keeps changing.

Divide work by time, and you get the power: $P = \tau\omega$.

### Try it
The graph shows a torque and the work it has done so far. Set the start to 8 and the change to −4. The work reaches its peak exactly where the torque crosses zero, because the torque is the **slope** of the work graph.`
        + '\n\n' + graph({
          title: 'A changing torque and the work it has done', x: [0, 5], y: [-20, 40], xLabel: 'angle (rad)', yLabel: 'N·m, J',
          curves: [{ expr: 'a + b*x', label: 'torque' }, { expr: 'a*x + 0.5*b*x^2', label: 'work so far' }],
          params: { a: { min: 0, max: 8, value: 2, step: 1, label: 'torque at the start' }, b: { min: -4, max: 2, value: 2, step: 0.5, label: 'change per radian' } },
        })
        + '\n\n' + steps({
          title: 'A torque τ = 6θ² (N·m, rad) turns a resting wheel (I = 0.50 kg·m²) from θ = 0 to 2.0 rad. Find ω.',
          steps: [
            { title: 'Integrate the torque', body: '$W = \\int_0^{2.0} 6\\theta^2\\,d\\theta = 2(2.0)^3 = 16$ J' },
            { title: 'Use work and energy', body: 'The wheel starts at rest, so $16 = \\frac{1}{2}(0.50)\\omega^2$.' },
            { title: 'Solve', body: '$\\omega^2 = 64$, so $\\omega = 8.0$ rad/s' },
          ],
          answer: '8.0 rad/s. If you multiply the final torque (24 N·m) by the angle, you get 48 J, which is three times too much.',
        })
        + '\n\n' + steps({
          title: 'A uniform 1.2 m rod is hinged at one end and let go while level. How fast is its tip at the bottom?',
          steps: [
            { title: 'Work by the weight', body: 'At an angle θ below level, $\\tau = Mg\\frac{L}{2}\\cos\\theta$. So $W = \\int_0^{\\pi/2} Mg\\frac{L}{2}\\cos\\theta\\,d\\theta = Mg\\frac{L}{2}$' },
            { title: 'Check it', body: 'The center of mass falls by $\\frac{L}{2}$, so the lost potential energy is the same. You could have started there.' },
            { title: 'Energy', body: '$Mg\\frac{L}{2} = \\frac{1}{2} \\cdot \\frac{1}{3}ML^2\\omega^2$, so $\\omega = \\sqrt{\\frac{3g}{L}}$' },
            { title: 'Put in the numbers', body: '$\\omega = \\sqrt{\\frac{30}{1.2}} = 5.0$ rad/s, and the tip moves at $L\\omega = 6.0$ m/s' },
          ],
          answer: '6.0 m/s. The mass cancels. The hinge force does no work, because the hinge doesn’t move.',
        }),
      blocks: [
        sort('Which tool gets you to ω in one step?', ['Constant-α equations', 'Work and energy'],
          ['A motor gives a steady torque for 5 s.', 'Constant-α equations', 'Steady torque means steady α, and you know the time.'],
          ['A hinged rod swings down from level.', 'Work and energy', 'The lever arm of the weight changes with the angle.'],
          ['A twisted wire pushes back harder the more you turn it.', 'Work and energy', 'The torque depends on the angle.'],
          ['You are given a curved graph of torque against angle.', 'Work and energy', 'The area is the work.'],
          ['A constant friction torque slows a wheel. How fast is it after 3 s?', 'Constant-α equations', 'α is constant, and you know the time.']),
      ],
      precheck: ask('You pull with 10 N along the rim of a wheel of radius 0.30 m. It turns through 4.0 rad. How much work do you do?',
        ['12 J', 'The torque is 3.0 N·m, and 3.0 × 4.0 = 12.'],
        ['40 J', 'That uses the force instead of the torque.'],
        ['3.0 J', 'That is the torque. Multiply it by the angle.'],
        ['0.75 J', 'Multiply by the angle instead of dividing.']),
      checkpoints: [
        ask('The torque on a wheel is τ = 4θ (N·m, rad). How much work does it do from θ = 0 to θ = 3.0 rad?',
          ['18 J', 'The integral is 2θ², and 2 × 9 = 18.'],
          ['36 J', 'That is the final torque times the whole angle. The torque was smaller before the end.'],
          ['12 J', 'That is the final torque in N·m.'],
          ['4.0 J', 'That is the slope of the torque graph, not its area.']),
        ask('A rod hinged at one end falls from level. A second rod is twice as long. How does its ω at the bottom compare with the first rod’s?',
          ['It is 1/√2 as large', 'ω = √(3g/L), so doubling L divides ω by √2.'],
          ['It is √2 times as large', 'That is how the speed of the tip changes.'],
          ['It is the same', 'Only the mass cancels.'],
          ['It is half as large', 'L is inside a square root.']),
      ],
      revisit: 'Work by a torque is the integral of τ over θ, which is the area under a graph of torque against angle. Net work equals the change in ½Iω². Use energy when the torque depends on the angle. A rod that falls from level has ω = √(3g/L).',
    },
    {
      id: '6.3a',
      ced: '6.3.A',
      title: 'Angular Momentum',
      minutes: 8,
      summary: 'For a small object, angular momentum is r × p, and it depends on the point you measure from. For a rigid body that turns about an axis, it is Iω.',
      body: String.raw`### A small object

$$\vec{L} = \vec{r} \times \vec{p}$$

$\vec{r}$ goes from the **point you choose** to the object. The size is

$$L = rmv\sin\theta$$

The unit is kg·m²/s. The direction comes from the right-hand rule, as for torque: fingers along $\vec{r}$, curl toward $\vec{p}$, and read your thumb. **Out of the page** is counterclockwise.

If you have components in the plane of the page, use

$$L_z = xp_y - yp_x$$

### Moving in a straight line
An object doesn't have to go in a circle to have angular momentum. The part $r\sin\theta$ is the **closest distance** from your point to the line of motion. Along a straight line at a steady speed, it never changes, so $L$ is **constant**.

If the line passes **through** your point, $L = 0$ about it. So always say "about which point".

### A rigid body
Each piece has $r_i m_i(r_i\omega)$. Add them all:

$$L = \sum m_i r_i^2\,\omega = I\omega$$

This puts two more formulas within reach. Put $\omega = L/I$ into $\tfrac{1}{2}I\omega^2$:

$$K = \frac{L^2}{2I}$$

### Try it
Play the simulation and watch $r$, the angle and $r\sin\theta$. Then move the line below O. What happens to the direction of $\vec{L}$?`
        + '\n\n' + steps({
          title: 'A 2.0 kg puck at (3.0 m, 4.0 m) moves at 5.0 m/s in the +y direction. Find L about the origin.',
          steps: [
            { title: 'Momentum', body: '$p_x = 0$ and $p_y = (2.0)(5.0) = 10$ kg·m/s' },
            { title: 'Use the components', body: '$L_z = xp_y - yp_x = (3.0)(10) - (4.0)(0) = 30$ kg·m²/s' },
            { title: 'Check with the closest distance', body: 'The puck moves along the line x = 3.0 m. That line is 3.0 m from the origin, and $3.0 \\times 10 = 30$.' },
          ],
          answer: '30 kg·m²/s, out of the page. The 5.0 m distance to the origin isn’t what counts, because r and p aren’t at right angles.',
        }),
      blocks: [
        sim('flyby-lab', 'vector'),
        sort('Is the angular momentum about point O zero?', ['Zero', 'Not zero'],
          ['A ball flies straight at O.', 'Zero', 'r and p lie on the same line.'],
          ['A ball flies past O and misses it by 1 m.', 'Not zero', 'The closest distance is 1 m.'],
          ['A planet orbits O.', 'Not zero', 'It goes around O.'],
          ['A ball is thrown from O and moves directly away.', 'Zero', 'r and p point the same way.'],
          ['A rod turns about an axis through O.', 'Not zero', 'It has L = Iω.'],
          ['A ball is at rest 5 m from O.', 'Zero', 'It has no momentum.']),
      ],
      precheck: ask('A puck glides past a post at a constant velocity. What happens to its angular momentum about the post as it moves away?',
        ['It stays the same', 'r grows, but r sin θ doesn’t change.'],
        ['It increases, because r increases', 'sin θ decreases by the same factor.'],
        ['It decreases to zero', 'The closest distance to the line is still the same.'],
        ['It is zero the whole time, because the path isn’t a circle', 'Motion along a straight line can have angular momentum.']),
      checkpoints: [
        ask('r points to the right, and p points up the page. What is the direction of L?',
          ['Out of the page', 'Fingers right, curl up: your thumb points at you.'],
          ['Into the page', 'That would be for p pointing down.'],
          ['Up the page', 'L is perpendicular to p, not along it.'],
          ['To the right', 'L is perpendicular to r too.']),
        ask('Two bodies have the same angular momentum. Body B has twice the rotational inertia of body A. Compare their rotational kinetic energies.',
          ['A has twice as much', 'K = L²/(2I), so less inertia means more energy.'],
          ['B has twice as much', 'That would be true if they had the same ω.'],
          ['They are equal', 'Only the angular momenta are equal.'],
          ['A has 4 times as much', 'A turns twice as fast, but it has half the inertia.']),
      ],
      revisit: 'L = r × p, with size rmv sin θ. r sin θ is the closest distance from the point to the line of motion, so L is constant along a straight line at a steady speed. It depends on the point you choose. For a rigid body L = Iω and K = L²/(2I).',
    },
    {
      id: '6.3b',
      ced: '6.3.B–C',
      title: 'Angular Impulse',
      minutes: 7,
      summary: 'Net torque is the rate of change of angular momentum. Integrate torque over time, and you get the change in angular momentum.',
      body: String.raw`### Newton's second law again

$$\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$$

If $I$ is constant, this becomes

$$\tau_{\text{net}} = I\frac{d\omega}{dt} = I\alpha$$

The first form is more general. It also works when $I$ changes, and for a single object that moves past a point.

### Angular impulse
Integrate both sides over time:

$$\Delta L = \int_{t_1}^{t_2} \tau\,dt$$

The integral is the **angular impulse**. It points the same way as the torque.

### Which integral?
| Integral | Gives | It changes |
|---|---|---|
| $\int \tau\,d\theta$ | work (J) | kinetic energy |
| $\int \tau\,dt$ | angular impulse (N·m·s) | angular momentum |

### Reading the graphs
- **Torque against time:** the **area** is $\Delta L$.
- **$L$ against time:** the **slope** is the net torque.

### Try it
Give the wheel a positive $L$ at the start and a negative torque. When the $L$ curve crosses zero, the wheel reverses. The torque doesn't have to be zero at that moment.`
        + '\n\n' + graph({
          title: 'Torque and angular momentum against time', x: [0, 6], y: [-20, 40], xLabel: 't (s)', yLabel: 'N·m, kg·m²/s',
          curves: [{ expr: 'a + b*x', label: 'torque' }, { expr: 'c + a*x + 0.5*b*x^2', label: 'L' }],
          params: { c: { min: 0, max: 10, value: 5, step: 1, label: 'L at the start' }, a: { min: -4, max: 4, value: 3, step: 1, label: 'torque at the start' }, b: { min: -1, max: 1, value: 0, step: 0.25, label: 'change per second' } },
        })
        + '\n\n' + steps({
          title: 'A wheel (I = 0.50 kg·m²) turns at 4.0 rad/s. A torque τ = 3t² (N·m, s) speeds it up for 2.0 s. Find ω.',
          steps: [
            { title: 'Angular impulse', body: '$\\int_0^{2.0} 3t^2\\,dt = (2.0)^3 = 8.0$ N·m·s' },
            { title: 'Starting angular momentum', body: '$L_0 = (0.50)(4.0) = 2.0$ kg·m²/s' },
            { title: 'Final angular momentum', body: '$L = 2.0 + 8.0 = 10$ kg·m²/s' },
            { title: 'Find ω', body: '$\\omega = \\frac{10}{0.50} = 20$ rad/s' },
          ],
          answer: '20 rad/s.',
        })
        + '\n\n' + steps({
          title: 'A 0.50 kg ball is dropped 3.0 m to the side of point P. Show that τ = dL/dt about P.',
          steps: [
            { title: 'Angular momentum', body: 'The ball falls along a line that is 3.0 m from P, at $v = gt$. So $L = (3.0)(0.50)(10t) = 15t$.' },
            { title: 'Its rate of change', body: '$\\frac{dL}{dt} = 15$ N·m' },
            { title: 'Torque of the weight', body: 'The lever arm is 3.0 m: $\\tau = (3.0)(0.50)(10) = 15$ N·m' },
          ],
          answer: 'Both are 15 N·m. Nothing is turning on an axle here, and the law still works.',
        }),
      blocks: [
        sort('Which quantity is it?', ['Work', 'Change in L', 'Net torque'],
          ['Area under a graph of torque against angle', 'Work', 'It is the integral of τ over θ.'],
          ['Area under a graph of torque against time', 'Change in L', 'It is the integral of τ over t.'],
          ['Slope of a graph of L against time', 'Net torque', 'τ = dL/dt.'],
          ['Slope of a graph of ω against time, times I', 'Net torque', 'Iα is the net torque when I is constant.'],
          ['½Iω² at the end minus ½Iω² at the start', 'Work', 'Net work equals the change in kinetic energy.'],
          ['Iω at the end minus Iω at the start', 'Change in L', 'L = Iω.']),
      ],
      precheck: ask('A constant torque of 5.0 N·m acts for 3.0 s on a wheel at rest. What is its angular momentum at the end?',
        ['15 kg·m²/s', 'Torque times time is the change in L.'],
        ['You need the rotational inertia', 'You need I to find ω, but not to find L.'],
        ['1.7 kg·m²/s', 'Multiply by the time instead of dividing.'],
        ['8.0 kg·m²/s', 'Multiply. Don’t add.']),
      checkpoints: [
        ask('The angular momentum of a wheel is L = 4t² (kg·m²/s, s). What is the net torque at t = 3.0 s?',
          ['24 N·m', 'dL/dt = 8t, and 8 × 3.0 = 24.'],
          ['36 N·m', 'That is the value of L at 3.0 s.'],
          ['12 N·m', 'That is L divided by t, which is the average torque so far.'],
          ['8.0 N·m', 'That is the second derivative.']),
        ask('A hoop and a disk have the same mass and radius and start at rest. Each gets the same angular impulse. Which has more kinetic energy at the end?',
          ['The disk, with twice as much', 'K = L²/(2I). They have the same L, and the disk has half the inertia.'],
          ['The hoop, with twice as much', 'More inertia means less energy for the same L.'],
          ['They are equal', 'The same angular impulse gives the same L, not the same energy.'],
          ['The disk, with 4 times as much', 'The disk’s ω is twice as large, but its I is half as large.']),
      ],
      revisit: 'Net torque = dL/dt. The integral of torque over time is the angular impulse, and it equals the change in L. The integral over angle is work. On a graph of L against time, the slope is the net torque. τ = Iα is the special case where I is constant.',
    },
    {
      id: '6.4',
      ced: '6.4.A–B',
      title: 'Conservation of Angular Momentum',
      minutes: 11,
      summary: 'If the net external torque on a system is zero, its angular momentum is constant. In a collision with a hinged rod, take L about the hinge.',
      body: String.raw`### The rule
If the net **external** torque on your system is zero, then $dL/dt = 0$, and

$$I_1\omega_1 = I_2\omega_2$$

Torques **inside** the system come in equal and opposite pairs, so they cancel. If $L$ does change, an outside torque gave the system an angular impulse of the same size.

### When the shape changes
A skater pulls their arms in. $I$ falls, so $\omega$ rises. Since $K = L^2/(2I)$, the kinetic energy **rises** too. It comes from the work the skater does.

### Which momentum is conserved?
This is the choice that decides most collision problems.

| The body that is hit | Linear $p$ | Angular $L$ |
|---|---|---|
| **hinged** or on an axle | no | yes, about the hinge |
| **free**, on ice or in space | yes | yes, about any fixed point |

A hinge pushes on the rod during the collision. That is an outside **force**, so $p$ changes. But the force acts **at the hinge**, so its torque about the hinge is zero.

In both cases, kinetic energy is lost if the objects stick together.

### Say why
A full answer names the system and the torque: *"For the clay and the rod, the hinge force has no lever arm about the hinge, so the net external torque is zero and L about the hinge is constant."*`
        + '\n\n' + steps({
          title: 'Clay (0.50 kg, 12 m/s) sticks to the free end of a resting 3.0 kg, 2.0 m rod hinged at its other end. Find ω.',
          steps: [
            { title: 'Choose what is conserved', body: 'The rod is hinged, so use $L$ about the hinge.' },
            { title: 'Before', body: 'The clay moves at right angles to the rod: $L = rmv = (2.0)(0.50)(12) = 12$ kg·m²/s' },
            { title: 'Inertia after', body: '$I = \\frac{1}{3}(3.0)(2.0)^2 + (0.50)(2.0)^2 = 4.0 + 2.0 = 6.0$ kg·m²' },
            { title: 'Solve', body: '$\\omega = \\frac{12}{6.0} = 2.0$ rad/s' },
            { title: 'Energy', body: 'Before: $\\frac{1}{2}(0.50)(12)^2 = 36$ J. After: $\\frac{1}{2}(6.0)(2.0)^2 = 12$ J.' },
          ],
          answer: '2.0 rad/s, and 24 J is lost. The linear momentum goes from 6.0 to 8.0 kg·m/s, because the hinge pushes the rod forward.',
        })
        + '\n\n' + steps({
          title: 'Now the rod is free on smooth ice. Clay (1.0 kg, 8.0 m/s) sticks to one end of the 3.0 kg, 2.0 m rod.',
          steps: [
            { title: 'Linear momentum', body: '$(1.0)(8.0) = (4.0)v_{cm}$, so $v_{cm} = 2.0$ m/s' },
            { title: 'Find the new center of mass', body: 'From the middle of the rod toward the clay: $\\frac{(1.0)(1.0)}{4.0} = 0.25$ m. So the clay is 0.75 m from it.' },
            { title: 'Angular momentum about that point', body: '$L = (0.75)(1.0)(8.0) = 6.0$ kg·m²/s' },
            { title: 'Inertia about that point', body: 'Rod: $\\frac{1}{12}(3.0)(2.0)^2 + 3.0(0.25)^2 = 1.19$. Clay: $1.0(0.75)^2 = 0.56$. Total: 1.75 kg·m²' },
            { title: 'Solve', body: '$\\omega = \\frac{6.0}{1.75} = 3.4$ rad/s' },
          ],
          answer: 'The center of mass moves at 2.0 m/s, and everything turns around it at about 3.4 rad/s.',
        }),
      blocks: [
        sim('skater-lab', 'arms'),
        sort('Is linear momentum conserved too, or only angular momentum about the axis?', ['Only angular', 'Both'],
          ['Clay sticks to a rod that is hinged at one end.', 'Only angular', 'The hinge pushes on the rod.'],
          ['Clay sticks to a rod that lies free on smooth ice.', 'Both', 'There is no outside force along the ice.'],
          ['A child jumps onto a merry-go-round on a fixed axle.', 'Only angular', 'The axle pushes back.'],
          ['Two pucks on smooth ice hook together and spin.', 'Both', 'No outside force and no outside torque.'],
          ['A ball bounces off the end of a hinged bat.', 'Only angular', 'It doesn’t matter whether they stick. The hinge still pushes.']),
      ],
      precheck: ask('A puck circles on smooth ice, held by a string that goes down through a hole. You pull the string until the radius is half as large. What happens to the speed?',
        ['It doubles', 'The pull points at the hole, so it has no torque about it. mvr is constant.'],
        ['It stays the same', 'The angular momentum stays the same, and r is smaller.'],
        ['It halves', 'v and r change in opposite ways.'],
        ['It is 4 times as large', 'That is the angular velocity, v/r.']),
      checkpoints: [
        ask('In the same pull, the radius halves. What happens to the kinetic energy of the puck?',
          ['It is 4 times as large, because your hand does work', 'The speed doubles. The puck moves inward while you pull it inward.'],
          ['It stays the same, because there is no torque', 'No torque keeps L constant. It says nothing about energy.'],
          ['It doubles, because the speed doubles', 'Kinetic energy depends on the speed squared.'],
          ['It stays the same, because the pull is at a right angle to the motion', 'That is true for a circle. Here the puck also moves inward.']),
        ask('Clay hits a hinged rod and sticks. Why can’t you use conservation of linear momentum for the clay and the rod?',
          ['The hinge exerts an outside force on the rod', 'So the net external force isn’t zero.'],
          ['The clay sticks, so the collision is inelastic', 'Linear momentum is conserved in inelastic collisions too, if no outside force acts.'],
          ['Linear momentum turns into angular momentum', 'They are different quantities, and one can’t turn into the other.'],
          ['Some of the kinetic energy becomes thermal', 'That is a statement about energy, not momentum.']),
      ],
      revisit: 'Zero net external torque means constant L. Pulling mass in lowers I, raises ω and raises K. If the body that is hit is hinged, use L about the hinge and don’t use linear momentum. If it is free, use both, with L about the new center of mass.',
    },
    {
      id: '6.5a',
      ced: '6.5.A–B',
      title: 'Rolling Without Slipping',
      minutes: 10,
      summary: 'When an object rolls without slipping, v = Rω. Static friction makes it turn and takes no energy. On a ramp, the shape sets the acceleration.',
      body: String.raw`### The rolling condition

$$v_{\text{cm}} = R\omega$$

$$a_{\text{cm}} = R\alpha$$

The point that touches the ground is **at rest** for a moment. So the friction is **static**, and it takes no energy from the object.

### Energy
Write the rotational inertia as $I = cMR^2$: $c = 1$ for a hoop, $\tfrac{1}{2}$ for a disk, $\tfrac{2}{5}$ for a solid ball. With $\omega = v/R$, the radius cancels:

$$K_{\text{tot}} = \tfrac{1}{2}(1 + c)Mv^2$$

After a drop of height $h$ from rest:

$$v = \sqrt{\frac{2gh}{1 + c}}$$

### Forces on a ramp
Two equations and the rolling condition give the acceleration:

$$a = \frac{g\sin\theta}{1 + c}$$

The mass and the radius don't matter. The friction is **up** the ramp:

$$f = \frac{c}{1 + c}\,Mg\sin\theta$$

Don't write $f = \mu_s N$ here. Static friction is only as large as it needs to be. Setting $f \le \mu_s Mg\cos\theta$ gives the smallest $\mu_s$ that prevents slipping:

$$\mu_s = \frac{c}{1 + c}\tan\theta$$`
        + '\n\n' + steps({
          title: 'A 6.0 kg solid disk rolls down a 30° ramp without slipping. Find its acceleration and the friction.',
          steps: [
            { title: 'Forces along the ramp', body: '$Mg\\sin\\theta - f = Ma$' },
            { title: 'Torque about the center', body: '$fR = \\frac{1}{2}MR^2\\alpha$. Put in $\\alpha = \\frac{a}{R}$: $f = \\frac{1}{2}Ma$' },
            { title: 'Combine', body: '$Mg\\sin\\theta = \\frac{3}{2}Ma$, so $a = \\frac{2}{3}g\\sin\\theta = \\frac{2}{3}(10)(0.50) = 3.3$ m/s²' },
            { title: 'Friction', body: '$f = \\frac{1}{2}Ma = \\frac{1}{3}Mg\\sin\\theta = \\frac{1}{3}(60)(0.50) = 10$ N' },
            { title: 'Does it grip?', body: 'It needs $\\mu_s \\ge \\frac{1}{3}\\tan 30° = 0.19$.' },
          ],
          answer: 'a = 3.3 m/s² and f = 10 N, up the ramp. Without friction, it would slide at 5.0 m/s².',
        }) + String.raw`

### In the lab
Roll an object from several heights and measure its speed at the bottom. Plot $v^2$ against $h$. The line has the slope

$$\frac{2g}{1 + c}$$

so the slope tells you $c$, and that tells you the shape. Say a ball gives a slope of 14.3 m/s². Then $1 + c = \tfrac{20}{14.3} = 1.40$, so $c = 0.40$. The ball is solid.`
        + '\n\n' + graph({
          title: 'Speed squared against height for rolling objects', x: [0, 1], y: [0, 20], xLabel: 'height h (m)', yLabel: 'v² (m²/s²)',
          curves: [{ expr: '20*x/(1+c)', label: 'your object' }, { expr: '20*x', label: 'sliding, no friction' }],
          params: { c: { min: 0, max: 1, value: 0.4, step: 0.1, label: 'c in I = cMR²' } },
        }),
      blocks: [
        sim('rolling-lab'),
      ],
      precheck: ask('A ball rolls down a ramp without slipping. What is the friction on it?',
        ['Static, up the ramp', 'The contact point is at rest, and the torque of this force makes the ball turn.'],
        ['Kinetic, up the ramp', 'The surfaces don’t slide past each other.'],
        ['Static, down the ramp', 'That torque would turn the ball the wrong way.'],
        ['There is none, because it doesn’t slip', 'Without friction, the ball would slide down and not turn.']),
      checkpoints: [
        ask('A hoop rolls down a 30° ramp without slipping. What is its acceleration?',
          ['2.5 m/s²', 'c = 1, so a = ½g sin 30°.'],
          ['5.0 m/s²', 'That is for sliding without friction.'],
          ['3.3 m/s²', 'That is for a solid disk.'],
          ['3.6 m/s²', 'That is for a solid ball.']),
        ask('A hoop, a disk and a solid ball are on ramps with the same coefficient of static friction. The ramps are slowly made steeper. Which one slips first?',
          ['The hoop', 'It needs μ = ½ tan θ, which is the most.'],
          ['The solid ball', 'It needs only 2/7 of tan θ, which is the least.'],
          ['The disk', 'It needs ⅓ of tan θ, which is less than the hoop needs.'],
          ['They all slip at the same angle', 'That would be true if they were sliding blocks.']),
      ],
      revisit: 'Rolling without slipping means v = Rω and static friction that takes no energy. With I = cMR², a = g sin θ/(1 + c) and v² = 2gh/(1 + c). Friction points up the ramp and is c/(1 + c) times Mg sin θ. A larger c means slower rolling and a greater need for grip.',
    },
    {
      id: '6.5b',
      ced: '6.5.C',
      title: 'Rolling While Slipping',
      minutes: 8,
      summary: 'When an object slips, v and Rω aren’t linked. Kinetic friction changes both until they match. Some mechanical energy becomes thermal.',
      body: String.raw`### Two separate motions
While an object slips, $v_{\text{cm}} = R\omega$ is **false**. Treat the two motions one at a time. The kinetic friction is $f = \mu_k Mg$ on a level floor.

- The **force** changes $v$: $\sum F = Ma$
- The **torque** changes $\omega$: $fR = I\alpha$

Friction points **against the sliding at the contact point**, which may be along the motion of the center or against it.

| It starts with | Friction points | So |
|---|---|---|
| $v > R\omega$ (thrown, no spin) | backward | $v$ falls, $\omega$ rises |
| $v < R\omega$ (wheels spin on ice) | forward | $v$ rises, $\omega$ falls |

Slipping ends when $v = R\omega$. Then the object rolls, and on a level floor the friction drops to **zero**.

### A shortcut
Friction acts along the floor, so it has **no torque about a point on the floor**. Angular momentum about that point is constant. For a ball thrown without spin:

$$Mv_0R = MvR + \tfrac{2}{5}MR^2\omega$$

Put in $R\omega = v$, and you get

$$v = \tfrac{5}{7}v_0$$

The coefficient of friction isn't there. It sets **when** the ball starts to roll, but not how fast.

### Try it
Run the ball at $\mu_k = 0.2$ and then at 0.5. Compare the time, the final speed and the energy lost. Then set it down spinning. Which way does friction point now?`
        + '\n\n' + steps({
          title: 'A 6.0 kg bowling ball (solid) is thrown at 7.0 m/s without spin. μ = 0.20. When does it start to roll?',
          steps: [
            { title: 'The center', body: 'Friction is $f = \\mu Mg = 12$ N backward, so $a = -\\mu g = -2.0$ m/s² and $v = 7.0 - 2.0t$' },
            { title: 'The spin', body: '$fR = \\frac{2}{5}MR^2\\alpha$, so $R\\alpha = \\frac{5}{2}\\mu g = 5.0$ m/s² and $R\\omega = 5.0t$' },
            { title: 'Set them equal', body: '$7.0 - 2.0t = 5.0t$, so $t = 1.0$ s' },
            { title: 'Final speed', body: '$v = 7.0 - 2.0 = 5.0$ m/s, which is $\\frac{5}{7}$ of 7.0' },
            { title: 'Energy lost', body: 'Before: $\\frac{1}{2}(6.0)(7.0)^2 = 147$ J. After: $\\frac{1}{2} \\cdot \\frac{7}{5}(6.0)(5.0)^2 = 105$ J. So 42 J is lost.' },
          ],
          answer: 'After 1.0 s, at 5.0 m/s. Check: the contact point slides 3.5 m over the floor (the area between the two lines), and 12 N × 3.5 m = 42 J.',
        }),
      blocks: [
        sim('slip-lab', 'slide'),
        sort('Which way does friction push the object? Forward means the way it moves, or is about to move.', ['Forward', 'Backward', 'No friction'],
          ['A bowling ball slides down the lane without spinning.', 'Backward', 'The contact point slides forward.'],
          ['A car’s wheels spin on ice as it tries to start.', 'Forward', 'The contact point slides backward.'],
          ['A ball rolls at a steady speed on a level floor.', 'No friction', 'It doesn’t slip, and nothing needs to change.'],
          ['A ball moves forward with backspin.', 'Backward', 'Backspin makes the contact point slide forward even faster.'],
          ['A ball slides forward on perfectly smooth ice.', 'No friction', 'A smooth surface can’t push along itself.']),
      ],
      precheck: ask('A ball is thrown along the floor without any spin. What happens while it slips?',
        ['Its center slows down, and its spin speeds up', 'Friction points backward, and its torque turns the ball.'],
        ['Its center speeds up, and its spin speeds up', 'Friction is against the motion of the center here.'],
        ['Its center slows down, and it never spins', 'Friction has a torque about the center.'],
        ['Its center moves at a steady speed until it rolls', 'Friction acts from the start.']),
      checkpoints: [
        ask('A solid disk is thrown along a level floor at v₀ without spin. How fast does it move when it starts to roll?',
          ['⅔ v₀', 'L about the floor: v₀ = v + ½v.'],
          ['5/7 v₀', 'That is for a solid ball.'],
          ['½ v₀', 'That is for a hoop.'],
          ['⅓ v₀', 'That is the share of kinetic energy that is lost.']),
        ask('The same ball is thrown again on a floor with twice the coefficient of kinetic friction. What changes?',
          ['It starts to roll in half the time, at the same speed as before', 'μ cancels in the final speed but not in the time.'],
          ['It starts to roll in half the time, at a lower speed', 'The final speed depends only on v₀ and the shape.'],
          ['It loses twice as much energy', 'The final speed is the same, so the energy lost is the same.'],
          ['Nothing changes', 'The time gets shorter.']),
      ],
      revisit: 'While slipping, v and Rω change separately: friction as a force changes v, and as a torque changes ω. Slipping ends when v = Rω. A solid ball thrown without spin ends at 5/7 of its speed, whatever the friction. Kinetic friction turns mechanical energy into thermal energy.',
    },
    {
      id: '6.6',
      ced: '6.6.A',
      title: 'Motion of Orbiting Satellites',
      minutes: 11,
      summary: 'Energy and angular momentum are constant in every orbit. In a circle, the total energy is half the potential energy. At escape speed, the total energy is zero.',
      body: String.raw`### Potential energy

$$U_g = -\frac{GMm}{r}$$

It is zero at an infinite distance and negative everywhere closer. $r$ is measured from the **center** of the planet. The planet is so much heavier that we treat it as at rest.

### What stays constant
| | Circle | Ellipse |
|---|---|---|
| **Total energy, $L$** | constant | constant |
| **$U_g$, $K$, speed** | constant | change |

$L$ is constant because gravity points straight along $\vec{r}$, so it has **no torque** about the planet.

### The energy of a circular orbit
Gravity is the centripetal force:

$$\frac{GMm}{r^2} = \frac{mv^2}{r}$$

Multiply both sides by $r/2$:

$$K = \frac{GMm}{2r} = -\tfrac{1}{2}U_g$$

Add $U_g$:

$$E = -\frac{GMm}{2r}$$

So $E = -K$ in a circle. In a **higher** orbit, the satellite is **slower**, but its total energy is **greater** (less negative).

### Ellipses
At the closest and the farthest point, the velocity is at a right angle to $\vec{r}$. Only there can you write

$$v_1r_1 = v_2r_2$$

You can **not** use $mv^2/r$ with the distance to the planet, or $E = -K$, because those are for circles.

### Escape
A satellite just escapes if $E = 0$:

$$v_{\text{esc}} = \sqrt{\frac{2GM}{r}}$$

It slows down forever, and its speed approaches zero. At the same $r$, this is $\sqrt{2}$ times the speed for a circle. The satellite's mass doesn't matter.`
        + '\n\n' + steps({
          title: 'How much energy moves a 1,000 kg satellite from a circle at r = 1.0 × 10⁷ m to one at 2.0 × 10⁷ m?',
          steps: [
            { title: 'Lower orbit', body: 'With $GM = 4.0 \\times 10^{14}$ m³/s²: $E_1 = -\\frac{(4.0 \\times 10^{14})(1000)}{2(1.0 \\times 10^7)} = -2.0 \\times 10^{10}$ J' },
            { title: 'Higher orbit', body: 'Twice the radius, half as negative: $E_2 = -1.0 \\times 10^{10}$ J' },
            { title: 'Subtract', body: '$E_2 - E_1 = 1.0 \\times 10^{10}$ J' },
            { title: 'Where did it go?', body: '$U_g$ rises by $2.0 \\times 10^{10}$ J, and $K$ falls by $1.0 \\times 10^{10}$ J.' },
          ],
          answer: '1.0 × 10¹⁰ J. The engines add energy, and the satellite ends up slower.',
        })
        + '\n\n' + steps({
          title: 'An ellipse goes from r₁ = 1.0 × 10⁷ m to r₂ = 4.0 × 10⁷ m from the center of Earth. Find both speeds.',
          steps: [
            { title: 'Angular momentum', body: '$v_1r_1 = v_2r_2$, so $v_2 = \\frac{1}{4}v_1$' },
            { title: 'Energy (m cancels)', body: '$\\frac{1}{2}v_1^2 - \\frac{GM}{r_1} = \\frac{1}{2}v_2^2 - \\frac{GM}{r_2}$' },
            { title: 'Put them together', body: '$\\frac{1}{2}v_1^2\\left(1 - \\frac{1}{16}\\right) = GM\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) = 3.0 \\times 10^7$' },
            { title: 'Solve', body: '$v_1^2 = 6.4 \\times 10^7$, so $v_1 = 8{,}000$ m/s and $v_2 = 2{,}000$ m/s' },
          ],
          answer: '8,000 m/s at the closest point and 2,000 m/s at the farthest. Set the launch speed to 8 km/s in the simulation to check.',
        }),
      blocks: [
        sim('orbit-lab'),
        sort('A satellite moves from a low circular orbit to a higher one. What happens to each quantity?', ['Increases', 'Decreases'],
          ['Speed', 'Decreases', 'v = √(GM/r).'],
          ['Kinetic energy', 'Decreases', 'K = GMm/(2r).'],
          ['Potential energy', 'Increases', 'It gets less negative.'],
          ['Total energy', 'Increases', 'E = −GMm/(2r) gets less negative.'],
          ['Angular momentum', 'Increases', 'mvr grows as √r, because v falls only as 1/√r.'],
          ['Time for one orbit', 'Increases', 'The path is longer, and the satellite is slower.']),
      ],
      precheck: ask('A satellite in a circular orbit has a kinetic energy of 2.0 GJ. What is the total energy of the satellite and the planet?',
        ['−2.0 GJ', 'In a circle, U = −2K, so E = K + U = −K.'],
        ['−4.0 GJ', 'That is the potential energy.'],
        ['+2.0 GJ', 'That would let it escape.'],
        ['0', 'That is the total energy at escape speed.']),
      checkpoints: [
        ask('A satellite in a nearly circular low orbit slowly loses energy to the thin air. What happens to its speed?',
          ['It increases', 'E gets more negative, so r shrinks and K = −E grows.'],
          ['It decreases, because drag points against the motion', 'It falls lower, and gravity adds more kinetic energy than the drag takes.'],
          ['It stays the same, because L is constant', 'Drag has a torque about the planet, so L isn’t constant.'],
          ['It decreases, because its energy decreases', 'The total energy falls, but the kinetic energy rises.']),
        ask('A satellite is in a circular orbit at speed v. What is the smallest speed that lets it escape from that point?',
          ['√2 v', 'E must rise to zero, so K must double.'],
          ['2v', 'The kinetic energy has to double, not the speed.'],
          ['v/√2', 'A lower speed would drop it closer to the planet.'],
          ['4v', 'That gives 16 times the kinetic energy.']),
      ],
      revisit: 'In every orbit, total energy and L are constant. In a circle, K = −½U and E = −GMm/(2r), so a higher orbit is slower but has more total energy. In an ellipse, use v₁r₁ = v₂r₂ at the two end points together with energy. Escape speed makes E zero: √(2GM/r).',
    },
  ],
};

export default pack;
