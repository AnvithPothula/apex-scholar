import React from 'react';
import { format, isToday, isYesterday } from 'date-fns';
import { Button } from '../ui/UIComponents';

const when = (item) => {
  const start = new Date(item.startTime);
  const day = isToday(start) ? 'Today' : isYesterday(start) ? 'Yesterday' : format(start, 'EEE, MMM d');
  return `${day}, ${format(start, 'h:mm a')} to ${format(new Date(item.endTime), 'h:mm a')}`;
};

/** Asks about study sessions that have ended: only the student knows if they happened. */
export default function SessionCheck({ sessions, onAnswer }) {
  if (!sessions.length) return null;
  return (
    <section aria-labelledby="session-check" className="mb-4 overflow-hidden rounded-lg border border-primary-500 bg-base-850">
      <div className="flex items-center justify-between gap-3 bg-primary-500/15 px-4 py-3">
        <div>
          <h4 id="session-check" className="text-h4 text-content-primary">
            {sessions.length === 1 ? 'Did you do this study session?' : 'Did you do these study sessions?'}
          </h4>
          <p className="text-sm text-content-secondary">{sessions.length > 1 && `${sessions.length} to answer. `}Time you didn't get to is planned again.</p>
        </div>
        {sessions.length > 1 && (
          <Button size="sm" className="shrink-0" onClick={() => onAnswer(sessions, true)}>Yes to all</Button>
        )}
      </div>
      <ul className="max-h-72 overflow-y-auto border-t border-primary-500/40 px-4 py-1">
        {sessions.map((s) => (
          <li key={`${s.taskId} ${+new Date(s.startTime)}`} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-content-primary">{s.task || s.taskName}</p>
              <p className="text-xs text-content-muted">{when(s)}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button size="sm" variant="outline" className="text-xs" aria-label={`Yes, I did ${s.task || s.taskName}, ${when(s)}`} onClick={() => onAnswer([s], true)}>Yes</Button>
              <Button size="sm" variant="ghost" className="text-xs" aria-label={`No, I didn't do ${s.task || s.taskName}, ${when(s)}`} onClick={() => onAnswer([s], false)}>No</Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
