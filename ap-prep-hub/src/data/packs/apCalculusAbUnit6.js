/**
 * AP Calculus AB and BC Unit 6: Integration and Accumulation of Change — study
 * pack. The default export is AB. `bc` is BC's version: the same lessons plus
 * the BC-only topics 6.11–6.13 and a longer 6.14 (packs/index.js merges it).
 *
 * Written against the AP Calculus AB and BC CED (topics 6.1–6.14, CHA-4.A,
 * LIM-5, LIM-6 and FUN-5, FUN-6); every sum and integral was recomputed. Partial
 * fractions stay linear and nonrepeating, as the CED limits them. Dan McCreary's
 * "Calculus" chapters 20–23 (CC BY-NC-SA 4.0) were used for example order, and
 * its Net Signed Area MicroSim is the idea behind net-area-lab; see `credits`.
 * Import-free for scripts/prerender.mjs.
 */

const R = String.raw;
const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });

const sections = [
  {
    id: '6.1',
    ced: 'CHA-4.A',
    title: 'Exploring Accumulations of Change',
    minutes: 6,
    summary: 'The area between the graph of a rate and the horizontal axis is the accumulated change. Area below the axis counts as negative. The unit is the rate’s unit times the unit on the horizontal axis.',
    body: R`### Area under a rate is change
You drive at 60 miles per hour for 2 hours. You go 120 miles. On a graph of speed against time, that is a rectangle: height 60, width 2, area 120.

It works for any rate. The **area under a rate graph** is the **change** in the quantity.

- Rate **above** the axis: the quantity goes up.
- Rate **below** the axis: the quantity goes down.

### Units
Multiply the units on the two axes.

| Rate | Horizontal axis | Area |
|---|---|---|
| miles per hour | hours | miles |
| gallons per minute | minutes | gallons |
| dollars per item | items | dollars |

### Use shapes
If the graph is made of straight lines, use rectangles, triangles and trapezoids.

${steps({
  title: 'A pump’s rate climbs steadily from 0 to 6 L/min in 4 min, then stays at 6 until t = 10. How much water?',
  steps: [
    { title: 'First 4 minutes: a triangle', body: R`$\frac{1}{2}(4)(6) = 12$ liters` },
    { title: 'Next 6 minutes: a rectangle', body: R`$(6)(6) = 36$ liters` },
    { title: 'Add', body: R`$12 + 36 = 48$ liters` },
  ],
  answer: '48 liters',
})}

### Change is not the final amount
The area tells you how much was **added**. For the amount at the end, add the starting amount.`,
    precheck: q('A graph shows people per hour entering a park against time in hours. What does the area under the graph measure?', ['The number of people who entered', 'People per hour, on average', 'People per hour, per hour', 'The number of people in the park now'], [
      'Correct. People per hour times hours is people.',
      'Incorrect. An average rate would be the area divided by the time.',
      'Incorrect. That is the unit of the slope of the graph.',
      'Incorrect. You would also need the number there at the start, and the number who left.',
    ]),
    checkpoints: [
      q('A particle’s velocity falls in a straight line from 8 m/s at t = 0 to −4 m/s at t = 6. What is its change in position from t = 0 to t = 6?', ['12 m', '20 m', '16 m', '−12 m'], [
        'Correct. The line crosses zero at t = 4. The areas are +16 and −4, which add to 12.',
        'Incorrect. That adds both areas as positive, which gives total distance.',
        'Incorrect. That stops at t = 4. The particle then moves back 4 m.',
        'Incorrect. The larger area is above the axis, so the change is positive.',
      ]),
      q('A tank holds 20 gallons. Water enters at 5 gal/min for 3 minutes. Then it drains at 2 gal/min for 4 minutes. How much is in the tank?', ['27 gallons', '7 gallons', '43 gallons', '35 gallons'], [
        'Correct. 20 + 15 − 8 = 27.',
        'Incorrect. That is the change. Add the 20 gallons that were there at the start.',
        'Incorrect. The draining counts as negative, so subtract 8.',
        'Incorrect. That leaves out the 8 gallons that drained.',
      ]),
    ],
    revisit: 'Area under a rate graph is the change in the quantity. Below the axis counts as negative. Multiply the axis units to get the unit. For a final amount, add the starting amount.',
  },
  {
    id: '6.2',
    ced: 'LIM-5.A',
    title: 'Approximating Areas with Riemann Sums',
    minutes: 10,
    summary: 'Cut the interval into pieces and add up rectangles or trapezoids. The height can come from the left end, the right end or the midpoint. Whether f rises, falls or bends tells you if the sum is too big or too small.',
    body: R`### Four ways to estimate
Cut $[a, b]$ into pieces. On each piece, draw a simple shape and find its area. Then add.

- **Left sum:** the height is $f$ at the left end.
- **Right sum:** the height is $f$ at the right end.
- **Midpoint sum:** the height is $f$ at the middle.
- **Trapezoidal sum:** the average of the left and right heights, times the width.

### From a table
Exam tables often have **uneven** widths. Find each width by subtracting.

| $t$ (min) | $r(t)$ (L/min) |
|---|---|
| 0 | 3 |
| 2 | 7 |
| 5 | 8 |
| 9 | 4 |
| 10 | 2 |

${steps({
  title: 'Estimate the area under r from t = 0 to t = 10',
  steps: [
    { title: 'Find the widths', body: 'The widths are 2, 3, 4 and 1.' },
    { title: 'Left sum', body: R`$3(2) + 7(3) + 8(4) + 4(1) = 63$` },
    { title: 'Trapezoidal sum', body: R`Average the two heights on each piece: $5(2) + 7.5(3) + 6(4) + 3(1) = 59.5$` },
  ],
  answer: 'Left sum: 63 L. Trapezoidal sum: 59.5 L.',
})}

### Too big or too small?

| Sum | Too small when f is | Too big when f is |
|---|---|---|
| Left | increasing | decreasing |
| Right | decreasing | increasing |
| Trapezoidal | concave down | concave up |
| Midpoint | concave up | concave down |

Left and right depend on **rising or falling**. Trapezoidal and midpoint depend on **concavity**.

### Try it
Pick a function and a kind of sum. Add pieces and watch the error shrink.`,
    blocks: [{ type: 'sim', sim: 'riemann-lab', props: { preset: 'sums' } }],
    precheck: q('f is increasing on [0, 6]. How does a left Riemann sum compare with the exact area?', ['It is too small', 'It is too big', 'It is exact', 'You need to know the concavity'], [
      'Correct. Each left height is the smallest value on its piece.',
      'Incorrect. That is the right sum when f is increasing.',
      'Incorrect. The rectangles leave gaps under a rising graph.',
      'Incorrect. Concavity decides trapezoidal and midpoint sums, not left and right ones.',
    ]),
    checkpoints: [
      q('A table gives f(0) = 2, f(3) = 5, f(4) = 6 and f(8) = 10. What is the right Riemann sum on [0, 8] with these three pieces?', ['61', '35', '48', '56'], [
        'Correct. 5(3) + 6(1) + 10(4) = 61.',
        'Incorrect. That is the left sum: 2(3) + 5(1) + 6(4).',
        'Incorrect. That is the trapezoidal sum, the average of the left and right sums.',
        'Incorrect. That uses equal widths of 8/3. The widths here are 3, 1 and 4.',
      ]),
      q('f is positive and concave down on [a, b]. Which sum must be less than the exact area?', ['Trapezoidal', 'Midpoint', 'Left', 'Right'], [
        'Correct. When f is concave down, each slanted top lies below the curve.',
        'Incorrect. A midpoint sum is too big when f is concave down.',
        'Incorrect. A left sum depends on whether f is rising or falling, which is not given.',
        'Incorrect. A right sum depends on whether f is rising or falling, which is not given.',
      ]),
    ],
    revisit: 'Left and right sums depend on rising or falling. Trapezoidal and midpoint sums depend on concavity. In a table, find each width by subtracting; do not assume that they are equal.',
  },
  {
    id: '6.3',
    ced: 'LIM-5.B, LIM-5.C',
    title: 'Riemann Sums, Summation Notation, and Definite Integral Notation',
    minutes: 8,
    summary: 'A definite integral is the limit of a Riemann sum as the pieces get thinner. To change a limit into an integral, find the width, the starting point and the function.',
    body: R`### Sigma notation
Use $n$ equal pieces on $[a, b]$.

- Width of each piece: $\Delta x = \frac{b - a}{n}$
- Right end of piece $i$: $x_i = a + i\,\Delta x$

The right sum is $\sum_{i=1}^{n} f(x_i)\,\Delta x$: height times width, added up.

### Take the limit
Let the pieces get thinner forever. The sum becomes the **definite integral**.

$$\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i)\,\Delta x$$

The $\int$ is a stretched S for "sum". The $dx$ is the tiny width.

### From a limit to an integral
Look for $\Delta x$ first. It is the factor with $n$ in the denominator, outside $f$.

${steps({
  title: 'Write the limit of the sum of (2 + 3i/n)² · (3/n) as an integral',
  steps: [
    { title: 'Find the width', body: R`$\Delta x = \frac{3}{n}$, so the interval is 3 units long.` },
    { title: 'Find the start', body: R`$x_i = 2 + \frac{3i}{n}$, so $a = 2$ and $b = 2 + 3 = 5$.` },
    { title: 'Find the function', body: R`$x_i$ is squared, so $f(x) = x^2$.` },
  ],
  answer: 'The integral of x² from 2 to 5',
})}

### From an integral to a limit
For $\int_1^4 \sqrt{x}\,dx$, the width is $\frac{3}{n}$ and $x_i = 1 + \frac{3i}{n}$.

$$\lim_{n \to \infty} \sum_{i=1}^{n} \sqrt{1 + \frac{3i}{n}} \cdot \frac{3}{n}$$`,
    precheck: q(R`Which integral equals $\lim_{n \to \infty} \sum_{i=1}^{n} \left(1 + \frac{2i}{n}\right)^3 \cdot \frac{2}{n}$?`, [R`$\int_1^3 x^3\,dx$`, R`$\int_0^2 x^3\,dx$`, R`$\int_1^2 x^3\,dx$`, R`$\int_1^3 2x^3\,dx$`], [
      'Correct. The width is 2/n, so the interval has length 2. It starts at 1 and ends at 3.',
      'Incorrect. The interval starts at 1, not 0.',
      'Incorrect. The interval has length 2, so it ends at 1 + 2 = 3.',
      'Incorrect. The 2 in 2/n is part of the width. It is not part of the function.',
    ]),
    checkpoints: [
      q(R`Which limit equals $\int_0^4 e^x\,dx$?`, [R`$\lim_{n \to \infty} \sum_{i=1}^{n} e^{4i/n} \cdot \frac{4}{n}$`, R`$\lim_{n \to \infty} \sum_{i=1}^{n} e^{i/n} \cdot \frac{4}{n}$`, R`$\lim_{n \to \infty} \sum_{i=1}^{n} e^{4i/n} \cdot \frac{1}{n}$`, R`$\lim_{n \to \infty} \sum_{i=1}^{n} e^{4i} \cdot \frac{4}{n}$`], [
        'Correct. The width is 4/n, and piece i ends at 4i/n.',
        'Incorrect. Those points only run from 0 to 1. Piece i ends at 4i/n.',
        'Incorrect. The width must be the length of the interval over n, which is 4/n.',
        'Incorrect. The points 4i go far past 4. Each step is 4/n.',
      ]),
      q(R`You split $[-1, 5]$ into $n$ equal pieces. What is the right end of piece $i$?`, [R`$-1 + \frac{6i}{n}$`, R`$\frac{6i}{n}$`, R`$-1 + \frac{5i}{n}$`, R`$-1 + \frac{4i}{n}$`], [
        'Correct. Start at −1 and take i steps of 6/n.',
        'Incorrect. That starts at 0. The interval starts at −1.',
        'Incorrect. The interval has length 5 − (−1) = 6.',
        'Incorrect. Subtracting −1 adds 1, so the length is 6, not 4.',
      ]),
    ],
    revisit: 'Width = (b − a)/n. Piece i ends at a + i times the width. To read a limit: find the width, then the start, then the function.',
  },
  {
    id: '6.4',
    ced: 'FUN-5.A',
    title: 'The Fundamental Theorem of Calculus and Accumulation Functions',
    minutes: 9,
    summary: 'An accumulation function adds up area from a fixed start to x. Its derivative is the function you started with. If the upper limit is a function of x, multiply by its derivative.',
    body: R`### A function made of area
Fix the left end at $a$. Let the right end $x$ move. The area so far is a new function:

$$g(x) = \int_a^x f(t)\,dt$$

The letter $t$ is only a placeholder. The input is $x$, the upper limit.

### The Fundamental Theorem, part 1
If $f$ is continuous, then $g'(x) = f(x)$.

$$\frac{d}{dx} \int_a^x f(t)\,dt = f(x)$$

In words: the area grows at a rate equal to the **height** of $f$ at $x$. Differentiating undoes integrating. You do not need to find an antiderivative.

### When the upper limit is not just x
Use the chain rule. Put the limit into $f$, then multiply by the limit's derivative.

$$\frac{d}{dx} \int_a^{u(x)} f(t)\,dt = f(u(x)) \cdot u'(x)$$

If $x$ is the **lower** limit, swap the limits first. That puts a minus sign in front.

${steps({
  title: 'Find the derivative of the integral of sin(t³) from 1 to x²',
  steps: [
    { title: 'Put the upper limit into f', body: R`$\sin\left((x^2)^3\right) = \sin(x^6)$` },
    { title: 'Differentiate the upper limit', body: R`$\frac{d}{dx}(x^2) = 2x$` },
    { title: 'Multiply', body: R`$2x \sin(x^6)$` },
  ],
  answer: '2x sin(x⁶)',
})}

### Try it
Slide $x$. The bottom graph is the area so far. Its slope always equals the height of the top graph.`,
    blocks: [{ type: 'sim', sim: 'riemann-lab', props: { preset: 'accumulate' } }],
    precheck: q(R`What is $\frac{d}{dx} \int_2^x \sqrt{t^3 + 1}\,dt$?`, [R`$\sqrt{x^3 + 1}$`, R`$\sqrt{x^3 + 1} - 3$`, R`$\frac{3x^2}{2\sqrt{x^3 + 1}}$`, R`$\sqrt{t^3 + 1}$`], [
      'Correct. Put x in place of t. The lower limit does not matter.',
      'Incorrect. That subtracts f(2). The derivative of a constant is 0, so the lower limit drops out.',
      'Incorrect. That differentiates f. The integral and the derivative already cancel.',
      'Incorrect. The answer must be a function of x, because t is only a placeholder.',
    ]),
    checkpoints: [
      q(R`What is $\frac{d}{dx} \int_0^{3x} \cos(t^2)\,dt$?`, [R`$3\cos(9x^2)$`, R`$\cos(9x^2)$`, R`$3\cos(3x^2)$`, R`$-18x\sin(9x^2)$`], [
        'Correct. Put 3x in for t, then multiply by 3.',
        'Incorrect. Multiply by the derivative of the upper limit, which is 3.',
        'Incorrect. Square all of 3x. That gives 9x².',
        'Incorrect. That differentiates cos(9x²). Do not differentiate f.',
      ]),
      q(R`What is $\frac{d}{dx} \int_x^5 e^{t^2}\,dt$?`, [R`$-e^{x^2}$`, R`$e^{x^2}$`, R`$e^{25} - e^{x^2}$`, R`$-2x\,e^{x^2}$`], [
        'Correct. Swapping the limits puts a minus sign in front.',
        'Incorrect. Here x is the lower limit. As x grows, the area shrinks.',
        'Incorrect. The upper limit 5 is constant, so it adds nothing to the derivative.',
        'Incorrect. That also differentiates the exponent. Only put x in for t.',
      ]),
    ],
    revisit: 'The derivative of an accumulation function is f at the upper limit, times the derivative of that limit. If x is the lower limit, the answer is negative.',
  },
  {
    id: '6.5',
    ced: 'FUN-5.A',
    title: 'Interpreting the Behavior of Accumulation Functions Involving Area',
    minutes: 9,
    summary: 'If g is the accumulated area under f, then f is the derivative of g. So the sign of f tells you where g rises, and the slope of f tells you where g is concave up.',
    body: R`### Read g from the graph of f
Let $g(x) = \int_a^x f(t)\,dt$. Then $g' = f$ and $g'' = f'$. Everything from Unit 5 works.

| On the graph of f | What g does |
|---|---|
| f is above the axis | g increases |
| f is below the axis | g decreases |
| f crosses from + to − | relative maximum of g |
| f crosses from − to + | relative minimum of g |
| f is rising | g is concave up |
| f is falling | g is concave down |
| f turns around | point of inflection of g |

The common mistake is to describe $f$ when the question asks about $g$. A peak of $f$ is a point of inflection of $g$, not a maximum.

### Values of g
$g(a) = 0$, because there is no area yet. Other values are signed areas.

${steps({
  title: 'g(x) is the integral of f(t) = t² − 4t + 3 from 0 to x. Describe g for x > 0',
  steps: [
    { title: 'Find where f is zero', body: R`$f(t) = (t - 1)(t - 3)$, so $f = 0$ at 1 and 3.` },
    { title: 'Find the extrema of g', body: R`$f$ changes from + to − at $x = 1$: relative maximum. It changes from − to + at $x = 3$: relative minimum.` },
    { title: 'Find the point of inflection', body: R`$f'(t) = 2t - 4$ changes sign at $x = 2$.` },
    { title: 'Find g(3)', body: R`$g(3) = \left[\frac{t^3}{3} - 2t^2 + 3t\right]_0^3 = 9 - 18 + 9 = 0$. The areas above and below cancel.` },
  ],
  answer: 'Maximum at x = 1, minimum at x = 3, inflection at x = 2',
})}

