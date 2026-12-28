/**
 * AP Physics 2 Unit 14: Waves, Sound, and Physical Optics — study pack.
 *
 * Written against the AP Physics 2: Algebra-Based CED (topics 14.1–14.9) and
 * its boundary statements: students order the electromagnetic spectrum but
 * don't memorize wavelength ranges, the Doppler effect is qualitative only,
 * and thin-film calculations are only for light along the normal. The CED gives
 * no formula for polarized intensity (Malus's law), so none is taught. The
 * small-angle formulas are kept to angles under 10°; the grating example uses
 * sin θ. Speed of sound in air is taken as 340 m/s. Every number was recomputed.
 *
 * Simulations: wave-lab, pulse-lab, doppler-lab, standing-wave-lab, slit-lab
 * and film-lab are original to Apex.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);
const graph = (spec) => fence('apex-graph', spec);
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-2/unit-14',
  subject: 'AP Physics 2: Algebra-Based',
  unit: 'Unit 14: Waves, Sound, and Physical Optics',
  examWeight: '12–15% of the exam',
  intro:
    'Two waves can be in the same place at the same time, and their displacements add. That one idea explains beats, the notes of a guitar, the bands of light behind a slit, and the colors of a soap bubble. ' +
    'First you learn to describe one wave. Then you let two of them meet.',
  sections: [
    {
      id: '14.1',
      ced: '14.1.A',
      title: 'Wave Pulses and Waves',
      minutes: 6,
      summary:
        'A wave carries energy without carrying matter. The medium sets its speed. The disturbance is across the direction of travel in a transverse wave, and along it in a longitudinal wave.',
      body: String.raw`### What a wave moves
A **wave pulse** is one disturbance. A **wave** is a disturbance that keeps repeating. Both move **energy** from place to place, but **not matter**. The rope stays in your hand while the pulse runs to the other end.

- **Mechanical waves** (sound, waves on a rope) need a medium.
- **Electromagnetic waves** (light, radio) don't. In a vacuum they all travel at $c = 3.00 \times 10^8$ m/s.

### Two directions
| Type | The disturbance is | Examples |
|---|---|---|
| **Transverse** | perpendicular to the travel | rope, light |
| **Longitudinal** | parallel to the travel | sound |

In a sound wave, the places with high pressure are **compressions**. The places with low pressure are **rarefactions**.

### The medium sets the speed
For a string with tension $F_T$ and mass per length $m/\ell$:

$$v = \sqrt{\frac{F_T}{m/\ell}}$$

A tighter string is faster. A heavier string is slower. Sound in a gas is faster when the gas is **warmer**.

**Watch out:** shaking the rope harder or more often doesn't make the wave faster.

### Amplitude
**Amplitude** is the largest displacement **from equilibrium**, not from top to bottom. For sound, you can use the largest change in pressure instead. A larger amplitude means **more energy**, and a **louder** sound.

### Try it
Press play and follow the yellow particle. It moves back and forth around one place, while the compressions travel past it.`
        + '\n\n' + steps({
          title: 'A 2.0 m string has a mass of 8.0 g and a tension of 90 N. How fast does a pulse travel on it?',
          steps: [
            { title: 'Find the mass per length', body: String.raw`$\frac{m}{\ell} = \frac{0.0080 \text{ kg}}{2.0 \text{ m}} = 0.0040$ kg/m. Change grams to kilograms first.` },
            { title: 'Divide', body: String.raw`$\frac{90}{0.0040} = 22{,}500 \text{ m}^2/\text{s}^2$` },
            { title: 'Take the square root', body: String.raw`$v = \sqrt{22{,}500} = 150$ m/s` },
          ],
          answer: '150 m/s. To double this speed, you need 4 times the tension.',
        }),
      blocks: [
        sim('wave-lab', 'sound'),
        sort('What does each change do to the speed of the wave?', ['Faster', 'Slower', 'No change'],
          ['Tighten a guitar string.', 'Faster', 'Speed grows with the square root of the tension.'],
          ['Use a string with more mass per meter at the same tension.', 'Slower', 'm/ℓ is in the denominator.'],
          ['Move your hand up and down farther.', 'No change', 'That changes the amplitude and the energy.'],
          ['Move your hand up and down more often.', 'No change', 'That changes the frequency. The rope still sets the speed.'],
          ['Warm the air that a sound travels through.', 'Faster', 'Sound is faster in a warmer gas.']),
      ],
      precheck: ask('A wave travels to the right along a rope. What does one small piece of the rope do?',
        ['It moves up and down', 'A wave on a rope is transverse, and the rope itself doesn’t travel.'],
        ['It moves to the right with the wave', 'The energy moves to the right. The matter doesn’t.'],
        ['It moves right and left', 'That would be a longitudinal wave.'],
        ['It stays still', 'Then there would be no wave at that place.']),
      checkpoints: [
        ask('The tension in a string is made 4 times as large. What happens to the speed of a pulse on it?',
          ['It doubles', 'v goes with the square root of the tension, and √4 = 2.'],
          ['It becomes 4 times as large', 'That leaves out the square root.'],
          ['It becomes half as large', 'Tension is in the numerator, so the speed grows.'],
          ['It doesn’t change', 'Tension is one of the two things that set the speed.']),
        ask('A phone rings inside a jar with no air. You see the screen light up but hear nothing. Why?',
          ['Sound needs a medium, and light doesn’t', 'Sound is mechanical. Light is electromagnetic.'],
          ['Light has a larger amplitude than sound', 'Amplitude doesn’t decide whether a wave can cross a vacuum.'],
          ['Sound is slowed down by the glass only', 'The sound never reaches the glass through a vacuum.'],
          ['Sound is a transverse wave', 'Sound in air is longitudinal, and that isn’t the reason.']),
      ],
      revisit:
        'Waves move energy, not matter. Transverse means across, longitudinal means along. The medium sets the speed: more tension is faster, more mass per length is slower, and warmer air is faster for sound. Amplitude is measured from equilibrium and tells you about energy and loudness.',
    },
    {
      id: '14.2',
      ced: '14.2.A',
      title: 'Periodic Waves',
      minutes: 7,
      summary:
        'Period and frequency describe the wave in time. Wavelength describes it in space. The wave speed connects them.',
      body: String.raw`### Time and space
- **Period** $T$: the time for one complete oscillation.
- **Frequency** $f$: how many oscillations happen each second, in hertz.
- **Wavelength** $\lambda$: the distance from one crest to the next.

$$T = \frac{1}{f}$$

$$\lambda = \frac{v}{f}$$

The **source** sets $f$. The **medium** sets $v$. The wavelength follows from both.

For sound, frequency is what you hear as **pitch**. A wave with a higher frequency also carries **more energy**. Amplitude doesn't depend on the frequency or the period.

### Two graphs that look the same
| Graph | It shows | Distance between crests |
|---|---|---|
| $y$ against position | the whole wave at one instant | the **wavelength** |
| $y$ against time | one point as time passes | the **period** |

Always read the label on the horizontal axis first.

### As equations
One point as time passes:

$$x(t) = A\cos(2\pi f t)$$

The whole wave at one instant:

$$y(x) = A\cos\left(\frac{2\pi x}{\lambda}\right)$$

### Try it
Raise the frequency and leave the speed alone. The wavelength shrinks. Then raise the speed and leave the frequency alone.`
        + '\n\n' + steps({
          title: 'A wave is 0.030 cos(2πx/0.80) at one instant, and 0.030 cos(2π(5.0)t) at one point (SI units). Find its speed.',
          steps: [
            { title: 'Read the wavelength', body: String.raw`The position equation has $\lambda$ under $x$, so $\lambda = 0.80$ m.` },
            { title: 'Read the frequency', body: String.raw`The time equation has $f$ beside $t$, so $f = 5.0$ Hz.` },
            { title: 'Combine them', body: String.raw`$v = f\lambda = (5.0)(0.80) = 4.0$ m/s` },
          ],
          answer: '4.0 m/s. The amplitude, 0.030 m, isn’t needed for the speed.',
        }),
      blocks: [
        sim('wave-lab', 'string'),
        sort('Which graph of a wave can tell you this?', ['y against position', 'y against time', 'Either one'],
          ['The wavelength', 'y against position', 'It is a distance, so you need a distance axis.'],
          ['The period', 'y against time', 'It is a time, so you need a time axis.'],
          ['The amplitude', 'Either one', 'Both graphs have displacement on the vertical axis.'],
          ['The frequency', 'y against time', 'Find the period, then take 1/T.'],
          ['The distance between a crest and the next trough', 'y against position', 'It is half a wavelength.']),
      ],
      precheck: ask('Sound travels at 340 m/s. What is the wavelength of a 680 Hz note?',
        ['0.50 m', 'λ = v/f = 340/680.'],
        ['2.0 m', 'That is f/v, upside down.'],
        ['0.25 m', 'That is half a wavelength.'],
        ['340 m', 'That is how far the sound goes in one second.']),
      checkpoints: [
        ask('A wave has a wavelength of 2.0 m and a period of 0.25 s. What is its speed?',
          ['8.0 m/s', 'f = 1/0.25 = 4.0 Hz, and v = (4.0)(2.0).'],
          ['0.50 m/s', 'That multiplies by the period instead of the frequency.'],
          ['4.0 m/s', 'That is the size of the frequency, in hertz.'],
          ['0.13 m/s', 'That divides the period by the wavelength.']),
        ask('You shake the end of a rope twice as often. The tension stays the same. What happens to the wave?',
          ['The wavelength is halved, and the speed is the same', 'The rope sets v, so λ = v/f is halved.'],
          ['The speed doubles, and the wavelength is the same', 'The source doesn’t set the speed.'],
          ['The amplitude doubles, and the speed is the same', 'Amplitude doesn’t depend on frequency.'],
          ['The wavelength doubles, and the speed is the same', 'Wavelength goes down when frequency goes up.']),
      ],
      revisit:
        'Period is one over frequency. Wavelength is speed over frequency. The source sets frequency and the medium sets speed. A position graph gives wavelength, and a time graph gives period.',
    },
    {
      id: '14.3',
      ced: '14.3.A',
      title: 'Boundaries and Polarization',
      minutes: 6,
      summary:
        'At a boundary, part of a wave reflects and part goes on. The reflection is inverted if the new medium is slower. The frequency never changes.',
      body: String.raw`### Part goes on, part comes back
When a wave reaches a new medium, some of it is **transmitted** and some is **reflected**.

| The new medium is | The reflected pulse is |
|---|---|
| **slower** (a heavier string) | **inverted** |
| **faster** (a lighter string) | **upright** |

The transmitted pulse is **always upright**.

Two extreme cases: an end that is **fixed** to a wall gives an inverted reflection. An end that is **free** to slide gives an upright one.

### What stays the same
The **frequency doesn't change** at a boundary. Each crest that arrives makes one crest that leaves. The speed changes, so the **wavelength** must change too.

### Polarization
A transverse wave can vibrate in many directions across its path. A **polarized** wave vibrates in only one plane.

- Only **transverse** waves can be polarized. Sound can't, because it vibrates along its path.
- Light can become polarized when it reflects from a surface, is refracted, or passes through special openings, such as the ones in a polarizing filter.

A filter blocks part of the wave, so polarizing it can lower its **intensity**. Intensity is the average **power per unit area**, in W/m².

### Try it
Pick a boundary. Before you press play, say whether the reflection will be inverted.`
        + '\n\n' + steps({
          title: 'A 5.0 Hz wave slows from 20 m/s to 10 m/s as it enters a new string. Find both wavelengths.',
          steps: [
            { title: 'First string', body: String.raw`$\lambda_1 = \frac{20}{5.0} = 4.0$ m` },
            { title: 'Keep the frequency', body: 'The second string also vibrates at 5.0 Hz. The boundary can’t change that.' },
            { title: 'Second string', body: String.raw`$\lambda_2 = \frac{10}{5.0} = 2.0$ m` },
          ],
          answer: '4.0 m, then 2.0 m. The wave slows down, so the reflected wave is inverted.',
        }),
      blocks: [
        sim('pulse-lab', 'boundary'),
        sort('Is the reflected wave inverted or upright?', ['Inverted', 'Upright'],
          ['A pulse goes from a light string to a heavy one.', 'Inverted', 'The heavy string is slower.'],
          ['A pulse goes from a heavy string to a light one.', 'Upright', 'The light string is faster.'],
          ['A pulse reaches the end of a string that is tied to a wall.', 'Inverted', 'A fixed end can’t move.'],
          ['A pulse reaches an end with a ring that slides freely on a pole.', 'Upright', 'Nothing holds the end back.'],
          ['Light in air reflects from the front of a window.', 'Inverted', 'Light is slower in glass.'],
          ['Light inside glass reflects from the surface where the air begins.', 'Upright', 'Light is faster in air.']),
      ],
      precheck: ask('Which of these waves can’t be polarized?',
        ['Sound in air', 'It is longitudinal, so it vibrates along its path.'],
        ['Light', 'Light is transverse, so it can be.'],
        ['A wave on a rope', 'It is transverse. You can shake a rope in one plane.'],
        ['Radio waves', 'They are electromagnetic, so they are transverse.']),
      checkpoints: [
        ask('Light goes from air into water, where it is slower. What happens to its frequency and wavelength?',
          ['The frequency stays the same, and the wavelength gets shorter', 'λ = v/f, and only v went down.'],
          ['Both get smaller', 'The frequency is set by the source and doesn’t change.'],
          ['The frequency gets smaller, and the wavelength stays the same', 'It is the other way around.'],
          ['Neither one changes', 'The speed changed, so something else must.']),
        ask('Ordinary light passes through a polarizing filter. Why is it dimmer on the other side?',
          ['The filter lets only part of the vibration through', 'Less power now crosses each square meter.'],
          ['The filter lowers the frequency', 'The frequency doesn’t change.'],
          ['The filter makes the light longitudinal', 'Light is always transverse.'],
          ['The light spreads out to a larger area', 'A flat filter doesn’t spread the beam.']),
      ],
      revisit:
        'Into a slower medium, the reflection is inverted. Into a faster one, it is upright. The transmitted wave is always upright, and the frequency never changes. Only transverse waves can be polarized, and a polarizer can lower the intensity.',
    },
    {
      id: '14.4',
      ced: '14.4.A',
      title: 'Electromagnetic Waves',
      minutes: 5,
      summary:
        'Light is a wave of electric and magnetic fields at right angles to each other and to the direction of travel. The types differ only in wavelength and frequency.',
      body: String.raw`### Fields that travel
An electromagnetic wave is an **electric field** and a **magnetic field** that oscillate together. Three directions are all at right angles:

- the electric field
- the magnetic field
- the way the wave travels

So electromagnetic waves are **transverse**. They need **no medium**.

Far from the source, we usually treat them as **plane waves**. That means the wavefronts are flat sheets.

### The spectrum
From the **longest** wavelength to the **shortest**:

radio, microwave, infrared, visible, ultraviolet, X-ray, gamma ray

Radio waves can be kilometers long. Gamma rays can be shorter than an atom.

Inside visible light, also from longest to shortest: **red, orange, yellow, green, blue, violet**.

You need to know the **order**. You don't need to memorize the wavelengths.

### Same speed, different frequency
In a vacuum, every type travels at $c$. So a short wavelength always means a high frequency:

$$c = f\lambda$$

**Watch out:** in a vacuum, gamma rays don't travel faster than radio waves.`
        + '\n\n' + steps({
          title: 'Green light has a frequency of 6.00 × 10¹⁴ Hz. An FM station sends at 100 MHz. Compare their wavelengths.',
          steps: [
            { title: 'Green light', body: String.raw`$\lambda = \frac{3.00 \times 10^8}{6.00 \times 10^{14}} = 5.00 \times 10^{-7}$ m, which is 500 nm.` },
            { title: 'Change the unit', body: String.raw`100 MHz is $1.00 \times 10^8$ Hz.` },
            { title: 'FM station', body: String.raw`$\lambda = \frac{3.00 \times 10^8}{1.00 \times 10^8} = 3.00$ m` },
          ],
          answer: '500 nm and 3.00 m. The radio wave is 6 million times as long, but both travel at the same speed.',
        }),
      blocks: [
        order('Put the waves in order of wavelength', 'tap them from the longest wavelength to the shortest',
          'Radio waves', 'Microwaves', 'Infrared', 'Red light', 'Violet light', 'Ultraviolet', 'X-rays', 'Gamma rays'),
      ],
      precheck: ask('An electromagnetic wave travels north. At one instant its electric field points up. Which way could its magnetic field point?',
        ['East or west', 'It must be at right angles to both north and up.'],
        ['North or south', 'That is along the direction of travel.'],
        ['Up or down', 'That is along the electric field.'],
        ['Any direction', 'The three directions are always at right angles.']),
      checkpoints: [
        ask('Compare microwaves and ultraviolet light as they cross empty space.',
          ['Same speed, and ultraviolet has the higher frequency', 'Its wavelength is shorter, and c = fλ.'],
          ['Ultraviolet is faster and has the higher frequency', 'In a vacuum they all travel at c.'],
          ['Same speed, and microwaves have the higher frequency', 'Microwaves have the longer wavelength.'],
          ['Microwaves are faster, and the frequencies are equal', 'Neither part is right.']),
        ask('Which list goes from the longest wavelength to the shortest?',
          ['Infrared, red, green, violet, X-ray', 'Infrared is just past red, and X-rays are past violet.'],
          ['Infrared, violet, green, red, X-ray', 'Red is next to infrared, not violet.'],
          ['X-ray, violet, green, red, infrared', 'That is from shortest to longest.'],
          ['Red, infrared, green, violet, X-ray', 'Infrared is longer than any visible light.']),
      ],
      revisit:
        'The electric field, the magnetic field and the direction of travel are all at right angles. From long to short: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Red is the longest visible light and violet the shortest. In a vacuum, all of them travel at c.',
    },
    {
      id: '14.5',
      ced: '14.5.A',
      title: 'The Doppler Effect',
      minutes: 5,
      summary:
        'When a source and an observer move toward each other, the observer measures a higher frequency. When they move apart, it is lower.',
      body: String.raw`### Why the pitch changes
A source sends out crests at a steady rate. This is its **rest frequency**.

If the source moves **toward** you, each new crest starts a little closer. The crests are packed together, and they reach you more often. You measure a **higher** frequency.

If it moves **away**, the crests are stretched out. You measure a **lower** frequency.

| Relative motion | What you measure |
|---|---|
| Getting closer | higher than the rest frequency |
| Moving apart | lower than the rest frequency |
| Same velocity | equal to the rest frequency |

It doesn't matter who moves. An observer who runs toward the source meets the crests more often too.

A **greater relative speed** gives a **bigger** difference.

### The common mistake
A train comes toward you at a constant speed. Its pitch is **high the whole time**. It does *not* keep rising. What keeps rising is the **loudness**, because the train gets closer.

The pitch drops as the train passes you.

The exam asks for this in words and pictures only. You won't need a formula.

### Try it
Set the source to half the wave speed. Compare the crests ahead of it with the ones behind it. Then listen.`,
      blocks: [
        sim('doppler-lab'),
        sort('What does the listener hear, compared with the rest frequency?', ['Higher', 'Lower', 'The same'],
          ['An ambulance drives toward you.', 'Higher', 'The distance is getting smaller.'],
          ['A train leaves the station while you stand on the platform.', 'Lower', 'The distance is growing.'],
          ['You bike toward a parked car with its alarm on.', 'Higher', 'You meet the crests more often.'],
          ['You sit in a moving bus and listen to its engine.', 'The same', 'You and the engine have the same velocity.'],
          ['You run away from a ringing school bell.', 'Lower', 'Each crest has farther to go to reach you.'],
          ['You and a singing friend jog side by side.', 'The same', 'There is no relative motion.']),
      ],
      precheck: ask('A police car with its siren on is moving away from you. What do you hear?',
        ['A lower pitch than the officer hears', 'The crests that reach you are stretched out.'],
        ['A higher pitch than the officer hears', 'That happens when the car comes toward you.'],
        ['The same pitch as the officer hears', 'The officer moves with the siren, and you don’t.'],
        ['A pitch that starts high and ends low', 'That is for a car that passes you.']),
      checkpoints: [
        ask('A truck honks as it comes straight toward you at a constant speed. How does the pitch you hear behave before it reaches you?',
          ['It is constant and higher than the rest frequency', 'The relative speed is constant, so the shift is too.'],
          ['It rises steadily as the truck gets closer', 'The loudness rises. The pitch depends on speed, not distance.'],
          ['It is constant and equal to the rest frequency', 'There is relative motion, so there is a shift.'],
          ['It falls steadily as the truck gets closer', 'The pitch only drops as the truck passes.']),
        ask('A picture shows circular crests around a source. They are close together on the left and far apart on the right. What is true?',
          ['The source moves to the left', 'It chases the crests that it sent to the left.'],
          ['The source moves to the right', 'Then the crests would be close together on the right.'],
          ['The waves travel faster to the right', 'The medium sets one speed for all directions.'],
          ['The source is slowing down', 'A steady motion makes this picture.']),
      ],
      revisit:
        'Moving together means a higher frequency, and moving apart means a lower one. The same velocity means no change. More relative speed means a bigger shift. At a constant speed the pitch is constant until the source passes, even though the sound gets louder.',
    },
    {
      id: '14.6a',
      ced: '14.6.A',
      title: 'Interference and Beats',
      minutes: 7,
      summary:
        'Waves pass through each other. While they overlap, add their displacements. Two close frequencies make beats.',
      body: String.raw`### Superposition
Waves don't bounce off each other. They pass **through** each other and keep their shapes. While they overlap, the displacement at each point is the **sum** of the two. This is **superposition**.

| Displacements | Name | Result |
|---|---|---|
| same direction | **constructive** interference | larger |
| opposite directions | **destructive** interference | smaller |

Keep the signs when you add. A pulse of $+3$ cm and one of $-1$ cm make $+2$ cm.

**Watch out:** destructive interference doesn't destroy a pulse. The string can be flat for an instant, and then both pulses come out again.

### Beats
Play two notes with slightly different frequencies. Sometimes the waves are in step, and the sound is loud. Then they drift out of step, and the sound is soft. You hear a steady **loud, soft, loud, soft**. Those are **beats**.

$$f_{\text{beat}} = |f_1 - f_2|$$

The beat frequency tells you **how far apart** the notes are. It doesn't tell you **which one is higher**. Change one of them and listen again to find out.

### See beats on a graph
Drag $f$ closer to 10 Hz. The beats get slower. At 10 Hz they disappear.`
        + '\n\n' + graph({
          title: 'A 10 Hz wave plus a wave of frequency f',
          x: [0, 1], y: [-2.5, 2.5], xLabel: 't (s)', yLabel: 'sum',
          curves: [{ expr: 'cos(20*pi*x) + cos(2*pi*f*x)', label: 'sum of the two waves' }],
          params: { f: { min: 6, max: 14, value: 13, step: 1, label: 'frequency f (Hz)' } },
        })
        + '\n\n' + steps({
          title: 'A string and a 440 Hz fork make 5 beats per second. Tighten the string and it is 2. Find its frequency now.',
          steps: [
            { title: 'Two choices at first', body: String.raw`The string is 5 Hz away from 440 Hz, so it is at 435 Hz or 445 Hz.` },
            { title: 'Use the change', body: 'Tightening the string raises its wave speed, so its frequency goes up. The beats got slower, so it moved **closer** to 440 Hz. It must have started below, at 435 Hz.' },
            { title: 'Now', body: String.raw`It is 2 Hz below the fork: $440 - 2 = 438$ Hz.` },
          ],
          answer: '438 Hz. Tighten it a little more, until the beats stop.',
        }),
      blocks: [
        sim('pulse-lab', 'overlap'),
        sort('Constructive or destructive interference?', ['Constructive', 'Destructive'],
          ['A crest meets a crest.', 'Constructive', 'Both displacements are up.'],
          ['A trough meets a trough.', 'Constructive', 'Both are down, so the trough gets deeper.'],
          ['A 3 cm crest meets a 1 cm trough.', 'Destructive', 'The sum is 2 cm, smaller than the crest was.'],
          ['A crest meets a trough of the same size.', 'Destructive', 'For an instant, the sum is zero.'],
          ['The loud part of a beat', 'Constructive', 'The two sounds are in step.']),
      ],
      precheck: ask('A +4 cm pulse and a −3 cm pulse meet on a string. What is the displacement when they fully overlap?',
        ['+1 cm', 'Add them with their signs.'],
        ['+7 cm', 'One of them is negative.'],
        ['−1 cm', 'The positive pulse is larger.'],
        ['0 cm', 'They would need equal sizes to cancel.']),
      checkpoints: [
        ask('Two pulses with the same shape, one up and one down, move toward each other. For an instant the string is flat. What happens next?',
          ['Both pulses come out and keep going', 'They pass through each other with their energy.'],
          ['The string stays flat', 'Energy isn’t lost. The string is still moving at that instant.'],
          ['Both pulses bounce back', 'Waves pass through each other.'],
          ['Only the upward pulse is left', 'Nothing removes the other one.']),
        ask('A 512 Hz fork and a second fork make 3 beats each second. What could the second frequency be?',
          ['509 Hz or 515 Hz', 'The beats give only the size of the difference.'],
          ['515 Hz only', 'It could also be lower.'],
          ['3 Hz', 'That is the beat frequency.'],
          ['1,536 Hz', 'That multiplies by 3. Beats come from a difference.']),
      ],
      revisit:
        'Add displacements with their signs while waves overlap. The same direction is constructive, and opposite directions are destructive. The waves then go on unchanged. The beat frequency is the difference between the two frequencies, and it doesn’t say which is higher.',
    },
    {
      id: '14.6b',
      ced: '14.6.B',
      title: 'Standing Waves',
      minutes: 8,
      summary:
        'A wave and its reflection can make a pattern that stays in place. Only certain wavelengths fit, and the ends decide which.',
      body: String.raw`### Nodes and antinodes
When waves travel both ways in a limited space, they can add up to a **standing wave**.

- A **node** never moves.
- An **antinode** moves the most.

Neighboring nodes are **half a wavelength** apart. From a node to the next antinode is a **quarter** of a wavelength.

### The ends decide what fits
| End | It must be a |
|---|---|
| String tied down | node |
| String with a loose end | antinode |
| Closed end of a pipe | node (the air can't move) |
| Open end of a pipe | antinode |

### Both ends the same
This covers a string fixed at both ends and a pipe open at both ends. A whole number of **half** wavelengths fits in the length $L$:

$$\lambda_n = \frac{2L}{n} \qquad n = 1, 2, 3, \ldots$$

The longest wavelength ($n = 1$) is the **first harmonic**, or fundamental. The frequencies are 1, 2, 3… times $f_1$.

### One node and one antinode
This covers a pipe closed at one end. Only an **odd** number of **quarter** wavelengths fits:

$$\lambda_n = \frac{4L}{n} \qquad n = 1, 3, 5, \ldots$$

There are **no even harmonics**.

Don't memorize these two. **Draw** the pattern, count the quarter wavelengths, and set them equal to $L$. Then use $f = v/\lambda$.

### Try it
Step through the harmonics of a string. Then switch to the pipe with one closed end and find out which numbers are missing.`
        + '\n\n' + steps({
          title: 'A pipe is 0.85 m long and closed at one end. Sound travels at 340 m/s. Find the three lowest frequencies.',
          steps: [
            { title: 'Draw the longest wave that fits', body: String.raw`There is a node at the closed end and an antinode at the open end. That is one quarter of a wavelength: $L = \lambda/4$.` },
            { title: 'First harmonic', body: String.raw`$\lambda = 4(0.85) = 3.4$ m, and $f_1 = \frac{340}{3.4} = 100$ Hz.` },
            { title: 'Only odd harmonics', body: String.raw`$f_3 = 3(100) = 300$ Hz and $f_5 = 5(100) = 500$ Hz.` },
          ],
          answer: '100 Hz, 300 Hz and 500 Hz. Open the closed end, and the lowest one becomes 200 Hz.',
        }),
      blocks: [
        sim('standing-wave-lab', 'string'),
        sort('Is this place a node or an antinode?', ['Node', 'Antinode'],
          ['The end of a guitar string, where it is tied down', 'Node', 'It can’t move.'],
          ['The middle of a string in its first harmonic', 'Antinode', 'It is halfway between the two nodes.'],
          ['The middle of a string in its second harmonic', 'Node', 'The string moves in two halves.'],
          ['The open end of a pipe', 'Antinode', 'The air is free to move there.'],
          ['The closed end of a pipe', 'Node', 'The wall stops the air from moving.']),
      ],
      precheck: ask('A string is 1.2 m long and fixed at both ends. What is the longest wavelength of a standing wave on it?',
        ['2.4 m', 'Half a wavelength fits in the length.'],
        ['1.2 m', 'That is the second harmonic.'],
        ['4.8 m', 'A quarter wavelength fits only when one end is an antinode.'],
        ['0.60 m', 'That is the fourth harmonic.']),
      checkpoints: [
        ask('The lowest frequency of a pipe closed at one end is 150 Hz. What is the next frequency that makes a standing wave in it?',
          ['450 Hz', 'Only odd harmonics fit, so the next one is 3 × 150 Hz.'],
          ['300 Hz', 'That is the second harmonic, which needs two matching ends.'],
          ['600 Hz', 'That is the fourth harmonic, which is even.'],
          ['75 Hz', 'Nothing is lower than the first harmonic.']),
        ask('A string fixed at both ends has 4 nodes, counting the ends. It is 0.60 m long. What is the wavelength?',
          ['0.40 m', 'Four nodes make 3 half wavelengths, each 0.20 m long.'],
          ['0.20 m', 'That is the distance between nodes, half a wavelength.'],
          ['0.30 m', 'That uses 4 half wavelengths. Count the spaces, not the nodes.'],
          ['0.60 m', 'That is the second harmonic, with 3 nodes.']),
      ],
      revisit:
        'Nodes stay still and antinodes move the most. Nodes are half a wavelength apart. Fixed and closed ends are nodes, and open and loose ends are antinodes. If the two ends match, every harmonic fits. If they don’t, only odd harmonics fit. Draw it and count quarters.',
    },
    {
      id: '14.7',
      ced: '14.7.A',
      title: 'Diffraction Through One Slit',
      minutes: 7,
      summary:
        'A wave spreads when it passes through an opening about as wide as its wavelength. Light through one narrow slit makes a wide bright band with dark bands on both sides.',
      body: String.raw`### Waves spread
**Diffraction** is the spreading of a wave around an edge or through an opening. It is strongest when the opening is **about the size of the wavelength**.

That is why you can hear someone around a corner but not see them. Sound waves are about as long as a door is wide. Light waves are more than a million times shorter.

### One slit
Shine light of one color through a slit of width $a$. On a screen a distance $L$ away, you see a **wide bright band** in the middle, with narrower and dimmer bands on both sides.

The pattern comes from interference. Light from different parts of the slit travels different distances. The **path length difference** between the two edges is:

$$\Delta D = a\sin\theta$$

When this is a **whole number of wavelengths**, the light from the slit cancels. So whole numbers give **dark** bands.

For angles under about 10°, $\sin\theta$ is close to $y/L$. The dark bands are at:

$$a\left(\frac{y_{\min}}{L}\right) = m\lambda \qquad m = 1, 2, 3, \ldots$$

Here $y_{\min}$ is measured from the **middle** of the pattern. There is no dark band for $m = 0$, because the middle is the brightest place.

### Reading the pattern
- A **narrower** slit makes a **wider** pattern.
- A longer wavelength makes a wider pattern, so red spreads more than blue.
- The middle band goes from $m = 1$ on one side to $m = 1$ on the other. It is **twice** $y_1$ wide.

A round hole makes rings instead of bands. The pattern depends on the shape of the opening.

### Try it
Move the point until the path difference is exactly 1 wavelength. Then make the slit narrower.`
        + '\n\n' + steps({
          title: 'Light of 600 nm passes through a slit 0.20 mm wide. The screen is 2.0 m away. How wide is the middle bright band?',
          steps: [
            { title: 'Use the first dark band', body: String.raw`$y_1 = \frac{(1)\lambda L}{a}$` },
            { title: 'Put in meters', body: String.raw`$y_1 = \frac{(600 \times 10^{-9})(2.0)}{0.20 \times 10^{-3}} = 6.0 \times 10^{-3}$ m` },
            { title: 'Double it', body: 'The band reaches 6.0 mm to each side of the middle.' },
          ],
          answer: '12 mm. The angle is about 0.2°, so the small-angle formula is fine.',
        }),
      blocks: [
        sim('slit-lab', 'single'),
        sort('What happens to the single-slit pattern?', ['Gets wider', 'Gets narrower', 'Same width'],
          ['Make the slit narrower.', 'Gets wider', 'a is in the denominator of λL/a.'],
          ['Change red light to blue light.', 'Gets narrower', 'Blue has a shorter wavelength.'],
          ['Move the screen farther away.', 'Gets wider', 'The light has more room to spread.'],
          ['Use a brighter lamp of the same color.', 'Same width', 'Brightness isn’t in the formula.'],
          ['Put everything under water.', 'Gets narrower', 'Light is slower in water, so its wavelength is shorter.']),
      ],
      precheck: ask('You make a slit narrower. What happens to the light on the screen?',
        ['It spreads out more', 'Diffraction is stronger when the slit is closer to the size of the wavelength.'],
        ['It makes a narrower band', 'That is what rays alone would do.'],
        ['It keeps the same pattern', 'The width of the slit sets the pattern.'],
        ['It changes color', 'The wavelength stays the same.']),
      checkpoints: [
        ask('Light of 500 nm passes through a slit 0.10 mm wide. The screen is 2.0 m away. How wide is the middle bright band?',
          ['20 mm', 'y₁ = 10 mm on each side.'],
          ['10 mm', 'That is only from the middle to the first dark band.'],
          ['5.0 mm', 'That is half the distance to the first dark band.'],
          ['40 mm', 'That is the distance between the two second dark bands.']),
        ask('For a single slit, the path difference between the two edges is exactly one wavelength at some point on the screen. What do you see there?',
          ['A dark band', 'Each part of one half of the slit cancels a part of the other half.'],
          ['A bright band, because the waves are in step', 'That works for two slits. Here you must count all the light in between.'],
          ['The brightest point of the pattern', 'That is in the middle, where the path difference is zero.'],
          ['Half of the largest brightness', 'The light cancels completely.']),
      ],
      revisit:
        'Waves spread most when the opening is about one wavelength wide. For one slit, whole numbers of wavelengths mean dark. Distances are measured from the middle. A narrower slit, a longer wavelength or a farther screen gives a wider pattern. The middle band is twice as wide as the distance to the first dark band.',
    },
    {
      id: '14.8a',
      ced: '14.8.A.1–3',
      title: 'Double-Slit Interference',
      minutes: 7,
      summary:
        'Light from two slits makes evenly spaced bright and dark bands. A bright band means the paths differ by a whole number of wavelengths.',
      body: String.raw`### Young's experiment
Shine light of one color on two narrow slits a distance $d$ apart. If light were a stream of particles, you might expect two bright lines. Instead you see **many evenly spaced bands**.

Thomas Young saw this around 1801. Interference is something only waves do, so it showed that **light has wave properties**.

### Bright or dark
Compare the paths from the two slits to one point on the screen:

$$\Delta D = d\sin\theta$$

| Path difference | The waves arrive | You see |
|---|---|---|
| $0, \lambda, 2\lambda, \ldots$ | in step | **bright** |
| $\frac{1}{2}\lambda, \frac{3}{2}\lambda, \ldots$ | exactly out of step | **dark** |

For angles under about 10°, the bright bands are at:

$$d\left(\frac{y_{\max}}{L}\right) = m\lambda \qquad m = 0, 1, 2, \ldots$$

So the distance from one bright band to the next is $\lambda L/d$.

**Watch out:** the equation looks like the one for a single slit, but the meaning is the **opposite**. With $a$, whole numbers are dark. With $d$, whole numbers are bright.

### Two patterns at once
Each slit also diffracts light by itself. So the bands aren't equally bright. They sit inside the wide single-slit pattern, which acts as an **envelope**. The slit **separation** $d$ sets the spacing of the bands. The slit **width** $a$ sets the envelope.

### In the lab
To measure a wavelength, record $y$ for several bright bands, and plot $y$ against $m$. The slope is $\lambda L/d$.

### Try it
Move the point to the third bright band. The path difference is 3 wavelengths. Then put the slits closer together.`
        + '\n\n' + steps({
          title: 'Slits 0.25 mm apart put the third bright band 12 mm from the middle, 2.0 m away. Find the wavelength.',
          steps: [
            { title: 'Count the order', body: 'The middle band is m = 0, so the third band to the side is m = 3.' },
            { title: 'Solve for the wavelength', body: String.raw`$\lambda = \frac{d\,y}{mL}$` },
            { title: 'Put in meters', body: String.raw`$\lambda = \frac{(0.25 \times 10^{-3})(0.012)}{(3)(2.0)} = 5.0 \times 10^{-7}$ m` },
          ],
          answer: '500 nm, which is green light. Measuring to the third band is more accurate than measuring to the first.',
        }),
      blocks: [sim('slit-lab', 'double')],
      precheck: ask('At a point on the screen, light from one slit travels 1.5 wavelengths farther than light from the other. What do you see there?',
        ['A dark band', 'A crest from one slit meets a trough from the other.'],
        ['A bright band', 'That needs a whole number of wavelengths.'],
        ['The middle bright band', 'There the paths are equal.'],
        ['White light', 'With one color, you see that color or darkness.']),
      checkpoints: [
        ask('You replace two slits with a pair that is half as far apart. What happens to the distance between bright bands?',
          ['It doubles', 'The spacing is λL/d, and d was halved.'],
          ['It is halved', 'd is in the denominator.'],
          ['It doesn’t change', 'The separation sets the spacing.'],
          ['It becomes 4 times as large', 'd isn’t squared.']),
        ask('Why did Young’s experiment support the idea that light is a wave?',
          ['Light from two slits cancelled at some places', 'Only waves can add up to nothing.'],
          ['Light traveled in straight lines through the slits', 'Particles would do that too.'],
          ['Light made one bright line behind each slit', 'That is what particles would do, and it isn’t what he saw.'],
          ['Light slowed down in the slits', 'There was nothing to slow it, and he didn’t measure that.']),
      ],
      revisit:
        'For two slits, a path difference of a whole number of wavelengths is bright, and a half number is dark. The spacing is wavelength times screen distance over slit separation. The separation sets the spacing, and the slit width sets the envelope. Interference is evidence that light is a wave.',
    },
    {
      id: '14.8b',
      ced: '14.8.A.4–5',
      title: 'Diffraction Gratings',
      minutes: 5,
      summary:
        'A grating has thousands of evenly spaced slits. It makes thin, bright lines, and it spreads white light into rainbows with red on the outside.',
      body: String.raw`### Many slits
A **diffraction grating** is a set of many parallel slits with equal spacing $d$. Each neighboring pair works like a double slit, so the bright places follow the same rule:

$$d\sin\theta = m\lambda$$

With thousands of slits, the light adds up **only** at those angles. Everywhere else it cancels. So the bright lines are **thin, bright and far apart**.

### Finding d
A grating is usually labeled with its lines per millimeter. Take one over that number. With 500 lines per mm, $d = \frac{1}{500}$ mm $= 2.0 \times 10^{-6}$ m.

The angles are often larger than 10°. Then you must use $\sin\theta$, not $y/L$.

### White light
White light contains all the colors.

- **In the middle** ($m = 0$), the path difference is zero for every color. They all add up there, so the middle is **white**.
- **At higher orders**, a longer wavelength needs a larger angle. So each order is a rainbow, with **violet closest** to the middle and **red farthest**.

**Watch out:** this is the opposite of a prism, which bends violet the most.

### Try it
Start with one color and add lines per millimeter. Then switch to white light.`
        + '\n\n' + steps({
          title: '500 nm light hits a grating with 500 lines per mm. Find the first angle and the number of orders.',
          steps: [
            { title: 'Find d', body: String.raw`$d = \frac{1 \text{ mm}}{500} = 2.0 \times 10^{-6}$ m` },
            { title: 'First order', body: String.raw`$\sin\theta = \frac{(1)(500 \times 10^{-9})}{2.0 \times 10^{-6}} = 0.25$, so $\theta = 14.5°$.` },
            { title: 'Largest order', body: String.raw`$\sin\theta$ can't be more than 1, so $m \le \frac{d}{\lambda} = 4$. The fourth order would leave at exactly 90° and never reach a screen.` },
          ],
          answer: '14.5°. You can see three orders on each side of the middle.',
        }),
      blocks: [
        sim('slit-lab', 'grating'),
        sort('Which opening makes this pattern?', ['One slit', 'Two slits', 'Grating'],
          ['The middle band is twice as wide as the others.', 'One slit', 'It reaches from the first dark band on one side to the first on the other.'],
          ['Thin bright lines with wide dark spaces between them', 'Grating', 'Thousands of slits cancel almost everywhere.'],
          ['Evenly spaced bands inside a wider envelope', 'Two slits', 'Interference sets the bands, and diffraction sets the envelope.'],
          ['A dark band where the path difference across the opening is one wavelength', 'One slit', 'Whole numbers are dark only for one slit.'],
          ['Clear, separate lines at angles of 14°, 30° and 49°', 'Grating', 'Large angles come from very small spacing.']),
      ],
      precheck: ask('White light shines through a diffraction grating. What color is the bright line in the middle?',
        ['White', 'The path difference is zero for every color, so all of them add up.'],
        ['Red', 'Red is on the outside of each rainbow.'],
        ['Violet', 'Violet is on the inside of each rainbow, but not in the middle.'],
        ['Dark', 'The middle is always bright for a grating.']),
      checkpoints: [
        ask('In the first-order rainbow of a grating, which color is farthest from the middle, and why?',
          ['Red, because it has the longest wavelength', 'sin θ = λ/d grows with the wavelength.'],
          ['Violet, because it has the highest frequency', 'A high frequency means a short wavelength and a small angle.'],
          ['Violet, because it bends the most', 'That is true for a prism, not a grating.'],
          ['Green, because it is in the middle of the spectrum', 'The order of the colors follows the wavelength.']),
        ask('Two slits and a grating have the same spacing d. How do their patterns for one color compare?',
          ['The bright places are at the same angles, but the grating’s are thinner', 'The same rule sets the angles, and more slits make the lines sharper.'],
          ['The grating’s bright places are at larger angles', 'The angles depend on d and λ only.'],
          ['The grating’s bright places are wider', 'More slits make them thinner.'],
          ['The grating makes no dark places', 'It is dark almost everywhere.']),
      ],
      revisit:
        'A grating follows the same rule as two slits, but its lines are thin and bright. Find d as one over the lines per meter, and use sine for large angles. With white light, the middle is white, violet is closest to it, and red is farthest.',
    },
    {
      id: '14.9',
      ced: '14.9.A',
      title: 'Thin-Film Interference',
      minutes: 8,
      summary:
        'Light reflects from the top and the bottom of a thin film. The two reflections interfere. Count the inversions first, and then the extra path.',
      body: String.raw`### Two reflections
Light hits a soap film. Some of it reflects from the **top** surface. Some goes in, reflects from the **bottom** surface and comes back out. These two rays overlap and **interfere**.

Whether they are in step depends on two things.

### 1. Inversions
| The ray reflects from a medium with | Phase change |
|---|---|
| a **higher** index $n$ | 180° (inverted) |
| a **lower** index $n$ | none |

A ray that goes **through** a surface never changes phase.

### 2. The extra path
For light straight down on a film of thickness $t$, the second ray travels an extra $2t$. It does this **inside the film**, where the wavelength is shorter:

$$\lambda_{\text{film}} = \frac{\lambda}{n}$$

### Put them together
Measure $2t$ in wavelengths of the film:

| Inversions | Whole (1, 2, 3…) | Half (½, 1½, 2½…) |
|---|---|---|
| **None or two** | bright | dark |
| **One** | dark | bright |

One inversion **swaps** the usual rule.

### Where you see it
- **Soap bubbles and oil:** the thickness changes from place to place, so different colors are bright in different places. The angle of the light matters too.
- **Antireflection coatings:** a coating has an index between those of air and glass, so both reflections are inverted. The thinnest one is a **quarter** of the wavelength in the coating. Then $2t$ is half a wavelength, and the reflections cancel.

On the exam, calculations use only light that arrives straight on.

### Try it
Use the soap film. Lower the thickness to zero. It turns black, because one ray is inverted and the other isn't. Then try the coating on glass.`
        + '\n\n' + steps({
          title: 'A soap film (n = 1.33) is in air. What is the thinnest film that strongly reflects light of 532 nm?',
          steps: [
            { title: 'Count the inversions', body: 'Air to soap: the index goes up, so the ray is inverted. Soap to air: the index goes down, so it isn’t. That is **one** inversion.' },
            { title: 'Wavelength in the film', body: String.raw`$\lambda_{\text{film}} = \frac{532}{1.33} = 400$ nm` },
            { title: 'Pick the rule', body: String.raw`With one inversion, the film is bright when $2t = \frac{1}{2}\lambda_{\text{film}} = 200$ nm.` },
          ],
          answer: 't = 100 nm. Next come 300 nm and 500 nm.',
        }),
      blocks: [
        sim('film-lab', 'soap'),
        sort('How many of the two reflections are inverted?', ['None', 'One', 'Both'],
          ['A soap film (1.33) in air (1.00)', 'One', 'Only the top one. The bottom goes from 1.33 to 1.00.'],
          ['A coating (1.38) on glass (1.50), in air', 'Both', 'The index goes up at each surface.'],
          ['Oil (1.45) on water (1.33), in air', 'One', 'Water has a lower index than this oil.'],
          ['A thin gap of air (1.00) between two glass plates (1.50)', 'One', 'Only the bottom one, where air meets glass.'],
          ['Water (1.33) under glass (1.50), with air below the water, and light from above', 'None', 'The index goes down at each surface.']),
      ],
      precheck: ask('Light in air (n = 1.00) reflects from the surface of glass (n = 1.50). What happens to the reflected wave?',
        ['It is inverted', 'The glass has a higher index, so the phase changes by 180°.'],
        ['Its phase doesn’t change', 'That happens when the second medium has a lower index.'],
        ['Its frequency goes down', 'Reflection doesn’t change the frequency.'],
        ['Its wavelength gets shorter', 'The reflected wave is still in air.']),
      checkpoints: [
        ask('A coating with n = 1.25 is put on glass with n = 1.50. What is the thinnest coating that stops the reflection of 600 nm light?',
          ['120 nm', 'λ in the coating is 480 nm, and a quarter of that is 120 nm.'],
          ['150 nm', 'That is a quarter of the wavelength in air. The path is inside the coating.'],
          ['240 nm', 'Then 2t is a whole wavelength, and the reflection is bright.'],
          ['100 nm', 'That uses the index of the glass instead of the coating.']),
        ask('A soap film gets thinner until it is much thinner than the wavelength of light. Why does it look black just before it breaks?',
          ['One reflection is inverted, and there is almost no extra path', 'The two rays are half a wavelength out of step, so they cancel.'],
          ['It is too thin to reflect any light', 'Both surfaces still reflect. The reflections cancel.'],
          ['Both reflections are inverted, so they cancel', 'Two inversions would put the rays back in step.'],
          ['The film absorbs all the light', 'Most of the light goes through.']),
      ],
      revisit:
        'Count the inversions: a ray is inverted when it reflects from a higher index. The extra path is twice the thickness, measured in wavelengths inside the film. With one inversion, half numbers are bright and whole numbers are dark. With none or two, it is the other way around. The thinnest antireflection coating is a quarter wavelength.',
    },
  ],
};

export default pack;
