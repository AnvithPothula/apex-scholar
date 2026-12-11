/**
 * AP Biology Unit 3: Cellular Energetics — study pack.
 *
 * Written against the AP Biology CED (2025, topics 3.1–3.5), including its
 * exclusion statements: no Gibbs free energy equation, no memorized steps,
 * intermediates or enzyme names for glycolysis, the Krebs cycle or the Calvin
 * cycle (ATP synthase excepted), and no full names of electron carriers.
 *
 * Two Apex simulations: enzyme-lab (temperature, pH, substrate and inhibitors,
 * modeled on the enzyme MicroSims in Dan McCreary's "Biology: An Interactive
 * Course", CC BY-NC-SA 4.0; see `credits`) and chemiosmosis-lab (remove O₂,
 * add an uncoupler, block ATP synthase). Two tutor library figures
 * (photosynthesis, cellular-respiration) and one sort. Same shape as
 * apBiologyUnit2.js. Import-free for scripts/prerender.mjs.
 */

const figure = (use) => '```apex-figure\n' + JSON.stringify({ use }) + '\n```';

const pack = {
  slug: 'ap-biology/unit-3',
  subject: 'AP Biology',
  unit: 'Unit 3: Cellular Energetics',
  examWeight: '12–16% of the multiple-choice section',
  intro:
    'Every cell needs a steady supply of energy, and enzymes control how fast it flows. This unit covers how enzymes work and ' +
    'what changes their speed, why life needs energy input, and the two pathways that capture and release it: photosynthesis ' +
    'and cellular respiration, which share one trick, a proton gradient that drives ATP synthase.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Biology: An Interactive Course',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/biology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The enzyme simulation is rebuilt from its Enzyme Kinetics Explorer and Temperature and pH Effects MicroSims.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: '3.1.A',
      title: 'Enzymes',
      minutes: 6,
      summary:
        'Enzymes are proteins that speed up reactions by lowering the activation energy. A substrate must fit the active site in ' +
        'both shape and charge. The enzyme is not used up, and it does not change how much energy the reaction releases.',
      body: String.raw`### What an enzyme does
- Enzymes are **biological catalysts**, almost always **proteins**.
- They speed up reactions by **lowering the activation energy**, the energy needed to start the reaction.
- They do **not** change the overall energy released or absorbed, and they are **not used up**. One enzyme handles substrate after substrate.

### The enzyme-substrate complex
The **substrate** binds the enzyme's **active site**. For the reaction to happen, the substrate's **shape and charge** must be compatible with the active site. Binding forms the **enzyme-substrate complex**; the enzyme then releases the **products** and is ready again.

Because the fit depends on the active site's 3D shape, and that shape depends on the protein's folding (Unit 1), anything that changes the folding changes the enzyme's activity. That is topic 3.2.

### Designing an enzyme experiment (skill 3.C)
A classic lab: catalase breaks down hydrogen peroxide into water and O₂, and you measure O₂ produced per minute.
| Part | Example |
|---|---|
| Independent variable | Temperature of the water bath |
| Dependent variable | Rate of O₂ production |
| Controlled variables | Enzyme amount, substrate concentration, volume, pH |
| Negative control | Boiled (denatured) enzyme, or no enzyme: shows the reaction is slow without an active enzyme |`,
      precheck: {
        question: 'How does an enzyme speed up a chemical reaction?',
        choices: [
          'It lowers the activation energy of the reaction',
          'It adds energy to the substrate',
          'It increases the total energy released by the reaction',
          'It is consumed as a reactant in the reaction',
        ],
        answer: 0,
        explanations: [
          'Correct. A lower energy barrier means more molecules can react at a given temperature.',
          'Incorrect. Enzymes don\'t supply energy; they lower the barrier.',
          'Incorrect. The overall energy change is the same with or without the enzyme.',
          'Incorrect. Enzymes are not used up; they are released unchanged.',
        ],
      },
      checkpoints: [
        {
          question: 'A substrate has a negatively charged region where the active site also has a negatively charged region. What is the most likely result?',
          choices: [
            'The substrate binds poorly, so the reaction is slow or does not occur',
            'The substrate binds more tightly, speeding up the reaction',
            'The enzyme changes its active site to match any substrate',
            'The reaction releases more energy',
          ],
          answer: 0,
          explanations: [
            'Correct. Like charges repel, so shape and charge are not compatible.',
            'Incorrect. Like charges repel; they do not attract.',
            'Incorrect. The active site can adjust slightly as the substrate binds, but it cannot fit just any molecule.',
            'Incorrect. Binding does not change the reaction\'s overall energy.',
          ],
        },
        {
          question: 'A student tests catalase activity at 10, 20, 30 and 40 °C. Which is the best negative control?',
          choices: [
            'A tube with boiled catalase and hydrogen peroxide',
            'A tube with catalase and hydrogen peroxide at 30 °C',
            'A tube with twice as much catalase',
            'A tube at 50 °C with catalase and hydrogen peroxide',
          ],
          answer: 0,
          explanations: [
            'Correct. Denatured enzyme shows how much reaction happens without active catalase.',
            'Incorrect. That is one of the experimental groups.',
            'Incorrect. That changes a variable that should be held constant.',
            'Incorrect. That adds another level of the independent variable, not a control.',
          ],
        },
      ],
      revisit:
        'Enzymes: protein catalysts, lower activation energy, not used up, don\'t change ΔE of the reaction. Substrate shape + charge must ' +
        'fit the active site → enzyme-substrate complex. Experiments: IV, DV, controlled variables, negative control (boiled enzyme).',
    },
    {
      id: '3.2',
      ced: '3.2.A, 3.2.B',
      title: 'Environmental Impacts on Enzyme Function',
      minutes: 8,
      summary:
        'Temperature and pH outside an enzyme\'s optimal range disrupt hydrogen bonds and change the active site, and extreme values ' +
        'denature it. Below the optimum, slower molecules collide less often. More substrate speeds the reaction until every active ' +
        'site is busy. Competitive inhibitors block the active site; noncompetitive inhibitors bind elsewhere.',
      body: String.raw`### Temperature
- **Below the optimum**: raising the temperature makes molecules move faster, so enzymes and substrates **collide more often** and the rate rises.
- **Above the optimum**: heat **disrupts the hydrogen bonds** that hold the enzyme's shape. The active site changes, and the rate falls fast.
- Far enough above, the enzyme is **denatured** and cannot catalyze the reaction at all.

### pH
Each enzyme has an **optimal pH**. Pepsin works in the stomach near pH 2; salivary amylase near pH 7. Outside the range, changed H⁺ concentration alters charges and hydrogen bonds, so the active site distorts. Extremes denature the enzyme.

Denaturation is **sometimes reversible**: if conditions return to normal, some enzymes refold and regain activity.

### Substrate and product concentrations
The relative amounts of substrate and product affect how efficiently a reaction proceeds. More substrate means more collisions and a faster rate, until the enzymes are **saturated**: every active site is busy, and the rate levels off.

### Inhibitors
| | Competitive | Noncompetitive |
|---|---|---|
| Binds | The **active site** (reversibly) | An **allosteric site**, elsewhere on the enzyme |
| Effect | Blocks substrate from binding | Changes the enzyme's shape and activity |
| More substrate? | **Overcomes it**: substrate outcompetes the inhibitor | **Doesn't help**: the maximum rate stays lower |

Try it: compare the competitive and noncompetitive inhibitors at low and high substrate, then push the temperature past the optimum.`,
      blocks: [{ type: 'sim', sim: 'enzyme-lab' }],
      precheck: {
        question: 'Why does an enzyme\'s activity fall sharply when the temperature rises well above its optimum?',
        choices: [
          'Heat disrupts hydrogen bonds, changing the shape of the active site',
          'The molecules move too slowly to collide',
          'The substrate is used up faster',
          'Heat converts the enzyme into a competitive inhibitor',
        ],
        answer: 0,
        explanations: [
          'Correct. Loss of shape means the substrate no longer fits; that is denaturation.',
          'Incorrect. Molecules move faster at higher temperatures.',
          'Incorrect. The drop comes from the enzyme changing, not the substrate running out.',
          'Incorrect. Heat changes the enzyme\'s folding; it does not turn it into an inhibitor.',
        ],
      },
      checkpoints: [
        {
          question: 'Adding much more substrate restores an inhibited reaction to nearly its normal maximum rate. What type of inhibitor is most likely present?',
          choices: [
            'A competitive inhibitor that binds the active site',
            'A noncompetitive inhibitor that binds an allosteric site',
            'An inhibitor that permanently denatures the enzyme',
            'No inhibitor; the enzyme was saturated',
          ],
          answer: 0,
          explanations: [
            'Correct. Excess substrate outcompetes the inhibitor for the active site.',
            'Incorrect. Noncompetitive inhibition lowers the maximum rate no matter how much substrate is added.',
            'Incorrect. A denatured enzyme would not recover with more substrate.',
            'Incorrect. A saturated enzyme does not speed up when more substrate is added.',
          ],
        },
        {
          question: 'Pepsin is moved from the stomach (pH 2) into the small intestine (pH 8). What is the most likely effect?',
          choices: [
            'Its activity drops because the pH change alters its active site',
            'Its activity rises because more H⁺ is available',
            'Its activity is unchanged because enzymes are not affected by pH',
            'It becomes a different enzyme that digests fats',
          ],
          answer: 0,
          explanations: [
            'Correct. pH 8 is far from pepsin\'s optimum, so its shape and activity change.',
            'Incorrect. pH 8 has far less H⁺ than pH 2.',
            'Incorrect. pH affects charges and hydrogen bonds, so it affects every enzyme.',
            'Incorrect. A change in shape does not give an enzyme a new function.',
          ],
        },
      ],
      revisit:
        'Temperature: below optimum → fewer collisions; above → H-bonds break, active site changes, denaturation (sometimes reversible). ' +
        'pH optimum (pepsin ~2, amylase ~7). More substrate → faster until saturated. Competitive (active site, overcome by substrate) vs noncompetitive (allosteric, not overcome).',
    },
    {
      id: '3.3',
      ced: '3.3.A, 3.3.B',
      title: 'Cellular Energy',
      minutes: 5,
      summary:
        'Living things need a constant input of energy to stay ordered, and they do not break the laws of thermodynamics. Cells ' +
        'couple energy-releasing reactions to energy-requiring ones, and use step-by-step pathways to transfer energy in controlled ' +
        'amounts. Core pathways like glycolysis are shared by all three domains, which supports common ancestry.',
      body: String.raw`### Order costs energy
- **All living systems require an input of energy.** Plants capture light; animals eat food.
- Life is highly ordered, but it does **not** break the laws of thermodynamics. Energy input must exceed the energy lost (much of it as heat) to keep that order and power cellular processes.
- A significant loss of order or energy flow results in **death**.

You need the idea of free energy, but not the Gibbs free energy equation: it is outside the exam.

### Coupling
Cells pair reactions. An energy-releasing process (such as **ATP → ADP + Pi**) powers an energy-requiring one (such as building a protein or pumping ions against a gradient). ATP is the cell's go-between: respiration recharges it, and cellular work spends it.

### Pathways run in steps
Energy-related pathways are **sequential**: the product of one reaction is the reactant for the next. Small steps release energy in controlled amounts that cells can capture, rather than all at once as heat. Each step has its own enzyme, so the pathway can be regulated at any step.

### Evidence of common ancestry
Core metabolic pathways, such as **glycolysis** and **oxidative phosphorylation**, are conserved across all three domains: Archaea, Bacteria and Eukarya. The simplest explanation is that all three inherited them from a common ancestor.`,
      precheck: {
        question: 'Which statement about energy in living organisms is correct?',
        choices: [
          'Organisms need a continuous energy input to maintain their order',
          'Living things create energy from nothing, which keeps them ordered',
          'Organisms are exempt from the second law of thermodynamics',
          'Energy input is needed only during growth',
        ],
        answer: 0,
        explanations: [
          'Correct. Energy input must exceed energy loss to maintain order and power cell processes.',
          'Incorrect. Energy is converted, never created.',
          'Incorrect. Life obeys the laws of thermodynamics; it stays ordered by constantly taking in energy.',
          'Incorrect. Maintenance needs energy all the time; losing energy flow leads to death.',
        ],
      },
      checkpoints: [
        {
          question: 'Why do cells break down glucose in many small steps rather than one?',
          choices: [
            'Small steps release energy in amounts the cell can capture, instead of losing most of it as heat',
            'One step would require more enzymes than many steps',
            'Glucose cannot be broken down in a single reaction under any conditions',
            'Small steps increase the total energy stored in glucose',
          ],
          answer: 0,
          explanations: [
            'Correct. Sequential pathways allow a controlled transfer of energy, with each product feeding the next step.',
            'Incorrect. Many steps use more enzymes, not fewer.',
            'Incorrect. Burning glucose releases its energy at once, as heat and light.',
            'Incorrect. The total energy in glucose is fixed; pathways only control how it is released.',
          ],
        },
        {
          question: 'Glycolysis occurs in nearly all organisms in Archaea, Bacteria and Eukarya. What does this best support?',
          choices: [
            'All three domains share a common ancestor',
            'Glycolysis evolved separately in each domain',
            'Only eukaryotes perform cellular respiration',
            'Glycolysis requires mitochondria',
          ],
          answer: 0,
          explanations: [
            'Correct. A conserved core pathway is evidence of common ancestry.',
            'Incorrect. Independent origins of an identical pathway is a much less likely explanation.',
            'Incorrect. Prokaryotes also respire.',
            'Incorrect. Glycolysis happens in the cytosol, and prokaryotes have no mitochondria.',
          ],
        },
      ],
      revisit:
        'Life needs constant energy input to stay ordered (no law broken; no Gibbs equation on the exam). Coupling: ATP → ADP + Pi powers work. ' +
        'Pathways are sequential for controlled energy transfer. Glycolysis and oxidative phosphorylation conserved across 3 domains → common ancestry.',
    },
    {
      id: '3.4',
      ced: '3.4.A, 3.4.B',
      title: 'Photosynthesis',
      minutes: 9,
      summary:
        'Photosynthesis uses CO₂, water and light to make carbohydrates and O₂. In the thylakoid membranes, light excites electrons ' +
        'in photosystems II and I; water is split to replace them; an electron transport chain builds a proton gradient that drives ' +
        'ATP synthase; and NADP⁺ is reduced to NADPH. The Calvin cycle in the stroma uses that ATP and NADPH to fix CO₂ into sugar.',
      body: String.raw`### The big picture
**CO₂ + H₂O + light energy → carbohydrate + O₂**

Photosynthesis first evolved in **prokaryotes**. Cyanobacterial photosynthesis produced the **oxygen in Earth's atmosphere**, and eukaryotic photosynthesis is built on those prokaryotic pathways (chloroplasts descend from cyanobacteria).

### Where it happens
| Part of the chloroplast | What happens there |
|---|---|
| **Thylakoid membranes** (stacked into **grana**) | Light reactions: chlorophyll in **photosystems I and II**, an electron transport chain, ATP synthase |
| **Stroma** (fluid around the thylakoids) | **Calvin cycle**: carbon fixation |

${figure('photosynthesis')}

### Light reactions, step by step
1. Chlorophyll in **photosystem II** absorbs light, boosting electrons to a higher energy level.
2. **Water splits** to replace the lost electrons, releasing O₂.
3. Electrons pass through the **ETC** to **photosystem I** in a series of oxidation-reduction reactions. The energy pumps H⁺ **into the thylakoid space**: high H⁺ inside, low in the stroma.
4. Light boosts the electrons again in photosystem I, and they reduce **NADP⁺ to NADPH**.
5. H⁺ flows back out through **ATP synthase**, which makes ATP from ADP + Pi. This is **photophosphorylation** (chemiosmosis in a chloroplast).

### The Calvin cycle
ATP and NADPH from the light reactions power the production of carbohydrates from CO₂ in the stroma. ADP and NADP⁺ go back to the light reactions to be recharged, which is why the Calvin cycle stops when the light reactions do.

You don't need the Calvin cycle's steps, molecules or enzyme names (except ATP synthase), or the names of the electron carriers.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Light reactions or Calvin cycle?',
            buckets: ['Light reactions (thylakoid)', 'Calvin cycle (stroma)'],
            items: [
              { label: 'Water is split and O₂ is released', bucket: 0, why: 'Photosystem II splits water to replace its electrons.' },
              { label: 'Electrons are boosted to a higher energy level', bucket: 0, why: 'Chlorophyll in photosystems II and I absorbs light.' },
              { label: 'NADP⁺ is reduced to NADPH', bucket: 0, why: 'This happens at the end of the electron transport chain, at photosystem I.' },
              { label: 'H⁺ flows through ATP synthase to make ATP', bucket: 0, why: 'The proton gradient is across the thylakoid membrane.' },
              { label: 'CO₂ is fixed into an organic molecule', bucket: 1, why: 'Carbon fixation is the Calvin cycle\'s job.' },
              { label: 'ATP and NADPH are used up', bucket: 1, why: 'They supply the energy and electrons to build sugar.' },
              { label: 'Carbohydrate is produced', bucket: 1, why: 'The sugar comes out of the Calvin cycle.' },
              { label: 'ADP and NADP⁺ are released to be recharged', bucket: 1, why: 'They return to the light reactions.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Where does the O₂ released by photosynthesis come from?',
        choices: [
          'Water split in the light reactions',
          'CO₂ split in the Calvin cycle',
          'Glucose broken down in the stroma',
          'ATP made by ATP synthase',
        ],
        answer: 0,
        explanations: [
          'Correct. Splitting water replaces electrons lost from photosystem II and releases O₂.',
          'Incorrect. The carbon and oxygen in CO₂ end up in sugar.',
          'Incorrect. Photosynthesis makes glucose; it does not break it down.',
          'Incorrect. ATP synthase makes ATP from ADP and phosphate, not O₂.',
        ],
      },
      checkpoints: [
        {
          question: 'A chemical makes the thylakoid membrane leaky to H⁺. Which effect is most likely?',
          choices: [
            'ATP production in the chloroplast drops, so the Calvin cycle slows',
            'More ATP is made because H⁺ moves faster',
            'Water stops being split immediately',
            'The Calvin cycle speeds up because it no longer needs ATP',
          ],
          answer: 0,
          explanations: [
            'Correct. Without a proton gradient, ATP synthase can\'t make ATP, and the Calvin cycle needs that ATP.',
            'Incorrect. H⁺ that leaks back bypasses ATP synthase, so less ATP is made.',
            'Incorrect. The leak affects the gradient, not the water-splitting step directly.',
            'Incorrect. The Calvin cycle always needs ATP and NADPH.',
          ],
        },
        {
          question: 'A plant is moved from light into darkness. What happens to the Calvin cycle soon after?',
          choices: [
            'It slows and stops, because the light reactions no longer supply ATP and NADPH',
            'It speeds up, because it is the "dark reaction"',
            'It continues unchanged, because it does not use light directly',
            'It begins splitting water instead',
          ],
          answer: 0,
          explanations: [
            'Correct. It depends on ATP and NADPH from the light reactions.',
            'Incorrect. The old name "dark reaction" is misleading; it runs in light.',
            'Incorrect. It does not absorb light, but it needs the products of the light reactions.',
            'Incorrect. Splitting water belongs to the light reactions.',
          ],
        },
      ],
      revisit:
        'CO₂ + H₂O + light → carbohydrate + O₂. First evolved in prokaryotes; cyanobacteria oxygenated the atmosphere. Thylakoids (grana): PSII → water split → ETC ' +
        'pumps H⁺ into the thylakoid → PSI → NADPH; ATP synthase (photophosphorylation). Stroma: Calvin cycle uses ATP + NADPH to fix CO₂.',
    },
    {
      id: '3.5',
      ced: '3.5.A, 3.5.B',
      title: 'Cellular Respiration',
      minutes: 10,
      summary:
        'Cellular respiration releases energy from macromolecules to make ATP. Glycolysis in the cytosol makes ATP, NADH and ' +
        'pyruvate. Pyruvate is oxidized in the mitochondrion, and the Krebs cycle in the matrix releases CO₂ and loads NADH and ' +
        'FADH₂. Their electrons go down the ETC in the inner membrane to O₂, building a proton gradient that drives ATP synthase. ' +
        'Without O₂, fermentation keeps glycolysis going.',
      body: String.raw`### Stage by stage
| Stage (input) | Where | Products |
|---|---|---|
| **Glycolysis** (glucose) | Cytosol | Pyruvate, ATP, NADH; no O₂ needed |
| **Pyruvate oxidation and Krebs cycle** (pyruvate) | Mitochondrial matrix | CO₂, ATP, NADH, FADH₂ |
| **ETC and oxidative phosphorylation** (NADH, FADH₂, O₂) | Inner mitochondrial membrane | Most of the ATP, H₂O |

${figure('cellular-respiration')}

You don't need the steps, intermediates or enzyme names of glycolysis or the Krebs cycle, or the names of the electron carriers.

### The electron transport chain and chemiosmosis
- NADH and FADH₂ deliver electrons to the ETC. Electrons pass through a series of **oxidation-reduction reactions** to the **terminal electron acceptor, O₂**, forming water. Anaerobic prokaryotes use other acceptors.
- The energy pumps H⁺ **into the intermembrane space**: high H⁺ outside the inner membrane, low in the matrix. So the **matrix has a higher pH** than the intermembrane space.
- H⁺ flows back through **ATP synthase**, making ATP from ADP + Pi: **oxidative phosphorylation**.
- The inner membrane is **folded** (cristae), which increases surface area for more ETCs and ATP synthase.
- **Decoupling** electron transport from ATP synthesis releases the energy as **heat**. Brown fat in mammals uses a natural uncoupling protein to keep the body warm.

In prokaryotes the same process runs across the **plasma membrane**.

### Two ETCs, one design
| | Photosynthesis | Respiration |
|---|---|---|
| Membrane | Thylakoid | Inner mitochondrial |
| H⁺ pumped into | Thylakoid space | Intermembrane space |
| Electrons come from | Water | NADH and FADH₂ |
| Final electron acceptor | NADP⁺ | O₂ |

Try the three classic experiments below: take away O₂, add an uncoupler, then block ATP synthase.

### Without oxygen: fermentation
With no O₂, the ETC stops and NADH piles up. **Fermentation** turns NADH back into NAD⁺, so **glycolysis can keep making ATP**. It produces organic molecules such as **alcohol** (yeast) or **lactic acid** (your muscles). Respiration and fermentation are found in all forms of life.`,
      blocks: [{ type: 'sim', sim: 'chemiosmosis-lab' }],
      precheck: {
        question: 'What is the final electron acceptor in aerobic cellular respiration?',
        choices: ['Oxygen', 'NAD⁺', 'Pyruvate', 'Carbon dioxide'],
        answer: 0,
        explanations: [
          'Correct. O₂ accepts electrons at the end of the chain and forms water.',
          'Incorrect. NAD⁺ picks up electrons earlier and delivers them to the chain as NADH.',
          'Incorrect. Pyruvate is the product of glycolysis; it accepts electrons only in fermentation.',
          'Incorrect. CO₂ is a waste product released in the Krebs cycle.',
        ],
      },
      checkpoints: [
        {
          question: 'Cells are treated with a drug that lets H⁺ cross the inner mitochondrial membrane freely. Which result is most likely?',
          choices: [
            'O₂ use continues, ATP production drops and more heat is released',
            'O₂ use stops and ATP production rises',
            'The matrix pH drops far below the intermembrane space pH, and ATP rises',
            'Glycolysis stops because pyruvate cannot be made',
          ],
          answer: 0,
          explanations: [
            'Correct. That is an uncoupler: electrons still flow to O₂, but the gradient\'s energy is lost as heat.',
            'Incorrect. The ETC keeps running; only ATP synthesis falls.',
            'Incorrect. A leaky membrane erases the gradient instead of reversing it.',
            'Incorrect. Glycolysis is in the cytosol and does not depend on the gradient.',
          ],
        },
        {
          question: 'Why can yeast keep making ATP without oxygen?',
          choices: [
            'Fermentation regenerates NAD⁺, so glycolysis can continue',
            'Fermentation runs the electron transport chain without O₂',
            'The Krebs cycle speeds up to replace oxidative phosphorylation',
            'Without oxygen, ATP synthase spins faster',
          ],
          answer: 0,
          explanations: [
            'Correct. Glycolysis needs NAD⁺; fermentation recycles NADH back to NAD⁺ and makes alcohol.',
            'Incorrect. Without a final acceptor, the ETC in yeast stops.',
            'Incorrect. The Krebs cycle also stops when NADH can\'t be unloaded.',
            'Incorrect. With no proton gradient, ATP synthase makes almost nothing.',
          ],
        },
      ],
      revisit:
        'Glycolysis (cytosol): glucose → pyruvate + ATP + NADH. Krebs (matrix): CO₂, ATP, NADH, FADH₂. ETC (inner membrane): electrons → O₂, H⁺ pumped to the ' +
        'intermembrane space (matrix pH higher), ATP synthase = oxidative phosphorylation; cristae add surface area; uncoupling → heat. No O₂: fermentation regenerates NAD⁺.',
    },
  ],
};

export default pack;
