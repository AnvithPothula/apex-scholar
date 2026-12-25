import { parseModelJson, parseGraphSpec, parseStepsSpec, riemannPieces, integrate } from './widgetSpec';

describe('parseModelJson', () => {
  it('keeps single-backslash LaTeX that JSON would otherwise eat', () => {
    // "\frac" is a legal JSON escape (form feed) and "\theta" is a tab + "heta".
    const v = parseModelJson('{"body": "$\\frac{a}{b}$ and $\\theta$, line\\nbreak"}');
    expect(v.body).toBe('$\\frac{a}{b}$ and $\\theta$, line\nbreak');
  });

  it('leaves correctly doubled backslashes alone', () => {
    expect(parseModelJson('{"b": "$\\\\frac{1}{2}$"}').b).toBe('$\\frac{1}{2}$');
  });

  it('returns null for non-objects and garbage', () => {
    expect(parseModelJson('[1,2]')).toBeNull();
    expect(parseModelJson('')).toBeNull();
    expect(parseModelJson('not json at all')).toBeNull();
  });
});

describe('parseGraphSpec', () => {
  it('reads sliders given as a list, and curves written as equations', () => {
    const g = parseGraphSpec({ curves: [{ expr: 'y = a*x^2' }, 'f(x) = x'], params: [{ name: 'a', min: 0, max: 3, value: 2 }] });
    expect(g.params.map((p) => [p.name, p.value])).toEqual([['a', 2]]);
    expect(g.curves.map((c) => c.fn({ x: 3, a: 2 }))).toEqual([18, 3]);
  });

  it('builds compiled curves and clamped params', () => {
    const g = parseGraphSpec(JSON.stringify({
      title: 'Sine', x: [-6.28, 6.28],
      curves: [{ expr: 'a*sin(b*x)', label: 'y' }],
      params: { a: { min: 0, max: 3, value: 9 }, b: { min: 0.5, max: 4, value: 1, step: 0.5 } },
    }));
    expect(g.params.map((p) => [p.name, p.value])).toEqual([['a', 3], ['b', 1]]);
    expect(g.curves[0].fn({ x: Math.PI / 2, a: 2, b: 1 })).toBeCloseTo(2);
    expect(g.yRange).toBeNull();
  });

  it('accepts a single top-level expr', () => {
    expect(parseGraphSpec('{"expr": "x^2"}').curves).toHaveLength(1);
  });

  it('rejects unsafe or broken specs outright', () => {
    expect(parseGraphSpec('{"curves": [{"expr": "alert(1)"}]}')).toBeNull();
    expect(parseGraphSpec('{"curves": [{"expr": "k*x"}]}')).toBeNull(); // k not declared
    expect(parseGraphSpec('{"curves": []}')).toBeNull();
    expect(parseGraphSpec('{"expr": "x", "params": {"x": {"min": 0, "max": 1}}}')).toBeNull();
    expect(parseGraphSpec('{"expr": "a*x", "params": {"a": {"min": 5, "max": 1}}}')).toBeNull();
  });
});

describe('parseStepsSpec', () => {
  it('normalises steps and keeps the answer', () => {
    const s = parseStepsSpec('{"title": "Chain rule", "steps": [{"title": "Identify", "body": "Let $u = 3x$."}, "Differentiate"], "answer": "$3\\cos(3x)$"}');
    expect(s.steps).toEqual([{ title: 'Identify', body: 'Let $u = 3x$.' }, { title: '', body: 'Differentiate' }]);
    expect(s.answer).toBe('$3\\cos(3x)$');
  });

  it('returns null without steps', () => {
    expect(parseStepsSpec(JSON.stringify({ steps: Array.from({ length: 15 }, (_, i) => `Step ${i}`) })).steps).toHaveLength(15);
    expect(parseStepsSpec('{"title": "x"}')).toBeNull();
    expect(parseStepsSpec('{"steps": []}')).toBeNull();
  });
});

