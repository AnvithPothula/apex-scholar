import React, { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import { parseChartSpec } from '../../utils/widgetSpec';
import { ticks, fmt } from './GraphWidget';
import useMobile from '../../hooks/useMobile';

/**
 * A still chart of data the tutor writes (```apex-chart): bar, line or pie.
 * For data a student should read, not play with (GDP by year, an energy mix,
 * survey results). A spec that doesn't validate shows a one-line note.
 */

export const COLOR_CLASS = {
  primary: 'text-primary-400', info: 'text-info-400', warning: 'text-warning-400',
  error: 'text-error-400', success: 'text-success-400', muted: 'text-content-muted',
};
const PIE_CLASSES = ['text-primary-400', 'text-info-400', 'text-warning-400', 'text-error-400', 'text-success-400', 'text-accent-400'];

export default function ChartWidget({ spec: raw }) {
  const spec = useMemo(() => parseChartSpec(raw), [raw]);
  if (!spec) {
    return <p className="not-prose my-2 text-xs text-content-muted italic">(The tutor tried to draw a chart here, but it couldn't be displayed.)</p>;
  }
  const { labels, series, type } = spec;

  return (
    <div className="not-prose my-4 w-[36rem] max-w-full rounded-lg border border-border-strong bg-base-900 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-base-850">
        <BarChart3 className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-content-primary">{spec.title || 'Chart'}</span>
      </div>
      <div className="px-2 pt-2">
        {type === 'pie' ? <Pie labels={labels} values={series[0].values} title={spec.title} /> : <Axes spec={spec} />}
      </div>
      {type !== 'pie' && series.length > 1 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 px-3 pb-2 text-xs">
          {series.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1.5 text-content-secondary">
              <span className={`inline-block w-3 h-2 rounded-sm bg-current ${COLOR_CLASS[s.color]}`} />{s.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Up to two lines of about 14 characters, for an untilted axis label. */
function wrap(label) {
  if (label.length <= 14) return [label];
  const cut = label.lastIndexOf(' ', 14);
  return cut > 0 ? [label.slice(0, cut), label.slice(cut + 1)] : [label];
}

function Axes({ spec }) {
  const { labels, series, type } = spec;
  // Text is sized in viewBox units, so a 480-wide box squeezed into a phone's
  // ~250px bubble drew 6px labels. A narrower box keeps them ~10px; it fits
  // three upright labels, so more are tilted.
  const narrow = useMobile(480);
  const W = narrow ? 280 : 480;
  const PLOT_H = narrow ? 170 : 216; // the plot itself; label space below is added to it
  const tilt = labels.length > (narrow ? 3 : 6);
  const PAD = { l: 48, r: 12, t: 16, b: tilt ? 70 : 46 };
  const H = PLOT_H + PAD.b;
  const all = series.flatMap((s) => s.values).filter((v) => v !== null);
  const every = Math.ceil(labels.length / 12); // a long run of years names every 2nd or 3rd
  const said = (v) => (v === null ? 'no data' : fmt(v));
  let lo = Math.min(0, ...all);
  let hi = Math.max(0, ...all);
  if (hi === lo) hi = lo + 1;
  hi += (hi - lo) * 0.08;
  const yTicks = ticks(lo, hi);
  lo = Math.min(lo, yTicks[0]);
  const plotW = W - PAD.l - PAD.r;
  const sy = (v) => PAD.t + (1 - (v - lo) / (hi - lo)) * (H - PAD.t - PAD.b);
  const band = plotW / labels.length;
  const cx = (j) => PAD.l + band * (j + 0.5);
  const barW = (band * 0.72) / series.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img"
      aria-label={`${spec.title || 'Chart'}: ${series.map((s) => `${s.label || 'values'} ${labels.map((l, j) => `${l} ${said(s.values[j])}`).join(', ')}`).join('; ')}`}>
      <g className="text-border" stroke="currentColor">
        {yTicks.map((t) => <line key={t} x1={PAD.l} x2={W - PAD.r} y1={sy(t)} y2={sy(t)} opacity="0.5" />)}
      </g>
      <line x1={PAD.l} x2={W - PAD.r} y1={sy(0)} y2={sy(0)} stroke="currentColor" className="text-content-muted" strokeWidth="1.25" />
      <g className="text-content-muted" fill="currentColor" fontSize="11">
        {yTicks.map((t) => <text key={t} x={PAD.l - 6} y={sy(t) + 3} textAnchor="end">{fmt(t)}</text>)}
        {labels.map((l, j) => j % every === 0 && (tilt
          ? <text key={j} x={cx(j)} y={H - PAD.b + 12} textAnchor="end" transform={`rotate(-35 ${cx(j)} ${H - PAD.b + 12})`}>{l.length > 14 ? `${l.slice(0, 13)}…` : l}<title>{l}</title></text>
          : (
            <text key={j} x={cx(j)} y={H - PAD.b + 14} textAnchor="middle">
              {wrap(l).map((part, k) => <tspan key={k} x={cx(j)} dy={k ? 13 : 0}>{part}</tspan>)}
            </text>
          )))}
      </g>
      {spec.yLabel && (
        <text x={12} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="11" fill="currentColor" className="text-content-secondary"
          transform={`rotate(-90 12 ${(PAD.t + H - PAD.b) / 2})`}>{spec.yLabel}</text>
      )}
      {spec.xLabel && !tilt && (
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="currentColor" className="text-content-secondary">{spec.xLabel}</text>
      )}
      {series.map((s, k) => (type === 'bar'
        ? s.values.map((v, j) => v !== null && (
          <rect key={`${k}-${j}`} x={cx(j) - (band * 0.36) + k * barW} width={barW - 1} y={Math.min(sy(v), sy(0))} height={Math.abs(sy(v) - sy(0))}
            rx="1.5" fill="currentColor" className={COLOR_CLASS[s.color]}><title>{`${s.label ? `${s.label}, ` : ''}${labels[j]}: ${fmt(v)}`}</title></rect>
        // A negative bar's value sits above the zero line: below the bar it ran into the axis labels.
        )).concat(series.length === 1 && labels.length <= 8 ? s.values.map((v, j) => (
          <text key={`v${j}`} x={cx(j)} y={(v >= 0 ? sy(v ?? 0) : sy(0)) - 4} textAnchor="middle" fontSize="11" fill="currentColor" className={v === null ? 'text-content-muted' : 'text-content-primary'}>{said(v)}</text>
        )) : [])
        : (
          <g key={k} className={COLOR_CLASS[s.color]}>
            <path d={s.values.map((v, j) => (v === null ? '' : `${j && s.values[j - 1] !== null ? 'L' : 'M'}${cx(j)},${sy(v)}`)).join('')} fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" />
            {s.values.map((v, j) => v !== null && <circle key={j} cx={cx(j)} cy={sy(v)} r="3" fill="currentColor"><title>{`${labels[j]}: ${fmt(v)}`}</title></circle>)}
          </g>
        )))}
    </svg>
  );
}

function Pie({ labels, values, title }) {
  const total = values.reduce((a, b) => a + b, 0) || 1;
  let angle = -Math.PI / 2;
  const R = 90;
  const C = { x: 110, y: 110 };
  const slices = values.map((given, j) => {
    const v = given ?? 0;
    const a0 = angle;
    angle += (v / total) * Math.PI * 2;
    const a1 = angle;
    const p = (a) => `${C.x + R * Math.cos(a)},${C.y + R * Math.sin(a)}`;
    const d = v >= total ? `M${C.x - R},${C.y}a${R},${R} 0 1,0 ${2 * R},0a${R},${R} 0 1,0 ${-2 * R},0`
      : `M${C.x},${C.y}L${p(a0)}A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0},1 ${p(a1)}Z`;
    return { d, j, pct: given === null ? 'no data' : `${Math.round((v / total) * 1000) / 10}%` };
  });
  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 pb-2">
      <svg viewBox="0 0 220 220" className="w-48 h-48 shrink-0" role="img"
        aria-label={`${title || 'Pie chart'}: ${slices.map((s) => `${labels[s.j]} ${s.pct}`).join(', ')}`}>
        {slices.map((s) => (
          <path key={s.j} d={s.d} fill="currentColor" className={PIE_CLASSES[s.j % PIE_CLASSES.length]} stroke="var(--color-base-900, #111)" strokeWidth="1.5">
            <title>{`${labels[s.j]}: ${s.pct}`}</title>
          </path>
        ))}
      </svg>
      <ul className="text-xs space-y-1">
        {slices.map((s) => (
          <li key={s.j} className="flex items-center gap-2 text-content-secondary">
            <span className={`inline-block w-3 h-3 rounded-sm bg-current ${PIE_CLASSES[s.j % PIE_CLASSES.length]}`} />
            <span>{labels[s.j]}</span><span className="text-content-muted">{s.pct}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
