/**
 * Events for a timeline "Quiz me": up to `count` events from one unit, each
 * from a different decade (or other date heading) so no two are too close to call. Returned in true
 * order as TimelineOrder expects: { year: decade index, when: date, label }.
 */
export function pickQuizEvents(events, periods, unit, count = 5, rand = Math.random) {
  const order = new Map(periods.map((p, i) => [p.id, i]));
  const byPeriod = new Map();
  // "1200s–1400s" is a trend, not something to put in order, and "Convention of 1818" gives the answer away.
  events.filter((e) => e.unit === unit && !/\ds/.test(e.when) && !/\d{4}/.test(e.text)).forEach((e) => {
    if (!byPeriod.has(e.period)) byPeriod.set(e.period, []);
    byPeriod.get(e.period).push(e);
  });
  const shuffle = (list) => list.map((v) => [rand(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
  return shuffle([...byPeriod.keys()]).slice(0, count)
    .map((pid) => {
      const pool = byPeriod.get(pid);
      const e = pool[Math.floor(rand() * pool.length)];
      return { year: order.get(pid), when: e.when, label: e.text };
    })
    .sort((a, b) => a.year - b.year);
}

/**
 * Events by unit, then decade: [{ unit, decades: [{ period, events }] }]. A decade that two units share
 * (the 1840s in APUSH) appears in both, each with its own events.
 */
export function groupByUnit(events, periods) {
  return [...new Set(events.map((e) => e.unit))].sort((a, b) => a - b).map((unit) => ({
    unit,
    decades: periods.map((period) => ({ period, events: events.filter((e) => e.unit === unit && e.period === period.id) })).filter((d) => d.events.length),
  }));
}

/** How a saved event is stored. */
export const keyOf = (e) => `${e.period}|${e.text}`;
/** A saved star's key today, if its event was reworded, moved to another decade or had "(1609–1646)" taken out of its text. */
export const currentKey = ({ events, renamed = {} }, key) => {
  const text = key.slice(key.indexOf('|') + 1);
  const now = [text, renamed[text], text.replace(/ \([^()]*\d{4}[^()]*\)$/, '')];
  const e = events.find((x) => keyOf(x) === key) || events.find((x) => now.includes(x.text));
  return e ? keyOf(e) : key;
};
