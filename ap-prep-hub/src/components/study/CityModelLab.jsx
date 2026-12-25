import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

// The seven models of city structure in AP Human Geography 6.5, as maps to explore and search. Original drawings.
const at = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)].map((v) => Math.round(v * 10) / 10);
/** A piece of a ring from angle a to b (degrees, clockwise from the right). */
const arc = (cx, cy, r0, r1, a, b) => {
  const big = b - a > 180 ? 1 : 0;
  return `M${at(cx, cy, r1, a)}A${r1} ${r1} 0 ${big} 1 ${at(cx, cy, r1, b)}L${at(cx, cy, r0, b)}A${r0} ${r0} 0 ${big} 0 ${at(cx, cy, r0, a)}Z`;
};
const disc = (cx, cy, r) => `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`;
const ring = (cx, cy, r0, r1) => disc(cx, cy, r1) + disc(cx, cy, r0);
const box = (x0, y0, x1, y1) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;

const FILL = { business: 'fill-info-500', industry: 'fill-content-disabled', low: 'fill-error-500', middle: 'fill-warning-500', high: 'fill-success-500', mixed: 'fill-accent-500', farm: 'fill-success-900' };
// Zones: [name, kind, shape, [x, y] of the number, what is there]
export const MODELS = [
  {
    id: 'burgess', label: 'Rings', title: 'Concentric-zone model, Burgess, 1925', from: 'Chicago in the 1920s',
    zones: [
      ['Central business district', 'business', disc(160, 126, 24), [160, 126], 'Offices, stores and government. Land costs the most here.'],
      ['Zone of transition', 'low', ring(160, 126, 24, 48), [196, 126], 'Factories and old, crowded housing. New immigrants often start here, because it is cheap and near the jobs.'],
      ['Working-class homes', 'low', ring(160, 126, 48, 72), [220, 126], 'Modest homes of workers who have left the zone of transition.'],
      ['Middle-class homes', 'middle', ring(160, 126, 72, 96), [244, 126], 'Bigger houses with yards.'],
      ['Commuter zone', 'high', ring(160, 126, 96, 120), [268, 126], 'Suburbs. People can pay for the trip to work.'],
    ],
    finds: [['Where do new immigrants usually start?', 1, 'It has the cheapest housing near the jobs. Over time, people move outward.'], ['Where does the richest group live?', 4, 'In this model, income rises with the distance from the center.']],
  },
  {
    id: 'hoyt', label: 'Sectors', title: 'Sector model, Hoyt, 1939', from: 'rents in many U.S. cities',
    zones: [
      ['Central business district', 'business', disc(160, 126, 26), [160, 126], 'Offices and stores in the center.'],
      ['Transportation and industry', 'industry', arc(160, 126, 26, 120, 248, 292), [160, 54], 'Factories follow a railroad, river or highway out from the center.'],
      ['Low-income homes', 'low', arc(160, 126, 26, 120, 205, 248) + arc(160, 126, 26, 120, 292, 335), [105, 78], 'Next to the industry, with its noise and pollution.'],
      ['Middle-income homes', 'middle', arc(160, 126, 26, 120, 110, 205) + arc(160, 126, 26, 120, -25, 70), [82, 150], 'Between the low-income and the high-income sectors. This is the biggest area.'],
      ['High-income homes', 'high', arc(160, 126, 26, 120, 70, 110), [160, 204], 'Along the best street, on high ground or far from the industry. It grows outward as the city grows.'],
    ],
    finds: [['Where would you find the railroad and the factories?', 1, 'Industry follows the transportation line, so it makes a wedge and not a ring.'], ['Which homes are as far from industry as possible?', 4, 'The high-income sector is on the opposite side.']],
  },
  {
    id: 'harris', label: 'Nuclei', title: 'Multiple-nuclei model, Harris and Ullman, 1945', from: 'cities that grew with the car',
    zones: [
      ['Central business district', 'business', box(110, 80, 165, 128), [138, 104], 'Still important, but no longer the only center.'],
      ['Light manufacturing', 'industry', box(110, 8, 165, 80), [138, 44], 'Warehouses and small factories near the center and the railroad.'],
      ['Low-income homes', 'low', box(10, 8, 110, 128) + box(80, 128, 165, 186) + box(165, 8, 195, 128), [58, 68], 'Near the industry and the center.'],
      ['Middle-income homes', 'middle', 'M195 8H250V150H310V186H165V128H195Z', [222, 96], 'Farther from the factories.'],
      ['High-income homes', 'high', box(250, 8, 310, 112), [280, 60], 'Far from industry, with a business district of its own nearby.'],
      ['Heavy manufacturing', 'industry', box(10, 128, 80, 186), [45, 157], 'Needs a lot of cheap land, so it is away from the center.'],
      ['Outlying business district', 'business', box(250, 112, 310, 150), [280, 131], 'A second center with stores and offices.'],
      ['Residential suburb', 'middle', disc(255, 218, 22), [255, 218], 'A separate town of homes.'],
      ['Industrial suburb', 'industry', box(30, 200, 96, 238), [63, 219], 'A separate town that grew around a factory.'],
    ],
    finds: [['Where is there a second downtown?', 6, 'Similar businesses group together, so a city can have several centers.'], ['Which zone needs a lot of cheap land, away from homes for the rich?', 5, 'Heavy industry and expensive homes push each other away.']],
  },
  {
    id: 'galactic', label: 'Galactic', title: 'Galactic city model (peripheral model), based on Detroit', from: 'U.S. cities after the highways were built',
    zones: [
      ['Central city', 'business', disc(160, 126, 32), [160, 126], 'The old downtown. It has lost many jobs and people to the edge.'],
      ['Suburbs', 'middle', ring(160, 126, 32, 118), [160, 72], 'Low-density homes on both sides of the beltway.'],
      ['Beltway', 'industry', ring(160, 126, 78, 86), [102, 68], 'A ring highway. You can go from suburb to suburb without passing the center.'],
      ['Edge city', 'business', disc(242, 126, 17) + disc(119, 197, 17), [242, 126], 'Offices, malls and hotels where highways meet. Many people work here and never go downtown.'],
      ['Office or industrial park', 'industry', box(196, 180, 230, 208), [213, 194], 'Low buildings with a lot of parking and easy access to trucks.'],
      ['Airport', 'mixed', box(62, 112, 96, 140), [79, 126], 'Hotels and warehouses gather around it.'],
    ],
    finds: [['Where would you look for a new mall with offices around it?', 3, 'Edge cities grow where the beltway meets another highway.'], ['Which part lets people drive around the center?', 2, 'The beltway links the nodes to each other and not only to downtown.']],
  },
  {
    id: 'latin', label: 'Latin America', title: 'Latin American city model, Griffin and Ford', from: 'colonial plans and later growth',
    zones: [
      ['CBD and market', 'business', disc(140, 126, 20), [140, 126], 'Modern offices stand next to the traditional market.'],
      ['Commercial spine', 'business', box(159, 118, 268, 134), [205, 126], 'A wide avenue with stores, offices and good services.'],
      ['Mall', 'mixed', box(268, 112, 298, 140), [283, 126], 'A second center at the end of the spine.'],
      ['Elite homes', 'high', arc(140, 126, 20, 116, -24, 24), [218, 104], 'The richest people live on both sides of the spine, close to its water, power, police and shops.'],
      ['Zone of maturity', 'middle', arc(140, 126, 20, 58, 24, 100) + arc(140, 126, 20, 58, 116, 336), [140, 87], 'Older, solid homes with full services.'],
      ['In situ accretion', 'middle', arc(140, 126, 58, 88, 24, 100) + arc(140, 126, 58, 88, 116, 336), [140, 53], 'Mixed homes that people are still improving. Some streets have services, and some don’t yet.'],
      ['Peripheral squatter settlements', 'low', arc(140, 126, 88, 116, 24, 100) + arc(140, 126, 88, 116, 116, 336), [140, 24], 'The poorest people build homes on land they don’t own, often without clean water or sewers.'],
      ['Disamenity sector', 'low', arc(140, 126, 20, 116, 100, 116), [118, 212], 'A strip along a river, a steep slope or a highway where nobody else wants to live. It has few services.'],
    ],
    finds: [['Where do the richest people live?', 3, 'They live near the center, along the spine. In Burgess’s model they live at the edge.'], ['Where do the newest and poorest migrants build homes?', 6, 'On the edge, where land is empty and services are missing.']],
  },
  {
    id: 'asia', label: 'Southeast Asia', title: 'Southeast Asian city model, McGee, 1967', from: 'colonial port cities',
    zones: [
      ['Port zone', 'business', arc(160, 184, 0, 24, 180, 360), [160, 174], 'The old colonial port is the focus. There is no single central business district.'],
      ['Western commercial zone', 'business', arc(160, 184, 24, 56, 235, 285), [153, 145], 'Western-style offices and stores. It does part of the work of a CBD.'],
      ['Alien commercial zone', 'business', arc(160, 184, 24, 56, 180, 235) + arc(160, 184, 24, 56, 325, 360), [125, 166], 'McGee’s name for the streets of foreign merchants, most of them Chinese. They often lived above their stores.'],
      ['Government zone', 'mixed', arc(160, 184, 24, 56, 285, 325), [183, 151], 'Offices of the government, a leftover of colonial rule.'],
      ['Mixed land use', 'mixed', arc(160, 184, 56, 84, 180, 285) + arc(160, 184, 56, 84, 325, 360), [118, 128], 'Homes, small shops and workshops side by side.'],
      ['High-class homes', 'high', arc(160, 184, 56, 132, 285, 325), [216, 103], 'A wedge that starts next to the government zone and goes outward.'],
      ['Middle-density homes', 'middle', arc(160, 184, 84, 108, 180, 285) + arc(160, 184, 84, 108, 325, 360), [101, 109], 'Homes of the middle class.'],
      ['New suburbs and squatters', 'low', arc(160, 184, 108, 132, 180, 285) + arc(160, 184, 108, 132, 325, 360), [84, 91], 'New middle-class suburbs next to settlements that poor migrants build themselves.'],
      ['Market gardening', 'farm', arc(160, 184, 132, 156, 180, 360), [100, 54], 'Small farms that sell fresh food to the city.'],
      ['Industrial estate', 'industry', box(268, 62, 304, 88), [286, 75], 'New factories at the edge.'],
    ],
    finds: [['What is the focus of this city, in place of a CBD?', 0, 'These cities grew around a colonial port. The jobs of a CBD are spread over several zones.'], ['Where does fresh food for the city come from?', 8, 'Market gardens ring the city, much like von Thünen’s first ring.']],
  },
  {
    id: 'africa', label: 'Sub-Saharan Africa', title: 'Sub-Saharan African city model, de Blij', from: 'cities with a colonial and an older past',
    zones: [
      ['Colonial CBD', 'business', arc(160, 126, 0, 46, 150, 270), [137, 112], 'Straight streets and tall buildings, laid out by the colonial power.'],
      ['Traditional CBD', 'business', arc(160, 126, 0, 46, 270, 390), [183, 112], 'The older center, with smaller buildings and narrow streets.'],
      ['Market zone', 'mixed', arc(160, 126, 0, 46, 30, 150), [160, 151], 'Open-air stalls, between the two centers. Much of the trade is informal.'],
      ['Ethnic neighborhoods', 'middle', ring(160, 126, 46, 84), [160, 61], 'Many areas are the home of one ethnic group.'],
      ['Mining and manufacturing', 'industry', arc(160, 126, 84, 102, 200, 245) + arc(160, 126, 84, 102, -20, 25), [90, 64], 'Factories and mines on the edge of the neighborhoods.'],
      ['Informal satellite townships', 'low', arc(160, 126, 84, 118, 25, 200) + arc(160, 126, 84, 118, 245, 340) + arc(160, 126, 102, 118, 200, 245) + arc(160, 126, 102, 118, -20, 25), [160, 227], 'Poor migrants build homes here. Most have no regular water, power or legal title.'],
    ],
    finds: [['How many centers are there? Tap the one with the colonial street grid.', 0, 'There are three: a colonial one, a traditional one and a market.'], ['Where do the poorest migrants live?', 5, 'On the outer edge, as in the Latin American model.']],
  },
];

