/**
 * Post-build prerender: a real head (and crawler text) for every public page,
 * and the sitemap built from them.
 *
 * The runtime <title>/<meta> hook (useDocumentMeta) only helps crawlers that
 * execute JavaScript. Google does; Bing, DuckDuckGo, the LLM crawlers, and
 * every link unfurler (Slack, Discord, iMessage, Twitter) do not — they read
 * the raw HTML, which was one generic title shared by all 36 calculators.
 *
 * This writes a real HTML file per subject: correct head meta, plus the
 * subject's actual scoring model in the crawler-fallback block that already
 * exists inside #root. React replaces that block on mount, so nothing changes
 * for a user with JS.
 *
 * Not a headless-browser prerender. Adding puppeteer to boot a Firebase app at
 * build time buys body markup we don't need and a whole class of build
 * failures we don't want.
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = path.join(ROOT, 'build');
const ORIGIN = 'https://apex-scholar.com';

/**
 * src/ is authored as ES modules but package.json has no "type": "module", so
 * Node would parse these files as CommonJS and choke on `export`. Handing the
 * source text to Node as a data: URL forces ESM parsing. A data: URL can't
 * resolve a relative import, so each one is inlined as its own data: URL first.
 * Package imports (react, firebase) still can't load this way, and throw.
 */
async function esmUrl(rel) {
  let src = await readFile(path.join(ROOT, rel), 'utf8');
  for (const [stmt, spec] of [...src.matchAll(/^import\s[^;]*?from\s+'(\.{1,2}\/[^']+)';?/gm)]) {
    const dep = path.join(path.dirname(rel), spec.endsWith('.js') ? spec : `${spec}.js`);
    src = src.replace(stmt, stmt.replace(`'${spec}'`, `'${await esmUrl(dep)}'`));
  }
  // A JS import always names a quoted file; Java's `import java.util.*;` in a lesson's code doesn't.
  if (/^\s*import\s[^;'"]*['"](?!data:)/m.test(src)) {
    throw new Error(`${rel} imports a package; data: URL loading cannot resolve it`);
  }
  return `data:text/javascript;base64,${Buffer.from(src).toString('base64')}`;
}
const loadEsm = async (rel) => import(await esmUrl(rel));

/**
 * The date the files behind a page last changed in git, for the sitemap's
 * <lastmod>. Google ignores lastmod on sites where it doesn't match reality,
 * so it comes from the page's own sources, never from the build date.
 * ponytail: a shallow clone dates every file to the newest commit; Netlify
 * clones in full, and a missing date just leaves the tag out.
 */
const dates = new Map();
function lastmod(files) {
  const key = files.join('|');
  if (!dates.has(key)) {
    let d = null;
    try {
      d = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: ROOT, encoding: 'utf8' }).trim() || null;
    } catch { /* no git: no lastmod */ }
    dates.set(key, d);
  }
  return dates.get(key);
}

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// The app's tool pages were two sentences to a crawler, and Google left them
// "Discovered - currently not indexed" (Dec 2026). What each one does, in
// plain prose (trusted HTML: links allowed).
const TOOL_ABOUT = {
  '/practice': [
    'Practice is where the three ways to drill for an AP exam sit together. <a href="/practice-tests">Practice tests</a> give you a timed section or a whole exam in the real format, <a href="/flashcards">flashcards</a> bring cards back with spaced repetition, and Review collects every question you got wrong so you can retry it until it sticks.',
    'Each course also has its own <a href="/ai-tutors">AI tutor</a> for when a question makes no sense, and an <a href="/grader">FRQ grader</a> for past free-response questions.',
  ],
  '/practice-tests': [
    'Pick a course, then the multiple-choice section, the free-response section or a full exam, and narrow it to the units you have covered. Questions follow each exam\'s format and timing, and progress saves as you go, so you can stop and come back.',
    'When you finish you get a score and an explanation for every answer choice, including why each wrong choice is wrong. The questions you miss go to Review, and the <a href="/ap-score-calculator">score calculators</a> turn section results into an estimated AP score.',
  ],
  '/flashcards': [
    'Type a topic, such as a unit or a set of terms, and the AI writes a deck of flashcards for it. Study in short sessions: each time you answer a card, spaced repetition decides when it comes back, soon if you missed it and later each time you get it right.',
    'Decks can be kept private or made public so others can study them. For whole units with lessons and checkpoints, use the free <a href="/study">study packs</a>.',
  ],
  '/smart-scheduler': [
    'Add your AP exams and assignments with their due dates, block out the times you are busy, and the scheduler builds study sessions around them. Sign in with Schoology and your real assignments come in on their own.',
    'When something slips past its due date, reschedule it and rebuild the plan from what is left.',
  ],
};

