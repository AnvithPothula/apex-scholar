/**
 * AP Physics C: Mechanics Unit 7: Oscillations — study pack.
 *
 * Written against the AP Physics C: Mechanics CED (topics 7.1–7.5). Boundary
 * statement followed: students must know the solution of the SHM equation and
 * recognize the equation, not prove the solution. Damping isn't in the CED, so
 * it only appears as a setting in the resonance simulation. g = 10 m/s², and
 * every number was recomputed. The labs in 7.2 and 7.5 practise the
 * straight-line graph of the exam's experimental question.
 *
 * Simulations: spring-lab, pendulum-lab and resonance-lab are built from
 * MicroSims in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0; see
 * `credits`). The real swing at large angles and the pivot graph are Apex's.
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
  slug: 'ap-physics-c-mechanics/unit-7',
  subject: 'AP Physics C: Mechanics',
  unit: 'Unit 7: Oscillations',
  examWeight: '10–15% of the exam',
  intro:
    'Springs, pendulums and twisting wires all follow one equation. Learn to find it from Newton’s second law, and you can read the period straight off it. ' +
    'You will also use energy to find speeds, and work out how a rod or a hoop swings from a nail.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The spring, pendulum and resonance simulations are built from its SHM graphs, SHM energy, pendulum comparison, driven oscillator and resonance MicroSims.',
    },
  ],
  sections: [
    {
      id: '7.1',
      ced: '7.1.A',
      title: 'What Simple Harmonic Motion Is',
      minutes: 7,
      summary: 'Motion is simple harmonic when the net force pulls back toward equilibrium and is proportional to the displacement. Not every motion that repeats is simple harmonic.',
      body: String.raw`### Two conditions
**Periodic motion** repeats itself. **Simple harmonic motion** (SHM) is a special kind of periodic motion. The net force has to meet two conditions:

- It is a **restoring force**: it points opposite to the displacement from equilibrium.
- Its size is **proportional** to that displacement.

For a block on a spring, both are in one equation:

$$ma_x = -k\,\Delta x$$

The **equilibrium position** is where the net force is zero. Measure $\Delta x$ from there.

### How to spot it
Find the net force at a displacement $x$. If you can write it as

$$F_{\text{net}} = -(\text{positive constant})\,x$$

the motion is SHM. On a graph of net force against position, that is a **straight line** through zero with a **negative slope**.

### A block that hangs from a spring
Gravity stretches the spring by $\Delta y_0$ before the block comes to rest, so $k\,\Delta y_0 = mg$. Now pull the block down by another $y$:

$$F_{\text{net}} = mg - k(\Delta y_0 + y) = -ky$$

The weight cancels. The block oscillates about the place where it **hung at rest**, not about the end of the relaxed spring.`
        + '\n\n' + steps({
          title: 'A 0.50 kg block stretches a spring by 0.10 m. You pull it 0.040 m lower and let go. Find a at release.',
          steps: [
            { title: 'Spring constant', body: 'At rest, $k(0.10) = (0.50)(10)$, so $k = 50$ N/m.' },
            { title: 'Net force at release', body: 'Measure from equilibrium: $F = -ky = -(50)(0.040) = -2.0$ N. That is 2.0 N up.' },
            { title: 'Acceleration', body: '$a = \\frac{2.0}{0.50} = 4.0$ m/s², up' },
            { title: 'Check with the whole stretch', body: 'The spring pulls up with $(50)(0.14) = 7.0$ N, and the weight is 5.0 N. The difference is 2.0 N.' },
          ],
          answer: '4.0 m/s² up. Use the distance from equilibrium and leave out the weight, or use the whole stretch and include the weight. Don’t mix the two.',
        })
        + '\n\n' + steps({
          title: 'A ball falls into a tunnel through the center of a uniform planet (mass M, radius R). Is the motion SHM?',
          steps: [
            { title: 'What pulls at a distance r from the center?', body: 'Only the mass inside $r$ counts: $M_{in} = M\\frac{r^3}{R^3}$' },
            { title: 'Force', body: '$F = -\\frac{GM_{in}m}{r^2} = -\\frac{GMm}{R^3}\\,r$' },
            { title: 'Compare', body: 'Everything in front of $r$ is constant, and the force points to the center.' },
          ],
          answer: 'Yes. The “spring constant” is GMm/R³. You will find the period in 7.2.',
        }),
      blocks: [
        sort('Is the motion simple harmonic?', ['Simple harmonic', 'Not simple harmonic'],
          ['A block on an ideal spring slides on ice.', 'Simple harmonic', 'The net force is −kx.'],
          ['A rubber ball bounces on a hard floor.', 'Not simple harmonic', 'Between bounces the net force is the weight, which doesn’t change with height.'],
          ['The net force on an object is F = −6x.', 'Simple harmonic', 'It is proportional to x and points back.'],
          ['The net force on an object is F = −6x².', 'Not simple harmonic', 'It isn’t proportional to x. For negative x it doesn’t even point back.'],
          ['A pendulum swings through 3° to each side.', 'Simple harmonic', 'At such small angles sin θ is almost equal to θ.'],
          ['A pendulum swings through 80° to each side.', 'Not simple harmonic', 'sin θ is much smaller than θ there. The motion still repeats.'],
          ['A car drives laps around a circular track at a steady speed.', 'Not simple harmonic', 'It repeats, but the net force always has the same size.']),
      ],
      precheck: ask('Which net force gives simple harmonic motion about x = 0?',
        ['F = −4x', 'It grows in proportion to x and points back toward 0.'],
        ['F = 4x', 'This force pushes the object farther away.'],
        ['F = −4', 'Its size never changes, so it isn’t proportional to x.'],
        ['F = −4x²', 'It isn’t proportional to x, and for negative x it points away from 0.']),
      checkpoints: [
        ask('A block hangs at rest on a spring. You pull it 3 cm down and let go. About which point does it oscillate?',
          ['The point where it hung at rest', 'The net force is zero there.'],
          ['The end of the spring when nothing hangs on it', 'The weight still pulls down there, so the net force isn’t zero.'],
          ['The point where you let go', 'That is the lowest point of the motion.'],
          ['The point 3 cm above the end of the relaxed spring', 'The 3 cm only sets the amplitude.']),
        ask('A 2.0 kg block on a spring with k = 50 N/m is at x = +0.20 m. What is its acceleration?',
          ['−5.0 m/s²', 'F = −(50)(0.20) = −10 N, and −10/2.0 = −5.0.'],
          ['+5.0 m/s²', 'The size is right, but the force points back toward 0.'],
          ['−10 m/s²', 'That is the force in newtons. Divide it by the mass.'],
          ['−25 m/s²', 'That is −k/m. Multiply it by x.']),
      ],
      revisit: 'SHM needs a net force that points back to equilibrium and is proportional to the displacement: F = −(constant)x. Measure x from the point where the net force is zero. For a hanging block, that is where it hangs at rest, and the weight drops out.',
    },
    {
      id: '7.2',
      ced: '7.2.A',
      title: 'Frequency and Period',
      minutes: 9,
      summary: 'Write the acceleration as −ω²x and read off ω. The period of a spring depends on mass and spring constant, and the period of a simple pendulum on length and g. The amplitude doesn’t matter.',
      body: String.raw`### From ω to the period
The angular frequency $\omega$ is in rad/s, the frequency $f$ is in hertz (cycles per second), and the period $T$ is in seconds:

$$T = \frac{2\pi}{\omega} = \frac{1}{f}$$

### One method for every oscillator
1. Find the net force and divide by the mass.
2. Write the result as $a = -(\text{something})\,x$.
3. That something is $\omega^2$.

For a spring, $a = -\tfrac{k}{m}x$. So $\omega = \sqrt{k/m}$, and

$$T_s = 2\pi\sqrt{\frac{m}{k}}$$

For a simple pendulum at a **small angle**,

$$T_p = 2\pi\sqrt{\frac{\ell}{g}}$$

### What changes the period?
| Change | Spring | Pendulum |
|---|---|---|
| 4 times the mass | doubles | same |
| larger amplitude | same | same, if the angle stays small |
| weaker gravity | same | longer |

A larger amplitude means a longer path, but also a larger force. The two effects cancel exactly in SHM.

Two more facts about springs:
- A spring has the same period whether it lies flat or hangs.
- Half of a spring is **twice as stiff** as the whole spring.

### Try it
The pendulum below starts at 40°. Play it and compare it with the faint one, which follows the formula. Then let it go at 10°. How big is the error now?`
        + '\n\n' + steps({
          title: 'A 0.40 kg block on a spring has a period of 0.80 s. Find k, then the period with 1.6 kg.',
          steps: [
            { title: 'Solve for k', body: '$T^2 = \\frac{4\\pi^2 m}{k}$, so $k = \\frac{4\\pi^2(0.40)}{(0.80)^2} = 25$ N/m' },
            { title: 'Four times the mass', body: '$T$ grows with $\\sqrt{m}$, and $\\sqrt{4} = 2$. So $T = 1.6$ s.' },
          ],
          answer: '25 N/m and 1.6 s. For the second part you don’t need k at all.',
        })
        + '\n\n' + steps({
          title: 'How long does the ball in the planet tunnel take for one round trip? Use R = 6.4 × 10⁶ m and g = 10 m/s².',
          steps: [
            { title: 'Write a = −ω²r', body: '$a = -\\frac{GM}{R^3}r$, so $\\omega^2 = \\frac{GM}{R^3}$' },
            { title: 'Use g at the surface', body: '$g = \\frac{GM}{R^2}$, so $\\omega^2 = \\frac{g}{R}$' },
            { title: 'Period', body: '$T = 2\\pi\\sqrt{\\frac{R}{g}} = 2\\pi\\sqrt{6.4 \\times 10^5} = 2\\pi(800) = 5.0 \\times 10^3$ s' },
          ],
          answer: 'About 84 minutes.',
        })
        + '\n\n' + steps({
          title: 'Lab: you time a spring with different masses. How do you get k from a straight line?',
          steps: [
            { title: 'Rearrange', body: '$T^2 = \\frac{4\\pi^2}{k}\\,m$' },
            { title: 'Plot', body: 'Put $m$ on the horizontal axis and $T^2$ on the vertical axis. The slope is $\\frac{4\\pi^2}{k}$.' },
            { title: 'Example', body: 'With a slope of 0.79 s²/kg, $k = \\frac{4\\pi^2}{0.79} = 50$ N/m.' },
            { title: 'Make the times better', body: 'Time 10 or more cycles and divide. Your reaction time is then spread over all of them.' },
          ],
          answer: 'k = 4π²/slope. If the line crosses the T² axis a little above zero, the mass of the spring itself is the likely reason.',
        }),
      blocks: [
        sim('pendulum-lab', 'angle'),
        sort('What happens to the period?', ['Longer', 'Stays the same', 'Shorter'],
          ['Hang a heavier block on the spring.', 'Longer', 'T grows with √m.'],
          ['Hang a heavier ball on the string.', 'Stays the same', 'The mass of a simple pendulum cancels.'],
          ['Use a stiffer spring.', 'Shorter', 'k is in the denominator.'],
          ['Let the block on the spring go from twice as far.', 'Stays the same', 'The amplitude doesn’t matter in SHM.'],
          ['Take a pendulum to the Moon.', 'Longer', 'g is smaller there.'],
          ['Take a block on a spring to the Moon.', 'Stays the same', 'g isn’t in the formula. Only the equilibrium position moves.'],
          ['Cut the spring in half and use one half.', 'Shorter', 'Half a spring is twice as stiff.']),
      ],
      precheck: ask('An object takes 0.25 s for one full oscillation. What is its frequency?',
        ['4.0 Hz', 'f = 1/T = 1/0.25.'],
        ['0.25 Hz', 'That is the period. Take one divided by it.'],
        ['25 Hz', 'That is 2π/T, the angular frequency in rad/s.'],
        ['1.6 Hz', 'That is 2π times T.']),
      checkpoints: [
        ask('A block on a spring has period T. You add enough mass to make the total 4 times as large. What is the new period?',
          ['2T', 'T grows with the square root of the mass.'],
          ['4T', 'The mass is inside a square root.'],
          ['T/2', 'More mass makes the oscillation slower.'],
          ['T', 'The mass cancels for a pendulum, not for a spring.']),
        ask('The acceleration of an object is a = −36x (in SI units). What is its period?',
          ['1.0 s', 'ω² = 36, so ω = 6 rad/s and T = 2π/6.'],
          ['0.17 s', 'That is 2π/36. Take the square root first.'],
          ['6.0 s', 'That is the size of ω in rad/s.'],
          ['38 s', 'That is 2π times ω. Divide by ω.']),
      ],
      revisit: 'Get a = −(something)x from Newton’s second law. The something is ω², and T = 2π/ω = 1/f. A spring has T = 2π√(m/k), a simple pendulum at small angles T = 2π√(ℓ/g). Amplitude doesn’t matter, and neither does the mass of a simple pendulum.',
    },
    {
      id: '7.3a',
      ced: '7.3.A.1–7.3.A.3',
      title: 'Position, Velocity and Acceleration as Functions',
      minutes: 9,
      summary: 'Position in SHM is a cosine. Differentiate it once for the velocity and twice for the acceleration. The start of the motion fixes the amplitude and the phase.',
      body: String.raw`### The equation of motion
Newton's second law gives a **second-order differential equation**:

$$\frac{d^2x}{dt^2} = -\omega^2 x$$

Learn to **recognize** it. If you reach this form, you may state that the motion is SHM and write down the solution. The exam doesn't ask you to prove it.

$$x = A\cos(\omega t + \phi)$$

- $A$ is the **amplitude**, the largest displacement.
- $\omega = 2\pi f$ is the angular frequency.
- $\phi$ is the **phase constant**. It says where in the cycle the motion is at $t = 0$.

### Differentiate

$$v = \frac{dx}{dt} = -A\omega\sin(\omega t + \phi)$$

$$a = \frac{dv}{dt} = -A\omega^2\cos(\omega t + \phi)$$

The last line is just $a = -\omega^2 x$. Sine and cosine never go above 1, so

$$v_{\max} = A\omega$$

$$a_{\max} = A\omega^2$$

### Which form do I use?
- Let go from rest at $x = +A$: $x = A\cos(\omega t)$
- Passes $x = 0$ in the positive direction at $t = 0$: $x = A\sin(\omega t)$
- Anything else: find $A$ and $\phi$ from $x_0 = A\cos\phi$ and $v_0 = -A\omega\sin\phi$

Set your calculator to **radians**.

### Try it
Leave the phase at 0 first. Then set it to −1.57 (that is $-\tfrac{\pi}{2}$). The cosine turns into a sine that starts at zero and goes up.`
        + '\n\n' + graph({
          title: 'Position and velocity in SHM', x: [0, 8], y: [-6, 6], xLabel: 't (s)', yLabel: 'm, m/s',
          curves: [{ expr: 'a*cos(w*x + p)', label: 'position' }, { expr: '-a*w*sin(w*x + p)', label: 'velocity' }],
          params: { a: { min: 0.5, max: 3, value: 2, step: 0.5, label: 'amplitude A (m)' }, w: { min: 0.5, max: 2, value: 1, step: 0.25, label: 'ω (rad/s)' }, p: { min: -3.14, max: 3.14, value: 0, step: 0.01, label: 'phase constant φ (rad)' } },
        })
        + '\n\n' + steps({
          title: 'An object moves with x = 0.15 cos(4.0t), in SI units. Find T, the largest v and a, and v at t = 0.20 s.',
          steps: [
            { title: 'Read off the constants', body: '$A = 0.15$ m and $\\omega = 4.0$ rad/s' },
            { title: 'Period', body: '$T = \\frac{2\\pi}{4.0} = 1.6$ s' },
            { title: 'Largest values', body: '$v_{max} = (0.15)(4.0) = 0.60$ m/s and $a_{max} = (0.15)(4.0)^2 = 2.4$ m/s²' },
            { title: 'Velocity at 0.20 s', body: '$v = -0.60\\sin(0.80) = -0.43$ m/s' },
          ],
          answer: 'The minus sign says the object moves toward −x. The 0.80 is in radians.',
        })
        + '\n\n' + steps({
          title: 'A 0.50 kg block on a spring (k = 8.0 N/m) is at x = 0.060 m with v = −0.32 m/s at t = 0. Find x(t).',
          steps: [
            { title: 'Angular frequency', body: '$\\omega = \\sqrt{\\frac{8.0}{0.50}} = 4.0$ rad/s' },
            { title: 'Two equations', body: '$A\\cos\\phi = 0.060$ and $A\\sin\\phi = -\\frac{v_0}{\\omega} = 0.080$' },
            { title: 'Amplitude', body: 'Square and add: $A = \\sqrt{0.060^2 + 0.080^2} = 0.10$ m' },
            { title: 'Phase', body: '$\\tan\\phi = \\frac{0.080}{0.060}$, so $\\phi = 0.93$ rad. Sine and cosine are both positive, so this is the right quadrant.' },
          ],
          answer: 'x = 0.10 cos(4.0t + 0.93), in SI units.',
        }),
      precheck: ask('An object moves with x = 0.20 cos(5.0t), in SI units. What is its largest speed?',
        ['1.0 m/s', 'Aω = (0.20)(5.0).'],
        ['5.0 m/s', 'That is the largest acceleration, Aω², in m/s².'],
        ['0.20 m/s', 'That is the amplitude in meters.'],
        ['0.040 m/s', 'Multiply A by ω instead of dividing.']),
      checkpoints: [
        ask('Which equation tells you that a quantity y oscillates with angular frequency 3 rad/s?',
          ['d²y/dt² = −9y', 'It has the form −ω²y with ω² = 9.'],
          ['d²y/dt² = −3y', 'Here ω² = 3, so ω is √3 rad/s.'],
          ['d²y/dt² = 9y', 'Without the minus sign, y runs away from zero.'],
          ['dy/dt = −9y', 'A first derivative like this gives exponential decay.']),
        ask('A block is let go from rest at x = +A. How long does it take to reach x = +A/2 for the first time?',
          ['T/6', 'cos(ωt) = 1/2 gives ωt = π/3, and that is one sixth of 2π.'],
          ['T/8', 'It takes T/4 to get to x = 0, but it is slow near the end, so it is not halfway in time.'],
          ['T/12', 'That is the time from A/2 to 0, where the block is faster.'],
          ['T/4', 'That is the time to x = 0.']),
      ],
      revisit: 'd²x/dt² = −ω²x has the solution x = A cos(ωt + φ). Then v = −Aω sin(ωt + φ) and a = −ω²x, so vmax = Aω and amax = Aω². Let go from rest means cosine. Starting at x = 0 and moving in the + direction means sine. Work in radians.',
    },
    {
      id: '7.3b',
      ced: '7.3.A.1.i–ii, 7.3.A.5–6',
      title: 'Reading the Graphs',
      minutes: 7,
      summary: 'Velocity is the slope of the position graph, and acceleration is the slope of the velocity graph. The acceleration graph is the position graph turned upside down.',
      body: String.raw`### Three places to know
| Position | Speed | Acceleration |
|---|---|---|
| $x = +A$ | 0 | largest, toward $-x$ |
| $x = 0$ | largest | 0 |
| $x = -A$ | 0 | largest, toward $+x$ |

At the ends the block stops, but it isn't in equilibrium. The net force is at its **largest** there.

### Three graphs against time
- The **slope** of $x$ is $v$. Where $x$ peaks, $v$ crosses zero.
- The **slope** of $v$ is $a$. Where $v$ peaks, $a$ crosses zero.
- $a$ always has the opposite sign to $x$, because $a = -\omega^2x$.

One full cycle is one period on all three graphs. In one period the block covers a distance of $4A$, and its displacement is zero.

### Acceleration against position
This graph is a straight line with slope $-\omega^2$. It is a quick way to get the period from data.

### Try it
Pause the block at $x = 0$ and at both ends, and read all three graphs. Then change the **amplitude**. The dashed line that marks the period doesn't move.`
        + '\n\n' + steps({
          title: 'A position graph peaks at 0.080 m, and its peaks are 2.0 s apart. Find the largest v and a.',
          steps: [
            { title: 'Read the graph', body: '$A = 0.080$ m and $T = 2.0$ s' },
            { title: 'Angular frequency', body: '$\\omega = \\frac{2\\pi}{2.0} = 3.14$ rad/s' },
            { title: 'Largest speed', body: '$v_{max} = A\\omega = 0.25$ m/s' },
            { title: 'Largest acceleration', body: '$a_{max} = A\\omega^2 = 0.79$ m/s²' },
          ],
          answer: '0.25 m/s as the block passes x = 0, and 0.79 m/s² at both ends.',
        })
        + '\n\n' + steps({
          title: 'A graph of a against x is a straight line from (−0.20 m, 5.0 m/s²) to (0.20 m, −5.0 m/s²). Find T.',
          steps: [
            { title: 'Slope', body: '$\\frac{-5.0 - 5.0}{0.20 - (-0.20)} = -25$ s⁻²' },
            { title: 'Compare with a = −ω²x', body: '$\\omega^2 = 25$, so $\\omega = 5.0$ rad/s' },
            { title: 'Period', body: '$T = \\frac{2\\pi}{5.0} = 1.3$ s' },
          ],
          answer: '1.3 s. The straight line with a negative slope is also your evidence that the motion is SHM.',
        }),
      blocks: [
        sim('spring-lab', 'motion'),
        sort('Where is the block?', ['x = +A', 'x = 0', 'x = −A'],
          ['It is at rest, and its acceleration points toward −x.', 'x = +A', 'The force points back to equilibrium.'],
          ['Its acceleration is zero.', 'x = 0', 'The net force is zero at equilibrium.'],
          ['Its acceleration has its largest positive value.', 'x = −A', 'a = −ω²x is largest where x is most negative.'],
          ['It has its greatest speed.', 'x = 0', 'It speeds up all the way to equilibrium.'],
          ['The position graph is at its lowest point.', 'x = −A', 'That is the smallest value of x.'],
          ['The position graph is steepest.', 'x = 0', 'The slope is the velocity.'],
          ['The velocity graph has its most negative slope.', 'x = +A', 'That slope is the acceleration, which is most negative at +A.']),
      ],
      precheck: ask('A block on a spring is at the end of its swing, at x = +A. Which statement is true?',
        ['Its velocity is zero, and its acceleration is at its largest', 'It stops for an instant where the spring pulls hardest.'],
        ['Its velocity and its acceleration are both zero', 'With no acceleration it would stay there.'],
        ['Its velocity is at its largest, and its acceleration is zero', 'That is true at x = 0.'],
        ['Its velocity and its acceleration are both at their largest', 'They are never at their largest together.']),
      checkpoints: [
        ask('At some moment the position graph crosses zero while x is going down. What are v and a?',
          ['v has its most negative value, and a is zero', 'The slope is negative and steepest, and a = −ω²x = 0.'],
          ['v is zero, and a has its most negative value', 'That happens at x = +A.'],
          ['v and a are both zero', 'Only a is zero. The block rushes through this point.'],
          ['v has its largest positive value, and a is zero', 'x is going down, so v is negative.']),
        ask('You double the amplitude of a block on a spring. What happens to the largest acceleration?',
          ['It doubles', 'amax = Aω², and ω doesn’t change.'],
          ['It stays the same', 'That is true for the period.'],
          ['It is 4 times as large', 'The square is on ω, not on A.'],
          ['It is half as large', 'A longer stretch means a larger force.']),
      ],
      revisit: 'v is the slope of x, and a is the slope of v. At x = ±A the speed is zero and the acceleration is largest. At x = 0 the speed is largest and the acceleration is zero. A graph of a against x is a straight line with slope −ω². Changing the amplitude doesn’t change the period.',
    },
    {
      id: '7.3c',
      ced: '7.3.A.4',
      title: 'Resonance',
      minutes: 5,
      summary: 'Every oscillator has a natural frequency. Push it at that frequency, and the amplitude grows. That is resonance.',
      body: String.raw`### Natural frequency
Displace a system from equilibrium and let it go. It oscillates at its **natural frequency**. For a block on a spring,

$$f = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$$

### Resonance
Now let an outside force push again and again, as a sine wave in time. If it pushes **at the natural frequency**, the system is in **resonance**, and the **amplitude** grows.

Think of a child on a swing. If you push once in every swing, always as the swing moves away from you, each push does positive work. Push at some other rate, and many of your pushes work against the motion.

Resonance changes the amplitude. It doesn't change the natural frequency, which depends only on the system itself.

### Why engineers care
A machine or a bridge can shake itself apart if something drives it at its natural frequency. The usual fix is to move the natural frequency away: a stiffer support raises it, and more mass lowers it.

### Try it
Start slowly and raise the shaking frequency until the block swings the farthest. Compare that frequency with the natural one. Then use a heavier block. Where is the peak now?`
        + '\n\n' + steps({
          title: 'The drum of a washing machine (40 kg) sits on springs with a total k = 1.6 × 10⁴ N/m. When does it shake most?',
          steps: [
            { title: 'Angular frequency', body: '$\\omega = \\sqrt{\\frac{1.6 \\times 10^4}{40}} = 20$ rad/s' },
            { title: 'Natural frequency', body: '$f = \\frac{20}{2\\pi} = 3.2$ Hz' },
            { title: 'Turns per minute', body: '$3.18 \\times 60 = 191$' },
          ],
          answer: 'Near 190 turns per minute. The shaking gets smaller again once the drum spins faster than that.',
        }),
      blocks: [sim('resonance-lab')],
      precheck: ask('When does an oscillating system show resonance?',
        ['When an outside force acts at the system’s natural frequency', 'Then every push adds energy.'],
        ['When the outside force is as strong as possible', 'A weak force at the right frequency does more than a strong one at the wrong frequency.'],
        ['When the amplitude is small', 'The amplitude is the result, not the cause.'],
        ['When no outside force acts', 'Then it just oscillates at its natural frequency.']),
      checkpoints: [
        ask('A motor makes a platform on springs shake badly at 5 Hz, its natural frequency. Which change moves the natural frequency higher?',
          ['Stiffer springs', 'f grows with √k.'],
          ['A heavier platform', 'More mass lowers the natural frequency.'],
          ['A weaker motor', 'That makes the pushes smaller. It doesn’t change k or m.'],
          ['Softer springs', 'That lowers the natural frequency.']),
        ask('You push a child on a swing once per cycle. A heavier child sits down on the same swing. How often should you push now?',
          ['Just as often', 'The period of a simple pendulum doesn’t depend on the mass.'],
          ['More often', 'You need stronger pushes, not more of them.'],
          ['Less often', 'That would be right for a heavier block on a spring.'],
          ['Twice as often', 'Then every second push would work against the motion.']),
      ],
      revisit: 'A system that is displaced and let go oscillates at its natural frequency. A repeated outside force at that frequency causes resonance: the amplitude grows, because every push adds energy. Stiffer springs raise the natural frequency, and more mass lowers it.',
    },
    {
      id: '7.4',
      ced: '7.4.A',
      title: 'Energy in SHM',
      minutes: 9,
      summary: 'Kinetic and potential energy trade places, and their sum never changes. For a spring the total is one half kA².',
      body: String.raw`### The total stays constant

$$E = U + K = \tfrac{1}{2}kx^2 + \tfrac{1}{2}mv^2$$

At $x = \pm A$ the block is at rest, so all the energy is potential. At $x = 0$ the spring is relaxed, so all of it is kinetic:

$$E = \tfrac{1}{2}kA^2 = \tfrac{1}{2}mv_{\max}^2$$

The smallest kinetic energy is **zero**, at both ends. Double the amplitude, and the total energy is **4 times** as large.

### Speed at any position
Use energy when the question gives a **position** and doesn't mention time:

$$v = \omega\sqrt{A^2 - x^2}$$

### Two graphs
- **Against position**, $U$ is a parabola that opens up and $K$ is one that opens down. The total is a flat line.
- **Against time**, $U$ and $K$ each go through **two** full cycles in one period, because the block stops twice per period. Neither is ever negative.

### If the spring hangs
Measure $y$ from the equilibrium position. Then $\tfrac{1}{2}ky^2$ covers the spring **and** gravity together, and all of this still works.

### Try it
Find the place where the two curves cross. There $U$ and $K$ are equal. It is not at half the amplitude.`
        + '\n\n' + steps({
          title: 'A 0.50 kg block on a spring (k = 200 N/m) has A = 0.10 m. Find E, the largest speed, and v at x = 0.060 m.',
          steps: [
            { title: 'Total energy', body: '$E = \\frac{1}{2}(200)(0.10)^2 = 1.0$ J' },
            { title: 'Largest speed', body: '$1.0 = \\frac{1}{2}(0.50)v_{max}^2$, so $v_{max} = 2.0$ m/s' },
            { title: 'Potential energy at 0.060 m', body: '$U = \\frac{1}{2}(200)(0.060)^2 = 0.36$ J' },
            { title: 'What is left', body: '$K = 1.0 - 0.36 = 0.64$ J, so $v = \\sqrt{\\frac{2(0.64)}{0.50}} = 1.6$ m/s' },
          ],
          answer: '1.0 J, 2.0 m/s and 1.6 m/s. At 60% of the amplitude the block still has 80% of its top speed.',
        })
        + '\n\n' + steps({
          title: 'A 1.5 kg block (k = 150 N/m, A = 0.20 m) passes x = 0 as 0.50 kg of clay lands on it. Find the new A.',
          steps: [
            { title: 'Speed just before', body: '$\\omega = \\sqrt{\\frac{150}{1.5}} = 10$ rad/s, so $v = (0.20)(10) = 2.0$ m/s' },
            { title: 'The clay sticks', body: 'Momentum along x is kept, but kinetic energy isn’t: $(1.5)(2.0) = (2.0)v$, so $v = 1.5$ m/s' },
            { title: 'New total energy', body: '$\\frac{1}{2}(2.0)(1.5)^2 = 2.25$ J. Before, it was 3.0 J.' },
            { title: 'New amplitude', body: '$2.25 = \\frac{1}{2}(150)A^2$, so $A = 0.17$ m' },
          ],
          answer: '0.17 m. If the clay lands at x = A, the block is at rest. Then the amplitude and the energy don’t change, but the period still gets longer.',
        }),
      blocks: [
        sim('spring-lab', 'energy'),
        sort('You double the amplitude of a block on a spring. What happens to each quantity?', ['Stays the same', 'Doubles', '4 times as large'],
          ['Period', 'Stays the same', 'T depends only on m and k.'],
          ['Total energy', '4 times as large', 'E = ½kA².'],
          ['Largest speed', 'Doubles', 'vmax = Aω.'],
          ['Largest potential energy', '4 times as large', 'It equals the total energy.'],
          ['Largest force', 'Doubles', 'The spring pulls with kA at the ends.'],
          ['Distance covered in one period', 'Doubles', 'It is 4A.'],
          ['Smallest kinetic energy', 'Stays the same', 'It is zero for any amplitude.']),
      ],
      precheck: ask('Where does a block on a horizontal spring have its largest kinetic energy?',
        ['At x = 0', 'The spring is relaxed there, so all the energy is kinetic.'],
        ['At x = +A only', 'The block is at rest there.'],
        ['At both ends', 'The potential energy is largest there.'],
        ['Nowhere, because K stays constant', 'Only the total stays constant.']),
      checkpoints: [
        ask('A block oscillates with amplitude A. What part of the total energy is kinetic at x = A/2?',
          ['3/4', 'U is (1/2)² = 1/4 of the total, and the rest is kinetic.'],
          ['1/2', 'U depends on x², so half the distance doesn’t mean half the energy.'],
          ['1/4', 'That is the potential part.'],
          ['All of it', 'That is true at x = 0.']),
        ask('You put a block on a spring that is 4 times as stiff and use the same amplitude. What happens to the largest speed?',
          ['It doubles', '½mv² = ½kA², so v grows with √k.'],
          ['It is 4 times as large', 'That is what happens to the energy.'],
          ['It stays the same', 'A stiffer spring stores more energy at the same stretch.'],
          ['It is half as large', 'That is what happens to the period.']),
      ],
      revisit: 'E = U + K stays constant, and for a spring E = ½kA² = ½mvmax². U is largest at the ends, where K is zero. K is largest at x = 0. For the speed at a position, use energy: v = ω√(A² − x²). Doubling A makes the energy 4 times as large and doubles the top speed.',
    },
    {
      id: '7.5a',
      ced: '7.5.A.1–7.5.A.3',
      title: 'Physical Pendulums',
      minutes: 10,
      summary: 'Any rigid body that swings about a fixed axis is a physical pendulum. Use torque instead of force, and the small-angle approximation turns it into SHM.',
      body: String.raw`### Derive the period
Hang a rigid body from a pivot. Its center of mass is a distance $d$ from the pivot. Turn it by $\theta$, and gravity gives a **restoring torque**:

$$\tau = -mgd\sin\theta$$

For a **small angle in radians**, $\sin\theta \approx \theta$. Newton's second law for rotation becomes

$$-mgd\,\theta = I\alpha$$

$$\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta$$

This is the SHM equation again, with $\omega^2 = \tfrac{mgd}{I}$. So

$$T = 2\pi\sqrt{\frac{I}{mgd}}$$

This derivation is a common free-response question. Show the minus sign, the small-angle step, and the comparison with $-\omega^2\theta$.

### Two things to watch
- $I$ is about the **pivot**. Use the parallel axis theorem: $I = I_{\text{cm}} + md^2$.
- $d$ goes from the pivot to the **center of mass**, not to the end of the body.

### The simple pendulum is a special case
For a point mass on a string, $I = m\ell^2$ and $d = \ell$:

$$T = 2\pi\sqrt{\frac{m\ell^2}{mg\ell}} = 2\pi\sqrt{\frac{\ell}{g}}$$

### How small is small?
At 10° the formula is off by about 0.2%. At 90° it is off by 18%. The real period is always longer.

### Try it
Take the rod and choose the graph "Period and pivot". Move the pivot toward the center. The period first gets shorter, then much longer.`
        + '\n\n' + steps({
          title: 'A uniform 1.2 m rod swings from one end. Find its period, and compare it with a simple pendulum of 1.2 m.',
          steps: [
            { title: 'I about the pivot', body: '$I = \\frac{1}{3}mL^2$' },
            { title: 'Distance to the center of mass', body: '$d = \\frac{L}{2}$' },
            { title: 'Period', body: '$T = 2\\pi\\sqrt{\\frac{\\frac{1}{3}mL^2}{mg\\frac{L}{2}}} = 2\\pi\\sqrt{\\frac{2L}{3g}}$' },
            { title: 'Numbers', body: '$T = 2\\pi\\sqrt{\\frac{2.4}{30}} = 1.8$ s. The simple pendulum has $2\\pi\\sqrt{0.12} = 2.2$ s.' },
          ],
          answer: '1.8 s, which is shorter. The rod swings like a simple pendulum of length 2L/3 = 0.80 m.',
        })
        + '\n\n' + steps({
          title: 'A thin hoop of radius 0.45 m hangs on a nail. Find the period of a small swing.',
          steps: [
            { title: 'I about the nail', body: 'The nail is on the rim: $I = mR^2 + mR^2 = 2mR^2$' },
            { title: 'Distance to the center of mass', body: '$d = R$' },
            { title: 'Period', body: '$T = 2\\pi\\sqrt{\\frac{2mR^2}{mgR}} = 2\\pi\\sqrt{\\frac{2R}{g}} = 2\\pi\\sqrt{0.090} = 1.9$ s' },
          ],
          answer: '1.9 s. The mass cancels, as it does for every pendulum.',
        })
        + '\n\n' + steps({
          title: 'A 0.30 kg racket swings from its handle with T = 1.4 s. Its center of mass is 0.35 m away. Find I there.',
          steps: [
            { title: 'Solve for I about the pivot', body: '$I = \\frac{mgdT^2}{4\\pi^2} = \\frac{(0.30)(10)(0.35)(1.4)^2}{4\\pi^2} = 0.052$ kg·m²' },
            { title: 'Parallel axis theorem, backward', body: '$I_{cm} = I - md^2 = 0.052 - (0.30)(0.35)^2$' },
            { title: 'Result', body: '$I_{cm} = 0.052 - 0.037 = 0.015$ kg·m²' },
          ],
          answer: '0.015 kg·m² about the center of mass. Timing a swing is how you measure I for a shape that has no formula.',
        }),
      blocks: [sim('pendulum-lab', 'bodies')],
      precheck: ask('In T = 2π√(I/mgd) for a physical pendulum, what is d?',
        ['The distance from the pivot to the center of mass', 'Gravity acts at the center of mass, so d sets its lever arm.'],
        ['The length of the body', 'For a uniform rod that swings from its end, d is only half the length.'],
        ['The distance from the pivot to the far end', 'The far end doesn’t matter for the torque.'],
        ['The amplitude of the swing', 'The amplitude isn’t in the formula.']),
      checkpoints: [
        ask('A uniform disk of radius R swings from a point on its rim. What is its period for small swings?',
          ['2π√(3R/2g)', 'I = ½mR² + mR² = 3mR²/2, and d = R.'],
          ['2π√(R/2g)', 'That uses I about the center. Add mR² for the pivot on the rim.'],
          ['2π√(R/g)', 'That treats the disk as a point at its center.'],
          ['2π√(3R/4g)', 'That uses d = 2R. The center of mass is only R from the pivot.']),
        ask('You move the pivot of a uniform rod very close to its center. What happens to the period?',
          ['It gets very long', 'd goes to zero but I doesn’t, so the restoring torque almost disappears.'],
          ['It goes to zero', 'I about the center is still mL²/12.'],
          ['It stays the same', 'I and d both depend on the pivot.'],
          ['It becomes the period of a simple pendulum of length L', 'A pivot at the center gives no restoring torque at all.']),
      ],
      revisit: 'Torque −mgd sin θ, small angles and τ = Iα give d²θ/dt² = −(mgd/I)θ, so T = 2π√(I/mgd). Take I about the pivot, and measure d from the pivot to the center of mass. A rod that swings from its end has T = 2π√(2L/3g), shorter than a simple pendulum of the same length.',
    },
    {
      id: '7.5b',
      ced: '7.5.A.4',
      title: 'Torsion Pendulums and Other Oscillators',
      minutes: 8,
      summary: 'A disk on a twisted wire is SHM with torque in place of force. The same method also handles springs attached to rods.',
      body: String.raw`### Twist instead of swing
Hang a horizontal disk from a wire at its center. Turn the disk, and the wire twists back with a torque proportional to the angle:

$$I\alpha = -k\,\Delta\theta$$

Here $k$ is the stiffness of the **wire**, in **N·m/rad**. Compare with $-\omega^2\theta$, and you get $\omega^2 = \tfrac{k}{I}$, so

$$T = 2\pi\sqrt{\frac{I}{k}}$$

Gravity plays no part, so $g$ isn't in the formula. You don't need a small angle either, as long as the torque stays proportional to the twist.

### The same pattern every time
Every period has the form

$$T = 2\pi\sqrt{\frac{\text{inertia}}{\text{stiffness}}}$$

- **Spring:** $m$ over $k$
- **Simple pendulum:** $m\ell^2$ over $mg\ell$
- **Physical pendulum:** $I$ over $mgd$
- **Torsion pendulum:** $I$ over the $k$ of the wire

### A new oscillator on the exam
1. Displace it a little, by $x$ or $\theta$.
2. Write the net force or the net torque with its **minus sign**.
3. Use small angles if you need them.
4. Set it equal to $ma$ or $I\alpha$, and compare with $-\omega^2x$ or $-\omega^2\theta$.`
        + '\n\n' + steps({
          title: 'Measure I with a wire: a disk (I = 0.010 kg·m²) has T = 2.0 s. With a gear on top, T = 3.0 s. Find I of the gear.',
          steps: [
            { title: 'Compare the periods', body: 'The wire is the same, so $T^2$ is proportional to $I$.' },
            { title: 'Total inertia', body: '$I_{tot} = (0.010)\\left(\\frac{3.0}{2.0}\\right)^2 = 0.0225$ kg·m²' },
            { title: 'Subtract the disk', body: '$0.0225 - 0.010 = 0.0125$ kg·m²' },
          ],
          answer: 'About 0.013 kg·m². You never need the stiffness of the wire.',
        })
        + '\n\n' + steps({
          title: 'A 1.2 kg rod on a frictionless table turns about one end. A spring (k = 40 N/m) holds the other end. Find T.',
          steps: [
            { title: 'Turn it by a small θ', body: 'The far end moves by about $L\\theta$, so the spring pulls back with $kL\\theta$.' },
            { title: 'Torque about the pivot', body: '$\\tau = -(kL\\theta)L = -kL^2\\theta$' },
            { title: 'Second law', body: '$-kL^2\\theta = \\frac{1}{3}ML^2\\alpha$, so $\\alpha = -\\frac{3k}{M}\\theta$' },
            { title: 'Period', body: '$\\omega^2 = \\frac{3k}{M} = \\frac{120}{1.2} = 100$, so $\\omega = 10$ rad/s and $T = 0.63$ s' },
          ],
          answer: '0.63 s. The length cancels. The rod lies flat, so gravity gives no torque.',
        }),
      blocks: [
        sort('Does the period depend on g?', ['Depends on g', 'Doesn’t depend on g'],
          ['A block on a flat spring', 'Doesn’t depend on g', 'T = 2π√(m/k).'],
          ['A block that hangs from a spring', 'Doesn’t depend on g', 'g only moves the equilibrium position.'],
          ['A ball on a string', 'Depends on g', 'T = 2π√(ℓ/g).'],
          ['A rod that swings from a hinge', 'Depends on g', 'Gravity gives the restoring torque.'],
          ['A disk that twists on a wire', 'Doesn’t depend on g', 'The wire gives the restoring torque.'],
          ['A hoop that swings on a nail', 'Depends on g', 'It is a physical pendulum.']),
        { type: 'flashcards', cards: [
          { front: 'The equation that says “this is SHM”', back: 'd²x/dt² = −ω²x' },
          { front: 'Period of a block on a spring', back: 'T = 2π√(m/k)' },
          { front: 'Period of a simple pendulum', back: 'T = 2π√(ℓ/g), for small angles' },
          { front: 'Period of a physical pendulum', back: 'T = 2π√(I/mgd), with I about the pivot and d from the pivot to the center of mass' },
          { front: 'Period of a torsion pendulum', back: 'T = 2π√(I/k), with k in N·m/rad' },
          { front: 'Largest speed and acceleration in SHM', back: 'vmax = Aω and amax = Aω²' },
          { front: 'Total energy of a block on a spring', back: 'E = ½kA²' },
          { front: 'Resonance', back: 'An outside force acts at the natural frequency, and the amplitude grows.' },
        ] },
      ],
      precheck: ask('What provides the restoring torque in a torsion pendulum?',
        ['The twisted wire', 'It pushes back in proportion to the twist.'],
        ['The weight of the disk', 'The weight acts straight down along the wire, so it gives no torque about it.'],
        ['The angular momentum of the disk', 'Angular momentum isn’t a torque.'],
        ['Friction with the air', 'Friction works against the motion. It doesn’t bring the disk back.']),
      checkpoints: [
        ask('You replace the disk of a torsion pendulum with one of the same mass and twice the radius. What happens to the period?',
          ['It doubles', 'I = ½MR² is 4 times as large, and T grows with √I.'],
          ['It is 4 times as large', 'I is 4 times as large, but it is inside a square root.'],
          ['It stays the same', 'Only g and the angle don’t matter. I does.'],
          ['It is √2 times as large', 'That would be right if I only doubled.']),
        ask('For a small rotation θ, the net torque on a body is −cθ, and its rotational inertia is I. What is its angular frequency?',
          ['√(c/I)', 'α = −(c/I)θ, and c/I is ω².'],
          ['c/I', 'That is ω². Take the square root.'],
          ['√(I/c)', 'That is upside down. A stiffer system oscillates faster.'],
          ['2π√(I/c)', 'That is the period.']),
      ],
      revisit: 'A twisted wire gives a torque −kΔθ, so ω² = k/I and T = 2π√(I/k), with no g. For any new oscillator, displace it, write the net force or torque with its minus sign, and compare with −ω²x or −ω²θ. The period is always 2π√(inertia/stiffness).',
    },
  ],
};

export default pack;
