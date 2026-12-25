import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, curve, makePlot, usePlay } from './plot';

// Where the sun rises or sets through the year, and what three required sites do with it. AP Art History 5 (CUL-1.A.25,
// THR-1.A.17). Original to Apex. The sun's position is computed for each site's latitude; `line` is the direction that
// researchers proposed: 65° for Machu Picchu's window, 97.4° between the temples with the sun 20° up (Aveni; Šprajc
// measured 97.7°), and midsummer sunset for the serpent's head. Hills on the horizon are left out.
const D = Math.PI / 180;
export const SITES = {
  observatory: { label: 'Observatory, Machu Picchu', lat: -13.16, line: 65, alt: 3, sets: false, x: [50, 130],
    yes: 'The sun shines straight through the window. South of the equator, June is midwinter: the shortest days, when the Inka held the festival of the sun.',
    doubt: 'The match is very close, so most scholars accept it.' },
  templo: { label: 'Templo Mayor', lat: 19.43, line: 97.4, alt: 20, sets: false, x: [55, 135],
    yes: 'Seen from the plaza, the sun stands between the two temples. This happens around both equinoxes.',
    doubt: 'Scholars still argue about which days the Mexica meant to mark.' },
  serpent: { label: 'Great Serpent Mound', lat: 39.03, line: 301, alt: 1, sets: true, x: [230, 316],
    yes: 'The sun sets in the direction of the serpent’s head. This is the longest day of the year.',
    doubt: 'The head points only roughly this way, and it may be a coincidence.' },
};
export const DAYS = [['March equinox', 80], ['June solstice', 172], ['September equinox', 266], ['December solstice', 355]];
/** The sun's declination, with the correction for Earth's oval orbit (a plain sine puts the September equinox days off). */
const tilt = (day) => -Math.asin(0.39779 * Math.cos((0.98565 * (day + 9.5) + 1.914 * Math.sin(0.98565 * (day - 2.5) * D)) * D)) / D;

/** Compass direction of the sun (degrees from north) when it stands `alt` degrees up in the morning, or evening. Exported for tests. */
export const sunAt = (lat, day, alt = 0, sets = false) => {
  const a = Math.acos((Math.sin(tilt(day) * D) - Math.sin(lat * D) * Math.sin(alt * D)) / (Math.cos(lat * D) * Math.cos(alt * D))) / D;
  return sets ? 360 - a : a;
};
/** Degrees from the sun to the site's line: negative is left. Exported for tests. */
export const offBy = (id, day) => { const s = SITES[id]; return sunAt(s.lat, day, s.alt, s.sets) - s.line; };
export const NEAR = 1.5;

const dateOf = (day) => new Date(2025, 0, day).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

/** Simple outlines, in degrees along the horizon and up from it. */
function Building({ id, p }) {
  const shape = (pts) => `M${pts.map(([a, h]) => `${p.X(a)},${p.Y(h)}`).join('L')}Z`;
  const stone = 'fill-base-750 stroke-content-muted';
  if (id === 'observatory') {
    return (
      <g>
        <path d={`${shape([[50, -9], [50, 24], [130, 24], [130, -9]])}${shape([[60.5, -4], [61.5, 11], [68.5, 11], [69.5, -4]])}`} fillRule="evenodd" className={stone} fillOpacity="0.8" />
        <text x={p.X(104)} y={p.Y(13)} textAnchor="middle" className="fill-content-secondary text-[11px]">stone wall</text>
      </g>
    );
  }
  if (id === 'templo') {
    const steps = [0, 1, 2, 3].flatMap((k) => [[73.4 + 3 * k, -9 + 6 * k], [73.4 + 3 * k, -3 + 6 * k]]);
    return (
      <g className={stone}>
        <path d={shape([...steps, ...steps.map(([a, h]) => [194.8 - a, h]).reverse()])} />
        <path d={shape([[84, 15], [84, 27], [94, 27], [94, 15]])} />
        <path d={shape([[100.8, 15], [100.8, 27], [110.8, 27], [110.8, 15]])} />
        <text x={p.X(97.4)} y={p.Y(2)} textAnchor="middle" stroke="none" className="fill-content-secondary text-[11px]">stairs to two temples</text>
      </g>
    );
  }
  const body = curve(p, (a) => -5.2 + 1.7 * Math.sin((a - 232) / 5.2), [232, 294], 90);
  return (
    <g>
      <path d={body} fill="none" className="stroke-success-500" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx={p.X(300)} cy={p.Y(-4.2)} rx="20" ry="7" className="fill-success-500" />
      <text x={p.X(251)} y={p.Y(1.6)} textAnchor="middle" className="fill-content-secondary text-[11px]">mound, from above</text>
      <text x={p.X(309)} y={p.Y(-7.6)} textAnchor="middle" className="fill-content-secondary text-[11px]">head</text>
    </g>
  );
}

