/**
 * ```apex-figure: an illustrated diagram the tutor writes, or one it picks
 * from the library (figures.js) by name. The same parser and renderer serve
 * both, so the hand-built library figures are also the proof that the format
 * can draw a textbook figure.
 *
 * Everything sits on a canvas 100 wide (default 60 tall); x and y are always
 * the CENTRE of a thing. The tutor names what goes where; the app sizes boxes
 * to their text, clips arrows to box edges, and lays out leader-line labels on
 * drawings, so it never has to do geometry it would get wrong.
 *
 * Pure: no React. A spec that cannot be drawn returns null and the widget
 * shows a quiet note instead of a half-drawn figure.
 */

import { parseModelJson } from '../../../utils/widgetSpec';
import { ART, ART_NAMES, artName } from './art';
import { FIGURES, figureName } from './figures';

export const FONT = 2.6;           // label size, canvas units
export const CHAR = FONT * 0.56;   // average character width
export const LINE_H = FONT * 1.25;

// Fixed, textbook colours. A sticker is a pale fill with dark text; "solid" is
// for molecules and bursts.
export const PALETTE = {
  green: { fill: '#bbf7d0', stroke: '#15803d', solid: '#22c55e', ink: '#052e16' },
  blue: { fill: '#bfdbfe', stroke: '#1d4ed8', solid: '#3b82f6', ink: '#ffffff' },
  red: { fill: '#fecaca', stroke: '#b91c1c', solid: '#ef4444', ink: '#ffffff' },
  orange: { fill: '#fed7aa', stroke: '#c2410c', solid: '#f97316', ink: '#ffffff' },
  yellow: { fill: '#fef08a', stroke: '#a16207', solid: '#facc15', ink: '#1c1917' },
  purple: { fill: '#ddd6fe', stroke: '#6d28d9', solid: '#8b5cf6', ink: '#ffffff' },
  teal: { fill: '#99f6e4', stroke: '#0f766e', solid: '#14b8a6', ink: '#042f2e' },
  pink: { fill: '#fbcfe8', stroke: '#be185d', solid: '#ec4899', ink: '#ffffff' },
  brown: { fill: '#e7d3b8', stroke: '#78350f', solid: '#a16207', ink: '#ffffff' },
  gray: { fill: '#e2e8f0', stroke: '#475569', solid: '#64748b', ink: '#ffffff' },
};
const COLOR_ALIAS = { primary: 'teal', info: 'blue', warning: 'yellow', error: 'red', success: 'green', muted: 'gray', grey: 'gray', violet: 'purple' };
export const STICKER_INK = '#0f172a';

const KIND_COLOR = { box: 'blue', molecule: 'blue', burst: 'yellow', cycle: 'orange', text: 'gray', art: 'gray' };
const KINDS = Object.keys(KIND_COLOR);

const finite = (v) => typeof v === 'number' && Number.isFinite(v);
const num = (v) => (typeof v === 'string' && v.trim() !== '' ? Number(v) : v);
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : (finite(v) ? String(v) : ''));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function colorName(v, fallback = 'blue') {
  const k = String(v ?? '').toLowerCase().trim();
  if (PALETTE[k]) return k;
  if (COLOR_ALIAS[k]) return COLOR_ALIAS[k];
  return fallback;
}

// ---- chemistry text ---------------------------------------------------------

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub = (s) => s.replace(/\d/g, (d) => SUB[d]);
const sup = (s) => s.replace(/\d/g, (d) => SUP[d]).replace(/\+/g, '⁺').replace(/[-−]/g, '⁻');
// Names with digits that are not formulas.
const NOT_FORMULA = new Set(['G3P', 'IP3', 'PS1', 'PS2', 'F1', 'F0', 'B12', 'CD4', 'CD8', 'MHC1', 'MHC2', 'P53', 'H1N1', 'COVID19']);
const FORMULA = /^(\(?[A-Z][a-z]?\d*\)?\d*)+$/;
const ELEMENT = /^[A-Z][a-z]?$/;

