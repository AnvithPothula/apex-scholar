# Apex Scholar (the app)
This folder is where the actual website is. It is a React app on Firebase, with the AI going through a Cloudflare Worker.

For what Apex Scholar is, why I made it, and the AI disclosure, see the [main README](../README.md). This one is for working on the code.

### What it does

#### AI tutors
There is a tutor for every AP course (43 currently). Opening a tutor (or starting a new chat) shows starter cards built from the course's units, and your old chats stay in the sidebar. The tutors can also make practice quiz sets and draw visuals in the chat, like charts, cycle and flow diagrams, slider graphs, animations, and decision sims. By default they use Gemini through the Cloudflare AI router, but students can connect their own Puter account to use other models.

<p align="center">
  <img src="../docs/screenshots/tutor-start.jpeg" alt="A new tutor chat" width="49%">
  <img src="../docs/screenshots/tutor-diagram.jpeg" alt="The tutor drawing a cell cycle diagram" width="49%">
</p>
<p align="center"><img src="../docs/screenshots/quiz-score.jpeg" alt="The score at the end of a tutor quiz" width="80%"></p>

#### Study packs, diagnostics, and review
- Study packs are unit lessons written with AI from each course's College Board framework, with sims and checkpoints (src/data/packs/), kind of like an interactive textbook.
- Diagnostics read a shared question bank (see "Question bank" below).
- Review is basiscally a spaced-repetition queue of all of the questions that you missed.

<p align="center"><img src="../docs/screenshots/study-pack-sim.jpeg" alt="A study pack with a simulation" width="80%"></p>
<p align="center">
  <img src="../docs/screenshots/diagnostics.jpeg" alt="Diagnostic results by topic" width="49%">
  <img src="../docs/screenshots/review.jpeg" alt="A missed question coming back in Review" width="49%">
</p>

