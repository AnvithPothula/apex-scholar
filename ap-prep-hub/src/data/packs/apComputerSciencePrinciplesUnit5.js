/**
 * AP Computer Science Principles Big Idea 5: Impact of Computing — study pack.
 *
 * Written against the AP Computer Science Principles CED effective Fall 2023
 * (topics 5.1–5.6, IOC-1 and IOC-2; 21–26% of the exam). The maths behind
 * encryption is excluded by the CED, so the pack never asks for it.
 *
 * New simulations: bias-lab (who is in the training data), clue-lab (combining
 * pieces of data to identify one person) and key-lab (symmetric and public
 * keys). password-space is shared with AP Cybersecurity. key-lab follows the
 * steps of Dan McCreary's encryption flow MicroSim, which is credited.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });

const pack = {
  slug: 'ap-computer-science-principles/unit-5',
  subject: 'AP Computer Science Principles',
  unit: 'Big Idea 5: Impact of Computing',
  examWeight: '21–26% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Cybersecurity: Foundations, Practice, and Professional Responsibility',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/cybersecurity/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The encryption simulation follows the steps of its Symmetric Encryption and Decryption Flow MicroSim, rebuilt so you choose the keys, with public key encryption added.',
    },
  ],
  intro:
    'This is the second-largest big idea on the exam, and it has almost no code. Questions describe an app or a situation and ask about its effects, its risks or the right term. ' +
    'The exam also has a passage about a computing innovation, with questions about its data and its effects.',
  sections: [
    {
      id: '5.1',
      ced: 'IOC-1.A, IOC-1.B',
      title: 'Beneficial and Harmful Effects',
      minutes: 7,
      summary:
        'One effect of a computing innovation can be good for some people and bad for others. Many effects are not planned, and a programmer can’t predict them all.',
      body: String.raw`### One effect, two views
A **computing innovation** includes a program as an important part of how it works. It can be a physical thing (a self-driving car), software (a photo app), or an idea (online shopping).

The **same** effect can be both beneficial and harmful:

| Effect | Beneficial for | Harmful for |
|---|---|---|
| Stores need fewer cashiers | Owners, who pay less | Cashiers, who lose jobs |
| A map app sends cars down side streets | Drivers, who save time | People who live there |

Even the **same person** can see both sides.

### Purpose and effect are different
- **Purpose:** what it was made to do. "This app helps people find a ride."
- **Effect:** what happens because people use it. "Fewer people take the bus."

Exam questions often mix them up on purpose.

### Unplanned effects
People use innovations in ways their creators didn't expect.

| Innovation | Planned use | Also happened |
|---|---|---|
| The World Wide Web | Sharing information between scientists | Shopping, news and social life online |
| Targeted ads | Help businesses reach buyers | Can be misused against people or groups |
| Machine learning and data mining | Discoveries in medicine, business and science | Used to discriminate against groups |

Unplanned effects can be **good** too. Advances in computing have led to advances in medicine, engineering, communication and the arts.

### What can a programmer do?
- **Try** to think about how a program could be used or misused.
- Accept that nobody can predict **every** use.
- Remember that fast sharing and many users can spread effects beyond the programmer's control.

An answer that says a programmer can or must predict **all** uses is wrong.`,
      blocks: [
        sort('Is it a purpose or an effect?', ['Purpose', 'Effect'], [
          ['A translation app is made to turn speech into another language', 0, 'This is what it was made to do.'],
          ['Travelers visit more countries where they don’t know the language', 1, 'This happens because people use the app.'],
          ['A video site lets users upload and share videos', 0, 'This is the job it was built for.'],
          ['Teachers start giving video lessons as homework', 1, 'This is a new way to do a task, because the innovation exists.'],
          ['Some people sleep less because the next video starts by itself', 1, 'This is a harmful effect, and probably not a planned one.'],
        ]),
      ],
      precheck: q(
        'Which statement about the effects of a computing innovation is true?',
        [
          'One effect can help some people and harm others',
          'An effect is either good for everyone or bad for everyone',
          'Every effect was planned by the creator',
          'A good purpose guarantees good effects',
        ],
        [
          'Correct. Different people can see the same effect differently.',
          'Incorrect. People are affected in different ways.',
          'Incorrect. Many effects are unplanned.',
          'Incorrect. An app with a good purpose can still cause harm.',
        ]
      ),
      checkpoints: [
        q(
          'A fitness app shares a map of where its users run. The map shows the location of a secret military base. Which best describes this?',
          [
            'An unintended harmful effect of an innovation',
            'The intended purpose of the app',
            'A beneficial effect for the base',
            'A syntax error in the app',
          ],
          [
            'Correct. The app was made to show running routes, not to reveal bases.',
            'Incorrect. The app was made for fitness.',
            'Incorrect. Revealing a secret location puts people at risk.',
            'Incorrect. The program works as it was written.',
          ]
        ),
        q(
          'Which is the most reasonable thing to expect of a programmer who releases a new app?',
          [
            'To think about possible harmful uses, although some can’t be predicted',
            'To know every way the app will be used',
            'To ignore any use that was not intended',
            'To release it only if it can have no harmful effect',
          ],
          [
            'Correct. Responsible programmers consider unintended uses, but can’t foresee them all.',
            'Incorrect. This isn’t possible.',
            'Incorrect. Unintended uses can cause serious harm.',
            'Incorrect. Almost any innovation can have some harmful effect.',
          ]
        ),
      ],
      revisit: 'Purpose = what it was made to do. Effect = what happens because people use it. One effect can be both good and bad. Many effects are unplanned. Programmers should consider misuse, but can’t predict everything.',
    },
    {
      id: '5.2',
      ced: 'IOC-1.C',
      title: 'The Digital Divide',
      minutes: 5,
      summary:
        'The digital divide is the difference in access to computing devices and the Internet. It depends on income, location and demographic traits such as age, and it raises questions of fairness.',
      body: String.raw`### What it is
The **digital divide** is unequal access to **computing devices and the Internet**. It exists between countries, between neighborhoods and between people.

| Cause | Example |
|---|---|
| **Socioeconomic** | A family can't pay for home Internet |
| **Geographic** | A rural area has no fast connection |
| **Demographic** | Fewer older adults use the Internet |

### Why it matters
When services move online, people without access lose more than entertainment. They may lose access to jobs, schoolwork, health care and news.

The exam uses three words for this: **equity** (fairness), **access** and **influence** (whose voice is heard).

### Who can change it
Individuals, organizations and governments can make the divide **smaller or larger**.

| Smaller | Larger |
|---|---|
| Free Internet at a library | Taking away the paper version of a form |
| A city builds a network for a rural area | Raising the price of a basic connection |
| A site works on old, slow phones | A site needs the newest phone |

### A common trap
The digital divide is about **access**, not about how much people like technology. Someone who has a fast connection but chooses not to use it isn't an example.`,
      blocks: [
        sort('Does it make the digital divide smaller or larger?', ['Smaller', 'Larger'], [
          ['A school lends every student a laptop and a hotspot', 0, 'Students without a device or connection get both.'],
          ['A bank closes its branches and offers only an app', 1, 'People without a smartphone lose the service.'],
          ['A site adds captions, large text and more languages', 0, 'More groups of people can use it.'],
          ['A company builds fast Internet only in wealthy areas', 1, 'The people with the least access are left out.'],
          ['A government pays part of the Internet bill for low-income homes', 0, 'It removes a cost barrier.'],
        ]),
      ],
      precheck: q(
        'Which is the best example of the digital divide?',
        [
          'Rural students can’t do online homework because their area has no fast Internet',
          'One student prefers paper books to e-books',
          'Two phones use different operating systems',
          'A website is down for an hour',
        ],
        [
          'Correct. Access differs because of location.',
          'Incorrect. This is a preference, not a lack of access.',
          'Incorrect. Both people have access.',
          'Incorrect. Everyone is affected in the same way, for a short time.',
        ]
      ),
      checkpoints: [
        q(
          'A city moves all job applications to a website. Which action would best reduce the effect of the digital divide?',
          [
            'Put free computers with Internet access in public libraries',
            'Add videos to the website',
            'Require an email address to apply',
            'Advertise the website on social media',
          ],
          [
            'Correct. It gives access to people who have none at home.',
            'Incorrect. Videos need a faster connection, so this could make it worse.',
            'Incorrect. This adds a barrier.',
            'Incorrect. People without access won’t see the ad.',
          ]
        ),
        q(
          'Which statement about the digital divide is true?',
          [
            'It can affect individuals as well as whole groups',
            'It exists only between countries',
            'It’s caused only by income',
            'Governments have no effect on it',
          ],
          [
            'Correct. It affects single people, groups and countries.',
            'Incorrect. It also exists within a country, or even a city.',
            'Incorrect. Location and demographics matter too.',
            'Incorrect. Laws, funding and public networks can make it smaller or larger.',
          ]
        ),
      ],
      revisit: 'Digital divide = unequal access to devices and the Internet. Causes: income, location, demographics. Individuals, organizations and governments can make it smaller or larger. It’s about access, not preference.',
    },
    {
      id: '5.3',
      ced: 'IOC-1.D',
      title: 'Computing Bias',
      minutes: 6,
      summary:
        'Programs can repeat human bias. It can come from the algorithm or from the data. A program trained mostly on one group often works worse for the others.',
      body: String.raw`### Where bias comes from
A computer has no opinions. But people write its algorithms and choose its data, so a program can **reflect human bias**.

| Source | Example |
|---|---|
| **The algorithm** | A loan program lowers the score for certain ZIP codes |
| **The data** | A skin disease app is trained mostly on photos of light skin |

Bias can enter at **any** stage: planning, collecting data, writing code and testing.

### Why more data doesn't fix it
If a data set leaves out a group, collecting **more of the same** repeats the problem. You need data from the groups that are missing.

Try this in the simulation:
1. Leave the recordings at 10% higher voices. Look at the phone's score on its own recordings.
2. Now compare the two groups. Who does it fail?
3. Move the slider until it works about equally well for both.

The overall score looks good while one group is badly served. So test **each group separately**.

### Reducing bias
- Use data that represents **everyone** who will use the program.
- Test the results for each group.
- Build teams with different backgrounds.
- Ask the people who are affected.

Removing a trait such as race from the data often isn't enough. Other data, such as a ZIP code, can stand in for it.`,
      blocks: [sim('bias-lab')],
      precheck: q(
        'Why can a program be biased, even though a computer has no opinions?',
        [
          'People choose its data and write its algorithm',
          'Computers develop feelings over time',
          'Programs always make random choices',
          'Bias happens only when the code has a syntax error',
        ],
        [
          'Correct. Existing human bias can enter through both.',
          'Incorrect. A program only follows its algorithm and data.',
          'Incorrect. Most programs aren’t random, and randomness isn’t the cause.',
          'Incorrect. A biased program can run with no errors.',
        ]
      ),
      checkpoints: [
        q(
          'A company trains a hiring program on its past hires, who were mostly from one college. The program ranks people from that college highest. What would best reduce the bias?',
          [
            'Train and test it with data on successful workers from many backgrounds',
            'Add more past hires from the same company',
            'Run the program on a faster computer',
            'Hide the program’s results from applicants',
          ],
          [
            'Correct. The data must represent the people it will judge.',
            'Incorrect. More of the same data repeats the bias.',
            'Incorrect. Speed doesn’t change what it learned.',
            'Incorrect. The bias would still be there, only harder to notice.',
          ]
        ),
        q(
          'A face-unlock feature works for 96% of all testers. For testers with dark skin, it works for 70%. What is the best conclusion?',
          [
            'The overall score hides a bias, so each group must be tested',
            'The feature is fair, because 96% is high',
            'The testers with dark skin used it wrong',
            'The feature needs no change if most users are happy',
          ],
          [
            'Correct. Most testers were from groups that it handles well.',
            'Incorrect. A high average can hide a group that is badly served.',
            'Incorrect. Nothing here supports this, and the design should work for everyone.',
            'Incorrect. Programmers should act to reduce bias.',
          ]
        ),
      ],
      revisit: 'Bias comes from the algorithm or the data, at any stage. More of the same data doesn’t fix it. Use data that represents everyone, and test each group separately, because a good average can hide a bias.',
    },
    {
      id: '5.4',
      ced: 'IOC-1.E',
      title: 'Crowdsourcing and Citizen Science',
      minutes: 5,
      summary:
        'Crowdsourcing gets input from a large number of people through the Internet. Citizen science is a kind of it: people who may not be scientists collect or study data for real research.',
      body: String.raw`### Two terms
| Term | Meaning | Example |
|---|---|---|
| **Crowdsourcing** | Getting input or information from many people online | Drivers report traffic on a map |
| **Citizen science** | Research done partly by the public, on their own devices | People log the birds they see |

Citizen science is a **type** of crowdsourcing with a scientific goal.

### What it's good for
- **Scale.** Thousands of people cover more places and more hours than one team.
- **Human skills.** People can recognize things in photos that programs still miss.
- **Funding.** On a crowdfunding site, many small payments support a business or a cause.
- **Public data.** When data are open to everyone, more people can find problems and solve them.

### What can go wrong
- People make mistakes, or send false data on purpose.
- The people who join may not represent everyone. The **digital divide** affects who can take part.
- The project may collect personal data, such as locations.

To check quality, a project can ask **several people** to do the same task and compare the answers.`,
      blocks: [
        sort('Which term fits best?', ['Citizen science', 'Other crowdsourcing', 'Neither'], [
          ['Volunteers count stars at home for an astronomy study', 0, 'The public collects data for real research.'],
          ['A site’s users write and edit an online encyclopedia', 1, 'Many people give input, but it isn’t scientific research.'],
          ['One scientist studies data from her own telescope', 2, 'No crowd is involved.'],
          ['Thousands of people pay a little to fund a new game', 1, 'This is crowdfunding, a form of crowdsourcing.'],
          ['Beach visitors photograph plastic waste for ocean researchers', 0, 'Many people who aren’t scientists send useful data.'],
        ]),
      ],
      precheck: q(
        'What makes a project citizen science?',
        [
          'Members of the public help with scientific research, often with their own devices',
          'It’s paid for by the government',
          'Only trained scientists take part',
          'The results are kept secret',
        ],
        [
          'Correct. Many of them may not be scientists.',
          'Incorrect. Who pays doesn’t matter.',
          'Incorrect. The public takes part. That is the point.',
          'Incorrect. Many of these projects share their data openly.',
        ]
      ),
      checkpoints: [
        q(
          'Researchers want to know which plants flower earlier than they did ten years ago, across a whole country. Why is citizen science a good choice?',
          [
            'Many people in many places can report what they see at the same time',
            'It removes every error from the data',
            'It keeps the public from seeing the data',
            'Volunteers don’t need any instructions',
          ],
          [
            'Correct. A small team can’t be everywhere at once.',
            'Incorrect. Volunteers make mistakes, so the data must be checked.',
            'Incorrect. It involves the public.',
            'Incorrect. Clear instructions make the data more useful.',
          ]
        ),
        q(
          'A map app lets users report accidents. What is the best way to handle false reports?',
          [
            'Show an accident only after several users report it',
            'Show every report as soon as it arrives',
            'Accept reports from only one user',
            'Stop collecting reports',
          ],
          [
            'Correct. Agreement between several people makes a report more reliable.',
            'Incorrect. False reports would appear too.',
            'Incorrect. One person can be wrong, and can’t cover the whole city.',
            'Incorrect. This loses the benefit of crowdsourcing.',
          ]
        ),
      ],
      revisit: 'Crowdsourcing = input from many people online. Citizen science = the public helps with research. Strength: scale. Weakness: errors and who takes part. Compare several answers to check quality.',
    },
    {
      id: '5.5',
      ced: 'IOC-1.F',
      title: 'Legal and Ethical Concerns',
      minutes: 7,
      summary:
        'Work made on a computer belongs to its creator or their organization. Creative Commons, open source and open access let others use work legally. Always cite what you use.',
      body: String.raw`### Who owns digital work?
Something you make on a computer is **intellectual property**. It belongs to you, or to the organization you made it for. This is true even if you never register it.

Digital work is easy to copy and share, so it's also easy to use without permission.

**Plagiarism** is presenting someone else's work as your own. It can have legal consequences too.

### Three legal ways to share
| Term | Applies to | What it allows |
|---|---|---|
| **Creative Commons** | Creative work: photos, music, text | Free use under the license the creator chose |
| **Open source** | Programs | Anyone may use, change and share the code |
| **Open access** | Research | Free to read online, with few or no limits on use |

These three have given many more people access to digital information.

### Traps on the exam
- "I found it online, so it's free to use." **No.** It's owned by someone unless it says otherwise.
- "I cited it, so I may use it." **Not always.** A citation prevents plagiarism. It doesn't give you permission.
- "It has a Creative Commons license, so I don't need to cite it." **No.** Always cite.
- "I bought the song, so I may share it with everyone." **No.** You bought a copy, not the rights.

### Other legal and ethical concerns
- Software that helps people download or stream media without paying
- Algorithms that include **bias**
- Devices that **collect data all the time**, such as a speaker that always listens
- Unequal access: the **digital divide**
- Using computing to harm a person or a group

**Legal** and **ethical** are different. Something can be legal and still be unfair or harmful.`,
      blocks: [
        sort('Match each case to the right term', ['Creative Commons', 'Open source', 'Open access', 'Not allowed'], [
          ['A programmer downloads a free text editor and changes its code', 1, 'Open source programs can be used, changed and shared.'],
          ['A photographer lets anyone share her photos if they credit her', 0, 'The creator keeps the rights and chooses what others may do.'],
          ['A medical study is free for anyone to read online', 2, 'This is research output with no paywall.'],
          ['A student hands in an online essay as his own work', 3, 'This is plagiarism.'],
          ['A site posts full copies of a new movie without permission', 3, 'The movie is someone’s intellectual property.'],
        ]),
      ],
      precheck: q(
        'You find a photo on a website with no license information. What should you assume?',
        [
          'Someone owns it, so you need permission to use it',
          'It’s free, because it’s on the Internet',
          'It’s free if you change its colors',
          'It’s open source',
        ],
        [
          'Correct. Work belongs to its creator by default.',
          'Incorrect. Being easy to copy doesn’t make it free to use.',
          'Incorrect. A changed copy still uses someone’s work.',
          'Incorrect. Open source is for programs, and the owner must say so.',
        ]
      ),
      checkpoints: [
        q(
          'A musician wants others to use her song freely in their videos, as long as they name her. What should she do?',
          [
            'Give the song a Creative Commons license',
            'Register the song as open source',
            'Publish it as open access research',
            'Post it with no information',
          ],
          [
            'Correct. She keeps the copyright and tells people what they may do.',
            'Incorrect. Open source is for programs.',
            'Incorrect. Open access is for research.',
            'Incorrect. Then people must assume they need permission.',
          ]
        ),
        q(
          'Which situation raises an ethical concern, even if no law is broken?',
          [
            'A smart speaker records all the time and says so only on page 40 of its terms',
            'A student cites every source in a report',
            'A company uses an open source program',
            'A photographer sells her own photos',
          ],
          [
            'Correct. Users probably don’t know, so they can’t really agree.',
            'Incorrect. This is what a student should do.',
            'Incorrect. The license allows it.',
            'Incorrect. She owns them.',
          ]
        ),
      ],
      revisit: 'Digital work is intellectual property. Creative Commons = creative work, open source = programs, open access = research. Citing prevents plagiarism but doesn’t give permission. Legal and ethical are not the same.',
    },
    {
      id: '5.6a',
      ced: 'IOC-2.A',
      title: 'Personal Data and Privacy',
      minutes: 7,
      summary:
        'Personally identifiable information (PII) identifies, links to or describes a person. Pieces that look harmless can be combined to reveal who you are. Information placed online is hard to delete.',
      body: String.raw`### What counts as PII
**Personally identifiable information (PII)** is information about a person that **identifies, links, relates to or describes** them.

- Social Security number
- Age, race
- Phone number, address, date of birth
- Medical and financial information
- **Biometric data**, such as a fingerprint or face scan

### Who collects data about you
| Who | What |
|---|---|
| Search engines | A history of your searches |
| Websites | Who viewed their pages (often with **cookies**) |
| Devices, sites and networks | Your location: where you went, how, and how long you stayed |

### Combining data
Each piece may look harmless. Put together, location, cookies and browsing history can create a detailed picture of one person.

Use the simulation to find **two** clues that leave about one person in a town of 40,000.

### Benefits and risks
| Benefit | Risk |
|---|---|
| Better suggestions | Targeted ads you didn't want |
| Faster checkout | Stolen payment details |
| Maps that know where you are | Stalking |
| Easy to share news | **Identity theft**, or a post that an employer sees |

### Once it's online
Information you place online is **hard to delete**. A post can be copied, forwarded and shared again, and used in ways you never intended.`,
      blocks: [sim('clue-lab')],
      precheck: q(
        'Which is the best example of PII?',
        ['A person’s fingerprint scan', 'The number of people in a city', 'The price of a phone', 'The average score on a test'],
        [
          'Correct. Biometric data identifies one person.',
          'Incorrect. This describes a group, not a person.',
          'Incorrect. This says nothing about a person.',
          'Incorrect. An average doesn’t identify anyone.',
        ]
      ),
      checkpoints: [
        q(
          'An app removes names but publishes each user’s daily location history. Why is this still a privacy risk?',
          [
            'Where someone sleeps and works can show who they are',
            'Location data can’t be stored',
            'Without names, data can never identify anyone',
            'The app will use more battery',
          ],
          [
            'Correct. The places can be matched with other information, such as an address.',
            'Incorrect. Programs can and do record it.',
            'Incorrect. Combined data can identify a person without a name.',
            'Incorrect. This isn’t about privacy.',
          ]
        ),
        q(
          'Which is a **benefit** to a user when an online store keeps their PII?',
          [
            'They can check out without typing their address again',
            'The store can sell the data',
            'Other people can guess their password',
            'The data can’t be stolen',
          ],
          [
            'Correct. Stored PII can make purchases simpler.',
            'Incorrect. This benefits the store, not the user.',
            'Incorrect. This would be a harm.',
            'Incorrect. Stored data can be stolen. That is the risk.',
          ]
        ),
      ],
      revisit: 'PII identifies, links to or describes a person. Search engines, websites and devices collect data. Harmless pieces can be combined to identify you. Information online is hard to delete.',
    },
    {
      id: '5.6b',
      ced: 'IOC-2.B.1–B.4',
      title: 'Passwords and Multifactor Authentication',
      minutes: 6,
      summary:
        'Authentication checks who you are. A strong password is easy for you to remember and hard for others to guess. Multifactor authentication asks for proof from at least two different categories.',
      body: String.raw`### Strong passwords
**Authentication** protects devices and information from unauthorized access.

A **strong password** is:
- **easy for you** to remember
- **hard for others** to guess, even if they know you

Your dog's name plus your birth year fails the second test. So does any password you use on several sites, because one stolen password then opens them all.

In the simulation, compare making a password **longer** with adding **symbols**. Length usually helps more.

### Multifactor authentication
**Multifactor authentication (MFA)** asks for separate pieces of evidence, from at least **two** of these categories:

| Category | Also called | Examples |
|---|---|---|
| Something you **know** | Knowledge | Password, PIN |
| Something you **have** | Possession | Phone that gets a code, key card |
| Something you **are** | Inherence | Fingerprint, face |

Each step is another layer to break. A thief with your password still needs your phone.

### The trap
Two things from the **same** category aren't multifactor. A password and a PIN are both things you **know**, so someone who tricks you could get both.`,
      blocks: [
        sort('Which category of evidence is it?', ['Something you know', 'Something you have', 'Something you are'], [
          ['A PIN', 0, 'It’s stored in your memory.'],
          ['A code sent to your phone', 1, 'It proves that you have the phone.'],
          ['A face scan', 2, 'It’s a feature of your body.'],
          ['The answer to a security question', 0, 'It’s a fact that you know.'],
          ['A bank card', 1, 'It’s an object that you carry.'],
          ['A fingerprint', 2, 'It’s biometric data.'],
        ]),
        sim('password-space'),
      ],
      precheck: q(
        'Which is an example of multifactor authentication?',
        [
          'A password and a code sent to your phone',
          'A password and a PIN',
          'Two passwords',
          'A password that you type twice',
        ],
        [
          'Correct. One is something you know and the other is something you have.',
          'Incorrect. You know both, so it’s only one category.',
          'Incorrect. Both are things you know.',
          'Incorrect. This is the same evidence twice.',
        ]
      ),
      checkpoints: [
        q(
          'Which password is strongest for a student named Mia, who was born in 2009 and has a cat named Coco?',
          ['A phrase of five random words', 'Coco2009', 'Mia12345', 'password!'],
          [
            'Correct. It’s long, it can be remembered, and nothing about Mia helps you guess it.',
            'Incorrect. Someone who knows Mia could guess it.',
            'Incorrect. It uses her name and a common number pattern.',
            'Incorrect. It’s one of the first passwords an attacker tries.',
          ]
        ),
        q(
          'A thief learns your email password. Your account needs a password and your fingerprint. What happens?',
          [
            'The thief still can’t sign in, because the second factor is missing',
            'The thief can sign in, because the password is enough',
            'The password changes by itself',
            'The fingerprint stops working',
          ],
          [
            'Correct. Every layer must be broken.',
            'Incorrect. Both pieces of evidence are needed.',
            'Incorrect. You must change it yourself, and you should.',
            'Incorrect. The two factors are separate.',
          ]
        ),
      ],
      revisit: 'Strong password: easy for you to remember, hard for others to guess. MFA: at least two different categories out of know, have and are. A password plus a PIN is only one category.',
    },
    {
      id: '5.6c',
      ced: 'IOC-2.B.5–B.6',
      title: 'Encryption',
      minutes: 7,
      summary:
        'Encryption scrambles data so that others can’t read it, and decryption restores it. Symmetric encryption uses one shared key. Public key encryption uses a public key to encrypt and a private key to decrypt.',
      body: String.raw`### Two words
- **Encryption** encodes data to prevent unauthorized access.
- **Decryption** decodes it.

Someone can still **intercept** an encrypted message. They just can't read it.

### Two methods
| | Symmetric key | Public key |
|---|---|---|
| Keys | One, shared | A pair: public and private |
| To encrypt | The shared key | The receiver's **public** key |
| To decrypt | The **same** key | The receiver's **private** key |
| Weak point | Sharing the key safely | The private key must stay secret |

Think of a mailbox. Anyone can drop a letter in (public key). Only the owner can open it (private key).

### Sending a message to Ben
1. Ben publishes his **public** key. Everyone can see it.
2. Ana encrypts with **Ben's public** key.
3. Ben decrypts with **his private** key.

Ana never needs Ben's private key. The simulation lets you try the wrong keys to see what happens.

### Whose public key is it?
A fake site could say, "This is your bank's public key." **Certificate authorities** prevent this. They issue **digital certificates** that confirm who owns a key. The system depends on **trust** in those authorities.

The exam doesn't ask about the math of encryption.`,
      blocks: [sim('key-lab', 'symmetric')],
      precheck: q(
        'Sam wants to send Lee a private message with public key encryption. Which key does Sam use to encrypt it?',
        ['Lee’s public key', 'Lee’s private key', 'Sam’s private key', 'Sam’s public key'],
        [
          'Correct. Then only Lee’s private key can decrypt it.',
          'Incorrect. Only Lee has this key, and Sam doesn’t need it.',
          'Incorrect. Anyone could then open it with Sam’s public key.',
          'Incorrect. Only Sam could decrypt the message then.',
        ]
      ),
      checkpoints: [
        q(
          'What is the main difference between symmetric and public key encryption?',
          [
            'Symmetric uses the same key both ways, and public key uses a pair',
            'Symmetric doesn’t scramble the message',
            'Public key encryption needs no secret at all',
            'Only symmetric encryption works on the Internet',
          ],
          [
            'Correct. One shared key, or a public key and a private key.',
            'Incorrect. Both scramble the message.',
            'Incorrect. The private key must stay secret.',
            'Incorrect. Both are used on the Internet.',
          ]
        ),
        q(
          'What does a certificate authority do?',
          [
            'It confirms who owns an encryption key',
            'It guesses lost passwords',
            'It removes viruses from websites',
            'It gives everyone your private key',
          ],
          [
            'Correct. It issues digital certificates, which are based on trust.',
            'Incorrect. It has nothing to do with passwords.',
            'Incorrect. That is a job for scanning software.',
            'Incorrect. A private key must never be shared.',
          ]
        ),
      ],
      revisit: 'Symmetric: one shared key for both directions. Public key: encrypt with the receiver’s public key, decrypt with the receiver’s private key. Certificate authorities confirm who owns a key.',
    },
    {
      id: '5.6d',
      ced: 'IOC-2.B.7–B.11, IOC-2.C',
      title: 'Malware and Attacks',
      minutes: 7,
      summary:
        'Phishing tricks you, keylogging records what you type, and a rogue access point intercepts your traffic. Updates, scanning software and careful permissions protect you.',
      body: String.raw`### Malicious software
- **Malware** is software meant to damage a system or take partial control of it.
- A **virus** is malware that can **copy itself**. It often attaches to a legitimate program.

### Attacks to recognize
| Attack | How it works | Clue in the question |
|---|---|---|
| **Phishing** | Tricks you into giving personal information | An urgent email with a link |
| **Keylogging** | A program records every key you press | Typed passwords are stolen |
| **Rogue access point** | An unauthorized wireless access point | Strange or free Wi-Fi, data intercepted |

A malicious **link** can hide behind normal text. Free **downloads** can contain malware. An **attachment** can be dangerous even from a friend, because the friend's account may have been taken over.

### Phishing or not?
Look for:
- Pressure: "Act in the next hour."
- A request for a password or payment
- An address that is almost right, with a zero in place of the letter O, for example

If you aren't sure, **don't use the link**. Go to the site yourself.

### Protection
| Tool | What it does |
|---|---|
| **Software updates** | Fix errors that attackers could use |
| **Scanning software** | Finds viruses and other malware |
| **Permission settings** | Limit what an app can collect |
| **Encryption** | Makes intercepted data unreadable |

Every real system has errors or design flaws, so no tool makes you completely safe. That's why updates matter.`,
      blocks: [
        sort('Which attack is it?', ['Phishing', 'Keylogging', 'Rogue access point'], [
          ['An email from "your bank" asks you to confirm your password', 0, 'It tricks you into giving the information.'],
          ['A hidden program saves everything you type', 1, 'It records each keystroke.'],
          ['Someone sets up a fake "Airport Free Wi-Fi"', 2, 'Your traffic goes through their device.'],
          ['A text says you won a prize and links to a form', 0, 'The form collects your personal information.'],
          ['An employee secretly plugs a wireless router into the office network', 2, 'It gives unauthorized access to a secure network.'],
        ]),
      ],
      precheck: q(
        'What makes phishing different from keylogging?',
        [
          'Phishing tricks a person into giving information',
          'Phishing works only on phones',
          'Keylogging needs an email',
          'They are the same thing',
        ],
        [
          'Correct. Keylogging records what you type, without asking you for anything.',
          'Incorrect. It works on any device.',
          'Incorrect. It needs a program or device that records keys. An email is only one way to install it.',
          'Incorrect. One tricks the user, and the other records the user’s typing.',
        ]
      ),
      checkpoints: [
        q(
          'You get an email with an attachment from a friend: "Look at this!" It’s not how your friend usually writes. What is the best thing to do?',
          [
            'Ask your friend in another way before you open it',
            'Open it, because you know the sender',
            'Forward it to other friends',
            'Reply with your password to prove who you are',
          ],
          [
            'Correct. Your friend’s account may have been taken over.',
            'Incorrect. A known sender’s account can be compromised.',
            'Incorrect. This could spread malware.',
            'Incorrect. Never send a password.',
          ]
        ),
        q(
          'Why should you install software updates?',
          [
            'They often fix errors that attackers could use',
            'They make a device impossible to attack',
            'They replace the need for passwords',
            'They encrypt every email you send',
          ],
          [
            'Correct. All real systems have flaws, and updates fix the ones that have been found.',
            'Incorrect. No system is completely safe.',
            'Incorrect. Authentication is still needed.',
            'Incorrect. That isn’t what an update does.',
          ]
        ),
      ],
      revisit: 'Phishing tricks, keylogging records, a rogue access point intercepts. A virus copies itself. Updates fix flaws, scanning finds malware, and permissions limit data collection. A known sender can still be dangerous.',
    },
  ],
};

export default pack;
