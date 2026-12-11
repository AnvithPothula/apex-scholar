/**
 * AP Psychology Unit 3: Development and Learning — study pack.
 *
 * Written against the AP Psychology CED (2024, topics 3.1–3.9), leaving out
 * what its exclusion statements name: the prenatal stages (zygote, embryo,
 * fetus), pragmatics of language, psychosexual stages, delayed, trace,
 * simultaneous and backward conditioning, and expectancy theory. Topic 3.3
 * has a learning objective but no essential knowledge in this CED, so its
 * section stays at the level of the objective. Dan McCreary's Psychology
 * chapters 8–10 were checked; they cover the same ground plus material the
 * CED omits (Kohlberg, Kübler-Ross) and have no MicroSims for this unit, so
 * nothing is adapted. Two Apex simulations: conditioning-lab and
 * schedule-lab; two sorts. Import-free for scripts/prerender.mjs.
 */

const pack = {
  slug: 'ap-psychology/unit-3',
  subject: 'AP Psychology',
  unit: 'Unit 3: Development and Learning',
  examWeight: '15–25% of the exam',
  intro:
    'How people change from before birth to old age, physically, cognitively and socially, and how experience changes behavior through ' +
    'conditioning, observation and insight. The exam loves scenarios here: name the stage, the attachment style, the schedule or the kind of consequence.',
  sections: [
    {
      id: '3.1',
      ced: '3.1.A, 3.1.B',
      title: 'Themes and Methods in Developmental Psychology',
      minutes: 5,
      summary:
        'Developmental psychology studies change across the lifespan, both in order and around three big debates: stability and change, ' +
        'nature and nurture, and continuous versus discontinuous (stage) development. Cross-sectional designs compare age groups at one time; ' +
        'longitudinal designs follow the same people over time.',
      body: String.raw`### Three enduring themes
| Theme | The question |
|---|---|
| **Stability and change** | Do our traits persist through life, or do we become different people? |
| **Nature and nurture** | How do genes and experience interact to shape us? |
| **Continuous and discontinuous** | Is development gradual and steady, or a series of distinct **stages** (like Piaget's)? |

### Two research designs
| | Cross-sectional | Longitudinal |
|---|---|---|
| Design | Compare **different age groups** at **one time** | Follow the **same people** over **years** |
| Strength | Fast and cheap | Shows real change within people |
| Weakness | **Cohort effects**: age groups grew up in different times | Slow, costly, people drop out (**attrition**) |

Example: testing 20-, 50- and 80-year-olds' memory this year is cross-sectional. If the 80-year-olds score lower, part of the gap may come from differences in schooling between generations, not age itself.`,
      precheck: {
        question: 'A researcher tests the same group of children at ages 5, 10 and 15. What design is this?',
        choices: ['Longitudinal', 'Cross-sectional', 'Case study', 'Experimental'],
        answer: 0,
        explanations: [
          'Correct. The same people are followed over time.',
          'Incorrect. Cross-sectional compares different age groups at a single time.',
          'Incorrect. A case study looks in depth at one person or a small group, not a planned age series.',
          'Incorrect. Nothing is manipulated, and there is no random assignment.',
        ],
      },
      checkpoints: [
        {
          question: 'A cross-sectional study finds that 70-year-olds use smartphones less skillfully than 20-year-olds. Which is the biggest threat to concluding that aging reduces tech skill?',
          choices: [
            'Cohort effects: the groups grew up with different technology',
            'Attrition: participants dropped out over the years',
            'The study took too long to complete',
            'The same people were tested repeatedly, so they got practice',
          ],
          answer: 0,
          explanations: [
            'Correct. Generational experience, not age itself, may explain the gap.',
            'Incorrect. Attrition is a weakness of longitudinal studies; a cross-sectional study tests everyone once.',
            'Incorrect. Cross-sectional studies are quick; slowness is a longitudinal problem.',
            'Incorrect. Repeated testing happens in longitudinal designs, not cross-sectional ones.',
          ],
        },
        {
          question: 'A psychologist argues that children move through distinct stages, each with a different way of thinking. Which side of which debate is this?',
          choices: [
            'Discontinuous, in the continuity and discontinuity debate',
            'Continuous, in the continuity and discontinuity debate',
            'Nature, in the nature and nurture debate',
            'Stability, in the stability and change debate',
          ],
          answer: 0,
          explanations: [
            'Correct. Distinct stages mean development changes in steps, not smoothly.',
            'Incorrect. Continuous development is gradual, with no qualitative jumps.',
            'Incorrect. The claim is about the shape of development, not its cause.',
            'Incorrect. Moving through stages is a claim about change, and about its shape.',
          ],
        },
      ],
      revisit:
        'Themes: stability vs change, nature vs nurture, continuous vs discontinuous (stages). Cross-sectional = different ages, one time (cohort effects). ' +
        'Longitudinal = same people over time (slow, attrition).',
    },
    {
      id: '3.2',
      ced: '3.2.A–3.2.D',
      title: 'Physical Development Across the Lifespan',
      minutes: 7,
      summary:
        'Before birth, teratogens, maternal illness, genetic mutations and hormones can affect development. Infants show reflexes and develop ' +
        'motor skills in a set order but on varying timelines; the visual cliff shows early depth perception; critical periods matter. ' +
        'Adolescence brings puberty and the growth spurt. Adulthood brings a leveling off and then decline in several abilities.',
      body: String.raw`### Before birth
**Teratogens** (harmful agents such as alcohol, nicotine and some drugs), **maternal illness**, **genetic mutations**, **hormones** and other environmental factors can change physical and psychological development. Example: heavy drinking during pregnancy can cause fetal alcohol syndrome, with lasting physical and cognitive effects.

You don't need the names of the prenatal stages; they are outside the exam.

### Infancy and childhood
- Motor skills develop in **the same order** for nearly everyone (lift head, sit, crawl, walk), but the **timing varies**. Gross motor skills (walking) and fine motor skills (picking up a raisin) let children become more independent.
- **Reflexes** show on-track development. The **rooting reflex**: touch a baby's cheek and it turns toward the touch and opens its mouth.
- The **visual cliff**: most crawling infants won't cross a glass floor over an apparent drop, evidence of early depth perception and a clever way to test infants who can't talk.
- **Critical or sensitive periods**: windows when experience has its strongest effects, especially for language. Some animals **imprint** on the first moving object they see, as goslings follow the first caregiver they meet.

### Adolescence
The **growth spurt** and **puberty**: reproductive ability develops. **Primary sex characteristics** (reproductive organs) and **secondary sex characteristics** (such as breasts, facial hair, a deeper voice) appear. Milestones include **menarche** (first menstrual period) and **spermarche** (first ejaculation).

### Adulthood
Most of life: a leveling off, then varying decline in reproductive ability (**menopause**), mobility, flexibility, **reaction time**, and vision and hearing.`,
      precheck: {
        question: 'A newborn turns toward a finger stroking its cheek and opens its mouth. What is this?',
        choices: ['The rooting reflex', 'Imprinting', 'Object permanence', 'A fine motor skill'],
        answer: 0,
        explanations: [
          'Correct. Rooting helps a newborn find food, and its presence shows on-track development.',
          'Incorrect. Imprinting is some animals following the first object they see.',
          'Incorrect. Object permanence is a cognitive milestone months later.',
          'Incorrect. A reflex is automatic, not a learned motor skill.',
        ],
      },
      checkpoints: [
        {
          question: 'Most 8-month-olds refuse to crawl across a glass surface that appears to drop off. What does this best show?',
          choices: [
            'Infants perceive depth early in life',
            'Infants have a critical period for language',
            'Infants imprint on their mothers',
            'Motor skills develop on the same timeline for everyone',
          ],
          answer: 0,
          explanations: [
            'Correct. That is the visual cliff study.',
            'Incorrect. The study tests depth perception, not language.',
            'Incorrect. Imprinting is following the first moving object, mostly in birds.',
            'Incorrect. Motor skills develop in the same order, but timing varies, and the study is not about timing.',
          ],
        },
        {
          question: 'A pregnant woman takes a medication that later turns out to cause birth defects. In AP Psychology terms, the medication is',
          choices: ['a teratogen', 'a reflex', 'a secondary sex characteristic', 'a critical period'],
          answer: 0,
          explanations: [
            'Correct. Teratogens are agents that can harm prenatal development.',
            'Incorrect. A reflex is an automatic response in the infant.',
            'Incorrect. Secondary sex characteristics appear at puberty.',
            'Incorrect. A critical period is a time window, not a substance.',
          ],
        },
      ],
      revisit:
        'Prenatal: teratogens, illness, mutations, hormones (no stage names). Infancy: same order, varying timing; rooting reflex; visual cliff = depth; ' +
        'critical periods (language), imprinting. Adolescence: growth spurt, puberty, primary/secondary sex characteristics, menarche, spermarche. Adulthood: decline.',
    },
    {
      id: '3.3',
      ced: '3.3.A',
      title: 'Gender and Sexual Orientation',
      minutes: 3,
      summary:
        'Sex refers to biological characteristics; gender refers to the roles, behaviors and identities a culture links to being male, female ' +
        'or another gender. Family, peers, media and culture socialize children into gender roles, which can shape their interests, behavior and development.',
      body: String.raw`### Sex and gender
- **Sex**: biological characteristics, such as chromosomes, hormones and anatomy.
- **Gender**: the roles, behaviors, expectations and **identity** that a culture associates with being male, female or another gender.
- **Gender roles**: a culture's expectations for how people of each gender should act.
- **Gender identity**: a person's own sense of their gender.
- **Sexual orientation**: the direction of a person's romantic and sexual attraction.

### Socialization
Children learn gender roles from **family, peers, teachers, media and culture**: which toys they are given, which behaviors are praised, which careers they see people like them in. These expectations differ across cultures and change over time, and they can shape interests, friendships and choices throughout development.

The CED lists only the learning objective for this topic, so expect questions about how sex and gender influence socialization, not detailed theories. Identity development, including gender identity and sexual orientation, returns in topic 3.6.`,
      precheck: {
        question: 'Which statement best distinguishes sex from gender?',
        choices: [
          'Sex refers to biological characteristics; gender refers to culturally linked roles, behaviors and identity',
          'Sex and gender mean exactly the same thing',
          'Gender refers to chromosomes; sex refers to social roles',
          'Gender is fixed at birth and unaffected by culture',
        ],
        answer: 0,
        explanations: [
          'Correct. That is the distinction the course uses.',
          'Incorrect. Psychologists separate biological sex from socially shaped gender.',
          'Incorrect. This reverses the two terms.',
          'Incorrect. Gender roles are learned and vary across cultures.',
        ],
      },
      checkpoints: [
        {
          question: 'A father praises his son for being "tough" and his daughter for being "sweet." What process does this illustrate?',
          choices: ['Gender socialization', 'Imprinting', 'Habituation', 'Accommodation'],
          answer: 0,
          explanations: [
            'Correct. Praise teaches each child the behaviors their culture links to their gender.',
            'Incorrect. Imprinting is an early survival behavior in some animals.',
            'Incorrect. Habituation is a weakening response to a repeated stimulus.',
            'Incorrect. Accommodation is Piaget\'s term for changing a schema.',
          ],
        },
        {
          question: 'A study finds that children\'s toy preferences differ between two cultures with different gender expectations. What does this best support?',
          choices: [
            'Culture influences gender-related behavior',
            'Gender-related behavior is entirely biological',
            'Culture affects sex but not gender',
            'Toy preferences have nothing to do with socialization',
          ],
          answer: 0,
          explanations: [
            'Correct. Different expectations producing different behavior points to socialization.',
            'Incorrect. A purely biological account would not predict differences tied to culture.',
            'Incorrect. Culture shapes gender roles; sex refers to biology.',
            'Incorrect. The cultural difference suggests socialization plays a role.',
          ],
        },
      ],
      revisit:
        'Sex = biological; gender = culturally linked roles, behaviors, identity. Gender roles are learned through socialization (family, peers, media, culture) and vary by culture.',
    },
    {
      id: '3.4',
      ced: '3.4.A',
      title: 'Cognitive Development Across the Lifespan',
      minutes: 9,
      summary:
        'Piaget: children build schemas through assimilation and accommodation and pass through four stages: sensorimotor (object permanence), ' +
        'preoperational (symbols and pretend play; no conservation, egocentrism, animism; theory of mind begins), concrete operational (logic about ' +
        'concrete things) and formal operational (abstract thought). Vygotsky: learning is social, with scaffolding in the zone of proximal ' +
        'development. In adulthood, crystallized intelligence holds steady while fluid intelligence declines.',
      body: String.raw`### Piaget: schemas
- **Assimilation**: fitting new experiences into an existing schema. A toddler calls a cow a "doggy."
- **Accommodation**: changing a schema to fit new information. The toddler learns that cows are something different.

### Piaget's four stages
| Stage | Key features |
|---|---|
| **Sensorimotor** (infancy to toddlerhood) | Learning through senses and action; **object permanence** develops (knowing hidden things still exist) |
| **Preoperational** (toddlerhood to early childhood) | Mental symbols and **pretend play**. Can't yet do **conservation** (amount stays the same when shape changes) or **reversibility**. Shows **egocentrism** (can't take another's view) and **animism** (objects have feelings). **Theory of mind** begins |
| **Concrete operational** (early to late childhood) | Corrects those errors; thinks logically about **concrete** things, but struggles to think systematically |
| **Formal operational** (late childhood to adulthood) | **Abstract** and **hypothetical** thinking. Piaget thought not everyone reaches it |

### Vygotsky: learning is social
Children learn by interacting with others in their **sociocultural** context. The **zone of proximal development** (ZPD) is the gap between what a child can do alone and what they can do with help. **Scaffolding** is that help: support from a more skilled person, withdrawn as the child masters the skill.

Piaget: the child as a lone scientist exploring the world. Vygotsky: the child as an apprentice learning from others.

### Adulthood
**Crystallized intelligence** (accumulated knowledge and vocabulary) stays relatively stable; **fluid intelligence** (fast, novel problem solving) tends to decline with age. **Dementia** is a cognitive disorder that affects some adults.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which Piaget stage?',
            buckets: ['Sensorimotor', 'Preoperational', 'Concrete operational', 'Formal operational'],
            items: [
              { label: 'A baby stops looking for a toy once it is covered with a blanket', bucket: 0, why: 'No object permanence yet: out of sight is out of mind.' },
              { label: 'A baby learns that shaking a rattle makes noise', bucket: 0, why: 'Learning through senses and actions.' },
              { label: 'A child says the moon follows her because it wants to', bucket: 1, why: 'Animism: giving objects feelings and intentions.' },
              { label: 'A child thinks a tall thin glass holds more juice than a short wide one with the same amount', bucket: 1, why: 'No conservation yet.' },
              { label: 'A child understands that flattening a clay ball doesn\'t change how much clay there is', bucket: 2, why: 'Conservation is mastered in the concrete operational stage.' },
              { label: 'A child can sort coins by value but struggles to plan a systematic experiment', bucket: 2, why: 'Logical about concrete things, not yet systematic or abstract.' },
              { label: 'A teen debates what society would be like without money', bucket: 3, why: 'Hypothetical, abstract thinking.' },
              { label: 'A student tests one variable at a time to find out why a pendulum swings faster', bucket: 3, why: 'Systematic, hypothesis-driven reasoning.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A toddler who knows dogs sees a cat and says "doggy." In Piaget\'s terms, the toddler is',
        choices: ['assimilating', 'accommodating', 'conserving', 'scaffolding'],
        answer: 0,
        explanations: [
          'Correct. The child fits the new animal into an existing schema.',
          'Incorrect. Accommodation would be changing the schema to create a new category for cats.',
          'Incorrect. Conservation is about quantity staying the same when shape changes.',
          'Incorrect. Scaffolding is Vygotsky\'s term for support from others.',
        ],
      },
      checkpoints: [
        {
          question: 'A tutor gives a student hints on a math problem the student can\'t quite solve alone, then gradually stops helping. Which concepts does this illustrate?',
          choices: [
            'Scaffolding within the zone of proximal development',
            'Assimilation in the concrete operational stage',
            'Egocentrism in the preoperational stage',
            'Fluid intelligence declining with age',
          ],
          answer: 0,
          explanations: [
            'Correct. Help for a task just beyond the student\'s solo ability, then withdrawn, is Vygotsky\'s scaffolding in the ZPD.',
            'Incorrect. Assimilation is fitting new information into a schema; the scenario is about support from another person.',
            'Incorrect. Egocentrism is failing to take another\'s perspective.',
            'Incorrect. Nothing here is about adult aging.',
          ],
        },
        {
          question: 'A 75-year-old does crossword puzzles as well as ever but is slower at learning a new video game than her grandson. This best illustrates that',
          choices: [
            'crystallized intelligence stays stable while fluid intelligence declines',
            'fluid intelligence stays stable while crystallized intelligence declines',
            'she never reached the formal operational stage',
            'she has dementia',
          ],
          answer: 0,
          explanations: [
            'Correct. Word knowledge (crystallized) holds up; fast novel problem solving (fluid) declines.',
            'Incorrect. This reverses the two.',
            'Incorrect. Slower learning of a new game does not show a lack of abstract thinking.',
            'Incorrect. Dementia involves much broader cognitive decline; her crossword skills are intact.',
          ],
        },
      ],
      revisit:
        'Piaget: assimilation (fit into schema) vs accommodation (change schema). Sensorimotor (object permanence) → preoperational (symbols, pretend; no conservation/reversibility; ' +
        'egocentrism, animism; theory of mind begins) → concrete (logic, concrete) → formal (abstract). Vygotsky: ZPD + scaffolding. Adults: crystallized stable, fluid declines; dementia.',
    },
    {
      id: '3.5',
      ced: '3.5.A, 3.5.B',
      title: 'Communication and Language Development',
      minutes: 5,
      summary:
        'Language is a shared system of arbitrary symbols built from phonemes and morphemes, carrying meaning (semantics) and following rules ' +
        '(grammar, syntax), and it can generate endless new sentences. Children everywhere point and gesture, then move through cooing, babbling, ' +
        'the one-word stage and telegraphic speech, often overgeneralizing rules along the way.',
      body: String.raw`### What language is
A **shared**, **rule-governed** system of **arbitrary symbols** that is **generative**: a limited set of pieces can make an infinite number of new sentences.
| Piece | What it is | Example |
|---|---|---|
| **Phoneme** | Smallest unit of sound | The /ch/ in *chat* |
| **Morpheme** | Smallest unit of meaning | *Un-*, *happy* and *-ness* in *unhappiness* |
| **Semantics** | The meaning of words and sentences | *Bark* means one thing for a dog, another for a tree |
| **Grammar** | The full rule system of a language | Adding *-ed* for the past tense |
| **Syntax** | Rules for ordering words | "The dog bit the man" vs "The man bit the dog" |

Pragmatics (social rules for using language) is outside the exam.

### How language develops
In every culture, infants use **gestures** such as pointing, then move through stages:
1. **Cooing**: vowel sounds like "ooo" and "aaa" (around 2 months).
2. **Babbling**: consonant-vowel strings like "ba-ba-ba," at first including sounds from all languages.
3. **One-word stage**: single words that carry a whole thought ("Juice!").
4. **Telegraphic speech**: two or more words, mostly nouns and verbs, like a telegram ("Want cookie").

**Overgeneralization**: applying a rule where it doesn't fit, such as "I goed" or "two mouses." It's a sign the child has learned the rule.`,
      precheck: {
        question: 'A 2-year-old says "Daddy go car." Which stage of language development is this?',
        choices: ['Telegraphic speech', 'Babbling', 'One-word stage', 'Cooing'],
        answer: 0,
        explanations: [
          'Correct. Short strings of key words, with little grammar, like a telegram.',
          'Incorrect. Babbling is repeated syllables with no real words.',
          'Incorrect. This sentence has three words.',
          'Incorrect. Cooing is vowel sounds in early infancy.',
        ],
      },
      checkpoints: [
        {
          question: 'A child who used to say "I went" starts saying "I goed." What is the best explanation?',
          choices: [
            'She has learned the rule for forming the past tense and is overgeneralizing it',
            'Her language development is going backward',
            'She is still in the babbling stage',
            'She has learned a new phoneme',
          ],
          answer: 0,
          explanations: [
            'Correct. Applying the -ed rule to an irregular verb shows the rule has been learned.',
            'Incorrect. Overgeneralization is a normal sign of progress, not regression.',
            'Incorrect. She is speaking in full sentences, far past babbling.',
            'Incorrect. The change is in a grammatical rule, not a sound.',
          ],
        },
        {
          question: 'How many morphemes are in the word "replayed"?',
          choices: ['Three', 'One', 'Two', 'Eight'],
          answer: 0,
          explanations: [
            'Correct. re- (again), play and -ed (past tense) each carry meaning.',
            'Incorrect. The prefix and suffix each add meaning, so the word has more than one morpheme.',
            'Incorrect. That misses either the prefix re- or the suffix -ed.',
            'Incorrect. That counts letters, not units of meaning.',
          ],
        },
      ],
      revisit:
        'Language: shared, arbitrary symbols, rule-governed, generative. Phoneme (sound), morpheme (meaning), semantics, grammar, syntax (word order); no pragmatics. ' +
        'Gestures → cooing → babbling → one-word → telegraphic. Overgeneralization ("goed") shows rule learning.',
    },
    {
      id: '3.6',
      ced: '3.6.A',
      title: 'Social-Emotional Development Across the Lifespan',
      minutes: 10,
      summary:
        'Ecological systems theory nests a person in five systems, from the microsystem outward. Parenting styles (authoritarian, authoritative, ' +
        'permissive) and attachment styles (secure; avoidant, anxious, disorganized) shape development, with cultural differences. Harlow\'s monkeys ' +
        'showed comfort matters more than food. Erikson described eight psychosocial stages; Marcia, four identity statuses. Peers, the social clock and ACEs also matter.',
      body: String.raw`### Ecological systems theory
| System | What it is |
|---|---|
| **Microsystem** | Groups in direct contact with the person, such as family and classmates |
| **Mesosystem** | Relationships between microsystem groups, such as parents meeting teachers |
| **Exosystem** | Indirect factors, such as a parent's workplace |
| **Macrosystem** | Culture and cultural events affecting the person and everyone around them, such as a recession |
| **Chronosystem** | The person's current stage of life, such as starting high school |

### Parenting and attachment
| Parenting style | Demands | Warmth |
|---|---|---|
| **Authoritarian**: "Because I said so" | High | Low |
| **Authoritative**: clear rules, explained | High | High |
| **Permissive**: few rules | Low | High |
Outcomes of each style differ across cultures.

**Attachment** styles, which vary by culture and relate to the child's **temperament**:
- **Secure**: uses the caregiver as a safe base, upset when they leave, comforted when they return.
- **Insecure**: **avoidant** (ignores the caregiver), **anxious** (clingy, not easily soothed), **disorganized** (confused, inconsistent).

**Separation anxiety**: heightened fear when away from a caregiver or near a stranger. **Harlow's monkeys** clung to a soft cloth "mother" over a wire one that gave milk: **comfort matters more than food** in attachment. Childhood attachment can shape adult relationships.

### Peers and adolescence
- Young children play side by side (**parallel play**) and in **pretend play**.
- Adolescents rely more on peers and show egocentrism: the **imaginary audience** (everyone is watching me) and the **personal fable** (I'm unique; it won't happen to me).

### Erikson's psychosocial stages
Each stage poses a conflict to resolve:
1. Trust vs mistrust (infancy)
2. Autonomy vs shame and doubt (toddlerhood)
3. Initiative vs guilt (preschool)
4. Industry vs inferiority (school age)
5. Identity vs role confusion (adolescence)
6. Intimacy vs isolation (young adulthood)
7. Generativity vs stagnation (middle adulthood)
8. Integrity vs despair (late adulthood)

Freud's psychosexual stages are outside the exam.

### Identity and adulthood
**Identity statuses**: **achievement** (explored, then committed), **moratorium** (exploring, not yet committed), **foreclosure** (committed without exploring, often to parents' choices), **diffusion** (neither exploring nor committed). Identity includes racial and ethnic, gender, sexual orientation, religious, occupational and family identities, often explored through **possible selves**.

**Adverse childhood experiences (ACEs)**, such as abuse or neglect, affect relationships across life; what counts as an ACE and its effects vary across cultures. Culture sets the **social clock** (expected timing of life events), and some cultures allow **emerging adulthood** between adolescence and adulthood.`,
      precheck: {
        question: 'Harlow\'s studies with infant monkeys showed that attachment depends most on',
        choices: ['contact comfort', 'being fed', 'the mother\'s parenting style', 'imprinting on the first moving object'],
        answer: 0,
        explanations: [
          'Correct. Monkeys clung to the soft cloth mother, even when the wire mother held the milk.',
          'Incorrect. Food alone did not create the bond.',
          'Incorrect. The surrogate mothers had no parenting style.',
          'Incorrect. Imprinting is a different process, seen mostly in birds.',
        ],
      },
      checkpoints: [
        {
          question: 'Maya, 17, has always planned to be a doctor like her parents and has never considered anything else. Which identity status fits best?',
          choices: ['Foreclosure', 'Achievement', 'Moratorium', 'Diffusion'],
          answer: 0,
          explanations: [
            'Correct. She has committed without exploring alternatives.',
            'Incorrect. Achievement requires exploring options before committing.',
            'Incorrect. Moratorium is exploring without having committed.',
            'Incorrect. Diffusion means no commitment and no exploration; Maya is committed.',
          ],
        },
        {
          question: 'Parents set clear rules, explain the reasons for them and are warm and responsive. Which parenting style is this?',
          choices: ['Authoritative', 'Authoritarian', 'Permissive', 'Disorganized'],
          answer: 0,
          explanations: [
            'Correct. High demands plus high warmth and explanation.',
            'Incorrect. Authoritarian parents demand obedience without explanation or much warmth.',
            'Incorrect. Permissive parents are warm but set few rules.',
            'Incorrect. Disorganized is an attachment style, not a parenting style.',
          ],
        },
      ],
      revisit:
        'Ecological systems: micro, meso, exo, macro, chrono. Parenting: authoritarian, authoritative, permissive. Attachment: secure; insecure (avoidant, anxious, disorganized); temperament; ' +
        'Harlow = comfort > food. Imaginary audience, personal fable. Erikson\'s 8 stages. Identity: achievement, moratorium, foreclosure, diffusion. ACEs, social clock, emerging adulthood.',
    },
    {
      id: '3.7',
      ced: '3.7.A',
      title: 'Classical Conditioning',
      minutes: 9,
      summary:
        'Classical conditioning pairs a neutral stimulus with an unconditioned stimulus (UCS) until the neutral stimulus alone, now a ' +
        'conditioned stimulus (CS), triggers a conditioned response (CR). The CS must come before the UCS. CRs extinguish without the UCS, recover ' +
        'spontaneously after rest, and generalize to similar stimuli. Emotions and taste aversions can be conditioned; habituation is a fading response.',
      body: String.raw`### The behavioral perspective
Behaviorism grew out of the study of conditioning and focused on **observable behavior**, setting mental processes aside.

### Pavlov's procedure
| Before | During (acquisition) | After |
|---|---|---|
| Food (**UCS**) → salivation (**UCR**) | Tone, then food, many times | Tone (**CS**) → salivation (**CR**) |
| Tone (neutral) → no salivation | | |

The UCR and CR are the same behavior; it's called a CR when the CS triggers it. **Order matters**: the CS must come just before the UCS for acquisition to work. (The names of the specific timing arrangements are outside the exam.)

### What happens next
- **Extinction**: the CS is presented without the UCS, and the CR fades.
- **Spontaneous recovery**: after a rest, an extinguished CR reappears, weaker. Pairing them again brings it back quickly.
- **Generalization**: stimuli similar to the CS also trigger the CR.
- **Discrimination**: learning to respond only to the CS, not to similar stimuli.
- **Higher-order conditioning**: a strong CS acts as a UCS. Pair a light with the tone, and the light starts to trigger salivation.

Try each one below: pair the tone with food until the response levels off, then present the tone alone, rest, test a similar tone, and pair a light with the tone.

### Beyond the lab
- **Conditioned emotional responses**: in the Little Albert study, a loud noise (UCS) was paired with a white rat until the rat alone brought fear, which generalized to other furry things. The study is now considered unethical. Therapies such as **counterconditioning** pair a feared CS with a pleasant response instead.
- **Taste aversion**: getting sick once after a food can create a lasting aversion. This is **one-trial learning**, and it shows **biological preparedness**: animals learn some pairings (taste and nausea) far more easily than others (a light and nausea).
- **Habituation**: a decreased response to a repeated or constant stimulus, like no longer noticing a ticking clock.

Expectancy theory is outside the exam.`,
      blocks: [{ type: 'sim', sim: 'conditioning-lab' }],
      precheck: {
        question: 'In Pavlov\'s experiment, after conditioning, the tone is the',
        choices: ['conditioned stimulus', 'unconditioned stimulus', 'unconditioned response', 'conditioned response'],
        answer: 0,
        explanations: [
          'Correct. The tone became a stimulus that triggers salivation through learning.',
          'Incorrect. The food is the UCS; it triggers salivation without learning.',
          'Incorrect. Responses are behaviors, like salivating; the tone is a stimulus.',
          'Incorrect. The CR is the salivation to the tone, not the tone itself.',
        ],
      },
      checkpoints: [
        {
          question: 'A dog conditioned to salivate to a bell stops salivating after many bell-only trials. A week later, the bell makes it salivate again, a little. What is this?',
          choices: ['Spontaneous recovery', 'Generalization', 'Higher-order conditioning', 'Habituation'],
          answer: 0,
          explanations: [
            'Correct. An extinguished CR returning after a rest is spontaneous recovery.',
            'Incorrect. Generalization is responding to stimuli similar to the CS.',
            'Incorrect. Higher-order conditioning uses a CS to condition a new stimulus.',
            'Incorrect. Habituation is a fading response to a repeated stimulus; the response is returning here.',
          ],
        },
        {
          question: 'After one bad night of food poisoning from shrimp, Jordan feels sick at the smell of shrimp for years. Which concepts does this show?',
          choices: [
            'One-trial learning and biological preparedness',
            'Shaping and successive approximations',
            'Extinction and spontaneous recovery',
            'Habituation and discrimination',
          ],
          answer: 0,
          explanations: [
            'Correct. A single pairing created a lasting taste aversion, a pairing we are biologically prepared to learn.',
            'Incorrect. Shaping is an operant technique using rewards for steps toward a behavior.',
            'Incorrect. The aversion has not faded, so there is no extinction.',
            'Incorrect. The response stays strong rather than fading, so it is not habituation.',
          ],
        },
      ],
      revisit:
        'UCS → UCR; neutral + UCS (CS before UCS) → CS → CR. Extinction (CS alone), spontaneous recovery (after rest), generalization, discrimination, higher-order (CS as UCS). ' +
        'Little Albert, counterconditioning. Taste aversion: one-trial learning, biological preparedness. Habituation. No timing-type names, no expectancy theory.',
    },
    {
      id: '3.8',
      ced: '3.8.A',
      title: 'Operant Conditioning',
      minutes: 10,
      summary:
        'Operant conditioning links behavior to consequences. By the law of effect, reinforced behaviors repeat and punished ones fade. ' +
        'Positive means adding a stimulus; negative means removing one. Shaping rewards successive approximations, within limits (instinctive drift). ' +
        'Superstitious behavior and learned helplessness are side effects. Schedules: continuous, or partial (fixed or variable, ratio or interval), each with its own graph.',
      body: String.raw`### The law of effect
Thorndike's **law of effect**: behaviors followed by **reinforcing** consequences are more likely to be repeated; behaviors followed by **punishing** consequences, less likely. Skinner built operant conditioning on it.

### Four kinds of consequence
| | Add a stimulus (**positive**) | Remove a stimulus (**negative**) |
|---|---|---|
| **Reinforcement** (behavior increases) | Positive reinforcement: get a treat | Negative reinforcement: a headache goes away |
| **Punishment** (behavior decreases) | Positive punishment: get a ticket | Negative punishment: lose your phone |

Positive and negative mean **adding** and **removing**, not good and bad. **Negative reinforcement is not punishment**: it always increases behavior.

- **Primary reinforcers** meet biological needs (food, water). **Secondary reinforcers** are learned (money, grades, praise).
- **Generalization**: responding the same way in similar situations. **Discrimination**: learning which situations bring reinforcement.

### Shaping and its limits
- **Shaping**: reinforcing **successive approximations**, each step closer to the target behavior.
- **Instinctive drift**: animals slip back toward instinctive behaviors, so only some behaviors can be shaped.
- **Superstitious behavior**: a behavior reinforced by coincidence, like wearing "lucky" socks.
- **Learned helplessness**: after learning they can't control aversive events, organisms stop trying, even when escape becomes possible.

### Schedules of reinforcement
**Continuous reinforcement** rewards every response; it builds behavior fastest but extinguishes fastest. **Partial reinforcement** is slower to build but more resistant to extinction.
| | Fixed | Variable |
|---|---|---|
| **Ratio** (number of responses) | FR: every 10th response | VR: an unpredictable number, the highest rate |
| **Interval** (time passed) | FI: first response after 5 minutes, a scalloped graph | VI: first response after an unpredictable time, slow and steady |

Pick each schedule below and compare the shapes, then turn on "Then stop reinforcing" to see which schedule keeps responses going longest.`,
      blocks: [
        { type: 'sim', sim: 'schedule-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Reinforcement or punishment? Positive or negative?',
            buckets: ['Positive reinforcement', 'Negative reinforcement', 'Positive punishment', 'Negative punishment'],
            items: [
              { label: 'A student gets a sticker for finishing homework, and finishes homework more often', bucket: 0, why: 'A stimulus is added, and the behavior increases.' },
              { label: 'A dog gets a treat for sitting', bucket: 0, why: 'Adding a treat makes sitting more likely.' },
              { label: 'A driver buckles up to stop the car\'s beeping', bucket: 1, why: 'The beeping is removed, so buckling up increases.' },
              { label: 'Taking aspirin makes a headache go away, so you take aspirin again next time', bucket: 1, why: 'The pain is removed, and the behavior increases.' },
              { label: 'A child touches a hot stove and gets burned', bucket: 2, why: 'Pain is added, so touching the stove decreases.' },
              { label: 'A student gets extra chores for talking back', bucket: 2, why: 'Chores are added to reduce talking back.' },
              { label: 'A teen loses phone privileges for missing curfew', bucket: 3, why: 'Something wanted is removed to reduce missing curfew.' },
              { label: 'A player is benched for a game after a foul', bucket: 3, why: 'Playing time is taken away to reduce fouls.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Your alarm keeps beeping until you get out of bed, so you get up faster each morning. What is this?',
        choices: ['Negative reinforcement', 'Positive reinforcement', 'Positive punishment', 'Negative punishment'],
        answer: 0,
        explanations: [
          'Correct. Getting up removes the annoying beeping, so getting up increases.',
          'Incorrect. Nothing pleasant is added; something unpleasant is removed.',
          'Incorrect. Punishment would make the behavior less likely, but getting up increases.',
          'Incorrect. Negative punishment removes something wanted to reduce a behavior.',
        ],
      },
      checkpoints: [
        {
          question: 'A gambler keeps feeding a slot machine for hours, even after a long losing streak. Which schedule best explains this persistence?',
          choices: ['Variable ratio', 'Fixed interval', 'Continuous', 'Fixed ratio'],
          answer: 0,
          explanations: [
            'Correct. Payoffs after an unpredictable number of plays give the highest, most extinction-resistant responding.',
            'Incorrect. Fixed interval rewards the first response after a set time and gives a scalloped pattern.',
            'Incorrect. Continuous reinforcement extinguishes fastest once rewards stop.',
            'Incorrect. A fixed ratio is predictable, and responding pauses after each reward.',
          ],
        },
        {
          question: 'A cumulative record shows little responding right after each reinforcer, then faster and faster responding until the next one, repeating. Which schedule produced it?',
          choices: ['Fixed interval', 'Variable ratio', 'Variable interval', 'Continuous'],
          answer: 0,
          explanations: [
            'Correct. That scalloped pattern comes from responses only being rewarded after a set time.',
            'Incorrect. Variable ratio gives a steep, steady line with no pauses.',
            'Incorrect. Variable interval gives a slow, steady line, because the next reward could come anytime.',
            'Incorrect. Continuous reinforcement gives a steady rate, with every response rewarded.',
          ],
        },
      ],
      revisit:
        'Law of effect. Positive = add, negative = remove; reinforcement increases, punishment decreases (negative reinforcement ≠ punishment). Primary vs secondary reinforcers. ' +
        'Shaping (successive approximations), instinctive drift, superstitious behavior, learned helplessness. CRF fast to learn and extinguish; FR, VR (highest, most persistent), FI (scallop), VI (steady).',
    },
    {
      id: '3.9',
      ced: '3.9.A, 3.9.B',
      title: 'Social, Cognitive, and Neurological Factors in Learning',
      minutes: 5,
      summary:
        'Social learning: people learn by watching models and seeing others\' consequences (vicarious conditioning), especially models similar to ' +
        'themselves. Insight learning is a sudden solution with no conditioning or model. Latent learning happens without reinforcement and shows ' +
        'up later, often as a cognitive map.',
      body: String.raw`### Social learning
- **Social learning theory**: we learn by **observation**, without experiencing a consequence ourselves.
- **Vicarious conditioning**: seeing a model rewarded or punished changes how likely we are to copy them.
- **Modeling**: copying a model's behavior. The **more similar** a model is to us, the more likely we are to learn from them.
- In Bandura's **Bobo doll** study, children who watched an adult hit an inflatable doll were more likely to hit it themselves.

### Cognitive factors
- **Insight learning**: a solution appears suddenly, without any association, consequence or model. Köhler's chimpanzees suddenly stacked boxes to reach bananas.
- **Latent learning**: learning that happens without reinforcement and isn't shown until there is a reason. Tolman's rats explored a maze with no reward; once food was added, they ran it as fast as rats rewarded all along. They had formed a **cognitive map**, a mental picture of the layout.`,
      precheck: {
        question: 'A boy watches his older sister get praised for making her bed, and then starts making his own bed. What best explains this?',
        choices: ['Vicarious conditioning', 'Insight learning', 'Classical conditioning', 'Habituation'],
        answer: 0,
        explanations: [
          'Correct. He learned from seeing the consequence of his sister\'s behavior, not his own.',
          'Incorrect. Insight is a sudden solution with no model; here there was a model.',
          'Incorrect. No stimulus pairing creates an automatic response here.',
          'Incorrect. Habituation is a fading response to a repeated stimulus.',
        ],
      },
      checkpoints: [
        {
          question: 'Rats that explored a maze for days without food later found the food box as quickly as rats that had been rewarded every day. This shows',
          choices: [
            'latent learning, using a cognitive map',
            'insight learning',
            'shaping with successive approximations',
            'learned helplessness',
          ],
          answer: 0,
          explanations: [
            'Correct. They learned the layout without reinforcement and showed it once food gave a reason.',
            'Incorrect. Insight is a sudden solution to a problem, not learning through exploration.',
            'Incorrect. The rats weren\'t rewarded for steps toward a target.',
            'Incorrect. Learned helplessness is giving up after uncontrollable aversive events.',
          ],
        },
        {
          question: 'After staring at a puzzle for a while without trying anything, Lena suddenly sees the solution. What is this?',
          choices: ['Insight learning', 'Latent learning', 'Vicarious conditioning', 'Operant conditioning'],
          answer: 0,
          explanations: [
            'Correct. The solution appears suddenly, with no association, consequence or model.',
            'Incorrect. Latent learning is learning without reinforcement that shows up later, not a sudden solution.',
            'Incorrect. No one modeled the solution.',
            'Incorrect. No behavior was reinforced or punished.',
          ],
        },
      ],
      revisit:
        'Social learning: observation, vicarious conditioning, modeling (similar models), Bobo doll. Insight: sudden solution, no association or model. Latent learning: unreinforced, shown later; cognitive maps (Tolman).',
    },
  ],
};

export default pack;
