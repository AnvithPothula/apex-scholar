/**
 * For timelines whose events have real dates (World, Euro): makes ev(unit, year, theme, text, when?).
 * `year` sorts the event and picks its date heading (each period has a `from` year); `when` is what
 * students read, if it's more than the year ("1405–1433", "c. 1200").
 */
export const dated = (periods) => (unit, year, cat, text, when = String(year)) => ({
  unit, year, cat, text, when, period: periods.filter((p) => p.from <= year).pop().id,
});
