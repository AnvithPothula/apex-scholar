/**
 * Per-route title, description and canonical for the app's public routes.
 *
 * Every SPA route served `build/index.html`, whose head hardcodes
 * `<link rel="canonical" href="https://apex-scholar.com/">`. Nine indexed-able
 * URLs therefore told Google "I am really the homepage", so Google consolidated
 * all nine into `/` and indexed one page instead of nine. Search Console on
 * 2026-09-17: **2 indexed, 12 not**, impressions flat at ~5/day since June.
 *
 * `useDocumentMeta` already did this job correctly and had exactly one caller
 * (ScoreCalculator). This is the table that gives it the rest.
 *
 * Titles are kept at or under 65 characters, the point where Google starts
 * truncating in the SERP — same rule `pageMeta.test.js` enforces for the
 * calculator pages.
 *
 * Score-calculator paths are deliberately absent: ScoreCalculator.jsx sets its
 * own per-subject meta and must stay the single writer for those, or the two
 * would race on every navigation.
 */
export const ROUTE_META = {
  '/': {
    // Must match the <title> and description in public/index.html (the
    // homepage is served from that file, not a prerendered one). Shortened from
    // 71 characters, past where Google cuts a title off, in December 2026.
    title: 'Free AP Exam Prep: AI Tutors & Practice Tests | Apex Scholar',
    description:
      'Free AP prep for 43 courses: an AI tutor per subject, practice tests in the exam format, and an FRQ grader that uses official scoring guidelines.',
  },
  '/study/timelines/ap-us-history': {
    title: 'AP U.S. History Timeline, Every Key Event by Theme — Apex Scholar',
    description:
      'Free interactive APUSH timeline: over 560 dated events from before 1491 to today, by period and course theme, with a short study note for any event.',
  },
  '/study/timelines/ap-world-history-modern': {
    title: 'AP World History Timeline by Unit and Theme | Apex Scholar',
    description:
      'Free interactive AP World History timeline: over 300 dated events from before 1200 to today, by unit and course theme, with a short study note for any event.',
  },
  '/study/timelines/ap-european-history': {
    title: 'AP European History Timeline by Unit | Apex Scholar',
    description:
      'Free interactive AP Euro timeline: over 300 dated events from the Renaissance to today, by unit and course theme, with a short study note for any event.',
  },
  '/study': {
    title: 'Learn: Free AP Unit Lessons and Timelines — Apex Scholar',
    description:
      'Free AP unit lessons for 39 courses: flashcards, worked steps, simulations and a checkpoint after every topic, plus APUSH, World and Euro timelines.',
  },
  '/study/ap-biology': {
    title: 'AP Biology Lessons by Unit — Apex Scholar',
    description:
      'Free AP Biology unit study packs, from cells and energy to heredity and gene expression, with simulations and checkpoints that save your progress.',
  },
  '/study/ap-calculus-ab': {
    title: 'AP Calculus AB Lessons by Unit — Apex Scholar',
    description:
      'Free AP Calculus AB unit study packs: limits, derivatives, integrals and differential equations, with worked steps, graphs and checkpoints that adapt to you.',
  },
  '/study/ap-psychology': {
    title: 'AP Psychology Lessons by Unit — Apex Scholar',
    description:
      'Free AP Psychology study packs for all five units, from the brain to treatment, with simulations, sorting practice and checkpoints that adapt to you.',
  },
  '/study/ap-biology/unit-1': {
    title: 'AP Biology Unit 1: Chemistry of Life — Free Study Pack',
    description:
      'Water, elements of life, macromolecules, carbohydrates, lipids, nucleic acids and proteins: short lessons, flashcards, simulations and checkpoints. Free.',
  },
  '/study/ap-calculus-ab/unit-1': {
    title: 'AP Calculus AB Unit 1: Limits and Continuity — Study Pack',
    description:
      'Limits from graphs, tables and algebra, the squeeze theorem, continuity, asymptotes and the IVT: worked steps, interactive graphs and checkpoints. Free.',
  },
  '/study/ap-psychology/unit-1': {
    title: 'AP Psychology Unit 1: Biological Bases — Study Pack',
    description:
      'Heredity, the nervous system, neurons and neurotransmitters, the brain, sleep and sensation: flashcards, a neuron simulation and scenario checkpoints. Free.',
  },
  '/study/ap-biology/unit-2': {
    title: 'AP Biology Unit 2: Cells — Free Study Pack',
    description:
      'Organelles, cell size and SA:V, the fluid mosaic membrane, transport, tonicity and water potential, and endosymbiosis: lessons, simulations and checkpoints.',
  },
  '/study/ap-calculus-ab/unit-2': {
    title: 'AP Calculus AB Unit 2: Derivatives — Study Pack',
    description:
      'The derivative definition, tangent lines, estimating from tables, differentiability, power, product and quotient rules, and trig derivatives. Free.',
  },
  '/study/ap-calculus-bc': {
    title: 'AP Calculus BC Lessons by Unit — Apex Scholar',
    description:
      'Free AP Calculus BC unit study packs: limits, derivatives, integrals, polar functions and infinite series, with worked steps, simulations and checkpoints.',
  },
  '/study/ap-calculus-bc/unit-1': {
    title: 'AP Calculus BC Unit 1: Limits and Continuity — Study Pack',
    description:
      'Limits from graphs, tables and algebra, the squeeze theorem, continuity, asymptotes and the IVT for AP Calculus BC: worked steps and checkpoints. Free.',
  },
  '/study/ap-psychology/unit-2': {
    title: 'AP Psychology Unit 2: Cognition — Study Pack',
    description:
      'Perception, heuristics and decisions, memory encoding, storage, retrieval and forgetting, and intelligence testing, with a live memory experiment. Free.',
  },
  '/study/ap-physics-1': {
    title: 'AP Physics 1: Algebra-Based Lessons by Unit — Apex Scholar',
    description:
      'Free AP Physics 1 study packs by unit: motion, forces, energy, momentum and rotation, with worked steps, simulations and checkpoints that save your progress.',
  },
  '/study/ap-physics-1/unit-1': {
    title: 'AP Physics 1: Algebra-Based Unit 1: Kinematics — Free Study Pack',
    description:
      'Vectors, displacement, velocity and acceleration, motion graphs, the kinematic equations, relative motion and projectiles, with a projectile launcher. Free.',
  },
  '/study/ap-environmental-science': {
    title: 'AP Environmental Science Lessons by Unit — Apex Scholar',
    description:
      'Free AP Environmental Science unit study packs: ecosystems, populations, Earth systems, land use and energy, with simulations and saved progress.',
  },
  '/study/ap-environmental-science/unit-1': {
    title: 'APES Unit 1: The Living World: Ecosystems — Study Pack',
    description:
      'Species interactions, biomes, the carbon, nitrogen, phosphorus and water cycles, productivity and the 10% rule, with an energy pyramid simulation. Free.',
  },
  '/study/ap-human-geography': {
    title: 'AP Human Geography Lessons by Unit — Apex Scholar',
    description:
      'Free AP Human Geography unit study packs: maps, population, culture, politics, farming and cities, with simulations and checkpoints that save your progress.',
  },
  '/study/ap-human-geography/unit-1': {
    title: 'AP Human Geography Unit 1: Thinking Geographically — Study Pack',
    description:
      'Map types and projections, geographic data and GIS, spatial concepts, possibilism, scales of analysis and regions, with a map distortion simulation. Free.',
  },
  '/study/ap-chemistry': {
    title: 'AP Chemistry Lessons by Unit — Apex Scholar',
    description:
      'Free AP Chemistry unit study packs: atomic structure, bonding, gases, reactions, kinetics, heat and equilibrium, with worked steps, simulations and checkpoints.',
  },
  '/study/ap-chemistry/unit-1': {
    title: 'AP Chemistry Unit 1: Atomic Structure and Properties — Study Pack',
    description:
      'Moles, mass spectra, empirical formulas, electron configurations, photoelectron spectroscopy and periodic trends, with a PES simulation. Free.',
  },
  '/study/ap-statistics': {
    title: 'AP Statistics Lessons by Unit — Apex Scholar',
    description:
      'Free AP Statistics study packs for the revised 2026 course: data, probability, proportions and means, with simulations and checkpoints that save.',
  },
  '/study/ap-statistics/unit-1': {
    title: 'AP Statistics Unit 1: Exploring Data and Sampling — Study Pack',
    description:
      'Variables, graphs, summary statistics, outliers, z-scores, sampling, bias and experimental design for the 2026 AP Statistics course, with a simulation. Free.',
  },
  '/study/ap-precalculus': {
    title: 'AP Precalculus Lessons by Unit — Apex Scholar',
    description:
      'Free AP Precalculus study packs for all four units, from polynomials to polar graphs, with worked steps, simulations and checkpoints that adapt to you.',
  },
  '/study/ap-precalculus/unit-1': {
    title: 'AP Precalculus Unit 1: Polynomial and Rational Functions — Pack',
    description:
      'Rates of change, polynomial zeros and end behavior, rational asymptotes and holes, transformations and modeling, with interactive graphs. Free.',
  },
  '/study/ap-physics-2': {
    title: 'AP Physics 2: Algebra-Based Lessons by Unit — Apex Scholar',
    description:
      'Free AP Physics 2: Algebra-Based unit study packs: thermodynamics, electricity, circuits, magnetism and optics, with worked steps, simulations and checkpoints.',
  },
  '/study/ap-physics-2/unit-9': {
    title: 'AP Physics 2: Algebra-Based Unit 9: Thermodynamics',
    description:
      'Kinetic theory, the ideal gas law, heat transfer, the first law and PV diagrams, specific heat, conduction and entropy, with a PV simulation. Free.',
  },
  '/study/ap-physics-c-mechanics': {
    title: 'AP Physics C: Mechanics Lessons by Unit — Apex Scholar',
    description:
      'Free AP Physics C: Mechanics unit study packs: calculus-based motion, forces, energy, momentum and rotation, with worked steps, simulations and checkpoints.',
  },
  '/study/ap-physics-c-mechanics/unit-1': {
    title: 'AP Physics C: Mechanics Unit 1: Kinematics — Study Pack',
    description:
      'Calculus-based kinematics: unit vectors, derivatives and integrals of motion, graphs, relative motion and projectiles, with interactive simulations. Free.',
  },
  '/study/ap-physics-c-electricity-and-magnetism': {
    title: 'AP Physics C: Electricity and Magnetism Lessons by Unit',
    description:
      'Free AP Physics C: Electricity and Magnetism study packs: Gauss’s law, potential, circuits and magnetic fields, with worked steps, simulations and checkpoints.',
  },
  '/study/ap-physics-c-electricity-and-magnetism/unit-8': {
    title: 'AP Physics C: E&M Unit 8: Charges, Fields and Gauss’s Law — Pack',
    description:
      'Coulomb’s law, charging, electric fields, fields of charge distributions by integration, flux and Gauss’s law, with a field map simulation. Free.',
  },
  '/study/ap-macroeconomics': {
    title: 'AP Macroeconomics Lessons by Unit — Apex Scholar',
    description:
      'Free AP Macroeconomics unit study packs: GDP and inflation, AD–AS, banking, monetary policy and long-run growth, with graphs, simulations and checkpoints.',
  },
  '/study/ap-macroeconomics/unit-1': {
    title: 'AP Macroeconomics Unit 1: Basic Economic Concepts — Study Pack',
    description:
      'Scarcity, opportunity cost and the PPC, comparative advantage and terms of trade, supply, demand and equilibrium, with a PPC simulation. Free.',
  },
  '/study/ap-microeconomics': {
    title: 'AP Microeconomics Lessons by Unit — Apex Scholar',
    description:
      'Free AP Microeconomics study packs for all six units, from scarcity to market failure, with simulations and checkpoints that adapt to you.',
  },
  '/study/ap-microeconomics/unit-1': {
    title: 'AP Microeconomics Unit 1: Basic Economic Concepts — Study Pack',
    description:
      'Scarcity, economic systems, the PPC, comparative advantage, cost-benefit analysis, marginal analysis and MU per dollar, with a PPC simulation. Free.',
  },
  '/study/ap-us-history': {
    title: 'AP U.S. History Study Packs by Period — Apex Scholar',
    description:
      'Free AP U.S. History study packs for all nine periods, from 1491 to today, with simulations, timeline activities and checkpoints that save your progress and adapt.',
  },
  '/study/ap-us-history/unit-1': {
    title: 'AP U.S. History Period 1 (1491–1607) — Study Pack',
    description:
      'Native societies before contact, European exploration, the Columbian Exchange, encomienda and caste, and cultural interactions, with a timeline activity. Free.',
  },
  '/study/ap-world-history-modern': {
    title: 'AP World History: Modern Lessons by Unit — Apex Scholar',
    description:
      'Free AP World History: Modern study packs for all nine units: from the Global Tapestry and trade networks to the Cold War and globalization, with simulations.',
  },
  '/study/ap-world-history-modern/unit-1': {
    title: 'AP World History: Modern Unit 1: The Global Tapestry — Study Pack',
    description:
      'Song China, Dar al-Islam, South and Southeast Asia, the Americas, Africa and Europe from c. 1200 to 1450, with flashcards and a timeline. Free.',
  },
  '/study/ap-european-history': {
    title: 'AP European History Lessons by Unit — Apex Scholar',
    description:
      'Free AP European History unit study packs, from the Renaissance and Reformation to industry, nationalism and empire, with simulations, timelines and checkpoints.',
  },
  '/study/ap-european-history/unit-1': {
    title: 'AP Euro Unit 1: Renaissance and Exploration — Study Pack',
    description:
      'Italian and Northern Renaissance, printing, new monarchies, exploration, the Columbian Exchange, the slave trade and the Commercial Revolution. Free.',
  },
  '/study/ap-us-government-and-politics': {
    title: 'AP U.S. Government and Politics Lessons by Unit — Apex Scholar',
    description:
      'Free AP U.S. Government and Politics unit study packs: foundations, branches, civil liberties and rights, and ideologies, with checkpoints.',
  },
  '/study/ap-us-government-and-politics/unit-1': {
    title: 'AP Gov Unit 1: Foundations of American Democracy — Study Pack',
    description:
      'Democratic ideals, the Articles, ratification compromises, Federalist 10 and 51, Brutus 1, federalism, McCulloch and Lopez, with activities. Free.',
  },
  '/study/ap-comparative-government-and-politics': {
    title: 'AP Comparative Government and Politics Lessons by Unit',
    description:
      'Free AP Comparative Government and Politics study packs: political systems, institutions, culture, parties and elections, with simulations and checkpoints.',
  },
  '/study/ap-comparative-government-and-politics/unit-1': {
    title: 'AP Comp Gov Unit 1: Political Systems and Regimes — Study Pack',
    description:
      'Data and methods, states vs. regimes, democracy vs. authoritarianism, democratization, legitimacy and stability across the six course countries. Free.',
  },
  '/study/ap-computer-science-a': {
    title: 'AP Computer Science A Lessons by Unit — Apex Scholar',
    description:
      'Free AP Computer Science A unit study packs: objects, loops and writing classes, with live Java labs and checkpoints that save your progress.',
  },
  '/study/ap-computer-science-a/unit-1': {
    title: 'AP CSA Unit 1: Using Objects and Methods — Study Pack',
    description:
      'Java types, int vs. double arithmetic, casting and overflow, methods, the Math class, objects and String methods, with two live Java labs. Free.',
  },
  '/study/ap-computer-science-principles': {
    title: 'AP Computer Science Principles Study Packs — Apex Scholar',
    description:
      'Free AP Computer Science Principles study packs by Big Idea: data, algorithms and networks, with a pseudocode stepper and checkpoints that save.',
  },
  '/study/ap-computer-science-principles/unit-1': {
    title: 'AP CSP Big Idea 1: Creative Development — Study Pack',
    description:
      'Collaboration, program purpose, inputs, events and outputs, iterative and incremental development, documentation, and finding errors with tests. Free.',
  },
  '/study/ap-english-language-and-composition': {
    title: 'AP English Language and Composition Lessons by Unit',
    description:
      'Free AP English Language and Composition unit study packs: the rhetorical situation, claims and evidence, with activities and saved progress.',
  },
  '/study/ap-english-language-and-composition/unit-1': {
    title: 'AP English Language and Composition Unit 1: Rhetorical Situation',
    description:
      'Exigence, purpose, audience and context, claims vs. facts, types of evidence, and embedding quotes in a claim-and-evidence paragraph. Free.',
  },
  '/study/ap-english-literature-and-composition': {
    title: 'AP English Literature and Composition Lessons by Unit',
    description:
      'Free AP English Literature and Composition unit study packs: short fiction, poetry and longer works, with activities and checkpoints that adapt to you.',
  },
  '/study/ap-english-literature-and-composition/unit-1': {
    title: 'AP English Literature and Composition Unit 1: Short Fiction I',
    description:
      'Character, setting, plot, narrator and point of view, and claim-and-evidence paragraphs, taught through Chopin and Poe, with activities. Free.',
  },
  '/study/ap-cybersecurity': {
    title: 'AP Cybersecurity Lessons by Unit — Apex Scholar',
    description:
      'Free AP Cybersecurity unit study packs: security basics, securing spaces, networks and devices, with simulations and checkpoints that save progress.',
  },
  '/study/ap-cybersecurity/unit-1': {
    title: 'AP Cybersecurity Unit 1: Introduction to Security — Study Pack',
    description:
      'Social engineering, password attacks and MFA, public Wi-Fi risks, AI-powered attacks and AI in defense, with a password search-space sim. Free.',
  },
  '/study/ap-business-with-personal-finance': {
    title: 'AP Business with Personal Finance Study Packs — Apex Scholar',
    description:
      'Free AP Business with Personal Finance unit study packs: new ideas, marketing, saving, borrowing and accounting, with simulations and saved progress.',
  },
  '/study/ap-business-with-personal-finance/unit-1': {
    title: 'AP Business with Personal Finance Unit 1 — Study Pack',
    description:
      'Value creation and capture, markets and competitive advantage, PESTEL, design thinking and MVPs, ethics, business types and supply chains. Free.',
  },
  '/study/ap-art-history': {
    title: 'AP Art History Lessons by Unit — Apex Scholar',
    description:
      'Free AP Art History unit study packs: required works from prehistory to 1980 CE in Europe, the Americas and Africa, with simulations, sorts and checkpoints.',
  },
  '/study/ap-art-history/unit-1': {
    title: 'AP Art History Unit 1: Global Prehistory — Study Pack',
    description:
      'Prehistoric art worldwide: culture, materials and theories, with all eleven required works from the Apollo 11 stones to Stonehenge. Free.',
  },
  '/study/ap-music-theory': {
    title: 'AP Music Theory Lessons by Unit — Apex Scholar',
    description:
      'Free AP Music Theory unit study packs: scales, keys, rhythm, chords, voice leading and cadences, with playable labs, ear training and checkpoints.',
  },
  '/study/ap-music-theory/unit-1': {
    title: 'AP Music Theory Unit 1: Music Fundamentals I — Study Pack',
    description:
      'Clefs, rhythm values, half and whole steps, major scales, key signatures, meter and time signatures, tempo and dynamics, with audio sims. Free.',
  },
  '/study/ap-latin': {
    title: 'AP Latin Lessons by Unit — Apex Scholar',
    description:
      'Free AP Latin unit study packs: Pliny’s letters and Vergil’s Aeneid, with grammar, scansion and sentence practice, short essays and checkpoints.',
  },
  '/study/ap-latin/unit-1': {
    title: 'AP Latin Unit 1: Latin Prose Grammar Review — Study Pack',
    description:
      'Cases and their uses, verb tenses and voice, pronouns, adjectives, participles, subjunctive and imperative, and citing Latin evidence. Free.',
  },
  '/study/ap-african-american-studies': {
    title: 'AP African American Studies Study Packs — Apex Scholar',
    description:
      'Free AP African American Studies study packs: the African diaspora, resistance to slavery, the practice of freedom, and civil rights to today, with real data.',
  },
  '/study/ap-african-american-studies/unit-1': {
    title: 'AP African American Studies Unit 1: Origins — Study Pack',
    description:
      'The field, Africa’s geography, the Bantu expansion, Nubia, Aksum, Nok, Ghana, Mali, Songhai, Great Zimbabwe, Kongo, Queens Idia and Njinga. Free.',
  },
  '/study/ap-spanish-language-and-culture': {
    title: 'AP Spanish Language and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP Spanish Language study packs on families, language and identity, art, science and technology, and contemporary life, with practice checkpoints.',
  },
  '/study/ap-spanish-language-and-culture/unit-1': {
    title: 'AP Spanish Unit 1: Families and Communities — Study Pack',
    description:
      'Spanish family and community vocabulary, reading articles and charts, Project Presentation and Q&A strategies, and cultural practices. Free.',
  },
  '/study/ap-french-language-and-culture': {
    title: 'AP French Language and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP French Language study packs on families, language and identity, art, science and technology, and contemporary life, with practice checkpoints.',
  },
  '/study/ap-french-language-and-culture/unit-1': {
    title: 'AP French Language and Culture Unit 1: Families and Communities',
    description:
      'French family and community vocabulary, reading articles and charts, Project Presentation and Q&A strategies, and cultural practices. Free.',
  },
  '/study/ap-german-language-and-culture': {
    title: 'AP German Language and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP German Language study packs on families, language and identity, art, science and technology, and contemporary life, with practice checkpoints.',
  },
  '/study/ap-german-language-and-culture/unit-1': {
    title: 'AP German Language and Culture Unit 1: Families and Communities',
    description:
      'German family and community vocabulary, reading articles and charts, Project Presentation and Q&A strategies, and cultural practices. Free.',
  },
  '/study/ap-italian-language-and-culture': {
    title: 'AP Italian Language and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP Italian Language study packs on families, language and identity, art, science and technology, and contemporary life, with practice checkpoints.',
  },
  '/study/ap-italian-language-and-culture/unit-1': {
    title: 'AP Italian Language and Culture Unit 1: Families and Communities',
    description:
      'Italian family and community vocabulary, reading articles and charts, Project Presentation and Q&A strategies, and cultural practices. Free.',
  },
  '/study/ap-japanese-language-and-culture': {
    title: 'AP Japanese Language and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP Japanese Language study packs on families, language and identity, art, science and technology, and contemporary life, with practice checkpoints.',
  },
  '/study/ap-japanese-language-and-culture/unit-1': {
    title: 'AP Japanese Language and Culture Unit 1: Families and Communities',
    description:
      'Japanese family and community vocabulary, reading articles and charts, Project Presentation and Q&A strategies, and cultural practices. Free.',
  },
  '/study/ap-chinese-language-and-culture': {
    title: 'AP Chinese Language and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP Chinese Language study packs on families, language and identity, art, science and technology, and contemporary life, with practice checkpoints.',
  },
  '/study/ap-chinese-language-and-culture/unit-1': {
    title: 'AP Chinese Language and Culture Unit 1: Families and Communities',
    description:
      'Chinese family and community vocabulary, reading articles and charts, Project Presentation and Q&A strategies, and cultural practices. Free.',
  },
  '/study/ap-spanish-literature-and-culture': {
    title: 'AP Spanish Literature and Culture Lessons by Unit — Apex Scholar',
    description:
      'Free AP Spanish Literature and Culture unit study packs: required works from the Middle Ages to the 20th century, with literary terms, scansion and checkpoints.',
  },
  '/study/ap-spanish-literature-and-culture/unit-1': {
    title: 'AP Spanish Literature and Culture Unit 1: La época medieval',
    description:
      'El conde Lucanor (Exemplo XXXV) and the Romance de la pérdida de Alhama: context, themes, literary terms and essay practice. Free.',
  },
  '/study/ap-seminar': {
    title: 'AP Seminar Study Packs by Big Idea — Apex Scholar',
    description:
      'Free AP Seminar study packs by Big Idea: Question and Explore, with a database search sandbox, sorting activities and saved progress.',
  },
  '/study/ap-seminar/unit-1': {
    title: 'AP Seminar Big Idea 1: Question and Explore — Study Pack',
    description:
      'Contextualizing issues, research questions, prior knowledge, Boolean searching, primary vs. secondary sources and source credibility. Free.',
  },
  '/study/ap-research': {
    title: 'AP Research Study Packs by Big Idea — Apex Scholar',
    description:
      'Free AP Research study packs by Big Idea: Question and Explore, with a database search sandbox, a methods sort and checkpoints that save progress.',
  },
  '/study/ap-research/unit-1': {
    title: 'AP Research Big Idea 1: Question and Explore — Study Pack',
    description:
      'Topic and purpose, refining a research question, sources and credibility, methods, sampling, coding, perseverance and IRB ethics. Free.',
  },
  '/study/ap-us-history/unit-2': {
    title: 'AP U.S. History Period 2 (1607–1754) — Study Pack',
    description:
      'European empires compared, the British colonial regions, Atlantic trade and mercantilism, Native alliances and wars, slavery, and the Great Awakening. Free.',
  },
  '/study/ap-us-government-and-politics/unit-2': {
    title: 'AP Gov Unit 2: Interactions Among Branches — Study Pack',
    description:
      'Congress, the presidency, the courts and the bureaucracy: Federalist 70 and 78, Marbury, Baker v. Carr, Shaw v. Reno, checks and oversight. Free.',
  },
  '/study/ap-world-history-modern/unit-2': {
    title: 'AP World History: Modern Unit 2: Networks of Exchange',
    description:
      'The Silk Roads, the Mongol Empire, Indian Ocean and trans-Saharan trade, travelers, and the Black Death, with a timeline and a three-network sort. Free.',
  },
  '/study/ap-english-language-and-composition/unit-2': {
    title: 'AP Lang Unit 2: Audience, Appeals, Evidence, Thesis — Study Pack',
    description:
      'Writing for an audience\'s values, ethos, pathos and logos, what evidence is for, when it\'s sufficient, and defensible thesis statements, with three sorts. Free.',
  },
  '/study/ap-precalculus/unit-2': {
    title: 'AP Precalculus Unit 2: Exponential and Log Functions — Study Pack',
    description:
      'Sequences, exponential functions and models, residuals, composition, inverses, logarithms, log equations and semi-log plots, with interactive graphs. Free.',
  },
  '/study/ap-physics-1/unit-2': {
    title: 'AP Physics 1: Algebra-Based Unit 2: Forces and Newton\'s Laws',
    description:
      'Systems, free-body diagrams, Newton\'s three laws, gravity and apparent weight, friction on an incline simulation, springs and circular motion. Free.',
  },
  '/study/ap-chemistry/unit-2': {
    title: 'AP Chemistry Unit 2: Compound Structure — Study Pack',
    description:
      'Bond types and electronegativity, potential energy curves, ionic solids, metals and alloys, Lewis diagrams, resonance, formal charge, VSEPR simulation. Free.',
  },
  '/study/ap-environmental-science/unit-2': {
    title: 'APES Unit 2: The Living World: Biodiversity — Study Pack',
    description:
      'Genetic, species and habitat diversity, ecosystem services, island biogeography with a graph, tolerance, disruptions, adaptation and succession. Free.',
  },
  '/study/ap-statistics/unit-2': {
    title: 'AP Statistics Unit 2: Probability and Distributions — Study Pack',
    description:
      'Two-way tables, probability rules, random variables, binomial and normal distributions, and the central limit theorem, with simulations. Free.',
  },
  '/study/ap-human-geography/unit-2': {
    title: 'AP Human Geography Unit 2: Population and Migration — Study Pack',
    description:
      'Density methods, population pyramids, the demographic transition with a simulation, Malthus, population policies, aging and migration. Free.',
  },
  '/study/ap-macroeconomics/unit-2': {
    title: 'AP Macroeconomics Unit 2: Indicators and Business Cycle — Pack',
    description:
      'GDP and its limits, unemployment with a labor-market simulation, CPI and inflation, real vs. nominal GDP, and the business cycle. Free.',
  },
  '/study/ap-microeconomics/unit-2': {
    title: 'AP Micro Unit 2: Supply, Demand and Elasticity Study Guide',
    description:
      'Free AP Microeconomics Unit 2 review: demand, supply, elasticity, consumer and producer surplus, price controls, taxes, tariffs, with a market simulation.',
  },
  '/study/ap-computer-science-a/unit-2': {
    title: 'AP CSA Unit 2: Selection and Iteration — Study Pack',
    description:
      'if and else-if, Boolean logic and De Morgan\'s law, while and for loops, digit and string algorithms, nested loops, with a loop tracer. Free.',
  },
  '/study/ap-computer-science-principles/unit-2': {
    title: 'AP CSP Big Idea 2: Data — Study Pack',
    description:
      'Binary numbers, overflow, sampling, lossless and lossy compression, metadata, and cleaning and filtering data, with four simulations. Free.',
  },
  '/study/ap-english-literature-and-composition/unit-2': {
    title: 'AP Lit Unit 2: Poetry I — Study Pack',
    description:
      'Speakers, line and stanza breaks, shifts, word choice, simile and metaphor, and claims, with two interactive poetry sims. Free.',
  },
  '/study/ap-english-language-and-composition/unit-3': {
    title: 'AP Lang Unit 3: Commentary and Line of Reasoning',
    description:
      'Free AP English Language Unit 3 study pack: commentary, synthesis, line of reasoning and methods of development, with a body-paragraph builder and practice questions.',
  },
  '/study/ap-english-language-and-composition/unit-4': {
    title: 'AP Lang Unit 4: Introductions, Conclusions, Thesis Previews',
    description:
      'Free AP English Language Unit 4 study pack: write introductions and conclusions for your audience, preview a thesis, and use comparison-contrast and definition.',
  },
  '/study/ap-english-language-and-composition/unit-5': {
    title: 'AP Lang Unit 5: Coherence, Transitions, and Word Choice',
    description:
      'Free AP English Language Unit 5 study pack: body paragraphs, cohesive devices, transitions, connotation and precise word choice, with two interactive labs.',
  },
  '/study/ap-us-history/unit-3': {
    title: 'APUSH Unit 3: Period 3, 1754–1800 (Revolution to Constitution)',
    description:
      'Study APUSH Unit 3: the Seven Years\' War, taxation, the Revolution, the Articles, the Constitution and the 1790s, with checkpoints and a simulation.',
  },
  '/study/ap-biology/unit-3': {
    title: 'AP Bio Unit 3: Cellular Energetics (Enzymes, Photosynthesis)',
    description:
      'Study AP Biology Unit 3: enzymes, inhibitors, cellular energy, photosynthesis and cellular respiration, with two simulations and checkpoints.',
  },
  '/study/ap-psychology/unit-3': {
    title: 'AP Psych Unit 3: Development and Learning',
    description:
      'Study AP Psychology Unit 3: Piaget, Erikson, attachment, language, classical and operant conditioning, with two simulations.',
  },
  '/study/ap-calculus-ab/unit-3': {
    title: 'AP Calc AB Unit 3: Chain Rule, Implicit and Inverse Derivatives',
    description:
      'Study AP Calculus AB Unit 3: the chain rule, implicit differentiation, inverse and inverse trig derivatives, and higher-order derivatives, with two simulations.',
  },
  '/study/ap-world-history-modern/unit-3': {
    title: 'AP World History Unit 3: Land-Based Empires, 1450–1750',
    description:
      'Free AP World History Unit 3 review: Ottoman, Safavid, Mughal and Qing expansion, how rulers held power, tax systems, and the religious splits of 1450–1750.',
  },
  '/study/ap-us-government-and-politics/unit-3': {
    title: 'AP Gov Unit 3: Civil Liberties and Civil Rights Review',
    description:
      'Free AP Gov Unit 3 review: the Bill of Rights, speech and religion, selective incorporation, rights of the accused, privacy, and the eight required Supreme Court cases.',
  },
  '/study/ap-chemistry/unit-3': {
    title: 'AP Chemistry Unit 3: IMFs, Gases and Solutions Study Guide',
    description:
      'Free AP Chemistry Unit 3 review: intermolecular forces, PV = nRT, kinetic molecular theory, real gases, solutions, chromatography and Beer–Lambert, with simulations.',
  },
  '/study/ap-statistics/unit-3': {
    title: 'AP Statistics Unit 3: Inference for Proportions Study Guide',
    description:
      'Confidence intervals and significance tests for one and two proportions, Type I and II errors, power, and chi-square tests, with simulations and worked examples.',
  },
  '/study/ap-physics-1/unit-3': {
    title: 'AP Physics 1 Unit 3: Work, Energy & Power Study Pack',
    description:
      'Free AP Physics 1 Unit 3 review: kinetic energy, work, potential energy, conservation of energy and power, with an energy-track simulation and practice questions.',
  },
  '/study/ap-microeconomics/unit-3': {
    title: 'AP Micro Unit 3: Production, Cost and Perfect Competition',
    description:
      'Production functions, cost curves, profit maximization, shutdown and long-run entry, and perfect competition, with a cost-curve simulation and practice questions.',
  },
  '/study/ap-microeconomics/unit-4': {
    title: 'AP Micro Unit 4: Monopoly, Oligopoly and Game Theory',
    description:
      'Monopoly graphs, price discrimination, monopolistic competition and game theory payoff matrices, with market-power and game simulations and practice questions.',
  },
  '/study/ap-microeconomics/unit-5': {
    title: 'AP Micro Unit 5: Factor Markets, MRP and Monopsony',
    description:
      'Labor demand and supply, marginal revenue product, the MRP = MFC hiring rule, the least-cost input rule and monopsony, with a labor-market simulation.',
  },
  '/study/ap-precalculus/unit-3': {
    title: 'AP Precalc Unit 3: Trig and Polar Functions',
    description:
      'The unit circle, sinusoidal models, tangent and inverse trig, identities, polar coordinates and polar graphs, with a unit circle and a polar graph simulation.',
  },
  '/study/ap-calculus-bc/unit-2': {
    title: 'AP Calculus BC Unit 2: Derivatives — Study Pack',
    description:
      'The limit definition of the derivative, tangent lines, differentiability, and the power, product, quotient and trig rules for AP Calculus BC. Free.',
  },
  '/study/ap-calculus-bc/unit-3': {
    title: 'AP Calculus BC Unit 3: Chain Rule and Implicit — Study Pack',
    description:
      'The chain rule, implicit differentiation, derivatives of inverse and inverse trig functions, and higher-order derivatives for AP Calculus BC. Free.',
  },
  '/study/ap-calculus-bc/unit-4': {
    title: 'AP Calculus BC Unit 4: Motion and Related Rates — Study Pack',
    description:
      'Straight-line motion, related rates, tangent line estimates and L’Hospital’s Rule for AP Calculus BC, with three simulations and worked steps. Free.',
  },
  '/study/ap-calculus-bc/unit-9': {
    title: 'AP Calculus BC Unit 9: Parametric, Polar, Vectors — Study Pack',
    description:
      'Parametric and second derivatives, arc length, vector-valued functions, motion in the plane, polar slopes and polar area, with two simulations. Free.',
  },
  '/study/ap-calculus-bc/unit-10': {
    title: 'AP Calculus BC Unit 10: Sequences and Series — Study Pack',
    description:
      'Convergence tests, error bounds, Taylor polynomials, power series and the Maclaurin series to memorize, with worked steps and a simulation. Free.',
  },
  '/study/ap-calculus-ab/unit-4': {
    title: 'AP Calculus AB Unit 4: Motion and Related Rates — Study Pack',
    description:
      'Straight-line motion, related rates, tangent line estimates and L’Hospital’s Rule for AP Calculus AB, with three simulations and worked steps. Free.',
  },
  '/study/ap-english-literature-and-composition/unit-3': {
    title: 'AP Lit Unit 3: Longer Fiction or Drama I — Study Pack',
    description:
      'Character change, motives, setting, conflict, thesis and line of reasoning, taught through A Doll\'s House, with a free essay planner for Question 3.',
  },
  '/study/ap-computer-science-principles/unit-3': {
    title: 'AP CSP Big Idea 3: Algorithms and Programming — Study Pack',
    description:
      'Free AP CSP Big Idea 3 study pack: step through exam pseudocode line by line, race linear and binary search, and practice loops, lists and procedures.',
  },
  '/study/ap-business-with-personal-finance/unit-2': {
    title: 'AP Business with Personal Finance Unit 2 — Study Pack',
    description:
      'Target customers, principles of influence, market research, product life cycle, pricing, channels and promotion, with five simulations. Free.',
  },
  '/study/ap-business-with-personal-finance/unit-3': {
    title: 'AP Business with Personal Finance Unit 3 — Study Pack',
    description:
      'Saving, credit and debt, then break-even, income statements, balance sheets, cash flow and ethics, with six simulations and checkpoints. Free.',
  },
  '/study/ap-calculus-ab/unit-5': {
    title: 'AP Calculus AB Unit 5: Extrema and Optimization — Study Pack',
    description:
      'Mean Value Theorem, extrema, concavity, curve sketching and optimization for AP Calculus AB, with five simulations and worked steps. Free.',
  },
  '/study/ap-calculus-bc/unit-5': {
    title: 'AP Calculus BC Unit 5: Extrema and Optimization — Study Pack',
    description:
      'Mean Value Theorem, extrema, concavity, curve sketching and optimization for AP Calculus BC, with five simulations and worked steps. Free.',
  },
  '/study/ap-biology/unit-4': {
    title: 'AP Biology Unit 4: Cell Signaling and Cell Cycle — Study Pack',
    description:
      'Cell communication, signal transduction, feedback, mitosis and cell cycle checkpoints for AP Biology, with four simulations and checkpoints. Free.',
  },
  '/study/ap-us-government-and-politics/unit-4': {
    title: 'AP Gov Unit 4: Political Ideologies and Polling — Study Pack',
    description:
      'Core values, socialization, polling, party ideologies, and economic and social policy for AP Gov, with polling and economy simulations. Free.',
  },
  '/study/ap-microeconomics/unit-6': {
    title: 'AP Micro Unit 6: Market Failure and Government — Study Pack',
    description:
      'Externalities, public goods, regulating monopolies and inequality for AP Micro, with four simulations, worked steps and checkpoints. Free.',
  },
  '/study/ap-precalculus/unit-4': {
    title: 'AP Precalc Unit 4: Parametric, Vectors, Matrices — Study Pack',
    description:
      'AP Precalculus Unit 4 isn\'t on the AP Exam, but some schools teach it: parametric functions, conics, vectors and matrices, with five simulations. Free.',
  },
  '/study/ap-us-history/unit-4': {
    title: 'APUSH Unit 4: Period 4, 1800–1848 — Study Pack',
    description:
      'Free APUSH Period 4 study pack: Jefferson to Jackson, the market revolution, reform and slavery, with two simulations, timelines and checkpoints.',
  },
  '/study/ap-world-history-modern/unit-4': {
    title: 'AP World Unit 4: Transoceanic Interconnections — Study Pack',
    description:
      'Free AP World Unit 4 study pack: exploration, the Columbian Exchange, silver, slavery and resistance, 1450–1750, with two simulations and checkpoints.',
  },
  '/study/ap-physics-1/unit-4': {
    title: 'AP Physics 1 Unit 4: Linear Momentum — Study Pack',
    description:
      'Free AP Physics 1 Unit 4 study pack: momentum, impulse, conservation and collisions, with two simulations, worked examples and checkpoints.',
  },
  '/study/ap-physics-c-mechanics/unit-2': {
    title: 'AP Physics C Mechanics Unit 2: Forces — Study Pack',
    description:
      'Free AP Physics C: Mechanics Unit 2 study pack: Newton’s laws, gravity, friction, springs, drag and circular motion, with four simulations.',
  },
  '/study/ap-statistics/unit-4': {
    title: 'AP Statistics Unit 4: Inference for Means — Study Pack',
    description:
      'Free AP Statistics Unit 4 study pack: t-intervals and t-tests for one mean, matched pairs and two groups, with simulations and practice.',
  },
  '/study/ap-computer-science-a/unit-3': {
    title: 'AP Computer Science A Unit 3: Class Creation — Study Pack',
    description:
      'Free AP Computer Science A Unit 3 study pack: constructors, methods, static and this, with a simulation that steps through Java memory.',
  },
  '/study/ap-computer-science-principles/unit-4': {
    title: 'AP CSP Big Idea 4: Networks & Parallel Computing — Study Pack',
    description:
      'Free AP CSP Big Idea 4 study pack: the Internet, packets, fault tolerance and parallel computing, with networks you can break and tasks to share out.',
  },
  '/study/ap-chemistry/unit-4': {
    title: 'AP Chemistry Unit 4: Chemical Reactions — Study Pack',
    description:
      'Free AP Chemistry Unit 4 study pack: net ionic equations, limiting reactants, titration and redox, with particle and titration simulations.',
  },
  '/study/ap-human-geography/unit-3': {
    title: 'AP Human Geography Unit 3: Culture — Study Pack',
    description:
      'Free AP Human Geography Unit 3 study pack: cultural landscapes, types of diffusion, religion and language, with a diffusion map simulation.',
  },
  '/study/ap-environmental-science/unit-3': {
    title: 'AP Environmental Science Unit 3: Populations — Study Pack',
    description:
      'Free APES Unit 3 study pack: K- and r-selected species, survivorship, overshoot, age structure and the rule of 70, with four simulations.',
  },
  '/study/ap-psychology/unit-4': {
    title: 'AP Psychology Unit 4: Social Psychology — Study Pack',
    description:
      'Free AP Psych Unit 4 study pack: attribution, conformity, defense mechanisms, the Big Five and motivation. Guess the results of three classic studies.',
  },
  '/study/ap-psychology/unit-5': {
    title: 'AP Psychology Unit 5: Mental and Physical Health — Pack',
    description:
      'Free AP Psych Unit 5 study pack: stress, positive psychology, the disorders on the exam and their treatments, with simulations and sorting practice.',
  },
  '/study/ap-chemistry/unit-5': {
    title: 'AP Chemistry Unit 5: Kinetics — Study Pack',
    description:
      'Free AP Chemistry Unit 5 study pack: rate laws, half-life, collisions, energy profiles, mechanisms and catalysts, with four simulations and worked steps.',
  },
  '/study/ap-human-geography/unit-4': {
    title: 'AP Human Geography Unit 4: Political Geography — Pack',
    description:
      'Free AP Human Geography Unit 4 study pack: states and nations, boundaries, sea zones, gerrymandering and devolution, with simulations and sorting practice.',
  },
  '/study/ap-environmental-science/unit-4': {
    title: 'APES Unit 4: Earth Systems and Resources — Study Pack',
    description:
      'Free AP Environmental Science Unit 4 study pack: plates, soil, atmosphere, winds, seasons, rain shadows and El Niño, with five simulations and checkpoints.',
  },
  '/study/ap-calculus-ab/unit-6': {
    title: 'AP Calculus AB Unit 6: Integration — Study Pack',
    description:
      'Riemann sums, the Fundamental Theorem, accumulation functions, antiderivatives and substitution for AP Calculus AB, with four simulations. Free.',
  },
  '/study/ap-calculus-bc/unit-6': {
    title: 'AP Calculus BC Unit 6: Integration — Study Pack',
    description:
      'Riemann sums, the Fundamental Theorem, substitution, integration by parts, partial fractions and improper integrals for AP Calculus BC, with five simulations. Free.',
  },
  '/study/ap-biology/unit-5': {
    title: 'AP Biology Unit 5: Heredity — Study Pack',
    description:
      'Free AP Biology Unit 5 review: meiosis, Punnett squares, pedigrees, chi-square, linked genes and map units, with four simulations and practice questions.',
  },
  '/study/ap-us-government-and-politics/unit-5': {
    title: 'AP Gov Unit 5 Review: Political Participation',
    description:
      'Free AP Gov Unit 5 study pack: voting, turnout, parties, interest groups, the Electoral College, campaign finance and media, with two simulations and quizzes.',
  },
  '/study/ap-us-history/unit-5': {
    title: 'APUSH Unit 5 Review: Civil War and Reconstruction',
    description:
      'Free APUSH Unit 5 study pack: Manifest Destiny, the road to the Civil War, the war and Reconstruction, with two simulations, timelines and quizzes.',
  },
  '/study/ap-world-history-modern/unit-5': {
    title: 'AP World Unit 5 Review: Revolutions and Industry',
    description:
      'Free AP World Unit 5 study pack: the Enlightenment, Atlantic revolutions, nationalism and the Industrial Revolution, with two simulations and quizzes.',
  },
  '/study/ap-physics-1/unit-5': {
    title: 'AP Physics 1 Unit 5 Review: Torque and Rotation',
    description:
      'Free AP Physics 1 Unit 5 study pack: rotational kinematics, torque, rotational inertia, equilibrium and Newton’s second law, with simulations and quizzes.',
  },
  '/study/ap-physics-c-mechanics/unit-3': {
    title: 'AP Physics C Mechanics Unit 3 Review: Work and Energy',
    description:
      'Free AP Physics C: Mechanics Unit 3 study pack: work as an integral, potential energy graphs, conservation of energy and power, with simulations and quizzes.',
  },
  '/study/ap-statistics/unit-5': {
    title: 'AP Statistics Unit 5 Review: Regression Analysis',
    description:
      'Free AP Statistics Unit 5 study pack: scatterplots, correlation, residuals, least-squares regression, slope and r², with simulations and quizzes.',
  },
  '/study/ap-computer-science-a/unit-4': {
    title: 'AP Computer Science A Unit 4 Review: Data Collections',
    description:
      'Free AP CSA Unit 4 study pack: arrays, ArrayList, 2D arrays, searching, sorting and recursion, with step-by-step code simulations and quizzes.',
  },
  '/study/ap-computer-science-principles/unit-5': {
    title: 'AP CSP Big Idea 5 Review: Impact of Computing',
    description:
      'Free AP Computer Science Principles Big Idea 5 study pack: digital divide, bias, privacy, encryption and safe computing, with simulations and quizzes.',
  },
  '/study/ap-chemistry/unit-6': {
    title: 'AP Chemistry Unit 6 Review: Thermochemistry',
    description:
      'Free AP Chem Unit 6 study pack: calorimetry, heating curves, enthalpy, bond energies and Hess’s law, with simulations, worked examples and quizzes.',
  },
  '/study/ap-human-geography/unit-5': {
    title: 'AP Human Geography Unit 5 Review: Agriculture',
    description:
      'Free AP HuG Unit 5 study pack: von Thünen’s model, survey methods, the Green Revolution and food debates, with simulations, sorts and quizzes.',
  },
  '/study/ap-environmental-science/unit-5': {
    title: 'AP Environmental Science Unit 5 Review: Land and Water Use',
    description:
      'Free APES Unit 5 study pack: irrigation, pest control, CAFOs, mining, urban runoff and sustainable farming, with simulations, sorts and quizzes.',
  },
  '/study/ap-business-with-personal-finance/unit-4': {
    title: 'AP Business Unit 4 Review: Management and Strategy',
    description:
      'Free AP Business with Personal Finance Unit 4 study pack: pay plans, KPIs, PACED, Porter\'s Five Forces and SWOT, with simulations and quizzes.',
  },
  '/study/ap-business-with-personal-finance/unit-5': {
    title: 'AP Business Unit 5 Review: Budgeting and Investing',
    description:
      'Free AP Business with Personal Finance Unit 5 study pack: taxes, pay stubs, insurance, fraud, mortgages and investing, with simulations and quizzes.',
  },
  '/study/ap-art-history/unit-2': {
    title: 'AP Art History Unit 2 Review: Ancient Mediterranean',
    description:
      'Free AP Art History Unit 2 study pack: all 36 works from the Near East, Egypt, Greece, Etruria and Rome, with two simulations, sorts and practice questions.',
  },
  '/study/ap-european-history/unit-2': {
    title: 'AP European History Unit 2 Review: Age of Reformation',
    description:
      'Free AP Euro Unit 2 study pack: Luther, Calvin, the wars of religion, Westphalia, the Catholic Reformation, witch trials and Baroque art, with practice questions.',
  },
  '/study/ap-music-theory/unit-2': {
    title: 'AP Music Theory Unit 2 Review: Minor Scales & Intervals',
    description:
      'Free AP Music Theory Unit 2 study pack: minor scales, relative keys, intervals, transposition, texture and rhythm, with four simulations you can hear.',
  },
  '/study/ap-spanish-literature-and-culture/unit-2': {
    title: 'AP Spanish Literature Unit 2 Review: El siglo XVI',
    description:
      'Free AP Spanish Literature Unit 2 study pack: Lazarillo de Tormes, Cortés, Visión de los vencidos and Garcilaso’s Soneto XXIII, with a syllable-counting simulation.',
  },
  '/study/ap-physics-2/unit-10': {
    title: 'AP Physics 2 Unit 10 Review: Electric Force & Potential',
    description:
      'Free AP Physics 2 Unit 10 study pack: Coulomb’s law, charging, fields, potential and capacitors, with five simulations and worked problems.',
  },
  '/study/ap-physics-c-electricity-and-magnetism/unit-9': {
    title: 'AP Physics C: E&M Unit 9 Review: Electric Potential',
    description:
      'Free AP Physics C: E&M Unit 9 review: electric potential energy, potential by integration, E = −dV/dx, equipotentials and energy conservation, with sims.',
  },
  '/study/ap-latin/unit-2': {
    title: 'AP Latin Unit 2 Review: Pliny’s Vesuvius Letters',
    description:
      'Free AP Latin Unit 2 review of Pliny’s letters 6.16 and 6.20 on Mt. Vesuvius: plot, key grammar, vocabulary, style, and practice questions.',
  },
  '/study/ap-spanish-language-and-culture/unit-2': {
    title: 'AP Spanish Language Unit 2 Review: Language & Culture',
    description:
      'Free AP Spanish Language Unit 2 review: how language and culture shape each other, audience and tone, a poem, an article with a chart, and the essay.',
  },
  '/study/ap-french-language-and-culture/unit-2': {
    title: 'AP French Language Unit 2 Review: Language & Culture',
    description:
      'Free AP French Language Unit 2 review: how language and culture shape each other, audience and tone, a La Fontaine fable, an article with a chart, and the essay.',
  },
  '/study/ap-german-language-and-culture/unit-2': {
    title: 'AP German Language Unit 2 Review: Language & Culture',
    description:
      'Free AP German Language Unit 2 review: how language and culture shape each other, audience and tone, Heine’s Lore-Ley, an article with a chart, and the essay.',
  },
  '/study/ap-italian-language-and-culture/unit-2': {
    title: 'AP Italian Language Unit 2 Review: Language & Culture',
    description:
      'Free AP Italian Language Unit 2 review: how language and culture shape each other, audience and tone, the opening of Pinocchio, an article with a chart, and the essay.',
  },
  '/study/ap-chinese-language-and-culture/unit-2': {
    title: 'AP Chinese Language Unit 2 Review: Language & Culture',
    description:
      'Free AP Chinese Language Unit 2 review: how language and culture shape each other, audience and tone, a poster, an article, story narration and the email response.',
  },
  '/study/ap-japanese-language-and-culture/unit-2': {
    title: 'AP Japanese Language Unit 2 Review: Language & Culture',
    description:
      'Free AP Japanese Language Unit 2 review: how language and culture shape each other, audience and tone, a poster, an article, story narration and the email response.',
  },
  '/study/ap-cybersecurity/unit-2': {
    title: 'AP Cybersecurity Unit 2 Review: Securing Spaces',
    description:
      'Free AP Cybersecurity Unit 2 review: adversaries, attack phases, risk assessment, security controls, defense in depth, and protecting and monitoring a building.',
  },
  '/study/ap-comparative-government-and-politics/unit-2': {
    title: 'AP Comparative Government Unit 2 Review: Institutions',
    description:
      'Free AP Comparative Government Unit 2 review: executives, legislatures, courts, term limits and removal in the six course countries, with a simulation and practice.',
  },
  '/study/ap-african-american-studies/unit-2': {
    title: 'AP African American Studies Unit 2: Freedom and Resistance',
    description:
      'The slave trade, slave codes, partus, spirituals, Fort Mose, Haiti, maroons, abolition, Tubman, the Civil War and Juneteenth, with real census data. Free.',
  },
  '/study/ap-macroeconomics/unit-3': {
    title: 'AP Macroeconomics Unit 3 Review: AD–AS and Fiscal Policy',
    description:
      'Aggregate demand and supply, multipliers, output gaps, self-adjustment, fiscal policy and automatic stabilizers, with two simulations and worked examples.',
  },
  '/study/ap-english-literature-and-composition/unit-4': {
    title: 'AP English Literature Unit 4: Short Fiction II Review',
    description:
      'Agency, antagonists, contrast, setting, narrative distance, tone and body paragraphs, taught with three classic short stories and a narrator simulation.',
  },
  '/study/ap-physics-c-mechanics/unit-4': {
    title: 'AP Physics C Mechanics Unit 4: Linear Momentum Review',
    description:
      'Calculus-based momentum: impulse as an integral, changing mass, center of mass, 2D collisions and elastic formulas, with simulations and worked steps.',
  },
  '/study/ap-art-history/unit-3': {
    title: 'AP Art History Unit 3 Review: Early Europe and Americas',
    description:
      'All 51 required works, 200–1750 CE: Byzantine, Islamic, Gothic, Renaissance, Baroque and colonial Mexico, with perspective and cathedral simulations.',
  },
  '/study/ap-european-history/unit-3': {
    title: 'AP Euro Unit 3 Review: Absolutism and Constitutionalism',
    description:
      'Louis XIV, Peter the Great, the English Civil War, the Dutch Republic, mercantilism and the balance of power, with a coalition simulation and checkpoints.',
  },
  '/study/ap-music-theory/unit-3': {
    title: 'AP Music Theory Unit 3 Review: Triads and Seventh Chords',
    description:
      'Triads, seventh chords, Roman numerals, inversions and figured bass, with a chord builder you can hear, ear training and checkpoints with explanations.',
  },
  '/study/ap-spanish-literature-and-culture/unit-3': {
    title: 'AP Spanish Literature Unit 3 Review: El siglo XVII',
    description:
      'Góngora, Quevedo, Sor Juana, Don Quijote and El burlador de Sevilla, with themes, literary terms, scansion practice and checkpoints. In Spanish with English help.',
  },
  '/study/ap-physics-2/unit-11': {
    title: 'AP Physics 2 Unit 11 Review: Electric Circuits',
    description:
      'Free AP Physics 2 Unit 11 study pack: current, resistance, power, series and parallel, Kirchhoff’s rules and RC circuits, with four simulations.',
  },
  '/study/ap-physics-c-electricity-and-magnetism/unit-10': {
    title: 'AP Physics C: E&M Unit 10 Review: Conductors & Capacitors',
    description:
      'Free AP Physics C: E&M Unit 10 study pack: conductors, shells, shared charge, capacitance derivations, energy and dielectrics, with four simulations.',
  },
  '/study/ap-latin/unit-3': {
    title: 'AP Latin Unit 3 Review: Pliny on Ghosts, Trajan, Calpurnia',
    description:
      'Free AP Latin Unit 3 study pack: Pliny 7.27, 10.5–7, 10.37, 10.90, 6.4 and 6.7, with grammar, sentence practice, context and the short essay.',
  },
  '/study/ap-spanish-language-and-culture/unit-3': {
    title: 'AP Spanish Language Unit 3 Review: Art and Creativity',
    description:
      'AP Spanish Unit 3: art vocabulary, how texts are built, Martí’s verses, a chart with audio, and the Project Presentation and Q&A.',
  },
  '/study/ap-french-language-and-culture/unit-3': {
    title: 'AP French Unit 3 Review: Art and Creativity',
    description:
      'AP French Unit 3: art vocabulary, how texts are built, a poem by Hugo, a chart with audio, and the Project Presentation and Q&A.',
  },
  '/study/ap-german-language-and-culture/unit-3': {
    title: 'AP German Unit 3 Review: Art and Creativity',
    description:
      'AP German Unit 3: art vocabulary, how texts are built, Rilke’s Der Panther, a chart with audio, and the Project Presentation and Q&A.',
  },
  '/study/ap-italian-language-and-culture/unit-3': {
    title: 'AP Italian Unit 3 Review: Art and Creativity',
    description:
      'AP Italian Unit 3: art vocabulary, how texts are built, the opening of Dante’s Inferno, a chart with audio, and the project tasks.',
  },
  '/study/ap-chinese-language-and-culture/unit-3': {
    title: 'AP Chinese Unit 3 Review: Art and Creativity',
    description:
      'AP Chinese Unit 3: art vocabulary, how texts are built, the story 画蛇添足, a chart with audio, and the Project Presentation and Q&A.',
  },
  '/study/ap-japanese-language-and-culture/unit-3': {
    title: 'AP Japanese Unit 3 Review: Art and Creativity',
    description:
      'AP Japanese Unit 3: art vocabulary, how texts are built, the folktale 鶴の恩返し, a chart with audio, and the project tasks.',
  },
  '/study/ap-cybersecurity/unit-3': {
    title: 'AP Cybersecurity Unit 3 Review: Securing Networks',
    description:
      'AP Cybersecurity Unit 3: network attacks, segmentation, firewall rules you can reorder, alert thresholds, and how to read logs.',
  },
  '/study/ap-comparative-government-and-politics/unit-3': {
    title: 'AP Comparative Government Unit 3 Review: Political Culture',
    description:
      'AP Comparative Government Unit 3: civil society, ideologies, participation, civil liberties and cleavages in six countries, with real data.',
  },
  '/study/ap-african-american-studies/unit-3': {
    title: 'AP African American Studies Unit 3 Review: Practice of Freedom',
    description:
      'AP African American Studies Unit 3: Reconstruction, Jim Crow, the Harlem Renaissance and the Great Migration, with census data and practice.',
  },
  '/study/ap-macroeconomics/unit-4': {
    title: 'AP Macroeconomics Unit 4 Review: Money and Interest Rates',
    description:
      'AP Macroeconomics Unit 4: banks, the money multiplier, the money, reserve and loanable funds markets, and monetary policy, with simulations.',
  },
  '/study/ap-art-history/unit-4': {
    title: 'AP Art History Unit 4 Review: Works 99–152 Explained',
    description:
      'AP Art History Unit 4: all 54 required works from the Rococo to Spiral Jetty, with a skyscraper simulation, sorts and checkpoints.',
  },
  '/study/ap-european-history/unit-4': {
    title: 'AP European History Unit 4 Review: Science & Enlightenment',
    description:
      'AP Euro Unit 4: Scientific Revolution, Enlightenment, population growth and enlightened absolutism, with a phases-of-Venus simulation, sorts and checkpoints.',
  },
  '/study/ap-music-theory/unit-4': {
    title: 'AP Music Theory Unit 4 Review: Voice Leading & Cadences',
    description:
      'AP Music Theory Unit 4: SATB part-writing, voice leading errors, harmonic function and cadences, with a part-writing checker and a cadence ear trainer.',
  },
  '/study/ap-spanish-literature-and-culture/unit-4': {
    title: 'AP Spanish Literature Unit 4 Review: Heredia, Bécquer, Bazán',
    description:
      'AP Spanish Literature Unit 4: En una tempestad, Rima LIII and Las medias rojas, with literary terms, verse scansion, context and comparison practice in Spanish.',
  },
  '/study/ap-physics-2/unit-12': {
    title: 'AP Physics 2 Unit 12 Review: Magnetism & Electromagnetism',
    description:
      'AP Physics 2 Unit 12: magnetic fields and forces, wires, flux, Faraday’s and Lenz’s laws, with charge-path, wire-field and induction simulations and worked steps.',
  },
  '/study/ap-english-literature-and-composition/unit-5': {
    title: 'AP English Literature Unit 5 Review: Poetry II',
    description:
      'AP English Literature Unit 5: form, connotation, imagery, extended metaphor, personification and allusion in seven poems, with a word-swap activity and checkpoints.',
  },
  '/study/ap-physics-c-electricity-and-magnetism/unit-11': {
    title: 'AP Physics C E&M Unit 11 Review: Electric Circuits',
    description:
      'AP Physics C E&M Unit 11: current density, resistance, power, Kirchhoff\'s rules, capacitor networks and the RC differential equation, with six circuit simulations.',
  },
  '/study/ap-latin/unit-4': {
    title: 'AP Latin Unit 4 Review: Vergil’s Aeneid, Books 1 and 2',
    description:
      'AP Latin Unit 4: Latin poetry, scanning dactylic hexameter, and Vergil’s Aeneid Books 1 and 2 (Juno, the storm, Dido, Laocoön), with scansion practice.',
  },
  '/study/ap-spanish-language-and-culture/unit-4': {
    title: 'AP Spanish Unit 4: Science and Technology — Study Pack',
    description:
      'Work out unknown Spanish words from context, follow interviews and instructions, connect three sources and write the full argumentative essay. Free.',
  },
  '/study/ap-french-language-and-culture/unit-4': {
    title: 'AP French Unit 4: Science and Technology — Study Pack',
    description:
      'Work out unknown French words from context, follow interviews and instructions, connect three sources and write the full argumentative essay. Free.',
  },
  '/study/ap-german-language-and-culture/unit-4': {
    title: 'AP German Unit 4: Science and Technology — Study Pack',
    description:
      'Work out unknown German words from context, follow interviews and instructions, connect three sources and write the full argumentative essay. Free.',
  },
  '/study/ap-italian-language-and-culture/unit-4': {
    title: 'AP Italian Unit 4: Science and Technology — Study Pack',
    description:
      'Work out unknown Italian words from context, follow interviews and instructions, connect three sources and write the full argumentative essay. Free.',
  },
  '/study/ap-chinese-language-and-culture/unit-4': {
    title: 'AP Chinese Unit 4: Science and Technology — Study Pack',
    description:
      'Work out unknown Chinese words from context, connect an interview, an article and a chart, and write a full story and email. Includes simulations. Free.',
  },
  '/study/ap-japanese-language-and-culture/unit-4': {
    title: 'AP Japanese Unit 4: Science and Technology — Study Pack',
    description:
      'Work out unknown Japanese words from context, connect an interview, an article and a chart, and write a full story and email. Includes simulations. Free.',
  },
  '/study/ap-art-history/unit-5': {
    title: 'AP Art History Unit 5 Review: Indigenous Americas',
    description:
      'All 14 required works from Chavín de Huántar to Maria Martínez, a simulation of sunrise at three sites, sorting practice and exam writing. Free.',
  },
  '/study/ap-european-history/unit-5': {
    title: 'AP European History Unit 5 Review: French Revolution & Napoleon',
    description:
      'Count the votes of 1789 and follow Napoleon’s army through Russia. All nine topics, from Britain’s rise to Vienna and Romanticism, with checkpoints. Free.',
  },
  '/study/ap-music-theory/unit-5': {
    title: 'AP Music Theory Unit 5 Review: Predominants and 6/4 Chords',
    description:
      'Build and hear progressions, fix the voice leading and learn the four 6/4 chords. IV, ii, vi, sevenths and the Phrygian half cadence, with checkpoints. Free.',
  },
  '/study/ap-spanish-literature-and-culture/unit-5': {
    title: 'AP Spanish Literature Unit 5 Review: Generación del 98',
    description:
      'Review San Manuel Bueno, mártir, Nuestra América, A Roosevelt, Machado and El hijo with symbols, literary terms, two simulations and checkpoints. Free.',
  },
  '/study/ap-english-literature-and-composition/unit-6': {
    title: 'AP English Literature Unit 6 Review: Longer Fiction II',
    description:
      'AP English Literature Unit 6: nonlinear plots, foils, unreliable narrators, symbols and complex arguments in Frankenstein and Gatsby, with a plot order simulation.',
  },
  '/study/ap-english-language-and-composition/unit-6': {
    title: 'AP English Language Unit 6 Review: Synthesis, Bias, Tone',
    description:
      'AP English Language Unit 6: synthesizing sources, credibility, bias and limitations, revising a thesis for new evidence, and shifts in tone, with a thesis simulation.',
  },
  '/study/ap-environmental-science/unit-6': {
    title: 'AP Environmental Science Unit 6 Review: Energy Resources',
    description:
      'AP Environmental Science Unit 6: fossil fuels, nuclear power, half-life, biomass, solar, hydro, wind and conservation, with energy math and three simulations.',
  },
  '/study/ap-us-history/unit-6': {
    title: 'APUSH Unit 6 Review: The Gilded Age, 1865–1898',
    description:
      'APUSH Unit 6: western settlement, trusts, labor strikes, immigration, Jim Crow, reform and the Populists, with a farm-debt simulation built on real wheat prices.',
  },
  '/study/ap-world-history-modern/unit-6': {
    title: 'AP World Unit 6 Review: Consequences of Industrialization',
    description:
      'Free AP World Unit 6 study pack: imperialism, resistance, export economies, the Opium Wars and migration, with a steamship sim and real cotton prices.',
  },
  '/study/ap-physics-c-mechanics/unit-5': {
    title: 'AP Physics C Mechanics Unit 5 Review: Torque and Rotation',
    description:
      'Free AP Physics C: Mechanics Unit 5 study pack: rotational kinematics, torque as a cross product, rotational inertia integrals and massive pulleys, with sims.',
  },
  '/study/ap-physics-2/unit-13': {
    title: 'AP Physics 2 Unit 13 Review: Geometric Optics',
    description:
      'Free AP Physics 2 Unit 13 study pack: reflection, Snell\'s law, total internal reflection, mirrors and lenses, with ray diagram simulations and worked examples.',
  },
  '/study/ap-comparative-government-and-politics/unit-4': {
    title: 'AP Comparative Government Unit 4: Parties and Elections',
    description:
      'Free AP Comparative Government Unit 4 study pack: electoral systems, party systems, social movements and interest groups in six countries, with election simulations.',
  },
  '/study/ap-cybersecurity/unit-4': {
    title: 'AP Cybersecurity Unit 4 Review: Securing Devices',
    description:
      'Free AP Cybersecurity Unit 4 study pack: malware, device risks, password hashing and salt, MFA, host firewalls and login logs, with simulations and checkpoints.',
  },
  '/study/ap-biology/unit-6': {
    title: 'AP Biology Unit 6 Review: Gene Expression and Regulation',
    description:
      'Free AP Biology Unit 6 study pack: DNA replication, transcription, translation, operons, mutations and biotechnology, with four simulations and checkpoints.',
  },
  '/study/ap-physics-1/unit-6': {
    title: 'AP Physics 1 Unit 6 Review: Rotational Energy and Momentum',
    description:
      'Free AP Physics 1 Unit 6 study pack: rotational energy, angular momentum, rolling and satellite orbits, with three simulations, worked examples and checkpoints.',
  },
  '/study/ap-macroeconomics/unit-5': {
    title: 'AP Macroeconomics Unit 5 Review: Phillips Curve, Debt, Growth',
    description:
      'Free AP Macroeconomics Unit 5 study pack: policy mixes, the Phillips curve, money growth, the national debt, crowding out and economic growth, with simulations.',
  },
  '/study/ap-physics-c-electricity-and-magnetism/unit-12': {
    title: 'AP Physics C E&M Unit 12 Review: Magnetic Fields',
    description:
      'Free AP Physics C: E&M Unit 12 study pack: magnetic force, the Hall effect, the Biot–Savart law and Ampère’s law, with worked integrals and simulations.',
  },
  '/study/ap-latin/unit-5': {
    title: 'AP Latin Unit 5 Review: Vergil’s Aeneid, Books 4 to 12',
    description:
      'AP Latin Unit 5: Dido and Aeneas, the underworld, Turnus, Camilla and the end of Vergil’s Aeneid, with translations, scansion and essay practice. Free.',
  },
  '/study/ap-spanish-language-and-culture/unit-5': {
    title: 'AP Spanish Unit 5: Contemporary Life — Study Pack',
    description:
      'Draw conclusions from an interview, a chart, a recipe and a classic text in Spanish, and practice your project presentation and Q&A. Includes simulations. Free.',
  },
  '/study/ap-french-language-and-culture/unit-5': {
    title: 'AP French Unit 5: Contemporary Life — Study Pack',
    description:
      'Draw conclusions from an interview, a chart, a recipe and a classic text in French, and practice your project presentation and Q&A. Includes simulations. Free.',
  },
  '/study/ap-german-language-and-culture/unit-5': {
    title: 'AP German Unit 5: Contemporary Life — Study Pack',
    description:
      'Draw conclusions from an interview, a chart, a recipe and a classic text in German, and practice your project presentation and Q&A. Includes simulations. Free.',
  },
  '/study/ap-italian-language-and-culture/unit-5': {
    title: 'AP Italian Unit 5: Contemporary Life — Study Pack',
    description:
      'Draw conclusions from an interview, a chart, a recipe and a classic text in Italian, and practice your project presentation and Q&A. Includes simulations. Free.',
  },
  '/study/ap-chinese-language-and-culture/unit-5': {
    title: 'AP Chinese Unit 5: Contemporary Life — Study Pack',
    description:
      'Draw conclusions from a letter, a chart, a recipe and a story in Chinese, and practice your project presentation and Q&A with two simulations. Free.',
  },
  '/study/ap-japanese-language-and-culture/unit-5': {
    title: 'AP Japanese Unit 5: Contemporary Life — Study Pack',
    description:
      'Draw conclusions from a letter, a chart, a recipe and a story in Japanese, and practice your project presentation and Q&A with two simulations. Free.',
  },
  '/study/ap-chemistry/unit-7': {
    title: 'AP Chemistry Unit 7 Review: Equilibrium, K, Q and Ksp',
    description:
      'Learn AP Chem Unit 7: equilibrium, Q and K, ICE tables, Le Châtelier’s principle, Ksp and the common-ion effect, with simulations and practice questions. Free.',
  },
  '/study/ap-human-geography/unit-6': {
    title: 'AP Human Geography Unit 6 Review: Cities and Urban Land Use',
    description:
      'Learn AP HuG Unit 6: megacities, the rank-size rule, central places, city models, smart growth, redlining and gentrification, with simulations. Free.',
  },
  '/study/ap-calculus-ab/unit-7': {
    title: 'AP Calculus AB Unit 7: Differential Equations Review',
    description:
      'Slope fields, separation of variables, particular solutions and exponential growth for AP Calculus AB, with two simulations and worked steps. Free.',
  },
  '/study/ap-calculus-bc/unit-7': {
    title: 'AP Calculus BC Unit 7: Differential Equations Review',
    description:
      'Slope fields, Euler’s method, separation of variables, exponential and logistic growth for AP Calculus BC, with two simulations and worked steps. Free.',
  },
  '/study/ap-african-american-studies/unit-4': {
    title: 'AP African American Studies Unit 4: Movements and Debates',
    description:
      'Civil rights, Black Power, redlining, Black feminism, hip-hop and Afrofuturism for AP African American Studies, with real voting and housing data. Free.',
  },
  '/study/ap-art-history/unit-6': {
    title: 'AP Art History Unit 6: Africa, 1100–1980 CE Review',
    description:
      'All 14 required works of AP Art History Unit 6, from Great Zimbabwe to the Bundu mask, with form, function, attribution practice and a simulation. Free.',
  },
  '/study/ap-european-history/unit-6': {
    title: 'AP European History Unit 6: Industrialization Review',
    description:
      'Industry, new classes, the Concert of Europe, 1848, ideologies and reform for AP European History Unit 6, with John Snow’s real cholera map to explore. Free.',
  },
  '/study/ap-music-theory/unit-6': {
    title: 'AP Music Theory Unit 6: Nonchord Tones & Motives',
    description:
      'Free AP Music Theory Unit 6 lessons: passing tones, suspensions, motives and sequences, with three playable simulations, ear training and 16 checkpoints.',
  },
  '/study/ap-spanish-literature-and-culture/unit-6': {
    title: 'AP Spanish Lit Unit 6: Lorca, Neruda, Guillén, Storni',
    description:
      'Free AP Spanish Literature Unit 6 lessons on all eight works: Bernarda Alba, Dragún, Lorca, Neruda, Guillén, Morejón, Burgos and Storni, with checkpoints.',
  },
  '/study/ap-physics-c-mechanics/unit-6': {
    title: 'AP Physics C Mechanics Unit 6 Review: Rolling and Orbits',
    description:
      'Free AP Physics C: Mechanics Unit 6 study pack: angular momentum, angular impulse integrals, rolling with and without slipping, and orbital energy, with sims.',
  },
  '/study/ap-physics-2/unit-14': {
    title: 'AP Physics 2 Unit 14 Review: Waves, Sound, and Optics',
    description:
      'Free AP Physics 2 Unit 14 study pack: wave speed, beats, standing waves, the Doppler effect, slits, gratings and thin films, with six simulations and worked examples.',
  },
  '/study/ap-physics-c-electricity-and-magnetism/unit-13': {
    title: 'AP Physics C E&M Unit 13 Review: Induction',
    description:
      'Free AP Physics C: E&M Unit 13 study pack: magnetic flux, Faraday’s and Lenz’s laws, rods on rails, inductors, LR and LC circuits, with worked derivations and sims.',
  },
  '/study/ap-comparative-government-and-politics/unit-5': {
    title: 'AP Comparative Government Unit 5: Globalization and Oil',
    description:
      'Free AP Comparative Government Unit 5 study pack: globalization, liberalization, migration and the resource curse in six countries, with real World Bank and oil data.',
  },
  '/study/ap-cybersecurity/unit-5': {
    title: 'AP Cybersecurity Unit 5: Encryption, chmod and Injection',
    description:
      'Free AP Cybersecurity Unit 5 study pack: injection attacks, access control, chmod, AES and RSA, hashes and log reading, with simulations you can use.',
  },
  '/study/ap-macroeconomics/unit-6': {
    title: 'AP Macroeconomics Unit 6: Exchange Rates and Trade',
    description:
      'Free AP Macro Unit 6 study pack: balance of payments, exchange rates, the foreign exchange market, net exports and capital flows, with simulations.',
  },
  '/study/ap-latin/unit-6': {
    title: 'AP Latin Unit 6: Course Project, Priam and Ovid',
    description:
      'Free AP Latin Unit 6 study pack: how the Course Project essays are scored, the death of Priam, Ovid\'s omens, scansion, sight reading and exam timing.',
  },
  '/study/ap-calculus-ab/unit-8': {
    title: 'AP Calculus AB Unit 8 Review: Area and Volume',
    description:
      'Free AP Calculus AB Unit 8 review: average value, distance, area between curves, cross sections, discs and washers, with simulations and practice questions.',
  },
  '/study/ap-calculus-bc/unit-8': {
    title: 'AP Calculus BC Unit 8 Review: Area, Volume, Arc Length',
    description:
      'Free AP Calculus BC Unit 8 review: average value, area between curves, cross sections, discs, washers and arc length, with simulations and practice questions.',
  },
  '/study/ap-physics-c-mechanics/unit-7': {
    title: 'AP Physics C: Mechanics Unit 7 Oscillations Study Pack',
    description:
      'Free AP Physics C: Mechanics Unit 7 study pack: simple harmonic motion, springs, energy, resonance, and simple, physical and torsion pendulums, with simulations.',
  },
  '/study/ap-physics-2/unit-15': {
    title: 'AP Physics 2 Unit 15 Modern Physics Study Pack',
    description:
      'Free AP Physics 2 Unit 15 study pack: photons, the Bohr model, spectra, blackbodies, the photoelectric effect, Compton scattering and nuclear decay, with sims.',
  },
  '/study/ap-english-literature-and-composition/unit-7': {
    title: 'AP Lit Unit 7 Study Guide: Short Fiction III',
    description:
      'Epiphany, contrasted settings, pacing, conflicting narrators, motif and symbolic settings for AP Lit Unit 7, with two simulations and worked examples.',
  },
  '/study/ap-english-literature-and-composition/unit-8': {
    title: 'AP Lit Unit 8 Study Guide: Poetry III',
    description:
      'Conceits, paradox, irony, ambiguity, punctuation and allusion for AP Lit Unit 8, with eight poems, a working compass conceit and practice questions.',
  },
  '/study/ap-english-literature-and-composition/unit-9': {
    title: 'AP Lit Unit 9 Study Guide: Longer Fiction or Drama III',
    description:
      'Character change, suspense, catharsis, open endings and changing narrators for AP Lit Unit 9, with Hamlet, Great Expectations and practice questions.',
  },
  '/study/ap-english-language-and-composition/unit-7': {
    title: 'AP Lang Unit 7 Study Guide: Claims, Sentences, Punctuation',
    description:
      'Qualify claims, use coordination and subordination, and explain punctuation for AP Lang Unit 7, with Lincoln, Douglass, Anthony and practice questions.',
  },
  '/study/ap-english-language-and-composition/unit-8': {
    title: 'AP Lang Unit 8 Study Guide: Style, Audience and Irony',
    description:
      'Analyze comparisons, style, irony, and modifiers for AP Lang Unit 8, with Swift, Paine, Wollstonecraft and Du Bois, two simulations and practice questions.',
  },
  '/study/ap-english-language-and-composition/unit-9': {
    title: 'AP Lang Unit 9 Study Guide: Counterarguments, Exam Review',
    description:
      'Learn to concede, rebut, and refute for AP Lang Unit 9, with Franklin, Anthony and Douglass, a simulation, and a side-by-side guide to the three essays.',
  },
  '/study/ap-environmental-science/unit-7': {
    title: 'AP Environmental Science Unit 7 Review: Air Pollution',
    description:
      'AP Environmental Science Unit 7: photochemical smog, thermal inversion, indoor air, scrubbers, acid rain and noise, with four simulations.',
  },
  '/study/ap-environmental-science/unit-8': {
    title: 'AP Environmental Science Unit 8 Review: Water & Waste',
    description:
      'AP Environmental Science Unit 8: oxygen sag curves, eutrophication, biomagnification, landfills, sewage, LD50 and disease, with five simulations.',
  },
  '/study/ap-environmental-science/unit-9': {
    title: 'AP Environmental Science Unit 9 Review: Global Change',
    description:
      'Review APES Unit 9: ozone depletion, the greenhouse effect, climate change, ocean acidification, invasive and endangered species, and HIPPCO.',
  },
  '/study/ap-us-history/unit-7': {
    title: 'AP U.S. History Unit 7 Review: Period 7, 1890–1945',
    description:
      'Review APUSH Unit 7: imperialism, the Progressives, World War I, the 1920s, the Great Depression, the New Deal and World War II, with sims.',
  },
  '/study/ap-us-history/unit-8': {
    title: 'AP U.S. History Unit 8 Review: Period 8, 1945–1980',
    description:
      'Review APUSH Unit 8: the Cold War, Red Scare, civil rights, the Great Society, Vietnam, the 1970s and the rise of conservatism, with sims.',
  },
  '/study/ap-us-history/unit-9': {
    title: 'APUSH Unit 9 Study Guide: Period 9, 1980–Present',
    description:
      'Free APUSH Unit 9 lesson: Reagan and conservatism, the end of the Cold War, the digital economy, immigration, and 9/11, with simulations and practice questions.',
  },
  '/study/ap-world-history-modern/unit-7': {
    title: 'AP World History Unit 7 Study Guide: Global Conflict',
    description:
      'Free AP World History Unit 7 review: falling empires, the causes and conduct of both world wars, the Great Depression, and mass atrocities, with simulations.',
  },
  '/study/ap-world-history-modern/unit-8': {
    title: 'AP World History Unit 8 Study Guide: Cold War & Decolonization',
    description:
      'Free AP World History Unit 8 review: the Cold War, proxy wars, China, decolonization, partition, new states and the Soviet collapse, with simulations and questions.',
  },
  '/study/ap-world-history-modern/unit-9': {
    title: 'AP World History Unit 9 Study Guide: Globalization',
    description:
      'Free AP World Unit 9 study pack: technology, disease, climate debates, free markets, reform, global culture and the UN, with three simulations and practice questions.',
  },
  '/study/ap-european-history/unit-7': {
    title: 'AP European History Unit 7 Review: Nationalism & Imperialism',
    description:
      'Italian and German unification, Bismarck’s alliances, Darwin, Freud, New Imperialism and modern art for AP European History Unit 7, with three simulations. Free.',
  },
  '/ai-tutors': {
    // 43 = every course in constants/subjects (ALL_COURSES); routeMeta.test.js
    // fails if the two drift.
    title: 'Free AI Tutors for 43 AP Courses — Apex Scholar',
    description:
      'Free AI tutors for 43 AP courses, built around each College Board course framework. Ask anything, walk through FRQs step by step. No sign-up needed.',
  },
  '/practice-tests': {
    title: 'AP Practice Tests, Generated and Scored — Apex Scholar',
    description:
      'Generate AP practice tests by subject and unit, answer them timed, and get scored feedback with an explanation for every choice.',
  },
  '/smart-scheduler': {
    title: 'AP Study Scheduler with Schoology Sync — Apex Scholar',
    description:
      'Build a study plan around your AP exam dates and assignments. Syncs with Schoology so your schedule reflects what is actually due.',
  },
  '/flashcards': {
    title: 'AP Flashcards with Spaced Repetition — Apex Scholar',
    description:
      'Create, study and share AP flashcard decks. Spaced repetition brings each card back exactly when you are about to forget it.',
  },
  '/grader': {
    title: 'AP FRQ Grader — Official Scoring Guidelines — Apex Scholar',
    description:
      'Grade your AP free-response answers against the official College Board scoring guidelines or your own rubric, from typed work or photos. Checks multiple choice too.',
  },
  '/practice': {
    title: 'AP Practice Hub — Tests, Flashcards, Review — Apex Scholar',
    description:
      'One place for AP practice: generated tests, flashcard decks, and a review queue built from the questions you got wrong.',
  },
  '/login': {
    // Needs its own canonical: a login page silently claiming to be the
    // homepage is exactly the bug this table exists to remove. Not indexed
    // (2026-10-24): it was one of only two pages Google listed, under the
    // homepage's title, and no one searches for a sign-in form.
    title: 'Sign in — Apex Scholar',
    description: 'Sign in to Apex Scholar to save your progress, decks and study schedule across devices.',
    robots: 'noindex, follow',
  },
  '/about': {
    title: 'About Apex Scholar — Who Makes It and Where Content Comes From',
    description:
      'Apex Scholar is a free AP study site built by a student. Who makes it, why, and where the tutors, grader, study packs and score calculators get their content.',
  },
  '/compare/fiveable': {
    title: 'Apex Scholar vs Fiveable: A Free AP Prep Alternative?',
    description:
      'Apex Scholar and Fiveable compared for AP students: price, what is free, notes, practice questions, FRQ scoring and AI tutors, and when each is the better pick.',
  },
  '/compare/knowt': {
    title: 'Apex Scholar vs Knowt for AP Exams: Free Plans Compared',
    description:
      'Apex Scholar and Knowt compared for AP students: what is free, Ultra pricing, flashcards, practice tests, FRQ scoring and AI tutors, and when each is the better pick.',
  },
  '/privacy': {
    title: 'Privacy Policy — Apex Scholar',
    description: 'What Apex Scholar collects, why, and how to delete it.',
  },
  '/terms': {
    title: 'Terms of Service — Apex Scholar',
    description:
      'The terms that apply to using Apex Scholar, including acceptable use, account responsibilities and limits of liability.',
  },

  // Signed-in pages. Not in the sitemap, but useDocumentMeta never resets, so
  // without an entry a client-side hop from /flashcards to /progress left the
  // tab titled "AP Flashcards…" (and GA logged the page view under that title).
  // A guest (and a crawler) sees only a sign-in prompt here, so not indexed.
  '/progress': {
    title: 'Your Progress — Apex Scholar',
    description: 'Accuracy, weekly activity and measured weak spots across every AP subject you practise.',
    robots: 'noindex, follow',
  },
  '/review': {
    title: 'Review Queue — Apex Scholar',
    description: 'Spaced-repetition review of every practice question you missed, scheduled to come back before you forget it.',
    robots: 'noindex, follow',
  },
  '/classes': {
    title: 'Classes — Apex Scholar',
    description: 'Join a class or club with a link and compare practice-test accuracy on a shared leaderboard.',
    robots: 'noindex, follow',
  },
  '/diagnostics': {
    title: 'Diagnostics — Apex Scholar',
    description: 'A short diagnostic per AP subject that pinpoints which units you already know and which need work.',
    robots: 'noindex, follow',
  },
  '/settings': {
    title: 'Settings — Apex Scholar',
    description: 'Choose your AP subjects, personalise the AI tutor, and manage email preferences and integrations.',
    robots: 'noindex, follow',
  },
};

/** Meta for a path, or null when the route manages its own. */
export function metaFor(pathname) {
  if (!pathname) return null;
  // Trailing slashes are the same page; Netlify serves both.
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (ROUTE_META[p]) return ROUTE_META[p];
  // A class's page (and join link) kept the homepage's title, so the tab
  // said nothing about it.
  if (p.startsWith('/classes/')) return CLASS_JOIN_META;
  return null;
}

const CLASS_JOIN_META = {
  // Members and invitees both land here, so it names the page, not the step.
  title: 'Class leaderboard — Apex Scholar',
  description: 'A class on Apex Scholar. Join with this link to see the leaderboard and compare practice-test accuracy.',
  robots: 'noindex, follow',
};
