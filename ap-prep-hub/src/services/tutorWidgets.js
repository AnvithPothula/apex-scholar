import { figuresFor } from '../components/tutors/figure/figures';
import { ART } from '../components/tutors/figure/art';
import { labsFor } from '../components/tutors/labs';

/**
 * Prompt text that teaches the tutor to use the chat's interactive blocks.
 *
 * Each block is a fenced code block the app renders as a live widget
 * (MarkdownRenderer → GraphWidget / StepReveal / the rubric table). Kept here,
 * not inline in AITutors, so the wording is testable and shared by every mode.
 *
 * Pure — no React, no firebase.
 */

const JSON_RULES = 'the block body must be ONE valid JSON object. Inside JSON strings, write every LaTeX backslash doubled ("$\\\\frac{a}{b}$"), but a line break is \\n with one.';

const GRAPH = `apex-graph — an interactive plot with sliders. Use it when seeing a curve change genuinely helps: a function and its derivative, motion graphs, exponential/logistic growth, supply and demand, a normal distribution, a titration curve. Not for every answer.
\`\`\`apex-graph
{"title": "y = a·sin(bx)", "x": [-6.3, 6.3], "curves": [{"expr": "a*sin(b*x)", "label": "y"}], "params": {"a": {"min": 0.5, "max": 3, "value": 1, "step": 0.1, "label": "amplitude a"}, "b": {"min": 0.5, "max": 3, "value": 1, "step": 0.1, "label": "frequency b"}}}
\`\`\`
Keys: "curves" (1-4, each {"expr", "label"}), optional "x" [min,max], "y" [min,max], "xLabel", "yLabel", "params" (0-4 sliders). "expr" is plain math in x and the param names: + - * / ^, sin cos tan sec csc cot arcsin arccos arctan exp ln log log_2 sqrt abs min max sign, pi, e. A curve stops where its formula is undefined, so a relationship with regions gets one curve per region, and the graph must show every region the explanation describes. A weak-acid titration (25 mL of 0.10 M acid, 0.10 M NaOH, equivalence at 25 mL) is {"x": [0, 40], "y": [0, 14], "curves": [{"expr": "pKa + log(x/(25 - x))", "label": "buffer region"}, {"expr": "14 + log(0.10*(x - 25)/(25 + x))", "label": "excess base"}]} with a "pKa" slider. No LaTeX and no other variables in "expr". Every slider must appear in an expression, or it is dropped (a slider that moves nothing is useless).
Optional "riemann": {"a", "b", "n", "method": "left" | "right" | "midpoint" | "trapezoid", "curve": 0} draws n rectangles under a curve on [a, b] and shows the sum next to the exact integral; "n" (or a, b) may be a slider name, e.g. {"riemann": {"a": 0, "b": 4, "n": "n", "method": "right"}} with an "n" slider (step 1).
Optional "points": [{"x", "y", "label"}] draws moving points: "x" uses the sliders, "y" may use x. For a limit, slide a point toward a: {"x": "2 + h", "y": "(x^2 - 4)/(x - 2)", "label": "approaching x = 2"} with an "h" slider from -1 to 1.
Explain in words what to try ("drag b and watch the period shrink").`;

const STEPS = `apex-steps — a worked solution revealed one step at a time, so the student can attempt each step before seeing it.
\`\`\`apex-steps
{"title": "Differentiate $y = \\\\sin(3x^2)$", "steps": [{"title": "Spot the chain rule", "body": "Outer $\\\\sin(u)$, inner $u = 3x^2$."}, {"title": "Differentiate each part", "body": "$\\\\frac{d}{du}\\\\sin u = \\\\cos u$ and $u' = 6x$."}], "answer": "$y' = 6x\\\\cos(3x^2)$"}
\`\`\`
"steps": 2-8 items (never one; a one-step answer needs no block), each {"title", "body"}, bodies may use Markdown and $LaTeX$. Optional "answer".`;

