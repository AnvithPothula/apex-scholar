/**
 * AP Music Theory Unit 5: Harmony and Voice Leading II (Chord Progressions and
 * Predominant Function) — study pack.
 *
 * Written against the AP Music Theory CED effective Fall 2026 (topics 5.1–5.7;
 * PIT-2.H.7–8, 2.I.3, 2.J, 2.K, 2.L, PIT-4.A.13 and PIT-4.E). The CED gives no
 * unit weighting. Embellishing tones, sequences and secondary dominants belong
 * to later units, so they are left out here.
 *
 * Apex audio simulations (Web Audio, no files): progression-lab, six-four-lab,
 * and new presets of part-writing-lab and cadence-lab. The textbook map lists
 * no intelligent textbook.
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
  slug: 'ap-music-theory/unit-5',
  subject: 'AP Music Theory',
  unit: 'Unit 5: Harmony and Voice Leading II',
  examWeight: 'no unit weighting (part-writing is tested directly in the free-response section)',
  intro:
    'Unit 4 took you from the dominant to the tonic. This unit fills in the road before the dominant: IV, ii, vi and their seventh chords. ' +
    'It also covers the 6/4 chord, which the College Board says students often get wrong. Several activities play sound, so use headphones if you can.',
  sections: [
    {
      id: '5.1',
      ced: 'PIT-2.H.7–8',
      title: 'Predominant Chords: IV and ii',
      minutes: 8,
      summary:
        'A predominant chord comes between tonic and dominant and makes the key clearer. IV and ii are the main ones. In a minor key they are iv and ii°.',
      body: String.raw`### The full phrase
**Tonic → predominant → dominant → tonic (T – PD – D – T)**

I – V – I already makes a key clear. A chord before V makes the arrival **stronger**, because the music first moves away from home.

### The two main predominants
| | Major | Minor |
|---|---|---|
| **Subdominant** | IV | iv |
| **Supertonic** | ii | ii° |

They work so well because they share two notes. In C major, IV is **F A** C and ii is D **F A**. Both contain **scale degree 4**, which wants to move to a note of V.

### Common choices
- **$\text{ii}^6$** is the favorite before a cadence. Scale degree 4 is in the bass and steps up to 5.
- **ii°** in minor is diminished, so use it in **first inversion**: $\text{ii}°^6$.
- If you use both, go **IV, then ii**. The other order is weak.

### Voice leading into V
- **IV to V:** no common tones. Move the upper voices **down** while the bass steps up.
- **ii to V:** one common tone (scale degree 2). Keep it, or move the upper voices down if the bass leaps up.
- **iv to V in minor:** avoid the **augmented second** from scale degree 6 up to the raised 7.

### Background and foreground
A long phrase can still be one big T – PD – D – T. Many chords on the surface only **stretch** one function. I – $\text{V}^6_4$ – $\text{I}^6$ is still “tonic.” First find the big functions, then name the small chords.`,
      blocks: [
        sim('progression-lab', 'major'),
        sort('Which function? (C major)', ['Tonic', 'Predominant', 'Dominant'],
          ['F A C', 'Predominant', 'This is IV.'],
          ['F A D, with F in the bass', 'Predominant', 'This is ii in first inversion.'],
          ['B D F', 'Dominant', 'This is vii°. It has the leading tone.'],
          ['E G C, with E in the bass', 'Tonic', 'This is I in first inversion.'],
          ['G B D', 'Dominant', 'This is V.'],
          ['D F A', 'Predominant', 'This is ii.']),
      ],
      precheck: ask('In which place does a predominant chord belong?',
        ['Between tonic and dominant', 'It prepares the dominant.'],
        ['After the final tonic', 'The phrase is over there.'],
        ['Between dominant and tonic', 'The dominant should go straight home.'],
        ['Only at the start of a piece', 'Pieces usually begin on the tonic.']),
      checkpoints: [
        ask('Which chord is the supertonic triad in E minor, and what is its quality?',
          ['F♯ A C, diminished', 'It is ii° and usually appears in first inversion.'],
          ['F♯ A C♯, minor', 'C♯ isn’t in the key of E minor.'],
          ['A C E, minor', 'This is iv.'],
          ['B D♯ F♯, major', 'This is V.']),
        ask('Why is ii6 so common before V at a cadence?',
          ['Its bass is scale degree 4, which steps up to 5', 'The bass line is smooth and strong.'],
          ['It contains the leading tone', 'ii has no leading tone.'],
          ['It has the same notes as V', 'They share only scale degree 2.'],
          ['It must come after V', 'It comes before V.']),
      ],
      revisit:
        'T – PD – D – T. Predominants: IV and ii, or iv and ii° in minor. Both contain scale degree 4. The favorite is ii in first inversion. IV can go to ii, not the other way. Upper voices move down into V.',
    },
    {
      id: '5.2',
      ced: 'PIT-2.J.1–2',
      title: 'The vi Chord: Substitute and Surprise',
      minutes: 7,
      summary:
        'vi shares two notes with I, so it can replace the tonic. It can also lead to a stronger predominant. After V it makes the deceptive progression.',
      body: String.raw`### Two jobs
1. **Tonic substitute.** In C major, I is **C E** G and vi is A **C E**. With two shared notes, vi can stand where the ear expects I.
2. **Weak predominant.** vi moves away from home, but it needs help. It usually goes to **IV or ii**, and then to V.

### Falling thirds and fifths
- **I – vi – IV – ii – V:** the roots fall by **thirds**, then by a fifth.
- **I – vi – ii – V – I:** after vi, the roots fall by **fifths**: A, D, G, C.

You know this sound from the “Heart and Soul” duet (I – vi – IV – V).

### The deceptive progression
**V goes to a chord that isn’t the tonic**, nearly always **vi** (VI in minor). The composer promises home and takes a side street. Often the phrase then repeats its ending and finishes with a real authentic cadence.

### Writing V to vi
The bass steps **up**. If the other voices go up too, you get parallel fifths and octaves.
- The **leading tone** goes up to the tonic.
- The **other two** upper voices go **down**.
- So vi ends up with a **doubled third**. That is normal here.

${steps({
        title: 'Write V to vi in C major. From the top, V is B4 G4 D4 with G2 in the bass.',
        steps: [
          { title: 'Bass', body: 'G2 steps up to A2.' },
          { title: 'Leading tone', body: 'B4 is in the soprano, so it must rise to C5.' },
          { title: 'The other voices', body: 'G4 goes down to E4, and D4 goes down to C4. Both move against the bass.' },
          { title: 'Check the chord', body: 'A, C, E and C: vi is complete, with its third (C) doubled.' },
        ],
        answer: 'From the top: C5 E4 C4 A2. There are no parallel fifths or octaves.',
      })}`,
      blocks: [
        sort('What is vi doing?', ['Tonic substitute', 'Leads to a predominant', 'Deceptive progression'],
          ['I – vi – ii6 – V – I', 'Leads to a predominant', 'vi goes to ii and then to V.'],
          ['ii6 – V7 – vi', 'Deceptive progression', 'V7 doesn’t go home.'],
          ['A phrase begins on vi where you expect I', 'Tonic substitute', 'It shares two notes with I.'],
          ['I – vi – IV – V', 'Leads to a predominant', 'It moves on to IV.'],
          ['iv – V – VI in A minor', 'Deceptive progression', 'In minor the surprise chord is major.']),
      ],
      precheck: ask('Why can vi replace I?',
        ['They share two notes', 'In C major these are C and E.'],
        ['They have the same root', 'The roots are a third apart.'],
        ['Both are major chords', 'vi is minor in a major key.'],
        ['Both contain the leading tone', 'Neither does.']),
      checkpoints: [
        ask('In F major, V goes to vi. Which chords are they?',
          ['C E G to D F A', 'V is C major and vi is D minor.'],
          ['C E G to F A C', 'This is V to I.'],
          ['B♭ D F to C E G', 'This is IV to V.'],
          ['C E G to B♭ D F', 'This is V to IV.']),
        ask('Why is the third often doubled in vi after V?',
          ['The leading tone rises while the other upper voices fall, which avoids parallels', 'Two voices then meet on the tonic note.'],
          ['The third is always the best note to double', 'In root position the root is usually best.'],
          ['The root is a tendency tone', 'It isn’t.'],
          ['The chord has no fifth', 'It is complete.']),
      ],
      revisit:
        'vi shares two notes with I. It replaces the tonic, leads to IV or ii, or follows V as a surprise. V to vi: leading tone up, other upper voices down, doubled third in vi.',
    },
    {
      id: '5.3',
      ced: 'PIT-4.A.13',
      title: 'Predominant Seventh Chords',
      minutes: 8,
      summary:
        'ii7 and IV7 do the same job as ii and IV with more color. As always, the seventh is prepared, never doubled, and resolves down by step.',
      body: String.raw`### The chords
| | Major key | Minor key |
|---|---|---|
| **On 2** | $\text{ii}^7$, a minor seventh chord | $\text{ii}^{ø7}$, half-diminished |
| **On 4** | $\text{IV}^7$, a major seventh chord | $\text{iv}^7$, a minor seventh chord |

The most common one is **$\text{ii}^6_5$**. In C major that is D F A C with **F in the bass**.

### Follow the seventh
In $\text{ii}^7$ in C major, the seventh is **C**, the tonic note.

1. **Prepare it.** C is usually already there in the chord before, such as I or vi. Keep it in the same voice.
2. **Don’t double it.**
3. **Resolve it down by step:** C goes to **B**, the third of V.

### The delay
If $\text{ii}^7$ goes to a **cadential 6/4** chord, C **stays** for one more chord and then falls to B when V arrives. The seventh still resolves, only later.

### Watch the fifths in $\text{IV}^7$
$\text{IV}^7$ to V can easily make parallel fifths, because F–C and A–E are both fifths. Go to **ii** first, or leave out the fifth of $\text{IV}^7$.

### Complete or incomplete?
- **Inverted** seventh chords are complete.
- In root position you may leave out the **fifth** and double the root.

### Try it
Start with **ii6/5 to V** in the simulation. The first chord is correct. Find where its C must go.`,
      blocks: [
        sim('part-writing-lab', 'predominants'),
        sort('Where does the seventh go?', ['Down to B', 'Down to E', 'Down to G♯'],
          ['C in ii7, before V in C major', 'Down to B', 'C steps down to the third of V.'],
          ['F in V7, before I in C major', 'Down to E', 'F steps down to the third of I.'],
          ['A in iiø7, before V in A minor', 'Down to G♯', 'A steps down to the raised leading tone.'],
          ['C in ii6/5, before V in C major', 'Down to B', 'The inversion doesn’t change the rule.']),
      ],
      precheck: ask('How does the seventh of a predominant seventh chord resolve?',
        ['Down by step', 'This is the rule for nearly every chordal seventh.'],
        ['Up by step', 'The leading tone does that.'],
        ['By a leap of a fourth', 'Sevenths move by step.'],
        ['It never resolves', 'It is a tendency tone.']),
      checkpoints: [
        ask('What are the notes of $\\text{ii}^6_5$ in D major, starting from the bass?',
          ['G B D E', 'ii7 is E G B D, and its third is in the bass.'],
          ['E G B D', 'This is root position.'],
          ['B D E G', 'This is second inversion.'],
          ['G B D F♯', 'This is IV7.']),
        ask('ii7 moves to a cadential 6/4 and then to V. What should the seventh of ii7 do?',
          ['Stay for the 6/4 chord, then step down', 'The course allows this delay.'],
          ['Leap down at once', 'It should move by step.'],
          ['Step up into the 6/4 chord', 'A seventh resolves down.'],
          ['Be doubled in the 6/4 chord', 'You double the bass there.']),
      ],
      revisit:
        'ii7 and IV7 in major, half-diminished ii7 and iv7 in minor. Prepare the seventh, don’t double it, step down. In C, the C of ii7 falls to B. Before a cadential 6/4 it may wait.',
    },
    {
      id: '5.4',
      ced: 'PIT-2.J.3',
      title: 'The Rare iii Chord',
      minutes: 5,
      summary:
        'In 18th-century style, iii is rare in major keys. In minor keys, III is more common, because it stands for the relative major.',
      body: String.raw`### Why it is rare
In C major, iii is **E G B**. It shares two notes with I (E, G) and two with V (G, B), so it sounds **undecided**. Composers mostly chose a chord with a clearer job.

If you hear a chord with scale degree 3 in the bass, think of **$\text{I}^6$** first. It is far more likely than iii.

### Where you may meet it
- **I – iii – IV:** it harmonizes a melody that falls **8 – 7 – 6**. Here scale degree 7 goes down, because iii isn’t a dominant chord.
- **iii – vi – ii – V – I:** the roots fall by fifths.
- **Pop and rock** use it often. “While My Guitar Gently Weeps” by the Beatles has a famous example.

### In minor: III
In A minor, III is **C E G**. That is the tonic chord of **C major**, the relative major. A minor-key piece often moves toward this sound for a while.

- Use the **natural** 7th scale degree here (G, not G♯).
- With G♯ the chord would be C E G♯, which is **augmented** and very rare.

### On the exam
When you write your own bass line, **avoid iii**. I, ii, IV, V and vi are enough, and they are safer.`,
      blocks: [
        sort('iii or I6? (C major)', ['iii', 'I6'],
          ['E G B', 'iii', 'It has B, not C.'],
          ['E in the bass, with C and G above', 'I6', 'The notes are C E G.'],
          ['The chord between V4/2 and ii6', 'I6', 'V4/2 resolves to I6.'],
          ['It harmonizes a B that falls to A', 'iii', 'Think of I – iii – IV.']),
      ],
      precheck: ask('Why is iii rare in 18th-century music?',
        ['Its function isn’t clear', 'It shares notes with both I and V.'],
        ['It is too loud', 'Loudness has nothing to do with it.'],
        ['It has four notes', 'It is a triad.'],
        ['It contains notes from outside the key', 'It is diatonic.']),
      checkpoints: [
        ask('In E minor, what does the III chord (G B D) suggest?',
          ['The relative major, G major', 'III is the tonic chord of that key.'],
          ['The parallel major, E major', 'That chord is E G♯ B.'],
          ['The dominant', 'V is B D♯ F♯.'],
          ['A diminished chord', 'G B D is major.']),
        ask('A bass note is scale degree 3 between V and IV in a major key. Which chord is most likely?',
          ['I6', 'V goes to the tonic, here in first inversion.'],
          ['iii', 'It is possible, but rare in this style.'],
          ['V6', 'Its bass is scale degree 7.'],
          ['ii', 'Its bass would be scale degree 2.']),
      ],
      revisit:
        'iii shares notes with I and V, so it is rare. Think of I in first inversion first. It can harmonize 8 – 7 – 6. In minor, III stands for the relative major and uses the natural seventh.',
    },
    {
      id: '5.5',
      ced: 'PIT-2.I.3',
      title: 'Cadences with Predominant Chords',
      minutes: 7,
      summary:
        'The plagal cadence goes from IV to I. The Phrygian half cadence, only in minor, goes from iv6 to V. A deceptive cadence replaces the tonic at the end.',
      body: String.raw`### Three cadences to know now
| Cadence | Chords | Listen for |
|---|---|---|
| **Plagal** | IV–I or iv–i | “Amen,” with no leading tone |
| **Phrygian half** | $\text{iv}^6$–V, minor only | The bass falls a **half step** |
| **Deceptive** | V–vi or V–VI | The bass **steps up**, a surprise |

### The Phrygian half cadence
In A minor, $\text{iv}^6$ is D F A with **F in the bass**. V is E G♯ B. So the bass goes **F down to E**.

All three conditions must be true:
1. The key is **minor**.
2. iv is in **first inversion**.
3. It ends on **V**.

If the chord is iv in root position, the bass goes **up** a whole step, and it is an ordinary half cadence.

### Writing it
The bass falls, so the upper voices go **up or stay close**. Usually an outer pair opens from a **sixth to an octave**: D over F becomes E over E.

### Plagal: end or extra?
Often a plagal cadence comes **after** the real authentic cadence, as a gentle goodbye. IV has a common tone with I, the tonic itself, so one voice can stay.

### By ear: ask in this order
1. Does it end on the **tonic**? If yes, is there a leading tone? Yes means **authentic**, and no means **plagal**.
2. If not, does it stop on **V**? Listen to the bass: a half step **down** means **Phrygian**.
3. If the last chord is a surprise, it is **deceptive**.`,
      blocks: [
        sim('cadence-lab', 'minor'),
        sort('Name the cadence (A minor)', ['Half', 'Phrygian half', 'Deceptive', 'Plagal'],
          ['iv to V, bass D up to E', 'Half', 'iv is in root position.'],
          ['iv6 to V, bass F down to E', 'Phrygian half', 'The bass falls a half step.'],
          ['V7 to VI, bass E up to F', 'Deceptive', 'VI takes the place of i.'],
          ['iv to i at the very end', 'Plagal', 'There is no leading tone.'],
          ['ii°6 to V, bass D up to E', 'Half', 'It ends on V with a rising bass.']),
      ],
      precheck: ask('What makes a half cadence “Phrygian”?',
        ['iv6 goes to V in minor, and the bass falls a half step', 'This half step is its special sound.'],
        ['It ends on the tonic', 'A half cadence ends on V.'],
        ['It uses a major key', 'It exists only in minor.'],
        ['It has no predominant', 'iv6 is a predominant.']),
      checkpoints: [
        ask('In D minor, which progression is a Phrygian half cadence?',
          ['G minor with B♭ in the bass, then A major', 'This is iv6 to V, and the bass goes from B♭ to A.'],
          ['G minor in root position, then A major', 'The bass goes up, so it is an ordinary half cadence.'],
          ['A major, then D minor', 'This is authentic.'],
          ['G minor, then D minor', 'This is plagal.']),
        ask('How can you tell a plagal cadence from an authentic one by ear?',
          ['The plagal cadence has no leading tone', 'You don’t hear the pull of 7 up to 1.'],
          ['The plagal cadence ends on V', 'It ends on I.'],
          ['The authentic cadence is softer', 'Volume doesn’t decide it.'],
          ['The plagal cadence is always in minor', 'It exists in both modes.']),
      ],
      revisit:
        'Plagal: IV to I, no leading tone. Phrygian half: iv in first inversion to V, minor only, bass falls a half step. Deceptive: V to vi or VI, bass steps up. By ear: ask about home first, then the bass.',
    },
    {
      id: '5.6',
      ced: 'PIT-2.K, PIT-4.E',
      title: 'The Cadential 6/4 Chord',
      minutes: 9,
      summary:
        'It is spelled like a tonic chord, but it decorates the dominant. It comes on a stronger beat than V, the bass is doubled, and the sixth and fourth step down.',
      body: String.raw`### Looks like I, works like V
In C major the chord is **C E G with G in the bass**. The notes are tonic, but the **bass** says dominant. C and E are only **leaning** on the notes of V, and they fall into place:

- the **6th** above the bass (E) steps down to the 5th (D)
- the **4th** above the bass (C) steps down to the 3rd (B)

That is why many books write it as **$\text{V}^{6-5}_{4-3}$**. $\text{I}^6_4$ – V is the other label. Both mean the same music.

### The checklist
1. The bass is **scale degree 5**, and it stays or drops an octave for V.
2. It falls on a **stronger beat** than V.
3. **Double the bass.**
4. The 6th and the 4th **step down**, each in its own voice.
5. A **predominant** usually comes before it.

### The full cadence
**ii6 (or IV) → 6/4 → V → I**

${steps({
        title: 'G major: write a cadential 6/4, then V7, then I. The bass is D3, D3, G2.',
        steps: [
          { title: 'The 6/4 chord', body: 'The notes are G B D with D in the bass. Double D. From the top: B4 G4 D4 D3.' },
          { title: 'Sixth and fourth fall', body: 'B4 steps down to A4, and G4 steps down to F♯4.' },
          { title: 'Add the seventh', body: 'The tenor D4 steps down to C4. This 8–7 motion turns V into V7.' },
          { title: 'Resolve', body: 'A4 goes to G4, F♯4 rises to G4, and C4 falls to B3. The bass goes to G2.' },
          { title: 'Check', body: 'The last chord has three roots and a third. That is allowed after a complete V7.' },
        ],
        answer: 'Soprano B A G, alto G F♯ G, tenor D C B, bass D D G.',
      })}

### Typical mistakes
- calling it **tonic** in an analysis of function
- putting it on a **weak** beat before a strong V
- letting the 4th **rise**
- going from it straight to **I**`,
      blocks: [
        sim('part-writing-lab', 'sixfour'),
        sort('Right or wrong for a cadential 6/4?', ['Right', 'Wrong'],
          ['The bass is doubled', 'Right', 'This is the rule for 6/4 chords.'],
          ['It comes on a weak beat, and V on the strong beat', 'Wrong', 'It must be stronger than V.'],
          ['The 4th above the bass steps down', 'Right', 'It becomes the leading tone.'],
          ['ii6 comes before it', 'Right', 'A predominant prepares it well.'],
          ['It goes straight to I', 'Wrong', 'It has to resolve to V.'],
          ['Its function is tonic', 'Wrong', 'It decorates the dominant.']),
      ],
      precheck: ask('What is the function of a cadential 6/4 chord?',
        ['Dominant', 'It decorates V, although it has the notes of I.'],
        ['Tonic', 'Its spelling is misleading.'],
        ['Predominant', 'The predominant comes before it.'],
        ['It has no function', 'It strengthens the dominant.']),
      checkpoints: [
        ask('In B♭ major, a cadential 6/4 has F in the bass. Where do the two upper notes go?',
          ['D to C, and B♭ to A', 'Both step down to notes of V, F A C.'],
          ['D to E♭, and B♭ to C', 'They must step down, not up.'],
          ['D to F, and B♭ to F', 'They move by step, not by leap.'],
          ['Both stay', 'They would not belong to V.']),
        ask('In 4/4 time, where is a cadential 6/4 most likely if V comes on beat 4?',
          ['Beat 3', 'Beat 3 is stronger than beat 4.'],
          ['The second half of beat 4', 'It would come after V.'],
          ['Beat 4', 'V is there.'],
          ['The next downbeat', 'That is where I arrives.']),
      ],
      revisit:
        'Cadential 6/4: notes of I, bass on 5, function of V. Strong beat, doubled bass, 6 steps to 5 and 4 steps to 3. Order: predominant, 6/4, V, I.',
    },
    {
      id: '5.7',
      ced: 'PIT-2.K.1, PIT-2.L',
      title: 'Neighboring, Passing and Arpeggiated 6/4 Chords',
      minutes: 8,
      summary:
        'A 6/4 chord may appear in only four situations. Look at the bass: it stays (neighboring), steps through (passing), leaps inside a chord (arpeggiated), or sits on 5 before V (cadential).',
      body: String.raw`### Four uses, no others
The 6/4 is the weakest position of a triad, so it needs a reason to be there.

| Type | The bass | Beat |
|---|---|---|
| **Cadential** | on 5, then V | **strong** |
| **Neighboring (pedal)** | **stays** on one note | weak |
| **Passing** | **steps** through | weak |
| **Arpeggiated** | **leaps** inside one chord | often weak |

### Neighboring (pedal)
**I – $\text{IV}^6_4$ – I.** The bass holds C. The third and fifth, E and G, step **up** to F and A and come **back**.

### Passing
**I – $\text{V}^6_4$ – $\text{I}^6$.** The bass walks C – **D** – E. The chord on D only harmonizes the note in the middle. It works downward as well, and upper voices move by step.

### Arpeggiated
**I – $\text{I}^6_4$ – I** in a waltz or a march. The upper voices keep the same chord while the bass alternates **root and fifth**: “oom-pah-pah.”

### How to identify one
1. Look at the bass note **before**, **during** and **after** the chord.
2. Same note three times? **Neighboring.** Three steps in one direction? **Passing.**
3. Same chord before and after, with a leap? **Arpeggiated.**
4. Scale degree 5 on a strong beat, then V? **Cadential.**

The label alone never tells you. In the simulation, the **same** $\text{I}^6_4$ does all four jobs.

### For all of them
Double the **bass**. Never use a 6/4 only because the melody fits.`,
      blocks: [
        sim('six-four-lab'),
        sort('Which kind of 6/4? (bass notes in C major)', ['Cadential', 'Neighboring', 'Passing', 'Arpeggiated'],
          ['C, D, E under I, V6/4, I6', 'Passing', 'Three steps in one direction.'],
          ['C, C, C under I, IV6/4, I', 'Neighboring', 'The bass stays.'],
          ['F, G, G under IV, I6/4, V', 'Cadential', 'Scale degree 5, and V follows.'],
          ['C, G, C under I, I6/4, I', 'Arpeggiated', 'The bass leaps inside the same chord.'],
          ['A, G, F under IV6, I6/4, IV', 'Passing', 'It works downward too.'],
          ['G, G, G under V, I6/4, V on a weak beat', 'Neighboring', 'It has the same notes as a cadential 6/4, but it is weak and comes between two V chords.']),
      ],
      precheck: ask('What should you look at first to name a 6/4 chord?',
        ['The bass line around it', 'It shows whether the bass stays, steps or leaps.'],
        ['The soprano’s highest note', 'It doesn’t decide the type.'],
        ['The tempo', 'Speed isn’t important here.'],
        ['The key signature', 'All four types occur in every key.']),
      checkpoints: [
        ask('In G major the bass is B, A, G under I6, V6/4 and I. Which kind is the V6/4?',
          ['Passing', 'The bass steps down through A.'],
          ['Cadential', 'The bass isn’t scale degree 5 before V.'],
          ['Neighboring', 'The bass doesn’t stay.'],
          ['Arpeggiated', 'The bass moves by step, not inside one chord.']),
        ask('A march has D in the bass on beat 1 and A on beat 2 while the band plays a D major chord. What is the chord on beat 2?',
          ['An arpeggiated 6/4', 'The bass goes from the root to the fifth of one chord.'],
          ['A cadential 6/4', 'It doesn’t resolve to V.'],
          ['A passing 6/4', 'The bass leaps.'],
          ['A V chord', 'The upper voices still play D F♯ A.']),
      ],
      revisit:
        'Four uses: cadential (on 5, strong, before V), neighboring (bass stays), passing (bass steps through), arpeggiated (bass leaps inside a chord). Always double the bass. The bass line decides the name.',
    },
  ],
};

export default pack;
