import { layOutCode, layOutJava, unescapeLineBreaks } from './codeLayout';
import { preprocessContent } from './latexPreprocess';

describe('unescapeLineBreaks', () => {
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

// All four are real replies (gemini-2.5-flash, 3.5-flash-lite) or banked questions.
describe('programs written as prose', () => {
  test('doubled line breaks and braces, no fence', () => {
    const raw = 'Consider the following code segment:\\n\\nint sum = 0;\\nfor (int i = 0; i < 3; i++) \\{\\n    sum += i;\\n\\}\\nSystem.out.println(sum);\\n\\nWhat is printed?';
    expect(preprocessContent(raw)).toBe('Consider the following code segment:\n\n```java\nint sum = 0;\nfor (int i = 0; i < 3; i++) {\n    sum += i;\n}\nSystem.out.println(sum);\n```\n\nWhat is printed?');
  });
  test('its quotes are doubled too', () => {
    expect(preprocessContent('Consider:\\n\\nString s = \\"abc\\";\\nString r = \\"";\\nr += s;\\n\\nWhat is r?'))
      .toBe('Consider:\n\n```java\nString s = "abc";\nString r = "";\nr += s;\n```\n\nWhat is r?');
  });
  test('the word class in a sentence does not start the program', () => {
    expect(layOutCode('Consider a class Game with this method: public void add(int p) { score += p; } Which call works?'))
      .toBe('Consider a class Game with this method:\n\n```java\npublic void add(int p) {\n    score += p;\n}\n```\n\nWhich call works?');
  });
  test('only the code is double-escaped', () => {
    const raw = 'What is printed?\n\n```java\\nint a = 5;\\nSystem.out.print("A\\nB");\\n```';
    expect(unescapeLineBreaks(raw)).toBe('What is printed?\n\n```java\nint a = 5;\nSystem.out.print("A\\nB");\n```');
  });
  test('real line breaks but no fence', () => {
    expect(layOutCode('Consider this:\n\nint x = 5;\nint y = x / 2;\n\nWhat is y?')).toBe('Consider this:\n\n```java\nint x = 5;\nint y = x / 2;\n```\n\nWhat is y?');
  });
  test('a whole program on one line', () => {
    expect(layOutCode('Given the method: public void test(int n) { if (n > 0) { test(n - 1); System.out.print(n + " "); } } What is the output of test(3)?'))
      .toBe('Given the method:\n\n```java\npublic void test(int n) {\n    if (n > 0) {\n        test(n - 1);\n        System.out.print(n + " ");\n    }\n}\n```\n\nWhat is the output of test(3)?');
    expect(layOutJava('int[] a = {1, 2}; if (a[0] > 1) { a[0]--; } else { a[1]++; }').code)
      .toBe('int[] a = {1, 2};\nif (a[0] > 1) {\n    a[0]--;\n} else {\n    a[1]++;\n}');
  });
  test('prose, one statement and maths are left alone', () => {
    for (const s of ['Jefferson wrote it; Madison argued for it; Adams signed it.', 'What does int x = 5; do?', 'Let $S = \\{1, 2\\}$; if (a) holds; then (b) does.', 'for (some) people; if (they) agree; it works', 'The escape sequence \\n moves to a new line.']) {
      expect(layOutCode(unescapeLineBreaks(s))).toBe(s);
    }
  });
  test('$, * and ^ inside a program are not maths or markdown', () => {
    const code = '```java\nint a = 2 * b * c;\nString s = "$5 x^2 $6";\n```';
    expect(preprocessContent(`Look:\n\n${code}\n\nIs $x^2$ used?`)).toBe(`Look:\n\n${code}\n\nIs $x^2$ used?`);
  });
});
