import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, usePlay } from './plot';

// When and how African countries became independent, 1945–1995. AP World History 8.5, also AP European History 9.9 and AP Human Geography 4.2. Original.
// Each country is one tile. How: a = mainly by agreement, w = after a war of independence, x = independent before 1945.
export const START = 1945;
export const END = 1995;
export const COUNTRIES = [
  'MA|Morocco|4,1|1956|France|a', 'DZ|Algeria|5,1|1962|France|w|About a million French settlers lived in Algeria, and France called it part of France. The war began in 1954.', 'TN|Tunisia|6,1|1956|France|a',
  'LY|Libya|7,1|1951|Britain and France|a|Italy lost Libya in World War II. Britain and France ran it until the United Nations decided that it should be independent.', 'EG|Egypt|8,1|1922|Britain|x|Britain kept troops in Egypt after 1922. Nasser took over the Suez Canal in 1956.',
  'CV|Cape Verde|1,2|1975|Portugal|a', 'SN|Senegal|2,2|1960|France|a|Senegal was part of French West Africa. France agreed to independence but kept close ties.', 'MR|Mauritania|3,2|1960|France|a', 'ML|Mali|4,2|1960|France|a', 'BF|Burkina Faso|5,2|1960|France|a', 'NE|Niger|6,2|1960|France|a', 'TD|Chad|7,2|1960|France|a', 'SD|Sudan|8,2|1956|Britain|a|Britain and Egypt had ruled Sudan together.', 'ER|Eritrea|9,2|1993|Britain, then Ethiopia|w|Italy ruled Eritrea until 1941. The United Nations later joined it to Ethiopia, and Eritreans fought for thirty years to leave.',
  'GM|Gambia|2,3|1965|Britain|a', 'GN|Guinea|3,3|1958|France|a|Guinea voted against staying in a French community and became independent at once.', 'CI|Ivory Coast|4,3|1960|France|a', 'TG|Togo|5,3|1960|France|a', 'NG|Nigeria|6,3|1960|Britain|a|Britain joined many peoples in one colony. In 1967 the Igbo southeast tried to leave as Biafra.', 'CF|Central African Republic|7,3|1960|France|a', 'SS|South Sudan|8,3|1956|Britain|a|It became independent as part of Sudan in 1956, and then a state of its own in 2011. It isn’t counted separately here.', 'ET|Ethiopia|9,3|0|none|x|Ethiopia defeated Italy in 1896. Italy occupied it only from 1936 to 1941.', 'DJ|Djibouti|10,3|1977|France|a',
  'GW|Guinea-Bissau|2,4|1974|Portugal|w', 'SL|Sierra Leone|3,4|1961|Britain|a', 'GH|Ghana|4,4|1957|Britain|a|Kwame Nkrumah led strikes and boycotts, won elections and then negotiated. Ghana was the old Gold Coast.', 'BJ|Benin|5,4|1960|France|a', 'CM|Cameroon|6,4|1960|France|a|Most of Cameroon was French. Part of the British section joined it in 1961.', 'CG|Republic of the Congo|7,4|1960|France|a', 'UG|Uganda|8,4|1962|Britain|a', 'KE|Kenya|9,4|1963|Britain|a|Britain crushed the Mau Mau uprising of the 1950s with great violence. Talks led to independence later.', 'SO|Somalia|10,4|1960|Britain and Italy|a',
  'LR|Liberia|3,5|1847|none|x|Free Black Americans settled in Liberia, and it was never a European colony.', 'ST|São Tomé and Príncipe|4,5|1975|Portugal|a', 'GQ|Equatorial Guinea|5,5|1968|Spain|a', 'GA|Gabon|6,5|1960|France|a', 'CD|Democratic Republic of the Congo|7,5|1960|Belgium|a|Belgium left quickly and had trained very few Congolese to govern. A crisis followed at once.', 'RW|Rwanda|8,5|1962|Belgium|a', 'TZ|Tanzania|9,5|1961|Britain|a|Julius Nyerere led Tanganyika to independence. It joined with Zanzibar in 1964 to form Tanzania.', 'SC|Seychelles|10,5|1976|Britain|a',
  'AO|Angola|6,6|1975|Portugal|w|Portugal fought from 1961 until its own dictatorship fell in 1974. A civil war followed.', 'ZM|Zambia|7,6|1964|Britain|a', 'BI|Burundi|8,6|1962|Belgium|a', 'MW|Malawi|9,6|1964|Britain|a', 'KM|Comoros|10,6|1975|France|a',
  'NA|Namibia|6,7|1990|South Africa|w|South Africa had ruled Namibia since World War I.', 'BW|Botswana|7,7|1966|Britain|a', 'ZW|Zimbabwe|8,7|1980|Britain|w|White settlers declared their own independence in 1965 to keep power. Black Africans fought them until 1979.', 'MZ|Mozambique|9,7|1975|Portugal|w', 'MG|Madagascar|10,7|1960|France|a|France crushed an uprising in 1947, and many thousands of people died.',
  'ZA|South Africa|7,8|1910|Britain|x|White South Africans ruled themselves from 1910. The Black majority could not vote until 1994.', 'LS|Lesotho|8,8|1966|Britain|a', 'SZ|Eswatini|9,8|1968|Britain|a', 'MU|Mauritius|10,8|1968|Britain|a',
].map((s) => {
  const [id, name, at, year, ruler, how, note] = s.split('|');
  const [c, r] = at.split(',').map(Number);
  return { id, name, c, r, year: Number(year), ruler, how, note };
});
/** Independent countries by the end of a year, those new that year, and how the free ones got there. South Sudan counts with Sudan. */
export function freed(year, ruler = 'all') {
  const list = COUNTRIES.filter((x) => x.id !== 'SS' && (ruler === 'all' || x.ruler === ruler));
  const free = list.filter((x) => x.year <= year);
  return { total: list.length, free: free.length, now: free.filter((x) => x.year === year).map((x) => x.name), war: free.filter((x) => x.how === 'w').length };
}
const RULERS = [['all', 'All'], ['France', 'France'], ['Britain', 'Britain'], ['Portugal', 'Portugal'], ['Belgium', 'Belgium']].map(([id, label]) => ({ id, label }));
const FILL = { a: 'bg-info-500 text-base-950', w: 'bg-warning-500 text-base-950', x: 'border border-border-strong bg-base-800 text-content-secondary' };
const status = (x, year) => {
  if (x.how === 'x') return x.year ? `independent since ${x.year}` : 'never a colony';
  return year < x.year ? `ruled by ${x.ruler}` : `independent since ${x.year}`;
};
const story = (x, year) => {
  if (x.note) return x.note;
  return year < x.year ? `${x.name} is still ruled by ${x.ruler}.` : `${x.name} became independent from ${x.ruler} ${x.how === 'w' ? 'after an armed struggle' : 'mainly by agreement'}.`;
};

