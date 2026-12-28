import React, { useState } from 'react';
import { format } from 'date-fns';
import { AlertTriangle, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '../ui/UIComponents';
import { useConfirm } from '../../contexts/ConfirmContext';

const formatLocalDateTimeInput = (date = new Date()) => {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

/**
 * Non-blocking inline banner showing overdue tasks.
 * Users can expand to see details, reschedule, delete, or dismiss.
 */
export default function OverdueTasksBanner({
  tasks,
  onReschedule,
  onDelete,
  onDismiss,
  deletingTaskRef,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [dates, setDates] = useState({}); // task id -> the new due date being picked

  const confirm = useConfirm();
  if (!tasks || tasks.length === 0) return null;

  return (
    <div id="overdue-tasks" className="mb-4 rounded-lg border border-warning-500 bg-warning-900 overflow-hidden scroll-mt-24">
      {/* Collapsed header */}
      {/* A real button, so the list opens from the keyboard too; the
          dismiss button sits beside it because buttons can't nest. */}
      <div className="flex items-center gap-2 pr-4">
        <button
          type="button"
          aria-expanded={isExpanded}
          className="flex flex-1 items-center justify-between gap-2 pl-4 py-3 text-left"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-warning-400" strokeWidth={1.5} />
            <span className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
              <span className="text-sm font-medium text-warning-400">
                {tasks.length} overdue task{tasks.length !== 1 ? 's' : ''}
              </span>
              <span className="text-xs text-content-muted">Move or delete to keep planning</span>
            </span>
          </span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-content-muted" strokeWidth={1.5} />
          ) : (
            <ChevronDown className="w-4 h-4 text-content-muted" strokeWidth={1.5} />
          )}
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="text-content-muted hover:text-content-primary transition-colors"
          aria-label="Dismiss overdue banner"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Expanded task list */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-2 max-h-48 overflow-y-auto border-t border-warning-500">
          {tasks.map((task) => {
            const deadline = task.deadline?.toDate ? task.deadline.toDate() : new Date(task.deadline);

            return (
              <div key={task.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2">
                <div className="flex-1 min-w-[10rem]">
                  <p className="text-sm font-medium text-content-primary truncate">{task.name}</p>
                  <p className="text-xs text-error-400">
                    Was due {format(deadline, 'MMM d')}{task.subject && ` (${task.subject})`}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    type="datetime-local"
                    className="h-7 rounded border border-border-strong invalid:border-error-500 bg-base-800 px-1.5 text-xs text-content-primary w-40"
                    min={formatLocalDateTimeInput()}
                    aria-label={`New due date for ${task.name}`}
                    onClick={(e) => e.stopPropagation()}
                    value={dates[task.id] || ''}
                    onChange={(e) => setDates({ ...dates, [task.id]: e.target.value })}
                  />
                  {/* Its own button: moving the task as soon as a date was
                      picked left no chance to pick the time. */}
                  <Button
                    size="sm"
                    disabled={!(new Date(dates[task.id]) > new Date())}
                    onClick={() => onReschedule(task, dates[task.id])}
                    aria-label={`Move ${task.name} to the new due date`}
                    className="text-xs h-7 px-2"
                  >
                    Move
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (deletingTaskRef?.current === task.id) return;
                      const ok = await confirm({ title: 'Delete task?', message: `Delete "${task.name}"? This can't be undone.`, confirmText: 'Delete' });
                      if (ok) {
                        if (deletingTaskRef) deletingTaskRef.current = task.id;
                        onDelete(task);
                        setTimeout(() => {
                          if (deletingTaskRef) deletingTaskRef.current = null;
                        }, 1000);
                      }
                    }}
                    aria-label={`Delete ${task.name}`}
                    className="text-error-400 border-error-500 hover:bg-error-900 text-xs h-7 px-2"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
