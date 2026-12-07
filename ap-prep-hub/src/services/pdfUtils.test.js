import { symbolChars } from './pdfUtils';
import { partSummary } from '../components/grader/PastQuestionPicker';

it('maps Symbol-font characters from PDFs to real ones', () => {
  // As pdf.js returned them from the 2024 AP Calculus AB scoring guidelines.
  expect(symbolChars('g x 0 6 x  ')).toBe('g x 0 6 x ≤ ≤');
  expect(symbolChars('hx        ')).toBe('h(x) ≥ ≠ ∞ → √ ∫ π Δ');
  expect(symbolChars('')).toBe(''); // pieces of a tall bracket
});

it('hides a part summary that is only scattered maths', () => {
  expect(partSummary('(a) g ( ) ( )')).toBe('');
  expect(partSummary('(b) g x 0 6 x ≤ ≤')).toBe('');
  expect(partSummary('(a) Thesis/Claim')).toBe('Thesis/Claim');
  // Prose that runs into maths: too little before it to say anything, or cut where it starts.
  expect(partSummary('(d) It can be shown that g x ′ ( ) = 1 +')).toBe('');
  expect(partSummary('(c) Find the value of k for which the line y = 3 x + k is tangent')).toBe('Find the value of k for which the line…');
  expect(partSummary('(d) It can be shown that dt ( )')).toBe('');
  expect(partSummary('(c) It can be shown that')).toBe('');
  expect(partSummary('(a) For 0 x >, the function g is defined by')).toBe('');
  expect(partSummary('(a) Approximate ( ) 7.5 M ′ using the average rate')).toBe('');
  expect(partSummary('(b) Find ( )')).toBe('');
  expect(partSummary('( c ) For the correct p a K :')).toBe('');
  expect(partSummary('(a) Show that dy − x')).toBe('');
  expect(partSummary('(c) It can be shown that dx = 4sin')).toBe('');
  expect(partSummary('(b) i. Let')).toBe('');
  expect(partSummary('Part A: Graphing calculator required')).toBe('Graphing calculator required');
  expect(partSummary('(a) Find the slope of the line tangent to the graph of H at time t = 0. Show the work.')).toBe('Find the slope of the line tangent to the graph of H at time t = 0. Show the work.');
  expect(partSummary('(b) On the interval')).toBe('');
  expect(partSummary('(c) Let k be the function defined by')).toBe('Let k be the function defined by…');
  expect(partSummary('(a) Find the area of R. Show the setup for your calculations.')).toBe('Find the area of R. Show the setup for your calculations.');
  expect(partSummary('(b) at each x the cross section perpendicular to the x -axis is a square')).toBe('at each x the cross section perpendicular to the x-axis is a square…');
});

it('repairs PDF text in part summaries', () => {
  expect(partSummary('Accurately d escribe s ONE material used in the black - on - black pottery.')).toBe('Describe ONE material used in the black-on-black pottery.');
  expect(partSummary('Identify the dependent variable in the scientists ’ first experiment.')).toBe('Identify the dependent variable in the scientists’ first experiment.');
  expect(partSummary('Explain why Brazil ’ s HDI is higher.')).toBe('Explain why Brazil’s HDI is higher.');
  expect(partSummary('(i) P ropose a solution to reduce runoff.')).toBe('Propose a solution to reduce runoff.');
  expect(partSummary('Row A Thesis (0–1 points)')).toBe('Thesis');
  expect(partSummary('Accurately describes the location of the building shown.')).toBe('Describe the location of the building shown.');
  // Maths letters are not glued to the next word.
  expect(partSummary('(b) Find the value of x at which g attains an absolute minimum.')).toBe('Find the value of x at which g attains an absolute minimum.');
});
