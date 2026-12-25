/**
 * AP Calculus AB Unit 4: Contextual Applications of Differentiation — study
 * pack. BC Unit 4 is the same CED topics, so packs/index.js serves this file
 * for both with BC's subject, slug and weighting.
 *
 * Written against the AP Calculus AB and BC CED (topics 4.1–4.7, CHA-3.A–3.F
 * and LIM-4.A) and checked by hand; every rate, estimate and limit below was
 * recomputed. The CED excludes indeterminate forms other than 0/0 and ∞/∞, so
 * ∞ − ∞, 0·∞ and the exponential forms are left out, and so are differentials
 * (dy = f′(x) dx), which it doesn't name. Dan McCreary's "Calculus" chapters
 * 13–15 (CC BY-NC-SA 4.0) were used for example order, and its MicroSims are
 * the idea behind related-rates-lab, particle-lab and linearization-lab; see
 * `credits`. Import-free for scripts/prerender.mjs.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-calculus-ab/unit-4',
  subject: 'AP Calculus AB',
  unit: 'Unit 4: Contextual Applications of Differentiation',
  examWeight: '10–15% of the AB exam',
  intro:
    'You can now differentiate almost anything. This unit is about what the answer means: how fast a tank drains, when a particle turns around, ' +
    'how one changing length drives another, and how a tangent line estimates values and settles limits.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Calculus',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/calculus/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'Chapters 13–15 used for example order; the related rates, particle and tangent line simulations are rebuilt from its MicroSim ideas.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: 'CHA-3.A',
      title: 'Interpreting the Meaning of the Derivative in Context',
      minutes: 6,
      summary: String.raw`$f'(a)$ is the instantaneous rate of change of $f$ at $x = a$. Its unit is the unit of $f$ divided by the unit of $x$. A full interpretation names the time, the quantity, the direction, the size and the units.`,
      body: String.raw`### What the number says
Let $H(t)$ be the temperature of a cup of coffee, in °C, $t$ minutes after it is poured. Suppose $H(5) = 62$ and $H'(5) = -4.2$.

- $H(5) = 62$: after 5 minutes the coffee **is** 62 °C.
- $H'(5) = -4.2$: at 5 minutes the temperature **is falling at a rate of** 4.2 °C per minute.

### Units

$$\text{unit of } f'(x) = \frac{\text{unit of } f}{\text{unit of } x}$$

The second derivative divides by the unit of $x$ again. $H''(5) = 0.4$ is in °C per minute per minute: the rate $H'$ is increasing, so the coffee is still cooling, but less quickly.

### Write the full sentence
Graders look for four things.
1. **When:** "At $t = 5$ minutes"
2. **What:** "the temperature of the coffee"
3. **Direction and size:** "is decreasing at a rate of 4.2"
4. **Units:** "degrees Celsius per minute"

If you write "decreasing", drop the minus sign. "Decreasing at a rate of −4.2" says it twice.

### Two common mistakes
- **"The coffee cools 4.2 degrees in the fifth minute."** That describes a change over an interval. $H'(5)$ is the rate at one instant.
- **Mixing up $H$ and $H'$.** $H'(5) = -4.2$ says nothing about how hot the coffee is.

${graph({
  title: 'Coffee cooling, and its rate at t = a',
  x: [0, 30], y: [0, 100], xLabel: 'minutes', yLabel: 'temperature (°C)',
  curves: [
    { expr: '20 + 70*exp(-0.1*x)', label: 'H(t)' },
    { expr: '20 + 70*exp(-0.1*a) - 7*exp(-0.1*a)*(x - a)', label: "tangent, slope H'(a)" },
  ],
  params: { a: { min: 0, max: 25, value: 5, step: 1, label: 'time a (minutes)' } },
})}

Move $a$ to the right. The tangent gets flatter: the coffee cools more slowly as it nears room temperature.`,
      blocks: [],
      precheck: {
        question: String.raw`$G(t)$ is the number of gallons in a tank $t$ hours after noon. What are the units of $G'(3)$?`,
        choices: ['Gallons per hour', 'Gallons', 'Hours per gallon', 'Gallons per hour per hour'],
        answer: 0,
        explanations: [
          'Correct. The unit of the output (gallons) divided by the unit of the input (hours).',
          'Incorrect. Gallons is the unit of G(3), the amount itself.',
          'Incorrect. That is upside down: divide the unit of G by the unit of t.',
          'Incorrect. That is the unit of the second derivative, G″(3).',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$P(t)$ is the number of people in a stadium $t$ minutes after the gates open, and $P'(20) = 150$. Which statement interprets this correctly?`,
          choices: [
            'At 20 minutes, the number of people is increasing at a rate of 150 people per minute.',
            'At 20 minutes, there are 150 people in the stadium.',
            'In the first 20 minutes, 150 people entered the stadium.',
            'Over the first 20 minutes, an average of 150 people entered per minute.',
          ],
          answer: 0,
          explanations: [
            'Correct. It gives the time, the quantity, the direction, the rate and the units.',
            'Incorrect. That would be P(20) = 150. The derivative is a rate, not an amount.',
            'Incorrect. That would be P(20) − P(0) = 150, a change over an interval.',
            'Incorrect. That is an average rate of change; P′(20) is the rate at the single instant t = 20.',
          ],
        },
        {
          question: String.raw`$W(d)$ is the water pressure, in atmospheres, at a depth of $d$ meters. What does $W'(30) = 0.1$ mean?`,
          choices: [
            'At a depth of 30 meters, pressure is increasing at 0.1 atmosphere per meter of depth.',
            'At a depth of 30 meters, pressure is increasing at 0.1 atmosphere per second.',
            'At a depth of 30 meters, the pressure is 0.1 atmosphere.',
            'At a depth of 0.1 meter, the pressure is 30 atmospheres.',
          ],
          answer: 0,
          explanations: [
            'Correct. The input is depth, so the rate is per meter, not per unit of time.',
            'Incorrect. Not every rate is a rate per time. The input here is depth in meters.',
            'Incorrect. That would be W(30) = 0.1.',
            'Incorrect. That swaps the input and output and reads the derivative as a value of W.',
          ],
        },
      ],
      revisit: String.raw`$f'(a)$ is the rate at the instant $x = a$, in units of $f$ per unit of $x$. Say when, what, increasing or decreasing, how fast, and the units. It is not an amount and not a change over an interval.`,
    },
    {
      id: '4.2',
      ced: 'CHA-3.B',
      title: 'Straight-Line Motion: Position, Velocity, and Acceleration',
      minutes: 9,
      summary: String.raw`For a particle on a line, $v(t) = x'(t)$ and $a(t) = v'(t) = x''(t)$. The sign of $v$ gives the direction and speed is $\lvert v \rvert$. The particle speeds up when $v$ and $a$ have the same sign and slows down when they have opposite signs.`,
      body: String.raw`### Three functions, two derivatives

$$v(t) = x'(t)$$

$$a(t) = v'(t) = x''(t)$$

### Reading velocity
- $v(t) > 0$: moving right (or up).
- $v(t) < 0$: moving left (or down).
- $v(t) = 0$: at rest.
- **Changes direction** where $v$ changes sign. $v = 0$ alone is not enough: with $v(t) = (t - 2)^2$ the particle stops at $t = 2$, then keeps going the same way.

### Speed

$$\text{speed} = \lvert v(t) \rvert$$

A velocity of $-8$ is faster than a velocity of $5$.

### Speeding up or slowing down
Compare the signs of $v$ and $a$ at that time.
- **Same sign:** speeding up.
- **Opposite signs:** slowing down.

Positive acceleration does not always mean speeding up. If $v = -6$ and $a = 2$, the velocity is climbing toward 0, so the particle is slowing down.

${steps({
  title: 'x(t) = t³ − 6t² + 9t, for t ≥ 0',
  steps: [
    { title: 'Velocity', body: "$v(t) = x'(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$" },
    { title: 'At rest', body: '$v(t) = 0$ at $t = 1$ and $t = 3$.' },
    { title: 'Direction', body: 'Test one point in each interval: $v(0) = 9$, $v(2) = -3$, $v(4) = 9$. The particle moves right, then left on $1 < t < 3$, then right. It changes direction at both times.' },
    { title: 'Acceleration', body: "$a(t) = v'(t) = 6t - 12$" },
    { title: 'Speeding up at t = 2.5?', body: '$v(2.5) = -2.25$ and $a(2.5) = 3$. Opposite signs, so it is slowing down.' },
  ],
  answer: 'Moves left on 1 < t < 3; slowing down at t = 2.5',
})}

### See it move
Play the motion from the worked example. Watch the arrows: when they point the same way, the particle gets faster. Then stop at $t = 2$, where $a = 0$ and the particle is at its fastest leftward speed.`,
      blocks: [{ type: 'sim', sim: 'particle-lab', props: { preset: 'cubic' } }],
      precheck: {
        question: String.raw`A particle's position is $x(t) = t^3 - 2t$. What is its velocity at $t = 2$?`,
        choices: ['10', '4', '12', '2'],
        answer: 0,
        explanations: [
          String.raw`Correct. $v(t) = 3t^2 - 2$, so $v(2) = 12 - 2 = 10$.`,
          'Incorrect. That is the position, x(2) = 8 − 4.',
          'Incorrect. That is the acceleration, a(2) = 6(2).',
          'Incorrect. That is the average velocity from t = 0 to t = 2, not the velocity at t = 2.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`At $t = 3$, a particle has velocity $v(3) = -4$ and acceleration $a(3) = -2$. Which is true at $t = 3$?`,
          choices: [
            'It is moving left and speeding up.',
            'It is moving left and slowing down.',
            'It is moving right and slowing down.',
            'It is moving right and speeding up.',
          ],
          answer: 0,
          explanations: [
            'Correct. Negative velocity means left. Velocity and acceleration have the same sign, so the speed is increasing.',
            'Incorrect. Negative acceleration does not mean slowing down. Here it makes a negative velocity more negative.',
            'Incorrect. The sign of v gives the direction, and v is negative.',
            'Incorrect. The speed is increasing, but a negative velocity means the particle moves left.',
          ],
        },
        {
          question: String.raw`A particle moves with velocity $v(t) = t^2 - 5t + 4$ for $t \geq 0$. When is it moving left?`,
          choices: [String.raw`$1 < t < 4$`, String.raw`$0 \leq t < 1$ and $t > 4$`, String.raw`$0 \leq t < 2.5$`, String.raw`$t > 2.5$`],
          answer: 0,
          explanations: [
            String.raw`Correct. $v(t) = (t - 1)(t - 4)$ is negative only between its zeros.`,
            'Incorrect. That is where v is positive, so the particle moves right.',
            'Incorrect. That is where the acceleration 2t − 5 is negative. Direction comes from the sign of v.',
            'Incorrect. That is where the acceleration is positive. Direction comes from the sign of v.',
          ],
        },
      ],
      revisit: String.raw`$v = x'$, $a = v'$. Direction: sign of $v$. Turns around where $v$ changes sign. Speed: $\lvert v \rvert$. Same signs of $v$ and $a$: speeding up. Opposite signs: slowing down.`,
    },
    {
      id: '4.3',
      ced: 'CHA-3.C',
      title: 'Rates of Change in Applied Contexts Other Than Motion',
      minutes: 6,
      summary: String.raw`The same ideas work for any changing quantity: volume, population, cost, temperature. Decide whether the question asks for an amount, a rate, or how a rate is changing, then use $f$, $f'$ or $f''$.`,
      body: String.raw`### Which function answers the question?
- **How much?** Evaluate $f$.
- **How fast is it changing?** Evaluate $f'$.
- **Is the rate itself increasing or decreasing?** Look at $f''$.

${steps({
  title: 'A draining tank: V(t) = 500(1 − t/20)² gallons, 0 ≤ t ≤ 20 minutes',
  steps: [
    { title: 'The question asks for a rate at t = 8', body: "So find $V'(8)$, not $V(8)$." },
    { title: 'Chain rule', body: "$V'(t) = 1000\\left(1 - \\frac{t}{20}\\right)\\left(-\\frac{1}{20}\\right) = -50\\left(1 - \\frac{t}{20}\\right)$" },
    { title: 'Substitute', body: "$V'(8) = -50(0.6) = -30$" },
    { title: 'Interpret', body: 'At $t = 8$ minutes, the volume of water is decreasing at a rate of 30 gallons per minute.' },
    { title: 'Is it draining faster or slower over time?', body: "$V''(t) = 2.5 > 0$, so $V'$ is increasing toward 0. The tank drains more and more slowly." },
  ],
  answer: 'V′(8) = −30 gallons per minute',
})}

### Rate in and rate out
Some problems give you two rates. If water enters at $E(t)$ and leaves at $L(t)$, the amount $A$ changes at

$$A'(t) = E(t) - L(t)$$

The amount is increasing when $E(t) > L(t)$. It does not matter whether $E$ itself is rising or falling. If water enters at 12 gallons per minute and leaves at 9, the tank is filling at 3 gallons per minute, even if the inflow is dropping.

### Rates that aren't per time
If $C(q)$ is the cost in dollars of making $q$ shirts, $C'(100) = 4$ means that at 100 shirts, cost is increasing at 4 dollars per shirt. That is close to the cost of making one more shirt.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'V(t) is the gallons in a tank after t minutes. What does each one measure?',
            buckets: ['An amount of water', 'A rate', 'How a rate is changing'],
            items: [
              { label: 'V(5)', bucket: 0, why: 'The function itself gives gallons.' },
              { label: 'V′(5)', bucket: 1, why: 'The first derivative is in gallons per minute.' },
              { label: 'V″(5)', bucket: 2, why: 'The second derivative is the rate of change of V′.' },
              { label: 'V(6) − V(5)', bucket: 0, why: 'A difference of two amounts is a number of gallons.' },
              { label: '(V(6) − V(2)) / (6 − 2)', bucket: 1, why: 'Gallons divided by minutes: an average rate of change.' },
              { label: '−3 gallons per minute', bucket: 1, why: 'Gallons per minute is the unit of a rate.' },
              { label: '0.5 gallons per minute per minute', bucket: 2, why: 'Dividing by minutes twice is the unit of V″.' },
            ],
          },
        },
      ],
      precheck: {
        question: String.raw`A colony has $P(t) = 200e^{0.5t}$ bacteria after $t$ hours. At what rate is it growing at $t = 0$?`,
        choices: ['100 bacteria per hour', '200 bacteria per hour', '0.5 bacteria per hour', '400 bacteria per hour'],
        answer: 0,
        explanations: [
          String.raw`Correct. $P'(t) = 100e^{0.5t}$, so $P'(0) = 100$.`,
          'Incorrect. 200 is P(0), the number of bacteria at the start.',
          'Incorrect. 0.5 is the constant in the exponent; the rate is 200(0.5).',
          'Incorrect. That divides 200 by 0.5; the chain rule multiplies by 0.5.',
        ],
      },
      checkpoints: [
        {
          question: 'Sand is added to a pile at 8 tons per hour while trucks remove it at 11 tons per hour. How is the amount of sand in the pile changing at that moment?',
          choices: ['Decreasing at 3 tons per hour', 'Increasing at 8 tons per hour', 'Increasing at 19 tons per hour', 'Increasing at 3 tons per hour'],
          answer: 0,
          explanations: [
            'Correct. Rate in minus rate out: 8 − 11 = −3.',
            'Incorrect. That ignores the sand being removed.',
            'Incorrect. Removal subtracts from the pile; it does not add.',
            'Incorrect. More sand leaves than arrives, so the pile is shrinking.',
          ],
        },
        {
          question: String.raw`$R(t)$ is the amount of a medicine in the blood, in milligrams, $t$ hours after a dose. At $t = 4$, $R'(4) = -6$ and $R''(4) = 2$. Which is true at $t = 4$?`,
          choices: [
            'The amount is decreasing, and it is decreasing more and more slowly.',
            'The amount is decreasing, and it is decreasing more and more quickly.',
            'The amount is increasing, because the second derivative is positive.',
            'The amount is −6 milligrams.',
          ],
          answer: 0,
          explanations: [
            'Correct. R′ is negative, so the amount falls. R″ is positive, so R′ is rising toward 0 and the fall is easing.',
            'Incorrect. That would need R″ to be negative, making R′ more negative.',
            'Incorrect. Whether the amount rises or falls comes from the sign of R′, which is negative.',
            'Incorrect. −6 is a rate in milligrams per hour, not an amount.',
          ],
        },
      ],
      revisit: String.raw`Amount: $f$. Rate: $f'$. Rate of the rate: $f''$. With inflow $E$ and outflow $L$, $A' = E - L$, and the amount rises when $E > L$.`,
    },
    {
      id: '4.4',
      ced: 'CHA-3.D',
      title: 'Introduction to Related Rates',
      minutes: 7,
      summary: String.raw`If quantities are linked by an equation and all change with time, differentiate the equation with respect to $t$. By the chain rule every changing variable brings its own rate, such as $\frac{dr}{dt}$. Products and quotients of changing variables need the product and quotient rules.`,
      body: String.raw`### Everything depends on time
A circle's area and radius are linked by $A = \pi r^2$. If the circle is growing, both $A$ and $r$ are functions of $t$. Differentiate both sides with respect to $t$:

$$\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}$$

The $\frac{dr}{dt}$ comes from the chain rule, exactly like the $\frac{dy}{dx}$ in implicit differentiation. The difference is that **every** variable gets a rate, because none of them is $t$.

### Practice the first step
- $x^2 + y^2 = z^2$ becomes $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 2z\frac{dz}{dt}$.
- $V = \frac{4}{3}\pi r^3$ becomes $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$.
- $V = s^3$ becomes $\frac{dV}{dt} = 3s^2\frac{ds}{dt}$.
- $x^2 + y^2 = 169$ becomes $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$. A constant has rate 0.

### When two changing variables are multiplied
Use the product rule. For a rectangle, $A = lw$ with both sides changing:

$$\frac{dA}{dt} = l\,\frac{dw}{dt} + w\,\frac{dl}{dt}$$

${steps({
  title: 'A rectangle: l = 8 growing at 3 cm/s, w = 5 shrinking at 2 cm/s',
  steps: [
    { title: 'Write the rates with signs', body: '$\\frac{dl}{dt} = 3$ and $\\frac{dw}{dt} = -2$. Shrinking means negative.' },
    { title: 'Product rule on A = lw', body: '$\\frac{dA}{dt} = l\\frac{dw}{dt} + w\\frac{dl}{dt}$' },
    { title: 'Substitute', body: '$8(-2) + 5(3) = -16 + 15 = -1$' },
  ],
  answer: 'The area is decreasing at 1 square cm per second',
})}

### A steady rate can drive an uneven one
Air enters the balloon at a constant rate. Play it and watch $\frac{dr}{dt}$. From $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$, the larger $r$ is, the smaller $\frac{dr}{dt}$ must be.`,
      blocks: [{ type: 'sim', sim: 'related-rates-lab', props: { preset: 'balloon' } }],
      precheck: {
        question: String.raw`$y = x^2$, where $x$ and $y$ both change with time. If $\frac{dx}{dt} = 3$, what is $\frac{dy}{dt}$ when $x = 5$?`,
        choices: ['30', '10', '6', '25'],
        answer: 0,
        explanations: [
          String.raw`Correct. $\frac{dy}{dt} = 2x\frac{dx}{dt} = 2(5)(3) = 30$.`,
          String.raw`Incorrect. That is $2x$, which is $\frac{dy}{dx}$; multiply by $\frac{dx}{dt} = 3$.`,
          String.raw`Incorrect. That is $2 \cdot 3$; the derivative of $x^2$ is $2x$, so the 5 is needed too.`,
          'Incorrect. That is the value of y, not its rate of change.',
        ],
      },
      checkpoints: [
        {
          question: 'A circular oil spill has a radius of 4 meters, and the radius is growing at 0.5 meter per minute. How fast is the area growing, in square meters per minute?',
          choices: [String.raw`$4\pi$`, String.raw`$8\pi$`, String.raw`$16\pi$`, String.raw`$\pi$`],
          answer: 0,
          explanations: [
            String.raw`Correct. $\frac{dA}{dt} = 2\pi r\frac{dr}{dt} = 2\pi(4)(0.5) = 4\pi$.`,
            String.raw`Incorrect. That is $2\pi r$ without the chain rule factor $\frac{dr}{dt} = 0.5$.`,
            String.raw`Incorrect. That is the area, $\pi r^2$, not its rate.`,
            String.raw`Incorrect. That is $2\pi\frac{dr}{dt}$; the factor $r = 4$ is missing.`,
          ],
        },
        {
          question: String.raw`A cylinder's volume is $V = \pi r^2 h$, and both $r$ and $h$ change with time. Which is $\frac{dV}{dt}$?`,
          choices: [
            String.raw`$2\pi rh\frac{dr}{dt} + \pi r^2\frac{dh}{dt}$`,
            String.raw`$2\pi r\frac{dr}{dt}\frac{dh}{dt}$`,
            String.raw`$2\pi rh\frac{dr}{dt}$`,
            String.raw`$\pi r^2\frac{dh}{dt}$`,
          ],
          answer: 0,
          explanations: [
            'Correct. Product rule on r² and h, with the chain rule on r².',
            'Incorrect. That multiplies the two derivatives; the product rule adds two terms.',
            'Incorrect. That treats h as a constant, but h is changing.',
            'Incorrect. That treats r as a constant, but r is changing.',
          ],
        },
      ],
      revisit: String.raw`Differentiate the linking equation with respect to $t$. Every changing variable brings its rate: $\frac{d}{dt}(r^2) = 2r\frac{dr}{dt}$. Products of changing variables need the product rule. Shrinking means a negative rate.`,
    },
    {
      id: '4.5',
      ced: 'CHA-3.E',
      title: 'Solving Related Rates Problems',
      minutes: 10,
      summary: 'Draw and label, list the known and wanted rates, write an equation linking the quantities, differentiate with respect to t, and only then substitute the values at that instant. Finish with a sentence that has units.',
      body: String.raw`### The method
1. **Draw** the situation. Use letters for anything that changes and numbers only for true constants.
2. **List** the rates you know and the rate you want, with signs.
3. **Write an equation** linking the quantities: Pythagorean theorem, area or volume, similar triangles, or trigonometry.
4. **Differentiate** both sides with respect to $t$.
5. **Substitute** the values at that instant, then solve.
6. **Answer** in a sentence with units.

**Never substitute a changing value before step 4.** If you put $x = 5$ into $x^2 + y^2 = 169$ first, $x$ becomes a constant and its rate disappears.

${steps({
  title: 'A 13 ft ladder slides. Base moves out at 2 ft/s. How fast is the top falling when x = 5?',
  steps: [
    { title: 'Known and wanted', body: '$\\frac{dx}{dt} = 2$. Want $\\frac{dy}{dt}$ when $x = 5$.' },
    { title: 'Equation', body: '$x^2 + y^2 = 13^2$. The 13 never changes, so it can go in now.' },
    { title: 'Differentiate', body: '$2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$' },
    { title: 'Find the missing length', body: 'When $x = 5$, $y = \\sqrt{169 - 25} = 12$.' },
    { title: 'Substitute and solve', body: '$2(5)(2) + 2(12)\\frac{dy}{dt} = 0$, so $\\frac{dy}{dt} = -\\frac{5}{6}$' },
  ],
  answer: 'When the base is 5 ft from the wall, the top is sliding down at 5/6 ft/s',
})}

### Cones: remove the extra variable first
A cone's volume uses both $r$ and $h$. If you only know about $h$, use similar triangles to write $r$ in terms of $h$ before differentiating.

${steps({
  title: 'A cone tank 12 ft tall, 4 ft top radius, fills at 6 ft³/min. How fast is depth rising at h = 6?',
  steps: [
    { title: 'Similar triangles', body: '$\\frac{r}{h} = \\frac{4}{12}$, so $r = \\frac{h}{3}$ at every depth.' },
    { title: 'Volume in one variable', body: '$V = \\frac{1}{3}\\pi\\left(\\frac{h}{3}\\right)^2 h = \\frac{\\pi h^3}{27}$' },
    { title: 'Differentiate', body: '$\\frac{dV}{dt} = \\frac{\\pi h^2}{9}\\frac{dh}{dt}$' },
    { title: 'Substitute', body: '$6 = \\frac{36\\pi}{9}\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt}$' },
    { title: 'Solve', body: '$\\frac{dh}{dt} = \\frac{6}{4\\pi} = \\frac{3}{2\\pi} \\approx 0.477$' },
  ],
  answer: 'When the water is 6 ft deep, it is rising at about 0.477 ft/min',
})}

### Watch the rates
The simulation uses these same two problems. Set the ladder to $x = 5$, then $x = 12$: the base speed never changes, but the top goes from 0.83 ft/s to 4.8 ft/s. Then switch to the cone and check $h = 6$.`,
      blocks: [{ type: 'sim', sim: 'related-rates-lab', props: { preset: 'ladder' } }],
      precheck: {
        question: 'A 10 ft ladder leans on a wall. Its base slides away from the wall at 1 ft/s. How fast is the height of its top changing when the base is 6 ft from the wall?',
        choices: ['−3/4 ft/s', '3/4 ft/s', '−4/3 ft/s', '−1 ft/s'],
        answer: 0,
        explanations: [
          String.raw`Correct. $y = 8$, and $2(6)(1) + 2(8)\frac{dy}{dt} = 0$ gives $\frac{dy}{dt} = -\frac{6}{8}$.`,
          'Incorrect. The size is right, but the height is decreasing, so its rate is negative.',
          'Incorrect. That uses y/x; solving the equation gives −x/y.',
          'Incorrect. The top does not move at the same rate as the base; the rates are linked by −x/y.',
        ],
      },
      checkpoints: [
        {
          question: 'Two cars leave the same intersection. One drives east at 30 mph and the other north at 40 mph. How fast is the distance between them growing when the first is 3 miles east and the second is 4 miles north?',
          choices: ['50 mph', '70 mph', '35 mph', '250 mph'],
          answer: 0,
          explanations: [
            String.raw`Correct. $z = 5$ and $z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt} = 90 + 160 = 250$, so $\frac{dz}{dt} = 50$.`,
            'Incorrect. The speeds are at right angles, so they do not simply add.',
            'Incorrect. That averages the two speeds; use the Pythagorean theorem and differentiate it.',
            String.raw`Incorrect. That is $z\frac{dz}{dt}$; divide by $z = 5$.`,
          ],
        },
        {
          question: String.raw`A balloon rises straight up at 5 m/s from a point 100 m away from an observer. $\theta$ is the angle of elevation, so $\tan\theta = \frac{h}{100}$. How fast is $\theta$ changing, in radians per second, when $h = 100$ m?`,
          choices: ['0.025', '0.05', '0.1', '2.5'],
          answer: 0,
          explanations: [
            String.raw`Correct. $\sec^2\theta\,\frac{d\theta}{dt} = \frac{1}{100}(5) = 0.05$. At $h = 100$, $\theta = \frac{\pi}{4}$ and $\sec^2\theta = 2$, so $\frac{d\theta}{dt} = 0.025$.`,
            String.raw`Incorrect. That is $\frac{1}{100}\frac{dh}{dt}$; still divide by $\sec^2\theta = 2$.`,
            String.raw`Incorrect. That multiplies by $\sec^2\theta$ instead of dividing.`,
            String.raw`Incorrect. That drops the $\frac{1}{100}$ from $\frac{h}{100}$.`,
          ],
        },
      ],
      revisit: String.raw`Draw, list rates with signs, write an equation, differentiate with respect to $t$, then substitute. Constants can go in early; changing values can't. For a cone, use similar triangles to remove $r$ first.`,
    },
    {
      id: '4.6',
      ced: 'CHA-3.F',
      title: 'Local Linearity and Linearization',
      minutes: 8,
      summary: String.raw`Near $x = a$, a differentiable function is almost its tangent line, so $f(x) \approx f(a) + f'(a)(x - a)$. If the curve is concave up near $a$ the tangent line gives an underestimate; if concave down, an overestimate.`,
      body: String.raw`### The tangent line as an estimate
Zoom in far enough on a differentiable curve and it looks straight. That straight line is the tangent. Its equation, solved for $y$, is the **linearization** of $f$ at $a$:

$$L(x) = f(a) + f'(a)(x - a)$$

For $x$ near $a$, $f(x) \approx L(x)$. The farther $x$ is from $a$, the less you should trust it.

${steps({
  title: 'Estimate √4.1 without a calculator',
  steps: [
    { title: 'Pick a nearby point you know', body: '$f(x) = \\sqrt{x}$ and $a = 4$, so $f(4) = 2$.' },
    { title: 'Slope there', body: "$f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(4) = \\frac{1}{4}$." },
    { title: 'Linearization', body: '$L(x) = 2 + \\frac{1}{4}(x - 4)$' },
    { title: 'Evaluate', body: '$L(4.1) = 2 + \\frac{1}{4}(0.1) = 2.025$' },
    { title: 'Over or under?', body: '$\\sqrt{x}$ is concave down, so its tangent line lies above it: an overestimate. The true value is about $2.0248$.' },
  ],
  answer: '√4.1 ≈ 2.025, a slight overestimate',
})}

### Overestimate or underestimate
- **Concave up** near $a$ ($f'' > 0$): the curve bends up away from the line, so the line is **below** the curve. Underestimate.
- **Concave down** near $a$ ($f'' < 0$): the line is **above** the curve. Overestimate.

Concavity decides this, not whether $f$ is increasing or decreasing. On the exam, justify it with the sign of $f''$ on the interval between $a$ and $x$.

### Try it
Start with $\sqrt{x}$ at $a = 4$. Move $x$ away from 4 and watch the error grow. Switch to $e^x$, where the estimate becomes too low. Then zoom in to see the curve turn into its tangent.`,
      blocks: [{ type: 'sim', sim: 'linearization-lab', props: { preset: 'root' } }],
      precheck: {
        question: String.raw`What is the linearization of $f(x) = x^3$ at $x = 2$?`,
        choices: [String.raw`$L(x) = 8 + 12(x - 2)$`, String.raw`$L(x) = 12 + 8(x - 2)$`, String.raw`$L(x) = 8 + 12x$`, String.raw`$L(x) = 8 + 3x^2(x - 2)$`],
        answer: 0,
        explanations: [
          String.raw`Correct. $f(2) = 8$ and $f'(2) = 3(2)^2 = 12$.`,
          'Incorrect. The value f(2) = 8 is the constant and the slope 12 multiplies (x − 2).',
          'Incorrect. The slope multiplies the distance from the point, x − 2, not x.',
          'Incorrect. The slope must be the number f′(2); leaving 3x² in makes it no longer a line.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$f(2) = 5$ and $f'(2) = -3$. Use the tangent line at $x = 2$ to estimate $f(2.1)$.`,
          choices: ['4.7', '5.3', '2', '4.97'],
          answer: 0,
          explanations: [
            String.raw`Correct. $5 + (-3)(0.1) = 4.7$.`,
            'Incorrect. The slope is negative, so the estimate is below 5.',
            'Incorrect. That moves a full unit along the line, to x = 3; the step is only 0.1.',
            'Incorrect. The step from 2 to 2.1 is 0.1, not 0.01.',
          ],
        },
        {
          question: String.raw`$f(3) = 7$, $f'(3) = 2$ and $f''(x) > 0$ for all $x$. What does the tangent line at $x = 3$ give for $f(3.2)$, and how does it compare with the true value?`,
          choices: ['7.4, an underestimate', '7.4, an overestimate', '7.2, an underestimate', '9, an overestimate'],
          answer: 0,
          explanations: [
            String.raw`Correct. $7 + 2(0.2) = 7.4$, and $f'' > 0$ means the curve lies above its tangent line.`,
            'Incorrect. The value is right, but a concave up curve lies above its tangent line, so the line is too low.',
            'Incorrect. That adds the step 0.2 without multiplying by the slope 2.',
            'Incorrect. That adds the whole slope, as if the step were 1.',
          ],
        },
      ],
      revisit: String.raw`$L(x) = f(a) + f'(a)(x - a)$ for $x$ near $a$. $f'' > 0$: tangent line below the curve, underestimate. $f'' < 0$: above, overestimate. Increasing or decreasing doesn't matter.`,
    },
    {
      id: '4.7',
      ced: 'LIM-4.A',
      title: "Using L'Hospital's Rule",
      minutes: 8,
      summary: String.raw`If $\lim \frac{f(x)}{g(x)}$ has the form $\frac{0}{0}$ or $\frac{\infty}{\infty}$, it equals $\lim \frac{f'(x)}{g'(x)}$ when that limit exists or is infinite. Check the form first, and differentiate the top and bottom separately.`,
      body: String.raw`### Indeterminate forms
If the top and bottom of a fraction both go to 0, or both go to infinity, the limit could be anything. These are the **indeterminate forms** $\frac{0}{0}$ and $\frac{\infty}{\infty}$. They are the only two on the exam.

### The rule
If $\lim_{x \to a} \frac{f(x)}{g(x)}$ is one of those forms, then

$$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$

as long as the limit on the right exists or is infinite. It also works for one-sided limits and as $x \to \pm\infty$.

This is **not** the quotient rule. Differentiate the top, differentiate the bottom, and keep the fraction bar.

### Why it works for 0/0
Near $a$, each function is close to its tangent line. When $f(a) = g(a) = 0$, those lines are $f'(a)(x - a)$ and $g'(a)(x - a)$. The $(x - a)$ cancels and the ratio of slopes is left.

${graph({
  title: 'sin(kx)/(mx) and the ratio of derivatives',
  x: [-3, 3], y: [-4, 4],
  curves: [
    { expr: 'sin(k*x)/(m*x)', label: 'f/g = sin(kx)/(mx)' },
    { expr: 'k*cos(k*x)/m', label: "f'/g' = k cos(kx)/m" },
  ],
  params: {
    k: { min: 1, max: 4, value: 3, step: 1, label: 'k' },
    m: { min: 1, max: 4, value: 2, step: 1, label: 'm' },
  },
})}

The two curves are different functions, but they meet at $x = 0$ at the height $\frac{k}{m}$. That is the limit.

${steps({
  title: 'Find the limit of (eˣ − 1 − x)/x² as x → 0',
  steps: [
    { title: 'Check the form', body: '$\\lim_{x \\to 0}(e^x - 1 - x) = 0$ and $\\lim_{x \\to 0} x^2 = 0$.' },
    { title: 'Differentiate top and bottom', body: '$\\lim_{x \\to 0}\\frac{e^x - 1}{2x}$' },
    { title: 'Check again', body: 'Top and bottom still go to 0, so the rule applies again.' },
    { title: 'Differentiate again', body: '$\\lim_{x \\to 0}\\frac{e^x}{2} = \\frac{1}{2}$' },
  ],
  answer: 'The limit is 1/2',
})}

### Infinity over infinity

$$\lim_{x \to \infty} \frac{\ln x}{x} = \lim_{x \to \infty} \frac{1/x}{1} = 0$$

Both $\ln x$ and $x$ grow without bound, but $x$ grows much faster.

### What to write on the exam
Show the two limits separately: "$\lim_{x \to 0} f(x) = 0$ and $\lim_{x \to 0} g(x) = 0$, so L'Hospital's Rule applies." Don't write that a limit "equals $\frac{0}{0}$"; that is a form, not a value.

### Always check first
$\lim_{x \to 0} \frac{x^2 + 2}{x + 1}$ is just $\frac{2}{1} = 2$. Using the rule there gives $\frac{2x}{1} \to 0$, which is wrong.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which form does each limit have?',
            buckets: ['0/0', '∞/∞', 'Neither: rule not allowed'],
            items: [
              { label: '(x² − 9)/(x − 3) as x → 3', bucket: 0, why: 'Top: 9 − 9 = 0. Bottom: 3 − 3 = 0.' },
              { label: 'sin(5x)/x as x → 0', bucket: 0, why: 'sin 0 = 0 over 0. The limit is 5.' },
              { label: 'ln x / (x − 1) as x → 1', bucket: 0, why: 'ln 1 = 0 and 1 − 1 = 0. The limit is 1.' },
              { label: 'eˣ/x² as x → ∞', bucket: 1, why: 'Both grow without bound. After using the rule twice, the limit is ∞.' },
              { label: '(2x + 1)/(x − 5) as x → ∞', bucket: 1, why: 'Both grow without bound. The limit is 2.' },
              { label: 'cos x / x² as x → 0', bucket: 2, why: 'The top goes to 1, not 0. The limit is ∞ without the rule.' },
              { label: 'x²/eˣ as x → 0', bucket: 2, why: 'The top goes to 0 and the bottom to 1, so the limit is 0.' },
            ],
          },
        },
      ],
      precheck: {
        question: String.raw`$\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4} =$`,
        choices: ['3', '3/2', '2', 'The limit does not exist'],
        answer: 0,
        explanations: [
          String.raw`Correct. The form is $\frac{0}{0}$, and $\frac{3x^2}{2x} \to \frac{12}{4} = 3$.`,
          String.raw`Incorrect. $\frac{3x^2}{2x} = \frac{3x}{2}$; still substitute $x = 2$.`,
          'Incorrect. That divides 8 by 4 as if the constants could be split off; the form is 0/0.',
          'Incorrect. 0/0 does not mean there is no limit; it means more work is needed.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$\lim_{x \to 0} \frac{1 - \cos x}{x^2} =$`,
          choices: ['1/2', '0', '1', 'The limit does not exist'],
          answer: 0,
          explanations: [
            String.raw`Correct. $\frac{0}{0}$ gives $\frac{\sin x}{2x}$, still $\frac{0}{0}$, then $\frac{\cos x}{2} \to \frac{1}{2}$.`,
            'Incorrect. After one step, sin x/(2x) is still 0/0; a top of 0 alone does not make the limit 0.',
            'Incorrect. sin x/x goes to 1, but the bottom is 2x, so the limit is half of that.',
            'Incorrect. The form is 0/0, so the rule applies; use it twice.',
          ],
        },
        {
          question: String.raw`$\lim_{x \to 0} \frac{x^2 + 6}{x + 3} =$`,
          choices: ['2', '0', '6', 'The limit does not exist'],
          answer: 0,
          explanations: [
            String.raw`Correct. The form is $\frac{6}{3}$, which is not indeterminate, so substitute directly.`,
            String.raw`Incorrect. That uses L'Hospital's Rule to get $\frac{2x}{1}$, but the form is $\frac{6}{3}$, so the rule isn't allowed.`,
            'Incorrect. Divide by the bottom, which goes to 3.',
            'Incorrect. The bottom goes to 3, not 0, so direct substitution works.',
          ],
        },
      ],
      revisit: String.raw`Only for $\frac{0}{0}$ or $\frac{\infty}{\infty}$: replace $\frac{f}{g}$ with $\frac{f'}{g'}$, top and bottom separately. Check the form before each use, and show both limits.`,
    },
  ],
};

export default pack;
