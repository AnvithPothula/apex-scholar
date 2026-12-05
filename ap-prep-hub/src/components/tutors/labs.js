/**
 * The study-pack simulations the tutor can open in a chat (```apex-lab
 * {"lab": "tonicity"}). Each is a hand-built, tested component already used in
 * a study pack; `subjects` are matched against the tutor's subject name (lower
 * case) so each tutor only hears about labs for its course; `about` is the one
 * line the prompt shows. Labs that need props (sort-buckets, timeline-order)
 * are left out: they are activities built for one pack's content.
 */

export const LABS = {
  'polymer-builder': { title: 'Polymer builder', subjects: ['biology'], about: 'join monomers by dehydration synthesis and split them by hydrolysis; counts bonds and water' },
  'saturation-slider': { title: 'Fatty acid saturation', subjects: ['biology'], about: 'add double bonds to a fatty-acid tail and watch it kink (saturated vs unsaturated)' },
  'sa-volume': { title: 'Surface area to volume', subjects: ['biology'], about: 'grow a cube and watch the SA:V ratio fall (why cells stay small)' },
  tonicity: { title: 'Tonicity', subjects: ['biology'], about: 'an animal or plant cell in hypotonic, isotonic or hypertonic solution: water movement, lysis, plasmolysis, turgor' },
  'neuron-firing': { title: 'Neuron firing', subjects: ['psychology', 'biology'], about: 'stimulus strength vs threshold: all-or-none action potentials and rate coding' },
  'serial-position': { title: 'Serial position effect', subjects: ['psychology'], about: 'memorize and recall a word list to see primacy and recency' },
  'energy-pyramid': { title: 'Energy pyramid', subjects: ['environmental', 'biology'], about: 'producer energy and transfer efficiency (~10%) through trophic levels' },
  'projectile-launcher': { title: 'Projectile launcher', subjects: ['physics 1', 'mechanics'], about: 'launch speed, angle and height → flight time, range and peak height' },
  'incline-lab': { title: 'Incline lab', subjects: ['physics 1', 'mechanics'], about: 'a block on a ramp: angle and friction coefficients decide whether it slides; forces shown' },
  'pv-process': { title: 'Gas processes on a PV diagram', subjects: ['physics 2'], about: 'isobaric, isothermal, isovolumetric and adiabatic processes with Q, W and ΔU (first law)' },
  'field-map': { title: 'Electric field map', subjects: ['physics 2', 'electricity'], about: 'set a second charge beside a +1 charge and see the field they make by superposition' },
  'pes-builder': { title: 'PES builder', subjects: ['chemistry'], about: 'pick an element (Z = 1–36) for its electron configuration and photoelectron spectrum' },
  'vsepr-explorer': { title: 'VSEPR explorer', subjects: ['chemistry'], about: 'electron domains and lone pairs → molecular shape, bond angle, hybridization' },
  'mercator-distortion': { title: 'Mercator distortion', subjects: ['human geography'], about: 'how the Mercator projection inflates area with latitude' },
  'population-pyramid': { title: 'Population pyramid lab', subjects: ['human geography'], about: 'birth rate and life expectancy reshape a population pyramid (demographic transition)' },
  'ppc-explorer': { title: 'PPC explorer', subjects: ['macroeconomics', 'microeconomics'], about: 'production possibilities curve: opportunity cost, efficiency, economic growth' },
  'labor-market': { title: 'Labor-force statistics', subjects: ['macroeconomics'], about: 'counts of employed, unemployed and not in the labor force → unemployment rate and participation rate' },
  'market-lab': { title: 'Market lab', subjects: ['microeconomics', 'macroeconomics'], about: 'supply and demand with a price ceiling, price floor or per-unit tax: equilibrium, surplus, deadweight loss' },
  'law-large-numbers': { title: 'Law of large numbers', subjects: ['statistics'], about: 'run more trials and watch the proportion settle toward p' },
  'clt-lab': { title: 'Central limit theorem lab', subjects: ['statistics'], about: 'sample means from any population become approximately normal as n grows' },
  'outlier-pull': { title: 'Outlier pull', subjects: ['statistics'], about: 'slide the largest score and watch mean vs median, SD vs IQR, and the 1.5×IQR outlier rule' },
  'java-arithmetic': { title: 'Java arithmetic', subjects: ['computer science a'], about: '+ - * / % on int and double values, including integer division and how Java prints doubles' },
  'string-lab': { title: 'String lab', subjects: ['computer science a'], about: 'substring, indexOf and length() on a string, including out-of-range exceptions' },
  'password-space': { title: 'Password space', subjects: ['cybersecurity', 'computer science principles'], about: 'length and character set → number of possible passwords and time to brute-force' },
  'scale-builder': { title: 'Scale builder', subjects: ['music theory'], about: 'spell a major scale on any tonic' },
  'meter-lab': { title: 'Meter lab', subjects: ['music theory'], about: 'simple vs compound and duple/triple/quadruple meter for a time signature' },
  'case-lab': { title: 'Latin case lab', subjects: ['latin'], about: 'reorder a Latin sentence; cases, not word order, carry the meaning' },
  'boolean-search': { title: 'Boolean search', subjects: ['research', 'seminar'], about: 'AND, OR and NOT on a small database of sources' },
};

/** "Tonicity", "VSEPR explorer", "vsepr_explorer" → a lab id, or null. */
export function labName(raw) {
  const key = String(raw ?? '').trim().toLowerCase().replace(/[_\s]+/g, '-');
  if (LABS[key]) return key;
  return Object.keys(LABS).find((k) => LABS[k].title.toLowerCase().replace(/\s+/g, '-') === key) || null;
}

/** Labs for a subject, for the prompt. */
export function labsFor(subject) {
  const s = String(subject || '').toLowerCase();
  return Object.entries(LABS).filter(([, l]) => l.subjects.some((t) => s.includes(t)));
}
