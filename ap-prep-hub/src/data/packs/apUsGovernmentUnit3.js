/**
 * AP U.S. Government and Politics Unit 3: Civil Liberties and Civil Rights —
 * study pack.
 *
 * Written against the AP U.S. Government and Politics CED (topics 3.1–3.13).
 * Topics are grouped where the CED pairs them (speech and press, the Second
 * Amendment and public safety, social movements and the government's
 * response, minority rights and affirmative action). Covers the unit's
 * required cases (Engel v. Vitale, Wisconsin v. Yoder, Schenck v. United
 * States, Tinker v. Des Moines, New York Times Co. v. United States, McDonald
 * v. Chicago, Gideon v. Wainwright, Brown v. Board of Education) and the
 * required document, King's "Letter from a Birmingham Jail", which is
 * paraphrased, not quoted, because it is still under copyright. Non-required
 * cases are named only as illustrations, as the CED does.
 *
 * Activities: the speech-lab simulation (who limits the speech, what was
 * said, how it is limited, and the facts that change the answer), a sort of
 * religion, speech and press scenarios into their clauses, the incorporation
 * timeline, and flashcards for the required cases.
 *
 * McCreary's US Government chapter 8 was checked; it has no MicroSim for
 * these topics, and nothing was adapted from it.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const pack = {
  slug: 'ap-us-government-and-politics/unit-3',
  subject: 'AP U.S. Government and Politics',
  unit: 'Unit 3: Civil Liberties and Civil Rights',
  examWeight: '13–18% of the exam',
  intro:
    'Civil liberties are limits on what government can do to you; civil rights are protections against being treated unequally. ' +
    'This unit is about how the Supreme Court has drawn those lines, from school prayer and protest armbands to the right to a ' +
    'lawyer and the end of legal segregation. Eight required cases live here, so know each one\'s facts and holding.',
  sections: [
    {
      id: '3.1',
      ced: 'LO 3.1.A–B',
      title: 'The Bill of Rights',
      minutes: 6,
      summary:
        'The first ten amendments list liberties the government cannot take away. Civil liberties protect individuals from ' +
        'government; civil rights protect them from discrimination. Courts keep reinterpreting what these rights mean.',
      body: String.raw`### Liberties versus rights
- **Civil liberties** are guarantees that protect you *from the government*: it cannot jail you for criticizing it, search your home without cause, or force a religion on you.
- **Civil rights** protect you from *unequal treatment* because of race, sex, religion or national origin, by government or, through laws such as the Civil Rights Act, by businesses.

A warrantless search of your phone raises a civil liberties question. A company refusing to hire you because of your race raises a civil rights question.

### The first ten amendments
- **1st**: religion (no establishment, free exercise), speech, press, assembly, petition.
- **2nd**: the right to keep and bear arms.
- **3rd**: no quartering of soldiers in homes in peacetime.
- **4th**: no unreasonable searches and seizures; warrants need probable cause.
- **5th**: grand jury for serious federal crimes, no double jeopardy, no forced self-incrimination, due process, compensation when property is taken.
- **6th**: a speedy and public trial, an impartial jury, a lawyer, and the right to confront witnesses.
- **7th**: a jury in many civil cases.
- **8th**: no excessive bail or fines, no cruel and unusual punishment.
- **9th**: listing some rights does not deny others the people keep.
- **10th**: powers not given to the national government are reserved to the states or the people.

### Interpreted, not frozen
The text is short; the Supreme Court decides what "unreasonable" or "cruel and unusual" means in new situations, such as cell phones or the death penalty. That's why most of this unit is cases.`,
      precheck: {
        question: 'Which of these is a civil liberties issue rather than a civil rights issue?',
        choices: [
          'Police search a home without a warrant',
          'A restaurant refuses to serve customers because of their race',
          'An employer pays women less than men for the same job',
          'A state draws voting rules that keep one racial group from voting',
        ],
        answer: 0,
        explanations: [
          'Correct. The Fourth Amendment limits government searches: a civil liberty.',
          'Incorrect. Unequal treatment by race in a public place is a civil rights issue (Civil Rights Act of 1964).',
          'Incorrect. Unequal pay by sex is discrimination, a civil rights issue.',
          'Incorrect. Denying a group the vote because of race is a civil rights issue (Voting Rights Act of 1965).',
        ],
      },
      checkpoints: [
        {
          question: 'A defendant refuses to answer questions on the witness stand because the answers could incriminate him. Which amendment protects him?',
          choices: ['The Fifth Amendment', 'The Fourth Amendment', 'The Sixth Amendment', 'The Eighth Amendment'],
          answer: 0,
          explanations: [
            'Correct. The Fifth Amendment protects against forced self-incrimination ("pleading the Fifth").',
            'Incorrect. The Fourth covers searches and seizures, not testimony.',
            'Incorrect. The Sixth covers the trial itself: speed, jury, counsel, witnesses.',
            'Incorrect. The Eighth covers bail, fines and punishment.',
          ],
        },
      ],
      revisit:
        'Civil liberties = limits on government (speech, searches, religion). Civil rights = equal treatment. 1st religion/speech/press, ' +
        '2nd arms, 4th searches, 5th self-incrimination and due process, 6th counsel and jury, 8th cruel and unusual, 9th unlisted rights.',
    },
    {
      id: '3.2',
      ced: 'LO 3.2.A; Engel v. Vitale; Wisconsin v. Yoder',
      title: 'Freedom of Religion',
      minutes: 7,
      summary:
        'The establishment clause keeps government from sponsoring religion; the free exercise clause keeps it from burdening ' +
        'religious practice. Engel v. Vitale struck down school-sponsored prayer; Wisconsin v. Yoder protected Amish parents ' +
        'who ended their children\'s schooling after eighth grade.',
      body: String.raw`### Two clauses, one tension
- **Establishment clause**: government may not set up an official religion or sponsor religious activity.
- **Free exercise clause**: government may not stop people from practicing their faith.

The two can pull against each other. Excusing a religious group from a law protects free exercise, but too much special treatment can look like government favoring religion.

### Engel v. Vitale (1962)
- **Facts**: New York's education board wrote a short, nondenominational prayer for students to say each morning. Students could stay silent.
- **Issue**: Does a school-sponsored prayer violate the establishment clause, even if it is voluntary?
- **Holding**: Yes. Government-written prayer in public schools is an establishment of religion, voluntary or not.

### Wisconsin v. Yoder (1972)
- **Facts**: Amish parents were fined under Wisconsin's law requiring school until age 16. They stopped their children's schooling after eighth grade, saying high school would undermine their faith and way of life.
- **Issue**: Does compulsory schooling past eighth grade violate the free exercise clause for the Amish?
- **Holding**: Yes. The state's interest in two more years of school did not outweigh the burden on the Amish practice of their religion.

### Free exercise has limits
The Court has upheld general laws that happen to burden a religious practice, such as bans on polygamy and on peyote use in religious ceremonies. A law aimed at one religion's practice is a different matter.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which part of the First Amendment decides it?',
            buckets: ['Establishment clause', 'Free exercise clause', 'Free speech', 'Free press'],
            items: [
              { label: 'A public school leads a state-written prayer each morning', bucket: 0, why: 'Government sponsoring prayer is an establishment question (Engel v. Vitale).' },
              { label: 'A town names one church its official church', bucket: 0, why: 'Setting up an official religion is exactly what the establishment clause forbids.' },
              { label: 'Amish parents end their children\'s schooling after eighth grade', bucket: 1, why: 'A law burdening religious practice is a free exercise question (Wisconsin v. Yoder).' },
              { label: 'A city bans a ritual only one faith practices', bucket: 1, why: 'A law targeting one religion\'s practice burdens free exercise.' },
              { label: 'Students wear black armbands to protest a war', bucket: 2, why: 'Armbands are symbolic speech (Tinker v. Des Moines).' },
              { label: 'Leaflets urge men to resist the wartime draft', bucket: 2, why: 'Political speech, limited in Schenck v. United States as a clear and present danger.' },
              { label: 'The government tries to stop newspapers printing a secret war history', bucket: 3, why: 'Blocking publication in advance is prior restraint (New York Times Co. v. United States).' },
              { label: 'A state orders a paper not to run an article before it prints', bucket: 3, why: 'Stopping publication before it happens is prior restraint, a press question.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'In Engel v. Vitale (1962), why did the Supreme Court strike down New York\'s school prayer even though students could stay silent?',
        choices: [
          'Government-sponsored prayer in public schools violates the establishment clause, even when voluntary',
          'The prayer favored one Christian denomination over others',
          'Students have a free speech right to pray aloud in class',
          'The prayer was written by a church, not the state',
        ],
        answer: 0,
        explanations: [
          'Correct. Sponsorship itself was the problem; making it voluntary did not cure it.',
          'Incorrect. The prayer was deliberately nondenominational; it was struck down anyway.',
          'Incorrect. The case was about the establishment clause, not a student\'s right to pray.',
          'Incorrect. The state board wrote it, which is why it counted as government sponsorship.',
        ],
      },
      checkpoints: [
        {
          question: 'Which clause did the Court rely on in Wisconsin v. Yoder (1972)?',
          choices: [
            'The free exercise clause',
            'The establishment clause',
            'The equal protection clause',
            'The free speech clause',
          ],
          answer: 0,
          explanations: [
            'Correct. Compulsory schooling past eighth grade burdened the Amish practice of their faith.',
            'Incorrect. Wisconsin was not sponsoring a religion; it was burdening one.',
            'Incorrect. Yoder was a First Amendment religion case, not about unequal treatment.',
            'Incorrect. The parents\' claim was about religious practice, not expression.',
          ],
        },
        {
          question: 'A state exempts a religious group from a law everyone else must follow. Which concern could critics raise under the establishment clause?',
          choices: [
            'The exemption may look like government favoring one religion',
            'The exemption burdens the group\'s religious practice',
            'The exemption is prior restraint',
            'The exemption denies the group due process',
          ],
          answer: 0,
          explanations: [
            'Correct. That is the tension: accommodating free exercise can shade into favoring religion.',
            'Incorrect. An exemption lifts a burden; it doesn\'t create one.',
            'Incorrect. Prior restraint is about blocking publication.',
            'Incorrect. Nothing here takes away life, liberty or property.',
          ],
        },
      ],
      revisit:
        'Establishment = government can\'t sponsor religion (Engel: school prayer out, even voluntary). Free exercise = can\'t burden ' +
        'practice (Yoder: Amish exempt after 8th grade). General laws (polygamy, peyote bans) have been upheld.',
    },
    {
      id: '3.3–3.4',
      ced: 'LO 3.3.A, 3.4.A; Schenck v. United States; Tinker v. Des Moines; New York Times Co. v. United States',
      title: 'Freedom of Speech and of the Press',
      minutes: 9,
      summary:
        'Speech, including symbolic speech, is protected, but government can set time, place and manner rules and punish ' +
        'defamation, some obscenity and dangerous incitement. Schenck allowed punishing a "clear and present danger"; Tinker ' +
        'protected student armbands; New York Times v. United States set a heavy presumption against prior restraint.',
      body: String.raw`### What counts as speech
Spoken and written words, and **symbolic speech**: nonverbal actions that communicate an idea, such as wearing an armband or burning a flag in protest.

### Where speech can be limited
- **Time, place and manner** rules, if they apply to every message the same way: no loudspeakers after 10 p.m., a permit to march.
- **Some obscene and offensive communication**.
- **Defamation**: false statements that harm someone's reputation. **Libel** is written; **slander** is spoken.
- **Speech that creates a clear and present danger**, a test the Court later narrowed.

### Schenck v. United States (1919)
- **Facts**: During World War I, Charles Schenck mailed leaflets urging men to resist the draft and was convicted under the Espionage Act.
- **Holding**: His conviction stood. Speech creating a "clear and present danger" is not protected and can be limited.
- **Later**: The Court narrowed this. Today only speech meant and likely to cause **imminent lawless action** can be punished (Brandenburg v. Ohio, 1969).

### Tinker v. Des Moines (1969)
- **Facts**: Students were suspended for wearing black armbands to school to protest the Vietnam War.
- **Holding**: The armbands were protected symbolic speech. Schools may limit student speech only if it **substantially disrupts** school.

### Freedom of the press: New York Times Co. v. United States (1971)
- **Facts**: The Nixon administration asked courts to stop the *New York Times* and *Washington Post* from publishing the Pentagon Papers, a classified history of the Vietnam War.
- **Holding**: The papers could publish. There is a **heavy presumption against prior restraint** (blocking publication in advance), even when national security is claimed.

### Try it
Set up a case below. Change who is limiting the speech, then what was said, and watch which rule decides it.`,
      blocks: [{ type: 'sim', sim: 'speech-lab' }],
      precheck: {
        question: 'Students are suspended for wearing black armbands to protest a war, with no disruption to classes. How did the Supreme Court rule in Tinker v. Des Moines (1969)?',
        choices: [
          'The armbands were protected symbolic speech',
          'Schools may ban any political message',
          'The armbands were a clear and present danger',
          'Students have no First Amendment rights at school',
        ],
        answer: 0,
        explanations: [
          'Correct. Without substantial disruption, the school could not punish the protest.',
          'Incorrect. Tinker held the opposite: political symbols are protected unless they substantially disrupt school.',
          'Incorrect. Silent armbands created no danger; that test is from Schenck.',
          'Incorrect. Tinker held that students keep their rights at school.',
        ],
      },
      checkpoints: [
        {
          question: 'The federal government asks a court to stop a newspaper from publishing leaked military documents. Which precedent most directly supports the newspaper?',
          choices: [
            'New York Times Co. v. United States',
            'Schenck v. United States',
            'Engel v. Vitale',
            'Gideon v. Wainwright',
          ],
          answer: 0,
          explanations: [
            'Correct. It set a heavy presumption against prior restraint, even with national security claims.',
            'Incorrect. Schenck upheld a limit on speech; it doesn\'t help the paper.',
            'Incorrect. Engel is about school prayer.',
            'Incorrect. Gideon is about the right to a lawyer.',
          ],
        },
        {
          question: 'A city requires permits for marches and bans amplified sound after 10 p.m., for every group. Why is this likely constitutional?',
          choices: [
            'It is a content-neutral time, place and manner rule',
            'Political speech is not protected in public places',
            'Marches are conduct, not speech',
            'Cities are not bound by the First Amendment',
          ],
          answer: 0,
          explanations: [
            'Correct. It limits when and how, not what, and treats all messages the same.',
            'Incorrect. Political speech in public places is strongly protected; only the manner can be regulated.',
            'Incorrect. Marching to protest is expressive and protected.',
            'Incorrect. Cities are bound through the Fourteenth Amendment.',
          ],
        },
      ],
      revisit:
        'Speech (incl. symbolic) protected; limits: time/place/manner, obscenity, defamation (libel written, slander spoken), danger. ' +
        'Schenck: clear and present danger (later narrowed to imminent lawless action). Tinker: armbands OK unless substantial disruption. ' +
        'NYT v. US: heavy presumption against prior restraint.',
    },
    {
      id: '3.5–3.6',
      ced: 'LO 3.5.A, 3.6.A; McDonald v. Chicago',
      title: 'The Second Amendment and Public Safety',
      minutes: 6,
      summary:
        'McDonald v. Chicago held that the individual right to keep and bear arms for self-defense applies to the states. ' +
        'Courts weigh individual freedom against public safety in debates over gun laws, digital surveillance and the death penalty.',
      body: String.raw`### McDonald v. Chicago (2010)
- **Facts**: Chicago effectively banned handgun ownership. Residents who wanted handguns at home for self-defense sued.
- **Issue**: Does the Second Amendment limit state and local governments, not just the federal government?
- **Holding**: Yes. The right to keep and bear arms for self-defense is incorporated, applying to the states through the Fourteenth Amendment.

It built on District of Columbia v. Heller (2008), which first held that the Second Amendment protects an individual right. Neither case ended gun regulation; the debate is over which limits are allowed.

### Balancing freedom and order
- **Guns (2nd)**: background checks, permits, and limits on who can carry where, weighed against an individual right.
- **Digital data (4th)**: whether government collection of phone **metadata** (who called whom, when) keeps people safe or violates privacy.
- **Punishment (8th)**: Court decisions on **cruel and unusual punishment** shape death penalty laws, for example barring the execution of people who were under 18 at the time of their crime (Roper v. Simmons, 2005).
- **Religion**: general laws such as polygamy and peyote bans have been upheld despite religious objections.

On the exam, a balancing question usually wants you to name the right, the government interest (safety, order), and which one the Court favored.`,
      precheck: {
        question: 'What did McDonald v. Chicago (2010) decide?',
        choices: [
          'The Second Amendment right to keep and bear arms for self-defense applies to the states',
          'The Second Amendment protects only state militias',
          'Cities may ban all handguns in the home',
          'The Second Amendment limits only the federal government',
        ],
        answer: 0,
        explanations: [
          'Correct. It incorporated the right through the Fourteenth Amendment.',
          'Incorrect. Heller (2008) had already held it is an individual right.',
          'Incorrect. Chicago\'s handgun ban was the law struck down.',
          'Incorrect. That was the claim McDonald rejected.',
        ],
      },
      checkpoints: [
        {
          question: 'Critics argue that bulk collection of phone records violates privacy; supporters say it helps stop terrorism. Which amendment is at the center of this debate?',
          choices: ['The Fourth Amendment', 'The Second Amendment', 'The Sixth Amendment', 'The Tenth Amendment'],
          answer: 0,
          explanations: [
            'Correct. Government collection of records raises the Fourth Amendment\'s ban on unreasonable searches.',
            'Incorrect. The Second Amendment is about arms.',
            'Incorrect. The Sixth covers trial rights.',
            'Incorrect. The Tenth reserves powers to the states.',
          ],
        },
      ],
      revisit:
        'McDonald (2010): 2nd Amendment self-defense right incorporated to states. Balancing: guns (2nd), metadata (4th), death penalty ' +
        '(8th, cruel and unusual) all weigh individual freedom against public order and safety.',
    },
    {
      id: '3.7',
      ced: 'LO 3.7.A',
      title: 'Selective Incorporation',
      minutes: 6,
      summary:
        'The Bill of Rights first limited only the national government. Through the Fourteenth Amendment\'s due process ' +
        'clause, the Supreme Court has applied most of its protections to the states one case at a time.',
      body: String.raw`### The problem
In **Barron v. Baltimore (1833)** the Court held that the Bill of Rights limited only the national government. A state could, in principle, restrict speech or search homes without violating the federal Constitution.

### The fix: the Fourteenth Amendment
Ratified in 1868, it says no **state** may deprive any person of life, liberty or property **without due process of law**. Starting in the 1920s, the Court read "liberty" to include specific Bill of Rights protections, applying them to the states.

### Selective, not total
The Court incorporates rights **one at a time**, case by case:
- Speech: Gitlow v. New York (1925)
- Unreasonable searches and the exclusionary rule: Mapp v. Ohio (1961)
- Right to counsel: Gideon v. Wainwright (1963)
- Keep and bear arms: McDonald v. Chicago (2010)

A few protections have never been incorporated, such as the grand jury requirement and the Seventh Amendment civil jury.

### Why it matters
Incorporation shifted power toward the federal courts: states must now meet national standards on speech, searches, trials and more. That's the implication the exam asks about.`,
      blocks: [
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'How the Bill of Rights came to bind the states',
            events: [
              { year: 1833, label: 'Barron v. Baltimore: Bill of Rights limits only the national government' },
              { year: 1868, label: 'Fourteenth Amendment ratified' },
              { year: 1925, label: 'Gitlow v. New York: free speech applies to states' },
              { year: 1961, label: 'Mapp v. Ohio: exclusionary rule applies to states' },
              { year: 1963, label: 'Gideon v. Wainwright: states must provide lawyers' },
              { year: 2010, label: 'McDonald v. Chicago: right to bear arms applies to states' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Through which provision has the Supreme Court applied the Bill of Rights to the states?',
        choices: [
          'The due process clause of the Fourteenth Amendment',
          'The Tenth Amendment',
          'The supremacy clause of Article VI',
          'The necessary and proper clause',
        ],
        answer: 0,
        explanations: [
          'Correct. Selective incorporation works through the Fourteenth Amendment\'s due process clause.',
          'Incorrect. The Tenth reserves powers to the states; it doesn\'t limit them.',
          'Incorrect. Supremacy makes federal law win in conflicts, but the Bill of Rights itself limited only Congress until incorporation.',
          'Incorrect. That clause expands Congress\'s powers.',
        ],
      },
      checkpoints: [
        {
          question: 'What is one effect of selective incorporation on federalism?',
          choices: [
            'It limits state power by holding states to national standards for civil liberties',
            'It gives states power to ignore federal court rulings',
            'It applies every Bill of Rights protection to the states at once',
            'It ends the Supreme Court\'s role in civil liberties cases',
          ],
          answer: 0,
          explanations: [
            'Correct. States lost room to restrict liberties as the Court applied protections to them.',
            'Incorrect. It does the reverse: states must follow the Court\'s rulings on these rights.',
            'Incorrect. It is selective: case by case, and a few rights are still not incorporated.',
            'Incorrect. Incorporation happens through Supreme Court cases, expanding its role.',
          ],
        },
      ],
      revisit:
        'Barron (1833): Bill of Rights binds only feds. 14th Amendment due process clause (1868) → Court incorporates rights one by one ' +
        '(Gitlow speech 1925, Mapp 1961, Gideon 1963, McDonald 2010). Effect: limits state power, national standards.',
    },
    {
      id: '3.8',
      ced: 'LO 3.8.A; Gideon v. Wainwright',
      title: 'Due Process and the Rights of the Accused',
      minutes: 8,
      summary:
        'Procedural due process requires fair, non-arbitrary procedures before government takes life, liberty or property. ' +
        'The accused have rights to a lawyer, a speedy public trial and an impartial jury; Gideon v. Wainwright extended the ' +
        'right to counsel to state felony trials, and the exclusionary rule keeps illegally seized evidence out of court.',
      body: String.raw`### Due process
The **Fifth Amendment**'s due process clause limits the national government; the **Fourteenth**'s limits the states. **Procedural due process** means government must use fair, non-arbitrary methods before taking someone's life, liberty or property.

These protections are not absolute. Government interests such as public safety can justify some limits.

### Gideon v. Wainwright (1963)
- **Facts**: Clarence Earl Gideon was charged in Florida with breaking into a pool hall, a felony. He couldn't afford a lawyer, the court refused to appoint one, and he was convicted.
- **Holding**: The Sixth Amendment right to counsel applies to the states through the Fourteenth Amendment. States must provide a lawyer to felony defendants who cannot pay.

### Other protections of the accused
- **Miranda rule** (Miranda v. Arizona, 1966): before custodial questioning, police must tell suspects of their right to stay silent and to a lawyer. A **public safety exception** lets some unwarned answers be used when police need them to deal with an immediate danger.
- **Exclusionary rule**: evidence seized in violation of the Fourth Amendment can't be used against the suspect in a criminal trial (applied to states in Mapp v. Ohio, 1961).
- **Trial rights**: a lawyer, a speedy and public trial, and an impartial jury.
- **Cell phones**: police generally need a warrant to search the phone of someone they arrest (Riley v. California, 2014).
- **Metadata**: the Patriot Act (2001) was used to justify bulk collection of phone records; the USA Freedom Act (2015) ended that bulk collection, requiring specific requests instead.`,
      precheck: {
        question: 'What did Gideon v. Wainwright (1963) require?',
        choices: [
          'States must provide a lawyer to felony defendants who cannot afford one',
          'Police must read suspects their rights before questioning',
          'Illegally seized evidence cannot be used in state courts',
          'Defendants may refuse to testify against themselves',
        ],
        answer: 0,
        explanations: [
          'Correct. It applied the Sixth Amendment right to counsel to the states.',
          'Incorrect. That is the Miranda rule (1966).',
          'Incorrect. That is the exclusionary rule as applied in Mapp v. Ohio (1961).',
          'Incorrect. That is the Fifth Amendment protection against self-incrimination.',
        ],
      },
      checkpoints: [
        {
          question: 'Police search a suspect\'s home without a warrant and find stolen goods. Under the exclusionary rule, what happens to the evidence?',
          choices: [
            'It generally cannot be used against the suspect at trial',
            'It can be used because the goods were stolen',
            'It is sent to a grand jury to decide',
            'The suspect must be released and cannot be charged',
          ],
          answer: 0,
          explanations: [
            'Correct. Evidence seized in violation of the Fourth Amendment is excluded from the prosecution\'s case.',
            'Incorrect. What the evidence shows doesn\'t cure an illegal search.',
            'Incorrect. The exclusionary rule is applied by the trial court.',
            'Incorrect. Only the tainted evidence is excluded; charges can go ahead on other evidence.',
          ],
        },
        {
          question: 'Police arrest a man and, without a warrant, read the texts on his phone. Which case most directly says this search needed a warrant?',
          choices: ['Riley v. California', 'Gideon v. Wainwright', 'McDonald v. Chicago', 'Tinker v. Des Moines'],
          answer: 0,
          explanations: [
            'Correct. Riley (2014) held that police generally need a warrant to search a cell phone seized during an arrest.',
            'Incorrect. Gideon is about the right to a lawyer.',
            'Incorrect. McDonald is about the Second Amendment.',
            'Incorrect. Tinker is about student speech.',
          ],
        },
      ],
      revisit:
        'Procedural due process: fair procedures (5th feds, 14th states). Gideon: states must give poor felony defendants a lawyer. ' +
        'Miranda warnings (public safety exception). Exclusionary rule (Mapp). Riley: warrant for phones. USA Freedom Act ended bulk metadata.',
    },
    {
      id: '3.9',
      ced: 'LO 3.9.A',
      title: 'Due Process and the Right to Privacy',
      minutes: 6,
      summary:
        'The Court has recognized some rights the Constitution doesn\'t list, using substantive due process. Griswold v. ' +
        'Connecticut found a right to privacy; Roe v. Wade extended it to abortion; Dobbs v. Jackson Women\'s Health ' +
        'Organization overturned Roe and left abortion to legislatures.',
      body: String.raw`### Unenumerated rights
Some rights aren't written in the Constitution. Defenders argue they exist because:
- several amendments **assume** them (the Third and Fourth protect the home, the Fifth protects against self-incrimination), or
- the **Ninth Amendment** says listing some rights doesn't deny others.

### Substantive due process
**Procedural** due process asks whether government used fair procedures. **Substantive** due process asks whether a law is an arbitrary infringement on a fundamental right, however fair the procedures.

### Privacy cases
- **Griswold v. Connecticut (1965)**: struck down a state ban on contraceptives for married couples; the due process clause protects a right of privacy.
- **Roe v. Wade (1973)**: extended the privacy right to abortion.
- **Dobbs v. Jackson Women's Health Organization (2022)**: overturned Roe, holding that the Constitution does not confer a right to abortion and leaving its regulation to legislatures.

Which actions the right to privacy protects is still debated. Dobbs is also a reminder that the Court can overturn its own precedents.`,
      precheck: {
        question: 'What did Dobbs v. Jackson Women\'s Health Organization (2022) hold?',
        choices: [
          'The Constitution does not confer a right to abortion, so legislatures may regulate it',
          'The right to privacy protects abortion in every state',
          'States may ban contraceptives for married couples',
          'Abortion is regulated only by Congress',
        ],
        answer: 0,
        explanations: [
          'Correct. Dobbs overturned Roe and returned the issue to elected legislatures.',
          'Incorrect. That describes Roe v. Wade, which Dobbs overturned.',
          'Incorrect. Griswold struck down such bans, and Dobbs did not revisit it.',
          'Incorrect. Dobbs left regulation to legislatures, mainly state ones.',
        ],
      },
      checkpoints: [
        {
          question: 'Which argument supports the existence of rights not listed in the Constitution?',
          choices: [
            'The Ninth Amendment says listing some rights does not deny others retained by the people',
            'The Tenth Amendment gives Congress all powers not listed',
            'The supremacy clause makes unlisted rights part of federal law',
            'Article I lists the right to privacy',
          ],
          answer: 0,
          explanations: [
            'Correct. That is the textual argument for unenumerated rights.',
            'Incorrect. The Tenth reserves unlisted powers to the states or people, not to Congress.',
            'Incorrect. Supremacy is about conflicts between federal and state law.',
            'Incorrect. No article names a right to privacy.',
          ],
        },
      ],
      revisit:
        'Unenumerated rights: implied by several amendments, or the 9th Amendment. Substantive due process = is the law itself arbitrary. ' +
        'Griswold (1965) privacy → Roe (1973) abortion → Dobbs (2022) overturned Roe, left to legislatures.',
    },
    {
      id: '3.10–3.11',
      ced: 'LO 3.10.A, 3.11.A; "Letter from a Birmingham Jail"; Brown v. Board of Education',
      title: 'Social Movements and the Government\'s Response',
      minutes: 9,
      summary:
        'The equal protection clause has inspired social movements, from the civil rights movement to the women\'s rights ' +
        'movement. Government responded through court rulings such as Brown v. Board of Education and through laws: the Civil ' +
        'Rights Act of 1964, the Voting Rights Act of 1965 and Title IX.',
      body: String.raw`### Equal protection
The Fourteenth Amendment says no state may deny any person **equal protection of the laws**. With due process and acts of Congress, it protects against discrimination by race, national origin, religion and sex.

### Movements it motivated
- **The civil rights movement** of the 1960s, and Dr. Martin Luther King Jr.'s **"Letter from a Birmingham Jail"** (1963).
- **The women's rights movement**, including the National Organization for Women (founded 1966).
- **The pro-life and pro-choice movements**, on opposite sides of abortion.
- Advocacy for **LGBTQ rights**.

### "Letter from a Birmingham Jail" (required document)
King wrote it from jail after leading protests in Birmingham, Alabama, answering white clergymen who had called the protests "unwise and untimely." His argument, in summary:
- People have a moral duty to **disobey unjust laws**, and an unjust law is one that degrades people or that a majority imposes on a minority that had no say in making it.
- **Nonviolent direct action** creates tension that forces a community to negotiate.
- Those who break unjust laws must do it **openly and accept the penalty**.
- Waiting, as moderates urged, meant justice delayed, and he was more troubled by moderates who preferred order to justice than by open opponents.

On the exam, connect it to **equal protection** and to how movements pressure government.

### How government responded
- **Courts**: Brown v. Board of Education (1954).
- **Civil Rights Act of 1964**: bans discrimination in public places, provides for integrating schools and public facilities, and outlaws employment discrimination.
- **Voting Rights Act of 1965**: prohibits racial discrimination in voting.
- **Title IX (1972)**: bans sex discrimination in education programs that receive federal money, which opened school sports to women.

### Brown v. Board of Education (1954)
- **Facts**: Black children, including Linda Brown in Topeka, Kansas, were assigned to segregated schools.
- **Holding**: Race-based school segregation violates the equal protection clause. Separate educational facilities are inherently unequal, overturning "separate but equal" (Plessy v. Ferguson, 1896) in public education.`,
      precheck: {
        question: 'Which constitutional provision did Brown v. Board of Education (1954) rely on to end legal school segregation?',
        choices: [
          'The equal protection clause of the Fourteenth Amendment',
          'The free exercise clause of the First Amendment',
          'The Thirteenth Amendment\'s ban on slavery',
          'The Fifteenth Amendment\'s protection of voting',
        ],
        answer: 0,
        explanations: [
          'Correct. Segregated schools denied Black students equal protection of the laws.',
          'Incorrect. Brown was not about religion.',
          'Incorrect. The Thirteenth abolished slavery; Brown rested on equal protection.',
          'Incorrect. The Fifteenth concerns voting, not schools.',
        ],
      },
      checkpoints: [
        {
          question: 'In "Letter from a Birmingham Jail," how does King justify breaking certain laws?',
          choices: [
            'People have a moral duty to disobey unjust laws, openly and accepting the penalty',
            'Any law a person disagrees with may be ignored in private',
            'Laws passed by states do not bind citizens',
            'Courts had already struck down every segregation law',
          ],
          answer: 0,
          explanations: [
            'Correct. He distinguishes just from unjust laws and insists on open, nonviolent disobedience.',
            'Incorrect. He rejects secret or casual law-breaking; it must be open and accept the penalty.',
            'Incorrect. He accepts the duty to obey just laws, state or federal.',
            'Incorrect. Segregation laws were still enforced in Birmingham in 1963; that was his point.',
          ],
        },
        {
          question: 'A woman is fired because of her sex, and a high school offers sports only to boys. Which laws address these, in order?',
          choices: [
            'The Civil Rights Act of 1964 (Title VII) and Title IX',
            'The Voting Rights Act of 1965 and the Civil Rights Act of 1964',
            'Title IX and the Voting Rights Act of 1965',
            'The Fourteenth Amendment and the Second Amendment',
          ],
          answer: 0,
          explanations: [
            'Correct. Title VII covers employment discrimination; Title IX covers sex discrimination in federally funded education.',
            'Incorrect. The Voting Rights Act is about voting.',
            'Incorrect. The order is reversed, and the Voting Rights Act doesn\'t cover school sports.',
            'Incorrect. The Second Amendment is about arms; these are statutes.',
          ],
        },
      ],
      revisit:
        'Equal protection (14th) motivated movements: civil rights (King\'s Letter: duty to disobey unjust laws, nonviolently and openly), ' +
        'NOW/women\'s rights, pro-life/pro-choice. Responses: Brown (1954), Civil Rights Act 1964, Voting Rights Act 1965, Title IX 1972.',
    },
    {
      id: '3.12–3.13',
      ced: 'LO 3.12.A, 3.13.A',
      title: 'Minority Rights, Majority Rule, and Affirmative Action',
      minutes: 8,
      summary:
        'Government has sometimes restricted minority rights (separate but equal) and sometimes protected them (the Thirteenth ' +
        'Amendment, Brown). The Court has also limited race-based districting and debated whether affirmative action is ' +
        'consistent with equal protection.',
      body: String.raw`### Restricted, then protected
- **Emancipation Proclamation (1863)**: freed enslaved people in the states in rebellion. The **Thirteenth Amendment (1865)** abolished slavery everywhere.
- **Separate but equal**: state laws, upheld in Plessy v. Ferguson (1896), barred African Americans from the same restaurants, hotels and schools as white Americans.
- **Brown v. Board (1954)**: race-based school segregation violates equal protection.
- **Shaw v. Reno (1993)**: voters may challenge majority-minority districts when race is the only factor used to draw them, upholding the rights of the majority under equal protection.

### Affirmative action
Policies meant to address disparities in jobs and schooling related to race, ethnicity, gender, disability and age. The Court's debate is whether race-conscious policies are allowed by the equal protection clause.
- **Regents of the University of California v. Bakke (1978)**: racial quotas are unconstitutional, but race may be one factor in admissions.
- **Gratz v. Bollinger (2003)**: struck down a point system that gave automatic points for race.
- **Grutter v. Bollinger (2003)**: upheld a law school's individualized, holistic consideration of race.
- **Students for Fair Admissions v. Harvard (2023)**: ended race-conscious college admissions, holding that Harvard's and the University of North Carolina's programs violated equal protection (and the Civil Rights Act's Title VI).

The thread: the Court has repeatedly asked whether treating people differently by race to remedy discrimination is itself a denial of equal protection.`,
      blocks: [
        {
          type: 'flashcards',
          cards: [
            { front: 'Engel v. Vitale (1962)', back: 'School-sponsored prayer, even voluntary, violates the establishment clause.' },
            { front: 'Wisconsin v. Yoder (1972)', back: 'Forcing Amish children to attend school past eighth grade violates the free exercise clause.' },
            { front: 'Schenck v. United States (1919)', back: 'Speech creating a "clear and present danger" (draft-resistance leaflets in wartime) is not protected.' },
            { front: 'Tinker v. Des Moines (1969)', back: 'Students\' black armbands protesting the Vietnam War were protected symbolic speech; no substantial disruption.' },
            { front: 'New York Times Co. v. United States (1971)', back: 'Pentagon Papers: a heavy presumption against prior restraint, even for national security.' },
            { front: 'McDonald v. Chicago (2010)', back: 'The Second Amendment right to keep and bear arms for self-defense applies to the states.' },
            { front: 'Gideon v. Wainwright (1963)', back: 'States must provide a lawyer to felony defendants who cannot afford one (Sixth via Fourteenth).' },
            { front: 'Brown v. Board of Education (1954)', back: 'Race-based school segregation violates the equal protection clause; overturned separate but equal in schools.' },
          ],
        },
      ],
      precheck: {
        question: 'What did Shaw v. Reno (1993) hold about majority-minority districts?',
        choices: [
          'Voters may challenge them under equal protection when race is the only factor used to draw them',
          'States must draw them wherever possible',
          'Redistricting is a political question courts cannot hear',
          'They violate the Fifteenth Amendment in every case',
        ],
        answer: 0,
        explanations: [
          'Correct. Districts drawn only by race can be challenged under the equal protection clause.',
          'Incorrect. Shaw limited such districts; it did not require them.',
          'Incorrect. Baker v. Carr (1962) held that courts can hear redistricting cases.',
          'Incorrect. Shaw rested on equal protection and did not ban all such districts.',
        ],
      },
      checkpoints: [
        {
          question: 'Which pair of cases shows the Court first allowing, then ending, race-conscious college admissions?',
          choices: [
            'Grutter v. Bollinger (2003) and Students for Fair Admissions v. Harvard (2023)',
            'Brown v. Board (1954) and Plessy v. Ferguson (1896)',
            'Engel v. Vitale (1962) and Wisconsin v. Yoder (1972)',
            'Gratz v. Bollinger (2003) and Bakke (1978)',
          ],
          answer: 0,
          explanations: [
            'Correct. Grutter upheld holistic consideration of race; SFFA ended race-conscious admissions.',
            'Incorrect. These are about segregation, and Plessy came first.',
            'Incorrect. These are religion cases.',
            'Incorrect. Gratz struck down a point system, and Bakke came first, so the order and direction are wrong.',
          ],
        },
      ],
      revisit:
        'Restricted (Plessy, separate but equal) vs protected (13th Amendment, Brown). Shaw v. Reno: race-only districts can be ' +
        'challenged. Affirmative action: Bakke (no quotas, race a factor), Gratz (no points), Grutter (holistic OK), SFFA 2023 (ended).',
    },
  ],
};

export default pack;
