import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard } from './plot';

// Redistricting on a 5 × 5 state, AP Human Geography 4.6 and AP US Government 2.3. Rebuilt from Dan McCreary's
// "Gerrymandering — Packing and Cracking Visualized" MicroSim (CC BY-NC-SA 4.0), with 25 voters and tap-to-draw.
export const SIZE = 5;
const SEATS = [1, 2, 3, 4, 5];
export const isAmber = (cell) => cell % SIZE < 2; // 10 amber voters on the left, 15 teal
export const MAPS = {
  columns: { label: 'Columns', cells: '1234512345123451234512345', note: 'The seats match the votes: 60% of the votes and 3 of the 5 seats for teal.' },
  rows: { label: 'Rows', cells: '1111122222333334444455555', note: 'Amber is cracked: its voters are spread out, so they lose 3 to 2 in every district.' },
  packed: { label: 'Packed', cells: '1122211122333343554455544', note: 'Teal is packed: 10 of its voters are in two districts that it wins 5 to 0. Amber wins the other three, with fewer votes in the state.' },
};

const near = (c) => [c - SIZE, c + SIZE, c % SIZE ? c - 1 : -1, c % SIZE < SIZE - 1 ? c + 1 : -1].filter((n) => n >= 0 && n < SIZE * SIZE);

/** Checks a map (an array of 25 district numbers) and counts each district's voters. Exported for tests. */
export function countMap(map) {
  const districts = SEATS.map((id) => {
    const cells = map.flatMap((d, c) => (d === id ? [c] : []));
    const seen = new Set(cells.slice(0, 1));
    seen.forEach((c) => near(c).forEach((n) => map[n] === id && seen.add(n)));
    const amber = cells.filter(isAmber).length;
    return { id, size: cells.length, amber, teal: cells.length - amber, joined: seen.size === cells.length };
  });
  const bad = districts.find((d) => d.size !== SIZE) || districts.find((d) => !d.joined);
  return { districts, bad, amberSeats: districts.filter((d) => d.amber > d.teal).length };
}

const toMap = (text) => [...text].map(Number);

export default function GerrymanderLab() {
  const [map, setMap] = useState(() => toMap(MAPS.columns.cells));
  const [brush, setBrush] = useState(1);
  const { districts, bad, amberSeats } = countMap(map);
  const preset = Object.keys(MAPS).find((k) => MAPS[k].cells === map.join(''));
  const edge = (c, n, inside) => (inside && map[n] === map[c] ? 0 : 2);
  return (
    <SimCard title="draw the districts">
      <Picker label="Map" list={Object.entries(MAPS).map(([id, m]) => ({ id, label: m.label }))} id={preset} onPick={(id) => setMap(toMap(MAPS[id].cells))} />
      <p className="mb-2 text-body-sm text-content-secondary">To draw your own map, pick a district and tap voters to move them into it.</p>
      <Picker label="District to draw" list={SEATS.map((id) => ({ id, label: String(id) }))} id={brush} onPick={setBrush} />
      <div className="mx-auto grid max-w-[20rem] grid-cols-5" role="group" aria-label="Voters">
        {map.map((d, c) => (
          <button key={c} type="button" onClick={() => setMap(map.map((v, i) => (i === c ? brush : v)))}
            aria-label={`${isAmber(c) ? 'Amber' : 'Teal'} voter, row ${Math.floor(c / SIZE) + 1}, column ${(c % SIZE) + 1}, district ${d}`}
            className={`aspect-square border-solid border-content-primary text-body font-semibold text-base-950 ${isAmber(c) ? 'bg-warning-500' : 'bg-primary-500'}`}
            style={{ borderTopWidth: edge(c, c - SIZE, c >= SIZE), borderBottomWidth: edge(c, c + SIZE, c < SIZE * (SIZE - 1)), borderLeftWidth: edge(c, c - 1, c % SIZE > 0), borderRightWidth: edge(c, c + 1, c % SIZE < SIZE - 1) }}>
            {d}
          </button>
        ))}
      </div>
      <div className="mt-2"><Legend items={[['bg-primary-500', 'teal voter'], ['bg-warning-500', 'amber voter']]} /></div>
      <Readout rows={[
        ['Votes in the state', '15 teal, 10 amber'],
        ...districts.map((d) => [`District ${d.id}`, `${d.teal} teal, ${d.amber} amber`]),
        ['Seats won', bad ? 'finish the map first' : `${SIZE - amberSeats} teal, ${amberSeats} amber`],
      ]}>
        <p>{bad
          ? bad.size !== SIZE
            ? `District ${bad.id} has ${bad.size} ${bad.size === 1 ? 'voter' : 'voters'}. Every district needs 5.`
            : `District ${bad.id} is in separate pieces. Its voters have to touch.`
          : preset
            ? MAPS[preset].note
            : amberSeats > 2
              ? 'Amber has fewer votes but wins more seats. This map is gerrymandered for amber.'
              : amberSeats < 2
                ? 'Amber has 40% of the votes but a smaller share of the seats. This map helps teal.'
                : 'The seats match the votes.'}</p>
      </Readout>
    </SimCard>
  );
}
