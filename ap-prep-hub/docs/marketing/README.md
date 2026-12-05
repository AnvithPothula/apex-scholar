# Marketing playbook
This is my plan for getting students to actually use Apex Scholar. It was last updated on 2026-09-25 (with a status update on 2026-10-04), so the numbers are from then.

The details are in [reddit-playbook.md](reddit-playbook.md) and [data-asset-status.md](data-asset-status.md), and the research behind these choices is in [growth-retention-adaptivity.md](../research/growth-retention-adaptivity.md).

### Where things stand

These are measured, not guessed.

**Google Analytics, last 90 days (Jun 27 to Sep 24).** GA only went live in late July, so most of the 93 accounts signed up before it could see them.

| Channel | Sessions | Share |
|---|---|---|
| Direct | 74 | 78% |
| Organic search | 14 | 15% |
| Referral | 5 | 5% |
| Organic social | 2 | 2% |
| **Total** | **95** | |

"Direct" is mostly me, testers, and data-center traffic (Ashburn and Council Bluffs are cloud regions, not students). So right now, no channel is bringing in students.

**Production (counts only).** 93 accounts, 0 practice tests in the last 30 days, and about 87 of them can be emailed (6 opted out).

**What I can't measure yet.** GA can only show which channel brings visits, not which one brings students who actually use the site. I need to fix that before putting effort into any channel.

### Positioning

**The free AP coach: it tells you what to do today, and it's honest about your score.**

Why this and not "free AI study tools":
- Knowt already gives away practice tests, AI-graded FRQs, an AI tutor, spaced repetition, a score calculator and phone apps, and says it has 700k AP students. Competing as "also free, also AI" loses.
- Fiveable now charges $79 a year or $29 a month. So "free" is a real difference against Fiveable, but not against Knowt.
- Nobody else connects a practice result to each exam's own curve, labels the parts it predicted as predictions, and says the cut points are estimates. Being honest is the story.

What to say: free, no ads, no paywall, built by a student, score estimates with ranges for each exam, and a plan that counts down to your exam.

What not to say: "most accurate", "official", "guaranteed 5", or anything that sounds like the College Board is involved.

### What has to be ready first

A teacher's announcement or a Reddit comment that does well only gets attention once. Before, that attention would have landed on a chat box with nothing to bring anyone back. So these come before any big push. As of 2026-10-04 they're all built but not deployed:
- **First-run check** (`/start`): pick a subject, answer 10 questions, get a predicted score and today's plan. `/` sends new visitors there, and guests can take it.
- **Weekly email** (`netlify/functions/email-weekly.js`): it sends nothing until I set `WEEKLY_EMAIL_ENABLED=true` in Netlify. Until then, each daily run only logs who it would email.
- **GA events**: `sign_up`, `first_run_complete` and `test_completed` are sent from the app. I still have to mark them as key events in GA (Admin → Data display → Events, then star each one). They show up there after each one fires once in production.

Until then, I should only do the things that don't use up attention: Reddit Phase 1 (below), setting up a class for my own school, and the modmail.

<p align="center"><img src="../../../docs/screenshots/score-check.jpeg" alt="The first-run score check" width="80%"></p>

### Channels, in order

#### 1. Teachers and clubs (in person), the biggest one

One teacher sharing one class link is about 30 students from a single decision, and this is the channel where a student building it helps the most. Classes, join links and the class leaderboard are already built (`/classes`).

<p align="center"><img src="../../../docs/screenshots/class-leaderboard.jpeg" alt="A class with its join link and leaderboard (demo data)" width="80%"></p>

**Status:** planned. **Next step:** once the first-run check is live, ask one teacher I get along with, in a subject the question bank covers well.

**Best timing** is when students feel the need: the week before a unit test, the first week back in January, and early March when AP review starts. Not during finals.

**Before I ask:**
- [ ] Make a class for that teacher's course, and open the join link on a phone while signed out to make sure it works start to finish.
- [ ] Answer 10 questions in that subject myself, so nothing embarrassing shows up.
- [ ] Have a link with UTM tags ready (see "Measurement").

**The ask, in person, 30 seconds:**
> I built a free AP practice site. It's no ads and no paywall, and it scores practice
> against each exam's curve. Would you be okay posting one link in Google Classroom
> before the Unit [N] test? Students join a class leaderboard. It doesn't need anything
> from you, and I can take it down if it's not useful.

**The same ask by email:**
> **Subject:** Free AP [Subject] practice for the Unit [N] test
>
> Hi [Teacher],
>
> I'm [name] from your [period] class. I built a free AP study site, Apex Scholar
> (apex-scholar.com). It has practice questions with explanations, reviews the ones
> you miss, and estimates your AP score from each exam's curve. No ads, no paywall,
> no student data sold. It's a student project.
>
> Would you be willing to share this join link with the class before the Unit [N]
> test? [link]. Students who join see a class leaderboard. Nothing is needed from
> you beyond posting it.
>
> If anything in it looks wrong for [Subject], please tell me and I'll fix it.
>
> Thanks,
> [name]

