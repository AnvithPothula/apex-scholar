# Item-quality dataset for AI-generated AP questions
This folder is for measuring how many of the AI-written questions in the Apex Scholar question bank are actually wrong, and whether that can be caught automatically.

### Why I'm doing this

`scripts/seed-question-bank.mjs` wrote 3,560 questions into Firestore. Every one of them passed `isUsableQuestion`, but that only checks the shape: four choices, four explanations, and an answer index from 0 to 3. When the bank was seeded, nothing checked whether the marked answer was actually correct.

Two things told me this matters:
- A question in production had the wrong key (AP Art History: B was stored as correct, but A was). That one came from the tutor, not the bank, but the same model and the same kind of prompt made both.
- When I measured Gemma-4-31b against the app's own prompts, it gave unusable output 1 out of 3 times on JSON and 3 out of 3 times on prose.

Since then, `scripts/audit-bank-keys.mjs` re-solves banked questions with two different models without showing them the stored key. One run over 1,082 questions in 11 subjects found 1 wrong key and 30 where the two models disagreed (`bank.keys.jsonl`). That's useful for finding suspects, but it's still AI checking AI, so the human labels below are the real ground truth.

### The dataset

`sample.jsonl` has 200 questions across 9 subjects, 22 or 23 each. `scripts/export-label-sample.mjs` draws them evenly by subject, with a fixed seed so the same draw can be repeated:

AP Calculus AB, AP Calculus BC, AP Chemistry, AP Computer Science A, AP Computer Science Principles, AP Precalculus, AP Statistics, AP U.S. History, AP World History: Modern

I didn't include all 36 subjects on purpose. The sample only covers subjects one person can actually judge (see "Subject coverage" below).

Each row has the question, the choices, the stored answer, the explanation for each choice, the model that made it, and which bundle it came from. The exported labels add `human_answer`, `confidence` (`sure` or `unsure`), `key_agrees`, `needs_adjudication`, `skipped` and `flags`. If I agree with the key but marked myself unsure, it still gets `needs_adjudication: true`, because agreeing by luck isn't evidence.

### Why disagreeing with the key isn't the label

If I answer a question wrong, I'm recording a disagreement with a key that was actually right. That's a false positive, and it doesn't cancel out. It makes the error rate look higher than it is.

Say the real wrong-key rate is 5%, and my accuracy on a subject is *a*. The disagreement rate I'd see is:

```
P(disagree) = 0.05·a  +  0.95·(1 − a)
```

| my accuracy | disagreement I'd see | real rate |
|---|---|---|
| 100% | 5% | 5% |
| 95% | 9.5% | 5% |
| 80% | 23% | 5% |
| 50% (guessing) | 50% | 5% |

At 95% accuracy I'd report almost double the real number. On a subject I'm guessing at, the number is just noise that looks like a finding.

So disagreement only tells me which questions to look at. The actual label comes after, from checking a real source.

### How to label

It takes roughly 2 to 4 hours for 200 questions, and it doesn't have to be done in one sitting.

1. **Open the tool.** Double-click `docs/research/labeler.html`, or run `open ap-prep-hub/docs/research/labeler.html`. It runs entirely in the browser and nothing gets uploaded.
2. **Use a normal window, not a private one.** It autosaves to browser storage after every key press, and private windows block that. If saving fails, it says `AUTOSAVE FAILED` instead of letting me work for an hour thinking it's saved, so I check that the line under the counter says `autosaved <time>` before starting.
3. **Load the sample.** Put `docs/research/sample.jsonl` in the first file box. It should show `1 / 200` and an AP Statistics question. The second box is only for resuming.
4. **Answer without seeing the key.** The stored answer is hidden until I answer, because seeing it first makes it easy to talk myself into whatever is marked. Press `A` to `D` to answer, or `S` to skip if I can't judge it. I should skip freely: a skipped question is left out of the rate, but a guessed one throws it off.
5. **Look at the key.** Now it shows the stored answer, whether it matches mine, and all four explanations. Press `1` to `9` for any flaws (table below), and press `U` if I wasn't sure, even when I agreed.
6. **Press `Enter` for the next one.** The `←` Back button reopens an earlier question, and the label can still be changed.
7. **Save whenever I stop.** Click **Save progress** to download `apex-label-progress.json`. Browser storage disappears if site data gets cleared or I switch browsers, but the file doesn't.
8. **Resume later.** Reopen `labeler.html`, put `apex-label-progress.json` in the second file box and `sample.jsonl` in the first (either order works). It reopens at the first unlabeled question. If browser storage survived, it resumes by itself when the sample loads. A progress file from a different sample gets a warning instead of being merged by mistake.
9. **When all 200 are done,** click **Export labels**, put `labeled.jsonl` in `docs/research/`, and see "After labeling".

