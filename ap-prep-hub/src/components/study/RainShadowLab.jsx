import React, { useState } from 'react';
import { Readout, SimCard, Slider, num } from './plot';
import { Arrow } from './VectorLab';

// Air crossing a mountain, AP Environmental Science 4.8. Rebuilt from Dan McCreary's "Rain Shadow Effect Visualizer"
// MicroSim (CC BY-NC-SA 4.0). Air cools 10 °C per km while clear and about 6 °C per km in cloud, and all rain falls out.
const START = 25; // °C at the coast
const vapor = (t) => Math.exp((17.62 * t) / (243.12 + t)); // Magnus formula, relative

/** Cloud base (km), temperatures (°C) and the dry side's relative humidity (%). Exported for tests. */
export function cross(height, humidity) {
  const g = Math.log(humidity / 100) + (17.62 * START) / (243.12 + START);
  const dew = (243.12 * g) / (17.62 - g);
  const base = 0.125 * (START - dew);
  if (base >= height) return { base, cloud: false, top: START - 10 * height, far: START, farHumidity: humidity };
  const top = START - 10 * base - 6 * (height - base);
  const far = top + 10 * height;
  return { base, cloud: true, top, far, farHumidity: (100 * vapor(top) * Math.exp(height / 8)) / vapor(far) };
}

const PX = { X: (x) => x, Y: (y) => y };
const GROUND = 165;
const KM = 29;

export default function RainShadowLab() {
  const [height, setHeight] = useState(3);
  const [humidity, setHumidity] = useState(70);
  const r = cross(height, humidity);
  const peak = GROUND - height * KM;
  const side = (km) => 170 - (100 * (height - km)) / height; // x of the wet slope at an altitude
  const dry = r.cloud && r.farHumidity < 45;
  const mid = r.cloud ? (r.base + height) / 2 : 0;
  return (
    <SimCard title="the dry side of the mountain">
      <svg viewBox="0 0 320 200" className="mx-auto w-full max-w-md" role="img" aria-label={`Moist air crosses a ${height} kilometer mountain. ${r.cloud ? `Rain falls on the near side, and the far side is at ${Math.round(r.farHumidity)}% humidity` : 'No cloud forms'}`}>
        <rect x="0" y={GROUND} width="70" height="12" className="fill-info-500" />
        <rect x="70" y={GROUND} width="250" height="12" className="fill-base-700" />
        <path d={`M70 ${GROUND} L170 ${peak} V${GROUND} Z`} className={r.cloud ? 'fill-success-500/70' : 'fill-success-500/30'} />
        <path d={`M170 ${peak} L270 ${GROUND} H170 Z`} className={dry ? 'fill-warning-500/60' : 'fill-success-500/30'} />
        {r.cloud && <g className="fill-content-secondary">
          {[-22, 0, 20].map((d, i) => <ellipse key={d} cx={side(mid) - 24 + d} cy={GROUND - mid * KM - 20 - (i === 1 ? 7 : 0)} rx="17" ry="11" />)}
        </g>}
        {r.cloud && [-34, -22, -10].map((d) => <line key={d} x1={side(mid) - 14 + d} x2={side(mid) - 19 + d} y1={GROUND - mid * KM - 5} y2={GROUND - mid * KM + 9} strokeWidth="2" className="stroke-info-400" />)}
        <Arrow p={PX} from={[12, 140]} to={[52, 140]} stroke="stroke-primary-400" fill="fill-primary-400" />
        <Arrow p={PX} from={[195, peak + 6]} to={[250, GROUND - 38]} stroke="stroke-primary-400" fill="fill-primary-400" />
        <text x="35" y="194" textAnchor="middle" fontSize="12" className="fill-content-primary">{START} °C</text>
        <text x="170" y={peak - 8} textAnchor="middle" fontSize="12" className="fill-content-primary">{num(r.top, 0)} °C</text>
        <text x="288" y="194" textAnchor="middle" fontSize="12" className="fill-content-primary">{num(r.far, 0)} °C</text>
        <text x="30" y="125" textAnchor="middle" fontSize="12" className="fill-content-secondary">wind</text>
      </svg>
      <Slider label="Mountain height" value={height} text={`${num(height, 1)} km`} min={0.5} max={5} step={0.5} onChange={setHeight} />
      <Slider label="Humidity at the coast" value={humidity} text={`${humidity}%`} min={30} max={90} step={10} onChange={setHumidity} />
      <Readout rows={[
        ['Cloud starts at', r.cloud ? `${num(r.base, 1)} km` : 'no cloud'],
        ['Rain falls on', r.cloud ? 'the windward side' : 'neither side'],
        ['Humidity on the far side', `${Math.round(r.farHumidity)}%`],
        ['Far side is warmer by', `${num(r.far - START, 0)} °C`],
      ]}>
        <p>{!r.cloud ? 'The air doesn’t rise high enough to reach its dew point. It crosses with its water, so there is no rain shadow.'
          : dry ? 'Rising air cools, and its water falls as rain. The air then sinks, warms and dries the far side. That is the rain shadow.'
            : 'The mountain takes out only a little water, so the rain shadow is weak. Try a higher mountain.'}</p>
      </Readout>
    </SimCard>
  );
}