const SIM = `apex-sim — a playable simulation: the student makes decisions in a realistic scenario, meters move, and each choice explains what happened. ALWAYS use it when the student asks for a sim, simulation, role-play, or "let me try it". Also use it for processes where choices have consequences (checks and balances, how a bill becomes law, a court case, a central bank responding to inflation, a firm choosing output, an ecosystem disturbance). For a relationship between quantities, use apex-graph; for a thing that moves, apex-scene. Introduce it in one or two sentences, then put the whole sim in ONE block; never describe a "simulation" in prose without the block.
\`\`\`apex-sim
{"title": "Checks and balances", "intro": "You are the President.", "meters": [{"id": "power", "label": "Presidential power", "value": 50}, {"id": "approval", "label": "Public approval", "value": 60}], "start": "bill", "scenes": {"bill": {"text": "Congress passes a bill you oppose.", "choices": [{"label": "Veto it", "next": "override", "effects": {"power": 10, "approval": -5}, "feedback": "A veto is the President's check on Congress (Article I, Section 7)."}, {"label": "Sign it", "next": "signed", "effects": {"approval": 5}, "feedback": "The bill becomes law."}]}, "override": {"text": "Congress gathers a two-thirds vote in both chambers and overrides you. The law stands."}, "signed": {"text": "The law takes effect."}}}
\`\`\`
Keys: "meters" (0-3, each {"id", "label", "value", optional "min"/"max", default 0-100}); "scenes" (4-10) keyed by id, each {"text", "choices": [2-3 {"label", "next", "effects": {meterId: change}, "feedback"}]}; a scene with no "choices" is an ending, and every path must reach one. "feedback" names the real concept, case, or rule behind the outcome so the sim teaches it. Keep every scene accurate to the course.`;

const CHART = `apex-chart — a still chart of data: bar (compare categories), line (change over time), pie (parts of a whole). For real or illustrative numbers the student should read: GDP by year, an energy mix, a survey, allele frequencies.
\`\`\`apex-chart
{"title": "US electricity sources, 2023", "type": "pie", "labels": ["Natural gas", "Coal", "Nuclear", "Renewables"], "series": [{"label": "Share (%)", "values": [43, 16, 19, 22]}]}
\`\`\`
Keys: "type" bar | line | pie, "labels" (2-12, up to 40 for a line), "series" (1-4, each {"label", "values"} with one number per label, null where there is no data; pie uses one series), optional "xLabel", "yLabel". Say where the numbers come from or that they are illustrative.`;

// Models copy this example, so keep it a topic with no ready-made figure or lab.
const DIAGRAM = `apex-diagram — a bare list of stages in a loop ("cycle") or in order ("flow"). Use apex-figure instead whenever where things happen, or what goes in and out, matters.
\`\`\`apex-diagram
{"title": "How a bill becomes a law", "layout": "flow", "nodes": [{"label": "Introduced", "note": "A member of Congress files the bill."}, {"label": "Committee", "note": "A committee studies, changes or drops it."}, {"label": "Floor votes", "note": "Both chambers must pass the same text."}, {"label": "President", "note": "The president signs or vetoes it."}]}
\`\`\`
Keys: "layout" cycle | flow, "nodes" (2-8, each {"label" up to 30 characters, "note" one short sentence}).`;

// Drawings whose parts can be labelled; the rest are icons.
const LABELLED_ART = Object.entries(ART).filter(([, a]) => Object.keys(a.parts).length);
const ICON_ART = Object.entries(ART).filter(([, a]) => !Object.keys(a.parts).length).map(([n]) => n);
const DRAWING_SUBJECTS = /biology|psychology|environmental/i;

