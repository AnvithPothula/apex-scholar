# Pack format and rendering rules

Read this before writing a pack. Everything here comes from the validator
(`utils/studyPack.validatePack`, run over every registered pack by
`utils/studyPack.test.js`), the renderer, or a bug that shipped once.

## Contents
1. File shape
2. Sections and questions
3. Blocks: flashcards and simulations
4. Fenced widgets inside a body (steps, graphs)
5. Maths and markdown pitfalls
6. Credits for adapted McCreary material
7. Existing simulation components

## 1. File shape

`src/data/packs/ap<Course>Unit<N>.js`, **import-free** (scripts/prerender.mjs
loads it directly). Header comment: which CED edition and topics it follows,
which exclusion/boundary statements it honours, what the sims are, and where
anything adapted came from.

```js
const fence = (lang, spec) => '```' + lang + '\n' + JSON.stringify(spec) + '\n```';
const steps = (spec) => fence('apex-steps', spec);   // only if used: { title, steps: [{ title, body }], answer } and nothing else
const graph = (spec) => fence('apex-graph', spec);   // only if used; `equal: true` keeps circles round

const pack = {
  slug: 'ap-chemistry/unit-2',              // class id from catalog.js + /unit-N
  subject: 'AP Chemistry',                  // exact subject string
  unit: 'Unit 2: Compound Structure and Properties',
  examWeight: '7–9% of the exam',           // from the CED; courses without unit weights say so
  intro: '…two or three sentences…',
  license: 'CC BY-NC-SA 4.0',               // only with credits
  credits: [ /* see §6 */ ],
  sections: [ /* see §2 */ ],
};

export default pack;
```

**BC packs that repeat AB:** keep one file. When BC adds topics, the AB file also
exports `bc = { slug, subject, examWeight, sections }` (only the extra
sections), and the BC entry in `packs/index.js` has `variant: 'bc'` and a `load`
that merges it. `scripts/prerender.mjs` reads the same `variant`.

**`apex-graph` ranges are arrays:** `x: [min, max]`, `y: [min, max]`. An object
such as `{ min, max }` is ignored (a test catches it).

## 2. Sections and questions

```js
{
  id: '2.3',                       // CED topic number, or a range '2.9–2.11'; unique
  ced: 'LO 2.3.A; Baker v. Carr',  // what it covers, for the reader of the file
  title: 'Congressional Behavior',
  minutes: 8,                      // > 0; realistic reading + activity time
  summary: '2–3 sentences: the takeaway',
  body: String.raw`### Markdown…`, // String.raw so LaTeX backslashes survive
  blocks: [],                      // optional flashcards / sims (§3)
  precheck: Question,              // asked first in "Skip what I know", reused as the retry
  checkpoints: [Question, Question],
  revisit: 'One dense recap line shown after a miss.',
}
```

Question: `{ question, choices: [4 strings], answer: 0, explanations: [4] }`.
- Exactly four choices, no duplicates (case-insensitive). Put the key first
  (`answer: 0`); the app shuffles per question.
- `explanations[answer]` must start with "Correct", every other with
  "Incorrect". Each explanation says why, naming the specific mistake.
- Maths in a question or choice needs `String.raw` and `$…$`; plain strings
  need doubled backslashes (`'$\\frac{a}{b}$'`).
- Currency inside markdown is `\\$5` in plain strings (`\$5` in String.raw);
  a bare `$` starts maths. Sort and timeline labels are plain text, so write
  "5 dollars" there.

## 3. Blocks

```js
{ type: 'flashcards', cards: [{ front, back }, …] }
{ type: 'sim', sim: 'sort-buckets', props: { title, buckets: [2–6 names], items: [{ label, bucket, why }] } }
{ type: 'sim', sim: 'timeline-order', props: { title, events: [{ year, label, when? }], hideYears?, instruction? } }
{ type: 'sim', sim: 'incline-lab' }      // components that take no props
{ type: 'sim', sim: 'loop-tracer', props: { preset: 'digits' } }   // a preset picks the starting scenario
```
- sort-buckets: 2–6 buckets, at least 3 items, unique labels, valid bucket
  indexes. With ≤3 buckets they wrap; 4 → 2×2 on phones; 5–6 → 2×3.
- timeline-order: `title` is a short name with no final period; the activity
  adds ": tap the events from earliest to latest." itself.
- timeline-order: at least 3 events, `year` numeric and ascending. Use
  `hideYears: true` with step numbers for processes (how a bill becomes law,
  succession stages), plus an `instruction` such as "tap the steps in the
  order they happen". `when` shows a display date like "c. 2500 BCE".

## 4. Fenced widgets in a body

**Steps** (worked example, revealed one step at a time):
```js
${steps({
  title: '…',          // ≤ 120 chars or it is cut (test enforces)
  steps: [{ title: '…', body: '$…$ with \\\\ doubled backslashes' }],
  answer: '…',
})}
```
**Graph** (sliders over a function; expressions compiled by utils/mathExpr,
which knows `exp ln log(=log10) log2 sqrt abs sin cos tan …` and `^`):
```js
${graph({
  title: '…',                      // ≤ 80 chars
  x: [x0, x1], y: [y0, y1],        // y optional (auto-fit)
  xLabel: '…', yLabel: '…',        // ≤ 30 chars, optional
  curves: [{ expr: 'a * b^x', label: '…' }],          // ≤ 4 curves, label ≤ 40
  params: { a: { min, max, value, step, label } },    // ≤ 4 sliders, label ≤ 40
})}
```
Log base b is `ln(x) / ln(b)`. A test fails if any title or label would be
cut, so keep them short.

## 5. Maths and markdown pitfalls

All of these rendered wrong at least once; most are now enforced by tests,
but check the page anyway.
- **Display equations** go on their own line, `$$…$$`, with a blank line
  before and after. The preprocessor turns that line into real display maths.
  Glued to a neighbouring line, it renders inline mid-sentence.
- **Phone width.** A display equation must fit about 328 px (a 360 px phone).
  Don't join several formulas with `\qquad` on one line; give each its own
  `$$` line, or use `\begin{aligned} … \\ … \end{aligned}` for a long chain.
  Keep prose annotations out of the maths.
- **No `·` (middle dot) inside maths.** Inside `\text{}` it renders as red
  `\cdotp`. Write `\text{N}\cdot\text{m}`.
- **No `|` inside maths in a table row.** It splits the cell. Use
  `\lvert x \rvert`.
- **Tables:** at most 3 columns, or they scroll sideways on phones. Turn wider
  comparisons into a list per item. Inline maths can't wrap, so a cell with a
  long formula forces the table wide even at 3 columns; put formulas in a list.
- Headings start at `###`. Bold sparingly. Keep paragraphs short; this is
  read on phones.

## 6. Credits for adapted McCreary material

The intelligent textbooks are CC BY-NC-SA 4.0. If you adapt text, examples,
or rebuild a MicroSim, add both fields; StudyPack renders the attribution.
```js
license: 'CC BY-NC-SA 4.0',
credits: [{
  title: 'Introduction to Physics',
  author: 'Dan McCreary',
  url: 'https://dmccreary.github.io/intro-to-physics-course/',
  license: 'CC BY-NC-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  note: 'The incline simulation is rebuilt from its inclined-plane and static friction MicroSims.',
}],
```
Also name the source in the component's doc comment ("Modeled on … MicroSim in
Dan McCreary's …, rebuilt as an Apex component"). Don't credit a book you
only glanced at.

## 7. Existing simulation components

