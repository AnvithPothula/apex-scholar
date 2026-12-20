/**
 * AP Physics 1 Unit 3: Work, Energy, and Power — study pack.
 *
 * Written against the AP Physics 1: Algebra-Based CED (effective Fall 2024,
 * topics 3.1–3.5). Follows its boundary statements: only mechanical energy
 * transfer is analyzed, though students should know friction and air
 * resistance dissipate it as thermal energy or sound; heat transfer is left
 * to AP Physics 2. g = 10 m/s² in every number, and every number was
 * recomputed. The energy-track simulation is an Apex component written for
 * this pack. The mapped McCreary chapter (Intro to Physics ch. 6) uses
 * g = 9.8 and has no live MicroSims, so nothing was adapted from it.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-physics-1/unit-3',
  subject: 'AP Physics 1: Algebra-Based',
  unit: 'Unit 3: Work, Energy, and Power',
  examWeight: '18–23% of the exam',
  intro:
    'Unit 2 used forces to predict motion. This unit tracks energy instead, which often answers the same question in ' +
    'one line: forces do work, work changes kinetic energy, and in a well-chosen system the total energy stays the same. ' +
    'You will also choose systems, set the zero of potential energy, and measure how fast energy moves as power.',
  sections: [
    {
      id: '3.1',
      ced: '3.1.A',
      title: 'Translational Kinetic Energy',
      minutes: 6,
      summary:
        'Kinetic energy is the energy of motion, K = ½mv². It is a scalar, never negative, and grows with the square of ' +
        'speed, so doubling speed quadruples it. Observers in different frames can measure different kinetic energies.',
      body: String.raw`### Energy of motion

$$K = \tfrac{1}{2} m v^2$$

- $K$ is in **joules**: $1\ \text{J} = 1\ \text{kg}\cdot\text{m}^2/\text{s}^2$.
- It is a **scalar**. Direction doesn't matter: a ball moving left at 3 m/s has the same $K$ as one moving right at 3 m/s.
- It is **never negative**, because $v^2 \ge 0$ and $m > 0$.
- It depends on the **square** of speed. Double the speed and $K$ is 4 times as large; triple it and $K$ is 9 times as large.

${steps({
  title: 'A 1,200 kg car speeds up from 10 m/s to 20 m/s. By how much does its kinetic energy change?',
  steps: [
    { title: 'Initial K', body: '$K_i = \\tfrac12 (1200)(10)^2 = 60{,}000\\ \\text{J}$' },
    { title: 'Final K', body: '$K_f = \\tfrac12 (1200)(20)^2 = 240{,}000\\ \\text{J}$' },
    { title: 'Subtract', body: '$\\Delta K = 240{,}000 - 60{,}000 = 180{,}000\\ \\text{J}$. Square each speed first; squaring the 10 m/s change gives only 60,000 J.' },
  ],
  answer: 'ΔK = 180,000 J: doubling the speed quadrupled K',
})}

### It depends on the observer
Speed is measured relative to a frame of reference, so $K$ is too. A passenger asleep on a train has $K = 0$ in the train's frame but a large $K$ in the ground's frame. Neither is wrong; just use one frame for the whole problem.`,
      blocks: [],
      precheck: {
        question: 'A cart\'s speed triples. Its kinetic energy becomes:',
        choices: ['9 times as large', '3 times as large', '6 times as large', '27 times as large'],
        answer: 0,
        explanations: [
          'Correct. K depends on v², and 3² = 9.',
          'Incorrect. That treats K as proportional to v, but K = ½mv².',
          'Incorrect. That doubles the factor of 3 instead of squaring it.',
          'Incorrect. That cubes the factor; K depends on the square of speed.',
        ],
      },
      checkpoints: [
        {
          question: 'Ball A has mass m and speed 2v. Ball B has mass 2m and speed v. How do their kinetic energies compare?',
          choices: ['K_A is twice K_B', 'They are equal', 'K_B is twice K_A', 'K_A is four times K_B'],
          answer: 0,
          explanations: [
            'Correct. K_A = ½m(2v)² = 2mv² and K_B = ½(2m)v² = mv², so K_A = 2K_B.',
            'Incorrect. Speed is squared but mass is not, so doubling speed matters more than doubling mass.',
            'Incorrect. That gives mass the larger effect, but speed is the squared factor.',
            'Incorrect. Speed doubling gives ×4, but B\'s double mass gives B ×2, so the ratio is 2.',
          ],
        },
        {
          question: 'A 2 kg ball rolls left at 3 m/s. What is its kinetic energy?',
          choices: ['9 J', '−9 J', '6 J', '18 J'],
          answer: 0,
          explanations: [
            'Correct. K = ½(2)(3)² = 9 J, and kinetic energy has no direction.',
            'Incorrect. K is a scalar and can never be negative, whatever the direction of motion.',
            'Incorrect. That uses mv without squaring the speed or halving.',
            'Incorrect. That forgets the ½ in ½mv².',
          ],
        },
      ],
      revisit:
        'K = ½mv², a scalar that is never negative. Doubling v makes K four times larger. K depends on the frame of ' +
        'reference, so stay in one frame.',
    },
    {
      id: '3.2',
      ced: '3.2.A',
      title: 'Work',
      minutes: 10,
      summary:
        'Work is energy moved into or out of a system by a force acting over a distance. Only the force component along ' +
        'the displacement does work, so work can be positive, negative or zero. Net work equals the change in kinetic ' +
        'energy, and work is the area under a force–position graph.',
      body: String.raw`### Work by a constant force

$$W = F_\parallel\, d = F d \cos\theta$$

$\theta$ is the angle between the force and the displacement. Work is a **scalar** measured in joules.

| Angle between F and d | Work | Example |
|---|---|---|
| 0° to 90° | Positive: energy in | Gravity on a falling ball |
| 90° | Zero | Normal force on a box sliding on a level floor |
| 90° to 180° | Negative: energy out | Friction on a sliding puck |

A force **perpendicular** to the motion can change the direction of motion without changing the speed, like the string on a ball moving in a circle. It does no work.

### Work–energy theorem
The net work done by all forces on an object equals its change in kinetic energy:

$$W_{net} = \Delta K$$

${steps({
  title: 'A 2 kg box starts at rest. A rope pulls it 5 m at 20 N, 60° above horizontal; friction is 4 N. Find its final speed.',
  steps: [
    { title: 'Work by the rope', body: 'Only the parallel part counts: $W_T = (20)(5)\\cos 60^\\circ = 50\\ \\text{J}$' },
    { title: 'Work by friction', body: 'Friction points backward: $W_f = -(4)(5) = -20\\ \\text{J}$' },
    { title: 'Gravity and the normal force', body: 'Both are perpendicular to the motion, so each does $0$ J.' },
    { title: 'Work–energy theorem', body: '$\\Delta K = 50 - 20 = 30\\ \\text{J} = \\tfrac12(2)v^2$, so $v = \\sqrt{30} \\approx 5.5\\ \\text{m/s}$' },
  ],
  answer: 'v ≈ 5.5 m/s',
})}

### Conservative and nonconservative forces
- Work done by a **conservative** force (gravity, an ideal spring) depends only on the start and end positions, not the path. Around a closed loop it adds to **zero**. Only conservative forces have potential energies.
- Work done by a **nonconservative** force (friction, air resistance) depends on the **path**. Friction dissipates energy equal to the friction force times the **path length**, even if the object ends where it started.

### Work from a graph
Work is the **area under a force–position graph**. For a spring, $F = kx$ is a straight line through the origin, so the area is a triangle: $W = \tfrac12 k x^2$. Drag $k$: a stiffer spring needs more force at every stretch, and the work grows with the square of the stretch.

${graph({
  title: 'Spring: force grows with stretch; work (area under F) grows as x²',
  x: [0, 0.5], y: [0, 120],
  xLabel: 'stretch x (m)', yLabel: 'F (N) and W (J)',
  curves: [
    { expr: 'k*x', label: 'spring force F = kx (N)' },
    { expr: '0.5*k*x^2', label: 'work from 0 to x: ½kx² (J)' },
  ],
  params: { k: { min: 50, max: 240, value: 200, step: 10, label: 'spring constant k (N/m)' } },
})}

At $k = 200$ N/m and $x = 0.4$ m the force is 80 N and the work is $\tfrac12(80)(0.4) = 16$ J.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Is the work done by the named force positive, negative or zero?',
            buckets: ['Positive', 'Negative', 'Zero'],
            items: [
              { label: 'Gravity on a ball falling toward the ground', bucket: 0, why: 'Gravity points down and the ball moves down, so the force is along the motion.' },
              { label: 'Your hand lifting a backpack at constant speed', bucket: 0, why: 'You push up and it moves up. (Gravity does an equal negative amount, so the net work is zero.)' },
              { label: 'A spring pushing a cart back out as it relaxes', bucket: 0, why: 'The spring pushes the way the cart moves, turning elastic energy into kinetic energy.' },
              { label: 'Gravity on a ball thrown upward, while it rises', bucket: 1, why: 'Gravity points down while the ball moves up, so energy leaves the kinetic store.' },
              { label: 'Kinetic friction on a hockey puck sliding across ice', bucket: 1, why: 'Friction opposes the sliding, so it removes kinetic energy.' },
              { label: 'The road\'s friction on a car\'s locked, skidding tires', bucket: 1, why: 'Friction acts opposite the skid and brings the car to rest.' },
              { label: 'The normal force on a box sliding across a level floor', bucket: 2, why: 'The normal force is vertical and the motion is horizontal: 90°, so no work.' },
              { label: 'String tension on a ball whirled in a horizontal circle at constant speed', bucket: 2, why: 'Tension points to the center, perpendicular to the velocity at every instant.' },
              { label: 'Earth\'s gravity on a satellite in a circular orbit', bucket: 2, why: 'Gravity points to Earth\'s center, perpendicular to the satellite\'s motion, so its speed never changes.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A box slides across a level floor. How much work does the normal force do on it?',
        choices: [
          'Zero, because the normal force is perpendicular to the motion',
          'Positive, because the normal force holds the box up',
          'Negative, because the normal force opposes gravity',
          'It equals the work done by friction',
        ],
        answer: 0,
        explanations: [
          'Correct. Only a force component along the displacement does work, and the normal force has none here.',
          'Incorrect. Supporting the box isn\'t the same as moving it along the force\'s direction.',
          'Incorrect. Opposing another force doesn\'t make work negative; the angle with the displacement does.',
          'Incorrect. Friction is along the motion and does negative work; the normal force does none.',
        ],
      },
      checkpoints: [
        {
          question: 'A 50 N push directed 60° below horizontal moves a crate 4 m across a level floor. How much work does the push do?',
          choices: ['100 J', '200 J', '173 J', '0 J'],
          answer: 0,
          explanations: [
            'Correct. W = Fd cos θ = (50)(4)(cos 60°) = 100 J. Only the horizontal component does work.',
            'Incorrect. That uses the whole force, but only the part along the displacement does work.',
            'Incorrect. That uses sin 60°, the vertical component, which is perpendicular to the motion.',
            'Incorrect. The push has a horizontal component along the motion, so it does work.',
          ],
        },
        {
          question: 'A force on a cart rises steadily from 0 N to 30 N while the cart moves 0.4 m. How much work does the force do?',
          choices: ['6 J', '12 J', '75 J', '3 J'],
          answer: 0,
          explanations: [
            'Correct. The area under the F–x graph is a triangle: ½(30)(0.4) = 6 J.',
            'Incorrect. That is the rectangle 30 × 0.4, as if the force were 30 N the whole way.',
            'Incorrect. That divides force by distance; work multiplies them.',
            'Incorrect. That halves the triangle\'s area a second time.',
          ],
        },
        {
          question: 'A sled is dragged 10 m across rough snow and back to its starting point. Friction is 15 N. How much energy did friction dissipate?',
          choices: ['300 J', '0 J', '150 J', '−150 J'],
          answer: 0,
          explanations: [
            'Correct. Friction is nonconservative: it removes 15 N × 20 m of path = 300 J, even though the sled ends where it began.',
            'Incorrect. Zero net work around a loop is true only for conservative forces like gravity.',
            'Incorrect. That counts only one leg of the trip; friction acts along the whole 20 m path.',
            'Incorrect. That counts only one leg, and it asks for the energy dissipated, which is a positive amount.',
          ],
        },
      ],
      revisit:
        'W = Fd cos θ: only the component along the displacement counts, so work can be +, − or 0. $W_{net} = \\Delta K$. ' +
        'Conservative work is path-independent; friction dissipates f × path length. Work = area under F–x.',
    },
    {
      id: '3.3',
      ced: '3.3.A',
      title: 'Potential Energy',
      minutes: 8,
      summary:
        'Potential energy belongs to a system of objects that interact through conservative forces; a single object ' +
        'alone has none. You choose where U = 0, and only changes in U matter. Springs store ½kx², and near a planet ' +
        '$\\Delta U_g = mg\\Delta y$.',
      body: String.raw`### Potential energy is a system's
Potential energy is stored in the **arrangement** of a system of two or more objects that interact through **conservative** forces. A ball alone has no gravitational potential energy; the **ball–Earth system** does. It is a scalar, measured in joules.

### Where is zero?
The zero of potential energy is **your choice**. Pick whatever makes the problem simplest: the floor, the lowest point, or far away. The value of $U$ changes with your choice, but **changes** in $U$ do not, and only changes affect the motion. With $U = 0$ at a shelf, an object below the shelf has negative $U$.

### Three formulas
Near a planet's surface, where $g$ is nearly constant:

$$\Delta U_g = m g\, \Delta y$$

An ideal spring stretched or compressed a distance $x$ from its natural length:

$$U_s = \tfrac{1}{2} k x^2$$

Two spherical masses (planets, moons, stars) a distance $r$ apart, with $U = 0$ when they are infinitely far apart:

$$U_G = -\frac{G m_1 m_2}{r}$$

That last one is **negative** and rises toward zero as the masses separate: you have to add energy to pull them apart. For three or more objects, add the potential energy of **each pair**.

${steps({
  title: 'A spring with k = 200 N/m is stretched from 0.10 m to 0.30 m. How much does its stored energy increase?',
  steps: [
    { title: 'Energy at each stretch', body: '$U_1 = \\tfrac12(200)(0.10)^2 = 1\\ \\text{J}$ and $U_2 = \\tfrac12(200)(0.30)^2 = 9\\ \\text{J}$' },
    { title: 'Subtract', body: '$\\Delta U_s = 9 - 1 = 8\\ \\text{J}$' },
    { title: 'A trap to avoid', body: 'Squaring the 0.20 m change gives $\\tfrac12(200)(0.20)^2 = 4$ J. That is wrong, because $U_s$ depends on $x^2$, measured from the natural length.' },
  ],
  answer: 'ΔU_s = 8 J',
})}`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Who has the potential energy: a falling ball, or the ball–Earth system?', back: 'The ball–Earth system. Potential energy belongs to interacting objects, never to one object alone.' },
            { front: 'U_s for a spring compressed twice as far', back: 'Four times as much: U_s = ½kx².' },
            { front: 'Why is U_G = −Gm₁m₂/r negative?', back: 'U = 0 is set at infinite separation, and you must add energy to pull the masses that far apart.' },
            { front: 'Does moving the zero of U_g change the answer to a problem?', back: 'No. It changes the values of U, but not the changes ΔU, and only changes matter.' },
          ],
        },
      ],
      precheck: {
        question: 'A spring is compressed twice as far as before. Its elastic potential energy becomes:',
        choices: ['4 times as large', '2 times as large', 'Half as large', '8 times as large'],
        answer: 0,
        explanations: [
          'Correct. U_s = ½kx², and 2² = 4.',
          'Incorrect. The force doubles, but the energy depends on x².',
          'Incorrect. Compressing more stores more energy, not less.',
          'Incorrect. That cubes the factor; elastic energy goes as x².',
        ],
      },
      checkpoints: [
        {
          question: 'A 3 kg book sits on the floor, 2 m below a shelf. With U_g = 0 at the shelf, what is the book–Earth system\'s U_g?',
          choices: ['−60 J', '+60 J', '0 J', '−6 J'],
          answer: 0,
          explanations: [
            'Correct. U_g = mgy = (3)(10)(−2) = −60 J. Below the chosen zero, U is negative.',
            'Incorrect. That measures height up from the floor; here the zero is at the shelf, above the book.',
            'Incorrect. U is zero only at the chosen reference level, the shelf.',
            'Incorrect. That leaves out g = 10 m/s².',
          ],
        },
        {
          question: 'Which system can have gravitational potential energy?',
          choices: ['A ball and Earth together', 'A ball by itself', 'Earth by itself', 'Any single object that is high up'],
          answer: 0,
          explanations: [
            'Correct. Potential energy is stored in the interaction between objects, so it needs at least two.',
            'Incorrect. One object has nothing to interact with inside the system, so it can have only kinetic energy.',
            'Incorrect. Earth alone has no partner in the system to interact with.',
            'Incorrect. Height alone doesn\'t give an object potential energy; the object–Earth system has it.',
          ],
        },
      ],
      revisit:
        'Potential energy belongs to a system of interacting objects (two or more). You pick U = 0; only ΔU matters. ' +
        '$\\Delta U_g = mg\\Delta y$, $U_s = \\tfrac12 kx^2$, $U_G = -Gm_1m_2/r$ (negative). Sum over pairs.',
    },
    {
      id: '3.4',
      ced: '3.4.A–C',
      title: 'Conservation of Energy',
      minutes: 11,
      summary:
        'Energy is conserved in every interaction. Whether a system\'s energy changes depends on the system you choose: ' +
        'with no outside work and no friction inside, its mechanical energy K + U stays constant. Friction turns ' +
        'mechanical energy into thermal energy, and outside work adds or removes energy.',
      body: String.raw`### Mechanical energy
**Mechanical energy** is the sum of a system's kinetic and potential energies, $K + U$.
- A system of **one object** can only have kinetic energy.
- A system of objects that interact through conservative forces (or that can change shape reversibly, like a spring) can have both $K$ and $U$.

### The bookkeeping rule
Any change in one form of energy must be balanced by a change in another form, or by energy crossing the system boundary as work:

$$K_i + U_i + W_{ext} = K_f + U_f + \Delta E_{th}$$

- If no outside force does work and nothing dissipates energy inside, $K + U$ is **constant**.
- Friction inside the system turns mechanical energy into **thermal energy** (and some sound). AP Physics 1 tracks only how much mechanical energy is lost.

### The system decides the story
The same event can be told two ways. A ball falls:
- **Ball + Earth** as the system: no outside work. $U_g$ turns into $K$ and the total stays constant.
- **Ball alone** as the system: there is no $U_g$, because the ball has nothing to interact with inside the system. Instead, Earth is outside and does **positive work** on the ball, and $W = \Delta K$.

Both give the same speed. Choose whichever makes the problem shorter. The simulation below lets you switch between them.

${steps({
  title: 'A 1 kg cart drops 2 m down a smooth ramp, slides 2 m where μ = 0.3, then hits a 200 N/m spring. Find the compression.',
  steps: [
    { title: 'Choose the system', body: 'Cart, Earth, spring and track. No outside work, so all of $mgh$ ends up as $U_s$ or thermal energy.' },
    { title: 'Starting energy', body: '$U_g = mgh = (1)(10)(2) = 20\\ \\text{J}$' },
    { title: 'Energy lost to friction', body: '$\\Delta E_{th} = \\mu m g d = (0.3)(1)(10)(2) = 6\\ \\text{J}$' },
    { title: 'At full compression the cart stops', body: '$\\tfrac12 k x^2 = 20 - 6 = 14\\ \\text{J}$, so $x = \\sqrt{\\dfrac{2(14)}{200}} \\approx 0.37\\ \\text{m}$' },
  ],
  answer: 'x ≈ 0.37 m',
})}

Release the cart with those settings and check the maximum squeeze. Then keep it running: the cart loses 6 J on every crossing. It stops after $h/\mu = 6.7$ m of rough track in total, when all 20 J has become thermal energy. Set $\mu = 0$ and the cart climbs back to exactly 2 m every time.`,
      blocks: [{ type: 'sim', sim: 'energy-track' }],
      precheck: {
        question: 'A ball is dropped from rest and air resistance is negligible. Which system has constant mechanical energy as it falls?',
        choices: ['The ball–Earth system', 'The ball alone', 'Earth alone', 'No system: the ball speeds up, so energy is not conserved'],
        answer: 0,
        explanations: [
          'Correct. Gravity is internal to the ball–Earth system and no outside force does work, so K + U_g stays constant.',
          'Incorrect. For the ball alone, Earth is outside and does positive work, so the ball\'s energy (all kinetic) grows.',
          'Incorrect. Earth alone barely moves and doesn\'t contain the energy changes of the ball.',
          'Incorrect. Speeding up is energy moving from U_g to K; the total of the right system is constant.',
        ],
      },
      checkpoints: [
        {
          question: 'A 0.2 kg ball is thrown straight up at 8 m/s. Ignoring air resistance, how high does it rise?',
          choices: ['3.2 m', '6.4 m', '0.8 m', '0.64 m'],
          answer: 0,
          explanations: [
            'Correct. ½mv² = mgh, so h = v²/(2g) = 64/20 = 3.2 m. The mass cancels.',
            'Incorrect. That drops the ½ from the kinetic energy.',
            'Incorrect. That is v/g, the time to the top in seconds, not the height.',
            'Incorrect. That divides ½mv² by g instead of by mg; the mass cancels from ½mv² = mgh.',
          ],
        },
        {
          question: 'A 60 kg skier starts from rest 20 m above the bottom of a slope and reaches the bottom at 18 m/s. How much mechanical energy was dissipated?',
          choices: ['2,280 J', '9,720 J', '12,000 J', '21,720 J'],
          answer: 0,
          explanations: [
            'Correct. mgh = (60)(10)(20) = 12,000 J and ½mv² = ½(60)(18)² = 9,720 J; the difference, 2,280 J, became thermal energy.',
            'Incorrect. That is the kinetic energy at the bottom, not the energy lost.',
            'Incorrect. That is the starting gravitational energy, not the energy lost.',
            'Incorrect. That adds the two energies; the loss is their difference.',
          ],
        },
        {
          question: 'A block slides down a rough incline. For the block–Earth–incline system, which is true?',
          choices: [
            'Total energy is constant; mechanical energy decreases as thermal energy increases',
            'Mechanical energy is constant because gravity is conservative',
            'Total energy decreases because friction destroys energy',
            'Gravity does positive outside work on the system',
          ],
          answer: 0,
          explanations: [
            'Correct. Friction is inside this system, so it converts mechanical energy to thermal energy without changing the total.',
            'Incorrect. Gravity is conservative, but friction is not, so K + U falls.',
            'Incorrect. Energy is never destroyed; it is converted to thermal energy.',
            'Incorrect. Earth is inside this system, so gravity shows up as potential energy, not outside work.',
          ],
        },
      ],
      revisit:
        '$K_i + U_i + W_{ext} = K_f + U_f + \\Delta E_{th}$. No outside work and no friction → K + U constant. A one-object system ' +
        'has only K, and outside forces do work on it. Friction inside turns mechanical energy into thermal.',
    },
    {
      id: '3.5',
      ced: '3.5.A',
      title: 'Power',
      minutes: 6,
      summary:
        'Power is the rate at which energy is transferred or converted, measured in watts (joules per second). Average ' +
        'power is work divided by time, and a force along an object\'s velocity delivers power F∥v.',
      body: String.raw`### Rate of energy transfer

$$P_{avg} = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t}$$

Power is in **watts**: $1\ \text{W} = 1\ \text{J/s}$. Two people who lift the same box to the same shelf do the same work, but the one who does it faster delivers more power.

### Instantaneous power
A constant force with a component $F_\parallel$ along an object's velocity $v$ delivers power

$$P = F_\parallel\, v$$

${steps({
  title: 'A 500 kg elevator rises 20 m at constant speed in 10 s. What average power does the motor supply?',
  steps: [
    { title: 'Work done against gravity', body: 'Constant speed means $\\Delta K = 0$, so the motor supplies $mg\\Delta y = (500)(10)(20) = 100{,}000\\ \\text{J}$.' },
    { title: 'Divide by time', body: '$P = \\dfrac{100{,}000}{10} = 10{,}000\\ \\text{W} = 10\\ \\text{kW}$' },
    { title: 'Check with P = Fv', body: 'The cable pulls with $F = mg = 5000$ N at $v = 2$ m/s: $P = (5000)(2) = 10{,}000$ W.' },
  ],
  answer: 'P = 10 kW',
})}

An engine has a maximum power, so the force it can supply falls as speed rises: $F = P/v$. That is why a car accelerates hard from a stop but only gently at highway speed.

${graph({
  title: 'Force a constant-power engine can supply at speed v',
  x: [2, 40], y: [0, 30000],
  xLabel: 'speed v (m/s)', yLabel: 'force F (N)',
  curves: [{ expr: 'P*1000/x', label: 'F = P/v' }],
  params: { P: { min: 20, max: 120, value: 60, step: 10, label: 'engine power P (kW)' } },
})}`,
      blocks: [],
      precheck: {
        question: 'Two students carry identical boxes up the same stairs. Student A takes 10 s and student B takes 20 s. Which is true?',
        choices: [
          'They do the same work, and A delivers twice the power',
          'A does twice the work of B',
          'They deliver the same power because the work is the same',
          'B delivers more power because B works for longer',
        ],
        answer: 0,
        explanations: [
          'Correct. Work depends on force and distance, which match; power is work per time, and A takes half the time.',
          'Incorrect. Same box, same height: the work is the same. Only the time differs.',
          'Incorrect. Power divides the work by the time, and the times differ.',
          'Incorrect. Spreading the same work over more time means less power.',
        ],
      },
      checkpoints: [
        {
          question: 'A 70 kg student runs up a flight of stairs 3 m high in 5 s. What average power does the student deliver against gravity?',
          choices: ['420 W', '42 W', '2,100 W', '10,500 W'],
          answer: 0,
          explanations: [
            'Correct. W = mgh = (70)(10)(3) = 2,100 J, and P = 2,100/5 = 420 W.',
            'Incorrect. That leaves out g = 10 m/s².',
            'Incorrect. That is the work in joules; it still needs dividing by the 5 s.',
            'Incorrect. That multiplies by the time instead of dividing.',
          ],
        },
        {
          question: 'A car cruises at a steady 25 m/s while air and road resistance total 600 N. What power must the engine deliver?',
          choices: ['15,000 W', '24 W', '600 W', '0 W, because the car isn\'t accelerating'],
          answer: 0,
          explanations: [
            'Correct. At constant speed the engine\'s forward force equals 600 N, so P = Fv = (600)(25) = 15,000 W.',
            'Incorrect. That divides force by speed; power multiplies them.',
            'Incorrect. That is the force in newtons, not the power.',
            'Incorrect. The net work is zero, but the engine still does positive work to replace what resistance removes.',
          ],
        },
      ],
      revisit:
        '$P_{avg} = W/\\Delta t = \\Delta E/\\Delta t$, in watts (J/s). Instantaneous P = F∥v. Same work faster means more power. At constant ' +
        'speed against resistance, P = (resistance) × v.',
    },
  ],
};

export default pack;
