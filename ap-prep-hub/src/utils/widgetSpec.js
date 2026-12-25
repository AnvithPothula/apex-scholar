/**
 * Parsers for the interactive blocks a tutor answer can contain.
 *
 * The tutor emits fenced blocks (```apex-graph, ```apex-steps) whose bodies are
 * JSON written by a language model. Everything here is defensive: a spec that
 * does not validate returns null, and the renderer shows a quiet fallback
 * instead of a half-drawn widget that looks authoritative.
 */

import JSONParser from '../services/ai/jsonParser';
import { compileExpression } from './mathExpr';
import { artName } from '../components/tutors/figure/art';

const repairParser = new JSONParser();

/**
 * LaTeX commands that begin with a letter JSON also uses as an escape
 * (\n \r \t \b \f). "\theta" must become "\\theta", but "\nNext step" is
 * a real newline before a word — so these are matched as whole command names.
 */
const ESCAPE_LETTER_COMMANDS = /^(n|nabla|ne|neq|neg|nu|ni|not|nleq|ngeq|nmid|newline|nearrow|nwarrow|r|rho|rm|rangle|rceil|rfloor|rbrace|rightarrow|rightleftharpoons|right|rbrack|t|tau|theta|times|tan|tanh|to|top|tilde|text[a-z]*|therefore|triangle|triangleq|b|beta|bar|bf|binom|boxed|begin|bullet|because|bot|breve|big|bigg|bigl|bigr|bigcup|bigcap|f|frac|forall|flat|frown|frak)$/;

/**
 * Parse a model-written JSON object.
 *
 * The common failure is LaTeX inside a JSON string with ONE backslash:
 * "\frac{a}{b}" is a valid JSON escape (\f = form feed) that silently eats the
 * backslash, and "\theta" becomes a tab plus "heta". Lone backslashes that
 * start a LaTeX command are doubled before parsing; real JSON escapes ("\n"
 * before ordinary text) are left alone.
 */
export function parseModelJson(raw) {
  const text = String(raw ?? '').trim();
  if (!text) return null;
  const fixed = text.replace(/(?<!\\)\\([A-Za-z]+)/g, (m, word) => {
    if (!'nrtbf'.includes(word[0])) return `\\\\${word}`;
    return ESCAPE_LETTER_COMMANDS.test(word) && word.length > 1 ? `\\\\${word}` : m;
  });
  try {
    const v = JSON.parse(fixed);
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  } catch {
    const res = repairParser.parse(fixed, false);
    return res.success && res.data && typeof res.data === 'object' && !Array.isArray(res.data) ? res.data : null;
  }
}

const finite = (v) => typeof v === 'number' && Number.isFinite(v);
const num = (v) => (typeof v === 'string' && v.trim() !== '' ? Number(v) : v);
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function range(value, fallback) {
  if (!Array.isArray(value) || value.length !== 2) return fallback;
  const lo = num(value[0]);
  const hi = num(value[1]);
  if (!finite(lo) || !finite(hi) || !(hi > lo)) return fallback;
  return [lo, hi];
}

const PARAM_NAME = /^[A-Za-z][A-Za-z0-9_]{0,11}$/;
const RESERVED = new Set(['x', 'pi', 'e']);

/**
 * ```apex-graph
 * {"title": "...", "x": [-5, 5], "y": [-2, 10],
 *  "xLabel": "t (s)", "yLabel": "v (m/s)",
 *  "curves": [{"expr": "a*x^2 + b", "label": "f(x)"}],
 *  "params": {"a": {"min": -3, "max": 3, "value": 1, "step": 0.1, "label": "a"}}}
 * ```
 * @returns {null | {title, xRange, yRange, xLabel, yLabel, curves, params}}
 */
