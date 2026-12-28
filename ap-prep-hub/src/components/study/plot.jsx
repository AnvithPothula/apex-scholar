import React, { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { ticks } from '../tutors/GraphWidget';
import LaTeXRenderer from '../LaTeXRenderer';
import { plainText } from '../../utils/chatText';

/**
 * What the math simulations share: a plot with numbered axes, a play button
 * that moves a slider, and the card, picker, slider and readout around them.
 */
export const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

/**
 * Formulas in a sim: write tex`Slope \(\frac{dy}{dx}\)` as a label, row or legend
 * and the shared parts below typeset it; anywhere else, wrap it in rich().
 * Only \( … \) is maths, because a $ is money in the economics sims.
 * Keep numbers that move while a sim plays outside the \( … \): re-typesetting a
 * formula every frame drops a phone to about 20 frames a second.
 */
export const tex = String.raw;
const hasTex = (s) => typeof s === 'string' && s.includes('\\(');
export const rich = (s) => (hasTex(s) ? <LaTeXRenderer inline content={s} /> : s);
/** The same text for an aria-label. */
export const plain = (s) => (hasTex(s) ? plainText(s) : s);
/** '3π/2' or '−√3/2' as LaTeX, for the sims that also print those in an SVG. */
export const exact = (s) => s.replace(/^(−?)(.+)\/(\d+)$/, '$1\\frac{$2}{$3}').replace(/√(\d+)/, '\\sqrt{$1}').replace('π', '\\pi');
/** The same as a label: a value with no π, root or fraction stays plain text. */
export const exactLabel = (s) => (/[π√/]/.test(s) ? tex`\(${exact(s)}\)` : s);

/** 2.50 → "2.5", −0.001 → "0": at most d decimals, with a real minus sign. */
export const num = (v, d = 2) => {
  const r = Number(v.toFixed(d));
  return (Object.is(r, -0) ? 0 : r).toLocaleString('en-US', { maximumFractionDigits: d }).replace('-', '−');
};

/** A w × h drawing of the window x = [x0, x1], y = [y0, y1]. */
export function makePlot(x, y, w = 320, h = 240) {
  return {
    x, y, w, h,
    X: (v) => ((v - x[0]) / (x[1] - x[0])) * w,
    Y: (v) => h - ((v - y[0]) / (y[1] - y[0])) * h,
  };
}

/** SVG path for y = f(x). The pen lifts where f is undefined or far off the window, so a pole is never joined up. */
export function curve(p, f, [a, b] = p.x, n = 280) {
  let d = '';
  let down = false;
  const pad = p.y[1] - p.y[0];
  for (let i = 0; i <= n; i++) {
    const v = a + ((b - a) * i) / n;
    const y = f(v);
    if (!Number.isFinite(y) || y > p.y[1] + pad || y < p.y[0] - pad) { down = false; continue; }
    d += `${down ? 'L' : 'M'}${p.X(v).toFixed(1)},${p.Y(y).toFixed(1)}`;
    down = true;
  }
  return d;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const HALO = { paintOrder: 'stroke', strokeWidth: 3 };

// As many numbers as fit: at least 30 units apart (20 up the side of a short plot).
// A plot that writes its own x labels (hours, dates) sets `xt`, so its gridlines stand where the labels are.
const xTicks = (p) => p.xt || ticks(...p.x, p.w / 30);
const yTicks = (p) => ticks(...p.y, p.h / (p.h < 160 ? 20 : 30));

/** Gridlines and both axes. Draw it under the curves. */
export function Grid({ p }) {
  const grid = { className: 'stroke-border-strong', opacity: 0.45 };
  const ax = clamp(p.X(0), 0, p.w);
  const ay = clamp(p.Y(0), 0, p.h);
  return (
    <g aria-hidden="true">
      {xTicks(p).map((v) => <line key={`x${v}`} x1={p.X(v)} x2={p.X(v)} y1="0" y2={p.h} {...grid} />)}
      {yTicks(p).map((v) => <line key={`y${v}`} y1={p.Y(v)} y2={p.Y(v)} x1="0" x2={p.w} {...grid} />)}
      <line x1="0" x2={p.w} y1={ay} y2={ay} className="stroke-content-muted" />
      <line x1={ax} x2={ax} y1="0" y2={p.h} className="stroke-content-muted" />
    </g>
  );
}

/** The axes' numbers and names. Draw it over the curves, so none crosses out a number. */
export function AxisNumbers({ p, xName = 'x', yName = 'y', xFmt = num, yFmt = num }) {
  const ax = clamp(p.X(0), 0, p.w);
  const ay = clamp(p.Y(0), 0, p.h);
  const text = { fontSize: 12, style: HALO, className: 'fill-content-muted stroke-base-850' };
  // With the axis along the bottom, the numbers and the axis name share a line: leave out the numbers the name would cover.
  const last = ay + 13 > p.h - 4 ? p.w - 16 - xName.length * 6 : p.w;
  return (
    <g aria-hidden="true">
      {xTicks(p).filter((v) => v !== 0 && p.X(v) > 10 && p.X(v) < Math.min(p.w - 18, last)).map((v) => (
        <text key={v} x={p.X(v)} y={clamp(ay + 13, 12, p.h - 4)} textAnchor="middle" {...text}>{xFmt(v)}</text>
      ))}
      {yTicks(p).filter((v) => v !== 0 && p.Y(v) > 18 && p.Y(v) < p.h - 8).map((v) => (
        <text key={v} x={ax < 26 ? ax + 4 : ax - 4} y={p.Y(v) + 4} textAnchor={ax < 26 ? 'start' : 'end'} {...text}>{yFmt(v)}</text>
      ))}
      <text x={p.w - 4} y={clamp(ay - 5, 12, p.h - 6)} textAnchor="end" {...text} fontStyle="italic">{xName}</text>
      <text x={ax > p.w - 20 ? ax - 6 : ax + 6} y="11" textAnchor={ax > p.w - 20 ? 'end' : 'start'} {...text} fontStyle="italic">{yName}</text>
    </g>
  );
}

/** The plot itself; `onPick(x, y)` makes it tappable. `size` caps its width. */
export function Plot({ p, label, children, onPick, size = 'max-w-md', ...axes }) {
  const id = `plot-${useId().replace(/:/g, '')}`;
  const tap = onPick && ((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    onPick(p.x[0] + ((e.clientX - r.left) / r.width) * (p.x[1] - p.x[0]), p.y[1] - ((e.clientY - r.top) / r.height) * (p.y[1] - p.y[0]));
  });
  return (
    <svg viewBox={`0 0 ${p.w} ${p.h}`} className={`w-full ${size} mx-auto block ${onPick ? 'cursor-crosshair' : ''}`} role="img" aria-label={plain(label)} onClick={tap}>
      <defs><clipPath id={id}><rect width={p.w} height={p.h} rx="4" /></clipPath></defs>
      <g clipPath={`url(#${id})`}><Grid p={p} />{children}<AxisNumbers p={p} {...axes} /></g>
    </svg>
  );
}

/** The name at the top of a sim; the space on the right is SimFrame's reset button. */
export function SimTitle({ children, kind = 'Simulation' }) {
  return (
    <p className="mb-3 pr-10 min-h-7 flex flex-wrap items-baseline gap-x-2">
      <span className="text-body font-semibold text-content-primary first-letter:uppercase inline-block">{children}</span>
      <span className="text-caption text-content-muted">{kind}</span>
    </p>
  );
}

/** Where a sim is shown (a study pack, a tutor chat): adds a button that starts it over. */
export function SimFrame({ children }) {
  const [run, setRun] = useState(0);
  return (
    <div className="relative">
      <React.Fragment key={run}>{children}</React.Fragment>
      <button type="button" onClick={() => setRun(run + 1)} aria-label="Reset simulation" title="Reset"
        className="absolute top-2 right-2 w-9 h-9 rounded-md flex items-center justify-center text-content-muted hover:text-content-primary hover:bg-base-800 transition-colors">
        <RotateCcw key={run} className={`w-4 h-4 ${run ? 'sim-reset-spin' : ''}`} />
      </button>
    </div>
  );
}

export function SimCard({ title, children }) {
  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>{title}</SimTitle>
      {children}
    </div>
  );
}

export function Picker({ label, list, id, onPick }) {
  return (
    <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label={label}>
      {list.map((q) => <button key={q.id} type="button" role="radio" aria-checked={id === q.id} onClick={() => onPick(q.id)} className={btn(id === q.id)}>{rich(q.label)}</button>)}
    </div>
  );
}

/**
 * Curve labels stacked at a graph's edge, `[text, y, class]` each: sorted, then
 * moved at least `gap` apart and kept between `lo` and `hi`.
 */
export function spread(labels, lo, hi, gap = 13) {
  const out = labels.map((l) => [...l]).sort((m, n) => m[1] - n[1]);
  out.forEach((l, i) => { l[1] = Math.max(l[1], i ? out[i - 1][1] + gap : lo); });
  for (let i = out.length - 1; i >= 0; i--) out[i][1] = Math.min(out[i][1], i === out.length - 1 ? hi : out[i + 1][1] - gap);
  return out;
}

/** `play` (from usePlay) adds a play/pause button beside the slider. */
export function Slider({ label, value, text, play, onChange, ...range }) {
  return (
    <div className="mt-3 flex items-end gap-2">
      {play && (
        <button type="button" onClick={play.toggle} aria-label={`${play.playing ? 'Pause' : 'Play'}: ${plain(label)}`}
          className="shrink-0 w-9 h-9 rounded-md border border-border-strong text-content-primary flex items-center justify-center hover:bg-base-800">
          {play.playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      )}
      <label className="block flex-1 min-w-0 text-body-sm text-content-secondary">
        <span className="flex justify-between gap-2"><span>{rich(label)}</span><span className="font-semibold text-content-primary">{rich(text)}</span></span>
        <input type="range" value={value} aria-label={plain(label)} aria-valuetext={plain(text)} className="w-full accent-primary-500" {...range}
          onChange={(e) => { if (play) play.stop(); onChange(Number(e.target.value)); }} />
      </label>
    </div>
  );
}

/** Label/value rows and a sentence under them. Screen readers hear it once the values stop moving. */
export function Readout({ rows, children, playing = false }) {
  return (
    <div className="rounded bg-base-800 p-3 mt-3 text-body-sm" aria-live={playing ? 'off' : 'polite'}>
      <dl className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1">
        {rows.map(([k, v], i) => <React.Fragment key={i}><dt className="text-content-secondary">{rich(k)}</dt><dd className="font-semibold text-content-primary text-right">{rich(v)}</dd></React.Fragment>)}
      </dl>
      {children && <div className="text-content-secondary mt-2 space-y-1">{children}</div>}
    </div>
  );
}

/** Colored swatches naming the lines: [[class, text], …]. */
export function Legend({ items }) {
  return (
    <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-caption text-content-secondary mt-2">
      {items.map(([c, t]) => <span key={t}><span className={`inline-block w-4 h-1 rounded-full align-middle mr-1.5 ${c}`} />{rich(t)}</span>)}
    </p>
  );
}

/**
 * Moves a value from where it is up to max over `seconds` (for the full range),
 * then stops; pressed again at the end, it restarts from min.
 */
export function usePlay(value, set, { min, max, seconds = 6 }) {
  const [playing, setPlaying] = useState(false);
  const live = useRef({ value, set });
  live.current = { value, set };
  useEffect(() => {
    if (!playing) return undefined;
    let id;
    let last = null;
    let pos = live.current.value;
    const tick = (now) => {
      if (last !== null) pos += (Math.min(now - last, 100) / 1000) * ((max - min) / seconds);
      last = now;
      live.current.set(Math.min(pos, max));
      if (pos >= max) setPlaying(false);
      else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, min, max, seconds]);
  return {
    playing,
    stop: () => setPlaying(false),
    toggle: () => {
      if (!playing && value >= max - (max - min) * 1e-6) set(min);
      setPlaying(!playing);
    },
  };
}

export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * The value to draw: it glides to `target` (a number, or an object of numbers)
 * when that changes, so a drawing moves instead of jumping. Print the real
 * values in readouts; use these only for the picture.
 */
export function useSmooth(target, rate = 14) {
  const key = JSON.stringify(target);
  const [shown, setShown] = useState(target);
  const now = useRef(target);
  useEffect(() => {
    const goal = JSON.parse(key);
    if (JSON.stringify(now.current) === key) return undefined;
    let id;
    let last = null;
    const tick = (time) => {
      const k = reducedMotion() ? 1 : 1 - Math.exp((-rate * (last === null ? 16 : Math.min(time - last, 50))) / 1000);
      last = time;
      let done = true;
      const mix = (a, b) => {
        if (typeof a !== 'number' || typeof b !== 'number') return b;
        if (Math.abs(b - a) * (1 - k) < 0.001 * Math.max(1, Math.abs(b))) return b;
        done = false;
        return a + (b - a) * k;
      };
      const from = now.current;
      now.current = goal !== null && typeof goal === 'object'
        ? Object.fromEntries(Object.entries(goal).map(([n, v]) => [n, mix(from[n], v)]))
        : mix(from, goal);
      setShown(now.current);
      if (!done) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [key, rate]);
  return shown;
}

/**
 * Calls step(seconds since the last frame) while the element holding the
 * returned ref is on screen. Never runs for students who asked for less motion,
 * so the first frame has to make sense by itself.
 */
export function useFrame(step, on = true) {
  const ref = useRef(null);
  const live = useRef(step);
  live.current = step;
  useEffect(() => {
    if (!on || reducedMotion() || !ref.current || typeof IntersectionObserver === 'undefined') return undefined;
    let id = null;
    let last = null;
    const tick = (time) => {
      if (last !== null) live.current(Math.min(time - last, 50) / 1000);
      last = time;
      id = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      last = null;
      if (e.isIntersecting) id = requestAnimationFrame(tick);
    });
    seen.observe(ref.current);
    return () => { seen.disconnect(); cancelAnimationFrame(id); };
  }, [on]);
  return ref;
}

/** A row of number tiles: [[label, value, optional text class], …]. */
export function Stats({ items }) {
  return (
    <div className={`grid gap-2 mt-3 text-center ${items.length === 4 ? 'grid-cols-2 wide:grid-cols-4' : 'grid-cols-3'}`}>
      {items.map(([label, value, cls = 'text-content-primary']) => (
        <div key={label} className="p-2 rounded-md bg-base-800">
          <div className={`text-body font-semibold tabular-nums ${cls}`}>{value}</div>
          <div className="text-caption text-content-muted">{label}</div>
        </div>
      ))}
    </div>
  );
}
