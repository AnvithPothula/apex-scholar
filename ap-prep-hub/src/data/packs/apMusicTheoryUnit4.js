/**
 * AP Music Theory Unit 4: Harmony and Voice Leading I (Chord Function,
 * Cadence, and Phrase) — study pack.
 *
 * Written against the AP Music Theory CED effective Fall 2026 (topics 4.1–4.5;
 * 4.1, 4.2 and 4.3 are split in two). The CED gives no unit weighting. The
 * special uses of 6/4 chords, sequences and phrase structure belong to later
 * units, so they are only named here.
 *
 * Two Apex audio simulations (Web Audio, no files): part-writing-lab (two
 * chords in four voices, with every broken rule named) and cadence-lab (name
 * the cadence by ear). The textbook map lists no intelligent textbook.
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
  slug: 'ap-music-theory/unit-4',
  subject: 'AP Music Theory',
  unit: 'Unit 4: Harmony and Voice Leading I',
  examWeight: 'no unit weighting (part-writing is tested directly in the free-response section)',
  intro:
    'You can name chords. Now you connect them. This unit gives you the rules composers of the 1700s followed when four voices move from chord to chord, and the way chords lead to a cadence. ' +
    'Several activities play sound, so use headphones if you can.',
  sections: [
    {
      id: '4.1a',
      ced: 'PIT-4.A.1–4',
      title: 'Soprano and Bass: How Two Voices Move',
      minutes: 8,
      summary:
        'Two voices can move in parallel, similar, oblique or contrary motion. Good voice leading keeps them smooth and independent, so it avoids parallel fifths and octaves.',
      body: String.raw`### What voice leading is
**Voice leading** is how each voice moves from one chord to the next. There are two goals: every line should be **smooth**, and every line should sound **independent**.

### Four kinds of motion
| Motion | What happens |
|---|---|
| **Parallel** | Same direction, **same** interval |
| **Similar** | Same direction, **different** intervals |
| **Oblique** | One voice **stays**, the other moves |
| **Contrary** | **Opposite** directions |

Contrary motion gives the most independence. Use a **mix** of all four.

### The rules for every voice
- Move mostly by **step**. Keep **common tones** in the same voice.
- Use only these melodic intervals: seconds, thirds, perfect fourths and perfect fifths. (The **bass** may leap more.)
- Avoid melodic **augmented and diminished** intervals.
- The **leading tone** in the soprano or bass must **step up** to the tonic.

### The most famous rule
**No parallel fifths or octaves.** If two voices form a perfect fifth and both move, they must not form a perfect fifth again. The same is true for octaves and unisons. The two voices blend so well that they stop sounding like two.

This counts even if the voices move in **opposite** directions. It doesn’t count if the notes simply **repeat**.

### Two more for the outer voices
- Never use more than **three** thirds in a row, or three sixths in a row.
- Avoid a **cross relation**: don’t follow a note in one voice with its altered form (F, then F♯) in another voice.`,
      blocks: [
        sort('Name the motion', ['Parallel', 'Similar', 'Oblique', 'Contrary'],
          ['Soprano up a 2nd, bass up a 2nd', 'Parallel', 'Same direction and the same interval.'],
          ['Soprano up a 2nd, bass up a 4th', 'Similar', 'Same direction, but different intervals.'],
          ['Soprano stays, bass down a 5th', 'Oblique', 'One voice holds its note.'],
          ['Soprano down a 2nd, bass up a 2nd', 'Contrary', 'They move toward each other.'],
          ['Soprano down a 3rd, bass down a 5th', 'Similar', 'Both go down, by different amounts.'],
          ['Soprano up a 3rd, bass down a 2nd', 'Contrary', 'They move apart.']),
      ],
      precheck: ask('Which motion makes two voices sound most independent?',
        ['Contrary', 'The voices go in opposite directions.'],
        ['Parallel', 'The voices copy each other.'],
        ['No motion', 'Both voices just repeat.'],
        ['Similar', 'They go the same way, so they are less independent.']),
      checkpoints: [
        ask('Bass C to D, soprano G to A, both up. What is the problem?',
          ['Parallel fifths', 'C–G and D–A are both perfect fifths, and both voices move.'],
          ['Parallel octaves', 'C–G is a fifth, not an octave.'],
          ['A cross relation', 'No note is altered.'],
          ['An unresolved leading tone', 'The leading tone of C major is B.']),
        ask('Which melodic move should a soprano avoid?',
          ['F up to G♯', 'It is an augmented second.'],
          ['F up to G', 'It is a step.'],
          ['C up to F', 'A perfect fourth is allowed.'],
          ['C up to E', 'A major third is allowed.']),
      ],
      revisit:
        'Parallel, similar, oblique, contrary. Mostly steps, keep common tones, no augmented or diminished melodic intervals. Leading tone in an outer voice rises. No parallel fifths, octaves or unisons.',
    },
    {
      id: '4.1b',
      ced: 'PIT-2.E–G, PIT-3.D, RHY-2.C',
      title: 'Writing a Bass Line under a Melody',
      minutes: 8,
      summary:
        'A bass note under a melody suggests a chord. Choose chords that contain each melody note, follow a normal progression, and give the bass a shape of its own.',
      body: String.raw`### What the exam asks
You get a melody in the style of an 18th-century chorale. You write a **bass line** and label the chords with **Roman and Arabic numerals**.

### How to choose
1. **Mark the cadence first.** Find where the phrase ends and choose V to I, or a stop on V.
2. **List the chords** that contain each melody note. Under D in C major you can use V, ii or vii°.
3. **Pick a normal progression.** You can do the whole task with **I, ii, IV and V** and their inversions.
4. **Check the two lines** for parallel fifths and octaves.

### What makes a good bass line
- **More leaps** than the upper voices: thirds, fourths, fifths, sixths and octaves. After an **octave** leap, turn around.
- Two leaps in the same direction only if the notes spell a **triad**.
- A **repeated** note or chord should start on a **strong beat**, except at the start of a phrase.
- Mostly **quarter notes**. A line of only half notes isn’t in style.

${steps({
        title: 'Harmonize E D C B C in C major, one chord on each note.',
        steps: [
          { title: 'Plan the end', body: 'B to C on top is the leading tone going home. Use V to I: bass G to C.' },
          { title: 'First note', body: 'E is in the tonic chord. Start on I with C in the bass.' },
          { title: 'Second note', body: 'D is in V. Put B in the bass, so the chord is $\\text{V}^6$. The bass steps down.' },
          { title: 'Third note', body: 'The B in the bass is a leading tone, so it steps up to C. C with C on top is I.' },
          { title: 'Check', body: 'Bass: C B C G C. The outer intervals are a 3rd, 3rd, octave, 3rd and octave. There are no parallel fifths or octaves.' },
        ],
        answer: '$\\text{I} \\;\\; \\text{V}^6 \\;\\; \\text{I} \\;\\; \\text{V} \\;\\; \\text{I}$',
      })}

### Taking dictation of outer voices
In a harmonic dictation, write the **soprano and bass** first. They give the best clues to the chords. The soprano must be in the **right octave**. A bass note in the wrong octave is accepted.`,
      blocks: [
        sort('Can this chord go under the melody note? (C major)', ['Yes', 'No'],
          ['V under a D', 'Yes', 'G B D contains D.'],
          ['IV under an A', 'Yes', 'F A C contains A.'],
          ['I under an F', 'No', 'C E G has no F.'],
          ['ii under an F', 'Yes', 'D F A contains F.'],
          ['V under a C', 'No', 'G B D has no C.']),
      ],
      precheck: ask('In what order is it safest to plan a bass line?',
        ['Cadence first, then the rest', 'The cadence has the fewest good choices.'],
        ['Left to right without a plan', 'You may arrive at the end with no good cadence.'],
        ['All root-position chords, then stop', 'That often gives a jumpy line with parallels.'],
        ['Highest notes first', 'Pitch height doesn’t decide the harmony.']),
      checkpoints: [
        ask('In C major, the melody note is A. Which chord fits?',
          ['ii', 'D F A contains A.'],
          ['V', 'G B D doesn’t contain A.'],
          ['I', 'C E G doesn’t contain A.'],
          ['vii°', 'B D F doesn’t contain A.']),
        ask('Which bass line fits the chorale style best?',
          ['Mostly quarter notes, with steps and some leaps', 'It is steady and still has shape.'],
          ['Only half notes', 'That isn’t typical of the style.'],
          ['One note held to the end', 'The harmony has to change.'],
          ['Leaps of a seventh on every beat', 'Sevenths aren’t among the usual leaps.']),
      ],
      revisit:
        'Cadence first. Each melody note must belong to its chord. I, ii, IV and V are enough. Bass: steps plus leaps, turn after an octave, mostly quarter notes. Then check the outer voices for parallels.',
    },
    {
      id: '4.2a',
      ced: 'DES-1.C, PIT-4.A.5, PIT-4.B, PIT-4.C.3–4',
      title: 'Writing One Chord for Four Voices',
      minutes: 7,
      summary:
        'Four-part writing uses soprano, alto, tenor and bass. Spell the chord correctly, double a safe note, and keep the upper voices within an octave of each other.',
      body: String.raw`### SATB
From top to bottom: **soprano, alto, tenor, bass**. Soprano and alto share the treble staff, and tenor and bass share the bass staff. The voices must stay in this order. If they don’t, it is **voice crossing**.

### Spelling
Every chord needs the right notes and **accidentals**. In a minor key, raise the leading tone in V and vii°.

### Doubling
A triad has three notes and you have four voices, so one note appears twice.

| Chord | Double |
|---|---|
| Root position | The **root**, when you can |
| First inversion | Any note that isn’t a tendency tone |
| Second inversion (6 over 4) | The **bass** (the fifth) |
| Seventh chord with no fifth | The **root** |

**Never double a tendency tone:** the **leading tone** or the **seventh** of a chord. Both must resolve in one direction, so two copies would move in parallel octaves.

### Leaving a note out
- **Inverted** chords must be **complete**.
- A root-position seventh chord may leave out the **fifth**.
- After a complete root-position V7, the tonic chord may have **three roots and a third**.
- Never leave out the **third**. Without it you can’t tell major from minor.

### Spacing
- Soprano to alto: **no more than an octave**.
- Alto to tenor: **no more than an octave**.
- Tenor to bass: may be **more** than an octave.

In **close position**, the upper three voices are as near to each other as possible. Any other spacing is **open position**.`,
      blocks: [
        sort('Is it allowed?', ['Allowed', 'An error'],
          ['Tenor and bass a twelfth apart', 'Allowed', 'The gap above the bass can be large.'],
          ['Soprano and alto a tenth apart', 'An error', 'Upper voices stay within an octave.'],
          ['Two leading tones in a V chord', 'An error', 'Never double a tendency tone.'],
          ['Two roots in a root-position triad', 'Allowed', 'This is the best doubling.'],
          ['A V7 in root position without its fifth', 'Allowed', 'Double the root instead.'],
          ['A triad without its third', 'An error', 'The quality would be unclear.']),
      ],
      precheck: ask('A G major triad is V in C major. Which note should you not double?',
        ['B', 'B is the leading tone.'],
        ['G', 'The root is the best note to double.'],
        ['D', 'The fifth may be doubled.'],
        ['None of them may be doubled', 'Four voices need one doubled note.']),
      checkpoints: [
        ask('From the top: E5, G4, C4, C3. What is true of this C major chord?',
          ['It is correct, with the root doubled', 'All the notes are there and the spacing is fine.'],
          ['Soprano and alto are too far apart', 'G4 to E5 is a sixth.'],
          ['The third is missing', 'E is the third.'],
          ['The leading tone is doubled', 'C is the tonic.']),
        ask('What should you double in a 6 over 4 chord?',
          ['The bass', 'It is the fifth of the chord.'],
          ['The leading tone', 'Never double it.'],
          ['The third', 'The rule for this chord is always the bass.'],
          ['Nothing', 'Four voices need one doubled note in a triad.']),
      ],
      revisit:
        'SATB order. Double the root, the bass in 6 over 4, and never the leading tone or a seventh. Inversions are complete. Keep the third. Soprano–alto and alto–tenor within an octave.',
    },
    {
      id: '4.2b',
      ced: 'PIT-4.A.3, PIT-4.C.1–2, PIT-4.D',
      title: 'Connecting Two Chords',
      minutes: 10,
      summary:
        'Move each upper voice to the nearest note of the next chord, then check every pair of voices. Learn to spot parallels, overlap, direct fifths and bad leaps.',
      body: String.raw`### A method that works
1. Write the **bass**.
2. Keep any **common tone** in the same voice.
3. Move the other voices to the **nearest** note of the new chord.
4. If no note is shared, as in **IV to V**, move the upper voices in **contrary motion** to the bass.
5. Check all **six pairs** of voices.

### Errors to look for
- **Parallel fifths, octaves or unisons** between any two voices.
- **Overlap:** a voice moves past the note its neighbor **just left**. The voices don’t cross, but the ear loses track of them.
- **Direct (hidden) fifths or octaves:** soprano and bass move in the **same direction** into a perfect fifth or octave, and the soprano **leaps**. If the soprano moves by step, it is fine.
- **Rising unequal fifths:** a diminished fifth moves up to a perfect fifth. A diminished fifth should close **inward to a third**.

### First inversion helps
In a **first inversion** chord, the bass can move by step and you avoid many parallels. The same rules apply.

### Try it
Each task in the simulation gives you a finished first chord and a second chord **with mistakes**. Move the voices until no problem is left. **IV to V** is the best place to start.

### Six pairs in ten seconds
Look for a fifth or an octave in the **first** chord only. Those are the only pairs that can become parallels. Then see whether the same two voices make that interval again.`,
      blocks: [
        sim('part-writing-lab', 'triads'),
        sort('Name the error', ['Parallel fifths', 'Overlap', 'Direct octave', 'Bad leap'],
          ['Bass F to G, tenor C to D', 'Parallel fifths', 'F–C and G–D are both perfect fifths.'],
          ['Soprano leaps up into an octave with a rising bass', 'Direct octave', 'Same direction, with a leap on top.'],
          ['Alto sings F, then G♯', 'Bad leap', 'It is an augmented second.'],
          ['Tenor rises above the alto’s last note', 'Overlap', 'The lines get confused.'],
          ['Bass D to E, soprano A to B', 'Parallel fifths', 'D–A, then E–B.']),
      ],
      precheck: ask('IV and V share no notes. How should the upper voices move?',
        ['Down, while the bass goes up', 'Contrary motion avoids parallels.'],
        ['Up by step with the bass', 'Everything would move in parallel.'],
        ['They should stay where they are', 'They must move to notes of the new chord.'],
        ['By leaps of a seventh', 'Upper voices should move smoothly.']),
      checkpoints: [
        ask('Soprano D to C, bass G up to C, in a V to I progression. Is this a direct octave?',
          ['No, because the voices move in contrary motion', 'The rule is about motion in the same direction.'],
          ['Yes, because they arrive on an octave', 'The direction matters too.'],
          ['Yes, because the bass leaps', 'The rule looks at the soprano’s leap in similar motion.'],
          ['No, because C is the tonic', 'The scale degree doesn’t matter for this rule.']),
        ask('In A minor, alto F4 moves to G♯4 as iv goes to V. What is the best fix?',
          ['Move the alto down to E4', 'F to E is a step, and another voice can take G♯.'],
          ['Write G♮ instead', 'V in minor needs the raised leading tone.'],
          ['Leave out G♯', 'It is the third of the chord.'],
          ['Move the alto up to B4', 'That is an augmented fourth.']),
      ],
      revisit:
        'Bass, common tones, nearest notes, then six pairs. IV to V: upper voices go down as the bass goes up. Watch for parallels, overlap, direct fifths and octaves with a soprano leap, and augmented seconds.',
    },
    {
      id: '4.3a',
      ced: 'PIT-2.H',
      title: 'Harmonic Function: Where Chords Want to Go',
      minutes: 7,
      summary:
        'In tonal music each chord has a job: tonic, predominant or dominant. The normal order is tonic, predominant, dominant, tonic. Going from V back to IV is a retrogression.',
      body: String.raw`### Tonal music
Music is **tonal** when one pitch, the **tonic**, is the center and all other pitches relate to it. The style of about **1650 to 1900** that works this way is called **common practice**.

### Three jobs
| Function | Chords | Feeling |
|---|---|---|
| **Tonic** | I, often vi | At home |
| **Predominant** | ii, IV | Moving away |
| **Dominant** | V, V7, vii° | Must resolve |

The smallest complete progression is **tonic – dominant – tonic**. The full one is:

**tonic → predominant → dominant → tonic**

### Useful habits
- **ii and IV** lead to **V**. IV can go to ii first, but ii doesn’t go back to IV.
- **vi** often comes between I and a predominant: I vi ii V I. The roots fall by thirds and fifths.
- **vii°** acts like V without its root, so it goes to I.
- **V to IV** is common in rock and blues. In common-practice style it is a **retrogression**, and you should avoid it.

### Harmonic rhythm
**Harmonic rhythm** is how often the chord changes. It has nothing to do with how fast the notes are. Many phrases **speed up** the harmonic rhythm as they near the cadence, for example from one chord per measure to one per beat.

### Name the function first
In analysis, ask “tonic, predominant or dominant?” before you write a numeral. If your answer gives V to IV or ii to I, look again. You may have misread a chord.`,
      blocks: [
        sort('Which function?', ['Tonic', 'Predominant', 'Dominant'],
          ['IV', 'Predominant', 'It leads to V.'],
          ['vii°6', 'Dominant', 'It contains the leading tone and goes to I.'],
          ['I6', 'Tonic', 'An inversion keeps its function.'],
          ['ii6', 'Predominant', 'It is one of the most common ways to reach V.'],
          ['V7', 'Dominant', 'It has the strongest pull to I.']),
        sort('Normal progression or not?', ['Normal', 'Retrogression'],
          ['I IV V I', 'Normal', 'Tonic, predominant, dominant, tonic.'],
          ['I V IV I', 'Retrogression', 'V goes back to IV.'],
          ['I vi ii V I', 'Normal', 'The roots fall toward the dominant.'],
          ['I ii6 V7 I', 'Normal', 'This is a very common ending.']),
      ],
      precheck: ask('What does a predominant chord do?',
        ['It leads to the dominant', 'ii and IV are the usual ones.'],
        ['It ends the piece', 'The tonic does that.'],
        ['It always comes first', 'Phrases usually begin on the tonic.'],
        ['It has the leading tone', 'That is a feature of dominant chords.']),
      checkpoints: [
        ask('Which chord best fills the blank? I – ii – ___ – I',
          ['V', 'A predominant leads to a dominant.'],
          ['IV', 'It is also a predominant, and ii doesn’t normally go to it.'],
          ['vi', 'It doesn’t give the pull to I.'],
          ['iii', 'It isn’t a dominant chord.']),
        ask('A phrase has one chord in each of measures 1 and 2, then four chords in measure 3. What happens?',
          ['The harmonic rhythm speeds up', 'Chords change more often.'],
          ['The tempo speeds up', 'The beat stays the same.'],
          ['The meter changes', 'Nothing here changes the meter.'],
          ['The key changes', 'More chords don’t mean a new key.']),
      ],
      revisit:
        'Tonic (I, vi), predominant (ii, IV), dominant (V, V7, vii°). Order: T, PD, D, T. V to IV is a retrogression. Harmonic rhythm is how often chords change, and it often speeds up near a cadence.',
    },
    {
      id: '4.3b',
      ced: 'PIT-2.I',
      title: 'Cadences: How Phrases End',
      minutes: 8,
      summary:
        'A cadence is a point of rest. Perfect authentic and plagal cadences sound finished. Imperfect authentic, half and deceptive cadences leave something open.',
      body: String.raw`### Five cadences
| Cadence | Chords | Finished? |
|---|---|---|
| **Perfect authentic** (PAC) | V–I | Yes |
| **Imperfect authentic** (IAC) | V–I | Not fully |
| **Half** (HC) | ends on V | No |
| **Deceptive** (DC) | V–vi | No |
| **Plagal** (PC) | IV–I | Yes |

### Perfect or imperfect?
A V–I cadence is **perfect** only if it passes **both** tests:
1. Both chords are in **root position**.
2. The **tonic** is in the **soprano** of the last chord.

If one test fails, it is **imperfect**.

### By ear
1. Does it sound **finished**? Then it is authentic or plagal.
2. Does it stop on a chord that wants to go on? **Half**.
3. Does the bass go **up a step** where you expected home? **Deceptive**. In a minor key, V goes to VI, which is major.
4. For V–I, listen to the **top note**. If you can sing “do” with it, it is perfect.
5. No leading tone, and an “amen” sound? **Plagal**.

### Picardy third
A piece in a **minor** key sometimes ends on a **major** tonic chord. The raised third is a **Picardy third**. In A minor, the last chord has C♯.

### Why it matters
Cadences are the punctuation of music. A half cadence works like a comma and a perfect authentic cadence works like a full stop. In Unit 8 they help you name whole forms.`,
      blocks: [
        sim('cadence-lab'),
        sort('Name the cadence (C major)', ['PAC', 'IAC', 'Half', 'Deceptive', 'Plagal'],
          ['V7 to I, root position, C on top', 'PAC', 'It passes both tests.'],
          ['V to I, root position, E on top', 'IAC', 'The soprano isn’t on the tonic.'],
          ['ii6 to V', 'Half', 'It stops on V.'],
          ['V to vi', 'Deceptive', 'The ear expected I.'],
          ['IV to I at the end of a hymn', 'Plagal', 'This is the “amen.”'],
          ['V6 to I, C on top', 'IAC', 'The V chord is inverted.']),
      ],
      precheck: ask('Which cadence ends on V?',
        ['Half', 'It leaves the phrase open.'],
        ['Plagal', 'It ends on I.'],
        ['Deceptive', 'It ends on vi.'],
        ['Perfect authentic', 'It ends on I.']),
      checkpoints: [
        ask('In G major, the last two chords are D7 and G, both in root position. The soprano ends on B. Which cadence is it?',
          ['Imperfect authentic', 'B is the third of the chord, not the tonic.'],
          ['Perfect authentic', 'The soprano would need to end on G.'],
          ['Half', 'It ends on I.'],
          ['Plagal', 'D7 is V7, not IV.']),
        ask('A piece in D minor ends on D F♯ A. What is the F♯ called?',
          ['A Picardy third', 'It makes the final minor tonic major.'],
          ['A leading tone', 'The leading tone in D minor is C♯.'],
          ['A cross relation', 'That is an altered note next to its original in another voice.'],
          ['A chordal seventh', 'The chord is a triad.']),
      ],
      revisit:
        'PAC: V–I, root positions, tonic on top. IAC: V–I that fails a test. HC ends on V. DC: V–vi. PC: IV–I. Picardy third: a major tonic at the end of a minor piece.',
    },
    {
      id: '4.4',
      ced: 'PIT-4.A.6–9',
      title: 'Voice Leading with Seventh Chords',
      minutes: 8,
      summary:
        'A chordal seventh is a tendency tone. Approach it by common tone or step, never double it, and resolve it down by step.',
      body: String.raw`### Life of a seventh
**1. Approach it gently.** The seventh should be a **common tone** or come by **step**. If neither works, an **upward leap** is possible.

**2. Never double it.**

**3. Resolve it down by step.** This is the rule that students break most often.

### V7 to I
In C major, V7 is G B D F. Two notes pull:
- **B**, the leading tone, goes **up** to C.
- **F**, the seventh, goes **down** to E.

Together they form a **diminished fifth** or an **augmented fourth**. A diminished fifth closes **in** to a third, and an augmented fourth opens **out** to a sixth.

### Why one chord is often incomplete
When both chords are in root position, one of them usually loses its **fifth**:
- **Complete V7 → I with three roots and a third.** Everyone resolves properly.
- **V7 without its fifth and with two roots → complete I.** The second root stays as a common tone.

### Can the leading tone fall?
In an **inner** voice (alto or tenor), it may drop to the fifth of the tonic chord to make the chord complete. In the **soprano or bass** it must rise.

### Try it
Fix **V7 to I** first. Then try **ii6 to V7** and find out why the F can stay in the same voice.`,
      blocks: [
        sim('part-writing-lab', 'sevenths'),
        sort('Where must this note go? (V7 to I in C major)', ['Up a step', 'Down a step', 'Free to stay or move'],
          ['F in the alto', 'Down a step', 'It is the seventh, so it falls to E.'],
          ['B in the soprano', 'Up a step', 'It is a leading tone in an outer voice.'],
          ['G in the tenor', 'Free to stay or move', 'It is a common tone of both chords.'],
          ['F in the soprano', 'Down a step', 'The seventh falls in any voice.']),
      ],
      precheck: ask('How does a chordal seventh resolve?',
        ['Down by step', 'This is true in almost every case.'],
        ['Up by step', 'That is the leading tone.'],
        ['Up a third', 'Sevenths don’t leap away.'],
        ['It is held forever', 'It may be held for a while, but then it steps down.']),
      checkpoints: [
        ask('In F major, V7 is C E G B♭. Where do E and B♭ go in the tonic chord?',
          ['E up to F and B♭ down to A', 'The leading tone rises and the seventh falls.'],
          ['E down to C and B♭ up to C', 'The seventh must not rise here.'],
          ['Both up by step', 'B♭ is the seventh.'],
          ['Both down by step', 'E is the leading tone.']),
        ask('A complete root-position V7 resolves to I with three roots and a third. Is this acceptable?',
          ['Yes, the fifth of the tonic chord may be missing here', 'Correct resolution matters more than the fifth.'],
          ['No, a triad must always have a fifth', 'This is the standard exception.'],
          ['No, the root may appear only twice', 'Three roots are allowed after a complete V7.'],
          ['Yes, but only in minor keys', 'It works in both modes.']),
      ],
      revisit:
        'Seventh: approach by common tone or step, don’t double, resolve down. Leading tone up in outer voices. Complete V7 to I with three roots, or V7 without its fifth to a complete I.',
    },
    {
      id: '4.5',
      ced: 'PIT-4.A.8, PIT-4.A.10–12',
      title: 'Inverted Sevenths and vii°7',
      minutes: 8,
      summary:
        'Inverted seventh chords must be complete, and they let the bass move by step. The note in the bass follows its own tendency. Leading-tone sevenths can replace V7 or decorate the tonic.',
      body: String.raw`### Inversions smooth the bass
Because an inverted V7 usually moves by step, resolving it is almost automatic:

| Chord | Bass (C major) | Goes to |
|---|---|---|
| $\text{V}^6_5$ | B | C, so **I** |
| $\text{V}^4_3$ | D | C or E, so **I** or **I6** |
| $\text{V}^4_2$ | F | E, so **I6** |

Look at the last one. The **seventh is in the bass**, and it must fall by step. So $\text{V}^4_2$ goes to **I6** and not to I.

### Three rules
- Inverted seventh chords are **complete**: all four notes, one in each voice.
- Nothing is doubled, so **no tendency tone** is doubled.
- Each tendency tone **resolves**, in the bass too.

### One exception
In **I – $\text{V}^4_3$ – I6**, the bass climbs 1, 2, 3. The seventh may **step up** here, moving in parallel with the bass. The diminished fifth may also rise to a perfect fifth in this pattern.

### Leading-tone seventh chords
- In **minor**: **vii°7**, fully diminished. In A minor it is G♯ B D F.
- In **major**: **viiø7**, half-diminished. In C major it is B D F A.

They have two jobs:
1. **Replace V or V7** before the tonic.
2. **Prolong the tonic** when they stand between two tonic chords, with stepwise voices.

Be careful with the fifths. In vii°7, a diminished fifth must not **rise** to a perfect fifth. Often the tonic chord has a **doubled third** as a result, and that is fine.`,
      blocks: [
        sim('part-writing-lab', 'inversions'),
        sort('Which tonic chord comes next? (C major)', ['I', 'I6'],
          ['V6/5, with B in the bass', 'I', 'The leading tone rises to C.'],
          ['V4/2, with F in the bass', 'I6', 'The seventh falls to E.'],
          ['V7 in root position, at a final cadence', 'I', 'G goes to C.'],
          ['V4/3, when the bass walks C D E', 'I6', 'The bass continues up to E.']),
      ],
      precheck: ask('Why does V4/2 go to I6?',
        ['The seventh is in the bass and must step down to the third', 'In C major, F falls to E.'],
        ['The root is in the bass', 'The seventh is in the bass.'],
        ['I6 is louder', 'Loudness isn’t a reason.'],
        ['The leading tone is in the bass', 'That is V6/5.']),
      checkpoints: [
        ask('In D major, what is the bass note of $\\text{V}^6_5$, and where does it go?',
          ['C♯, up to D', 'V7 is A C♯ E G. Its third, the leading tone, is in the bass.'],
          ['G, down to F♯', 'That is V4/2.'],
          ['E, down to D', 'That is V4/3.'],
          ['A, up to D', 'That is root position.']),
        ask('Which statement about vii°7 is correct?',
          ['It can take the place of V7 before the tonic', 'It shares three notes with V7.'],
          ['It is a predominant chord', 'It has a dominant function.'],
          ['It should have a doubled leading tone', 'Never double a tendency tone.'],
          ['It has no seventh', 'The 7 in its name shows that it has one.']),
      ],
      revisit:
        'Inverted sevenths are complete, with nothing doubled. V6/5 to I, V4/3 to I or I6, V4/2 to I6. Exception: the seventh may rise in I – V4/3 – I6. vii°7 and viiø7 replace V7 or prolong the tonic.',
    },
  ],
};

export default pack;