Keep it to one class and one link. Don't ask them to assign it or grade with it, since the leaderboard is self-reported (see the note in `src/services/classes.js`).

Clubs work the same way: NHS and peer tutoring, Mu Alpha Theta, science olympiad, or any AP study group. A club leader can make the class themselves.

#### 2. Reddit: slow, but it's how AI search engines find you

**Status:** the modmail to r/APStudents hasn't been sent yet. I'm following [reddit-playbook.md](reddit-playbook.md) in order: Phase 1 is 20 to 30 actually helpful comments that don't mention Apex, and only then Phase 2, the modmail. Sending it from an account with no history in the subreddit is asking for a "no".

#### 3. Email to existing users

The schedule is decided: **weekly**, and **daily only in the last 7 days before each student's own exam.** Nothing else.

The Sunday email is personal: questions answered that week and accuracy compared to the week before, the most-missed topic (linked to that subject's tutor), tests finished, reviews due, days until each exam, and the latest predicted score. A student who's gone quiet gets a short nudge instead.

Students can turn off each kind separately (weekly, exam week, announcements) from the link in any email or in Settings. Opening the link doesn't change anything until they choose, so school mail filters that open every link don't unsubscribe people by accident. A mail app's own Unsubscribe button still turns everything off in one click.

- Until the automatic weekly email is on, I send manual emails from Dev Settings, at most one every two weeks, so people don't learn to ignore them before the weekly one starts.
- Every email has one call to action, a subject line of 35 characters or less, and the one-click unsubscribe. Most readers are under 18, so it should be useful and never guilt them.
- The final-week daily email needs each student's exam date, so it only goes to students who picked subjects. The dates come from `AP_EXAM_DATES_2027`.

There's a draft at [back-to-school-2026.md](../email-drafts/back-to-school-2026.md).

#### 4. Search and the score calculators

Search is the only outside channel bringing in anything so far (14 sessions in 90 days), and the calculators are where those visits land.
- **A curves page** (from [data-asset-status.md](data-asset-status.md)): one page with every subject's estimated curve and how confident it is. Something people can link to and cite.
- **Honest comparison pages** now that Fiveable is paid: "Apex Scholar vs Fiveable" and "vs Knowt", saying where each competitor is better. Just a few real pages, not a pile of templated ones.
- Every calculator result links to practice for that subject.

<p align="center"><img src="../../../docs/screenshots/score-calculator.jpeg" alt="The AP Biology score calculator" width="80%"></p>

#### 5. Short videos and YouTube, later

Faceless screen recordings of the calculator and "the question you'll get wrong on Unit N". This waits until the first-run check is live, so the link has a good place to land.

The launch film ([apex-scholar-video](../../../apex-scholar-video/README.md)) already has clips that could be cut into these:

<p align="center"><img src="../../../apex-scholar-video/docs/score-beat.jpeg" alt="A beat from the launch film" width="60%"></p>

#### Not doing
- Paid ads: there's no budget, and students who come from paid installs don't stick around in education.
- Alt accounts, asking for upvotes, or posting without saying it's mine (see the table in the Reddit playbook).
- The "we graded N thousand FRQs" data post. It waits until the numbers in [data-asset-status.md](data-asset-status.md) are met; right now it would be about 0 tests.
- Web push notifications. They only reach iPhone users who added the site to their home screen.

### Measurement

Set up once:
- [x] Send the GA events `sign_up`, `first_run_complete` and `test_completed` from the app.
- [ ] Mark all three as key events in GA (after the deploy, once each has fired).
- [ ] Tag every link I hand out that isn't on Reddit, like `https://apex-scholar.com/join/CODE?utm_source=teacher&utm_medium=classroom&utm_campaign=<school>-<subject>`. Reddit links stay untagged, because tags look like marketing there.

Check every week (5 minutes):

| What | Where | Goal by the end of November |
|---|---|---|
| New sign-ups per week, by channel | GA key event `sign_up` × session source | one named channel bringing sign-ups every week |
| Finished the first check in the first visit | GA / Firestore totals | at least 50% of sign-ups |
| Came back within 7 days | Firestore `lastSeenAt` totals | at least 20% |
| Answers logged per week | sum of `count` in `responseSets` (plus older `responses` docs) | at least 2,000 once a channel is running |
| Class members | `members` collection-group count | one class with at least 15 members |

### Calendar to May 2027

| When | What to do |
|---|---|
| Now to mid October | Reddit Phase 1 comments. Build the first-run check, weekly email and GA key events. Set up my own class. |
| Late October to November | First teacher ask (one class). Send the modmail once I have comment history. |
| December | Quiet. Fix whatever the first class turns up. |
| January | Second round of teacher asks (new semester). Comparison pages. |
| March to April | The main push: every teacher who said yes shares it again, Reddit replies in review threads, and calculator traffic peaks. |
| Last week before each exam | Daily email to students taking that exam. |
| After exams | Ask students for their real scores (they improve the curve estimates), then rerun the curve script in July. |