function chemToken(tok) {
  if (NOT_FORMULA.has(tok) || /\d{3}/.test(tok)) return tok;
  let base = tok;
  let charge = '';
  const m = /^(.*?[A-Za-z)])(\d*[+-])$/.exec(tok);
  if (m && (/[A-Z]/.test(m[1]) || /^\d*e$/.test(m[1])) && m[1].length <= 8) {
    base = m[1];
    charge = m[2];
    // Fe3+ and Ca2+: one element, so the digits are the charge. NO3- and
    // NH4+: a group, so the digits are a subscript and only the sign is charge.
    if (!ELEMENT.test(base) && base !== 'e' && /^\d/.test(charge)) {
      base += charge.slice(0, -1);
      charge = charge.slice(-1);
    }
  }
  if (FORMULA.test(base) && /\d/.test(base)) base = base.replace(/([A-Za-z)])(\d+)/g, (_, a, d) => a + sub(d));
  return base + (charge ? sup(charge) : '');
}

/**
 * Plain text to display text: CO2 → CO₂, NADP+ → NADP⁺, Ca2+ → Ca²⁺,
 * C6H12O6 → C₆H₁₂O₆. Explicit "_2" and "^2+" work too. Unicode sub- and
 * superscripts, so the same string works in SVG, HTML and aria labels.
 */
export function chem(text) {
  const s = String(text ?? '');
  if (/[_^]/.test(s)) {
    return s.replace(/_\{([^}]*)\}|_(\d+)/g, (_, a, b) => sub(a ?? b))
      .replace(/\^\{([^}]*)\}|\^(\d*[+-]|\d+)/g, (_, a, b) => sup(a ?? b));
  }
  return s.replace(/[A-Za-z0-9()]+[+-]?(?=$|[\s,.;:!?/→=)\]'])/g, (tok) => chemToken(tok));
}

/** Words into at most maxLines lines of about max characters. */
export function wrap(text, max = 16, maxLines = 3) {
  const words = String(text ?? '').split(/\s+/).filter(Boolean);
  const out = [];
  while (words.length && out.length < maxLines) {
    let line = words.shift();
    while (words.length && `${line} ${words[0]}`.length <= max) line += ` ${words.shift()}`;
    out.push(line);
  }
  if (words.length) out[out.length - 1] += '…';
  return out;
}

const widthOf = (lines, f = FONT) => Math.max(0, ...lines.map((l) => l.length)) * f * 0.56;

// ---- geometry ---------------------------------------------------------------

/** The point where a line from the centre of `box` towards (tx, ty) leaves it. */
export function edgePoint(box, tx, ty, pad = 0.8) {
  const dx = tx - box.x;
  const dy = ty - box.y;
  if (!dx && !dy) return { x: box.x, y: box.y };
  if (box.round) {
    const r = box.w / 2 + pad;
    const d = Math.hypot(dx, dy);
    return { x: box.x + (dx / d) * r, y: box.y + (dy / d) * r };
  }
  const hw = box.w / 2 + pad;
  const hh = box.h / 2 + pad;
  const s = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
  return { x: box.x + dx * s, y: box.y + dy * s };
}

/**
 * The path for an arrow between two items (or fixed points), clipped to their
 * edges. curve bends it sideways (fraction of its length; + bends left).
 */
