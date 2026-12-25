/**
 * AP Physics C: Mechanics Unit 5: Torque and Rotational Dynamics — study pack.
 *
 * Written against the AP Physics C: Mechanics CED (topics 5.1–5.6). Boundary
 * statements followed: directions of rotation are only clockwise or
 * counterclockwise; calculus for rotational inertia is used only for thin rods
 * (even or uneven density) and for bodies made of coaxial rings; no rotation
 * in more than one plane. What this course adds to AP Physics 1 Unit 5 is
 * taught in full: angular motion with calculus, the cross product, I as an
 * integral, and pulleys that have mass. g = 10 m/s² and every number was
 * recomputed. The lab in 5.6 follows Question 3 on the exam (experimental
 * design with a straight-line graph).
 *
 * Simulations: rod-lab and pulley-lab are new and original to Apex. torque-lab
 * ("angle" is rebuilt from McCreary's Interactive Torque Diagram MicroSim, CC
 * BY-NC-SA 4.0; see `credits`) and spin-lab are shared with AP Physics 1.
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
  slug: 'ap-physics-c-mechanics/unit-5',
  subject: 'AP Physics C: Mechanics',
  unit: 'Unit 5: Torque and Rotational Dynamics',
  examWeight: '10–15% of the exam',
  intro:
    'Everything you know about motion in a line has a twin for things that turn. Angle replaces position, torque replaces force, and rotational inertia replaces mass. ' +
    'The new skill in this course is finding rotational inertia with an integral.',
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
      minutes: 7,
      summary:
        'Angular velocity is the derivative of angle, and angular acceleration is the derivative of angular velocity. When angular acceleration is constant, the four equations you know from linear motion work with new letters.',
      body: String.raw`### Three quantities
| Linear | Angular | Unit |
|---|---|---|
| position $x$ | angle $\theta$ | rad |
| velocity $v$ | angular velocity $\omega$ | rad/s |
| acceleration $a$ | angular acceleration $\alpha$ | rad/s² |

$$\omega = \frac{d\theta}{dt} \qquad \alpha = \frac{d\omega}{dt}$$

Use **radians**. One full turn is $2\pi$ rad. Pick one direction, usually **counterclockwise**, as positive.

### Going both ways
**Differentiate** to go from angle to angular velocity to angular acceleration. **Integrate** to go back.

Say $\theta = t^3 - 6t^2 + 9t$. Then

$$\omega = 3t^2 - 12t + 9$$

$$\alpha = 6t - 12$$

Set $\omega = 0$ to find when the wheel stops for a moment: $t = 1$ s and $t = 3$ s. Between those times $\omega$ is negative, so the wheel turns the other way.

On a graph of $\omega$ against time, the **slope** is $\alpha$ and the **area** is the change in $\theta$.

### Constant angular acceleration

$$\omega = \omega_0 + \alpha t$$

$$\theta = \theta_0 + \omega_0 t + \tfrac{1}{2}\alpha t^2$$

$$\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)$$

These work **only** when $\alpha$ is constant. If $\alpha$ depends on time, integrate.

### Try it
Make $\alpha$ negative with a positive $\omega_0$. The angle reaches its peak at the moment the angular velocity crosses zero.`
        + '\n\n' + graph({ title: 'Angle and angular velocity when α is constant', x: [0, 6], y: [-10, 20], xLabel: 't (s)', yLabel: 'rad, rad/s', curves: [{ expr: 'w*x + 0.5*a*x^2', label: 'angle θ' }, { expr: 'w + a*x', label: 'angular velocity ω' }], params: { w: { min: 0, max: 8, value: 6, step: 0.5, label: 'ω₀' }, a: { min: -3, max: 3, value: -2, step: 0.5, label: 'α' } } })
        + '\n\n' + steps({
          title: 'A fan turning at 20 rad/s slows evenly and stops in 8.0 s. How many turns does it make?',
          steps: [
            { title: 'Find the angular acceleration', body: '$\\alpha = \\frac{0 - 20}{8.0} = -2.5$ rad/s²' },
            { title: 'Find the angle', body: '$\\theta = 20(8.0) + \\frac{1}{2}(-2.5)(8.0)^2 = 160 - 80 = 80$ rad' },
            { title: 'Change to turns', body: '$\\frac{80}{2\\pi} = 12.7$' },
          ],
          answer: 'About 13 turns (12.7).',
        }),
      precheck: ask('A wheel’s angle is θ = 4t² (rad, s). What is its angular velocity at t = 3 s?',
        ['24 rad/s', 'ω = dθ/dt = 8t, and 8 × 3 = 24.'],
        ['36 rad/s', 'That is the angle at 3 s, not its derivative.'],
        ['8 rad/s', 'That is the angular acceleration in rad/s².'],
        ['12 rad/s', 'Divide by time gives an average. The question asks for the value at 3 s.']),
      checkpoints: [
        ask('A disk starts from rest with α = 6t (rad/s², s). What is ω at t = 2 s?',
          ['12 rad/s', 'Integrate: ω = 3t², and 3 × 4 = 12.'],
          ['24 rad/s', 'That is αt with α = 12. It treats α as constant.'],
          ['6 rad/s', 'That is the derivative of α, which isn’t ω.'],
          ['8 rad/s', 'That is t³, the angle.']),
        ask('What does the area under a graph of ω against time give?',
          ['The angular displacement', 'Integrating ω over time gives the change in θ.'],
          ['The angular acceleration', 'That is the slope.'],
          ['The torque', 'You would need the rotational inertia too.'],
          ['The linear speed', 'That is rω at one moment.']),
      ],
      revisit:
        'Angular velocity is the derivative of angle, and angular acceleration is the derivative of angular velocity. Slope of the ω graph is α, and area is the change in angle. Use the constant-α equations only when α doesn’t change.',
    },
    {
      id: '5.2',
      ced: '5.2.A',
      title: 'Connecting Linear and Rotational Motion',
      minutes: 6,
      summary:
        'Every point on a rigid body shares the same angular velocity and angular acceleration. Points farther from the axis move faster. A point on a turning body has two parts to its acceleration.',
      body: String.raw`### Multiply by the radius

$$s = r\theta \qquad v = r\omega \qquad a_t = r\alpha$$

All points on a **rigid** body have the **same** $\omega$ and $\alpha$. Their linear speeds differ, because $r$ differs.

### Two parts of the acceleration
| Part | Formula | Direction | It changes |
|---|---|---|---|
| **Tangential** | $a_t = r\alpha$ | along the circle | the speed |
| **Centripetal** | $a_c = r\omega^2$ | to the center | the direction |

They are at right angles, so

$$a = \sqrt{a_t^2 + a_c^2}$$

A wheel that turns at a **constant** rate has $a_t = 0$. Its rim still accelerates toward the center.

### Strings and wheels
A string that doesn't slip moves at the speed of the rim. So for a block on a string wrapped around a pulley, $a = R\alpha$. You will use this link in every pulley problem.`
        + '\n\n' + steps({
          title: 'A wheel of radius 0.30 m starts from rest with α = 2.0 rad/s². Find the acceleration of its rim at 3.0 s.',
          steps: [
            { title: 'Angular velocity', body: '$\\omega = \\alpha t = 2.0(3.0) = 6.0$ rad/s' },
            { title: 'Tangential part', body: '$a_t = r\\alpha = 0.30(2.0) = 0.60$ m/s²' },
            { title: 'Centripetal part', body: '$a_c = r\\omega^2 = 0.30(6.0)^2 = 10.8$ m/s²' },
            { title: 'Combine', body: '$a = \\sqrt{0.60^2 + 10.8^2} = 10.8$ m/s²' },
          ],
          answer: 'About 10.8 m/s², pointing almost straight at the center. The centripetal part soon takes over, because it grows with time squared.',
        }),
      blocks: [
        sort('Two points on a turning disk: one at the rim, one halfway out. Same or different?', ['Same', 'Different'],
          ['Angular velocity', 'Same', 'The disk is rigid.'],
          ['Linear speed', 'Different', 'v = rω, so the rim is twice as fast.'],
          ['Angular acceleration', 'Same', 'It is shared by the whole body.'],
          ['Centripetal acceleration', 'Different', 'It is rω², so it doubles with r.'],
          ['Angle turned in one second', 'Same', 'Both sweep out the same angle.'],
          ['Distance traveled in one second', 'Different', 's = rθ.']),
      ],
      precheck: ask('A child moves from the middle of a merry-go-round to its edge. The merry-go-round keeps turning at the same rate. What happens?',
        ['The child’s linear speed increases', 'v = rω, and r is larger.'],
        ['The child’s angular velocity increases', 'Everyone on it shares the same ω.'],
        ['Both increase', 'Only the linear speed does.'],
        ['Neither changes', 'The linear speed depends on r.']),
      checkpoints: [
        ask('A point is on a wheel turning at a constant rate. What is its acceleration?',
          ['It points to the center', 'aₜ is zero, but the direction of motion keeps changing.'],
          ['It is zero', 'The velocity changes direction, so there is an acceleration.'],
          ['It points along the motion', 'That would change the speed.'],
          ['It points away from the center', 'The centripetal acceleration is inward.']),
        ask('A wheel starts from rest with constant α. When are the tangential and centripetal accelerations of the rim equal?',
          ['At t = 1/√α', 'Set rα = r(αt)², which gives t² = 1/α.'],
          ['At t = 1/α', 'You need the square root, because ω is squared.'],
          ['At t = r/α', 'The radius cancels.'],
          ['Never', 'The centripetal part starts at zero and grows past the tangential part.']),
      ],
      revisit:
        's = rθ, v = rω, tangential acceleration = rα. The whole body shares ω and α. The centripetal part points inward and grows as ω grows. A string that doesn’t slip has a = Rα.',
    },
    {
      id: '5.3',
      ced: '5.3.A–B',
      title: 'Torque',
      minutes: 7,
      summary:
        'Torque measures how well a force turns something. Only the part of the force at right angles to the line from the axis counts. In this course torque is a cross product.',
      body: String.raw`### Three ways to write it

$$\tau = rF\sin\theta$$

- $rF_\perp$: distance times the **perpendicular part** of the force
- $r_\perp F$: the **lever arm** times the whole force

The **lever arm** is the shortest distance from the axis to the force's line of action. The unit is N·m.

A force has **no** torque if it acts at the axis, or if its line passes through the axis.

### The cross product

$$\vec{\tau} = \vec{r} \times \vec{F}$$

- $\vec{r}$ goes **from the axis to the point** where the force acts.
- The size is $rF\sin\theta$, with $\theta$ the angle between the two vectors.
- The result is **perpendicular to both** vectors.
- Order matters: $\vec{F} \times \vec{r}$ points the other way.

### Right-hand rule
1. Point your fingers along $\vec{r}$.
2. Curl them toward $\vec{F}$.
3. Your thumb gives the direction of $\vec{\tau}$.

Thumb **out of the page** means the force turns the body **counterclockwise**.

**Example.** $\vec{r}$ is 2.0 m to the right, and $\vec{F}$ has parts 3.0 N to the right and 4.0 N up. Only the part that points up turns the body, so

$$\tau = (2.0)(4.0) = 8.0 \text{ N}\cdot\text{m}$$

out of the page.

### Draw a force diagram
A free-body diagram puts every force on a dot. A **force diagram** shows the body's shape and **where** each force acts. You need that for torque.

### Try it
Set the angle to 0°, then to 180°. The force is as large as before. What happened to the lever arm?`,
      blocks: [
        sim('torque-lab', 'angle'),
        sort('A rod is hinged at its left end. Which way does each force turn it?', ['Counterclockwise', 'Clockwise', 'No torque'],
          ['A push up at the right end', 'Counterclockwise', 'The right end swings up.'],
          ['The rod’s weight at its middle', 'Clockwise', 'It pulls the middle down.'],
          ['A pull to the right along the rod', 'No torque', 'Its line passes through the hinge.'],
          ['The force of the hinge on the rod', 'No torque', 'It acts at the axis, so r = 0.'],
          ['A string at the right end that pulls down', 'Clockwise', 'The right end swings down.']),
      ],
      precheck: ask('You push on a door with 20 N, 0.80 m from the hinge, at 30° to the door. What is the torque?',
        ['8.0 N·m', '0.80 × 20 × sin 30° = 8.0.'],
        ['16 N·m', 'That leaves out sin 30°.'],
        ['13.9 N·m', 'That uses cos 30°, which gives the useless part along the door.'],
        ['25 N·m', 'That divides the force by the distance.']),
      checkpoints: [
        ask('r points right and F points down the page. What is the direction of τ = r × F?',
          ['Into the page', 'Fingers right, curl down: the thumb points in. That is clockwise.'],
          ['Out of the page', 'That would be for a force up the page.'],
          ['Down the page', 'Torque is perpendicular to F, not along it.'],
          ['To the right', 'Torque is perpendicular to r too.']),
        ask('Which change doubles the torque of a force at 90° to a wrench?',
          ['Using a wrench twice as long with the same force', 'Torque is proportional to r.'],
          ['Pushing at 45° instead', 'That makes it smaller.'],
          ['Pushing along the wrench', 'That gives no torque.'],
          ['Using a wrench with twice the mass', 'Mass isn’t in the formula for torque.']),
      ],
      revisit:
        'Torque = rF sin θ = lever arm × force = r × F. Fingers along r, curl toward F, thumb gives the direction. Out of the page is counterclockwise. A force through the axis has no torque.',
    },
    {
      id: '5.4a',
      ced: '5.4.A',
      title: 'Rotational Inertia as an Integral',
      minutes: 9,
      summary:
        'Rotational inertia measures how hard it is to change a body’s rotation. Mass far from the axis counts the most. For a solid, cut it into tiny pieces and integrate.',
      body: String.raw`### Points first

$$I = \sum m_i r_i^2$$

The unit is kg·m². Distance is **squared**, so moving mass twice as far from the axis makes it count four times as much.

### Then solids

$$I = \int r^2\,dm$$

$r$ is the distance of each piece from the **axis**. The work is in writing $dm$ in terms of $r$.

| Body | Cut it into | $dm$ |
|---|---|---|
| thin rod | slices $dx$ | $\lambda\,dx$ |
| disk | rings $dr$ | $\sigma\,2\pi r\,dr$ |

$\lambda$ is mass per length. $\sigma$ is mass per area.

### A uniform rod about one end
Here $\lambda = M/L$:

$$I = \int_0^L x^2\,\frac{M}{L}\,dx = \tfrac{1}{3}ML^2$$

About its **center**, the limits are $-L/2$ to $L/2$, and $I = \tfrac{1}{12}ML^2$.

### A uniform disk
Here $\sigma = M/(\pi R^2)$. A ring of radius $r$ has length $2\pi r$ and width $dr$:

$$I = \int_0^R r^2\,\frac{2M}{R^2}\,r\,dr = \tfrac{1}{2}MR^2$$

A thin **hoop** needs no integral. All of its mass is at $R$, so $I = MR^2$. That is why a hoop is harder to spin than a disk of the same mass and size.

### Try it
Start with 4 slices and move to 40. The sum gets close to the integral, 1.44 kg·m². The bars also show **where** the inertia comes from: almost all of it is at the far end.`,
      blocks: [
        sim('rod-lab'),
        sort('Same mass M and radius (or length) R. Which has more rotational inertia?', ['First', 'Second'],
          ['A hoop, or a disk, about its center', 'First', 'MR² is more than ½MR².'],
          ['A rod about its center, or about its end', 'Second', 'One twelfth is less than one third.'],
          ['Two balls close to the axis, or the same balls farther out', 'Second', 'Distance is squared.'],
          ['A disk, or a ring with a wide hole and the same mass', 'Second', 'More of the ring’s mass is near the rim.']),
      ],
      precheck: ask('Two 2.0 kg balls are at the ends of a light 1.0 m rod. What is I about its center?',
        ['1.0 kg·m²', 'Each ball is 0.50 m out: 2 × 2.0 × 0.25 = 1.0.'],
        ['4.0 kg·m²', 'That uses 1.0 m as the distance of each ball from the axis.'],
        ['2.0 kg·m²', 'That forgets to square the distance.'],
        ['0.50 kg·m²', 'That counts only one ball.']),
      checkpoints: [
        ask('For a disk cut into rings, which expression is dm? (σ is mass per area.)',
          ['σ · 2πr dr', 'The ring’s area is its circumference times its width.'],
          ['σ · πr² dr', 'πr² is the area of a whole disk.'],
          ['σ · r² dr', 'The r² in the integral comes from the distance, not from dm.'],
          ['σ dr', 'That has the wrong units, because it leaves out the length of the ring.']),
        ask('A rod’s mass per length grows as λ = cx from the left end. What is I about that end?',
          ['¼cL⁴', 'Integrate x² · cx = cx³ from 0 to L.'],
          ['⅓cL³', 'That treats λ as constant.'],
          ['½cL²', 'That is the rod’s mass.'],
          ['cL⁴', 'The integral of x³ has a factor of ¼.']),
      ],
      revisit:
        'I is the sum of mass times distance squared, or the integral for a solid. Rod: dm = λ dx. Disk: rings with dm = σ times circumference times width. Rod about its end: one third. Rod about its center: one twelfth. Disk: one half. Hoop: one.',
    },
    {
      id: '5.4b',
      ced: '5.4.B',
      title: 'The Parallel Axis Theorem',
      minutes: 6,
      summary:
        'Rotational inertia is smallest about an axis through the center of mass. Move the axis a distance d, and you add the mass times d squared.',
      body: String.raw`### The theorem

$$I' = I_{cm} + Md^2$$

- $I_{cm}$ is about an axis through the **center of mass**.
- $d$ is the distance between the two **parallel** axes.

Since $Md^2$ is never negative, the center of mass gives the **smallest** $I$ for axes in that direction.

**Check it with the rod.** From its center to its end, $d = L/2$:

$$I' = \tfrac{1}{12}ML^2 + \tfrac{1}{4}ML^2 = \tfrac{1}{3}ML^2$$

That matches the integral.

### The trap
You must **start from the center of mass**. To go from one end of an uneven rod to the other end, go through the center of mass: subtract $Md^2$ first, and then add the new one.

### Bodies made of parts
Rotational inertias about the **same axis** add. Find each part's $I$ about that axis, and then sum.`
        + '\n\n' + steps({
          title: 'A 2.0 kg, 1.2 m rod is hinged at one end. A 1.0 kg disk (R = 0.10 m) is fixed to the other. Find I.',
          steps: [
            { title: 'The rod', body: '$\\frac{1}{3}(2.0)(1.2)^2 = 0.96$ kg·m²' },
            { title: 'The disk about its own center', body: '$\\frac{1}{2}(1.0)(0.10)^2 = 0.005$ kg·m²' },
            { title: 'Move the disk’s axis to the hinge', body: '$0.005 + (1.0)(1.2)^2 = 1.445$ kg·m²' },
            { title: 'Add', body: '$0.96 + 1.445 = 2.41$ kg·m²' },
          ],
          answer: 'About 2.4 kg·m². The disk’s own 0.005 hardly matters, because the disk is small and far away.',
        }) + String.raw`

### An uneven rod
Go back to the rod simulation and pick **Denser to the right**. The center of mass is at $\tfrac{2}{3}L$, not at the middle. Slide the axis there, and $I$ is at its minimum.`,
      precheck: ask('About which axis is a body’s rotational inertia smallest?',
        ['The one through its center of mass', 'Any parallel axis adds Md².'],
        ['The one at its end', 'That adds the most for a rod.'],
        ['The one through its heaviest piece', 'The center of mass is what matters.'],
        ['It is the same about every axis', 'It depends on the axis.']),
      checkpoints: [
        ask('What is I for a uniform disk about an axis at its edge, perpendicular to the disk?',
          ['3/2 MR²', '½MR² + MR² = 3/2 MR².'],
          ['½ MR²', 'That is about the center.'],
          ['MR²', 'That is only the Md² part.'],
          ['2 MR²', 'That is for a hoop about its edge.']),
        ask('What is I for a uniform rod about a point L/4 from one end?',
          ['7/48 ML²', 'd = L/4 from the center: 1/12 + 1/16 = 7/48.'],
          ['1/3 ML²', 'That is about the end.'],
          ['1/16 ML²', 'That is only the Md² part.'],
          ['1/12 ML²', 'That is about the center.']),
      ],
      revisit:
        'New I = I about the center of mass + mass times d squared. Always start from the center of mass, where I is smallest. For a body made of parts, find each part’s I about the same axis and add.',
    },
    {
      id: '5.5',
      ced: '5.5.A',
      title: 'Rotational Equilibrium and Newton’s First Law in Rotational Form',
      minutes: 7,
      summary:
        'If the net torque is zero, angular velocity stays constant. A body can have balanced torques and unbalanced forces, or the reverse. For a body at rest, both must balance.',
      body: String.raw`### The condition

$$\sum \tau = 0$$

This is **rotational equilibrium**. It means that $\omega$ is **constant**. It may be zero, but it doesn't have to be.

### Two separate conditions
| Case | Net force | Net torque |
|---|---|---|
| A ladder at rest | 0 | 0 |
| A dropped ball that isn't spinning | **not 0** | 0 |
| Two opposite pushes on the ends of a bar | 0 | **not 0** |
| A fan turning steadily | 0 | 0 |

If the torques don't balance, $\omega$ **must** be changing.

### How to solve a body at rest
1. Draw a **force diagram** with each force where it acts. Put the weight at the center of mass.
2. **Choose an axis** where an unknown force acts. That force then has no torque.
3. Write $\sum \tau = 0$, then $\sum F_x = 0$ and $\sum F_y = 0$.

For a body at rest you may choose **any** axis, because it isn't turning about any of them.`
        + '\n\n' + steps({
          title: 'A 12 kg ladder leans at 60° to the floor against a smooth wall. How large must the friction at the floor be?',
          steps: [
            { title: 'Pick the axis', body: 'Use the foot of the ladder. The floor’s normal force and friction then have no torque.' },
            { title: 'Weight', body: 'It acts at the middle. Its lever arm is $\\frac{L}{2}\\cos 60°$.' },
            { title: 'Wall', body: 'A smooth wall only pushes sideways, with force $W$. Its lever arm is $L\\sin 60°$.' },
            { title: 'Balance the torques', body: '$W L \\sin 60° = (120)\\frac{L}{2}\\cos 60°$, so $W = \\frac{120}{2\\tan 60°} = 34.6$ N' },
            { title: 'Balance the forces', body: 'Sideways, friction equals $W$. Up and down, the normal force is 120 N.' },
          ],
          answer: 'Friction must be 34.6 N, so the coefficient of static friction must be at least 34.6/120 = 0.29. The length cancels.',
        }),
      blocks: [
        sim('torque-lab', 'balance'),
        sort('Which kind of equilibrium is it in?', ['Both', 'Rotational only', 'Translational only'],
          ['A sign hangs still from two ropes.', 'Both', 'Nothing speeds up or starts to turn.'],
          ['A crate slides faster down a ramp without tipping.', 'Rotational only', 'The net force isn’t zero.'],
          ['A wheel on a fixed axle speeds up.', 'Translational only', 'Its center stays put, but ω changes.'],
          ['A pulley turns at a steady rate on a fixed axle.', 'Both', 'Constant ω and a center at rest.'],
          ['A bar floating in space gets equal and opposite pushes at its two ends.', 'Translational only', 'The forces cancel, but both turn it the same way.']),
      ],
      precheck: ask('A wheel turns at a constant 5 rad/s. What is the net torque on it?',
        ['Zero', 'Constant ω means no angular acceleration.'],
        ['Positive, because it is turning', 'A torque is needed to change the rotation, not to keep it.'],
        ['Equal to its rotational inertia', 'They have different units.'],
        ['It depends on its radius', 'Constant ω is enough to know the answer.']),
      checkpoints: [
        ask('Why do you often take torques about a hinge?',
          ['The unknown hinge force then has no torque', 'It acts at the axis, so its lever arm is zero.'],
          ['The hinge force is always zero', 'It usually isn’t.'],
          ['The torque formula only works there', 'For a body at rest, any axis works.'],
          ['The weight acts at the hinge', 'It acts at the center of mass.']),
        ask('A 4.0 kg uniform beam, 3.0 m long, is hinged to a wall and held level by a vertical rope at its far end. What is the tension?',
          ['20 N', 'About the hinge: T(3.0) = 40(1.5).'],
          ['40 N', 'The hinge holds up half of the weight.'],
          ['60 N', 'That is the torque of the weight in N·m.'],
          ['10 N', 'That uses a lever arm of 0.75 m for the weight.']),
      ],
      revisit:
        'Zero net torque means constant angular velocity. Check forces and torques separately. For a body at rest, take torques about the point where an unknown force acts, and then balance the forces.',
    },
    {
      id: '5.6',
      ced: '5.6.A',
      title: 'Newton’s Second Law in Rotational Form',
      minutes: 10,
      summary:
        'Net torque equals rotational inertia times angular acceleration. In pulley problems, write one equation for each block, one for the pulley, and a link between them.',
      body: String.raw`### The law

$$\sum \tau = I\alpha$$

More torque means more angular acceleration. More rotational inertia means less.

### Pulleys with mass
A pulley with mass needs a net torque to speed up. So the tensions on its two sides are **not equal**.

1. **Each block:** $\sum F = ma$
2. **The pulley:** $\sum \tau = I\alpha$, where each tension gives a torque $TR$
3. **The link:** $a = R\alpha$, because the string doesn't slip`
        + '\n\n' + steps({
          title: 'A 3.0 kg block hangs from a string wrapped around a 6.0 kg disk. Find the acceleration and the tension.',
          steps: [
            { title: 'The block (down is positive)', body: '$3.0(10) - T = 3.0a$' },
            { title: 'The disk', body: '$TR = \\frac{1}{2}(6.0)R^2\\alpha$' },
            { title: 'Use the link', body: 'Put in $\\alpha = a/R$. The radius cancels: $T = 3.0a$' },
            { title: 'Solve', body: '$30 - 3.0a = 3.0a$, so $a = 5.0$ m/s² and $T = 15$ N' },
          ],
          answer: 'a = 5.0 m/s² and T = 15 N. The tension isn’t 30 N, because the block is accelerating down.',
        }) + String.raw`

### A rod that falls from level
A uniform rod is hinged at one end and let go while level. Its weight acts at $L/2$:

$$\alpha = \frac{Mg(L/2)}{\tfrac{1}{3}ML^2} = \frac{3g}{2L}$$

The tip's acceleration is $L\alpha = \tfrac{3}{2}g$. The tip falls **faster** than a dropped ball! This is true only at the start. As the rod swings down, the weight's lever arm shrinks and $\alpha$ drops, so you can't use the constant-$\alpha$ equations.

### When torque depends on speed
A wheel slows with a drag torque $-b\omega$. Then

$$I\frac{d\omega}{dt} = -b\omega$$

Separate and integrate, as you did for drag in Unit 2:

$$\omega = \omega_0 e^{-bt/I}$$

### In the lab
To measure $I$, apply several torques and measure $\alpha$ each time. Plot **torque against** $\alpha$. The **slope** is $I$. If the line misses the origin, the **intercept** is the friction torque.

### Try it
Set the pulley's mass to 0 and compare the two tensions. Then raise it to 8 kg. Check that the net torque always equals $I\alpha$.`,
      blocks: [
        sim('pulley-lab', 'two'),
        sim('spin-lab'),
      ],
      precheck: ask('The same torque acts on two wheels. Wheel B has three times the rotational inertia of wheel A. How do their angular accelerations compare?',
        ['B’s is one third of A’s', 'α = τ/I.'],
        ['B’s is three times A’s', 'More inertia means less acceleration.'],
        ['They are equal', 'Only the torques are equal.'],
        ['B’s is one ninth of A’s', 'α depends on I to the first power.']),
      checkpoints: [
        ask('Two blocks hang from a string over a pulley that has mass. The right block is heavier. How do the tensions compare as it speeds up?',
          ['The right tension is larger', 'The pulley needs a net torque in the direction it turns.'],
          ['They are equal', 'That is true only for a pulley with no mass.'],
          ['The left tension is larger', 'That would turn the pulley the other way.'],
          ['Both equal the weights of the blocks', 'The blocks accelerate, so the tensions differ from the weights.']),
        ask('A student plots torque against angular acceleration and gets a line with slope 0.40 and intercept 0.15 (SI units). What do they mean?',
          ['I is 0.40 kg·m² and the friction torque is 0.15 N·m', 'τ = Iα + friction is a straight line.'],
          ['I is 0.15 kg·m² and the friction torque is 0.40 N·m', 'The slope is I.'],
          ['I is 2.5 kg·m² and there is no friction', 'You would invert the slope if α were on the vertical axis, and the intercept shows friction.'],
          ['The mass is 0.40 kg and the radius is 0.15 m', 'The graph can’t give these separately.']),
      ],
      revisit:
        'Net torque = I times α. For pulleys: one force equation per block, one torque equation, and a = Rα. Tensions differ when the pulley has mass. On a graph of torque against α, the slope is I. When torque changes with angle or speed, use calculus.',
    },
  ],
};

export default pack;
