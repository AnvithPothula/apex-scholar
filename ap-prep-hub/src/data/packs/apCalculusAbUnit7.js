/**
 * AP Calculus AB and BC Unit 7: Differential Equations — study pack. The default export is AB. `bc` is BC's version: the
 * same lessons plus the BC-only topics 7.5 (Euler's method) and 7.9 (logistic models); packs/index.js merges it.
 *
 * Written against the AP Calculus AB and BC CED (topics 7.1–7.9, FUN-7.A to FUN-7.H). No textbook in the map covers this
 * unit, so nothing is adapted. Every solution was checked by differentiating it.
 * Simulations: slope-match-lab (7.3) and slope-field-lab (7.4 without Euler's method; 7.5 and 7.9 for BC).
 * Import-free for scripts/prerender.mjs.
 */

const R = String.raw;
const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) }); // right one first
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const sections = [
  {
    id: '7.1',
    ced: 'FUN-7.A',
    title: 'Writing a Differential Equation',
    minutes: 6,
    summary: 'A differential equation connects a function with its derivative. To write one from words, turn “rate of change” into a derivative, “is” into an equals sign, and “proportional to” into a constant k times something.',
    body: R`### What it is
A **differential equation** has a derivative in it, such as $\frac{dy}{dx} = 2x$ or $\frac{dy}{dt} = 0.3y$. It tells you how fast something changes. The solution is a **function**, not a number.

### Turn words into symbols

| Words | Symbols |
|---|---|
| the rate of change of $P$ | $\frac{dP}{dt}$ |
| is | $=$ |
| proportional to $P$ | $kP$ |
| inversely proportional to $P$ | $\frac{k}{P}$ |
| the difference between $T$ and 20 | $T - 20$ |
| jointly proportional to $x$ and $y$ | $kxy$ |

${steps({
  title: '“A coffee cools at a rate proportional to the difference between its temperature and the room, 20°C.”',
  steps: [
    { title: 'Name the function', body: R`$T(t)$ is the temperature after $t$ minutes.` },
    { title: 'Rate of change', body: R`$\frac{dT}{dt}$` },
    { title: 'Proportional to the difference', body: R`$\frac{dT}{dt} = k(T - 20)$` },
    { title: 'Check the sign', body: R`The coffee is hotter than the room, so $T - 20 > 0$. It cools, so $\frac{dT}{dt} < 0$. That means $k < 0$.` },
  ],
  answer: R`$\frac{dT}{dt} = k(T - 20)$ with $k < 0$`,
})}

### Two rates at once
If something flows in and out, **subtract**. Water enters a tank at 5 liters per minute and leaves at a rate proportional to the volume $V$:

$$\frac{dV}{dt} = 5 - kV$$

### A common mistake
"The rate is proportional to the amount" gives $\frac{dy}{dt} = ky$, and not $y = kt$. The rate depends on **y**, not on the time.`,
    blocks: [
      sort('Which equation fits the words? (k > 0)', ['dy/dt = ky', 'dy/dt = k/y', 'dy/dt = kt', 'dy/dt = −ky'],
        ['A population grows at a rate proportional to its size', 'dy/dt = ky', 'The rate is a constant times y, and it is positive.'],
        ['A radioactive sample shrinks at a rate proportional to what is left', 'dy/dt = −ky', 'It shrinks, so the rate is negative.'],
        ['Ice gets thicker at a rate inversely proportional to its thickness', 'dy/dt = k/y', 'Inversely proportional means that you divide by y.'],
        ['A pump’s rate is proportional to the time since it was switched on', 'dy/dt = kt', 'The rate depends on the time, not on the amount.'],
        ['Money in an account grows at a rate proportional to the balance', 'dy/dt = ky', 'The balance is y.']),
    ],
    precheck: ask('“The rate of change of y with respect to t is proportional to the square of y.” Which equation is it?',
      ['dy/dt = ky²', 'The rate is a constant times the square of y.'],
      ['dy/dt = k√y', 'This is proportional to the square root of y.'],
      ['y = kt²', 'The sentence is about the rate, so you need a derivative.'],
      ['dy/dt = (kt)²', 'The square belongs to y, not to t.']),
    checkpoints: [
      ask('A rumor spreads at a rate jointly proportional to the number N who know it and the number 500 − N who don’t. Which equation is it?',
        ['dN/dt = kN(500 − N)', 'Jointly proportional means k times the product of both.'],
        ['dN/dt = k(N + 500 − N)', 'This adds the two groups. Joint proportion multiplies them.'],
        ['dN/dt = kN/(500 − N)', 'The second group belongs on top.'],
        ['N = k(500 − N)', 'The rate of change needs a derivative.']),
      ask('A lake gains 200 fish per year from a fish farm and loses 10 percent of its fish per year. Which equation fits?',
        ['dF/dt = 200 − 0.1F', 'It gains a constant number and loses a share of the total.'],
        ['dF/dt = 200F − 0.1', 'The 200 is constant, and the 10 percent depends on F.'],
        ['dF/dt = 0.1F − 200', 'The signs are switched.'],
        ['dF/dt = 200 − 0.1t', 'The loss depends on the number of fish, not on the time.']),
    ],
    revisit: 'Rate of change means a derivative. Proportional to y means k times y, and inversely proportional means k divided by y. Jointly proportional means k times both. Rates in are added, and rates out are subtracted. Check the sign of k with the story.',
  },
  {
    id: '7.2',
    ced: 'FUN-7.B',
    title: 'Checking a Solution',
    minutes: 6,
    summary: 'To check a solution, find its derivative and put both the function and the derivative into the equation. If the two sides match for every x, it is a solution. A differential equation usually has infinitely many solutions.',
    body: R`### Differentiate, then substitute
You don't have to solve the equation to check an answer.

${steps({
  title: 'Is y = 3e²ˣ − 2 a solution of dy/dx = 2y + 4?',
  steps: [
    { title: 'Left side: differentiate', body: R`$\frac{dy}{dx} = 6e^{2x}$` },
    { title: 'Right side: substitute y', body: R`$2(3e^{2x} - 2) + 4 = 6e^{2x} - 4 + 4 = 6e^{2x}$` },
    { title: 'Compare', body: 'Both sides are the same for every x.' },
  ],
  answer: 'Yes, it is a solution.',
})}

The two sides must match for **every** $x$. One lucky value isn't enough.

### Many solutions
$\frac{dy}{dx} = 2x$ has the solutions $x^2$, $x^2 + 1$, $x^2 - 7$ and so on.

- The **general solution** is the whole family: $y = x^2 + C$.
- A **particular solution** is one member, picked out by a point.

The constant isn't always added at the end. For $\frac{dy}{dx} = 2y$, the family is $y = Ce^{2x}$, and here $C$ **multiplies**.

### Second derivatives
Some equations have $y''$. Differentiate twice.

${steps({
  title: 'For which k is y = sin(kx) a solution of y″ = −9y, if k > 0?',
  steps: [
    { title: 'Differentiate twice', body: R`$y' = k\cos(kx)$ and $y'' = -k^2\sin(kx)$` },
    { title: 'Substitute', body: R`$-k^2\sin(kx) = -9\sin(kx)$` },
    { title: 'Compare', body: R`$k^2 = 9$, and $k > 0$` },
  ],
  answer: R`$k = 3$`,
})}