describe('parseSimSpec', () => {
  const { parseSimSpec } = require('./widgetSpec');
  const spec = {
    title: 'A bill becomes law?',
    meters: [{ id: 'power', label: 'Presidential power', value: 50 }],
    start: 'bill',
    scenes: {
      bill: { text: 'Congress passes a bill.', choices: [
        { label: 'Veto it', next: 'veto', effects: { power: 10, bogus: 5 }, feedback: 'You check Congress.' },
        { label: 'Lose the bill', next: 'nowhere' },
      ] },
      veto: { text: 'Congress needs two-thirds to override.' },
    },
  };
  it('keeps valid choices and meters, drops dangling links and unknown meters', () => {
    const out = parseSimSpec(JSON.stringify(spec));
    expect(out.start).toBe('bill');
    expect(out.scenes.bill.choices).toHaveLength(1);
    expect(out.scenes.bill.choices[0].effects).toEqual({ power: 10 });
    expect(out.scenes.veto.choices).toHaveLength(0); // an ending
  });
  it('rejects a sim that cannot be played', () => {
    expect(parseSimSpec('{"scenes": {"a": {"text": "only one"}}}')).toBeNull();
    expect(parseSimSpec('not json')).toBeNull();
  });
});

describe('textdollar in a sim spec', () => {
  it('survives JSON parsing and renders as a plain dollar amount', () => {
    const { preprocessContent } = require('./latexPreprocess');
    const spec = parseModelJson('{"text": "Your fixed costs are $\\textdollar100$. What quantity?"}');
    expect(spec.text).toContain('\\textdollar');
    const out = preprocessContent(spec.text);
    expect(out).not.toMatch(/extdollar/);
    expect(out).toContain('100');
  });
});

describe('still and moving visual specs', () => {
  // eslint-disable-next-line global-require
  const { parseChartSpec, parseDiagramSpec, parseSceneSpec } = require('./widgetSpec');

  it('reads a chart and leaves missing values empty', () => {
    const c = parseChartSpec('{"type": "bar", "labels": ["A", "B", "C"], "series": [{"label": "x", "values": [1, "2"]}]}');
    expect(c.series[0].values).toEqual([1, 2, null]);
    expect(parseChartSpec('{"type": "pie", "labels": ["A", "B"], "series": [{"values": [1, -1]}]}')).toBeNull();
    // Left out is not zero.
    expect(parseChartSpec('{"type": "line", "labels": ["A", "B", "C"], "series": [{"values": [1, null]}]}').series[0].values).toEqual([1, null, null]);
    expect(parseChartSpec('{"labels": ["A", "B"], "series": [{"values": []}]}')).toBeNull();
    const many = JSON.stringify({ type: 'pie', labels: Array.from({ length: 14 }, (_, i) => `L${i}`), series: [{ values: Array(14).fill(1) }] });
    expect(parseChartSpec(many)).toMatchObject({ type: 'bar', labels: { length: 14 } });
    expect(parseChartSpec('{"labels": ["only one"], "series": [{"values": [1]}]}')).toBeNull();
  });

  it('reads a diagram from strings or objects', () => {
    const d = parseDiagramSpec('{"layout": "cycle", "nodes": ["G1", {"label": "S", "note": "DNA copied"}]}');
    expect(d.layout).toBe('cycle');
    expect(d.nodes[1]).toEqual({ label: 'S', note: 'DNA copied' });
    expect(parseDiagramSpec('{"nodes": ["alone"]}')).toBeNull();
  });

  it('compiles scene coordinates, live text and repeats', () => {
    const s = parseSceneSpec('{"params": {"k": {"min": 1, "max": 5, "value": 2}}, "shapes": [{"type": "circle", "x": "10 + 5*i", "y": "30 + k*sin(t)", "r": 1, "repeat": 3}, {"type": "text", "x": 50, "y": 5, "text": "k = {k}"}]}');
    expect(s.usesTime).toBe(true);
    expect(s.shapes[0].repeat).toBe(3);
    expect(s.shapes[0].x({ k: 2, t: 0, i: 2 })).toBe(20);
    expect(s.shapes[1].text[1].fn({ k: 2, t: 0, i: 0 })).toBe(2);
  });

  it('rejects scenes with unsafe or unknown names', () => {
    expect(parseSceneSpec('{"shapes": [{"type": "circle", "x": "alert(1)", "y": 1, "r": 1}]}')).toBeNull();
    expect(parseSceneSpec('{"shapes": [{"type": "circle", "x": "q*2", "y": 1, "r": 1}]}')).toBeNull();
    expect(parseSceneSpec('{"shapes": [{"type": "circle", "x": 1, "y": 1}]}')).toBeNull();
  });
});

