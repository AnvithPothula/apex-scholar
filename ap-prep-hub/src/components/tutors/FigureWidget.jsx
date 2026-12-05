import React, { useEffect, useId, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Pause, Play, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  parseFigureSpec, arrowGeometry, layoutCallouts, PALETTE, STICKER_INK, FONT, LINE_H,
} from './figure/spec';
import { ART } from './figure/art';

/**
 * An illustrated figure the tutor writes or picks from the library
 * (```apex-figure): organelles and cells drawn like a textbook, labelled boxes,
 * molecules, ATP bursts, cycles and arrows inside compartments.
 *
 * It moves in two ways: arrows marked "flow" carry dots along them, and a
 * figure with "steps" builds itself up one stage at a time (Play, or Back and
 * Next). Anything with a note can be tapped to read it. Motion is off for
 * students who ask their system for reduced motion, and can be paused.
 */

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const STEP_MS = 3600;

function Lines({ lines, x, y, size = FONT, ...rest }) {
  const y0 = y - ((lines.length - 1) * LINE_H * (size / FONT)) / 2 + size * 0.35;
  return (
    <text x={x} y={y0} fontSize={size} textAnchor="middle" {...rest}>
      {lines.map((l, k) => <tspan key={k} x={x} dy={k ? LINE_H * (size / FONT) : 0}>{l}</tspan>)}
    </text>
  );
}

function star(cx, cy, r, points = 12) {
  return Array.from({ length: points * 2 }, (_, k) => {
    const a = (k * Math.PI) / points - Math.PI / 2;
    const rr = k % 2 ? r * 0.74 : r;
    return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
  }).join(' ');
}

function Art({ name, x, y, w, h, opacity }) {
  const art = ART[name];
  const stretch = art.stretch;
  const vb = stretch ? [w * 4, h * 4] : art.vb;
  return (
    <svg x={x - w / 2} y={y - h / 2} width={w} height={h} viewBox={`0 0 ${vb[0]} ${vb[1]}`}
      preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'} overflow="visible" opacity={opacity} aria-hidden="true">
      {art.draw(vb[0], vb[1])}
    </svg>
  );
}

function Item({ it }) {
  const p = PALETTE[it.color];
  if (it.kind === 'box') {
    return (
      <g>
        <rect x={it.x - it.w / 2} y={it.y - it.h / 2} width={it.w} height={it.h} rx="1.2" fill={p.fill} stroke={p.stroke} strokeWidth="0.35" />
        <Lines lines={it.lines} x={it.x} y={it.y} fill={STICKER_INK} fontWeight="600" />
      </g>
    );
  }
  if (it.kind === 'molecule') {
    return (
      <g>
        <rect x={it.x - it.w / 2} y={it.y - it.h / 2} width={it.w} height={it.h} rx={Math.min(it.h, it.w) / 2} fill={p.solid} stroke={p.stroke} strokeWidth="0.35" />
        <Lines lines={it.lines} x={it.x} y={it.y} fill={p.ink} fontWeight="700" />
      </g>
    );
  }
  if (it.kind === 'burst') {
    return (
      <g>
        <polygon points={star(it.x, it.y, it.w / 2)} fill={p.solid} stroke={p.stroke} strokeWidth="0.35" strokeLinejoin="round" />
        <Lines lines={it.lines} x={it.x} y={it.y} fill={p.ink} fontWeight="800" size={FONT * 0.9} />
      </g>
    );
  }
  if (it.kind === 'cycle') {
    const r = it.w / 2;
    return (
      <g>
        <circle cx={it.x} cy={it.y} r={r} fill={p.fill} fillOpacity="0.35" stroke={p.solid} strokeWidth="1.6" />
        <g className="figure-spin" style={{ transformOrigin: `${it.x}px ${it.y}px` }}>
          {[0, 1, 2].map((k) => {
            const a = (k * 2 * Math.PI) / 3;
            const hx = it.x + r * Math.cos(a);
            const hy = it.y + r * Math.sin(a);
            const t = a + Math.PI / 2; // clockwise tangent
            const pts = [[1.9, 0], [-1.3, 1.5], [-1.3, -1.5]]
              .map(([u, v]) => `${hx + u * Math.cos(t) - v * Math.sin(t)},${hy + u * Math.sin(t) + v * Math.cos(t)}`).join(' ');
            return <polygon key={k} points={pts} fill={p.solid} stroke={p.stroke} strokeWidth="0.2" />;
          })}
        </g>
        <Lines lines={it.lines} x={it.x} y={it.y} className="fill-content-primary" fontWeight="700" />
      </g>
    );
  }
  if (it.kind === 'text') {
    return <Lines lines={it.lines} x={it.x} y={it.y} size={FONT * it.size} className="fill-content-secondary" fontWeight={it.bold ? 700 : 600} />;
  }
  // Drawing, with an optional caption above, below or over it.
  const lbl = it.label && (it.labelAt === 'over'
    ? <Lines lines={[it.label]} x={it.x} y={it.y} fill={STICKER_INK} fontWeight="700" stroke="#ffffff" strokeWidth="0.7" paintOrder="stroke" />
    : <Lines lines={[it.label]} x={it.x} y={it.labelAt === 'above' ? it.y - it.h / 2 - LINE_H * 0.7 : it.y + it.h / 2 + LINE_H * 0.8}
      className="fill-content-primary" fontWeight="600" />);
  return <g><Art name={it.art} x={it.x} y={it.y} w={it.w} h={it.h} />{lbl}</g>;
}