function figureDoc(subject) {
  const library = figuresFor(subject);
  const lib = library.length
    ? `READY-MADE FIGURES for this course, drawn by hand and checked. Use one only when it shows the exact topic asked about; it always keeps its own title and caption, so never use one to stand in for a different topic (energy-flow is not the cell cycle). When one fits, use it instead of drawing your own:
\`\`\`apex-figure
{"use": "${library[0][0]}"}
\`\`\`
Optional "highlight": [item ids or part names] to focus on part of it, "steps": false for a still picture. Names:
${library.map(([name, f]) => `- ${name}: ${f.about}`).join('\n')}

`
    : '';
  const drawings = DRAWING_SUBJECTS.test(String(subject || ''))
    ? `Drawings ("art") and the parts each can label: ${LABELLED_ART.map(([n, a]) => `${n} (${Object.keys(a.parts).join(', ')})`).join('; ')}. Icons: ${ICON_ART.join(', ')}.`
    : `Drawings ("art"): ${Object.keys(ART).join(', ')}.`;
  return `apex-figure — an illustrated, textbook-style figure: cells and organelles drawn properly, processes as labelled boxes and molecules inside compartments, joined by arrows. Dots can flow along arrows, and "steps" let the student build it up stage by stage, so it is both a still picture and an animation. Use it for structures and for processes where location, inputs and outputs matter (photosynthesis, respiration, membrane transport, gene expression, nutrient cycles, a galvanic cell, the circular flow). Tapping anything with a "note" shows the note.
${lib}DRAW YOUR OWN when no ready-made figure shows the topic (or use apex-diagram for a bare list of stages):
\`\`\`apex-figure
{"title": "Facilitated diffusion through a channel protein", "height": 56, "regions": [{"id": "mem", "shape": "membrane", "x": 50, "y": 28, "w": 100, "h": 10}], "items": [{"id": "out", "kind": "text", "label": "Outside: high K+", "x": 22, "y": 6}, {"id": "in", "kind": "text", "label": "Inside: low K+", "x": 22, "y": 51}, {"id": "ch", "kind": "box", "label": "Channel", "x": 50, "y": 28, "w": 9, "h": 16, "color": "purple", "note": "Its hydrophilic pore lets K+ cross the hydrophobic core of the membrane."}, {"id": "k1", "kind": "molecule", "label": "K+", "x": 50, "y": 8, "color": "orange"}, {"id": "k2", "kind": "molecule", "label": "K+", "x": 50, "y": 49, "color": "orange"}, {"id": "why", "kind": "text", "label": "Down its gradient: no ATP used", "x": 78, "y": 40, "size": "small"}], "arrows": [{"from": "k1", "to": "k2", "flow": true, "color": "orange"}], "steps": [{"text": "K+ is more concentrated outside the cell.", "show": ["k1", "out", "in"]}, {"text": "It diffuses through the channel down its gradient, with no ATP: facilitated diffusion.", "show": ["k2", "k1>k2", "why"]}]}
\`\`\`
Canvas 100 wide, "height" 30-100 (default 60). x and y are always the CENTRE of an item or region; leave 3+ units between items and keep everything inside the canvas.
"items" (up to 36): {"id", "kind", "label", "x", "y", optional "color", "note" (one sentence on what it does), "w", "h"}. Kinds: box (a structure or process, sized to its text), molecule (a pill: H2O, CO2, NADH), burst (ATP, energy released), cycle (a ring with arrows: Krebs, Calvin; "w" is its diameter), text (a plain label; "size": small | large), art (a drawing: "art" name, "w" its width; "labels": true or a list of its parts to label with leader lines, which need about 22 units free on each side; "label" with "labelAt": over | above | below for a caption).
"regions" (drawn behind, for compartments): {"id", "label", "shape": box | blob | any drawing name, "x", "y", "w", "h", "color"}.
"arrows": {"from", "to" (item ids, or [x, y] points), optional "label" (a few words), "color", "flow": true (dots travel along it), "curve" (-1 to 1 bends it), "dashed": true, "head": false (a plain line), "both": true}. An arrow's id is "from>to" unless you give "id".
"steps" (optional, 2-8): [{"text", "show": [ids of the items and arrows that appear at this step]}]; anything in no step is always shown. Never write just one step: if the figure has no stages to build up, leave "steps" out and it is a still picture.
Colours: green, blue, red, orange, yellow, purple, teal, pink, brown, gray. Write formulas plainly (CO2, NADP+, Ca2+); the app sets subscripts and charges.
${drawings}`;
}

function labDoc(subject) {
  const labs = labsFor(subject);
  if (!labs.length) return '';
  return `apex-lab — one of Apex Scholar's hand-built simulations, opened in the chat. When the student wants to try something themselves and a lab below fits, use it rather than building an apex-scene or apex-graph. Say in one sentence what to try. The block is the only way to open a lab: never link to one or write its id in your text.
\`\`\`apex-lab
{"lab": "${labs[0][0]}"}
\`\`\`
Labs for this course:
${labs.map(([name, l]) => `- ${name}: ${l.about}${l.presets ? ` (to open it set up for the question, add "preset": ${l.presets.map((x) => `"${x}"`).join(' | ')})` : ''}`).join('\n')}`;
}