export default function SunriseLab({ preset }) {
  const [id, setId] = useState(SITES[preset] ? preset : 'observatory');
  const [day, setDay] = useState(80);
  const play = usePlay(day, setDay, { min: 1, max: 365, seconds: 16 });
  const s = SITES[id];
  const p = makePlot(s.x, [-9, 38], 320, 200);
  const off = offBy(id, day);
  const near = Math.abs(off) < NEAR;
  const verb = s.sets ? 'sets' : 'rises';
  const path = Array.from({ length: 39 }, (_, h) => `${p.X(sunAt(s.lat, day, h, s.sets))},${p.Y(h)}`).join('L');
  const [left, middle, right] = s.sets ? ['south', 'west', 'north'] : ['north', 'east', 'south'];
  const away = `${Math.abs(off).toFixed(0)}° toward the ${off < 0 ? left : right}`;
  const go = (d) => { play.stop(); setDay(d); };
  return (
    <SimCard title="Is the building aimed at the sun?">
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Site">
        {Object.entries(SITES).map(([k, v]) => <button key={k} type="button" role="radio" aria-checked={k === id} onClick={() => setId(k)} className={btn(k === id)}>{v.label}</button>)}
      </div>
      <Slider label="Day of the year" value={day} text={dateOf(Math.round(day))} play={play} onChange={go} min={1} max={365} step={1} />
      <div className="flex flex-wrap gap-2 my-3">
        {DAYS.map(([n, d]) => <button key={n} type="button" onClick={() => go(d)} className={btn(Math.round(day) === d)}>{n}</button>)}
      </div>
      <svg viewBox={`0 0 ${p.w} ${p.h + 18}`} className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`${s.label} on ${dateOf(Math.round(day))}: the sun ${near ? 'is in line with it' : `is ${away}`}.`}>
        <rect width={p.w} height={p.Y(0)} className="fill-base-900" />
        <path d={`M${path}`} fill="none" className="stroke-warning-400" strokeDasharray="3 4" />
        <circle cx={p.X(sunAt(s.lat, day, s.alt, s.sets))} cy={p.Y(s.alt)} r="9" className="fill-warning-500" />
        <rect y={p.Y(0)} width={p.w} height={p.h - p.Y(0)} className="fill-base-800" />
        <line x1="0" x2={p.w} y1={p.Y(0)} y2={p.Y(0)} className="stroke-content-muted" />
        <Building id={id} p={p} />
        <line x1={p.X(s.line)} x2={p.X(s.line)} y1={p.Y(id === 'serpent' ? 0 : 33)} y2={p.Y(id === 'serpent' ? 33 : 28)} className="stroke-primary-400" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={p.X(s.line)} y={p.Y(34)} textAnchor={id === 'observatory' ? 'start' : 'middle'} dx={id === 'observatory' ? -14 : 0} className="fill-primary-400 text-[11px]">{id === 'observatory' ? 'window' : id === 'templo' ? 'gap' : 'head points here'}</text>
        <text x="4" y={p.h + 13} className="fill-content-muted text-[11px]">← {left}</text>
        <text x={p.X(s.sets ? 270 : 90)} y={p.h + 13} textAnchor="middle" className="fill-content-secondary text-[11px]">{middle}</text>
        <text x={p.w - 4} y={p.h + 13} textAnchor="end" className="fill-content-muted text-[11px]">{right} →</text>
      </svg>
      <Readout playing={play.playing} rows={[
        [`The sun ${verb}`, `${Math.abs(sunAt(s.lat, day, 0, s.sets) - (s.sets ? 270 : 90)).toFixed(0)}° from due ${middle}`],
        ['From the line', near ? 'lined up' : away],
      ]}>
        <p>{near ? s.yes : `Not lined up today. Keep moving through the year and see when the sun reaches the line.`}</p>
        <p className="mt-2">{s.doubt}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The dashed curve is the sun’s path {s.sets ? 'down to' : 'up from'} a flat horizon. Real hills change the exact day a little.</p>
    </SimCard>
  );
}