export function parseGraphSpec(raw) {
  const spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object') return null;

  let params = parseParams(spec.params);
  if (!params) return null;
  const pnames = params.map((p) => p.name);
  const names = ['x', ...pnames];
  const rawCurves = Array.isArray(spec.curves)
    ? spec.curves
    : typeof spec.expr === 'string' ? [{ expr: spec.expr, label: spec.label }] : [];
  const curves = [];
  for (const c of rawCurves.slice(0, 4)) {
    const expr = typeof c === 'string' ? c : c && c.expr;
    if (typeof expr !== 'string') return null;
    let fn;
    try {
      // "y = x^2" and "f(x) = x^2" name the curve; the graph needs the right side.
      fn = compileExpression(expr.replace(/^\s*(?:y|[a-zA-Z]\(x\))\s*=/, ''), names);
    } catch {
      return null;
    }
    curves.push({ expr: expr.trim(), label: str(c && c.label, 40) || expr.trim(), fn });
  }
  if (!curves.length) return null;
  const xRange = range(spec.x, [-10, 10]);

  // Moving points: x from the sliders, y from x (a point sliding toward a limit).
  const points = [];
  for (const pt of (Array.isArray(spec.points) ? spec.points : []).slice(0, 4)) {
    try {
      points.push({ label: str(pt.label, 30), x: compileValue(pt.x, pnames), y: compileValue(pt.y, names), src: `${pt.x} ${pt.y}` });
    } catch { /* a bad point is dropped, not the graph */ }
  }

  // Rectangles under a curve. A slider the model labelled "rectangles" but never
  // wired up (it happens) becomes the rectangle count.
  let rs = spec.riemann && typeof spec.riemann === 'object' ? spec.riemann : null;
  const textOf = () => [...curves.map((c) => c.expr), ...points.map((p) => p.src), rs ? `${rs.a} ${rs.b} ${rs.n}` : ''].join(' ');
  if (!rs) {
    const orphan = params.find((p) => !usesName(textOf(), p.name) && /rectangle|riemann|subinterval/i.test(`${p.label} ${spec.title}`));
    if (orphan) rs = { n: orphan.name };
  }
  let riemann = null;
  if (rs) {
    try {
      riemann = {
        curve: Math.min(curves.length - 1, Math.max(0, Math.floor(num(rs.curve)) || 0)),
        a: compileValue(rs.a ?? xRange[0], pnames),
        b: compileValue(rs.b ?? xRange[1], pnames),
        n: compileValue(rs.n ?? 4, pnames),
        method: ['left', 'right', 'midpoint', 'trapezoid'].includes(rs.method) ? rs.method : 'left',
      };
    } catch { riemann = null; }
  }

  // A slider nothing reads would move nothing: drop it rather than show a dead control.
  const used = textOf();
  params = params.filter((p) => usesName(used, p.name));

  return {
    title: str(spec.title, 80),
    xRange,
    yRange: range(spec.y, null), // null = fit to the curves
    equal: spec.equal === true, // one unit is as long on x as on y, so a circle looks round
    xLabel: str(spec.xLabel, 30),
    yLabel: str(spec.yLabel, 30),
    curves,
    params,
    points,
    riemann,
  };
}

const usesName = (text, name) => new RegExp(`(^|[^A-Za-z0-9_])${name}(?![A-Za-z0-9_])`).test(text);

function compileValue(v, names) {
  if (finite(num(v))) { const n = num(v); return () => n; }
  if (typeof v !== 'string') throw new Error('missing value');
  return compileExpression(v, names);
}

/** Validated sliders, or null if any is malformed. */
function parseParams(raw) {
  const params = [];
  // Models also write a list, [{"name": "a", ...}]; reading it as none made the graph fail.
  const obj = Array.isArray(raw) ? Object.fromEntries(raw.map((p) => [p && p.name, p])) : raw;
  const rawParams = obj && typeof obj === 'object' ? obj : {};
  for (const [name, p] of Object.entries(rawParams).slice(0, 4)) {
    if (!PARAM_NAME.test(name) || RESERVED.has(name) || !p || typeof p !== 'object') return null;
    const min = num(p.min);
    const max = num(p.max);
    if (!finite(min) || !finite(max) || !(max > min)) return null;
    let value = num(p.value);
    if (!finite(value)) value = (min + max) / 2;
    value = Math.min(max, Math.max(min, value));
    let step = num(p.step);
    if (!finite(step) || step <= 0 || step > max - min) step = (max - min) / 100;
    params.push({ name, min, max, value, step, label: str(p.label, 40) || name });
  }
  return params;
}

/**
 * Rectangles (or trapezoids) for a Riemann sum of fn on [a, b] with n pieces,
 * and their total. Each piece is {x0, x1, y0, y1}: y0/y1 are the heights at the
 * left and right edge (equal except for trapezoids).
 */
export function riemannPieces(fn, a, b, n, method = 'left') {
  const count = Math.min(100, Math.max(1, Math.round(n) || 1));
  if (!(Number.isFinite(a) && Number.isFinite(b)) || a === b) return { pieces: [], sum: NaN };
  const dx = (b - a) / count;
  const at = (x) => { try { return fn(x); } catch { return NaN; } };
  const pieces = [];
  let sum = 0;
  for (let k = 0; k < count; k++) {
    const x0 = a + k * dx;
    const x1 = x0 + dx;
    let y0;
    let y1;
    if (method === 'trapezoid') { y0 = at(x0); y1 = at(x1); } else {
      y0 = at(method === 'right' ? x1 : method === 'midpoint' ? (x0 + x1) / 2 : x0);
      y1 = y0;
    }
    sum += ((y0 + y1) / 2) * dx;
    pieces.push({ x0, x1, y0, y1 });
  }
  return { pieces, sum };
}

