import React, { useId, useMemo } from 'react';
import { ArrowDown, Workflow } from 'lucide-react';
import { parseDiagramSpec } from '../../utils/widgetSpec';

/**
 * A still process diagram the tutor writes (```apex-diagram). The tutor only
 * lists the stages; the app does the layout, so nothing overlaps:
 *  - "cycle": numbered stages on a ring with arrows (cell cycle, Krebs cycle,
 *    water cycle, business cycle), notes listed underneath;
 *  - "flow": stages top to bottom (signal transduction, how a bill becomes law).
 */

// Compact so the text stays readable when a phone shrinks the ring to ~260px.
const W = 360;
const H = 290;
const C = { x: 180, y: 145 };
const R = 78;
const LINE = 11; // characters per label line

/**
 * Split a label into lines of about LINE characters (at most three). Long
 * words break after a hyphen: "alpha-Ketoglutarate" -> "alpha-", "Ketoglutarate".
 */
export function lines(label) {
  const out = [];
  const words = label.split(/\s+/).flatMap((w) => (w.length > LINE ? w.split(/(?<=-)/) : [w]));
  const join = (a, b) => (a.endsWith('-') ? a + b : `${a} ${b}`);
  while (words.length && out.length < 3) {
    let line = words.shift();
    while (words.length && join(line, words[0]).length <= LINE) line = join(line, words.shift());
    out.push(line);
  }
  if (words.length) out[out.length - 1] += '…';
  return out;
}

export default function DiagramWidget({ spec: raw }) {
  const spec = useMemo(() => parseDiagramSpec(raw), [raw]);
  const uid = useId();
  if (!spec) {
    return <p className="not-prose my-2 text-xs text-content-muted italic">(The tutor tried to draw a diagram here, but it couldn't be displayed.)</p>;
  }
  const { nodes } = spec;

  return (
    <div className="not-prose my-4 w-[36rem] max-w-full rounded-lg border border-border-strong bg-base-900 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-base-850">
        <Workflow className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-content-primary">{spec.title || 'Diagram'}</span>
      </div>

      {spec.layout === 'flow' ? (
        <ol className="p-3 space-y-1">
          {nodes.map((n, i) => (
            <li key={i}>
              <div className="rounded-md border border-border bg-base-850 px-3 py-2">
                <p className="text-sm font-medium text-content-primary"><span className="text-primary-400 mr-1.5">{i + 1}.</span>{n.label}</p>
                {n.note && <p className="text-xs text-content-secondary mt-0.5">{n.note}</p>}
              </div>
              {i < nodes.length - 1 && <ArrowDown className="mx-auto my-0.5 w-4 h-4 text-content-muted" strokeWidth={1.5} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      ) : (
        <>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[26rem] mx-auto block h-auto" role="img"
            aria-label={`${spec.title || 'Cycle'}: ${nodes.map((n) => n.label).join(', then ')}, then back to ${nodes[0].label}`}>
            <defs>
              <marker id={`${uid}-head`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,0L10,5L0,10z" fill="currentColor" className="text-content-muted" />
              </marker>
            </defs>
            {nodes.map((_, i) => {
              // Arc from just past node i to just before node i+1, clockwise.
              const step = (2 * Math.PI) / nodes.length;
              const gap = Math.min(0.3, step * 0.3);
              const a0 = -Math.PI / 2 + i * step + gap;
              const a1 = -Math.PI / 2 + (i + 1) * step - gap;
              const p = (a) => `${C.x + R * Math.cos(a)},${C.y + R * Math.sin(a)}`;
              return <path key={i} d={`M${p(a0)}A${R},${R} 0 0,1 ${p(a1)}`} fill="none" stroke="currentColor" strokeWidth="1.5"
                className="text-content-muted" markerEnd={`url(#${uid}-head)`} />;
            })}
            {nodes.map((n, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length;
              const x = C.x + R * Math.cos(a);
              const y = C.y + R * Math.sin(a);
              const cos = Math.cos(a);
              const lx = C.x + (R + 24) * cos;
              const ly = C.y + (R + 26) * Math.sin(a);
              const anchor = Math.abs(cos) < 0.3 ? 'middle' : cos > 0 ? 'start' : 'end';
              const ls = lines(n.label);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="13" fill="currentColor" className="text-primary-500" />
                  <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor" className="text-base-950">{i + 1}</text>
                  <text x={lx} y={ly + 4.5 - (ls.length - 1) * 7.5} textAnchor={anchor} fontSize="13" fill="currentColor" className="text-content-primary">
                    {ls.map((l, k) => {
                      // Squeeze a line that would run off the canvas (about 7 units a character).
                      const room = anchor === 'start' ? W - lx - 4 : anchor === 'end' ? lx - 4 : W - 8;
                      return <tspan key={k} x={lx} dy={k ? 15 : 0} {...(l.length * 7 > room ? { textLength: room, lengthAdjust: 'spacingAndGlyphs' } : {})}>{l}</tspan>;
                    })}
                  </text>
                </g>
              );
            })}
          </svg>
          {nodes.some((n) => n.note) && (
            <ol className="px-4 pb-3 space-y-1 text-xs text-content-secondary">
              {nodes.map((n, i) => n.note && (
                <li key={i}><span className="text-primary-400 font-semibold mr-1">{i + 1}.</span><span className="text-content-primary">{n.label}:</span> {n.note}</li>
              ))}
            </ol>
          )}
        </>
      )}
    </div>
  );
}
