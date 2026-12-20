/**
 * AP Calculus BC Unit 10: Infinite Sequences and Series — study pack. BC only:
 * nothing here is on the AB exam.
 *
 * Written against the AP Calculus AB and BC CED (topics 10.1–10.15, LIM-7,
 * LIM-8). The exclusion statement limits the exam to the nth term, integral,
 * comparison, limit comparison, alternating series and ratio tests, so the root
 * test isn't taught. Simulation: partial sums and Taylor polynomials. Written
 * from the CED; no textbook text was adapted. Every worked value was recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });

const pack = {
  slug: 'ap-calculus-bc/unit-10',
  subject: 'AP Calculus BC',
  unit: 'Unit 10: Infinite Sequences and Series',
  examWeight: '15–20% of the BC exam',
  intro:
    'This unit asks two questions. Does an endless sum settle on a number? And can a function like sin x be written as an ' +
    'endless polynomial? The first half is a short list of convergence tests and knowing which to reach for. The second half ' +
    'uses them to build Taylor series and to say how far off an approximation can be. One of the six free-response questions is ' +
    'usually about this unit.',
  sections: [
    {
      id: '10.1–10.2',
      ced: 'LIM-7.A.1–7.A.4',
      title: 'Convergence and Geometric Series',
      minutes: 8,
      summary: R`A series converges when its partial sums approach a finite number; that number is the sum. A geometric series multiplies by the same ratio $r$ each time. It converges only when $-1 < r < 1$, and its sum is $\frac{\text{first term}}{1 - r}$.`,
      body: R`### What an infinite sum means
You can't add forever, so add the first $n$ terms and watch what happens. That running total is the **$n$th partial sum**:

$$S_n = a_1 + a_2 + \cdots + a_n.$$

The series **converges** to $S$ if $\lim\limits_{n \to \infty} S_n = S$, a finite number. Otherwise it **diverges**.

Keep two sequences separate: the **terms** $a_n$ being added, and the **partial sums** $S_n$. Convergence of a series is about the partial sums.

### Geometric series
Each term is the one before it times a constant **ratio** $r$:

$$\sum_{n=0}^{\infty} ar^n = \frac{a}{1 - r}, \quad \lvert r \rvert < 1.$$

If $\lvert r \rvert \ge 1$ (and $a \neq 0$), it diverges. In the formula, $a$ is the **first term actually being added**, so check where $n$ starts.

${steps({
  title: 'Find the sum of 3(2/5)ⁿ from n = 2 to infinity.',
  steps: [
    { title: 'Ratio', body: R`$r = \dfrac{2}{5}$, and $\lvert r \rvert < 1$, so it converges` },
    { title: 'First term, at n = 2', body: R`$3\left(\dfrac{2}{5}\right)^2 = \dfrac{12}{25}$` },
    { title: 'First term over 1 − r', body: R`$\dfrac{12/25}{1 - 2/5} = \dfrac{12}{25} \cdot \dfrac{5}{3}$` },
  ],
  answer: R`The sum is $\dfrac{4}{5}$.`,
})}

In the simulation, compare $\sum \left(\frac{1}{2}\right)^n$ with $\sum \frac{1}{n}$. Both have terms that shrink to 0, but only one has partial sums that level off.`,
      blocks: [{ type: 'sim', sim: 'series-lab', props: { preset: 'sums' } }],
      precheck: q(
        R`The $n$th partial sum of a series is $S_n = \dfrac{3n + 1}{n + 2}$. What is the sum of the series?`,
        [R`$3$`, R`$0$`, R`$\dfrac{4}{3}$`, 'The series diverges'],
        [
          R`Correct. The sum is $\lim\limits_{n \to \infty} S_n = 3$.`,
          R`Incorrect. The terms $a_n$ approach 0, but the sum is the limit of the partial sums.`,
          R`Incorrect. This is $S_1$, the first partial sum.`,
          R`Incorrect. $S_n$ approaches a finite number, which is what convergence means.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the sum of $\displaystyle\sum_{n=1}^{\infty} 4\left(-\frac{1}{3}\right)^n$?`,
          [R`$-1$`, R`$3$`, R`$-2$`, 'It diverges'],
          [
            R`Correct. The first term is $-\dfrac{4}{3}$ and $1 - r = \dfrac{4}{3}$, so the sum is $-1$.`,
            R`Incorrect. This uses 4 as the first term, but the sum starts at $n = 1$, where the term is $-\dfrac{4}{3}$.`,
            R`Incorrect. This uses $1 - \dfrac{1}{3}$. The ratio is negative, so $1 - r = 1 + \dfrac{1}{3}$.`,
            R`Incorrect. $\lvert r \rvert = \dfrac{1}{3} < 1$, so it converges. A negative ratio is fine.`,
          ],
        ),
        q(
          R`If $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x}{3}\right)^n = 4$, what is $x$?`,
          [R`$\dfrac{9}{4}$`, R`$\dfrac{3}{4}$`, R`$\dfrac{15}{4}$`, R`$3$`],
          [
            R`Correct. $\dfrac{1}{1 - x/3} = 4$ gives $\dfrac{x}{3} = \dfrac{3}{4}$, so $x = \dfrac{9}{4}$.`,
            R`Incorrect. This is the ratio $\dfrac{x}{3}$, not $x$.`,
            R`Incorrect. This makes the ratio $\dfrac{5}{4}$, and the series would diverge.`,
            R`Incorrect. This makes the ratio 1, and the series would diverge.`,
          ],
        ),
      ],
      revisit: R`A series converges if its partial sums $S_n$ approach a finite number. Geometric: converges only for $\lvert r \rvert < 1$, with sum (first term) ÷ $(1 - r)$. Check where $n$ starts to get the first term.`,
    },
    {
      id: '10.3–10.5',
      ced: 'LIM-7.A.5–7.A.7',
      title: 'The nth Term Test, the Integral Test and p-Series',
      minutes: 9,
      summary: R`If the terms don't approach 0, the series diverges. If they do, that proves nothing. The integral test matches a positive, continuous, decreasing $f$ with its series: both converge or both diverge. It shows that $\sum \frac{1}{n^p}$ converges only when $p > 1$.`,
      body: R`### The nth term test: check this first
If $\lim\limits_{n \to \infty} a_n \neq 0$, or the limit doesn't exist, then $\sum a_n$ **diverges**.

It works in one direction only. If the limit **is** 0, the test tells you nothing, and you need another test. This test can never prove that a series converges.

### The integral test
Suppose $a_n = f(n)$, where $f$ is **positive, continuous and decreasing** for $x \ge 1$. Then

$$\sum_{n=1}^{\infty} a_n \quad \text{and} \quad \int_1^{\infty} f(x)\,dx$$

do the same thing: both converge or both diverge. On a free-response question, state all three conditions before you use it. The value of the integral is **not** the sum of the series.

${steps({
  title: 'Does 1/(n ln n), from n = 2, converge?',
  steps: [
    { title: 'Conditions', body: R`$f(x) = \dfrac{1}{x\ln x}$ is positive, continuous and decreasing for $x \ge 2$` },
    { title: 'Integrate with u = ln x', body: R`$\displaystyle\int_2^{b} \dfrac{1}{x\ln x}\,dx = \ln(\ln b) - \ln(\ln 2)$` },
    { title: 'Let b grow', body: R`$\ln(\ln b) \to \infty$` },
  ],
  answer: 'The integral diverges, so the series diverges.',
})}

### p-series and the harmonic series
$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^p}$ converges if $p > 1$ and diverges if $p \le 1$.

The borderline case $p = 1$ is the **harmonic series** $\sum \dfrac{1}{n}$, which diverges. It's the standard example of terms going to 0 while the sum grows without limit.

Rewrite roots as powers: $\sum \dfrac{1}{\sqrt{n}}$ has $p = \dfrac{1}{2}$, so it diverges.`,
      blocks: [],
      precheck: q(
        R`Which series diverges by the $n$th term test?`,
        [
          R`$\displaystyle\sum \frac{2n + 1}{5n - 3}$`,
          R`$\displaystyle\sum \frac{1}{n}$`,
          R`$\displaystyle\sum \frac{1}{n^2}$`,
          R`$\displaystyle\sum \left(\frac{1}{3}\right)^n$`,
        ],
        [
          R`Correct. The terms approach $\dfrac{2}{5}$, not 0.`,
          R`Incorrect. This does diverge, but its terms approach 0, so the $n$th term test can't show it.`,
          R`Incorrect. Its terms approach 0, and it converges because $p = 2 > 1$.`,
          R`Incorrect. It is geometric with $r = \dfrac{1}{3}$, so it converges.`,
        ],
      ),
      checkpoints: [
        q(
          'Which of these series converges?',
          [
            R`$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{1.01}}$`,
            R`$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$`,
            R`$\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$`,
            R`$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{0.9}}$`,
          ],
          [
            R`Correct. It is a $p$-series with $p = 1.01 > 1$. Barely more than 1 is enough.`,
            R`Incorrect. This is the harmonic series, $p = 1$, which diverges.`,
            R`Incorrect. $p = \dfrac{1}{2} \le 1$, so it diverges.`,
            R`Incorrect. $p = 0.9 \le 1$, so it diverges, even though its terms approach 0.`,
          ],
        ),
        q(
          R`$f$ is positive, continuous and decreasing for $x \ge 1$, $a_n = f(n)$, and $\displaystyle\int_1^{\infty} f(x)\,dx = 2$. What must be true of $\sum\limits_{n=1}^{\infty} a_n$?`,
          [
            'It converges, though not necessarily to 2',
            'It converges, and its sum is exactly 2',
            'It diverges, because the integral isn\'t 0',
            'Its terms approach 2 as n increases',
          ],
          [
            'Correct. The integral test says the series converges. It doesn\'t give the sum.',
            'Incorrect. The integral and the series converge together, but their values are usually different.',
            'Incorrect. A finite integral means the series converges. The value doesn\'t have to be 0.',
            'Incorrect. The series converges, so its terms have to approach 0.',
          ],
        ),
      ],
      revisit: R`Terms not going to 0: diverges. Terms going to 0: no conclusion. Integral test needs positive, continuous, decreasing, and gives convergence, not the sum. $\sum \frac{1}{n^p}$ converges only for $p > 1$.`,
    },
    {
      id: '10.6',
      ced: 'LIM-7.A.8–7.A.9',
      title: 'Comparison Tests',
      minutes: 8,
      summary: R`For positive terms: smaller than a convergent series converges, and larger than a divergent series diverges. When the inequality goes the wrong way, use limit comparison: if $\lim \frac{a_n}{b_n}$ is positive and finite, the two series do the same thing.`,
      body: R`### Direct comparison
Suppose $0 \le a_n \le b_n$ for all large $n$.

- If $\sum b_n$ **converges**, then $\sum a_n$ converges.
- If $\sum a_n$ **diverges**, then $\sum b_n$ diverges.

The other two situations prove nothing. Being smaller than a divergent series, or larger than a convergent one, leaves both outcomes possible.

Example: $\dfrac{1}{n^2 + 3n} < \dfrac{1}{n^2}$, and $\sum \dfrac{1}{n^2}$ converges, so $\sum \dfrac{1}{n^2 + 3n}$ converges.

### Limit comparison
If $a_n$ and $b_n$ are positive and

$$\lim_{n \to \infty} \frac{a_n}{b_n} = L, \quad 0 < L < \infty,$$

then $\sum a_n$ and $\sum b_n$ both converge or both diverge.

To choose $b_n$, keep only the **highest power** in the numerator and the denominator.

${steps({
  title: 'Does (2n + 1)/(n³ − n + 5), from n = 1, converge?',
  steps: [
    { title: 'Choose a comparison', body: R`The leading powers give $\dfrac{n}{n^3} = \dfrac{1}{n^2}$, so let $b_n = \dfrac{1}{n^2}$` },
    { title: 'Take the limit of the ratio', body: R`$\lim\limits_{n \to \infty} \dfrac{(2n + 1)n^2}{n^3 - n + 5} = \lim\limits_{n \to \infty} \dfrac{2n^3 + n^2}{n^3 - n + 5} = 2$` },
    { title: 'Check L', body: '2 is positive and finite, so the two series behave the same way' },
  ],
  answer: R`$\sum \dfrac{1}{n^2}$ converges ($p = 2$), so this series converges.`,
})}

Direct comparison would be awkward here, because $-n$ makes the denominator smaller than $n^3$. That's the usual sign to use the limit version.

In your answer, name the test, name the series you compared with, and say why **that** series converges or diverges.`,
      blocks: [],
      precheck: q(
        R`Which statement proves that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2^n + n}$ converges?`,
        [
          R`Its terms are less than $\dfrac{1}{2^n}$`,
          R`Its terms are less than $\dfrac{1}{n}$`,
          R`Its terms are at least $\dfrac{1}{3^n}$`,
          R`Its terms approach $0$`,
        ],
        [
          R`Correct. $\sum \dfrac{1}{2^n}$ is geometric with $r = \dfrac{1}{2}$ and converges, so a smaller positive series does too.`,
          R`Incorrect. $\sum \dfrac{1}{n}$ diverges, and being smaller than a divergent series proves nothing.`,
          R`Incorrect. $\sum \dfrac{1}{3^n}$ converges, and being larger than a convergent series proves nothing.`,
          R`Incorrect. Terms approaching 0 never proves convergence. The harmonic series does that and diverges.`,
        ],
      ),
      checkpoints: [
        q(
          R`Which is true of $\displaystyle\sum_{n=1}^{\infty} \frac{5n}{n^2 + 4}$?`,
          [
            R`It diverges, by limit comparison with $\sum \dfrac{1}{n}$`,
            R`It converges, by limit comparison with $\sum \dfrac{1}{n^2}$`,
            'It converges, because its terms approach 0',
            R`It diverges, by the $n$th term test`,
          ],
          [
            R`Correct. The ratio $\dfrac{5n^2}{n^2 + 4}$ approaches 5, which is positive and finite, and $\sum \dfrac{1}{n}$ diverges.`,
            R`Incorrect. That ratio grows without limit, so the test doesn't apply. The leading powers give $\dfrac{n}{n^2} = \dfrac{1}{n}$.`,
            'Incorrect. Terms approaching 0 is necessary for convergence, but not enough.',
            R`Incorrect. It does diverge, but the terms approach 0, so the $n$th term test gives no conclusion.`,
          ],
        ),
        q(
          R`If $0 \le a_n \le b_n$ for all $n$ and $\sum b_n$ diverges, what can you conclude about $\sum a_n$?`,
          ['It may converge or diverge', 'It must diverge too', 'It must converge', 'Its terms do not approach 0'],
          [
            R`Correct. With $b_n = \dfrac{1}{n}$, both $a_n = \dfrac{1}{n^2}$ (converges) and $a_n = \dfrac{1}{2n}$ (diverges) fit.`,
            'Incorrect. A series can be smaller than a divergent one and still converge.',
            'Incorrect. A series can be smaller than a divergent one and still diverge.',
            'Incorrect. Nothing about the terms follows from this. They may well approach 0.',
          ],
        ),
      ],
      revisit: R`Smaller than convergent: converges. Larger than divergent: diverges. Otherwise no conclusion. Limit comparison: use the leading powers for $b_n$; a positive finite limit means the same behavior.`,
    },
    {
      id: '10.7, 10.9',
      ced: 'LIM-7.A.10, 7.A.12–7.A.14',
      title: 'Alternating Series, Absolute and Conditional Convergence',
      minutes: 8,
      summary: R`An alternating series converges if the sizes of its terms decrease to 0. If the series of absolute values also converges, the convergence is absolute. If only the alternating version converges, it's conditional.`,
      body: R`### The alternating series test
Write the series as $\sum (-1)^n b_n$ with $b_n > 0$. It converges if

1. $b_{n+1} \le b_n$ for all large $n$ (the sizes **decrease**), and
2. $\lim\limits_{n \to \infty} b_n = 0$.

If condition 2 fails, the $n$th term test says the series diverges. Changing signs doesn't save it.

### Absolute or conditional?
Take absolute values, which removes the alternation, and test $\sum \lvert a_n \rvert$.

- **Absolutely convergent:** $\sum \lvert a_n \rvert$ converges. Then $\sum a_n$ converges automatically.
- **Conditionally convergent:** $\sum a_n$ converges but $\sum \lvert a_n \rvert$ diverges.
- **Divergent:** $\sum a_n$ itself diverges.

${steps({
  title: 'Classify (−1)ⁿ/√n, from n = 1.',
  steps: [
    { title: 'Test the absolute values', body: R`$\sum \dfrac{1}{\sqrt n}$ is a $p$-series with $p = \dfrac{1}{2}$, so it diverges: not absolute` },
    { title: 'Test the series itself', body: R`$\dfrac{1}{\sqrt n}$ decreases and approaches 0, so the alternating series test applies` },
  ],
  answer: 'It converges conditionally.',
})}

The best-known example is the alternating harmonic series $\sum \dfrac{(-1)^{n+1}}{n}$: conditionally convergent, because $\sum \dfrac{1}{n}$ diverges.

**Why it matters:** an absolutely convergent series has the same sum however you regroup or reorder its terms. A conditionally convergent one doesn't come with that guarantee.`,
      blocks: [],
      precheck: q(
        R`Which is true of $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\frac{n}{2n + 1}$?`,
        [
          'It diverges, because its terms don\'t approach 0',
          'It converges, because the signs alternate',
          'It converges conditionally, like the alternating harmonic series',
          'It converges absolutely, because each fraction is less than 1',
        ],
        [
          R`Correct. The sizes approach $\dfrac{1}{2}$, so the terms jump between values near $\dfrac{1}{2}$ and $-\dfrac{1}{2}$.`,
          'Incorrect. Alternating signs aren\'t enough. The sizes must also decrease to 0.',
          R`Incorrect. In the alternating harmonic series the sizes $\dfrac{1}{n}$ approach 0. These approach $\dfrac{1}{2}$.`,
          R`Incorrect. The sizes approach $\dfrac{1}{2}$, so adding them up diverges.`,
        ],
      ),
      checkpoints: [
        q(
          R`Which describes $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt[3]{n}}$?`,
          ['Converges conditionally', 'Converges absolutely', R`Diverges by the $n$th term test`, 'Diverges by the integral test'],
          [
            R`Correct. The sizes decrease to 0, so it converges, but $\sum \dfrac{1}{n^{1/3}}$ diverges because $p = \dfrac{1}{3}$.`,
            R`Incorrect. $\sum \dfrac{1}{n^{1/3}}$ is a $p$-series with $p \le 1$, so the absolute values diverge.`,
            R`Incorrect. The terms approach 0, so that test gives no conclusion.`,
            R`Incorrect. The integral test needs positive terms. It shows only that the absolute values diverge.`,
          ],
        ),
        q(
          'Which series converges absolutely?',
          [
            R`$\displaystyle\sum \frac{(-1)^n}{n^{3/2}}$`,
            R`$\displaystyle\sum \frac{(-1)^n}{n}$`,
            R`$\displaystyle\sum \frac{(-1)^n}{\sqrt{n}}$`,
            R`$\displaystyle\sum \frac{(-1)^n\,n}{n + 1}$`,
          ],
          [
            R`Correct. The absolute values form a $p$-series with $p = \dfrac{3}{2} > 1$.`,
            'Incorrect. The absolute values form the harmonic series, so this converges only conditionally.',
            R`Incorrect. The absolute values have $p = \dfrac{1}{2}$ and diverge, so this is conditional.`,
            'Incorrect. The sizes approach 1, so the series diverges.',
          ],
        ),
      ],
      revisit: R`Alternating series test: sizes decrease and approach 0. Then test $\sum \lvert a_n \rvert$: converges means absolute, diverges means conditional. Absolute convergence guarantees convergence.`,
    },
    {
      id: '10.8',
      ced: 'LIM-7.A.11',
      title: 'The Ratio Test',
      minutes: 7,
      summary: R`Find $L = \lim \left\lvert \frac{a_{n+1}}{a_n} \right\rvert$. If $L < 1$ the series converges absolutely, if $L > 1$ it diverges, and if $L = 1$ the test says nothing. Reach for it when you see factorials or $n$ in an exponent.`,
      body: R`### How fast do the terms shrink?
Compare each term with the one before it:

$$L = \lim_{n \to \infty} \left\lvert \frac{a_{n+1}}{a_n} \right\rvert$$

- $L < 1$: converges absolutely.
- $L > 1$, or the limit is infinite: diverges.
- $L = 1$: **inconclusive**. Use a different test.

Two simplifications do most of the work: $\dfrac{(n+1)!}{n!} = n + 1$ and $\dfrac{c^{n+1}}{c^n} = c$.

${steps({
  title: 'Does 2ⁿ/n! converge?',
  steps: [
    { title: 'Write the ratio', body: R`$\dfrac{2^{n+1}}{(n+1)!} \cdot \dfrac{n!}{2^n}$` },
    { title: 'Cancel', body: R`$\dfrac{2}{n + 1}$` },
    { title: 'Take the limit', body: R`$L = 0 < 1$` },
  ],
  answer: 'It converges absolutely.',
})}

For $p$-series and other fractions made only of powers of $n$, $L$ is always 1. Don't waste time on the ratio test there; use comparison.

### Which test?
Work down this list:

1. Do the terms approach 0? If not, stop: it diverges.
2. Is it geometric or a $p$-series? You know the answer.
3. Factorials, or $n$ in an exponent? Ratio test.
4. Alternating? Alternating series test.
5. Looks like a $p$-series or a geometric series? Comparison or limit comparison.
6. Easy to integrate? Integral test.

Those are the only tests on the exam. If your class covered others, such as the root test, you won't need them.`,
      blocks: [
        {
          type: 'sim', sim: 'sort-buckets',
          props: {
            title: 'Which test settles it fastest?',
            buckets: ['nth term test', 'Geometric series', 'Comparison', 'Alternating series test', 'Ratio test'],
            items: [
              { label: 'Σ n/(3n + 1)', bucket: 0, why: 'The terms approach 1/3, not 0, so it diverges.' },
              { label: 'Σ 4(2/3)ⁿ', bucket: 1, why: 'A constant ratio of 2/3, so it converges.' },
              { label: 'Σ 1/(n² + 5)', bucket: 2, why: 'Smaller than 1/n², which converges.' },
              { label: 'Σ (n + 2)/(n² − n + 1)', bucket: 2, why: 'Limit comparison with 1/n, so it diverges.' },
              { label: 'Σ (−1)ⁿ/(n + 4)', bucket: 3, why: 'The sizes decrease to 0, so it converges.' },
              { label: 'Σ 3ⁿ/n!', bucket: 4, why: 'A factorial and an exponent. The ratio goes to 0.' },
              { label: 'Σ n²/5ⁿ', bucket: 4, why: 'The ratio approaches 1/5, so it converges.' },
            ],
          },
        },
      ],
      precheck: q(
        R`For $\displaystyle\sum_{n=1}^{\infty} \frac{n}{3^n}$, what is $\displaystyle\lim_{n \to \infty} \left\lvert \frac{a_{n+1}}{a_n} \right\rvert$?`,
        [R`$\dfrac{1}{3}$`, R`$3$`, R`$1$`, R`$0$`],
        [
          R`Correct. The ratio is $\dfrac{n + 1}{3n}$, which approaches $\dfrac{1}{3} < 1$, so the series converges.`,
          R`Incorrect. This is the ratio upside down, $\dfrac{a_n}{a_{n+1}}$.`,
          R`Incorrect. $\dfrac{n+1}{n}$ approaches 1, but the powers of 3 leave a factor of $\dfrac{1}{3}$.`,
          R`Incorrect. The terms themselves approach 0. Their ratio approaches $\dfrac{1}{3}$.`,
        ],
      ),
      checkpoints: [
        q(
          R`What does the ratio test show about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{10^n}$?`,
          ['It diverges: the ratio grows without limit', 'It converges: the ratio approaches 1/10', 'It converges: the ratio approaches 0', 'Nothing: the ratio approaches 1'],
          [
            R`Correct. The ratio is $\dfrac{n + 1}{10}$, which grows without limit. Factorials eventually outgrow any exponential.`,
            R`Incorrect. This leaves out the factor $\dfrac{(n+1)!}{n!} = n + 1$.`,
            R`Incorrect. That would be $\dfrac{10}{n + 1}$, the ratio for $\sum \dfrac{10^n}{n!}$.`,
            R`Incorrect. The ratio $\dfrac{n + 1}{10}$ has no finite limit.`,
          ],
        ),
        q(
          'For which series is the ratio test inconclusive?',
          [
            R`$\displaystyle\sum \frac{1}{n^2 + 1}$`,
            R`$\displaystyle\sum \frac{1}{n!}$`,
            R`$\displaystyle\sum \frac{3^n}{n}$`,
            R`$\displaystyle\sum \frac{n}{2^n}$`,
          ],
          [
            R`Correct. The ratio $\dfrac{n^2 + 1}{(n+1)^2 + 1}$ approaches 1. Compare with $\dfrac{1}{n^2}$ instead.`,
            R`Incorrect. The ratio is $\dfrac{1}{n + 1}$, which approaches 0, so it converges.`,
            R`Incorrect. The ratio approaches 3, so it diverges.`,
            R`Incorrect. The ratio approaches $\dfrac{1}{2}$, so it converges.`,
          ],
        ),
      ],
      revisit: R`$L = \lim \left\lvert \frac{a_{n+1}}{a_n} \right\rvert$: less than 1 converges, more than 1 diverges, equal to 1 says nothing. Best for factorials and exponentials. Useless for powers of $n$ alone.`,
    },
    {
      id: '10.10',
      ced: 'LIM-7.B.1',
      title: 'Alternating Series Error Bound',
      minutes: 6,
      summary: R`If a series passes the alternating series test and you stop after $n$ terms, the error is at most the size of the first term you left out: $\lvert S - S_n \rvert \le \lvert a_{n+1} \rvert$.`,
      body: R`### The next term is the bound
In an alternating series with shrinking terms, the partial sums step past $S$, then back past it, by less each time. So $S$ always lies between two partial sums in a row, and

$$\lvert S - S_n \rvert \le \lvert a_{n+1} \rvert.$$

It only works for a series that satisfies the **alternating series test**. Say that it does before you use the bound.

${steps({
  title: 'Estimate the sum of (−1)ⁿ⁺¹/n² with four terms, and bound the error.',
  steps: [
    { title: 'Check the conditions', body: R`It alternates, and $\dfrac{1}{n^2}$ decreases to 0` },
    { title: 'Add four terms', body: R`$S_4 = 1 - \dfrac{1}{4} + \dfrac{1}{9} - \dfrac{1}{16} = \dfrac{115}{144} \approx 0.799$` },
    { title: 'First omitted term', body: R`$\lvert a_5 \rvert = \dfrac{1}{25} = 0.04$` },
  ],
  answer: R`$S \approx 0.799$, with an error of at most $0.04$.`,
})}

The actual sum is about $0.822$, so the real error is about $0.024$, inside the bound.

### Too high or too low?
Look at the sign of the first omitted term. Here $a_5$ is positive, so adding it would raise the total: $S_4$ is **less** than $S$.

### How many terms do I need?
Set the next term's size less than or equal to the error you can accept, and solve for $n$. In the simulation, choose the alternating harmonic series and compare "distance from the sum" with "size of the next term".`,
      blocks: [],
      precheck: q(
        R`$\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^3}$ is approximated by its first three terms. What is the alternating series error bound?`,
        [R`$\dfrac{1}{64}$`, R`$\dfrac{1}{27}$`, R`$\dfrac{1}{125}$`, R`$\dfrac{1}{4}$`],
        [
          R`Correct. The first omitted term is the fourth: $\dfrac{1}{4^3} = \dfrac{1}{64}$.`,
          R`Incorrect. This is the third term, the last one you used. The bound is the next one.`,
          R`Incorrect. This is the fifth term, which skips one too many.`,
          R`Incorrect. This is $\dfrac{1}{n}$ at $n = 4$. The terms here are $\dfrac{1}{n^3}$.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the smallest number of terms of $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$ for which the error bound guarantees an error of at most $\dfrac{1}{100}$?`,
          ['99', '100', '9', '10'],
          [
            R`Correct. The bound after $n$ terms is $\dfrac{1}{n + 1}$, and $\dfrac{1}{n+1} \le \dfrac{1}{100}$ first happens at $n = 99$.`,
            R`Incorrect. The 100th term is the bound, so it's the first one you can leave out.`,
            R`Incorrect. After 9 terms the bound is only $\dfrac{1}{10}$.`,
            R`Incorrect. After 10 terms the bound is $\dfrac{1}{11}$. This would fit terms of $\dfrac{1}{n^2}$.`,
          ],
        ),
        q(
          R`A series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1} b_n$ has positive $b_n$ decreasing to 0. If $S_3 = 0.90$ and $b_4 = 0.06$, which must be true of its sum $S$?`,
          [
            R`$0.84 \le S \le 0.90$`,
            R`$0.90 \le S \le 0.96$`,
            R`$0.78 \le S \le 0.84$`,
            R`$0 \le S \le 0.06$`,
          ],
          [
            R`Correct. The fourth term is $-0.06$, so $S_4 = 0.84$, and $S$ lies between $S_4$ and $S_3$.`,
            R`Incorrect. The fourth term is negative, so the sum is below $S_3$, not above it.`,
            R`Incorrect. $S_4 = 0.84$, and the fifth term is positive, so $S$ is above $0.84$.`,
            R`Incorrect. $0.06$ bounds the error $\lvert S - S_3 \rvert$, not the sum.`,
          ],
        ),
      ],
      revisit: R`Error after $n$ terms $\le$ size of term $n + 1$. Only for series that pass the alternating series test. The sign of the first omitted term tells you if $S_n$ is too low (positive) or too high (negative).`,
    },
    {
      id: '10.11',
      ced: 'LIM-8.A.1–8.B.1',
      title: 'Taylor Polynomials',
      minutes: 8,
      summary: R`A Taylor polynomial matches a function's value and derivatives at one point, $x = a$. The coefficient of $(x - a)^n$ is $\frac{f^{(n)}(a)}{n!}$. Near $a$, the polynomial is a good estimate of $f$, and usually better with a higher degree.`,
      body: R`### Match the derivatives
A tangent line matches $f(a)$ and $f'(a)$. Add a term to match $f''(a)$, another for $f'''(a)$, and so on. The **$n$th-degree Taylor polynomial about $x = a$** has terms

$$\frac{f^{(k)}(a)}{k!}(x - a)^k, \quad k = 0, 1, \dots, n.$$

Written out to degree 2, that is

$$f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2.$$

When $a = 0$ it's also called a **Maclaurin polynomial**.

${steps({
  title: 'f(2) = 3, f′(2) = −1, f″(2) = 4, f‴(2) = 6. Estimate f(2.1).',
  steps: [
    { title: 'Coefficients', body: R`$f(2) = 3$, $f'(2) = -1$, $\dfrac{f''(2)}{2!} = 2$ and $\dfrac{f'''(2)}{3!} = 1$` },
    { title: 'Third-degree polynomial', body: R`$P_3(x) = 3 - (x - 2) + 2(x - 2)^2 + (x - 2)^3$` },
    { title: 'Evaluate at 2.1', body: R`$P_3(2.1) = 3 - 0.1 + 0.02 + 0.001$` },
  ],
  answer: R`$f(2.1) \approx 2.921$`,
})}

Write $\approx$, not $=$, between $f(2.1)$ and the estimate. Graders take off a point for a false equals sign.

### Reading one backwards
If you're given the polynomial, multiply by the factorial to get the derivative: $f^{(n)}(a) = n! \cdot (\text{coefficient of } (x - a)^n)$.

In the simulation, set $\sin x$ and raise the degree. The polynomial hugs the curve over a wider and wider interval, always starting from the center.`,
      blocks: [{ type: 'sim', sim: 'series-lab', props: { preset: 'sin' } }],
      precheck: q(
        R`What is the second-degree Taylor polynomial for $f(x) = \ln x$ about $x = 1$?`,
        [
          R`$(x - 1) - \dfrac{(x - 1)^2}{2}$`,
          R`$(x - 1) - (x - 1)^2$`,
          R`$(x - 1) + \dfrac{(x - 1)^2}{2}$`,
          R`$x - \dfrac{x^2}{2}$`,
        ],
        [
          R`Correct. $f(1) = 0$, $f'(1) = 1$ and $f''(1) = -1$, so the last coefficient is $\dfrac{-1}{2!}$.`,
          R`Incorrect. This forgets to divide $f''(1)$ by $2!$.`,
          R`Incorrect. $f''(x) = -\dfrac{1}{x^2}$, so $f''(1)$ is negative.`,
          R`Incorrect. A polynomial about $x = 1$ uses powers of $(x - 1)$.`,
        ],
      ),
      checkpoints: [
        q(
          R`The third-degree Taylor polynomial for $f$ about $x = 1$ is $5 - 2(x-1) + 3(x-1)^2 - 4(x-1)^3$. What is $f'''(1)$?`,
          [R`$-24$`, R`$-4$`, R`$-12$`, R`$-\dfrac{2}{3}$`],
          [
            R`Correct. $\dfrac{f'''(1)}{3!} = -4$, so $f'''(1) = -24$.`,
            R`Incorrect. This is the coefficient. Multiply it by $3! = 6$.`,
            R`Incorrect. This multiplies by 3 instead of $3! = 6$.`,
            R`Incorrect. This divides by $3!$ a second time. The coefficient has already been divided.`,
          ],
        ),
        q(
          R`The second-degree Taylor polynomial for $f$ about $x = 0$ is $4 - 3x^2$. What can you conclude about $f$ at $x = 0$?`,
          ['It has a relative maximum', 'It has a relative minimum', 'It has a point of inflection', 'It has a slope of −3'],
          [
            R`Correct. There is no $x$ term, so $f'(0) = 0$, and $f''(0) = 2!(-3) = -6 < 0$.`,
            R`Incorrect. $f''(0) = -6$ is negative, so the curve is concave down there.`,
            R`Incorrect. $f''(0) = -6$, and an inflection point with a second derivative needs $f''(0) = 0$.`,
            R`Incorrect. $-3$ is the coefficient of $x^2$. The coefficient of $x$ is 0, so $f'(0) = 0$.`,
          ],
        ),
      ],
      revisit: R`Coefficient of $(x - a)^n$ is $\frac{f^{(n)}(a)}{n!}$. Going backwards, multiply by $n!$. Keep powers of $(x - a)$, and write $f(x) \approx P_n(x)$.`,
    },
    {
      id: '10.12',
      ced: 'LIM-8.C.1–8.C.2',
      title: 'Lagrange Error Bound',
      minutes: 8,
      summary: R`The error of an $n$th-degree Taylor polynomial is at most $\frac{M}{(n+1)!}\lvert x - a \rvert^{n+1}$, where $M$ is at least as big as $\lvert f^{(n+1)} \rvert$ everywhere between $a$ and $x$.`,
      body: R`### The next term, with the worst-case derivative
If $P_n$ is the $n$th-degree Taylor polynomial for $f$ about $a$, then

$$\lvert f(x) - P_n(x) \rvert \le \frac{M}{(n+1)!}\lvert x - a \rvert^{n+1}$$

It looks like the next term of the polynomial, with one change: instead of $f^{(n+1)}(a)$ you use $M$, a number with $\lvert f^{(n+1)} \rvert \le M$ **on the whole interval from $a$ to $x$**.

### Finding M
- The question may give it, for example "$\lvert f^{(4)}(x) \rvert \le 5$ for $0 \le x \le 1$".
- For $\sin x$ and $\cos x$, use $M = 1$. No derivative is ever larger.
- For an increasing derivative such as $e^x$, use its value at the far end, rounded **up**.

${steps({
  title: 'Bound the error when x − x³/6 is used for sin(0.5).',
  steps: [
    { title: 'Degree and center', body: R`$n = 3$ and $a = 0$, so use the 4th derivative` },
    { title: 'Choose M', body: R`The 4th derivative of $\sin x$ is $\sin x$, and $\lvert \sin x \rvert \le 1$, so $M = 1$` },
    { title: 'Substitute', body: R`$\dfrac{1}{4!}(0.5)^4 = \dfrac{0.0625}{24}$` },
  ],
  answer: R`The error is at most about $0.0026$. (The actual error is about $0.00026$.)`,
})}

### Which error bound?
If plugging in $x$ gives an **alternating series** whose terms shrink to 0, you can use the next term instead. For this example that gives $\dfrac{(0.5)^5}{120} \approx 0.00026$, which is tighter. If the series doesn't alternate, as with $e^{0.5}$, you need Lagrange.`,
      blocks: [],
      precheck: q(
        R`A third-degree Taylor polynomial about $x = a$ is used to estimate $f(x)$. What do you need in order to find $M$ for the Lagrange error bound?`,
        [
          R`The largest $\lvert f^{(4)} \rvert$ between $a$ and $x$`,
          R`The largest $\lvert f''' \rvert$ between $a$ and $x$`,
          R`The value of $f^{(4)}(a)$ only`,
          R`The exact value of $f(x)$`,
        ],
        [
          'Correct. The bound uses the derivative one order past the degree, at its worst on the interval.',
          'Incorrect. The third derivative is already used in the polynomial. The error comes from the next one.',
          R`Incorrect. The fourth derivative may be larger elsewhere between $a$ and $x$, and $M$ has to cover that.`,
          R`Incorrect. If you knew $f(x)$ exactly, you wouldn't need an estimate or a bound.`,
        ],
      ),
      checkpoints: [
        q(
          R`$P_2$ is the second-degree Taylor polynomial for $f$ about $x = 1$, and $\lvert f'''(x) \rvert \le 12$ for $1 \le x \le 1.5$. What is the Lagrange error bound for $P_2(1.5)$?`,
          [R`$0.25$`, R`$1.5$`, R`$0.75$`, R`$6.75$`],
          [
            R`Correct. $\dfrac{12}{3!}(0.5)^3 = 2(0.125) = 0.25$.`,
            R`Incorrect. This leaves out the $3!$.`,
            R`Incorrect. This divides by $2!$. The factorial is $(n + 1)! = 3!$.`,
            R`Incorrect. This uses $(1.5)^3$. The power is of the distance $\lvert x - a \rvert = 0.5$.`,
          ],
        ),
        q(
          R`A Maclaurin polynomial for $e^x$ is used to estimate $e^{0.5}$. Which is a valid choice of $M$ in the Lagrange error bound?`,
          [R`$2$`, R`$1$`, R`$0.5$`, R`$1.5$`],
          [
            R`Correct. Every derivative is $e^x$, and its largest value on $[0, 0.5]$ is $e^{0.5} \approx 1.65$, which is less than 2.`,
            R`Incorrect. This is $e^0$, the smallest value on the interval.`,
            R`Incorrect. This is $x$. $M$ has to bound the derivative $e^x$, which is at least 1 here.`,
            R`Incorrect. $e^{0.5} \approx 1.65$ is larger than $1.5$, so this isn't an upper bound.`,
          ],
        ),
      ],
      revisit: R`Error $\le \frac{M}{(n+1)!}\lvert x - a \rvert^{n+1}$. $M$ bounds $\lvert f^{(n+1)} \rvert$ on the whole interval, not just at $a$. Use 1 for sine and cosine. The distance is $\lvert x - a \rvert$, not $x$.`,
    },
    {
      id: '10.13',
      ced: 'LIM-8.D.1–8.D.6',
      title: 'Radius and Interval of Convergence',
      minutes: 9,
      summary: R`A power series $\sum a_n(x - r)^n$ converges at its center and possibly out to a distance $R$ on either side. Use the ratio test to find $R$, then test each endpoint separately, because the ratio test says nothing there.`,
      body: R`### A series with x in it
A **power series** centered at $r$ is $\sum a_n (x - r)^n$. Whether it converges depends on $x$. There are three possibilities:

- It converges **only at the center** (radius $0$).
- It converges for **all real $x$** (infinite radius).
- It converges within a distance $R$ of the center and diverges beyond it.

### Finding the interval
1. Take $\lim \left\lvert \dfrac{a_{n+1}}{a_n} \right\rvert$ of the whole term, including the power of $x$.
2. Solve limit $< 1$. This gives the radius and an open interval.
3. Plug in **each endpoint** and test the series of numbers you get.

${steps({
  title: 'Find the interval of convergence of (x − 2)ⁿ/(n·3ⁿ), from n = 1.',
  steps: [
    { title: 'Ratio test', body: R`$\left\lvert \dfrac{(x-2)^{n+1}}{(n+1)3^{n+1}} \cdot \dfrac{n\,3^n}{(x-2)^n} \right\rvert \to \dfrac{\lvert x - 2 \rvert}{3}$` },
    { title: 'Solve', body: R`$\lvert x - 2 \rvert < 3$, so $R = 3$ and $-1 < x < 5$` },
    { title: 'Endpoint x = 5', body: R`$\sum \dfrac{3^n}{n\,3^n} = \sum \dfrac{1}{n}$ diverges` },
    { title: 'Endpoint x = −1', body: R`$\sum \dfrac{(-3)^n}{n\,3^n} = \sum \dfrac{(-1)^n}{n}$ converges` },
  ],
  answer: R`$-1 \le x < 5$`,
})}

Leaving out the endpoint tests is the most common way to lose points here.

### Two facts to know
- Differentiating or integrating a power series term by term **doesn't change the radius**. It can change what happens at the endpoints.
- If a power series has a positive radius, it's the Taylor series of the function it converges to.

In the simulation, put $x$ just inside and then just outside the interval for $\dfrac{1}{1 - x}$, and raise the degree each time.`,
      blocks: [{ type: 'sim', sim: 'series-lab', props: { preset: 'geo' } }],
      precheck: q(
        R`The ratio test on a power series gives the limit $\dfrac{\lvert x - 4 \rvert}{2}$. Where must the series converge?`,
        [R`For $2 < x < 6$`, R`For $-2 < x < 2$`, R`For $3.5 < x < 4.5$`, R`For all real $x$`],
        [
          R`Correct. $\dfrac{\lvert x - 4 \rvert}{2} < 1$ means $\lvert x - 4 \rvert < 2$: a radius of 2 around 4.`,
          R`Incorrect. The radius is 2, but the interval is centered at 4, not 0.`,
          R`Incorrect. This solves $\lvert x - 4 \rvert < \dfrac{1}{2}$. Multiply by 2 instead of dividing.`,
          R`Incorrect. That needs a limit below 1 for every $x$, such as a limit of 0.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the interval of convergence of $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n^2}$?`,
          [R`$-1 \le x \le 1$`, R`$-1 < x < 1$`, R`$-1 \le x < 1$`, R`$-1 < x \le 1$`],
          [
            R`Correct. The radius is 1. At $x = 1$ it is $\sum \dfrac{1}{n^2}$, and at $x = -1$ the absolute values are the same, so both converge.`,
            'Incorrect. The ratio test gives this open interval, but you still have to test the endpoints, and both converge.',
            R`Incorrect. This would be right for $\sum \dfrac{x^n}{n}$. Here $x = 1$ gives $p = 2$, which converges.`,
            R`Incorrect. At $x = -1$ the series is $\sum \dfrac{(-1)^n}{n^2}$, which converges absolutely.`,
          ],
        ),
        q(
          R`A power series centered at $x = 3$ converges at $x = 7$. At which value must it also converge?`,
          [R`$x = 0$`, R`$x = -1$`, R`$x = 8$`, R`$x = -2$`],
          [
            R`Correct. The radius is at least 4, and 0 is only 3 away from the center.`,
            R`Incorrect. $-1$ is exactly 4 from the center. It could be an endpoint where the series diverges.`,
            R`Incorrect. 8 is 5 from the center, which may be beyond the radius.`,
            R`Incorrect. $-2$ is 5 from the center, which may be beyond the radius.`,
          ],
        ),
      ],
      revisit: R`Ratio test, set the limit $< 1$, solve for $\lvert x - r \rvert < R$. Then test both endpoints as ordinary series. Term-by-term derivatives and integrals keep the same radius.`,
    },
    {
      id: '10.14',
      ced: 'LIM-8.E.1, LIM-8.F.1–8.F.2',
      title: 'Taylor and Maclaurin Series',
      minutes: 8,
      summary: R`Let the Taylor polynomial run forever and you get the Taylor series. Four Maclaurin series are worth memorizing: $e^x$, $\sin x$, $\cos x$ and $\frac{1}{1-x}$. Most others come from substituting into these.`,
      body: R`### From polynomial to series
The **Taylor series** of $f$ about $a$ is

$$\sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

Each Taylor polynomial is one of its partial sums. With $a = 0$ it's a **Maclaurin series**.

### Four to memorize
$$e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \cdots$$

$$\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{3!} + \cdots$$

$$\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \cdots$$

$$\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n = 1 + x + x^2 + \cdots$$

The first three converge for all real $x$. The last is geometric, so it needs $-1 < x < 1$. They aren't on a formula sheet.

Sine is odd and has only odd powers. Cosine is even and has only even powers.

### Substitute instead of differentiating

${steps({
  title: 'Find the first three nonzero terms of the Maclaurin series for x cos(3x).',
  steps: [
    { title: 'Start from cos u', body: R`$1 - \dfrac{u^2}{2!} + \dfrac{u^4}{4!} - \cdots$` },
    { title: 'Let u = 3x', body: R`$1 - \dfrac{9x^2}{2} + \dfrac{81x^4}{24} - \cdots$` },
    { title: 'Multiply by x', body: R`$x - \dfrac{9x^3}{2} + \dfrac{27x^5}{8} - \cdots$` },
  ],
  answer: R`$x - \dfrac{9}{2}x^3 + \dfrac{27}{8}x^5$`,
})}

### Recognizing a sum
It also works backwards. $\sum\limits_{n=0}^{\infty} \dfrac{2^n}{n!}$ is the series for $e^x$ at $x = 2$, so it equals $e^2$.`,
      blocks: [],
      precheck: q(
        R`Which is the Maclaurin series for $\cos x$?`,
        [
          R`$\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}$`,
          R`$\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}$`,
          R`$\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{n}}{n!}$`,
          R`$\displaystyle\sum_{n=0}^{\infty} (-1)^n x^{2n}$`,
        ],
        [
          R`Correct. Cosine is even, so it has only even powers, starting with 1.`,
          R`Incorrect. Odd powers belong to $\sin x$.`,
          R`Incorrect. This is $e^{-x}$: the series for $e^x$ with $-x$ substituted.`,
          R`Incorrect. Without factorials it is geometric, and equals $\dfrac{1}{1 + x^2}$.`,
        ],
      ),
      checkpoints: [
        q(
          R`What is the coefficient of $x^3$ in the Maclaurin series for $e^{-2x}$?`,
          [R`$-\dfrac{4}{3}$`, R`$\dfrac{4}{3}$`, R`$-8$`, R`$-\dfrac{1}{3}$`],
          [
            R`Correct. The term is $\dfrac{(-2x)^3}{3!} = -\dfrac{8x^3}{6}$.`,
            R`Incorrect. $(-2)^3$ is negative.`,
            R`Incorrect. This leaves out the $3!$ in the denominator.`,
            R`Incorrect. This cubes $x$ but not the $-2$.`,
          ],
        ),
        q(
          R`What is the sum of $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n \pi^{2n}}{(2n)!}$?`,
          [R`$-1$`, R`$0$`, R`$1$`, R`$e^{-\pi}$`],
          [
            R`Correct. This is the series for $\cos x$ at $x = \pi$, and $\cos\pi = -1$.`,
            R`Incorrect. This is $\sin\pi$, whose series has odd powers.`,
            R`Incorrect. This is only the first term, or $\cos 0$.`,
            R`Incorrect. $e^{-\pi}$ would have every power of $\pi$, not just the even ones.`,
          ],
        ),
      ],
      revisit: R`Memorize $e^x$, $\sin x$, $\cos x$, $\frac{1}{1-x}$. Sine: odd powers. Cosine: even powers. Substitute for new functions, and raise the whole substitution to the power, constant included.`,
    },
    {
      id: '10.15',
      ced: 'LIM-8.G.1',
      title: 'Representing Functions as Power Series',
      minutes: 8,
      summary: R`Build new series from known ones by substituting, multiplying by a power of $x$, or differentiating and integrating term by term. This is how you get series for $\ln(1+x)$ and $\arctan x$, and estimates for integrals you can't do by hand.`,
      body: R`### Geometric series in disguise
Match the function to $\dfrac{1}{1 - u}$. For example, $\dfrac{1}{1 + x^2} = \dfrac{1}{1 - (-x^2)}$, so

$$\frac{1}{1 + x^2} = 1 - x^2 + x^4 - \cdots, \quad \lvert x \rvert < 1.$$

### Differentiate or integrate term by term
Integrate the series above and use $\arctan 0 = 0$ to find the constant:

$$\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$$

In the same way, integrating $\dfrac{1}{1 + x}$ gives

$$\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$$

Notice there are **no factorials** in either one. They come from a geometric series, not from $e^x$ or sine.

### Integrals with no antiderivative formula

${steps({
  title: 'Use two terms to estimate the integral of sin(x²) from 0 to 1, and bound the error.',
  steps: [
    { title: 'Substitute x² into the sine series', body: R`$x^2 - \dfrac{x^6}{3!} + \dfrac{x^{10}}{5!} - \cdots$` },
    { title: 'Integrate from 0 to 1', body: R`$\dfrac{1}{3} - \dfrac{1}{7 \cdot 6} + \dfrac{1}{11 \cdot 120} - \cdots$` },
    { title: 'Keep two terms', body: R`$\dfrac{1}{3} - \dfrac{1}{42} = \dfrac{13}{42}$` },
    { title: 'Alternating, terms shrinking to 0', body: R`The error is at most the next term, $\dfrac{1}{1320}$` },
  ],
  answer: R`About $\dfrac{13}{42} \approx 0.3095$, within $\dfrac{1}{1320} \approx 0.0008$.`,
})}

When a question asks for a **general term**, check it against the first few terms you wrote. The usual mistakes are the sign pattern and starting $n$ at the wrong number.`,
      blocks: [],
      precheck: q(
        R`What are the first three nonzero terms of the Maclaurin series for $\dfrac{1}{1 + x^3}$?`,
        [R`$1 - x^3 + x^6$`, R`$1 + x^3 + x^6$`, R`$1 - x^3 - x^6$`, R`$1 - \dfrac{x^3}{3!} + \dfrac{x^6}{6!}$`],
        [
          R`Correct. Substitute $-x^3$ into $1 + u + u^2$. The square makes the third term positive.`,
          R`Incorrect. This is $\dfrac{1}{1 - x^3}$. The plus sign means substituting $-x^3$.`,
          R`Incorrect. $(-x^3)^2 = x^6$ is positive, so the signs alternate.`,
          R`Incorrect. Geometric series have no factorials.`,
        ],
      ),
      checkpoints: [
        q(
          R`If $f(x) = \displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$ for $-1 < x < 1$, what is $f'(x)$?`,
          [R`$\dfrac{1}{1 - x}$`, R`$\dfrac{x}{1 - x}$`, R`$\dfrac{1}{(1 - x)^2}$`, R`$e^x$`],
          [
            R`Correct. Term by term, $f'(x) = \sum\limits_{n=1}^{\infty} x^{n-1} = 1 + x + x^2 + \cdots$.`,
            R`Incorrect. This is $x + x^2 + \cdots$. Differentiating $\dfrac{x^n}{n}$ gives $x^{n-1}$, so the first term is 1.`,
            R`Incorrect. This is the derivative of $\dfrac{1}{1 - x}$, one step too many.`,
            R`Incorrect. The series for $e^x$ has factorials. Here they're only $n$, which the derivative cancels.`,
          ],
        ),
        q(
          R`What are the first two nonzero terms of the Maclaurin series for $g(x) = \displaystyle\int_0^x e^{-t^2}\,dt$?`,
          [R`$x - \dfrac{x^3}{3}$`, R`$1 - x^2$`, R`$x + \dfrac{x^3}{3}$`, R`$x - \dfrac{x^3}{6}$`],
          [
            R`Correct. $e^{-t^2} = 1 - t^2 + \cdots$, and integrating from 0 to $x$ gives $x - \dfrac{x^3}{3}$.`,
            R`Incorrect. This is the series for $e^{-x^2}$, before integrating.`,
            R`Incorrect. Substituting $-t^2$ into $e^u$ makes the second term negative.`,
            R`Incorrect. This is the series for $\sin x$.`,
          ],
        ),
      ],
      revisit: R`Substitute into a known series, or differentiate or integrate it term by term. $\ln(1+x)$ and $\arctan x$ come from geometric series, so they have no factorials. If the result alternates, the next term bounds the error.`,
    },
  ],
};

export default pack;
