/**
 * AP Music Theory Unit 6: Harmony and Voice Leading III (Embellishments,
 * Motives, and Melodic Devices) — study pack.
 *
 * Written against the AP Music Theory CED effective Fall 2026 (topics 6.1–6.7;
 * PIT-2.M, 2.N, 2.O, 2.P, PIT-3.E, RHY-3.B, FOR-1.B). The CED gives no unit
 * weighting. Its boundary statement: suspensions are identified and notated,
 * retardations are only identified. Secondary function is Unit 7.
 *
 * Apex audio simulations (Web Audio, no files): nonchord-lab, motive-lab and
 * harmonic-sequence-lab. The textbook map lists no intelligent textbook. The
 * musical examples (Mozart, Bach, Beethoven, Pachelbel) are public domain.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const R = String.raw;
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
  slug: 'ap-music-theory/unit-6',
  subject: 'AP Music Theory',
  unit: 'Unit 6: Embellishments, Motives, and Melodic Devices',
  examWeight: 'no unit weighting (these ideas appear in listening, score reading and part-writing)',
  intro:
    'So far, almost every note you wrote belonged to a chord. This unit is about the notes that don’t, and about how composers grow a short idea into a whole phrase. ' +
    'Three activities play sound, so use headphones if you can.',
  sections: [
    {
      id: '6.1',
      ced: 'PIT-2.M.1–3',
      title: 'Passing Tones and Neighbor Tones',
      minutes: 9,
      summary:
        'A nonharmonic tone is a note outside the chord. Name it by how it arrives and how it leaves. Passing tones keep going, and neighbor tones come back.',
      body: R`### Notes outside the chord
**Embellishing tones** decorate a line. When one doesn’t belong to the chord under it, it is a **nonharmonic tone** (or **nonchord tone**).

To name one, ask three questions:
1. How does the melody **arrive** at it: step, leap, or same note?
2. How does it **leave**?
3. Is it **on the beat** or between beats?

### Two types that only use steps
| Type | Shape | Over a C chord |
|---|---|---|
| **Passing tone** | step, then step the **same way** | E **F** G |
| **Neighbor tone** | step, then step **back** | G **A** G |

- An **upper neighbor** is above the main note. A **lower neighbor** is below it.
- A passing tone fills the gap between two **different** chord tones. A neighbor tone returns to the **same** one.

### Accented or unaccented
- **Unaccented:** it falls between beats. This is the usual kind.
- **Accented:** it falls **on** the beat, so the clash is stronger. The chord tone arrives late.

The name of the type doesn’t change. An accented passing tone is still a passing tone.

### Other words you will meet
- **Ornament** and **embellishment:** any decoration of a note.
- **Trill:** a fast switch between a note and the note above it.
- **Preparation:** the chord tone before the dissonance.
- **Resolution:** the chord tone after it.

${steps({
        title: 'Mozart’s Sonata in C, K. 545, measure 2: the melody plays B, then a quick C and D, then C. Label them.',
        steps: [
          { title: 'Find the chords', body: 'The left hand plays notes of V7 (G B D F) for two beats, then notes of I (C E G).' },
          { title: 'Compare each note with its chord', body: 'B and D belong to V7. The quick C comes while V7 is still sounding, and C isn’t in V7.' },
          { title: 'Look at the motion', body: 'B steps up to C, and C steps up to D. It keeps going the same way.' },
          { title: 'Look at the last C', body: 'It comes with the new chord, I. There it is a chord tone.' },
        ],
        answer: 'The first C is a passing tone. The last C is a chord tone. The same pitch can be either one, so always check the chord.',
      })}`,
      blocks: [
        sim('nonchord-lab', 'basic'),
        sort('Name the middle note (C major chord throughout)', ['Passing tone', 'Neighbor tone', 'Chord tone'],
          ['C D E', 'Passing tone', 'It steps up twice, from C to E.'],
          ['E D E', 'Neighbor tone', 'It steps down and back. It is a lower neighbor.'],
          ['C E G', 'Chord tone', 'E belongs to C E G.'],
          ['G F E', 'Passing tone', 'It steps down twice.'],
          ['C D C', 'Neighbor tone', 'It steps up and back. It is an upper neighbor.'],
          ['E G E', 'Chord tone', 'G belongs to the chord, even though the line goes up and comes back.']),
      ],
      precheck: ask('What makes a note a nonharmonic tone?',
        ['It isn’t part of the chord sounding with it', 'The chord decides, and not the key.'],
        ['It is outside the key', 'Most nonharmonic tones are in the key. The key isn’t the test.'],
        ['It has an accidental', 'A chord tone can have an accidental, such as G♯ in E major chords.'],
        ['It is shorter than a quarter note', 'Length isn’t the test. Some are long.']),
      checkpoints: [
        ask('Over a G major chord, a melody goes D, C, B. What is the C?',
          ['A passing tone', 'It steps down from D and steps down again to B.'],
          ['A lower neighbor tone', 'A neighbor would go back to D.'],
          ['A chord tone', 'G major is G B D. C isn’t in it.'],
          ['An upper neighbor tone', 'C is below D, and the line doesn’t come back.']),
        ask('Over an F major chord, B♭ falls on beat 1 between C and A. What is the best label?',
          ['Accented passing tone', 'It moves by step the same way, and it is on the beat.'],
          ['Unaccented passing tone', 'The motion is right, but beat 1 is accented.'],
          ['Accented neighbor tone', 'It would have to return to C.'],
          ['Lower neighbor tone', 'The line continues to A instead of going back.']),
      ],
      revisit:
        'A nonharmonic tone is outside the chord. Passing: step and step the same way. Neighbor: step and step back. On the beat it is accented, between beats it is unaccented. Always check the chord first.',
    },
    {
      id: '6.2',
      ced: 'PIT-2.N.1',
      title: 'Writing a Bass Line with Passing and Neighbor Tones',
      minutes: 9,
      summary:
        'Start with a plain bass in quarter notes. Then add a few eighth-note passing or neighbor tones where they make good intervals with the soprano.',
      body: R`### Build the frame first
On the exam you write a bass under a given soprano. In chorale style the frame moves in **quarter notes**.

1. Choose the cadence.
2. Choose chords and a plain bass.
3. Check for parallel fifths and octaves.
4. **Then** decorate with eighth notes.

Use them with care. One or two per phrase is enough.

### Where an eighth note fits
- **Bass moves by a third:** fill the gap with a **passing tone**. C–E becomes C–**D**–E.
- **Bass repeats a note:** add a **neighbor tone**. C–C becomes C–**B**–C.
- **Bass moves by step:** there is no gap, so leave it alone.

Keep them **unaccented**: the chord tone goes on the beat and the decoration goes after it.

### Three good pairings with the soprano
| Pairing | Example over I |
|---|---|
| **Soprano stays still** | bass C–D–E under a held G |
| **Parallel thirds or sixths** | bass C–D–E under soprano E–F–G |
| **Voice exchange** | bass C–D–E under soprano E–D–C |

In a **voice exchange**, the two voices swap notes. The soprano ends on the bass’s first note, and the bass ends on the soprano’s first note.

(The bass sounds an octave or more lower, so “thirds” are often tenths.)

### A new eighth note can break a rule
Take soprano A–G over bass F–G. The bass is fine. Now decorate it as F–**A**–G. The soprano A sits over a bass A, and then G sits over G: **parallel octaves**. Check the interval on the eighth note **and** on the next beat.

${steps({
        title: 'Harmonize the soprano G4 G4 A4 B4 | C5 in C major, then decorate the bass.',
        steps: [
          { title: 'Cadence', body: 'B up to C over V to I makes a perfect authentic cadence.' },
          { title: 'Chords', body: 'I, I6, IV, V, I. This is tonic, predominant, dominant, tonic.' },
          { title: 'Plain bass', body: 'C E F G | C. The outer voices make a fifth, three thirds and an octave, so there are no parallels.' },
          { title: 'Look for gaps', body: 'Only C to E is a third. E to F and F to G are steps.' },
          { title: 'Decorate', body: 'Change the first C to two eighth notes, C and D. D is a passing tone under a held G.' },
        ],
        answer: 'C D (eighths) E F G | C. The numerals stay I, I6, IV, V, I, because a passing tone gets no numeral of its own.',
      })}`,
      blocks: [
        sort('How do the soprano and bass pair up?', ['Soprano stays still', 'Parallel thirds or sixths', 'Voice exchange'],
          ['Soprano C, held; bass E F G', 'Soprano stays still', 'Two bass notes move under one long note.'],
          ['Soprano G F E; bass E F G', 'Voice exchange', 'The voices swap G and E.'],
          ['Soprano G F E; bass E D C', 'Parallel thirds or sixths', 'Each pair is a third (or a tenth) apart.'],
          ['Soprano E, held; bass C B C', 'Soprano stays still', 'The bass has a lower neighbor under a held E.'],
          ['Soprano E F G; bass G A B', 'Parallel thirds or sixths', 'Each pair is a sixth apart: G up to E, A up to F, B up to G.'],
          ['Soprano C D E; bass E D C', 'Voice exchange', 'The voices swap C and E.']),
      ],
      precheck: ask('A bass line has the quarter notes E and C in a row. Which eighth note fills the gap?',
        ['D', 'It is a passing tone between E and C.'],
        ['F', 'It isn’t between E and C.'],
        ['B', 'It goes past C.'],
        ['G', 'It is a chord tone of C major, but the line would leap.']),
      checkpoints: [
        ask('The soprano goes E–D–C while the bass goes C–D–E. What is this called?',
          ['Voice exchange', 'The two voices trade their notes.'],
          ['Parallel tenths', 'The voices move in opposite directions.'],
          ['A suspension', 'No note is held over a chord change.'],
          ['Oblique motion', 'In oblique motion one voice stays still.']),
        ask('You add an eighth-note passing tone to your bass. What must you check?',
          ['The interval with the soprano on that note and on the next beat', 'A new note can create parallel fifths or octaves.'],
          ['That the passing tone has its own Roman numeral', 'It isn’t a chord, so it gets no numeral.'],
          ['That the passing tone is on the beat', 'In this style it is unaccented.'],
          ['That every beat now has eighth notes', 'Too many hide the frame. A few are enough.']),
      ],
      revisit:
        'Write a plain quarter-note bass first. Fill thirds with passing tones and repeated notes with neighbor tones, between beats. Good pairings: a held soprano, parallel thirds or sixths, voice exchange. Check again for parallels.',
    },
    {
      id: '6.3',
      ced: 'PIT-2.M.4',
      title: 'Anticipations, Escape Tones, Appoggiaturas and Pedal Points',
      minutes: 9,
      summary:
        'Four more nonharmonic tones. An anticipation arrives early, an escape tone leaps away, an appoggiatura leaps in, and a pedal point refuses to move.',
      body: R`### The four types
| Type | How it moves |
|---|---|
| **Anticipation** | arrives (usually by step), then **stays** |
| **Escape tone** | **step** in, **leap** out the other way |
| **Appoggiatura** | **leap** in, **step** out |
| **Pedal point** | **held** or repeated while chords change |

### Anticipation: too early
A note of the **next** chord arrives before the chord does. It is short and unaccented. You hear it most at a cadence: the melody lands on the tonic just before the harmony gets there.

- Over V–I in C: B, **C**, C. The first C is still over V.

### Escape tone: step, then leap
It steps away from a chord tone and then leaps back in the **opposite** direction. It is usually unaccented.

- Over I–V in C: E, **F**, D. F steps up from E and leaps down to D.

### Appoggiatura: leap, then step
It leaps to a dissonance and resolves by step, often in the opposite direction. It is usually **accented**, so it sounds like a sigh.

- Over I in C: E, **A**, G. A leaps up from E and steps down to G.

Escape tones and appoggiaturas are mirror images. The step comes **first** in an escape tone and **last** in an appoggiatura.

### Pedal point: the note that stays
One note is held, usually in the **bass**, while the chords above it change. Some of those chords clash with it. It is most often the **tonic** or the **dominant**, and it starts and ends as a chord tone.

The name comes from the organ, where a foot can hold a low pedal while the hands play on.

${steps({
        title: 'Over a C chord and then a G chord, a melody goes G, A, then leaps to D. What is the A?',
        steps: [
          { title: 'Is it in the chord?', body: 'A sounds with C E G. It isn’t a chord tone.' },
          { title: 'How does it arrive?', body: 'G to A is a step up.' },
          { title: 'How does it leave?', body: 'A down to D is a leap, in the opposite direction.' },
          { title: 'Match the pattern', body: 'Step in, leap out the other way.' },
        ],
        answer: 'It is an escape tone.',
      })}`,
      blocks: [
        sort('Which type is described?', ['Anticipation', 'Escape tone', 'Appoggiatura', 'Pedal point'],
          ['Leaps up on the beat, then steps down to a chord tone', 'Appoggiatura', 'Leap in and step out.'],
          ['The bass holds the dominant under four different chords', 'Pedal point', 'One note stays while the harmony moves.'],
          ['Steps up, then leaps down', 'Escape tone', 'Step in and leap out the other way.'],
          ['Over V, the melody already sings the tonic of the next chord', 'Anticipation', 'The note belongs to the chord that follows.'],
          ['D, then C, then C, where the chord changes only on the last C', 'Anticipation', 'The first C arrives early and stays.'],
          ['A drone on the tonic, as in bagpipe music', 'Pedal point', 'The note stays while everything else moves.']),
      ],
      precheck: ask('Which nonharmonic tone is approached by leap?',
        ['Appoggiatura', 'It leaps in and steps out.'],
        ['Passing tone', 'It uses steps only.'],
        ['Neighbor tone', 'It uses steps only.'],
        ['Escape tone', 'It is approached by step and left by leap.']),
      checkpoints: [
        ask('At a V–I cadence in G major, the melody goes A, G, G. The first G comes just before the I chord. What is it?',
          ['An anticipation', 'G belongs to I (G B D), but V (D F♯ A) is still sounding.'],
          ['A passing tone', 'It doesn’t move on by step. It stays.'],
          ['A pedal point', 'It isn’t held through several chords.'],
          ['An escape tone', 'It isn’t left by leap.']),
        ask('Over a D minor chord, a melody leaps from A up to E on the beat and steps down to D. What is the E?',
          ['An appoggiatura', 'It leaps in, it is accented, and it resolves by step.'],
          ['An escape tone', 'An escape tone steps in and leaps out.'],
          ['An anticipation', 'It doesn’t stay for the next chord.'],
          ['A neighbor tone', 'A neighbor is approached by step.']),
      ],
      revisit:
        'Anticipation: arrives early and stays. Escape tone: step in, leap out. Appoggiatura: leap in, step out, usually on the beat. Pedal point: one note, often in the bass, stays while the chords change.',
    },
    {
      id: '6.4a',
      ced: 'PIT-2.M.5',
      title: 'Suspensions and Retardations',
      minutes: 10,
      summary:
        'A suspension holds a note over from the last chord, clashes on the beat, and steps down. A retardation does the same but steps up.',
      body: R`### Three parts
1. **Preparation:** the note is a chord tone.
2. **Suspension:** the chord changes but the note **stays**. Now it is a dissonance, on a **strong** beat.
3. **Resolution:** the note moves **down by step** into the new chord.

It is a note that is late. The other voices have moved on, and this one needs another moment.

### Tied or played again
- Usually a **tie** connects the preparation to the suspension.
- In a **rearticulated suspension** the note is struck again. The function is the same.

### Names by number
Count the interval above the **bass**: first the dissonance, then the resolution.

| Name | What happens |
|---|---|
| **9–8** | a ninth falls to an octave |
| **7–6** | a seventh falls to a sixth |
| **4–3** | a fourth falls to a third |
| **2–3** | the **bass** is held, then falls |

In the first three, an upper voice is late and the bass stays put. In a **2–3** suspension the bass is the late voice. When it steps down, the interval grows from a second to a third.

### Chain of suspensions
Each resolution becomes the preparation of the next suspension: 7–6, 7–6, 7–6. The line keeps falling by step, and tension never quite stops.

### Retardation
An **upward-resolving suspension**. It is held over in the same way, but it steps **up**. The usual one is the **leading tone** held over the final tonic chord, which then rises: 7–8.

*For the exam:* you must identify **and write** suspensions. You only have to **identify** retardations.

${steps({
        title: 'The bass moves from C to G under a held C in the soprano. Then the soprano moves to B. Name the suspension.',
        steps: [
          { title: 'Preparation', body: 'Over the bass C, the soprano C is a chord tone.' },
          { title: 'Dissonance', body: 'The bass moves to G and the chord is V (G B D). C isn’t in it. From G up to C is a 4th.' },
          { title: 'Resolution', body: 'C steps down to B. From G up to B is a 3rd.' },
        ],
        answer: 'It is a 4–3 suspension.',
      })}`,
      blocks: [
        sim('nonchord-lab'),
        sort('Which suspension is it?', ['9–8', '7–6', '4–3', '2–3'],
          ['Bass F; upper voice G falls to F', '9–8', 'G is a 9th above F, and F is an octave above.'],
          ['Bass E; upper voice D falls to C', '7–6', 'E up to D is a 7th. E up to C is a 6th.'],
          ['Bass D; upper voice G falls to F♯', '4–3', 'D up to G is a 4th. D up to F♯ is a 3rd.'],
          ['Upper voice D stays; bass C falls to B', '2–3', 'The bass is the voice that is late.'],
          ['Bass B; upper voice A falls to G', '7–6', 'B up to A is a 7th. B up to G is a 6th.'],
          ['Bass A; upper voice D falls to C', '4–3', 'A up to D is a 4th. A up to C is a 3rd.']),
      ],
      precheck: ask('In which direction does a suspension resolve?',
        ['Down by step', 'This is part of its definition.'],
        ['Up by step', 'That is a retardation.'],
        ['Down by leap', 'It must move by step.'],
        ['It doesn’t move', 'A dissonant note that stays through the changes is a pedal point.']),
      checkpoints: [
        ask('At the end of a hymn, the leading tone is tied over the tonic chord and then rises to the tonic. What is it?',
          ['A retardation', 'It is held over and resolves up by step.'],
          ['A 4–3 suspension', 'A suspension resolves down.'],
          ['An anticipation', 'An anticipation is early. This note is late.'],
          ['An appoggiatura', 'It isn’t approached by leap.']),
        ask('What is the difference between a rearticulated suspension and an ordinary one?',
          ['The held note is struck again instead of tied', 'It still prepares, clashes and resolves down.'],
          ['It resolves up instead of down', 'That is a retardation.'],
          ['It happens on a weak beat', 'The dissonance is still on the stronger beat.'],
          ['It has no preparation', 'All suspensions are prepared.']),
      ],
      revisit:
        'Suspension: prepare, hold over the new chord, step down. Names count from the bass: 9–8, 7–6, 4–3, and 2–3 when the bass is late. Rearticulated: struck again. Chain: one after another. Retardation: the same, but up.',
    },
    {
      id: '6.4b',
      ced: 'PIT-2.O.1',
      title: 'Writing a Suspension from Figures',
      minutes: 8,
      summary:
        'Two numbers in a row, such as 4–3, tell you to write a suspension. Find the note in the chord before, hold it, and step down.',
      body: R`### Reading the figures
Two Arabic numerals with a dash belong to **one voice** over **one bass note**.

- **4–3** under a bass G means C moves to B in the same voice.
- **9–8** under a bass F means G moves to F.
- **7–6** under a bass E means D moves to C. The chord is in **first inversion**.

The Roman numeral doesn’t change. V with 4–3 is one V chord whose third is late.

### Four steps
1. Work out both notes from the bass.
2. Look at the chord **before**. Which voice has the first note? That voice makes the suspension.
3. Hold it into the new chord, then step down.
4. Fill in the other voices with the rest of the chord.

### Don’t give the resolution away
Keep the note of resolution **out of the other upper voices** while the suspension sounds. In a 4–3, if the tenor already sings the third, the fourth above it clashes and the resolution is no surprise. (In a 9–8, the bass has that note, and that is fine.)

### Common mistakes
- The 4 and the 3 are in **different** voices.
- The first note wasn’t in the same voice of the chord before, so there is **no preparation**.
- The resolution moves **up** or by leap.
- The rhythm is reversed. The dissonance goes on the **stronger** beat.

${steps({
        title: 'In C major, write I, then V with 4–3, then I. The first chord is C5 G4 E4 over C3.',
        steps: [
          { title: 'Find the two notes', body: 'The bass is G. A 4th above it is C and a 3rd above it is B.' },
          { title: 'Find the preparation', body: 'The soprano already has C5. Hold it.' },
          { title: 'Fill in the V chord', body: 'It needs D, and G can be doubled. Keep the alto on G4 and move the tenor from E4 down to D4. Nobody else sings B.' },
          { title: 'Resolve', body: 'The soprano steps down from C5 to B4 over the same bass, G2.' },
          { title: 'Go home', body: 'B4 rises to C5, G4 stays, D4 rises to E4, and the bass goes to C3.' },
        ],
        answer: 'Soprano: C5, C5–B4, C5. Alto: G4 throughout. Tenor: E4, D4, E4. Bass: C3, G2, C3.',
      })}`,
      blocks: [
        sort('Is this 4–3 over a bass G written correctly?', ['Correct', 'Not correct'],
          ['Soprano: C in the I chord, C over G, then B', 'Correct', 'It is prepared, held and resolved down by step in one voice.'],
          ['Alto: A in the IV chord, C over G, then B', 'Not correct', 'The alto leaps to C, so there is no preparation.'],
          ['Tenor: C in the IV chord, C over G, then B', 'Correct', 'C belongs to IV (F A C), so it can prepare the suspension.'],
          ['Soprano has C over G, and then the alto sings B', 'Not correct', 'The resolution must be in the same voice.'],
          ['Soprano: C over G, then D', 'Not correct', 'It moves up. A 4–3 falls by step.'],
          ['Soprano has C while the tenor already sings B', 'Not correct', 'The note of resolution is given away.']),
      ],
      precheck: ask('What do the figures 4–3 under one bass note tell you?',
        ['One voice moves from the 4th to the 3rd above the bass', 'It is a suspension and its resolution.'],
        ['Play a 4/3 inversion of a seventh chord', 'Those figures are stacked. A dash shows motion in time.'],
        ['Play scale degree 4, then scale degree 3', 'Figures count from the bass and not from the tonic.'],
        ['The chord changes from IV to iii', 'The Roman numeral stays the same.']),
      checkpoints: [
        ask('In F major, V with 4–3 has C in the bass. Which notes make the suspension and its resolution?',
          ['F, then E', 'F is a 4th above C and E is a 3rd above it.'],
          ['F, then G', 'That moves up.'],
          ['B♭, then A', 'These are scale degrees 4 and 3. Count from the bass, C.'],
          ['E, then D', 'E is the 3rd, which comes second.']),
        ask('You want a 4–3 over a bass G in C major. Which chord before it can prepare the suspension?',
          ['IV, because it contains C', 'F A C has the note that will be held.'],
          ['ii, because it contains D', 'D is the fifth of V. You need C.'],
          ['vii°, because it contains B', 'B is the resolution and not the preparation.'],
          ['iii, because it contains G', 'G is the bass of V. You need C.']),
      ],
      revisit:
        'Figures with a dash show one voice moving over one bass note. Find both notes, find the first one in the chord before, hold it, and step down. Keep the resolution note out of the other upper voices.',
    },
    {
      id: '6.5',
      ced: 'FOR-1.B.1; PIT-3.E.1; RHY-3.B.1',
      title: 'Motives and How They Change',
      minutes: 10,
      summary:
        'A motive is a short idea that a phrase is built from. Composers repeat it, cut it, flip it, reverse it, stretch it and squeeze it.',
      body: R`### The smallest unit
A **motive** is a short melodic or rhythmic idea that comes back. Phrases are made from motives. The most famous one has four notes: short, short, short, long, at the start of Beethoven’s Fifth Symphony.

Changing a motive while keeping it recognizable is **motivic transformation**.

### Repeat or cut
- **Literal repetition:** the same pitches and rhythm again.
- **Sequential repetition:** the same shape again at another pitch level (next lesson).
- **Fragmentation:** only a piece of the motive is used. The pieces are **fragments**.

### Change the pitch
- **Melodic inversion:** turn it upside down. Up a third becomes **down** a third. The rhythm stays.

### Change the rhythm
- **Augmentation:** all note values get longer, usually **twice** as long.
- **Diminution:** all note values get shorter, usually **half** as long.

The proportions stay the same, and so do the pitches.

### Change both
- **Retrograde:** backward. The last note comes first, with its own length.

### Two traps
- **Melodic inversion** isn’t chord inversion. One flips a tune, and the other changes the bass note.
- **Diminution** isn’t a diminished interval. It is about time.

${steps({
        title: 'Motive in C major: G (quarter), A (eighth), B (eighth), D (half). Write three transformations.',
        steps: [
          { title: 'List the intervals', body: 'Up a 2nd, up a 2nd, up a 3rd.' },
          { title: 'Inversion', body: 'Start on G and go down a 2nd, down a 2nd, down a 3rd: G, F, E, C. Keep the rhythm.' },
          { title: 'Retrograde', body: 'Read it from the end: D (half), B (eighth), A (eighth), G (quarter).' },
          { title: 'Augmentation', body: 'Double each length: G (half), A (quarter), B (quarter), D (whole).' },
        ],
        answer: 'Inversion: G F E C. Retrograde: D B A G. Augmentation: G A B D in half, quarter, quarter, whole.',
      })}`,
      blocks: [
        sim('motive-lab', 'inversion'),
        sort('What changes?', ['Pitch only', 'Rhythm only', 'Both pitch and rhythm'],
          ['Augmentation', 'Rhythm only', 'Each note gets longer.'],
          ['Melodic inversion', 'Pitch only', 'The intervals change direction and the rhythm stays.'],
          ['Retrograde', 'Both pitch and rhythm', 'The order of the pitches and of the lengths is reversed.'],
          ['Diminution', 'Rhythm only', 'Each note gets shorter.']),
      ],
      precheck: ask('What is a motive?',
        ['A short idea that is repeated or varied to build phrases', 'It can be melodic, rhythmic or both.'],
        ['The chord that ends a phrase', 'That is part of a cadence.'],
        ['A complete melody with an antecedent and a consequent', 'That is a period.'],
        ['The mood of a piece', 'In music theory, a motive is made of notes.']),
      checkpoints: [
        ask('A motive is E up to G, then down to F. What is its melodic inversion, starting on E?',
          ['E down to C, then up to D', 'Up a 3rd becomes down a 3rd. Down a 2nd becomes up a 2nd.'],
          ['F up to G, then down to E', 'This is the retrograde.'],
          ['E up to G, then down to F, twice as slow', 'This is augmentation.'],
          ['F up to A, then down to G', 'This is a copy one step higher.']),
        ask('A theme in quarter and half notes returns in eighth and quarter notes with the same pitches. What is this?',
          ['Diminution', 'Every note is half as long.'],
          ['Augmentation', 'The notes would be longer.'],
          ['Fragmentation', 'The whole theme is there.'],
          ['Retrograde', 'The order of the notes hasn’t changed.']),
      ],
      revisit:
        'A motive is a short idea that builds phrases. Fragmentation cuts it. Inversion flips it. Retrograde plays it backward. Augmentation makes the notes longer, and diminution makes them shorter.',
    },
    {
      id: '6.6',
      ced: 'PIT-3.E.2',
      title: 'Melodic Sequence',
      minutes: 7,
      summary:
        'A melodic sequence repeats a segment right away at a new pitch level, usually moving by the same interval each time.',
      body: R`### Three things make a sequence
1. A melodic **segment** (the model).
2. One or more **copies**, transposed to another pitch level.
3. The copies come **immediately**, with nothing in between.

If the copy is at the same pitch, it is **literal repetition**. If the copy comes back much later, it is just a return of the idea.

### Describe it with an interval
Compare the **first note** of each copy.

- C D E, D E F, E F G: a sequence **up a step**.
- A G F, F E D, D C B: a sequence **down a third**.

The interval of transposition is usually **constant**. A sequence that goes up a third will normally go up a third again.

### Exact or in the key
A sequence normally stays in the key. The **sizes** of the intervals match (a second stays a second), but major and minor can change. C–D–E has two whole steps, and its copy E–F–G begins with a half step. It still counts.

### Famous examples
- The long “Gloria” in *Angels We Have Heard on High*: the pattern falls by step.
- The start of Beethoven’s Fifth: G G G E♭, then F F F D, one step lower.

### Use it in dictation
Sequences are a gift. Once you have written the model and heard where the first copy starts, you can **predict** the rest. Then use the next listening to confirm it.

${steps({
        title: 'You have written E D C E in C major and hear the pattern again starting on D, then on C. Finish it.',
        steps: [
          { title: 'Shape of the model', body: 'Down a 2nd, down a 2nd, up a 3rd.' },
          { title: 'First copy', body: 'From D: D, C, B, D.' },
          { title: 'Second copy', body: 'From C: C, B, A, C.' },
          { title: 'Check the interval', body: 'The first notes are E, D, C. Each copy is a step lower.' },
        ],
        answer: 'E D C E, D C B D, C B A C: a sequence down by step.',
      })}`,
      blocks: [
        sim('motive-lab', 'sequence'),
        sort('Sequence, literal repetition or neither?', ['Sequence', 'Literal repetition', 'Neither'],
          ['C D E, D E F, E F G', 'Sequence', 'Each copy is a step higher.'],
          ['G A G, G A G', 'Literal repetition', 'The pitch level doesn’t change.'],
          ['A G F, F E D', 'Sequence', 'The copy is a third lower.'],
          ['E F G, E F A', 'Neither', 'The copy starts on the same note but ends differently. It is a varied repetition.'],
          ['C D E G, D E F A', 'Sequence', 'Up a 2nd, up a 2nd, up a 3rd, both times.'],
          ['C E G, A F D', 'Neither', 'The first goes up and the second goes down, so the shape isn’t the same.']),
      ],
      precheck: ask('How is a sequence different from literal repetition?',
        ['The copy starts at another pitch level', 'The shape and the rhythm stay.'],
        ['The copy has another rhythm', 'The rhythm normally stays the same in both.'],
        ['The copy is played backward', 'That is retrograde.'],
        ['The copy comes after a contrasting phrase', 'In a sequence the copy follows immediately.']),
      checkpoints: [
        ask('A melody goes C B A, E D C, G F E. What is it?',
          ['A sequence up a third', 'The first notes are C, E and G.'],
          ['A sequence up a step', 'From C to E is a third.'],
          ['A sequence down a third', 'Each segment falls, but the copies start higher.'],
          ['A literal repetition', 'The pitch level changes.']),
        ask('In C major, the copy of C D E starts on E. Which notes keep the sequence in the key?',
          ['E F G', 'The interval sizes match, even though E to F is a half step.'],
          ['E F♯ G♯', 'This is an exact copy, but it leaves the key.'],
          ['E D C', 'This changes the direction.'],
          ['E G B', 'This changes the interval sizes.']),
      ],
      revisit:
        'A melodic sequence is a segment followed immediately by copies at another pitch level. The interval between copies is usually constant. Compare first notes to name it. In dictation, use the pattern to predict what comes next.',
    },
    {
      id: '6.7',
      ced: 'PIT-2.P.1',
      title: 'Harmonic Sequence',
      minutes: 8,
      summary:
        'A harmonic sequence repeats a group of chords at new pitch levels. Follow the bass or the roots to find the pattern.',
      body: R`### The same idea with chords
A **harmonic sequence** is a segment of **chords** followed immediately by one or more transpositions of it. The segment is usually **two chords** long, and the interval between copies usually stays the same.

### Two to know by ear
**Descending fifths.** The pair falls a fifth, and each copy starts a **step lower**.

- I–IV, vii°–iii, vi–ii, V–I

Every root is a fifth below the last one (or a fourth above it). It sounds as if it is falling home.

**Descending thirds.** Each copy starts a **third lower**.

- I–V, vi–iii, IV–I

This is the opening of Pachelbel’s Canon. After these six chords the pattern stops with IV–V.

### How to analyze one
1. Write the **roots** or numerals.
2. Group them in **pairs**.
3. Compare the first chord of each pair. Same distance each time? It is a sequence.

### Melody and harmony together
A harmonic sequence often comes with a **melodic sequence** on top, but not always. Each can happen alone. Listen to the bass **and** the tune.

### Why the usual rules relax
In a sequence you will see iii, or vii° in root position, going to unusual places. The ear follows the **pattern**, so these chords make sense. Tonic, predominant and dominant take over again when the pattern stops, usually near a cadence.

${steps({
        title: 'Name the pattern in G major: G C, F♯dim Bm, Em Am, D G.',
        steps: [
          { title: 'Numerals', body: 'I IV, vii° iii, vi ii, V I.' },
          { title: 'Inside the pair', body: 'G to C is down a fifth. F♯ to B, E to A and D to G are too.' },
          { title: 'From pair to pair', body: 'G, F♯, E, D: each pair starts one step lower.' },
        ],
        answer: 'It is a descending-fifths sequence. The model is I–IV, and it has three copies, each a step lower.',
      })}`,
      blocks: [
        sim('harmonic-sequence-lab'),
        sort('Harmonic sequence or not?', ['Harmonic sequence', 'Not a sequence'],
          ['I V, vi iii, IV I', 'Harmonic sequence', 'Each pair starts a third lower.'],
          ['I IV V I', 'Not a sequence', 'It is a T–PD–D–T phrase. No group is copied.'],
          ['ii V, I IV', 'Harmonic sequence', 'D–G, then C–F: the pair is copied a step lower.'],
          ['I V, I V', 'Not a sequence', 'The pair is repeated at the same pitch level.'],
          ['I vi, ii vii°, iii I', 'Harmonic sequence', 'Each pair starts a step higher, and its root falls a third.'],
          ['I vi IV V', 'Not a sequence', 'I–vi falls a third, but IV–V rises a step.']),
      ],
      precheck: ask('What is copied in a harmonic sequence?',
        ['A segment of chords', 'It returns at new pitch levels.'],
        ['One chord in different inversions', 'That is an arpeggiated bass or a prolonged chord.'],
        ['Only the melody', 'That is a melodic sequence.'],
        ['The cadence at the end of each phrase', 'A sequence follows immediately, inside a phrase.']),
      checkpoints: [
        ask('A sequence in C major begins with the pair Dm–G, then C–F. If it continues, which pair comes next?',
          ['Bdim–Em', 'Each pair starts a step lower: D, C, B.'],
          ['Am–Dm', 'This is two steps below C–F. It would come one pair later.'],
          ['Em–Am', 'This is a step above Dm–G.'],
          ['G–C', 'The roots fall a fifth, but the pair doesn’t start a step below C.']),
        ask('Why can root-position vii° appear in a descending-fifths sequence?',
          ['The pattern carries it, so it doesn’t have to act as a dominant', 'The ear follows the copies.'],
          ['Because it isn’t diminished in a sequence', 'It is still diminished in a major key.'],
          ['Because sequences only use primary chords', 'They use almost every chord in the key.'],
          ['Because the sequence has left the key', 'It normally stays in the key.']),
      ],
      revisit:
        'A harmonic sequence is a group of chords copied at new pitch levels, usually by a constant interval. Descending fifths: each pair starts a step lower. Pachelbel: each pair starts a third lower. Group the roots in pairs to find it.',
    },
  ],
};

export default pack;
