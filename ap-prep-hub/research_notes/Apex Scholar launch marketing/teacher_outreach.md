# Reaching AP Teachers for Free (Apex Scholar teacher outreach)

Scope: US AP teachers; $0 budget; product = free AP prep app with classes, assignments, AI-drafted question sets the teacher approves, FRQ grading against official scoring guidelines, private scores, a Schoology app (pending approval).
Method note: about 30 WebSearch/WebFetch calls; 0 Firecrawl credits used. reddit.com and medium.com fetches were blocked (reddit refused, medium returned 403), so the Reddit rules and the Gimkit founder essay come from search snippets and mirrors, not the pages themselves. Many search results were low-quality SEO or AI-generated sites (blooket.it.com, thinkacademy blogs and similar); I left them out or flagged them where used.

## 1. Where AP teachers gather online and how they discover tools (and the promotion rules)

### Takeaway
Teachers trust other teachers far more than any vendor channel, and nearly every teacher space bans or tightly limits self-promotion. The free route that works is to get a few real AP teachers using the app and let them post about it, rather than posting it yourself. The best data on discovery channels is old (2019); I found no 2024-2026 survey that measures how teachers discover tools.

### Cited Findings
**Trust and discovery channels**
- 94% of educators said they ask other teachers for input when choosing edtech. That is ahead of online reviews (84%), social media (58%) and district-provided lists (49%). 81% of teachers named other educators among their top three trusted sources, as did 87% of principals and 84% of district administrators. This is a NewSchools Venture Fund and Gallup survey of 3,210 teachers, released September 2019. — [EdWeek Market Brief](https://marketbrief.edweek.org/marketplace-k-12/teachers-word-carries-weight-choosing-products-survey-finds/)
- 41% of more than 1,000 surveyed teachers said they are never or almost never involved in choosing the tools they use. — [EdWeek Market Brief](https://marketbrief.edweek.org/marketplace-k-12/major-frustration-teachers-dont-get-choose-districts-ed-tech/)
- An ISTE-linked survey of more than 1,100 educators found that vendors, media and web searches were common sources of edtech information. Educators most often discuss edtech evidence when talking with colleagues about a recommended tool (70%) or during collaborative planning (64%). Only 24% believe vendors are well-equipped to do reliable research. — [ISTE](https://iste.org/news/study-finds-even-tech-savvy-educators-struggle-to-find-reliable-research-on-edtech)

**Platforms**
- In a 2024 survey of 415 current and preservice educators, respondents said they spend about 2 hours a day on TikTok, and 94% use it to find education ideas. The researchers recruited through large TikTok educator accounts, so the sample skews toward heavy users. — [EdWeek, Mar 2024](https://edweek.org/technology/teachers-spend-2-hours-a-day-on-tiktok-what-do-they-get-out-of-it/2024/03)
- Teacher Tapp reports that X's work use among teachers has dropped to 10%. Visual platforms (YouTube, Instagram, TikTok) are the only ones where teachers' work use is growing; YouTube is used by 36% of teachers for work in a given week. Caveat: Teacher Tapp mainly surveys teachers in England, so the US figures may differ. — [EdTech Innovation Hub](https://www.edtechinnovationhub.com/news/teacher-tapp-report-finds-teachers-are-moving-away-from-work-social-media-as-x-drops-to-10)
- Bluesky: at least 2,700 educators had signed up by December 2024, and EdWeek framed it as a possible successor to Twitter for teachers. Researchers say teachers are now wary of committing to one platform. — [EdWeek, Dec 2024](https://edweek.org/leadership/is-bluesky-the-new-twitter-for-teachers/2024/12); [The Star (syndicated)](https://www.thestar.com.my/tech/tech-news/2024/12/21/is-bluesky-the-new-twitter-for-teachers-in-the-us)
- Subject-specific Facebook groups exist and are gated. A school science resource page says there is a closed "National AP Biology Teacher" Facebook group, and joining means answering questions that show you are a teacher. — [Brookings SD science page](https://local-brookings.k12.sd.us/krscience/open/newbieadvice.htm). A "National AP Chemistry Teachers" Facebook group includes AP Readers. — [ChemEdX](https://www.chemedx.org/node/3967)

**Promotion rules**
- r/Teachers (from a mirror of its wiki; I could not reach the live page): the subreddit "is not for self-promotion", accounts used only for promotion get banned, and it names edtech sellers and AI tool promoters as targets of enforcement. — [r/Teachers wiki mirror](https://r.datuan.dev/r/Teachers/wiki/rules) (unverified against the live sidebar)
- r/EdTech bans self-promotion, requires approval for accounts less than 5 days old, and sends product posts to a monthly "developers/sales" thread (March 2026 example). — [r/EdTech mirror](https://r-weld.vercel.app/r/EdTech); [r/edtech monthly thread mirror](https://libreddit.app.runonflux.io/r/edtech/comments/1rhpst8/monthly_developerssales_thread_for_march_2026)
- Professional teacher communities vary in how they handle vendors. CSTA bans vendor promotional posts but lets vendors answer teachers' questions with product information. ABLE (biology lab educators) lets vendors post if they clearly say who they represent. — [CSTA Code of Conduct](https://community.csteachers.org/cstaindia1/codeofconduct); [ABLE](https://www.ableweb.org/?p=6968)
- College Board trademarks: simply referring to an AP product is generally allowed, but using the College Board or AP logo in promotion needs a written license, and College Board can refuse any use that implies it endorses the product. — [College Board trademark guidelines](https://privacy.collegeboard.org/copyright-trademark/guidelines)

### Inferences
- The best free channel is teacher-to-teacher. Find 5-10 AP teachers (start with your own school's teachers), have them use it with one class, and ask them to share it in their subject's Facebook group or on TikTok themselves. Posting it yourself in r/Teachers or the Facebook groups will probably get removed or banned.
- Where vendors may take part (CSTA-style rules, monthly vendor threads), say up front that you built it and that you are a student. "Built by an 18-year-old who just took these exams" is honest and memorable. It also invites worry about data handling, so the privacy page has to be solid first.
- Wording: say "AP®" with a trademark notice and never use College Board logos. Phrases like "official past FRQs" need care so they don't suggest College Board endorses the app.
- Your own short-form video (TikTok, Instagram, YouTube Shorts) showing an FRQ being graded against the official scoring guidelines fits where teacher attention is growing and costs nothing.

### Gaps
- I couldn't confirm whether College Board's "AP Teacher Community" is still running or what its promotion rules are. One AP Central page mentions discontinued modules "due to low use", but the snippet was cut off. Check apcentral.collegeboard.org directly.
- The actual Facebook group rules for each subject (AP Bio, APUSH, AP Chem and others) can't be seen without joining.
- No 2024-2026 US survey of how teachers discover edtech; the 58% social-media figure is from 2019.
- No AP Annual Conference 2026/2027 call-for-proposals page surfaced. NCTE, NSTA and NCSS proposal deadlines and vendor rules weren't researched in depth. AP Summer Institute rules for vendors aren't known.

## 2. What makes teachers adopt edtech, and what makes them avoid it

### Takeaway
District approval is gated on privacy: a signed data privacy agreement (DPA) plus FERPA, COPPA and state-law compliance. Classroom AI raises worries about cheating and about students losing critical-thinking skills. "Free" helps teachers adopt, but a DPA, a clear no-ads and no-data-selling policy, and LMS integration are what actually clear the district gate.

### Cited Findings
- Typical district vetting checks FERPA and COPPA, state and local privacy laws, whether a DPA exists, and whether the tool meets a real classroom need. Some districts follow "no signed data-privacy agreement, no purchase." — [Lightspeed Systems](https://lightspeedsystems.com/blog/district-best-practices-managing-app-approvals-creating-approved-app-list)
- SFUSD reviews new apps for alignment to curriculum and standards, student privacy, and healthy digital learning. Vendors sign a Master Services Agreement, which is not a purchase. Apps that failed review are listed publicly. — [SFUSD app approval](https://www.sfusd.edu/app-approval)
- Utah's 2023-25 investigation found apps collecting data not covered by their privacy agreements and sharing it with third parties, including advertisers. — [Utah State Board of Education](https://www.schools.utah.gov/studentdataprivacy/files/Utah%20EdTech%20App%20Data%20Collection%20and%20Sharing%20-%202023-25%20Investigation.pdf)
- Most state laws follow California's SOPIPA (now KOPIPA), which bans K-12 edtech from selling student data or using it for targeted advertising. — [McDermott Will & Emery, Oct 2024](https://mwe.com/?p=292945). The first enforcement under California's KOPIPA and Connecticut's student privacy law was a $5.1M settlement with three state attorneys general (Nov 2025). — [Wilson Sonsini](https://www.wsgr.com/en/insights/edtech-provider-agrees-to-dollar51-million-settlement-with-three-state-attorneys-general-over-student-data-breach.html). Counts of states with such laws conflict: 35 states had passed 73 student privacy laws by 2016 (Future of Privacy Forum), while another source says 24 states plus DC have SOPIPA-type laws. — [THE Journal, 2016](https://thejournal.com/articles/2016/12/05/new-report-explains-student-privacy-under-sopipa-and-similar-regs.aspx)
- COPPA: the amended rule took effect June 23, 2025, with compliance required by April 22, 2026. The FTC did not finalize the proposed school-authorization exception for edtech, and it said it will keep enforcing COPPA in edtech. COPPA covers children under 13, so it matters mainly for any young 9th graders. — [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule); [K-12 Dive](https://www.k12dive.com/news/new-coppa-rule-effective-date-2025-ftc/746406/)
- AI concerns: more than three-quarters of educators are very or somewhat worried about AI cheating, over 60% have seen students cheat with AI (up from 53%), and 76% worry about AI privacy (Carnegie Learning, 2025). — [THE Journal, May 2025](https://thejournal.com/Articles/2025/05/14/Survey-AI-Optimism-Is-Rising-but-Cheating-and-Privacy-Concerns-Persist.aspx). In College Board data, 87% of high school educators said AI tools could make it less likely students develop critical thinking. — [EdWeek, Oct 2025](https://www.edweek.org/technology/teachers-worry-ai-will-impede-students-critical-thinking-skills-many-teens-arent-so-sure/2025/10). A quarter of US teachers say AI does more harm than good in K-12 (Pew; only the headline was retrieved). — [Pew Research](https://www.pewresearch.org/?p=167113)
- Teachers' classroom use of AI tools nearly doubled from 2023 to 2025 (EdWeek Research Center). — [EdWeek, Jan 2026](https://www.edweek.org/technology/more-teachers-are-using-ai-in-their-classrooms-heres-why/2026/01)
- Competitive benchmark: Knowt gives individual teachers free access, sells per-teacher or school licenses, and advertises Clever and ClassLink integration. It claims "nearly 1 in 2 AP students" use it (company figure, not verified). — [Knowt LinkedIn](https://linkedin.com/company/knowt); [Knowt teachers page](https://knowt.com/teachers). Fiveable's comparison argues Knowt doesn't practice stimulus questions or FRQs, the parts of the exam worth the most points. — [Fiveable](https://fiveable.me/fiveable-vs-knowt)

### Inferences
- Apex's design already answers the top AI worry. The teacher approves AI-drafted questions and FRQs are graded against the official scoring guidelines, so the AI supports practice rather than doing the student's work. Lead with "teacher-in-the-loop" and "practice, not homework completion." FRQ grading is also the gap Fiveable says Knowt leaves open.
- Write these before outreach: (a) a one-page privacy summary for teachers covering what data is collected, no ads, no selling, no targeted advertising, deletion on request, and where data is stored; (b) a list of subprocessors, which includes the AI provider. IT reviewers will ask about both.
- Private scores (teacher and student only) are a selling point against public-leaderboard worries. Make sure leaderboards can be switched off or anonymized, because public rankings of minors can draw objections.
- A Schoology app helps once approved, but districts typically still need a DPA before students use it.

### Gaps
- No 2024-2026 survey ranking adoption factors (cost, time saved, CED alignment, LMS) for AP teachers specifically.
- Whether the Gemini API terms allow use in a service likely to be used by people under 18 wasn't checked in this session. It's an open item in project memory and could block district privacy review; verify the Gemini API Additional Terms before outreach.
- Google Classroom and Canvas add-on requirements weren't researched.

## 3. Cold email outreach to teachers: does it work, is it legal, and how others got early teachers

### Takeaway
Cold email to teachers is legal under CAN-SPAM if done properly. CAN-SPAM covers B2B email and makes no exception for free products when the message's main purpose is promotional. Response rates are low (about 6-7% opens in old industry data), and small, personal sends do best. The founders' stories point to close relationships with a few early users and teacher word of mouth, not mass email.

### Cited Findings
- CAN-SPAM "makes no exception for business-to-business email". It covers any email whose primary purpose is promoting a commercial product or service. Requirements: no misleading headers or subject lines, identify the message as an ad, include a valid physical postal address, offer an opt-out and honor it. Penalties go up to $53,088 per violating email (inflation-adjusted). — [FTC CAN-SPAM Compliance Guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- MDR analyzed nearly 400 million education marketing emails. Teacher open rates were about 6.8% and click-through about 0.97% (first half of 2017). Campaigns of fewer than 700 emails did best. — [EdWeek Market Brief, Apr 2018](https://marketbrief.edweek.org/marketplace-k-12/k-12-teachers-receptiveness-email-marketing-rise-analysis-finds/)
- Send timing: an MDR and We Are Teachers report says May and October have the highest unique click rates, with 10 AM and 5 PM as the best times. Other vendors point to Tuesday around 11 AM ET. Wednesday at noon is a poor time for teachers (Agile Education Marketing, 2017). — [MDR Educators Trends 2025](https://mdreducation.com/wp-content/uploads/2025/03/Educators-Trends-in-2025.pdf); [EdWeek WirED Marketer, 2025](https://www.edweek.org/advertise/the-wired-marketer-best-date-time-for-k-12-emails-the-principals-influence-on-purchasing-and-more-1-28-25/2025/03)
- **Gimkit:** built by Josh Feinsilber as a junior at Gibson Ek High School (Issaquah, WA) and first launched on Product Hunt in October 2017. Co-founder Jeff Osborn says they had personal conversations with the first users and collected lots of student feedback. Josh built what teachers and students needed, not what he wanted. They reached 3M monthly active users by May 2019 and credit early users for it. — [Wikipedia](https://en.wikipedia.org/wiki/Gimkit); Osborn's Medium essay (403 when fetched; quoted via search snippet): [Medium](https://medium.com/gimkit/what-i-learned-from-building-a-company-with-a-high-school-student-71eaeb04214a); [EdTech Stories podcast: "How to build an edtech startup in high school"](https://edtechstories.libsyn.com/003-gimkit-how-to-build-an-edtech-startup-in-high-school)
- **Fiveable:** founded in 2018 by Amanda DoAmaral, a former AP World History and AP Human Geography teacher in Oakland and an AP Reader. It started after former students emailed her in spring 2018 about frustrations with their AP classes. It nearly folded in 2019. — [Fiveable press](https://fiveable.me/press); [EdSurge, May 2019](https://edsurge.com/news/2019-05-06-a-former-oakland-unified-teacher-now-helps-even-more-students-pass-ap-tests); [Beta Boom](https://www.betaboom.com/magazine/article/amanda-doamaral-closes-a-615k-seed-round-and-opens-up-about-her-roller-coaster-year-as-a-founder)
- **Knowt:** founded by Abheek Pandoh and co-founders, who started building it in high school out of frustration with studying. — [Daily Targum, 2021](https://dailytargum.com/article/2021/04/rutgers-students-create-knowt-application-to-aid-students-teachers-with); a founder interview is at [EdTech Bites ep. 261](https://edtechbites.libsyn.com/ep-261-knowt-spend-more-time-interacting-and-less-time-preparing-w-abheek-pandoh)
- **Blooket:** founded by brothers Tom and Ben Stewart. The claim that it grew "entirely from teachers telling teachers on Facebook, Reddit, TikTok" comes only from an unreliable fan or SEO site. — [blooket.it.com](https://blooket.it.com/who-created-blooket-founder-story/) (low reliability)

### Inferences
- Treat cold email as a small, hand-written, personal channel: under about 50 per week, one teacher at a time, mentioning their course and school. It's legal if each email has an opt-out line and a postal address. A student founder may not want to publish a home address, so a PO box or a parent's business address could work (inference; the FTC requires "a valid physical postal address" and allows a registered PO box under its rule, which I did not verify in this session).
- The Gimkit pattern fits Apex best: a student founder, a handful of teachers worked with closely, and the product shaped around them. "I'm a student who just took AP X; would you try this with one class and tell me what's broken?" asks a small favor and fits the trust data in section 1.
- Fiveable started from the founder's own teaching relationships. The equivalent for Apex is the founder's own former AP teachers, who are the warmest leads and possible references.
- School email filters and teachers' unfamiliarity with the sender will hold down response. A referral from a teacher they know beats any subject line.

### Gaps
- No 2024-2026 data on response rates for one-to-one cold emails to teachers (as opposed to bulk campaigns).
- Kahoot's early teacher-adoption story wasn't researched; Gimkit's founder interview audio wasn't reviewed.
- State-level rules on harvesting public-employee email addresses weren't researched.

## 4. District approval: how small free tools get onto approved lists

### Takeaway
The cheapest route is to sign the SDPC National Data Privacy Agreement (NDPA) with one district. In many states other districts can then "subscribe" to the already-signed agreement without negotiating again. Common Sense privacy evaluations are free to read but there is no clear vendor-submission process. 1EdTech TrustEd Apps certification requires paid membership.

### Cited Findings
- The SDPC (part of the Access 4 Learning Community, A4L) runs the National Data Privacy Agreement; v2 is current. — [WSIPC](https://wsipc.org/news/version-two-of-sdpcs-national-data-privacy-agreement-is-available); [A4L privacy portal](https://privacy.a4l.org/); [NDPAv2 Usage Guide](https://files.a4l.org/privacy/NDPA/NDPAv2_Usage_Guide_and_Development_Process.pdf)
- In Illinois, districts sign the IL-NDPA with a vendor or subscribe to an agreement the vendor already signed with another Illinois district. Signed agreements are listed in the SDPC Resource Registry. Membership is free for every Illinois K-12 district through LTC Illinois. — [LTC Illinois](https://www.ltcillinois.org/services/sdpc/)
- ClassDojo used this approach to speed up districtwide adoption, signing state alliance agreements so districts could adopt without separate negotiation. — [K-12 Dive press release, Aug 2025](https://www.k12dive.com/press-release/20250814-classdojo-fast-tracks-districtwide-adoption-through-new-privacy-agreement-w/)
- Vendor cost: A4L lists NDPA use as a membership benefit, with vendor dues based on gross annual revenue. I found no statement that a vendor must join A4L just to sign an NDPA with a district. — [A4L "Why Join" 2025](https://files.a4l.org/home/Membership/Why_Join_the_A4L_Community_2025.pdf)
- 1EdTech TrustEd Apps Data Privacy Certification is for members only. Non-members can pay for a one-time vetting of a public privacy policy (fee not published). Districts that are 1EdTech members can request a vetting of a non-member's public policy. — [1EdTech Data Privacy FAQ](https://www.1edtech.org/certification/data-privacy/faq); [1EdTech non-member vetting terms](https://www.1edtech.org/about/legal/tos/vetting-consultation)
- Common Sense Privacy: evaluation data on more than 600 products is free to read; ratings are Pass, Warning or Fail. Common Sense mainly evaluates products already in use in schools. A 2015 report said vendors could request changes before a rating was released (may be out of date). — [Common Sense Privacy Direct](https://www.commonsense.org/education/privacy-direct); [Evaluation process](https://privacy.commonsense.org/resource/evaluation-process); [EdWeek 2015](https://edweek.org/technology/common-sense-media-evaluating-privacy-policies-of-ed-tech-products/2015/05)
- District tools such as Lightspeed Digital Insight vet apps using 1EdTech TrustEd Apps and SDPC data, and teachers can request an app from inside their tools. — [Lightspeed](https://lightspeedsystems.com/?p=21238)

### Inferences
- Order of steps: (1) write a privacy policy that would pass review (SOPIPA-style promises: no ads, no selling, no profiling, deletion). (2) Ask a friendly teacher's district to sign the NDPA (state version) with Apex. (3) Once it's in the SDPC Registry, other districts in that state can subscribe, so one champion district opens up the whole state. (4) Common Sense and 1EdTech can wait until there are users or money.
- Since Common Sense evaluates "products in use", district demand comes first and the rating follows. Don't count on a rating to drive adoption.
- Teacher requests through district app-request portals are a free way in: each teacher who wants Apex and submits a request starts the vetting for that district.

### Gaps
- Whether an individual developer (no company entity) can sign an NDPA, and whether districts require proof of insurance (cyber liability) in the NDPA's general terms. Read NDPAv2 Exhibit/General Terms.
- The 1EdTech non-member vetting fee is unpublished.
- Whether Schoology App Center approval feeds any district privacy approval (probably not).

## 5. Timing: when AP teachers plan review and when they are receptive

### Takeaway
AP exams are in early-to-mid May (for example, AP CSA on May 14, 2026). Teachers aim to finish new content between early March and mid-April and spend April on review. So pitch in January to February, when second-semester plans and review resources get chosen, and then again in early March. Pitching in late April is too late. I found no direct data showing winter break is a receptive time.

### Cited Findings
- By early March, an AP class should ideally be on its last unit or two. Don't wait until late April to start AP prep. — [Applerouth](https://www.applerouth.com/blog/inside-the-aps-how-to-succeed-on-your-ap-exams)
- AP CSP: finish the content before the review units by mid-March or early April, depending on spring break. AP CSA: finish the largest unit by early to mid April to leave time for cumulative review and practice exams before May. 2026 exam date: May 14. — [CodeHS March AP CSP Insider](https://codehs.com/blog/march-ap-csp-insider-exam-deadlines-webinars-and-more.md); [CodeHS AP CSA](https://codehs.com/blog/march-ap-csa-insider-course-pacing-pd-resources-and-more)
- College Board's AP Classroom Progress Checks are unlocked by teachers after each unit and include MCQ and FRQ items. This is the built-in tool Apex competes with or complements. — [College Board blog](https://blog.collegeboard.org/free-resources-prepare-ap-exams); [APUSH Course at a Glance](https://apcentral.collegeboard.org/media/pdf/ap-united-states-history-course-at-a-glance-printable-poster.pdf)
- May and October have the highest unique click rates for education email, per MDR. — [MDR Educators Trends 2025](https://mdreducation.com/wp-content/uploads/2025/03/Educators-Trends-in-2025.pdf)

### Inferences
- Suggested calendar from today (Nov 22, 2026): Dec to early January, get the privacy page, DPA readiness and one or two pilot teachers in place. Mid-January to February, main teacher outreach ("use it for unit FRQ practice now, then for full review in April"). Early March, a second push focused on review (practice tests, past FRQs). Late April to May, students rather than teachers (students push the app to their teachers). Summer, AP Summer Institutes and planning for next year. October, district approvals and new-year class setup.
- Position Apex as a complement to Progress Checks: more FRQ practice with grading by the scoring guidelines and teacher-approved question sets, rather than a replacement. Teachers already rely on AP Classroom.
- The May click peak probably reflects end-of-year and exam-season activity; May is good for collecting testimonials and setting up the next school year's pilots, but not for new classroom adoption.

### Gaps
- No primary survey on when AP teachers choose review resources, or on whether winter break is a receptive time.
- No College Board guidance on a recommended review-start date.
- No 2025-2026 month-by-month open-rate data specific to teachers.
