/**
 * Hand-built figures the tutor can show by name: ```apex-figure {"use": "photosynthesis"}.
 * Each is an ordinary apex-figure spec, drawn by the same renderer the tutor's
 * own figures use. `subjects` are matched against the tutor's subject name
 * (lower case) so each tutor's prompt only lists the figures it can use;
 * `about` is the one line the prompt shows.
 *
 * Canvas: 100 wide, `height` tall, x/y are centres. Notes are what a student
 * reads when they tap a part, so they say what it does, not just what it is.
 */

const art = (id, name, x, y, w, extra = {}) => ({ id, kind: 'art', art: name, x, y, w, ...extra });
const box = (id, label, x, y, color, extra = {}) => ({ id, kind: 'box', label, x, y, color, ...extra });
const mol = (id, label, x, y, color, extra = {}) => ({ id, kind: 'molecule', label, x, y, color, ...extra });
const text = (id, label, x, y, extra = {}) => ({ id, kind: 'text', label, x, y, ...extra });
const arrow = (from, to, extra = {}) => ({ from, to, ...extra });
const id = (from, to) => `${from}>${to}`;

/** A whole drawing with every part labelled: the structure figures. */
const structure = (name, w, height, caption) => ({
  height,
  items: [art('main', name, 50, height / 2, w, { labels: true })],
  caption: caption || 'Tap a label to read what that part does.',
});

