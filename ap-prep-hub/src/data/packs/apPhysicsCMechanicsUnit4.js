/**
 * AP Physics C: Mechanics Unit 4: Linear Momentum — study pack.
 *
 * Written against the AP Physics C: Mechanics CED (topics 4.1–4.4). Boundary
 * statement followed: collisions are quantitative in one or two dimensions;
 * three dimensions only qualitatively. What this course adds to AP Physics 1
 * Unit 4 is taught in full: F = dp/dt, impulse as an integral, systems whose
 * mass changes (F = v dm/dt), solved two-dimensional collisions and the elastic
 * collision formulas. g = 10 m/s² and every number was recomputed. The lab in
 * 4.3b follows the CED's sample activity of catching a projectile to find its
 * launch speed, because Question 3 on the exam is experimental design.
 *
 * Simulations: glancing-lab and impulse-area-lab are rebuilt from the 2D
 * Collision Vectors and Force–Time Impulse MicroSims in Dan McCreary's
 * Introduction to Physics (CC BY-NC-SA 4.0; see `credits`). collision-lab is
 * Apex's own and is shared with AP Physics 1 Unit 4.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-c-mechanics/unit-4',
  subject: 'AP Physics C: Mechanics',
  unit: 'Unit 4: Linear Momentum',
  examWeight: '10–20% of the exam',
  intro:
    'Momentum handles what forces alone cannot: crashes, explosions and pushes that change too fast to follow. In this course impulse is an integral, ' +
    'force is the derivative of momentum, the mass of a system may change, and collisions happen in two dimensions.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The impulse and two-dimensional collision simulations are rebuilt from its Force–Time Impulse and 2D Collision Vectors MicroSims.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: '4.1.A',
      title: 'Linear Momentum',
      minutes: 5,
      summary:
        'Momentum is mass times velocity, $\\vec p = m\\vec v$. It’s a vector, so it has components. Collisions and explosions are models that let you compare only the start and the end.',
      body: String.raw`### The definition

$$\vec{p} = m\vec{v}$$

The unit is kg·m/s. Momentum points the same way as the velocity, and it splits into components:

$$p_x = mv_x \qquad p_y = mv_y$$

A 2 kg object with $\vec{v} = (3\hat{i} - 4\hat{j})$ m/s has $\vec{p} = (6\hat{i} - 8\hat{j})$ kg·m/s. Its size is $\sqrt{36 + 64} = 10$ kg·m/s.

### Momentum and kinetic energy
Put $v = p/m$ into the kinetic energy formula:

$$K = \frac{p^2}{2m}$$

This helps you compare objects without finding a speed.

- **Same momentum:** the **lighter** object has more kinetic energy.
- **Same kinetic energy:** the **heavier** object has more momentum, since $p = \sqrt{2mK}$.

### Two models
| Model | What it assumes |
|---|---|
| **Collision** | The forces between the objects are **much larger** than any net external force while they touch |
| **Explosion** | Forces **inside** the system push its parts away from each other |

We only compare the states **just before** and **just after**. So each object can be treated as a point, even if it is crushed in between.`,
      blocks: [],
      precheck: ask('A 3 kg object has velocity $(2\\hat{i} + 5\\hat{j})$ m/s. What is its momentum, in kg·m/s?',
        ['$6\\hat{i} + 15\\hat{j}$', 'Multiply each component by the mass.'],
        ['$21$', 'Momentum is a vector. You can’t add the components like this.'],
        ['$5\\hat{i} + 8\\hat{j}$', 'That adds the mass instead of multiplying.'],
        ['$6\\hat{i} + 5\\hat{j}$', 'The mass multiplies both components.']),
      checkpoints: [
        ask('Two carts have the same kinetic energy. Cart Y has 4 times the mass of cart X. Compare their momenta.',
          ['Y has 2 times the momentum of X', '$p = \\sqrt{2mK}$, and $\\sqrt{4} = 2$.'],
          ['Y has 4 times the momentum of X', 'Momentum depends on the square root of the mass when $K$ is fixed.'],
          ['They have equal momenta', 'Equal kinetic energies don’t mean equal momenta.'],
          ['X has 2 times the momentum of Y', 'X is faster, but the heavier cart has more momentum.']),
        ask('A 3 kg puck moves east at 4 m/s and a 2 kg puck moves north at 6 m/s. What is the size of the total momentum?',
          ['17 kg·m/s', 'The components are 12 and 12, and $\\sqrt{12^2 + 12^2} \\approx 17$.'],
          ['24 kg·m/s', 'These vectors are at right angles, so their sizes don’t simply add.'],
          ['0 kg·m/s', 'They would have to point in opposite directions to cancel.'],
          ['50 kg·m/s', 'That multiplies the total mass by the sum of the speeds.']),
      ],
      revisit: '$\\vec p = m\\vec v$, component by component. $K = p^2/2m$. In a collision or an explosion, compare just before with just after.',
    },
    {
      id: '4.2a',
      ced: '4.2.A',
      title: 'Force as a Derivative, Impulse as an Integral',
      minutes: 9,
      summary:
        'Net force is the rate of change of momentum. Impulse is the integral of net force over time. On graphs, force is the slope of momentum, and impulse is the area under force.',
      body: String.raw`### Newton's second law, the general form

$$\vec{F}_{net} = \frac{d\vec{p}}{dt}$$

If you know $p(t)$, differentiate to get the force. Suppose $p = 3t^2 - 4t$ in SI units:

$$F = \frac{dp}{dt} = 6t - 4$$

At $t = 2$ s the net force is 8 N.

### Impulse
Go the other way and you get **impulse**:

$$\vec{J} = \int_{t_1}^{t_2} \vec{F}_{net}\,dt$$

The unit is N·s, which equals kg·m/s. Impulse points the same way as the net force. If the force is constant, this becomes $F\,\Delta t$.

### Two graphs
| Graph | Slope | Area |
|---|---|---|
| Force against time | | **Impulse** |
| Momentum against time | **Net force** | |

Area below the time axis is **negative** impulse.

### Average force
The average force is the constant force that would give the same impulse in the same time:

$$F_{avg} = \frac{1}{\Delta t}\int F\,dt$$

${steps({
        title: 'During a kick, the force on a ball is $F = F_0 \\sin(\\pi t/T)$ from $t = 0$ to $t = T$. Find the impulse.',
        steps: [
          { title: 'Set up the integral', body: '$J = \\displaystyle\\int_0^T F_0 \\sin\\left(\\dfrac{\\pi t}{T}\\right) dt$' },
          { title: 'Integrate', body: '$J = F_0 \\cdot \\dfrac{T}{\\pi}\\left[-\\cos\\left(\\dfrac{\\pi t}{T}\\right)\\right]_0^T$' },
          { title: 'Put in the limits', body: '$-\\cos\\pi + \\cos 0 = 1 + 1 = 2$, so $J = \\dfrac{2F_0T}{\\pi}$' },
          { title: 'Check with numbers', body: 'For $F_0 = 500$ N and $T = 0.010$ s, $J = 10/\\pi \\approx 3.2$ N·s. A constant 500 N would give 5.0 N·s, so a smaller answer makes sense.' },
        ],
        answer: '$J = 2F_0T/\\pi$. The average force is $2F_0/\\pi$, about 64% of the peak.',
      })}

### Try it
Pick "Changes sign" and press play. The momentum peaks at the instant the force is **zero**, because a peak has zero slope.`,
      blocks: [sim('impulse-area-lab')],
      precheck: ask('What is the slope of a graph of momentum against time?',
        ['The net force', '$F = dp/dt$.'],
        ['The impulse', 'Impulse is the area under a force–time graph.'],
        ['The acceleration', 'That is the slope of a velocity–time graph.'],
        ['The kinetic energy', 'Kinetic energy is not a slope of this graph.']),
      checkpoints: [
        ask('A net force $F = 6t$ (newtons, seconds) acts on a 3 kg cart that starts at 1 m/s in the same direction. How fast is it moving at $t = 2$ s?',
          ['5 m/s', '$J = 3t^2 = 12$ N·s, and $\\Delta v = 12/3 = 4$ m/s.'],
          ['4 m/s', 'That is the change in velocity. Add the starting 1 m/s.'],
          ['9 m/s', 'That uses the final force, 12 N, for the whole 2 s.'],
          ['13 m/s', 'That adds the impulse, 12 N·s, straight to the velocity.']),
        ask('A force falls off as $F = F_0 e^{-t/\\tau}$. What total impulse does it deliver from $t = 0$ on?',
          ['$F_0 \\tau$', '$\\int_0^\\infty F_0 e^{-t/\\tau}\\,dt = F_0\\tau$.'],
          ['$F_0/\\tau$', 'Check the units: impulse is force times time.'],
          ['Infinite, because the force never reaches zero', 'The area is finite because the force falls fast enough.'],
          ['$F_0$', 'That is a force, not an impulse.']),
      ],
      revisit: '$\\vec F_{net} = d\\vec p/dt$ and $\\vec J = \\int \\vec F\\,dt$. Slope of p–t is force; area under F–t is impulse. Momentum peaks where force is zero.',
    },
    {
      id: '4.2b',
      ced: '4.2.B',
      title: 'The Impulse–Momentum Theorem and Changing Mass',
      minutes: 9,
      summary:
        'Impulse equals change in momentum, component by component. With constant mass this gives F = ma. With constant velocity and changing mass, the force is v times dm/dt.',
      body: String.raw`### The theorem

$$\vec{J} = \Delta\vec{p} = \vec{p}_f - \vec{p}_i$$

Work with **signs or components**, never with speeds. A 0.50 kg ball hits a wall at 8 m/s and returns at 6 m/s. With "away from the wall" as positive:

$$\Delta p = 0.50\,[6 - (-8)] = 7.0$$

The wall gives 7.0 N·s, not 1.0 N·s.

If the ball strikes at an **angle** and the wall is smooth, the force is perpendicular to the wall. Only that component of momentum changes.

### Two special cases
Since $p = mv$, either factor can change:

| What stays constant | Net force |
|---|---|
| **Mass** | $m\,\dfrac{dv}{dt} = ma$ |
| **Velocity** | $v\,\dfrac{dm}{dt}$ |

The second row is for material that joins or leaves at a steady rate: sand on a belt, water from a hose, exhaust from a rocket.

**Example.** Sand falls straight down onto a conveyor belt at 20 kg/s. The belt moves at a steady 1.5 m/s.

${steps({
        title: 'What horizontal force keeps the belt moving?',
        steps: [
          { title: 'Choose the system', body: 'The belt and the sand on it. Its velocity is constant, but its mass grows.' },
          { title: 'Use the changing-mass case', body: '$F = v\\,\\dfrac{dm}{dt}$' },
          { title: 'Calculate', body: '$F = (1.5)(20) = 30$ N' },
          { title: 'Check the energy', body: 'The motor supplies $Fv = 45$ W. The sand gains $\\frac{1}{2}(20)(1.5)^2 = 22.5$ J each second. The other half becomes thermal energy as the sand slides before it settles.' },
        ],
        answer: '30 N, even though nothing you see is accelerating. Each new grain is.',
      })}

### Water hitting a wall
A hose sends 4 kg of water each second at 10 m/s, and the water stops when it hits a wall. Each second, 40 kg·m/s of momentum is removed, so the force is 40 N. If the water bounced straight back at the same speed, the force would be **80 N**.`,
      blocks: [
        sort('Which form of the second law fits?', ['F = m dv/dt', 'F = v dm/dt'],
          ['A 1,000 kg car speeds up from a stop light', 'F = m dv/dt', 'The mass is constant and the velocity changes.'],
          ['Grain pours onto a belt that moves at constant speed', 'F = v dm/dt', 'The velocity is constant and the mass on the belt grows.'],
          ['A sled slows down on rough snow', 'F = m dv/dt', 'The mass is constant.'],
          ['Snow falls straight down into a sled pulled at constant speed', 'F = v dm/dt', 'New snow has to be brought up to the sled’s speed.'],
          ['A steady water jet hits a wall and stops', 'F = v dm/dt', 'Each second, another mass of water loses the same velocity.'],
          ['A block on a spring moves back and forth', 'F = m dv/dt', 'The mass is constant and the velocity keeps changing.']),
      ],
      precheck: ask('A 2 kg ball moving at +5 m/s bounces back at −5 m/s. What impulse did it receive?',
        ['−20 N·s', '$2(-5 - 5) = -20$.'],
        ['0 N·s', 'The speed is the same, but the direction reversed.'],
        ['−10 N·s', 'That would only stop the ball.'],
        ['+20 N·s', 'The impulse points the way the ball leaves.']),
      checkpoints: [
        ask('A smooth wall is hit by a ball of mass $m$ and speed $v$ at angle $\\theta$ from the normal. The ball leaves at the same speed and angle. What is the size of the impulse?',
          ['$2mv\\cos\\theta$', 'Only the component along the normal reverses.'],
          ['$2mv$', 'That holds only when the ball hits head-on, with $\\theta = 0$.'],
          ['$2mv\\sin\\theta$', 'That component is along the wall, and it doesn’t change.'],
          ['$0$', 'The speed is the same, but the direction changed.']),
        ask('A rocket in deep space ejects 2 kg of gas each second at 3,000 m/s relative to the rocket. What is the thrust?',
          ['6,000 N', '$v\\,dm/dt = (3000)(2)$.'],
          ['1,500 N', 'Multiply the speed by the rate. Don’t divide.'],
          ['9,000,000 N', 'That is close to $\\frac{1}{2}mv^2$ for one second of gas, which is an energy.'],
          ['0 N, because there is no air to push on', 'The rocket pushes the gas, and the gas pushes back.']),
      ],
      revisit: '$\\vec J = \\Delta\\vec p$; use signs. Bouncing takes more impulse than stopping. Constant velocity with changing mass: F = v dm/dt.',
    },
    {
      id: '4.3a',
      ced: '4.3.A–B',
      title: 'Conservation of Momentum and the Center of Mass',
      minutes: 8,
      summary:
        'If the net external force on a system is zero, its total momentum is constant, and its center of mass moves at constant velocity. The choice of system decides which forces are external.',
      body: String.raw`### Why it is conserved
Add up $\vec{F} = d\vec{p}/dt$ for every object. The internal forces come in equal and opposite pairs, so they cancel:

$$\vec{F}_{ext} = \frac{d\vec{p}_{total}}{dt}$$

If the net external force is zero, the total momentum never changes. If it isn't, the total changes by exactly the outside impulse.

### Choose the system first
A ball falls toward Earth.

- **Ball alone:** gravity is external, so the ball's momentum changes.
- **Ball and Earth:** gravity is internal, so the total is constant.

Both are right. Momentum is conserved in **every** interaction. What you choose is whether it crosses the edge of your system.

### The center of mass

$$\vec{v}_{cm} = \frac{\sum m_i\vec{v}_i}{\sum m_i}$$

The top is the total momentum, so $\vec{p}_{total} = M\vec{v}_{cm}$. With no net external force, $\vec{v}_{cm}$ is **constant**. If the center of mass starts at rest, it **stays put** while the parts move.

**Example.** A 60 kg person walks 3.0 m toward the dock inside a 120 kg canoe that starts at rest. Ignore friction with the water.

${steps({
        title: 'How far does the canoe move?',
        steps: [
          { title: 'Choose the system', body: 'Person and canoe. No outside force acts horizontally, so the center of mass doesn’t move.' },
          { title: 'Name the unknown', body: 'Let the canoe move a distance $d$ away from the dock. The person then moves $3.0 - d$ toward it, measured from the water.' },
          { title: 'Keep the center of mass still', body: '$60(3.0 - d) = 120\\,d$' },
          { title: 'Solve', body: '$180 = 180\\,d$, so $d = 1.0$ m' },
        ],
        answer: 'The canoe slides back 1.0 m, and the person ends only 2.0 m closer to the dock. That is why people fall in.',
      })}`,
      blocks: [],
      precheck: ask('When is a system’s total momentum constant?',
        ['When the net external force on it is zero', 'Internal forces cancel in pairs.'],
        ['When no forces act inside it', 'Internal forces can’t change the total.'],
        ['When its kinetic energy is constant', 'Momentum can be constant while kinetic energy changes.'],
        ['When all its parts are at rest', 'The parts can move in any way.']),
      checkpoints: [
        ask('A 2 kg cart has velocity $6\\hat{i}$ m/s and a 4 kg cart has velocity $3\\hat{j}$ m/s. What is the velocity of their center of mass, in m/s?',
          ['$2\\hat{i} + 2\\hat{j}$', '$(12\\hat{i} + 12\\hat{j})/6$.'],
          ['$6\\hat{i} + 3\\hat{j}$', 'That adds the velocities and ignores the masses.'],
          ['$3\\hat{i} + 1.5\\hat{j}$', 'That averages the velocities as if the masses were equal.'],
          ['$12\\hat{i} + 12\\hat{j}$', 'That is the total momentum. Divide by 6 kg.']),
        ask('A 50 kg person walks 4.5 m from one end of a 100 kg raft to the other. Everything starts at rest, with no friction from the water. How far does the raft move?',
          ['1.5 m', '$50(4.5 - d) = 100d$ gives $d = 1.5$.'],
          ['2.25 m', 'That sets $50(4.5) = 100d$, but the person’s 4.5 m is measured on the raft, not from the water.'],
          ['3.0 m', 'That is how far the person moves relative to the water.'],
          ['0 m, because the center of mass stays still', 'The center of mass of the **system** stays still. The raft doesn’t.']),
      ],
      revisit: '$\\vec F_{ext} = d\\vec p_{total}/dt$. No external force: total momentum and center-of-mass velocity are constant. Pick the system first.',
    },
    {
      id: '4.3b',
      ced: '4.3.A',
      title: 'Two Dimensions, Explosions and the Lab',
      minutes: 10,
      summary:
        'In two dimensions, conserve momentum in x and in y as two separate equations. The same idea finds the missing piece of an explosion and the launch speed of a projectile.',
      body: String.raw`### Two equations, not one

$$\sum p_{x,i} = \sum p_{x,f}$$

$$\sum p_{y,i} = \sum p_{y,f}$$

Never add speeds or sizes of momentum across directions.

**Example.** A 0.50 kg puck moving at 4.0 m/s in the +x direction hits an identical puck at rest. It leaves at 2.0 m/s, 60° above the x-axis.

${steps({
        title: 'Find the velocity of the other puck.',
        steps: [
          { title: 'Cancel the mass', body: 'Both masses are 0.50 kg, so every term divides by it.' },
          { title: 'x direction', body: '$4.0 = 2.0\\cos 60° + v_x$, so $v_x = 3.0$ m/s' },
          { title: 'y direction', body: '$0 = 2.0\\sin 60° + v_y$, so $v_y = -1.73$ m/s' },
          { title: 'Size and direction', body: '$v = \\sqrt{3.0^2 + 1.73^2} = 3.5$ m/s, and $\\tan\\theta = 1.73/3.0$ gives $\\theta = 30°$ below the x-axis.' },
          { title: 'Is it elastic?', body: 'Compare $v^2$, since the masses are equal: before $16$, after $4 + 12 = 16$. Yes.' },
        ],
        answer: '3.5 m/s at 30° below the x-axis. The two pucks leave at right angles, as equal masses always do in an off-center elastic collision.',
      })}

### Explosions
The parts must add up to the momentum before. A 5 kg object at rest breaks into three. A 2 kg piece leaves at $3\hat{i}$ m/s and a 1 kg piece at $4\hat{j}$ m/s. Their momenta add to $6\hat{i} + 4\hat{j}$, so the last 2 kg piece must carry $-6\hat{i} - 4\hat{j}$. Its velocity is $(-3\hat{i} - 2\hat{j})$ m/s.

### In the lab: how fast is a launcher?
A dart is too fast to time. So let it stick in a block on a smooth track and measure the slow speed afterward. With dart mass $m$, block mass $M$ and dart speed $v_0$:

$$mv_0 = (m + M)v$$

Turn it over to get a **straight line**:

$$\frac{1}{v} = \frac{1}{mv_0}M + \frac{1}{v_0}$$

1. **Vary** the block's mass $M$ by adding weights. Keep the dart and the launcher the same.
2. **Measure** $v$ with a motion sensor just after the hit. Repeat each trial and average.
3. **Graph** $1/v$ against $M$ and draw the best-fit line.
4. **Find** $v_0$ from the slope, $1/(mv_0)$.

With a 0.10 kg dart at 20 m/s, the slope is $1/(0.10 \cdot 20) = 0.50$ s/(kg·m).`,
      blocks: [sim('glancing-lab')],
      precheck: ask('A puck moving in the +x direction hits a puck at rest and leaves partly upward. Which way must the other puck go?',
        ['Partly downward', 'The y momentum was zero, so it must still add to zero.'],
        ['Partly upward', 'Then the total y momentum would not be zero.'],
        ['Straight ahead', 'It needs downward momentum to balance the first puck.'],
        ['It stays at rest', 'Then the y momentum would not balance.']),
      checkpoints: [
        ask('A 2 kg cart moving east at 6 m/s and a 3 kg cart moving north at 3 m/s collide and stick. How fast do they move afterward?',
          ['3 m/s', 'The momenta are 12 and 9, so the total is 15 kg·m/s, and $15/5 = 3$.'],
          ['4.2 m/s', 'That adds 12 and 9 as if they pointed the same way: $21/5$.'],
          ['15 m/s', 'That is the total momentum. Divide by 5 kg.'],
          ['0.6 m/s', 'That subtracts: $(12 - 9)/5$. The directions are perpendicular, not opposite.']),
        ask('In the dart experiment, a student graphs $1/v$ against $M$. What does the slope equal?',
          ['$1/(mv_0)$', '$1/v = M/(mv_0) + 1/v_0$.'],
          ['$1/v_0$', 'That is the vertical intercept.'],
          ['$v_0$', 'The slope contains $v_0$ in the denominator, together with $m$.'],
          ['$mv_0$', 'That is the reciprocal of the slope.']),
      ],
      revisit: 'Write one momentum equation for x and one for y. Missing piece: make the momenta add to the total before. In the lab, rearrange to a straight line.',
    },
    {
      id: '4.4',
      ced: '4.4.A',
      title: 'Elastic and Inelastic Collisions',
      minutes: 9,
      summary:
        'Momentum is conserved in every collision of an isolated system. Total kinetic energy stays the same only in elastic ones. In a perfectly inelastic collision the objects stick together.',
      body: String.raw`### Three kinds
| Collision | Total momentum | Total kinetic energy |
|---|---|---|
| **Elastic** | Constant | Constant |
| **Inelastic** | Constant | Decreases |
| **Perfectly inelastic** | Constant | Decreases; they move with one velocity |

In an elastic collision each object's kinetic energy may change. Only the **total** is fixed. In an inelastic one, nonconservative forces turn some kinetic energy into thermal energy, sound or bending.

### A shortcut for elastic, one dimension
Combine both conservation laws and the squares cancel:

$$v_{1i} - v_{2i} = -(v_{1f} - v_{2f})$$

**The relative velocity reverses.** Use this with momentum and you never have to solve a quadratic. For a target at rest it gives:

$$v_{1f} = \frac{m_1 - m_2}{m_1 + m_2}\,v_{1i}$$

$$v_{2f} = \frac{2m_1}{m_1 + m_2}\,v_{1i}$$

| Case | Object 1 | Object 2 |
|---|---|---|
| Equal masses | Stops | Leaves at $v_{1i}$ |
| Heavy hits light | Barely slows | Leaves at about $2v_{1i}$ |
| Light hits heavy | Bounces back at about $v_{1i}$ | Barely moves |

### Sticking together
With a target at rest, the share of kinetic energy that remains is

$$\frac{K_f}{K_i} = \frac{m_1}{m_1 + m_2}$$

### Bounce, stick or pass through?
Three identical arrows hit three identical hanging pumpkins at the same speed. One bounces back, one sticks and one goes through. The pumpkin moves fastest when the arrow **bounces**, because the arrow's momentum changes the most. It moves slowest when the arrow passes through and keeps some of its momentum.

**Example.** A 0.10 kg dart sticks in a 1.9 kg block that hangs from strings. The block swings up 0.20 m. Use g = 10 m/s².

${steps({
        title: 'How fast was the dart?',
        steps: [
          { title: 'Split the problem', body: 'The hit is perfectly inelastic, so only **momentum** is conserved. During the swing, **mechanical energy** is conserved.' },
          { title: 'Work back from the swing', body: '$\\frac{1}{2}v^2 = gh$, so $v = \\sqrt{2(10)(0.20)} = 2.0$ m/s just after the hit.' },
          { title: 'Work back through the collision', body: '$(0.10)v_0 = (2.0)(2.0)$, so $v_0 = 40$ m/s' },
          { title: 'See what was lost', body: 'Before: $\\frac{1}{2}(0.10)(40)^2 = 80$ J. After: $\\frac{1}{2}(2.0)(2.0)^2 = 4.0$ J. That is 95% lost, so using energy for the whole problem would fail badly.' },
        ],
        answer: '40 m/s. Momentum for the hit, then energy for the swing.',
      })}`,
      blocks: [
        sim('collision-lab', 'elastic'),
        sort('Which law do you use for this step?', ['Conserve momentum', 'Conserve mechanical energy'],
          ['A dart sticks in a wooden block', 'Conserve momentum', 'Kinetic energy is lost when they stick.'],
          ['The block then swings up on its strings', 'Conserve mechanical energy', 'Only gravity does work during the swing.'],
          ['Two train cars lock together', 'Conserve momentum', 'It is perfectly inelastic.'],
          ['A cart rolls down a frictionless ramp', 'Conserve mechanical energy', 'Gravity from Earth changes the cart’s momentum.'],
          ['A skater at rest throws a heavy ball', 'Conserve momentum', 'It is an explosion, and the skater’s muscles add kinetic energy.'],
          ['A spring fixed to a wall launches a cart', 'Conserve mechanical energy', 'The wall pushes on the spring, so momentum is not conserved.']),
      ],
      precheck: ask('What makes a collision elastic?',
        ['The total kinetic energy is the same before and after', 'Momentum is conserved in the other kinds too.'],
        ['The total momentum is the same before and after', 'That is true of every collision of an isolated system.'],
        ['Each object keeps its own kinetic energy', 'Energy can move between the objects. Only the total is fixed.'],
        ['The objects stick together', 'That is perfectly inelastic.']),
      checkpoints: [
        ask('A 3 kg cart moving at 4 m/s hits a 1 kg cart at rest in an elastic collision. What are the final velocities?',
          ['3 kg cart: 2 m/s; 1 kg cart: 6 m/s', 'Momentum: $6 + 6 = 12$. Kinetic energy: $6 + 18 = 24$ J, as before.'],
          ['3 kg cart: 3 m/s; 1 kg cart: 3 m/s', 'That is what happens if they stick.'],
          ['3 kg cart: 0 m/s; 1 kg cart: 12 m/s', 'Momentum works, but kinetic energy would rise from 24 J to 72 J.'],
          ['3 kg cart: 0 m/s; 1 kg cart: 4 m/s', 'Velocities are only traded when the masses are equal.']),
        ask('A 1 kg block hits a 3 kg block at rest, and they stick. What fraction of the kinetic energy is lost?',
          ['3/4', 'The share that remains is $1/(1 + 3) = 1/4$.'],
          ['1/4', 'That is the share that remains.'],
          ['None, because momentum is conserved', 'Conserving momentum doesn’t conserve kinetic energy.'],
          ['All of it', 'The blocks are still moving, so some remains.']),
      ],
      revisit: 'Elastic: total K constant and relative velocity reverses. Stick: one final velocity, most K lost. Momentum for the hit, then energy for the swing or ramp.',
    },
  ],
};

export default pack;