${graph({ title: 'f and its accumulation function g', x: [-0.5, 4.5], y: [-1.5, 3.5], curves: [{ expr: 'x^2 - 4x + 3', label: 'f' }, { expr: 'x^3/3 - 2x^2 + 3x', label: 'g' }] })}

### On the exam
Write the link first: "$g'(x) = f(x)$". Then justify with the sign of $f$.`,
    precheck: q('g(x) is the integral of f from 0 to x. On [2, 5], f is positive and decreasing. What does g do there?', ['Increases, concave down', 'Decreases, concave down', 'Increases, concave up', 'Decreases, concave up'], [
      'Correct. f is positive, so g increases. f is falling, so g is concave down.',
      'Incorrect. That mixes up f and g. f decreases, but it is still positive, so g increases.',
      'Incorrect. g is concave up only where f is rising.',
      'Incorrect. Both parts are reversed. Look at the sign of f, then its slope.',
    ]),
    checkpoints: [
      q('g(x) is the integral of f from 0 to x. The graph of f crosses the axis from positive to negative at x = 4. What must be true at x = 4?', ['g has a relative maximum', 'g has a relative minimum', 'g has a point of inflection', 'g is zero'], [
        'Correct. g′ = f changes from positive to negative.',
        'Incorrect. A minimum needs f to change from negative to positive.',
        'Incorrect. A point of inflection of g is where f turns around, not where it crosses the axis.',
        'Incorrect. f(4) = 0. g(4) is the area collected so far.',
      ]),
      q(R`$g(x) = 5 + \int_2^x f(t)\,dt$, with $f(2) = -3$ and $f'(2) = 4$. What is the tangent line to $g$ at $x = 2$?`, [R`$y = 5 - 3(x - 2)$`, R`$y = -3(x - 2)$`, R`$y = 5 + 4(x - 2)$`, R`$y = -3 + 4(x - 2)$`], [
        'Correct. g(2) = 5 + 0 = 5, and g′(2) = f(2) = −3.',
        'Incorrect. The integral is 0 at x = 2, but g(2) also has the 5.',
        'Incorrect. The slope of g is f(2). The number f′(2) = 4 is the second derivative of g.',
        'Incorrect. That is the tangent line to f.',
      ]),
    ],
    revisit: 'Write g′ = f first. The sign of f says where g rises or falls. Whether f rises or falls says how g bends. A peak of f is a point of inflection of g.',
  },
  {
    id: '6.6',
    ced: 'FUN-6.A',
    title: 'Applying Properties of Definite Integrals',
    minutes: 9,
    summary: 'You can split integrals, pull out constants and swap the limits with a sign change. If the graph is made of lines and circles, find the integral with geometry.',
    body: R`### The rules
- **Same limits:** the integral from $a$ to $a$ is 0.
- **Swap the limits:** the sign changes.
- **Constant multiple:** a constant can move outside.
- **Sum:** the integral of a sum is the sum of the integrals.
- **Next-door intervals:** you can join or split them.

$$\int_a^b f\,dx + \int_b^c f\,dx = \int_a^c f\,dx$$

There is **no** rule for a product. The integral of $f \cdot g$ is not the product of the integrals.

${steps({
  title: 'The integral of f is 6 on [1, 4] and 2 on [1, 9]. Find the integral of 3f(x) − 2 on [4, 9]',
  steps: [
    { title: 'Split the interval', body: R`$\int_4^9 f\,dx = 2 - 6 = -4$` },
    { title: 'Use the constant multiple', body: R`$3(-4) = -12$` },
    { title: 'Integrate the constant 2', body: R`It is a rectangle 2 high and 5 wide: $2(5) = 10$.` },
    { title: 'Subtract', body: R`$-12 - 10 = -22$` },
  ],
  answer: '−22',
})}

### Use geometry
$y = \sqrt{r^2 - x^2}$ is the top half of a circle with radius $r$. Its area is $\frac{1}{2}\pi r^2$. You cannot find this one with basic rules, so watch for it.

### Jumps and holes
If $f$ has a hole or a jump, you can still integrate. Split the interval at the jump. A single missing point has no width, so it adds no area.

### Try it
Slide the limits. Then make $a$ larger than $b$ and watch the sign.`,
    blocks: [{ type: 'sim', sim: 'net-area-lab' }],
    precheck: q(R`$\int_2^7 f(x)\,dx = 5$. What is $\int_7^2 4f(x)\,dx$?`, ['−20', '20', '−5', '9'], [
      'Correct. The 4 comes out, and swapping the limits changes the sign.',
      'Incorrect. The limits are swapped, so the sign must change.',
      'Incorrect. That changes the sign but leaves out the 4.',
      'Incorrect. The 4 multiplies the integral. It is not added.',
    ]),
    checkpoints: [
      q(R`What is $\int_{-3}^{3} \sqrt{9 - x^2}\,dx$?`, [R`$\frac{9\pi}{2}$`, R`$9\pi$`, R`$\frac{9\pi}{4}$`, '0'], [
        'Correct. The graph is the top half of a circle with radius 3.',
        'Incorrect. That is the whole circle. The square root gives only the top half.',
        'Incorrect. That is a quarter circle, which is the area from 0 to 3.',
        'Incorrect. The graph is above the axis, so the integral is positive.',
      ]),
      q('Between x = 0 and x = 3, the graph of f is above the axis and the area is 5. Between x = 3 and x = 7 it is below the axis and the area is 8. What is the integral of f from 0 to 7?', ['−3', '13', '3', '−13'], [
        'Correct. 5 − 8 = −3.',
        'Incorrect. That is the total area. Area below the axis counts as negative.',
        'Incorrect. The larger area is below the axis, so the answer is negative.',
        'Incorrect. The first area is above the axis, so it is positive.',
      ]),
    ],
    revisit: 'Swap the limits: change the sign. Constants move outside, sums split, and next-door intervals join. There is no product rule. A square root of r² − x² is a half circle.',
  },
  {
    id: '6.7',
    ced: 'FUN-6.B',
    title: 'The Fundamental Theorem of Calculus and Definite Integrals',
    minutes: 8,
    summary: 'To find a definite integral, find an antiderivative F and subtract: F(b) − F(a). The integral of a rate is the net change in the quantity.',
    body: R`### The Fundamental Theorem, part 2
If $f$ is continuous on $[a, b]$ and $F' = f$, then:

$$\int_a^b f(x)\,dx = F(b) - F(a)$$

No rectangles are needed. Find an antiderivative, put in the top limit, then subtract the bottom.

${steps({
  title: 'Find the integral of 6x² − 4x from 1 to 3',
  steps: [
    { title: 'Find an antiderivative', body: R`$F(x) = 2x^3 - 2x^2$. Check: $F'(x) = 6x^2 - 4x$.` },
    { title: 'Top limit', body: R`$F(3) = 54 - 18 = 36$` },
    { title: 'Bottom limit', body: R`$F(1) = 2 - 2 = 0$` },
    { title: 'Subtract', body: R`$36 - 0 = 36$` },
  ],
  answer: '36',
})}

