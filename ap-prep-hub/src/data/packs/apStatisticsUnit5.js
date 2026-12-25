/**
 * AP Statistics Unit 5: Regression Analysis — study pack.
 *
 * Written against the revised AP Statistics CED (effective Fall 2026, topics
 * 5.1–5.5). Following it, coefficients, r and r² come from technology, so no
 * hand formulas are taught, and there is no inference for slopes (the old
 * Unit 9 is gone). The used-car example and all other data are invented, except
 * Anscombe's quartet in corr-lab (F. J. Anscombe, 1973). Every number was
 * recomputed.
 *
 * Simulations: corr-lab (Apex), squares-lab (rebuilt from the Least Squares
 * Explorer MicroSim in Dan McCreary's Statistics course, CC BY-NC-SA 4.0; see
 * `credits`) and regression-lab, shared with AP Precalculus.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-statistics/unit-5',
  subject: 'AP Statistics',
  unit: 'Unit 5: Regression Analysis',
  examWeight: '10–20% of the exam',
  intro:
    'So far you’ve studied one variable at a time. Here you study two measurements taken on the same individuals: how they move together, how to predict one from the other, and how to tell when a line is the wrong model. ' +
    'Your calculator finds the numbers. The exam tests whether you can say what they mean.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Statistics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/statistics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The "Least squares" simulation is rebuilt from its Least Squares Explorer MicroSim.',
    },
  ],
  sections: [
    {
      id: '5.1',
      ced: '5.1.A–C',
      title: 'Scatterplots',
      minutes: 6,
      summary:
        'A scatterplot shows two quantitative variables measured on the same individuals. Put the explanatory variable on the x-axis. Describe the form, direction, strength and unusual features, always in context.',
      body: String.raw`### Setting it up
Each dot is **one individual** with two measurements.

- The **explanatory variable** goes on the $x$-axis. You use it to explain or predict.
- The **response variable** goes on the $y$-axis. It's what you want to predict.

For example, use a car's **age** (explanatory) to predict its **price** (response).

### Four things to describe
| Feature | Words to use |
|---|---|
| **Form** | Linear or nonlinear |
| **Direction** | Positive or negative |
| **Strength** | Strong, moderate or weak |
| **Unusual features** | Clusters, or points that don't fit the pattern |

**Positive** means that as $x$ increases, $y$ **tends to** increase. **Negative** means that $y$ tends to decrease. "Tends to" matters, because the pattern won't hold for every pair of points.

**Strength** is how closely the points follow the pattern. It's not how steep the pattern is.

### Write it in context
A full-credit description names all four features **and** both variables:

> There is a strong, negative, linear association between a car's age and its price. One 8-year-old car has a much higher price than others of its age.

If you leave out the variables, you usually lose the point.`,
      blocks: [
        sort('Which feature does the sentence describe?', ['Form', 'Direction', 'Strength', 'Unusual feature'], [
          ['The points follow a curve', 0, 'Linear or nonlinear is the form.'],
          ['Taller players tend to weigh more', 1, 'Both increase together, so the direction is positive.'],
          ['The points are very close to the pattern', 2, 'Closeness to the pattern is strength.'],
          ['One runner is far from all the others', 3, 'This point doesn’t fit the pattern.'],
          ['Older cars tend to cost less', 1, 'One increases as the other decreases, so the direction is negative.'],
          ['The points form two separate groups', 3, 'Clusters are an unusual feature.'],
        ]),
      ],
      precheck: q(
        'A researcher wants to use hours of sleep to predict reaction time. Which variable goes on the x-axis?',
        ['Hours of sleep', 'Reaction time', 'Either one, because the choice doesn’t matter', 'The one with larger values'],
        [
          'Correct. It’s the explanatory variable, the one used to predict.',
          'Incorrect. Reaction time is the response, so it goes on the y-axis.',
          'Incorrect. The regression line for predicting y from x depends on this choice.',
          'Incorrect. The size of the values doesn’t matter.',
        ]
      ),
      checkpoints: [
        q(
          'Points on a scatterplot fall from upper left to lower right, very close to a straight line. Which description is best?',
          ['Strong, negative, linear', 'Weak, negative, linear', 'Strong, positive, linear', 'Strong, negative, nonlinear'],
          [
            'Correct. They’re close to the pattern, they go down, and the pattern is straight.',
            'Incorrect. Points close to the pattern make it strong.',
            'Incorrect. The response goes down as x increases.',
            'Incorrect. The points follow a straight line.',
          ]
        ),
        q(
          'Which is the best evidence that an association is strong?',
          [
            'The points are close to the overall pattern',
            'The pattern is very steep',
            'The scatterplot has many points',
            'The response values are large',
          ],
          [
            'Correct. Strength is about how little the points scatter around the pattern.',
            'Incorrect. Steepness depends on the units. A shallow pattern can be strong.',
            'Incorrect. A large data set can have a weak association.',
            'Incorrect. The size of the values says nothing about scatter.',
          ]
        ),
      ],
      revisit:
        'Explanatory on x, response on y. Describe form, direction, strength and unusual features, in context, and say "tends to". Strength is closeness to the pattern, not steepness.',
    },
    {
      id: '5.2',
      ced: '5.2.A',
      title: 'Correlation',
      minutes: 7,
      summary:
        'The correlation r measures the direction and strength of a linear association. It has no units and is always from −1 to 1. A strong r doesn’t prove that the pattern is linear or that one variable causes the other.',
      body: String.raw`### What r tells you
- Its **sign** gives the direction.
- Its **distance from 0** gives the strength of the **linear** association.
- $r = 1$ or $r = -1$ means every point is exactly on a line.
- $r = 0$ means there's **no linear** association.

$r = -0.9$ is **stronger** than $r = 0.6$, because it's farther from 0.

### Facts about r
- It has **no units**. Changing inches to centimeters doesn't change it.
- It's the same if you swap $x$ and $y$.
- It can't be less than $-1$ or greater than $1$.

### Two warnings
**A strong r doesn't mean a line is right.** Points on a gentle curve can have $r = 0.95$. Always look at the graph.

In the same way, $r$ near 0 doesn't mean there's no pattern. A perfect U shape can have $r = 0$.

**Correlation doesn't prove causation.** Towns with more firefighters at a fire tend to have more fire damage. The firefighters don't cause the damage. Larger fires bring more of both.

Only a well-designed **experiment**, with random assignment, supports a cause-and-effect claim.

### Interpreting r in context

> The correlation of −0.90 shows a strong, negative, linear association between a car's age and its price.

Only say "linear" if the scatterplot shows it.`,
      blocks: [sim('corr-lab', 'slide')],
      precheck: q(
        'Which correlation shows the strongest linear association?',
        ['r = −0.85', 'r = 0.70', 'r = 0', 'r = −0.10'],
        [
          'Correct. It’s the farthest from 0. The sign only gives the direction.',
          'Incorrect. It’s closer to 0 than −0.85.',
          'Incorrect. This means no linear association.',
          'Incorrect. This is very close to 0.',
        ]
      ),
      checkpoints: [
        q(
          'The correlation between height in inches and weight in pounds is 0.72. The heights are changed to centimeters. What is the new correlation?',
          ['0.72', '0.72 × 2.54', '0.72 ÷ 2.54', 'It can’t be found without the data'],
          [
            'Correct. Correlation has no units, so a change of units doesn’t affect it.',
            'Incorrect. This would be greater than 1, which is impossible.',
            'Incorrect. Changing units doesn’t change $r$.',
            'Incorrect. You already know it. A change of units never changes $r$.',
          ]
        ),
        q(
          'Cities with more ice cream sales tend to have more drownings, with r = 0.81. Which conclusion is best?',
          [
            'There’s a strong association, which hot weather might explain',
            'Ice cream causes drownings',
            'Banning ice cream would lower drownings',
            'The correlation must have been calculated wrong',
          ],
          [
            'Correct. A third variable can move both.',
            'Incorrect. Correlation alone doesn’t show cause.',
            'Incorrect. This assumes ice cream is the cause.',
            'Incorrect. The variables can be strongly associated without one causing the other.',
          ]
        ),
      ],
      revisit:
        'r is from −1 to 1, has no units and measures only linear association. Distance from 0 is strength. A strong r doesn’t prove the form is linear, and it never proves cause.',
    },
    {
      id: '5.3',
      ced: '5.3.A',
      title: 'Making Predictions with a Line',
      minutes: 6,
      summary:
        'A linear regression model, $\\hat{y} = a + bx$, predicts the response from the explanatory variable. Predictions inside the range of the data are more trustworthy than predictions outside it.',
      body: String.raw`### The model

$$\hat{y} = a + bx$$

- $\hat{y}$ is a y with a hat. It's the **predicted** response, not the actual one.
- $a$ is the **y-intercept**.
- $b$ is the **slope**.

Always define your variables, or write the equation in words. The hat on the response earns points:

$$\widehat{\text{price}} = 22.0 - 1.8(\text{age})$$

Here price is in **thousands of dollars** and age is in **years**. The cars in the data were 1 to 10 years old.

### Inside or outside the data?
| | Interpolation | Extrapolation |
|---|---|---|
| $x$ is | Inside the data's range | Outside it |
| Example | A 5-year-old car | A 15-year-old car |
| Trust it? | More | Less, and less the farther out you go |

${steps({
  title: 'Predict the price of a 5-year-old car and a 15-year-old car.',
  steps: [
    { title: 'Age 5', body: '$22.0 - 1.8(5) = 13.0$, so the predicted price is 13.0 thousand dollars.' },
    { title: 'Age 15', body: '$22.0 - 1.8(15) = -5.0$, so the predicted price is −5.0 thousand dollars.' },
    { title: 'Compare each age with the data', body: 'The data run from 1 to 10 years. Age 5 is inside the range. Age 15 is far outside it.' },
    { title: 'Decide', body: 'The second prediction is extrapolation, and a negative price makes no sense. Don’t use it.' },
  ],
  answer: '13.0 thousand dollars is reasonable. The prediction for 15 years is not.',
})}`,
      precheck: q(
        'A model is ŷ = 40 + 3x. What does it predict when x = 10?',
        ['70', '430', '43', '30'],
        [
          'Correct. $40 + 3(10) = 70$.',
          'Incorrect. This adds 40 and 3 first. Multiply 3 by 10 before adding.',
          'Incorrect. This uses x = 1.',
          'Incorrect. This leaves out the y-intercept.',
        ]
      ),
      checkpoints: [
        q(
          'A line for predicting children’s height was made from ages 2 to 12. Someone uses it to predict height at age 40. What is the main problem?',
          [
            'It’s extrapolation, and the pattern may not continue',
            'It’s interpolation, which is never reliable',
            'The correlation will be greater than 1',
            'Age should be the response variable',
          ],
          [
            'Correct. People stop growing, so the line would predict a height far too large.',
            'Incorrect. 40 is outside the range from 2 to 12, so this is extrapolation. Interpolation is the more reliable one.',
            'Incorrect. Making a prediction doesn’t change $r$, which is never greater than 1.',
            'Incorrect. Age is used to predict height, so it’s the explanatory variable.',
          ]
        ),
        q(
          'Why does the equation use ŷ instead of y?',
          [
            'It gives predicted values, which usually differ from the actual ones',
            'It gives the average of all the actual responses',
            'It shows that the slope is an estimate of x',
            'It shows that x and y can be swapped',
          ],
          [
            'Correct. The hat means "predicted".',
            'Incorrect. That is $\\bar{y}$, one number.',
            'Incorrect. The slope isn’t an estimate of $x$.',
            'Incorrect. The line for predicting $x$ from $y$ is different.',
          ]
        ),
      ],
      revisit:
        'ŷ = a + bx gives a predicted response. Define the variables and keep the hat. Interpolation is inside the range of x-values. Extrapolation is outside it and is less reliable.',
    },
    {
      id: '5.4',
      ced: '5.4.A–C',
      title: 'Residuals and Residual Plots',
      minutes: 8,
      summary:
        'A residual is the actual value minus the predicted value. If a residual plot looks random, a line is appropriate. If it curves, a line is the wrong model.',
      body: String.raw`### The definition

$$\text{residual} = y - \hat{y}$$

**Actual minus predicted**, in that order.

| Residual | The point is | The model |
|---|---|---|
| Positive | Above the line | **Underpredicted** |
| Negative | Below the line | **Overpredicted** |
| Zero | On the line | Was exactly right |

${steps({
  title: 'A 5-year-old car sells for 14.2 thousand dollars. The model is ŷ = 22.0 − 1.8x. Find and interpret the residual.',
  steps: [
    { title: 'Predict', body: '$\\hat{y} = 22.0 - 1.8(5) = 13.0$' },
    { title: 'Subtract: actual minus predicted', body: '$14.2 - 13.0 = 1.2$' },
    { title: 'Interpret in context', body: 'This car’s actual price was 1.2 thousand dollars **more than** the model predicted for its age. The model underpredicted.' },
  ],
  answer: 'The residual is 1.2 thousand dollars.',
})}

### Residual plots
Graph each residual against $x$, or against $\hat{y}$. Then look for a pattern.

- **Random scatter around 0:** the linear model is **appropriate**.
- **A curve:** the linear model is **not** the best one. The data bend in a way a line can't follow.

Look for the leftover pattern, not for small residuals. A curve in the residual plot can show up even when $r$ is 0.95.

**Watch your words:** "no pattern in the **residual plot**" is good news. It doesn't mean there's no pattern in the data.`,
      blocks: [sim('regression-lab', 'growth')],
      precheck: q(
        'A model predicts 50, and the actual value is 46. What is the residual?',
        ['−4', '4', '96', '−8%'],
        [
          'Correct. $46 - 50 = -4$. The model overpredicted.',
          'Incorrect. This is predicted minus actual. Switch the order.',
          'Incorrect. This adds the values. Subtract them.',
          'Incorrect. A residual is a difference in the units of $y$, not a percent.',
        ]
      ),
      checkpoints: [
        q(
          'The residual plot for a linear model has a clear U shape. What should you conclude?',
          [
            'A linear model isn’t the most appropriate for these data',
            'A linear model is appropriate because there is a pattern',
            'The correlation must be 0',
            'The residuals were calculated wrong',
          ],
          [
            'Correct. A curve in the residuals means the data have a bend that the line misses.',
            'Incorrect. You want no pattern in a residual plot.',
            'Incorrect. $r$ can be strong even when the data curve.',
            'Incorrect. A pattern is information about the model, not a mistake.',
          ]
        ),
        q(
          'A student’s residual from a model that predicts test scores from study time is −6 points. What does this mean?',
          [
            'The student scored 6 points lower than the model predicted',
            'The student scored 6 points higher than the model predicted',
            'The student’s score was 6 points below the class average',
            'Each hour of study lowers a score by 6 points',
          ],
          [
            'Correct. Negative means the actual score is below the predicted score.',
            'Incorrect. That would be a positive residual.',
            'Incorrect. A residual compares with the prediction, not with the average.',
            'Incorrect. That would be a slope.',
          ]
        ),
      ],
      revisit:
        'Residual = actual − predicted. Positive: above the line, the model underpredicted. A random residual plot supports a linear model. A curved one means a line is the wrong form, even if r is strong.',
    },
    {
      id: '5.5a',
      ced: '5.5.A',
      title: 'The Least-Squares Line and r²',
      minutes: 8,
      summary:
        'The least-squares regression line makes the sum of the squared residuals as small as possible. It always passes through the point of means. The value r² is the proportion of variation in y that the linear relationship with x explains.',
      body: String.raw`### Which line is best?
Many lines go near the points. The **least-squares regression line** is the one that makes the **sum of the squared residuals** as small as possible.

- Squaring keeps positive and negative residuals from canceling.
- Your calculator finds $a$, $b$, $r$ and $r^2$.
- The line always passes through $(\bar{x}, \bar{y})$.

That last fact is useful. If the mean age is 5 and the mean price is 13.0, the line must predict 13.0 at age 5.

### The coefficient of determination
$r^2$ is the square of the correlation. Use this sentence and fill it in:

> About **[r² as a percent]** of the variation in **[response]** is explained by the linear relationship with **[explanatory]**.

For the cars, $r = -0.90$, so $r^2 = 0.81$:

> About 81% of the variation in price is explained by the linear relationship with age.

The other 19% comes from other things, such as mileage and condition.

### Going from r² back to r
Take the square root, then give $r$ the **same sign as the slope**.

${steps({
  title: 'Computer output gives r² = 64% and the line ŷ = 50 − 2.5x. Find the correlation.',
  steps: [
    { title: 'Write the percent as a decimal', body: '$r^2 = 0.64$' },
    { title: 'Take the square root', body: '$\\sqrt{0.64} = 0.80$, so $r$ is either 0.80 or −0.80.' },
    { title: 'Use the sign of the slope', body: 'The slope is −2.5, which is negative, so $r$ is negative.' },
  ],
  answer: 'r = −0.80',
})}`,
      blocks: [sim('squares-lab')],
      precheck: q(
        'What does the least-squares regression line minimize?',
        [
          'The sum of the squared residuals',
          'The sum of the residuals',
          'The number of points below the line',
          'The slope',
        ],
        [
          'Correct. That is where the name comes from.',
          'Incorrect. Positive and negative residuals cancel, so many bad lines have a sum of 0.',
          'Incorrect. It doesn’t count points.',
          'Incorrect. The slope can be any value.',
        ]
      ),
      checkpoints: [
        q(
          'For predicting plant height from hours of sunlight, r² = 0.72. Which interpretation is correct?',
          [
            'About 72% of the variation in height is explained by the linear relationship with sunlight',
            'About 72% of the plants are on the line',
            'The correlation between height and sunlight is 0.72',
            'Height increases by 0.72 for each extra hour of sunlight',
          ],
          [
            'Correct. It names the response, the explanatory variable and the variation explained.',
            'Incorrect. $r^2$ doesn’t count points on the line.',
            'Incorrect. The correlation is $\\sqrt{0.72} \\approx 0.85$ if the slope is positive.',
            'Incorrect. That would describe the slope.',
          ]
        ),
        q(
          'A data set has mean x = 10 and mean y = 25. Its least-squares line has slope 2. What is the y-intercept?',
          ['5', '45', '25', '15'],
          [
            'Correct. The line passes through (10, 25), so $25 = a + 2(10)$ and $a = 5$.',
            'Incorrect. This adds 20 instead of subtracting it.',
            'Incorrect. This is the mean of $y$, which the line predicts at x = 10, not at x = 0.',
            'Incorrect. This subtracts 10. Multiply the mean of $x$ by the slope first.',
          ]
        ),
      ],
      revisit:
        'The least-squares line has the smallest sum of squared residuals and passes through the point of means. r² is the percent of variation in y explained by the linear relationship with x. r has the same sign as the slope.',
    },
    {
      id: '5.5b',
      ced: '5.5.B',
      title: 'Interpreting Slope and Intercept',
      minutes: 7,
      summary:
        'The slope is the predicted change in the response for each one-unit increase in x. The y-intercept is the predicted response when x is 0, which sometimes makes no sense in context.',
      body: String.raw`### Two sentences to know

**Slope**
> For each additional **[one unit of x]**, the **predicted [y]** increases (or decreases) by **[slope and units]**.

**Y-intercept**
> When **[x]** is 0, the **predicted [y]** is **[intercept and units]**.

For the cars, $\hat{y} = 22.0 - 1.8x$:
- **Slope:** for each additional year of age, the predicted price decreases by 1.8 thousand dollars.
- **Y-intercept:** when a car's age is 0 years, the predicted price is 22.0 thousand dollars.

### What costs points
- Leaving out "**predicted**". The slope describes the model, not every car.
- Leaving out the **context** or the **units**.
- Saying that $x$ **causes** $y$ to change.

### When the intercept makes no sense
- **$x = 0$ is outside the data.** The cars were 1 to 10 years old, so age 0 is extrapolation.
- **The value is impossible.** A line that predicts height from arm length might give a height of −4 cm at an arm length of 0.

The intercept is still needed to place the line. It just may have no meaning by itself.

### Reading computer output
| Term | Coef |
|---|---|
| Constant | 22.0 |
| Age | −1.8 |

- **Constant** is the y-intercept.
- The row named for the **explanatory variable** gives the slope.
- "R-Sq" is $r^2$.`,
      blocks: [
        sort('Judge each interpretation of ŷ = 22.0 − 1.8x', ['Correct', 'Has a mistake'], [
          ['For each additional year, the predicted price falls by 1.8 thousand dollars', 0, 'It has “predicted”, the context and the units.'],
          ['Every year, each car loses exactly 1.8 thousand dollars', 1, 'The slope describes the predicted price, not every car.'],
          ['When age is 0, the predicted price is 22.0 thousand dollars', 0, 'This is what the intercept means.'],
          ['Getting older causes the price to fall by 1.8 thousand dollars', 1, 'The line comes from observed data, so it can’t prove cause.'],
          ['The predicted price falls by 22.0 for each year of age', 1, 'It uses the intercept in place of the slope.'],
        ]),
      ],
      precheck: q(
        'A model that predicts a taxi fare in dollars from miles is ŷ = 4 + 2.5x. What does 2.5 mean?',
        [
          'For each additional mile, the predicted fare rises by 2.50 dollars',
          'The predicted fare for 0 miles is 2.50 dollars',
          'Every ride costs 2.50 dollars',
          'For each additional dollar, the predicted distance rises by 2.5 miles',
        ],
        [
          'Correct. The slope is the predicted change in y for a one-unit increase in x.',
          'Incorrect. That is the intercept, 4 dollars.',
          'Incorrect. The slope is a rate for each mile.',
          'Incorrect. This swaps the variables.',
        ]
      ),
      checkpoints: [
        q(
          'Output for predicting exam score from hours studied lists Constant 58.2 and Hours 4.1. Which is the equation?',
          ['Predicted score = 58.2 + 4.1(hours)', 'Predicted score = 4.1 + 58.2(hours)', 'Predicted hours = 58.2 + 4.1(score)', 'Predicted score = 62.3(hours)'],
          [
            'Correct. Constant is the intercept. The row for the explanatory variable is the slope.',
            'Incorrect. The slope and the intercept are switched.',
            'Incorrect. The score is the response, so it’s the one being predicted.',
            'Incorrect. The two coefficients can’t be added together.',
          ]
        ),
        q(
          'A line for predicting a person’s weight from their height has a y-intercept of −150 pounds. What is the best explanation?',
          [
            'A height of 0 is far outside the data, so the intercept has no useful meaning',
            'The line was calculated wrong, because weight can’t be negative',
            'People with a height of 0 lose 150 pounds',
            'The correlation must be negative',
          ],
          [
            'Correct. The intercept helps place the line but describes no real person.',
            'Incorrect. A least-squares line can have a negative intercept and still predict well inside the data.',
            'Incorrect. No one has a height of 0.',
            'Incorrect. The sign of $r$ matches the slope, not the intercept.',
          ]
        ),
      ],
      revisit:
        'Slope: for each additional unit of x, the predicted y changes by b. Intercept: when x is 0, the predicted y is a. Say "predicted", give context and units, and don’t claim cause. In computer output, Constant is the intercept.',
    },
  ],
};

export default pack;
