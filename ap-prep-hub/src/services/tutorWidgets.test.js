import { widgetDirective, WALKTHROUGH_DIRECTIVE } from './tutorWidgets';
import { parseGraphSpec, parseStepsSpec, parseChartSpec, parseDiagramSpec, parseSceneSpec } from '../utils/widgetSpec';
import { parseFigureSpec } from '../components/tutors/figure/spec';
import { parseLabSpec } from '../components/tutors/LabWidget';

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
    expect(widgetDirective({ mode: 'Explain', subject: 'AP Art History' })).not.toMatch(/apex-lab/);
    expect(calc).not.toMatch(/READY-MADE FIGURES/);
    expect(calc).toMatch(/DRAW YOUR OWN/);
  });

  it('lets a scene place a drawing', () => {
    const scene = parseSceneSpec('{"shapes": [{"type": "art", "art": "Mitochondria", "x": 50, "y": 50, "w": 30}, {"type": "art", "art": "spaceship", "x": 1, "y": 1, "w": 5}]}');
    expect(scene.shapes).toHaveLength(1);
    expect(scene.shapes[0].art).toBe('mitochondrion');
  });

  it('tells walkthroughs to use the step-reveal block', () => {
    expect(WALKTHROUGH_DIRECTIVE).toMatch(/apex-steps/);
  });
});
