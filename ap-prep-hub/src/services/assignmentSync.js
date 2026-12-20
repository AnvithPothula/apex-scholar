/**
 * Assignment Sync Service
 * Handles syncing assignments from Schoology to the scheduler
 */

import { collection, doc, addDoc, getDocs, query, where, serverTimestamp, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firestore';
import { schoologyAPI } from './schoologyAPI';
import { assignmentIdOf, findSubmitted } from './schoologySubmissions';

// Each check costs a few Schoology requests per section; auto-sync can run every minute.
const SUBMISSION_CHECK_MS = 10 * 60 * 1000;
// ponytail: soonest 30 open tasks per check; the rest wait for the next one.
const SUBMISSION_CHECK_MAX = 30;

class AssignmentSyncService {
  constructor() {
    this.syncIntervals = new Map(); // Track sync intervals for users
    this.lastSubmissionCheck = new Map(); // userId -> ms
  }

  /**
   * Convert Schoology assignment to scheduler task format
   */
  convertAssignmentToTask(assignment) {
    // Validate assignment data first
    if (!assignment || !assignment.title || assignment.title.trim() === '') {
      console.error('❌ Invalid assignment data - missing or empty title:', assignment);
      throw new Error('Assignment must have a valid title');
    }

    // Parse due date with proper time handling
    let deadline = new Date();
    let dueSource = 'defaulted to current time';
    
    // First check if there's a pre-calculated dueDate object (from calendar)
    if (assignment.dueDate && assignment.dueDate instanceof Date && !isNaN(assignment.dueDate.getTime())) {
      deadline = assignment.dueDate;
      dueSource = `from calendar (${assignment.dueDateSource || 'calendar processing'})`;
    } else if (assignment.due) {
      // Schoology due dates come in various formats
      if (typeof assignment.due === 'number') {
        // Unix timestamp (in seconds)
        deadline = new Date(assignment.due * 1000);
        dueSource = 'from assignment timestamp';
      } else if (typeof assignment.due === 'string') {
        // Try to parse string date
        const parsedDate = new Date(assignment.due);
        if (!isNaN(parsedDate.getTime())) {
          deadline = parsedDate;
          dueSource = 'from assignment string date';
        } else {
          // Try parsing as timestamp
          const timestamp = parseInt(assignment.due) * 1000;
          if (!isNaN(timestamp)) {
            deadline = new Date(timestamp);
            dueSource = 'from assignment string timestamp';
          }
        }
      } else if (assignment.due instanceof Date) {
        deadline = assignment.due;
        dueSource = 'from assignment Date object';
      }
    } else {
      // If no due date provided, default to 11:59 PM today
      deadline = new Date();
      deadline.setHours(23, 59, 59, 999);
      dueSource = 'defaulted to 11:59 PM today (no due date found)';
    }

    // Validate the deadline
    if (isNaN(deadline.getTime())) {
      deadline = new Date();
      deadline.setHours(23, 59, 59, 999);
      dueSource = 'defaulted to 11:59 PM today (invalid due date)';
    } else if (dueSource === 'defaulted to current time') {
      // Only apply midnight→11:59 PM for non-calendar sources (direct API timestamps).
      // Calendar assignments already handle this in processAssignmentEvent.
      if (deadline.getHours() === 0 && deadline.getMinutes() === 0 && deadline.getSeconds() === 0) {
        deadline.setHours(23, 59, 59, 999);
        dueSource += ' (time defaulted to 11:59 PM)';
      }
    } else if (!dueSource.startsWith('from calendar')) {
      // For non-calendar sources (Schoology API), apply midnight→11:59 PM as safety net
      if (deadline.getHours() === 0 && deadline.getMinutes() === 0 && deadline.getSeconds() === 0) {
        deadline.setHours(23, 59, 59, 999);
        dueSource += ' (time defaulted to 11:59 PM)';
      }
    }

    // Estimate time based on assignment type and description
    const estimatedTime = this.estimateAssignmentTime(assignment);

    // Determine difficulty based on assignment details
    const difficulty = this.determineDifficulty(assignment);

    // Determine task type
    const taskType = this.determineTaskType(assignment);

  // Optionally validate content (suppressed logging)
  // this.isAssignmentContent(assignment);

    return {
      name: assignment.title.trim(),
      subject: assignment.courseName || (assignment.provider === 'canvas' ? 'Canvas assignment' : 'Schoology Assignment'),
      type: taskType,
      difficulty: difficulty,
      estimated_time: estimatedTime,
      timeRequired: estimatedTime / 60, // Convert minutes to hours
      timeSpent: 0,
      deadline: deadline,
      description: assignment.description || '',
      pages: 0,
      priority: this.determinePriority(assignment, deadline),
      source: assignment.provider || 'schoology',
      schoologyId: assignment.id || `temp_${Date.now()}`,
      // Firestore rejects undefined; assignments from the Schoology API have no
      // course code, and a single undefined field failed the whole task.
      courseId: assignment.courseId ?? null,
      courseName: assignment.courseName || '',
      courseCode: assignment.courseCode || '',
      is_completed: false,
      syncedAt: new Date(),
      lastModified: assignment.last_updated ? new Date(parseInt(assignment.last_updated) * 1000) : new Date(),
      dueSource: dueSource // For debugging purposes
    };
  }

  /**
   * Check if content indicates this is an assignment (not just an event)
   */
  isAssignmentContent(assignment) {
    const title = (assignment.title || '').toLowerCase();
    const description = (assignment.description || '').toLowerCase();
    const text = title + ' ' + description;

    // Assignment keywords
    const assignmentKeywords = [
      'assignment', 'homework', 'hw', 'due', 'submit', 'turn in', 'essay', 'paper', 
      'project', 'lab', 'quiz', 'test', 'exam', 'study', 'read', 'chapter', 'page'
    ];

    // Event keywords (things that are NOT assignments)
    const eventKeywords = [
      'meeting', 'conference', 'assembly', 'break', 'holiday', 'vacation', 
      'no school', 'early release', 'field trip', 'spirit week'
    ];

    const hasAssignmentKeywords = assignmentKeywords.some(keyword => text.includes(keyword));
    const hasEventKeywords = eventKeywords.some(keyword => text.includes(keyword));

    // If it has assignment keywords and no event keywords, it's likely an assignment
    if (hasAssignmentKeywords && !hasEventKeywords) {
      return true;
    }

    // If it has event keywords, it's likely not an assignment
    if (hasEventKeywords) {
      return false;
    }

    // Default to true if uncertain (better to have false positives than miss assignments)
    return true;
  }

  /**
   * Estimate time required for assignment
   */
  estimateAssignmentTime(assignment) {
    const title = (assignment.title || '').toLowerCase();
    const description = (assignment.description || '').toLowerCase();
    const text = title + ' ' + description;

    // Base time estimates in minutes
    let estimatedTime = 60; // Default 1 hour

    // Assignment type keywords
    if (text.includes('essay') || text.includes('paper') || text.includes('report')) {
      estimatedTime = 180; // 3 hours for essays
    } else if (text.includes('project') || text.includes('presentation')) {
      estimatedTime = 240; // 4 hours for projects
    } else if (text.includes('quiz') || text.includes('test') || text.includes('exam')) {
      estimatedTime = 120; // 2 hours for test prep
    } else if (text.includes('reading') || text.includes('chapter')) {
      // Try to extract page numbers
      const pageMatch = text.match(/(\d+)\s*pages?/i);
      if (pageMatch) {
        estimatedTime = parseInt(pageMatch[1]) * 2; // 2 minutes per page
      } else {
        estimatedTime = 90; // Default reading time
      }
    } else if (text.includes('homework') || text.includes('assignment')) {
      estimatedTime = 45; // Standard homework time
    } else if (text.includes('lab') || text.includes('laboratory')) {
      estimatedTime = 150; // Lab work
    }

    // Adjust based on course level indicators
    if (text.includes('ap ') || text.includes('advanced placement')) {
      estimatedTime *= 1.5; // 50% more time for AP courses
    }

    // Minimum 15 minutes, maximum 8 hours
    return Math.max(15, Math.min(480, Math.round(estimatedTime)));
  }

  /**
   * Determine assignment difficulty
   */
  determineDifficulty(assignment) {
    const title = (assignment.title || '').toLowerCase();
    const description = (assignment.description || '').toLowerCase();
    const text = title + ' ' + description;

    // Check for difficulty indicators
    if (text.includes('final') || text.includes('midterm') || text.includes('major') || 
        text.includes('research') || text.includes('thesis') || text.includes('ap ')) {
      return 'Hard';
    } else if (text.includes('quiz') || text.includes('practice') || text.includes('review')) {
      return 'Easy';
    }

    return 'Medium'; // Default
  }

  /**
   * Determine task type from assignment
   */
  determineTaskType(assignment) {
    const title = (assignment.title || '').toLowerCase();
    const description = (assignment.description || '').toLowerCase();
    const text = title + ' ' + description;

    if (text.includes('test') || text.includes('quiz') || text.includes('exam') || text.includes('midterm') || text.includes('final')) {
      return 'test';
    } else if (text.includes('project') || text.includes('presentation')) {
      return 'project';
    } else if (text.includes('reading') || text.includes('chapter') || text.includes('book')) {
      return 'reading';
    } else if (text.includes('essay') || text.includes('paper') || text.includes('report')) {
      return 'essay';
    } else if (text.includes('lab') || text.includes('laboratory')) {
      return 'lab';
    }

    return 'homework'; // Default
  }

  /**
   * Determine priority based on due date and assignment type
   */
  determinePriority(assignment, deadline) {
    const now = new Date();
    const hoursUntilDue = (deadline - now) / (1000 * 60 * 60);

    const title = (assignment.title || '').toLowerCase();
    const isHighStakes = title.includes('test') || title.includes('exam') || 
                        title.includes('final') || title.includes('midterm') ||
                        title.includes('project');

    if (hoursUntilDue <= 24) {
      return 'urgent';
    } else if (hoursUntilDue <= 72) {
      return isHighStakes ? 'urgent' : 'high';
    } else if (hoursUntilDue <= 168) { // 1 week
      return isHighStakes ? 'high' : 'medium';
    }

    return 'medium';
  }

  /**
   * Check if assignment has been synced before (even if later deleted)
   * This prevents re-syncing assignments that users have manually deleted
   */
  async hasBeenSyncedBefore(userId, schoologyId) {
    try {
      // Validate inputs
      if (!userId || !schoologyId || schoologyId === 'undefined') {
        console.error('❌ Invalid parameters for hasBeenSyncedBefore:', { userId, schoologyId });
        return false;
      }

      // Check the persistent sync history
      const syncHistoryRef = doc(db, 'users', userId, 'syncHistory', 'schoology');
      const historyDoc = await getDoc(syncHistoryRef);
      
      if (historyDoc.exists()) {
        const syncedAssignments = historyDoc.data().syncedAssignments || {};
        return !!syncedAssignments[schoologyId];
      }
      
      return false;
    } catch (error) {
      console.error('Error checking sync history:', error);
      return false;
    }
  }

  /**
   * Record that an assignment has been synced
   * This creates a permanent record even if the assignment is later deleted
   */
  async recordAssignmentSynced(userId, schoologyId, assignmentTitle, assignmentData = {}) {
    try {
      if (!userId || !schoologyId || schoologyId === 'undefined') {
        console.error('❌ Invalid parameters for recordAssignmentSynced:', { userId, schoologyId });
        return;
      }

      const syncHistoryRef = doc(db, 'users', userId, 'syncHistory', 'schoology');
      
      // Get existing sync history or create new one
      const historyDoc = await getDoc(syncHistoryRef);
      let syncedAssignments = {};
      
      if (historyDoc.exists()) {
        syncedAssignments = historyDoc.data().syncedAssignments || {};
      }
      
      // Add this assignment to the sync history. Firestore rejects the whole
      // write if any field is undefined, so a missing field is saved as null.
      syncedAssignments[schoologyId] = {
        title: assignmentTitle,
        firstSyncedAt: new Date(),
        lastSeenAt: new Date(),
        dueDate: assignmentData.deadline || assignmentData.dueDate || null,
        courseId: assignmentData.courseId ?? null,
        courseName: assignmentData.courseName ?? null,
        source: assignmentData.source || 'schoology',
        url: assignmentData.url ?? null
      };
      
      // Update the document
      await setDoc(syncHistoryRef, {
        syncedAssignments,
        lastUpdated: new Date()
      }, { merge: true });
      
  // Quiet logging for normal sync flow
    } catch (error) {
      console.error('Error recording assignment sync:', error);
    }
  }

  /**
   * Update the last seen date for an assignment (for assignments that are still coming from Schoology)
   */
  async updateAssignmentLastSeen(userId, schoologyId) {
    try {
      if (!userId || !schoologyId || schoologyId === 'undefined') {
        return;
      }

      const syncHistoryRef = doc(db, 'users', userId, 'syncHistory', 'schoology');
      const historyDoc = await getDoc(syncHistoryRef);
      
      if (historyDoc.exists()) {
        const syncedAssignments = historyDoc.data().syncedAssignments || {};
        
        if (syncedAssignments[schoologyId]) {
          syncedAssignments[schoologyId].lastSeenAt = new Date();
          
          await updateDoc(syncHistoryRef, {
            syncedAssignments,
            lastUpdated: new Date()
          });
        }
      }
    } catch (error) {
      console.error('Error updating assignment last seen:', error);
    }
  }

  /**
   * Get sync history for debugging/admin purposes
   */
  async getSyncHistory(userId) {
    try {
      const syncHistoryRef = doc(db, 'users', userId, 'syncHistory', 'schoology');
      const historyDoc = await getDoc(syncHistoryRef);
      
      if (historyDoc.exists()) {
        return historyDoc.data();
      }
      
      return { syncedAssignments: {}, lastUpdated: null };
    } catch (error) {
      console.error('Error getting sync history:', error);
      return { syncedAssignments: {}, lastUpdated: null };
    }
  }

  /**
   * Clear sync history (admin function - use with caution)
   */
  async clearSyncHistory(userId) {
    try {
      const syncHistoryRef = doc(db, 'users', userId, 'syncHistory', 'schoology');
      await setDoc(syncHistoryRef, {
        syncedAssignments: {},
        lastUpdated: new Date(),
        clearedAt: new Date()
      });
      
  // logging removed to keep console clean during sync operations
      return { success: true };
    } catch (error) {
      console.error('Error clearing sync history:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Check if assignment already exists in user's tasks
   */
  async assignmentExists(userId, schoologyId) {
    try {
      // Validate inputs
      if (!userId || !schoologyId || schoologyId === 'undefined') {
        console.error('❌ Invalid parameters for assignmentExists:', { userId, schoologyId });
        return false;
      }

      const tasksRef = collection(db, 'users', userId, 'tasks');
      const q = query(tasksRef, where('schoologyId', '==', schoologyId));
      const querySnapshot = await getDocs(q);
      return !querySnapshot.empty;
    } catch (error) {
      console.error('Error checking if assignment exists:', error);
      return false;
    }
  }

  /**
   * Sync assignments from Schoology to scheduler
   */
  async syncAssignments(userId, options = {}) {
    try {

      // Check if user has Schoology connected
      const isConnected = await schoologyAPI.isConnected(userId);
      if (!isConnected) {
        return { success: false, error: 'Schoology not connected' };
      }

      // Get assignments from Schoology using both API and calendar
      const daysBack = options.daysBack || 1; // Only sync recent assignments by default
  const assignments = await schoologyAPI.getCombinedAssignments(userId, daysBack);

      // Tasks already made for an assignment (e.g. from the calendar feed before
      // the student signed in) aren't imported a second time.
      const haveAids = new Set();
      if (assignments.some((a) => String(a.id).startsWith('sgy_'))) {
        const mine = await getDocs(query(collection(db, 'users', userId, 'tasks'), where('source', '==', 'schoology')));
        mine.forEach((d) => { const aid = assignmentIdOf(d.data()); if (aid) haveAids.add(aid); });
      }

      let syncedCount = 0;
      let skippedCount = 0;
      let pastDueCount = 0;
      let errorCount = 0;

      for (const assignment of assignments) {
        try {
          // minimize console noise; avoid per-assignment logs
          
          // Validate assignment data before processing
          if (!assignment || !assignment.title || assignment.title.trim() === '') {
            // silently skip invalid assignment
            errorCount++;
            continue;
          }

          const assignmentId = assignment.id || `temp_${Date.now()}`;
          if (haveAids.has(String(assignmentId).replace(/^sgy_/, ''))) {
            skippedCount++;
            continue;
          }

          // FIXED: Check if this assignment has been synced before (even if deleted)
          const hasBeenSynced = await this.hasBeenSyncedBefore(userId, assignmentId);
          if (hasBeenSynced) {
            // Update the last seen date to track that this assignment is still active in Schoology
            await this.updateAssignmentLastSeen(userId, assignmentId);
            skippedCount++;
            continue;
          }

          // Check if assignment currently exists in user's tasks (backup check)
          const exists = await this.assignmentExists(userId, assignmentId);
          if (exists) {
            // Record it in sync history if not already there
            await this.recordAssignmentSynced(userId, assignmentId, assignment.title, assignment);
            skippedCount++;
            continue;
          }

          // Skip completed assignments unless forced
          if (assignment.completed && !options.includeCompleted) {
            skippedCount++;
            continue;
          }

          // Convert to task format
          const task = this.convertAssignmentToTask(assignment);

          // Skip assignments that are already past due
          const now = new Date();
          if (task.deadline < now) {
            pastDueCount++;
            continue;
          }

          // Save to Firebase
          const tasksRef = collection(db, 'users', userId, 'tasks');
          await addDoc(tasksRef, {
            ...task,
            created_at: serverTimestamp(),
            synced_from_schoology: true
          });

          // FIXED: Record this assignment in sync history to prevent future re-syncing
          await this.recordAssignmentSynced(userId, assignmentId, assignment.title, assignment);

          syncedCount++;

        } catch (error) {
          console.error(`❌ Error syncing assignment "${assignment?.title || 'UNNAMED'}":`, error.message);
          errorCount++;
        }
      }

      // Tick off tasks the student has turned in (needs Schoology sign-in).
      let submittedCount = 0;
      try {
        submittedCount = await this.markSubmittedTasks(userId, isConnected, options);
      } catch (error) {
        console.error('Error checking Schoology submissions:', error.message);
      }

      // Update last sync timestamp
      await schoologyAPI.updateLastSync(userId);

      const result = {
        success: true,
        totalAssignments: assignments.length,
        syncedCount,
        skippedCount,
        pastDueCount,
        errorCount,
        submittedCount,
        lastSync: new Date()
      };

  // Single concise log per request
  console.log(`Fetched assignments: total=${result.totalAssignments}, synced=${result.syncedCount}, skipped=${result.skippedCount}, pastDue=${result.pastDueCount}, errors=${result.errorCount}`);
      return result;

    } catch (error) {
      console.error('❌ Error during Schoology sync:', error);
      return {
        success: false,
        error: error.message,
        syncedCount: 0,
        skippedCount: 0,
        pastDueCount: 0,
        errorCount: 0
      };
    }
  }

  /**
   * Mark open Schoology tasks done once the assignment is submitted or graded,
   * or once it is past due in a class the student is no longer in. A task is
   * ticked at most once (schoologySubmittedAt), so a student who unticks it
   * keeps it open. Returns how many were ticked.
   */
  async markSubmittedTasks(userId, conn, { force = false } = {}) {
    if (!conn?.oauth || conn.needsReconnect) return 0;
    const last = this.lastSubmissionCheck.get(userId) || 0;
    if (!force && Date.now() - last < SUBMISSION_CHECK_MS) return 0;
    this.lastSubmissionCheck.set(userId, Date.now());

    const snap = await getDocs(query(collection(db, 'users', userId, 'tasks'), where('is_completed', '==', false)));
    const open = [];
    snap.forEach((d) => {
      const task = d.data();
      const aid = !task.schoologySubmittedAt && assignmentIdOf(task);
      if (aid) open.push({ aid, ref: d.ref, deadline: task.deadline?.toMillis?.() ?? 0 });
    });
    open.sort((a, b) => a.deadline - b.deadline);
    const todo = open.slice(0, SUBMISSION_CHECK_MAX);
    if (!todo.length) return 0;

    const now = Date.now();
    const done = await findSubmitted(todo.map((t) => t.aid), (path) => schoologyAPI.makeAPIRequest(userId, path), {
      pastDue: todo.filter((t) => t.deadline && t.deadline < now).map((t) => t.aid),
    });
    const ticked = todo.filter((t) => done.has(t.aid));
    await Promise.all(ticked.map((t) => updateDoc(t.ref, { is_completed: true, schoologySubmittedAt: new Date() })));
    return ticked.length;
  }

  /**
   * Start automatic sync for a user
   */
  async startAutoSync(userId, intervalMinutes = 60) {
    // Clear existing interval if any
    this.stopAutoSync(userId);

  // logging removed to keep console clean during sync operations

    const runSync = async () => {
      try {
        await this.syncAssignments(userId, { daysBack: 1 });
      } catch (error) {
        console.error('Error in scheduled sync:', error);
      }
    };

    const intervalId = setInterval(runSync, intervalMinutes * 60 * 1000);
    this.syncIntervals.set(userId, intervalId);

    // setInterval's first tick is one full interval away, so flipping the
    // toggle used to appear to do nothing for up to an hour. Sync now, then on
    // the interval. Not awaited — enabling the toggle must stay instant.
    runSync();

    // Save auto-sync settings to Firebase for persistence
    try {
      const userTokensRef = doc(db, 'users', userId, 'integrations', 'schoology');
      await setDoc(userTokensRef, {
        autoSync: true,
        syncInterval: intervalMinutes,
        autoSyncStarted: new Date()
      }, { merge: true });
  // logging removed to keep console clean during sync operations
    } catch (error) {
      console.error('Error saving auto-sync settings:', error);
      // Don't fail the entire operation if Firebase save fails
    }
  }

  /**
   * Stop automatic sync for a user
   */
  async stopAutoSync(userId) {
    const intervalId = this.syncIntervals.get(userId);
    if (intervalId) {
      clearInterval(intervalId);
      this.syncIntervals.delete(userId);
  // logging removed to keep console clean during sync operations
    }

    // Save auto-sync settings to Firebase for persistence (only if user is still authenticated)
    try {
      const { auth } = await import('../config/firebase');
      if (!auth.currentUser || auth.currentUser.uid !== userId) {
        // User is no longer authenticated or UID mismatch — skip Firestore write
        return;
      }
      const userTokensRef = doc(db, 'users', userId, 'integrations', 'schoology');
      const tokenDoc = await getDoc(userTokensRef);
      if (tokenDoc.exists()) {
        await setDoc(userTokensRef, {
          autoSync: false,
          autoSyncStopped: new Date()
        }, { merge: true });
      }
    } catch (error) {
      // Silently ignore — this is a best-effort persistence during cleanup
    }
  }

  /**
   * Manual sync trigger
   */
  async manualSync(userId, options = {}) {
  // logging removed to keep console clean during sync operations
    
    const result = await this.syncAssignments(userId, {
      daysBack: options.daysBack || 7, // Sync more history for manual sync
      includeCompleted: options.includeCompleted || false,
      force: true, // check submissions now, not on the auto-sync schedule
    });

    return result;
  }

  /**
   * Get sync status for a user
   */
  async getSyncStatus(userId) {
    try {
      // Only the calendar feed syncs. isConnected() is also truthy for an old
      // Schoology sign-in with no feed, which showed "Calendar Feed Connected".
      // A Schoology sign-in brings assignments in by itself; otherwise the feed does.
      const conn = await schoologyAPI.isConnected(userId);
      const isConnected = !!(conn && (conn.calendar || (conn.oauth && !conn.needsReconnect)));

      // Check both in-memory state and Firebase state for auto-sync
      const hasAutoSyncInMemory = this.syncIntervals.has(userId);
      
      // Get last sync time and auto-sync settings from Firebase
      const userTokensRef = doc(db, 'users', userId, 'integrations', 'schoology');
      const tokenDoc = await getDoc(userTokensRef);
      const lastSync = tokenDoc.exists() ? tokenDoc.data().lastSync?.toDate() : null;
      const autoSyncFromFirebase = tokenDoc.exists() ? tokenDoc.data().autoSync === true : false;
      const syncInterval = tokenDoc.exists() ? tokenDoc.data().syncInterval || 1 : 1;

      // If Firebase says auto-sync should be on but it's not running in memory, restart it
      if (autoSyncFromFirebase && !hasAutoSyncInMemory && isConnected) {
  // logging removed to keep console clean during sync operations
        this.startAutoSync(userId, syncInterval);
      }

      // Use Firebase state as the source of truth for auto-sync status
      const hasAutoSync = autoSyncFromFirebase;

      // Get sync history stats
      const syncHistory = await this.getSyncHistory(userId);
      const totalSyncedAssignments = Object.keys(syncHistory.syncedAssignments || {}).length;

      return {
        isConnected,
        hasAutoSync,
        syncInterval,
        lastSync,
        totalSyncedAssignments,
        syncHistoryLastUpdated: syncHistory.lastUpdated
      };
    } catch (error) {
      console.error('Error getting sync status:', error);
      return {
        isConnected: false,
        hasAutoSync: false,
        syncInterval: 1,
        lastSync: null,
        totalSyncedAssignments: 0,
        syncHistoryLastUpdated: null
      };
    }
  }

  /**
   * Save sync settings for a user
   */
  async saveSyncSettings(userId, settings) {
    try {
      if (!userId) {
        console.error('❌ Invalid userId for saveSyncSettings');
        return { success: false, error: 'Invalid user ID' };
      }

      // Verify user is still authenticated before writing
      const { auth } = await import('../config/firebase');
      if (!auth.currentUser || auth.currentUser.uid !== userId) {
        return { success: false, error: 'User not authenticated' };
      }

      const userTokensRef = doc(db, 'users', userId, 'integrations', 'schoology');
      
      const settingsToSave = {
        ...settings,
        lastUpdated: serverTimestamp()
      };

      await setDoc(userTokensRef, settingsToSave, { merge: true });
      
  // logging removed to keep console clean during sync operations
      return { success: true };
    } catch (error) {
      console.error('Error saving sync settings:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * ADMIN/DEBUG: Get detailed sync statistics
   */
  async getSyncStatistics(userId) {
    try {
      const syncHistory = await this.getSyncHistory(userId);
      const syncedAssignments = syncHistory.syncedAssignments || {};
      
      const stats = {
        totalSyncedAssignments: Object.keys(syncedAssignments).length,
        assignmentsBySource: {},
        assignmentsByCourse: {},
        oldestSync: null,
        newestSync: null,
        assignments: Object.entries(syncedAssignments).map(([id, data]) => ({
          id,
          title: data.title,
          firstSyncedAt: data.firstSyncedAt,
          lastSeenAt: data.lastSeenAt,
          courseName: data.courseName,
          source: data.source
        }))
      };
      
      // Calculate statistics
      Object.values(syncedAssignments).forEach(assignment => {
        // By source
        const source = assignment.source || 'unknown';
        stats.assignmentsBySource[source] = (stats.assignmentsBySource[source] || 0) + 1;
        
        // By course
        const course = assignment.courseName || 'Unknown Course';
        stats.assignmentsByCourse[course] = (stats.assignmentsByCourse[course] || 0) + 1;
        
        // Date ranges
        const syncDate = assignment.firstSyncedAt;
        if (syncDate) {
          if (!stats.oldestSync || syncDate < stats.oldestSync) {
            stats.oldestSync = syncDate;
          }
          if (!stats.newestSync || syncDate > stats.newestSync) {
            stats.newestSync = syncDate;
          }
        }
      });
      
      return stats;
    } catch (error) {
      console.error('Error getting sync statistics:', error);
      return null;
    }
  }
}

// Export singleton instance
export const assignmentSync = new AssignmentSyncService();
export default assignmentSync;
