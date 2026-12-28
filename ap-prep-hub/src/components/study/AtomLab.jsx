import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num, spread, tex } from './plot';
import { hue } from './SlitLab';

/** Hydrogen: jumps between energy levels, and why only some orbits fit (AP Physics 2 15.2–15.3). Original to Apex. */
const HC = 1240; // eV·nm, as on the exam's table
export const energy = (n) => -13.6 / (n * n); // eV
/** The photon of a jump from level a to level b. */
export function jump(a, b) {
  const E = Math.abs(energy(b) - energy(a));
  const nm = HC / E;
  return { E, nm, emits: b < a, kind: nm < 380 ? 'ultraviolet' : nm > 750 ? 'infrared' : 'visible' };
}
/** The orbit that holds n electron waves: radius and de Broglie wavelength in nm. */
export const orbit = (n) => ({ r: 0.0529 * n * n, wave: 2 * Math.PI * 0.0529 * n });

const LEVELS = [1, 2, 3, 4, 5, 6];
const BASE = 226;
// squeezed, so that the upper levels can be told apart
const Y = (E) => BASE - (13.6 ** 0.3 - Math.abs(E) ** 0.3) * 94;
const X = (nm) => ((nm - 380) / 370) * 320;
const BALMER = [3, 4, 5, 6].map((n) => jump(n, 2).nm);

function Levels() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const j = a === b ? null : jump(a, b);
  const [y1, y2] = [Y(energy(a)), Y(energy(b))];
  const color = j && j.kind === 'visible' ? hue(j.nm) : 'var(--color-content-secondary)';
  const labels = spread([...LEVELS.map((n) => [`n = ${n}`, Y(energy(n)) + 4, `${num(energy(n))} eV`]), ['free', Y(0) + 4, '0 eV']], 14, 236, 13);
  const d = j ? Math.sign(y2 - y1) : 0;
  const wavy = Array.from({ length: 137 }, (_, i) => `${i ? 'L' : 'M'}${i / 2},${(Math.sin((i / 136) * Math.PI * 2 * (j ? Math.min(7, 2 + j.E / 2) : 1)) * 6).toFixed(1)}`).join('');
  return (
    <>
      <svg viewBox="0 0 320 240" className="mx-auto block w-full max-w-md" role="img" aria-label={j ? `The electron jumps from level ${a} to level ${b} and the atom ${j.emits ? 'emits' : 'absorbs'} a photon of ${num(j.E)} electron volts` : `The electron stays in level ${a}`}>
        {[...LEVELS.map(energy), 0].map((E) => <line key={E} x1="62" x2="226" y1={Y(E)} y2={Y(E)} strokeWidth="2" strokeDasharray={E ? undefined : '4 4'} className={E === energy(a) || E === energy(b) ? 'stroke-content-primary' : 'stroke-content-muted'} />)}
        {labels.map(([t, y, E]) => <g key={t} fontSize="12" className="fill-content-secondary"><text x="54" y={y} textAnchor="end">{t}</text><text x="234" y={y}>{E}</text></g>)}
        {j && <path d={`M144,${y1}V${y2 - d * 2}m-5,${-d * 7}l5,${d * 7}l5,${-d * 7}`} fill="none" strokeWidth="2.5" className="stroke-primary-400" />}
        <circle cx="144" cy={y1} r="5.5" className="fill-primary-400" />
        {j && <g transform={`translate(${j.emits ? 154 : 62} 184)`}><path d={wavy} fill="none" strokeWidth="2.5" stroke={color} /><path d="M66,-5l8,5l-8,5z" fill={color} /></g>}
      </svg>
      <svg viewBox="0 0 320 50" className="mx-auto mt-2 block w-full max-w-md" role="img" aria-label="The visible lines of hydrogen, from 380 to 750 nanometers">
        <defs><linearGradient id="atom-rainbow">{[400, 450, 490, 530, 580, 610, 650, 700].map((w) => <stop key={w} offset={X(w) / 320} stopColor={hue(w)} />)}</linearGradient></defs>
        <rect width="320" height="32" rx="4" fill={j && !j.emits ? 'url(#atom-rainbow)' : 'black'} />
        {BALMER.map((nm) => { const now = j && Math.abs(nm - j.nm) < 1; return <rect key={nm} x={X(nm) - (now ? 2.5 : 1)} width={now ? 5 : 2} height="32" fill={j && !j.emits ? 'black' : hue(nm)} opacity={now ? 1 : 0.55} />; })}
        {[400, 500, 600, 700].map((w) => <text key={w} x={X(w)} y="46" textAnchor="middle" fontSize="12" className="fill-content-muted">{w === 700 ? '700 nm' : w}</text>)}
      </svg>
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Electron starts in" value={a} text={`n = ${a}`} min={1} max={6} step={1} onChange={setA} />
        <Slider label="Electron ends in" value={b} text={`n = ${b}`} min={1} max={6} step={1} onChange={setB} />
      </div>
      {j ? (
        <Readout rows={[['Photon energy', `${num(j.E)} eV`], [tex`Wavelength, \(hc/E\)`, `${num(j.nm, 0)} nm`], ['Kind of light', j.kind]]}>
          <p>{j.emits ? 'The electron drops to a lower level. The atom loses energy, and a photon carries exactly that much away.' : 'The electron climbs to a higher level. The atom takes in a photon with exactly this energy, and that color goes missing from the light.'}</p>
          <p>{a === 2 || b === 2 ? 'Jumps between n = 2 and n = 3 to 6 are the four visible lines of hydrogen.' : `This jump is ${j.kind}, so it isn’t on the strip.`}</p>
        </Readout>
      ) : <Readout rows={[['Photon energy', 'no photon']]}><p>The electron stays in its level, so the atom neither absorbs nor emits light.</p></Readout>}
      <p className="mt-2 text-caption text-content-muted">The gaps between the upper levels are really much smaller than drawn.</p>
    </>
  );
}

