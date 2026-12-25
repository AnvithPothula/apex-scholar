/**
 * AP Computer Science Principles Big Idea 3: Algorithms and Programming — study pack.
 *
 * Written against the AP Computer Science Principles CED effective Fall 2023
 * (topics 3.1–3.18, AAP-1 to AAP-4; 30–35% of the exam). Honours the exclusion
 * statements: no linked lists, no parallel traversals, no specific binary
 * search code, no Big-O or formal analysis, no specific heuristics, and no
 * deciding whether a given problem is undecidable. All code is the pseudocode
 * of the exam reference sheet (lists start at 1, REPEAT UNTIL tests first,
 * DISPLAY adds a space). The sheet has no string procedures; concat and
 * substring are described where they are used, as exam questions do.
 *
 * Three new simulations: pseudocode-lab (a small interpreter for the reference
 * sheet's language: step, watch variables, edit the code, drive the robot),
 * search-lab (linear and binary search side by side) and efficiency-lab (n, n²
 * and 2ⁿ steps). One sort: reasonable time, unreasonable time or undecidable.
 *
 * The textbook map lists Dan McCreary's Computer Science with Python for this
 * big idea. It teaches Python, not the exam's language, so nothing was adapted
 * and it isn't credited.
 *
 * src/components/study/pseudocode.test.js runs the code in the questions and
 * checks the answers. Import-free so scripts/prerender.mjs can load it.
 */

const code = (text) => '\n```\n' + text + '\n```\n';
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const c = (text) => '`' + text + '`';

