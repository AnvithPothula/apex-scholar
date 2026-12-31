import { planSections, planMinutes, shuffleQuestion, seedFor, validatePack, topicStatus, mergeTopics, packSummary, nextUnit, joinCatalog } from './studyPack';
import { COURSES, courseUnits } from '../data/packs/catalog';
import apBiologyUnit1 from '../data/packs/apBiologyUnit1';
import { PACKS, packForSubject } from '../data/packs';

describe('authored packs', () => {
  it('every pack passes validation (structure, and explanations that agree with the key)', async () => {
    for (const [slug, p] of Object.entries(PACKS)) {
      const pack = (await p.load()).default;
      expect(pack.slug).toBe(slug);
      expect(validatePack(pack)).toEqual([]);
    }
  });

  it('covers AP Biology Unit 1 topics 1.1 to 1.7 in order', () => {
    expect(apBiologyUnit1.sections.map((s) => s.id)).toEqual(['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7']);
    expect(packForSubject('AP Biology').slug).toBe('ap-biology/unit-1');
    expect(packForSubject('AP Not A Real Course')).toBeNull();
    expect(packForSubject('AP Psychology').slug).toBe('ap-psychology/unit-1');
  });
});

describe('validatePack', () => {
  const good = () => ({
    sections: [{
      id: 'x', title: 't', summary: 's', body: 'b', revisit: 'r', minutes: 2, blocks: [],
      precheck: { question: 'q', choices: ['a', 'b', 'c', 'd'], answer: 0, explanations: ['Correct.', 'Incorrect.', 'Incorrect.', 'Incorrect.'] },
      checkpoints: [{ question: 'q', choices: ['a', 'b', 'c', 'd'], answer: 1, explanations: ['Incorrect.', 'Correct.', 'Incorrect.', 'Incorrect.'] }],
    }],
  });

  it('flags an explanation that contradicts the key', () => {
    const p = good();
    p.sections[0].checkpoints[0].answer = 0; // explanations still say choice 1 is right
    expect(validatePack(p).join(' ')).toMatch(/doesn't start "Correct"/);
    expect(validatePack(good())).toEqual([]);
  });

  it('flags worked-example fields the widget never shows', () => {
    const p = good();
    const body = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
    p.sections[0].body = body({ title: 'T', given: 'lost', steps: [{ title: 'a', body: 'b' }], answer: 'c' });
    expect(validatePack(p).join(' ')).toMatch(/never shown: given/);
    p.sections[0].body = body({ title: 'T', steps: [{ title: 'a', body: 'b' }], answer: 'c' });
    expect(validatePack(p)).toEqual([]);
  });
});

describe('planning a session', () => {
  const pack = { sections: [{ id: 'a', minutes: 6 }, { id: 'b', minutes: 3 }] };
  it('quick shows summaries, full shows everything, precheck expands only misses', () => {
    expect(planSections(pack, 'quick')).toEqual([{ id: 'a', full: false }, { id: 'b', full: false }]);
    expect(planSections(pack, 'full').every((p) => p.full)).toBe(true);
    expect(planSections(pack, 'precheck', { a: true, b: false })).toEqual([{ id: 'a', full: false }, { id: 'b', full: true }]);
    expect(planMinutes(pack, planSections(pack, 'full'))).toBe(9);
    expect(planMinutes(pack, planSections(pack, 'quick'))).toBe(3);
  });
});

describe('shuffleQuestion', () => {
  const q = { question: 'q', choices: ['right', 'w1', 'w2', 'w3'], answer: 0, explanations: ['Correct', 'I1', 'I2', 'I3'] };
  it('keeps the key and explanations aligned, and is stable per seed', () => {
    for (let seed = 1; seed < 40; seed++) {
      const s = shuffleQuestion(q, seed);
      expect(s.choices[s.answer]).toBe('right');
      expect(s.explanations[s.answer]).toBe('Correct');
      expect(s.choices.indexOf('w2')).toBe(s.explanations.indexOf('I2'));
    }
    expect(shuffleQuestion(q, 7)).toEqual(shuffleQuestion(q, 7));
  });

  it('moves the key off position A for most questions', () => {
    const positions = apBiologyUnit1.sections.flatMap((s) => s.checkpoints)
      .map((c) => shuffleQuestion(c, seedFor(c.question)).answer);
    expect(new Set(positions).size).toBeGreaterThan(2);
  });
});

describe('neuron firing simulation', () => {
  const { spikesFor } = require('../components/study/NeuronFiring');
  it('is all-or-nothing at threshold, and stronger stimuli fire more often', () => {
    expect(spikesFor(14)).toBe(0);   // -56 mV: just below -55
    expect(spikesFor(15)).toBe(1);   // reaches threshold
    expect(spikesFor(23)).toBe(3);
    expect(spikesFor(100)).toBe(5);  // capped
  });
});

describe('unit 2 simulations', () => {
  it('surface area to volume falls as 6/s for a cube', () => {
    const { cubeStats } = require('../components/study/SAVolume');
    expect(cubeStats(1)).toEqual({ sa: 6, v: 1, ratio: 6 });
    expect(cubeStats(3)).toEqual({ sa: 54, v: 27, ratio: 2 });
  });
  it('labels tonicity relative to the cell', () => {
    const { tonicityOf } = require('../components/study/Tonicity');
    expect(tonicityOf(0.2)).toBe('hypotonic');
    expect(tonicityOf(0.9)).toBe('isotonic');
    expect(tonicityOf(2)).toBe('hypertonic');
  });
  it('scores free recall by list position, any order and case', () => {
    const { scoreRecall, WORDS } = require('../components/study/SerialPosition');
    const hits = scoreRecall(`Lemon, APPLE river\nzebra`);
    expect(hits[0]).toBe(true);
    expect(hits[1]).toBe(true);
    expect(hits[WORDS.length - 1]).toBe(true);
    expect(hits.filter(Boolean).length).toBe(3);
  });
});

describe('adapting to what the student has shown', () => {
  const pack = { sections: [
    { id: 'a', checkpoints: [{}, {}] },
    { id: 'b', checkpoints: [{}, {}] },
    { id: 'c', checkpoints: [{}] },
    { id: 'd', checkpoints: [{}] },
  ] };

  it('rates each topic from this pass, leaving untested topics out', () => {
    expect(topicStatus(pack, {
      'a:cp0': true, 'a:cp1': true,          // all right
      'b:cp0': true, 'b:cp1': false,         // a miss
      'c:pre': true,                          // knew it at the pre-check
      'd:pre': false,                         // missed the pre-check, no checkpoints yet
    })).toEqual({ a: 'mastered', b: 'shaky', c: 'known', d: 'shaky' });
    expect(topicStatus(pack, { 'a:cp0': true })).toEqual({}); // half done: no verdict yet
    expect(topicStatus(pack, { 'c:cp0': true, 'c:more': false })).toEqual({ c: 'shaky' });
    expect(topicStatus(pack, { 'd:pre': false, 'd:cp0': true })).toEqual({ d: 'mastered' }); // learned it
  });

  it('a new pass only changes the topics it tested', () => {
    const saved = { a: 'shaky', b: 'mastered' };
    expect(mergeTopics(saved, topicStatus(pack, { 'a:cp0': true, 'a:cp1': true }))).toEqual({ a: 'mastered', b: 'mastered' });
  });

  it('a right pre-check masters a new topic but does not clear a past miss', () => {
    const pass = topicStatus(pack, { 'a:pre': true, 'c:pre': true });
    expect(mergeTopics({ a: 'shaky' }, pass)).toEqual({ a: 'shaky', c: 'mastered' });
    expect(mergeTopics({ a: 'shaky' }, topicStatus(pack, { 'a:pre': true, 'a:cp0': true, 'a:cp1': true }))).toEqual({ a: 'mastered' });
  });

  it('the adaptive plan expands everything not yet known', () => {
    expect(planSections(pack, 'adaptive', { a: true, c: true }).map((p) => p.full)).toEqual([false, true, false, true]);
  });

  it('summarises a pass for the unit list', () => {
    const plan = planSections(pack, 'full');
    expect(packSummary(pack, plan, { 'a:cp0': true, 'a:cp1': false, 'c:pre': true }, { c: 'mastered' }))
      .toEqual({ answered: 2, correct: 1, total: 6, mastered: 1, topicCount: 4 });
  });

  it('points at the unit in progress, then the next unfinished one, then the weakest', () => {
    const units = [{ slug: 'x/unit-1' }, { slug: 'x/unit-2' }, { slug: 'x/unit-3' }];
    const done = (mastered) => ({ summary: { answered: 5, total: 5, mastered, topicCount: 5 } });
    expect(nextUnit(units, {})).toEqual({ slug: 'x/unit-1', why: 'next' });
    expect(nextUnit(units, { 'x/unit-1': done(5), 'x/unit-2': { summary: { answered: 2, total: 5, mastered: 0, topicCount: 5 } } }))
      .toEqual({ slug: 'x/unit-2', why: 'continue' });
    expect(nextUnit(units, { 'x/unit-1': done(5) })).toEqual({ slug: 'x/unit-2', why: 'next' });
    expect(nextUnit(units, { 'x/unit-1': done(5), 'x/unit-2': done(2), 'x/unit-3': done(4) })).toEqual({ slug: 'x/unit-2', why: 'review' });
    expect(nextUnit([], {})).toBeNull();
  });

  it('joins the catalog with the packs that exist, in course order', () => {
    const courses = [
      { id: 'ap-x', units: ['One', 'Two', 'Three'] },
      { id: 'ap-p', first: 9, units: ['Heat'] },
      { id: 'ap-y', units: null },
    ];
    const packs = { 'ap-x/unit-2': { title: 'Unit 2: Two (pack)' }, 'ap-y/unit-1': { title: 'Unit 1: Y' }, 'ap-p/unit-9': { title: 'Unit 9: Heat' } };
    const [x, p, y] = joinCatalog(courses, packs, courseUnits);
    expect(x.units.map((u) => [u.slug, u.ready])).toEqual([['ap-x/unit-1', false], ['ap-x/unit-2', true], ['ap-x/unit-3', false]]);
    expect(x.units[1].title).toBe('Unit 2: Two (pack)');
    expect(x.ready).toBe(1);
    expect(p.units[0]).toMatchObject({ n: 9, slug: 'ap-p/unit-9', ready: true });
    expect(y.units).toEqual([{ n: 1, slug: 'ap-y/unit-1', title: 'Unit 1: Y', ready: true }]);
  });

  it('every pack belongs to a catalog course and a catalog unit when the course lists units', () => {
    const ids = new Map(COURSES.map((c) => [c.id, c]));
    Object.entries(PACKS).forEach(([slug, p]) => {
      const course = ids.get(slug.split('/')[0]);
      expect(course).toBeTruthy();
      expect(p.subject).toBe(course.subject);
      expect(course.units ? courseUnits(course).map((u) => u.slug) : [slug]).toContain(slug);
    });
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(COURSES.length);
  });
});

describe('projectile launcher physics', () => {
  // eslint-disable-next-line global-require
  const { projectile } = require('../components/study/ProjectileLauncher');
  it('matches the worked examples (g = 10 m/s²)', () => {
    const kick = projectile({ v: 20, angle: 30 });
    expect(kick.t).toBeCloseTo(2, 5);
    expect(kick.range).toBeCloseTo(34.64, 1);
    expect(kick.peak).toBeCloseTo(5, 5);
    const ledge = projectile({ v: 3, angle: 0, h: 20 });
    expect(ledge.t).toBeCloseTo(2, 5);
    expect(ledge.range).toBeCloseTo(6, 5);
    const cliff = projectile({ v: 12, angle: 0, h: 45 });
    expect(cliff.range).toBeCloseTo(36, 5);
  });
  it('complementary angles give the same range from the ground', () => {
    expect(projectile({ v: 20, angle: 30 }).range).toBeCloseTo(projectile({ v: 20, angle: 60 }).range, 6);
    expect(projectile({ v: 20, angle: 60 }).peak).toBeGreaterThan(projectile({ v: 20, angle: 30 }).peak);
  });
  it('horizontal velocity is constant and vertical velocity changes by g every second', () => {
    const p = projectile({ v: 20, angle: 45, h: 10 });
    expect(p.landingVy).toBeCloseTo(p.vy - 10 * p.t, 6);
    expect(p.landingVy).toBeLessThan(-p.vy); // lands lower than it started, so faster downward
  });
});

describe('energy pyramid', () => {
  // eslint-disable-next-line global-require
  const { energyLevels } = require('../components/study/EnergyPyramid');
  it('applies the transfer efficiency once per level (the pack\'s worked examples)', () => {
    energyLevels(20000, 0.1).forEach((e, i) => expect(e).toBeCloseTo([20000, 2000, 200, 20][i], 6));
    expect(energyLevels(50000, 0.1)[2]).toBeCloseTo(500, 6);
  });
});

describe('mercator distortion', () => {
  // eslint-disable-next-line global-require
  const { mercatorScale } = require('../components/study/MercatorDistortion');
  it('is true to size at the equator and grows as sec² of latitude', () => {
    expect(mercatorScale(0).area).toBeCloseTo(1, 9);
    expect(mercatorScale(60).linear).toBeCloseTo(2, 9);
    expect(mercatorScale(60).area).toBeCloseTo(4, 9);
    expect(mercatorScale(72).area).toBeGreaterThan(10); // the Greenland claim in the sim's text
  });
});

describe('PES builder', () => {
  // eslint-disable-next-line global-require
  const { configFor, pesPeaks } = require('../components/study/PESBuilder');
  const text = (cfg) => cfg.map((c) => `${c.sub}${c.e}`).join(' ');
  it('fills subshells in Aufbau order', () => {
    expect(text(configFor(16))).toBe('1s2 2s2 2p6 3s2 3p4');
    expect(text(configFor(13))).toBe('1s2 2s2 2p6 3s2 3p1'); // the pack's 2:2:6:2:1 aluminum question
    expect(text(configFor(26))).toBe('1s2 2s2 2p6 3s2 3p6 4s2 3d6');
    expect(configFor(36).reduce((n, c) => n + c.e, 0)).toBe(36);
  });
  it('orders PES peaks by binding energy, 3d before 4s', () => {
    expect(pesPeaks(26).map((p) => p.sub)).toEqual(['1s', '2s', '2p', '3s', '3p', '3d', '4s']);
  });
});

describe('outlier pull statistics', () => {
  // eslint-disable-next-line global-require
  const { summarize } = require('../components/study/OutlierPull');
  it('matches the pack\'s worked example (median 17, Q1 15, Q3 19, fence 25)', () => {
    const st = summarize([12, 14, 15, 15, 16, 17, 18, 18, 19, 20, 31]);
    expect([st.median, st.q1, st.q3, st.iqr, st.highFence]).toEqual([17, 15, 19, 4, 25]);
    expect(st.outliers).toEqual([31]);
  });
  it('uses n − 1 for s and averages the middle pair when n is even', () => {
    const st = summarize([2, 4, 4, 4, 5, 5, 7, 9]);
    expect(st.median).toBe(4.5);
    expect(st.q1).toBe(4); expect(st.q3).toBe(6);
    expect(st.sd).toBeCloseTo(Math.sqrt(32 / 7), 9);
  });
  it('median and IQR resist a moving maximum; mean and SD do not', () => {
    const a = summarize([12, 14, 15, 15, 16, 17, 18, 18, 19, 20, 21]);
    const b = summarize([12, 14, 15, 15, 16, 17, 18, 18, 19, 20, 60]);
    expect([a.median, a.iqr]).toEqual([b.median, b.iqr]);
    expect(b.mean - a.mean).toBeGreaterThan(3);
    expect(b.sd).toBeGreaterThan(2 * a.sd);
  });
});

describe('every widget in every pack survives the real parsers', () => {
  // eslint-disable-next-line global-require
  const { parseGraphSpec, parseStepsSpec } = require('./widgetSpec');
  it('no step title, graph label or slider is cut off or rejected', async () => {
    const problems = [];
    let seen = 0;
    for (const [slug, entry] of Object.entries(PACKS)) {
      const pack = (await entry.load()).default;
      for (const s of pack.sections) {
        for (const [, lang, json] of s.body.matchAll(/```(apex-steps|apex-graph)\n([\s\S]*?)\n```/g)) {
          const raw = JSON.parse(json);
          seen += 1;
          if (lang === 'apex-steps') {
            const spec = parseStepsSpec(raw);
            if (!spec) { problems.push(`${slug} ${s.id}: steps rejected`); continue; }
            if (spec.title !== raw.title.trim()) problems.push(`${slug} ${s.id}: steps title cut: ${raw.title}`);
            raw.steps.forEach((st, i) => { if (spec.steps[i].title !== st.title.trim()) problems.push(`${slug} ${s.id}: step title cut`); });
          } else {
            const spec = parseGraphSpec(raw);
            if (!spec) { problems.push(`${slug} ${s.id}: graph rejected`); continue; }
            if (spec.title !== (raw.title || '').trim()) problems.push(`${slug} ${s.id}: graph title cut`);
            if ((raw.x && !Array.isArray(raw.x)) || (raw.y && !Array.isArray(raw.y))) problems.push(`${slug} ${s.id}: graph range ignored, use x: [min, max]`);
            raw.curves.forEach((c, i) => { if (spec.curves[i].label !== c.label.trim()) problems.push(`${slug} ${s.id}: curve label cut: ${c.label}`); });
            Object.entries(raw.params || {}).forEach(([name, p]) => {
              const got = spec.params.find((q) => q.name === name);
              if (!got || got.label !== p.label) problems.push(`${slug} ${s.id}: slider ${name} dropped or label cut`);
            });
          }
        }
      }
    }
    expect(problems).toEqual([]);
    expect(seen).toBeGreaterThan(30);
  });
});

describe('PV process first law', () => {
  // eslint-disable-next-line global-require
  const { processStep } = require('../components/study/PVProcess');
  it('obeys ΔU = Q + W in every process, with the right special cases', () => {
    for (const [k, x] of [['isobaric', 3.5], ['isobaric', 1.2], ['isochoric', 150], ['isothermal', 3], ['adiabatic', 1.5]]) {
      const r = processStep(k, x);
      expect(r.dU).toBeCloseTo(r.Q + r.W, 9);
    }
    expect(processStep('isobaric', 3).W).toBeCloseTo(-100, 9); // −PΔV = −100 kPa × 1 L
    expect(processStep('isochoric', 150).W).toBe(0);
    expect(processStep('isothermal', 4).dU).toBeCloseTo(0, 9);
    expect(processStep('adiabatic', 1).Q).toBeCloseTo(0, 9);
    expect(processStep('adiabatic', 1).Tratio).toBeGreaterThan(1); // compression heats
  });
});

describe('field map superposition', () => {
  // eslint-disable-next-line global-require
  const { fieldAt } = require('../components/study/FieldMap');
  it('cancels between equal like charges and adds between opposite ones', () => {
    const [ex, ey] = fieldAt(150, 100, [{ q: 1, x: 100, y: 100 }, { q: 1, x: 200, y: 100 }]);
    expect(Math.abs(ex) + Math.abs(ey)).toBeLessThan(1e-12);
    const [dx] = fieldAt(150, 100, [{ q: 1, x: 100, y: 100 }, { q: -1, x: 200, y: 100 }]);
    expect(dx).toBeCloseTo(2 / 50 ** 2, 12); // both point from + toward −, each k·q/r²
  });
  it('falls off as 1/r² from a single charge', () => {
    const [a] = fieldAt(110, 0, [{ q: 1, x: 100, y: 0 }]);
    const [b] = fieldAt(120, 0, [{ q: 1, x: 100, y: 0 }]);
    expect(a / b).toBeCloseTo(4, 9);
  });
  it('gives zero potential on a dipole\'s bisector, where the field is not zero', () => {
    // eslint-disable-next-line global-require
    const { potentialAt } = require('../components/study/FieldMap');
    const dipole = [{ q: 1, x: 100, y: 100 }, { q: -1, x: 200, y: 100 }];
    expect(potentialAt(150, 40, dipole)).toBeCloseTo(0, 12);
    expect(Math.hypot(...fieldAt(150, 40, dipole))).toBeGreaterThan(0);
    expect(potentialAt(110, 100, [{ q: 2, x: 100, y: 100 }])).toBeCloseTo(0.2, 12); // q/r
  });
  it('draws a single charge\'s equipotential as a circle of radius q/V', () => {
    // eslint-disable-next-line global-require
    const { potentialAt, contourSegments } = require('../components/study/FieldMap');
    const one = [{ q: 1, x: 150, y: 100 }];
    const grid = [];
    for (let j = 0; j <= 40; j += 1) grid.push(Array.from({ length: 61 }, (_, i) => potentialAt(i * 5, j * 5, one)));
    const segs = contourSegments(grid, 5, 1 / 40); // r = 40
    expect(segs.length).toBeGreaterThan(20);
    for (const [x1, y1] of segs) expect(Math.abs(Math.hypot(x1 - 150, y1 - 100) - 40)).toBeLessThan(1);
    expect(contourSegments(grid, 5, 10)).toEqual([]); // never that high on the grid away from r < 1
  });
});

describe('PPC explorer', () => {
  // eslint-disable-next-line global-require
  const { ppcY, opportunityCost } = require('../components/study/PPCExplorer');
  it('has constant opportunity cost when straight and increasing when bowed', () => {
    expect(opportunityCost(10, { bowed: false })).toBeCloseTo(1, 9);
    expect(opportunityCost(80, { bowed: false })).toBeCloseTo(1, 9);
    expect(opportunityCost(80, { bowed: true })).toBeGreaterThan(opportunityCost(20, { bowed: true }));
  });
  it('growth moves the intercepts out', () => {
    expect(ppcY(0, { growth: 1.2 })).toBeCloseTo(120, 9);
    expect(Number.isNaN(ppcY(110, { growth: 1 }))).toBe(true);
    expect(ppcY(110, { growth: 1.2 })).toBeGreaterThan(0);
  });
});

describe('timeline order', () => {
  // eslint-disable-next-line global-require
  const { checkOrder, startOrder } = require('../components/study/TimelineOrder');
  const ev = [{ year: 1, label: 'b' }, { year: 2, label: 'c' }, { year: 3, label: 'a' }];
  it('marks each position right or wrong', () => {
    expect(checkOrder(ev, [0, 1, 2])).toEqual([true, true, true]);
    expect(checkOrder(ev, [1, 0, 2])).toEqual([false, false, true]);
  });
  it('never starts in chronological order', () => {
    expect(startOrder(ev)).toEqual([2, 0, 1]);
    const sorted = [{ year: 1, label: 'a' }, { year: 2, label: 'b' }, { year: 3, label: 'c' }];
    expect(startOrder(sorted)).toEqual([2, 1, 0]);
  });
  it('rejects timeline events out of order', () => {
    const pack = { slug: 'x/unit-1', subject: 'x', unit: 'x', sections: [] };
    const sec = { id: '1', title: 't', summary: 's', body: 'b', revisit: 'r', minutes: 1, checkpoints: [], blocks: [{ type: 'sim', sim: 'timeline-order', props: { events: [ev[1], ev[0], ev[2]] } }] };
    expect(validatePack({ ...pack, sections: [sec] }).some((p) => p.includes('timeline'))).toBe(true);
    sec.blocks[0].props = { events: ev, title: 'In order: tap the events from earliest to latest.' };
    expect(validatePack({ ...pack, sections: [sec] }).some((p) => p.includes('title repeats'))).toBe(true);
  });
});

describe('sort buckets', () => {
  // eslint-disable-next-line global-require
  const { scoreSort } = require('../components/study/SortBuckets');
  const items = [{ label: 'a', bucket: 0 }, { label: 'b', bucket: 1 }, { label: 'c', bucket: 1 }];
  it('counts items in the right group', () => {
    expect(scoreSort(items, { 0: 0, 1: 1, 2: 1 })).toBe(3);
    expect(scoreSort(items, { 0: 1, 1: 1 })).toBe(1);
  });
  it('rejects an item pointing at a missing bucket', () => {
    const sec = { id: '1', title: 't', summary: 's', body: 'b', revisit: 'r', minutes: 1, checkpoints: [], blocks: [{ type: 'sim', sim: 'sort-buckets', props: { buckets: ['x', 'y'], items: [...items, { label: 'd', bucket: 2 }] } }] };
    expect(validatePack({ slug: 'x/unit-1', subject: 'x', unit: 'x', sections: [sec] }).some((p) => p.includes('sort'))).toBe(true);
  });
});

describe('Java labs', () => {
  // eslint-disable-next-line global-require
  const { javaOp, javaDouble } = require('../components/study/JavaArithmetic');
  // eslint-disable-next-line global-require
  const { javaSubstring } = require('../components/study/StringLab');
  it('follows Java int/double arithmetic and printing', () => {
    expect(javaOp(17, false, '/', 5, false)).toBe('3');
    expect(javaOp(17, false, '%', 5, false)).toBe('2');
    expect(javaOp(17, true, '/', 5, false)).toBe('3.4');
    expect(javaOp(20, false, '/', 4, true)).toBe('5.0');
    expect(javaOp(17, true, '%', 5, false)).toBe('2.0');
    expect(javaOp(3, false, '/', 0, false)).toBe('ArithmeticException');
    expect(javaDouble(0.1 + 0.2)).toBe('0.30000000000000004');
  });
  it('substring matches Java, including the exception cases', () => {
    expect(javaSubstring('computer', 3, 6)).toEqual({ value: 'put' });
    expect(javaSubstring('computer', 5)).toEqual({ value: 'ter' });
    expect(javaSubstring('computer', 8)).toEqual({ value: '' });
    expect(javaSubstring('computer', 2, 9).error).toBe('StringIndexOutOfBoundsException');
    expect(javaSubstring('computer', 5, 3).error).toBe('StringIndexOutOfBoundsException');
    expect(javaSubstring('computer', 9).error).toBe('StringIndexOutOfBoundsException');
  });
});

describe('password search space', () => {
  // eslint-disable-next-line global-require
  const { log10Space, crackTime } = require('../components/study/PasswordSpace');
  it('counts possibilities and converts them to time at 10^10 guesses per second', () => {
    expect(log10Space('chars', 8, 36)).toBeCloseTo(8 * Math.log10(36), 9);
    expect(log10Space('words', 4, 0)).toBeCloseTo(4 * Math.log10(7776), 9);
    expect(crackTime(log10Space('chars', 8, 36))).toBe('about 4.7 minutes');
    expect(crackTime(log10Space('words', 4, 0))).toBe('about 4.2 days');
    expect(crackTime(log10Space('chars', 4, 26))).toBe('under a second');
    expect(crackTime(log10Space('chars', 12, 94))).toBe('about 1.5 million years');
    expect(crackTime(log10Space('chars', 24, 94))).toBe('more than a thousand trillion years');
  });
});

describe('music theory sims', () => {
  // eslint-disable-next-line global-require
  const { majorScale, keySignature, TONICS } = require('../components/study/ScaleBuilder');
  // eslint-disable-next-line global-require
  const { meterType } = require('../components/study/MeterLab');
  it('spells all 15 major scales with each letter once and the right key signature', () => {
    expect(majorScale('D')).toEqual(['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯']);
    expect(majorScale('E♭')).toEqual(['E♭', 'F', 'G', 'A♭', 'B♭', 'C', 'D']);
    expect(majorScale('C♭')).toEqual(['C♭', 'D♭', 'E♭', 'F♭', 'G♭', 'A♭', 'B♭']);
    expect(majorScale('C♯')).toEqual(['C♯', 'D♯', 'E♯', 'F♯', 'G♯', 'A♯', 'B♯']);
    const counts = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F♯': 6, 'C♯': 7, F: 1, 'B♭': 2, 'E♭': 3, 'A♭': 4, 'D♭': 5, 'G♭': 6, 'C♭': 7 };
    TONICS.forEach((t) => {
      expect(new Set(majorScale(t).map((n) => n[0])).size).toBe(7);
      expect(keySignature(t).count).toBe(counts[t]);
    });
    expect(keySignature('A').list).toEqual(['F♯', 'C♯', 'G♯']);
    expect(keySignature('A♭').list).toEqual(['B♭', 'E♭', 'A♭', 'D♭']);
  });
  it('classifies time signatures as the CED does', () => {
    expect(meterType(4, 4)).toMatchObject({ kind: 'simple', grouping: 'quadruple', beats: 4, beatValue: 'quarter note', divisionValue: 'eighth note' });
    expect(meterType(6, 8)).toMatchObject({ kind: 'compound', grouping: 'duple', beats: 2, beatValue: 'dotted quarter note', divisionValue: 'eighth note' });
    expect(meterType(9, 8)).toMatchObject({ kind: 'compound', grouping: 'triple', beats: 3 });
    expect(meterType(3, 8)).toMatchObject({ kind: 'simple', grouping: 'triple', beatValue: 'eighth note' });
    expect(meterType(12, 16)).toMatchObject({ kind: 'compound', grouping: 'quadruple', beatValue: 'dotted eighth note' });
    expect(meterType(2, 16).divisionValue).toBe('thirty-second note');
  });
});

describe('Latin case lab', () => {
  // eslint-disable-next-line global-require
  const { buildSentence, NOUNS } = require('../components/study/CaseLab');
  it('keeps the meaning when the word order changes', () => {
    const verb = { la: 'videt', en: 'sees' };
    const sov = buildSentence(NOUNS[0], NOUNS[2], verb, 'SOV');
    const osv = buildSentence(NOUNS[0], NOUNS[2], verb, 'OSV');
    expect(sov.words.map((w) => w.w).join(' ')).toBe('Puella canem videt');
    expect(osv.words.map((w) => w.w).join(' ')).toBe('Canem puella videt');
    expect(sov.english).toBe(osv.english);
    expect(buildSentence(NOUNS[3], NOUNS[1], verb, 'VSO').words.map((w) => w.w).join(' ')).toBe('Videt rex puerum');
  });
});

describe('Boolean search sandbox', () => {
  // eslint-disable-next-line global-require
  const { RECORDS, matches } = require('../components/study/BooleanSearch');
  const count = (a, op, b, f) => RECORDS.filter((r) => matches(r, a, op, b, f)).length;
  it('AND narrows, OR widens, NOT excludes, filters narrow', () => {
    const and = count('sleep', 'AND', 'start');
    const or = count('sleep', 'OR', 'start');
    const only = count('sleep', 'AND', '');
    expect(and).toBeLessThanOrEqual(only);
    expect(or).toBeGreaterThanOrEqual(only);
    expect(count('sleep', 'NOT', 'start')).toBe(only - and);
    expect(count('sleep', 'OR', 'start', { peerOnly: true })).toBeLessThan(or);
    expect(count('sleep', 'OR', 'start', { since: 2015 })).toBeLessThan(or);
    expect(and).toBe(1);
  });
});

describe('incline lab', () => {
  // eslint-disable-next-line global-require
  const { inclineForces } = require('../components/study/InclineLab');
  it('holds with exactly the static friction needed, then slides with kinetic friction', () => {
    const rest = inclineForces({ deg: 20, m: 2, mus: 0.5, muk: 0.3 });
    expect(rest.slides).toBe(false);
    expect(rest.friction).toBeCloseTo(20 * Math.sin((20 * Math.PI) / 180));
    expect(rest.a).toBe(0);
    const slide = inclineForces({ deg: 30, m: 2, mus: 0.5, muk: 0.3 });
    expect(slide.slides).toBe(true); // tan 30° ≈ 0.577 > 0.5
    expect(slide.a).toBeCloseTo(10 * (0.5 - 0.3 * Math.cos(Math.PI / 6)));
    // mass never decides slipping
    expect(inclineForces({ deg: 30, m: 9, mus: 0.5, muk: 0.3 }).a).toBeCloseTo(slide.a);
    expect(inclineForces({ deg: 0, m: 5, mus: 0, muk: 0 }).slides).toBe(false);
  });
});

describe('VSEPR explorer', () => {
  // eslint-disable-next-line global-require
  const { vsepr } = require('../components/study/VSEPRExplorer');
  it('maps domains and lone pairs to shapes, angles, hybridization and polarity', () => {
    expect(vsepr(4, 2)).toMatchObject({ shape: 'bent', example: 'H₂O', hybrid: 'sp³', polar: true, bonded: 2 });
    expect(vsepr(4, 1).shape).toBe('trigonal pyramidal');
    expect(vsepr(3, 0)).toMatchObject({ angle: '120°', hybrid: 'sp²', polar: false });
    expect(vsepr(5, 3)).toMatchObject({ shape: 'linear', polar: false, hybrid: null });
    expect(vsepr(6, 2)).toMatchObject({ shape: 'square planar', polar: false });
    expect(vsepr(2, 1)).toBeUndefined();
  });
});

describe('display maths in packs', () => {
  it('keeps subscripts and powers in summaries and recaps inside $…$, not raw MP_L or b^(x)', async () => {
    const problems = [];
    for (const [slug, entry] of Object.entries(PACKS)) {
      const { default: pack } = await entry.load();
      for (const s of pack.sections) {
        for (const field of ['summary', 'revisit']) {
          const plain = String(s[field] || '').replace(/(?<!\\)\$[^$]*(?<!\\)\$/g, '');
          // Java constants (Integer.MAX_VALUE) are names, not maths.
          const raw = (plain.match(/\S*([A-Za-z]_[A-Za-z0-9{]|[A-Za-z)]\^[0-9{(-])\S*/g) || []).filter((t) => !/[A-Z]+_[A-Z]+/.test(t));
          if (raw.length) problems.push(`${slug} ${s.id} ${field}: ${raw.join(' ')}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('sits in its own paragraph, so it renders as a block, not inline', async () => {
    const problems = [];
    for (const [slug, entry] of Object.entries(PACKS)) {
      const { default: pack } = await entry.load();
      for (const s of pack.sections) {
        const lines = s.body.split('\n');
        lines.forEach((l, i) => {
          if (!/^\s*\$\$/.test(l)) return;
          if (i > 0 && lines[i - 1].trim() && !/^\s*#/.test(lines[i - 1])) problems.push(`${slug} ${s.id}: $$ glued to the line before`);
          if (/\$\$\s*$/.test(l.trim().slice(2)) && i + 1 < lines.length && lines[i + 1].trim()) problems.push(`${slug} ${s.id}: $$ glued to the line after`);
        });
        for (const m of s.body.matchAll(/(?<!\\)\$[^$\n]+(?<!\\)\$/g)) if (m[0].includes('·')) problems.push(`${slug} ${s.id}: middle dot inside maths renders red`);
        for (const row of lines.filter((l) => l.trim().startsWith('|'))) {
          for (const m of row.matchAll(/(?<!\\)\$[^$]+(?<!\\)\$/g)) if (m[0].includes('|')) problems.push(`${slug} ${s.id}: | inside maths splits a table cell; use \\lvert \\rvert`);
        }
      }
    }
    expect(problems).toEqual([]);
  });
});

describe('probability sims', () => {
  // eslint-disable-next-line global-require
  const { simulate, runningProportions } = require('../components/study/LargeNumbersLab');
  // eslint-disable-next-line global-require
  const { POPULATIONS, popStats, sampleMeans } = require('../components/study/CLTLab');
  // Deterministic generator so the checks don't flake.
  const lcg = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  it('running proportions settle near p', () => {
    expect(runningProportions([true, false, true, true])).toEqual([1, 0.5, 2 / 3, 0.75]);
    const props = runningProportions(simulate(0.3, 5000, lcg(7)));
    expect(Math.abs(props[4999] - 0.3)).toBeLessThan(0.03);
  });
  it('sample means center on mu and spread like sigma over root n', () => {
    const { mu, sigma } = popStats(POPULATIONS.Uniform);
    expect(mu).toBeCloseTo(4.5);
    expect(sigma).toBeCloseTo(Math.sqrt(8.25));
    const means = sampleMeans(POPULATIONS['Right-skewed'], 30, 4000, lcg(3));
    const s = popStats(POPULATIONS['Right-skewed']);
    const m = means.reduce((a, b) => a + b, 0) / means.length;
    const sd = Math.sqrt(means.reduce((a, b) => a + (b - m) ** 2, 0) / (means.length - 1));
    expect(Math.abs(m - s.mu)).toBeLessThan(0.05);
    expect(sd / (s.sigma / Math.sqrt(30))).toBeGreaterThan(0.9);
    expect(sd / (s.sigma / Math.sqrt(30))).toBeLessThan(1.1);
  });
});

describe('population pyramid lab', () => {
  // eslint-disable-next-line global-require
  const { stablePopulation } = require('../components/study/PopulationPyramidLab');
  it('moves through the demographic transition as births fall and lives lengthen', () => {
    const s1 = stablePopulation(36, 30);
    expect(s1.stage).toBe(1);
    expect(Math.abs(s1.nir)).toBeLessThan(0.5);
    const s2 = stablePopulation(40, 60);
    expect(s2.stage).toBe(2);
    expect(s2.doubling).toBeCloseTo(70 / s2.nir);
    expect(stablePopulation(22, 75).stage).toBe(3);
    expect(stablePopulation(12, 82).stage).toBe(4);
    const s5 = stablePopulation(8, 84);
    expect(s5.stage).toBe(5);
    expect(s5.old).toBeGreaterThan(s2.old);
    expect(s5.young).toBeLessThan(s2.young);
    // crude death rate is births minus growth, per 1,000
    expect(s2.cdr).toBeCloseTo(40 - s2.r * 1000);
    expect(s2.share.reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });
});

describe('labor market lab', () => {
  // eslint-disable-next-line global-require
  const { laborStats } = require('../components/study/LaborMarketLab');
  it('computes the unemployment and participation rates and the discouraged-worker effect', () => {
    const base = laborStats({ employed: 120, unemployed: 8, notInLaborForce: 72 });
    expect(base.unemploymentRate).toBeCloseTo(6.25);
    expect(base.participationRate).toBeCloseTo(64);
    const discouraged = laborStats({ employed: 120, unemployed: 7, notInLaborForce: 73 });
    expect(discouraged.unemploymentRate).toBeLessThan(base.unemploymentRate);
    expect(discouraged.participationRate).toBeLessThan(base.participationRate);
    expect(laborStats({ employed: 0, unemployed: 0, notInLaborForce: 0 }).unemploymentRate).toBe(0);
  });
});

describe('dollar signs in packs', () => {
  // A lone "$" (currency) is auto-closed as maths by the renderer, turning the rest
  // of the paragraph into italic run-together text. Currency must be written "\\$".
  const texts = (pack) => pack.sections.flatMap((sec) => [
    sec.title, sec.summary, sec.body, sec.revisit,
    ...[sec.precheck, ...sec.checkpoints].flatMap((q) => [q.question, ...q.choices, ...q.explanations]),
    ...(sec.blocks || []).flatMap((b) => (b.cards || []).flatMap((c) => [c.front, c.back])),
  ].map((t) => [sec.id, t]));
  it('every $ is paired and no maths span swallows prose', async () => {
    const problems = [];
    for (const [slug, entry] of Object.entries(PACKS)) {
      const pack = (await entry.load()).default;
      for (const [id, text] of texts(pack)) {
        // Widget JSON (apex-steps/graph) is checked as its own strings below.
        const parts = [String(text || '').replace(/```[\s\S]*?```/g, '')];
        for (const m of String(text || '').matchAll(/```apex-\w+\n([\s\S]*?)\n```/g)) {
          const spec = JSON.parse(m[1]);
          parts.push(spec.title || '', spec.answer || '', ...(spec.steps || []).flatMap((st) => [st.title, st.body]));
        }
        for (const part of parts) {
          for (const para of part.split('\n\n')) {
            const bare = para.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\\\$/g, '');
            const singles = (bare.match(/\$/g) || []).length;
            if (singles % 2) problems.push(`${slug} ${id}: unpaired $ in "${para.slice(0, 70)}"`);
            for (const [, math] of bare.matchAll(/\$([^$]+)\$/g)) {
              const words = math.replace(/\\text\{[^}]*\}/g, '').match(/\b[a-z]{3,}\b(?:\s+\b[a-z]{3,}\b){1,}/i);
              if (words && !/\\[a-z]/i.test(words[0])) problems.push(`${slug} ${id}: prose inside maths: "$${math.slice(0, 50)}$"`);
            }
          }
        }
      }
    }
    expect(problems).toEqual([]);
  });
});

describe('market lab', () => {
  // eslint-disable-next-line global-require
  const { market } = require('../components/study/MarketLab');
  const base = { a: 100, b: 1, c: 10, d: 1 };
  it('finds equilibrium and splits surplus', () => {
    const m = market(base);
    expect([m.qStar, m.pStar, m.cs, m.ps, m.dwl]).toEqual([45, 55, 1012.5, 1012.5, 0]);
  });
  it('prices a per-unit tax: revenue, deadweight loss and incidence', () => {
    const m = market({ ...base, policy: 'tax', level: 20 });
    expect([m.q, m.pBuyers, m.pSellers, m.revenue, m.cs, m.ps, m.dwl, m.buyerShare]).toEqual([35, 65, 45, 700, 612.5, 612.5, 100, 0.5]);
    // Flatter (more elastic) demand: buyers bear less of the tax.
    expect(market({ a: 100, b: 0.5, c: 10, d: 2, policy: 'tax', level: 20 }).buyerShare).toBeCloseTo(0.2);
  });
  it('handles binding and non-binding ceilings and floors', () => {
    const c = market({ ...base, policy: 'ceiling', level: 40 });
    expect([c.q, c.shortage, c.cs, c.ps, c.dwl]).toEqual([30, 30, 1350, 450, 225]);
    const f = market({ ...base, policy: 'floor', level: 70 });
    expect([f.q, f.surplus, f.cs, f.ps, f.dwl]).toEqual([30, 30, 450, 1350, 225]);
    expect(market({ ...base, policy: 'ceiling', level: 60 }).binding).toBe(false);
    expect(market({ ...base, policy: 'floor', level: 50 }).dwl).toBe(0);
  });
});

describe('firm lab', () => {
  const { firm } = require('../components/study/FirmLab');
  it('produces where P = MC and computes profit from TR and TC', () => {
    const f = firm({ price: 60 });
    expect(f.q).toBeCloseTo(8);
    expect(f.totalCost).toBeCloseTo(322); // 98 fixed + 224 variable
    expect(f.profit).toBeCloseTo(158);
    expect(f.decision).toBe('profit');
  });
  it('finds the shutdown (min AVC) and break-even (min ATC) prices', () => {
    const f = firm({ price: 60 });
    expect(f.shutdownPrice).toBe(24);
    expect(f.breakEvenPrice).toBeCloseTo(39);
    expect(f.qBreakEven).toBeCloseTo(7);
    expect(firm({ price: 39 }).decision).toBe('normal');
    const f100 = firm({ price: 0, fixed: 100 });
    expect(firm({ price: f100.breakEvenPrice, fixed: 100 }).decision).toBe('normal');
    expect(firm({ price: Math.round(f100.breakEvenPrice * 100) / 100, fixed: 100 }).decision).toBe('normal');
  });
  it('keeps producing at a loss above AVC, and shuts down below it', () => {
    const loss = firm({ price: 30 });
    expect(loss.decision).toBe('loss');
    expect(loss.profit).toBeGreaterThan(-98); // smaller loss than shutting down
    expect(firm({ price: 24 }).decision).toBe('shutdown-point');
    const off = firm({ price: 20 });
    expect(off).toMatchObject({ q: 0, decision: 'shutdown', profit: -98 });
  });
  it('fixed cost moves ATC but not output or the shutdown price; input prices move both', () => {
    expect(firm({ price: 60, fixed: 0 }).q).toBeCloseTo(firm({ price: 60, fixed: 200 }).q);
    expect(firm({ price: 60, fixed: 0 }).shutdownPrice).toBe(24);
    const dear = firm({ price: 60, w: 1.5 });
    expect(dear.q).toBeLessThan(8);
    expect(dear.shutdownPrice).toBeCloseTo(36);
  });
});

describe('unit circle and polar labs', () => {
  const { unitCircleAt } = require('../components/study/UnitCircleLab');
  const { polarAt, piLabel } = require('../components/study/PolarLab');
  it('gives exact values with the right signs in every quadrant', () => {
    expect(unitCircleAt(150)).toMatchObject({ rad: '5π/6', ref: 30, quadrant: 2, exact: { cos: '−√3/2', sin: '1/2', tan: '−√3/3' } });
    expect(unitCircleAt(225).exact).toEqual({ cos: '−√2/2', sin: '−√2/2', tan: '1' });
    expect(unitCircleAt(300).exact).toEqual({ cos: '1/2', sin: '−√3/2', tan: '−√3' });
    expect(unitCircleAt(270)).toMatchObject({ quadrant: null, tan: null, exact: { cos: '0', sin: '−1', tan: null } });
    expect(unitCircleAt(180).exact).toEqual({ cos: '−1', sin: '0', tan: '0' });
  });
  it('says whether a polar point moves toward or away from the origin', () => {
    const loop = { a: 1, b: 2, k: 1 };
    expect(polarAt(loop, Math.PI)).toMatchObject({ trend: 'farthest' }); // r = −1: the inner loop's tip, farthest out on the loop
    expect(polarAt(loop, (3 * Math.PI) / 4).trend).toBe('away'); // r < 0 and decreasing
    expect(polarAt(loop, (2 * Math.PI) / 3).trend).toBe('origin');
    expect(polarAt(loop, 0).trend).toBe('farthest'); // r = 3
    expect(polarAt({ a: 0, b: 3, k: 2 }, Math.PI / 8).trend).toBe('toward');
    expect(polarAt({ a: 0, b: 3, k: 2 }, Math.PI / 8).r).toBeCloseTo(3 * Math.SQRT1_2);
    expect([piLabel(0), piLabel(8), piLabel(24), piLabel(18), piLabel(48)]).toEqual(['0', 'π/3', 'π', '3π/4', '2π']);
  });
});

describe('labor lab', () => {
  const { laborMarket } = require('../components/study/LaborLab');
  it('a competitive firm hires while MRP = P x MP is at least the wage', () => {
    expect(laborMarket({ price: 4, wage: 18 })).toMatchObject({ l: 6, wagePaid: 18, tp: 45, revenue: 180, laborCost: 108 });
    expect(laborMarket({ price: 4, wage: 60 })).toMatchObject({ l: 0, wagePaid: null, laborCost: 0 });
  });
  it('a higher output price or productivity shifts labor demand right', () => {
    expect(laborMarket({ price: 5, wage: 18 }).l).toBe(7);
    expect(laborMarket({ price: 4, productivity: 1.5, wage: 18 }).l).toBe(8);
  });
  it('a monopsony hires fewer workers at a lower wage than a competitive labor market', () => {
    const m = laborMarket({ price: 4, mode: 'monopsony' });
    expect(m.rows.map((r) => r.mfc)).toEqual([6, 10, 14, 18, 22, 26, 30, 34]);
    expect(m).toMatchObject({ l: 5, wagePaid: 14, competitive: { l: 6, wage: 16 } });
    expect(m.rows[4].mfc).toBeGreaterThan(m.wagePaid);
    expect(laborMarket({ price: 0.5, mode: 'monopsony' })).toMatchObject({ l: 0, competitive: { l: 0, wage: null } });
  });
});

describe('market power and game labs', () => {
  const { marketPower, longRunDemand } = require('../components/study/MonopolyLab');
  const { analyzeGame } = require('../components/study/GameLab');
  it('a monopoly sets MR = MC, charges more than MC, and leaves deadweight loss', () => {
    const m = marketPower({ a: 120, b: 8 });
    expect(m.q).toBeCloseTo(6);
    expect(m.price).toBeCloseTo(72);
    expect(m.mcAtQ).toBeCloseTo(24);
    expect(m.profit).toBeCloseTo(190);
    expect(m.cs).toBeCloseTo(144);
    expect(m.dwl).toBeGreaterThan(0);
    expect(m.q).toBeLessThan(m.qEff);
  });
  it('perfect price discrimination produces the efficient output with no consumer surplus or DWL', () => {
    const m = marketPower({ a: 120, b: 8 });
    const p = marketPower({ a: 120, b: 8, mode: 'perfect' });
    expect(p.q).toBeCloseTo(m.qEff);
    expect(p).toMatchObject({ cs: 0, dwl: 0 });
    expect(p.ps).toBeCloseTo(m.tsMax);
    expect(p.profit).toBeGreaterThan(m.profit);
  });
  it('fixed cost changes profit but not output; low demand shuts the firm down', () => {
    expect(marketPower({ a: 120, b: 8, fixed: 0 }).q).toBeCloseTo(6);
    expect(marketPower({ a: 120, b: 8, fixed: 0 }).profit).toBeCloseTo(288);
    expect(marketPower({ a: 40, b: 14 })).toMatchObject({ q: 0, shutdown: true, profit: -98, qEff: 0, dwl: 0 });
  });
  it('long-run monopolistic competition: zero profit, P = ATC > MC, excess capacity', () => {
    const m = marketPower({ a: longRunDemand(6), b: 6 });
    expect(m.profit).toBeCloseTo(0, 3);
    expect(m.price).toBeCloseTo(m.atcAtQ, 3);
    expect(m.price).toBeGreaterThan(m.mcAtQ);
    expect(m.q).toBeLessThan(7);
  });
  it('finds dominant strategies, Nash equilibria and the switching incentive', () => {
    const cartel = analyzeGame([[[8, 8], [2, 10]], [[10, 2], [4, 4]]]);
    expect(cartel).toMatchObject({ rowDom: 1, colDom: 1, nash: [[1, 1]], joint: [0, 0], rowSwitch: 2 });
    expect(analyzeGame([[[4, 2], [6, 5]], [[3, 6], [5, 4]]])).toMatchObject({ rowDom: 0, colDom: null, nash: [[0, 1]] });
    expect(analyzeGame([[[5, 5], [0, 0]], [[0, 0], [3, 3]]]).nash).toEqual([[0, 0], [1, 1]]);
    expect(analyzeGame([[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]]).nash).toEqual([]);
    expect(analyzeGame([[[3, 3], [3, 1]], [[1, 3], [3, 1]]]).rowDom).toBeNull(); // a tie is not strictly dominant
  });
});

describe('CSA unit 2 labs', () => {
  // eslint-disable-next-line global-require
  const { traceLoop, DEFAULTS } = require('../components/study/LoopTracer');
  // eslint-disable-next-line global-require
  const { evalBool, truthTable, shortCircuit, EXPRESSIONS } = require('../components/study/BooleanLab');
  const p = (o) => ({ ...DEFAULTS, ...o });
  it('traces for loops: checks = runs + 1, off-by-one, infinite loops', () => {
    const a = traceLoop('for', p({ start: 0, end: 5, op: '<', update: 'i++' }));
    expect([a.output, a.checks, a.runs, a.infinite]).toEqual(['0 1 2 3 4', 6, 5, false]);
    expect(traceLoop('for', p({ op: '<=' })).output).toBe('0 1 2 3 4 5');
    expect(traceLoop('for', p({ start: 1, end: 10, update: 'i += 3' })).output).toBe('1 4 7');
    const none = traceLoop('for', p({ start: 6, end: 5 }));
    expect([none.checks, none.runs, none.output]).toEqual([1, 0, '']);
    expect(traceLoop('for', p({ update: 'i--' })).infinite).toBe(true);
  });
  it('traces the digit sum, string reversal and nested loops', () => {
    const d = traceLoop('digits', p({ n: 4071 }));
    expect(d.rows.map((r) => r.cells)).toEqual([[4071, 0, 'true'], [407, 1, 'true'], [40, 8, 'true'], [4, 8, 'true'], [0, 12, 'false']]);
    expect(d.output).toBe('12');
    expect(traceLoop('digits', p({ n: 0 })).runs).toBe(0);
    const r = traceLoop('reverse', p({ s: 'stressed' }));
    expect([r.output, r.checks]).toEqual(['desserts', 9]);
    expect(traceLoop('nested', p({ rows: 4, inner: 'r' })).stars).toBe(10);
    expect(traceLoop('nested', p({ rows: 4, inner: 'n' })).stars).toBe(16);
    expect(traceLoop('nested', p({ rows: 3, inner: 'r' })).output).toBe('*\n**\n***');
  });
  it('evaluates Boolean expressions with Java precedence and finds equivalences', () => {
    expect(evalBool('a || b && c', { a: true, b: false, c: false })).toBe(true);
    expect(evalBool('(a || b) && c', { a: true, b: false, c: false })).toBe(false);
    expect(truthTable('!(a && b)', '!a || !b').equivalent).toBe(true);
    expect(truthTable('!(a || b)', '!a && !b').equivalent).toBe(true);
    expect(truthTable('a && !b', '!(!a || b)').equivalent).toBe(true);
    const wrong = truthTable('!(a && b)', '!a && !b');
    expect([wrong.equivalent, wrong.rows.filter((x) => !x.same).length]).toEqual([false, 2]);
    const prec = truthTable('a || b && c', '(a || b) && c');
    expect([prec.vars, prec.rows.filter((x) => !x.same).length]).toEqual([['a', 'b', 'c'], 2]);
    expect(truthTable('a || b && c', 'a || (b && c)').equivalent).toBe(true);
    expect(new Set(EXPRESSIONS).size).toBe(EXPRESSIONS.length);
  });
  it('short-circuits int division', () => {
    expect(shortCircuit(0)).toEqual({ safe: { value: 'false', skipped: true }, swapped: { value: 'ArithmeticException', skipped: false } });
    expect(shortCircuit(3).safe.value).toBe('true'); // 10 / 3 is 3
    expect(shortCircuit(4).safe.value).toBe('false'); // 10 / 4 is 2
    expect(shortCircuit(-2).safe.value).toBe('false');
  });
});

describe('CSP big idea 2 labs', () => {
  const { toBits, bitsNeeded, addOne, asChar, placeValues } = require('../components/study/BinaryLab');
  const { sampleWave } = require('../components/study/SamplingLab');
  const { compress, roundShade, IMAGES } = require('../components/study/CompressionLab');
  const { analyze, cleanSnack, SURVEY } = require('../components/study/DataLab');

  it('converts and overflows with a fixed number of bits', () => {
    expect(placeValues(8)).toEqual([128, 64, 32, 16, 8, 4, 2, 1]);
    expect(toBits(65, 8)).toEqual([0, 1, 0, 0, 0, 0, 0, 1]);
    expect(toBits(45, 8).join('')).toBe('00101101');
    expect([bitsNeeded(0), bitsNeeded(255), bitsNeeded(256)]).toEqual([1, 8, 9]);
    expect(addOne(255, 8)).toEqual({ value: 0, overflow: true });
    expect(addOne(15, 4)).toEqual({ value: 0, overflow: true });
    expect(addOne(14, 4)).toEqual({ value: 15, overflow: false });
    expect([asChar(65), asChar(126), asChar(31), asChar(200)]).toEqual(['A', '~', null, null]);
  });

  it('sampling: more samples and bits cost more bits and track the wave closer', () => {
    const coarse = sampleWave(2, 1);
    const mid = sampleWave(8, 3);
    const fine = sampleWave(40, 6);
    expect([coarse.totalBits, mid.totalBits, fine.totalBits]).toEqual([2, 24, 240]);
    expect(mid.levels).toBe(8);
    expect(fine.errorPct).toBeLessThan(mid.errorPct);
    expect(mid.errorPct).toBeLessThan(coarse.errorPct);
  });

  it('run-length encoding is lossless, can grow, and lossy rounding makes longer runs', () => {
    const land = compress(IMAGES.landscape.pixels, 256);
    expect(land.runs.length).toBe(9);
    expect([land.originalBits, land.compressedBits, land.changed]).toEqual([256, 144, 0]);
    expect(land.decoded).toEqual(IMAGES.landscape.pixels);
    const noise = compress(IMAGES.static.pixels, 256);
    expect(noise.compressedBits).toBe(512);
    expect(roundShade(214, 4)).toBe(255);
    expect(roundShade(96, 4)).toBe(85);
    const lossy = compress(IMAGES.landscape.pixels, 4);
    expect(lossy.runs).toEqual([[12, 255], [4, 170], [16, 85]]);
    expect([lossy.compressedBits, lossy.changed]).toEqual([48, 32]);
  });

it('search-lab and efficiency-lab count checks and steps', () => {
  const { makeList, searchBoth } = require('../components/study/SearchLab');
  const { duration } = require('../components/study/EfficiencyLab');
  for (let n = 1; n <= 31; n += 1) {
    const list = makeList(n);
    expect(list).toEqual([...new Set(list)].sort((a, b) => a - b));
    expect([...makeList(n, false)].sort((a, b) => a - b)).toEqual(list);
    const runs = [...list, 1].map((v) => searchBoth(list, v));
    expect(Math.max(...runs.map((r) => r.binary.length))).toBe(Math.floor(Math.log2(n)) + 1);
    runs.forEach((r) => expect(r.binaryFound).toBe(r.linearFound));
  }
  const mixed = makeList(15, false);
  expect(mixed.filter((v) => !searchBoth(mixed, v).binaryFound).length).toBeGreaterThan(3); // needs sorted data
  expect([duration(100), duration(2 ** 20), duration(2 ** 50), duration(2 ** 100)]).toEqual(['100 microseconds', '1 second', '36 years', 'longer than the age of the universe']);
});

it('argument-lab scores a plan by the exam rubric', () => {
  const { scoreEssay } = require('../components/study/ArgumentLab');
  const plan = (o) => { const { a, b } = scoreEssay({ thesis: 2, order: [0, 1, 2], evidence: 2, commentary: 2, ...o }); return [a, b]; };
  expect(plan()).toEqual([1, 4]);
  expect(plan({ commentary: 1 })).toEqual([1, 3]);
  expect(plan({ evidence: 1 })).toEqual([1, 2]);
  expect(plan({ order: [2, 1, 0] })).toEqual([1, 2]);
  expect(plan({ order: [0, 1, 3] })).toEqual([1, 2]);
  expect(plan({ commentary: 0 })).toEqual([1, 1]);
  expect(plan({ thesis: 1 })).toEqual([0, 3]); // no interpretation of the whole work
  expect(plan({ order: [] })).toEqual([1, 0]);
});

  it('cleaning, dropping bad rows and filtering change the chart and the average', () => {
    expect(cleanSnack('  chips ')).toBe('Chips');
    expect(cleanSnack('Choc. chip cookie')).toBe('Chocolate chip cookie');
    const raw = analyze(SURVEY, { clean: false, dropBad: false, grade: 'all' });
    expect(raw.bars.length).toBe(11);
    expect(raw.avgSleep).toBe(9.1);
    expect([raw.incomplete, raw.invalid]).toEqual([2, 1]);
    const tidy = analyze(SURVEY, { clean: true, dropBad: true, grade: 'all' });
    expect(tidy.bars).toEqual([
      { label: 'Chips', count: 3 }, { label: 'Chocolate chip cookie', count: 2 },
      { label: 'Fruit', count: 2 }, { label: 'Pretzels', count: 2 },
    ]);
    expect([tidy.used, tidy.total, tidy.avgSleep]).toEqual([9, 12, 7]);
    const ninth = analyze(SURVEY, { clean: true, dropBad: false, grade: 9 });
    expect(ninth.bars).toEqual([{ label: 'Chips', count: 2 }, { label: 'Fruit', count: 1 }]);
    expect(ninth.avgSleep).toBe(15);
  });
});

describe('English Lit unit 2 labs', () => {
  const { analyze, PRESETS, WORDS } = require('../components/study/LineBreakLab');
  const { POEMS, judge } = require('../components/study/ShiftFinder');

  test("line-break lab lays out Williams's poem as four 3+1 stanzas", () => {
    const a = analyze(PRESETS.williams.breaks);
    expect(a.lineCount).toBe(8);
    expect(a.stanzaCount).toBe(4);
    expect(a.shape).toBe('3+1 | 3+1 | 3+1 | 3+1');
    expect(a.endWords).toEqual(['depends', 'upon', 'wheel', 'barrow', 'rain', 'water', 'white', 'chickens']);
    expect(a.oneWordLines).toEqual(['upon', 'barrow', 'water', 'chickens']);
    expect(a.split).toEqual(['wheelbarrow', 'rainwater']);
    expect(a.stanzas.flat(2)).toEqual(WORDS);
  });

  test('line-break lab: prose and one-word-per-line presets', () => {
    const p = analyze(PRESETS.prose.breaks);
    expect([p.lineCount, p.stanzaCount, p.split.length]).toEqual([1, 1, 0]);
    const s = analyze(PRESETS.single.breaks);
    expect([s.lineCount, s.stanzaCount, s.oneWordLines.length]).toEqual([16, 1, 16]);
  });

  test('shift finder judges the turn, the decoys and other lines', () => {
    expect(POEMS.s18.lines).toHaveLength(14);
    expect(POEMS.s130.lines).toHaveLength(14);
    expect(POEMS.s18.lines[POEMS.s18.shift]).toMatch(/^But thy eternal summer/);
    expect(POEMS.s130.lines[POEMS.s130.shift]).toMatch(/^And yet/);
    expect(judge(POEMS.s18, 8)).toBe('shift');
    expect(judge(POEMS.s18, 12)).toBe('near');
    expect(judge(POEMS.s18, 0)).toBe('none');
    expect(judge(POEMS.s130, 5)).toBe('near');
    expect(POEMS.s130.lines[5]).toMatch(/^But/);
    expect(POEMS.s130.lines[8]).toMatch(/yet/);
  });
});

describe('English Lang unit 2 labs', () => {
  const { assess, CLAIMS, EVIDENCE } = require('../components/study/EvidenceLab');
  const { scorePitch, LINES, AUDIENCES } = require('../components/study/AudienceLab');
  const all = EVIDENCE.map((e) => e.id);

  test('evidence lab: support grows with the claim, and the biggest claim cannot be carried', () => {
    expect(CLAIMS.map((c) => c.need)).toEqual([2, 4, 5, 6]);
    expect(assess(1, ['survey', 'count'])).toMatchObject({ support: 4, sufficient: true, offTopic: [] });
    expect(assess(1, ['maya'])).toMatchObject({ support: 1, sufficient: false });
    expect(assess(0, ['survey', 'trivia']).offTopic).toEqual(['trivia']);
    expect(assess(0, ['survey', 'trivia']).verdict).toMatch(/one piece doesn't support/);
    const big = assess(3, all);
    expect([big.support, big.max, big.sufficient]).toEqual([5, 5, false]);
    expect(big.verdict).toMatch(/Narrow the claim/);
    expect(assess(2, all).sufficient).toBe(true);
  });

  test('audience lab: the main worry, insults and maxima per audience', () => {
    expect(Object.keys(AUDIENCES).map((a) => scorePitch(a, []).max)).toEqual([7, 7, 4]);
    expect(scorePitch('council', ['cost', 'safe', 'president'])).toMatchObject({ score: 7, worryMet: true, hurts: [] });
    expect(scorePitch('council', ['safe', 'president']).verdict).toMatch(/costs too much/);
    expect(scorePitch('students', ['wifi', 'phones']).hurts).toEqual(['phones']);
    expect(scorePitch('students', ['wifi', 'president']).verdict).toMatch(/Strong pitch/);
    for (const a of Object.keys(AUDIENCES)) expect(LINES.some((l) => l.id === AUDIENCES[a].main)).toBe(true);
  });
});

describe('English Lang unit 3 lab', () => {
  const { scoreParagraph, EVIDENCE } = require('../components/study/ParagraphBuilder');
  test('paragraph builder: only strong, attributed, explained evidence earns a 4', () => {
    expect(scoreParagraph(0, 0, 2)).toMatchObject({ score: 4, notes: [] });
    expect(scoreParagraph(0, 2, 2).score).toBe(3);
    expect(scoreParagraph(1, 0, 2).score).toBe(3);
    expect(scoreParagraph(0, 0, 1).score).toBe(2);
    expect(scoreParagraph(0, 0, 0).score).toBe(1);
    for (let i = 0; i < 3; i++) for (let c = 0; c < 3; c++) expect(scoreParagraph(2, i, c).score).toBe(1);
    expect(scoreParagraph(0, 1, 1).notes.join(' ')).toMatch(/no attribution.*repeats the evidence/);
    for (const e of EVIDENCE) expect([e.intro.length, e.commentary.length]).toEqual([3, 3]);
  });
});

describe('English Lang unit 4 lab', () => {
  const { scoreFrame, OPENINGS, CLOSINGS, SITUATIONS } = require('../components/study/FrameBuilder');
  test('frame builder: fit depends on the situation, and returning needs something to return to', () => {
    expect(scoreFrame(0, 1, 0).score).toBe(4); // council: context + call to action
    expect(scoreFrame(1, 1, 0).score).toBe(3); // same frame, op-ed readers
    expect(scoreFrame(2, 2, 2)).toMatchObject({ openFit: 0, closeFit: 2 }); // scenario scares neighbors
    expect(scoreFrame(2, 2, 3).closeFit).toBe(0); // and returning to it repeats the mistake
    expect(scoreFrame(1, 0, 3)).toMatchObject({ score: 4, closingText: expect.stringMatching(/Ana/) });
    expect(scoreFrame(1, 4, 3).score).toBe(0);
    expect(scoreFrame(0, 4, 5).level).toMatch(/Neither/);
    expect(scoreFrame(1, 1, 4).level).toMatch(/generic/);
    for (const o of OPENINGS) expect([o.fit.length, o.why.length]).toEqual([3, 3]);
    for (const c of CLOSINGS.filter((x) => x.fit)) expect(c.fit.length).toBe(SITUATIONS.length);
  });
});

describe('English Lang unit 5 labs', () => {
  test('transition lab: a transition must name the true relationship', () => {
    const { scoreTransitions, GAPS, OPTIONS } = require('../components/study/TransitionLab');
    expect(scoreTransitions([0, 0, 0, 0])).toMatchObject({ score: 3, misleads: 1 }); // unsignalled concession misleads
    expect(scoreTransitions([1, 2, 3, 4])).toMatchObject({ score: 8, misleads: 0, level: expect.stringMatching(/Every link/) });
    expect(scoreTransitions([3, 2, 3, 4])).toMatchObject({ score: 6, misleads: 1 }); // "However" before supporting evidence
    expect(scoreTransitions([1, 2, 3, 3])).toMatchObject({ score: 7, level: expect.stringMatching(/half right/) });
    expect(scoreTransitions([1, 0, 0, 0]).text[1]).toMatch(/^For example, the city's/);
    expect(scoreTransitions([0, 0, 0, 0]).text[1]).toMatch(/^The city's/);
    for (const g of GAPS) {
      expect(g.options).toHaveLength(OPTIONS.length);
      expect(g.options.filter(([grade]) => grade === 2)).toHaveLength(1);
    }
  });
  test('connotation lab: same denotation, tone depends on the writer', () => {
    const { scoreWords, sentence } = require('../components/study/ConnotationLab');
    expect(scoreWords(0, 0, [1, 1, 1]).score).toBe(4); // neutral report
    expect(scoreWords(1, 0, [0, 0, 0])).toMatchObject({ score: 4, lean: 1 });
    expect(scoreWords(0, 1, [2, 1, 0])).toMatchObject({ score: 1, mixed: true, level: expect.stringMatching(/Mixed/) });
    expect(scoreWords(2, 2, [2, 2, 2])).toMatchObject({ score: 3, level: expect.stringMatching(/number/) });
    expect(scoreWords(1, 0, [1, 1, 1])).toMatchObject({ score: 1, mixed: false, level: expect.stringMatching(/tone is off/) });
    expect(sentence(0, [0, 0, 0])).toBe('Forty students came to Tuesday\'s school board meeting as a delegation, urging a later start time and giving heartfelt speeches for two hours.');
  });
});

describe('government-builder', () => {
  const { evaluate, POWERS, PROBLEMS, FEARS, PRESETS } = require('../components/study/GovernmentBuilder');
  const all = POWERS.map((p) => p.id);

  it('the Articles solve nothing and raise no objections', () => {
    const r = evaluate([], false);
    expect(r.n).toBe(0);
    expect(r.fears).toEqual([]);
    expect(r.level).toMatch(/Articles/);
  });

  it('the 1787 Constitution solves every crisis but lacks a bill of rights', () => {
    const r = evaluate(all, false);
    expect(r.n).toBe(PROBLEMS.length);
    expect(r.fears).toHaveLength(FEARS.length + 1);
    expect(r.level).toMatch(/1787/);
  });

  it('the Bill of Rights removes only the rights objection', () => {
    const r = evaluate(all, true);
    expect(r.fears).toHaveLength(FEARS.length);
    expect(r.level).toMatch(/1791/);
  });

  it('Shays\' Rebellion needs both an army and an executive', () => {
    const shays = PROBLEMS.findIndex((p) => /Shays/.test(p.label));
    expect(evaluate(['army'], false).solved[shays]).toBe(false);
    expect(evaluate(['army', 'executive'], false).solved[shays]).toBe(true);
    expect(evaluate(['tax'], false).level).toMatch(/partial/);
  });

  it('every problem and fear names a real power, and presets match', () => {
    for (const p of PROBLEMS) expect(p.needs.every((id) => all.includes(id))).toBe(true);
    for (const f of FEARS) expect(all).toContain(f.power);
    expect(PRESETS.map((p) => evaluate(p.on, p.rights).n)).toEqual([0, 6, 6]);
  });
});

describe('AP Bio unit 3 labs', () => {
  const { enzymeRate, tempFactor } = require('../components/study/EnzymeLab');
  const { mitoState } = require('../components/study/ChemiosmosisLab');

  it('enzyme rates match the model', () => {
    expect(enzymeRate({ substrate: 10 }).rate).toBe(83);
    expect(enzymeRate({ substrate: 10, inhibitor: 'competitive' }).rate).toBe(56);
    expect(enzymeRate({ substrate: 40, inhibitor: 'competitive' }).rate).toBe(83);
    expect(enzymeRate({ substrate: 40, inhibitor: 'noncompetitive' }).rate).toBe(38);
    expect(enzymeRate({ substrate: 10, temp: 45 }).rate).toBe(31);
    expect(enzymeRate({ substrate: 10, temp: 27 }).rate).toBe(42);
    expect(enzymeRate({ substrate: 10, ph: 5 }).rate).toBe(14);
    expect(enzymeRate({ substrate: 0 }).rate).toBe(0);
  });

  it('enzyme notes name denaturation, saturation and the inhibitor', () => {
    expect(enzymeRate({ temp: 65 }).notes[0]).toMatch(/Denatured by heat/);
    expect(enzymeRate({ temp: 70, substrate: 40 }).notes.join(' ')).not.toMatch(/Saturated/);
    expect(enzymeRate({ enzyme: 'pepsin', ph: 7 }).notes[1]).toMatch(/Denatured by pH/);
    expect(enzymeRate({ enzyme: 'pepsin', ph: 2, substrate: 40 }).notes.join(' ')).toMatch(/Saturated/);
    expect(enzymeRate({ inhibitor: 'noncompetitive' }).notes.join(' ')).toMatch(/allosteric/);
    expect(tempFactor(37)).toBe(1);
  });

  it('chemiosmosis follows the classic experiments', () => {
    expect(mitoState({})).toMatchObject({ flow: 100, gradient: 70, atp: 100, heat: 15 });
    expect(mitoState({ oxygen: false })).toMatchObject({ flow: 0, gradient: 5, atp: 7 });
    expect(mitoState({ uncoupler: true })).toMatchObject({ flow: 100, gradient: 15, atp: 16, heat: 100 });
    expect(mitoState({ blocked: true })).toMatchObject({ flow: 10, gradient: 100, atp: 7, heat: 15 });
    expect(mitoState({ uncoupler: true, blocked: true })).toMatchObject({ flow: 100, atp: 7, heat: 100 });
    expect(mitoState({ oxygen: false, uncoupler: true }).heat).toBe(15);
    expect(mitoState({ oxygen: false }).notes.join(' ')).toMatch(/Fermentation/);
  });
});

describe('AP Psych unit 3 labs', () => {
  const { condition, START } = require('../components/study/ConditioningLab');
  const { simulate } = require('../components/study/ScheduleLab');
  const run = (actions) => actions.reduce((s, a) => condition(s, a).state, START);

  it('classical conditioning: acquisition, extinction, recovery, generalization, higher order', () => {
    const six = Array(6).fill('pair');
    expect(run(six).tone).toBe(88);
    const ext = run([...six, 'tone', 'tone', 'tone', 'tone', 'tone']);
    expect(ext.tone).toBe(15);
    expect(ext.log[6].resp).toBe(88);
    const rec = run([...six, 'tone', 'tone', 'tone', 'tone', 'tone', 'rest']);
    expect(rec.tone).toBe(52);
    expect(condition(rec, 'similar').state.log.at(-1).resp).toBe(31);
    expect(condition(rec, 'light').state.light).toBe(13);
    expect(condition(START, 'light').state.light).toBe(0);
    expect(condition(run(six), 'rest').state.tone).toBe(88);
  });

  it('schedules give their textbook counts and extinction order', () => {
    const r = Object.fromEntries(['crf', 'fr', 'vr', 'fi', 'vi'].map((id) => [id, simulate(id, true)]));
    expect([r.crf.responses, r.fr.responses, r.vr.responses, r.fi.responses, r.vi.responses]).toEqual([120, 136, 240, 86, 144]);
    expect([r.fr.reinforcers, r.vr.reinforcers, r.fi.reinforcers, r.vi.reinforcers]).toEqual([13, 24, 6, 6]);
    expect(r.fi.rewards).toEqual([20, 40, 60, 80, 100, 120]);
    expect([r.vr.afterStop, r.fr.afterStop, r.vi.afterStop, r.fi.afterStop, r.crf.afterStop]).toEqual([69, 36, 33, 13, 6]);
    expect(simulate('fr').points).toHaveLength(121);
  });
});

describe('AP Calc AB unit 3 labs', () => {
  const { implicitAt, CURVES } = require('../components/study/ImplicitLab');
  const { inverseAt } = require('../components/study/InverseLab');
  const at = (id, x, y) => implicitAt(id, CURVES.find((c) => c.id === id).sFor(x, y));

  it('implicit slopes, tangents and quick picks land on their curves', () => {
    expect(at('circle', 3, 4).slope).toBeCloseTo(-0.75, 9);
    expect(at('tilted', 1, 2).slope).toBeCloseTo(-0.8, 9);
    expect(at('tilted', -1, 3).slope).toBeCloseTo(-0.2, 9);
    expect(at('folium', 3, 3).slope).toBeCloseTo(-1, 9);
    expect(at('circle', 5, 0).kind).toBe('vertical');
    expect(at('circle', 0, 5).kind).toBe('horizontal');
    CURVES.forEach((c) => c.picks.forEach(([, x, y]) => {
      const p = at(c.id, x, y);
      expect(p.x).toBeCloseTo(x, 9);
      expect(p.y).toBeCloseTo(y, 9);
    }));
    const [, top, right] = CURVES.find((c) => c.id === 'folium').picks;
    expect(at('folium', top[1], top[2]).kind).toBe('horizontal');
    expect(at('folium', right[1], right[2]).kind).toBe('vertical');
    expect(at('tilted', ...CURVES[1].picks[2].slice(1)).kind).toBe('horizontal');
  });

  it('inverse slopes are reciprocals, undefined where f\'(a) = 0', () => {
    const c = inverseAt('cubic', 1);
    expect([c.fa, c.fpa, c.invSlope]).toEqual([2, 4, 0.25]);
    expect(inverseAt('cube', 0).invSlope).toBeNull();
    const s = inverseAt('sin', 0.5);
    expect(s.invSlope).toBeCloseTo(1 / Math.sqrt(1 - Math.sin(0.5) ** 2), 12);
    expect(inverseAt('exp', 1).invSlope).toBeCloseTo(1 / Math.E, 12);
  });
});

describe('AP World unit 3 revenue lab', () => {
  const { revenue, riskNote, SYSTEMS } = require('../components/study/RevenueLab');

  it('splits the harvest by each system\'s rules', () => {
    expect(revenue('farm', 100, 40)).toMatchObject({ harvest: 100, taken: 40, state: 30, collector: 10, kept: 60 });
    expect(revenue('farm', 50, 20)).toMatchObject({ taken: 10, state: 30, collector: -20, kept: 40 });
    expect(revenue('farm', 150, 60)).toMatchObject({ taken: 90, collector: 60, kept: 60 });
    expect(revenue('zamindar', 100, 10)).toMatchObject({ taken: 33, collector: 3, state: 30, kept: 67 });
    expect(revenue('zamindar', 50, 25)).toMatchObject({ taken: 33, collector: 8, state: 25, kept: 17, hungry: true });
    expect(revenue('tribute', 50, 40)).toMatchObject({ state: 40, collector: 0, kept: 10 });
    expect(revenue('silver', 100, 3)).toMatchObject({ taken: 30, state: 30, kept: 70, hungry: false });
    expect(revenue('silver', 50, 4.5)).toMatchObject({ taken: 45, kept: 5, hungry: true });
  });

  it('every slider extreme leaves villagers a non-negative share and a note', () => {
    Object.entries(SYSTEMS).forEach(([id, s]) => [50, 150].forEach((h) => [s.knob.min, s.knob.max].forEach((k) => {
      const r = revenue(id, h, k);
      expect(r.kept).toBeGreaterThanOrEqual(0);
      expect(r.state + r.collector + r.kept).toBe(r.harvest);
      expect(riskNote(id, r, h).length).toBeGreaterThan(20);
    })));
    expect(riskNote('farm', revenue('farm', 50, 20), 50)).toMatch(/loses 20/);
  });
});

describe('AP Gov unit 3 speech lab', () => {
  const { speechRuling, ACTORS, SPEECH, LIMITS } = require('../components/study/SpeechLab');
  const v = (o) => speechRuling({ actor: 'state', speech: 'criticism', limit: 'message', ...o }).verdict;

  it('applies the doctrine for each kind of case', () => {
    expect(v({ actor: 'employer' })).toBe('none');
    expect(v({ limit: 'tpm' })).toBe('allowed');
    expect(v({ speech: 'defamation' })).toBe('unprotected');
    expect(v({})).toBe('protected');
    expect(v({ actor: 'school' })).toBe('protected');
    expect(v({ actor: 'school', disrupt: true })).toBe('allowed');
    expect(v({ speech: 'advocacy' })).toBe('protected');
    expect(v({ speech: 'advocacy', test: 'schenck' })).toBe('unprotected');
    expect(v({ speech: 'advocacy', immediate: true })).toBe('unprotected');
  });

  it('explains every combination and says how the First Amendment reaches government', () => {
    Object.keys(ACTORS).forEach((actor) => Object.keys(SPEECH).forEach((speech) => Object.keys(LIMITS).forEach((limit) =>
      [false, true].forEach((flag) => ['today', 'schenck'].forEach((test) => {
        const r = speechRuling({ actor, speech, limit, immediate: flag, disrupt: flag, test });
        expect(r.rule.length).toBeGreaterThan(40);
        expect(Boolean(r.reach)).toBe(actor !== 'employer');
      })))));
    expect(speechRuling({ actor: 'state', speech: 'criticism', limit: 'message' }).reach).toMatch(/Fourteenth/);
  });

  test('gas-lab: ideal pressure, and real gases deviate the right way', () => {
    const { gasState, drawSpeed, bounce } = require('../components/study/GasLab');
    const n2 = gasState({ gas: 'N2', n: 1, T: 300, V: 10 });
    expect(n2.ideal).toBeCloseTo(2.462, 3);
    expect(Math.abs(n2.z - 1)).toBeLessThan(0.03);
    expect(n2.notes[0]).toMatch(/Close to ideal/);
    // Attractions win when cold and crowded (NH3 would condense)
    const nh3 = gasState({ gas: 'NH3', n: 3, T: 200, V: 1 });
    expect(nh3.z).toBeLessThan(0.5);
    expect(nh3.notes[0]).toMatch(/condense/);
    expect(gasState({ gas: 'CO2', n: 2, T: 300, V: 2 }).z).toBeLessThan(0.97);
    // Particle volume wins for hot helium squeezed hard
    const he = gasState({ gas: 'He', n: 3, T: 600, V: 0.2 });
    expect(he.z).toBeGreaterThan(1.03);
    expect(he.notes[0]).toMatch(/HIGHER/);
    // Every slider extreme gives a finite pressure
    for (const gas of ['He', 'N2', 'CO2', 'NH3']) expect(Number.isFinite(gasState({ gas, n: 3, T: 100, V: 0.2 }).real)).toBe(true);
    // 0.1 mol per dot; arrows longer for lighter or hotter gas
    expect(drawSpeed(1200, 28) / drawSpeed(300, 28)).toBeCloseTo(2);
    expect(drawSpeed(300, 4)).toBeGreaterThan(drawSpeed(300, 28));
    // Particles bounce off the walls and never leave the box, even a tiny one.
    let d = { x: 0.95, y: 0.5, vx: 1, vy: -0.4 };
    expect(bounce(d, 0.1, 100, 100, 100).vx).toBe(-1);
    for (let i = 0; i < 500; i++) { d = bounce(d, 0.05, 250, 26, 126); expect(Math.min(d.x, d.y, 1 - d.x, 1 - d.y)).toBeGreaterThanOrEqual(0); }
  });

  test('sims v2: enzyme picture, 3D molecules and the gliding value', () => {
    const { enzymeRate, sites } = require('../components/study/EnzymeLab');
    const at = (o) => { const q = { enzyme: 'amylase', temp: 37, ph: 7, substrate: 20, inhibitor: 'none', ...o }; const s = sites({ ...enzymeRate(q), ...q, optT: 37 }); return (k) => s.filter((x) => x === k).length + (s.length === 10 ? 0 : 99); };
    expect(at({})('busy')).toBeGreaterThanOrEqual(8);
    expect(at({ temp: 70 })('denatured')).toBe(10);
    expect(at({ temp: 5 })('denatured')).toBe(0); // cold slows an enzyme, it doesn't unfold it
    expect(at({ inhibitor: 'competitive', substrate: 2 })('blocked')).toBeGreaterThan(at({ inhibitor: 'competitive', substrate: 40 })('blocked'));
    const { spread } = require('../components/study/plot');
    const ys = spread([['a', 50, ''], ['b', 51, ''], ['c', 98, ''], ['d', 99, '']], 10, 100).map((l) => l[1]);
    ys.slice(1).forEach((y, k) => expect(y - ys[k]).toBeGreaterThanOrEqual(13));
    expect(ys[3]).toBeLessThanOrEqual(100);
    const { domainsOf, SHAPES } = require('../components/study/VSEPRExplorer');
    const angle = (a, b) => (Math.acos(a.reduce((s, x, i) => s + x * b[i], 0)) * 180) / Math.PI;
    for (const key of Object.keys(SHAPES)) {
      const [n, lp] = key.split('-').map(Number);
      const parts = domainsOf(n, lp);
      expect(parts.filter((p) => p.lone)).toHaveLength(lp);
      const bonds = parts.filter((p) => !p.lone).map((p) => p.v);
      const angles = bonds.flatMap((a, i) => bonds.slice(i + 1).map((b) => angle(a, b)));
      // 2, 3 and 4 domains spread evenly; 5 and 6 only ever meet at 90, 120 or 180.
      const allowed = { 2: [180], 3: [120], 4: [109], 5: [90, 120, 180], 6: [90, 180] }[n];
      expect(angles.filter((x) => !allowed.some((y) => Math.abs(x - y) < 1))).toEqual([]);
    }
    const bondAngles = (n, lp) => { const b = domainsOf(n, lp).filter((p) => !p.lone).map((p) => p.v); return b.flatMap((x, i) => b.slice(i + 1).map((y) => Math.round(angle(x, y)))).sort((x, y) => x - y); };
    expect(bondAngles(5, 3)).toEqual([180]); // linear
    expect(bondAngles(6, 2)).toEqual([90, 90, 90, 90, 180, 180]); // square planar
  });

  test('beer-lambert-lab: A = εbc, photon energy and lab errors', () => {
    const { absorbance, photon, sci } = require('../components/study/BeerLambertLab');
    expect(sci(3.153e-19)).toBe('3.15 × 10⁻¹⁹');
    expect(sci(5.996e14)).toBe('6.00 × 10¹⁴');
    const r = absorbance({ dye: 'blue', c: 5, b: 1 });
    expect(r.A).toBeCloseTo(0.65, 3);
    expect(r.T).toBeCloseTo(22.4, 1);
    expect(r.atPeak).toBe(true);
    expect(absorbance({ dye: 'blue', c: 5, b: 2 }).A).toBeCloseTo(1.3, 3);
    expect(absorbance({ dye: 'blue', c: 5, b: 1, nm: 580 }).A).toBeLessThan(0.65 / 2);
    expect(absorbance({ dye: 'blue', c: 5, b: 1, errors: ['prints'] }).reported).toBeGreaterThan(5);
    expect(absorbance({ dye: 'blue', c: 5, b: 1, errors: ['water'] }).reported).toBeCloseTo(4.5, 2);
    expect(photon(500).J).toBeCloseTo(3.973e-19, 21);
    expect(Math.round(photon(630).kJmol)).toBe(190);
  });

  test('ci-lab: z-intervals and their long-run capture rate', () => {
    const { propInterval, drawIntervals } = require('../components/study/CILab');
    const ci = propInterval(340, 500, 95);
    expect(ci.lo).toBeCloseTo(0.639, 3);
    expect(ci.hi).toBeCloseTo(0.721, 3);
    expect(propInterval(340, 500, 99).me).toBeGreaterThan(ci.me);
    // Seeded LCG so the capture rate is reproducible: about 95% of many intervals capture p
    let seed = 7;
    const rng = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    const big = drawIntervals({ p: 0.4, n: 100, conf: 95, reps: 2000 }, rng);
    const rate = big.filter((c) => c.hit).length / big.length;
    expect(rate).toBeGreaterThan(0.92);
    expect(rate).toBeLessThan(0.98);
    // Quadrupling n about halves the width
    expect(propInterval(160, 400, 95).me / propInterval(40, 100, 95).me).toBeCloseTo(0.5, 5);
    // A sample with no successes gives a zero-width interval rather than NaN
    expect(propInterval(0, 15, 95).me).toBe(0);
  });

  test('power-lab: α, β and power for H0: p = 0.5 vs Ha: p > 0.5', () => {
    const { normalCdf, powerCalc } = require('../components/study/PowerLab');
    expect(normalCdf(0)).toBeCloseTo(0.5, 6);
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 3);
    expect(normalCdf(-1.645)).toBeCloseTo(0.05, 3);
    const r = powerCalc({ p0: 0.5, pa: 0.6, n: 100, alpha: 0.05 });
    expect(r.cutoff).toBeCloseTo(0.58225, 5);
    expect(r.power).toBeCloseTo(0.641, 3);
    expect(r.beta).toBeCloseTo(0.359, 3);
    // When H0 is true, "power" is just α
    expect(powerCalc({ p0: 0.5, pa: 0.5, n: 100, alpha: 0.05 }).power).toBeCloseTo(0.05, 3);
    // Power rises with n, distance from p0 and α
    expect(powerCalc({ p0: 0.5, pa: 0.6, n: 400, alpha: 0.05 }).power).toBeGreaterThan(r.power);
    expect(powerCalc({ p0: 0.5, pa: 0.7, n: 100, alpha: 0.05 }).power).toBeGreaterThan(r.power);
    expect(powerCalc({ p0: 0.5, pa: 0.6, n: 100, alpha: 0.1 }).power).toBeGreaterThan(r.power);
    expect(powerCalc({ p0: 0.5, pa: 0.8, n: 500, alpha: 0.01 }).power).toBeCloseTo(1, 6);
  });
});

describe('motion-graphs', () => {
  // eslint-disable-next-line global-require
  const { motionAt, areaUnderV, niceRange, PRESETS } = require('../components/study/MotionGraphs');
  it('matches the constant-acceleration equations within each segment', () => {
    const m = { v0: 4, a: [-1, -1, -1, -1] };
    expect(motionAt(4, m)).toMatchObject({ x: 8, v: 0, a: -1 }); // peak: v crosses zero at 4 s
    expect(motionAt(8, m).x).toBeCloseTo(0, 12); // back at the start
    expect(motionAt(8, m).v).toBeCloseTo(-4, 12);
  });
  it('carries x and v across segment boundaries', () => {
    const m = { v0: 0, a: [2, 0, -1, -1] };
    expect(motionAt(2, m)).toMatchObject({ x: 4, v: 4, a: 0 });
    expect(motionAt(4, m)).toMatchObject({ x: 12, v: 4 });
    expect(motionAt(8, m).x).toBeCloseTo(12 + 4 * 4 - 0.5 * 16, 12); // 20 m
    expect(motionAt(8, m).v).toBeCloseTo(0, 12);
  });
  it('has v as the slope of x and x as the area under v', () => {
    const m = { v0: -1, a: [-1, 0, 1, 0.5] };
    for (const t of [0.7, 2.5, 5.1, 7.3]) {
      const h = 1e-5;
      expect((motionAt(t + h, m).x - motionAt(t - h, m).x) / (2 * h)).toBeCloseTo(motionAt(t, m).v, 6);
      expect(areaUnderV(t, m)).toBeCloseTo(motionAt(t, m).x, 3);
    }
  });
  it('picks axis ranges that include the data and zero', () => {
    expect(niceRange(-3, 17)).toMatchObject({ min: -5, max: 20 });
    expect(niceRange(2, 9).min).toBe(0);
    expect(niceRange(0, 0).ticks).toContain(0);
    for (const p of Object.values(PRESETS)) expect(p.a).toHaveLength(4);
  });
});

describe('energy-track', () => {
  // eslint-disable-next-line global-require
  const { startState, stepTrack, runToRest, energies, TRACK } = require('../components/study/EnergyTrack');
  it('slides down the smooth ramp like a 5 m/s² incline and keeps K + U constant', () => {
    const p = { m: 1, h: 2, mu: 0, k: 200 };
    let st = startState(p);
    expect(st.s).toBeCloseTo(1, 10); // 4 m of ramp below the release point
    while (st.s < TRACK.RAMP) st = stepTrack(st, p, 0.001);
    expect(st.t).toBeCloseTo(Math.sqrt((2 * 4) / 5), 2);
    expect(st.v).toBeCloseTo(Math.sqrt(2 * 10 * 2), 2);
    for (let i = 0; i < 2000; i += 1) {
      st = stepTrack(st, p, 0.01);
      const e = energies(st, p);
      expect(e.K + e.Ug + e.Us).toBeCloseTo(20, 6);
    }
    expect(st.maxX).toBeCloseTo(Math.sqrt((2 * 20) / 200), 2); // ½kx² = mgh
  });
  it('turns all of mgh into thermal energy over a path of h/μ on the rough patch', () => {
    const p = { m: 1, h: 2, mu: 0.3, k: 200 };
    const st = runToRest(p);
    expect(st.stopped).toBe(true);
    expect(st.eth).toBeCloseTo(20, 6);
    expect(st.rough).toBeCloseTo(2 / 0.3, 2);
    // 2 m + 2 m + 2 m, then 0.67 m back in from the right edge.
    expect(st.s).toBeCloseTo(9 - (2 / 0.3 - 6), 2);
    expect(st.maxX).toBeCloseTo(Math.sqrt((2 * (20 - 6)) / 200), 2); // first squeeze after one crossing
  });
  it('stops on the first crossing when friction is strong enough', () => {
    const st = runToRest({ m: 2, h: 0.5, mu: 0.5, k: 100 });
    expect(st.s).toBeCloseTo(7 + 1, 2); // 0.5/0.5 = 1 m into the patch
    expect(st.maxX).toBe(0);
  });
});

describe('AP Calc BC unit 9 and 10 labs', () => {
  const { stateAt } = require('../components/study/ParametricLab');
  const { sweptArea } = require('../components/study/PolarLab');
  const { partialSums, taylorAt, SERIES, FUNCS } = require('../components/study/SeriesLab');

  it('matches the worked slope, concavity, arc length and rest points', () => {
    expect(stateAt('loop', 2)).toMatchObject({ x: 5, y: 2, slope: 9 / 4 });
    expect(stateAt('loop', 1)).toMatchObject({ kind: 'horizontal', second: 1.5 });
    expect(stateAt('loop', 0).kind).toBe('vertical');
    expect(stateAt('cycloid', 2 * Math.PI)).toMatchObject({ kind: 'rest', slope: null });
    expect(stateAt('cycloid', 2 * Math.PI).dist).toBeCloseTo(8, 4); // one arch of a cycloid
    expect(stateAt('ellipse', Math.PI / 2).kind).toBe('horizontal');
    expect(stateAt('ellipse', 2 * Math.PI).disp).toBeCloseTo(0, 9);
  });

  it('sweeps polar areas exactly, counting a retraced circle twice', () => {
    expect(sweptArea({ a: 2, b: 2, k: 1 }, 2 * Math.PI)).toBeCloseTo(6 * Math.PI, 9);
    const circle = { a: 0, b: 4, k: 1 };
    expect(sweptArea(circle, Math.PI)).toBeCloseTo(4 * Math.PI, 9);
    expect(sweptArea(circle, 2 * Math.PI)).toBeCloseTo(8 * Math.PI, 9);
    expect(2 * sweptArea({ a: 0, b: 3, k: 2 }, Math.PI / 4)).toBeCloseTo((9 * Math.PI) / 8, 9); // one petal
  });

  it('keeps the alternating error inside its bound and Taylor polynomials on their functions', () => {
    const alt = SERIES.find((s) => s.id === 'altharm');
    partialSums('altharm', 29).forEach((S, i) => expect(Math.abs(alt.sum - S)).toBeLessThanOrEqual(Math.abs(alt.a(i + 2))));
    expect(partialSums('geometric', 30)[29]).toBeCloseTo(1, 8);
    FUNCS.forEach((q) => expect(Math.abs(taylorAt(q.id, 12, 0.5) - q.f(0.5))).toBeLessThan(0.001));
    expect(taylorAt('sin', 3, 0.5)).toBeCloseTo(0.5 - 0.125 / 6, 12);
    expect(Math.abs(taylorAt('geo', 12, 1.5) + 2)).toBeGreaterThan(Math.abs(taylorAt('geo', 4, 1.5) + 2)); // outside the interval
  });
});

describe('AP Bio mitosis lab', () => {
  const { mitosisState, PHASES } = require('../components/study/MitosisLab');
  const at = (id, opts) => mitosisState(PHASES.find((p) => p.id === id).stop, opts);

  it('each jump button lands in its own phase, in the CED order', () => {
    expect(PHASES.map((p) => mitosisState(p.stop).phase)).toEqual(['g2', 'prophase', 'metaphase', 'anaphase', 'telophase', 'cytokinesis']);
  });

  it('counts chromosomes by centromere and ends with two cells like the parent', () => {
    expect(at('g2')).toMatchObject({ chromosomes: 4, joined: 8, dna: 8, nuclei: 1, cells: 1 });
    expect(at('metaphase')).toMatchObject({ chromosomes: 4, joined: 8, dna: 8, nuclei: 0 });
    expect(at('anaphase')).toMatchObject({ chromosomes: 8, joined: 0, dna: 8, nuclei: 0 });
    expect(at('telophase')).toMatchObject({ chromosomes: 8, nuclei: 2, cells: 1 });
    expect(at('cytokinesis')).toMatchObject({ chromosomes: 4, joined: 0, dna: 4, nuclei: 2, cells: 2 });
  });

  it('a blocked spindle stops before metaphase; no cytokinesis leaves one cell with two nuclei', () => {
    expect(mitosisState(100, { change: 'no-spindle' })).toMatchObject({ phase: 'prophase', stuck: true, chromosomes: 4, cells: 1 });
    expect(mitosisState(100, { change: 'no-cytokinesis' })).toMatchObject({ chromosomes: 8, dna: 8, nuclei: 2, cells: 1 });
    expect(at('cytokinesis', { plant: true }).notes[0]).toMatch(/cell plate/);
  });
});

it('marketing sims: pricing, customer value, charts, A/B tests, life cycle', () => {
  const { sell, strategy, money } = require('../components/study/PricingLab');
  expect(sell('plain', 20, 8)).toEqual({ units: 1000, revenue: 20000, perUnit: 12, profit: 12000 });
  // Responsive customers: a price rise cuts revenue. Unresponsive ones: it adds revenue, and a price cut loses it.
  expect(sell('plain', 24, 8).revenue).toBeLessThan(20000);
  expect(sell('unique', 24, 8).revenue).toBeGreaterThan(20000);
  expect(sell('unique', 16, 8).revenue).toBeLessThan(20000);
  expect(sell('plain', 40, 8).units).toBe(0);
  expect([7, 8, 15, 20, 30].map((p) => strategy('plain', p, 8)[0])).toEqual(['Below cost', 'Equal to cost', 'Below rivals', 'Price matching', 'Premium with no difference']);
  expect([30, 40].map((p) => strategy('unique', p, 8)[0])).toEqual(['Premium for a difference', 'Above its worth']);
  expect(money(-9120)).toBe('−$9,120');
  const { customerValue } = require('../components/study/CustomerValueLab');
  expect(customerValue({ spend: 6000, refer: 2, order: 6, perYear: 4, years: 1 })).toEqual({ customers: 240, cac: 25, ltv: 24 });
  const { QUESTIONS } = require('../components/study/ChartLab');
  Object.values(QUESTIONS).forEach((q) => expect(Object.values(q.verdicts).filter(([s]) => s === 2)).toHaveLength(1));
  expect(QUESTIONS.share.values.reduce((a, b) => a + b)).toBe(100);
  const { abTest } = require('../components/study/ABTestLab');
  let r = 0;
  expect(abTest(100, 'everyone', () => { r += 1; return (r % 100) / 100; })).toEqual({ A: 10, B: 14 });
  const { sales, stageAt } = require('../components/study/LifeCycleLab');
  expect([0, 19, 20, 52, 75, 100].map((t) => stageAt(t).id)).toEqual(['Introduction', 'Introduction', 'Growth', 'Maturity', 'Decline', 'Decline']);
  expect(sales(30) - sales(25)).toBeGreaterThan(sales(25) - sales(20)); // growth at an increasing rate
  expect(sales(74) - sales(69)).toBeLessThan(3);
  expect(sales(100)).toBeLessThan(20);
  expect(sales(100, true)).toBeGreaterThan(sales(75, true));
});

it('finance sims: savings, credit card payoff, break-even, income statement, balance sheet, cash flow', () => {
  const { savings, roundUp } = require('../components/study/SavingsLab');
  const s = savings({ start: 1000, monthly: 100, rate: 6, inflation: 3 }, 10);
  // Month by month, the slow way.
  let b = 1000;
  for (let m = 0; m < 120; m++) b = b * 1.005 + 100;
  expect(s.balance).toBeCloseTo(b, 6);
  expect(s.put).toBe(13000);
  expect(s.real).toBeCloseTo(b / 1.03 ** 10, 6);
  expect(savings({ start: 0, monthly: 50, rate: 0, inflation: 0 }, 2)).toEqual({ balance: 1200, put: 1200, interest: 0, real: 1200 });
  expect([1, 101, 499, 500, 5001].map(roundUp)).toEqual([1, 200, 500, 500, 10000]);
  const { payOff, span } = require('../components/study/DebtLab');
  expect(payOff(1000, 0, 100)).toMatchObject({ months: 10, interest: 0 });
  // n = -ln(1 - Br/P) / ln(1 + r)
  expect(payOff(3000, 24, 100).months).toBe(Math.ceil(-Math.log(1 - (3000 * 0.02) / 100) / Math.log(1.02)));
  expect(payOff(3000, 24, 60).months).toBeNull(); // the payment only covers interest
  expect([span(5), span(12), span(27)]).toEqual(['5 months', '1 year', '2 years 3 months']);
  const { breakEven, profitAt } = require('../components/study/BreakEvenLab');
  expect(breakEven({ fixed: 3000, variable: 6, price: 16 })).toBe(300);
  expect(breakEven({ fixed: 1000, variable: 2, price: 5 })).toBe(334);
  expect(breakEven({ fixed: 1000, variable: 6, price: 6 })).toBeNull();
  expect(profitAt({ fixed: 3000, variable: 6, price: 16 }, 300)).toBe(0);
  const { incomeStatement, diagnose } = require('../components/study/IncomeStatementLab');
  expect(incomeStatement({ revenue: 400, cogs: 160, operating: 150, interest: 10, taxRate: 25 })).toEqual({ gross: 240, operatingProfit: 90, pretax: 80, tax: 20, net: 60 });
  expect(incomeStatement({ revenue: 100, cogs: 160, operating: 0, interest: 0, taxRate: 25 }).tax).toBe(0);
  expect(diagnose({ revenue: 400, cogs: 160, operating: 235, interest: 10, taxRate: 25 })).toMatch(/interest on its loans/);
  const { START, EVENTS, post, totals, allowed } = require('../components/study/BalanceSheetLab');
  Object.keys(EVENTS).forEach((id) => { const t = totals(post(START, id)); expect(t.assets).toBe(t.claims); });
  expect(totals(START)).toEqual({ assets: 70, liabilities: 40, claims: 70, working: 15 });
  expect(allowed({ ...START, cash: 4 }, 'pay')).toBe(false);
  const { cashFlow } = require('../components/study/CashFlowLab');
  const y = cashFlow({ cash: 20000, wait: 2, growth: 0, cost: 80 });
  expect(y.slice(0, 3).map((m) => m.balance)).toEqual([4000, -12000, -8000]); // −16k, −16k, then +20k −16k
  expect(y[11].profit).toBe(48000);
  const now = cashFlow({ cash: 0, wait: 0, growth: 5, cost: 80 });
  now.forEach((m) => expect(m.balance).toBeCloseTo(m.profit, 6)); // paid on the spot, cash is profit
});