function Orbit() {
  const [w, setW] = useState(2.4);
  const n = Math.round(w);
  const fits = Math.abs(w - n) < 0.01;
  const o = orbit(n);
  const path = Array.from({ length: 361 }, (_, i) => {
    const t = (i / 360) * 2 * Math.PI;
    const r = 78 + 15 * Math.sin(w * t);
    return `${i ? 'L' : 'M'}${(160 + r * Math.cos(t)).toFixed(1)},${(105 - r * Math.sin(t)).toFixed(1)}`;
  }).join('');
  return (
    <>
      <svg viewBox="0 0 320 210" className="mx-auto block w-full max-w-md" role="img" aria-label={`${num(w, 1)} electron waves around the orbit. The wave ${fits ? 'joins up' : 'does not join up'}.`}>
        <circle cx="160" cy="105" r="78" fill="none" strokeDasharray="4 4" className="stroke-content-muted" />
        <circle cx="160" cy="105" r="7" className="fill-error-400" />
        <text x="160" y="130" textAnchor="middle" fontSize="12" className="fill-content-secondary">nucleus</text>
        <path d={path} fill="none" strokeWidth="2.75" className={fits ? 'stroke-success-400' : 'stroke-warning-400'} />
        {!fits && <circle cx="238" cy="105" r="17" fill="none" strokeWidth="2" className="stroke-error-400" />}
      </svg>
      <Slider label="Waves around the orbit" value={w} text={num(w, 1)} min={1} max={6} step={0.1} onChange={setW} />
      <Readout rows={fits ? [['Level', `n = ${n}`], ['Radius of the orbit', `${num(o.r, 3)} nm`], ['Electron wavelength', `${num(o.wave, 3)} nm`], ['Energy', `${num(energy(n))} eV`]] : [['Allowed?', 'No']]}>
        <p>{fits ? `${n === 1 ? 'Exactly 1 wavelength fits' : `Exactly ${n} wavelengths fit`} around the circle, so the wave joins up with itself. This orbit is allowed.` : 'The end of the wave doesn’t meet its start (red circle). It would cancel itself, so there is no such orbit.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Every orbit is drawn at the same size. The real ones grow with n².</p>
    </>
  );
}

export default function AtomLab({ preset }) {
  const [view, setView] = useState(preset === 'orbit' ? 'orbit' : 'levels');
  return (
    <SimCard title="Inside a hydrogen atom">
      <Picker label="View" list={[{ id: 'levels', label: 'Energy levels' }, { id: 'orbit', label: 'Electron waves' }]} id={view} onPick={setView} />
      {view === 'orbit' ? <Orbit /> : <Levels />}
    </SimCard>
  );
}
