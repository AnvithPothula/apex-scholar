/**
 * The study-pack simulations the tutor can open in a chat (```apex-lab
 * {"lab": "tonicity"}). Each is a hand-built, tested component already used in
 * a study pack; `subjects` are matched against the tutor's subject name (lower
 * case) so each tutor only hears about labs for its course; `about` is the one
 * line the prompt shows; optional `presets` are starting layouts the tutor may
 * pass as {"lab": ..., "preset": ...}. Labs that need props (sort-buckets, timeline-order)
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
  'motion-graphs': { title: 'Motion graphs', subjects: ['physics 1', 'mechanics'], presets: ['turnaround', 'constant', 'speed-up-slow-down', 'negative-direction'], about: 'a cart on a track driven by a starting velocity and four 2 s segments of constant acceleration (−2 to +2 m/s²): motion diagram with v and a arrows, linked x–t, v–t and a–t graphs, the x–t tangent (slope = v) and shaded v–t area (= Δx) at a time cursor, speeding up vs slowing down from the signs of v and a, and a match-the-position-graph challenge with feedback per segment' },
  'energy-track': { title: 'Energy on a track', subjects: ['physics 1', 'mechanics'], presets: ['frictionless', 'friction'], about: 'release a 0.5–2 kg cart from 0.5–2.5 m down a smooth 30° ramp, across a 2 m rough patch (μ 0–0.5) into a spring (k 100–800 N/m), g = 10: live K, U_g, U_s, thermal and total energy bars; switch the system to the cart alone to see the same run as work by gravity, spring and friction (W_net = ΔK), and move the zero of U_g; with friction it stops after h/μ of rough track' },
  'incline-lab': { title: 'Incline lab', subjects: ['physics 1', 'mechanics'], about: 'a block on a ramp: angle and friction coefficients decide whether it slides; forces shown' },
  'pv-process': { title: 'Gas processes on a PV diagram', subjects: ['physics 2'], about: 'isobaric, isothermal, isovolumetric and adiabatic processes with Q, W and ΔU (first law)' },
  'field-map': { title: 'Electric field and potential', subjects: ['physics 2', 'electricity'], presets: ['single', 'dipole', 'like', 'unequal', 'three'], about: 'drag up to three point charges (−3 to +3 nC) and a probe in a 30 cm × 20 cm box: field-direction arrows, optional equipotentials (±50 to 800 V and V = 0), and |E|, its direction, V and the force on a ±1 nC test charge at the probe; shows zero-field points and that V = 0 does not mean E = 0' },
  'pes-builder': { title: 'PES builder', subjects: ['chemistry'], about: 'pick an element (Z = 1–36) for its electron configuration and photoelectron spectrum' },
  'vsepr-explorer': { title: 'VSEPR explorer', subjects: ['chemistry'], about: 'electron domains and lone pairs → molecular shape, bond angle, hybridization' },
  'mercator-distortion': { title: 'Mercator distortion', subjects: ['human geography'], about: 'how the Mercator projection inflates area with latitude' },
  'population-pyramid': { title: 'Population pyramid lab', subjects: ['human geography'], about: 'birth rate and life expectancy reshape a population pyramid (demographic transition)' },
  'ppc-explorer': { title: 'PPC explorer', subjects: ['macroeconomics', 'microeconomics'], about: 'production possibilities curve: opportunity cost, efficiency, economic growth' },
  'labor-market': { title: 'Labor-force statistics', subjects: ['macroeconomics'], about: 'counts of employed, unemployed and not in the labor force → unemployment rate and participation rate' },
  'firm-lab': { title: 'Firm lab', subjects: ['microeconomics'], about: 'a perfectly competitive firm\'s MC, ATC and AVC: set the price, fixed cost and input prices; profit-maximizing output, profit or loss, shutdown and long-run entry or exit' },
  'monopoly-lab': { title: 'Market power lab', subjects: ['microeconomics'], about: 'a monopoly\'s demand, MR, MC and ATC: MR = MC output and price, consumer surplus, profit, deadweight loss; perfect price discrimination; long-run monopolistic competition (demand tangent to ATC, excess capacity)' },
  'game-lab': { title: 'Game theory lab', subjects: ['microeconomics'], about: 'a 2x2 payoff matrix for two firms (cartel, advertising, one dominant strategy, two equilibria): find dominant strategies and Nash equilibria, edit payoffs, the incentive needed to change a dominant strategy' },
  'unit-circle-lab': { title: 'Unit circle', subjects: ['precalculus'], about: 'step through the 17 standard angles from 0 to 2π: P = (cos θ, sin θ) on the unit circle with exact values, tan θ as the slope of the terminal ray, and the sine, cosine or tangent graph unwrapped beside it' },
  'polar-lab': { title: 'Polar graphs', subjects: ['precalculus', 'calculus bc'], about: 'r = a + b cos(kθ): circle, cardioid, limaçon with an inner loop, and roses; a θ slider traces the curve beside its r-versus-θ graph and says whether the point moves toward or away from the origin (negative r plots opposite the angle)' },
  'parametric-lab': { title: 'Motion along a curve', subjects: ['calculus bc'], presets: ['loop', 'ellipse', 'cycloid'], about: 'a particle on x = t² + 1, y = t³ − 3t (loop), an ellipse or a cycloid; a t slider shows position, velocity vector, speed, dy/dx, d²y/dx², distance traveled vs displacement, horizontal and vertical tangents, and the cycloid at rest' },
  'series-lab': { title: 'Infinite series', subjects: ['calculus bc'], presets: ['sums', 'sin', 'cos', 'exp', 'geo', 'ln'], about: 'preset sums: partial sums of (1/2)ⁿ, 1/n, 1/n², (−1)ⁿ⁺¹/n and n/(n+1) with the alternating error bound; the other presets lay Maclaurin polynomials of degree 0–12 over sin x, cos x, eˣ, 1/(1 − x) or ln(1 + x) and show the error at a chosen x, inside and outside the interval of convergence' },
  'labor-lab': { title: 'Labor market lab', subjects: ['microeconomics'], about: 'a firm hiring workers 1-8: marginal product, MRP = P x MP, wage and marginal factor cost in a table and graph; output price and productivity shift labor demand; competitive labor market (hire while MRP >= wage) or monopsony (MFC above the supply curve, fewer workers at a lower wage)' },
  'market-lab': { title: 'Market lab', subjects: ['microeconomics', 'macroeconomics'], about: 'supply and demand with a price ceiling, price floor or per-unit tax: equilibrium, surplus, deadweight loss' },
  'law-large-numbers': { title: 'Law of large numbers', subjects: ['statistics'], about: 'run more trials and watch the proportion settle toward p' },
  'clt-lab': { title: 'Central limit theorem lab', subjects: ['statistics'], about: 'sample means from any population become approximately normal as n grows' },
  'ci-lab': { title: 'Confidence interval simulator', subjects: ['statistics'], about: 'set the true proportion p, n (15–400) and 90/95/99% confidence; draw 50 random samples and see which z-intervals capture p, the running capture rate, z*, average width, and what happens when np or n(1 − p) is under 10' },
  'power-lab': { title: 'Type I/II errors and power', subjects: ['statistics'], about: 'H0: p = 0.50 vs Ha: p > 0.50 with sliders for n and the true p and a choice of α; draws both sampling distributions of p-hat with the rejection cutoff and shows α, β and power' },
  'outlier-pull': { title: 'Outlier pull', subjects: ['statistics'], about: 'slide the largest score and watch mean vs median, SD vs IQR, and the 1.5×IQR outlier rule' },
  'java-arithmetic': { title: 'Java arithmetic', subjects: ['computer science a'], about: '+ - * / % on int and double values, including integer division and how Java prints doubles' },
  'string-lab': { title: 'String lab', subjects: ['computer science a'], about: 'substring, indexOf and length() on a string, including out-of-range exceptions' },
  'loop-tracer': { title: 'Loop tracer', subjects: ['computer science a'], about: 'trace a for loop, a digit-sum while loop, a string reversal or nested loops one condition check at a time; output and execution counts' },
  'boolean-lab': { title: 'Boolean lab', subjects: ['computer science a'], about: 'truth tables for two Boolean expressions (equivalence, De Morgan, && before ||) and && short-circuiting a divide by zero' },
  'line-break-lab': { title: 'Line break lab', subjects: ['english literature'], about: 'rearranging the line and stanza breaks of "The Red Wheelbarrow" to see how breaks emphasize words and shape meaning' },
  'shift-finder': { title: 'Find the shift', subjects: ['english literature'], about: 'finding where Shakespeare\'s Sonnets 18 and 130 turn, what signals the shift, and what contrasts it sets up' },
  'audience-lab': { title: 'Pitch to an audience', subjects: ['english language'], about: 'build one short pitch (later library hours) for a town council, parents or students and see how each sentence fits that audience\'s values and main worry' },
  'evidence-lab': { title: 'Is the evidence sufficient?', subjects: ['english language'], about: 'choose evidence for claims of four sizes and see when its quantity and quality are enough, and when the claim must be narrowed' },
  'paragraph-builder': { title: 'Build a body paragraph', subjects: ['english language'], about: 'pick evidence, how to introduce it, and the commentary for one body paragraph, and see how each choice moves the Evidence and Commentary score' },
  'frame-builder': { title: 'Open and close an argument', subjects: ['english language'], about: 'choose an opening and a closing for one argument, then switch the audience (city council, newspaper readers, worried neighbors) and see how the same sentences gain or lose fit' },
  'transition-lab': { title: 'Choose the transitions', subjects: ['english language'], about: 'pick a transition for each gap in one body paragraph (claim, evidence, concession, commentary) and see whether it names the true relationship or misleads the reader' },
  'connotation-lab': { title: 'Word choice and tone', subjects: ['english language'], about: 'describe one school board meeting as a reporter, an editorial writer or an annoyed board member: swap words with the same denotation (delegation, group, mob) and watch the tone shift; checks precision too' },
  'government-builder': { title: 'Build a national government', subjects: ['u.s. history', 'u.s. government'], about: 'give the national government the powers the Articles of Confederation lacked (tax, trade, army, executive, courts, majority rule, amendment) and see which 1780s crises each solves and which Anti-Federalist objections it raises; presets for the Articles, the 1787 Constitution and the Bill of Rights' },
  'enzyme-lab': { title: 'Enzyme activity', subjects: ['biology'], about: 'amylase (pH 7) or pepsin (pH 2): temperature, pH and substrate sliders plus competitive or noncompetitive inhibitor; rate vs substrate curve, saturation, denaturation' },
  'chemiosmosis-lab': { title: 'Electron transport and chemiosmosis', subjects: ['biology'], about: 'toggle O2, an uncoupler and blocked ATP synthase; electron flow, H+ gradient, ATP and heat with explanations (fermentation, brown fat)' },
  'mitosis-lab': { title: 'Phases of mitosis', subjects: ['biology'], about: 'the one to open for any question about mitosis or its phases: play, scrub or jump through G2, prophase, metaphase, anaphase, telophase and cytokinesis in an animal or plant cell; live counts of chromosomes, sister chromatids, DNA, nuclei and cells; block the spindle (M checkpoint arrest) or skip cytokinesis (two nuclei)' },
  'conditioning-lab': { title: 'Classical conditioning', subjects: ['psychology'], about: 'pair a tone with food, present the tone alone, rest, test a similar tone, pair a light with the tone; CR strength graph for acquisition, extinction, spontaneous recovery, generalization, higher-order conditioning' },
  'schedule-lab': { title: 'Reinforcement schedules', subjects: ['psychology'], about: 'cumulative records for continuous, FR, VR, FI and VI schedules with reinforcer ticks; optional extinction phase shows resistance to extinction' },
  'implicit-lab': { title: 'Implicit tangent lines', subjects: ['calculus ab', 'calculus bc'], about: 'move a point on x²+y²=25, x²+xy+y²=7 or the folium x³+y³=6xy; dy/dx as N/D, the tangent line, horizontal and vertical tangents' },
  'inverse-lab': { title: 'Inverse function slopes', subjects: ['calculus ab', 'calculus bc'], about: 'f and f⁻¹ reflected across y = x for x³+x, eˣ, x³, sin x; slopes f\'(a) and 1/f\'(a) at (a, f(a)) and (f(a), a); vertical tangent when f\'(a) = 0' },
  'revenue-lab': { title: 'How empires raised revenue', subjects: ['world history'], about: 'one district\'s harvest under Ottoman tax farming, Mughal zamindars, Mexica tribute and Ming silver taxes; harvest slider plus each system\'s rate shows what the state, the collector and the villagers get, and who carries the risk of a bad year' },
  'speech-lab': { title: 'Is this speech protected?', subjects: ['u.s. government'], about: 'pick who limits the speech (Congress, a state, a public school, a private employer), what was said (protest, urging law-breaking, defamation) and how (for its message, or time/place/manner); toggles for imminent action, school disruption and Schenck vs today\'s test; verdict with the rule, case and how incorporation reaches that government' },
  'gas-lab': { title: 'Ideal and real gases', subjects: ['chemistry'], about: 'He, N₂, CO₂ or NH₃ with n, T and V sliders: particle picture, ideal pressure (PV = nRT), real pressure and PV/nRT, and why real gases deviate (attractions near condensation, molecular volume at high pressure)' },
  'beer-lambert-lab': { title: 'Spectrophotometer (Beer–Lambert)', subjects: ['chemistry'], about: 'blue or red dye: concentration, path length and wavelength set A = εbc and % transmitted; absorption spectrum with λmax, photon energy, and lab errors (fingerprints, wet cuvette, bubble) that push the reported concentration high or low' },
  'binary-lab': { title: 'Binary lab', subjects: ['computer science principles', 'computer science a'], about: 'bits and place values, decimal to binary, overflow with a fixed number of bits, and one byte read as a number, a character and a shade' },
  'sampling-lab': { title: 'Sampling lab', subjects: ['computer science principles'], about: 'an analog wave sampled at adjustable samples and bits per sample: closer approximation costs more bits' },
  'compression-lab': { title: 'Compression lab', subjects: ['computer science principles'], about: 'run-length encoding on a row of pixels, lossless vs. lossy (fewer shades), and why data without repeats can grow' },
  'data-lab': { title: 'Data lab', subjects: ['computer science principles'], about: 'a messy survey: clean entries, drop incomplete and invalid rows, filter by grade, and watch the chart and average change' },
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
