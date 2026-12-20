/**
 * AP Chemistry Unit 3: Properties of Substances and Mixtures — study pack.
 *
 * Written against the AP Chemistry CED (effective Fall 2024, topics 3.1–3.13).
 * Follows its exclusion statements: no phase diagrams (3.3), no colligative
 * properties and no molality, percent by mass or percent by volume (3.8).
 * Constants are the AP equation sheet's: R = 0.08206 L·atm/(mol·K) and
 * 8.314 J/(mol·K), h = 6.626 × 10⁻³⁴ J·s, c = 2.998 × 10⁸ m/s.
 * Sims: gas-lab (ideal vs real gas, 3.6) and beer-lambert-lab
 * (spectrophotometer, 3.11–3.13), Apex components rebuilt from the Ideal Gas
 * Law and Beer-Lambert Calibration MicroSims in Dan McCreary's "Chemistry"
 * (CC BY-NC-SA 4.0); apex-graph for Boyle's law (3.4) and the
 * Maxwell–Boltzmann distribution (3.5). Chromatography, distillation and the
 * Maxwell–Boltzmann graph are written from the CED; the book's chapters 6–7
 * don't cover them.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);

const pack = {
  slug: 'ap-chemistry/unit-3',
  subject: 'AP Chemistry',
  unit: 'Unit 3: Properties of Substances and Mixtures',
  examWeight: '18–22% of the exam',
  intro:
    'The biggest unit on the exam. It explains why water boils at 100 °C but methane at −162 °C, how a gas\'s pressure, ' +
    'volume and temperature are tied together, when real gases stop obeying PV = nRT, how solutions are made and separated, ' +
    'and how a spectrophotometer turns the color of a solution into its concentration.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Chemistry',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/chemistry/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The gas and spectrophotometer simulations are rebuilt from its Ideal Gas Law and Beer-Lambert Calibration MicroSims.',
    },
  ],
  sections: [
    {
      id: '3.1',
      ced: '3.1.A',
      title: 'Intermolecular and Interparticle Forces',
      minutes: 10,
      summary:
        'Intermolecular forces (IMFs) are attractions between molecules, far weaker than the bonds inside them. Every molecule has ' +
        'London dispersion forces, which grow with the number of electrons and contact area; polar molecules add dipole–dipole forces; ' +
        'H bonded to N, O or F adds hydrogen bonding.',
      body: String.raw`### Bonds vs IMFs
Bonds hold atoms together **inside** a molecule. IMFs hold separate molecules **to each other**. Boiling water breaks IMFs, not O–H bonds: the steam is still H₂O.

### The forces, weakest to strongest (for small molecules)
- **London dispersion forces (LDFs)**: every molecule has them. Electrons shift for an instant, making a temporary dipole that induces dipoles next door. They grow with **more electrons** (a bigger, more *polarizable* electron cloud; pi bonds help) and with **more contact area** between molecules.
- **Dipole–induced dipole**: a polar molecule distorts the electron cloud of a nonpolar one nearby (O₂ dissolving a little in water).
- **Dipole–dipole**: the $\delta^+$ end of one polar molecule attracts the $\delta^-$ end of the next.
- **Hydrogen bonding**: an H covalently bonded to **N, O or F** is attracted to a lone pair on an N, O or F of another molecule (or another part of the same molecule). It is a strong dipole–dipole force, not a bond.
- **Ion–dipole**: an ion attracts the oppositely charged end of polar molecules (Na⁺ and the O end of water).

### Two traps
- "Strongest IMF type" is not the same as "strongest attraction overall". LDFs are often the **largest net force between big molecules**: octane, C₈H₁₈, has only LDFs but boils at 126 °C, above water.
- Same formula, different shape: *n*-pentane (a chain, more contact) boils at 36 °C; neopentane (a ball) at 10 °C.

In big biomolecules, the same noncovalent forces act between different parts of one molecule, which is what folds a protein. Sort these by the IMFs between molecules of the substance.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which IMFs are present?',
            buckets: ['Dispersion only', 'Dispersion + dipole–dipole', 'Dispersion + dipole–dipole + H-bonding'],
            items: [
              { label: 'Methane, CH₄', bucket: 0, why: 'Tetrahedral and nonpolar: only dispersion forces.' },
              { label: 'Carbon dioxide, CO₂', bucket: 0, why: 'Its two polar bonds point opposite ways, so the molecule is nonpolar.' },
              { label: 'Iodine, I₂', bucket: 0, why: 'Nonpolar, but with 106 electrons its dispersion forces are strong enough to make it a solid.' },
              { label: 'Hydrogen chloride, HCl', bucket: 1, why: 'Polar, but H is bonded to Cl, not N, O or F, so no hydrogen bonding.' },
              { label: 'Formaldehyde, H₂CO', bucket: 1, why: 'Polar C=O, but its H atoms are bonded to carbon, so it can\'t hydrogen-bond with itself.' },
              { label: 'Ammonia, NH₃', bucket: 2, why: 'H bonded to N, plus a lone pair on N to accept one.' },
              { label: 'Methanol, CH₃OH', bucket: 2, why: 'The O–H group hydrogen-bonds.' },
              { label: 'Hydrogen fluoride, HF', bucket: 2, why: 'H bonded to F: hydrogen bonding.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which has the highest boiling point: CH₄, C₂H₆, C₃H₈ or C₄H₁₀?',
        choices: ['C₄H₁₀', 'CH₄', 'C₂H₆', 'They are equal, because all are nonpolar'],
        answer: 0,
        explanations: [
          'Correct. All four have only dispersion forces; butane has the most electrons, so the most polarizable cloud and the strongest LDFs.',
          'Incorrect. Methane has the fewest electrons, so the weakest dispersion forces and the lowest boiling point.',
          'Incorrect. Ethane has more electrons than methane but fewer than butane.',
          'Incorrect. Nonpolar molecules still differ: dispersion forces grow with the number of electrons.',
        ],
      },
      checkpoints: [
        {
          question: 'Ethanol (CH₃CH₂OH) boils at 78 °C and dimethyl ether (CH₃OCH₃) at −24 °C. Both are C₂H₆O. Why the difference?',
          choices: [
            'Ethanol has an O–H group, so its molecules hydrogen-bond to each other',
            'Ethanol has more electrons, so stronger dispersion forces',
            'Dimethyl ether is nonpolar',
            'Ethanol\'s covalent bonds are stronger, so they break at a higher temperature',
          ],
          answer: 0,
          explanations: [
            'Correct. Dimethyl ether has no H on its O, so it can\'t hydrogen-bond with itself; ethanol can.',
            'Incorrect. Same formula, same number of electrons; dispersion forces are similar.',
            'Incorrect. The bent C–O–C makes dimethyl ether polar; it just can\'t donate a hydrogen bond.',
            'Incorrect. Boiling separates molecules; no covalent bonds break.',
          ],
        },
        {
          question: 'n-Pentane (a straight chain) boils at 36 °C; neopentane (compact, nearly spherical) boils at 10 °C. Both are C₅H₁₂. Why?',
          choices: [
            'The chains touch along more of their length, so dispersion forces are larger',
            'n-Pentane is polar and neopentane is not',
            'n-Pentane hydrogen-bonds',
            'Neopentane has fewer electrons',
          ],
          answer: 0,
          explanations: [
            'Correct. Dispersion forces grow with contact area; spheres touch at only a small patch.',
            'Incorrect. Both are hydrocarbons and essentially nonpolar.',
            'Incorrect. Its H atoms are bonded to C, so no hydrogen bonding.',
            'Incorrect. Same formula, so the same 42 electrons.',
          ],
        },
      ],
      revisit:
        'All molecules have dispersion forces (more electrons and more contact = stronger); polar molecules add dipole–dipole; H on N, O or F adds hydrogen bonding. Boiling breaks IMFs, not bonds.',
    },
    {
      id: '3.2',
      ced: '3.2.A',
      title: 'Properties of Solids',
      minutes: 9,
      summary:
        'Stronger interparticle forces mean lower vapor pressure and higher boiling point. Ionic solids are hard, brittle and conduct ' +
        'only when melted or dissolved; covalent network solids are very high-melting; molecular solids melt low and don\'t conduct; ' +
        'metals conduct and bend.',
      body: String.raw`### Forces set the properties
Boiling pulls the particles completely apart, so **stronger forces mean a higher boiling point and a lower vapor pressure**. Melting only rearranges the particles, so melting points follow the same trend less neatly.

### Four kinds of solid
| Solid | Particles and forces | Properties |
|---|---|---|
| **Ionic** (NaCl) | Cations and anions, Coulombic attraction | High melting point, low vapor pressure, brittle; conducts only when molten or dissolved |
| **Covalent network** (diamond, SiO₂) | Nonmetal atoms in a network of covalent bonds | Very high melting point; 3-D networks are rigid and hard |
| **Molecular** (ice, I₂, sugar) | Separate molecules held by IMFs | Low melting point; doesn't conduct |
| **Metallic** (Cu) | Metal cations in a sea of mobile electrons | Conducts heat and electricity; malleable and ductile |

- **Brittle ionic solids**: shift one layer and like charges line up and repel, so the crystal cracks.
- **Graphite is the exception** among network solids: covalent sheets with weak forces between them, so the layers slide (pencil lead).
- **Alloys**: in an *interstitial* alloy (steel: small C atoms in the gaps of iron), the extra atoms make the lattice more rigid, so it is less malleable and ductile. Alloys still have mobile electrons and still conduct.
- Molecular solids can be huge molecules too: polymers and proteins, whose shapes come from noncovalent forces.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'What kind of solid?',
            buckets: ['Ionic', 'Covalent network', 'Molecular', 'Metallic'],
            items: [
              { label: 'Sodium chloride, NaCl', bucket: 0, why: 'Na⁺ and Cl⁻ ions in a lattice.' },
              { label: 'Magnesium oxide, MgO', bucket: 0, why: 'Mg²⁺ and O²⁻: an ionic solid with a very high melting point.' },
              { label: 'Diamond', bucket: 1, why: 'Every carbon is covalently bonded to four others in 3-D.' },
              { label: 'Quartz, SiO₂', bucket: 1, why: 'A network of Si–O covalent bonds, not separate SiO₂ molecules.' },
              { label: 'Ice, H₂O(s)', bucket: 2, why: 'Separate water molecules held by hydrogen bonds.' },
              { label: 'Table sugar, C₁₂H₂₂O₁₁', bucket: 2, why: 'Separate sucrose molecules: melts low and doesn\'t conduct.' },
              { label: 'Copper wire', bucket: 3, why: 'Cu cations in a sea of mobile electrons.' },
              { label: 'Steel (iron with a little carbon)', bucket: 3, why: 'An interstitial alloy: still metallic, just less malleable than pure iron.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A white solid melts at 801 °C. It doesn\'t conduct electricity as a solid, but it does when melted. What kind of solid is it?',
        choices: ['Ionic', 'Metallic', 'Molecular', 'Covalent network'],
        answer: 0,
        explanations: [
          'Correct. Ions are locked in place in the solid and free to move in the melt; a high melting point fits strong Coulombic forces.',
          'Incorrect. Metals conduct as solids, thanks to their mobile electrons.',
          'Incorrect. Molecular solids melt at low temperatures and don\'t conduct even when melted.',
          'Incorrect. Network solids don\'t conduct when melted (graphite, which conducts as a solid, is the odd one out).',
        ],
      },
      checkpoints: [
        {
          question: 'Why is diamond hard while graphite is soft, though both are pure carbon network solids?',
          choices: [
            'Graphite\'s covalent layers are held to each other only weakly, so they slide past each other',
            'Graphite\'s C–C bonds are weaker than diamond\'s',
            'Graphite is an ionic solid',
            'Diamond is a metal',
          ],
          answer: 0,
          explanations: [
            'Correct. Within a sheet the bonds are strong; between sheets the forces are weak.',
            'Incorrect. Graphite\'s in-sheet bonds are actually slightly stronger; the weakness is between the sheets.',
            'Incorrect. Both are covalent network solids of one element.',
            'Incorrect. Diamond is a 3-D covalent network and doesn\'t conduct.',
          ],
        },
        {
          question: 'Which substance has the highest vapor pressure at 25 °C?',
          choices: ['Diethyl ether, (C₂H₅)₂O (dispersion and dipole–dipole only)', 'Water, H₂O', 'Glycerol, C₃H₅(OH)₃', 'Sodium chloride, NaCl'],
          answer: 0,
          explanations: [
            'Correct. With the weakest attractions, its molecules escape the liquid most easily.',
            'Incorrect. Water hydrogen-bonds, so fewer molecules escape.',
            'Incorrect. Three O–H groups per molecule: many hydrogen bonds, very low vapor pressure.',
            'Incorrect. Ionic solids have extremely low vapor pressures.',
          ],
        },
      ],
      revisit:
        'Stronger forces → higher boiling point, lower vapor pressure. Ionic: brittle, conducts only molten/dissolved. Network: very high melting. Molecular: low melting, no conduction. Metallic: conducts, malleable.',
    },
    {
      id: '3.3',
      ced: '3.3.A; phase diagrams excluded',
      title: 'Solids, Liquids, and Gases',
      minutes: 6,
      summary:
        'In solids the particles vibrate in place (ordered in a crystal, disordered in an amorphous solid). In liquids they touch but ' +
        'move past each other, so solid and liquid have similar molar volumes. Gas particles are far apart and in constant motion.',
      body: String.raw`### A particle picture of each phase
- **Solid**: particles in constant contact, vibrating but not moving past each other. **Crystalline** solids (salt, ice) have a repeating pattern; **amorphous** solids (glass, plastic) don't.
- **Liquid**: particles still in contact, but constantly moving and colliding and sliding past each other. How freely depends on the forces between them (polarity, hydrogen bonding) and on temperature.
- **Gas**: particles far apart, in constant random motion, barely attracting. How often they collide and how far apart they are depends on temperature, pressure and volume. A gas fills its container: no fixed shape or volume.

### Molar volume
Because the particles touch in both solids and liquids, **a mole of solid and a mole of liquid take up about the same volume**. A mole of gas takes up roughly a thousand times more.

When you draw particles on the exam, keep solids and liquids at about the same spacing, spread gas particles out, and draw the same number of particles before and after a phase change.

Phase diagrams are not tested on the AP exam.`,
      blocks: [],
      precheck: {
        question: 'Why is the molar volume of liquid water close to that of ice but about 1,700 times smaller than steam\'s at 100 °C?',
        choices: [
          'In solids and liquids the molecules are in contact; in a gas they are far apart',
          'Liquid water molecules are smaller than steam molecules',
          'Water molecules break apart into atoms when they boil',
          'Steam has more molecules per mole',
        ],
        answer: 0,
        explanations: [
          'Correct. Condensed phases have particles touching; a gas is mostly empty space.',
          'Incorrect. The molecules are identical; only the spacing changes.',
          'Incorrect. Boiling separates molecules; the O–H bonds stay intact.',
          'Incorrect. A mole is always 6.022 × 10²³ particles.',
        ],
      },
      checkpoints: [
        {
          question: 'Glass softens gradually over a range of temperatures instead of melting at one sharp point. This fits glass being:',
          choices: ['An amorphous solid with no regular arrangement', 'A crystalline solid', 'A metallic solid', 'A gas trapped in a solid'],
          answer: 0,
          explanations: [
            'Correct. Without a repeating pattern, the attractions vary from place to place, so they give way gradually.',
            'Incorrect. Crystals have a regular structure and a sharp melting point.',
            'Incorrect. Glass is mostly SiO₂ with no sea of electrons; it doesn\'t conduct.',
            'Incorrect. Glass is a solid; its particles don\'t move past each other at room temperature.',
          ],
        },
        {
          question: 'A gas sample is squeezed into half the volume at constant temperature. What happens to its particles?',
          choices: [
            'They hit the walls more often, but their average speed stays the same',
            'They move faster',
            'They get smaller',
            'They hit the walls less often',
          ],
          answer: 0,
          explanations: [
            'Correct. Same temperature, same average speed; less space means more collisions with the walls each second.',
            'Incorrect. Average speed depends only on temperature, which didn\'t change.',
            'Incorrect. The particles are unchanged; the space between them shrinks.',
            'Incorrect. Less room means more frequent collisions, so a higher pressure.',
          ],
        },
      ],
      revisit:
        'Solid: touching, vibrating in place (crystalline or amorphous). Liquid: touching, sliding past. Gas: far apart, fast, random. Solid and liquid molar volumes are similar.',
    },
    {
      id: '3.4',
      ced: '3.4.A',
      title: 'Ideal Gas Law',
      minutes: 10,
      summary:
        'PV = nRT links a gas sample\'s pressure, volume, moles and Kelvin temperature. In a mixture each gas has a partial pressure ' +
        'equal to its mole fraction times the total, and the partial pressures add up to the total.',
      body: String.raw`### PV = nRT

$$PV = nRT$$

With $P$ in atm and $V$ in liters, use $R = 0.08206\ \text{L atm mol}^{-1}\text{K}^{-1}$. **$T$ is always in kelvin** ($K = {}^\circ\text{C} + 273.15$).

Hold two variables constant and the old gas laws fall out:
- $P$ and $V$ are **inversely** proportional (fixed $n$, $T$): halve the volume, double the pressure.
- $P$ and $T$, and $V$ and $T$, are **directly** proportional: double the kelvin temperature, double the pressure (or volume).
- $V$ and $n$ are directly proportional: equal volumes of gases at the same $T$ and $P$ hold equal moles.

Drag the sliders and watch $P = nRT/V$ change shape and height.

${graph({
  title: 'Pressure vs volume, P = nRT/V',
  x: [1, 20], y: [0, 40],
  xLabel: 'volume (L)', yLabel: 'pressure (atm)',
  curves: [
    { expr: 'n*0.08206*T/x', label: 'your gas' },
    { expr: '0.08206*300/x', label: '1 mol at 300 K' },
  ],
  params: {
    n: { min: 0.5, max: 3, value: 1, step: 0.5, label: 'moles n' },
    T: { min: 100, max: 600, value: 300, step: 50, label: 'temperature T (K)' },
  },
})}

${steps({
  title: 'What volume does 0.500 mol of O₂ occupy at 25 °C and 1.20 atm?',
  steps: [
    { title: 'Kelvin first', body: '$T = 25 + 273 = 298$ K' },
    { title: 'Solve for V', body: '$V = \\dfrac{nRT}{P} = \\dfrac{(0.500)(0.08206)(298)}{1.20}$' },
    { title: 'Compute', body: '$V = \\dfrac{12.23}{1.20} = 10.2$ L' },
  ],
  answer: '10.2 L',
})}

### Mixtures: partial pressures
Each gas in a mixture pushes on the walls as if it were alone. Its **partial pressure** is set by its **mole fraction** $X$:

$$P_A = P_{\text{total}} \times X_A$$

$$X_A = \frac{\text{moles of } A}{\text{total moles}}$$

$$P_{\text{total}} = P_A + P_B + P_C + \dots$$

${steps({
  title: 'A flask holds 0.30 mol N₂ and 0.10 mol O₂ at a total pressure of 2.0 atm. Find each partial pressure.',
  steps: [
    { title: 'Mole fractions', body: '$X_{O_2} = \\dfrac{0.10}{0.40} = 0.25$ and $X_{N_2} = 0.75$' },
    { title: 'Partial pressures', body: '$P_{O_2} = 2.0 \\times 0.25 = 0.50$ atm; $P_{N_2} = 2.0 \\times 0.75 = 1.5$ atm' },
    { title: 'Check', body: '$0.50 + 1.5 = 2.0$ atm, the total.' },
  ],
  answer: 'P(O₂) = 0.50 atm, P(N₂) = 1.5 atm',
})}`,
      blocks: [],
      precheck: {
        question: 'A sealed, rigid can of gas is heated from 200 K to 400 K. What happens to the pressure?',
        choices: ['It doubles', 'It halves', 'It stays the same, because the volume is fixed', 'It quadruples'],
        answer: 0,
        explanations: [
          'Correct. At fixed n and V, P is proportional to kelvin temperature: 400/200 = 2.',
          'Incorrect. Heating speeds up the particles, raising the pressure.',
          'Incorrect. A fixed volume is exactly why the pressure must rise.',
          'Incorrect. P ∝ T, not T²; doubling T doubles P.',
        ],
      },
      checkpoints: [
        {
          question: 'A rigid container of gas at 27 °C is heated to 54 °C. The pressure:',
          choices: ['Rises by about 9%', 'Doubles', 'Halves', 'Stays the same'],
          answer: 0,
          explanations: [
            'Correct. In kelvin it goes from 300 K to 327 K: 327/300 ≈ 1.09.',
            'Incorrect. Doubling the Celsius number isn\'t doubling the temperature; gas laws need kelvin.',
            'Incorrect. Heating at constant volume raises the pressure.',
            'Incorrect. Faster particles hit the walls harder and more often.',
          ],
        },
        {
          question: 'A tank holds 1.0 mol N₂ and 3.0 mol H₂ at a total pressure of 8.0 atm. What is the partial pressure of H₂?',
          choices: ['6.0 atm', '2.0 atm', '3.0 atm', '8.0 atm'],
          answer: 0,
          explanations: [
            'Correct. X(H₂) = 3.0/4.0 = 0.75, and 0.75 × 8.0 = 6.0 atm.',
            'Incorrect. 2.0 atm is the partial pressure of N₂ (0.25 × 8.0).',
            'Incorrect. That uses moles as if they were atmospheres.',
            'Incorrect. 8.0 atm is the total; each gas contributes only part of it.',
          ],
        },
      ],
      revisit:
        'PV = nRT with T in kelvin and R = 0.08206 L·atm/(mol·K). P ∝ 1/V, P ∝ T, V ∝ n. In a mixture $P_A = X_A \\times P_{total}$ and the partial pressures add to the total.',
    },
    {
      id: '3.5',
      ced: '3.5.A',
      title: 'Kinetic Molecular Theory',
      minutes: 8,
      summary:
        'Gas particles are in constant random motion. Their average kinetic energy is proportional to the kelvin temperature, so at the ' +
        'same temperature all gases have the same average KE, and lighter particles move faster. The Maxwell–Boltzmann distribution ' +
        'shows the spread of speeds.',
      body: String.raw`### The model
Kinetic molecular theory (KMT) pictures a gas as particles that
- are in **constant, random, straight-line motion**, changing direction only when they collide;
- are tiny compared with the space between them;
- don't attract or repel each other, and lose no energy overall in collisions.

Pressure is the force of particles hitting the walls.

### Temperature is average kinetic energy

$$KE = \tfrac{1}{2}mv^2$$

**The kelvin temperature is proportional to the average kinetic energy of the particles.** At the same temperature, every gas has the same average KE. Since $KE = \tfrac{1}{2}mv^2$, the lighter particles must be moving faster: at 300 K, helium atoms average far higher speeds than N₂ molecules.

### Maxwell–Boltzmann distribution
Not every particle has the same speed. The curve shows what fraction of particles moves at each speed. The area under it is always the whole sample.
- **Higher temperature**: the peak moves right and gets lower and wider. More particles are fast, and the speeds spread out.
- **Lighter gas** at the same temperature: the same shift right and flattening.

${graph({
  title: 'Maxwell–Boltzmann speed distribution',
  x: [0, 2500], y: [0, 45],
  xLabel: 'speed (m/s)', yLabel: '% per 100 m/s',
  curves: [
    { expr: '40000*pi*(M/(2000*pi*8.314*T))^1.5*x^2*exp(-M*x^2/(2000*8.314*T))', label: 'your gas' },
    { expr: '40000*pi*(28/(2000*pi*8.314*300))^1.5*x^2*exp(-28*x^2/(2000*8.314*300))', label: 'N₂ at 300 K' },
  ],
  params: {
    T: { min: 200, max: 1000, value: 300, step: 50, label: 'temperature T (K)' },
    M: { min: 4, max: 80, value: 28, step: 2, label: 'molar mass M (g/mol)' },
  },
})}

Set $M = 4$ (helium) at 300 K: the peak sits near 1,100 m/s against N₂'s 420 m/s. Then set $M = 28$ and raise $T$ to see the same flattening from heating.`,
      blocks: [],
      precheck: {
        question: 'What does the kelvin temperature of a gas measure?',
        choices: [
          'The average kinetic energy of its particles',
          'The speed of every particle',
          'The total number of particles',
          'The strength of the attractions between particles',
        ],
        answer: 0,
        explanations: [
          'Correct. T in kelvin is proportional to the average KE of the particles.',
          'Incorrect. Particles have a spread of speeds (the Maxwell–Boltzmann curve); temperature tracks the average.',
          'Incorrect. That is n, the number of moles.',
          'Incorrect. Attractions are IMFs; KMT assumes ideal gas particles don\'t attract.',
        ],
      },
      checkpoints: [
        {
          question: 'Samples of He and N₂ are both at 300 K. Which is true?',
          choices: [
            'They have the same average kinetic energy, but the He atoms move faster on average',
            'N₂ molecules have more average kinetic energy because they are heavier',
            'They have the same average speed',
            'He atoms have more average kinetic energy because they move faster',
          ],
          answer: 0,
          explanations: [
            'Correct. Same temperature, same average KE; with KE = ½mv², the lighter He must move faster.',
            'Incorrect. Average KE depends only on temperature, not mass.',
            'Incorrect. Same KE with different masses means different speeds.',
            'Incorrect. Their higher speed exactly makes up for their smaller mass; the KE is equal.',
          ],
        },
        {
          question: 'A gas is heated from 300 K to 600 K. How does its Maxwell–Boltzmann curve change?',
          choices: [
            'The peak shifts to higher speed and becomes lower and broader',
            'The peak shifts to higher speed and becomes taller',
            'The curve shifts to lower speeds',
            'The curve doesn\'t change, because the number of particles is the same',
          ],
          answer: 0,
          explanations: [
            'Correct. More particles move fast and the speeds spread out; the area stays the same.',
            'Incorrect. The area (the whole sample) is fixed, so a wider curve must be lower.',
            'Incorrect. Heating raises the average kinetic energy, so speeds go up.',
            'Incorrect. The number is the same, but the distribution of speeds changes.',
          ],
        },
      ],
      revisit:
        'KMT: constant random motion, tiny particles, no attractions. Kelvin T ∝ average KE, so at the same T lighter particles move faster. Hotter or lighter → Maxwell–Boltzmann peak moves right, lower and wider.',
    },
    {
      id: '3.6',
      ced: '3.6.A',
      title: 'Deviation from Ideal Gas Law',
      minutes: 8,
      summary:
        'Real gases break KMT\'s two assumptions. Attractions between particles lower the pressure below the ideal value, especially ' +
        'at low temperature and high pressure, close to condensing. The particles\' own volume raises it, but only at very high pressure. ' +
        'Gases are most ideal when hot and at low pressure.',
      body: String.raw`### Two assumptions that fail
1. **"Particles don't attract."** Real particles do. A particle about to hit the wall is tugged back by its neighbours, so it hits less hard. The real pressure comes out **lower** than $nRT/V$. This matters most when particles are slow and close together: **low temperature, high pressure, near condensation**, and for gases with strong IMFs (polar NH₃, H₂O; big, polarizable CO₂).
2. **"Particles take up no space."** At **extremely high pressure** the particles fill a real share of the container. There is less empty space to move in, so the real pressure is **higher** than ideal (and a real gas's volume larger than $nRT/P$ predicts).

### When is a gas closest to ideal?
**High temperature and low pressure**, with small particles and weak IMFs. Helium is close to ideal almost everywhere.

The lab tracks how far a gas is from ideal with this ratio, which is exactly 1 for an ideal gas:

$$\frac{PV}{nRT} = 1$$

In the lab, pick a gas and try to push $PV/nRT$ away from 1. Lower the temperature and squeeze the volume with NH₃ to see attractions win; take helium at 600 K into a tiny volume to see particle volume win.

On free-response questions, name the assumption that fails and connect it to the particles: "at low temperature the molecules move slowly, so attractions between them pull them together and reduce the force of their collisions with the walls."`,
      blocks: [{ type: 'sim', sim: 'gas-lab' }],
      precheck: {
        question: 'Under which conditions does a real gas behave most like an ideal gas?',
        choices: ['High temperature and low pressure', 'Low temperature and high pressure', 'Low temperature and low pressure', 'High temperature and high pressure'],
        answer: 0,
        explanations: [
          'Correct. Fast, far-apart particles: attractions barely matter and the particles\' volume is a tiny share of the space.',
          'Incorrect. That is the least ideal: slow, crowded particles near condensation.',
          'Incorrect. Low temperature makes particles slow enough for attractions to matter.',
          'Incorrect. High pressure crowds the particles, so their volume and attractions start to count.',
        ],
      },
      checkpoints: [
        {
          question: 'At the same temperature and pressure, which gas deviates most from ideal behavior?',
          choices: ['NH₃', 'He', 'H₂', 'Ne'],
          answer: 0,
          explanations: [
            'Correct. Ammonia hydrogen-bonds, so its molecules attract far more strongly than the others.',
            'Incorrect. Helium has two electrons and tiny dispersion forces: nearly ideal.',
            'Incorrect. H₂ is small and nonpolar with very weak dispersion forces.',
            'Incorrect. Neon is a nonpolar atom with weak dispersion forces.',
          ],
        },
        {
          question: 'At 500 atm, a sample of N₂ occupies a larger volume than PV = nRT predicts. Why?',
          choices: [
            'The N₂ molecules themselves take up a significant share of the volume',
            'Attractions between N₂ molecules push them apart',
            'The molecules move faster at high pressure',
            'N₂ forms hydrogen bonds at high pressure',
          ],
          answer: 0,
          explanations: [
            'Correct. The ideal gas law treats particles as points; at extreme pressure their own volume adds to the total.',
            'Incorrect. Attractions pull molecules together, which would make the volume smaller than predicted.',
            'Incorrect. Speed depends on temperature, not pressure.',
            'Incorrect. N₂ has no H atoms and only dispersion forces.',
          ],
        },
      ],
      revisit:
        'Attractions → real P lower than ideal (low T, high P, strong IMFs). Particle volume → real P (or V) higher than ideal (extremely high P). Most ideal: high T, low P, small nonpolar particles.',
    },
    {
      id: '3.7–3.8',
      ced: '3.7.A, 3.8.A; colligative properties, molality and percent composition excluded',
      title: 'Solutions, Mixtures and Their Representations',
      minutes: 10,
      summary:
        'A solution is a homogeneous mixture: the same throughout. Molarity, M = moles of solute per liter of solution, is the ' +
        'concentration the exam uses. Dissolved ionic compounds give more than one ion per formula unit, and particle drawings ' +
        'should show both the ratio of particles and how water orients around ions.',
      body: String.raw`### Solutions vs heterogeneous mixtures
A **solution** (homogeneous mixture) is the same everywhere in the sample: salt water, air, brass. It can be solid, liquid or gas. In a **heterogeneous** mixture, the properties depend on where you sample (sand in water, granite).

### Molarity

$$M = \frac{n_{\text{solute}}}{L_{\text{solution}}}$$

Liters of **solution**, not of water added.

${steps({
  title: 'How many grams of NaCl (58.44 g/mol) are needed to make 250. mL of 0.150 M NaCl?',
  steps: [
    { title: 'Moles of solute', body: '$n = M \\times V = 0.150\\ \\text{mol/L} \\times 0.250\\ \\text{L} = 0.0375$ mol' },
    { title: 'Moles to grams', body: '$0.0375\\ \\text{mol} \\times 58.44\\ \\text{g/mol} = 2.19$ g' },
    { title: 'Make it', body: 'Dissolve the salt in some water in a 250-mL volumetric flask, then add water to the line.' },
  ],
  answer: '2.19 g',
})}

### Counting dissolved particles
Ionic compounds separate into ions. In 0.20 M CaCl₂:
- $[\text{Ca}^{2+}] = 0.20$ M
- $[\text{Cl}^-] = 2 \times 0.20 = 0.40$ M

Diluting keeps the moles of solute: $M_1V_1 = M_2V_2$.

### Drawing solutions
A good particle diagram of a solution:
- shows the solute particles in the right **ratio** (twice as many Cl⁻ as Ca²⁺) and in proportion to the concentration;
- shows water molecules **oriented**: the partly negative **O end toward cations**, the partly positive **H ends toward anions**;
- keeps ions apart and surrounded by water, not paired up as a solid.

Colligative properties, molality and percent by mass or volume are not tested.`,
      blocks: [],
      precheck: {
        question: 'What is the molarity of a solution made by dissolving 0.50 mol of glucose in enough water to make 2.0 L of solution?',
        choices: ['0.25 M', '1.0 M', '4.0 M', '0.50 M'],
        answer: 0,
        explanations: [
          'Correct. M = 0.50 mol ÷ 2.0 L = 0.25 M.',
          'Incorrect. That multiplies moles by liters instead of dividing.',
          'Incorrect. That is liters ÷ moles, upside down.',
          'Incorrect. 0.50 is the moles; it has to be divided by the volume.',
        ],
      },
      checkpoints: [
        {
          question: 'What is the concentration of nitrate ions in 0.10 M Al(NO₃)₃?',
          choices: ['0.30 M', '0.10 M', '0.40 M', '0.033 M'],
          answer: 0,
          explanations: [
            'Correct. Each Al(NO₃)₃ releases three NO₃⁻ ions: 3 × 0.10 = 0.30 M.',
            'Incorrect. That is the concentration of Al³⁺ (one per formula unit).',
            'Incorrect. 0.40 M is the total of all ions (0.10 Al³⁺ + 0.30 NO₃⁻).',
            'Incorrect. That divides by 3 instead of multiplying.',
          ],
        },
        {
          question: 'In a particle drawing of K⁺ dissolved in water, how should the nearest water molecules point?',
          choices: [
            'With their oxygen atoms toward the K⁺',
            'With their hydrogen atoms toward the K⁺',
            'In random directions',
            'Bonded covalently to the K⁺',
          ],
          answer: 0,
          explanations: [
            'Correct. Oxygen carries the partial negative charge, so it faces the cation (ion–dipole attraction).',
            'Incorrect. The H ends are partly positive; they face anions such as Cl⁻.',
            'Incorrect. Ion–dipole attraction lines the water molecules up.',
            'Incorrect. The attraction is an intermolecular ion–dipole force, not a covalent bond.',
          ],
        },
      ],
      revisit:
        'Solution = homogeneous mixture. M = mol solute ÷ L solution. Count ions: 0.20 M CaCl₂ is 0.40 M Cl⁻. Draw O ends toward cations, H ends toward anions, ions in the right ratio.',
    },
    {
      id: '3.9',
      ced: '3.9.A',
      title: 'Separation of Solutions and Mixtures',
      minutes: 8,
      summary:
        'Filtration can\'t separate a solution. Chromatography separates components by how strongly each is attracted to the ' +
        'stationary phase versus the mobile phase; distillation separates them by vapor pressure, so the component with the weaker IMFs ' +
        'boils off first.',
      body: String.raw`### Filtration won't work on a solution
The dissolved particles are as small as the solvent's and pass straight through filter paper. Filtration only separates undissolved solids (sand from water).

### Chromatography
A **mobile phase** (the solvent) carries the mixture across a **stationary phase** (paper, a silica-coated thin-layer plate, or a packed column).
- A component attracted **more to the stationary phase** sticks and travels a short way.
- A component attracted **more to the mobile phase** travels with the solvent and goes farther.

Paper and silica are **polar**. With a nonpolar solvent, the **less polar** components travel farthest. So the chromatogram tells you the relative polarities: how far a spot moves compared with the solvent front is its $R_f$.

$$R_f = \frac{\text{distance travelled by the spot}}{\text{distance travelled by the solvent}}$$

### Distillation
Heat the mixture: the component with the **weaker IMFs has the higher vapor pressure**, so it boils off first. Its vapor is condensed and collected. Ethanol (b.p. 78 °C) distills off before water (100 °C) because water hydrogen-bonds more extensively.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which separation works best?',
            buckets: ['Filtration', 'Chromatography', 'Distillation'],
            items: [
              { label: 'Chalk dust stirred into water', bucket: 0, why: 'Chalk doesn\'t dissolve, so the paper catches it.' },
              { label: 'Coffee grounds from brewed coffee', bucket: 0, why: 'The grounds are undissolved solids.' },
              { label: 'The dyes in a black marker\'s ink', bucket: 1, why: 'The dyes are dissolved and present in tiny amounts; each moves a different distance along the paper.' },
              { label: 'The pigments in a leaf extract', bucket: 1, why: 'Chlorophylls and carotenes differ in polarity, so they separate into bands.' },
              { label: 'Ethanol (b.p. 78 °C) from water (b.p. 100 °C)', bucket: 2, why: 'Ethanol\'s weaker IMFs give it a higher vapor pressure, so it boils off first.' },
              { label: 'Acetone (b.p. 56 °C) from water', bucket: 2, why: 'A big difference in boiling points makes distillation easy.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Why can\'t filter paper separate salt from salt water?',
        choices: [
          'Dissolved ions are as small as water molecules and pass through the paper',
          'Salt water is a heterogeneous mixture',
          'The salt reacts with the paper',
          'The ions are too large to reach the paper',
        ],
        answer: 0,
        explanations: [
          'Correct. Filtration catches only undissolved solids; a solution passes straight through.',
          'Incorrect. Salt water is a solution, a homogeneous mixture; that is why filtering fails.',
          'Incorrect. Nothing reacts; the ions simply pass through.',
          'Incorrect. Dissolved ions are tiny, which is why they pass through.',
        ],
      },
      checkpoints: [
        {
          question: 'On a polar silica plate developed with a nonpolar solvent, compound X travels much less far than compound Y. Which is more polar?',
          choices: [
            'X, because it is held more strongly by the polar stationary phase',
            'Y, because it moved farther',
            'They have equal polarity',
            'You can\'t tell without the solvent\'s boiling point',
          ],
          answer: 0,
          explanations: [
            'Correct. The polar compound sticks to polar silica, so it moves less (lower R_f).',
            'Incorrect. Moving farther means preferring the nonpolar solvent, so Y is less polar.',
            'Incorrect. Different distances mean different attractions to the two phases.',
            'Incorrect. The distances alone tell you the relative polarities.',
          ],
        },
        {
          question: 'A mixture of hexane (C₆H₁₄) and octane (C₈H₁₈) is distilled. Which collects first, and why?',
          choices: [
            'Hexane: fewer electrons, weaker dispersion forces, higher vapor pressure',
            'Octane: it has more electrons, so it evaporates faster',
            'Hexane: it hydrogen-bonds less',
            'They distill together because both are nonpolar',
          ],
          answer: 0,
          explanations: [
            'Correct. Weaker dispersion forces give hexane the higher vapor pressure and lower boiling point.',
            'Incorrect. More electrons mean stronger dispersion forces and lower vapor pressure.',
            'Incorrect. Neither hydrocarbon hydrogen-bonds; the difference is dispersion forces.',
            'Incorrect. Both are nonpolar, but their dispersion forces differ, so their boiling points do too.',
          ],
        },
      ],
      revisit:
        'Filtration: undissolved solids only. Chromatography: the component more attracted to the stationary phase moves less (polar paper/silica holds polar compounds). Distillation: weaker IMFs → higher vapor pressure → boils off first.',
    },
    {
      id: '3.10',
      ced: '3.10.A',
      title: 'Solubility',
      minutes: 6,
      summary:
        '"Like dissolves like": substances with similar intermolecular interactions mix. Ionic and polar compounds dissolve in polar ' +
        'water; nonpolar compounds dissolve in nonpolar solvents such as hexane.',
      body: String.raw`### Like dissolves like
To dissolve, solute particles have to break into the solvent's network of attractions. That works when the new solute–solvent attractions are about as strong as the ones broken.
- **Ionic** compounds and **polar** molecules dissolve in **water**: ion–dipole forces and hydrogen bonds with water replace the old attractions.
- **Nonpolar** molecules dissolve in **nonpolar solvents** (hexane, CCl₄): dispersion forces on both sides.
- Oil and water don't mix: water molecules hold on to each other by hydrogen bonds, and oil can't offer anything as strong.

### Long chains change the answer
Methanol and ethanol mix with water in any amount: the small O–H group dominates. Octanol, C₈H₁₇OH, barely dissolves: the long nonpolar tail is too big for one O–H to carry.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Where does it dissolve better?',
            buckets: ['Water (polar)', 'Hexane, C₆H₁₄ (nonpolar)'],
            items: [
              { label: 'Sodium chloride, NaCl', bucket: 0, why: 'Ions are stabilized by ion–dipole attractions to water.' },
              { label: 'Methanol, CH₃OH', bucket: 0, why: 'Small and able to hydrogen-bond with water.' },
              { label: 'Sucrose (table sugar)', bucket: 0, why: 'Many O–H groups hydrogen-bond with water.' },
              { label: 'Ammonia, NH₃', bucket: 0, why: 'Polar and hydrogen-bonds with water.' },
              { label: 'Iodine, I₂', bucket: 1, why: 'Nonpolar: dispersion forces with hexane match its own.' },
              { label: 'Octane, C₈H₁₈', bucket: 1, why: 'A nonpolar hydrocarbon, like hexane.' },
              { label: 'Vegetable oil', bucket: 1, why: 'Long nonpolar hydrocarbon chains.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Iodine, I₂, dissolves well in hexane but poorly in water. Why?',
        choices: [
          'I₂ and hexane both have only dispersion forces, so they attract each other about as well as themselves',
          'I₂ reacts with hexane',
          'Hexane is polar',
          'Water molecules are too large to surround I₂',
        ],
        answer: 0,
        explanations: [
          'Correct. Like dissolves like: similar intermolecular interactions.',
          'Incorrect. Dissolving is a physical change here; nothing reacts.',
          'Incorrect. Hexane is a nonpolar hydrocarbon.',
          'Incorrect. Size isn\'t the issue: water\'s hydrogen bonds to itself are much stronger than anything it could form with I₂.',
        ],
      },
      checkpoints: [
        {
          question: 'Ethanol (C₂H₅OH) mixes with water in all proportions, but 1-octanol (C₈H₁₇OH) barely dissolves. Why?',
          choices: [
            'Octanol\'s long nonpolar chain outweighs its single O–H group',
            'Octanol can\'t hydrogen-bond',
            'Ethanol is ionic',
            'Octanol has fewer electrons than ethanol',
          ],
          answer: 0,
          explanations: [
            'Correct. One O–H can hydrogen-bond with water, but the big hydrocarbon tail can\'t, so overall octanol is mostly nonpolar.',
            'Incorrect. It still has an O–H group; it just isn\'t enough.',
            'Incorrect. Ethanol is a molecular compound.',
            'Incorrect. Octanol has many more electrons.',
          ],
        },
        {
          question: 'Which solvent would dissolve the most potassium nitrate, KNO₃?',
          choices: ['Water', 'Hexane', 'Carbon tetrachloride, CCl₄', 'Octane'],
          answer: 0,
          explanations: [
            'Correct. An ionic solid needs a polar solvent that can surround its ions with ion–dipole attractions.',
            'Incorrect. Nonpolar hexane can\'t stabilize ions.',
            'Incorrect. CCl₄ is nonpolar (its bond dipoles cancel).',
            'Incorrect. Octane is a nonpolar hydrocarbon.',
          ],
        },
      ],
      revisit:
        'Like dissolves like: ionic and polar solutes in polar water; nonpolar solutes in nonpolar solvents. A long nonpolar chain can outweigh one polar group.',
    },
    {
      id: '3.11–3.12',
      ced: '3.11.A, 3.12.A',
      title: 'Spectroscopy, the Electromagnetic Spectrum and Photons',
      minutes: 9,
      summary:
        'Different regions of light cause different molecular changes: microwaves change rotation, infrared changes vibration, and ' +
        'ultraviolet/visible light moves electrons between energy levels. A photon\'s energy is E = hν and its wavelength and ' +
        'frequency are linked by c = λν, so shorter wavelength means more energy.',
      body: String.raw`### Which light does what
| Region | Absorbing it changes | Example |
|---|---|---|
| **Microwave** | Molecular **rotation** | A microwave oven spinning water molecules |
| **Infrared** | Molecular **vibration** (bonds stretch and bend) | CO₂ absorbing heat from Earth |
| **Ultraviolet / visible** | **Electronic** energy levels | A dye absorbing orange light |

Energy goes up from microwave to infrared to visible to ultraviolet, and so does the size of the change it can cause.

### Photons
A photon is absorbed only if its energy **matches** a gap between two energy levels; the atom or molecule gains exactly that energy. When it drops back down, it emits a photon with the same energy.

$$c = \lambda\nu$$

$$E = h\nu$$

Here $c = 2.998\times10^{8}$ m/s and $h = 6.626\times10^{-34}$ J·s. Put together, **shorter wavelength means higher frequency and more energy**. Wavelengths given in nm must be converted to meters ($1\ \text{nm} = 10^{-9}$ m).

${steps({
  title: 'Find the energy of one photon of 500. nm green light, and of a mole of them.',
  steps: [
    { title: 'Frequency', body: '$\\nu = \\dfrac{c}{\\lambda} = \\dfrac{2.998\\times10^{8}}{500.\\times10^{-9}} = 5.996\\times10^{14}\\ \\text{s}^{-1}$' },
    { title: 'Energy of one photon', body: '$E = h\\nu = (6.626\\times10^{-34})(5.996\\times10^{14}) = 3.97\\times10^{-19}$ J' },
    { title: 'Per mole', body: '$3.97\\times10^{-19}\\ \\text{J} \\times 6.022\\times10^{23} = 2.39\\times10^{5}$ J, or 239 kJ/mol' },
  ],
  answer: '3.97 × 10⁻¹⁹ J per photon; 239 kJ/mol',
})}`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which region of the spectrum?',
            buckets: ['Microwave', 'Infrared', 'Ultraviolet / visible'],
            items: [
              { label: 'A molecule starts rotating faster', bucket: 0, why: 'Rotational levels are spaced closest: microwave energies.' },
              { label: 'Water in a microwave oven heating up', bucket: 0, why: 'Microwaves make polar water molecules rotate.' },
              { label: 'A C=O bond stretches more', bucket: 1, why: 'Bond vibrations match infrared energies.' },
              { label: 'CO₂ in the air absorbing heat radiated by Earth', bucket: 1, why: 'Earth radiates infrared, which makes CO₂\'s bonds bend and stretch.' },
              { label: 'An electron jumps to a higher energy level', bucket: 2, why: 'Electronic transitions need UV or visible photons.' },
              { label: 'A blue dye absorbing orange light', bucket: 2, why: 'Visible light excites the dye\'s electrons.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which photon carries the most energy?',
        choices: ['Ultraviolet, 250 nm', 'Visible red, 700 nm', 'Infrared, 10,000 nm', 'Microwave, 1 cm'],
        answer: 0,
        explanations: [
          'Correct. E = hc/λ: the shortest wavelength has the highest energy.',
          'Incorrect. Red light has a longer wavelength than UV, so less energy.',
          'Incorrect. Infrared photons are lower in energy than visible ones.',
          'Incorrect. Microwaves have the longest wavelength here and the least energy.',
        ],
      },
      checkpoints: [
        {
          question: 'Infrared spectroscopy identifies the kinds of bonds in a molecule because infrared photons:',
          choices: [
            'Match the energies of bond vibrations',
            'Move electrons to higher energy levels',
            'Make whole molecules rotate',
            'Break the bonds',
          ],
          answer: 0,
          explanations: [
            'Correct. Each kind of bond stretches and bends at its own characteristic energies.',
            'Incorrect. Electronic transitions need UV or visible light.',
            'Incorrect. Rotational changes match microwave energies.',
            'Incorrect. IR photons have far too little energy to break bonds.',
          ],
        },
        {
          question: 'An electron in an atom drops from a level at −2.42 × 10⁻¹⁹ J to one at −5.45 × 10⁻¹⁹ J. What is the energy of the emitted photon?',
          choices: ['3.03 × 10⁻¹⁹ J', '7.87 × 10⁻¹⁹ J', '2.42 × 10⁻¹⁹ J', '5.45 × 10⁻¹⁹ J'],
          answer: 0,
          explanations: [
            'Correct. The photon carries away exactly the energy difference: 5.45 − 2.42 = 3.03 (× 10⁻¹⁹ J).',
            'Incorrect. That adds the two levels; the photon\'s energy is their difference.',
            'Incorrect. That is just the starting level\'s energy.',
            'Incorrect. That is just the final level\'s energy.',
          ],
        },
      ],
      revisit:
        'Microwave → rotation, infrared → vibration, UV/visible → electronic transitions. c = λν and E = hν, so shorter λ means more energy. The photon\'s energy equals the gap between levels.',
    },
    {
      id: '3.13',
      ced: '3.13.A',
      title: 'Beer–Lambert Law',
      minutes: 10,
      summary:
        'Absorbance A = εbc: proportional to the molar absorptivity, the path length and the concentration. With the path length and ' +
        'wavelength fixed, absorbance is proportional to concentration alone, so a calibration line turns an absorbance into a ' +
        'concentration. Measure at λmax, where the species absorbs most.',
      body: String.raw`### A = εbc

$$A = \varepsilon b c$$

- $\varepsilon$ (**molar absorptivity**, L mol⁻¹ cm⁻¹): how strongly the species absorbs at this wavelength.
- $b$ (**path length**, cm): how far the light travels through the solution, usually a 1.00 cm cuvette.
- $c$ (**concentration**, mol/L).

$b$ and $c$ both count the absorbing particles in the light's path: double either one and $A$ doubles.

### How the lab works
1. Find **λmax**, the wavelength of maximum absorbance. ε is largest there, so the measurement is most sensitive. A blue solution absorbs orange light, so its λmax is in the orange-red.
2. Measure the absorbance of several **standard** solutions of known concentration at λmax, and plot A against c: a straight line through the origin with slope εb.
3. Measure the unknown at the same wavelength in the same cuvette and read its concentration off the line.

${steps({
  title: 'A 4.0 µM Blue 1 standard reads A = 0.52 (630 nm, 1.00 cm). An unknown reads 0.39. Find its concentration.',
  steps: [
    { title: 'Find ε from the standard', body: '$\\varepsilon = \\dfrac{A}{bc} = \\dfrac{0.52}{(1.00)(4.0\\times10^{-6})} = 1.3\\times10^{5}\\ \\text{L mol}^{-1}\\text{cm}^{-1}$' },
    { title: 'Solve for the unknown', body: '$c = \\dfrac{A}{\\varepsilon b} = \\dfrac{0.39}{(1.3\\times10^{5})(1.00)} = 3.0\\times10^{-6}$ M' },
    { title: 'Check with a ratio', body: 'Same ε and b, so A is proportional to c: $\\dfrac{0.39}{0.52} \\times 4.0 = 3.0\\ \\mu$M' },
  ],
  answer: '3.0 µM (3.0 × 10⁻⁶ M)',
})}

### Sources of error the exam asks about
- **Fingerprints, scratches or a bubble** in the light path absorb or scatter light: A reads high, so the reported concentration is **too high**.
- A cuvette **still wet with water** dilutes the sample: A reads low, so the concentration is **too low**.
- Measuring **away from λmax** makes readings less sensitive.

Try each one in the spectrophotometer below and watch the reported concentration move.`,
      blocks: [{ type: 'sim', sim: 'beer-lambert-lab' }],
      precheck: {
        question: 'In a Beer–Lambert experiment with fixed wavelength and path length, the absorbance of a solution is:',
        choices: ['Directly proportional to its concentration', 'Inversely proportional to its concentration', 'Independent of its concentration', 'Proportional to the square of its concentration'],
        answer: 0,
        explanations: [
          'Correct. With ε and b fixed, A = εbc reduces to A ∝ c.',
          'Incorrect. More absorbing particles absorb more light, not less.',
          'Incorrect. Concentration is exactly what the absorbance measures.',
          'Incorrect. The relationship is linear: double c, double A.',
        ],
      },
      checkpoints: [
        {
          question: 'A student leaves fingerprints on the cuvette when measuring an unknown. How does this affect the concentration they calculate?',
          choices: [
            'Too high, because the fingerprints absorb or scatter extra light and raise the absorbance',
            'Too low, because the fingerprints block the solution',
            'No effect, because the fingerprints are on the outside',
            'Too low, because the light travels a shorter path',
          ],
          answer: 0,
          explanations: [
            'Correct. Less light reaches the detector, so A reads high and so does the calculated c.',
            'Incorrect. Blocking light raises the absorbance, which raises the calculated concentration.',
            'Incorrect. The light passes through the outside walls, smudges included.',
            'Incorrect. The path length is the cuvette\'s width; fingerprints don\'t change it.',
          ],
        },
        {
          question: 'A solution in a 1.00 cm cuvette has A = 0.30. What is its absorbance in a 2.00 cm cuvette at the same wavelength?',
          choices: ['0.60', '0.15', '0.30', '0.90'],
          answer: 0,
          explanations: [
            'Correct. A is proportional to b: twice the path, twice the absorbing particles in the beam.',
            'Incorrect. A longer path absorbs more light, not less.',
            'Incorrect. The concentration is the same, but the path length doubled.',
            'Incorrect. A doubles with b; it doesn\'t triple.',
          ],
        },
      ],
      revisit:
        'A = εbc. With b and λ fixed, A ∝ c: build a calibration line at λmax and read the unknown off it. Fingerprints or bubbles → c too high; a wet cuvette → c too low.',
    },
  ],
};

export default pack;
