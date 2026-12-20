// AP Calculus AB curriculum data
const calculusAB = {
  name: "AP Calculus AB",
  description: "Learn about the fundamental concepts and methods of calculus, including limits, derivatives, integrals, and the Fundamental Theorem of Calculus.",
  examFormat: {
    duration: "3 hours 10 minutes",
    sections: [
      {name: "Multiple Choice Part A (no calculator)", questions: 29, time: "62 minutes", weight: "35%"},
      {name: "Multiple Choice Part B (graphing calculator required)", questions: 13, time: "38 minutes", weight: "15%"},
      {name: "Free Response Part A (graphing calculator required)", questions: 2, time: "30 minutes", weight: "16.7%"},
      {name: "Free Response Part B (no calculator)", questions: 4, time: "60 minutes", weight: "33.3%"}
    ]
  },
  bigIdeas: [
    "Change: Calculus was developed to study change in functions",
    "Limits: Limits allow us to evaluate functions at points of discontinuity and determine end behavior",
    "Analysis of Functions: Derivatives allow us to analyze the behavior of functions and solve optimization problems",
    "Integration and Accumulation: Integrals allow us to calculate accumulation and solve area and volume problems"
  ],
  units: [
    {
      name: "Unit 1: Limits and Continuity",
      weight: "10-15%",
      topics: ["Introducing Calculus: Can Change Occur at an Instant?", "Defining Limits and Using Limit Notation", "Estimating Limit Values from Graphs", "Estimating Limit Values from Tables", "Determining Limits Using Algebraic Properties of Limits", "Determining Limits Using Algebraic Manipulation", "Selecting Procedures for Determining Limits", "Determining Limits Using the Squeeze Theorem", "Connecting Multiple Representations of Limits", "Exploring Types of Discontinuities", "Defining Continuity at a Point", "Confirming Continuity over an Interval", "Removing Discontinuities", "Connecting Infinite Limits and Vertical Asymptotes", "Connecting Limits at Infinity and Horizontal Asymptotes", "Working with the Intermediate Value Theorem (IVT)"],
      keyConcepts: [
        "Intuitive and formal definition of limits",
        "One-sided limits and two-sided limits",
        "Squeeze theorem applications",
        "Types of discontinuities: removable, jump, infinite",
        "Continuity and differentiability relationship",
        "Intermediate Value Theorem",
        "End behavior and horizontal asymptotes"
      ],
      essentialKnowledge: [
        "A function is continuous at a point if the limit exists and equals the function value",
        "The Intermediate Value Theorem guarantees existence of solutions",
        "Limits can be evaluated using direct substitution, factoring, rationalization, or squeeze theorem",
        "Vertical asymptotes occur where limits approach infinity"
      ]
    },
    {
      name: "Unit 2: Differentiation: Definition and Fundamental Properties",
      weight: "10-15%",
      topics: ["Defining Average and Instantaneous Rates of Change at a Point", "Defining the Derivative of a Function and Using Derivative Notation", "Estimating Derivatives of a Function at a Point", "Connecting Differentiability and Continuity: Determining When Derivatives Do and Do Not Exist", "Applying the Power Rule", "Derivative Rules: Constant, Sum, Difference, and Constant Multiple", "Derivatives of , sin x e x x , , and ln", "The Product Rule", "The Quotient Rule", "Finding the Derivatives of Tangent, Cotangent, Secant, and/or Cosecant Functions"],
      keyConcepts: [
        "Definition of derivative as a limit",
        "Geometric interpretation as slope of tangent line",
        "Physical interpretation as instantaneous rate of change",
        "Power rule and basic derivative formulas",
        "Product and quotient rules",
        "Derivatives of trigonometric functions",
        "Higher-order derivatives"
      ],
      essentialKnowledge: [
        "The derivative represents instantaneous rate of change",
        "Differentiability implies continuity, but not vice versa",
        "Basic differentiation rules form the foundation for more complex derivatives",
        "Trigonometric derivatives follow specific patterns"
      ]
    },
    {
      name: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions",
      weight: "5-10%",
      topics: ["The Chain Rule", "Implicit Differentiation", "Differentiating Inverse Functions", "Differentiating Inverse Trigonometric Functions", "Selecting Procedures for Calculating Derivatives", "Calculating Higher - Order Derivatives"],
      keyConcepts: [
        "Chain rule for composite functions",
        "Implicit differentiation techniques",
        "Derivatives of inverse functions",
        "Inverse trigonometric function derivatives",
        "Logarithmic differentiation"
      ],
      essentialKnowledge: [
        "The chain rule is essential for differentiating composite functions",
        "Implicit differentiation allows finding derivatives when y cannot be solved explicitly",
        "Inverse function derivatives use the reciprocal relationship",
        "Proper selection of differentiation techniques is crucial for efficiency"
      ]
    },
    {
      name: "Unit 4: Contextual Applications of Differentiation",
      weight: "10-15%",
      topics: ["Interpreting the Meaning of the Derivative in Context", "Straight-Line Motion: Connecting Position, Velocity, and Acceleration", "Rates of Change in Applied Contexts Other Than Motion", "Introduction to Related Rates", "Solving Related Rates Problems", "Approximating Values of a Function Using Local Linearity and Linearization", "Using L’Hospital’s Rule for Determining Limits of Indeterminate Forms"],
      keyConcepts: [
        "Position, velocity, and acceleration relationships",
        "Related rates problem-solving strategies",
        "Linear approximation and tangent line equations",
        "L'Hôpital's rule for indeterminate forms",
        "Real-world applications of derivatives"
      ],
      essentialKnowledge: [
        "Derivatives model rates of change in various contexts",
        "Related rates problems connect multiple changing quantities",
        "Linear approximation provides estimates using tangent lines",
        "L'Hôpital's rule resolves indeterminate limit forms"
      ]
    },
    {
      name: "Unit 5: Analytical Applications of Differentiation",
      weight: "15-20%",
      topics: ["Using the Mean Value Theorem", "Extreme Value Theorem, Global Versus Local Extrema, and Critical Points", "Determining Intervals on Which a Function Is Increasing or Decreasing", "Using the First Derivative Test to Determine Relative (Local) Extrema", "Using the Candidates Test to Determine Absolute (Global) Extrema", "Determining Concavity of Functions over Their Domains", "Using the Second Derivative Test to Determine Extrema", "Sketching Graphs of Functions and Their Derivatives", "Connecting a Function, Its First Derivative, and Its Second Derivative", "Introduction to Optimization Problems", "Solving Optimization Problems", "Exploring Behaviors of Implicit Relations"],
      keyConcepts: [
        "Mean Value Theorem and its applications",
        "Critical points and extreme values",
        "First derivative test for local extrema",
        "Second derivative test and concavity",
        "Curve sketching techniques",
        "Optimization problem strategies",
        "Relationship between f, f', and f''"
      ],
      essentialKnowledge: [
        "The Mean Value Theorem connects average and instantaneous rates of change",
        "Critical points occur where the derivative is zero or undefined",
        "The first derivative determines intervals of increase/decrease",
        "The second derivative determines concavity and inflection points",
        "Optimization problems require finding absolute extrema on closed intervals"
      ]
    },
    {
      name: "Unit 6: Integration and Accumulation of Change",
      weight: "15-20%",
      topics: ["Exploring Accumulations of Change", "Approximating Areas with Riemann Sums", "Riemann Sums, Summation Notation, and Definite Integral Notation", "The Fundamental Theorem of Calculus and Accumulation Functions", "Interpreting the Behavior of Accumulation Functions Involving Area", "Applying Properties of Definite Integrals", "The Fundamental Theorem of Calculus and Definite Integrals", "Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation", "Integrating Using Substitution", "Integrating Functions Using Long Division and Completing the Square", "Selecting Techniques for Antidifferentiation"],
      keyConcepts: [
        "Riemann sums and definite integrals",
        "Fundamental Theorem of Calculus (both parts)",
        "Accumulation functions and their properties",
        "Basic integration techniques",
        "U-substitution method",
        "Properties of definite integrals"
      ],
      essentialKnowledge: [
        "Definite integrals represent accumulated change or area under curves",
        "The Fundamental Theorem of Calculus connects derivatives and integrals",
        "Accumulation functions show total change over intervals",
        "Integration techniques include substitution and algebraic manipulation"
      ]
    },
    {
      name: "Unit 7: Differential Equations",
      weight: "5-10%",
      topics: ["Modeling Situations with Differential Equations", "Verifying Solutions for Differential Equations", "Sketching Slope Fields", "Reasoning Using Slope Fields", "Finding General Solutions Using Separation of Variables", "Finding Particular Solutions Using Initial Conditions and Separation of Variables", "Exponential Models with Differential Equations"],
      keyConcepts: [
        "Differential equations as mathematical models",
        "Slope fields and solution curves",
        "Euler's method for numerical solutions",
        "Separation of variables technique",
        "Initial value problems",
        "Exponential growth and decay models"
      ],
      essentialKnowledge: [
        "Differential equations model relationships between functions and their derivatives",
        "Slope fields visualize families of solutions",
        "Euler's method provides numerical approximations",
        "Separation of variables solves certain types of differential equations",
        "Initial conditions determine particular solutions"
      ]
    },
    {
      name: "Unit 8: Applications of Integration",
      weight: "10-15%",
      topics: ["Finding the Average Value of a Function on an Interval", "Connecting Position, Velocity, and Acceleration of Functions Using Integrals", "Using Accumulation Functions and Definite Integrals in Applied Contexts", "Finding the Area Between Curves Expressed as Functions of x", "Finding the Area Between Curves Expressed as Functions of y", "Finding the Area Between Curves That Intersect at More Than Two Points", "Volumes with Cross Sections: Squares and Rectangles", "Volumes with Cross Sections: Triangles and Semicircles", "Volume with Disc Method: Revolving Around the or Axis", "Volume with Disc Method: Revolving Around Other Axes", "Volume with Washer Method: Revolving Around the or Axis", "Volume with Washer Method: Revolving Around Other Axes"],
      keyConcepts: [
        "Average value of functions",
        "Motion problems using integration",
        "Area between curves",
        "Volume of solids of revolution",
        "Disc and washer methods",
        "Cross-sectional area methods",
        "Integration in multiple contexts"
      ],
      essentialKnowledge: [
        "Integration calculates average values, areas, and volumes",
        "Area between curves requires careful setup of integrals",
        "Solids of revolution use disc and washer methods",
        "Cross-sectional methods apply to various geometric shapes",
        "Motion problems connect position, velocity, and acceleration through integration"
      ]
    }
  ],
  keySkills: [
    "Implementing mathematical processes: Use appropriate mathematical processes and tools",
    "Connecting representations: Translate between mathematical representations",
    "Justification: Justify reasoning and solutions using mathematical arguments",
    "Communication and notation: Use correct mathematical notation and communicate clearly"
  ],
  studyTips: [
    "Practice limit problems using multiple approaches (algebraic, graphical, numerical)",
    "Master the fundamental differentiation rules before moving to advanced topics",
    "Connect derivatives to graphs and real-world rate of change contexts",
    "Practice integration techniques systematically, starting with basic antiderivatives",
    "Understand both parts of the Fundamental Theorem of Calculus deeply",
    "Work on justification and clear communication of mathematical solutions",
    "Use graphing calculators effectively for analysis and verification",
    "Practice free response questions with proper mathematical notation",
    "Create concept maps linking limits, derivatives, and integrals",
    "Review trigonometric identities and algebra skills regularly"
  ],
  commonTopics: [
    "Limit evaluation using various techniques",
    "Derivative applications: tangent lines, rates of change, optimization",
    "Chain rule and implicit differentiation problems",
    "Related rates in real-world contexts",
    "Curve analysis using first and second derivatives",
    "Fundamental Theorem of Calculus applications",
    "Integration by substitution",
    "Area and volume calculations using integrals",
    "Differential equations and slope fields",
    "Motion problems connecting position, velocity, and acceleration"
  ]
};

export default calculusAB;