const pack = {
  slug: 'ap-computer-science-principles/unit-3',
  subject: 'AP Computer Science Principles',
  unit: 'Big Idea 3: Algorithms and Programming',
  examWeight: '30–35% of the exam',
  intro:
    'The largest big idea on the exam: reading and writing programs in the exam\'s own pseudocode. Variables, lists, expressions, ' +
    'conditionals, loops and procedures; then searching, random values and simulations, and which problems computers can solve in a ' +
    'reasonable time, or at all. Step through every kind of program line by line, and change the code to see what happens.',
  sections: [
    {
      id: '3.1',
      ced: 'AAP-1.A–B',
      title: 'Variables and Assignments',
      minutes: 7,
      summary:
        'A variable is a named place that holds one value at a time (that value can be a list). a ← expression evaluates the right side ' +
        'first, then stores a copy in a. The variable keeps its most recent value. Common types: numbers, Booleans, strings and lists.',
      body: String.raw`### What a variable is
A **variable** is an abstraction inside a program that can hold a value. It holds **one value at a time**, though that value can be a list with many values in it.

Meaningful names help people read the program. ${c('ticketPrice')} says what it holds; ${c('x')} doesn't.

### Types
| Type | Example | Good for |
|---|---|---|
| Number | 72 | Amounts you calculate with |
| String | "Room 72" | Text |
| Boolean | true | Yes or no facts |
| List | [72, 68, 75] | Several related values |

Pick the type that suits the data. A phone number is made of digits, but you never add two of them, so a string fits better.

### Assignment
The exam uses an arrow for assignment:

${code('score ← 10\nscore ← score + 5')}

1. Evaluate the expression on the **right**.
2. Store a **copy** of the result in the variable on the **left**.

The second line reads the old value (10), adds 5 and stores 15. The 10 is gone. A variable always holds the **most recent** value assigned.

### Copies don't stay connected
${code('a ← 1\nb ← a\na ← 2\nDISPLAY(b)')}

This displays 1. Line 2 copied the value of ${c('a')} into ${c('b')}. Changing ${c('a')} later doesn't change ${c('b')}.

### Exam tip
The sign = never assigns on this exam. It asks a question: "are these equal?"

Step through the programs below. Before each step, say what will change.`,
      blocks: [{ type: 'sim', sim: 'pseudocode-lab', props: { preset: 'basics' } }],
      precheck: {
        question: 'What does this program display?' + code('x ← 5\ny ← x + 2\nx ← 1\nDISPLAY(y)'),
        choices: ['7', '3', '1', '5'],
        answer: 0,
        explanations: [
          'Correct. y was set to 5 + 2 = 7. Changing x afterward doesn\'t change y.',
          'Incorrect. That recalculates y with the new x. Line 2 runs only once, when x is 5.',
          'Incorrect. That\'s the final value of x, but the program displays y.',
          'Incorrect. That\'s the first value of x; y is 2 more.',
        ],
      },
      checkpoints: [
        {
          question: 'A program must swap the values of p and q. Which code segment works?',
          choices: [
            code('temp ← p\np ← q\nq ← temp'),
            code('p ← q\nq ← p'),
            code('temp ← p\nq ← p\np ← temp'),
            code('temp ← q\nq ← p\ntemp ← p'),
          ],
          answer: 0,
          explanations: [
            'Correct. temp saves the old p before p is replaced, so q can receive it.',
            'Incorrect. The first line replaces p, so its old value is lost. Both end up with the old q.',
            'Incorrect. The old value of q is never saved. Both end up with the old p.',
            'Incorrect. q becomes the old p, but p itself never changes.',
          ],
        },
        {
          question: 'Which type best represents whether a library book is checked out?',
          choices: ['Boolean', 'Number', 'String', 'List'],
          answer: 0,
          explanations: [
            'Correct. There are exactly two possibilities, true and false.',
            'Incorrect. 0 and 1 could work, but a reader has to guess which is which.',
            'Incorrect. Text allows spellings like "yes", "Yes" and "Y" that the program would treat as different.',
            'Incorrect. A list holds several values. This is one fact.',
          ],
        },
      ],
      revisit:
        'Variable: named, one value at a time (may be a list). a ← expression: evaluate the right side, store a copy on the left; latest ' +
        'value wins. b ← a copies, so later changes to a don\'t reach b. Types: number, string, Boolean, list. = compares, ← assigns.',
    },
    {
      id: '3.2',
      ced: 'AAP-1.C–D',
      title: 'Data Abstraction',
      minutes: 7,
      summary:
        'A list is an ordered sequence of elements under one name; a string is an ordered sequence of characters. Each element has an index, ' +
        'starting at 1 on the exam. Naming a collection hides its details, which makes programs easier to write, change and read.',
      body: String.raw`### Lists and strings
- A **list** is an ordered sequence of **elements**: ${c('["Mon", "Tue", "Wed"]')}.
- Each element has a unique **index**, a counting number that says where it is.
- A **string** is an ordered sequence of characters.

On the exam, **indexes start at 1**. In ${c('days ← ["Mon", "Tue", "Wed"]')}, the element ${c('days[1]')} is "Mon" and ${c('days[3]')} is "Wed". An index below 1 or above the length causes an **error message, and the program ends**.

### Making lists
| Code | Result |
|---|---|
| ${c('a ← [5, 8, 2]')} | A new list with three elements |
| ${c('a ← []')} | A new empty list |
| ${c('a ← b')} | A **copy** of the list b |

### Why it's an abstraction
**Data abstraction** separates what a collection means from how it's stored. You give the whole collection a **name** and use it without thinking about each piece.

Compare two ways to store 30 quiz scores:

- **Without a list:** ${c('score1')}, ${c('score2')}, up to ${c('score30')}. Adding a student means a new variable and new code everywhere the scores are used.
- **With a list:** ${c('scores')}. A loop over the list works for 30 scores or 3,000, unchanged.

That is what "manages complexity" means: the program is easier to **develop and maintain**.

Elements can have **different types**. A list such as ${c('["Ada", 11, true]')} could hold one student's name, grade and permission slip.

### For your Create task
You have to show a list being used and explain how it manages complexity. "It stores the data" isn't enough. Say what the program would need **without** the list, and why that would be harder.`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Element', back: 'One value in a list' },
            { front: 'Index', back: 'A counting number that gives an element\'s position. The first is 1 on the exam' },
            { front: 'String', back: 'An ordered sequence of characters' },
            { front: 'Data abstraction', back: 'Naming a collection of data so you can use it without its details' },
          ],
        },
      ],
      precheck: {
        question: 'In the exam\'s language, what is the value of colors[2] after this line?' + code('colors ← ["red", "green", "blue"]'),
        choices: ['"green"', '"blue"', '"red"', 'Nothing: the program ends with an error'],
        answer: 0,
        explanations: [
          'Correct. The first element is at index 1, so index 2 is "green".',
          'Incorrect. That counts from 0, as many programming languages do. The exam counts from 1.',
          'Incorrect. "red" is at index 1.',
          'Incorrect. The list has three elements, so index 2 is in range.',
        ],
      },
      checkpoints: [
        {
          question: 'A program stores 12 monthly rainfall totals in 12 separate variables. How would one list called rainfall best manage complexity?',
          choices: [
            'One loop could process every total, and adding more months wouldn\'t need new variables',
            'The totals would be more accurate',
            'The program would no longer need any variables',
            'The totals would be sorted automatically',
          ],
          answer: 0,
          explanations: [
            'Correct. The same code handles any number of elements under one name.',
            'Incorrect. The numbers are the same however they are stored.',
            'Incorrect. rainfall is itself a variable. It holds one value, which is a list.',
            'Incorrect. A list keeps the order you give it.',
          ],
        },
        {
          question: 'What does this program display?' + code('a ← [10, 20]\nb ← a\nb[1] ← 99\nDISPLAY(a[1])'),
          choices: ['10', '99', '20', 'An error message'],
          answer: 0,
          explanations: [
            'Correct. On the exam, b ← a assigns a copy of the list, so changing b leaves a alone.',
            'Incorrect. That would be true if both names shared one list, as in Python or Java. The reference sheet says a copy is assigned.',
            'Incorrect. 20 is at index 2.',
            'Incorrect. Index 1 is valid for both lists.',
          ],
        },
      ],
      revisit:
        'List = ordered elements, each with an index from 1. Index < 1 or > length: error, program ends. aList ← bList copies. Data ' +
        'abstraction: name a collection, hide its details; the same code works for any length, so it is easier to develop and maintain.',
    },
    {
      id: '3.3–3.4',
      ced: 'AAP-2.A–D',
      title: 'Expressions and Strings',
      minutes: 9,
      summary:
        'An algorithm is a finite set of instructions; every one can be built from sequencing, selection and iteration. Expressions evaluate ' +
        'to one value, using the order of operations. MOD gives a remainder and ranks with * and /. Concatenation joins strings; a substring is part of one.',
      body: String.raw`### Algorithms
An **algorithm** is a finite set of instructions that accomplish a specific task. You can write one in plain language, a diagram, pseudocode or a programming language.

Every algorithm can be built from three things:

- **Sequencing:** steps run in the order given.
- **Selection:** a condition decides which steps run.
- **Iteration:** steps repeat.

### Expressions
An **expression** can be a value, a variable, an operator with its operands, or a procedure call that returns a value. It is evaluated to produce **one value**.

| Operator | Example | Value |
|---|---|---|
| + and - | 9 - 4 + 1 | 6 |
| * | 6 * 3 | 18 |
| / | 17 / 5 | 3.4 |
| MOD | 17 MOD 5 | 2 |

Two things catch people out:

- **/ keeps the decimal part.** 17 / 5 is 3.4, not 3.
- **a MOD b is the remainder.** 17 = 5 × 3 + 2, so 17 MOD 5 is 2. If a is smaller than b, the answer is a: 3 MOD 8 is 3.

The usual **order of operations** applies. **MOD has the same rank as * and /**, and equal ranks go left to right.

${steps({
  title: 'Evaluate 4 + 3 * 7 MOD 5',
  steps: [
    { title: 'Find the highest rank', body: 'Multiplication and MOD tie, and both come before addition. Start with the one on the left.' },
    { title: 'Multiply', body: '3 * 7 is 21. The expression is now 4 + 21 MOD 5.' },
    { title: 'Take the remainder', body: '21 = 5 × 4 + 1, so 21 MOD 5 is 1. The expression is now 4 + 1.' },
    { title: 'Add', body: '4 + 1 is 5.' },
  ],
  answer: '5',
})}

### What MOD is for
- **Even or odd:** n MOD 2 = 0 means n is even.
- **Divisible:** n MOD 3 = 0 means 3 divides n.
- **Last digit:** n MOD 10.
- **Wrapping around:** 5 hours after 10 o'clock is (10 + 5) MOD 12, which is 3.

### Strings
- **Concatenation** joins strings end to end to make a new string. "sun" and "flower" make "sunflower". No space is added.
- A **substring** is part of a string. "flow" is a substring of "sunflower".

The reference sheet has no string procedures. When a question needs one, it tells you how that procedure works, so read the description. In the sim in 3.1, ${c('concat(a, b)')} joins two strings and ${c('substring(s, start, length)')} takes part of one.`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: '20 MOD 6', back: '2, since 20 = 6 × 3 + 2' },
            { front: '4 MOD 9', back: '4. When the first number is smaller, nothing is divided out' },
            { front: '18 / 4', back: '4.5' },
            { front: 'n MOD 2 = 1', back: 'True when n is odd' },
          ],
        },
      ],
      precheck: {
        question: 'What is the value of 23 MOD 4?',
        choices: ['3', '5', '5.75', '4'],
        answer: 0,
        explanations: [
          'Correct. 23 = 4 × 5 + 3, so the remainder is 3.',
          'Incorrect. 5 is how many times 4 fits. MOD gives what is left over.',
          'Incorrect. That\'s 23 / 4.',
          'Incorrect. A remainder is always smaller than the number you divide by.',
        ],
      },
      checkpoints: [
        {
          question: 'What does this program display?' + code('a ← 14\nb ← 4\nDISPLAY(a MOD b + a / b)'),
          choices: ['5.5', '5', '2', '3.5'],
          answer: 0,
          explanations: [
            'Correct. 14 MOD 4 is 2 and 14 / 4 is 3.5, so the sum is 5.5.',
            'Incorrect. That drops the decimal part of 14 / 4. In the exam\'s language, / keeps it.',
            'Incorrect. That\'s only 14 MOD 4.',
            'Incorrect. That\'s only 14 / 4.',
          ],
        },
        {
          question: 'It is now hour h on a 24-hour clock, where hours run from 0 to 23. Which expression gives the hour 30 hours from now?',
          choices: ['(h + 30) MOD 24', 'h + 30 MOD 24', '24 MOD (h + 30)', '(h + 30) MOD 23'],
          answer: 0,
          explanations: [
            'Correct. Add first, then MOD 24 wraps the result back to 0–23.',
            'Incorrect. MOD goes before +, so this is h + 6. From hour 20 it gives 26, which isn\'t an hour.',
            'Incorrect. That divides 24 by a larger number, so the remainder is always 24.',
            'Incorrect. There are 24 hours, 0 to 23. MOD 23 can never give 23.',
          ],
        },
      ],
      revisit:
        'Algorithm = finite steps; sequencing, selection, iteration build them all. / keeps decimals: 17 / 5 = 3.4. MOD = remainder: ' +
        '17 MOD 5 = 2; same rank as * and /, left to right. n MOD 2 = 0: even. Concatenation joins strings; a substring is a part of one.',
    },
    {
      id: '3.5',
      ced: 'AAP-2.E–F',
      title: 'Boolean Expressions',
      minutes: 8,
      summary:
        'A Boolean is true or false. Relational operators (=, ≠, >, <, ≥, ≤) compare two values and give a Boolean. NOT flips one, AND needs ' +
        'both, and OR needs at least one. The parts of AND and OR must be whole Boolean expressions.',
      body: String.raw`### Comparisons
A **Boolean** value is either true or false. The **relational operators** compare two values and produce one:

=, ≠, >, <, ≥, ≤

If ${c('age')} is 16, then ${c('age ≥ 16')} is true and ${c('age ≠ 16')} is false.

### Logical operators
| p | q | p AND q |
|---|---|---|
| true | true | true |
| true | false | false |
| false | true | false |
| false | false | false |

- **AND** is true only when **both** are true.
- **OR** is true when **at least one** is true. Both is fine.
- **NOT** gives the opposite.

In everyday English, "soup or salad" means one of them. In a program, OR includes both.

### Write whole conditions
Each side of AND and OR must be a **Boolean expression** on its own.

- Wrong: ${c('x = 3 OR 5')}
- Right: ${c('x = 3 OR x = 5')}

A range needs two comparisons: ${c('score ≥ 80 AND score < 90')}.

### Turning a condition around
The opposite of < is **≥**, not >. And NOT changes AND to OR:

| Expression | Means the same as |
|---|---|
| ${c('NOT (x < 5)')} | ${c('x ≥ 5')} |
| ${c('NOT (p AND q)')} | ${c('NOT p OR NOT q')} |
| ${c('NOT (p OR q)')} | ${c('NOT p AND NOT q')} |

"It's not true that I have both a pen and paper" means I'm missing the pen **or** I'm missing the paper.

${steps({
  title: 'Evaluate NOT (x > 4) OR y = 2 when x is 6 and y is 2',
  steps: [
    { title: 'Put in the values', body: 'NOT (6 > 4) OR 2 = 2' },
    { title: 'Do the comparisons', body: '6 > 4 is true, and 2 = 2 is true. Now: NOT true OR true' },
    { title: 'Apply NOT', body: 'NOT true is false. Now: false OR true' },
    { title: 'Apply OR', body: 'One side is true, and that is enough.' },
  ],
  answer: 'true',
})}`,
      blocks: [],
      precheck: {
        question: 'When is this expression true?' + code('temp < 32 OR temp > 100'),
        choices: [
          'When temp is below 32, or when it is above 100',
          'When temp is from 32 to 100',
          'Never, because temp can\'t be both',
          'Always',
        ],
        answer: 0,
        explanations: [
          'Correct. OR needs only one side to be true.',
          'Incorrect. Those are exactly the values that make both sides false.',
          'Incorrect. That describes AND. OR doesn\'t need both.',
          'Incorrect. At 70, both sides are false.',
        ],
      },
      checkpoints: [
        {
          question: 'A ride is open to people from 48 to 76 inches tall, including both ends. Which expression is true for exactly those heights?',
          choices: ['h ≥ 48 AND h ≤ 76', 'h ≥ 48 OR h ≤ 76', 'h > 48 AND h < 76', 'NOT (h ≥ 48 AND h ≤ 76)'],
          answer: 0,
          explanations: [
            'Correct. Both limits must hold, and ≥ and ≤ include the ends.',
            'Incorrect. Every height satisfies at least one side, so this is always true.',
            'Incorrect. This leaves out exactly 48 and exactly 76.',
            'Incorrect. This is true for the people who can\'t ride.',
          ],
        },
        {
          question: 'Which expression is equivalent to this one?' + code('NOT (rain OR wind > 20)'),
          choices: ['(NOT rain) AND wind ≤ 20', '(NOT rain) OR wind ≤ 20', '(NOT rain) AND wind < 20', 'rain AND wind ≤ 20'],
          answer: 0,
          explanations: [
            'Correct. For "rain or strong wind" to be false, both parts must be false. The opposite of > is ≤.',
            'Incorrect. OR must become AND. If it\'s raining with no wind, this is true but the original is false.',
            'Incorrect. The opposite of > 20 includes 20 itself. At exactly 20 with no rain, the original is true and this is false.',
            'Incorrect. The rain part has to flip too.',
          ],
        },
      ],
      revisit:
        'Relational operators give true or false. AND: both. OR: at least one (both is fine). NOT: opposite. Whole condition on each side: ' +
        'x = 3 OR x = 5. Opposite of < is ≥. NOT (p AND q) = NOT p OR NOT q; NOT (p OR q) = NOT p AND NOT q.',
    },
    {
      id: '3.6–3.7',
      ced: 'AAP-2.G–I',
      title: 'Conditionals',
      minutes: 9,
      summary:
        'Selection uses a condition to decide which code runs. IF runs its block only when the condition is true; ELSE runs when it is false. ' +
        'Exactly one of the two blocks runs. Nested conditionals put one IF inside another to choose among three or more cases.',
      body: String.raw`### IF and IF-ELSE
**Selection** decides which parts of an algorithm run, based on a condition.

${code('IF(hours > 40)\n{\n  pay ← pay + 50\n}')}

If the condition is true, the block runs. If not, **nothing happens** and the program moves on.

${code('IF(n MOD 2 = 0)\n{\n  DISPLAY("even")\n}\nELSE\n{\n  DISPLAY("odd")\n}')}

With ELSE, **exactly one** of the blocks runs.

### Nested conditionals
A **nested conditional** is a conditional inside another one. Use it for three or more cases:

${code('IF(score ≥ 90)\n{\n  grade ← "A"\n}\nELSE\n{\n  IF(score ≥ 80)\n  {\n    grade ← "B"\n  }\n  ELSE\n  {\n    grade ← "C"\n  }\n}')}

The inner IF runs only when the outer condition is **false**. So by the time you reach ${c('score ≥ 80')}, you already know the score is below 90.

The exam's language has no "else if". It always puts the second IF **inside** the ELSE block.

### Nested is not the same as one after another
Separate IF statements are **all** checked. With a score of 95, two separate IFs for 90 and 80 would both be true, and the second would replace "A" with "B". The program called "Find the bug" below does exactly this.

### Trace it like the exam
1. Write down the variables.
2. Evaluate the condition with those values.
3. Follow **only** the block that runs, and update the variables.
4. Test the boundary: a value exactly equal to the limit.

Below, change the first line of each program with **Edit code** and predict the new result.`,
      blocks: [{ type: 'sim', sim: 'pseudocode-lab', props: { preset: 'choices' } }],
      precheck: {
        question: 'What does this program display?' + code('x ← 7\nIF(x > 10)\n{\n  x ← x - 5\n}\nx ← x + 1\nDISPLAY(x)'),
        choices: ['8', '3', '7', 'Nothing'],
        answer: 0,
        explanations: [
          'Correct. 7 > 10 is false, so the block is skipped. The line after it always runs: 7 + 1 = 8.',
          'Incorrect. That subtracts 5, but the block runs only when the condition is true.',
          'Incorrect. x ← x + 1 is outside the block, so it runs either way.',
          'Incorrect. A false condition skips the block, not the rest of the program.',
        ],
      },
      checkpoints: [
        {
          question: 'What does this program display?' + code('a ← 4\nb ← 9\nIF(a > b)\n{\n  DISPLAY(a)\n}\nELSE\n{\n  IF(b > 10)\n  {\n    DISPLAY(b)\n  }\n  ELSE\n  {\n    DISPLAY(a + b)\n  }\n}'),
          choices: ['13', '9', '4', '9 13'],
          answer: 0,
          explanations: [
            'Correct. 4 > 9 is false, so the outer ELSE runs. 9 > 10 is false, so the inner ELSE displays 13.',
            'Incorrect. That needs b > 10, and b is 9.',
            'Incorrect. That needs a > b, and 4 > 9 is false.',
            'Incorrect. Only one of the blocks in an IF-ELSE runs.',
          ],
        },
        {
          question: 'Shipping should cost 0 for order totals of 50 or more, 5 for totals from 20 up to 50, and 8 for smaller totals. For which total does this code give the wrong cost?' +
            code('cost ← 8\nIF(total ≥ 50)\n{\n  cost ← 0\n}\nIF(total ≥ 20)\n{\n  cost ← 5\n}'),
          choices: ['60', '30', '20', '10'],
          answer: 0,
          explanations: [
            'Correct. The cost becomes 0, but then 60 ≥ 20 is also true and the cost is replaced with 5. The second IF belongs in an ELSE block.',
            'Incorrect. Only the second condition is true, so the cost is 5, as it should be.',
            'Incorrect. 20 ≥ 20 is true, so the cost is 5, as it should be.',
            'Incorrect. Neither condition is true, so the cost stays 8, as it should be.',
          ],
        },
      ],
      revisit:
        'IF: the block runs only when true. IF-ELSE: exactly one block runs. Code after the braces always runs. Nested: the second IF goes inside ' +
        'ELSE; only one case is chosen. Separate IFs are all checked, so a later one can overwrite an earlier one. Test the boundaries.',
    },
    {
      id: '3.8',
      ced: 'AAP-2.J–K',
      title: 'Iteration',
      minutes: 10,
      summary:
        'Iteration repeats steps. REPEAT n TIMES runs its block n times. REPEAT UNTIL(condition) checks first, runs the block while the condition ' +
        'is false and stops when it is true. If it starts true, the block never runs; if it can never become true, the loop is infinite.',
      body: String.raw`### Two loops
**Iteration** repeats part of an algorithm, either a set number of times or until a condition is met.

${code('REPEAT 3 TIMES\n{\n  DISPLAY("hi")\n}')}

${code('REPEAT UNTIL(x > 50)\n{\n  x ← x * 2\n}')}

### REPEAT UNTIL stops on true
This is the most common mistake for anyone who knows Python or Java. A **while** loop runs while its condition is true. **REPEAT UNTIL** runs while its condition is **false** and **stops when it's true**.

The condition is checked **before** each time through:

- If it is true at the start, the block runs **zero times**.
- If it can **never** become true, you have an **infinite loop**.

${steps({
  title: 'Trace x ← 3, then REPEAT UNTIL(x > 20) { x ← x * 2 }',
  steps: [
    { title: 'First check', body: '3 > 20 is false, so the block runs. x becomes 6.' },
    { title: 'Second check', body: '6 > 20 is false. x becomes 12.' },
    { title: 'Third check', body: '12 > 20 is false. x becomes 24.' },
    { title: 'Fourth check', body: '24 > 20 is true, so the loop stops. The block ran 3 times, with 4 checks.' },
  ],
  answer: 'x is 24',
})}

### Skipping past the end
${code('x ← 1\nREPEAT UNTIL(x = 10)\n{\n  x ← x + 2\n}')}

x goes 1, 3, 5, 7, 9, 11, and never equals 10. This loop is infinite. Testing ${c('x ≥ 10')} would stop it.

### The robot
Some exam questions move a robot on a grid. The arrow shows which way it faces.

| Command | What it does |
|---|---|
| MOVE_FORWARD() | Moves one square ahead |
| ROTATE_LEFT() | Turns 90° left, in place |
| ROTATE_RIGHT() | Turns 90° right, in place |
| CAN_MOVE(direction) | True if that square is open |

The direction is left, right, forward or backward, **from the robot's point of view**. Moving into a wall or off the grid ends the program.

Turning doesn't move the robot. When you trace, turn your page so that "ahead" points up.`,
      blocks: [{ type: 'sim', sim: 'pseudocode-lab', props: { preset: 'loops' } }],
      precheck: {
        question: 'How many times does the block run?' + code('count ← 5\nREPEAT UNTIL(count = 5)\n{\n  count ← count + 1\n}'),
        choices: ['0', '1', '5', 'It never stops'],
        answer: 0,
        explanations: [
          'Correct. The condition is checked first. It is already true, so the block never runs.',
          'Incorrect. That would need the check to come after the block. REPEAT UNTIL checks before.',
          'Incorrect. 5 is the value of count, not a number of repetitions.',
          'Incorrect. It would be infinite if it ran once, since count would pass 5. But it stops at the first check.',
        ],
      },
      checkpoints: [
        {
          question: 'What does this program display?' + code('n ← 20\nsteps ← 0\nREPEAT UNTIL(n < 3)\n{\n  n ← n / 2\n  steps ← steps + 1\n}\nDISPLAY(steps)'),
          choices: ['3', '2', '4', '2.5'],
          answer: 0,
          explanations: [
            'Correct. n goes 20, 10, 5, 2.5. After 3 times through, 2.5 < 3 is true and the loop stops.',
            'Incorrect. After 2 times, n is 5, and 5 < 3 is still false.',
            'Incorrect. The condition is checked 4 times, but the block runs only 3.',
            'Incorrect. That\'s the final value of n. The program displays steps.',
          ],
        },
        {
          question: 'A robot faces up in the bottom-left square of an open 4-by-4 grid. Where is it after this program?' +
            code('REPEAT 2 TIMES\n{\n  MOVE_FORWARD()\n  ROTATE_RIGHT()\n  MOVE_FORWARD()\n  ROTATE_LEFT()\n}'),
          choices: [
            'Two squares up and two squares right of the start, facing up',
            'Two squares up and two squares right of the start, facing right',
            'Four squares up from the start, facing up',
            'Back at the start, facing up',
          ],
          answer: 0,
          explanations: [
            'Correct. Each repetition moves one up and one right, and the left turn makes it face up again.',
            'Incorrect. The position is right, but the last command turns it left, from right back to up.',
            'Incorrect. It faces right for every second move, so half the moves are to the right. A 4-by-4 grid has no room for 4 moves up either.',
            'Incorrect. No move goes down or left, so it never comes back.',
          ],
        },
      ],
      revisit:
        'REPEAT n TIMES: n runs. REPEAT UNTIL(c): check first, run while c is false, stop when true. True at the start: 0 runs. Never true: ' +
        'infinite loop (= can be skipped over; use ≥). Robot: turns don\'t move it; directions are from its point of view; hitting a wall ends the program.',
    },
    {
      id: '3.9',
      ced: 'AAP-2.L–M',
      title: 'Developing Algorithms',
      minutes: 8,
      summary:
        'Different algorithms can do the same task, and algorithms that look alike can give different results. Build new ones from an idea, or by ' +
        'combining or modifying correct ones you know: maximum, sum, average, divisibility, a path through a maze. Reuse saves writing and testing.',
      body: String.raw`### Same result, different code
Different algorithms can accomplish the **same task**. Some conditionals can be written as a Boolean expression, and the other way around:

${code('IF(age ≥ 18)\n{\n  canVote ← true\n}\nELSE\n{\n  canVote ← false\n}')}

does the same as one line:

${code('canVote ← age ≥ 18')}

### Similar code, different result
Moving one line can change everything. Compare these loops, with ${c('total ← 0')} and ${c('n ← 1')} before each:

| Version A | Version B |
|---|---|
| total ← total + n | n ← n + 1 |
| n ← n + 1 | total ← total + n |

Repeated 3 times, A adds 1 + 2 + 3 = **6**. B adds 2 + 3 + 4 = **9**.

To check whether two algorithms match, trace both with **a normal value, a boundary value and an unusual one** (zero, a negative number, an empty list). One disagreement proves they're different.

### Algorithms to know by heart
| Task | Idea |
|---|---|
| Sum | Start at 0. Add each value |
| Average | Sum divided by how many |
| Maximum | Start with the first value. Replace it when you find a larger one |
| Divisible by d | n MOD d = 0 |

**Why start the maximum with the first value?** If you start at 0 and every number is negative, the program says the maximum is 0, which isn't in the data.

### Build on what works
You can **create** an algorithm from an idea, **combine** existing ones or **modify** one. Starting from correct pieces means less time to develop, less testing, and errors that are easier to find.

${steps({
  title: 'Change "maximum" into "how many are above 90"',
  steps: [
    { title: 'Start from what you know', body: 'Maximum looks at each value once and compares it with the best so far.' },
    { title: 'Keep the loop', body: 'You still need to look at every value.' },
    { title: 'Change the variable', body: 'Instead of the best value, keep a count. It starts at 0, because nothing has been counted yet.' },
    { title: 'Change the condition and the action', body: 'If the value > 90, add 1 to the count.' },
  ],
  answer: 'count ← 0. For each value: IF(value > 90) { count ← count + 1 }',
})}`,
      blocks: [],
      precheck: {
        question: 'Two algorithms solve the same problem with different steps. What can you conclude?',
        choices: [
          'Both can be correct, but one may be faster or easier to read',
          'One of them must be wrong',
          'They will always take the same number of steps',
          'Only the shorter one is correct',
        ],
        answer: 0,
        explanations: [
          'Correct. Many algorithms can do the same task. They can differ in efficiency and clarity.',
          'Incorrect. There is usually more than one correct way.',
          'Incorrect. Different correct algorithms can have very different efficiencies.',
          'Incorrect. Length has nothing to do with correctness.',
        ],
      },
      checkpoints: [
        {
          question: 'Which assignment does the same thing as this code?' + code('IF(x > 10)\n{\n  result ← false\n}\nELSE\n{\n  result ← true\n}'),
          choices: ['result ← x ≤ 10', 'result ← x > 10', 'result ← x < 10', 'result ← NOT x'],
          answer: 0,
          explanations: [
            'Correct. result is true exactly when x > 10 is false, and that means x ≤ 10.',
            'Incorrect. This gives the opposite. The code assigns false when x > 10.',
            'Incorrect. When x is exactly 10, the code gives true but 10 < 10 is false.',
            'Incorrect. NOT works on Boolean values, and x is a number.',
          ],
        },
        {
          question: 'This program should find the smallest of three temperatures, but it is sometimes wrong. When?' +
            code('low ← 0\nIF(a < low)\n{\n  low ← a\n}\nIF(b < low)\n{\n  low ← b\n}\nIF(c < low)\n{\n  low ← c\n}\nDISPLAY(low)'),
          choices: [
            'When all three temperatures are above 0',
            'When all three temperatures are below 0',
            'When a is the smallest',
            'When two temperatures are equal',
          ],
          answer: 0,
          explanations: [
            'Correct. Nothing is below 0, so low stays 0, which isn\'t one of the temperatures. Starting with low ← a fixes it.',
            'Incorrect. Then a replaces 0 at once, and the smaller ones replace it in turn. The answer is right.',
            'Incorrect. The position of the smallest doesn\'t matter. If a is below 0, the answer is right.',
            'Incorrect. Equal values don\'t cause a problem, because the smaller value is still kept.',
          ],
        },
      ],
      revisit:
        'Different code can do the same task; similar code can differ, so trace with normal, boundary and unusual values. Know sum (start 0), ' +
        'average, max and min (start with the first value, not 0), divisibility (MOD = 0). Build by creating, combining or modifying correct algorithms.',
    },
    {
      id: '3.10',
      ced: 'AAP-2.N–O',
      title: 'Lists',
      minutes: 11,
      summary:
        'Read and change elements by index. INSERT shifts later elements right, REMOVE shifts them left, APPEND adds to the end and LENGTH counts. ' +
        'FOR EACH visits every element in order; an index loop can visit part of a list. Linear search checks each element in order.',
      body: String.raw`### List operations
Start with ${c('nums ← [4, 7, 2]')} each time:

| Code | nums is now |
|---|---|
| nums[2] ← 9 | [4, 9, 2] |
| APPEND(nums, 5) | [4, 7, 2, 5] |
| INSERT(nums, 2, 5) | [4, 5, 7, 2] |
| REMOVE(nums, 1) | [7, 2] |

- **INSERT** puts the value **at** that index and shifts the rest **right**. The length goes up by 1.
- **REMOVE** takes out the element at that index and shifts the rest **left**. The length goes down by 1. It needs an **index**, not a value.
- ${c('nums[2] ← 9')} **replaces** an element. The length doesn't change.
- **LENGTH(nums)** is the number of elements, and also the last valid index.

### Traversing a list
Visiting the elements in order is a **traversal**. A complete one visits all of them; a partial one visits only some.

${code('total ← 0\nFOR EACH n IN nums\n{\n  total ← total + n\n}')}

Here ${c('n')} takes the **value** of each element, not its index. When you need the index, count it yourself:

${code('i ← 1\nREPEAT UNTIL(i > LENGTH(nums))\n{\n  DISPLAY(nums[i])\n  i ← i + 1\n}')}

Start at 2 or stop early and the traversal is partial.

### Removing while you loop
When you remove an element, the next one **slides into its place**. If you move on to the next index right away, you skip it. So add 1 to ${c('i')} **only when you don't remove**. The program "Remove all 8s" below shows this.

### Linear search
**Linear search** (or sequential search) checks each element in order until it finds the value or reaches the end. It works on any list, sorted or not. In the worst case, it checks **every** element.`,
      blocks: [{ type: 'sim', sim: 'pseudocode-lab', props: { preset: 'lists' } }],
      precheck: {
        question: 'What is in the list after this program?' + code('a ← [1, 2, 3]\nINSERT(a, 1, 9)\nREMOVE(a, 3)'),
        choices: ['[9, 1, 3]', '[9, 1, 2]', '[1, 9, 2]', '[9, 2, 3]'],
        answer: 0,
        explanations: [
          'Correct. After INSERT the list is [9, 1, 2, 3]. Index 3 now holds 2, so REMOVE takes that out.',
          'Incorrect. That removes the value 3. REMOVE takes an index, and index 3 holds 2 after the insert.',
          'Incorrect. INSERT at index 1 puts 9 first.',
          'Incorrect. INSERT shifts 1 to the right. It doesn\'t replace it.',
        ],
      },
      checkpoints: [
        {
          question: 'What does this program display?' + code('words ← ["a", "b", "c", "d"]\ni ← 1\nREPEAT UNTIL(i > LENGTH(words))\n{\n  REMOVE(words, i)\n  i ← i + 1\n}\nDISPLAY(LENGTH(words))'),
          choices: ['2', '0', '4', 'An error message, because the index goes out of range'],
          answer: 0,
          explanations: [
            'Correct. It removes "a", then the element now at index 2, "c". Then i is 3 and the length is 2, so the loop stops with ["b", "d"].',
            'Incorrect. Each removal slides the next element into the gap, and adding 1 to i skips it.',
            'Incorrect. Two elements are removed before the loop stops.',
            'Incorrect. The condition checks the current length before every removal, so i is always in range.',
          ],
        },
        {
          question: 'What does this program display for scores ← [70, 85, 92, 60]?' + code('count ← 0\nFOR EACH s IN scores\n{\n  IF(s ≥ 70)\n  {\n    count ← count + s\n  }\n}\nDISPLAY(count)'),
          choices: ['247', '3', '307', '177'],
          answer: 0,
          explanations: [
            'Correct. Despite its name, count adds the scores: 70 + 85 + 92 = 247. Trace what the code does, not what the name suggests.',
            'Incorrect. That needs count ← count + 1. This adds s itself.',
            'Incorrect. That includes 60, but 60 ≥ 70 is false.',
            'Incorrect. That leaves out 70, but 70 ≥ 70 is true.',
          ],
        },
      ],
      revisit:
        'INSERT(list, i, v): shift right. REMOVE(list, i): by index, shift left. APPEND: at the end. LENGTH = last index. FOR EACH gives values, not ' +
        'indexes. When removing in a loop, add 1 to i only if nothing was removed. Linear search: one at a time, any list, worst case all of them.',
    },
    {
      id: '3.11',
      ced: 'AAP-2.P',
      title: 'Binary Search',
      minutes: 7,
      summary:
        'Binary search checks the middle of a sorted list, throws away the half that can\'t hold the value, and repeats until it is found or nothing is ' +
        'left. The data must be sorted. Doubling the list adds only one check, so it is often far faster than linear search.',
      body: String.raw`### Halve it every time
**Binary search** works like finding a word in a paper dictionary:

1. Look at the **middle** element.
2. If it's the one you want, stop.
3. If yours is smaller, throw away the middle and everything after it. If it's larger, throw away the middle and everything before it.
4. Repeat with what's left, until you find it or nothing is left.

### The list must be sorted
Step 3 only makes sense if everything after the middle is larger. On an unsorted list, binary search can throw away the half that has your answer. Try **Mixed up** in the sim below.

### How many checks?
Count how many times you can cut the list in half before one element is left, and add 1 for that last check.

| Elements | Linear, at most | Binary, at most |
|---|---|---|
| 7 | 7 | 3 |
| 15 | 15 | 4 |
| 1,000 | 1,000 | 10 |
| 1,000,000 | 1,000,000 | 20 |

**A shortcut:** find the first power of 2 **larger** than the number of elements. The exponent is the answer. For 1,000 elements, 1,024 is 2 to the 10th power, so 10 checks.

**Doubling** the list adds just **one** check.

### Which one to use
- **Unsorted list:** linear search. Binary search can miss a value that's there.
- **Sorted list:** binary search is often much more efficient, especially for long lists.

Binary search isn't faster every single time. If the value is the first element, linear search finds it in one check.

You won't be asked to write or read binary search code. You need to know **what it requires** and **how many checks** it takes.`,
      blocks: [{ type: 'sim', sim: 'search-lab' }],
      precheck: {
        question: 'What must be true before you can use binary search on a list of numbers?',
        choices: ['The list is sorted', 'The list has an even number of elements', 'The number is in the list', 'The list has no repeated values'],
        answer: 0,
        explanations: [
          'Correct. It throws away half based on order, so the order has to be there.',
          'Incorrect. Any length works.',
          'Incorrect. If the number is missing, binary search runs out of elements and reports that.',
          'Incorrect. Repeats are fine as long as the list is sorted.',
        ],
      },
      checkpoints: [
        {
          question: 'A sorted list has 500 names. What is the greatest number of names binary search has to check?',
          choices: ['9', '250', '500', '22'],
          answer: 0,
          explanations: [
            'Correct. 2 to the 9th power is 512, the first power of 2 larger than 500.',
            'Incorrect. That cuts the list in half once and then stops. Binary search keeps halving.',
            'Incorrect. That\'s the most for linear search.',
            'Incorrect. That\'s about the square root of 500. Halving shrinks the list much faster.',
          ],
        },
        {
          question: 'A store has an unsorted list of 200 orders and needs to find one order number, once. Which approach fits best?',
          choices: [
            'Linear search, because the list isn\'t sorted',
            'Binary search, because it always takes fewer checks',
            'Binary search, starting at the first element',
            'Neither, because an unsorted list can\'t be searched',
          ],
          answer: 0,
          explanations: [
            'Correct. Linear search works on any list. Sorting 200 orders first for one search would take more work than it saves.',
            'Incorrect. On an unsorted list, binary search may miss an order that is there.',
            'Incorrect. Binary search starts in the middle, and it still needs a sorted list.',
            'Incorrect. Linear search doesn\'t need any order.',
          ],
        },
      ],
      revisit:
        'Binary search: sorted data only. Check the middle, drop half, repeat. Most checks = exponent of the first power of 2 above n: 7 → 3, ' +
        '15 → 4, 1,000 → 10, 1,000,000 → 20. Doubling the list adds one check. Unsorted: use linear search.',
    },
    {
      id: '3.12',
      ced: 'AAP-3.A',
      title: 'Calling Procedures',
      minutes: 8,
      summary:
        'A procedure is a named group of instructions that may take parameters and return a value. Arguments are the values you pass in. A call pauses ' +
        'the program, runs the procedure, and comes back to the same place. RETURN sends back a value; DISPLAY only shows one.',
      body: String.raw`### Words to know
- A **procedure** is a named group of instructions. Other languages call it a **function** or a **method**.
- A **parameter** is an input variable in the procedure's definition.
- An **argument** is the actual value you give it when you call it.

${code('PROCEDURE area(width, height)\n{\n  RETURN(width * height)\n}\n\na ← area(3, 4)')}

${c('width')} and ${c('height')} are parameters. 3 and 4 are arguments. They are matched **in order**: 3 goes to width and 4 to height.

### What a call does
1. The program **pauses** at the call.
2. The arguments are assigned to the parameters.
3. The procedure's statements run.
4. At the last statement or a RETURN, control goes back to **just after the call**.

### RETURN and DISPLAY are different
| | RETURN(x) | DISPLAY(x) |
|---|---|---|
| Sends x to | The place that called | The screen |
| Can you use x in the program? | Yes | No |
| Ends the procedure? | Yes, at once | No |

${c('total ← area(3, 4) + area(2, 5)')} works because area **returns** its value. If area only displayed it, there would be nothing to add.

### Built in on the exam
- **DISPLAY(expression)** shows the value **followed by a space**. Two DISPLAY calls in a row give 3 4 on one line.
- **INPUT()** takes a value from the user and returns it.
- **RANDOM(a, b)** returns a whole number from a to b.

Step through "Return a value" below. Watch the highlighted line jump up to the procedure and back.`,
      blocks: [{ type: 'sim', sim: 'pseudocode-lab', props: { preset: 'procedures' } }],
      precheck: {
        question: 'A program contains the line average(80, 90). What are 80 and 90 called?',
        choices: ['Arguments', 'Parameters', 'Return values', 'Procedures'],
        answer: 0,
        explanations: [
          'Correct. Arguments are the values given in a call.',
          'Incorrect. Parameters are the variables in the definition that receive these values.',
          'Incorrect. A return value comes back out. These go in.',
          'Incorrect. The procedure is average.',
        ],
      },
      checkpoints: [
        {
          question: 'What does this program display?' + code('PROCEDURE change(a, b)\n{\n  RETURN(a - 2 * b)\n}\n\nx ← 3\ny ← 10\nDISPLAY(change(y, x))'),
          choices: ['4', '-17', '14', '24'],
          answer: 0,
          explanations: [
            'Correct. Arguments match by order: a gets y, which is 10, and b gets x, which is 3. 10 - 6 is 4.',
            'Incorrect. That uses a = 3 and b = 10. The call passes y first.',
            'Incorrect. That subtracts before multiplying and mixes up the values. 2 * b goes first.',
            'Incorrect. Multiplication comes before subtraction, so it\'s 10 - 6, not (10 - 2) * 3.',
          ],
        },
        {
          question: 'What does this program display?' + code('PROCEDURE check(n)\n{\n  IF(n > 5)\n  {\n    RETURN("big")\n  }\n  DISPLAY("small")\n  RETURN("done")\n}\n\nDISPLAY(check(8))'),
          choices: ['big', 'small big', 'big small done', 'small done'],
          answer: 0,
          explanations: [
            'Correct. 8 > 5, so RETURN("big") ends the procedure at once. The lines after it never run.',
            'Incorrect. RETURN leaves the procedure immediately, so "small" isn\'t displayed.',
            'Incorrect. Only one RETURN runs per call, and nothing in the procedure runs after it.',
            'Incorrect. That\'s what check(2) would give.',
          ],
        },
      ],
      revisit:
        'Parameters are in the definition, arguments are in the call; matched by order. A call pauses the program, runs the procedure, then continues just ' +
        'after the call. RETURN sends a value back and ends the procedure at once; DISPLAY shows a value and a space, and gives nothing to use.',
    },
    {
      id: '3.13–3.14',
      ced: 'AAP-3.B–D',
      title: 'Developing Procedures and Libraries',
      minutes: 9,
      summary:
        'Procedural abstraction names a process so you can use it knowing what it does, not how. It splits a problem into smaller ones, avoids duplicate ' +
        'code and lets the inside change without affecting callers. Parameters make it general. Libraries share procedures; an API says how to use them.',
      body: String.raw`### Procedural abstraction
**Procedural abstraction** gives a process a name. You can then use it knowing only **what it does, not how it does it**. You call DISPLAY without knowing how a screen works.

It manages complexity in four ways:

- **Smaller problems.** Solve each part with its own procedure. Splitting a program into separate subprograms is called **modularity**.
- **No duplicate code.** Write the shared steps once and call them wherever you need them. Fix a bug in one place.
- **Readability.** ${c('sendReminder(student)')} says what happens.
- **Freedom to improve.** You can make the inside faster, and nobody who calls it has to change anything, as long as **what it does** stays the same.

### Parameters make it general
| Without a parameter | With a parameter |
|---|---|
| drawSquare5() | drawSquare(size) |
| Works for one size | Works for any size |

${steps({
  title: 'Turn repeated code into a procedure',
  steps: [
    { title: 'Find the repetition', body: 'A program computes 12 + 12 * 0.08, then 30 + 30 * 0.08, then 45 + 45 * 0.08.' },
    { title: 'Find what stays and what changes', body: 'The 0.08 tax stays the same. The price changes, so price becomes the parameter.' },
    { title: 'Write the procedure', body: 'PROCEDURE withTax(price) { RETURN(price + price * 0.08) }' },
    { title: 'Call it', body: 'withTax(12), withTax(30), withTax(45). If the tax changes, you edit one line. If different places have different taxes, make the rate a second parameter.' },
  ],
  answer: 'One procedure, called three times with different arguments',
})}

### For your Create task
Your program needs a procedure **you wrote** with at least one **parameter** that affects what it does. Inside it you need **sequencing, selection and iteration**.

### Libraries and APIs
- A **library** is a collection of procedures you can use in new programs. Existing code can also come from your own earlier programs.
- An **API** (application program interface) specifies **how the procedures in a library behave and how to use them**.
- **Documentation** explains this for people. Without it, you don't know what arguments to pass or what comes back.

Libraries simplify building complex programs, because someone else has already written and tested the pieces.`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Modularity', back: 'Splitting a program into separate subprograms' },
            { front: 'Library', back: 'A collection of procedures that can be used in new programs' },
            { front: 'API', back: 'Specifies how a library\'s procedures behave and can be used' },
            { front: 'Why add a parameter?', back: 'To generalize: one procedure works for a range of input values' },
          ],
        },
      ],
      precheck: {
        question: 'A programmer rewrites the inside of a sort procedure to make it faster. Its name, parameters and result stay the same. What must the programs that call it change?',
        choices: [
          'Nothing',
          'The name they call',
          'The arguments they pass',
          'Every place that uses the result',
        ],
        answer: 0,
        explanations: [
          'Correct. Callers depend on what the procedure does, and that hasn\'t changed.',
          'Incorrect. The name is the same.',
          'Incorrect. The parameters are the same.',
          'Incorrect. The result is the same, so using it works as before.',
        ],
      },
      checkpoints: [
        {
          question: 'A game has three procedures: addTenPoints(), addFiftyPoints() and addHundredPoints(). Which change best uses abstraction to manage complexity?',
          choices: [
            'Replace them with one procedure, addPoints(amount)',
            'Add addTwentyPoints() and addThirtyPoints() too, so there are more choices',
            'Copy the code of all three to each place that needs it',
            'Rename them a(), b() and c() to shorten the program',
          ],
          answer: 0,
          explanations: [
            'Correct. The parameter captures the one thing that differs, so there is only one procedure to write and fix.',
            'Incorrect. That adds more nearly identical code.',
            'Incorrect. That duplicates code, so every fix has to be made many times.',
            'Incorrect. Names that say nothing make the program harder to read.',
          ],
        },
        {
          question: 'A student wants to use a map library but doesn\'t know what to pass to its distance procedure or what it returns. What should they read?',
          choices: [
            'The library\'s API documentation',
            'The code of every procedure in the library',
            'The source code of the programming language',
            'The programs of other students, to copy from',
          ],
          answer: 0,
          explanations: [
            'Correct. The API specifies how each procedure behaves and is used, and the documentation explains it.',
            'Incorrect. The point of a library is that you don\'t need to know how it works inside.',
            'Incorrect. That describes the language, not this library.',
            'Incorrect. They might be wrong, and they won\'t cover every argument and result.',
          ],
        },
      ],
      revisit:
        'Procedural abstraction: use a name knowing what it does, not how. Benefits: smaller problems (modularity), reuse, readability, and changing the ' +
        'inside freely. Parameters generalize. Library = reusable procedures; API = how they behave and are used; documentation explains it.',
    },
    {
      id: '3.15–3.16',
      ced: 'AAP-3.E–F',
      title: 'Random Values and Simulations',
      minutes: 9,
      summary:
        'RANDOM(a, b) returns a whole number from a to b, including both, each equally likely. A simulation is a simplified model of something real, ' +
        'useful when experiments are too big, slow, costly or dangerous. What you leave out can add bias. Random numbers stand in for real variation.',
      body: String.raw`### RANDOM(a, b)
**RANDOM(a, b)** returns a random whole number from a to b, **including both ends**. Each is equally likely. ${c('RANDOM(1, 3)')} can return 1, 2 or 3.

There are **b - a + 1** possible values. RANDOM(5, 10) has 6 of them, not 5.

A program with random values can give a **different result every time it runs**.

### Turning chance into code
To make something happen with a chance of 30%, use 10 equally likely numbers and accept 3 of them:

${code('IF(RANDOM(1, 10) ≤ 3)\n{\n  DISPLAY("rain")\n}')}

| Chance | One way to write it |
|---|---|
| 50% | RANDOM(0, 1) = 0 |
| 25% | RANDOM(1, 4) = 1 |
| 30% | RANDOM(1, 10) ≤ 3 |

### Watch out for two dice
${c('RANDOM(1, 6) + RANDOM(1, 6)')} is **not** the same as ${c('RANDOM(2, 12)')}. Both give 2 to 12, but with two dice a 7 can happen six ways and a 2 only one way. RANDOM(2, 12) makes every total equally likely.

### Simulations
A **simulation** is an abstraction of something more complex, made for a specific purpose. It uses changing values to show how something changes over time.

**Useful when the real thing is** too big, too small, too fast, too slow, too expensive or too dangerous: a hurricane, a bridge failing, a disease spreading, a new traffic signal.

**What you give up:**

- You **simplify** and leave out details, so the results are only as good as the model.
- Your choices of what to include can add **bias**. A traffic simulation without cyclists will say a road is fine without a bike lane.

Simulations help you form a **hypothesis and refine it**. Random numbers represent the **variability** of the real world, such as when each car arrives.`,
      blocks: [{ type: 'sim', sim: 'pseudocode-lab', props: { preset: 'random' } }],
      precheck: {
        question: 'Which values can RANDOM(2, 5) return?',
        choices: ['2, 3, 4 or 5', '3 or 4', '2, 3 or 4', 'Any number from 2 to 5, such as 3.7'],
        answer: 0,
        explanations: [
          'Correct. Both ends are included, and only whole numbers are returned.',
          'Incorrect. The ends are included.',
          'Incorrect. Some languages leave out the upper end, but the exam\'s RANDOM includes it.',
          'Incorrect. RANDOM returns whole numbers only.',
        ],
      },
      checkpoints: [
        {
          question: 'A spinner has 8 equal sections: 3 red and 5 blue. Which expression is true with the same chance as landing on red?',
          choices: ['RANDOM(1, 8) ≤ 3', 'RANDOM(1, 8) < 3', 'RANDOM(1, 5) ≤ 3', 'RANDOM(0, 8) ≤ 3'],
          answer: 0,
          explanations: [
            'Correct. 1, 2 and 3 are accepted out of 8 equally likely values, a chance of 3 out of 8.',
            'Incorrect. That accepts only 1 and 2, a chance of 2 out of 8.',
            'Incorrect. That\'s 3 out of 5. There are 8 sections in total.',
            'Incorrect. 0 to 8 is 9 values, and 0, 1, 2 and 3 are accepted, a chance of 4 out of 9.',
          ],
        },
        {
          question: 'A city simulates a new bus route. The model assumes every bus is always on time. What is the most important limitation?',
          choices: [
            'The results may look better than reality, because the model leaves out delays',
            'The simulation can\'t be run more than once',
            'The simulation costs more than building the route',
            'A simulation can never help with a decision about the real world',
          ],
          answer: 0,
          explanations: [
            'Correct. Leaving out a real feature adds bias. Random delays would make the model more realistic.',
            'Incorrect. Running many times with different values is one of the main strengths of a simulation.',
            'Incorrect. Simulations are usually used because they cost less than the real thing.',
            'Incorrect. Simulations are made to draw conclusions, as long as you know their limits.',
          ],
        },
      ],
      revisit:
        'RANDOM(a, b): whole numbers, both ends included, equally likely, b - a + 1 values. Chance k in n: RANDOM(1, n) ≤ k. Two dice ≠ RANDOM(2, 12). ' +
        'Simulation: simplified model; for things too big, slow, costly or dangerous; what is left out can add bias; random numbers model variation.',
    },
    {
      id: '3.17–3.18',
      ced: 'AAP-4.A–B',
      title: 'Efficiency and Undecidable Problems',
      minutes: 9,
      summary:
        'Efficiency estimates the resources an algorithm uses as its input grows. Polynomial growth (constant, linear, square, cube) is reasonable time; ' +
        'exponential and factorial are not. When exact answers take too long, use a heuristic. Some problems are undecidable: no algorithm always answers them.',
      body: String.raw`### Problems and instances
- A **problem** is a general task: "sort a list". An **instance** adds specific input: "sort [2, 3, 1, 7]".
- A **decision problem** has a yes or no answer: "Is there a route from A to B?"
- An **optimization problem** looks for the best answer: "What is the **shortest** route from A to B?"

### Efficiency
**Efficiency** estimates the computing resources, such as time or memory, that an algorithm uses, usually as a function of the **size of the input**. You can measure it informally by **counting how many times a statement runs**.

Two correct algorithms for the same problem can have very different efficiencies.

- One loop over n items runs its block **n** times.
- A loop inside a loop, each over n items, runs the inner block **n × n** times.

### Reasonable or unreasonable
| Runs in | Growth |
|---|---|
| **Reasonable** time | Constant, linear, square, cube (polynomial) |
| **Unreasonable** time | Exponential, factorial |

What matters is how the steps **grow**, not how fast your computer is. Add one item and an exponential algorithm may take **twice** as long. Drag the slider below to 60 and compare.

A nested loop is slower than one loop, but n × n still counts as reasonable.

### Heuristics
Some problems have no known efficient algorithm. Checking every possible order for delivering 25 packages would take far too long.

A **heuristic** is an approach that gives an answer that's **good enough but not guaranteed to be the best**. "Always go to the nearest stop next" is quick and usually decent. Use one when the exact method is **impractical**.

### Undecidable problems
- A **decidable** problem is a decision problem for which an algorithm can give the correct yes or no for **every** input. "Is this number even?"
- An **undecidable** problem is one for which **no algorithm can always** give a correct yes or no.

This isn't about speed. A faster computer won't help, because no such algorithm can exist. Still, **some instances** may be solvable. There just isn't one algorithm that solves them **all**.

A well-known example: "Will this program, with this input, ever stop?" For ${c('DISPLAY(1)')} you can say yes. No algorithm can answer it for every program.`,
      blocks: [
        { type: 'sim', sim: 'efficiency-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'How hard is it for a computer?',
            buckets: ['Reasonable time', 'Unreasonable time', 'Undecidable'],
            items: [
              { label: 'An algorithm that checks each of n names once', bucket: 0, why: 'Linear growth: n steps for n names.' },
              { label: 'An algorithm that needs twice as many steps for each item added', bucket: 1, why: 'Doubling for every added item is exponential growth.' },
              { label: 'A decision problem that no algorithm can answer correctly for every input', bucket: 2, why: 'That is the definition. More time or a faster computer doesn\'t help.' },
              { label: 'An algorithm that compares every pair of n songs', bucket: 0, why: 'About n × n steps. Square growth is polynomial.' },
              { label: 'An algorithm that tries every possible order of n stops', bucket: 1, why: 'The number of orders is n factorial. For 10 stops it is already 3,628,800.' },
              { label: 'Some inputs can be answered, but no single algorithm works for all of them', bucket: 2, why: 'Undecidable problems can still have instances that are solvable.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which algorithm runs in an unreasonable amount of time as the input grows?',
        choices: [
          'One that takes 2ⁿ steps for n items',
          'One that takes 100 × n steps for n items',
          'One that takes n² steps for n items',
          'One that takes 1,000 steps for any number of items',
        ],
        answer: 0,
        explanations: [
          'Correct. 2ⁿ is exponential. At 50 items it is already more than a thousand trillion steps.',
          'Incorrect. This is linear. The 100 makes it slower, but doubling n only doubles the steps.',
          'Incorrect. Square growth is polynomial, so it counts as reasonable.',
          'Incorrect. This is constant. It doesn\'t grow at all.',
        ],
      },
      checkpoints: [
        {
          question: 'A company plans routes for 40 trucks. Finding the best plan would take longer than a century, so it uses a rule that finds a good plan in seconds. What is this?',
          choices: [
            'A heuristic, because the plan isn\'t guaranteed to be the best',
            'An undecidable problem, because no algorithm can find the best plan',
            'A binary search, because it is fast',
            'A mistake, because an algorithm must always give the best answer',
          ],
          answer: 0,
          explanations: [
            'Correct. When the exact method is impractical, a heuristic gives a good answer in a practical time.',
            'Incorrect. An algorithm exists, but it takes too long. Undecidable means that none can exist.',
            'Incorrect. Binary search finds a value in a sorted list.',
            'Incorrect. Approximate solutions are used exactly when the best one can\'t be found in a reasonable time.',
          ],
        },
        {
          question: 'Which statement about undecidable problems is true?',
          choices: [
            'Some instances may be solvable, but no algorithm solves all of them',
            'They can be solved with a computer that is fast enough',
            'They can be solved with an exponential algorithm, given enough time',
            'No instance of an undecidable problem can ever be answered',
          ],
          answer: 0,
          explanations: [
            'Correct. Undecidable means there is no single algorithm that is always right.',
            'Incorrect. Speed isn\'t the problem. No algorithm exists to run.',
            'Incorrect. That describes a problem that can be solved, but not in a reasonable time.',
            'Incorrect. Individual instances can sometimes be answered.',
          ],
        },
      ],
      revisit:
        'Reasonable: constant, linear, square, cube. Unreasonable: exponential, factorial. Measure by counting how often statements run as input grows. ' +
        'Heuristic: good enough, not guaranteed best, for impractical problems. Undecidable: no algorithm is right for every input, though some instances are solvable.',
    },
  ],
};

export default pack;
