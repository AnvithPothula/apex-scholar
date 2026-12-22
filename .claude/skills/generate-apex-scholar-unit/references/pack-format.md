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
const steps = (spec) => fence('apex-steps', spec);   // only if used
const graph = (spec) => fence('apex-graph', spec);   // only if used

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
| `field-map` | Electric field of two point charges |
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
| `government-builder` | Give the national government the powers the Articles lacked; 6 crises of the 1780s solved vs Anti-Federalist objections; presets Articles / 1787 / Bill of Rights (APUSH 3, AP Gov 1) |
| `enzyme-lab` | Amylase or pepsin: temperature, pH, substrate sliders and competitive/noncompetitive inhibitor; rate vs substrate curve (McCreary Biology) |
| `chemiosmosis-lab` | Mitochondrial ETC: toggle O₂, uncoupler, blocked ATP synthase; electron flow, H⁺ gradient, ATP, heat |
| `mitosis-lab` | One cell (4 chromosomes) from G₂ to cytokinesis: play/scrub/jump, animal or plant, live chromosome/chromatid/DNA/nuclei/cell counts, blocked spindle, skipped cytokinesis. For AP Bio Unit 4 |
| `conditioning-lab` | Classical conditioning: tone + food, tone alone, rest, similar tone, light + tone; CR strength over trials (acquisition, extinction, spontaneous recovery, generalization, higher-order) |
| `schedule-lab` | Cumulative records for CRF, FR 10, VR 10, FI, VI with reinforcer ticks; optional extinction phase (resistance to extinction) |
| `implicit-lab` | Move a point on x²+y²=25, x²+xy+y²=7 or the folium; dy/dx = N/D, tangent line, horizontal/vertical tangents, quick-pick points (McCreary Calculus) |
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
| `labor-lab` | Firm hiring workers 1–8 (exam-style table + graph): output price, productivity and market wage sliders; MRP = P × MP, hire while MRP ≥ MFC; preset 'monopsony' uses an upward labor supply (MFC above it) and can show the competitive outcome. Props `preset`: 'competitive' / 'monopsony' (AP Micro 5) |
| `sort-buckets` | Classification activity (props) |
| `timeline-order` | Ordering activity (props) |
| `speech-lab` | Free speech cases: who limits the speech (Congress, state, public school, private employer), what was said, message vs time/place/manner; imminent-action, disruption and Schenck-vs-today toggles; verdict with rule, case and incorporation note (AP Gov 3) |
