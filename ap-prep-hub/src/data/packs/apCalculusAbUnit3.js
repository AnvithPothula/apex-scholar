/**
 * AP Calculus AB Unit 3: Differentiation: Composite, Implicit, and Inverse
 * Functions — study pack.
 *
 * Written against the AP Calculus AB and BC CED (topics 3.1–3.6, FUN-3.C–3.F)
 * and checked by hand; every derivative, slope and table value below was
 * recomputed. 3.5 has no essential knowledge of its own: it is practice in
 * choosing among all the derivative rules, so it is taught as a procedure and
 * a sort. Logarithmic differentiation is not in the CED and is left out.
 * Implicit second derivatives are taught in 3.6 because FUN-3.F covers any
 * higher-order derivative. Dan McCreary's "Calculus" chapters 10–12
 * (CC BY-NC-SA 4.0) were used for example order, and two of its MicroSims are
 * the idea behind implicit-lab and inverse-lab; see `credits`.
 * Import-free for scripts/prerender.mjs.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-calculus-ab/unit-3',
  subject: 'AP Calculus AB',
  unit: 'Unit 3: Differentiation: Composite, Implicit, and Inverse Functions',
  examWeight: '5–10% of the AB exam',
  intro:
    'Unit 2 gave you rules for sums, products and quotients. This unit adds the chain rule for functions inside functions, ' +
    'then uses it to differentiate curves where y is never solved for, inverse functions, and derivatives of derivatives.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Calculus',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/calculus/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'Chapters 10–12 used for example order; the implicit tangent and inverse slope simulations are rebuilt from its MicroSim ideas.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: 'FUN-3.C',
      title: 'The Chain Rule',
      minutes: 7,
      summary: String.raw`A composite function $f(g(x))$ has an outside function $f$ and an inside function $g$. Its derivative is the outside derivative, evaluated at the inside, times the inside derivative: $f'(g(x))\,g'(x)$.`,
      body: String.raw`### Functions inside functions
In $(x^2 + 1)^5$ the **inside** is $x^2 + 1$ and the **outside** is "raise to the 5th power". In $\sin(3x)$ the inside is $3x$ and the outside is sine.

### The rule

$$\frac{d}{dx} f(g(x)) = f'(g(x))\, g'(x)$$

Differentiate the outside and leave the inside alone, then multiply by the derivative of the inside. In Leibniz notation, with $u = g(x)$:

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$$

${steps({
  title: 'Differentiate y = (x² + 1)⁵',
  steps: [
    { title: 'Name the parts', body: 'Inside $u = x^2 + 1$. Outside $u^5$.' },
    { title: 'Outside derivative, inside unchanged', body: '$5(x^2 + 1)^4$' },
    { title: 'Times the inside derivative', body: '$5(x^2 + 1)^4 \\cdot 2x = 10x(x^2 + 1)^4$' },
  ],
  answer: 'dy/dx = 10x(x² + 1)⁴',
})}

### Patterns worth knowing
- $\frac{d}{dx}\sin(3x) = 3\cos(3x)$
- $\frac{d}{dx}e^{x^2} = 2x\,e^{x^2}$
- $\frac{d}{dx}\ln(x^2 + 1) = \frac{2x}{x^2 + 1}$
- Nested: $\frac{d}{dx}\cos^3(2x) = 3\cos^2(2x) \cdot (-\sin(2x)) \cdot 2 = -6\cos^2(2x)\sin(2x)$. Peel one layer at a time, outside in.

### From a table
The exam often gives values instead of formulas. If $h(x) = f(g(x))$, $g(1) = 3$, $g'(1) = 2$ and $f'(3) = -4$, then

$$\begin{aligned} h'(1) &= f'(g(1))\, g'(1) \\ &= f'(3) \cdot 2 = -8 \end{aligned}$$

Evaluate $f'$ at $g(1)$, not at 1.

${graph({
  title: 'sin(kx) and its tangent line at x = a',
  x: [-3.2, 3.2], y: [-3, 3],
  curves: [
    { expr: 'sin(k*x)', label: 'sin(kx)' },
    { expr: 'sin(k*a) + k*cos(k*a)*(x - a)', label: 'tangent at a' },
  ],
  params: {
    k: { min: 0.5, max: 3, value: 2, step: 0.5, label: 'inside multiplier k' },
    a: { min: -2, max: 2, value: 0, step: 0.1, label: 'point a' },
  },
})}

The slope at $a$ is $k\cos(ka)$. With $a = 0$ the slope is exactly $k$: doubling the inside speed doubles the slope. That factor of $k$ is the inside derivative.`,
      blocks: [],
      precheck: {
        question: String.raw`$\frac{d}{dx}(3x + 1)^4 =$`,
        choices: [String.raw`$12(3x + 1)^3$`, String.raw`$4(3x + 1)^3$`, String.raw`$3(3x + 1)^3$`, String.raw`$4(3x + 1)^3 + 3$`],
        answer: 0,
        explanations: [
          String.raw`Correct. Outside: $4(3x + 1)^3$. Inside derivative: 3. Product: $12(3x + 1)^3$.`,
          'Incorrect. That is only the outside derivative; multiply by the inside derivative, 3.',
          'Incorrect. That drops the 4 from the power rule; you need both the 4 and the 3.',
          'Incorrect. The chain rule multiplies by the inside derivative; it does not add it.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$h(x) = f(g(x))$. You know $g(1) = 3$, $g'(1) = 2$, $f'(1) = 5$, $f'(3) = -4$ and $g'(3) = 6$. What is $h'(1)$?`,
          choices: ['−8', '10', '−4', '−24'],
          answer: 0,
          explanations: [
            String.raw`Correct. $h'(1) = f'(g(1))\,g'(1) = f'(3) \cdot 2 = -8$.`,
            String.raw`Incorrect. That uses $f'(1)$; the outside derivative is evaluated at the inside value $g(1) = 3$.`,
            String.raw`Incorrect. $f'(3) = -4$ is only the outside part; multiply by $g'(1) = 2$.`,
            String.raw`Incorrect. That multiplies by $g'(3)$; the inside derivative is evaluated at $x = 1$.`,
          ],
        },
        {
          question: String.raw`$\frac{d}{dx}\sin(x^2) =$`,
          choices: [String.raw`$2x\cos(x^2)$`, String.raw`$\cos(x^2)$`, String.raw`$\cos(2x)$`, String.raw`$-2x\cos(x^2)$`],
          answer: 0,
          explanations: [
            String.raw`Correct. Outside: $\cos(x^2)$. Inside derivative: $2x$.`,
            'Incorrect. That forgets to multiply by the inside derivative, 2x.',
            'Incorrect. The inside stays as x² inside the cosine; its derivative multiplies on the outside.',
            'Incorrect. The derivative of sine is positive cosine; the minus sign belongs to the derivative of cosine.',
          ],
        },
      ],
      revisit: String.raw`$\frac{d}{dx} f(g(x)) = f'(g(x))\,g'(x)$: outside derivative at the inside, times the inside derivative. From a table, evaluate $f'$ at $g(a)$, not at $a$.`,
    },
    {
      id: '3.2',
      ced: 'FUN-3.D',
      title: 'Implicit Differentiation',
      minutes: 7,
      summary: String.raw`When an equation mixes $x$ and $y$, differentiate both sides with respect to $x$. Every $y$ term gets a factor of $\frac{dy}{dx}$ by the chain rule. Then solve for $\frac{dy}{dx}$, which usually depends on both $x$ and $y$.`,
      body: String.raw`### Why it works
In $x^2 + y^2 = 25$ you can't write $y$ as one function of $x$. Treat $y$ as some function of $x$ anyway. Then $y^2$ is a composite, and the chain rule gives

$$\frac{d}{dx}\left(y^2\right) = 2y\,\frac{dy}{dx}.$$

### The method
1. Differentiate both sides with respect to $x$.
2. Each $y$ term picks up $\frac{dy}{dx}$. A product like $xy$ needs the product rule: $y + x\frac{dy}{dx}$.
3. Move the $\frac{dy}{dx}$ terms to one side and factor.
4. Divide to solve for $\frac{dy}{dx}$.

${steps({
  title: 'Find dy/dx for x² + xy + y² = 7, and the slope at (1, 2)',
  steps: [
    { title: 'Differentiate each term', body: '$2x + \\left(y + x\\frac{dy}{dx}\\right) + 2y\\frac{dy}{dx} = 0$' },
    { title: 'Collect dy/dx', body: '$(x + 2y)\\frac{dy}{dx} = -(2x + y)$' },
    { title: 'Solve', body: '$\\frac{dy}{dx} = -\\frac{2x + y}{x + 2y}$' },
    { title: 'Substitute (1, 2)', body: '$-\\frac{2 + 2}{1 + 4} = -\\frac{4}{5}$' },
  ],
  answer: 'dy/dx = −(2x + y)/(x + 2y); slope −4/5 at (1, 2)',
})}

### Horizontal and vertical tangents
Write $\frac{dy}{dx}$ as a fraction $\frac{N}{D}$.
- **Horizontal tangent:** $N = 0$ and $D \neq 0$.
- **Vertical tangent:** $D = 0$ and $N \neq 0$.
- Both 0: no conclusion from this alone.

Move the point around each curve. Use the quick-pick buttons to land on the worked points and on a horizontal or vertical tangent.`,
      blocks: [{ type: 'sim', sim: 'implicit-lab' }],
      precheck: {
        question: String.raw`If $y$ is a function of $x$, then $\frac{d}{dx}\left(y^2\right) =$`,
        choices: [String.raw`$2y\frac{dy}{dx}$`, String.raw`$2y$`, String.raw`$2x$`, String.raw`$2\frac{dy}{dx}$`],
        answer: 0,
        explanations: [
          String.raw`Correct. $y^2$ is a composite: outside derivative $2y$ times inside derivative $\frac{dy}{dx}$.`,
          'Incorrect. That is the derivative with respect to y; with respect to x you also multiply by dy/dx.',
          'Incorrect. The variable is y, not x; the power rule gives 2y, times dy/dx.',
          'Incorrect. That drops the y from the power rule.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`For $x^2 + y^2 = 25$, $\frac{dy}{dx} = -\frac{x}{y}$. What is the slope of the tangent line at $(-3, 4)$?`,
          choices: ['3/4', '−3/4', '4/3', '−4/3'],
          answer: 0,
          explanations: [
            String.raw`Correct. $-\frac{-3}{4} = \frac{3}{4}$.`,
            'Incorrect. That ignores the sign of x = −3; the two minus signs cancel.',
            'Incorrect. That flips the fraction to −y/x; the derivative is −x/y.',
            'Incorrect. That flips the fraction and loses the sign of x.',
          ],
        },
        {
          question: String.raw`For the folium $x^3 + y^3 = 6xy$, $\frac{dy}{dx} = \frac{2y - x^2}{y^2 - 2x}$. Where is the tangent line horizontal?`,
          choices: [
            String.raw`Where $2y - x^2 = 0$ and $y^2 - 2x \neq 0$`,
            String.raw`Where $y^2 - 2x = 0$`,
            'At the origin, where both are 0',
            String.raw`Where $x = y$`,
          ],
          answer: 0,
          explanations: [
            'Correct. A horizontal tangent needs a zero numerator and a nonzero denominator.',
            'Incorrect. A zero denominator (with a nonzero numerator) gives a vertical tangent.',
            'Incorrect. 0/0 gives no conclusion; the curve crosses itself at the origin.',
            String.raw`Incorrect. On $x = y$ the loop passes through $(3, 3)$, where the slope is $\frac{6 - 9}{9 - 6} = -1$, not 0.`,
          ],
        },
      ],
      revisit: String.raw`Differentiate both sides; every $y$ term gets $\frac{dy}{dx}$; use the product rule on $xy$; solve. $\frac{dy}{dx} = \frac{N}{D}$: horizontal where $N = 0$, vertical where $D = 0$.`,
    },
    {
      id: '3.3',
      ced: 'FUN-3.E.1',
      title: 'Differentiating Inverse Functions',
      minutes: 6,
      summary: String.raw`If $g$ is the inverse of $f$ and $f(a) = b$, then $g'(b) = \frac{1}{f'(a)}$, provided $f'(a) \neq 0$. Find $a$ first: the input of $f$ that gives $b$.`,
      body: String.raw`### Where the formula comes from
If $g = f^{-1}$, then $f(g(x)) = x$. Differentiate with the chain rule:

$$\begin{aligned} f'(g(x))\, g'(x) &= 1 \\ g'(x) &= \frac{1}{f'(g(x))} \end{aligned}$$

### In points
The point $(a, b)$ on $f$ reflects across $y = x$ to $(b, a)$ on $f^{-1}$. The slopes there are reciprocals. If $f(a) = b$, then

$$\left(f^{-1}\right)'(b) = \frac{1}{f'(a)}.$$

${steps({
  title: 'f(x) = x³ + x. Find (f⁻¹)′(2).',
  steps: [
    { title: 'Find the input that gives 2', body: '$a^3 + a = 2$ gives $a = 1$.' },
    { title: 'Slope of f there', body: "$f'(x) = 3x^2 + 1$, so $f'(1) = 4$." },
    { title: 'Take the reciprocal', body: "$\\left(f^{-1}\\right)'(2) = \\frac{1}{4}$" },
  ],
  answer: '(f⁻¹)′(2) = 1/4',
})}

**The common mistake** is $\frac{1}{f'(2)} = \frac{1}{13}$. The 2 is an output of $f$, so it is an input of $f^{-1}$; you need the $a$ with $f(a) = 2$.

**If $f'(a) = 0$**, the tangent to $f$ is horizontal, so the reflected tangent to $f^{-1}$ is vertical and $\left(f^{-1}\right)'(b)$ does not exist. Try $f(x) = x^3$ at $a = 0$ below.`,
      blocks: [{ type: 'sim', sim: 'inverse-lab' }],
      precheck: {
        question: String.raw`$f(2) = 5$, $f'(2) = 3$, and $g$ is the inverse of $f$. What is $g'(5)$?`,
        choices: ['1/3', '3', '1/5', '−1/3'],
        answer: 0,
        explanations: [
          String.raw`Correct. $g'(5) = \frac{1}{f'(2)} = \frac{1}{3}$, since $f(2) = 5$.`,
          'Incorrect. 3 is the slope of f; the inverse has the reciprocal slope.',
          'Incorrect. That is the reciprocal of the input 5, not of a slope.',
          'Incorrect. A negative reciprocal is the slope of a perpendicular line, not of the inverse.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$f(x) = x^3 + 2x + 1$ and $g = f^{-1}$. What is $g'(4)$?`,
          choices: ['1/5', '1/50', '5', '1/4'],
          answer: 0,
          explanations: [
            String.raw`Correct. $f(1) = 4$ and $f'(x) = 3x^2 + 2$, so $g'(4) = \frac{1}{f'(1)} = \frac{1}{5}$.`,
            String.raw`Incorrect. That is $\frac{1}{f'(4)}$; 4 is an output of $f$, so first find $a = 1$ with $f(a) = 4$.`,
            String.raw`Incorrect. $f'(1) = 5$ is the slope of $f$; the inverse's slope is its reciprocal.`,
            'Incorrect. That is the reciprocal of 4, not of a slope.',
          ],
        },
        {
          question: String.raw`$f$ is differentiable and one-to-one, and $f'(a) = 0$. At the point $(f(a), a)$, the graph of $f^{-1}$ has:`,
          choices: [
            String.raw`A vertical tangent, so $\left(f^{-1}\right)'$ does not exist there`,
            'A horizontal tangent',
            String.raw`Slope 1, because the graphs reflect across $y = x$`,
            'A jump discontinuity',
          ],
          answer: 0,
          explanations: [
            'Correct. A horizontal tangent on f reflects to a vertical tangent on f⁻¹; 1/0 is undefined.',
            'Incorrect. The horizontal tangent is on f; reflecting across y = x turns it vertical.',
            'Incorrect. Reflection makes the slopes reciprocals, not 1.',
            'Incorrect. The inverse of a continuous one-to-one function is continuous; only the slope fails.',
          ],
        },
      ],
      revisit: String.raw`$\left(f^{-1}\right)'(b) = \frac{1}{f'(a)}$ where $f(a) = b$. Find $a$ first. If $f'(a) = 0$, the inverse has a vertical tangent at $(b, a)$.`,
    },
    {
      id: '3.4',
      ced: 'FUN-3.E.2',
      title: 'Differentiating Inverse Trigonometric Functions',
      minutes: 6,
      summary: String.raw`$\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}$, $\frac{d}{dx}\arccos x = -\frac{1}{\sqrt{1 - x^2}}$, $\frac{d}{dx}\arctan x = \frac{1}{1 + x^2}$. With an inside function, multiply by its derivative.`,
      body: String.raw`### Derive one, remember all
Let $y = \arcsin x$, so $\sin y = x$ with $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$. Differentiate implicitly:

$$\cos y\,\frac{dy}{dx} = 1 \quad\Rightarrow\quad \frac{dy}{dx} = \frac{1}{\cos y}.$$

On that interval $\cos y \ge 0$, so $\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$.

### The formulas

$$\begin{aligned} \frac{d}{dx}\arcsin x &= \frac{1}{\sqrt{1 - x^2}} \\ \frac{d}{dx}\arccos x &= -\frac{1}{\sqrt{1 - x^2}} \\ \frac{d}{dx}\arctan x &= \frac{1}{1 + x^2} \end{aligned}$$

The other three are rarer:
- $\frac{d}{dx}\operatorname{arccot} x = -\frac{1}{1 + x^2}$
- $\frac{d}{dx}\operatorname{arcsec} x = \frac{1}{\lvert x\rvert\sqrt{x^2 - 1}}$
- $\frac{d}{dx}\operatorname{arccsc} x = -\frac{1}{\lvert x\rvert\sqrt{x^2 - 1}}$

Each "co-" version is the negative of its partner.

${steps({
  title: 'Differentiate y = arctan(3x)',
  steps: [
    { title: 'Outside: arctan, evaluated at the inside', body: '$\\frac{1}{1 + (3x)^2} = \\frac{1}{1 + 9x^2}$' },
    { title: 'Times the inside derivative', body: '$\\frac{1}{1 + 9x^2} \\cdot 3$' },
  ],
  answer: 'dy/dx = 3/(1 + 9x²)',
})}

In the simulation in 3.3, pick $f(x) = \sin x$: the inverse is $\arcsin x$, and the reciprocal slope matches $\frac{1}{\sqrt{1 - x^2}}$.`,
      blocks: [],
      precheck: {
        question: String.raw`$\frac{d}{dx}\arctan x =$`,
        choices: [String.raw`$\frac{1}{1 + x^2}$`, String.raw`$\sec^2 x$`, String.raw`$\frac{1}{\sqrt{1 - x^2}}$`, String.raw`$-\frac{1}{1 + x^2}$`],
        answer: 0,
        explanations: [
          'Correct. That is the arctangent derivative.',
          'Incorrect. That is the derivative of tan x, not of its inverse.',
          'Incorrect. That is the derivative of arcsin x.',
          'Incorrect. That is the derivative of arccot x; arctan increases everywhere, so its derivative is positive.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$\frac{d}{dx}\arcsin(2x) =$`,
          choices: [String.raw`$\frac{2}{\sqrt{1 - 4x^2}}$`, String.raw`$\frac{1}{\sqrt{1 - 4x^2}}$`, String.raw`$\frac{2}{\sqrt{1 - 2x^2}}$`, String.raw`$\frac{2}{\sqrt{1 - x^2}}$`],
          answer: 0,
          explanations: [
            String.raw`Correct. $\frac{1}{\sqrt{1 - (2x)^2}} \cdot 2$.`,
            'Incorrect. That forgets the inside derivative, 2.',
            'Incorrect. The inside is squared whole: (2x)² = 4x², not 2x².',
            'Incorrect. The inside 2x replaces x inside the square root too.',
          ],
        },
        {
          question: String.raw`$f(x) = \arctan(x^2)$. What is $f'(2)$?`,
          choices: ['4/17', '1/17', '4/5', '1/5'],
          answer: 0,
          explanations: [
            String.raw`Correct. $f'(x) = \frac{2x}{1 + x^4}$, so $f'(2) = \frac{4}{17}$.`,
            'Incorrect. That forgets the inside derivative 2x = 4.',
            String.raw`Incorrect. That uses $1 + x^2$; the inside $x^2$ gets squared, giving $1 + x^4 = 17$.`,
            'Incorrect. That uses 1 + x² and forgets the inside derivative.',
          ],
        },
      ],
      revisit: String.raw`arcsin: $\frac{1}{\sqrt{1 - x^2}}$. arccos: the negative. arctan: $\frac{1}{1 + x^2}$. With an inside $u$, replace $x$ by $u$ and multiply by $u'$.`,
    },
    {
      id: '3.5',
      ced: 'FUN-3.C–3.E',
      title: 'Selecting Procedures for Calculating Derivatives',
      minutes: 5,
      summary: 'Look at the outermost structure first: a product, a quotient, a composite, or an equation where y is not solved for. Rewrite when it makes the rule simpler, then work inward.',
      body: String.raw`### Read the outside first
- **Sum or difference:** differentiate term by term.
- **Product:** product rule. **Quotient:** quotient rule, unless rewriting is simpler.
- **Composite** (a function applied to something other than plain $x$): chain rule.
- **$y$ not solved for:** implicit differentiation.
- **Only values of $f$ known, and you need an inverse's slope:** $\frac{1}{f'(a)}$.

**Rewrite first** when it helps: $\frac{5}{x^3} = 5x^{-3}$ and $\sqrt{x} = x^{1/2}$ need only the power rule.

${steps({
  title: 'Differentiate x² sin(3x)',
  steps: [
    { title: 'Outside structure: a product', body: "$(x^2)'\\sin(3x) + x^2(\\sin(3x))'$" },
    { title: 'Chain rule inside the second term', body: '$(\\sin(3x))\' = 3\\cos(3x)$' },
    { title: 'Assemble', body: '$2x\\sin(3x) + 3x^2\\cos(3x)$' },
  ],
  answer: '2x sin(3x) + 3x² cos(3x)',
})}`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which rule do you apply first?',
            buckets: ['Product rule', 'Quotient rule', 'Chain rule', 'Implicit'],
            items: [
              { label: 'x² sin x', bucket: 0, why: 'Two functions of x multiplied: x² times sin x.' },
              { label: 'eˣ ln x', bucket: 0, why: 'eˣ times ln x; neither is inside the other.' },
              { label: '(x² + 1) / (x − 3)', bucket: 1, why: 'One function of x divided by another.' },
              { label: 'sin x / x', bucket: 1, why: 'A quotient with x on the bottom; it cannot be rewritten as a simple power.' },
              { label: '(x³ − 2x)⁵', bucket: 2, why: 'The outermost operation is the 5th power of an inside function.' },
              { label: 'cos(x² sin x)', bucket: 2, why: 'Cosine is outermost. The chain rule comes first; the product rule is needed later for the inside.' },
              { label: 'x² + y² = xy', bucket: 3, why: 'y is not solved for, so differentiate both sides with respect to x.' },
              { label: 'eʸ = x + y', bucket: 3, why: 'y appears on both sides and is not isolated.' },
            ],
          },
        },
      ],
      precheck: {
        question: String.raw`Which rule do you apply first to differentiate $(x\sin x)^4$?`,
        choices: [
          'The chain rule: the outermost operation is the 4th power',
          'The product rule: x sin x is a product',
          String.raw`The power rule alone, giving $4(x\sin x)^3$`,
          'The quotient rule',
        ],
        answer: 0,
        explanations: [
          String.raw`Correct. $4(x\sin x)^3 \cdot (x\sin x)'$; the product rule handles the inside second.`,
          'Incorrect. The product is inside the power; the outside comes first.',
          'Incorrect. That is the outside derivative only; it still must be multiplied by the derivative of x sin x.',
          'Incorrect. Nothing is being divided.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$\frac{d}{dx}\left[x^2 e^{3x}\right] =$`,
          choices: [
            String.raw`$2xe^{3x} + 3x^2e^{3x}$`,
            String.raw`$6xe^{3x}$`,
            String.raw`$2xe^{3x}$`,
            String.raw`$2xe^{3x} + x^2e^{3x}$`,
          ],
          answer: 0,
          explanations: [
            String.raw`Correct. Product rule: $2x \cdot e^{3x} + x^2 \cdot 3e^{3x}$.`,
            'Incorrect. That multiplies the two derivatives; the product rule is f′g + fg′.',
            'Incorrect. That keeps only the first term of the product rule.',
            String.raw`Incorrect. $(e^{3x})' = 3e^{3x}$; the chain rule factor 3 is missing.`,
          ],
        },
        {
          question: String.raw`$\frac{d}{dx}\left(\frac{5}{x^3}\right) =$`,
          choices: [String.raw`$-\frac{15}{x^4}$`, String.raw`$\frac{5}{3x^2}$`, String.raw`$-\frac{15}{x^2}$`, String.raw`$\frac{15}{x^4}$`],
          answer: 0,
          explanations: [
            String.raw`Correct. Rewrite as $5x^{-3}$; the derivative is $-15x^{-4}$.`,
            'Incorrect. That differentiates only the denominator; rewrite as 5x⁻³ instead.',
            'Incorrect. The exponent drops from −3 to −4, not to −2.',
            'Incorrect. The power rule brings down −3, so the result is negative.',
          ],
        },
      ],
      revisit: 'Outside first: sum → term by term; product → product rule; quotient → quotient rule or rewrite; composite → chain rule; y not solved for → implicit. Then work inward.',
    },
    {
      id: '3.6',
      ced: 'FUN-3.F',
      title: 'Calculating Higher-Order Derivatives',
      minutes: 5,
      summary: String.raw`Differentiating $f'$ gives the second derivative $f''$; repeating gives higher-order derivatives. Notations: $f''(x)$, $y''$, $\frac{d^2y}{dx^2}$, and $f^{(n)}(x)$ or $\frac{d^ny}{dx^n}$.`,
      body: String.raw`### Derivatives of derivatives
For $f(x) = x^4 - 2x^3$:
- $f'(x) = 4x^3 - 6x^2$
- $f''(x) = 12x^2 - 12x$
- $f'''(x) = 24x - 12$
- $f^{(4)}(x) = 24$, and every derivative after that is 0.

**Notation:** $f''(x)$, $y''$, $\frac{d^2y}{dx^2}$. For the $n$th derivative, $f^{(n)}(x)$ or $\frac{d^ny}{dx^n}$. In motion, if $s(t)$ is position, $s'$ is velocity and $s''$ is acceleration (Unit 4).

${graph({
  title: 'f(x) = x³ − cx with f′ and f″',
  x: [-2.5, 2.5], y: [-6, 6],
  curves: [
    { expr: 'x^3 - c*x', label: 'f(x)' },
    { expr: '3*x^2 - c', label: "f'(x)" },
    { expr: '6*x', label: "f''(x)" },
  ],
  params: { c: { min: 0, max: 4, value: 3, step: 0.5, label: 'c' } },
})}

Change $c$: $f$ and $f'$ move, but $f''(x) = 6x$ never changes, because $c$ disappears after two derivatives.

### Second derivatives implicitly
Differentiate $\frac{dy}{dx}$ again, then substitute $\frac{dy}{dx}$ back in.

${steps({
  title: 'x² + y² = 25: find d²y/dx²',
  steps: [
    { title: 'First derivative', body: "$y' = -\\frac{x}{y}$" },
    { title: 'Quotient rule (y is a function of x)', body: "$y'' = -\\frac{y - x y'}{y^2}$" },
    { title: "Substitute y' = −x/y", body: "$y'' = -\\frac{y + \\frac{x^2}{y}}{y^2} = -\\frac{x^2 + y^2}{y^3}$" },
    { title: 'Use the original equation', body: "$x^2 + y^2 = 25$, so $y'' = -\\frac{25}{y^3}$" },
  ],
  answer: 'd²y/dx² = −25/y³ (−25/64 at (3, 4))',
})}`,
      blocks: [],
      precheck: {
        question: String.raw`$f(x) = x^3$. What is $f''(x)$?`,
        choices: [String.raw`$6x$`, String.raw`$3x^2$`, '$6$', '$x$'],
        answer: 0,
        explanations: [
          String.raw`Correct. $f'(x) = 3x^2$, then $f''(x) = 6x$.`,
          'Incorrect. That is the first derivative; differentiate once more.',
          'Incorrect. 6 is the third derivative.',
          'Incorrect. Differentiate 3x² with the power rule: 6x.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`$f(x) = \sin(2x)$. What is $f''(x)$?`,
          choices: [String.raw`$-4\sin(2x)$`, String.raw`$-2\sin(2x)$`, String.raw`$4\sin(2x)$`, String.raw`$-\sin(2x)$`],
          answer: 0,
          explanations: [
            String.raw`Correct. $f' = 2\cos(2x)$, then $f'' = -4\sin(2x)$: one factor of 2 from each chain rule.`,
            'Incorrect. Each derivative brings a factor of 2, so two derivatives bring 4.',
            'Incorrect. The derivative of cosine is negative sine.',
            'Incorrect. That forgets both chain rule factors of 2.',
          ],
        },
        {
          question: String.raw`For $x^2 + y^2 = 25$, what is $\frac{d^2y}{dx^2}$ at $(3, 4)$?`,
          choices: ['−25/64', '−3/4', '−1/4', '25/64'],
          answer: 0,
          explanations: [
            String.raw`Correct. $\frac{d^2y}{dx^2} = -\frac{25}{y^3} = -\frac{25}{64}$.`,
            'Incorrect. That is dy/dx at (3, 4), the first derivative.',
            String.raw`Incorrect. That treats $y$ as a constant when differentiating $-\frac{x}{y}$; $y$ depends on $x$.`,
            'Incorrect. The top half of the circle is concave down, so the second derivative is negative.',
          ],
        },
      ],
      revisit: String.raw`Differentiate again for $f''$, again for $f'''$. Notation $\frac{d^2y}{dx^2}$, $y''$, $f^{(n)}$. Implicitly: differentiate $y'$, then substitute $y'$ and the original equation.`,
    },
  ],
};

export default pack;
