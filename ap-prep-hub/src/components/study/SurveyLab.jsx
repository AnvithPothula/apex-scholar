import React, { useState } from 'react';
import { Picker, Readout, SimCard, num } from './plot';

// Rural survey methods and settlement patterns, AP Human Geography 5.2. Original to Apex.
// A 3 km by 2 km area with a river along the bottom, shared by 12 farms. Units: 100 = 1 km.
export const METHODS = [{ id: 'metes', label: 'Metes and bounds' }, { id: 'grid', label: 'Township and range' }, { id: 'long', label: 'Long lots' }];
const HOMES = [{ id: 'farm', label: 'On their own farm' }, { id: 'village', label: 'In one village' }];
const [W, H] = [300, 200];
// Corners of the irregular farms: rows from top to bottom, five points each.
const CORNERS = [
  [[0, 0], [62, 0], [160, 0], [218, 0], [300, 0]],
  [[0, 78], [88, 58], [138, 84], [236, 52], [300, 74]],
  [[0, 126], [56, 142], [164, 120], [208, 146], [300, 132]],
  [[0, 200], [84, 200], [146, 200], [232, 200], [300, 200]],
];
const cells = (corner) => [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => [corner(r, c), corner(r, c + 1), corner(r + 1, c + 1), corner(r + 1, c)]));
const center = (poly) => [0, 1].map((k) => poly.reduce((s, q) => s + q[k], 0) / poly.length);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) / 100;

/** The 12 farms and houses, and what the layout means for the families. Distances in km. Exported for tests. */
export function plan(method, homes) {
  const farms = method === 'long'
    ? Array.from({ length: 12 }, (_, i) => [[i * 25, 0], [i * 25 + 25, 0], [i * 25 + 25, H], [i * 25, H]])
    : cells(method === 'grid' ? (r, c) => [c * 75, (r * H) / 3] : (r, c) => CORNERS[r][c]);
  const houses = farms.map((f, i) => {
    if (homes === 'village') return [150 + ((i % 4) - 1.5) * 13, 100 + (Math.floor(i / 4) - 1) * 13];
    const [x, y] = center(f);
    return method === 'long' ? [x, H - 16] : [x, y];
  });
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
  return {
    farms,
    houses,
    river: farms.filter((f) => f.filter((q) => q[1] === H).length >= 2).length,
    walk: mean(houses.map((h, i) => dist(h, center(farms[i])))),
    neighbor: mean(houses.map((h, i) => Math.min(...houses.filter((_, k) => k !== i).map((o) => dist(h, o))))),
    pattern: homes === 'village' ? 'clustered' : method === 'long' ? 'linear' : 'dispersed',
  };
}
const NOTES = {
  metes: 'Borders follow streams, trees, stones and measured distances, so the farms have uneven shapes. It was used in the original thirteen colonies.',
  grid: 'A square grid ignores hills and rivers. The U.S. government used it for land west of the Appalachians after 1785.',
  long: 'Narrow strips run back from the river, so every farm gets water and a way to move goods. The French used it in Quebec and Louisiana.',
};
const km = (v) => (v < 0.05 ? 'about 0' : `${num(v, 1)} km`);

export default function SurveyLab() {
  const [method, setMethod] = useState('grid');
  const [homes, setHomes] = useState('farm');
  const s = plan(method, homes);
  return (
    <SimCard title="Divide the land">
      <Picker label="Survey method" list={METHODS} id={method} onPick={setMethod} />
      <p className="mt-2 mb-1 text-body-sm text-content-secondary">Where do the families live?</p>
      <Picker label="Where do the families live?" list={HOMES} id={homes} onPick={setHomes} />
      <svg viewBox="-2 -2 304 224" className="mx-auto w-full max-w-md" role="img" aria-label={`12 farms. ${s.river} touch the river. The houses are ${s.pattern}.`}>
        {s.farms.map((f, i) => {
          const water = f.filter((q) => q[1] === H).length >= 2;
          return <polygon key={i} points={f.map((q) => q.join(',')).join(' ')} strokeWidth="1.5" className={`${water ? 'fill-success-500/40' : 'fill-success-500/15'} stroke-content-secondary`} />;
        })}
        <rect x="0" y={H} width={W} height="18" className="fill-info-500" />
        <text x={W / 2} y={H + 13} textAnchor="middle" fontSize="12" fontWeight="600" className="fill-base-950">river</text>
        {s.houses.map(([x, y], i) => <path key={i} d={`M${x - 5} ${y + 5}V${y - 1}L${x} ${y - 6}L${x + 5} ${y - 1}V${y + 5}Z`} strokeWidth="1" className="fill-warning-400 stroke-base-950" />)}
      </svg>
      <Readout rows={[
        ['Settlement pattern', s.pattern],
        ['Farms on the river', `${s.river} of 12`],
        ['Nearest neighbor', km(s.neighbor)],
        ['House to middle of farm', km(s.walk)],
      ]}>
        <p>{NOTES[method]}</p>
        <p>{homes === 'village'
          ? `Families in a village can share wells, defense, churches and schools. ${method === 'long' ? 'With farms this long, the walk to the fields is long either way.' : 'But they walk farther to their fields.'}`
          : method === 'long' ? 'The houses line up along the river, close to neighbors on both sides.' : 'Families live close to their fields, but far from each other.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The area is 3 km by 2 km. The darker farms touch the river.</p>
    </SimCard>
  );
}
