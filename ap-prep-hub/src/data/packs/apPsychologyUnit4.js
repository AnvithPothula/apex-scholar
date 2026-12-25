/**
 * AP Psychology Unit 4: Social Psychology and Personality — study pack.
 *
 * Written against the AP Psychology CED (2024, topics 4.1–4.7), leaving out
 * what its exclusion statements name: psychosexual stages, Maslow's hierarchy
 * and the specific names of theories of emotion. Topic 4.3 is split in two
 * because it is by far the longest. Dan McCreary's Psychology has no
 * MicroSims for this unit, so nothing is adapted. Two Apex simulations:
 * classic-studies-lab (published results of Asch, Milgram, and Darley and
 * Latané) and arousal-lab (an idealized Yerkes-Dodson curve).
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const sort = (title, buckets, items) => ({
  type: 'sim',
  sim: 'sort-buckets',
  props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) },
});

const pack = {
  slug: 'ap-psychology/unit-4',
  subject: 'AP Psychology',
  unit: 'Unit 4: Social Psychology and Personality',
  examWeight: '15–25% of the exam',
  intro:
    'How other people change what we think and do, what makes each person different, and what drives us. The exam gives you a short ' +
    'story and asks for the exact term, so this pack spends most of its time on terms that are easy to mix up.',
  sections: [
    {
      id: '4.1',
      ced: '4.1.A–C',
      title: 'Attribution and Person Perception',
      minutes: 9,
      summary:
        'An attribution is how you explain behavior: by the person (dispositional) or by the circumstances (situational). We make predictable mistakes. Locus of control is who you think controls your life. Mere exposure, self-fulfilling prophecy and social comparison shape how we see people.',
      body: R`### Two kinds of explanation
Someone is late to meet you. Why?
- **Dispositional attribution:** something about **them**. "They're careless."
- **Situational attribution:** something about the **circumstances**. "The bus broke down."

### Three biases
| Bias | What people do |
|---|---|
| **Fundamental attribution error** | Explain **other people's** behavior by personality, and ignore the situation |
| **Actor/observer bias** | Explain **my** behavior by the situation, but **yours** by personality |
| **Self-serving bias** | Take credit for **my successes**, and blame the situation for **my failures** |

**How to choose:** Is it only about someone else? Fundamental attribution error. Does it compare me with others? Actor/observer. Is it about success and failure? Self-serving.

### Explanatory style and locus of control
- **Explanatory style** is your usual pattern. An **optimistic** person sees a bad grade as one bad day. A **pessimistic** person sees it as proof that they always fail.
- **Internal locus of control:** I control what happens to me.
- **External locus of control:** luck, fate or other people control it.

### How we see people
- **Mere exposure effect:** we like something more after seeing it many times.
- **Self-fulfilling prophecy:** I expect you to be unfriendly, so I act cold, so you **become** unfriendly.
- **Social comparison:** we judge ourselves against others. **Upward** is with someone better off. **Downward** is with someone worse off.
- **Relative deprivation:** feeling poor because the people around you have more, whatever you actually have.`,
      blocks: [
        sort('Dispositional or situational?', ['Dispositional', 'Situational'], [
          ['“She failed because she’s lazy.”', 0, 'Laziness is a quality of the person.'],
          ['“He yelled because he had a terrible day.”', 1, 'The day is a circumstance.'],
          ['“I won because I’m talented.”', 0, 'Talent is an internal quality.'],
          ['“They were quiet because the room was full of strangers.”', 1, 'The room explains the behavior.'],
          ['“She gave money because she’s generous.”', 0, 'Generosity is a personality trait.'],
          ['“I was late because of traffic.”', 1, 'Traffic is outside the person.'],
        ]),
      ],
      precheck: {
        question: 'A driver cuts you off, and you think, “What a rude person.” You don’t consider that there might be an emergency. What is this?',
        choices: ['Fundamental attribution error', 'Self-serving bias', 'Mere exposure effect', 'External locus of control'],
        answer: 0,
        explanations: [
          'Correct. You explained someone else’s behavior by personality and ignored the situation.',
          'Incorrect. That is about your own successes and failures.',
          'Incorrect. That is about liking what is familiar.',
          'Incorrect. That is a belief about who controls your own life.',
        ],
      },
      checkpoints: [
        {
          question: 'Priya says that she got an A because she’s smart, and a D because the test was unfair. Which bias is this?',
          choices: ['Self-serving bias', 'Actor/observer bias', 'Fundamental attribution error', 'Ingroup bias'],
          answer: 0,
          explanations: [
            'Correct. She takes credit for success and blames the situation for failure.',
            'Incorrect. That compares explanations of your own behavior with explanations of someone else’s.',
            'Incorrect. That is about judging other people.',
            'Incorrect. That is about favoring your own group.',
          ],
        },
        {
          question: 'A teacher is told that some randomly chosen students are gifted. The teacher gives them more help, and their scores rise. What does this show?',
          choices: ['Self-fulfilling prophecy', 'Downward social comparison', 'Mere exposure effect', 'Relative deprivation'],
          answer: 0,
          explanations: [
            'Correct. The teacher’s belief changed the teacher’s behavior, and that made the belief come true.',
            'Incorrect. Nobody compares themselves with someone worse off.',
            'Incorrect. The effect came from extra help, not from repeated exposure.',
            'Incorrect. Nobody feels worse off than others.',
          ],
        },
      ],
      revisit: 'Dispositional: the person. Situational: the circumstances. FAE: others only. Actor/observer: me vs. you. Self-serving: success vs. failure. Internal locus: I control it. Upward comparison: better off.',
    },
    {
      id: '4.2',
      ced: '4.2.A–B',
      title: 'Attitudes and How They Change',
      minutes: 7,
      summary:
        'A stereotype is a belief about a group. Prejudice is an attitude. Discrimination is an action. Implicit attitudes can be outside your awareness. Belief perseverance keeps a belief alive against the evidence. Cognitive dissonance is the discomfort when actions and attitudes conflict.',
      body: R`### Belief, attitude, action
| Term | What it is | Example |
|---|---|---|
| **Stereotype** | A **belief** about a whole group | "Teenagers are careless." |
| **Prejudice** | A negative **attitude** | Disliking teenagers |
| **Discrimination** | A **behavior** | Refusing to hire them |

Stereotypes save mental effort, or **cognitive load**. That is why they're common, even when they're wrong.

### Implicit attitudes
An **implicit attitude** is one that you may not know you have, or won't admit. Four examples:
- **Just-world phenomenon:** believing that people get what they deserve. "She must have done something to get robbed."
- **Out-group homogeneity bias:** "They're all the same, but **we** are all different."
- **In-group bias:** favoring your own group.
- **Ethnocentrism:** judging other cultures by the standards of your own.

### When beliefs don't change
**Belief perseverance** means keeping a belief even after the evidence against it is clear. **Confirmation bias** helps: you look only for evidence that agrees with you.

### Cognitive dissonance
When your **actions** and **attitudes** conflict, you feel uncomfortable. You reduce that by changing one of them.

Example: you think that vaping is harmful, but you vape. You could **stop** (change the action), or decide "it's not that bad" (change the attitude). Changing the attitude is often easier.`,
      blocks: [
        sort('Which one is it?', ['Stereotype', 'Prejudice', 'Discrimination'], [
          ['Believing that all artists are disorganized', 0, 'It is a general belief about a group.'],
          ['Feeling hostile toward people from another town', 1, 'It is a negative attitude.'],
          ['Paying a worker less because of their religion', 2, 'It is an unfair action.'],
          ['Assuming that every athlete gets bad grades', 0, 'It is a belief about a whole group.'],
          ['Refusing to rent an apartment to an older couple', 2, 'It is a behavior.'],
          ['Disliking someone as soon as you hear their accent', 1, 'It is a feeling, and no action has happened yet.'],
        ]),
      ],
      precheck: {
        question: 'Someone who cares about the climate flies every month. They feel uneasy about it. What is the uneasy feeling?',
        choices: ['Cognitive dissonance', 'Belief perseverance', 'Just-world phenomenon', 'Ethnocentrism'],
        answer: 0,
        explanations: [
          'Correct. Their action conflicts with their attitude.',
          'Incorrect. That is keeping a belief against the evidence.',
          'Incorrect. That is believing that people get what they deserve.',
          'Incorrect. That is judging other cultures by your own.',
        ],
      },
      checkpoints: [
        {
          question: 'A fan says, “Fans of the other team are all rude. Our fans are all kinds of people.” What is the first sentence an example of?',
          choices: ['Out-group homogeneity bias', 'Cognitive dissonance', 'Just-world phenomenon', 'Belief perseverance'],
          answer: 0,
          explanations: [
            'Correct. The other group seems all the same.',
            'Incorrect. No action conflicts with an attitude.',
            'Incorrect. Nobody is said to deserve what happened.',
            'Incorrect. No evidence against the belief is mentioned.',
          ],
        },
        {
          question: 'After an hour of boring work for no pay, volunteers say that the task was interesting. What best explains this?',
          choices: [
            'They changed their attitude to match what they did',
            'They saw the task many times and began to like it',
            'They blamed the situation for their failure',
            'They followed the orders of an authority',
          ],
          answer: 0,
          explanations: [
            'Correct. “I did it for nothing” conflicts with “it was boring.” Calling it interesting reduces the dissonance.',
            'Incorrect. That would be mere exposure, and it doesn’t explain why unpaid work matters.',
            'Incorrect. Nobody failed.',
            'Incorrect. The question is about their attitude afterward, not about obedience.',
          ],
        },
      ],
      revisit: 'Stereotype = belief, prejudice = attitude, discrimination = action. Just-world: people get what they deserve. Belief perseverance: keep it against evidence. Dissonance: action vs. attitude; change one.',
    },
    {
      id: '4.3a',
      ced: '4.3.A',
      title: 'Social Influence: Norms, Persuasion, Conformity, Obedience',
      minutes: 10,
      summary:
        'We follow others to fit in (normative influence) or because we think they know better (informational influence). Persuasion takes the central route, through arguments, or the peripheral route, through cues. Conformity is matching a group. Obedience is following an authority.',
      body: R`### Why we go along
- **Social norms** are the rules and roles that a society expects.
- **Normative social influence:** I go along **to be liked** or to avoid rejection.
- **Informational social influence:** I go along because I think that they're **right**.

**Test:** in private, would they still agree? If yes, it's informational.

### Two routes to persuasion
| **Elaboration likelihood model** | Central route | Peripheral route |
|---|---|---|
| Uses | Facts and arguments | Looks, fame, music, mood |
| Works when people | Are **interested** and thinking | Are distracted or don't care |
| Lasts | Longer | A shorter time |

The **halo effect** is a peripheral route: one good quality, such as good looks, makes us think that everything about the person is good.

### Two ways to ask
- **Foot-in-the-door:** a **small** request first, then a bigger one.
- **Door-in-the-face:** a **huge** request first. They refuse, so the real one seems small.

### Conformity and obedience
**Conformity** is changing to match a **group**. It's stronger when the group agrees completely, has at least three people, and can hear your answer.

**Obedience** is following an **authority's** orders. It's stronger when the authority is nearby and respected, and the victim is out of sight.

Both drop sharply when **one other person refuses**. Guess each result before you look.`,
      blocks: [{ type: 'sim', sim: 'classic-studies-lab' }],
      precheck: {
        question: 'A tourist doesn’t know which side of the escalator to stand on, so they copy the locals. What is this?',
        choices: ['Informational social influence', 'Normative social influence', 'Obedience', 'Door-in-the-face'],
        answer: 0,
        explanations: [
          'Correct. They copy others because they think the others know what is right.',
          'Incorrect. That is about being liked or avoiding rejection.',
          'Incorrect. No authority gave an order.',
          'Incorrect. Nobody made a request.',
        ],
      },
      checkpoints: [
        {
          question: 'A charity asks you to sign a petition. A week later, it asks for a 50-dollar donation. Which technique is this?',
          choices: ['Foot-in-the-door', 'Door-in-the-face', 'Central route', 'Halo effect'],
          answer: 0,
          explanations: [
            'Correct. A small request comes first, and then a larger one.',
            'Incorrect. That starts with a request so large that people refuse.',
            'Incorrect. No strong arguments are mentioned.',
            'Incorrect. Nobody is judged by one good quality.',
          ],
        },
        {
          question: 'In a study like Asch’s, which change would lower conformity the most?',
          choices: [
            'One actor gives the correct answer',
            'The group grows from three to six actors',
            'Everyone answers out loud',
            'All the actors agree',
          ],
          answer: 0,
          explanations: [
            'Correct. A single ally breaks the group’s agreement.',
            'Incorrect. Extra people beyond three add little, and they don’t lower it.',
            'Incorrect. Public answers raise conformity.',
            'Incorrect. Full agreement raises conformity.',
          ],
        },
      ],
      revisit: 'Normative: to fit in. Informational: they must be right. Central: arguments. Peripheral: looks, fame. Foot = small first. Door = huge first. Conformity: group. Obedience: authority. One dissenter lowers both.',
    },
    {
      id: '4.3b',
      ced: '4.3.B–C',
      title: 'Groups, Work and Helping',
      minutes: 9,
      summary:
        'Groups can push opinions to extremes, silence doubts, hide laziness and make people lose their sense of self. Shared goals bring groups together. People help because of norms of reciprocity and responsibility, but less often when others are present.',
      body: R`### What groups do to us
| Term | What happens |
|---|---|
| **Group polarization** | People who agree talk, and their view gets **more extreme** |
| **Groupthink** | Wanting harmony stops people from voicing **doubts**, so the group decides badly |
| **Diffusion of responsibility** | Everyone thinks that **someone else** will act |
| **Social loafing** | People work **less hard** in a group than alone |
| **Deindividuation** | People lose **self-awareness and restraint** in a crowd or behind a mask |
| **Social facilitation** | An audience **improves** performance on easy or practiced tasks |

**Loafing or facilitation?** Is your own work visible? If people are watching **you**, it's facilitation. If your effort is hidden in the group's, it's loafing.

### More about "us"
- **False consensus effect:** thinking that more people agree with you than really do.
- **Individualist** cultures put personal goals first. **Collectivist** cultures put the group first. **Multiculturalism** values many cultures in one society.
- **Superordinate goals** need everyone's help, so they bring rival groups together and reduce stereotyping.
- **Social trap:** each person does what's best for them, and the whole group loses. Overfishing is one example.

### At work
**Industrial-organizational (I/O) psychologists** study management, working relationships and how people feel about work, including **burnout**.

### Why we help
- **Altruism:** helping without expecting anything back.
- **Social reciprocity norm:** help people who have helped you.
- **Social responsibility norm:** help people who need it, even if they can't pay you back.
- **Bystander effect:** the more people are present, the **less** likely any one person is to help. They may not notice, may not see it as an emergency, or may not feel responsible.`,
      blocks: [
        sort('What is the group doing?', ['Group polarization', 'Groupthink', 'Social loafing', 'Deindividuation'], [
          ['A committee member sees a flaw in the plan but keeps quiet', 1, 'Keeping the peace matters more than the best decision.'],
          ['In a six-person project, one student stops doing any work', 2, 'Individual effort is hidden, so it drops.'],
          ['Masked fans break windows after a game', 3, 'Being anonymous lowers self-restraint.'],
          ['Mild critics of a law talk together and become strongly against it', 0, 'Their shared opinion becomes more extreme.'],
          ['People clap more softly in a crowd than alone', 2, 'Nobody can tell who claps less.'],
          ['An online group that likes a theory becomes totally certain of it', 0, 'Discussion with people who agree strengthens the view.'],
        ]),
      ],
      precheck: {
        question: 'A person faints on a crowded street, and nobody calls for help. What best explains this?',
        choices: ['Diffusion of responsibility', 'Social facilitation', 'Superordinate goals', 'False consensus effect'],
        answer: 0,
        explanations: [
          'Correct. Everyone thinks that someone else will call.',
          'Incorrect. That is better performance in front of others.',
          'Incorrect. Those bring groups together.',
          'Incorrect. That is overestimating how many people agree with you.',
        ],
      },
      checkpoints: [
        {
          question: 'Two rival teams stop fighting when they must work together to put out a fire. What brought them together?',
          choices: ['A superordinate goal', 'A social trap', 'Deindividuation', 'Group polarization'],
          answer: 0,
          explanations: [
            'Correct. Neither team could reach the goal alone.',
            'Incorrect. That is when selfish choices hurt the group.',
            'Incorrect. That is losing self-awareness in a crowd.',
            'Incorrect. That makes opinions more extreme.',
          ],
        },
        {
          question: 'A beginner at pool misses more shots when people watch. An expert makes more. What does this show?',
          choices: [
            'An audience helps with practiced tasks and hurts with new ones',
            'An audience always improves performance',
            'People work less hard in groups',
            'Beginners conform more than experts do',
          ],
          answer: 0,
          explanations: [
            'Correct. Social facilitation depends on how well you know the task.',
            'Incorrect. The beginner got worse.',
            'Incorrect. Each player’s own shots are visible, so this isn’t loafing.',
            'Incorrect. Nobody is matching a group.',
          ],
        },
      ],
      revisit: 'Polarization: more extreme. Groupthink: doubts hidden. Loafing: effort hidden. Deindividuation: self lost. Facilitation: audience + easy task. Superordinate goals unite. Bystander effect: more people, less help.',
    },
    {
      id: '4.4',
      ced: '4.4.A–B',
      title: 'Psychodynamic and Humanistic Theories',
      minutes: 8,
      summary:
        'Psychodynamic theory says that unconscious processes drive personality, and that defense mechanisms protect the ego. It uses projective tests. Humanistic theory says that people grow toward their full potential when they get unconditional regard.',
      body: R`### The psychodynamic view
Personality comes from **unconscious** processes. **Ego defense mechanisms** protect us from threatening thoughts, **without our knowing it**.

| Defense | What it does | Example |
|---|---|---|
| **Denial** | Refuses to accept the facts | "I'm not addicted." |
| **Displacement** | Moves a feeling to a **safer target** | Angry at the boss, yells at the dog |
| **Projection** | Sees **my** feeling in **you** | A jealous person says that you're jealous |
| **Rationalization** | Finds a **good excuse** | "I didn't want that job anyway." |
| **Reaction formation** | Shows the **opposite** | Very sweet to someone they hate |
| **Regression** | Acts **younger** | An adult has a tantrum |
| **Repression** | **Pushes out** a memory | Can't recall a trauma |
| **Sublimation** | Turns it into something **useful** | Anger goes into boxing |

**Assessment:** **projective tests** show an unclear picture, such as an inkblot. What people see is thought to reveal the preconscious and unconscious mind. Critics say that these tests aren't very reliable or valid.

### The humanistic view
People naturally grow toward their best self. This is the **self-actualizing tendency**. What they need is **unconditional positive regard**: acceptance that doesn't depend on what they do.

- Conditional: "I'm proud of you **when** you win."
- Unconditional: "I love you, **whatever** happens."`,
      blocks: [
        sort('Name the defense mechanism', ['Displacement', 'Projection', 'Rationalization', 'Reaction formation'], [
          ['After a fight with a coach, a player slams a locker', 0, 'The anger moves to a safer target.'],
          ['A student who cheats says that everyone else is cheating', 1, 'They see their own fault in others.'],
          ['“I failed because grades don’t matter in real life.”', 2, 'It is a comfortable excuse.'],
          ['Someone who is afraid of a coworker gives them constant compliments', 3, 'The behavior is the opposite of the feeling.'],
          ['“I’m not angry. You’re the one who is angry!”', 1, 'The feeling is assigned to someone else.'],
          ['“The team I didn’t make is terrible anyway.”', 2, 'It explains the disappointment away.'],
        ]),
      ],
      precheck: {
        question: 'A person with aggressive urges becomes a successful surgeon. In psychodynamic theory, which defense is this?',
        choices: ['Sublimation', 'Regression', 'Denial', 'Repression'],
        answer: 0,
        explanations: [
          'Correct. The urge is turned into something useful and accepted.',
          'Incorrect. That is acting younger.',
          'Incorrect. That is refusing to accept the facts.',
          'Incorrect. That is pushing a memory out of awareness.',
        ],
      },
      checkpoints: [
        {
          question: 'A psychologist shows an unclear drawing and asks for a story about it. Which theory does this test come from?',
          choices: ['Psychodynamic', 'Humanistic', 'Trait', 'Social-cognitive'],
          answer: 0,
          explanations: [
            'Correct. Projective tests are meant to reach the unconscious mind.',
            'Incorrect. Humanistic psychologists focus on self-concept and regard.',
            'Incorrect. Trait theorists use personality inventories.',
            'Incorrect. That theory looks at thoughts, behavior and environment.',
          ],
        },
        {
          question: 'A ten-year-old starts sucking their thumb again when their parents divorce. Which defense is this?',
          choices: ['Regression', 'Repression', 'Reaction formation', 'Projection'],
          answer: 0,
          explanations: [
            'Correct. They go back to an earlier behavior.',
            'Incorrect. No memory is pushed out of awareness.',
            'Incorrect. They don’t act the opposite of what they feel.',
            'Incorrect. They don’t see their own feeling in someone else.',
          ],
        },
      ],
      revisit: 'Displacement: safer target. Projection: my feeling in you. Reaction formation: opposite. Regression: younger. Repression: forgotten. Sublimation: useful. Projective tests = psychodynamic. Humanistic: unconditional regard, self-actualizing tendency.',
    },
    {
      id: '4.5',
      ced: '4.5.A–B',
      title: 'Social-Cognitive and Trait Theories',
      minutes: 7,
      summary:
        'Social-cognitive theory says that the person, behavior and environment all affect each other. This is reciprocal determinism. Trait theories describe lasting characteristics. The Big Five are openness, conscientiousness, extraversion, agreeableness and emotional stability.',
      body: R`### Reciprocal determinism
Three things influence **each other**, in both directions:
1. The **person**: thoughts and feelings
2. Their **behavior**
3. Their **environment**

Example: you think of yourself as musical (person), so you practice (behavior), so you're invited to join a band (environment). The band makes you feel even more musical.

**On the exam,** name all three and show **arrows in both directions**. A one-way cause isn't enough.

### Three "self" terms
- **Self-concept:** how you see yourself, alone and in relation to others.
- **Self-efficacy:** "I **can do** this task." It can be high for math and low for singing.
- **Self-esteem:** "I'm a **worthwhile** person." It is a feeling about your overall value.

### Trait theories: the Big Five
A **trait** is a lasting characteristic that leads to typical responses. Remember **OCEAN**.

| Trait | A high score means |
|---|---|
| **Openness** to experience | Curious, likes new things |
| **Conscientiousness** | Organized, reliable |
| **Extraversion** | Outgoing, talkative |
| **Agreeableness** | Kind, trusting |
| **Emotional stability** | Calm. A low score, also called high **neuroticism**, means anxious and moody |

### How traits are measured
**Personality inventories** are long questionnaires. **Factor analysis** is a statistical method that finds which answers go together, and each group of answers becomes one trait.`,
      blocks: [
        sort('Which Big Five trait is high?', ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness'], [
          ['Plans homework two weeks ahead', 1, 'Planning and reliability show conscientiousness.'],
          ['Starts conversations with strangers', 2, 'Being outgoing shows extraversion.'],
          ['Tries unusual food in every new city', 0, 'Liking new experiences shows openness.'],
          ['Gives others the benefit of the doubt', 3, 'Trust and kindness show agreeableness.'],
          ['Never misses a deadline', 1, 'This person is dependable.'],
          ['Feels full of energy after a party', 2, 'Extraverts enjoy being with people.'],
        ]),
      ],
      precheck: {
        question: 'A student is sure that they can solve chemistry problems, but not that they can dance. What differs between the two?',
        choices: ['Self-efficacy', 'Self-esteem', 'Extraversion', 'Locus of control'],
        answer: 0,
        explanations: [
          'Correct. It is confidence about a specific task.',
          'Incorrect. That is a feeling about your overall worth.',
          'Incorrect. That is a trait of outgoing people.',
          'Incorrect. That is about who controls what happens to you.',
        ],
      },
      checkpoints: [
        {
          question: 'Which example best shows reciprocal determinism?',
          choices: [
            'A shy student avoids clubs, so they meet few people, and that makes them feel even shyer',
            'A student is shy because of their genes',
            'A noisy classroom lowers everyone’s scores',
            'A student has an unconscious fear from childhood',
          ],
          answer: 0,
          explanations: [
            'Correct. Person, behavior and environment all affect each other.',
            'Incorrect. That is a one-way biological cause.',
            'Incorrect. That is a one-way effect of the environment.',
            'Incorrect. That is a psychodynamic explanation.',
          ],
        },
        {
          question: 'A researcher finds that people who agree with “I love parties” also agree with “I talk a lot.” Which method groups such items into traits?',
          choices: ['Factor analysis', 'A projective test', 'Random assignment', 'A case study'],
          answer: 0,
          explanations: [
            'Correct. It finds sets of answers that go together.',
            'Incorrect. That uses unclear images.',
            'Incorrect. That puts people into groups in an experiment.',
            'Incorrect. That studies one person or a small group in depth.',
          ],
        },
      ],
      revisit: 'Reciprocal determinism: person ↔ behavior ↔ environment. Efficacy: I can. Esteem: I’m worth it. OCEAN; low emotional stability = anxious. Inventories + factor analysis.',
    },
    {
      id: '4.6',
      ced: '4.6.A–B',
      title: 'Motivation',
      minutes: 9,
      summary:
        'Some theories say that we act to meet body needs (drive reduction) or to reach the best level of arousal. Others stress rewards, choice or new experiences. Hunger mixes hormones, such as ghrelin and leptin, with outside cues.',
      body: R`### Theories of motivation
| Theory | We act in order to |
|---|---|
| **Drive-reduction** | Reduce a need and return to balance (**homeostasis**). Thirsty, so drink |
| **Arousal** | Reach our **best level** of arousal, not too low and not too high |
| **Self-determination** | Follow **intrinsic** (from inside) or **extrinsic** (from outside) motivation |
| **Incentive** | Get a **reward** |
| **Sensation-seeking** | Have **new and varied** experiences |

**Instincts** are inborn, fixed patterns of behavior in many animals. Humans don't seem to have them.

### The Yerkes-Dodson law
Performance is best at a **medium** level of arousal. For **hard** tasks, the best level is **lower**. For **easy** tasks, it's **higher**.

### Lewin's conflicts
- **Approach-approach:** two **good** options.
- **Avoidance-avoidance:** two **bad** options.
- **Approach-avoidance:** **one** option with good and bad sides.

### Four kinds of sensation seeking
**Experience** seeking (new music, travel), **thrill or adventure** seeking (skydiving), **disinhibition** (losing control at a party) and **boredom susceptibility** (hating routine).

### Hunger
- **Ghrelin** makes you hungry. Memory tip: ghrelin, growling stomach.
- **Leptin** tells you that you're full.
- The **hypothalamus** regulates both, with the pituitary gland.
- **Outside cues** matter too: seeing food, the time of day and eating with others.`,
      blocks: [
        { type: 'sim', sim: 'arousal-lab' },
        sort('Which conflict is it?', ['Approach-approach', 'Avoidance-avoidance', 'Approach-avoidance'], [
          ['Choose between two colleges that you love', 0, 'Both options are good.'],
          ['Clean the bathroom or wash the dishes', 1, 'Both options are unpleasant.'],
          ['Want to ask someone out, but fear being rejected', 2, 'One choice has a good side and a bad side.'],
          ['A great job offer means moving away from friends', 2, 'The same choice attracts and repels you.'],
          ['Pick pizza or tacos, your two favorites', 0, 'You win either way.'],
          ['Pay a fine or do community service', 1, 'You want neither.'],
        ]),
      ],
      precheck: {
        question: 'Which hormone makes you feel hungry?',
        choices: ['Ghrelin', 'Leptin', 'Dopamine', 'Melatonin'],
        answer: 0,
        explanations: [
          'Correct. It rises before a meal.',
          'Incorrect. Leptin signals that you’re full.',
          'Incorrect. Dopamine is involved in reward and movement.',
          'Incorrect. Melatonin is involved in sleep.',
        ],
      },
      checkpoints: [
        {
          question: 'A child loves drawing. Their parents start to pay them for each picture. Later, the payments stop, and the child draws less. What changed?',
          choices: [
            'The motivation moved from intrinsic to extrinsic',
            'The motivation moved from extrinsic to intrinsic',
            'The child’s drive to restore homeostasis fell',
            'The child had an approach-approach conflict',
          ],
          answer: 0,
          explanations: [
            'Correct. The reward replaced the child’s own interest.',
            'Incorrect. It began as intrinsic.',
            'Incorrect. Drawing doesn’t restore balance in the body.',
            'Incorrect. The child didn’t choose between two good options.',
          ],
        },
        {
          question: 'According to the Yerkes-Dodson law, when should a student do best on a very hard exam?',
          choices: ['When arousal is fairly low', 'When arousal is as high as possible', 'When arousal is zero', 'Arousal doesn’t matter'],
          answer: 0,
          explanations: [
            'Correct. Hard tasks have a lower best level of arousal.',
            'Incorrect. High arousal hurts performance, most of all on hard tasks.',
            'Incorrect. With no arousal, they wouldn’t pay attention.',
            'Incorrect. The law says that performance depends on arousal.',
          ],
        },
      ],
      revisit: 'Drive-reduction: homeostasis. Arousal: best level, lower for hard tasks. Intrinsic: inside. Extrinsic: outside. Ghrelin = hungry, leptin = full. Approach-avoidance: ONE option, two sides.',
    },
    {
      id: '4.7',
      ced: '4.7.A–B',
      title: 'Emotion',
      minutes: 7,
      summary:
        'Theories of emotion disagree about the order of the body’s reaction, the thought and the feeling. Positive emotions broaden thinking, and negative emotions narrow it. Some emotions appear in many cultures, but display rules decide how they are shown.',
      body: R`### What comes first?
You see a bear. Your heart races, and you feel fear. Theories disagree about the order.

| Idea | Order |
|---|---|
| **One after the other** | The body reacts **first**, and then you feel the emotion |
| **At the same time** | The body's reaction and the feeling happen **together** |
| **Label needed** | The body reacts, you **think about why**, and then you feel the emotion |

You **don't** need the theories' names for the AP Exam. You do need to recognize the ideas.

### Facial feedback
The **facial-feedback hypothesis** says that your **expression** affects your feeling. Smiling could make you a little happier. This supports the idea that the body comes first. Studies have had **mixed results**.

### Broaden and build
- **Positive** emotions **broaden** awareness and lead to new ideas and actions.
- **Negative** emotions **narrow** thinking and action. In fear, you think only about escape.

### Culture and emotion
Six emotions may be common across cultures: **anger, disgust, sadness, happiness, surprise and fear**. The research shows **mixed results**, so don't write that they're proven to be universal.

- **Display rules** say when and how it's acceptable to **show** an emotion.
- **Elicitors** are the events that **cause** an emotion.

Both can differ between cultures, and also by gender, age and social class within one culture.`,
      blocks: [
        sort('Which idea about emotion is it?', ['Body first', 'Same time', 'Label needed'], [
          ['“I’m trembling, so I must be afraid.”', 0, 'The feeling comes from the body’s reaction.'],
          ['The heart pounds and the fear appears at the same moment', 1, 'The two happen together.'],
          ['The heart races. “That’s a bear!” Then comes fear', 2, 'A thought explains the arousal before the feeling.'],
          ['Holding a smile makes people feel a bit happier', 0, 'The expression comes before the feeling.'],
          ['The same racing heart feels like love on a date and fear in an alley', 2, 'The label decides which emotion it is.'],
        ]),
      ],
      precheck: {
        question: 'In one culture, people hide anger in front of older relatives. In another, they show it. What differs?',
        choices: ['Display rules', 'Facial feedback', 'Intrinsic motivation', 'Homeostasis'],
        answer: 0,
        explanations: [
          'Correct. These are rules about when to show an emotion.',
          'Incorrect. That is an expression that affects a feeling.',
          'Incorrect. That is a reason for acting that comes from inside.',
          'Incorrect. That is balance in the body.',
        ],
      },
      checkpoints: [
        {
          question: 'After good news, a designer thinks of many new ideas. Which theory explains this?',
          choices: ['Broaden-and-build', 'Drive-reduction', 'Facial feedback', 'Reciprocal determinism'],
          answer: 0,
          explanations: [
            'Correct. Positive emotions broaden thinking.',
            'Incorrect. That is about meeting physical needs.',
            'Incorrect. The story doesn’t mention an expression.',
            'Incorrect. That is a theory of personality.',
          ],
        },
        {
          question: 'People feel their heart race after a pill. In a room with a happy person, they say that they’re happy. With an angry person, they say that they’re angry. What does this support?',
          choices: [
            'We use the situation to label arousal, and the label shapes the emotion',
            'Each emotion has its own body reaction, and thinking isn’t needed',
            'The six basic emotions are the same in every culture',
            'Negative emotions narrow thinking',
          ],
          answer: 0,
          explanations: [
            'Correct. The arousal was the same, but the label was different.',
            'Incorrect. The same reaction led to different emotions.',
            'Incorrect. The study doesn’t compare cultures.',
            'Incorrect. The study doesn’t measure thinking.',
          ],
        },
      ],
      revisit: 'Orders: body first, same time, or label needed (no names on the exam). Facial feedback: mixed results. Positive broadens, negative narrows. Display rules: how to show it. Elicitors: what causes it.',
    },
  ],
};

export default pack;
