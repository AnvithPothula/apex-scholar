/**
 * Events for a timeline "Quiz me": up to `count` events from one unit, each
 * from a different decade (or other date heading) so the order is never a coin
 * flip (APUSH events in the same decade have no recorded year to sort by). Returned in true order as
 * TimelineOrder expects: { year: decade index, when: date or decade label, label }.
 */
export function pickQuizEvents(events, periods, unit, count = 5, rand = Math.random) {
  const order = new Map(periods.map((p, i) => [p.id, i]));
  const byPeriod = new Map();
  // "1200s–1400s" is a trend, not something to put in order.
  events.filter((e) => e.unit === unit && !/\ds/.test(e.when)).forEach((e) => {
    if (!byPeriod.has(e.period)) byPeriod.set(e.period, []);
    byPeriod.get(e.period).push(e);
  });
  const shuffle = (list) => list.map((v) => [rand(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
  return shuffle([...byPeriod.keys()]).slice(0, count)
    .map((pid) => {
      const pool = byPeriod.get(pid);
      const e = pool[Math.floor(rand() * pool.length)];
      return { year: order.get(pid), when: e.when || periods[order.get(pid)].label, label: e.text };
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
