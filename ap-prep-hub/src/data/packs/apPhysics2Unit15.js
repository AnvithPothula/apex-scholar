/**
 * AP Physics 2 Unit 15: Modern Physics — study pack.
 *
 * Written against the AP Physics 2: Algebra-Based CED (topics 15.1–15.8) and
 * its boundary statements: energy levels only (no orbitals), diagrams of
 * one-electron atoms only, work functions are given, no memorized half-lives or
 * decay types, and no neutron emission, electron capture, kinds of neutrinos or
 * explanation of the weak force. Constants are those of the exam's table
 * (hc = 1240 eV·nm, b = 2.90 × 10⁻³ m·K, 1 u = 931 MeV/c²). Every number was
 * recomputed.
 *
 * Simulations: atom-lab, blackbody-lab, photo-lab, compton-lab, decay-lab and
 * nuclide-lab are original to Apex. (The textbook map lists McCreary's
 * semiconductor chapters as partial; they are off this unit's level, so none
 * of that material is used.)
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-2/unit-15',
  subject: 'AP Physics 2: Algebra-Based',
  unit: 'Unit 15: Modern Physics',
  examWeight: '12–15% of the exam',
  intro:
    'Around 1900, experiments with light and atoms gave results that older physics could not explain. The answer was that light and matter come in packets and act like waves too. ' +
    'You will use that idea for atoms, stars and electrons. Then you go into the nucleus, where a little mass turns into a lot of energy.',
  sections: [
    {
      id: '15.1',
      ced: '15.1.A',
      title: 'Photons and Matter Waves',
      minutes: 8,
      summary: 'Light is a wave and also a stream of photons with energy hf. Particles have a wavelength too, h/p. It only matters when it is about as large as the system.',
      body: String.raw`### Why a new theory?
Atomic spectra, the glow of hot objects and the photoelectric effect can't be explained with classical physics. **Quantum theory** explains all three.

### Light as photons
A **photon** has no mass and no charge. It travels in a straight line until it meets matter. Its energy grows with the frequency:

$$E = hf = \frac{hc}{\lambda}$$

So a **short** wavelength means a **high** photon energy. Use $hc = 1240$ eV·nm, and the answer comes out in electron volts. One electron volt is $1.60 \times 10^{-19}$ J.

In free space every photon moves at $c = 3.00 \times 10^8$ m/s. In a medium with index of refraction $n$, light is slower: $v = c/n$.

**Brighter light** of one color means **more photons**, not photons with more energy.

### Matter as waves
Send electrons through two narrow slits, and they build up an interference pattern. The **de Broglie wavelength** of any particle is

$$\lambda = \frac{h}{p}$$

More momentum means a **shorter** wavelength. You need quantum theory when this wavelength is about the size of the system. That is true for an electron in an atom, but not for a baseball.

### Bound systems
An electron that is bound to an atom can't have just any energy. Its energy and momentum are **quantized**: only certain values are allowed.`
        + '\n\n' + steps({
          title: 'A 1.0 mW laser pointer shines at 620 nm. How many photons leave it each second?',
          steps: [
            { title: 'Energy of one photon', body: '$E = \\frac{1240}{620} = 2.00$ eV' },
            { title: 'In joules', body: '$(2.00)(1.60 \\times 10^{-19}) = 3.2 \\times 10^{-19}$ J' },
            { title: 'Photons per second', body: '$\\frac{1.0 \\times 10^{-3}}{3.2 \\times 10^{-19}} = 3.1 \\times 10^{15}$' },
          ],
          answer: 'About 3 × 10¹⁵ photons per second. There are so many that the beam looks continuous.',
        })
        + '\n\n' + steps({
          title: 'Compare the wavelength of an electron at 2.0 × 10⁶ m/s with that of a 0.145 kg baseball at 40 m/s.',
          steps: [
            { title: 'Electron', body: '$\\lambda = \\frac{6.63 \\times 10^{-34}}{(9.11 \\times 10^{-31})(2.0 \\times 10^6)} = 3.6 \\times 10^{-10}$ m' },
            { title: 'Baseball', body: '$\\lambda = \\frac{6.63 \\times 10^{-34}}{(0.145)(40)} = 1.1 \\times 10^{-34}$ m' },
          ],
          answer: 'The electron’s wavelength is about the size of an atom, so it diffracts from a crystal. The baseball’s is far smaller than a nucleus, so nobody sees it act like a wave.',
        }),
      blocks: [
        sort('Which side does it show?', ['Acts like a wave', 'Acts like particles'],
          ['Electrons make bright and dark bands behind two slits.', 'Acts like a wave', 'Interference needs waves.'],
          ['Dim blue light frees electrons at once, but bright red light frees none.', 'Acts like particles', 'Each photon has to have enough energy by itself.'],
          ['Light spreads out behind a narrow slit.', 'Acts like a wave', 'That is diffraction.'],
          ['An X-ray bounces off an electron and loses energy, as in a collision.', 'Acts like particles', 'This is Compton scattering.'],
          ['A soap bubble shows colors.', 'Acts like a wave', 'Two reflections interfere.'],
          ['Electrons diffract from a crystal.', 'Acts like a wave', 'Their de Broglie wavelength is about as large as the gaps between atoms.']),
      ],
      precheck: ask('Which photon has the most energy?',
        ['One of violet light, 400 nm', 'The shortest wavelength has the highest frequency and energy.'],
        ['One of red light, 700 nm', 'A long wavelength means a low energy.'],
        ['One of green light, 550 nm', 'Violet has a shorter wavelength.'],
        ['They all have the same energy, because they move at the same speed', 'The speed is the same, but the energy depends on the frequency.']),
      checkpoints: [
        ask('You make a green laser beam twice as bright without changing its color. What changes?',
          ['Twice as many photons leave it each second', 'The energy of one photon depends only on its frequency.'],
          ['Each photon has twice the energy', 'That would change the color.'],
          ['The photons move twice as fast', 'All photons in free space move at c.'],
          ['Each photon has half the wavelength', 'A new wavelength is a new color.']),
        ask('An electron’s speed triples (it stays much slower than light). What happens to its de Broglie wavelength?',
          ['It becomes 1/3 as long', 'λ = h/p, and p is 3 times as large.'],
          ['It becomes 3 times as long', 'More momentum gives a shorter wavelength.'],
          ['It becomes 1/9 as long', 'λ goes with 1/p, not 1/p².'],
          ['It doesn’t change', 'The wavelength depends on the momentum.']),
      ],
      revisit: 'A photon has energy E = hf = hc/λ, with hc = 1240 eV·nm. Brighter light has more photons, not more energetic ones. A particle has the wavelength λ = h/p, so faster means shorter. Quantum theory matters when that wavelength is about as large as the system. Bound systems have quantized energies.',
    },
    {
      id: '15.2',
      ced: '15.2.A',
      title: 'The Bohr Model of the Atom',
      minutes: 8,
      summary: 'The electric force holds the electron in a circular orbit. Only orbits that fit a whole number of electron wavelengths are allowed.',
      body: String.raw`### What is in an atom
- The small **nucleus** has positive **protons** and neutral **neutrons**. It holds almost all the mass.
- **Electrons** surround it.
- The number of **protons** decides which **element** it is.
- Atoms of one element with different numbers of **neutrons** are **isotopes**.
- An **ion** is an atom with a net charge, because it has gained or lost electrons.

Nuclear notation puts both counts beside the symbol:

$$^{A}_{Z}\text{X}$$

$A$ is the **nucleon number** (protons plus neutrons), and $Z$ is the number of protons. So $^{14}_{6}\text{C}$ has 6 protons and $14 - 6 = 8$ neutrons.

### Bohr's orbits
In the Bohr model of hydrogen, the electron moves around the nucleus in a **circle**. The electric force is the net force toward the center:

$$k\frac{e^2}{r^2} = m\frac{v^2}{r}$$

A smaller orbit has a stronger force and a **faster** electron.

### Why only some orbits?
Classical physics would allow any radius. The electron's **wave** explains why nature doesn't. The wave has to join up with itself around the orbit, like a standing wave:

$$2\pi r = n\lambda \qquad n = 1, 2, 3, \dots$$

If it doesn't fit, the wave cancels itself. Each allowed orbit has its own energy, so the energies of the atom are **quantized**.

### Try it
Move the slider slowly from 2 to 3. The orbit is only allowed at the two ends.`
        + '\n\n' + steps({
          title: 'The smallest orbit in hydrogen has r = 5.29 × 10⁻¹¹ m. Find the electron’s speed, and check that its wave fits.',
          steps: [
            { title: 'Solve for the speed', body: '$v = \\sqrt{\\frac{ke^2}{mr}}$' },
            { title: 'Numbers', body: '$v = \\sqrt{\\frac{(9.0 \\times 10^9)(1.60 \\times 10^{-19})^2}{(9.11 \\times 10^{-31})(5.29 \\times 10^{-11})}} = 2.19 \\times 10^6$ m/s' },
            { title: 'Wavelength', body: '$\\lambda = \\frac{h}{mv} = 3.32 \\times 10^{-10}$ m' },
            { title: 'Circumference', body: '$2\\pi r = 3.32 \\times 10^{-10}$ m' },
          ],
          answer: '2.19 × 10⁶ m/s. Exactly one wavelength fits around the orbit, so this is n = 1.',
        }),
      blocks: [sim('atom-lab', 'orbit')],
      precheck: ask('How many neutrons does an atom of ²³₁₁Na have?',
        ['12', '23 nucleons minus 11 protons.'],
        ['11', 'That is the number of protons.'],
        ['23', 'That counts protons and neutrons together.'],
        ['34', 'Subtract the two numbers instead of adding them.']),
      checkpoints: [
        ask('Which condition picks out the allowed orbits in hydrogen?',
          ['A whole number of electron wavelengths fits around the orbit', 'Then the electron’s wave joins up with itself.'],
          ['The radius is a whole number of nanometers', 'The orbits are much smaller than that, and the rule is about the wavelength.'],
          ['The electron moves at the speed of light', 'Its speed in the smallest orbit is less than 1% of c.'],
          ['The electric force on the electron is zero', 'That force is what keeps it in orbit.']),
        ask('Two atoms are ³⁵₁₇Cl and ³⁷₁₇Cl. What are they?',
          ['Isotopes of the same element', 'They have the same number of protons and different numbers of neutrons.'],
          ['Two different elements', 'Both have 17 protons, so both are chlorine.'],
          ['Two ions with different charges', 'The notation shows no difference in charge.'],
          ['The same isotope in different energy states', 'The nucleon numbers differ.']),
      ],
      revisit: 'A is protons plus neutrons, and Z is protons. Z decides the element, and the neutrons decide the isotope. In the Bohr model, the electric force ke²/r² equals mv²/r. Only orbits with 2πr = nλ are allowed, because the electron’s wave has to join up with itself.',
    },
    {
      id: '15.3',
      ced: '15.3.A',
      title: 'Emission and Absorption Spectra',
      minutes: 9,
      summary: 'An atom takes in or gives off a photon only if its energy equals the gap between two levels. Every element has its own set of lines.',
      body: String.raw`### Jumps between levels
An atom can only have certain energies. To change its energy, it needs a photon that matches the gap **exactly**:

$$hf = \lvert E_f - E_i \rvert$$

- **Emission:** the atom drops to a **lower** level and gives off a photon.
- **Absorption:** the atom takes in a photon and goes to a **higher** level.

One jump means one frequency and one wavelength. A **big** gap means a **short** wavelength.

### Reading the diagram
Energies are **negative**, because the electron is bound. Zero means that it is just free. The lowest level is the **ground state**.

The **binding energy** is what it takes to remove the electron. It is **largest** in the ground state. A photon with more than the binding energy can always free the electron. What is left over becomes the electron's kinetic energy.

### Fingerprints
Every element has its own levels, so it has its own **spectrum**.

- **Emission spectrum:** bright lines on black, from a hot, thin gas.
- **Absorption spectrum:** dark lines in a rainbow. The light went through a cool gas, which took out its own colors.

An element absorbs from its ground state only some of the lines that it can emit. Both kinds of spectrum identify it.

### Try it
Find the four jumps that give visible light. Then swap the start and the end. What happens to the strip of colors?`
        + '\n\n' + steps({
          title: 'Hydrogen’s levels are −13.6, −3.40, −1.51 and −0.85 eV. Find the light from the jump n = 4 to n = 2.',
          steps: [
            { title: 'Energy gap', body: '$\\lvert -3.40 - (-0.85) \\rvert = 2.55$ eV' },
            { title: 'Wavelength', body: '$\\lambda = \\frac{hc}{E} = \\frac{1240}{2.55} = 486$ nm' },
          ],
          answer: '486 nm, a blue-green line.',
        })
        + '\n\n' + steps({
          title: 'An atom with one electron has levels at −8.0, −4.0 and −2.0 eV. It is in the ground state. Which photons can it absorb?',
          steps: [
            { title: 'To the second level', body: '$-4.0 - (-8.0) = 4.0$ eV works.' },
            { title: 'To the third level', body: '$-2.0 - (-8.0) = 6.0$ eV works.' },
            { title: 'A photon of 5.0 eV', body: 'No level is 5.0 eV higher, so it passes through. The atom can’t take 4.0 eV and leave the rest.' },
            { title: 'A photon of 10.0 eV', body: 'This is more than the binding energy of 8.0 eV. The electron leaves with $10.0 - 8.0 = 2.0$ eV.' },
          ],
          answer: '4.0 eV, 6.0 eV, and anything of 8.0 eV or more.',
        }),
      blocks: [
        sim('atom-lab', 'levels'),
        sort('Is a photon emitted or absorbed?', ['Emitted', 'Absorbed'],
          ['The electron goes from n = 5 to n = 2.', 'Emitted', 'It drops to a lower level.'],
          ['The electron goes from n = 1 to n = 3.', 'Absorbed', 'It climbs to a higher level.'],
          ['The atom’s energy goes from −1.51 eV to −3.40 eV.', 'Emitted', '−3.40 is lower than −1.51.'],
          ['A dark line appears in the light of a star.', 'Absorbed', 'Cooler gas around the star took out that color.'],
          ['A tube of hot neon glows orange-red.', 'Emitted', 'The atoms fall back to lower levels.'],
          ['A photon frees the electron.', 'Absorbed', 'The atom takes in the whole photon and becomes an ion.']),
      ],
      precheck: ask('An electron in hydrogen drops from n = 3 to n = 1. What happens?',
        ['The atom emits one photon with the energy of the gap', 'The atom loses energy, and the photon carries it away.'],
        ['The atom absorbs one photon', 'Absorption takes the electron to a higher level.'],
        ['The electron gains energy, and no light is involved', 'A drop to a lower level releases energy.'],
        ['The atom becomes an ion', 'The electron is still bound to the atom.']),
      checkpoints: [
        ask('Which jump in hydrogen gives off light with the shortest wavelength?',
          ['n = 2 to n = 1', 'The gap of 10.2 eV is by far the largest of these.'],
          ['n = 3 to n = 2', 'This gap is only 1.89 eV.'],
          ['n = 6 to n = 5', 'The upper levels are very close together, so this wavelength is the longest.'],
          ['n = 1 to n = 2', 'The gap is right, but this jump absorbs a photon.']),
        ask('Many atoms of a gas are all in the third energy level. How many different photon energies can they emit on the way to the ground state? (All gaps differ.)',
          ['3', '3 to 2, 3 to 1, and 2 to 1.'],
          ['2', 'Atoms that stop in level 2 still drop to level 1.'],
          ['1', 'Not all atoms go straight to the ground state.'],
          ['6', 'That counts each jump in both directions.']),
      ],
      revisit: 'A photon is absorbed or emitted only if hf equals the gap between two levels. A bigger gap means a shorter wavelength. The energies are negative, and 0 means free. The ground state has the largest binding energy. Every element has its own lines: bright in emission, dark in absorption.',
    },
    {
      id: '15.4',
      ced: '15.4.A',
      title: 'Blackbody Radiation',
      minutes: 7,
      summary: 'Every object gives off light because of its temperature. Hotter means a shorter peak wavelength and much more power.',
      body: String.raw`### An ideal glower
All matter turns some of its thermal energy into electromagnetic radiation. A **blackbody** is an ideal object that **absorbs all** radiation that falls on it. At a constant temperature it must also **emit** energy.

Its spectrum is **continuous**, and its shape depends **only on the temperature**, not on the material. Stars are close to blackbodies.

### Two laws
**Wien's law** gives the wavelength where the curve peaks:

$$\lambda_{\max} = \frac{b}{T} \qquad b = 2.90 \times 10^{-3}\ \text{m} \cdot \text{K}$$

**The Stefan-Boltzmann law** gives the total power:

$$P = A\sigma T^4$$

$A$ is the surface area, and $T$ must be in **kelvins**. Twice the temperature means half the peak wavelength and **16 times** the power.

### The curve
Plot intensity against wavelength. When the temperature rises,
- the peak moves to **shorter** wavelengths, and
- the curve gets **higher at every wavelength**. The two curves never cross.

Classical physics predicted an endless rise at short wavelengths. **Planck** got the right curve by assuming that the energy of light is **quantized**.

### Try it
Make a star that is cooler than the Sun but gives off more total power. What has to change?`
        + '\n\n' + steps({
          title: 'The spectrum of a star peaks at 290 nm. Find its temperature and compare its power per m² with the Sun (5,800 K).',
          steps: [
            { title: 'Wien’s law', body: '$T = \\frac{b}{\\lambda_{max}} = \\frac{2.90 \\times 10^{-3}}{290 \\times 10^{-9}} = 1.0 \\times 10^4$ K' },
            { title: 'Ratio of the powers per m²', body: '$\\left(\\frac{10\\,000}{5800}\\right)^4 = 8.8$' },
          ],
          answer: '10,000 K. Each square meter gives off almost 9 times as much power as one on the Sun.',
        })
        + '\n\n' + steps({
          title: 'Star B is half as hot as star A and has 4 times its radius. Compare their total powers.',
          steps: [
            { title: 'Area', body: 'The surface area grows with $R^2$, so it is $4^2 = 16$ times as large.' },
            { title: 'Temperature', body: '$\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$' },
            { title: 'Together', body: '$16 \\times \\frac{1}{16} = 1$' },
          ],
          answer: 'The same total power. Star B is redder, because its peak wavelength is twice as long.',
        }),
      blocks: [sim('blackbody-lab')],
      precheck: ask('A metal bar gets hotter and hotter. How does the peak of its spectrum move?',
        ['To shorter wavelengths', 'λmax = b/T, so a higher T gives a smaller λmax.'],
        ['To longer wavelengths', 'That happens when it cools down.'],
        ['It stays, and only the height changes', 'The peak moves too. A bar glows red first and then almost white.'],
        ['To lower frequencies', 'Lower frequencies are longer wavelengths.']),
      checkpoints: [
        ask('The temperature of a blackbody goes from 300 K to 900 K. By what factor does its power grow?',
          ['81', '3⁴ = 81.'],
          ['3', 'The power depends on the fourth power of T.'],
          ['12', 'Raise 3 to the fourth power instead of multiplying by 4.'],
          ['9', 'That is 3².']),
        ask('Two blackbody curves are on the same graph. Curve 1 peaks at 400 nm, curve 2 at 800 nm. What is true at 1,000 nm?',
          ['Curve 1 is higher', 'Curve 1 is hotter, and the hotter body emits more at every wavelength.'],
          ['Curve 2 is higher, because its peak is closer', 'The curves never cross.'],
          ['Both curves have the same height', 'Only bodies at the same temperature have the same curve.'],
          ['Curve 1 is zero there', 'A blackbody emits at all wavelengths.']),
      ],
      revisit: 'A blackbody absorbs everything and emits a continuous spectrum that depends only on T. λmax = b/T, and P = AσT⁴ with T in kelvins. Hotter means a shorter peak wavelength and more light at every wavelength. Planck explained the curve by assuming that light energy is quantized.',
    },
    {
      id: '15.5',
      ced: '15.5.A',
      title: 'The Photoelectric Effect',
      minutes: 10,
      summary: 'One photon frees one electron, if it has enough energy. Frequency sets the energy of the electrons. Brightness sets how many there are.',
      body: String.raw`### The experiment
Light shines on a metal plate, and **electrons** come out. Three results didn't fit the wave model:

- Below a certain **threshold frequency** no electrons come out, no matter how bright the light is.
- Above it, electrons come out even in very dim light.
- Brighter light gives **more** electrons, but **not faster** ones.

### Einstein's explanation
One photon gives all its energy to one electron. The electron needs at least the **work function** $\phi$ to get out of the metal. What is left over is kinetic energy:

$$K_{\max} = hf - \phi$$

At the threshold, $K_{\max} = 0$, so $f_0 = \phi/h$. The exam gives you the work function.

This is evidence that light is a collection of **photons**.

### Stopping the electrons
Two plates sit in a vacuum, and a variable voltage pushes the electrons **back**. Raise it until the current is zero. This **stopping voltage** tells you the largest kinetic energy:

$$K_{\max} = e\,\Delta V$$

A stopping voltage of 0.70 V means $K_{\max} = 0.70$ eV.

### The graph
Plot $K_{\max}$ against $f$. You get a straight line with
- slope $h$, the **same for every metal**,
- horizontal intercept $f_0$,
- vertical intercept $-\phi$.

### Try it
Set the frequency below the threshold and use as many photons as you can. Then go above it with only one.`
        + '\n\n' + steps({
          title: 'Light of 400 nm shines on a metal with φ = 2.4 eV. Find Kmax, the stopping voltage and the threshold wavelength.',
          steps: [
            { title: 'Photon energy', body: '$\\frac{1240}{400} = 3.1$ eV' },
            { title: 'Largest kinetic energy', body: '$K_{max} = 3.1 - 2.4 = 0.7$ eV' },
            { title: 'Stopping voltage', body: 'An electron with 0.7 eV is stopped by 0.7 V.' },
            { title: 'Threshold', body: '$\\lambda_0 = \\frac{hc}{\\phi} = \\frac{1240}{2.4} = 520$ nm' },
          ],
          answer: '0.7 eV, 0.7 V and 520 nm. Light with a longer wavelength than 520 nm frees nothing.',
        })
        + '\n\n' + steps({
          title: 'Lab data: Kmax is 0.35 eV at 6.0 × 10¹⁴ Hz and 2.01 eV at 10.0 × 10¹⁴ Hz. Find h and φ.',
          steps: [
            { title: 'Slope', body: '$h = \\frac{2.01 - 0.35}{(10.0 - 6.0) \\times 10^{14}} = 4.15 \\times 10^{-15}$ eV·s' },
            { title: 'Work function', body: '$\\phi = hf - K_{max} = (4.15 \\times 10^{-15})(6.0 \\times 10^{14}) - 0.35$' },
            { title: 'Result', body: '$\\phi = 2.49 - 0.35 = 2.14$ eV' },
          ],
          answer: 'h = 4.15 × 10⁻¹⁵ eV·s and φ = 2.14 eV. With more than two data points, use a best-fit line.',
        }),
      blocks: [
        sim('photo-lab'),
        sort('Electrons are already coming out. What does each change do?', ['Faster electrons', 'Only more electrons', 'Neither'],
          ['Use light with a higher frequency, with as many photons as before.', 'Faster electrons', 'Each photon has more energy, and φ stays the same.'],
          ['Use brighter light of the same color.', 'Only more electrons', 'More photons free more electrons, each with the same largest energy.'],
          ['Use light with a shorter wavelength, with as many photons as before.', 'Faster electrons', 'A shorter wavelength is a higher frequency.'],
          ['Use a metal with a smaller work function.', 'Faster electrons', 'Less energy is spent on getting out.'],
          ['Add bright infrared light, far below the threshold.', 'Neither', 'Its photons don’t have enough energy to free anything.']),
      ],
      precheck: ask('Red light shines on a metal, and no electrons come out. What could free some?',
        ['Light with a higher frequency', 'Then each photon may have more energy than the work function.'],
        ['Brighter red light', 'More photons don’t help if each one has too little energy.'],
        ['Red light for a longer time', 'An electron doesn’t save up energy from many photons.'],
        ['Light with a longer wavelength', 'Its photons have even less energy.']),
      checkpoints: [
        ask('Photons of 5.0 eV free electrons with Kmax = 2.0 eV. What is Kmax for photons of 10.0 eV on the same metal?',
          ['7.0 eV', 'φ = 5.0 − 2.0 = 3.0 eV, and 10.0 − 3.0 = 7.0.'],
          ['4.0 eV', 'Doubling the photon energy doesn’t double Kmax, because φ stays the same.'],
          ['10.0 eV', 'The electron still needs 3.0 eV to get out.'],
          ['5.0 eV', 'That is the difference between the two photon energies.']),
        ask('Two metals are tested, and Kmax is plotted against f for both. How do the two lines compare?',
          ['Same slope, different intercepts', 'The slope is h for every metal. The intercepts depend on φ.'],
          ['Different slopes, same intercepts', 'It is the other way around.'],
          ['The metal with the larger φ has the steeper line', 'φ shifts the line but doesn’t tilt it.'],
          ['The two lines are the same', 'Metals have different threshold frequencies.']),
      ],
      revisit: 'Kmax = hf − φ. Below the threshold frequency φ/h, no light, however bright, frees electrons. Frequency sets the largest energy of the electrons, and brightness sets how many come out. The stopping voltage gives Kmax: eΔV. On a graph of Kmax against f the slope is h for every metal.',
    },
    {
      id: '15.6',
      ced: '15.6.A',
      title: 'Compton Scattering',
      minutes: 8,
      summary: 'A photon bounces off a free electron like a ball. It loses energy, so its wavelength gets longer. The change depends only on the angle.',
      body: String.raw`### A collision
Send X-rays at **free electrons**. The photon that comes out has **less energy** and a **longer wavelength**. The electron gets the missing energy.

Treat the photon as a **particle** with energy and momentum:

$$E = hf \qquad p = \frac{h}{\lambda}$$

Then use the two laws you know from collisions: **energy** and **momentum** are conserved. Momentum is conserved in **both directions**.

### How much longer?

$$\Delta\lambda = \frac{h}{m_ec}(1 - \cos\theta)$$

$\theta$ is the angle between the **old** and the **new** direction of the photon. The constant $\frac{h}{m_ec}$ is $2.43 \times 10^{-12}$ m.

- $\theta = 0$: no change.
- $\theta = 90°$: the change is $2.43$ pm.
- $\theta = 180°$: the photon bounces straight back. This is the **largest** change, $4.86$ pm.

The change doesn't depend on the wavelength before. For visible light (500 nm = 500,000 pm) it is far too small to notice. That is why you need X-rays.

### What it proves
In the wave model, the light should come out with the **same** wavelength. Compton's result shows that light carries momentum in **packets**.

### Try it
Watch the vertical parts of the two arrows after the collision. Why are they always equal and opposite?`
        + '\n\n' + steps({
          title: 'A photon with λ = 5.00 pm scatters at 90° from an electron at rest. How much energy does the electron get?',
          steps: [
            { title: 'New wavelength', body: '$\\lambda\' = 5.00 + 2.43(1 - 0) = 7.43$ pm' },
            { title: 'Energy before', body: '$hc = 1240$ eV·nm $= 1240$ keV·pm, so $E = \\frac{1240}{5.00} = 248$ keV' },
            { title: 'Energy after', body: '$E\' = \\frac{1240}{7.43} = 167$ keV' },
            { title: 'Energy is conserved', body: '$K = 248 - 167 = 81$ keV' },
          ],
          answer: '81 keV, about a third of the photon’s energy.',
        })
        + '\n\n' + steps({
          title: 'In the same collision, find the momentum of the electron. The photon came in along +x and leaves along +y.',
          steps: [
            { title: 'Photon before', body: '$p = \\frac{6.63 \\times 10^{-34}}{5.00 \\times 10^{-12}} = 1.33 \\times 10^{-22}$ kg·m/s along $+x$' },
            { title: 'Photon after', body: '$p\' = \\frac{6.63 \\times 10^{-34}}{7.43 \\times 10^{-12}} = 0.89 \\times 10^{-22}$ kg·m/s along $+y$' },
            { title: 'Electron', body: 'It must have $+1.33 \\times 10^{-22}$ along $x$ and $-0.89 \\times 10^{-22}$ along $y$.' },
            { title: 'Size and direction', body: '$\\sqrt{1.33^2 + 0.89^2} = 1.60$, and $\\tan^{-1}\\frac{0.89}{1.33} = 34°$' },
          ],
          answer: '1.6 × 10⁻²² kg·m/s, 34° below the x-axis.',
        }),
      blocks: [sim('compton-lab')],
      precheck: ask('An X-ray photon scatters from a free electron. How does the photon change?',
        ['It has less energy and a longer wavelength', 'It gave some energy to the electron.'],
        ['It has less energy and a shorter wavelength', 'Less energy means a lower frequency and a longer wavelength.'],
        ['It is slower but has the same wavelength', 'A photon in free space always moves at c.'],
        ['It is absorbed completely', 'That happens in the photoelectric effect.']),
      checkpoints: [
        ask('At which angle does the photon lose the most energy?',
          ['180°', '1 − cos 180° = 2 is the largest value.'],
          ['90°', 'There the change in wavelength is only half of the largest.'],
          ['0°', 'The photon isn’t deflected, so nothing changes.'],
          ['The loss is the same at all angles', 'Δλ depends on the angle.']),
        ask('Photons of 10 pm and of 50 pm both scatter at 90°. What do they have in common?',
          ['The change in wavelength', 'Δλ depends only on the angle.'],
          ['The energy they lose', 'The 10 pm photon loses much more energy.'],
          ['The wavelength after', 'They become 12.43 pm and 52.43 pm.'],
          ['The momentum they give the electron', 'The 10 pm photon has far more momentum to give.']),
      ],
      revisit: 'A photon hits a free electron, loses energy and leaves with a longer wavelength. Δλ = (h/mₑc)(1 − cos θ) depends only on the angle, and it is largest at 180°. Treat the photon as a particle with E = hf and p = h/λ, and conserve energy and both components of momentum.',
    },
    {
      id: '15.7a',
      ced: '15.7.A',
      title: 'Fission, Fusion and E = mc²',
      minutes: 9,
      summary: 'Fusion joins small nuclei, and fission splits a large one. In both, a little mass is missing at the end. It has become energy.',
      body: String.raw`### What holds a nucleus together?
Protons repel each other. At the tiny distances inside a nucleus, the **strong force** between nucleons is much stronger and holds them together.

### Two kinds of reactions
- **Fusion:** two or more **small** nuclei join to make a larger one. This powers the Sun.
- **Fission:** a **large** nucleus splits into two or more smaller ones. This powers nuclear plants. It can happen by itself, or it may need an energy input. That depends on the binding energy of the nucleus.

Both can also give off smaller particles, such as neutrons.

### What is conserved
- **Nucleon number:** the total $A$ is the same on both sides.
- **Charge:** the total $Z$ is the same on both sides.
- **Energy**, if you count mass as energy.
- **Momentum.**

### Mass becomes energy

$$E = mc^2$$

If the products have **less mass** than the starting nuclei, the missing mass $\Delta m$ has become **kinetic energy** or **photons**. The exam table has a shortcut:

$$1\ \text{u} = 931\ \text{MeV}/c^2$$

So a missing mass of 0.010 u releases 9.3 MeV. A chemical reaction releases a few eV per atom, about a million times less.`
        + '\n\n' + steps({
          title: 'Complete the reaction: a neutron hits ²³⁵₉₂U, and it splits into ¹⁴¹₅₆Ba, ⁹²Kr and some neutrons.',
          steps: [
            { title: 'Charge', body: '$92 + 0 = 56 + Z$, so krypton has $Z = 36$.' },
            { title: 'Nucleon number', body: '$235 + 1 = 141 + 92 + x$, so $x = 3$.' },
          ],
          answer: 'Three neutrons. Each one can split another uranium nucleus, and that is a chain reaction.',
        })
        + '\n\n' + steps({
          title: 'Fusion: ²H (2.0141 u) and ³H (3.0160 u) become ⁴He (4.0026 u) and a neutron (1.0087 u). Find the energy.',
          steps: [
            { title: 'Mass before', body: '$2.0141 + 3.0160 = 5.0301$ u' },
            { title: 'Mass after', body: '$4.0026 + 1.0087 = 5.0113$ u' },
            { title: 'Missing mass', body: '$\\Delta m = 0.0188$ u' },
            { title: 'Energy', body: '$(0.0188)(931) = 17.5$ MeV' },
          ],
          answer: '17.5 MeV, mostly as kinetic energy. Don’t round the masses early, because the difference is tiny.',
        }),
      blocks: [
        sort('Fission, fusion or both?', ['Fission', 'Fusion', 'Both'],
          ['Two hydrogen nuclei join in the Sun.', 'Fusion', 'Small nuclei make a larger one.'],
          ['A uranium nucleus splits after a neutron hits it.', 'Fission', 'A large nucleus breaks apart.'],
          ['The number of nucleons stays the same.', 'Both', 'This holds for every nuclear reaction.'],
          ['Missing mass turns into kinetic energy.', 'Both', 'E = mc² is behind both.'],
          ['A nucleus with 250 nucleons becomes two of about 125.', 'Fission', 'The product nuclei are smaller.'],
          ['Three helium-4 nuclei become one carbon-12 nucleus.', 'Fusion', '3 × 4 = 12.']),
      ],
      precheck: ask('In a nuclear reaction, the products have slightly less mass than the nuclei at the start. What happened to the missing mass?',
        ['It became energy, such as the kinetic energy of the products', 'E = mc².'],
        ['Some protons and neutrons were destroyed', 'The nucleon number doesn’t change.'],
        ['It was lost, because mass and energy aren’t conserved in nuclei', 'Mass and energy together are conserved.'],
        ['It escaped as heat before the reaction', 'The energy appears in the reaction itself.']),
      checkpoints: [
        ask('²³⁵₉₂U absorbs a neutron and splits into ¹⁴⁰₅₄Xe, two neutrons and one more nucleus. What is that nucleus?',
          ['⁹⁴₃₈Sr', '236 − 140 − 2 = 94, and 92 − 54 = 38.'],
          ['⁹⁵₃₈Sr', 'Count both neutrons that come out: 236 − 140 − 2.'],
          ['⁹³₃₈Sr', 'Count the neutron that goes in: 235 + 1 = 236.'],
          ['⁹⁴₃₆Kr', 'The charges must add up to 92, and 54 + 36 is only 90.']),
        ask('A reaction has a missing mass of 0.0050 u. About how much energy does it release?',
          ['4.7 MeV', '(0.0050)(931) = 4.7.'],
          ['0.0050 MeV', 'Multiply the mass in u by 931.'],
          ['47 MeV', 'Check the decimal point: 0.0050 × 931.'],
          ['1.9 × 10⁵ MeV', 'Multiply by 931 instead of dividing 931 by the mass.']),
      ],
      revisit: 'The strong force holds nucleons together. Fusion joins small nuclei, and fission splits large ones. Nucleon number, charge, momentum and energy (with mass counted as energy) are conserved. The missing mass becomes energy: E = mc², with 931 MeV for each u.',
    },
    {
      id: '15.7b',
      ced: '15.7.B',
      title: 'Half-Life and the Decay Constant',
      minutes: 9,
      summary: 'Nobody can say when one nucleus will decay. For many nuclei, the number left falls exponentially.',
      body: String.raw`### Random, but predictable
**Radioactive decay** happens by itself. A nucleus turns into a different one, or drops to a lower energy level. You can't know **when** a certain nucleus will decay. You only know the **probability**. With many nuclei, that is enough to predict how many are left.

### Two ways to say how fast
- The **half-life** $t_{1/2}$ is the time until half of the nuclei have decayed.
- The **decay constant** $\lambda$ is large when the decay is fast.

$$\lambda = \frac{\ln 2}{t_{1/2}}$$

Half-lives range from fractions of a second to billions of years.

### The number left

$$N = N_0e^{-\lambda t}$$

For a whole number of half-lives, just halve: after 3 half-lives, $\tfrac{1}{2} \times \tfrac{1}{2} \times \tfrac{1}{2} = \tfrac{1}{8}$ is left. To find a **time** or an **age**, use the logarithm:

$$\ln\frac{N}{N_0} = -\lambda t$$

Don't mix up this $\lambda$ with a wavelength. Its unit is one over time.

### A straight line from data
Plot $\ln N$ against $t$. You get a straight line with slope $-\lambda$.

### Try it
Press "New sample" and play it again, a few times. Different nuclei decay first every time. What stays the same?`
        + '\n\n' + steps({
          title: 'Iodine-131 has a half-life of 8.0 days. What fraction of a sample is left after 20 days?',
          steps: [
            { title: 'Decay constant', body: '$\\lambda = \\frac{0.693}{8.0} = 0.0866$ per day' },
            { title: 'Fraction left', body: '$\\frac{N}{N_0} = e^{-(0.0866)(20)} = e^{-1.73} = 0.18$' },
            { title: 'Check', body: '20 days is 2.5 half-lives, so the answer must be between $\\frac{1}{4}$ and $\\frac{1}{8}$.' },
          ],
          answer: '18%.',
        })
        + '\n\n' + steps({
          title: 'Old wood has 30% of the carbon-14 of living wood. The half-life is 5,730 years. How old is it?',
          steps: [
            { title: 'Decay constant', body: '$\\lambda = \\frac{0.693}{5730} = 1.21 \\times 10^{-4}$ per year' },
            { title: 'Solve for the time', body: '$t = -\\frac{\\ln 0.30}{\\lambda} = \\frac{1.20}{1.21 \\times 10^{-4}}$' },
          ],
          answer: 'About 10,000 years. That fits: 30% is a little more than one and a half half-lives.',
        })
        + '\n\n' + steps({
          title: 'Lab: a graph of ln N against t is a straight line with slope −0.046 s⁻¹. Find the half-life.',
          steps: [
            { title: 'Read the slope', body: 'The slope is $-\\lambda$, so $\\lambda = 0.046$ per second.' },
            { title: 'Half-life', body: '$t_{1/2} = \\frac{0.693}{0.046} = 15$ s' },
          ],
          answer: '15 s. A straight line here is also evidence that the decay is exponential.',
        }),
      blocks: [sim('decay-lab')],
      precheck: ask('A sample has 800 radioactive nuclei. About how many are left after 2 half-lives?',
        ['200', '800 → 400 → 200.'],
        ['400', 'That is after one half-life.'],
        ['0', 'Each half-life takes half of what is left, not half of the start.'],
        ['600', 'That is how many have decayed.']),
      checkpoints: [
        ask('You watch one nucleus that has a half-life of 10 minutes. It hasn’t decayed after 30 minutes. What is the chance that it decays in the next 10 minutes?',
          ['1/2', 'A nucleus doesn’t age. The chance is the same in every half-life.'],
          ['7/8', 'That was the chance, at the start, of a decay within the first 30 minutes.'],
          ['1, because it is overdue', 'The nucleus has no memory of the time gone by.'],
          ['1/16', 'That was the chance, at the start, of surviving 40 minutes.']),
        ask('Sample X has a larger decay constant than sample Y. What follows?',
          ['X has a shorter half-life', 't½ = ln 2/λ.'],
          ['X has a longer half-life', 'A large λ means a fast decay.'],
          ['X has more nuclei', 'λ says how fast they decay, not how many there are.'],
          ['X gives off light with a longer wavelength', 'This λ is a decay constant, not a wavelength.']),
      ],
      revisit: 'When one nucleus will decay is random, but a large sample follows $N = N_0e^{-\\lambda t}$. The decay constant is $\\lambda = \\ln 2/t_{1/2}$. For ages, use $\\ln(N/N_0) = -\\lambda t$. A graph of ln N against t is a straight line with slope −λ.',
    },
    {
      id: '15.8',
      ced: '15.8.A',
      title: 'Alpha, Beta and Gamma Decay',
      minutes: 8,
      summary: 'Alpha throws out a helium nucleus, beta changes a neutron into a proton or the reverse, and gamma only takes away energy.',
      body: String.raw`### The particles
- **Alpha** $\alpha$: a helium-4 nucleus, with 2 protons and 2 neutrons. Its charge is $+2e$.
- **Electron** $e^-$, also written $\beta^-$.
- **Positron** $e^+$, also written $\beta^+$: the mass of an electron, but a **positive** charge.
- **Neutrino** $\nu$ and **antineutrino** $\bar{\nu}$: no charge and almost no mass. They hardly interact with matter.

### Four decays
| Decay | What happens | $A$ | $Z$ |
|---|---|---|---|
| Alpha | $\alpha$ leaves | −4 | −2 |
| Beta minus | n → p, with $e^-$ and $\bar{\nu}$ | same | +1 |
| Beta plus | p → n, with $e^+$ and $\nu$ | same | −1 |
| Gamma | a photon leaves | same | same |

Gamma decay comes **after** an alpha or beta decay that left the nucleus in an excited state.

### Three things to balance
In every decay these are conserved:
- **Nucleon number** (the top numbers)
- **Charge** (the bottom numbers)
- **Lepton number:** count $+1$ for an electron or a neutrino, and $-1$ for a positron or an antineutrino.

That is why an electron always comes out with an **antineutrino**, and a positron with a **neutrino**.

The isotope decides which kind of decay happens. You **don't** have to memorize which does what.

### Try it
Try all four decays on carbon-14 and read the three balances. Which one is real?`
        + '\n\n' + steps({
          title: 'Uranium-238 goes through one alpha decay and then two beta-minus decays. What is left?',
          steps: [
            { title: 'After the alpha decay', body: '$^{238}_{92}\\text{U} \\to {}^{234}_{90}\\text{Th} + \\alpha$' },
            { title: 'After the first beta-minus decay', body: '$^{234}_{90}\\text{Th} \\to {}^{234}_{91}\\text{Pa} + e^- + \\bar{\\nu}$' },
            { title: 'After the second', body: '$^{234}_{91}\\text{Pa} \\to {}^{234}_{92}\\text{U} + e^- + \\bar{\\nu}$' },
          ],
          answer: 'Uranium-234. It is uranium again, because Z went down by 2 and up by 2.',
        })
        + '\n\n' + steps({
          title: 'A nucleus at rest gives off an alpha particle. Which one gets more kinetic energy, the alpha or the nucleus?',
          steps: [
            { title: 'Momentum', body: 'It was zero before, so the two have equal and opposite momenta: $p_\\alpha = p_N$' },
            { title: 'Kinetic energy', body: '$K = \\frac{p^2}{2m}$. With the same $p$, the smaller mass has the larger $K$.' },
          ],
          answer: 'The alpha particle. The heavy nucleus recoils slowly.',
        }),
      blocks: [
        sim('nuclide-lab'),
        sort('Which decay is it?', ['Alpha', 'Beta minus', 'Beta plus', 'Gamma'],
          ['The nucleus loses 2 protons and 2 neutrons.', 'Alpha', 'They leave together as a helium nucleus.'],
          ['The number of protons goes up by 1.', 'Beta minus', 'A neutron became a proton.'],
          ['A positron and a neutrino come out.', 'Beta plus', 'A proton became a neutron.'],
          ['Neither A nor Z changes.', 'Gamma', 'Only energy leaves, as a photon.'],
          ['²²Na becomes ²²Ne. Z goes from 11 to 10.', 'Beta plus', 'A stays the same, and Z drops by 1.'],
          ['²²⁶Ra becomes ²²²Rn.', 'Alpha', 'A drops by 4.'],
          ['An antineutrino comes out.', 'Beta minus', 'It balances the lepton number of the electron.']),
        { type: 'flashcards', cards: [
          { front: 'Energy of a photon', back: 'E = hf = hc/λ, with hc = 1240 eV·nm' },
          { front: 'De Broglie wavelength', back: 'λ = h/p' },
          { front: 'Allowed orbits in the Bohr model', back: '2πr = nλ: a whole number of electron wavelengths fits' },
          { front: 'Wien’s law and the Stefan-Boltzmann law', back: 'λmax = b/T and P = AσT⁴, with T in kelvins' },
          { front: 'Photoelectric effect', back: 'Kmax = hf − φ. The slope of Kmax against f is h.' },
          { front: 'Compton shift', back: 'Δλ = (h/mₑc)(1 − cos θ). It is largest at 180°.' },
          { front: 'Decay constant and number left', back: 'λ = ln 2/t½ and N = N₀e^(−λt)' },
          { front: 'Beta minus decay', back: 'n → p + e⁻ + antineutrino. A stays the same, and Z goes up by 1.' },
          { front: 'Beta plus decay', back: 'p → n + e⁺ + neutrino. A stays the same, and Z goes down by 1.' },
        ] },
      ],
      precheck: ask('What is an alpha particle?',
        ['Two protons and two neutrons', 'It is the nucleus of helium-4.'],
        ['A fast electron', 'That is what beta-minus decay gives off.'],
        ['A high-energy photon', 'That is gamma radiation.'],
        ['A single proton', 'An alpha particle has four nucleons.']),
      checkpoints: [
        ask('²¹⁴₈₂Pb undergoes beta-minus decay. What is the new nucleus?',
          ['²¹⁴₈₃Bi', 'A stays 214, and Z goes up by 1.'],
          ['²¹⁴₈₁Tl', 'Z goes down in beta-plus decay.'],
          ['²¹⁰₈₀Hg', 'That would be alpha decay.'],
          ['²¹⁵₈₃Bi', 'The nucleon number doesn’t change.']),
        ask('A student writes ¹⁸₉F → ¹⁸₈O + e⁺. What is missing?',
          ['A neutrino', 'The positron has lepton number −1, so a neutrino with +1 has to come out too.'],
          ['An antineutrino', 'Then the lepton number would be −2.'],
          ['An electron', 'The charge already balances: 9 = 8 + 1.'],
          ['A neutron', 'The nucleon number already balances: 18 = 18.']),
      ],
      revisit: 'Alpha: A drops by 4 and Z by 2. Beta minus: Z goes up by 1, with an electron and an antineutrino. Beta plus: Z goes down by 1, with a positron and a neutrino. Gamma: only a photon. Balance nucleon number, charge and lepton number in every equation.',
    },
  ],
};

export default pack;