The counter line (`handled · scorable · to adjudicate · unsure · skipped`) shows where I am at a glance.

<p align="center">
  <img src="../../../docs/screenshots/labeler-blind.jpeg" alt="The labeler before answering: the stored key is hidden" width="49%">
  <img src="../../../docs/screenshots/labeler-reveal.jpeg" alt="The labeler after answering: the key, explanations and flaw codes" width="49%">
</p>
<p align="center"><em>Left: answering without seeing the key. Right: after answering, with the key, the stored explanations and the flaw codes.</em></p>

| key | does |
|---|---|
| `A` `B` `C` `D` | my answer (before the key is shown) |
| `S` | can't judge this one, skip |
| `1` to `9` | flaw codes after the key is shown (press again to undo) |
| `U` | I wasn't sure |
| `Enter` | next question |

#### Checking the disagreements

Everything I disagreed on, and everything I marked unsure, needs a verdict from a real source instead of from memory:
1. The subject's CED (already in `public/ced/`)
2. A released College Board exam and its scoring guidelines
3. A textbook

I shouldn't settle them by asking an AI. The questions were written by one, so asking another to confirm them is circular, and they tend to make the same mistakes. I record the verdict and the source. Those verdicts are the real answers in the dataset, and my first-pass answers are only how I found which ones to check.

### Subject coverage

I should only label what I can actually check. 150 questions in 12 subjects I know is better than 300 across 36 where a third are coin flips, and the smaller one can be published because its limit is stated instead of hidden.

To pick different subjects:
```bash
node scripts/export-label-sample.mjs --n 180 \
  --subjects "AP Biology,AP Calculus BC,AP U.S. History,AP English Language and Composition"
```

A subject name it doesn't know fails with the full list, instead of quietly making a smaller sample.

The release has to say which subjects are covered, how many questions each, and the skip rate.

### Flaw codes

Press `1` to `9` after the key is shown. A question can have more than one, and pressing a key again turns it off. These come from the Item-Writing Flaws taxonomy used in published research, so the dataset lines up with earlier work.

| key | code | means |
|---|---|---|
| 1 | `ok` | the question is fine |
| 2 | `key_wrong` | the stored answer isn't correct |
| 3 | `multiple_correct` | more than one choice could be argued |
| 4 | `none_correct` | no choice is right |
| 5 | `implausible_distractors` | the wrong choices are obviously wrong |
| 6 | `unclear_stem` | the question is ambiguous or can't be answered as written |
| 7 | `giveaway` | length or grammar gives the answer away |
| 8 | `off_syllabus` | not AP-level content for this subject |
| 9 | `explanation_wrong` | the explanation contradicts the key or is false |

`7 giveaway` is the one the automatic sweep already measures at 28.1% of the bank (`iwf-deterministic-sweep.md`), so my labels on it show whether that detector is actually right.

### After labeling

1. **Report the rate**, using only questions that were checked against a source, with the skip rate next to it: what fraction of the bank has a wrong key, and what fraction has any flaw. That number is the finding, and it's worth publishing whether it's 2% or 30%, as long as it's honest about what it's out of.
2. **Build a detector** and measure its precision and recall against these labels.
3. **Compare it to an AI judge.** Published research says that baseline is weak (a dental-education study found GPT-4 was only good at spotting duplicate questions), so beating it means something.
4. **Use the detector to filter the bank,** then label a new sample to show the rate went down.

### Publishing

```bash
node scripts/build-dataset-release.mjs
```

This reads `labeled.jsonl` and writes `docs/research/release/`:

| file | for |
|---|---|
| `README.md` | Hugging Face dataset card |
| `ap-item-quality.jsonl` | Hugging Face and GitHub (the main copy) |
| `ap-item-quality.csv` | Kaggle (choices split into `choice_a..d`, flags joined with `\|`) |
| `dataset-metadata.json` | Kaggle CLI |
| `kaggle-description.md` | Kaggle description |

Every number in the dataset cards is computed from the data, including the rate, the per-subject breakdown and the flaw counts, so a card can never disagree with its own file. Questions that weren't checked against a source are reported separately instead of being counted in the rate.

All three sites link to each other, with GitHub as the main copy, since it also has the labeling tool and the sampler.

The questions are AI-written, so there's no copyright problem, and there's no student data in it at all. The dataset is about the questions, not anyone who answered them, which is why it can be released now while a student-behavior dataset can't.
