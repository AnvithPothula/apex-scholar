/**
 * AP Psychology Unit 5: Mental and Physical Health — study pack.
 *
 * Written against the AP Psychology CED (2024, topics 5.1–5.5). Topic 5.4 is
 * split in two, and covers only the disorders the CED selects (its exclusion
 * statement limits the exam to those). Uses person-first language. Dan
 * McCreary's Psychology has no MicroSims for this unit, so nothing is
 * adapted. Two Apex simulations, both textbook shapes and not clinical
 * measures: stress-response-lab (general adaptation syndrome) and
 * diathesis-lab (diathesis-stress model).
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
  slug: 'ap-psychology/unit-5',
  subject: 'AP Psychology',
  unit: 'Unit 5: Mental and Physical Health',
  examWeight: '15–25% of the exam',
  intro:
    'How stress affects the body, what helps people do well, how psychologists explain and classify disorders, and how they treat them. ' +
    'If any of this is close to home, talk to an adult you trust. In the US, you can call or text 988 at any time.',
  sections: [
    {
      id: '5.1',
      ced: '5.1.A–D',
      title: 'Health Psychology and Stress',
      minutes: 9,
      summary:
        'Stress raises the risk of illness. Eustress motivates and distress wears you down. The general adaptation syndrome has three stages: alarm, resistance and exhaustion. Problem-focused coping changes the problem. Emotion-focused coping manages your feelings.',
      body: R`### What stress does
**Health psychology** studies how behavior and thoughts affect physical health. Stress is linked to **high blood pressure (hypertension)**, **headaches** and a **weaker immune system**.

- **Eustress** motivates you, like nerves before a game.
- **Distress** wears you down.

Stressors can be **traumatic events** or **daily hassles** that build up. **Adverse childhood experiences (ACEs)**, such as abuse or neglect, can affect health for a whole lifetime.

### General adaptation syndrome (GAS)
| Stage | What happens |
|---|---|
| **1. Alarm** | Fight, flight or freeze. The body gets ready |
| **2. Resistance** | The body confronts the stress and stays on alert |
| **3. Exhaustion** | Resources are spent. The risk of **illness is highest** |

### Tend and befriend
Not everyone fights or flees. Some people **care for themselves and others** and look for **connection**. Research finds this mostly in women.

### Two ways to cope
- **Problem-focused:** work on the **cause**. You're failing math, so you get a tutor.
- **Emotion-focused:** manage your **reaction**. You use deep breathing, meditation or medication.

Problem-focused coping fits problems that you **can** change. Emotion-focused coping helps when you **can't**.`,
      blocks: [
        { type: 'sim', sim: 'stress-response-lab' },
        sort('Which kind of coping is it?', ['Problem-focused', 'Emotion-focused'], [
          ['Make a study plan for a hard test', 0, 'It works on the cause of the stress.'],
          ['Take slow breaths before a speech', 1, 'It calms the reaction.'],
          ['Ask a boss for fewer hours', 0, 'It changes the situation.'],
          ['Meditate after a breakup', 1, 'The breakup can’t be changed, so this manages the feeling.'],
          ['Fix the car that keeps breaking down', 0, 'It removes the stressor.'],
          ['Write about your worries in a journal', 1, 'It helps with the feelings, and the problem stays the same.'],
        ]),
      ],
      precheck: {
        question: 'In which stage of the general adaptation syndrome is a person most likely to get sick?',
        choices: ['Exhaustion', 'Resistance', 'Alarm', 'Eustress'],
        answer: 0,
        explanations: [
          'Correct. The body’s resources are spent.',
          'Incorrect. The body is still coping in this stage.',
          'Incorrect. The body is getting ready to respond.',
          'Incorrect. That is a motivating kind of stress, not a stage.',
        ],
      },
      checkpoints: [
        {
          question: 'After a hurricane, a woman checks on her neighbors and gathers her friends together. Which response to stress is this?',
          choices: ['Tend and befriend', 'Fight or flight', 'Exhaustion', 'Problem-focused coping'],
          answer: 0,
          explanations: [
            'Correct. She cares for others and seeks connection.',
            'Incorrect. She doesn’t confront a threat or escape from it.',
            'Incorrect. That is a stage when resources run out.',
            'Incorrect. She isn’t working on a solution to the damage.',
          ],
        },
        {
          question: 'A runner feels nervous before a race and trains harder because of it. What kind of stress is this?',
          choices: ['Eustress', 'Distress', 'An adverse childhood experience', 'A traumatic stressor'],
          answer: 0,
          explanations: [
            'Correct. The stress motivates the runner.',
            'Incorrect. Distress is debilitating.',
            'Incorrect. ACEs are harmful events in childhood.',
            'Incorrect. A race isn’t a trauma.',
          ],
        },
      ],
      revisit: 'Eustress motivates, distress harms. GAS: alarm → resistance → exhaustion (highest illness risk). Tend-and-befriend: care and connect. Problem-focused: the cause. Emotion-focused: the feeling.',
    },
    {
      id: '5.2',
      ced: '5.2.A–B',
      title: 'Positive Psychology',
      minutes: 5,
      summary:
        'Positive psychology studies what helps people do well: well-being, resilience and positive emotions. Gratitude and using your signature strengths raise well-being. Some people grow after trauma, which is posttraumatic growth.',
      body: R`### A different question
Much of psychology asks, "What goes wrong?" **Positive psychology** asks, "What goes **right**?" It studies **well-being**, **resilience** (recovering from difficulty), positive emotions and psychological health.

### What raises well-being
- **Gratitude.** People who express thanks report higher **subjective well-being**, which is how happy and satisfied they feel.
- **Signature strengths.** People who use their best strengths report being happier.
- **Posttraumatic growth.** After a trauma, some people find new strength, closer relationships or a new purpose. It doesn't mean that the trauma was good.

### Six categories of virtues
| Virtue | Example strength |
|---|---|
| **Wisdom** | Curiosity |
| **Courage** | Honesty |
| **Humanity** | Kindness |
| **Justice** | Fairness |
| **Temperance** | Self-control |
| **Transcendence** | Gratitude, hope |

**Watch the research design.** Many of these studies are **correlational**. If grateful people are happier, gratitude might cause happiness, happiness might cause gratitude, or something else might cause both.`,
      precheck: {
        question: 'What does positive psychology mainly study?',
        choices: [
          'What helps people do well',
          'How to classify disorders',
          'How the brain sends signals',
          'How children learn language',
        ],
        answer: 0,
        explanations: [
          'Correct. It looks at well-being, resilience and strengths.',
          'Incorrect. That is part of clinical psychology.',
          'Incorrect. That is biological psychology.',
          'Incorrect. That is developmental psychology.',
        ],
      },
      checkpoints: [
        {
          question: 'After surviving a serious accident, someone feels closer to family and finds a new purpose. What is this called?',
          choices: ['Posttraumatic growth', 'Posttraumatic stress disorder', 'Distress', 'A signature strength'],
          answer: 0,
          explanations: [
            'Correct. It is a positive change after a trauma.',
            'Incorrect. That involves flashbacks, severe anxiety and similar symptoms.',
            'Incorrect. That is debilitating stress.',
            'Incorrect. That is a personal quality that you use often.',
          ],
        },
        {
          question: 'A survey finds that people who keep a gratitude journal are happier. Which conclusion is justified?',
          choices: [
            'Keeping a journal and happiness are related',
            'Keeping a journal causes happiness',
            'Happiness causes people to keep a journal',
            'Everyone should keep a journal to cure depression',
          ],
          answer: 0,
          explanations: [
            'Correct. A survey shows a correlation, not a cause.',
            'Incorrect. A survey can’t show cause. An experiment with random assignment could.',
            'Incorrect. This is possible, but a survey can’t show it.',
            'Incorrect. The survey says nothing about curing a disorder.',
          ],
        },
      ],
      revisit: 'Studies well-being and resilience. Gratitude and signature strengths ↑ well-being. Virtues: wisdom, courage, humanity, justice, temperance, transcendence. Posttraumatic growth: positive change after trauma.',
    },
    {
      id: '5.3',
      ced: '5.3.A–C',
      title: 'Explaining and Classifying Disorders',
      minutes: 9,
      summary:
        'Psychologists look at dysfunction, distress and deviation from social norms. They classify disorders with the DSM or the ICD. Each perspective finds a different cause. The biopsychosocial model combines them. In the diathesis-stress model, vulnerability plus stress leads to a disorder.',
      body: R`### What makes it a disorder?
Think of three **D**s:
- **Dysfunction:** it gets in the way of daily life.
- **Distress:** the person is suffering.
- **Deviation** from the social norm: it's unusual in that culture.

### Diagnosis
Trained professionals use evidence-based tools.
- The **DSM** comes from the American Psychiatric Association.
- The **ICD** comes from the World Health Organization.

A diagnosis can **help**, because it leads to treatment. It can also **harm**, through **stigma** and through bias such as racism, sexism and ageism.

### Seven explanations
| Perspective | The cause is |
|---|---|
| **Behavioral** | Learned associations |
| **Psychodynamic** | Unconscious thoughts, often from childhood |
| **Humanistic** | Lack of support, or potential that isn't fulfilled |
| **Cognitive** | Harmful thoughts and beliefs |
| **Evolutionary** | Behaviors that lower the chance of survival |
| **Sociocultural** | Harmful social and cultural relationships |
| **Biological** | Genes or the body |

Most psychologists are **eclectic**: they use more than one.

### Two models that combine causes
- **Biopsychosocial model:** any disorder may involve biological, psychological **and** sociocultural factors.
- **Diathesis-stress model:** a **genetic vulnerability** (diathesis) **plus** stressful experiences leads to a disorder.

In the simulation, give two people the same stress and different vulnerability.`,
      blocks: [
        { type: 'sim', sim: 'diathesis-lab' },
        sort('Which perspective is speaking?', ['Behavioral', 'Cognitive', 'Biological', 'Psychodynamic'], [
          ['“The fear of dogs was learned after a bite.”', 0, 'It is a learned association.'],
          ['“She believes that she always fails.”', 1, 'The cause is a harmful belief.'],
          ['“His serotonin levels are unusual.”', 2, 'The cause is in the body.'],
          ['“It comes from a childhood conflict that he isn’t aware of.”', 3, 'The cause is unconscious and began in childhood.'],
          ['“The disorder runs in her family’s genes.”', 2, 'Genes are biological.'],
          ['“He expects the worst from every situation.”', 1, 'The way he thinks is the cause.'],
        ]),
      ],
      precheck: {
        question: 'What does “diathesis” mean in the diathesis-stress model?',
        choices: ['A genetic vulnerability', 'A stressful event', 'A type of therapy', 'A social norm'],
        answer: 0,
        explanations: [
          'Correct. It makes a disorder more likely when stress occurs.',
          'Incorrect. That is the “stress” part.',
          'Incorrect. The model explains causes, not treatment.',
          'Incorrect. Norms are used to define disorders.',
        ],
      },
      checkpoints: [
        {
          question: 'Identical twins share a genetic risk for a disorder. Only the twin who went through a war develops it. Which model explains this best?',
          choices: ['Diathesis-stress', 'Psychodynamic', 'Behavioral', 'Humanistic'],
          answer: 0,
          explanations: [
            'Correct. The vulnerability is the same, but the stress is different.',
            'Incorrect. No unconscious conflict is mentioned.',
            'Incorrect. No learned association is mentioned.',
            'Incorrect. No lack of support or unfulfilled potential is mentioned.',
          ],
        },
        {
          question: 'Someone hears the voice of a dead relative. In their culture, this is a normal part of grief. They are calm and doing well. Why might it not be a disorder?',
          choices: [
            'There is no dysfunction, distress or deviation from the norms of the culture',
            'Hearing a voice is never a symptom',
            'Only the ICD can decide',
            'Disorders have only biological causes',
          ],
          answer: 0,
          explanations: [
            'Correct. None of the three factors is present.',
            'Incorrect. It can be a hallucination in schizophrenia.',
            'Incorrect. The DSM and the ICD are both used, by trained professionals.',
            'Incorrect. Causes can be of many kinds.',
          ],
        },
      ],
      revisit: 'Dysfunction, distress, deviation. DSM: American Psychiatric Association. ICD: WHO. Eclectic: more than one perspective. Biopsychosocial: all three. Diathesis-stress: vulnerability + stress.',
    },
    {
      id: '5.4a',
      ced: '5.4.A–E',
      title: 'Disorders I: Development, Schizophrenia, Mood, Anxiety',
      minutes: 12,
      summary:
        'Neurodevelopmental: ADHD and autism spectrum disorder. Schizophrenia: positive symptoms add something, and negative symptoms take something away. Depressive and bipolar disorders affect mood. Anxiety disorders differ by what is feared.',
      body: R`### Neurodevelopmental disorders
These begin while a person is developing. Look at whether the behavior fits their age.
- **ADHD:** trouble with attention, or too much activity and impulsiveness.
- **Autism spectrum disorder (ASD):** differences in social communication, and repeated behaviors or strong, narrow interests.

### Schizophrenic spectrum disorders
**Positive** symptoms **add** something. **Negative** symptoms **take away** something.

| Symptom | Type |
|---|---|
| **Delusions:** false **beliefs**, as in persecution or grandeur | Positive |
| **Hallucinations:** false **perceptions**, as in hearing voices | Positive |
| **Disorganized speech:** as in word salad | Positive |
| **Catatonia, excited** movement | Positive |
| **Catatonic stupor:** no movement | Negative |
| **Flat affect:** no emotional expression | Negative |

Possible causes: genes, a virus before birth, and too much dopamine activity (the **dopamine hypothesis**). It can be **acute** (sudden) or **chronic** (long-lasting).

### Depressive and bipolar disorders
- **Major depressive disorder:** intense sadness or emptiness for at least two weeks.
- **Persistent depressive disorder:** usually milder, but it lasts for years.
- **Bipolar I:** full **mania**. Depression is common too.
- **Bipolar II:** a milder high (**hypomania**) and major depression.

### Anxiety disorders: what is feared?
| Disorder | The fear |
|---|---|
| **Specific phobia** | One object or situation |
| **Agoraphobia** | Public places, crowds, being out alone |
| **Panic disorder** | Sudden **panic attacks** without warning |
| **Social anxiety disorder** | Being **judged** or watched |
| **Generalized anxiety disorder** | **Nothing specific**, for a long time |

Two culture-bound disorders: **ataque de nervios** (mainly Caribbean or Iberian descent) and **taijin kyofusho** (mainly Japanese; fear that others find your body unpleasant).`,
      blocks: [
        sort('Positive or negative symptom?', ['Positive', 'Negative'], [
          ['Hears voices that nobody else hears', 0, 'A perception is added.'],
          ['Shows no emotion in face or voice', 1, 'Normal expression is missing.'],
          ['Believes that the government is following them', 0, 'A false belief is added.'],
          ['Stays completely still for hours', 1, 'Normal movement is missing.'],
          ['Strings together words that make no sense', 0, 'Disorganized speech is added.'],
        ]),
        sort('Name the anxiety disorder', ['Specific phobia', 'Panic disorder', 'Social anxiety', 'Generalized anxiety'], [
          ['Can’t eat in front of classmates for fear of being judged', 2, 'The fear is of being watched and judged.'],
          ['Worries about everything, every day, for a year', 3, 'The worry isn’t about one thing.'],
          ['Won’t go above the second floor of any building', 0, 'The fear is of one situation, heights.'],
          ['Gets sudden attacks of terror and fears the next one', 1, 'The attacks come without warning.'],
          ['Screams at the sight of any spider', 0, 'The fear is of one object.'],
        ]),
      ],
      precheck: {
        question: 'What is the difference between a delusion and a hallucination?',
        choices: [
          'A delusion is a false belief, and a hallucination is a false perception',
          'A delusion is a false perception, and a hallucination is a false belief',
          'A delusion is a negative symptom, and a hallucination is a positive one',
          'They are two names for the same thing',
        ],
        answer: 0,
        explanations: [
          'Correct. You believe a delusion. You see or hear a hallucination.',
          'Incorrect. This has them the wrong way around.',
          'Incorrect. Both are positive symptoms.',
          'Incorrect. One is a thought, and the other is a sensory experience.',
        ],
      },
      checkpoints: [
        {
          question: 'For three weeks, a student has felt empty, sleeps all day and has lost interest in everything. They have never had a manic period. Which disorder fits best?',
          choices: ['Major depressive disorder', 'Persistent depressive disorder', 'Bipolar I disorder', 'Generalized anxiety disorder'],
          answer: 0,
          explanations: [
            'Correct. The symptoms are intense and have lasted more than two weeks.',
            'Incorrect. That lasts for years.',
            'Incorrect. That requires mania.',
            'Incorrect. The main symptom is an empty mood, not worry.',
          ],
        },
        {
          question: 'Which finding supports the dopamine hypothesis of schizophrenia?',
          choices: [
            'Drugs that block dopamine reduce hallucinations',
            'Identical twins often both have the disorder',
            'Therapy improves social skills',
            'Stress makes symptoms worse',
          ],
          answer: 0,
          explanations: [
            'Correct. If less dopamine activity helps, too much may be part of the cause.',
            'Incorrect. That supports a genetic cause in general.',
            'Incorrect. That says nothing about a neurotransmitter.',
            'Incorrect. That fits the diathesis-stress model.',
          ],
        },
      ],
      revisit: 'Positive adds, negative takes away. Delusion: belief. Hallucination: perception. Bipolar I: mania. II: hypomania + depression. Phobia: one thing. Social: judged. Panic: sudden attacks. GAD: everything.',
    },
    {
      id: '5.4b',
      ced: '5.4.F–J',
      title: 'Disorders II: OCD, Dissociation, Trauma, Eating, Personality',
      minutes: 10,
      summary:
        'Obsessions are thoughts and compulsions are actions. Dissociative disorders split memory or identity from awareness. PTSD follows trauma. Anorexia and bulimia change eating. Personality disorders last for years and fall into three clusters.',
      body: R`### Obsessive-compulsive and related disorders
- **Obsession:** an intrusive **thought**. "My hands are dirty."
- **Compulsion:** a repeated **action** to ease it. Washing 40 times a day.

**Obsessive-compulsive disorder (OCD)** has these. In **hoarding disorder**, people can't throw things away, whatever they're worth.

### Dissociative disorders
A part of the mind is cut off from awareness, often after **trauma or stress**.
- **Dissociative amnesia:** can't recall personal information. **With fugue**, the person also travels or wanders away.
- **Dissociative identity disorder:** two or more separate identities.

### Posttraumatic stress disorder (PTSD)
After a trauma: **flashbacks**, **hypervigilance** (always on guard), severe anxiety, insomnia, emotional detachment and hostility.

### Feeding and eating disorders
- **Anorexia nervosa:** restricts food, with an intense fear of gaining weight.
- **Bulimia nervosa:** episodes of eating a lot, and then trying to undo it.

### Personality disorders
These are **lasting, inflexible** patterns that begin in the teens or early adulthood.

| Cluster | Disorders |
|---|---|
| **A: odd or eccentric** | Paranoid, schizoid, schizotypal |
| **B: dramatic, emotional or erratic** | Antisocial, histrionic, narcissistic, borderline |
| **C: anxious or fearful** | Avoidant, dependent, obsessive-compulsive |

**Memory tip:** A is **odd**, B is **dramatic**, C is **anxious**.

**Don't mix up** OCD with obsessive-compulsive **personality** disorder. In OCD, the thoughts are **unwanted**. In the personality disorder, the person wants order and perfection and thinks that this is right.`,
      blocks: [
        sort('Which cluster is it?', ['A: odd', 'B: dramatic', 'C: anxious'], [
          ['Distrusts everyone and suspects friends of plots (paranoid)', 0, 'Suspicion fits the odd cluster.'],
          ['Needs constant admiration (narcissistic)', 1, 'This is in the dramatic cluster.'],
          ['Avoids people for fear of criticism (avoidant)', 2, 'The pattern is driven by fear.'],
          ['Ignores the rights of others without guilt (antisocial)', 1, 'This is in the erratic cluster.'],
          ['Can’t make a decision without someone else (dependent)', 2, 'The pattern comes from fear of being alone.'],
          ['Has no interest in relationships (schizoid)', 0, 'Being detached fits the odd cluster.'],
        ]),
      ],
      precheck: {
        question: 'A person checks the lock 30 times because they can’t stop thinking about burglars. What is the checking?',
        choices: ['A compulsion', 'An obsession', 'A delusion', 'A flashback'],
        answer: 0,
        explanations: [
          'Correct. It is a repeated action that eases a thought.',
          'Incorrect. The thought about burglars is the obsession.',
          'Incorrect. That is a fixed false belief.',
          'Incorrect. That is reliving a trauma.',
        ],
      },
      checkpoints: [
        {
          question: 'After a trauma, someone is found in another city with no memory of their name or how they got there. Which disorder fits?',
          choices: [
            'Dissociative amnesia with fugue',
            'Dissociative identity disorder',
            'Posttraumatic stress disorder',
            'Schizophrenia',
          ],
          answer: 0,
          explanations: [
            'Correct. Lost personal memory with travel is fugue.',
            'Incorrect. No separate identities are described.',
            'Incorrect. PTSD involves reliving the trauma, not losing your identity.',
            'Incorrect. No delusions or hallucinations are described.',
          ],
        },
        {
          question: 'A veteran has nightmares, relives a battle and jumps at every loud sound. Which disorder fits best?',
          choices: ['Posttraumatic stress disorder', 'Obsessive-compulsive disorder', 'Bipolar II disorder', 'Panic disorder'],
          answer: 0,
          explanations: [
            'Correct. These are flashbacks and hypervigilance after a trauma.',
            'Incorrect. There are no compulsions.',
            'Incorrect. There are no periods of hypomania and depression.',
            'Incorrect. The fear is tied to a trauma, not to sudden attacks without warning.',
          ],
        },
      ],
      revisit: 'Obsession: thought. Compulsion: action. Fugue: amnesia + travel. DID: separate identities. PTSD: flashbacks, hypervigilance. Clusters: A odd, B dramatic, C anxious.',
    },
    {
      id: '5.5',
      ced: '5.5.A–G',
      title: 'Treatment of Disorders',
      minutes: 13,
      summary:
        'Psychotherapy generally works. Each perspective has its own techniques: free association, cognitive restructuring, exposure, CBT and active listening. Medications act on neurotransmitters and can have side effects. Therapists follow ethical principles.',
      body: R`### What research shows
Meta-analyses find that **psychotherapy is generally effective**. Good therapists use **evidence-based** treatments, show **cultural humility** and build a **therapeutic alliance**, which is trust and shared goals with the client.

In the late 20th century, better medication led to **deinstitutionalization**: many people left psychiatric hospitals. Most treatment is now **decentralized**, often with medication **and** therapy together.

### Match the technique to the perspective
| Therapy | Techniques |
|---|---|
| **Psychodynamic** | **Free association**, **dream interpretation** |
| **Cognitive** | **Cognitive restructuring** (change harmful thoughts), fear hierarchies |
| **Behavioral** | **Exposure**, **aversion** therapy, **token economy**, biofeedback |
| **Cognitive-behavioral** | Both. Includes **DBT** and **REBT** |
| **Humanistic** | **Person-centered** therapy: **active listening**, unconditional positive regard |

- The **cognitive triad** is negative thoughts about **yourself, the world and the future**.
- **Systematic desensitization:** relax while facing a fear step by step, from easiest to hardest.
- **Aversion therapy:** pair a bad habit with something unpleasant.
- **Token economy:** earn tokens for good behavior and trade them for rewards.
- **Biofeedback:** see your heart rate or muscle tension, and learn to control it.

### Group therapy and hypnosis
**Group therapy** costs less, and people learn that they're not alone. **Individual therapy** gives more privacy and attention.

**Hypnosis** can help with **pain and anxiety**. Research **doesn't** support it for recovering accurate memories or going back to an earlier age.

### Biological treatments
| Treatment | Used for |
|---|---|
| **Antidepressants** | Depression, and also anxiety |
| **Antianxiety drugs** | Anxiety |
| **Lithium** | Bipolar disorder |
| **Antipsychotics** | Schizophrenia. Can cause **tardive dyskinesia**, uncontrolled movements |
| **TMS** (magnetic pulses), **electroconvulsive therapy** | Mostly depression that other treatments didn't help |
| **Psychosurgery** | Very rare. **Lobotomies** are almost never done today |

### Ethics
Psychologists must do no harm (**nonmaleficence**), be trustworthy (**fidelity**), be honest (**integrity**), and **respect people's rights and dignity**.`,
      blocks: [
        sort('Which therapy uses it?', ['Psychodynamic', 'Cognitive', 'Behavioral', 'Humanistic'], [
          ['“Say anything that comes to mind.”', 0, 'This is free association.'],
          ['“What is the evidence for that thought?”', 1, 'It challenges a harmful thought.'],
          ['Stickers for good behavior, traded for a prize', 2, 'This is a token economy.'],
          ['The therapist listens, repeats back and never judges', 3, 'This is active listening with unconditional positive regard.'],
          ['Relax, then look at a photo of a snake, then hold a toy snake', 2, 'This is systematic desensitization.'],
          ['“What might your dream mean?”', 0, 'Dreams are used to reach the unconscious.'],
        ]),
      ],
      precheck: {
        question: 'A client who fears flying learns to relax, then looks at photos of planes, then visits an airport, then flies. Which treatment is this?',
        choices: ['Systematic desensitization', 'Aversion therapy', 'Free association', 'A token economy'],
        answer: 0,
        explanations: [
          'Correct. The client relaxes while facing the fear step by step.',
          'Incorrect. That pairs a habit with something unpleasant.',
          'Incorrect. That is a psychodynamic technique.',
          'Incorrect. That gives rewards for good behavior.',
        ],
      },
      checkpoints: [
        {
          question: 'After years on one medication, a patient’s tongue and lips move without control. Which kind of drug most likely caused this?',
          choices: ['An antipsychotic', 'An antidepressant', 'Lithium', 'An antianxiety drug'],
          answer: 0,
          explanations: [
            'Correct. Tardive dyskinesia is related to dopamine, which antipsychotics affect.',
            'Incorrect. This side effect is linked to drugs that act on dopamine.',
            'Incorrect. Lithium treats bipolar disorder and isn’t known for this side effect.',
            'Incorrect. These drugs calm the nervous system.',
          ],
        },
        {
          question: 'A detective wants to hypnotize a witness to get an accurate memory of a crime. What should a psychologist say?',
          choices: [
            'Research doesn’t support hypnosis for recovering accurate memories',
            'Hypnosis is the best way to recover memories',
            'Hypnosis works only if the witness is in pain',
            'Hypnosis should be combined with a lobotomy',
          ],
          answer: 0,
          explanations: [
            'Correct. It can help with pain and anxiety, but not with memory.',
            'Incorrect. Memories recovered this way aren’t reliable.',
            'Incorrect. Helping with pain has nothing to do with memory accuracy.',
            'Incorrect. Lobotomies are almost never done today.',
          ],
        },
      ],
      revisit: 'Psychodynamic: free association, dreams. Cognitive: restructuring, triad. Behavioral: exposure, aversion, tokens. CBT: both (DBT, REBT). Humanistic: active listening. Lithium: bipolar. Antipsychotic → tardive dyskinesia. Hypnosis: pain and anxiety, not memory.',
    },
  ],
};

export default pack;
