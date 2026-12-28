import katex from 'katex';
import { plainMathToTex } from './plainMath';
import { preprocessContent } from './latexPreprocess';

const cases = {
  // from the question bank
  'integral from 0 to pi of sqrt(1 + cos^2(x)) dx': '$\\int_{0}^{\\pi} \\sqrt{1 + \\cos^{2}(x)}\\,dx$',
  'the integral from a to b of f(x) dx': 'the integral $\\int_{a}^{b} f(x)\\,dx$',
  'If f(x) = (x^2 - 4) / (x - 2), find it.': 'If $f(x) = \\frac{x^{2} - 4}{x - 2}$, find it.',
  'log_4(8) + log_4(2)': '$\\log_{4}(8) + \\log_{4}(2)$',
  '1/(2(x-1))': '$\\frac{1}{2(x - 1)}$',
  'find d^2y/dx^2.': 'find $\\frac{d^{2}y}{dx^{2}}$.',
  'Find lim_{x -> 0^+} sqrt(x) ln(x).': 'Find $\\lim_{x \\to 0^{+}} \\sqrt{x} \\ln(x)$.',
  'sigma / sqrt(n)': '$\\frac{\\sigma}{\\sqrt{n}}$',
  'p-hat = 0.44': '$\\hat{p} = 0.44$',
  'np >= 10 and n(1-p) >= 10': 'np ≥ 10 and n(1-p) ≥ 10',
  'Q = [NO2]^2 / [O2]': '$Q = \\frac{[\\mathrm{NO_{2}}]^{2}}{[\\mathrm{O_{2}}]}$',
  '1.8 x 10^-5': '$1.8 \\times 10^{-5}$',
  '18 m/s^2': '18 m/s²',
  '1/2 mv^2 = mgh': '$\\frac{1}{2} mv^{2} = mgh$',
  'S = 2pi r^2 + 2pi r h': '$S = 2\\pi r^{2} + 2\\pi r h$',
  'O(n log n)': '$O(n \\log n)$',
  'e^(-at)': '$e^{-at}$',
  '(1/2)x^2 + C': '$\\frac{1}{2}x^{2} + C$',
  '(-infinity, 3)': '$(-\\infty, 3)$',
};
// Ambiguous, code, or not maths at all: left exactly as written.
const untouched = [
  'e^2x', 'a mercati più bassi', 'my_variable', 'i <= 5', 'The negation of <= is >.', 'for (int i = 0; i <= n; i++) y = x / (z);',
  'An alpha particle and a sigma bond', 'x-axis and y-intercept', 'fill in ___ here', 'see https://a.com/x_1/y^2',
  '`x^2`', '```java\nint a = b^2;\n```', '$x^2$ is done', 'I think a pie chart', 'and/or', "It is outside arcsin's range", 'x²·sin(1/x)', 'a π bond', '20 dB',
];

describe('plainMathToTex', () => {
  it.each(Object.entries(cases))('typesets %s', (from, to) => {
    expect(plainMathToTex(from)).toBe(to);
    for (const m of to.matchAll(/\$([^$]*)\$/g)) expect(() => katex.renderToString(m[1])).not.toThrow();
  });

  it.each(untouched)('leaves %s alone', (s) => expect(plainMathToTex(s)).toBe(s));

  it('keeps an ambiguous slash as a slash', () => {
    expect(plainMathToTex('v^2/2R')).toBe('$v^{2}/2R$');
  });
});

describe('preprocessContent on undelimited maths', () => {
  it('wraps a line that is all LaTeX as one formula', () => {
    const s = '\\oint \\vec{B} \\cdot d\\vec{s} = \\mu_0 I_{\\text{enc}}';
    expect(preprocessContent(s)).toBe(`$${s}$`);
  });
  it('keeps a subscript with its Greek letter', () => {
    expect(preprocessContent('where \\epsilon_0 is a constant')).toBe('where $\\epsilon_0$ is a constant');
  });
  it('reads money in a worked line as money', () => {
    expect(preprocessContent('the price ($50 + 0.12 * 2000 = $290 thousand), not the residual.'))
      .toBe('the price (\\$50 + 0.12 * 2000 = \\$290 thousand), not the residual.');
  });
});

it('does not read a closing quote as a derivative prime', () => {
  expect(plainMathToTex("the derivative 'f'(x) = 3x^2 - 6x' and")).not.toContain("6x'$");
  expect(plainMathToTex("the derivative 'f'(x) = 3x^2 - 6x' and")).toMatch(/6x\$'/);
  expect(plainMathToTex("so f'(x) = 2x^2 g' + 1")).toContain("g'");
});

describe('chemical formulas', () => {
  // $\\mathrm{SO_{4}^{2-}}$ as SO₄²⁻, to keep the table readable
  const read = (s) => s.replace(/\$\\mathrm\{(.*?)\}\$/g, (_m, f) => f
    .replace(/_\{(\d+)\}/g, (_n, d) => [...d].map((c) => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''))
    .replace(/\^\{(\d?)([+-])\}/g, (_n, d, c) => (d && '⁰¹²³⁴'[d]) + (c === '+' ? '⁺' : '⁻')));

  it.each([
    ['2H2 + O2 -> 2H2O', '2H₂ + O₂ → 2H₂O'],
    ['Ba(NO3)2 and Na2SO4 give NaNO3', 'Ba(NO₃)₂ and Na₂SO₄ give NaNO₃'],
    ['[H3O+] and [OH-], with NH4+, SO42- and HPO42-.', '[H₃O⁺] and [OH⁻], with NH₄⁺, SO₄²⁻ and HPO₄²⁻.'],
    ['Ca2+, Fe3+ and Na+/K+ pumps', 'Ca²⁺, Fe³⁺ and Na⁺/K⁺ pumps'],
    ['glucose, C6H12O6', 'glucose, C₆H₁₂O₆'],
    ['N2 + 3H2 forms NH3', 'N₂ + 3H₂ forms NH₃'],
    ['F2', 'F₂'],
    ['a triple bond, like in N2', 'a triple bond, like in N₂'],
    ['the bond in I2', 'the bond in I₂'],
    ['P(H2) falls as CO2-rich air enters', 'P(H₂) falls as CO₂-rich air enters'],
  ])('%s', (from, to) => expect(read(plainMathToTex(from))).toBe(to));

  it('writes them as LaTeX', () => {
    expect(plainMathToTex('Ba(NO3)2 with SO42-')).toBe('$\\mathrm{Ba(NO_{3})_{2}}$ with $\\mathrm{SO_{4}^{2-}}$');
  });

  it.each([
    'a V7 chord, then IV6 and II6', 'a P2P network', 'N2 sleep follows N1', 'N2 involves sleep spindles, not vivid dreaming', 'currents I1 and I2, voltages V1 and V2',
    'the F1 and F2 generations', 'a (P2P) network', 'C4 plants and vitamin B12', 'an H1N1 outbreak', 'prices P1 and P2', 'a B+ in K-12', 'H0 is rejected',
    'photosystems PS1 and PS2', '`int H2O = 1`',
  ])('leaves "%s" alone', (s) => expect(plainMathToTex(s)).toBe(s));
});