Register a new one in three places, all under the same key (the `sim:` name):
1. `SIMS` in `src/pages/StudyPack.jsx` (the pack page).
2. `LABS` in `src/components/tutors/labs.js`: title, `subjects` (lower-case
   pieces of the subject name) and a one-line `about`, so that course's tutor
   can open it in a chat with ```apex-lab.
3. `LAB_COMPONENTS` in `src/components/tutors/LabWidget.jsx` (lazy import).
   `figure.test.js` fails if 2 and 3 disagree.
Sims that need pack-specific props (sort-buckets, timeline-order) skip 2 and 3.

Graph sims share `src/components/study/plot.jsx` (axes with numbers, `Plot`, `SimCard`,
`Slider`, `Picker`, `Readout`, `usePlay`); build new ones on it, don't hand-draw axes.
Every sim, graph or not, uses that kit: `SimCard` (or the `sim-card` class + `SimTitle`),
`Slider` and `Stats`; `wide:` instead of `sm:`/`md:` for layout (a sim in a chat is narrow
on a wide screen); `useSmooth` so the picture glides when a slider jumps; `useFrame` for
anything that keeps moving. SVG text is at least `fontSize="11"`, and `spread()` keeps
labels at a graph's edge apart. The reset button comes from `SimFrame`; don't add one.
On touch screens every radio or toggle in a sim is at least 40px tall, so a square tile needs
`aspect-square w-full` or the tiles widen and overlap. Only the mobile preset shows this; the sweep's iframes don't.

Before building a new sim, check this table and `LABS` for one that already
fits; if a new sim also suits an earlier unit (same course or another), add it
to that unit's pack too and re-verify that page.

| sim | What it does |
|---|---|
| `polymer-builder` | Dehydration synthesis vs hydrolysis, join and split monomers |
| `saturation-slider` | Double bonds in fatty-acid tails vs packing |
| `neuron-firing` | Threshold, all-or-nothing, firing rate |
| `sa-volume` | Surface-area-to-volume ratio of a growing cell (McCreary Biology) |
| `tonicity` | Osmosis in animal and plant cells (McCreary Biology) |
| `serial-position` | A real serial-position memory experiment |
| `projectile-launcher` | Horizontal vs vertical velocity in projectile motion |
| `energy-pyramid` | The 10% rule across trophic levels |
| `mercator-distortion` | Map projection area distortion by latitude |
| `pes-builder` | Electron configuration → photoelectron spectrum |
| `outlier-pull` | Mean/SD vs median/IQR resistance to an outlier |
| `pv-process` | Thermodynamic processes, W, Q, ΔU on a PV diagram |
| `field-map` | Electric field and potential of up to three point charges. Props `preset`, `equipotentials: true` |
| `ppc-explorer` | Production possibilities and opportunity cost |
| `java-arithmetic` | int vs double, `/`, `%` and casts in Java |
| `string-lab` | Java String methods, substring indices and exceptions |
| `loop-tracer` | Step a Java loop one condition check at a time; `preset`: `for`, `digits`, `reverse`, `nested` (one block per preset) |
| `boolean-lab` | Truth tables for two Boolean expressions (De Morgan, precedence) plus `&&` short-circuit with a divide-by-zero |
| `binary-lab` | Tap bits to add place values (4 or 8 bits), type a number, Add 1 to overflow; one byte read as a number, an ASCII character and a gray shade |
| `sampling-lab` | Sample an analog wave: samples and bits per sample sliders, levels, bits to store and average error |
| `compression-lab` | Run-length encode a 32-pixel row, lossless or lossy (fewer shades); a noisy row shows compression backfiring |
| `data-lab` | A messy 12-response survey: clean entries, drop incomplete/invalid rows, filter by grade; bar chart and average update |
| `line-break-lab` | Re-break "The Red Wheelbarrow": cycle each gap between no break, line and stanza; counts lines/stanzas, words per line, lone and split words |
| `shift-finder` | Tap the line where Sonnet 18 or 130 turns; explains decoy "but"/"yet" lines, the signal, and the before/after contrast |
| `audience-lab` | One pitch (later library hours) for a town council, parents or students: pick up to 3 sentences; scores fit, flags the audience's main worry and lines that alienate |
| `evidence-lab` | Choose evidence for claims of four sizes; meter shows support vs need, flags off-topic evidence, and the biggest claim can't be carried (narrow it) |
| `paragraph-builder` | One body paragraph for a later school start: pick evidence (strong, anecdotal, off-topic), how to introduce it and the commentary; scores 1–4 like the Evidence and Commentary row, with reasons |
| `frame-builder` | Opening and closing for one argument (rail-line trail) judged against three rhetorical situations (council, op-ed, neighbors); same sentences gain or lose fit; return-to-opening depends on the opening |
| `transition-lab` | One body paragraph (claim, evidence, evidence, concession, commentary) with a transition picker before each sentence; each choice guides, works or misleads, with reasons; scores 0–8 |
| `connotation-lab` | One sentence about a school board meeting for three writers (news, editorial, critic): swap same-denotation words (delegation/group/mob), tone meter, mixed-signal flag, precise vs vague vs false number; scores 0–4 |
| `thesis-lab` | Five sources arrive one at a time and five theses are judged against them (supports, accounted for, conflicts, left out): revising a thesis for new evidence. No props. English Language 6 |
| `government-builder` | Give the national government the powers the Articles lacked; 6 crises of the 1780s solved vs Anti-Federalist objections; presets Articles / 1787 / Bill of Rights (APUSH 3, AP Gov 1) |
| `enzyme-lab` | Amylase or pepsin: temperature, pH, substrate sliders and competitive/noncompetitive inhibitor; rate vs substrate curve (McCreary Biology) |
| `chemiosmosis-lab` | Mitochondrial ETC: toggle O₂, uncoupler, blocked ATP synthase; electron flow, H⁺ gradient, ATP, heat |
| `mitosis-lab` | One cell (4 chromosomes) from G₂ to cytokinesis: play/scrub/jump, animal or plant, live chromosome/chromatid/DNA/nuclei/cell counts, blocked spindle, skipped cytokinesis. For AP Bio Unit 4 |
| `conditioning-lab` | Classical conditioning: tone + food, tone alone, rest, similar tone, light + tone; CR strength over trials (acquisition, extinction, spontaneous recovery, generalization, higher-order) |
| `schedule-lab` | Cumulative records for CRF, FR 10, VR 10, FI, VI with reinforcer ticks; optional extinction phase (resistance to extinction) |
| `implicit-lab` | Move a point on x²+y²=25, x²+xy+y²=7 or the folium; dy/dx = N/D, tangent line, horizontal/vertical tangents, quick-pick points (McCreary Calculus). Props `preset`: 'circle' / 'tilted' / 'folium' |
| `inverse-lab` | f and f⁻¹ across y = x (x³+x, eˣ, x³, sin x); reciprocal slopes at (a, f(a)) and (f(a), a), vertical tangent when f′(a) = 0 (McCreary Calculus) |
| `revenue-lab` | One district's harvest under Ottoman tax farming, Mughal zamindars, Mexica tribute, Ming silver taxes: harvest and per-system sliders, state / collector / villagers' shares, who carries a bad year's risk (AP World 3) |
| `password-space` | Password search space and crack time |
| `scale-builder` | Major scales, key signatures, audio playback |
| `meter-lab` | Simple and compound meter with an audible click track |
| `case-lab` | Latin cases: word order doesn't change meaning |
| `boolean-search` | AND / OR / NOT database searching |
| `incline-lab` | Static vs kinetic friction on an incline, FBD (McCreary Physics) |
| `vsepr-explorer` | VSEPR shapes, angles, hybridization, polarity (McCreary Chemistry) |
| `law-large-numbers` | Running proportion of trials settling toward p |
| `clt-lab` | Sampling distribution of the mean from any population as n grows |
| `population-pyramid` | Birth rate and life expectancy reshape a population pyramid |
| `labor-market` | Employed/unemployed/not-in-labor-force counts → unemployment and participation rates |
| `market-lab` | Supply and demand with ceiling, floor or per-unit tax; CS, PS, DWL, incidence (McCreary Economics) |
| `firm-lab` | Price-taking firm's MC/ATC/AVC: price, fixed cost and input-price sliders; MR = MC output, profit/loss rectangle, shutdown (min AVC), break-even and long-run entry/exit (McCreary Economics; AP Micro 3) |
| `monopoly-lab` | Firm with market power on the Unit 3 costs: demand/steepness/fixed-cost sliders; MR = MC price and output, CS, profit, DWL; perfect price discrimination; long-run monopolistic competition (tangency, excess capacity). Props `preset`: 'monopoly' / 'discrimination' / 'moncomp' (AP Micro 4) |
| `game-lab` | 2×2 payoff matrix (cartel, advertising, one dominant strategy, two equilibria; editable): student picks the Nash equilibria, then sees dominant strategies and the incentive to switch. Props `preset` (AP Micro 4) |
| `unit-circle-lab` | Unit circle at the 17 standard angles: P = (cos θ, sin θ) with exact values, tan as the ray's slope, and the sin/cos/tan graph unwrapped beside it. No props (AP Precalc 3.2–3.5) |
| `polar-lab` | r = a + b cos(kθ) with presets (circle, cardioid, limaçon with loop, 3- and 4-petal roses), a θ tracer, an r-vs-θ graph and a toward/away-from-origin readout. Props `preset`: 'circle' / 'cardioid' / 'loop' / 'rose3' / 'rose4' (AP Precalc 3.14–3.15); `area: true` shades the swept region and shows ½∫r² dθ (Calc BC 9.8) |
| `parametric-lab` | a particle on a loop, an ellipse or a cycloid: velocity vector, speed, dy/dx, d²y/dx², distance vs displacement. Props `preset`: 'loop' / 'ellipse' / 'cycloid' (Calc BC 9.1–9.6) |
| `series-lab` | partial sums of five series with the alternating error bound, and Maclaurin polynomials over their functions. Props `preset`: 'sums' / 'sin' / 'cos' / 'exp' / 'geo' / 'ln' (Calc BC Unit 10) |
| `limit-lab` | Two points close in on x = c beside a table of values; one-sided and two-sided limits, f(c), kind of discontinuity. Props `preset`: 'hole' / 'moved' / 'jump' / 'infinite' / 'wild' / 'smooth' (Calc AB/BC 1.3–1.13) |
| `derivative-lab` | Secant to tangent as h shrinks, with the graph of f′ drawn below; corner and vertical tangent cases. Props `preset`: 'cubic' / 'sin' / 'exp' / 'abs' / 'root' (Calc AB/BC 2.2–2.4) |
| `riemann-lab` | Left, right, midpoint and trapezoidal sums (1–60 pieces) vs the exact integral, over/under reasoning; accumulation function g(x) with g′ = f. Props `preset`: 'sums' / 'accumulate'. In the tutors only so far; for Calc AB/BC Unit 6 |
| `slope-field-lab` | Five slope fields, tap a start point for its solution curve, Euler steps. Props `preset`: 'x' / 'y' / 'diff' / 'circle' / 'logistic'. Calculus 7.4, 7.5 and 7.9 (Euler and logistic are BC only). `plain: true` hides Euler's method and the logistic equation, for AB |
| `slope-match-lab` | Seven slope fields to match with one of four equations, with the reason; `preset: 'bc'` adds logistic growth (Calculus 7.3) |
| `rational-lab` | Pick factors top and bottom: zeros and multiplicity, holes, vertical/horizontal/slant asymptotes, end behavior. Props `preset`: 'cubic' / 'hole' / 'slant' / 'even' (Precalc 1.4–1.10) |
| `regression-lab` | Linear, quadratic or exponential fit with residual plot, r, r² and a verdict; add an extra point. Props `preset`: 'line' / 'growth' / 'arc', `model`: 'linear' / 'quadratic' / 'exponential' (Precalc 1.13–1.14, 2.5–2.6; Statistics regression) |
| `distribution-lab` | Normal (z-scores, shaded area, 68–95–99.7) and binomial (exact probability, mean, SD, normal overlay). Props `preset`: 'normal' / 'binomial' (AP Stats 2.10–2.11) |
| `labor-lab` | Firm hiring workers 1–8 (exam-style table + graph): output price, productivity and market wage sliders; MRP = P × MP, hire while MRP ≥ MFC; preset 'monopsony' uses an upward labor supply (MFC above it) and can show the competitive outcome. Props `preset`: 'competitive' / 'monopsony' (AP Micro 5) |
| `related-rates-lab` | Sliding ladder, filling cone, growing balloon: both rates update as the shape moves. Props `preset`: 'ladder' / 'cone' / 'balloon' (Calc 4.4–4.5) |
| `mvt-lab` | Secant and tangent on [a, b]: average rate, the c where f′(c) matches it, and functions where the theorem's conditions fail. Props `preset` (Calc 5.1) |
| `candidates-lab` | Candidates test: endpoints and critical points checked in a table for the absolute max and min. Props `preset` (Calc 5.2–5.5) |
| `three-graphs-lab` | f, f′ and f″ linked on one x, with rising/falling and up/down strips. Props `preset` (Calc 5.6–5.9) |
| `optimize-lab` | Box or can: slide a dimension and watch the quantity and its derivative. Props `preset` (Calc 5.10–5.11) |
| `signal-lab` | Epinephrine → G protein → cAMP → kinase → glucose with counts at each step; break one step. Props `preset`: 'none' / 'no-bind' / 'stuck-on' / 'block-kinase' / 'keep-camp' (Bio 4.2–4.3) |
| `feedback-lab` | Blood sugar after a meal or exercise (negative feedback) and childbirth (positive), with missing hormones or weak receptors. Props `preset`: 'glucose' / 'labor' (Bio 4.4) |
| `cell-cycle-lab` | Ring clock with G₁, G₂ and M checkpoints, a cyclin/Cdk graph, four problems, and checkpoints on or broken. Props `preset`: 'none' / 'no-signal' / 'damage-g1' / 'damage-s' / 'unattached' (Bio 4.6) |
| `poll-lab` | Twelve polls of a made-up measure: real support, sample size (100–5,000), random or self-selected sample, neutral or loaded question; 1/√n margin and too close to call. Props `preset`: 'random' / 'optin' / 'loaded' (Gov 4.5–4.6) |
| `economy-lab` | Recession or high inflation; change spending, taxes or interest rates and watch unemployment, inflation and the deficit. Props `preset`: 'recession' / 'inflation' (Gov 4.9, Macro 3–4) |
| `particle-lab` | Motion on a line with x, v and a graphs; speeding up vs slowing down. Props `preset`: 'cubic' / 'quad' / 'trig' (Calc 4.2) / 'distance' (shades v and adds displacement and distance, Calc 8.2) |
| `linearization-lab` | Tangent line estimate vs the real value, over or under by concavity. Props `preset`: 'root' / 'exp' / 'ln' / 'cubic' (Calc 4.6) |
| `argument-lab` | Build a literary argument: thesis, evidence and commentary that fit together (AP Lit 3) |
| `pseudocode-lab` | Runs AP CSP exam pseudocode one step at a time and shows the variables. Props `preset`: 'basics' / 'choices' / 'loops' / 'lists' / 'procedures' / 'random' (CSP 3) |
| `search-lab` | Linear vs binary search, one comparison at a time (CSP 3.11) |
| `efficiency-lab` | How step counts grow with input size: reasonable vs unreasonable time (CSP 3.17) |
| `pricing-lab` | Price and cost for a plain or unique product vs a $20 rival: units, revenue, profit (Business 2) |
| `customer-value-lab` | Customer lifetime value vs acquisition cost (Business 2) |
| `chart-lab` | Match a question to the chart that answers it (Business 2) |
| `ab-test-lab` | Two headlines on small and large samples (Business 2) |
| `life-cycle-lab` | A product from introduction to decline, with sales and profit (Business 2) |
| `savings-lab` | Balance, money put in, and value in today's dollars after inflation (Business 3.1) |
| `debt-lab` | Paying off a credit card: time, total interest, what $25 more a month saves, payments that never clear it (Business 3.2) |
| `break-even-lab` | Revenue and total cost lines, break-even units, profit or loss (Business 3.5) |
| `income-statement-lab` | Revenue down to net profit as bars, with the three margins (Business 3.6) |
| `balance-sheet-lab` | Post transactions and see assets always equal liabilities plus equity (Business 3.7) |
| `cash-flow-lab` | A profitable business that runs out of cash while customers take months to pay (Business 3.8) |
| `motion-graphs` | A cart on a track driven by a starting velocity and four 2 s segments of constant acceleration (−2 to +2 m/s²): motion diagram with v and a arrows, linked x–t, v–t and a–t graphs, the x–t tangent (slope = v) and shaded v–t area (= Δx) at a time cursor, speeding up vs slowing down from the signs of v and a, and a match-the-position-graph challenge with feedback per segment (presets: turnaround, constant, speed-up-slow-down, negative-direction) (physics 1, mechanics) |
| `energy-track` | Release a 0.5–2 kg cart from 0.5–2.5 m down a smooth 30° ramp, across a 2 m rough patch (μ 0–0.5) into a spring (k 100–800 N/m), g = 10: live K, U_g, U_s, thermal and total energy bars; switch the system to the cart alone to see the same run as work by gravity, spring and friction (W_net = ΔK), and move the zero of U_g; with friction it stops after h/μ of rough track (presets: frictionless, friction) (physics 1, mechanics) |
| `collision-lab` | Two carts on a track, elastic, inelastic, stuck together or pushed apart: masses, velocities, momentum bars, kinetic energy and center-of-mass velocity before and after (presets: elastic, inelastic, stick, explode) (physics 1, mechanics) |
| `impulse-lab` | A cart stops or bounces: the area under the force–time curve (impulse) stays the same while a longer contact time lowers the force (physics 1, mechanics) |
| `drag-lab` | Falling with drag F = −kv: velocity, acceleration and distance curves, terminal velocity mg/k and time constant m/k (mechanics) |
| `loop-lab` | A cart in a vertical loop: speed, normal force and weight at every angle, and where it falls off if it is too slow (mechanics, physics 1) |
| `planet-lab` | Gravity inside and outside a solid sphere or hollow shell (shell theorem) (mechanics) |
| `population-lab` | J curve or S curve: growth rate, carrying capacity, and a delay that causes overshoot, falling K and dieback over 60 years (environmental science) |
| `survivorship-lab` | Type I (elephant), II (robin) and III (oyster) survivorship on a log scale, with K- or r-selected traits (environmental science) |
| `demographic-lab` | Slide or play through the four stages of the demographic transition model: birth rate, death rate, population, RNI and doubling time (environmental science, human geography) |
| `soil-lab` | Soil texture triangle: set percent sand, silt and clay, read the soil type (loam, clay, sandy loam), how much water it holds and how fast it drains (environmental science) |
| `winds-lab` | Pick a latitude on a spinning or still Earth: rising and sinking air, trade winds, westerlies, polar easterlies, the Coriolis effect and typical land (rainforest, desert) (environmental science) |
| `sun-angle-lab` | Month, latitude and axis tilt set the noon Sun height, hours of daylight and strength of sunlight, with a no-tilt comparison (environmental science) |
| `rain-shadow-lab` | Rain shadow: moist air crosses a mountain of 0.5 to 5 km, cools, rains on the windward side, then warms and dries the far side (environmental science) |
| `enso-lab` | Trade wind strength moves warm Pacific water: normal, El Niño or La Niña, with rain, upwelling and fishing on each side (environmental science) |
| `diffusion-lab` | A map of large, medium and small places: step through contagious, hierarchical, stimulus or relocation diffusion from a hearth and see who adopts the trait next (human geography) |
| `gerrymander-lab` | Gerrymandering on a 25-voter state: compare columns, cracked and packed maps, or draw five equal districts by tapping voters, and see who wins the seats (human geography, u.s. government) |
| `sea-zone-lab` | UN Convention on the Law of the Sea: move a ship from the coast through the territorial sea, contiguous zone, exclusive economic zone and high seas, or between two countries (human geography) |
| `trace-lab` | A t slider traces a parametric path beside its x(t) and y(t) graphs: position, direction, average rates and slope, no derivatives (presets: parabola, segment, circle, clockwise, ellipse, hyperbola) (precalculus) |
| `conic-lab` | H, k, a and b sliders on an ellipse, hyperbola or parabola in standard form, with its center, vertices and asymptotes (presets: ellipse, hyperbola-x, hyperbola-y, parabola-y, parabola-x) (precalculus) |
| `vector-lab` | Set two vectors by components: head-to-tail sum, magnitudes, dot product and angle (presets: sum, angle) (precalculus, physics 1, mechanics) |
| `transform-lab` | A 2 × 2 matrix acting on the unit square: images of i and j, determinant, area and inverse (presets: rotate90, rotate45, stretch, reflect, shear, flatten) (precalculus) |
| `markov-lab` | Weekly switching between buying and bringing lunch: 2 × 2 transition matrix, shares over 12 weeks and the steady state (precalculus) |
| `externality-lab` | MPB, MPC and the social curve for four kinds of externality: market and efficient quantity, deadweight loss, and a per-unit tax or subsidy that fixes it (presets: neg-prod, pos-cons, neg-cons, pos-prod) (microeconomics) |
| `commons-lab` | 1 to 12 boats fish the same waters for 20 years: open access collapses the stock, a shared catch limit keeps it (microeconomics, environmental science) |
| `regulate-lab` | D: P = 100 − Q, MC $20, fixed cost $1,200: price ceiling (P = MC or P = ATC), per-unit tax or subsidy, lump-sum subsidy → output, price, profit, surplus, deadweight loss (presets: none, ceiling, tax, subsidy, lump) (microeconomics) |
| `lorenz-lab` | How unequal incomes are, before and after a proportional, progressive or regressive tax: Lorenz curve, Gini coefficient, income shares (microeconomics) |
| `ci-lab` | Set the true proportion p, n (15–400) and 90/95/99% confidence; draw 50 random samples and see which z-intervals capture p, the running capture rate, z*, average width, and what happens when np or n(1 − p) is under 10 (statistics) |
| `power-lab` | H0: p = 0.50 against Ha: p > 0.50, p < 0.50 or p ≠ 0.50, with sliders for n and the true p and a choice of α; draws both sampling distributions of p-hat with the rejection cutoff and shows α, β and power (statistics) |
| `memory-lab` | Step through Java and watch variables and objects: pass = primitive and reference parameters are copies; shared = a static counter against an instance variable; self = this.age = age against age = age (presets: pass, shared, self) (computer science a) |
| `freight-lab` | Wagon road or canal boat, distance and crop value: shipping cost, what is left for the farmer, travel time and the farthest trip that pays (market revolution, Erie Canal) (u.s. history) |
| `suffrage-lab` | 100 adults in a made-up Northern town under four voting rules (property owners, all white men, all men, all adults): who gains and who loses the vote (u.s. history) |
| `classic-studies-lab` | Guess, then reveal, the results of Asch (conformity), Milgram (obedience) and Darley and Latané (helping) in each condition (psychology) |
| `arousal-lab` | Yerkes-Dodson curve for easy, medium and hard tasks, with an audience on or off to show social facilitation (psychology) |
| `stress-response-lab` | The general adaptation syndrome: slide or play through alarm, resistance and exhaustion with illness risk at each stage (psychology) |
| `diathesis-lab` | The diathesis-stress model: two people with different genetic vulnerability under the same stress, and who crosses the line (psychology) |
| `t-lab` | Critical: degrees of freedom and confidence level → t*, compared with z* and the normal curve; test: one-sample t-test of H0: μ = 8 with sliders for the sample mean, s and n and a choice of tail → SE, t, df, shaded p-value and the decision (presets: critical, test) (statistics) |
| `pairs-lab` | The same before-and-after scores for ten students analyzed as matched pairs and as two separate groups; differences between students swell only the two-sample standard error (statistics) |
| `silver-lab` | How much gold a merchant ends with after shipping silver to China, given silver prices in Europe and China and the cost of the voyage (global silver flow, about 1600) (world history) |
| `shares-lab` | 100 coins split across 1 to 20 risky voyages: same average, far less chance of ruin (joint-stock companies) (world history) |
| `gas-lab` | He, N₂, CO₂ or NH₃ with n, T and V sliders: a piston of moving molecules (faster when hot or light), ideal pressure (PV = nRT), real pressure and PV/nRT, and why real gases deviate (attractions near condensation, molecular volume at high pressure) (chemistry) |
| `reaction-lab` | Limiting reactants with particle drawings: H2 + O2, N2 + H2 or CH4 + O2, before and after boxes, leftovers, and atoms conserved (chemistry) |
| `titration-lab` | Titrate HCl or oxalic acid with NaOH: millimoles of acid left and extra base against volume added, the equivalence point and the indicator color (no pH curve) (chemistry) |
| `initial-rates-lab` | Method of initial rates: four mystery reactions, change [A] or [B], compare the rate, and pick the order in each reactant (chemistry) |
| `rate-graph-lab` | Integrated rate laws: zero, first or second order with [A], ln [A] or 1/[A] against time, k and starting concentration sliders, and half-lives (chemistry) |
| `boltzmann-lab` | Maxwell-Boltzmann distribution: temperature and activation energy sliders set the shaded fraction of molecules that can react (chemistry) |
| `energy-profile-lab` | Energy against reaction progress for one step, two steps (rate-limiting step and intermediate) or with and without a catalyst (presets: one, two, catalyst) (chemistry) |
| `equilibrium-lab` | A ⇌ B with 40 particles that keep swapping at equilibrium: K of 0.25, 1, 3 or 9, any starting mixture, particle and rate graphs (Chemistry 7.1, 7.8) |
| `le-chatelier-lab` | Predict the shift, then watch the concentrations, Q and K. `preset`: `ammonia`, `dioxide` (brown gas), `thiocyanate` (red solution). Based on a McCreary MicroSim, so credit it |
| `ksp-lab` | `preset: 'common'`: solubility against a common ion, log graph. `preset: 'mix'`: dilute two solutions and compare Q with Ksp (based on a McCreary MicroSim, so credit it) |
| `beer-lambert-lab` | Blue or red dye: concentration, path length and wavelength set A = εbc and % transmitted; absorption spectrum with λmax, photon energy, and lab errors (fingerprints, wet cuvette, bubble) that push the reported concentration high or low (chemistry) |
| `network-lab` | Failures: break links and devices in a mesh, ring or star and see the path from A to G change (redundancy, fault tolerance); packets: a message split into 4 packets that take different routes, arrive out of order, and one lost under TCP or UDP (presets: failures, packets) (computer science principles, networking) |
| `parallel-lab` | Tasks: share tasks between two processors and find the shortest total time; scale: speedup against number of processors, with the limit set by the sequential part (presets: tasks, scale) (computer science principles) |
| `net-area-lab` | Signed area: limits a and b slide under line segments and a half circle; swap the limits, net against total area. Calc Unit 6 |
| `average-lab` | Level a rectangle with the area under a curve: average value and its c. Props `preset`: 'arch' / 'root' / 'line' / 'wave' (Calc 8.1; McCreary, needs credit) |
| `area-between-lab` | One slice sweeps a region. Props `preset`: 'x' (top − bottom) / 'y' (dy, or dx with two integrals) / 'cross' (the order switches) (Calc 8.4–8.6) |
| `cross-section-lab` | Solid built from slices on a flat base (under √x, between curves, circle). Props `preset`: 'square' / 'rectangle' / 'equilateral' / 'leg' / 'hyp' / 'semicircle' (Calc 8.7–8.8) |
| `revolve-lab` | Spin a region around a horizontal or vertical line; disc or washer with R and r. Props `preset`: 'disc' / 'other' / 'washer' / 'shifted' / 'vertical' (Calc 8.9–8.12) |
| `arc-length-lab` | 1–20 straight pieces against the exact length. Calc BC 8.13 |
| `usub-lab` | u-substitution as two graphs (in x and in u) with equal shaded integrals and the new limits. Calc Unit 6 |
| `improper-lab` | Integral of 1/xᵖ with a sliding limit. Props `preset`: 'tail' / 'spike'. Calc BC Unit 6 |
| `meiosis-lab` | Meiosis from prophase I to four gametes, 2n = 4; crossing over, independent assortment, nondisjunction. Props `preset`: 'none' / 'one' / 'two'. AP Bio Unit 5 |
| `punnett-lab` | Punnett squares with ratios. Props `preset`: 'complete' / 'incomplete' / 'codominant' / 'x' / 'two'. AP Bio Unit 5 |
| `pedigree-lab` | Three families tested against four inheritance patterns. Props `preset`: 'a' / 'b' / 'c'. AP Bio Unit 5 |
| `linkage-lab` | Test cross of two linked genes: map distance, offspring count, recombinants, chi-square. AP Bio Unit 5 |
| `fork-lab` | Replication fork with one enzyme or the primers taken away (adapted, credit McCreary). Biology 6.2 |
| `mutation-lab` | Tiny gene to mutate: template DNA, mRNA, protein, kind of mutation (adapted, credit McCreary). Biology 6.4, 6.7 |
| `operon-lab` | Presets `lac`, `trp`; signals and broken parts (adapted, credit McCreary). Biology 6.5 |
| `gel-lab` | PCR cycles, then a gel with a ladder and four samples. Biology 6.8 |
| `electoral-lab` | Seven made-up states: popular vote against electoral votes, winner-take-all or split. AP Gov Unit 5 |
| `third-party-lab` | Ten districts: seats under winner-take-all and proportional rules, spoiler effect. AP Gov Unit 5 |
| `territory-lab` | Tile map of where slavery was allowed, 1848–1865, with the law behind each place. APUSH Unit 5 |
| `sharecrop-lab` | Five years of a sharecropper's debt or savings: cotton price, interest, landowner's share. APUSH Unit 5 |
| `trust-lab` | Buy rivals (horizontal) or each step (vertical) in an industry. Preset: `steel` (default) or `oil`. APUSH Unit 6 |
| `wheat-debt-lab` | Real wheat prices, 1866–1898, and a farmer who borrowed in 1881. No props. APUSH Unit 6 |
| `mill-site-lab` | Cost of a cotton mill at a river, coalfield or port, by power, transport and engine. AP World Unit 5 |
| `world-share-lab` | Shares of world manufacturing 1750–1900, and share against amount. AP World Unit 5 |
| `coaling-lab` | A steamer from London to Bombay by Suez or the Cape. Close coaling ports and set the coal load; more coal means less cargo. Real distances. World Unit 6, European History Unit 7 |
| `alliance-lab` | Great-power treaties, 1871–1914: pick attacker, target and year; shows who had to fight, stay neutral or was free. European History 7.3 (World Unit 7 has `promises-lab` for July 1914) |
| `unification-lab` | Italy and Germany, 1858–1871: states as tiles, joined by war or by vote/treaty, with census populations. European History 7.3 |
| `fever-lab` | How many of 100 European soldiers survive disease at seven colonial posts (Curtin’s rates). European History 7.6, fits World Unit 6 |
| `promises-lab` | July 1914 as a chain: turn off an alliance or promise and see which states are still at war. No props. World 7.2, fits European History Unit 8 |
| `slump-lab` | Income per person 1929–1940 in six countries (US, Germany, USSR, Japan, Brazil, Mexico) with each government's response. Real data. World 7.4, fits European History Unit 8 |
| `total-war-lab` | World War II, 1940–1944: share of the economy spent on war, or aircraft built, for six powers. Real data. World 7.7, fits European History Unit 8 |
| `warhead-lab` | U.S. and Soviet warheads, 1945–1991, with five proxy wars and who backed whom. Real data. World 8.3, APUSH 8.2, fits European History Unit 9 |
| `grain-lab` | The Great Leap Forward: the state takes 24% of the harvest officials report, true or not. A model that matches 1957 and 1959. World 8.4 |
| `independence-lab` | Tile map of African independence, 1945–1995: by year, by empire, by agreement or war. World 8.5, Human Geography Unit 4, fits European History Unit 9 |
| `lifespan-lab` | Children per woman against life expectancy in six countries, 1950–2023, with a path and notes (AIDS, famine, family planning). Real data. No props. World 9.1–9.2, Human Geography 2.8 |
| `carbon-share-lab` | CO2 from China, U.S., EU, India and Nigeria, 1900–2024: yearly, per person or running total. Real data. No props. World 9.3, fits APES Unit 9 |
| `factory-lab` | Cost of jeans made in the U.S., Mexico or Vietnam as shipping and tariffs fall; made-up numbers. No props. World 9.4, fits Human Geography Unit 7 |
| `cotton-boom-lab` | A 5-acre Egyptian farm splits its land between cotton and grain, 1860–1876, with real Liverpool prices. World Unit 6 |
| `sort-lab` | Presets `selection`, `insertion`, `merge`; one pass per step. CS A Unit 4 |
| `list-lab` | Removing from an ArrayList and the skipped element. CS A Unit 4 |
| `grid-lab` | Presets `row`, `col`, `one-row`, `one-col`; 2D array traversal. CS A Unit 4 |
| `recursion-lab` | Presets `fact`, `before`, `after`; the call stack. CS A Unit 4 |
| `bias-lab` | Training data that leaves out a group. CSP Big Idea 5 |
| `clue-lab` | Combining clues to identify one person. CSP Big Idea 5 |
| `key-lab` | Presets `symmetric`, `public`; who can read a message. CSP Big Idea 5 |
| `calorimeter-lab` | Presets `metal`, `dissolve`. Chemistry Unit 6 |
| `heating-lab` | Heating curve for one mole of three substances. Chemistry Unit 6 |
| `hess-lab` | Reverse and multiply steps to build a goal reaction. Chemistry Unit 6 |
| `ring-lab` | Von Thünen's rings and bid-rent, with a river or a second town. Human Geography Unit 5 |
| `city-size-lab` | Rank-size rule, primate city or neither: the five biggest cities of five countries, real figures 2020–2024 (HuG 6.4) |
| `central-place-lab` | Christaller: threshold and range of a bakery, supermarket or hospital on a map of villages, towns and cities; population density slider (HuG 6.4) |
| `city-model-lab` | Seven city models to tap through, with find-it questions. `preset`: `us` (Burgess, Hoyt, Harris–Ullman, galactic) or `world` (Latin America, Southeast Asia, Sub-Saharan Africa) (HuG 6.5) |
| `city-growth-lab` | Up to 100,000 homes as houses, townhouses or apartments, with or without a growth boundary: farmland lost, trip length, homes that don't fit (HuG 6.6, 6.8) |
| `survey-lab` | Three rural survey methods and settlement patterns. Human Geography Unit 5 |
| `irrigation-lab` | Four irrigation methods and an aquifer. APES Unit 5 |
| `pest-lab` | Presets `none`, `spray`, `ipm`. Pesticide resistance over 12 years. APES Unit 5 |
| `runoff-lab` | Rain on a city block with permeable pavement and trees. APES Unit 5 |
| `half-life-lab` | 256 atoms and a decay curve, 0 to 6 half-lives. Preset: `i131`, `cs137` (default), `pu239`, `u235`. APES Unit 6 |
| `power-plant-lab` | Heat, steam, turbine, generator: which steps each energy source uses, waste heat and cogeneration. Preset: `coal`, `gas`, `nuclear`, `biomass`, `geo`, `hydro`, `wind`, `solar`. APES Unit 6 |
| `smog-lab` | Nitrogen oxide, nitrogen dioxide and ozone over 24 hours; season, traffic and VOC sliders. No props. APES Unit 7 |
| `inversion-lab` | Set the temperature 500 m up; smoke rises or is trapped below warm air. From McCreary's Thermal Inversion Simulator, so credit it. No props. APES Unit 7 |
| `clean-up-lab` | Precipitator, scrubber, catalytic converter, vapor nozzle, conservation: what still reaches the air. No props. APES Unit 7 |
| `acid-lake-lab` | A granite or limestone lake under 40 years of acid rain; wind direction and scrubbers. No props. APES Unit 7 |
| `oxygen-sag-lab` | Dissolved oxygen along a river below a waste pipe; waste and temperature sliders, a movable sampling point and three animals. No props. APES Unit 8 |
| `lake-bloom-lab` | Eutrophication day by day: algae, dead matter, oxygen, fish; a strip of plants cuts the runoff. From McCreary's Eutrophication Cascade, so credit it. No props. APES Unit 8 |
| `magnify-lab` | Biomagnification in equal pieces of tissue, plankton to osprey; switch off persistence or fat solubility. From McCreary's Biomagnification Through a Food Web, so credit it. No props. APES Unit 8 |
| `dose-lab` | Dose response curve for three invented chemicals; the student finds LD50. From McCreary's Dose-Response Curve Explorer, so credit it. No props. APES Unit 8 |
| `ozone-lab` | CFC, chlorine and ozone step by step, and NASA’s ozone hole size 1979–2025. No props. APES Unit 9 |
| `greenhouse-lab` | Greenhouse effect as an energy balance, CO2 280–1,000 ppm or no gases. From McCreary's Greenhouse Effect Energy Balance, so credit it. No props. APES Unit 9 |
| `arctic-lab` | Ice and tundra feedback loops over 100 years. From McCreary's Climate Feedback Loops, so credit it. No props. APES Unit 9 |
| `coral-lab` | Coral bleaching (heat × weeks, NOAA's limits) against acidification (CO2, pH, carbonate). No props. APES Unit 9 |
| `fragment-lab` | Habitat fragmentation, edges and corridors for three species. From McCreary's Habitat Fragmentation Simulator, so credit it. No props. APES Unit 9 |
| `league-vote-lab` | The Senate's three votes on the Treaty of Versailles by party (Voteview roll calls), with a two-thirds line. No props. APUSH Unit 7 |
| `quota-lab` | Real quotas for seven countries under the laws of 1921, 1924 and 1929. No props. APUSH Unit 7 |
| `margin-lab` | Buying on margin: own share, price change, and the real Dow falls of 1929 and 1932. No props. APUSH Unit 7 |
| `jobs-lab` | Unemployment 1929–1945 counted in two ways, with one event a year. No props. APUSH Unit 7 |
| `rights-vote-lab` | The 1964 Civil Rights Act votes grouped by party, region or both. No props. APUSH Unit 8 |
| `voter-roll-lab` | Black and white voter registration in ten states before and after 1965. No props. APUSH Unit 8 |
| `vietnam-lab` | Troops in Vietnam and "was it a mistake" polls, 1960–1973, with one event a year. No props. APUSH Unit 8 |
| `stagflation-lab` | Inflation and unemployment 1960–1983, shaded when both are high. No props. APUSH Units 8 and 9 |
| `reagan-budget-lab` | Federal spending vs taxes as a share of GDP 1976–2001 (deficit or surplus), defense, Social Security and Medicare, debt, top tax rate. No props. APUSH Unit 9 |
| `service-economy-lab` | Output per hour vs real pay 1983–2025, manufacturing share of jobs, union membership. No props. APUSH Unit 9 |
| `house-seats-lab` | Tile map of House seats by state, censuses 1970–2020; South and West pass half in 1980. No props. APUSH Unit 9 |
| `power-day-lab` | A city's electricity over 24 hours: solar, wind, nuclear, battery, and coal or gas for the gaps. From McCreary's Energy Mix Explorer, so the pack needs his credit. APES Unit 6 |
| `pay-lab` | Hourly, salary, commission or a mix. AP Business Unit 4 |
| `kpi-lab` | Three KPIs against last year or the industry. AP Business Unit 4 |
| `decision-lab` | Weighted decision grid for PACED. AP Business Unit 4 |
| `forces-lab` | Rate Porter's Five Forces for three markets, then check. AP Business Unit 4 |
| `paycheck-lab` | Gross to net pay, tax brackets (2026 figures: update yearly). AP Business Unit 5 |
| `insurance-lab` | Deductible against premium over five years. AP Business Unit 5 |
| `mortgage-lab` | Payment, total interest, 15 or 30 years. AP Business Unit 5 |
| `early-lab` | Two savers who start at different ages, with fees. AP Business Unit 5 |
| `mix-lab` | Stock share, time horizon and a crash. AP Business Unit 5 |
| `pose-lab` | Standing figure from kouros to contrapposto: weight shift, hip and shoulder lines. Art History 2 |
| `span-lab` | Post and lintel, barrel vault or dome over a room 4–50 m wide: columns needed, open space, Pantheon at 43 m. Art History 2 |
| `pamphlet-lab` | A pamphlet spreading across 60 made-up towns: share with a press, share banned by rulers, play through 26 weeks. European History 2 |
| `scale-forms-lab` | Audio. Natural, harmonic, melodic minor (and major) on 11 tonics with the relative major; preset 'other': pentatonic, whole-tone, chromatic. Music Theory 2 |
| `interval-lab` | Audio. Two notes on a treble staff: size, half steps, quality, inversion (flip button), compound to a tenth. Music Theory 2 |
| `texture-lab` | Audio. "Frère Jacques" as a piano roll in five textures. Music Theory 2 |
| `rhythm-lab` | Audio. Syncopation, hemiola, two against three, triplets, 5/8 as dots over a beat, with speed. Music Theory 2. New audio sims: use `useTones()` from `tones.js` |
| `scansion-lab` | In Spanish. Join words in a sinalefa and pick aguda/llana/esdrújula to count metrical syllables; twenty-one verses (preset picks one: `rey`, `viento`, `coged`, `rosa`, `nada`, `muros`, `necios`, `fiais`, `dios`, `huracan`, `soplo`, `golondrinas`, `nidos`, `llamaran`, `caminos`, `vino`, `moctezuma`, `camborio`, `vaso`, `acero`, `musica`). Spanish Literature 1–6 |
| `verdad-lab` | Spanish Literature 5 and 6: who knows the truth, scene by scene; `preset` 'manuel' (San Manuel Bueno, mártir), 'hijo' (El hijo) or 'bernarda' (La casa de Bernarda Alba) |
| `coulomb-lab` | Two charges and distance: force with its 1/r² graph, or potential energy (preset 'energy'); mark a setting to compare. Physics 2 Unit 10, E&M Unit 8. Adapts McCreary: add the credit |
| `charging-lab` | Steps through contact, induction or a neutral insulator (presets), either rod sign; charge is conserved. Physics 2 Unit 10, E&M Unit 8. Adapts McCreary: add the credit |
| `capacitor-lab` | Area, separation, dielectric and voltage with the battery 'on' or 'off' (presets); C, Q, V, E, U and how each changed |
| `plate-lab` | Electron, proton or alpha sped up by one voltage and deflected by another; parabola, speed, hits or misses |
| `potential-lab` | V(x) with its tangent above E(x); E = −dV/dx for straight segments, a point charge, a ring, two + charges, or + and − | `preset?`: `segments` (default), `point`, `ring`, `equal`, `opposite` |
| `charge-sum-lab` | Split a charged ring, half circle or rod into pieces and sum V or E at a point against the exact integral | `preset?`: `field` |
| `essay-lab` | Build a Course Project essay row by row and see what each sentence earns on the AP Latin rubric (Part A 4 points, Part B 7). `preset`: `perpetua` (prose), `sulpicia` (poem). Latin Unit 6 |
| `sentence-lab` | Latin sentences from Pliny, Ovid, Vergil, Perpetua and Sulpicia taken apart: main clause first, then each clause or phrase joins a literal translation. `preset`: `cloud`, `helm`, `calm`, `carts`, `groan` (Unit 2), `chains`, `busy`, `water`, `advice`, `longing` (Unit 3), `wings`, `proem`, `rumor`, `lucky`, `spear`, `crime` (Unit 4), `child`, `thanks`, `moon`, `exile`, `names`, `belt` (Unit 5), `plea`, `birthday`, `polites`, `curse`, `omens`, `work` (Unit 6); a lesson shows only its unit's sentences |
| `hexameter-lab` | Scan a line of the Aeneid: tap the elisions, then dactyl or spondee foot by foot, with the reason a syllable is long or short. `preset`: `arma`, `moles`, `night`, `death`, `wave`, `dido`, `gifts`, `hollow`, `thrown`, `anger`, `snakes`, `foam`, `pale`, `machine` (Books 1–2), `speed`, `monster`, `beg`, `shore`, `rule`, `run`, `dart`, `sword`, `end` (Books 4–12), `saucius`, `weak`, `trunk` (Book 2, Unit 6). Latin Units 4–6 |
| `tone-lab` | World languages: the same short post for a friend or the public, critical, neutral or favorable, with the clue words marked. `preset`: `es`, `fr`, `de`, `it`, `zh`, `ja` |
| `connector-lab` | World languages: two sentences joined by a result, contrast, addition or reason word, with a verdict on whether the connector fits. `preset`: `es`, `fr`, `de`, `it`, `zh`, `ja` |
| `listen-lab` | World languages: a two-year bar chart and a short report on the same topic, read aloud by the device’s own voice (slower speed, hidden transcript, message when no voice exists). Same presets, plus `es-talk` … `ja-talk` (an interview with two speakers, no chart) and `es-steps`, `fr-steps`, `de-steps`, `it-steps` (spoken instructions), `es-life` … `it-life` (an interview that implies more than it says) and `es-recipe` … `ja-recipe`. The texts are in `src/components/study/listenScripts.js` |
| `context-lab` | World languages: two short texts with an unknown word (power cut, hearing aid). Each clue the student taps rules out meanings until one is left. `preset`: `es`, `fr`, `de`, `it`, `zh`, `ja` |
| `chart-match-lab` | World languages: a spoken report with number words (three out of four, twice as many); set each bar and check it, two rounds. `preset`: `es`, `fr`, `de`, `it`, `zh`, `ja` |
| `qa-lab` | World languages: Project Q&A practice. A voice asks four questions, each with a 40-second countdown and a three-part plan, then a self-check against rows A and B. Nothing is recorded. Same presets |
| `break-in-lab` | Six physical attacks on an office against controls you turn on; stopped, spotted or missed, layers, cost. Cybersecurity 2.1–2.4 |
| `firewall-lab` | Presets `ssh`, `web`, `records`, `host`; reorder or flip ACL rules, follow traffic to the first match. Cybersecurity 3.4, 4.3 |
| `hash-lab` | Real SHA-256: how a small change alters the hash (`compare`), and a stolen password file with and without salt (`stolen`). Cybersecurity Unit 4 |
| `login-log-lab` | Presets `login` (default: five authentication logs, Unit 4) and `web` (five web application logs, 5.6); the student names the attack. Cybersecurity |
| `segment-lab` | A clinic network split by DMZ, guest VLAN and records subnet; how far one compromised device reaches. Cybersecurity 3.3 |
| `threshold-lab` | AI alert threshold: false alarms against missed attacks (adapted, credit McCreary). Cybersecurity 3.5 |
| `great-migration-lab` | Census counts of Black Americans by region and by state, 1900–1970, with the causes in each decade. African American Studies 3.16; also fits APUSH |
| `voting-rights-lab` | Registration rates of Black and white residents in ten Southern states before the Voting Rights Act and in 1967, from the Commission on Civil Rights (African American Studies 4.6) |
| `home-wealth-lab` | Two families, one refused a loan by redlining: home wealth from 1950 to 2000 with real Census prices, and a choice of when Family B can buy (African American Studies 4.5) |
| `freedom-lab` | Freedom House scores for the six course countries, 2017–2026; compare two, move the year. Real data: extend each year. Comparative Government 3.7 |
| `votes-seats-lab` | Real votes and seats (UK 2024, Russia 2026) against proportional seats with a threshold. Presets `uk`, `russia`. Comparative Government Unit 4 |
| `president-rules-lab` | One invented race under plurality, runoff and Nigeria's spread rule. Comparative Government Unit 4 |
| `risk-lab` | Presets `server`, `laptop`, `flood`; yearly chance × loss, cost of a control, residual risk. Cybersecurity 2.1 |
| `seats-lab` | Presets `bill`, `remove`; party seats and rebels against each country’s vote threshold (UK, Mexico, Nigeria, Russia). Comparative Government 2.2, 2.5 |
| `census-lab` | Presets `cotton` (counts by state, upper and lower South), `growth` (enslaved and free totals, 1808 ban); real census counts 1790–1860. African American Studies 2.5, 2.16 |
| `adas-lab` | AD, SRAS and LRAS: a demand or cost shock, or growth, then "Wages adjust" or "Fiscal policy". Props `event` ('demand-up', 'demand-down', 'costs-up', 'costs-down', 'grow'), `next` ('short', 'wages', 'fiscal', 'monetary'), `policy` ('fiscal', or 'monetary' to offer monetary policy instead) (McCreary Economics; Macro 3.5–3.8) |
| `phillips-lab` | Prop `event`; Phillips curves beside AD–AS (adapted, credit McCreary). Macro 5.2 |
| `policy-mix-lab` | Fiscal and monetary policy combined (adapted, credit McCreary). Macro 5.1 |
| `national-debt-lab` | Deficits, debt and interest over 30 years. Macro 5.4 |
| `bank-lab` | $1,000 lent from bank to bank: reserves, loans, the money multiplier, extra reserves. Prop `source`: 'cash' / 'fed' (McCreary Economics; Macro 4.4) |
| `interest-lab` | Money market or loanable funds: pick a change, see the shortage or surplus, then the new rate. Props `market` ('money', 'funds'), `event` (for 6.6, 'inflow' or 'outflow') (Macro 4.5, 4.7, 6.6) |
| `forex-lab` | Market for dollars beside the market for euros: a change, the shortage or surplus, then the new rate. Props `preset` ('trade', 'policy'), `event` ('exports', 'imports', 'tariff', 'assets'; 'inflation', 'rateUp', 'bonds', 'deficit') (Macro 6.3–6.6) |
| `currency-lab` | One exchange-rate slider: the inverse rate, prices abroad, exports, imports, net exports, AD (McCreary Economics; Macro 6.2, 6.5) |
| `payments-lab` | Four sliders make the current account; the capital and financial account mirrors it (Macro 6.1) |
| `reserve-lab` | The reserve market: limited or ample reserves, interest on reserves, discount rate (Macro 4.6) |
| `multiplier-lab` | Rounds of spending adding up to the spending or tax multiplier; MPC, size and round sliders. Prop `kind`: 'spending' / 'taxes' (McCreary Economics; Macro 3.2) |
| `narrator-lab` | One event told by four narrators in two tones; narrative distance rows and highlighted tone words. No props (AP Lit Unit 4) |
| `word-swap-lab` | Swap words in a line of Dunbar, Whitman, Dickinson or Donne: what each word suggests, and the attitude they add up to. No props (AP Lit Unit 5) |
| `plot-order-lab` | Page order against time order in *Frankenstein* or *The Great Gatsby* (preset `frankenstein`, `gatsby`): a line graph of the jumps, who tells each part, and which reader questions are open, answered or known in advance. English Literature 6 |
| `pacing-lab` | Words spent against story time, scene by scene, in "Araby", "The Garden Party" or "Owl Creek Bridge" (preset `araby`, `garden`, `owl`; Owl Creek has a second clock outside his mind). English Literature 7 |
| `testimony-lab` | Three contradictory narrators in Bierce's "The Moonlit Road": tick the statements read and see how strong each conclusion is. No props. English Literature 7 |
| `conceit-lab` | Donne's compass conceit as a working compass: spread, turn, fixed foot holds or slips, matching lines. No props. English Literature 8 |
| `punctuation-lab` | Change one mark in a line of Donne, Shelley, Frost or Shakespeare: pause length and effect. No props. English Literature 8 |
| `secrets-lab` | Suspense in Hamlet: secrets the audience knows and a chosen character doesn't, scene by scene. No props. English Literature 9 |
| `modifier-lab` | Qualify a claim (prove/suggest, all/most/some, which schools) until twelve invented results fit it. No props. English Language 7 |
| `clause-lab` | Coordination and subordination: a balance tips toward the idea a sentence stresses. No props. English Language 7 |
| `placement-lab` | Move a modifier through a sentence; facts become possible or ruled out. No props. English Language 8 |
| `style-lab` | One argument in 12 styles (words, sentence length, pronouns) and how three audiences respond. No props. English Language 8 |
| `response-lab` | Concede, rebut or refute three objections; the evidence decides which fits. No props. English Language 9 |
| `prose-punctuation-lab` | `punctuation-lab` with lines by Douglass, Lincoln and Thoreau. No props. English Language 7 |
| `glancing-lab` | Off-center collision of two pucks: aim, mass, bounciness; paths and a momentum vector diagram. No props. Physics C Mechanics 4.3–4.4 (McCreary, needs credit) |
| `impulse-area-lab` | F(t) area as impulse above p(t) with its slope; four forces, starting velocity. No props. Physics C Mechanics 4.2 (McCreary, needs credit) |
| `perspective-lab` | Room in one-point perspective: eye level, position, distance, guide lines, haze. No props. Art History 3.3 |
| `skyscraper-lab` | Add floors: load-bearing walls get thicker and eat the ground floor, a steel frame doesn’t (Art History 4.3) |
| `sunrise-lab` | Art History 5: move through the year and see where the sun rises or sets, and when it lines up with a site. `preset`: `observatory` (Machu Picchu), `templo`, `serpent` |
| `adobe-lab` | Art History 6.1: how the thickness of a mud-brick wall shrinks and delays the heat of the day (Great Mosque of Djenné) |
| `cathedral-lab` | Nave cross-section: round or pointed vault, wall height, flying buttresses; push and wall thickness. No props. Art History 3.1, 3.4 |
| `venus-lab` | Venus’s phases in the Earth-centered and Sun-centered systems: same place, same size, different shape (Euro 4.2) |
| `estates-lab` | European History 5: votes by estate or by deputy in the Estates-General, with sliders for clergy and nobles who change sides |
| `russia-lab` | European History 5: Napoleon’s main army in 1812, stop by stop, from the numbers on Minard’s map |
| `pump-lab` | John Snow's 1854 cholera map with the real 578 deaths and 13 pumps, then deaths day by day (European History 6.9; also Human Geography) |
| `coalition-lab` | Balance beam of army sizes, 1635 and 1705: add allies against the strongest state. No props. European History 3.6 |
| `chord-lab` | Audio. Chord on a treble staff, stacked and inverted. preset 'quality' or 'sevenths' (root, quality, inversion), 'key' (diatonic chords, Roman numerals), 'bass' (figured bass, raised leading tone). Music Theory 3 |
| `chord-ear-lab` | Audio. Name a random chord’s quality by ear, with a score. preset 'triads' or 'sevenths'. Music Theory 3 |
| `part-writing-lab` | Two chords in SATB with every voice-leading error named; `preset` 'triads', 'sevenths' or 'inversions' (Music Theory 4.2, 4.4, 4.5), 'predominants' or 'sixfour' (5.2 to 5.6) |
| `cadence-lab` | Hear four chords and name the cadence (Music Theory 4.3); `preset` 'minor' adds the Phrygian half cadence (5.5) |
| `six-four-lab` | Music Theory 5: the four uses of a 6/4 chord on a grand staff with sound, and a quiz |
| `progression-lab` | Music Theory 5: build a progression chord by chord, hear it and see its functions, unusual moves and cadence; `preset` 'major' or 'minor' |
| `nonchord-lab` | Three notes over chords in C major, with sound: pick a nonchord tone type, move the middle note, or take the quiz. Presets `all` (default) and `basic` (passing and neighbor only) |
| `motive-lab` | A motive as bars, with sound: repetition, sequence by any interval, inversion, retrograde, augmentation, diminution, fragmentation, and a quiz. Presets `sequence`, `inversion` (which one opens) |
| `harmonic-sequence-lab` | Choose the root motion inside a chord pair and the distance of each copy; numerals, sound and the pattern's name |
| `wire-lab` | R = ρℓ/A: metal, length, diameter and temperature, with a "Change" column against a reference wire. Physics 2 Unit 11, E&M Unit 11 |
| `current-density-lab` | I = ∫J dA in a round wire: uniform, center-heavy or edge-heavy J(r), with rings, J and enclosed current graphs. No props. E&M Unit 11 |
| `magnet-force-lab` | A charge in a uniform magnetic field (circle radius, period, sign); preset 'both' adds an electric field (velocity selector). Physics 2 12.2, E&M 12 |
| `wire-field-lab` | Long straight wires seen end-on: field at a movable point; preset 'one' or 'two' (vector sum and force between wires). Physics 2 12.3, E&M 12 |
| `biot-savart-lab` | Presets `line` (sum of pieces against the integral) and `loop` (field on the axis). E&M 12.3 |
| `ampere-lab` | Prop `shape`: solid, pipe or coax; enclosed current and B against r. E&M 12.4 |
| `induction-lab` | Flux, emf, induced current and force; preset 'loop' (pulled through a field) or 'rod' (on rails). Physics 2 12.4, E&M 13 |
| `circuit-lab` | Three bulbs on a battery. `preset`: `series`, `parallel`, `mixed` (4, 6 and 12 Ω on 12 V), `battery` (1 Ω internal resistance). Unscrew or short any bulb. Physics 2 Unit 11, E&M Unit 11 |
| `voltage-loop-lab` | Kirchhoff's loop rule as a walk with a graph of potential against position. `preset`: `one`, `two` (opposing batteries). Physics 2 Unit 11, E&M Unit 11 |
| `rc-lab` | Charge or discharge a capacitor (10 V; R in kΩ, C in mF). `preset`: `charge`, `discharge`. Adapted from McCreary's Circuits 1, so the pack needs the credit. Physics 2 Unit 11, E&M Unit 11 |
| `snell-lab` | Reflection, refraction and total internal reflection between two materials (McCreary, needs credit). Presets `into`, `out`. Physics 2 Unit 13 |
| `rough-mirror-lab` | Parallel rays on a surface from smooth to rough: specular vs diffuse. Physics 2 Unit 13 |
| `image-lab` | Principal rays for mirrors and thin lenses. Presets `concave`, `convex`, `plane`, `converging`, `diverging`. Physics 2 Unit 13 |
| `rc-branch-lab` | A capacitor beside R₂ and after R₁ (12 V): three branch currents or voltage against time; τ differs for closing and opening. No props. E&M Unit 11 |
| `shell-lab` | Point charge in a conducting shell (radii 3 and 5 cm): surface charges, E or V against r, grounding. `preset`: `charge` (+2 nC in a +1 nC shell), `empty`. E&M Unit 10 |
| `spheres-lab` | Two metal spheres joined by a wire: charge shared by radius, equal potential, surface field. Starts at 6 and 3 cm with +9 nC and 0. E&M Unit 10 |
| `corr-lab` | Presets `slide` (choose r) and `same` (Anscombe's quartet). Statistics Unit 5 |
| `squares-lab` | Fit a line by hand and watch the squared residuals. Statistics Unit 5 (McCreary, needs credit) |
| `work-lab` | Work as the area under F(x), with speed and power. Physics C Mechanics Unit 3 (McCreary, needs credit) |
| `well-lab` | Energy diagram, presets `spring`, `double`: turning points, K, force. Physics C Mechanics Unit 3 (McCreary, needs credit) |
| `torque-lab` | Presets `angle` (one force, lever arm; McCreary, needs credit) and `balance` (beam with two masses). Physics 1 Unit 5 |
| `spin-lab` | A string spins a rod with sliding masses: τ, I, α, ω, v. Physics 1 Unit 5 |
| `rod-lab` | I of a rod as a sum of slices, for even or growing density, with a movable axis (parallel axis theorem). Physics C Mechanics Unit 5 |
| `pulley-lab` | One block, or two, on a string over a disk with mass: tensions, a, α. Preset: `one`, `two` (default). Physics C Mechanics Unit 5, fits Physics 1 5.6 |
| `rolling-lab` | Hoop, disk, ball and sliding block race down a ramp with energy bars (adapted, credit McCreary). Physics 1 / Mechanics 6.5 |
| `skater-lab` | Presets `arms` (adapted, credit McCreary), `drop`; angular momentum. Physics 1 / Mechanics 6.4 |
| `slip-lab` | Presets `slide` (default), `spin`: a round object slips until v = ωR; both speeds on one graph, energy lost. Physics 1 / Mechanics 6.5 |
| `flyby-lab` | A puck glides past point O: r and θ change, r sin θ and L don't. Preset `vector` adds the direction of L (not for Physics 1). Physics 1 / Mechanics 6.3 |
| `spring-lab` | Presets `motion` (default; x, v, a graphs), `energy`: a block on a spring (adapted, credit McCreary). Physics 1 / Mechanics 7.3–7.4 |
| `pendulum-lab` | Presets `bodies` (default; rod, hoop, disk), `angle` (simple pendulum at 40°): real swing against the small-angle formula (adapted, credit McCreary). Mechanics 7.2, 7.5; for Physics 1 use `angle` |
| `resonance-lab` | A hand shakes a spring; amplitude against frequency (adapted, credit McCreary). Physics 1 / Mechanics 7.3 |
| `atom-lab` | Presets `levels` (default; photon of a jump, visible lines), `orbit` (electron waves around a Bohr orbit). Physics 2 15.2–15.3 |
| `blackbody-lab` | A star's temperature and radius: peak wavelength, power, curve against the Sun. Physics 2 15.4 |
| `photo-lab` | Metal, frequency, photons, stopping voltage; Kmax against f. Physics 2 15.5 |
| `compton-lab` | Angle and wavelength: Δλ, energies, momentum arrows. Physics 2 15.6 |
| `decay-lab` | 200 nuclei decay at random; λ, half-life, N or ln N against t. Physics 2 15.7 (`half-life-lab` is the APES one) |
| `nuclide-lab` | Four real nuclei, four decays; nucleon number, charge and lepton number balance. Physics 2 15.8 |
| `wave-lab` | Presets `string`, `sound`: a traveling wave in space, and one point of it against time. Physics 2 14.1–14.2 |
| `pulse-lab` | Presets `overlap`, `boundary`: superposition, or reflection at a fixed end, loose end, heavier or lighter string. Physics 2 14.3, 14.6 |
| `doppler-lab` | Wavefronts of a moving source, three listeners, plays the pitch. Physics 2 14.5 |
| `standing-wave-lab` | Presets `string`, `open`, `closed`: harmonics with nodes and antinodes, plays the note. Physics 2 14.6 |
| `slit-lab` | Presets `single`, `double`, `grating`: pattern, brightness and path difference. Physics 2 14.7–14.8 |
| `film-lab` | Presets `soap`, `oil`, `coating`: thin-film interference. Physics 2 14.9 |
| `flux-lab` | Presets `flux`, `spin`: flux through a tilted loop, or a turning coil with flux and emf graphs. Physics 2 12.4, C: E&M 13.1–13.2 |
| `lr-lab` | Presets `on`, `off`: LR circuit, current, inductor voltage, energy, time constant. C: E&M 13.5 |
| `lc-lab` | LC oscillation: charge, current and energy against time. C: E&M 13.6 |
| `development-lab` | Presets `growth`, `people`, `oil`: World Bank data for the six course countries from 1990, with the limits of each number. Real data in `developmentData.js`: extend each year. Comparative Government 5.4, 5.8, 5.9 |
| `oil-budget-lab` | Real Brent prices, 2010–2025, against a made-up oil budget: spend or save. Extend each year. Comparative Government 5.9 |
| `permission-lab` | Linux rwx for owner, group and others, with `ls -l` and both forms of chmod; four least-privilege tasks. Cybersecurity 5.2 |
| `level-lab` | Bell-LaPadula: read down, write up, and the leak without the star property. Cybersecurity 5.2 |
| `input-lab` | Presets `inject` (SQL, XSS), `server` (traversal, buffer), `protect` (all four): type an input, then reject or sanitize it. Cybersecurity 5.1, 5.5 |
| `orbit-lab` | Launch speed gives a circle, ellipse or escape, with energy bars. Physics 1 / Mechanics 6.6 |
| `sort-buckets` | Classification activity (props). Labels and `why` are plain text: write `$5`, not `\\$5`, and no markdown (the validator checks) |
| `timeline-order` | Ordering activity (props) |
| `speech-lab` | Free speech cases: who limits the speech (Congress, state, public school, private employer), what was said, message vs time/place/manner; imminent-action, disruption and Schenck-vs-today toggles; verdict with rule, case and incorporation note (AP Gov 3) |
