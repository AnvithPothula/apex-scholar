/**
 * AP Calculus BC Unit 9: Parametric Equations, Polar Coordinates, and
 * Vector-Valued Functions — study pack. BC only: nothing here is on the AB exam.
 *
 * Written against the AP Calculus AB and BC CED (topics 9.1–9.9, CHA-3.G–3.H,
 * CHA-6.B, FUN-8.A–8.B, FUN-3.G, CHA-5.D). The CED has no exclusion statement
 * for this unit; it asks for area with polar curves but not polar arc length,
 * so that isn't taught. Simulations: motion along a parametric curve, and the
 * polar tracer with the swept area shaded. Written from the CED; no textbook
 * text was adapted. Every worked value was recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });

const pack = {
  slug: 'ap-calculus-bc/unit-9',
  subject: 'AP Calculus BC',
  unit: 'Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions',
  examWeight: '10–15% of the BC exam',
  intro:
    'Until now every curve was y = f(x). Here a curve can be a path traced over time, a vector that moves, or a distance that ' +
    'depends on an angle. The derivative and integral rules are the ones you already know. The new skill is choosing what to ' +
    'divide, and what to integrate, in each setting.',
  sections: [
    {
      id: '9.1',
      ced: 'CHA-3.G.1–3.G.2',
      title: 'Defining and Differentiating Parametric Equations',
      minutes: 8,
      summary: R`A parametric curve gives $x$ and $y$ separately as functions of $t$. Its slope is $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, as long as $dx/dt \neq 0$. The tangent is horizontal where $dy/dt = 0$ and vertical where $dx/dt = 0$, provided the other one isn't also 0.`,
      body: R`### A curve as a path
In a **parametric** curve, $x$ and $y$ each depend on a third variable, usually time $t$:

$$x = f(t), \quad y = g(t).$$

Each $t$ gives one point. As $t$ increases, the point traces the curve in a definite direction, and the curve is allowed to cross itself or double back.

### Slope
By the chain rule, $\dfrac{dy}{dt} = \dfrac{dy}{dx} \cdot \dfrac{dx}{dt}$. Divide:

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \quad \frac{dx}{dt} \neq 0.$$

The answer is a function of $t$, not $x$. To write a tangent line you still need the point, so plug the same $t$ into $x$ and $y$.

### Horizontal and vertical tangents
- **Horizontal:** $\dfrac{dy}{dt} = 0$ and $\dfrac{dx}{dt} \neq 0$.
- **Vertical:** $\dfrac{dx}{dt} = 0$ and $\dfrac{dy}{dt} \neq 0$.
- **Both 0:** the formula gives $0/0$ and tells you nothing by itself.

${steps({
  title: 'For x = t² + 1, y = t³ − 3t, find the tangent line at t = 2.',
  steps: [
    { title: 'Differentiate each part', body: R`$\dfrac{dx}{dt} = 2t$ and $\dfrac{dy}{dt} = 3t^2 - 3$` },
    { title: 'Divide', body: R`$\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{2t}$` },
    { title: 'Slope at t = 2', body: R`$\dfrac{3(4) - 3}{4} = \dfrac{9}{4}$` },
    { title: 'Point at t = 2', body: R`$x = 5$ and $y = 8 - 6 = 2$` },
  ],
  answer: R`$y - 2 = \dfrac{9}{4}(x - 5)$`,
})}

The same curve has horizontal tangents at $t = \pm 1$, the points $(2, -2)$ and $(2, 2)$, and a vertical tangent at $t = 0$, the point $(1, 0)$. Check all of them in the simulation, then try the cycloid at $t = 2\pi$, where both derivatives are 0.`,
      blocks: [{ type: 'sim', sim: 'parametric-lab', props: { preset: 'loop' } }],
      precheck: q(
        R`A curve is given by $x = e^{2t}$ and $y = \sin t$. What is $\dfrac{dy}{dx}$ at $t = 0$?`,
        [R`$\dfrac{1}{2}$`, R`$2$`, R`$1$`, R`$0$`],
        [
          R`Correct. $\dfrac{dy}{dx} = \dfrac{\cos t}{2e^{2t}}$, which is $\dfrac{1}{2}$ at $t = 0$.`,
          R`Incorrect. This is $\dfrac{dx/dt}{dy/dt}$, the ratio upside down.`,
          R`Incorrect. This is $\dfrac{dy}{dt}$ alone. You still have to divide by $\dfrac{dx}{dt} = 2$.`,
          R`Incorrect. This is the value of $y$ at $t = 0$, not the slope.`,
        ],
      ),
      checkpoints: [
        q(
          R`For $x = t^3 - 12t$ and $y = t^2 - 2t$, at which values of $t$ does the curve have a vertical tangent?`,
          [R`$t = -2$ and $t = 2$`, R`$t = 1$ only`, R`$t = 0$ and $t = 2$`, R`$t = 2$ only`],
          [
            R`Correct. $\dfrac{dx}{dt} = 3t^2 - 12 = 0$ at $t = \pm 2$, and $\dfrac{dy}{dt} = 2t - 2$ is not 0 at either one.`,
            R`Incorrect. $t = 1$ makes $\dfrac{dy}{dt} = 0$, which gives a horizontal tangent.`,
            R`Incorrect. These are the zeros of $y$ itself. Vertical tangents come from $\dfrac{dx}{dt} = 0$.`,
            R`Incorrect. $3t^2 = 12$ has two solutions, and the parameter is allowed to be negative.`,
          ],
        ),
        q(
          R`A curve is given by $x = t^2 + 3$ and $y = t^3 + t$. Which is an equation of the tangent line at $t = 1$?`,
          [R`$y - 2 = 2(x - 4)$`, R`$y - 2 = 4(x - 4)$`, R`$y - 2 = \dfrac{1}{2}(x - 4)$`, R`$y - 4 = 2(x - 2)$`],
          [
            R`Correct. The point is $(4, 2)$ and the slope is $\dfrac{3t^2 + 1}{2t} = \dfrac{4}{2} = 2$.`,
            R`Incorrect. $4$ is $\dfrac{dy}{dt}$. Divide it by $\dfrac{dx}{dt} = 2$.`,
            R`Incorrect. This slope is $\dfrac{dx/dt}{dy/dt}$, the ratio upside down.`,
            R`Incorrect. This uses 4 as the $y$-value and 2 as the $x$-value. The point is $(4, 2)$.`,
          ],
        ),
      ],
      revisit: R`Slope: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, with $dy/dt$ on top. Horizontal tangent: $dy/dt = 0$, $dx/dt \ne 0$. Vertical: $dx/dt = 0$, $dy/dt \ne 0$. For a tangent line, find the point from the same $t$.`,
    },
    {
      id: '9.2',
      ced: 'CHA-3.G.3',
      title: 'Second Derivatives of Parametric Equations',
      minutes: 7,
      summary: R`To get $\frac{d^2y}{dx^2}$, differentiate $\frac{dy}{dx}$ with respect to $t$, then divide by $\frac{dx}{dt}$ again. It is not $\frac{d^2y/dt^2}{d^2x/dt^2}$. Its sign still tells you concavity.`,
      body: R`### Divide by dx/dt a second time
$\dfrac{dy}{dx}$ is a function of $t$. To find how fast it changes **with respect to $x$**, use the same rule as before:

$$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$$

Two mistakes account for most lost points here:
- stopping after $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ and forgetting to divide by $\dfrac{dx}{dt}$;
- writing $\dfrac{y''(t)}{x''(t)}$, which isn't the second derivative of anything useful.

${steps({
  title: 'Find d²y/dx² for x = t² + 1, y = t³ − 3t, and use it at t = 1.',
  steps: [
    { title: 'First derivative, simplified', body: R`$\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{2t} = \dfrac{3}{2}\left(t - \dfrac{1}{t}\right)$` },
    { title: 'Differentiate in t', body: R`$\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right) = \dfrac{3}{2}\left(1 + \dfrac{1}{t^2}\right)$` },
    { title: 'Divide by dx/dt = 2t', body: R`$\dfrac{d^2y}{dx^2} = \dfrac{3(t^2 + 1)}{4t^3}$` },
    { title: 'Evaluate at t = 1', body: R`$\dfrac{3(2)}{4} = \dfrac{3}{2} > 0$, so the curve is concave up there` },
  ],
  answer: R`At $t = 1$ the slope is 0 and the curve is concave up, so $(2, -2)$ is a local minimum of $y$ along the curve.`,
})}

Simplify $\dfrac{dy}{dx}$ before differentiating it. Splitting the fraction, as in step 1, often avoids the quotient rule.

**Concavity:** the sign of $\dfrac{d^2y}{dx^2}$ depends on $t^3$ here, so this curve is concave up for $t > 0$ and concave down for $t < 0$.`,
      blocks: [],
      precheck: q(
        R`If $x = t^2$ and $y = t^3$, what is $\dfrac{d^2y}{dx^2}$ at $t = 1$?`,
        [R`$\dfrac{3}{4}$`, R`$\dfrac{3}{2}$`, R`$3$`, R`$6$`],
        [
          R`Correct. $\dfrac{dy}{dx} = \dfrac{3t}{2}$, its $t$-derivative is $\dfrac{3}{2}$, and dividing by $2t$ gives $\dfrac{3}{4t} = \dfrac{3}{4}$.`,
          R`Incorrect. This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$. Divide by $\dfrac{dx}{dt} = 2$ once more.`,
          R`Incorrect. This is $\dfrac{y''(t)}{x''(t)} = \dfrac{6}{2}$, which isn't how the second derivative works.`,
          R`Incorrect. This is $y''(t)$, the second derivative with respect to $t$, not $x$.`,
        ],
      ),
      checkpoints: [
        q(
          R`For $x = \ln t$ and $y = t^2$ with $t > 0$, what is $\dfrac{d^2y}{dx^2}$ in terms of $t$?`,
          [R`$4t^2$`, R`$4t$`, R`$-2t^2$`, R`$2t^2$`],
          [
            R`Correct. $\dfrac{dy}{dx} = \dfrac{2t}{1/t} = 2t^2$, its $t$-derivative is $4t$, and $4t \div \dfrac{1}{t} = 4t^2$.`,
            R`Incorrect. This is $\dfrac{d}{dt}(2t^2)$ without the last division by $\dfrac{dx}{dt} = \dfrac{1}{t}$.`,
            R`Incorrect. This is $\dfrac{y''(t)}{x''(t)} = \dfrac{2}{-1/t^2}$. Differentiate $\dfrac{dy}{dx}$ instead.`,
            R`Incorrect. This is the first derivative $\dfrac{dy}{dx}$.`,
          ],
        ),
        q(
          R`At $t = 3$, a parametric curve has $\dfrac{dx}{dt} = -2$ and $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right) = 5$. What can you conclude about the curve at that point?`,
          ['It is concave down', 'It is concave up', 'It has a horizontal tangent', 'It has a point of inflection'],
          [
            R`Correct. $\dfrac{d^2y}{dx^2} = \dfrac{5}{-2} < 0$, so the curve is concave down.`,
            R`Incorrect. The 5 is a rate with respect to $t$. Dividing by $\dfrac{dx}{dt} = -2$ makes the second derivative negative.`,
            R`Incorrect. Nothing here says $\dfrac{dy}{dt} = 0$; only the rate of change of the slope is given.`,
            R`Incorrect. An inflection point needs the concavity to change, and here the second derivative is $-\dfrac{5}{2}$, not 0.`,
          ],
        ),
      ],
      revisit: R`$\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$. Never $\frac{y''(t)}{x''(t)}$. Positive means concave up, and the sign of $\frac{dx}{dt}$ matters.`,
    },
    {
      id: '9.3',
      ced: 'CHA-6.B.1',
      title: 'Arc Length of Parametric Curves',
      minutes: 6,
      summary: R`The length of a parametric curve from $t = a$ to $t = b$ is $\int_a^b \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$. The integral measures the path traveled, so if the curve is traced twice it counts twice.`,
      body: R`### Adding up tiny hypotenuses
In a small time $dt$ the point moves $dx$ across and $dy$ up, so it covers about $\sqrt{(dx)^2 + (dy)^2}$. Factor out $dt$ and add:

$$L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$

- The limits are **values of $t$**, not of $x$.
- Square each derivative, add, then take the root. $\sqrt{A^2 + B^2}$ is not $A + B$.
- On the calculator section, set up the integral and let the calculator do it. Without a calculator, the expression under the root is usually a perfect square.

${steps({
  title: 'Find the length of x = t², y = t³/3 − t from t = 0 to t = 3.',
  steps: [
    { title: 'Derivatives', body: R`$\dfrac{dx}{dt} = 2t$ and $\dfrac{dy}{dt} = t^2 - 1$` },
    { title: 'Square and add', body: R`$4t^2 + t^4 - 2t^2 + 1 = t^4 + 2t^2 + 1 = (t^2 + 1)^2$` },
    { title: 'Take the root', body: R`$\sqrt{(t^2 + 1)^2} = t^2 + 1$, since it is always positive` },
    { title: 'Integrate', body: R`$\displaystyle\int_0^3 (t^2 + 1)\,dt = \left[\dfrac{t^3}{3} + t\right]_0^3 = 9 + 3$` },
  ],
  answer: R`$L = 12$`,
})}

### Check that the curve is traced once
$x = \cos 2t$, $y = \sin 2t$ for $0 \le t \le 2\pi$ goes around the unit circle **twice**. The integral gives $4\pi$, the distance traveled, while the circle itself has length $2\pi$. If a question asks for the length of the curve, use limits that trace it once.`,
      blocks: [],
      precheck: q(
        R`Which integral gives the length of the curve $x = t^3$, $y = t^2$ for $0 \le t \le 2$?`,
        [
          R`$\displaystyle\int_0^2 \sqrt{9t^4 + 4t^2}\,dt$`,
          R`$\displaystyle\int_0^2 \sqrt{t^6 + t^4}\,dt$`,
          R`$\displaystyle\int_0^2 (3t^2 + 2t)\,dt$`,
          R`$\displaystyle\int_0^8 \sqrt{9t^4 + 4t^2}\,dt$`,
        ],
        [
          R`Correct. Square $\dfrac{dx}{dt} = 3t^2$ and $\dfrac{dy}{dt} = 2t$, add, take the root, and integrate over $t$.`,
          R`Incorrect. This squares $x$ and $y$ themselves. The formula uses their derivatives.`,
          R`Incorrect. This adds the derivatives. $\sqrt{A^2 + B^2}$ is not $A + B$.`,
          R`Incorrect. 8 is the value of $x$ at $t = 2$. The limits must be values of $t$.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the length of the curve $x = 3\cos t$, $y = 3\sin t$ for $0 \le t \le \dfrac{\pi}{2}$?`,
          [R`$\dfrac{3\pi}{2}$`, R`$\dfrac{9\pi}{2}$`, R`$3\pi$`, R`$\dfrac{\pi}{2}$`],
          [
            R`Correct. $\sqrt{9\sin^2 t + 9\cos^2 t} = 3$, and $3 \cdot \dfrac{\pi}{2} = \dfrac{3\pi}{2}$, a quarter of the circle.`,
            R`Incorrect. This skips the square root and integrates 9 instead of 3.`,
            R`Incorrect. This is half the circle. From $0$ to $\dfrac{\pi}{2}$ covers a quarter.`,
            R`Incorrect. This is the length of the $t$-interval. The speed is 3, not 1.`,
          ],
        ),
        q(
          R`For $x = 2\cos(3t)$, $y = 2\sin(3t)$, the integral $\displaystyle\int_0^{2\pi} \sqrt{(x')^2 + (y')^2}\,dt$ equals $12\pi$, but the circle has circumference $4\pi$. Why?`,
          [
            'The point goes around the circle three times',
            'The formula only works when the curve is a function of x',
            'The square root should have been left out',
            'The limits should have been values of x from −2 to 2',
          ],
          [
            R`Correct. $3t$ runs from $0$ to $6\pi$, three full turns. Using $0 \le t \le \dfrac{2\pi}{3}$ traces the circle once and gives $4\pi$.`,
            R`Incorrect. Parametric arc length works for circles and loops. That is one reason to use it.`,
            R`Incorrect. Without the root you'd integrate 36 rather than the speed, 6.`,
            R`Incorrect. Parametric arc length is integrated over $t$, never over $x$.`,
          ],
        ),
      ],
      revisit: R`$L = \int_a^b \sqrt{(x')^2 + (y')^2}\,dt$: derivatives, squared, added, rooted, with limits in $t$. Look for a perfect square. Check the interval traces the curve only once.`,
    },
    {
      id: '9.4–9.5',
      ced: 'CHA-3.H.1, FUN-8.A.1',
      title: 'Differentiating and Integrating Vector-Valued Functions',
      minutes: 7,
      summary: R`A vector-valued function $\mathbf{r}(t) = \langle x(t), y(t) \rangle$ packs a parametric curve into one object. Differentiate and integrate one component at a time. Integrating gives a separate constant for each component, found from an initial condition.`,
      body: R`### One component at a time
$\mathbf{r}(t) = \langle x(t), y(t) \rangle$ is the vector from the origin to the point $(x(t), y(t))$. Its calculus is done component by component:

$$\mathbf{r}'(t) = \langle x'(t),\ y'(t) \rangle$$

$$\int \mathbf{r}(t)\,dt = \left\langle \int x(t)\,dt,\ \int y(t)\,dt \right\rangle$$

Every derivative rule still applies inside each component: product, quotient and chain.

### Initial value problems
If you know $\mathbf{r}'(t)$ and one value of $\mathbf{r}$, you can find $\mathbf{r}$. Each component has its **own** constant.

${steps({
  title: 'Find r(t) if r′(t) = ⟨6t, 4e²ᵗ⟩ and r(0) = ⟨1, 5⟩.',
  steps: [
    { title: 'Integrate each component', body: R`$\mathbf{r}(t) = \langle 3t^2 + C_1,\ 2e^{2t} + C_2 \rangle$` },
    { title: 'Use x(0) = 1', body: R`$0 + C_1 = 1$, so $C_1 = 1$` },
    { title: 'Use y(0) = 5', body: R`$2e^0 + C_2 = 5$, so $C_2 = 3$` },
  ],
  answer: R`$\mathbf{r}(t) = \langle 3t^2 + 1,\ 2e^{2t} + 3 \rangle$`,
})}

Notice $C_2 = 3$, not 5. The constant equals the starting value only when the antiderivative is 0 there.

### With a definite integral
You can skip the constants:

$$x(b) = x(a) + \int_a^b x'(t)\,dt$$

and the same for $y$. This is the form to use on the calculator section, where the integral may have no antiderivative you can write down.`,
      blocks: [],
      precheck: q(
        R`If $\mathbf{r}(t) = \langle t e^t,\ \cos 3t \rangle$, what is $\mathbf{r}'(0)$?`,
        [R`$\langle 1, 0 \rangle$`, R`$\langle 0, 1 \rangle$`, R`$\langle 1, -3 \rangle$`, R`$\langle 0, 0 \rangle$`],
        [
          R`Correct. $\mathbf{r}'(t) = \langle e^t + te^t,\ -3\sin 3t \rangle$, which is $\langle 1, 0 \rangle$ at $t = 0$.`,
          R`Incorrect. This is $\mathbf{r}(0)$, the position, not the derivative.`,
          R`Incorrect. The second component is $-3\sin(0) = 0$; the factor of $-3$ multiplies a sine that is 0.`,
          R`Incorrect. The first component needs the product rule: $e^t + te^t$ is 1 at $t = 0$.`,
        ],
      ),
      checkpoints: [
        q(
          R`If $\mathbf{r}'(t) = \langle 2t,\ 3t^2 \rangle$ and $\mathbf{r}(1) = \langle 4, -2 \rangle$, what is $\mathbf{r}(2)$?`,
          [R`$\langle 7, 5 \rangle$`, R`$\langle 3, 7 \rangle$`, R`$\langle 8, 6 \rangle$`, R`$\langle 4, 8 \rangle$`],
          [
            R`Correct. $\displaystyle\int_1^2 2t\,dt = 3$ and $\displaystyle\int_1^2 3t^2\,dt = 7$. Add them to $\langle 4, -2 \rangle$.`,
            R`Incorrect. This is the change from $t = 1$ to $t = 2$. Add it to the starting vector.`,
            R`Incorrect. This adds $\langle t^2, t^3 \rangle$ at $t = 2$ without subtracting its value at $t = 1$.`,
            R`Incorrect. This is $\langle t^2, t^3 \rangle$ at $t = 2$ with both constants left as 0.`,
          ],
        ),
        q(
          R`Given $\mathbf{r}'(t) = \langle \cos t,\ 2\sin t \rangle$ and $\mathbf{r}(0) = \langle 3, 1 \rangle$, which is $\mathbf{r}(t)$?`,
          [
            R`$\langle \sin t + 3,\ 3 - 2\cos t \rangle$`,
            R`$\langle \sin t + 3,\ 1 - 2\cos t \rangle$`,
            R`$\langle \sin t + 3,\ 2\cos t - 1 \rangle$`,
            R`$\langle 3 - \sin t,\ 3 - 2\cos t \rangle$`,
          ],
          [
            R`Correct. $y = -2\cos t + C_2$ and $y(0) = 1$ gives $-2 + C_2 = 1$, so $C_2 = 3$.`,
            R`Incorrect. This sets $C_2$ equal to $y(0)$. At $t = 0$ it gives $1 - 2 = -1$, not 1.`,
            R`Incorrect. The antiderivative of $2\sin t$ is $-2\cos t$, not $2\cos t$.`,
            R`Incorrect. The antiderivative of $\cos t$ is $\sin t$, with no negative sign.`,
          ],
        ),
      ],
      revisit: R`Work one component at a time. Each component gets its own constant; solve for it, don't assume it equals the starting value. Or use $x(b) = x(a) + \int_a^b x'(t)\,dt$.`,
    },
    {
      id: '9.6',
      ced: 'FUN-8.B.1–8.B.2',
      title: 'Motion in the Plane',
      minutes: 9,
      summary: R`For a particle at $(x(t), y(t))$: velocity is $\langle x', y' \rangle$, acceleration is $\langle x'', y'' \rangle$, and speed is $\sqrt{(x')^2 + (y')^2}$. Integrating velocity gives displacement. Integrating speed gives total distance traveled.`,
      body: R`### The vocabulary
| Quantity | How to get it | Type |
|---|---|---|
| Velocity | $\langle x'(t), y'(t) \rangle$ | vector |
| Acceleration | $\langle x''(t), y''(t) \rangle$ | vector |
| Speed | $\sqrt{(x')^2 + (y')^2}$ | number |

The particle is **at rest** only when $x'(t)$ and $y'(t)$ are **both** 0 at the same time.

### Displacement and distance
**Displacement** is the net change in position, a vector:

$$\left\langle \int_a^b x'(t)\,dt,\ \int_a^b y'(t)\,dt \right\rangle$$

**Total distance** is the integral of speed, a number:

$$\int_a^b \sqrt{(x')^2 + (y')^2}\,dt$$

It's the arc length formula again. Distance is never less than the length of the displacement.

${steps({
  title: 'A particle has velocity ⟨2t, t² − 1⟩ and is at (0, 2) when t = 0.',
  steps: [
    { title: 'Position at t = 3', body: R`$x = 0 + \displaystyle\int_0^3 2t\,dt = 9$ and $y = 2 + \displaystyle\int_0^3 (t^2 - 1)\,dt = 2 + 6 = 8$` },
    { title: 'Acceleration at t = 3', body: R`$\langle 2, 2t \rangle = \langle 2, 6 \rangle$` },
    { title: 'Speed at t = 3', body: R`Velocity is $\langle 6, 8 \rangle$, so speed is $\sqrt{36 + 64} = 10$` },
    { title: 'Distance for 0 ≤ t ≤ 3', body: R`$\sqrt{4t^2 + (t^2 - 1)^2} = t^2 + 1$, and $\displaystyle\int_0^3 (t^2 + 1)\,dt = 12$` },
  ],
  answer: R`At $t = 3$ it is at $(9, 8)$ with speed 10, having traveled 12 units.`,
})}

The displacement is $\langle 9, 6 \rangle$, with length $\sqrt{117} \approx 10.82$. That's less than 12 because the path curves.

This is the most common Unit 9 free-response question. Usually you're given velocity (often with an ugly formula) and one position, and asked for a position, a speed, an acceleration and a distance. Write the integral before you use the calculator.`,
      blocks: [{ type: 'sim', sim: 'parametric-lab', props: { preset: 'cycloid' } }],
      precheck: q(
        R`A particle has velocity $\langle -3, 4 \rangle$ at $t = 2$. What is its speed at $t = 2$?`,
        ['5', '1', '7', '25'],
        [
          R`Correct. Speed is the length of the velocity vector: $\sqrt{(-3)^2 + 4^2} = 5$.`,
          'Incorrect. This adds the components. Speed needs the square root of the sum of squares.',
          'Incorrect. This adds the absolute values, which is longer than the straight-line length.',
          'Incorrect. This is the speed squared. Take the square root.',
        ],
      ),
      checkpoints: [
        q(
          R`A particle moves with $x'(t) = t^2 - 4$ and $y'(t) = t^2 - 3t + 2$ for $t \ge 0$. When is it at rest?`,
          [R`$t = 2$ only`, R`$t = 1$ and $t = 2$`, R`$t = 1$ only`, 'Never'],
          [
            R`Correct. $x' = 0$ at $t = 2$ and $y' = 0$ at $t = 1$ and $t = 2$. Both are 0 only at $t = 2$.`,
            R`Incorrect. At $t = 1$, $y' = 0$ but $x' = -3$, so the particle is moving left.`,
            R`Incorrect. At $t = 1$ the particle still has horizontal velocity $-3$.`,
            R`Incorrect. At $t = 2$ both components are 0, so it is at rest there.`,
          ],
        ),
        q(
          R`A particle's velocity is $\langle v_1(t), v_2(t) \rangle$. Which expression gives the total distance it travels from $t = 0$ to $t = 5$?`,
          [
            R`$\displaystyle\int_0^5 \sqrt{v_1(t)^2 + v_2(t)^2}\,dt$`,
            R`$\sqrt{\left(\displaystyle\int_0^5 v_1(t)\,dt\right)^2 + \left(\displaystyle\int_0^5 v_2(t)\,dt\right)^2}$`,
            R`$\displaystyle\int_0^5 \left(v_1(t) + v_2(t)\right)dt$`,
            R`$\sqrt{v_1(5)^2 + v_2(5)^2}$`,
          ],
          [
            'Correct. Total distance is the integral of speed.',
            'Incorrect. This is the length of the displacement: the straight line from start to finish.',
            'Incorrect. Adding the components of a vector doesn\'t give its length, so this isn\'t the speed.',
            R`Incorrect. This is the speed at the single moment $t = 5$.`,
          ],
        ),
      ],
      revisit: R`Speed $= \sqrt{(x')^2 + (y')^2}$. Integrate velocity for displacement, speed for distance. New position = old position + integral of velocity. At rest means both components are 0 at once.`,
    },
    {
      id: '9.7',
      ced: 'FUN-3.G.1–3.G.2',
      title: 'Polar Coordinates and Differentiating in Polar Form',
      minutes: 9,
      summary: R`A polar curve $r = f(\theta)$ is a parametric curve in disguise: $x = r\cos\theta$, $y = r\sin\theta$, with $\theta$ as the parameter. So $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$. The derivative $\frac{dr}{d\theta}$ is not the slope; it says how $r$ changes as the angle grows.`,
      body: R`### From polar to x and y
The point $(r, \theta)$ is $r$ units from the origin in the direction $\theta$:

$$x = r\cos\theta, \quad y = r\sin\theta.$$

Also $r^2 = x^2 + y^2$. If $r$ is negative, the point is on the opposite side of the origin.

### Slope
Replace $r$ with $f(\theta)$ and both $x$ and $y$ depend only on $\theta$. Use the parametric rule, and the product rule on each part:

$$\frac{dy}{dx} = \frac{\frac{dr}{d\theta}\sin\theta + r\cos\theta}{\frac{dr}{d\theta}\cos\theta - r\sin\theta}$$

You don't need to memorize this. Write $x$ and $y$ in terms of $\theta$ and differentiate.

${steps({
  title: 'Find the slope of r = 4 sin θ at θ = π/6.',
  steps: [
    { title: 'Write x and y', body: R`$x = 4\sin\theta\cos\theta = 2\sin 2\theta$ and $y = 4\sin^2\theta$` },
    { title: 'Differentiate', body: R`$\dfrac{dx}{d\theta} = 4\cos 2\theta$ and $\dfrac{dy}{d\theta} = 8\sin\theta\cos\theta = 4\sin 2\theta$` },
    { title: 'Evaluate at π/6', body: R`$\dfrac{dx}{d\theta} = 4 \cdot \dfrac{1}{2} = 2$ and $\dfrac{dy}{d\theta} = 4 \cdot \dfrac{\sqrt3}{2} = 2\sqrt3$` },
  ],
  answer: R`$\dfrac{dy}{dx} = \dfrac{2\sqrt3}{2} = \sqrt3$`,
})}

### What each derivative means
Exam questions ask you to interpret these:

- $\dfrac{dr}{d\theta}$: if $r > 0$ and $\dfrac{dr}{d\theta} < 0$, the curve is getting **closer to the origin**. If $r$ and $\dfrac{dr}{d\theta}$ have the same sign, it is getting farther away.
- $\dfrac{dy}{d\theta} > 0$: the point is moving **up** as $\theta$ increases.
- $\dfrac{dx}{d\theta} < 0$: the point is moving **left**.

For the point farthest from the origin on an interval, find where $\dfrac{dr}{d\theta} = 0$ and compare with the endpoints, exactly like any extreme value problem.`,
      blocks: [{ type: 'sim', sim: 'polar-lab', props: { preset: 'loop' } }],
      precheck: q(
        R`For the polar curve $r = 1 + 2\cos\theta$, what is happening at $\theta = \dfrac{\pi}{3}$ as $\theta$ increases?`,
        [
          'The curve is getting closer to the origin',
          'The curve is getting farther from the origin',
          'The curve is passing through the origin',
          'The distance from the origin is at a maximum',
        ],
        [
          R`Correct. $r = 2 > 0$ and $\dfrac{dr}{d\theta} = -2\sin\dfrac{\pi}{3} = -\sqrt3 < 0$, so $r$ is shrinking toward 0.`,
          R`Incorrect. That needs $r$ and $\dfrac{dr}{d\theta}$ to have the same sign. Here $r$ is positive and its derivative is negative.`,
          R`Incorrect. $r = 1 + 2 \cdot \dfrac{1}{2} = 2$, not 0.`,
          R`Incorrect. The maximum, $r = 3$, is at $\theta = 0$, where $\dfrac{dr}{d\theta} = 0$.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the slope of the tangent line to $r = 2 + 2\cos\theta$ at $\theta = \dfrac{\pi}{2}$?`,
          [R`$1$`, R`$-2$`, R`$-1$`, R`$0$`],
          [
            R`Correct. There $r = 2$ and $\dfrac{dr}{d\theta} = -2$, so $\dfrac{dy}{d\theta} = -2$, $\dfrac{dx}{d\theta} = -2$, and the slope is 1.`,
            R`Incorrect. This is $\dfrac{dr}{d\theta}$, which is how fast $r$ changes, not the slope of the curve.`,
            R`Incorrect. Check the signs: $\dfrac{dx}{d\theta} = \dfrac{dr}{d\theta}\cos\theta - r\sin\theta = -2$, the same as $\dfrac{dy}{d\theta}$.`,
            R`Incorrect. A slope of 0 needs $\dfrac{dy}{d\theta} = 0$, and here it is $-2$.`,
          ],
        ),
        q(
          R`The circle $r = 2\cos\theta$ has a horizontal tangent at which value of $\theta$?`,
          [R`$\dfrac{\pi}{4}$`, R`$0$`, R`$\dfrac{\pi}{2}$`, R`$\dfrac{\pi}{3}$`],
          [
            R`Correct. $y = 2\cos\theta\sin\theta = \sin 2\theta$, so $\dfrac{dy}{d\theta} = 2\cos 2\theta = 0$ at $\dfrac{\pi}{4}$, where $\dfrac{dx}{d\theta} = -2 \neq 0$.`,
            R`Incorrect. At $\theta = 0$, $\dfrac{dr}{d\theta} = 0$, but the tangent there is vertical: $\dfrac{dx}{d\theta} = 0$ and $\dfrac{dy}{d\theta} = 2$.`,
            R`Incorrect. At $\dfrac{\pi}{2}$ the curve reaches the origin, with $\dfrac{dx}{d\theta} = 0$, so the tangent is vertical.`,
            R`Incorrect. $\dfrac{dy}{d\theta} = 2\cos\dfrac{2\pi}{3} = -1$, not 0.`,
          ],
        ),
      ],
      revisit: R`$x = r\cos\theta$, $y = r\sin\theta$, then $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$. $\frac{dr}{d\theta}$ is not the slope: opposite signs of $r$ and $\frac{dr}{d\theta}$ mean moving toward the origin, same signs mean away.`,
    },
    {
      id: '9.8',
      ced: 'CHA-5.D.1',
      title: 'Area Bounded by a Single Polar Curve',
      minutes: 9,
      summary: R`The area swept by a polar curve from $\theta = \alpha$ to $\theta = \beta$ is $\frac{1}{2}\int_\alpha^\beta r^2\,d\theta$. The hard part is the limits: find where $r = 0$, and use an interval that traces the region exactly once.`,
      body: R`### Sectors, not rectangles
A thin slice of a polar region is a sector of a circle, and a sector with angle $d\theta$ has area $\dfrac{1}{2}r^2\,d\theta$. Add them:

$$A = \frac{1}{2}\int_\alpha^\beta r^2\,d\theta$$

Square the **whole** expression for $r$, and don't lose the $\dfrac{1}{2}$. Without a calculator you'll usually need one of these:

$$\cos^2 u = \frac{1 + \cos 2u}{2}$$

$$\sin^2 u = \frac{1 - \cos 2u}{2}$$

### Finding the limits
- **Whole curve, traced once:** a cardioid such as $r = 2 + 2\cos\theta$ needs $0$ to $2\pi$. A circle such as $r = 4\sin\theta$ is finished by $\theta = \pi$.
- **One petal or an inner loop:** set $r = 0$ and use two consecutive solutions.

${steps({
  title: 'Find the area inside the cardioid r = 2 + 2 cos θ.',
  steps: [
    { title: 'Limits', body: R`The curve is traced once for $0 \le \theta \le 2\pi$` },
    { title: 'Set up', body: R`$\dfrac{1}{2}\displaystyle\int_0^{2\pi}(2 + 2\cos\theta)^2\,d\theta = 2\displaystyle\int_0^{2\pi}(1 + 2\cos\theta + \cos^2\theta)\,d\theta$` },
    { title: 'Integrate each term over a full turn', body: R`$1$ gives $2\pi$, $2\cos\theta$ gives $0$, and $\cos^2\theta$ gives $\pi$` },
  ],
  answer: R`$A = 2(2\pi + 0 + \pi) = 6\pi$`,
})}

${steps({
  title: 'Find the area of one petal of r = 3 cos 2θ.',
  steps: [
    { title: 'Where does the petal begin and end?', body: R`$\cos 2\theta = 0$ at $\theta = \pm\dfrac{\pi}{4}$, with $r > 0$ in between` },
    { title: 'Set up', body: R`$\dfrac{1}{2}\displaystyle\int_{-\pi/4}^{\pi/4} 9\cos^2 2\theta\,d\theta = \dfrac{9}{4}\displaystyle\int_{-\pi/4}^{\pi/4}(1 + \cos 4\theta)\,d\theta$` },
    { title: 'Integrate', body: R`$\dfrac{9}{4}\left[\theta + \dfrac{\sin 4\theta}{4}\right]_{-\pi/4}^{\pi/4} = \dfrac{9}{4} \cdot \dfrac{\pi}{2}$` },
  ],
  answer: R`$A = \dfrac{9\pi}{8}$`,
})}

Use the simulation to see what happens when the interval is too long. For the circle, the swept area keeps growing after $\theta = \pi$ because the curve is being drawn a second time.`,
      blocks: [{ type: 'sim', sim: 'polar-lab', props: { preset: 'circle', area: true } }],
      precheck: q(
        R`Which integral gives the area of the region enclosed by the circle $r = 4\sin\theta$?`,
        [
          R`$\dfrac{1}{2}\displaystyle\int_0^{\pi} 16\sin^2\theta\,d\theta$`,
          R`$\dfrac{1}{2}\displaystyle\int_0^{2\pi} 16\sin^2\theta\,d\theta$`,
          R`$\displaystyle\int_0^{\pi} 4\sin\theta\,d\theta$`,
          R`$\displaystyle\int_0^{\pi} 16\sin^2\theta\,d\theta$`,
        ],
        [
          R`Correct. The circle is traced once as $\theta$ goes from $0$ to $\pi$. The value is $4\pi$, a circle of radius 2.`,
          R`Incorrect. From $\pi$ to $2\pi$, $r$ is negative and the same circle is drawn again, so this gives $8\pi$.`,
          R`Incorrect. This integrates $r$ instead of $\dfrac{1}{2}r^2$.`,
          R`Incorrect. The $\dfrac{1}{2}$ is missing, so this is twice the area.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the area of one petal of $r = 2\sin 3\theta$?`,
          [R`$\dfrac{\pi}{3}$`, R`$\dfrac{2\pi}{3}$`, R`$\pi$`, R`$\dfrac{\pi}{6}$`],
          [
            R`Correct. One petal is $0 \le \theta \le \dfrac{\pi}{3}$, and $\dfrac{1}{2}\displaystyle\int_0^{\pi/3} 4\sin^2 3\theta\,d\theta = \dfrac{\pi}{3}$.`,
            R`Incorrect. This leaves out the $\dfrac{1}{2}$ in the area formula.`,
            R`Incorrect. This is the area of all three petals.`,
            R`Incorrect. This doesn't square the 2: $r^2 = 4\sin^2 3\theta$, not $2\sin^2 3\theta$.`,
          ],
        ),
        q(
          R`The curve $r = 1 + 2\cos\theta$ has an inner loop. Which limits should be used to find the area inside the inner loop?`,
          [
            R`$\dfrac{2\pi}{3}$ to $\dfrac{4\pi}{3}$`,
            R`$-\dfrac{2\pi}{3}$ to $\dfrac{2\pi}{3}$`,
            R`$0$ to $2\pi$`,
            R`$\dfrac{\pi}{3}$ to $\dfrac{5\pi}{3}$`,
          ],
          [
            R`Correct. $r = 0$ when $\cos\theta = -\dfrac{1}{2}$, at $\dfrac{2\pi}{3}$ and $\dfrac{4\pi}{3}$. Between them $r$ is negative, which draws the loop.`,
            R`Incorrect. On this interval $r \ge 0$, which draws the outer part of the curve.`,
            R`Incorrect. A full turn sweeps the outer curve and the loop, so the loop's area is counted twice.`,
            R`Incorrect. This solves $\cos\theta = +\dfrac{1}{2}$. Setting $1 + 2\cos\theta = 0$ gives $-\dfrac{1}{2}$.`,
          ],
        ),
      ],
      revisit: R`$A = \frac{1}{2}\int r^2\,d\theta$: square all of $r$, keep the $\frac{1}{2}$. For a petal or loop, the limits are consecutive zeros of $r$. Circles like $r = a\sin\theta$ finish by $\theta = \pi$.`,
    },
    {
      id: '9.9',
      ced: 'CHA-5.D.2',
      title: 'Area Between Two Polar Curves',
      minutes: 9,
      summary: R`For the region inside $r = R(\theta)$ and outside $r = r(\theta)$, the area is $\frac{1}{2}\int_\alpha^\beta (R^2 - r^2)\,d\theta$, with limits where the curves meet. For the region inside both curves, split the interval and use whichever curve is closer to the origin on each piece.`,
      body: R`### Outer squared minus inner squared
Subtract the inner sector from the outer one:

$$A = \frac{1}{2}\int_\alpha^\beta \left(R^2 - r^2\right)d\theta$$

It's $R^2 - r^2$, never $(R - r)^2$. The limits are the angles where the curves **intersect**: set the two expressions equal and solve. Sketch or graph both curves first, because the algebra won't tell you which is outside.

${steps({
  title: 'Find the area inside r = 3 sin θ and outside r = 1 + sin θ.',
  steps: [
    { title: 'Where do they meet?', body: R`$3\sin\theta = 1 + \sin\theta$ gives $\sin\theta = \dfrac{1}{2}$, so $\theta = \dfrac{\pi}{6}$ and $\dfrac{5\pi}{6}$` },
    { title: 'Which is outer?', body: R`At $\theta = \dfrac{\pi}{2}$: $3$ and $2$, so $3\sin\theta$ is outer` },
    { title: 'Set up and simplify', body: R`$9\sin^2\theta - (1 + \sin\theta)^2 = 8\sin^2\theta - 2\sin\theta - 1 = 3 - 4\cos 2\theta - 2\sin\theta$` },
    { title: 'Integrate', body: R`$\dfrac{1}{2}\Big[3\theta - 2\sin 2\theta + 2\cos\theta\Big]_{\pi/6}^{5\pi/6} = \dfrac{1}{2}\left(2\pi + 2\sqrt3 - 2\sqrt3\right)$` },
  ],
  answer: R`$A = \pi$`,
})}

### The region inside both curves
Here there is no subtraction. On each part of the interval the boundary is the curve **nearer the origin**, so split at the intersection and add.

${steps({
  title: 'Find the area inside both r = 1 and r = 2 cos θ.',
  steps: [
    { title: 'Intersect', body: R`$2\cos\theta = 1$ at $\theta = \dfrac{\pi}{3}$ (and $-\dfrac{\pi}{3}$), so use symmetry and double the top half` },
    { title: 'Nearer curve', body: R`From $0$ to $\dfrac{\pi}{3}$ it is $r = 1$; from $\dfrac{\pi}{3}$ to $\dfrac{\pi}{2}$ it is $r = 2\cos\theta$` },
    { title: 'Add', body: R`$2\left[\dfrac{1}{2}\displaystyle\int_0^{\pi/3} 1\,d\theta + \dfrac{1}{2}\displaystyle\int_{\pi/3}^{\pi/2} 4\cos^2\theta\,d\theta\right] = \dfrac{\pi}{3} + \left(\dfrac{\pi}{3} - \dfrac{\sqrt3}{2}\right)$` },
  ],
  answer: R`$A = \dfrac{2\pi}{3} - \dfrac{\sqrt3}{2} \approx 1.228$`,
})}

**Watch the origin.** Two curves can both pass through the origin at different angles. Setting them equal won't find that crossing, but the graph shows it.`,
      blocks: [
        {
          type: 'sim', sim: 'sort-buckets',
          props: {
            title: 'Which integral does each question need?',
            buckets: ['Integral of speed', 'Half the integral of r²', 'Half the integral of R² − r²', 'No integral: a derivative'],
            items: [
              { label: 'Total distance a particle travels', bucket: 0, why: 'Distance is speed added up over time.' },
              { label: 'Length of a parametric curve', bucket: 0, why: 'The same formula as distance, if the curve is traced once.' },
              { label: 'Area of one petal of a rose', bucket: 1, why: 'One curve, between consecutive zeros of r.' },
              { label: 'Area inside a limaçon’s inner loop', bucket: 1, why: 'Still one curve. The limits are the zeros of r.' },
              { label: 'Area inside a circle but outside a cardioid', bucket: 2, why: 'An outer and an inner curve, between their intersections.' },
              { label: 'Whether a polar curve is moving toward the origin', bucket: 3, why: 'Compare the signs of r and dr/dθ.' },
              { label: 'Slope of a parametric curve at t = 2', bucket: 3, why: 'dy/dt divided by dx/dt.' },
            ],
          },
        },
      ],
      precheck: q(
        R`What is the area of the region inside $r = 2$ and outside $r = 1$?`,
        [R`$3\pi$`, R`$\pi$`, R`$6\pi$`, R`$\dfrac{3\pi}{2}$`],
        [
          R`Correct. $\dfrac{1}{2}\displaystyle\int_0^{2\pi}(4 - 1)\,d\theta = 3\pi$, the same as $\pi(2^2) - \pi(1^2)$.`,
          R`Incorrect. This uses $(2 - 1)^2 = 1$. Square each radius first, then subtract.`,
          R`Incorrect. The $\dfrac{1}{2}$ is missing.`,
          R`Incorrect. This integrates only from $0$ to $\pi$, half of the ring.`,
        ],
      ),
      checkpoints: [
        q(
          R`Which integral gives the area inside $r = 4\cos\theta$ and outside $r = 2$?`,
          [
            R`$\dfrac{1}{2}\displaystyle\int_{-\pi/3}^{\pi/3}\left(16\cos^2\theta - 4\right)d\theta$`,
            R`$\dfrac{1}{2}\displaystyle\int_{-\pi/3}^{\pi/3}\left(4\cos\theta - 2\right)^2 d\theta$`,
            R`$\dfrac{1}{2}\displaystyle\int_{-\pi/2}^{\pi/2}\left(16\cos^2\theta - 4\right)d\theta$`,
            R`$\dfrac{1}{2}\displaystyle\int_{-\pi/3}^{\pi/3}\left(4 - 16\cos^2\theta\right)d\theta$`,
          ],
          [
            R`Correct. The curves meet where $\cos\theta = \dfrac{1}{2}$, and $4\cos\theta$ is the outer curve between those angles.`,
            R`Incorrect. Square each radius before subtracting: $R^2 - r^2$, not $(R - r)^2$.`,
            R`Incorrect. Between $\dfrac{\pi}{3}$ and $\dfrac{\pi}{2}$ the circle $r = 2$ is outside, so this subtracts area that isn't in the region.`,
            R`Incorrect. Outer minus inner is reversed, so this is negative.`,
          ],
        ),
        q(
          R`To find the area of the region inside **both** $r = 1$ and $r = 2\cos\theta$, what should you use on $\dfrac{\pi}{3} \le \theta \le \dfrac{\pi}{2}$?`,
          [
            R`$\dfrac{1}{2}\displaystyle\int (2\cos\theta)^2\,d\theta$`,
            R`$\dfrac{1}{2}\displaystyle\int 1^2\,d\theta$`,
            R`$\dfrac{1}{2}\displaystyle\int \left(1 - 4\cos^2\theta\right)d\theta$`,
            R`$\dfrac{1}{2}\displaystyle\int \left(1 + 4\cos^2\theta\right)d\theta$`,
          ],
          [
            R`Correct. On this interval $2\cos\theta \le 1$, so $r = 2\cos\theta$ is the nearer boundary of the shared region.`,
            R`Incorrect. $r = 1$ is the farther curve here, so this includes points outside $r = 2\cos\theta$.`,
            R`Incorrect. Subtracting gives the region between the curves, not the part they share.`,
            R`Incorrect. Adding the two squares counts the shared region more than once.`,
          ],
        ),
      ],
      revisit: R`Between curves: $\frac{1}{2}\int(R^2 - r^2)\,d\theta$, limits at the intersections, outer first. Inside both: split at the intersections and use the curve nearer the origin on each piece. Graph it first.`,
    },
  ],
};

export default pack;
