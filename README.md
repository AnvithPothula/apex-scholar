# Apex Scholar
Apex Scholar is a free website that uses AI to help students self-study for their AP classes.

You can try it at [apex-scholar.com](https://apex-scholar.com)

![Apex Scholar](docs/screenshots/tutors.jpeg)

### What it is

Apex Scholar is a free platform for students to self-study for their AP classes. For each AP course, there is its own AI tutor that knows that course's College Board curriculum. Around the tutors are the other things that you need when you're studying for an AP exam on your own: practice tests, a grader, unit lessons, flashcards, and a scheduler. 

### Why I made it 

When I was self-studying for some of my AP exams, I found that the free resources were scattered (one site for notes, another for practice questions, videos somewhere else, and I couldn't find anything that checks your FRQs against the actual scoring guidelines). There were some paid prep websites that filled those gaps, but it costs money that I didn't want to pay, and a lot of students didn't have. I wanted to make one free place that does all of it. I am proud of the progress I've made so far, and I hope it helps students self-study for their AP exams. Currently, I have gotten it whitelisted by my school district on the school wifi, and it is being used by students in my school and other schools.

### Features

#### AI tutors
AI tutors for every AP course (as of now 43), which are trained on their curriculums.

<p align="center">
  <img src="docs/screenshots/tutors.jpeg" alt="Homepage" width="49%">
  <img src="docs/screenshots/tutor-start.jpeg" alt="A new tutor chat" width="49%">
</p>

The tutors can draw charts, diagrams, interactive graphs, animations, worked steps, and playable simulations.

<p align="center"><img src="docs/screenshots/tutor-diagram.jpeg" alt="The tutor drawing a cell cycle diagram" width="80%"></p>

It can also create practice quizzes, and at the end it tells you your score broken down by concept, what to review, and gives a prompt for you to practice your weak spots:

<p align="center"><img src="docs/screenshots/quiz-score.jpeg" alt="Quiz results" width="80%"></p>

#### Study packs
Study packs let students learn each unit at their own pace, and also have simulations and checkpoints. In this one you tilt the incline until the block slips, and the forces update as you drag:

<p align="center"><img src="docs/screenshots/study-pack-sim.jpeg" alt="A study pack with a simulation" width="80%"></p>

#### Score calculators
Every subject has an AP score calculator. You enter your points for each part, and a scale shows your estimated score and how many more points the next score takes.

<p align="center">
  <img src="docs/screenshots/score-calculator.jpeg" alt="The AP Biology score calculator" width="49%">
</p>

#### Everything else
- AI-generated practice tests in the current exam format based on each course's respective CED
- A grader that scores FRQs against the official College Board scoring guidelines
- Flashcards
- Diagnostics
- Progress tracking that picks what to work on next from your accuracy 
- Classes, where teachers can assign work and students can join with a code
- A scheduler for your homework and tests, which can import due dates from your Schoology or Canvas calendar, or sign in to Schoology to show a grade calculator

There are more details and screenshots for each feature in [ap-prep-hub/README.md](ap-prep-hub/README.md#what-it-does).

### Tech stack

- Language: JavaScript (React), with CSS and HTML
- Frontend: React 18 (Create React App), React Router, Tailwind CSS with a design-token system, Framer Motion for animation, KaTeX and react-markdown for math and formatted answers, lucide-react icons, pdf.js for reading uploaded PDFs
- Accounts and data: Firebase Authentication, Cloud Firestore (with security rules), Firebase App Check
- AI: Google Gemini (and Gemma as a fallback), reached through a Cloudflare Worker that routes each task to the right model, rotates API keys, shares capacity fairly between students (a Durable Object) and caches answers (Workers KV). Students can also connect their own Puter account to use other models. (See [AI capacity](ap-prep-hub/README.md#ai-capacity) for how this works.)
- Hosting and server code: Netlify (static site plus Netlify Functions for the AI fallback, email, Schoology sign-in and class submissions)
- Other services: Cloudflare Turnstile (bot check), Sentry (error tracking), SMTP2GO and Cloudflare Email Routing (email), Google Analytics
- Testing: Jest

### How it was made

I started Apex Scholar in August 2025. It began as a single AI chat page and eventually grew one feature at a time. Also, every course's tutor and study pack is based on that course's official Course and Exam Description (CED) from the College Board, which is also searched to cite page numbers in answers.

Some of the difficult problems that I ran into:

- One problem was with running a free AI site on free AI quotas. The biggest problem with this is that many AI services are paid, and all the free AI's are not smart enough. I eventually decided to use Gemini's free tier, which has limits (gives about 12,000 good answers a day across 11 API keys). A Cloudflare Worker sends each kind of request to the model that handles it best, and also moves on when a key is rate-limited or hangs (one key once took 61 seconds to answer), gives every student a 
"fair share" that adjusts with how busy the site is, and also stores any repeated answers so that they cost nothing. The exact limits are in [AI capacity](ap-prep-hub/README.md#ai-capacity), and why Gemma is only a fallback is in [Model choice](ap-prep-hub/README.md#model-choice).
- Another problem I faced was getting the AI to properly generate math using LaTeX. Gemini writes LaTeX inside of a JSON, and so with this a single backslash can get "eaten" as a JSON escape (for example, \theta turns into a tab plus "heta", since \t means tab). The app has a repair pipeline for this, and also a check that rebuilds math when the model leaves its $ signs unpaired, but occassionally there is math that still isn't formatted well. However, this will probably be improved as the Gemini models improve.
- Another problem I faced was with the AI generating wrong answer keys. AI-written multiple choice questions sometimes mark the wrong answer correct, so now I have it so that practice test questions are checked by a second model before they are given to the students.
- Another problem was with bots. Recently, there were a few scripted sign-ups that showed up, so now there is a Turnstile check at the sign up page, and Firebase uses App Check, so that suspicious accounts are locked out of everything until they pass a human check.
- Finally, a big problem I faced was with the layout of phones and iPads. I wanted it to work, especially on iPads, since in my school district, we get iPads, so many students would use them on Apex Scholar.

### How to run it yourself

**What you need**
- Node.js 20 or newer and npm 11
- A Firebase project with Authentication (Email/Password and Google) and Firestore turned on (see [Firebase setup](ap-prep-hub/README.md#firebase-setup))
- For the AI features: a free Gemini API key
- Optional: the Netlify CLI (to run the email functions) and Wrangler (to run or deploy the AI router)

**Steps (do the "" parts in the terminal)**
1. "git clone https://github.com/AnvithPothula/apex-scholar.git"
2. "cd apex-scholar/ap-prep-hub"
3. "npm ci" (needs npm 11)
4. "cp .env.example .env", then fill in your Firebase web config, and put your Gemini key(s) in GEMINI_API_KEYS (ke sure the keys are comma-separated). The full list of environment variables is in [Environment variables](ap-prep-hub/README.md#environment-variables).
5. "npm start", then open http://localhost:3000

Other commands: "npm test" runs the tests, and "npm run build" makes a production build. To deploy the site, the Firestore rules and the AI router, see [Deployment](ap-prep-hub/README.md#deployment).

#### Running with serverless functions
"npm start" runs ai-proxy, cors-proxy, class-record-test, schoology-oauth, and admin-stats itself (src/setupProxy.js), reading their server-side secrets (GEMINI_API_KEYS, app tokens) from .env, so AI, calendar feeds and class leaderboards work in plain dev with no keys in the browser bundle. The email functions are left out on purpose. To do them locally, run Netlify Dev from the repository root (not from ap-prep-hub, since the base in netlify.toml is relative to the root and will double up):

- "cd apex-scholar && netlify dev"

Locally, tutor answers arrive all at once, because the Netlify fallback can't stream. To see streaming, run the AI router locally with "wrangler dev" in ap-prep-hub/cloudflare/ai-router and start the app with "REACT_APP_AI_PROXY_URL = http://localhost:8787" (see [Streaming](ap-prep-hub/README.md#streaming)).

### AI disclosure 

- Most of the code in this repository was written by AI coding assistants, mainly Claude Code. However, I decided what to build and how everything should work, reviewed the changes, tested everything by hand, and found and reported the bugs that the AI then fixed.
- Inside the app, Apex Scholar uses AI. Google Gemini writes the tutor answers, practice questions, explanations and grading feedback. Because that content can be wrong, the answers use the official course framework, and answer keys are double-checked by a second model. Under each tutor answer, a thumbs up or down lets a student tell us what was wrong, so that mistakes can be fixed.
- The study packs and curriculum data were written with AI from each course's official College Board framework. Also, the scoring guidelines the grader uses come from the College Board itself, not the AI.
- This README was completely written by me.

### Note:
There is another README at [ap-prep-hub/README.md](ap-prep-hub/README.md) that has more technical details about the code and how to run it.

### Testing Credentials: 
Username: phantom-judge@example.com  

Password: Password123! 
