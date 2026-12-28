import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from "react";
import { Plus, Calendar, ChevronDown, ListTodo, Settings2 } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { addDoc, collection, query, orderBy, onSnapshot, updateDoc, doc, serverTimestamp, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { useConfirm } from "../contexts/ConfirmContext";
import errorLogger from "../utils/errorLogger";
import { classColor } from "../utils/subjectSearch";
import { db } from "../config/firestore";
import { TaskCard } from "../components/scheduler/TaskCard.jsx";
import { TaskModal } from "../components/scheduler/TaskModal.jsx";
import APExamDashboard from "../components/scheduler/APExamDashboard.jsx";
import CalendarGrid from "../components/scheduler/CalendarGrid.jsx";
import CalendarHeader from "../components/scheduler/CalendarHeader.jsx";
import BlackoutConflictDialog from "../components/scheduler/BlackoutConflictDialog.jsx";
import SchedulePreviewDialog from "../components/scheduler/SchedulePreviewDialog.jsx";
import SessionCheck from "../components/scheduler/SessionCheck.jsx";
import OverdueTasksBanner from "../components/scheduler/OverdueTasksBanner.jsx";
import { Button, ScrollArea, Badge, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "../components/ui/UIComponents.jsx";
import IntelligentScheduler, { normalizeTask } from "../utils/intelligentScheduler";
import useScheduleGeneration, { overdueTasks } from "../hooks/useScheduleGeneration";
import { hasEnded, KEEP_DAYS, unansweredSessions, upcoming } from '../utils/sessionProgress';
import { removeTask, syncAssignmentsToTasks } from '../services/classAssignments';
// Renders nothing unless the student signed in with Schoology.
// The Settings sections the scheduler reads, opened from the header menu.
const SCHEDULE_SETTINGS = [
  ['settings-study', 'Study preferences'],
  ['settings-blackout', 'Blocked times'],
  ['settings-schoology', 'Class calendar'],
];

const GradeCalculator = lazy(() => import("../components/scheduler/GradeCalculator.jsx"));

// Gate debug logging behind development mode
const IS_DEV = process.env.NODE_ENV === 'development';
const debugLog = IS_DEV ? (...args) => console.log(...args) : () => {}; // eslint-disable-line no-console

const getDefaultSchedulerPreferences = () => ({
  preferredStudyTimes: ['morning', 'evening'],
  sessionLength: 50,
  breakLength: 10,
  breakDuration: 10,
  longBreakLength: 30,
  maxStudyHoursPerDay: 6,
  studyStartTime: 7,
  studyEndTime: 22,
  weekendStudy: true,
  studyIntensity: 'moderate',
  preferMorningStudy: true,
  maxConcurrentSubjects: 3,
  difficultTasksInMorning: true,
  avoidPostLunchDip: true,
  procrastinationBuffer: 0.2,
  blackoutSchedule: {},
  learningHistory: []
});

const numberOrDefault = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const normalizeSchedulerPreferences = (userData = {}) => {
  const defaults = getDefaultSchedulerPreferences();
  const saved = userData.studyPreferences || {};
  const breakLength = numberOrDefault(saved.breakLength ?? saved.breakDuration, defaults.breakLength);

  return {
    ...defaults,
    ...saved,
    sessionLength: numberOrDefault(saved.sessionLength, defaults.sessionLength),
    breakLength,
    breakDuration: breakLength,
    longBreakLength: numberOrDefault(saved.longBreakLength, defaults.longBreakLength),
    maxStudyHoursPerDay: numberOrDefault(saved.maxStudyHoursPerDay, defaults.maxStudyHoursPerDay),
    studyStartTime: numberOrDefault(saved.studyStartTime, defaults.studyStartTime),
    studyEndTime: numberOrDefault(saved.studyEndTime, defaults.studyEndTime),
    maxConcurrentSubjects: numberOrDefault(saved.maxConcurrentSubjects, defaults.maxConcurrentSubjects),
    procrastinationBuffer: numberOrDefault(saved.procrastinationBuffer, defaults.procrastinationBuffer),
    weekendStudy: saved.weekendStudy !== false,
    blackoutSchedule: userData.blackoutDates || saved.blackoutSchedule || defaults.blackoutSchedule,
    learningHistory: userData.learningHistory || saved.learningHistory || defaults.learningHistory
  };
};

const toSerializableDate = (value) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

export default function SmartScheduler() {
  const { user } = useAuth();
  const { toast } = useToast();
  const confirm = useConfirm();
  const [tasks, setTasks] = useState([]);
  const [tasksLoaded, setTasksLoaded] = useState(false);
  const [tasksOpen, setTasksOpen] = useState(false); // phones only; from md up the list always shows
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [aiSchedule, setAiSchedule] = useState([]);
  const [scheduler, setScheduler] = useState(null);
  const [isLoadingPreferences, setIsLoadingPreferences] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [scheduleViewMode, setScheduleViewMode] = useState('list'); // 'list' | 'week' | 'month'
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [userPreferences, setUserPreferences] = useState(getDefaultSchedulerPreferences);

  // Initialize the IntelligentScheduler when preferences are loaded
  useEffect(() => {
    // Without the saved plan and settings there is no scheduler, so nothing
    // can be planned and saved over them.
    if (userPreferences && !isLoadingPreferences && !loadFailed) {
      try {
        const newScheduler = new IntelligentScheduler(userPreferences);
        // Load any saved learning history
        if (userPreferences.learningHistory && userPreferences.learningHistory.length > 0) {
          newScheduler.loadLearningHistory(userPreferences.learningHistory);
        }
        setScheduler(newScheduler);
        debugLog("✅ Scheduler initialized with preferences");
      } catch (error) {
        console.error("❌ Error initializing scheduler:", error);
        // Fallback with default preferences
        setUserPreferences(getDefaultSchedulerPreferences());
      }
    }
  }, [userPreferences, isLoadingPreferences, loadFailed]);



  // Deep sanitize function to clean undefined values
  const deepSanitize = useCallback((obj) => {
    if (obj === null || obj === undefined) {
      return null;
    }
    
    if (Array.isArray(obj)) {
      return obj.map(item => deepSanitize(item)).filter(item => item !== undefined);
    }
    
    if (typeof obj === 'object') {
      const sanitized = {};
      for (const [key, value] of Object.entries(obj)) {
        const sanitizedValue = deepSanitize(value);
        if (sanitizedValue !== undefined) {
          sanitized[key] = sanitizedValue;
        }
      }
      return sanitized;
    }
    
    return obj;
  }, []);

  // Save user preferences to Firebase
  const saveUserPreferencesToFirebase = useCallback(async (preferences) => {
    if (!user) {
      console.error("Cannot save preferences: No user authenticated");
      return;
    }
    
    debugLog("Attempting to save preferences to Firebase for user:", user.uid);
    
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const normalizedPreferences = normalizeSchedulerPreferences({
        studyPreferences: preferences,
        blackoutDates: preferences.blackoutSchedule,
        learningHistory: preferences.learningHistory
      });
      const dataToSave = {
        studyPreferences: {
          sessionLength: normalizedPreferences.sessionLength,
          breakLength: normalizedPreferences.breakLength,
          longBreakLength: normalizedPreferences.longBreakLength,
          maxStudyHoursPerDay: normalizedPreferences.maxStudyHoursPerDay,
          studyStartTime: normalizedPreferences.studyStartTime,
          studyEndTime: normalizedPreferences.studyEndTime,
          weekendStudy: normalizedPreferences.weekendStudy,
          studyIntensity: normalizedPreferences.studyIntensity,
          preferMorningStudy: normalizedPreferences.preferMorningStudy,
          maxConcurrentSubjects: normalizedPreferences.maxConcurrentSubjects,
          difficultTasksInMorning: normalizedPreferences.difficultTasksInMorning,
          avoidPostLunchDip: normalizedPreferences.avoidPostLunchDip,
          procrastinationBuffer: normalizedPreferences.procrastinationBuffer
        },
        blackoutDates: normalizedPreferences.blackoutSchedule || {}
      };
      
      // Sanitize the data to prevent undefined values
      const sanitizedData = deepSanitize(dataToSave);
      
      debugLog("Data being saved (sanitized):", sanitizedData);
      // The timestamp goes in after: deepSanitize copied it into a plain map.
      await setDoc(userDocRef, { ...sanitizedData, preferencesLastUpdated: serverTimestamp() }, { merge: true });
      
      debugLog("✅ User preferences saved to Firebase successfully");
    } catch (error) {
      console.error("❌ Error saving user preferences to Firebase:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
    }
  }, [user, deepSanitize]);

  // Load user preferences and schedule from Firebase
  useEffect(() => {
    if (!user) {
      setIsLoadingPreferences(false);
      debugLog("No user found, skipping preference loading");
      return;
    }
    
    debugLog("Starting to load user preferences for:", user.uid);
    
    const loadUserData = async () => {
      try {
        setIsLoadingPreferences(true);
        setLoadFailed(false);
        
        const userDocRef = doc(db, 'users', user.uid);
        const userDocSnap = await getDoc(userDocRef);
        
        debugLog("User document exists:", userDocSnap.exists());
        
        const defaultPrefs = getDefaultSchedulerPreferences();
        
        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          debugLog("User data loaded:", userData);
          
          // Load study preferences (merge with defaults)
          if (userData.studyPreferences) {
            const prefs = normalizeSchedulerPreferences(userData);
            setUserPreferences(prefs);
            debugLog("User preferences set:", prefs);
          } else {
            // No preferences saved yet, use defaults and save them, keeping any
            // blocked times (this used to replace them with none)
            const prefs = normalizeSchedulerPreferences(userData);
            setUserPreferences(prefs);
            await saveUserPreferencesToFirebase(prefs);
            debugLog("No saved preferences, using and saving defaults:", defaultPrefs);
          }
          
          // Load saved AI schedule
          if (userData.aiSchedule && Array.isArray(userData.aiSchedule)) {
            // Convert saved schedule back to proper Date objects
            const now = new Date();
            const restoredSchedule = userData.aiSchedule.map(item => ({
              ...item,
              startTime: item.startTime ? new Date(item.startTime) : null,
              endTime: item.endTime ? new Date(item.endTime) : null
            })).filter(item => {
              // Ended sessions stay for a week, so the student can say whether
              // they did them. (Legacy items may have no endTime.)
              if (!item.startTime) return false;
              const horizon = item.endTime || item.startTime;
              return now - horizon < KEEP_DAYS * 864e5;
            });
            setAiSchedule(restoredSchedule);
            debugLog("Restored AI schedule:", restoredSchedule.length, "items");
          }
        } else {
          // New user with no document, use defaults and save them
          setUserPreferences(defaultPrefs);
          await saveUserPreferencesToFirebase(defaultPrefs);
          debugLog("New user detected, using and saving default preferences:", defaultPrefs);
        }
      } catch (error) {
        console.error("Error loading user data:", error);
        // Use defaults for this session so the page still works, but do NOT
        // persist them: a failed READ says nothing about what is stored, and
        // saving here overwrote the user's real preferences and blackouts.
        setUserPreferences(getDefaultSchedulerPreferences());
        setLoadFailed(true);
        toast.error("Couldn't load your schedule. Reload the page to try again.");
      } finally {
        setIsLoadingPreferences(false);
        debugLog("Finished loading preferences");
      }
    };
    
    loadUserData();
  }, [user, saveUserPreferencesToFirebase, toast]);

  // Class assignments become tasks (the listener below picks them up).
  useEffect(() => {
    if (user?.uid) syncAssignmentsToTasks(user.uid);
  }, [user?.uid]);

  // Load tasks from Firebase
  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "users", user.uid, "tasks"), orderBy("created_at", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const tasksData = [];
      querySnapshot.forEach((doc) => {
        if (!doc.data().removed) tasksData.push(normalizeTask({ id: doc.id, ...doc.data() })); // see removeTask
      });
      setTasks(tasksData);
      setTasksLoaded(true);
    }, (error) => {
      console.error("❌ Error loading tasks:", error);
    });

    return () => unsubscribe();
  }, [user]);

  // Save AI schedule to Firebase
  const saveAiScheduleToFirebase = useCallback(async (schedule) => {
    if (!user || !scheduler) {
      console.error("Cannot save schedule: Missing user or scheduler");
      return;
    }
    
    if (!Array.isArray(schedule)) {
      console.error("Cannot save schedule: Schedule is not an array", schedule);
      return;
    }
    
    debugLog("Attempting to save AI schedule to Firebase for user:", user.uid);
    
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const dataToSave = {
        aiSchedule: schedule.map(item => ({
          ...item,
          startTime: toSerializableDate(item.startTime),
          endTime: toSerializableDate(item.endTime)
        })),
        learningHistory: scheduler.getLearningHistoryForSave ? scheduler.getLearningHistoryForSave() : []
      };
      
      // Sanitize the data to prevent undefined values
      const sanitizedData = deepSanitize(dataToSave);
      
      debugLog("Schedule data being saved (sanitized):", sanitizedData);
      await setDoc(userDocRef, { ...sanitizedData, lastScheduleGenerated: serverTimestamp() }, { merge: true });
      
      debugLog("✅ AI schedule and learning history saved to Firebase successfully");
    } catch (error) {
      console.error("❌ Error saving AI schedule to Firebase:", error);
      toast.error("Your schedule changed here but couldn't be saved. Check your connection and try again.");
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
    }
  }, [user, scheduler, deepSanitize, toast]);

  // Schedule generation hook — encapsulates generation, conflicts, overdue handling, auto-trigger
  const {
    isGenerating,
    blackoutConflicts,
    answerBlackouts,
    answerSessions,
    dismissBlackouts,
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
  } = useScheduleGeneration({
    tasks,
    setTasks,
    scheduler,
    aiSchedule,
    setAiSchedule,
    user,
    isModalOpen,
    saveAiScheduleToFirebase,
  });

  // Remove completed items from schedule and tasks
  const removeCompletedItems = async () => {
    if (!user) {
      console.error("Cannot remove completed items: No user authenticated");
      return;
    }
    const completedTaskIds = [...doneTaskIds];
    const count = completedTaskIds.length;
    if (!count) {
      toast.info('No completed tasks to remove.');
      return;
    }
    const ok = await confirm({ title: `Remove ${count} completed ${count === 1 ? 'task' : 'tasks'}?`, message: 'Completed work is deleted for good, along with its sessions.', confirmText: 'Remove' });
    if (!ok) return;
    
    try {
      
      // Remove completed tasks from Firebase
      for (const taskId of completedTaskIds) {
        try {
          await removeTask(user.uid, tasks.find((t) => t.id === taskId));
        } catch (error) {
          console.error(`Error deleting task ${taskId}:`, error);
        }
      }
      
      // Remove schedule items for completed tasks
      const safeAiSchedule = Array.isArray(aiSchedule) ? aiSchedule : [];
      const validItems = safeAiSchedule.filter(item => {
        // Keep items that are not completed AND don't belong to completed tasks
        return item && !item.completed && !completedTaskIds.includes(item.taskId);
      });
      
      setAiSchedule(validItems);
      await saveAiScheduleToFirebase(validItems);
      debugLog("✅ Completed tasks and their schedule items removed");
    } catch (error) {
      console.error("Error removing completed items:", error);
    }
  };

  const refreshSchedule = async () => {
    // Planning stops at overdue tasks (and says so), so don't ask first.
    const ok = overdueTasks(tasks).length > 0
      || await confirm({ title: 'Rebuild your schedule?', message: 'This clears every planned session and builds a new plan from your tasks.', confirmText: 'Rebuild' });
    // Through the ref: the plan may have changed while the dialog was open.
    if (ok) scheduleRegenerateRef.current({ rebuild: true });
  };

  const handleToggleTaskComplete = async (task) => {
    try {
      const taskRef = doc(db, "users", user.uid, "tasks", task.id);
      await updateDoc(taskRef, { is_completed: !task.is_completed });
    } catch (error) {
      console.error("Error toggling task completion:", error);
      toast.error("Couldn't update the task. Try again.");
    }
  };

  const handleDeleteTask = async (taskId) => {
    // Prevent double execution in StrictMode
    if (deletingTaskRef.current === taskId) return;

    const ok = await confirm({ title: 'Delete task?', message: 'This task will be removed from your schedule.', confirmText: 'Delete' });
    if (ok) {
      deletingTaskRef.current = taskId;
      try {
        await removeTask(user.uid, tasks.find((t) => t.id === taskId));

        const nextSchedule = (Array.isArray(aiSchedule) ? aiSchedule : [])
          .filter(item => item && item.taskId !== taskId);
        setAiSchedule(nextSchedule);
        await saveAiScheduleToFirebase(nextSchedule);
        
        // Trigger schedule regeneration after deletion
        debugLog("🔄 Task deleted, regenerating schedule...");
        setTimeout(() => {
          scheduleRegenerateRef.current?.({ quiet: true });
        }, 500);
        
      } catch (error) {
        console.error("Error deleting task:", error);
        toast.error("Couldn't delete the task. Try again.");
      } finally {
        // Reset the flag after a short delay
        setTimeout(() => {
          deletingTaskRef.current = null;
        }, 1000);
      }
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    try {
      // Only what the plan is built from replans the task. Fixing a typo in the
      // name used to throw its sessions away.
      const replan = editingTask && (
        ['type', 'difficulty', 'estimated_time', 'priority'].some((k) => taskData[k] !== (editingTask[k] ?? (k === 'priority' ? 'medium' : undefined)))
        || format(taskData.deadline, 'yyyy-MM-dd HH:mm') !== (editingTask.deadline && format(editingTask.deadline.toDate?.() || new Date(editingTask.deadline), 'yyyy-MM-dd HH:mm')));
      if (editingTask) {
        await updateDoc(doc(db, "users", user.uid, "tasks", editingTask.id), taskData);
      }
      if (replan) {
        const nextSchedule = (Array.isArray(aiSchedule) ? aiSchedule : [])
          .filter(item => item && (item.taskId !== editingTask.id || hasEnded(item)));
        setAiSchedule(nextSchedule);
        await saveAiScheduleToFirebase(nextSchedule);
      } else if (!editingTask) {
        await addDoc(collection(db, "users", user.uid, "tasks"), {
          ...taskData,
          created_at: serverTimestamp(),
          is_completed: false
        });
      }
      setIsModalOpen(false);

      if (replan) {
        setTimeout(() => {
          scheduleRegenerateRef.current?.({ quiet: true });
        }, 750);
      }
    } catch (error) {
      console.error("Error saving task:", error);
      toast.error("Failed to save task. Please try again.");
    }
  };

  // Pre-group schedule items by day to avoid per-day .filter() on every render
  const scheduleByDay = useMemo(() => {
    const safeSchedule = Array.isArray(aiSchedule) ? aiSchedule : [];
    // A task deleted on another device (or by a sync) left its sessions on the
    // calendar until the next rebuild; skip sessions whose task is gone.
    const live = tasksLoaded ? new Map(tasks.map((t) => [t.id, t])) : null;
    const grouped = {};
    safeSchedule.forEach(item => {
      if (!item || !item.startTime) return;
      const source = live && live.get(item.taskId);
      if (live && item.taskId && !source) return;
      const itemDate = item.startTime instanceof Date ? item.startTime : new Date(item.startTime);
      const key = format(itemDate, 'yyyy-MM-dd');
      if (!grouped[key]) grouped[key] = [];
      // The task's name now, not when it was planned.
      grouped[key].push(source ? { ...item, task: source.name, subject: source.subject } : item);
    });
    // Sessions added after a rebuild (a new task, a reschedule) were appended,
    // so a 7 AM session could list after 11:45 AM on the same day.
    Object.values(grouped).forEach((day) => day.sort((x, y) => new Date(x.startTime) - new Date(y.startTime)));
    return grouped;
  }, [aiSchedule, tasks, tasksLoaded]);

  // Sessions of a finished task show as done, whether or not each one was
  // answered for (item.completed).
  const doneTaskIds = useMemo(() => new Set(tasks.filter((t) => t.is_completed).map((t) => t.id)), [tasks]);

  // Adapter for CalendarGrid: returns schedule items for a given date
  const getTasksForDate = useCallback((date) => {
    const key = format(date, 'yyyy-MM-dd');
    return (scheduleByDay[key] || []).map(item => ({
      id: item.id || `${item.taskId || item.task}-${key}`,
      taskId: item.taskId,
      name: item.task || item.taskName || 'Unnamed Task',
      subject: item.subject || '',
      startTime: item.startTime instanceof Date ? item.startTime.toISOString() : item.startTime,
      endTime: item.endTime instanceof Date ? item.endTime.toISOString() : item.endTime,
      scheduled_start: item.startTime instanceof Date ? item.startTime.toISOString() : item.startTime,
      scheduled_end: item.endTime instanceof Date ? item.endTime.toISOString() : item.endTime,
      duration: item.duration,
      difficulty: item.difficulty || 'Medium',
      completed: !!item.completed || doneTaskIds.has(item.taskId),
    }));
  }, [scheduleByDay, doneTaskIds]);

  const handleScheduleItemClick = useCallback((scheduleTask) => {
    const sourceTask = tasks.find(task => task.id === (scheduleTask.taskId || scheduleTask.id));
    if (!sourceTask) {
      toast.warning("The original task for this schedule item no longer exists.");
      return;
    }
    setEditingTask(sourceTask);
    setIsModalOpen(true);
  }, [tasks, toast]);

  if (!user) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center bg-base-950">
        <div className="text-center">
          <h2 className="text-2xl font-bold font-display text-content-primary mb-4">Please Log In</h2>
          <p className="text-content-secondary">You need to be logged in to access the scheduler.</p>
        </div>
      </div>
    );
  }

  return (
    // Below md the page itself scrolls, sidebar first: a fixed-height shell
    // put the "Scheduler" heading under the schedule (order-2) and squeezed
    // both lists into nested scroll boxes.
    <div className="md:h-[calc(100dvh-4rem)] flex flex-col md:flex-row bg-base-950">
      <div className="w-full md:w-72 lg:w-80 md:border-r border-b md:border-b-0 border-border flex flex-col bg-base-850">
        <div className="p-4 sm:p-6 md:px-4 lg:px-6 border-b border-border bg-base-850">
          <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
            <h1 className="text-xl sm:text-2xl md:text-xl lg:text-2xl font-bold font-display text-content-primary">Scheduler</h1>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button size="sm" variant="outline" aria-label="Schedule settings" title="Schedule settings">
                    <Settings2 strokeWidth={1.5} size={16} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="mt-1 w-52">
                  {SCHEDULE_SETTINGS.map(([hash, label]) => (
                    <Link key={hash} to={`/settings#${hash}`} className="block rounded-lg px-3 py-2 text-sm text-content-primary hover:bg-base-750 focus:bg-base-750 focus:outline-none">
                      {label}
                    </Link>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button size="sm" onClick={handleCreateTask} className="bg-content-primary text-base-950 hover:opacity-90 text-xs sm:text-sm">
                <Plus strokeWidth={1.5} size={14} className="mr-1"/>
                Task
              </Button>
            </div>
          </div>
          <p className="text-content-secondary text-xs sm:text-sm">Manage your AP study schedule and deadlines</p>
        </div>
        
        <div className="p-3 sm:p-4">
          {/* New assignments notification */}
          {newAssignmentsAvailable && (
            <div className="mb-3 p-3 bg-base-800 border border-border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-content-secondary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-content-primary">
                      You have new tasks that aren't in your plan yet.
                      <span className="block text-xs text-content-secondary mt-1">
                        Press “Plan my week” to include them.
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss"
                  onClick={() => setNewAssignmentsAvailable(false)}
                  className="flex-shrink-0 ml-3 text-content-muted hover:text-content-secondary"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          )}
          
          <Button 
            className="w-full mb-2 bg-content-primary text-base-950 hover:opacity-90 text-xs sm:text-sm py-2 sm:py-3" 
            onClick={() => generateIntelligentSchedule()}
            disabled={isLoadingPreferences || !scheduler || isGenerating}
          >
            <span className="truncate">
              {isLoadingPreferences ? 'Loading...' : isGenerating ? 'Planning...' : 'Plan my week'}
            </span>
          </Button>
          
          {Array.isArray(aiSchedule) && aiSchedule.length > 0 && (
            <div className="space-y-1 sm:space-y-2">
              <Button 
                size="sm" 
                variant="outline" 
                className="w-full text-xs" 
                onClick={removeCompletedItems}
              >
                Remove Completed
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="w-full text-xs" 
                onClick={refreshSchedule}
              >
                Rebuild Schedule
              </Button>
            </div>
          )}
        </div>

        {/* AP Exam Dashboard */}
        <div className="px-3 sm:px-4 pb-4 space-y-3">
          <Suspense fallback={null}><GradeCalculator /></Suspense>
          <APExamDashboard />
        </div>
        
        {/* Below md the page scrolls as one, so an open list would push the
            schedule thousands of pixels down. */}
        {tasks.length > 0 && (
          <div className="md:hidden px-3 sm:px-4 pb-4">
            <button
              type="button"
              aria-expanded={tasksOpen}
              aria-controls="task-list"
              onClick={() => setTasksOpen((open) => !open)}
              className="w-full flex items-center gap-3 rounded-lg border border-border bg-base-850 p-4 text-left"
            >
              <ListTodo className="w-5 h-5 shrink-0 text-content-muted" strokeWidth={1.5} />
              <span className="flex-1 min-w-0">
                <span className="block text-body-sm font-medium text-content-primary">Tasks</span>
                <span className="block text-body-sm text-content-secondary">
                  {tasks.length - doneTaskIds.size} to do{doneTaskIds.size > 0 && ` · ${doneTaskIds.size} done`}
                </span>
              </span>
              <ChevronDown className={`w-4 h-4 shrink-0 text-content-muted transition-transform ${tasksOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} />
            </button>
          </div>
        )}
        <div id="task-list" className={`flex-1 overflow-hidden ${tasks.length > 0 && !tasksOpen ? 'max-md:hidden' : ''}`}>
          <ScrollArea className="h-full px-3 sm:px-4">
            <div className="space-y-1 sm:space-y-2 pb-4">
              {tasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onEdit={() => handleEditTask(task)}
                  onDelete={() => handleDeleteTask(task.id)}
                  onComplete={() => handleToggleTaskComplete(task)}
                />
              ))}
              {tasks.length === 0 && (
                <div className="text-center py-6 sm:py-8 text-content-muted">
                  <Calendar strokeWidth={1.5} size={40} className="sm:w-12 sm:h-12 mx-auto mb-2 opacity-50"/>
                  <p className="text-xs sm:text-sm font-medium">No tasks yet</p>
                  <p className="text-xs mb-3">Create tasks with deadlines to generate your smart schedule</p>
                  <Button 
                    size="sm" 
                    onClick={handleCreateTask}
                    className="text-xs bg-content-primary text-base-950 hover:opacity-90"
                  >
                    <Plus strokeWidth={1.5} size={12} className="mr-1"/>
                    Add Your First Task
                  </Button>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Main schedule view - responsive */}
      <div className="flex-1 min-w-0 bg-base-950 min-h-0">
        <div className="p-4 sm:p-6 h-full flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-semibold font-display text-content-primary whitespace-nowrap">Your schedule</h3>
            <div className="flex items-center gap-2">
              {/* The toggle used to hide until a schedule existed, so deadlines
                  and exam dates had no calendar to show on. */}
              {(tasks.length > 0 || (Array.isArray(aiSchedule) && aiSchedule.length > 0)) && (
                <>
                  <span className="text-xs sm:text-sm text-content-muted mr-2 whitespace-nowrap">
                    {(() => { const n = upcoming(Object.values(scheduleByDay).flat()).filter(item => !item.completed && !doneTaskIds.has(item.taskId)).length; return `${n} ${n === 1 ? 'session' : 'sessions'}`; })()}
                  </span>
                  <div className="flex rounded-md border border-border overflow-hidden">
                    {['list', 'week', 'month'].map(mode => (
                      <button
                        key={mode}
                        onClick={() => setScheduleViewMode(mode)}
                        aria-pressed={scheduleViewMode === mode}
                        className={`px-2 py-1 text-xs capitalize transition-colors ${
                          scheduleViewMode === mode
                            ? 'bg-content-primary text-base-950'
                            : 'bg-base-800 text-content-muted hover:text-content-secondary'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Non-blocking overdue tasks banner */}
          {overdueTasksDialog.show && overdueTasksDialog.tasks.length > 0 && (
            <OverdueTasksBanner
              tasks={overdueTasksDialog.tasks}
              onReschedule={(task, newDeadline) => processOverdueTaskAction(task, 'reschedule', newDeadline)}
              onDelete={(task) => processOverdueTaskAction(task, 'delete')}
              onDismiss={() => setOverdueTasksDialog({ show: false, tasks: [] })}
              deletingTaskRef={deletingTaskRef}
            />
          )}

          {tasksLoaded && <SessionCheck sessions={unansweredSessions(aiSchedule, tasks)} onAnswer={answerSessions} />}

          {isLoadingPreferences ? (
            <div className="flex items-center justify-center h-40 sm:h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-content-muted mx-auto mb-2"></div>
                <p className="text-content-muted text-sm">Loading your preferences...</p>
              </div>
            </div>
          ) : scheduleViewMode === 'list' && upcoming(aiSchedule).length === 0 ? (
            <div className="text-center py-12 sm:py-16">
              <h4 className="text-base sm:text-lg font-medium text-content-secondary mb-2">No schedule yet</h4>
              {tasks.length === 0 ? (
                <div>
                  <p className="text-content-muted text-sm mb-4">Add tasks with deadlines, then plan your week around them.</p>
                  <Button
                    onClick={handleCreateTask}
                    className="bg-content-primary text-base-950 hover:opacity-90"
                  >
                    <Plus strokeWidth={1.5} size={16} className="mr-2"/>
                    Create Your First Task
                  </Button>
                </div>
              ) : tasks.length === doneTaskIds.size ? (
                <p className="text-content-muted text-sm">All your tasks are done.</p>
              ) : (
                <div>
                  <p className="text-content-muted text-sm mb-4">You have {tasks.length - doneTaskIds.size} task{tasks.length - doneTaskIds.size !== 1 ? 's' : ''} ready to schedule</p>
                  <Button
                    onClick={() => generateIntelligentSchedule()}
                    disabled={isLoadingPreferences || !scheduler}
                    className="bg-content-primary text-base-950 hover:opacity-90"
                  >
                    Plan my week
                  </Button>
                </div>
              )}
            </div>
          ) : scheduleViewMode === 'list' ? (
            <ScrollArea className="flex-1 min-h-0">
              <div className="space-y-3 sm:space-y-4">
                {Array.from({ length: 14 }, (_, dayIndex) => {
                  const date = new Date();
                  date.setDate(date.getDate() + dayIndex);

                  const dateKey = format(date, 'yyyy-MM-dd');
                  const daySchedule = scheduleByDay[dateKey] || [];

                  const showEmptyDays = dayIndex < 3;
                  if (daySchedule.length === 0 && !showEmptyDays) return null;

                  return (
                    <div key={dayIndex} className="bg-base-850 rounded-lg p-3 sm:p-4">
                      <h4 className="font-medium text-content-primary mb-2 sm:mb-3 flex items-center text-sm sm:text-base">
                        {format(date, 'EEEE, MMM d')}
                        <span className="ml-2 text-xs text-content-muted">({daySchedule.length} {daySchedule.length === 1 ? 'session' : 'sessions'})</span>
                      </h4>

                      {daySchedule.length === 0 ? (
                        <div className="text-center py-4 text-content-muted text-sm">
                          No sessions scheduled for this day
                        </div>
                      ) : (
                        <div className="space-y-3 sm:space-y-4">
                          {daySchedule.map((item, index) => {
                            if (!item) return null;

                            const done = item.completed || doneTaskIds.has(item.taskId);
                            return (
                              <button
                                type="button"
                                key={item.id || index}
                                onClick={() => handleScheduleItemClick(item)}
                                className={`w-full text-left pl-3 border-l-4 border-content-muted hover:bg-base-800 ${done ? 'opacity-60' : ''}`}
                                style={{ borderLeftColor: classColor(item.subject) || undefined }}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1 min-w-0">
                                    <p className={`font-medium text-content-primary text-sm sm:text-base truncate ${done ? 'line-through' : ''}`}>{item.task || item.taskName || 'Unnamed Task'}</p>
                                    <p className="text-xs sm:text-sm text-content-muted">
                                      {(() => {
                                        try {
                                          const start = item.startTime instanceof Date ? item.startTime : new Date(item.startTime);
                                          const end = item.endTime instanceof Date ? item.endTime : new Date(item.endTime);
                                          const startStr = item.startTime && !isNaN(start) ? format(start, 'h:mm a') : '';
                                          const endStr = item.endTime && !isNaN(end) ? format(end, 'h:mm a') : '';
                                          return `${startStr}${startStr && endStr ? ' - ' : ''}${endStr}`;
                                        } catch (e) { errorLogger.debug('Date format failed', { error: e?.message }); return ''; }
                                      })()}
                                      {item.duration && ` (${item.duration} min)`}
                                    </p>
                                    {item.subject && <p className="text-xs text-content-secondary truncate">{item.subject}</p>}
                                    {item.missed && <Badge variant="outline" className="text-xs mt-1">Missed</Badge>}
                                    {item.blackoutOverride && (
                                      <Badge variant="outline" className="text-xs text-warning-400 border-warning-400 mt-1">
                                        During {item.overriddenBlackout?.name || 'blocked time'}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          ) : (
            /* Week / Month calendar view. Phones scroll the page, so without a
               height cap the week grid grew to all 24 hours: it never scrolled
               to study time and its day headers couldn't stick. */
            <div className="flex-1 min-h-0 flex flex-col max-md:flex-none max-md:h-[75dvh]">
              <CalendarHeader
                currentDate={calendarDate}
                onDateChange={setCalendarDate}
                viewMode={scheduleViewMode}
                onViewModeChange={setScheduleViewMode}
              />
              <div className="flex-1 min-h-0 overflow-auto">
                <CalendarGrid
                  currentDate={calendarDate}
                  viewMode={scheduleViewMode}
                  tasks={tasks}
                  onTaskClick={handleScheduleItemClick}
                  onDateClick={(date) => { setCalendarDate(date); setScheduleViewMode('week'); }}
                  getTasksForDate={getTasksForDate}
                  onDeadlineClick={handleEditTask}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Blackout Override Dialog */}
      {blackoutConflicts.length > 0 && (
        <BlackoutConflictDialog conflicts={blackoutConflicts} onAnswer={answerBlackouts} onClose={dismissBlackouts} />
      )}

      {/* Schedule Preview/Diff Dialog */}
      {schedulePreview && (
        <SchedulePreviewDialog
          currentSchedule={aiSchedule}
          newSchedule={schedulePreview.newSchedule}
          onConfirm={confirmSchedulePreview}
          onCancel={cancelSchedulePreview}
        />
      )}

      {/* Mounted only while open, so a second new task starts from a blank form. */}
      {isModalOpen && (
        <TaskModal isOpen onClose={() => setIsModalOpen(false)} onSave={handleSaveTask} task={editingTask} />
      )}
    </div>
  );
}
