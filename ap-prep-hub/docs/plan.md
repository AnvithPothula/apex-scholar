# Plan

*Updated 2026-12-24. Order matters inside each list.*

## 1. Study packs (on hold since 2026-12-24)

Courses with the smallest share of units ready come first. One unit at a time, each checked in the browser before the next.

| Order | Unit | Ready now |
|---|---|---|
| 1 | Physics C: Mechanics 6 | 5 of 7 |
| 2 | Physics 2 Unit 14 | 5 of 7 |
| 3 | Physics C: E&M 13 | 5 of 6 |
| 4 | Comparative Government 5 | 4 of 5 |
| 5 | Cybersecurity 5 | 4 of 5 |
| 6 | Macroeconomics 6 | 5 of 6 |
| 7 | Latin 6 | 5 of 6 |
| 8 | Calculus 8 (AB and BC) | 7 of 8, 9 of 10 |
| 9 | The rest: Literature, Language, APES, APUSH, World and Euro 7–9, Art History 7–10, Biology 7–8, Chemistry 8–9, Physics 1 7–8, Music 7–8, Spanish Literature 7–8, Human Geography 7, languages 6, BC 10 | |

Finished courses: African American Studies, Business, Computer Science A, Computer Science Principles, Government, Microeconomics, Precalculus, Psychology, Statistics. Research and Seminar have one unit and no unit list in the course guide.

## 2. Timelines

APUSH, AP World (309 events) and AP Euro (327) are live, on the same layout.

- World and Euro events come from the course guide's topics and examples (`public/ced/`), with [Knowt's AP World timeline](https://knowt.com/note/39bf7202-46ec-4378-8735-58c8576c996d/AP-World-Timeline) as a starting list. Each date was checked against a Wikipedia article on 2026-12-24.
- APUSH events have a decade, not a date (only 109 of 565 name a year). Giving them dates would let them sort and quiz the way World and Euro do.
- Not checked against Heimler's timelines: they are videos and paid guides.

**To add or change an event**, edit `src/data/timelines/worldHistory.js` or `europeanHistory.js`: `ev(unit, year, theme, text, 'date shown')`. Events are sorted by the year they began, so describe the beginning ("begins the revolt that wins…"), not the end. `timelineQuiz.test.js` checks the order, themes and headings.

## 3. Waiting for a decision

- Ask Google to index the new pages, when the owner says so.

## 4. Decided

- The misconception tags on the 8,622 bank questions stay hidden from students for now (2026-12-24).

## 5. Known and not fixed

- Chemical formulas in old banked questions have no subscripts.
- `scripts/seed-question-bank.mjs` saves questions without checking the answer key.
