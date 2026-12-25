/**
 * AP Computer Science A Unit 3: Class Creation — study pack.
 *
 * Written against the AP Computer Science A CED effective Fall 2025 (topics
 * 3.1–3.9 in seven sections). Follows its conventions: classes and
 * constructors are always public, instance variables are private unless the
 * specification says otherwise, and there is no inheritance. Every code
 * sample was traced by hand. The intelligent-textbook chapters mapped to this
 * unit teach Python, so nothing was adapted from them.
 *
 * Simulation: memory-lab steps through Java and shows the variables and the
 * objects. It is used three times: parameters (3.6), static (3.7) and this
 * (3.8–3.9).
 *
 * Import-free so scripts/prerender.mjs can load it. Bodies use the md tag:
 * ~ stands for a backtick, so ~x~ is inline code and ~~~java opens a block.
 */

const md = (s, ...v) => String.raw(s, ...v).replace(/~/g, '`');
const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const memory = (preset) => ({ type: 'sim', sim: 'memory-lab', props: { preset } });

const pack = {
  slug: 'ap-computer-science-a/unit-3',
  subject: 'AP Computer Science A',
  unit: 'Unit 3: Class Creation',
  examWeight: '10–18% of the exam',
  intro:
    'In Unit 1 you used classes that someone else wrote. Now you write your own: instance variables, constructors and methods. ' +
    'You will also learn what really happens when you pass an object to a method, and when to use static and this. One free-response question asks you to write a whole class.',
  sections: [
    {
      id: '3.1–3.2',
      ced: '3.1.A, 3.2.A',
      title: 'Program Design and Its Impact',
      minutes: 7,
      summary:
        'Plan a class before you write it: its attributes (data) and its behaviors (methods). Abstraction hides details, so you can use something without knowing how it works. Programs can help or harm people, and code you didn’t write may need permission.',
      body: md`### Two kinds of abstraction
**Abstraction** means focusing on the main idea and hiding the details.

| Kind | What it does | In Java |
|---|---|---|
| **Data abstraction** | Names data without showing how it is stored | Variables and classes |
| **Procedural abstraction** | Names a process so you can use it without knowing how it works | Methods |

Because of procedural abstraction, you can rewrite the inside of a method to make it faster. Nobody who calls it has to change anything, as long as its signature and what it does stay the same.

### Attributes and behaviors
Before you write a class, list:
- **Attributes:** what an object *has*. These become instance variables.
- **Behaviors:** what an object *does*. These become methods.

A library book has a title and a due date. It can be checked out, returned and renewed.

An **instance variable** has its own value in every object. A **class variable** is shared by all objects of the class.

### Good methods
- **Method decomposition:** break a big behavior into smaller methods.
- **Reuse:** if the same code appears twice, move it into one method.
- **Parameters** let one method work with many values.

### Impact
- **System reliability** means that a program does its job under stated conditions without failing. Test with many different inputs.
- A program can have harmful effects that nobody intended.
- **Open-source** code is free to use. For other code, you need permission, and often have to pay.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Design a class for a music playlist',
            buckets: ['Attribute', 'Behavior', 'Neither'],
            items: [
              { label: 'The name of the playlist', bucket: 0, why: 'It is data that each playlist has.' },
              { label: 'Add a song', bucket: 1, why: 'It is an action, so it becomes a method.' },
              { label: 'The total length in seconds', bucket: 0, why: 'It is a value that describes the playlist.' },
              { label: 'Shuffle the order', bucket: 1, why: 'It is something that the playlist does.' },
              { label: 'The brand of the listener’s headphones', bucket: 2, why: 'It has nothing to do with a playlist. Leaving it out is abstraction.' },
              { label: 'Find the longest song', bucket: 1, why: 'It works something out and returns an answer.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A teammate rewrites the inside of a method to make it faster. The signature and the results stay the same. What must you change in your code that calls it?',
        choices: ['Nothing', 'Every call to the method', 'The method’s parameters', 'The names of your variables'],
        answer: 0,
        explanations: [
          'Correct. Procedural abstraction hides how the method works.',
          'Incorrect. The signature is the same, so the calls still work.',
          'Incorrect. The signature didn’t change.',
          'Incorrect. Your variables aren’t affected.',
        ],
      },
      checkpoints: [
        {
          question: 'You find useful code online with no open-source license. What should you do before you add it to your app?',
          choices: [
            'Get permission from the owner, and pay if the owner asks',
            'Use it freely, because it is posted publicly',
            'Rename the variables so that it is yours',
            'Use it if your app is free',
          ],
          answer: 0,
          explanations: [
            'Correct. Code that isn’t open source needs permission.',
            'Incorrect. Being visible doesn’t make it free to use.',
            'Incorrect. It is still someone else’s work.',
            'Incorrect. The price of your app doesn’t change who owns the code.',
          ],
        },
        {
          question: 'Three methods in a class each contain the same 6 lines that format a date. What is the best improvement?',
          choices: [
            'Move the 6 lines into one method with a parameter, and call it from all three',
            'Copy the lines into a fourth method as a backup',
            'Combine the three methods into one long method',
            'Make the three methods static',
          ],
          answer: 0,
          explanations: [
            'Correct. The shared code is written once, so any fix is made once.',
            'Incorrect. That adds more duplicate code.',
            'Incorrect. That makes the code harder to read and reuse.',
            'Incorrect. That doesn’t remove the duplication.',
          ],
        },
      ],
      revisit: 'Attributes → instance variables. Behaviors → methods. Data abstraction names data; procedural abstraction names a process. Reliability comes from testing. Code that isn’t open source needs permission.',
    },
    {
      id: '3.3',
      ced: '3.3.A',
      title: 'Anatomy of a Class',
      minutes: 7,
      summary:
        'A class has instance variables, constructors and methods. Make classes and constructors public, and instance variables private. Private members can be used only inside the class.',
      body: md`### The parts of a class

~~~java
public class Counter
{
  // instance variable
  private int count;

  // constructor
  public Counter(int start)
  {
    count = start;
  }

  // methods
  public void add()
  {
    count++;
  }

  public int getCount()
  {
    return count;
  }
}
~~~

### public and private
| Keyword | Who can use it |
|---|---|
| ~public~ | Code inside **or** outside the class |
| ~private~ | Only code **inside** the class |

In this course:
- Classes and constructors are **always** ~public~.
- Instance variables are ~private~, unless the question says otherwise.
- Methods are usually ~public~. A helper method that only this class needs can be ~private~.

### Encapsulation
**Encapsulation** means keeping the data inside the class. Other code has to go through your methods.

~~~java
Counter c = new Counter(5);
c.add();
c.count = -20;    // doesn't compile
int n = c.getCount();
~~~

The third line fails to compile because ~count~ is private. This protects the object. The only way to change ~count~ is ~add~, so it can never go down.

Each object has **its own copy** of every instance variable. Two ~Counter~ objects count separately.`,
      precheck: {
        question: 'Where can a private instance variable be used?',
        choices: [
          'Anywhere inside its own class',
          'Only inside the constructor',
          'Anywhere in the program',
          'Only inside the main method',
        ],
        answer: 0,
        explanations: [
          'Correct. Every constructor and method of the class can use it.',
          'Incorrect. The methods can use it too.',
          'Incorrect. That describes public.',
          'Incorrect. The main method is often in a different class, so it can’t use it.',
        ],
      },
      checkpoints: [
        {
          question: md`A ~Lamp~ class has ~private boolean on~. Which line in **another** class causes a compile-time error?`,
          choices: [md`~lamp.on = true;~`, md`~Lamp lamp = new Lamp();~`, md`~lamp.flip();~, where flip is public`, md`~boolean b = lamp.isOn();~, where isOn is public`],
          answer: 0,
          explanations: [
            'Correct. on is private, so other classes can’t use it directly.',
            'Incorrect. Constructors are public.',
            'Incorrect. A public method can be called from outside.',
            'Incorrect. A public method can return the value of a private variable.',
          ],
        },
        {
          question: 'Why are instance variables usually private?',
          choices: [
            'So that other classes can change them only through the class’s methods',
            'So that the program runs faster',
            'So that all objects share the same value',
            'So that they can’t change after the constructor runs',
          ],
          answer: 0,
          explanations: [
            'Correct. The class controls how its own data changes.',
            'Incorrect. It has no real effect on speed.',
            'Incorrect. That describes static.',
            'Incorrect. That describes final. Methods can still change private variables.',
          ],
        },
      ],
      revisit: 'Instance variables private; classes and constructors public. private = this class only. Encapsulation: other code goes through your methods. Each object has its own instance variables.',
    },
    {
      id: '3.4',
      ced: '3.4.A',
      title: 'Constructors',
      minutes: 8,
      summary:
        'A constructor sets the starting value of every instance variable. It has the same name as the class and no return type. If you write no constructor, Java gives you one that uses default values: 0, 0.0, false or null.',
      body: md`### What a constructor does
~new Counter(5)~ does three things:
1. Sets aside memory for the object.
2. Runs the constructor to set its starting **state**.
3. Returns a **reference** to the object.

A constructor has the **same name as the class** and **no return type**, not even ~void~.

### Default values
Before the constructor runs, each instance variable has a default value:

| Type | Default |
|---|---|
| ~int~ | ~0~ |
| ~double~ | ~0.0~ |
| ~boolean~ | ~false~ |
| Any reference type, such as ~String~ | ~null~ |

If you write **no** constructor, Java supplies a **default constructor** with no parameters. It leaves the default values in place. As soon as you write any constructor, Java stops supplying that one.

### The mistake to avoid

~~~java
public class Player
{
  private int score;

  public Player(int s)
  {
    int score = s;   // wrong
  }
}
~~~

The word ~int~ creates a **new local variable**. It disappears when the constructor ends, and the object's ~score~ is still 0. Write ~score = s;~.

### Copy mutable objects
If a constructor receives an object that can change, store a **copy** of it. Otherwise, code outside the class can change your object's data later.

~~~java
public Trip(Date d)
{
  start = new Date(d.getMonth(),
                   d.getDay());
}
~~~

You don't need this for a ~String~, because a ~String~ can't change.`,
      precheck: {
        question: 'Which is a correct header for a constructor of a class named Book?',
        choices: [md`~public Book(String t)~`, md`~public void Book(String t)~`, md`~public newBook(String t)~`, md`~public String Book()~`],
        answer: 0,
        explanations: [
          'Correct. It has the same name as the class and no return type.',
          'Incorrect. A constructor has no return type, not even void.',
          'Incorrect. The name must match the class name exactly.',
          'Incorrect. A return type makes it a method.',
        ],
      },
      checkpoints: [
        {
          question: md`What does this print?

~~~java
public class Box
{
  private int size;
  private String label;

  public Box(int s)
  {
    size = s;
  }

  public String info()
  {
    return size + " " + label;
  }
}

// in another class
Box b = new Box(3);
System.out.println(b.info());
~~~`,
          choices: [md`~3 null~`, md`~3~ and a space`, md`~0 null~`, 'Nothing. A NullPointerException is thrown'],
          answer: 0,
          explanations: [
            'Correct. label was never set, so it is null, and joining null to a String adds the word null.',
            'Incorrect. The default for a String is null, not an empty String.',
            'Incorrect. The constructor sets size to 3.',
            'Incorrect. Joining null to a String is allowed. Calling a method on null would throw the exception.',
          ],
        },
        {
          question: md`A class ~Song~ has only one constructor, ~public Song(String title)~. What happens with ~new Song()~?`,
          choices: [
            'It doesn’t compile, because there is no constructor without parameters',
            'It creates a Song whose title is null',
            'It creates a Song whose title is an empty String',
            'It compiles, but throws an exception when it runs',
          ],
          answer: 0,
          explanations: [
            'Correct. Java supplies a default constructor only when you write none.',
            'Incorrect. That would happen if the class had no constructor at all.',
            'Incorrect. The default for a String is null, and this doesn’t compile anyway.',
            'Incorrect. The compiler finds the problem first.',
          ],
        },
      ],
      revisit: 'Constructor: same name as the class, no return type, sets every instance variable. Defaults: 0, 0.0, false, null. Don’t redeclare the variable inside. Copy mutable objects.',
    },
    {
      id: '3.5',
      ced: '3.5.A',
      title: 'Writing Methods',
      minutes: 9,
      summary:
        'A void method does something and returns nothing. A non-void method returns one value that matches its return type. Accessors return data, and mutators change it. Primitive arguments are copied.',
      body: md`### Two kinds of method

~~~java
public void deposit(double amt)
{
  balance += amt;
}

public double getBalance()
{
  return balance;
}
~~~

- A **void** method returns nothing. Call it as its own statement: ~acct.deposit(20);~
- A **non-void** method returns one value. Use that value: ~double b = acct.getBalance();~

An **accessor** returns the value of an instance variable. A **mutator** changes one.

### return
~return~ ends the method **immediately**, even inside a loop. Code after it doesn't run.

Every path through a non-void method must return a value. This one doesn't compile, because nothing is returned when ~score~ is below 60:

~~~java
public boolean passed(int score)
{
  if (score >= 60)
  {
    return true;
  }
}
~~~

Return, don't print. If the question says "returns," then ~System.out.println~ is wrong.

### Primitive parameters are copies
A parameter gets a **copy** of a primitive argument. Changing the parameter doesn't change the original variable.

` + steps({
        title: 'Write a class from a description, as in the free-response section: a StepTracker.',
        steps: [
          { title: 'Read the description', body: 'It is built with a daily goal. `addDay(int steps)` records a day. `goalDays()` returns how many days met the goal. `average()` returns the mean steps a day, or 0.0 if there are no days.' },
          { title: 'Choose the instance variables', body: 'Ask what the object must remember between calls: the goal, the total steps, the number of days and the number of goal days.\n\n```java\nprivate int goal;\nprivate int total;\nprivate int days;\nprivate int met;\n```' },
          { title: 'Write the constructor', body: '```java\npublic StepTracker(int g)\n{\n  goal = g;\n  total = 0;\n  days = 0;\n  met = 0;\n}\n```' },
          { title: 'Write the mutator', body: '```java\npublic void addDay(int steps)\n{\n  total += steps;\n  days++;\n  if (steps >= goal)\n  {\n    met++;\n  }\n}\n```' },
          { title: 'Write the methods that return', body: '```java\npublic int goalDays()\n{\n  return met;\n}\n\npublic double average()\n{\n  if (days == 0)\n  {\n    return 0.0;\n  }\n  return (double) total / days;\n}\n```' },
        ],
        answer: 'Check two traps: dividing by zero when there are no days, and int division. The cast to double fixes the second one.',
      }),
      precheck: {
        question: 'Which method header belongs to a method that gives back a whole number?',
        choices: [md`~public int getAge()~`, md`~public void getAge()~`, md`~public getAge()~`, md`~public String getAge()~`],
        answer: 0,
        explanations: [
          'Correct. The return type is int.',
          'Incorrect. A void method returns nothing.',
          'Incorrect. A method must have a return type or void.',
          'Incorrect. This returns a String.',
        ],
      },
      checkpoints: [
        {
          question: md`What does ~mystery(3)~ return?

~~~java
public int mystery(int n)
{
  for (int i = 1; i <= 10; i++)
  {
    if (i * n > 10)
    {
      return i;
    }
  }
  return -1;
}
~~~`,
          choices: ['4', '12', '-1', '10'],
          answer: 0,
          explanations: [
            'Correct. 3 × 4 = 12 is the first product above 10, so the method returns i, which is 4, and stops.',
            'Incorrect. 12 is the product. The method returns i.',
            'Incorrect. That is returned only if no product is above 10.',
            'Incorrect. The return statement ends the loop early.',
          ],
        },
        {
          question: md`What does this print?

~~~java
public static void triple(int n)
{
  n = n * 3;
}

// in main
int x = 4;
triple(x);
System.out.println(x);
~~~`,
          choices: ['4', '12', '0', 'It doesn’t compile'],
          answer: 0,
          explanations: [
            'Correct. n is a copy of x. Changing the copy doesn’t change x.',
            'Incorrect. Only n becomes 12, and n is gone when the method ends.',
            'Incorrect. x keeps its value.',
            'Incorrect. A void method can change its own parameter.',
          ],
        },
      ],
      revisit: 'void: does something. Non-void: every path returns a value of the right type. return ends the method. Accessors return, mutators change. Primitive parameters are copies.',
    },
    {
      id: '3.6',
      ced: '3.6.A',
      title: 'Passing and Returning Objects',
      minutes: 9,
      summary:
        'When you pass an object, the parameter gets a copy of the reference, so both refer to the same object. A method can change that object. It can’t change which object your variable refers to.',
      body: md`### The reference is copied, not the object
~~~java
public static void change(int n, Account acct)
{
  n = 99;
  acct.deposit(50);
}
~~~

| Argument | What the parameter gets | Can the method change your data? |
|---|---|---|
| Primitive | A copy of the value | No |
| Object | A copy of the **reference** | Yes, it can change the **object** |

There is still only one ~Account~. Two variables refer to it.

Assigning a **new** object to the parameter is different. ~acct = new Account(0);~ changes only the parameter. Step through both versions in the simulation.

Don't change an object that was passed to you unless the question tells you to.

### Returning an object
Returning an object also returns a **reference**, not a new copy. The caller can then change the same object.

### Private data of another object
A method can use the **private** variables of a parameter only when the parameter is the **same class**:

~~~java
public class Account
{
  private double balance;

  public boolean hasMore(Account other)
  {
    return balance > other.balance;
  }
}
~~~

~other.balance~ is allowed, because this code is inside ~Account~. Any other class would have to call ~other.getBalance()~.`,
      blocks: [memory('pass')],
      precheck: {
        question: 'You pass a Dog object to a method. How many Dog objects are there while the method runs?',
        choices: ['One', 'Two', 'None', 'One for each parameter'],
        answer: 0,
        explanations: [
          'Correct. Only the reference is copied.',
          'Incorrect. Passing an object doesn’t copy the object.',
          'Incorrect. The object still exists.',
          'Incorrect. Several parameters can refer to one object.',
        ],
      },
      checkpoints: [
        {
          question: md`~Lamp~ has a method ~setLevel~ that changes its brightness. What does this print?

~~~java
public static void dim(Lamp p)
{
  p.setLevel(10);
  p = new Lamp(80);
  p.setLevel(20);
}

// in main
Lamp a = new Lamp(100);
dim(a);
System.out.println(a.getLevel());
~~~`,
          choices: ['10', '20', '100', '80'],
          answer: 0,
          explanations: [
            'Correct. The first call changes a’s object. After that, p refers to a different Lamp.',
            'Incorrect. That change was made to the new Lamp, not to a’s.',
            'Incorrect. The first setLevel changes the object that a refers to.',
            'Incorrect. The new Lamp is never assigned to a.',
          ],
        },
        {
          question: md`Which code can use ~other.price~ directly, if ~price~ is a private variable of class ~Item~?`,
          choices: [
            md`A method in class ~Item~ with the parameter ~Item other~`,
            md`A method in class ~Store~ with the parameter ~Item other~`,
            md`The main method of class ~Shop~`,
            'No code can, because price is private',
          ],
          answer: 0,
          explanations: [
            'Correct. Private means private to the class, not to one object.',
            'Incorrect. Store is a different class, so it needs a public method.',
            'Incorrect. Shop is a different class.',
            'Incorrect. Code inside Item can use the private data of any Item.',
          ],
        },
      ],
      revisit: 'Passing an object copies the reference: same object. Changing the object is seen outside. Reassigning the parameter isn’t. Private data of a parameter is allowed only for the same class.',
    },
    {
      id: '3.7',
      ced: '3.7.A–B',
      title: 'Class Variables and Methods',
      minutes: 8,
      summary:
        'static means that something belongs to the class, not to an object. All objects share one copy of a static variable. A static method can’t use instance variables unless it is given an object.',
      body: md`### Class variables
Add ~static~ and there is only **one copy**, which all objects share.

~~~java
public class Ticket
{
  private static int sold = 0;
  private int number;

  public Ticket()
  {
    sold++;
    number = sold;
  }

  public static int getSold()
  {
    return sold;
  }
}
~~~

Each ticket has its own ~number~. They all share ~sold~. In the simulation, remove ~static~ and see what goes wrong.

### Class methods
Call a class method with the **class name**: ~Ticket.getSold()~. You have done this before with ~Math.sqrt(9)~. You don't need an object.

| | Can use instance variables? | Can use class variables? |
|---|---|---|
| Instance method | Yes | Yes |
| Class method | **No** | Yes |

A static method isn't called on an object. So if it used ~number~, Java couldn't know **whose** number to use. It can only do this if an object is passed as a parameter.

### final
A ~final~ variable can't change after it gets its value. Constants are often both, and are named in capitals:

~~~java
public static final int MAX_SEATS = 200;
~~~

From another class, use ~Ticket.MAX_SEATS~.`,
      blocks: [memory('shared')],
      precheck: {
        question: md`A class has ~private static int total~. You make 5 objects. How many copies of ~total~ are there?`,
        choices: ['1', '5', '0', '6'],
        answer: 0,
        explanations: [
          'Correct. A static variable belongs to the class.',
          'Incorrect. That is true for an instance variable.',
          'Incorrect. The class has one copy.',
          'Incorrect. Objects don’t have their own copies of it.',
        ],
      },
      checkpoints: [
        {
          question: md`What does this print?

~~~java
public class Robot
{
  private static int made = 0;
  private int power = 0;

  public Robot()
  {
    made++;
    power++;
  }

  public String info()
  {
    return made + " " + power;
  }
}

// in main
Robot r = new Robot();
Robot s = new Robot();
Robot t = new Robot();
System.out.println(r.info());
~~~`,
          choices: [md`~3 1~`, md`~1 1~`, md`~3 3~`, md`~1 3~`],
          answer: 0,
          explanations: [
            'Correct. All three share made, which is now 3. Each has its own power, which is 1.',
            'Incorrect. made is shared, so the later robots change it for r too.',
            'Incorrect. power is an instance variable, so each robot raises only its own.',
            'Incorrect. made is the shared one, and power is separate.',
          ],
        },
        {
          question: md`Why doesn't this compile?

~~~java
public class Cat
{
  private String name;

  public static String greet()
  {
    return "Hi, " + name;
  }
}
~~~`,
          choices: [
            'A static method can’t use an instance variable without an object',
            'A static method can’t return a String',
            'name was never given a value',
            'A static method can’t be public',
          ],
          answer: 0,
          explanations: [
            'Correct. There may be many cats, or none, so name has no meaning here.',
            'Incorrect. Static methods can return any type.',
            'Incorrect. An instance variable would have the default value null.',
            'Incorrect. Many static methods are public, such as Math.abs.',
          ],
        },
      ],
      revisit: 'static = one copy, for the class. Call with the class name. Static methods can’t use instance variables or this without an object. final = can’t change.',
    },
    {
      id: '3.8–3.9',
      ced: '3.8.A, 3.9.A',
      title: 'Scope and the this Keyword',
      minutes: 8,
      summary:
        'A local variable exists only inside its block. If it has the same name as an instance variable, the name means the local one. Use this to mean the current object.',
      body: md`### Where a variable can be used
A variable's **scope** is the part of the code where it can be used.

| Variable | Where it can be used |
|---|---|
| Instance variable | The whole class |
| Parameter | Its own method or constructor |
| Local variable | From where it is declared to the end of its block ~{ }~ |

~~~java
for (int i = 0; i < 3; i++)
{
  int sq = i * i;
}
System.out.println(sq); // error
~~~

~sq~ is gone after the loop. If you need it later, declare it **before** the loop.

Local variables can't be ~public~ or ~private~.

### When two names match
If a parameter has the same name as an instance variable, the name means the **parameter**. ~this~ gets you the object's variable:

~~~java
public Dog(String name, int age)
{
  this.name = name;
  this.age = age;
}
~~~

Without ~this~, the line ~age = age;~ sets the parameter to itself, and the object doesn't change. It still compiles. Try it in the simulation.

### Other uses of this
~this~ is a reference to the **current object**: the one whose method was called. You can pass it to a method:

~~~java
public void joinClub(Club c)
{
  c.addMember(this);
}
~~~

A **static** method has no ~this~, because it isn't called on an object.`,
      blocks: [memory('self')],
      precheck: {
        question: md`In ~d.bark()~, what does ~this~ refer to inside the ~bark~ method?`,
        choices: ['The object that d refers to', 'The Dog class', 'The method bark', 'A new Dog'],
        answer: 0,
        explanations: [
          'Correct. It is the object whose method was called.',
          'Incorrect. It refers to one object, not the class.',
          'Incorrect. It is a reference to an object.',
          'Incorrect. Only new makes an object.',
        ],
      },
      checkpoints: [
        {
          question: md`What does this print?

~~~java
public class Tank
{
  private int level = 5;

  public void fill(int level)
  {
    level = level + 10;
  }

  public int getLevel()
  {
    return level;
  }
}

// in main
Tank t = new Tank();
t.fill(20);
System.out.println(t.getLevel());
~~~`,
          choices: ['5', '30', '15', '20'],
          answer: 0,
          explanations: [
            'Correct. In fill, level means the parameter, so the object’s level never changes.',
            'Incorrect. The parameter becomes 30, and then it is gone.',
            'Incorrect. That would need this.level = this.level + 10.',
            'Incorrect. The parameter is never stored in the object.',
          ],
        },
        {
          question: md`Which change makes this compile?

~~~java
public int sumTo(int n)
{
  for (int i = 1; i <= n; i++)
  {
    int sum = 0;
    sum += i;
  }
  return sum;
}
~~~`,
          choices: [
            md`Move ~int sum = 0;~ to before the loop`,
            md`Change the last line to ~return this.sum;~`,
            md`Make ~sum~ private inside the loop`,
            md`Change the return type to ~void~`,
          ],
          answer: 0,
          explanations: [
            'Correct. Then sum exists after the loop. It also stops being reset to 0 each time.',
            'Incorrect. sum isn’t an instance variable.',
            'Incorrect. A local variable can’t be private.',
            'Incorrect. A void method can’t return a value, and sum would still be out of scope.',
          ],
        },
      ],
      revisit: 'Local variables live in their block. A parameter hides an instance variable with the same name; use this.x for the object’s. this = the current object. No this in static methods.',
    },
  ],
};

export default pack;
