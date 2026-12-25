/**
 * AP Biology Unit 6: Gene Expression and Regulation — study pack.
 *
 * Written against the AP Biology CED (2025, topics 6.1–6.8), including its
 * exclusion statements: no enzyme or step names in replication beyond helicase,
 * topoisomerase, DNA polymerase, RNA polymerase and ligase, no memorized
 * mutations or chromosome disorders, and no protocol details for the lab
 * techniques.
 *
 * fork-lab, mutation-lab and operon-lab are built from MicroSim ideas in
 * chapters 13–14 of Dan McCreary's "Biology: An Interactive Course" (CC
 * BY-NC-SA 4.0; see `credits`); gel-lab is original. Import-free for
 * scripts/prerender.mjs.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const ask = (question, ...choices) => ({ question, choices: choices.map(([c]) => c), answer: 0, explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`) });
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const cards = (...list) => ({ type: 'flashcards', cards: list.map(([front, back]) => ({ front, back })) });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-biology/unit-6',
  subject: 'AP Biology',
  unit: 'Unit 6: Gene Expression and Regulation',
  examWeight: '12–16% of the multiple-choice section',
  license: 'CC BY-NC-SA 4.0',
  credits: [{
    title: 'Biology: An Interactive Course', author: 'Dan McCreary', url: 'https://dmccreary.github.io/biology/',
    license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    note: 'The replication fork, mutation and operon simulations are built from MicroSim ideas in its chapters 13 and 14.',
  }],
  intro:
    'Your skin cells and your nerve cells have the same DNA, yet they look and act nothing alike. This unit shows how DNA is copied, how a gene becomes a protein, ' +
    'how cells choose which genes to use, and what happens when the sequence changes.',
  sections: [
    {
      id: '6.1', ced: '6.1.A–B', title: 'DNA and RNA Structure', minutes: 6,
      summary: 'DNA stores information in the order of its bases. A purine always pairs with a pyrimidine, so each strand is a template for the other.',
      body: String.raw`### Where the DNA is
| | Prokaryotes | Eukaryotes |
|---|---|---|
| **Chromosomes** | usually one, **circular** | several, **linear** |
| **Packing** | in the cytoplasm | wound around proteins called **histones**, in the nucleus |
| **Plasmids** | common | possible |

A **plasmid** is a small circle of DNA that is **separate from the chromosome**. Bacteria can pass plasmids to each other.

DNA is the genetic material of all cells. Some **viruses** use RNA.

### Base pairs
| Type | Bases | Rings |
|---|---|---|
| **Purines** | adenine (A), guanine (G) | **two** |
| **Pyrimidines** | cytosine (C), thymine (T), uracil (U) | **one** |

- **A** pairs with **T** (or with **U** in RNA).
- **G** pairs with **C**.

Each pair has one purine and one pyrimidine, so the double helix has the same width everywhere. G and C share three hydrogen bonds, and A and T share two. DNA with more G–C pairs is harder to separate.

### DNA and RNA compared
| | DNA | RNA |
|---|---|---|
| **Sugar** | deoxyribose | ribose |
| **Bases** | A, **T**, G, C | A, **U**, G, C |
| **Strands** | usually two | usually one |

### Two ends
Each strand has a **5′ end** and a **3′ end**. In a double helix the two strands run in **opposite** directions. They are **antiparallel**. This fact explains most of the next topic.

### A quick calculation
If 30% of the bases in a double helix are A, then 30% are T. That leaves 40% for G and C, so each is **20%**.`,
      blocks: [
        sort('Purine or pyrimidine?', ['Purine (two rings)', 'Pyrimidine (one ring)'],
          ['Adenine', 'Purine (two rings)', 'A and G are the purines.'],
          ['Uracil', 'Pyrimidine (one ring)', 'It takes the place of thymine in RNA.'],
          ['Guanine', 'Purine (two rings)', 'It pairs with cytosine.'],
          ['Cytosine', 'Pyrimidine (one ring)', 'It pairs with guanine.'],
          ['Thymine', 'Pyrimidine (one ring)', 'It is found in DNA.']),
        cards(['Histone', 'A protein that eukaryotic DNA winds around.'],
          ['Plasmid', 'A small circle of DNA outside the chromosome.'],
          ['Antiparallel', 'The two strands run in opposite directions: 5′ to 3′ beside 3′ to 5′.']),
      ],
      precheck: ask('Why does DNA have the same width all along the double helix?',
        ['Every pair has one two-ring base and one one-ring base', 'A purine always pairs with a pyrimidine.'],
        ['All four bases are the same size', 'Purines are larger than pyrimidines.'],
        ['Histones squeeze it', 'The width comes from the base pairs. Bacterial DNA has the same width.'],
        ['Each base can pair with any other', 'Pairing is specific.']),
      checkpoints: [
        ask('In a double-stranded DNA sample, 22% of the bases are G. What percentage are A?',
          ['28%', 'G and C make 44%. The other 56% is split between A and T.'],
          ['22%', 'A equals T, not G.'],
          ['56%', 'That is A and T together.'],
          ['78%', 'That is every base except G.']),
        ask('A virus has genetic material with 31% A, 20% U, 27% G and 22% C. What is it?',
          ['Single-stranded RNA', 'It has uracil, and A doesn’t equal U.'],
          ['Double-stranded DNA', 'DNA has thymine, not uracil.'],
          ['Double-stranded RNA', 'Then A would equal U, and G would equal C.'],
          ['A plasmid', 'Plasmids are DNA.']),
      ],
      revisit: 'Purines (A, G) have two rings, and pyrimidines (C, T, U) have one. A pairs with T or U, and G pairs with C. Strands are antiparallel. Prokaryotes: circular chromosome. Eukaryotes: linear chromosomes on histones. Plasmids are separate circles.',
    },
    {
      id: '6.2', ced: '6.2.A', title: 'DNA Replication', minutes: 8,
      summary: 'Each old strand is the template for a new one. DNA polymerase builds only 5′ to 3′, so one new strand is continuous and the other is made in fragments.',
      body: String.raw`### Semiconservative
The two strands separate, and each one is a **template**. Each new DNA molecule has **one old strand and one new strand**. That is what **semiconservative** means.

### The enzymes you need
| Enzyme | Its job |
|---|---|
| **Helicase** | **separates** the two strands |
| **Topoisomerase** | relaxes the **twisting** (supercoiling) ahead of the fork |
| **DNA polymerase** | adds nucleotides, **5′ to 3′**. It needs an **RNA primer** to start |
| **Ligase** | **joins** the fragments of the lagging strand |

These are the only replication enzymes you need by name.

### Leading and lagging strands
DNA polymerase can add nucleotides only to the **3′ end**. The two templates run in opposite directions. So:
- The **leading strand** is made **continuously**, toward the fork.
- The **lagging strand** is made in **fragments**, away from the fork. Each fragment needs its own primer. **Ligase** joins them.

### Why it matters
Base pairing makes the copy accurate, so daughter cells get the same information. The mistakes that remain are one source of mutations.

### Try it
Play the copying once with nothing missing. Then take away one part at a time. Before you look at the readout, predict what will stop.`
        + '\n\n' + steps({
          title: 'DNA made with heavy nitrogen copies itself twice in light nitrogen. What fraction still has a heavy strand?',
          steps: [
            { title: 'Start', body: 'There is 1 molecule with 2 heavy strands.' },
            { title: 'After one round', body: 'There are 2 molecules. Each has 1 heavy (old) strand and 1 light (new) strand.' },
            { title: 'After two rounds', body: 'There are 4 molecules. The 2 heavy strands are still there, in 2 different molecules.' },
            { title: 'Divide', body: '$2 \\div 4 = \\frac{1}{2}$' },
          ],
          answer: 'Half. The other half is all light. If DNA were copied as a whole (conservative), one molecule would still be all heavy.',
        }),
      blocks: [
        sim('fork-lab'),
        sort('Leading or lagging strand?', ['Leading', 'Lagging', 'Both'],
          ['It needs ligase to join many pieces.', 'Lagging', 'It is made in fragments.'],
          ['It is built 5′ to 3′.', 'Both', 'DNA polymerase works in only one direction.'],
          ['It grows toward the fork without stopping.', 'Leading', 'It is continuous.'],
          ['It needs a primer to start.', 'Both', 'DNA polymerase can’t start a strand by itself.'],
          ['It needs a new primer again and again.', 'Lagging', 'Each fragment has its own.']),
      ],
      precheck: ask('Why is one new strand made in fragments?',
        ['DNA polymerase builds only 5′ to 3′, and the templates run in opposite directions', 'One of the new strands has to be built away from the fork.'],
        ['Ligase cuts it into pieces', 'Ligase joins pieces.'],
        ['One template is shorter', 'The templates are equally long.'],
        ['Helicase opens only one strand', 'It separates both.']),
      checkpoints: [
        ask('A cell has a ligase that doesn’t work. What will you find after replication?',
          ['Many short, unjoined pieces on the lagging strand', 'Ligase would have joined them.'],
          ['No new DNA at all', 'DNA polymerase still works.'],
          ['Strands that never separated', 'That would be a helicase problem.'],
          ['A leading strand in many pieces', 'The leading strand is continuous.']),
        ask('After one round of replication, what is in each DNA molecule?',
          ['One original strand and one new strand', 'Replication is semiconservative.'],
          ['Two new strands', 'Each molecule keeps an old strand.'],
          ['Two original strands', 'The original strands separate.'],
          ['Pieces of old and new DNA mixed in each strand', 'Each strand is entirely old or entirely new.']),
      ],
      revisit: 'Semiconservative: one old strand and one new strand. Helicase opens, topoisomerase relaxes, DNA polymerase builds 5′ to 3′ from an RNA primer, and ligase joins. The leading strand is continuous. The lagging strand is made in fragments.',
    },
    {
      id: '6.3', ced: '6.3.A', title: 'Transcription and RNA Processing', minutes: 8,
      summary: 'RNA polymerase copies one strand of a gene into RNA. In eukaryotes, the RNA gets a cap and a tail, and its introns are removed before it leaves the nucleus.',
      body: String.raw`### Three kinds of RNA
| RNA | Its job |
|---|---|
| **mRNA** (messenger) | carries the information from DNA to the ribosome |
| **tRNA** (transfer) | brings the right **amino acid**; its **anticodon** pairs with a codon |
| **rRNA** (ribosomal) | is part of the **ribosome** |

### Transcription
**RNA polymerase** reads **one** DNA strand, called the **template strand**.
- It **reads** the template **3′ to 5′**.
- It **builds** RNA **5′ to 3′**.
- It uses **U** instead of T.

| | Sequence |
|---|---|
| Template DNA | 3′ T A C G G A 5′ |
| mRNA | 5′ A U G C C U 3′ |

The other DNA strand has the same sequence as the mRNA, except that it has T where the mRNA has U.

### RNA processing (eukaryotes only)
| Change | Why |
|---|---|
| A **GTP cap** on the 5′ end | helps the **ribosome** recognize it |
| A **poly-A tail** on the 3′ end | makes the mRNA more **stable** |
| **Introns** removed, **exons** joined | leaves only the parts that are kept |

A memory aid: **ex**ons are **ex**pressed, and **in**trons stay **in** the nucleus.

### Alternative splicing
Cells can keep **different sets of exons** from the same transcript. So **one gene can make several proteins**. This is why humans need only about 20,000 protein-coding genes.

### Where it happens
In eukaryotes, transcription and processing happen in the **nucleus**, and translation happens in the cytoplasm. Prokaryotes have no nucleus, so translation can start **while** the mRNA is still being made.`
        + '\n\n' + steps({
          title: 'The template strand is 3′ TACAAACGT 5′. Write the mRNA',
          steps: [
            { title: 'Check the direction', body: 'The template is written 3′ to 5′, which is the way RNA polymerase reads it. The mRNA will come out 5′ to 3′.' },
            { title: 'Pair each base', body: 'T gives A, A gives U, C gives G and G gives C.' },
            { title: 'Write it in codons', body: 'AUG UUU GCA' },
          ],
          answer: '5′ AUG UUU GCA 3′. If the template were written 5′ to 3′, you would have to read it backward.',
        }),
      blocks: [
        order('From gene to finished mRNA', 'tap the steps in the order they happen in a eukaryotic cell', 'RNA polymerase binds to the promoter', 'RNA polymerase builds RNA along the template strand', 'Introns are removed and exons are joined', 'The mature mRNA leaves the nucleus', 'A ribosome reads the mRNA'),
        sort('What does each part do?', ['GTP cap', 'Poly-A tail', 'Splicing'],
          ['Makes the mRNA last longer', 'Poly-A tail', 'It makes the mRNA more stable.'],
          ['Helps a ribosome recognize the mRNA', 'GTP cap', 'It is on the 5′ end.'],
          ['Lets one gene code for several proteins', 'Splicing', 'Different exons can be kept.'],
          ['Removes introns', 'Splicing', 'The exons are joined.']),
      ],
      precheck: ask('How can one human gene code for more than one protein?',
        ['Different sets of exons can be joined', 'That is alternative splicing.'],
        ['The ribosome can read the mRNA backward', 'It reads only 5′ to 3′.'],
        ['The genetic code changes from cell to cell', 'The code is the same in every cell.'],
        ['Both DNA strands are always read at once', 'RNA polymerase reads one template strand.']),
      checkpoints: [
        ask('A template strand reads 3′ GCA 5′. What is the mRNA?',
          ['5′ CGU 3′', 'Each base pairs, with U in place of T.'],
          ['5′ CGT 3′', 'RNA has no T.'],
          ['5′ GCA 3′', 'That copies the template instead of pairing with it.'],
          ['3′ CGU 5′', 'The mRNA is built 5′ to 3′ along the template.']),
        ask('An mRNA has no poly-A tail. What is the most likely result?',
          ['It breaks down sooner, so less protein is made', 'The tail makes mRNA more stable.'],
          ['Its introns are translated', 'Splicing removes introns, not the tail.'],
          ['It is copied into DNA', 'That needs reverse transcriptase.'],
          ['It has a different start codon', 'The tail is at the other end.']),
      ],
      revisit: 'RNA polymerase reads the template 3′ to 5′ and builds RNA 5′ to 3′, with U for T. Eukaryotes add a GTP cap (ribosome) and a poly-A tail (stability), and remove introns. Alternative splicing gives several proteins from one gene.',
    },
    {
      id: '6.4', ced: '6.4.A', title: 'Translation', minutes: 9,
      summary: 'A ribosome reads mRNA three bases at a time, from AUG to a stop codon. tRNAs bring the matching amino acids.',
      body: String.raw`### Where
Translation happens on **ribosomes**, in the cytoplasm and on the **rough ER**.

### The steps
1. **Initiation:** the ribosome's **rRNA** interacts with the mRNA at the **start codon, AUG** (methionine).
2. **Elongation:** a tRNA with the matching anticodon brings an amino acid. It is joined to the growing chain. The ribosome moves to the next codon.
3. **Termination:** at a **stop codon**, the finished polypeptide is released. No tRNA matches a stop codon.

### The genetic code
- A **codon** is three mRNA bases. Each codon means **one** amino acid or stop.
- **Many** amino acids have **more than one** codon. The third base often doesn't matter.
- **Nearly all** living things use the **same** code. That is evidence for **common ancestry**. It is also why a bacterium can make a human protein.

You don't have to memorize the code. The exam gives you a chart. Use the **mRNA** codon in it, not the tRNA anticodon.

### Codon and anticodon
| | Sequence |
|---|---|
| mRNA codon | 5′ G A G 3′ |
| tRNA anticodon | 3′ C U C 5′ |
| Amino acid | glutamic acid (Glu) |

### Retroviruses: a special case
The usual flow is DNA → RNA → protein. A **retrovirus** starts with **RNA**. Its enzyme **reverse transcriptase** copies the RNA **into DNA**. That DNA joins the host's genome, and the host then makes new viruses. HIV is an example.`
        + '\n\n' + steps({
          title: 'How many amino acids does 5′ GCAUGGAGUGUAAAUAACC 3′ code for?',
          steps: [
            { title: 'Find the start', body: 'Skip the first two bases, GC. The first AUG is next.' },
            { title: 'Read in threes', body: 'AUG GAG UGU AAA UAA' },
            { title: 'Stop at the stop codon', body: 'UAA is a stop codon, so the last two bases, CC, aren’t read.' },
            { title: 'Count', body: 'AUG, GAG, UGU and AAA: Met, Glu, Cys and Lys.' },
          ],
          answer: '4 amino acids. The stop codon doesn’t add one.',
        }),
      blocks: [
        sim('mutation-lab'),
        order('Translation, step by step', 'tap the steps in the order they happen', 'The ribosome meets the mRNA at AUG', 'A tRNA brings methionine', 'A second tRNA pairs with the next codon', 'The first amino acid is joined to the second', 'A stop codon is reached and the polypeptide is released'),
        sort('mRNA, tRNA or rRNA?', ['mRNA', 'tRNA', 'rRNA'],
          ['It has codons.', 'mRNA', 'Codons are read three bases at a time.'],
          ['It has an anticodon.', 'tRNA', 'The anticodon pairs with a codon.'],
          ['It is part of the ribosome.', 'rRNA', 'Ribosomes are made of rRNA and protein.'],
          ['It carries an amino acid.', 'tRNA', 'Each kind carries a specific one.']),
      ],
      precheck: ask('Human insulin can be made by bacteria. Why does this work?',
        ['Nearly all organisms use the same genetic code', 'A codon means the same amino acid in both.'],
        ['Bacteria have a pancreas', 'They are single cells.'],
        ['Human ribosomes are added to the bacteria', 'The bacteria use their own.'],
        ['Bacteria have the insulin gene naturally', 'The gene is inserted.']),
      checkpoints: [
        ask('What does reverse transcriptase do?',
          ['Copies RNA into DNA', 'Retroviruses use it.'],
          ['Copies DNA into RNA', 'RNA polymerase does that.'],
          ['Turns protein into RNA', 'No enzyme does this.'],
          ['Joins DNA fragments', 'That is ligase.']),
        ask('An mRNA codon is 5′ CUU 3′. What is the anticodon?',
          ['3′ GAA 5′', 'Each base pairs with its partner, and the strands are antiparallel.'],
          ['3′ CUU 5′', 'That copies the codon.'],
          ['3′ GTT 5′', 'RNA has no T.'],
          ['5′ GAA 3′', 'The direction is wrong. The strands are antiparallel.']),
      ],
      revisit: 'Start at AUG, read codons of three, and stop at a stop codon. tRNA anticodons pair with codons. Many amino acids have several codons. The code is nearly universal, which is evidence for common ancestry. Retroviruses copy RNA into DNA.',
    },
    {
      id: '6.5', ced: '6.5.A–B', title: 'Regulating Gene Expression', minutes: 9,
      summary: 'Cells turn genes on and off. Bacteria control groups of genes with operons. Chemical tags on DNA or histones change expression without changing the sequence.',
      body: String.raw`### Always on, or only when needed
- **Constitutive** genes are on all the time. The cell always needs their products.
- **Inducible** genes are turned on when something signals the need.

A **regulatory sequence** is a stretch of DNA where a **regulatory protein** can bind and change transcription.

### Operons in prokaryotes
An **operon** is a group of genes controlled together.

| Part | What it is |
|---|---|
| **Promoter** | where RNA polymerase binds |
| **Operator** | where a **repressor** can bind and block the way |
| **Genes** | transcribed together into one mRNA |

| | **lac** (inducible) | **trp** (repressible) |
|---|---|---|
| **Makes enzymes to** | break down lactose | build tryptophan |
| **Usual state** | **off** | **on** |
| **The signal** | lactose **removes** the repressor | tryptophan **helps** the repressor bind |

The logic is simple. Make enzymes to **use** a food only when it is there. **Stop building** something when you already have enough.

### Negative and positive control
A repressor is **negative** control: it blocks transcription. An activator is **positive** control: it helps. In the lac operon, an activator works only when **glucose is low**. So expression is high only with lactose **and** without glucose.

### Groups of genes in eukaryotes
Eukaryotic genes that work together can be on different chromosomes. The **same transcription factors** turn them on together.

### Epigenetic changes
These are **reversible** changes to **DNA or histones**. They change expression, but **not the base sequence**.
- Loose DNA is easy to transcribe.
- Tightly packed DNA is hard to transcribe.

### Try it
Get the lac operon to "high". Then break the repressor and try to turn the operon **off**.`,
      blocks: [
        sim('operon-lab', 'lac'),
        sort('Is transcription on or off?', ['On', 'Off'],
          ['lac operon: lactose present, no glucose', 'On', 'The repressor is off, and the activator helps.'],
          ['trp operon: plenty of tryptophan', 'Off', 'The repressor binds.'],
          ['lac operon: no lactose', 'Off', 'The repressor blocks RNA polymerase.'],
          ['trp operon: no tryptophan', 'On', 'The cell must build it.'],
          ['lac operon: no lactose, but the operator is deleted', 'On', 'The repressor has nowhere to bind.']),
      ],
      precheck: ask('Why is it useful for the lac operon to be off when there is no lactose?',
        ['The cell doesn’t waste energy making enzymes it can’t use', 'Making proteins costs energy.'],
        ['Lactose would harm the cell', 'Lactose is food for it.'],
        ['The genes would be destroyed', 'The genes stay in the DNA.'],
        ['RNA polymerase works only without lactose', 'It works in either case, unless it is blocked.']),
      checkpoints: [
        ask('A mutation stops the lac repressor from binding to the operator. What happens when there is no lactose?',
          ['The genes are transcribed anyway', 'Nothing blocks RNA polymerase.'],
          ['The genes are never transcribed', 'That would need a repressor that can’t let go.'],
          ['The genes are transcribed only if lactose is added', 'That is the normal operon.'],
          ['Tryptophan is made', 'That is a different operon.']),
        ask('Two genetically identical mice have different fur colors because of tags on their DNA. What is this called?',
          ['An epigenetic change', 'Expression changes, but the sequence doesn’t.'],
          ['A frameshift mutation', 'The sequence is unchanged.'],
          ['Alternative splicing', 'That happens to RNA.'],
          ['Transformation', 'That is the uptake of DNA from outside.']),
      ],
      revisit: 'Constitutive: always on. lac is inducible: lactose removes the repressor. trp is repressible: tryptophan helps the repressor bind. Repressors are negative control, and activators are positive control. Epigenetic tags change expression but not the sequence.',
    },
    {
      id: '6.6', ced: '6.6.A–B', title: 'Gene Expression and Cell Specialization', minutes: 7,
      summary: 'All your cells have the same genes. They differ because their transcription factors turn on different ones.',
      body: String.raw`### Same DNA, different cells
A muscle cell and a nerve cell have the **same genome**. They **express different genes**, so they make different proteins. That is **differential gene expression**, and it is how cells become specialized.

### Starting transcription in eukaryotes
| Part | Its role |
|---|---|
| **Promoter** | DNA where RNA polymerase and transcription factors bind |
| **Enhancer** | DNA that raises transcription when transcription factors bind to it. It can be **far away**, upstream or downstream |
| **Transcription factor** | a **protein** that helps or blocks transcription |

Every cell has the enhancer, because it is **DNA**. Only some cells have the **transcription factors** that fit it. That is what makes the difference.

### Blocking expression
**Negative regulatory molecules** bind to DNA and block transcription.

**Small RNA molecules** can also regulate genes. Some bind to an mRNA, and then it is **destroyed** or **not translated**. In that case the mRNA was made, but little protein appears.

### During development
One transcription factor turns on genes for others, and those turn on more. This gives a **sequence** of gene expression. Step by step, it turns one fertilized egg into many tissues.

### From molecule to phenotype
A strong exam answer follows the **whole chain**:

*The mutation changes the enhancer → the transcription factor can't bind → less mRNA → less protein → the phenotype changes.*

Notice that the protein itself can be **normal**. A change in a regulatory sequence changes **how much** is made, or **where**.`
        + '\n\n' + steps({
          title: 'A stickleback fish has a normal gene for spines but no spines. Explain how that could happen',
          steps: [
            { title: 'What is the evidence?', body: 'The coding sequence is normal, so the protein would work if it were made.' },
            { title: 'Look at regulation', body: 'Suppose the enhancer for that body region is deleted.' },
            { title: 'Follow the chain', body: 'Transcription factors can’t bind there. Little mRNA is made in that region, so there is little protein, and no spines form.' },
            { title: 'Test it', body: 'Measure the mRNA in that region. Then put a normal enhancer back, and see whether spines form.' },
          ],
          answer: 'A regulatory mutation: a normal gene that isn’t turned on in the right place.',
        }),
      blocks: [
        sort('DNA sequence or protein?', ['DNA sequence', 'Protein'],
          ['Promoter', 'DNA sequence', 'RNA polymerase binds to it.'],
          ['Transcription factor', 'Protein', 'It binds to DNA.'],
          ['Enhancer', 'DNA sequence', 'It can be far from the gene.'],
          ['RNA polymerase', 'Protein', 'It is an enzyme.'],
          ['Repressor', 'Protein', 'It binds to an operator.'],
          ['Operator', 'DNA sequence', 'A repressor can bind to it.']),
        cards(['Differential gene expression', 'Different cells use different genes from the same genome.'],
          ['Enhancer', 'A DNA sequence that raises transcription, even from far away.'],
          ['Small regulatory RNA', 'An RNA that can block an mRNA or cause it to be destroyed.']),
      ],
      precheck: ask('Why does a liver cell make different proteins from a skin cell?',
        ['It has different transcription factors, so it expresses different genes', 'Both cells have the same DNA.'],
        ['It lost the genes it doesn’t need', 'Body cells keep the full genome.'],
        ['It has a different genetic code', 'The code is the same.'],
        ['It has more chromosomes', 'Both have the same number.']),
      checkpoints: [
        ask('A cell makes plenty of mRNA from a gene but almost no protein. What could explain this?',
          ['Small RNA molecules are binding to the mRNA', 'They can block translation or cause the mRNA to be destroyed.'],
          ['The promoter was deleted', 'Then there would be little mRNA.'],
          ['A repressor is blocking transcription', 'Then there would be little mRNA.'],
          ['RNA polymerase is missing', 'Then there would be no mRNA.']),
        ask('An enhancer is moved 5,000 base pairs farther from its gene. What is most likely?',
          ['It can still raise transcription', 'Enhancers can work from far away.'],
          ['The gene’s protein gets longer', 'The coding sequence didn’t change.'],
          ['The gene moves to a plasmid', 'Moving an enhancer doesn’t do this.'],
          ['The mRNA has no codons', 'The gene is unchanged.']),
      ],
      revisit: 'Cells share a genome but express different genes. Transcription factors (proteins) bind promoters and enhancers (DNA). Enhancers can be far away. Small RNAs can block mRNA. Follow the chain: DNA change, transcription, mRNA, protein, phenotype.',
    },
    {
      id: '6.7a', ced: '6.7.A', title: 'Types of Mutations', minutes: 8,
      summary: 'A substitution can be silent, change one amino acid or create a stop. Adding or removing bases usually shifts every codon that follows.',
      body: String.raw`### What a mutation is
A **mutation** is a change in the DNA sequence. It can change the **type** or the **amount** of a protein. It can be **harmful, helpful or neutral**.

### Types
| Type | What happens | Effect on the protein |
|---|---|---|
| **Point mutation** | one base is **swapped** for another | depends on the new codon |
| **Silent** | the new codon means the **same** amino acid | none |
| **Missense** | the new codon means a **different** amino acid | small or large |
| **Nonsense** | the new codon is a **stop** | too **short** |
| **Frameshift** | bases are **inserted or deleted** | nearly every amino acid **after** it changes |

Silent, missense and nonsense mutations are kinds of point mutation. The course guide doesn't use the word *missense*, but many teachers do.

### Three bases are different
If exactly **three** bases (or six, or nine) are lost, the reading frame **doesn't** shift. The protein loses one amino acid, and the rest stays the same.

### Common mistakes on the exam
- "A point mutation causes a frameshift." **No.** A swap doesn't change the number of bases.
- "The mutation denatures the protein." **No.** Heat or pH denatures a protein. A mutation changes its amino acids, so it may **fold differently** from the start.
- "Every mutation is harmful." **No.** Many have no effect.

### Where it matters most
A change in the **active site** of an enzyme can end its function. A change on the outside may do nothing. An amino acid with a similar **R group** usually does less harm.

### Try it
Find one silent, one missense and one nonsense mutation. Then delete one base near the start, and compare it with deleting three.`,
      blocks: [
        sim('mutation-lab'),
        sort('Name the mutation', ['Silent', 'Missense', 'Nonsense', 'Frameshift'],
          ['GAG (Glu) becomes GUG (Val).', 'Missense', 'One amino acid changes.'],
          ['One base is added near the start of a gene.', 'Frameshift', 'Every later codon shifts.'],
          ['GGU (Gly) becomes GGC (Gly).', 'Silent', 'The amino acid is the same.'],
          ['UAU (Tyr) becomes UAA (stop).', 'Nonsense', 'Translation ends early.'],
          ['Two bases are deleted.', 'Frameshift', 'Two isn’t a multiple of three.']),
      ],
      precheck: ask('Why is a frameshift near the start of a gene usually worse than a single substitution?',
        ['It changes nearly every codon that follows', 'A substitution changes one codon at most.'],
        ['It always removes the whole gene', 'The gene is still there.'],
        ['It changes the genetic code', 'The code stays the same. The reading frame moves.'],
        ['Substitutions are always silent', 'Some are missense or nonsense.']),
      checkpoints: [
        ask('A mutation changes one base, and the protein has 40 amino acids instead of 210. What type is it?',
          ['Nonsense', 'A new stop codon ended translation early.'],
          ['Silent', 'The protein changed.'],
          ['Missense', 'The protein would still have 210 amino acids.'],
          ['A chromosome mutation', 'Only one base changed.']),
        ask('Why might a missense mutation have no effect on an enzyme?',
          ['The new amino acid is similar and far from the active site', 'The shape and function stay about the same.'],
          ['Missense mutations never change the amino acid', 'They always do. Silent ones don’t.'],
          ['Enzymes aren’t made from genes', 'They are proteins, so genes code for them.'],
          ['The ribosome repairs the codon', 'Ribosomes don’t repair mRNA.']),
      ],
      revisit: 'Point mutations swap a base: silent (same amino acid), missense (different one) or nonsense (early stop). Insertions and deletions shift the frame, unless the number is a multiple of three. Mutations can be harmful, helpful or neutral.',
    },
    {
      id: '6.7b', ced: '6.7.B–C', title: 'Causes of Mutations and Genetic Variation', minutes: 8,
      summary: 'Mutations come from copying errors, radiation and chemicals. They are random, and the environment decides whether they help. Bacteria also gain variation by sharing DNA.',
      body: String.raw`### Causes
- **Errors in DNA replication** or **DNA repair**
- **Radiation**, such as UV light
- **Reactive chemicals**

Mutations are **random**. They don't happen **because** an organism needs them. A drug doesn't create resistance. It kills the bacteria that aren't resistant, and the resistant ones multiply.

### Good or bad? It depends on the environment
Dark fur helps a pocket mouse on dark lava rock, but it is a disadvantage on pale sand. The mutation is the same in both places. **Natural selection** acts on the phenotype.

Only mutations in cells that make **gametes** can pass to the next generation.

### Changes in whole chromosomes
| Change | Cause |
|---|---|
| **Wrong number** of chromosomes | **nondisjunction**: chromosomes fail to separate in meiosis or mitosis |
| **Changed structure** | a piece is lost, copied, flipped or moved |

One extra or missing chromosome is called **aneuploidy**. A whole extra set is **triploidy**. Changes in number often cause developmental problems. You don't need to memorize specific disorders.

### How bacteria gain new genes
Bacteria reproduce asexually, but they can take DNA from others. This is **horizontal** transfer.

| Process | How the DNA moves |
|---|---|
| **Transformation** | taken up from the **surroundings** |
| **Transduction** | carried by a **virus** |
| **Conjugation** | from **cell to cell**, by contact |
| **Transposition** | a segment **moves** within or between DNA molecules |

### Viruses
If two related viruses infect the **same cell**, their genetic information can **recombine**. A new strain can appear.

### Why it all matters
Mutation creates new alleles. Meiosis, fertilization and horizontal transfer make new **combinations**. This variation is what natural selection works on in Unit 7.`,
      blocks: [
        sort('How did the bacterium get the DNA?', ['Transformation', 'Transduction', 'Conjugation', 'Transposition'],
          ['A virus carried it from another bacterium.', 'Transduction', 'A virus moves the DNA.'],
          ['It took up loose DNA from dead cells nearby.', 'Transformation', 'The DNA came from the surroundings.'],
          ['Another bacterium passed it a plasmid by direct contact.', 'Conjugation', 'It is a transfer from cell to cell.'],
          ['A segment jumped from a plasmid to the chromosome.', 'Transposition', 'A segment moved between DNA molecules.'],
          ['A student adds plasmids to a tube, and the cells take them in.', 'Transformation', 'This is the lab version of the same process.']),
        cards(['Nondisjunction', 'Chromosomes fail to separate, so cells get too many or too few.'],
          ['Aneuploidy', 'An abnormal number of chromosomes, such as one extra.'],
          ['Horizontal transfer', 'Getting DNA from another organism, not from a parent.']),
      ],
      precheck: ask('Bacteria are treated with an antibiotic, and a resistant population appears. What happened?',
        ['A few cells were already resistant, and they survived and multiplied', 'The drug selected them.'],
        ['The drug caused exactly the mutation that they needed', 'Mutations are random.'],
        ['Every cell learned to resist', 'Cells don’t learn a mutation.'],
        ['The antibiotic became part of their DNA', 'It didn’t.']),
      checkpoints: [
        ask('Why can the same mutation be helpful in one place and harmful in another?',
          ['The environment decides which phenotypes survive and reproduce best', 'Dark fur is an example.'],
          ['The DNA sequence changes from place to place', 'The mutation is the same.'],
          ['Mutations happen only when they help', 'They are random.'],
          ['The genetic code differs between places', 'It is the same.']),
        ask('A gamete has two copies of one chromosome. What most likely happened?',
          ['Nondisjunction in meiosis', 'The chromosomes failed to separate.'],
          ['A silent mutation', 'That changes one base.'],
          ['Transduction', 'That is a virus moving bacterial DNA.'],
          ['A frameshift', 'That is an insertion or deletion of bases.']),
      ],
      revisit: 'Causes: replication or repair errors, radiation, chemicals. Mutations are random, and the environment decides their value. Nondisjunction changes chromosome number. Bacteria share DNA by transformation, transduction, conjugation and transposition.',
    },
    {
      id: '6.8', ced: '6.8.A', title: 'Biotechnology', minutes: 9,
      summary: 'PCR copies DNA, gel electrophoresis sorts it by size, transformation puts it in bacteria, and sequencing reads its bases.',
      body: String.raw`### Four tools
| Tool | What it does |
|---|---|
| **PCR** | makes many **copies** of a piece of DNA |
| **Gel electrophoresis** | **separates** pieces by **size** and charge |
| **Bacterial transformation** | puts **foreign DNA** into bacteria |
| **DNA sequencing** | reads the **order** of the bases |

You need to know what each tool is for, and how to read its results. You don't need the lab details.

### PCR
Each cycle has three steps:
1. **Denature:** heat separates the strands.
2. **Anneal:** primers attach to the DNA.
3. **Extend:** DNA polymerase builds the new strands.

Each cycle **doubles** the DNA. After $n$ cycles, one molecule becomes $2^n$.

### Reading a gel
- DNA is **negatively** charged, so it moves toward the **positive** electrode.
- **Small** pieces move **farther**.
- A **ladder** has pieces of known sizes. Compare your bands with it.
- Bands at the same place are the same size. They **may** have different sequences.

### Transformation
A plasmid with a useful gene also carries a gene for **antibiotic resistance**. After the procedure, the bacteria grow on a plate with the antibiotic. Only cells that **took up the plasmid** survive.

This works because the genetic code is shared. Bacteria can make human insulin.

### What people do with these tools
They identify people in forensics, compare species to build evolutionary trees, clone genes and make organisms with a gene from another species.

### Try it
Start with too few cycles, and see what the gel shows. Then get a readable gel and decide whose DNA matches.`
        + '\n\n' + steps({
          title: 'A sample has 5 copies of a gene. How many are there after 10 PCR cycles?',
          steps: [
            { title: 'Each cycle doubles', body: 'After 10 cycles, each copy becomes $2^{10} = 1{,}024$ copies.' },
            { title: 'Multiply by the start', body: '$5 \\times 1{,}024 = 5{,}120$' },
          ],
          answer: '5,120 copies, if every cycle works perfectly.',
        })
        + '\n\n' + steps({
          title: 'Four transformation plates: which result shows that the plasmid was taken up?',
          steps: [
            { title: 'No plasmid, no antibiotic', body: 'Bacteria cover the plate. This control shows that the cells are alive.' },
            { title: 'No plasmid, with antibiotic', body: 'Nothing grows. This control shows that the antibiotic works.' },
            { title: 'Plasmid, no antibiotic', body: 'Bacteria cover the plate. All cells can grow here, with or without the plasmid.' },
            { title: 'Plasmid, with antibiotic', body: 'A few separate colonies grow. Each one began with a cell that took up the plasmid.' },
          ],
          answer: 'The last plate, compared with the second one. Only the plasmid explains the difference.',
        }),
      blocks: [
        sim('gel-lab'),
        sort('Which tool do you need?', ['PCR', 'Gel electrophoresis', 'Transformation', 'Sequencing'],
          ['There is only a tiny trace of DNA on a cup.', 'PCR', 'Make more copies first.'],
          ['You want to know which of two pieces is longer.', 'Gel electrophoresis', 'It sorts by size.'],
          ['You want bacteria to make a human hormone.', 'Transformation', 'They need the gene.'],
          ['You want to find the exact base that changed.', 'Sequencing', 'It reads the order of the bases.']),
      ],
      precheck: ask('On a gel, which DNA pieces travel farthest?',
        ['The smallest', 'They slip through the gel more easily.'],
        ['The largest', 'They move the slowest.'],
        ['Those with the most genes', 'Size is what matters.'],
        ['Those with a positive charge', 'All DNA is negatively charged.']),
      checkpoints: [
        ask('Bacteria are mixed with a plasmid that carries ampicillin resistance. Why are they grown with ampicillin?',
          ['Only the cells that took up the plasmid survive', 'The antibiotic selects them.'],
          ['Ampicillin helps the plasmid enter', 'It only kills cells without resistance.'],
          ['Ampicillin copies the gene', 'Copying is what PCR does.'],
          ['Ampicillin makes the DNA run faster in a gel', 'That is a different technique.']),
        ask('Two people have a band at exactly the same place on a gel. What can you conclude?',
          ['Each has a DNA fragment of the same size', 'The sequences could still differ.'],
          ['Their whole genomes are identical', 'One band says very little.'],
          ['They must be the same person', 'Many people can share one band.'],
          ['Both fragments have the same base sequence', 'A gel shows size, not sequence.']),
      ],
      revisit: 'PCR doubles DNA every cycle. In a gel, DNA moves toward the positive electrode, and small pieces go farthest. Transformation puts foreign DNA into bacteria, and an antibiotic finds the cells that took it up. Sequencing reads the bases.',
    },
  ],
};

export default pack;