export default function IndependenceLab() {
  const [ruler, setRuler] = useState('all');
  const [pick, setPick] = useState('GH');
  const [t, setT] = useState(1957);
  const play = usePlay(t, setT, { min: START, max: END, seconds: 20 });
  const year = Math.round(t);
  const all = freed(year);
  const empire = freed(year, ruler);
  const x = COUNTRIES.find((k) => k.id === pick);
  return (
    <SimCard title="When did Africa become independent, and how?">
      <Picker label="Show the colonies of" list={RULERS} id={ruler} onPick={setRuler} />
      <div className="mx-auto grid max-w-md grid-cols-10 gap-0.5 wide:gap-1" role="radiogroup" aria-label="Countries">
        {COUNTRIES.map((k) => (
          <button key={k.id} type="button" role="radio" aria-checked={pick === k.id} onClick={() => setPick(k.id)} aria-label={`${k.name}: ${status(k, year)}`}
            style={{ gridColumn: k.c, gridRow: k.r }}
            className={`${k.how === 'x' || year >= k.year ? FILL[k.how] : 'bg-content-muted text-base-950'} aspect-square w-full rounded-sm text-[11px] font-semibold leading-none transition-all duration-300 ${ruler === 'all' || k.ruler === ruler ? '' : 'opacity-25'} ${pick === k.id ? 'ring-2 ring-content-primary' : ''}`}>
            {k.id}
          </button>
        ))}
      </div>
      <Legend items={[['bg-content-muted', 'still ruled from outside'], ['bg-info-500', 'independent by agreement'], ['bg-warning-500', 'independent after a war'], ['border border-border-strong bg-base-800', 'independent before 1945']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={END} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[
        ['Independent countries', `${all.free} of ${all.total}`],
        ['New this year', String(all.now.length)],
        ...(ruler === 'all' ? [] : [[`Former colonies of ${ruler}`, `${empire.free} of ${empire.total}`], ['After a war', String(empire.war)]]),
        [x.name, status(x, year)],
      ]}>
        <p>{story(x, year)}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Tap a country. Every country is drawn the same size. “By agreement” often followed years of strikes, protests and arrests.</p>
    </SimCard>
  );
}
