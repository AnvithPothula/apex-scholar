import { AP_SUBJECTS } from './subjects';

// Subjects to exclude from diagnostics (no standard exam format or not suitable for practice tests)
const EXCLUDED_SUBJECTS = [
  'AP Music Theory',
  'AP Research', 
  'AP Seminar',
  'AP 2-D Art and Design',
  'AP 3-D Art and Design', 
  'AP Drawing'
];

// The site-wide description of these courses mentions free-response work, which
// a multiple-choice diagnostic doesn't have.
const WORLD_LANGUAGE = 'Reading and culture across the six course themes.';
const DIAGNOSTIC_DESCRIPTIONS = {
  'AP Biology': 'Cells, energetics, genetics, evolution and ecology.',
  'AP Calculus AB': 'Limits, derivatives, integrals and differential equations.',
  'AP Computer Science A': 'Java: classes, loops, arrays, ArrayLists and 2D arrays.',
  'AP Computer Science Principles': "Algorithms, data, the internet and computing's impact.",
  'AP English Language and Composition': 'Rhetorical analysis, argument, and close reading of nonfiction.',
  'AP English Literature and Composition': 'Poetry, prose fiction and drama.',
  'AP Environmental Science': 'Ecosystems, populations, energy and pollution.',
  'AP European History': 'Renaissance to the European Union.',
  'AP Psychology': 'Brain and behavior, cognition, development, learning and mental health.',
  'AP U.S. History': 'Colonization to the present.',
  'AP Chinese Language and Culture': WORLD_LANGUAGE,
  'AP French Language and Culture': WORLD_LANGUAGE,
  'AP German Language and Culture': WORLD_LANGUAGE,
  'AP Italian Language and Culture': WORLD_LANGUAGE,
  'AP Japanese Language and Culture': WORLD_LANGUAGE,
  'AP Spanish Language and Culture': WORLD_LANGUAGE,
};

// Filtered subjects for diagnostics
export const DIAGNOSTIC_SUBJECTS = Object.fromEntries(
  Object.entries(AP_SUBJECTS)
    .filter(([key]) => !EXCLUDED_SUBJECTS.includes(key))
    .map(([key, s]) => [key, { ...s, description: DIAGNOSTIC_DESCRIPTIONS[key] || s.description }])
);
