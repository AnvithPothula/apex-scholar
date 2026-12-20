// AP Calculus BC curriculum data
const calculusBC = {
  name: "AP Calculus BC",
  description: "Explore all topics of AP Calculus AB plus additional topics in sequences, series, parametric, polar, and vector-valued functions.",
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
    "Change: Calculus was developed to study change in functions across multiple representations",
    "Limits: Limits allow us to evaluate functions and determine convergence of infinite processes",
    "Analysis of Functions: Derivatives allow us to analyze complex functions including parametric and polar",
    "Integration and Accumulation: Integrals extend to infinite series, parametric, and polar contexts"
  ],
  // The BC units are spelled out rather than collapsed into a single
  // "Unit 1-8: All Calculus AB Topics" placeholder. BC genuinely examines all
  // ten units, and the placeholder meant a BC student could not filter practice
  // by any AB topic — the eight units they share with AB were invisible to the
  // unit picker. Weightings are the CED's published BC ranges.
  units: [
    { name: "Unit 1: Limits and Continuity", weight: "5-10%", topics: ["Introducing Calculus: Can Change Occur at an Instant?", "Defining Limits and Using Limit Notation", "Estimating Limit Values from Graphs", "Estimating Limit Values from Tables", "Determining Limits Using Algebraic Properties of Limits", "Determining Limits Using Algebraic Manipulation", "Selecting Procedures for Determining Limits", "Determining Limits Using the Squeeze Theorem", "Connecting Multiple Representations of Limits", "Exploring Types of Discontinuities", "Defining Continuity at a Point", "Confirming Continuity over an Interval", "Removing Discontinuities", "Connecting Infinite Limits and Vertical Asymptotes", "Connecting Limits at Infinity and Horizontal Asymptotes", "Working with the Intermediate Value Theorem (IVT)"] },
    { name: "Unit 2: Differentiation: Definition and Fundamental Properties", weight: "5-10%", topics: ["Defining Average and Instantaneous Rates of Change at a Point", "Defining the Derivative of a Function and Using Derivative Notation", "Estimating Derivatives of a Function at a Point", "Connecting Differentiability and Continuity: Determining When Derivatives Do and Do Not Exist", "Applying the Power Rule", "Derivative Rules: Constant, Sum, Difference, and Constant Multiple", "Derivatives of , sin x e x x , , and ln", "The Product Rule", "The Quotient Rule", "Finding the Derivatives of Tangent, Cotangent, Secant, and/or Cosecant Functions"] },
    { name: "Unit 3: Differentiation: Composite, Implicit, and Inverse Functions", weight: "5-10%", topics: ["The Chain Rule", "Implicit Differentiation", "Differentiating Inverse Functions", "Differentiating Inverse Trigonometric Functions", "Selecting Procedures for Calculating Derivatives", "Calculating Higher - Order Derivatives"] },
    { name: "Unit 4: Contextual Applications of Differentiation", weight: "5-10%", topics: ["Interpreting the Meaning of the Derivative in Context", "Straight-Line Motion: Connecting Position, Velocity, and Acceleration", "Rates of Change in Applied Contexts Other Than Motion", "Introduction to Related Rates", "Solving Related Rates Problems", "Approximating Values of a Function Using Local Linearity and Linearization", "Using L’Hospital’s Rule for Determining Limits of Indeterminate Forms"] },
    { name: "Unit 5: Analytical Applications of Differentiation", weight: "10-15%", topics: ["Using the Mean Value Theorem", "Extreme Value Theorem, Global Versus Local Extrema, and Critical Points", "Determining Intervals on Which a Function Is Increasing or Decreasing", "Using the First Derivative Test to Determine Relative (Local) Extrema", "Using the Candidates Test to Determine Absolute (Global) Extrema", "Determining Concavity of Functions over Their Domains", "Using the Second Derivative Test to Determine Extrema", "Sketching Graphs of Functions and Their Derivatives", "Connecting a Function, Its First Derivative, and Its Second Derivative", "Introduction to Optimization Problems", "Solving Optimization Problems", "Exploring Behaviors of Implicit Relations"] },
    { name: "Unit 6: Integration and Accumulation of Change", weight: "15-20%", topics: ["Exploring Accumulations of Change", "Approximating Areas with Riemann Sums", "Riemann Sums, Summation Notation, and Definite Integral Notation", "The Fundamental Theorem of Calculus and Accumulation Functions", "Interpreting the Behavior of Accumulation Functions Involving Area", "Applying Properties of Definite Integrals", "The Fundamental Theorem of Calculus and Definite Integrals", "Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation", "Integrating Using Substitution", "Integrating Functions Using Long Division and Completing the Square", "Integrating Using Integration by Parts", "Integrating Using Linear Partial Fractions", "Evaluating Improper Integrals", "Selecting Techniques for Antidifferentiation"] },
    { name: "Unit 7: Differential Equations", weight: "5-10%", topics: ["Modeling Situations with Differential Equations", "Verifying Solutions for Differential Equations", "Sketching Slope Fields", "Reasoning Using Slope Fields", "Approximating Solutions Using Euler’s Method", "Finding General Solutions Using Separation of Variables", "Finding Particular Solutions Using Initial Conditions and Separation of Variables", "Exponential Models with Differential Equations", "Logistic Models with Differential Equations"] },
    { name: "Unit 8: Applications of Integration", weight: "5-10%", topics: ["Finding the Average Value of a Function on an Interval", "Connecting Position, Velocity, and Acceleration of Functions Using Integrals", "Using Accumulation Functions and Definite Integrals in Applied Contexts", "Finding the Area Between Curves Expressed as Functions of x", "Finding the Area Between Curves Expressed as Functions of y", "Finding the Area Between Curves That Intersect at More Than Two Points", "Volumes with Cross Sections: Squares and Rectangles", "Volumes with Cross Sections: Triangles and Semicircles", "Volume with Disc Method: Revolving Around the or Axis", "Volume with Disc Method: Revolving Around Other Axes", "Volume with Washer Method: Revolving Around the or Axis", "Volume with Washer Method: Revolving Around Other Axes", "The Arc Length of a Smooth, Planar Curve and Distance Traveled"] },
    { name: "Unit 9: Parametric Equations, Polar Coordinates, and Vector-Valued Functions", weight: "10-15%", topics: ["Defining and Differentiating Parametric Equations", "Second Derivatives of Parametric Equations", "Finding Arc Lengths of Curves Given by Parametric Equations", "Defining and Differentiating Vector- Valued Functions", "Integrating Vector- Valued Functions", "Solving Motion Problems Using Parametric and Vector-Valued Functions", "Defining Polar Coordinates and Differentiating in Polar Form", "Find the Area of a Polar Region or the Area Bounded by a Single Polar Curve", "Finding the Area of the Region Bounded by Two Polar Curves"] },
    { name: "Unit 10: Infinite Sequences and Series", weight: "15-20%", topics: ["Defining Convergent and Divergent Infinite Series", "Working with Geometric Series", "The n th Term Test for Divergence", "Integral Test for Convergence", "Harmonic Series and -Series", "Comparison Tests for Convergence", "Alternating Series Test for Convergence", "Ratio Test for Convergence", "Determining Absolute or Conditional Convergence", "Alternating Series Error Bound", "Finding Taylor Polynomial Approximations of Functions", "Lagrange Error Bound", "Radius and Interval of Convergence of Power Series", "Finding Taylor or Maclaurin Series for a Function", "Representing Functions as Power Series"] }
  ],
  keySkills: [
    "Implementing mathematical processes: Use appropriate mathematical processes and tools across multiple representations",
    "Connecting representations: Translate between parametric, polar, Cartesian, and series representations",
    "Justification: Justify reasoning about convergence, series behavior, and advanced applications",
    "Communication and notation: Use correct notation for series, parametric, polar, and vector contexts"
  ],
  studyTips: [
    "Master all Calculus AB topics thoroughly before focusing on BC extensions",
    "Practice parametric and polar curve sketching and analysis",
    "Memorize common Taylor series (sin x, cos x, e^x, ln(1+x), etc.)",
    "Learn convergence tests systematically and know when to apply each",
    "Practice vector-valued function analysis for motion problems",
    "Understand the relationship between different coordinate systems",
    "Work with series manipulations and function representations",
    "Practice BC-specific free response question types regularly",
    "Use graphing technology to visualize parametric and polar curves",
    "Connect series concepts to previous integration and approximation work"
  ],
  commonTopics: [
    "All topics from Calculus AB curriculum",
    "Parametric curve analysis: derivatives, arc length, area",
    "Vector-valued functions and motion in a plane",
    "Polar coordinate curves and calculus applications",
    "Series convergence tests (ratio, comparison, integral, alternating)",
    "Taylor and Maclaurin series derivation and applications",
    "Power series representations and intervals of convergence",
    "Lagrange error bounds for polynomial approximations",
    "Geometric series and related convergent series",
    "Series manipulation and function approximation"
  ],
  additionalTopics: [
    "L'Hôpital's Rule extended applications",
    "Integration by parts with more complex functions",
    "Partial fraction decomposition",
    "Improper integrals and convergence",
    "Advanced differential equation techniques",
    "Euler's method with greater precision",
    "Logistic differential equations",
    "Advanced optimization in multiple contexts"
  ]
};

export default calculusBC;