export const FIGURES = {
  'energy-flow': {
    title: 'Energy flow and chemical cycling',
    subjects: ['biology', 'environmental'],
    about: 'light → chloroplast → organic molecules + O2 → mitochondrion → CO2 + H2O, ATP, heat leaving the ecosystem',
    spec: {
      height: 100,
      regions: [{ id: 'eco', label: 'ECOSYSTEM', shape: 'box', x: 50, y: 49.5, w: 94, h: 73, color: 'green' }],
      items: [
        art('light', 'light', 50, 6, 12, { note: 'Energy enters ecosystems as sunlight.' }),
        art('chloro', 'chloroplast', 50, 25, 26, { note: 'Photosynthesis stores light energy in the bonds of sugar.' }),
        text('ptext', 'Photosynthesis in chloroplasts', 50, 35.5, { size: 'small' }),
        mol('co2', 'CO2 + H2O', 15, 46, 'blue', { note: 'The raw materials of photosynthesis are the waste products of respiration.' }),
        mol('org', 'Organic molecules + O2', 83, 46, 'green', { note: 'Sugar and O2: the products of photosynthesis and the fuel of respiration.' }),
        text('rtext', 'Cellular respiration in mitochondria', 50, 55, { size: 'small' }),
        art('mito', 'mitochondrion', 50, 64, 24, { note: 'Cellular respiration releases the energy stored in sugar and captures some of it in ATP.' }),
        { id: 'atp', kind: 'burst', label: 'ATP', x: 50, y: 79, note: 'ATP powers most cellular work: active transport, muscle contraction, building molecules.' },
        text('work', 'powers most cellular work', 74, 79, { size: 'small' }),
        art('heat', 'heat', 50, 93, 12, { note: 'Every energy transfer loses some energy as heat, which leaves the ecosystem. Energy flows through; matter cycles.' }),
      ],
      arrows: [
        arrow('light', 'chloro', { flow: true, color: 'yellow' }),
        arrow('chloro', 'org', { curve: -0.25, flow: true }),
        arrow('org', 'mito', { curve: -0.25, flow: true }),
        arrow('mito', 'co2', { curve: -0.25, flow: true }),
        arrow('co2', 'chloro', { curve: -0.25, flow: true }),
        arrow('mito', 'atp'),
        arrow('atp', 'heat', { color: 'red', flow: true }),
      ],
      steps: [
        { text: 'Light energy enters the ecosystem and is captured by chloroplasts.', show: ['light', id('light', 'chloro'), 'chloro', 'ptext'] },
        { text: 'Photosynthesis turns CO2 and H2O into organic molecules and O2, storing the light energy in chemical bonds.', show: ['org', id('chloro', 'org')] },
        { text: 'Mitochondria break those molecules down with O2: cellular respiration.', show: ['mito', 'rtext', id('org', 'mito')] },
        { text: 'Respiration releases CO2 and H2O, which photosynthesis uses again. Matter cycles.', show: ['co2', id('mito', 'co2'), id('co2', 'chloro')] },
        { text: 'The released energy is captured as ATP, which powers cellular work.', show: ['atp', 'work', id('mito', 'atp')] },
        { text: 'Each transfer loses energy as heat, which leaves the ecosystem. Energy flows in one direction; it does not cycle.', show: ['heat', id('atp', 'heat')] },
      ],
      caption: 'Matter (CO2, H2O, O2, sugar) cycles; energy enters as light and leaves as heat.',
    },
  },

  mitochondrion: {
    title: 'Structure of a mitochondrion',
    subjects: ['biology'],
    about: 'cutaway with outer/inner membrane, intermembrane space, cristae, matrix, ribosomes, DNA',
    spec: structure('mitochondrion', 54, 42),
  },

  chloroplast: {
    title: 'Structure of a chloroplast',
    subjects: ['biology'],
    about: 'outer/inner membrane, thylakoid, thylakoid space, granum, stroma, lamella, DNA',
    spec: structure('chloroplast', 54, 42),
  },

  'cellular-respiration': {
    title: 'Cellular respiration: where the ATP comes from',
    subjects: ['biology'],
    about: 'glycolysis (cytosol) → Krebs cycle (matrix) → oxidative phosphorylation, NADH/FADH2 carrying electrons, ATP from each stage; step-through',
    spec: {
      height: 66,
      regions: [{ id: 'mitoR', shape: 'mitochondrion', x: 66, y: 34, w: 66, h: 42 }],
      items: [
        text('cytosol', 'Cytosol', 9, 46, { size: 'small' }),
        text('mitoL', 'Mitochondrion', 67, 55, { size: 'small' }),
        box('nadh1', 'Electrons carried by NADH', 17, 11, 'yellow', { note: 'Glycolysis makes 2 NADH per glucose. Their electrons go to the electron transport chain.' }),
        box('glyc', 'Glycolysis: glucose → 2 pyruvate', 17, 31, 'teal', { note: 'Happens in the cytosol of every cell, with or without O2. Net yield: 2 ATP and 2 NADH per glucose.' }),
        { id: 'krebs', kind: 'cycle', label: 'Krebs cycle', x: 52, y: 32, w: 17, color: 'red', note: 'In the matrix. Pyruvate is first oxidized to acetyl CoA (releasing CO2); the cycle then releases the rest of the carbon as CO2 and loads NADH and FADH2.' },
        box('nadh2', 'Electrons carried by NADH and FADH2', 54, 10, 'yellow', { note: 'Most of glucose\'s energy is now in these electron carriers.' }),
        box('oxphos', 'Oxidative phosphorylation', 84, 32, 'purple', { w: 22, note: 'On the inner membrane. The electron transport chain pumps H+; H+ flows back through ATP synthase to make ATP. O2 is the final electron acceptor.' }),
        { id: 'atp1', kind: 'burst', label: '2 ATP', x: 17, y: 56, note: 'Substrate-level phosphorylation: an enzyme moves a phosphate straight onto ADP.' },
        { id: 'atp2', kind: 'burst', label: '2 ATP', x: 52, y: 56, note: 'Also substrate-level phosphorylation.' },
        { id: 'atp3', kind: 'burst', label: '~26–28 ATP', x: 84, y: 56, w: 17, note: 'Oxidative phosphorylation makes most of the ATP: about 26–28 of the ~30–32 per glucose.' },
      ],
      arrows: [
        arrow('glyc', 'krebs', { label: 'pyruvate', flow: true }),
        arrow('glyc', 'nadh1'),
        arrow('nadh1', 'nadh2', { flow: true, color: 'yellow' }),
        arrow('krebs', 'nadh2'),
        arrow('nadh2', 'oxphos', { flow: true, color: 'yellow' }),
        arrow('glyc', 'atp1'),
        arrow('krebs', 'atp2'),
        arrow('oxphos', 'atp3'),
      ],
      steps: [
        { text: 'Glycolysis in the cytosol splits glucose into 2 pyruvate, making 2 ATP and 2 NADH. No O2 needed.', show: ['glyc', 'atp1', id('glyc', 'atp1'), 'nadh1', id('glyc', 'nadh1')] },
        { text: 'Pyruvate moves into the mitochondrion and is oxidized to acetyl CoA, which enters the Krebs cycle in the matrix.', show: ['krebs', id('glyc', 'krebs')] },
        { text: 'The Krebs cycle releases the carbon as CO2, makes 2 ATP and loads NADH and FADH2 with electrons.', show: ['nadh2', id('krebs', 'nadh2'), 'atp2', id('krebs', 'atp2')] },
        { text: 'NADH and FADH2 hand their electrons to the electron transport chain; O2 accepts them at the end and becomes H2O.', show: ['oxphos', id('nadh2', 'oxphos'), id('nadh1', 'nadh2')] },
        { text: 'The H+ gradient drives ATP synthase. Oxidative phosphorylation makes most of the ATP.', show: ['atp3', id('oxphos', 'atp3')] },
      ],
      caption: 'Press Play to go stage by stage. Tap any box for details.',
    },
  },

  photosynthesis: {
    title: 'Photosynthesis in the chloroplast',
    subjects: ['biology', 'environmental'],
    about: 'light reactions (thylakoids) make ATP + NADPH and release O2 from H2O; Calvin cycle (stroma) fixes CO2 into sugar and returns ADP + NADP+; step-through',
    spec: {
      height: 72,
      regions: [{ id: 'chloroR', label: 'Chloroplast', shape: 'chloroplast', x: 50, y: 38, w: 96, h: 52, labelAt: 'bottom' }],
      items: [
        mol('h2o', 'H2O', 34, 5, 'blue', { note: 'Water is split in photosystem II. Its electrons replace those chlorophyll loses, and its oxygen is released as O2.' }),
        mol('co2', 'CO2', 72, 5, 'gray', { note: 'Enters through stomata. Rubisco attaches it to RuBP in the Calvin cycle.' }),
        art('light', 'light', 10, 21, 11, { note: 'Light excites electrons in chlorophyll in photosystems II and I.' }),
        art('lr', 'thylakoids', 34, 38, 17, { label: 'Light reactions', labelAt: 'over', note: 'In the thylakoid membranes: photosystems II and I, an electron transport chain and ATP synthase turn light energy into ATP and NADPH.' }),
        mol('nadp', 'NADP+', 52, 23, 'yellow', { note: 'The empty electron carrier, sent back to be reloaded.' }),
        mol('adp', 'ADP + Pi', 52, 31, 'gray', { note: 'Spent ATP returns to be recharged.' }),
        { id: 'atp', kind: 'burst', label: 'ATP', x: 52, y: 43, note: 'Made by ATP synthase as H+ flows out of the thylakoid space (photophosphorylation).' },
        box('nadph', 'NADPH', 52, 53, 'yellow', { note: 'Carries high-energy electrons to the Calvin cycle.' }),
        { id: 'calvin', kind: 'cycle', label: 'Calvin cycle', x: 73, y: 37, w: 19, color: 'blue', note: 'In the stroma. Fixes CO2 (rubisco), reduces it to G3P with ATP and NADPH, and regenerates RuBP. Needs no light directly, but stops without ATP and NADPH.' },
        mol('o2', 'O2', 34, 67, 'red', { note: 'A by-product of splitting water.' }),
        box('sugar', '[CH2O] (sugar)', 73, 67, 'green', { note: 'G3P leaves the cycle and is used to build glucose and other organic molecules.' }),
      ],
      arrows: [
        arrow('light', 'lr', { flow: true, color: 'yellow' }),
        arrow('h2o', 'lr', { flow: true, color: 'green' }),
        arrow('lr', 'o2', { flow: true, color: 'green' }),
        arrow('co2', 'calvin', { flow: true, color: 'blue' }),
        arrow('calvin', 'sugar', { flow: true, color: 'blue' }),
        arrow('lr', 'atp', { color: 'green' }),
        arrow('lr', 'nadph', { color: 'green' }),
        arrow('atp', 'calvin', { color: 'blue' }),
        arrow('nadph', 'calvin', { color: 'blue' }),
        arrow('calvin', 'adp', { color: 'blue' }),
        arrow('calvin', 'nadp', { color: 'blue', curve: 0.15 }),
        arrow('adp', 'lr', { color: 'green' }),
        arrow('nadp', 'lr', { color: 'green', curve: 0.15 }),
      ],
      steps: [
        { text: 'Light strikes chlorophyll in the thylakoid membranes and excites its electrons.', show: ['light', id('light', 'lr'), 'lr'] },
        { text: 'Photosystem II splits water to replace those electrons. The oxygen leaves as O2.', show: ['h2o', id('h2o', 'lr'), 'o2', id('lr', 'o2')] },
        { text: 'The light reactions make ATP (by chemiosmosis) and NADPH.', show: ['atp', 'nadph', id('lr', 'atp'), id('lr', 'nadph')] },
        { text: 'In the stroma, the Calvin cycle fixes CO2 with rubisco and uses ATP and NADPH to make G3P.', show: ['co2', id('co2', 'calvin'), 'calvin', id('atp', 'calvin'), id('nadph', 'calvin')] },
        { text: 'ADP and NADP+ go back to the light reactions to be recharged. That is why the Calvin cycle stops in the dark.', show: ['adp', 'nadp', id('calvin', 'adp'), id('calvin', 'nadp'), id('adp', 'lr'), id('nadp', 'lr')] },
        { text: 'G3P leaves the cycle and is built into glucose and other sugars.', show: ['sugar', id('calvin', 'sugar')] },
      ],
      caption: 'Green arrows: light reactions. Blue arrows: Calvin cycle. Press Play to build it up.',
    },
  },

  'electron-transport-chain': {
    title: 'Electron transport chain and chemiosmosis',
    subjects: ['biology'],
    about: 'inner mitochondrial membrane: NADH/FADH2 → complexes I–IV, H+ pumped into the intermembrane space, O2 final acceptor, H+ through ATP synthase makes ATP; animated',
    spec: {
      height: 72,
      regions: [{ id: 'mem', label: '', shape: 'membrane', x: 50, y: 34, w: 100, h: 10, note: 'The inner mitochondrial membrane. H+ cannot cross it except through ATP synthase.' }],
      items: [
        text('ims', 'Intermembrane space (high H+)', 30, 4, { size: 'small' }),
        text('matrix', 'Matrix (low H+)', 30, 69, { size: 'small' }),
        box('c1', 'I', 12, 34, 'purple', { w: 9, h: 16, note: 'Complex I takes electrons from NADH and uses their energy to pump H+.' }),
        box('c2', 'II', 24, 37, 'purple', { w: 7, h: 9, note: 'Complex II takes electrons from FADH2. It pumps no H+, so FADH2 yields less ATP than NADH.' }),
        mol('q', 'Q', 33, 33, 'yellow', { note: 'Ubiquinone: a mobile carrier inside the membrane.' }),
        box('c3', 'III', 44, 34, 'purple', { w: 9, h: 16, note: 'Complex III pumps H+ as electrons pass through.' }),
        mol('cytc', 'cyt c', 54, 24, 'orange', { note: 'Cytochrome c: a mobile carrier on the outer face of the membrane.' }),
        box('c4', 'IV', 64, 34, 'purple', { w: 9, h: 16, note: 'Complex IV hands the electrons to O2 and pumps H+. Cyanide blocks it, which stops the whole chain.' }),
        art('syn', 'atp synthase', 86, 38, 10, { label: 'ATP synthase', labelAt: 'below', note: 'H+ flowing down its gradient spins the rotor; the knob in the matrix joins ADP and Pi into ATP.' }),
        mol('h1', 'H+', 12, 13, 'red'),
        mol('h3', 'H+', 44, 13, 'red'),
        mol('h4', 'H+', 64, 13, 'red'),
        mol('h5', 'H+', 86, 13, 'red', { note: 'The only way back across the membrane is through ATP synthase.' }),
        mol('nadh', 'NADH', 9, 54, 'yellow', { note: 'Gives up 2 electrons and becomes NAD+.' }),
        mol('fadh', 'FADH2', 24, 54, 'yellow', { note: 'Enters at complex II, below complex I.' }),
        mol('o2', '½ O2', 58, 54, 'red', { note: 'The final electron acceptor. Without O2 the chain backs up and ATP output falls to glycolysis alone.' }),
        mol('h2o', 'H2O', 58, 66, 'blue'),
        mol('adp', 'ADP + Pi', 78, 62, 'gray'),
        { id: 'atp', kind: 'burst', label: 'ATP', x: 94, y: 62, w: 10 },
      ],
      arrows: [
        arrow('nadh', 'c1', { color: 'yellow', flow: true, label: 'e-' }),
        arrow('fadh', 'c2', { color: 'yellow', flow: true }),
        arrow('c1', 'q', { color: 'yellow', flow: true }),
        arrow('c2', 'q', { color: 'yellow', flow: true }),
        arrow('q', 'c3', { color: 'yellow', flow: true }),
        arrow('c3', 'cytc', { color: 'yellow', flow: true }),
        arrow('cytc', 'c4', { color: 'yellow', flow: true }),
        { id: 'pump1', from: [12, 48], to: 'h1', color: 'red', flow: true },
        { id: 'pump3', from: [44, 48], to: 'h3', color: 'red', flow: true },
        { id: 'pump4', from: [64, 48], to: 'h4', color: 'red', flow: true },
        { id: 'back', from: 'h5', to: [86, 55], color: 'red', flow: true },
        arrow('o2', 'h2o', { label: '+ 2 e- + 2 H+' }),
        arrow('adp', 'atp'),
      ],
      steps: [
        { text: 'NADH and FADH2 drop off their electrons at complexes I and II.', show: ['nadh', 'fadh', id('nadh', 'c1'), id('fadh', 'c2')] },
        { text: 'Electrons pass down the chain (I → Q → III → cytochrome c → IV), losing a little energy at each step.', show: [id('c1', 'q'), id('c2', 'q'), id('q', 'c3'), id('c3', 'cytc'), id('cytc', 'c4')] },
        { text: 'That energy pumps H+ into the intermembrane space, building a concentration gradient.', show: ['h1', 'h3', 'h4', 'pump1', 'pump3', 'pump4'] },
        { text: 'O2 takes the electrons at the end of the chain and forms water.', show: ['o2', 'h2o', id('o2', 'h2o')] },
        { text: 'H+ flows back through ATP synthase, which spins and makes ATP. This is chemiosmosis.', show: ['h5', 'back', 'adp', 'atp', id('adp', 'atp')] },
      ],
      caption: 'Yellow: electrons. Red: H+. An uncoupler (like DNP) lets H+ leak back without making ATP, so energy is lost as heat.',
    },
  },

  'cell-cycle': {
    title: 'The cell cycle',
    subjects: ['biology'],
    about: 'G1 → S → G2 → M (mitosis, cytokinesis) with the G1, G2 and M checkpoints, G0 and cyclin–CDK control',
    spec: {
      height: 74,
      items: [
        box('g1', 'G1: growth', 72, 22, 'green', { note: 'The cell grows, makes proteins and organelles, and does its normal job.' }),
        box('s', 'S: DNA replication', 72, 54, 'blue', { note: 'Every chromosome is copied, so each now has two identical sister chromatids joined at the centromere.' }),
        box('g2', 'G2: prepare to divide', 28, 54, 'purple', { note: 'The cell keeps growing and makes the proteins it needs for mitosis.' }),
        box('m', 'M: mitosis + cytokinesis', 28, 22, 'red', { note: 'Mitosis (prophase, metaphase, anaphase, telophase) separates the sister chromatids; cytokinesis splits the cytoplasm into two identical cells.' }),
        box('g0', 'G0: not dividing', 72, 5, 'gray', { note: 'Cells that leave the cycle, like most neurons and muscle cells, stay in G0 and do not divide.' }),
        text('inter', 'Interphase = G1 + S + G2', 50, 38, { size: 'small', note: 'Interphase is most of the cycle. The cell is not resting: it grows and copies its DNA.' }),
        text('cp1', 'G1 checkpoint', 89, 38, { size: 'small', note: 'Checks cell size, nutrients, growth factors and DNA damage. Cyclin–CDK complexes push the cell past it; a cell that fails it enters G0.' }),
        text('cp2', 'G2 checkpoint', 11, 38, { size: 'small', note: 'Checks that DNA was copied completely and without damage before mitosis starts.' }),
        text('cp3', 'M checkpoint', 42, 5, { size: 'small', note: 'Checks that every chromosome is attached to the spindle before anaphase pulls the sister chromatids apart.' }),
        text('cancer', 'Checkpoints fail → uncontrolled division (cancer)', 50, 70, { size: 'small', note: 'Mutations in genes for checkpoint proteins (like p53) or in growth signals let cells divide without control.' }),
      ],
      arrows: [
        arrow('g1', 's', { curve: -0.3, flow: true }),
        arrow('s', 'g2', { curve: -0.3, flow: true }),
        arrow('g2', 'm', { curve: -0.3, flow: true }),
        arrow('m', 'g1', { curve: -0.3, flow: true }),
        arrow('g1', 'g0', { dashed: true, both: true }),
      ],
      steps: [
        { text: 'G1: the new cell grows and makes proteins and organelles.', show: ['g1'] },
        { text: 'The G1 checkpoint decides whether to divide. If conditions are wrong, the cell leaves for G0.', show: ['cp1', 'g0', id('g1', 'g0')] },
        { text: 'S phase: the DNA is replicated, so each chromosome becomes two sister chromatids.', show: ['s', id('g1', 's')] },
        { text: 'G2: the cell prepares to divide, and the G2 checkpoint checks the copied DNA. G1, S and G2 together are interphase.', show: ['g2', id('s', 'g2'), 'cp2', 'inter'] },
        { text: 'M phase: mitosis separates the sister chromatids, then cytokinesis splits the cell. The M checkpoint waits until every chromosome is on the spindle.', show: ['m', id('g2', 'm'), 'cp3'] },
        { text: 'Two genetically identical daughter cells enter G1. When checkpoints fail, cells divide without control, which can lead to cancer.', show: [id('m', 'g1'), 'cancer'] },
      ],
      caption: 'Tap a phase or checkpoint to read what happens there.',
    },
  },

  'animal-cell': {
    title: 'Animal cell',
    subjects: ['biology'],
    about: 'membrane, nucleus, nucleolus, rough/smooth ER, Golgi, vesicle, mitochondrion, lysosome, centrioles, ribosomes',
    spec: structure('animal cell', 52, 50),
  },

  'plant-cell': {
    title: 'Plant cell',
    subjects: ['biology'],
    about: 'cell wall, membrane, central vacuole, chloroplast, nucleus, mitochondrion, Golgi, ER',
    spec: structure('plant cell', 52, 46),
  },

  'prokaryotic-cell': {
    title: 'Prokaryotic (bacterial) cell',
    subjects: ['biology'],
    about: 'capsule, cell wall, membrane, nucleoid, plasmid, 70S ribosomes, flagellum, pilus',
    spec: structure('bacterium', 52, 40),
  },

  'cell-membrane': {
    title: 'Fluid mosaic model of the plasma membrane',
    subjects: ['biology'],
    about: 'phospholipid bilayer with integral, channel and peripheral proteins, cholesterol, glycoprotein, glycolipid',
    spec: {
      height: 58,
      items: [
        text('out', 'Outside the cell', 50, 3, { size: 'small' }),
        art('main', 'cell membrane', 50, 30, 50, { labels: true }),
        text('in', 'Cytoplasm', 50, 55, { size: 'small' }),
      ],
      caption: 'Tap a label to read what that part does.',
    },
  },

  neuron: {
    title: 'Structure of a neuron',
    subjects: ['biology', 'psychology'],
    about: 'dendrites, cell body, nucleus, axon hillock, axon, myelin sheath, node of Ranvier, axon terminal',
    spec: {
      height: 46,
      items: [art('main', 'neuron', 50, 22, 56, { labels: true })],
      arrows: [{ id: 'signal', from: [26, 41], to: [74, 41], label: 'direction of the signal', color: 'red', flow: true }],
      caption: 'Signals travel from the dendrites to the axon terminal. Tap a label to read more.',
    },
  },

  'central-dogma': {
    title: 'Gene expression: transcription and translation',
    subjects: ['biology'],
    about: 'eukaryote: DNA → (transcription in the nucleus) mRNA → nuclear pore → ribosome (translation) with tRNA → polypeptide; step-through',
    spec: {
      height: 62,
      regions: [{ id: 'nuc', label: 'Nucleus', shape: 'nucleus', x: 22, y: 34, w: 40, h: 40 }],
      items: [
        text('cyto', 'Cytoplasm', 70, 6, { size: 'small' }),
        art('dna', 'DNA', 22, 26, 22, { label: 'DNA', labelAt: 'above', note: 'The gene\'s template strand is read 3′ to 5′.' }),
        mol('mrna', 'pre-mRNA → mRNA', 22, 42, 'teal', { note: 'RNA polymerase builds the RNA 5′ to 3′. In eukaryotes it gets a 5′ cap and poly-A tail, and introns are spliced out.' }),
        mol('mrna2', 'mRNA', 56, 40, 'teal', { note: 'The mature mRNA leaves through a nuclear pore.' }),
        art('ribo', 'ribosome', 76, 40, 12, { note: 'Reads the mRNA one codon (3 bases) at a time, starting at AUG.' }),
        mol('trna', 'tRNA + amino acid', 76, 56, 'purple', { note: 'Each tRNA\'s anticodon pairs with a codon and brings the matching amino acid.' }),
        art('poly', 'polypeptide', 88, 22, 16, { label: 'Polypeptide', labelAt: 'above', note: 'Folds into a protein; its shape decides its function.' }),
      ],
      arrows: [
        arrow('dna', 'mrna', { label: 'transcription', flow: true }),
        arrow('mrna', 'mrna2', { label: 'nuclear pore', flow: true }),
        arrow('mrna2', 'ribo', { flow: true }),
        arrow('trna', 'ribo', { flow: true, color: 'purple' }),
        arrow('ribo', 'poly', { label: 'translation', flow: true }),
      ],
      steps: [
        { text: 'In the nucleus, RNA polymerase transcribes the gene into pre-mRNA.', show: ['dna', 'mrna', id('dna', 'mrna')] },
        { text: 'The pre-mRNA is processed (cap, poly-A tail, introns spliced out) and leaves through a nuclear pore.', show: ['mrna2', id('mrna', 'mrna2')] },
        { text: 'A ribosome binds the mRNA and reads its codons.', show: ['ribo', id('mrna2', 'ribo')] },
        { text: 'tRNAs bring amino acids; each anticodon pairs with a codon.', show: ['trna', id('trna', 'ribo')] },
        { text: 'The amino acids are joined into a polypeptide, which folds into a protein.', show: ['poly', id('ribo', 'poly')] },
      ],
      caption: 'In prokaryotes there is no nucleus, so translation starts while transcription is still going.',
    },
  },

  'dna-replication': {
    title: 'DNA replication fork',
    subjects: ['biology'],
    about: 'helicase, primase/RNA primers, DNA polymerase III, leading strand (continuous), lagging strand (Okazaki fragments), ligase',
    spec: {
      height: 60,
      items: [
        box('heli', 'Helicase', 40, 28, 'orange', { note: 'Unzips the double helix by breaking the hydrogen bonds between bases.' }),
        box('pol1', 'DNA pol III', 60, 14, 'purple', { note: 'Adds nucleotides only to a 3′ end, so new DNA grows 5′ → 3′.' }),
        text('lead', 'Leading strand: made continuously toward the fork', 72, 3, { size: 'small' }),
        box('prim', 'Primase', 52, 44, 'pink', { note: 'Lays down a short RNA primer, since DNA polymerase cannot start a new strand on its own.' }),
        box('lig', 'Ligase', 79, 47, 'green', { note: 'Seals the gaps between Okazaki fragments.' }),
        text('lag', 'Lagging strand: Okazaki fragments made away from the fork', 70, 54, { size: 'small' }),
        text('p5', '5′', 3, 23, { size: 'small' }),
        text('p3', '3′', 3, 33, { size: 'small' }),
      ],
      arrows: [
        { id: 'parentA', from: [6, 26], to: [36, 26], head: false, width: 1.2, color: 'gray' },
        { id: 'parentB', from: [6, 30], to: [36, 30], head: false, width: 1.2, color: 'gray' },
        { id: 'top', from: [45, 24.6], to: [97, 9.7], head: false, width: 1.2, color: 'gray' },
        { id: 'bot', from: [45, 31.4], to: [97, 46.3], head: false, width: 1.2, color: 'gray' },
        { id: 'leading', from: [96, 13], to: [50, 26.2], color: 'teal', width: 1, flow: true },
        { id: 'frag1', from: [52, 29], to: [62, 31.9], color: 'teal', width: 1 },
        { id: 'frag2', from: [66, 33], to: [76, 35.9], color: 'teal', width: 1 },
        { id: 'frag3', from: [80, 37], to: [92, 40.4], color: 'teal', width: 1, flow: true },
        { id: 'primer', from: [80, 37], to: [83, 37.9], head: false, color: 'red', width: 1.4 },
      ],
      steps: [
        { text: 'Helicase unzips the DNA, opening a replication fork. Each old strand is a template.', show: ['heli', 'top', 'bot'] },
        { text: 'Primase adds a short RNA primer so DNA polymerase has a 3′ end to build on.', show: ['prim', 'primer'] },
        { text: 'DNA polymerase III builds the leading strand continuously, toward the fork.', show: ['pol1', 'leading', 'lead'] },
        { text: 'The lagging strand runs the other way, so it is built in short Okazaki fragments, each from its own primer.', show: ['frag1', 'frag2', 'frag3', 'lag'] },
        { text: 'DNA polymerase I swaps the primers for DNA and ligase joins the fragments.', show: ['lig'] },
      ],
      caption: 'Both new strands grow 5′ → 3′; the strands are antiparallel, which is why one must be made in pieces.',
    },
  },

  'carbon-cycle': {
    title: 'The carbon cycle',
    subjects: ['biology', 'environmental'],
    about: 'atmospheric CO2, photosynthesis, respiration, consumers, decomposers, ocean exchange, fossil fuels and combustion',
    spec: {
      height: 68,
      items: [
        box('atm', 'CO2 in the atmosphere', 50, 7, 'gray', { note: 'About 420 ppm today and rising, mainly from burning fossil fuels.' }),
        box('plants', 'Producers', 13, 30, 'green', { note: 'Photosynthesis takes CO2 out of the air and stores the carbon in sugar.' }),
        box('cons', 'Consumers', 24, 50, 'orange', { note: 'Get carbon by eating; release it as CO2 in respiration.' }),
        box('dec', 'Decomposers', 61, 50, 'brown', { note: 'Break down dead producers, dead consumers and waste, returning CO2 by respiration.' }),
        box('ocean', 'Ocean: dissolved CO2, carbonates', 86, 30, 'blue', { note: 'The largest active carbon sink. More dissolved CO2 makes seawater more acidic.' }),
        box('fossil', 'Fossil fuels and sediments', 86, 62, 'gray', { note: 'Carbon buried for millions of years. Burning it releases it quickly.' }),
      ],
      arrows: [
        arrow('atm', 'plants', { label: 'photosynthesis', curve: 0.15, flow: true, color: 'green' }),
        arrow('plants', 'atm', { label: 'respiration', curve: 0.15, color: 'red' }),
        arrow('plants', 'cons', { label: 'eating', flow: true }),
        arrow('cons', 'atm', { label: 'respiration', color: 'red' }),
        arrow('cons', 'dec', { label: 'waste, death' }),
        arrow('dec', 'atm', { label: 'decomposition', color: 'red' }),
        arrow('atm', 'ocean', { label: 'dissolves', curve: 0.15, flow: true, color: 'blue' }),
        arrow('ocean', 'atm', { label: 'released', curve: 0.15, color: 'blue' }),
        arrow('fossil', 'atm', { label: 'combustion', flow: true, color: 'red' }),
        arrow('dec', 'fossil', { label: 'burial (slow)', dashed: true }),
      ],
      caption: 'Red arrows add CO2 to the air; green and blue arrows remove it.',
    },
  },

  'nitrogen-cycle': {
    title: 'The nitrogen cycle',
    subjects: ['biology', 'environmental'],
    about: 'N2 fixation → NH4+ → nitrification (NO2-, NO3-) → assimilation by plants → animals → decomposers (ammonification) → denitrification back to N2',
    spec: {
      height: 66,
      items: [
        box('n2', 'N2 in the atmosphere (78%)', 50, 6, 'gray', { note: 'Most organisms cannot use N2: its triple bond is too strong.' }),
        box('fix', 'Nitrogen-fixing bacteria', 14, 24, 'green', { note: 'In soil and in root nodules of legumes; turn N2 into ammonia (NH3/NH4+). Lightning fixes a little too.' }),
        mol('nh4', 'NH4+', 18, 48, 'purple', { note: 'Ammonium.' }),
        mol('no2', 'NO2-', 50, 58, 'orange', { note: 'Nitrite.' }),
        mol('no3', 'NO3-', 78, 46, 'red', { note: 'Nitrate: the form plants take up most.' }),
        box('plants', 'Plants', 70, 24, 'green', { note: 'Assimilate NO3- and NH4+ into amino acids and nucleotides.' }),
        box('animals', 'Animals', 50, 24, 'orange', { note: 'Get nitrogen by eating plants or other animals.' }),
        box('dec', 'Decomposers', 48, 40, 'brown', { note: 'Ammonification: turn nitrogen in dead matter and waste back into NH4+.' }),
        box('denit', 'Denitrifying bacteria', 88, 60, 'gray', { note: 'In low-O2 soil; turn NO3- back into N2.' }),
      ],
      arrows: [
        arrow('n2', 'fix', { label: 'fixation', flow: true }),
        arrow('fix', 'nh4', { flow: true }),
        arrow('nh4', 'no2', { label: 'nitrification', flow: true }),
        arrow('no2', 'no3', { label: 'nitrification', flow: true }),
        arrow('no3', 'plants', { label: 'assimilation', flow: true }),
        arrow('plants', 'animals', { label: 'eaten' }),
        arrow('animals', 'dec'),
        arrow('plants', 'dec', { curve: 0.15 }),
        arrow('dec', 'nh4', { label: 'ammonification' }),
        arrow('no3', 'denit', { flow: true }),
        arrow('denit', 'n2', { label: 'denitrification', curve: 0.5, flow: true }),
      ],
      caption: 'Nitrogen is needed for amino acids and nucleic acids; bacteria do almost every step.',
    },
  },

  'greenhouse-effect': {
    title: 'The greenhouse effect',
    subjects: ['environmental', 'biology', 'physics'],
    about: 'sunlight in, surface emits infrared, greenhouse gases absorb and re-emit IR back down, some escapes to space',
    spec: {
      height: 60,
      regions: [
        { id: 'atmo', label: 'Atmosphere', shape: 'box', x: 50, y: 24, w: 100, h: 18, color: 'blue', labelAt: 'bottom' },
        { id: 'ground', label: 'Earth\'s surface', shape: 'box', x: 50, y: 54, w: 100, h: 12, color: 'green', labelAt: 'bottom' },
      ],
      items: [
        art('sun', 'sun', 10, 8, 13),
        text('space', 'Space', 88, 4, { size: 'small' }),
        text('gases', 'Greenhouse gases: CO2, CH4, N2O, H2O', 54, 18, { size: 'small' }),
      ],
      arrows: [
        { id: 'in', from: 'sun', to: [34, 47], label: 'sunlight', color: 'yellow', flow: true },
        { id: 'up', from: [40, 47], to: [44, 26], label: 'surface emits IR', color: 'red', flow: true },
        { id: 'down', from: [66, 26], to: [70, 47], label: 'gases re-emit IR down', color: 'red', flow: true },
        { id: 'out', from: [76, 47], to: [86, 7], label: 'some IR escapes', color: 'red', flow: true, dashed: true },
      ],
      caption: 'More greenhouse gas means more infrared is sent back to the surface, so it warms until outgoing and incoming energy balance again.',
    },
  },

  'galvanic-cell': {
    title: 'Galvanic (voltaic) cell: Zn | Zn2+ || Cu2+ | Cu',
    subjects: ['chemistry'],
    about: 'zinc anode (oxidation) and copper cathode (reduction), electron flow through the wire, salt bridge ions, 1.10 V',
    spec: {
      height: 66,
      regions: [
        { id: 'b1', label: '', shape: 'beaker', x: 24, y: 38, w: 28, h: 32 },
        { id: 'b2', label: '', shape: 'beaker', x: 76, y: 38, w: 28, h: 32 },
      ],
      items: [
        box('zn', 'Zn', 24, 36, 'gray', { w: 5, h: 20, note: 'The anode: zinc is oxidized and dissolves (Zn → Zn2+ + 2e-). It loses mass.' }),
        box('cu', 'Cu', 76, 36, 'orange', { w: 5, h: 20, note: 'The cathode: Cu2+ is reduced and plates out (Cu2+ + 2e- → Cu). It gains mass.' }),
        mol('volt', '1.10 V', 50, 8, 'gray', { note: 'E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V.' }),
        mol('zn2', 'Zn2+', 31, 47, 'gray'),
        mol('cu2', 'Cu2+', 69, 47, 'blue'),
        text('an', 'Anode (−): oxidation', 24, 57, { size: 'small' }),
        text('cat', 'Cathode (+): reduction', 76, 57, { size: 'small' }),
        text('anr', 'Zn → Zn2+ + 2e-', 24, 62, { size: 'small' }),
        text('catr', 'Cu2+ + 2e- → Cu', 76, 62, { size: 'small' }),
      ],
      arrows: [
        { id: 'w1', from: [24, 26], to: [24, 8], head: false, width: 0.8 },
        { id: 'w2', from: [24, 8], to: 'volt', label: 'e- flow', color: 'yellow', flow: true },
        { id: 'w3', from: 'volt', to: [76, 8], color: 'yellow', flow: true, head: false },
        { id: 'w4', from: [76, 8], to: [76, 26], color: 'yellow', flow: true },
        { id: 'sb1', from: [36, 34], to: [36, 18], head: false, width: 2.4, color: 'gray' },
        { id: 'sb2', from: [36, 18], to: [64, 18], head: false, width: 2.4, color: 'gray' },
        { id: 'sb3', from: [64, 18], to: [64, 34], head: false, width: 2.4, color: 'gray' },
        { id: 'anion', from: [60, 22], to: [40, 22], label: 'salt bridge: anions to the anode', color: 'purple', flow: true },
      ],
      steps: [
        { text: 'At the anode, Zn atoms lose 2 electrons and enter the solution as Zn2+.', show: ['zn2', 'an', 'anr'] },
        { text: 'The electrons flow through the wire from anode to cathode. The voltmeter reads 1.10 V under standard conditions.', show: ['w2', 'w3', 'w4', 'volt'] },
        { text: 'At the cathode, Cu2+ ions gain the electrons and plate out as Cu.', show: ['cu2', 'cat', 'catr'] },
        { text: 'The salt bridge sends anions toward the anode and cations toward the cathode, keeping both solutions neutral.', show: ['sb1', 'sb2', 'sb3', 'anion'] },
      ],
      caption: '"An Ox, Red Cat": oxidation at the anode, reduction at the cathode. Electrons always flow anode → cathode.',
    },
  },

  'circular-flow': {
    title: 'Circular flow of economic activity',
    subjects: ['macroeconomics', 'microeconomics'],
    about: 'households and firms trading in the product market and the factor (resource) market; real flows outside, money flows inside',
    spec: {
      height: 60,
      items: [
        box('hh', 'Households', 13, 30, 'green', { note: 'Own the factors of production (land, labor, capital, entrepreneurship) and buy goods and services.' }),
        box('firms', 'Firms', 87, 30, 'blue', { note: 'Hire factors of production and sell goods and services.' }),
        box('pm', 'Product market', 50, 7, 'orange', { note: 'Where goods and services are bought and sold.' }),
        box('fm', 'Factor (resource) market', 50, 53, 'purple', { note: 'Where land, labor, capital and entrepreneurship are bought and sold.' }),
      ],
      arrows: [
        arrow('hh', 'fm', { label: 'land, labor, capital', curve: 0.22, color: 'green' }),
        arrow('fm', 'firms', { label: 'resources', curve: 0.22, color: 'green' }),
        arrow('firms', 'pm', { label: 'goods and services', curve: 0.22, color: 'green' }),
        arrow('pm', 'hh', { label: 'goods and services', curve: 0.22, color: 'green' }),
        arrow('hh', 'pm', { label: '$ spending', color: 'yellow', flow: true }),
        arrow('pm', 'firms', { label: '$ revenue', color: 'yellow', flow: true }),
        arrow('firms', 'fm', { label: '$ wages, rent, interest, profit', color: 'yellow', flow: true }),
        arrow('fm', 'hh', { label: '$ income', color: 'yellow', flow: true }),
      ],
      caption: 'Green: real flows of goods and resources. Yellow: money flows, which run the opposite way.',
    },
  },
};