You can leave out $+\,C$ here. It cancels when you subtract.

### Net change
Put $f'$ in the integral and the theorem becomes a rule for change. Move $f(a)$ across:

$$f(b) = f(a) + \int_a^b f'(x)\,dx$$

**End = start + change.** This is one of the most used lines on the free-response section.

${steps({
  title: 'f(0) = 4 and f′(x) = 3√x. Find f(4)',
  steps: [
    { title: 'Start plus change', body: R`$f(4) = 4 + \int_0^4 3\sqrt{x}\,dx$` },
    { title: 'Find an antiderivative', body: R`$3x^{1/2}$ becomes $2x^{3/2}$.` },
    { title: 'Evaluate', body: R`$2(4)^{3/2} - 0 = 2(8) = 16$` },
    { title: 'Add the start', body: R`$4 + 16 = 20$` },
  ],
  answer: 'f(4) = 20',
})}`,
    precheck: q(R`What is $\int_0^{\pi} \sin x\,dx$?`, ['2', '0', '−2', '1'], [
      'Correct. The antiderivative is −cos x, so the value is −(−1) − (−1) = 2.',
      'Incorrect. That uses sin π − sin 0. Find the antiderivative first.',
      'Incorrect. That uses cos x. The antiderivative of sin x is −cos x.',
      'Incorrect. That is only half of the arch, from 0 to π/2.',
    ]),
    checkpoints: [
      q(R`What is $\int_1^e \frac{3}{x}\,dx$?`, ['3', R`$3e - 3$`, '1', R`$\frac{3}{e} - 3$`], [
        'Correct. The antiderivative is 3 ln x, and 3 ln e − 3 ln 1 = 3.',
        'Incorrect. That treats 3/x as the constant 3. The antiderivative of 1/x is ln x.',
        'Incorrect. That leaves out the 3.',
        'Incorrect. That puts the limits into 3/x. Find the antiderivative first.',
      ]),
      q(R`$f(1) = 10$ and $\int_1^6 f'(x)\,dx = -4$. What is $f(6)$?`, ['6', '−4', '14', '−14'], [
        'Correct. End = start + change = 10 − 4.',
        'Incorrect. That is the change from x = 1 to x = 6. Add f(1).',
        'Incorrect. The change is negative, so f(6) is less than f(1).',
        'Incorrect. Add 10 to the change. Do not subtract it.',
      ]),
    ],
    revisit: 'Find an antiderivative, then top minus bottom. The integral of a derivative is the net change. So the end value is the start value plus the integral of the rate.',
  },
  {
    id: '6.8',
    ced: 'FUN-6.C',
    title: 'Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation',
    minutes: 9,
    summary: 'An indefinite integral is the family of all antiderivatives, so it ends in + C. Read your derivative rules backward. Rewrite roots, fractions and products as powers first.',
    body: R`### A family of answers
$x^2$, $x^2 + 5$ and $x^2 - 1$ all have derivative $2x$. So the **indefinite integral** needs a constant:

$$\int 2x\,dx = x^2 + C$$

Slide $C$. The curve moves up and down, but its slope at each $x$ stays the same.

${graph({ title: 'One derivative, many antiderivatives', x: [-3, 3], y: [-4, 4], curves: [{ expr: 'x^3/3 - x + C', label: 'F' }], params: { C: { min: -3, max: 3, value: 0, step: 0.5, label: 'C' } } })}

### Learn these

| Integrate | Get (then add C) |
|---|---|
| $x^n$, if $n \neq -1$ | $\frac{x^{n+1}}{n+1}$ |
| $\frac{1}{x}$ | $\ln \lvert x \rvert$ |
| $e^x$ | $e^x$ |
| $a^x$ | $\frac{a^x}{\ln a}$ |
| $\cos x$ | $\sin x$ |
| $\sin x$ | $-\cos x$ |
| $\sec^2 x$ | $\tan x$ |
| $\csc^2 x$ | $-\cot x$ |
| $\sec x \tan x$ | $\sec x$ |
| $\csc x \cot x$ | $-\csc x$ |
| $\frac{1}{1 + x^2}$ | $\arctan x$ |
| $\frac{1}{\sqrt{1 - x^2}}$ | $\arcsin x$ |

Always check by differentiating. It takes ten seconds.

### Rewrite first
There is no product or quotient rule for integrals. Expand, or divide each term.

${steps({
  title: 'Integrate (x² + 3)/√x',
  steps: [
    { title: 'Divide each term', body: R`$x^{3/2} + 3x^{-1/2}$` },
    { title: 'Add 1 to each power, then divide by it', body: R`$\frac{x^{5/2}}{5/2} + \frac{3x^{1/2}}{1/2}$` },
    { title: 'Simplify', body: R`$\frac{2}{5}x^{5/2} + 6x^{1/2} + C$` },
  ],
  answer: '(2/5)x^(5/2) + 6√x + C',
})}

### Find C
If you know one point, put it in and solve for $C$.

Some functions, such as $e^{-x^2}$, have no antiderivative that you can write with the usual functions. The exam lets you use a calculator for those.`,
    precheck: q(R`What is $\int \frac{1}{x^2}\,dx$?`, [R`$-\frac{1}{x} + C$`, R`$\ln(x^2) + C$`, R`$-\frac{2}{x^3} + C$`, R`$-\frac{1}{3x^3} + C$`], [
      'Correct. Write it as x to the −2. Add 1 to the power, then divide by −1.',
      'Incorrect. Only 1/x gives a logarithm. Here the power is −2, so use the power rule.',
      'Incorrect. That is the derivative.',
      'Incorrect. That subtracts 1 from the power. Add 1 instead: −2 + 1 = −1.',
    ]),
    checkpoints: [
      q(R`What is $\int (\sec^2 x + e^x)\,dx$?`, [R`$\tan x + e^x + C$`, R`$2\sec^2 x \tan x + e^x + C$`, R`$\tan x + \frac{e^{x+1}}{x+1} + C$`, R`$\frac{\sec^3 x}{3} + e^x + C$`], [
        'Correct. The derivative of tan x is sec² x, and eˣ stays the same.',
        'Incorrect. That is the derivative of sec² x.',
        'Incorrect. The power rule is for x to a number. Here x is the exponent.',
        'Incorrect. The power rule does not work on sec² x.',
      ]),
      q(R`$f'(x) = 6x^2 - 2$ and $f(1) = 5$. What is $f(2)$?`, ['17', '12', '22', '7'], [
        'Correct. f(x) = 2x³ − 2x + 5, so f(2) = 16 − 4 + 5 = 17.',
        'Incorrect. That leaves out C, which is 5.',
        'Incorrect. That is f′(2). Integrate first.',
        'Incorrect. C is +5, because 2 − 2 + C = 5. That answer subtracts it.',
      ]),
    ],
    revisit: 'Read the derivative rules backward and add C. Rewrite roots and fractions as powers. 1/x gives ln|x|. There is no product or quotient rule. Check by differentiating.',
  },
  {
    id: '6.9',
    ced: 'FUN-6.D',
    title: 'Integrating Using Substitution',
    minutes: 10,
    summary: 'Substitution undoes the chain rule. Let u be the inside function, and look for its derivative outside. In a definite integral, change the limits too.',
    body: R`### The chain rule, backward
The derivative of $\sin(x^2)$ is $\cos(x^2) \cdot 2x$. So the integral of $2x\cos(x^2)$ is $\sin(x^2) + C$.

Look for two things: an **inside function**, and its **derivative** as a factor.

### The steps
1. Let $u$ be the inside function.
2. Find $du = u'(x)\,dx$.
3. Rewrite everything in $u$. No $x$ may be left.
4. Integrate.
5. Put $x$ back.

${steps({
  title: 'Integrate $x e^{x^2}$',
  steps: [
    { title: 'Choose u', body: R`$u = x^2$, so $du = 2x\,dx$.` },
    { title: 'Fix the constant', body: R`You have $x\,dx$, which is $\frac{1}{2}\,du$.` },
    { title: 'Rewrite and integrate', body: R`$\frac{1}{2}\int e^u\,du = \frac{1}{2}e^u + C$` },
    { title: 'Put x back', body: R`$\frac{1}{2}e^{x^2} + C$` },
  ],
  answer: '½e^(x²) + C',
})}

You can fix a missing **number** this way. You cannot fix a missing $x$.

### Definite integrals: change the limits
The limits are values of $x$. When you change to $u$, put each limit into $u(x)$. Then you never need to go back to $x$.

${steps({
  title: 'Find the integral of x/(x² + 1)² from 0 to 2',
  steps: [
    { title: 'Choose u', body: R`$u = x^2 + 1$, so $x\,dx = \frac{1}{2}\,du$.` },
    { title: 'Change the limits', body: R`$x = 0$ gives $u = 1$. $x = 2$ gives $u = 5$.` },
    { title: 'Integrate', body: R`$\frac{1}{2}\int_1^5 u^{-2}\,du = \frac{1}{2}\left[-\frac{1}{u}\right]_1^5$` },
    { title: 'Evaluate', body: R`$\frac{1}{2}\left(1 - \frac{1}{5}\right) = \frac{2}{5}$` },
  ],
  answer: '2/5',
})}

### Try it
The two graphs look different, but their integrals always match. Then try $u = \cos x$, where the limits come out in reverse order.`,
    blocks: [{ type: 'sim', sim: 'usub-lab' }],
    precheck: q(R`What is $\int 2x\cos(x^2)\,dx$?`, [R`$\sin(x^2) + C$`, R`$x^2\sin(x^2) + C$`, R`$-\sin(x^2) + C$`, R`$2\sin(x^2) + C$`], [
      'Correct. With u = x², du = 2x dx, so the integral is that of cos u.',
      'Incorrect. That integrates 2x and the cosine separately. The 2x dx becomes du.',
      'Incorrect. The integral of cosine is positive sine.',
      'Incorrect. The 2 is already part of du.',
    ]),
    checkpoints: [
      q(R`You use $u = x^3 + 1$ on $\int_0^1 x^2(x^3 + 1)^4\,dx$. What do you get?`, [R`$\frac{1}{3}\int_1^2 u^4\,du$`, R`$\frac{1}{3}\int_0^1 u^4\,du$`, R`$3\int_1^2 u^4\,du$`, R`$\int_1^2 u^4\,du$`], [
        'Correct. x² dx is one third of du. The limits become 1 and 2.',
        'Incorrect. Those are the x limits. Put 0 and 1 into x³ + 1.',
        'Incorrect. du = 3x² dx, so x² dx = du/3. Divide by 3; do not multiply.',
        'Incorrect. du = 3x² dx, so a factor of 1/3 is needed.',
      ]),
      q(R`What is $\int \tan x\,dx$?`, [R`$-\ln \lvert \cos x \rvert + C$`, R`$\ln \lvert \cos x \rvert + C$`, R`$\sec^2 x + C$`, R`$\ln \lvert \sin x \rvert + C$`], [
        'Correct. Write it as sin x / cos x and let u = cos x. Then du = −sin x dx.',
        'Incorrect. du = −sin x dx, so there is a minus sign.',
        'Incorrect. That is the derivative of tan x.',
        'Incorrect. That is the integral of cot x.',
      ]),
    ],
    revisit: 'Let u be the inside function. Its derivative must be there as a factor; you can fix a number, but not an x. For a definite integral, change the limits to u.',
  },
  {
    id: '6.10',
    ced: 'FUN-6.D',
    title: 'Integrating Functions Using Long Division and Completing the Square',
    minutes: 9,
    summary: 'If the top’s degree is at least the bottom’s, divide first. If the bottom is a quadratic that does not factor, complete the square to get an arctangent. Under a square root, it gives an arcsine.',
    body: R`### Long division
Compare the degrees. If the degree on **top** is equal or higher, divide.

${steps({
  title: 'Integrate (x² + 3x + 5)/(x + 1)',
  steps: [
    { title: 'Compare the degrees', body: 'The top has degree 2 and the bottom has degree 1, so divide.' },
    { title: 'Divide', body: R`$x + 2 + \frac{3}{x + 1}$. Check: $(x + 1)(x + 2) + 3 = x^2 + 3x + 5$.` },
    { title: 'Integrate each piece', body: R`$\frac{x^2}{2} + 2x + 3\ln \lvert x + 1 \rvert + C$` },
  ],
  answer: 'x²/2 + 2x + 3 ln|x + 1| + C',
})}

### Two patterns to know

$$\int \frac{du}{a^2 + u^2} = \frac{1}{a}\arctan\frac{u}{a} + C$$

$$\int \frac{du}{\sqrt{a^2 - u^2}} = \arcsin\frac{u}{a} + C$$

Only the arctangent has $\frac{1}{a}$ in front.

### Completing the square
If a quadratic on the bottom does not factor, make it fit a pattern. Take half of the $x$ coefficient and square it.

${steps({
  title: 'Integrate 1/(x² + 4x + 13)',
  steps: [
    { title: 'Complete the square', body: R`Half of 4 is 2, and $2^2 = 4$. So $x^2 + 4x + 13 = (x + 2)^2 + 9$.` },
    { title: 'Match the pattern', body: R`$u = x + 2$ and $a = 3$` },
    { title: 'Integrate', body: R`$\frac{1}{3}\arctan\frac{x + 2}{3} + C$` },
  ],
  answer: '(1/3) arctan((x + 2)/3) + C',
})}

Under a root, take out the minus sign first. For example, $5 - 4x - x^2 = 9 - (x + 2)^2$. So this integral is an arcsine:

$$\int \frac{dx}{\sqrt{5 - 4x - x^2}} = \arcsin\frac{x + 2}{3} + C$$`,
    precheck: q(R`What is a good first step for $\int \frac{x^3 + 1}{x + 2}\,dx$?`, ['Long division', R`Let $u = x^3 + 1$`, 'Complete the square', 'Integrate the top and bottom separately'], [
      'Correct. The degree on top (3) is higher than on the bottom (1).',
      'Incorrect. Then du = 3x² dx, and there is no x² factor to use.',
      'Incorrect. That is for a quadratic on the bottom.',
      'Incorrect. There is no quotient rule for integrals.',
    ]),
    checkpoints: [
      q(R`What is $\int \frac{2x + 5}{x + 1}\,dx$?`, [R`$2x + 3\ln \lvert x + 1 \rvert + C$`, R`$2x + 5\ln \lvert x + 1 \rvert + C$`, R`$(x^2 + 5x)\ln \lvert x + 1 \rvert + C$`, R`$2\ln \lvert x + 1 \rvert + C$`], [
        'Correct. Dividing gives 2 + 3/(x + 1).',
        'Incorrect. 2(x + 1) = 2x + 2, so the remainder is 5 − 2 = 3.',
        'Incorrect. That integrates the top and the bottom separately.',
        'Incorrect. The top is not a multiple of the derivative of the bottom. Divide first.',
      ]),
      q(R`What is $\int \frac{dx}{x^2 - 6x + 10}$?`, [R`$\arctan(x - 3) + C$`, R`$\ln \lvert x^2 - 6x + 10 \rvert + C$`, R`$\arcsin(x - 3) + C$`, R`$\frac{1}{3}\arctan\frac{x}{3} + C$`], [
        'Correct. x² − 6x + 10 = (x − 3)² + 1, so a = 1.',
        'Incorrect. That needs 2x − 6 on the top.',
        'Incorrect. An arcsine needs a square root on the bottom.',
        'Incorrect. The 3 belongs inside the square: (x − 3)² + 1. Here a = 1.',
      ]),
    ],
    revisit: 'Top degree equal or higher: divide. A quadratic that does not factor: complete the square. Sum of squares gives arctan with 1/a in front. Root of a difference gives arcsin with nothing in front.',
  },
  {
    id: '6.14',
    ced: 'FUN-6.C, FUN-6.D',
    title: 'Selecting Techniques for Antidifferentiation',
    minutes: 8,
    summary: 'Try the easy things first: a basic rule, then algebra, then substitution. For a fraction, compare the degrees, then look at the bottom.',
    body: R`### Ask in this order
1. **Is it a basic rule?** Then write the answer.
2. **Can you rewrite it?** Expand, or divide each term.
3. **Is there an inside function with its derivative outside?** Use substitution.
4. **Is it a fraction?** If the top's degree is equal or higher, use long division.
5. **Is there a quadratic on the bottom that does not factor?** Complete the square.

### Small changes matter
These three look alike, but each needs a different method.

| Integrand | Method |
|---|---|
| $\frac{x}{x^2 + 1}$ | Substitution: $\frac{1}{2}\ln(x^2 + 1) + C$ |
| $\frac{1}{x^2 + 1}$ | Basic rule: $\arctan x + C$ |
| $\frac{x^2}{x^2 + 1}$ | Divide first: $x - \arctan x + C$ |

If your first idea fails, try the next one. Then check by differentiating.`,
    blocks: [sort('Which method would you try first?', ['Basic rule', 'Rewrite first', 'Substitution', 'Long division', 'Complete the square'], [
      ['x(x² + 1)⁵', 2, 'u = x² + 1, and x is a multiple of its derivative.'],
      ['(x² + 1)/x', 1, 'Divide each term to get x + 1/x.'],
      ['sec x tan x', 0, 'This is the derivative of sec x.'],
      ['(x² + 4)/(x + 1)', 3, 'The degree on top is higher than on the bottom.'],
      ['1/(x² + 2x + 5)', 4, 'The bottom does not factor. It is (x + 1)² + 4.'],
      ['(ln x)/x', 2, 'u = ln x, and 1/x is its derivative.'],
    ])],
    precheck: q(R`Which method fits $\int e^{\sin x}\cos x\,dx$?`, [R`Substitution with $u = \sin x$`, R`Substitution with $u = \cos x$`, 'Long division', 'Complete the square'], [
      'Correct. The inside function is sin x, and its derivative cos x is a factor.',
      'Incorrect. Then du = −sin x dx, and there is no sin x factor.',
      'Incorrect. That is for fractions made of polynomials.',
      'Incorrect. There is no quadratic here.',
    ]),
    checkpoints: [
      q(R`What is $\int \frac{x + 1}{x}\,dx$?`, [R`$x + \ln \lvert x \rvert + C$`, R`$\ln \lvert x \rvert + C$`, R`$\frac{x^2/2 + x}{x^2/2} + C$`, R`$1 - \frac{1}{x^2} + C$`], [
        'Correct. Divide each term: 1 + 1/x.',
        'Incorrect. Dividing gives 1 + 1/x. The 1 integrates to x.',
        'Incorrect. You cannot integrate the top and bottom separately.',
        'Incorrect. The derivative of 1/x is −1/x², but its integral is a logarithm.',
      ]),
      q(R`Which integral gives an arctangent?`, [R`$\int \frac{dx}{x^2 + 9}$`, R`$\int \frac{x\,dx}{x^2 + 9}$`, R`$\int \frac{dx}{\sqrt{9 - x^2}}$`, R`$\int \frac{dx}{x + 9}$`], [
        'Correct. It fits the pattern with a = 3.',
        'Incorrect. The x on top makes it a substitution. The answer is a logarithm.',
        'Incorrect. The square root of a difference gives an arcsine.',
        'Incorrect. A linear bottom gives a logarithm.',
      ]),
    ],
    revisit: 'Basic rule, rewrite, substitution, long division, complete the square: try them in that order. An x on top often means substitution. Check by differentiating.',
  },
];

