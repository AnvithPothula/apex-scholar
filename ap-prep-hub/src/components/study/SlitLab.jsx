import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

/** Light through one slit, two slits or a grating (AP Physics 2 14.7–14.8). Original to Apex. */
const KINDS = [{ id: 'single', label: 'One slit' }, { id: 'double', label: 'Two slits' }, { id: 'grating', label: 'Grating' }];
export const WIDTH = 0.05; // mm, the width of each of the two slits
const sinc2 = (b) => (Math.abs(b) < 1e-9 ? 1 : (Math.sin(b) / b) ** 2);

/** Brightness (0 to 1) at y mm from the middle. Wavelength in nm, a or d in mm, screen L in m. Small angles. */
export function bright({ kind, nm, gap, L, y }) {
  const turns = (w) => ((w * y) / (L * nm)) * 1e3; // path difference between the edges of w, in wavelengths
  if (kind === 'single') return sinc2(Math.PI * turns(gap));
  return Math.cos(Math.PI * turns(gap)) ** 2 * sinc2(Math.PI * turns(WIDTH));
}
/** Path difference at y, in wavelengths, and the distance λL/w that both formulas give for m = 1, in mm. */
export const pathDiff = ({ gap, L, nm, y }) => ((gap * y) / (L * nm)) * 1e3;
export const firstY = ({ gap, L, nm }) => (nm * L) / (gap * 1e3);
/** Angles in degrees (under 90) of a grating's bright lines, for orders 0, 1, 2…; not a small-angle formula. */
export function gratingAngles({ nm, lines }) {
  const out = [];
  for (let m = 0; (m * nm * lines) / 1e6 < 1; m += 1) out.push((Math.asin((m * nm * lines) / 1e6) * 180) / Math.PI);
  return out;
}
/** The color of light of one wavelength, roughly, as CSS. */
export function hue(nm) {
  const stops = [[400, 275], [450, 235], [490, 190], [530, 125], [580, 58], [610, 28], [650, 4], [700, 0]];
  const k = Math.min(stops.length - 2, Math.max(0, stops.findIndex(([w]) => w >= nm) - 1));
  const [[a, h], [b, i]] = [stops[k], stops[k + 1]];
  return `hsl(${Math.round(h + ((nm - a) / (b - a)) * (i - h))} 95% 58%)`;
}

const flat = makePlot([-25, 25], [-0.2, 1.12], 320, 130);
const wide = makePlot([-60, 60], [0, 1.12], 320, 24);
const CELLS = Array.from({ length: 160 }, (_, i) => i * 2);
const RAINBOW = Array.from({ length: 101 }, (_, i) => 400 + i * 3);

