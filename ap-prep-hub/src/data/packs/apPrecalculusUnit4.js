/**
 * AP Precalculus Unit 4: Functions Involving Parameters, Vectors, and Matrices
 * — study pack.
 *
 * Written against the AP Precalculus CED (topics 4.1–4.14). The CED lists the
 * whole unit as "Additional Topic Available to Schools": none of it is on the
 * AP Exam. The pack says so first, then teaches it for students whose school
 * includes it. It stays inside the CED: no derivatives, no foci, no
 * eigenvectors. Topics share sections, as in Units 1–3.
 *
 * All five simulations (trace, conic, vector, transform, markov) are Apex
 * components. McCreary's "Pre-Calculus" chapters 21–23 cover the same ground;
 * nothing is adapted from them. Every number was recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-precalculus/unit-4',
  subject: 'AP Precalculus',
  unit: 'Unit 4: Functions Involving Parameters, Vectors, and Matrices',
  examWeight: 'none; Unit 4 isn’t tested on the AP Exam',
  intro:
    'The AP Exam covers only Units 1 to 3, so skip this unit if you’re studying for May. It’s here because some schools teach it, and because ' +
    'it helps in calculus, physics and computer science. You’ll describe motion with a parameter, work with conics and vectors, and use matrices to ' +
    'transform the plane and predict change.',
  sections: [
    {
      id: '4.1–4.2',
      ced: '4.1.A–4.2.A',
      title: 'Parametric Functions and Planar Motion',
      minutes: 7,
      summary:
        'A parametric function gives x and y separately, each in terms of a parameter t. Plot points in order of increasing t. The extrema of x(t) and y(t) ' +
        'give the furthest points. Zeros of x(t) are y-intercepts, and zeros of y(t) are x-intercepts.',
      body: String.raw`### Not on the exam
The College Board lists every topic in this unit as optional for schools. None of it is on the AP Exam.

### One input, two outputs
A **parametric function** uses a third variable, the **parameter** $t$, to give both coordinates:

$$f(t) = (x(t),\ y(t))$$

If $t$ is time, $f(t)$ tells you **where** a moving point is at each moment. An ordinary graph shows only the path.

### Making a graph
Take $x = 4t - t^2$ and $y = t - 3$ for $0 \le t \le 5$.

| $t$ | $x$ | $y$ |
|---|---|---|
| 0 | 0 | −3 |
| 1 | 3 | −2 |
| 2 | 4 | −1 |
| 3 | 3 | 0 |
| 4 | 0 | 1 |
| 5 | −5 | 2 |

Plot the points and join them **in order of increasing $t$**. Because the domain is restricted, the path has a start, $(0, -3)$, and an end, $(-5, 2)$.

### What to look for
- **Furthest left or right:** the minimum or maximum of $x(t)$. Here the maximum is $x = 4$, at $t = 2$.
- **Highest or lowest:** the maximum or minimum of $y(t)$.
- **$y$-intercepts:** solve $x(t) = 0$.
- **$x$-intercepts:** solve $y(t) = 0$.

It feels backwards, but it isn't: a point on the $y$-axis has $x = 0$.

${steps({
  title: 'Find the intercepts of x = 4t − t², y = t − 3 for 0 ≤ t ≤ 5.',
  steps: [
    { title: 'y-intercepts: set x(t) = 0', body: '$4t - t^2 = t(4 - t) = 0$, so $t = 0$ or $t = 4$' },
    { title: 'Find y at those times', body: '$y(0) = -3$ and $y(4) = 1$' },
    { title: 'x-intercepts: set y(t) = 0', body: '$t - 3 = 0$, so $t = 3$ and $x(3) = 12 - 9 = 3$' },
  ],
  answer: 'y-intercepts (0, −3) and (0, 1); x-intercept (3, 0)',
})}

### Try it
Play the parabola. Watch the $x(t)$ dot reach its highest point, and see what the path does at that moment.`,
      blocks: [{ type: 'sim', sim: 'trace-lab', props: { preset: 'parabola' } }],
      precheck: {
        question: 'A particle is at x(t) = t − 2, y(t) = t². Where is it at t = 3?',
        choices: ['(1, 9)', '(9, 1)', '(3, 9)', '(1, 6)'],
        answer: 0,
        explanations: [
          'Correct. x(3) = 1 and y(3) = 9.',
          'Incorrect. This swaps the coordinates. x comes first.',
          'Incorrect. 3 is the value of t, not of x.',
          'Incorrect. 3² is 9, not 3 × 2.',
        ],
      },
      checkpoints: [
        {
          question: 'A path is x(t) = t² − 9, y(t) = t + 1. How do you find where it crosses the y-axis?',
          choices: [
            'Solve t² − 9 = 0, then put those values of t into y(t)',
            'Solve t + 1 = 0, then put that value of t into x(t)',
            'Put t = 0 into both equations',
            'Solve t² − 9 = t + 1',
          ],
          answer: 0,
          explanations: [
            'Correct. Points on the y-axis have x = 0. Here t = ±3 gives (0, 4) and (0, −2).',
            'Incorrect. y(t) = 0 gives the x-intercept.',
            'Incorrect. t = 0 gives the point (−9, 1), which isn’t on the y-axis.',
            'Incorrect. That finds where x equals y.',
          ],
        },
        {
          question: 'For x(t) = 6t − t² and y(t) = 2t with 0 ≤ t ≤ 6, what is the furthest right the particle gets?',
          choices: ['x = 9', 'x = 3', 'x = 12', 'x = 0'],
          answer: 0,
          explanations: [
            'Correct. x(t) has its maximum at t = 3, where x = 18 − 9 = 9.',
            'Incorrect. 3 is the time when it happens, not the position.',
            'Incorrect. 12 is the largest value of y(t).',
            'Incorrect. That is where the path starts and ends horizontally.',
          ],
        },
      ],
      revisit:
        'f(t) = (x(t), y(t)). Join points in order of t. Extremes of x(t): furthest left and right. Extremes of y(t): lowest and highest. ' +
        'x(t) = 0 gives y-intercepts, and y(t) = 0 gives x-intercepts.',
    },
    {
      id: '4.3',
      ced: '4.3.A',
      title: 'Direction and Rates of Change',
      minutes: 6,
      summary:
        'If x(t) is increasing, the particle moves right. If y(t) is increasing, it moves up. The slope between two points on the path is the average rate of ' +
        'change of y divided by the average rate of change of x.',
      body: String.raw`### Direction
Look at each coordinate by itself:

| | Increasing | Decreasing |
|---|---|---|
| $x(t)$ | Right | Left |
| $y(t)$ | Up | Down |

For $x = 4t - t^2$ and $y = t - 3$, the particle moves right and up until $t = 2$. After that, $x$ decreases, so it moves left and up.

A path can pass through the **same point twice** in different directions. And two different parametric functions can draw the **same curve**: one may run faster, or backward.

### Average rates and slope
On an interval from $t_1$ to $t_2$, find each average rate separately:

$$\frac{\Delta x}{\Delta t} \qquad \text{and} \qquad \frac{\Delta y}{\Delta t}$$

Their ratio is the **slope of the line** between the two points, as long as the rate for $x$ isn't 0:

$$\text{slope} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t}$$

${steps({
  title: 'For x = 4t − t², y = t − 3, find the slope between t = 0 and t = 2.',
  steps: [
    { title: 'Rate of x', body: '$\\dfrac{x(2) - x(0)}{2 - 0} = \\dfrac{4 - 0}{2} = 2$' },
    { title: 'Rate of y', body: '$\\dfrac{y(2) - y(0)}{2 - 0} = \\dfrac{-1 - (-3)}{2} = 1$' },
    { title: 'Divide, y over x', body: '$\\dfrac{1}{2}$' },
  ],
  answer: 'The slope from (0, −3) to (4, −1) is 1/2.',
})}

Check this one in the simulation above: move $t$ to 2 and read the last three rows.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which way is the particle moving?',
            buckets: ['Right and up', 'Right and down', 'Left and up', 'Left and down'],
            items: [
              { label: 'x = t + 1, y = 5 − t', bucket: 1, why: 'x increases and y decreases.' },
              { label: 'x = −2t, y = 3t', bucket: 2, why: 'x decreases and y increases.' },
              { label: 'x = t², y = t³, when t > 0', bucket: 0, why: 'Both increase when t is positive.' },
              { label: 'x = cos t, y = sin t, just after t = 0', bucket: 2, why: 'Cosine falls from 1 while sine rises from 0.' },
              { label: 'x = 4 − t, y = 1 − 2t', bucket: 3, why: 'Both decrease.' },
              { label: 'x = t², y = t, when t < 0', bucket: 2, why: 't² falls toward 0 as t rises toward 0, while y keeps increasing.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'At some moment, x(t) is decreasing and y(t) is decreasing. Which way is the particle moving?',
        choices: ['Left and down', 'Right and up', 'Left and up', 'It has stopped'],
        answer: 0,
        explanations: [
          'Correct. Decreasing x means left, and decreasing y means down.',
          'Incorrect. That needs both to be increasing.',
          'Incorrect. Moving up needs y(t) to be increasing.',
          'Incorrect. The particle is stopped only if neither coordinate is changing.',
        ],
      },
      checkpoints: [
        {
          question: 'Between t = 1 and t = 3, x goes from 2 to 10 and y goes from 5 to 1. What is the slope between those points?',
          choices: ['−1/2', '−2', '1/2', '4'],
          answer: 0,
          explanations: [
            'Correct. The rates are 4 for x and −2 for y, and −2 ÷ 4 = −1/2.',
            'Incorrect. −2 is the average rate of y alone (or the slope upside down).',
            'Incorrect. y decreases while x increases, so the slope is negative.',
            'Incorrect. 4 is the average rate of x.',
          ],
        },
        {
          question: 'How are (cos t, sin t) and (cos 2t, sin 2t) different for 0 ≤ t ≤ 2π?',
          choices: [
            'They draw the same circle, but the second goes around twice',
            'The second circle has twice the radius',
            'The second goes clockwise',
            'The second draws only half the circle',
          ],
          answer: 0,
          explanations: [
            'Correct. 2t runs from 0 to 4π, which is two full turns.',
            'Incorrect. A radius of 2 would need 2cos t and 2sin t.',
            'Incorrect. Both start at (1, 0) and move up, which is counterclockwise.',
            'Incorrect. Half a circle would need the angle to stop at π.',
          ],
        },
      ],
      revisit:
        'x increasing: right. y increasing: up. Slope between two points = (average rate of y) ÷ (average rate of x). One curve can have many ' +
        'parametrizations, with different speeds and directions.',
    },
    {
      id: '4.4',
      ced: '4.4.A',
      title: 'Circles and Line Segments',
      minutes: 6,
      summary:
        'The unit circle is (cos t, sin t). Multiply by r and add the center to get any circle. A line segment starts at one point and adds a constant rate ' +
        'times t to each coordinate.',
      body: String.raw`### Circles
One counterclockwise trip around the unit circle, starting at $(1, 0)$, is

$$(\cos t,\ \sin t), \quad 0 \le t \le 2\pi$$

Change it the way you'd transform any function:

| Change | Result |
|---|---|
| $h + r\cos t,\ k + r\sin t$ | Center $(h, k)$, radius $r$ |
| $\cos t,\ -\sin t$ | Clockwise |
| $\cos 2t,\ \sin 2t$ | Twice as fast |
| $\sin t,\ \cos t$ | Starts at $(0, 1)$, goes clockwise |

### Line segments
Start at a point, then add rate × time to each coordinate. To go from $(x_1, y_1)$ to $(x_2, y_2)$ while $0 \le t \le 1$:

$$x = x_1 + (x_2 - x_1)\,t$$

$$y = y_1 + (y_2 - y_1)\,t$$

${steps({
  title: 'Parametrize the segment from (−3, 4) to (5, 0) so that it takes 4 seconds.',
  steps: [
    { title: 'Rate for x', body: '$\\dfrac{5 - (-3)}{4} = 2$ units per second' },
    { title: 'Rate for y', body: '$\\dfrac{0 - 4}{4} = -1$ unit per second' },
    { title: 'Start plus rate × time', body: '$x = -3 + 2t$ and $y = 4 - t$ for $0 \\le t \\le 4$' },
    { title: 'Check the end', body: 'At $t = 4$: $(-3 + 8,\\ 4 - 4) = (5, 0)$' },
  ],
  answer: 'x = −3 + 2t, y = 4 − t, for 0 ≤ t ≤ 4',
})}

### Try it
Play the circle, then the clockwise one. Which of the two small graphs changed? Then check the line segment from the example.`,
      blocks: [{ type: 'sim', sim: 'trace-lab', props: { preset: 'circle' } }],
      precheck: {
        question: 'Which function traces a circle of radius 5 centered at the origin?',
        choices: ['(5cos t, 5sin t)', '(cos 5t, sin 5t)', '(5 + cos t, 5 + sin t)', '(cos t, 5sin t)'],
        answer: 0,
        explanations: [
          'Correct. Both coordinates are multiplied by the radius.',
          'Incorrect. This is the unit circle traced 5 times as fast.',
          'Incorrect. This is a radius-1 circle centered at (5, 5).',
          'Incorrect. Only the vertical direction is stretched, so this is an ellipse.',
        ],
      },
      checkpoints: [
        {
          question: 'A Ferris wheel has its center at (0, 12) and a radius of 10. Which function starts at the bottom of the wheel?',
          choices: [
            '(10sin t, 12 − 10cos t)',
            '(10cos t, 12 + 10sin t)',
            '(10sin t, 12 + 10cos t)',
            '(12 + 10sin t, −10cos t)',
          ],
          answer: 0,
          explanations: [
            'Correct. At t = 0 it is at (0, 2), which is 10 below the center.',
            'Incorrect. At t = 0 this is at (10, 12), the right side.',
            'Incorrect. At t = 0 this is at (0, 22), the top.',
            'Incorrect. This circle is centered at (12, 0).',
          ],
        },
        {
          question: 'A particle moves along x = 1 + 3t, y = 2 − 5t for 0 ≤ t ≤ 2. Where does it end?',
          choices: ['(7, −8)', '(4, −3)', '(1, 2)', '(6, −10)'],
          answer: 0,
          explanations: [
            'Correct. x = 1 + 6 = 7 and y = 2 − 10 = −8.',
            'Incorrect. That is its position at t = 1.',
            'Incorrect. That is where it starts.',
            'Incorrect. This leaves out the starting point.',
          ],
        },
      ],
      revisit:
        'Circle: (h + r cos t, k + r sin t). A minus sign on sine makes it clockwise. Segment: start + (change)·t for 0 ≤ t ≤ 1, or start + rate·t for ' +
        'other times.',
    },
    {
      id: '4.5',
      ced: '4.5.A–B',
      title: 'Implicitly Defined Functions',
      minutes: 5,
      summary:
        'An equation in x and y can describe one or more functions without being solved for y. Solve for a variable to get part of the graph as a function. ' +
        'The sign of the ratio of changes tells you whether x and y move together or in opposite ways.',
      body: String.raw`### Hidden functions
$x^2 + y^2 = 25$ isn't solved for $y$, but it still relates $x$ and $y$. It's an **implicit** equation. Its graph is every point that makes it true, such as $(3, 4)$, $(3, -4)$ and $(-5, 0)$.

The whole circle fails the vertical line test. Solving for $y$ splits it into **two functions**:

$$y = \sqrt{25 - x^2} \quad \text{and} \quad y = -\sqrt{25 - x^2}$$

${graph({
  title: 'One equation, two functions: x² + y² = r²',
  x: [-7, 7],
  y: [-7, 7],
  equal: true,
  params: { r: { value: 5, min: 2, max: 6, step: 0.5, label: 'radius r' } },
  curves: [
    { expr: 'sqrt(r^2 - x^2)', label: 'top half' },
    { expr: '-sqrt(r^2 - x^2)', label: 'bottom half' },
  ],
})}

### How x and y change together
Pick two points close together on the graph and look at $\dfrac{\Delta y}{\Delta x}$:

- **Positive:** $x$ and $y$ increase together, or decrease together.
- **Negative:** one increases while the other decreases.
- $\Delta y = 0$ while $x$ changes: the graph is **horizontal** there.
- $\Delta x = 0$ while $y$ changes: the graph is **vertical** there.

On the circle, near $(3, 4)$, a small step right goes down, so the ratio is negative. Near $(-3, 4)$ it's positive.`,
      blocks: [],
      precheck: {
        question: 'Which point is on the graph of x² + 4y² = 20?',
        choices: ['(2, 2)', '(4, 2)', '(0, 5)', '(2, 4)'],
        answer: 0,
        explanations: [
          'Correct. 4 + 4(4) = 20.',
          'Incorrect. 16 + 16 = 32.',
          'Incorrect. 0 + 4(25) = 100.',
          'Incorrect. 4 + 4(16) = 68.',
        ],
      },
      checkpoints: [
        {
          question: 'Solving x = y² for y gives which functions?',
          choices: ['y = √x and y = −√x', 'y = √x only', 'y = x²', 'y = 1/x²'],
          answer: 0,
          explanations: [
            'Correct. Each positive x has two values of y, one above the axis and one below.',
            'Incorrect. This leaves out the bottom half, such as the point (4, −2).',
            'Incorrect. That is the inverse, not the same graph.',
            'Incorrect. Undoing a square takes a square root, not a reciprocal.',
          ],
        },
        {
          question: 'On an implicitly defined curve, two nearby points are (1.0, 3.0) and (1.1, 2.8). What does this suggest?',
          choices: [
            'Near there, y decreases as x increases',
            'Near there, x and y increase together',
            'The graph is horizontal there',
            'The graph is vertical there',
          ],
          answer: 0,
          explanations: [
            'Correct. Δy/Δx = −0.2/0.1 = −2, which is negative.',
            'Incorrect. That needs a positive ratio.',
            'Incorrect. y changed from 3.0 to 2.8.',
            'Incorrect. x changed from 1.0 to 1.1.',
          ],
        },
      ],
      revisit:
        'Implicit: x and y are related, but y isn’t alone. Solving for y can give two functions. Δy/Δx positive: they move together. Negative: ' +
        'opposite ways. Δy = 0: horizontal. Δx = 0: vertical.',
    },
    {
      id: '4.6',
      ced: '4.6.A',
      title: 'Conic Sections',
      minutes: 8,
      summary:
        'Parabolas square one variable. Ellipses add two squared terms, and hyperbolas subtract them. The center or vertex is (h, k), and the signs flip ' +
        'inside the parentheses.',
      body: String.raw`### Tell them apart
| Conic | Standard form |
|---|---|
| **Parabola**, up or down | $y - k = a(x - h)^2$ |
| **Parabola**, left or right | $x - h = a(y - k)^2$ |
| **Ellipse** | $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$ |
| **Hyperbola**, left and right | $\frac{(x-h)^2}{a^2} - \frac{(y-k)^2}{b^2} = 1$ |
| **Hyperbola**, up and down | $\frac{(y-k)^2}{b^2} - \frac{(x-h)^2}{a^2} = 1$ |

- **One** squared variable: a parabola.
- Two squares **added**: an ellipse. If $a = b$, it's a circle.
- Two squares **subtracted**: a hyperbola. It opens along the **positive** variable's axis.

$a$ always goes with $x$ (horizontal), and $b$ always goes with $y$ (vertical).

### Asymptotes of a hyperbola
$$y - k = \pm\frac{b}{a}(x - h)$$

To sketch one, draw a box that reaches $a$ to each side of the center and $b$ up and down. The diagonals of the box are the asymptotes.

${steps({
  title: 'Describe (x − 1)²/9 − (y + 2)²/4 = 1.',
  steps: [
    { title: 'Which conic?', body: 'Two squares, subtracted: a hyperbola. The $x$ term is positive, so it opens left and right.' },
    { title: 'Center', body: '$y + 2$ is $y - (-2)$, so the center is $(1, -2)$.' },
    { title: 'a and b', body: '$a^2 = 9$ and $b^2 = 4$, so $a = 3$ and $b = 2$.' },
    { title: 'Vertices', body: 'Move $a = 3$ left and right: $(-2, -2)$ and $(4, -2)$' },
    { title: 'Asymptotes', body: '$y + 2 = \\pm\\dfrac{2}{3}(x - 1)$' },
  ],
  answer: 'A hyperbola centered at (1, −2) that opens left and right, with vertices (−2, −2) and (4, −2)',
})}

### Try it
Set the ellipse so that $a = b$. Then switch between the two hyperbolas with the same numbers. The box and the asymptotes stay put. What changes?`,
      blocks: [{ type: 'sim', sim: 'conic-lab', props: { preset: 'ellipse' } }],
      precheck: {
        question: 'What kind of graph is x²/25 + y²/9 = 1?',
        choices: ['An ellipse', 'A hyperbola', 'A parabola', 'A circle'],
        answer: 0,
        explanations: [
          'Correct. Two squares are added, with different denominators.',
          'Incorrect. A hyperbola subtracts one square from the other.',
          'Incorrect. A parabola has only one squared variable.',
          'Incorrect. A circle needs the two denominators to be equal.',
        ],
      },
      checkpoints: [
        {
          question: 'Which equation is an ellipse centered at (−2, 3) with horizontal radius 5 and vertical radius 1?',
          choices: [
            '(x + 2)²/25 + (y − 3)² = 1',
            '(x − 2)²/25 + (y + 3)² = 1',
            '(x + 2)²/5 + (y − 3)² = 1',
            '(x + 2)² + (y − 3)²/25 = 1',
          ],
          answer: 0,
          explanations: [
            'Correct. a² = 25 is under x, b² = 1, and the signs are the opposite of the center’s.',
            'Incorrect. This is centered at (2, −3).',
            'Incorrect. The denominator is a², which is 25, not 5.',
            'Incorrect. This one has vertical radius 5.',
          ],
        },
        {
          question: 'A parabola is given by x − 4 = −2(y + 1)². Which way does it open, and from where?',
          choices: [
            'Left, from (4, −1)',
            'Down, from (4, −1)',
            'Left, from (−1, 4)',
            'Right, from (4, 1)',
          ],
          answer: 0,
          explanations: [
            'Correct. y is squared, so it opens sideways, and a is negative, so it opens left.',
            'Incorrect. It would open down if x were squared.',
            'Incorrect. h goes with x, so the vertex is (4, −1).',
            'Incorrect. a = −2 is negative, and k is −1.',
          ],
        },
      ],
      revisit:
        'One square: parabola. Added: ellipse. Subtracted: hyperbola, opening along the positive variable. (h, k) has the opposite signs from the equation. ' +
        'Asymptotes: y − k = ±(b/a)(x − h).',
    },
    {
      id: '4.7',
      ced: '4.7.A–B',
      title: 'Parametrizing Curves',
      minutes: 6,
      summary:
        'For y = f(x), let x = t and y = f(t). Swap the two for the inverse. Ellipses use cosine and sine. Hyperbolas use secant and tangent. A ' +
        'parametrization is right if it satisfies the equation for every t.',
      body: String.raw`### From an equation to a parameter
A **parametrization** of a curve is a pair $(x(t), y(t))$ that satisfies the curve's equation for **every** $t$ in the domain.

| Curve | $x(t)$ | $y(t)$ |
|---|---|---|
| $y = f(x)$ | $t$ | $f(t)$ |
| Its inverse, or $x = f(y)$ | $f(t)$ | $t$ |
| Ellipse | $h + a\cos t$ | $k + b\sin t$ |
| Hyperbola, left and right | $h + a\sec t$ | $k + b\tan t$ |
| Hyperbola, up and down | $h + a\tan t$ | $k + b\sec t$ |

### Why these work
The ellipse uses $\cos^2 t + \sin^2 t = 1$. The hyperbola uses $\sec^2 t - \tan^2 t = 1$. Each identity has the same shape as the equation: a sum for one, and a difference for the other.

**Secant goes with the positive term**, just as it does in the identity.

${steps({
  title: 'Parametrize (x − 1)²/16 + (y + 1)²/4 = 1 and check it.',
  steps: [
    { title: 'Read the ellipse', body: 'Center $(1, -1)$, $a = 4$, $b = 2$' },
    { title: 'Write x and y', body: '$x = 1 + 4\\cos t$ and $y = -1 + 2\\sin t$ for $0 \\le t \\le 2\\pi$' },
    { title: 'Substitute', body: '$\\dfrac{(4\\cos t)^2}{16} + \\dfrac{(2\\sin t)^2}{4} = \\cos^2 t + \\sin^2 t$' },
    { title: 'Simplify', body: 'That equals 1 for every $t$, so it works.' },
  ],
  answer: 'x = 1 + 4cos t, y = −1 + 2sin t, for 0 ≤ t ≤ 2π',
})}

### Try it
Play the hyperbola. The point disappears at $t = \frac{\pi}{2}$ and $\frac{3\pi}{2}$, where $\cos t = 0$. What happens to the path there?`,
      blocks: [{ type: 'sim', sim: 'trace-lab', props: { preset: 'hyperbola' } }],
      precheck: {
        question: 'Which is a parametrization of y = x² + 1?',
        choices: ['(t, t² + 1)', '(t² + 1, t)', '(t, t + 1)', '(t², t² + 1)'],
        answer: 0,
        explanations: [
          'Correct. Let x = t, and then y = t² + 1.',
          'Incorrect. This is the inverse relation, x = y² + 1.',
          'Incorrect. This is the line y = x + 1.',
          'Incorrect. Here y = x + 1, because both use t².',
        ],
      },
      checkpoints: [
        {
          question: 'Which parametrization fits y²/9 − x²/4 = 1?',
          choices: [
            '(2tan t, 3sec t)',
            '(2sec t, 3tan t)',
            '(2cos t, 3sin t)',
            '(4tan t, 9sec t)',
          ],
          answer: 0,
          explanations: [
            'Correct. y²/9 is sec²t and x²/4 is tan²t, and their difference is 1.',
            'Incorrect. This fits x²/4 − y²/9 = 1, which opens left and right.',
            'Incorrect. This fits the ellipse x²/4 + y²/9 = 1.',
            'Incorrect. Use a and b, not their squares.',
          ],
        },
        {
          question: 'How can you graph the inverse of f(x) = x³ + x without solving for it?',
          choices: [
            'Plot (t³ + t, t)',
            'Plot (t, t³ + t)',
            'Plot (t, 1/(t³ + t))',
            'Plot (−t, t³ + t)',
          ],
          answer: 0,
          explanations: [
            'Correct. An inverse swaps the inputs and outputs, so swap the coordinates.',
            'Incorrect. This is f itself.',
            'Incorrect. This is the reciprocal of f, not its inverse.',
            'Incorrect. This reflects f over the y-axis.',
          ],
        },
      ],
      revisit:
        'y = f(x): (t, f(t)). Inverse: (f(t), t). Ellipse: cosine and sine. Hyperbola: secant with the positive term, tangent with the other. Check by ' +
        'substituting.',
    },
    {
      id: '4.8',
      ced: '4.8.A–D',
      title: 'Vectors',
      minutes: 9,
      summary:
        'A vector has a magnitude and a direction. Subtract the tail from the head to get its components. Add vectors by components. The dot product gives ' +
        'the angle between two vectors, and it is 0 when they are perpendicular.',
      body: String.raw`### Components and magnitude
A **vector** is a directed segment with a **tail** and a **head**. From $P_1 = (x_1, y_1)$ to $P_2 = (x_2, y_2)$:

$$\vec{v} = \langle x_2 - x_1,\ y_2 - y_1 \rangle$$

For $\langle a, b \rangle$, the **magnitude** is its length: $\sqrt{a^2 + b^2}$.

If you know the magnitude $m$ and the angle $\theta$ from the positive $x$-axis, the components are $\langle m\cos\theta,\ m\sin\theta \rangle$.

### Combining vectors
- **Add** matching components: $\langle 4, 1 \rangle + \langle -1, 3 \rangle = \langle 3, 4 \rangle$. On a graph, put the second tail on the first head.
- **Multiply by a constant** $c$: $c\langle a, b \rangle = \langle ca, cb \rangle$. The result is parallel to the original. If $c$ is negative, it points the opposite way.
- **Unit vector:** divide by the magnitude. The result has length 1.
- $\vec{i} = \langle 1, 0 \rangle$ and $\vec{j} = \langle 0, 1 \rangle$, so $\langle 3, 4 \rangle = 3\vec{i} + 4\vec{j}$.

### Dot product and angle
The **dot product** is a number, not a vector:

$$\langle a, b \rangle \cdot \langle c, d \rangle = ac + bd$$

It also equals the two magnitudes times the cosine of the angle between them. So you can find the angle:

$$\cos\theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}|\,|\vec{v}|}$$

A dot product of **0** means the vectors are **perpendicular**.

${steps({
  title: 'Find the angle between u = ⟨3, 4⟩ and v = ⟨4, 3⟩.',
  steps: [
    { title: 'Dot product', body: '$(3)(4) + (4)(3) = 24$' },
    { title: 'Magnitudes', body: '$\\sqrt{9 + 16} = 5$ for both' },
    { title: 'Cosine of the angle', body: '$\\cos\\theta = \\dfrac{24}{25} = 0.96$' },
    { title: 'Angle', body: '$\\theta = \\cos^{-1}(0.96) \\approx 16.3°$' },
  ],
  answer: 'About 16.3°',
})}

When two vectors and their sum form a triangle, the **Law of Cosines** and **Law of Sines** also work for finding missing sides and angles.

### Try it
In the "Dot product and angle" view, turn $\vec{v}$ until the dot product is 0. Then find a different $\vec{v}$ that also gives 0.`,
      blocks: [{ type: 'sim', sim: 'vector-lab', props: { preset: 'sum' } }],
      precheck: {
        question: 'What is the vector from (2, 5) to (6, 2)?',
        choices: ['⟨4, −3⟩', '⟨−4, 3⟩', '⟨8, 7⟩', '⟨4, 3⟩'],
        answer: 0,
        explanations: [
          'Correct. Head minus tail: 6 − 2 = 4 and 2 − 5 = −3.',
          'Incorrect. This goes the other way, from (6, 2) to (2, 5).',
          'Incorrect. Subtract the coordinates instead of adding them.',
          'Incorrect. The vector goes down, so the second component is negative.',
        ],
      },
      checkpoints: [
        {
          question: 'Which vector is perpendicular to ⟨2, −6⟩?',
          choices: ['⟨3, 1⟩', '⟨−1, 3⟩', '⟨−2, 6⟩', '⟨6, −2⟩'],
          answer: 0,
          explanations: [
            'Correct. (2)(3) + (−6)(1) = 0.',
            'Incorrect. This is −1/2 times the original, so it is parallel.',
            'Incorrect. This points in exactly the opposite direction.',
            'Incorrect. (2)(6) + (−6)(−2) = 24, not 0.',
          ],
        },
        {
          question: 'What is the unit vector in the direction of ⟨−5, 12⟩?',
          choices: ['⟨−5/13, 12/13⟩', '⟨−5/7, 12/7⟩', '⟨−1, 1⟩', '⟨5/13, −12/13⟩'],
          answer: 0,
          explanations: [
            'Correct. The magnitude is √(25 + 144) = 13, and each component is divided by it.',
            'Incorrect. 7 is the sum of the components, not the magnitude.',
            'Incorrect. Its magnitude is √2, and it points in a different direction.',
            'Incorrect. This unit vector points the opposite way.',
          ],
        },
      ],
      revisit:
        'Head minus tail. Magnitude √(a² + b²). Add by components. Unit vector: divide by the magnitude. Dot product ac + bd = |u||v|cos θ. ' +
        'Zero means perpendicular.',
    },
    {
      id: '4.9',
      ced: '4.9.A',
      title: 'Vector-Valued Functions',
      minutes: 5,
      summary:
        'A position vector p(t) = ⟨x(t), y(t)⟩ says where a particle is. Its magnitude is the distance from the origin. The signs of the velocity vector’s ' +
        'components give the direction, and its magnitude is the speed.',
      body: String.raw`### Position as a vector
Write a parametric function with vector notation, and it's a **vector-valued function**:

$$\vec{p}(t) = \langle x(t),\ y(t) \rangle = x(t)\,\vec{i} + y(t)\,\vec{j}$$

The vector points from the origin to the particle. Its **magnitude is the distance from the origin**.

### Velocity
A second vector function, $\vec{v}(t)$, can give the particle's **velocity**.

| Part of $\vec{v}(t)$ | Tells you |
|---|---|
| Sign of the first component | + right, − left |
| Sign of the second component | + up, − down |
| Magnitude | **Speed** |

In this course, you're given the velocity function. Calculus shows how to find it from the position.

${steps({
  title: 'p(t) = ⟨t² − 1, 4t⟩ and v(t) = ⟨2t, 4⟩, in meters and seconds. Describe the motion at t = 1.5.',
  steps: [
    { title: 'Position', body: '$\\vec{p}(1.5) = \\langle 2.25 - 1,\\ 6 \\rangle = \\langle 1.25,\\ 6 \\rangle$' },
    { title: 'Distance from the origin', body: '$\\sqrt{1.25^2 + 6^2} \\approx 6.13$ m' },
    { title: 'Velocity', body: '$\\vec{v}(1.5) = \\langle 3, 4 \\rangle$: both are positive, so it moves right and up' },
    { title: 'Speed', body: '$\\sqrt{3^2 + 4^2} = 5$ m/s' },
  ],
  answer: 'About 6.13 m from the origin, moving right and up at 5 m/s',
})}`,
      blocks: [],
      precheck: {
        question: 'A particle’s velocity is v(t) = ⟨−3, 2⟩. Which way is it moving?',
        choices: ['Left and up', 'Right and down', 'Left and down', 'Toward the point (−3, 2)'],
        answer: 0,
        explanations: [
          'Correct. The first component is negative and the second is positive.',
          'Incorrect. This reverses both signs.',
          'Incorrect. The second component is positive, so it moves up.',
          'Incorrect. Velocity gives a direction and a speed, not a destination.',
        ],
      },
      checkpoints: [
        {
          question: 'At t = 2, p(2) = ⟨6, 8⟩ and v(2) = ⟨−5, 12⟩. What is the particle’s speed?',
          choices: ['13', '10', '7', '17'],
          answer: 0,
          explanations: [
            'Correct. Speed is the magnitude of the velocity: √(25 + 144) = 13.',
            'Incorrect. 10 is the magnitude of the position, which is the distance from the origin.',
            'Incorrect. That adds the components, −5 + 12.',
            'Incorrect. That adds 5 and 12 instead of using the square root of the sum of squares.',
          ],
        },
        {
          question: 'A particle has position p(t) = ⟨3cos t, 3sin t⟩. What is true of its distance from the origin?',
          choices: [
            'It is always 3',
            'It grows as t grows',
            'It goes back and forth between 0 and 3',
            'It is always 9',
          ],
          answer: 0,
          explanations: [
            'Correct. √(9cos²t + 9sin²t) = √9 = 3.',
            'Incorrect. The particle stays on a circle.',
            'Incorrect. Each component goes through 0, but not at the same time.',
            'Incorrect. 9 is the square of the distance.',
          ],
        },
      ],
      revisit:
        'p(t): where it is; |p(t)| is the distance from the origin. v(t): the signs give the direction, and |v(t)| is the speed.',
    },
    {
      id: '4.10–4.11',
      ced: '4.10.A–4.11.B',
      title: 'Matrices, Determinants and Inverses',
      minutes: 9,
      summary:
        'Multiply matrices row by column. The inner sizes must match. For a 2 × 2 matrix, the determinant is ad − bc. If it isn’t 0, the matrix has an ' +
        'inverse, and its absolute value is the area of a parallelogram.',
      body: String.raw`### Multiplying
An $n \times m$ matrix has $n$ rows and $m$ columns. You can multiply $A$ by $B$ only if the **columns of $A$ match the rows of $B$**:

$$(n \times m)(m \times p) \to n \times p$$

Each entry is a **dot product**: row $i$ of the first with column $j$ of the second.

${steps({
  title: 'Multiply two 2 × 2 matrices.',
  steps: [
    { title: 'Set it up', body: '$\\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix} \\begin{bmatrix} 4 & -1 \\\\ 5 & 2 \\end{bmatrix}$' },
    { title: 'Row 1', body: '$2(4) + 1(5) = 13$ and $2(-1) + 1(2) = 0$' },
    { title: 'Row 2', body: '$0(4) + 3(5) = 15$ and $0(-1) + 3(2) = 6$' },
    { title: 'Result', body: '$\\begin{bmatrix} 13 & 0 \\\\ 15 & 6 \\end{bmatrix}$' },
  ],
  answer: 'Row 1 is 13, 0. Row 2 is 15, 6.',
})}

**Order matters.** $AB$ and $BA$ are usually different.

### Determinant
$$\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$$

- $|\det|$ is the **area of the parallelogram** made by the two columns (or the two rows).
- If the determinant is **0**, the two vectors are **parallel**, and there's no area.

### Inverse
The **identity matrix** $I$ has 1s on the diagonal and 0s elsewhere. Multiplying by it changes nothing. A matrix times its **inverse** is $I$.

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

Swap $a$ and $d$, change the signs of $b$ and $c$, and divide by the determinant. If the determinant is 0, you can't divide, so there's **no inverse**.

For example, $\begin{bmatrix} 3 & 1 \\ 4 & 2 \end{bmatrix}$ has determinant $6 - 4 = 2$. Its inverse is $\begin{bmatrix} 1 & -0.5 \\ -2 & 1.5 \end{bmatrix}$.`,
      blocks: [],
      precheck: {
        question: 'A is 2 × 3 and B is 3 × 4. What size is AB?',
        choices: ['2 × 4', '3 × 3', '4 × 2', 'AB can’t be found'],
        answer: 0,
        explanations: [
          'Correct. The inner 3s match, and the outer numbers give the size.',
          'Incorrect. The inner numbers are used up. Keep the outer ones.',
          'Incorrect. The rows come from A, so 2 is first.',
          'Incorrect. A has 3 columns and B has 3 rows, so it works.',
        ],
      },
      checkpoints: [
        {
          question: 'Which vectors make a parallelogram with area 10?',
          choices: [
            '⟨4, 2⟩ and ⟨1, 3⟩',
            '⟨4, 2⟩ and ⟨3, 1⟩',
            '⟨5, 2⟩ and ⟨10, 4⟩',
            '⟨5, 0⟩ and ⟨0, 5⟩',
          ],
          answer: 0,
          explanations: [
            'Correct. |(4)(3) − (2)(1)| = 10.',
            'Incorrect. |(4)(1) − (2)(3)| = 2.',
            'Incorrect. These are parallel, so the area is 0.',
            'Incorrect. This square has area 25.',
          ],
        },
        {
          question: 'For what value of k does the matrix with rows 6, k and 3, 2 have no inverse?',
          choices: ['4', '−4', '9', '1'],
          answer: 0,
          explanations: [
            'Correct. The determinant is 12 − 3k, which is 0 when k = 4.',
            'Incorrect. That gives 12 + 12 = 24, so there is an inverse.',
            'Incorrect. That gives 12 − 27 = −15.',
            'Incorrect. That gives 12 − 3 = 9.',
          ],
        },
      ],
      revisit:
        'Row dot column. Inner sizes match. det = ad − bc; its absolute value is an area. det = 0: parallel vectors, no inverse. Inverse: swap a and d, ' +
        'negate b and c, divide by det.',
    },
    {
      id: '4.12–4.13',
      ced: '4.12.A–4.13.C',
      title: 'Linear Transformations and Matrices',
      minutes: 9,
      summary:
        'A 2 × 2 matrix is a function that moves vectors. Its columns are where i and j go. The absolute value of the determinant is how much areas grow. ' +
        'Multiplying matrices does one transformation after another, and the inverse undoes it.',
      body: String.raw`### A matrix is a function
Multiply a vector by a $2 \times 2$ matrix and you get a new vector:

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} ax + by \\ cx + dy \end{bmatrix}$$

This is a **linear transformation**. It always sends the zero vector to itself. To transform several vectors at once, put them in the columns of a $2 \times n$ matrix.

### Read the columns
- Column 1 is where $\vec{i} = \langle 1, 0 \rangle$ goes.
- Column 2 is where $\vec{j} = \langle 0, 1 \rangle$ goes.

So if you know where $\vec{i}$ and $\vec{j}$ land, you can write the matrix.

${steps({
  title: 'Find the matrix that rotates every vector 90° counterclockwise.',
  steps: [
    { title: 'Where does i go?', body: '$\\langle 1, 0 \\rangle$ turns to point up: $\\langle 0, 1 \\rangle$. That is column 1.' },
    { title: 'Where does j go?', body: '$\\langle 0, 1 \\rangle$ turns to point left: $\\langle -1, 0 \\rangle$. That is column 2.' },
    { title: 'Write the columns', body: '$\\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$' },
    { title: 'Try it on ⟨3, 2⟩', body: '$\\langle 0(3) - 1(2),\\ 1(3) + 0(2) \\rangle = \\langle -2, 3 \\rangle$' },
  ],
  answer: 'Row 1 is 0, −1. Row 2 is 1, 0.',
})}

For any counterclockwise angle $\theta$, the rotation matrix is

$$\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$$

### Area, combining and undoing
- **Area:** every region's area is multiplied by $|\det A|$.
- **Combining:** doing $B$ first and then $A$ is the single matrix $AB$. The one nearest the vector goes first.
- **Undoing:** $A^{-1}$ reverses $A$. If $\det A = 0$, the plane is flattened and can't be restored.

### Try it
Pick each matrix and predict where the arrows ⟨1, 0⟩ and ⟨0, 1⟩ will land. Then make your own matrix that doubles the area.`,
      blocks: [{ type: 'sim', sim: 'transform-lab', props: { preset: 'rotate90' } }],
      precheck: {
        question: 'A linear transformation sends ⟨1, 0⟩ to ⟨2, 5⟩ and ⟨0, 1⟩ to ⟨−1, 3⟩. What is the first row of its matrix?',
        choices: ['2, −1', '2, 5', '−1, 3', '5, 3'],
        answer: 0,
        explanations: [
          'Correct. The images are the columns, so row 1 takes the first component of each.',
          'Incorrect. That is column 1, not row 1.',
          'Incorrect. That is column 2.',
          'Incorrect. That is row 2.',
        ],
      },
      checkpoints: [
        {
          question: 'A triangle has area 6. A matrix with rows 3, 1 and 1, −1 transforms it. What is the new area?',
          choices: ['24', '−24', '12', '10'],
          answer: 0,
          explanations: [
            'Correct. The determinant is −3 − 1 = −4, and 6 × |−4| = 24.',
            'Incorrect. Use the absolute value. Area can’t be negative.',
            'Incorrect. 12 would need a determinant of ±2. This one is (3)(−1) − (1)(1) = −4.',
            'Incorrect. Multiply the area by 4 instead of adding 4.',
          ],
        },
        {
          question: 'R rotates a vector, and S stretches it. Which product rotates first and then stretches?',
          choices: ['SR', 'RS', 'R + S', 'S⁻¹R'],
          answer: 0,
          explanations: [
            'Correct. In SRv, R is next to the vector, so it acts first.',
            'Incorrect. RSv stretches first and then rotates.',
            'Incorrect. Adding matrices isn’t the same as doing one after the other.',
            'Incorrect. S⁻¹ undoes the stretch.',
          ],
        },
      ],
      revisit:
        'Columns = where i and j go. Area scale = |det|. AB means B first, then A. Rotation: cos θ, −sin θ over sin θ, cos θ. The inverse undoes it, if ' +
        'det isn’t 0.',
    },
    {
      id: '4.14',
      ced: '4.14.A–B',
      title: 'Matrices Modeling Contexts',
      minutes: 7,
      summary:
        'A transition matrix holds the rates of moving between two states. Multiply it by the current state to get the next one. Repeating leads to a steady ' +
        'state. The inverse matrix takes you back.',
      body: String.raw`### Build the matrix
Each week, 80% of students who buy lunch buy it again, and 20% switch to bringing it. Of those who bring lunch, 70% bring it again and 30% switch to buying.

$$T = \begin{bmatrix} 0.8 & 0.3 \\ 0.2 & 0.7 \end{bmatrix}$$

- **Columns** are where students are **now** (buy, bring).
- **Rows** are where they go **next** (buy, bring).
- Each column adds to **1**, because everyone goes somewhere.

### Predict the future
Put the current numbers in a **state vector** and multiply.

${steps({
  title: 'Of 500 students, 100 buy lunch and 400 bring it. Predict the next two weeks.',
  steps: [
    { title: 'Week 1, buying', body: '$0.8(100) + 0.3(400) = 200$' },
    { title: 'Week 1, bringing', body: '$0.2(100) + 0.7(400) = 300$. Check: $200 + 300 = 500$' },
    { title: 'Week 2, buying', body: '$0.8(200) + 0.3(300) = 250$' },
    { title: 'Week 2, bringing', body: '$0.2(200) + 0.7(300) = 250$' },
  ],
  answer: 'Week 1: 200 buy and 300 bring. Week 2: 250 buy and 250 bring.',
})}

After $n$ weeks, the state is $T^n$ times the starting vector.

### The steady state
Keep going and the numbers settle at 300 buying and 200 bringing. This is the **steady state**: multiplying by $T$ doesn't change it.

$$0.8(300) + 0.3(200) = 300$$

Students still switch every week. The numbers going each way are just equal: 60 stop buying and 60 start.

### Go backward
To find **last** week's numbers, multiply the current state by $T^{-1}$.

### Try it
Change how many students buy lunch in week 0. Does the steady state move? Then change one of the switching rates.`,
      blocks: [{ type: 'sim', sim: 'markov-lab' }],
      precheck: {
        question: 'Each year, 10% of city residents move to the suburbs, and the rest stay. What goes in the city column of the transition matrix?',
        choices: ['0.9 and 0.1', '0.1 and 0.1', '0.9 and 0.9', '10 and 90'],
        answer: 0,
        explanations: [
          'Correct. 90% stay and 10% leave, which adds to 1.',
          'Incorrect. The column has to add to 1.',
          'Incorrect. The column has to add to 1.',
          'Incorrect. Use decimals, or the totals will be 100 times too large.',
        ],
      },
      checkpoints: [
        {
          question: 'A town has 400 bus riders and 600 drivers. Each month, 25% of riders switch to driving, and 10% of drivers switch to the bus. How many ride the bus next month?',
          choices: ['360', '300', '460', '160'],
          answer: 0,
          explanations: [
            'Correct. 0.75(400) + 0.10(600) = 300 + 60 = 360.',
            'Incorrect. This counts the riders who stay but leaves out the 60 new ones.',
            'Incorrect. This adds the new riders but forgets that 100 left.',
            'Incorrect. This counts the riders who left plus the new riders.',
          ],
        },
        {
          question: 'What is true at the steady state of a two-state model?',
          choices: [
            'The numbers in each state stay the same, because equal numbers switch each way',
            'Nobody switches any more',
            'Both states always have the same number of people',
            'It depends on how many started in each state',
          ],
          answer: 0,
          explanations: [
            'Correct. The flows cancel, so the totals don’t change.',
            'Incorrect. The rates still apply, so people keep switching.',
            'Incorrect. The split depends on the rates. In the lunch example it is 300 and 200.',
            'Incorrect. The split comes from the switching rates, not from the start.',
          ],
        },
      ],
      revisit:
        'Columns: now. Rows: next. Columns add to 1. Next state = T × current state. Repeat to approach the steady state. T⁻¹ gives the previous state.',
    },
  ],
};

export default pack;
