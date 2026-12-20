/**
 * AP Precalculus Unit 3: Trigonometric and Polar Functions — study pack.
 *
 * Written against the AP Precalculus CED (current edition on AP Central,
 * topics 3.1–3.15). Follows its order: periodic behavior, the unit circle,
 * sine and cosine graphs, sinusoidal transformations and models, tangent and
 * the inverse functions, equations and the reciprocal functions, identities,
 * then polar coordinates, polar graphs and their rates of change. Related
 * topics share a section, as in Units 1–2. Simulations: the unit circle, two
 * interactive graphs and the polar graph tracer, plus a sort. Every worked
 * number was recomputed. Written from the CED; no textbook text was adapted.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-precalculus/unit-3',
  subject: 'AP Precalculus',
  unit: 'Unit 3: Trigonometric and Polar Functions',
  examWeight: '30–35% of the multiple-choice section',
  intro:
    'Some patterns repeat: tides, a Ferris wheel, daylight hours. This unit builds the functions that model them, starting from ' +
    'the unit circle. Sine and cosine become graphs, then transformed sinusoidal models; tangent, the inverse functions and the ' +
    'reciprocal functions follow, with equations and identities. It ends with polar coordinates, where an angle and a distance ' +
    'locate a point, and the curves that polar functions draw.',
  sections: [
    {
      id: '3.1',
      ced: '3.1.A–3.1.B',
      title: 'Periodic Phenomena',
      minutes: 6,
      summary:
        'A periodic function repeats its outputs over intervals of the same length. The period is the smallest such length, so one ' +
        'cycle determines the whole graph. Within a cycle you can describe where the function increases, decreases and changes ' +
        'concavity, and those features repeat every period.',
      body: String.raw`### What makes a function periodic
A function $f$ is **periodic** if there is a positive number $k$ with $f(x + k) = f(x)$ for every $x$ in its domain. The smallest such $k$ is the **period**.

- Because each cycle repeats, the graph on **any one interval of width $k$** tells you the whole function.
- To estimate the period from data or a graph, measure between **consecutive maxima** (or consecutive minima, or matching midline crossings).
- Increasing and decreasing intervals, concavity and rates of change all repeat with the same period.

| Situation | What repeats | Period |
|---|---|---|
| A Ferris wheel rider's height | One full turn | Time for one revolution |
| Ocean tides | High tide to high tide | About 12.4 hours |
| Hours of daylight | One year of seasons | About 365 days |

### Reading one cycle
Inside one cycle, a periodic function often rises, peaks, falls and bottoms out. Near a maximum it is **concave down**; near a minimum it is **concave up**. Its rate of change is largest in size between an extreme and the next one, where the graph is steepest.`,
      blocks: [],
      precheck: {
        question: 'A periodic function has maxima at x = 3, x = 11 and x = 19, and no maxima in between. What is its period?',
        choices: ['8', '3', '11', '16'],
        answer: 0,
        explanations: [
          'Correct. Consecutive maxima are 8 apart, so the function repeats every 8 units.',
          'Incorrect. 3 is where a maximum occurs, not the distance between maxima.',
          'Incorrect. 11 is the location of the second maximum.',
          'Incorrect. 16 spans two cycles (from x = 3 to x = 19).',
        ],
      },
      checkpoints: [
        {
          question: 'A function f is periodic with period 5, and f(2) = 7. What is f(17)?',
          choices: ['7', '22', '35', 'It cannot be determined'],
          answer: 0,
          explanations: [
            'Correct. 17 = 2 + 3 × 5, three full periods later, so f(17) = f(2) = 7.',
            'Incorrect. That adds 15 to the output; a period shifts the input, not the output.',
            'Incorrect. Outputs repeat rather than scale with the number of periods.',
            'Incorrect. Periodicity is exactly what determines it: f(x + 5) = f(x).',
          ],
        },
        {
          question: 'A periodic function g has period 6. On 0 < x < 2, g is increasing and concave down. What is true of g on 6 < x < 8?',
          choices: [
            'It is increasing and concave down',
            'It is decreasing and concave down',
            'It is increasing and concave up',
            'Nothing can be said without its equation',
          ],
          answer: 0,
          explanations: [
            'Correct. 6 < x < 8 is the interval 0 < x < 2 moved one period to the right, so its behavior is identical.',
            'Incorrect. Shifting by one period does not reverse the direction.',
            'Incorrect. Concavity repeats along with everything else.',
            'Incorrect. Knowing one cycle is enough to know every cycle.',
          ],
        },
      ],
      revisit:
        'Periodic: f(x + k) = f(x); the period is the smallest such k. One cycle determines the whole function. Estimate the period ' +
        'between consecutive maxima. Concave down near a maximum, concave up near a minimum.',
    },
    {
      id: '3.2–3.3',
      ced: '3.2.A–3.3.A',
      title: 'Sine, Cosine and Tangent on the Unit Circle',
      minutes: 11,
      summary:
        'An angle in standard position starts on the positive x-axis. Its radian measure is arc length divided by radius, so a full ' +
        'turn is 2π. Where the terminal ray meets the unit circle, the point is (cos θ, sin θ), and tan θ is the slope of the ray. ' +
        'Special right triangles give exact values at multiples of π/6 and π/4.',
      body: String.raw`### Angles and radians
An angle in **standard position** has its vertex at the origin and its initial ray on the positive $x$-axis. Counterclockwise is positive.

The **radian** measure of an angle is the ratio of the arc it cuts off to the radius: $\theta = \frac{s}{r}$. A full turn is $2\pi$ radians, so $\pi$ radians $= 180°$.

### The three functions
For a point $(x, y)$ on the terminal ray, at distance $r$ from the origin:

$$\cos\theta = \frac{x}{r}, \quad \sin\theta = \frac{y}{r}, \quad \tan\theta = \frac{y}{x}$$

- On the **unit circle** ($r = 1$), the point is simply $P = (\cos\theta, \sin\theta)$: cosine is the horizontal displacement and sine the vertical.
- On a circle of radius $r$, the point is $(r\cos\theta,\ r\sin\theta)$.
- $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ is the **slope of the terminal ray**. It is undefined where $\cos\theta = 0$.

### Exact values
The 30-60-90 and 45-45-90 triangles give these. Every other standard angle has one of them as its **reference angle** (the acute angle to the $x$-axis); only the signs change.

| $\theta$ | $0$ | $\pi/6$ | $\pi/4$ | $\pi/3$ | $\pi/2$ |
|---|---|---|---|---|---|
| $\cos\theta$ | $1$ | $\sqrt3/2$ | $\sqrt2/2$ | $1/2$ | $0$ |
| $\sin\theta$ | $0$ | $1/2$ | $\sqrt2/2$ | $\sqrt3/2$ | $1$ |
| $\tan\theta$ | $0$ | $\sqrt3/3$ | $1$ | $\sqrt3$ | undefined |

**Signs:** cosine is positive in Quadrants I and IV (right half), sine in I and II (top half), tangent in I and III.

${steps({
  title: 'Find the exact values of sin, cos and tan at θ = 4π/3.',
  steps: [
    { title: 'Locate the angle', body: '$\\pi < \\dfrac{4\\pi}{3} < \\dfrac{3\\pi}{2}$, so the terminal ray is in Quadrant III' },
    { title: 'Reference angle', body: '$\\dfrac{4\\pi}{3} - \\pi = \\dfrac{\\pi}{3}$' },
    { title: 'Values at π/3', body: '$\\cos\\dfrac{\\pi}{3} = \\dfrac12$ and $\\sin\\dfrac{\\pi}{3} = \\dfrac{\\sqrt3}{2}$' },
    { title: 'Apply Quadrant III signs', body: 'Both negative: $\\cos\\dfrac{4\\pi}{3} = -\\dfrac12$, $\\sin\\dfrac{4\\pi}{3} = -\\dfrac{\\sqrt3}{2}$' },
    { title: 'Tangent', body: '$\\tan\\dfrac{4\\pi}{3} = \\dfrac{-\\sqrt3/2}{-1/2} = \\sqrt3$ (positive in Quadrant III)' },
  ],
  answer: 'cos = −1/2, sin = −√3/2, tan = √3',
})}

Step the angle through all 16 standard angles below. Watch the signs of the teal (cos) and blue (sin) legs as P changes quadrant, and switch the graph to tan θ to see the slope of the ray blow up at π/2.`,
      blocks: [{ type: 'sim', sim: 'unit-circle-lab', props: {} }],
      precheck: {
        question: String.raw`Where does the terminal ray of $\theta = \dfrac{5\pi}{6}$ lie?`,
        choices: ['Quadrant II', 'Quadrant I', 'Quadrant III', 'On the negative x-axis'],
        answer: 0,
        explanations: [
          'Correct. 5π/6 is between π/2 and π, so it is in Quadrant II.',
          'Incorrect. Quadrant I is between 0 and π/2.',
          'Incorrect. Quadrant III starts after π.',
          'Incorrect. The negative x-axis is at exactly π.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What is $\cos\dfrac{7\pi}{6}$?`,
          choices: [String.raw`$-\dfrac{\sqrt3}{2}$`, String.raw`$-\dfrac12$`, String.raw`$\dfrac{\sqrt3}{2}$`, String.raw`$\dfrac12$`],
          answer: 0,
          explanations: [
            'Correct. 7π/6 is in Quadrant III with reference angle π/6; cos(π/6) = √3/2, and cosine is negative there.',
            'Incorrect. −1/2 is sin(7π/6); sine and cosine were swapped.',
            'Incorrect. The size is right, but cosine is negative in Quadrant III.',
            'Incorrect. That is sin(π/6) with the wrong sign.',
          ],
        },
        {
          question: 'The terminal ray of an angle θ in standard position passes through (−3, 4). What is tan θ?',
          choices: ['−4/3', '−3/4', '4/5', '−3/5'],
          answer: 0,
          explanations: [
            'Correct. tan θ = y/x = 4/(−3) = −4/3.',
            'Incorrect. That is x/y, the reciprocal of tangent.',
            'Incorrect. That is sin θ = y/r, with r = 5.',
            'Incorrect. That is cos θ = x/r.',
          ],
        },
        {
          question: 'An angle of 2 radians is drawn at the center of a circle of radius 5 cm. How long is the arc it cuts off?',
          choices: ['10 cm', '2.5 cm', '0.4 cm', '10π cm'],
          answer: 0,
          explanations: [
            'Correct. θ = s/r, so s = rθ = 5 × 2 = 10 cm.',
            'Incorrect. That divides the radius by the angle.',
            'Incorrect. That divides the angle by the radius.',
            'Incorrect. The angle is already in radians; no π is needed.',
          ],
        },
      ],
      revisit:
        'Radians: θ = s/r, 2π = 360°. Unit circle: P = (cos θ, sin θ); radius r: (r cos θ, r sin θ). tan θ = sin θ/cos θ = slope of the ' +
        'ray. Use the reference angle for the size and the quadrant for the sign.',
    },
    {
      id: '3.4–3.5',
      ced: '3.4.A–3.5.B',
      title: 'Sine and Cosine Graphs, and Sinusoidal Functions',
      minutes: 9,
      summary:
        'Unwrapping the unit circle gives the graphs of sine and cosine: waves between −1 and 1 with period 2π. Any transformation ' +
        'of them is a sinusoidal function, described by its period, frequency, amplitude and midline. Cosine is sine shifted left by π/2.',
      body: String.raw`### Unwrapping the circle
As $\theta$ increases, $\sin\theta$ tracks the **vertical** position of $P$ and $\cos\theta$ the **horizontal** position. Both oscillate between $-1$ and $1$, taking every value in between.

| | $\sin\theta$ | $\cos\theta$ |
|---|---|---|
| Value at $0$ | $0$ | $1$ |
| Period | $2\pi$ | $2\pi$ |
| Range | $[-1, 1]$ | $[-1, 1]$ |

Sine is **odd**, $\sin(-\theta) = -\sin\theta$, so its graph is symmetric about the origin. Cosine is **even**, $\cos(-\theta) = \cos\theta$, so its graph is symmetric about the $y$-axis.

### Sinusoidal functions
Any function that is a transformation of sine or cosine is **sinusoidal**. Since $\cos\theta = \sin\left(\theta + \frac{\pi}{2}\right)$, cosine itself is a shifted sine.

| Feature | Meaning | For sin θ and cos θ |
|---|---|---|
| Period | Length of one cycle | $2\pi$ |
| Frequency | Cycles per unit, $1/\text{period}$ | $\frac{1}{2\pi}$ |
| Amplitude | $\frac{\max - \min}{2}$ | $1$ |
| Midline | $y = \frac{\max + \min}{2}$ | $y = 0$ |

A sinusoid **changes concavity where it crosses its midline**: it is concave down above the midline and concave up below it. It is steepest at those midline crossings and flat at its maxima and minima.`,
      blocks: [],
      precheck: {
        question: 'Which statement is true for all θ?',
        choices: [
          String.raw`$\cos\theta = \sin\left(\theta + \dfrac{\pi}{2}\right)$`,
          String.raw`$\cos\theta = \sin\theta + \dfrac{\pi}{2}$`,
          String.raw`$\cos\theta = -\sin\theta$`,
          String.raw`$\cos\theta = \sin(2\theta)$`,
        ],
        answer: 0,
        explanations: [
          'Correct. Shifting the sine graph left by π/2 lines it up with cosine.',
          'Incorrect. Adding π/2 outside moves the graph up, not sideways.',
          'Incorrect. That fails at θ = 0, where cos 0 = 1 but −sin 0 = 0.',
          'Incorrect. sin(2θ) has period π, not 2π.',
        ],
      },
      checkpoints: [
        {
          question: 'A sinusoidal function has a maximum value of 11 and a minimum value of 3. What are its amplitude and midline?',
          choices: ['Amplitude 4, midline y = 7', 'Amplitude 8, midline y = 7', 'Amplitude 4, midline y = 4', 'Amplitude 7, midline y = 4'],
          answer: 0,
          explanations: [
            'Correct. Amplitude = (11 − 3)/2 = 4 and midline y = (11 + 3)/2 = 7.',
            'Incorrect. 8 is the full distance from minimum to maximum; amplitude is half of it.',
            'Incorrect. The midline is the average of the maximum and minimum, not the amplitude.',
            'Incorrect. The midline and amplitude are swapped.',
          ],
        },
        {
          question: String.raw`On which interval is $f(\theta) = \cos\theta$ both decreasing and concave down?`,
          choices: [
            String.raw`$\left(0, \dfrac{\pi}{2}\right)$`,
            String.raw`$\left(\dfrac{\pi}{2}, \pi\right)$`,
            String.raw`$\left(\pi, \dfrac{3\pi}{2}\right)$`,
            String.raw`$\left(\dfrac{3\pi}{2}, 2\pi\right)$`,
          ],
          answer: 0,
          explanations: [
            'Correct. Cosine falls from its maximum at 0 and is above its midline (concave down) until π/2.',
            'Incorrect. Cosine is still decreasing there, but it is below the midline, so concave up.',
            'Incorrect. Cosine is increasing from its minimum at π, and concave up.',
            'Incorrect. Cosine is increasing there, although it is concave down.',
          ],
        },
      ],
      revisit:
        'sin and cos: range [−1, 1], period 2π, frequency 1/(2π). Amplitude = (max − min)/2; midline y = (max + min)/2. cos θ = ' +
        'sin(θ + π/2). Concavity changes at midline crossings; steepest there.',
    },
    {
      id: '3.6–3.7',
      ced: '3.6.A–3.7.A',
      title: 'Sinusoidal Transformations and Models',
      minutes: 12,
      summary:
        'In f(θ) = a sin(b(θ + c)) + d, |a| is the amplitude, 2π/|b| the period, −c the phase shift and y = d the midline. To model ' +
        'data, read the amplitude and midline from the maximum and minimum, the period from the time between peaks, and the phase ' +
        'shift from one known point.',
      body: String.raw`### Four parameters

$$f(\theta) = a\sin\big(b(\theta + c)\big) + d$$

| Parameter | Effect on the graph |
|---|---|
| $a$ | Vertical dilation: amplitude $\lvert a\rvert$; $a < 0$ reflects over the midline |
| $b$ | Horizontal dilation: the period becomes $\frac{2\pi}{\lvert b\rvert}$ |
| $c$ | Horizontal translation (**phase shift**) by $-c$: $c > 0$ moves the graph **left** |
| $d$ | Vertical translation: the midline becomes $y = d$ |

The same four parameters work for cosine. The period formula is worth memorizing:

$$\text{period} = \frac{2\pi}{\lvert b\rvert}$$

${graph({
  title: 'f(x) = a sin(b(x + c)) + d',
  x: [-7, 7], y: [-8, 8],
  curves: [{ expr: 'a * sin(b * (x + c)) + d', label: 'f(x)' }, { expr: 'sin(x)', label: 'sin x' }],
  params: {
    a: { min: -4, max: 4, value: 2, step: 0.5, label: 'amplitude a' },
    b: { min: 0.25, max: 4, value: 1, step: 0.25, label: 'b (period 2π/b)' },
    c: { min: -3, max: 3, value: 0, step: 0.25, label: 'phase c' },
    d: { min: -4, max: 4, value: 0, step: 0.5, label: 'midline d' },
  },
})}

Set **b = 2** and the wave fits two cycles where sine fits one. Make **c** positive and watch the whole graph slide left.

### Building a model from a context
1. **Midline** $d = \frac{\max + \min}{2}$ and **amplitude** $\lvert a\rvert = \frac{\max - \min}{2}$.
2. **Period** from the time between maxima, then $b = \frac{2\pi}{\text{period}}$.
3. **Starting point**: if the model starts at a maximum, cosine needs no phase shift; at a minimum, use $-\cos$; on the midline going up, use $\sin$.
4. **Check** one input-output pair from the context.

With data, technology can fit a **sinusoidal regression**; the same features help you judge whether the fit is sensible.

${steps({
  title: 'Model a Ferris wheel rider\'s height h(t), in meters, t minutes after boarding.',
  steps: [
    { title: 'The wheel', body: '$40$ m across, center $25$ m above the ground, one turn every $8$ minutes; the rider boards at the bottom at $t = 0$' },
    { title: 'Midline and amplitude', body: 'Center at $25$ m and radius $20$ m, so $d = 25$ and $\\lvert a\\rvert = 20$ (heights from $5$ m to $45$ m)' },
    { title: 'Period', body: 'One turn takes $8$ minutes, so $b = \\dfrac{2\\pi}{8} = \\dfrac{\\pi}{4}$' },
    { title: 'Starting point', body: 'The rider starts at the minimum, so use $-\\cos$: $h(t) = -20\\cos\\left(\\dfrac{\\pi}{4}t\\right) + 25$' },
    { title: 'Check', body: '$h(0) = -20 + 25 = 5$ and $h(4) = -20\\cos\\pi + 25 = 45$ ✓' },
  ],
  answer: 'h(t) = −20 cos(πt/4) + 25',
})}`,
      blocks: [],
      precheck: {
        question: String.raw`What is the midline of $f(\theta) = 5\cos\theta - 3$?`,
        choices: ['y = −3', 'y = 5', 'y = 2', 'y = 0'],
        answer: 0,
        explanations: [
          'Correct. The constant added after the cosine, d = −3, moves the midline to y = −3.',
          'Incorrect. 5 is the amplitude.',
          'Incorrect. That adds the amplitude to the vertical shift.',
          'Incorrect. The −3 shifts the midline down from y = 0.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What is the period of $f(\theta) = 3\sin(4\theta) - 2$?`,
          choices: [String.raw`$\dfrac{\pi}{2}$`, String.raw`$8\pi$`, '4', '3'],
          answer: 0,
          explanations: [
            'Correct. Period = 2π/|b| = 2π/4 = π/2.',
            'Incorrect. That multiplies 2π by b instead of dividing.',
            'Incorrect. b = 4 sets the period through 2π/4; it is not the period itself.',
            'Incorrect. 3 is the amplitude.',
          ],
        },
        {
          question: 'Which function has amplitude 2, period π and midline y = 1?',
          choices: [
            String.raw`$y = 2\sin(2\theta) + 1$`,
            String.raw`$y = 2\sin\left(\dfrac{\theta}{2}\right) + 1$`,
            String.raw`$y = \sin(2\theta) + 2$`,
            String.raw`$y = 2\sin(\pi\theta) + 1$`,
          ],
          answer: 0,
          explanations: [
            'Correct. |a| = 2, period 2π/2 = π, midline y = 1.',
            'Incorrect. b = 1/2 gives period 4π.',
            'Incorrect. That has amplitude 1 and midline y = 2.',
            'Incorrect. b = π gives period 2π/π = 2.',
          ],
        },
        {
          question: String.raw`A rider's height in meters, t minutes after boarding, is $h(t) = -20\cos\left(\dfrac{\pi}{4}t\right) + 25$. What is the height at t = 6?`,
          choices: ['25 m', '45 m', '5 m', '35 m'],
          answer: 0,
          explanations: [
            'Correct. cos(6π/4) = cos(3π/2) = 0, so h(6) = 25 m: three quarters of a turn, level with the center.',
            'Incorrect. The top comes at t = 4, half a turn.',
            'Incorrect. The bottom comes at t = 0 and t = 8.',
            'Incorrect. cos(3π/2) is 0, not −1/2.',
          ],
        },
      ],
      revisit:
        'f(θ) = a sin(b(θ + c)) + d: amplitude |a|, period 2π/|b|, phase shift −c (c > 0 moves left), midline y = d. Model: midline and ' +
        'amplitude from max and min, b from the period, sin/cos/−cos from the starting point; check one point.',
    },
    {
      id: '3.8–3.9',
      ced: '3.8.A–3.9.A',
      title: 'The Tangent Function and Inverse Trig Functions',
      minutes: 10,
      summary:
        'tan θ = sin θ/cos θ, the slope of the terminal ray. It has period π and vertical asymptotes where cos θ = 0. Sine, cosine and ' +
        'tangent are only invertible on restricted domains, so arcsin, arccos and arctan return angles in fixed ranges.',
      body: String.raw`### Tangent
- $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$, the **slope of the terminal ray**. Slopes repeat every half turn, so the **period is $\pi$**.
- **Vertical asymptotes** where $\cos\theta = 0$: $\theta = \frac{\pi}{2} + k\pi$.
- Between consecutive asymptotes, tangent **increases** through every real number. It is concave down left of its zero and concave up right of it.
- For $f(\theta) = a\tan\big(b(\theta + c)\big) + d$, the **period is $\frac{\pi}{\lvert b\rvert}$**; $a$, $c$ and $d$ act as they do for sine.

${graph({
  title: 'f(x) = a tan(bx)',
  x: [-6.3, 6.3], y: [-6, 6],
  curves: [{ expr: 'a * tan(b * x)', label: 'f(x)' }],
  params: {
    a: { min: -3, max: 3, value: 1, step: 0.5, label: 'vertical dilation a' },
    b: { min: 0.5, max: 3, value: 1, step: 0.5, label: 'b (period π/b)' },
  },
})}

### Inverse functions on restricted domains
A periodic function fails the horizontal line test, so each is restricted to one interval before inverting. The inverse function's **output is an angle** from that interval.

The restricted domain of each function becomes the range of its inverse:

| Function | Inverse | Inverse's range |
|---|---|---|
| $\sin\theta$ | $\arcsin x$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\cos\theta$ | $\arccos x$ | $[0, \pi]$ |
| $\tan\theta$ | $\arctan x$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |

Examples: $\arcsin\frac12 = \frac{\pi}{6}$, $\arccos\left(-\frac12\right) = \frac{2\pi}{3}$, $\arctan(-1) = -\frac{\pi}{4}$.

Watch compositions: $\arcsin\left(\sin\frac{5\pi}{6}\right) = \frac{\pi}{6}$, **not** $\frac{5\pi}{6}$, because arcsin can only return an angle in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.`,
      blocks: [],
      precheck: {
        question: 'Where does the graph of y = tan θ have vertical asymptotes?',
        choices: ['Where cos θ = 0', 'Where sin θ = 0', 'Where tan θ = 0', 'At every multiple of π'],
        answer: 0,
        explanations: [
          'Correct. tan θ = sin θ/cos θ is undefined when the denominator, cos θ, is 0: at π/2 + kπ.',
          'Incorrect. Where sin θ = 0, tan θ = 0; those are zeros, not asymptotes.',
          'Incorrect. Those are the zeros of tangent.',
          'Incorrect. Multiples of π are where tangent is 0.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What is the period of $f(\theta) = \tan(3\theta)$?`,
          choices: [String.raw`$\dfrac{\pi}{3}$`, String.raw`$\dfrac{2\pi}{3}$`, String.raw`$3\pi$`, String.raw`$\pi$`],
          answer: 0,
          explanations: [
            'Correct. Tangent\'s period is π, so tan(3θ) has period π/3.',
            'Incorrect. That uses sine\'s period, 2π, instead of tangent\'s π.',
            'Incorrect. Multiplying θ by 3 compresses the graph; it does not stretch the period.',
            'Incorrect. That is the period of tan θ before the horizontal dilation.',
          ],
        },
        {
          question: String.raw`What is $\arccos\left(-\dfrac{\sqrt2}{2}\right)$?`,
          choices: [String.raw`$\dfrac{3\pi}{4}$`, String.raw`$-\dfrac{\pi}{4}$`, String.raw`$\dfrac{5\pi}{4}$`, String.raw`$\dfrac{\pi}{4}$`],
          answer: 0,
          explanations: [
            'Correct. arccos returns an angle in [0, π], and cos(3π/4) = −√2/2.',
            'Incorrect. −π/4 is outside arccos\'s range, and cos(−π/4) is positive.',
            'Incorrect. cos(5π/4) = −√2/2, but 5π/4 is outside [0, π].',
            'Incorrect. cos(π/4) is +√2/2.',
          ],
        },
        {
          question: String.raw`What is $\arcsin\left(\sin\dfrac{5\pi}{6}\right)$?`,
          choices: [String.raw`$\dfrac{\pi}{6}$`, String.raw`$\dfrac{5\pi}{6}$`, String.raw`$-\dfrac{\pi}{6}$`, String.raw`$\dfrac12$`],
          answer: 0,
          explanations: [
            'Correct. sin(5π/6) = 1/2, and the angle in [−π/2, π/2] with sine 1/2 is π/6.',
            'Incorrect. 5π/6 is outside arcsin\'s range, so the two functions do not cancel.',
            'Incorrect. sin(−π/6) = −1/2, not 1/2.',
            'Incorrect. 1/2 is sin(5π/6); arcsin turns it back into an angle.',
          ],
        },
      ],
      revisit:
        'tan θ = sin θ/cos θ = slope of the ray; period π (π/|b| after dilation); asymptotes at π/2 + kπ; increasing between them. ' +
        'arcsin: [−π/2, π/2]; arccos: [0, π]; arctan: (−π/2, π/2). arcsin(sin θ) = θ only inside arcsin\'s range.',
    },
    {
      id: '3.10–3.11',
      ced: '3.10.A–3.11.A',
      title: 'Trig Equations, Inequalities and the Reciprocal Functions',
      minutes: 11,
      summary:
        'A trig equation usually has infinitely many solutions, one family per solution in a single period. Solve within one period ' +
        'using the unit circle, then add multiples of the period, or keep only the ones a stated domain or context allows. Secant, ' +
        'cosecant and cotangent are the reciprocals of cosine, sine and tangent.',
      body: String.raw`### Solving equations
1. **Isolate** the trig function (factor if it appears squared).
2. Find every solution in **one period**, for example $[0, 2\pi)$, using reference angles and signs.
3. For all solutions, **add multiples of the period**. If the problem gives a domain, keep only the solutions inside it.

Example: $\sin\theta = \frac12$ on $[0, 2\pi)$ gives $\theta = \frac{\pi}{6}$ and $\frac{5\pi}{6}$ (sine is positive in Quadrants I and II). In general, $\theta = \frac{\pi}{6} + 2\pi n$ or $\frac{5\pi}{6} + 2\pi n$.

### Inequalities
Find where the two sides are **equal**, then test the intervals between, or read them off the graph or the unit circle. For example, $\cos\theta > \frac12$ on $[0, 2\pi)$ holds for $0 \le \theta < \frac{\pi}{3}$ and $\frac{5\pi}{3} < \theta < 2\pi$.

${steps({
  title: 'Solve 2sin²θ − sin θ − 1 = 0 on [0, 2π).',
  steps: [
    { title: 'Factor like a quadratic in sin θ', body: '$(2\\sin\\theta + 1)(\\sin\\theta - 1) = 0$' },
    { title: 'First factor', body: '$\\sin\\theta = -\\dfrac12$: Quadrants III and IV, reference $\\dfrac{\\pi}{6}$, so $\\theta = \\dfrac{7\\pi}{6}, \\dfrac{11\\pi}{6}$' },
    { title: 'Second factor', body: '$\\sin\\theta = 1$ gives $\\theta = \\dfrac{\\pi}{2}$' },
    { title: 'Check one', body: 'At $\\dfrac{7\\pi}{6}$: $2\\left(\\dfrac14\\right) - \\left(-\\dfrac12\\right) - 1 = 0$ ✓' },
  ],
  answer: 'θ = π/2, 7π/6, 11π/6',
})}

### Secant, cosecant and cotangent

| Function | Definition | Asymptotes where |
|---|---|---|
| $\sec\theta$ | $\frac{1}{\cos\theta}$ | $\cos\theta = 0$ |
| $\csc\theta$ | $\frac{1}{\sin\theta}$ | $\sin\theta = 0$ |
| $\cot\theta$ | $\frac{\cos\theta}{\sin\theta}$ | $\sin\theta = 0$ |

Secant and cosecant never take values strictly between $-1$ and $1$: their range is $(-\infty, -1] \cup [1, \infty)$. Cotangent takes every real value. Where cosine is small, secant is large, so secant's graph has a U wherever cosine has a peak or trough.`,
      blocks: [],
      precheck: {
        question: String.raw`How many solutions does $\sin\theta = \dfrac12$ have on $[0, 2\pi)$?`,
        choices: ['2', '1', '4', 'Infinitely many'],
        answer: 0,
        explanations: [
          'Correct. π/6 in Quadrant I and 5π/6 in Quadrant II.',
          'Incorrect. Sine is positive in two quadrants, so there is a second solution in Quadrant II.',
          'Incorrect. One period of sine has only two angles with sine 1/2.',
          'Incorrect. Infinitely many solutions exist overall, but [0, 2π) is one period.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`Which values solve $\tan\theta = -1$ on $[0, 2\pi)$?`,
          choices: [
            String.raw`$\dfrac{3\pi}{4}$ and $\dfrac{7\pi}{4}$`,
            String.raw`$\dfrac{3\pi}{4}$ only`,
            String.raw`$\dfrac{3\pi}{4}$ and $\dfrac{5\pi}{4}$`,
            String.raw`$\dfrac{5\pi}{4}$ and $\dfrac{7\pi}{4}$`,
          ],
          answer: 0,
          explanations: [
            'Correct. Tangent is negative in Quadrants II and IV, with reference angle π/4; the solutions are π apart, as tangent\'s period predicts.',
            'Incorrect. Tangent repeats every π, so 3π/4 + π = 7π/4 is also in the interval.',
            'Incorrect. tan(5π/4) = +1; tangent is positive in Quadrant III.',
            'Incorrect. 5π/4 is in Quadrant III, where tangent is positive.',
          ],
        },
        {
          question: String.raw`What is $\sec\dfrac{\pi}{3}$?`,
          choices: ['2', '1/2', String.raw`$\dfrac{2\sqrt3}{3}$`, String.raw`$\dfrac{\sqrt3}{3}$`],
          answer: 0,
          explanations: [
            'Correct. sec(π/3) = 1/cos(π/3) = 1/(1/2) = 2.',
            'Incorrect. 1/2 is cos(π/3); secant is its reciprocal.',
            'Incorrect. That is csc(π/3) = 1/sin(π/3).',
            'Incorrect. That is cot(π/3) = cos/sin.',
          ],
        },
        {
          question: String.raw`A bird's height above a pond is modeled by a sinusoid, and you need the times in the first minute when the height is below 2 m. What fixes how many solutions count?`,
          choices: [
            'The context restricts the domain to the first minute',
            'The amplitude of the model',
            'Trig inequalities always have exactly two solutions',
            'The period must equal one minute',
          ],
          answer: 0,
          explanations: [
            'Correct. A context often implies a domain restriction, and only solutions inside it count.',
            'Incorrect. The amplitude affects where the inequality holds, not which times are allowed.',
            'Incorrect. The number depends on the interval and the period.',
            'Incorrect. Nothing requires the period to match the time window.',
          ],
        },
      ],
      revisit:
        'Solve in one period with the unit circle, then add multiples of the period or keep only solutions in the given domain. ' +
        'Inequalities: find the equal points, test between. sec = 1/cos, csc = 1/sin, cot = cos/sin; asymptotes where the denominator is 0.',
    },
    {
      id: '3.12',
      ced: '3.12.A–3.12.B',
      title: 'Equivalent Representations: Identities',
      minutes: 9,
      summary:
        'The Pythagorean identity sin²θ + cos²θ = 1 comes from the unit circle and has tangent and cotangent versions. The sum ' +
        'identities for sine and cosine also give difference and double-angle identities. Identities rewrite expressions and help solve equations.',
      body: String.raw`### The Pythagorean identity
The point $(\cos\theta, \sin\theta)$ is on the unit circle, so the Pythagorean theorem gives

$$\sin^2\theta + \cos^2\theta = 1$$

Dividing every term by $\cos^2\theta$ gives $\tan^2\theta + 1 = \sec^2\theta$; dividing by $\sin^2\theta$ gives $1 + \cot^2\theta = \csc^2\theta$.

### Sum, difference and double-angle identities
- $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$
- $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$
- **Difference:** replace $\beta$ with $-\beta$. Since $\cos(-\beta) = \cos\beta$ and $\sin(-\beta) = -\sin\beta$, only the signs between the terms flip.
- **Double angle:** set $\alpha = \beta = \theta$:
  - $\sin 2\theta = 2\sin\theta\cos\theta$
  - $\cos 2\theta = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta$

To **verify an identity**, transform one side into the other with these identities and algebra; don't move terms across the equals sign.

${steps({
  title: 'Find the exact value of sin 75°.',
  steps: [
    { title: 'Write it as a sum of known angles', body: '$75° = 45° + 30°$' },
    { title: 'Apply the sum identity', body: '$\\sin 45°\\cos 30° + \\cos 45°\\sin 30°$' },
    { title: 'Substitute exact values', body: '$\\dfrac{\\sqrt2}{2}\\cdot\\dfrac{\\sqrt3}{2} + \\dfrac{\\sqrt2}{2}\\cdot\\dfrac12$' },
    { title: 'Simplify', body: '$\\dfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.966$' },
  ],
  answer: 'sin 75° = (√6 + √2)/4',
})}

${steps({
  title: 'sin θ = 3/5 and θ is in Quadrant II. Find cos θ and sin 2θ.',
  steps: [
    { title: 'Pythagorean identity', body: '$\\cos^2\\theta = 1 - \\left(\\dfrac35\\right)^2 = \\dfrac{16}{25}$, so $\\cos\\theta = \\pm\\dfrac45$' },
    { title: 'Choose the sign', body: 'Cosine is negative in Quadrant II: $\\cos\\theta = -\\dfrac45$' },
    { title: 'Double angle', body: '$\\sin 2\\theta = 2\\left(\\dfrac35\\right)\\left(-\\dfrac45\\right) = -\\dfrac{24}{25}$' },
  ],
  answer: 'cos θ = −4/5, sin 2θ = −24/25',
})}`,
      blocks: [],
      precheck: {
        question: String.raw`If $\sin^2\theta = 0.36$, what is $\cos^2\theta$?`,
        choices: ['0.64', '0.36', '0.8', '−0.36'],
        answer: 0,
        explanations: [
          'Correct. sin²θ + cos²θ = 1, so cos²θ = 1 − 0.36 = 0.64.',
          'Incorrect. sin²θ and cos²θ are equal only at odd multiples of π/4.',
          'Incorrect. 0.8 is |cos θ|, not cos²θ.',
          'Incorrect. A square can\'t be negative.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`If $\cos\theta = \dfrac{5}{13}$ and θ is in Quadrant IV, what is $\sin\theta$?`,
          choices: [String.raw`$-\dfrac{12}{13}$`, String.raw`$\dfrac{12}{13}$`, String.raw`$-\dfrac{8}{13}$`, String.raw`$-\dfrac{5}{12}$`],
          answer: 0,
          explanations: [
            'Correct. sin²θ = 1 − 25/169 = 144/169, and sine is negative in Quadrant IV.',
            'Incorrect. The size is right, but sine is negative in Quadrant IV.',
            'Incorrect. That subtracts 5 from 13 instead of using squares.',
            'Incorrect. That is a tangent-style ratio of the wrong sides.',
          ],
        },
        {
          question: String.raw`Which expression is equivalent to $\cos^2\theta - \sin^2\theta$?`,
          choices: [String.raw`$\cos 2\theta$`, '1', String.raw`$\sin 2\theta$`, String.raw`$2\cos\theta$`],
          answer: 0,
          explanations: [
            'Correct. It is the double-angle identity cos(θ + θ) = cos θ cos θ − sin θ sin θ.',
            'Incorrect. That would be the sum cos²θ + sin²θ, not the difference.',
            'Incorrect. sin 2θ = 2 sin θ cos θ.',
            'Incorrect. Squares of different functions don\'t combine into 2 cos θ.',
          ],
        },
        {
          question: String.raw`For $\sin\theta \ne 0$, which is equivalent to $\dfrac{1 - \cos^2\theta}{\sin\theta}$?`,
          choices: [String.raw`$\sin\theta$`, String.raw`$\cos\theta$`, '1', String.raw`$\tan\theta$`],
          answer: 0,
          explanations: [
            'Correct. 1 − cos²θ = sin²θ, and sin²θ/sin θ = sin θ.',
            'Incorrect. The numerator is sin²θ, not cos θ · sin θ.',
            'Incorrect. That would need the numerator to equal sin θ.',
            'Incorrect. No cosine is left in a denominator.',
          ],
        },
      ],
      revisit:
        'sin²θ + cos²θ = 1; tan²θ + 1 = sec²θ; 1 + cot²θ = csc²θ. sin(α + β) = sin α cos β + cos α sin β; cos(α + β) = cos α cos β − ' +
        'sin α sin β. sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ.',
    },
    {
      id: '3.13',
      ced: '3.13.A–3.13.B',
      title: 'Polar Coordinates and Complex Numbers',
      minutes: 9,
      summary:
        'Polar coordinates (r, θ) locate a point by a signed distance from the origin and an angle from the polar axis. Convert ' +
        'with x = r cos θ, y = r sin θ, r² = x² + y² and tan θ = y/x. A complex number a + bi is the point (a, b), so it also has a polar form.',
      body: String.raw`### Two ways to name a point
In **polar coordinates** $(r, \theta)$, $\theta$ is the angle from the positive $x$-axis (the polar axis) and $r$ is the signed distance along that ray. A negative $r$ means go the **opposite way**.

$$x = r\cos\theta, \qquad y = r\sin\theta$$

$$r^2 = x^2 + y^2, \qquad \tan\theta = \frac{y}{x}$$

- Going from $(x, y)$ to polar, find $r$ first, then pick $\theta$ in the **right quadrant**. $\arctan\frac{y}{x}$ only returns angles in Quadrants I and IV, so add $\pi$ when $x < 0$.
- Every point has infinitely many polar names: $(r, \theta)$, $(r, \theta + 2\pi n)$ and $(-r, \theta + \pi)$ are all the same point.

${steps({
  title: 'Convert the rectangular point (−1, √3) to polar coordinates with r > 0.',
  steps: [
    { title: 'Distance', body: '$r = \\sqrt{(-1)^2 + (\\sqrt3)^2} = \\sqrt4 = 2$' },
    { title: 'Reference angle', body: '$\\tan\\theta = \\dfrac{\\sqrt3}{-1} = -\\sqrt3$, so the reference angle is $\\dfrac{\\pi}{3}$' },
    { title: 'Pick the quadrant', body: '$x < 0$ and $y > 0$: Quadrant II, so $\\theta = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$' },
    { title: 'Check', body: '$2\\cos\\dfrac{2\\pi}{3} = -1$ and $2\\sin\\dfrac{2\\pi}{3} = \\sqrt3$ ✓' },
  ],
  answer: '(2, 2π/3)',
})}

### Complex numbers as points
The complex number $a + bi$ is the point $(a, b)$ in the **complex plane** (real part across, imaginary part up). With polar coordinates $(r, \theta)$, the same number is $r\cos\theta + i\,r\sin\theta$. For example, $1 + i$ is the point $(1, 1)$: $r = \sqrt2$ and $\theta = \frac{\pi}{4}$, so $1 + i = \sqrt2\cos\frac{\pi}{4} + i\sqrt2\sin\frac{\pi}{4}$.`,
      blocks: [],
      precheck: {
        question: 'Which rectangular point has polar coordinates (2, π/2)?',
        choices: ['(0, 2)', '(2, 0)', '(2, π/2)', '(−2, 0)'],
        answer: 0,
        explanations: [
          'Correct. x = 2 cos(π/2) = 0 and y = 2 sin(π/2) = 2.',
          'Incorrect. That is the polar point (2, 0).',
          'Incorrect. Polar and rectangular coordinates are not the same numbers.',
          'Incorrect. That is the polar point (2, π).',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What are the rectangular coordinates of the polar point $\left(4, \dfrac{7\pi}{6}\right)$?`,
          choices: [String.raw`$(-2\sqrt3, -2)$`, String.raw`$(2\sqrt3, 2)$`, String.raw`$(-2, -2\sqrt3)$`, String.raw`$(-2\sqrt3, 2)$`],
          answer: 0,
          explanations: [
            'Correct. x = 4 cos(7π/6) = 4(−√3/2) = −2√3 and y = 4 sin(7π/6) = 4(−1/2) = −2.',
            'Incorrect. Both coordinates are negative in Quadrant III.',
            'Incorrect. The sine and cosine values are swapped.',
            'Incorrect. sin(7π/6) is negative, so y is negative.',
          ],
        },
        {
          question: String.raw`Which polar coordinates name the same point as $\left(3, \dfrac{\pi}{4}\right)$?`,
          choices: [
            String.raw`$\left(-3, \dfrac{5\pi}{4}\right)$`,
            String.raw`$\left(-3, \dfrac{\pi}{4}\right)$`,
            String.raw`$\left(3, -\dfrac{\pi}{4}\right)$`,
            String.raw`$\left(3, \dfrac{5\pi}{4}\right)$`,
          ],
          answer: 0,
          explanations: [
            'Correct. Turning half a revolution and using r = −3 lands back on the original point.',
            'Incorrect. A negative r with the same angle gives the point opposite the original.',
            'Incorrect. That reflects the point over the x-axis.',
            'Incorrect. That angle points the opposite way with a positive r.',
          ],
        },
        {
          question: 'Which is the complex number 1 + i written in polar form?',
          choices: [
            String.raw`$\sqrt2\cos\dfrac{\pi}{4} + i\sqrt2\sin\dfrac{\pi}{4}$`,
            String.raw`$2\cos\dfrac{\pi}{4} + 2i\sin\dfrac{\pi}{4}$`,
            String.raw`$\sqrt2\cos\dfrac{\pi}{2} + i\sqrt2\sin\dfrac{\pi}{2}$`,
            String.raw`$\sqrt2\cos\dfrac{5\pi}{4} + i\sqrt2\sin\dfrac{5\pi}{4}$`,
          ],
          answer: 0,
          explanations: [
            'Correct. The point (1, 1) has r = √(1 + 1) = √2 and θ = π/4.',
            'Incorrect. r is √(1² + 1²), not 1 + 1.',
            'Incorrect. π/2 points straight up, to the point (0, √2).',
            'Incorrect. 5π/4 is in Quadrant III, the point −1 − i.',
          ],
        },
      ],
      revisit:
        'x = r cos θ, y = r sin θ; r² = x² + y², tan θ = y/x (pick θ by quadrant). (r, θ) = (r, θ + 2πn) = (−r, θ + π). a + bi is the ' +
        'point (a, b) = r cos θ + i r sin θ.',
    },
    {
      id: '3.14–3.15',
      ced: '3.14.A–3.15.A',
      title: 'Polar Function Graphs and Their Rates of Change',
      minutes: 13,
      summary:
        'A polar function r = f(θ) turns each angle into a signed distance, tracing a curve as θ sweeps around. When r is positive and ' +
        'increasing, or negative and decreasing, the point moves away from the origin; the other two cases move it closer. The average ' +
        'rate of change of r over an interval is the change in r divided by the change in θ.',
      body: String.raw`### Graphing r = f(θ)
For each angle $\theta$, plot the point $(f(\theta), \theta)$: go out a signed distance $f(\theta)$ along the ray at angle $\theta$. Graphing $r$ against $\theta$ on ordinary axes first makes the polar graph much easier to read, because you can see where $r$ is zero, positive, negative, largest and smallest.

Some shapes come up often:

| Equation | Shape |
|---|---|
| $r = a\cos\theta$ or $r = a\sin\theta$ | A circle through the origin, diameter $\lvert a\rvert$ |
| $r = a + b\cos\theta$, $\lvert a\rvert = \lvert b\rvert$ | A cardioid (heart shape) |
| $r = a + b\cos\theta$, $\lvert a\rvert < \lvert b\rvert$ | A limaçon with an inner loop |
| $r = a\cos(k\theta)$ | A rose: $k$ petals if $k$ is odd, $2k$ if $k$ is even |

A portion of the curve can be picked out by restricting $\theta$ to an interval.

### Rates of change in polar functions
Distance from the origin is $\lvert r\rvert$, so what happens to it depends on **both** the sign of $r$ and whether $r$ is increasing:

| | $r$ increasing | $r$ decreasing |
|---|---|---|
| $r > 0$ | moving **away** from the origin | moving **toward** the origin |
| $r < 0$ | moving **toward** the origin | moving **away** from the origin |

Where $r$ switches between increasing and decreasing, it has a relative extremum, and the point is **relatively closest to or farthest from** the origin.

The **average rate of change** of $r$ with respect to $\theta$ on $[\theta_1, \theta_2]$ is

$$\frac{r(\theta_2) - r(\theta_1)}{\theta_2 - \theta_1}$$

It measures how fast the signed radius changes per radian, on average.

${steps({
  title: 'Find the average rate of change of r = 3 + 2 sin θ on [0, π/2].',
  steps: [
    { title: 'Endpoints', body: '$r(0) = 3 + 0 = 3$ and $r\\left(\\dfrac{\\pi}{2}\\right) = 3 + 2 = 5$' },
    { title: 'Divide', body: '$\\dfrac{5 - 3}{\\pi/2 - 0} = \\dfrac{2}{\\pi/2} = \\dfrac{4}{\\pi} \\approx 1.27$' },
    { title: 'Interpret', body: 'On average, $r$ grows by about $1.27$ for each radian; $r$ is positive, so the curve moves away from the origin' },
  ],
  answer: '4/π ≈ 1.27 per radian',
})}

The lab starts on a limaçon with an inner loop, $r = 1 + 2\cos\theta$. At $\theta = \frac{\pi}{3}$, $r = 2$ and falling, so the point heads toward the origin; at $\frac{2\pi}{3}$ it reaches it. Keep going: $r$ turns negative and keeps falling, so the point moves away again, tracing the inner loop on the opposite side, and reaches its farthest point there at $\theta = \pi$ ($r = -1$).`,
      blocks: [
        { type: 'sim', sim: 'polar-lab', props: { preset: 'loop' } },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Is the point moving toward or away from the origin?',
            buckets: ['Moving away from the origin', 'Moving toward the origin'],
            items: [
              { label: 'r is positive and increasing', bucket: 0, why: 'A growing positive distance means farther out.' },
              { label: 'r is negative and decreasing', bucket: 0, why: 'r goes from, say, −1 to −2: |r| grows, so the point moves farther out.' },
              { label: 'r = 2 + sin θ on 0 < θ < π/2', bucket: 0, why: 'sin θ rises from 0 to 1, so r is positive and increasing.' },
              { label: 'r = 1 + 2cos θ on 2π/3 < θ < π', bucket: 0, why: 'r falls from 0 to −1: negative and decreasing, so |r| grows.' },
              { label: 'r is positive and decreasing', bucket: 1, why: 'A shrinking positive distance means closer in.' },
              { label: 'r is negative and increasing', bucket: 1, why: 'r goes from, say, −2 to −1: |r| shrinks.' },
              { label: 'r = 3cos θ on 0 < θ < π/2', bucket: 1, why: 'cos θ falls from 1 to 0, so r is positive and decreasing.' },
              { label: 'r = 1 + 2cos θ on π < θ < 4π/3', bucket: 1, why: 'r rises from −1 to 0: negative and increasing, so |r| shrinks.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'In polar coordinates, where is the point with r = −2 and θ = 0?',
        choices: ['At (−2, 0) in rectangular coordinates', 'At (2, 0) in rectangular coordinates', 'At the origin', 'Nowhere: r must be positive'],
        answer: 0,
        explanations: [
          'Correct. A negative r goes the opposite way along the ray at θ = 0, onto the negative x-axis.',
          'Incorrect. That would need r = +2.',
          'Incorrect. Only r = 0 is at the origin.',
          'Incorrect. r is a signed distance and can be negative.',
        ],
      },
      checkpoints: [
        {
          question: 'On an interval, a polar function r = f(θ) is negative and increasing. What happens to the distance between the point (f(θ), θ) and the origin?',
          choices: ['It decreases', 'It increases', 'It stays the same', 'It cannot be determined'],
          answer: 0,
          explanations: [
            'Correct. r rising toward 0 from below means |r| is shrinking.',
            'Incorrect. That would be true if r were positive and increasing.',
            'Incorrect. r is changing, so |r| changes too.',
            'Incorrect. The sign of r and its direction together decide it.',
          ],
        },
        {
          question: String.raw`What is the average rate of change of $r = 4\sin(2\theta)$ on $\left[0, \dfrac{\pi}{4}\right]$?`,
          choices: [String.raw`$\dfrac{16}{\pi}$`, String.raw`$\pi$`, '4', String.raw`$\dfrac{\pi}{16}$`],
          answer: 0,
          explanations: [
            'Correct. r(π/4) = 4 sin(π/2) = 4 and r(0) = 0, so (4 − 0)/(π/4) = 16/π ≈ 5.09.',
            'Incorrect. That multiplies by π/4 instead of dividing by it.',
            'Incorrect. 4 is the change in r; it still has to be divided by the change in θ.',
            'Incorrect. That divides the change in θ by the change in r.',
          ],
        },
        {
          question: String.raw`How many petals does the rose $r = 2\cos(3\theta)$ have?`,
          choices: ['3', '6', '2', '4'],
          answer: 0,
          explanations: [
            'Correct. k = 3 is odd, so the rose has k = 3 petals (the curve retraces itself after θ = π).',
            'Incorrect. Doubling applies only when k is even.',
            'Incorrect. 2 is the petal length, not the number of petals.',
            'Incorrect. 4 petals come from k = 2, which is even.',
          ],
        },
      ],
      revisit:
        'Plot (f(θ), θ); negative r plots opposite. Away from the origin: r > 0 and increasing, or r < 0 and decreasing; toward: the ' +
        'other two. r\'s extrema give relatively closest/farthest points. Average rate of change = Δr/Δθ.',
    },
  ],
};

export default pack;
