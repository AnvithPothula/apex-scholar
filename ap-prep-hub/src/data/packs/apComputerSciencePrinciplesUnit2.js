/**
 * AP Computer Science Principles Big Idea 2: Data — study pack.
 *
 * Written against the AP Computer Science Principles CED effective Fall 2023
 * (topics 2.1–2.4, DAT-1 and DAT-2). Honours the exclusion statement for
 * DAT-1.B.3 (specific range limits for real numbers aren't taught) and
 * stresses DAT-1.B.2: integers in the exam reference sheet's language are
 * limited only by memory. Binary is positive integers only, as the CED asks
 * (no negative numbers, hexadecimal or fractions). Code uses the reference
 * sheet's pseudocode (← for assignment, FOR EACH, APPEND, lists starting at 1).
 *
 * Four new simulations: binary-lab (place values, overflow, one byte read as a
 * number, a character and a shade), sampling-lab (analog to digital),
 * compression-lab (run-length encoding, lossless vs. lossy) and data-lab
 * (cleaning, filtering and charting a messy survey). Two sorts: lossless vs.
 * lossy, and data vs. metadata.
 *
 * The textbook map lists Dan McCreary's AI Based Data Science with Python for
 * this big idea; its only MicroSim is a learning graph and it's a Python
 * course, so nothing was adapted and it isn't credited.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const code = (text) => '\n```\n' + text + '\n```\n';
const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';

const pack = {
  slug: 'ap-computer-science-principles/unit-2',
  subject: 'AP Computer Science Principles',
  unit: 'Big Idea 2: Data',
  examWeight: '17–22% of the exam',
  intro:
    'How computers represent data with bits: binary numbers, overflow and round-off, and sampling analog data. Then lossless and ' +
    'lossy compression, what information and metadata can tell you (and the limits of correlation and bias), and how programs ' +
    'clean, filter, transform and visualize data.',
  sections: [
    {
      id: '2.1',
      ced: 'DAT-1.A–C',
      title: 'Binary Numbers',
      minutes: 14,
      summary:
        'Computers store everything as bits (0 or 1); a byte is 8 bits. Groups of bits are abstractions for numbers, characters and ' +
        'colors, and the same bits can mean different things in different contexts. Each binary place is worth a power of 2. A fixed ' +
        'number of bits limits the range, causing overflow; real numbers can have round-off errors. Sampling approximates analog data digitally.',
      body: String.raw`### Bits and bytes
Computing devices represent data **digitally**: at the lowest level, every value is made of **bits**. *Bit* is short for **binary digit**, and is either 0 or 1. A **byte** is 8 bits.

Bits are grouped to represent **abstractions** such as numbers, characters and colors. Abstraction reduces complexity by hiding details that don't matter (which transistor holds which bit) and focusing on the idea (the letter "A").

The **same sequence of bits can represent different data** in different contexts. The byte 01000001 is the number 65, the letter "A" in ASCII, or a dark gray shade in an image. The program decides how to interpret it.

### Place value
Binary (base 2) uses only the digits 0 and 1; decimal (base 10) uses 0–9. In both, a digit's **position** sets its value: the digit times the base raised to the position. Positions are numbered from **0 at the right**.

For 1101 in binary, the places from right to left are worth 1, 2, 4 and 8, so its value is 8 + 4 + 0 + 1 = 13.

- With $n$ bits there are $2^n$ different values, from 0 up to $2^n - 1$. Eight bits give 256 values, 0 to 255.
- To **compare** binary numbers without leading zeros, the one with more digits is larger. With the same number of digits, compare from the left: the first place where they differ decides. 1101 (13) > 1011 (11).

Decimal to binary: take the largest power of 2 that fits, subtract, and repeat.

${steps({
  title: 'Write 45 in binary',
  steps: [
    { title: 'List the place values', body: '64 is too big, so start at 32: 32, 16, 8, 4, 2, 1.' },
    { title: '32 fits', body: '45 − 32 = 13. Put a 1 in the 32s place.' },
    { title: '16 doesn\'t fit, 8 does', body: '13 < 16, so a 0 in the 16s place. 13 − 8 = 5: a 1 in the 8s place.' },
    { title: '4 fits, 2 doesn\'t, 1 does', body: '5 − 4 = 1: a 1 in the 4s place, a 0 in the 2s place, a 1 in the 1s place.' },
    { title: 'Check', body: '32 + 8 + 4 + 1 = 45.' },
  ],
  answer: '45 = 101101 in binary',
})}

### Limits of fixed-size data
- In many programming languages, integers use a **fixed number of bits**, which limits their range. A result too big to fit causes an **overflow error**: with 4 bits the largest value is 15, so 15 + 1 doesn't fit.
- The language on the **AP exam reference sheet** has **no such limit**: its integers are limited only by the computer's memory.
- Real numbers (with decimals) also use a fixed number of bits, so some are stored only as **approximations**. That causes **round-off errors**: in many languages 0.1 + 0.2 doesn't come out to exactly 0.3.

### Analog data and sampling
**Analog data** change smoothly rather than in steps: the pitch and volume of music, the colors of a painting, a sprinter's position during a race. Computers store a **digital approximation**, another example of abstraction.

**Sampling** measures the analog signal at **regular intervals**. Each measurement (a sample) is stored with a set number of bits. More samples, and more bits per sample, give a closer approximation but take more storage.

Below, first the binary lab: tap bits to add their place values, type a number to see its bits, and press **Add 1** at the largest value. Then the sampling lab: drag the sliders and watch the bits to store.`,
      blocks: [
        { type: 'sim', sim: 'binary-lab' },
        { type: 'sim', sim: 'sampling-lab' },
      ],
      precheck: {
        question: 'What is the decimal value of the binary number 1101?',
        choices: ['13', '11', '26', '3'],
        answer: 0,
        explanations: [
          'Correct. From the right the places are worth 1, 2, 4, 8: 8 + 4 + 1 = 13.',
          'Incorrect. 11 is 1011: that reads the digits in the wrong order.',
          'Incorrect. That numbers the positions from 1 instead of 0, doubling every place value (16 + 8 + 2).',
          'Incorrect. That counts the 1s instead of adding their place values.',
        ],
      },
      checkpoints: [
        {
          question: 'A program stores whole numbers using 4 bits. Which calculation causes an overflow error?',
          choices: ['9 + 7', '8 + 7', '15 − 9', '3 × 5'],
          answer: 0,
          explanations: [
            'Correct. 9 + 7 = 16, but 4 bits only reach 15 (1111).',
            'Incorrect. 8 + 7 = 15, exactly the largest 4-bit value (1111), so it fits.',
            'Incorrect. 15 − 9 = 6 fits easily.',
            'Incorrect. 3 × 5 = 15 fits: 1111.',
          ],
        },
        {
          question: 'How many different values can be represented with 6 bits?',
          choices: ['64', '63', '12', '32'],
          answer: 0,
          explanations: [
            'Correct. 2^6 = 64 values, from 0 to 63.',
            'Incorrect. 63 is the largest value; counting 0 too gives 64 values.',
            'Incorrect. Each extra bit doubles the count; it doesn\'t add 2.',
            'Incorrect. 32 is 2^5, the count for 5 bits.',
          ],
        },
        {
          question: 'A variable in the language on the AP exam reference sheet holds a very large integer. What limits how large it can be?',
          choices: [
            'Only the computer\'s memory',
            'One byte, so the largest value is 255',
            '32 bits, so the largest value is about 2 billion',
            'It can\'t hold integers larger than 1,000,000',
          ],
          answer: 0,
          explanations: [
            'Correct. The CED says the reference-sheet language limits integers only by memory, so overflow isn\'t a concern there.',
            'Incorrect. 255 is the limit for one unsigned byte, not for the exam language.',
            'Incorrect. That\'s Java\'s int; many languages use fixed sizes, but the exam language doesn\'t.',
            'Incorrect. There is no such fixed limit.',
          ],
        },
        {
          question: 'Which best describes how a music recording is stored digitally?',
          choices: [
            'The sound wave is measured at regular intervals, and each measurement is stored in bits',
            'Every value the sound wave takes is stored exactly',
            'Sound is already digital, so it is copied directly',
            'Only the lyrics are stored, as text',
          ],
          answer: 0,
          explanations: [
            'Correct. That\'s sampling: a digital approximation of analog data.',
            'Incorrect. Analog data change smoothly; storing every value isn\'t possible, so it is sampled.',
            'Incorrect. Sound is analog: it changes smoothly, not in discrete steps.',
            'Incorrect. The audio itself is sampled and stored as bits.',
          ],
        },
      ],
      revisit:
        'Bit = 0 or 1; byte = 8 bits. Same bits, different meanings by context. Place value = 2^position, positions from 0 at the right. ' +
        'n bits → 2^n values, 0 to 2^n − 1. Fixed bits → overflow (integers), round-off (reals); exam language integers: memory only. ' +
        'Analog → digital by sampling at regular intervals.',
    },
    {
      id: '2.2',
      ced: 'DAT-1.D',
      title: 'Data Compression',
      minutes: 9,
      summary:
        'Compression reduces the number of bits used to store or send data, and fewer bits doesn\'t have to mean less information. ' +
        'How much it helps depends on the redundancy in the data and the algorithm. Lossless compression rebuilds the original exactly; ' +
        'lossy compression usually saves more but rebuilds only an approximation.',
      body: String.raw`### What compression does
**Data compression** reduces the size (number of bits) of stored or transmitted data. **Fewer bits doesn't necessarily mean less information**: a compressed file can hold everything the original did.

How much smaller it gets depends on **both**:
- the amount of **redundancy** (repetition) in the original data, and
- the **compression algorithm** used.

### Run-length encoding
**Run-length encoding** replaces each run of repeated values with a count and the value:
` + code(String.raw`AAAAABBBCCCCCCCC   →   5A3B8C`) + String.raw`
Sixteen characters become six, and decoding gives back exactly the original. With no runs, it backfires: ABCD becomes 1A1B1C1D, twice as long.

### Lossless vs. lossy
| | Lossless | Lossy |
|---|---|---|
| Rebuild | The **exact** original, guaranteed | Only an **approximation** |
| Size reduction | Usually some | Usually **more** than lossless |
| Examples | Run-length encoding, ZIP files | Photos, streaming audio and video |

**Choosing one:**
- When **quality** or rebuilding the **exact original** matters most (text, code, financial records), choose **lossless**.
- When **minimizing size** or **transmission time** matters most (streaming, sharing photos quickly), choose **lossy**.

Below, compress a row of 32 pixels. Run-length encoding alone is lossless; keeping fewer shades first is lossy. Then try the static row, which has no repeats.`,
      blocks: [
        { type: 'sim', sim: 'compression-lab' },
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Which kind of compression fits each situation best?',
            buckets: ['Lossless', 'Lossy'],
            items: [
              { label: 'Archiving the text of a novel', bucket: 0, why: 'Every character must come back exactly.' },
              { label: 'Streaming a live video over a slow connection', bucket: 1, why: 'Transmission time matters more than perfect quality.' },
              { label: 'Sending a program\'s source code', bucket: 0, why: 'One changed character can break the program.' },
              { label: 'Posting vacation photos where small files matter most', bucket: 1, why: 'Minimizing size matters most, and a close approximation looks the same.' },
              { label: 'Storing bank transaction records', bucket: 0, why: 'Amounts must be reconstructed exactly.' },
              { label: 'Fitting a large music library on a phone with little space', bucket: 1, why: 'Lossy audio is much smaller and sounds close to the original.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'A hospital archives X-ray images that must be reproduced exactly. Which compression should it use?',
        choices: [
          'Lossless, because the original must be rebuilt exactly',
          'Lossy, because it saves the most space',
          'Lossy, because medical images are large',
          'None; images can\'t be compressed',
        ],
        answer: 0,
        explanations: [
          'Correct. When reconstructing the original matters most, lossless is the choice.',
          'Incorrect. Lossy saves more space but can\'t rebuild the exact image.',
          'Incorrect. Size doesn\'t outweigh the need for an exact copy here.',
          'Incorrect. Images can be compressed losslessly or lossily.',
        ],
      },
      checkpoints: [
        {
          question: 'Using run-length encoding (a count, then the letter), what does WWWWWWBBBWWWW become?',
          choices: ['6W3B4W', '10W3B', '6W3B', '6W1B4W'],
          answer: 0,
          explanations: [
            'Correct. Six Ws, three Bs, four Ws: each run is encoded in order.',
            'Incorrect. The two runs of W are separated by Bs, so they can\'t be combined.',
            'Incorrect. That drops the last run of four Ws, so the original can\'t be rebuilt.',
            'Incorrect. There are three Bs in a row, not one.',
          ],
        },
        {
          question: 'Which statement about lossy compression is true?',
          choices: [
            'It usually reduces size more than lossless, but only an approximation can be rebuilt',
            'It always rebuilds the exact original',
            'It always produces larger files than lossless compression',
            'It removes repetition without losing any information',
          ],
          answer: 0,
          explanations: [
            'Correct. That is the trade-off: smaller files, approximate reconstruction.',
            'Incorrect. That describes lossless compression.',
            'Incorrect. Lossy usually produces smaller files.',
            'Incorrect. That describes lossless compression; lossy gives up some information.',
          ],
        },
        {
          question: 'A file has almost no repeated patterns. What will run-length encoding most likely do?',
          choices: [
            'Save little or nothing, and may even make the file bigger',
            'Cut the file in half, as it does for every file',
            'Lose some of the data',
            'Turn it into lossy compression',
          ],
          answer: 0,
          explanations: [
            'Correct. Size reduction depends on redundancy; with none, each value gets a count added.',
            'Incorrect. The savings depend on how much repetition there is.',
            'Incorrect. Run-length encoding is lossless; nothing is lost.',
            'Incorrect. The algorithm stays lossless whatever the data.',
          ],
        },
      ],
      revisit:
        'Compression = fewer bits, not necessarily less information. Savings depend on redundancy + algorithm. Lossless: exact rebuild ' +
        '(when quality matters). Lossy: usually smaller, approximate (when size or speed matters). RLE: AAAAABBB → 5A3B; no runs → bigger.',
    },
    {
      id: '2.3',
      ced: 'DAT-2.A–C',
      title: 'Extracting Information from Data',
      minutes: 9,
      summary:
        'Information is the facts and patterns extracted from data. Correlation doesn\'t prove causation, and a conclusion may need ' +
        'several sources. Metadata is data about data; changing it doesn\'t change the data. Real data sets need cleaning and can be ' +
        'incomplete, invalid or biased, and more data doesn\'t remove bias. Large data sets may need parallel systems.',
      body: String.raw`### Data to information
**Information** is the collection of facts and patterns extracted from data. Data let you identify **trends**, make **connections** and address **problems**.
- Processed data may show a **correlation** between two variables. Correlation **does not necessarily mean causation**; more research is needed to learn what the relationship actually is.
- Often **one source isn't enough**; you may need to **combine data from several sources** to reach a conclusion.

### Metadata
**Metadata** are **data about data**. For a photo, the data is the image; the metadata include the date it was taken, its file size and where it was taken.
- Changing or deleting metadata **does not change the primary data**.
- Metadata help **find, organize and manage** information, and let data be **structured**.

### Challenges of processing data
- What you can do depends on the **users and their tools**.
- Data sets of any size can need **cleaning**, can be **incomplete** (missing values) or **invalid** (impossible values), and may need **combining** with other sources.
- Data entered in **open fields** often isn't uniform: "NY", "N.Y." and "new york". **Cleaning** makes data uniform **without changing its meaning**.
- **Bias** often comes from the type or source of the data collected. **Collecting more data doesn't remove bias.**
- The **size** of a data set affects how much information you can get from it. Very large data sets may be too much for one computer and need **parallel systems**; **scalability** matters when choosing how to store and process them.`,
      blocks: [
        {
          type: 'sim',
          sim: 'sort-buckets',
          props: {
            title: 'Is each item the data itself, or metadata about it?',
            buckets: ['Data', 'Metadata'],
            items: [
              { label: 'The pixels that make up a photo', bucket: 0, why: 'That is the image itself.' },
              { label: 'The date and time the photo was taken', bucket: 1, why: 'Information about the photo, not the photo.' },
              { label: 'The GPS location saved with the photo', bucket: 1, why: 'Describes where the data came from.' },
              { label: 'The words written in an email', bucket: 0, why: 'That is the email\'s content.' },
              { label: 'The time an email was sent', bucket: 1, why: 'Data about the email.' },
              { label: 'The file size of a video', bucket: 1, why: 'Describes the file, not its content.' },
            ],
          },
        },
      ],
      precheck: {
        question: 'Which of the following is metadata for a song file?',
        choices: [
          'The date the file was created',
          'The recorded sound samples',
          'The melody of the song',
          'The instruments heard in the recording',
        ],
        answer: 0,
        explanations: [
          'Correct. The creation date describes the file: data about the data.',
          'Incorrect. The sound samples are the song itself, the primary data.',
          'Incorrect. The melody is part of the recorded sound, the data.',
          'Incorrect. The instruments are heard in the recording itself, the data.',
        ],
      },
      checkpoints: [
        {
          question: 'A data set shows that students who eat breakfast tend to have higher test scores. What can be concluded?',
          choices: [
            'The two are correlated; more research is needed to know whether breakfast causes higher scores',
            'Eating breakfast causes higher test scores',
            'Higher test scores cause students to eat breakfast',
            'There is no relationship, because correlation means nothing',
          ],
          answer: 0,
          explanations: [
            'Correct. A correlation in data doesn\'t by itself show cause and effect.',
            'Incorrect. That assumes causation from a correlation alone.',
            'Incorrect. That also assumes a cause, just in the other direction.',
            'Incorrect. A correlation is real information; it just doesn\'t prove causation.',
          ],
        },
        {
          question:
            'A city surveys internet use by posting a form only on social media. What would collecting ten times as many responses the same way do?',
          choices: [
            'Not remove the bias, because the type and source of the data stay the same',
            'Remove the bias, because bigger data sets are always representative',
            'Remove the bias once the data are cleaned',
            'Turn the responses into metadata',
          ],
          answer: 0,
          explanations: [
            'Correct. People who don\'t use social media are still left out; more of the same data keeps the same bias.',
            'Incorrect. The CED says bias isn\'t eliminated by collecting more data.',
            'Incorrect. Cleaning makes entries uniform; it doesn\'t add the missing groups.',
            'Incorrect. The responses are still the data.',
          ],
        },
        {
          question: 'A photographer edits a photo\'s metadata to correct the date it was taken. What happens to the image itself?',
          choices: [
            'Nothing; changing metadata doesn\'t change the primary data',
            'Its pixels are recompressed and lose quality',
            'Its colors shift to match the new date',
            'It is deleted and must be taken again',
          ],
          answer: 0,
          explanations: [
            'Correct. Metadata describe the image; editing them leaves the image unchanged.',
            'Incorrect. Editing metadata doesn\'t touch the pixel data.',
            'Incorrect. The date is separate from the image content.',
            'Incorrect. Changing or deleting metadata doesn\'t affect the primary data.',
          ],
        },
      ],
      revisit:
        'Information = facts and patterns from data. Correlation ≠ causation; combine sources. Metadata = data about data; editing it ' +
        'doesn\'t change the data. Challenges: clean, incomplete, invalid, combine; cleaning keeps meaning. More data ≠ less bias. Big ' +
        'data → parallel systems, scalability.',
    },
    {
      id: '2.4',
      ced: 'DAT-2.D–E',
      title: 'Using Programs with Data',
      minutes: 10,
      summary:
        'Programs process data to find information: transforming every element, filtering, combining or comparing, and visualizing. ' +
        'Search tools, filters and spreadsheets help find patterns. The work is iterative and interactive: clean, filter, combine, ' +
        'cluster and classify, and patterns emerge.',
      body: String.raw`### Ways programs process data
| Process | Example |
|---|---|
| **Transform** every element | Double every number in a list; add a parent's email to every student record |
| **Filter** | Keep only the positive numbers; keep only students who signed up for band |
| **Combine or compare** | Add up a list; find the student with the highest GPA |
| **Visualize** | A chart, graph or other picture of the data |

Tables, diagrams, text and other visuals **communicate** what the data show. **Search tools** find information efficiently, **filtering systems** help spot patterns, and **spreadsheets** organize data and reveal trends.

### In the exam's pseudocode
Filter: keep only the positive numbers.
` + code(String.raw`nums ← [3, -2, 0, 5, -1]
positives ← []
FOR EACH n IN nums
{
    IF (n > 0)
    {
        APPEND(positives, n)
    }
}
DISPLAY(positives)`) + String.raw`
This displays [3, 5]. Zero isn't positive, so it's left out.

Transform: double every element. Lists start at index 1.
` + code(String.raw`i ← 1
REPEAT LENGTH(nums) TIMES
{
    nums[i] ← nums[i] * 2
    i ← i + 1
}`) + String.raw`
Afterward nums is [6, -4, 0, 10, -2].

### Gaining insight
Working with data is **iterative and interactive**: you filter, look, clean, and look again. Programs help **filter and clean** data, and **combining sources, clustering** (grouping similar items) and **classifying** data lead to insight. Patterns often appear only after the data are **transformed**.

Try it with a messy survey: clean the names, remove bad responses and filter by grade, and watch the chart and the average change.`,
      blocks: [{ type: 'sim', sim: 'data-lab' }],
      precheck: {
        question: 'Which is an example of transforming every element of a data set?',
        choices: [
          'Doubling every number in a list',
          'Keeping only the positive numbers in a list',
          'Adding up all the numbers in a list',
          'Drawing a bar chart of the numbers',
        ],
        answer: 0,
        explanations: [
          'Correct. Every element is changed the same way.',
          'Incorrect. That is filtering: some elements are dropped, none changed.',
          'Incorrect. That is combining the data into one value.',
          'Incorrect. That is visualizing the data.',
        ],
      },
      checkpoints: [
        {
          question: String.raw`What is displayed when this code runs?` + code(String.raw`nums ← [4, -1, 0, 7, -3]
result ← []
FOR EACH n IN nums
{
    IF (n > 0)
    {
        APPEND(result, n)
    }
}
DISPLAY(result)`),
          choices: ['[4, 7]', '[4, 0, 7]', '[-1, -3]', '2'],
          answer: 0,
          explanations: [
            'Correct. Only 4 and 7 are greater than 0, and they are appended in order.',
            'Incorrect. 0 > 0 is false, so 0 isn\'t appended.',
            'Incorrect. Those are the values that fail the condition.',
            'Incorrect. The code displays the list, not how many items it holds.',
          ],
        },
        {
          question: 'A program keeps only the records of students who signed up for band. Which process is this?',
          choices: ['Filtering', 'Transforming every element', 'Combining the data into one value', 'Cleaning'],
          answer: 0,
          explanations: [
            'Correct. Records that don\'t match are left out; the rest are unchanged.',
            'Incorrect. Transforming changes every record; here records are removed.',
            'Incorrect. Combining produces something like a sum or a maximum.',
            'Incorrect. Cleaning makes entries uniform without dropping matching records by a condition.',
          ],
        },
        {
          question: 'A program finds the student with the highest GPA in a list of records. Which process is this?',
          choices: ['Combining or comparing data', 'Filtering', 'Transforming every element', 'Visualizing'],
          answer: 0,
          explanations: [
            'Correct. The CED lists finding the highest GPA as combining or comparing data.',
            'Incorrect. Filtering keeps every record that passes a test, not just one best value.',
            'Incorrect. No record is changed.',
            'Incorrect. Nothing is drawn.',
          ],
        },
      ],
      revisit:
        'Process data: transform (double each), filter (keep positives), combine/compare (sum, highest GPA), visualize (chart). Tools: ' +
        'search, filters, spreadsheets. Iterative and interactive; clean, combine, cluster, classify; patterns emerge when data are transformed.',
    },
  ],
};

export default pack;