const bcOnly = [
  {
    id: '6.11',
    ced: 'FUN-6.E (BC only)',
    title: 'Integrating Using Integration by Parts',
    minutes: 10,
    summary: 'Integration by parts undoes the product rule. Split the integrand into u and dv. Choose a u that gets simpler when you differentiate it.',
    body: R`### The product rule, backward

$$\int u\,dv = uv - \int v\,du$$

Use it for a **product** where substitution fails, such as $x e^x$, $x\cos x$ or $\ln x$.

### Choose u
Pick a $u$ that gets **simpler** when you differentiate. A good order to try:

1. Logarithms and inverse trig
2. Powers of $x$
3. Exponentials and trig

The rest, with $dx$, is $dv$. You must be able to integrate it.

${steps({
  title: 'Integrate $x e^{2x}$',
  steps: [
    { title: 'Choose', body: R`$u = x$ and $dv = e^{2x}\,dx$` },
    { title: 'Find du and v', body: R`$du = dx$ and $v = \frac{1}{2}e^{2x}$` },
    { title: 'Use the formula', body: R`$\frac{1}{2}xe^{2x} - \int \frac{1}{2}e^{2x}\,dx$` },
    { title: 'Finish', body: R`$\frac{1}{2}xe^{2x} - \frac{1}{4}e^{2x} + C$` },
  ],
  answer: '½x·e^(2x) − ¼e^(2x) + C',
})}

### The integral of ln x
There is no product here, so let $dv = dx$. With $u = \ln x$:

$$\int \ln x\,dx = x\ln x - x + C$$

### More than once
For $x^2 e^x$, use parts twice. Each time, the power of $x$ drops by 1.

### With limits, or a table
Put the limits on both parts. The exam may give you values of $f$ instead of a formula.

${steps({
  title: 'f(2) = 5, and the integral of f from 0 to 2 is 3. Find the integral of x·f′(x) from 0 to 2',
  steps: [
    { title: 'Choose', body: R`$u = x$ and $dv = f'(x)\,dx$, so $du = dx$ and $v = f(x)$.` },
    { title: 'Use the formula', body: R`$\left[x f(x)\right]_0^2 - \int_0^2 f(x)\,dx$` },
    { title: 'Put in the values', body: R`$2(5) - 0 - 3 = 7$` },
  ],
  answer: '7',
})}`,
    precheck: q(R`What is $\int x\cos x\,dx$?`, [R`$x\sin x + \cos x + C$`, R`$x\sin x - \cos x + C$`, R`$\frac{x^2}{2}\sin x + C$`, R`$-x\sin x + \cos x + C$`], [
      'Correct. u = x and v = sin x. The integral of sin x is −cos x, so minus it is + cos x.',
      'Incorrect. The formula subtracts the integral of sin x, which is −cos x. Two minus signs make a plus.',
      'Incorrect. You cannot integrate the two factors separately.',
      'Incorrect. v is the integral of cos x, which is + sin x.',
    ]),
    checkpoints: [
      q(R`What is $\int x^2 \ln x\,dx$?`, [R`$\frac{x^3}{3}\ln x - \frac{x^3}{9} + C$`, R`$\frac{x^3}{3}\ln x - \frac{x^3}{3} + C$`, R`$\frac{x^3}{3}\ln x + \frac{x^3}{9} + C$`, R`$2x\ln x + x + C$`], [
        'Correct. u = ln x and v = x³/3. The integral left over is that of x²/3.',
        'Incorrect. The integral left over is that of x²/3, which gives x³/9.',
        'Incorrect. The formula subtracts the second integral.',
        'Incorrect. That is the derivative of x² ln x.',
      ]),
      q(R`$g(3) = 4$, and $\int_0^3 g(x)\,dx = 5$. What is $\int_0^3 x\,g'(x)\,dx$?`, ['7', '17', '−1', '12'], [
        'Correct. 3(4) − 0 − 5 = 7.',
        'Incorrect. Subtract the integral of g. Do not add it.',
        'Incorrect. The first part is x times g(x) at 3, which is 12, not 4.',
        'Incorrect. That is only the first part. Subtract the integral of g.',
      ]),
    ],
    revisit: 'uv minus the integral of v du. Choose u to get simpler: logs first, then powers of x, then exponentials and trig. For ln x alone, let dv = dx.',
  },
  {
    id: '6.12',
    ced: 'FUN-6.F (BC only)',
    title: 'Integrating Using Linear Partial Fractions',
    minutes: 9,
    summary: 'If the bottom of a fraction factors into different linear factors, split the fraction into simple pieces. Each piece integrates to a logarithm.',
    body: R`### Split the fraction
You can add $\frac{3}{x - 2} + \frac{2}{x + 1}$ to get one fraction. Partial fractions go the other way.

It works when:
- the degree on top is **lower** than on the bottom (if not, divide first), and
- the bottom factors into **different linear factors**.

The exam only uses linear factors that do not repeat.

${steps({
  title: 'Integrate (5x − 1)/((x − 2)(x + 1))',
  steps: [
    { title: 'Set it up', body: R`$\frac{5x - 1}{(x - 2)(x + 1)} = \frac{A}{x - 2} + \frac{B}{x + 1}$` },
    { title: 'Multiply by the bottom', body: R`$5x - 1 = A(x + 1) + B(x - 2)$` },
    { title: 'Put in x = 2', body: R`$9 = 3A$, so $A = 3$.` },
    { title: 'Put in x = −1', body: R`$-6 = -3B$, so $B = 2$.` },
    { title: 'Integrate', body: R`$3\ln \lvert x - 2 \rvert + 2\ln \lvert x + 1 \rvert + C$` },
  ],
  answer: '3 ln|x − 2| + 2 ln|x + 1| + C',
})}

Choose the $x$ values that make one factor zero. Then only one letter is left.

### Watch for easier ways
- $\int \frac{2x}{x^2 - 9}\,dx$ is a substitution. The top is the derivative of the bottom.
- $\int \frac{1}{x^2 + 9}\,dx$ is an arctangent. The bottom does not factor.

You will use this method again in Unit 7, to solve the logistic equation.`,
    precheck: q(R`Which is equal to $\frac{3x + 5}{(x + 1)(x + 2)}$?`, [R`$\frac{2}{x + 1} + \frac{1}{x + 2}$`, R`$\frac{1}{x + 1} + \frac{2}{x + 2}$`, R`$\frac{3}{x + 1} + \frac{5}{x + 2}$`, R`$\frac{2}{x + 1} - \frac{1}{x + 2}$`], [
      'Correct. x = −1 gives A = 2, and x = −2 gives B = 1.',
      'Incorrect. The two numbers are swapped. Put x = −1 into 3x + 5 to get A.',
      'Incorrect. The numbers on top are not A and B. Solve for them.',
      'Incorrect. x = −2 gives −1 = −B, so B = 1.',
    ]),
    checkpoints: [
      q(R`What is $\int \frac{4}{x^2 - 4}\,dx$?`, [R`$\ln \left\lvert \frac{x - 2}{x + 2} \right\rvert + C$`, R`$4\ln \lvert x^2 - 4 \rvert + C$`, R`$2\arctan\frac{x}{2} + C$`, R`$\ln \lvert x^2 - 4 \rvert + C$`], [
        'Correct. The pieces are 1/(x − 2) and −1/(x + 2). Subtracting logs makes a quotient.',
        'Incorrect. That needs 2x on top. There is no x there.',
        'Incorrect. An arctangent needs x² + 4. This bottom factors.',
        'Incorrect. The second piece is negative, so the logs subtract.',
      ]),
      q('Which integrand needs long division before partial fractions?', [R`$\frac{x^2 + 1}{x^2 - 1}$`, R`$\frac{1}{x^2 - 1}$`, R`$\frac{x + 4}{x^2 + x}$`, R`$\frac{x}{(x - 1)(x + 3)}$`], [
        'Correct. The top and bottom have the same degree.',
        'Incorrect. The top has degree 0, which is already lower.',
        'Incorrect. The top has degree 1 and the bottom has degree 2.',
        'Incorrect. The bottom has degree 2 when you multiply it out.',
      ]),
    ],
    revisit: 'Divide first if the top’s degree is not lower. Factor the bottom, write one fraction for each factor, and put in the x values that make a factor zero. Each piece becomes a logarithm.',
  },
  {
    id: '6.13',
    ced: 'LIM-6.A (BC only)',
    title: 'Evaluating Improper Integrals',
    minutes: 10,
    summary: 'An integral is improper if a limit is infinite or the function blows up in the interval. Replace the bad end with a letter and take a limit. If the limit is a number, the integral converges.',
    body: R`### Two kinds
- An **infinite limit**, such as $\int_1^{\infty} \frac{1}{x^2}\,dx$
- A function that is **unbounded** in the interval, such as $\int_0^4 \frac{1}{\sqrt{x}}\,dx$

You cannot put $\infty$ into a function. Write a limit instead.

$$\int_a^{\infty} f(x)\,dx = \lim_{b \to \infty} \int_a^b f(x)\,dx$$

If the limit is a finite number, the integral **converges**. If not, it **diverges**.

${steps({
  title: 'Integrate $e^{-2x}$ from 0 to infinity',
  steps: [
    { title: 'Write the limit', body: R`$\lim_{b \to \infty} \int_0^b e^{-2x}\,dx$` },
    { title: 'Integrate', body: R`$\lim_{b \to \infty} \left[-\frac{1}{2}e^{-2x}\right]_0^b$` },
    { title: 'Take the limit', body: R`$\lim_{b \to \infty} \left(-\frac{1}{2}e^{-2b} + \frac{1}{2}\right) = \frac{1}{2}$` },
  ],
  answer: 'It converges to 1/2',
})}

Write "lim" on every line until you take the limit. Graders look for it.

### Powers of x
- $\int_1^{\infty} \frac{1}{x^p}\,dx$ converges only if $p > 1$.
- $\int_0^1 \frac{1}{x^p}\,dx$ converges only if $p < 1$.
- If $p = 1$, both diverge.

You will use the first rule again for series in Unit 10.

### Check inside the interval
$\int_{-1}^{1} \frac{1}{x^2}\,dx$ looks normal, but the function blows up at $x = 0$. Split it there. Each half diverges, so the integral diverges. If you miss this, you get $-2$, which cannot be right for a positive function.

### Try it
Set $p$ to 1, then 1.1, then 2. Push the limit out and watch the lower graph. Then switch to the interval from 0 to 1.`,
    blocks: [{ type: 'sim', sim: 'improper-lab', props: { preset: 'tail' } }],
    precheck: q(R`What is $\int_1^{\infty} \frac{1}{x^3}\,dx$?`, [R`$\frac{1}{2}$`, 'It diverges', '1', R`$-\frac{1}{2}$`], [
      'Correct. The limit of −1/(2b²) + 1/2 is 1/2.',
      'Incorrect. The power is 3, which is greater than 1, so it converges.',
      'Incorrect. The antiderivative is −1/(2x²). Do not lose the 2.',
      'Incorrect. The function is positive, so the area must be positive. Subtracting the bottom limit gives + 1/2.',
    ]),
    checkpoints: [
      q('Which integral converges?', [R`$\int_1^{\infty} \frac{1}{x^{1.2}}\,dx$`, R`$\int_1^{\infty} \frac{1}{\sqrt{x}}\,dx$`, R`$\int_1^{\infty} \frac{1}{x}\,dx$`, R`$\int_0^1 \frac{1}{x^2}\,dx$`], [
        'Correct. The power 1.2 is greater than 1. The value is 5.',
        'Incorrect. The power is 1/2, which is not greater than 1.',
        'Incorrect. The antiderivative ln x grows forever.',
        'Incorrect. From 0 to 1, the power must be less than 1.',
      ]),
      q(R`What is $\int_{-1}^{1} \frac{1}{x^2}\,dx$?`, ['It diverges', '−2', '2', '0'], [
        'Correct. The function blows up at x = 0, inside the interval. Each half diverges.',
        'Incorrect. That ignores the break at 0. A positive function cannot have a negative integral.',
        'Incorrect. Each half is infinite, not 1.',
        'Incorrect. The function is positive on both sides, so nothing cancels.',
      ]),
    ],
    revisit: 'Replace the bad end with a letter, integrate, then take the limit. From 1 to infinity, 1/x to the p converges if p > 1. From 0 to 1, it converges if p < 1. Check for a break inside the interval.',
  },
];

