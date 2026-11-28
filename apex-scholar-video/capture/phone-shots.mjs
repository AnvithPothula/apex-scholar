// 9:16 shots for the Instagram/TikTok/Shorts videos, recorded at phone width:
//   CAPTURE_OUT=phone node capture/record.mjs p-start p-grade-1 ...
// Same rules as shots.mjs: real app, demo account, made-up data.
import { startAnswer } from './shots.mjs';

// The 2025 Set 1 APUSH DBQ ("Evaluate the extent to which the role of the
// federal government in the United States economy changed from 1932 to 1980").
// First draft: restates the prompt, no context, documents only described.
const DBQ_V1 = `The role of the federal government in the economy changed a lot from 1932 to 1980.

During the New Deal, the government started programs like the Works Progress Administration that gave people jobs. Document 1 shows that the WPA discriminated against women of color, so not everyone got help equally. Franklin Roosevelt started the New Deal because of the Great Depression, and programs like Social Security meant the government was now responsible for supporting the elderly and the unemployed, which it never did before.

Document 2 shows a government program to recruit migrant farm workers, so the government was managing the labor supply. Document 3 shows the interstate highway system during the Cold War, which means the government spent money on big federal projects. Document 4 is John F. Kennedy saying the government should help people with things like health insurance.

Later, Document 7 shows Republicans like Holt saying the government taxed and regulated too much. So the role of the government changed.`;

// The fix: a context-and-thesis opening, plus sourcing on Documents 4 and 7.
const DBQ_OPENING = `In the 1920s, Republican presidents kept the federal government mostly out of the economy, and after the 1929 crash Herbert Hoover was slow to act while unemployment climbed toward 25 percent. From 1932 to 1980, the federal government greatly expanded its role in the economy through jobs programs, a safety net and huge spending projects, but by the 1970s inflation and high taxes produced a conservative backlash that began to push that role back.

`;
const DBQ_V2 = DBQ_OPENING + DBQ_V1
  .replace('The role of the federal government in the economy changed a lot from 1932 to 1980.\n\n', '')
  .replace('Document 4 is John F. Kennedy saying the government should help people with things like health insurance.',
    "In Document 4, Kennedy's purpose was to persuade voters that the government had a moral duty to provide health insurance for the elderly, which shows how 1960s liberals saw federal programs as the answer to economic insecurity.")
  .replace('Later, Document 7 shows Republicans like Holt saying the government taxed and regulated too much. So the role of the government changed.',
    'Because Holt was a Republican speaking during the stagflation of the 1970s, his purpose in Document 7 was to blame federal taxes and regulation for the weak economy, which shows the rise of the New Right that elected Ronald Reagan in 1980.');