const ALIAS = {
  'cell division': 'cell-cycle', interphase: 'cell-cycle', 'cell cycle checkpoints': 'cell-cycle',
  respiration: 'cellular-respiration', 'cell respiration': 'cellular-respiration',
  etc: 'electron-transport-chain', chemiosmosis: 'electron-transport-chain', 'oxidative phosphorylation': 'electron-transport-chain',
  'light reactions': 'photosynthesis', 'calvin cycle': 'photosynthesis',
  'fluid mosaic': 'cell-membrane', 'plasma membrane': 'cell-membrane', membrane: 'cell-membrane',
  'prokaryote': 'prokaryotic-cell', bacterium: 'prokaryotic-cell', 'bacterial cell': 'prokaryotic-cell',
  'eukaryotic cell': 'animal-cell', mitochondria: 'mitochondrion', chloroplasts: 'chloroplast',
  transcription: 'central-dogma', translation: 'central-dogma', 'gene expression': 'central-dogma', 'protein synthesis': 'central-dogma',
  replication: 'dna-replication', 'replication fork': 'dna-replication',
  'voltaic cell': 'galvanic-cell', 'electrochemical cell': 'galvanic-cell',
  'energy flow': 'energy-flow', 'circular flow model': 'circular-flow',
};

/** "Cellular Respiration", "cellular_respiration", "ETC" → a library key, or null. */
export function figureName(raw) {
  const key = String(raw ?? '').trim().toLowerCase().replace(/[_\s]+/g, '-');
  if (FIGURES[key]) return key;
  const spaced = key.replace(/-/g, ' ');
  return ALIAS[spaced] || null;
}

/** Library figures for a subject, for the prompt. */
export function figuresFor(subject) {
  const s = String(subject || '').toLowerCase();
  return Object.entries(FIGURES).filter(([, f]) => f.subjects.some((t) => s.includes(t)));
}
