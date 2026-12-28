import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, num } from './plot';

// Was the vote on the Civil Rights Act of 1964 about party or region? AP U.S. History 8.10. Original.
// Real roll calls of the 88th Congress from Voteview's public data: Senate 409 (19 June 1964) and House 128 (10 February 1964).
// The South is the eleven states of the Confederacy. Members who missed the vote aren't counted. Each entry is [yes, no].
export const VOTE = {
  senate: { label: 'Senate', DS: [1, 20], DO: [45, 1], RS: [0, 1], RO: [27, 5] },
  house: { label: 'House', DS: [7, 86], DO: [145, 10], RS: [0, 10], RO: [138, 24] },
};
const GROUPS = {
  party: [['Democrats', ['DS', 'DO']], ['Republicans', ['RS', 'RO']]],
  region: [['South', ['DS', 'RS']], ['Rest of the country', ['DO', 'RO']]],
  both: [['Southern Democrats', ['DS']], ['Southern Republicans', ['RS']], ['Other Democrats', ['DO']], ['Other Republicans', ['RO']]],
};
/** The rows for one chamber, grouped by party, region or both. */
export function rows(chamber, by) {
  return GROUPS[by].map(([label, keys]) => {
    const [yes, no] = keys.reduce(([y, n], k) => [y + VOTE[chamber][k][0], n + VOTE[chamber][k][1]], [0, 0]);
    return { label, yes, no, percent: (yes / (yes + no)) * 100 };
  });
}

export default function RightsVoteLab() {
  const [chamber, setChamber] = useState('senate');
  const [by, setBy] = useState('party');
  const list = rows(chamber, by);
  const gap = Math.abs(list[0].percent - list[1].percent);
  return (
    <SimCard title="Party or region?">
      <p className="mb-3 text-body-sm text-content-secondary">These are the real votes on the Civil Rights Act of 1964. Group them in different ways.</p>
      <Picker label="Chamber" id={chamber} onPick={setChamber} list={Object.entries(VOTE).map(([id, v]) => ({ id, label: v.label }))} />
      <Picker label="Group by" id={by} onPick={setBy} list={[{ id: 'party', label: 'By party' }, { id: 'region', label: 'By region' }, { id: 'both', label: 'By both' }]} />
      <div className="space-y-3">
        {list.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between text-body-sm">
              <span className="text-content-secondary">{r.label}</span>
              <span className="font-semibold tabular-nums text-content-primary">{num(r.percent, 0)}% yes</span>
            </div>
            <div className="mt-1 h-6 flex overflow-hidden rounded-sm text-caption font-semibold text-base-950" role="img" aria-label={`${r.label}: ${r.yes} yes, ${r.no} no`}>
              <span className="bg-info-500 pl-2 flex items-center transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${r.percent}%`, paddingLeft: r.percent < 12 ? 0 : undefined }}>{r.percent < 12 ? '' : r.yes}</span>
              <span className="flex-1 bg-warning-500 pr-2 flex items-center justify-end">{r.percent > 88 ? '' : r.no}</span>
            </div>
          </div>
        ))}
      </div>
      <Legend items={[['bg-info-500', 'voted yes'], ['bg-warning-500', 'voted no']]} />
      <Readout rows={by === 'both' ? [] : [['Gap between the two groups', `${num(gap, 0)} points`]]}>
        <p>{by === 'party' ? 'Most members of both parties voted yes. Party alone doesn’t explain the vote.'
          : by === 'region' ? 'This gap is much wider. Almost nobody from the former Confederate states voted yes, in either party.'
            : 'Outside the South, Democrats voted yes more often than Republicans. Overall it is the other way around, because nearly all the southerners in Congress were Democrats.'}</p>
      </Readout>
    </SimCard>
  );
}
