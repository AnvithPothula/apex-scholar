import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num, usePlay } from './plot';

// Two lakes, the same acid rain, different rock. AP Environmental Science 7.7. Original to Apex.
// Rain of pH 4.3 and the animals' limits are the EPA's; the lakes and how fast they change are invented.
export const LIFE = [{ id: 'mayfly', name: 'Mayflies', min: 5.5 }, { id: 'eggs', name: 'Most fish eggs', min: 5 }, { id: 'frog', name: 'Frogs', min: 4 }];
export const rainPh = ({ wind, scrub }) => (wind === 'away' ? 5.6 : scrub ? 5.2 : 4.3);
/** The lake's pH after `year` years. Limestone neutralizes acid; granite can't, so its lake follows the rain once a thin buffer is used up. */
export function lakePh({ rock, year, ...rest }) {
  const acid = 5.6 - rainPh(rest); // 0 for clean rain
  if (rock === 'limestone') return 7.8 - 0.15 * acid * (1 - Math.exp(-year / 10));
  const end = 6.6 - 1.55 * acid;
  return end + (6.6 - end) * (1 / (1 + Math.exp((year - 14) / 3.5))) * (1 + Math.exp(-4));
}

const ROCKS = [{ id: 'granite', label: 'Granite' }, { id: 'limestone', label: 'Limestone' }];
const WINDS = [{ id: 'toward', label: 'Toward the lake' }, { id: 'away', label: 'Away from the lake' }];

export default function AcidLakeLab() {
  const [rock, setRock] = useState('granite');
  const [wind, setWind] = useState('toward');
  const [scrub, setScrub] = useState(false);
  const [year, setYear] = useState(0);
  const play = usePlay(year, setYear, { min: 0, max: 40, seconds: 8 });
  const ph = lakePh({ rock, wind, scrub, year });
  const rain = rainPh({ wind, scrub });
  const lives = (min) => ph >= min;
  const plume = wind === 'away' ? 'M58,46C44,30 26,34 4,22' : 'M62,46C96,14 150,30 206,24';
  return (
    <SimCard title="Acid rain on two kinds of rock">
      <p className="mb-1 text-body-sm text-content-secondary">Rock under the lake</p>
      <Picker label="Rock under the lake" list={ROCKS} id={rock} onPick={setRock} />
      <p className="mb-1 text-body-sm text-content-secondary">Wind from the coal plant</p>
      <Picker label="Wind from the coal plant" list={WINDS} id={wind} onPick={setWind} />
      <button type="button" aria-pressed={scrub} onClick={() => setScrub(!scrub)} className={`${btn(scrub)} mb-3`}>Scrubbers on the plant</button>
      <svg viewBox="0 0 320 170" className="w-full max-w-lg mx-auto block" role="img" aria-label={`A lake on ${rock}, pH ${ph.toFixed(1)}, with rain of pH ${rain}`}>
        <path d={plume} fill="none" strokeWidth={scrub ? 7 : 16} strokeLinecap="round" className="stroke-content-muted" opacity="0.45" />
        {wind === 'toward' && <g><ellipse cx="236" cy="24" rx="50" ry="15" className="fill-content-muted" opacity="0.6" />{[200, 218, 236, 254, 272].map((x) => <line key={x} x1={x} y1="44" x2={x - 5} y2="66" strokeWidth="2" className={rain < 5 ? 'stroke-error-400' : 'stroke-info-400'} />)}</g>}
        {wind === 'away' && <g><ellipse cx="236" cy="24" rx="44" ry="12" className="fill-info-400" opacity="0.35" />{[212, 236, 260].map((x) => <line key={x} x1={x} y1="42" x2={x - 5} y2="64" strokeWidth="2" className="stroke-info-400" />)}</g>}
        <path d="M0,92H150C164,92 164,128 180,128H292C306,128 306,92 320,92V170H0Z" className={rock === 'granite' ? 'fill-base-750' : 'fill-warning-900'} />
        <path d="M154,96H316C306,98 306,128 292,128H180C166,128 164,98 154,96Z" className="fill-info-500" opacity="0.55" />
        <path d="M22,92v-30h30v30M54,92v-46h10v46" className="fill-base-800 stroke-content-muted" />
        <text x="8" y="112" fontSize="12" className="fill-content-primary">coal plant</text>
        <text x="235" y="117" textAnchor="middle" fontSize="15" fontWeight="700" className="fill-content-primary">pH {ph.toFixed(1)}</text>
        <text x="235" y="152" textAnchor="middle" fontSize="13" className="fill-content-primary">{rock}</text>
      </svg>
      <Slider label="Years of this rain" value={year} text={`${num(year, 0)}`} min={0} max={40} step={0.5} onChange={setYear} play={play} />
      <Readout playing={play.playing} rows={[['Rain', `pH ${rain}`], ['Lake', `pH ${ph.toFixed(1)}`], ...LIFE.map((a) => [`${a.name} (need pH ${a.min} or more)`, lives(a.min) ? 'Survive' : 'Lost'])]}>
        <p>{wind === 'away' ? 'The acid falls somewhere else, on the places downwind.'
          : rock === 'limestone' ? 'Limestone reacts with the acid and neutralizes it, so the lake barely changes.'
            : ph < 5.5 ? 'Granite can’t neutralize acid. Frogs can stand this water, but the mayflies that they eat are gone.'
              : year < 8 ? 'The thin soil can neutralize a little acid. Keep the years going.' : 'Granite can’t neutralize acid, so the lake is slowly becoming more like the rain.'}</p>
      </Readout>
    </SimCard>
  );
}
