import { widgetDirective, WALKTHROUGH_DIRECTIVE } from './tutorWidgets';
import { parseGraphSpec, parseStepsSpec, parseChartSpec, parseDiagramSpec, parseSceneSpec } from '../utils/widgetSpec';
import { parseFigureSpec } from '../components/tutors/figure/spec';
import { parseLabSpec } from '../components/tutors/LabWidget';
import { LABS, openLabLinks } from '../components/tutors/labs';
import { compileExpression } from '../utils/mathExpr';

const fenced = (text, lang) => {
  const m = new RegExp('```' + lang + '\\n([\\s\\S]*?)\\n```').exec(text);
  return m ? m[1] : null;
};

describe('widgetDirective', () => {
  it('is empty in MCQ mode, where the reply must be bare JSON', () => {
    expect(widgetDirective({ mode: 'Practice MCQ' })).toBe('');
  });

  it("teaches examples that the app's own parsers accept", () => {
    // If the prompt's example ever stops parsing, the model learns a format
    // the renderer rejects.
    const text = widgetDirective({ mode: 'Explain' });
    expect(parseGraphSpec(fenced(text, 'apex-graph'))).not.toBeNull();
    const steps = parseStepsSpec(fenced(text, 'apex-steps'));
    expect(steps.steps).toHaveLength(2);
    expect(steps.answer).toBe("$y' = 6x\\cos(3x^2)$");
    expect(parseChartSpec(fenced(text, 'apex-chart')).type).toBe('pie');
    expect(parseDiagramSpec(fenced(text, 'apex-diagram')).nodes).toHaveLength(4);
    const scene = parseSceneSpec(fenced(text, 'apex-scene'));
    expect(scene.usesTime).toBe(true);
    expect(scene.shapes).toHaveLength(3);
  });

  it('teaches figure and lab examples that parse, filtered to the course', () => {
    const bio = widgetDirective({ mode: 'Explain', subject: 'AP Biology' });
    const figures = [...bio.matchAll(/```apex-figure\n([\s\S]*?)\n```/g)].map((m) => parseFigureSpec(m[1]));
    expect(figures).toHaveLength(2);
    expect(figures[0].library).toBeTruthy();
    expect(figures[1].items).toHaveLength(6);
    expect(figures[1].steps).toHaveLength(2);
    expect(parseLabSpec(fenced(bio, 'apex-lab'))).toBe('polymer-builder');
    expect(bio).toMatch(/mitochondrion \(outer membrane/);

    const calc = widgetDirective({ mode: 'Explain', subject: 'AP Calculus AB' });
    expect(calc).toMatch(/implicit-lab/);
    expect(widgetDirective({ mode: 'Explain', subject: 'AP Nothing Yet' })).not.toMatch(/apex-lab/);
    expect(calc).not.toMatch(/READY-MADE FIGURES/);
    expect(calc).toMatch(/DRAW YOUR OWN/);
  });

  it('lets a scene place a drawing', () => {
    const scene = parseSceneSpec('{"shapes": [{"type": "art", "art": "Mitochondria", "x": 50, "y": 50, "w": 30}, {"type": "art", "art": "spaceship", "x": 1, "y": 1, "w": 5}]}');
    expect(scene.shapes).toHaveLength(1);
    expect(scene.shapes[0].art).toBe('mitochondrion');
  });

  // The tutor drew a titration curve that sloped downward, then one that
  // stopped at the equivalence point; the prompt's worked example must be right.
  it("gives a titration example that is pKa at half-equivalence and basic past it", () => {
    const doc = widgetDirective({ subject: 'AP Chemistry' });
    const spec = JSON.parse(/titration[^{]*(\{"x".*?\]\})/.exec(doc)[1]);
    expect(parseGraphSpec(JSON.stringify({ ...spec, params: { pKa: { min: 3, max: 6, value: 4.74 } } }))).toBeTruthy();
    const [buffer, excess] = spec.curves.map((c) => compileExpression(c.expr, ['x', 'pKa']));
    expect(buffer({ x: 12.5, pKa: 4.74 })).toBeCloseTo(4.74);
    expect(buffer({ x: 20, pKa: 4.74 })).toBeGreaterThan(buffer({ x: 5, pKa: 4.74 }));
    expect(excess({ x: 30, pKa: 4.74 })).toBeCloseTo(11.96, 1);
    expect(Number.isNaN(excess({ x: 10, pKa: 4.74 }))).toBe(true);
  });

  it('tells walkthroughs to use the step-reveal block', () => {
    expect(WALKTHROUGH_DIRECTIVE).toMatch(/apex-steps/);
  });
});

it('opens a lab the tutor only linked to, once, and leaves real links alone', () => {
  const block = '```apex-lab\n{"lab": "tonicity"}\n```';
  expect(openLabLinks('Try [tonicity](/tonicity) now.\n\nThen [tonicity](/tonicity) again.'))
    .toBe(`Try **${LABS.tonicity.title}** now.\n\n${block}\n\nThen **${LABS.tonicity.title}** again.`);
  expect(openLabLinks(`Try [this](tonicity).\n\n${block}`)).toBe(`Try **${LABS.tonicity.title}**.\n\n${block}`);
  const plain = 'Take a [practice test](/practice).\n\n```js\n[a](/tonicity)\n```';
  expect(openLabLinks(plain)).toBe(plain);
  expect(widgetDirective({ subject: 'AP World History: Modern' })).toMatch(/never link to one/);
});
