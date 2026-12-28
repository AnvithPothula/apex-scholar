import { format, isWeekend, addDays, differenceInDays, differenceInCalendarDays, startOfDay } from 'date-fns';

import { 
  getUserTimezone, 
  formatDateTimeInUserTimezone, 
  getCurrentTimeInUserTimezone
} from './timezone';

/**
 * The study window defaults, in one place.
 *
 * These were previously inlined three times as `|| 7` / `|| 23` / `|| 21`, so
 * the same user with no saved preference got a day ending at 9 PM or 11 PM
 * depending on which code path produced the schedule — and neither matched the
 * documented default of 22. `??` rather than `||` so a legitimate 0 survives.
 */
export const DEFAULT_STUDY_START_HOUR = 7;   // matches scientificDefaults.studyStartTime
export const DEFAULT_STUDY_END_HOUR = 22;    // matches scientificDefaults.studyEndTime

/**
 * The instant the study window closes on `date`.
 *
 * Built by adding minutes to local midnight rather than calling
 * setHours(endHour): `studyEndTime` is clamped to a maximum of 24, and
 * setHours(24) is not midnight-tomorrow in every engine, while adding 24*60
 * minutes always is.
 */
export function studyWindowEnd(date, endHour) {
  const end = new Date(date);
  end.setHours(0, 0, 0, 0);
  end.setMinutes(Math.max(0, Number(endHour) || DEFAULT_STUDY_END_HOUR) * 60);
  return end;
}

// How far ahead a plan reaches, today included.
const PLAN_DAYS = 14;

// Shortest session the day scheduler will book (see generateCognitiveOptimizedDaySchedule).
const MIN_SESSION_MINUTES = 15;

/** The last date key ('yyyy-MM-dd') a task may be scheduled on, or null for no limit. */
function deadlineKey(task) {
  const raw = task.deadline || task.dueDate;
  if (!raw) return null;
  const d = typeof raw.toDate === 'function' ? raw.toDate() : new Date(raw);
  return Number.isNaN(d.getTime()) ? null : format(startOfDay(d), 'yyyy-MM-dd');
}