export function arrowGeometry(a, boxes) {
  const at = (end) => (typeof end === 'string' ? boxes[end] : { x: end[0], y: end[1], w: 0, h: 0, point: true });
  const A = at(a.from);
  const B = at(a.to);
  if (!A || !B) return null;
  const len0 = Math.hypot(B.x - A.x, B.y - A.y) || 1;
  // Control point, offset from the midpoint at right angles to the line.
  const nx = -(B.y - A.y) / len0;
  const ny = (B.x - A.x) / len0;
  const c = { x: (A.x + B.x) / 2 + nx * a.curve * len0, y: (A.y + B.y) / 2 + ny * a.curve * len0 };
  const s = A.point ? A : edgePoint(A, a.curve ? c.x : B.x, a.curve ? c.y : B.y);
  const e = B.point ? B : edgePoint(B, a.curve ? c.x : A.x, a.curve ? c.y : A.y, 1.2);
  const d = a.curve ? `M${s.x} ${s.y} Q${c.x} ${c.y} ${e.x} ${e.y}` : `M${s.x} ${s.y} L${e.x} ${e.y}`;
  // Midpoint of the curve (t = 0.5) for the label.
  const mid = a.curve
    ? { x: 0.25 * s.x + 0.5 * c.x + 0.25 * e.x, y: 0.25 * s.y + 0.5 * c.y + 0.25 * e.y }
    : { x: (s.x + e.x) / 2, y: (s.y + e.y) / 2 };
  const from = a.curve ? c : s;
  const to = a.curve ? c : e;
  return {
    d,
    start: s,
    end: e,
    mid,
    length: Math.hypot(e.x - s.x, e.y - s.y),
    angle: Math.atan2(e.y - from.y, e.x - from.x),
    startAngle: Math.atan2(s.y - to.y, s.x - to.x),
  };
}

/** Where a drawing's part sits on the canvas (the drawing is centred and kept in proportion). */
export function partPoint(item, part) {
  const art = ART[item.art];
  const [vw, vh] = art.vb;
  const s = Math.min(item.w / vw, item.h / vh);
  const x0 = item.x - (vw * s) / 2;
  const y0 = item.y - (vh * s) / 2;
  return { x: x0 + part.at[0] * s, y: y0 + part.at[1] * s };
}

/**
 * Leader-line labels for a drawing: parts on its left half are labelled to
 * the left, the rest to the right, spread so no two labels overlap.
 */
export function layoutCallouts(item, height, width = 100) {
  const art = ART[item.art];
  const x0 = item.x - item.w / 2;
  const x1 = item.x + item.w / 2;
  const list = item.labels.map((id) => {
    const part = art.parts[id];
    const p = partPoint(item, part);
    const text = chem(id.charAt(0).toUpperCase() + id.slice(1));
    return { part: id, text, lines: wrap(text, 14, 2), note: chem(part.note || ''), ax: p.x, ay: p.y, prefer: part.side };
  });
  const roomL = x0 - 2;
  const roomR = width - x1 - 2;
  const need = (c) => widthOf(c.lines) + 1;
  for (const c of list) {
    let side = c.prefer || (c.ax < item.x ? 'left' : 'right');
    if (side === 'left' && need(c) > roomL && roomR > roomL) side = 'right';
    if (side === 'right' && need(c) > roomR && roomL > roomR) side = 'left';
    c.side = side;
  }
  const tall = (c) => c.lines.length * LINE_H + 0.9;
  for (const side of ['left', 'right']) {
    const col = list.filter((c) => c.side === side).sort((a, b) => a.ay - b.ay);
    // Push down to clear the one above, then back up from the bottom edge.
    col.forEach((c, k) => { c.ly = Math.max(c.ay, k ? col[k - 1].ly + (tall(col[k - 1]) + tall(c)) / 2 : tall(c) / 2 + 0.5); });
    for (let k = col.length - 1; k >= 0; k -= 1) {
      const limit = k === col.length - 1 ? height - tall(col[k]) / 2 - 0.5 : col[k + 1].ly - (tall(col[k]) + tall(col[k + 1])) / 2;
      if (col[k].ly > limit) col[k].ly = limit;
    }
    col.forEach((c) => {
      c.ly = Math.max(tall(c) / 2 + 0.5, c.ly);
      c.lx = side === 'left' ? x0 - 2 : x1 + 2;
    });
  }
  return list;
}

// ---- parsing ----------------------------------------------------------------