function Region({ r }) {
  const p = PALETTE[r.color];
  const x0 = r.x - r.w / 2;
  const y0 = r.y - r.h / 2;
  let body;
  if (r.shape === 'box') body = <rect x={x0} y={y0} width={r.w} height={r.h} rx="2" fill={p.fill} fillOpacity="0.14" stroke={p.stroke} strokeWidth="0.3" strokeDasharray="1.2 0.8" />;
  else if (r.shape === 'blob') body = <ellipse cx={r.x} cy={r.y} rx={r.w / 2} ry={r.h / 2} fill={p.fill} fillOpacity="0.14" stroke={p.stroke} strokeWidth="0.3" />;
  else body = <Art name={r.shape} x={r.x} y={r.y} w={r.w} h={r.h} opacity={0.42} />;
  return (
    <g>
      {body}
      {r.label && (
        <text x={x0 + 1.5} y={r.labelAt === 'bottom' ? y0 + r.h - 1.6 : y0 + 3.4} fontSize={FONT * 0.9} fontWeight="700"
          className="fill-content-secondary" letterSpacing="0.05">{r.label}</text>
      )}
    </g>
  );
}

export default function FigureWidget({ spec: raw }) {
  const spec = useMemo(() => parseFigureSpec(raw), [raw]);
  const uid = useId().replace(/:/g, '');
  const [step, setStep] = useState(-1); // -1: the whole figure
  const [playing, setPlaying] = useState(false);
  const [moving, setMoving] = useState(() => !reducedMotion());
  const [picked, setPicked] = useState(null);
  const [zoom, setZoom] = useState(false); // phones: whole figure first, zoom in to read labels

  const steps = spec?.steps || [];
  useEffect(() => { setStep(-1); setPlaying(false); setPicked(null); }, [spec]); // a new figure starts whole
  useEffect(() => {
    if (!playing) return undefined;
    if (step >= steps.length - 1) { setPlaying(false); return undefined; }
    const t = setTimeout(() => setStep((s) => s + 1), step < 0 ? 0 : STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, steps.length]);

  const layout = useMemo(() => {
    if (!spec) return null;
    const boxes = Object.fromEntries(spec.items.map((it) => [it.id, it]));
    const arrows = spec.arrows.map((a) => ({ a, g: arrowGeometry(a, boxes) })).filter((x) => x.g);
    const callouts = spec.items.filter((it) => it.kind === 'art' && it.labels.length)
      .flatMap((it) => layoutCallouts(it, spec.height).map((c) => ({ ...c, owner: it.id })));
    const first = {};
    spec.steps.forEach((s, k) => s.show.forEach((id) => { if (first[id] === undefined) first[id] = k; }));
    return { arrows, callouts, first };
  }, [spec]);

  if (!spec) {
    return <p className="not-prose my-2 text-xs text-content-muted italic">(The tutor tried to draw a figure here, but it couldn't be displayed.)</p>;
  }

  const { arrows, callouts, first } = layout;
  const lit = new Set(spec.highlight.map((h) => h.toLowerCase()));
  const current = steps[step] ? new Set(steps[step].show) : null;
  // Visible once its step has come; dimmed when something else is in focus.
  const look = (id, part) => {
    const shown = step < 0 || first[id] === undefined || first[id] <= step;
    let opacity = shown ? 1 : 0;
    if (shown && current && first[id] !== undefined && !current.has(id)) opacity = 0.55;
    if (shown && !current && lit.size && !lit.has(id.toLowerCase()) && !(part && lit.has(part.toLowerCase()))) opacity = 0.3;
    return { opacity, transition: 'opacity 0.5s', pointerEvents: shown ? undefined : 'none' };
  };
  const glow = (id) => (current?.has(id) ? `url(#${uid}-glow)` : undefined);
  const tap = (title, note) => (note ? {
    role: 'button', tabIndex: 0, 'aria-label': `${title}: show details`, className: 'cursor-pointer', // not style: that would replace the step opacity
    onClick: () => setPicked({ title, note }),
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked({ title, note }); } },
  } : {});
  const animated = spec.arrows.some((a) => a.flow) || spec.items.some((it) => it.kind === 'cycle');
  const btn = 'inline-flex items-center gap-1 px-2 py-1 rounded-sm text-xs border border-border bg-base-800 hover:bg-base-750 text-content-primary disabled:opacity-40';
  const describe = [spec.title, spec.caption, `Shows: ${[...spec.regions, ...spec.items].map((x) => x.label).filter(Boolean).join(', ')}`].filter(Boolean).join('. ');

  return (
    <div className="not-prose my-4 w-[44rem] max-w-full rounded-lg border border-border-strong bg-base-900 overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 px-3 py-2 border-b border-border bg-base-850">
        <ImageIcon className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-content-primary flex-1 min-w-[8rem]">{spec.title || 'Figure'}</span>
        <button type="button" className={`${btn} sm:hidden`} onClick={() => setZoom((z) => !z)} aria-pressed={zoom}>
          {zoom ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}{zoom ? 'Fit' : 'Zoom'}
        </button>
        {animated && (
          <button type="button" className={btn} onClick={() => setMoving((m) => !m)} aria-pressed={!moving}>
            {moving ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}{moving ? 'Pause motion' : 'Motion'}
          </button>
        )}
        {steps.length > 0 && (
          <>
            <button type="button" className={btn} onClick={() => { if (step >= steps.length - 1) setStep(-1); setPlaying((p) => !p); }}>
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}{playing ? 'Pause' : step >= 0 && step < steps.length - 1 ? 'Resume' : 'Play steps'}
            </button>
            <button type="button" className={btn} aria-label="Previous step" disabled={step < 0} onClick={() => { setPlaying(false); setStep((s) => s - 1); }}>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button type="button" className={btn} aria-label="Next step" disabled={step >= steps.length - 1} onClick={() => { setPlaying(false); setStep((s) => s + 1); }}>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>

      <div className="overflow-x-auto bg-base-950">
        <svg viewBox={`0 0 100 ${spec.height}`} className={`block w-full h-auto ${zoom ? 'min-w-[34rem]' : ''} ${moving ? '' : 'figure-still'}`} role="img" aria-label={describe}>
          <defs>
            <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="0.9" floodColor="#2dd4bf" floodOpacity="0.95" />
            </filter>
          </defs>

          {spec.regions.map((r) => (
            <g key={r.id} style={look(r.id)} {...tap(r.label, r.note)}><Region r={r} /></g>
          ))}

          {arrows.map(({ a, g }) => {
            const col = a.color ? PALETTE[a.color].solid : null;
            const head = (x, y, ang) => {
              const L = 1.5 + a.width;
              const pts = [[0, 0], [-L, L * 0.55], [-L, -L * 0.55]]
                .map(([u, v]) => `${x + u * Math.cos(ang) - v * Math.sin(ang)},${y + u * Math.sin(ang) + v * Math.cos(ang)}`).join(' ');
              return <polygon points={pts} fill="currentColor" />;
            };
            const dur = Math.max(1.2, g.length / 12);
            return (
              <g key={a.id} style={{ ...look(a.id), color: col || undefined }} className={col ? '' : 'text-content-secondary'} filter={glow(a.id)}>
                <path d={g.d} fill="none" stroke="currentColor" strokeWidth={a.width} strokeLinecap="round" strokeDasharray={a.dashed ? '1.4 1' : undefined} />
                {a.head && head(g.end.x, g.end.y, g.angle)}
                {a.both && head(g.start.x, g.start.y, g.startAngle)}
                {a.flow && moving && [0, 1, 2].map((k) => (
                  <circle key={k} r={0.55 + a.width * 0.45} fill="currentColor" stroke="#ffffff" strokeWidth="0.15">
                    <animateMotion dur={`${dur}s`} begin={`${(-k * dur) / 3}s`} repeatCount="indefinite" path={g.d} />
                  </circle>
                ))}
              </g>
            );
          })}

          {spec.items.map((it) => (
            <g key={it.id} style={look(it.id)} filter={glow(it.id)} {...tap(it.label || ART[it.art]?.label, it.note)}>
              <Item it={it} />
            </g>
          ))}

          {callouts.map((c) => {
            const on = lit.has(c.part.toLowerCase());
            const left = c.side === 'left';
            return (
              <g key={`${c.owner}-${c.part}`} style={look(c.owner, c.part)} {...tap(c.text, c.note)}>
                <path d={`M${c.lx + (left ? 0.6 : -0.6)} ${c.ly} L${c.ax} ${c.ay}`} fill="none" strokeWidth="0.22" className="stroke-content-muted" />
                <circle cx={c.ax} cy={c.ay} r={on ? 1.1 : 0.5} className={on ? 'fill-primary-400' : 'fill-content-primary'} />
                <text x={c.lx} y={c.ly - ((c.lines.length - 1) * LINE_H) / 2 + FONT * 0.35} fontSize={FONT} textAnchor={left ? 'end' : 'start'}
                  fontWeight={on ? 700 : 600} className={on ? 'fill-primary-400' : 'fill-content-primary'}>
                  {c.lines.map((l, k) => <tspan key={k} x={c.lx} dy={k ? LINE_H : 0}>{l}</tspan>)}
                </text>
              </g>
            );
          })}

          {arrows.filter(({ a }) => a.label).map(({ a, g }) => (
            <text key={`${a.id}-label`} x={g.mid.x} y={g.mid.y + FONT * 0.3} fontSize={FONT * 0.82} textAnchor="middle" fontWeight="600"
              className="fill-content-primary stroke-base-950" strokeWidth="0.8" paintOrder="stroke" style={look(a.id)}>
              {a.label}
            </text>
          ))}
        </svg>
      </div>

      {(picked || (steps.length > 0) || spec.caption) && (
        <div className="px-3 py-2 text-sm space-y-1.5 border-t border-border">
          {steps.length > 0 && (
            <p className="text-content-secondary" aria-live="polite">
              {step >= 0
                ? <><span className="font-semibold text-primary-400">Step {step + 1} of {steps.length}.</span> {steps[step].text}</>
                : <span className="text-content-muted">Press Play steps to build this one stage at a time.</span>}
            </p>
          )}
          {picked && (
            <div className="flex items-start gap-2 rounded-md bg-base-850 border border-border px-2.5 py-1.5" aria-live="polite">
              <p className="flex-1 text-content-secondary"><span className="font-semibold text-content-primary">{picked.title}:</span> {picked.note}</p>
              <button type="button" aria-label="Close" onClick={() => setPicked(null)} className="text-content-muted hover:text-content-primary">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          {spec.caption && <p className="text-xs text-content-muted">{spec.caption}</p>}
        </div>
      )}
    </div>
  );
}
