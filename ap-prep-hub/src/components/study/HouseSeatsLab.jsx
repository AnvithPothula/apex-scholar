import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider } from './plot';

// Seats in the House of Representatives by state after each census, 1970–2020. AP U.S. History 8.4 and 9.5. Original.
// Seats and regions: U.S. Census Bureau, historical apportionment data. The tile map shows each state as one square.
export const CENSUS = [1970, 1980, 1990, 2000, 2010, 2020];
const row = (region, text) => text.split(';').map((s) => {
  const [abbr, name, at, seats] = s.trim().split('|');
  const [c, r] = at.split(',').map(Number);
  return { abbr, name, c, r, region, seats: seats.split(' ').map(Number) };
});
export const STATES = [
  ...row('West', 'WA|Washington|1,3|7 8 9 9 10 10; OR|Oregon|1,4|4 5 5 5 5 6; CA|California|1,5|43 45 52 53 53 52; ID|Idaho|2,3|2 2 2 2 2 2; NV|Nevada|2,4|1 2 2 3 4 4; UT|Utah|2,5|2 3 3 3 4 4; AZ|Arizona|2,6|4 5 6 8 9 9; MT|Montana|3,3|2 2 1 1 1 2; WY|Wyoming|3,4|1 1 1 1 1 1; CO|Colorado|3,5|5 6 6 7 7 8; NM|New Mexico|3,6|2 3 3 3 3 3; AK|Alaska|1,1|1 1 1 1 1 1; HI|Hawaii|1,8|2 2 2 2 2 2'),
  ...row('Midwest', 'ND|North Dakota|4,3|1 1 1 1 1 1; SD|South Dakota|4,4|2 1 1 1 1 1; NE|Nebraska|4,5|3 3 3 3 3 3; KS|Kansas|4,6|5 5 4 4 4 4; MN|Minnesota|5,3|8 8 8 8 8 8; IA|Iowa|5,4|6 6 5 5 4 4; MO|Missouri|5,5|10 9 9 9 8 8; IL|Illinois|6,3|24 22 20 19 18 17; IN|Indiana|6,4|11 10 10 9 9 9; WI|Wisconsin|7,3|9 9 9 8 8 8; OH|Ohio|7,4|23 21 19 18 16 15; MI|Michigan|8,3|19 18 16 15 14 13'),
  ...row('Northeast', 'ME|Maine|11,1|2 2 2 2 2 2; VT|Vermont|10,2|1 1 1 1 1 1; NH|New Hampshire|11,2|2 2 2 2 2 2; NY|New York|9,3|39 34 31 29 27 26; RI|Rhode Island|10,3|2 2 2 2 2 2; MA|Massachusetts|11,3|12 11 10 10 9 9; PA|Pennsylvania|8,4|25 23 21 19 18 17; NJ|New Jersey|9,4|15 14 13 13 12 12; CT|Connecticut|10,4|6 6 6 5 5 5'),
  ...row('South', 'AR|Arkansas|5,6|4 4 4 4 4 4; KY|Kentucky|6,5|7 7 6 6 6 6; TN|Tennessee|6,6|8 9 9 9 9 9; WV|West Virginia|7,5|4 4 3 3 3 2; NC|North Carolina|7,6|11 11 12 13 13 14; VA|Virginia|8,5|10 10 11 11 11 11; SC|South Carolina|8,6|6 6 6 6 7 7; MD|Maryland|9,5|8 8 8 8 8 8; DE|Delaware|10,5|1 1 1 1 1 1; OK|Oklahoma|4,7|6 6 6 5 5 5; LA|Louisiana|5,7|8 8 7 7 6 6; MS|Mississippi|6,7|5 5 5 4 4 4; AL|Alabama|7,7|7 7 7 7 7 7; GA|Georgia|8,7|10 10 11 13 14 14; TX|Texas|4,8|24 27 30 32 36 38; FL|Florida|9,8|15 19 23 25 27 28'),
];
/** Seats held by a region (or several) after a census. */
export const regionSeats = (i, ...regions) => STATES.reduce((n, s) => n + (regions.includes(s.region) ? s.seats[i] : 0), 0);
const seatText = (n) => `${n} ${n === 1 ? 'seat' : 'seats'}`;
const change = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : 'no change');
const COLOR = (n) => (n > 0 ? 'bg-warning-500' : n < 0 ? 'bg-info-500' : 'bg-content-muted');

export default function HouseSeatsLab() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState('TX');
  const s = STATES.find((x) => x.abbr === pick);
  const sunny = regionSeats(i, 'South', 'West');
  return (
    <SimCard title="Where did the power move?">
      <div className="mx-auto grid max-w-md grid-cols-11 gap-0.5 wide:gap-1" role="radiogroup" aria-label="States">
        {STATES.map((x) => {
          const d = x.seats[i] - x.seats[0];
          return (
            <button key={x.abbr} type="button" role="radio" aria-checked={pick === x.abbr} onClick={() => setPick(x.abbr)}
              aria-label={`${x.name}: ${seatText(x.seats[i])}, ${change(d)} since 1970`} style={{ gridColumn: x.c, gridRow: x.r }}
              className={`${COLOR(d)} aspect-square w-full rounded-sm text-[11px] font-semibold leading-none text-base-950 transition-colors duration-300 ${pick === x.abbr ? 'ring-2 ring-content-primary' : ''}`}>
              {x.abbr}
            </button>
          );
        })}
      </div>
      <Legend items={[['bg-warning-500', 'gained seats since 1970'], ['bg-info-500', 'lost seats'], ['bg-content-muted', 'same']]} />
      <Slider label="After the census of" value={i} text={String(CENSUS[i])} min={0} max={5} step={1} onChange={setI} />
      <div className="mt-3" aria-hidden="true">
        <div className="relative flex h-6 overflow-hidden rounded-md text-caption font-semibold text-base-950">
          <div className="flex items-center justify-center bg-warning-500 transition-all duration-300" style={{ width: `${(sunny / 435) * 100}%` }}>{sunny}</div>
          <div className="flex flex-1 items-center justify-center bg-info-500">{435 - sunny}</div>
          <div className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-base-950" />
        </div>
        <p className="mt-1 flex justify-between text-caption text-content-secondary"><span>South and West</span><span>half</span><span>Northeast and Midwest</span></p>
      </div>
      <Readout rows={[
        ['South and West', `${sunny} of 435 seats`],
        [`${s.name} (${s.region})`, seatText(s.seats[i])],
        ['Its change since 1970', change(s.seats[i] - s.seats[0])],
      ]}>
        <p>{sunny < 218 ? 'The Northeast and Midwest still hold more than half of the House.' : 'The South and West now hold more than half of the House.'} Each seat is also one electoral vote for president.</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Tap a state. Every state is drawn the same size.</p>
    </SimCard>
  );
}