#### Practice tests
These practice tests are full-length, AI-generated AP practice tests that have both MCQs and FRQs, and are timed and scored with explanations. There are 37 AP classes that you can take a test on (since some AP classes don't have an AP test), and you can take the test by unit, instead of by the entire course. The UI of the test screen is also made to look like the digital AP exam (Bluebook).

<p align="center">
  <img src="../docs/screenshots/test-setup.jpeg" alt="Setting up a practice test" width="49%">
  <img src="../docs/screenshots/practice-test.jpeg" alt="A practice test question" width="49%">
</p>
<p align="center"><img src="../docs/screenshots/grader.jpeg" alt="AI feedback on an FRQ" width="80%"></p>

#### Grader
The grader grades FRQs using the official College Board scoring guidelines (which are fetched from AP Central) or your own rubric if you add one, and can also check multiple choice questions. In the grader, you can either type your answers or upload photos.

#### AP score calculators
There are score calculators for every AP exam at /ap-score-calculator/subject, which predict your score out of 5 based on your multiple choice and free response scores.

<p align="center"><img src="../docs/screenshots/score-calculator.jpeg" alt="The AP Biology score calculator" width="80%"></p>

#### Classes
Teachers can make a class with a join code and assign work, and students can submit and also see their scores (like in AP classroom). Also, each class has a leaderboard (that the teacher can disable).

<p align="center"><img src="../docs/screenshots/class-leaderboard.jpeg" alt="A class" width="80%"></p>

#### Smart scheduler
The smart scheduler is a study planner that has tasks, a calendar, priorities, and due dates, which can be imported from Schoology or Canvas, or entered manually. Using the tasks that are uploaded or imported, it makes a study plan for you. It does this by having the work that is due the soonest get time first, having sessions finish before the deadline, and having each day stay within your daily hours setting. When a study session ends, it asks if you did it, and any time you missed is planned again. It also has a month view, week view, and day view.

There are two ways to bring in school work. You can either paste a Schoology or Canvas calendar feed link, or sign in to Schoology. However, you can only use one or the other, not both. With Schoology sign-in, imported tasks are marked done on their own once you submit them, the teacher posts a grade or excuses it, or the class ends (for example, when the semester is over). There is also a button on the left to see your grades, and clicking one of the courses opens a grade calculator. In the grade calculator, you can see each class's categories with their weights and your percent in each, and what-if scores that show how much each one changes your grade.

<p align="center"><img src="../docs/screenshots/scheduler.jpeg" alt="The scheduler's month view" width="80%"></p>

#### Flashcards and timelines
You can make, study, and share flashcard decks, or import them from Quizlet. You can also make your flashcard deck public, and public decks are searchable by others. Additionally, there are interactive timelines for AP U.S. History, AP World History, and AP European History. You can filter events by course theme, open any event for a short AI study note, save events to review, and quiz yourself on the order. 

<p align="center">
  <img src="../docs/screenshots/flashcards.jpeg" alt="Flashcard decks" width="49%">
  <img src="../docs/screenshots/timeline.jpeg" alt="The AP U.S. History timeline" width="49%">
</p>

#### Settings
In settings, you can view and manage your profile, AP subjects, AI model, the Schoology sign-in, calendar feed, and more.

#### On phones and iPads
I made sure that every page works on phones and iPads, with the text size scaling with the screen.

<p align="center"><img src="../docs/screenshots/phone-quiz.jpeg" alt="A tutor quiz on a phone" width="35%"></p>

### How to run it

**What you need**
- Node.js 20 or newer and npm 11
- A Firebase project with Authentication and Firestore turned on (see "Firebase setup" below)
- A free Gemini API key for the AI features

**Steps (in the terminal)**
- git clone https://github.com/AnvithPothula/apex-scholar.git
- cd apex-scholar/ap-prep-hub
- npm ci
- cp .env.example .env
- npm start

npm start will cause the app to run on http://localhost:3000. You will need to fill in your Firebase web config in .env, and put your Gemini key(s) in GEMINI_API_KEYS (which should be comma-separated).

Other commands:
- npm test (to run the tests)
- npm run build (for a production build)

To run the email functions locally with Netlify Dev, see [Running with serverless functions](../README.md#running-with-serverless-functions) in the main README.

#### Environment variables
All of the environment variables go in .env, and .env.example has the full list of all of the ones I use. However, the ones you need are the Firebase web config:

- REACT_APP_FIREBASE_API_KEY=
- REACT_APP_FIREBASE_AUTH_DOMAIN=
- REACT_APP_FIREBASE_DATABASE_URL=
- REACT_APP_FIREBASE_PROJECT_ID=
- REACT_APP_FIREBASE_STORAGE_BUCKET=
- REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
- REACT_APP_FIREBASE_APP_ID=
- REACT_APP_FIREBASE_MEASUREMENT_ID=

For the AI, put your Gemini keys in GEMINI_API_KEYS, comma-separated. "npm start" runs the AI proxy itself (src/setupProxy.js) so that the keys stay on the server side and never end up in the browser (otherwise people would be able to see them).

In production, the Gemini keys live only in the Cloudflare AI router as secrets (GEMINI_API_KEY, GEMINI_API_KEY_2 and so on up to _11). The Netlify ai-proxy function is turned off when deployed (since it gives a 404 error) unless Netlify's settings have AI_PROXY_ENABLED=true. Only then does it need GEMINI_API_KEYS in Netlify, and it has to be one comma-separated variable so that it stays under the 4 KB environment limit.

The feedback form optionally uses EmailJS (REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, REACT_APP_EMAILJS_PUBLIC_KEY).

#### Streaming
Locally, the tutor talks to the Netlify ai-proxy, which can't stream (when the answer comes out like it's typing instead of all at once). To see streaming, run the router and dev-router launch configs in .claude/launch.json. Those start a local AI router on port 8787 (with keys from the gitignored cloudflare/ai-router/.dev.vars), and then point the app at it.

#### Prerendering
"npm run build" runs scripts/prerender.mjs after the normal build. What it does is that it writes an HTML file for each score calculator with its own title, description, and link, so that crawlers that don't run JavaScript (and every link preview) see the subject instead of just one generic site title.

### Design system

All the colors are CSS variables in src/index.css, and are mapped to Tailwind classes in tailwind.config.js. For the font sizes, I made them fluid, so each one is smallest on a phone and grows a little up to desktop width, and they also have a min and max size.

### Firebase setup

1. Make a project in the Firebase Console.
2. Turn on Authentication with the Email/Password and Google providers.
3. Turn on Firestore Database.
4. Deploy the security rules with the Firebase CLI: "firebase deploy --only firestore:rules,firestore:indexes"
5. Copy the web config values into .env.

### Question bank 

Diagnostics used to generate 15 new questions for every student on every attempt, even though the questions are the same for everyone, so now src/services/questionBank.js gives them from a shared bank which is stored in Firestore, and only generates live for things that the bank doesn't cover.

### AI capacity

(The story of why the AI is set up this way is in [How it was made](../README.md#how-it-was-made) in the main README.)

The amount of AI available is fixed. All 11 Gemini keys work from the server, so on the free tier it gives about 12,000 good answers per day (two 3.x flash-lite models at about 500 requests a day each, times eleven projects) and about 330 requests a minute. Gemma is only used as overflow (see "Model choice" below). The only way to get more is to turn on billing.

One practice test is about 13 model calls, so the whole pool is roughly 900 full tests a day if nothing else ran.

Here's the path every AI request takes:

```mermaid
flowchart LR
    A[Student's browser] -->|request, plus a Firebase token if signed in| W[Cloudflare Worker<br/>ai.apex-scholar.com]
    W -->|same question asked before?| K[(Workers KV<br/>answer cache)]
    K -->|hit: answer for free| A
    W -->|let it through?| G[Governor<br/>Durable Object]
    G -->|no: 429, try again in N min| A
    G -->|yes| M[Gemini<br/>11 keys, model chain per task]
    M -->|streamed answer| W
    W -->|answer| A
    W -.->|save finished answer| K
```
**Note:** I used AI to generate the chart above

The Cloudflare Worker (cloudflare/ai-router) shares that pool between students with one global counter (the Governor Durable Object). Every call that isn't cached gets let through or refused by these checks:

- Site-wide calls per minute: 400 (RPM_CAPACITY), refusal scope: busy
- Guests behind one IP, per hour: 400 (GROUP_HOURLY_MAX), refusal scope: group
- One student, per minute: 12 (BURST_PER_MINUTE), refusal scope: burst
- One student, per hour (changes with load): 6 to 60 (HOURLY_MIN/HOURLY_MAX); guests 3 to 20, refusal scope: share

The hourly share is the part that adjusts to how busy the site is. Each hour gets "(DAILY_CAPACITY - used today) / hours left until Pacific midnight". If the last hour's demand fits in that, everyone gets HOURLY_MAX. If it doesn't, the cap drops to a level where light users keep everything and heavy users are cut back equally, but never below HOURLY_MIN. A refusal is a 429 with Retry-After, and the app tells the student that everyone gets an equal share and theirs refills in about N minutes.

If the Durable Object can't be reached, the Worker uses its own copy of the same rules instead of letting everything through or blocking everything. The answer cache (Workers KV) is best-effort: a KV error never fails an AI request, which matters because the free plan only allows 1,000 writes a day.

Each Gemini attempt has its own timeout (15 seconds for tutor chat, longer for the slower tasks), so one hung key moves on to the next instead of using up the whole request. I once measured a key that took 61 seconds to answer. A streamed tutor answer only has to start within that time, and the router caches the finished text.

Other things that take load off:
- Diagnostics cost zero model calls, since they read the question bank.
- Repeated explain, review, lesson and single-turn tutor questions come from the cache.
- aiUsageLimiter caps each student at one test a day plus a shared budget.
- services/aiQueue.js sends one tab's requests one at a time.

Live numbers are at "GET https://ai.apex-scholar.com/stats?token=<STATS_TOKEN>" (it's a 404 unless that secret is set).

### Model choice

Gemma is always the last model in a chain, never the first. I measured it against the app's own prompts:

- Task: mcqGenerate (JSON) - Gemini 3.1-flash-lite: 3/3 parsed, Gemma 4-31b-it: 2/3 parsed
- Task: explain (prose) - Gemini 3.1-flash-lite: 3/3 clean, Gemma 4-31b-it: 0/3 clean

When it gets a prompt written as a list of instructions, it restates the task as a plan ("* Subject: AP Biology. * Question: ...") and gives that as the answer. Every prompt in this app is a list of instructions. I tried the published fixes directly, and none of them work on the free tier.

I kept it as a last resort because an answer that works 2 times out of 3 is better than a hard failure, and looksLikeReasoningLeak() throws out the bad output before a student sees it.

### Deployment

There are three separate things to deploy, and pushing to main only deploys the first one:

- "netlify deploy --prod" (The app and Netlify Functions (automatic when you push to main, or:))
- "firebase deploy --only firestore:rules,firestore:indexes" (Firestore rules and indexes (the Netlify deploy doesn't do this))
- "cd cloudflare/ai-router && wrangler deploy" (The Cloudflare AI router (the Netlify deploy doesn't do this either))

The build uploads source maps to Sentry when Netlify has SENTRY_AUTH_TOKEN, then deletes them so the site never serves them.

For bots, sign-up shows a Turnstile check and Firebase uses App Check (reCAPTCHA v3), which it enforces on sign-ins and the database, so running the app locally needs a debug token (see .env.example). An account with the needsHumanCheck custom claim is treated as signed out by the Firestore rules, the functions and the AI router until it passes the human-check function. That needs TURNSTILE_SECRET_KEY in Netlify, plus steps 2 and 3 deployed.

### License

MIT (see [LICENSE](../LICENSE)).
