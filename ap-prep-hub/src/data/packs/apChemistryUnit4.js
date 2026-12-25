/**
 * AP Chemistry Unit 4: Chemical Reactions — study pack.
 *
 * Written against the AP Chemistry CED (effective Fall 2024, topics 4.1–4.9).
 * Follows its exclusion statements: the terms "reducing agent" and "oxidizing
 * agent" aren't assessed, the only solubility rules to memorize are sodium,
 * potassium, ammonium and nitrate salts, and there are no Lewis acids. Molar
 * masses are the exam's periodic table values.
 *
 * Two new simulations: reaction-lab (limiting reactants with particles, 4.3
 * and 4.5) and titration-lab (moles in the flask, 4.6). Both are original.
 * The mapped chapters (8 and 9) of Dan McCreary's "Chemistry" were read for
 * coverage; its limiting-reagent and titration MicroSims are calculators, so
 * nothing was adapted and it isn't credited here.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-chemistry/unit-4',
  subject: 'AP Chemistry',
  unit: 'Unit 4: Chemical Reactions',
  examWeight: '7–9% of the exam',
  intro:
    'How to write a reaction, picture it, measure it and sort it. You will write net ionic equations, find the limiting reactant, ' +
    'use a titration to find an unknown concentration, and balance redox reactions. Units 5 to 9 all build on these skills.',
  sections: [
    {
      id: '4.1, 4.4',
      ced: '4.1.A, 4.4.A',
      title: 'Physical and Chemical Changes',
      minutes: 7,
      summary:
        'A physical change alters properties but not composition, such as a phase change. A chemical change makes new substances by breaking and forming bonds. Heat, light, gas, a precipitate or a color change is possible evidence of a chemical change.',
      body: R`### The difference
| | Physical change | Chemical change |
|---|---|---|
| **Composition** | Stays the same | New substances form |
| **What changes** | Usually only the forces **between** particles | **Chemical bonds** break and form |
| **Examples** | Melting, boiling, separating a mixture | Burning, rusting, an acid reacting with a base |

When water boils, the molecules move apart. The attractions between them are overcome, but every molecule is still H₂O. No O–H bond breaks.

### Evidence of a chemical change
- Heat or light is given off
- A gas forms
- A precipitate (a solid from two solutions) forms
- The color changes

These are **possible** evidence, not proof. Boiling also makes bubbles, and nothing new forms.

### The case you can argue either way
Is dissolving NaCl in water physical or chemical?
- **Physical:** you can evaporate the water and get the same NaCl back.
- **Chemical:** ionic bonds break, and new ion–dipole attractions form between the ions and water.

The exam accepts either answer if your **reason** fits it.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Physical or chemical?',
            buckets: ['Physical', 'Chemical'],
            items: [
              { label: 'Dry ice turns into carbon dioxide gas', bucket: 0, why: 'It is sublimation. The molecules are CO₂ before and after.' },
              { label: 'Two clear solutions form a yellow solid', bucket: 1, why: 'The solid is a new substance, a precipitate.' },
              { label: 'Salt water is boiled until dry salt is left', bucket: 0, why: 'A mixture is separated. The water and salt keep their composition.' },
              { label: 'Magnesium burns with a bright white light', bucket: 1, why: 'Magnesium and oxygen become magnesium oxide.' },
              { label: 'Zinc in acid gives off bubbles of hydrogen', bucket: 1, why: 'Hydrogen gas is a new substance that wasn’t there before.' },
              { label: 'Water vapor forms drops on a cold glass', bucket: 0, why: 'It is condensation. Only the forces between molecules change.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which change breaks covalent bonds?',
        choices: ['Water is split into hydrogen and oxygen', 'Ice melts', 'Water evaporates', 'Steam condenses'],
        answer: 0,
        explanations: [
          'Correct. O–H bonds break, and H–H and O–O bonds form.',
          'Incorrect. Only some hydrogen bonds between molecules break.',
          'Incorrect. The molecules separate, but each one stays whole.',
          'Incorrect. The molecules move closer. No bonds within them change.',
        ],
      },
      checkpoints: [
        {
          question: 'A student says, “When water boils, the bubbles are hydrogen and oxygen gas.” What is the best correction?',
          choices: [
            'The bubbles are water vapor, because boiling overcomes the attractions between molecules, not the bonds in them',
            'The bubbles are only hydrogen, because oxygen stays dissolved',
            'The bubbles are air that forms from the water molecules',
            'The student is right, because a gas always means a chemical change',
          ],
          answer: 0,
          explanations: [
            'Correct. H₂O molecules stay whole.',
            'Incorrect. No O–H bonds break, so no hydrogen forms.',
            'Incorrect. Air can’t form from water molecules.',
            'Incorrect. A gas is only possible evidence. A phase change also makes gas.',
          ],
        },
        {
          question: 'Which statement best supports the claim that dissolving NaCl is a chemical process?',
          choices: [
            'Ionic bonds between Na⁺ and Cl⁻ are broken',
            'The solution looks clear',
            'The salt can be recovered by evaporating the water',
            'The mass of the mixture doesn’t change',
          ],
          answer: 0,
          explanations: [
            'Correct. Breaking bonds is typical of a chemical process.',
            'Incorrect. Many physical mixtures are clear too.',
            'Incorrect. That supports calling it physical.',
            'Incorrect. Mass is conserved in both kinds of change.',
          ],
        },
      ],
      revisit: 'Physical: same composition, forces between particles change. Chemical: bonds break and form, new substances. Gas, heat, light, solid or color is possible evidence. Dissolving a salt can be argued both ways.',
    },
    {
      id: '4.2',
      ced: '4.2.A',
      title: 'Net Ionic Equations',
      minutes: 9,
      summary:
        'A balanced equation conserves atoms and charge. The complete ionic equation splits dissolved strong electrolytes into ions. Cancel the ions that appear unchanged on both sides, and the net ionic equation is left.',
      body: R`### Three ways to write one reaction
Mix lead(II) nitrate with potassium iodide.

**Molecular:** every compound is written whole.

$$\text{Pb(NO}_3)_2 + 2\text{KI} \rightarrow \text{PbI}_2 + 2\text{KNO}_3$$

**Complete ionic:** dissolved ionic compounds are split into ions.

$$\begin{aligned}\text{Pb}^{2+} &+ 2\text{NO}_3^- + 2\text{K}^+ + 2\text{I}^- \\ &\rightarrow \text{PbI}_2(s) + 2\text{K}^+ + 2\text{NO}_3^-\end{aligned}$$

**Net ionic:** the ions that didn't change are removed.

$$\text{Pb}^{2+}(aq) + 2\text{I}^-(aq) \rightarrow \text{PbI}_2(s)$$

K⁺ and NO₃⁻ are **spectator ions**. They are in the solution before and after.

### What to split
| Split into ions | Keep whole |
|---|---|
| Soluble ionic compounds | Solids, liquids and gases |
| Strong acids (HCl, HNO₃) | Weak acids and weak bases (HF, NH₃) |
| Strong bases (NaOH, KOH) | Water |

### Solubility to memorize
All **sodium, potassium, ammonium and nitrate** salts are soluble. The exam gives you anything else you need.

` + steps({
        title: 'Solid calcium carbonate reacts with hydrochloric acid. Write the net ionic equation.',
        steps: [
          { title: 'Write the molecular equation', body: R`$\text{CaCO}_3 + 2\text{HCl} \rightarrow \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2$` },
          { title: 'Decide what to split', body: 'HCl is a strong acid, and CaCl₂ is dissolved. Split both. CaCO₃ is a solid, water is a liquid and CO₂ is a gas, so keep them whole.' },
          { title: 'Cancel the spectators', body: 'Cl⁻ is on both sides: 2 before and 2 after. Remove it.' },
          { title: 'Check', body: 'Atoms: 1 Ca, 1 C, 3 O and 2 H on each side. Charge: +2 on each side.' },
        ],
        answer: R`$\text{CaCO}_3(s) + 2\text{H}^+ \rightarrow \text{Ca}^{2+} + \text{H}_2\text{O} + \text{CO}_2$`,
      }) + R`

**Always check the charge.** The total charge must be equal on both sides. It doesn't have to be zero.`,
      precheck: {
        question: 'What is a spectator ion?',
        choices: [
          'An ion that is the same before and after the reaction',
          'An ion that forms the precipitate',
          'An ion that loses electrons',
          'Any ion with a charge of 1',
        ],
        answer: 0,
        explanations: [
          'Correct. It cancels out of the net ionic equation.',
          'Incorrect. That ion changes, so it stays in the equation.',
          'Incorrect. That ion is oxidized, so it changes.',
          'Incorrect. The size of the charge doesn’t matter.',
        ],
      },
      checkpoints: [
        {
          question: 'Solutions of AgNO₃ and NaCl are mixed, and solid AgCl forms. What is the net ionic equation?',
          choices: [
            'Ag⁺ + Cl⁻ → AgCl(s)',
            'Na⁺ + NO₃⁻ → NaNO₃',
            'AgNO₃ + NaCl → AgCl + NaNO₃',
            'Ag⁺ + NaCl → AgCl(s) + Na⁺',
          ],
          answer: 0,
          explanations: [
            'Correct. Na⁺ and NO₃⁻ are spectators.',
            'Incorrect. Sodium and nitrate salts are soluble, so those ions stay dissolved.',
            'Incorrect. That is the molecular equation.',
            'Incorrect. NaCl is dissolved, so it must be split too.',
          ],
        },
        {
          question: 'Hydrofluoric acid, HF, is a weak acid. What is the net ionic equation for its reaction with NaOH?',
          choices: [
            'HF + OH⁻ → F⁻ + H₂O',
            'H⁺ + OH⁻ → H₂O',
            'HF + NaOH → NaF + H₂O',
            'H⁺ + F⁻ + OH⁻ → F⁻ + H₂O',
          ],
          answer: 0,
          explanations: [
            'Correct. A weak acid is mostly whole molecules in solution, so it isn’t split.',
            'Incorrect. That is right for a strong acid, not a weak one.',
            'Incorrect. That is the molecular equation. NaOH and NaF are split.',
            'Incorrect. HF is weak, so it is written whole.',
          ],
        },
      ],
      revisit: 'Split soluble salts, strong acids and strong bases. Keep solids, liquids, gases, weak acids and weak bases whole. Cancel spectators. Balance atoms and charge. Na⁺, K⁺, NH₄⁺ and NO₃⁻ salts dissolve.',
    },
    {
      id: '4.3',
      ced: '4.3.A',
      title: 'Drawing Reactions with Particles',
      minutes: 6,
      summary:
        'A particle diagram must match the balanced equation. It shows the right number of each particle before and after, the same total of each atom, and any reactant that is left over.',
      body: R`### From an equation to a picture
$$2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O}$$

The **coefficient** is how many molecules. The **subscript** is how many atoms are in each molecule. So 2H₂O is two separate molecules, each with 2 H and 1 O.

### A checklist for particle diagrams
1. **Same atoms** of each element before and after.
2. **Right ratio** of particles that react and form.
3. **Leftovers** are still drawn in the "after" box.
4. **Dissolved ions** are drawn apart. A **solid** is drawn as ions packed together.
5. Molecules stay **whole** when only the phase changes.

### Example
Start with 4 H₂ and 3 O₂. The equation uses them 2 to 1, so 4 H₂ needs only 2 O₂.

After the reaction there are **4 H₂O and 1 O₂**. Many students forget the leftover O₂.

Use the simulation to check. Then change the amounts and predict the "after" box before you read the table.`,
      blocks: [{ type: 'sim', sim: 'reaction-lab' }],
      precheck: {
        question: 'How should 3 molecules of N₂ be drawn?',
        choices: [
          'Three separate pairs of nitrogen atoms',
          'Six separate nitrogen atoms',
          'Three separate nitrogen atoms',
          'One group of six nitrogen atoms joined together',
        ],
        answer: 0,
        explanations: [
          'Correct. The coefficient counts molecules, and each one has 2 atoms.',
          'Incorrect. The atoms in N₂ are bonded in pairs.',
          'Incorrect. That leaves out the subscript.',
          'Incorrect. That would be one molecule of N₆.',
        ],
      },
      checkpoints: [
        {
          question: 'A box holds 3 N₂ and 6 H₂. They react fully: N₂ + 3H₂ → 2NH₃. What is in the box afterward?',
          choices: ['4 NH₃ and 1 N₂', '6 NH₃', '4 NH₃', '2 NH₃, 2 N₂ and 3 H₂'],
          answer: 0,
          explanations: [
            'Correct. 6 H₂ can react with 2 N₂. That makes 4 NH₃ and leaves 1 N₂.',
            'Incorrect. That would need 9 H₂.',
            'Incorrect. One N₂ is left over and must be shown.',
            'Incorrect. That is after the reaction happens once. There is enough to do it again.',
          ],
        },
        {
          question: 'Which drawing shows a solution of the soluble salt MgCl₂?',
          choices: [
            'Separate Mg²⁺ and Cl⁻ ions, with twice as many Cl⁻',
            'Separate Mg²⁺ and Cl⁻ ions in equal numbers',
            'MgCl₂ units that each stay joined',
            'Mg²⁺ ions with Cl₂ molecules',
          ],
          answer: 0,
          explanations: [
            'Correct. The salt splits into ions, and the formula gives a 1 to 2 ratio.',
            'Incorrect. The charges wouldn’t balance.',
            'Incorrect. A soluble ionic compound separates in water.',
            'Incorrect. The chloride ions are separate. They aren’t bonded in pairs.',
          ],
        },
      ],
      revisit: 'Coefficient = number of particles; subscript = atoms in each. Same atoms before and after. Draw the leftovers. Dissolved ions apart, solids together.',
    },
    {
      id: '4.5',
      ced: '4.5.A',
      title: 'Stoichiometry',
      minutes: 11,
      summary:
        'Convert to moles, use the ratio of coefficients, then convert to what is asked. With two given amounts, the one that makes less product is the limiting reactant. Gases use PV = nRT, and solutions use n = MV.',
      body: R`### The path is always through moles
**What you are given → moles → moles of what you want → the answer**

| You are given | Moles are |
|---|---|
| Mass | $n = m / M$ |
| A solution | $n = M \times V$, with $V$ in liters |
| A gas | $n = PV / RT$, with $T$ in kelvin |

The middle step uses the **coefficients**. They are a ratio of **moles**, never of grams.

### Limiting reactant
If you are given amounts of **two** reactants, one of them runs out first. That one is the **limiting reactant**, and it decides how much product forms.

To find it, divide the moles of each reactant by its coefficient. **The smaller result is limiting.**

` + steps({
        title: '8.06 g of H₂ reacts with 48.0 g of O₂. What mass of water forms, and what is left over?',
        steps: [
          { title: 'Balanced equation', body: R`$2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O}$` },
          { title: 'Convert to moles', body: R`$8.06 \div 2.016 = 4.00$ mol H₂ and $48.0 \div 32.00 = 1.50$ mol O₂` },
          { title: 'Find the limiting reactant', body: R`$4.00 \div 2 = 2.00$ for H₂ and $1.50 \div 1 = 1.50$ for O₂. O₂ is smaller, so it is limiting, even though its mass is larger.` },
          { title: 'Water formed', body: R`$1.50 \times 2 = 3.00$ mol, and $3.00 \times 18.02 = 54.1$ g` },
          { title: 'H₂ left over', body: R`It used $1.50 \times 2 = 3.00$ mol, so $1.00$ mol is left, which is $2.02$ g.` },
        ],
        answer: '54.1 g of water and 2.02 g of H₂. Check: 54.1 + 2.02 is about 56.1 g, the same mass as at the start.',
      }) + '\n\n### With a gas\n' + steps({
        title: 'What volume of O₂, at 298 K and 1.00 atm, forms from 2.45 g of KClO₃?',
        steps: [
          { title: 'Balanced equation', body: R`$2\text{KClO}_3 \rightarrow 2\text{KCl} + 3\text{O}_2$` },
          { title: 'Moles of KClO₃', body: R`$2.45 \div 122.55 = 0.0200$ mol` },
          { title: 'Moles of O₂', body: R`$0.0200 \times \frac{3}{2} = 0.0300$ mol` },
          { title: 'Ideal gas law', body: R`$V = \frac{nRT}{P} = \frac{(0.0300)(0.08206)(298)}{1.00}$` },
        ],
        answer: '0.734 L of O₂.',
      }),
      precheck: {
        question: 'In 2Al + 3Cl₂ → 2AlCl₃, how many moles of Cl₂ react with 4 moles of Al?',
        choices: ['6', '4', '2.7', '12'],
        answer: 0,
        explanations: [
          'Correct. 4 × 3/2 = 6.',
          'Incorrect. The coefficients aren’t equal.',
          'Incorrect. That uses 2/3, which is the ratio upside down.',
          'Incorrect. That multiplies by 3 but forgets to divide by 2.',
        ],
      },
      checkpoints: [
        {
          question: '2.0 mol of N₂ and 4.5 mol of H₂ react: N₂ + 3H₂ → 2NH₃. How many moles of NH₃ can form?',
          choices: ['3.0', '4.0', '9.0', '6.5'],
          answer: 0,
          explanations: [
            'Correct. 2.0 ÷ 1 = 2.0 and 4.5 ÷ 3 = 1.5, so H₂ is limiting. 1.5 × 2 = 3.0.',
            'Incorrect. That assumes N₂ is limiting. It would need 6.0 mol of H₂.',
            'Incorrect. That multiplies the H₂ by 2 without dividing by 3.',
            'Incorrect. That adds the moles of the reactants. Moles aren’t conserved.',
          ],
        },
        {
          question: '25.0 mL of 0.200 M AgNO₃ is mixed with excess NaCl. What mass of AgCl (143.32 g/mol) forms?',
          choices: ['0.717 g', '717 g', '5.00 g', '28.7 g'],
          answer: 0,
          explanations: [
            'Correct. 0.0250 L × 0.200 M = 0.00500 mol, and 0.00500 × 143.32 = 0.717 g.',
            'Incorrect. The volume was left in milliliters.',
            'Incorrect. That is the millimoles of AgCl. Convert it to grams.',
            'Incorrect. That multiplies 0.200 by the molar mass and leaves out the volume.',
          ],
        },
      ],
      revisit: 'Given → moles → ratio of coefficients → answer. Limiting: smallest moles ÷ coefficient. Mass: n = m/M. Solution: n = MV (liters). Gas: n = PV/RT (kelvin).',
    },
    {
      id: '4.6',
      ced: '4.6.A',
      title: 'Introduction to Titration',
      minutes: 9,
      summary:
        'A titration finds an unknown amount by adding a solution of known concentration. At the equivalence point, the unknown has completely reacted. The endpoint is what you see, such as the indicator changing color.',
      body: R`### The parts
| Word | Meaning |
|---|---|
| **Analyte** | The substance you want to measure, in the flask |
| **Titrant** | The solution of **known** concentration, in the buret |
| **Equivalence point** | The analyte is **completely used up**, with no extra titrant |
| **Endpoint** | The change that you **see**, such as a color change |

A good indicator makes the endpoint very close to the equivalence point.

### The calculation
1. Moles of titrant = molarity × volume **added** (final reading − starting reading).
2. Use the **coefficients** to get the moles of analyte.
3. Divide by the volume of analyte, in liters.

` + steps({
        title: '20.0 mL of oxalic acid, H₂C₂O₄, needs 30.0 mL of 0.200 M NaOH. Find the acid’s concentration.',
        steps: [
          { title: 'Balanced equation', body: R`$\text{H}_2\text{C}_2\text{O}_4 + 2\text{NaOH} \rightarrow \text{Na}_2\text{C}_2\text{O}_4 + 2\text{H}_2\text{O}$` },
          { title: 'Moles of base', body: R`$0.0300 \times 0.200 = 0.00600$ mol` },
          { title: 'Moles of acid', body: R`Two OH⁻ for each acid: $0.00600 \div 2 = 0.00300$ mol` },
          { title: 'Concentration', body: R`$0.00300 \div 0.0200 = 0.150$ M` },
        ],
        answer: '0.150 M. Set up the same titration in the simulation to check it.',
      }) + R`

### How mistakes change the answer
- **Going past the endpoint:** you record too much titrant, so the calculated concentration is too **high**.
- **Water left in the flask:** no effect. It doesn't change the **moles** of analyte.
- **Water left in the buret:** the titrant is diluted, so you need more of it. The answer is too **high**.`,
      blocks: [{ type: 'sim', sim: 'titration-lab' }],
      precheck: {
        question: 'What is true at the equivalence point?',
        choices: [
          'The titrant added is exactly enough to use up the analyte',
          'The volumes of the two solutions are equal',
          'The buret is empty',
          'The two concentrations are equal',
        ],
        answer: 0,
        explanations: [
          'Correct. The moles match the ratio in the equation.',
          'Incorrect. The volumes are equal only in special cases.',
          'Incorrect. There is usually titrant left.',
          'Incorrect. The concentrations are usually different.',
        ],
      },
      checkpoints: [
        {
          question: '25.0 mL of HCl needs 18.5 mL of 0.120 M NaOH to reach the equivalence point. What is the concentration of the HCl?',
          choices: ['0.0888 M', '0.162 M', '0.120 M', '0.00222 M'],
          answer: 0,
          explanations: [
            'Correct. 0.0185 × 0.120 = 0.00222 mol, and 0.00222 ÷ 0.0250 = 0.0888 M.',
            'Incorrect. That flips the volumes: 0.120 × 25.0 ÷ 18.5.',
            'Incorrect. The volumes aren’t equal, so the concentrations aren’t either.',
            'Incorrect. That is the number of moles. Divide by the volume.',
          ],
        },
        {
          question: 'A student adds 10 mL of distilled water to the flask of acid before titrating. How does the volume of base needed change?',
          choices: [
            'It stays the same, because the moles of acid are the same',
            'It goes down, because the acid is more dilute',
            'It goes up, because there is more liquid to neutralize',
            'It doubles',
          ],
          answer: 0,
          explanations: [
            'Correct. Water changes the concentration in the flask, not the moles.',
            'Incorrect. It is more dilute, but the number of moles is unchanged.',
            'Incorrect. The base reacts with the acid, not with the water.',
            'Incorrect. The volume needed depends only on the moles of acid.',
          ],
        },
      ],
      revisit: 'Titrant known, analyte unknown. Equivalence: moles match the equation. Endpoint: what you see. n = MV, ratio, divide by the analyte’s volume. Extra water in the flask doesn’t matter.',
    },
    {
      id: '4.7',
      ced: '4.7.A',
      title: 'Types of Chemical Reactions',
      minutes: 9,
      summary:
        'Acid–base reactions transfer protons. Redox reactions transfer electrons, so oxidation numbers change. Precipitation reactions make an insoluble solid from dissolved ions. Combustion is a kind of redox reaction.',
      body: R`### Three types
| Type | What moves | How to spot it |
|---|---|---|
| **Acid–base** | H⁺ (a proton) | One reactant gains the H⁺ that the other loses |
| **Redox** | Electrons | An **oxidation number** changes |
| **Precipitation** | Nothing. Ions join | Two solutions make a **solid** |

**Combustion** is redox with O₂. When a hydrocarbon burns completely, the products are CO₂ and H₂O.

### Oxidation numbers
1. A pure element is **0** (Na, O₂, Fe).
2. A single-atom ion equals its **charge** (Ca²⁺ is +2).
3. **F** is −1. **O** is usually −2 (−1 in H₂O₂).
4. **H** is +1 with nonmetals.
5. They add up to the **total charge** of the molecule or ion.

**Example: S in SO₄²⁻.** Four O atoms give −8. The total must be −2, so S is **+6**.

### Oxidized or reduced?
- **Oxidized:** loses electrons, and the oxidation number goes **up**.
- **Reduced:** gains electrons, and the oxidation number goes **down**.

In Zn + Cu²⁺ → Zn²⁺ + Cu, zinc goes from 0 to +2, so it is oxidized. Copper goes from +2 to 0, so it is reduced. One can't happen without the other.

The terms "oxidizing agent" and "reducing agent" aren't on the exam.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which type of reaction?',
            buckets: ['Acid–base', 'Redox', 'Precipitation'],
            items: [
              { label: 'Ba²⁺ + SO₄²⁻ → BaSO₄(s)', bucket: 2, why: 'Dissolved ions form a solid. No charges change on any atom.' },
              { label: 'CH₄ + 2O₂ → CO₂ + 2H₂O', bucket: 1, why: 'It is combustion. Carbon goes from −4 to +4.' },
              { label: 'NH₃ + HCl → NH₄⁺ + Cl⁻', bucket: 0, why: 'HCl gives a proton to NH₃.' },
              { label: 'Mg + 2H⁺ → Mg²⁺ + H₂', bucket: 1, why: 'Mg goes from 0 to +2, and H goes from +1 to 0.' },
              { label: 'HF + OH⁻ → F⁻ + H₂O', bucket: 0, why: 'HF gives a proton to OH⁻.' },
              { label: 'Ag⁺ + Br⁻ → AgBr(s)', bucket: 2, why: 'Two dissolved ions make an insoluble solid.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'In which reaction are electrons transferred?',
        choices: ['2Na + Cl₂ → 2NaCl', 'H⁺ + OH⁻ → H₂O', 'Ag⁺ + Cl⁻ → AgCl', 'NH₃ + H⁺ → NH₄⁺'],
        answer: 0,
        explanations: [
          'Correct. Na goes from 0 to +1, and Cl goes from 0 to −1.',
          'Incorrect. A proton is transferred.',
          'Incorrect. The ions join with their charges unchanged.',
          'Incorrect. A proton is transferred.',
        ],
      },
      checkpoints: [
        {
          question: 'What is the oxidation number of Cr in Cr₂O₇²⁻?',
          choices: ['+6', '+12', '+7', '−2'],
          answer: 0,
          explanations: [
            'Correct. Seven O atoms give −14. The two Cr atoms must add to +12, so each is +6.',
            'Incorrect. That is the total for both Cr atoms.',
            'Incorrect. That ignores the 2− charge of the ion.',
            'Incorrect. That is the charge of the whole ion, or the value for O.',
          ],
        },
        {
          question: 'In 2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu, which statement is true?',
          choices: [
            'Al is oxidized, because it loses electrons',
            'Al is reduced, because its oxidation number goes up',
            'Cu²⁺ is oxidized, because it gains electrons',
            'Nothing is oxidized, because there is no oxygen',
          ],
          answer: 0,
          explanations: [
            'Correct. Al goes from 0 to +3.',
            'Incorrect. The number does go up, but that means it is oxidized.',
            'Incorrect. Gaining electrons is reduction.',
            'Incorrect. Oxidation means losing electrons. Oxygen isn’t required.',
          ],
        },
      ],
      revisit: 'Acid–base: H⁺ moves. Redox: electrons move, oxidation numbers change. Precipitation: ions form a solid. Up = oxidized = loses electrons. Down = reduced = gains electrons.',
    },
    {
      id: '4.8',
      ced: '4.8.A',
      title: 'Introduction to Acid–Base Reactions',
      minutes: 7,
      summary:
        'A Brønsted–Lowry acid donates a proton, and a base accepts one. An acid and what is left after it loses H⁺ are a conjugate pair. Water can do either job. The stronger the acid, the weaker its conjugate base.',
      body: R`### Brønsted–Lowry definitions
- An **acid** is a proton (H⁺) **donor**.
- A **base** is a proton **acceptor**.

$$\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$$

Water gives H⁺ to NH₃. So water is the acid and NH₃ is the base.

### Conjugate pairs
A **conjugate acid–base pair** differs by exactly **one H⁺**.

| Acid | Its conjugate base |
|---|---|
| H₂O | OH⁻ |
| NH₄⁺ | NH₃ |
| HF | F⁻ |
| H₃O⁺ | H₂O |

To get the conjugate **base**, remove one H⁺ (and lower the charge by 1). To get the conjugate **acid**, add one.

### Water can do both
$$\text{HF} + \text{H}_2\text{O} \rightleftharpoons \text{F}^- + \text{H}_3\text{O}^+$$

Here water **accepts** H⁺, so it is the base. With NH₃, it was the acid. It depends on what water meets.

### Relative strength
The **stronger** the acid, the **weaker** its conjugate base. HCl gives up H⁺ almost completely, so Cl⁻ has almost no tendency to take it back. HF is a weak acid, so F⁻ is a better base than Cl⁻.`,
      precheck: {
        question: 'What is the conjugate base of HNO₃?',
        choices: ['NO₃⁻', 'H₂NO₃⁺', 'OH⁻', 'HNO₂'],
        answer: 0,
        explanations: [
          'Correct. Remove one H⁺ and the charge drops by 1.',
          'Incorrect. That adds an H⁺, so it is the conjugate acid.',
          'Incorrect. That is the conjugate base of water.',
          'Incorrect. That removes an oxygen atom, not a proton.',
        ],
      },
      checkpoints: [
        {
          question: 'HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻. What is the role of HCO₃⁻?',
          choices: [
            'Base, because it accepts H⁺',
            'Acid, because it contains hydrogen',
            'Acid, because it donates H⁺',
            'It is a spectator ion',
          ],
          answer: 0,
          explanations: [
            'Correct. It gains an H⁺ and becomes H₂CO₃.',
            'Incorrect. Having hydrogen isn’t enough. Look at which way H⁺ moves.',
            'Incorrect. Losing H⁺ would give CO₃²⁻.',
            'Incorrect. It changes into H₂CO₃.',
          ],
        },
        {
          question: 'Which two species in CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ are a conjugate acid–base pair?',
          choices: ['CH₃COOH and CH₃COO⁻', 'CH₃COOH and H₂O', 'CH₃COO⁻ and H₃O⁺', 'CH₃COOH and H₃O⁺'],
          answer: 0,
          explanations: [
            'Correct. They differ by one H⁺.',
            'Incorrect. They are the acid and the base that react. They aren’t a pair.',
            'Incorrect. They are the two products, and they don’t differ by one H⁺.',
            'Incorrect. Both of these are acids.',
          ],
        },
      ],
      revisit: 'Acid gives H⁺, base takes H⁺. Conjugate pair: differ by one H⁺. Water can be either. Strong acid → very weak conjugate base.',
    },
    {
      id: '4.9',
      ced: '4.9.A',
      title: 'Balancing Redox Reactions',
      minutes: 10,
      summary:
        'Split the reaction into an oxidation half and a reduction half. Balance each for atoms and charge, make the electrons equal, and add them. In acid, use H₂O to balance O and H⁺ to balance H.',
      body: R`### Half-reactions
A **half-reaction** shows only the oxidation or only the reduction. Electrons are written in it.

- **Oxidation:** electrons are a **product**.
- **Reduction:** electrons are a **reactant**.

$$\text{Zn} \rightarrow \text{Zn}^{2+} + 2e^-$$

$$\text{Ag}^+ + e^- \rightarrow \text{Ag}$$

Zinc loses 2 electrons, but each Ag⁺ takes only 1. Double the silver half-reaction, and then add:

$$\text{Zn} + 2\text{Ag}^+ \rightarrow \text{Zn}^{2+} + 2\text{Ag}$$

The electrons must cancel **completely**. They never appear in the final equation.

### In acidic solution
Balance each half in this order:
1. All atoms except O and H
2. **O**, by adding H₂O
3. **H**, by adding H⁺
4. **Charge**, by adding electrons

` + steps({
        title: 'Balance MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in acidic solution.',
        steps: [
          { title: 'Oxidation half', body: R`$\text{Fe}^{2+} \rightarrow \text{Fe}^{3+} + e^-$` },
          { title: 'Reduction half: balance O', body: R`MnO₄⁻ has 4 O, so add 4 water: $\text{MnO}_4^- \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}$` },
          { title: 'Balance H', body: 'The right side has 8 H, so add 8H⁺ on the left.' },
          { title: 'Balance charge', body: R`Left: $-1 + 8 = +7$. Right: $+2$. Add $5e^-$ on the left.` },
          { title: 'Make the electrons equal', body: 'Multiply the iron half-reaction by 5.' },
          { title: 'Add and check', body: R`Charge on the left: $-1 + 8 + 10 = +17$. On the right: $+2 + 15 = +17$.` },
        ],
        answer: R`$\text{MnO}_4^- + 8\text{H}^+ + 5\text{Fe}^{2+}$ $\rightarrow \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}$`,
      }),
      precheck: {
        question: 'Which is a correct oxidation half-reaction?',
        choices: ['Cu → Cu²⁺ + 2e⁻', 'Cu + 2e⁻ → Cu²⁺', 'Cu²⁺ + 2e⁻ → Cu', 'Cu → Cu²⁺ + e⁻'],
        answer: 0,
        explanations: [
          'Correct. Electrons are lost, and the charge is 0 on both sides.',
          'Incorrect. The charges don’t match: −2 on the left and +2 on the right.',
          'Incorrect. That is a reduction.',
          'Incorrect. The right side has a charge of +1, not 0.',
        ],
      },
      checkpoints: [
        {
          question: 'Al → Al³⁺ + 3e⁻ and Cu²⁺ + 2e⁻ → Cu are added. How many electrons are transferred in the balanced equation with the smallest whole numbers?',
          choices: ['6', '3', '2', '5'],
          answer: 0,
          explanations: [
            'Correct. Use 2 of the first and 3 of the second. Each then has 6 electrons.',
            'Incorrect. That is for one Al atom, and it doesn’t match the 2 for Cu²⁺.',
            'Incorrect. That is for one Cu²⁺ ion.',
            'Incorrect. The electrons are made equal, not added.',
          ],
        },
        {
          question: 'In acidic solution, how many electrons balance NO₃⁻ + 4H⁺ → NO + 2H₂O, and on which side?',
          choices: ['3, on the left', '3, on the right', '5, on the left', '4, on the right'],
          answer: 0,
          explanations: [
            'Correct. The left is −1 + 4 = +3 and the right is 0, so add 3 electrons on the left.',
            'Incorrect. That would make the right side −3.',
            'Incorrect. 5 is the oxidation number of N in NO₃⁻. N goes from +5 to +2, a change of 3.',
            'Incorrect. That counts H⁺ ions, not the total charge.',
          ],
        },
      ],
      revisit: 'Split into halves. Atoms, then O (H₂O), H (H⁺), charge (e⁻). Make the electrons equal, add, cancel. Check atoms and total charge.',
    },
  ],
};

export default pack;
