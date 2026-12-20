// AP Chemistry curriculum data
const chemistry = {
  name: "AP Chemistry",
  description: "Learn about the fundamental concepts of chemistry including atomic theory, chemical bonding, states of matter, intermolecular forces, chemical reactions, kinetics, thermodynamics, and equilibrium.",
  examFormat: {
    duration: "3 hours 15 minutes",
    sections: [
      { name: "Multiple Choice", questions: 60, time: "90 minutes", weight: "50%" },
      { name: "Free Response", questions: 7, time: "105 minutes", weight: "50%" }
    ]
  },
  bigIdeas: [
    "Scale, Proportion, and Quantity: The mole allows chemists to count atoms and molecules via measurable quantities",
    "Structure and Properties: Properties of materials can be explained by the structure of atoms and molecules and the forces between them",
    "Transformations: Chemical and physical processes are driven by energetic factors and result in the formation of new products",
    "Energy: Changes in matter are accompanied by changes in energy, and energy changes can be used to understand and predict chemical behavior",
    "Kinetics: Rates of chemical reactions are determined by details of the molecular collisions and the pathway taken by the reaction",
    "Equilibrium: When a system is at equilibrium, all macroscopic properties are constant as a result of opposing processes occurring at equal rates"
  ],
  // REVISED framework (CED, fall 2024). Nine units became eight: Unit 2 is now
  // "Compound Structure and Properties", Unit 3 "Properties of Substances and
  // Mixtures", Unit 6 "Thermochemistry", and the old Unit 9 "Applications of
  // Thermodynamics" became "Thermodynamics and Electrochemistry".
  //
  // NOTE: an earlier pass deleted Unit 9 entirely, because the weighted
  // Course-at-a-Glance table only yielded eight units. The CED does list a
  // ninth. Restored from its topic pages.
  // REVISED framework (CED, fall 2024). Nine units became eight: Unit 2 is now
  // "Compound Structure and Properties", Unit 3 "Properties of Substances and
  // Mixtures", Unit 6 "Thermochemistry", and the old Unit 9 "Applications of
  // Thermodynamics" became "Thermodynamics and Electrochemistry".
  //
  // NOTE: an earlier pass deleted Unit 9 entirely, because the weighted
  // Course-at-a-Glance table only yielded eight units. The CED does list a
  // ninth. Restored from its topic pages.
  // REVISED framework (CED, fall 2024). Nine units became eight: Unit 2 is now
  // "Compound Structure and Properties", Unit 3 "Properties of Substances and
  // Mixtures", Unit 6 "Thermochemistry", and the old Unit 9 "Applications of
  // Thermodynamics" became "Thermodynamics and Electrochemistry".
  //
  // NOTE: an earlier pass deleted Unit 9 entirely, because the weighted
  // Course-at-a-Glance table only yielded eight units. The CED does list a
  // ninth. Restored from its topic pages.
  units: [
    { name: "Unit 1: Atomic Structure and Properties", weight: "7-9%", topics: ["Moles and Molar Mass", "Mass Spectra of Elements", "Elemental Composition of Pure Substances", "Composition of Mixtures", "Atomic Structure and Electron Configuration", "Photoelectron Spectroscopy", "Periodic Trends", "Valence Electrons and Ionic Compounds"] },
    { name: "Unit 2: Compound Structure and Properties", weight: "7-9%", topics: ["Types of Chemical Bonds", "Intramolecular Force and Potential Energy", "Structure of Ionic Solids", "Structure of Metals and Alloys", "Lewis Diagrams", "Resonance and Formal Charge", "VSEPR and Hybridization"] },
    { name: "Unit 3: Properties of Substances and Mixtures", weight: "18-22%", topics: ["Intermolecular and Interparticle Forces", "Properties of Solids", "Solids, Liquids, and Gases", "Ideal Gas Law", "Kinetic Molecular Theory", "Deviation from Ideal Gas Law", "Solutions and Mixtures", "Representations of Solutions", "Separation of Solutions and Mixtures", "Solubility", "Spectroscopy and the Electromagnetic Spectrum", "Properties of Photons", "Beer-Lambert Law"] },
    { name: "Unit 4: Chemical Reactions", weight: "7-9%", topics: ["Introduction for Reactions", "Net Ionic Equations", "Representations of Reactions", "Physical and Chemical Changes", "Stoichiometry", "Introduction to Titration", "Types of Chemical Reactions", "Introduction to Acid-Base Reactions", "Oxidation-Reduction (Redox) Reactions"] },
    { name: "Unit 5: Kinetics", weight: "7-9%", topics: ["Reaction Rates", "Introduction to Rate Law", "Concentration Changes Over Time", "Elementary Reactions", "Collision Model", "Reaction Energy Profile", "Introduction to Reaction Mechanisms", "Reaction Mechanism and Rate Law", "Pre-Equilibrium Approximation", "Multistep Reaction Energy Profile", "Catalysis"] },
    { name: "Unit 6: Thermochemistry", weight: "7-9%", topics: ["Endothermic and Exothermic Processes", "Energy Diagrams", "Heat Transfer and Thermal Equilibrium", "Heat Capacity and Calorimetry", "Energy of Phase Changes", "Introduction to Enthalpy of Reaction", "Bond Enthalpies", "Enthalpy of Formation", "Hess’s Law"] },
    { name: "Unit 7: Equilibrium", weight: "7-9%", topics: ["Introduction to Equilibrium", "Direction of Reversible Reactions", "Reaction Quotient and Equilibrium Constant", "Calculating the Equilibrium Constant", "Magnitude of the Equilibrium Constant", "Properties of the Equilibrium Constant", "Calculating Equilibrium Concentrations", "Representations of Equilibrium", "Introduction to Le Châtelier’s Principle", "Reaction Quotient and Le Châtelier’s Principle", "Introduction to Solubility Equilibria", "Common-Ion Effect"] },
    { name: "Unit 8: Acids and Bases", weight: "11-15%", topics: ["Introduction to Acids and Bases", "pH and pOH of Strong Acids and Bases", "Weak Acid and Base Equilibria", "Acid-Base Reactions and Buf fers", "Acid-Base Titrations", "Molecular Structure of Acids and Bases", "pH and pKa", "Properties of Buf fers", "Henderson- Hasselbalch Equation", "Buffer Capacity", "pH and Solubility"] },
    { name: "Unit 9: Thermodynamics and Electrochemistry", weight: "7-9%", topics: ["Introduction to Entropy", "Absolute Entropy and Entropy Change", "Gibbs Free Energy and Thermodynamic Favorability", "Thermodynamic and Kinetic Control", "Free Energy and Equilibrium", "Free Energy of Dissolution", "Coupled Reactions", "Galvanic (Voltaic) and Electrolytic Cells", "Cell Potential and Free Energy", "Cell Potential Under Nonstandard Conditions", "Electrolysis and Faraday’s Law"] }
  ],
  keySkills: [
    "Represent chemical phenomena using appropriate representations (particulate diagrams, equations, graphs)",
    "Use mathematics appropriately including significant figures, unit analysis, and algebraic manipulation",
    "Engage in scientific questioning to extend thinking or guide investigations",
    "Plan and implement data collection strategies appropriate to a particular scientific question",
    "Perform data analysis and evaluation of evidence including uncertainty and error",
    "Work with scientific explanations and theories",
    "Connect knowledge across scales, concepts and representations in and across domains"
  ],
  studyTips: [
    "Master stoichiometry early - it's fundamental to all quantitative chemistry",
    "Practice dimensional analysis and unit conversions systematically",
    "Understand the particulate nature of matter and draw molecular-level diagrams",
    "Connect macroscopic observations to molecular behavior and explanations",
    "Use multiple representations (graphs, equations, diagrams) for the same concept",
    "Practice laboratory calculations and error analysis regularly",
    "Memorize key formulas, constants, and polyatomic ions",
    "Work through equilibrium problems using ICE tables",
    "Practice free response questions with clear explanations and proper units",
    "Use dimensional analysis to check the reasonableness of calculated answers"
  ],
  commonTopics: [
    "Stoichiometry and limiting reagent calculations",
    "Atomic structure and periodic trends",
    "Chemical bonding and molecular geometry",
    "Intermolecular forces and phase behavior",
    "Gas laws and kinetic molecular theory",
    "Solution chemistry and colligative properties",
    "Chemical kinetics and rate laws",
    "Thermodynamics and enthalpy calculations",
    "Chemical equilibrium and Le Chatelier's principle",
    "Acid-base chemistry and buffer systems",
    "Electrochemistry and redox reactions"
  ]
};

export default chemistry;
