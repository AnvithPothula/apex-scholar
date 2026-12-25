/**
 * AP Computer Science A Unit 4: Data Collections — study pack.
 *
 * Written against the AP Computer Science A CED effective Fall 2025 (topics
 * 4.1–4.17 in sixteen sections). Follows its exclusions: no keyboard input, no
 * mixing nextLine with other Scanner methods, no regular expressions in split,
 * no nonrectangular 2D arrays, no writing of recursive code, and only linear
 * and binary search and selection, insertion and merge sort. Every code sample
 * was compiled and run in Java. The intelligent-textbook chapters mapped to
 * this unit teach Python, so nothing was adapted from them.
 *
 * Simulations: list-lab (4.9), grid-lab (4.12), sort-lab (4.15 and 4.17) and
 * recursion-lab (4.16) are Apex components written for this pack. search-lab
 * (4.17) is shared with AP Computer Science Principles.
 *
 * Import-free so scripts/prerender.mjs can load it. Bodies use the md tag:
 * ~ stands for a backtick, so ~x~ is inline code and ~~~java opens a block.
 */

const md = (s, ...v) => String.raw(s, ...v).replace(/~/g, '`');
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });

const pack = {
  slug: 'ap-computer-science-a/unit-4',
  subject: 'AP Computer Science A',
  unit: 'Unit 4: Data Collections',
  examWeight: '30–40% of the exam',
  intro:
    'This is the biggest unit on the exam. You store many values in arrays, ArrayLists and 2D arrays, and write loops that search them, change them and sort them. ' +
    'Two free-response questions depend on it: one on data analysis with an ArrayList, and one on a 2D array.',
  sections: [
    {
      id: '4.1–4.2',
      ced: '4.1.A–C, 4.2.A',
      title: 'Data Sets and Their Risks',
      minutes: 6,
      summary:
        'A data set is a collection of data. Storing personal data puts privacy at risk. Incomplete or inaccurate data, or a poor way of collecting it, leads to wrong or unfair results.',
      body: md`### Using a data set
A **data set** is a collection of specific pieces of information. A program goes through the values **one at a time** and uses each one to answer a question.

Before you write code, draw a table of the data and plan the steps with it.

### Is it the right data?
| Problem | Example |
|---|---|
| **Wrong question** | Using data on adults to answer a question about teenagers |
| **Incomplete** | Half the ages are missing |
| **Inaccurate** | Some heights were typed in feet and others in inches |
| **Biased collection** | A survey about internet use that's only online |

**Algorithmic bias** means repeated, built-in errors in a program that create **unfair outcomes** for a certain group of people. It often starts with biased data.

### Privacy
Collecting and storing personal data puts people's privacy at risk. As a programmer:
- Collect only what the program needs.
- Protect what you store.`,
      blocks: [
        sort('What is the main problem?', ['Privacy risk', 'Biased or poor data', 'Wrong data for the question'], [
          ['A flashlight app saves its users’ locations', 0, 'The app doesn’t need this personal data.'],
          ['A face-unlock program was trained on faces of one skin tone', 1, 'It will make more errors for everyone else. This is algorithmic bias.'],
          ['City bus times are used to predict airplane delays', 2, 'The data may be fine, but they’re about something else.'],
          ['A third of the temperatures are recorded as 0 by a broken sensor', 1, 'Inaccurate values give wrong results.'],
          ['Student grades are stored where anyone can open them', 0, 'Personal data must be protected.'],
        ]),
      ],
      precheck: q(
        'A hiring program was trained on a company’s past hires, nearly all of them men. It keeps rating women lower. What is this called?',
        ['Algorithmic bias', 'A syntax error', 'Overflow', 'Data abstraction'],
        [
          'Correct. It’s a repeated error that treats one group unfairly.',
          'Incorrect. The program compiles and runs.',
          'Incorrect. Overflow is about numbers too large for a type.',
          'Incorrect. Data abstraction means naming data without showing how it’s stored.',
        ]
      ),
      checkpoints: [
        q(
          'You want to know how much sleep students at your school get. Which data set fits best?',
          [
            'A random sample of students at your school',
            'A national survey of adults',
            'Replies from the students in one early-morning sports team',
            'The number of beds sold in your town',
          ],
          [
            'Correct. It’s about the right people, and it’s collected fairly.',
            'Incorrect. Adults aren’t the group you’re asking about.',
            'Incorrect. This group may sleep differently from other students.',
            'Incorrect. This doesn’t measure sleep.',
          ]
        ),
        q(
          'A program finds the average age in a data set, but unknown ages were stored as 0. What happens?',
          [
            'The average is too low, although the code has no error',
            'The program doesn’t compile',
            'The average is correct, because 0 adds nothing',
            'The average is too high',
          ],
          [
            'Correct. The zeros are counted as people. Correct code with bad data gives a bad result.',
            'Incorrect. The values are valid integers.',
            'Incorrect. A 0 adds nothing to the sum, but it still raises the count.',
            'Incorrect. Zeros pull the average down.',
          ]
        ),
      ],
      revisit: 'Check that a data set fits the question, is complete and accurate, and was collected fairly. Algorithmic bias = repeated errors that are unfair to a group. Collect and store as little personal data as possible.',
    },
    {
      id: '4.3',
      ced: '4.3.A',
      title: 'Creating and Using Arrays',
      minutes: 7,
      summary:
        'An array stores many values of one type. Its length is fixed when you create it. Indexes go from 0 to length − 1, and any other index causes an ArrayIndexOutOfBoundsException.',
      body: md`### Two ways to create one
~~~java
int[] scores = new int[4];
int[] ages = {15, 17, 16};
~~~

- ~new int[4]~ makes 4 elements with **default values**.
- An **initializer list** gives the values right away.

| Element type | Default value |
|---|---|
| ~int~ | ~0~ |
| ~double~ | ~0.0~ |
| ~boolean~ | ~false~ |
| Any object, such as ~String~ | ~null~ |

### Reading and changing elements
~~~java
scores[0] = 90;
scores[3] = scores[0] + 5;
System.out.println(scores[3]);  // 95
~~~

The first index is **0**. The last is **~scores.length - 1~**.

~length~ is an attribute, so it has **no parentheses**. (A String uses ~length()~, with parentheses.)

### Three facts the exam tests
- **The length can't change** after the array is created.
- **A bad index** such as ~scores[4]~ or ~scores[-1]~ compiles, but it stops the program with an ~ArrayIndexOutOfBoundsException~.
- **An array is an object.** After ~int[] b = a;~ both variables refer to the **same** array, so a change through ~b~ shows up in ~a~.`,
      precheck: q(
        md`An array has ~length~ 10. What is the index of its last element?`,
        ['9', '10', '11', '0'],
        [
          'Correct. Indexes start at 0, so the last one is length − 1.',
          'Incorrect. Index 10 is out of bounds.',
          'Incorrect. This is even farther out of bounds.',
          'Incorrect. This is the first element.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
int[] a = {2, 4, 6};
int[] b = a;
b[1] = 9;
System.out.println(a[1] + " " + a.length);
~~~`,
          [md`~9 3~`, md`~4 3~`, md`~9 2~`, md`~2 3~`],
          [
            'Correct. a and b refer to the same array.',
            'Incorrect. b = a copies the reference, not the elements.',
            'Incorrect. The array has 3 elements. The last index is 2.',
            'Incorrect. The element 2 is at index 0.',
          ]
        ),
        q(
          md`What happens when this code runs?

~~~java
String[] names = new String[3];
System.out.println(names[0].length());
~~~`,
          [
            'It stops with a NullPointerException',
            'It prints 0',
            'It prints 3',
            'It stops with an ArrayIndexOutOfBoundsException',
          ],
          [
            'Correct. The elements start as null, and you can’t call a method on null.',
            'Incorrect. The element is null, not an empty String.',
            'Incorrect. That is names.length, not the length of a String.',
            'Incorrect. Index 0 is valid. The problem is the value stored there.',
          ]
        ),
      ],
      revisit: 'new int[n] fills with defaults: 0, 0.0, false or null. The length is fixed. Valid indexes: 0 to length − 1. Arrays use length without parentheses. Assigning an array copies the reference.',
    },
    {
      id: '4.4',
      ced: '4.4.A',
      title: 'Traversing an Array',
      minutes: 7,
      summary:
        'An indexed loop uses positions, so it can change elements. An enhanced for loop gives you a copy of each element, so assigning to its variable does not change the array.',
      body: md`### Indexed for loop
~~~java
for (int i = 0; i < nums.length; i++)
{
  nums[i] = nums[i] * 2;
}
~~~

Use ~<~, not ~<=~. With ~<=~, the last pass goes out of bounds.

### Enhanced for loop
~~~java
for (int n : nums)
{
  System.out.println(n);
}
~~~

Read it as "for each ~int~ ~n~ in ~nums~". It goes from first to last, with no index.

### Which one?
| You need to | Indexed | Enhanced |
|---|---|---|
| Read every element | Yes | Yes |
| Replace elements | Yes | **No** |
| Know the position | Yes | No |
| Skip some, or go backward | Yes | No |

### The copy trap
~~~java
for (int n : nums)
{
  n = 0;
}
~~~

This doesn't change ~nums~. Each ~n~ is a **copy** of an element.

If the array holds **objects**, the copy is a reference to the same object. So calling a method like ~d.setAge(5)~ **does** change the object. Assigning a new object to ~d~ doesn't change the array.`,
      precheck: q(
        md`You want to add 1 to every element of an ~int~ array. Which loop works?`,
        ['Only an indexed loop', 'Only an enhanced for loop', 'Either one', 'Neither one'],
        [
          'Correct. You must assign to nums[i].',
          'Incorrect. Its variable is only a copy of each element.',
          'Incorrect. Assigning to the variable of an enhanced for loop doesn’t change the array.',
          'Incorrect. An indexed loop can assign to each position.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
int[] v = {1, 2, 3};
for (int x : v)
{
  x = x + 10;
}
System.out.println(v[0] + v[1] + v[2]);
~~~`,
          [md`~6~`, md`~36~`, md`~123~`, md`~16~`],
          [
            'Correct. Only the copies changed, so the sum is 1 + 2 + 3.',
            'Incorrect. This would need v[i] = v[i] + 10.',
            'Incorrect. These are all ints, so + adds them.',
            'Incorrect. No element of the array changed, not even one.',
          ]
        ),
        q(
          md`This is meant to print every element. What goes wrong?

~~~java
for (int i = 0; i <= arr.length; i++)
{
  System.out.println(arr[i]);
}
~~~`,
          [
            'It prints them all, then stops with an ArrayIndexOutOfBoundsException',
            'It skips the first element',
            'It skips the last element',
            'It doesn’t compile',
          ],
          [
            'Correct. The last pass uses arr[arr.length], which doesn’t exist.',
            'Incorrect. i starts at 0, the first index.',
            'Incorrect. It goes too far, not too short.',
            'Incorrect. The compiler doesn’t check index values.',
          ]
        ),
      ],
      revisit: 'Indexed loop: i from 0 while i < length. It can change elements. Enhanced for: a copy of each element, first to last. Assigning to the copy changes nothing, but calling a method on an object does.',
    },
    {
      id: '4.5',
      ced: '4.5.A',
      title: 'Array Algorithms',
      minutes: 10,
      summary:
        'Learn a small set of patterns: sum, maximum, count, any or all, consecutive pairs, duplicates, shifting and reversing. Most array questions combine two of them.',
      body: md`### Maximum
~~~java
int max = nums[0];
for (int n : nums)
{
  if (n > max)
  {
    max = n;
  }
}
~~~

Start with **the first element**, not 0. If every value is negative, starting at 0 gives a wrong answer.

### Sum, average and count
~~~java
int sum = 0;
int count = 0;
for (int n : nums)
{
  sum += n;
  if (n > 50)
  {
    count++;
  }
}
double avg = (double) sum / nums.length;
~~~

Without the cast, the average loses its decimal part.

### Any or all
~~~java
public static boolean allPositive(int[] nums)
{
  for (int n : nums)
  {
    if (n <= 0)
    {
      return false;
    }
  }
  return true;
}
~~~

To check **all**, return ~false~ at the first failure. To check **any**, return ~true~ at the first success. The other answer comes **after** the loop.

### Consecutive pairs
~~~java
for (int i = 0; i < nums.length - 1; i++)
{
  if (nums[i] == nums[i + 1])
~~~

Stop at **~length - 1~**, because the loop also uses ~i + 1~.

### Duplicates
Compare each element with every **later** one, using nested loops. The inner loop starts at ~j = i + 1~, so an element is never compared with itself.

### Shift left, with the first moving to the end
~~~java
int first = nums[0];
for (int i = 0; i < nums.length - 1; i++)
{
  nums[i] = nums[i + 1];
}
nums[nums.length - 1] = first;
~~~

Save the first value **before** it's overwritten.

### Reverse
Swap the ends and move in. Stop at the **middle**:

~~~java
for (int i = 0; i < nums.length / 2; i++)
{
  int temp = nums[i];
  nums[i] = nums[nums.length - 1 - i];
  nums[nums.length - 1 - i] = temp;
}
~~~

If the loop goes to the end, every pair is swapped twice and nothing changes.`,
      blocks: [
        sort('Which pattern fits the task?', ['Maximum or minimum', 'Count', 'Any or all', 'Consecutive pairs'], [
          ['Find the hottest day of the month', 0, 'Keep the largest value seen so far.'],
          ['Tell how many quizzes were below 70', 1, 'Add 1 each time the condition is true.'],
          ['Check if at least one seat is empty', 2, 'Return true as soon as you find one.'],
          ['See if the scores go up every time', 3, 'Compare each score with the next one.'],
          ['Check that no locker is damaged', 2, 'Return false as soon as you find a damaged one.'],
          ['Find the biggest jump from one day to the next', 3, 'You need two neighbors at a time, and then you keep the largest difference.'],
        ]),
      ],
      precheck: q(
        md`Why is ~int max = 0;~ a risky start for finding the maximum of an array?`,
        [
          'If every element is negative, the result is 0, which isn’t in the array',
          'max must be a double',
          'It causes an infinite loop',
          'It’s never a problem',
        ],
        [
          'Correct. Start with nums[0] instead.',
          'Incorrect. An int is fine for an int array.',
          'Incorrect. The loop still ends.',
          'Incorrect. It works only if some element is at least 0.',
        ]
      ),
      checkpoints: [
        q(
          md`What does ~nums~ contain after this code?

~~~java
int[] nums = {1, 2, 3, 4};
for (int i = 1; i < nums.length; i++)
{
  nums[i] = nums[i - 1];
}
~~~`,
          [md`~{1, 1, 1, 1}~`, md`~{1, 1, 2, 3}~`, md`~{4, 1, 2, 3}~`, md`~{2, 3, 4, 4}~`],
          [
            'Correct. Each element is overwritten before it’s copied, so the 1 spreads. To shift right, start at the end.',
            'Incorrect. This is what a right shift should give, but it needs a loop that goes from the end to the start.',
            'Incorrect. Nothing here saves the 4.',
            'Incorrect. This would be a shift to the left.',
          ]
        ),
        q(
          md`This method should return true only if every value is even. What does it really do?

~~~java
public static boolean allEven(int[] a)
{
  for (int n : a)
  {
    if (n % 2 == 0)
    {
      return true;
    }
  }
  return false;
}
~~~`,
          [
            'Returns true if at least one value is even',
            'Returns true only if every value is even',
            'Returns true only if the first value is even',
            'Returns true if no value is even',
          ],
          [
            'Correct. It returns true at the first even value. To check all, return false at the first odd one.',
            'Incorrect. It returns true before checking the rest.',
            'Incorrect. If the first value is odd, the loop goes on to the next.',
            'Incorrect. With no even values, it returns false.',
          ]
        ),
      ],
      revisit: 'Max: start with the first element. All: return false at the first failure. Any: return true at the first success. Pairs: stop at length − 1. Shift: save the value you’ll overwrite. Reverse: stop at length / 2.',
    },
    {
      id: '4.6',
      ced: '4.6.A',
      title: 'Reading Text Files',
      minutes: 7,
      summary:
        'Connect a Scanner to a File, read while hasNext() is true, then close it. The method header needs throws IOException. The split method cuts a line into an array of Strings.',
      body: md`### The pattern
~~~java
import java.io.*;
import java.util.*;

public class Reader
{
  public static void main(String[] args) throws IOException
  {
    File f = new File("scores.txt");
    Scanner in = new Scanner(f);
    int sum = 0;
    while (in.hasNext())
    {
      sum += in.nextInt();
    }
    in.close();
    System.out.println(sum);
  }
}
~~~

Four parts to remember:
1. **~File~**, then **~Scanner~**. ~File~ and ~IOException~ are in ~java.io~. ~Scanner~ is in ~java.util~.
2. **~throws IOException~** in the method header. If the file can't be opened, the program stops.
3. **~while (in.hasNext())~** checks that there's more to read.
4. **~close()~** when you're done.

### Scanner methods
| Method | Returns |
|---|---|
| ~next()~ | The next word |
| ~nextLine()~ | The rest of the line |
| ~nextInt()~ | The next ~int~ |
| ~nextDouble()~ | The next ~double~ |
| ~nextBoolean()~ | The next ~boolean~ |

If the next item isn't the right type, ~nextInt()~ stops with an ~InputMismatchException~.

### split
~~~java
String line = "Mia,17,3.9";
String[] parts = line.split(",");
~~~

Now ~parts~ is ~{"Mia", "17", "3.9"}~. All of them are **Strings**. To do math, convert them with ~Integer.parseInt~ or ~Double.parseDouble~, which are in the next section.`,
      precheck: q(
        md`Why does the loop use ~while (in.hasNext())~?`,
        [
          'To stop when nothing is left to read',
          'To open the file',
          'To skip blank lines',
          'To close the file',
        ],
        [
          'Correct. It returns false at the end of the file.',
          'Incorrect. The File and Scanner constructors do that.',
          'Incorrect. It only tells you whether there’s another item.',
          'Incorrect. That is close().',
        ]
      ),
      checkpoints: [
        q(
          md`A line of a file is ~"red blue green"~. What is ~line.split(" ").length~?`,
          ['3', '2', '14', '12'],
          [
            'Correct. The array has one element for each word.',
            'Incorrect. There are 2 spaces, but they separate 3 words.',
            'Incorrect. This is the length of the whole String.',
            'Incorrect. This is the number of letters.',
          ]
        ),
        q(
          md`A method opens a file with ~new Scanner(new File("data.txt"))~ but doesn't compile. Its imports are correct. What is the most likely cause?`,
          [
            'The header is missing throws IOException',
            'The file is empty',
            'The Scanner was never closed',
            'The file name must not have a dot',
          ],
          [
            'Correct. Java makes you say what happens if the file can’t be opened.',
            'Incorrect. The compiler doesn’t look at the file.',
            'Incorrect. You should close it, but the code compiles without that.',
            'Incorrect. A dot is normal in a file name.',
          ]
        ),
      ],
      revisit: 'File → Scanner → while (hasNext()) → close(). The header needs throws IOException. split(",") returns a String array, so convert numbers with parseInt or parseDouble.',
    },
    {
      id: '4.7',
      ced: '4.7.A',
      title: 'Wrapper Classes',
      minutes: 5,
      summary:
        'Integer and Double hold a primitive value inside an object. Java converts between them automatically: autoboxing puts a primitive in an object, and unboxing takes it out.',
      body: md`### Why they exist
Some classes, such as ~ArrayList~, can only store **objects**. A primitive like ~int~ isn't an object, so Java has a class to wrap each one.

| Primitive | Wrapper class |
|---|---|
| ~int~ | ~Integer~ |
| ~double~ | ~Double~ |

Both are **immutable**: once made, the value inside can't change.

### Automatic conversion
~~~java
Integer a = 5;    // autoboxing
int b = a;        // unboxing
~~~

- **Autoboxing:** primitive to object. It happens when you assign an ~int~ to an ~Integer~, or pass one to a method that expects an ~Integer~.
- **Unboxing:** object to primitive, in the opposite cases.

Think of a box: autoboxing puts the value **in**, and unboxing takes it **out**.

### Turning text into numbers
~~~java
int n = Integer.parseInt("42");
double d = Double.parseDouble("3.5");
~~~

These are static methods, so call them with the class name. You'll use them on Strings from ~split~.`,
      precheck: q(
        md`What happens in ~Double d = 2.5;~?`,
        ['Autoboxing', 'Unboxing', 'Casting to an int', 'A compile error'],
        [
          'Correct. A double value goes into a Double object.',
          'Incorrect. Unboxing goes from the object to the primitive.',
          'Incorrect. No int is involved.',
          'Incorrect. The compiler converts it automatically.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
String s = "12,30";
String[] p = s.split(",");
System.out.println(p[0] + p[1]);
System.out.println(Integer.parseInt(p[0]) + Integer.parseInt(p[1]));
~~~`,
          [md`~1230~ then ~42~`, md`~42~ then ~42~`, md`~1230~ then ~1230~`, md`~42~ then ~1230~`],
          [
            'Correct. + joins Strings, but it adds ints.',
            'Incorrect. p[0] and p[1] are Strings, so + joins them.',
            'Incorrect. After parseInt, the values are ints, so + adds them.',
            'Incorrect. This is the reverse.',
          ]
        ),
        q(
          md`In which line does **unboxing** happen?

~~~java
Integer x = 7;           // line 1
Integer y = x;           // line 2
int z = y;               // line 3
Double w = 1.5;          // line 4
~~~`,
          ['Line 3', 'Line 1', 'Line 2', 'Line 4'],
          [
            'Correct. An Integer object becomes an int.',
            'Incorrect. This is autoboxing.',
            'Incorrect. This copies a reference. Both sides are Integer.',
            'Incorrect. This is autoboxing with a double.',
          ]
        ),
      ],
      revisit: 'Integer and Double are immutable objects that hold an int or a double. Autoboxing: primitive into object. Unboxing: object to primitive. Integer.parseInt and Double.parseDouble turn Strings into numbers.',
    },
    {
      id: '4.8',
      ced: '4.8.A',
      title: 'ArrayList Methods',
      minutes: 8,
      summary:
        'An ArrayList can grow and shrink. Know what size, add, get, set and remove do, which ones shift other elements, and what each one returns.',
      body: md`### Creating one
~~~java
import java.util.ArrayList;

ArrayList<String> names = new ArrayList<String>();
ArrayList<Integer> ages = new ArrayList<Integer>();
~~~

The type in ~< >~ must be a **class**, so use ~Integer~, not ~int~. It lets the compiler catch a wrong type early.

### The methods
| Call | What it does | Returns |
|---|---|---|
| ~size()~ | Counts the elements | ~int~ |
| ~add(x)~ | Puts ~x~ at the end | ~true~ |
| ~add(i, x)~ | Inserts ~x~ at ~i~. Later elements move right | Nothing |
| ~get(i)~ | Reads an element | The element |
| ~set(i, x)~ | Replaces an element | The **old** element |
| ~remove(i)~ | Deletes an element. Later ones move left | The **removed** element |

~add~ and ~remove~ change the size and the indexes. ~set~ changes neither.

### Trace one
~~~java
ArrayList<String> a = new ArrayList<String>();
a.add("A");           // [A]
a.add("B");           // [A, B]
a.add(1, "C");        // [A, C, B]
a.set(0, "D");        // [D, C, B]
a.remove(1);          // [D, B]
~~~

On the exam, write the whole list again after **every** line, as in these comments.

### Array or ArrayList?
| | Array | ArrayList |
|---|---|---|
| Length | ~a.length~ | ~a.size()~ |
| Read | ~a[i]~ | ~a.get(i)~ |
| Change | ~a[i] = x~ | ~a.set(i, x)~ |
| Can grow? | No | Yes |
| Stores ~int~? | Yes | Only as ~Integer~ |

A bad index in an ArrayList causes an ~IndexOutOfBoundsException~.`,
      precheck: q(
        md`An ArrayList has 5 elements. You call ~add(2, x)~. What happens to the element that was at index 2?`,
        ['It moves to index 3', 'It’s replaced by x', 'It moves to index 1', 'It’s moved to the end'],
        [
          'Correct. Everything from index 2 on moves right by one.',
          'Incorrect. That is what set does.',
          'Incorrect. Elements move left only after a removal.',
          'Incorrect. Every later element moves by one position only.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
ArrayList<Integer> n = new ArrayList<Integer>();
n.add(10);
n.add(20);
n.add(30);
n.remove(0);
n.add(1, 40);
System.out.println(n);
~~~`,
          [md`~[20, 40, 30]~`, md`~[40, 20, 30]~`, md`~[20, 30, 40]~`, md`~[10, 40, 30]~`],
          [
            'Correct. After the removal it’s [20, 30]. Then 40 goes in at index 1.',
            'Incorrect. Index 1 is the second position.',
            'Incorrect. add(1, 40) inserts at index 1, not at the end.',
            'Incorrect. remove(0) deletes the 10.',
          ]
        ),
        q(
          md`The list ~w~ is ~[cat, dog, owl]~. What does this print?

~~~java
String s = w.set(1, "fox");
System.out.println(s + " " + w.size());
~~~`,
          [md`~dog 3~`, md`~fox 3~`, md`~dog 4~`, md`~fox 4~`],
          [
            'Correct. set returns the element that it replaced, and the size doesn’t change.',
            'Incorrect. set returns the old element, not the new one.',
            'Incorrect. set replaces, so the size stays 3.',
            'Incorrect. It returns the old element, and the size stays 3.',
          ]
        ),
      ],
      revisit: 'size, add(x), add(i, x), get, set, remove. add(i, x) moves later elements right, and remove moves them left. set and remove return the old element. Use Integer, not int, in the angle brackets.',
    },
    {
      id: '4.9',
      ced: '4.9.A',
      title: 'Traversing an ArrayList',
      minutes: 7,
      summary:
        'Traverse with get and size. If you remove elements in a forward loop that always adds 1 to i, you skip the element after each removal. Never add or remove inside an enhanced for loop.',
      body: md`### The basic loops
~~~java
for (int i = 0; i < list.size(); i++)
{
  System.out.println(list.get(i));
}

for (String s : list)
{
  System.out.println(s);
}
~~~

### The removal trap
After ~remove(i)~, the next element **moves into index i**. If the loop then adds 1 to ~i~, that element is never checked.

This bug hides. If two matches are never side by side, the result is right by luck. Try both lists in the simulation.

### Two safe ways
**1. Go backward.** Only elements you've already checked move.

~~~java
for (int i = list.size() - 1; i >= 0; i--)
{
  if (list.get(i) < 0)
  {
    list.remove(i);
  }
}
~~~

**2. Add 1 only when you don't remove.**

~~~java
int i = 0;
while (i < list.size())
{
  if (list.get(i) < 0)
  {
    list.remove(i);
  }
  else
  {
    i++;
  }
}
~~~

### Enhanced for loops
Don't add or remove inside one. It can stop the program with a ~ConcurrentModificationException~. Reading, or calling methods on the objects, is fine.`,
      blocks: [sim('list-lab')],
      precheck: q(
        'A forward loop removes the element at index 3. Which element is at index 3 now?',
        ['The one that was at index 4', 'The one that was at index 2', 'null', 'The last one'],
        [
          'Correct. Later elements move left, so a loop that goes on to index 4 skips it.',
          'Incorrect. Earlier elements don’t move.',
          'Incorrect. An ArrayList leaves no gap.',
          'Incorrect. Each later element moves by only one position.',
        ]
      ),
      checkpoints: [
        q(
          md`The list ~n~ is ~[1, 5, 5, 2]~. What is it after this code?

~~~java
for (int i = 0; i < n.size(); i++)
{
  if (n.get(i) == 5)
  {
    n.remove(i);
  }
}
~~~`,
          [md`~[1, 5, 2]~`, md`~[1, 2]~`, md`~[1, 5, 5, 2]~`, md`~[1, 2, 5]~`],
          [
            'Correct. The second 5 moves into index 1, but i goes to 2.',
            'Incorrect. This is what the loop should do. It skips the second 5.',
            'Incorrect. The first 5 is removed.',
            'Incorrect. Removing never changes the order of the others.',
          ]
        ),
        q(
          md`What is wrong with this loop?

~~~java
for (String w : words)
{
  if (w.length() < 3)
  {
    words.remove(0);
  }
}
~~~`,
          [
            'It changes the size of the list inside an enhanced for loop',
            'An enhanced for loop can’t be used with an ArrayList',
            'length() should be size()',
            'remove needs a String',
          ],
          [
            'Correct. This can cause a ConcurrentModificationException.',
            'Incorrect. It works well for reading.',
            'Incorrect. w is a String, so length() is right.',
            'Incorrect. The version on the exam takes an index.',
          ]
        ),
      ],
      revisit: 'After a removal, the next element moves into the same index. Go backward, or add 1 only when nothing is removed. No add or remove inside an enhanced for loop.',
    },
    {
      id: '4.10',
      ced: '4.10.A',
      title: 'ArrayList Algorithms',
      minutes: 8,
      summary:
        'The array patterns still work, with get and size. ArrayLists add two more: inserting and deleting. A common free-response task is to build and return a new list of matches.',
      body: md`### Same patterns, new syntax
~~~java
double max = temps.get(0);
for (double t : temps)
{
  if (t > max)
  {
    max = t;
  }
}
~~~

### Build a new list of matches
~~~java
public static ArrayList<String> longWords(ArrayList<String> list)
{
  ArrayList<String> result = new ArrayList<String>();
  for (String s : list)
  {
    if (s.length() > 5)
    {
      result.add(s);
    }
  }
  return result;
}
~~~

The original list doesn't change. This is safer than removing the elements you don't want.

### A list of objects
On the free-response section, the list usually holds objects. Call their methods:

~~~java
int total = 0;
for (Song s : playlist)
{
  if (s.getArtist().equals(name))
  {
    total += s.getSeconds();
  }
}
~~~

Compare Strings with **~equals~**, not ~==~.

### Insert in order
To keep a sorted list sorted, find the first element that's **larger**, and insert there:

~~~java
int i = 0;
while (i < list.size() && list.get(i) < value)
{
  i++;
}
list.add(i, value);
~~~

The order of the two conditions matters. If ~i~ reaches ~size()~, the first one is false, so ~get(i)~ never runs.

### Two lists at once
If ~names~ and ~scores~ line up, one index works for both: ~names.get(i)~ has the score ~scores.get(i)~.`,
      precheck: q(
        'A method must return the words that start with "a" and leave the original list alone. What is the best plan?',
        [
          'Make a new list and add each match to it',
          'Remove every word that doesn’t match',
          'Set every other word to null',
          'Sort the list first',
        ],
        [
          'Correct. The original list doesn’t change.',
          'Incorrect. This changes the original list.',
          'Incorrect. This changes the original list too.',
          'Incorrect. Sorting changes the order and isn’t needed.',
        ]
      ),
      checkpoints: [
        q(
          md`The list ~v~ is ~[2, 4, 9]~. What is it after this code?

~~~java
int i = 0;
while (i < v.size() && v.get(i) < 5)
{
  i++;
}
v.add(i, 5);
~~~`,
          [md`~[2, 4, 5, 9]~`, md`~[2, 5, 4, 9]~`, md`~[2, 4, 9, 5]~`, md`~[2, 4, 5]~`],
          [
            'Correct. The loop stops at the 9, index 2, and 5 goes in there.',
            'Incorrect. 4 is less than 5, so the loop goes past it.',
            'Incorrect. This happens only if no element is 5 or more.',
            'Incorrect. add inserts. It doesn’t replace the 9.',
          ]
        ),
        q(
          md`What does this method return?

~~~java
public static int mystery(ArrayList<Integer> a)
{
  int c = 0;
  for (int i = 1; i < a.size(); i++)
  {
    if (a.get(i) > a.get(i - 1))
    {
      c++;
    }
  }
  return c;
}
~~~`,
          [
            'How many elements are larger than the one just before them',
            'The largest element',
            'How many elements are larger than the first one',
            'The number of pairs of equal neighbors',
          ],
          [
            'Correct. It compares each element with its neighbor and counts the increases.',
            'Incorrect. c counts. It never holds an element.',
            'Incorrect. It compares with index i − 1, not with index 0.',
            'Incorrect. The comparison is >, not ==.',
          ]
        ),
      ],
      revisit: 'Use the array patterns with get and size. To collect matches, add them to a new list. Compare Strings with equals. In a while loop, check i < size() before get(i).',
    },
    {
      id: '4.11',
      ced: '4.11.A',
      title: 'Creating and Using 2D Arrays',
      minutes: 6,
      summary:
        'A 2D array is an array of rows. Use grid[row][col], with the row first. grid.length is the number of rows, and grid[0].length is the number of columns.',
      body: md`### Creating one
~~~java
int[][] seats = new int[3][5];
int[][] grid = { {1, 2, 3}, {4, 5, 6} };
~~~

- ~new int[3][5]~ has **3 rows and 5 columns**, all 0.
- In the initializer list, each inner list is one **row**. So ~grid~ has 2 rows and 3 columns.

### Rows first
| | c = 0 | c = 1 | c = 2 |
|---|---|---|---|
| **r = 0** | 1 | 2 | 3 |
| **r = 1** | 4 | 5 | 6 |

~grid[1][2]~ is row 1, column 2, which is **6**.

### Sizes
| Code | Meaning | Here |
|---|---|---|
| ~grid.length~ | Number of rows | 2 |
| ~grid[0].length~ | Number of columns | 3 |
| ~grid[1]~ | A whole row, as a 1D array | 4, 5, 6 |

The last element is ~grid[grid.length - 1][grid[0].length - 1]~.

It works like this because a 2D array is really an **array of arrays**. ~grid.length~ counts the rows, and each row has its own length.

A row or column index that's too large causes an ~ArrayIndexOutOfBoundsException~.`,
      precheck: q(
        md`How many **columns** does ~new double[4][7]~ have?`,
        ['7', '4', '28', '11'],
        [
          'Correct. Rows come first, then columns.',
          'Incorrect. This is the number of rows.',
          'Incorrect. This is the total number of elements.',
          'Incorrect. Adding the two sizes means nothing here.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
int[][] m = { {3, 1}, {4, 1}, {5, 9} };
System.out.println(m.length + " " + m[0].length + " " + m[2][0]);
~~~`,
          [md`~3 2 5~`, md`~2 3 5~`, md`~3 2 9~`, md`~6 2 5~`],
          [
            'Correct. There are 3 rows and 2 columns, and row 2, column 0 holds 5.',
            'Incorrect. There are three inner lists, so there are 3 rows.',
            'Incorrect. 9 is at m[2][1].',
            'Incorrect. m.length counts rows, not elements.',
          ]
        ),
        q(
          md`Which code changes the element in the **bottom left** corner of ~g~ to 0?`,
          [
            md`~g[g.length - 1][0] = 0;~`,
            md`~g[0][g.length - 1] = 0;~`,
            md`~g[g.length][0] = 0;~`,
            md`~g[0][g[0].length - 1] = 0;~`,
          ],
          [
            'Correct. It’s the last row and the first column.',
            'Incorrect. This is in the top row.',
            'Incorrect. The last row is g.length − 1, so this is out of bounds.',
            'Incorrect. This is the top right corner.',
          ]
        ),
      ],
      revisit: 'grid[row][col], row first. grid.length = rows. grid[0].length = columns. grid[r] is a whole row. new int[3][5] = 3 rows, 5 columns, filled with defaults.',
    },
    {
      id: '4.12',
      ced: '4.12.A',
      title: 'Traversing a 2D Array',
      minutes: 7,
      summary:
        'Use nested loops. With rows in the outer loop you go across each row (row-major). With columns in the outer loop you go down each column (column-major).',
      body: md`### Row-major order: across each row
~~~java
for (int r = 0; r < grid.length; r++)
{
  for (int c = 0; c < grid[0].length; c++)
  {
    System.out.print(grid[r][c] + " ");
  }
  System.out.println();
}
~~~

The ~println()~ is in the outer loop, so each row prints on its own line.

### Column-major order: down each column
Swap the two loops. **Don't** swap the indexes:

~~~java
for (int c = 0; c < grid[0].length; c++)
{
  for (int r = 0; r < grid.length; r++)
  {
    System.out.print(grid[r][c] + " ");
  }
}
~~~

It's still ~grid[r][c]~. If you write ~grid[c][r]~, the program goes out of bounds unless the array is square.

### Enhanced for loops
~~~java
for (int[] row : grid)
{
  for (int x : row)
  {
    sum += x;
  }
}
~~~

The outer variable is a whole **row**, so its type is ~int[]~. The inner variable is one element. It's a copy, so assigning to it doesn't change the array.

This only works in row-major order.`,
      blocks: [sim('grid-lab', 'row')],
      precheck: q(
        md`The array is ~{ {1, 2}, {3, 4} }~. In which order does a **column-major** traversal visit the values?`,
        ['1, 3, 2, 4', '1, 2, 3, 4', '4, 3, 2, 1', '2, 4, 1, 3'],
        [
          'Correct. It goes down the first column, then down the second.',
          'Incorrect. This is row-major order.',
          'Incorrect. This is row-major order backward.',
          'Incorrect. This starts with the second column.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
int[][] a = { {1, 2, 3}, {4, 5, 6} };
for (int c = 0; c < a[0].length; c++)
{
  for (int r = 0; r < a.length; r++)
  {
    System.out.print(a[r][c]);
  }
}
~~~`,
          [md`~142536~`, md`~123456~`, md`~456123~`, md`~1425~`],
          [
            'Correct. The columns are in the outer loop, so it goes down each column.',
            'Incorrect. This is row-major. Here the outer loop goes over the columns.',
            'Incorrect. This prints the rows from bottom to top.',
            'Incorrect. There are 3 columns, so the last one prints too.',
          ]
        ),
        q(
          md`In ~for (____ row : grid)~, ~grid~ is a ~String[][]~. What goes in the blank?`,
          [md`~String[]~`, md`~String~`, md`~String[][]~`, md`~int~`],
          [
            'Correct. Each element of a 2D array is a 1D array.',
            'Incorrect. That is the type for the inner loop.',
            'Incorrect. That is the type of the whole grid.',
            'Incorrect. An enhanced for loop gives the row itself, not its index.',
          ]
        ),
      ],
      revisit: 'Row-major: rows in the outer loop. Column-major: columns in the outer loop, and still grid[r][c]. Enhanced for: int[] row outside, int x inside.',
    },
    {
      id: '4.13',
      ced: '4.13.A',
      title: '2D Array Algorithms',
      minutes: 8,
      summary:
        'The 1D patterns work on a whole grid, or on one row, one column or part of it. Fix one index and loop over the other to handle a single row or column.',
      body: md`### One row or one column
~~~java
int rowSum = 0;
for (int c = 0; c < grid[0].length; c++)
{
  rowSum += grid[2][c];
}

int colSum = 0;
for (int r = 0; r < grid.length; r++)
{
  colSum += grid[r][2];
}
~~~

Fix the index that **stays the same**. Loop over the other one.

### A result for each row
~~~java
int[] totals = new int[grid.length];
for (int r = 0; r < grid.length; r++)
{
  int sum = 0;
  for (int c = 0; c < grid[0].length; c++)
  {
    sum += grid[r][c];
  }
  totals[r] = sum;
}
~~~

~sum = 0~ is **inside** the outer loop, so each row starts again from 0. If it's outside, each total includes the rows before it.

### Neighbors
To compare each element with the one on its **right**, stop the columns one early:

~~~java
for (int r = 0; r < grid.length; r++)
{
  for (int c = 0; c < grid[0].length - 1; c++)
  {
    if (grid[r][c] == grid[r][c + 1])
~~~

For the one **below**, stop the rows one early and use ~grid[r + 1][c]~.

### Changing a row
To shift or reverse a row, use the 1D code with ~grid[r][c]~ in place of ~nums[c]~. For a column, use ~grid[r][c]~ in place of ~nums[r]~.

### Plan before you write
On the free-response question, answer these first:
1. Whole grid, one row, or one column?
2. Do you need a neighbor? Then where must each loop stop?
3. Does the total start again for each row?`,
      precheck: q(
        md`To add the values in **column 0**, which index does the loop change?`,
        ['The row index', 'The column index', 'Both', 'Neither'],
        [
          'Correct. The column stays 0 and the row goes from 0 to grid.length − 1.',
          'Incorrect. That would go across a row.',
          'Incorrect. That would visit the whole grid.',
          'Incorrect. Then you’d read only one element.',
        ]
      ),
      checkpoints: [
        q(
          md`What does this print?

~~~java
int[][] g = { {1, 2}, {3, 4}, {5, 6} };
int s = 0;
for (int r = 0; r < g.length; r++)
{
  s += g[r][1];
}
System.out.println(s);
~~~`,
          [md`~12~`, md`~9~`, md`~7~`, md`~21~`],
          [
            'Correct. Column 1 is 2, 4, 6.',
            'Incorrect. This is column 0: 1 + 3 + 5.',
            'Incorrect. This is row 1: 3 + 4.',
            'Incorrect. This is the whole grid.',
          ]
        ),
        q(
          md`This should store the largest value of each row in ~big~. All values are positive. What is the mistake?

~~~java
int[] big = new int[g.length];
int max = 0;
for (int r = 0; r < g.length; r++)
{
  for (int c = 0; c < g[0].length; c++)
  {
    if (g[r][c] > max)
    {
      max = g[r][c];
    }
  }
  big[r] = max;
}
~~~`,
          [
            'max isn’t set back for each row, so an earlier, larger value stays',
            'big should have g[0].length elements',
            'The two loops should be swapped',
            'big[r] = max should be inside the inner loop’s if statement',
          ],
          [
            'Correct. Move max = 0 inside the outer loop, or start each row with g[r][0].',
            'Incorrect. There is one result for each row, so g.length is right.',
            'Incorrect. The results are by row, so rows belong in the outer loop.',
            'Incorrect. That still keeps the maximum from earlier rows.',
          ]
        ),
      ],
      revisit: 'One row: fix r, loop over c. One column: fix c, loop over r. Reset the total or maximum inside the outer loop. For a neighbor on the right, stop at columns − 1. For one below, stop at rows − 1.',
    },
    {
      id: '4.14',
      ced: '4.14.A',
      title: 'Linear Search',
      minutes: 5,
      summary:
        'Linear search checks each element in order until it finds the target or runs out of elements. It works on any list, sorted or not.',
      body: md`### The code
~~~java
public static int find(int[] a, int target)
{
  for (int i = 0; i < a.length; i++)
  {
    if (a[i] == target)
    {
      return i;
    }
  }
  return -1;
}
~~~

- It returns the index of the **first** match.
- ~-1~ means "not found", because -1 is never a valid index.
- ~return -1~ comes **after** the loop. In an ~else~, the method would give up after one element.

For objects, use ~equals~: ~if (names.get(i).equals(target))~

### How many checks?
For a list of $n$ elements:

| Case | Checks |
|---|---|
| Best: it's first | 1 |
| Worst: it's last, or missing | $n$ |

You can also start at the end and go backward. Then you find the **last** match.

### In a 2D array
Search each row with nested loops:

~~~java
for (int[] row : grid)
{
  for (int x : row)
  {
    if (x == target)
    {
      return true;
    }
  }
}
return false;
~~~`,
      precheck: q(
        'Linear search looks for a value that isn’t in a list of 50 elements. How many elements does it check?',
        ['50', '1', '25', '49'],
        [
          'Correct. It must check them all to be sure.',
          'Incorrect. This is the best case, when the first element matches.',
          'Incorrect. It can’t stop halfway without a match.',
          'Incorrect. The last element could be the match, so it’s checked too.',
        ]
      ),
      checkpoints: [
        q(
          md`What is wrong with this search?

~~~java
for (int i = 0; i < a.length; i++)
{
  if (a[i] == target)
  {
    return i;
  }
  else
  {
    return -1;
  }
}
~~~`,
          [
            'It checks only the first element',
            'It returns the last match instead of the first',
            'It goes out of bounds',
            'It works only on sorted arrays',
          ],
          [
            'Correct. Either branch returns on the first pass. Put return -1 after the loop.',
            'Incorrect. It never gets past the first element.',
            'Incorrect. The loop condition is right.',
            'Incorrect. Linear search doesn’t need sorted data. The problem is the else.',
          ]
        ),
        q(
          md`A linear search starts at the **end** of ~{4, 7, 4, 9}~ and moves left. Which index does it return for the target 4?`,
          ['2', '0', '3', '-1'],
          [
            'Correct. Going backward, it meets the 4 at index 2 first.',
            'Incorrect. A forward search would return 0.',
            'Incorrect. The value at index 3 is 9.',
            'Incorrect. 4 is in the array.',
          ]
        ),
      ],
      revisit: 'Check each element in order. Return the index at a match, and −1 after the loop. It works on unsorted data. Worst case: n checks. In a 2D array, search each row.',
    },
    {
      id: '4.15',
      ced: '4.15.A',
      title: 'Selection and Insertion Sort',
      minutes: 9,
      summary:
        'Selection sort finds the smallest remaining value and swaps it into place. Insertion sort takes the next value and slides it into the sorted part. Know what the list looks like after each pass.',
      body: md`### Selection sort
Each pass: find the **smallest unsorted** value and **swap** it with the first unsorted value.

| After pass | List | In final place |
|---|---|---|
| Start | 5 2 8 1 | None |
| 1 | **1** 2 8 5 | 1 |
| 2 | **1 2** 8 5 | 1 2 |
| 3 | **1 2 5 8** | All |

After each pass, one more value is in its **final** place. Four values need three passes.

### Insertion sort
Each pass: take the **next** value and **shift** larger ones right until it fits in the sorted part.

| After pass | List | Sorted part |
|---|---|---|
| Start | 5 2 8 1 | 5 |
| 1 | **2 5** 8 1 | 2 5 |
| 2 | **2 5 8** 1 | 2 5 8 |
| 3 | **1 2 5 8** | All |

The left part is sorted, but **not final**. In the last pass, the 1 moves all of the others.

### Tell them apart
Look at a list partway through:
- The front holds the **smallest values of the whole list**: selection sort.
- The front is sorted, but smaller values are still to the right: insertion sort.

### Which does less work?
- **Selection sort** always makes the same number of comparisons.
- **Insertion sort** is fast when the list is **nearly sorted** and slow when it's backward.

Check this in the simulation with all three starting orders.`,
      blocks: [sim('sort-lab', 'selection')],
      precheck: q(
        'After 2 passes of selection sort from smallest to largest, what must be true?',
        [
          'The 2 smallest values are at the front, in order',
          'The first 2 values are in order, but may still move',
          'The 2 largest values are at the front',
          'The list is completely sorted',
        ],
        [
          'Correct. Each pass puts one more value in its final place.',
          'Incorrect. That describes insertion sort. In selection sort they’re final.',
          'Incorrect. This version finds the smallest values first.',
          'Incorrect. A list with n values can need n − 1 passes.',
        ]
      ),
      checkpoints: [
        q(
          'The list 6 3 9 2 is sorted with insertion sort. What is it after the second pass?',
          ['3 6 9 2', '2 3 9 6', '3 6 2 9', '2 3 6 9'],
          [
            'Correct. Pass 1 moves the 3 before the 6. In pass 2, the 9 stays where it is.',
            'Incorrect. This is selection sort after two passes.',
            'Incorrect. The 2 isn’t looked at until pass 3.',
            'Incorrect. This needs a third pass.',
          ]
        ),
        q(
          'A list started as 7 4 8 1 5. After some passes it is 1 4 8 7 5. Which sort is this?',
          [
            'Selection sort, after 1 or 2 passes',
            'Insertion sort, after 1 pass',
            'Insertion sort, after 3 passes',
            'Neither one can give this list',
          ],
          [
            'Correct. The 1 swapped with the 7. In pass 2, the 4 was already in place.',
            'Incorrect. One pass of insertion sort gives 4 7 8 1 5.',
            'Incorrect. Three passes of insertion sort give 1 4 7 8 5.',
            'Incorrect. Swapping the smallest value with the first one gives exactly this.',
          ]
        ),
      ],
      revisit: 'Selection: find the smallest unsorted value and swap. The front is final. Insertion: shift the next value into the sorted part. The front is sorted but not final. Insertion sort is fast on nearly sorted lists.',
    },
    {
      id: '4.16',
      ced: '4.16.A',
      title: 'Tracing Recursion',
      minutes: 9,
      summary:
        'A recursive method calls itself. The base case stops it. Each call has its own variables and waits for the next call to finish. You trace recursion on the exam, but you never write it.',
      body: md`### Two parts
~~~java
public static int fact(int n)
{
  if (n <= 1)
  {
    return 1;                // base case
  }
  return n * fact(n - 1);    // recursive call
}
~~~

- The **base case** returns without another call.
- The **recursive call** uses a smaller problem, so it gets closer to the base case.

With no base case, or if the calls never reach it, the program stops with a ~StackOverflowError~.

### How to trace it
Write one line for each call. Go down to the base case, then fill in the answers going up.

| Call | Going down | Coming back |
|---|---|---|
| ~fact(4)~ | ~4 * fact(3)~ | 4 × 6 = **24** |
| ~fact(3)~ | ~3 * fact(2)~ | 3 × 2 = 6 |
| ~fact(2)~ | ~2 * fact(1)~ | 2 × 1 = 2 |
| ~fact(1)~ | Base case | 1 |

Each call has its **own** ~n~. When ~fact(2)~ finishes, ~fact(3)~ still has ~n~ equal to 3.

### Before or after the call?
Code **before** the recursive call runs on the way **down**. Code **after** it runs on the way **back**, in reverse order.

In the simulation, compare "Print, then call" with "Call, then print".

### Recursion with Strings
~~~java
public static String rev(String s)
{
  if (s.length() <= 1)
  {
    return s;
  }
  return rev(s.substring(1)) + s.substring(0, 1);
}
~~~

~rev("cat")~ is ~rev("at") + "c"~, which is ~"ta" + "c"~, or ~"tac"~.

Anything you can do with recursion, you can also do with a loop.`,
      blocks: [sim('recursion-lab', 'fact')],
      precheck: q(
        'What does the base case do?',
        [
          'It ends the recursion by returning without another call',
          'It starts the first call',
          'It makes the method run faster',
          'It calls the method with a larger value',
        ],
        [
          'Correct. Without it, the calls never stop.',
          'Incorrect. The first call comes from outside the method.',
          'Incorrect. Its job is to stop, not to save time.',
          'Incorrect. It makes no call at all.',
        ]
      ),
      checkpoints: [
        q(
          md`What does ~f(5)~ return?

~~~java
public static int f(int n)
{
  if (n <= 0)
  {
    return 0;
  }
  return n + f(n - 2);
}
~~~`,
          ['9', '15', '5', '8'],
          [
            'Correct. 5 + 3 + 1 + 0 = 9.',
            'Incorrect. This adds 5 + 4 + 3 + 2 + 1. Each call subtracts 2.',
            'Incorrect. The first call also adds what f(3) returns.',
            'Incorrect. This leaves out f(1), which returns 1.',
          ]
        ),
        q(
          md`What does ~g(3)~ print?

~~~java
public static void g(int n)
{
  if (n > 0)
  {
    g(n - 1);
    System.out.print(n);
  }
}
~~~`,
          [md`~123~`, md`~321~`, md`~3~`, md`~0123~`],
          [
            'Correct. The print comes after the call, so the deepest call prints first.',
            'Incorrect. This would need the print before the call.',
            'Incorrect. Every call with n > 0 prints.',
            'Incorrect. When n is 0, the method does nothing.',
          ]
        ),
      ],
      revisit: 'Base case stops it. Each call has its own variables. Trace down to the base case, then fill in answers going up. Code after the recursive call runs in reverse order.',
    },
    {
      id: '4.17a',
      ced: '4.17.A–B',
      title: 'Binary Search',
      minutes: 8,
      summary:
        'Binary search checks the middle of a sorted list and throws away the half that can’t hold the target. It needs sorted data, and it is much faster than linear search on long lists.',
      body: md`### The idea
1. Look at the **middle** element.
2. If it's the target, stop.
3. If the target is **smaller**, keep only the left half. If it's **larger**, keep only the right half.
4. Repeat until it's found, or nothing is left.

The data **must be sorted**. If not, the half you throw away might hold the target.

### Recursive version
~~~java
public static int search(int[] a, int lo, int hi, int target)
{
  if (lo > hi)
  {
    return -1;
  }
  int mid = (lo + hi) / 2;
  if (a[mid] == target)
  {
    return mid;
  }
  if (target < a[mid])
  {
    return search(a, lo, mid - 1, target);
  }
  return search(a, mid + 1, hi, target);
}
~~~

It has **two** base cases: found, and nothing left (~lo > hi~). It can also be written with a ~while~ loop.

### Trace it
Search for **23** in ~{2, 5, 8, 12, 16, 23, 38}~:

| lo | hi | mid | a[mid] | Next |
|---|---|---|---|---|
| 0 | 6 | 3 | 12 | Too small, go right |
| 4 | 6 | 5 | 23 | Found |

~(lo + hi) / 2~ is **integer division**. For 0 and 5, the middle is 2.

### How many checks?
Each check cuts the list in half. Count how many times you can halve it:

| Elements | Linear, at most | Binary, at most |
|---|---|---|
| 7 | 7 | 3 |
| 100 | 100 | 7 |
| 1,000 | 1,000 | 10 |

Doubling the list adds only **one** more check to binary search.`,
      blocks: [sim('search-lab')],
      precheck: q(
        'What must be true before you can use binary search?',
        [
          'The data are sorted',
          'The data have no duplicates',
          'The list has an odd number of elements',
          'The data are integers',
        ],
        [
          'Correct. Otherwise it may throw away the half with the target.',
          'Incorrect. Duplicates are fine. It just finds one of them.',
          'Incorrect. Integer division picks a middle for any length.',
          'Incorrect. Strings in alphabetical order work too.',
        ]
      ),
      checkpoints: [
        q(
          md`Binary search looks for 9 in ~{1, 3, 5, 7, 9, 11, 13, 15}~, with ~mid = (lo + hi) / 2~. Which values does it check, in order?`,
          ['7, 11, 9', '7, 9', '9', '1, 3, 5, 7, 9'],
          [
            'Correct. mid is 3 (value 7), then 5 (value 11), then 4 (value 9).',
            'Incorrect. After 7, the part left is index 4 to 7, and its middle is index 5.',
            'Incorrect. The first middle is index 3.',
            'Incorrect. This is linear search.',
          ]
        ),
        q(
          'A sorted list grows from 1,000 to 2,000 elements. How does the largest number of checks change for binary search?',
          ['It grows by 1', 'It doubles', 'It grows by 1,000', 'It stays the same'],
          [
            'Correct. One extra check cuts 2,000 back to about 1,000.',
            'Incorrect. This is true for linear search.',
            'Incorrect. This is linear search’s worst case.',
            'Incorrect. A longer list needs one more halving.',
          ]
        ),
      ],
      revisit: 'Sorted data only. Check the middle and keep the half that can hold the target. mid = (lo + hi) / 2 uses integer division. At most 10 checks for 1,000 elements. Doubling the list adds one check.',
    },
    {
      id: '4.17b',
      ced: '4.17.C',
      title: 'Merge Sort',
      minutes: 7,
      summary:
        'Merge sort cuts the list in half again and again until each piece has one element. Then it merges the pieces back together in sorted order.',
      body: md`### The idea
1. **Split** the list in half.
2. Sort each half with merge sort. (This is the recursion.)
3. **Merge** the two sorted halves.

The base case is a piece with **one element**. It's already sorted.

### The whole picture
| Stage | Pieces |
|---|---|
| Start | 5 2 8 1 |
| Split | 5 2, then 8 1 |
| Split | 5, 2, 8, 1 |
| Merge | **2 5**, then **1 8** |
| Merge | **1 2 5 8** |

### How merging works
Compare the **first** element of each half and take the smaller one. Repeat. When one half is empty, copy the rest of the other.

Merging 2 5 with 1 8: take 1, then 2, then 5, then 8.

### The order of the calls
The two recursive calls run **one after the other**. So the left half is completely sorted before the right half is touched. Step through the simulation to see it.

### Compared with the other sorts
| Sort | Type | Partway through |
|---|---|---|
| Selection | Loops | Smallest values in front |
| Insertion | Loops | Sorted part in front |
| Merge | Recursive | Sorted pairs, then sorted fours |

For a long list, merge sort is usually much faster than the other two. It needs extra space to merge into.`,
      blocks: [sim('sort-lab', 'merge')],
      precheck: q(
        'When does merge sort stop splitting?',
        [
          'When each piece has one element',
          'When each piece is sorted',
          'After it splits once',
          'When the smallest element is in front',
        ],
        [
          'Correct. One element is always sorted, so this is the base case.',
          'Incorrect. It doesn’t check whether a piece is already sorted.',
          'Incorrect. It keeps splitting each half.',
          'Incorrect. That describes a pass of selection sort.',
        ]
      ),
      checkpoints: [
        q(
          'Merge sort is used on 6 3 7 2. What are the two sorted halves just before the last merge?',
          ['3 6 and 2 7', '6 3 and 7 2', '2 3 and 6 7', '3 6 and 7 2'],
          [
            'Correct. Each half is sorted by itself: 6 3 becomes 3 6, and 7 2 becomes 2 7.',
            'Incorrect. These are the halves before they’re sorted.',
            'Incorrect. Values don’t move between halves until the last merge.',
            'Incorrect. The right half must be sorted too.',
          ]
        ),
        q(
          'You merge 1 4 9 with 2 3 8. Which value is the fourth to be taken?',
          ['4', '3', '8', '9'],
          [
            'Correct. The order is 1, 2, 3, 4.',
            'Incorrect. This is the third.',
            'Incorrect. This is the fifth.',
            'Incorrect. This is the last.',
          ]
        ),
      ],
      revisit: 'Split until each piece has one element, then merge sorted pieces by always taking the smaller front value. The left half is finished before the right half starts. Merge sort is recursive.',
    },
  ],
};

export default pack;