const HIDDEN = 'position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;';

// The hubs every page's crawler block links to, so a crawler that does not run
// JavaScript can still walk from any page to the rest of the site.
const EXPLORE = [
  ['/study', 'Free AP unit lessons'],
  ['/ap-score-calculator', 'AP score calculators'],
  ['/study/timelines/ap-us-history', 'APUSH timeline'],
  ['/study/timelines/ap-world-history-modern', 'AP World History timeline'],
  ['/study/timelines/ap-european-history', 'AP European History timeline'],
  ['/ai-tutors', 'AI tutors for every AP subject'],
  ['/grader', 'AP FRQ grader'],
  ['/about', 'About Apex Scholar'],
  ['/compare/fiveable', 'Apex Scholar vs Fiveable'],
  ['/compare/knowt', 'Apex Scholar vs Knowt'],
];
const exploreList = () =>
  `<ul>${EXPLORE.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul>`;

/**
 * index.html's JSON-LD (Organization, WebSite, SoftwareApplication) describes
 * the homepage. Every other page gets a BreadcrumbList instead, or nothing:
 * the same organisation markup on ~140 pages is noise, and Google shows a
 * breadcrumb trail in place of the URL for pages that have one.
 */
function setStructuredData(html, crumbs, extra = []) {
  let out = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  const docs = [...extra];
  if (crumbs && crumbs.length > 1) {
    docs.unshift({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, href], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: `${ORIGIN}${href}`,
      })),
    });
  }
  for (const ld of docs) {
    const json = JSON.stringify(ld).replace(/</g, '\\u003c');
    out = out.replace('</head>', `<script type="application/ld+json">${json}</script></head>`);
  }
  return out;
}

/** FAQPage markup for questions the page also shows (Google requires both). */
const faqLd = (faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const faqHtml = (title, faq) =>
  `<h2>${esc(title)}</h2>${faq.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`;

/** Title, description, og/twitter and canonical: the same seven tags on every page. */
// Share images by page type (public/og/, made from scripts/og-image-template.html).
const OG = { tutor: 'tutor', calculator: 'calculator', study: 'study', grader: 'grader' };
function setHead(template, { title, description, canonical, robots, image }) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  html = setTag(html, 'name="description"', 'content', description);
  html = setTag(html, 'property="og:title"', 'content', title);
  html = setTag(html, 'property="og:description"', 'content', description);
  html = setTag(html, 'property="og:url"', 'content', canonical);
  html = setTag(html, 'name="twitter:title"', 'content', title);
  html = setTag(html, 'name="twitter:description"', 'content', description);
  html = setTag(html, 'rel="canonical"', 'href', canonical);
  if (robots) html = setTag(html, 'name="robots"', 'content', robots);
  if (image) {
    for (const [m, a] of [['property="og:image"', 'content'], ['name="twitter:image"', 'content']]) html = setTag(html, m, a, `${ORIGIN}/og/${image}.png`);
    html = setTag(html, 'property="og:image:alt"', 'content', title);
    html = setTag(html, 'name="twitter:image:alt"', 'content', title);
  }
  return html;
}

