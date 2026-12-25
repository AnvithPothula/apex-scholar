import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';
import { Arrow } from './VectorLab';

// Sun angle, day length and the seasons, AP Environmental Science 4.7.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const RAD = Math.PI / 180;

/** Noon Sun height (degrees) and hours of daylight on the 21st of a month. Exported for tests. */
export function sunlight(lat, month, tilt = 23.4) {
  const overhead = tilt * Math.sin((month - 3) * 30 * RAD); // latitude where the Sun is straight up
  const height = 90 - Math.abs(lat - overhead);
  const c = Math.abs(lat) === 90 ? -Math.sign(lat * overhead) : -Math.tan(lat * RAD) * Math.tan(overhead * RAD);
  const hours = (Math.acos(Math.max(-1, Math.min(1, c))) / Math.PI) * 24;
  return { overhead, height, hours, strength: Math.max(0, Math.sin(height * RAD)) };
}

const PX = { X: (x) => x, Y: (y) => y };
const C = [215, 105];
const Rad = 85;
const say = (lat) => (lat === 0 ? 'equator' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`);

export default function SunAngleLab() {
  const [axis, setAxis] = useState('tilt');
  const [month, setMonth] = useState(6);
  const [lat, setLat] = useState(40);
  const s = sunlight(lat, month, axis === 'tilt' ? 23.4 : 0);
  const spot = (a, side = 1, r = Rad) => { // side 1 is noon, -1 is midnight
    const t = (side > 0 ? a - s.overhead : 180 - a - s.overhead) * RAD;
    return [C[0] - r * Math.cos(t), C[1] - r * Math.sin(t)];
  };
  const chord = (a) => { const [x1, y1] = spot(a); const [x2, y2] = spot(a, -1); return { x1, y1, x2, y2 }; };
  const [px, py] = spot(lat);
  const [n, m] = [spot(90, 1, Rad + 14), spot(-90, 1, Rad + 14)];
  const up = s.height > 0.5;
  return (
    <SimCard title="why are there seasons?">
      <Picker label="Earth’s axis" list={[{ id: 'tilt', label: 'Tilted 23.4°' }, { id: 'none', label: 'No tilt' }]} id={axis} onPick={setAxis} />
      <svg viewBox="0 0 320 210" className="mx-auto w-full max-w-md" role="img" aria-label={`Earth in ${MONTHS[month - 1]}. At ${say(lat)} the noon Sun is ${up ? `${Math.round(s.height)} degrees high` : 'below the horizon'}`}>
        {[-60, -30, 0, 30, 60].map((d) => <Arrow key={d} p={PX} from={[8, C[1] + d]} to={[C[0] - Math.sqrt(Rad ** 2 - d ** 2) - 6, C[1] + d]} stroke="stroke-warning-400" fill="fill-warning-400" />)}
        <text x="8" y="22" fontSize="12" className="fill-warning-400">sunlight</text>
        <circle cx={C[0]} cy={C[1]} r={Rad} className="fill-info-500/40" />
        <path d={`M${C[0]} ${C[1] - Rad} A${Rad} ${Rad} 0 0 1 ${C[0]} ${C[1] + Rad} Z`} className="fill-black/60" />
        <line {...chord(0)} strokeDasharray="4 4" className="stroke-content-muted" />
        <line x1={n[0]} y1={n[1]} x2={m[0]} y2={m[1]} strokeWidth="2" className="stroke-content-secondary" />
        <line {...chord(lat)} strokeWidth="2.5" className="stroke-primary-400" />
        <circle cx={px} cy={py} r="6" strokeWidth="2" className="fill-primary-500 stroke-base-950" />
        <text x={C[0] + 48} y={C[1] + 45} textAnchor="middle" fontSize="12" className="fill-white">night</text>
      </svg>
      <Slider label="Month (the 21st)" value={month} text={MONTHS[month - 1]} min={1} max={12} step={1} onChange={setMonth} />
      <Slider label="Latitude" value={lat} text={say(lat)} min={-90} max={90} step={10} onChange={setLat} />
      <Readout rows={[
        ['Noon Sun', up ? `${Math.round(s.height)}° high` : 'does not rise'],
        ['Daylight', `${num(s.hours, 1)} hours`],
        ['Noon sunlight', up ? `${Math.round(100 * s.strength)}% of overhead` : 'none'],
        ...(up && s.strength > 0.05 ? [['One beam covers', s.strength > 0.995 ? 'the smallest area' : `${(1 / s.strength).toFixed(2)} times the area`]] : []),
      ]}>
        <p>{axis === 'none' ? 'Without tilt, every month is the same. There are no seasons, and every place gets about 12 hours of light.'
          : !up ? 'This place tilts so far away that the Sun stays below the horizon all day.'
          : lat === 0 ? 'Near the equator, the Sun is always high and days are about 12 hours. It gets the most sunlight over a year.'
            : Math.abs(s.overhead) < 1 ? 'This is an equinox. Day and night are about equal everywhere.'
              : lat * s.overhead > 0 ? 'This half of Earth tilts toward the Sun. Light hits it more directly, and days are longer.'
                : 'This half of Earth tilts away from the Sun. Light is spread out, and days are shorter.'}</p>
      </Readout>
    </SimCard>
  );
}
