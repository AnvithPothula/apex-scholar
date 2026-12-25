/**
 * AP Music Theory Unit 2: Music Fundamentals II — study pack.
 *
 * Written against the AP Music Theory CED effective Fall 2026 (topics
 * 2.1–2.13; 2.11 and 2.12 share a section). The CED gives no unit weighting.
 * Its boundary statements are taught as exam notes: no letter names of keys
 * in the listening section, and no memorizing which instrument transposes how.
 *
 * Four Apex audio simulations (Web Audio, no files): scale-forms-lab (minor,
 * pentatonic, whole-tone, chromatic), interval-lab (size, quality, inversion),
 * texture-lab (one traditional round in five textures) and rhythm-lab
 * (syncopation, hemiola, two against three, triplets, 5/8). The textbook map
 * lists no intelligent textbook for this course.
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
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-music-theory/unit-2',
  subject: 'AP Music Theory',
  unit: 'Unit 2: Music Fundamentals II',
  examWeight: 'no unit weighting (fundamentals underpin the whole exam)',
  intro:
    'Minor keys, intervals, melody, texture and rhythm. Half of this unit is about naming what you see, and half is about naming what you hear. ' +
    'Four of the activities play sound, so use headphones if you can.',
  sections: [
    {
      id: '2.1',
      ced: 'PIT-1.G',
      title: 'The Three Minor Scales',
      minutes: 7,
      summary:
        'Natural minor follows the key signature. Harmonic minor raises the 7th note. Melodic minor raises the 6th and 7th going up, and goes back to natural minor coming down.',
      body: String.raw`### Start from natural minor
The **natural minor** scale has this pattern of whole (W) and half (H) steps:

**W H W W H W W**

A natural minor is A B C D E F G A. Its 3rd, 6th and 7th notes are each a half step lower than in A major.

### Why change it?
In natural minor, the 7th note is a **whole step** below the tonic. It doesn't pull home very strongly. So composers raise it.

| Form | What changes | In A minor |
|---|---|---|
| **Natural** | Nothing | A B C D E F G A |
| **Harmonic** | 7 is raised | A B C D E F **G♯** A |
| **Melodic, going up** | 6 and 7 are raised | A B C D E **F♯ G♯** A |
| **Melodic, coming down** | Same as natural | A G F E D C B A |

- **Harmonic** minor has a leading tone, which is good for chords. It leaves a gap of three half steps between 6 and 7.
- **Melodic** minor closes that gap, so it is easier to sing.

### Writing them
The raised notes are written with an **accidental** next to the note. They never go in the key signature.

"Raised" doesn't always mean a sharp. In C minor, the 7th is B♭, so raising it gives **B natural**.

### Hearing them
Listen to the **top** of the scale as it goes up:
- a whole step into the tonic: natural
- a wide, unusual gap: harmonic
- it sounds like major at the top: melodic`,
      blocks: [sim('scale-forms-lab')],
      precheck: ask('Which note is raised in harmonic minor?',
        ['The 7th', 'This makes a leading tone a half step below the tonic.'],
        ['The 3rd', 'Raising the 3rd would make it sound major.'],
        ['The 5th', 'The 5th is the same in every form.'],
        ['The 2nd', 'The 2nd never changes.']),
      checkpoints: [
        ask('What are the last three notes of E melodic minor going up?',
          ['C♯ D♯ E', 'Both 6 (C) and 7 (D) are raised.'],
          ['C D E', 'That is natural minor.'],
          ['C D♯ E', 'That is harmonic minor.'],
          ['C♯ D E', 'The 7th has to be raised too.']),
        ask('How do you write the raised 7th in G harmonic minor?',
          ['F♯, with a sharp beside the note', 'G minor has F natural, and raising it gives F♯.'],
          ['G♭, with a flat beside the note', 'It sounds the same, but the 7th note must be some kind of F.'],
          ['F♯, added to the key signature', 'Raised notes in minor are never in the key signature.'],
          ['F natural, with no accidental', 'That is natural minor.']),
      ],
      revisit:
        'Natural: W H W W H W W. Harmonic: raise 7. Melodic: raise 6 and 7 going up, natural coming down. Raised notes use accidentals, not the key signature.',
    },
    {
      id: '2.2',
      ced: 'PIT-1.H–I',
      title: 'Relative Keys and Minor Key Signatures',
      minutes: 6,
      summary:
        'Every major key shares its key signature with a relative minor key. The minor tonic is the 6th note of the major scale, three half steps below the major tonic.',
      body: String.raw`### Same signature, different home
**Relative keys** share a key signature but have different tonics. D major and B minor both have two sharps.

**Major to minor:** go to the **6th** note of the major scale. That is also three half steps **down** from the tonic.
**Minor to major:** go to the **3rd** note of the minor scale, three half steps **up**.

Count letter names too. From D down to its relative minor is D, C, **B**: three letters.

### Minor key signatures
| Accidentals | Sharp keys | Flat keys |
|---|---|---|
| 0 | A minor | A minor |
| 1 | E minor | D minor |
| 2 | B minor | G minor |
| 3 | F♯ minor | C minor |
| 4 | C♯ minor | F minor |
| 5 | G♯ minor | B♭ minor |
| 6 | D♯ minor | E♭ minor |
| 7 | A♯ minor | A♭ minor |

### Is it major or minor?
The key signature gives you two choices. To decide, look at the music:
- Which note does it **end** on? Is that note in the bass at the end?
- Is there a raised 7th, such as G♯ in a piece with no key signature? That points to **minor**.

**Mode** means whether a key is major or minor.

### On the exam
In the listening section, you won't have to give the letter name of a key. You might be asked whether the music moves to the **relative minor**.`,
      blocks: [
        sort('Which is the relative minor?', ['A minor', 'E minor', 'D minor', 'C minor'],
          ['F major', 2, 'One flat. D is the 6th note of F major.'],
          ['C major', 0, 'No sharps or flats.'],
          ['E♭ major', 3, 'Three flats. C is the 6th note of E♭ major.'],
          ['G major', 1, 'One sharp. E is the 6th note of G major.']),
      ],
      precheck: ask('What do relative keys share?',
        ['The same key signature', 'Their tonics are different.'],
        ['The same tonic', 'Those are parallel keys.'],
        ['The same mode', 'One is major and the other is minor.'],
        ['Nothing', 'They share all seven notes of the key signature.']),
      checkpoints: [
        ask('Which key is the relative minor of A major?',
          ['F♯ minor', 'It has three sharps too, and F♯ is the 6th note of A major.'],
          ['A minor', 'That is the parallel minor.'],
          ['F minor', 'It has four flats. The 6th note of A major is F♯.'],
          ['C♯ minor', 'It has four sharps and is the relative of E major.']),
        ask('A piece has two flats, ends on G and often uses F♯. What key is it in?',
          ['G minor', 'Two flats, a G ending and a raised 7th all point to G minor.'],
          ['B♭ major', 'The signature fits, but the ending and the F♯ don’t.'],
          ['G major', 'G major has one sharp.'],
          ['D minor', 'D minor has one flat.']),
      ],
      revisit:
        'Relative keys share a signature. Major → 6th note = minor tonic. Minor → 3rd note = major tonic. Check the ending and any raised 7th to choose the mode.',
    },
    {
      id: '2.3',
      ced: 'PIT-1.J',
      title: 'How Keys Are Related',
      minutes: 5,
      summary:
        'Parallel keys share a tonic. Closely related keys differ by no more than one accidental. Everything else is distantly related, including parallel keys.',
      body: String.raw`### Four words
| Relationship | Meaning | From D major |
|---|---|---|
| **Relative** | Same key signature | B minor |
| **Parallel** | Same tonic, other mode | D minor |
| **Closely related** | Signatures differ by 0 or 1 accidental | Five keys (below) |
| **Distantly related** | Signatures differ by 2 or more | F major, for example |

### Finding the five closely related keys
D major has two sharps. So its closely related keys have one, two or three sharps:
- **2 sharps:** B minor (the relative)
- **3 sharps:** A major and F♯ minor
- **1 sharp:** G major and E minor

Another way: build a chord on each note of the major scale. Every note that gives a **major or minor** chord is the tonic of a closely related key. That is notes 2, 3, 4, 5 and 6.

### The trap
Parallel keys look close, because they share a tonic. But D major has two sharps and D minor has one flat. That is a difference of three, so **parallel keys are distantly related**.`,
      blocks: [
        sort('How is each key related to G major?', ['Relative', 'Parallel', 'Closely related, not relative', 'Distant, not parallel'],
          ['E minor', 0, 'Both have one sharp.'],
          ['G minor', 1, 'The tonic is the same and the mode is different.'],
          ['D major', 2, 'Two sharps, which is one more.'],
          ['A minor', 2, 'No sharps, which is one fewer.'],
          ['E♭ major', 3, 'Three flats, which is far from one sharp.']),
      ],
      precheck: ask('What do parallel keys share?',
        ['The same tonic', 'C major and C minor, for example.'],
        ['The same key signature', 'Those are relative keys.'],
        ['The same scale', 'The 3rd, 6th and 7th notes differ.'],
        ['Only one sharp', 'The number of sharps doesn’t define it.']),
      checkpoints: [
        ask('Which key is closely related to B♭ major?',
          ['C minor', 'Three flats, one more than B♭ major’s two.'],
          ['B♭ minor', 'Five flats. Parallel keys are distantly related.'],
          ['C major', 'No flats, a difference of two.'],
          ['A major', 'Three sharps, which is very far away.']),
        ask('Why are parallel keys called distantly related?',
          ['Their key signatures differ by three accidentals', 'Sharing a tonic doesn’t make them close.'],
          ['They have different tonics', 'They have the same tonic.'],
          ['They are both major', 'One is major and the other is minor.'],
          ['They are never used in one piece', 'Changing mode is common.']),
      ],
      revisit:
        'Relative = same signature. Parallel = same tonic. Close = 0 or 1 accidental apart: five keys, on notes 2–6 of a major scale. Parallel keys are distant (three apart).',
    },
    {
      id: '2.4',
      ced: 'PIT-1.K',
      title: 'Chromatic, Whole-Tone and Pentatonic Scales',
      minutes: 5,
      summary:
        'A chromatic scale uses all twelve half steps. A whole-tone scale has six notes, all a whole step apart. Pentatonic scales have five notes, chosen from the major or minor scale.',
      body: String.raw`### Four more scales
| Scale | Notes | From C |
|---|---|---|
| **Chromatic** | 12, all half steps | C C♯ D D♯ E F F♯ G G♯ A A♯ B |
| **Whole-tone** | 6, all whole steps | C D E F♯ G♯ A♯ |
| **Major pentatonic** | 5: 1 2 3 5 6 of major | C D E G A |
| **Minor pentatonic** | 5: 1 3 4 5 7 of natural minor | C E♭ F G B♭ |

### How to spot them
- **No half steps at all, but some gaps:** pentatonic
- **No half steps and no gaps:** whole-tone
- **Only half steps:** chromatic

Major and minor pentatonic scales can share the same notes, as relative keys do. C major pentatonic and A minor pentatonic both use C D E G A.

### How they sound
- **Pentatonic:** open and simple. It is used in folk music around the world, and in rock and blues.
- **Whole-tone:** dreamy, with no home note. Claude Debussy liked it.
- **Chromatic:** sliding or creeping.

A melody might use one of these for only a few notes. The exam can ask about a short passage.`,
      blocks: [
        sim('scale-forms-lab', 'other'),
        sort('Name the scale', ['Chromatic', 'Whole-tone', 'Major pentatonic', 'Minor pentatonic'],
          ['G A B D E', 2, 'These are 1 2 3 5 6 of G major.'],
          ['D E F♯ G♯ A♯ C', 1, 'Every step is a whole step.'],
          ['E G A B D', 3, 'These are 1 3 4 5 7 of E natural minor.'],
          ['F F♯ G G♯ A', 0, 'Every step is a half step.']),
      ],
      precheck: ask('How many different notes does a pentatonic scale have?',
        ['Five', '“Penta” means five.'],
        ['Six', 'That is the whole-tone scale.'],
        ['Seven', 'That is a major or minor scale.'],
        ['Twelve', 'That is the chromatic scale.']),
      checkpoints: [
        ask('Which notes make up F major pentatonic?',
          ['F G A C D', 'These are 1 2 3 5 6 of F major.'],
          ['F G A B♭ C', 'These are the first five notes of F major.'],
          ['F A♭ B♭ C E♭', 'That is F minor pentatonic.'],
          ['F G A B C♯ D♯', 'That is a whole-tone scale.']),
        ask('Why does a whole-tone scale seem to have no home note?',
          ['Every step is the same size, so no note stands out', 'There is no leading tone to pull toward a tonic.'],
          ['It has too few notes', 'Pentatonic scales have fewer and still have a home.'],
          ['It is always played softly', 'Loudness isn’t part of a scale.'],
          ['It uses only half steps', 'It uses only whole steps.']),
      ],
      revisit:
        'Chromatic: 12 half steps. Whole-tone: 6 whole steps, no home. Major pentatonic: 1 2 3 5 6. Minor pentatonic: 1 3 4 5 7. Pentatonic has gaps and no half steps.',
    },
    {
      id: '2.5',
      ced: 'PIT-1.L',
      title: 'Intervals: Size and Quality',
      minutes: 8,
      summary:
        'An interval’s size comes from counting letter names. Its quality comes from counting half steps. Consonant intervals sound stable, and dissonant ones want to move.',
      body: String.raw`### Two steps, in this order
1. **Size:** count the letter names, including both notes. D up to G is D E F G, so it is a **fourth**. Ignore sharps and flats for now.
2. **Quality:** count the half steps.

| Interval | Half steps |
|---|---|
| Perfect unison | 0 |
| Minor / major **2nd** | 1 / 2 |
| Minor / major **3rd** | 3 / 4 |
| **Perfect 4th** | 5 |
| **Perfect 5th** | 7 |
| Minor / major **6th** | 8 / 9 |
| Minor / major **7th** | 10 / 11 |
| **Perfect octave** | 12 |

### Changing the quality
- **Unisons, 4ths, 5ths and octaves** are perfect. A half step wider is **augmented**, and a half step narrower is **diminished**.
- **2nds, 3rds, 6ths and 7ths** are major or minor. A half step wider than major is augmented. A half step narrower than minor is diminished.

### Same sound, different name
D up to G♯ is an **augmented 4th**. D up to A♭ is a **diminished 5th**. On a piano they are the same keys. They are **enharmonic equivalents**, and both are called a **tritone**. The spelling decides the name.

### Useful words
- **Harmonic** interval: the notes sound together. **Melodic**: one after the other.
- **Step:** neighboring letter names. **Leap:** anything larger.
- **Consonant:** stable, such as 3rds, 6ths, perfect 5ths and octaves. **Dissonant:** it wants to resolve, such as 2nds, 7ths and tritones.`,
      blocks: [
        sim('interval-lab'),
        sort('Consonant or dissonant?', ['Consonant', 'Dissonant'],
          ['Major 3rd', 0, 'It is stable.'],
          ['Minor 2nd', 1, 'It is the sharpest clash.'],
          ['Tritone', 1, 'A diminished 5th resolves inward to a 3rd.'],
          ['Perfect 5th', 0, 'It is very stable.'],
          ['Major 7th', 1, 'It wants to move up to the octave.'],
          ['Minor 6th', 0, 'It is the inversion of a major 3rd.']),
      ],
      precheck: ask('What is the size of the interval from E up to B♭?',
        ['A fifth', 'E F G A B is five letter names. The flat doesn’t change the size.'],
        ['A fourth', 'Count both E and B.'],
        ['A sixth', 'There are only five letter names.'],
        ['A tritone', 'It is a tritone, but that name doesn’t tell you the size.']),
      checkpoints: [
        ask('What is the interval from F up to D♭?',
          ['A minor sixth', 'Six letter names and 8 half steps.'],
          ['A major sixth', 'F up to D natural is a major sixth, 9 half steps.'],
          ['An augmented fifth', 'It sounds the same, but F up to C♯ is spelled with five letters.'],
          ['A perfect fifth', 'That is F up to C.']),
        ask('What is the interval from C up to D♯?',
          ['An augmented second', 'Two letter names, one half step wider than major.'],
          ['A minor third', 'It sounds the same, but C up to E♭ is spelled with three letters.'],
          ['A major second', 'That is C up to D.'],
          ['A diminished third', 'That would be spelled with three letters.']),
      ],
      revisit:
        'Letters first (size), then half steps (quality). P4 = 5, P5 = 7, m3/M3 = 3/4. Spelling decides the name: A4 vs. d5. Consonant: 3rds, 6ths, P5, P8. Dissonant: 2nds, 7ths, tritone.',
    },
    {
      id: '2.6',
      ced: 'PIT-1.M',
      title: 'Inversions and Compound Intervals',
      minutes: 5,
      summary:
        'To invert an interval, move the lower note up an octave. The two sizes add to nine and the quality flips, except that perfect stays perfect. Compound intervals are larger than an octave.',
      body: String.raw`### Flip it
Take C up to E, a major 3rd. Move the C up an octave. Now it is E up to C, a **minor 6th**. That is the **inversion**.

An interval and its inversion always add up to one octave.

### Two rules
**1. The sizes add to nine:** 2 and 7, 3 and 6, 4 and 5, 1 and 8.

**2. The quality flips:**

| Original | Inversion |
|---|---|
| Major | Minor |
| Augmented | Diminished |
| **Perfect** | **Perfect** |

(It works the other way around too.)

### Why it is useful
Big intervals are slow to count. To check a 7th, invert it and look at the 2nd. For example, G up to F: flip it to F up to G, a major 2nd. So the original is a **minor 7th**.

### Compound intervals
A **simple** interval is an octave or smaller. A **compound** interval is larger. To name one, take away an octave and **subtract 7** from the size:

- a 10th is an octave plus a 3rd
- a 9th is an octave plus a 2nd
- a 12th is an octave plus a 5th

The quality stays the same. C up to the E above the next C is a **major 10th**. Simple and compound versions sound alike, because the notes have the same names.`,
      blocks: [
        sort('Name the inversion', ['Minor 6th', 'Perfect 4th', 'Major 2nd', 'Augmented 4th'],
          ['Perfect 5th', 1, '5 + 4 = 9, and perfect stays perfect.'],
          ['Major 3rd', 0, '3 + 6 = 9, and major becomes minor.'],
          ['Diminished 5th', 3, '5 + 4 = 9, and diminished becomes augmented.'],
          ['Minor 7th', 2, '7 + 2 = 9, and minor becomes major.']),
      ],
      precheck: ask('What is the inversion of a perfect 4th?',
        ['A perfect 5th', '4 + 5 = 9, and perfect stays perfect.'],
        ['A perfect 4th', 'The sizes have to add to nine.'],
        ['A diminished 5th', 'Perfect intervals stay perfect.'],
        ['An octave', 'An octave inverts to a unison.']),
      checkpoints: [
        ask('What is the inversion of a minor 2nd?',
          ['A major 7th', '2 + 7 = 9, and minor becomes major.'],
          ['A minor 7th', 'The quality has to flip.'],
          ['A major 6th', '2 + 6 is 8, not 9.'],
          ['A major 2nd', 'The size has to change.']),
        ask('What is a minor 13th made of?',
          ['An octave plus a minor 6th', '13 − 7 = 6, and the quality stays the same.'],
          ['An octave plus a minor 5th', 'Subtract 7, not 8. Also, 5ths are never minor.'],
          ['An octave plus a major 6th', 'The quality doesn’t change.'],
          ['Two octaves', 'That is a 15th.']),
      ],
      revisit:
        'Inversion: lower note up an octave. Sizes add to 9. Major ↔ minor, augmented ↔ diminished, perfect stays. Compound: subtract 7 from the size and keep the quality (10th = octave + 3rd).',
    },
    {
      id: '2.7',
      ced: 'PIT-1.N',
      title: 'Transposing Instruments',
      minutes: 6,
      summary:
        'Some instruments sound a different pitch from the one written. The exam tells you how far and in which direction, so your job is to move the note correctly.',
      body: String.raw`### Written and sounding pitch
A clarinet in B♭ reads a C and plays a C fingering. What comes out is a **B♭**. The player sees C, and everyone hears B♭.

The instrument's name tells you what you hear when it plays a **written C**:

| Instrument | Written C sounds as |
|---|---|
| in **B♭** | B♭ |
| in **F** | F |
| in **E♭** | E♭ |

### What the exam gives you
You don't have to memorize instruments. The question will say something like "Clarinet in B♭, sounding a major 2nd **below** the notated pitch." The exception is instruments that transpose by an **octave**, such as the **double bass**, which sounds an octave lower than written.

` + steps({
        title: 'A clarinet in B♭ sounds a major 2nd below notated pitch. The part shows F♯. What sounds?',
        steps: [
          { title: 'Find the direction', body: 'You have the written note and need the sounding note. The question says that it sounds below, so move down.' },
          { title: 'Move by letter name first', body: 'A 2nd below F♯ has to be some kind of E.' },
          { title: 'Fix the quality', body: 'A major 2nd is 2 half steps. Two half steps below F♯ is E natural.' },
        ],
        answer: 'E natural sounds.',
      }) + String.raw`

` + steps({
        title: 'A horn in F sounds a perfect 5th below notated pitch. You want to hear B♭. What do you write?',
        steps: [
          { title: 'Find the direction', body: 'Now you have the sounding note and need the written one. The sound is below the writing, so the writing is above the sound. Move up.' },
          { title: 'Move by letter name first', body: 'A 5th above B is B C D E F, so it is some kind of F.' },
          { title: 'Fix the quality', body: 'A perfect 5th is 7 half steps. Seven half steps above B♭ is F natural.' },
        ],
        answer: 'Write F.',
      }) + String.raw`

### The common mistake
Students move the right distance in the **wrong direction**. Always ask first: am I going from written to sounding, or back?`,
      blocks: [
        sort('This horn sounds a perfect 5th below what is written. What sounds?', ['F', 'C', 'G', 'B♭'],
          ['Written G', 1, 'A perfect 5th below G is C.'],
          ['Written C', 0, 'That is why it is called a horn in F.'],
          ['Written F', 3, 'A perfect 5th below F is B♭, not B.'],
          ['Written D', 2, 'A perfect 5th below D is G.']),
      ],
      precheck: ask('A trumpet in B♭ plays a written C. What pitch do you hear?',
        ['B♭', 'The name of the instrument tells you how a written C sounds.'],
        ['C', 'Only a non-transposing instrument sounds what is written.'],
        ['D', 'That goes a major 2nd in the wrong direction.'],
        ['B', 'That is a half step below. B♭ is a whole step below.']),
      checkpoints: [
        ask('An alto saxophone sounds a major 6th below the notated pitch. The part shows A. What sounds?',
          ['C', 'A down to C is six letter names and 9 half steps.'],
          ['C♯', 'That is 8 half steps down, a minor 6th.'],
          ['F♯', 'That is a major 6th above.'],
          ['D', 'That is a perfect 5th below.']),
        ask('A clarinet in B♭ should sound G. What is written?',
          ['A', 'It sounds a major 2nd lower than written, so write a major 2nd higher.'],
          ['F', 'That moves in the wrong direction.'],
          ['G', 'It would then sound F.'],
          ['A♭', 'That is only one half step higher.']),
      ],
      revisit:
        'The name tells you what a written C sounds like. The exam gives the distance and direction. Written → sounding: follow it. Sounding → written: go the opposite way. Letters first, then half steps.',
    },
    {
      id: '2.8',
      ced: 'DES-2.A',
      title: 'Timbre and Ensembles',
      minutes: 5,
      summary:
        'Timbre is the special sound quality of a voice or instrument. Know the five instrument families, their main members, and the names of common groups.',
      body: String.raw`### What timbre is
**Timbre** (say "TAM-ber") is why a flute and a violin playing the same note sound different. It comes from **how the sound is made**. It also changes with **register**, the part of the range being used.

**Tessitura** is the most comfortable part of a voice or instrument's range, where most of the notes lie.

### Five families
| Family | Members |
|---|---|
| **Strings** | Violin, viola, cello, bass, harp, guitar |
| **Woodwinds** | Flute, oboe, clarinet, saxophone, bassoon |
| **Brass** | Trumpet, French horn, trombone, euphonium, tuba |
| **Percussion** | Drums, cymbals, marimba |
| **Keyboards** | Piano, harpsichord, organ |

The **saxophone** is made of brass, but it is a **woodwind**, because a reed makes the sound.

### Common groups
| Group | Who is in it |
|---|---|
| **String quartet** | 2 violins, viola, cello |
| **SATB choir** | Soprano, alto, tenor, bass |
| **Brass quintet** | Usually 2 trumpets, horn, trombone, tuba |
| **Jazz trio** | Often piano, bass, drums |
| **Rhythm section** | A chord instrument, a bass and drums |
| **Basso continuo** (Baroque) | A chord instrument (often harpsichord) and a bass instrument (such as cello) |

A string quartet does **not** have a double bass.

### Hearing it
Practice with real recordings. Ask how the sound starts (bowed, plucked, blown or struck), and whether it is bright or dark, high or low.`,
      blocks: [
        sort('Which family?', ['Strings', 'Woodwinds', 'Brass', 'Percussion', 'Keyboards'],
          ['Saxophone', 1, 'A reed makes the sound, whatever the body is made of.'],
          ['Harp', 0, 'Its strings are plucked.'],
          ['Marimba', 3, 'Wooden bars are struck with mallets.'],
          ['Euphonium', 2, 'The lips buzz in a mouthpiece.'],
          ['Harpsichord', 4, 'The CED puts it with the keyboards.'],
          ['Bassoon', 1, 'It is the low double-reed instrument.']),
      ],
      precheck: ask('What does timbre describe?',
        ['The quality of a sound', 'It is what makes instruments sound different on the same note.'],
        ['How loud a sound is', 'That is dynamics.'],
        ['How high a sound is', 'That is pitch.'],
        ['How long a sound lasts', 'That is duration.']),
      checkpoints: [
        ask('Which instruments make up a standard string quartet?',
          ['Two violins, a viola and a cello', 'There is no double bass.'],
          ['A violin, a viola, a cello and a bass', 'It needs a second violin and no bass.'],
          ['Four violins', 'It has three kinds of instrument.'],
          ['A violin, a guitar, a harp and a cello', 'All are strings, but this isn’t the standard group.']),
        ask('What is the closest Baroque match to a jazz rhythm section?',
          ['Basso continuo', 'A chord instrument and a bass instrument form the core sound.'],
          ['A string quartet', 'It has no chord instrument.'],
          ['An SATB choir', 'It is made of voices.'],
          ['A brass quintet', 'It has no chord instrument.']),
      ],
      revisit:
        'Timbre = sound quality, from how sound is made and register. Families: strings, woodwinds (with saxophone), brass, percussion, keyboards. String quartet has no bass. Rhythm section ~ basso continuo.',
    },
    {
      id: '2.9',
      ced: 'PIT-3.C.1–5',
      title: 'Describing a Melody',
      minutes: 5,
      summary:
        'Describe a melody by its contour, its steps and leaps, its register and its range. A motive is a small idea that comes back. Text can be set one note per syllable or many.',
      body: String.raw`### The words you need
| Term | Meaning |
|---|---|
| **Contour** | The shape: rising, falling, arch, wave |
| **Conjunct** | Mostly steps |
| **Disjunct** | Many leaps |
| **Register** | Where it lies: high, middle or low |
| **Range** | The distance from the lowest to the highest note |
| **Motive** | A small idea that returns and develops |

**Range** and **register** are easy to mix up. Range is a **distance**. Register is a **place**. A piccolo solo can have a small range in a high register.

### Motives
A motive can be a rhythm, a pitch pattern or both. The opening of Beethoven's Fifth Symphony (short-short-short-long) is the best-known example. The **rhythm** stays the same while the pitches change.

### Words and music
- **Syllabic:** one note for each syllable. The words are easy to understand. Most pop verses and hymns work this way.
- **Melismatic:** one syllable sung on several notes. Each case is a **melisma**. The long "Glo-o-o-ria" in "Angels We Have Heard on High" is one.`,
      blocks: [
        sort('Which term fits?', ['Contour', 'Conjunct', 'Disjunct', 'Range', 'Register', 'Melisma'],
          ['The tune climbs to a high point and then falls', 0, 'Shape is contour.'],
          ['The tune moves only to neighboring notes', 1, 'Steps are conjunct.'],
          ['The word “joy” is sung on nine different notes', 5, 'One syllable has many notes.'],
          ['The melody covers a tenth from bottom to top', 3, 'Range is a distance.'],
          ['The tune jumps by sixths and octaves', 2, 'Leaps are disjunct.'],
          ['The solo is played very high on the violin', 4, 'Register is a place.']),
      ],
      precheck: ask('A melody that moves mostly by step is called:',
        ['Conjunct', 'Think of notes that are connected.'],
        ['Disjunct', 'That means many leaps.'],
        ['Melismatic', 'That is about words and notes.'],
        ['Syllabic', 'That is about words and notes too.']),
      checkpoints: [
        ask('The lowest note of a song is D and the highest is the A above it. What does this describe?',
          ['Its range', 'It is a perfect 5th.'],
          ['Its register', 'Register says whether it lies high or low.'],
          ['Its contour', 'Contour is the shape between those notes.'],
          ['Its motive', 'A motive is a short repeated idea.']),
        ask('Which text setting makes words easiest to understand?',
          ['Syllabic', 'Each syllable has its own single note.'],
          ['Melismatic', 'Syllables stretch over many notes.'],
          ['Disjunct', 'This describes leaps, not text.'],
          ['Chromatic', 'This describes pitches, not text.']),
      ],
      revisit:
        'Contour = shape. Conjunct = steps, disjunct = leaps. Range = distance, register = place. Motive = small returning idea. Syllabic = 1 note per syllable, melismatic = many.',
    },
    {
      id: '2.10',
      ced: 'PIT-3.C.6',
      title: 'Transposing a Melody',
      minutes: 5,
      summary:
        'To transpose a melody, move every note by the same interval. The rhythm and the pattern of whole and half steps stay the same, so the tune sounds the same but higher or lower.',
      body: String.raw`### What changes and what doesn't
| Stays the same | Changes |
|---|---|
| Rhythm | The key |
| The interval between each pair of notes | The letter names |
| Scale degrees | The accidentals |

### Two methods
**By interval:** move every note by the same interval. Name the new letter first, and then fix the quality.

**By scale degree:** write the melody as numbers, and then read the numbers in the new key. This is safer, because the new key signature takes care of most accidentals.

` + steps({
        title: 'Transpose the melody C E D G (in C major) up a major 2nd.',
        steps: [
          { title: 'Find the new key', body: 'A major 2nd above C is D. The new key is D major, which has F♯ and C♯.' },
          { title: 'Turn the melody into scale degrees', body: 'In C major, C E D G is 1 3 2 5.' },
          { title: 'Read the numbers in the new key', body: 'In D major, 1 3 2 5 is D F♯ E A.' },
          { title: 'Check one interval', body: 'C up to E was a major 3rd. D up to F♯ is a major 3rd too.' },
        ],
        answer: 'D F♯ E A',
      }) + String.raw`

### Notes outside the key
If a note was **raised** by a half step in the old key, raise the same scale degree in the new one. In C major, F♯ is a raised 4. In F major, the 4th note is B♭, so a raised 4 is **B natural**. It is a natural this time, not a sharp.`,
      blocks: [
        sort('The tune is 5 3 1 in each key. Which notes?', ['D B G', 'C A F', 'B G♯ E', 'F D B♭'],
          ['F major', 1, '5 is C, 3 is A and 1 is F.'],
          ['E major', 2, 'The key signature makes 3 a G♯.'],
          ['G major', 0, '5 is D, 3 is B and 1 is G.'],
          ['B♭ major', 3, '5 is F, 3 is D and 1 is B♭.']),
      ],
      precheck: ask('What stays the same when a melody is transposed?',
        ['The intervals between its notes', 'The rhythm stays the same too.'],
        ['The letter names', 'These change.'],
        ['The key', 'It moves to a new key.'],
        ['The accidentals', 'These depend on the new key.']),
      checkpoints: [
        ask('Transpose G B A (in G major) up a perfect 4th.',
          ['C E D', '1 3 2 in C major.'],
          ['D F♯ E', 'That is up a perfect 5th.'],
          ['C E♭ D', 'The 3rd has to stay major.'],
          ['C D E', 'The order of the notes changed.']),
        ask('In C major, a tune uses G♯, a raised 5. What is the matching note in E♭ major?',
          ['B natural', 'The 5th note is B♭, and raising it gives B natural.'],
          ['B♯', 'Raise B♭ by only one half step.'],
          ['G♯', 'That is the original note, not the 5th note of E♭.'],
          ['C♭', 'It sounds the same, but the 5th note must be some kind of B.']),
      ],
      revisit:
        'Transpose = same intervals and rhythm, new pitch level. Turn notes into scale degrees, then read them in the new key. A raised note may become a natural in a flat key.',
    },
    {
      id: '2.11–2.12',
      ced: 'DES-1.A–B',
      title: 'Texture',
      minutes: 7,
      summary:
        'Texture is how the parts combine. Count the melodies: one alone is monophony, one with support is homophony, several at once is polyphony, and two versions of one tune is heterophony.',
      body: String.raw`### Four main textures
| Texture | What you hear |
|---|---|
| **Monophony** | One melody, no accompaniment |
| **Homophony** | One main melody with support |
| **Polyphony** | Two or more independent melodies |
| **Heterophony** | The same melody in different versions at once |

**Homophony** has two kinds:
- **Chordal:** all parts move in the same rhythm, like a hymn
- **Melody with accompaniment:** the background has its own rhythm, like a singer with a guitar

**Polyphony** has two kinds:
- **Imitative:** the voices copy each other, as in a round
- **Nonimitative:** the melodies are different

**Counterpoint** is the craft of writing polyphony. Its adjective is **contrapuntal**.

### Devices to name
| Device | Meaning |
|---|---|
| **Alberti bass** | A broken chord: low, high, middle, high |
| **Walking bass** | A bass line in steady notes, mostly steps, common in jazz |
| **Canon** | Strict imitation from start to finish |
| **Countermelody** | A second tune played against the main one |
| **Ostinato** | A short pattern repeated again and again |
| **Doubling** | Two parts play the same line, in unison or octaves |
| **Solo / soli** | One player / a group featured together |
| **Tutti** | Everyone |
| **Call and response** | One part leads and another answers |

### A common mistake
Many people singing the same tune in unison is still **monophony**. Count **melodies**, not performers.`,
      blocks: [
        sim('texture-lab'),
        sort('Name the texture', ['Monophony', 'Homophony', 'Polyphony', 'Heterophony'],
          ['A crowd sings “Happy Birthday” in unison', 0, 'There are many singers but one melody.'],
          ['A hymn in which four parts sing the words together', 1, 'This is chordal homophony.'],
          ['Two flutes play different tunes that fit together', 2, 'This is nonimitative polyphony.'],
          ['A singer sings a tune while a fiddle plays an ornamented version of it', 3, 'There are two versions of one melody.'],
          ['A round, with each group entering later', 2, 'This is imitative polyphony.'],
          ['A singer strums chords on a guitar', 1, 'This is melody with accompaniment.']),
      ],
      precheck: ask('Fifty people sing one tune in unison. What texture is it?',
        ['Monophony', 'There is one melody, however many people sing it.'],
        ['Polyphony', 'That needs independent melodies.'],
        ['Homophony', 'That needs an accompaniment or chords.'],
        ['Heterophony', 'That needs different versions at once.']),
      checkpoints: [
        ask('The left hand plays C–G–E–G again and again under a melody. What is this called?',
          ['Alberti bass', 'The chord is broken in the order low, high, middle, high.'],
          ['Walking bass', 'That moves mostly by step.'],
          ['Canon', 'Nothing is being imitated.'],
          ['Tutti', 'That means everyone plays.']),
        ask('How does imitative polyphony differ from heterophony?',
          ['The voices enter at different times with the same material', 'In heterophony, the versions sound at the same time.'],
          ['It has only one voice', 'Both have at least two.'],
          ['It has chords instead of melodies', 'That is chordal homophony.'],
          ['It is always slow', 'Tempo isn’t part of texture.']),
      ],
      revisit:
        'Count melodies: mono 1; homo 1 + support (chordal, or with accompaniment); poly 2+ (imitative or not); hetero, versions of one tune. Alberti, walking bass, canon, ostinato, countermelody, tutti.',
    },
    {
      id: '2.13',
      ced: 'RHY-3.A, RHY-1.E',
      title: 'Rhythmic Devices',
      minutes: 7,
      summary:
        'Syncopation accents weak beats. Hemiola sets three against the time of two. Triplets borrow a three-part division. Asymmetrical and changing meters break the regular pattern.',
      body: String.raw`### Playing against the meter
| Device | Meaning |
|---|---|
| **Syncopation** | Accents on weak beats or between beats |
| **Cross-rhythm (polyrhythm)** | Two different patterns at once, such as two against three |
| **Hemiola** | Three equal groups in the time of two |

The usual hemiola covers two measures of 3/4. Instead of **1** 2 3 **1** 2 3, you hear **1** 2 **1** 2 **1** 2.

A hemiola can come **after** the regular pattern or **at the same time**. At the same time, it is two against three.

### Smaller details
- **Agogic accent:** a note stands out because it is **longer**, not louder.
- **Anacrusis (pickup):** notes before the first downbeat, like "Oh" in "Oh, say can you see."
- **Fermata:** a sign that means hold the note longer than written.

### Borrowed divisions
- **Triplet:** three notes in the time of two, in a **simple** meter.
- **Duplet:** two notes in the time of three, in a **compound** meter.

### Irregular meters
- **Asymmetrical meter:** the beats aren't all the same size. In **5/8**, one beat has three eighths and the other has two.
- **Changing (mixed) meter:** the time signature keeps changing, such as 3/4 and then 4/4.

### Triplet or hemiola?
Both are about three in the time of two. A **triplet** squeezes extra notes into a beat. A **hemiola** regroups beats across measures.`,
      blocks: [
        sim('rhythm-lab'),
        sort('Name the device', ['Syncopation', 'Hemiola', 'Anacrusis', 'Triplet', 'Asymmetrical meter', 'Agogic accent'],
          ['Two measures of 3/4 sound like three groups of two', 1, 'Three groups take the time of two.'],
          ['A 4/4 melody keeps landing just after the beat', 0, 'The accents fall between the beats.'],
          ['A song starts with one note before the first downbeat', 2, 'It is also called a pickup.'],
          ['A beat in 2/4 is split into three equal notes', 3, 'It borrows a compound division.'],
          ['Each measure of 7/8 is grouped as 2 + 2 + 3', 4, 'The beats are unequal.'],
          ['One note stands out only because it is held longer', 5, 'Length makes the accent.']),
      ],
      precheck: ask('What is syncopation?',
        ['Accents on weak beats or between beats', 'It works against the meter.'],
        ['Speeding up gradually', 'That is accelerando.'],
        ['Holding a note longer than written', 'That is a fermata.'],
        ['Playing exactly on every beat', 'That is the opposite.']),
      checkpoints: [
        ask('Which describes a hemiola?',
          ['Six beats grouped as 2 + 2 + 2 after being grouped as 3 + 3', 'This is the 3 to 2 ratio.'],
          ['A measure of 3/4 followed by one of 4/4', 'That is changing meter.'],
          ['Notes before the first downbeat', 'That is an anacrusis.'],
          ['A measure of 5/8', 'That is asymmetrical meter.']),
        ask('Two equal notes fill one beat in 6/8. What is this called?',
          ['A duplet', 'It borrows a two-part division from simple meter.'],
          ['A triplet', 'Three-part division is already normal in 6/8.'],
          ['A hemiola', 'That regroups whole beats.'],
          ['A fermata', 'That is a hold.']),
      ],
      revisit:
        'Syncopation: weak-beat accents. Hemiola: 2+2+2 in the time of 3+3. Cross-rhythm: at once. Triplet in simple, duplet in compound. 5/8 is asymmetrical. Agogic = longer. Anacrusis = pickup.',
    },
  ],
};

export default pack;
