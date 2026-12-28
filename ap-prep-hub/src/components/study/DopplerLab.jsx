import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn, num, usePlay } from './plot';
import { useTones } from './tones';

/** A moving source squeezes the wavefronts ahead of it (AP Physics 2 14.5, qualitative). Original to Apex. */
const WHO = [{ id: 'front', label: 'Ahead of the source' }, { id: 'behind', label: 'Behind it' }, { id: 'riding', label: 'Riding along with it' }];
const C = 24; // px per second
const END = 7; // s

/** Crest spacing for each listener as a multiple of the spacing at rest; `u` is the source speed over the wave speed. */
export const spacing = (u) => ({ front: 1 - u, behind: 1 + u, riding: 1 });

export default function DopplerLab() {
  const [u, setU] = useState(0.5);
  const [who, setWho] = useState('front');
  const [t, setT] = useState(5);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: 7 });
  const tones = useTones();
  const s = spacing(u)[who];
  const at = (time) => 160 + (time - END / 2) * u * C;
  const crests = Array.from({ length: Math.floor(t) + 1 }, (_, i) => i);
  const pitch = s < 0.999 ? 'higher' : s > 1.001 ? 'lower' : 'the same';
  const ear = { front: 300, behind: 20, riding: at(t) }[who];
  const hear = () => tones.play([
    { m: 69, t: 0, d: 0.7, type: 'sine', id: 'rest' }, { m: 69 + 12 * Math.log2(1 / s), t: 0.8, d: 0.9, type: 'sine', id: 'heard' },
  ]);
  return (
    <SimCard title="A source on the move">
      <Picker label="Listener" list={WHO} id={who} onPick={setWho} />
      <svg viewBox="0 0 320 200" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Wavefronts around a source moving right at ${num(u, 1)} times the wave speed. The listener hears a pitch that is ${pitch}.`}>
        <defs><clipPath id="doppler-view"><rect width="320" height="200" /></clipPath></defs>
        <g clipPath="url(#doppler-view)">
          {crests.map((i) => <circle key={i} cx={at(i)} cy="100" r={(t - i) * C} fill="none" strokeWidth="2" className="stroke-info-400" />)}
          <line x1="8" x2="312" y1="100" y2="100" strokeWidth="1" strokeDasharray="3 5" className="stroke-content-muted" />
          <circle cx={at(t)} cy="100" r="7" className="fill-accent-500" />
          {u > 0 && <path d={`M${at(t) + 9},100h${10 + u * 20}m-6,-5l6,5l-6,5`} fill="none" strokeWidth="3" className="stroke-accent-400" />}
          <rect x={ear - 6} y={who === 'riding' ? 78 : 94} width="12" height="12" rx="2" className="fill-warning-400" />
        </g>
      </svg>
      <Legend items={[['bg-accent-500', 'source'], ['bg-info-400', 'crests, one each second'], ['bg-warning-400', 'listener']]} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={END} step={0.05} onChange={setT} />
      <Slider label="Speed of the source" value={u} text={u ? `${num(u, 1)} × wave speed` : 'at rest'} min={0} max={0.8} step={0.1} onChange={setU} />
      <div className="mt-3"><button type="button" onClick={tones.playing ? tones.stop : hear} className={btn(tones.playing)}>{tones.now === 'rest' ? 'At rest…' : tones.now === 'heard' ? 'What you hear…' : 'Hear it: at rest, then moving'}</button></div>
      <Readout playing={play.playing} rows={[['Crest spacing here', `${num(s, 1)} × at rest`], ['Pitch', pitch === 'the same' ? 'same as at rest' : `${pitch} than at rest`]]}>
        <p>{u === 0 ? 'The source is at rest, so the crests are evenly spaced in every direction. Everyone hears the rest frequency.'
          : who === 'front' ? 'Each crest starts closer to the listener than the last one. The crests arrive more often, so the frequency is higher.'
            : who === 'behind' ? 'Each crest starts farther away than the last one. The crests arrive less often, so the frequency is lower.'
              : 'The listener has the same velocity as the source, so the distance between them doesn’t change. The frequency is the rest frequency.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The source sends out crests at a steady rate the whole time, and each crest spreads at the same speed.</p>
    </SimCard>
  );
}