/** The task's deadline as a Date, or null. */
function deadlineOf(task) {
  const raw = task && (task.deadline || task.dueDate);
  if (!raw) return null;
  const d = typeof raw.toDate === 'function' ? raw.toDate() : new Date(raw);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Who gets the day's time first: work that is still on time, earliest
 * deadline first, then overdue work, then work with no deadline. Ranking by
 * size instead gave a project due in 12 days today's hours while an essay due
 * tomorrow got none. Late work goes after on-time work so it can't make that
 * late too. Returns a sort key (smaller first).
 */
export function deadlineRank(task, now = new Date()) {
  const d = deadlineOf(task);
  if (!d) return Number.MAX_SAFE_INTEGER;
  return d < now ? 4e15 + d.getTime() : d.getTime();
}

const TASK_TYPES = ['homework', 'test', 'project', 'reading', 'lab', 'essay'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const PRIORITY = { low: -1, medium: 0, high: 1, urgent: 2 };
const priorityOf = (task) => PRIORITY[String(task?.priority).toLowerCase()] ?? 0;

/**
 * One spelling for difficulty and type. Class assignments were saved as
 * 'medium' and 'assignment', which no lookup table here knows: the load came
 * out NaN and broke the times of every session planned after it.
 */
export const normalizeTask = (task) => ({
  ...task,
  type: TASK_TYPES.find((t) => t === String(task.type).toLowerCase()) || 'homework',
  difficulty: DIFFICULTIES.find((d) => d.toLowerCase() === String(task.difficulty).toLowerCase()) || 'Medium',
});

/** A blocked time as ['HH:MM', 'HH:MM'], from any shape it was ever saved in. */
const blackoutTimes = (b) => {
  const [start, end] = typeof b === 'string' ? b.split('-')
    : b?.range ? b.range.split('-') : [b?.start || b?.startTime, b?.end || b?.endTime];
  return start && end ? [start, end] : null;
};
const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

// Gate debug logging behind development mode to avoid console spam in production
const IS_DEV = process.env.NODE_ENV === 'development';
const debugLog = IS_DEV ? (...args) => console.log(...args) : () => {}; // eslint-disable-line no-console

class IntelligentScheduler {
  constructor(userPreferences, blackoutSchedule) {
    // Enhanced default preferences based on cognitive science research
    const scientificDefaults = {
      // Study session parameters (based on attention span research)
      maxStudyHoursPerDay: 6, // Optimal for maintaining focus without cognitive overload
      sessionLength: 50, // Minutes - based on attention span studies (Bradbury, 2016)
      breakLength: 10, // Minutes - optimal for cognitive recovery (Pomodoro research)
      longBreakLength: 30, // Minutes - after 3-4 sessions (Ultradian rhythm research)
      
      // Scheduling preferences
      weekendStudy: true,
      studyStartTime: 7, // 7 AM - optimal cognitive performance time
      studyEndTime: 22, // 10 PM - avoid late-night study impacting sleep
      
      // Learning optimization (evidence-based)
      preferMorningStudy: true, // Peak cognitive performance 9-11 AM
      studyIntensity: 'moderate', // Balanced approach for sustainability
      spacedRepetitionEnabled: true, // Ebbinghaus forgetting curve
      interleaving: true, // Mixed practice for better retention
      
      // Cognitive load management
      maxConcurrentSubjects: 3, // Limit to prevent cognitive overload
      difficultTasksInMorning: true, // Use peak cognitive hours
      
      // Break and recovery preferences
      activeBreaksEnabled: false, // Light physical activity during breaks
      mindfulnessBreaksEnabled: false, // Meditation/breathing exercises
      
      // Advanced scheduling options
      adaptiveScheduling: true, // Adjust based on performance
      procrastinationBuffer: 0.2, // 20% time buffer for deadline pressure
      energyLevelConsideration: true, // Match tasks to energy levels
      
      // Research-backed timing preferences
      avoidPostLunchDip: true, // Avoid 1-3 PM for difficult tasks
      respectCircadianRhythm: true, // Honor natural energy cycles
      
      blackoutSchedule: {}
    };
    
    this.userPreferences = this.mergeWithDefaults(userPreferences, scientificDefaults);
    this.blackoutSchedule = blackoutSchedule || this.userPreferences.blackoutSchedule || {};
    this.learningHistory = [];
    this.temporaryBlackoutOverrides = [];
    
    // Scientific constants based on cognitive research
    this.COGNITIVE_CONSTANTS = {
      // Forgetting curve parameters (Ebbinghaus, 1885; Bahrick, 1979)
      FORGETTING_CURVE_DECAY: 0.5, // 50% retention after 1 day without review
      OPTIMAL_REVIEW_INTERVALS: [1, 3, 7, 14, 30], // Days between reviews for spaced repetition
      
      // Cognitive load theory (Sweller, 1988)
      MAX_COGNITIVE_LOAD_MINUTES: this.userPreferences.sessionLength || 50, // User preference or research default
      OPTIMAL_BREAK_MINUTES: this.userPreferences.breakLength || 10, // User preference or research default
      LONG_BREAK_MINUTES: this.userPreferences.longBreakLength || 30, // After 3-4 sessions
      
      // Peak performance times (Itzek-Greulich et al., 2015) - adjusted by user preferences
      PEAK_COGNITIVE_HOURS: this.calculatePeakHours(),
      LOW_COGNITIVE_HOURS: this.calculateLowCognitiveHours(),
      
      // Settings promises "45-minute sessions", so that's the length of every
      // session. Per-type and per-difficulty tables used to overrule it: with
      // 90 chosen, a reading session was 45 and hard homework 40.
      SESSION_MINUTES: Math.max(MIN_SESSION_MINUTES, this.roundToStandardIncrement(this.userPreferences.sessionLength)),
    };
  }

  /**
   * Merge user preferences with scientifically-based defaults
   */
  mergeWithDefaults(userPrefs, scientificDefaults) {
    if (!userPrefs || typeof userPrefs !== 'object') {
      debugLog("🧠 Using scientific defaults - no user preferences provided");
      return scientificDefaults;
    }

    const merged = { ...scientificDefaults, ...userPrefs };
    
    // Validate and constrain user preferences within scientifically reasonable bounds
    merged.maxStudyHoursPerDay = Math.max(2, Math.min(10, merged.maxStudyHoursPerDay || scientificDefaults.maxStudyHoursPerDay));
    merged.sessionLength = Math.max(15, Math.min(120, merged.sessionLength || scientificDefaults.sessionLength));
    merged.breakLength = Math.max(5, Math.min(30, merged.breakLength || scientificDefaults.breakLength));
    merged.studyStartTime = Math.max(5, Math.min(12, merged.studyStartTime || scientificDefaults.studyStartTime)); // Allow up to noon (12)
    merged.studyEndTime = Math.max(18, Math.min(24, merged.studyEndTime || scientificDefaults.studyEndTime));

    // Derive cognitive load capacity from study hours (~1.5 load units per hour on average)
    // This separates the "hours available" dimension from the "cognitive load" dimension
    merged.maxCognitiveLoadPerDay = merged.maxCognitiveLoadPerDay || merged.maxStudyHoursPerDay * 1.5;

    debugLog("🧠 Merged user preferences with scientific defaults:", merged);
    return merged;
  }

  /**
   * Calculate peak cognitive hours based on user preferences and research
   */
  calculatePeakHours() {
    // "Prefer mornings" used to return before intensity was looked at, and
    // turning it off still left 9 to noon as the peak, so neither setting did much.
    const { preferMorningStudy, studyIntensity } = this.userPreferences;
    const morning = !preferMorningStudy ? [] : studyIntensity === 'light' ? [9, 10] : [8, 9, 10, 11];
    return studyIntensity === 'intense' ? [...morning, 14, 15, 16] : morning;
  }

  /**
   * Calculate low cognitive hours based on research and user preferences
   */
  calculateLowCognitiveHours() {
    // Evenings, late ones included: 21 to 23 were missing, so with the morning
    // gone a session went to 9 PM while 5:30 was still free.
    const evening = [17, 18, 19, 20, 21, 22, 23];
    return this.userPreferences.avoidPostLunchDip ? [13, 14, ...evening] : evening;
  }

  updatePreferences(newPreferences) {
    this.userPreferences = { ...this.userPreferences, ...newPreferences };
    if (newPreferences.blackoutSchedule) {
      this.blackoutSchedule = newPreferences.blackoutSchedule;
    }
  }

  /**
   * Enhanced task analysis using cognitive science principles
   * Based on Cognitive Load Theory, Spaced Repetition, and Peak Performance research
   */
  analyzeTaskWithCognitiveScience(task) {
    
    // Calculate cognitive load based on task complexity (Sweller, 1988)
    const baseCognitiveLoad = this.calculateCognitiveLoad(task);
    
    // Determine optimal session structure based on task type
    const sessionStructure = this.determineOptimalSessionStructure(task);
    
    // Calculate retention factors for spaced repetition
    const retentionAnalysis = this.analyzeRetentionRequirements(task);
    
    // Assess priority using multiple cognitive factors
    const cognitiveFactors = this.assessCognitiveFactors(task);
    
    return {
      cognitiveLoad: baseCognitiveLoad,
      sessionStructure: sessionStructure,
      retentionAnalysis: retentionAnalysis,
      cognitiveFactors: cognitiveFactors,
      recommendedBreaks: this.calculateOptimalBreaks(task),
      peakTimePreference: this.determineOptimalTimeOfDay(task),
      learningStrategy: this.selectOptimalLearningStrategy(task)
    };
  }

  /**
   * Calculate cognitive load based on task characteristics
   * Uses Cognitive Load Theory principles (Sweller, 1988)
   */
  calculateCognitiveLoad(task) {
    const timeRequired = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
    const complexityFactor = Math.min(1.5, 1 + (timeRequired - 1) * 0.1); // Longer tasks = more complex

    // Scale by duration so total cognitive load per day is comparable to the
    // maxCognitiveLoadPerDay budget (≈ maxStudyHoursPerDay * 1.5 load-units).
    // Without this, a 3-hour easy task and a 30-min easy task both produce 0.3,
    // causing massive over-allocation of short tasks.
    return this.taskIntensity(task) * complexityFactor * timeRequired;
  }

  /**
   * How demanding one hour of this task is (0.24 to 1.35). Anything about a
   * single session uses this. Using the whole task's load instead, then
   * multiplying by hours again, let one session of a long project use up the
   * day, and cut every session of a long easy task to 45 minutes.
   */
  taskIntensity(task) {
    const { difficulty, type } = normalizeTask(task);
    return { Easy: 0.3, Medium: 0.6, Hard: 0.9 }[difficulty]
      * { homework: 1, test: 1.3, project: 1.5, reading: 0.8, lab: 1.2, essay: 1.4 }[type];
  }

  /** The share of the task's load that one planned session carries. */
  sessionLoad(task, session) {
    const hours = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
    return this.calculateCognitiveLoad(task) * (session.duration / 60) / hours;
  }

  /** How long a session is, and the style that goes with that length. */
  determineOptimalSessionStructure() {
    const optimalDuration = this.COGNITIVE_CONSTANTS.SESSION_MINUTES;
    return { optimalDuration, usePomodoro: optimalDuration <= 30, longFormWork: optimalDuration >= 90 };
  }

  /**
   * Analyze retention requirements for spaced repetition scheduling
   * Based on Ebbinghaus forgetting curve and modern spaced repetition research
   */
  analyzeRetentionRequirements(task) {
    const taskType = task.type || 'homework';
    // FIXED: Consistent deadline parsing
    const taskDeadline = task.deadline || task.dueDate;
    let deadline;
    if (taskDeadline) {
      if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
        deadline = taskDeadline.toDate();
      } else {
        deadline = new Date(taskDeadline);
      }
    } else {
      deadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    }
    
    const daysUntilDeadline = Math.max(1, differenceInDays(deadline, new Date()));
    
    // Different retention needs based on task type
    const retentionNeeds = {
      'test': { 
        repetitions: Math.min(4, Math.floor(daysUntilDeadline / 2)),
        intervals: [1, 3, 7, 14].slice(0, Math.floor(daysUntilDeadline / 2)),
        priority: 'high'
      },
      'project': { 
        repetitions: Math.min(3, Math.floor(daysUntilDeadline / 3)),
        intervals: [2, 7, 14].slice(0, Math.floor(daysUntilDeadline / 3)),
        priority: 'medium'
      },
      'homework': { 
        repetitions: Math.min(2, Math.floor(daysUntilDeadline / 3)),
        intervals: [1, 3].slice(0, Math.floor(daysUntilDeadline / 3)),
        priority: 'medium'
      },
      'reading': { 
        repetitions: Math.min(2, Math.floor(daysUntilDeadline / 4)),
        intervals: [3, 7].slice(0, Math.floor(daysUntilDeadline / 4)),
        priority: 'low'
      }
    };

    return retentionNeeds[taskType] || retentionNeeds['homework'];
  }

  /**
   * Calculate optimal breaks based on cognitive research
   */
  calculateOptimalBreaks(task) {
    const cognitiveLoad = this.calculateCognitiveLoad(task);
    const sessionStructure = this.determineOptimalSessionStructure(task);
    
    if (sessionStructure.usePomodoro) {
      return {
        type: 'pomodoro',
        workDuration: 25,
        shortBreak: 5,
        longBreak: 30,
        longBreakAfter: 4 // sessions
      };
    } else if (sessionStructure.longFormWork) {
      return {
        type: 'deep-work',
        workDuration: sessionStructure.optimalDuration,
        shortBreak: Math.round(sessionStructure.optimalDuration * 0.1), // 10% of work time
        longBreak: Math.round(sessionStructure.optimalDuration * 0.3),  // 30% of work time
        longBreakAfter: 2
      };
    } else {
      return {
        type: 'standard',
        workDuration: sessionStructure.optimalDuration,
        shortBreak: Math.round(cognitiveLoad * 10 + 5), // 5-15 minute breaks
        longBreak: 20,
        longBreakAfter: 3
      };
    }
  }

  /**
   * Determine optimal time of day based on task characteristics and circadian research
   */
  determineOptimalTimeOfDay(task) {
    const hours = this.taskIntensity(task) > 0.8 || task.difficulty === 'Hard' ? [9, 10, 11, 14, 15, 16]
      : ['reading', 'homework'].includes(task.type || 'homework') ? [9, 10, 11, 14, 15, 16]
        : [8, 9, 10, 11, 14, 15, 16, 17];
    return { preferred: this.userPreferences.preferMorningStudy ? hours : hours.filter((h) => h >= 12) };
  }

  /**
   * Assess cognitive factors for task optimization
   */
  assessCognitiveFactors(task) {
    const timeRequired = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
    // FIXED: Consistent deadline parsing
    const taskDeadline = task.deadline || task.dueDate;
    let deadline;
    if (taskDeadline) {
      if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
        deadline = taskDeadline.toDate();
      } else {
        deadline = new Date(taskDeadline);
      }
    } else {
      deadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    }
    
    const daysUntilDeadline = Math.max(1, differenceInDays(deadline, new Date()));
    const urgency = this.calculateUrgency(task);
    const cognitiveLoad = this.calculateCognitiveLoad(task);
    
    return {
      timeComplexity: timeRequired > 2 ? 'high' : timeRequired > 1 ? 'medium' : 'low',
      deadlinePressure: daysUntilDeadline <= 1 ? 'critical' : daysUntilDeadline <= 3 ? 'high' : daysUntilDeadline <= 7 ? 'medium' : 'low',
      cognitiveComplexity: cognitiveLoad > 0.8 ? 'high' : cognitiveLoad > 0.5 ? 'medium' : 'low',
      priorityScore: urgency,
      estimatedSessions: Math.ceil(timeRequired / 1.5), // Assuming 1.5h average sessions
      needsSpacedRepetition: task.type === 'test' || task.type === 'exam',
      needsDeepWork: task.type === 'project' || task.type === 'essay',
      allowsDistractedWork: task.type === 'reading'
    };
  }

  /**
   * Select optimal learning strategy based on task characteristics and research
   */
  selectOptimalLearningStrategy(task) {
    const taskType = task.type || 'homework';
    
    const strategies = {
      homework: {
        primary: 'Active Recall',
        techniques: [
          'Practice testing without looking at answers',
          'Explain concepts aloud before checking',
          'Use flashcards for key concepts',
          'Apply the Feynman Technique'
        ],
        evidence: 'Testing Effect (Roediger & Karpicke, 2006)'
      },
      test: {
        primary: 'Distributed Practice',
        techniques: [
          'Space practice sessions over multiple days',
          'Mix different problem types in each session',
          'Practice under timed conditions',
          'Review mistakes immediately after practice'
        ],
        evidence: 'Spacing Effect (Cepeda et al., 2006)'
      },
      project: {
        primary: 'Elaborative Interrogation',
        techniques: [
          'Ask "why" and "how" questions frequently',
          'Connect new information to existing knowledge',
          'Create concept maps and visual representations',
          'Break complex problems into sub-problems'
        ],
        evidence: 'Transfer and Problem Solving (Bransford et al., 2000)'
      },
      reading: {
        primary: 'SQ3R Method',
        techniques: [
          'Survey the material first',
          'Generate questions before reading',
          'Read actively with purpose',
          'Recite key points after each section',
          'Review and summarize regularly'
        ],
        evidence: 'Reading Comprehension Research (Pressley, 2000)'
      },
      lab: {
        primary: 'Reflective Practice',
        techniques: [
          'Predict outcomes before observations',
          'Document observations immediately',
          'Connect observations to theoretical concepts',
          'Analyze discrepancies between prediction and result'
        ],
        evidence: 'Experiential Learning (Kolb, 1984)'
      },
      essay: {
        primary: 'Process Writing',
        techniques: [
          'Use structured brainstorming techniques',
          'Create detailed outlines before writing',
          'Write in focused, timed sessions',
          'Revise with specific focus areas'
        ],
        evidence: 'Writing Process Research (Hayes & Flower, 1986)'
      }
    };

    return strategies[taskType] || strategies.homework;
  }

  /**
   * Calculate scientific priority using multiple cognitive factors
   */
  calculateScientificPriority(task) {
    const urgency = this.calculateUrgency(task);
    const cognitiveLoad = task.analysis?.cognitiveLoad || this.calculateCognitiveLoad(task);
    const retentionPriority = task.analysis?.retentionAnalysis?.priority || 'medium';
    
    // Weight factors based on cognitive science research
    const urgencyWeight = 0.4;      // Deadline pressure (stress affects performance)
    const cognitiveWeight = 0.3;    // Cognitive load (schedule difficult tasks at peak times)
    const retentionWeight = 0.2;    // Retention requirements (test prep needs more repetition)
    const completionWeight = 0.1;   // Completion status
    
    const retentionScore = {
      'low': 0.3,
      'medium': 0.6,
      'high': 0.9
    }[retentionPriority];
    
    const timeRequired = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
    const timeSpent = task.timeSpent || 0;
    const completionScore = Math.max(0, 1 - (timeSpent / timeRequired));
    
    return (urgency * urgencyWeight) + 
           (cognitiveLoad * cognitiveWeight) + 
           (retentionScore * retentionWeight) + 
           (completionScore * completionWeight);
  }

  /**
   * Calculate spaced repetition schedule based on forgetting curve research
   */
  calculateSpacedRepetitionSchedule(task) {
    const retentionAnalysis = this.analyzeRetentionRequirements(task);
    // FIXED: Consistent deadline parsing
    const taskDeadline = task.deadline || task.dueDate;
    let deadline;
    if (taskDeadline) {
      if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
        deadline = taskDeadline.toDate();
      } else {
        deadline = new Date(taskDeadline);
      }
    } else {
      deadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    }
    
    const schedule = [];
    const today = startOfDay(new Date());
    
    retentionAnalysis.intervals.forEach((interval, index) => {
      const reviewDate = addDays(today, interval);
      if (reviewDate < deadline) {
        schedule.push({
          date: reviewDate,
          sessionNumber: index + 1,
          reviewType: index === 0 ? 'initial-review' : 'spaced-review',
          estimatedDuration: Math.max(0.25, Math.round((task.timeRequired || 1) * 0.3 * 10) / 10), // 30% of original time, min 15 min
          priority: retentionAnalysis.priority
        });
      }
    });
    
    return schedule;
  }

  /**
   * Create optimal session plan using cognitive research
   */
  createOptimalSessionPlan(task) {
    const sessionStructure = this.determineOptimalSessionStructure(task);
    const timeRequired = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
    const timeSpent = task.timeSpent || 0;
    const remainingTime = Math.max(0, timeRequired - timeSpent);
    
    const sessions = [];
    let remainingMinutes = remainingTime * 60;
    let sessionNumber = 1;
    
    while (remainingMinutes >= 15) { // Minimum 15-minute sessions (a 15-minute task got none)
      let sessionDuration = Math.min(sessionStructure.optimalDuration, remainingMinutes);
      // A tail too short for its own session joins this one. It used to be
      // dropped, so a 60-minute task got one 50-minute session.
      if (remainingMinutes - sessionDuration <= 15) sessionDuration = remainingMinutes;
      
      sessions.push({
        sessionNumber: sessionNumber,
        duration: sessionDuration,
        type: sessionStructure.usePomodoro ? 'pomodoro' : 
              sessionStructure.longFormWork ? 'deep-work' : 'standard',
        cognitiveLoad: this.calculateCognitiveLoad(task),
        learningStrategy: this.selectOptimalLearningStrategy(task).primary,
        breaks: this.calculateOptimalBreaks(task)
      });
      
      remainingMinutes -= sessionDuration;
      sessionNumber++;
    }
    
    return {
      totalSessions: sessions.length,
      sessions: sessions,
      estimatedCompletionDays: Math.ceil(sessions.length / 2), // Assuming 2 sessions per day max
      recommendedSessionsPerDay: sessions.length > 4 ? 2 : 1
    };
  }

  generateWeeklySchedule(tasks, startDate = new Date(), blackoutOverrides = [], existingSchedule = {}) {
    debugLog("🧠 Enhanced IntelligentScheduler.generateWeeklySchedule called");
    debugLog("📝 Input tasks:", tasks);
    debugLog("📅 Start date:", startDate);
    debugLog("🚫 Blackout overrides (type):", typeof blackoutOverrides, blackoutOverrides);
    debugLog("📋 Existing schedule provided:", Object.keys(existingSchedule).length > 0);
    debugLog("⚙️ User preferences:", this.userPreferences);
    debugLog("🕒 Blackout schedule:", this.userPreferences?.blackoutSchedule);

    // Enhanced input validation
    if (!tasks || !Array.isArray(tasks)) {
      console.error("❌ Invalid tasks input:", tasks);
      return { schedule: existingSchedule, blackoutConflicts: [] };
    }

    if (tasks.length === 0) {
      debugLog("📭 No tasks provided, returning existing schedule or empty");
      return { schedule: existingSchedule, blackoutConflicts: [] };
    }

    // Validate user preferences
    if (!this.userPreferences || typeof this.userPreferences !== 'object') {
      console.error("❌ Invalid user preferences:", this.userPreferences);
      return { schedule: existingSchedule, blackoutConflicts: [] };
    }

    // Validate start date
    if (!startDate || !(startDate instanceof Date) || isNaN(startDate.getTime())) {
      console.error("❌ Invalid start date:", startDate);
      startDate = new Date(); // Fallback to current date
    }
    
    try {
      debugLog("🧠 Starting enhanced scientific schedule generation...");
      debugLog("Tasks received:", tasks.length);
      
      // Validate and sanitize tasks
      let validTasks = this.validateAndSanitizeTasks(tasks);
      const kept = this.dropStaleSessions(existingSchedule, validTasks);
      existingSchedule = kept.schedule;
      validTasks = validTasks.map((t) => (kept.minutes[t.id] === undefined ? t
        : { ...t, replan: true, timeSpent: Math.max(t.timeSpent, t.timeRequired - kept.minutes[t.id] / 60) }));
      
      if (validTasks.length === 0) {
        debugLog("📭 No valid tasks after validation");
        return { schedule: existingSchedule, blackoutConflicts: [] };
      }
      
      this.temporaryBlackoutOverrides = blackoutOverrides || [];
      
      // Detect critical conflicts that require immediate attention
      const urgentConflicts = this.detectBlackoutConflicts(validTasks);
      debugLog("⚠️ Urgent conflicts detected:", urgentConflicts.length);
      
      if (urgentConflicts.length > 0) {
        debugLog("🛑 Returning due to blackout conflicts");
        return { schedule: {}, blackoutConflicts: urgentConflicts };
      }
      
      debugLog("✅ No conflicts, proceeding with enhanced schedule generation");
      
      // Enhanced task analysis with cognitive science principles
      const analyzedTasks = validTasks.map(task => ({
        ...task,
        analysis: this.analyzeTaskWithCognitiveScience(task),
        spaceRepetitionSchedule: this.calculateSpacedRepetitionSchedule(task),
        optimalSessionPlan: this.createOptimalSessionPlan(task)
      }));
      
      debugLog("🧠 Enhanced analyzed tasks:", analyzedTasks);
      
      // Scientific priority sorting based on multiple factors
      analyzedTasks.sort((a, b) => {
        return this.calculateScientificPriority(b) - this.calculateScientificPriority(a);
      });
      
      debugLog("📊 Scientifically sorted tasks by priority:", analyzedTasks.map(t => ({ 
        id: t.id, 
        priority: this.calculateScientificPriority(t),
        urgency: this.calculateUrgency(t),
        cognitiveLoad: t.analysis?.cognitiveLoad || 0
      })));
      
      // Enhanced task allocation using cognitive optimization
      const taskAllocation = this.allocateTasksWithCognitiveOptimization(analyzedTasks, existingSchedule);
      debugLog("🧠 Cognitive-optimized task allocation:", taskAllocation);
      
      // Merge with existing schedule using enhanced merging strategy
      const unscheduled = [];
      const schedule = this.mergeScheduleWithCognitiveStrategy(existingSchedule, taskAllocation, unscheduled);
      // Not the last study day: work due on a Saturday with weekends off has no time later.
      const lastDay = format(addDays(new Date(), PLAN_DAYS - 1), 'yyyy-MM-dd');
      
      debugLog("🎯 Enhanced schedule generated:");
      debugLog("📊 Schedule keys:", Object.keys(schedule));
      debugLog("📈 Total days with schedule:", Object.keys(schedule).length);
      
      let totalScheduledTasks = 0;
      let totalCognitiveLoad = 0;
      Object.keys(schedule).forEach(key => {
        const dayItems = schedule[key].length;
        const dayLoad = schedule[key].reduce((sum, item) => sum + (item.cognitiveLoad || 0), 0);
        totalScheduledTasks += dayItems;
        totalCognitiveLoad += dayLoad;
        debugLog(`📅 ${key}: ${dayItems} items (cognitive load: ${dayLoad.toFixed(2)})`);
      });
      
      debugLog(`📊 Total scheduled tasks: ${totalScheduledTasks}`);
      debugLog(`🧠 Total cognitive load: ${totalCognitiveLoad.toFixed(2)}`);
      debugLog(`📋 Original tasks count: ${tasks.length}`);
      
      if (totalScheduledTasks === 0) {
        debugLog("⚠️ WARNING: No tasks were scheduled!");
        debugLog("🔍 This could be due to:");
        debugLog("   - All tasks completed");
        debugLog("   - No valid time slots available");
        debugLog("   - Blackout periods covering all available time");
        debugLog("   - Tasks filtered out by deadline logic");
      }
      
      debugLog("🧠 Enhanced schedule generation completed");
      return {
        schedule,
        blackoutConflicts: [],
        // Work due after the days planned here still has time later.
        unscheduled: unscheduled.filter((u) => u.deadline && format(u.deadline, 'yyyy-MM-dd') <= lastDay),
      };
    } catch (error) {
      console.error("💥 Error in enhanced generateWeeklySchedule:", error);
      console.error("📚 Error stack:", error.stack);
      return { schedule: {}, blackoutConflicts: [] };
    }
  }

  /**
   * Tasks due within two days that can't fit before their deadline because of
   * blocked times. Tasks the student already answered for aren't asked about
   * again, and overdue ones have no deadline left to miss.
   */
  detectBlackoutConflicts(tasks) {
    const now = new Date();
    return tasks
      .filter((task) => task.deadline > now && task.deadline - now <= 2 * 864e5
        && !this.temporaryBlackoutOverrides.some((o) => o.taskId === task.id))
      .flatMap((task) => this.findTaskBlackoutConflicts(task));
  }

  /** Counts free and blocked quarter hours from now to the deadline. */
  findTaskBlackoutConflicts(task) {
    const now = new Date();
    const { studyStartTime, studyEndTime, weekendStudy, blackoutSchedule = {} } = this.userPreferences;
    const hhmm = (d) => format(d, 'HH:mm');
    const blockers = new Map();
    let availableHours = 0;

    for (let i = 0; i <= differenceInCalendarDays(task.deadline, now); i++) {
      const day = addDays(startOfDay(now), i);
      if (!weekendStudy && isWeekend(day)) continue;
      const dayName = DAY_NAMES[day.getDay()];
      const windowEnd = Math.min(studyWindowEnd(day, studyEndTime), task.deadline);
      const slot = new Date(day);
      slot.setHours(studyStartTime, 0, 0, 0);
      for (; slot.getTime() + 9e5 <= windowEnd; slot.setMinutes(slot.getMinutes() + 15)) {
        if (slot < now) continue;
        const hit = (blackoutSchedule[dayName] || [])
          .filter((b) => this.checkBlackoutConflict(hhmm(slot), hhmm(new Date(slot.getTime() + 9e5)), [b]));
        if (!hit.length) availableHours += 0.25;
        hit.forEach((b) => {
          const timeRange = (blackoutTimes(b) || []).join(' - ');
          const key = `${dayName} ${timeRange}`;
          const seen = blockers.get(key) || { name: b.name || 'Blocked time', day: dayName, timeRange, blockedHours: 0 };
          seen.blockedHours += 0.25;
          blockers.set(key, seen);
        });
      }
    }

    const requiredHours = task.timeRequired - (task.timeSpent || 0);
    if (availableHours >= requiredHours || blockers.size === 0) return [];
    return [{
      taskId: task.id,
      taskName: task.name,
      deadline: task.deadline,
      requiredHours,
      availableHours,
      conflictingBlackouts: [...blockers.values()],
    }];
  }

  /**
   * Future sessions that no longer belong: the task is done or deleted, or the
   * session now falls after its deadline, in a blocked time, outside study hours
   * or on a day over the daily limit. "Plan my week" used to keep them, so blocking out school left study
   * sessions in the middle of it. All of an affected task's future sessions go,
   * as do those of a task that didn't fully fit last time, and `minutes` says
   * how much of each task has to be planned again.
   */
  dropStaleSessions(existingSchedule, validTasks) {
    const now = new Date();
    const { studyStartTime, studyEndTime, weekendStudy, blackoutSchedule = {} } = this.userPreferences;
    const byId = new Map(validTasks.map((t) => [t.id, t]));
    const isFuture = (item) => item?.taskId && new Date(item.startTime) > now;
    const isStale = (item) => {
      const task = byId.get(item.taskId);
      if (!task || item.unplannedMinutes > 0) return true;
      const start = new Date(item.startTime), end = new Date(item.endTime);
      return (task.deadline > now && end > task.deadline)
        || start.getHours() < studyStartTime || end > studyWindowEnd(start, studyEndTime)
        || (!weekendStudy && isWeekend(start))
        || (!item.blackoutOverride && this.checkBlackoutConflict(format(start, 'HH:mm'), format(end, 'HH:mm'), blackoutSchedule[DAY_NAMES[start.getDay()]]));
    };
    const items = Object.values(existingSchedule).flat().filter(isFuture);
    // A lower daily limit clears the days that now go over it.
    const minutesOn = (list) => list.reduce((n, i) => n + (new Date(i.endTime) - new Date(i.startTime)) / 60000, 0);
    const overfull = Object.values(existingSchedule).filter((l) => minutesOn(l) > this.userPreferences.maxStudyHoursPerDay * 60).flat();
    const stale = new Set([...items.filter(isStale), ...overfull.filter(isFuture)].map((i) => i.taskId));
    const minutes = {};
    items.filter((i) => stale.has(i.taskId)).forEach((i) => {
      minutes[i.taskId] = (minutes[i.taskId] ?? (i.unplannedMinutes || 0)) + (new Date(i.endTime) - new Date(i.startTime)) / 60000;
    });
    const schedule = Object.fromEntries(Object.entries(existingSchedule)
      .map(([day, list]) => [day, list.filter((i) => !(isFuture(i) && stale.has(i.taskId)))]));
    return { schedule, minutes };
  }

  findAvailableTimeSlot(date, durationMinutes, task, existingSchedule = []) {
    debugLog(`🔍 Finding time slot for ${task.name} on ${format(date, 'yyyy-MM-dd')} (${durationMinutes}min)`);
    debugLog(`📋 Existing schedule items to avoid:`, existingSchedule.map(item => ({ 
      name: item.taskName, 
      start: item.startTime?.toLocaleTimeString?.() || item.startTime, 
      end: item.endTime?.toLocaleTimeString?.() || item.endTime 
    })));
    
    const dayOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][date.getDay()];
    const blackoutSchedule = this.userPreferences.blackoutSchedule || {};
    const dayBlackouts = blackoutSchedule[dayOfWeek] || [];
    
    debugLog(`📅 Day: ${dayOfWeek}, Blackouts:`, dayBlackouts);
    
    // Get current time in user's timezone
    const now = getCurrentTimeInUserTimezone();
    const userTimezone = getUserTimezone();
    
    // ENHANCED: Better timezone-safe date comparison
    const targetDateStr = format(date, 'yyyy-MM-dd');
    const todayDateStr = format(now, 'yyyy-MM-dd');
    const isToday = targetDateStr === todayDateStr;
    const due = deadlineOf(task);
    const dueAt = due && due > now ? due : null;
    
    debugLog(`🕐 Current time in ${userTimezone}: ${formatDateTimeInUserTimezone(now)}`);
    
    // Time window boundaries — respect user's study time preferences
    let startHour = this.userPreferences.studyStartTime ?? DEFAULT_STUDY_START_HOUR;
    let endHour = this.userPreferences.studyEndTime ?? DEFAULT_STUDY_END_HOUR;
    
    let adjustedStartMinute = 0;
    if (isToday) {
      // For today, start from current time (rounded to next 15 minutes) but not before study start
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      if (currentHour >= startHour) {
        startHour = currentHour;
        // Round up to next 15-minute interval
        adjustedStartMinute = Math.ceil(currentMinute / 15) * 15;
        if (adjustedStartMinute >= 60) {
          startHour += 1;
          adjustedStartMinute = 0; // Reset for the new hour
        }
      }
      
      debugLog(`🕐 Today's scheduling: starting from ${startHour}:${String(adjustedStartMinute).padStart(2, '0')} (current time in ${userTimezone}: ${formatDateTimeInUserTimezone(now, { hour: '2-digit', minute: '2-digit' })})`)
    }

    // Check if task deadline allows for this timing
    const taskDeadline = task.deadline || task.dueDate;
    if (taskDeadline) {
      // FIXED: Consistent deadline parsing
      let deadline;
      if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
        deadline = taskDeadline.toDate();
      } else {
        deadline = new Date(taskDeadline);
      }
      
      if (!isNaN(deadline.getTime())) {
        const deadlineHour = deadline.getHours();
        const deadlineDateStr = format(deadline, 'yyyy-MM-dd');

        // Compare the iteration date against the deadline date. The earlier
        // version of this check only fired when both `isToday` AND the
        // deadline was today, meaning a task due tomorrow at 8am could still
        // be scheduled tomorrow at 7pm — silently past its deadline.
        if (targetDateStr === deadlineDateStr) {
          endHour = Math.min(endHour, deadlineHour);
          debugLog(`⏰ Task due ${deadlineDateStr} at ${formatDateTimeInUserTimezone(deadline, { hour: '2-digit', minute: '2-digit' })}, capping end time to ${endHour}:00`);
        }
      }
    }    
    // Try every 15 minutes from start time
    for (let hour = startHour; hour < endHour; hour++) {
      const startMinute = (hour === startHour && isToday) ? (adjustedStartMinute || 0) : 0;
      
      for (let minute = startMinute; minute < 60; minute += 15) {
        // ENHANCED: Create date in local timezone consistently
        const slotStart = new Date(date);
        slotStart.setHours(hour, minute, 0, 0);
        
        const slotEnd = new Date(slotStart);
        slotEnd.setMinutes(slotEnd.getMinutes() + durationMinutes);
        
        // Check if slot goes past end time (ending exactly at the window end is valid).
        //
        // Compared against an absolute instant, not getHours(). The wall-clock
        // version wrapped: a session running 23:15 -> 01:15 reported hour 1,
        // which is not greater than an endHour of 22 (let alone the 24 the
        // preference clamp permits), so the check passed and the scheduler
        // booked study time after midnight. Verified before the fix — a
        // 120-minute task on a full day landed at 23:15-01:15 the next day.
        if (slotEnd > studyWindowEnd(date, endHour)) {
          continue;
        }
        // On the due day, finish before the deadline itself, not just that date
        // (a test at 8 AM got study sessions at 9 and 10).
        if (dueAt && slotEnd > dueAt) {
          continue;
        }
        
        const slotStartTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
        const slotEndTime = `${String(slotEnd.getHours()).padStart(2, '0')}:${String(slotEnd.getMinutes()).padStart(2, '0')}`;
        
        debugLog(`🕐 Checking slot: ${slotStartTime}-${slotEndTime}`);
        
        // Check for blackout conflicts
        const hasBlackoutConflict = this.checkBlackoutConflict(slotStartTime, slotEndTime, dayBlackouts);
        
        // Check for existing schedule conflicts
        const hasScheduleConflict = this.checkScheduleConflict(
          slotStart, slotEnd, existingSchedule, this.userPreferences.breakLength
        );
        
        if (!hasBlackoutConflict && !hasScheduleConflict) {
          debugLog(`✅ Found available slot: ${slotStartTime}-${slotEndTime}`);
          return {
            start: slotStart,
            end: slotEnd,
            isOverride: false
          };
        } else {
          if (hasBlackoutConflict) {
            debugLog(`❌ Slot conflicts with blackout: ${slotStartTime}-${slotEndTime}`);
          }
          if (hasScheduleConflict) {
            debugLog(`❌ Slot conflicts with existing schedule: ${slotStartTime}-${slotEndTime}`);
          }
        }
      }
    }
    
    debugLog(`❌ No available time slot found for ${task.name} on ${format(date, 'yyyy-MM-dd')}`);
    debugLog(`🔍 Debugging info - Start hour: ${startHour}, End hour: ${endHour}, Is today: ${isToday}`);
    debugLog(`🔍 Duration needed: ${durationMinutes} minutes`);
    debugLog(`🔍 Day blackouts:`, dayBlackouts);
    
    return null;
  }

  checkBlackoutConflict(startTime, endTime, dayBlackouts) {
    
    if (!dayBlackouts || dayBlackouts.length === 0) {
      return false;
    }
    
    for (const blackout of dayBlackouts) {
      const times = blackoutTimes(blackout);
      if (!times) continue;
      const [blackoutStart, blackoutEnd] = times;
      
      // FIXED: Better time comparison - handle overnight ranges properly
      const isOvernightRange = this.isOvernightTimeRange(blackoutStart, blackoutEnd);
      
      if (isOvernightRange) {
        // FIXED: Handle overnight ranges like 22:00-07:00 by splitting into two periods
        // Period 1: 22:00-23:59 (same day)
        // Period 2: 00:00-07:00 (next day)
        
        const period1Start = blackoutStart;
        const period1End = "23:59";
        const period2Start = "00:00";
        const period2End = blackoutEnd;
        
        // Check conflict with period 1 (evening part)
        if (this.hasTimeOverlap(startTime, endTime, period1Start, period1End)) {
          return true;
        }
        
        // Check conflict with period 2 (early morning part)
        if (this.hasTimeOverlap(startTime, endTime, period2Start, period2End)) {
          return true;
        }
      } else {
        // Normal range within same day
        if (this.hasTimeOverlap(startTime, endTime, blackoutStart, blackoutEnd)) {
          return true;
        }
      }
    }
    
    return false;
  }

  /**
   * FIXED: Helper method to determine if a time range spans overnight
   */
  isOvernightTimeRange(startTime, endTime) {
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    
    // If start time is later than end time, it's an overnight range
    return startHour > endHour || (startHour === endHour && startMin > endMin);
  }

  /**
   * FIXED: Helper method to check if two time ranges overlap
   */
  hasTimeOverlap(startTime1, endTime1, startTime2, endTime2) {
    const toMinutes = (t) => {
      const [h, m] = String(t ?? '').split(':').map(Number);
      return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : NaN;
    };
    const start1Minutes = toMinutes(startTime1);
    // A session ending at midnight reads "00:00", which ended before it began
    // and so never clashed with anything.
    const end1Minutes = toMinutes(endTime1) === 0 ? 1440 : toMinutes(endTime1);
    const start2Minutes = toMinutes(startTime2);
    const end2Minutes = toMinutes(endTime2);

    // Fail closed. Every comparison against NaN is false, so an unparseable
    // blackout used to return "no overlap" and get silently skipped — the
    // scheduler would book study time straight through someone's blocked
    // hours and say nothing. All stored blackouts are currently 24h
    // zero-padded so this is insurance, not a live fix, but the failure it
    // guards is silent and lands on the user's actual commitments.
    // "9:00 AM" is the shape that breaks it: Number("00 AM") is NaN.
    if ([start1Minutes, end1Minutes, start2Minutes, end2Minutes].some(Number.isNaN)) {
      debugLog('⚠️ Unparseable time range — treating as a conflict rather than ignoring it');
      return true;
    }

    // Two time ranges overlap if one starts before the other ends AND one ends after the other starts
    return start1Minutes < end2Minutes && end1Minutes > start2Minutes;
  }

  /**
   * @param bufferMinutes  Minimum gap to keep either side of an existing
   *   session. Defaults to 0 so existing callers are unchanged.
   *
   *   `breakLength` has always been a real user preference — clamped to 5-30,
   *   defaulted to 10 with a Pomodoro citation, surfaced as
   *   OPTIMAL_BREAK_MINUTES — and nothing ever read it. Overlap was tested with
   *   strict inequalities, so a session starting at the exact minute the
   *   previous one ended did not conflict, and the scheduler packed study
   *   blocks back to back for hours. The setting existed; the break did not.
   */
  checkScheduleConflict(slotStart, slotEnd, existingSchedule, bufferMinutes = 0) {
    
    if (!existingSchedule || existingSchedule.length === 0) {
      return false;
    }
    
    for (const scheduled of existingSchedule) {
      if (!scheduled || !scheduled.startTime || !scheduled.endTime) {
        continue;
      }
      
      let scheduledStart, scheduledEnd;
      
      // Handle different date formats
      if (scheduled.startTime instanceof Date) {
        scheduledStart = scheduled.startTime;
        scheduledEnd = scheduled.endTime;
      } else {
        // Convert string times to Date objects for comparison
        scheduledStart = new Date(scheduled.startTime);
        scheduledEnd = new Date(scheduled.endTime);
      }
      
      
      // FIXED: More robust overlap detection with better edge case handling
      // Two time slots overlap if one starts before the other ends AND one ends after the other starts
      const slotStartTime = slotStart.getTime();
      const slotEndTime = slotEnd.getTime();
      const scheduledStartTime = scheduledStart.getTime();
      const scheduledEndTime = scheduledEnd.getTime();
      
      // Grow the existing block by the break on both sides, so "no overlap"
      // also means "not jammed up against it".
      const buffer = Math.max(0, Number(bufferMinutes) || 0) * 60000;
      const overlaps = (slotStartTime < scheduledEndTime + buffer && slotEndTime > scheduledStartTime - buffer);
      
      if (overlaps) {
        return true;
      }
    }
    
    return false;
  }

  generateStudyNotes(task) {
    const taskType = task.type || 'homework';
    const difficulty = task.difficulty || 'Medium';
    
    // Evidence-based learning strategies based on cognitive science
    const strategies = {
      homework: [
        "Use active recall: Test yourself before looking at answers",
        "Apply the Pomodoro Technique: 25min work, 5min break",
        "Practice spaced repetition for better retention"
      ],
      test: [
        "Create practice questions and answer them without notes",
        "Use the testing effect: Frequent low-stakes testing",
        "Review past mistakes and understand why they occurred",
        "Practice under timed conditions to simulate exam pressure"
      ],
      project: [
        "Break down into smaller, manageable milestones",
        "Use the Feynman Technique: Explain concepts simply",
        "Create visual aids like mind maps or flowcharts",
        "Plan regular progress reviews"
      ],
      reading: [
        "Use SQ3R method: Survey, Question, Read, Recite, Review",
        "Take notes using the Cornell note-taking system",
        "Summarize key points in your own words",
        "Connect new information to prior knowledge"
      ],
      lab: [
        "Review procedures before starting",
        "Document observations immediately",
        "Connect theory to practical application",
        "Analyze results and identify sources of error"
      ],
      essay: [
        "Create an outline before writing",
        "Use topic sentences for each paragraph",
        "Support arguments with evidence",
        "Edit for clarity and coherence"
      ]
    };
    
    const difficultyAdjustments = {
      Hard: ["Take frequent breaks to prevent cognitive overload", "Seek help if stuck for more than 15 minutes"],
      Medium: ["Stay focused and minimize distractions"],
      Easy: ["Use this as a warm-up for harder tasks", "Complete efficiently to save time"]
    };
    
    const baseStrategies = strategies[taskType] || strategies.homework;
    const difficultyTips = difficultyAdjustments[difficulty] || [];
    
    return [...baseStrategies, ...difficultyTips];
  }

  analyzeTask(task) {
    const taskType = task.type || 'homework';
    const difficulty = task.difficulty || 'Medium';
    
    // Evidence-based difficulty ratings
    const difficultyMap = {
      Easy: 0.3,
      Medium: 0.6,
      Hard: 0.9
    };
    
    // Task type analysis with appropriate icons and strategies
    const taskTypeInfo = {
      homework: { 
        name: 'Homework Practice', 
        icon: '📝',
        strategy: 'Active Practice',
        description: 'Reinforce learning through deliberate practice'
      },
      test: { 
        name: 'Test Preparation', 
        icon: '📊',
        strategy: 'Retrieval Practice',
        description: 'Strengthen memory through testing effect'
      },
      project: { 
        name: 'Project Work', 
        icon: '🛠️',
        strategy: 'Applied Learning',
        description: 'Build understanding through creation and application'
      },
      reading: { 
        name: 'Reading Assignment', 
        icon: '📖',
        strategy: 'Active Reading',
        description: 'Comprehend and retain through structured reading'
      },
      lab: { 
        name: 'Laboratory Work', 
        icon: '🔬',
        strategy: 'Experiential Learning',
        description: 'Learn through hands-on experimentation and observation'
      },
      essay: { 
        name: 'Writing Assignment', 
        icon: '✍️',
        strategy: 'Constructive Learning',
        description: 'Develop understanding through structured writing'
      }
    };
    
    const typeInfo = taskTypeInfo[taskType] || taskTypeInfo.homework;
    
    return {
      difficulty: difficultyMap[difficulty],
      timeRequired: task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1),
      urgency: this.calculateUrgency(task),
      taskType: typeInfo,
      learningStrategy: { 
        name: typeInfo.strategy, 
        description: typeInfo.description 
      }
    };
  }

  calculateUrgency(task) {
    // FIXED: Check both deadline and dueDate properties for consistency
    const taskDeadline = task.deadline || task.dueDate;
    if (!taskDeadline) return 0.1;
    
    const now = new Date();
    // FIXED: Consistent date parsing logic - handle both Firestore timestamps and regular dates
    let deadline;
    if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
      deadline = taskDeadline.toDate();
    } else {
      deadline = new Date(taskDeadline);
    }
    
    // FIXED: Validate parsed deadline
    if (isNaN(deadline.getTime())) {
      console.warn(`⚠️ Invalid deadline for task "${task.name}":`, taskDeadline);
      return 0.1;
    }
    
    const hoursUntilDeadline = (deadline - now) / (1000 * 60 * 60);
    
    
    // Overdue tasks get maximum urgency
    if (hoursUntilDeadline < 0) return 1.0;
    
    // Very urgent (less than 6 hours) - needs immediate attention
    if (hoursUntilDeadline <= 6) return 0.95;
    
    // Urgent (less than 24 hours)
    if (hoursUntilDeadline <= 24) return 0.8;
    
    // Moderately urgent (less than 48 hours)  
    if (hoursUntilDeadline <= 48) return 0.6;
    
    // Less urgent (less than a week)
    if (hoursUntilDeadline <= 168) return 0.4;
    
    return 0.2;
  }

  // Load learning history from saved data
  loadLearningHistory(history) {
    this.learningHistory = history || [];
    debugLog("📚 Loaded learning history:", this.learningHistory.length, "entries");
  }

  // Get learning history in a format suitable for saving
  getLearningHistoryForSave() {
    return this.learningHistory;
  }

  /**
   * Enhanced task allocation using cognitive optimization principles
   * Considers circadian rhythms, cognitive load, and spaced repetition
   */
  allocateTasksWithCognitiveOptimization(tasks, existingSchedule = {}) {
    debugLog("🧠 Starting cognitive-optimized task allocation...");
    debugLog("📋 Existing schedule to consider:", Object.keys(existingSchedule).length > 0 ? Object.keys(existingSchedule) : "none");
    
    const now = new Date();
    const allocation = {};
    const allocatedTasks = new Set();
    
    // Get task IDs that already have valid schedule items
    const alreadyScheduledTaskIds = this.getScheduledTaskIds(existingSchedule, tasks);
    debugLog("📅 Tasks already scheduled:", Array.from(alreadyScheduledTaskIds));
    
    // Initialize allocation for the next 14 days (extended for better spaced repetition)
    for (let i = 0; i < PLAN_DAYS; i++) {
      const day = new Date(now);
      day.setDate(day.getDate() + i);

      // Today only counts if a session still fits in what's left of the study
      // window. At 9:40 pm with the default 10 pm end, today got the first
      // sessions of every task, none of them fit, and the student saw "Could
      // not generate a schedule" for work due next week.
      if (i === 0) {
        const endHour = this.userPreferences.studyEndTime ?? DEFAULT_STUDY_END_HOUR;
        const minutesLeft = (studyWindowEnd(day, endHour) - now) / 60000;
        if (minutesLeft < MIN_SESSION_MINUTES + 15) {
          debugLog(`⏭️ Skipping today: only ${Math.max(0, Math.round(minutesLeft))} minutes left in the study window`);
          continue;
        }
      }
      
      // Skip weekends if user preference is set
      if (!this.userPreferences.weekendStudy && isWeekend(day)) {
        debugLog(`⏭️ Skipping weekend day: ${format(day, 'yyyy-MM-dd')} (weekendStudy: ${this.userPreferences.weekendStudy})`);
        continue;
      }
      
      const dateKey = format(day, 'yyyy-MM-dd');
      allocation[dateKey] = {
        tasks: [],
        totalCognitiveLoad: 0,
        peakHoursUsed: 0,
        sessionCount: 0
      };
      debugLog(`📅 Added day for allocation: ${dateKey} (${format(day, 'EEEE')})`);
    }
    
    debugLog("📅 Available days for allocation:", Object.keys(allocation));
    
    if (Object.keys(allocation).length === 0) {
      console.error("❌ No available days for allocation! Check weekend study preference.");
      return {};
    }
    
    // Earliest deadline first; priority only breaks ties (see deadlineRank).
    const sortedTasks = [...tasks].sort((a, b) =>
      (deadlineRank(a, now) - deadlineRank(b, now))
      || (priorityOf(b) - priorityOf(a)) // the task form asks for it; nothing read it
      || (this.calculateScientificPriority(b) - this.calculateScientificPriority(a)));
    
    debugLog("🧠 Tasks sorted by scientific priority:", sortedTasks.map(t => ({ 
      name: t.name, 
      priority: this.calculateScientificPriority(t),
      cognitiveLoad: t.analysis?.cognitiveLoad || 0,
      urgency: this.calculateUrgency(t)
    })));
    
    let processedCount = 0;
    let allocatedCount = 0;
    
    for (const task of sortedTasks) {
      processedCount++;
      debugLog(`\n🔄 Processing task ${processedCount}/${sortedTasks.length}: ${task.name}`);
      
      if (allocatedTasks.has(task.id)) {
        debugLog(`⏭️ Task ${task.name} already in allocatedTasks set, skipping`);
        continue;
      }
      
      // Skip tasks that already have valid schedule items
      if (alreadyScheduledTaskIds.has(task.id)) {
        debugLog(`📅 Task ${task.name} already scheduled, skipping reallocation`);
        allocatedTasks.add(task.id);
        allocatedCount++;
        continue;
      }
      
      const timeRequired = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
      const timeSpent = task.timeSpent || 0;
      const remainingTime = Math.max(0, timeRequired - timeSpent);
      
      if (remainingTime <= 0) {
        debugLog(`✅ Task ${task.name} already completed, skipping allocation`);
        allocatedCount++;
        continue;
      }
      
      debugLog(`🧠 Cognitively allocating task: ${task.name} (${remainingTime.toFixed(2)}h remaining)`);
      
      // Use cognitive optimization strategies
      const allocationSuccess = this.allocateTaskWithCognitiveStrategy(task, allocation, allocatedTasks);
      
      if (allocationSuccess) {
        allocatedCount++;
        debugLog(`✅ Successfully allocated ${task.name} using cognitive strategy`);
      } else {
        debugLog(`❌ Failed to allocate ${task.name} even with cognitive optimization`);
      }
      
      debugLog(`📊 Task ${task.name} allocation result: ${allocationSuccess ? 'SUCCESS' : 'FAILED'}`);
    }
    
    debugLog(`\n� Cognitive Allocation Summary:`);
    debugLog(`   Total tasks: ${sortedTasks.length}`);
    debugLog(`   Processed: ${processedCount}`);
    debugLog(`   Successfully allocated: ${allocatedCount}`);
    debugLog(`   Failed to allocate: ${processedCount - allocatedCount}`);
    
    // Convert allocation format back to simple task arrays
    const simpleAllocation = {};
    Object.entries(allocation).forEach(([date, dayData]) => {
      simpleAllocation[date] = dayData.tasks;
      debugLog(`  ${date}: ${dayData.tasks.length} tasks (cognitive load: ${dayData.totalCognitiveLoad.toFixed(2)}, sessions: ${dayData.sessionCount})`);
    });
    
    return simpleAllocation;
  }

  /**
   * Allocate a single task using cognitive optimization strategies
   */
  allocateTaskWithCognitiveStrategy(task, allocation, allocatedTasks) {
    const timeRequired = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
    const timeSpent = task.timeSpent || 0;
    const remainingTime = Math.max(0, timeRequired - timeSpent);
    const cognitiveLoad = task.analysis?.cognitiveLoad || this.calculateCognitiveLoad(task);
    const optimalSessionPlan = task.optimalSessionPlan || this.createOptimalSessionPlan(task);
    const timePreference = task.analysis?.peakTimePreference || this.determineOptimalTimeOfDay(task);
    
    debugLog(`🧠 Cognitive allocation for ${task.name}:`);
    debugLog(`   Remaining time: ${remainingTime.toFixed(2)}h`);
    debugLog(`   Cognitive load: ${cognitiveLoad.toFixed(2)}`);
    debugLog(`   Sessions needed: ${optimalSessionPlan.totalSessions}`);
    debugLog(`   Time preference: peak hours ${timePreference.preferred.join(', ')}`);
    
    // Filter allocation to only days before the task's deadline
    const filteredAllocation = this.filterAllocationByDeadline(task, allocation);
    
    this.allocateByStrategy(task, filteredAllocation, allocatedTasks, optimalSessionPlan, cognitiveLoad);

    // Each strategy caps the sessions it puts on a day, and used to drop the
    // rest: 8 hours due tomorrow got 3. Spread what's left over the same days;
    // the day planner fits it in, moves it on, or reports it.
    const days = Object.values(filteredAllocation);
    const planned = days.reduce((n, d) => n + d.tasks.reduce((m, t) => m + (t.id === task.id ? t.allocatedTime * 60 : 0), 0), 0);
    const chunk = optimalSessionPlan.sessions[0]?.duration || 60;
    for (let left = Math.round(remainingTime * 60 - planned), i = 0; left > 0; i++) {
      const minutes = left - chunk < MIN_SESSION_MINUTES ? left : chunk;
      days[i % days.length].tasks.push({ ...task, allocatedTime: minutes / 60, sessionType: 'standard' });
      left -= minutes;
    }
    allocatedTasks.add(task.id);
    return true;
  }

  allocateByStrategy(task, filteredAllocation, allocatedTasks, optimalSessionPlan, cognitiveLoad) {
    // Strategy 1: High cognitive load tasks during peak hours
    if (cognitiveLoad > 0.7) {
      return this.allocateHighCognitiveLoadTask(task, filteredAllocation, allocatedTasks, optimalSessionPlan);
    }
    
    // Strategy 2: Test preparation with spaced repetition
    if (task.type === 'test') {
      return this.allocateTestPrepWithSpacedRepetition(task, filteredAllocation, allocatedTasks);
    }
    
    // Strategy 3: Long-form work (projects, essays) in deep work blocks
    if (task.type === 'project' || task.type === 'essay') {
      return this.allocateDeepWorkTask(task, filteredAllocation, allocatedTasks, optimalSessionPlan);
    }
    
    // Strategy 4: Regular homework with optimal session distribution
    return this.allocateRegularTaskOptimally(task, filteredAllocation, allocatedTasks, optimalSessionPlan);
  }

  /**
   * Filter allocation days to only include dates before the task's deadline.
   * Falls back to full allocation if no deadline or no days remain after filtering.
   */
  filterAllocationByDeadline(task, allocation) {
    const taskDeadline = task.deadline || task.dueDate;
    if (!taskDeadline) return allocation;
    
    let deadline;
    if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
      deadline = taskDeadline.toDate();
    } else {
      deadline = new Date(taskDeadline);
    }
    
    if (isNaN(deadline.getTime())) return allocation;
    
    const deadlineDateStr = format(startOfDay(deadline), 'yyyy-MM-dd');
    
    const filtered = {};
    for (const [dateKey, dayData] of Object.entries(allocation)) {
      if (dateKey <= deadlineDateStr) {
        filtered[dateKey] = dayData;
      }
    }
    
    // If filtering removes all days, fall back to full allocation
    // (the task is overdue, but we should still try to schedule it)
    if (Object.keys(filtered).length === 0) return allocation;
    
    return filtered;
  }

  /**
   * Allocate high cognitive load tasks during peak performance hours
   */
  allocateHighCognitiveLoadTask(task, allocation, allocatedTasks, sessionPlan) {
    debugLog(`🧠 High cognitive load allocation for ${task.name}`);
    
    const availableDays = Object.keys(allocation);
    const timePreference = this.determineOptimalTimeOfDay(task);
    const cognitiveLoad = this.calculateCognitiveLoad(task);
    
    // Find days with available peak hours and low cognitive load
    const suitableDays = availableDays.filter(dateKey => {
      const dayData = allocation[dateKey];
      return dayData.totalCognitiveLoad < this.userPreferences.maxCognitiveLoadPerDay * 0.6 && // Less than 60% cognitive capacity
             dayData.peakHoursUsed < timePreference.preferred.length * 0.5; // Less than 50% peak hours used
    });
    
    if (suitableDays.length === 0) {
      debugLog(`⚠️ No suitable peak-hour days found for ${task.name}`);
      return this.allocateRegularTaskOptimally(task, allocation, allocatedTasks, sessionPlan);
    }
    
    // Distribute sessions across suitable days
    const sessionsPerDay = Math.min(2, Math.ceil(sessionPlan.totalSessions / suitableDays.length));
    let sessionsAllocated = 0;
    
    for (const dateKey of suitableDays) {
      if (sessionsAllocated >= sessionPlan.totalSessions) break;
      
      const sessionsForThisDay = Math.min(sessionsPerDay, sessionPlan.totalSessions - sessionsAllocated);
      
      for (let i = 0; i < sessionsForThisDay; i++) {
        if (sessionsAllocated >= sessionPlan.totalSessions) break;
        
        const session = sessionPlan.sessions[sessionsAllocated];
        allocation[dateKey].tasks.push({
          ...task,
          allocatedTime: session.duration / 60,
          sessionNumber: session.sessionNumber,
          sessionType: session.type,
          completionStrategy: 'peak-cognitive',
          cognitiveLoad: cognitiveLoad,
          preferredTimeSlots: timePreference.preferred
        });
        
        // Charge only this session's share of the task's total cognitive
        // load. `cognitiveLoad` from calculateCognitiveLoad() is the load
        // for the *full* task; adding it once per session double-counts
        // (a 2hr task split into 4 sessions would otherwise burn 4× its
        // real load against the daily budget).
        const taskHours = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
        const sessionHours = session.duration / 60;
        const sessionShare = taskHours > 0 ? sessionHours / taskHours : 1;
        allocation[dateKey].totalCognitiveLoad += cognitiveLoad * sessionShare;
        allocation[dateKey].sessionCount += 1;
        allocation[dateKey].peakHoursUsed += 1;
        sessionsAllocated++;
        
        debugLog(`🧠 Allocated session ${session.sessionNumber} of ${task.name} to ${dateKey} (peak cognitive)`);
      }
    }
    
    if (sessionsAllocated > 0) {
      allocatedTasks.add(task.id);
      return true;
    }
    
    return false;
  }

  /**
   * Allocate test preparation using spaced repetition principles
   */
  allocateTestPrepWithSpacedRepetition(task, allocation, allocatedTasks) {
    debugLog(`📚 Spaced repetition allocation for test prep: ${task.name}`);
    
    const spacedSchedule = task.spaceRepetitionSchedule || this.calculateSpacedRepetitionSchedule(task);
    const sessionPlan = task.optimalSessionPlan || this.createOptimalSessionPlan(task);
    const availableDays = Object.keys(allocation);
    
    debugLog(`📅 Spaced repetition schedule:`, spacedSchedule);
    
    // Initial learning sessions
    let initialSessionsAllocated = 0;
    const initialSessions = Math.ceil(sessionPlan.totalSessions * 0.7); // 70% for initial learning
    
    for (let i = 0; i < Math.min(3, availableDays.length) && initialSessionsAllocated < initialSessions; i++) {
      const dateKey = availableDays[i];
      const dayData = allocation[dateKey];
      
      if (dayData.totalCognitiveLoad < this.userPreferences.maxCognitiveLoadPerDay * 0.8) {
        const session = sessionPlan.sessions[initialSessionsAllocated] || sessionPlan.sessions[0];

        dayData.tasks.push({
          ...task,
          allocatedTime: session.duration / 60,
          sessionNumber: initialSessionsAllocated + 1,
          sessionType: 'initial-learning',
          completionStrategy: 'spaced-repetition-initial',
          learningPhase: 'acquisition'
        });
        
        // Charge only this session's share of the task's total load.
        // See note on the peak-hours allocator above.
        const taskHours = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
        const sessionHours = session.duration / 60;
        const sessionShare = taskHours > 0 ? sessionHours / taskHours : 1;
        dayData.totalCognitiveLoad += this.calculateCognitiveLoad(task) * sessionShare;
        dayData.sessionCount += 1;
        initialSessionsAllocated++;
        
        debugLog(`📚 Allocated initial learning session ${initialSessionsAllocated} of ${task.name} to ${dateKey}`);
      }
    }
    
    // Spaced review sessions
    spacedSchedule.forEach((reviewSession, index) => {
      const reviewDateKey = format(reviewSession.date, 'yyyy-MM-dd');
      if (allocation[reviewDateKey]) {
        const dayData = allocation[reviewDateKey];
        
        if (dayData.totalCognitiveLoad < this.userPreferences.maxCognitiveLoadPerDay * 0.9) {
          dayData.tasks.push({
            ...task,
            allocatedTime: reviewSession.estimatedDuration,
            sessionNumber: initialSessionsAllocated + index + 1,
            sessionType: reviewSession.reviewType,
            completionStrategy: 'spaced-repetition-review',
            learningPhase: 'retention',
            reviewInterval: reviewSession.date
          });
          
          // Reviews charge only this review-session's share of the task's
          // load, with the * 0.5 review discount preserved.
          const taskHours = task.timeRequired || (task.estimated_time ? task.estimated_time / 60 : 1);
          const reviewHours = reviewSession.estimatedDuration || 0.5;
          const reviewShare = taskHours > 0 ? reviewHours / taskHours : 1;
          dayData.totalCognitiveLoad += this.calculateCognitiveLoad(task) * 0.5 * reviewShare;
          dayData.sessionCount += 1;
          
          debugLog(`📚 Allocated review session for ${task.name} to ${reviewDateKey} (${reviewSession.reviewType})`);
        }
      }
    });
    
    if (initialSessionsAllocated > 0) {
      allocatedTasks.add(task.id);
      return true;
    }
    
    return false;
  }

  /**
   * Allocate deep work tasks (projects, essays) in focused blocks
   */
  allocateDeepWorkTask(task, allocation, allocatedTasks, sessionPlan) {
    debugLog(`�️ Deep work allocation for ${task.name}`);
    
    const availableDays = Object.keys(allocation);
    const sessionsNeeded = sessionPlan.totalSessions;
    const timePreference = this.determineOptimalTimeOfDay(task);
    
    // Find days with enough consecutive time for deep work
    const deepWorkDays = availableDays.filter(dateKey => {
      const dayData = allocation[dateKey];
      return dayData.sessionCount < 2 && // Low session count for focused work
             dayData.totalCognitiveLoad < this.userPreferences.maxCognitiveLoadPerDay * 0.7;
    });
    
    if (deepWorkDays.length === 0) {
      debugLog(`⚠️ No suitable deep work days found for ${task.name}`);
      return this.allocateRegularTaskOptimally(task, allocation, allocatedTasks, sessionPlan);
    }
    
    // Allocate sessions with preference for fewer, longer sessions
    const sessionsPerDay = sessionPlan.recommendedSessionsPerDay === 1 ? 1 : 2;
    let sessionsAllocated = 0;
    
    for (const dateKey of deepWorkDays) {
      if (sessionsAllocated >= sessionsNeeded) break;
      
      const dayData = allocation[dateKey];
      const sessionsForThisDay = Math.min(sessionsPerDay, sessionsNeeded - sessionsAllocated);
      
      for (let i = 0; i < sessionsForThisDay; i++) {
        if (sessionsAllocated >= sessionsNeeded) break;
        
        const session = sessionPlan.sessions[sessionsAllocated];
        dayData.tasks.push({
          ...task,
          allocatedTime: session.duration / 60,
          sessionNumber: session.sessionNumber,
          sessionType: 'deep-work',
          completionStrategy: 'deep-work-block',
          flowStateOptimized: true,
          preferredTimeSlots: timePreference.preferred.slice(0, 3) // Morning peak hours
        });
        
        dayData.totalCognitiveLoad += this.sessionLoad(task, session);
        dayData.sessionCount += 1;
        sessionsAllocated++;
        
        debugLog(`🛠️ Allocated deep work session ${session.sessionNumber} of ${task.name} to ${dateKey}`);
      }
    }
    
    if (sessionsAllocated > 0) {
      allocatedTasks.add(task.id);
      return true;
    }
    
    return false;
  }

  /**
   * Allocate regular tasks with optimal distribution
   */
  allocateRegularTaskOptimally(task, allocation, allocatedTasks, sessionPlan) {
    debugLog(`📝 Optimal regular allocation for ${task.name}`);
    
    const availableDays = Object.keys(allocation);
    const sessionsNeeded = sessionPlan.totalSessions;
    const cognitiveLoad = this.calculateCognitiveLoad(task);
    
    // FIXED: Distribute sessions more evenly, considering both urgency and available capacity
    const urgency = this.calculateUrgency(task);
    debugLog(`📊 Task details: sessions=${sessionsNeeded}, cognitiveLoad=${cognitiveLoad.toFixed(2)}, urgency=${urgency.toFixed(2)}`);
    
    // FIXED: For urgent tasks (due soon), prioritize getting scheduled regardless of day load
    if (urgency >= 0.6) {
      debugLog(`🚨 High urgency task - using priority allocation`);
      return this.allocateUrgentTask(task, allocation, allocatedTasks, sessionPlan);
    }
    
    // FIXED: Better distribution algorithm for regular tasks
    // Find days with capacity and distribute sessions more intelligently
    const suitableDays = availableDays.filter(dateKey => {
      const dayData = allocation[dateKey];
      // FIXED: Use a more flexible capacity check - allow up to 90% of max capacity instead of hard limits
      const currentLoad = dayData.totalCognitiveLoad || 0;
      const maxLoad = this.userPreferences.maxCognitiveLoadPerDay * 0.9; // 90% cognitive capacity
      
      return currentLoad < maxLoad;
    });
    
    if (suitableDays.length === 0) {
      debugLog(`⚠️ No suitable days with capacity found for ${task.name}, trying fallback`);
      return this.fallbackTaskAllocation(task, allocation, task.timeRequired - (task.timeSpent || 0), allocatedTasks);
    }
    
    debugLog(`📅 Found ${suitableDays.length} suitable days for distribution`);
    
    // Distribute sessions evenly across available days
    const daysToUse = Math.min(availableDays.length, Math.ceil(sessionsNeeded / 2));
    const sessionsPerDay = Math.ceil(sessionsNeeded / daysToUse);
    
    let sessionsAllocated = 0;
    let dayIndex = 0;
    
    while (sessionsAllocated < sessionsNeeded && dayIndex < availableDays.length) {
      const dateKey = availableDays[dayIndex];
      const dayData = allocation[dateKey];
      
      if (dayData.totalCognitiveLoad < this.userPreferences.maxCognitiveLoadPerDay * 0.9) {
        const sessionsForThisDay = Math.min(sessionsPerDay, sessionsNeeded - sessionsAllocated);

        for (let i = 0; i < sessionsForThisDay && sessionsAllocated < sessionsNeeded; i++) {
          const session = sessionPlan.sessions[sessionsAllocated];

          dayData.tasks.push({
            ...task,
            allocatedTime: session.duration / 60,
            sessionNumber: session.sessionNumber,
            sessionType: session.type,
            completionStrategy: 'optimal-distribution',
            adaptiveScheduling: true
          });
          
          dayData.totalCognitiveLoad += this.sessionLoad(task, session);
          dayData.sessionCount += 1;
          sessionsAllocated++;
          
          debugLog(`� Allocated regular session ${session.sessionNumber} of ${task.name} to ${dateKey}`);
        }
      }
      
      dayIndex++;
    }
    
    if (sessionsAllocated > 0) {
      allocatedTasks.add(task.id);
      return true;
    }
    
    return false;
  }

  /**
   * FIXED: New method to handle urgent tasks with priority scheduling
   */
  allocateUrgentTask(task, allocation, allocatedTasks, sessionPlan) {
    debugLog(`🚨 Priority allocation for urgent task: ${task.name}`);
    
    const availableDays = Object.keys(allocation);
    const sessionsNeeded = sessionPlan.totalSessions;
    const cognitiveLoad = this.calculateCognitiveLoad(task);
    
    // For urgent tasks, try to fit them in even if it means higher daily loads
    let sessionsAllocated = 0;
    
    for (const dateKey of availableDays) {
      if (sessionsAllocated >= sessionsNeeded) break;
      
      const dayData = allocation[dateKey];
      const currentLoad = dayData.totalCognitiveLoad || 0;
      
      // FIXED: Allow higher loads for urgent tasks but still respect absolute maximum
      const maxLoad = this.userPreferences.maxCognitiveLoadPerDay; // Full cognitive capacity for urgent tasks
      const remainingCapacity = maxLoad - currentLoad;
      
      if (remainingCapacity <= 0.25) { // Minimum 15 minutes needed
        debugLog(`⏭️ Skipping ${dateKey} - no capacity remaining (${remainingCapacity.toFixed(2)}h)`);
        continue;
      }
      
      // Schedule as many sessions as possible on this day
      const maxSessionsThisDay = Math.min(
        3, // Maximum 3 sessions per day even for urgent tasks
        sessionsNeeded - sessionsAllocated,
        Math.floor(remainingCapacity / (cognitiveLoad * 0.5)) || 1 // Allow lighter cognitive loading for urgent tasks
      );
      
      for (let i = 0; i < maxSessionsThisDay; i++) {
        if (sessionsAllocated >= sessionsNeeded) break;
        
        const session = sessionPlan.sessions[sessionsAllocated];
        
        dayData.tasks.push({
          ...task,
          allocatedTime: session.duration / 60,
          sessionNumber: session.sessionNumber,
          sessionType: 'urgent-priority',
          completionStrategy: 'urgent-allocation',
          adaptiveScheduling: true,
          taskPriority: this.calculateUrgency(task),
          isUrgent: true
        });
        
        dayData.totalCognitiveLoad += this.sessionLoad(task, session) * 0.8; // Slightly reduced cognitive load impact for urgent tasks
        dayData.sessionCount += 1;
        sessionsAllocated++;
        
        debugLog(`🚨 Allocated urgent session ${session.sessionNumber} of ${task.name} to ${dateKey}`);
      }
    }
    
    if (sessionsAllocated > 0) {
      allocatedTasks.add(task.id);
      debugLog(`✅ Successfully allocated ${sessionsAllocated}/${sessionsNeeded} urgent sessions for ${task.name}`);
      return true;
    }
    
    debugLog(`❌ Failed to allocate urgent task ${task.name} even with priority scheduling`);
    return false;
  }

  /**
   * Enhanced merge strategy that considers cognitive factors
   */
  mergeScheduleWithCognitiveStrategy(existingSchedule, newAllocations, unscheduled = []) {
    const mergedSchedule = { ...existingSchedule };
    const dayKeys = Object.keys(newAllocations).sort();
    const placeOn = (dateKey, tasks, shrink = false) => {
      const [year, month, day] = dateKey.split('-').map(Number);
      const unplaced = [];
      const items = this.generateCognitiveOptimizedDaySchedule(tasks, new Date(year, month - 1, day), mergedSchedule[dateKey] || [], unplaced, shrink);
      mergedSchedule[dateKey] = [...(mergedSchedule[dateKey] || []), ...items]
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
      return unplaced;
    };
    // No deadline, or already overdue when scheduling started: any day will do.
    const allowedOn = (task, dateKey) => {
      const due = deadlineKey(task);
      return !due || due < dayKeys[0] || dateKey <= due;
    };

    // Sessions a day had no room for move to the next day, as long as that is
    // still on or before the task's deadline. Allocation assigns days by
    // cognitive load alone, without knowing what times are actually free.
    let carried = [];
    const late = [];
    dayKeys.forEach((dateKey) => {
      late.push(...carried.filter((t) => !allowedOn(t, dateKey)));
      carried = placeOn(dateKey, [...carried.filter((t) => allowedOn(t, dateKey)), ...newAllocations[dateKey]]);
    });

    // Whatever ran out of days gets one more try on the earlier ones, in shorter
    // sessions if that's what the gaps allow. What doesn't fit then is reported, not dropped.
    for (const task of [...late, ...carried]) {
      let left = [task];
      for (const dateKey of dayKeys) {
        if (left.length && allowedOn(task, dateKey)) left = left.flatMap((t) => placeOn(dateKey, [t], true));
      }
      left.forEach((t) => {
        const seen = unscheduled.find((u) => u.taskId === t.id);
        const minutes = Math.round(t.allocatedTime * 60);
        if (seen) seen.minutes += minutes;
        else unscheduled.push({ taskId: t.id, name: t.name, minutes, deadline: deadlineOf(t) });
      });
    }

    // Kept on the task's sessions, so the next plan knows this much is missing
    // (a task with any future session is otherwise left as it is).
    if (unscheduled.length) {
      Object.values(mergedSchedule).flat().forEach((item) => {
        const short = unscheduled.find((u) => u.taskId === item.taskId);
        if (short) item.unplannedMinutes = short.minutes;
      });
    }
    return mergedSchedule;
  }

  /**
   * Generate cognitive-optimized day schedule
   * Uses circadian rhythms, cognitive load theory, and optimal session timing
   */
  generateCognitiveOptimizedDaySchedule(tasks, date, existingDaySchedule = [], unplaced = null, shrink = false) {
    debugLog(`🧠 generateCognitiveOptimizedDaySchedule called for ${format(date, 'yyyy-MM-dd')}`);
    debugLog(`📝 Allocated tasks count: ${tasks?.length || 0}`);
    debugLog(`📋 Existing day schedule items: ${existingDaySchedule?.length || 0}`);
    
    if (!tasks || tasks.length === 0) {
      debugLog(`📭 No allocated tasks for ${format(date, 'yyyy-MM-dd')}`);
      return [];
    }
    
    const daySchedule = [];
    
    // Calculate total available cognitive capacity for the day
    let remainingCognitiveCapacity = this.calculateDailyCognitiveCapacity(date);
    debugLog(`🧠 Available cognitive capacity for ${format(date, 'yyyy-MM-dd')}: ${remainingCognitiveCapacity.toFixed(2)}`);
    
    // Sort tasks by cognitive optimization factors
    const cognitiveOptimizedTasks = this.sortTasksByCognitiveFactors(tasks, date);
    debugLog(`🧠 Tasks sorted by cognitive factors:`, cognitiveOptimizedTasks.map(t => ({
      name: t.taskName || t.name,
      cognitiveLoad: t.cognitiveLoad || 0,
      sessionType: t.sessionType,
      preferredTimeSlots: t.preferredTimeSlots
    })));
    
    // Whatever doesn't fit today is reported back through `unplaced` (when the
    // caller passes an array) so it can be tried on a later day.
    const leftOver = (task) => { if (unplaced) unplaced.push(task); };

    // The daily hours setting, in minutes. Capacity above is in "cognitive
    // load" units, so light homework could fill 8 hours of a 4-hour day.
    const minutesOf = (i) => (new Date(i.endTime) - new Date(i.startTime)) / 60000 || 0;
    let remainingMinutes = (this.userPreferences.maxStudyHoursPerDay || 6) * 60
      - existingDaySchedule.reduce((n, i) => n + minutesOf(i), 0);

    for (let index = 0; index < cognitiveOptimizedTasks.length; index++) {
      const task = cognitiveOptimizedTasks[index];
      if (remainingMinutes < MIN_SESSION_MINUTES) {
        leftOver(task);
        continue;
      }
      if (remainingCognitiveCapacity <= 0.1) {
        debugLog(`🧠 Cognitive capacity exhausted for ${format(date, 'yyyy-MM-dd')}`);
        leftOver(task);
        continue;
      }
      
      debugLog(`🧠 Processing cognitive task: ${task.taskName || task.name}`);
      
      const total = Math.round((task.allocatedTime || 1) * 60);
      // On its last day a task takes any gap, rather than leave it to later work.
      const due = deadlineKey(task);
      const lastChance = shrink || (due && due <= format(date, 'yyyy-MM-dd'));
      let sessionDuration = this.calculateCognitiveSessionDuration(task);
      if (sessionDuration > remainingMinutes) {
        // A whole session tomorrow beats half of one tonight.
        if (!lastChance) { leftOver(task); continue; }
        sessionDuration = Math.floor(remainingMinutes / 5) * 5;
      }
      // Leave enough for a session of its own, or the tail is lost.
      const tail = total - sessionDuration;
      if (tail > 0 && tail < MIN_SESSION_MINUTES) sessionDuration -= MIN_SESSION_MINUTES - tail;
      
      // Find optimal time slot based on cognitive factors. On the last
      // chance, a session too long for any gap is tried shorter.
      let timeSlot = null;
      for (; sessionDuration >= MIN_SESSION_MINUTES; sessionDuration = Math.floor(sessionDuration / 10) * 5) {
        timeSlot = this.findCognitiveOptimalTimeSlot(task, date, sessionDuration, [...existingDaySchedule, ...daySchedule]);
        if (timeSlot || !lastChance) break;
      }
      
      if (timeSlot) {
        daySchedule.push(this.createCognitiveScheduleItem(task, timeSlot, sessionDuration, date));
        remainingMinutes -= sessionDuration;

        // A block longer than one session used to lose the rest (a 6-hour
        // project got 3). It goes next, before work that is due later; if today
        // is full it carries to the next day like any other leftover.
        if (total > sessionDuration) {
          cognitiveOptimizedTasks.splice(index + 1, 0, { ...task, allocatedTime: (total - sessionDuration) / 60 });
        }
        
        // Reduce remaining cognitive capacity
        const cognitiveLoad = this.taskIntensity(task);
        remainingCognitiveCapacity -= cognitiveLoad * (sessionDuration / 60);
        
        debugLog(`✅ Added cognitive schedule item: ${task.taskName || task.name} (${sessionDuration}min, load: ${cognitiveLoad.toFixed(2)})`);
        debugLog(`🧠 Remaining cognitive capacity: ${remainingCognitiveCapacity.toFixed(2)}`);
      } else {
        debugLog(`❌ No optimal time slot found for cognitive task: ${task.taskName || task.name}`);
        leftOver(task);
      }
    }
    
    debugLog(`🧠 Generated ${daySchedule.length} cognitive-optimized schedule items from ${tasks.length} allocated tasks`);
    return daySchedule;
  }

  /**
   * Calculate daily cognitive capacity based on circadian rhythms and user factors
   */
  calculateDailyCognitiveCapacity(date) {
    const dayOfWeek = date.getDay();
    const isWeekendDay = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Base capacity in cognitive load units (not hours)
    let baseCapacity = this.userPreferences.maxCognitiveLoadPerDay;
    
    // Weekend adjustment (typically lower cognitive capacity due to relaxation)
    if (isWeekendDay && this.userPreferences.weekendStudy) {
      baseCapacity *= 0.8;
    }
    
    // Convert to cognitive load units (considering peak vs non-peak hours)
    const peakHours = this.COGNITIVE_CONSTANTS.PEAK_COGNITIVE_HOURS.length;
    const totalAvailableHours = 14; // 7 AM to 9 PM
    const peakCapacityRatio = 1.2; // Peak hours have 20% more capacity
    const regularCapacityRatio = 0.9; // Regular hours have 10% less capacity
    
    const peakCapacity = (peakHours * peakCapacityRatio);
    const regularCapacity = ((totalAvailableHours - peakHours) * regularCapacityRatio);
    
    return Math.min(baseCapacity, (peakCapacity + regularCapacity) * 0.8); // 80% utilization factor
  }

  /**
   * Sort tasks by cognitive optimization factors
   */
  sortTasksByCognitiveFactors(tasks, date) {
    // Deadline day first, so a full day drops the work that can wait.
    const now = new Date();
    const dayRank = (t) => { const r = deadlineRank(t, now); return r >= 4e15 ? r : (deadlineKey(t) || ''); };
    return [...tasks].sort((a, b) => {
      const ra = dayRank(a), rb = dayRank(b);
      if (ra !== rb) return typeof ra === typeof rb ? (ra < rb ? -1 : 1) : (typeof ra === 'string' ? -1 : 1);
      if (priorityOf(a) !== priorityOf(b)) return priorityOf(b) - priorityOf(a);
      // Factor 1: Cognitive load (high load tasks in peak hours)
      const loadA = this.taskIntensity(a);
      const loadB = this.taskIntensity(b);
      
      // Factor 2: Time preference (peak hours first)
      const prefA = a.preferredTimeSlots || [];
      const prefB = b.preferredTimeSlots || [];
      const peakPreferenceA = prefA.some(h => this.COGNITIVE_CONSTANTS.PEAK_COGNITIVE_HOURS.includes(h));
      const peakPreferenceB = prefB.some(h => this.COGNITIVE_CONSTANTS.PEAK_COGNITIVE_HOURS.includes(h));
      
      // Factor 3: Session type priority
      const sessionPriorityA = this.getSessionTypePriority(a.sessionType);
      const sessionPriorityB = this.getSessionTypePriority(b.sessionType);
      
      // Factor 4: Urgency
      const urgencyA = this.calculateUrgency(a);
      const urgencyB = this.calculateUrgency(b);
      
      // Combine factors with weights
      const scoreA = (loadA * 0.3) + (peakPreferenceA ? 0.25 : 0) + (sessionPriorityA * 0.2) + (urgencyA * 0.25);
      const scoreB = (loadB * 0.3) + (peakPreferenceB ? 0.25 : 0) + (sessionPriorityB * 0.2) + (urgencyB * 0.25);
      
      return scoreB - scoreA; // Higher scores first
    });
  }

  /**
   * Get session type priority for cognitive optimization
   */
  getSessionTypePriority(sessionType) {
    const priorities = {
      'deep-work': 0.9,           // Highest priority - needs optimal conditions
      'peak-cognitive': 0.8,      // High cognitive load tasks
      'initial-learning': 0.7,    // Learning new material
      'spaced-repetition-initial': 0.6,
      'pomodoro': 0.5,            // Standard focused work
      'standard': 0.4,
      'spaced-repetition-review': 0.3, // Reviews can be done anytime
      'optimal-distribution': 0.2,
      'fallback-session': 0.1     // Lowest priority
    };
    
    return priorities[sessionType] || 0.4;
  }

  /**
   * Calculate cognitive-optimized session duration
   */
  calculateCognitiveSessionDuration(task) {
    const allocated = Math.round((task.allocatedTime || 1) * 60);
    const length = Math.min(allocated, this.COGNITIVE_CONSTANTS.SESSION_MINUTES);
    // Never leave a remainder too short to schedule: it would be skipped on
    // every later day and the task would come up short (a 90-minute task got
    // 45 + 40 and lost the last 5). Fold it into this session instead.
    return allocated - length <= MIN_SESSION_MINUTES ? allocated : length;
  }

  /**
   * Round duration to standard time increments for cleaner scheduling
   */
  roundToStandardIncrement(duration) {
    // Up to an hour, 5-minute increments. Rounding 31-60 to the nearest 10
    // turned a 45-minute task into a 50-minute session.
    if (duration <= 60) {
      return Math.round(duration / 5) * 5;
    }
    // For longer sessions (>60 min), round to 15-minute increments
    else {
      return Math.round(duration / 15) * 15;
    }
  }

  /**
   * Find cognitive-optimal time slot considering circadian rhythms and cognitive load
   */
  findCognitiveOptimalTimeSlot(task, date, durationMinutes, existingSchedule = [], ignoreBlackouts = false) {
    debugLog(`🧠 Finding cognitive-optimal time slot for ${task.taskName || task.name} on ${format(date, 'yyyy-MM-dd')} (${durationMinutes}min)`);
    
    const dayOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][date.getDay()];
    const blackoutSchedule = this.userPreferences.blackoutSchedule || {};
    const dayBlackouts = blackoutSchedule[dayOfWeek] || [];
    
    const now = new Date();
    const targetDateStr = format(date, 'yyyy-MM-dd');
    const todayDateStr = format(now, 'yyyy-MM-dd');
    const isToday = targetDateStr === todayDateStr;
    
    const cognitiveLoad = this.taskIntensity(task);
    const preferredTimeSlots = task.preferredTimeSlots || this.determineOptimalTimeOfDay(task).preferred;
    const due = deadlineOf(task);
    const dueAt = due && due > now ? due : null; // overdue work has no time limit left to respect
    
    debugLog(`🧠 Task cognitive load: ${cognitiveLoad.toFixed(2)}, preferred hours: [${preferredTimeSlots.join(', ')}]`);
    
    // Time window boundaries — respect user's study time preferences
    let startHour = this.userPreferences.studyStartTime ?? DEFAULT_STUDY_START_HOUR;
    let endHour = this.userPreferences.studyEndTime ?? DEFAULT_STUDY_END_HOUR;
    
    let adjustedCogStartMinute = 0;
    
    if (isToday) {
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      if (currentHour >= startHour) {
        startHour = currentHour;
        // Round up to next 15-minute interval
        adjustedCogStartMinute = Math.ceil(currentMinute / 15) * 15;
        if (adjustedCogStartMinute >= 60) {
          startHour += 1;
          adjustedCogStartMinute = 0; // Reset for the new hour
        }
      }
    }
    
    // Generate candidate time slots with cognitive scoring
    const candidateSlots = [];
    
    for (let hour = startHour; hour < endHour; hour++) {
      const startMinute = (hour === startHour && isToday) ? adjustedCogStartMinute : 0;
      
      for (let minute = startMinute; minute < 60; minute += 15) {
        const slotStart = new Date(date);
        slotStart.setHours(hour, minute, 0, 0);
        
        const slotEnd = new Date(slotStart);
        slotEnd.setMinutes(slotEnd.getMinutes() + durationMinutes);
        
        // Check if slot goes past end time (ending exactly at the window end is valid).
        //
        // Compared against an absolute instant, not getHours(). The wall-clock
        // version wrapped: a session running 23:15 -> 01:15 reported hour 1,
        // which is not greater than an endHour of 22 (let alone the 24 the
        // preference clamp permits), so the check passed and the scheduler
        // booked study time after midnight. Verified before the fix — a
        // 120-minute task on a full day landed at 23:15-01:15 the next day.
        if (slotEnd > studyWindowEnd(date, endHour)) {
          continue;
        }
        if (dueAt && slotEnd > dueAt) {
          continue; // finish before the deadline itself on the due day
        }
        
        const slotStartTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
        const slotEndTime = `${String(slotEnd.getHours()).padStart(2, '0')}:${String(slotEnd.getMinutes()).padStart(2, '0')}`;
        
        // Check for conflicts
        const hasBlackoutConflict = !ignoreBlackouts && this.checkBlackoutConflict(slotStartTime, slotEndTime, dayBlackouts);
        const hasScheduleConflict = this.checkScheduleConflict(
          slotStart, slotEnd, existingSchedule, this.userPreferences.breakLength
        );
        
        if (!hasBlackoutConflict && !hasScheduleConflict) {
          // Calculate cognitive optimization score
          const cognitiveScore = this.calculateCognitiveTimeSlotScore(hour, cognitiveLoad, preferredTimeSlots, task.sessionType);
          
          candidateSlots.push({
            start: slotStart,
            end: slotEnd,
            hour: hour,
            cognitiveScore: cognitiveScore,
            timeStr: `${slotStartTime}-${slotEndTime}`
          });
        }
      }
    }
    
    if (candidateSlots.length === 0) {
      // The student said this task may use blocked times: only once free time runs out.
      if (!ignoreBlackouts && dayBlackouts.length && this.temporaryBlackoutOverrides.some((o) => o.taskId === task.id && o.approved)) {
        return this.findCognitiveOptimalTimeSlot(task, date, durationMinutes, existingSchedule, true);
      }
      return null;
    }
    
    // Sort by cognitive optimization score (highest first)
    candidateSlots.sort((a, b) => b.cognitiveScore - a.cognitiveScore);
    
    const bestSlot = candidateSlots[0];
    debugLog(`✅ Found cognitive-optimal slot: ${bestSlot.timeStr} (score: ${bestSlot.cognitiveScore.toFixed(2)})`);
    
    return {
      start: bestSlot.start,
      end: bestSlot.end,
      cognitiveScore: bestSlot.cognitiveScore,
      overBlackout: ignoreBlackouts
        ? dayBlackouts.find((b) => this.checkBlackoutConflict(...bestSlot.timeStr.split('-'), [b])) : null
    };
  }

  /**
   * Calculate cognitive optimization score for a time slot
   */
  calculateCognitiveTimeSlotScore(hour, cognitiveLoad, preferredHours, sessionType) {
    let score = 0;
    
    // Base score for time of day
    if (this.COGNITIVE_CONSTANTS.PEAK_COGNITIVE_HOURS.includes(hour)) {
      score += 3; // Peak cognitive hours
    } else if (this.COGNITIVE_CONSTANTS.LOW_COGNITIVE_HOURS.includes(hour)) {
      score -= 1; // Low cognitive hours
    } else {
      score += 1; // Neutral hours
    }
    
    // Preferred time bonus
    if (preferredHours.includes(hour)) {
      score += 2;
    }
    
    // Cognitive load matching
    if (cognitiveLoad > 0.8 && this.COGNITIVE_CONSTANTS.PEAK_COGNITIVE_HOURS.includes(hour)) {
      score += 2; // High cognitive load during peak hours
    } else if (cognitiveLoad < 0.4 && this.COGNITIVE_CONSTANTS.LOW_COGNITIVE_HOURS.includes(hour)) {
      score += 1; // Low cognitive load during low hours is acceptable
    }
    
    // Session type bonuses
    if (sessionType === 'deep-work' && this.userPreferences.preferMorningStudy && hour >= 9 && hour <= 11) {
      score += 2; // Deep work in morning peak
    } else if (sessionType === 'spaced-repetition-review' && hour >= 16 && hour <= 18) {
      score += 1; // Reviews in afternoon
    }
    
    // Avoid post-lunch dip for high cognitive load tasks
    if (this.userPreferences.avoidPostLunchDip && (hour === 13 || hour === 14) && cognitiveLoad > 0.6) {
      score -= 2;
    }
    
    return Math.max(0, score);
  }

  /**
   * Create cognitive-optimized schedule item
   */
  createCognitiveScheduleItem(task, timeSlot, sessionDuration, date) {
    const cognitiveLoad = this.taskIntensity(task);
    const breaks = task.breaks || this.calculateOptimalBreaks(task);
    const learningStrategy = task.learningStrategy || this.selectOptimalLearningStrategy(task);
    
    return {
      id: `cognitive_schedule_${task.taskId || task.id}_${date.getTime()}_${timeSlot.start.getTime()}`,
      taskId: task.taskId || task.id,
      taskName: task.taskName || task.name,
      task: task.taskName || task.name,
      subject: task.subject,
      startTime: timeSlot.start,
      endTime: timeSlot.end,
      duration: sessionDuration,
      ...(timeSlot.overBlackout && { blackoutOverride: true, overriddenBlackout: { name: timeSlot.overBlackout.name || 'Blocked time' } }),
      timeSpent: 0,
      completed: false,
      date: format(date, 'yyyy-MM-dd'),
      
      // Cognitive optimization metadata
      cognitiveLoad: cognitiveLoad,
      sessionType: task.sessionType || 'standard',
      completionStrategy: task.completionStrategy || 'cognitive-optimized',
      cognitiveScore: timeSlot.cognitiveScore,
      
      // Learning optimization
      learningStrategy: learningStrategy.primary,
      studyTechniques: learningStrategy.techniques,
      evidence: learningStrategy.evidence,
      
      // Break structure
      breakStructure: breaks,
      
      // Performance tracking
      urgency: this.calculateUrgency(task),
      difficulty: task.difficulty || 'Medium',
      sessionProgress: sessionDuration / 60,
      remainingAfterSession: Math.max(0, (task.allocatedTime || 1) - (sessionDuration / 60)),
      
      // Enhanced study notes with cognitive science
      notes: this.generateCognitiveStudyNotes(task),
      
      // Session metadata
      sessionNumber: task.sessionNumber || 1,
      learningPhase: task.learningPhase || 'acquisition',
      flowStateOptimized: task.flowStateOptimized || false,
      adaptiveScheduling: true
    };
  }

  /**
   * Generate enhanced study notes with cognitive science principles
   */
  generateCognitiveStudyNotes(task) {
    const taskType = task.type || 'homework';
    const sessionType = task.sessionType || 'standard';
    const cognitiveLoad = this.taskIntensity(task);
    
    const baseNotes = this.generateStudyNotes(task);
    
    // Add cognitive-specific enhancements
    const cognitiveEnhancements = [];
    
    if (cognitiveLoad > 0.8) {
      cognitiveEnhancements.push("🧠 High cognitive load: Take breaks every 25 minutes");
      cognitiveEnhancements.push("💡 Use chunking to break complex information into smaller parts");
      cognitiveEnhancements.push("🔄 Apply dual coding: use both visual and verbal processing");
    }
    
    if (sessionType === 'deep-work') {
      cognitiveEnhancements.push("🌊 Enter flow state: Minimize distractions and interruptions");
      cognitiveEnhancements.push("⏰ Use time-boxing: Commit to working for the full session");
      cognitiveEnhancements.push("🎯 Single-tasking: Focus on one task completely");
    }
    
    if (sessionType === 'spaced-repetition-review') {
      cognitiveEnhancements.push("🔄 Active retrieval: Test yourself before reviewing notes");
      cognitiveEnhancements.push("🧩 Interleaving: Mix different types of problems");
      cognitiveEnhancements.push("💭 Elaborative rehearsal: Connect to existing knowledge");
    }
    
    if (taskType === 'test') {
      cognitiveEnhancements.push("📝 Testing effect: Practice retrieving information from memory");
      cognitiveEnhancements.push("⚡ Desirable difficulties: Study at appropriate challenge level");
      cognitiveEnhancements.push("🎯 Transfer practice: Apply knowledge to new situations");
    }
    
    return [...baseNotes, ...cognitiveEnhancements];
  }

  // Fallback allocation method when primary strategies fail
  fallbackTaskAllocation(task, allocation, remainingTime, allocatedTasks) {
    debugLog(`🔄 Attempting fallback allocation for ${task.name} (${remainingTime.toFixed(2)}h needed)`);
    
    const availableDays = Object.keys(allocation);
    let timeToAllocate = remainingTime;
    
    // Try to distribute the task across any available days with capacity
    for (const day of availableDays) {
      if (timeToAllocate <= 0) break;
      
      const dayTasks = allocation[day]?.tasks || allocation[day] || [];
      const currentDayTime = (Array.isArray(dayTasks) ? dayTasks : []).reduce((sum, t) => sum + (t.allocatedTime || 0), 0);
      const availableTime = Math.max(0, this.userPreferences.maxStudyHoursPerDay - currentDayTime);

      if (availableTime > 0) {
        const sessionTime = Math.min(timeToAllocate, availableTime, 2); // Max 2 hours per session

        const newItem = {
          ...task,
          allocatedTime: sessionTime,
          completionStrategy: 'fallback-session',
          sessionNote: `Fallback allocation (${sessionTime.toFixed(2)}h of ${remainingTime.toFixed(2)}h total)`
        };
        
        if (allocation[day]?.tasks) {
          allocation[day].tasks.push(newItem);
        } else if (Array.isArray(allocation[day])) {
          allocation[day].push(newItem);
        }
        
        timeToAllocate -= sessionTime;
        debugLog(`📅 Fallback: Allocated ${sessionTime.toFixed(2)}h of ${task.name} to ${day}`);
      }
    }
    
    // If we allocated at least some time, mark task as processed
    if (timeToAllocate < remainingTime) {
      allocatedTasks.add(task.id);
      debugLog(`✅ Fallback allocation partially successful for ${task.name} (${(remainingTime - timeToAllocate).toFixed(2)}h allocated)`);
      
      if (timeToAllocate > 0) {
        debugLog(`⚠️ Could not allocate remaining ${timeToAllocate.toFixed(2)}h for ${task.name}`);
      }
      return true;
    }
    
    debugLog(`❌ Fallback allocation completely failed for ${task.name}`);
    return false;
  }

  // Tasks that already have a session to come. One under way counts: planning
  // at 12:35 gave the task being studied since 12:00 a second full set.
  getScheduledTaskIds(existingSchedule, tasks) {
    const now = new Date();
    const open = new Set(tasks.filter((t) => !t.is_completed && !t.replan).map((t) => t.id));
    return new Set(Object.values(existingSchedule).flat()
      .filter((i) => open.has(i?.taskId) && !i.completed && new Date(i.endTime) > now)
      .map((i) => i.taskId));
  }

  // Enhanced task validation and sanitization
  validateAndSanitizeTasks(tasks) {
    if (!Array.isArray(tasks)) {
      console.error("❌ Tasks is not an array:", tasks);
      return [];
    }

    const validTasks = [];

    for (const task of tasks) {
      try {
        // Basic validation
        if (!task || typeof task !== 'object') {
          console.warn("⚠️ Skipping invalid task (not an object):", task);
          continue;
        }

        if (!task.id) {
          console.warn("⚠️ Skipping task without ID:", task);
          continue;
        }

        if (!task.name || typeof task.name !== 'string') {
          console.warn("⚠️ Skipping task without valid name:", task);
          continue;
        }

        // Skip completed tasks
        if (task.is_completed === true) {
          debugLog(`✅ Skipping completed task: ${task.name}`);
          continue;
        }

        // Sanitize and validate required fields
        const sanitizedTask = {
          ...normalizeTask(task),
          // Ensure required fields exist with defaults
          name: task.name.trim(),
          subject: task.subject || 'General',
          timeRequired: this.sanitizeTimeRequired(task),
          timeSpent: this.sanitizeTimeSpent(task),
          deadline: this.sanitizeDeadline(task),
          estimated_time: task.estimated_time || 60, // minutes
          is_completed: task.is_completed === true
        };

        // Validate deadline
        if (!sanitizedTask.deadline || isNaN(sanitizedTask.deadline.getTime())) {
          console.warn("⚠️ Skipping task with invalid deadline:", task.name);
          continue;
        }

        // Check if task is past deadline and not completed
        const now = new Date();
        if (sanitizedTask.deadline < now && !sanitizedTask.is_completed) {
          // An overdue task is an ordinary state, not a fault — the scheduler
          // handles it below. This used to console.warn on EVERY overdue task,
          // and warn is NOT suppressed in production (only log/debug/info are),
          // so it spammed real users' consoles on every schedule build.
          // Don't skip overdue tasks, let the system handle them
        }

        // Validate time requirements
        if (sanitizedTask.timeRequired <= 0) {
          console.warn("⚠️ Task has invalid time requirement:", task.name, sanitizedTask.timeRequired);
          sanitizedTask.timeRequired = 1; // Default to 1 hour minimum
        }

        if (sanitizedTask.timeSpent < 0) {
          console.warn("⚠️ Task has negative time spent:", task.name, sanitizedTask.timeSpent);
          sanitizedTask.timeSpent = 0;
        }

        // Skip if already completed (time spent >= time required)
        // Within a minute: three 50-minute sessions add up to 2.4999 hours, not 2.5.
        if (sanitizedTask.timeSpent >= sanitizedTask.timeRequired - 1 / 60) {
          debugLog(`✅ Skipping completed task (time): ${task.name} (${sanitizedTask.timeSpent}h >= ${sanitizedTask.timeRequired}h)`);
          continue;
        }

        // Less than one session left still gets a session (a 10-minute task was
        // never planned); more than 14 full days can't be.
        const left = Math.min(140, Math.max(MIN_SESSION_MINUTES / 60, sanitizedTask.timeRequired - sanitizedTask.timeSpent));
        sanitizedTask.timeRequired = sanitizedTask.timeSpent + left;

        validTasks.push(sanitizedTask);
        debugLog(`✅ Validated task: ${sanitizedTask.name} (${(sanitizedTask.timeRequired - sanitizedTask.timeSpent).toFixed(2)}h remaining)`);

      } catch (error) {
        console.error("❌ Error validating task:", task, error);
        continue;
      }
    }

    debugLog(`📊 Task validation summary: ${tasks.length} input → ${validTasks.length} valid`);
    return validTasks;
  }

  sanitizeTimeRequired(task) {
    // Try multiple sources for time required
    if (typeof task.timeRequired === 'number' && task.timeRequired > 0) {
      return task.timeRequired;
    }
    
    if (typeof task.estimated_time === 'number' && task.estimated_time > 0) {
      return task.estimated_time / 60; // Convert minutes to hours
    }
    
    // Default based on task type
    const defaults = {
      homework: 1,
      test: 2,
      project: 4,
      reading: 1.5,
      lab: 2,
      essay: 3
    };
    
    return defaults[task.type] || 1;
  }

  sanitizeTimeSpent(task) {
    if (typeof task.timeSpent === 'number' && task.timeSpent >= 0) {
      return task.timeSpent;
    }
    return 0;
  }

  sanitizeDeadline(task) {
    // FIXED: Check both deadline and dueDate properties
    const taskDeadline = task.deadline || task.dueDate;
    if (!taskDeadline) {
      // Default to 1 week from now if no deadline
      const defaultDeadline = new Date();
      defaultDeadline.setDate(defaultDeadline.getDate() + 7);
      return defaultDeadline;
    }

    // Handle Firestore timestamps
    if (taskDeadline.toDate && typeof taskDeadline.toDate === 'function') {
      return taskDeadline.toDate();
    }

    // Handle regular dates
    const date = new Date(taskDeadline);
    if (isNaN(date.getTime())) {
      // Invalid date, default to 1 week from now
      const defaultDeadline = new Date();
      defaultDeadline.setDate(defaultDeadline.getDate() + 7);
      return defaultDeadline;
    }

    return date;
  }
}

export default IntelligentScheduler;