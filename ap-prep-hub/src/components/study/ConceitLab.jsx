import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

// John Donne's compass conceit ("A Valediction: Forbidding Mourning") as a compass you can use.
// AP English Literature Unit 8 (FIG-1.AI–AJ, skill 6.B). Original to Apex; the poem is quoted from
// E. K. Chambers's edition (Wikisource). Lengths are in drawing units: each leg is LEG long.
export const LEG = 4;
const REACH = 3.6;
const DRIFT = 0.8;
/** The compass with its feet spread (0–1) after turning (0–360°). If the fixed foot slips, its center drifts. */
export function compass(spread, turn, firm) {
  const r = spread * REACH;
  const center = (deg) => (firm ? 0 : (DRIFT * deg) / 360);
  const at = (deg) => [center(deg) + r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
  return {
    r, at, fixed: [center(turn), 0], foot: at(turn),
    height: Math.sqrt(LEG ** 2 - (r / 2) ** 2),
    lean: (Math.asin(r / 2 / LEG) * 180) / Math.PI,
    gap: Math.hypot(at(turn)[0] - at(0)[0], at(turn)[1] - at(0)[1]),
    stage: r === 0 ? 'home' : turn === 0 ? 'apart' : turn < 360 ? 'turning' : firm ? 'just' : 'broken',
  };
}
export const STAGES = {
  home: ['And grows erect, as that comes home.', 'Together, the two feet stand straight and look like one. This is the reunion that the poem ends on.'],
  apart: ['Yet, when the other far doth roam, / It leans, and hearkens after it', 'He travels, and she stays. The legs open, but the joint at the top holds. Distance bends them and doesn’t part them.'],
  turning: ['Thy soul, the fix’d foot, makes no show / To move, but doth, if th’ other do.', 'She seems still, but she turns whenever he moves. Staying isn’t the same as doing nothing.'],
  just: ['Thy firmness makes my circle just, / And makes me end where I begun.', 'Because she holds firm, his path closes, and he comes home. A circle is also a sign of perfection.'],
  broken: ['Thy firmness makes my circle just', 'The fixed foot slipped, so the ends don’t meet. This is why the poem needs the word “firmness.”'],
};

export default function ConceitLab() {
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState(0);
  const [hold, setHold] = useState('firm');
  const c = compass(spread, turn, hold === 'firm');
  const [line, idea] = STAGES[c.stage];
  // Looking down at an angle: depth is squashed, height goes straight up.
  const pt = ([x, z], h = 0) => [150 + x * 30, 158 + z * 30 * 0.36 - h * 30];
  const top = pt([(c.fixed[0] + c.foot[0]) / 2, (c.fixed[1] + c.foot[1]) / 2], c.height);
  const [f, m] = [pt(c.fixed), pt(c.foot)];
  const n = Math.max(1, Math.round(turn / 5));
  const path = Array.from({ length: n + 1 }, (_, i) => pt(c.at((turn * i) / n)).map((v) => v.toFixed(1)).join(',')).join(' ');
  const leg = (a, cls, dx) => <line x1={top[0] + dx} y1={top[1]} x2={a[0] + dx} y2={a[1]} strokeWidth="5" strokeLinecap="round" className={cls} />;
  const d = c.r === 0 ? 3 : 0; // keep two closed legs from hiding each other
  return (
    <SimCard title="Donne’s compass">
      <Slider label="How far he travels" value={spread} text={spread === 0 ? 'at home' : `${num(spread * 100, 0)}%`} min={0} max={1} step={0.05} onChange={setSpread} />
      <Slider label="His journey around" value={turn} text={`${num(turn, 0)}°`} min={0} max={360} step={10} onChange={setTurn} />
      <Picker label="The fixed foot" list={[{ id: 'firm', label: 'She holds firm' }, { id: 'slip', label: 'She slips' }]} id={hold} onPick={setHold} />
      <svg viewBox="0 0 320 214" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`A drawing compass. ${idea}`}>
        <ellipse cx="160" cy="160" rx="148" ry="50" className="fill-base-800" />
        {c.r > 0 && turn > 0 && <polyline points={path} fill="none" strokeWidth="2.5" strokeLinejoin="round" className={c.stage === 'broken' ? 'stroke-error-500' : 'stroke-primary-500'} />}
        {c.r > 0 && <circle cx={pt(c.at(0))[0]} cy={pt(c.at(0))[1]} r="3.5" className="fill-content-muted" />}
        {leg(f, 'stroke-accent-500', -d)}
        {leg(m, 'stroke-warning-500', d)}
        <circle cx={top[0]} cy={top[1]} r="7" className="fill-content-secondary" />
        <text x="14" y="208" fontSize="12" className="fill-accent-400">she: the fixed foot</text>
        <text x="306" y="208" fontSize="12" textAnchor="end" className="fill-warning-400">he: the traveling foot</text>
      </svg>
      <blockquote className="mt-3 border-l-2 border-primary-500 pl-3 text-body text-content-primary" aria-live="polite">
        {line.split(' / ').map((l) => <span key={l} className="block">{l}</span>)}
      </blockquote>
      <Readout rows={[
        ['Fixed foot leans', c.r === 0 ? 'not at all' : `${num(c.lean, 0)}°`],
        ['Circle', c.r === 0 ? 'not started' : c.stage === 'just' ? 'closed' : c.stage === 'broken' ? 'doesn’t close' : `${num(turn / 3.6, 0)}% drawn`],
      ]}>
        <p>{idea}</p>
      </Readout>
    </SimCard>
  );
}
