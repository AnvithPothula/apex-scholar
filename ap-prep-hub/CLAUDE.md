# Apex Scholar (AP Prep Hub) - Developer Guide

## Architecture Overview

React 18 single-page app built with Create React App, Tailwind CSS, and Firebase. Provides AI-powered AP exam tutoring, practice tests, flashcards, scheduling, a free-response grader, and class assignments.

### Tech Stack
- **Frontend:** React 18.3.1 (CRA), Tailwind CSS 3 with design tokens, Framer Motion
- **Backend:** Firebase Auth + Firestore (no custom server)
- **AI:** Gemini through the Cloudflare AI router (`cloudflare/ai-router`, at `REACT_APP_AI_PROXY_URL`; 11 rotating keys, per-task model routing, fair-share Governor). `netlify/functions/ai-proxy` is the fallback when that URL is unset (local dev); it returns 404 when deployed unless Netlify env sets `AI_PROXY_ENABLED=true`. Optional Puter models for students who connect their own Puter account
- **Math:** KaTeX for LaTeX rendering, react-markdown for rich text. `MarkdownRenderer` and `LaTeXRenderer` share `utils/latexPreprocess.js` and `utils/katexOptions.js`; `utils/codeLayout.js` turns escaped line breaks and one-line Java in AI and banked questions into proper code blocks; `utils/plainMath.js` turns typed maths (`x^2`) and chemical formulas (`H2O`, `SO42-`) in old banked questions into LaTeX when shown
- **Icons:** lucide-react

## Design Token System

All colors are CSS variables defined in `src/index.css`, mapped to Tailwind classes in `tailwind.config.js`.

**Usage pattern:** Always use token classes, never hardcode colors.
```
bg-base-950    # Deepest background
bg-base-900    # Page background
bg-base-850    # Card background
bg-base-800    # Input/elevated surface
bg-base-750    # Hover state

text-content-primary    # Headings, primary text
text-content-secondary  # Body text
text-content-muted      # Labels, hints
text-content-disabled   # Disabled elements

border-border           # Default border
border-border-subtle    # Subtle dividers
border-border-strong    # Emphasized borders

primary-400/500/600     # Teal accent (sparingly)
accent-400/500          # Slate-blue secondary accent
success/warning/error/info-400/500/900  # Semantic colors
```

**Opacity and shades:** opacity modifiers work on every token (`bg-warning-900/30`, `border-primary-500/40`) via `tok()` in `tailwind.config.js` (they generated no CSS before). Semantic colours (accent/success/warning/error/info) have three roles: 400 text, 500 solid, 900 tint, which flips with the theme. 200/300 alias to 400, 600/700 to 500, 800 to 900. Put `text-base-950` on solid 500 fills, never `text-content-primary` (it is dark text in dark mode and near-white in light mode). Light mode's 400s and 500s are picked for at least 4.5:1 (400 text on base-950..850, base-950 text on 500), so keep that when changing them; `text-content-disabled` is for disabled controls only, not for dates or captions.

