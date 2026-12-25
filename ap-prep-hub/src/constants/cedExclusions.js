/**
 * What each course's CED says the AP Exam does not assess: its exclusion and
 * boundary statements, condensed. Question writers (practice tests, tutor MCQ
 * mode, class assignments) get these so fresh questions stay in scope; a
 * generated AP Biology item once asked for Vmax and Km, which the course
 * leaves out. AP Computer Science A keeps its list in requiredMaterials.js,
 * where the tutor sees it too.
 *
 * Source: public/ced/*.pdf, "Exclusion Statement" and "Boundary Statement"
 * boxes (and the sentences saying "beyond the scope" or "not assessed").
 */
import { subjectName } from './subjects';

const EXCLUSIONS = {
  'AP Biology': [
    'The molecular structure of specific carbohydrate polymers, nucleotides or amino acids',
    'The equation for Gibbs free energy (the concept of energy is in scope)',
    'Steps, intermediates, molecular structures and enzyme names in the Calvin cycle, glycolysis and the Krebs cycle (ATP synthase is the one named enzyme)',
    // Not an exclusion box: the CED's enzyme topics (3.2-3.4) simply stop at
    // competitive and noncompetitive inhibition, described in words.
    'Enzyme kinetics terms: Vmax, Km, Michaelis-Menten, and uncompetitive or mixed inhibition. Inhibition questions use only "competitive" and "noncompetitive", described in words (maximum rate, how much substrate is needed)',
    'The full names of the specific electron carriers in the electron transport chain',
    'Specific cyclin-CDK pairs or growth factors',
    'Details of sexual reproduction cycles in particular plants and animals',
    'Names of DNA replication steps and enzymes other than DNA polymerase, ligase, RNA polymerase, helicase and topoisomerase',
    'Specific mutations and their effects; specific disorders caused by changes in chromosome number',
    'Details of individual genetic engineering techniques',
    'Specific behavioral or physiological mechanisms, communication mechanisms and community behavior systems',
  ],
  'AP Chemistry': [
    'Mass spectra of samples with several elements, or peaks from anything but singly charged monatomic ions',
    'Assigning quantum numbers to electrons; electron configurations of exceptions to the aufbau principle',
    'Specific crystal structures; deriving or drawing hybrid orbitals; hybridization involving d orbitals',
    'Interpreting phase diagrams; colligative properties; molality, percent by mass and percent by volume',
    'The terms "reducing agent" and "oxidizing agent"; memorized solubility rules beyond the ones the CED implies',
    'Lewis acid-base concepts',
    'Calculations with the Arrhenius equation; collecting data to detect a reaction intermediate',
    'The technical distinction between enthalpy and internal energy; the concept of state functions',
    'Converting between Kc and Kp; equilibria between a dissolved species and the same species as a gas',
    'Species concentrations along a polyprotic titration curve; the pH change when acid or base is added to a buffer; deriving the Henderson-Hasselbalch equation; solubility as a function of pH',
    'Labeling an electrode as positive or negative',
  ],
  'AP Calculus AB': [
    'The epsilon-delta definition of a limit',
    'BC-only topics: integration by parts, partial fractions, improper integrals, Euler\'s method, logistic models, arc length, parametric, polar and vector-valued functions, and series',
  ],
  'AP Calculus BC': [
    'The epsilon-delta definition of a limit',
    'Series tests other than the nth term test for divergence and the integral, comparison, limit comparison, alternating series and ratio tests',
  ],
  // Dropped in the 2026-27 revision; the current CED never mentions either.
  'AP Statistics': [
    'Geometric distributions',
    'Confidence intervals and significance tests for the slope of a regression line',
  ],
  'AP Precalculus': [
    'Half-angle identities, tangent sum and difference identities, and other identities the CED does not list',
    'Synthetic division (polynomial long division is in scope)',
    'Unit 4 is taught in the course but not assessed on the AP Exam; parametric functions there are limited to planar motion',
  ],
  'AP Physics 1: Algebra-Based': [
    'Force components on free-body diagrams (each force is drawn as one straight arrow from the object)',
    'Quantitative analysis of banked curves that need friction (only qualitative)',
    'Systems whose mass changes with time',
    'The direction of torque, angular momentum or angular impulse (magnitudes only)',
    'Rotational inertia of extended rigid bodies (given when needed); calculated inertia is limited to five or fewer objects in two dimensions',
    'Rolling friction; quantitative rolling with slipping',
    'Non-ideal fluids or partly filled pipes, unless stated',
  ],
  'AP Physics 2: Algebra-Based': [
    'The functional form of the Maxwell-Boltzmann distribution',
    'Quantitative treatment of the second law of thermodynamics (qualitative only)',
    'Batteries of different potential differences connected in parallel',
    'Equations for charging or discharging RC circuits between the initial and final states (qualitative only)',
    'Exact wavelength ranges within the electromagnetic spectrum (the ordering is in scope)',
  ],
  'AP Physics C: Mechanics': [
    'Force components on free-body diagrams (each force is drawn as one arrow)',
    'Proving or deriving Newton\'s shell theorem; Kepler\'s first and second laws',
    'Effective spring constants for springs not simply in series or in parallel',
    'Deriving rotational inertia by calculus except for thin rods (about a perpendicular axis) and thin shells, disks and bodies built from coaxial rings or shells (about their central axis)',
    'Rolling friction',
  ],
  'AP Physics C: Electricity and Magnetism': [
    'Finding the electric field or potential by integration, except for a long charged wire or cylinder, a thin ring (on its axis), a semicircular arc (at its center) and a finite line charge (collinear or on its perpendicular bisector)',
    'Gauss\'s law quantitatively, except for spherical, cylindrical or planar symmetry',
    'Biot-Savart calculations except on the perpendicular bisector of a straight wire, on the axis of a loop or at the center of an arc; Ampère\'s law except for long wires, long solenoids, and slabs or cylinders carrying a current density',
    'Deriving the speed of light from Maxwell\'s equations',
  ],
  'AP Psychology': [
    'Genetics specifics (genotype, phenotype, DNA, chromosomes, dominant and recessive genes)',
    'The sodium-potassium pump; endocrine glands other than the pituitary',
    'The psychoanalytic theory of dreams; psychosexual stages; Maslow\'s hierarchy of needs; expectancy theory',
    'Monocular depth cues other than those the CED lists',
    'Labeling or describing cognitive abilities and disabilities',
    'Stages of prenatal development (zygote, embryo, fetus)',
    'Delayed, trace, simultaneous and backward conditioning',
    'Names of specific theories of emotion',
    'Psychological disorders other than those in Topic 5.4',
  ],
  'AP Microeconomics': [
    'Indifference curves (equating marginal utility per dollar is in scope)',
    'Graphing quotas (their effect on quantity is in scope)',
    'Games with more than two players or two actions each, mixed strategies, and extensive-form games',
    'Graphs of inefficiency and policy under collusion',
    'Drawing a Lorenz curve or calculating a Gini coefficient',
  ],
  'AP Macroeconomics': [
    'Calculating the producer price index (PPI)',
  ],
  'AP Computer Science Principles': [
    'Specific implementations of binary search',
    'Range limits for real numbers',
    'Linked lists; traversing two lists in parallel with one index',
    'Formal algorithm analysis (Big-O) and mathematical proofs',
    'Specific heuristic solutions; deciding whether a problem is undecidable',
    'The mathematics of particular encryption methods',
  ],
  'AP Business with Personal Finance': [
    'Drawing or manipulating supply and demand graphs',
    'Calculating price elasticity of demand',
    'Net-sales adjustments, the makeup of cost of goods sold, nonoperating income and expenses (except interest), and items below the bottom line',
    'Unit 5 content (taught around the exam, not assessed on it)',
  ],
};

/** A prompt block naming what the course's AP Exam leaves out, or ''. */
export function cedExclusionsFor(subject) {
  const list = EXCLUSIONS[subjectName(subject)];
  if (!list) return '';
  return `OUT OF SCOPE (the College Board course description says the AP Exam does not assess these). Do not write questions that need them, in the stem, the key or a distractor:\n${list.map((x) => `- ${x}`).join('\n')}`;
}

export const EXCLUDED_COURSES = Object.keys(EXCLUSIONS);