### Free points
On a free-response question, use this check on your own answer. It takes less than a minute.`,
    precheck: ask('Which function is a solution of dy/dx = 3y?',
      ['y = 5e³ˣ', 'Its derivative is 15e³ˣ, which is 3 times y.'],
      ['y = e³ˣ + 5', 'Its derivative is 3e³ˣ, but 3y = 3e³ˣ + 15.'],
      ['y = 3x', 'Its derivative is 3, but 3y = 9x.'],
      ['y = x³', 'Its derivative is 3x², but 3y = 3x³.']),
    checkpoints: [
      ask('Which function is a solution of x·(dy/dx) = 2y?',
        ['y = 4x²', 'x · 8x = 8x², and 2y = 8x².'],
        ['y = x² + 4', 'x · 2x = 2x², but 2y = 2x² + 8.'],
        ['y = 2x', 'x · 2 = 2x, but 2y = 4x.'],
        ['y = e²ˣ', 'x · 2e²ˣ isn’t 2e²ˣ for every x.']),
      ask('For which value of C does y = Ce⁻ˣ + 2 pass through (0, 5)?',
        ['3', 'At x = 0, C + 2 = 5.'],
        ['5', 'This forgets the 2.'],
        ['7', 'Subtract the 2. Don’t add it.'],
        ['There is no such value', 'Every point (0, y) belongs to one member of the family.']),
    ],
    revisit: 'Differentiate the function, substitute into both sides, and compare for every x. The general solution is a family with a constant C. A point picks one particular solution. The constant isn’t always added at the end. Use the same check on your own answers.',
  },
  {
    id: '7.3',
    ced: 'FUN-7.C',
    title: 'Drawing Slope Fields',
    minutes: 8,
    summary: 'A slope field shows the slope at many points with short line segments. To draw one, put each point into the equation. To recognize one, look for flat segments and for rows or columns that match.',
    body: R`### Draw one
At each point, put $x$ and $y$ into the equation. Then draw a short segment with that slope.

For $\frac{dy}{dx} = x - y$:

| Point | Slope | Segment |
|---|---|---|
| (1, 1) | 0 | flat |
| (1, 0) | 1 | rises at 45° |
| (0, 1) | $-1$ | falls at 45° |
| (2, 0) | 2 | steep, rising |