/** The definite integral, by Simpson's rule (for comparing against a Riemann sum). */
export function integrate(fn, a, b, steps = 1000) {
  const h = (b - a) / steps;
  let s = 0;
  for (let k = 0; k <= steps; k++) {
    let y;
    try { y = fn(a + k * h); } catch { return NaN; }
    s += y * (k === 0 || k === steps ? 1 : k % 2 ? 4 : 2);
  }
  return (s * h) / 3;
}

/**
 * ```apex-steps
 * {"title": "Find the derivative", "steps": [{"title": "...", "body": "markdown"}], "answer": "..."}
 * ```
 * @returns {null | {title, steps: Array<{title, body}>, answer}}
 */
export function parseStepsSpec(raw) {
  const spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object' || !Array.isArray(spec.steps)) return null;
  const steps = spec.steps
    .slice(0, 40) // 12 used to drop the end of a long solution without a word
    .map((s) => (typeof s === 'string'
      ? { title: '', body: s.trim().slice(0, 4000) }
      : { title: str(s && s.title, 120), body: str(s && s.body, 4000) }))
    .filter((s) => s.title || s.body);
  if (steps.length < 1) return null;
  return { title: str(spec.title, 120), steps, answer: str(spec.answer, 600) };
}

/**
 * ```apex-sim: a branching scenario. Each scene offers choices; a choice moves
 * the meters, explains what happened, and leads to another scene. A scene with
 * no choices is an ending. Choices pointing at a missing scene are dropped, so
 * a sloppy spec still plays instead of dead-ending.
 */
export function parseSimSpec(raw) {
  const spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object' || !spec.scenes || typeof spec.scenes !== 'object') return null;
  // Accept scenes as an object keyed by id, or an array of {id, ...}.
  const entries = Array.isArray(spec.scenes)
    ? spec.scenes.map((s, i) => [str(s && s.id, 40) || `s${i + 1}`, s])
    : Object.entries(spec.scenes);
  const ids = new Set(entries.slice(0, 16).map(([id]) => String(id)));
  const meters = (Array.isArray(spec.meters) ? spec.meters : []).slice(0, 3)
    .map((m) => {
      const min = finite(num(m && m.min)) ? num(m.min) : 0;
      const max = finite(num(m && m.max)) && num(m.max) > min ? num(m.max) : 100;
      const value = finite(num(m && m.value)) ? Math.min(max, Math.max(min, num(m.value))) : (min + max) / 2;
      return { id: str(m && m.id, 30), label: str(m && m.label, 40) || str(m && m.id, 30), min, max, value };
    })
    .filter((m) => m.id);
  const meterIds = new Set(meters.map((m) => m.id));
  const scenes = {};
  for (const [id, s] of entries.slice(0, 16)) {
    if (!s || typeof s !== 'object') continue;
    const choices = (Array.isArray(s.choices) ? s.choices : []).slice(0, 4)
      .map((c) => ({
        label: str(c && c.label, 140),
        next: String((c && c.next) ?? ''),
        feedback: str(c && c.feedback, 800),
        effects: Object.fromEntries(Object.entries((c && c.effects) || {})
          .filter(([k, v]) => meterIds.has(k) && finite(num(v)))
          .map(([k, v]) => [k, num(v)])),
      }))
      .filter((c) => c.label && ids.has(c.next));
    scenes[String(id)] = { text: str(s.text, 1500), choices };
  }
  const start = ids.has(String(spec.start)) ? String(spec.start) : entries[0] && String(entries[0][0]);
  if (Object.keys(scenes).length < 2 || !scenes[start] || !scenes[start].choices.length) return null;
  return { title: str(spec.title, 120), intro: str(spec.intro, 800), meters, start, scenes };
}

const COLORS = ['primary', 'info', 'warning', 'error', 'success', 'muted'];
const color = (v, i = 0) => (COLORS.includes(v) ? v : COLORS[i % 4]);

/**
 * ```apex-chart: a still chart of data (bar, line or pie).
 * {"title", "type": "bar", "labels": ["2019", "2020"], "series": [{"label": "GDP", "values": [21.4, 20.9]}],
 *  "xLabel", "yLabel"}
 * Pie charts use the first series. Missing values become 0.
 */
