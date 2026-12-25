import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, num, useSmooth } from './plot';
import { Ray } from './SnellLab';

/** Specular and diffuse reflection: each ray obeys the law about its own normal (AP Physics 2 13.1). Original to Apex. */
export const TILTS = [0.7, -0.9, 0.35, -0.25, 1, -0.6, 0.15]; // share of the largest tilt, one per ray
const rad = (d) => (d * Math.PI) / 180;

/** Where each parallel ray goes, in degrees from the vertical (right is positive). */
export const bounce = (angle, rough) => TILTS.map((t) => ({ tilt: t * rough, out: angle + 2 * t * rough }));

export default function RoughMirrorLab() {
  const [angle, setAngle] = useState(35);
  const [rough, setRough] = useState(0);
  const look = useSmooth({ angle, rough });
  const rays = bounce(look.angle, look.rough);
  const outs = bounce(angle, rough).map((r) => r.out);
  const spreadOut = Math.max(...outs) - Math.min(...outs);
  const y = 190;
  const xs = TILTS.map((_, i) => 70 + i * 30);
  const facet = (x, tilt) => [x - 15, y - 15 * Math.tan(rad(-tilt)), x + 15, y + 15 * Math.tan(rad(-tilt))];
  return (
    <SimCard title="Smooth or rough?">
      <svg viewBox="0 0 320 215" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Seven parallel rays hit a surface at ${angle} degrees. The reflected rays spread over ${num(spreadOut, 0)} degrees.`}>
        {rays.map(({ tilt, out }, i) => {
          const x = xs[i];
          const far = (y - 6) / Math.cos(rad(look.angle));
          const [fx1, fy1, fx2, fy2] = facet(x, tilt);
          return (
            <g key={x}>
              <polygon points={`${fx1},${fy1} ${fx2},${fy2} ${fx2},215 ${fx1},215`} className="fill-content-muted" opacity="0.35" />
              <line x1={fx1} y1={fy1} x2={fx2} y2={fy2} strokeWidth="2.5" className="stroke-content-secondary" />
              <line x1={x} y1={y} x2={x + 34 * Math.sin(rad(tilt))} y2={y - 34 * Math.cos(rad(tilt))} strokeWidth="1.5" strokeDasharray="4 3" className="stroke-content-muted" />
              <Ray from={[x - far * Math.sin(rad(look.angle)), 6]} to={[x, y]} stroke="stroke-warning-400" fill="fill-warning-400" />
              <Ray from={[x, y]} to={[x + 150 * Math.sin(rad(out)), y - 150 * Math.cos(rad(out))]} stroke="stroke-error-400" fill="fill-error-400" />
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-warning-400', 'incoming rays'], ['bg-error-400', 'reflected rays'], ['bg-content-muted', 'normal at each spot']]} />
      <Slider label="Angle of the incoming light" value={angle} text={`${angle}°`} min={0} max={50} step={1} onChange={setAngle} />
      <Slider label="Roughness of the surface" value={rough} text={rough ? `tilts up to ${rough}°` : 'smooth'} min={0} max={15} step={1} onChange={setRough} />
      <Readout rows={[['Reflected rays spread over', `${num(spreadOut, 0)}°`]]}>
        <p>{rough === 0 ? 'Every normal points the same way, so the reflected rays stay parallel. This is specular reflection, and you can see an image.' : 'Each ray still obeys the law of reflection about its own normal. The normals differ, so the light scatters. This is diffuse reflection.'}</p>
      </Readout>
    </SimCard>
  );
}