On the exam, a scorer compares your segments. Slope 2 must look **steeper** than slope 1. Slope 0 must be **flat**.

### Recognize one
Ask three questions, in this order.

1. **Where are the segments flat?** Set $\frac{dy}{dx} = 0$.
2. **Do whole columns match?** Then the slope depends only on $x$.
3. **Do whole rows match?** Then the slope depends only on $y$.

If neither rows nor columns match, both letters are in the equation. Then check the **sign** in one quadrant.

| Equation | What you see |
|---|---|
| $\frac{dy}{dx} = x$ | Columns match, flat on the y-axis |
| $\frac{dy}{dx} = y$ | Rows match, flat on the x-axis |
| $\frac{dy}{dx} = xy$ | Flat on both axes |
| $\frac{dy}{dx} = -\frac{x}{y}$ | Circles around the origin |

### Watch out
Where the slope is **undefined**, don't draw a flat segment. For $-\frac{x}{y}$, there are no slopes on the x-axis.`,
    blocks: [sim('slope-match-lab')],
    precheck: ask('In a slope field, all segments in the same column have the same slope. What does this tell you?',
      ['dy/dx depends only on x', 'In a column, x stays the same and y changes. The slope doesn’t react to y.'],
      ['dy/dx depends only on y', 'Then whole rows would match.'],
      ['dy/dx is constant everywhere', 'Then all segments in the whole picture would match.'],
      ['The solutions are straight vertical lines', 'The columns show slopes, not solutions.']),
    checkpoints: [
      ask('What is the slope of the segment at (2, −1) for dy/dx = x²y?',
        ['−4', '2² · (−1) = −4.'],
        ['4', 'y is negative, so the slope is negative.'],
        ['−2', 'Square the 2 first.'],
        ['3', 'Multiply x² and y. Don’t add them.']),
      ask('A slope field has flat segments only along the line y = 2x. Which equation could it be?',
        ['dy/dx = y − 2x', 'It is zero exactly where y = 2x.'],
        ['dy/dx = 2xy', 'It is zero on both axes.'],
        ['dy/dx = y + 2x', 'It is zero along y = −2x.'],
        ['dy/dx = 2x', 'It is zero on the y-axis.']),
    ],
    revisit: 'Put each point into the equation and draw a short segment with that slope. To match a field, find the flat segments first. Columns that match mean only x. Rows that match mean only y. Otherwise test the sign at one point.',
  },
  {
    id: '7.4',
    ced: 'FUN-7.C',
    title: 'Reading Slope Fields',
    minutes: 8,
    summary: 'A solution curve follows the segments and passes through its starting point. Even without a formula, the differential equation gives you slopes, tangent lines and concavity.',
    body: R`### Sketch a solution
1. Start **at the given point**.
2. Go with the segments in **both** directions.
3. Don't cross a line where the segments form a flat solution, and stop where the slope is undefined.

A slope field shows a whole **family** of functions. Each starting point picks one.

### Long-run behavior
Look to the far right. For $\frac{dy}{dx} = 3 - y$, the slopes are 0 on the line $y = 3$. Above it, solutions fall. Below it, they rise. So every solution approaches 3:

$$\lim_{x \to \infty} y = 3$$

### Use the equation directly
You often **don't need** to solve anything.

${steps({
  title: 'dy/dx = x − y, and the solution passes through (1, 3). Estimate y(1.2).',
  steps: [
    { title: 'Slope at the point', body: R`$1 - 3 = -2$` },
    { title: 'Tangent line', body: R`$y \approx 3 - 2(x - 1)$` },
    { title: 'Put in 1.2', body: R`$y \approx 3 - 2(0.2) = 2.6$` },
  ],
  answer: R`$y(1.2) \approx 2.6$`,
})}

### Is the estimate too big or too small?
Find the **second derivative** from the equation. Remember that $y$ depends on $x$.

${steps({
  title: 'Concavity for dy/dx = x − y at (1, 3)',
  steps: [
    { title: 'Differentiate both sides', body: R`$\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx}$` },
    { title: 'Substitute dy/dx', body: R`$\frac{d^2y}{dx^2} = 1 - (x - y) = 1 - x + y$` },
    { title: 'Put in the point', body: R`$1 - 1 + 3 = 3 > 0$, so the curve is concave up.` },
    { title: 'Conclude', body: 'The tangent line lies below a curve that is concave up.' },
  ],
  answer: '2.6 is an underestimate.',
})}`,
    blocks: [sim('slope-field-lab', { preset: 'diff', plain: true })],
    precheck: ask('A solution of dy/dx = 3 − y starts at (0, 5). What happens to y as x grows?',
      ['It falls toward 3', 'Above 3 the slope is negative, and it gets closer to 0 near y = 3.'],
      ['It rises without limit', 'At y = 5 the slope is −2, so y falls.'],
      ['It falls below 3 and keeps falling', 'At y = 3 the slope is 0. The solution never crosses that line.'],
      ['It stays at 5', 'The slope there is −2, not 0.']),
    checkpoints: [
      ask('If dy/dx = xy, what is d²y/dx² in terms of x and y?',
        ['y + x²y', 'The product rule gives y + x · dy/dx, and dy/dx = xy.'],
        ['y', 'This treats y as a constant. The product rule has a second part.'],
        ['x + y', 'Use the product rule, and then substitute dy/dx.'],
        ['x²y', 'This is only one of the two parts.']),
      ask('dy/dx = 2x − y, and y(1) = 4. What is the equation of the tangent line at x = 1?',
        ['y = 4 − 2(x − 1)', 'The slope is 2(1) − 4 = −2.'],
        ['y = 4 + 2(x − 1)', 'This is the slope 2. Subtract y as well: 2 − 4 = −2.'],
        ['y = −2 + 4(x − 1)', 'The point and the slope are switched.'],
        ['y = 4 + (2x − y)(x − 1)', 'The slope of a tangent line is a number. Put in the point.']),
    ],
    revisit: 'Start at the given point and follow the segments both ways. Flat lines show where solutions level off. The equation itself gives the slope and the tangent line. For concavity, differentiate the equation and substitute dy/dx. Concave up means that the tangent line is an underestimate.',
  },
  {
    id: '7.6',
    ced: 'FUN-7.D',
    title: 'Separation of Variables',
    minutes: 10,
    summary: 'Move every y to the side with dy and every x to the side with dx. Then integrate both sides and write + C right away. Without a separation, you can’t earn the other points.',
    body: R`### The method

${steps({
  title: 'Solve dy/dx = 2xy²',
  steps: [
    { title: 'Separate', body: R`$\frac{1}{y^2}\,dy = 2x\,dx$` },
    { title: 'Integrate both sides, and add C now', body: R`$-\frac{1}{y} = x^2 + C$` },
    { title: 'Solve for y', body: R`$y = -\frac{1}{x^2 + C}$` },
  ],
  answer: R`$y = -\frac{1}{x^2 + C}$`,
})}

Only **multiplying and dividing** can separate the variables. $\frac{dy}{dx} = x + y$ can't be separated.

### When a logarithm appears

${steps({
  title: 'Solve dy/dx = xy',
  steps: [
    { title: 'Separate', body: R`$\frac{1}{y}\,dy = x\,dx$` },
    { title: 'Integrate', body: R`$\ln|y| = \frac{x^2}{2} + C$` },
    { title: 'Undo the logarithm', body: R`$|y| = e^{x^2/2 + C} = e^C e^{x^2/2}$` },
    { title: 'Rename the constant', body: R`$e^C$ is a positive number, and $\pm$ removes the absolute value. Call it $A$.` },
  ],
  answer: R`$y = Ae^{x^2/2}$`,
})}

### Not every fraction gives a logarithm
This is a very common mistake on the exam.

| Integral | Result |
|---|---|
| $\int \frac{1}{y}\,dy$ | $\ln\lvert y\rvert + C$ |
| $\int \frac{1}{y^2}\,dy$ | $-\frac{1}{y} + C$ |
| $\int \frac{1}{\sqrt{y}}\,dy$ | $2\sqrt{y} + C$ |
| $\int \frac{1}{1+y^2}\,dy$ | $\arctan y + C$ |

### Don't lose the C
Write $+ C$ in the **same step** as the integral. If you add it at the end, the answer is wrong: $e^{x^2/2} + C$ isn't $Ce^{x^2/2}$.`,
    blocks: [
      sort('Can you separate the variables?', ['Yes', 'No'],
        ['dy/dx = x²y', 'Yes', 'Divide by y: dy/y = x² dx.'],
        ['dy/dx = x + y', 'No', 'You can’t split a sum by multiplying or dividing.'],
        ['dy/dx = e^(x + y)', 'Yes', 'It is e^x · e^y, a product.'],
        ['dy/dx = xy + x', 'Yes', 'Factor out x: x(y + 1).'],
        ['dy/dx = x − 2y', 'No', 'The two letters are joined by a minus sign.'],
        ['dy/dx = cos x / y', 'Yes', 'Multiply by y: y dy = cos x dx.']),
    ],
    precheck: ask('What is the first step for dy/dx = y·cos x?',
      ['(1/y) dy = cos x dx', 'All of y is with dy, and all of x is with dx.'],
      ['y dy = cos x dx', 'Divide by y. Don’t multiply.'],
      ['dy = y·cos x dx, then integrate', 'There is still a y on the side with dx.'],
      ['y = sin x · y + C', 'You can’t integrate y as if it were a constant.']),
    checkpoints: [
      ask('What is the general solution of dy/dx = x/y?',
        ['y² = x² + C', 'y dy = x dx gives y²/2 = x²/2 + C. Doubling gives a new constant.'],
        ['y = x + C', 'The square root of x² + C isn’t x + C.'],
        ['ln|y| = x²/2 + C', 'y is on top after separating: y dy.'],
        ['y² = x²', 'The constant is missing.']),
      ask('What is the general solution of dy/dx = 1 + y²?',
        ['y = tan(x + C)', 'dy/(1 + y²) = dx gives arctan y = x + C.'],
        ['ln(1 + y²) = x + C', 'The integral of 1/(1 + y²) is arctan y.'],
        ['y = tan x + C', 'The constant belongs inside, because it is added before you solve for y.'],
        ['y = x + y³/3 + C', 'This integrates y with respect to x. Separate first.']),
    ],
    revisit: 'Separate, integrate both sides, write + C at once, then solve for y. Only products and quotients can be separated. One over y gives a logarithm, but one over y squared or one over 1 + y squared doesn’t. After you undo a logarithm, the constant multiplies.',
  },
  {
    id: '7.7',
    ced: 'FUN-7.E',
    title: 'Finding the Particular Solution',
    minutes: 10,
    summary: 'Use the given point to find C right after you integrate. Then solve for y and choose the branch that contains the point. The solution may be valid only on part of the number line.',
    body: R`### The five steps
This is one of the most common free-response questions. Most points are for the steps, not for the answer.

${steps({
  title: 'Solve dy/dx = x/y with y(1) = −2',
  steps: [
    { title: 'Separate', body: R`$y\,dy = x\,dx$` },
    { title: 'Integrate, with + C', body: R`$\frac{y^2}{2} = \frac{x^2}{2} + C$` },
    { title: 'Use the point', body: R`$\frac{4}{2} = \frac{1}{2} + C$, so $C = \frac{3}{2}$.` },
    { title: 'Solve for y', body: R`$y^2 = x^2 + 3$, so $y = \pm\sqrt{x^2 + 3}$.` },
    { title: 'Choose the sign', body: R`At $x = 1$, $y$ is **negative**. So take the minus sign.` },
  ],
  answer: R`$y = -\sqrt{x^2 + 3}$`,
})}

### Absolute values work the same way
From $\ln|y| = x + C$ and $y(0) = -3$: since $y$ is negative near the point, $|y| = -y$. The solution is $y = -3e^x$.

### Where is the solution valid?
A solution lives on **one interval** that contains the given point. It can't jump over a gap.

${steps({
  title: 'Solve dy/dx = 2xy² with y(0) = 1/3, and give the domain',
  steps: [
    { title: 'Separate and integrate', body: R`$-\frac{1}{y} = x^2 + C$` },
    { title: 'Use the point', body: R`$-3 = 0 + C$, so $C = -3$.` },
    { title: 'Solve for y', body: R`$y = \frac{1}{3 - x^2}$` },
    { title: 'Find the gaps', body: R`The bottom is 0 at $x = \pm\sqrt{3}$.` },
    { title: 'Keep the part with x = 0', body: R`$-\sqrt{3} < x < \sqrt{3}$` },
  ],
  answer: R`$y = \frac{1}{3 - x^2}$ for $-\sqrt{3} < x < \sqrt{3}$`,
})}

### If you can't find the antiderivative
For $\frac{dy}{dx} = f(x)$ with $y(a) = y_0$, write the solution with an integral:

$$y = y_0 + \int_a^x f(t)\,dt$$

So $\frac{dy}{dx} = e^{-x^2}$ with $y(1) = 4$ has the solution $y = 4 + \int_1^x e^{-t^2}\,dt$. That is a complete answer.`,
    blocks: [
      order('Solve a separable equation with a starting point', 'put the steps in the order that earns the most points', 'Separate the variables', 'Integrate both sides', 'Write + C', 'Put in the starting point to find C', 'Solve for y', 'Choose the sign that fits the point'),
    ],
    precheck: ask('When should you use the initial condition?',
      ['Right after you integrate and write + C', 'C is easy to find then, and you know the sign before you solve for y.'],
      ['Before you separate the variables', 'The point would turn the variables into numbers too early.'],
      ['Only to check the final answer', 'You need it to find C.'],
      ['Never, if the equation is separable', 'Without it, you have only the general solution.']),
    checkpoints: [
      ask('dy/dx = 3x²y and y(0) = 5. What is y?',
        ['y = 5e^(x³)', 'ln|y| = x³ + C, and at x = 0 the constant factor is 5.'],
        ['y = e^(x³) + 5', 'The constant multiplies, because it was in the exponent. At x = 0 this gives 6.'],
        ['y = e^(5x³)', 'At x = 0 this gives 1, not 5.'],
        ['y = 5x³', 'At x = 0 this gives 0.']),
      ask('dy/dx = −x/y and y(3) = 4. What is y?',
        ['y = √(25 − x²)', 'y² = −x² + C, C = 25, and y is positive at the point.'],
        ['y = −√(25 − x²)', 'At x = 3 this gives −4.'],
        ['y = 5 − x', 'The square root of 25 − x² isn’t 5 − x.'],
        ['y = √(x² + 7)', 'This solves dy/dx = x/y. The minus sign is lost.']),
    ],
    revisit: 'Separate, integrate, write + C, use the point, solve for y, choose the sign. Find C early. The solution is valid only on the interval that contains the starting point. If there is no antiderivative, write the starting value plus an integral.',
  },
  {
    id: '7.8',
    ced: 'FUN-7.F, FUN-7.G',
    title: 'Exponential Growth and Decay',
    minutes: 9,
    summary: 'If the rate is proportional to the amount, the amount is exponential. For dy/dt = ky, the solution is the starting value times e to the kt. You may use this without showing the steps.',
    body: R`### The model
"The rate of change is proportional to the amount" means:

$$\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0e^{kt}$$

$y_0$ is the amount at $t = 0$. If $k > 0$, it grows. If $k < 0$, it decays. When you recognize this form, you can **write the solution at once**.

${graph({
  title: 'Exponential growth and decay',
  x: [0, 10], y: [0, 10], xLabel: 't', yLabel: 'y',
  curves: [{ expr: 'a*exp(k*x)', label: 'y' }],
  params: { a: { min: 1, max: 8, value: 4, step: 0.5, label: 'start' }, k: { min: -1, max: 1, value: -0.3, step: 0.1, label: 'k' } },
})}

### Find k from data

${steps({
  title: '500 bacteria become 800 in 3 hours. How many after 10 hours?',
  steps: [
    { title: 'Write the model', body: R`$y = 500e^{kt}$` },
    { title: 'Use the second fact', body: R`$800 = 500e^{3k}$, so $e^{3k} = 1.6$.` },
    { title: 'Solve for k', body: R`$k = \frac{\ln 1.6}{3} \approx 0.157$` },
    { title: 'Put in t = 10', body: R`$y = 500e^{10(\ln 1.6)/3} \approx 2395$` },
  ],
  answer: 'About 2,395 bacteria',
})}

Keep the exact $k$ in your calculator. If you round to 0.157, the last digits are wrong.

**Doubling time** is $\frac{\ln 2}{k}$. For decay, the **half-life** is $\frac{\ln 2}{-k}$, a positive number.

### A shifted version
For cooling, the difference from the room is what decays.

${steps({
  title: 'dT/dt = k(T − 20), T(0) = 80 and T(10) = 60. Find T(20).',
  steps: [
    { title: 'Separate and integrate', body: R`$\ln|T - 20| = kt + C$` },
    { title: 'Use T(0) = 80', body: R`$T - 20 = 60e^{kt}$` },
    { title: 'Use T(10) = 60', body: R`$40 = 60e^{10k}$, so $e^{10k} = \frac{2}{3}$.` },
    { title: 'Put in t = 20', body: R`$T = 20 + 60\left(\frac{2}{3}\right)^2 \approx 46.7$` },
  ],
  answer: 'About 46.7 degrees',
})}

### Motion works too
If the slowing down is proportional to the speed, $\frac{dv}{dt} = -2v$. With $v(0) = 12$, the velocity is $v = 12e^{-2t}$. The units of $\frac{dv}{dt}$ are those of acceleration.`,
    blocks: [
      cards(
        ['dy/dt = ky', 'y = y₀ times e to the kt'],
        ['k > 0', 'Growth'],
        ['k < 0', 'Decay'],
        ['Doubling time', 'ln 2 divided by k'],
        ['dT/dt = k(T − 20)', 'T − 20 decays to 0, so T approaches 20'],
      ),
    ],
    precheck: ask('dy/dt = −0.2y and y(0) = 50. What is y?',
      ['y = 50e^(−0.2t)', 'This is the exponential model with k = −0.2.'],
      ['y = 50 − 0.2t', 'A straight line has a constant rate. Here the rate depends on y.'],
      ['y = e^(−0.2t) + 49', 'The starting value multiplies.'],
      ['y = −0.2e^(50t)', 'The two numbers are switched.']),
    checkpoints: [
      ask('A quantity grows with dy/dt = ky and doubles every 6 years. What is k?',
        ['(ln 2)/6', '2 = e^(6k), so 6k = ln 2.'],
        ['6/(ln 2)', 'This is upside down.'],
        ['2/6', 'You need the logarithm of 2.'],
        ['ln 12', 'Divide by 6. Don’t multiply inside the logarithm.']),
      ask('The mass of a sample follows dm/dt = −0.1m, with m in grams and t in days. What does dm/dt = −3 mean?',
        ['At that moment, the sample loses 3 grams per day', 'It happens when m = 30 grams.'],
        ['The sample has lost 3 grams in total', 'dm/dt is a rate, not an amount.'],
        ['3 grams are left', 'The equation gives m = 30 at this rate.'],
        ['The sample loses 3 percent per day', 'The unit is grams per day.']),
    ],
    revisit: 'Rate proportional to the amount means exponential. Write the starting value times e to the kt. Use a second fact to find k, and keep it exact. Doubling time is the logarithm of 2 divided by k. For cooling, the difference from the room is what decays.',
  },
];

