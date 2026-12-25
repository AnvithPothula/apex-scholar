/**
 * AP Physics 2 Unit 11: Electric Circuits — study pack.
 *
 * Written against the AP Physics 2: Algebra-Based CED (effective Fall 2024,
 * topics 11.1–11.8) and its boundary statements: nonideal meters are
 * qualitative only, batteries of different voltages in parallel are not
 * assessed, and RC circuits need only their starting and final states and
 * their shapes over time (no exponential equations).
 * Simulations: wire-lab, circuit-lab, voltage-loop-lab, rc-lab. The last one
 * adapts a MicroSim from Dan McCreary's Circuits 1.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const graph = (spec) => '```apex-graph\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, props = {}) => ({ type: 'sim', sim: id, props });

const pack = {
  slug: 'ap-physics-2/unit-11',
  subject: 'AP Physics 2: Algebra-Based',
  unit: 'Unit 11: Electric Circuits',
  examWeight: '15–18% of the exam',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Circuits 1',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/circuits/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The capacitor simulation is adapted from its Capacitor Charging MicroSim.',
    },
  ],
  intro:
    'A circuit is a loop that charge can go around. Two conservation laws explain all of it. Charge is conserved, so current is never used up. Energy is conserved, so the voltage gained in a battery is lost around the rest of the loop. ' +
    'Get comfortable predicting what happens when one part changes, because the exam asks for that more than for long calculations.',
  sections: [
    {
      id: '11.1',
      ced: '11.1.A',
      title: 'Electric Current',
      minutes: 5,
      summary:
        'Current is the rate at which charge passes a point in a wire. It needs a potential difference. Its direction is the way positive charge would move, although in a metal wire the electrons move the other way.',
      body: String.raw`### Current is a rate

$$I = \frac{\Delta Q}{\Delta t}$$

The unit is the **ampere** (A). One ampere is one coulomb per second.

Imagine a gate across the wire. Current is the charge that passes the gate each second.

### What makes charge move
Charge moves around a circuit because of a **potential difference**. The potential difference a battery supplies is often called its **emf**, $\mathcal{E}$. It is measured in volts. Despite the old name "electromotive force," it is not a force.

If the current in a wire is zero, the charges still move. They go in random directions, so their **net** motion is zero.

### Direction
- **Conventional current** points the way **positive** charge would move. Outside a battery that is from the + terminal to the − terminal.
- In a metal, the charges that really move are **electrons**, and they go the **other** way.
- Current has a direction, but it is **not a vector**. It follows the wire, whichever way the wire bends.

${steps({
  title: 'A wire carries 0.50 A for 2.0 minutes. How many electrons pass a point in the wire?',
  steps: [
    { title: 'Find the charge', body: '$\\Delta Q = I\\,\\Delta t = (0.50)(120) = 60$ C. The time has to be in seconds.' },
    { title: 'Divide by the charge of one electron', body: '$N = \\frac{60}{1.6\\times10^{-19}}$' },
    { title: 'Answer', body: '$N = 3.8\\times10^{20}$ electrons' },
  ],
  answer: '3.8 × 10²⁰ electrons',
})}

### Two common mistakes
- **Current is not used up.** The same current that enters a bulb leaves it. The bulb takes **energy** from the charges, not the charges themselves.
- **A battery does not store charge** to hand out. It raises the potential of charges that are already in the circuit.`,
      precheck: ask('One bulb is connected to a battery. How does the current just before the bulb compare with the current just after it?',
        ['They are the same', 'Charge is conserved, so what goes in must come out.'],
        ['It is larger before the bulb', 'The bulb takes energy from the charges. It doesn’t use up charge.'],
        ['It is larger after the bulb', 'The bulb can’t add charge.'],
        ['There is current only before the bulb', 'Then charge would pile up in the bulb.']),
      checkpoints: [
        ask('A charge of 12 C passes through a lamp in 4.0 s. The current is:',
          ['3.0 A', '12 C divided by 4.0 s.'],
          ['48 A', 'That multiplies charge by time.'],
          ['0.33 A', 'That is time divided by charge.'],
          ['16 A', 'That adds the two numbers.']),
        ask('In a copper wire, conventional current points to the right. The electrons drift:',
          ['To the left', 'Electrons are negative, so they move opposite to conventional current.'],
          ['To the right', 'Positive charge would move that way, but electrons are negative.'],
          ['Up and down only', 'There is a net current along the wire.'],
          ['Nowhere, because they are fixed in the metal', 'The outer electrons are free to move. The ions are what stay in place.']),
      ],
      revisit:
        'Current is charge per second. Conventional current is the way positive charge would move, and electrons go the other way. It has a direction but is not a vector. Bulbs use energy, not current.',
    },
    {
      id: '11.2',
      ced: '11.2.A',
      title: 'Simple Circuits',
      minutes: 5,
      summary:
        'Charge flows only around a closed loop. A gap makes an open circuit. A path with no resistance makes a short circuit. Schematics show how parts are connected, not where they sit.',
      body: String.raw`### Loops
A circuit is made of one or more **loops**. A single part can belong to more than one loop.

| Circuit | What it means | Result |
|---|---|---|
| **Closed** | A complete path | Charge can flow |
| **Open** | A gap somewhere | No flow along that path |
| **Short** | A path with no change in potential | Charge avoids the parts beside it |

### Short circuits
If a plain wire connects the two ends of a bulb, both ends are at the **same potential**. With no potential difference, the bulb has no current and goes out. All the charge takes the wire.

A wire straight across a **battery** is dangerous. Almost nothing limits the current, so everything gets very hot.

### Schematic symbols
| Part | Symbol |
|---|---|
| **Battery** | A long line (+) and a short line (−) |
| **Resistor** | A zigzag |
| **Bulb** | A circle with a cross or a loop inside |
| **Capacitor** | Two equal parallel lines |
| **Switch** | A line that lifts like a gate |
| **Ammeter, voltmeter** | A circle with A or V inside |

A diagonal **arrow** through a symbol means you can vary it, like a dimmer.

### Reading a schematic
Only the **connections** matter. You can bend, stretch or slide the wires as much as you like. To check whether two drawings are the same circuit, list which ends of the parts are joined by plain wire. If the lists match, the circuits match.

Unless a question says otherwise, diagrams use **conventional current**.`,
      blocks: [
        sort('Closed, open or short?', ['Closed', 'Open', 'Short'],
          ['A lamp is lit', 'Closed', 'Charge has a complete path.'],
          ['A bulb’s filament has burned through', 'Open', 'There is a gap where the filament was.'],
          ['A loose wire touches both ends of a battery', 'Short', 'The path has almost no resistance.'],
          ['A switch is lifted in a circuit with one loop', 'Open', 'The only path is broken.'],
          ['A paper clip joins the two sides of a bulb, and the bulb goes out', 'Short', 'Both ends of the bulb are at the same potential.']),
      ],
      precheck: ask('What has to be true for a bulb to stay lit?',
        ['It is part of a complete loop with a potential difference across it', 'Charge needs a full path and something that drives it.'],
        ['One of its ends touches the battery', 'With only one connection there is no loop.'],
        ['A switch is open somewhere in its loop', 'An open switch breaks the loop.'],
        ['A plain wire joins its two ends', 'That shorts the bulb, and it goes out.']),
      checkpoints: [
        ask('A plain wire is connected across one of two identical bulbs that are in series with an ideal battery. What happens?',
          ['That bulb goes out and the other gets brighter', 'The shorted bulb has no potential difference. The other one now has the whole battery voltage.'],
          ['Both bulbs go out', 'There is still a complete loop through the wire and the other bulb.'],
          ['Both bulbs get brighter', 'The shorted bulb has zero potential difference.'],
          ['Nothing changes', 'The wire removes one bulb’s resistance from the loop.']),
        ask('Two schematics have the same parts, but one is drawn with longer, bent wires. They are the same circuit if:',
          ['The same ends of the parts are connected to each other', 'Connections matter. The shape on the page doesn’t.'],
          ['The batteries are in the same place on the page', 'Position on the page means nothing.'],
          ['They use the same number of wires', 'Different connections can use the same number of wires.'],
          ['They have the same shape', 'The same circuit can be drawn in many shapes.']),
      ],
      revisit:
        'Closed: a full path. Open: a gap. Short: a path with no potential difference, so the parts beside it get no current. In a schematic, only the connections matter.',
    },
    {
      id: '11.3',
      ced: '11.3.A, 11.3.B',
      title: 'Resistance, Resistivity and Ohm’s Law',
      minutes: 9,
      summary:
        'A long, thin wire resists more than a short, thick one. Resistivity belongs to the material, and resistance belongs to the object. For an ohmic part, the current is proportional to the voltage.',
      body: String.raw`### Resistance of a wire
**Resistance** measures how much an object opposes the movement of charge. The unit is the **ohm** (Ω). For a uniform wire:

$$R = \frac{\rho \ell}{A}$$

| Change | Resistance |
|---|---|
| Double the **length** | × 2 |
| Double the **area** | ÷ 2 |
| Double the **diameter** | ÷ 4, because the area is × 4 |

- **Resistivity**, $\rho$, belongs to the **material**. Copper has a low one, and nichrome's is about 65 times as large.
- **Resistance**, $R$, belongs to the **object**. Two copper wires can have different resistances but the same resistivity.
- Heating a conductor usually **raises** its resistivity. The ions shake more and get in the electrons' way.

${steps({
  title: 'A wire of resistance R is stretched to twice its length without losing any metal. Find its new resistance.',
  steps: [
    { title: 'The volume stays the same', body: 'Volume is $A\\ell$. If the length doubles, the area must halve.' },
    { title: 'Use both changes', body: '$R\' = \\frac{\\rho(2\\ell)}{A/2} = 4\\cdot\\frac{\\rho\\ell}{A}$' },
    { title: 'Answer', body: 'The resistance is four times as large.' },
  ],
  answer: '4R',
})}

### Ohm's law

$$I = \frac{\Delta V}{R}$$

A part is **ohmic** if its resistance stays the same at every current. Then a graph of $I$ against $\Delta V$ is a **straight line through the origin**, and its slope is $1/R$. A **steeper** line means **less** resistance.

A bulb's filament gets very hot, so its resistance goes up. Its graph **bends over**, and it is **not** ohmic.

${graph({
  title: 'Current against voltage: a resistor and a bulb',
  x: [0, 12],
  y: [0, 4],
  xLabel: 'ΔV (V)',
  yLabel: 'I (A)',
  curves: [{ expr: 'x/R', label: 'Resistor (ohmic)' }, { expr: '0.7*sqrt(x)', label: 'Bulb (not ohmic)' }],
  params: { R: { min: 3, max: 12, value: 6, step: 1, label: 'Resistance (Ω)' } },
})}

At any point, the resistance is $\Delta V / I$ using that point's values. For the bulb, this ratio grows as the voltage grows.

### Lab: is it ohmic?
1. Connect the part to a **variable** power supply, with an ammeter in series and a voltmeter in parallel.
2. Record $I$ for at least five values of $\Delta V$.
3. Plot $I$ against $\Delta V$. A straight line through the origin means it is ohmic, and $R = 1/\text{slope}$.

To find a **resistivity**, measure $R$ for several lengths and plot $R$ against $\ell$. The slope is $\rho/A$.`,
      blocks: [sim('wire-lab')],
      precheck: ask('Two copper wires have the same length. Wire B is thicker. Compared with wire A, wire B has:',
        ['Less resistance and the same resistivity', 'A larger area lowers R. Resistivity depends only on the material.'],
        ['Less resistance and less resistivity', 'Both wires are copper, so the resistivity is the same.'],
        ['More resistance and the same resistivity', 'A thicker wire gives charge more room.'],
        ['The same resistance', 'Resistance depends on the area.']),
      checkpoints: [
        ask('Wire 2 is made of the same metal as wire 1. It has twice the length and twice the diameter. Its resistance, compared with wire 1, is:',
          ['1/2 as large', 'Twice the length doubles R. Twice the diameter gives 4 times the area. 2 ÷ 4 = 1/2.'],
          ['The same', 'That treats area as proportional to diameter. It goes as the diameter squared.'],
          ['2 times as large', 'That ignores the change in area.'],
          ['4 times as large', 'More area lowers the resistance.']),
        ask('On a graph of current (vertical) against potential difference (horizontal), resistor X has a steeper line than resistor Y. Then:',
          ['X has less resistance', 'The slope is 1/R, so steeper means smaller R.'],
          ['X has more resistance', 'That is true when potential difference is on the vertical axis.'],
          ['X is not ohmic', 'A straight line through the origin means it is ohmic.'],
          ['X and Y have the same resistance', 'Different slopes mean different resistances.']),
      ],
      revisit:
        'R = ρℓ/A. Resistivity is for the material, resistance for the object. Diameter counts twice. Ohmic: straight I–V line through the origin with slope 1/R. A hot filament’s resistance rises, so a bulb is not ohmic.',
    },
    {
      id: '11.4',
      ced: '11.4.A',
      title: 'Electric Power',
      minutes: 6,
      summary:
        'Power is current times potential difference. Two other forms come from Ohm’s law. A bulb’s brightness goes with its power, so the bulb with more power is brighter.',
      body: String.raw`### The rate of energy transfer

$$P = I\,\Delta V$$

Power is in **watts** (W), or joules per second. Put Ohm's law into it and you get two more forms:

$$P = I^2 R \qquad P = \frac{(\Delta V)^2}{R}$$

### Which form should you use?
Pick the one with a quantity that is **the same** for the parts you compare.

- Same **current** (series): use $P = I^2R$. **More** resistance means **more** power.
- Same **voltage** (parallel): use $P = (\Delta V)^2/R$. **More** resistance means **less** power.

These do not contradict each other. They describe different situations.

### Brightness
A bulb's brightness increases with its **power**. To rank bulbs, rank their powers. Don't rank by current or voltage alone.

**Example.** One bulb is labeled 120 W and another 40 W. Both labels are for 120 V. Assume that each bulb's resistance stays the same.

${steps({
  title: 'The two bulbs are connected in series to 120 V. Which one is brighter?',
  steps: [
    { title: 'Find each resistance from its label', body: '$R = \\frac{(\\Delta V)^2}{P}$ gives $\\frac{120^2}{120} = 120$ Ω and $\\frac{120^2}{40} = 360$ Ω.' },
    { title: 'Find the current in series', body: '$I = \\frac{120}{120 + 360} = 0.25$ A in both' },
    { title: 'Find the powers', body: 'The 120 W bulb: $(0.25)^2(120) = 7.5$ W. The 40 W bulb: $(0.25)^2(360) = 22.5$ W.' },
    { title: 'Compare', body: 'The 40 W bulb is brighter in series, because it has more resistance. In parallel, the 120 W bulb is brighter.' },
  ],
  answer: 'The bulb labeled 40 W',
})}

### Where the energy goes
A resistor turns electrical energy into **thermal** energy. Over a time $\Delta t$, the energy is $P\,\Delta t$.`,
      precheck: ask('What decides how bright a bulb is?',
        ['The power it uses', 'Brightness increases with P = IΔV.'],
        ['Only the current in it', 'The voltage across it matters too.'],
        ['Only the voltage across it', 'The current in it matters too.'],
        ['How close it is to the battery', 'Distance along ideal wires makes no difference.']),
      checkpoints: [
        ask('The potential difference across a resistor is doubled. Its resistance stays the same. Its power becomes:',
          ['4 times as large', 'P = (ΔV)²/R. The current doubles too.'],
          ['2 times as large', 'That forgets that the current also doubles.'],
          ['The same', 'More voltage gives more current and more power.'],
          ['1/2 as large', 'Power goes up with voltage.']),
        ask('A 2 Ω and an 8 Ω resistor are in parallel across a battery. The power of the 2 Ω resistor is:',
          ['4 times the power of the 8 Ω resistor', 'They have the same voltage, so P goes as 1/R.'],
          ['1/4 of the power of the 8 Ω resistor', 'That would be true in series, where the current is the same.'],
          ['Equal to the power of the 8 Ω resistor', 'The same voltage with different resistances gives different powers.'],
          ['16 times the power of the 8 Ω resistor', 'P goes as 1/R here, not 1/R².']),
      ],
      revisit:
        'P = IΔV = I²R = (ΔV)²/R. Same current: more R, more power. Same voltage: more R, less power. Brightness follows power.',
    },
    {
      id: '11.5a',
      ced: '11.5.A',
      title: 'Series and Parallel Resistors',
      minutes: 9,
      summary:
        'Parts in series share one current, and their voltages add. Parts in parallel share one voltage, and their currents add. Adding a parallel path always lowers the total resistance.',
      body: String.raw`### Two ways to connect
| | Series | Parallel |
|---|---|---|
| **Paths** | One | Two or more |
| **Current** | The same in each part | Adds up |
| **Voltage** | Adds up | The same across each part |
| **Equivalent resistance** | Sum | Less than the smallest |

$$R_{\text{eq},s} = \sum_i R_i \qquad \frac{1}{R_{\text{eq},p}} = \sum_i \frac{1}{R_i}$$

**Why does a parallel resistor lower the total?** It gives charge another path. It is like opening another checkout line in a store.

### Shortcuts
- $n$ equal resistors in series: $nR$. In parallel: $R/n$.
- Two in parallel: product over sum.

### Solving a mixed circuit
1. **Collapse** the circuit, one group at a time, to a single resistor.
2. Find the **total current** from the battery.
3. **Expand** again. Carry the **current** into series parts and the **voltage** into parallel parts.

**Example.** A 12 V battery is connected to a 4 Ω resistor. After it, a 6 Ω and a 12 Ω resistor are in parallel.

${steps({
  title: 'Find the current in each of the three resistors.',
  steps: [
    { title: 'Collapse the parallel pair', body: '$\\frac{(6)(12)}{6 + 12} = 4$ Ω' },
    { title: 'Add the series resistor', body: '$R = 4 + 4 = 8$ Ω' },
    { title: 'Total current', body: '$I = \\frac{12}{8} = 1.5$ A. This is the current in the 4 Ω resistor.' },
    { title: 'Voltage left for the pair', body: '$12 - (1.5)(4) = 6$ V across both' },
    { title: 'Split the current', body: '$\\frac{6}{6} = 1.0$ A and $\\frac{6}{12} = 0.5$ A. They add to 1.5 A.' },
  ],
  answer: '1.5 A, 1.0 A and 0.5 A',
})}

Check this one in the simulation. It starts with the same three resistances. Then predict what happens when you unscrew bulb 2, **before** you do it.

### How to explain a change
The exam often asks what happens when a bulb is removed. Go in this order:

1. What happens to the **total resistance**?
2. So what happens to the **battery's current**?
3. So what happens to the **voltage** across each part?
4. So what happens to each bulb's **power**?`,
      blocks: [
        sim('circuit-lab', { preset: 'mixed' }),
        sort('Series or parallel?', ['Series', 'Parallel'],
          ['Every part has the same current', 'Series', 'There is only one path.'],
          ['Every part has the same voltage', 'Parallel', 'Both ends of each part are joined by wire.'],
          ['Adding a resistor lowers the total resistance', 'Parallel', 'It adds a path.'],
          ['If one bulb burns out, all go out', 'Series', 'The only loop is broken.'],
          ['The outlets in a house', 'Parallel', 'You can switch off a lamp and the refrigerator keeps running.'],
          ['The part with the most resistance uses the most power', 'Series', 'The current is the same, and P = I²R.']),
      ],
      precheck: ask('A second resistor is added in parallel with the first. The equivalent resistance:',
        ['Decreases', 'There is one more path for charge.'],
        ['Increases', 'That happens when you add it in series.'],
        ['Stays the same', 'A new path always changes it.'],
        ['Becomes zero', 'It gets smaller but stays above zero.']),
      checkpoints: [
        ask('Three identical bulbs are in parallel with an ideal battery. One is unscrewed. The other two:',
          ['Stay just as bright', 'Each is still connected straight to the battery, so its voltage doesn’t change.'],
          ['Get brighter', 'The battery’s current goes down. It isn’t shared out again.'],
          ['Get dimmer', 'Their voltage and resistance haven’t changed.'],
          ['Go out', 'Each has its own complete loop.']),
        ask('Bulb 1 is in series with a parallel pair, bulbs 2 and 3. All are identical and the battery is ideal. Bulb 3 is unscrewed. Bulb 1 becomes:',
          ['Dimmer', 'Losing a path raises the total resistance, so the total current, which all goes through bulb 1, falls.'],
          ['Brighter', 'Bulb 2 gets brighter. Bulb 1’s current falls.'],
          ['Just as bright', 'The total current changes.'],
          ['Dark', 'There is still a loop through bulbs 1 and 2.']),
      ],
      revisit:
        'Series: same I, voltages add, resistances add. Parallel: same ΔV, currents add, total less than the smallest. Collapse, find the total current, expand. For a change: resistance, then current, then voltage, then power.',
    },
    {
      id: '11.5b',
      ced: '11.5.B, 11.5.C',
      title: 'Real Batteries and Meters',
      minutes: 7,
      summary:
        'A real battery acts like an ideal one with a small resistor inside, so its terminal voltage drops when it supplies current. Ammeters go in series, voltmeters in parallel.',
      body: String.raw`### Internal resistance
An **ideal** battery always has its full emf across its terminals. A **real** one behaves like an ideal battery **in series** with a small internal resistance $r$:

$$\Delta V_{\text{terminal}} = \mathcal{E} - Ir$$

- With **no current**, the terminal voltage **equals** the emf.
- With **more current**, more voltage is lost inside, so the terminal voltage **falls**. This is why a car's lights dim while the engine is starting.

${steps({
  title: 'A battery with emf 9.0 V and internal resistance 0.50 Ω powers a 4.0 Ω lamp. Find the terminal voltage.',
  steps: [
    { title: 'Total resistance', body: '$4.0 + 0.50 = 4.5$ Ω, because $r$ is in series' },
    { title: 'Current', body: '$I = \\frac{9.0}{4.5} = 2.0$ A' },
    { title: 'Terminal voltage', body: '$9.0 - (2.0)(0.50) = 8.0$ V. Check: $(2.0)(4.0) = 8.0$ V across the lamp.' },
  ],
  answer: '8.0 V',
})}

### Lab: find the internal resistance
Change the resistor connected to the battery. Record the **terminal voltage** and the **current** each time. Plot $\Delta V$ against $I$:

- The **vertical intercept** is $\mathcal{E}$.
- The **slope** is $-r$.

### Ideal wires
You can ignore a wire's resistance when the rest of the circuit has much more. If there is **nothing else** in the loop, you can't ignore it.

### Meters
| | Ammeter | Voltmeter |
|---|---|---|
| **Measures** | Current | Potential difference |
| **Connect it** | In **series** | In **parallel** |
| **Ideal resistance** | Zero | Infinite |

**Why?** An ammeter must have all of the current go through it without slowing it. A voltmeter must take no current away from the part it measures.

**Real meters change the circuit a little:**
- A real **ammeter** adds some resistance, so the current it reads is a bit **lower** than before.
- A real **voltmeter** adds a path, so the resistance of that part of the circuit goes down. The voltage it reads is a bit **lower** too, if there is other resistance in the circuit.

The exam only asks you to **describe** these effects in words.`,
      blocks: [
        sim('circuit-lab', { preset: 'battery' }),
        sort('Ammeter or voltmeter?', ['Ammeter', 'Voltmeter'],
          ['You break the circuit to put it in', 'Ammeter', 'It goes in series.'],
          ['You touch its two ends to the two sides of a bulb', 'Voltmeter', 'It goes in parallel.'],
          ['An ideal one has zero resistance', 'Ammeter', 'It must not change the current.'],
          ['An ideal one has infinite resistance', 'Voltmeter', 'It must not take any current.'],
          ['Connected straight across a battery, it makes a short circuit', 'Ammeter', 'It has almost no resistance.']),
      ],
      precheck: ask('A real battery’s terminal voltage equals its emf when:',
        ['There is no current in it', 'With no current, nothing is lost across r.'],
        ['It supplies as much current as it can', 'Then the terminal voltage is at its lowest.'],
        ['It is connected to a small resistor', 'That gives a large current and a large loss.'],
        ['It is almost dead', 'An old battery usually has more internal resistance.']),
      checkpoints: [
        ask('Bulbs are added one at a time in parallel to a battery with internal resistance. The terminal voltage:',
          ['Decreases', 'More paths means more current, so more voltage is lost across r.'],
          ['Increases', 'The total resistance falls, so the current and the loss both go up.'],
          ['Stays the same', 'That is true only for an ideal battery.'],
          ['Drops to zero with the second bulb', 'It drops a little each time.']),
        ask('A student connects an ammeter in parallel with a resistor by mistake. What is the main problem?',
          ['The ammeter shorts the resistor', 'Its resistance is almost zero, so nearly all the current goes through the meter.'],
          ['The ammeter blocks all the current', 'That describes a voltmeter placed in series.'],
          ['The ammeter reads zero', 'It reads a very large current.'],
          ['There is no problem', 'It doesn’t measure the resistor’s current, and it can be damaged.']),
      ],
      revisit:
        'Terminal voltage = emf − Ir. It equals the emf only with no current. On a graph of ΔV against I, the intercept is the emf and the slope is −r. Ammeter: series, zero resistance. Voltmeter: parallel, infinite resistance.',
    },
    {
      id: '11.6',
      ced: '11.6.A',
      title: 'Kirchhoff’s Loop Rule',
      minutes: 8,
      summary:
        'Go around any closed loop and the changes in potential add to zero. This is conservation of energy. A graph of potential against position shows it as a line that ends where it began.',
      body: String.raw`### The rule

$$\sum \Delta V = 0 \quad \text{around any closed loop}$$

It comes from **conservation of energy**. A charge that goes once around a loop returns to the same potential, so it gains as much energy as it loses. For each part, $\Delta U = q\,\Delta V$.

A hiking trail works the same way. Go up and down as much as you like. When you return to the start, your total change in height is zero.

### Getting the signs right
Choose a direction to **walk** and a direction for the **current**. A guess is fine.

| You walk | Change in potential |
|---|---|
| Through a battery, − to + | $+\mathcal{E}$ |
| Through a battery, + to − | $-\mathcal{E}$ |
| Through a resistor, **with** the current | $-IR$ |
| Through a resistor, **against** the current | $+IR$ |

If your current comes out **negative**, it really goes the other way. The size is still right.

**Example.** One loop has a 12 V battery, a 4 Ω resistor, a 6 V battery that opposes the first one, and an 8 Ω resistor.

${steps({
  title: 'Find the current in the loop.',
  steps: [
    { title: 'Walk the way the 12 V battery pushes', body: '$+12 - 4I - 6 - 8I = 0$' },
    { title: 'Collect terms', body: '$6 = 12I$' },
    { title: 'Answer', body: '$I = 0.50$ A, in the direction the 12 V battery pushes. The 6 V battery is being charged.' },
  ],
  answer: '0.50 A',
})}

### Potential against position
Plot the potential as you walk around the loop:

- A **battery** is a jump.
- A **resistor** is a slope down in the direction of the current. More resistance gives a bigger drop.
- An **ideal wire** is flat.

Two points joined by an ideal wire are at the **same potential**. Mark them with the same color on a diagram, and hidden parallel groups become easy to see.`,
      blocks: [sim('voltage-loop-lab', { preset: 'one' }), sim('voltage-loop-lab', { preset: 'two' })],
      precheck: ask('Kirchhoff’s loop rule comes from conservation of:',
        ['Energy', 'A charge that returns to its starting point has the same potential energy.'],
        ['Charge', 'That gives the junction rule.'],
        ['Momentum', 'Momentum isn’t used in circuit analysis.'],
        ['Current', 'Current isn’t a conserved quantity by itself. Charge is.']),
      checkpoints: [
        ask('A loop has a 9 V ideal battery and three resistors in series. Two of them have 2 V and 4 V across them. The third has:',
          ['3 V', 'The drops must add to 9 V: 9 − 2 − 4 = 3.'],
          ['9 V', 'All three share the 9 V.'],
          ['6 V', 'That is the sum of the other two.'],
          ['15 V', 'That adds all the numbers.']),
        ask('You walk through a resistor against the direction of the current. The potential:',
          ['Rises by IR', 'Current goes from high to low potential, so walking against it takes you up.'],
          ['Falls by IR', 'That happens when you walk with the current.'],
          ['Stays the same', 'That happens along an ideal wire.'],
          ['Rises by the emf', 'That happens in a battery.']),
      ],
      revisit:
        'Around a loop the potential changes add to zero, from conservation of energy. Battery − to +: up. Resistor with the current: down IR. Negative current means the other direction. Ideal wires are flat on the graph.',
    },
    {
      id: '11.7',
      ced: '11.7.A',
      title: 'Kirchhoff’s Junction Rule',
      minutes: 7,
      summary:
        'The current that enters a junction equals the current that leaves it. This is conservation of charge. With the loop rule, it solves circuits that have more than one loop.',
      body: String.raw`### The rule

$$\sum I_{\text{in}} = \sum I_{\text{out}}$$

A **junction** is a point where three or more wires meet. Charge can't pile up there and can't disappear, so what goes in each second comes out each second. That is **conservation of charge**.

**Quick check:** 5 A enters a junction and 2 A leaves by one wire. The other wire must carry 3 A out.

### How the current splits
In a parallel group, more current takes the path with **less** resistance. It doesn't **all** go that way. Every path has the same voltage, so each one gets $I = \Delta V/R$.

- Equal resistances: the current splits **equally**.
- A 3 Ω and a 6 Ω resistor: the 3 Ω one gets **twice** as much.

### Using both rules together
1. Label a current in every branch, with an arrow.
2. Write the junction rule at one junction.
3. Write the loop rule for enough loops to have one equation for each unknown.

**Example.** A 10 V battery sends current $I_1$ through a 2 Ω resistor. Then the current splits into $I_2$ through 3 Ω and $I_3$ through 6 Ω.

${steps({
  title: 'Find the three currents with Kirchhoff’s rules.',
  steps: [
    { title: 'Junction rule', body: '$I_1 = I_2 + I_3$' },
    { title: 'Loop with only the 3 Ω and the 6 Ω', body: '$3I_2 = 6I_3$, so $I_2 = 2I_3$ and $I_1 = 3I_3$' },
    { title: 'Loop with the battery, the 2 Ω and the 6 Ω', body: '$10 - 2(3I_3) - 6I_3 = 0$, so $10 = 12I_3$' },
    { title: 'Answer', body: '$I_3 = 0.83$ A, $I_2 = 1.7$ A and $I_1 = 2.5$ A' },
  ],
  answer: '2.5 A, 1.7 A and 0.83 A',
})}

You can get the same answer by collapsing the resistors: $2 + 2 = 4$ Ω, and $10/4 = 2.5$ A.

### Which rule explains it?
Use the right law in your justifications:
- "The currents add because **charge** is conserved."
- "The voltages add because **energy** is conserved."`,
      blocks: [
        sort('Which rule is this?', ['Loop rule', 'Junction rule'],
          ['The current through the battery equals the sum of the branch currents', 'Junction rule', 'Charge is conserved where the wires meet.'],
          ['The voltages of two series resistors add to the battery’s voltage', 'Loop rule', 'The changes around the loop add to zero.'],
          ['A direct result of conservation of charge', 'Junction rule', 'Charge can’t pile up.'],
          ['A direct result of conservation of energy', 'Loop rule', 'A charge returns to the same potential.'],
          ['Two resistors in parallel have the same voltage', 'Loop rule', 'Walk around the small loop that holds only those two.']),
      ],
      precheck: ask('Three wires meet at a point. Wire 1 carries 4 A in, and wire 2 carries 1 A in. Wire 3 carries:',
        ['5 A out', 'Everything that goes in must come out.'],
        ['3 A out', 'That subtracts, but both currents go in.'],
        ['5 A in', 'Then charge would pile up at the junction.'],
        ['4 A out', 'That ignores wire 2.']),
      checkpoints: [
        ask('A 6 Ω and a 12 Ω resistor are in parallel. The total current into the pair is 3 A. The current in the 6 Ω resistor is:',
          ['2 A', 'It has half the resistance, so it gets twice the current of the other: 2 A and 1 A.'],
          ['1 A', 'That is the current in the 12 Ω resistor.'],
          ['1.5 A', 'The current splits equally only when the resistances are equal.'],
          ['3 A', 'Some current takes the other path.']),
        ask('Which statement best justifies that a battery’s current equals the sum of the currents in two parallel branches?',
          ['Charge is conserved, so the charge entering the junction each second equals the charge leaving it', 'This names the law and applies it to the junction.'],
          ['Energy is conserved around each loop', 'That justifies the loop rule.'],
          ['Current always takes the path of least resistance', 'Current takes every path. The path with less resistance just gets more.'],
          ['The branches have the same voltage', 'That is true, but it doesn’t explain why the currents add.']),
      ],
      revisit:
        'Current in = current out at a junction, from conservation of charge. In parallel, the smaller resistance gets the larger share. Label currents, write one junction equation, then loop equations.',
    },
    {
      id: '11.8a',
      ced: '11.8.A',
      title: 'Capacitors in Series and Parallel',
      minutes: 6,
      summary:
        'Capacitors combine the opposite way from resistors. In parallel, capacitances add. In series, the total is less than the smallest, and every capacitor holds the same charge.',
      body: String.raw`### The rules flip

$$C_{\text{eq},p} = \sum_i C_i \qquad \frac{1}{C_{\text{eq},s}} = \sum_i \frac{1}{C_i}$$

| | Series | Parallel |
|---|---|---|
| **Charge** | The **same** on each | Adds up |
| **Voltage** | Adds up | The **same** across each |
| **Equivalent** | Less than the smallest | Sum |

### Why it works this way
- **Parallel:** the plates act like one capacitor with a **bigger area**, so the capacitance goes up.
- **Series:** the two inner plates and the wire between them are cut off from everything else. They start neutral, and charge is conserved, so one inner plate gets $+Q$ exactly when the other gets $-Q$. Every capacitor holds the same $Q$.

**Example.** A 6 μF and a 3 μF capacitor are connected in series to a 12 V battery.

${steps({
  title: 'Find the charge on each capacitor and the voltage across each one.',
  steps: [
    { title: 'Equivalent capacitance', body: '$\\frac{1}{C} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}$, so $C = 2$ μF. This is less than 3 μF, as it should be.' },
    { title: 'Charge', body: '$Q = C\\,\\Delta V = (2)(12) = 24$ μC on **each** one' },
    { title: 'Voltages', body: '$\\frac{24}{6} = 4$ V and $\\frac{24}{3} = 8$ V. They add to 12 V.' },
  ],
  answer: '24 μC on each, with 4 V across the 6 μF and 8 V across the 3 μF',
})}

In series, the **smaller** capacitor gets the **larger** voltage.

### Energy
Use $U = \frac{1}{2}C(\Delta V)^2$ with each capacitor's own voltage, or with the equivalent capacitance and the battery's voltage. The totals match.`,
      precheck: ask('Two 4 μF capacitors are connected in parallel. Their equivalent capacitance is:',
        ['8 μF', 'Parallel capacitances add.'],
        ['2 μF', 'That is the series result.'],
        ['4 μF', 'Together they store more than one alone.'],
        ['16 μF', 'You add them. You don’t multiply.']),
      checkpoints: [
        ask('A 2 μF and an 8 μF capacitor are in series with a battery. After they are fully charged:',
          ['They hold the same charge, and the 2 μF one has the larger voltage', 'Q is the same in series, and ΔV = Q/C.'],
          ['They have the same voltage, and the 8 μF one holds more charge', 'That is true in parallel.'],
          ['They hold the same charge and have the same voltage', 'The same Q with different C gives different voltages.'],
          ['The 8 μF one holds four times the charge', 'In series the charges are equal.']),
        ask('A capacitor is added in series with another one. The equivalent capacitance:',
          ['Decreases', 'It is always less than the smallest one in the series.'],
          ['Increases', 'That happens in parallel.'],
          ['Stays the same', 'The new capacitor takes some of the voltage.'],
          ['Doubles', 'Two equal ones in series give half.']),
      ],
      revisit:
        'Parallel: capacitances add, same voltage. Series: inverses add, same charge, total less than the smallest, and the smaller capacitor gets more voltage.',
    },
    {
      id: '11.8b',
      ced: '11.8.B',
      title: 'RC Circuits',
      minutes: 10,
      summary:
        'An empty capacitor acts like a wire. A full one acts like an open switch. In between, voltage, current and energy change quickly at first and then slowly. The time constant RC says how fast.',
      body: String.raw`### The two ends of the story
| Moment | An uncharged capacitor that is charging |
|---|---|
| **Right after** the switch closes | Acts like a **wire**: $\Delta V_C = 0$, current is largest |
| **After a long time** | Acts like an **open switch**: no current in its branch, $\Delta V_C$ is largest |

The exam asks you to **calculate** at these two moments and to **describe** or **sketch** what happens between them. You don't need the exponential equations.

### The time constant

$$\tau = R_{\text{eq}}\,C_{\text{eq}}$$

- **Charging:** after one $\tau$, the charge is about **63%** of its final value.
- **Discharging:** after one $\tau$, about **37%** of the starting charge is left.
- A larger $R$ slows the flow. A larger $C$ needs more charge. Both make $\tau$ longer.

### Shapes to know
| Quantity | Charging | Discharging |
|---|---|---|
| **Charge, voltage** | Rises fast, then levels off | Falls fast, then levels off at 0 |
| **Current (size)** | Falls toward 0 | Falls toward 0 |
| **Energy** | Rises, then levels off | Falls toward 0 |

**Why does the current fall while charging?** By the loop rule, the resistor gets what the capacitor doesn't: $\Delta V_R = \mathcal{E} - \Delta V_C$. As $\Delta V_C$ grows, less is left for the resistor, so the current shrinks.

**Example.** A 12 V ideal battery is in series with a 2.0 kΩ resistor. After that, a 4.0 kΩ resistor and an uncharged 100 μF capacitor are in parallel.

${steps({
  title: 'Find the battery’s current right after the switch closes, and after a long time. Then find the energy stored.',
  steps: [
    { title: 'Right after: the capacitor is a wire', body: 'It shorts the 4.0 kΩ resistor. $I = \\frac{12}{2000} = 6.0$ mA' },
    { title: 'Long after: the capacitor is an open switch', body: 'The two resistors are in series. $I = \\frac{12}{6000} = 2.0$ mA' },
    { title: 'Final capacitor voltage', body: 'It equals the voltage across the 4.0 kΩ resistor: $(0.0020)(4000) = 8.0$ V' },
    { title: 'Energy', body: '$U = \\frac{1}{2}(100\\times10^{-6})(8.0)^2 = 3.2\\times10^{-3}$ J' },
  ],
  answer: '6.0 mA, then 2.0 mA. The energy is 3.2 mJ.',
})}

Notice that the final voltage is **not** the battery's voltage. It is the voltage of whatever the capacitor is in **parallel** with.

### In the simulation
1. Charge the capacitor and watch the current graph. Read the value at $\tau$.
2. Double $R$. The curve gets **slower**, and the starting current is **halved**. The final voltage stays the same.
3. Now double $C$. The curve gets slower too, but the starting current **doesn't change**.`,
      blocks: [
        sim('rc-lab', { preset: 'charge' }),
        sort('A capacitor charges through a resistor. When is this true?', ['Right after the switch closes', 'After a long time'],
          ['The capacitor acts like a wire', 'Right after the switch closes', 'It has no voltage across it yet.'],
          ['The current is zero', 'After a long time', 'The full capacitor acts like an open switch.'],
          ['The resistor has the whole battery voltage', 'Right after the switch closes', 'The capacitor has none.'],
          ['The capacitor stores the most energy', 'After a long time', 'Its voltage is at its largest.'],
          ['The current is largest', 'Right after the switch closes', 'Nothing opposes the battery yet except the resistor.']),
      ],
      precheck: ask('A capacitor that has been charging for a very long time acts like:',
        ['An open switch', 'It is full, so there is no current in its branch.'],
        ['A plain wire', 'That is how an empty one acts at the start.'],
        ['A battery that keeps driving current', 'Its voltage matches the circuit, so no current flows.'],
        ['A small resistor', 'There is no current in its branch.']),
      checkpoints: [
        ask('A capacitor charges through a resistor from an ideal battery. The resistance is then doubled and the experiment repeated. Which quantity stays the same?',
          ['The final charge on the capacitor', 'Q = CΔV, and the final voltage is still the battery’s emf.'],
          ['The starting current', 'It is ε/R, so it is halved.'],
          ['The time constant', 'It is RC, so it doubles.'],
          ['The time to reach half charge', 'A longer time constant makes this longer.']),
        ask('A charged capacitor discharges through a resistor. The size of the current:',
          ['Is largest at the start and falls toward zero', 'The capacitor’s voltage drives it, and that voltage falls.'],
          ['Starts at zero and grows', 'The voltage is largest at the start.'],
          ['Stays constant until the capacitor is empty', 'The voltage falls the whole time, so the current does too.'],
          ['Falls in a straight line', 'It falls quickly at first and then more slowly.']),
      ],
      revisit:
        'Empty capacitor = wire. Full capacitor = open switch. τ = RC: 63% charged, or 37% left. Current always falls toward zero. The final voltage equals that of the part in parallel with the capacitor.',
    },
  ],
};

export default pack;
