import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';

/** Password hashing, collisions of identical passwords, and salt (AP Cybersecurity 4.2). Original to Apex. */
const rotr = (x, n) => (x >>> n) | (x << (32 - n));
const PRIMES = Array.from({ length: 312 }, (_, i) => i).filter((n) => n > 1 && !Array.from({ length: n }, (_, d) => d).some((d) => d > 1 && n % d === 0));
const frac = (x) => ((x - Math.floor(x)) * 2 ** 32) | 0;
const K = PRIMES.slice(0, 64).map((p) => frac(Math.cbrt(p)));
/** Real SHA-256, as 64 hex digits. (Web Crypto is asynchronous, so a slider would lag behind it.) */
export function sha256(text) {
  const bytes = [...unescape(encodeURIComponent(text))].map((c) => c.charCodeAt(0));
  const bits = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i -= 1) bytes.push(Math.floor(bits / 2 ** (8 * i)) & 255);
  const h = PRIMES.slice(0, 8).map((p) => frac(Math.sqrt(p)));
  for (let at = 0; at < bytes.length; at += 64) {
    const w = Array.from({ length: 16 }, (_, i) => (bytes[at + 4 * i] << 24) | (bytes[at + 4 * i + 1] << 16) | (bytes[at + 4 * i + 2] << 8) | bytes[at + 4 * i + 3]);
    for (let i = 16; i < 64; i += 1) {
      const [a, b] = [w[i - 15], w[i - 2]];
      w[i] = (w[i - 16] + (rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10))) | 0;
    }
    const v = [...h];
    for (let i = 0; i < 64; i += 1) {
      const t1 = (v[7] + (rotr(v[4], 6) ^ rotr(v[4], 11) ^ rotr(v[4], 25)) + ((v[4] & v[5]) ^ (~v[4] & v[6])) + K[i] + w[i]) | 0;
      const t2 = ((rotr(v[0], 2) ^ rotr(v[0], 13) ^ rotr(v[0], 22)) + ((v[0] & v[1]) ^ (v[0] & v[2]) ^ (v[1] & v[2]))) | 0;
      v.pop();
      v.unshift((t1 + t2) | 0);
      v[4] = (v[4] + t1) | 0;
    }
    v.forEach((x, i) => { h[i] = (h[i] + x) | 0; });
  }
  return h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

/** How many of the 256 bits differ between two hashes. */
export const bitsChanged = (a, b) => [...a].reduce((n, c, i) => n + [...(parseInt(c, 16) ^ parseInt(b[i], 16)).toString(2)].filter((x) => x === '1').length, 0);

export const USERS = [['ana', 'football', 'k4Q9'], ['ben', 'sunshine', 'Zp71'], ['cho', 'football', 'x8Tb'], ['dee', 'dragon', 'Lm05'], ['eli', 'rT7#mqz!Vw2k', 'c3Hn']];
export const LIST = ['password', '123456', 'dragon', 'letmein', 'football', 'monkey', 'sunshine', 'welcome'];
/** What the thief knows after trying the first `tried` words of LIST against the stolen file. */
export function crack(salted, tried) {
  const known = USERS.map(([, pw]) => LIST.indexOf(pw) >= 0 && LIST.indexOf(pw) < tried);
  return { known, hashes: tried * (salted ? USERS.length : 1), found: known.filter(Boolean).length };
}

const PAIRS = [['Tiger2028', 'Tiger2029'], ['Tiger2028', 'tiger2028'], ['Tiger2028', 'Tiger2028'], ['Tiger2028', 'A much longer sentence, just to see how long its hash is.']];

