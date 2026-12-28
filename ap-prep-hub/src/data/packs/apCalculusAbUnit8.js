/**
 * AP Calculus AB and BC Unit 8: Applications of Integration — study pack. The default export is AB. `bc` is BC's version: the same
 * lessons plus the BC-only topic 8.13 (arc length); packs/index.js merges it.
 *
 * Written against the AP Calculus AB and BC CED (topics 8.1–8.13, CHA-4.B to CHA-6.A). Every integral was worked by hand, and the
 * ones in the simulations are checked against numerical integration in components/study/areaVolumeLabs.test.js.
 * Simulations: average-lab (8.1, from Dan McCreary's "Average Value" MicroSim), particle-lab (8.2), area-between-lab (8.4–8.6),
 * cross-section-lab (8.7–8.8), revolve-lab (8.9–8.12), arc-length-lab (8.13). Import-free for scripts/prerender.mjs.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const sections = [
  {
    id: '8.1',
    ced: 'CHA-4.B',
    title: 'The Average Value of a Function',
    minutes: 7,
    summary: 'The average value of f on [a, b] is its integral divided by the width of the interval. It is the height of a rectangle that has the same area as the region under the curve.',
    body: R`### The formula

$$f_{avg} = \frac{1}{b-a}\int_a^b f(x)\,dx$$

To average five test scores, you add them and divide by 5. A function has infinitely many values, so you **integrate** and divide by the **width**.

${steps({
  title: 'Find the average value of f(x) = 3x² on [1, 3].',
  steps: [
    { title: 'Integrate', body: R`$\int_1^3 3x^2\,dx = \left[x^3\right]_1^3 = 27 - 1 = 26$` },
    { title: 'Divide by the width', body: R`$b - a = 2$, so $\frac{26}{2} = 13$` },
    { title: 'Check', body: R`$f$ goes from 3 to 27 here, so 13 is possible.` },
  ],
  answer: '13',
})}

### A picture
A rectangle on $[a, b]$ with height $f_{avg}$ has the **same area** as the region under $f$.

### Average value or average rate of change?
These two sound the same. The exam often offers both.

| | Formula | Units |
|---|---|---|
| **average value** of $f$ | $\frac{1}{b-a}\int_a^b f(x)\,dx$ | the units of $f$ |
| **average rate of change** of $f$ | $\frac{f(b)-f(a)}{b-a}$ | units of $f$ per unit of $x$ |

Look at what you are **given**. If you have velocity and need the average velocity, integrate. If you have position, use the difference.

### The value is reached
If $f$ is **continuous**, there is at least one $c$ in $(a, b)$ with $f(c) = f_{avg}$. For $3x^2$ on $[1, 3]$, solve $3c^2 = 13$ and get $c \approx 2.08$.`,
    blocks: [sim('average-lab', 'arch')],
    precheck: ask('What is the average value of f(x) = x² on [0, 6]?',
      ['12', 'The integral is 72, and 72/6 = 12.'],
      ['72', 'This is the integral. Divide by the width, 6.'],
      ['18', 'This is the average of f(0) and f(6). It works only for straight lines.'],
      ['6', 'This is the average rate of change, 36/6.']),
    checkpoints: [
      ask('The average value of f on [2, 7] is 4. What is the integral of f from 2 to 7?',
        ['20', 'Average value times width: 4 · 5.'],
        ['4', 'This is the average value. The width is 5.'],
        ['0.8', 'Multiply by the width. Don’t divide again.'],
        ['28', 'The width is 7 − 2 = 5, not 7.']),
      ask('T(t) is the temperature in °F at t hours. Which expression gives the average temperature from t = 0 to t = 12?',
        [R`$\frac{1}{12}\int_0^{12} T(t)\,dt$`, 'It integrates the temperature and divides by 12 hours.'],
        [R`$\frac{T(12) - T(0)}{12}$`, 'This is the average rate of change, in °F per hour.'],
        [R`$\frac{T(0) + T(12)}{2}$`, 'This uses only two moments.'],
        [R`$\frac{1}{12}\int_0^{12} T'(t)\,dt$`, 'This integrates the rate, so it is the average rate of change.']),
    ],
    revisit: 'Average value is the integral divided by the width. It is the height of the rectangle with the same area. Average rate of change is the difference of two values divided by the width. A continuous function reaches its average value somewhere.',
  },
  {
    id: '8.2',
    ced: 'CHA-4.C',
    title: 'Position, Velocity and Distance',
    minutes: 8,
    summary: 'The integral of velocity is displacement: how far the particle ends up from where it started. The integral of speed is total distance. They differ when the particle turns around.',
    body: R`### Three integrals

| You want | Integrate |
|---|---|
| **displacement** (change in position) | $\int_a^b v(t)\,dt$ |
| **total distance** | $\int_a^b \left\lvert v(t) \right\rvert dt$ |
| **position** at time $b$ | $x(a) + \int_a^b v(t)\,dt$ |

The same idea works one level up: $v(b) = v(a) + \int_a^b a(t)\,dt$.

### Distance by hand
1. Solve $v(t) = 0$ to find where the particle may turn.
2. Integrate $v$ on each piece.
3. Make every piece **positive**, then add.

${steps({
  title: 'v(t) = 3t² − 12t + 9 and x(0) = 2. Find the displacement, the position at t = 4 and the distance on [0, 4].',
  steps: [
    { title: 'Antiderivative', body: R`$\int v\,dt = t^3 - 6t^2 + 9t$` },
    { title: 'Displacement', body: R`At $t = 4$: $64 - 96 + 36 = 4$. At $t = 0$: 0. The displacement is 4.` },
    { title: 'Position', body: R`$x(4) = 2 + 4 = 6$` },
    { title: 'Turning points', body: R`$3(t-1)(t-3) = 0$, so $t = 1$ and $t = 3$.` },
    { title: 'Distance', body: R`The pieces are $4$, $-4$ and $4$. Their sizes add to $12$.` },
  ],
  answer: 'Displacement 4, position 6, distance 12.',
})}

### With a calculator
Type the absolute value: $\int_0^4 \left\lvert v(t) \right\rvert dt$. You don't need the turning points.

### Don't forget the start
An integral of velocity gives a **change**. The question "Where is the particle?" needs the **starting position** too.`,
    blocks: [sim('particle-lab', 'distance')],
    precheck: ask('v(t) = 4 − 2t. What is the total distance traveled from t = 0 to t = 3?',
      ['5', 'It goes 4 forward until t = 2, then 1 back.'],
      ['3', 'This is the displacement, 4 − 1.'],
      ['4', 'This stops at t = 2. The particle then moves 1 back.'],
      ['6', 'This multiplies the speed at t = 3 by the time.']),
    checkpoints: [
      ask('x(2) = 5, and the integral of v from 2 to 6 is −8. Where is the particle at t = 6?',
        ['x = −3', 'Start plus change: 5 + (−8).'],
        ['x = −8', 'This is the change in position. Add the start.'],
        ['x = 13', 'The change is negative, so the particle ends to the left of 5.'],
        ['x = 3', 'This has the wrong sign: 5 − 8 = −3.']),
      ask('v(t) = t² − 4t. Which expression gives the total distance from t = 0 to t = 5?',
        [R`$-\int_0^4 v(t)\,dt + \int_4^5 v(t)\,dt$`, 'v is negative on (0, 4), so that piece needs a minus sign.'],
        [R`$\int_0^5 v(t)\,dt$`, 'This is the displacement.'],
        [R`$\left|\int_0^5 v(t)\,dt\right|$`, 'The absolute value must be inside, before the pieces cancel.'],
        [R`$\int_0^4 v(t)\,dt - \int_4^5 v(t)\,dt$`, 'Both pieces come out negative.']),
    ],
    revisit: 'Integrate velocity for displacement and speed for distance. Position is the starting position plus the integral of velocity. By hand, split the interval where v is 0 and make every piece positive.',
  },
  {
    id: '8.3',
    ced: 'CHA-4.D, CHA-4.E',
    title: 'Accumulation in Real Situations',
    minutes: 9,
    summary: 'The integral of a rate is a net change. An amount equals the starting amount plus everything that came in, minus everything that went out. This is a very common free-response question.',
    body: R`### Net change
If $R(t)$ is a rate, then $\int_a^b R(t)\,dt$ is how much the quantity **changed** from $a$ to $b$.

$$\text{amount at } t = \text{start} + \int_0^t (\text{in} - \text{out})\,dx$$

The variable inside, here $x$, is different from the limit $t$.

### Say what it means
"Interpret" needs three parts: **what**, the **units** and the **interval**.

> $\int_2^5 R(t)\,dt = 40$ means that 40 gallons of water flowed into the tank from $t = 2$ to $t = 5$ hours.

The units come from multiplying: gallons per hour times hours gives gallons.

### In and out

${steps({
  title: 'A tank holds 30 gallons. Water enters at 6t gallons per hour and leaves at 12 gallons per hour, for 0 ≤ t ≤ 5.',
  steps: [
    { title: 'Write the amount', body: R`$A(t) = 30 + \int_0^t (6x - 12)\,dx = 30 + 3t^2 - 12t$` },
    { title: 'Amount at the end', body: R`$A(5) = 30 + 75 - 60 = 45$` },
    { title: 'Find where it can turn', body: R`$A'(t) = 6t - 12 = 0$ at $t = 2$, when in equals out.` },
    { title: 'Compare the candidates', body: R`$A(0) = 30$, $A(2) = 18$, $A(5) = 45$` },
  ],
  answer: 'The least is 18 gallons at t = 2. The most is 45 gallons at t = 5.',
})}

### Rising or falling?
- **In > out:** the amount rises.
- **In < out:** the amount falls.
- **In = out:** a candidate for a maximum or minimum. Check the **endpoints** too.

A common mistake is to say that the amount falls because the *rate in* falls. Compare in with out.`,
    blocks: [
      sort('R(t) is how fast water flows into a tank, in liters per minute. What does each expression give?', ['A rate', 'A change in amount', 'The amount at one time'],
        ['R(4)', 'A rate', 'Liters per minute at the moment t = 4.'],
        ['∫ R(t) dt from 0 to 4', 'A change in amount', 'Liters that came in during 4 minutes.'],
        ['30 + ∫ R(t) dt from 0 to 4, if the tank starts with 30 liters', 'The amount at one time', 'Start plus change gives the liters at t = 4.'],
        ['¼ · ∫ R(t) dt from 0 to 4', 'A rate', 'This is the average rate, in liters per minute.'],
        ['∫ R(t) dt from 4 to 9', 'A change in amount', 'Liters that came in from t = 4 to t = 9.']),
    ],
    precheck: ask('A pile has 50 tons of sand at t = 0. Sand is added at S(t) tons per hour. Which expression gives the size of the pile at t = 6?',
      [R`$50 + \int_0^6 S(t)\,dt$`, 'Start plus everything that was added.'],
      [R`$\int_0^6 S(t)\,dt$`, 'This is only what was added.'],
      [R`$S(6)$`, 'This is a rate, in tons per hour.'],
      [R`$50 + S(6)$`, 'You can’t add tons to tons per hour.']),
    checkpoints: [
      ask('A tank starts with 8 gallons. Water enters at 10 gallons per minute and leaves at 2t gallons per minute, for 0 ≤ t ≤ 8. What is the greatest amount in the tank?',
        ['33 gallons', 'In equals out at t = 5, and 8 + 50 − 25 = 33. The ends give 8 and 24.'],
        ['24 gallons', 'This is the amount at t = 8, after the tank has started to empty.'],
        ['25 gallons', 'This is the change up to t = 5. Add the 8 gallons at the start.'],
        ['80 gallons', 'This counts only the water that enters.']),
      ask('C(t) is the number of cars per hour that pass a bridge. What does “the integral of C from 7 to 9 is 3,400” mean?',
        ['3,400 cars pass the bridge between t = 7 and t = 9', 'Cars per hour times hours gives cars.'],
        ['3,400 cars per hour pass the bridge at t = 9', 'This would be C(9).'],
        ['The rate rises by 3,400 cars per hour from t = 7 to t = 9', 'This would be C(9) − C(7).'],
        ['On average, 3,400 cars per hour pass from t = 7 to t = 9', 'The average rate is 3,400/2 = 1,700 cars per hour.']),
    ],
    revisit: 'The integral of a rate is a net change. Amount equals start plus in minus out. The amount turns where in equals out, and you also check the endpoints. An interpretation needs the quantity, the units and the interval.',
  },
  {
    id: '8.4',
    ced: 'CHA-5.A.1',
    title: 'Area Between Curves: Top Minus Bottom',
    minutes: 8,
    summary: 'Cut the region into thin upright slices. Each slice has the length top minus bottom. Integrate that length from the left end of the region to the right end.',
    body: R`### The formula

$$A = \int_a^b (\text{top} - \text{bottom})\,dx$$

### Four steps
1. **Sketch** the curves, or graph them.
2. **Find the ends.** Set the curves equal, unless the problem gives you the interval.
3. **Decide which is on top.** Test one $x$ between the ends.
4. **Integrate** top minus bottom.

${steps({
  title: 'Find the area between y = 4x − x² and y = x.',
  steps: [
    { title: 'Ends', body: R`$4x - x^2 = x$ gives $x(3 - x) = 0$, so $x = 0$ and $x = 3$.` },
    { title: 'Top', body: R`At $x = 1$ the parabola is 3 and the line is 1. The parabola is on top.` },
    { title: 'Subtract', body: R`$(4x - x^2) - x = 3x - x^2$` },
    { title: 'Integrate', body: R`$\left[\frac{3x^2}{2} - \frac{x^3}{3}\right]_0^3 = 13.5 - 9 = 4.5$` },
  ],
  answer: '4.5',
})}

### Below the axis
It doesn't matter where the $x$-axis is. Between $y = 0$ and $y = x^2 - 4$, the **axis** is on top:

$$\int_{-2}^{2} \left[0 - (x^2 - 4)\right]dx = \frac{32}{3}$$

### Signs
Put the bottom function in **parentheses**. Most lost points here come from a minus sign that reaches only the first term.

An area is **never negative**. If you get a negative number, you probably subtracted in the wrong order.

### On the calculator section
Store the intersection points in your calculator. Round only the **final answer**, to three decimal places.`,
    blocks: [sim('area-between-lab', 'x')],
    precheck: ask('What is the area between y = 2x and y = x²?',
      ['4/3', 'The curves meet at 0 and 2, and 4 − 8/3 = 4/3.'],
      ['−4/3', 'This is bottom minus top. The line is on top between 0 and 2.'],
      ['20/3', 'This adds the two integrals. Subtract them.'],
      ['4', 'This is the area under the line only.']),
    checkpoints: [
      ask('What is the area between y = cos x and y = sin x from x = 0 to x = π/4?',
        ['√2 − 1', 'Cosine is on top. sin x + cos x is √2 at π/4 and 1 at 0.'],
        ['1 − √2', 'This is sine minus cosine, which is negative here.'],
        ['√2', 'This forgets the lower limit, where sin 0 + cos 0 = 1.'],
        ['√2/2', 'This is the area under cosine only.']),
      ask('Which integral gives the area between y = 6 − x and y = x² for x ≥ 0?',
        [R`$\int_0^2 \left[(6 - x) - x^2\right]dx$`, 'They meet where x² + x − 6 = 0, at x = 2. The line is on top.'],
        [R`$\int_0^2 \left[x^2 - (6 - x)\right]dx$`, 'The order is switched, so this is negative.'],
        [R`$\int_0^6 \left[(6 - x) - x^2\right]dx$`, '6 is where the line meets the x-axis. The curves meet at x = 2.'],
        [R`$\int_0^2 (6 - x + x^2)\,dx$`, 'The minus sign for the bottom curve is missing.']),
    ],
    revisit: 'Area is the integral of top minus bottom. Set the curves equal to find the ends, and test a point to see which is on top. Use parentheses around the bottom function. A negative answer means that the order is wrong.',
  },
  {
    id: '8.5',
    ced: 'CHA-5.A.2',
    title: 'Area With Sideways Slices',
    minutes: 7,
    summary: 'Some regions are easier to cut sideways. Then each slice is right minus left, both curves are written as x = something in y, and the limits are y-values.',
    body: R`### The formula

$$A = \int_c^d (\text{right} - \text{left})\,dy$$

Everything has to be in $y$: the **functions**, the **limits** and the $dy$.

### When to use it
Use sideways slices if the **top or bottom changes** partway across, or if the curves are already written as $x = \ldots$

${steps({
  title: 'Find the area between x = y² and x = y + 2.',
  steps: [
    { title: 'Ends, as y-values', body: R`$y^2 = y + 2$ gives $(y - 2)(y + 1) = 0$, so $y = -1$ and $y = 2$.` },
    { title: 'Right', body: R`At $y = 0$ the line is at $x = 2$ and the parabola at $x = 0$. The line is on the right.` },
    { title: 'Integrate', body: R`$\int_{-1}^2 (y + 2 - y^2)\,dy = \left[\frac{y^2}{2} + 2y - \frac{y^3}{3}\right]_{-1}^2$` },
    { title: 'Evaluate', body: R`$\frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{27}{6} = 4.5$` },
  ],
  answer: '4.5',
})}

With upright slices, the same region needs **two** integrals, because the bottom changes at $x = 1$. Try both in the simulation.

### Solve for x

| Given | In terms of $y$ |
|---|---|
| $y = \sqrt{x}$ | $x = y^2$ |
| $y = \ln x$ | $x = e^y$ |
| $y = x^3$ | $x = \sqrt[3]{y}$ |
| $y = 2x - 6$ | $x = \frac{y + 6}{2}$ |

For example, the region between the $y$-axis and $y = \ln x$ from $y = 0$ to $y = 1$ has the area $\int_0^1 e^y\,dy = e - 1$.`,
    blocks: [sim('area-between-lab', 'y')],
    precheck: ask('Which integral gives the area between x = y² and x = 4?',
      [R`$\int_{-2}^{2} (4 - y^2)\,dy$`, 'The line is on the right, and y runs from −2 to 2.'],
      [R`$\int_0^4 (4 - y^2)\,dy$`, 'These limits are x-values. With dy you need y-values.'],
      [R`$\int_{-2}^{2} (y^2 - 4)\,dy$`, 'This is left minus right, so it is negative.'],
      [R`$\int_0^4 \sqrt{x}\,dx$`, 'This is only the half above the x-axis.']),
    checkpoints: [
      ask('You want to use dy for the curve y = √(x − 1). How do you write it?',
        ['x = y² + 1', 'Square both sides and add 1.'],
        ['x = y² − 1', 'After you square, y² = x − 1, so you add 1.'],
        ['x = √(y + 1)', 'The square undoes the root. There is no root left.'],
        ['x = (y + 1)²', 'Square first and then add 1.']),
      ask('What is the area between x = 2y − y² and the y-axis?',
        ['4/3', 'y runs from 0 to 2, and 4 − 8/3 = 4/3.'],
        ['−4/3', 'The curve is to the right of the axis, so the area is 2y − y², which is positive.'],
        ['20/3', 'This adds y² where you should subtract it.'],
        ['8/3', 'This is the integral of y² only.']),
    ],
    revisit: 'Sideways slices: right minus left, with dy. Write the curves as x in terms of y, and use y-values as limits. Choose this when the top or bottom changes, because one integral may then be enough.',
  },
  {
    id: '8.6',
    ced: 'CHA-5.A.3',
    title: 'Curves That Cross More Than Twice',
    minutes: 6,
    summary: 'When the curves cross inside the region, the top and the bottom switch. Split the integral at each crossing, or integrate the absolute value of the difference.',
    body: R`### Split at every crossing
If you keep the same order all the way, one part counts as **negative** and cancels the other.

${steps({
  title: 'Find the total area between y = x³ − 3x and y = x.',
  steps: [
    { title: 'All crossings', body: R`$x^3 - 4x = 0$ gives $x = -2$, $0$ and $2$.` },
    { title: 'Left part', body: R`At $x = -1$ the cubic is 2 and the line is $-1$. The cubic is on top: $\int_{-2}^0 (x^3 - 4x)\,dx = 4$` },
    { title: 'Right part', body: R`At $x = 1$ the line is on top: $\int_0^2 (4x - x^3)\,dx = 4$` },
    { title: 'Add', body: R`$4 + 4 = 8$` },
  ],
  answer: '8',
})}

One integral of $x^3 - 4x$ from $-2$ to $2$ gives **0**, not 8.

### One line on a calculator

$$A = \int_a^b \left| f(x) - g(x) \right|dx$$

The absolute value makes every slice positive, so you don't have to know which curve is on top. Without a calculator, split the integral.

### Find every crossing
Solve by **factoring**. If you divide both sides by $x$, you lose the crossing at $x = 0$.`,
    blocks: [sim('area-between-lab', 'cross')],
    precheck: ask('What is the total area between y = x³ and y = x?',
      ['1/2', 'The curves cross at −1, 0 and 1. Each part is 1/4.'],
      ['0', 'The two parts cancel if you don’t split the integral.'],
      ['1/4', 'This is only one of the two parts.'],
      ['1', 'Each part is 1/4, so the total is 1/2.']),
    checkpoints: [
      ask('The integral of f − g is 7 from 0 to 3 and −2 from 3 to 5. The curves cross only at x = 3. What is the total area between them on [0, 5]?',
        ['9', 'Make both parts positive: 7 + 2.'],
        ['5', 'This is the signed total, 7 − 2.'],
        ['7', 'This is only the first part.'],
        ['14', 'The two parts are added, not multiplied.']),
      ask('Which expression gives the total area between y = sin x and y = cos x from 0 to π/2?',
        [R`$\int_0^{\pi/4} (\cos x - \sin x)\,dx + \int_{\pi/4}^{\pi/2} (\sin x - \cos x)\,dx$`, 'Cosine is on top until π/4, and then sine is.'],
        [R`$\int_0^{\pi/2} (\cos x - \sin x)\,dx$`, 'This is 0, because the halves cancel.'],
        [R`$\int_0^{\pi/2} (\sin x + \cos x)\,dx$`, 'Area between curves needs a difference.'],
        [R`$\int_0^{\pi/4} (\sin x - \cos x)\,dx + \int_{\pi/4}^{\pi/2} (\cos x - \sin x)\,dx$`, 'Both orders are switched, so this is negative.']),
    ],
    revisit: 'Find every crossing by factoring. Split the integral there, and put the top curve first in each part. On a calculator, integrate the absolute value of the difference.',
  },
  {
    id: '8.7',
    ced: 'CHA-5.B.1',
    title: 'Volumes: Square and Rectangular Slices',
    minutes: 8,
    summary: 'To find a volume, integrate the area of a slice. If the slices are squares that stand on a flat region, the side of each square is the length across the region at that x.',
    body: R`### Volume is stacked area

$$V = \int_a^b A(x)\,dx$$

$A(x)$ is the area of the slice at $x$. This works for **any** solid if you know the area of each slice. For example, if a pond has the surface area $A(h)$ at height $h$, its volume is $\int A(h)\,dh$.

### Slices on a base
The problem gives you a flat region, the **base**. The slices stand on it like books on a shelf.

1. Find $s$, the length across the base: **top minus bottom**.
2. Put $s$ into the area formula.
3. Integrate.

${steps({
  title: 'The base is the region under y = √x from 0 to 4. Slices perpendicular to the x-axis are squares.',
  steps: [
    { title: 'Side', body: R`$s = \sqrt{x} - 0 = \sqrt{x}$` },
    { title: 'Area of a slice', body: R`$A = s^2 = x$` },
    { title: 'Integrate', body: R`$\int_0^4 x\,dx = 8$` },
  ],
  answer: '8',
})}

### Rectangles
The problem has to tell you the **height**. With the same base:

| Height of the rectangle | Area of a slice | Volume |
|---|---|---|
| always 3 | $3\sqrt{x}$ | $16$ |
| half of the base | $\sqrt{x} \cdot \frac{\sqrt{x}}{2}$ | $4$ |

### dx or dy?
- Slices **perpendicular to the $x$-axis** use $dx$ and top minus bottom.
- Slices **perpendicular to the $y$-axis** use $dy$ and right minus left. For the same base, $s = 4 - y^2$, and $y$ runs from 0 to 2.

There is **no $\pi$** in these problems, unless the slices are round.`,
    blocks: [sim('cross-section-lab', 'square')],
    precheck: ask('The base is the region under y = 2x from x = 0 to x = 3. Slices perpendicular to the x-axis are squares. What is the volume?',
      ['36', 'The area of a slice is 4x², and its integral is 36.'],
      ['9', 'This is the area of the base. Square the side before you integrate.'],
      ['18', 'This squares only the x. (2x)² is 4x².'],
      ['81', 'This squares the area of the base. Square inside the integral.']),
    checkpoints: [
      ask('The base is the region between y = 4x − x² and y = x. Slices perpendicular to the x-axis are squares. Which integral gives the volume?',
        [R`$\int_0^3 (3x - x^2)^2\,dx$`, 'Subtract first to get the side, and then square it.'],
        [R`$\int_0^3 \left[(4x - x^2)^2 - x^2\right]dx$`, 'This squares first. It belongs to washers, without the π.'],
        [R`$\int_0^3 (3x - x^2)\,dx$`, 'This is the area of the base.'],
        [R`$\pi\int_0^3 (3x - x^2)^2\,dx$`, 'The slices are squares, so there is no π.']),
      ask('The base is the circle x² + y² = 9. Slices perpendicular to the x-axis are rectangles that are twice as tall as their base. Which integral gives the volume?',
        [R`$\int_{-3}^3 8(9 - x^2)\,dx$`, 's = 2√(9 − x²), and the area is s · 2s = 2s².'],
        [R`$\int_{-3}^3 2(9 - x^2)\,dx$`, 'This uses only half of the length across the circle.'],
        [R`$\int_{-3}^3 4(9 - x^2)\,dx$`, 'This is for squares. The rectangle is twice as tall.'],
        [R`$\int_{-3}^3 4\sqrt{9 - x^2}\,dx$`, 'This is only the height, 2s. Multiply it by the base, s.']),
    ],
    revisit: 'Volume is the integral of the slice area. The side s is the length across the base: top minus bottom. Subtract first, then square. For rectangles, look for the height in the problem.',
  },
  {
    id: '8.8',
    ced: 'CHA-5.B.2, CHA-5.B.3',
    title: 'Volumes: Triangles and Semicircles',
    minutes: 8,
    summary: 'Only the area formula changes. Learn four formulas in terms of s, the side on the base. For a semicircle, s is the diameter.',
    body: R`### Four formulas
In each one, $s$ is the length that lies on the base.

| Slice | Area |
|---|---|
| **semicircle** (diameter on the base) | $\frac{\pi}{8}s^2$ |
| **equilateral triangle** | $\frac{\sqrt{3}}{4}s^2$ |
| **isosceles right triangle**, leg on the base | $\frac{1}{2}s^2$ |
| **isosceles right triangle**, hypotenuse on the base | $\frac{1}{4}s^2$ |

All of them are a **number times $s^2$**. So find $\int s^2\,dx$ once and multiply.

### Where π/8 comes from
$s$ is the **diameter**, so the radius is $\frac{s}{2}$:

$$\frac{1}{2}\pi\left(\frac{s}{2}\right)^2 = \frac{\pi}{8}s^2$$

${steps({
  title: 'The base is the region under y = √x from 0 to 4. Find the volume for three kinds of slices.',
  steps: [
    { title: 'Do this once', body: R`$\int_0^4 s^2\,dx = \int_0^4 x\,dx = 8$` },
    { title: 'Semicircles', body: R`$\frac{\pi}{8} \cdot 8 = \pi$` },
    { title: 'Equilateral triangles', body: R`$\frac{\sqrt{3}}{4} \cdot 8 = 2\sqrt{3}$` },
    { title: 'Right triangles, hypotenuse down', body: R`$\frac{1}{4} \cdot 8 = 2$` },
  ],
  answer: 'π, 2√3 and 2',
})}

### Read the sentence twice
"Isosceles right triangle with a **leg** in the base" and "with the **hypotenuse** in the base" differ by a factor of 2.

If you forget a formula, draw **one slice**, mark $s$, and find the height.`,
    blocks: [
      sim('cross-section-lab', 'semicircle'),
      cards(
        ['Area of a semicircle with diameter s', 'π/8 · s²'],
        ['Area of an equilateral triangle with side s', '√3/4 · s²'],
        ['Isosceles right triangle with leg s', '½ s²'],
        ['Isosceles right triangle with hypotenuse s', '¼ s²'],
      ),
    ],
    precheck: ask('A slice is a semicircle, and its diameter on the base is 6. What is its area?',
      ['9π/2', 'The radius is 3, and half of 9π is 9π/2.'],
      ['18π', 'This uses 6 as the radius.'],
      ['9π', 'This is the whole circle.'],
      ['3π', 'This is the length of the arc, not the area.']),
    checkpoints: [
      ask('The base is the region under y = eˣ from x = 0 to x = 1. Slices perpendicular to the x-axis are isosceles right triangles with a leg on the base. What is the volume?',
        ['(e² − 1)/4', 'Half of the integral of e²ˣ, which is (e² − 1)/2.'],
        ['(e² − 1)/2', 'This is for squares. A triangle has the factor ½.'],
        ['(e² − 1)/8', 'This is for triangles with the hypotenuse on the base.'],
        ['(e − 1)/2', 'The side has to be squared: (eˣ)² = e²ˣ.']),
      ask('The base lies between f (top) and g (bottom). Slices perpendicular to the x-axis are semicircles. Which integral gives the volume?',
        [R`$\frac{\pi}{8}\int_a^b (f(x) - g(x))^2\,dx$`, 'The diameter is f − g.'],
        [R`$\frac{\pi}{2}\int_a^b (f(x) - g(x))^2\,dx$`, 'This uses f − g as the radius.'],
        [R`$\frac{\pi}{8}\int_a^b \left(f(x)^2 - g(x)^2\right)dx$`, 'Subtract first and then square.'],
        [R`$\frac{\pi}{8}\int_a^b (f(x) - g(x))\,dx$`, 'The diameter has to be squared.']),
    ],
    revisit: 'Semicircle π/8, equilateral √3/4, right triangle ½ with a leg down or ¼ with the hypotenuse down. Each one is multiplied by s². Find the integral of s² once and multiply by the number.',
  },
  {
    id: '8.9',
    ced: 'CHA-5.C.1',
    title: 'Discs: Spinning Around the x- or y-Axis',
    minutes: 7,
    summary: 'Spin a region around a line that it touches, and every slice is a full circle. The volume is π times the integral of the radius squared.',
    body: R`### The disc method
Each slice is a circle with area $\pi R^2$:

$$V = \pi\int_a^b R^2\,dx$$

$R$ is the distance from the **axis** to the **curve**. The region has to touch the axis along its whole length.

${steps({
  title: 'Spin the region under y = √x, from 0 to 4, around the x-axis.',
  steps: [
    { title: 'Radius', body: R`$R = \sqrt{x}$` },
    { title: 'Square it', body: R`$R^2 = x$` },
    { title: 'Integrate', body: R`$\pi\int_0^4 x\,dx = 8\pi$` },
  ],
  answer: '8π',
})}

### Around the y-axis
The slices now lie flat, so use $dy$. The radius is a **horizontal** distance, so write $x$ in terms of $y$.

${steps({
  title: 'Spin the region between y = √x, y = 2 and the y-axis around the y-axis.',
  steps: [
    { title: 'Solve for x', body: R`$x = y^2$, so $R = y^2$.` },
    { title: 'Limits in y', body: R`$y$ runs from 0 to 2.` },
    { title: 'Integrate', body: R`$\pi\int_0^2 (y^2)^2\,dy = \pi\int_0^2 y^4\,dy = \frac{32\pi}{5}$` },
  ],
  answer: '32π/5',
})}

### Which variable?

| Axis | Slices | Integrate with |
|---|---|---|
| horizontal | upright | $dx$ |
| vertical | flat | $dy$ |

### Check with geometry
Spin $y = 3x$ from 0 to 2 around the $x$-axis. You get a **cone** with radius 6 and height 2: $\frac{1}{3}\pi(36)(2) = 24\pi$. The integral $\pi\int_0^2 9x^2\,dx$ is also $24\pi$.`,
    blocks: [sim('revolve-lab', 'disc')],
    precheck: ask('The region under y = 1/x from x = 1 to x = 3 is spun around the x-axis. What is the volume?',
      ['2π/3', 'π times the integral of 1/x² is π(1 − 1/3).'],
      ['π ln 3', 'This forgets to square the radius.'],
      ['2/3', 'The π is missing.'],
      ['π/3', 'This uses only the value at x = 3. Use both limits.']),
    checkpoints: [
      ask('The region in the first quadrant between y = x², y = 4 and the y-axis is spun around the y-axis. Which integral gives the volume?',
        [R`$\pi\int_0^4 y\,dy$`, 'R = √y, so R² = y, and y runs from 0 to 4.'],
        [R`$\pi\int_0^2 y\,dy$`, '2 is an x-value. With dy, y runs from 0 to 4.'],
        [R`$\pi\int_0^4 y^2\,dy$`, 'R is √y, and its square is y.'],
        [R`$\pi\int_0^2 x^4\,dx$`, 'This spins the region under the curve around the x-axis.']),
      ask('The region under y = sec x from 0 to π/4 is spun around the x-axis. What is the volume?',
        ['π', 'The integral of sec² x is tan x, which goes from 0 to 1.'],
        ['1', 'The π is missing.'],
        ['π ln(√2 + 1)', 'This integrates sec x. Square the radius first.'],
        ['π²/4', 'This multiplies by the width of the interval and uses R = 1.']),
    ],
    revisit: 'Disc: π times the integral of R squared. R is the distance from the axis to the curve. A horizontal axis goes with dx, and a vertical axis goes with dy and y-values.',
  },
  {
    id: '8.10',
    ced: 'CHA-5.C.2',
    title: 'Discs: Spinning Around Other Lines',
    minutes: 7,
    summary: 'The method is the same around y = k or x = k. Only the radius changes: it is the distance between the curve and the line, so you subtract.',
    body: R`### The radius is a difference

| The line is | Radius |
|---|---|
| **above** the region ($y = k$) | $k - \text{curve}$ |
| **below** the region ($y = k$) | $\text{curve} - k$ |
| to the **right** ($x = k$) | $k - \text{curve}$ |
| to the **left** ($x = k$) | $\text{curve} - k$ |

The square removes a wrong sign, so $k - f$ and $f - k$ give the same volume **for a disc**. Write the bigger one first anyway: you will need this habit for washers.

${steps({
  title: 'Spin the region between y = √x, y = 2 and the y-axis around the line y = 2.',
  steps: [
    { title: 'Is it a disc?', body: R`The region touches $y = 2$ everywhere, so yes.` },
    { title: 'Radius', body: R`$R = 2 - \sqrt{x}$` },
    { title: 'Square it', body: R`$(2 - \sqrt{x})^2 = 4 - 4\sqrt{x} + x$` },
    { title: 'Integrate', body: R`$\pi\left[4x - \frac{8}{3}x^{3/2} + \frac{x^2}{2}\right]_0^4 = \pi\left(16 - \frac{64}{3} + 8\right)$` },
  ],
  answer: '8π/3',
})}

### Square the whole radius
$(2 - \sqrt{x})^2$ is **not** $4 - x$. You need the **middle term**, $-4\sqrt{x}$.

### A vertical line
Spin the region under $y = \sqrt{x}$, from 0 to 4, around $x = 4$. The curve is $x = y^2$, and the line is on its right, so $R = 4 - y^2$:

$$V = \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}$$`,
    blocks: [sim('revolve-lab', 'other')],
    precheck: ask('The region between y = x² and y = 1 is spun around the line y = 1. What is the radius of a disc?',
      ['1 − x²', 'It is the distance from the curve up to the line.'],
      ['x²', 'This is the distance to the x-axis.'],
      ['1 + x²', 'The line is above the curve, so subtract.'],
      ['1', 'This is the distance from the line to the x-axis.']),
    checkpoints: [
      ask('The region between y = x² + 2 and y = 2, from x = 0 to x = 3, is spun around y = 2. What is the volume?',
        ['243π/5', 'R = x², and the integral of x⁴ from 0 to 3 is 243/5.'],
        ['483π/5', 'This uses R = x² + 2, the distance to the x-axis.'],
        ['9π', 'This forgets to square the radius.'],
        ['81π', 'This puts 3 into x⁴ and doesn’t integrate.']),
      ask('The region between x = y² − 1 and x = −1, from y = 0 to y = 2, is spun around x = −1. Which integral gives the volume?',
        [R`$\pi\int_0^2 y^4\,dy$`, 'R = (y² − 1) − (−1) = y².'],
        [R`$\pi\int_0^2 (y^2 - 1)^2\,dy$`, 'This is the distance to the y-axis.'],
        [R`$\pi\int_0^2 (y^2 - 2)^2\,dy$`, 'Subtracting −1 adds 1.'],
        [R`$\pi\int_{-1}^{3} y^4\,dy$`, 'These limits are x-values.']),
    ],
    revisit: 'Around y = k or x = k, the radius is the distance from the curve to that line: bigger minus smaller. Square the whole radius, with its middle term. A vertical line goes with dy.',
  },
  {
    id: '8.11',
    ced: 'CHA-5.C.3',
    title: 'Washers: Around the x- or y-Axis',
    minutes: 8,
    summary: 'If there is a gap between the region and the axis, each slice has a hole. Take the area of the big circle minus the area of the small one: square each radius first, then subtract.',
    body: R`### A disc with a hole

$$V = \pi\int_a^b (R^2 - r^2)\,dx$$

- **$R$**, the outer radius: from the axis to the curve that is **farther** away
- **$r$**, the inner radius: from the axis to the **closer** curve

### The most common mistake
$R^2 - r^2$ is **not** $(R - r)^2$. With $R = 5$ and $r = 3$:

- right: $25 - 9 = 16$
- wrong: $(5 - 3)^2 = 4$

${steps({
  title: 'Spin the region between y = x and y = x² around the x-axis.',
  steps: [
    { title: 'Ends', body: R`$x = x^2$ at $x = 0$ and $x = 1$.` },
    { title: 'Radii', body: R`The line is farther from the axis: $R = x$ and $r = x^2$.` },
    { title: 'Square, then subtract', body: R`$x^2 - x^4$` },
    { title: 'Integrate', body: R`$\pi\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_0^1 = \pi\left(\frac{1}{3} - \frac{1}{5}\right)$` },
  ],
  answer: '2π/15',
})}

### The same region around the y-axis
Now use $dy$. The curves are $x = y$ and $x = \sqrt{y}$. For $0 < y < 1$, $\sqrt{y}$ is farther from the axis:

$$V = \pi\int_0^1 (y - y^2)\,dy = \frac{\pi}{6}$$

### Disc or washer?
Look at one slice. If the region **touches** the axis there, it is a disc. If there is a **gap**, it is a washer. A disc is a washer with $r = 0$.`,
    blocks: [sim('revolve-lab', 'washer')],
    precheck: ask('A washer has the outer radius 5 and the inner radius 3. What is its area?',
      ['16π', '25π − 9π = 16π.'],
      ['4π', 'This is (5 − 3)²π. Square first, then subtract.'],
      ['34π', 'Subtract the hole. Don’t add it.'],
      ['2π', 'The radii have to be squared.']),
    checkpoints: [
      ask('The region between y = √x and y = 2, from x = 0 to x = 4, is spun around the x-axis. What is the volume?',
        ['8π', 'π times the integral of 4 − x from 0 to 4 is π(16 − 8).'],
        ['8π/3', 'This is (2 − √x)², which belongs to the axis y = 2.'],
        ['16π', 'This is the whole cylinder. Subtract the hole.'],
        ['24π', 'This adds the hole to the cylinder.']),
      ask('The region under y = √x, from x = 0 to x = 4, is spun around the y-axis. Which integral gives the volume?',
        [R`$\pi\int_0^2 (16 - y^4)\,dy$`, 'R = 4, and r = y² is the curve.'],
        [R`$\pi\int_0^2 (4 - y^2)^2\,dy$`, 'This spins the region around x = 4.'],
        [R`$\pi\int_0^2 y^4\,dy$`, 'This is the hole, not the solid.'],
        [R`$\pi\int_0^4 x\,dx$`, 'This spins the region around the x-axis.']),
    ],
    revisit: 'Washer: π times the integral of R squared minus r squared. R goes to the farther curve and r to the closer one. Square each, then subtract. A gap between the region and the axis means a washer.',
  },
  {
    id: '8.12',
    ced: 'CHA-5.C.4',
    title: 'Washers: Around Other Lines',
    minutes: 9,
    summary: 'Measure both radii from the line. If the line is above the region, the lower curve is farther away, so it gives the outer radius.',
    body: R`### Both radii start at the line

| The line is | $R$ | $r$ |
|---|---|---|
| **below** ($y = k$) | $\text{top} - k$ | $\text{bottom} - k$ |
| **above** ($y = k$) | $k - \text{bottom}$ | $k - \text{top}$ |
| **left** ($x = k$) | $\text{right} - k$ | $\text{left} - k$ |
| **right** ($x = k$) | $k - \text{left}$ | $k - \text{right}$ |

Don't memorize the table. Ask: **which curve is farther from the line?**

${steps({
  title: 'Spin the region under y = √x, from 0 to 4, around y = −1.',
  steps: [
    { title: 'Outer radius', body: R`$R = \sqrt{x} - (-1) = \sqrt{x} + 1$` },
    { title: 'Inner radius', body: R`The bottom is $y = 0$, so $r = 0 - (-1) = 1$.` },
    { title: 'Square, then subtract', body: R`$(x + 2\sqrt{x} + 1) - 1 = x + 2\sqrt{x}$` },
    { title: 'Integrate', body: R`$\pi\left[\frac{x^2}{2} + \frac{4}{3}x^{3/2}\right]_0^4 = \pi\left(8 + \frac{32}{3}\right)$` },
  ],
  answer: '56π/3',
})}

### The line on the other side
Spin the same region around $y = 3$. Now the **bottom** is farther away: $R = 3$ and $r = 3 - \sqrt{x}$. The volume is $24\pi$.

### On the free-response section
One question is often about a region with area and volume parts. Many parts say "write, but do not evaluate, an integral expression." You earn the points for:
- the correct **radii or side**
- the correct **limits**
- the **π**, if the slices are round

### Which method?
1. **Does the region spin?** If not, use the area of the cross section.
2. **Which way is the axis?** Horizontal: $dx$. Vertical: $dy$.
3. **Is there a gap?** No gap: disc. Gap: washer.`,
    blocks: [
      sim('revolve-lab', 'shifted'),
      sort('The region lies between y = √x (top) and the x-axis, from x = 0 to x = 4. Which method?', ['Discs', 'Washers', 'Slices with a known shape'],
        ['Spin it around the x-axis', 'Discs', 'The region touches the x-axis along its whole length.'],
        ['Spin it around y = −2', 'Washers', 'There is a gap of 2 below the region.'],
        ['Slices perpendicular to the x-axis are squares', 'Slices with a known shape', 'Nothing spins, so there is no π.'],
        ['Spin it around the y-axis', 'Washers', 'Flat slices start at the curve x = y², so there is a hole.'],
        ['Spin it around x = 4', 'Discs', 'The region’s right side lies on this line.'],
        ['Slices perpendicular to the y-axis are semicircles', 'Slices with a known shape', 'Use π/8 times s², with s = 4 − y² and dy.'],
        ['Spin it around y = 5', 'Washers', 'The line is above the region, with a gap.']),
    ],
    precheck: ask('The region between y = x and y = x² is spun around the line y = 2. What is the outer radius?',
      ['2 − x²', 'The parabola is lower, so it is farther from y = 2.'],
      ['2 − x', 'This is the inner radius. The line y = x is closer to y = 2.'],
      ['x − x²', 'This is the thickness of the region.'],
      ['2 + x²', 'The axis is above the curve, so subtract.']),
    checkpoints: [
      ask('The region between y = x and y = x² is spun around y = −1. Which integral gives the volume?',
        [R`$\pi\int_0^1 \left[(x + 1)^2 - (x^2 + 1)^2\right]dx$`, 'Both distances are measured from y = −1, and the line y = x is farther.'],
        [R`$\pi\int_0^1 \left[(x - 1)^2 - (x^2 - 1)^2\right]dx$`, 'These are the distances to y = 1.'],
        [R`$\pi\int_0^1 (x - x^2 + 1)^2\,dx$`, 'Square each radius before you subtract.'],
        [R`$\pi\int_0^1 \left[(x^2 + 1)^2 - (x + 1)^2\right]dx$`, 'The radii are switched, so this is negative.']),
      ask('The region in the first quadrant between y = x², y = 4 and the y-axis is spun around x = −2. What is the volume?',
        ['88π/3', 'R = √y + 2 and r = 2, so you integrate y + 4√y from 0 to 4.'],
        ['8π', 'This is the volume for the y-axis.'],
        ['136π/3', 'This forgets to subtract the hole with radius 2.'],
        ['64π/3', 'This loses the y when it squares √y + 2.']),
    ],
    revisit: 'Measure R and r from the line, not from the axis of the graph. R goes to the farther curve. Below or left: curve minus k. Above or right: k minus curve. Spin or not, dx or dy, gap or no gap: then write the integral.',
  },
];

const arcLength = {
  id: '8.13',
  ced: 'CHA-6.A (BC only)',
  title: 'Arc Length',
  minutes: 7,
  summary: 'Cut a curve into tiny straight pieces and add their lengths. In the limit, the length is the integral of the square root of 1 plus the derivative squared.',
  body: R`### The formula

$$L = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$

$y$ has to be **smooth** on $[a, b]$: its derivative is continuous.

### Where it comes from
A tiny piece of the curve is almost straight. By the Pythagorean theorem its length is $\sqrt{(\Delta x)^2 + (\Delta y)^2}$. Take $\Delta x$ out of the root and you have the formula.

${steps({
  title: 'Find the length of y = (2/3)x^(3/2) from x = 0 to x = 3.',
  steps: [
    { title: 'Differentiate', body: R`$\frac{dy}{dx} = x^{1/2}$` },
    { title: 'Square it', body: R`$\left(x^{1/2}\right)^2 = x$` },
    { title: 'Set up', body: R`$L = \int_0^3 \sqrt{1 + x}\,dx$` },
    { title: 'Integrate', body: R`$\left[\frac{2}{3}(1 + x)^{3/2}\right]_0^3 = \frac{2}{3}(8 - 1)$` },
  ],
  answer: '14/3',
})}

### Most of the time, you only set it up
For most functions there is no simple antiderivative. The exam asks for the **setup**, or lets you use a calculator.

### Distance along a path
If a particle moves along the curve and doesn't turn back, the arc length is the **distance** it travels.

### Perimeter
For the perimeter of a region, add the length of **every** side. The region between $y = 4x - x^2$ and $y = x$ has a curved side and a straight one:

$$\int_0^3 \sqrt{1 + (4 - 2x)^2}\,dx + 3\sqrt{2}$$

### Common mistakes
- squaring $y$ and not $\frac{dy}{dx}$
- leaving out the **1**
- $\sqrt{1 + x^2}$ is not $1 + x$`,
  blocks: [sim('arc-length-lab')],
  precheck: ask('Which integral gives the length of y = x³ from x = 0 to x = 2?',
    [R`$\int_0^2 \sqrt{1 + 9x^4}\,dx$`, 'The derivative is 3x², and its square is 9x⁴.'],
    [R`$\int_0^2 \sqrt{1 + 3x^2}\,dx$`, 'Square the derivative.'],
    [R`$\int_0^2 \sqrt{1 + x^6}\,dx$`, 'This squares the function, not its derivative.'],
    [R`$\int_0^2 (1 + 9x^4)\,dx$`, 'The square root is missing.']),
  checkpoints: [
    ask('What is the length of y = 2x + 1 from x = 0 to x = 3?',
      ['3√5', '√(1 + 2²) = √5, times the width 3.'],
      ['6', 'This is only the change in y.'],
      ['15', 'The square root is missing.'],
      ['3√3', 'The derivative is 2, and its square is 4: 1 + 4 = 5.']),
    ask(R`$\int_1^4 \sqrt{1 + \frac{1}{4x}}\,dx$ is the length of which curve from x = 1 to x = 4?`,
      ['y = √x', 'Its derivative is 1/(2√x), and the square of that is 1/(4x).'],
      ['y = 1/(2√x)', 'This is the derivative of the curve.'],
      ['y = 1/(4x)', 'This is the square of the derivative.'],
      ['y = ¼ ln x', 'Take the square root of 1/(4x) before you integrate.']),
  ],
  revisit: 'Arc length is the integral of √(1 + (dy/dx)²). Differentiate, square, add 1, take the root. The exam mostly asks for the setup. For a perimeter, add every side.',
};

const pack = {
  slug: 'ap-calculus-ab/unit-8',
  subject: 'AP Calculus AB',
  unit: 'Unit 8: Applications of Integration',
  examWeight: '10–15% of the AB exam',
  intro:
    'An integral adds up tiny pieces. In this unit the pieces are values, distances, thin slices of area and thin slices of volume. One free-response ' +
    'question is often about a region with area and volume parts, so practice writing the integral, not only solving it.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Calculus',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/calculus/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The average value and particle motion simulations are rebuilt from its MicroSim ideas.',
    },
  ],
  sections,
};

/** What changes for BC (packs/index.js and scripts/prerender.mjs merge this in). */
export const bc = {
  slug: 'ap-calculus-bc/unit-8',
  subject: 'AP Calculus BC',
  examWeight: '5–10% of the BC exam',
  sections: [...sections, arcLength],
};

export default pack;
