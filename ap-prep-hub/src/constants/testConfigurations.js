// Test configuration data for AP Practice Tests
// Extracted from PracticeTests.js to serve as single source of truth
// PracticeTests.js should import TEST_CONFIGURATIONS and DEFAULT_CONFIG from this file

export const TEST_CONFIGURATIONS = {
  // Section timings/counts from the 2026 CED: 60 MCQ in 70 min (60%), the
  // Business Canvas Project validation question (25 min) plus three
  // free-response questions (65 min): 4 FRQs in 90 min.
  //
  // Only Units 1-4 are listed: the CED states Unit 5 "is not assessed on the AP
  // Exam", so offering it as a practice-test filter would generate questions
  // that cannot appear.
  'AP Business with Personal Finance': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 70, questions: 60, description: 'Business concepts and personal finance' },
      { id: 'frq', name: 'Free Response', time: 90, questions: 4, description: 'Project validation, personal finance, concept application, business decision' },
      { id: 'full', name: 'Full Practice Test', time: 160, questions: 64, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Businesses, Competition, and New Ideas', description: 'Markets, competitive advantage, PESTEL, ethics, supply chains' },
      { id: 'unit2', name: 'Unit 2: Marketing', description: 'Consumer behavior, market research, product, price, place, promotion' },
      { id: 'unit3', name: 'Unit 3: Saving, Borrowing, Business Finance and Accounting', description: 'Credit and debt, income statement, balance sheet, cash flow' },
      { id: 'unit4', name: 'Unit 4: Management and Strategy', description: 'Leadership, KPIs, decision making, Porter\'s Five Forces, SWOT' }
    ]
  },

  // 60 MCQ (70%) and a single Device Security Analysis free-response (30%),
  // per the AP Central exam page. Unit weightings are not published for this
  // course, so the unit filter simply lists all five.
  'AP Cybersecurity': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 80, questions: 60, description: 'Scenario-based threat analysis' },
      { id: 'frq', name: 'Free Response', time: 50, questions: 1, description: 'Device Security Analysis' },
      { id: 'full', name: 'Full Practice Test', time: 130, questions: 61, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Introduction to Security', description: 'Social engineering, public networks, AI in attack and defense' },
      { id: 'unit2', name: 'Unit 2: Securing Spaces', description: 'Cyber foundations, physical vulnerabilities and controls' },
      { id: 'unit3', name: 'Unit 3: Securing Networks', description: 'Segmentation, firewalls, wireless security, detection' },
      { id: 'unit4', name: 'Unit 4: Securing Devices', description: 'Device vulnerabilities, authentication, detection' },
      { id: 'unit5', name: 'Unit 5: Securing Applications and Data', description: 'Access controls, cryptography, application security' }
    ]
  },

  'AP Biology': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 60, description: 'Cellular processes, genetics, evolution, ecology' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 90,
        questions: 6,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'long-frq', name: 'Long FRQ Only', time: 60, questions: 2, description: 'Long experimental design and data analysis' },
          { id: 'short-frq', name: 'Short FRQ Only', time: 30, questions: 4, description: 'Short response questions' },
          { id: 'all-frq', name: 'All FRQs', time: 90, questions: 6, description: '2 Long + 4 Short FRQs' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 66, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Chemistry of Life", topics: ["Structure of Water and Hydrogen Bonding","Elements of Life","Introduction to Macromolecules","Carbohydrates","Lipids","Nucleic Acids"] },
      { id: 'unit2', name: "Unit 2: Cells", topics: ["Cell Size","Plasma Membrane","Membrane Permeability","Membrane Transport","Facilitated Diffusion","Tonicity and Osmoregulation"] },
      { id: 'unit3', name: "Unit 3: Cellular Energetics", topics: ["Enzymes","Environmental Impacts on Enzyme Function","Cellular Energy","Photosynthesis","Cellular Respiration"] },
      { id: 'unit4', name: "Unit 4: Cell Communication and Cell Cycle", topics: ["Cell Communication","Introduction to Signal Transduction","Signal Transduction Pathways","Feedback","Cell Cycle","Regulation of Cell Cycle"] },
      { id: 'unit5', name: "Unit 5: Heredity", topics: ["Meiosis","Meiosis and Genetic Diversity","Mendelian Genetics","Non-Mendelian Genetics","Environmental Effects on Phenotype"] },
      { id: 'unit6', name: "Unit 6: Gene Expression and Regulation", topics: ["DNA and RNA Structure","DNA Replication","Transcription and RNA Processing","Translation","Regulation of Gene Expression","Gene Expression and Cell Specialization"] },
      { id: 'unit7', name: "Unit 7: Natural Selection", topics: ["Introduction to Natural Selection","Natural Selection","Artificial Selection","Population Genetics","Hardy–Weinberg Equilibrium","Evidence of Evolution"] },
      { id: 'unit8', name: "Unit 8: Ecology", topics: ["Responses to the Environment","Energy Flow Through Ecosystems","Population Ecology","Effect of Density on Populations","Community Ecology","Biodiversity"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Chemistry': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 60, description: 'Atomic structure, bonding, kinetics, equilibrium' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 105,
        questions: 7,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'long-frq', name: 'Long FRQ Only', time: 60, questions: 3, description: 'Long experimental design and calculations' },
          { id: 'short-frq', name: 'Short FRQ Only', time: 45, questions: 4, description: 'Short response questions' },
          { id: 'all-frq', name: 'All FRQs', time: 105, questions: 7, description: '3 Long + 4 Short FRQs' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 195, questions: 67, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Atomic Structure and Properties", topics: ["Moles and molar mass","Mass spectroscopy","Electron configuration","Photoelectron spectroscopy","Periodic trends"] },
      { id: 'unit2', name: "Unit 2: Compound Structure and Properties", topics: ["Types of chemical bonds","Lewis diagrams and formal charge","VSEPR and hybridization","Resonance","Bond polarity"] },
      { id: 'unit3', name: "Unit 3: Properties of Substances and Mixtures", topics: ["Intermolecular forces","Solids, liquids, and gases","Ideal gas law and deviations","Solutions and concentration","Spectroscopy and photoelectric effect"] },
      { id: 'unit4', name: "Unit 4: Chemical Reactions", topics: ["Net ionic equations","Physical and chemical change","Stoichiometry","Titrations","Types of reactions and redox"] },
      { id: 'unit5', name: "Unit 5: Kinetics", topics: ["Reaction rates and rate laws","Elementary reactions and collision model","Reaction mechanisms","Catalysis","Arrhenius equation"] },
      { id: 'unit6', name: "Unit 6: Thermochemistry", topics: ["Endothermic and exothermic processes","Heat capacity and calorimetry","Enthalpy of reaction","Hess's law","Bond enthalpies"] },
      { id: 'unit7', name: "Unit 7: Equilibrium", topics: ["Reaction quotient and equilibrium constant","ICE tables","Le Chatelier's principle","Solubility and Ksp","Free energy and equilibrium"] },
      { id: 'unit8', name: "Unit 8: Acids and Bases", topics: ["pH and pOH","Strong and weak acids and bases","Buffers and buffer capacity","Acid-base titration curves","Molecular structure and acid strength"] },
      { id: 'unit9', name: "Unit 9: Thermodynamics and Electrochemistry", topics: ["Introduction to Entropy","Absolute Entropy and Entropy Change","Thermodynamic and Kinetic Control","Free Energy and Equilibrium","Free Energy of Dissolution","Coupled Reactions"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Calculus AB': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 100, questions: 42, description: 'Part A: 29Q (62min, no calc) + Part B: 13Q (38min, calc)' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 90,
        questions: 6,
        description: 'Choose calculator vs non-calculator FRQs',
        subSections: [
          { id: 'calculator-frq', name: 'Calculator FRQ', time: 30, questions: 2, description: 'Calculator-allowed FRQs' },
          { id: 'no-calculator-frq', name: 'No Calculator FRQ', time: 60, questions: 4, description: 'No calculator FRQs' },
          { id: 'all-frq', name: 'All FRQs', time: 90, questions: 6, description: 'Complete FRQ section' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 190, questions: 48, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Limits and Continuity', topics: ['Limits', 'Continuity', 'Intermediate Value Theorem', 'Asymptotes'] },
      { id: 'unit2', name: 'Unit 2: Differentiation: Definition and Fundamental Properties', topics: ['Definition of derivative', 'Derivative rules', 'Higher-order derivatives'] },
      { id: 'unit3', name: 'Unit 3: Differentiation: Composite, Implicit, and Inverse Functions', topics: ['Chain rule', 'Implicit differentiation', 'Inverse functions'] },
      { id: 'unit4', name: 'Unit 4: Contextual Applications of Differentiation', topics: ['Related rates', 'Linear approximation', 'L\'Hopital\'s rule'] },
      { id: 'unit5', name: 'Unit 5: Analytical Applications of Differentiation', topics: ['Mean Value Theorem', 'Extrema', 'Curve sketching', 'Optimization'] },
      { id: 'unit6', name: 'Unit 6: Integration and Accumulation of Change', topics: ['Antiderivatives', 'Riemann sums', 'Fundamental Theorem of Calculus'] },
      { id: 'unit7', name: 'Unit 7: Differential Equations', topics: ['Slope fields', 'Separation of variables', 'Exponential growth'] },
      { id: 'unit8', name: 'Unit 8: Applications of Integration', topics: ['Average value', 'Area between curves', 'Volume'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Calculus BC': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 100, questions: 42, description: 'Part A: 29Q (62min, no calc) + Part B: 13Q (38min, calc)' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 90,
        questions: 6,
        description: 'Choose calculator vs non-calculator FRQs',
        subSections: [
          { id: 'calculator-frq', name: 'Calculator FRQ', time: 30, questions: 2, description: 'Calculator-allowed FRQs' },
          { id: 'no-calculator-frq', name: 'No Calculator FRQ', time: 60, questions: 4, description: 'No calculator FRQs' },
          { id: 'all-frq', name: 'All FRQs', time: 90, questions: 6, description: 'Complete FRQ section' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 190, questions: 48, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Limits and Continuity', topics: ['Limits', 'Continuity', 'Intermediate Value Theorem', 'Asymptotes'] },
      { id: 'unit2', name: 'Unit 2: Differentiation: Definition and Fundamental Properties', topics: ['Definition of derivative', 'Derivative rules', 'Higher-order derivatives'] },
      { id: 'unit3', name: 'Unit 3: Differentiation: Composite, Implicit, and Inverse Functions', topics: ['Chain rule', 'Implicit differentiation', 'Inverse functions'] },
      { id: 'unit4', name: 'Unit 4: Contextual Applications of Differentiation', topics: ['Related rates', 'Linear approximation', 'L\'Hopital\'s rule'] },
      { id: 'unit5', name: 'Unit 5: Analytical Applications of Differentiation', topics: ['Mean Value Theorem', 'Extrema', 'Curve sketching', 'Optimization'] },
      { id: 'unit6', name: 'Unit 6: Integration and Accumulation of Change', topics: ['Antiderivatives', 'Riemann sums', 'Fundamental Theorem of Calculus', 'Integration by parts', 'Improper integrals'] },
      { id: 'unit7', name: 'Unit 7: Differential Equations', topics: ['Slope fields', 'Separation of variables', 'Exponential growth', 'Euler\'s method', 'Logistic models'] },
      { id: 'unit8', name: 'Unit 8: Applications of Integration', topics: ['Area between curves', 'Volume', 'Arc length', 'Average value'] },
      { id: 'unit9', name: 'Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions', topics: ['Parametric equations', 'Polar coordinates', 'Vector-valued functions'] },
      { id: 'unit10', name: 'Unit 10: Infinite Sequences and Series', topics: ['Sequences', 'Series', 'Convergence tests', 'Power series', 'Taylor series'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  // Text-only practice: listening (MCQ Part A) and the spoken tasks need audio,
  // so tests use Reading (Part B) and the written task(s), per the current CED.
  'AP Chinese Language and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 40, questions: 30, description: 'Reading (Part B); listening needs audio' },
      { id: 'frq', name: 'Free Response', time: 30, questions: 2, description: 'Story Narration and Email Response (written tasks)' },
      { id: 'full', name: 'Full Practice Test', time: 70, questions: 32, description: 'Reading and written tasks' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Families and Communities", topics: ["Community Activities","Family Relationships","Social Interactions and Relationships","Urban and Rural Communities"] },
      { id: 'unit2', name: "Unit 2: Language and Culture", topics: ["Customs and Celebrations","Linguistics","Chinese in the World"] },
      { id: 'unit3', name: "Unit 3: Art and Creativity", topics: ["Architecture","Artistic Heritage","Beauty and Aesthetics","Fashion and Design","Literature","Visual and Performing Arts"] },
      { id: 'unit4', name: "Unit 4: Science and Technology", topics: ["Innovations and Emerging Technologies","Personal Technology and Communication","Science in Everyday Life","Societal Impacts of Science and Technology"] },
      { id: 'unit5', name: "Unit 5: Contemporary Life", topics: ["Education and Career","Entertainment and Media","Food and Health","Pop Culture","Sports and Leisure","Travel and Tourism"] },
      { id: 'unit6', name: "Unit 6: Global Contexts", topics: ["Global Communication","History","Natural World","Policy and Planning","Transportation"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Computer Science A': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 42, description: 'Code analysis, algorithms, OOP' },
      { id: 'frq', name: 'Free Response', time: 90, questions: 4, description: 'Q1: Methods & Control Structures, Q2: Classes, Q3: Arrays/ArrayLists, Q4: 2D Arrays/Algorithms' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Using Objects and Methods", topics: ["Variables and Data Types","Introduction to Algorithms, Programming, and Compilers","Assignment Statements and Input","Casting and Range of Variables","Compound Assignment Operators","Application Program Interface (API) and Libraries"] },
      { id: 'unit2', name: "Unit 2: Selection and Iteration", topics: ["Algorithms with Selection and Repetition","Boolean Expressions","Nested if Statements","Compound Boolean Expressions","Comparing Boolean Expressions","Implementing Selection and Iteration Algorithms"] },
      { id: 'unit3', name: "Unit 3: Class Creation", topics: ["Abstraction and Program Design","Impact of Program Design","Anatomy of a Class","Constructors","Methods: Passing and Returning References of an Object","Class Variables and Methods"] },
      { id: 'unit4', name: "Unit 4: Data Collections", topics: ["Ethical and Social Issues Around Data Collection","Introduction to Using Data Sets","Array Creation and Access","Array Traversals","Implementing Array Algorithms","Wrapper Classes"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Computer Science Principles': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 120, questions: 70, description: 'Computational thinking and programming concepts' },
      // On the exam these ask about the student's own Create task; practice
      // questions supply a short program to answer about instead.
      { id: 'frq', name: 'Written Response', time: 60, questions: 2, description: 'Two written-response questions about a provided program' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 72, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Big Idea 1: Creative Development' },
      { id: 'unit2', name: 'Big Idea 2: Data' },
      { id: 'unit3', name: 'Big Idea 3: Algorithms and Programming' },
      { id: 'unit4', name: 'Big Idea 4: Computing Systems and Networks' },
      { id: 'unit5', name: 'Big Idea 5: Impact of Computing' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  // Revised framework: 42 MCQ / 85 min and 4 FRQ / 95 min, eight units. The old
  // entry generated tests from ten units that included Electric Charge, DC
  // Circuits and Waves — content removed from AP Physics 1, so those questions
  // could never appear on the real exam.
  'AP Physics 1: Algebra-Based': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 85, questions: 42, description: 'Conceptual understanding and problem solving' },
      { id: 'frq', name: 'Free Response', time: 95, questions: 4, description: 'Mathematical routines, representations, experimental design, qualitative/quantitative translation' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Kinematics', description: 'Position, velocity, acceleration, projectile motion' },
      { id: 'unit2', name: 'Unit 2: Force and Translational Dynamics', description: "Newton's laws, friction, circular motion, gravitation" },
      { id: 'unit3', name: 'Unit 3: Work, Energy, and Power', description: 'Work-energy theorem, conservation of energy, power' },
      { id: 'unit4', name: 'Unit 4: Linear Momentum', description: 'Impulse, conservation of momentum, collisions' },
      { id: 'unit5', name: 'Unit 5: Torque and Rotational Dynamics', description: 'Rotational kinematics, torque, rotational inertia' },
      { id: 'unit6', name: 'Unit 6: Energy and Momentum of Rotating Systems', description: 'Rotational kinetic energy, angular momentum' },
      { id: 'unit7', name: 'Unit 7: Oscillations', description: 'Simple harmonic motion, springs, pendulums' },
      { id: 'unit8', name: 'Unit 8: Fluids', description: 'Density, pressure, buoyancy, Bernoulli' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Physics C: Mechanics': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 85, questions: 42, description: 'Classical mechanics with calculus' },
      { id: 'frq', name: 'Free Response', time: 95, questions: 4, description: 'Calculus-based mechanics problems' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Kinematics' },
      { id: 'unit2', name: 'Unit 2: Force and Translational Dynamics' },
      { id: 'unit3', name: 'Unit 3: Work, Energy, and Power' },
      { id: 'unit4', name: 'Unit 4: Linear Momentum' },
      { id: 'unit5', name: 'Unit 5: Torque and Rotational Dynamics' },
      { id: 'unit6', name: 'Unit 6: Energy and Momentum of Rotating Systems' },
      { id: 'unit7', name: 'Unit 7: Oscillations' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Physics C: Electricity and Magnetism': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 85, questions: 42, description: 'Electromagnetism with calculus' },
      { id: 'frq', name: 'Free Response', time: 95, questions: 4, description: 'Calculus-based E&M problems' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit8', name: 'Unit 8: Electric Charges, Fields, and Gauss’s Law' },
      { id: 'unit9', name: 'Unit 9: Electric Potential' },
      { id: 'unit10', name: 'Unit 10: Conductors and Capacitors' },
      { id: 'unit11', name: 'Unit 11: Electric Circuits' },
      { id: 'unit12', name: 'Unit 12: Magnetic Fields and Electromagnetism' },
      { id: 'unit13', name: 'Unit 13: Electromagnetic Induction' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Statistics': {
    // 2026-27 revision: 42 MCQ, four 10-point FRQs, five consolidated units.
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 42, description: 'Data analysis, probability, and inference' },
      { id: 'frq', name: 'Free Response', time: 90, questions: 4, description: 'Four 10-point questions' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Exploring One-Variable Data and Collecting Data', topics: ['Categorical and quantitative data', 'Comparing distributions', 'Sampling and experiments', 'Bias and scope of inference'] },
      { id: 'unit2', name: 'Unit 2: Probability, Random Variables, and Probability Distributions', topics: ['Probability rules', 'Random variables', 'Binomial and normal distributions', 'Sampling distributions', 'Central Limit Theorem'] },
      { id: 'unit3', name: 'Unit 3: Inference for Categorical Data: Proportions', topics: ['Confidence intervals', 'Significance tests', 'Comparing proportions', 'Chi-square tests'] },
      { id: 'unit4', name: 'Unit 4: Inference for Quantitative Data: Means', topics: ['t-procedures', 'Paired data', 'Comparing two means'] },
      { id: 'unit5', name: 'Unit 5: Regression Analysis', topics: ['Scatterplots', 'Correlation', 'Least-squares regression', 'Residuals'] }
    ]
  },
  'AP U.S. History': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 55, questions: 55, description: 'Historical analysis and interpretation' },
      {
        id: 'frq',
        name: 'Free Response Questions',
        time: 140,
        questions: 5,
        description: 'Choose specific FRQ types or take all written responses',
        subSections: [
          { id: 'saq-only', name: 'SAQ Only', time: 40, questions: 3, description: 'Short Answer Questions only' },
          { id: 'dbq-only', name: 'DBQ Only', time: 60, questions: 1, description: 'Document-Based Question only' },
          { id: 'leq-only', name: 'LEQ Only', time: 40, questions: 1, description: 'Long Essay Question only' },
          { id: 'all-frq', name: 'All FRQs', time: 140, questions: 5, description: 'SAQ + DBQ + LEQ' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 195, questions: 60, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Period 1: 1491-1607", topics: ["Contextualizing Period 1","Native American Societies Before European Contact","European Exploration in the Americas","Columbian Exchange, Spanish Exploration, and Conquest","Labor, Slavery, and Caste in the Spanish Colonial System","Cultural Interactions Between Europeans, Native Americans, and Africans","Causation in Period 1"] },
      { id: 'unit2', name: "Period 2: 1607-1754", topics: ["Contextualizing Period 2","European Colonization","The Regions of British Colonies","Transatlantic Trade","Interactions Between American Indians and Europeans","Slavery in the British Colonies","Colonial Society and Culture","Comparison in Period 2"] },
      { id: 'unit3', name: "Period 3: 1754-1800", topics: ["Contextualizing Period 3","The Seven Years’ War (The French and Indian War)","Taxation Without Representation","Philosophical Foundations of the American Revolution","The American Revolution","The Influence of Revolutionary Ideals","The Articles of Confederation","The Constitutional Convention and Debates over Ratification","The Constitution","Shaping a New Republic","Developing an American Identity","Movement in the Early Republic","Continuity and Change in Period 3"] },
      { id: 'unit4', name: "Period 4: 1800-1848", topics: ["Contextualizing Period 4","The Rise of Political Parties and the Era of Jefferson","Politics and Regional Interests","America on the World Stage","Market Revolution: Industrialization","Market Revolution: Society and Culture","Expanding Democracy","Jackson and Federal Power","The Development of an American Culture","The Second Great Awakening","An Age of Reform","African Americans in the Early Republic","The Society of the South in the Early Republic","Causation in Period 4"] },
      { id: 'unit5', name: "Period 5: 1844-1877", topics: ["Contextualizing Period 5","Manifest Destiny","The Mexican–American War","The Compromise of 1850","Sectional Conflict: Regional Differences","Failure of Compromise","Election of 1860 and Secession","Military Conflict in the Civil War","Government Policies During the Civil War","Reconstruction","Failure of Reconstruction","Comparison in Period 5"] },
      { id: 'unit6', name: "Period 6: 1865-1898", topics: ["Contextualizing Period 6","Westward Expansion: Economic Development","Westward Expansion: Social and Cultural Development","The “New South”","Technological Innovation","The Rise of Industrial Capitalism","Labor in the Gilded Age","Immigration and Migration in the Gilded Age","Responses to Immigration in the Gilded Age","Development of the Middle Class","Reform in the Gilded Age","Controversies over the Role of Government in the Gilded Age","Politics in the Gilded Age","Continuity and Change in Period 6"] },
      { id: 'unit7', name: "Period 7: 1890-1945", topics: ["Contextualizing Period 7","Imperialism: Debates","The Spanish–American War","The Progressives","World War I: Military and Diplomacy","World War I: Home Front","1920s: Innovations in Communication and Technology","1920s: Cultural and Political Controversies","The Great Depression","The New Deal","Interwar Foreign Policy","World War II: Mobilization","World War II: Military","Postwar Diplomacy","Comparison in Period 7"] },
      { id: 'unit8', name: "Period 8: 1945-1980", topics: ["Contextualizing Period 8","The Cold War from 1945 to 1980","The Red Scare","Economy After 1945","Culture After 1945","Early Steps in the Civil Rights Movement (1940s and 1950s)","America as a World Power","The Vietnam War","The Great Society","The African American Civil Rights Movement (1960s)","The Civil Rights Movement Expands","Youth Culture of the 1960s","The Environment and Natural Resources from 1968 to 1980","Society in Transition","Continuity and Change in Period 8"] },
      { id: 'unit9', name: "Period 9: 1980-Present", topics: ["Conservative resurgence","End of Cold War","Technology and globalization","9/11 and War on Terror","Economic challenges"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  // Keep backward compatibility
  'AP European History': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 55, questions: 55, description: 'European historical analysis' },
      {
        id: 'frq',
        name: 'Free Response Questions',
        time: 140,
        questions: 5,
        description: 'Choose specific FRQ types or take all written responses',
        subSections: [
          { id: 'saq-only', name: 'SAQ Only', time: 40, questions: 3, description: 'Short Answer Questions only' },
          { id: 'dbq-only', name: 'DBQ Only', time: 60, questions: 1, description: 'Document-Based Question only' },
          { id: 'leq-only', name: 'LEQ Only', time: 40, questions: 1, description: 'Long Essay Question only' },
          { id: 'all-frq', name: 'All FRQs', time: 140, questions: 5, description: 'SAQ + DBQ + LEQ' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 195, questions: 60, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Renaissance and Exploration', periods: 'c. 1450-1648', topics: ['Italian Renaissance', 'Northern Renaissance', 'Age of Exploration', 'Commercial Revolution'] },
      { id: 'unit2', name: 'Unit 2: Age of Reformation', periods: 'c. 1450-1648', topics: ['Protestant Reformation', 'Catholic Reformation', 'Religious Wars', 'Witchcraft Trials'] },
      { id: 'unit3', name: 'Unit 3: Absolutism and Constitutionalism', periods: 'c. 1648-1815', topics: ['Louis XIV', 'Peter the Great', 'English Civil War', 'Glorious Revolution'] },
      { id: 'unit4', name: 'Unit 4: Scientific, Philosophical, and Political Developments', periods: 'c. 1648-1815', topics: ['Scientific Revolution', 'Enlightenment', 'Enlightened Despotism'] },
      { id: 'unit5', name: 'Unit 5: Conflict, Crisis, and Reaction', periods: 'c. 1648-1815', topics: ['French Revolution', 'Napoleonic Era', 'Congress of Vienna'] },
      { id: 'unit6', name: 'Unit 6: Industrialization and Its Effects', periods: 'c. 1815-1914', topics: ['Industrial Revolution', 'Nationalism', 'Liberalism', 'Socialism'] },
      { id: 'unit7', name: 'Unit 7: 19th-Century Perspectives and Political Developments', periods: 'c. 1815-1914', topics: ['Unification of Germany', 'Unification of Italy', 'New Imperialism', 'Fin de Siecle'] },
      { id: 'unit8', name: 'Unit 8: 20th-Century Global Conflicts', periods: 'c. 1914-present', topics: ['World War I', 'Russian Revolution', 'Interwar Period', 'World War II'] },
      { id: 'unit9', name: 'Unit 9: Cold War and Contemporary Europe', periods: 'c. 1945-present', topics: ['Cold War', 'Decolonization', 'European Integration', 'Fall of Communism'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP English Language and Composition': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 60, questions: 45, description: 'Reading comprehension and rhetorical analysis' },
      {
        id: 'frq',
        name: 'Free Response Questions',
        time: 135,
        questions: 3,
        description: 'Choose specific essay types or take all essays',
        subSections: [
          { id: 'synthesis-only', name: 'Synthesis Essay Only', time: 45, questions: 1, description: 'Argument using multiple sources' },
          { id: 'rhetorical-only', name: 'Rhetorical Analysis Only', time: 45, questions: 1, description: 'Analysis of rhetorical strategies' },
          { id: 'argument-only', name: 'Argument Essay Only', time: 45, questions: 1, description: 'Evidence-based argument essay' },
          { id: 'all-essays', name: 'All Essays', time: 135, questions: 3, description: 'Complete essay section' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 195, questions: 48, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Rhetorical Situation, Claims, and Evidence', topics: ['Rhetorical situation', 'Claims vs. facts', 'Types of evidence', 'Embedding evidence'] },
      { id: 'unit2', name: 'Unit 2: Audience, Appeals, Evidence, and Thesis', topics: ['Audience values and needs', 'Appeals', 'Purposes of evidence', 'Sufficient evidence', 'Thesis'] },
      { id: 'unit3', name: 'Unit 3: Commentary, Line of Reasoning, and Synthesis', topics: ['Commentary', 'Line of reasoning', 'Synthesis and citation', 'Narration and cause-effect'] },
      { id: 'unit4', name: 'Unit 4: Introductions, Conclusions, and Methods of Development', topics: ['Introductions', 'Conclusions', 'Comparison-contrast', 'Definition and description'] },
      { id: 'unit5', name: 'Unit 5: Coherence, Transitions, and Word Choice', topics: ['Coherence', 'Transitions', 'Connotation and denotation', 'Precise word choice'] },
      { id: 'unit6', name: 'Unit 6: Sources, Bias, and Tone', topics: ['Source credibility', 'Bias and limitations', 'Revising a thesis', 'Tone and shifts'] },
      { id: 'unit7', name: 'Unit 7: Qualifying Claims, Syntax, and Punctuation', topics: ['Qualifying claims', 'Coordination and subordination', 'Sentence emphasis', 'Punctuation for purpose'] },
      { id: 'unit8', name: 'Unit 8: Comparisons, Style, and Audience', topics: ['Comparisons and analogies', 'Diction and credibility', 'Style and irony', 'Modifiers and parentheticals'] },
      { id: 'unit9', name: 'Unit 9: Counterarguments and Complexity', topics: ['Entering the conversation', 'Concession', 'Rebuttal and refutation', 'Transitions to counterarguments'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP English Literature and Composition': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 60, questions: 55, description: 'Reading comprehension and literary analysis' },
      {
        id: 'frq',
        name: 'Free Response Questions',
        time: 120,
        questions: 3,
        description: 'Choose specific essay types or take all essays',
        subSections: [
          { id: 'poetry-only', name: 'Poetry Analysis Only', time: 40, questions: 1, description: 'Poetry analysis essay' },
          { id: 'prose-only', name: 'Prose Analysis Only', time: 40, questions: 1, description: 'Prose passage analysis essay' },
          { id: 'open-only', name: 'Open Question Only', time: 40, questions: 1, description: 'Literary argument essay' },
          { id: 'all-essays', name: 'All Essays', time: 120, questions: 3, description: 'All three essay types' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 58, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Short Fiction I', topics: ['Character', 'Setting', 'Structure', 'Narration'] },
      { id: 'unit2', name: 'Unit 2: Poetry I', topics: ['Speaker', 'Imagery', 'Figurative language', 'Sound and rhythm'] },
      { id: 'unit3', name: 'Unit 3: Longer Fiction or Drama I', topics: ['Character development', 'Plot structure', 'Conflict', 'Point of view'] },
      { id: 'unit4', name: 'Unit 4: Short Fiction II', topics: ['Complexity', 'Ambiguity', 'Irony', 'Symbolism'] },
      { id: 'unit5', name: 'Unit 5: Poetry II', topics: ['Tone', 'Mood', 'Allusion', 'Form and meter'] },
      { id: 'unit6', name: 'Unit 6: Longer Fiction or Drama II', topics: ['Theme', 'Motif', 'Literary devices', 'Historical context'] },
      { id: 'unit7', name: 'Unit 7: Short Fiction III', topics: ['Comparative analysis', 'Multiple interpretations', 'Critical perspectives'] },
      { id: 'unit8', name: 'Unit 8: Poetry III', topics: ['Complex poetry', 'Intertextuality', 'Cultural contexts'] },
      { id: 'unit9', name: 'Unit 9: Longer Fiction or Drama III', topics: ['Synthesis', 'Literary criticism', 'Reader response'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Comparative Government and Politics': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 60, questions: 55, description: 'Comparative political systems and concepts' },
      { id: 'frq', name: 'Free Response', time: 90, questions: 4, description: 'Concept Application, Quantitative Analysis, Comparative Analysis, Argument Essay' },
      { id: 'full', name: 'Full Practice Test', time: 150, questions: 59, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Political Systems, Regimes, and Governments', topics: ['Democratic and authoritarian regimes', 'Parliamentary and presidential systems', 'Federal and unitary systems'] },
      { id: 'unit2', name: 'Unit 2: Political Institutions', topics: ['Legislatures', 'Executives', 'Judiciaries', 'Bureaucracies'] },
      { id: 'unit3', name: 'Unit 3: Political Culture and Participation', topics: ['Political socialization', 'Political participation', 'Political culture', 'Civil society'] },
      { id: 'unit4', name: 'Unit 4: Party and Electoral Systems', topics: ['Electoral systems', 'Political parties', 'Interest groups', 'Social movements'] },
      { id: 'unit5', name: 'Unit 5: Political and Economic Changes and Development', topics: ['Economic liberalization', 'Democratization', 'Globalization', 'Political development'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Physics 2: Algebra-Based': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 85, questions: 42, description: 'Advanced physics concepts' },
      { id: 'frq', name: 'Free Response', time: 95, questions: 4, description: 'Complex problem solving and lab analysis' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Unit 9: Thermodynamics", topics: ["The Ideal Gas Law","Thermal Energy Transfer and Equilibrium","Specific Heat and Thermal Conductivity","Entropy and the Second Law of Thermodynamics"] },
      { id: 'unit2', name: "Unit 10: Electric Force, Field, and Potential", topics: ["Conservation of Electric Charge and the Process of Charging","Electric Potential Energy","Electric Potential","Capacitors","Conservation of Electric Energy"] },
      { id: 'unit3', name: "Unit 11: Electric Circuits", topics: ["Electric Current","Simple Circuits","Resistance, Resistivity, and Ohm’s Law","Electric Power","Kirchhoff’s Loop Rule","Kirchhoff’s Junction Rule"] },
      { id: 'unit4', name: "Unit 12: Magnetism and Electromagnetism", topics: ["Magnetic Fields"] },
      { id: 'unit5', name: "Unit 13: Geometric Optics", topics: ["Reflection","Images Formed by Mirrors","Refraction","Images Formed by Lenses"] },
      { id: 'unit6', name: "Unit 14: Waves, Sound, and Physical Optics", topics: ["The Doppler Effect","Properties of Wave Pulses and Waves","Periodic Waves","Boundary Behavior of Waves and Polarization","Electromagnetic Waves","Diffraction"] },
      { id: 'unit7', name: "Unit 15: Modern Physics", topics: ["Quantum Theory and Wave-Particle Duality","The Bohr Model of Atomic Structure","Emission and Absorption Spectra","Blackbody Radiation","The Photoelectric Effect","Compton Scattering"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP World History: Modern': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 55, questions: 55, description: 'Global historical analysis' },
      {
        id: 'frq',
        name: 'Free Response Questions',
        time: 140,
        questions: 5,
        description: 'Choose specific FRQ types or take all written responses',
        subSections: [
          { id: 'saq-only', name: 'SAQ Only', time: 40, questions: 3, description: 'Short Answer Questions only' },
          { id: 'dbq-only', name: 'DBQ Only', time: 60, questions: 1, description: 'Document-Based Question only' },
          { id: 'leq-only', name: 'LEQ Only', time: 40, questions: 1, description: 'Long Essay Question only' },
          { id: 'all-frq', name: 'All FRQs', time: 140, questions: 5, description: 'SAQ + DBQ + LEQ' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 195, questions: 60, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: The Global Tapestry', periods: 'c. 1200-1450', topics: ['Song Dynasty', 'Dar al-Islam', 'South and Southeast Asia', 'State building in the Americas'] },
      { id: 'unit2', name: 'Unit 2: Networks of Exchange', periods: 'c. 1200-1450', topics: ['Silk Roads', 'Indian Ocean trading', 'Trans-Saharan trade', 'Cultural consequences of connectivity'] },
      { id: 'unit3', name: 'Unit 3: Land-Based Empires', periods: 'c. 1450-1750', topics: ['Empires expand', 'Administration of empires', 'Belief systems', 'Comparison of methods of imperial expansion'] },
      { id: 'unit4', name: 'Unit 4: Transoceanic Interconnections', periods: 'c. 1450-1750', topics: ['Technological innovations', 'Exploration', 'Columbian Exchange', 'Maritime empires'] },
      { id: 'unit5', name: 'Unit 5: Revolutions', periods: 'c. 1750-1900', topics: ['Enlightenment', 'Nationalism and revolutions', 'Industrial Revolution', 'Comparison of revolutions'] },
      { id: 'unit6', name: 'Unit 6: Consequences of Industrialization', periods: 'c. 1750-1900', topics: ['Rationales for imperialism', 'State expansion', 'Indigenous responses to state expansion', 'Global migration'] },
      { id: 'unit7', name: 'Unit 7: Global Conflict', periods: 'c. 1900-present', topics: ['Shifting power after 1900', 'World War I', 'Interwar period', 'World War II'] },
      { id: 'unit8', name: 'Unit 8: Cold War and Decolonization', periods: 'c. 1900-present', topics: ['Setting the stage for the Cold War', 'The Cold War', 'Decolonization after 1900', 'Newly independent states'] },
      { id: 'unit9', name: 'Unit 9: Globalization', periods: 'c. 1900-present', topics: ['Advances in technology and exchange', 'Technological advances', 'Disease and epidemics', 'Economics of globalization'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Psychology': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 75, description: 'Psychological concepts and research methods' },
      { id: 'frq', name: 'Free Response', time: 70, questions: 2, description: 'Article Analysis Question and Evidence-Based Question' },
      { id: 'full', name: 'Full Practice Test', time: 160, questions: 77, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Biological Bases of Behavior", topics: ["Interaction of Heredity and Environment","The Neuron and Neural Firing"] },
      { id: 'unit2', name: "Unit 2: Cognition", topics: ["Perception","Thinking, Problem-Solving, Judgments, and Decision-Making","Introduction to Memory","Encoding Memories","Storing Memories","Retrieving Memories"] },
      { id: 'unit3', name: "Unit 3: Development and Learning", topics: ["Themes and Methods in Developmental Psychology","Physical Development Across the Lifespan","Gender and Sexual Orientation","Cognitive Development Across the Lifespan","Communication and Language Development","Social-Emotional Development Across the Lifespan"] },
      { id: 'unit4', name: "Unit 4: Social Psychology and Personality", topics: ["Attribution Theory and Person Perception","Attitude Formation and Attitude Change","Psychodynamic and Humanistic Theories of Personality","Social-Cognitive and Trait Theories of Personality"] },
      { id: 'unit5', name: "Unit 5: Mental and Physical Health", topics: ["Introduction to Health Psychology","Positive Psychology","Explaining and Classifying Psychological Disorders","Treatment of Psychological Disorders"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Environmental Science': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 80, description: 'Environmental concepts and data analysis' },
      { id: 'frq', name: 'Free Response', time: 70, questions: 3, description: 'Design investigation, analyze problems, solve with calculations' },
      { id: 'full', name: 'Full Practice Test', time: 160, questions: 83, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: The Living World: Ecosystems', topics: ['Introduction to ecosystems', 'Terrestrial biomes', 'Aquatic biomes', 'Carbon cycle'] },
      { id: 'unit2', name: 'Unit 2: The Living World: Biodiversity', topics: ['Biodiversity', 'Ecosystem services', 'Island biogeography', 'Ecological tolerance'] },
      { id: 'unit3', name: 'Unit 3: Populations', topics: ['Population ecology', 'Human population dynamics', 'Demographic transition'] },
      { id: 'unit4', name: 'Unit 4: Earth Systems and Resources', topics: ['Plate tectonics', 'Soil formation', 'Atmosphere', 'Global wind patterns'] },
      { id: 'unit5', name: 'Unit 5: Land and Water Use', topics: ['Tragedy of the commons', 'Clearcutting', 'Green revolution', 'Impacts of irrigation'] },
      { id: 'unit6', name: 'Unit 6: Energy Resources and Consumption', topics: ['Renewable energy', 'Fossil fuels', 'Nuclear power', 'Energy conservation'] },
      { id: 'unit7', name: 'Unit 7: Atmospheric Pollution', topics: ['Air pollution', 'Photochemical smog', 'Acid rain', 'Ozone depletion'] },
      { id: 'unit8', name: 'Unit 8: Aquatic and Terrestrial Pollution', topics: ['Water pollution', 'Solid waste', 'Waste reduction methods', 'Sewage treatment'] },
      { id: 'unit9', name: 'Unit 9: Global Change', topics: ['Stratospheric ozone depletion', 'Global warming', 'Ocean warming', 'Invasive species'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Macroeconomics': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 70, questions: 60, description: 'Macroeconomic concepts and graphs' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 60,
        questions: 3,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'long-frq', name: 'Long FRQ Only', time: 25, questions: 1, description: 'Long economic analysis question' },
          { id: 'short-frq', name: 'Short FRQs Only', time: 35, questions: 2, description: 'Short response questions' },
          { id: 'all-frq', name: 'All FRQs', time: 60, questions: 3, description: '1 Long + 2 Short FRQs' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 130, questions: 63, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Basic Economic Concepts' },
      { id: 'unit2', name: 'Unit 2: Economic Indicators and the Business Cycle' },
      { id: 'unit3', name: 'Unit 3: National Income and Price Determination' },
      { id: 'unit4', name: 'Unit 4: Financial Sector' },
      { id: 'unit5', name: 'Unit 5: Long-Run Consequences of Stabilization Policies' },
      { id: 'unit6', name: 'Unit 6: Open Economy—International Trade and Finance' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Microeconomics': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 70, questions: 60, description: 'Microeconomic concepts and market analysis' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 60,
        questions: 3,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'long-frq', name: 'Long FRQ Only', time: 25, questions: 1, description: 'Long market analysis question' },
          { id: 'short-frq', name: 'Short FRQs Only', time: 35, questions: 2, description: 'Short response questions' },
          { id: 'all-frq', name: 'All FRQs', time: 60, questions: 3, description: '1 Long + 2 Short FRQs' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 130, questions: 63, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Basic Economic Concepts' },
      { id: 'unit2', name: 'Unit 2: Supply and Demand' },
      { id: 'unit3', name: 'Unit 3: Production, Cost, and the Perfect Competition Model' },
      { id: 'unit4', name: 'Unit 4: Imperfect Competition' },
      { id: 'unit5', name: 'Unit 5: Factor Markets' },
      { id: 'unit6', name: 'Unit 6: Market Failure and the Role of Government' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP U.S. Government and Politics': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 80, questions: 55, description: 'Political concepts and institutions' },
      { id: 'frq', name: 'Free Response', time: 100, questions: 4, description: 'Concept Application, Quantitative Analysis, Court Comparison, Argumentative Essay' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 59, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Foundations of American Democracy' },
      { id: 'unit2', name: 'Unit 2: Interactions Among Branches of Government' },
      { id: 'unit3', name: 'Unit 3: Civil Liberties and Civil Rights' },
      { id: 'unit4', name: 'Unit 4: American Political Ideologies and Beliefs' },
      { id: 'unit5', name: 'Unit 5: Political Participation' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Human Geography': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 60, questions: 60, description: 'Geographic concepts and spatial analysis' },
      { id: 'frq', name: 'Free Response', time: 75, questions: 3, description: 'Concept application, spatial analysis, data interpretation' },
      { id: 'full', name: 'Full Practice Test', time: 135, questions: 63, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Thinking Geographically' },
      { id: 'unit2', name: 'Unit 2: Population and Migration Patterns and Processes' },
      { id: 'unit3', name: 'Unit 3: Cultural Patterns and Processes' },
      { id: 'unit4', name: 'Unit 4: Political Patterns and Processes' },
      { id: 'unit5', name: 'Unit 5: Agriculture and Rural Land-Use Patterns and Processes' },
      { id: 'unit6', name: 'Unit 6: Cities and Urban Land-Use Patterns and Processes' },
      { id: 'unit7', name: 'Unit 7: Industrial and Economic Development Patterns and Processes' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  // Text-only practice: listening (MCQ Part A) and the spoken tasks need audio,
  // so tests use Reading (Part B) and the written task(s), per the current CED.
  'AP French Language and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 40, questions: 30, description: 'Reading (Part B); listening needs audio' },
      { id: 'frq', name: 'Free Response', time: 40, questions: 1, description: 'Argumentative Essay (the written task)' },
      { id: 'full', name: 'Full Practice Test', time: 80, questions: 31, description: 'Reading and the argumentative essay' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Families and Communities' },
      { id: 'unit2', name: 'Unit 2: Language and Culture' },
      { id: 'unit3', name: 'Unit 3: Art and Creativity' },
      { id: 'unit4', name: 'Unit 4: Science and Technology' },
      { id: 'unit5', name: 'Unit 5: Contemporary Life' },
      { id: 'unit6', name: 'Unit 6: Global Contexts' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP German Language and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 40, questions: 30, description: 'Reading (Part B); listening needs audio' },
      { id: 'frq', name: 'Free Response', time: 40, questions: 1, description: 'Argumentative Essay (the written task)' },
      { id: 'full', name: 'Full Practice Test', time: 80, questions: 31, description: 'Reading and the argumentative essay' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Families and Communities' },
      { id: 'unit2', name: 'Unit 2: Language and Culture' },
      { id: 'unit3', name: 'Unit 3: Art and Creativity' },
      { id: 'unit4', name: 'Unit 4: Science and Technology' },
      { id: 'unit5', name: 'Unit 5: Contemporary Life' },
      { id: 'unit6', name: 'Unit 6: Global Contexts' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Spanish Language and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 40, questions: 30, description: 'Reading (Part B); listening needs audio' },
      { id: 'frq', name: 'Free Response', time: 40, questions: 1, description: 'Argumentative Essay (the written task)' },
      { id: 'full', name: 'Full Practice Test', time: 80, questions: 31, description: 'Reading and the argumentative essay' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Families and Communities' },
      { id: 'unit2', name: 'Unit 2: Language and Culture' },
      { id: 'unit3', name: 'Unit 3: Art and Creativity' },
      { id: 'unit4', name: 'Unit 4: Science and Technology' },
      { id: 'unit5', name: 'Unit 5: Contemporary Life' },
      { id: 'unit6', name: 'Unit 6: Global Contexts' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Spanish Literature and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 60, questions: 50, description: 'Reading analysis (Part B); listening needs audio' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 100,
        questions: 4,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'short-answer', name: 'Short Answer Only', time: 30, questions: 2, description: '2 Short Answer Questions' },
          { id: 'essays', name: 'Essays Only', time: 70, questions: 2, description: 'Text Analysis + Thematic Essay' },
          { id: 'all-frq', name: 'All FRQs', time: 100, questions: 4, description: '2 Short Answer + 2 Essays' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 160, questions: 54, description: 'Reading and all four free-response questions' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: La época medieval' },
      { id: 'unit2', name: 'Unit 2: El siglo XVI' },
      { id: 'unit3', name: 'Unit 3: El siglo XVII' },
      { id: 'unit4', name: 'Unit 4: La literatura romántica, realista y naturalista' },
      { id: 'unit5', name: 'Unit 5: La Generación del 98 y el Modernismo' },
      { id: 'unit6', name: 'Unit 6: Teatro y poesía del siglo XX' },
      { id: 'unit7', name: 'Unit 7: El Boom latinoamericano' },
      { id: 'unit8', name: 'Unit 8: Escritores contemporáneos de Estados Unidos y España' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Italian Language and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 40, questions: 30, description: 'Reading (Part B); listening needs audio' },
      { id: 'frq', name: 'Free Response', time: 40, questions: 1, description: 'Argumentative Essay (the written task)' },
      { id: 'full', name: 'Full Practice Test', time: 80, questions: 31, description: 'Reading and the argumentative essay' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Families and Communities' },
      { id: 'unit2', name: 'Unit 2: Language and Culture' },
      { id: 'unit3', name: 'Unit 3: Art and Creativity' },
      { id: 'unit4', name: 'Unit 4: Science and Technology' },
      { id: 'unit5', name: 'Unit 5: Contemporary Life' },
      { id: 'unit6', name: 'Unit 6: Global Contexts' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Japanese Language and Culture': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 40, questions: 30, description: 'Reading (Part B); listening needs audio' },
      { id: 'frq', name: 'Free Response', time: 30, questions: 2, description: 'Story Narration and Email Response (written tasks)' },
      { id: 'full', name: 'Full Practice Test', time: 70, questions: 32, description: 'Reading and written tasks' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Families and Communities' },
      { id: 'unit2', name: 'Unit 2: Language and Culture' },
      { id: 'unit3', name: 'Unit 3: Art and Creativity' },
      { id: 'unit4', name: 'Unit 4: Science and Technology' },
      { id: 'unit5', name: 'Unit 5: Contemporary Life' },
      { id: 'unit6', name: 'Unit 6: Global Contexts' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Latin': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 65, questions: 52, description: 'Sight and syllabus prose and poetry sets' },
      { id: 'frq', name: 'Free Response', time: 115, questions: 5, description: 'Translation, analysis, and essay on Pliny and Vergil' },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 57, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Teacher’s Choice – Latin Prose' },
      { id: 'unit2', name: 'Unit 2: Pliny’s Letters: Eruption of Mt. Vesuvius' },
      { id: 'unit3', name: 'Unit 3: Pliny’s Letters: Ghosts and Apparitions, Letters to Trajan and Calpurnia' },
      { id: 'unit4', name: 'Unit 4: Teacher’s Choice – Latin Poetry and Vergil’s Aeneid' },
      { id: 'unit5', name: 'Unit 5: Vergil’s Aeneid, Excerpts from Books 4, 6, 7, 11, and 12' },
      { id: 'unit6', name: 'Unit 6: Course Project and Teacher’s Choice – Latin Poetry' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  // 60 MCQ (70 min); Section II is 3 SAQs and a DBQ (85 min). The project
  // validation question depends on the student's own project, so it's left out.
  'AP African American Studies': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 70, questions: 60, description: 'Source-based sets on texts, images, and data' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 85,
        questions: 4,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'saq-only', name: 'SAQ Only', time: 40, questions: 3, description: 'Three short-answer questions' },
          { id: 'dbq-only', name: 'DBQ Only', time: 45, questions: 1, description: 'Document-based question' },
          { id: 'all-frq', name: 'All FRQs', time: 85, questions: 4, description: '3 SAQs + DBQ' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 155, questions: 64, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Origins of the African Diaspora' },
      { id: 'unit2', name: 'Unit 2: Freedom, Enslavement, and Resistance' },
      { id: 'unit3', name: 'Unit 3: The Practice of Freedom' },
      { id: 'unit4', name: 'Unit 4: Movements and Debates' }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Art History': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 60, questions: 80, description: 'Art identification, analysis, and attribution' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 120,
        questions: 6,
        description: 'Choose FRQ type or take all',
        subSections: [
          { id: 'short-frq', name: 'Short FRQs Only', time: 60, questions: 4, description: '4 short FRQ questions' },
          { id: 'long-frq', name: 'Long FRQs Only', time: 60, questions: 2, description: '2 long essay questions' },
          { id: 'all-frq', name: 'All FRQs', time: 120, questions: 6, description: '4 Short + 2 Long FRQs' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 180, questions: 86, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Global Prehistory, 30,000–500 B.C.E.", topics: ["Cultural Influences on Prehistoric Art","Materials, Processes, and Techniques in Prehistoric Art","Theories and Interpretations of Prehistoric Art"] },
      { id: 'unit2', name: "Unit 2: Ancient Mediterranean, 3500 B.C.E.–300 C.E.", topics: ["Interactions Within and Across Cultures in Ancient Mediterranean Art","Purpose and Audience in Ancient Mediterranean Art","Theories and Interpretations of Ancient Mediterranean Art"] },
      { id: 'unit3', name: "Unit 3: Early Europe and Colonial Americas, 200–1750 C.E.", topics: ["Purpose and Audience in Early European and Colonial American Art"] },
      { id: 'unit4', name: "Unit 4: Later Europe and Americas, 1750–1980 C.E.", topics: ["Purpose and Audience in Later European and American Art","Theories and Interpretations of Later European and American Art"] },
      { id: 'unit5', name: "Unit 5: Indigenous Americas, 1000 B.C.E.–1980 C.E.", topics: ["Interactions Within and Across Cultures in Indigenous American Art","Materials, Processes, and Techniques in Indigenous American Art","Purpose and Audience in Indigenous American Art","Theories and Interpretations of Indigenous American Art"] },
      { id: 'unit6', name: "Unit 6: Africa, 1100–1980 C.E.", topics: ["Cultural Contexts of African Art","Purpose and Audience in African Art","Theories and Interpretations of African Art"] },
      { id: 'unit7', name: "Unit 7: West and Central Asia, 500 B.C.E.–1980 C.E.", topics: ["Materials, Processes, and Techniques in West and Central Asian Art","Purpose and Audience in West and Central Asian Art","Interactions Within and Across Cultures in West and Central Asian Art"] },
      { id: 'unit8', name: "Unit 8: South, East, and Southeast Asia, 300 B.C.E.–1980 C.E.", topics: ["Purpose and Audience in South, East, and Southeast Asian Art","Theories and Interpretations of South, East, and Southeast Asian Art"] },
      { id: 'unit9', name: "Unit 9: The Pacific, 700–1980 C.E.", topics: ["Materials, Processes, and Techniques in Pacific Art","Interactions Within and Across Cultures in Pacific Art","Theories and Interpretations of Pacific Art"] },
      { id: 'unit10', name: "Unit 10: Global Contemporary, 1980 C.E. to Present", topics: ["Materials, Processes, and Techniques in Global Contemporary Art","Purpose and Audience in Global Contemporary Art","Interactions Within and Across Cultures in Global Contemporary Art","Theories and Interpretations of Global Contemporary Art"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  // Aural MCQs, dictation and sight-singing need audio, so practice covers the
  // nonaural MCQs (Part B) and the three written FRQs (Q5–7).
  'AP Music Theory': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 35, questions: 33, description: 'Nonaural (Part B); aural questions need audio' },
      { id: 'frq', name: 'Free Response', time: 45, questions: 3, description: 'Part-writing (figured bass, Roman numerals) and harmonization' },
      { id: 'full', name: 'Full Practice Test', time: 80, questions: 36, description: 'Nonaural MCQs and written FRQs' }
    ],
    units: [
      { id: 'unit1', name: "Unit 1: Music Fundamentals I: Pitch, Major Scales and Key Signatures, Rhythm, Meter, and Expressive Elements", topics: ["Pitch and Pitch Notation","Half Steps and Whole Steps","Major Scales and Scale Degrees","Major Keys and Key Signatures","Simple and Compound Beat Division"] },
      { id: 'unit2', name: "Unit 2: Music Fundamentals II: Minor Scales and Key Signatures, Melody, Timbre, and Texture", topics: ["Minor Scales: Natural, Harmonic, and Melodic","Other Scales: Chromatic, Whole-Tone, and Pentatonic","Interval Size and Quality","Interval Inversion and Compound Intervals","Transposing Instruments","Melodic Transposition"] },
      { id: 'unit3', name: "Unit 3: Music Fundamentals III: Triads and Seventh Chords", topics: ["Triad and Chord Qualities (M, m, d, A)","Diatonic Chords and Roman Numerals","Chord Inversions and Figures: Introduction to Figured Bass","Seventh Chords","Seventh Chord Inversions and Figures"] },
      { id: 'unit4', name: "Unit 4: Harmony and Voice Leading I: Chord Function, Cadence, and Phrase", topics: ["Soprano-Bass Counterpoint","SATB Voice Leading","Harmonic Progression, Functional Harmony, and Cadences","Voice Leading with Seventh Chords","Voice Leading with Seventh Chords in Inversions"] },
      { id: 'unit5', name: "Unit 5: Harmony and Voice Leading II: Chord Progressions and Predominant Function", topics: ["Adding Predominant Function IV (iv) and ii (ii°) to a Melodic Phrase","The vi (VI) Chord","Predominant Seventh Chords","The iii (III) Chord","Cadences and Predominant Function","Cadential 6 Chords"] },
      { id: 'unit6', name: "Unit 6: Harmony and Voice Leading III: Embellishments, Motives, and Melodic Devices", topics: ["Embellishing Tones: Identifying Passing Tones and Neighbor Tones","Embellishing Tones: Writing Passing Tones and Neighbor Tones","Motive and Motivic Transformation","Harmonic Sequence"] },
      { id: 'unit7', name: "Unit 7: Harmony and Voice Leading IV: Secondary Function", topics: ["Part Writing of Secondary Dominant Chords","Tonicization through Secondary Leading Tone Chords","Part Writing of Secondary Leading Tone Chords"] },
      { id: 'unit8', name: "Unit 8: Modes and Form", topics: ["Modes","Phrase Relationships","Common Formal Sections"] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  },
  'AP Precalculus': {
    sections: [
      { id: 'mcq', name: 'Multiple Choice', time: 105, questions: 42, description: 'Part A: 29Q (65min, no calc) + Part B: 13Q (40min, calc)' },
      {
        id: 'frq',
        name: 'Free Response',
        time: 70,
        questions: 4,
        description: 'Choose calculator vs non-calculator FRQs',
        subSections: [
          { id: 'calculator-frq', name: 'Calculator FRQ', time: 35, questions: 2, description: 'Graphing calculator required' },
          { id: 'no-calculator-frq', name: 'No Calculator FRQ', time: 35, questions: 2, description: 'No calculator permitted' },
          { id: 'all-frq', name: 'All FRQs', time: 70, questions: 4, description: 'Complete FRQ section' }
        ]
      },
      { id: 'full', name: 'Full Practice Test', time: 175, questions: 46, description: 'Complete exam simulation' }
    ],
    units: [
      { id: 'unit1', name: 'Unit 1: Polynomial and Rational Functions', topics: ['Polynomial functions', 'Rates of change', 'Complex zeros', 'Rational functions'] },
      { id: 'unit2', name: 'Unit 2: Exponential and Logarithmic Functions', topics: ['Exponential functions', 'Logarithmic functions', 'Exponential models', 'Composition'] },
      { id: 'unit3', name: 'Unit 3: Trigonometric and Polar Functions', topics: ['Periodic functions', 'Trigonometric functions', 'Trigonometric identities', 'Polar coordinates'] },
      { id: 'unit4', name: 'Unit 4: Functions Involving Parameters, Vectors, and Matrices', topics: ['Parametric functions', 'Vectors', 'Matrices', 'Linear transformations'] }
    ],
    difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
  }
};

// Default configuration for subjects not specifically defined
export const DEFAULT_CONFIG = {
  sections: [
    { id: 'mcq', name: 'Multiple Choice', time: 90, questions: 50, description: 'Content knowledge and application' },
    { id: 'frq', name: 'Free Response', time: 90, questions: 5, description: 'Extended written responses' },
    { id: 'full', name: 'Full Practice Test', time: 180, questions: 55, description: 'Complete exam simulation' }
  ],
  difficulties: ['Easy', 'Medium', 'Hard', 'Standard AP Test']
};

// Helper to get config for a subject with fallback to default
export const getTestConfig = (subject) => {
  return TEST_CONFIGURATIONS[subject] || DEFAULT_CONFIG;
};
