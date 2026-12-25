import React, { useState } from 'react';
import { normalBetween, normalPdf } from './DistributionLab';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot } from './plot';

/**
 * Alert threshold for an AI threat detector: false alarms against missed attacks
 * (AP Cybersecurity Topic 3.5.B). Adapted from the “Detection Tuning Trade-Off Explorer”
 * MicroSim in Dan McCreary's Cybersecurity (CC BY-NC-SA 4.0): the two score curves and the
 * 1% share of attacks are its idea; the hourly counts and the team's limit are new.
 */
export const NORMAL = 9900; // events in an hour
export const ATTACKS = 100;
export const LIMIT = 500; // alerts the team can check in an hour
const MEAN = { normal: 30, attack: 70 };
/** Share of a curve at or above `t`, with scores kept between 0 and 100. */
const above = (mu, sd, t) => normalBetween(mu, sd, t, 100) / normalBetween(mu, sd, 0, 100);

/** Exported for tests. */
export function tune(t, sd) {
  const caught = Math.round(ATTACKS * above(MEAN.attack, sd, t));
  const falseAlarms = Math.round(NORMAL * above(MEAN.normal, sd, t));
  const alerts = caught + falseAlarms;
  const missed = ATTACKS - caught;
  const verdict = alerts > LIMIT && missed > 20 ? 'both' : alerts > LIMIT ? 'low' : missed > 20 ? 'high' : 'ok';
  return { caught, missed, falseAlarms, alerts, verdict };
}
const SAY = {
  low: ['Too many alerts.', 'text-warning-400', 'The team can’t check them all. Tired people start to treat every alert as false, which is alert fatigue.'],
  high: ['Too many missed attacks.', 'text-error-400', 'The list of alerts is short, but more than 20 of the 100 attacks got through without one.'],
  both: ['No good choice here.', 'text-error-400', 'The team has more alerts than it can check and still misses attacks. A better model would help more than a new threshold.'],
  ok: ['Workable.', 'text-success-400', 'The team can check every alert, and at least 80 of the 100 attacks raise one.'],
};

export default function ThresholdLab() {
  const [t, setT] = useState(40);
  const [sd, setSd] = useState(14);
  const r = tune(t, sd);
  const top = normalPdf(0, 0, sd) * 1.12;
  const p = makePlot([0, 100], [-0.13 * top, top], 320, 180);
  const f = (mu) => (x) => normalPdf(x, mu, sd);
  const fill = (mu, a, b) => `${curve(p, f(mu), [a, b])}L${p.X(b)} ${p.Y(0)}L${p.X(a)} ${p.Y(0)}Z`;
  const [head, tone, why] = SAY[r.verdict];
  return (
    <SimCard title="Set the alert threshold">
      <p className="text-body-sm text-content-secondary">An AI model scores each event by how likely it is to be malicious. In one hour it scores 10,000 events, and 100 of them are real attacks. Choose the score that raises an alert.</p>
      <Plot p={p} size="max-w-lg" label={`Score curves for normal and malicious events with the alert threshold at ${t} percent`} xName="" yName="" xFmt={(v) => `${v}%`} yFmt={() => ''}>
        <path d={fill(MEAN.normal, t, 100)} className="fill-warning-500" opacity="0.5" />
        <path d={fill(MEAN.attack, 0, t)} className="fill-error-500" opacity="0.5" />
        <path d={curve(p, f(MEAN.normal))} fill="none" className="stroke-accent-400" strokeWidth="2.5" />
        <path d={curve(p, f(MEAN.attack))} fill="none" className="stroke-primary-400" strokeWidth="2.5" strokeDasharray="7 4" />
        <path d={`M${p.X(t)} ${p.Y(0)}V${p.Y(top)}`} className="stroke-content-primary" strokeWidth="2" />
      </Plot>
      <Legend items={[['bg-accent-500', 'normal events'], ['bg-primary-500', 'attacks (dashed)'], ['bg-warning-500', 'false alarms'], ['bg-error-500', 'missed attacks']]} />
      <p className="mt-1 text-caption text-content-muted text-center">Across: how likely the model thinks a threat is. The curves are drawn the same height, but there are really 99 normal events for each attack.</p>
      <Slider label="Alert threshold" value={t} text={`${t}%`} min={5} max={95} step={1} onChange={setT} />
      <Slider label="How mixed the scores are" value={sd} text={sd < 12 ? 'little' : sd < 18 ? 'some' : 'a lot'} min={9} max={24} step={1} onChange={setSd} />
      <Readout rows={[['Alerts in the hour (the team can check 500)', r.alerts.toLocaleString('en-US')], ['False alarms', r.falseAlarms.toLocaleString('en-US')], ['Attacks caught', `${r.caught} of 100`], ['Attacks missed', r.missed]]}>
        <p><span className={`font-semibold ${tone}`}>{head}</span> {why}</p>
      </Readout>
    </SimCard>
  );
}