**Categories side by side:** `var(--color-series-blue)` and its seven siblings (orange, aqua, yellow, magenta, green, violet, red) have a step for each theme; use them for up to eight categories (the timelines' themes), always with a text label.

**Typography tokens:** `text-display`, `text-h1`..`text-h4`, `text-body`, `text-body-sm`, `text-caption`, `text-label`, `text-overline`

**Fluid type:** every font size (tokens and Tailwind `xs`..`4xl`) is a `clamp()` from `fluid(min, max)` in `tailwind.config.js`: its min on a 375px phone, growing to its max at 1440px. Small text is 13/15px (`xs`/`sm`) on phones, a step above Tailwind's defaults. Avoid hard-coded `text-[10px]`-style sizes.

**Fonts:** Plus Jakarta Sans (display), Source Sans 3 (body)

**Dark/light theming:** CSS variables swap via `[data-theme]` attribute, managed by `ThemeContext.js`.

**Design system artifact:** https://claude.ai/artifact/WaqutzHFxR2XBdkgbKvXRo is the shared record of the design. Read its `project/README.md` before designing something new. Whenever a design is added, changed or removed (tokens, fonts, logo, a shared component, a page's look, icons, motion or wording rules), update it in the same piece of work, once the change is checked in the browser:
- Follow its `SKILL.md`: read the live files first, send only the files that changed, and set `lastChange` in `project/design-system.json`, sent last.
- A token goes in `tokens.json` and `tokens.css`; a component in its `components/<Name>/` guide and preview, `components/src/`, `bundle.js`, `bundle.css` and `index.d.ts`; a rule in `README.md`, wherever the old one is described.
- The page is public, so nothing private goes in it. Its README names the commit it matches: say so there if a change isn't committed yet.
- Content (new study packs, questions, page text) and bug fixes that don't change the look need no update.

## Component Library

Shared primitives in `src/components/ui/UIComponents.jsx`:
- **Button** — variants: primary, secondary, ghost, destructive, outline
- **Card, CardContent, CardHeader, CardTitle**
- **Input, Textarea** — with icon support
- **Badge** — 6 variants
- **Avatar, AvatarFallback**
- **DropdownMenu**
- **ScrollArea**
- **MultiSelectDropdown** — tag-based multi-select with search (`ui/MultiSelectDropdown.jsx`)
- **ModelSelector** — AI model picker (`ui/ModelSelector.jsx`)

## AI Service Layer

```
User Request
    ↓
geminiService.js (orchestrator)
    ↓
┌─ Puter (opt-in) ─── only when the student connected a Puter account
│   and picked a Puter model (vendor-prefixed ids, e.g. anthropic/claude-sonnet-5-5);
│   SDK loaded on demand (public/index.html window.__loadPuter);
│   failures fall through to the proxy, never rate-limit it
└─ AI proxy (default) ─── Cloudflare AI router (REACT_APP_AI_PROXY_URL); netlify/functions/ai-proxy if unset (local dev only; off when deployed)
    task → free-tier Gemini model chain, key rotation on 429s
```

**Streaming and Stop (tutor):** `generateFromPayload(payload, { onDelta, signal })` sends `stream: true`; the Cloudflare router answers with Gemini's SSE stream (`services/ai/answerStream.js` reads it) and still fills its cache. The Netlify proxy can't stream, so local dev answers all at once unless you run the `router` and `dev-router` launch configs (secrets in the gitignored `cloudflare/ai-router/.dev.vars`).

**Key files:**
- `services/geminiService.js` — Central AI class with prompt sanitization; `_askPuter()` for connected Puter accounts, otherwise the proxy
- `services/ai/jsonParser.js` — JSON extraction/repair pipeline for AI responses (extracted from geminiService)
- `services/APIKeyManager.js` — Manages 11 Google API keys with rotation and rate limit tracking

**Tutor widgets:** the tutor writes fenced `apex-*` blocks that `MarkdownRenderer` turns into widgets; `services/tutorWidgets.js` teaches the formats in the prompt, filtered by subject. `apex-figure` (`components/tutors/FigureWidget.jsx`, lazy-loaded) draws textbook figures from JSON: hand-built library figures in `tutors/figure/figures.js` (`{"use": "photosynthesis"}`), labelled drawings in `figure/art.jsx`, and parsing, layout and the `chem()` formula formatter in `figure/spec.js`. Library figures and the tutor's own share one format. `apex-lab` (`tutors/LabWidget.jsx`, list in `tutors/labs.js`) opens a study-pack sim in the chat. `figure/figure.test.js` checks every library figure fits its canvas.

**JSON repair pipeline:** AI responses often have issues (LaTeX escape sequences, truncation, malformed structure). `services/ai/jsonParser.js` implements a multi-strategy repair pipeline: clean artifacts → direct parse → brace-matching → incremental repairs → truncation repair.

## Firebase Data Model

All user data is scoped under `users/{userId}/`:
- `conversations/` — AI tutor chat history (with `messages/` subcollection)
- `flashcardDecks/` — User's flashcard collections (public decks queryable by all)
- `practiceTests/` — Completed test results
- `testProgress/` — In-progress test state (auto-save)
- `studySessions/` — Scheduler study sessions
- `userProgress/` — Learning progress per subject
- `diagnosticResults/` — Diagnostic assessment results
- `solverHistory/` — Old Solver history (Solver replaced by the Grader, 2026-11)
- `private/schoology` — Schoology OAuth tokens, server-only (the old `schoologyTokens/` collections are closed in the rules)

Guest tutor chats live in localStorage (`services/guestStore.js`); `AuthContext` moves them into `conversations/` on sign-in (`claimGuestChats`). `/` and the old `/start` check redirect to `/ai-tutors`.

**Security rules:** `firestore.rules` — user-scoped access, default deny-all.

## Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/study` | `StudyIndex.jsx` | Study packs grouped by class, the student's subjects first |
| `/study/:subject` | `StudyIndex.jsx` | One class's units with saved progress (`services/packProgress.js`) and the next unit |
| `/study/:subject/:unit` | `StudyPack.jsx` | Authored study packs (`src/data/packs/`, validated by `utils/studyPack.validatePack` in tests) |
| `/ai-tutors` | `AITutors.js` | Subject-specific AI chat tutors |
| `/smart-scheduler` | `SmartScheduler.js` | Intelligent study scheduler |
| `/practice-tests` | `PracticeTests.js` | AI-generated AP practice tests |
| `/flashcards` | `Flashcards.js` | Flashcard creation/study/sharing |
| `/ap-score-calculator/:slug` | `ScoreCalculator.jsx` | Points to an estimated 1–5 on a scale; without a slug it lists all exams by area (`SUBJECT_GROUPS`). `components/score/ScoreScale.jsx` has the scale and point inputs, shared with the tutor's `apex-score` widget; `utils/apScore.js` has the maths |
| `/grader` | `Grader.jsx` | FRQ/MCQ grader: official past-exam scoring guidelines or the student's rubric (`/solver` redirects here) |
| `/settings` | `Settings.js` | User preferences, API keys, sync |

All pages are lazy-loaded via `React.lazy()` in `App.js`.

## Utility Modules

- `utils/testUtils.js` — Pure functions extracted from PracticeTests: question sorting, AI response parsing, LaTeX repair, duplicate detection, rubric building
- `utils/subjectSearch.js` — Subject search, and `classColor(className)`: a class name ("AP US Gov't & Politics B") to its subject color, the same as its dot on the Tutors page (`constants/subjectColors.js`); the Scheduler's session bars use it
- `utils/sessionProgress.js` — The Scheduler's "Did you do this?" step: ended sessions stay in `aiSchedule` for 7 days, a yes adds to the task's `timeSpent` (hours), a no plans the time again. Use `upcoming()` to ask whether there is a plan. Remove tasks with `classAssignments.removeTask`, which hides class homework so the sync doesn't add it back
- `services/studyFocus.js` — What to study next (Practice and Progress cards): accuracy gap × exam weight × time left, plus `PREREQUISITES`, the unit graph from the CEDs that says which earlier unit to fix first
- `utils/errorLogger.js` — Centralized logging (dev: console, prod: suppressed except errors)
- `constants/testConfigurations.js` — AP test config data (sections, units, timing) — single source of truth
- `hooks/useMobile.js` — Reactive viewport width hook using matchMedia

## Key Patterns

- **State:** `useState` hooks (no Redux/Zustand). Large pages have many state variables.
- **Routing:** React Router v6 with `createPageUrl()` helper for consistent URL generation
- **Auth:** Firebase Auth with `AuthContext` provider, `ProtectedRoute` wrapper. Bot checks: Turnstile on sign-up (`auth/HumanCheck.jsx`), App Check in `config/firebase.js`, enforced by Firebase on Authentication and Firestore since 2026-12-27, so localhost needs a debug token in `.env.development.local` (see `.env.example`). The app also sends the App Check pass in the body of each AI request (`getAppCheckPass`); the router's `APP_CHECK` var logs (`log`) or refuses (`require`) requests without a good one. `AuthContext` swaps the whole app for `auth/HumanCheckGate.jsx` when the account has the `needsHumanCheck` custom claim (cleared only by `netlify/functions/human-check.js`; rules, functions and the AI router treat it as signed out) or a `needsHumanCheck` profile field (new Google account made from the sign-in tab)
- **Error handling:** `ErrorBoundary.jsx` with centralized `errorLogger`. Production builds suppress `console.log/debug/info` (see `index.js`).
- **Performance:** Key list components wrapped in `React.memo` (MCQCard, TaskCard, SubjectSelector, APExamDashboard). Static data wrapped in `useMemo`.
- **Animations:** Framer Motion for things that open, close or move because the student did something. No entrance fades, staggered lists or hover zoom on page content: `AnimatedOutlet` already fades each page in, and delayed sections made pages feel slow. `Layout.jsx` preloads a page's code when its link is pointed at, so use `<Link>` rather than `navigate()` in an onClick
- **Simulations:** every sim card has the class `sim-card` (a CSS container), so lay it out with the `wide:` variant (the card is at least 28rem wide), never `sm:`/`md:`. `components/study/plot.jsx` has the shared parts: `SimCard`, `Slider`, `Stats`, `Readout`, `Legend`, `spread()` (edge labels), `useSmooth` (values glide), `useFrame` (animation that stops off screen and under Reduce Motion); `SimFrame` adds the reset button where a sim is mounted. Thumbs feedback under every sim is `components/feedback/SimFeedback.jsx`; mount it wherever a sim is shown somewhere new
- **Accessibility:** ARIA labels on interactive elements, keyboard support (Escape to close dialogs, Enter/Space on custom buttons), focus management.

## Development

```bash
npm start        # Dev server on :3000
npm run build    # Production build
npm test         # Jest test runner
```

**Environment variables:** All prefixed `REACT_APP_*` (CRA requirement). See `.env.example` for full list.

**Important:** `REACT_APP_*` vars are inlined into the JS bundle at build time. Do not store secrets that shouldn't be client-visible.

## Workflow Rules

- **Never commit code unless explicitly told to.** "Make it deploy-ready", "tie up loose ends", "finish this", etc. do NOT imply committing. Build, test, and verify — then stop and wait for an explicit "commit" instruction. Same for `git push` and any deploy.
