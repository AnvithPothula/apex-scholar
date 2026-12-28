import { useState, useCallback, useRef, useEffect } from 'react';
import { doc, increment, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from '../config/firestore';
import { useToast } from '../contexts/ToastContext';
import { removeTask } from '../services/classAssignments';
import { forReplan, hasEnded, minutesLeft, recordSessions, upcoming } from '../utils/sessionProgress';

// Gate debug logging behind development mode
const IS_DEV = process.env.NODE_ENV === 'development';
const debugLog = IS_DEV ? (...args) => console.log(...args) : () => {}; // eslint-disable-line no-console

// Helper function to convert schedule array back to object format
const convertArrayToScheduleObject = (scheduleArray) => {
  const scheduleObject = {};
  if (!Array.isArray(scheduleArray)) return {};
  scheduleArray.forEach(item => {
    if (item.date) {
      if (!scheduleObject[item.date]) scheduleObject[item.date] = [];
      scheduleObject[item.date].push(item);
    }
  });
  return scheduleObject;
};

const deadlineOf = (task) => (task.deadline.toDate ? task.deadline.toDate() : new Date(task.deadline));
export const overdueTasks = (tasks) => {
  const now = new Date();
  return (tasks || []).filter((t) => t && t.deadline && !t.is_completed && deadlineOf(t) < now);
};

/** The two schedules hold the same sessions at the same times. */
export const sameSchedule = (a, b) => {
  const keys = (list) => (list || []).map((i) => `${i.taskId} ${+new Date(i.startTime)} ${+new Date(i.endTime)}`).sort().join();
  return keys(a) === keys(b);
};

/**
 * Custom hook encapsulating schedule generation, blackout conflict resolution,
 * overdue task handling, and auto-trigger logic.
 */
export default function useScheduleGeneration({
  tasks,
  setTasks,
  scheduler,
  aiSchedule,
  setAiSchedule,
  user,
  isModalOpen,
  saveAiScheduleToFirebase,
}) {
  const { toast, removeToast } = useToast();
  const shortToastRef = useRef(null);

  // --- State ---
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasAutoTriggered, setHasAutoTriggered] = useState(false);
  // Tasks that only fit inside blocked times, waiting for the student's answer:
  // { conflicts, decisions: [{ taskId, approved }], options } or null.
  const [blackoutQuestion, setBlackoutQuestion] = useState(null);
  const [overdueTasksDialog, setOverdueTasksDialog] = useState({ show: false, tasks: [] });
  const [newAssignmentsAvailable, setNewAssignmentsAvailable] = useState(false);
  const [schedulePreview, setSchedulePreview] = useState(null); // { newSchedule: [] } when pending confirmation

  // --- Refs ---
  const isGeneratingRef = useRef(false);
  const failedAutoTriggerRef = useRef(false);
  const lastKnownTaskCountRef = useRef(0);
  const scheduleRegenerateRef = useRef(null);
  const deletingTaskRef = useRef(null);
  // Tracks whether we've scheduled the auto-trigger setTimeout. Prevents
  // the useEffect from re-scheduling on every render. Also stores the
  // timer ID so we can clear it on unmount only — not on dep changes,
  // which would cancel the timer before it fires.
  const autoTriggerScheduledRef = useRef(false);
  const autoTriggerTimerRef = useRef(null);

  // Helper to update both state and ref
  const updateIsGenerating = useCallback((value) => {
    setIsGenerating(value);
    isGeneratingRef.current = value;
  }, []);

  // --- Overdue task detection ---
  const handleOverdueTasks = useCallback((tasksToCheck) => {
    const overdue = overdueTasks(tasksToCheck);
    setOverdueTasksDialog((d) => (overdue.length || d.show ? { show: overdue.length > 0, tasks: overdue } : d));
    return overdue.length > 0;
  }, []);

  // Show the overdue banner whenever the task list has overdue work, not only
  // after a Generate click — otherwise it vanished on the next page load
  // while the task still read "Due: 5 months ago".
  useEffect(() => { handleOverdueTasks(tasks); }, [tasks, handleOverdueTasks]);

  // --- Process overdue task action (reschedule / delete) ---
  const processOverdueTaskAction = useCallback(async (task, action, newDeadline = null) => {
    if (!user) return;
    try {
      if (action === 'delete') {
        await removeTask(user.uid, task);
        setTasks(prev => prev.filter(t => t.id !== task.id));
        const nextSchedule = (Array.isArray(aiSchedule) ? aiSchedule : [])
          .filter(item => item && item.taskId !== task.id);
        setAiSchedule(nextSchedule);
        await saveAiScheduleToFirebase(nextSchedule);
        debugLog("🔄 Overdue task deleted, regenerating schedule...");
        setTimeout(() => {
          scheduleRegenerateRef.current?.({ quiet: true });
        }, 1000);
      } else if (action === 'reschedule' && newDeadline) {
        const taskRef = doc(db, "users", user.uid, "tasks", task.id);
        await updateDoc(taskRef, { deadline: Timestamp.fromDate(new Date(newDeadline)) });
        setTasks(prev => prev.map(t =>
          t.id === task.id
            ? { ...t, deadline: Timestamp.fromDate(new Date(newDeadline)) }
            : t
        ));
        const nextSchedule = (Array.isArray(aiSchedule) ? aiSchedule : [])
          .filter(item => item && (item.taskId !== task.id || hasEnded(item)));
        setAiSchedule(nextSchedule);
        await saveAiScheduleToFirebase(nextSchedule);
        debugLog("🔄 Task rescheduled, regenerating schedule...");
        setTimeout(() => {
          scheduleRegenerateRef.current?.({ quiet: true });
        }, 1000);
      }

      // Remove the processed task from the overdue dialog
      setOverdueTasksDialog(prev => {
        const remainingTasks = prev.tasks.filter(t => t.id !== task.id);
        if (remainingTasks.length === 0) {
          setTimeout(() => setOverdueTasksDialog({ show: false, tasks: [] }), 500);
        }
        return { ...prev, tasks: remainingTasks };
      });
    } catch (error) {
      console.error("Error processing overdue task:", error);
      toast.error("Failed to update task. Please try again.");
    }
  }, [user, setTasks, aiSchedule, setAiSchedule, saveAiScheduleToFirebase, toast]);

  /**
   * Plans the student's tasks around the sessions they already have.
   * - auto: the first plan, made without being asked. Never touches an existing one.
   * - quiet: follows an edit or a delete. Applies the change without a dialog.
   *   (It used to run as if "Plan my week" had been pressed: deleting the last
   *   task answered "Please create some tasks first!".)
   * - rebuild: starts over. The old plan stays unless there is a new one.
   * - decisions: answers to the blocked-times question.
   * - replan: ids of tasks to plan again even if a session of theirs is under way.
   */
  const generateIntelligentSchedule = useCallback(async ({ auto = false, quiet = false, rebuild = false, decisions = [], replan = [] } = {}) => {
    const asked = !auto && !quiet;
    const current = Array.isArray(aiSchedule) ? aiSchedule : [];
    const coming = upcoming(current); // ended sessions are kept too, as a record
    const open = tasks.filter((t) => !t.is_completed);
    if (!open.some((t) => minutesLeft(t) >= 1) && (!asked || !coming.length)) {
      if (asked && open.length) toast.info("You've done all the time you planned. Mark your tasks complete, or give them more time.");
      else if (asked) toast.info(tasks.length ? 'All your tasks are done. Add a new one to plan more.' : 'Add a task with a deadline first, then plan your week.');
      return;
    }
    if (!scheduler || isGeneratingRef.current || (auto && coming.length)) return;

    // Planning around overdue tasks would ignore what the student is about to
    // do with them. Automatic runs go ahead: nobody asked, so nobody is there
    // to answer.
    if (asked && handleOverdueTasks(tasks)) {
      toast.warning('Some tasks are past their deadline. Reschedule or remove them first, then plan again.');
      setTimeout(() => document.getElementById('overdue-tasks')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      return;
    }

    try {
      updateIsGenerating(true);
      removeToast(shortToastRef.current); // the last plan's warning may no longer be true
      if (asked) setNewAssignmentsAvailable(false);

      const now = new Date();
      const existing = rebuild ? current.filter((i) => new Date(i.endTime) <= now) : current;
      const result = scheduler.generateWeeklySchedule(forReplan(tasks, current, replan, now), now, decisions, convertArrayToScheduleObject(existing));
      debugLog('Generated schedule result:', result);

      if (result.blackoutConflicts?.length) {
        setBlackoutQuestion({ conflicts: result.blackoutConflicts, decisions, options: { auto, quiet, rebuild, replan } });
        return;
      }

      const planned = Object.entries(result.schedule).flatMap(([date, items]) => items.map((item) => ({
        ...item,
        task: item.taskName || item.task,
        startTime: new Date(item.startTime),
        endTime: new Date(item.endTime),
        date,
      })));

      const short = result.unscheduled || [];
      const unchanged = !rebuild && sameSchedule(current, planned);
      if (short.length && (asked || replan.length || !unchanged)) {
        const names = short.slice(0, 3).map((u) => u.name).join(', ') + (short.length > 3 ? ` and ${short.length - 3} more` : '');
        shortToastRef.current = toast.warning(`Not enough free time before the deadline for ${names}. Move the deadline, or free up time in Settings.`, { duration: 10000 });
      } else if (asked && !upcoming(planned).length) {
        toast.warning('No free time found in the next two weeks. Widen your study hours or remove some blocked times in Settings.');
      } else if (asked && unchanged) {
        toast.info('Your plan is already up to date.');
      }
      if (unchanged || (!upcoming(planned).length && (rebuild || !coming.length))) return;

      // Someone who pressed "Plan my week" sees what would change first.
      if (asked && !rebuild && coming.length) {
        setSchedulePreview({ newSchedule: planned });
        return;
      }
      setAiSchedule(planned);
      await saveAiScheduleToFirebase(planned);
    } catch (error) {
      console.error('Error generating schedule:', error);
      if (auto) failedAutoTriggerRef.current = true;
      else toast.error("Couldn't plan your schedule. Please try again.");
    } finally {
      updateIsGenerating(false);
    }
  }, [tasks, scheduler, aiSchedule, setAiSchedule, saveAiScheduleToFirebase, handleOverdueTasks, updateIsGenerating, toast, removeToast]);

  // Answer the blocked-times question for some of its tasks. The last answer
  // plans the week with all of them; they count for that plan only.
  const answerBlackouts = useCallback((taskIds, approved) => {
    if (!blackoutQuestion) return;
    const decisions = [...blackoutQuestion.decisions, ...taskIds.map((taskId) => ({ taskId, approved }))];
    const conflicts = blackoutQuestion.conflicts.filter((c) => !taskIds.includes(c.taskId));
    setBlackoutQuestion(conflicts.length ? { ...blackoutQuestion, conflicts, decisions } : null);
    if (!conflicts.length) generateIntelligentSchedule({ ...blackoutQuestion.options, decisions });
  }, [blackoutQuestion, generateIntelligentSchedule]);

  const replanRef = useRef({ ids: [], timer: null });
  /** The student's answer about ended sessions: they did them, or they didn't. */
  const answerSessions = useCallback(async (items, did) => {
    const next = recordSessions(aiSchedule, tasks, items, did);
    setAiSchedule(next.schedule); // at once, so a second tap can't count a session twice
    try {
      await Promise.all(Object.entries(next.minutes).map(([id, minutes]) =>
        updateDoc(doc(db, 'users', user.uid, 'tasks', id), { timeSpent: increment(minutes / 60) })));
    } catch (error) {
      console.error('Error saving study time:', error);
      setAiSchedule(aiSchedule);
      toast.error("Couldn't save that. Check your connection and try again.");
      return;
    }
    await saveAiScheduleToFirebase(next.schedule);
    if (did && next.finished.length) {
      const names = next.finished.map((t) => t.name).join(', ');
      toast.info(`That was all the time planned for ${names}. Mark it complete, or give it more time if there's work left.`, { duration: 8000 });
    }
    if (!next.replan.length) return;
    // Several quick answers make one plan, and none is lost while a plan is being saved.
    replanRef.current.ids.push(...next.replan);
    const run = () => {
      if (isGeneratingRef.current) { replanRef.current.timer = setTimeout(run, 500); return; }
      scheduleRegenerateRef.current?.({ quiet: true, replan: replanRef.current.ids.splice(0) });
    };
    clearTimeout(replanRef.current.timer);
    replanRef.current.timer = setTimeout(run, 500);
  }, [aiSchedule, tasks, user, setAiSchedule, saveAiScheduleToFirebase, toast]);

  // Keep ref in sync
  useEffect(() => {
    scheduleRegenerateRef.current = generateIntelligentSchedule;
  }, [generateIntelligentSchedule]);

  // Reset auto-trigger flag when tasks change (only if no existing schedule)
  useEffect(() => {
    const hasExistingSchedule = upcoming(aiSchedule).length > 0;
    if (!hasExistingSchedule && !failedAutoTriggerRef.current) {
      setHasAutoTriggered(false);
    }

    const lastCount = lastKnownTaskCountRef.current;
    if (hasExistingSchedule && tasks.length > lastCount && lastCount > 0) {
      setNewAssignmentsAvailable(true);
      debugLog(`📬 New assignments detected: ${tasks.length - lastCount} new tasks`);
    }

    lastKnownTaskCountRef.current = tasks.length;
  }, [tasks.length, user?.uid, aiSchedule]);

  // Auto-trigger scheduling
  useEffect(() => {
    // The autoTriggerScheduledRef guard prevents this effect from queueing
    // a new timer on every re-render. The previous version called
    // `setHasAutoTriggered(true)` BEFORE the setTimeout, which triggered
    // an immediate re-render, ran the effect's cleanup (clearTimeout), and
    // killed the timer before it could fire. Net effect: auto-trigger
    // logged "🔄 Auto-triggering..." but generateIntelligentSchedule was
    // never actually called.
    if (autoTriggerScheduledRef.current) return;

    const hasExistingSchedule = upcoming(aiSchedule).length > 0;

    // `scheduler` exists only once the student's own settings have loaded.
    if (tasks.length > 0 && scheduler && !isGenerating && !blackoutQuestion && !isModalOpen && !hasAutoTriggered && !hasExistingSchedule && !failedAutoTriggerRef.current) {
      debugLog("🔄 Auto-triggering schedule generation (no existing schedule found)");
      autoTriggerScheduledRef.current = true;
      autoTriggerTimerRef.current = setTimeout(() => {
        setHasAutoTriggered(true);
        // The current one: tasks may have arrived in the last half second.
        scheduleRegenerateRef.current({ auto: true });
      }, 500);
    } else if (hasExistingSchedule && !hasAutoTriggered) {
      debugLog("📅 Existing schedule found - skipping auto-trigger to preserve scheduled times");
      autoTriggerScheduledRef.current = true;
      setHasAutoTriggered(true);
    }
  }, [tasks.length, scheduler, isGenerating, blackoutQuestion, isModalOpen, hasAutoTriggered, aiSchedule]);

  // Clear the auto-trigger timer ONLY on unmount, so dep changes don't
  // race-cancel it.
  useEffect(() => () => {
    if (autoTriggerTimerRef.current) clearTimeout(autoTriggerTimerRef.current);
  }, []);

  // Confirm the previewed schedule
  const confirmSchedulePreview = useCallback(async () => {
    if (!schedulePreview) return;
    const { newSchedule } = schedulePreview;
    setSchedulePreview(null);
    setAiSchedule(newSchedule);
    await saveAiScheduleToFirebase(newSchedule);
    debugLog("✅ Schedule confirmed and saved successfully!");
  }, [schedulePreview, setAiSchedule, saveAiScheduleToFirebase]);

  // Cancel the previewed schedule
  const cancelSchedulePreview = useCallback(() => {
    setSchedulePreview(null);
  }, []);

  return {
    isGenerating,
    blackoutConflicts: blackoutQuestion?.conflicts || [],
    answerBlackouts,
    answerSessions,
    dismissBlackouts: () => setBlackoutQuestion(null),
    overdueTasksDialog,
    newAssignmentsAvailable,
    setNewAssignmentsAvailable,
    generateIntelligentSchedule,
    processOverdueTaskAction,
    deletingTaskRef,
    scheduleRegenerateRef,
    setOverdueTasksDialog,
    schedulePreview,
    confirmSchedulePreview,
    cancelSchedulePreview,
  };
}