/** Replace the content of a single meta/link tag, matched by its identifying attribute. */
function setTag(html, matcher, attr, value) {
  const re = new RegExp(`(<(?:meta|link)[^>]*${matcher}[^>]*${attr}=")[^"]*(")`, 'i');
  if (!re.test(html)) throw new Error(`prerender: no tag matched ${matcher}`);
  return html.replace(re, `$1${esc(value)}$2`);
}

export function buildBody(subject, model, description, allSubjects, slugFor, curveRows, faq = []) {
  const rows = curveRows(model)
    .map(
      (r) =>
        `<tr><td>${r.score}</td><td>${r.min}–${r.max}</td><td>${r.percentMin}%</td></tr>`
    )
    .join('');
  const sections = model.sections
    .map(
      (s) =>
        `<li>${esc(s.label)} — ${s.maxRaw} raw points${s.items ? ` (${esc(s.items.map((i) => `${i.label}: ${i.max}`).join('; '))})` : ''}, worth ${s.weight} of ${model.compositeMax} composite points.</li>`
    )
    .join('');
  const others = allSubjects
    .filter((s) => s !== subject)
    .map((s) => `<li><a href="/ap-score-calculator/${slugFor(s)}">${esc(s)} score calculator</a></li>`)
    .join('');

  return `
      <div style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;">
        <h1>${esc(subject)} Score Calculator</h1>
        <p>${esc(description)}</p>
        <h2>How the ${esc(subject)} composite score works</h2>
        <ul>${sections}</ul>
        ${model.note ? `<p>${esc(model.note)}</p>` : ''}
        <h2>Estimated ${esc(subject)} score cutoffs</h2>
        <table>
          <thead><tr><th>AP score</th><th>Composite points</th><th>Percent of composite</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p>
          The College Board does not publish its cut points. These are ${esc(
            model.cutoffConfidence || 'estimated'
          )} from released practice exams and score distributions, and they move a few
          points each year with exam difficulty. Apex Scholar shows the whole curve
          instead of presenting one number as fact.
        </p>
        ${faq.length ? faqHtml(`${subject} score questions`, faq) : ''}
        <h2>Other AP score calculators</h2>
        <ul>${others}</ul>
        ${exploreList()}
      </div>`;
}

