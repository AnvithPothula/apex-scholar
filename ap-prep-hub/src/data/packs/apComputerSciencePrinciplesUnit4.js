/**
 * AP Computer Science Principles Big Idea 4: Computer Systems and Networks — study pack.
 *
 * Written against the AP Computer Science Principles CED effective Fall 2023
 * (topics 4.1–4.3, CSN-1 and CSN-2; 11–15% of the exam). The CED only names
 * IP, TCP, UDP and HTTP as protocols; what each one does is given in one line,
 * as background, and no question depends on it.
 *
 * Two new simulations: network-lab (break links and devices; send packets) and
 * parallel-lab (share tasks between two processors; speedup and its limit).
 *
 * The textbook map marks Dan McCreary's Networking and Communication book as
 * strong here. Its chapters and MicroSims are at college level (headers,
 * subnets, handshakes) and none lets you break a link, so nothing was adapted
 * and it isn't credited.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-computer-science-principles/unit-4',
  subject: 'AP Computer Science Principles',
  unit: 'Big Idea 4: Computer Systems and Networks',
  examWeight: '11–15% of the exam',
  intro:
    'How devices send data to each other, why the Internet keeps working when parts of it fail, and how several processors can finish a job sooner. ' +
    'It is the shortest big idea, and most of its questions are of three kinds: count the failures, pick the right definition, or work out a parallel time.',
  sections: [
    {
      id: '4.1a',
      ced: 'CSN-1.A',
      title: 'Computing Devices and Networks',
      minutes: 7,
      summary:
        'A computing device can run a program. A network is a group of connected devices that can send or receive data. A path runs from sender to receiver, and routing finds it. Bandwidth is the most data that can be sent in a fixed time, in bits per second.',
      body: String.raw`### Four words that sound alike
| Term | Meaning |
|---|---|
| **Computing device** | A physical object that can run a program: a laptop, phone, server, router or smart sensor |
| **Computing system** | Devices **and programs** working together for a common purpose |
| **Computer network** | Connected devices that can **send or receive data** |

A computer network is one type of computing system.

### Paths and routing
A **path** is a sequence of directly connected devices. It starts at the sender and ends at the receiver.

**Routing** is the process of finding a path. There is often more than one.

### Bandwidth
**Bandwidth** is the **maximum** amount of data that can be sent in a fixed amount of time. It is usually measured in **bits per second**.

It is like the number of lanes on a road. More lanes let more cars through each minute. They don't raise the speed limit.

` + steps({
        title: 'A connection has a bandwidth of 50 megabits per second. What is the least time to send a 25-megabyte video?',
        steps: [
          { title: 'Check the units', body: 'The file is in mega**bytes**, but bandwidth is in mega**bits**.' },
          { title: 'Convert', body: 'One byte is 8 bits, so 25 megabytes is $25 \\times 8 = 200$ megabits.' },
          { title: 'Divide', body: '$200 \\div 50 = 4$ seconds.' },
        ],
        answer: 'At least 4 seconds. It may take longer, because bandwidth is a maximum.',
      }),
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Is it a computing device?',
            buckets: ['Computing device', 'Not one'],
            items: [
              { label: 'A router', bucket: 0, why: 'It runs a program that forwards data.' },
              { label: 'A network cable', bucket: 1, why: 'It carries signals, but it can’t run a program.' },
              { label: 'A smart thermostat', bucket: 0, why: 'It runs a program that reads the temperature and controls the heat.' },
              { label: 'A paper map', bucket: 1, why: 'It holds information, but it can’t run anything.' },
              { label: 'A web server', bucket: 0, why: 'It is a computer that runs programs for others.' },
              { label: 'A web page', bucket: 1, why: 'It is data and code. The device is the computer that shows it.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What does the bandwidth of a network tell you?',
        choices: [
          'The maximum amount of data that can be sent in a fixed time',
          'The number of devices on the network',
          'The distance between the sender and the receiver',
          'The number of paths between two devices',
        ],
        answer: 0,
        explanations: [
          'Correct. It is usually given in bits per second.',
          'Incorrect. That is the size of the network.',
          'Incorrect. Bandwidth isn’t a distance.',
          'Incorrect. Having several paths is redundancy.',
        ],
      },
      checkpoints: [
        {
          question: 'A connection has a bandwidth of 80 megabits per second. What is the least time to send a 40-megabyte file?',
          choices: ['4 seconds', '0.5 seconds', '2 seconds', '16 seconds'],
          answer: 0,
          explanations: [
            'Correct. 40 megabytes is 320 megabits, and 320 ÷ 80 = 4.',
            'Incorrect. That divides megabytes by megabits. Convert first.',
            'Incorrect. That flips the division and forgets the units.',
            'Incorrect. Multiply by 8 once, then divide by 80.',
          ],
        },
        {
          question: 'Which statement about routing is true?',
          choices: [
            'It finds a path of directly connected devices from sender to receiver',
            'It measures how much data a network can carry',
            'It turns a file into bits',
            'It connects the sender straight to the receiver with one cable',
          ],
          answer: 0,
          explanations: [
            'Correct. The path usually goes through several devices.',
            'Incorrect. That is bandwidth.',
            'Incorrect. Data is already stored as bits. Routing decides where it goes.',
            'Incorrect. Most senders and receivers aren’t directly connected.',
          ],
        },
      ],
      revisit: 'Device: runs a program. System: devices and programs with a purpose. Network: connected devices that exchange data. Routing finds a path. Bandwidth: the most bits per second. 1 byte = 8 bits.',
    },
    {
      id: '4.1b',
      ced: 'CSN-1.B–D',
      title: 'The Internet, Packets, and the Web',
      minutes: 9,
      summary:
        'The Internet is a network of networks that uses open protocols. Data travels in packets, which may arrive in order, out of order, or not at all. The World Wide Web is a system of linked pages that uses the Internet.',
      body: String.raw`### A network of networks
The **Internet** is a computer network made of connected networks. They all use the same **open** protocols.

A **protocol** is an agreed set of rules for how a system behaves. **Open** means that nobody owns it, so anyone can build a device that connects.

- **Scalable:** a system is scalable if it can grow to meet new demands. The Internet was designed to be scalable.
- **Dynamic routing:** the route usually isn't chosen in advance. It can change while your data is being sent.

To use the Internet, your device must connect to a device that is already connected.

### Packets
Data is sent as a stream of chunks. Each chunk is put in a **packet**, which holds:
1. A piece of the **data**
2. **Metadata**: where the packet came from, where it is going, and how to put the pieces back together

Packets can take different routes. They may arrive **in order, out of order, or not at all**.

### Protocols to know by name
| Protocol | Job |
|---|---|
| **IP** | Addresses packets and gets them across networks |
| **TCP** | Puts packets in order and resends lost ones |
| **UDP** | Sends packets quickly, without checking |
| **HTTP** | Used by the World Wide Web to request and send pages |

### The Internet is not the Web
- The **Internet** is the network: devices, connections and protocols.
- The **World Wide Web** is a system of linked **pages, programs and files**. It **uses** the Internet.

Email, video calls and online games can use the Internet without the Web.`,
      blocks: [{ type: 'sim', sim: 'network-lab', props: { preset: 'packets' } }],
      precheck: {
        question: 'Which statement compares the Internet and the World Wide Web correctly?',
        choices: [
          'The Web is a system of linked pages that uses the Internet',
          'They are two names for the same thing',
          'The Internet is a part of the Web',
          'The Web is the set of cables that the Internet runs on',
        ],
        answer: 0,
        explanations: [
          'Correct. The Internet also carries other things, such as email.',
          'Incorrect. The Internet is the network. The Web is one thing that runs on it.',
          'Incorrect. It is the other way around.',
          'Incorrect. The cables belong to the Internet.',
        ],
      },
      checkpoints: [
        {
          question: 'A photo is sent over the Internet in 100 packets. Which outcome is possible?',
          choices: [
            'Packet 60 arrives before packet 12',
            'Every packet must take the same route',
            'The photo can’t be rebuilt unless the packets arrive in order',
            'Each packet holds a full copy of the photo',
          ],
          answer: 0,
          explanations: [
            'Correct. Packets can take different routes, so they can arrive out of order.',
            'Incorrect. Routing is dynamic, so the routes can differ.',
            'Incorrect. The metadata says how to put the packets back in order.',
            'Incorrect. Each packet holds only a chunk of the data.',
          ],
        },
        {
          question: 'Why does it matter that the Internet’s protocols are open?',
          choices: [
            'Anyone can make devices that connect and communicate with the rest',
            'Nobody can read the data that is sent',
            'It makes every connection equally fast',
            'It means that no device can ever fail',
          ],
          answer: 0,
          explanations: [
            'Correct. Everyone can use the same published rules, so it is easy to add devices.',
            'Incorrect. Open describes the rules, not whether the data is private.',
            'Incorrect. Speed depends on bandwidth and other factors.',
            'Incorrect. Devices do fail. Redundancy is what deals with that.',
          ],
        },
      ],
      revisit: 'Internet: networks connected by open protocols; scalable; dynamic routing. Packet: data + metadata; in order, out of order or lost. Web: linked pages, uses HTTP, runs on the Internet.',
    },
    {
      id: '4.2',
      ced: 'CSN-1.E',
      title: 'Fault Tolerance',
      minutes: 8,
      summary:
        'A fault-tolerant system keeps working when parts of it fail. Redundancy makes this possible: extra components, such as more than one path between two devices. It costs more, but it makes the network more reliable.',
      body: String.raw`### Two words to keep apart
- **Redundancy:** including **extra** components, so that others can take over if one fails.
- **Fault tolerance:** the system **keeps working** when something fails.

Redundancy is the method. Fault tolerance is the result.

### In a network
A network is redundant when there is **more than one path** between two devices. If a device or connection fails, later data is sent another way, if one exists.

This matters because parts of complex systems fail at unexpected times, often in groups.

| Benefit | Cost |
|---|---|
| The network keeps working after a failure | Extra devices and connections |
| It can grow to more devices and people | More to build and look after |

### How to answer "how many must fail?"
Exam questions often show a network and ask for the **minimum** number of connections that must fail before two devices can't communicate.

1. Count the connections at the sender. Breaking all of those always works.
2. Do the same for the receiver.
3. Look for a narrow point in between, where fewer connections join the two sides.
4. The smallest number is your answer.

If the answer is 1, the network has a **single point of failure**.

Try it in the simulation. Break the star network with one tap, then try the same with the others.`,
      blocks: [{ type: 'sim', sim: 'network-lab', props: { preset: 'failures' } }],
      precheck: {
        question: 'What makes a network fault-tolerant?',
        choices: [
          'It can keep working when a part of it fails',
          'Its parts never fail',
          'It has a very high bandwidth',
          'It uses as few connections as possible',
        ],
        answer: 0,
        explanations: [
          'Correct. Other paths take over.',
          'Incorrect. Failures are expected. The system is built to handle them.',
          'Incorrect. Bandwidth is about the amount of data, not failures.',
          'Incorrect. Fewer connections usually means fewer spare paths.',
        ],
      },
      checkpoints: [
        {
          question: 'Devices W, X, Y and Z have these connections: W–X, W–Y, X–Y, X–Z, Y–Z. What is the minimum number of connections that must fail before W can’t communicate with Z?',
          choices: ['2', '1', '3', '5'],
          answer: 0,
          explanations: [
            'Correct. Breaking W–X and W–Y cuts W off. No single break is enough.',
            'Incorrect. After any one break, another path is left.',
            'Incorrect. W has only two connections, so two failures are enough.',
            'Incorrect. That is all of them. The question asks for the fewest.',
          ],
        },
        {
          question: 'A school connects every classroom to one central router. Which change would make the network more fault-tolerant?',
          choices: [
            'Add a second router that is also connected to every classroom',
            'Replace the router with a faster one',
            'Remove the connections that are used least',
            'Use shorter cables',
          ],
          answer: 0,
          explanations: [
            'Correct. If one router fails, data can go through the other.',
            'Incorrect. There is still a single point of failure.',
            'Incorrect. That removes paths.',
            'Incorrect. That adds no other path.',
          ],
        },
      ],
      revisit: 'Redundancy = extra parts. Fault tolerance = still works after a failure. More than one path. Costs more. For "minimum failures," find the narrowest point.',
    },
    {
      id: '4.3a',
      ced: 'CSN-2.A',
      title: 'Sequential, Parallel, and Distributed Computing',
      minutes: 9,
      summary:
        'Sequential computing does one step at a time. Parallel computing does some steps at the same time. Distributed computing uses several devices. A parallel solution takes as long as its sequential tasks plus its longest parallel task.',
      body: String.raw`### Three models
| Model | What happens | Time |
|---|---|---|
| **Sequential** | One operation at a time, in order | The **sum** of all steps |
| **Parallel** | Split into smaller parts, and some run **at the same time** | Sequential tasks **+ the longest** parallel task |
| **Distributed** | **Several devices** run one program | Depends on how the work is split |

### Speedup

$$\text{speedup} = \frac{\text{sequential time}}{\text{parallel time}}$$

A speedup of 2 means the job takes half as long. Speedup has no unit.

` + steps({
        title: 'A program loads data (10 s), runs three filters at once (40, 25 and 30 s), then saves (5 s). Find the speedup.',
        steps: [
          { title: 'Sequential time', body: 'Add everything: $10 + 40 + 25 + 30 + 5 = 110$ s.' },
          { title: 'Parallel time', body: 'The filters run together, so only the **longest** counts: $10 + 40 + 5 = 55$ s.' },
          { title: 'Divide', body: '$110 \\div 55 = 2$' },
        ],
        answer: 'The speedup is 2. Three processors didn’t make it three times as fast, because loading and saving can’t be split and the filters aren’t equal.',
      }) + String.raw`

### When there are fewer processors than tasks
Give each processor a share, and make the shares **as equal as you can**. The total is set by the **busiest** processor. Try it in the simulation.`,
      blocks: [{ type: 'sim', sim: 'parallel-lab', props: { preset: 'tasks' } }],
      precheck: {
        question: 'Three tasks take 6, 9 and 4 seconds. They run at the same time on three processors. How long until all are done?',
        choices: ['9 seconds', '19 seconds', '4 seconds', '6.3 seconds'],
        answer: 0,
        explanations: [
          'Correct. You wait for the longest task.',
          'Incorrect. That is the time if they run one after another.',
          'Incorrect. The other two are still running then.',
          'Incorrect. That is the average. The longest one decides.',
        ],
      },
      checkpoints: [
        {
          question: 'Four independent tasks take 50, 40, 30 and 20 seconds. Two identical processors are available. What is the least time to finish all four?',
          choices: ['70 seconds', '140 seconds', '90 seconds', '50 seconds'],
          answer: 0,
          explanations: [
            'Correct. One runs 50 + 20 and the other runs 40 + 30. Both take 70.',
            'Incorrect. That is the time on one processor.',
            'Incorrect. That puts the two longest tasks together.',
            'Incorrect. That would need a processor for each task.',
          ],
        },
        {
          question: 'A job takes 120 seconds sequentially. In parallel it takes 40 seconds. What is the speedup?',
          choices: ['3', '80', '0.33', '160'],
          answer: 0,
          explanations: [
            'Correct. 120 ÷ 40 = 3.',
            'Incorrect. That is the number of seconds saved.',
            'Incorrect. That is upside down. Put the sequential time on top.',
            'Incorrect. Speedup is a quotient, not a sum.',
          ],
        },
      ],
      revisit: 'Sequential: sum. Parallel: sequential parts + longest parallel part. Distributed: several devices. Speedup = sequential time ÷ parallel time. Balance the load.',
    },
    {
      id: '4.3b',
      ced: 'CSN-2.B',
      title: 'Benefits and Limits of Parallel Computing',
      minutes: 7,
      summary:
        'Parallel solutions scale better than sequential ones, and distributed computing can solve problems too big for one computer. But the part that must run in order sets a limit, so adding more processors eventually helps very little.',
      body: String.raw`### Benefits
- **Scaling:** as a problem grows, a parallel solution copes better than a sequential one.
- **Bigger problems:** distributed computing can solve problems that one computer can't, because they need too much **time** or too much **storage**.
- **Speed:** much larger problems can be solved sooner.

Weather models, animated films and web search all work this way.

### The limit
A parallel solution still has a **sequential portion**: the steps that must happen in order. More processors don't shorten that part.

Suppose a program has 20 s that can't be split and 120 s that can:

| Processors | Time | Speedup |
|---|---|---|
| 1 | 20 + 120 = 140 s | 1 |
| 4 | 20 + 30 = 50 s | 2.8 |
| 12 | 20 + 10 = 30 s | 4.7 |
| 120 | 20 + 1 = 21 s | 6.7 |

Going from 12 to 120 processors saves only 9 seconds. Even with endless processors, the time never drops below 20 s, so the speedup stays below $140 \div 20 = 7$.

In the simulation, make the sequential part larger and watch the curve flatten sooner.`,
      blocks: [{ type: 'sim', sim: 'parallel-lab', props: { preset: 'scale' } }],
      precheck: {
        question: 'A program is split across more and more processors. Why does it eventually stop getting much faster?',
        choices: [
          'Some of its steps must still run in order',
          'The processors forget their tasks',
          'Each new processor is slower than the last',
          'Parallel programs can use only two processors',
        ],
        answer: 0,
        explanations: [
          'Correct. The sequential portion takes the same time however many processors there are.',
          'Incorrect. Nothing is forgotten.',
          'Incorrect. The processors can be identical, and the limit is still there.',
          'Incorrect. There is no such rule.',
        ],
      },
      checkpoints: [
        {
          question: 'A program has a 30-second part that can’t be split and a 90-second part that splits evenly. How long does it take with 3 processors?',
          choices: ['60 seconds', '40 seconds', '120 seconds', '30 seconds'],
          answer: 0,
          explanations: [
            'Correct. 30 + 90 ÷ 3 = 60.',
            'Incorrect. That divides the whole 120 seconds by 3. Only the 90 can be split.',
            'Incorrect. That is the time with one processor.',
            'Incorrect. That leaves out either the sequential part or the parallel part.',
          ],
        },
        {
          question: 'Scientists must analyze more radio signals than any one of their computers can store. Thousands of volunteers each let a home computer process a small piece. What is this an example of?',
          choices: [
            'Distributed computing, which can solve problems too large for one computer',
            'Sequential computing, because each piece is small',
            'Fault tolerance, because volunteers may stop',
            'Bandwidth, because the signals are data',
          ],
          answer: 0,
          explanations: [
            'Correct. Many devices work on one problem that needs too much storage or time for one.',
            'Incorrect. The pieces are processed at the same time on many devices.',
            'Incorrect. That is about continuing after failures. It isn’t what makes this possible.',
            'Incorrect. Bandwidth is how much data can be sent in a fixed time.',
          ],
        },
      ],
      revisit: 'Parallel scales better. Distributed handles problems too big for one computer (time or storage). The sequential portion limits the speedup, so extra processors help less and less.',
    },
  ],
};

export default pack;
