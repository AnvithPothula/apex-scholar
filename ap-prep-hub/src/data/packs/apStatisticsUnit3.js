/**
 * AP Statistics Unit 3: Inference for Categorical Data: Proportions — study pack.
 *
 * Written against the revised AP Statistics CED (effective Fall 2026, topics
 * 3.1–3.15). The 2026 framework puts all inference for categorical data in
 * this unit: one- and two-sample z-procedures for proportions and the
 * chi-square tests for homogeneity and independence (no goodness-of-fit test
 * is listed). Conditions follow the CED's wording: randomization, the 10%
 * condition (dropped for randomized experiments), observed successes and
 * failures of at least 10 for intervals, expected counts of at least 10 for
 * tests (pooled for two samples), and chi-square expected counts greater
 * than 5. Notation: p̂, z*, H₀/Hₐ, α, p_c for the combined proportion,
 * df = (rows − 1)(columns − 1). All data sets are invented for practice.
 *
 * The confidence-interval and errors-and-power simulations are Apex
 * components modeled on the confidence-level simulator, CI construction and
 * Type I/II error MicroSims in Dan McCreary's "Statistics" (CC BY-NC-SA 4.0);
 * see `credits`. The text is written from the CED. Every number was
 * recomputed.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-statistics/unit-3',
  subject: 'AP Statistics',
  unit: 'Unit 3: Inference for Categorical Data: Proportions',
  examWeight: '15–25% of the exam',
  intro:
    'A sample proportion is a guess at a population proportion, and this unit makes that guess honest. You will build ' +
    'confidence intervals, run significance tests for one and two proportions, weigh the two kinds of error, and finish with ' +
    'chi-square tests for two-way tables. Every procedure has the same bones: name it, check conditions, calculate, conclude in context.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Statistics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/statistics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The confidence-interval and errors-and-power simulations are rebuilt from its confidence-level, CI construction and Type I/II error MicroSims.',
    },
  ],
  sections: [
    {
      id: '3.1–3.2',
      ced: '3.1.A–3.2.C',
      title: 'Estimators and Sampling Distributions for Sample Proportions',
      minutes: 9,
      summary:
        'A sample proportion $\\hat{p}$ estimates the population proportion p, and it is unbiased: on average it neither over- nor ' +
        'underestimates p. Its sampling distribution has mean p and standard deviation √(p(1 − p)/n), and it is approximately ' +
        'normal when np and n(1 − p) are both at least 10.',
      body: String.raw`### Point estimates
A **statistic** computed from a sample is a **point estimator** of the matching population **parameter**: $\hat{p}$ estimates $p$, $\bar{x}$ estimates $\mu$.

An estimator is **unbiased** if, on average over all possible samples, it neither underestimates nor overestimates the parameter. The center of its sampling distribution sits on the parameter. $\hat{p}$ is unbiased for $p$. A biased estimator's sampling distribution is centered somewhere else, no matter how large the samples.

### The sampling distribution of $\hat{p}$
Take every possible random sample of size $n$ from a population with proportion $p$ and compute $\hat{p}$ for each. When the sampled values are independent, those $\hat{p}$ values have:

$$\mu_{\hat{p}} = p$$

$$\sigma_{\hat{p}} = \sqrt{\frac{p(1-p)}{n}}$$

Larger samples give a smaller spread, but you need **four times** the sample size to halve it, because $n$ sits under a square root.

### Conditions
- **Randomization**: the data come from a random sample.
- **10% condition**: when sampling without replacement, $n \le 10\%$ of the population size $N$, so the draws are close to independent.
- **Large counts**: $np \ge 10$ and $n(1-p) \ge 10$ (expected successes and failures). Then the sampling distribution of $\hat{p}$ is approximately normal.

Interpret means, standard deviations and probabilities **in the context of the population**.

${steps({
  title: '30% of a large school walks to school. In a random sample of 80, how likely is $\\hat{p}$ ≥ 0.40?',
  steps: [
    { title: 'Check conditions', body: 'Random sample. The school has well over $10(80) = 800$ students. $np = 24$ and $n(1-p) = 56$ are both at least 10, so $\\hat{p}$ is approximately normal.' },
    { title: 'Mean and SD', body: '$\\mu_{\\hat{p}} = 0.30$ and $\\sigma_{\\hat{p}} = \\sqrt{\\dfrac{(0.30)(0.70)}{80}} \\approx 0.0512$' },
    { title: 'Standardize', body: '$z = \\dfrac{0.40 - 0.30}{0.0512} \\approx 1.95$' },
    { title: 'Probability', body: '$P(Z \\ge 1.95) \\approx 0.026$. About 2.6% of random samples of 80 students would have at least 40% walkers.' },
  ],
  answer: 'About 0.026',
})}`,
      blocks: [],
      precheck: {
        question: String.raw`In a city, 40% of adults own a bike. For random samples of 150 adults, what is the standard deviation of $\hat{p}$?`,
        choices: ['0.040', '0.0016', '0.40', '0.24'],
        answer: 0,
        explanations: [
          String.raw`Correct. $\sqrt{(0.40)(0.60)/150} = \sqrt{0.0016} = 0.040$.`,
          'Incorrect. 0.0016 is the variance; take its square root for the standard deviation.',
          'Incorrect. 0.40 is the mean of the sampling distribution, not its spread.',
          String.raw`Incorrect. $p(1-p) = 0.24$ still has to be divided by $n$ and square-rooted.`,
        ],
      },
      checkpoints: [
        {
          question: 'A researcher wants the standard deviation of $\\hat{p}$ to be half as large as it is with n = 200. What sample size does she need?',
          choices: ['800', '400', '100', '283'],
          answer: 0,
          explanations: [
            'Correct. The SD is proportional to 1/√n, so halving it takes 4 times the sample size: 4 × 200 = 800.',
            'Incorrect. Doubling n divides the SD by √2 ≈ 1.41, not by 2.',
            'Incorrect. A smaller sample makes the SD larger.',
            'Incorrect. 283 ≈ 200√2 would shrink the SD by only about 16%.',
          ],
        },
        {
          question: 'Which situation fails the large counts condition for the sampling distribution of $\\hat{p}$ to be approximately normal?',
          choices: [
            'p = 0.03 and n = 200',
            'p = 0.50 and n = 40',
            'p = 0.90 and n = 150',
            'p = 0.20 and n = 60',
          ],
          answer: 0,
          explanations: [
            'Correct. np = 6, which is under 10, so the distribution of $\\hat{p}$ is still noticeably skewed.',
            'Incorrect. np = 20 and n(1 − p) = 20 are both at least 10.',
            'Incorrect. np = 135 and n(1 − p) = 15 are both at least 10.',
            'Incorrect. np = 12 and n(1 − p) = 48 are both at least 10.',
          ],
        },
      ],
      revisit:
        '$\\hat{p}$ is unbiased for p. Its sampling distribution: mean p, SD √(p(1 − p)/n), approximately normal when np ≥ 10 and n(1 − p) ≥ 10. ' +
        'Conditions: random sample, n ≤ 10% of N.',
    },
    {
      id: '3.3',
      ced: '3.3.A–3.3.D',
      title: 'Constructing a Confidence Interval for p',
      minutes: 9,
      summary:
        'A one-sample z-interval estimates a population proportion: $\\hat{p}$ ± z*√($\\hat{p}$(1 − $\\hat{p}$)/n). Check randomization, the 10% ' +
        'condition, and at least 10 observed successes and failures. The margin of error is z* times the standard error, and the ' +
        'formula can be solved for the sample size a given margin needs.',
      body: String.raw`### The procedure
To estimate one population proportion, use a **one-sample z-interval for a population proportion**. Define the parameter in context: the proportion, the response variable and the population (for example, "$p$ = the proportion of all U.S. teens who use a streaming service daily").

### Conditions
- **Randomization**: a random sample.
- **10% condition**: $n \le 10\%$ of $N$ when sampling without replacement.
- **Normality**: the **observed** successes $n\hat{p}$ and failures $n(1-\hat{p})$ are both at least 10. (We don't know $p$, so we use the sample.)

### The interval
An interval estimate is **point estimate ± margin of error**:

$$\hat{p} \pm z^* \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$

The **critical value** $z^*$ bounds the middle C% of the standard normal distribution: 1.645 for 90%, 1.960 for 95%, 2.576 for 99%.

The **standard error** estimates the standard deviation of the statistic using sample data. It measures how far $\hat{p}$ typically lands from $p$:

$$SE_{\hat{p}} = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$

The **margin of error** is half the interval's width: $z^*$ times the standard error.

${steps({
  title: 'In a random sample of 500 U.S. teens, 340 use a streaming service daily. Build a 95% confidence interval.',
  steps: [
    { title: 'Name it and check', body: 'One-sample z-interval for $p$. Random sample; 500 is far less than 10% of all U.S. teens; 340 successes and 160 failures are both at least 10.' },
    { title: 'Point estimate', body: '$\\hat{p} = 340/500 = 0.68$' },
    { title: 'Standard error', body: '$SE = \\sqrt{\\dfrac{(0.68)(0.32)}{500}} \\approx 0.0209$' },
    { title: 'Margin of error', body: '$ME = 1.96(0.0209) \\approx 0.041$' },
    { title: 'Interval', body: '$0.68 \\pm 0.041$, or $(0.639, 0.721)$' },
  ],
  answer: '(0.639, 0.721)',
})}

### Choosing a sample size
Solve the margin of error for $n$:

$$n = \left(\frac{z^*}{ME}\right)^2 \hat{p}(1-\hat{p})$$

If there is no estimate of $\hat{p}$ yet, use $\hat{p} = 0.5$. It makes $\hat{p}(1-\hat{p})$ as large as possible, so the $n$ you get is enough whatever the true proportion. Always **round up**.

${steps({
  title: 'How many people must a poll survey for a 95% margin of error of at most 3 percentage points?',
  steps: [
    { title: 'Set up', body: 'No prior estimate, so use $\\hat{p} = 0.5$ with $z^* = 1.96$ and $ME = 0.03$.' },
    { title: 'Solve', body: '$n = \\left(\\dfrac{1.96}{0.03}\\right)^2 (0.5)(0.5) \\approx 1067.1$' },
    { title: 'Round up', body: '1,067 people would give a margin slightly over 0.03, so survey 1,068.' },
  ],
  answer: 'At least 1,068 people',
})}`,
      blocks: [],
      precheck: {
        question: 'A random sample of 200 voters finds 90 support a ballot measure. What is the 90% confidence interval for the proportion of all voters who support it?',
        choices: ['(0.392, 0.508)', '(0.381, 0.519)', '(0.415, 0.485)', '(0.359, 0.541)'],
        answer: 0,
        explanations: [
          'Correct. $\\hat{p}$ = 0.45, SE = √(0.45 × 0.55/200) ≈ 0.0352, and 0.45 ± 1.645(0.0352) = 0.45 ± 0.058.',
          'Incorrect. That uses z* = 1.96, the 95% critical value.',
          'Incorrect. That uses a margin of 1 standard error instead of z* standard errors.',
          'Incorrect. That uses z* = 2.576, the 99% critical value.',
        ],
      },
      checkpoints: [
        {
          question: 'Which condition check is correct for a one-sample z-interval for a proportion?',
          choices: [
            'The numbers of observed successes and failures in the sample are both at least 10',
            'The population is approximately normal',
            'The sample size is at least 30',
            'The expected counts np₀ and n(1 − p₀) are at least 10',
          ],
          answer: 0,
          explanations: [
            'Correct. For an interval there is no hypothesized p, so the check uses the sample: $n\\hat{p} \\ge 10$ and $n(1-\\hat{p}) \\ge 10$.',
            'Incorrect. The population is categorical (success or failure); it can\'t be normal. The normality condition is about counts.',
            'Incorrect. "n ≥ 30" is a rule of thumb for means, not the proportion condition.',
            'Incorrect. Expected counts from p₀ are the check for a significance test, where H₀ supplies p₀.',
          ],
        },
        {
          question: 'A school wants a 99% margin of error of 0.05 and has no idea of the proportion. What sample size does it need?',
          choices: ['664', '385', '663', '271'],
          answer: 0,
          explanations: [
            'Correct. (2.576/0.05)² × 0.25 ≈ 663.6, rounded up to 664.',
            'Incorrect. 385 uses z* = 1.96, the 95% value.',
            'Incorrect. Rounding 663.6 down leaves the margin slightly above 0.05. Always round up.',
            'Incorrect. 271 uses z* = 1.645, the 90% value.',
          ],
        },
      ],
      revisit:
        'One-sample z-interval: $\\hat{p}$ ± z*√($\\hat{p}$(1 − $\\hat{p}$)/n). Conditions: random, n ≤ 10% N, observed successes and failures ≥ 10. ' +
        'ME = z* × SE. Sample size: n = (z*/ME)² $\\hat{p}$(1 − $\\hat{p}$), with $\\hat{p}$ = 0.5 if unknown; round up.',
    },
    {
      id: '3.4',
      ced: '3.4.A–3.4.C',
      title: 'Interpreting a Confidence Interval for p',
      minutes: 8,
      summary:
        'Interpret the interval as "we are C% confident that the interval from a to b captures the true proportion of [population] ' +
        'who [response]." The confidence level is a long-run capture rate across repeated samples. Higher confidence widens the ' +
        'interval; larger samples narrow it, roughly in proportion to 1/√n.',
      body: String.raw`### Two different interpretations
Any one interval either captures $p$ or it doesn't. We can't know which.

- **The interval**: "We are 95% confident that the interval from 0.639 to 0.721 captures the true proportion of all U.S. teens who use a streaming service daily."
- **The confidence level**: "If we took many random samples of 500 teens and built a 95% interval from each, about 95% of those intervals would capture the true proportion."

Never say there is a 95% **probability** that $p$ is in this particular interval, and never describe 95% of the sample or the population.

### Using an interval to judge a claim
The interval lists the **plausible** values of $p$. A company claims that two-thirds of teens stream daily. Since $0.667$ is inside $(0.639, 0.721)$, the claim is plausible: the data give no convincing evidence against it. A claim of "half of teens" is outside the interval, so the data give convincing evidence against it.

### What changes the width
- **Higher confidence level**: larger $z^*$, larger margin of error, wider interval.
- **Larger sample size**: smaller standard error, narrower interval. Width is roughly proportional to $1/\sqrt{n}$, so quadrupling $n$ halves the width.

${graph({
  title: 'Margin of error vs sample size',
  x: [25, 1000], y: [0, 0.3],
  xLabel: 'sample size n', yLabel: 'margin of error',
  curves: [
    { expr: 'z * sqrt(q * (1 - q) / x)', label: 'your settings' },
    { expr: '1.96 * sqrt(0.25 / x)', label: '95%, proportion 0.5' },
  ],
  params: {
    z: { min: 1.645, max: 2.576, value: 1.96, step: 0.001, label: 'critical value z*' },
    q: { min: 0.05, max: 0.95, value: 0.5, step: 0.05, label: 'sample proportion' },
  },
})}

Drag $z^*$ up and the whole curve rises. Move $\hat{p}$ away from 0.5 and it drops: $\hat{p}(1-\hat{p})$ is largest at 0.5. Along any curve, going from $n = 100$ to $n = 400$ halves the margin.

Run the simulation below. With a small $n$ and $p$ near 0 or 1, the normality condition fails, and the capture rate falls below the stated confidence level.`,
      blocks: [
        { type: 'sim', sim: 'ci-lab' },
      ],
      precheck: {
        question: 'A 95% confidence interval for the proportion of a city\'s residents who recycle is (0.52, 0.60). Which interpretation is correct?',
        choices: [
          'We are 95% confident that the interval from 0.52 to 0.60 captures the true proportion of all city residents who recycle',
          'There is a 95% probability that the true proportion is between 0.52 and 0.60',
          '95% of city residents recycle between 52% and 60% of the time',
          '95% of samples will have a sample proportion between 0.52 and 0.60',
        ],
        answer: 0,
        explanations: [
          'Correct. It names the confidence level, the interval, the parameter and the population.',
          'Incorrect. Once computed, the interval either contains p or it doesn\'t; the 95% describes the method over many samples.',
          'Incorrect. The interval is about one proportion of residents, not how often each person recycles.',
          'Incorrect. Other samples would give different intervals centered at their own $\\hat{p}$; the interval estimates p.',
        ],
      },
      checkpoints: [
        {
          question: 'With the same data, a researcher switches from a 95% to a 90% confidence interval. What happens?',
          choices: [
            'The interval gets narrower because z* drops from 1.960 to 1.645',
            'The interval gets wider because the researcher is less confident',
            'The interval stays the same width but shifts left',
            'The standard error gets smaller',
          ],
          answer: 0,
          explanations: [
            'Correct. Lower confidence means a smaller critical value, a smaller margin of error and a narrower interval.',
            'Incorrect. Less confidence means a narrower interval: you can be less sure with a smaller net.',
            'Incorrect. The center is still $\\hat{p}$; only the margin of error changes.',
            'Incorrect. The standard error depends on $\\hat{p}$ and n only, not on the confidence level.',
          ],
        },
        {
          question: 'A 95% interval for the proportion of customers satisfied with a service is (0.71, 0.79). The manager claimed 80% are satisfied. What can you conclude?',
          choices: [
            'The interval gives convincing evidence against the claim, since 0.80 is not a plausible value',
            'The claim is plausible, since 0.80 is close to 0.79',
            'The claim is proven false',
            'Nothing, because the interval is about the sample, not the customers',
          ],
          answer: 0,
          explanations: [
            'Correct. 0.80 lies outside the interval of plausible values, so the data give convincing evidence the true proportion is not 0.80.',
            'Incorrect. "Close" doesn\'t count: a value outside the interval is not plausible at this confidence level.',
            'Incorrect. Statistical evidence is never proof; 5% of 95% intervals miss the truth.',
            'Incorrect. The interval estimates the population proportion, which is exactly what the claim is about.',
          ],
        },
      ],
      revisit:
        '"We are C% confident that (a, b) captures the true proportion of [population] who [response]." C% = long-run capture rate. ' +
        'Values inside are plausible. Higher C → wider; larger n → narrower (∝ 1/√n).',
    },
    {
      id: '3.5',
      ced: '3.5.A–3.5.C',
      title: 'Setting Up a Test for p',
      minutes: 7,
      summary:
        'A significance test decides whether data give convincing evidence about a parameter. The null hypothesis H₀: p = p₀ is ' +
        'the status quo; the alternative Hₐ (p > p₀, p < p₀ or p ≠ p₀) is the claim being tested. Conditions for a one-sample ' +
        'z-test use the expected counts np₀ and n(1 − p₀).',
      body: String.raw`### Hypotheses
A **hypothesis test** uses sample data to decide about a population parameter.

- The **null hypothesis** $H_0$ is assumed true unless the data give convincing evidence otherwise. It is the status quo and always contains equality.
- The **alternative hypothesis** $H_a$ is the researcher's claim, the one evidence is gathered for.

For a **one-sample z-test for a population proportion**:

$$H_0: p = p_0$$

and one of $H_a: p > p_0$ or $H_a: p < p_0$ (**one-sided**), or $H_a: p \ne p_0$ (**two-sided**). Choose the direction from the research question, **before** looking at the data. Hypotheses are always about the parameter $p$, never $\hat{p}$, and $p$ is defined in context.

### Conditions
- **Randomization**: a random sample.
- **10% condition**: $n \le 10\%$ of $N$ when sampling without replacement.
- **Normality**: the **expected** successes $np_0$ and failures $n(1-p_0)$ are at least 10. A test assumes $H_0$ is true, so it uses $p_0$, not $\hat{p}$.

### Example
Last year 25% of a city's adults rode the bus at least weekly. After new routes, the transit office wonders whether that proportion has gone **up**. Let $p$ = the proportion of all the city's adults who now ride weekly. The hypotheses are $H_0: p = 0.25$ and $H_a: p > 0.25$, chosen before any data are collected.`,
      blocks: [],
      precheck: {
        question: 'A coin maker suspects a coin is not fair. Which hypotheses fit?',
        choices: [
          'H₀: p = 0.5, Hₐ: p ≠ 0.5, where p is the long-run proportion of heads',
          'H₀: p ≠ 0.5, Hₐ: p = 0.5',
          'H₀: $\\hat{p}$ = 0.5, Hₐ: $\\hat{p}$ ≠ 0.5',
          'H₀: p = 0.5, Hₐ: p > 0.5',
        ],
        answer: 0,
        explanations: [
          'Correct. "Not fair" could go either way, so the alternative is two-sided, and the null states equality.',
          'Incorrect. The null hypothesis must contain the equality; the claim being tested goes in Hₐ.',
          'Incorrect. Hypotheses are about the parameter p, not the sample statistic $\\hat{p}$.',
          'Incorrect. "Not fair" doesn\'t say which way, so a one-sided alternative misses half the claim.',
        ],
      },
      checkpoints: [
        {
          question: 'A test of H₀: p = 0.04 uses a random sample of 200. Why is the normality condition a problem?',
          choices: [
            'The expected number of successes, 200(0.04) = 8, is less than 10',
            'The sample is less than 10% of the population',
            'The observed number of successes must be exactly 10',
            'The population isn\'t known to be normal',
          ],
          answer: 0,
          explanations: [
            'Correct. Tests check np₀ ≥ 10 and n(1 − p₀) ≥ 10; np₀ = 8 fails.',
            'Incorrect. Being under 10% of the population is what the 10% condition requires.',
            'Incorrect. The counts must be at least 10, not exactly 10.',
            'Incorrect. Proportion procedures check counts, not the shape of the population.',
          ],
        },
        {
          question: 'A school claims that fewer than 15% of its students are late each week. What is the alternative hypothesis?',
          choices: ['Hₐ: p < 0.15', 'Hₐ: p > 0.15', 'Hₐ: p ≠ 0.15', 'Hₐ: p = 0.15'],
          answer: 0,
          explanations: [
            'Correct. The claim being supported ("fewer than 15%") is the alternative.',
            'Incorrect. That reverses the direction of the claim.',
            'Incorrect. The claim names a direction, so the test is one-sided.',
            'Incorrect. Equality belongs in the null hypothesis.',
          ],
        },
      ],
      revisit:
        'H₀: p = p₀ (status quo, equality). Hₐ: p > p₀, p < p₀ or p ≠ p₀ (the claim), set before seeing data, about p not $\\hat{p}$. ' +
        'Conditions: random, n ≤ 10% N, np₀ ≥ 10 and n(1 − p₀) ≥ 10.',
    },
    {
      id: '3.6–3.7',
      ced: '3.6.A; 3.7.A–3.7.B',
      title: 'p-Values and Carrying Out a Test for p',
      minutes: 10,
      summary:
        'The test statistic z = ($\\hat{p}$ − p₀)/√(p₀(1 − p₀)/n) measures how far the sample lands from H₀. The p-value is the ' +
        'probability, assuming H₀ is true, of a result at least that extreme in the direction of Hₐ. If p-value ≤ α, reject H₀; ' +
        'otherwise fail to reject. A test never proves H₀.',
      body: String.raw`### The test statistic
Assuming $H_0$ is true, standardize $\hat{p}$ using $p_0$:

$$z = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}$$

When $H_0$ is true, $z$ follows the standard normal distribution: this is the **null distribution**.

### The p-value
The **p-value** is the probability of getting a test statistic **as extreme or more extreme** than the one observed, in the direction of $H_a$, **assuming $H_0$ is true**.
- $H_a: p > p_0$: the area at or above $z$.
- $H_a: p < p_0$: the area at or below $z$.
- $H_a: p \ne p_0$: both tails, the area beyond $-\lvert z \rvert$ plus the area beyond $\lvert z \rvert$.

With a simulated null distribution, the p-value is the proportion of simulated values that are as extreme or more extreme.

A **small** p-value means the result would be unusual if $H_0$ were true, which is evidence for $H_a$. A p-value that is **not small** is not evidence for $H_0$; it only means the data aren't convincing.

### The decision
The **significance level** $\alpha$ is chosen before collecting data. Compare explicitly:
- p-value $\le \alpha$: **reject** $H_0$. There is convincing evidence for $H_a$.
- p-value $> \alpha$: **fail to reject** $H_0$. There is not convincing evidence for $H_a$.

You can never "accept" or prove $H_0$. Write the conclusion in context, about the parameter, in terms of $H_a$, without definite language: "convincing evidence that…", not "proves that…".

${steps({
  title: 'Bus riders: a random sample of 400 adults has 120 weekly riders. Test H₀: p = 0.25 vs Hₐ: p > 0.25 at α = 0.05.',
  steps: [
    { title: 'Conditions', body: 'Random sample; 400 is less than 10% of the city\'s adults; $np_0 = 100$ and $n{(1-p_0)} = 300$ are both at least 10.' },
    { title: 'Statistic', body: '$\\hat{p} = 0.30$. Under $H_0$ the standard error is $\\sqrt{(0.25)(0.75)/400} \\approx 0.02165$, so $z = \\dfrac{0.30 - 0.25}{0.02165} \\approx 2.31$.' },
    { title: 'p-value', body: '$P(Z \\ge 2.31) \\approx 0.0105$' },
    { title: 'Decide', body: 'Since $0.0105 \\le 0.05$, reject $H_0$.' },
    { title: 'Conclude in context', body: 'There is convincing evidence that the proportion of all the city\'s adults who ride the bus weekly is now greater than 0.25.' },
  ],
  answer: 'z ≈ 2.31, p-value ≈ 0.0105: reject H₀',
})}

Interpreting that p-value: "Assuming the true proportion of weekly riders is still 0.25, there is about a 1.05% probability of getting a sample proportion of 0.30 or higher in a random sample of 400 adults."`,
      blocks: [],
      precheck: {
        question: 'A test of H₀: p = 0.5 vs Hₐ: p ≠ 0.5 gives z = −1.80. What is the p-value?',
        choices: ['0.072', '0.036', '0.964', '0.928'],
        answer: 0,
        explanations: [
          'Correct. Two-sided: P(Z ≤ −1.80) + P(Z ≥ 1.80) = 2(0.0359) ≈ 0.072.',
          'Incorrect. 0.036 is only one tail; a two-sided alternative counts both.',
          'Incorrect. 0.964 is the area above −1.80, the opposite of "as extreme or more extreme."',
          'Incorrect. 0.928 is the area between −1.80 and 1.80, the less extreme results.',
        ],
      },
      checkpoints: [
        {
          question: 'A test gives a p-value of 0.18 at α = 0.05. Which conclusion is correct?',
          choices: [
            'Fail to reject H₀: there is not convincing evidence for Hₐ',
            'Accept H₀: the data show H₀ is true',
            'Reject H₀: there is an 18% chance H₀ is true',
            'Reject H₀ because 0.18 is greater than 0.05',
          ],
          answer: 0,
          explanations: [
            'Correct. 0.18 > 0.05, so the result is not unusual under H₀ and the data aren\'t convincing.',
            'Incorrect. Lack of evidence against H₀ is not evidence for it; a test never proves H₀.',
            'Incorrect. The p-value assumes H₀ is true; it is not the probability that H₀ is true.',
            'Incorrect. You reject only when the p-value is at most α.',
          ],
        },
        {
          question: 'Which is a correct interpretation of a p-value of 0.03 in a test of H₀: p = 0.60 vs Hₐ: p < 0.60?',
          choices: [
            'Assuming the true proportion is 0.60, there is a 0.03 probability of a sample proportion as low as or lower than the one observed',
            'There is a 0.03 probability that the true proportion is 0.60',
            'There is a 0.03 probability that the alternative hypothesis is false',
            'Only 3% of the sample were successes',
          ],
          answer: 0,
          explanations: [
            'Correct. It states the assumption that H₀ is true and the direction of Hₐ ("as low or lower").',
            'Incorrect. The p-value is computed assuming p = 0.60; it can\'t also be the probability of that.',
            'Incorrect. The p-value is not a probability about either hypothesis.',
            'Incorrect. The p-value is a tail probability, not a sample proportion.',
          ],
        },
      ],
      revisit:
        'z = ($\\hat{p}$ − p₀)/√(p₀(1 − p₀)/n). p-value = P(result at least this extreme in Hₐ\'s direction | H₀ true). ' +
        'p ≤ α: reject H₀, convincing evidence for Hₐ. p > α: fail to reject. Never "accept" H₀. Conclude in context.',
    },
    {
      id: '3.8',
      ced: '3.8.A–3.8.D',
      title: 'Type I and Type II Errors and Power',
      minutes: 9,
      summary:
        'A Type I error rejects a true H₀; its probability is α. A Type II error fails to reject a false H₀; its probability is β, ' +
        'and power = 1 − β is the chance of correctly rejecting a false H₀. Power rises with a larger sample, a smaller standard ' +
        'error, a true value farther from p₀, or a larger α.',
      body: String.raw`### Two ways to be wrong
| Decision | $H_0$ is true | $H_0$ is false |
|---|---|---|
| Reject $H_0$ | **Type I error** | Correct |
| Fail to reject | Correct | **Type II error** |

- **Type I error**: finding convincing evidence for $H_a$ (a small p-value) when $H_a$ isn't true.
- **Type II error**: not finding convincing evidence for $H_a$ (a large p-value) when $H_a$ is true.

### Their probabilities
- $P(\text{Type I error}) = \alpha$, set before collecting data (often 0.01, 0.05 or 0.10).
- $P(\text{Type II error}) = 1 - \text{power}$.
- **Power** is the probability that the test correctly rejects a false $H_0$. A common target is power of at least 0.80.

### What raises power
Each of these, with the others held fixed, raises power and lowers $P(\text{Type II})$:
- a **larger sample size**;
- a **smaller standard error**;
- a true parameter **farther from** $p_0$;
- a **larger** $\alpha$, at the cost of more Type I errors.

### Consequences decide the trade-off
Describe each error **in context** and ask which is worse.

Bus example: a Type I error would conclude ridership rose when it didn't, and the city might cut back on promoting routes that still need riders. A Type II error would miss a real increase, and the city might scrap routes that are working.
- If a Type I error is more serious, choose a **smaller** $\alpha$.
- If a Type II error is more serious, plan a **larger sample** to raise power.

Use the simulation to watch $\alpha$, $\beta$ and power move together.`,
      blocks: [
        { type: 'sim', sim: 'power-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Type I error, Type II error, or correct?',
            buckets: ['Type I error', 'Type II error', 'Correct decision'],
            items: [
              { label: 'A drug doesn\'t work, but the test finds convincing evidence it does', bucket: 0, why: 'H₀ (no effect) was true and was rejected.' },
              { label: 'A fair coin is declared biased after 100 flips', bucket: 0, why: 'H₀ (fair) was true and was rejected.' },
              { label: 'A new route really raised ridership, but the test isn\'t convincing', bucket: 1, why: 'H₀ (no increase) was false and was not rejected.' },
              { label: 'A machine really is overfilling bags, but the inspection finds no convincing evidence', bucket: 1, why: 'H₀ (filling correctly) was false and was not rejected.' },
              { label: 'A website change really raised sign-ups, and the test rejects H₀', bucket: 2, why: 'H₀ was false and was rejected: this is what power measures.' },
              { label: 'A fair die is tested and the test fails to reject that it is fair', bucket: 2, why: 'H₀ was true and was not rejected.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A test uses α = 0.05 and has power 0.70 against a particular alternative. If that alternative is true, what is the probability of a Type II error?',
        choices: ['0.30', '0.05', '0.70', '0.95'],
        answer: 0,
        explanations: [
          'Correct. P(Type II) = 1 − power = 1 − 0.70 = 0.30.',
          'Incorrect. 0.05 is α, the probability of a Type I error when H₀ is true.',
          'Incorrect. 0.70 is the power, the probability of correctly rejecting.',
          'Incorrect. 0.95 is 1 − α, the chance of correctly keeping a true H₀.',
        ],
      },
      checkpoints: [
        {
          question: 'Which change, with everything else fixed, increases the power of a test?',
          choices: [
            'Increasing the sample size',
            'Decreasing α from 0.05 to 0.01',
            'A true proportion closer to p₀',
            'Switching to a smaller random sample to save money',
          ],
          answer: 0,
          explanations: [
            'Correct. A larger n shrinks the standard error, so a real difference is easier to detect.',
            'Incorrect. A smaller α makes rejecting harder, which lowers power.',
            'Incorrect. A smaller difference from p₀ is harder to detect, so power drops.',
            'Incorrect. A smaller sample raises the standard error and lowers power.',
          ],
        },
        {
          question: 'A test checks whether a new airbag fails more often than 1%. H₀: p = 0.01, Hₐ: p > 0.01. Which error is more serious, and what should the engineers do?',
          choices: [
            'A Type II error (missing a real increase in failures); use a large sample to raise power',
            'A Type I error; choose α = 0.001',
            'A Type II error; choose a smaller α',
            'Neither; errors only happen when the conditions fail',
          ],
          answer: 0,
          explanations: [
            'Correct. Missing a real safety problem is the dangerous error, and a larger sample lowers its probability.',
            'Incorrect. A false alarm costs a recall investigation; missing a real failure costs lives. A tiny α would also lower power.',
            'Incorrect. A smaller α makes Type II errors more likely, not less.',
            'Incorrect. Both errors can happen even when every condition is met; they come from sampling variability.',
          ],
        },
      ],
      revisit:
        'Type I: reject a true H₀ (probability α). Type II: fail to reject a false H₀ (probability β = 1 − power). ' +
        'Power ↑ with larger n, smaller SE, true p farther from p₀, larger α. Weigh the consequences in context.',
    },
    {
      id: '3.9–3.11',
      ced: '3.9.A–3.11.B',
      title: 'Confidence Intervals for p₁ − p₂',
      minutes: 10,
      summary:
        'The difference $\\hat{p}_1$ − $\\hat{p}_2$ has mean p₁ − p₂ and standard deviation √(p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂). A two-sample ' +
        'z-interval estimates p₁ − p₂ from two independent random samples or a randomized experiment. If the interval contains 0, ' +
        'there is no convincing evidence of a difference.',
      body: String.raw`### The sampling distribution of $\hat{p}_1$ − $\hat{p}_2$
For two independent samples:

$$\mu_{\hat{p}_1-\hat{p}_2} = p_1 - p_2$$

$$\sigma_{\hat{p}_1-\hat{p}_2} = \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}}$$

Variances add, even though the statistics are subtracted. It is approximately normal when $n_1p_1$, $n_1(1-p_1)$, $n_2p_2$ and $n_2(1-p_2)$ are all at least 10.

### The two-sample z-interval
Use a **two-sample z-interval for a difference between population proportions**. Define the parameter as the difference, the response and both populations, for example $p_T - p_A$ = (proportion of all teens) − (proportion of all adults) who stream daily.

**Conditions**
- **Randomization**: two independent random samples, or a randomized experiment.
- **10% condition**: $n_1 \le 10\%$ of $N_1$ and $n_2 \le 10\%$ of $N_2$. This is not needed for a randomized experiment.
- **Normality**: observed successes and failures in both samples are all at least 10.

$$(\hat{p}_1 - \hat{p}_2) \pm z^* \cdot SE$$

$$SE = \sqrt{\frac{\hat{p}_1(1-\hat{p}_1)}{n_1} + \frac{\hat{p}_2(1-\hat{p}_2)}{n_2}}$$

${steps({
  title: '280 of 400 random teens and 300 of 500 random adults stream daily. Find a 95% CI for the difference, teens minus adults.',
  steps: [
    { title: 'Conditions', body: 'Two independent random samples; both are far less than 10% of their populations; successes and failures are 280, 120, 300 and 200, all at least 10.' },
    { title: 'Point estimate', body: '$\\hat{p}_T - \\hat{p}_A = 0.70 - 0.60 = 0.10$' },
    { title: 'Standard error', body: 'Add the variances: $(0.70)(0.30)/400 = 0.000525$ and $(0.60)(0.40)/500 = 0.00048$, so $SE = \\sqrt{0.001005} \\approx 0.0317$.' },
    { title: 'Interval', body: '$0.10 \\pm 1.96(0.0317) = 0.10 \\pm 0.062$, or $(0.038, 0.162)$' },
    { title: 'Interpret', body: 'We are 95% confident that the interval from 0.038 to 0.162 captures the true difference (teens minus adults) in the proportions who stream daily.' },
  ],
  answer: '(0.038, 0.162)',
})}

### Justifying a claim
Look at whether **0** is in the interval.
- **0 inside**: "no difference" is plausible, so there is not convincing evidence of a difference.
- **0 outside**: there is convincing evidence of a difference. Above, every plausible value is positive, so the data suggest teens are more likely than adults to stream daily, by about 4 to 16 percentage points.

Interpret the confidence level as before: in repeated random sampling with the same sample sizes, about 95% of intervals built this way capture $p_1 - p_2$.`,
      blocks: [],
      precheck: {
        question: 'A 95% CI for the difference in the proportions of girls and boys who plan to study STEM (girls minus boys) is (−0.08, 0.03). What does it show?',
        choices: [
          'Not convincing evidence of a difference, because 0 is a plausible value',
          'Convincing evidence that boys are more likely to plan STEM',
          'Convincing evidence that the proportions are exactly equal',
          'Convincing evidence that girls are more likely to plan STEM',
        ],
        answer: 0,
        explanations: [
          'Correct. The interval contains 0, so "no difference" is plausible.',
          'Incorrect. Most of the interval is negative, but positive values (and 0) are plausible too.',
          'Incorrect. An interval can show 0 is plausible, never that the difference is exactly 0.',
          'Incorrect. A positive difference would mean girls are higher, and the interval includes values on both sides of 0.',
        ],
      },
      checkpoints: [
        {
          question: 'Random samples: 45 of 150 juniors and 60 of 150 seniors have a part-time job. What is the standard error of $\\hat{p}_J$ − $\\hat{p}_S$?',
          choices: ['0.0548', '0.0030', '0.0774', '0.0141'],
          answer: 0,
          explanations: [
            'Correct. √(0.30 × 0.70/150 + 0.40 × 0.60/150) = √(0.0014 + 0.0016) = √0.0030 ≈ 0.0548.',
            'Incorrect. 0.0030 is the variance; take the square root.',
            'Incorrect. Adding the two standard deviations (0.0374 + 0.0400) instead of the variances overstates the spread.',
            'Incorrect. √(0.0016 − 0.0014) ≈ 0.0141 subtracts the variances; variances always add.',
          ],
        },
        {
          question: 'Why does a randomized experiment comparing two treatments not need the 10% condition?',
          choices: [
            'The units are randomly assigned, not sampled from a larger population without replacement',
            'Experiments always have large sample sizes',
            'The 10% condition only applies to chi-square tests',
            'Random assignment guarantees normality',
          ],
          answer: 0,
          explanations: [
            'Correct. The 10% condition protects independence when sampling without replacement; random assignment supplies the randomness instead.',
            'Incorrect. Experiments can be small; the normality condition still needs checking.',
            'Incorrect. The 10% condition applies to sampling in every procedure in this unit.',
            'Incorrect. Normality comes from the success and failure counts, not from random assignment.',
          ],
        },
      ],
      revisit:
        '$\\hat{p}_1$ − $\\hat{p}_2$: mean p₁ − p₂, SD √(p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂) (variances add). Interval: ($\\hat{p}_1$ − $\\hat{p}_2$) ± z*·SE. ' +
        'Conditions: independent random samples or a randomized experiment, 10% (not for experiments), all four counts ≥ 10. 0 inside → no convincing difference.',
    },
    {
      id: '3.12–3.13',
      ced: '3.12.A–3.13.C',
      title: 'Significance Tests for p₁ − p₂',
      minutes: 10,
      summary:
        'A two-sample z-test checks H₀: p₁ = p₂ (no difference). Because H₀ says the proportions are equal, the test pools the ' +
        'samples into one combined proportion $\\hat{p}_c$ for the standard error and the conditions. Compare the p-value to α and ' +
        'conclude in context in terms of Hₐ.',
      body: String.raw`### Hypotheses
The **two-sample z-test for a difference between two population proportions** has

$$H_0: p_1 = p_2 \quad \text{(or } p_1 - p_2 = 0\text{)}$$

with $H_a: p_1 > p_2$, $p_1 < p_2$ or $p_1 \ne p_2$. Name both populations (or treatments) and the response in context.

### The combined proportion
If $H_0$ is true, both groups share one proportion, so estimate it from all the data at once:

$$\hat{p}_c = \frac{n_1\hat{p}_1 + n_2\hat{p}_2}{n_1 + n_2}$$

That is, total successes over total sample size.

### Conditions
- **Randomization**: two independent random samples or a randomized experiment.
- **10% condition**: each sample at most 10% of its population (not needed for an experiment).
- **Normality**: $n_1\hat{p}_c$, $n_1(1-\hat{p}_c)$, $n_2\hat{p}_c$ and $n_2(1-\hat{p}_c)$ are all at least 10.

### The test statistic

$$z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}_c(1-\hat{p}_c)\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}$$

Find the p-value from the standard normal distribution, compare it to $\alpha$, and conclude in terms of $H_a$.

${steps({
  title: 'A clinic randomly assigns 300 patients: 150 get text reminders (120 show up), 150 don\'t (102 show up). Test at α = 0.05.',
  steps: [
    { title: 'Hypotheses', body: '$H_0: p_T = p_N$ and $H_a: p_T > p_N$, where $p_T$ and $p_N$ are the true show-up proportions for patients like these with and without texts.' },
    { title: 'Combined proportion', body: '$\\hat{p}_c = \\dfrac{120 + 102}{300} = 0.74$' },
    { title: 'Conditions', body: 'Randomized experiment (no 10% check needed). $150(0.74) = 111$ and $150(0.26) = 39$ for each group, all at least 10.' },
    { title: 'Statistic', body: 'Standard error: $\\sqrt{(0.74)(0.26)\\left(\\frac{1}{150} + \\frac{1}{150}\\right)} \\approx 0.0506$. Then $z = \\dfrac{0.80 - 0.68}{0.0506} \\approx 2.37$.' },
    { title: 'p-value and decision', body: '$P(Z \\ge 2.37) \\approx 0.0089 \\le 0.05$, so reject $H_0$.' },
    { title: 'Conclude', body: 'There is convincing evidence that text reminders raise the show-up rate for patients like these. Because treatments were randomly assigned, the texts can be said to cause the increase.' },
  ],
  answer: 'z ≈ 2.37, p-value ≈ 0.009: reject H₀',
})}

Interpreting that p-value: "Assuming texts make no difference to the show-up rate, there is about a 0.9% probability of a difference of 0.12 or more between the groups by chance in the random assignment alone."`,
      blocks: [],
      precheck: {
        question: 'Group 1: 40 successes out of 100. Group 2: 60 successes out of 150. What is the combined proportion $\\hat{p}_c$?',
        choices: ['0.40', '0.50', '0.20', '0.67'],
        answer: 0,
        explanations: [
          'Correct. (40 + 60)/(100 + 150) = 100/250 = 0.40.',
          'Incorrect. That is 100/200, which uses the wrong total; the denominator is 100 + 150 = 250.',
          'Incorrect. 0.20 is the difference in success counts over 100, not a proportion of all units.',
          'Incorrect. 40/60 compares the two success counts; $\\hat{p}_c$ is total successes over total size.',
        ],
      },
      checkpoints: [
        {
          question: 'Why does the two-sample z-test use $\\hat{p}_c$, but the two-sample z-interval does not?',
          choices: [
            'The test assumes H₀: p₁ = p₂, so one shared proportion is estimated; the interval assumes nothing about the difference',
            'The interval needs a larger standard error',
            '$\\hat{p}_c$ is only used when the samples are the same size',
            'The interval uses $\\hat{p}_c$ in the margin of error instead',
          ],
          answer: 0,
          explanations: [
            'Correct. A test is computed assuming H₀ is true, and under H₀ the two groups share one proportion.',
            'Incorrect. The choice comes from what is assumed, not from wanting a bigger or smaller SE.',
            'Incorrect. Pooling works for any sample sizes; it weights each group by its size.',
            'Incorrect. The interval uses $\\hat{p}_1$ and $\\hat{p}_2$ separately throughout.',
          ],
        },
        {
          question: 'A two-sample z-test of Hₐ: p₁ ≠ p₂ gives p-value 0.21 at α = 0.05. Which conclusion is correct?',
          choices: [
            'Fail to reject H₀; there is not convincing evidence that the two population proportions differ',
            'Reject H₀; the proportions differ',
            'Accept H₀; the two population proportions are equal',
            'Fail to reject H₀; there is convincing evidence that p₁ = p₂',
          ],
          answer: 0,
          explanations: [
            'Correct. 0.21 > 0.05, and the conclusion is stated in terms of Hₐ without claiming H₀ is true.',
            'Incorrect. You reject only when the p-value is at most α.',
            'Incorrect. A test can\'t prove H₀; the difference may just be too small to detect.',
            'Incorrect. Failing to reject is not evidence for H₀.',
          ],
        },
      ],
      revisit:
        'H₀: p₁ = p₂. Pool: $\\hat{p}_c$ = total successes/total n. z = ($\\hat{p}_1$ − $\\hat{p}_2$)/√($\\hat{p}_c$(1 − $\\hat{p}_c$)(1/n₁ + 1/n₂)). ' +
        'Conditions use $\\hat{p}_c$ (all four counts ≥ 10). Randomized experiment → cause-and-effect conclusion.',
    },
    {
      id: '3.14–3.15',
      ced: '3.14.A–3.15.D',
      title: 'Chi-Square Tests for Homogeneity and Independence',
      minutes: 12,
      summary:
        'Chi-square tests compare observed counts in a two-way table with the counts expected if H₀ were true. Homogeneity asks ' +
        'whether a variable\'s distribution differs across populations or treatments; independence asks whether two variables are ' +
        'associated in one population. Expected count = row total × column total ÷ table total; df = (rows − 1)(columns − 1).',
      body: String.raw`### The chi-square statistic
$\chi^2$ measures how far the observed counts are from the expected counts, relative to the expected counts:

$$\chi^2 = \sum \frac{(\text{Observed} - \text{Expected})^2}{\text{Expected}}$$

The sum runs over every cell of the table. **Chi-square distributions** take only positive values and are skewed right; the skew lessens as the **degrees of freedom** grow. Only large values of $\chi^2$ count as evidence against $H_0$.

### Which test?
- **Homogeneity**: **two or more populations or treatments**, one categorical variable. Is its distribution the same in each?
  - $H_0$: there is no difference in the distribution of [variable] across [populations].
  - $H_a$: there is a difference.
- **Independence**: **one population**, two categorical variables. Are they associated?
  - $H_0$: there is no association between [variable 1] and [variable 2] in [population] (they are independent).
  - $H_a$: there is an association.

The arithmetic is identical. Decide by how the data were collected: separate samples from each group (homogeneity), or one sample classified two ways (independence).

### Conditions
- **Randomization**: a random sample (independence); independent random samples or a randomized experiment (homogeneity).
- **10% condition**: $n \le 10\%$ of $N$ when sampling without replacement (not for an experiment).
- **Expected counts**: all expected counts are **greater than 5**.

### Expected counts and df

$$\text{expected} = \frac{\text{row total} \times \text{column total}}{\text{table total}}$$

Degrees of freedom: $df = {(\text{rows} - 1)(\text{columns} - 1)}$.

A random sample of 300 students at a large school recorded grade level and preferred lunch period:

| Lunch | Grades 9–10 | Grades 11–12 |
|---|---|---|
| A | 50 | 30 |
| B | 60 | 70 |
| C | 40 | 50 |

Each grade group has 150 students, and the lunch totals are 80, 130 and 90.

${steps({
  title: 'Is lunch preference associated with grade level? Chi-square test for independence at α = 0.05.',
  steps: [
    { title: 'Hypotheses', body: '$H_0$: grade level and lunch preference are independent for students at this school. $H_a$: they are associated.' },
    { title: 'Expected counts', body: 'Lunch A: $\\dfrac{80 \\times 150}{300} = 40$ per group. B: 65. C: 45. All are greater than 5; the sample is random and under 10% of the school.' },
    { title: 'Chi-square', body: '$\\chi^2 = 2\\left(\\dfrac{10^2}{40} + \\dfrac{5^2}{65} + \\dfrac{5^2}{45}\\right) \\approx 6.88$. Each term appears twice because both grade columns miss their expected counts by the same amounts: 10, 5 and 5.' },
    { title: 'df and p-value', body: '$df = (3-1)(2-1) = 2$, and $P(\\chi^2 \\ge 6.88) \\approx 0.032$.' },
    { title: 'Conclude', body: 'Since $0.032 \\le 0.05$, reject $H_0$. There is convincing evidence that grade level and lunch preference are associated for students at this school.' },
  ],
  answer: 'χ² ≈ 6.88, df = 2, p-value ≈ 0.032: reject H₀',
})}

The biggest contributions came from lunch A: younger students chose it more often than expected (50 vs. 40), and older students less often (30 vs. 40).`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Pick the procedure',
            buckets: ['1-prop z-interval', '1-prop z-test', '2-prop z-interval', '2-prop z-test', 'χ² homogeneity', 'χ² independence'],
            items: [
              { label: 'Estimate the proportion of a state\'s voters who favor a bond measure', bucket: 0, why: 'One population, one proportion, and the goal is an estimate.' },
              { label: 'Is there convincing evidence that more than 20% of a factory\'s parts are defective?', bucket: 1, why: 'One proportion compared with a claimed value, 0.20.' },
              { label: 'Estimate how much higher the vaccination rate is in one county than another', bucket: 2, why: 'Two independent samples; the goal is to estimate a difference in proportions.' },
              { label: 'Do patients given a new drug relapse less often than patients given a placebo?', bucket: 3, why: 'Two treatments, a yes/no response, and a claim to test about the difference.' },
              { label: 'Do freshmen, sophomores and juniors differ in their favorite of four sports?', bucket: 4, why: 'Three populations compared on one categorical variable with four categories.' },
              { label: 'In one random sample of adults, is political party associated with preferred news source?', bucket: 5, why: 'One sample, two categorical variables: is there an association?' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A two-way table has 4 rows and 3 columns. What are the degrees of freedom for a chi-square test?',
        choices: ['6', '12', '11', '7'],
        answer: 0,
        explanations: [
          'Correct. (4 − 1)(3 − 1) = 3 × 2 = 6.',
          'Incorrect. 12 is the number of cells; df subtracts 1 from each dimension first.',
          'Incorrect. 12 − 1 subtracts 1 from the cell count; df subtracts 1 from each dimension, then multiplies.',
          'Incorrect. (4 − 1) + (3 − 1) adds where it should multiply.',
        ],
      },
      checkpoints: [
        {
          question: 'In a table with 200 total, a row total of 50 and a column total of 80, what is the expected count for that cell?',
          choices: ['20', '40', '25', '4000'],
          answer: 0,
          explanations: [
            'Correct. (50 × 80)/200 = 20.',
            'Incorrect. 80/2 halves the column total; the expected count uses both totals and the table total.',
            'Incorrect. 50/2 halves the row total, ignoring the column.',
            'Incorrect. 50 × 80 = 4,000 still has to be divided by the table total, 200.',
          ],
        },
        {
          question: 'Researchers take separate random samples of 100 students from each of three high schools and record each student\'s favorite subject. Which test fits?',
          choices: [
            'Chi-square test for homogeneity',
            'Chi-square test for independence',
            'Two-sample z-test for a difference in proportions',
            'One-sample z-test for a proportion',
          ],
          answer: 0,
          explanations: [
            'Correct. Three separately sampled populations compared on one categorical variable.',
            'Incorrect. Independence uses one sample classified on two variables; here each school was sampled separately.',
            'Incorrect. A two-sample z-test compares one proportion across two groups, not a whole distribution across three.',
            'Incorrect. There are several groups and several categories, not one proportion.',
          ],
        },
      ],
      revisit:
        'χ² = Σ(O − E)²/E; skewed right, positive, less skew with more df. Homogeneity: several populations, one variable. ' +
        'Independence: one population, two variables. E = row × column ÷ total (all > 5). df = (r − 1)(c − 1).',
    },
  ],
};

export default pack;