const SCENE = `apex-scene — a moving or adjustable picture: a pendulum swinging, a wave travelling, a projectile in flight, orbits, particles spreading by diffusion, a lever balancing. Use it when watching the thing move teaches more than a curve does.
\`\`\`apex-scene
{"title": "Simple pendulum", "params": {"L": {"min": 10, "max": 45, "value": 30, "step": 1, "label": "length L"}, "A": {"min": 0.1, "max": 0.8, "value": 0.4, "step": 0.05, "label": "amplitude (rad)"}}, "shapes": [{"type": "line", "x1": 50, "y1": 5, "x2": "50 + L*sin(A*cos(sqrt(980/L)*t))", "y2": "5 + L*cos(A*cos(sqrt(980/L)*t))", "color": "muted"}, {"type": "circle", "x": "50 + L*sin(A*cos(sqrt(980/L)*t))", "y": "5 + L*cos(A*cos(sqrt(980/L)*t))", "r": 3, "color": "primary"}, {"type": "text", "x": 50, "y": 57, "text": "period = {2*pi*sqrt(L/980)} s (L in cm)"}], "caption": "A longer string swings more slowly; the amplitude barely matters."}
\`\`\`
The canvas is 100 wide and 60 tall, (0,0) top left, y grows downward. Shapes: circle {x,y,r}, rect {x,y,w,h}, line and arrow {x1,y1,x2,y2}, text {x,y,"text"}, art {x,y,w,"art"} (an apex-figure drawing centred on x,y, e.g. a ribosome moving along mRNA); optional "color" primary | info | warning | error | success | muted, "fill": false for outlines, "repeat": n (up to 80) to draw n copies with i = 0..n-1. Any coordinate may be a number or an expression in the slider names, t (seconds, the scene animates when t is used) and i. Text shows live values as {expression}. Optional "params" (0-4 sliders, as in apex-graph), "readouts" [{"label", "expr", "unit"}], "caption". Keep everything inside the canvas at every slider value.`;

const RUBRIC = 'RUBRICS: when you present an AP scoring rubric, use a Markdown table with a "Points" column (e.g. "0–1", "0–4") and one row per scoring row. The app turns it into an interactive rubric the student can score their own work against.';

/**
 * @param {{mode?: string, subject?: string}} opts  the tutor mode ('Explain',
 *   'Walkthrough', ...) and subject name ('AP Biology'), which picks the
 *   library figures and labs worth listing
 * @returns {string} prompt block, or '' where widgets make no sense
 */
export function widgetDirective({ mode = 'Explain', subject = '' } = {}) {
  // MCQ mode must answer with bare JSON; any fenced block breaks the parser.
  if (mode === 'Practice MCQ') return '';
  const lab = labDoc(subject);
  return `VISUAL BLOCKS (the app renders these fenced blocks as live widgets; ${JSON_RULES}).
Most answers need none. When a picture would help, pick the one that fits: apex-chart for data; apex-figure for anything with structure or a process (a ready-made one if it fits); apex-graph to explore a function; ${lab ? 'apex-lab or ' : ''}apex-scene when the student should control or watch something move; apex-sim only for decisions. When the student asks to see something (an image, a picture, a diagram, a graph, a curve, a chart or a visual), always answer with a block, never a description of one. At most two blocks per answer, unless the student asks for more.
${figureDoc(subject)}

${CHART}

${GRAPH}

${SCENE}
${lab ? `\n${lab}\n` : ''}
${STEPS}

${SIM}

${DIAGRAM}

${RUBRIC}`;
}

/** Walkthrough mode leans on the step-reveal block instead of a static list. */
export const WALKTHROUGH_DIRECTIVE = `MODE: Step-by-step walkthrough.
Give a one-sentence setup (what we're solving and the key idea), then put the solution in ONE \`\`\`apex-steps block: one key action per step, each step saying what you do and why, math in $LaTeX$. Put the final answer in "answer". After the block, add one sentence on the general approach and one follow-up question. If the problem is not step-shaped (a definition, a quick fact), just answer normally.`;

export default widgetDirective;
