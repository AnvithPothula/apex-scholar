/**
 * AP Biology Unit 5: Heredity — study pack.
 *
 * Written against the AP Biology CED (2025, topics 5.1–5.5), including its
 * exclusion statement: no details of plant or animal sexual life cycles.
 * Illustrative examples (hydrangeas, arctic fur, reptiles) are examples only.
 *
 * Simulations: meiosis-lab, punnett-lab, pedigree-lab and linkage-lab, built
 * from MicroSim ideas in chapters 11–12 of Dan McCreary's "Biology: An
 * Interactive Course" (CC BY-NC-SA 4.0; see `credits`). Import-free for
 * scripts/prerender.mjs.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
const q = (question, choices, explanations) => ({ question, choices, answer: 0, explanations });
const sort = (title, buckets, items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, ...(preset ? { props: { preset } } : {}) });

const pack = {
  slug: 'ap-biology/unit-5',
  subject: 'AP Biology',
  unit: 'Unit 5: Heredity',
  examWeight: '8–11% of the multiple-choice section',
  intro:
    'How do parents pass genes to their children, and why aren’t siblings identical? This unit follows chromosomes through meiosis, uses probability to ' +
    'predict offspring, and looks at the patterns that Mendel’s laws don’t explain.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Biology: An Interactive Course',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/biology/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The meiosis, Punnett square, pedigree and linkage simulations are built from the MicroSim ideas in its chapters 11 and 12.',
    },
  ],
  sections: [
    {
      id: '5.1',
      ced: '5.1.A–B',
      title: 'Meiosis',
      minutes: 9,
      summary:
        'Meiosis turns one diploid cell into four haploid cells. Meiosis I separates homologous chromosomes. Meiosis II separates sister chromatids. The ' +
        'DNA is copied once, but the cell divides twice.',
      body: String.raw`### Words you need
- **Homologous chromosomes**: a matching pair, one from each parent. They carry the same genes but may have different alleles.
- **Sister chromatids**: two identical copies of one chromosome, joined at the centromere.
- **Diploid (2n)**: two of each chromosome. **Haploid (n)**: one of each.

A human body cell has 2n = 46. A human egg or sperm has n = 23.

### Meiosis I separates homologs
The DNA is copied before meiosis starts. Then:
1. **Prophase I.** Homologs pair up (**synapsis**) and may swap pieces at points called **chiasmata**. The spindle forms and the nuclear envelope breaks down.
2. **Metaphase I.** *Pairs* line up at the equator.
3. **Anaphase I.** Homologs separate. Sister chromatids stay together.
4. **Telophase I and cytokinesis.** Two haploid cells form. Each chromosome still has two chromatids.

### Meiosis II separates sister chromatids
There is no DNA copying in between.
1. **Prophase II.** A new spindle attaches to the chromosomes.
2. **Metaphase II.** *Single* chromosomes line up.
3. **Anaphase II.** Sister chromatids are pulled apart.
4. **Telophase II and cytokinesis.** Four haploid cells form, each with unduplicated chromosomes.

### Mitosis or meiosis?
| | Mitosis | Meiosis |
|---|---|---|
| Divisions | 1 | 2 |
| Cells made | 2 | 4 |
| Chromosomes | Same as parent cell | Half |
| Genetically | Identical | Different |

Both use a spindle to move chromosomes.

### Try it
This cell has 2n = 4. Press play, then step through it again. Find the stage where the number in each cell drops from 4 to 2.`,
      blocks: [
        sim('meiosis-lab'),
        sort('Which division does this describe?', ['Mitosis', 'Meiosis I', 'Meiosis II'], [
          ['Homologous chromosomes separate', 1, 'Only meiosis I pairs homologs and pulls them apart.'],
          ['A 2n cell becomes two identical 2n cells', 0, 'Mitosis keeps the number and the DNA the same.'],
          ['Sister chromatids separate in a haploid cell', 2, 'The cells became haploid at the end of meiosis I.'],
          ['Homologs pair up and cross over', 1, 'This is prophase I.'],
          ['Skin cells divide to heal a cut', 0, 'Body cells divide by mitosis for growth and repair.'],
          ['Two haploid cells become four', 2, 'Each of the two cells from meiosis I divides once more.'],
        ]),
      ],
      precheck: q('A cell with 20 chromosomes goes through meiosis. How many chromosomes does each gamete have?', ['10', '20', '40', '5'], [
        'Correct. Meiosis cuts the chromosome number in half.',
        'Incorrect. That is what mitosis would give.',
        'Incorrect. The DNA is copied before meiosis, but copies stay joined and still count as one chromosome.',
        'Incorrect. There are two divisions, but only the first one halves the number.',
      ]),
      checkpoints: [
        q('In which stage does the number of chromosomes per cell first become haploid?', ['The end of meiosis I', 'The end of meiosis II', 'Prophase I', 'The S phase before meiosis'], [
          'Correct. Homologs end up in different cells, so each cell has one from each pair.',
          'Incorrect. The cells that enter meiosis II are already haploid. Meiosis II separates sister chromatids.',
          'Incorrect. Homologs pair up in prophase I, but they are still in one cell.',
          'Incorrect. S phase copies DNA. It doesn’t reduce the number of chromosomes.',
        ]),
        q('A microscope image shows homologous pairs lined up along the equator of a cell. What is the cell doing?', ['Metaphase I of meiosis', 'Metaphase II of meiosis', 'Metaphase of mitosis', 'Anaphase I of meiosis'], [
          'Correct. Only metaphase I lines chromosomes up in pairs.',
          'Incorrect. In metaphase II, single chromosomes line up and there are no homologs in the cell.',
          'Incorrect. In mitosis, homologs don’t pair. Every chromosome lines up on its own.',
          'Incorrect. In anaphase I, the pairs have already started to separate.',
        ]),
      ],
      revisit:
        'Copy once, divide twice. Meiosis I: pairs line up and homologs separate (2n to n). Meiosis II: single chromosomes line up and sister chromatids ' +
        'separate. Four different haploid cells.',
    },
    {
      id: '5.2',
      ced: '5.2.A',
      title: 'Meiosis and Genetic Diversity',
      minutes: 7,
      summary:
        'Crossing over, independent assortment and random fertilization make every offspring different. If chromosomes fail to separate (nondisjunction), ' +
        'gametes get one too many or one too few.',
      body: String.raw`### Three sources of variation
1. **Crossing over (prophase I).** Non-sister chromatids swap matching pieces. One chromosome now carries alleles from both parents. This is also called **recombination**.
2. **Random assortment (metaphase I).** Each pair faces either way. With $n$ pairs there are $2^n$ arrangements in the gametes. For humans that is $2^{23}$, over 8 million, before crossing over.
3. **Random fertilization.** Any sperm can meet any egg.

Meiosis mixes alleles that already exist. New alleles come from **mutation**.

### When separation fails
**Nondisjunction** means chromosomes don't separate correctly.

| Error in | Four gametes |
|---|---|
| Meiosis I (homologs) | Two with an extra, two missing one |
| Meiosis II (sister chromatids) | One extra, one missing, two normal |

If a gamete with $n + 1$ chromosomes is fertilized by a normal one, the zygote has $2n + 1$. Down syndrome is one example: three copies of chromosome 21.

### Try it
1. On "Normal", go to the last stage. Count the kinds of gametes with crossing over on, then off.
2. Turn the short pair around and compare.
3. Switch on each error and find the stage where it happens.`,
      blocks: [sim('meiosis-lab', 'one')],
      precheck: q('What do chromosomes exchange during crossing over?', ['Matching pieces of non-sister chromatids', 'Whole chromosomes between two cells', 'Pieces of two sister chromatids', 'Proteins that hold DNA together'], [
        'Correct. The swap is between homologs, so it makes new combinations of alleles.',
        'Incorrect. The exchange happens inside one cell, between paired homologs.',
        'Incorrect. Sister chromatids are identical, so swapping between them would change nothing.',
        'Incorrect. DNA segments are exchanged.',
      ]),
      checkpoints: [
        q('An organism has 2n = 8. Ignoring crossing over, how many chromosome combinations can its gametes have?', ['16', '8', '256', '4'], [
          'Correct. There are 4 pairs, so 2 × 2 × 2 × 2 = 16.',
          'Incorrect. That is the number of chromosomes in a body cell.',
          'Incorrect. This uses 8 in the exponent. Use the number of pairs, which is 4.',
          'Incorrect. That is the number of pairs. Each pair has 2 choices.',
        ]),
        q('One meiosis produces gametes with n + 1, n − 1, n and n chromosomes. What happened?', ['Sister chromatids failed to separate in meiosis II', 'Homologs failed to separate in meiosis I', 'Crossing over did not take place', 'The DNA was copied twice before meiosis'], [
          'Correct. One of the two cells divided normally, so two gametes are normal.',
          'Incorrect. An error in meiosis I affects both cells, so no gamete is normal.',
          'Incorrect. Without crossing over the gametes are less varied, but this diagram counts chromosomes, not alleles.',
          'Incorrect. That would affect every gamete, not just two of them.',
        ]),
      ],
      revisit:
        'Variation comes from crossing over (prophase I), random assortment (metaphase I) and random fertilization. Nondisjunction in meiosis I: no normal ' +
        'gametes. In meiosis II: half are normal.',
    },
    {
      id: '5.3a',
      ced: '5.3.A.1–2',
      title: 'Mendelian Genetics',
      minutes: 9,
      summary:
        'Each parent passes on one allele of every gene. Genes on different chromosomes are inherited independently, so you can multiply probabilities. ' +
        'Punnett squares and test crosses predict or reveal genotypes.',
      body: String.raw`### Mendel's two laws
- **Segregation.** The two alleles of a gene separate, so each gamete gets one. This happens when homologs separate.
- **Independent assortment.** Genes on *different* chromosomes are sorted independently. This comes from how pairs line up in metaphase I.

### Genotype and phenotype
- **Genotype**: the alleles, such as $Pp$. **Homozygous** means two the same. **Heterozygous** means two different.
- **Phenotype**: the trait you can observe, such as purple flowers.

### Ratios to know
| Cross | Phenotype ratio |
|---|---|
| Monohybrid, Aa × Aa | 3 : 1 |
| Dihybrid, AaBb × AaBb | 9 : 3 : 3 : 1 |
| Test cross, Aa × aa | 1 : 1 |

A **test cross** finds an unknown genotype. Cross the individual with a homozygous recessive. If any offspring show the recessive trait, the unknown parent is heterozygous.

### Skip the big square
For several genes, solve each one alone and multiply.
- **And**: $P(A \text{ and } B) = P(A) \times P(B)$, if independent.
- **Or**: $P(A \text{ or } B) = P(A) + P(B)$, if both can't happen together.

${steps({
    title: 'AaBb × Aabb: what fraction show both dominant traits?',
    steps: [
      { title: 'First gene', body: String.raw`$Aa \times Aa$ gives the dominant trait $\frac{3}{4}$ of the time.` },
      { title: 'Second gene', body: String.raw`$Bb \times bb$ gives the dominant trait $\frac{1}{2}$ of the time.` },
      { title: 'Multiply', body: String.raw`$\frac{3}{4} \times \frac{1}{2} = \frac{3}{8}$` },
    ],
    answer: '3/8 of the offspring',
  })}

### Try it
Find the parents that give 3 to 1, then 1 to 1. Then try "Two genes" and find the cross that gives four equal groups.`,
      blocks: [sim('punnett-lab')],
      precheck: q('A plant with genotype Pp has purple flowers. What does this tell you?', ['The purple allele is dominant', 'The plant is homozygous', 'All its offspring will be purple', 'It inherited both alleles from one parent'], [
        'Correct. With one of each allele, the plant shows the dominant one.',
        'Incorrect. Pp has two different alleles, so it is heterozygous.',
        'Incorrect. It passes on p half the time, so white offspring are possible.',
        'Incorrect. One allele comes from each parent.',
      ]),
      checkpoints: [
        q('In AaBbCc × AaBbCc, with all genes on different chromosomes, what is the chance of an aabbcc offspring?', ['1/64', '1/16', '1/8', '3/64'], [
          'Correct. Each gene is recessive 1/4 of the time: 1/4 × 1/4 × 1/4.',
          'Incorrect. That is the answer for two genes.',
          'Incorrect. This uses 1/2 for each gene. Both parents must pass on the recessive allele, so it is 1/4.',
          'Incorrect. This multiplies by an extra 3. All three genes must be recessive, which can happen in one way.',
        ]),
        q('A black guinea pig (dominant) has an unknown genotype. Which cross best reveals it?', ['With a homozygous recessive animal', 'With a homozygous dominant animal', 'With another black animal of unknown genotype', 'With itself'], [
          'Correct. The recessive parent can’t hide anything, so the offspring show which alleles the black parent gave.',
          'Incorrect. Every offspring would be black whatever the unknown genotype is.',
          'Incorrect. With two unknowns, all-black offspring wouldn’t tell you much.',
          'Incorrect. Guinea pigs can’t self-fertilize.',
        ]),
      ],
      revisit:
        'Segregation: one allele per gamete. Independent assortment: genes on different chromosomes. Multiply for "and", add for "or". A test cross uses a ' +
        'homozygous recessive partner.',
    },
    {
      id: '5.3b',
      ced: '5.3.A.2, skill 5.C',
      title: 'Pedigrees and Chi-Square',
      minutes: 10,
      summary:
        'A pedigree shows a trait through a family. Look for a child who rules a pattern out. A chi-square test tells you whether real offspring counts are ' +
        'too far from the predicted ratio to be chance.',
      body: String.raw`### Read a pedigree
Look for these clues, in this order:

| You see | It means |
|---|---|
| Unaffected parents, affected child | Recessive |
| Affected parents, unaffected child | Dominant |
| Affected daughter, unaffected father | Not X-linked recessive |
| Mostly males affected | X-linked recessive is likely |

One child can rule a pattern out. But a pattern that fits isn't always proved, because a small family can fit more than one.

### Chi-square: is it just chance?
Real offspring rarely match a ratio exactly. The test asks whether the difference is too big to be chance.

$$\chi^2 = \sum \frac{(o - e)^2}{e}$$

Here $o$ is the observed count and $e$ is the expected count. Use counts, not percentages.

1. Write the **null hypothesis**: the data fit the predicted ratio, and any difference is due to chance.
2. Find $e$ for each group from the ratio.
3. Add up $\chi^2$.
4. **Degrees of freedom** = number of groups − 1.
5. Compare with the critical value for $p = 0.05$ in the table on your formula sheet.

If $\chi^2$ is **larger**, reject the null. If it is smaller, you **fail to reject** it. Never write that you "proved" it.

${steps({
    title: 'Pp × Pp gives 290 purple and 110 white. Does this fit 3 to 1?',
    steps: [
      { title: 'Expected counts', body: String.raw`400 offspring. $\frac{3}{4}$ is 300 purple and $\frac{1}{4}$ is 100 white.` },
      { title: 'Purple', body: String.raw`$(290 - 300)^2 \div 300 = 0.33$` },
      { title: 'White', body: String.raw`$(110 - 100)^2 \div 100 = 1.00$` },
      { title: 'Compare', body: String.raw`$\chi^2 = 1.33$. Two groups give 1 degree of freedom, and the critical value is 3.84. $1.33 < 3.84$` },
    ],
    answer: 'Fail to reject the null. The data are consistent with 3 to 1.',
  })}

### Try it
Test all four patterns on Family 1 and Family 2. Only one survives each time. Then try Family 3, where two survive.`,
      blocks: [sim('pedigree-lab')],
      precheck: q('Two unaffected parents have an affected child. What must be true of the trait?', ['It is recessive', 'It is dominant', 'It is X-linked', 'It is caused by a new mutation'], [
        'Correct. Both parents can carry a hidden recessive allele.',
        'Incorrect. A dominant allele would show in the parent who carries it.',
        'Incorrect. It could be X-linked or autosomal. You need more clues.',
        'Incorrect. That is possible but rare. Carrier parents explain it far more simply.',
      ]),
      checkpoints: [
        q('A dihybrid cross predicts 9:3:3:1. A student calculates χ² = 5.2 with 3 degrees of freedom. The critical value is 7.81. What should the student conclude?', ['Fail to reject the null hypothesis: the data are consistent with 9:3:3:1', 'Reject the null hypothesis: the genes are linked', 'The data prove that the genes assort independently', 'The sample is wrong, because χ² should be 0'], [
          'Correct. 5.2 is below 7.81, so chance could explain the difference.',
          'Incorrect. You reject only when χ² is larger than the critical value.',
          'Incorrect. A test can fail to reject a hypothesis. It can’t prove one.',
          'Incorrect. Random variation nearly always makes χ² greater than 0.',
        ]),
        q('A woman has an X-linked recessive disorder. Her partner does not. What do you expect in their children?', ['All sons affected, no daughters affected', 'All daughters affected, no sons affected', 'Half of the sons and half of the daughters affected', 'No children affected'], [
          'Correct. Every son gets one of her affected X chromosomes. Every daughter gets a normal X from her father.',
          'Incorrect. Daughters receive a normal X from their father, so they are carriers.',
          'Incorrect. That needs a carrier mother and an affected father.',
          'Incorrect. Sons have no second X to hide the allele.',
        ]),
      ],
      revisit:
        'Unaffected parents with an affected child: recessive. Affected parents with an unaffected child: dominant. Chi-square above the critical value: reject ' +
        'the null. Below it: fail to reject.',
    },
    {
      id: '5.4',
      ced: '5.4.A',
      title: 'Non-Mendelian Genetics',
      minutes: 10,
      summary:
        'Some traits break the 3:1 and 9:3:3:1 patterns. Causes include linked genes, sex-linked genes, codominance, incomplete dominance, pleiotropy, and genes in ' +
        'mitochondria or chloroplasts.',
      body: String.raw`### Patterns that aren't simple dominance
| Pattern | What you see |
|---|---|
| **Incomplete dominance** | Heterozygote is a blend: red × white gives pink |
| **Codominance** | Heterozygote shows both: AB blood type |
| **Sex-linked** | Gene is on the X or Y. X-linked recessive traits show more often in XY individuals |
| **Pleiotropy** | One gene affects several traits |

Not every species uses X and Y. Birds use Z and W, and female birds are ZW. In bees, males develop from unfertilized eggs.

### Linked genes
Genes on the **same chromosome** tend to be inherited together. They are **genetically linked**. Crossing over can separate them, and it does so more often when they are far apart.

$$\text{map units} = \frac{\text{recombinants}}{\text{total offspring}} \times 100$$

${steps({
    title: 'A test cross gives 415, 405, 92 and 88 offspring. Find the map distance',
    steps: [
      { title: 'Find the recombinants', body: 'The two large groups look like the parents. The two small groups, 92 and 88, are recombinant.' },
      { title: 'Add them', body: '$92 + 88 = 180$ of 1,000 offspring' },
      { title: 'Convert to a percentage', body: String.raw`$180 \div 1000 \times 100 = 18$` },
    ],
    answer: '18 map units',
  })}

The largest possible recombination frequency is 50%. That is the same as genes on different chromosomes.

### Outside the nucleus
Mitochondria and chloroplasts have their own DNA.
- They are split at random between daughter cells, so these traits don't follow Mendel's ratios.
- They usually come from the **egg**, not the sperm. In plants they come from the ovule, not the pollen.
- So an affected mother passes the trait to all her children. An affected father passes it to none.

### Try it
1. Set the distance to 5, then 45. Watch the recombinant bars.
2. Set it to 40 with 40 offspring. Repeat the cross a few times. Does chi-square always catch the linkage?
3. Raise the number of offspring and repeat.`,
      blocks: [
        sim('linkage-lab'),
        sort('Name the pattern', ['Incomplete dominance', 'Codominance', 'X-linked recessive', 'Mitochondrial'], [
          ['A red flower and a white flower have only pink offspring', 0, 'The heterozygote is a blend.'],
          ['A cow has patches of red hair and patches of white hair', 1, 'Both alleles show, side by side.'],
          ['An affected mother has only affected children, whoever the father is', 3, 'All her children get their mitochondria from her egg.'],
          ['A trait appears in many more males, often through unaffected mothers', 2, 'Males have one X, so one recessive allele is enough.'],
          ['A person has type AB blood', 1, 'The cells carry both the A and the B marker.'],
          ['An affected father has no affected children, but his affected sister’s children all have it', 3, 'Fathers don’t usually pass on mitochondria.'],
        ]),
        sim('punnett-lab', 'incomplete'),
      ],
      precheck: q('Two genes are very close together on one chromosome. What do you expect?', ['They are usually inherited together', 'They assort independently', 'They cross over often', 'They must control the same trait'], [
        'Correct. A crossover rarely falls in the small gap between them.',
        'Incorrect. Independent assortment applies to genes on different chromosomes, or very far apart.',
        'Incorrect. The closer they are, the less often a crossover separates them.',
        'Incorrect. Neighboring genes can have unrelated jobs.',
      ]),
      checkpoints: [
        q('Genes A and B have a recombination frequency of 10%, B and C 6%, and A and C 16%. What is the order of the genes?', ['A – B – C', 'A – C – B', 'B – A – C', 'It can’t be found from these numbers'], [
          'Correct. A and C are farthest apart, and 10 + 6 = 16 puts B between them.',
          'Incorrect. Then A and B would be the farthest apart, but 16 belongs to A and C.',
          'Incorrect. Then B and C would be the farthest apart, but they are the closest.',
          'Incorrect. Recombination frequencies give distances, and the distances add up.',
        ]),
        q('A variegated plant’s leaf color is controlled by chloroplast DNA. Pollen from a green plant fertilizes the ovule of a white-branch flower. What color are the offspring?', ['White, because chloroplasts come from the ovule', 'Green, because green is dominant', 'Three green for every white', 'Half green and half white'], [
          'Correct. The pollen contributes a nucleus but usually no chloroplasts.',
          'Incorrect. Dominance applies to pairs of nuclear alleles. These genes come from one parent only.',
          'Incorrect. That ratio needs two heterozygous parents and a nuclear gene.',
          'Incorrect. That would be a test cross for a nuclear gene.',
        ]),
      ],
      revisit:
        'Blend: incomplete dominance. Both show: codominance. One gene, many traits: pleiotropy. Recombination frequency (%) = map units, up to 50. Mitochondrial ' +
        'and chloroplast genes come from the mother.',
    },
    {
      id: '5.5',
      ced: '5.5.A',
      title: 'Environmental Effects on Phenotype',
      minutes: 5,
      summary:
        'The same genotype can produce different phenotypes in different conditions, because the environment affects gene expression. This is called phenotypic plasticity.',
      body: String.raw`### Genes plus environment
The environment can change **which genes are expressed, and how much**. The DNA sequence stays the same. When one genotype can produce different phenotypes, that is **phenotypic plasticity**.

| Example | Environmental factor |
|---|---|
| Hydrangea flowers are blue or pink | Soil pH |
| Arctic animals change fur color | Season |
| Eggs of some reptiles become male or female | Temperature |
| Human skin makes more melanin | UV light |
| Human height | Nutrition |

You don't need to memorize these. The exam gives a new example and asks you to explain it.

### How to answer
Link the steps: **condition → gene expression → protein → phenotype**.

For example: more UV light → skin cells express more of the genes for making melanin → more melanin → darker skin.

### How scientists test it
Grow organisms with the **same genotype** (clones or cuttings) in different conditions, and keep everything else the same. Any difference in phenotype must come from the environment.`,
      blocks: [
        sort('What caused the difference?', ['Environment', 'Genotype'], [
          ['Cuttings from one hydrangea bloom blue in acidic soil and pink in basic soil', 0, 'Cuttings are clones, so their genotype is the same.'],
          ['Two pea plants in the same pot have purple and white flowers', 1, 'The conditions match, so different alleles explain it.'],
          ['Identical twins raised apart have different heights', 0, 'Identical twins share a genotype. Food and health can differ.'],
          ['Two puppies from one litter have different coat colors from birth', 1, 'Siblings inherit different combinations of alleles.'],
          ['An arctic fox is brown in summer and white in winter', 0, 'It is the same animal, with the same DNA.'],
        ]),
      ],
      precheck: q('Two genetically identical plants grow to different heights. What is the best explanation?', ['They grew in different conditions', 'One has a dominant allele', 'One has more genes', 'Their DNA changed to suit the conditions'], [
        'Correct. With the same genotype, the difference comes from the environment.',
        'Incorrect. Identical plants have the same alleles.',
        'Incorrect. Identical plants have the same genes.',
        'Incorrect. The environment changed how genes were expressed, not the DNA sequence.',
      ]),
      checkpoints: [
        q('Turtle eggs from one nest hatch mostly males at 26 °C and mostly females at 31 °C. What does this show?', ['Temperature affects the expression of genes involved in sex determination', 'Temperature changes which sex chromosomes the eggs inherit', 'High temperature causes mutations that make females', 'Males are dominant at low temperatures'], [
          'Correct. The same genotype can lead to either sex, depending on the conditions.',
          'Incorrect. Chromosomes are inherited at fertilization, before the eggs are kept at either temperature.',
          'Incorrect. The effect is regular and predictable. Mutations are random.',
          'Incorrect. Dominance describes alleles of a gene, not a sex.',
        ]),
        q('A scientist wants to know whether light affects leaf size in one plant species. Which design is best?', ['Clones of one plant grown in low and high light, with the same water and soil', 'Plants from different parents grown in low and high light', 'Clones grown in high light with more water, and in low light with less water', 'One plant in low light and one plant in high light'], [
          'Correct. Genotype and other conditions are held constant, so only light differs.',
          'Incorrect. Different genotypes could also explain a difference in leaf size.',
          'Incorrect. Water changes together with light, so you couldn’t tell which one mattered.',
          'Incorrect. One plant in each group can’t separate the effect of light from chance.',
        ]),
      ],
      revisit:
        'Same genotype, different phenotype: phenotypic plasticity. The environment changes gene expression, not the DNA sequence. Test it with clones in different ' +
        'conditions.',
    },
  ],
};

export default pack;