const last = sections[sections.length - 1];
const bcLast = {
  ...last,
  ced: 'FUN-6.C–6.F',
  summary: 'Try the easy things first: a basic rule, then algebra, then substitution. For a product, try parts. For a fraction, compare the degrees, then see if the bottom factors.',
  body: R`### Ask in this order
1. **Is it a basic rule?** Then write the answer.
2. **Can you rewrite it?** Expand, or divide each term.
3. **Is there an inside function with its derivative outside?** Use substitution.
4. **Is it a product, or a lone logarithm?** Use integration by parts.
5. **Is it a fraction?** If the top's degree is equal or higher, use long division. If the bottom factors, use partial fractions. If it does not factor, complete the square.

### Small changes matter
These look alike, but each needs a different method.

| Integrand | Method |
|---|---|
| $\frac{x}{x^2 + 1}$ | Substitution: $\frac{1}{2}\ln(x^2 + 1) + C$ |
| $\frac{1}{x^2 + 1}$ | Basic rule: $\arctan x + C$ |
| $\frac{x^2}{x^2 + 1}$ | Divide first: $x - \arctan x + C$ |
| $\frac{2}{x^2 - 1}$ | Partial fractions: two logarithms |

The same goes for exponentials. $x e^{x^2}$ is a substitution, but $x e^x$ needs parts.

If your first idea fails, try the next one. Then check by differentiating.`,
  blocks: [sort('Which method would you try first?', ['Rewrite first', 'Substitution', 'Parts', 'Partial fractions', 'Complete the square'], [
    ['x·e^(x²)', 1, 'u = x², and x is a multiple of its derivative.'],
    ['x·eˣ', 2, 'It is a product with no inside function. Let u = x.'],
    ['1/((x − 1)(x + 4))', 3, 'The bottom has two different linear factors.'],
    ['1/(x² + 2x + 5)', 4, 'The bottom does not factor. It is (x + 1)² + 4.'],
    ['(x² + 1)/x', 0, 'Divide each term to get x + 1/x.'],
    ['ln x', 2, 'Let u = ln x and dv = dx.'],
  ])],
  checkpoints: [
    last.checkpoints[0],
    q(R`Which integral needs integration by parts?`, [R`$\int x\sin x\,dx$`, R`$\int x\sin(x^2)\,dx$`, R`$\int \sin x\cos x\,dx$`, R`$\int \frac{\sin x}{\cos x}\,dx$`], [
      'Correct. It is a product, and neither factor is the derivative of something inside the other.',
      'Incorrect. Let u = x². The x is a multiple of du.',
      'Incorrect. Let u = sin x. Then cos x dx is du.',
      'Incorrect. Let u = cos x. This is the integral of tan x.',
    ]),
  ],
  revisit: 'Basic rule, rewrite, substitution, parts, then the fraction methods. For a fraction: divide if the top’s degree is not lower, split it if the bottom factors, complete the square if not.',
};

const pack = {
  slug: 'ap-calculus-ab/unit-6',
  subject: 'AP Calculus AB',
  unit: 'Unit 6: Integration and Accumulation of Change',
  examWeight: '15–20% of the AB exam',
  intro:
    'Derivatives tell you how fast something changes. Integrals add that change back up. In this unit you estimate areas, learn the Fundamental Theorem ' +
    'that links the two halves of calculus, and learn the methods for finding antiderivatives.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Calculus',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/calculus/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'Chapters 20–23 used for example order; the signed area and accumulation simulations are rebuilt from its MicroSim ideas.',
    },
  ],
  sections,
};

/** What changes for BC (packs/index.js and scripts/prerender.mjs merge this in). */
export const bc = {
  slug: 'ap-calculus-bc/unit-6',
  subject: 'AP Calculus BC',
  examWeight: '15–20% of the BC exam',
  sections: [...sections.slice(0, -1), ...bcOnly, bcLast],
};

export default pack;
