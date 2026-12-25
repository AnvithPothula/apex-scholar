/**
 * AP Calculus AB Unit 5: Analytical Applications of Differentiation — study
 * pack. BC Unit 5 is the same CED topics, so packs/index.js serves this file
 * for both with BC's subject, slug and weighting.
 *
 * Written against the AP Calculus AB and BC CED (topics 5.1–5.12, FUN-1.B,
 * FUN-1.C and FUN-4.A–4.E) and checked by hand; every derivative, extreme value
 * and point of inflection below was recomputed. The CED has no exclusion
 * statement in this unit. It does say a sign chart alone earns no justification
 * point, so every justification here is a sentence about f′ or f″. Rolle's
 * Theorem isn't named in the CED and appears only as a special case. Dan
 * McCreary's "Calculus" chapters 16–19 (CC BY-NC-SA 4.0) were used for example
 * order, and its MicroSims are the idea behind mvt-lab, three-graphs-lab,
 * candidates-lab and optimize-lab; see `credits`. Import-free for
 * scripts/prerender.mjs.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-calculus-ab/unit-5',
  subject: 'AP Calculus AB',
  unit: 'Unit 5: Analytical Applications of Differentiation',
  examWeight: '15–20% of the AB exam',
  intro:
    'The signs of f′ and f″ tell you where a function climbs, turns and bends. This unit uses them to find highs and lows, sketch graphs, ' +
    'solve optimization problems, and write the justifications that free-response graders look for.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Calculus',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/calculus/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'Chapters 16–19 used for example order; the Mean Value Theorem, candidates test, three graphs and optimization simulations are rebuilt from its MicroSim ideas.',
    },
  ],
  sections: [
    {
      id: '5.1',
      ced: 'FUN-1.B',
      title: 'Using the Mean Value Theorem',
      minutes: 8,
      summary: String.raw`If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then somewhere between $a$ and $b$ the instantaneous rate of change equals the average rate of change.`,
      body: String.raw`### The theorem
You drive 120 miles in 2 hours. Your average speed is 60 mph, so at some moment your speedometer read exactly 60. That is the **Mean Value Theorem** (MVT).

If $f$ is **continuous on $[a, b]$** and **differentiable on $(a, b)$**, then there is at least one $c$ in $(a, b)$ with

$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

On a graph, some tangent line is parallel to the secant line through the endpoints.

If $f(a) = f(b)$, the average rate is 0, so the theorem guarantees a point where $f'(c) = 0$.

### What it does and doesn't tell you
- It says $c$ **exists**. It does not say where, or how many there are.
- $c$ is strictly between $a$ and $b$.
- It is about $f'(c)$. To show that $f$ itself takes a value, use the Intermediate Value Theorem.

${steps({
  title: 'Find c for f(x) = x³ − x on [0, 2]',
  steps: [
    { title: 'Check the conditions', body: '$f$ is a polynomial, so it is continuous on $[0, 2]$ and differentiable on $(0, 2)$.' },
    { title: 'Average rate of change', body: '$\\frac{f(2) - f(0)}{2 - 0} = \\frac{6 - 0}{2} = 3$' },
    { title: "Set f'(c) equal to it", body: '$3c^2 - 1 = 3$, so $c^2 = \\frac{4}{3}$ and $c = \\pm\\frac{2}{\\sqrt{3}}$.' },
    { title: 'Keep the c in the interval', body: '$-\\frac{2}{\\sqrt{3}}$ is outside $(0, 2)$, so reject it.' },
  ],
  answer: 'c = 2/√3 ≈ 1.155',
})}

### Writing it on the exam
State both conditions before you use the theorem. If you are told $f$ is differentiable, say so and add that this makes it continuous.

> Since $f$ is differentiable on $[1, 5]$, it is continuous there. By the Mean Value Theorem there is a $c$ in $(1, 5)$ with $f'(c) = \frac{f(5) - f(1)}{5 - 1}$.

### Try it
Slide $c$ until the tangent is parallel to the secant. The cubic has two such points. Then pick $\lvert x \rvert$ on $[-1, 2]$: the corner breaks a condition, and no $c$ works.`,
      blocks: [{ type: 'sim', sim: 'mvt-lab', props: { preset: 'cubic' } }],
      precheck: {
        question: String.raw`$f$ is differentiable for all $x$, with $f(1) = 3$ and $f(5) = 11$. What does the Mean Value Theorem guarantee?`,
        choices: [
          String.raw`$f'(c) = 2$ for some $c$ in $(1, 5)$`,
          String.raw`$f(c) = 2$ for some $c$ in $(1, 5)$`,
          String.raw`$f'(3) = 2$`,
          String.raw`$f'(c) = 8$ for some $c$ in $(1, 5)$`,
        ],
        answer: 0,
        explanations: [
          String.raw`Correct. The average rate of change is $\frac{11 - 3}{5 - 1} = 2$, and some $f'(c)$ must equal it.`,
          'Incorrect. The theorem is about a value of the derivative, not a value of f.',
          'Incorrect. It guarantees that some c exists; it does not say c is the midpoint.',
          'Incorrect. 8 is the change in f. Divide by the length of the interval, 4.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What value of $c$ satisfies the Mean Value Theorem for $f(x) = \sqrt{x}$ on $[1, 9]$?`,
          choices: ['4', '5', '16', '1/4'],
          answer: 0,
          explanations: [
            String.raw`Correct. The average rate is $\frac{3 - 1}{8} = \frac{1}{4}$, and $\frac{1}{2\sqrt{c}} = \frac{1}{4}$ gives $\sqrt{c} = 2$.`,
            'Incorrect. That is the midpoint of the interval. c is the midpoint for quadratics, not in general.',
            String.raw`Incorrect. That uses $\frac{1}{\sqrt{c}}$ as the derivative and drops the 2. It is also outside the interval.`,
            'Incorrect. 1/4 is the slope that f′(c) must equal, not c.',
          ],
        },
        {
          question: String.raw`For which function does the Mean Value Theorem **not** apply on $[-1, 1]$?`,
          choices: [String.raw`$f(x) = \lvert x \rvert$`, String.raw`$f(x) = x^3$`, String.raw`$f(x) = e^x$`, String.raw`$f(x) = \frac{1}{x - 2}$`],
          answer: 0,
          explanations: [
            'Correct. It has a corner at x = 0, so it is not differentiable on (−1, 1).',
            'Incorrect. A polynomial is continuous and differentiable everywhere.',
            'Incorrect. The exponential function is differentiable everywhere.',
            'Incorrect. Its only break is at x = 2, which is outside the interval.',
          ],
        },
      ],
      revisit: String.raw`Continuous on $[a, b]$ and differentiable on $(a, b)$: then $f'(c) = \frac{f(b) - f(a)}{b - a}$ for some $c$ strictly between. State both conditions first. It promises that $c$ exists, not where.`,
    },
    {
      id: '5.2',
      ced: 'FUN-1.C',
      title: 'Extreme Value Theorem and Critical Points',
      minutes: 8,
      summary: String.raw`A continuous function on a closed interval must have an absolute maximum and an absolute minimum. Relative extrema happen only at critical points: places where $f' = 0$ or $f'$ does not exist. Not every critical point is an extremum.`,
      body: String.raw`### Absolute and relative
- An **absolute** (global) maximum is the highest value of $f$ on the whole interval.
- A **relative** (local) maximum is the highest value of $f$ nearby.

Minimums work the same way. The extreme **value** is a $y$-value. It **occurs at** an $x$-value. Read which one the question wants.

### Extreme Value Theorem
If $f$ is **continuous on a closed interval** $[a, b]$, then $f$ has at least one absolute maximum and at least one absolute minimum on $[a, b]$.

Both conditions matter:
- $f(x) = x^2$ on $(0, 2)$ has no maximum. It gets close to 4 and never reaches it.
- $f(x) = \frac{1}{x}$ on $[-1, 1]$ has neither. It is not continuous at 0.

### Critical points
A **critical point** is a point of $f$ where $f'(x) = 0$ or $f'(x)$ does not exist. The function has to be defined there.

Every relative extremum is at a critical point. The reverse is false: $f(x) = x^3$ has $f'(0) = 0$, but the graph keeps rising through 0.

${steps({
  title: 'Find the critical points of $f(x) = x^{5/3} - 5x^{2/3}$',
  steps: [
    { title: 'Differentiate', body: "$f'(x) = \\frac{5}{3}x^{2/3} - \\frac{10}{3}x^{-1/3}$" },
    { title: 'Write it as one fraction', body: "$f'(x) = \\frac{5(x - 2)}{3x^{1/3}}$" },
    { title: 'Where is it zero?', body: 'The top is 0 at $x = 2$.' },
    { title: 'Where does it not exist?', body: 'The bottom is 0 at $x = 0$. $f(0) = 0$ is defined, so this counts.' },
  ],
  answer: 'Critical points at x = 0 and x = 2',
})}

### Three existence theorems
Each one says that something exists. Match the theorem to the conclusion you need.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which theorem gives this conclusion?',
            buckets: ['Intermediate Value', 'Extreme Value', 'Mean Value'],
            items: [
              { label: 'f(c) = 10 for some c, since f(1) = 4 and f(3) = 15', bucket: 0, why: 'f takes a value between two known values. This needs only continuity.' },
              { label: 'f has a highest value on [0, 6]', bucket: 1, why: 'A continuous function on a closed interval has a maximum.' },
              { label: 'f′(c) = 3 for some c, since f(0) = 1 and f(2) = 7', bucket: 2, why: 'The average rate of change is 6/2 = 3, and f′ must equal it somewhere.' },
              { label: 'x³ + x − 1 = 0 has a solution in (0, 1)', bucket: 0, why: 'The function goes from −1 to 1, so it takes the value 0.' },
              { label: 'A car that averages 70 mph hits exactly 70 mph', bucket: 2, why: 'An instantaneous rate equals the average rate.' },
              { label: 'The temperature reached a lowest value between noon and 5 pm', bucket: 1, why: 'Temperature is continuous and the time interval is closed, so a minimum exists.' },
            ],
          },
        },
      ],
      precheck: {
        question: String.raw`What are the critical points of $f(x) = 3x^{2/3} - 2x$?`,
        choices: [String.raw`$x = 0$ and $x = 1$`, String.raw`$x = 1$ only`, String.raw`$x = 0$ only`, 'There are none'],
        answer: 0,
        explanations: [
          String.raw`Correct. $f'(x) = \frac{2}{\sqrt[3]{x}} - 2$ is 0 at $x = 1$ and does not exist at $x = 0$, where $f$ is defined.`,
          'Incorrect. f′ also fails to exist at x = 0, and f(0) is defined.',
          'Incorrect. f′ is also 0 at x = 1.',
          'Incorrect. Set f′ equal to 0, then look for places where f′ does not exist.',
        ],
      },
      checkpoints: [
        {
          question: 'For which function and interval does the Extreme Value Theorem guarantee a maximum?',
          choices: [
            String.raw`$f(x) = \frac{1}{x}$ on $[1, 3]$`,
            String.raw`$f(x) = \frac{1}{x}$ on $[-1, 1]$`,
            String.raw`$f(x) = \tan x$ on $[0, \pi]$`,
            String.raw`$f(x) = x^2$ on $(0, 2)$`,
          ],
          answer: 0,
          explanations: [
            'Correct. 1/x is continuous on [1, 3], and the interval is closed.',
            'Incorrect. 1/x is not continuous at x = 0, which is in this interval.',
            'Incorrect. tan x has a vertical asymptote at π/2, inside this interval.',
            'Incorrect. The interval is open, so the theorem does not apply.',
          ],
        },
        {
          question: String.raw`$f$ is differentiable and $f'(4) = 0$. Which statement must be true?`,
          choices: [
            'f has a critical point at x = 4.',
            'f has a relative maximum or minimum at x = 4.',
            'f has an absolute maximum or minimum at x = 4.',
            'f has a point of inflection at x = 4.',
          ],
          answer: 0,
          explanations: [
            'Correct. A zero derivative is the definition of a critical point. Anything more needs another test.',
            'Incorrect. A critical point can be neither, like x³ at 0.',
            'Incorrect. A zero derivative does not even guarantee a relative extremum.',
            'Incorrect. A point of inflection depends on a change in concavity, not on f′ = 0.',
          ],
        },
      ],
      revisit: String.raw`Continuous on a closed interval: an absolute max and min exist. Critical point: $f$ is defined and $f' = 0$ or $f'$ does not exist. Every relative extremum is at a critical point, but not every critical point is an extremum.`,
    },
    {
      id: '5.3',
      ced: 'FUN-4.A.1',
      title: 'Where a Function Is Increasing or Decreasing',
      minutes: 7,
      summary: String.raw`$f$ is increasing where $f' > 0$ and decreasing where $f' < 0$. Find where $f'$ is zero or undefined, then test the sign of $f'$ in each interval between those points.`,
      body: String.raw`### The rule
- $f'(x) > 0$ on an interval: $f$ is **increasing** there.
- $f'(x) < 0$ on an interval: $f$ is **decreasing** there.

### The method
1. Find $f'$.
2. Find where $f' = 0$ or $f'$ does not exist. These points cut the number line into intervals.
3. Test one number from each interval in $f'$. Only the sign matters.

${steps({
  title: 'Where is f(x) = x⁴ − 8x² increasing?',
  steps: [
    { title: 'Differentiate and factor', body: "$f'(x) = 4x^3 - 16x = 4x(x - 2)(x + 2)$" },
    { title: 'Cut points', body: '$x = -2$, $x = 0$ and $x = 2$' },
    { title: 'Test each interval', body: "$f'(-3) = -60$, $f'(-1) = 12$, $f'(1) = -12$, $f'(3) = 60$" },
    { title: 'Read the signs', body: 'Negative, positive, negative, positive.' },
  ],
  answer: 'Increasing on (−2, 0) and (2, ∞), because f′(x) > 0 there',
})}

### Factor out what can't change sign
For $f(x) = xe^{-x}$, the product rule gives

$$f'(x) = e^{-x}(1 - x)$$

$e^{-x}$ is always positive, so the sign of $f'$ is the sign of $1 - x$. $f$ increases for $x < 1$ and decreases for $x > 1$.

### Reading a graph of the derivative
Many exam questions show the graph of $f'$, not $f$. Look at whether it is **above or below the $x$-axis**.

- $f'$ above the axis: $f$ is increasing, even if the graph of $f'$ is falling.
- $f'$ below the axis: $f$ is decreasing, even if the graph of $f'$ is rising.

${graph({
  title: 'f and its derivative',
  x: [-1, 5], y: [-6, 6],
  curves: [
    { expr: 'x^3/3 - (a + 1)*x^2/2 + a*x', label: 'f' },
    { expr: '(x - 1)*(x - a)', label: "f' = (x − 1)(x − a)" },
  ],
  params: { a: { min: 1, max: 4, value: 3, step: 0.5, label: 'a' } },
})}

With $a = 3$, $f'$ is below the axis for $1 < x < 3$, and that is exactly where $f$ falls. Drag $a$ to 1: $f'$ touches the axis without crossing it, and $f$ never falls.`,
      blocks: [],
      precheck: {
        question: String.raw`$f'(x) = (x - 1)(x + 4)$. On what interval is $f$ decreasing?`,
        choices: [String.raw`$-4 < x < 1$`, String.raw`$x < -4$ and $x > 1$`, String.raw`$-1 < x < 4$`, String.raw`$x < -\frac{3}{2}$`],
        answer: 0,
        explanations: [
          'Correct. Between the zeros one factor is negative and the other positive, so f′ < 0.',
          'Incorrect. There both factors have the same sign, so f′ > 0 and f is increasing.',
          'Incorrect. The zeros of f′ are 1 and −4, not −1 and 4.',
          'Incorrect. That is where f′ itself is decreasing. f decreases where f′ is negative.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`On what interval is $f(x) = x^2e^{-x}$ increasing?`,
          choices: [String.raw`$0 < x < 2$`, String.raw`$x > 0$`, String.raw`$x < 0$ and $x > 2$`, String.raw`$x < 2$`],
          answer: 0,
          explanations: [
            String.raw`Correct. $f'(x) = x(2 - x)e^{-x}$, and $x(2 - x)$ is positive between 0 and 2.`,
            'Incorrect. That would be right for x² alone. The factor e^(−x) makes f fall after x = 2.',
            'Incorrect. Those are the intervals where f is decreasing.',
            'Incorrect. For x < 0 the factor x is negative, so f′ is negative there.',
          ],
        },
        {
          question: String.raw`The graph of $f'$ is above the $x$-axis for $0 < x < 6$ and is falling on that interval. Which is true of $f$ for $0 < x < 6$?`,
          choices: ['f is increasing.', 'f is decreasing.', 'f is negative.', 'f has a relative maximum.'],
          answer: 0,
          explanations: [
            'Correct. f′ > 0 makes f increasing. That f′ is falling only means f climbs less and less steeply.',
            'Incorrect. That mixes up f′ falling with f falling. The sign of f′ decides.',
            'Incorrect. f′ gives the slope of f, not whether f is above or below the axis.',
            'Incorrect. A relative maximum needs f′ to change sign, and f′ stays positive here.',
          ],
        },
      ],
      revisit: String.raw`$f' > 0$: increasing. $f' < 0$: decreasing. Cut the number line where $f'$ is 0 or undefined and test each piece. On a graph of $f'$, look at above or below the axis, not rising or falling.`,
    },
    {
      id: '5.4',
      ced: 'FUN-4.A.2',
      title: 'The First Derivative Test',
      minutes: 7,
      summary: String.raw`At a critical point, $f$ has a relative maximum if $f'$ changes from positive to negative, and a relative minimum if $f'$ changes from negative to positive. If $f'$ keeps its sign, there is neither.`,
      body: String.raw`### The test
Let $c$ be a critical point of a continuous function $f$.

- $f'$ changes from **positive to negative** at $c$: relative **maximum**.
- $f'$ changes from **negative to positive** at $c$: relative **minimum**.
- $f'$ does **not change sign** at $c$: neither.

${steps({
  title: 'Find the relative extrema of f(x) = x³ − 3x² − 9x + 5',
  steps: [
    { title: 'Critical points', body: "$f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$, so $x = -1$ and $x = 3$." },
    { title: 'Signs of the derivative', body: "$f'(-2) = 15$, $f'(0) = -9$, $f'(4) = 15$" },
    { title: 'At x = −1', body: "$f'$ changes from positive to negative: relative maximum, $f(-1) = 10$." },
    { title: 'At x = 3', body: "$f'$ changes from negative to positive: relative minimum, $f(3) = -22$." },
  ],
  answer: 'Relative maximum 10 at x = −1; relative minimum −22 at x = 3',
})}

### It works where f′ does not exist
For $f(x) = x^{5/3} - 5x^{2/3}$, the derivative is

$$f'(x) = \frac{5(x - 2)}{3x^{1/3}}$$

At $x = 0$ it does not exist, but it changes from positive to negative. So $f$ has a relative maximum at 0. At $x = 2$ it changes from negative to positive, so $f$ has a relative minimum there.

### Squared factors don't change sign
If $f'(x) = x^2(x - 3)$, the factor $x^2$ is never negative. $f'$ is negative on both sides of 0, so $x = 0$ is neither a maximum nor a minimum. Only $x = 3$ is an extremum.

### Writing the justification
A sign chart helps you find the answer, but it earns no credit by itself. Write the sentence.

> $f$ has a relative maximum at $x = -1$ because $f'$ changes from positive to negative at $x = -1$.

Name $f'$. "The slope changes" or "it goes from positive to negative" doesn't say which function you mean.`,
      blocks: [],
      precheck: {
        question: String.raw`$f'(x) = x^2(x - 5)$. Where does $f$ have a relative extremum?`,
        choices: [String.raw`A minimum at $x = 5$ only`, String.raw`A maximum at $x = 0$ and a minimum at $x = 5$`, String.raw`A maximum at $x = 5$ only`, String.raw`A minimum at $x = 0$ only`],
        answer: 0,
        explanations: [
          'Correct. f′ changes from negative to positive at 5. At 0 it is negative on both sides.',
          'Incorrect. x² does not change sign at 0, so f′ stays negative there and 0 is not an extremum.',
          'Incorrect. Just below 5, f′ is negative, and just above it is positive. That is a minimum.',
          'Incorrect. f′ does not change sign at 0.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$f'(x) = (x + 2)(x - 1)^2(x - 4)$. At what value of $x$ does $f$ have a relative maximum?`,
          choices: [String.raw`$x = -2$`, String.raw`$x = 1$`, String.raw`$x = 4$`, String.raw`$x = -2$ and $x = 1$`],
          answer: 0,
          explanations: [
            'Correct. f′ is positive for x < −2 and negative just after, so f stops rising and starts falling.',
            'Incorrect. The squared factor keeps f′ negative on both sides of 1.',
            'Incorrect. f′ changes from negative to positive at 4, which is a relative minimum.',
            'Incorrect. −2 is right, but f′ does not change sign at 1.',
          ],
        },
        {
          question: String.raw`Which statement justifies that $f$ has a relative maximum at $x = 3$?`,
          choices: [
            String.raw`$f'$ changes from positive to negative at $x = 3$.`,
            String.raw`$f'(3) = 0$.`,
            String.raw`$f'$ changes from negative to positive at $x = 3$.`,
            String.raw`$f''(3) = 0$.`,
          ],
          answer: 0,
          explanations: [
            'Correct. This is the First Derivative Test, and it names f′.',
            'Incorrect. That only makes 3 a critical point. It could be a minimum or neither.',
            'Incorrect. That justifies a relative minimum.',
            'Incorrect. A zero second derivative says nothing about a maximum.',
          ],
        },
      ],
      revisit: String.raw`$f'$ from $+$ to $-$: relative max. From $-$ to $+$: relative min. No sign change: neither. Squared factors don't change sign. Write "because $f'$ changes from positive to negative at $x = c$".`,
    },
    {
      id: '5.5',
      ced: 'FUN-4.A.3',
      title: 'The Candidates Test for Absolute Extrema',
      minutes: 7,
      summary: 'On a closed interval, the absolute maximum and minimum can only happen at critical points or endpoints. List those candidates, find f at each one, and compare.',
      body: String.raw`### The method
For a continuous $f$ on $[a, b]$:
1. Find the critical points **inside** the interval.
2. Evaluate $f$ at each critical point **and at both endpoints**.
3. The largest value is the absolute maximum. The smallest is the absolute minimum.

You don't need to test whether each point is a relative max or min. Comparing the values settles it.

${steps({
  title: 'Absolute extrema of f(x) = 2x³ − 3x² − 12x + 5 on [0, 3]',
  steps: [
    { title: 'Critical points', body: "$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1)$" },
    { title: 'Keep those in the interval', body: '$x = 2$ is inside. $x = -1$ is not, so drop it.' },
    { title: 'Evaluate the candidates', body: '$f(0) = 5$, $f(2) = -15$, $f(3) = -4$' },
    { title: 'Compare', body: 'Largest: 5. Smallest: $-15$.' },
  ],
  answer: 'Absolute maximum 5 at x = 0; absolute minimum −15 at x = 2',
})}

### Two easy points to lose
- **Forgetting the endpoints.** In the example the maximum is at an endpoint, where $f'$ is not 0.
- **Giving $x$ when asked for the value.** "What is the maximum?" wants $f(x)$. "Where does it occur?" wants $x$.

On the exam, show the value of $f$ at **every** candidate. A table is fine as long as you state the conclusion.

### Try it
Start on $[-1, 4]$, where the maximum is at the right endpoint. Slide $b$ down to 3 and there is a tie. Go below 3 and the maximum moves to $x = 0$. Then leave out the endpoints to see why the Extreme Value Theorem asks for a closed interval.`,
      blocks: [{ type: 'sim', sim: 'candidates-lab', props: { preset: 'cubic' } }],
      precheck: {
        question: 'A continuous function on a closed interval can have its absolute maximum at which points?',
        choices: ['Critical points and endpoints', 'Critical points only', 'Endpoints only', 'Points of inflection and endpoints'],
        answer: 0,
        explanations: [
          'Correct. Those are the only candidates, so checking them is enough.',
          'Incorrect. A function can be highest at an endpoint without having f′ = 0 there.',
          'Incorrect. The highest point can also be in the middle, at a critical point.',
          'Incorrect. A point of inflection is where concavity changes, not where f peaks.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What is the absolute maximum value of $f(x) = x^3 - 12x$ on $[-3, 5]$?`,
          choices: ['65', '16', '9', '5'],
          answer: 0,
          explanations: [
            String.raw`Correct. The candidates are $f(-3) = 9$, $f(-2) = 16$, $f(2) = -16$ and $f(5) = 65$.`,
            'Incorrect. 16 is the relative maximum at x = −2. The right endpoint is higher.',
            'Incorrect. That is f(−3), the left endpoint. Compare it with the other candidates.',
            'Incorrect. 5 is where the maximum occurs. The maximum value is f(5) = 65.',
          ],
        },
        {
          question: String.raw`$f$ is continuous on $[0, 8]$ and its only critical points are $x = 2$ and $x = 5$. $f(0) = 4$, $f(2) = 7$, $f(5) = 1$ and $f(8) = 3$. What is the absolute minimum of $f$ on $[0, 8]$?`,
          choices: ['1', '3', '4', 'It cannot be determined'],
          answer: 0,
          explanations: [
            'Correct. All four candidates are listed, and 1 is the smallest value.',
            'Incorrect. That is the value at the right endpoint; f(5) is lower.',
            'Incorrect. That is the value at the left endpoint; f(5) is lower.',
            'Incorrect. The Candidates Test needs only the values at the critical points and endpoints.',
          ],
        },
      ],
      revisit: String.raw`Closed interval: evaluate $f$ at the critical points inside it and at both endpoints, then compare. Show every value. Check whether the question asks for the value or for where it occurs.`,
    },
    {
      id: '5.6',
      ced: 'FUN-4.A.4–A.6',
      title: 'Concavity and Points of Inflection',
      minutes: 8,
      summary: String.raw`$f$ is concave up where $f'$ is increasing ($f'' > 0$) and concave down where $f'$ is decreasing ($f'' < 0$). A point of inflection is a point on the graph where the concavity changes.`,
      body: String.raw`### Which way it bends
- **Concave up:** $f'$ is increasing, so $f'' > 0$. The graph bends up, like a cup.
- **Concave down:** $f'$ is decreasing, so $f'' < 0$. The graph bends down, like a cap.

Concavity is separate from increasing and decreasing. All four combinations happen.

- $f' > 0$ and $f'' > 0$: rising, and getting steeper.
- $f' > 0$ and $f'' < 0$: rising, and leveling off.
- $f' < 0$ and $f'' > 0$: falling, and leveling off.
- $f' < 0$ and $f'' < 0$: falling, and getting steeper.

### Points of inflection
$f$ has a **point of inflection** where its concavity changes. Find where $f'' = 0$ or $f''$ does not exist, then check that $f''$ **changes sign**.

${steps({
  title: 'Find the points of inflection of f(x) = x⁴ − 4x³',
  steps: [
    { title: 'Second derivative', body: "$f'(x) = 4x^3 - 12x^2$ and $f''(x) = 12x^2 - 24x = 12x(x - 2)$" },
    { title: 'Possible points', body: "$f''(x) = 0$ at $x = 0$ and $x = 2$." },
    { title: 'Check the signs', body: "$f''(-1) = 36$, $f''(1) = -12$, $f''(3) = 36$. It changes sign at both." },
    { title: 'Find the y-values', body: '$f(0) = 0$ and $f(2) = 16 - 32 = -16$' },
  ],
  answer: 'Points of inflection at (0, 0) and (2, −16)',
})}

### A zero is not enough
For $f(x) = x^4$, $f''(x) = 12x^2$. $f''(0) = 0$, but $f''$ is positive on both sides. The graph is concave up everywhere, so there is no point of inflection.

### From a graph of f′
- $f'$ rising: $f$ is concave up.
- $f'$ falling: $f$ is concave down.
- $f'$ has a relative max or min: $f$ has a point of inflection.

> $f$ has a point of inflection at $x = 4$ because $f'$ changes from increasing to decreasing at $x = 4$.`,
      blocks: [],
      precheck: {
        question: String.raw`$f''(x) = x^2(x - 3)$. Where does $f$ have a point of inflection?`,
        choices: [String.raw`$x = 3$ only`, String.raw`$x = 0$ and $x = 3$`, String.raw`$x = 0$ only`, 'Nowhere'],
        answer: 0,
        explanations: [
          'Correct. f″ changes from negative to positive at 3. At 0 it is negative on both sides.',
          'Incorrect. f″(0) = 0, but the squared factor keeps f″ from changing sign there.',
          'Incorrect. f″ does not change sign at 0; it does at 3.',
          'Incorrect. f″ changes sign at x = 3.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`On what interval is the graph of $f(x) = x^3 - 6x^2$ concave down?`,
          choices: [String.raw`$x < 2$`, String.raw`$0 < x < 4$`, String.raw`$x > 2$`, String.raw`$x < 0$`],
          answer: 0,
          explanations: [
            String.raw`Correct. $f''(x) = 6x - 12$ is negative for $x < 2$.`,
            String.raw`Incorrect. That is where $f'(x) = 3x(x - 4)$ is negative, so where $f$ is decreasing.`,
            'Incorrect. There f″ is positive, so the graph is concave up.',
            'Incorrect. f″(1) = −6 is also negative, so the interval extends to 2.',
          ],
        },
        {
          question: String.raw`$f'$ is increasing for $0 < x < 4$ and decreasing for $4 < x < 9$. What does $f$ have at $x = 4$?`,
          choices: ['A point of inflection', 'A relative maximum', 'A relative minimum', 'A zero'],
          answer: 0,
          explanations: [
            'Correct. f changes from concave up to concave down.',
            'Incorrect. f′ has a relative maximum at 4. f would need f′ to change sign.',
            'Incorrect. A minimum needs f′ to change from negative to positive.',
            'Incorrect. Nothing here says anything about the value of f(4).',
          ],
        },
      ],
      revisit: String.raw`$f'' > 0$ ($f'$ increasing): concave up. $f'' < 0$ ($f'$ decreasing): concave down. Point of inflection: $f''$ changes sign. $f'' = 0$ alone is not enough, as $x^4$ shows.`,
    },
    {
      id: '5.7',
      ced: 'FUN-4.A.7–A.8',
      title: 'The Second Derivative Test',
      minutes: 6,
      summary: String.raw`If $f'(c) = 0$, then $f''(c) > 0$ means a relative minimum and $f''(c) < 0$ means a relative maximum. If $f''(c) = 0$, the test says nothing. When a continuous function has only one critical point on an interval, a relative extremum there is also the absolute one.`,
      body: String.raw`### The test
Suppose $f'(c) = 0$.

- $f''(c) > 0$: concave up, so $c$ is the bottom of a cup. **Relative minimum.**
- $f''(c) < 0$: concave down, so $c$ is the top of a cap. **Relative maximum.**
- $f''(c) = 0$: **no conclusion.** Go back to the First Derivative Test.

The signs feel backwards at first. Picture the cup: positive, and its bottom is a minimum.

${steps({
  title: 'Classify the critical points of f(x) = x + 4/x',
  steps: [
    { title: 'Critical points', body: "$f'(x) = 1 - \\frac{4}{x^2} = 0$ gives $x = 2$ and $x = -2$. ($x = 0$ is not in the domain.)" },
    { title: 'Second derivative', body: "$f''(x) = \\frac{8}{x^3}$" },
    { title: 'At x = 2', body: "$f'(2) = 0$ and $f''(2) = 1 > 0$: relative minimum, $f(2) = 4$." },
    { title: 'At x = −2', body: "$f'(-2) = 0$ and $f''(-2) = -1 < 0$: relative maximum, $f(-2) = -4$." },
  ],
  answer: 'Relative minimum 4 at x = 2; relative maximum −4 at x = −2',
})}

Here the relative maximum is lower than the relative minimum. That is allowed, because "relative" only compares nearby points.

### When it fails
$x^4$, $-x^4$ and $x^3$ all have $f'(0) = 0$ and $f''(0) = 0$. One has a minimum at 0, one a maximum, and one neither. So $f''(c) = 0$ can't decide.

The test also needs $f'(c) = 0$. It can't be used at a corner or cusp.

### One critical point: relative becomes absolute
If $f$ is continuous on an interval and has **only one critical point** there, and that point is a relative minimum, then it is also the **absolute** minimum on the interval. The same holds for a maximum.

This is the usual way to justify an absolute extremum on an open interval, where there are no endpoints to compare. For $x > 0$, $f(x) = x + \frac{4}{x}$ has just one critical point, so 4 is its absolute minimum there.`,
      blocks: [],
      precheck: {
        question: String.raw`$f'(2) = 0$ and $f''(2) = -5$. What does $f$ have at $x = 2$?`,
        choices: ['A relative maximum', 'A relative minimum', 'A point of inflection', 'Not enough information'],
        answer: 0,
        explanations: [
          'Correct. The tangent is horizontal and the graph is concave down, so 2 is the top of a cap.',
          'Incorrect. A minimum needs f″ > 0. A negative second derivative means concave down.',
          'Incorrect. f″ would have to change sign at 2, and it is −5 there.',
          'Incorrect. f′(2) = 0 with f″(2) ≠ 0 is exactly what the Second Derivative Test needs.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$f'(1) = 0$ and $f''(1) = 0$. What can you conclude about $f$ at $x = 1$?`,
          choices: [
            'Nothing yet; use the First Derivative Test.',
            'f has a point of inflection.',
            'f has neither a maximum nor a minimum.',
            'f has a relative minimum.',
          ],
          answer: 0,
          explanations: [
            'Correct. The Second Derivative Test gives no conclusion when f″ is 0.',
            'Incorrect. f″ would also have to change sign. (x − 1)⁴ has none.',
            'Incorrect. (x − 1)⁴ meets both conditions and has a minimum at 1.',
            'Incorrect. −(x − 1)⁴ meets both conditions and has a maximum at 1.',
          ],
        },
        {
          question: String.raw`$f$ is twice differentiable for all real numbers. Its only critical point is $x = 4$, and $f''(4) = 3$. Which statement must be true?`,
          choices: [
            'f has its absolute minimum at x = 4.',
            'f has a relative minimum at x = 4, but it might not be the absolute minimum.',
            'f has its absolute maximum at x = 4.',
            'f has a point of inflection at x = 4.',
          ],
          answer: 0,
          explanations: [
            'Correct. It is a relative minimum, and with only one critical point it must also be the absolute minimum.',
            'Incorrect. To get lower somewhere else, f would have to turn around, which needs a second critical point.',
            'Incorrect. f″(4) > 0 means concave up, which is a minimum.',
            'Incorrect. f″(4) is 3, so f″ does not change sign at 4.',
          ],
        },
      ],
      revisit: String.raw`With $f'(c) = 0$: $f''(c) > 0$ is a relative min, $f''(c) < 0$ is a relative max, $f''(c) = 0$ says nothing. Continuous with only one critical point: a relative extremum there is also absolute.`,
    },
    {
      id: '5.8–5.9',
      ced: 'FUN-4.A.9–A.11',
      title: 'Connecting f, f′ and f″',
      minutes: 10,
      summary: String.raw`The sign of $f'$ gives the direction of $f$. The direction of $f'$, which is the sign of $f''$, gives the concavity of $f$. Zeros of $f'$ with a sign change are extrema of $f$; extrema of $f'$ are points of inflection of $f$.`,
      body: String.raw`### One step at a time
Each function describes the slope of the one before it.

| What $f$ does | $f'$ | $f''$ |
|---|---|---|
| increasing | positive | |
| decreasing | negative | |
| concave up | increasing | positive |
| concave down | decreasing | negative |
| relative max or min | changes sign | |
| point of inflection | relative max or min | changes sign |

### Which graph is which?
You are given several curves and asked which is $f$, $f'$ and $f''$.
1. Find where one curve has a peak or valley.
2. The derivative of that curve must cross the $x$-axis at the same $x$.
3. Check one more interval: where the curve rises, its derivative is above the axis.

### Sketching f from its derivatives
Suppose $f$ is continuous, $f(1) = 5$, and:
- $f'(x) > 0$ for $x < 1$ and $f'(x) < 0$ for $x > 1$
- $f''(x) < 0$ for $x < 3$ and $f''(x) > 0$ for $x > 3$

Then $f$ climbs to a relative maximum at $(1, 5)$ and falls after it. The fall gets steeper until $x = 3$. There the graph has a point of inflection, and it starts to level off.

### Try it
Press "Hide f and predict it". Use the two strips to sketch $f$ on paper, then show it. On $x^4 - 4x^3$, look closely at $x = 0$: $f'$ touches the axis without crossing, so there is no extremum, but there is a point of inflection.`,
      blocks: [
        { type: 'sim', sim: 'three-graphs-lab', props: { preset: 'quartic' } },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'You see the graph of f′. What does each feature say about f?',
            buckets: ['f increasing', 'f decreasing', 'f has a max or min', 'f has an inflection point'],
            items: [
              { label: 'f′ is above the x-axis', bucket: 0, why: 'f′ > 0, so f is increasing.' },
              { label: 'f′ is below the x-axis and rising', bucket: 1, why: 'f′ is still negative, so f is decreasing. The rise only means f is concave up.' },
              { label: 'f′ crosses the x-axis', bucket: 2, why: 'f′ changes sign, so f changes direction.' },
              { label: 'f′ reaches a peak at a height of 4', bucket: 3, why: 'f′ changes from increasing to decreasing, so f changes concavity. f′ = 4 is not a sign change.' },
              { label: 'f′ is positive but falling', bucket: 0, why: 'The sign decides direction. f is rising and leveling off.' },
              { label: 'f′ reaches its lowest point, below the axis', bucket: 3, why: 'f′ changes from decreasing to increasing, so f changes from concave down to concave up.' },
              { label: 'f′ goes from positive to negative through 0', bucket: 2, why: 'Positive to negative is a relative maximum of f.' },
            ],
          },
        },
      ],
      precheck: {
        question: String.raw`The graph of $f'$ crosses the $x$-axis at $x = 2$, going from above the axis to below it. What does $f$ have at $x = 2$?`,
        choices: ['A relative maximum', 'A relative minimum', 'A point of inflection', 'A zero'],
        answer: 0,
        explanations: [
          'Correct. f′ changes from positive to negative, so f stops rising and starts falling.',
          'Incorrect. A minimum needs f′ to go from below the axis to above it.',
          'Incorrect. That needs f′ to have a peak or valley at 2, not a crossing.',
          'Incorrect. f′ is zero there. The value of f(2) is unknown.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`Curve $B$ crosses the $x$-axis exactly where curve $A$ has its peaks and valleys. $B$ is above the axis wherever $A$ is rising. How are the curves related?`,
          choices: [
            String.raw`$B$ is the derivative of $A$.`,
            String.raw`$A$ is the derivative of $B$.`,
            String.raw`$B$ is the second derivative of $A$.`,
            'They are not related by differentiation.',
          ],
          answer: 0,
          explanations: [
            'Correct. B is zero at the extrema of A and positive where A increases.',
            'Incorrect. Then A would be zero where B has peaks and valleys.',
            'Incorrect. The second derivative is zero at points of inflection of A, not at its peaks.',
            'Incorrect. Those are exactly the features a derivative must have.',
          ],
        },
        {
          question: String.raw`$f'$ is strictly decreasing, with $f'(0) = 5$, $f'(1) = 3$, $f'(2) = 1$ and $f'(3) = -1$. Which must be true on $(0, 3)$?`,
          choices: [
            'The graph of f is concave down.',
            'f is decreasing.',
            'The graph of f is concave up.',
            'f has a relative minimum.',
          ],
          answer: 0,
          explanations: [
            'Correct. f′ is decreasing on the whole interval, which is the definition of concave down.',
            'Incorrect. f′ is decreasing, but it is positive until somewhere between 2 and 3, so f rises first.',
            'Incorrect. Concave up needs f′ to be increasing.',
            'Incorrect. f′ goes from positive to negative, which is a relative maximum.',
          ],
        },
      ],
      revisit: String.raw`Sign of $f'$: direction of $f$. Direction of $f'$ (sign of $f''$): concavity of $f$. $f'$ crosses the axis: extremum of $f$. $f'$ has a peak or valley: point of inflection of $f$.`,
    },
    {
      id: '5.10–5.11',
      ced: 'FUN-4.B, FUN-4.C',
      title: 'Optimization Problems',
      minutes: 11,
      summary: 'Write the quantity you want to maximize or minimize as a function of one variable, find its domain, find the critical points, and justify that your answer is the absolute maximum or minimum. Then answer the question asked, with units.',
      body: String.raw`### The method
1. **Draw and label.** Name the variables.
2. **Objective.** Write a formula for the quantity you want to maximize or minimize.
3. **Constraint.** Use the fixed amount (fence, volume, cost) to remove all but one variable.
4. **Domain.** What values make sense? Lengths can't be negative.
5. **Critical points.** Set the derivative of the objective equal to 0.
6. **Justify** that it is the absolute maximum or minimum.
7. **Answer the question,** with units. Does it want the dimensions or the maximum value?

${steps({
  title: 'Largest rectangle under y = 12 − x² with its base on the x-axis',
  steps: [
    { title: 'Objective', body: 'If a top corner is at $(x, y)$, the base is $2x$ and the height is $y$, so $A = 2xy$.' },
    { title: 'Use the constraint', body: '$y = 12 - x^2$, so $A(x) = 2x(12 - x^2) = 24x - 2x^3$.' },
    { title: 'Domain', body: '$0 \\le x \\le \\sqrt{12}$, because $y$ can\'t be negative.' },
    { title: 'Critical points', body: "$A'(x) = 24 - 6x^2 = 0$ gives $x = 2$. ($x = -2$ is outside the domain.)" },
    { title: 'Justify', body: '$A(0) = 0$, $A(2) = 32$, $A(\\sqrt{12}) = 0$. By the Candidates Test, 32 is the absolute maximum.' },
  ],
  answer: 'The largest area is 32 square units, with base 4 and height 8',
})}

### Three ways to justify
- **Closed interval:** Candidates Test, comparing the critical points and endpoints.
- **One critical point:** show it is a relative extremum with the first or second derivative test, then say it is the **only** critical point in the domain.
- **Sign of the derivative everywhere:** for example, $S'(r) < 0$ for all $r$ below the critical point and $S'(r) > 0$ for all $r$ above it.

"$A'(x) = 0$" is not a justification. It could be a minimum.

### Check the domain
If the critical point falls outside the domain, the answer is at an endpoint. A formula can have its peak at 20 units while the factory can make only 15.

### Try it
Move the slider and watch the tangent line on the right-hand graph. Stop where it is flat. For the box, that is a corner cut of 2 inches. For the can, the best height equals the diameter.`,
      blocks: [{ type: 'sim', sim: 'optimize-lab', props: { preset: 'fence' } }],
      precheck: {
        question: 'Two positive numbers add to 20. What is the largest possible value of their product?',
        choices: ['100', '10', '96', '400'],
        answer: 0,
        explanations: [
          String.raw`Correct. $P(x) = x(20 - x)$ and $P'(x) = 20 - 2x = 0$ at $x = 10$, so $P = 100$.`,
          'Incorrect. 10 is each number. The question asks for their product.',
          'Incorrect. That is 8 × 12. The product is larger when the numbers are equal.',
          'Incorrect. That is 20 × 20, but the numbers must add to 20.',
        ],
      },
      checkpoints: [
        {
          question: 'A farmer has 60 ft of fence for a rectangular pen, split into two equal parts by a fence parallel to one pair of sides. What is the largest total area?',
          choices: ['150 ft²', '225 ft²', '300 ft²', '10 ft²'],
          answer: 0,
          explanations: [
            String.raw`Correct. $3x + 2y = 60$, so $A = x\left(\frac{60 - 3x}{2}\right)$. $A' = 30 - 3x = 0$ at $x = 10$, $y = 15$, and $A = 150$.`,
            'Incorrect. That is a 15 by 15 square, which leaves no fence for the divider.',
            String.raw`Incorrect. That uses $y = 60 - 3x$. There are two sides of length $y$, so divide by 2.`,
            'Incorrect. 10 ft is the length of the three parallel pieces, not the area.',
          ],
        },
        {
          question: String.raw`A shop's daily profit from making $x$ items is $P(x) = -2x^2 + 80x - 300$ dollars. It can make at most 15 items a day. How many should it make to earn the most?`,
          choices: ['15 items', '20 items', '40 items', '0 items'],
          answer: 0,
          explanations: [
            String.raw`Correct. $P'(x) = 80 - 4x$ is positive on all of $[0, 15]$, so profit rises up to the endpoint. $P(15) = 450$.`,
            'Incorrect. That is where P′(x) = 0, but the shop can’t make 20. The critical point is outside the domain.',
            'Incorrect. That drops the 2 when differentiating −2x², and it is outside the domain.',
            'Incorrect. P(0) = −300 is a loss, the minimum on this interval.',
          ],
        },
      ],
      revisit: String.raw`Objective, constraint, one variable, domain, critical points, justify, answer with units. Setting the derivative to 0 is not a justification: use the Candidates Test, or "only critical point" plus a derivative test. Check that the critical point is in the domain.`,
    },
    {
      id: '5.12',
      ced: 'FUN-4.D, FUN-4.E',
      title: 'Exploring Behaviors of Implicit Relations',
      minutes: 8,
      summary: String.raw`For a curve such as $x^2 + xy + y^2 = 7$, critical points are where $\frac{dy}{dx}$ is 0 or does not exist. The second derivative can contain $x$, $y$ and $\frac{dy}{dx}$. Substitute to find its sign and classify the point.`,
      body: String.raw`### Critical points of a curve
When implicit differentiation gives a fraction,

$$\frac{dy}{dx} = \frac{N}{D}$$

- $N = 0$ and $D \ne 0$: **horizontal** tangent.
- $D = 0$ and $N \ne 0$: **vertical** tangent.

One equation is not enough to find the point. It must also be **on the curve**, so substitute back into the original equation.

${steps({
  title: 'Where does x² + xy + y² = 7 have a horizontal tangent?',
  steps: [
    { title: 'Differentiate', body: '$2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$, so $\\frac{dy}{dx} = -\\frac{2x + y}{x + 2y}$.' },
    { title: 'Numerator is 0', body: '$2x + y = 0$, so $y = -2x$.' },
    { title: 'Use the curve', body: '$x^2 + x(-2x) + (-2x)^2 = 3x^2 = 7$, so $x = \\pm\\sqrt{\\frac{7}{3}}$.' },
    { title: 'Check the denominator', body: '$x + 2y = x - 4x = -3x$, which is not 0 at these points.' },
  ],
  answer: 'At (−1.528, 3.055) and (1.528, −3.055)',
})}

### Second derivatives
Differentiate $\frac{dy}{dx}$ again. Every $y$ brings another $\frac{dy}{dx}$. Replace it with what you already found.

${steps({
  title: 'Find the second derivative for x² + y² = 25, and classify (0, 5)',
  steps: [
    { title: 'First derivative', body: '$\\frac{dy}{dx} = -\\frac{x}{y}$' },
    { title: 'Quotient rule', body: '$\\frac{d^2y}{dx^2} = -\\frac{y - x\\frac{dy}{dx}}{y^2}$' },
    { title: 'Substitute the first derivative', body: '$= -\\frac{y + \\frac{x^2}{y}}{y^2} = -\\frac{y^2 + x^2}{y^3}$' },
    { title: 'Use the curve', body: '$x^2 + y^2 = 25$, so $\\frac{d^2y}{dx^2} = -\\frac{25}{y^3}$.' },
    { title: 'At (0, 5)', body: '$\\frac{dy}{dx} = 0$ and $\\frac{d^2y}{dx^2} = -\\frac{1}{5} < 0$.' },
  ],
  answer: 'The curve has a relative maximum at (0, 5)',
})}

### A shortcut for numbers
If you only need $\frac{d^2y}{dx^2}$ at one point, find the number for $\frac{dy}{dx}$ there first, then put $x$, $y$ and that number in. You don't have to simplify.

### Try it
Use the "Top" button to find the horizontal tangent from the first example. Then drag the point until the denominator is 0.`,
      blocks: [{ type: 'sim', sim: 'implicit-lab', props: { preset: 'tilted' } }],
      precheck: {
        question: String.raw`A curve has $\frac{dy}{dx} = \frac{3 - x}{2y}$. At which points on the curve is the tangent line horizontal?`,
        choices: [
          String.raw`Where $x = 3$ and $y \ne 0$`,
          String.raw`Where $y = 0$`,
          String.raw`Where $x = 0$`,
          String.raw`Where $x = -3$`,
        ],
        answer: 0,
        explanations: [
          'Correct. The slope is 0 when the numerator is 0 and the denominator is not.',
          'Incorrect. That makes the denominator 0, which gives a vertical tangent when x ≠ 3.',
          'Incorrect. At x = 0 the numerator is 3, not 0.',
          'Incorrect. Solve 3 − x = 0: x = 3.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`At which points does $x^2 + 4y^2 = 16$ have a vertical tangent line?`,
          choices: [
            String.raw`$(4, 0)$ and $(-4, 0)$`,
            String.raw`$(0, 2)$ and $(0, -2)$`,
            String.raw`$(2, \sqrt{3})$ and $(-2, \sqrt{3})$`,
            'It has no vertical tangents',
          ],
          answer: 0,
          explanations: [
            String.raw`Correct. $\frac{dy}{dx} = -\frac{x}{4y}$. The denominator is 0 when $y = 0$, and then $x^2 = 16$.`,
            'Incorrect. There x = 0, so the slope is 0 and the tangent is horizontal.',
            'Incorrect. Those points are on the curve, but the denominator 4y is not 0 there.',
            'Incorrect. An ellipse has a vertical tangent at each of its left and right ends.',
          ],
        },
        {
          question: String.raw`A curve through $(1, 2)$ has $\frac{dy}{dx} = 2x - y$. What does the curve have at $(1, 2)$?`,
          choices: ['A relative minimum', 'A relative maximum', 'A point of inflection', 'A vertical tangent'],
          answer: 0,
          explanations: [
            String.raw`Correct. $\frac{dy}{dx} = 0$ there, and $\frac{d^2y}{dx^2} = 2 - \frac{dy}{dx} = 2 > 0$, so it is concave up.`,
            'Incorrect. The second derivative is 2 − 0 = 2, which is positive.',
            'Incorrect. The second derivative is 2 at this point, so it does not change sign there.',
            'Incorrect. The slope is 2(1) − 2 = 0, which is horizontal.',
          ],
        },
      ],
      revisit: String.raw`$\frac{dy}{dx} = \frac{N}{D}$: $N = 0$ horizontal, $D = 0$ vertical, and the point must satisfy the original equation. For $\frac{d^2y}{dx^2}$, differentiate again, substitute $\frac{dy}{dx}$, then use its sign to classify the point.`,
    },
  ],
};

export default pack;