export default function CityModelLab({ preset }) {
  const list = preset === 'world' ? MODELS.slice(4) : preset === 'us' ? MODELS.slice(0, 4) : MODELS;
  const [id, setId] = useState(list[0].id);
  const [zone, setZone] = useState(null);
  const [n, setN] = useState(0);
  const m = list.find((x) => x.id === id);
  const [ask, answer, why] = m.finds[n];
  const right = zone === answer;
  const next = () => { setN((n + 1) % m.finds.length); setZone(null); };
  return (
    <SimCard title="Explore the city models">
      <Picker label="Model" list={list} id={id} onPick={(x) => { setId(x); setZone(null); setN(0); }} />
      <p className="mt-3 text-body font-semibold text-content-primary">{m.title}</p>
      <p className="text-body-sm text-content-secondary">Based on {m.from}</p>
      <svg viewBox="0 0 320 250" className="mx-auto mt-2 block w-full max-w-lg" role="img" aria-label={`Map of the ${m.title}. The numbered zones are listed below.`}>
        {id === 'asia' && <rect x="0" y="184" width="320" height="40" className="fill-info-900" />}
        {id === 'asia' && <text x="160" y="209" textAnchor="middle" fontSize="12" className="fill-content-secondary">sea</text>}
        {m.zones.map(([name, kind, d], i) => (
          <path key={name} d={d} fillRule="evenodd" onClick={() => setZone(i)} strokeWidth={zone === i ? 3 : 1.25} fillOpacity={zone === null || zone === i ? 0.75 : 0.35}
            className={`cursor-pointer ${FILL[kind]} ${zone === i ? 'stroke-content-primary' : 'stroke-base-900'}`} />
        ))}
        {m.zones.map(([name, , , [x, y]], i) => (
          <g key={name} className="pointer-events-none">
            <circle cx={x} cy={y} r="9" className="fill-base-900" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="12" className="fill-content-primary">{i + 1}</text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-body-sm text-content-primary">Find it: {ask}</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Zones">
        {m.zones.map(([name], i) => <button key={name} type="button" aria-pressed={zone === i} onClick={() => setZone(i)} className={btn(zone === i)}>{i + 1}. {name}</button>)}
      </div>
      <Readout rows={[['Your choice', zone === null ? 'tap a zone' : right ? 'right' : 'keep looking']]}>
        <p>{zone === null ? 'Tap the zones on the map or in the list to see what is there.' : `${m.zones[zone][0]}: ${m.zones[zone][4]}`}</p>
        {right && <p>{why}</p>}
      </Readout>
      {right && <button type="button" onClick={next} className={`mt-3 ${btn(false)}`}>Next question</button>}
    </SimCard>
  );
}
