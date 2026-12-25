/**
 * AP Physics C: Electricity and Magnetism Unit 11: Electric Circuits — study pack.
 *
 * Written against the AP Physics C: E&M CED (topics 11.1–11.8). Topics 11.1,
 * 11.5 and 11.8 are split. Follows the boundary statements: conventional
 * current in every diagram, ideal batteries, wires and meters unless stated,
 * and no batteries of different emf connected in parallel.
 * Where Physics 2 Unit 11 covers the same idea, this pack adds the calculus:
 * I = dq/dt, I = ∫J·dA, R = ∫ρ dℓ/A and the RC differential equation.
 * Simulations: current-density-lab, wire-lab, circuit-lab, voltage-loop-lab,
 * rc-lab, rc-branch-lab.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const graph = (spec) => '```apex-graph\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-physics-c-electricity-and-magnetism/unit-11',
  subject: 'AP Physics C: Electricity and Magnetism',
  unit: 'Unit 11: Electric Circuits',
  examWeight: '15–25% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Circuits 1',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/circuits/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The first capacitor simulation is adapted from its Capacitor Charging MicroSim.',
    },
  ],
  intro:
    'Two conservation laws run every circuit. Charge is conserved, so currents add at a junction. Energy is conserved, so voltages add to zero around a loop. ' +
    'What is new in Physics C is the calculus: currents that change, wires that aren’t uniform, and a differential equation for a charging capacitor.',
  sections: [
    {
      id: '11.1a',
      ced: '11.1.A.1, 11.1.A.4',
      title: 'Current and Drift Velocity',
      minutes: 7,
      summary:
        'Current is the rate dq/dt at which charge passes through a cross section. In a wire it comes from a slow average drift of many charge carriers.',
      body: String.raw`### Current is a derivative

$$I = \frac{dq}{dt} \quad\Rightarrow\quad \Delta q = \int I\,dt$$

One **ampere** is one coulomb per second. On a graph of $q$ against $t$, current is the **slope**. On a graph of $I$ against $t$, charge is the **area**.

**Example.** A current grows as $I(t) = 0.60\,t^2$, in amperes with $t$ in seconds. The charge that passes from 0 to 3.0 s is

$$\Delta q = \int_0^3 0.60t^2\,dt = 0.20(3)^3 = 5.4\ \text{C}$$

### What moves in the wire
Electrons in a metal move in random directions at high speeds. With no potential difference, their velocities average to **zero**, so there is **no current**, although no electron is at rest.

A potential difference (sometimes called an **emf**, $\mathcal{E}$, for a source) adds a small average velocity, the **drift velocity** $v_d$:

$$I = nqv_dA$$

- $n$ is the number of charge carriers in each cubic meter.
- $q$ is the charge of each one.
- $A$ is the cross-sectional area.

${steps({
  title: 'A copper wire of area 1.0 mm² carries 2.0 A. Copper has 8.5 × 10²⁸ free electrons per m³. Find the drift speed.',
  steps: [
    { title: 'Convert the area', body: '$A = 1.0\\times10^{-6}$ m²' },
    { title: 'Solve for the drift speed', body: '$v_d = \\frac{I}{nqA} = \\frac{2.0}{(8.5\\times10^{28})(1.6\\times10^{-19})(1.0\\times10^{-6})}$' },
    { title: 'Answer', body: '$v_d = 1.5\\times10^{-4}$ m/s, or 0.15 mm each second' },
  ],
  answer: '1.5 × 10⁻⁴ m/s',
})}

An electron needs almost **two hours** to drift one meter. A lamp still lights at once, because the electric field is set up in the whole circuit almost immediately, and electrons **everywhere** start to drift.

### Direction
**Conventional current** points the way **positive** charge would move. In ordinary circuits the carriers are electrons, and they drift the **other** way.

Current has a direction along the wire, but it is a **scalar**. Currents at a junction add as numbers. They have no components.`,
      blocks: [
        sort('Double one quantity and keep the current the same. What happens to the drift speed?', ['Halves', 'Falls to a quarter', 'Doesn’t change'],
          ['The area of the wire', 'Halves', 'v = I/(nqA), so v goes as 1/A.'],
          ['The diameter of the wire', 'Falls to a quarter', 'Twice the diameter is four times the area.'],
          ['The number of carriers per m³', 'Halves', 'More carriers can move more slowly and give the same current.'],
          ['The length of the wire', 'Doesn’t change', 'Length isn’t in I = nqvA.']),
      ],
      precheck: ask('There is no current in a copper wire on a table. Its free electrons are:',
        ['Moving fast in random directions, with zero average velocity', 'Current depends on the average velocity.'],
        ['At rest', 'They have thermal motion at any ordinary temperature.'],
        ['Drifting slowly toward one end', 'That would be a current.'],
        ['All bound to atoms', 'Metals always have free electrons.']),
      checkpoints: [
        ask('The charge that has passed through a wire is q(t) = 2t³ + 5t, in coulombs with t in seconds. What is the current at t = 2 s?',
          ['29 A', 'I = dq/dt = 6t² + 5 = 24 + 5.'],
          ['26 A', 'This is q(2), the charge in coulombs.'],
          ['24 A', 'The derivative of 5t is 5. It doesn’t vanish.'],
          ['13 A', 'This is the average current, q(2)/2.']),
        ask('A wire narrows from a diameter d to d/2 along its length. Compared with the wide part, the narrow part has:',
          ['The same current and four times the drift speed', 'Charge can’t pile up, so I is the same, and A is a quarter.'],
          ['The same current and twice the drift speed', 'Area goes as the diameter squared.'],
          ['A quarter of the current and the same drift speed', 'Then charge would collect where the wire narrows.'],
          ['Four times the current and the same drift speed', 'Current is the same at every point of one path.']),
      ],
      revisit:
        'I = dq/dt: slope of q–t, and charge is the area under I–t. I = nqvA with v tiny. Conventional current is the way positive charge would go. Current is a scalar, and it is the same all along one path.',
    },
    {
      id: '11.1b',
      ced: '11.1.A.2, 11.1.A.3',
      title: 'Current Density',
      minutes: 9,
      summary:
        'Current density J is current per unit area, a vector. It is tied to the field in the wire by E = ρJ. If J varies across the wire, integrate it over the area to get the current.',
      body: String.raw`### Current per area
If the current is spread evenly, $J = I/A$, in A/m². In terms of the carriers:

$$\vec J = nq\vec v_d$$

Current is a scalar. **Current density is a vector**, and it points the way the conventional current flows.

### The field in the wire
A conductor that carries a current is **not** in electrostatic equilibrium, so there is a field inside it:

$$\vec E = \rho\vec J$$

$\rho$ is the **resistivity** of the material. This is Ohm's law at a single point.

**Compare.** A copper wire and a nichrome wire of the same diameter are joined end to end. Both carry the same $I$ and the same $J$. Nichrome's $\rho$ is about 65 times as large, so the field in it is about 65 times as **strong**.

### When J isn't uniform

$$I = \int \vec J\cdot d\vec A$$

For a round wire where $J$ depends on $r$, cut the end of the wire into thin **rings**. A ring of radius $r$ and width $dr$ has area

$$dA = 2\pi r\,dr$$

${steps({
  title: 'A wire of radius R has J(r) = J₀(1 − r/R). Find the total current.',
  steps: [
    { title: 'Choose the ring', body: '$dI = J\\,dA = J_0\\left(1 - \\frac{r}{R}\\right)2\\pi r\\,dr$' },
    { title: 'Set up the integral from the center to the edge', body: '$I = 2\\pi J_0\\int_0^R \\left(r - \\frac{r^2}{R}\\right)dr$' },
    { title: 'Integrate', body: '$I = 2\\pi J_0\\left(\\frac{R^2}{2} - \\frac{R^2}{3}\\right)$' },
    { title: 'Simplify and check', body: '$I = \\frac{1}{3}\\pi R^2J_0$. This is a third of what a uniform $J_0$ would give, so it is reasonable.' },
  ],
  answer: 'I = πR²J₀/3',
})}

To find the current inside a **smaller** radius, stop the integral there. You will need this in Unit 12 for Ampère's law.

### In the simulation
1. Choose **Center-heavy**. Where is $J$ largest? Now move $r$ and find the ring that carries the most. It is **not** at the center.
2. Choose **Edge-heavy** and set $r$ to 1.6 mm. About half of the current is still outside.
3. Compare the last two rows. They match only when $J$ is uniform.`,
      blocks: [sim('current-density-lab')],
      precheck: ask('Which statement about J and I is true?',
        ['J is a vector and I is a scalar', 'J has a direction at each point. I is the total through a surface.'],
        ['Both are vectors', 'Current has no components.'],
        ['Both are scalars', 'Current density points the way positive charge would flow.'],
        ['J is measured in amperes', 'Its unit is A/m².']),
      checkpoints: [
        ask('A wire of radius R has J(r) = br, where b is a constant. What is the total current?',
          ['2πbR³/3', 'I = ∫ br · 2πr dr = 2πb ∫ r² dr.'],
          ['πbR³', 'This multiplies J at the edge by the whole area.'],
          ['bR²/2', 'This integrates J dr and leaves out 2πr.'],
          ['2πbR²', 'This has the wrong power of R. The integral of r² is r³/3.']),
        ask('A copper wire (ρ = 1.7 × 10⁻⁸ Ω·m) has a uniform current density of 2.0 × 10⁶ A/m². What is the electric field in it?',
          ['0.034 V/m', 'E = ρJ = (1.7 × 10⁻⁸)(2.0 × 10⁶).'],
          ['Zero, because it is a conductor', 'That holds only in electrostatic equilibrium. This wire carries a current.'],
          ['8.5 × 10⁻¹⁵ V/m', 'This divides ρ by J.'],
          ['1.2 × 10¹⁴ V/m', 'This divides J by ρ.']),
      ],
      revisit:
        'J = I/A if uniform, and J = nqv. E = ρJ, so there is a field inside a wire with current. Otherwise I = ∫J dA with rings of area 2πr dr. J is a vector, I is a scalar.',
    },
    {
      id: '11.2',
      ced: '11.2.A',
      title: 'Simple Circuits',
      minutes: 5,
      summary:
        'Charge flows only in a closed loop. An open circuit has a gap, and a short circuit gives charge a path with no change in potential. A schematic shows how parts are connected, not where they are.',
      body: String.raw`### Three kinds of circuit
| Circuit | What it means |
|---|---|
| **Closed** | There is a complete path, so charge can flow |
| **Open** | There is a gap, so charge can't flow |
| **Short** | There is a path with **no change in potential**, usually a plain wire |

One element can be part of **several** loops. In a circuit with two parallel branches there are three loops: each branch with the battery, and the two branches together.

### Symbols
| Element | Symbol |
|---|---|
| **Battery** | A long and a short line. The **long** one is positive |
| **Resistor** | A zigzag |
| **Capacitor** | Two equal parallel lines |
| **Inductor** | A row of loops (Unit 13) |
| **Bulb** | A circle with a cross or a loop in it |
| **Switch** | A line that opens like a gate |
| **Ammeter, voltmeter** | A circle with A or V |

A **diagonal arrow** across a symbol means that you can change its value.

### Reading a schematic
Only the **connections** count. You can stretch, bend or slide wires, and the circuit stays the same.

A useful habit is to **color the wires**. Give one color to every wire you can reach without crossing an element. Each color is one potential. Two elements that touch the **same two colors** are in **parallel**. An element with the **same color at both ends** is **shorted**, and it carries no current.

Diagrams on the exam use **conventional current** unless they say otherwise.`,
      blocks: [
        sort('A bulb is connected to a battery. Does it light?', ['Lights', 'Doesn’t light'],
          ['One wire goes from the + terminal through the bulb to the − terminal', 'Lights', 'There is one closed loop.'],
          ['Both ends of the bulb touch the + terminal', 'Doesn’t light', 'There is no potential difference across the bulb.'],
          ['A switch in the loop is open', 'Doesn’t light', 'An open switch is a gap.'],
          ['A plain wire joins the two ends of the bulb', 'Doesn’t light', 'The bulb is shorted, so the current takes the wire.'],
          ['The switch is on the other side of the battery, and it is closed', 'Lights', 'Its place in the loop doesn’t matter.']),
      ],
      precheck: ask('What does a short circuit do?',
        ['It gives charge a path with no change in potential', 'An ideal wire has the same potential at both ends.'],
        ['It leaves a gap in the loop', 'That is an open circuit.'],
        ['It is any circuit with short wires', 'Length isn’t the point.'],
        ['It has only one resistor', 'A normal circuit can have one resistor.']),
      checkpoints: [
        ask('A 3 Ω and a 6 Ω resistor are in series with an ideal 9 V battery. An ideal wire is then connected across the 6 Ω resistor. The current in the battery becomes:',
          ['3 A', 'The 6 Ω resistor is shorted, so only 3 Ω is left.'],
          ['1 A', 'That was the current before the wire was added.'],
          ['1.5 A', 'This leaves out the 3 Ω resistor, not the 6 Ω one.'],
          ['4.5 A', 'The resistors aren’t in parallel with each other.']),
        ask('Two resistors in a drawing are far apart, but ideal wires connect their left ends together and their right ends together. They are:',
          ['In parallel', 'They share both of their potentials.'],
          ['In series', 'Series elements share one connection, and nothing else joins there.'],
          ['Shorted', 'A shorted resistor has the same potential at both ends.'],
          ['Not connected to each other', 'Distance on the page doesn’t matter.']),
      ],
      revisit:
        'Closed, open, short. A schematic shows connections only. Color each group of connected wires: same two colors means parallel, one color at both ends means shorted. The long battery line is positive.',
    },
    {
      id: '11.3',
      ced: '11.3.A, 11.3.B',
      title: 'Resistance, Resistivity and Ohm’s Law',
      minutes: 9,
      summary:
        'For a uniform wire, R = ρℓ/A. If the resistivity changes along the wire, slice it and integrate. An ohmic element has a constant resistance, so its I–V graph is a straight line with slope 1/R.',
      body: String.raw`### A uniform wire

$$R = \frac{\rho\ell}{A}$$

**Resistivity** $\rho$ belongs to the **material**. **Resistance** $R$ belongs to the **object**. Heating a conductor usually raises its resistivity.

This follows from $E = \rho J$. For a uniform wire $E = \Delta V/\ell$ and $J = I/A$, so

$$\frac{\Delta V}{\ell} = \rho\,\frac{I}{A} \quad\Rightarrow\quad \Delta V = I\,\frac{\rho\ell}{A}$$

### When resistivity varies along the length
Cut the wire into thin slices of thickness $d\ell$. The slices are in **series**, so their resistances add:

$$R = \int \frac{\rho(\ell)\,d\ell}{A}$$

${steps({
  title: 'A rod of length L and area A has ρ(x) = ρ₀(1 + x/L). Find its resistance from end to end.',
  steps: [
    { title: 'Resistance of one slice', body: '$dR = \\frac{\\rho_0}{A}\\left(1 + \\frac{x}{L}\\right)dx$' },
    { title: 'Add the slices', body: '$R = \\frac{\\rho_0}{A}\\int_0^L \\left(1 + \\frac{x}{L}\\right)dx = \\frac{\\rho_0}{A}\\left(L + \\frac{L}{2}\\right)$' },
    { title: 'Simplify', body: '$R = \\frac{3\\rho_0L}{2A}$' },
    { title: 'Check', body: 'The resistivity goes from $\\rho_0$ to $2\\rho_0$, so the average is $1.5\\rho_0$. It fits.' },
  ],
  answer: 'R = 3ρ₀L/(2A)',
})}

The current is the same in every slice, and so is $J$. The field $E = \rho J$ is **stronger** where $\rho$ is larger.

### Ohm's law

$$I = \frac{\Delta V}{R}$$

An **ohmic** element has the same resistance at every current. Its graph of $I$ against $\Delta V$ is a **straight line through the origin** with slope $1/R$.

A bulb's filament heats up, its resistivity rises, and the graph **bends over**. It is not ohmic.

${graph({
  title: 'Current against voltage: ohmic and not ohmic',
  x: [0, 12],
  y: [0, 4],
  xLabel: 'ΔV (V)',
  yLabel: 'I (A)',
  curves: [{ expr: 'x/R', label: 'Resistor' }, { expr: '0.7*sqrt(x)', label: 'Bulb' }],
  params: { R: { min: 3, max: 12, value: 6, step: 1, label: 'Resistance (Ω)' } },
})}

### Lab: find a resistivity
1. Measure $R$ for at least five lengths of the same wire, using a voltmeter and an ammeter.
2. Measure the diameter in several places and find $A$.
3. Plot $R$ against $\ell$. The slope is $\rho/A$, so $\rho = (\text{slope})\cdot A$.

Keep the current **small**. A large one heats the wire and changes the resistivity you want to measure.`,
      blocks: [sim('wire-lab')],
      precheck: ask('Two wires have the same length and diameter, but wire B has more resistance. What must be different?',
        ['The resistivity', 'With the same ℓ and A, only ρ is left.'],
        ['The current', 'Resistance of an ohmic wire doesn’t depend on the current.'],
        ['The cross-sectional area', 'The diameters are the same.'],
        ['The voltage across them', 'The voltage doesn’t set the resistance.']),
      checkpoints: [
        ask('A rod of length L and area A has resistivity ρ = bx, measured from its left end. What is its resistance?',
          ['bL²/(2A)', 'R = ∫ bx dx/A from 0 to L.'],
          ['bL²/A', 'This uses the resistivity at the right end for the whole rod.'],
          ['bL/A', 'This is ρ at the end divided by A, without a length.'],
          ['bL/(2A)', 'The integral of x is x²/2.']),
        ask('A wire is stretched to three times its length, and its volume stays the same. Its resistance becomes:',
          ['9 times as large', 'Length is × 3 and area is ÷ 3.'],
          ['3 times as large', 'This ignores the smaller area.'],
          ['27 times as large', 'The area falls to 1/3, not 1/9.'],
          ['The same', 'A longer, thinner wire resists more.']),
      ],
      revisit:
        'R = ρℓ/A. Slices along the length are in series: R = ∫ρ dℓ/A. Ohmic: straight I–V line, slope 1/R. Hot filaments aren’t ohmic. In the lab, plot R against ℓ and use a small current.',
    },
    {
      id: '11.4',
      ced: '11.4.A',
      title: 'Electric Power',
      minutes: 7,
      summary:
        'Power is P = IΔV for any element, and I²R or (ΔV)²/R for a resistor. If the current changes, integrate the power to find the energy. A bulb is brighter when it has more power.',
      body: String.raw`### Three forms

$$P = I\,\Delta V = I^2R = \frac{(\Delta V)^2}{R}$$

- $P = I\Delta V$ works for **every** element: batteries, motors, capacitors and resistors.
- The other two are for **resistors** only, because they use Ohm's law.

Choose the form with the quantity that is the **same** for the things you compare.

| Connection | Same for both | Use | More power in |
|---|---|---|---|
| **Series** | $I$ | $I^2R$ | The **larger** $R$ |
| **Parallel** | $\Delta V$ | $(\Delta V)^2/R$ | The **smaller** $R$ |

A bulb's **brightness** goes up with its power.

### Energy when the current changes

$$U = \int P\,dt$$

${steps({
  title: 'A 6.0 Ω resistor carries $I(t) = 2.0e^{-t/3}$, in SI units. Find the total energy it dissipates.',
  steps: [
    { title: 'Write the power', body: '$P = I^2R = (4.0\\,e^{-2t/3})(6.0) = 24\\,e^{-2t/3}$ W. Squaring doubles the exponent.' },
    { title: 'Integrate over all time', body: '$U = \\int_0^\\infty 24\\,e^{-2t/3}\\,dt = 24\\cdot\\frac{3}{2}$' },
    { title: 'Answer', body: '$U = 36$ J' },
  ],
  answer: '36 J',
})}

### Electrical to mechanical energy
A motor turns electrical power into mechanical power and wastes the rest as thermal energy.

**Example.** A 12 V battery sends 5.0 A through a motor that is 80% efficient. The motor lifts a 30 kg load at constant speed.

$$(0.80)(12)(5.0) = mgv$$

So $v = 48/300 = 0.16$ m/s, using $g = 10$ m/s².

### Labels on bulbs
"60 W, 120 V" means that the bulb uses 60 W **when it has 120 V across it**. Its resistance is $120^2/60 = 240$ Ω. With a different voltage, the power is different.`,
      blocks: [
        sort('Which bulb is brighter? Bulb A is 100 Ω and bulb B is 300 Ω.', ['Bulb A', 'Bulb B', 'Same'],
          ['They are in parallel', 'Bulb A', 'Same voltage, so the smaller R has more power.'],
          ['They are in series', 'Bulb B', 'Same current, so the larger R has more power.'],
          ['Each one is alone on its own 12 V battery', 'Bulb A', 'The voltages are the same, as in parallel.'],
          ['Each one carries exactly 0.1 A', 'Bulb B', 'I²R is larger for the larger R.'],
          ['Each one uses 5 W', 'Same', 'Brightness follows power.']),
      ],
      precheck: ask('Which formula gives the power of a motor that isn’t a simple resistor?',
        ['P = IΔV', 'It holds for any circuit element.'],
        ['P = I²R', 'This gives only the thermal power in its wires.'],
        ['P = (ΔV)²/R', 'This assumes that Ohm’s law holds.'],
        ['P = I/ΔV', 'You multiply the two.']),
      checkpoints: [
        ask('The voltage across a resistor is doubled, and its resistance stays the same. Its power becomes:',
          ['4 times as large', 'P = (ΔV)²/R. The current doubles too.'],
          ['2 times as large', 'This forgets that the current also doubles.'],
          ['Half as large', 'More voltage gives more power.'],
          ['8 times as large', 'The voltage is squared, not cubed.']),
        ask('A 2.0 Ω resistor carries a current I(t) = 3t, in amperes with t in seconds. How much energy does it dissipate from t = 0 to t = 2 s?',
          ['48 J', 'U = ∫ (9t²)(2) dt = 6t³ = 6(8).'],
          ['144 J', 'This uses the final power, 72 W, for the whole 2 s.'],
          ['36 J', 'This uses the average current, 3 A. The average of I² isn’t the square of the average.'],
          ['12 J', 'This integrates I and multiplies by R, without squaring.']),
      ],
      revisit:
        'P = IΔV always. I²R in series, (ΔV)²/R in parallel. Changing current: U = ∫I²R dt, never the average current squared. Brightness follows power. A bulb’s label holds only at its own voltage.',
    },
    {
      id: '11.5a',
      ced: '11.5.A',
      title: 'Series and Parallel Resistors',
      minutes: 9,
      summary:
        'Series elements carry the same current, and their resistances add. Parallel elements have the same potential difference, and the inverses add. Collapse a network step by step, then work back out.',
      body: String.raw`### The two rules

$$R_{\text{eq},s} = \sum_i R_i \quad \frac{1}{R_{\text{eq},p}} = \sum_i \frac{1}{R_i}$$

| | Series | Parallel |
|---|---|---|
| **Same for each** | Current | Potential difference |
| **Adds up** | Potential difference | Current |
| **Equivalent** | More than the largest | Less than the smallest |

Adding a resistor **in parallel** opens another path, so the equivalent resistance goes **down**.

For **two** in parallel, use $R_1R_2/(R_1 + R_2)$. For $N$ equal ones, use $R/N$.

### A network

**Example.** A 15 V ideal battery is connected to a 3 Ω resistor. After it, the current splits. One branch has 6 Ω. The other has 2 Ω and 1 Ω in series.

${steps({
  title: 'Find the current in each resistor.',
  steps: [
    { title: 'Collapse the branch in series', body: '$2 + 1 = 3$ Ω' },
    { title: 'Collapse the parallel pair', body: '$\\frac{(6)(3)}{6 + 3} = 2$ Ω' },
    { title: 'Total', body: '$R_{\\text{eq}} = 3 + 2 = 5$ Ω and $I = \\frac{15}{5} = 3.0$ A' },
    { title: 'Work back: voltage across the pair', body: '$15 - (3.0)(3) = 6.0$ V' },
    { title: 'Branch currents', body: '$\\frac{6.0}{6} = 1.0$ A and $\\frac{6.0}{3} = 2.0$ A. They add to 3.0 A.' },
  ],
  answer: '3.0 A in the 3 Ω, 1.0 A in the 6 Ω, and 2.0 A in the 2 Ω and the 1 Ω',
})}

### What changes when one part changes?
The exam loves this. Work from the **outside in**:
1. Did the total resistance go up or down?
2. So what happened to the battery's current?
3. So what happened to the voltage of the part in **series**?
4. The parallel part gets what is **left**.

**Example.** Bulb A is in series with a parallel pair, B and C. All are identical. C burns out.
- Resistance goes from $1.5R$ to $2R$, so the current falls. **A is dimmer**.
- A now has less voltage, so B gets more. **B is brighter**.

Try it below: choose **Mixed** and unscrew a bulb.`,
      blocks: [
        sim('circuit-lab', { preset: 'mixed' }),
        sort('Three identical resistors R. Which equivalent resistance fits?', ['R/3', '2R/3', '3R/2', '3R'],
          ['All three in series', '3R', 'R + R + R.'],
          ['All three in parallel', 'R/3', 'N equal ones in parallel give R/N.'],
          ['One in series with a parallel pair', '3R/2', 'R + R/2.'],
          ['One in parallel with a series pair', '2R/3', 'R(2R)/(3R).']),
      ],
      precheck: ask('A third resistor is added in parallel with two others. The equivalent resistance:',
        ['Decreases', 'There is one more path for charge.'],
        ['Increases', 'That happens in series.'],
        ['Stays the same', 'The new path carries extra current.'],
        ['Triples', 'Parallel resistances don’t add directly.']),
      checkpoints: [
        ask('Bulb A is in series with a parallel pair, B and C, on an ideal battery. All are identical. A wire is connected across bulb B. What happens?',
          ['B and C go out, and A gets brighter', 'The wire shorts both B and C, so A has the whole battery voltage.'],
          ['Only B goes out, and C gets brighter', 'C is in parallel with the wire too, so it has no voltage.'],
          ['All of them go out', 'A still has a closed path through the wire.'],
          ['B goes out, and A gets dimmer', 'The total resistance falls, so A’s current rises.']),
        ask('A 4 Ω resistor is in series with a parallel pair of 3 Ω and 6 Ω. The current in the 3 Ω resistor is 2 A. What is the battery’s voltage?',
          ['18 V', 'The pair has 6 V, so the 6 Ω carries 1 A. The total is 3 A: 3(4) + 6 = 18 V.'],
          ['6 V', 'This is the voltage across the pair only.'],
          ['14 V', 'This uses 2 A in the 4 Ω. It carries the total, 3 A.'],
          ['26 V', 'This adds all three resistances and uses 2 A.']),
      ],
      revisit:
        'Series: same current, R adds. Parallel: same voltage, inverses add, and the result is less than the smallest. Collapse inward, then work back. For changes: total R, battery current, series part, then the rest.',
    },
    {
      id: '11.5b',
      ced: '11.5.B, 11.5.C',
      title: 'Real Batteries and Meters',
      minutes: 8,
      summary:
        'A real battery has internal resistance r, so its terminal voltage falls to ℰ − Ir. An ideal ammeter has no resistance and goes in series. An ideal voltmeter has infinite resistance and goes in parallel.',
      body: String.raw`### Internal resistance
Treat a real battery as an **ideal** one with emf $\mathcal{E}$ in series with a small resistor $r$. Then

$$\Delta V_{\text{terminal}} = \mathcal{E} - Ir$$

With **no current**, the terminal voltage equals the emf. The more current you draw, the lower it gets. That is why a car's lights dim when it starts.

**In the lab:** plot terminal voltage against current. The **intercept** is $\mathcal{E}$, and the **slope** is $-r$.

${steps({
  title: 'A battery reads 11.4 V when it supplies 2.0 A, and 10.8 V when it supplies 4.0 A. Find its emf and internal resistance.',
  steps: [
    { title: 'Use the slope', body: '$-r = \\frac{10.8 - 11.4}{4.0 - 2.0} = -0.30$, so $r = 0.30$ Ω' },
    { title: 'Go back to zero current', body: '$\\mathcal{E} = 11.4 + (2.0)(0.30) = 12.0$ V' },
  ],
  answer: 'ℰ = 12.0 V and r = 0.30 Ω',
})}

### Which load gets the most power?
With a load $R$, the current is $\mathcal{E}/(R + r)$, so the power in the load is

$$P = \frac{\mathcal{E}^2R}{(R + r)^2}$$

If $R$ is tiny, the battery wastes the power inside itself. If $R$ is huge, there is almost no current. Set $dP/dR = 0$, and the best load is $R = r$.

${graph({
  title: 'Power in the load against its resistance',
  x: [0, 10],
  y: [0, 20],
  xLabel: 'load R (Ω)',
  yLabel: 'P (W)',
  curves: [{ expr: 'E^2*x/(x+r)^2', label: 'Power in the load' }],
  params: { E: { min: 2, max: 8, value: 6, step: 1, label: 'Emf (V)' }, r: { min: 1, max: 5, value: 2, step: 0.5, label: 'Internal resistance (Ω)' } },
})}

Move $r$, and the peak moves with it.

### Meters
| Meter | Connect it | Ideal resistance |
|---|---|---|
| **Ammeter** | In **series** | Zero |
| **Voltmeter** | In **parallel** | Infinite |

A **real** meter changes the circuit. A real ammeter adds a little resistance and lowers the current. A real voltmeter opens another path, so it lowers the voltage that it is trying to measure.

**Example.** Two 10 kΩ resistors are in series on a 12 V battery, so each has 6.0 V. A voltmeter with a resistance of 10 kΩ across one of them makes a 5 kΩ pair. It reads $12\cdot\frac{5}{15} = 4.0$ V.`,
      blocks: [
        sim('circuit-lab', { preset: 'battery' }),
        sort('Ideal or real? Say what happens.', ['Reads too low', 'Reads correctly'],
          ['An ideal voltmeter across a resistor', 'Reads correctly', 'No charge flows through it.'],
          ['A voltmeter whose resistance equals the resistor’s', 'Reads too low', 'It halves the resistance between the two points.'],
          ['An ammeter with resistance, in series with a small resistor', 'Reads too low', 'It raises the total resistance, so there is less current.'],
          ['An ideal ammeter in series', 'Reads correctly', 'It adds no resistance.']),
      ],
      precheck: ask('When is a real battery’s terminal voltage equal to its emf?',
        ['When there is no current in it', 'Then Ir is zero.'],
        ['When it is connected to a small resistance', 'That draws a large current, so the terminal voltage is low.'],
        ['When it is short-circuited', 'Then the terminal voltage is zero.'],
        ['Always', 'That is true only for an ideal battery.']),
      checkpoints: [
        ask('A battery with emf 9.0 V and internal resistance 1.0 Ω is connected to a 3.5 Ω resistor. Its terminal voltage is:',
          ['7.0 V', 'I = 9.0/4.5 = 2.0 A, and 9.0 − (2.0)(1.0) = 7.0 V.'],
          ['9.0 V', 'That is the emf.'],
          ['2.0 V', 'This is the voltage lost inside the battery.'],
          ['6.4 V', 'This finds the current without the internal resistance.']),
        ask('An ammeter is connected in parallel with a resistor by mistake. The most likely result is:',
          ['A very large current in the ammeter', 'Its resistance is almost zero, so it acts as a short circuit.'],
          ['A correct reading of the resistor’s current', 'It has to be in series for that.'],
          ['No current anywhere', 'The ammeter gives charge an easy path.'],
          ['A reading of the resistor’s voltage', 'That is what a voltmeter shows.']),
      ],
      revisit:
        'Terminal voltage = ℰ − Ir. On a graph against I, intercept ℰ and slope −r. The load gets the most power when R = r. Ammeter: series, zero resistance. Voltmeter: parallel, infinite resistance. Real ones disturb the circuit.',
    },
    {
      id: '11.6',
      ced: '11.6.A',
      title: 'Kirchhoff’s Loop Rule',
      minutes: 8,
      summary:
        'The potential differences around any closed loop add to zero, because energy is conserved. A graph of potential against position ends where it began.',
      body: String.raw`### The rule

$$\sum \Delta V = 0 \quad \text{around any closed loop}$$

A charge that goes once around a loop comes back to the same potential. For each element, $\Delta U = q\,\Delta V$, so the energy it gains equals the energy it loses. The rule is **conservation of energy**.

### Signs
Choose a direction to walk and a direction for the current. A guess is fine.

| You walk | $\Delta V$ |
|---|---|
| Battery, − to + | $+\mathcal{E}$ |
| Battery, + to − | $-\mathcal{E}$ |
| Resistor, **with** the current | $-IR$ |
| Resistor, **against** the current | $+IR$ |
| Capacitor, + plate to − plate | $-q/C$ |

If the current comes out **negative**, it goes the other way. Its size is right.

### Two batteries in one loop

**Example.** A loop has a 15 V battery, a 2 Ω resistor, a 5 V battery that opposes the first one, and a 3 Ω resistor.

${steps({
  title: 'Find the current. Then find the potential after each element, starting from 0 V at the − side of the 15 V battery.',
  steps: [
    { title: 'Loop rule', body: '$15 - 2I - 5 - 3I = 0$, so $I = 2.0$ A' },
    { title: 'After the 15 V battery', body: '$0 + 15 = 15$ V' },
    { title: 'After the 2 Ω resistor', body: '$15 - (2.0)(2) = 11$ V' },
    { title: 'After the 5 V battery', body: '$11 - 5 = 6$ V' },
    { title: 'After the 3 Ω resistor', body: '$6 - (2.0)(3) = 0$ V. We are back where we started.' },
  ],
  answer: '2.0 A, with potentials of 15, 11, 6 and 0 V',
})}

The 5 V battery is being **charged**: current enters its + side, so it takes in energy at a rate of $(2.0)(5) = 10$ W. A real battery that is being charged has a terminal voltage of $\mathcal{E} + Ir$, which is **more** than its emf.

### Potential between two points
To find $V_a - V_b$, start at $b$, walk to $a$ along **any** path, and add the changes. Every path gives the same answer.`,
      blocks: [sim('voltage-loop-lab', { preset: 'one' }), sim('voltage-loop-lab', { preset: 'two' })],
      precheck: ask('The loop rule is a result of:',
        ['Conservation of energy', 'A charge has the same potential energy when it returns to its starting point.'],
        ['Conservation of charge', 'That gives the junction rule.'],
        ['Ohm’s law', 'The rule holds for capacitors and batteries too.'],
        ['Newton’s second law', 'Forces aren’t needed here.']),
      checkpoints: [
        ask('A 5.0 V battery with an internal resistance of 1.0 Ω is being charged by a current of 2.0 A. Its terminal voltage is:',
          ['7.0 V', 'Current enters the + side, so the terminal voltage is ℰ + Ir.'],
          ['3.0 V', 'That is the value when the battery supplies 2.0 A.'],
          ['5.0 V', 'That ignores the internal resistance.'],
          ['10 V', 'This multiplies the emf by the current.']),
        ask('A loop has an ideal 20 V battery, a 6 Ω resistor and a 4 Ω resistor. You start at the battery’s − terminal at 0 V, go through the battery, and then go through the 6 Ω resistor. The potential there is:',
          ['8 V', 'I = 2 A, so 20 − 12 = 8 V.'],
          ['12 V', 'This is the drop across the 6 Ω resistor.'],
          ['20 V', 'The potential falls in the resistor.'],
          ['0 V', 'You reach 0 V only after the 4 Ω resistor.']),
      ],
      revisit:
        'Changes in potential around a loop add to zero: energy. Up through a battery from − to +, down IR with the current, down q/C from the + plate. A negative current goes the other way. A charging battery reads ℰ + Ir.',
    },
    {
      id: '11.7',
      ced: '11.7.A',
      title: 'Kirchhoff’s Junction Rule',
      minutes: 8,
      summary:
        'The current into a junction equals the current out, because charge is conserved. With the loop rule, it gives enough equations for any circuit.',
      body: String.raw`### The rule

$$\sum I_{\text{in}} = \sum I_{\text{out}}$$

A **junction** is a point where three or more wires meet. Charge can't collect there, so the charge that enters each second also leaves each second.

### A plan for any circuit
1. Draw and label a current in **every branch**. Elements in one branch share one current.
2. Write the junction rule. With **two** junctions, one equation is enough. The second one repeats it.
3. Write loop equations until you have as many equations as unknowns.
4. Solve, and check with a loop you haven't used.

### Working from measurements

**Example.** A battery is in series with a 2 Ω resistor and an ammeter that reads 3.0 A. The current then splits between a 6 Ω resistor and an unknown resistor $R$. A second ammeter shows 1.0 A in the 6 Ω resistor.

${steps({
  title: 'Find R and the emf of the battery.',
  steps: [
    { title: 'Junction rule', body: '$3.0 = 1.0 + I_R$, so $I_R = 2.0$ A' },
    { title: 'Loop with only the 6 Ω and R', body: '$(1.0)(6) = (2.0)R$, so $R = 3.0$ Ω' },
    { title: 'Loop with the battery, the 2 Ω and the 6 Ω', body: '$\\mathcal{E} - (3.0)(2) - (1.0)(6) = 0$, so $\\mathcal{E} = 12$ V' },
    { title: 'Check with the outer loop', body: '$12 - (3.0)(2) - (2.0)(3.0) = 0$' },
  ],
  answer: 'R = 3.0 Ω and ℰ = 12 V',
})}

### Using symbols
Free-response questions often want an answer in terms of $\mathcal{E}$ and $R$. Suppose a resistor $R$ is in series with a parallel pair, $R$ and $2R$. Let $I_1$ be the total, $I_2$ the current in $R$ and $I_3$ the current in $2R$.

- Small loop: $I_2R = I_3(2R)$, so $I_2 = 2I_3$.
- Junction: $I_1 = 3I_3$.
- Battery loop: $\mathcal{E} = 3I_3R + 2I_3R = 5I_3R$.

So $I_3 = \mathcal{E}/(5R)$, $I_2 = 2\mathcal{E}/(5R)$ and $I_1 = 3\mathcal{E}/(5R)$.

### Name the right law
"The currents add because **charge** is conserved." "The voltages add because **energy** is conserved."`,
      blocks: [
        sort('Which rule gives this equation?', ['Junction rule', 'Loop rule'],
          ['I₁ = I₂ + I₃', 'Junction rule', 'Only currents appear.'],
          ['ℰ − I₁R₁ − I₂R₂ = 0', 'Loop rule', 'Every term is a voltage.'],
          ['I₂R₂ = I₃R₃ for two parallel resistors', 'Loop rule', 'Walk around the loop that holds just those two.'],
          ['Two capacitors in series hold equal charges', 'Junction rule', 'It is conservation of charge again.'],
          ['ℰ = IR + q/C', 'Loop rule', 'It is the loop equation of an RC circuit.']),
      ],
      precheck: ask('Currents of 4 A and 3 A enter a junction, and 5 A leaves by a third wire. In the fourth wire there is:',
        ['2 A leaving', '4 + 3 = 5 + 2.'],
        ['2 A entering', 'Then 9 A would enter and only 5 A leave.'],
        ['12 A leaving', 'You can’t add the current that leaves to those that enter.'],
        ['No current', '7 A enters and only 5 A leaves by the third wire.']),
      checkpoints: [
        ask('A resistor R is in series with a parallel pair, R and 2R, on an ideal battery of emf ℰ. The current in the 2R resistor is:',
          ['ℰ/(5R)', 'R_eq = 5R/3, so the total is 3ℰ/(5R), and 2R gets a third of it.'],
          ['2ℰ/(5R)', 'That is the current in the parallel R. The smaller resistance gets more.'],
          ['3ℰ/(5R)', 'That is the total current.'],
          ['ℰ/(2R)', 'The pair doesn’t have the whole emf across it.']),
        ask('A circuit has two junctions and three branches. How many independent equations do you need to find the three currents?',
          ['One junction equation and two loop equations', 'Three unknowns need three equations, and the second junction repeats the first.'],
          ['Two junction equations and one loop equation', 'The two junction equations are the same.'],
          ['Three junction equations', 'There are only two junctions, and they give one equation.'],
          ['One loop equation', 'One equation can’t give three unknowns.']),
      ],
      revisit:
        'Current in = current out: charge. One current for each branch, one junction equation for two junctions, then loops. The small loop of a parallel pair gives the ratio of its currents. Check with an unused loop.',
    },
    {
      id: '11.8a',
      ced: '11.8.A',
      title: 'Capacitors in Series and Parallel',
      minutes: 8,
      summary:
        'Parallel capacitances add. In series, the inverses add, and each capacitor holds the same charge. When capacitors are reconnected, charge is conserved, but some energy is lost.',
      body: String.raw`### The rules are reversed

$$C_{\text{eq},p} = \sum_i C_i \quad \frac{1}{C_{\text{eq},s}} = \sum_i \frac{1}{C_i}$$

| | Series | Parallel |
|---|---|---|
| **Charge** | **Same** on each | Adds up |
| **Voltage** | Adds up | **Same** across each |
| **Equivalent** | Less than the smallest | The sum |

**Why is the charge the same in series?** The two inner plates and the wire between them are cut off from everything else. They began neutral, so if one gets $-Q$, the other must get $+Q$.

### A network

**Example.** A 3 μF capacitor is in series with a parallel pair, 2 μF and 4 μF. The battery is 12 V.

${steps({
  title: 'Find the charge on each capacitor.',
  steps: [
    { title: 'Collapse the pair', body: '$2 + 4 = 6$ μF' },
    { title: 'Collapse the series', body: '$\\frac{(3)(6)}{3 + 6} = 2$ μF' },
    { title: 'Total charge', body: '$Q = (2)(12) = 24$ μC. This is the charge on the 3 μF.' },
    { title: 'Voltages', body: 'The 3 μF has $\\frac{24}{3} = 8$ V, so the pair has $4$ V.' },
    { title: 'Split the charge', body: '$(2)(4) = 8$ μC and $(4)(4) = 16$ μC. They add to 24 μC.' },
  ],
  answer: '24 μC on the 3 μF, 8 μC on the 2 μF and 16 μC on the 4 μF',
})}

### Reconnecting a charged capacitor
A 4 μF capacitor is charged to 12 V, taken off the battery, and connected to an empty 8 μF capacitor. Now **no battery** fixes the voltage. **Charge** is what stays the same.

- **Before:** $Q = (4)(12) = 48$ μC and $U = \frac{1}{2}(4)(12)^2 = 288$ μJ.
- **After:** both reach one voltage, $V = 48/(4 + 8) = 4$ V, and $U = \frac{1}{2}(12)(4)^2 = 96$ μJ.

Charge moved until the voltages were equal. The missing 192 μJ became thermal energy in the wires.`,
      blocks: [
        sort('Which quantity stays the same?', ['Charge', 'Voltage'],
          ['Two different capacitors in series on a battery', 'Charge', 'The inner plates are isolated.'],
          ['Two different capacitors in parallel on a battery', 'Voltage', 'They share both connections.'],
          ['A charged capacitor, off the battery, with a new dielectric pushed in', 'Charge', 'The charge has nowhere to go.'],
          ['A capacitor on a battery while its plates are pulled apart', 'Voltage', 'The battery keeps it fixed.'],
          ['The total for a charged capacitor joined to an empty one', 'Charge', 'No battery is there to add any.']),
      ],
      precheck: ask('A 3 μF and a 6 μF capacitor are in series. Their equivalent capacitance is:',
        ['2 μF', '(3)(6)/(3 + 6) = 2, less than the smallest.'],
        ['9 μF', 'That is the parallel result.'],
        ['4.5 μF', 'This is the average.'],
        ['18 μF', 'This is only the top of the fraction.']),
      checkpoints: [
        ask('A 2 μF and a 6 μF capacitor are in series on a 12 V battery. What is the voltage across the 2 μF capacitor?',
          ['9 V', 'C = 1.5 μF, so Q = 18 μC, and 18/2 = 9 V.'],
          ['3 V', 'That is the voltage across the 6 μF. The smaller capacitor gets more.'],
          ['12 V', 'The two share the 12 V.'],
          ['6 V', 'They would share equally only if they were equal.']),
        ask('A capacitor C charged to a voltage V is disconnected and joined to an identical empty capacitor. The total stored energy becomes:',
          ['Half of what it was', 'The charge is shared, so each has V/2: 2 · ½C(V/2)² = ¼CV².'],
          ['The same as before', 'Charge is conserved here, but the stored energy isn’t.'],
          ['A quarter of what it was', 'That is the energy in only one of them.'],
          ['Twice what it was', 'No energy was added.']),
      ],
      revisit:
        'Parallel: C adds, same V. Series: inverses add, same Q, and the smaller C gets more voltage. Without a battery, total charge is fixed: V = Q/(C₁ + C₂), and stored energy falls.',
    },
    {
      id: '11.8b',
      ced: '11.8.B.1–11.8.B.2',
      title: 'The RC Differential Equation',
      minutes: 11,
      summary:
        'The loop rule for a resistor and a capacitor is a differential equation, ℰ = R dq/dt + q/C. Separate the variables to get exponentials with time constant τ = RC.',
      body: String.raw`### Charging
A battery, a resistor and an empty capacitor are in series. The loop rule says $\mathcal{E} - IR - q/C = 0$. Since $I = dq/dt$:

$$\mathcal{E} = R\,\frac{dq}{dt} + \frac{q}{C}$$

You must be able to **write** this equation and **solve** it.

${steps({
  title: 'Solve for q(t), with q = 0 at t = 0.',
  steps: [
    { title: 'Isolate the derivative', body: '$\\frac{dq}{dt} = \\frac{C\\mathcal{E} - q}{RC}$' },
    { title: 'Separate the variables', body: '$\\int_0^{q}\\frac{dq\'}{C\\mathcal{E} - q\'} = \\int_0^t\\frac{dt\'}{RC}$' },
    { title: 'Integrate. Watch the minus sign', body: '$-\\ln\\left(\\frac{C\\mathcal{E} - q}{C\\mathcal{E}}\\right) = \\frac{t}{RC}$' },
    { title: 'Solve for q', body: '$q(t) = C\\mathcal{E}\\left(1 - e^{-t/RC}\\right)$' },
    { title: 'Differentiate to get the current', body: '$I(t) = \\frac{\\mathcal{E}}{R}\\,e^{-t/RC}$' },
  ],
  answer: 'q = Cℰ(1 − e^(−t/RC)) and I = (ℰ/R)e^(−t/RC)',
})}

### Discharging
Now there is no battery, and the capacitor starts with $Q_0$. The equation is $0 = R\,\frac{dq}{dt} + \frac{q}{C}$, so

$$q(t) = Q_0\,e^{-t/RC}$$

The size of the current is $\frac{Q_0}{RC}e^{-t/RC}$. It also falls.

### The time constant

$$\tau = R_{\text{eq}}C_{\text{eq}}$$

After **one** $\tau$, a charging capacitor has about **63%** of its final charge ($1 - e^{-1}$). A discharging one has about **37%** left ($e^{-1}$).

**Example.** With $R = 2.0$ MΩ and $C = 3.0$ μF, $\tau = 6.0$ s. To reach 90%, set $e^{-t/\tau} = 0.10$. Then $t = \tau\ln 10 = 13.8$ s.

### Where does the energy go?
The battery moves a charge $C\mathcal{E}$ through $\mathcal{E}$, so it supplies $C\mathcal{E}^2$. The capacitor ends with $\frac{1}{2}C\mathcal{E}^2$. The **other half** is dissipated in the resistor, **whatever its resistance is**. You can check it with $\int_0^\infty I^2R\,dt$.

### Lab: make it a straight line
For a discharging capacitor, $\ln V = \ln V_0 - \frac{t}{RC}$. Plot $\ln V$ against $t$. The slope is $-1/(RC)$.

A slope of $-0.040$ s⁻¹ means $\tau = 25$ s. If $C = 50$ μF, then $R = 0.50$ MΩ. This is how you can measure a voltmeter's own resistance.`,
      blocks: [
        sim('rc-lab', { preset: 'charge' }),
        sort('A capacitor charges through a resistor. You double R. What happens?', ['Doubles', 'Halves', 'Doesn’t change'],
          ['The time constant', 'Doubles', 'τ = RC.'],
          ['The starting current', 'Halves', 'It is ℰ/R.'],
          ['The final charge', 'Doesn’t change', 'It is Cℰ.'],
          ['The total energy dissipated in the resistor', 'Doesn’t change', 'It is ½Cℰ² for any R.'],
          ['The time to reach half of the final charge', 'Doubles', 'It is RC ln 2.']),
      ],
      precheck: ask('One time constant after a full capacitor starts to discharge, how much of its charge is left?',
        ['About 37%', 'e⁻¹ = 0.37.'],
        ['About 63%', 'That is how much has left.'],
        ['50%', 'That happens at t = RC ln 2, which is earlier.'],
        ['None', 'The charge only approaches zero.']),
      checkpoints: [
        ask('Which differential equation describes a capacitor that discharges through a resistor?',
          ['R dq/dt + q/C = 0', 'The loop rule with no battery. It makes dq/dt negative.'],
          ['ℰ = R dq/dt + q/C', 'This has a battery, so it is for charging.'],
          ['R dq/dt − q/C = 0', 'This makes the charge grow without limit.'],
          ['dq/dt = −RC q', 'The rate is q divided by RC.']),
        ask('A capacitor with τ = 4.0 s starts to charge. When is its voltage half of the battery’s?',
          ['2.8 s', 't = τ ln 2 = (4.0)(0.69).'],
          ['4.0 s', 'At one τ it has reached 63%.'],
          ['2.0 s', 'The charge doesn’t grow at a constant rate.'],
          ['5.5 s', 'This is τ ln 4, when it reaches 75%.']),
      ],
      revisit:
        'Loop rule: ℰ = R dq/dt + q/C. Charging: the charge rises toward Cℰ while the current falls from ℰ/R. Discharging: both fall. One τ = RC: 63% charged, or 37% left. Half of the battery’s energy goes to the resistor. Plot ln V against t.',
    },
    {
      id: '11.8c',
      ced: '11.8.B.3',
      title: 'RC Circuits with Branches',
      minutes: 10,
      summary:
        'At first an empty capacitor acts like a wire, and after a long time a full one acts like an open switch. The time constant uses the resistance that the capacitor sees, which can differ for charging and discharging.',
      body: String.raw`### The two easy moments
| When | Replace the capacitor with |
|---|---|
| Just **after** the switch closes, and it is **empty** | A **wire** |
| **Long after** | An **open switch** |

Between them, everything follows an exponential with **one** time constant.

A capacitor's **voltage can't jump**, because its charge can't change in no time. The **current can** jump.

### A capacitor beside a resistor

**Example.** A 12 V ideal battery, a switch and $R_1 = 2.0$ kΩ are in series. After them, $R_2 = 4.0$ kΩ and an empty 100 μF capacitor are in parallel.

${steps({
  title: 'Describe what happens when the switch closes, and later when it opens again.',
  steps: [
    { title: 'Just after it closes', body: 'The capacitor is a wire, so $R_2$ is shorted. $I_1 = \\frac{12}{2.0} = 6.0$ mA, and $I_2 = 0$.' },
    { title: 'Long after', body: 'The capacitor’s branch is open. $I_1 = I_2 = \\frac{12}{6.0} = 2.0$ mA, and the capacitor has $(2.0)(4.0) = 8.0$ V.' },
    { title: 'Time constant for charging', body: '$R_{\\text{eq}} = \\frac{(2.0)(4.0)}{2.0 + 4.0} = 1.33$ kΩ, so $\\tau = 0.13$ s' },
    { title: 'Just after it opens', body: 'The capacitor still has 8.0 V, so $I_2 = \\frac{8.0}{4.0} = 2.0$ mA. The battery’s current is zero.' },
    { title: 'Time constant for discharging', body: 'Only $R_2$ is left in the loop: $\\tau = (4.0)(100) = 400$ ms' },
  ],
  answer: 'It charges to 8.0 V with τ = 0.13 s and discharges with τ = 0.40 s.',
})}

Look at the final voltage. It is the voltage of $R_2$, and **not** the battery's.

### Which resistance does the capacitor see?
Take out the capacitor and look into the circuit from its two ends. Replace an ideal battery with a **wire**. The equivalent resistance between those ends is $R_{\text{eq}}$. Here $R_1$ and $R_2$ turn out to be in **parallel**.

### Setting up the equation
If a question asks for the differential equation, use both rules. Let $V$ be the capacitor's voltage.

- Junction: $I_1 = I_2 + I_C$
- Each current: $I_1 = \frac{\mathcal{E} - V}{R_1}$, $I_2 = \frac{V}{R_2}$ and $I_C = C\,\frac{dV}{dt}$

$$\frac{\mathcal{E} - V}{R_1} = \frac{V}{R_2} + C\,\frac{dV}{dt}$$

**Check the ends.** With $V = 0$, all of the current goes to the capacitor. With $dV/dt = 0$, you get the final 8.0 V.

### In the simulation
1. Close the switch. When does $R_2$ get half of its final current?
2. Open it. Which current **doesn't** jump?
3. Make $R_1$ smaller. Charging gets faster. Does discharging change?`,
      blocks: [
        sim('rc-branch-lab'),
        sort('Battery, switch and R₁ in series, then R₂ beside an empty capacitor. When is it true?', ['Just after closing', 'Long after closing', 'Just after opening again'],
          ['R₂ has no current', 'Just after closing', 'The empty capacitor shorts it.'],
          ['The capacitor’s branch has no current, and R₁ and R₂ have equal currents', 'Long after closing', 'The capacitor is full.'],
          ['R₂ has current, but R₁ doesn’t', 'Just after opening again', 'The capacitor drives it.'],
          ['The battery’s current is largest', 'Just after closing', 'Only R₁ limits it.'],
          ['The capacitor stores the most energy and isn’t losing any', 'Long after closing', 'Its voltage has stopped changing.']),
      ],
      precheck: ask('Which quantity can’t change in an instant when a switch moves?',
        ['The voltage across a capacitor', 'It is q/C, and charge needs time to move.'],
        ['The current through a capacitor', 'It can jump from zero to its largest value.'],
        ['The current through a resistor', 'It follows the voltage and can jump.'],
        ['The current in the battery', 'It drops to zero as soon as the switch opens.']),
      checkpoints: [
        ask('An ideal battery ℰ, a switch and R₁ are in series, and after them R₂ and a capacitor C are in parallel. After a long time, the charge on the capacitor is:',
          ['CℰR₂/(R₁ + R₂)', 'The capacitor has the same voltage as R₂.'],
          ['Cℰ', 'R₁ still has a voltage, because current flows through R₂.'],
          ['CℰR₁/(R₁ + R₂)', 'That uses the voltage across R₁.'],
          ['Zero', 'It is full, not empty.']),
        ask('In the same circuit, the switch is opened again after a long time. The time constant is now:',
          ['R₂C', 'The capacitor discharges only through R₂.'],
          ['R₁C', 'The branch with R₁ is open.'],
          ['(R₁ + R₂)C', 'R₁ isn’t part of a closed loop any more.'],
          ['CR₁R₂/(R₁ + R₂)', 'That is the time constant for charging.']),
      ],
      revisit:
        'Empty capacitor: wire. Full: open switch. Its voltage can’t jump, but currents can. τ uses the resistance between the capacitor’s ends, with the battery replaced by a wire. Opening a switch can change τ.',
    },
  ],
};

export default pack;
