/**
 * AP Computer Science A Unit 2: Selection and Iteration — study pack.
 *
 * Written against the AP Computer Science A CED effective Fall 2025 (topics
 * 2.1–2.12 in seven sections). Follows the CED's exclusions: no overriding
 * equals; only int, double and boolean; no negative operands with %; no
 * prefix ++ and no increments or assignments inside other expressions; only
 * the String methods on the Java Quick Reference (so one character is
 * s.substring(i, i + 1), not charAt). Two new simulations: a loop tracer
 * (for/while, a digit sum, string reversal and nested loops, traced one
 * condition check at a time with execution counts) and a Boolean lab (truth
 * tables for equivalence and De Morgan's law, and && short-circuiting a
 * divide by zero). The intelligent-textbook chapters mapped to this unit
 * teach Python, so nothing was adapted from them; written from the CED.
 *
 * Import-free so scripts/prerender.mjs can load it. Bodies use the md tag:
 * ~ stands for a backtick, so ~x~ is inline code and ~~~java opens a block.
 */

const md = (s, ...v) => String.raw(s, ...v).replace(/~/g, '`');
const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const tracer = (preset) => ({ type: 'sim', sim: 'loop-tracer', props: { preset } });

const pack = {
  slug: 'ap-computer-science-a/unit-2',
  subject: 'AP Computer Science A',
  unit: 'Unit 2: Selection and Iteration',
  examWeight: '25–35% of the exam',
  intro:
    'Making decisions and repeating: Boolean expressions, if and else-if chains, De Morgan\'s law, while and for loops, the standard ' +
    'algorithms (digits, counting, minimum and maximum, averages, scanning a string), nested loops, and counting how many times a ' +
    'statement runs. It\'s the biggest unit on the exam, and free-response question 1 is built on it.',
  sections: [
    {
      id: '2.1–2.2',
      ced: '2.1.A, 2.2.A',
      title: 'Selection, Repetition, and Boolean Expressions',
      minutes: 8,
      summary:
        'Algorithms are built from sequencing, selection (a true-or-false decision) and repetition, and their order changes the result. ' +
        'Relational operators (==, !=, <, >, <=, >=) produce a boolean. On primitives == compares values; on objects it compares ' +
        'references, so use equals to compare String contents.',
      body: md`### Three building blocks
Every algorithm is made of:
- **Sequencing**: steps run in order, one after another.
- **Selection**: a true-or-false decision picks what runs next. "If it's raining, take an umbrella."
- **Repetition**: a process repeats until a desired outcome is reached. "Stir until the sugar dissolves."

The order matters. Checking the weather *before* you leave and checking it after you're soaked are different algorithms.

### Relational operators
These compare two values and give a ~boolean~:
- ~==~ equal, ~!=~ not equal
- ~<~, ~>~, ~<=~, ~>=~ for numbers

~~~java
int score = 82;
boolean passed = score >= 70;
boolean full = score == 100;
~~~
~passed~ is true and ~full~ is false. Arithmetic happens first, so ~x * 2 >= 10~ multiplies, then compares. Don't mix up ~=~ (assigns) with ~==~ (compares).

### == on primitives vs. objects
With primitives (~int~, ~double~, ~boolean~), ~==~ compares the **values**. With reference types, ~==~ compares the **references**: do these two variables point to the same object?

~~~java
String a = new String("hi");
String b = new String("hi");
System.out.println(a == b);
System.out.println(a.equals(b));
~~~
The first line prints false: two different objects. The second prints true: same characters.

To compare the contents of two Strings, use ~equals~. Section 2.5–2.6 has more on comparing objects.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which building block is each step?',
            buckets: ['Sequencing', 'Selection', 'Repetition'],
            items: [
              { label: 'Put on socks, then shoes', bucket: 0, why: 'Two steps in a fixed order, with no decision and no repeat.' },
              { label: 'If the light is red, stop; otherwise go', bucket: 1, why: 'A true-or-false test picks one of two actions.' },
              { label: 'Keep knocking until someone answers', bucket: 2, why: 'The same step repeats until an outcome is reached.' },
              { label: 'If you have a coupon, take 5 dollars off', bucket: 1, why: 'The discount happens only when the condition is true.' },
              { label: 'Reread the paragraph until you can summarize it', bucket: 2, why: 'Repeats until the goal is met.' },
              { label: 'Preheat the oven, mix the batter, pour it in', bucket: 0, why: 'Steps in order, each done once.' },
            ],
          },
        },
      ],
      precheck: {
        question: md`What is the value of ~b~?

~~~java
int x = 5;
boolean b = x * 2 >= 10;
~~~`,
        choices: ['true', 'false', '10', 'It doesn\'t compile'],
        answer: 0,
        explanations: [
          'Correct. x * 2 is 10, and 10 >= 10 is true.',
          'Incorrect. >= includes equal, and 10 equals 10.',
          'Incorrect. A relational operator gives a boolean, not a number.',
          'Incorrect. Arithmetic runs before the comparison, so this is a valid boolean expression.',
        ],
      },
      checkpoints: [
        {
          question: md`What does this print?

~~~java
String a = new String("AP");
String b = new String("AP");
System.out.println(a == b);
System.out.println(a.equals(b));
~~~`,
          choices: ['false, then true', 'true, then true', 'false, then false', 'true, then false'],
          answer: 0,
          explanations: [
            'Correct. Two new String objects are two references, so == is false; equals compares the characters, which match.',
            'Incorrect. == on objects compares references, not contents.',
            'Incorrect. equals compares the characters, and both are "AP".',
            'Incorrect. That swaps what == and equals compare.',
          ],
        },
        {
          question: 'A recipe says: "Taste the soup. If it needs salt, add a pinch. Repeat until it tastes right." Which building blocks does it use?',
          choices: ['Sequencing, selection and repetition', 'Selection only', 'Repetition only', 'Sequencing and repetition only'],
          answer: 0,
          explanations: [
            'Correct. Steps in order (taste, then add), a decision (if it needs salt) and a repeat (until it tastes right).',
            'Incorrect. There is a decision, but also a repeat and an order of steps.',
            'Incorrect. Inside the repeat there\'s an if: salt is added only when needed.',
            'Incorrect. "If it needs salt" is a selection.',
          ],
        },
      ],
      revisit:
        'Sequencing, selection, repetition; order matters. == != < > <= >= give booleans. == on primitives compares values; on objects, ' +
        'references. Compare String contents with equals.',
    },
    {
      id: '2.3–2.4',
      ced: '2.3.A, 2.4.A',
      title: 'if Statements and Nested if Statements',
      minutes: 10,
      summary:
        'if runs its body only when the condition is true; if-else picks one of two bodies. In an if-else-if chain, only the first true ' +
        'branch runs (or the trailing else if none is true). A nested if is checked only when the outer condition is true. Without ' +
        'braces, only the next statement belongs to the if.',
      body: md`### One-way: if
~~~java
if (temp > 90)
{
  System.out.println("Hot");
}
System.out.println("Done");
~~~
"Hot" prints only when ~temp > 90~ is true. "Done" prints either way.

### Two-way: if-else
~~~java
if (balance >= price)
{
  System.out.println("Bought");
}
else
{
  System.out.println("Too much");
}
~~~
Exactly one of the two bodies runs.

### Multiway: if-else-if
~~~java
if (score >= 90)
{
  grade = "A";
}
else if (score >= 80)
{
  grade = "B";
}
else if (score >= 70)
{
  grade = "C";
}
else
{
  grade = "F";
}
~~~
At most one branch runs: **the first condition that's true wins**, and the rest are skipped. For a score of 95, all three conditions are true, but only "A" is assigned. Order matters: test ~>= 70~ first and a 95 gets a "C". The trailing ~else~ runs only when nothing above it was true; without one, it's possible that no branch runs.

Separate ~if~ statements are different. Each one is checked on its own:
~~~java
if (score >= 90) { grade = "A"; }
if (score >= 80) { grade = "B"; }
~~~
For a 95, both run, so ~grade~ ends up "B".

### Nested if
~~~java
if (age >= 16)
{
  if (hasPermit)
  {
    System.out.println("Drive");
  }
  else
  {
    System.out.println("Get permit");
  }
}
~~~
The inner condition is checked **only if** the outer one is true. At 17 with a permit it prints "Drive"; at 17 without one, "Get permit"; at 15, nothing prints.

### Braces
Without braces, only the **next statement** belongs to the ~if~ or ~else~, whatever the indentation suggests. And an ~else~ pairs with the nearest ~if~ that doesn't already have one. Exam questions use misleading indentation on purpose, so read the braces, not the spacing.`,
      precheck: {
        question: md`What does this print?

~~~java
int x = 7;
if (x > 5)
{
  System.out.print("A");
}
else if (x > 3)
{
  System.out.print("B");
}
else
{
  System.out.print("C");
}
~~~`,
        choices: ['A', 'AB', 'B', 'ABC'],
        answer: 0,
        explanations: [
          'Correct. x > 5 is true, so "A" prints and the rest of the chain is skipped.',
          'Incorrect. x > 3 is also true, but in an else-if chain only the first true branch runs.',
          'Incorrect. The first condition, x > 5, is already true.',
          'Incorrect. At most one branch of an if-else-if chain runs.',
        ],
      },
      checkpoints: [
        {
          question: md`What does this print?

~~~java
int n = 12;
if (n % 2 == 0)
{
  n = n / 2;
}
if (n % 2 == 0)
{
  n = n / 2;
}
System.out.println(n);
~~~`,
          choices: ['3', '6', '12', '1'],
          answer: 0,
          explanations: [
            'Correct. These are two separate ifs. 12 is even, so n becomes 6; 6 is even, so n becomes 3.',
            'Incorrect. That treats the second if as an else. It\'s checked on its own, and 6 is even.',
            'Incorrect. 12 % 2 is 0, so the first if runs.',
            'Incorrect. Each if runs at most once; there\'s no third halving.',
          ],
        },
        {
          question: md`What does this print?

~~~java
int x = 4;
if (x > 5)
  System.out.print("big ");
  System.out.print("done");
~~~`,
          choices: ['done', 'big done', 'Nothing', 'big'],
          answer: 0,
          explanations: [
            'Correct. Without braces, only the first print belongs to the if. The second always runs; the indentation means nothing to Java.',
            'Incorrect. x > 5 is false, so "big " doesn\'t print.',
            'Incorrect. The second print isn\'t part of the if, so it runs.',
            'Incorrect. The condition is false, and "done" is outside the if.',
          ],
        },
      ],
      revisit:
        'if: body only when true. if-else: exactly one body. if-else-if: first true branch only; else when none. Separate ifs each run. ' +
        'Nested if checked only when the outer is true. No braces → only the next statement.',
    },
    {
      id: '2.5–2.6',
      ced: '2.5.A, 2.6.A–B',
      title: 'Compound Boolean Expressions and Equivalence',
      minutes: 12,
      summary:
        '! (not), && (and) and || (or) combine booleans; ! goes first, then &&, then ||. && skips its right side when the left is false, ' +
        'and || skips it when the left is true. Expressions are equivalent if they match in every row of a truth table. De Morgan: ' +
        '!(a && b) is !a || !b, and !(a || b) is !a && !b. == compares references; equals compares what the class defines as equal.',
      body: md`### Logical operators
- ~!a~ is true when ~a~ is false.
- ~a && b~ is true only when **both** are true.
- ~a || b~ is true when **either** (or both) is true.

**Precedence:** ~!~ first, then ~&&~, then ~||~. So ~a || b && c~ means ~a || (b && c)~. Relational operators come before ~&&~ and ~||~, so ~x > 0 && x < 10~ needs no parentheses.

### Short-circuit evaluation
If Java can tell the answer from the left side, it doesn't evaluate the right side:
- ~false && …~ is false, so the right side is skipped.
- ~true || …~ is true, so the right side is skipped.

~~~java
if (x != 0 && 10 / x > 2)
~~~
This is safe when ~x~ is 0: the left side is false, so ~10 / x~ never runs. Swap the two sides and ~x = 0~ throws an ~ArithmeticException~. The same trick guards against ~null~: ~s != null && s.length() > 0~ never calls a method on a null reference.

### Equivalent expressions
Two expressions are **equivalent** if they have the same value in every case. A **truth table** lists every case: 4 rows for two variables, 8 for three.

**De Morgan's law:**
- ~!(a && b)~ is equivalent to ~!a || !b~
- ~!(a || b)~ is equivalent to ~!a && !b~

Negate each part and swap ~&&~ with ~||~. With comparisons, negate the operator: the opposite of ~x > 3~ is ~x <= 3~ (not ~x < 3~). So ~!(x > 3 && y < 2)~ is ~x <= 3 || y >= 2~.

Pick two expressions below and the table shows whether they match in every row. Try ~!(a && b)~ against ~!a && !b~ (a common wrong version of De Morgan), and ~a || b && c~ against ~(a || b) && c~. Then slide ~x~ to 0.`,
      blocks: [{ type: 'sim', sim: 'boolean-lab' }],
      precheck: {
        question: md`Which expression is equivalent to ~!(x > 3 && y < 2)~?`,
        choices: ['x <= 3 || y >= 2', 'x <= 3 && y >= 2', 'x < 3 || y > 2', '!x > 3 || !y < 2'],
        answer: 0,
        explanations: [
          'Correct. De Morgan: negate each comparison (> becomes <=, < becomes >=) and change && to ||.',
          'Incorrect. The comparisons are negated, but && must also change to ||.',
          'Incorrect. The opposite of x > 3 is x <= 3; x < 3 leaves out x == 3. Same for y.',
          'Incorrect. ! can\'t be applied to an int, so this doesn\'t compile; negate the comparison instead.',
        ],
      },
      checkpoints: [
        {
          question: md`Suppose ~a~ is true, ~b~ is false and ~c~ is true. Which expression is true?`,
          choices: ['a && (b || c)', 'a && b || !c', '!a || b', 'b || !c && a'],
          answer: 0,
          explanations: [
            'Correct. b || c is true, and a is true, so the && is true.',
            'Incorrect. && first: a && b is false; !c is false; false || false is false.',
            'Incorrect. !a is false and b is false.',
            'Incorrect. && first: !c && a is false; b is false; false || false is false.',
          ],
        },
        {
          question: md`What does this do?

~~~java
int x = 0;
if (x == 0 || 10 / x > 1)
{
  System.out.println("A");
}
else
{
  System.out.println("B");
}
~~~`,
          choices: ['Prints A', 'Prints B', 'Throws an ArithmeticException', 'Prints A, then throws an ArithmeticException'],
          answer: 0,
          explanations: [
            'Correct. x == 0 is true, so || short-circuits: 10 / x is never evaluated.',
            'Incorrect. The left side is true, which makes the whole || true.',
            'Incorrect. The division would throw, but short-circuiting means it never runs.',
            'Incorrect. The division is skipped entirely, before and after the print.',
          ],
        },
      ],
      revisit:
        '! then && then ||. && skips the right side if the left is false; || skips it if the left is true (guards x != 0, s != null). ' +
        'Equivalent = same in every truth-table row. De Morgan: !(a && b) = !a || !b; !(a || b) = !a && !b; !(x > 3) = x <= 3.',
    },
    {
      id: '2.7–2.8',
      ced: '2.7.A–B, 2.8.A',
      title: 'while Loops and for Loops',
      minutes: 12,
      summary:
        'A while loop checks its condition before every pass, including the first, so its body can run zero times. A for loop runs its ' +
        'initialization once, then checks, runs the body, updates, and checks again. Infinite loops never make the condition false; ' +
        'off-by-one errors run one time too many or too few. Any for loop can be rewritten as a while loop.',
      body: md`### while
~~~java
int k = 1;
while (k < 20)
{
  k = k * 3;
}
System.out.println(k);
~~~
The condition is checked **before every pass**, including the first. Tracing it: ~1 < 20~ true, k becomes 3; ~3 < 20~ true, k becomes 9; ~9 < 20~ true, k becomes 27; ~27 < 20~ false, so the loop ends and 27 prints. The body ran 3 times and the condition was checked 4 times.

- If the condition is false at the start, the body runs **zero** times.
- An **infinite loop** happens when the condition never becomes false, usually because the body never changes the variable, or changes it in the wrong direction.
- An **off-by-one error** runs the loop one time too many or too few, often from ~<~ vs. ~<=~ or starting at 1 instead of 0.

### for
~~~java
for (int i = 0; i < 5; i++)
{
  System.out.print(i + " ");
}
~~~
The header has three parts: **initialization; condition; update**. The order is:
1. Initialize ~i~, once.
2. Check the condition. If false, the loop ends.
3. Run the body.
4. Run the update, then go back to step 2.

This prints ~0 1 2 3 4~. The condition is checked 6 times and the body runs 5. A variable declared in the header, like ~i~, can't be used after the loop.

For ~for (int i = a; i < b; i++)~ with a ≤ b, the body runs b − a times. With ~<=~ it runs b − a + 1 times.

### The same loop as a while
~~~java
int i = 0;
while (i < 5)
{
  System.out.print(i + " ");
  i++;
}
~~~
Every for loop can be rewritten as a while loop, and the other way round.

Below, step through the loop one check at a time. Predict each row before you reveal it. Then try ~<=~ instead of ~<~, a start above the bound (zero passes), and ~i--~ (the condition never turns false).`,
      blocks: [tracer('for')],
      precheck: {
        question: md`How many times does the body of this loop run?

~~~java
for (int i = 3; i <= 10; i += 2)
~~~`,
        choices: ['4', '5', '8', '3'],
        answer: 0,
        explanations: [
          'Correct. i takes 3, 5, 7 and 9. Next it would be 11, and 11 <= 10 is false.',
          'Incorrect. 11 fails the condition, so it doesn\'t get a pass.',
          'Incorrect. That counts every integer from 3 to 10, but i goes up by 2.',
          'Incorrect. Count 3 itself: 3, 5, 7, 9 is four values.',
        ],
      },
      checkpoints: [
        {
          question: md`What does this print?

~~~java
int n = 50;
int count = 0;
while (n > 1)
{
  n = n / 3;
  count++;
}
System.out.print(n + " " + count);
~~~`,
          choices: ['1 3', '0 4', '1 2', '5 2'],
          answer: 0,
          explanations: [
            'Correct. n goes 50 → 16 → 5 → 1 (int division), one count each. Then 1 > 1 is false.',
            'Incorrect. That runs one extra pass. Once n is 1, n > 1 is false.',
            'Incorrect. Count the passes: 50 to 16, 16 to 5, and 5 to 1 is three.',
            'Incorrect. 5 > 1 is still true, so there\'s another pass.',
          ],
        },
        {
          question: 'Which of these loops never ends?',
          choices: [
            'int k = 1; while (k < 10) { System.out.print(k); }',
            'for (int k = 10; k > 0; k--) { System.out.print(k); }',
            'int k = 0; while (k < 10) { k += 5; }',
            'int k = 20; while (k < 10) { k--; }',
          ],
          answer: 0,
          explanations: [
            'Correct. The body never changes k, so k < 10 stays true forever.',
            'Incorrect. k counts down from 10, and k > 0 turns false at 0.',
            'Incorrect. k becomes 5, then 10, and 10 < 10 is false.',
            'Incorrect. k-- moves away from 10, but 20 < 10 is false at the start, so the body never runs.',
          ],
        },
      ],
      revisit:
        'while checks before every pass (can run 0 times). for: init once → check → body → update → check. Body runs b − a times for ' +
        'i = a; i < b; i++ (b − a + 1 with <=); the condition is checked once more than that. Infinite loop: condition never false. ' +
        'Off by one: < vs <=, 0 vs 1.',
    },
    {
      id: '2.9',
      ced: '2.9.A',
      title: 'Standard Selection and Iteration Algorithms',
      minutes: 12,
      summary:
        'n % d == 0 tests divisibility. n % 10 is the last digit and n / 10 drops it. Count how often something is true with a counter ' +
        'inside an if. Find a minimum or maximum by starting from a real value and updating when a better one appears. For an average, ' +
        'divide as a double, or int division drops the decimal.',
      body: md`These come up on almost every exam, often inside free-response question 1. Here they use a loop variable or a number instead of a list.

### Divisible by
~~~java
if (n % d == 0)
~~~
This is true when n is a multiple of d.
On the exam, ~%~ is only used with n ≥ 0 and d > 0.

### Digits of an integer
~n % 10~ is the last digit; ~n / 10~ removes it. Loop while ~n > 0~:
~~~java
int sum = 0;
while (n > 0)
{
  sum += n % 10;
  n /= 10;
}
~~~

### Frequency: how many meet a condition
~~~java
int count = 0;
for (int k = 1; k <= 30; k++)
{
  if (k % 3 == 0)
  {
    count++;
  }
}
~~~
~count~ ends at 10: 3, 6, 9, …, 30.

### Minimum or maximum
Start with a value that's really in the data (the first one), or with ~Integer.MAX_VALUE~ for a minimum and ~Integer.MIN_VALUE~ for a maximum. Then update when you find a better one:
~~~java
int max = 0;
while (n > 0)
{
  int d = n % 10;
  if (d > max)
  {
    max = d;
  }
  n /= 10;
}
~~~
Starting ~max~ at 0 works here only because digits are never negative. Starting a minimum at 0 is a classic bug: if every value is above 0, the "minimum" stays 0.

### Sum and average
~~~java
int sum = 0;
for (int k = 1; k <= 10; k++)
{
  sum += k;
}
double avg = (double) sum / 10;
~~~
~avg~ is 5.5. ~sum / 10~ alone would be int division: 55 / 10 is 5, which becomes 5.0 when stored in a double. Cast first.

${steps({
  title: 'How many digits of n = 30500 are 0?',
  steps: [
    { title: 'Set up', body: 'count = 0. Loop while n > 0: if n % 10 == 0, count++; then n /= 10.' },
    { title: 'n = 30500', body: '30500 % 10 is 0, so count = 1. n becomes 3050.' },
    { title: 'n = 3050', body: '3050 % 10 is 0, so count = 2. n becomes 305.' },
    { title: 'n = 305', body: '305 % 10 is 5, no change. n becomes 30.' },
    { title: 'n = 30', body: '30 % 10 is 0, so count = 3. n becomes 3.' },
    { title: 'n = 3', body: '3 % 10 is 3, no change. n becomes 0, and 0 > 0 is false, so the loop ends.' },
    { title: 'Check the edge case', body: 'If n starts at 0, the loop never runs and count is 0, even though "0" has one zero digit. A full answer handles n == 0 separately.' },
  ],
  answer: '3',
})}

Below, try your own n in the digit-sum loop, including 0.`,
      blocks: [tracer('digits')],
      precheck: {
        question: md`If ~int n = 358;~, what are ~n % 10~ and ~n / 10~?`,
        choices: ['8 and 35', '35 and 8', '8 and 35.8', '3 and 58'],
        answer: 0,
        explanations: [
          'Correct. % 10 gives the last digit; int division by 10 drops it.',
          'Incorrect. That swaps them: % gives the remainder, / gives the quotient.',
          'Incorrect. int / int is an int, so the decimal part is dropped.',
          'Incorrect. % 10 and / 10 work on the last digit, not the first.',
        ],
      },
      checkpoints: [
        {
          question: md`This code should store the smallest value of ~v~ in ~min~. What does ~min~ hold at the end?

~~~java
int min = 0;
for (int k = 1; k <= 5; k++)
{
  int v = k * k - 6 * k + 10;
  if (v < min)
  {
    min = v;
  }
}
~~~`,
          choices: ['0, because min starts below every value of v', '1, the smallest value of v', '5, the first value of v', '2'],
          answer: 0,
          explanations: [
            'Correct. v takes 5, 2, 1, 2, 5. None is below 0, so min never changes. Start min at the first v or at Integer.MAX_VALUE.',
            'Incorrect. 1 is the smallest v, but v < min is never true when min starts at 0.',
            'Incorrect. min starts at 0, not at the first v.',
            'Incorrect. 2 is never stored; min never updates.',
          ],
        },
        {
          question: md`What is the value of ~avg~?

~~~java
int sum = 0;
for (int k = 1; k <= 4; k++)
{
  sum += k;
}
double avg = sum / 4;
~~~`,
          choices: ['2.0', '2.5', '10.0', '2'],
          answer: 0,
          explanations: [
            'Correct. sum is 10. 10 / 4 is int division, giving 2, which is stored as 2.0.',
            'Incorrect. That needs (double) sum / 4. Here both operands are ints.',
            'Incorrect. 10 is the sum, not the average.',
            'Incorrect. avg is a double, so the value is 2.0.',
          ],
        },
      ],
      revisit:
        'n % d == 0: divisible. n % 10 last digit, n / 10 drops it; loop while n > 0 (n = 0 runs zero times). Counter inside an if. ' +
        'Min/max: start from real data or Integer.MAX_VALUE/MIN_VALUE, never 0. Average: (double) sum / count.',
    },
    {
      id: '2.10',
      ced: '2.10.A',
      title: 'String Algorithms',
      minutes: 10,
      summary:
        'Loop over the indices 0 to length() − 1 and take one character with s.substring(i, i + 1). Checking a two-character piece ' +
        'needs i < s.length() - 1, or substring runs past the end. Count matches with a counter; reverse a string by adding characters ' +
        'from the last index down to 0.',
      body: md`String algorithms use the Quick Reference methods: ~length()~, ~substring~, ~indexOf~ and ~equals~. One character at index ~i~ is ~s.substring(i, i + 1)~.

### Visiting every character
~~~java
for (int i = 0; i < s.length(); i++)
{
  String ch = s.substring(i, i + 1);
  // use ch
}
~~~
Indices run from 0 to ~s.length() - 1~. Using ~<=~ makes the last pass call ~substring(s.length(), s.length() + 1)~, which throws a ~StringIndexOutOfBoundsException~.

### Does some piece have a property?
Is there a double letter, like the "ll" in "hello"?
~~~java
boolean found = false;
for (int i = 0; i < s.length() - 1; i++)
{
  String a = s.substring(i, i + 1);
  String b = s.substring(i + 1, i + 2);
  if (a.equals(b))
  {
    found = true;
  }
}
~~~
The bound is ~s.length() - 1~ because ~i + 2~ can be at most ~s.length()~.

### How many pieces meet a condition?
Count "an" in "banana":
~~~java
int count = 0;
for (int i = 0; i < s.length() - 1; i++)
{
  String two = s.substring(i, i + 2);
  if (two.equals("an"))
  {
    count++;
  }
}
~~~
The two-letter pieces are ba, an, na, an, na, so ~count~ is 2.

### Reverse a string
~~~java
String rev = "";
for (int i = s.length() - 1; i >= 0; i--)
{
  rev += s.substring(i, i + 1);
}
~~~
Start at the **last** index, ~s.length() - 1~, and go down to 0. Strings can't be changed in place, so ~rev +=~ builds a new String each pass. Step through it below.`,
      blocks: [tracer('reverse')],
      precheck: {
        question: 'Which loop header visits every index of a String s exactly once?',
        choices: [
          'for (int i = 0; i < s.length(); i++)',
          'for (int i = 0; i <= s.length(); i++)',
          'for (int i = 1; i <= s.length(); i++)',
          'for (int i = 0; i < s.length() - 1; i++)',
        ],
        answer: 0,
        explanations: [
          'Correct. Indices run from 0 to s.length() - 1.',
          'Incorrect. i reaches s.length(), which isn\'t an index, so substring(i, i + 1) would throw.',
          'Incorrect. It skips index 0 and goes one past the end.',
          'Incorrect. It stops one early and misses the last character.',
        ],
      },
      checkpoints: [
        {
          question: md`What is the value of ~count~?

~~~java
String s = "mississippi";
int count = 0;
for (int i = 0; i < s.length() - 1; i++)
{
  String two = s.substring(i, i + 2);
  if (two.equals("ss"))
  {
    count++;
  }
}
~~~`,
          choices: ['2', '4', '1', 'A StringIndexOutOfBoundsException is thrown'],
          answer: 0,
          explanations: [
            'Correct. "ss" starts at index 2 and at index 5.',
            'Incorrect. 4 is the number of s letters; the code counts the two-letter piece "ss".',
            'Incorrect. That\'s what one indexOf call would find. The loop checks every position.',
            'Incorrect. The last i is 9, and substring(9, 11) is fine because the length is 11.',
          ],
        },
        {
          question: md`This code is meant to reverse ~s~. What happens?

~~~java
String rev = "";
for (int i = s.length(); i >= 0; i--)
{
  rev += s.substring(i, i + 1);
}
~~~`,
          choices: [
            'A StringIndexOutOfBoundsException on the first pass',
            'It reverses s correctly',
            'It misses the first character of s',
            'It adds an extra empty string at the end',
          ],
          answer: 0,
          explanations: [
            'Correct. The first i is s.length(), and substring(s.length(), s.length() + 1) runs past the end. Start at s.length() - 1.',
            'Incorrect. The starting index is one too high.',
            'Incorrect. i >= 0 does reach index 0; the problem is at the start.',
            'Incorrect. substring(i, i + 1) with i = s.length() throws rather than returning "".',
          ],
        },
      ],
      revisit:
        'One character: s.substring(i, i + 1). Every index: i = 0; i < s.length(). Two-character pieces: i < s.length() - 1. ' +
        'Reverse: i from s.length() - 1 down to 0. Off by one past the end → StringIndexOutOfBoundsException.',
    },
    {
      id: '2.11–2.12',
      ced: '2.11.A, 2.12.A',
      title: 'Nested Iteration and Informal Run-Time Analysis',
      minutes: 12,
      summary:
        'The inner loop finishes all its passes for each single pass of the outer loop. An inner body runs (outer passes) × (inner ' +
        'passes) times, or 1 + 2 + … + n = n(n + 1)/2 when the inner bound grows with the outer variable. A loop condition is ' +
        'checked once more than its body runs. Compare run times by counting how often a statement executes as n grows.',
      body: md`### Nested loops
~~~java
for (int r = 1; r <= 3; r++)
{
  for (int c = 1; c <= 4; c++)
  {
    System.out.print(r * c + " ");
  }
  System.out.println();
}
~~~
For each value of ~r~, the inner loop runs all the way through before ~r~ changes. Output:
~~~
1 2 3 4
2 4 6 8
3 6 9 12
~~~
The ~print~ runs 3 × 4 = 12 times.

### Counting executions
A **statement execution count** is how many times a statement runs. Work it out by tracing:
- A loop ~for (int i = 0; i < n; i++)~ runs its body n times and checks its condition n + 1 times.
- Outer loop m passes, inner loop n passes each time: the inner body runs m × n times.
- When the inner bound depends on the outer variable, add up the passes. With ~c <= r~ for r from 1 to n:

$$1 + 2 + \cdots + n = \frac{n(n+1)}{2}$$

### Informal run-time comparison
Count how the work grows with n. A single loop runs n times; a nested n-by-n loop runs n × n times. At n = 100 that's 100 vs. 10,000, and doubling n makes the nested count **four** times as big.

${steps({
  title: 'How many times does count++ run?',
  steps: [
    { title: 'The code', body: 'for (int i = 0; i < 5; i++) { for (int j = i; j < 5; j++) { count++; } }' },
    { title: 'Inner passes depend on i', body: 'j runs from i up to 4, so the inner loop makes 5 − i passes.' },
    { title: 'List them', body: 'i = 0: 5 passes. i = 1: 4. i = 2: 3. i = 3: 2. i = 4: 1.' },
    { title: 'Add', body: '5 + 4 + 3 + 2 + 1 = 15, which is n(n + 1)/2 with n = 5.' },
  ],
  answer: '15 times',
})}

Below, compare the triangle (~c <= r~) with the square (~c <= n~) as n changes.`,
      blocks: [tracer('nested')],
      precheck: {
        question: md`How many times does the ~print~ run?

~~~java
for (int r = 1; r <= 4; r++)
{
  for (int c = 0; c < 3; c++)
  {
    System.out.print("*");
  }
}
~~~`,
        choices: ['12', '7', '16', '15'],
        answer: 0,
        explanations: [
          'Correct. 4 outer passes, each with 3 inner passes: 4 × 3.',
          'Incorrect. Nested loops multiply; they don\'t add.',
          'Incorrect. 16 is how many times the inner condition is checked (4 per outer pass, the last one false).',
          'Incorrect. The outer loop makes 4 passes, not 5; its fifth check is false.',
        ],
      },
      checkpoints: [
        {
          question: md`What is the value of ~count~?

~~~java
int count = 0;
for (int i = 1; i <= 7; i++)
{
  for (int j = 1; j <= i; j++)
  {
    count++;
  }
}
~~~`,
          choices: ['28', '49', '21', '7'],
          answer: 0,
          explanations: [
            'Correct. 1 + 2 + ⋯ + 7 = 28, or 7 × 8 / 2.',
            'Incorrect. That\'s 7 × 7. The inner loop stops at i, not 7.',
            'Incorrect. That leaves out the pass where i is 7.',
            'Incorrect. That counts only the outer passes.',
          ],
        },
        {
          question: md`What does this print?

~~~java
for (int i = 0; i < 3; i++)
{
  for (int j = 0; j < i; j++)
  {
    System.out.print(i);
  }
}
~~~`,
          choices: ['122', '011222', '012', '0122'],
          answer: 0,
          explanations: [
            'Correct. i = 0: the inner loop runs 0 times. i = 1: prints 1 once. i = 2: prints 2 twice.',
            'Incorrect. That would need j <= i. With j < i, the inner loop runs i times.',
            'Incorrect. That prints each i once, ignoring the inner loop.',
            'Incorrect. When i is 0, j < 0 is false at once, so nothing prints.',
          ],
        },
        {
          question: 'A method runs a nested loop whose inner body executes n × n times. If n doubles, about how many times as often does the inner body run?',
          choices: ['4 times', '2 times', 'The same number', '8 times'],
          answer: 0,
          explanations: [
            'Correct. (2n) × (2n) = 4n², four times n².',
            'Incorrect. That\'s how a single loop of n passes grows.',
            'Incorrect. The count depends on n.',
            'Incorrect. That would be three nested loops (n³).',
          ],
        },
      ],
      revisit:
        'Inner loop finishes all its passes per outer pass. m × n when independent; 1 + 2 + … + n = n(n + 1)/2 when the inner bound ' +
        'is the outer variable. Condition checks = body runs + 1. n × n work quadruples when n doubles.',
    },
  ],
};

export default pack;