describe('apex-graph sliders that move something', () => {
  const tutorRiemann = '{"title": "Riemann Sum Approximation", "x": [0, 4], "y": [0, 10], "curves": [{"expr": "x^2 + 1", "label": "f(x)"}], "params": {"n": {"min": 1, "max": 20, "value": 4, "step": 1, "label": "Number of rectangles n"}}}';

  it('turns an unwired "rectangles" slider into a Riemann sum (the spec a tutor actually sent)', () => {
    const g = parseGraphSpec(tutorRiemann);
    expect(g.params.map((p) => p.name)).toEqual(['n']);
    expect(g.riemann.n({ n: 7 })).toBe(7);
    expect(g.riemann.a({})).toBe(0);
    expect(g.riemann.b({})).toBe(4);
  });

  it('drops a slider no expression reads', () => {
    const g = parseGraphSpec({ curves: ['x^2'], params: { k: { min: 0, max: 1 } } });
    expect(g.params).toEqual([]);
    expect(g.riemann).toBeNull();
  });

  it('moves a point toward a limit', () => {
    const g = parseGraphSpec({ curves: ['(x^2-4)/(x-2)'], points: [{ x: '2 + h', y: '(x^2-4)/(x-2)' }], params: { h: { min: -1, max: 1, value: 0.5 } } });
    expect(g.params.map((p) => p.name)).toEqual(['h']);
    const x = g.points[0].x({ h: 0.1 });
    expect(x).toBeCloseTo(2.1);
    expect(g.points[0].y({ h: 0.1, x })).toBeCloseTo(4.1);
  });

  it('computes left, right, midpoint and trapezoid sums', () => {
    const f = (x) => x * x;
    expect(riemannPieces(f, 0, 2, 2, 'left').sum).toBeCloseTo(1);
    expect(riemannPieces(f, 0, 2, 2, 'right').sum).toBeCloseTo(5);
    expect(riemannPieces(f, 0, 2, 2, 'midpoint').sum).toBeCloseTo(2.5);
    expect(riemannPieces(f, 0, 2, 2, 'trapezoid').sum).toBeCloseTo(3);
    expect(integrate(f, 0, 2)).toBeCloseTo(8 / 3);
  });
});

describe('graph y-range covers the sliders', () => {
  const { fixedY } = require('../components/tutors/GraphWidget');
  const spec = parseGraphSpec(JSON.stringify({
    x: [0, 50],
    curves: [{ expr: 'K/(1+((K-10)/10)*exp(-0.3*x))', label: 'N' }],
    params: { K: { min: 100, max: 1000, value: 500, step: 50 } },
  }));
  it('shows the plateau at the largest K', () => {
    const [lo, hi] = fixedY(spec);
    expect(lo).toBeLessThanOrEqual(10);
    expect(hi).toBeGreaterThanOrEqual(1000);
  });
  it('never grows past 3x the starting span', () => {
    const steep = parseGraphSpec(JSON.stringify({
      x: [0, 10], curves: [{ expr: 'exp(r*x)', label: 'y' }],
      params: { r: { min: 0.1, max: 3, value: 0.2, step: 0.1 } },
    }));
    const [lo, hi] = fixedY(steep);
    expect(hi - lo).toBeLessThan(25);
  });
});

describe('graph curve ends', () => {
  const { withEdges } = require('../components/tutors/GraphWidget');
  const pts = (f, xs) => xs.map((x) => [x, f(x)]);
  it('reaches the end of a square root on both sides', () => {
    const f = (x) => Math.sqrt(25 - x * x);
    const out = withEdges(pts(f, [-7, -6, -4.9, 0, 4.9, 6, 7]), f).filter(([, y]) => Number.isFinite(y));
    expect(out[0][0]).toBeCloseTo(-5, 5);
    expect(out[out.length - 1][0]).toBeCloseTo(5, 5);
  });
  it('leaves a single hole open', () => {
    const f = (x) => (x * x - 4) / (x - 2);
    expect(withEdges(pts(f, [0, 1, 2, 3, 4]), f)).toHaveLength(5);
  });
});
