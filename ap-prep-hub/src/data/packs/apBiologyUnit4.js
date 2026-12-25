/**
 * AP Biology Unit 4: Cell Communication and Cell Cycle — study pack.
 *
 * Written against the AP Biology CED (2025, topics 4.1–4.6), including its
 * exclusion statement: no specific cyclin–Cdk pairs or growth factors.
 * Named pathways (epinephrine, quorum sensing, insulin) are the CED's
 * illustrative examples, used as examples and not as facts to memorize.
 *
 * Simulations: signal-lab, feedback-lab and cell-cycle-lab (ideas from the
 * signaling, feedback and checkpoint MicroSims in Dan McCreary's "Biology: An
 * Interactive Course", chapters 9–10, CC BY-NC-SA 4.0; see `credits`) and
 * mitosis-lab. One tutor library figure (cell-cycle) and two sorts.
 * Import-free for scripts/prerender.mjs.
 */

const figure = (use) => '```apex-figure\n' + JSON.stringify({ use }) + '\n```';
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-biology/unit-4',
  subject: 'AP Biology',
  unit: 'Unit 4: Cell Communication and Cell Cycle',
  examWeight: '10–15% of the multiple-choice section',
  intro:
    'Cells send and receive chemical messages, and those messages decide what a cell does, including whether it divides. This unit follows a ' +
    'signal from receptor to response, shows how feedback keeps a body stable, and covers the cell cycle and what happens when its controls fail.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Biology: An Interactive Course',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/biology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The signaling, feedback and checkpoint simulations are built from the MicroSim ideas in its chapters 9 and 10.',
    },
  ],
  sections: [
    {
      id: '4.1',
      ced: '4.1.A–B',
      title: 'Cell Communication',
      minutes: 5,
      summary:
        'Cells communicate by direct contact or with chemical signals. Local regulators reach nearby cells. Hormones travel through the blood to ' +
        'distant cells. Only cells with the matching receptor respond.',
      body: String.raw`### Three distances
| Distance | How | Examples |
|---|---|---|
| Touching | Direct contact between cells | Immune cells showing an antigen to each other; plant cells joined by plasmodesmata |
| Short | **Local regulators** that spread to nearby cells | Quorum sensing, morphogens in an embryo, plant immune response |
| Long | **Hormones** carried in the bloodstream | Insulin, human growth hormone, thyroid hormones, testosterone, estrogen |

You don't need to memorize the examples. The exam gives you a new one and asks how the signal reaches its target.

### Who responds?
A hormone in the blood reaches almost every cell. Only the **target cells** respond, because only they have a **receptor** that fits it.

Two cells can also respond to the same signal in different ways. They have the same receptor but different proteins inside. Epinephrine makes liver cells release glucose and makes heart muscle beat harder.

### Quorum sensing
Bacteria release a small signaling molecule all the time.
1. With few cells, the signal drifts away. Nothing happens.
2. With many cells, the signal builds up.
3. Above a threshold, the whole population switches on genes together, such as genes for glowing or for making a biofilm.

This works because the **concentration of the signal** tells each cell how crowded it is.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'How does the signal reach its target?',
            buckets: ['Direct contact', 'Local regulator', 'Hormone in the blood'],
            items: [
              { label: 'Insulin from the pancreas reaches muscle cells in the leg', bucket: 2, why: 'It travels a long distance in the bloodstream.' },
              { label: 'An immune cell touches another and shows it a piece of a virus', bucket: 0, why: 'Proteins on the two cell surfaces have to touch.' },
              { label: 'Bacteria in a colony release a molecule that their neighbors detect', bucket: 1, why: 'Quorum sensing works over short distances.' },
              { label: 'A morphogen spreads from one end of an embryo to cells close by', bucket: 1, why: 'Its concentration drops with distance, so nearby cells get different doses.' },
              { label: 'Molecules pass from one plant cell to the next through plasmodesmata', bucket: 0, why: 'The two cells are physically joined.' },
              { label: 'Estrogen from the ovaries affects bone cells', bucket: 2, why: 'The signal is made in one organ and acts in another.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A hormone is released into the bloodstream and reaches most of the body. Why do only some cells respond?',
        choices: [
          'Only those cells have a receptor for it',
          'Only those cells are near the gland',
          'Only those cells have DNA for the hormone',
          'Only those cells are touching a blood vessel',
        ],
        answer: 0,
        explanations: [
          'Correct. A cell without the matching receptor can’t detect the signal.',
          'Incorrect. Blood carries the hormone everywhere. Distance from the gland doesn’t decide who responds.',
          'Incorrect. Nearly all body cells have the same DNA. What matters is which receptor proteins a cell makes.',
          'Incorrect. The hormone diffuses out of capillaries to cells throughout the tissue.',
        ],
      },
      checkpoints: [
        {
          question: 'A species of bacteria produces light only when its population is dense. A mutant strain can’t make the signaling molecule but still has the receptor. What happens when a dense culture of the mutant is mixed with fluid from a dense normal culture?',
          choices: [
            'The mutant produces light, because it can detect the signal in the fluid',
            'The mutant stays dark, because it can’t make the signal',
            'The mutant stays dark, because its receptor is missing',
            'The mutant produces light only after it regains the gene for the signal',
          ],
          answer: 0,
          explanations: [
            'Correct. The fluid supplies the signal, and the mutant’s receptor and response still work.',
            'Incorrect. It doesn’t have to make the signal if the fluid contains it.',
            'Incorrect. The question says the receptor is still there.',
            'Incorrect. The missing part is supplied from outside, so no new gene is needed.',
          ],
        },
        {
          question: 'Which feature best separates a local regulator from a hormone?',
          choices: [
            'How far it travels to its target cells',
            'Whether it binds a receptor',
            'Whether it is a protein',
            'Whether it causes a response',
          ],
          answer: 0,
          explanations: [
            'Correct. Local regulators act on nearby cells. Hormones travel long distances in the blood.',
            'Incorrect. Both have to bind a receptor.',
            'Incorrect. Both groups include proteins and small molecules.',
            'Incorrect. Both cause responses in their target cells.',
          ],
        },
      ],
      revisit:
        'Touching cells: direct contact. Nearby cells: local regulators (quorum sensing, morphogens). Distant cells: hormones in the blood. A cell ' +
        'responds only if it has the matching receptor.',
    },
    {
      id: '4.2',
      ced: '4.2.A–B',
      title: 'Introduction to Signal Transduction',
      minutes: 9,
      summary:
        'A signal has three stages. Reception: a ligand binds a receptor protein, which changes shape. Transduction: enzymes and second messengers such ' +
        'as cAMP relay and amplify the signal. Response: the cell grows, secretes something, or changes gene expression.',
      body: String.raw`### Three stages
1. **Reception.** A **ligand** (the signal molecule) binds the **ligand-binding domain** of a receptor protein. The two fit by shape and charge, like a substrate and an active site.
2. **Transduction.** The receptor changes shape. Its part inside the cell starts a chain of relay molecules.
3. **Response.** The cell does something: grows, secretes a molecule, or turns genes on or off.

### Where is the receptor?
- **On the cell surface** for ligands that can't cross the membrane, such as proteins and other large or polar molecules. The ligand never enters the cell.
- **In the cytoplasm or nucleus** for small nonpolar ligands that can cross, such as estrogen and testosterone.

Two surface receptors to know:
- **G protein-coupled receptors.** When the ligand binds, the receptor activates a G protein on the inner side of the membrane. The G protein passes the signal on.
- **Ligand-gated ion channels.** Binding makes the channel open or close, which changes ion flow.

### How the signal grows
- In a **phosphorylation cascade**, one **kinase** adds a phosphate to the next protein and activates it. That protein activates many more. Phosphatases take the phosphates off and end the signal.
- A **second messenger** is a small molecule inside the cell that spreads quickly. **Cyclic AMP (cAMP)** is the example to know.

Each active enzyme works many times, so a few ligands can cause a very large response. This is **amplification**.

### Try it
Epinephrine tells a liver cell to break down glycogen. Slide the epinephrine from 1 to 2 and watch every number double. Then break one step at a time. Before you look, predict which numbers drop to 0.`,
      blocks: [{ type: 'sim', sim: 'signal-lab' }],
      precheck: {
        question: 'A protein hormone binds a receptor on the outside of a cell. How does the signal get inside?',
        choices: [
          'The receptor changes shape and activates molecules inside the cell',
          'The hormone passes through the membrane into the cytoplasm',
          'The hormone enters the nucleus and binds DNA',
          'The receptor detaches and carries the hormone inside',
        ],
        answer: 0,
        explanations: [
          'Correct. The shape change on the inner side passes the message on. The hormone stays outside.',
          'Incorrect. A protein is too large and polar to cross the membrane.',
          'Incorrect. That describes some small nonpolar signals whose receptors are inside the cell.',
          'Incorrect. The receptor stays in the membrane and passes the signal by changing shape.',
        ],
      },
      checkpoints: [
        {
          question: 'One epinephrine molecule leads to the release of a very large number of glucose molecules. What explains this?',
          choices: [
            'Enzymes in the pathway each act many times, so the signal is amplified',
            'Epinephrine is broken down into many glucose molecules',
            'One epinephrine molecule enters many cells',
            'Each cAMP molecule is converted into glucose',
          ],
          answer: 0,
          explanations: [
            'Correct. Each step activates more molecules than the step before.',
            'Incorrect. The glucose comes from glycogen stored in the cell.',
            'Incorrect. Epinephrine binds outside and doesn’t enter the cell.',
            'Incorrect. cAMP relays the signal. It isn’t a source of glucose.',
          ],
        },
        {
          question: 'Testosterone is a small nonpolar molecule. Where is its receptor most likely found?',
          choices: [
            'Inside the target cell',
            'On the outer surface of the target cell',
            'In the bloodstream',
            'On the cell that releases testosterone',
          ],
          answer: 0,
          explanations: [
            'Correct. A small nonpolar molecule can cross the lipid bilayer and bind a receptor in the cytoplasm or nucleus.',
            'Incorrect. Surface receptors are needed for ligands that can’t cross the membrane.',
            'Incorrect. A receptor has to be part of the target cell to change what the cell does.',
            'Incorrect. The receptor belongs to the cell that responds, not the one that sends the signal.',
          ],
        },
      ],
      revisit:
        'Reception (ligand binds, receptor changes shape), transduction (G proteins, cAMP, kinases; amplification), response. Large or polar ligands ' +
        'bind at the surface. Small nonpolar ligands bind inside.',
    },
    {
      id: '4.3',
      ced: '4.3.A–B',
      title: 'Signal Transduction Pathways',
      minutes: 7,
      summary:
        'Signals can change gene expression, cell function and phenotype, or trigger apoptosis. A mutation or chemical that changes any part of the ' +
        'pathway affects everything after it. To predict the effect, find the broken step and trace forward.',
      body: String.raw`### What a pathway can change
- **Gene expression:** the last step switches on a transcription factor, and new proteins are made. In yeast, a mating pheromone turns on mating genes.
- **Cell function:** proteins already in the cell are switched on or off. Epinephrine makes a liver cell break down glycogen.
- **Phenotype:** ethylene makes fruit cells produce ripening enzymes, so the fruit softens and changes color.
- **Apoptosis:** programmed cell death. It removes damaged cells and shapes body parts, such as the spaces between fingers.

### When a part changes
A mutation can change any domain of the receptor or any protein in the pathway. A chemical can block or activate any step.

To predict the result:
1. Find the step that changed.
2. Steps **before** it still work normally.
3. Steps **after** it follow the change: off if it is blocked, on if it is stuck on.

${steps({
  title: 'A drug blocks the kinase that cAMP activates. What happens?',
  steps: [
    { title: 'Find the step', body: 'The pathway is ligand → receptor → G protein → cAMP → kinase → response. The drug acts on the kinase.' },
    { title: 'Before the block', body: 'The ligand still binds and the G protein still works, so cAMP still rises.' },
    { title: 'After the block', body: 'The kinase is inactive, so the proteins it would phosphorylate stay inactive.' },
    { title: 'Test the prediction', body: 'Measure cAMP and the response, with and without the drug. cAMP should be about the same. The response should drop.' },
  ],
  answer: 'cAMP rises as usual, but there is no response',
})}

### Loss or gain
| Change | Without ligand | With ligand |
|---|---|---|
| Normal | off | **on** |
| Receptor can't bind the ligand | off | off |
| Receptor stuck in its active shape | **on** | **on** |

Adding more ligand can't fix a receptor that doesn't bind. A drug that acts **after** the broken step can.`,
      blocks: [],
      precheck: {
        question: 'A mutation makes a receptor unable to bind its ligand. Which treatment could restore the response?',
        choices: [
          'A drug that activates a protein later in the pathway',
          'A larger dose of the ligand',
          'A drug that blocks the receptor',
          'A drug that breaks down the ligand',
        ],
        answer: 0,
        explanations: [
          'Correct. Starting the pathway after the broken step skips the problem.',
          'Incorrect. If the receptor can’t bind the ligand, more of it won’t help.',
          'Incorrect. The receptor is already not working. Blocking it changes nothing.',
          'Incorrect. That removes the signal and can’t produce a response.',
        ],
      },
      checkpoints: [
        {
          question: 'Cells with a certain mutation divide even when no growth signal is present. Which mutation best explains this?',
          choices: [
            'A relay protein in the growth pathway is always active',
            'The receptor’s ligand-binding domain no longer fits the ligand',
            'The gene for a kinase in the growth pathway is deleted',
            'The cell no longer makes the receptor',
          ],
          answer: 0,
          explanations: [
            'Correct. A protein stuck on sends the signal forward without the ligand.',
            'Incorrect. Then the cell couldn’t respond even when the signal is present.',
            'Incorrect. Losing a kinase stops the pathway, so there would be less division.',
            'Incorrect. Without the receptor there is no response to the signal.',
          ],
        },
        {
          question: 'Caffeine slows the enzyme that breaks down cAMP. How would it affect a cell already stimulated by epinephrine?',
          choices: [
            'The response would last longer',
            'The response would stop sooner',
            'Epinephrine could no longer bind its receptor',
            'The cell would make no cAMP',
          ],
          answer: 0,
          explanations: [
            'Correct. cAMP stays in the cell longer, so the steps after it stay active.',
            'Incorrect. That would happen if cAMP were broken down faster.',
            'Incorrect. The receptor comes before cAMP and isn’t affected.',
            'Incorrect. cAMP is still made. It is removed more slowly.',
          ],
        },
      ],
      revisit:
        'Pathways change gene expression, function or phenotype, or trigger apoptosis. Find the changed step: earlier steps are normal, later steps follow ' +
        'the change. A receptor stuck on needs no ligand. A receptor that can’t bind isn’t helped by more ligand.',
    },
    {
      id: '4.4',
      ced: '4.4.A',
      title: 'Feedback',
      minutes: 7,
      summary:
        'Negative feedback reduces the original stimulus and returns a system to its set point, as with blood sugar. Positive feedback increases the ' +
        'stimulus and moves the system further from where it started, as in childbirth.',
      body: String.raw`### Negative feedback
The response **opposes** the change, so the system goes back to its **set point**. This is how organisms maintain **homeostasis**.

Blood sugar after a meal:
1. Blood glucose rises above the set point.
2. The pancreas releases **insulin**.
3. Cells take in glucose, and the liver stores it as glycogen.
4. Blood glucose falls. With less stimulus, less insulin is released.

If blood glucose falls too low, the pancreas releases **glucagon**. The liver breaks down glycogen and releases glucose.

### Positive feedback
The response **increases** the change, so the system moves further from its starting point.

- **Childbirth:** pressure on the cervix → oxytocin → stronger contractions → more pressure.
- **Lactation:** suckling → more hormone → more milk released → more suckling.
- **Fruit ripening:** ripe fruit gives off ethylene, which ripens nearby fruit, which gives off more ethylene.

Something outside the loop has to end it. Birth removes the pressure.

### Don't be misled by the names
"Negative" doesn't mean bad, and "positive" doesn't mean good. Glucagon **raises** blood sugar, but it is still part of **negative** feedback, because it opposes a drop. Ask one question: does the response reduce the original change or increase it?

### Try it
Play the meal with normal feedback. Then remove insulin and compare the two curves. Switch to childbirth and look for a set point. There isn't one.`,
      blocks: [
        { type: 'sim', sim: 'feedback-lab', props: { preset: 'glucose' } },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Negative or positive feedback?',
            buckets: ['Negative feedback', 'Positive feedback'],
            items: [
              { label: 'You overheat, you sweat, and your temperature drops', bucket: 0, why: 'Sweating opposes the rise in temperature.' },
              { label: 'One ripe banana makes the whole bunch ripen', bucket: 1, why: 'Ethylene causes ripening, which makes more ethylene.' },
              { label: 'Blood sugar falls and glucagon raises it', bucket: 0, why: 'The response opposes the drop. Raising a level can still be negative feedback.' },
              { label: 'Stretching of the cervix leads to stronger contractions', bucket: 1, why: 'The contractions cause more stretching.' },
              { label: 'High thyroid hormone stops the signal that causes its release', bucket: 0, why: 'The product shuts off its own production.' },
              { label: 'Platelets at a cut release chemicals that attract more platelets', bucket: 1, why: 'Each platelet that arrives brings more, until the cut is sealed.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which statement describes negative feedback?',
        choices: [
          'The response reduces the original stimulus',
          'The response increases the original stimulus',
          'The response harms the organism',
          'The response always lowers the level of a molecule',
        ],
        answer: 0,
        explanations: [
          'Correct. It brings the system back toward its set point.',
          'Incorrect. That is positive feedback.',
          'Incorrect. “Negative” describes the direction of the response, and it usually helps the organism.',
          'Incorrect. Glucagon raises blood glucose, and that is negative feedback because it opposes a drop.',
        ],
      },
      checkpoints: [
        {
          question: 'In a person whose cells respond weakly to insulin, what would you expect a few hours after a meal, compared with a person whose cells respond normally?',
          choices: [
            'Higher blood glucose, with insulin still present',
            'Lower blood glucose, with insulin still present',
            'Higher blood glucose, because no insulin is made',
            'The same blood glucose, because insulin is present',
          ],
          answer: 0,
          explanations: [
            'Correct. Insulin is released, but cells take in less glucose, so the level falls slowly.',
            'Incorrect. A weak response removes less glucose from the blood, not more.',
            'Incorrect. The problem is the response to insulin, not its production.',
            'Incorrect. The signal only works if the target cells respond to it.',
          ],
        },
        {
          question: 'A researcher removes the ethylene from the air around ripening tomatoes. What is the most likely result?',
          choices: [
            'Ripening slows, because the loop is interrupted',
            'Ripening speeds up, because the set point changes',
            'Ripening is unchanged, because the fruit makes its own ethylene',
            'The fruit returns to being unripe',
          ],
          answer: 0,
          explanations: [
            'Correct. Without ethylene building up, there is less signal to make more ethylene.',
            'Incorrect. Positive feedback has no set point to return to, and the signal was removed.',
            'Incorrect. The ethylene it makes is being taken away, so it can’t build up.',
            'Incorrect. Removing the signal slows further change. It doesn’t undo what has happened.',
          ],
        },
      ],
      revisit:
        'Negative feedback opposes the change and returns to a set point (insulin, glucagon). Positive feedback adds to the change until an outside event ' +
        'ends it (childbirth, ripening). Judge by the direction, not by the word.',
    },
    {
      id: '4.5a',
      ced: '4.5.A',
      title: 'The Cell Cycle',
      minutes: 8,
      summary:
        'Interphase has three stages: G₁ (growth), S (DNA is copied) and G₂ (preparation). Mitosis and cytokinesis follow. Cells that leave the cycle are ' +
        'in G₀. The share of cells seen in a stage tells you how long that stage lasts.',
      body: String.raw`### The stages
| Stage | What happens |
|---|---|
| **G₁** | The cell is active and grows. It duplicates organelles and cytosol. |
| **S** | DNA is copied. Each chromosome becomes two **sister chromatids** joined at a **centromere**. |
| **G₂** | The cell makes proteins and a lot of ATP. Centrosomes replicate. |
| **M** | Mitosis divides the nucleus. |
| **Cytokinesis** | The cytoplasm divides. |

G₁, S and G₂ together are **interphase**. The cell isn't resting then. It does most of its growth and work.

**G₀** is a stage outside the cycle, where cells don't divide. Some, like liver cells, can return when they get the right signal. Others, like most nerve cells, never do.

${figure('cell-cycle')}

### Counting chromosomes
Count **centromeres** to count chromosomes. Take a cell with 8 chromosomes in G₁.

| Stage | Chromosomes | Chromatids | DNA |
|---|---|---|---|
| G₁ | 8 | none joined | 1× |
| G₂ | 8 | 16 | 2× |
| Each new cell | 8 | none joined | 1× |

S phase **doubles the DNA but not the number of chromosomes**.

### How long is each stage?
In a tissue where cells divide at random times, the fraction of cells in a stage equals the fraction of time spent in it.

${steps({
  title: 'A student counts 500 onion root tip cells. 30 are in prophase. The cycle takes 24 hours. How long is prophase?',
  steps: [
    { title: 'Fraction of cells', body: '$\\frac{30}{500} = 0.06$, or 6%' },
    { title: 'Fraction of the cycle', body: 'Prophase takes 6% of 24 hours: $0.06 \\times 24 = 1.44$ hours.' },
    { title: 'Convert if asked', body: '$1.44 \\times 60 = 86.4$ minutes' },
  ],
  answer: 'About 1.4 hours, or 86 minutes',
})}`,
      blocks: [],
      precheck: {
        question: 'A cell has 12 chromosomes in G₁. How many chromosomes and chromatids does it have in G₂?',
        choices: [
          '12 chromosomes and 24 chromatids',
          '24 chromosomes and 24 chromatids',
          '24 chromosomes and 48 chromatids',
          '12 chromosomes and 12 chromatids',
        ],
        answer: 0,
        explanations: [
          'Correct. Each chromosome was copied in S phase and its two chromatids are still joined at one centromere.',
          'Incorrect. Sister chromatids joined at a centromere count as one chromosome.',
          'Incorrect. The DNA doubles once, so there are 24 chromatids, still in 12 chromosomes.',
          'Incorrect. After S phase each chromosome has two chromatids.',
        ],
      },
      checkpoints: [
        {
          question: 'In a sample of 800 cells from a growing tissue, 40 are in mitosis. The cell cycle takes 20 hours. About how long does mitosis take?',
          choices: ['1 hour', '2 hours', '4 hours', '30 minutes'],
          answer: 0,
          explanations: [
            'Correct. 40/800 = 5%, and 5% of 20 hours is 1 hour.',
            'Incorrect. That would need 10% of the cells, or 80 cells.',
            'Incorrect. That would need 20% of the cells. 40/800 is 5%.',
            'Incorrect. That would need 2.5% of the cells, or 20 cells.',
          ],
        },
        {
          question: 'A cell is given a chemical that stops DNA replication. In which stage will it be stuck?',
          choices: ['S', 'G₁', 'G₂', 'Anaphase'],
          answer: 0,
          explanations: [
            'Correct. DNA is copied in S phase, so the cell can’t finish that stage.',
            'Incorrect. G₁ comes before DNA replication, so the cell can complete it.',
            'Incorrect. The cell can’t reach G₂ until its DNA is copied.',
            'Incorrect. Anaphase comes after replication, so the cell never gets there.',
          ],
        },
      ],
      revisit:
        'G₁ grow, S copy DNA, G₂ prepare, then mitosis and cytokinesis. G₀ is outside the cycle. S phase doubles DNA and chromatids, not chromosomes. ' +
        'Fraction of cells in a stage × cycle length = time in that stage.',
    },
    {
      id: '4.5b',
      ced: '4.5.B',
      title: 'Mitosis and Cytokinesis',
      minutes: 7,
      summary:
        'Mitosis gives each daughter cell a complete, identical copy of the genome. The order is prophase, metaphase, anaphase, telophase. Cytokinesis then ' +
        'splits the cell, with a cleavage furrow in animals or a cell plate in plants.',
      body: String.raw`### What mitosis is for
One parent cell makes two **genetically identical** daughter cells. Organisms use it for **growth**, **tissue repair** and **asexual reproduction**.

### The four phases
1. **Prophase:** chromatids condense. The mitotic spindle starts to form. Centrosomes move to opposite poles.
2. **Metaphase:** spindle fibers line up the chromosomes along the cell's equator.
3. **Anaphase:** sister chromatids separate. Spindle fibers pull them toward the poles.
4. **Telophase:** the spindle breaks down, and a new nuclear envelope forms around each set.

### Cytokinesis
- **Animal cells** pinch in with a **cleavage furrow**.
- **Plant cells** build a **cell plate** in the middle, because a stiff cell wall can't pinch.

### Why the copies are identical
DNA replication made two identical chromatids. The spindle attaches each one to a different pole, so each daughter cell gets one copy of every chromosome. If either step fails, the daughter cells differ.

### Try it
Step through the phases and watch the chromosome count. It doubles in anaphase, when each chromatid becomes its own chromosome, and goes back to 4 per cell after cytokinesis. Then block the spindle and see where the cell stops.`,
      blocks: [
        { type: 'sim', sim: 'mitosis-lab' },
        {
          type: 'sim',
          sim: 'timeline-order',
          props: {
            title: 'Put the events of one division in order',
            hideYears: true,
            instruction: 'tap the events in the order they happen',
            events: [
              { year: 1, label: 'DNA is replicated' },
              { year: 2, label: 'Chromatids condense and the spindle starts to form' },
              { year: 3, label: 'Chromosomes line up at the equator' },
              { year: 4, label: 'Sister chromatids move to opposite poles' },
              { year: 5, label: 'A nuclear envelope forms around each set' },
              { year: 6, label: 'The cytoplasm finishes dividing' },
            ],
          },
        },
      ],
      precheck: {
        question: 'What happens in anaphase?',
        choices: [
          'Sister chromatids separate and move to opposite poles',
          'Chromosomes line up along the equator',
          'DNA is copied',
          'New nuclear envelopes form',
        ],
        answer: 0,
        explanations: [
          'Correct. Spindle fibers pull one chromatid from each pair to each pole.',
          'Incorrect. That is metaphase, just before.',
          'Incorrect. DNA is copied in S phase, before mitosis begins.',
          'Incorrect. That is telophase, just after.',
        ],
      },
      checkpoints: [
        {
          question: 'A body cell with 46 chromosomes divides by mitosis. How many chromosomes does each daughter cell have?',
          choices: ['46', '23', '92', '44'],
          answer: 0,
          explanations: [
            'Correct. The DNA is copied once and divided once, so the number stays the same.',
            'Incorrect. Halving the number happens in meiosis, which you study in Unit 5.',
            'Incorrect. The parent cell briefly has 92 separated chromosomes in anaphase, and then they are split between two cells.',
            'Incorrect. Losing two chromosomes would be an error in division.',
          ],
        },
        {
          question: 'A drug keeps spindle fibers from shortening after the chromosomes line up. What would you see most often in treated cells?',
          choices: [
            'Chromosomes lined up at the equator',
            'Two sets of chromosomes at opposite poles',
            'Uncondensed DNA inside a nucleus',
            'Two nuclei in one cell',
          ],
          answer: 0,
          explanations: [
            'Correct. Without shortening fibers, chromatids can’t move to the poles, so cells pile up in metaphase.',
            'Incorrect. The fibers have to shorten to move chromatids to the poles.',
            'Incorrect. That is interphase. These cells have already condensed their chromosomes.',
            'Incorrect. Two nuclei form only after the chromatids have moved apart.',
          ],
        },
      ],
      revisit:
        'Prophase (condense, spindle forms), metaphase (line up), anaphase (chromatids separate), telophase (new nuclei), then cytokinesis: furrow in ' +
        'animals, cell plate in plants. Two identical cells with the same chromosome number as the parent.',
    },
    {
      id: '4.6',
      ced: '4.6.A–B',
      title: 'Regulation of the Cell Cycle',
      minutes: 7,
      summary:
        'Checkpoints stop the cycle if something is wrong. Cyclins and cyclin-dependent kinases (Cdks) move it forward. When control fails, a cell may die ' +
        'by apoptosis or keep dividing and lead to cancer.',
      body: String.raw`### Checkpoints
A checkpoint is a control point where the cell stops unless conditions are right.

| Checkpoint | It asks |
|---|---|
| **G₁** | Is there a growth signal? Is the cell large enough? Is the DNA undamaged? |
| **G₂** | Was all the DNA copied correctly? |
| **M** | Is every chromosome attached to the spindle? |

A cell that fails can wait and fix the problem, leave for G₀, or die by **apoptosis**.

### Cyclins and Cdks
- **Cdks** are kinases. Their amount stays about the same all through the cycle, but on their own they are inactive.
- **Cyclins** rise and fall. When a cyclin builds up, it binds a Cdk and activates it.
- The active pair phosphorylates proteins that start the next stage. Then the cyclin is broken down, and the Cdk turns off.

So the **changing** cyclin level is what times the cycle. You don't need the names of specific cyclin–Cdk pairs. The exam excludes them.

### When control fails
**Cancer** is uncontrolled cell division. It usually takes several mutations in one line of cells. They fall into two groups:
- A protein that **promotes** division becomes too active, like a stuck gas pedal.
- A protein that **stops** division is lost, like failed brakes. One example is a checkpoint protein that detects damaged DNA.

Many cancer treatments damage DNA or block the spindle. They hit cells that divide often the hardest, which also explains side effects such as hair loss.

### Try it
Damage the DNA in G₁ and play the cycle. The cell stops. Now break the checkpoints and play it again with the same damage. Watch the cyclin graph too: it peaks as the cell enters M.`,
      blocks: [{ type: 'sim', sim: 'cell-cycle-lab' }],
      precheck: {
        question: 'Why does a Cdk become active only at certain points in the cell cycle?',
        choices: [
          'It needs a cyclin, and cyclin levels rise and fall',
          'The cell makes the Cdk only at those points',
          'The Cdk is damaged and repaired during each cycle',
          'The Cdk works only when DNA is damaged',
        ],
        answer: 0,
        explanations: [
          'Correct. The Cdk is there all along. The cyclin is what changes.',
          'Incorrect. Cdk levels stay about the same through the cycle.',
          'Incorrect. It is switched on and off by cyclin binding, not by damage.',
          'Incorrect. DNA damage stops the cycle. It doesn’t activate the Cdks that move it forward.',
        ],
      },
      checkpoints: [
        {
          question: 'A mutation stops a cell from making a protein that detects damaged DNA at the G₁ checkpoint. What is the most likely effect?',
          choices: [
            'Cells with damaged DNA keep dividing and pass on mutations',
            'Cells stop permanently in G₁',
            'Cells with damaged DNA die sooner by apoptosis',
            'Cells skip S phase and divide without copying DNA',
          ],
          answer: 0,
          explanations: [
            'Correct. With the damage undetected, nothing stops the cell, and mutations can build up toward cancer.',
            'Incorrect. The protein is what stops the cell. Without it the cell goes on.',
            'Incorrect. Apoptosis needs the damage to be detected first.',
            'Incorrect. The order of the stages doesn’t change. The check is missing.',
          ],
        },
        {
          question: 'Researchers block the breakdown of the cyclin that starts mitosis. What would you expect?',
          choices: [
            'Its Cdk stays active, and the cell has trouble leaving mitosis',
            'Its Cdk never becomes active, and the cell stays in G₂',
            'The cell enters G₀ right after S phase',
            'The cell divides normally, because Cdk levels don’t change',
          ],
          answer: 0,
          explanations: [
            'Correct. The cyclin has to be broken down to turn its Cdk off, and that lets the cell finish mitosis.',
            'Incorrect. That would happen if the cyclin were never made.',
            'Incorrect. The cyclin is still present, which pushes the cell into mitosis.',
            'Incorrect. The amount of Cdk is steady, but its activity depends on the cyclin.',
          ],
        },
      ],
      revisit:
        'G₁, G₂ and M checkpoints stop a cell with a problem. Cdk levels are steady; cyclins rise, activate them, and are broken down. Broken control ' +
        'leads to cancer or apoptosis. Specific cyclin–Cdk pairs aren’t tested.',
    },
  ],
};

export default pack;
