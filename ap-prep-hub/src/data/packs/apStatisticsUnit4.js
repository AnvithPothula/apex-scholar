/**
 * AP Statistics Unit 4: Inference for Quantitative Data: Means — study pack.
 *
 * Written against the revised AP Statistics CED (effective Fall 2026, topics
 * 4.1–4.10). Conditions follow its wording: randomization, the 10% condition
 * (dropped for randomized experiments) and the sample data condition (normal
 * population, n ≥ 30, or no strong skew or outliers). Two-sample procedures
 * are unpooled, with degrees of freedom from technology. All data sets are
 * invented for practice. Every number was recomputed with scipy.
 *
 * Simulations: clt-lab (4.1) is shared with Unit 2. t-lab (4.2, 4.5) and
 * pairs-lab (4.4) are Apex components written for this pack. The textbook's
 * paired-or-independent quiz was looked at but not used.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-statistics/unit-4',
  subject: 'AP Statistics',
  unit: 'Unit 4: Inference for Quantitative Data: Means',
  examWeight: '10–20% of the exam',
  intro:
    'Unit 3 was about proportions. This unit does the same jobs for means: intervals and tests for one mean, for matched pairs and for two groups. ' +
    'The one new idea is the t-distribution, which you need because you almost never know the population standard deviation.',
  sections: [
    {
      id: '4.1',
      ced: '4.1.A–C',
      title: 'Sampling Distributions for Sample Means',
      minutes: 8,
      summary:
        'The sample mean $\\bar{x}$ has mean $\\mu$ and standard deviation $\\sigma/\\sqrt{n}$. Its distribution is normal if the population is normal, and approximately normal if $n \\ge 30$.',
      body: String.raw`### Center and spread
Take every possible random sample of size $n$ and find each mean. Those means have:

$$\mu_{\bar{x}} = \mu$$

$$\sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}$$

Averages vary **less** than individuals. To cut the spread in half, you need **four times** the sample size.

### Shape
- **Normal population:** $\bar{x}$ is normal for any $n$.
- **Any other population:** $\bar{x}$ is approximately normal when $n \ge 30$. A very skewed population may need a much larger sample.

Don't mix up the two distributions. A large sample makes the distribution of $\bar{x}$ look normal. It doesn't change the shape of the population, or of the sample itself.

### Conditions for the formulas
- **Randomization:** a random sample.
- **10% condition:** $n \le 10\%$ of the population, when sampling without replacement.

` + steps({
        title: 'Bottles hold 355 mL on average, with σ = 6 mL. How likely is it that 36 random bottles average under 353 mL?',
        steps: [
          { title: 'Check the shape', body: '$n = 36 \\ge 30$, so $\\bar{x}$ is approximately normal whatever the population looks like.' },
          { title: 'Find the mean and SD', body: '$\\mu_{\\bar{x}} = 355$ and $\\sigma_{\\bar{x}} = \\dfrac{6}{\\sqrt{36}} = 1$ mL' },
          { title: 'Standardize', body: '$z = \\dfrac{353 - 355}{1} = -2$' },
          { title: 'Find the probability', body: '$P(Z < -2) \\approx 0.0228$' },
        ],
        answer: 'About 2.3% of random samples of 36 bottles would average under 353 mL. A single bottle under 353 mL is much more common.',
      }),
      blocks: [{ type: 'sim', sim: 'clt-lab' }],
      precheck: {
        question: 'A population has mean 50 and standard deviation 12. For random samples of 9, what is the standard deviation of the sample mean?',
        choices: ['4', '12', '1.33', '50'],
        answer: 0,
        explanations: [
          'Correct. $12/\\sqrt{9} = 4$.',
          'Incorrect. That is the spread of individuals. Averages vary less.',
          'Incorrect. Divide by $\\sqrt{n}$, not by $n$.',
          'Incorrect. That is the mean of the sampling distribution.',
        ],
      },
      checkpoints: [
        {
          question: 'House prices in a city are strongly skewed right. Which is approximately normal?',
          choices: [
            'The distribution of the mean price for all random samples of 60 houses',
            'The distribution of the prices in one random sample of 60 houses',
            'The distribution of all house prices in the city',
            'The distribution of the mean price for all random samples of 4 houses',
          ],
          answer: 0,
          explanations: [
            'Correct. With $n \\ge 30$, the sampling distribution of the mean is approximately normal.',
            'Incorrect. One sample looks like the population, so it is skewed too.',
            'Incorrect. The population stays skewed.',
            'Incorrect. With a skewed population, 4 is far too small.',
          ],
        },
        {
          question: 'The standard deviation of $\\bar{x}$ is 6 when n = 25. What sample size makes it 2?',
          choices: ['225', '75', '100', '50'],
          answer: 0,
          explanations: [
            'Correct. One-third of the spread needs $3^2 = 9$ times the sample: $9 \\times 25 = 225$.',
            'Incorrect. Tripling $n$ divides the spread by $\\sqrt{3}$, not 3.',
            'Incorrect. Four times the sample only halves the spread.',
            'Incorrect. Doubling $n$ divides the spread by about 1.41.',
          ],
        },
      ],
      revisit: '$\\mu_{\\bar{x}} = \\mu$, $\\sigma_{\\bar{x}} = \\sigma/\\sqrt{n}$. Normal population: normal for any $n$. Otherwise approximately normal when $n \\ge 30$. Conditions: random, 10%.',
    },
    {
      id: '4.2',
      ced: '4.2.A–E',
      title: 'Confidence Intervals for a Mean',
      minutes: 10,
      summary:
        'You don’t know $\\sigma$, so you use $s$ and a t-distribution with $n - 1$ degrees of freedom. The interval is $\\bar{x} \\pm t^*\\frac{s}{\\sqrt{n}}$. For matched pairs, subtract first and use the same procedure on the differences.',
      body: String.raw`### Why t and not z?
The formula for the spread of $\bar{x}$ needs $\sigma$. You don't know it, so you use the sample's $s$. That adds uncertainty, and the **t-distribution** accounts for it.

- It is symmetric and bell-shaped, like the normal curve.
- It has a lower peak and **fatter tails**, so $t^*$ is larger than $z^*$.
- Its shape depends on the **degrees of freedom** (df). As df grows, it becomes the standard normal curve.

Try small and large df in the simulation.

### The one-sample t-interval for a mean

$$\bar{x} \pm t^* \frac{s}{\sqrt{n}} \qquad df = n - 1$$

The **standard error** is $s/\sqrt{n}$. The **margin of error** is $t^*$ times the standard error.

### Conditions
- **Randomization:** a random sample or a randomized experiment.
- **10% condition:** $n \le 10\%$ of the population, when sampling without replacement.
- **Sample data:** the population is approximately normal, **or** $n \ge 30$, **or** the sample shows no strong skew or outliers.

` + steps({
        title: '25 random students at a large school commute 18.4 minutes on average, with s = 6.0. Find a 95% interval for the mean.',
        steps: [
          { title: 'Name it', body: 'One-sample t-interval for $\\mu$, the mean commute time of all students at the school.' },
          { title: 'Check conditions', body: 'Random sample. The school has over 250 students. $n < 30$, so look at a graph of the data. Suppose it shows no strong skew or outliers.' },
          { title: 'Critical value', body: '$df = 24$, so $t^* = 2.064$' },
          { title: 'Margin of error', body: '$2.064 \\times \\dfrac{6.0}{\\sqrt{25}} = 2.064(1.2) = 2.48$' },
        ],
        answer: '18.4 ± 2.48, or (15.92, 20.88) minutes.',
      }) + String.raw`

### Matched pairs
Sometimes the data come in pairs: the same person before and after, or two matched people. Then:
1. Subtract to get **one** list of differences.
2. Use a **one-sample t-interval for a population mean difference** $\mu_d$, with $n$ = the number of **pairs**.
3. State the order of subtraction, such as "after minus before".
4. Check the sample data condition on the **differences**.`,
      blocks: [{ type: 'sim', sim: 't-lab', props: { preset: 'critical' } }],
      precheck: {
        question: 'Which is true of a t-distribution compared with the standard normal distribution?',
        choices: [
          'It has fatter tails, especially when the degrees of freedom are small',
          'It is skewed right',
          'It has thinner tails, so its critical values are smaller',
          'It has the same shape for every sample size',
        ],
        answer: 0,
        explanations: [
          'Correct. Fatter tails give larger critical values.',
          'Incorrect. It is symmetric.',
          'Incorrect. The tails are fatter and the critical values are larger.',
          'Incorrect. Its shape depends on the degrees of freedom.',
        ],
      },
      checkpoints: [
        {
          question: 'A random sample of 16 values has mean 50 and s = 8. The conditions are met. What is the 95% margin of error? (t* = 2.131)',
          choices: ['4.26', '3.92', '17.05', '1.07'],
          answer: 0,
          explanations: [
            'Correct. $2.131 \\times 8/\\sqrt{16} = 2.131 \\times 2 = 4.26$.',
            'Incorrect. That uses $z^* = 1.96$, but $\\sigma$ is unknown.',
            'Incorrect. That skips dividing $s$ by $\\sqrt{n}$.',
            'Incorrect. That divides $s$ by $n$ instead of $\\sqrt{n}$.',
          ],
        },
        {
          question: '12 runners each try two shoe designs, and their times are recorded for both. Which procedure estimates the mean difference in time?',
          choices: [
            'A one-sample t-interval for a mean difference, with df = 11',
            'A two-sample t-interval, with 12 runners in each group',
            'A one-sample t-interval for a mean difference, with df = 23',
            'A one-sample z-interval for a proportion',
          ],
          answer: 0,
          explanations: [
            'Correct. Each runner gives one difference, so there are 12 differences.',
            'Incorrect. The two lists aren’t independent. They come from the same runners.',
            'Incorrect. There are 12 pairs, not 24 separate values.',
            'Incorrect. Time is quantitative, so this is about a mean.',
          ],
        },
      ],
      revisit: '$\\bar{x} \\pm t^*\\frac{s}{\\sqrt{n}}$, $df = n - 1$. Conditions: random, 10%, and normal or $n \\ge 30$ or no strong skew or outliers. Matched pairs: subtract, then one-sample procedure on the differences.',
    },
    {
      id: '4.3',
      ced: '4.3.A–C',
      title: 'Using an Interval to Justify a Claim',
      minutes: 7,
      summary:
        'Say “We are C% confident that the interval from a to b contains the population mean…”, in context. A claim is plausible if its value is in the interval. More confidence means a wider interval, and a larger sample means a narrower one.',
      body: String.raw`### Interpreting the interval
Use this sentence, with the parameter in context:

> We are 95% confident that the interval from 15.92 to 20.88 minutes contains the mean commute time of all students at this school.

### Interpreting the confidence level
> In repeated random sampling with the same sample size, about 95% of the intervals made this way would contain the population mean.

Avoid these two mistakes:
- "There is a 95% **probability** that $\mu$ is in this interval." This interval either contains $\mu$ or it doesn't.
- "95% of **students** commute between 15.92 and 20.88 minutes." The interval is about the mean, not about individuals.

### Judging a claim
Every value in the interval is plausible for $\mu$.
- "The mean is 20 minutes." 20 is inside, so the data are consistent with it. That isn't proof.
- "The mean is less than 22 minutes." The whole interval is below 22, so there is convincing evidence.
- For matched pairs, check **0**. If 0 is outside, there is convincing evidence of a mean difference.

### What changes the width?
| Change | Effect on the interval |
|---|---|
| Higher confidence level | $t^*$ rises, so it is **wider** |
| Larger sample | The standard error falls, so it is usually **narrower** |

The width is roughly proportional to $1/\sqrt{n}$. Drag $s$ below. The first few extra values help a lot, and later ones help less.

` + graph({
        title: 'Margin of error at 95%, about 2s/√n',
        x: [5, 200],
        y: [0, 12],
        curves: [{ expr: '2*s/sqrt(x)', label: 'margin of error' }],
        params: { s: { min: 2, max: 12, value: 6, step: 1, label: 'sample SD, s' } },
      }),
      precheck: {
        question: 'A 90% confidence interval for a mean is (42, 50). What is the sample mean?',
        choices: ['46', '4', '8', '42'],
        answer: 0,
        explanations: [
          'Correct. The interval is centered at $\\bar{x}$, so it is the midpoint.',
          'Incorrect. That is the margin of error.',
          'Incorrect. That is the width.',
          'Incorrect. That is the lower end.',
        ],
      },
      checkpoints: [
        {
          question: 'A 95% interval for the mean change in blood pressure (after minus before) is (−9.1, −2.3). Which conclusion is best?',
          choices: [
            'There is convincing evidence that mean blood pressure fell, because all plausible values are negative',
            'There is no convincing evidence of a change, because the interval has negative values',
            '95% of patients had a drop between 2.3 and 9.1',
            'There is a 95% probability that the mean change is −5.7',
          ],
          answer: 0,
          explanations: [
            'Correct. 0 isn’t in the interval, and after minus before is negative.',
            'Incorrect. Look for 0. It isn’t in the interval.',
            'Incorrect. The interval estimates the mean change, not individual changes.',
            'Incorrect. −5.7 is only the center of the interval.',
          ],
        },
        {
          question: 'A study plans to use 4 times as many people and keep everything else the same. About how will the interval’s width change?',
          choices: ['It will be about half as wide', 'It will be about one-fourth as wide', 'It will be about twice as wide', 'It won’t change'],
          answer: 0,
          explanations: [
            'Correct. The width is roughly proportional to $1/\\sqrt{n}$, and $1/\\sqrt{4} = 1/2$.',
            'Incorrect. The sample size is under a square root.',
            'Incorrect. More data makes the interval narrower.',
            'Incorrect. The width depends on $n$.',
          ],
        },
      ],
      revisit: 'We are C% confident that the interval contains the population mean, in context. Values inside are plausible. Higher confidence: wider. Larger $n$: narrower, like $1/\\sqrt{n}$.',
    },
    {
      id: '4.4',
      ced: '4.4.A–C',
      title: 'Setting Up a Test for a Mean',
      minutes: 8,
      summary:
        'Use a one-sample t-test. The null hypothesis is $H_0: \\mu = \\mu_0$, or $H_0: \\mu_d = 0$ for matched pairs. Write hypotheses about parameters, not statistics. The conditions are the same as for an interval.',
      body: String.raw`### Which test?
| Data | Test |
|---|---|
| One sample | One-sample t-test for a population mean |
| Matched pairs | One-sample t-test for a population mean **difference** |
| Two independent groups | Two-sample t-test (topic 4.9) |

Ask one question: **does each value in the first list belong with one particular value in the second?** If so, the data are paired.

### Hypotheses

$$H_0: \mu = \mu_0$$

The alternative is $\mu < \mu_0$, $\mu > \mu_0$ or $\mu \ne \mu_0$. Choose it from the question asked, **before** you look at the data.

For matched pairs, use $H_0: \mu_d = 0$.

Always define the parameter: "$\mu$ is the mean battery life, in hours, of **all** batteries of this type."

Never write $H_0: \bar{x} = 10$. You already know $\bar{x}$. The test is about the population.

### Conditions
They are the same three as for the interval:
- **Randomization**
- **10% condition**, when sampling without replacement
- **Sample data:** normal population, $n \ge 30$, or no strong skew or outliers. For matched pairs, check the differences.

### Why pairing matters
People differ a lot from each other. Comparing each person with themself removes those differences, which leaves a smaller standard error. The simulation analyzes the same scores both ways.`,
      blocks: [
        { type: 'sim', sim: 'pairs-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which procedure fits?',
            buckets: ['One-sample t', 'Matched pairs t', 'Two-sample t'],
            items: [
              { label: 'Do 40 random cereal boxes average 500 grams?', bucket: 0, why: 'One group is compared with one fixed number.' },
              { label: 'Resting pulse of 20 people before and after 8 weeks of running', bucket: 1, why: 'Each person has two values that belong together.' },
              { label: 'Mean rent in random samples of apartments from two cities', bucket: 2, why: 'The two samples are independent.' },
              { label: 'Each of 15 fields is split in half, and each half gets a different fertilizer', bucket: 1, why: 'The two halves of one field form a pair.' },
              { label: '60 volunteers are randomly assigned to drug A or drug B', bucket: 2, why: 'Different people are in each group, with no matching.' },
              { label: 'Is the mean wait at a clinic more than 20 minutes?', bucket: 0, why: 'There is one sample and one claimed mean.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A company says its phones last 12 hours on a charge. You think the mean is lower. Which hypotheses should you test?',
        choices: [
          '$H_0: \\mu = 12$ and $H_a: \\mu < 12$',
          '$H_0: \\bar{x} = 12$ and $H_a: \\bar{x} < 12$',
          '$H_0: \\mu < 12$ and $H_a: \\mu = 12$',
          '$H_0: \\mu = 12$ and $H_a: \\mu \\ne 12$',
        ],
        answer: 0,
        explanations: [
          'Correct. The null has the equals sign, and the alternative is what you suspect.',
          'Incorrect. Hypotheses are about the population mean, not the sample mean.',
          'Incorrect. The null hypothesis is the statement of equality.',
          'Incorrect. You suspect one direction, so use a one-sided alternative.',
        ],
      },
      checkpoints: [
        {
          question: 'A random sample of 12 values has one extreme outlier. Nothing is known about the population’s shape. Is a one-sample t-test appropriate?',
          choices: [
            'No, because n < 30 and the sample has an outlier',
            'Yes, because the sample is random',
            'Yes, because t-tests are made for small samples',
            'No, because n must be at least 30 for any t-test',
          ],
          answer: 0,
          explanations: [
            'Correct. With $n < 30$, the sample must be free of strong skew and outliers.',
            'Incorrect. Randomization is only one of the conditions.',
            'Incorrect. A small sample still has to meet the sample data condition.',
            'Incorrect. Smaller samples are fine if the data show no strong skew or outliers.',
          ],
        },
        {
          question: '10 students take a test before and after a course. Why is a matched pairs test better than a two-sample test?',
          choices: [
            'It removes the differences between students, so the standard error is smaller',
            'It gives more degrees of freedom',
            'It doesn’t need any conditions',
            'It always gives a smaller mean difference',
          ],
          answer: 0,
          explanations: [
            'Correct. Also, the two lists aren’t independent, so the two-sample test isn’t valid.',
            'Incorrect. It has fewer: 9 instead of up to 18.',
            'Incorrect. It has the same three conditions, checked on the differences.',
            'Incorrect. The mean difference is the same either way.',
          ],
        },
      ],
      revisit: 'One-sample t-test: $H_0: \\mu = \\mu_0$. Matched pairs: $H_0: \\mu_d = 0$. Parameters only, in context. Same conditions as the interval. Paired if each value has a partner.',
    },
    {
      id: '4.5',
      ced: '4.5.A–C',
      title: 'Carrying Out a Test for a Mean',
      minutes: 9,
      summary:
        'The test statistic is $t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$ with $n - 1$ degrees of freedom. Find the p-value, compare it with $\\alpha$, and write a conclusion in context about the alternative hypothesis.',
      body: String.raw`### The test statistic

$$t = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \qquad df = n - 1$$

It counts how many standard errors the sample mean is from the claimed mean. For matched pairs, use $\bar{x}_d$, $s_d$ and $\mu_0 = 0$.

### The p-value
The **p-value** is the probability of a test statistic **at least as extreme** as yours, in the direction of $H_a$, **if $H_0$ is true**. For a two-sided test, count both tails.

### The decision
- p-value $\le \alpha$: **reject** $H_0$. There is convincing evidence for $H_a$.
- p-value $> \alpha$: **fail to reject** $H_0$. There is not convincing evidence for $H_a$.

Never "accept" $H_0$, and never say that you "proved" anything.

` + steps({
        title: 'Batteries should last 10 hours. A random 36 average 9.6 hours with s = 1.2. Is the true mean lower? Use α = 0.05.',
        steps: [
          { title: 'State', body: '$H_0: \\mu = 10$ and $H_a: \\mu < 10$, where $\\mu$ is the mean life of all batteries of this type.' },
          { title: 'Check', body: 'One-sample t-test. Random sample. 36 is less than 10% of all these batteries. $n = 36 \\ge 30$.' },
          { title: 'Calculate', body: '$t = \\dfrac{9.6 - 10}{1.2/\\sqrt{36}} = \\dfrac{-0.4}{0.2} = -2.0$ with $df = 35$' },
          { title: 'Find the p-value', body: '$P(t_{35} \\le -2.0) \\approx 0.027$' },
          { title: 'Conclude', body: '$0.027 \\le 0.05$, so reject $H_0$. There is convincing evidence that the mean life of all batteries of this type is less than 10 hours.' },
        ],
        answer: 't = −2.0, p ≈ 0.027: reject H₀.',
      }) + String.raw`

Interpreting that p-value: "If the mean battery life really is 10 hours, there is about a 2.7% chance of a random sample of 36 with a mean of 9.6 hours or less."

### Tests and intervals agree
A two-sided test at $\alpha = 0.05$ rejects $H_0$ when the 95% interval doesn't contain $\mu_0$.`,
      blocks: [{ type: 'sim', sim: 't-lab', props: { preset: 'test' } }],
      precheck: {
        question: 'A random sample of 25 has mean 52 and s = 10. What is t for testing $H_0: \\mu = 48$?',
        choices: ['2.0', '0.4', '10', '−2.0'],
        answer: 0,
        explanations: [
          'Correct. $(52 - 48)/(10/\\sqrt{25}) = 4/2 = 2$.',
          'Incorrect. Divide by the standard error, 2, not by $s$.',
          'Incorrect. That divides by $s/n = 0.4$.',
          'Incorrect. The sample mean is above 48, so $t$ is positive.',
        ],
      },
      checkpoints: [
        {
          question: 'A test of $H_0: \\mu = 30$ against $H_a: \\mu > 30$ gives a p-value of 0.18. Which conclusion is correct at α = 0.05?',
          choices: [
            'There is not convincing evidence that the population mean is greater than 30',
            'There is convincing evidence that the population mean is 30',
            'There is an 18% chance that the null hypothesis is true',
            'There is convincing evidence that the population mean is greater than 30',
          ],
          answer: 0,
          explanations: [
            'Correct. $0.18 > 0.05$, so you fail to reject $H_0$.',
            'Incorrect. Failing to reject doesn’t show that $H_0$ is true.',
            'Incorrect. The p-value is calculated by assuming that $H_0$ is true.',
            'Incorrect. That needs a p-value of at most 0.05.',
          ],
        },
        {
          question: 'With the same $\\bar{x}$, s and hypotheses, what happens to t and the p-value if n is larger? ($\\bar{x}$ is on the side of $H_a$.)',
          choices: [
            't moves farther from 0 and the p-value gets smaller',
            't moves closer to 0 and the p-value gets larger',
            't stays the same and the p-value gets smaller',
            'Neither changes, because the mean is the same',
          ],
          answer: 0,
          explanations: [
            'Correct. The standard error shrinks, so the same gap is more standard errors.',
            'Incorrect. That would happen with a smaller sample.',
            'Incorrect. $t$ includes $\\sqrt{n}$, so it changes.',
            'Incorrect. The standard error depends on $n$.',
          ],
        },
      ],
      revisit: '$t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$, $df = n - 1$. p-value: chance of a result this extreme if $H_0$ is true. p ≤ α: reject. Conclude about $H_a$, in context.',
    },
    {
      id: '4.6',
      ced: '4.6.A–C',
      title: 'Sampling Distributions for a Difference in Means',
      minutes: 6,
      summary:
        'For two independent samples, $\\bar{x}_1 - \\bar{x}_2$ has mean $\\mu_1 - \\mu_2$. Its variance is the sum of the two variances. It is approximately normal if both populations are normal or both samples have at least 30 values.',
      body: String.raw`### Center and spread

$$\mu_{\bar{x}_1 - \bar{x}_2} = \mu_1 - \mu_2$$

$$\sigma_{\bar{x}_1 - \bar{x}_2} = \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}$$

You subtract the means, but you **add** the variances. Each sample brings its own uncertainty. You can never add the standard deviations themselves.

### Conditions
- **Randomization:** two independent random samples, or treatments that are randomly assigned.
- **10% condition:** each sample is at most 10% of its population. An **experiment** doesn't need this.
- **Shape:** both populations are normal, or $n_1 \ge 30$ **and** $n_2 \ge 30$.

` + steps({
        title: 'Plant A averages 70 cm and plant B averages 67 cm. How likely is it that a sample of B has the higher mean?',
        steps: [
          { title: 'Data', body: 'A: $\\sigma = 6$ and $n = 36$. B: $\\sigma = 8$ and $n = 64$. Both are random samples.' },
          { title: 'Mean of the difference', body: '$\\mu_A - \\mu_B = 70 - 67 = 3$ cm' },
          { title: 'SD of the difference', body: '$\\sqrt{\\dfrac{6^2}{36} + \\dfrac{8^2}{64}} = \\sqrt{1 + 1} = 1.41$ cm' },
          { title: 'Standardize', body: 'B is higher when $\\bar{x}_A - \\bar{x}_B < 0$: $z = \\dfrac{0 - 3}{1.41} = -2.12$' },
          { title: 'Find the probability', body: '$P(Z < -2.12) \\approx 0.017$' },
        ],
        answer: 'About 1.7%. Both samples have at least 30 plants, so the normal model is reasonable.',
      }),
      precheck: {
        question: 'Two independent sample means have standard deviations 3 and 4. What is the standard deviation of their difference?',
        choices: ['5', '7', '1', '25'],
        answer: 0,
        explanations: [
          'Correct. $\\sqrt{3^2 + 4^2} = 5$.',
          'Incorrect. Add variances, not standard deviations.',
          'Incorrect. Variances add, even for a difference.',
          'Incorrect. That is the variance. Take the square root.',
        ],
      },
      checkpoints: [
        {
          question: 'Sample 1 has n = 50 from a skewed population. Sample 2 has n = 12 from a normal population. Can a normal model be used for $\\bar{x}_1 - \\bar{x}_2$?',
          choices: [
            'Yes, because $\\bar{x}_1$ is approximately normal and $\\bar{x}_2$ is normal',
            'No, because one sample is smaller than 30',
            'No, because one population is skewed',
            'Yes, because the two samples total more than 30',
          ],
          answer: 0,
          explanations: [
            'Correct. Each sample mean is at least approximately normal, for its own reason, so the difference is too.',
            'Incorrect. A sample from a normal population can be any size.',
            'Incorrect. That sample has 50 values, which is enough.',
            'Incorrect. Check each sample separately. The total doesn’t matter.',
          ],
        },
        {
          question: 'Both sample sizes are multiplied by 4. What happens to the standard deviation of $\\bar{x}_1 - \\bar{x}_2$?',
          choices: ['It is cut in half', 'It is cut to one-fourth', 'It doubles', 'It stays the same'],
          answer: 0,
          explanations: [
            'Correct. Each variance is one-fourth as large, and $\\sqrt{1/4} = 1/2$.',
            'Incorrect. That is what happens to the variance.',
            'Incorrect. Larger samples reduce the spread.',
            'Incorrect. The sample sizes are in both denominators.',
          ],
        },
      ],
      revisit: 'Mean $\\mu_1 - \\mu_2$; SD $\\sqrt{\\sigma_1^2/n_1 + \\sigma_2^2/n_2}$ (variances add). Independent random samples or random assignment. Each sample: normal population or $n \\ge 30$.',
    },
    {
      id: '4.7–4.8',
      ced: '4.7.A–D, 4.8.A–B',
      title: 'Confidence Intervals for a Difference in Means',
      minutes: 9,
      summary:
        'A two-sample t-interval is $(\\bar{x}_1 - \\bar{x}_2) \\pm t^*\\sqrt{s_1^2/n_1 + s_2^2/n_2}$, with degrees of freedom from technology. If 0 is inside, there isn’t convincing evidence of a difference.',
      body: String.raw`### The two-sample t-interval

$$(\bar{x}_1 - \bar{x}_2) \pm t^* \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

The square root is the **standard error**. Get df from your calculator. It is always between the smaller of $n_1 - 1$ and $n_2 - 1$, and $n_1 + n_2 - 2$.

If your calculator asks about **pooling**, choose **No**.

### Conditions
- **Randomization:** two independent random samples or a randomized experiment.
- **10% condition** for each sample. An experiment doesn't need it.
- **Sample data:** both $n \ge 30$, or both populations are normal. If either sample is under 30, **both** samples should show no strong skew or outliers.

` + steps({
        title: '36 random students at East exercise 24.5 min a day (s = 6). 25 at West exercise 21 min (s = 5). Find a 95% interval.',
        steps: [
          { title: 'Name it', body: 'Two-sample t-interval for $\\mu_E - \\mu_W$, the difference in mean daily exercise time for all students at the two schools.' },
          { title: 'Check', body: 'Independent random samples, each under 10% of its school. West has only 25, so graph both samples. Suppose neither shows strong skew or outliers.' },
          { title: 'Standard error', body: '$\\sqrt{\\dfrac{6^2}{36} + \\dfrac{5^2}{25}} = \\sqrt{1 + 1} = 1.41$' },
          { title: 'Margin of error', body: 'Technology gives $df = 56.9$ and $t^* = 2.00$. The margin is $2.00(1.41) = 2.83$.' },
          { title: 'Interval', body: '$3.5 \\pm 2.83$, or $(0.67, 6.33)$ minutes' },
        ],
        answer: 'We are 95% confident that the interval from 0.67 to 6.33 minutes contains the difference (East minus West) in mean daily exercise time for all students at the two schools.',
      }) + String.raw`

### Judging a claim
Look for **0**.
- **0 is inside:** the means could be equal. There isn't convincing evidence of a difference.
- **0 is outside:** there is convincing evidence of a difference. The sign tells you which mean is larger.

Here the whole interval is positive, so there is convincing evidence that East students exercise more on average.`,
      precheck: {
        question: 'A 95% interval for $\\mu_1 - \\mu_2$ is (−1.4, 5.8). What can you conclude?',
        choices: [
          'There isn’t convincing evidence that the means differ',
          'The means are equal',
          'Mean 1 is larger, because most of the interval is positive',
          'There is convincing evidence that the means differ',
        ],
        answer: 0,
        explanations: [
          'Correct. 0 is in the interval, so no difference is plausible.',
          'Incorrect. 0 is plausible, but so are many other values.',
          'Incorrect. Negative values are plausible too.',
          'Incorrect. That needs an interval without 0.',
        ],
      },
      checkpoints: [
        {
          question: 'Two independent samples have $s_1 = 10$, $n_1 = 50$ and $s_2 = 6$, $n_2 = 18$. What is the standard error of the difference in means?',
          choices: ['2', '4', '2.83', '0.53'],
          answer: 0,
          explanations: [
            'Correct. $\\sqrt{100/50 + 36/18} = \\sqrt{2 + 2} = 2$.',
            'Incorrect. That is the variance. Take the square root.',
            'Incorrect. That adds the two standard errors, $1.41 + 1.41$.',
            'Incorrect. Square each $s$ before you divide by $n$.',
          ],
        },
        {
          question: 'For samples of 20 and 35, which could be the degrees of freedom for a two-sample t-interval?',
          choices: ['41.6', '54.8', '16.2', '55'],
          answer: 0,
          explanations: [
            'Correct. It must be between 19 and 53. It doesn’t have to be a whole number.',
            'Incorrect. The largest possible value is $20 + 35 - 2 = 53$.',
            'Incorrect. The smallest possible value is $20 - 1 = 19$.',
            'Incorrect. That is the total number of values.',
          ],
        },
      ],
      revisit: '$(\\bar{x}_1 - \\bar{x}_2) \\pm t^*\\sqrt{s_1^2/n_1 + s_2^2/n_2}$, no pooling, df from technology. 0 inside: no convincing difference. State the order of subtraction and both populations.',
    },
    {
      id: '4.9–4.10',
      ced: '4.9.A–C, 4.10.A–C',
      title: 'Tests for a Difference in Means',
      minutes: 10,
      summary:
        'A two-sample t-test has $H_0: \\mu_1 = \\mu_2$. Its statistic is the difference in sample means divided by the standard error. Conclude about the two populations, in context, and only claim cause when treatments were randomly assigned.',
      body: String.raw`### Hypotheses

$$H_0: \mu_1 = \mu_2 \quad\text{or}\quad H_0: \mu_1 - \mu_2 = 0$$

The alternative is $\mu_1 < \mu_2$, $\mu_1 > \mu_2$ or $\mu_1 \ne \mu_2$. Say what each $\mu$ stands for. The conditions are the same as for the two-sample interval.

### The test statistic

$$t = \frac{(\bar{x}_1 - \bar{x}_2) - 0}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

Get df and the p-value from technology.

` + steps({
        title: '85 students are randomly assigned to study by quizzing or rereading. Does quizzing give higher scores? (α = 0.05)',
        steps: [
          { title: 'Data', body: 'Quizzing: mean 78, $s = 10$, $n = 40$. Rereading: mean 72, $s = 12$, $n = 45$.' },
          { title: 'State', body: '$H_0: \\mu_Q = \\mu_R$ and $H_a: \\mu_Q > \\mu_R$, the true mean scores for students like these under each method.' },
          { title: 'Check', body: 'Two-sample t-test. The treatments were randomly assigned, so the 10% condition isn’t needed. Both groups have at least 30.' },
          { title: 'Calculate', body: '$t = \\dfrac{78 - 72}{\\sqrt{\\frac{10^2}{40} + \\frac{12^2}{45}}} = \\dfrac{6}{2.39} = 2.51$' },
          { title: 'Find the p-value', body: 'With $df = 82.7$, $P(t \\ge 2.51) \\approx 0.007$.' },
          { title: 'Conclude', body: '$0.007 \\le 0.05$, so reject $H_0$. There is convincing evidence that quizzing gives a higher mean score than rereading for students like these.' },
        ],
        answer: 't = 2.51, p ≈ 0.007: reject H₀.',
      }) + String.raw`

### What can you conclude?
| How the data were collected | What it allows |
|---|---|
| Random **assignment** to groups | A claim about **cause** |
| Random **sampling** from a population | A claim about that **population** |

The students above were assigned at random, so the quizzes **caused** the higher scores. They weren't sampled at random, so the claim is about students like them.

### Interpreting the p-value
"**If the two study methods give the same mean score**, there is about a 0.7% chance of a difference of 6 points or more in favor of quizzing." Always include the part that starts with "if."`,
      precheck: {
        question: 'Which null hypothesis fits a two-sample t-test comparing mean heights of two plant species?',
        choices: ['$H_0: \\mu_1 - \\mu_2 = 0$', '$H_0: \\bar{x}_1 = \\bar{x}_2$', '$H_0: \\mu_1 > \\mu_2$', '$H_0: \\mu_d = 0$'],
        answer: 0,
        explanations: [
          'Correct. It says that the two population means are equal.',
          'Incorrect. Hypotheses are about population means.',
          'Incorrect. The null hypothesis is a statement of equality.',
          'Incorrect. That is for matched pairs, and these samples are independent.',
        ],
      },
      checkpoints: [
        {
          question: 'Random samples from two cities give a two-sample t-test with a p-value of 0.003. City A’s mean commute is longer. Which conclusion is justified?',
          choices: [
            'There is convincing evidence that City A’s mean commute is longer, but not of what causes it',
            'Living in City A causes longer commutes',
            'Every commute in City A is longer than every commute in City B',
            'There is a 0.3% chance that the two means are equal',
          ],
          answer: 0,
          explanations: [
            'Correct. Random sampling supports a claim about the populations. Without random assignment, there is no claim about cause.',
            'Incorrect. People weren’t randomly assigned to cities.',
            'Incorrect. The test compares means, not individuals.',
            'Incorrect. The p-value assumes that the means are equal. It isn’t the chance that they are.',
          ],
        },
        {
          question: 'Two samples have means 20 and 17. Both have s = 6 and n = 32. What is the two-sample t statistic?',
          choices: ['2.0', '2.83', '0.5', '1.33'],
          answer: 0,
          explanations: [
            'Correct. $SE = \\sqrt{36/32 + 36/32} = 1.5$, and $3/1.5 = 2$.',
            'Incorrect. That uses the standard error of only one sample, 1.06.',
            'Incorrect. That divides by $s$ instead of the standard error.',
            'Incorrect. That divides by 2.25, the variance. Take the square root.',
          ],
        },
      ],
      revisit: '$H_0: \\mu_1 = \\mu_2$. $t = (\\bar{x}_1 - \\bar{x}_2)/\\sqrt{s_1^2/n_1 + s_2^2/n_2}$. Random assignment → cause. Random sampling → population. p-value: chance of this result if the means are equal.',
    },
  ],
};

export default pack;