async function pickDbq(page) {
  await page.click('text=Choose your AP class');
  await page.waitForTimeout(400);
  await page.click('[role=option]:has-text("AP U.S. History")');
  await page.waitForTimeout(600);
  await page.click('text=Exam year');
  await page.waitForTimeout(400);
  await page.click('[role=option]:has-text("2025 · Set 1")');
  await page.waitForSelector('button:has-text("Question") >> nth=-1', { timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.click('button:has-text("Question") >> nth=-1');
  await page.waitForTimeout(400);
  await page.click('[role=option]:has-text("Document-Based")');
  await page.waitForTimeout(800);
}

// Grades the answer in the box and scrolls down the rubric rows.
async function gradeAndRead(a) {
  await a.scrollTo('button:has-text("Grade with")', 900, 520);
  await a.click('button:has-text("Grade with")');
  await a.page.waitForSelector('text=/\\d+ \\/ 7 points/', { timeout: 180000 });
  await a.wait(600);
  await a.scrollTo('text=/\\d+ \\/ 7 points/', 1400, 90);
  await a.wait(1500);
  await a.scroll(520, 4200);
  await a.wait(1200);
  await a.scroll(520, 4200);
  await a.wait(1200);
}


// Concept #1: one thesis sentence graded on Row A only (the other rows are switched off).
async function thesisOnly(page) {
  await pickDbq(page);
  for (const r of ['B', 'C', 'D']) {
    const box = page.locator(`[aria-label^="Grade part"][aria-label$=" ${r}"]`);
    if (await box.isChecked()) await box.click();
  }
  await page.locator('textarea[aria-label="Your answer"]').evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(600);
}
async function typeAndGradeThesis(a, text) {
  await a.wait(500);
  await a.type('textarea[aria-label="Your answer"]', text, 32);
  await a.wait(500);
  await a.scrollTo('button:has-text("Grade with")', 900, 520);
  await a.click('button:has-text("Grade with")');
  await a.page.waitForSelector('text=/\\d+ \\/ \\d+ points?/', { timeout: 180000 });
  await a.wait(500);
  await a.scrollTo('text=/\\d+ \\/ \\d+ points?/', 1200, 90);
  await a.wait(4500);
}
const THESIS_BAD = 'From 1932 to 1980, the federal government and the economy both existed, and things happened.';
const THESIS_GOOD = 'From 1932 to 1980, the federal government greatly expanded its role in the economy through jobs programs, a safety net and huge spending projects, but by the 1970s inflation and high taxes produced a conservative backlash that began to push that role back.';

export const PHONE_SHOTS = {
  // Hook frame and beat 1: the subject list, then the 10-question check to a predicted score.
  'p-start': {
    url: '/start',
    async run(a) {
      await a.wait(500);
      await a.scroll(900, 1400);
      await a.scroll(-900, 900);
      await a.type('input[placeholder="Find your subject"]', 'bio', 110);
      await a.click('button:has-text("AP Biology")');
      await a.page.waitForSelector('[role=radiogroup]', { timeout: 30000 });
      for (let i = 0; i < 10; i++) {
        await a.wait(i === 0 ? 1200 : 500);
        const right = await startAnswer(a.page);
        const pick = i === 2 || i === 6 ? (right + 1) % 4 : right; // 8 of 10
        await a.click(`[role=radio] >> nth=${pick}`);
        await a.click(i < 9 ? 'button:has-text("Next question")' : 'button:has-text("See my score")');
      }
      await a.wait(2500);
      await a.scroll(500, 3000);
      await a.wait(1500);
    },
  },

  // Beat 2: a study-pack simulation responding to the student.
  'p-sim': {
    url: '/study/ap-physics-1/unit-1',
    async prepare(page) {
      await page.locator('text=Full lessons').first().click();
      await page.waitForTimeout(1500);
      await page.locator('button:has-text("Launch")').first()
        .evaluate((e) => window.scrollBy(0, e.getBoundingClientRect().top - 640));
      await page.waitForTimeout(800);
    },
    async run(a) {
      await a.wait(400);
      await a.click('button:has-text("Launch")');
      await a.wait(2600);
      await a.drag('input[type=range] >> nth=-2', 60, 1600);
      await a.click('button:has-text("Launch")');
      await a.wait(3000);
    },
  },

  // Beat 3: a tutor answer streaming in, with rendered chemistry.
  'p-tutor': {
    url: '/ai-tutors/ap-chemistry',
    async prepare(page) {
      // At phone width "New conversation" lives in the conversations drawer.
      await page.click('[title="Show conversations"], [aria-label="Show conversations"]');
      await page.waitForTimeout(700);
      await page.click('[title="New conversation"], [aria-label="New conversation"]');
      await page.waitForTimeout(800);
      const close = page.locator('[title="Close conversations"], [aria-label="Close conversations"]');
      if (await close.isVisible()) await close.click();
      await page.waitForTimeout(800);
    },
    async run(a) {
      await a.wait(500);
      await a.type('textarea', 'why does adding a common ion lower solubility?', 55);
      await a.page.keyboard.press('Enter');
      await a.wait(14000);
      await a.scroll(400, 3000);
      await a.wait(1000);
    },
  },

  // Beat 4: generating a test and the exam-style test screen.
  'p-test': {
    url: '/practice-tests',
    async run(a) {
      await a.wait(500);
      await a.click('text=Select a subject...');
      await a.wait(500);
      await a.click('[role=option]:has-text("AP Biology")');
      await a.wait(600);
      await a.click('text=Multiple Choice >> nth=0');
      await a.wait(400);
      await a.scrollTo('button:has-text("Generate & Start Test")', 1500, 520);
      await a.click('button:has-text("Generate & Start Test")');
      await a.page.waitForSelector('[aria-label="Answer B"]', { timeout: 240000 });
      await a.wait(1500);
      await a.click('[aria-label="Answer B"]');
      await a.wait(600);
      await a.click('button:has-text("Mark for Review")');
      await a.wait(1500);
    },
  },

  // Hook B, take 1: the weak DBQ graded against the 2025 scoring guidelines.
  'p-grade-1': {
    url: '/grader',
    async prepare(page) {
      await pickDbq(page);
      await page.locator('textarea[aria-label="Your answer"]').fill(DBQ_V1);
      await page.waitForTimeout(500);
    },
    run: gradeAndRead,
  },

  // Hook B, take 2 (and the pinned video's Grader beat): the fixed DBQ, regraded.
  // The opening is typed on camera; the sourcing fixes are filled in before.
  'p-grade-2': {
    url: '/grader',
    async prepare(page) {
      await pickDbq(page);
      await page.locator('textarea[aria-label="Your answer"]').fill(DBQ_V2.replace(DBQ_OPENING, ''));
      await page.locator('textarea[aria-label="Your answer"]').evaluate((e) => {
        e.scrollIntoView({ block: 'center' }); e.focus(); e.setSelectionRange(0, 0);
      });
      await page.waitForTimeout(600);
    },
    async run(a) {
      await a.wait(600);
      await a.page.keyboard.type(DBQ_OPENING, { delay: 8 });
      await a.wait(600);
      await gradeAndRead(a);
    },
  },

  // Beat 6: studying a flashcard deck.
  'p-flash': {
    url: '/flashcards',
    async run(a) {
      await a.wait(600);
      await a.click('button:has-text("Study") >> nth=0');
      await a.wait(1200);
      await a.click('button:has-text("Show Answer")');
      await a.wait(1400);
      await a.click('button:has-text("Got It Right")');
      await a.wait(900);
      await a.click('button:has-text("Show Answer")');
      await a.wait(1500);
    },
  },

  'p-thesis-bad': { url: '/grader', prepare: thesisOnly, run: (a) => typeAndGradeThesis(a, THESIS_BAD) },
  'p-thesis-good': { url: '/grader', prepare: thesisOnly, run: (a) => typeAndGradeThesis(a, THESIS_GOOD) },
};