async function main() {
  const template = await readFile(path.join(BUILD, 'index.html'), 'utf8');
  // Anchored on an id, not an HTML comment: CRA's html-webpack-plugin strips
  // comments when it minifies.
  const FALLBACK = /<div id="crawler-fallback"[\s\S]*?<\/div>/;
  if (!FALLBACK.test(template)) {
    throw new Error('prerender: #crawler-fallback missing from build/index.html');
  }
  const hidden = (body) => `
      <div style="${HIDDEN}">${body}
        ${exploreList()}
      </div>`;

  // Every page written here goes in the sitemap, so the sitemap can't list a
  // URL that has no head of its own (the bug that folded nine pages into "/").
  const sitemap = [{ path: '/', sources: ['public/index.html'] }];
  async function write(route, html, sources) {
    const file = path.join(BUILD, `${route.slice(1)}.html`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html, 'utf8');
    if (!/noindex/.test(/<meta name="robots" content="([^"]*)"/.exec(html)?.[1] || '')) sitemap.push({ path: route, sources });
  }

  const models = await loadEsm('src/constants/apScoreModels.js');
  const meta = await loadEsm('src/utils/pageMeta.js');
  const { SUBJECT_BY_SLUG, AP_SCORE_MODELS, MODELS_CHECKED, slugFor, curveRows } = models;
  const subjects = Object.keys(AP_SCORE_MODELS);

  // 1. Score calculators, one per subject, plus the picker at /ap-score-calculator.
  // A file beside the folder, not folder/index.html: Netlify 301s a folder URL
  // to add a slash, and the sitemap and canonical both name the no-slash URL.
  const pages = [...Object.entries(SUBJECT_BY_SLUG).map(([slug, subject]) => ({ slug, subject })), { slug: '', subject: null }];
  for (const page of pages) {
    const route = page.slug ? `/ap-score-calculator/${page.slug}` : '/ap-score-calculator';
    const description = meta.scoreCalculatorDescription(page.subject);
    let html = setHead(template, {
      title: meta.scoreCalculatorTitle(page.subject),
      description,
      canonical: meta.canonicalFor(route, ORIGIN),
      image: OG.calculator,
    });
    const crumbs = [
      ['Apex Scholar', '/'],
      ['AP Score Calculators', '/ap-score-calculator'],
      ...(page.subject ? [[page.subject, route]] : []),
    ];
    if (page.subject) {
      const model = AP_SCORE_MODELS[page.subject];
      const faq = meta.scoreFaq(page.subject, model, MODELS_CHECKED);
      html = setStructuredData(html, crumbs, [faqLd(faq)]);
      html = html.replace(FALLBACK, buildBody(page.subject, model, description, subjects, slugFor, curveRows, faq));
    } else {
      html = setStructuredData(html, crumbs);
      html = html.replace(FALLBACK, hidden(`
        <h1>AP Score Calculators</h1>
        <p>${esc(description)}</p>
        <ul>${subjects.map((s) => `<li><a href="/ap-score-calculator/${slugFor(s)}">${esc(s)} score calculator</a></li>`).join('')}</ul>`));
    }
    await write(route, html, ['src/constants/apScoreModels.js', 'src/utils/pageMeta.js']);
  }
  console.log(`prerendered ${pages.length} score-calculator pages`);

  // 2. Courses: tutor and grader pages for each, and the lists on their hubs.
  const { ALL_COURSES, AP_SUBJECTS, subjectBlurb } = await loadEsm('src/constants/subjects.js');
  const { COURSES } = await loadEsm('src/data/packs/catalog.js');
  const { PACKS } = await loadEsm('src/data/packs/index.js');
  const { TEST_CONFIGURATIONS } = await loadEsm('src/constants/testConfigurations.js');
  const PAST_FRQS = JSON.parse(await readFile(path.join(ROOT, 'src/data/pastFrqs.json'), 'utf8'));
  const unitsOf = (slug) => COURSES.find((c) => c.id === slug)?.units || [];
  const hasPacks = (slug) => Object.keys(PACKS).some((k) => k.startsWith(`${slug}/`));
  // The Grader's own subject list (AP_SUBJECTS) with past exams to grade.
  const graded = ALL_COURSES.filter((c) => AP_SUBJECTS[c.name] && PAST_FRQS[c.name]?.length);
  const isGraded = (c) => graded.includes(c);
  const moreFor = (c, skip) => [
    skip !== 'tutor' && [`/ai-tutors/${c.slug}`, `${c.name} AI tutor`],
    hasPacks(c.slug) && [`/study/${c.slug}`, `${c.name} study packs`],
    AP_SCORE_MODELS[c.name]?.slug && [`/ap-score-calculator/${AP_SCORE_MODELS[c.name].slug}`, `${c.name} score calculator`],
    skip !== 'grader' && isGraded(c) && [`/grader/${c.slug}`, `${c.name} FRQ grader`],
  ].filter(Boolean).map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('');

  for (const c of ALL_COURSES) {
    const route = `/ai-tutors/${c.slug}`;
    const description = meta.tutorDescription(c.name, subjectBlurb(c.key));
    let html = setHead(template, { title: meta.tutorTitle(c.name, c.short), description, canonical: meta.canonicalFor(route, ORIGIN), image: OG.tutor });
    html = setStructuredData(html, [['Apex Scholar', '/'], ['AI Tutors', '/ai-tutors'], [c.name, route]]);
    const units = unitsOf(c.slug);
    // Only the researched score-model notes that state the format; "Same
    // structure as AB" and the history notes say nothing on their own.
    const format = AP_SCORE_MODELS[c.name]?.note;
    const steps = [
      hasPacks(c.slug) && `learn each unit with the free <a href="/study/${c.slug}">${esc(c.name)} study packs</a>`,
      `ask this tutor about anything you get stuck on`,
      isGraded(c) && `write answers to released free-response questions and score them against the official guidelines with the <a href="/grader/${c.slug}">FRQ grader</a>`,
      TEST_CONFIGURATIONS[c.name] && `take a <a href="/practice-tests">practice test</a> in the exam's format`,
      AP_SCORE_MODELS[c.name]?.slug && `see what score your section results add up to with the <a href="/ap-score-calculator/${AP_SCORE_MODELS[c.name].slug}">score calculator</a>`,
    ].filter(Boolean);
    html = html.replace(FALLBACK, hidden(`
        <h1>${esc(c.name)} AI tutor</h1>
        <p>${esc(description)}</p>
        <p>Ask about any ${esc(c.name)} topic and get a step-by-step answer. The tutor follows the College Board's ${esc(c.name)} course framework, so it explains what the exam asks for, not a college textbook. It can walk you through a free-response question, quiz you, and draw diagrams and graphs.</p>
        ${units.length ? `<h2>Units it covers</h2><ol>${units.map((u) => `<li>${esc(u)}</li>`).join('')}</ol>` : ''}
        ${format && /\d+ (audio |reading )?MCQ/.test(format) ? `<h2>The ${esc(c.name)} exam</h2><p>${esc(format)}</p>` : ''}
        <h2>Questions students ask</h2>
        <h3>How can I study for ${esc(c.name)} for free?</h3><p>On Apex Scholar: ${steps.join('; ')}.</p>
        <h3>Is it free?</h3><p>Yes. You can start without an account; sign in to keep your chats.</p>
        <h3>Is it from the College Board?</h3><p>No. Apex Scholar is independent. The tutor is built around the College Board's published course framework, and like any AI it can make mistakes.</p>
        <h2>More for ${esc(c.name)}</h2><ul>${moreFor(c, 'tutor')}</ul>`));
    await write(route, html, ['src/constants/subjects.js', 'src/data/packs/catalog.js', 'src/utils/pageMeta.js']);
  }

  for (const c of graded) {
    const route = `/grader/${c.slug}`;
    const exams = PAST_FRQS[c.name];
    const years = exams.map((e) => e.year);
    const [first, last] = [Math.min(...years), Math.max(...years)];
    const description = meta.graderDescription(c.name, [last, first]);
    // What makes each grader page its own: Google left most of them
    // "Discovered - currently not indexed" (Dec 2026) while they differed only
    // in the course name. The exam's free-response format, the course's units
    // (linked to their lessons) and the exams on file are all per course.
    const frq = TEST_CONFIGURATIONS[c.name]?.sections?.find((x) => x.id === 'frq');
    const parts = (frq?.subSections || []).filter((x) => !x.id.startsWith('all'));
    const format = AP_SCORE_MODELS[c.name]?.note;
    const units = unitsOf(c.slug);
    const unitLink = (u, i) => (PACKS[`${c.slug}/unit-${i + 1}`]
      ? `<a href="/study/${c.slug}/unit-${i + 1}">Unit ${i + 1}: ${esc(u)}</a>` : `Unit ${i + 1}: ${esc(u)}`);
    const faq = [
      { q: `Which ${c.name} free-response questions can I grade?`, a: `The released questions from the ${first === last ? first : `${first} to ${last}`} exams (${exams.length} question set${exams.length === 1 ? '' : 's'}), each scored against the guidelines the College Board published with it.` },
      { q: 'Is the score official?', a: 'No. The Grader is AI that applies the official scoring guidelines point by point and quotes the part of your answer behind each point, but AP readers can score differently, and it can make mistakes. Use it to see which points you are missing.' },
      { q: 'Can I grade handwritten work?', a: 'Yes. Take a photo of your written answer and add it instead of typing.' },
      { q: 'Is it free?', a: 'Yes. It needs a free Apex Scholar account; there is no paywall.' },
    ];
    let html = setHead(template, { title: meta.graderTitle(c.name, c.short), description, canonical: meta.canonicalFor(route, ORIGIN), image: OG.grader });
    html = setStructuredData(html, [['Apex Scholar', '/'], ['Grader', '/grader'], [c.name, route]]);
    html = html.replace(FALLBACK, hidden(`
        <h1>${esc(c.name)} FRQ grader</h1>
        <p>${esc(description)}</p>
        <p>Pick a past ${esc(c.name)} question, type your answer or add a photo of your handwritten work, and the Grader scores it point by point against the scoring guidelines the College Board released for that exam. Have a rubric from your teacher? It grades against that instead.</p>
        <h2>Past ${esc(c.name)} exams with official scoring guidelines</h2>
        <ul>${exams.map((e) => `<li>${e.year}${e.label ? ` ${esc(e.label)}` : ''}: <a href="${esc(e.frq)}">questions</a>, <a href="${esc(e.sg)}">scoring guidelines</a></li>`).join('')}</ul>
        ${frq ? `<h2>The ${esc(c.name)} free-response section</h2><p>${frq.questions} question${frq.questions === 1 ? '' : 's'} in ${frq.time} minutes.</p>${parts.length ? `<ul>${parts.map((x) => `<li>${x.questions} × ${esc(x.name.replace(/ Only$/, ''))} (${x.time} minutes): ${esc(x.description)}</li>`).join('')}</ul>` : ''}` : ''}
        ${format && /\d+ (audio |reading )?MCQ/.test(format) ? `<p>${esc(format)}</p>` : ''}
        ${units.length ? `<h2>Units the questions draw on</h2><ol>${units.map((u, i) => `<li>${unitLink(u, i)}</li>`).join('')}</ol>` : ''}
        ${faqHtml('Questions students ask', faq)}
        <h2>More for ${esc(c.name)}</h2><ul>${moreFor(c, 'grader')}</ul>`));
    await write(route, html, ['src/data/pastFrqs.json', 'src/utils/pageMeta.js', 'src/constants/testConfigurations.js', 'src/data/packs/catalog.js']);
  }
  console.log(`prerendered ${ALL_COURSES.length} tutor and ${graded.length} grader pages`);

  // 3. Every other route with its own meta. Without a file here, Netlify's SPA
  // fallback serves index.html, whose <head> says canonical = "/" and carries
  // the homepage title. Google read /start as a duplicate of "/" for exactly
  // that reason ("Google chose different canonical than user", Oct 2026).
  // Netlify serves /start from start.html before the /* fallback applies.
  const { ROUTE_META } = await loadEsm('src/constants/routeMeta.js');
  const { COMPARISONS, CHECKED } = await loadEsm('src/constants/comparisons.js');
  let routes = 0;
  for (const [route, m] of Object.entries(ROUTE_META)) {
    if (route === '/') continue;
    const canonical = meta.canonicalFor(route, ORIGIN);
    const image = route.startsWith('/study') ? OG.study : route === '/ai-tutors' ? OG.tutor : route === '/grader' ? OG.grader : undefined;
    let html = setHead(template, { ...m, canonical, image });

    const study = route.startsWith('/study/') ? route.slice('/study/'.length) : null;
    const packEntry = study && PACKS[study];
    const classPacks = study && !packEntry ? Object.entries(PACKS).filter(([slug]) => slug.startsWith(`${study}/`)) : [];
    const heading = m.title.split(' — ')[0];
    let crumbs = null;
    let extra = [];
    let body;
    let sources = ['src/constants/routeMeta.js'];
    if (packEntry) {
      // Study packs: crawlers get the topic list and summaries, like the
      // calculators get their curve tables.
      const packFile = await loadEsm(`src/data/packs/${packEntry.file}.js`);
      const pack = { ...packFile.default, ...packEntry.overrides, ...packFile[packEntry.variant] };
      const classId = study.split('/')[0];
      crumbs = [['Apex Scholar', '/'], ['Learn', '/study'], [pack.subject, `/study/${classId}`], [pack.unit, route]];
      extra = [{
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: `${pack.subject} ${pack.unit}`,
        description: m.description,
        url: canonical,
        learningResourceType: 'Lesson',
        educationalLevel: 'High school',
        inLanguage: 'en',
        isAccessibleForFree: true,
        about: { '@type': 'Thing', name: pack.subject },
        publisher: { '@type': 'Organization', name: 'Apex Scholar', url: `${ORIGIN}/` },
      }];
      sources = [`src/data/packs/${packEntry.file}.js`];
      body = `
        <h1>${esc(pack.subject)} ${esc(pack.unit)}</h1>
        <p>${esc(pack.intro)}</p>
        ${pack.sections.map((s) => `<h2>${esc(s.id)} ${esc(s.title)}</h2><p>${esc(s.summary)}</p>`).join('\n        ')}
        <p><a href="/study/${classId}">More ${esc(pack.subject)} units</a></p>`;
    } else if (classPacks.length) {
      const subject = classPacks[0][1].subject;
      crumbs = [['Apex Scholar', '/'], ['Learn', '/study'], [subject, route]];
      sources = classPacks.map(([, p]) => `src/data/packs/${p.file}.js`);
      body = `
        <h1>${esc(subject)} study packs</h1>
        <p>${esc(m.description)}</p>
        <ul>${classPacks.map(([slug, p]) => `<li><a href="/study/${slug}">${esc(p.title)}</a></li>`).join('')}</ul>`;
    } else if (route === '/study') {
      crumbs = [['Apex Scholar', '/'], ['Learn', '/study']];
      sources = ['src/data/packs'];
      body = `
        <h1>Study packs</h1>
        <p>${esc(m.description)}</p>
        <ul>${[...new Set(Object.keys(PACKS).map((slug) => slug.split('/')[0]))].map((id) => `<li><a href="/study/${id}">${esc(Object.entries(PACKS).find(([slug]) => slug.startsWith(`${id}/`))[1].subject)}</a></li>`).join('')}</ul>
        <ul>${Object.entries(PACKS).map(([slug, p]) => `<li><a href="/study/${slug}">${esc(p.subject)} ${esc(p.title)}</a></li>`).join('')}</ul>`;
    } else if (route === '/ai-tutors') {
      sources = ['src/constants/subjects.js', 'src/constants/routeMeta.js'];
      body = `
        <h1>Free AI tutors for ${ALL_COURSES.length} AP courses</h1>
        <p>${esc(m.description)}</p>
        <p>Each AP course has its own tutor, built around that course's College Board framework: the units, the skills and the kinds of questions the exam asks. Ask it to explain a topic, walk through a free-response question step by step, quiz you on a unit, or check your reasoning. It draws diagrams and graphs when a picture helps. You can start without an account; sign in to keep your chats.</p>
        <h2>Pick your course</h2>
        <ul>${ALL_COURSES.map((c) => `<li><a href="/ai-tutors/${c.slug}">${esc(c.name)} AI tutor</a></li>`).join('')}</ul>`;
    } else if (route === '/grader') {
      sources = ['src/data/pastFrqs.json', 'src/constants/routeMeta.js'];
      body = `
        <h1>${esc(heading)}</h1>
        <p>${esc(m.description)}</p>
        <h2>Grade a past exam question by course</h2>
        <ul>${graded.map((c) => `<li><a href="/grader/${c.slug}">${esc(c.name)} FRQ grader</a></li>`).join('')}</ul>`;
    } else if (route === '/about') {
      sources = ['src/pages/About.jsx'];
      body = `
        <h1>About Apex Scholar</h1>
        <p>${esc(m.description)}</p>
        <p>Apex Scholar is a free website for self-studying AP classes, made by Anvith Pothula. Each of ${ALL_COURSES.length} AP courses has its own AI tutor, alongside practice tests, an FRQ grader, unit lessons, flashcards and a study scheduler. No ads, no paywall and no trial.</p>
        <p>Tutors and practice questions are written by Google Gemini from each course's official framework. The Grader uses the scoring guidelines the College Board released for each past exam. Study packs are written with AI from each course's Course and Exam Description. Score calculators use the College Board's section weights with estimated cut points.</p>`;
    } else if (route.startsWith('/compare/')) {
      const c = COMPARISONS[route.slice('/compare/'.length)];
      const list = (items) => `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
      crumbs = [['Apex Scholar', '/'], [`Apex Scholar vs ${c.name}`, route]];
      extra = [faqLd(c.faq)];
      sources = ['src/constants/comparisons.js'];
      body = `
        <h1>Apex Scholar vs ${esc(c.name)}</h1>
        <p>${esc(c.short)}</p>
        <p>Written by the maker of Apex Scholar. Prices and features are from ${esc(c.name)}'s own site, checked ${CHECKED}.</p>
        <table><thead><tr><th>Feature</th><th>Apex Scholar</th><th>${esc(c.name)}</th></tr></thead><tbody>${c.rows.map((r) => `<tr>${r.map((t) => `<td>${esc(t)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <h2>When ${esc(c.name)} is the better choice</h2>${list(c.themBetter)}
        <h2>When Apex Scholar is the better choice</h2>${list(c.usBetter)}
        ${faqHtml('Questions', c.faq)}`;
    } else {
      // Everything else (the score check, legal pages...) used to keep the
      // homepage's own crawler text, so to anything that does not run
      // JavaScript each of them read as a copy of the homepage.
      if (route.startsWith('/study/timelines/')) crumbs = [['Apex Scholar', '/'], ['Learn', '/study'], [heading.split(',')[0], route]];
      body = `
        <h1>${esc(heading)}</h1>
        <p>${esc(m.description)}</p>${(TOOL_ABOUT[route] || []).map((t) => `
        <p>${t}</p>`).join('')}`;
    }
    html = setStructuredData(html, crumbs, extra);
    html = html.replace(FALLBACK, hidden(body));
    await write(route, html, sources);
    routes += 1;
  }
  console.log(`prerendered ${routes} route heads`);

  // 4. Netlify serves 404.html, with a real 404 status, for any URL that no file
  // or _redirects rule matches. It's the app shell, so the in-app "Page not
  // found" screen still renders; crawlers stop indexing typos as the homepage.
  let notFound = template.replace(/<title>[\s\S]*?<\/title>/i, '<title>Page not found — Apex Scholar</title>');
  notFound = setTag(notFound, 'name="robots"', 'content', 'noindex, follow');
  notFound = notFound.replace(FALLBACK, hidden('<h1>Page not found</h1>'));
  await writeFile(path.join(BUILD, '404.html'), notFound, 'utf8');

  // 5. The sitemap, from the pages above.
  const urls = sitemap.map(({ path: p, sources }) => ({ loc: `${ORIGIN}${p}`, d: lastmod(sources) }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, d }) => `  <url><loc>${loc}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  await writeFile(path.join(BUILD, 'sitemap.xml'), xml, 'utf8');
  console.log(`wrote sitemap.xml with ${urls.length} URLs`);

  // 6. Production deploys tell Bing (which ChatGPT search and Copilot draw on)
  // about pages changed in the last two days, through IndexNow. Netlify sets
  // CONTEXT; previews and local builds never ping.
  if (process.env.CONTEXT === 'production') await indexNow(urls);
}

const INDEXNOW_KEY = 'e08eacd061e34bb692939d8d2f1ae206'; // public/<key>.txt

/** Never fails the build: a missed ping only delays a recrawl. */
export async function indexNow(urls, now = Date.now()) {
  const recent = urls.filter(({ d }) => !d || now - Date.parse(d) < 2 * 864e5).map(({ loc }) => loc);
  if (!recent.length) return console.log('indexnow: nothing changed');
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(ORIGIN).host, key: INDEXNOW_KEY, keyLocation: `${ORIGIN}/${INDEXNOW_KEY}.txt`, urlList: recent.slice(0, 10000) }),
    });
    console.log(`indexnow: sent ${recent.length} URLs, HTTP ${res.status}`);
  } catch (err) {
    console.warn(`indexnow: ${err.message}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