export default function SlitLab({ preset }) {
  const [kind, setKind] = useState(KINDS.some((k) => k.id === preset) ? preset : 'double');
  const [nm, setNm] = useState(600);
  const [gap, setGap] = useState(0.2);
  const [L, setL] = useState(2);
  const [y, setY] = useState(0);
  const [lines, setLines] = useState(300);
  const [light, setLight] = useState('one');
  const set = { gap, L, nm };
  const grating = kind === 'grating';
  const single = kind === 'single';
  const D = Math.abs(pathDiff({ ...set, y }));
  const near = Math.abs(D - Math.round(D)) < 0.06;
  const half = Math.abs(D - Math.floor(D) - 0.5) < 0.06;
  const angles = gratingAngles({ nm, lines });
  const white = grating && light === 'white';
  // orders 3 and up overlap in white light, so only two are drawn
  const spots = (w) => gratingAngles({ nm: w, lines }).slice(0, white ? 3 : undefined).flatMap((deg, m) => (deg <= 60 ? (m ? [-deg, deg] : [0]) : []));
  return (
    <SimCard title="Light through narrow openings">
      <Picker label="Opening" list={KINDS} id={kind} onPick={setKind} />
      {grating && <Picker label="Light" list={[{ id: 'one', label: 'One color' }, { id: 'white', label: 'White light' }]} id={light} onPick={setLight} />}
      {grating ? (
        <svg viewBox="0 0 320 96" className="mx-auto block w-full max-w-md" role="img" aria-label={white ? 'A white line in the middle with a rainbow on each side, violet inside and red outside' : `Bright lines at ${angles.map((g) => `${num(g, 0)} degrees`).join(', ')}`}>
          <rect width="320" height="70" rx="4" fill="black" />
          {(white ? RAINBOW : [nm]).flatMap((w) => spots(w).filter((g) => !(white && g === 0)).map((g) => <rect key={`${w}${g}`} x={wide.X(g) - 1.5} width="3" y="8" height="54" fill={hue(w)} opacity={white ? 0.6 : 1} />))}
          {white && <rect x="158" width="4" y="8" height="54" fill="white" />}
          {[-60, -40, -20, 0, 20, 40, 60].map((g) => <text key={g} x={Math.min(304, Math.max(14, wide.X(g)))} y="88" textAnchor="middle" fontSize="12" className="fill-content-muted">{`${num(g, 0)}°`}</text>)}
        </svg>
      ) : (
        <>
          <svg viewBox="0 0 320 44" className="mx-auto block w-full max-w-md" role="img" aria-label="What you see on the screen">
            <rect width="320" height="44" rx="4" fill="black" />
            {CELLS.map((x) => <rect key={x} x={x} width="2" shapeRendering="crispEdges" y="4" height="36" fill={hue(nm)} opacity={Math.sqrt(bright({ kind, ...set, y: flat.x[0] + ((x + 1) / 320) * 50 }))} />)}
            <path d={`M${flat.X(y)},44l-5,-8h10z`} className="fill-content-primary" />
          </svg>
          <div className="mt-2" />
          <Plot p={flat} xName="y (mm)" yName="brightness" yFmt={() => ''} label={`Brightness on the screen. ${single ? 'First dark band' : 'First bright band'} at ${num(firstY(set), 1)} millimeters.`}>
            {!single && <path d={curve(flat, (v) => bright({ kind: 'single', ...set, gap: WIDTH, y: v }))} fill="none" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />}
            <path d={curve(flat, (v) => bright({ kind, ...set, y: v }), flat.x, 640)} fill="none" strokeWidth="2.25" className="stroke-primary-400" />
            <line x1={flat.X(y)} x2={flat.X(y)} y1="0" y2="130" strokeWidth="1.5" className="stroke-warning-400" />
          </Plot>
          <Slider label="Point on the screen, y" value={y} text={`${num(y, 1)} mm`} min={-25} max={25} step={0.5} onChange={setY} />
        </>
      )}
      <div className="grid gap-x-6 wide:grid-cols-3">
        {!white && <Slider label="Wavelength" value={nm} text={`${nm} nm`} min={400} max={700} step={10} onChange={setNm} />}
        {grating ? <Slider label="Lines per millimeter" value={lines} text={`${lines}`} min={100} max={600} step={50} onChange={setLines} /> : (
          <>
            <Slider label={single ? 'Slit width, a' : 'Slit separation, d'} value={gap} text={`${num(gap, 2)} mm`} min={0.1} max={0.4} step={0.05} onChange={setGap} />
            <Slider label="Distance to the screen, L" value={L} text={`${num(L, 1)} m`} min={1} max={3} step={0.5} onChange={setL} />
          </>
        )}
      </div>
      <Readout rows={grating ? [
        ['Distance between lines, d', `${num(1000 / lines, 2)} μm`],
        ...(white ? [['First order: violet to red', `${num(gratingAngles({ nm: 400, lines })[1], 1)}° to ${num(gratingAngles({ nm: 700, lines })[1], 1)}°`]]
          : [['First bright line', `${num(angles[1], 1)}°`], ['Orders on each side', `${angles.length - 1}`]]),
      ] : [
        [single ? 'First dark band, λL/a' : 'Band spacing, λL/d', `${num(firstY(set), 1)} mm`],
        ['Path difference at y', `${num(D, 2)} λ`],
      ]}>
        <p>{grating ? white ? 'All colors add up to white in the middle. Farther out, longer wavelengths bend through larger angles, so red is on the outside. Only the first two orders are drawn, because the next ones overlap.'
          : 'Light from thousands of slits only adds up at a few exact angles, so the lines are thin and bright. Closer lines on the grating spread them out.'
          : single ? D < 0.06 ? 'In the middle, all paths are about the same length, so the light adds up. Move the point until the path difference is 1 wavelength. Is it bright or dark there?'
            : near ? 'The path difference between the two edges is a whole number of wavelengths, so this point is dark. For one slit, whole numbers mean dark.' : 'Make the slit narrower. The pattern gets wider.'
            : near ? 'The path difference is a whole number of wavelengths. The two waves arrive in step, so this is a bright band.'
              : half ? 'The path difference is a half wavelength more than a whole number. Crests meet troughs, so this point is dark.'
                : 'The waves are partly in step. Move the point to a bright band and read the path difference.'}</p>
      </Readout>
      {kind === 'double' && <p className="mt-2 text-caption text-content-muted">Each slit is 0.05 mm wide. The dashed line is the pattern of one such slit. It limits how bright each band can be.</p>}
    </SimCard>
  );
}