// BC only: Euler's method (after 7.4) and logistic models (at the end).
const euler = {
  id: '7.5',
  ced: 'FUN-7.C.4',
  title: 'Euler’s Method',
  minutes: 9,
  summary: 'Euler’s method walks along the slope field in short straight steps. At each point, find the slope, multiply it by the step size, and add the result to y. Then do it again from the new point.',
  body: R`### One step
From the point $(x, y)$ with step size $\Delta x$:

$$y_\text{new} = y + \frac{dy}{dx}\cdot\Delta x$$

It is a tangent line estimate, used again and again. Each time, you work out a **new slope** at the new point.

### Use a table

**Example:** $\frac{dy}{dx} = x + y$, $y(0) = 1$. Estimate $y(1)$ with two steps.

The step size is $\Delta x = \frac{1 - 0}{2} = 0.5$.

| $(x, y)$ | Slope | New $y$ |
|---|---|---|
| (0, 1) | $0 + 1 = 1$ | $1 + 1(0.5) = 1.5$ |
| (0.5, 1.5) | $0.5 + 1.5 = 2$ | $1.5 + 2(0.5) = 2.5$ |

So $y(1) \approx 2.5$.

### Too big or too small?
Use concavity, as in 7.4.

- **Concave up**: the steps stay below the curve. **Underestimate**.
- **Concave down**: **overestimate**.

Here, $\frac{d^2y}{dx^2} = 1 + x + y$, which is positive on the way. So 2.5 is an underestimate. The exact value is $2e - 2 \approx 3.44$.

Smaller steps get closer to the curve. In the simulation, compare 0.5 with 0.1.

### Backward steps
If you go from $x = 2$ to $x = 1$, the step size is **negative**: $\Delta x = -0.5$ for two steps.

### Mistakes to avoid
- Using the **first** slope for every step
- Putting the **new** $x$ but the **old** $y$ into the slope
- Rounding in the middle`,
  blocks: [sim('slope-field-lab', { preset: 'diff' })],
  precheck: ask('Euler’s method with dy/dx = 2x and step size 0.1 starts at (1, 3). What is the next y?',
    ['3.2', 'The slope is 2, and 3 + 2(0.1) = 3.2.'],
    ['5', 'This forgets to multiply the slope by 0.1.'],
    ['3.1', 'This adds the step size without the slope.'],
    ['3.22', 'This uses the slope at the new point, x = 1.1.']),
  checkpoints: [
    ask('dy/dx = 2x − y and y(0) = 3. What is the Euler estimate for y(1) with two equal steps?',
      ['1.25', 'Slope −3 gives 1.5. At (0.5, 1.5) the slope is −0.5, which gives 1.25.'],
      ['0', 'This uses the first slope, −3, for both steps.'],
      ['1.5', 'This is the value after one step.'],
      ['2.25', 'At (0.5, 1.5) the slope is 1 − 1.5 = −0.5. The second step is −0.25, and it starts at 1.5.']),
    ask('A solution is concave down on the whole interval. What is true of the Euler estimate?',
      ['It is too big', 'Each straight step lies above a curve that bends down.'],
      ['It is too small', 'This is true for a curve that is concave up.'],
      ['It is exact', 'Only a straight-line solution gives an exact result.'],
      ['It depends on whether the solution rises or falls', 'Concavity decides, not the direction.']),
  ],
  revisit: 'New y equals old y plus slope times step size. Find a new slope at every point. A small table keeps the numbers in order. Concave up means an underestimate, and concave down means an overestimate. Going backward, the step size is negative.',
};

