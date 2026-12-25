/**
 * AP Music Theory Unit 3: Music Fundamentals III (Triads and Seventh Chords) — study pack.
 *
 * Written against the AP Music Theory CED effective Fall 2026 (topics 3.1–3.5;
 * 3.3 is split into inversions and figured bass). The CED gives no unit
 * weighting. Voice leading and harmonic function belong to Unit 4, so this
 * unit stops at naming, spelling and realizing chords.
 *
 * Two Apex audio simulations (Web Audio, no files): chord-lab (qualities,
 * sevenths, chords in a key, figured bass) and chord-ear-lab (name the quality
 * by ear). The textbook map lists no intelligent textbook for this course.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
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
  slug: 'ap-music-theory/unit-3',
  subject: 'AP Music Theory',
  unit: 'Unit 3: Music Fundamentals III (Triads and Seventh Chords)',
  examWeight: 'no unit weighting (chords are used in most of the exam)',
  intro:
    'Stack notes in thirds and you get chords. This unit teaches you to spell them, name them, hear them and read the number codes that say which note is in the bass. ' +
    'Everything in the harmony units builds on this. Several activities play sound, so use headphones if you can.',
  sections: [
    {
      id: '3.1',
      ced: 'PIT-1.O',
      title: 'Four Kinds of Triad',
      minutes: 7,
      summary:
        'A triad is three notes stacked in thirds: root, third and fifth. The sizes of the thirds make it major, minor, diminished or augmented.',
      body: String.raw`### What a chord is
A **chord** is three or more pitches heard together. An **arpeggio**, where the notes come one after another, still counts as a chord.

A **triad** has three different pitches stacked in thirds, on neighboring lines or neighboring spaces.

- **Root:** the note the chord is built on
- **Third:** a third above the root
- **Fifth:** a fifth above the root

### The four qualities
| Quality | Half steps above the root | On C |
|---|---|---|
| **Major** (M) | 4, 7 | C E G |
| **Minor** (m) | 3, 7 | C E♭ G |
| **Diminished** (° or d) | 3, 6 | C E♭ G♭ |
| **Augmented** (+ or A) | 4, 8 | C E G♯ |

Major and minor share a **perfect fifth**. Diminished has a **diminished** fifth, and augmented has an **augmented** fifth.

### Spell it in thirds
Always write **every other letter** first: F, A, C. Then fix the sizes with accidentals. F♯ minor is F♯ A C♯. Writing F♯ A D♭ sounds the same, but it isn't a triad on paper.

### Hear it
1. Listen to the **bottom third**. Is it major or minor?
2. Listen to the **outer notes**. Is the fifth steady (perfect), squeezed (diminished) or stretched (augmented)?

${steps({
        title: 'Spell a diminished triad on G♯.',
        steps: [
          { title: 'Every other letter', body: 'From G, the letters are G B D.' },
          { title: 'Find the third', body: 'A minor third is 3 half steps. G♯ up 3 half steps is B.' },
          { title: 'Find the fifth', body: 'A diminished fifth is 6 half steps. G♯ up 6 half steps is D.' },
        ],
        answer: 'G♯ B D. Both notes above the root are natural.',
      })}`,
      blocks: [sim('chord-lab', 'quality'), sim('chord-ear-lab', 'triads')],
      precheck: ask('Which three notes form a triad when you stack them in thirds?',
        ['D F A', 'The letters skip one each time: D (E) F (G) A.'],
        ['D E F', 'These are neighbors, so they are seconds apart.'],
        ['D G C', 'These are fourths apart.'],
        ['D F B', 'F to B is a fourth. The stack in thirds would start on B.']),
      checkpoints: [
        ask('What is the quality of the triad B♭ D F♯?',
          ['Augmented', 'B♭ to D is 4 half steps, and B♭ to F♯ is 8.'],
          ['Major', 'The fifth would have to be F natural, 7 half steps up.'],
          ['Diminished', 'That would need a minor third and a small fifth: B♭ D♭ F♭.'],
          ['Minor', 'The third would have to be D♭.']),
        ask('You hear a minor third on the bottom and a tritone between the outer notes. Which triad is it?',
          ['Diminished', 'Two minor thirds add up to 6 half steps, a tritone.'],
          ['Minor', 'A minor triad has a perfect fifth between its outer notes.'],
          ['Augmented', 'It starts with a major third, and its outer notes are 8 half steps apart.'],
          ['Major', 'It starts with a major third.']),
      ],
      revisit:
        'Half steps above the root: major 4, 7; minor 3, 7; diminished 3, 6; augmented 4, 8. Write every other letter first, then add accidentals. By ear: bottom third, then outer notes.',
    },
    {
      id: '3.2',
      ced: 'PIT-2.A.1',
      title: 'Roman Numerals: Chords in a Key',
      minutes: 7,
      summary:
        'Each scale degree of a key has its own chord. The Roman numeral gives the scale degree of the root, and its form shows the quality.',
      body: String.raw`### What the numeral says
- **Which number:** the scale degree of the **root**
- **Uppercase:** major
- **Lowercase:** minor
- **Lowercase with °:** diminished
- **Uppercase with +:** augmented

### Major keys
The pattern is the same in **every** major key:

**I ii iii IV V vi vii°**

So three are major (I, IV, V), three are minor (ii, iii, vi) and one is diminished (vii°).

### Minor keys
Composers usually raise the 7th scale degree in the chords on 5 and 7, so that they pull toward the tonic:

**i ii° III iv V VI vii°**

| In A minor | Notes | Raised note |
|---|---|---|
| **V** | E G♯ B | G♯ |
| **vii°** | G♯ B D | G♯ |
| **III** | C E G | none |

Without the raised note you get **v** (minor) and **VII** (major, built on G).

### Names for the degrees
| Degree | Name |
|---|---|
| 1 | tonic |
| 2 | supertonic |
| 3 | mediant |
| 4 | subdominant |
| 5 | dominant |
| 6 | submediant |
| 7 | leading tone |

So "the supertonic triad" and "ii" are the same chord in a major key.

${steps({
        title: 'What is the Roman numeral of F♯ A C♯ in D major?',
        steps: [
          { title: 'Find the root', body: 'The notes are already in thirds, so the root is F♯.' },
          { title: 'Find its scale degree', body: 'D is 1, E is 2, F♯ is 3.' },
          { title: 'Find the quality', body: 'F♯ to A is 3 half steps and F♯ to C♯ is 7. It is minor, so use lowercase.' },
        ],
        answer: 'iii',
      })}`,
      blocks: [
        sim('chord-lab', 'key'),
        sort('What quality is this triad in a major key?', ['Major', 'Minor', 'Diminished'],
          ['The triad on scale degree 4', 'Major', 'This is IV.'],
          ['The triad on scale degree 2', 'Minor', 'This is ii.'],
          ['The triad on scale degree 7', 'Diminished', 'This is vii°, the only diminished one.'],
          ['The triad on scale degree 6', 'Minor', 'This is vi.'],
          ['The triad on scale degree 5', 'Major', 'This is V.'],
          ['The triad on scale degree 3', 'Minor', 'This is iii.']),
      ],
      precheck: ask('What does a lowercase Roman numeral with no other symbol mean?',
        ['A minor triad', 'Lowercase shows a minor third above the root.'],
        ['A major triad', 'Major triads use uppercase.'],
        ['A soft chord', 'Roman numerals don’t show loudness.'],
        ['A diminished triad', 'That is lowercase with a ° sign.']),
      checkpoints: [
        ask('Which notes make the V chord in C minor, as composers usually write it?',
          ['G B D', 'The 7th scale degree is raised from B♭ to B.'],
          ['G B♭ D', 'This is v, without the raised leading tone.'],
          ['G♯ B D', 'This is vii° in A minor.'],
          ['F A♭ C', 'This is iv in C minor.']),
        ask('Where is the triad C♯ E G♯ the vi chord?',
          ['E major', 'C♯ is scale degree 6 in E major, and the triad is minor.'],
          ['A major', 'C♯ is scale degree 3 there, so it is iii.'],
          ['B major', 'C♯ is scale degree 2 there, so it is ii.'],
          ['C♯ minor', 'It is the tonic there, i.']),
      ],
      revisit:
        'Major: I ii iii IV V vi vii°. Minor with the raised 7th: i ii° III iv V VI vii°. Number = root’s scale degree; upper = major, lower = minor, ° = diminished, + = augmented.',
    },
    {
      id: '3.3a',
      ced: 'PIT-2.A.2',
      title: 'Inversions of Triads',
      minutes: 6,
      summary:
        'The lowest note decides the inversion. Root in the bass is root position, third in the bass is first inversion, and fifth in the bass is second inversion.',
      body: String.raw`### Look at the bass
| Bass note | Position | Figures |
|---|---|---|
| **Root** | Root position | none |
| **Third** | First inversion | 6 |
| **Fifth** | Second inversion | 6 over 4 |

Only the **bass** matters. The order of the upper notes doesn't change the inversion, and neither do doubled notes.

### Where the figures come from
The figures count **intervals above the bass**. Take C major with E in the bass:
- E up to G is a **3rd**
- E up to C is a **6th**

The full label is 6 over 3. Musicians drop the 3, so you write **6**. With G in the bass, C is a **4th** above and E is a **6th** above: 6 over 4.

Add the figures to the numeral. In C major, the three positions of the tonic chord are:

$$\text{I} \qquad \text{I}^6 \qquad \text{I}^6_4$$

### Find the root of any chord
1. List the letters, and ignore repeats.
2. Rearrange them until they skip one letter each time.
3. The bottom of that stack is the **root**.

### Lead sheets
Pop and jazz charts use letters. **Cm** is a C minor triad. **C/E** is C major with E in the bass.

${steps({
        title: 'From the bass up: B, D, G, D. The key is G major. Name the chord.',
        steps: [
          { title: 'List the letters', body: 'B, D and G.' },
          { title: 'Stack in thirds', body: 'G B D skips one letter each time, so the root is G.' },
          { title: 'Numeral', body: 'G is scale degree 1, and G B D is major: I.' },
          { title: 'Inversion', body: 'The bass is B, the third of the chord. That is first inversion, figure 6.' },
        ],
        answer: '$\\text{I}^6$',
      })}`,
      blocks: [
        sort('Which position is it? The first note is the bass.', ['Root position', 'First inversion', 'Second inversion'],
          ['A, F, C', 'First inversion', 'F A C has its third, A, in the bass.'],
          ['D, B, G', 'Second inversion', 'G B D has its fifth, D, in the bass.'],
          ['E, B, G', 'Root position', 'E G B has its root in the bass. The order above it doesn’t matter.'],
          ['F♯, D, A', 'First inversion', 'D F♯ A has its third, F♯, in the bass.'],
          ['A, D, F', 'Second inversion', 'D F A has its fifth, A, in the bass.']),
      ],
      precheck: ask('What decides whether a chord is inverted?',
        ['Which chord member is in the bass', 'The lowest note is the only thing that counts.'],
        ['Which note is on top', 'The top note doesn’t matter for this.'],
        ['How many notes are doubled', 'Doubling doesn’t change the inversion.'],
        ['Whether the chord is major or minor', 'Any quality can be inverted.']),
      checkpoints: [
        ask('A chord in F major has E in the bass, with G and C above. What is it?',
          ['$\\text{V}^6$', 'C E G is V in F major, and its third is in the bass.'],
          ['$\\text{V}^6_4$', 'That needs the fifth, G, in the bass.'],
          ['$\\text{I}^6$', 'The I chord in F major is F A C.'],
          ['$\\text{vii}^\\circ$', 'That chord is E G B♭. This one has C.']),
        ask('Why does second inversion have the figures 6 over 4?',
          ['The other two notes are a 6th and a 4th above the bass', 'Figures count intervals from the bass note.'],
          ['It uses scale degrees 6 and 4', 'Figures are intervals, not scale degrees.'],
          ['It is in 6/4 time', 'Figures have nothing to do with meter.'],
          ['It has six notes, and four are doubled', 'Figures don’t count notes.']),
      ],
      revisit:
        'Bass note decides: root = no figures, third = 6, fifth = 6 over 4. Figures are intervals above the bass. Restack in thirds to find the root. C/E means C major over E.',
    },
    {
      id: '3.3b',
      ced: 'PIT-2.B',
      title: 'Figured Bass',
      minutes: 7,
      summary:
        'In figured bass you get only a bass note and numbers. The numbers are intervals above the bass, so they tell you the whole chord.',
      body: String.raw`### Musical shorthand
In the 1700s, keyboard players often read a bass line with numbers under it and filled in the chords. On the exam, you do the same in four voices.

### How to read it
1. Start on the **given bass note**.
2. Count up by the figures, using the **key signature**.
3. Fill in any dropped numbers.
4. Restack in thirds to find the root and the Roman numeral.

| You see | It means | The bass is the |
|---|---|---|
| nothing | 5 over 3 | root |
| **6** | 6 over 3 | third |
| **6 over 4** | 6 over 4 | fifth |

The notes above the bass can go in **any octave**.

### Accidentals
- **An accidental alone** changes the **third** above the bass. A ♯ under the bass note A means **C♯**.
- **A slash or a plus sign** on a number **raises** that note a half step.
- **An accidental next to a number** changes that interval.

In minor keys, these marks usually raise the leading tone.

> **Exam trap:** the numbers count from the **bass**, not from the root. A bass note E with a 6 is a **C** chord, not an E chord.

${steps({
        title: 'In D minor, the bass note is A with a ♯ under it. What is the chord?',
        steps: [
          { title: 'Fill in the numbers', body: 'There is no number, so it is 5 over 3: a third and a fifth above A.' },
          { title: 'Use the key signature', body: 'D minor has B♭ only. The third above A is C and the fifth is E.' },
          { title: 'Apply the accidental', body: 'An accidental alone changes the third, so C becomes C♯.' },
          { title: 'Name it', body: 'A C♯ E is a major triad on scale degree 5.' },
        ],
        answer: 'V, with the leading tone C♯.',
      })}`,
      blocks: [sim('chord-lab', 'bass')],
      precheck: ask('In figured bass, what do the numbers count from?',
        ['The bass note', 'Each number is an interval above it.'],
        ['The root of the chord', 'The root is what you work out at the end.'],
        ['The tonic of the key', 'Roman numerals use the key. Figures don’t.'],
        ['The highest note', 'Figures count upward from the lowest note.']),
      checkpoints: [
        ask('In C major, the bass note is F with the figure 6. Which chord is it?',
          ['$\\text{ii}^6$', 'The notes are F, A and D. Restacked, D F A is ii.'],
          ['$\\text{IV}^6$', 'That would have A in the bass.'],
          ['IV', 'F with no figures would be IV.'],
          ['$\\text{vi}^6_4$', 'That is A C E with E in the bass.']),
        ask('In E minor, the bass note B has a ♯ under it, with no number. Which notes do you write above it?',
          ['D♯ and F♯', 'The accidental raises the third, and F♯ is in the key signature.'],
          ['D and F♯', 'This leaves out the accidental.'],
          ['D and F×', 'An accidental alone changes the third, not the fifth.'],
          ['B♯ and F♯', 'The bass note itself doesn’t change.']),
      ],
      revisit:
        'Count intervals up from the bass in the key signature. Nothing = 5 over 3; 6 = 6 over 3. Accidental alone = the third above the bass. Slash or plus = raise a half step. Restack to find the root.',
    },
    {
      id: '3.4',
      ced: 'PIT-2.C',
      title: 'Seventh Chords',
      minutes: 7,
      summary:
        'Add one more third to a triad and you get a seventh chord. Five qualities are common, and the seventh is a dissonance that wants to move.',
      body: String.raw`### Four notes in thirds
A seventh chord has a root, third, fifth and **seventh**. Its two-part name gives the **triad** first and then the **seventh**.

| Quality | Half steps | On C |
|---|---|---|
| **Major 7th** (MM) | 4, 7, 11 | C E G B |
| **Dominant 7th** (Mm) | 4, 7, 10 | C E G B♭ |
| **Minor 7th** (mm) | 3, 7, 10 | C E♭ G B♭ |
| **Half-diminished** (ø7) | 3, 6, 10 | C E♭ G♭ B♭ |
| **Fully diminished** (°7) | 3, 6, 9 | C E♭ G♭ B♭♭ |

The two diminished types share the same triad. In **half**-diminished the seventh is minor. In **fully** diminished it is diminished, one half step smaller.

### In a key
| Degree | Major key | Minor key, raised 7th |
|---|---|---|
| **1** | major 7th | (rarely used) |
| **2** | minor 7th | half-diminished |
| **4** | major 7th | minor 7th |
| **5** | **dominant 7th** | **dominant 7th** |
| **7** | half-diminished | fully diminished |

In a major key, only the chord on **5** is a dominant 7th. So when you hear or see one, it points straight at the key.

### The seventh is unstable
The seventh is a **chordal dissonance**. It has a natural pull to resolve, usually **down by step**. In Unit 4 this becomes a rule for part writing.

${steps({
        title: 'What is the quality of F♯ A C E?',
        steps: [
          { title: 'The triad', body: 'F♯ to A is 3 half steps and F♯ to C is 6. The triad is diminished.' },
          { title: 'The seventh', body: 'F♯ to E is 10 half steps, a minor seventh.' },
          { title: 'Put them together', body: 'Diminished triad, minor seventh.' },
        ],
        answer: 'Half-diminished. It is viiø7 in G major.',
      })}`,
      blocks: [
        sim('chord-lab', 'sevenths'),
        sim('chord-ear-lab', 'sevenths'),
        sort('Which seventh chord is it?', ['Major 7th', 'Dominant 7th', 'Minor 7th', 'Half-diminished', 'Fully diminished'],
          ['D F♯ A C', 'Dominant 7th', 'Major triad, minor seventh. It is V7 in G.'],
          ['F A C E', 'Major 7th', 'Major triad, major seventh.'],
          ['E G B D', 'Minor 7th', 'Minor triad, minor seventh.'],
          ['B D F A', 'Half-diminished', 'Diminished triad, minor seventh. It is viiø7 in C.'],
          ['G♯ B D F', 'Fully diminished', 'Diminished triad, diminished seventh. It is vii°7 in A minor.']),
      ],
      precheck: ask('What do you add to a triad to make a seventh chord?',
        ['Another third on top', 'Root, third, fifth and then seventh.'],
        ['The root an octave higher', 'That only doubles a note.'],
        ['A note a second above the fifth', 'That makes a sixth above the root.'],
        ['Seven more notes', 'A seventh chord has four different notes.']),
      checkpoints: [
        ask('How is a dominant 7th different from a major 7th chord on the same root?',
          ['Its seventh is a half step lower', 'C E G B♭ compared with C E G B.'],
          ['Its third is a half step lower', 'That changes the triad to minor.'],
          ['It has no fifth', 'Both have a perfect fifth.'],
          ['It is always louder', 'Quality has nothing to do with loudness.']),
        ask('Which is vii°7 in D minor?',
          ['C♯ E G B♭', 'The leading tone is C♯, and C♯ to B♭ is a diminished seventh.'],
          ['C E G B♭', 'This is a dominant 7th on C, without the raised leading tone.'],
          ['C♯ E G B', 'This is half-diminished, and D minor has B♭.'],
          ['D F A C', 'This is a minor 7th chord on the tonic.']),
      ],
      revisit:
        'Triad + seventh: MM 4 7 11, Mm (dominant) 4 7 10, mm 3 7 10, half-dim 3 6 10, fully dim 3 6 9. Only V7 is a dominant 7th in a major key. The seventh pulls down by step.',
    },
    {
      id: '3.5',
      ced: 'PIT-2.D',
      title: 'Seventh Chord Inversions and Figures',
      minutes: 7,
      summary:
        'Seventh chords have a third inversion, with the seventh in the bass. The figures are 7, 6 over 5, 4 over 3, and 4 over 2.',
      body: String.raw`### Four positions
| Bass note | Position | Figures |
|---|---|---|
| **Root** | Root position | 7 |
| **Third** | First inversion | 6 over 5 |
| **Fifth** | Second inversion | 4 over 3 |
| **Seventh** | Third inversion | 4 over 2 (or just 2) |

Here is the dominant 7th in each position:

$$\text{V}^7 \qquad \text{V}^6_5 \qquad \text{V}^4_3 \qquad \text{V}^4_2$$

### A way to remember them
Read the numbers in order: **7, 6 5, 4 3, 2**. They just count down from 7.

### Why these numbers
The figures show where the **root and the seventh** sit. Those two are a **second** apart when the chord is inverted. Take G B D F:

- **B in the bass:** F is a 5th above and G is a 6th above. That gives 6 over 5.
- **D in the bass:** F is a 3rd above and G is a 4th above. That gives 4 over 3.
- **F in the bass:** G is a 2nd above. That gives 4 over 2.

So the **top number** of the pair in 6 over 5 and 4 over 3 is always the **root**.

### Don't mix these up
- **6** is a triad in first inversion. **6 over 5** is a seventh chord in first inversion.
- **6 over 4** is a triad in second inversion. **4 over 3** is a seventh chord in second inversion.

${steps({
        title: 'In B♭ major, the bass note is E♭ with the figures 4 over 2. Name the chord.',
        steps: [
          { title: 'Fill in the numbers', body: '4 over 2 is short for 6, 4 and 2 above the bass.' },
          { title: 'Count up from E♭', body: 'A 2nd is F, a 4th is A and a 6th is C.' },
          { title: 'Restack in thirds', body: 'F A C E♭. The root is F and the seventh is E♭, in the bass.' },
          { title: 'Numeral', body: 'F is scale degree 5, and the chord is a dominant 7th.' },
        ],
        answer: '$\\text{V}^4_2$',
      })}`,
      blocks: [
        sort('Which chord member is in the bass?', ['Root', 'Third', 'Fifth', 'Seventh'],
          ['Figures 6 over 5', 'Third', 'First inversion of a seventh chord.'],
          ['Figures 4 over 2', 'Seventh', 'Third inversion.'],
          ['Figure 7', 'Root', 'Root position.'],
          ['Figures 4 over 3', 'Fifth', 'Second inversion of a seventh chord.'],
          ['Figures 6 over 4', 'Fifth', 'Second inversion of a triad.'],
          ['Figure 6', 'Third', 'First inversion of a triad.']),
      ],
      precheck: ask('Why can a seventh chord have a third inversion when a triad can’t?',
        ['It has a fourth note to put in the bass', 'The seventh can be the lowest note.'],
        ['It is always louder', 'Loudness doesn’t matter here.'],
        ['It has two roots', 'It has only one root.'],
        ['It uses more accidentals', 'Accidentals don’t create inversions.']),
      checkpoints: [
        ask('From the bass up: F♯, C, D, A. The key is G major. What is it?',
          ['$\\text{V}^6_5$', 'D F♯ A C is V7, and its third is in the bass.'],
          ['$\\text{V}^4_3$', 'That needs the fifth, A, in the bass.'],
          ['$\\text{V}^6$', 'The C makes it a seventh chord, not a triad.'],
          ['$\\text{vii}^\\circ$', 'That is F♯ A C. This chord also has D.']),
        ask('In A minor, the bass note is D with the figures 4 over 2, and the 4 has a plus sign. Which notes go above it?',
          ['E, G♯ and B', 'The 4th above D is G, raised to G♯. The chord is E G♯ B D.'],
          ['E, G and B', 'This misses the plus sign.'],
          ['E♯, G and B', 'The plus sign is on the 4, not the 2.'],
          ['F, A and C', 'These are a 3rd, 5th and 7th above D.']),
      ],
      revisit:
        'Count down: 7, 6 5, 4 3, 2 for root, third, fifth and seventh in the bass. In 6 over 5 and 4 over 3, the top number is the root. Don’t confuse 6 with 6 over 5, or 6 over 4 with 4 over 3.',
    },
  ],
};

export default pack;