function parseItem(it, k, H) {
  if (!it || typeof it !== 'object') return null;
  let kind = KINDS.includes(it.kind) ? it.kind : (it.art ? 'art' : it.kind === 'label' ? 'text' : 'box');
  let art = null;
  if (kind === 'art') {
    art = artName(it.art);
    if (!art) kind = 'box'; // unknown drawing: still show its label in a box
  }
  const label = chem(str(it.label, 60) || (kind === 'box' && !art ? str(it.art, 40) : ''));
  if (!label && kind !== 'art') return null;
  const item = {
    id: str(it.id, 40) || `item${k + 1}`,
    kind,
    label,
    note: chem(str(it.note, 320)),
    color: colorName(it.color, KIND_COLOR[kind]),
    x: clamp(finite(num(it.x)) ? num(it.x) : 50, 0, 100),
    y: clamp(finite(num(it.y)) ? num(it.y) : H / 2, 0, H),
    bold: it.bold === true,
  };
  const w = finite(num(it.w)) && num(it.w) > 0 ? Math.min(100, num(it.w)) : null;
  const h = finite(num(it.h)) && num(it.h) > 0 ? Math.min(H, num(it.h)) : null;
  if (kind === 'box') {
    item.lines = wrap(label, w ? Math.max(4, Math.floor((w - 3) / CHAR)) : 16, 4);
    item.w = Math.max(w || clamp(widthOf(item.lines) + 4, 8, 36), widthOf(item.lines) + 2); // a long word never spills out
    item.h = h || item.lines.length * LINE_H + 2.6;
  } else if (kind === 'molecule') {
    item.lines = wrap(label, 18, 2);
    item.w = Math.max(w || clamp(widthOf(item.lines) + 5, 7, 34), widthOf(item.lines) + 3);
    item.h = h || item.lines.length * LINE_H + 2.4;
  } else if (kind === 'burst') {
    item.lines = wrap(label, 8, 2);
    item.w = item.h = w || clamp(widthOf(item.lines) + 6, 10, 22);
    item.round = true;
  } else if (kind === 'cycle') {
    item.lines = wrap(label, 10, 3);
    item.w = item.h = w || clamp(widthOf(item.lines) + 8, 14, 40);
    item.round = true;
  } else if (kind === 'text') {
    item.size = it.size === 'large' ? 1.25 : it.size === 'small' ? 0.85 : 1;
    item.lines = wrap(label, w ? Math.max(4, Math.floor(w / (CHAR * item.size))) : 40, 4);
    item.w = widthOf(item.lines, FONT * item.size) + 1;
    item.h = item.lines.length * LINE_H * item.size + 0.5;
  } else {
    item.art = art;
    item.labelAt = ['over', 'above', 'below'].includes(it.labelAt) ? it.labelAt : 'below';
    const [vw, vh] = ART[art].vb;
    item.w = w || (h ? (h * vw) / vh : 24);
    item.h = h || (item.w * vh) / vw;
    item.lines = [];
    const parts = Object.keys(ART[art].parts);
    const want = it.labels === true || it.labels === 'all' ? parts
      : (Array.isArray(it.labels) ? it.labels : []).map((p) => parts.find((n) => n.toLowerCase() === String(p).toLowerCase().trim())).filter(Boolean);
    item.labels = [...new Set(want)].slice(0, 12);
  }
  return item;
}

function parseRegion(r, k, H) {
  if (!r || typeof r !== 'object') return null;
  const w = clamp(finite(num(r.w)) ? num(r.w) : 40, 4, 100);
  const h = clamp(finite(num(r.h)) ? num(r.h) : 30, 4, H);
  const shape = artName(r.shape) || (['box', 'blob'].includes(r.shape) ? r.shape : 'box');
  return {
    id: str(r.id, 40) || `region${k + 1}`,
    label: chem(str(r.label, 50)),
    note: chem(str(r.note, 320)),
    shape,
    color: colorName(r.color, 'gray'),
    x: clamp(finite(num(r.x)) ? num(r.x) : 50, 0, 100),
    y: clamp(finite(num(r.y)) ? num(r.y) : H / 2, 0, H),
    w,
    h,
    labelAt: r.labelAt === 'bottom' ? 'bottom' : 'top',
  };
}

