# Plan

*Updated 2026-12-27. Order matters inside each list.*

## 1. Study packs (resumed 2026-12-27)

Courses with the smallest share of units ready come first. One unit at a time, each checked in the browser before the next.

| Order | Unit | Ready now |
|---|---|---|
| 1 | The rest: APUSH 9, World and Euro 7–9, Art History 7–10, Biology 7–8, Chemistry 8–9, Physics 1 7–8, Music 7–8, Spanish Literature 7–8, Human Geography 7, languages 6 | |

Finished courses: African American Studies, Business, Calculus AB, Calculus BC, Comparative Government, Computer Science A, Computer Science Principles, Cybersecurity, English Language, English Literature, Environmental Science, Government, Latin, Macroeconomics, Microeconomics, Physics 2, Physics C: Electricity and Magnetism, Physics C: Mechanics, Precalculus, Psychology, Statistics. Research and Seminar have one unit and no unit list in the course guide.

## 2. Timelines

APUSH (565 events), AP World (309) and AP Euro (327) are live, on the same layout.

- World and Euro events come from the course guide's topics and examples (`public/ced/`), with [Knowt's AP World timeline](https://knowt.com/note/39bf7202-46ec-4378-8735-58c8576c996d/AP-World-Timeline) as a starting list. Each date was checked against a Wikipedia article on 2026-12-24.
- APUSH events got dates on 2026-12-26, checked the same way; 13 moved to the right decade and 52 were reworded because they were wrong, vague or listed twice. Long trends ("Market Revolution", 1815–1850) keep rough dates. Stars saved on the old wording still work (`renamed` in `usHistory.js`).
- Not checked against Heimler's timelines: they are videos and paid guides.

**To add or change an event**, edit `usHistory.js`, `worldHistory.js` or `europeanHistory.js` in `src/data/timelines/`: `ev(unit, year, theme, text, 'date shown')`. Events are sorted by the year they began, so describe the beginning ("begins the revolt that wins…"), not the end. `timelineQuiz.test.js` checks the order, themes and headings.

## 3. Waiting for a decision

- App Check on the AI router: live in log mode since 2026-12-27, but the live site doesn't send its pass until it is deployed, so real students show as `missing` until then. About 3 days after that deploy, read the Worker logs (`appCheck`, by `tier`); if real students show `ok`, set `APP_CHECK` to `require` in `cloudflare/ai-router/wrangler.jsonc`, deploy the router again, and cut the pass's lifetime in Firebase from 24 hours to 1.
- Google (nothing to decide until the next deploy): 11 pages requested in Search Console on 2026-12-26 (tutors, practice, practice tests, scheduler, both comparison pages, the Euro timeline, and units in APUSH, Biology, Calculus AB and Chemistry). Google's Dec 20 report had 219 pages indexed; the sitemap covers the rest. After the next deploy, request `/study/timelines/ap-us-history` again.

## 4. Decided

- The misconception tags on the 8,622 bank questions stay hidden from students for now (2026-12-24).

## 5. Known and not fixed

- `scripts/seed-question-bank.mjs` now checks each answer key before saving, but that check has only run against test replies, not the real AI. Watch the first bundle of the next seeding run.
- Practice MCQ sets in the tutor are answer-checked by a second model, except for guests (the router only lets them use `tutorChat`) and sets made from an attached file.