export function parseChartSpec(raw) {
  const spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object') return null;
  const all = Array.isArray(spec.labels) ? spec.labels : [];
  // More than 12 slices can't be read, and leaving some out changes every share.
  const type = ['bar', 'line', 'pie'].includes(spec.type) && !(spec.type === 'pie' && all.length > 12) ? spec.type : 'bar';
  const labels = all.slice(0, 40).map((l) => str(String(l ?? ''), 24));
  if (labels.length < 2) return null;
  const series = (Array.isArray(spec.series) ? spec.series : []).slice(0, type === 'pie' ? 1 : 4)
    .map((s, i) => ({
      label: str(s && s.label, 30),
      // A value the tutor left out is null, never 0: a missing year is not a zero one.
      values: labels.map((_, j) => {
        const given = s && Array.isArray(s.values) ? s.values[j] : null;
        const v = given === null || given === '' ? NaN : num(given);
        return finite(v) ? v : null;
      }),
      color: color(s && s.color, i),
    }));
  if (!series.some((s) => s.values.some((v) => v !== null)) || (type === 'pie' && series[0].values.some((v) => v < 0))) return null;
  return { title: str(spec.title, 80), type, labels, series, xLabel: str(spec.xLabel, 30), yLabel: str(spec.yLabel, 30) };
}

/**
 * ```apex-diagram: a still process diagram the app lays out itself.
 * {"title", "layout": "cycle" | "flow", "nodes": [{"label": "G1", "note": "Cell grows"}]}
 * A cycle loops back to the first node; a flow runs top to bottom.
 */
export function parseDiagramSpec(raw) {
  const spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object' || !Array.isArray(spec.nodes)) return null;
  const nodes = spec.nodes.slice(0, 8)
    .map((n) => (typeof n === 'string' ? { label: str(n, 40), note: '' } : { label: str(n && n.label, 40), note: str(n && n.note, 160) }))
    .filter((n) => n.label);
  if (nodes.length < 2) return null;
  return { title: str(spec.title, 80), layout: spec.layout === 'cycle' ? 'cycle' : 'flow', nodes };
}

const SHAPES = {
  circle: ['x', 'y', 'r'],
  rect: ['x', 'y', 'w', 'h'],
  line: ['x1', 'y1', 'x2', 'y2'],
  arrow: ['x1', 'y1', 'x2', 'y2'],
  text: ['x', 'y'],
  art: ['x', 'y', 'w'], // a drawing from the figure library, centred on (x, y)
};

/**
 * ```apex-scene: a moving picture on a 100 x 60 canvas (y grows downward).
 * Every coordinate is a number or an expression in the slider names, t
 * (seconds since play) and i (copy index when "repeat" is set). Text may embed
 * live values as {expression}. Uses t: the scene animates with play/pause.
 */
export function parseSceneSpec(raw) {
  const spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object' || !Array.isArray(spec.shapes)) return null;
  const allParams = parseParams(spec.params);
  if (!allParams) return null;
  const names = [...allParams.map((p) => p.name), 't', 'i'];
  const compile = (v) => {
    if (finite(num(v))) { const n = num(v); return () => n; }
    return compileExpression(String(v), names); // throws on bad input
  };
  const template = (s) => String(s).slice(0, 120).split(/(\{[^{}]+\})/).filter(Boolean)
    .map((part) => (/^\{.*\}$/.test(part) ? { fn: compileExpression(part.slice(1, -1), names) } : part));
  let usesTime = false;
  const shapes = [];
  try {
    for (const s of spec.shapes.slice(0, 40)) {
      const keys = s && SHAPES[s.type];
      if (!keys) continue;
      // Circles and rects are filled unless "fill": false; lines and text never are.
      const shape = { type: s.type, color: color(s.color, 0), fill: (s.type === 'circle' || s.type === 'rect') && s.fill !== false && s.fill !== 'false', repeat: Math.min(80, Math.max(1, Math.floor(num(s.repeat)) || 1)) };
      for (const k of keys) {
        if (s[k] === undefined) throw new Error(`missing ${k}`);
        shape[k] = compile(s[k]);
        if (/\bt\b/.test(String(s[k]))) usesTime = true;
      }
      if (s.type === 'art') {
        shape.art = artName(s.art);
        if (!shape.art) continue;
      }
      if (s.type === 'text') {
        shape.text = template(s.text ?? '');
        if (/\{[^}]*\bt\b/.test(String(s.text))) usesTime = true;
      }
      shapes.push(shape);
    }
  } catch {
    return null;
  }
  if (!shapes.length) return null;
  const readouts = (Array.isArray(spec.readouts) ? spec.readouts : []).slice(0, 4).map((r) => {
    try { return { label: str(r && r.label, 30), unit: str(r && r.unit, 12), fn: compileExpression(String(r.expr), names) }; } catch { return null; }
  }).filter((r) => r && r.label);
  // A slider no shape, text or readout reads would move nothing: drop it.
  const used = JSON.stringify([spec.shapes, spec.readouts]);
  const params = allParams.filter((p) => usesName(used, p.name));
  return { title: str(spec.title, 80), params, shapes, readouts, usesTime, caption: str(spec.caption, 300) };
}
