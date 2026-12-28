import React from 'react';
import { format, parse } from 'date-fns';
import { Button } from '../ui/UIComponents';
import useEscape from '../../hooks/useEscape';

const clock = (hhmm) => format(parse(hhmm, 'HH:mm', new Date()), 'h:mm a');
const when = ({ day, timeRange }) => `${day[0].toUpperCase()}${day.slice(1)}, ${timeRange.split(' - ').map(clock).join(' to ')}`;

/**
 * Asks what to do about tasks that only fit before their deadline if the
 * student studies in blocked times. `onAnswer(taskIds, useBlockedTimes)`;
 * the last answer plans the week, `onClose` leaves the plan as it was.
 */
export default function BlackoutConflictDialog({ conflicts, onAnswer, onClose }) {
  useEscape(onClose);
  const all = conflicts.map((c) => c.taskId);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div role="dialog" aria-modal="true" aria-labelledby="blackout-title" className="bg-base-850 p-4 sm:p-6 rounded-lg max-w-lg w-full mx-4 border border-border-strong max-h-[85vh] flex flex-col">
        <h3 id="blackout-title" className="text-h4 font-display text-content-primary mb-2">
          Not enough free time
        </h3>
        <p className="text-body-sm text-content-secondary mb-4">
          {conflicts.length === 1 ? 'This task is' : 'These tasks are'} due soon and won't fit around your blocked times. Study during them just this once?
        </p>

        <div className="flex-1 min-h-0 overflow-y-auto space-y-3 mb-4">
          {conflicts.map((conflict) => (
            <div key={conflict.taskId} className="p-4 bg-base-800 rounded border border-border-strong">
              <h4 className="font-medium text-content-primary">{conflict.taskName}</h4>
              <p className="text-sm text-content-muted">Due {format(new Date(conflict.deadline), "EEE, MMM d 'at' h:mm a")}</p>
              <ul className="mt-2 text-sm text-warning-400">
                {conflict.conflictingBlackouts.map((b) => (
                  <li key={`${b.day} ${b.timeRange}`}><span className="font-medium">{b.name}</span>: {when(b)}</li>
                ))}
              </ul>
              {conflicts.length > 1 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  <Button size="sm" onClick={() => onAnswer([conflict.taskId], true)}>Use blocked times</Button>
                  <Button size="sm" variant="outline" onClick={() => onAnswer([conflict.taskId], false)}>Plan what fits</Button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Button autoFocus onClick={() => onAnswer(all, true)} className="flex-1">
            {all.length > 1 ? `Use blocked times for all ${all.length}` : 'Use blocked times'}
          </Button>
          <Button variant="outline" onClick={() => onAnswer(all, false)} className="flex-1">Keep blocked times</Button>
        </div>
      </div>
    </div>
  );
}
