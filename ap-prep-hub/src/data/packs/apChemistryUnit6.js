/**
 * AP Chemistry Unit 6: Thermochemistry — study pack.
 *
 * Written against the AP Chemistry CED (effective Fall 2024, topics 6.1–6.9).
 * Follows its exclusion statements: no distinction between enthalpy and
 * internal energy, and state functions are not named.
 *
 * Simulations: calorimeter-lab (6.4, 6.6) is original. heating-lab (6.5) and
 * hess-lab (6.9) are rebuilt from MicroSims in Dan McCreary's "Chemistry",
 * chapter 12, so the pack carries his license and a credit.
 * energy-profile-lab (6.2) is shared with Unit 5.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });

const pack = {
  slug: 'ap-chemistry/unit-6',
  subject: 'AP Chemistry',
  unit: 'Unit 6: Thermochemistry',
  examWeight: '7–9% of the exam',
  intro:
    'Where energy goes when substances heat up, change phase, dissolve or react. You will measure heat with a calorimeter ' +
    'and find the enthalpy change of a reaction in four ways: from an experiment, bond energies, formation data and Hess’s law.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Chemistry',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/chemistry/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The heating curve and Hess’s law simulations are rebuilt from its MicroSims.',
    },
  ],
  sections: [
    {
      id: '6.1–6.2',
      ced: '6.1.A, 6.2.A',
      title: 'Endothermic and Exothermic Processes',
      minutes: 8,
      summary:
        'An exothermic process releases energy to the surroundings, so they get warmer. An endothermic process absorbs energy, so they get cooler. An energy diagram shows which one it is.',
      body: R`### System and surroundings
The **system** is what you study: the reacting particles. The **surroundings** are everything else, including the water, the beaker and your hand.

| | Exothermic | Endothermic |
|---|---|---|
| Energy moves | System → surroundings | Surroundings → system |
| System's energy | Goes down | Goes up |
| Sign of $\Delta H$ | **Negative** | **Positive** |
| Surroundings feel | Warmer | Cooler |

### The thermometer trap
In a solution, the thermometer is in the **water**, which is part of the surroundings.

- Water warms up: the reaction **released** heat. It's exothermic.
- Water cools down: the reaction **absorbed** heat. It's endothermic.

### Physical changes count too
| Endothermic | Exothermic |
|---|---|
| Melting, boiling, subliming | Freezing, condensing, depositing |
| Pulls particles apart | Brings particles together |

### Dissolving can be either
1. Separating the solute's particles **absorbs** energy.
2. Separating the water molecules **absorbs** energy.
3. New attractions between solute and water **release** energy.

If step 3 releases more than steps 1 and 2 absorb, dissolving is exothermic. If it releases less, it's endothermic.

### Energy diagrams
Compare the **start** with the **end**:
- Products **lower** than reactants: exothermic
- Products **higher** than reactants: endothermic

The hill in the middle is the activation energy. It has nothing to do with the sign of $\Delta H$. In the simulation, change one and see that the other stays the same.`,
      blocks: [
        sort('Exothermic or endothermic?', ['Exothermic', 'Endothermic'], [
          ['Water vapor condenses on a cold window', 0, 'Particles come together, which releases energy.'],
          ['An instant cold pack gets cold when a salt dissolves', 1, 'Dissolving takes heat from the water.'],
          ['Methane burns', 0, 'Burning releases heat and light.'],
          ['Ice melts in your hand', 1, 'The ice absorbs heat from your hand.'],
          ['An acid and a base are mixed, and the solution warms from 21 °C to 28 °C', 0, 'The reaction gave heat to the water.'],
          ['Dry ice changes directly into a gas', 1, 'Sublimation separates the particles, which takes energy.'],
        ]),
        sim('energy-profile-lab', 'one'),
      ],
      precheck: q(
        'A solid dissolves in water, and the water’s temperature falls. What happened?',
        [
          'Dissolving absorbed heat from the water, so it’s endothermic',
          'Dissolving released heat into the water, so it’s exothermic',
          'Dissolving absorbed heat, so it’s exothermic',
          'No energy was transferred',
        ],
        [
          'Correct. The water is part of the surroundings, and it lost energy.',
          'Incorrect. Then the water would get warmer.',
          'Incorrect. Absorbing heat is what endothermic means.',
          'Incorrect. A temperature change shows that energy was transferred.',
        ]
      ),
      checkpoints: [
        q(
          'An energy diagram has reactants at 50 kJ/mol, a peak at 120 kJ/mol and products at 80 kJ/mol. Which statement is correct?',
          [
            R`The reaction is endothermic, with $\Delta H = +30$ kJ/mol`,
            R`The reaction is exothermic, with $\Delta H = -30$ kJ/mol`,
            R`The reaction is endothermic, with $\Delta H = +70$ kJ/mol`,
            R`The reaction is exothermic, with $\Delta H = -40$ kJ/mol`,
          ],
          [
            'Correct. Products minus reactants is 80 − 50 = +30.',
            'Incorrect. The products are higher than the reactants, so energy was absorbed.',
            'Incorrect. This is the activation energy, 120 − 50.',
            'Incorrect. This compares the products with the peak.',
          ]
        ),
        q(
          'Why does calcium chloride warm the water when it dissolves?',
          [
            'The new attractions between ions and water release more energy than separating the particles absorbs',
            'Breaking the ionic attractions releases energy',
            'The water molecules move faster because they’re pushed by the solid',
            'Calcium chloride is warmer than the water',
          ],
          [
            'Correct. More energy is released than absorbed, so the extra warms the water.',
            'Incorrect. Separating ions always absorbs energy.',
            'Incorrect. The energy comes from the new attractions between ions and water.',
            'Incorrect. This happens even when both start at the same temperature.',
          ]
        ),
      ],
      revisit: 'Exothermic: energy leaves the system, ΔH is negative, surroundings warm. Endothermic: the opposite. The thermometer measures the surroundings. In a diagram, compare products with reactants, not with the peak.',
    },
    {
      id: '6.3',
      ced: '6.3.A',
      title: 'Heat Transfer and Thermal Equilibrium',
      minutes: 5,
      summary:
        'Particles in a warmer object have a greater average kinetic energy. Collisions pass energy to the cooler object until both have the same temperature.',
      body: R`### What happens at the particle level
1. Particles in the **warmer** object have a greater **average kinetic energy**.
2. Where the objects touch, particles **collide**.
3. In these collisions, energy moves, on average, from the warmer object to the cooler one. This is **heat**.
4. The warm particles slow down and the cool ones speed up.
5. When the averages are **equal**, the temperatures are equal. This is **thermal equilibrium**.

Particles still collide at equilibrium. There's just no **net** transfer.

### Heat and temperature are different
| | Temperature | Heat |
|---|---|---|
| What it is | A measure of average kinetic energy | Energy that is transferred |
| Depends on the amount? | No | Yes |

A bathtub of warm water has a lower temperature than a cup of boiling water. But cooling the bathtub to room temperature releases much more heat, because it has many more particles.

### How to explain it on the exam
A full answer names the **particles**, the **collisions** and the **average kinetic energy**. "Heat moves from hot to cold" isn't enough by itself. Never write that "cold" moves.`,
      precheck: q(
        'Two objects are at thermal equilibrium. What must be equal?',
        [
          'The average kinetic energy of their particles',
          'Their masses',
          'The total energy of their particles',
          'Their specific heat capacities',
        ],
        [
          'Correct. Equal average kinetic energy means equal temperature.',
          'Incorrect. Objects of any mass can reach equilibrium.',
          'Incorrect. A larger object has more total energy at the same temperature.',
          'Incorrect. These depend on the substance and don’t change to match.',
        ]
      ),
      checkpoints: [
        q(
          'A hot iron nail is dropped into cool water. Which best explains why the nail cools?',
          [
            'Its fast particles collide with slower water particles and pass energy to them',
            'Cold moves from the water into the nail',
            'Its particles stop moving when they touch the water',
            'The water absorbs iron particles',
          ],
          [
            'Correct. Collisions transfer energy from the faster particles, on average, to the slower ones.',
            'Incorrect. Only energy is transferred. Cold isn’t a substance.',
            'Incorrect. They slow down, but they keep moving.',
            'Incorrect. The nail loses energy, not particles.',
          ]
        ),
        q(
          '10 g of water at 80 °C is mixed with 90 g of water at 20 °C. What is the final temperature?',
          ['26 °C', '50 °C', '74 °C', '20 °C'],
          [
            'Correct. The average must count the masses: (10 × 80 + 90 × 20)/100 = 26.',
            'Incorrect. This is the average only if the masses are equal.',
            'Incorrect. This switches the two masses.',
            'Incorrect. The cool water gains energy, so it must warm up.',
          ]
        ),
      ],
      revisit: 'Warmer = greater average kinetic energy. Collisions transfer energy to the cooler object. At thermal equilibrium the averages and the temperatures are equal, and there is no net transfer.',
    },
    {
      id: '6.4',
      ced: '6.4.A',
      title: 'Heat Capacity and Calorimetry',
      minutes: 11,
      summary:
        'Use q = mcΔT to find heat from a temperature change. In a calorimeter, the heat lost by one part equals the heat gained by the other. A substance with a large specific heat changes temperature less.',
      body: R`### The equation

$$q = mc\Delta T$$

- $q$ is heat, in joules.
- $m$ is mass, in grams.
- $c$ is the **specific heat capacity**: the energy that warms 1 g by 1 °C.
- $\Delta T$ is final minus initial. If the substance cools, $\Delta T$ and $q$ are negative.

For water, $c = 4.18$ J/(g·°C). That's large, so water warms slowly.

**Molar** heat capacity is per **mole**. With it, use moles in place of mass. Always check the units you're given.

### Same heat, different temperature change
Give 100 J to 10 g of each:

| Substance | $c$, J/(g·°C) | $\Delta T$ |
|---|---|---|
| Water | 4.18 | 2.4 °C |
| Aluminum | 0.897 | 11 °C |
| Lead | 0.129 | 78 °C |

A **small** $c$ means a **large** temperature change.

### Calorimetry
A **calorimeter** is an insulated container. Energy is conserved, so:

$$q_{\text{lost}} = -q_{\text{gained}}$$

${steps({
  title: 'Find the specific heat of a metal',
  steps: [
    { title: 'List what you know', body: R`75.0 g of metal at 100.0 °C goes into 100.0 g of water at 22.0 °C. Both end at 27.0 °C.` },
    { title: 'Heat gained by the water', body: R`$q = (100.0)(4.18)(27.0 - 22.0) = 2090$ J` },
    { title: 'Heat lost by the metal', body: R`It's the same amount with the opposite sign: $q = -2090$ J.` },
    { title: 'Temperature change of the metal', body: R`$27.0 - 100.0 = -73.0$ °C. Don't use the water's change.` },
    { title: 'Solve for c', body: R`$c = \frac{-2090}{(75.0)(-73.0)} = 0.382$` },
  ],
  answer: R`$c = 0.382$ J/(g·°C), which is close to copper`,
})}

### What goes wrong in a real experiment
If heat **escapes** to the air, the water warms **less** than it should. Then:
- the measured $\Delta T$ is too small
- the calculated $q$ is too small

Free-response questions often ask for the direction of this error.`,
      blocks: [sim('calorimeter-lab', 'metal')],
      precheck: q(
        'Equal masses of water and iron absorb the same amount of heat. Which one has the larger temperature change?',
        [
          'Iron, because its specific heat is smaller',
          'Water, because its specific heat is larger',
          'They change by the same amount',
          'Iron, because its specific heat is larger',
        ],
        [
          'Correct. Less energy is needed to warm each gram of iron.',
          'Incorrect. A larger specific heat means a smaller change.',
          'Incorrect. That is only true if the specific heats are equal.',
          'Incorrect. Iron’s specific heat is smaller than water’s.',
        ]
      ),
      checkpoints: [
        q(
          'How much heat warms 50.0 g of water from 22.0 °C to 30.0 °C? (c = 4.18 J/(g·°C))',
          ['1.67 kJ', '6.27 kJ', '0.209 kJ', '26.1 kJ'],
          [
            'Correct. (50.0)(4.18)(8.0) = 1,672 J.',
            'Incorrect. This uses 30.0 instead of the change, 8.0.',
            'Incorrect. This leaves out the temperature change.',
            'Incorrect. This isn’t mcΔT. Multiply 50.0 by 4.18 and by 8.0.',
          ]
        ),
        q(
          'A student finds the specific heat of a hot metal with a coffee cup of water. Some heat escapes to the air. How does this affect the result?',
          [
            'The calculated value is too small',
            'The calculated value is too large',
            'It has no effect, because energy is conserved',
            'It affects only the mass of the metal',
          ],
          [
            'Correct. The water warms less, so the heat you calculate for the metal is too small, and so is c.',
            'Incorrect. The final temperature is too low, so the calculated heat is too small.',
            'Incorrect. Energy is conserved, but some of it wasn’t measured.',
            'Incorrect. The mass doesn’t change.',
          ]
        ),
      ],
      revisit: 'q = mcΔT, with ΔT = final − initial. Heat lost = −heat gained. Small c = large temperature change. If heat escapes, the measured ΔT and q are too small. Molar heat capacity uses moles.',
    },
    {
      id: '6.5',
      ced: '6.5.A',
      title: 'Energy of Phase Changes',
      minutes: 9,
      summary:
        'During a phase change, the temperature of a pure substance stays the same while energy separates the particles. Use q = nΔH for the flat parts of a heating curve and q = mcΔT for the slopes.',
      body: R`### Why the temperature stays the same
While ice melts, the added energy goes into **overcoming attractions** between the particles. It doesn't make them move faster on average. So the potential energy rises, but the temperature doesn't.

### The equation

$$q = n\Delta H$$

- $n$ is in **moles**.
- $\Delta H_{\text{fus}}$ is the molar enthalpy of **fusion** (melting).
- $\Delta H_{\text{vap}}$ is the molar enthalpy of **vaporization**.

For water, $\Delta H_{\text{fus}} = 6.01$ kJ/mol and $\Delta H_{\text{vap}} = 40.7$ kJ/mol. Boiling takes much more energy, because it separates the particles almost completely.

### Opposite changes, opposite signs
| Change | Water, kJ/mol |
|---|---|
| Melting | +6.01 |
| Freezing | −6.01 |
| Boiling | +40.7 |
| Condensing | −40.7 |

This is why a steam burn is so bad. Steam releases 40.7 kJ/mol as it condenses on your skin, and then the hot water cools too.

### Which equation?
- **Slope** (temperature changes): $q = mc\Delta T$
- **Flat** (phase changes): $q = n\Delta H$

${steps({
  title: 'Heat 36.0 g of ice at 0 °C until it is water at 25 °C',
  steps: [
    { title: 'Split it into parts', body: R`Melt the ice at 0 °C. Then warm the water from 0 °C to 25 °C.` },
    { title: 'Find the moles', body: R`$36.0/18.0 = 2.00$ mol` },
    { title: 'Melt', body: R`$q = (2.00)(6.01) = 12.0$ kJ` },
    { title: 'Warm the liquid', body: R`$q = (36.0)(4.18)(25) = 3760$ J $= 3.76$ kJ` },
    { title: 'Add, in the same units', body: R`$12.0 + 3.76 = 15.8$ kJ. Mixing J and kJ is the most common mistake here.` },
  ],
  answer: '15.8 kJ',
})}

In the simulation, compare the length of the two flat parts for each substance.`,
      blocks: [sim('heating-lab')],
      precheck: q(
        'A beaker of pure water boils at 100 °C. You turn up the burner. What happens to the water’s temperature?',
        [
          'It stays at 100 °C, and the water boils away faster',
          'It rises steadily',
          'It falls, because steam carries heat away',
          'It rises only if a lid is off',
        ],
        [
          'Correct. The extra energy separates more particles each second.',
          'Incorrect. The temperature is constant during a phase change.',
          'Incorrect. The burner replaces the energy.',
          'Incorrect. In an open beaker, the boiling water stays at 100 °C.',
        ]
      ),
      checkpoints: [
        q(
          R`How much energy is released when 9.00 g of steam condenses at 100 °C? ($\Delta H_{\text{vap}} = 40.7$ kJ/mol)`,
          ['20.4 kJ', '366 kJ', '81.4 kJ', '3.01 kJ'],
          [
            'Correct. 9.00/18.0 = 0.500 mol, and 0.500 × 40.7 = 20.4 kJ.',
            'Incorrect. This multiplies by grams. The value is per mole.',
            'Incorrect. This divides by 0.500 instead of multiplying.',
            'Incorrect. This uses the enthalpy of fusion, 6.01 kJ/mol.',
          ]
        ),
        q(
          'On a heating curve, a substance’s boiling part is much longer than its melting part. Why?',
          [
            'Boiling must overcome nearly all of the attractions between particles',
            'The gas has a larger mass than the liquid',
            'The temperature rises faster during boiling',
            'Boiling breaks the covalent bonds inside the molecules',
          ],
          [
            'Correct. Melting only loosens the particles.',
            'Incorrect. The mass doesn’t change.',
            'Incorrect. The temperature is constant during boiling.',
            'Incorrect. It overcomes attractions between molecules. The molecules stay whole.',
          ]
        ),
      ],
      revisit: 'Phase change: constant temperature, q = nΔH with moles. Slope: q = mcΔT with grams. Opposite changes have opposite signs. Change J to kJ before you add.',
    },
    {
      id: '6.6',
      ced: '6.6.A',
      title: 'Enthalpy of Reaction',
      minutes: 9,
      summary:
        'ΔH tells you how much heat a reaction releases or absorbs at constant pressure, for the amounts in the balanced equation. To find it from a calorimeter, change the sign of the solution’s heat and divide by moles.',
      body: R`### Reading a thermochemical equation

$$2\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\text{H}_2\text{O}(l)$$

$$\Delta H = -571.6\ \text{kJ/mol}_{\text{rxn}}$$

"Per mole of reaction" means for the **coefficients as written**: 571.6 kJ is released for every 2 mol of H₂, 1 mol of O₂, or 2 mol of H₂O.

So $\Delta H$ works like any other ratio in stoichiometry:

$$\frac{-571.6\ \text{kJ}}{2\ \text{mol H}_2}$$

If you burn 10.1 g of H₂, that's 5.00 mol, and $5.00 \times \frac{-571.6}{2} = -1430$ kJ.

### Where the energy comes from
The products have a different **chemical potential energy** from the reactants, because bonds broke and new ones formed. In an exothermic reaction, the difference becomes **kinetic energy** of the particles. The mixture gets hot, and then heat flows to the surroundings.

### From a calorimeter
The thermometer gives you $q$ of the **solution**. The reaction has the **opposite** sign:

$$q_{\text{rxn}} = -q_{\text{solution}}$$

${steps({
  title: 'Find ΔH of neutralization',
  steps: [
    { title: 'List what you know', body: R`50.0 mL of 1.00 M HCl is mixed with 50.0 mL of 1.00 M NaOH. The temperature rises by 6.7 °C. The total mass is 100.0 g.` },
    { title: 'Heat gained by the solution', body: R`$q = (100.0)(4.18)(6.7) = 2800$ J $= 2.80$ kJ` },
    { title: 'Change the sign for the reaction', body: R`$q_{\text{rxn}} = -2.80$ kJ` },
    { title: 'Moles that reacted', body: R`$(0.0500)(1.00) = 0.0500$ mol` },
    { title: 'Divide', body: R`$\frac{-2.80}{0.0500} = -56$ kJ/mol` },
  ],
  answer: R`$\Delta H = -56$ kJ/mol. The solution got warmer, so the negative sign makes sense.`,
})}

**Use the total mass** of the solution, not only the water or only one reactant.

In the simulation, choose "Dissolve a salt". Double the mass of the salt. The temperature change nearly doubles, but $\Delta H$ per mole stays the same.`,
      blocks: [sim('calorimeter-lab', 'dissolve')],
      precheck: q(
        R`For $\text{N}_2 + 3\text{H}_2 \rightarrow 2\text{NH}_3$, $\Delta H = -92$ kJ/mol. How much heat is released when 1 mol of NH₃ forms?`,
        ['46 kJ', '92 kJ', '184 kJ', '31 kJ'],
        [
          'Correct. 92 kJ goes with 2 mol of NH₃, so 1 mol goes with half.',
          'Incorrect. This is for 2 mol of NH₃.',
          'Incorrect. This multiplies by 2 instead of dividing.',
          'Incorrect. This is for 1 mol of H₂.',
        ]
      ),
      checkpoints: [
        q(
          '0.100 mol of a salt dissolves in water. The solution loses 2.5 kJ and gets colder. What is ΔH of dissolving?',
          ['+25 kJ/mol', '−25 kJ/mol', '+0.25 kJ/mol', '−0.25 kJ/mol'],
          [
            'Correct. The salt absorbed what the solution lost: +2.5 kJ/0.100 mol.',
            'Incorrect. The solution got colder, so dissolving absorbs heat.',
            'Incorrect. Divide by the moles. Don’t multiply.',
            'Incorrect. The sign and the calculation are both wrong.',
          ]
        ),
        q(
          'In the neutralization example, a student uses 50.0 g for the mass instead of 100.0 g. What happens to the calculated ΔH?',
          [
            'Its size is half of the correct value',
            'Its size is double the correct value',
            'It doesn’t change, because ΔH is per mole',
            'It changes from negative to positive',
          ],
          [
            'Correct. q is proportional to mass, and the moles are the same.',
            'Incorrect. A smaller mass gives a smaller q.',
            'Incorrect. The heat is calculated from the mass of the solution.',
            'Incorrect. The sign depends on the direction of the temperature change.',
          ]
        ),
      ],
      revisit: 'ΔH goes with the coefficients as written, so use it as a ratio. From a calorimeter: q of the solution with its total mass, change the sign, and divide by moles.',
    },
    {
      id: '6.7',
      ced: '6.7.A',
      title: 'Bond Enthalpies',
      minutes: 8,
      summary:
        'Breaking bonds absorbs energy and forming bonds releases it. Estimate ΔH as the bonds broken minus the bonds formed. This is the only method where you subtract the products.',
      body: R`### Two opposite steps
- **Breaking** a bond always **absorbs** energy.
- **Forming** a bond always **releases** energy.

No bond releases energy when it breaks. An exothermic reaction happens because the **new** bonds release more than the old ones took.

### The estimate

$$\Delta H \approx \sum E_{\text{broken}} - \sum E_{\text{formed}}$$

It's an **estimate**, because tables give an **average** for each kind of bond over many molecules. It also works best for gases.

| Bond | kJ/mol | Bond | kJ/mol |
|---|---|---|---|
| H–H | 436 | C–H | 413 |
| Cl–Cl | 243 | O–H | 463 |
| H–Cl | 431 | O=O | 498 |
| N–H | 391 | C=O in CO₂ | 799 |

${steps({
  title: 'Estimate ΔH for burning methane',
  steps: [
    { title: 'Write the equation', body: R`$\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O}$` },
    { title: 'Draw the structures and count bonds broken', body: R`4 C–H and 2 O=O: $4(413) + 2(498) = 2648$ kJ` },
    { title: 'Count bonds formed', body: R`2 C=O and **4** O–H, because each of the 2 waters has two: $2(799) + 4(463) = 3450$ kJ` },
    { title: 'Subtract: broken minus formed', body: R`$2648 - 3450 = -802$ kJ` },
  ],
  answer: R`$\Delta H \approx -802$ kJ/mol. The new bonds release more than breaking the old ones absorbs.`,
})}

### Two traps
- **The order.** Here it's broken − formed, so reactants − products. With enthalpies of formation it's the other way around.
- **The count.** Multiply by the coefficient **and** by the number of bonds in each molecule.`,
      precheck: q(
        'Which statement about bonds is true?',
        [
          'Breaking a bond always absorbs energy',
          'Breaking a bond releases stored energy',
          'Forming a bond always absorbs energy',
          'Breaking strong bonds releases more energy than breaking weak ones',
        ],
        [
          'Correct. You must pull the atoms apart against their attraction.',
          'Incorrect. This is a common mistake. Energy is released when bonds form.',
          'Incorrect. Forming a bond releases energy.',
          'Incorrect. Breaking any bond absorbs energy, and strong bonds need more.',
        ]
      ),
      checkpoints: [
        q(
          R`Use the table to estimate $\Delta H$ for $\text{H}_2 + \text{Cl}_2 \rightarrow 2\text{HCl}$.`,
          ['−183 kJ', '+183 kJ', '+248 kJ', '−248 kJ'],
          [
            'Correct. (436 + 243) − 2(431) = −183.',
            'Incorrect. This subtracts in the wrong order.',
            'Incorrect. This counts only one H–Cl bond. The equation makes 2 HCl.',
            'Incorrect. The count and the order are both wrong.',
          ]
        ),
        q(
          'A reaction breaks bonds that need 900 kJ and forms bonds that release 700 kJ. What is true?',
          [
            'It’s endothermic, with ΔH ≈ +200 kJ',
            'It’s exothermic, with ΔH ≈ −200 kJ',
            'It’s endothermic, with ΔH ≈ +1,600 kJ',
            'It’s exothermic, because bonds form',
          ],
          [
            'Correct. More energy is absorbed than released.',
            'Incorrect. The energy absorbed is larger.',
            'Incorrect. Subtract. One is absorbed and the other is released.',
            'Incorrect. Bonds form in every reaction. You must compare both amounts.',
          ]
        ),
      ],
      revisit: 'Breaking absorbs, forming releases. ΔH ≈ broken − formed. Count every bond, with coefficients. It’s an estimate, because table values are averages.',
    },
    {
      id: '6.8',
      ced: '6.8.A',
      title: 'Enthalpy of Formation',
      minutes: 7,
      summary:
        'The standard enthalpy of formation is the enthalpy change when 1 mole of a compound forms from its elements. For a reaction, add up the products and subtract the reactants. For an element in its standard state, the value is zero.',
      body: R`### What it means
The **standard enthalpy of formation**, $\Delta H_f^\circ$, is the enthalpy change when **1 mole** of a substance forms from its **elements in their standard states**.

For water:

$$\text{H}_2(g) + \tfrac{1}{2}\text{O}_2(g) \rightarrow \text{H}_2\text{O}(l)$$

- It makes exactly **1 mol** of product, so fractions are fine.
- For an element in its standard form, such as O₂(g), H₂(g) or C(graphite), $\Delta H_f^\circ = 0$. Nothing has to change to make it.

### The equation
This one is on your equation sheet:

$$\begin{aligned}\Delta H^\circ &= \sum \Delta H_{f,\,\text{products}}^\circ \\ &\quad - \sum \Delta H_{f,\,\text{reactants}}^\circ\end{aligned}$$

${steps({
  title: 'Find ΔH° for burning propane',
  steps: [
    { title: 'Write the equation', body: R`$\text{C}_3\text{H}_8(g) + 5\text{O}_2(g) \rightarrow 3\text{CO}_2(g) + 4\text{H}_2\text{O}(l)$` },
    { title: 'List the values in kJ/mol', body: R`C₃H₈: −103.8. O₂: 0. CO₂: −393.5. H₂O(l): −285.8.` },
    { title: 'Add the products', body: R`$3(-393.5) + 4(-285.8) = -2323.7$` },
    { title: 'Add the reactants', body: R`$1(-103.8) + 5(0) = -103.8$` },
    { title: 'Products minus reactants', body: R`$-2323.7 - (-103.8) = -2219.9$` },
  ],
  answer: R`$\Delta H^\circ = -2219.9$ kJ/mol`,
})}

### Three traps
- **States matter.** H₂O(l) is −285.8 and H₂O(g) is −241.8. Check the equation.
- **Multiply by coefficients.**
- **Watch the double negative** when you subtract the reactants.

### Compare the two methods
| | Bond enthalpies | Enthalpies of formation |
|---|---|---|
| Order | Reactants − products | Products − reactants |
| Result | An estimate | Accurate |`,
      precheck: q(
        R`Which substance has $\Delta H_f^\circ = 0$?`,
        ['N₂(g)', 'CO₂(g)', 'H₂O(l)', 'O(g)'],
        [
          'Correct. It’s an element in its standard form.',
          'Incorrect. It’s a compound.',
          'Incorrect. It’s a compound.',
          'Incorrect. Oxygen’s standard form is O₂. Making single atoms takes energy.',
        ]
      ),
      checkpoints: [
        q(
          R`Find $\Delta H^\circ$ for $\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)$. The values of $\Delta H_f^\circ$ in kJ/mol are: CaCO₃ −1206.9, CaO −635.1, CO₂ −393.5.`,
          ['+178.3 kJ/mol', '−178.3 kJ/mol', '−2235.5 kJ/mol', '+571.8 kJ/mol'],
          [
            'Correct. (−635.1 − 393.5) − (−1206.9) = +178.3.',
            'Incorrect. This is reactants minus products.',
            'Incorrect. This adds all three values. Subtract the reactant.',
            'Incorrect. This leaves out CO₂.',
          ]
        ),
        q(
          R`Which equation shows the standard enthalpy of formation of NH₃(g)?`,
          [
            R`$\frac{1}{2}\text{N}_2(g) + \frac{3}{2}\text{H}_2(g) \rightarrow \text{NH}_3(g)$`,
            R`$\text{N}_2(g) + 3\text{H}_2(g) \rightarrow 2\text{NH}_3(g)$`,
            R`$\text{N}(g) + 3\text{H}(g) \rightarrow \text{NH}_3(g)$`,
            R`$\text{NH}_3(g) \rightarrow \frac{1}{2}\text{N}_2(g) + \frac{3}{2}\text{H}_2(g)$`,
          ],
          [
            'Correct. It makes 1 mol from the elements in their standard forms.',
            'Incorrect. This makes 2 mol, so its ΔH is twice as large.',
            'Incorrect. Single atoms aren’t the standard forms of these elements.',
            'Incorrect. This is the reverse, so the sign is opposite.',
          ]
        ),
      ],
      revisit: 'Formation: 1 mol of compound from elements in their standard states. Elements in standard form = 0. ΔH° = products − reactants, with coefficients. Check the state of water.',
    },
    {
      id: '6.9',
      ced: '6.9.A–B',
      title: 'Hess’s Law',
      minutes: 9,
      summary:
        'If you add reactions, you add their ΔH values. If you reverse a reaction, change the sign. If you multiply it, multiply ΔH too.',
      body: R`### The idea
Energy is conserved. So the total $\Delta H$ is the same whether a change happens in **one step or many**.

This lets you find a $\Delta H$ that's hard to measure. For example, burning carbon to make only CO is difficult, because some CO₂ forms too.

### Three rules
| You do this to the equation | Do this to $\Delta H$ |
|---|---|
| **Reverse** it | Change the **sign** |
| **Multiply** it by a number | Multiply by the **same number** |
| **Add** equations | **Add** the values |

### A plan that works
1. Find a substance in the goal that appears in only **one** of the steps.
2. Reverse or multiply that step so the substance is on the correct **side**, in the correct **amount**.
3. Do the same for the others.
4. Add. Cancel anything that appears on **both sides**.
5. Check that you have **exactly** the goal. Then add the $\Delta H$ values.

${steps({
  title: 'Find ΔH for C(s) + ½ O₂(g) → CO(g)',
  steps: [
    { title: 'List the steps you are given', body: R`Step 1: C + O₂ → CO₂, −393.5 kJ. Step 2: CO + ½ O₂ → CO₂, −283.0 kJ.` },
    { title: 'Place carbon', body: R`The goal has 1 C on the left. Step 1 already does. Keep it.` },
    { title: 'Place CO', body: R`The goal has CO on the **right**, but step 2 has it on the left. Reverse step 2: CO₂ → CO + ½ O₂, **+283.0** kJ.` },
    { title: 'Add and cancel', body: R`CO₂ cancels. 1 O₂ on the left and ½ O₂ on the right leave ½ O₂ on the left.` },
    { title: 'Add the values', body: R`$-393.5 + 283.0 = -110.5$ kJ` },
  ],
  answer: R`$\Delta H = -110.5$ kJ`,
})}

In the simulation, solve all three. For methane, start with the substance that appears in only one step.`,
      blocks: [sim('hess-lab')],
      precheck: q(
        R`A reaction has $\Delta H = +40$ kJ. You reverse it and multiply it by 2. What is the new $\Delta H$?`,
        ['−80 kJ', '+80 kJ', '−20 kJ', '−40 kJ'],
        [
          'Correct. Change the sign, and then multiply by 2.',
          'Incorrect. Reversing changes the sign.',
          'Incorrect. Multiply by 2. Don’t divide.',
          'Incorrect. The amount doubles, so ΔH doubles too.',
        ]
      ),
      checkpoints: [
        q(
          'Given A → B, ΔH = −50 kJ, and C → B, ΔH = +20 kJ. What is ΔH for A → C?',
          ['−70 kJ', '−30 kJ', '+70 kJ', '+30 kJ'],
          [
            'Correct. Reverse the second to get B → C, −20 kJ. Then −50 + (−20) = −70.',
            'Incorrect. The second step must be reversed, so its sign changes.',
            'Incorrect. This is C → A.',
            'Incorrect. Add −50 and −20.',
          ]
        ),
        q(
          R`Given $2\text{SO}_2 + \text{O}_2 \rightarrow 2\text{SO}_3$, $\Delta H = -198$ kJ. What is $\Delta H$ for $\text{SO}_3 \rightarrow \text{SO}_2 + \frac{1}{2}\text{O}_2$?`,
          ['+99 kJ', '−99 kJ', '+198 kJ', '+396 kJ'],
          [
            'Correct. Reverse it to get +198, and then take half.',
            'Incorrect. The reaction is reversed, so the sign changes.',
            'Incorrect. Only 1 mol of SO₃ reacts, so take half.',
            'Incorrect. Divide by 2. Don’t multiply.',
          ]
        ),
      ],
      revisit: 'Reverse: change the sign. Multiply: multiply ΔH. Add: add the ΔH values. Start with a substance that appears in only one step, cancel, and check that you have exactly the goal.',
    },
  ],
};

export default pack;
