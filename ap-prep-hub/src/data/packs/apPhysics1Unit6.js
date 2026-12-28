/**
 * AP Physics 1 Unit 6: Energy and Momentum of Rotating Systems — study pack.
 *
 * Written against the AP Physics 1: Algebra-Based CED (topics 6.1–6.6).
 * Boundary statements followed: the vector direction of angular momentum and
 * angular impulse isn't used, rolling friction isn't covered, and rolling
 * while slipping is explained in words only. g = 10 m/s² and every number was
 * recomputed.
 *
 * rolling-lab and the skater view of skater-lab are built from MicroSims in Dan
 * McCreary's Introduction to Physics (CC BY-NC-SA 4.0; see `credits`); the
 * turntable view, orbit-lab, slip-lab and flyby-lab are Apex's own. Import-free for
 * scripts/prerender.mjs.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-1/unit-6',
  subject: 'AP Physics 1: Algebra-Based',
  unit: 'Unit 6: Energy and Momentum of Rotating Systems',
  examWeight: '5–8% of the exam',
  intro:
    'Unit 5 turned forces into torques. This unit does the same for energy and momentum. You will explain why a skater spins faster with their arms in, ' +
    'why a solid ball beats a hoop down a ramp, and how satellites speed up and slow down without using any fuel.',
  license: 'CC BY-NC-SA 4.0',
  credits: [{
    title: 'Introduction to Physics', author: 'Dan McCreary', url: 'https://dmccreary.github.io/intro-to-physics-course/',
    license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    note: 'The ramp race and the skater simulation are built from its Rotational Inertia Race, Energy Distribution and Figure Skater MicroSims.',
  }],
  sections: [
    {
      id: '6.1', ced: '6.1.A', title: 'Rotational Kinetic Energy', minutes: 6,
      summary: 'A spinning object has kinetic energy even if it isn’t going anywhere. If it also moves, add the two kinds.',
      body: String.raw`### The formula
| Moving in a line | Rotating |
|---|---|
| $K = \frac{1}{2}mv^2$ | $K = \frac{1}{2}I\omega^2$ |

Rotational inertia takes the place of mass, and angular velocity takes the place of velocity. The unit is still the **joule**, and energy is still a **scalar**.

### Where the energy comes from
A spinning fan stays in one place, so its center of mass has no velocity. But every part of each blade is **moving**. Rotational kinetic energy is the total kinetic energy of all those parts.

### Moving and spinning
A thrown wrench does both:

$$K_{\text{tot}} = \tfrac{1}{2}mv_{\text{cm}}^2 + \tfrac{1}{2}I\omega^2$$

Here $v_{\text{cm}}$ is the speed of the center of mass, and $I$ is the rotational inertia **about the center of mass**.

### Comparing quickly
- Double $\omega$: the energy is **four** times as large.
- Double $I$: the energy is **twice** as large.
- Move all the mass twice as far from the axis, at the same $\omega$: $I$ is four times as large, and so is the energy.`
        + '\n\n' + steps({
          title: 'Two 1.0 kg balls on a light rod, each 0.50 m from the center, turn at 6.0 rad/s. Find K in two ways.',
          steps: [
            { title: 'Rotational inertia', body: '$I = 2(1.0)(0.50)^2 = 0.50$ kg·m²' },
            { title: 'Rotational kinetic energy', body: '$K = \\frac{1}{2}(0.50)(6.0)^2 = 9.0$ J' },
            { title: 'Now use the speed of each ball', body: '$v = r\\omega = (0.50)(6.0) = 3.0$ m/s' },
            { title: 'Add the two kinetic energies', body: '$K = 2 \\times \\frac{1}{2}(1.0)(3.0)^2 = 9.0$ J' },
          ],
          answer: '9.0 J both ways. It is the same energy, so don’t add the two results together.',
        }),
      blocks: [
        sort('Which kinetic energy does it have?', ['Only translational', 'Only rotational', 'Both'],
          ['A ceiling fan', 'Only rotational', 'Its center of mass stays in place.'],
          ['A block sliding across a floor', 'Only translational', 'It isn’t turning.'],
          ['A bowling ball rolling down a lane', 'Both', 'Its center moves, and it spins.'],
          ['A turning wheel on a bicycle that is held off the ground', 'Only rotational', 'The wheel’s center isn’t moving.'],
          ['A spinning football in flight', 'Both', 'It moves forward and spins.']),
      ],
      precheck: ask('A wheel spins in place. Its center of mass is at rest. Does it have kinetic energy?',
        ['Yes, because its parts are moving', 'Every part away from the axis has speed.'],
        ['No, because its center isn’t moving', 'Only its translational kinetic energy is zero.'],
        ['Only if a torque acts on it', 'A torque changes the energy. It isn’t needed to have some.'],
        ['Only if it is losing speed', 'It has kinetic energy whenever it turns.']),
      checkpoints: [
        ask('A flywheel’s angular speed goes from 10 rad/s to 30 rad/s. What happens to its kinetic energy?',
          ['It is 9 times as large', 'Energy depends on the square of the angular speed, and 3 squared is 9.'],
          ['It is 3 times as large', 'The angular speed is squared.'],
          ['It is 6 times as large', 'Square the factor instead of doubling it.'],
          ['It stays the same', 'The wheel turns faster, so it has more energy.']),
        ask('A 2.0 kg disk with I = 0.010 kg·m² slides and spins across ice at 3.0 m/s and 20 rad/s. What is its total kinetic energy?',
          ['11 J', '9.0 J from moving plus 2.0 J from spinning.'],
          ['9.0 J', 'That leaves out the spinning.'],
          ['2.0 J', 'That is only the spinning.'],
          ['7.0 J', 'Add the two energies. Don’t subtract.']),
      ],
      revisit: 'Rotational kinetic energy is one half times rotational inertia times angular speed squared. It is a scalar, in joules. An object that moves and spins has both kinds. A spinning object has energy even when its center of mass is at rest.',
    },
    {
      id: '6.2', ced: '6.2.A', title: 'Torque and Work', minutes: 6,
      summary: 'A torque does work when it turns something through an angle. The work is torque times angle, or the area under a torque–angle graph.',
      body: String.raw`### The formula

$$W = \tau\,\Delta\theta$$

The angle must be in **radians**. This is the twin of $W = Fd$.

- Torque in the direction of the turn: **positive** work. The object gains energy.
- Torque against the turn: **negative** work. The object loses energy. A brake does this.
- No turning: **no work**, no matter how large the torque is.

### Work and energy
The total work changes the kinetic energy, just as in Unit 3:

$$W_{\text{net}} = \Delta K = \tfrac{1}{2}I\omega^2 - \tfrac{1}{2}I\omega_0^2$$

### When the torque changes
On a graph of **torque against angle**, the work is the **area** under the line. Don't mix it up with a graph of torque against **time**. You will meet that in 6.3.`
        + '\n\n' + graph({
          title: 'Torque against angle: the area is the work', x: [0, 10], y: [0, 12], xLabel: 'angle (rad)', yLabel: 'torque (N·m)',
          curves: [{ expr: 'a - b*x', label: 'torque' }],
          params: { a: { min: 2, max: 10, value: 8, step: 1, label: 'torque at the start' }, b: { min: 0, max: 2, value: 1.6, step: 0.2, label: 'drop per radian' } },
        })
        + '\n\n' + steps({
          title: 'The torque on a resting wheel (I = 0.40 kg·m²) falls evenly from 8.0 N·m to 0 over 5.0 rad. Find ω.',
          steps: [
            { title: 'Find the work from the graph', body: 'The area is a triangle: $W = \\frac{1}{2}(5.0)(8.0) = 20$ J. The graph above starts with these values.' },
            { title: 'Use work and energy', body: 'The wheel starts at rest, so $20 = \\frac{1}{2}(0.40)\\omega^2$.' },
            { title: 'Solve', body: '$\\omega^2 = 100$, so $\\omega = 10$ rad/s' },
          ],
          answer: '10 rad/s. You can’t use the constant-acceleration equations here, because the torque changes.',
        }),
      blocks: [
        sort('Is the work done by the torque positive, negative or zero?', ['Positive', 'Negative', 'Zero'],
          ['A motor speeds up a drill.', 'Positive', 'The torque is in the direction of the turn.'],
          ['A brake slows a wheel.', 'Negative', 'The torque is against the turn.'],
          ['You push hard on a bolt, and it doesn’t move.', 'Zero', 'The angle is zero.'],
          ['Friction in the axle slows a fan.', 'Negative', 'It takes energy from the fan.'],
          ['A falling block pulls a string and turns a pulley.', 'Positive', 'The pulley gains energy.']),
      ],
      precheck: ask('You push on a stuck door with a large torque. How much work does your torque do?',
        ['None', 'The door doesn’t turn, so the angle is zero.'],
        ['A large amount, because the torque is large', 'Work also needs an angle.'],
        ['A negative amount', 'Zero angle gives zero work.'],
        ['It depends on how long you push', 'Time gives angular impulse, not work.']),
      checkpoints: [
        ask('A torque of 6.0 N·m turns a wheel through 2 full turns. How much work is done?',
          ['About 75 J', 'Two turns is about 12.6 rad, and 6.0 times 12.6 is about 75.'],
          ['12 J', 'Change the turns to radians first.'],
          ['About 38 J', 'That is one turn.'],
          ['3.0 J', 'Multiply by the angle. Don’t divide.']),
        ask('The same torque turns two resting wheels through the same angle. Wheel B has a larger rotational inertia. Compare their final kinetic energies.',
          ['They are equal', 'The same torque through the same angle does the same work. B turns more slowly.'],
          ['A has more, because it turns faster', 'A is faster, but B has more inertia. The energies are equal.'],
          ['B has more, because it has more inertia', 'B is slower. The work is the same.'],
          ['It can’t be known without the radius', 'The torque and the angle are enough.']),
      ],
      revisit: 'Work by a torque is torque times the angle in radians. It is the area under a graph of torque against angle. Net work equals the change in rotational kinetic energy. A torque against the turn does negative work, and with no turning there is no work.',
    },
    {
      id: '6.3', ced: '6.3.A–C', title: 'Angular Momentum and Angular Impulse', minutes: 9,
      summary: 'Angular momentum is Iω for a spinning object and mvr sin θ for one that passes a point. A torque acting for a time changes it.',
      body: String.raw`### Two formulas for angular momentum
| Object | Formula |
|---|---|
| **Rigid system** turning about an axis | $L = I\omega$ |
| **Small object** passing a point | $L = rmv\sin\theta$ |

The unit is kg·m²/s.

### Moving in a straight line still counts
A ball that flies past you in a straight line has angular momentum **about you**. In the formula, $\theta$ is the angle between $r$ and the velocity. The part $r\sin\theta$ is the **closest distance** between the line of motion and the point.

- It stays the same along a straight path at a steady speed.
- It is **zero** if the ball heads straight at the point.
- It depends on **which point** you choose, so always name it.

### Angular impulse
A torque that acts for a time gives an **angular impulse**:

$$\Delta L = \tau\,\Delta t$$

This is the twin of $\Delta p = F\,\Delta t$.

### Two graphs
| Graph | Slope | Area |
|---|---|---|
| **Torque and time** | – | change in $L$ |
| **$L$ and time** | net torque | – |

### Work or impulse?
Torque times **angle** is work. Torque times **time** is angular impulse. Look for the word in the question.

You only need plus and minus signs for the two ways of turning. The vector direction of angular momentum isn't on this exam.`
        + '\n\n' + steps({
          title: 'A 0.50 kg ball flies at a steady 4.0 m/s along a line that passes 3.0 m from point P. Find L about P.',
          steps: [
            { title: 'Find r sin θ', body: 'It is the closest distance between the line and P: 3.0 m. It is the same at every moment.' },
            { title: 'Multiply', body: '$L = (3.0)(0.50)(4.0) = 6.0$ kg·m²/s' },
          ],
          answer: '6.0 kg·m²/s, when the ball is near P and also when it is far away.',
        })
        + '\n\n' + steps({
          title: 'A wheel (I = 2.0 kg·m²) turns at 5.0 rad/s. A torque of 3.0 N·m speeds it up for 4.0 s. Find the new ω.',
          steps: [
            { title: 'Starting angular momentum', body: '$L_0 = (2.0)(5.0) = 10$ kg·m²/s' },
            { title: 'Angular impulse', body: '$\\tau\\,\\Delta t = (3.0)(4.0) = 12$ kg·m²/s' },
            { title: 'Final angular momentum', body: '$L = 10 + 12 = 22$ kg·m²/s' },
            { title: 'Find ω', body: '$\\omega = \\frac{22}{2.0} = 11$ rad/s' },
          ],
          answer: '11 rad/s. If the torque were against the turn, you would subtract: ω would be −1.0 rad/s, so the wheel would have reversed.',
        }),
      blocks: [
        sim('flyby-lab'),
        sort('Work or angular impulse?', ['Work', 'Angular impulse'],
          ['Torque multiplied by an angle', 'Work', 'It changes the kinetic energy.'],
          ['Torque multiplied by a time', 'Angular impulse', 'It changes the angular momentum.'],
          ['The area under a graph of torque against time', 'Angular impulse', 'The horizontal axis is time.'],
          ['The area under a graph of torque against angle', 'Work', 'The horizontal axis is angle.'],
          ['The change in angular momentum', 'Angular impulse', 'They are equal.'],
          ['The change in rotational kinetic energy', 'Work', 'Net work equals this change.']),
      ],
      precheck: ask('A ball rolls past you in a straight line. Does it have angular momentum about you?',
        ['Yes, if its path doesn’t pass through you', 'The closest distance isn’t zero.'],
        ['No, because it isn’t moving in a circle', 'Motion in a straight line can have angular momentum.'],
        ['No, unless a torque acts on it', 'A torque changes angular momentum. It isn’t needed to have some.'],
        ['Only at the moment when it is closest', 'It is the same along the whole path.']),
      checkpoints: [
        ask('What does the slope of a graph of angular momentum against time tell you?',
          ['The net torque', 'It is the change in angular momentum divided by the time.'],
          ['The work done', 'Work comes from a graph of torque against angle.'],
          ['The rotational inertia', 'That would come from angular momentum against angular velocity.'],
          ['The angular acceleration', 'You would have to divide the slope by the rotational inertia.']),
        ask('The same torque acts for the same time on two wheels at rest. Wheel B has twice the rotational inertia. Which statement is true?',
          ['They get the same angular momentum, but A gets more kinetic energy', 'The angular impulse is equal. A turns twice as fast, so it goes through a larger angle and more work is done on it.'],
          ['They get the same kinetic energy', 'That needs the same angle, not the same time.'],
          ['B gets more angular momentum', 'The angular impulse is the same.'],
          ['They get the same angular speed', 'B has more inertia, so it is slower.']),
      ],
      revisit: 'For a rigid system, angular momentum is rotational inertia times angular velocity. For a small object it is the closest distance times mass times speed. Torque times time is angular impulse, and it equals the change in angular momentum. Torque is the slope of a graph of angular momentum against time.',
    },
    {
      id: '6.4', ced: '6.4.A–B', title: 'Conservation of Angular Momentum', minutes: 9,
      summary: 'With no net outside torque, a system keeps its angular momentum. If its rotational inertia falls, it must turn faster.',
      body: String.raw`### The rule
If the **net external torque** on a system is **zero**, its total angular momentum is **constant**:

$$I_1\omega_1 = I_2\omega_2$$

### Changing shape
A skater pulls their arms in. Mass moves closer to the axis, so $I$ goes **down**. $L$ can't change, so $\omega$ goes **up**.

What about the kinetic energy? It goes **up**. The skater's muscles do **work** to pull the arms in.

### Sticking together
A ring drops onto a spinning turntable. The two objects push on each other with **equal and opposite** torques. The turntable loses angular momentum, and the ring gains the same amount. The total stays the same. Kinetic energy goes **down**, because friction makes thermal energy.

| | $L$ | $K$ |
|---|---|---|
| **Arms pulled in** | same | up |
| **Ring lands** | same | down |

### Choose the system first
Angular momentum is conserved in every interaction. But the angular momentum of **your system** is constant only if no outside torque acts on it. The turntable **alone** doesn't keep its angular momentum. The turntable **and** the ring do.

### How to write it
"Angular momentum is conserved" isn't a complete answer. Say **why**: *There is no net external torque on the skater, so $L$ is constant. Moving the arms in reduces $I$. Since $L = I\omega$, $\omega$ must increase.*`
        + '\n\n' + steps({
          title: 'A merry-go-round (I = 200 kg·m²) turns freely at 1.5 rad/s. A 25 kg child steps on, 2.0 m from the center. Find ω.',
          steps: [
            { title: 'Choose the system', body: 'Take the merry-go-round and the child. The child steps straight on, so they add no angular momentum.' },
            { title: 'Angular momentum before', body: '$L = (200)(1.5) = 300$ kg·m²/s' },
            { title: 'Rotational inertia after', body: '$I = 200 + (25)(2.0)^2 = 300$ kg·m²' },
            { title: 'Solve', body: '$\\omega = \\frac{300}{300} = 1.0$ rad/s' },
            { title: 'Compare the kinetic energy', body: 'Before: $\\frac{1}{2}(200)(1.5)^2 = 225$ J. After: $\\frac{1}{2}(300)(1.0)^2 = 150$ J.' },
          ],
          answer: '1.0 rad/s. The other 75 J became thermal energy as the child’s feet slipped and caught.',
        }),
      blocks: [
        sim('skater-lab', 'arms'),
        sort('Is the angular momentum of the system constant?', ['Constant', 'Changes'],
          ['A skater on smooth ice pulls their arms in.', 'Constant', 'There is no net external torque.'],
          ['A fan slows down after you switch it off. System: the fan blades', 'Changes', 'Friction in the axle and the air exert a torque.'],
          ['A ring lands on a turntable. System: the turntable alone', 'Changes', 'The ring exerts a torque on it from outside.'],
          ['A ring lands on a turntable. System: both together', 'Constant', 'Their torques are inside the system and cancel.'],
          ['A child walks toward the center of a free merry-go-round. System: both', 'Constant', 'It turns faster, because the inertia goes down.']),
      ],
      precheck: ask('A skater pulls their arms in and spins faster. What happens to their angular momentum?',
        ['It stays the same', 'There is no net external torque.'],
        ['It increases, because they spin faster', 'The rotational inertia goes down by the same factor.'],
        ['It decreases, because their arms are closer', 'The angular speed makes up for it.'],
        ['It becomes zero', 'They are still spinning.']),
      checkpoints: [
        ask('A skater’s rotational inertia falls to half. What happens to the angular speed and the kinetic energy?',
          ['Both double', 'Angular momentum is constant, so the speed doubles. Kinetic energy is half of angular momentum times angular speed, so it doubles too.'],
          ['The speed doubles, and the energy stays the same', 'The skater does work, so the energy goes up.'],
          ['The speed doubles, and the energy is four times as large', 'The speed squared is four times as large, but the inertia is half.'],
          ['Both stay the same', 'Lower inertia needs more speed.']),
        ask('A lump of clay hits the edge of a door and sticks. The door swings open on free hinges. What is conserved about the hinges in the collision?',
          ['The angular momentum of the clay and the door', 'The hinge force acts at the axis, so it has no torque about it.'],
          ['The linear momentum of the clay and the door', 'The hinges push on the door from outside.'],
          ['The kinetic energy of the clay and the door', 'They stick together, so kinetic energy is lost.'],
          ['The angular momentum of the clay alone', 'The door exerts a torque on it.']),
      ],
      revisit: 'With zero net external torque, angular momentum is constant. Lower inertia means a higher angular speed. Pulling mass in raises the kinetic energy, because work is done. When objects stick together, kinetic energy falls. Choose the system so that the torques are internal.',
    },
    {
      id: '6.5', ced: '6.5.A–C', title: 'Rolling', minutes: 10,
      summary: 'Rolling without slipping ties the speed to the spin. Part of the energy goes into spinning, so round objects are slower down a ramp than a sliding block.',
      body: String.raw`### Rolling without slipping
The distance along the ground matches the distance along the rim:

$$\Delta x_{\text{cm}} = r\,\Delta\theta \qquad v_{\text{cm}} = r\omega$$

The same is true for acceleration: $a_{\text{cm}} = r\alpha$.

The point that touches the ground is **at rest** for a moment. So the friction is **static**. It **does no work**, and no mechanical energy is lost.

### Energy down a ramp

$$mgh = \tfrac{1}{2}mv^2 + \tfrac{1}{2}I\omega^2$$

The energy is shared. A bigger **share** for spinning leaves less for moving forward.

| Object | $I$ | Share spent on spinning |
|---|---|---|
| Hoop | $mr^2$ | 1/2 |
| Solid disk | $\frac{1}{2}mr^2$ | 1/3 |
| Solid ball | $\frac{2}{5}mr^2$ | 2/7 |
| Sliding block | – | 0 |

The mass and the radius **cancel**. Only the **shape** matters. The formulas for $I$ are given on the exam.

### What friction does
On a ramp, static friction points **up** the slope. It provides the torque that makes the object turn. Without friction, a ball slides down and doesn't start to spin.

### Rolling and slipping
If an object slips, $v_{\text{cm}} = r\omega$ is **not** true. The friction is **kinetic**, and it **turns mechanical energy into thermal energy**.

Think of a bowling ball that is thrown without any spin. Kinetic friction points **backward**. It slows the center down, and its torque speeds the spin up. This ends when $v_{\text{cm}} = r\omega$. Then the ball rolls. The exam asks you to explain this in words. There is no calculation.`
        + '\n\n' + steps({
          title: 'A solid disk rolls from rest without slipping down a ramp that is 1.2 m high. Find its speed at the bottom.',
          steps: [
            { title: 'Write the energy', body: '$mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$, with $I = \\frac{1}{2}mr^2$' },
            { title: 'Use the rolling condition', body: '$\\omega = \\frac{v}{r}$, so the last part is $\\frac{1}{2} \\cdot \\frac{1}{2}mr^2 \\cdot \\frac{v^2}{r^2} = \\frac{1}{4}mv^2$. The radius cancels.' },
            { title: 'Add', body: '$mgh = \\frac{3}{4}mv^2$, so $v^2 = \\frac{4}{3}gh$. The mass cancels.' },
            { title: 'Put in the numbers', body: '$v^2 = \\frac{4}{3}(10)(1.2) = 16$, so $v = 4.0$ m/s' },
          ],
          answer: '4.0 m/s. A block without friction would reach $\\sqrt{2gh} \\approx 4.9$ m/s.',
        }),
      blocks: [
        sim('rolling-lab'),
        sim('slip-lab', 'slide'),
        order('A wheel goes down three ramps with equal heights', 'rank its translational kinetic energy at the bottom, from most to least', 'The ramp has no friction', 'The ramp has some friction, but the wheel slips', 'The ramp is rough, and the wheel doesn’t slip'),
        sort('Rolling without slipping, or slipping?', ['Without slipping', 'Slipping'],
          ['The speed of the center equals r times ω.', 'Without slipping', 'This is the rolling condition.'],
          ['Friction turns mechanical energy into thermal energy.', 'Slipping', 'The friction is kinetic.'],
          ['The point that touches the ground is at rest for a moment.', 'Without slipping', 'So the friction is static.'],
          ['Car wheels spin on ice, and the car hardly moves.', 'Slipping', 'r times ω is larger than the speed of the car.']),
      ],
      precheck: ask('A solid ball and a hoop with the same mass and radius roll down the same ramp from rest. Which one gets to the bottom first?',
        ['The solid ball', 'Less of its energy goes into spinning.'],
        ['The hoop', 'Its mass is far from the center, so it is harder to spin.'],
        ['They tie, because they have the same mass', 'The shape matters, not the mass.'],
        ['They tie, because they start with the same energy', 'They share out that energy differently.']),
      checkpoints: [
        ask('A disk rolls without slipping down a rough ramp and then goes up a ramp with no friction. How high does it rise?',
          ['Lower than where it started', 'With no friction, nothing stops the spin. The rotational energy stays with the disk.'],
          ['Exactly as high as it started', 'It is still spinning at its highest point, so some energy isn’t potential.'],
          ['Higher than where it started', 'That would need extra energy.'],
          ['It doesn’t rise at all', 'It still has translational kinetic energy.']),
        ask('A bowling ball leaves the hand sliding, with no spin. What happens while it slips?',
          ['Its center slows down, and its spin speeds up', 'Kinetic friction points backward and also exerts a torque.'],
          ['Its center speeds up, and its spin speeds up', 'Friction points against the motion of the center.'],
          ['Nothing changes until it stops slipping', 'Friction changes both motions.'],
          ['Its mechanical energy stays constant', 'Kinetic friction takes some of it.']),
      ],
      revisit: 'Rolling without slipping: the speed of the center equals radius times angular speed. Friction is static and takes no energy. Down a ramp, objects with a smaller share of spinning energy win, whatever their mass or radius. When slipping, friction is kinetic and mechanical energy is lost.',
    },
    {
      id: '6.6', ced: '6.6.A', title: 'Motion of Orbiting Satellites', minutes: 10,
      summary: 'A satellite keeps its total energy and its angular momentum. In an ellipse it moves fastest when it is closest.',
      body: String.raw`### Gravitational potential energy
Near the ground you can use $mgh$. For orbits, use this:

$$U_g = -\frac{Gm_1m_2}{r}$$

Here $r$ is measured between the **centers**. The zero is at an **infinite** distance, so the energy is **negative** everywhere closer. When the satellite moves away, $U_g$ goes **up** toward zero.

### What stays constant?
| | Circle | Ellipse |
|---|---|---|
| **Total energy** | constant | constant |
| **Angular momentum** | constant | constant |
| **Potential energy** | constant | changes |
| **Kinetic energy, speed** | constant | changes |

- **Energy** is constant because gravity is the only force.
- **Angular momentum** is constant because gravity pulls straight toward the central object. A force along $r$ has **no torque** about it.

### Closest and farthest
At these two points, the velocity is at a right angle to $r$, so $L = mvr$. Set the two equal:

$$v_1 r_1 = v_2 r_2$$

This works **only** at these two points. Everywhere else you need $\sin\theta$.

### Escape
**Escape speed** is the speed that makes the **total energy zero**. Such a satellite slows down forever and never comes back:

$$v_{\text{esc}} = \sqrt{\frac{2GM}{r}}$$

The satellite's own mass cancels.

In all of this, the central object is so much heavier that we treat it as staying still.`
        + '\n\n' + steps({
          title: 'Derive the escape speed from the surface of Earth. Use GM = 4.0 × 10¹⁴ m³/s² and r = 6.4 × 10⁶ m.',
          steps: [
            { title: 'Say what escape means', body: 'Far away, both the potential and the kinetic energy reach zero. So the total energy is zero.' },
            { title: 'Write the energy at launch', body: '$\\frac{1}{2}mv^2 - \\frac{GMm}{r} = 0$' },
            { title: 'Solve for v', body: 'The mass $m$ cancels: $v = \\sqrt{\\frac{2GM}{r}}$' },
            { title: 'Put in the numbers', body: '$v = \\sqrt{\\frac{2(4.0 \\times 10^{14})}{6.4 \\times 10^6}} \\approx 1.1 \\times 10^4$ m/s' },
          ],
          answer: 'About 11,000 m/s, for a pebble or a rocket, if air is ignored.',
        })
        + '\n\n' + steps({
          title: 'A satellite is closest at 1.0 × 10⁷ m, moving at 8,000 m/s. Its farthest distance is 4.0 × 10⁷ m. Find its speed there.',
          steps: [
            { title: 'Why angular momentum?', body: 'Gravity has no torque about the center of Earth, so $L$ is constant.' },
            { title: 'Set the two points equal', body: '$v_1r_1 = v_2r_2$' },
            { title: 'Solve', body: 'The distance is 4 times as large, so the speed is $\\frac{1}{4}$ as large: $v_2 = 2{,}000$ m/s' },
          ],
          answer: '2,000 m/s. Set the launch speed to 8.00 km/s in the simulation to check it.',
        }),
      blocks: [
        sim('orbit-lab'),
        sort('For a satellite in an ellipse, what happens as it moves away from Earth?', ['Increases', 'Decreases', 'Stays the same'],
          ['Speed', 'Decreases', 'It is climbing, so it slows down.'],
          ['Potential energy', 'Increases', 'It gets less negative.'],
          ['Total energy', 'Stays the same', 'Only gravity acts.'],
          ['Angular momentum', 'Stays the same', 'Gravity has no torque about Earth.'],
          ['Force of gravity', 'Decreases', 'It gets weaker with distance.']),
      ],
      precheck: ask('Where in its elliptical orbit does a satellite move fastest?',
        ['At its closest point', 'Its potential energy is lowest there, so its kinetic energy is highest.'],
        ['At its farthest point', 'It is slowest there.'],
        ['It has the same speed everywhere', 'That is true only in a circle.'],
        ['Halfway between the two points', 'The speed keeps rising until the closest point.']),
      checkpoints: [
        ask('Why is the angular momentum of a satellite constant?',
          ['Gravity points toward the central object, so it has no torque about it', 'The force is along the line of r.'],
          ['There is no force on the satellite', 'Gravity acts on it all the time.'],
          ['Its speed is constant', 'In an ellipse, the speed changes.'],
          ['Its distance is constant', 'In an ellipse, the distance changes too.']),
        ask('The total energy of a satellite and a planet is negative. What does this mean?',
          ['The satellite can’t escape', 'It doesn’t have enough kinetic energy to reach an infinite distance.'],
          ['The satellite is slowing down', 'The total energy doesn’t tell you that.'],
          ['The kinetic energy is negative', 'Kinetic energy is never negative.'],
          ['The satellite must fall and hit the planet', 'It can stay in orbit.']),
      ],
      revisit: 'Gravitational potential energy is negative and is zero at an infinite distance. In every orbit, total energy and angular momentum are constant. In an ellipse, the satellite is fastest at the closest point. Escape speed makes the total energy zero, and the satellite’s mass doesn’t matter.',
    },
  ],
};

export default pack;