function Fingerprint() {
  const [i, setI] = useState(0);
  const [one, two] = PAIRS[i];
  const [a, b] = [sha256(one), sha256(two)];
  const n = bitsChanged(a, b);
  const show = (h, other) => <span className="font-mono text-body-sm break-all">{[...h].map((c, j) => <span key={j} className={c === other[j] ? 'text-content-muted' : 'text-primary-400'}>{c}</span>)}</span>;
  return (
    <>
      <p className="mb-2 text-body-sm text-content-secondary">These are real SHA-256 hashes. Compare the first input with:</p>
      <Picker label="Second input" list={[['one digit changed', 0], ['one letter in lowercase', 1], ['the same text', 2], ['a long sentence', 3]].map(([label, id]) => ({ id, label }))} id={i} onPick={setI} />
      {[[one, a, b], [two, b, a]].map(([text, h, other], j) => (
        <div key={j} className="mb-2 rounded-md border border-border p-3">
          <p className="text-body-sm text-content-primary">Input: {text}</p>
          <p className="mt-1">{show(h, other)}</p>
        </div>
      ))}
      <Readout rows={[['Length of each hash', '256 bits (64 hex digits)'], ['Bits that differ', `${n} of 256`]]}>
        <p>{n ? 'About half of the bits differ, whether the change is small or large. The hash gives no hint about how close the inputs are.' : 'The same input always gives the same hash. That is how a login check works without storing the password.'}</p>
      </Readout>
    </>
  );
}

function Stolen() {
  const [salted, setSalted] = useState('no');
  const [tried, setTried] = useState(0);
  const on = salted === 'yes';
  const { known, hashes, found } = crack(on, tried);
  const twins = !on && 'Ana and Cho have the same hash, so the thief knows they share a password before trying anything.';
  return (
    <>
      <p className="mb-2 text-body-sm text-content-secondary">Someone stole this file of made-up users. It holds hashes, not passwords. The thief hashes common words and looks for a match.</p>
      <p className="mb-1 text-body-sm text-content-secondary">Was a salt added to each password?</p>
      <Picker label="Salt" list={[{ id: 'no', label: 'No salt' }, { id: 'yes', label: 'Salt per user' }]} id={salted} onPick={setSalted} />
      <ul className="space-y-1.5">
        {USERS.map(([name, pw, salt], i) => (
          <li key={name} className={`flex flex-wrap items-baseline justify-between gap-x-3 rounded-md border px-3 py-2 text-body-sm ${known[i] ? 'border-error-500 bg-error-900/30' : 'border-border'}`}>
            <span className="text-content-primary">{name}{on && <span className="text-content-muted"> salt {salt}</span>} <span className="font-mono text-content-secondary">{sha256((on ? salt : '') + pw).slice(0, 10)}…</span></span>
            <span className={known[i] ? 'text-error-400' : 'text-content-muted'}>{known[i] ? `found: ${pw}` : 'not found'}</span>
          </li>
        ))}
      </ul>
      <Slider label="Common words tried" value={tried} text={`${tried} of ${LIST.length}`} min={0} max={LIST.length} step={1} onChange={setTried} />
      <Readout rows={[['Last word tried', tried ? LIST[tried - 1] : 'none yet'], ['Hashes computed', String(hashes)], ['Passwords found', `${found} of ${USERS.length}`]]}>
        <p>{on ? 'Every salt is different, so Ana’s and Cho’s hashes differ. The thief must hash each word again for every user, and a ready-made rainbow table doesn’t work.' : `${twins} Each word is hashed once and compared with everyone.`}</p>
        {tried === LIST.length && <p className="mt-1">{on ? 'Salt slowed the thief down, but the common passwords were still found.' : 'Every common password was found.'} Eli’s long random password isn’t on any list.</p>}
      </Readout>
    </>
  );
}

const MODES = [{ id: 'compare', label: 'Compare two hashes' }, { id: 'stolen', label: 'A stolen password file' }];
export default function HashLab({ preset }) {
  const [mode, setMode] = useState(preset === 'stolen' ? 'stolen' : 'compare');
  return (
    <SimCard title="What does a hash hide?">
      <Picker label="Mode" list={MODES} id={mode} onPick={setMode} />
      {mode === 'stolen' ? <Stolen /> : <Fingerprint />}
    </SimCard>
  );
}
