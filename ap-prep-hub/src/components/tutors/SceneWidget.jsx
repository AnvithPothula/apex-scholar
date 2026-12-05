import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Shapes } from 'lucide-react';
import { parseSceneSpec } from '../../utils/widgetSpec';
import { fmt } from './GraphWidget';
import { COLOR_CLASS } from './ChartWidget';
import { ART } from './figure/art';

/**
 * A moving picture the tutor writes (```apex-scene): a pendulum swinging, a
 * wave travelling, a projectile in flight, particles spreading out. Shapes sit
 * on a 100 x 60 canvas and their coordinates are expressions in the sliders,
 * t (seconds) and i (copy index), compiled by utils/mathExpr, never eval'd.
 * Without t it is a still labelled diagram that the sliders reshape.
 */

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function evalShape(s, scope) {
  const v = {};
  for (const k of ['x', 'y', 'r', 'w', 'h', 'x1', 'y1', 'x2', 'y2']) {
    if (!s[k]) continue;
    let n;
    try { n = s[k](scope); } catch { return null; }
    if (!Number.isFinite(n)) return null;
    v[k] = n;
  }
  return v;
}

function textOf(parts, scope) {
  return parts.map((p) => {
    if (typeof p === 'string') return p;
    try { return fmt(p.fn(scope)); } catch { return '—'; }
  }).join('');
}

function Shape({ s, v, scope }) {
  const cls = COLOR_CLASS[s.color];
  if (s.type === 'circle') return <circle cx={v.x} cy={v.y} r={Math.max(0, v.r)} className={cls} fill={s.fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="0.5" />;
  if (s.type === 'rect') {
    return <rect x={Math.min(v.x, v.x + v.w)} y={Math.min(v.y, v.y + v.h)} width={Math.abs(v.w)} height={Math.abs(v.h)} rx="0.6"
      className={cls} fill={s.fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="0.5" />;
  }
  if (s.type === 'art') {
    const art = ART[s.art];
    const w = Math.max(0, v.w);
    const h = art.stretch ? w / 5 : (w * art.vb[1]) / art.vb[0];
    const vb = art.stretch ? [w * 4, h * 4] : art.vb;
    return (
      <svg x={v.x - w / 2} y={v.y - h / 2} width={w} height={h} viewBox={`0 0 ${vb[0]} ${vb[1]}`} overflow="visible" aria-hidden="true">
        {art.draw(vb[0], vb[1])}
      </svg>
    );
  }
  if (s.type === 'text') return <text x={v.x} y={v.y} fontSize="3.4" textAnchor="middle" fill="currentColor" className={cls}>{textOf(s.text, scope)}</text>;
  const line = <line x1={v.x1} y1={v.y1} x2={v.x2} y2={v.y2} stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" />;
  if (s.type === 'line') return <g className={cls}>{line}</g>;
  // Arrow: a head drawn at (x2, y2) pointing along the line.
  const a = Math.atan2(v.y2 - v.y1, v.x2 - v.x1);
  const head = [a + 2.7, a - 2.7].map((b) => `${v.x2 + 2.2 * Math.cos(b)},${v.y2 + 2.2 * Math.sin(b)}`);
  return <g className={cls}>{line}<polygon points={`${v.x2},${v.y2} ${head.join(' ')}`} fill="currentColor" /></g>;
}

export default function SceneWidget({ spec: raw }) {
  const spec = useMemo(() => parseSceneSpec(raw), [raw]);
  const uid = useId();
  const [values, setValues] = useState(() => Object.fromEntries((spec?.params || []).map((p) => [p.name, p.value])));
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(() => Boolean(spec?.usesTime) && !reducedMotion());
  const start = useRef(null);

  useEffect(() => {
    if (!playing) return undefined;
    let frame;
    start.current = performance.now() - t * 1000;
    const tick = (now) => {
      setT((now - start.current) / 1000);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // t is read once when play starts, so pausing resumes where it stopped.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  if (!spec) {
    return <p className="not-prose my-2 text-xs text-content-muted italic">(The tutor tried to draw a visual here, but it couldn't be displayed.)</p>;
  }

  const base = { ...values, t };
  const btn = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-xs border border-border bg-base-800 hover:bg-base-750 text-content-primary';

  return (
    <div className="not-prose my-4 w-[36rem] max-w-full rounded-lg border border-border-strong bg-base-900 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-base-850">
        <Shapes className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-content-primary flex-1">{spec.title || 'Visual'}</span>
        {spec.usesTime && (
          <>
            <button type="button" className={btn} onClick={() => setPlaying((p) => !p)}>
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}{playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" className={btn} aria-label="Restart" onClick={() => { setT(0); start.current = performance.now(); }}>
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>

      <svg viewBox="0 0 100 60" className="w-full h-auto bg-base-950" role="img" aria-label={[spec.title, spec.caption].filter(Boolean).join('. ') || 'Visual'}>
        {spec.shapes.flatMap((s, k) => Array.from({ length: s.repeat }, (_, i) => {
          const scope = { ...base, i };
          const v = evalShape(s, scope);
          return v && <Shape key={`${k}-${i}`} s={s} v={v} scope={scope} />;
        }))}
      </svg>

      {(spec.readouts.length > 0 || spec.caption) && (
        <div className="px-3 py-2 text-xs space-y-1">
          {spec.readouts.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {spec.readouts.map((r) => {
                let v;
                try { v = r.fn({ ...base, i: 0 }); } catch { v = NaN; }
                return <span key={r.label} className="text-content-secondary">{r.label}: <span className="font-mono text-content-primary">{fmt(v)}</span>{r.unit && ` ${r.unit}`}</span>;
              })}
            </div>
          )}
          {spec.caption && <p className="text-content-muted">{spec.caption}</p>}
        </div>
      )}

      {spec.params.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 px-3 py-3 border-t border-border bg-base-850">
          {spec.params.map((p) => (
            <div key={p.name}>
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <label htmlFor={`${uid}-${p.name}`} className="text-xs text-content-secondary">{p.label}</label>
                <span className="text-xs font-mono text-content-primary">{fmt(values[p.name])}</span>
              </div>
              <input id={`${uid}-${p.name}`} type="range" min={p.min} max={p.max} step={p.step} value={values[p.name]}
                onChange={(e) => setValues((v) => ({ ...v, [p.name]: Number(e.target.value) }))} className="w-full accent-primary-500" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
