import React, { useState } from 'react';

/** Place values for a fixed number of bits, left to right: 8 bits → 128 … 1. */
export const placeValues = (width) => Array.from({ length: width }, (_, i) => 2 ** (width - 1 - i));

/** A non-negative integer as `width` bits (0 or 1), most significant first. Exported for tests. */
export const toBits = (n, width) => placeValues(width).map((p) => Math.floor(n / p) % 2);

/** Bits needed to write a positive integer in binary (0 needs 1). Exported for tests. */
export const bitsNeeded = (n) => n.toString(2).length;

/** Adds 1 with a fixed number of bits: past the largest value it wraps to 0 (overflow). Exported for tests. */
export function addOne(n, width) {
  return n === 2 ** width - 1 ? { value: 0, overflow: true } : { value: n + 1, overflow: false };
}

/** The ASCII character a byte stands for, or null outside the printable range 32–126. Exported for tests. */
export const asChar = (n) => (n >= 32 && n <= 126 ? String.fromCharCode(n) : null);

const btn = 'px-3 py-1.5 rounded border text-body-sm';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';

/**
 * Binary numbers with a fixed number of bits (CSP topic 2.1): tap bits to see
 * the place values add up, type a decimal number to see its bits, add 1 until
 * it overflows, and read the same 8 bits as a number, a character and a colour.
 */
export default function BinaryLab() {
  const [width, setWidth] = useState(8);
  const [n, setN] = useState(65);
  const [typed, setTyped] = useState('65');
  const [note, setNote] = useState('');
  const max = 2 ** width - 1;
  const bits = toBits(n, width);
  const places = placeValues(width);
  const used = places.filter((p, i) => bits[i]);

  const set = (v, msg = '') => { setN(v); setTyped(String(v)); setNote(msg); };
  const changeWidth = (w) => {
    setWidth(w);
    if (n > 2 ** w - 1) set(2 ** w - 1, `${n} doesn't fit in ${w} bits, so this shows the largest ${w}-bit value, ${2 ** w - 1}.`);
    else set(n);
  };
  const type = (s) => {
    setTyped(s);
    const v = Number(s);
    if (s === '' || !Number.isInteger(v) || v < 0) return setNote('Type a whole number, 0 or more.');
    if (v > max) return setNote(`${v} needs ${bitsNeeded(v)} bits; ${width} bits only reach ${max}.`);
    setN(v);
    setNote('');
  };
  const plusOne = () => {
    const r = addOne(n, width);
    set(r.value, r.overflow
      ? `Overflow: ${max} + 1 = ${max + 1} needs ${width + 1} bits. With only ${width}, the extra bit is lost and the stored value wraps to 0.`
      : '');
  };
  const ch = asChar(n);

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Binary numbers</p>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Number of bits">
        {[4, 8].map((w) => (
          <button key={w} type="button" role="radio" aria-checked={width === w} onClick={() => changeWidth(w)}
            className={`${btn} ${width === w ? on : off}`}>{w} bits</button>
        ))}
      </div>

      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))` }}>
        {places.map((p, i) => (
          <button key={p} type="button" aria-pressed={bits[i] === 1} aria-label={`Bit worth ${p}: ${bits[i]}`}
            onClick={() => set(n + (bits[i] ? -p : p))}
            className={`flex flex-col items-center rounded border py-1.5 ${bits[i] ? on : off}`}>
            <span className="text-xs text-content-muted font-normal">{p}</span>
            <span className="font-mono text-h4">{bits[i]}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-body-sm text-content-secondary font-mono break-words" aria-live="polite">
        {used.length > 1 ? `${used.join(' + ')} = ` : ''}<strong className="text-content-primary">{n}</strong>
      </p>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        <label className="text-body-sm text-content-primary">Decimal
          <input type="number" min="0" value={typed} onChange={(e) => type(e.target.value)}
            className="ml-2 w-24 bg-base-800 border border-border-strong rounded px-2 py-1 font-mono" aria-label="Decimal number" />
        </label>
        <button type="button" onClick={plusOne} className={`${btn} ${off} hover:text-content-primary`}>Add 1</button>
        <span className="text-body-sm text-content-muted">Largest with {width} bits: {max}</span>
      </div>
      {note && <p className={`mt-2 text-body-sm ${note.startsWith('Overflow') ? 'text-warning-400' : 'text-content-secondary'}`} role="status">{note}</p>}

      <div className="mt-4 pt-3 border-t border-border-subtle">
        <p className="text-body-sm text-content-secondary mb-2">The same bits mean different things in different contexts:</p>
        {width === 8 ? (
          <dl className="grid grid-cols-3 gap-2 text-center text-body-sm">
            <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Number</dt><dd className="font-mono text-content-primary text-h4">{n}</dd></div>
            <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Text (ASCII)</dt><dd className="font-mono text-content-primary text-h4">{ch === ' ' ? 'space' : ch ?? '—'}</dd></div>
            <div className="rounded bg-base-800 p-2"><dt className="text-content-muted text-xs">Gray shade</dt>
              <dd className="mx-auto mt-1 h-7 w-10 rounded border border-border-strong" style={{ background: `rgb(${n},${n},${n})` }} aria-label={`shade ${n} of 255`} /></div>
          </dl>
        ) : <p className="text-body-sm text-content-muted">Switch to 8 bits (one byte) to see them as a character and a shade.</p>}
        {width === 8 && !ch && <p className="mt-1 text-xs text-content-muted">Values below 32 or above 126 aren't printable ASCII characters.</p>}
      </div>
    </div>
  );
}
