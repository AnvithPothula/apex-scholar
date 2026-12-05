import React from 'react';

/**
 * Drawings the tutor's figures can place (```apex-figure items of kind "art",
 * or a region's "shape"). Each entry:
 *  - vb: [width, height] of its own drawing space;
 *  - parts: named spots, in vb coordinates, that a figure can label with a
 *    leader line ("labels": ["cristae", "matrix"]) and that the student can tap
 *    for the note. Part ids are what the tutor writes, so they are plain words;
 *  - draw(W, H): the SVG. Fixed drawings ignore W and H; a "stretch" drawing
 *    (the membrane) is drawn at the size it is given, so a long strip of
 *    bilayer keeps round heads instead of being squashed.
 *
 * Colours are fixed, textbook ones (green chloroplasts, orange mitochondria),
 * not theme tokens: they sit on their own fills and read the same in both themes.
 */

const MITO = { fill: '#fdba74', line: '#f59e0b', matrix: '#fff1e0' };

/** A small mitochondrion for whole-cell drawings. */
function MiniMito({ cx, cy, rot = 0, s = 1 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`}>
      <ellipse rx="13" ry="6.5" fill="#fb923c" stroke="#c2410c" strokeWidth="1.2" />
      <path d="M-9 0 q2 -4 4 0 t4 0 t4 0 t4 0 t4 0" fill="none" stroke="#fde68a" strokeWidth="1.2" />
    </g>
  );
}

/** A small chloroplast for the plant cell. */
function MiniChloro({ cx, cy, rot = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <ellipse rx="11" ry="6" fill="#4ade80" stroke="#166534" strokeWidth="1.2" />
      {[-5, 0, 5].map((x) => <rect key={x} x={x - 1.6} y="-3" width="3.2" height="6" rx="1" fill="#15803d" />)}
    </g>
  );
}

/** A stack of thylakoid discs (a granum) centred on (cx, cy). */
function Granum({ cx, cy, n, w = 22, h = 4.4, gap = 5.2 }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={cx - w / 2} y={cy - (n * gap) / 2 + k * gap} width={w} height={h} rx={h / 2}
          fill="#22c55e" stroke="#14532d" strokeWidth="0.8" />
      ))}
    </g>
  );
}

/** A row of phospholipids, W wide and H tall: heads top and bottom, tails meeting in the middle. */
export function Bilayer({ W, H, x = 0, y = 0 }) {
  const r = Math.max(1.2, Math.min(H * 0.1, 6));
  const sp = r * 2.25;
  const n = Math.max(1, Math.floor((W - r) / sp));
  const top = y + r + 0.5;
  const bot = y + H - r - 0.5;
  const mid = y + H / 2;
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const cx = x + r + k * sp;
        return (
          <g key={k}>
            <path d={`M${cx - r * 0.35} ${top} V${mid - 0.8} M${cx + r * 0.35} ${top} V${mid - 0.8} M${cx - r * 0.35} ${bot} V${mid + 0.8} M${cx + r * 0.35} ${bot} V${mid + 0.8}`}
              stroke="#94a3b8" strokeWidth={Math.max(0.5, r * 0.22)} />
            <circle cx={cx} cy={top} r={r} fill="#60a5fa" stroke="#1d4ed8" strokeWidth={r * 0.15} />
            <circle cx={cx} cy={bot} r={r} fill="#60a5fa" stroke="#1d4ed8" strokeWidth={r * 0.15} />
          </g>
        );
      })}
    </g>
  );
}

/** Zigzag arrows pointing down (light coming in, heat leaving). */
function Bolts({ n, color, dark }) {
  const xs = n === 3 ? [12, 30, 48] : [20, 40];
  return (
    <g>
      {xs.map((x) => {
        const d = `M${x - 3} 3 l7 9 l-8 6 l8 9 l-8 6 l4 7`;
        return (
          <g key={x}>
            <path d={d} fill="none" stroke={dark} strokeWidth="6" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={color} strokeWidth="3.6" strokeLinejoin="round" />
            <path d={`M${x - 6} 44 L${x + 8} 44 L${x + 1} 56 Z`} fill={color} stroke={dark} strokeWidth="1.2" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
}

export const ART = {
  mitochondrion: {
    label: 'Mitochondrion',
    vb: [200, 110],
    parts: {
      'outer membrane': { at: [150, 8], note: 'The smooth outer boundary. Small molecules pass through its pores.' },
      'intermembrane space': { at: [120, 11], note: 'The narrow space between the membranes. The electron transport chain pumps H+ into it, building the gradient that drives ATP synthase.' },
      'inner membrane': { at: [100, 96], note: 'Holds the electron transport chain and ATP synthase. H+ cannot cross it except through ATP synthase.' },
      cristae: { at: [140, 40], note: 'Folds of the inner membrane. More membrane means more electron transport chains and ATP synthases, so more ATP.' },
      matrix: { at: [80, 32], note: 'The fluid inside the inner membrane, where pyruvate oxidation and the Krebs cycle happen.' },
      ribosomes: { at: [90, 30], note: 'Mitochondria have their own 70S ribosomes, like bacteria: evidence for endosymbiosis.' },
      DNA: { at: [100, 75], note: 'A circular chromosome, like a bacterium\'s: more evidence for endosymbiosis.' },
    },
    draw: () => (
      <g>
        <rect x="5" y="8" width="190" height="94" rx="47" fill={MITO.fill} stroke="#c2410c" strokeWidth="2.5" />
        <rect x="11" y="14" width="178" height="82" rx="41" fill={MITO.matrix} stroke={MITO.line} strokeWidth="2" />
        {[60, 100, 140].map((x) => (
          <g key={x}>
            <path d={`M${x - 4} 14 V57 A4 4 0 0 0 ${x + 4} 57 V14`} fill={MITO.fill} stroke={MITO.line} strokeWidth="2" />
            <rect x={x - 3} y="12.5" width="6" height="3" fill={MITO.fill} />
          </g>
        ))}
        {[80, 120].map((x) => (
          <g key={x}>
            <path d={`M${x - 4} 96 V53 A4 4 0 0 1 ${x + 4} 53 V96`} fill={MITO.fill} stroke={MITO.line} strokeWidth="2" />
            <rect x={x - 3} y="94.5" width="6" height="3" fill={MITO.fill} />
          </g>
        ))}
        {[[40, 55], [45, 62], [72, 70], [90, 30], [112, 72], [128, 32], [155, 60], [165, 48]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#92400e" />
        ))}
        <ellipse cx="100" cy="75" rx="5" ry="3.5" fill="none" stroke="#2563eb" strokeWidth="1.4" />
      </g>
    ),
  },

  chloroplast: {
    label: 'Chloroplast',
    vb: [200, 110],
    parts: {
      'outer membrane': { at: [60, 11.5], note: 'One of two membranes around the chloroplast: evidence it began as an engulfed cyanobacterium.' },
      'inner membrane': { at: [140, 16.5], note: 'The inner of the two membranes. Unlike in mitochondria, the light reactions are not on this membrane but on the thylakoids.' },
      thylakoid: { at: [140, 37.8], note: 'A membrane sac holding chlorophyll, photosystems II and I, an electron transport chain and ATP synthase: the light reactions happen here.' },
      'thylakoid space': { at: [48, 47], note: 'The inside of a thylakoid (the lumen). H+ builds up here and flows out through ATP synthase into the stroma.' },
      granum: { at: [95, 64], note: 'A stack of thylakoids. Stacking packs in more membrane for the light reactions.' },
      stroma: { at: [100, 30], note: 'The fluid around the thylakoids, where the Calvin cycle uses ATP and NADPH to fix CO2 into sugar.' },
      lamella: { at: [71.5, 57], note: 'A stroma lamella: unstacked thylakoid membrane that links grana.' },
      DNA: { at: [118, 82], note: 'Circular DNA and 70S ribosomes, like a bacterium\'s.' },
    },
    draw: () => (
      <g>
        <ellipse cx="100" cy="55" rx="95" ry="48" fill="#bbf7d0" stroke="#166534" strokeWidth="2" />
        <ellipse cx="100" cy="55" rx="90" ry="43" fill="#e8f7d4" stroke="#15803d" strokeWidth="1.5" />
        <path d="M48 50 L95 64 L140 46 M95 64 L158 72 M62 78 L95 64" fill="none" stroke="#16a34a" strokeWidth="2.5" />
        <Granum cx={48} cy={50} n={4} />
        <Granum cx={95} cy={64} n={5} />
        <Granum cx={140} cy={46} n={4} />
        <Granum cx={158} cy={72} n={3} />
        <Granum cx={62} cy={78} n={3} />
        {[[75, 35], [170, 50], [110, 32], [130, 86]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#365314" />)}
        <ellipse cx="118" cy="82" rx="5" ry="3" fill="none" stroke="#2563eb" strokeWidth="1.4" />
      </g>
    ),
  },

  thylakoids: {
    label: 'Thylakoid stack',
    vb: [60, 50],
    parts: {
      thylakoid: { at: [30, 9], note: 'One thylakoid: a membrane sac where the light reactions happen.' },
      granum: { at: [30, 27], note: 'A stack of thylakoids.' },
    },
    draw: () => (
      <g>
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <rect x="5" y={5 + k * 8.5} width="50" height="8" rx="4" fill="#4ade80" stroke="#166534" strokeWidth="1" />
            <rect x="9" y={6.2 + k * 8.5} width="42" height="2" rx="1" fill="#bbf7d0" opacity="0.7" />
          </g>
        ))}
      </g>
    ),
  },

  nucleus: {
    label: 'Nucleus',
    vb: [100, 100],
    parts: {
      'nuclear envelope': { at: [50, 6], note: 'A double membrane that separates the DNA from the cytoplasm.' },
      'nuclear pore': { at: [90.7, 66.8], note: 'Openings in the envelope. mRNA leaves and proteins enter through them.' },
      nucleolus: { at: [58, 44], note: 'Where rRNA is made and ribosome subunits are assembled.' },
      chromatin: { at: [35, 60], note: 'DNA wound around histone proteins.' },
    },
    draw: () => (
      <g>
        <circle cx="50" cy="50" r="46" fill="#c4b5fd" stroke="#5b21b6" strokeWidth="2" />
        <circle cx="50" cy="50" r="42" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
        {Array.from({ length: 8 }, (_, k) => {
          const a = ((k * 45 + 22.5) * Math.PI) / 180;
          return <circle key={k} cx={50 + 44 * Math.cos(a)} cy={50 + 44 * Math.sin(a)} r="2.6" fill="#ede9fe" stroke="#5b21b6" strokeWidth="1" />;
        })}
        <circle cx="58" cy="44" r="12" fill="#6d28d9" />
        <path d="M25 60 q5 -8 10 0 t10 0 t10 0 M30 30 q4 6 8 0 t8 0 M45 74 q5 -6 10 0 t10 0" fill="none" stroke="#7c3aed" strokeWidth="1.8" />
      </g>
    ),
  },

  'animal cell': {
    label: 'Animal cell',
    vb: [220, 150],
    parts: {
      'plasma membrane': { at: [110, 7], note: 'A phospholipid bilayer that controls what enters and leaves the cell.' },
      cytoplasm: { at: [185, 95], note: 'Cytosol plus organelles. Glycolysis happens in the cytosol.' },
      nucleus: { at: [78, 85], note: 'Holds the DNA; transcription happens here.' },
      nucleolus: { at: [95, 68], note: 'Makes rRNA and assembles ribosome subunits.' },
      'rough ER': { at: [124.6, 92], note: 'ER studded with ribosomes; makes proteins for secretion or for membranes.' },
      'smooth ER': { at: [44, 80], note: 'No ribosomes; makes lipids and detoxifies.' },
      'Golgi apparatus': { at: [160, 47], note: 'Modifies, sorts and packages proteins into vesicles.' },
      vesicle: { at: [178, 38], note: 'A small membrane sac that carries proteins to the membrane or other organelles.' },
      mitochondrion: { at: [160, 100], note: 'Site of the Krebs cycle and oxidative phosphorylation; makes most of the ATP.' },
      lysosome: { at: [45, 48], note: 'Holds hydrolytic enzymes that digest worn-out parts and food.' },
      centrioles: { at: [130, 20], note: 'Help organize the spindle during cell division (animal cells only).' },
      ribosome: { at: [145, 74], note: 'Makes proteins. Free ribosomes make proteins that stay in the cytosol.' },
    },
    draw: () => {
      const er = (r, a0 = -40, a1 = 100) => {
        const p = (a) => [90 + r * Math.cos((a * Math.PI) / 180), 72 + r * Math.sin((a * Math.PI) / 180)];
        const [x0, y0] = p(a0);
        const [x1, y1] = p(a1);
        const dots = [];
        for (let a = a0 + 8; a < a1; a += 14) dots.push(p(a));
        return { d: `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`, dots };
      };
      const ers = [er(33), er(40)];
      return (
        <g>
          <ellipse cx="110" cy="75" rx="104" ry="68" fill="#fde2e4" stroke="#be185d" strokeWidth="2.5" />
          {ers.map((e, k) => (
            <g key={k}>
              <path d={e.d} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
              {e.dots.map(([x, y], j) => <circle key={j} cx={x} cy={y} r="1.2" fill="#1e3a8a" />)}
            </g>
          ))}
          <circle cx="90" cy="72" r="26" fill="#c4b5fd" stroke="#5b21b6" strokeWidth="2" />
          <circle cx="90" cy="72" r="23" fill="#ede9fe" />
          <circle cx="95" cy="68" r="8" fill="#6d28d9" />
          {[42, 47, 52, 57].map((y) => <path key={y} d={`M148 ${y} Q160 ${y - 6} 172 ${y}`} fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />)}
          <circle cx="178" cy="38" r="2.5" fill="#fbbf24" stroke="#b45309" strokeWidth="0.6" />
          <circle cx="176" cy="62" r="2.5" fill="#fbbf24" stroke="#b45309" strokeWidth="0.6" />
          <path d="M28 80 q8 -6 16 0 t16 0 M30 90 q8 -6 16 0 t16 0" fill="none" stroke="#0891b2" strokeWidth="2.5" strokeLinecap="round" />
          <MiniMito cx={160} cy={100} rot={15} />
          <MiniMito cx={60} cy={118} rot={-10} />
          <circle cx="45" cy="48" r="7" fill="#86efac" stroke="#15803d" strokeWidth="1.2" />
          {[[43, 46], [47, 50], [44, 51]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="0.9" fill="#15803d" />)}
          <rect x="125" y="18" width="10" height="4" rx="1" fill="#64748b" />
          <rect x="128" y="14" width="4" height="10" rx="1" fill="#64748b" />
          {[[140, 80], [145, 74], [65, 40], [70, 34], [185, 80]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill="#1e3a8a" />)}
        </g>
      );
    },
  },

  'plant cell': {
    label: 'Plant cell',
    vb: [220, 150],
    parts: {
      'cell wall': { at: [150, 7], note: 'Cellulose wall outside the membrane; resists bursting in hypotonic solutions.' },
      'plasma membrane': { at: [60, 12.5], note: 'The phospholipid bilayer just inside the wall.' },
      'central vacuole': { at: [150, 75], note: 'Stores water and ions; when full it pushes the membrane against the wall (turgor pressure).' },
      chloroplast: { at: [72, 90], note: 'Site of photosynthesis.' },
      nucleus: { at: [45, 60], note: 'Holds the DNA.' },
      mitochondrion: { at: [28, 122], note: 'Plants have mitochondria too: they respire as well as photosynthesize.' },
      'Golgi apparatus': { at: [82, 32], note: 'Modifies and packages proteins and wall materials.' },
      ER: { at: [52, 76], note: 'Endoplasmic reticulum, continuous with the nuclear envelope.' },
    },
    draw: () => (
      <g>
        <rect x="4" y="6" width="212" height="138" rx="10" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="5" />
        <rect x="10" y="12" width="200" height="126" rx="7" fill="#f7fee7" stroke="#65a30d" strokeWidth="1.5" />
        <rect x="92" y="24" width="106" height="102" rx="30" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
        <path d="M74.5 63 A26 26 0 0 1 29.5 63" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="52" cy="50" r="20" fill="#c4b5fd" stroke="#5b21b6" strokeWidth="2" />
        <circle cx="52" cy="50" r="17" fill="#ede9fe" />
        <circle cx="56" cy="47" r="6" fill="#6d28d9" />
        {[30, 34, 38].map((y) => <path key={y} d={`M74 ${y} Q82 ${y - 5} 90 ${y}`} fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />)}
        <MiniChloro cx={36} cy={96} rot={15} />
        <MiniChloro cx={72} cy={90} rot={-20} />
        <MiniChloro cx={60} cy={124} rot={5} />
        <MiniMito cx={28} cy={122} rot={20} s={0.9} />
      </g>
    ),
  },

  bacterium: {
    label: 'Prokaryotic cell',
    vb: [220, 110],
    parts: {
      capsule: { at: [150, 16], note: 'A sticky outer layer that helps some bacteria stick to surfaces and avoid immune cells.' },
      'cell wall': { at: [110, 20], note: 'Peptidoglycan wall that keeps the cell from bursting.' },
      'plasma membrane': { at: [110, 86], note: 'Where prokaryotes run their electron transport chain, since they have no mitochondria.' },
      nucleoid: { at: [115, 48], note: 'The region holding the single circular chromosome. No nuclear envelope.' },
      plasmid: { at: [150, 40], note: 'A small extra loop of DNA; can carry genes such as antibiotic resistance.' },
      ribosomes: { at: [130, 72], note: '70S ribosomes, smaller than the 80S ribosomes in eukaryotic cytoplasm.' },
      flagellum: { at: [205, 55], note: 'Spins to move the cell.' },
      pilus: { at: [90, 10], note: 'Hair-like projections for attachment; sex pili transfer DNA in conjugation.' },
    },
    draw: () => (
      <g>
        {[[60, 20, 56, 8], [90, 20, 90, 7], [130, 20, 134, 7], [70, 90, 66, 102], [120, 90, 122, 103]].map(([a, b, c, d]) => (
          <line key={`${a}-${b}`} x1={a} y1={b} x2={c} y2={d} stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" />
        ))}
        <path d="M190 55 q6 -7 12 0 t12 0" fill="none" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
        <rect x="20" y="14" width="170" height="82" rx="41" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
        <rect x="26" y="20" width="158" height="70" rx="35" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
        <rect x="30" y="24" width="150" height="62" rx="31" fill="#fffbeb" stroke="#ca8a04" strokeWidth="1.5" />
        <path d="M80 50 c10 -12 25 10 35 -2 s20 14 30 0 c-8 14 -30 16 -40 6 s-28 6 -25 -4" fill="none" stroke="#2563eb" strokeWidth="1.8" />
        <ellipse cx="150" cy="40" rx="6" ry="4" fill="none" stroke="#7c3aed" strokeWidth="1.5" />
        <ellipse cx="60" cy="68" rx="5" ry="3.5" fill="none" stroke="#7c3aed" strokeWidth="1.5" />
        {[[55, 40], [70, 75], [130, 72], [160, 62], [100, 35]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#92400e" />)}
      </g>
    ),
  },

  'cell membrane': {
    label: 'Plasma membrane',
    vb: [240, 120],
    parts: {
      'phospholipid head': { at: [185, 44.5], note: 'Hydrophilic phosphate head; faces the water on each side.' },
      'fatty acid tails': { at: [190, 58], note: 'Hydrophobic tails; they face each other, so ions and polar molecules cannot slip through.' },
      'integral protein': { at: [70, 60], note: 'Spans the bilayer; its middle is hydrophobic, its ends hydrophilic.' },
      'channel protein': { at: [131, 50], note: 'Forms a pore so specific ions or water (aquaporins) can diffuse through: facilitated diffusion.' },
      'peripheral protein': { at: [200, 86], note: 'Loosely attached to one face; does not enter the bilayer.' },
      cholesterol: { at: [102, 52], note: 'Wedged between phospholipids in animal cells; steadies fluidity as temperature changes.' },
      glycoprotein: { at: [68, 14], note: 'A protein with a carbohydrate chain; used in cell recognition.' },
      glycolipid: { at: [32, 28], note: 'A lipid with a carbohydrate chain; also used in cell recognition.' },
    },
    draw: () => (
      <g>
        <Bilayer W={240} H={40} y={40} />
        <rect x="100" y="48" width="4.5" height="10" rx="2" fill="#facc15" stroke="#a16207" strokeWidth="0.6" />
        <rect x="172" y="62" width="4.5" height="10" rx="2" fill="#facc15" stroke="#a16207" strokeWidth="0.6" />
        <ellipse cx="70" cy="60" rx="14" ry="26" fill="#a78bfa" stroke="#6d28d9" strokeWidth="1.5" />
        <rect x="126" y="32" width="11" height="56" rx="5" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
        <rect x="143" y="32" width="11" height="56" rx="5" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
        <ellipse cx="200" cy="86" rx="13" ry="7" fill="#34d399" stroke="#047857" strokeWidth="1.5" />
        {[[70, 30], [66, 24], [72, 19], [68, 13], [30, 38], [34, 32], [30, 26]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#fb923c" stroke="#c2410c" strokeWidth="0.6" />
        ))}
      </g>
    ),
  },

  neuron: {
    label: 'Neuron',
    vb: [240, 90],
    parts: {
      dendrites: { at: [10, 72], note: 'Branches that receive signals from other neurons.' },
      'cell body': { at: [46, 54], note: 'The soma: holds the nucleus and sums incoming signals.' },
      nucleus: { at: [38, 44], note: 'Holds the DNA.' },
      'axon hillock': { at: [60, 45], note: 'Where the summed signal must reach threshold to fire an action potential.' },
      axon: { at: [199, 45], note: 'Carries the action potential away from the cell body.' },
      'myelin sheath': { at: [85, 39], note: 'Fatty insulation from glial cells; speeds conduction.' },
      'node of Ranvier': { at: [133, 45], note: 'Gaps in the myelin where the signal jumps (saltatory conduction).' },
      'axon terminal': { at: [230, 45], note: 'Releases neurotransmitter into the synapse.' },
    },
    draw: () => (
      <g stroke="#e11d48" strokeLinecap="round">
        <path d="M40 45 L8 20 M24 32 L18 10 M40 45 L5 45 M40 45 L10 72 M22 60 L26 82 M18 45 L8 36" fill="none" strokeWidth="2" />
        <path d="M66 45 H205 M205 45 L225 28 M205 45 L230 45 M205 45 L225 62" fill="none" strokeWidth="3" />
        {[72, 104, 136, 168].map((x) => <rect key={x} x={x} y="39" width="26" height="12" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.2" />)}
        <path d="M54 39 L66 43 L66 47 L54 51 Z" fill="#fecdd3" strokeWidth="1.5" />
        <circle cx="40" cy="45" r="16" fill="#fecdd3" strokeWidth="2" />
        <circle cx="38" cy="44" r="6" fill="#a78bfa" stroke="#6d28d9" strokeWidth="1" />
        {[[225, 28], [230, 45], [225, 62]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="4" fill="#fecdd3" strokeWidth="1.5" />)}
      </g>
    ),
  },

  'atp synthase': {
    label: 'ATP synthase',
    vb: [30, 60],
    parts: {},
    draw: () => (
      <g stroke="#7e22ce" strokeWidth="1.2">
        <rect x="5" y="4" width="20" height="18" rx="4" fill="#c084fc" />
        <rect x="12" y="21" width="6" height="16" fill="#d8b4fe" />
        <ellipse cx="15" cy="46" rx="13" ry="10" fill="#c084fc" />
      </g>
    ),
  },

  ribosome: {
    label: 'Ribosome',
    vb: [40, 32],
    parts: {},
    draw: () => (
      <g stroke="#5b21b6" strokeWidth="1">
        <ellipse cx="20" cy="12" rx="15" ry="9" fill="#a78bfa" />
        <ellipse cx="20" cy="24" rx="12" ry="5.5" fill="#c4b5fd" />
      </g>
    ),
  },

  DNA: {
    label: 'DNA',
    vb: [80, 30],
    parts: {},
    draw: () => {
      const pts = (sign) => Array.from({ length: 41 }, (_, k) => `${k * 2},${15 + sign * 10 * Math.sin(k / 4)}`).join(' ');
      return (
        <g>
          {Array.from({ length: 13 }, (_, k) => {
            const x = 3 + k * 6;
            const y = 10 * Math.sin(x / 8);
            return <line key={k} x1={x} y1={15 + y} x2={x} y2={15 - y} stroke={['#f59e0b', '#22c55e', '#ef4444', '#3b82f6'][k % 4]} strokeWidth="1.6" />;
          })}
          <polyline points={pts(1)} fill="none" stroke="#475569" strokeWidth="2" />
          <polyline points={pts(-1)} fill="none" stroke="#475569" strokeWidth="2" />
        </g>
      );
    },
  },

  polypeptide: {
    label: 'Polypeptide',
    vb: [60, 20],
    parts: {},
    draw: () => (
      <g>
        {Array.from({ length: 8 }, (_, k) => (
          <circle key={k} cx={5 + k * 7} cy={10 + 4 * Math.sin(k * 1.3)} r="3.2"
            fill={['#f472b6', '#60a5fa', '#facc15', '#4ade80'][k % 4]} stroke="#334155" strokeWidth="0.6" />
        ))}
      </g>
    ),
  },

  sun: {
    label: 'Sun',
    vb: [60, 60],
    parts: {},
    draw: () => (
      <g>
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4;
          return <line key={k} x1={30 + 17 * Math.cos(a)} y1={30 + 17 * Math.sin(a)} x2={30 + 26 * Math.cos(a)} y2={30 + 26 * Math.sin(a)} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />;
        })}
        <circle cx="30" cy="30" r="13" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
      </g>
    ),
  },
  light: { label: 'Light', vb: [60, 60], parts: {}, draw: () => <Bolts n={3} color="#facc15" dark="#a16207" /> },
  heat: { label: 'Heat', vb: [60, 60], parts: {}, draw: () => <Bolts n={2} color="#ef4444" dark="#991b1b" /> },

  beaker: {
    label: 'Beaker',
    vb: [60, 70],
    parts: {},
    draw: () => (
      <g>
        <rect x="9" y="24" width="42" height="41" fill="#bfdbfe" opacity="0.75" />
        <path d="M8 6 V60 q0 6 6 6 H46 q6 0 6 -6 V6" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
      </g>
    ),
  },

  // Drawn at whatever size it is given, so a long strip keeps round heads.
  membrane: {
    label: 'Membrane',
    vb: [200, 40],
    stretch: true,
    parts: {
      'phospholipid head': { at: [8, 4], note: 'Hydrophilic heads face the water on both sides.' },
      'fatty acid tails': { at: [12, 20], note: 'Hydrophobic tails make the middle of the membrane a barrier to ions and polar molecules.' },
    },
    draw: (W, H) => <Bilayer W={W} H={H} />,
  },
};

export const ART_NAMES = Object.keys(ART);

/** Accept "Mitochondria", "atp-synthase", "Animal Cell": the tutor rarely matches case or spacing exactly. */
export function artName(raw) {
  const key = String(raw ?? '').trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ');
  const alias = { mitochondria: 'mitochondrion', chloroplasts: 'chloroplast', grana: 'thylakoids', granum: 'thylakoids', thylakoid: 'thylakoids',
    'prokaryotic cell': 'bacterium', prokaryote: 'bacterium', bacteria: 'bacterium', 'plasma membrane': 'cell membrane',
    'fluid mosaic': 'cell membrane', bilayer: 'membrane', 'phospholipid bilayer': 'membrane', dna: 'DNA', protein: 'polypeptide' };
  if (alias[key]) return alias[key];
  return ART_NAMES.find((n) => n.toLowerCase() === key) || null;
}