const logistic = {
  id: '7.9',
  ced: 'FUN-7.H',
  title: 'Logistic Growth',
  minutes: 9,
  summary: 'A logistic model grows fast and then levels off at the carrying capacity. You can read the limit and the point of fastest growth straight from the equation. You don’t have to solve it.',
  body: R`### The equation
"The rate is **jointly proportional** to the amount and to the difference between the amount and the carrying capacity":

$$\frac{dy}{dt} = ky(a - y)$$

$a$ is the **carrying capacity**. The same equation is often written with a fraction:

$$\frac{dP}{dt} = kP\left(1 - \frac{P}{M}\right)$$

Here $M$ is the carrying capacity.

### Read it without solving

| Question | Answer |
|---|---|
| What is the limit as $t \to \infty$? | The carrying capacity, if you start above 0 |
| When does it grow fastest? | When $y$ is **half** the carrying capacity |
| What if you start **above** the capacity? | $y$ falls toward it |

### Get it into the right form
Set the right side equal to 0. The number that isn't 0 is the carrying capacity.

${steps({
  title: 'dP/dt = 6P − 0.02P². Find the limit and the fastest growth.',
  steps: [
    { title: 'Factor', body: R`$0.02P(300 - P)$` },
    { title: 'Carrying capacity', body: R`$P = 300$, so $\lim_{t\to\infty} P = 300$.` },
    { title: 'Fastest growth at half', body: R`$P = 150$` },
    { title: 'Rate at that moment', body: R`$6(150) - 0.02(150)^2 = 450$` },
  ],
  answer: 'The limit is 300. Growth is fastest at P = 150, at 450 per unit of time.',
})}

### Why half?
$y(a - y)$ is a parabola in $y$ that opens down, with zeros at $0$ and $a$. Its top is halfway between them. On the graph of $y$ against $t$, this is the **inflection point**.

### A trap
If the population **starts above half** of the capacity, it never passes through the half. Then growth is fastest at the start, $t = 0$.

${graph({
  title: 'Logistic growth with carrying capacity 8',
  x: [0, 10], y: [0, 12], xLabel: 't', yLabel: 'P',
  curves: [{ expr: '8/(1+(8/s-1)*exp(-k*x))', label: 'P' }, { expr: '8', label: 'carrying capacity' }, { expr: '4', label: 'half of it' }],
  params: { s: { min: 0.5, max: 12, value: 0.5, step: 0.5, label: 'start' }, k: { min: 0.2, max: 2, value: 1, step: 0.1, label: 'k' } },
})}`,
  blocks: [
    sim('slope-field-lab', { preset: 'logistic' }),
    sort('Read each logistic equation: what is the carrying capacity?', ['20', '50', '100'],
      ['dP/dt = 0.3P(1 − P/50)', '50', 'It is the number under P.'],
      ['dP/dt = 0.01P(100 − P)', '100', 'It is the number that P is subtracted from.'],
      ['dP/dt = 2P − 0.1P²', '20', 'Factor: 0.1P(20 − P).'],
      ['dP/dt = 5P − 0.05P²', '100', 'Factor: 0.05P(100 − P).'],
      ['dP/dt = P(10 − 0.2P)', '50', '10 − 0.2P is 0 when P = 50.']),
  ],
  precheck: ask('dP/dt = 0.2P(1 − P/500) and P(0) = 40. What is the limit of P as t goes to infinity?',
    ['500', 'P rises toward the carrying capacity.'],
    ['250', 'This is where growth is fastest.'],
    ['0', 'P would approach 0 only if the growth rate were negative.'],
    ['It has no limit', 'Exponential growth has no limit, but logistic growth levels off.']),
  checkpoints: [
    ask('dP/dt = 0.03P(40 − P) and P(0) = 10. What is P when it grows fastest?',
      ['20', 'It is half of 40, and P passes through 20 on its way up.'],
      ['40', 'There the rate is 0.'],
      ['10', 'The rate is still increasing at P = 10.'],
      ['0.6', 'P is a population. The highest rate is 0.03 · 20 · 20 = 12.']),
    ask('dP/dt = 0.1P(1 − P/600) and P(0) = 900. What happens?',
      ['P falls toward 600', 'Above the capacity, 1 − P/600 is negative.'],
      ['P rises toward infinity', 'The rate at the start is negative.'],
      ['P falls to 0', 'It levels off at 600, because the rate is 0 there.'],
      ['P falls to 300 and stays there', 'At 300 the rate is positive and at its highest.']),
  ],
  revisit: 'Logistic growth has a rate that is proportional to the amount and to the room that is left. Factor the right side. The number that makes it zero is the carrying capacity and the limit. Growth is fastest at half of it, unless you start above half. You don’t need to solve the equation.',
};

const pack = {
  slug: 'ap-calculus-ab/unit-7',
  subject: 'AP Calculus AB',
  unit: 'Unit 7: Differential Equations',
  examWeight: '5–10% of the AB exam',
  intro:
    'A differential equation tells you how fast something changes, and you look for the function. You will write equations from words, ' +
    'read slope fields, separate variables, and use exponential models. One free-response question is often about this unit.',
  sections,
};

export const bc = {
  slug: 'ap-calculus-bc/unit-7',
  subject: 'AP Calculus BC',
  examWeight: '5–10% of the BC exam',
  sections: [...sections.slice(0, 4), euler, ...sections.slice(4), logistic],
};

export default pack;