const end = (v, ids) => {
  if (typeof v === 'string' && ids.has(v.trim())) return v.trim();
  if (Array.isArray(v) && v.length === 2 && v.every((n) => finite(num(n)))) return [num(v[0]), num(v[1])];
  return null;
};

/**
 * @returns {null | {title, caption, height, regions, items, arrows, steps, highlight: string[], library: string|null}}
 */
export function parseFigureSpec(raw) {
  let spec = typeof raw === 'string' ? parseModelJson(raw) : raw;
  if (!spec || typeof spec !== 'object') return null;
  let library = null;
  if (spec.use) {
    const name = figureName(spec.use);
    if (name) {
      library = name;
      const base = FIGURES[name];
      spec = {
        ...base.spec,
        // Always the figure's own title and caption: a retitled figure once
        // showed photosynthesis and respiration as "The Cell Cycle".
        title: base.title,
        caption: base.spec.caption,
        highlight: spec.highlight,
        // The tutor may hide the step-through for a quick still picture.
        steps: spec.steps === false ? [] : base.spec.steps,
      };
    } else if (!Array.isArray(spec.items)) {
      return null;
    }
  }
  const H = clamp(finite(num(spec.height)) ? num(spec.height) : 60, 30, 100);
  const regions = (Array.isArray(spec.regions) ? spec.regions : []).slice(0, 8).map((r, k) => parseRegion(r, k, H)).filter(Boolean);
  const items = (Array.isArray(spec.items) ? spec.items : []).slice(0, 36).map((it, k) => parseItem(it, k, H)).filter(Boolean);
  if (!items.length && !regions.length) return null;
  // Duplicate ids would make arrows ambiguous: later ones get a suffix.
  const seen = new Set();
  [...regions, ...items].forEach((x) => {
    let id = x.id;
    for (let n = 2; seen.has(id); n += 1) id = `${x.id}-${n}`;
    x.id = id;
    seen.add(id);
  });
  const itemIds = new Set(items.map((i) => i.id));
  const arrows = (Array.isArray(spec.arrows) ? spec.arrows : []).slice(0, 40).map((a, k) => {
    if (!a || typeof a !== 'object') return null;
    const from = end(a.from, itemIds);
    const to = end(a.to, itemIds);
    if (!from || !to) return null;
    const curve = finite(num(a.curve)) ? clamp(num(a.curve), -1, 1) : 0;
    const id = str(a.id, 40) || (typeof from === 'string' && typeof to === 'string' ? `${from}>${to}` : `arrow${k + 1}`);
    return {
      id: seen.has(id) ? `${id}-${k}` : id,
      from,
      to,
      curve,
      label: chem(str(a.label, 40)),
      color: a.color ? colorName(a.color, 'gray') : null,
      flow: a.flow === true,
      dashed: a.dashed === true,
      head: a.head !== false,
      both: a.both === true,
      width: finite(num(a.width)) ? clamp(num(a.width), 0.2, 3) : 0.6,
    };
  }).filter(Boolean);
  arrows.forEach((a) => seen.add(a.id));
  const steps = (Array.isArray(spec.steps) ? spec.steps : []).slice(0, 12).map((s) => ({
    text: chem(str(s && s.text, 400)),
    show: (Array.isArray(s && s.show) ? s.show : []).map((id) => String(id).trim()).filter((id) => seen.has(id)),
  })).filter((s) => s.text);
  // One step is not a build-up: show it as a still picture.
  if (steps.length < 2) steps.length = 0;
  const highlight = (Array.isArray(spec.highlight) ? spec.highlight : typeof spec.highlight === 'string' ? [spec.highlight] : [])
    .map((h) => String(h).trim()).filter(Boolean);
  return {
    title: chem(str(spec.title, 80)),
    caption: chem(str(spec.caption, 400)),
    height: H,
    regions,
    items,
    arrows,
    steps,
    highlight,
    library,
  };
}

export { ART_NAMES };
