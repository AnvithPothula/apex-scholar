// Lock-in tests for the LaTeX preprocessor.
// Each describe block names a real-world failure mode the AI has produced
// (or could produce). If KaTeX breaks again on one of these patterns, a
// failing test should pin down which preprocessor stage regressed.

import { preprocessContent, repairInlineTables } from './latexPreprocess';

describe('preprocessContent — LaTeX failure modes', () => {
  describe('bare LaTeX without delimiters', () => {
    it('wraps bare \\theta in $...$', () => {
      const out = preprocessContent('When \\theta = 0, the answer is zero.');
      expect(out).toContain('$\\theta$');
    });

    it('leaves commands that are already inside math alone, even after other math', () => {
      const src = 'On a slope, $mg\\sin\\theta$ pulls down, so it slips when $\\tan\\theta > \\mu_s$, whatever its mass.';
      expect(preprocessContent(src)).toBe(src);
      const prose = 'A vector of size $A$ at angle $\\theta$ above the $+x$ axis goes to $\\infty$, to $-\\infty$.';
      expect(preprocessContent(prose)).toBe(prose);
    });

    it('wraps bare \\Rightarrow', () => {
      const out = preprocessContent('f(0) = 1 \\Rightarrow correct.');
      expect(out).toContain('$\\Rightarrow$');
    });

    it('wraps \\frac{a}{b}', () => {
      const out = preprocessContent('Simplify \\frac{1}{2} please.');
      expect(out).toContain('$\\frac{1}{2}$');
    });
  });

  describe('nested dollars inside math expressions', () => {
    it('strips inner $ when wrapping a brace expression', () => {
      // Reproduces the Taylor Series Sentry case where the AI emitted
      // \sum_{n=0}^{$\infty$} and the wrap created a nested-$ mess.
      const out = preprocessContent('e^x = \\sum_{n=0}^{$\\infty$} \\frac{x^n}{n!}');
      // \infty should still be there
      expect(out).toContain('\\infty');
      // But not as a $\infty$ — the inner $ markers must be stripped from
      // the wrapped \frac expression
      expect(out).not.toContain('{$\\infty$}');
    });
  });

  describe('alternate delimiter styles', () => {
    it('converts \\(...\\) to $...$', () => {
      const out = preprocessContent('Solve \\(x^2 + 1\\) for x.');
      expect(out).toContain('$x^2 + 1$');
      expect(out).not.toContain('\\(');
    });

    it('converts \\[...\\] to $$...$$', () => {
      const out = preprocessContent('\\[\\int_0^1 x\\,dx\\]');
      expect(out).toContain('$$\n\\int_0^1 x\\,dx\n$$');
      expect(out).not.toContain('\\[');
    });

    it('handles multiline display math \\[...\\]', () => {
      const input = '\\[\n\\frac{a}{b} + c\n\\]';
      const out = preprocessContent(input);
      expect(out).toContain('$$\n\\frac{a}{b} + c\n$$');
    });
  });

  describe('display maths on its own line', () => {
    it('splits a one-line $$...$$ paragraph onto fence lines so it renders as display maths', () => {
      expect(preprocessContent('Before.\n\n$$a = \\frac{F}{m}$$\n\nAfter.')).toBe('Before.\n\n$$\na = \\frac{F}{m}\n$$\n\nAfter.');
    });
    it('keeps list indentation and leaves inline $$ inside a sentence alone', () => {
      expect(preprocessContent('- item\n  $$x^2$$')).toBe('- item\n  $$\n  x^2\n  $$');
      expect(preprocessContent('so $$x$$ here')).toBe('so $$x$$ here');
    });
  });

  describe('code-fenced math', () => {
    it('unwraps ```latex fenced blocks', () => {
      const input = 'Here:\n```latex\n\\frac{a}{b}\n```\nDone.';
      const out = preprocessContent(input);
      expect(out).toContain('$$\n\\frac{a}{b}\n$$');
      expect(out).not.toMatch(/```latex/i);
    });

    it('unwraps ```math fenced blocks', () => {
      const input = '```math\nE = mc^2\n```';
      const out = preprocessContent(input);
      expect(out).toContain('$$\nE = mc^2\n$$');
    });

    it('leaves regular code fences alone', () => {
      const input = '```python\nx = 5\n```';
      const out = preprocessContent(input);
      expect(out).toContain('```python');
      expect(out).toContain('x = 5');
    });
  });

  describe('control characters', () => {
    it('strips form-feed bytes (0x0C)', () => {
      const input = 'The answer is \x0c5\x0c.';
      const out = preprocessContent(input);
      expect(out).toBe('The answer is 5.');
    });

    it('strips other C0 control chars but keeps \\n and \\t', () => {
      const input = 'a\x00b\x07c\nd\te';
      const out = preprocessContent(input);
      expect(out).toBe('abc\nd\te');
    });
  });

  describe('unbalanced dollars', () => {
    it('closes a paragraph that opens but never closes $', () => {
      const out = preprocessContent('The formula is $\\frac{a}{b without a close.');
      // The processor must end with a closing $ for the dangling expression
      expect(out.trim().endsWith('$')).toBe(true);
    });

    it('leaves balanced $ alone', () => {
      const out = preprocessContent('The formula $x+1$ is balanced.');
      // Count non-escaped $ — should still be exactly 2
      const count = (out.match(/(?<!\\)\$/g) || []).length;
      expect(count).toBe(2);
    });

    it('does not over-balance when $$ display math is present', () => {
      const out = preprocessContent('Display: $$\\int_0^1 x\\,dx$$ and that is all.');
      expect(out).toContain('$$\\int_0^1 x\\,dx$$');
    });
  });

  describe('single-dollar nested case (live AI emission)', () => {
    it('flattens $A$\\cmd$B$ four-dollar nesting into one block', () => {
      // Real AI emission from Calc BC Maclaurin series prompt.
      const input = '$e^x $\\approx$ 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$';
      const out = preprocessContent(input);
      // Should produce a single balanced $...$ pair with \approx inline
      const dollarCount = (out.match(/(?<!\\)\$/g) || []).length;
      expect(dollarCount).toBe(2);
      expect(out).toContain('\\approx');
      // The expression should still have the fraction parts
      expect(out).toContain('\\frac{x^2}{2}');
    });

    it('handles multiple nested commands in one line', () => {
      const input = '$a $\\alpha$ b $\\beta$ c$';
      const out = preprocessContent(input);
      const dollarCount = (out.match(/(?<!\\)\$/g) || []).length;
      expect(dollarCount).toBe(2);
      expect(out).toContain('\\alpha');
      expect(out).toContain('\\beta');
    });
  });

  describe('chemistry MCQ regression', () => {
    it('leaves already-wrapped $\\text{CH}_3$ alone', () => {
      // After JSONParser repairs lone backslashes, the choice string is
      // $\text{CH}_3$. Preprocessing should not double-wrap it.
      const out = preprocessContent('$\\text{CH}_3\\text{OH}$');
      expect(out).toBe('$\\text{CH}_3\\text{OH}$');
    });
  });

  describe('null/empty/non-string input', () => {
    it('handles null', () => {
      expect(preprocessContent(null)).toBe('');
    });
    it('handles undefined', () => {
      expect(preprocessContent(undefined)).toBe('');
    });
    it('handles empty string', () => {
      expect(preprocessContent('')).toBe('');
    });
    it('handles number', () => {
      expect(preprocessContent(42)).toBe('');
    });
  });

  describe('idempotence', () => {
    it('running twice produces the same result as once (no double-wrap)', () => {
      const input = 'Simplify \\frac{1}{2} and \\(x^2\\) please.';
      const once = preprocessContent(input);
      const twice = preprocessContent(once);
      expect(twice).toBe(once);
    });
  });
});

describe('repairInlineTables', () => {
  it('splits a table the AI emitted on one line', () => {
    // Seen live: an AP Spanish answer rendered "| :--- |" as literal text.
    const out = repairInlineTables('| Score | Composite | | :--- | :--- | | 5 | 70-100% |');
    const lines = out.split('\n');
    expect(lines.length).toBe(3);
    expect(lines[0]).toBe('| Score | Composite |');
    expect(lines[1]).toBe('| :--- | :--- |');
    expect(lines[2]).toBe('| 5 | 70-100% |');
  });

  it('leaves a correctly formatted table untouched', () => {
    const good = '| A | B |\n| :--- | :--- |\n| 1 | 2 |';
    expect(repairInlineTables(good)).toBe(good);
  });

  it('ignores prose containing a pipe', () => {
    expect(repairInlineTables('use a | b in regex')).toBe('use a | b in regex');
    expect(repairInlineTables('no pipes here')).toBe('no pipes here');
  });

  it('is safe on non-strings', () => {
    expect(repairInlineTables(null)).toBe(null);
    expect(repairInlineTables(undefined)).toBe(undefined);
  });
});

describe('degree marks', () => {
  it('turns a bare ^{\\circ} in prose into ° but leaves math alone', () => {
    expect(preprocessContent('activity at 85^{\\circ}C drops')).toBe('activity at 85°C drops');
    expect(preprocessContent('angle $30^{\\circ}$ here')).toContain('$30^{\\circ}$');
  });
});

describe('money (escaped dollars)', () => {
  it('turns $\\$50$ amounts into literal dollars and keeps prose out of math', () => {
    const out = preprocessContent('cuts spending by $\\$50$ billion while raising taxes by $\\$50$ billion');
    expect(out).toBe('cuts spending by \\$50 billion while raising taxes by \\$50 billion');
  });
  it('keeps \\$ inside real math as \\textdollar', () => {
    expect(preprocessContent('Cost is $C = \\$5x + 2$ here')).toBe('Cost is $C = \\text{\\textdollar}5x + 2$ here');
  });
  it('leaves an already-escaped prose dollar alone', () => {
    expect(preprocessContent('It costs \\$5 and $x^2$')).toBe('It costs \\$5 and $x^2$');
  });
});

describe('bare currency in prose', () => {
  it('keeps "$100 is the fixed cost" as text', () => {
    expect(preprocessContent('Part (b): $100 is the fixed cost.')).toBe('Part (b): \\$100 is the fixed cost.');
    expect(preprocessContent('from $50 billion to $200 billion')).toBe('from \\$50 billion to \\$200 billion');
  });
  it('leaves number-led maths alone', () => {
    expect(preprocessContent('Solve $2x + 3 = 7$ and $0.75$')).toBe('Solve $2x + 3 = 7$ and $0.75$');
    expect(preprocessContent('so $2 \\cdot 3 = 6$')).toBe('so $2 \\cdot 3 = 6$');
  });
});

// Tests saved before the jsonParser fix hold JSON-eaten backslashes, e.g. the
// Macro explanation "$\$50 <TAB>imes 4 = ...$".
describe('JSON-eaten LaTeX escapes in saved strings', () => {
  it('restores the backslash for TAB/BS/FF/CR + a command tail', () => {
    const out = preprocessContent('$50 \times 4$ and $\\frac{1}{\text{rr}}$ and $\x08eta + \frac{1}{2} + \rho$');
    expect(out).toContain('$50 \\times 4$');
    expect(out).toContain('\\frac{1}{\\text{rr}}');
    expect(out).toContain('\\beta + \\frac{1}{2} + \\rho');
  });

  it('leaves real tabs and newlines alone', () => {
    expect(preprocessContent('a\tb\nnext\tother')).toBe('a\tb\nnext\tother');
  });
});

describe('textdollar', () => {
  it.each([
    ['Your fixed costs are \textdollar100. Next', 'eaten tab'],
    ['Your fixed costs are $\\textdollar100$. Next', 'inside math'],
    ['Your fixed costs are \\textdollar 100. Next', 'prose'],
  ])('%s (%s) renders as a dollar, not extdollar', (input) => {
    const out = preprocessContent(input);
    expect(out).not.toMatch(/extdollar/);
    expect(out).not.toMatch(/\$\\\$|\\\$\$/);
    expect(out).toMatch(/\\\$100/);
  });
});

describe('unescapeLineBreaks', () => {
  const { unescapeLineBreaks } = require('./latexPreprocess');
  test('double-escaped code question gets real line breaks and an open fence', () => {
    const raw = 'What is printed?\\n\\n```java\\nint a = 5;\\ndouble c = a / 2;\\n```';
    expect(unescapeLineBreaks(raw)).toBe('What is printed?\n\n```java\nint a = 5;\ndouble c = a / 2;\n```');
    expect(preprocessContent(raw)).toContain('```java\nint a = 5;');
  });
  test('leaves LaTeX, real newlines and one-line escape questions alone', () => {
    expect(unescapeLineBreaks('$a \\neq b$\\n\\n$\\nu$ and $\\not= 1$')).toBe('$a \\neq b$\n\n$\\nu$ and $\\not= 1$');
    expect(unescapeLineBreaks('Line one\nSystem.out.print("A\\nB");')).toBe('Line one\nSystem.out.print("A\\nB");');
    expect(unescapeLineBreaks('What does System.out.print("A\\nB") print?')).toBe('What does System.out.print("A\\nB") print?');
  });
});
