/**
 * Schoology Integration Settings Component
 * Allows users to connect/disconnect their Schoology account and configure sync settings
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  RefreshCw,
  CheckCircle,
  Settings,
  Clock,
  BookOpen,
  AlertCircle,
  Loader,
  LogOut,
  LogIn,
  Search
} from 'lucide-react';
import { Button, Card, CardHeader, CardTitle, CardContent } from '../ui/UIComponents';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { useConfirm } from '../../contexts/ConfirmContext';
import schoologyAPI from '../../services/schoologyAPI';
import assignmentSync from '../../services/assignmentSync';

// Schoology answers every read with 401 "not published" until it approves the
// app. Approved and listed in the App Center by 2026-12-05, so sign-in shows
// for everyone; set this back to false if Schoology ever unpublishes it.
const SCHOOLOGY_APPROVED = true;

export function SchoologyIntegration() {
  const { user } = useAuth();
  const { toast } = useToast();
  const confirm = useConfirm();
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [autoSync, setAutoSync] = useState(false);
  const [syncInterval, setSyncInterval] = useState(1); // minutes - default to 1 minute for real-time
  const [error, setError] = useState(null);
  const [syncResults, setSyncResults] = useState(null);
  const [calendarUrl, setCalendarUrl] = useState('');
  const [isSettingCalendar, setIsSettingCalendar] = useState(false);
  // OAuth-side state (separate from the calendar-feed `isConnected` above).
  const [oauthConnected, setOauthConnected] = useState(false);
  const [schoologyName, setSchoologyName] = useState(null);
  const [needsReconnect, setNeedsReconnect] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [schoologyDomain, setSchoologyDomain] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [hasFeed, setHasFeed] = useState(false);
  const [schoolQuery, setSchoolQuery] = useState('');
  const [schools, setSchools] = useState(null); // null: not searched yet
  const [isSearching, setIsSearching] = useState(false);
  const [typeAddress, setTypeAddress] = useState(false);
  const reviewLink = new URLSearchParams(window.location.search).has('schoology');
  const showSignIn = SCHOOLOGY_APPROVED || reviewLink || oauthConnected;
  // One way in or the other: a sign-in brings assignments in by itself, so the
  // feed only shows without one; a feed hides the sign-in until it's removed.
  const showFeed = !oauthConnected;
  const showSignInBlock = showSignIn && !(hasFeed && !oauthConnected);

  // Load integration status on component mount
  const loadIntegrationStatus = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const status = await assignmentSync.getSyncStatus(user.uid);
      setIsConnected(status.isConnected);
      setAutoSync(status.hasAutoSync);
      setSyncInterval(status.syncInterval || 1); // Use interval from Firebase
      setLastSync(status.lastSync);

      // OAuth state (independent of calendar feed). schoologyAPI.isConnected
      // returns a truthy object with .oauth / .calendar / .schoologyName when
      // anything is configured, or false otherwise.
      const conn = await schoologyAPI.isConnected(user.uid);
      if (conn && typeof conn === 'object') {
        setOauthConnected(!!conn.oauth);
        setSchoologyName(conn.schoologyName || null);
        setNeedsReconnect(!!conn.needsReconnect);
        setHasFeed(!!conn.calendar);
        if (conn.domain) setSchoologyDomain(conn.domain);
      } else {
        setOauthConnected(false);
        setSchoologyName(null);
        setNeedsReconnect(false);
        setHasFeed(false);
      }

      console.log('📊 Schoology integration status:', status);
    } catch (error) {
      console.error('Error loading integration status:', error);
      setError('Failed to load integration status');
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadIntegrationStatus();
    }
  }, [user, loadIntegrationStatus]);

  // Search as they type (Schoology needs 3+ characters); the newest query wins.
  useEffect(() => {
    const q = schoolQuery.trim();
    if (q.length < 3) { setSchools(null); setIsSearching(false); return undefined; }
    let stale = false;
    setIsSearching(true);
    const t = setTimeout(() => {
      schoologyAPI.searchSchools(q)
        .then((list) => { if (!stale) setSchools(list); })
        .catch(() => { if (!stale) { setSchools(null); setTypeAddress(true); } })
        .finally(() => { if (!stale) setIsSearching(false); });
    }, 400);
    return () => { stale = true; clearTimeout(t); };
  }, [schoolQuery]);

  // Leaves for the student's own Schoology host; /schoology-callback brings them back.
  const handleSchoologySignIn = async (e, domain = schoologyDomain) => {
    e?.preventDefault();
    try {
      setIsSigningIn(true);
      setError(null);
      await schoologyAPI.initiateOAuth(user.uid, domain);
    } catch (err) {
      console.error('Error starting Schoology sign-in:', err);
      setError(err?.message || 'Could not start Schoology sign-in.');
      setIsSigningIn(false);
    }
  };

  // The review link lands here directly; the card is far down a long page.
  useEffect(() => {
    // Instant: the page's smooth scrolling gets cancelled while sections above still load.
    if (reviewLink && !isLoading) document.getElementById('settings-schoology')?.scrollIntoView({ behavior: 'instant' });
  }, [reviewLink, isLoading]);

  const handleSchoologySignOut = async () => {
    const ok = await confirm({
      title: 'Sign out of Schoology?',
      message: 'Your calendar URL (if any) will be kept.',
      confirmText: 'Sign out',
    });
    if (!ok) return;
    try {
      setIsSigningOut(true);
      setError(null);
      await schoologyAPI.disconnectOAuth(user.uid);
      setOauthConnected(false);
      setSchoologyName(null);
      // Reload everything so the broader connection/sync state stays in sync.
      await loadIntegrationStatus();
      toast.success?.('Signed out of Schoology.');
    } catch (error) {
      console.error('Error signing out of Schoology:', error);
      setError(error?.message || 'Failed to sign out of Schoology.');
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleDisconnect = async () => {
    const ok = await confirm({
      title: 'Disconnect Schoology?',
      message: 'This will stop automatic assignment syncing.',
      confirmText: 'Disconnect',
    });
    if (!ok) return;
    try {
      setIsLoading(true);
      setError(null);

      await schoologyAPI.disconnect(user.uid);
      assignmentSync.stopAutoSync(user.uid);

      // Update local state
      setIsConnected(false);
      setAutoSync(false);
      setLastSync(null);
      setSyncResults(null);
      setCalendarUrl(''); // Clear the calendar URL input

      // Reload integration status to ensure consistency
      await loadIntegrationStatus();
    } catch (error) {
      console.error('Error disconnecting Schoology:', error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualSync = async () => {
    try {
      setIsSyncing(true);
      setError(null);

      const result = await assignmentSync.manualSync(user.uid, {
        daysBack: 7,
        includeCompleted: false
      });

      if (result.success) {
        setSyncResults(result);
        setLastSync(result.lastSync);

        // Show success message with detailed breakdown
        let message = '';
        if (result.syncedCount > 0) {
          message = `Successfully synced ${result.syncedCount} new assignments!`;
        } else {
          message = 'No new assignments found to sync.';
        }

        if (result.skippedCount > 0) {
          message += `\n${result.skippedCount} assignments were skipped (already exist).`;
        }

        if (result.pastDueCount > 0) {
          message += `\n${result.pastDueCount} assignments were skipped (past due date).`;
        }

        if (result.submittedCount > 0) {
          message += `\n${result.submittedCount} marked done (submitted in Schoology).`;
        }

        toast.success(message);
      } else {
        setError(result.error || 'Sync failed');
      }
    } catch (error) {
      console.error('Error during manual sync:', error);
      setError('Failed to sync assignments');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleAutoSyncToggle = async () => {
    try {
      const newAutoSyncState = !autoSync;

      if (newAutoSyncState) {
        // Starting auto-sync
        await assignmentSync.startAutoSync(user.uid, syncInterval);
        setAutoSync(true);
        console.log('Auto-sync enabled');
      } else {
        // Stopping auto-sync
        await assignmentSync.stopAutoSync(user.uid);
        setAutoSync(false);
        console.log('Auto-sync disabled');
      }

      // Save the auto-sync preference to prevent reset on page leave
      await assignmentSync.saveSyncSettings(user.uid, {
        isConnected,
        hasAutoSync: newAutoSyncState,
        syncInterval,
        lastSync
      });

    } catch (error) {
      console.error('Error toggling auto-sync:', error);
      setError('Failed to update auto-sync settings');
      // Revert the state if there was an error
      setAutoSync(!autoSync);
    }
  };

  const handleIntervalChange = async (newInterval) => {
    const prevInterval = syncInterval;
    setSyncInterval(newInterval);

    try {
      // If auto-sync is enabled, restart it with the new interval.
      if (autoSync) {
        await assignmentSync.stopAutoSync(user.uid);
        await assignmentSync.startAutoSync(user.uid, newInterval);
      }

      // Always persist the interval — even when auto-sync is off — so it
      // doesn't revert on reload or when auto-sync is later enabled.
      await assignmentSync.saveSyncSettings(user.uid, {
        isConnected,
        hasAutoSync: autoSync,
        syncInterval: newInterval,
        lastSync
      });
    } catch (error) {
      console.error('Error saving sync interval:', error);
      setError('Failed to save sync interval');
      setSyncInterval(prevInterval); // revert UI on failure
    }
  };

  const handleSetCalendarUrl = async () => {
    try {
      setIsSettingCalendar(true);
      setError(null);

      console.log('Setting calendar URL:', calendarUrl);

      await schoologyAPI.setCalendarUrl(user.uid, calendarUrl);

      console.log('Calendar URL set, now testing sync...');

      // Test sync with calendar
      const syncResult = await assignmentSync.manualSync(user.uid, {
        daysBack: 7,
        includeCompleted: false
      });

      console.log('Sync result:', syncResult);

      setSyncResults(syncResult);
      setLastSync(new Date());
      setIsConnected(true); // Update connection status
      setHasFeed(true);

      toast.success(`Calendar configured! Found ${syncResult.totalAssignments} assignments, synced ${syncResult.syncedCount} new, skipped ${syncResult.skippedCount}.`);

    } catch (error) {
      console.error('Error setting calendar URL:', error);
      // The raw message is developer text (proxy names, HTTP codes, `netlify
      // dev`); the console keeps it, the student gets what to do next.
      setError(/Invalid calendar URL format|isn't a Schoology or Canvas/i.test(error.message)
        ? "That doesn't look like a Schoology or Canvas calendar link. Follow the steps below for yours."
        : /VCALENDAR|iCal|did not return a calendar/i.test(error.message)
          ? "That link didn't return a calendar. Copy the feed link again (steps below)."
          : "Couldn't reach that calendar just now. Check the link and try again in a minute.");
    } finally {
      setIsSettingCalendar(false);
    }
  };

  if (isLoading && !syncResults) {
    return (
      <Card className="bg-base-850/60 border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <Loader className="w-6 h-6 animate-spin text-content-muted" strokeWidth={1.5} />
            <span className="ml-2 text-content-secondary">Loading Schoology integration...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="bg-base-850/60 border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-content-primary">
          <BookOpen className="w-5 h-5" strokeWidth={1.5} />
          Class calendar (Schoology or Canvas)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Schoology sign-in or the calendar feed. Sign-in is read-only; it brings
            assignments in, ticks them off once submitted, and feeds the grade calculator. */}
        {showSignInBlock && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-content-primary">{oauthConnected ? 'Schoology' : 'Sign in with Schoology'}</h3>
            {!oauthConnected && <span className="text-xs text-content-muted">recommended</span>}
          </div>
          {oauthConnected ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-md bg-base-800 border border-border">
              <div className="flex items-start gap-2 min-w-0">
                {needsReconnect
                  ? <AlertCircle className="w-5 h-5 text-warning-400 flex-shrink-0" strokeWidth={1.5} />
                  : <CheckCircle className="w-5 h-5 text-success-400 flex-shrink-0" strokeWidth={1.5} />}
                <div className="min-w-0">
                  <div className="text-sm text-content-primary truncate">
                    {schoologyName ? `Connected as ${schoologyName}` : 'Signed in to Schoology'}
                  </div>
                  <div className="text-xs text-content-muted">
                    {needsReconnect
                      ? 'This sign-in expired (Schoology ends them after 90 days). Sign in again to keep syncing.'
                      : 'Assignments come in on their own and are marked done once you submit them. Your grades and a what-if calculator are in the Scheduler. Read-only: Apex never changes anything in Schoology.'}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
              {needsReconnect && schoologyDomain && (
                <Button variant="outline" onClick={handleSchoologySignIn} disabled={isSigningIn}>
                  {isSigningIn ? <Loader className="w-4 h-4 animate-spin" strokeWidth={1.5} /> : 'Sign in again'}
                </Button>
              )}
              <Button
                variant="outline"
                onClick={handleSchoologySignOut}
                disabled={isSigningOut}
                className="text-error-400 border-error-400 hover:bg-error-400/10 flex-shrink-0"
              >
                {isSigningOut ? (
                  <Loader className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                ) : (
                  <>
                    <LogOut className="w-4 h-4 mr-1.5" strokeWidth={1.5} />
                    Sign out
                  </>
                )}
              </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-content-muted">
                Brings in your assignments, marks them done once you've submitted them, and shows your grades with a what-if calculator in the Scheduler.
                It only reads your own classes, submissions and grades, and never posts or changes anything.
              </p>
              {typeAddress ? (
              <form onSubmit={handleSchoologySignIn} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    inputMode="url"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    value={schoologyDomain}
                    onChange={(e) => setSchoologyDomain(e.target.value)}
                    placeholder="yourschool.schoology.com"
                    aria-label="Your school's Schoology address"
                    className="flex-1 min-w-0 px-3 py-2 bg-base-800 border border-border rounded-md text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-2 focus:ring-content-muted"
                  />
                  <Button type="submit" disabled={!schoologyDomain.trim() || isSigningIn} className="flex-shrink-0">
                    {isSigningIn ? (
                      <Loader className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    ) : (
                      <>
                        <LogIn className="w-4 h-4 mr-1.5" strokeWidth={1.5} />
                        Sign in with Schoology
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-xs text-content-muted">
                  The address you use to open Schoology at school, without anything after it.
                </p>
                <button type="button" onClick={() => setTypeAddress(false)} className="text-xs text-primary-400 hover:underline">
                  Search for your school instead
                </button>
              </form>
              ) : (
              <div className="space-y-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-content-muted" strokeWidth={1.5} aria-hidden="true" />
                  <input
                    type="search"
                    value={schoolQuery}
                    onChange={(e) => setSchoolQuery(e.target.value)}
                    placeholder="School name or ZIP code"
                    aria-label="Search for your school"
                    maxLength={30}
                    className="w-full pl-9 pr-3 py-2 bg-base-800 border border-border rounded-md text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-2 focus:ring-content-muted"
                  />
                </div>
                {isSearching || isSigningIn ? (
                  <div className="flex justify-center py-3"><Loader className="w-5 h-5 animate-spin text-content-muted" strokeWidth={1.5} /></div>
                ) : schools && (
                  schools.length ? (
                    <ul className="max-h-72 overflow-y-auto rounded-md border border-border divide-y divide-border-subtle" aria-label="Schools">
                      {schools.map((s) => (
                        <li key={s.id + s.domain}>
                          <button
                            type="button"
                            onClick={() => handleSchoologySignIn(null, s.domain)}
                            className="w-full text-left px-3 py-2 bg-base-800 hover:bg-base-750 focus:bg-base-750 focus:outline-none"
                          >
                            <div className="text-sm text-content-primary truncate">{s.title}</div>
                            <div className="text-xs text-content-muted truncate">
                              {[s.location, s.domain].filter(Boolean).join(' · ')}
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-content-muted">No schools found. Try a shorter name or your ZIP code.</p>
                  )
                )}
                <button type="button" onClick={() => setTypeAddress(true)} className="text-xs text-primary-400 hover:underline">
                  Can't find it? Type your school's Schoology address
                </button>
              </div>
              )}
            </div>
          )}
        </div>
        )}

        {showFeed && showSignInBlock && (
          <div className="flex items-center gap-3 text-xs text-content-muted" aria-hidden="true">
            <div className="flex-1 border-t border-border-strong" />or<div className="flex-1 border-t border-border-strong" />
          </div>
        )}

        {error && !showFeed && (
          <div className="p-3 bg-error-900/30 border border-error-600 rounded-lg">
            <span className="text-error-300" role="alert">{error}</span>
          </div>
        )}

        {showFeed && (<>
        {/* Connection Status (calendar feed) */}
        <div className={`space-y-4 ${showSignInBlock ? '' : 'border-t border-border-strong pt-4'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {hasFeed ? (
                <>
                  <CheckCircle className="w-5 h-5 text-success-400" strokeWidth={1.5} />
                  <span className="text-content-primary">Calendar Feed Connected</span>
                </>
              ) : null /* no feed yet: the setup below says what to do */}
            </div>

            {hasFeed && (
              <Button
                variant="outline"
                onClick={handleDisconnect}
                disabled={isLoading}
                className="text-error-400 border-error-400 hover:bg-error-400/10"
              >
                Disconnect
              </Button>
            )}
          </div>

          {error && (
            <div className="p-3 bg-error-900/30 border border-error-600 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-error-400" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-error-300" role="alert">{error}</span>
              </div>
            </div>
          )}
        </div>

        {/* Calendar Feed Configuration */}
        <div className="space-y-4 border-t border-border-strong pt-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-content-secondary" strokeWidth={1.5} />
            <h3 className="font-medium text-content-primary">Calendar Feed Setup</h3>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-content-primary">Calendar URL</h4>
            <p className="text-sm text-content-muted">
              Paste your Schoology or Canvas calendar feed link. Assignments become tasks with their due dates; plain events (games, meetings) are skipped.
            </p>

            <div className="flex gap-2">
              <input
                type="url"
                value={calendarUrl}
                onChange={(e) => setCalendarUrl(e.target.value)}
                placeholder="Schoology or Canvas calendar feed link"
                aria-label="Schoology or Canvas calendar feed link"
                className="flex-1 px-3 py-2 bg-base-800 border border-border rounded-md text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-2 focus:ring-content-muted"
              />
              <Button
                onClick={handleSetCalendarUrl}
                disabled={!calendarUrl.trim() || isSettingCalendar}
                className="bg-content-primary hover:opacity-90"
              >
                {isSettingCalendar ? (
                  <Loader className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                ) : (
                  'Set URL'
                )}
              </Button>
            </div>
          </div>

          <div className="p-3 bg-warning-900/30 border border-warning-600 rounded-lg grid gap-4 sm:grid-cols-2">
            <div>
              <h5 className="font-medium text-warning-300 mb-1">Schoology (on the Schoology website)</h5>
              <ol className="text-sm text-warning-200 space-y-1">
                <li>1. Open Schoology → Settings</li>
                <li>2. Scroll to "Share Your Schoology Calendar"</li>
                <li>3. Click "Enable" and copy the iCal link</li>
                <li>4. Paste it above</li>
              </ol>
              <p className="text-xs text-warning-200 mt-2 break-all">Looks like: webcal://yourschool.schoology.com/calendar/feed/ical/…</p>
            </div>
            <div>
              <h5 className="font-medium text-warning-300 mb-1">Canvas (on the Canvas website)</h5>
              <ol className="text-sm text-warning-200 space-y-1">
                <li>1. Open Calendar in Canvas</li>
                <li>2. At the bottom of the right-hand column, click "Calendar Feed"</li>
                <li>3. Copy the link it shows</li>
                <li>4. Paste it above</li>
              </ol>
              <p className="text-xs text-warning-200 mt-2 break-all">Looks like: https://yourschool.instructure.com/feeds/calendars/user_….ics</p>
            </div>
            <p className="text-xs text-warning-200 sm:col-span-2">
              The link is private to you, like a password: Apex only uses it to read your due dates. Calendar feeds don't say whether you've turned work in, so mark tasks done yourself{showSignIn ? ', or use Schoology sign-in instead (remove this feed first)' : ''}.
            </p>
          </div>
        </div>
        </>)}

        {/* Sync Settings */}
        {isConnected && (
          <div className="space-y-4 border-t border-border-strong pt-4">
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-4 h-4 text-content-secondary" strokeWidth={1.5} />
              <h3 className="font-medium text-content-primary">Sync Settings</h3>
            </div>

            {/* Manual Sync */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-content-primary">Manual Sync</h4>
                <p className="text-sm text-content-muted">Sync assignments on demand</p>
              </div>
              <Button
                onClick={handleManualSync}
                disabled={isSyncing}
                variant="outline"
                className="min-w-24 whitespace-nowrap flex-shrink-0"
              >
                {isSyncing ? (
                  <Loader className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" strokeWidth={1.5} />
                    Sync Now
                  </>
                )}
              </Button>
            </div>

            {/* Auto Sync Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-content-primary">Automatic Sync</h4>
                <p className="text-sm text-content-muted">Automatically check for new assignments</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSync}
                  onChange={handleAutoSyncToggle}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-base-750 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-content-muted rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-content-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-content-primary"></div>
              </label>
            </div>

            {/* Sync Interval */}
            {autoSync && (
              <div>
                <h4 className="font-medium text-content-primary mb-2">Sync Frequency</h4>
                <div className="flex gap-2">
                  {[1, 5, 15, 30, 60].map((interval) => (
                    <Button
                      key={interval}
                      variant={syncInterval === interval ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleIntervalChange(interval)}
                      className="text-xs"
                    >
                      {interval === 1 ? '1min' : interval < 60 ? `${interval}m` : `${interval / 60}h`}
                    </Button>
                  ))}
                </div>
                <p className="text-xs text-content-muted mt-2">
                  Real-time sync (1min) recommended for immediate assignment updates
                </p>
              </div>
            )}
          </div>
        )}

        {/* Sync Status */}
        {isConnected && lastSync && (
          <div className="space-y-4 border-t border-border-strong pt-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-content-secondary" strokeWidth={1.5} />
              <h3 className="font-medium text-content-primary">Sync Status</h3>
            </div>

            <div>
              <h4 className="font-medium text-content-primary">Last Sync</h4>
              <p className="text-sm text-content-muted">
                {lastSync.toLocaleString()} (Local Time)
              </p>
              <p className="text-xs text-content-muted mt-1">
                Note: Times shown in your local timezone
              </p>
            </div>
          </div>
        )}
      </CardContent>
      </Card>
    </>
  );
}
