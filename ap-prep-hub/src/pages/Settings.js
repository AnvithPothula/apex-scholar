import React, { useState, useEffect, useCallback, useRef } from 'react';
import { doc, getDoc, setDoc, disableNetwork, enableNetwork } from 'firebase/firestore';
import { db } from '../config/firestore';
import { useAuth, AVATAR_GRADIENTS } from '../contexts/AuthContext';
import { useConfirm } from '../contexts/ConfirmContext';
import { auth } from '../config/firebase';
import { getAvailableSubjects, getSubjectName } from '../constants/comprehensiveCurriculum';
import { setUserTimezonePreference } from '../utils/timezone';
import { withStallRecovery } from '../utils/stallRecovery';
import BlackoutScheduleManager from '../components/settings/BlackoutScheduleManager';
import { SchoologyIntegration } from '../components/settings/SchoologyIntegration';
import SettingsSidebar from '../components/settings/SettingsSidebar';
import AiUsageCard from '../components/settings/AiUsageCard';
import { Button, Card, CardHeader, CardTitle, CardContent, Input, FloatingInput, ValidatedInput } from '../components/ui/UIComponents';
import CustomDropdown from '../components/ui/CustomDropdown';
import MultiSelectDropdown from '../components/ui/MultiSelectDropdown';
import HelpTooltip from '../components/ui/HelpTooltip';
import { clampPreferences } from '../constants/studyPreferenceBounds';
import { EMAIL_CATEGORIES } from '../constants/emailCategories';

/** The browser's timezone, with Central only as a genuine last resort. */
const detectTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Chicago';
  } catch {
    return 'America/Chicago';
  }
};


const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const Settings = () => {
  const { user, updateUserProfile, changePassword, changeEmail, sendVerificationEmail, refreshEmailVerified } = useAuth();
  const confirm = useConfirm();

  // Define default study preferences
  const getDefaultStudyPreferences = () => ({
    // Session timing (research-backed defaults)
    sessionLength: 50, // Minutes - optimal attention span (Bradbury, 2016)
    breakLength: 10, // Minutes - cognitive recovery time
    longBreakLength: 30, // Minutes - after 3-4 sessions
    maxStudyHoursPerDay: 6, // Hours - sustainable daily limit

    // Schedule preferences
    studyStartTime: 7, // 7 AM - peak cognitive performance
    studyEndTime: 22, // 10 PM - maintain sleep hygiene
    weekendStudy: true,

    // Learning optimization (evidence-based)
    studyIntensity: 'moderate', // light, moderate, intense
    preferMorningStudy: true, // Use peak cognitive hours

    // Cognitive load management
    maxConcurrentSubjects: 3, // Prevent cognitive overload
    difficultTasksInMorning: true, // Peak cognitive hours
    avoidPostLunchDip: true, // Skip 1-3 PM for difficult tasks

    // Timezone preference — detected, not assumed.
    //
    // This was hardcoded to 'America/Chicago'. getUserTimezone() checks the
    // saved preference FIRST and only falls back to browser detection when
    // none is set, so the moment a user opened Settings their scheduler was
    // pinned to Central regardless of where they actually are. A student in
    // California then had "now" read two hours late: sessions were pushed off
    // today's schedule, and on the east coast the reverse — slots booked in
    // the past. Chicago stays as the last-resort fallback only.
    timezone: detectTimezone(),

    // Advanced features
    procrastinationBuffer: 0.2 // 20% time buffer
  });

  // Create empty default blackout schedule
  const getDefaultBlackoutSchedule = () => {
    return {
      monday: [],
      tuesday: [],
      wednesday: [],
      thursday: [],
      friday: [],
      saturday: [],
      sunday: []
    };
  };

  const [userSubjects, setUserSubjects] = useState([]);
  const [displayName, setDisplayName] = useState('');
  // Email consent. Defaults to false and is never inferred from anything else:
  // consent has to be an explicit act, and most of these users are minors.
  const [emailOptIn, setEmailOptIn] = useState(false);
  // Per-category opt-outs (constants/emailCategories.js). Missing = on.
  const [emailPrefs, setEmailPrefs] = useState({});
  const [showGradientPicker, setShowGradientPicker] = useState(false);
  const gradientPickerRef = useRef(null);
  const [studyPreferences, setStudyPreferences] = useState(getDefaultStudyPreferences());
  const [aiPersonalization, setAiPersonalization] = useState({
    style: 'balanced',    // professional, friendly, casual, encouraging, direct, balanced
    useEmoji: false,
    useHeaders: true,
    customInstructions: ''
  });
  const [blackoutDates, setBlackoutDates] = useState(() => getDefaultBlackoutSchedule()); // Initialize with empty schedule
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  // Account security state
  const [accountForm, setAccountForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    newEmail: '',
  });
  const [accountMessage, setAccountMessage] = useState({ text: '', type: '' });
  const [accountLoading, setAccountLoading] = useState(false);
  const hasPasswordProvider = auth.currentUser?.providerData?.some(p => p.providerId === 'password');
  const isGoogleOnly = auth.currentUser?.providerData?.every(p => p.providerId === 'google.com');
  const [isInitialized, setIsInitialized] = useState(false); // Track if initial load is complete
  const saveTimeoutRef = useRef(null); // For debouncing auto-save
  const emailOptInLoadedRef = useRef(null); // last persisted opt-in, for the consent stamp
  const AUTO_SAVE_DELAY = 1000; // 1 second debounce

  const fetchSettings = useCallback(async () => {
    if (!user?.uid) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadFailed(false);
    // Only a successful load may enable auto-save. On a failed load the state
    // below is DEFAULTS, and the auto-save that fires when isInitialized flips
    // used to write them over the user's real subjects and blackouts.
    let loaded = false;

    try {
      // A dead connection would otherwise leave "Loading settings..." up until a reload.
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await withStallRecovery(
        () => getDoc(userDocRef),
        async () => { await disableNetwork(db); await enableNetwork(db); },
      );

      if (userDocSnap.exists()) {
        const data = userDocSnap.data();
        const defaultPrefs = getDefaultStudyPreferences();
        setUserSubjects(data.subjects || []);
        setDisplayName(data.displayName || data.fullName || '');
        // `!== false`, not `=== true`: accounts created before the sign-up
        // checkbox existed have no field at all and are treated as subscribed,
        // matching what email-broadcast actually sends to. If this read
        // `=== true` the toggle would show "off" for a user who is in fact
        // receiving mail — the toggle must never lie about that.
        setEmailOptIn(data.emailOptIn !== false);
        emailOptInLoadedRef.current = data.emailOptIn !== false;
        setEmailPrefs(data.emailPrefs && typeof data.emailPrefs === 'object' ? data.emailPrefs : {});
        // Merge user data with defaults to ensure all fields have values, then
        // clamp — otherwise a stored out-of-range value (see PREFERENCE_BOUNDS)
        // is displayed as-is and the user is shown a number the scheduler will
        // never actually honour.
        const mergedPrefs = clampPreferences({ ...defaultPrefs, ...data.studyPreferences }, defaultPrefs);
        setStudyPreferences(mergedPrefs);
        setBlackoutDates(data.blackoutDates || getDefaultBlackoutSchedule());
        if (data.aiPersonalization) {
          setAiPersonalization(prev => ({ ...prev, ...data.aiPersonalization }));
        }

        // Set user's timezone preference. Falls back to detection, not to
        // Central, for users whose saved preferences predate the timezone field.
        setUserTimezonePreference(mergedPrefs.timezone || detectTimezone());
      } else {
        // Set empty defaults if no document exists
        const emptySchedule = getDefaultBlackoutSchedule();
        const defaultPrefs = getDefaultStudyPreferences();
        setUserSubjects([]);
        setDisplayName('');
        setStudyPreferences(defaultPrefs);
        setBlackoutDates(emptySchedule);

        // Set default timezone preference
        setUserTimezonePreference(defaultPrefs.timezone);

        // Save the defaults to Firebase so they persist
        try {
          const userDocRef = doc(db, 'users', user.uid);
          await setDoc(userDocRef, {
            subjects: [],
            studyPreferences: defaultPrefs,
            blackoutDates: emptySchedule,
            settingsLastUpdated: new Date().toISOString()
          }, { merge: true });
        } catch (saveError) {
          console.error("Error saving default settings:", saveError);
        }
        console.log("New user detected in settings, using empty blackout schedule with customizable templates");
      }
      loaded = true;
    } catch (error) {
      console.error("Error fetching user settings:", error);
      // No form on a failed load: its defaults would look like the student's real
      // settings, and with auto-save off any edits would be lost.
      setLoadFailed(true);
    } finally {
      setIsLoading(false);
      // Mark as initialized after a short delay to prevent immediate auto-save
      if (loaded) setTimeout(() => setIsInitialized(true), 100);
    }
  }, [user?.uid]);

  const handleSaveSettings = useCallback(async (showMessage = true) => {
    if (!user?.uid) {
      if (showMessage) {
        setMessage('You must be logged in to save settings.');
        setTimeout(() => setMessage(''), 5000);
      }
      return;
    }

    setIsSaving(true);
    if (showMessage) setMessage('Saving...');

    try {
      // Validate data before saving
      const validatedStudyPreferences = {
        ...getDefaultStudyPreferences(),
        ...studyPreferences
      };

      // Ensure all numeric values are valid
      Object.keys(validatedStudyPreferences).forEach(key => {
        const value = validatedStudyPreferences[key];
        if (typeof value === 'number' && (isNaN(value) || value < 0)) {
          validatedStudyPreferences[key] = getDefaultStudyPreferences()[key];
        }
      });

      // Bring out-of-range values back inside the bounds the inputs advertise,
      // so bad stored data is repaired on save instead of round-tripping.
      Object.assign(
        validatedStudyPreferences,
        clampPreferences(validatedStudyPreferences, getDefaultStudyPreferences())
      );

      // Validate blackout dates structure
      const validatedBlackoutDates = { ...getDefaultBlackoutSchedule() };
      DAYS.forEach(day => {
        if (blackoutDates[day]) {
          validatedBlackoutDates[day] = blackoutDates[day].filter(item => {
            if (typeof item === 'string') {
              return item.includes('-') && item.split('-').length === 2;
            } else if (typeof item === 'object' && item.range) {
              return item.range.includes('-') && item.range.split('-').length === 2;
            }
            return false;
          });
        }
      });

      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        subjects: userSubjects || [],
        studyPreferences: validatedStudyPreferences,
        blackoutDates: validatedBlackoutDates,
        aiPersonalization: {
          style: aiPersonalization.style || 'balanced',
          useEmoji: !!aiPersonalization.useEmoji,
          useHeaders: aiPersonalization.useHeaders !== false,
          customInstructions: (aiPersonalization.customInstructions || '').substring(0, 500)
        },
        emailOptIn: emailOptIn === true,
        emailPrefs: Object.fromEntries(Object.keys(EMAIL_CATEGORIES).map((k) => [k, emailPrefs[k] !== false])),
        // Stamped when consent is GIVEN (off -> on), which is what an
        // unsubscribe complaint would need. It used to be re-stamped on every
        // auto-save, i.e. whenever the user opened Settings.
        ...(emailOptIn && !emailOptInLoadedRef.current ? { emailOptInAt: new Date().toISOString() } : {}),
        settingsLastUpdated: new Date().toISOString()
      }, { merge: true });

      emailOptInLoadedRef.current = emailOptIn === true;
      if (showMessage) {
        setMessage('Settings saved!');
        setTimeout(() => setMessage(''), 2000);
      }
    } catch (error) {
      console.error("Error saving user settings:", error);
      setMessage('Error: Could not save your settings. Please try again.');
      setTimeout(() => setMessage(''), 5000);
    } finally {
      setIsSaving(false);
    }
  }, [user?.uid, studyPreferences, blackoutDates, userSubjects, aiPersonalization, emailOptIn, emailPrefs]);

  // Auto-save when settings change (debounced)
  useEffect(() => {
    // Don't auto-save during initial load or if not initialized
    if (!isInitialized || isLoading) return;

    // Clear any existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    // Set a new timeout for auto-save
    saveTimeoutRef.current = setTimeout(() => {
      handleSaveSettings(false); // Save without showing message
    }, AUTO_SAVE_DELAY);

    // Cleanup on unmount or when dependencies change
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [userSubjects, studyPreferences, blackoutDates, aiPersonalization, isInitialized, isLoading, handleSaveSettings]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleRevertToDefaults = async () => {
    const ok = await confirm({
      title: 'Revert study preferences?',
      message: 'All study preferences return to defaults. This cannot be undone.',
      confirmText: 'Revert',
    });
    if (ok) {
      setStudyPreferences(getDefaultStudyPreferences());
      setMessage('Study preferences reverted to defaults and will be saved automatically.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  // Sidebar "Reset all settings" — wipes preferences/personalization/blackout
  // back to defaults but leaves subjects + account info untouched. The
  // confirm dialog is shown by the sidebar before this fires.
  const handleResetAllSettings = useCallback(() => {
    setStudyPreferences(getDefaultStudyPreferences());
    setAiPersonalization({
      style: 'balanced',
      useEmoji: false,
      useHeaders: true,
      customInstructions: '',
    });
    setBlackoutDates(getDefaultBlackoutSchedule());
    setMessage('All settings reset to defaults. Auto-save in progress…');
    setTimeout(() => setMessage(''), 3500);
  }, []);

  const handleNameSave = useCallback(async () => {
    if (!user?.uid) return;
    const trimmed = displayName.trim();
    if (!trimmed || trimmed === (user?.displayName || user?.fullName || '')) return;
    try {
      await updateUserProfile({ displayName: trimmed });
      setMessage('Name updated!');
      setTimeout(() => setMessage(''), 2000);
    } catch (e) {
      console.error('Failed to save name:', e);
      setMessage('Error: Could not save your name.');
      setTimeout(() => setMessage(''), 5000);
    }
  }, [user, displayName, updateUserProfile]);

  // Save shortly after typing stops, not only on blur: leaving the page
  // straight from the field never blurred it, so the new name was lost.
  useEffect(() => {
    const t = setTimeout(handleNameSave, 1200);
    return () => clearTimeout(t);
  }, [handleNameSave]);

  const handleGradientSelect = async (gradient) => {
    if (!user?.uid || gradient === user?.avatarGradient) {
      setShowGradientPicker(false);
      return;
    }
    try {
      await updateUserProfile({ avatarGradient: gradient });
      setShowGradientPicker(false);
      setMessage('Avatar color updated!');
      setTimeout(() => setMessage(''), 2000);
    } catch (e) {
      console.error('Failed to save gradient:', e);
      setMessage('Error: Could not save your avatar color.');
      setTimeout(() => setMessage(''), 5000);
    }
  };

  // Close gradient picker when clicking outside
  useEffect(() => {
    if (!showGradientPicker) return;
    const handleClickOutside = (e) => {
      if (gradientPickerRef.current && !gradientPickerRef.current.contains(e.target)) {
        setShowGradientPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showGradientPicker]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-base-950">
        <div className="text-lg text-content-secondary">Loading settings...</div>
      </div>
    );
  }

  if (loadFailed) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 min-h-screen bg-base-950 px-4 text-center">
        <p className="text-lg text-content-secondary" role="alert">Couldn't load your settings. Check your connection and try again.</p>
        <Button onClick={fetchSettings}>Try again</Button>
      </div>
    );
  }

  // Get available subjects from comprehensive curriculum
  const availableSubjects = getAvailableSubjects();

  return (
    <div className="min-h-screen bg-base-950">
      <div className="container mx-auto p-3 sm:p-4 md:p-8 max-w-7xl">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-content-primary">
          Settings
          {isSaving && (
            <span className="ml-3 text-sm font-normal text-content-secondary" role="status" aria-live="polite">
              <span className="inline-block w-2 h-2 bg-content-secondary rounded-full animate-pulse mr-2"></span>
              Saving...
            </span>
          )}
        </h1>
        {message && (
          <div className={`p-3 sm:p-4 mb-4 text-sm rounded-lg border ${
            message.startsWith('Error')
              ? 'bg-error-900/50 text-error-300 border-error-700'
              : message.includes('Saving')
              ? 'bg-base-800/50 text-content-muted border-border-strong'
              : 'bg-success-900/50 text-success-300 border-success-700'
          }`}>
            {message}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:gap-8 lg:items-start">
          <SettingsSidebar isSaving={isSaving} onResetAll={handleResetAllSettings} />

          <div className="flex-1 min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {/* Profile Section */}
          <Card id="settings-profile" className="bg-base-850 border-border md:col-span-2 overflow-visible relative z-10 scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">Profile</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 overflow-visible">
              <div className="flex items-center gap-4">
                <div className="relative" ref={gradientPickerRef}>
                  <button
                    type="button"
                    onClick={() => setShowGradientPicker(prev => !prev)}
                    className="w-14 h-14 rounded-full flex items-center justify-center text-base-950 font-bold text-xl shrink-0 ring-2 ring-border-strong hover:ring-content-muted transition-all cursor-pointer group"
                    style={{ background: user?.avatarGradient || 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
                    title="Click to change avatar color"
                  >
                    {(displayName?.[0] || user?.email?.[0] || 'U').toUpperCase()}
                    <span className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-content-primary opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    </span>
                  </button>
                  {showGradientPicker && (
                    <div className="absolute top-full left-0 mt-2 p-3 bg-base-800 border border-border-strong rounded-xl shadow-floating z-50 w-52">
                      <p className="text-xs text-content-secondary mb-2 font-medium">Choose avatar color</p>
                      <div className="grid grid-cols-4 gap-2">
                        {AVATAR_GRADIENTS.map((gradient, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleGradientSelect(gradient)}
                            className={`w-10 h-10 rounded-full transition-all hover:scale-110 ${
                              gradient === (user?.avatarGradient || AVATAR_GRADIENTS[0])
                                ? 'ring-2 ring-content-primary ring-offset-2 ring-offset-base-800'
                                : 'ring-1 ring-content-muted hover:ring-content-secondary'
                            }`}
                            style={{ background: gradient }}
                            title={`Gradient ${i + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <FloatingInput
                    id="displayName"
                    type="text"
                    label="Display Name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    onBlur={handleNameSave}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.target.blur(); } }}
                    className="w-full max-w-sm"
                  />
                  <p className="text-xs text-content-muted mt-1">Your tutor will address you by this name</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Personalization */}
          <Card id="settings-ai" className="bg-base-850 border-border md:col-span-2 scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">
                AI Tutor Personalization
                <span className="text-xs font-normal text-content-muted block mt-1">
                  Customize how your AI tutor communicates with you
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-5">
                {/* Response Style */}
                <div>
                  <label className="text-sm font-medium text-content-secondary mb-2 block">Response Style</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { value: 'balanced', label: 'Balanced', desc: 'Clear and adaptive' },
                      { value: 'professional', label: 'Professional', desc: 'Formal and precise' },
                      { value: 'friendly', label: 'Friendly', desc: 'Warm and conversational' },
                      { value: 'casual', label: 'Casual', desc: 'Relaxed and chill' },
                      { value: 'encouraging', label: 'Encouraging', desc: 'Supportive and motivating' },
                      { value: 'direct', label: 'Direct', desc: 'Concise, no fluff' },
                    ].map(({ value, label, desc }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setAiPersonalization(prev => ({ ...prev, style: value }))}
                        className={`text-left p-3 rounded-lg border transition-all ${
                          aiPersonalization.style === value
                            ? 'border-content-primary bg-base-800 ring-1 ring-content-primary'
                            : 'border-border-strong bg-base-800/30 hover:border-content-muted'
                        }`}
                      >
                        <span className={`block text-sm font-medium ${aiPersonalization.style === value ? 'text-content-primary' : 'text-content-primary'}`}>{label}</span>
                        <span className="block text-xs text-content-muted mt-0.5">{desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Formatting Toggles */}
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiPersonalization.useEmoji}
                      onChange={(e) => setAiPersonalization(prev => ({ ...prev, useEmoji: e.target.checked }))}
                      className="h-4 w-4 text-content-primary bg-base-800 border-border-strong rounded focus:ring-content-muted"
                    />
                    <span className="text-sm text-content-secondary">Use emoji in responses</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiPersonalization.useHeaders !== false}
                      onChange={(e) => setAiPersonalization(prev => ({ ...prev, useHeaders: e.target.checked }))}
                      className="h-4 w-4 text-content-primary bg-base-800 border-border-strong rounded focus:ring-content-muted"
                    />
                    <span className="text-sm text-content-secondary">Use headers & lists for structure</span>
                  </label>
                </div>

                {/* Custom Instructions */}
                <div>
                  <label htmlFor="customInstructions" className="text-sm font-medium text-content-secondary mb-2 block">
                    Custom Instructions <span className="text-content-muted font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="customInstructions"
                    placeholder="e.g., I'm a visual learner. Explain things with analogies. Focus on exam-style practice."
                    value={aiPersonalization.customInstructions}
                    onChange={(e) => setAiPersonalization(prev => ({ ...prev, customInstructions: e.target.value.substring(0, 500) }))}
                    rows={3}
                    maxLength={500}
                    className="w-full bg-base-800 border border-border-strong rounded-sm px-3 py-2 text-sm text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-2 focus:ring-content-muted focus:border-transparent resize-none"
                  />
                  <p className="text-xs text-content-muted mt-1">{aiPersonalization.customInstructions.length}/500 characters</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <AiUsageCard />

          {/* Email preferences — the in-app equivalent of the unsubscribe link.
              A student who wants out must be able to get out from here without
              hunting for an old email. */}
          <Card id="settings-email" className="bg-base-850 border-border md:col-span-2 scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">Email</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailOptIn}
                  onChange={(e) => setEmailOptIn(e.target.checked)}
                  className="h-4 w-4 mt-0.5 text-content-primary bg-base-800 border-border-strong rounded focus:ring-content-muted"
                />
                <span>
                  <span className="block text-sm text-content-primary">
                    Send me Apex Scholar emails
                  </span>
                  <span className="block text-xs text-content-muted mt-0.5">
                    Your address is never sold or shared. Untick this to stop everything; it does
                    the same thing as "Unsubscribe from all" in an email.
                  </span>
                </span>
              </label>
              <div className={`mt-3 ml-7 space-y-2 ${emailOptIn ? '' : 'opacity-50'}`}>
                {Object.entries(EMAIL_CATEGORIES).map(([key, label]) => (
                  <label key={key} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      disabled={!emailOptIn}
                      checked={emailOptIn && emailPrefs[key] !== false}
                      onChange={(e) => setEmailPrefs((p) => ({ ...p, [key]: e.target.checked }))}
                      className="h-4 w-4 mt-0.5 text-content-primary bg-base-800 border-border-strong rounded focus:ring-content-muted"
                    />
                    <span className="text-xs text-content-secondary">{label}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-content-muted mt-3">
                Account and security messages (like a password reset) are always sent, because
                they are about your account rather than marketing.
              </p>
            </CardContent>
          </Card>

          <Card id="settings-subjects" className="bg-base-850 border-border md:col-span-2 scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">Your AP Subjects</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <MultiSelectDropdown
                options={availableSubjects.map(subjectKey => ({
                  value: subjectKey,
                  label: getSubjectName(subjectKey)
                }))}
                selected={userSubjects}
                onChange={setUserSubjects}
                placeholder="Search and select your AP subjects..."
              />
            </CardContent>
          </Card>

          <Card id="settings-study" className="bg-base-850 border-border md:col-span-2 scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">
                Study Preferences
                <span className="text-xs font-normal text-content-muted block mt-1">
                  Scientifically-optimized defaults based on cognitive research
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-6">
                {/* Session Timing */}
                <div id="settings-study-session" className="bg-base-800/30 p-4 rounded-lg scroll-mt-32 lg:scroll-mt-20">
                  <h3 className="text-md font-semibold text-content-primary mb-3">Session Timing</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="sessionLength" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Session Length (minutes)
                        <HelpTooltip content="How long each study session should be. Research shows 45-50 minutes is optimal for maintaining focus before taking a break." />
                      </label>
                      <Input
                        id="sessionLength"
                        type="number"
                        min="15"
                        max="120"
                        value={studyPreferences.sessionLength}
                        onChange={(e) => {
                          const value = Math.max(15, Math.min(120, parseInt(e.target.value) || 15));
                          setStudyPreferences({ ...studyPreferences, sessionLength: value });
                        }}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="breakLength" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Break Length (minutes)
                        <HelpTooltip content="Short breaks between study sessions. 5-15 minutes allows your brain to rest and consolidate information." />
                      </label>
                      <Input
                        id="breakLength"
                        type="number"
                        min="5"
                        max="30"
                        value={studyPreferences.breakLength}
                        onChange={(e) => {
                          const value = Math.max(5, Math.min(30, parseInt(e.target.value) || 5));
                          setStudyPreferences({ ...studyPreferences, breakLength: value });
                        }}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="longBreakLength" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Long Break (minutes)
                        <HelpTooltip content="Longer break taken after 3-4 study sessions. Use this time for meals, exercise, or complete mental rest." />
                      </label>
                      <Input
                        id="longBreakLength"
                        type="number"
                        min="15"
                        max="60"
                        value={studyPreferences.longBreakLength}
                        onChange={(e) => {
                          const value = Math.max(15, Math.min(60, parseInt(e.target.value) || 15));
                          setStudyPreferences({ ...studyPreferences, longBreakLength: value });
                        }}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="maxStudyHours" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Max Study Hours/Day
                        <HelpTooltip content="Maximum total hours of studying per day. Helps prevent burnout and maintains sustainable study habits." />
                      </label>
                      <Input
                        id="maxStudyHours"
                        type="number"
                        min="2"
                        max="10"
                        value={studyPreferences.maxStudyHoursPerDay}
                        onChange={(e) => {
                          const value = Math.max(2, Math.min(10, parseInt(e.target.value) || 2));
                          setStudyPreferences({ ...studyPreferences, maxStudyHoursPerDay: value });
                        }}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Schedule Timing */}
                <div id="settings-study-daily" className="bg-base-800/30 p-4 rounded-lg scroll-mt-32 lg:scroll-mt-20">
                  <h3 className="text-md font-semibold text-content-primary mb-3">Daily Schedule</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="studyStartTime" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Study Start Time (24h)
                        <HelpTooltip content="Earliest time you're available to study. Most people have peak cognitive performance in the morning." />
                      </label>
                      <Input
                        id="studyStartTime"
                        type="number"
                        min="5"
                        max="12"
                        value={studyPreferences.studyStartTime}
                        onChange={(e) => {
                          const value = Math.max(5, Math.min(12, parseInt(e.target.value) || 5));
                          setStudyPreferences({ ...studyPreferences, studyStartTime: value });
                        }}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="studyEndTime" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Study End Time (24h)
                        <HelpTooltip content="Latest time you want to study. Studying too late can interfere with sleep quality." />
                      </label>
                      <Input
                        id="studyEndTime"
                        type="number"
                        min="18"
                        max="24"
                        value={studyPreferences.studyEndTime}
                        onChange={(e) => {
                          const value = Math.max(18, Math.min(24, parseInt(e.target.value) || 18));
                          setStudyPreferences({ ...studyPreferences, studyEndTime: value });
                        }}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Learning Preferences */}
                <div id="settings-study-learning" className="bg-base-800/30 p-4 rounded-lg scroll-mt-32 lg:scroll-mt-20">
                  <h3 className="text-md font-semibold text-content-primary mb-3">Learning Optimization</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="studyIntensity" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Study Intensity
                        <HelpTooltip content="Light: Shorter sessions with more breaks. Moderate: Balanced approach. Intense: Longer sessions with extended focus periods." />
                      </label>
                      <CustomDropdown
                        options={[
                          { value: "light", label: "Light (shorter sessions, more breaks)" },
                          { value: "moderate", label: "Moderate (balanced approach)" },
                          { value: "intense", label: "Intense (longer sessions, extended peak hours)" }
                        ]}
                        value={studyPreferences.studyIntensity}
                        onChange={(value) => setStudyPreferences({ ...studyPreferences, studyIntensity: value })}
                        placeholder="Select study intensity"
                      />
                    </div>

                    <div>
                      <label htmlFor="timezone" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Timezone
                        <HelpTooltip content="Select your timezone for accurate scheduling and assignment due dates. This affects how times are displayed throughout the application." />
                      </label>
                      <CustomDropdown
                        options={[
                          { value: "America/New_York", label: "Eastern Time (EST/EDT)" },
                          { value: "America/Chicago", label: "Central Time (CST/CDT)" },
                          { value: "America/Denver", label: "Mountain Time (MST/MDT)" },
                          { value: "America/Phoenix", label: "Arizona Time (MST)" },
                          { value: "America/Los_Angeles", label: "Pacific Time (PST/PDT)" },
                          { value: "America/Anchorage", label: "Alaska Time (AKST/AKDT)" },
                          { value: "Pacific/Honolulu", label: "Hawaii Time (HST)" }
                        ]}
                        value={studyPreferences.timezone}
                        onChange={(value) => {
                          setStudyPreferences({ ...studyPreferences, timezone: value });
                          setUserTimezonePreference(value);
                        }}
                        placeholder="Select your timezone"
                      />
                    </div>

                    <div>
                      <label htmlFor="maxConcurrentSubjects" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Max Concurrent Subjects
                        <HelpTooltip content="Maximum number of different subjects to study in one day. Too many subjects can cause cognitive overload and reduce focus." />
                      </label>
                      <Input
                        id="maxConcurrentSubjects"
                        type="number"
                        min="1"
                        max="6"
                        value={studyPreferences.maxConcurrentSubjects}
                        onChange={(e) => {
                          const value = Math.max(1, Math.min(6, parseInt(e.target.value) || 1));
                          setStudyPreferences({ ...studyPreferences, maxConcurrentSubjects: value });
                        }}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="procrastinationBuffer" className="flex items-center gap-2 text-sm font-medium text-content-secondary mb-2">
                        Procrastination Buffer (0.0-0.5)
                        <HelpTooltip content="Extra time buffer added to deadlines. 0.2 means 20% extra time. Helps account for unexpected delays and procrastination." />
                      </label>
                      <Input
                        id="procrastinationBuffer"
                        type="number"
                        min="0"
                        max="0.5"
                        step="0.1"
                        value={studyPreferences.procrastinationBuffer}
                        onChange={(e) => {
                          const value = Math.max(0, Math.min(0.5, parseFloat(e.target.value) || 0));
                          setStudyPreferences({ ...studyPreferences, procrastinationBuffer: value });
                        }}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Advanced Options */}
                <div id="settings-study-advanced" className="bg-base-800/30 p-4 rounded-lg scroll-mt-32 lg:scroll-mt-20">
                  <h3 className="text-md font-semibold text-content-primary mb-3">Advanced Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'weekendStudy', label: 'Allow weekend study sessions', desc: 'Schedule tasks on weekends', default: true },
                      { key: 'preferMorningStudy', label: 'Prefer morning study', desc: 'Use peak cognitive hours (8-11 AM)', default: true, help: 'Research shows most people have better focus and memory retention in the morning hours.' },
                      { key: 'difficultTasksInMorning', label: 'Schedule hard tasks in morning', desc: 'Use peak cognitive performance', default: true, help: 'Places challenging material when your brain is most alert and capable of complex thinking.' },
                      { key: 'avoidPostLunchDip', label: 'Avoid post-lunch dip', desc: 'Skip 1-3 PM for difficult tasks', default: true, help: 'Most people experience reduced alertness after lunch. Schedules easier tasks during this time.' }
                    ].map(({ key, label, desc, default: isDefault, help }) => (
                      <div key={key} className="flex items-start p-2 rounded-lg hover:bg-base-750/30 transition-colors">
                        <input
                          type="checkbox"
                          id={key}
                          checked={studyPreferences[key] !== undefined ? studyPreferences[key] : isDefault}
                          onChange={(e) => setStudyPreferences({ ...studyPreferences, [key]: e.target.checked })}
                          className="h-4 w-4 mt-0.5 text-content-primary bg-base-800 border-border-strong rounded focus:ring-content-muted focus:ring-2 flex-shrink-0"
                        />
                        <div className="ml-3 flex-1">
                          <div className="flex items-center gap-2">
                            <label htmlFor={key} className="block text-sm text-content-secondary cursor-pointer font-medium">
                              {label}
                            </label>
                            {help && <HelpTooltip content={help} />}
                          </div>
                          <span className="text-xs text-content-muted">{desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Revert to Defaults Button */}
              <div className="flex justify-end pt-4 border-t border-border-strong">
                <Button
                  onClick={handleRevertToDefaults}
                  variant="outline"
                  className="text-content-secondary border-border-strong hover:bg-base-800/50 hover:text-content-primary"
                >
                  Revert to Defaults
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div id="settings-schoology" className="mt-6 sm:mt-8 scroll-mt-32 lg:scroll-mt-20">
          <SchoologyIntegration />
        </div>

        <div className="mt-6 sm:mt-8">
          <Card id="settings-blackout" className="bg-base-850 border-border scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">Blackout Schedule</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <p className="text-sm text-content-muted mb-4">
                Set times when you are unavailable to study. The scheduler will not create tasks during these times.
                Use the quick add templates below to easily add common time blocks like sleep time, school hours, or work hours.
              </p>
              <BlackoutScheduleManager blackoutDates={blackoutDates} setBlackoutDates={setBlackoutDates} />
            </CardContent>
          </Card>
        </div>

        {/* Account Security */}
        <div className="mt-6 sm:mt-8">
          <Card id="settings-account" className="bg-base-850 border-border scroll-mt-32 lg:scroll-mt-20">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-content-primary text-lg sm:text-xl">Account Security</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              {accountMessage.text && (
                <div className={`p-3 rounded-md mb-4 border ${
                  accountMessage.type === 'success'
                    ? 'bg-success-900 border-success-500/30 text-success-400'
                    : 'bg-error-900 border-error-500/30 text-error-400'
                }`}>
                  <p className="text-sm">{accountMessage.text}</p>
                </div>
              )}

              {/* Email and whether it's verified. Same actions as VerifyEmailBanner,
                  here for anyone who dismissed the banner. */}
              <div className="bg-base-800/30 p-4 rounded-lg mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="text-sm text-content-secondary min-w-0 break-all">
                  Email: <span className="font-medium text-content-primary">{user?.email}</span>
                </p>
                {user?.emailVerified ? (
                  <span className="text-xs font-medium text-success-400">Verified</span>
                ) : (
                  <>
                    <span className="text-xs font-medium text-warning-400">Not verified</span>
                    <div className="flex gap-3 text-sm">
                      <button
                        type="button"
                        disabled={accountLoading}
                        className="font-medium text-content-primary underline underline-offset-2 disabled:opacity-50"
                        onClick={async () => {
                          setAccountLoading(true);
                          try {
                            await sendVerificationEmail();
                            setAccountMessage({ text: `Verification link sent to ${user?.email}. Check spam too.`, type: 'success' });
                          } catch (err) {
                            setAccountMessage({ text: err.message, type: 'error' });
                          } finally {
                            setAccountLoading(false);
                          }
                        }}
                      >
                        Send verification link
                      </button>
                      <button
                        type="button"
                        disabled={accountLoading}
                        className="font-medium text-content-primary underline underline-offset-2 disabled:opacity-50"
                        onClick={async () => {
                          setAccountLoading(true);
                          try {
                            const ok = await refreshEmailVerified();
                            setAccountMessage(ok
                              ? { text: 'Email verified.', type: 'success' }
                              : { text: 'Not verified yet. Open the link in the email first.', type: 'error' });
                          } catch (err) {
                            setAccountMessage({ text: err.message, type: 'error' });
                          } finally {
                            setAccountLoading(false);
                          }
                        }}
                      >
                        I've verified
                      </button>
                    </div>
                  </>
                )}
              </div>

              {isGoogleOnly ? (
                <div className="bg-base-800/30 p-4 rounded-lg">
                  <p className="text-sm text-content-secondary mb-1">
                    Signed in with <span className="font-medium text-content-primary">Google</span>
                  </p>
                  <p className="text-xs text-content-muted">
                    Your password and email are managed by your Google account. To change them, visit your{' '}
                    <a href="https://myaccount.google.com/security" target="_blank" rel="noopener noreferrer"
                      className="text-content-muted underline hover:text-content-primary transition-colors">
                      Google Account settings
                    </a>.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Change Password */}
                  {hasPasswordProvider && (
                    <div className="bg-base-800/30 p-4 rounded-lg">
                      <h3 className="text-md font-semibold text-content-primary mb-3">Change Password</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm text-content-secondary mb-1 block">Current Password</label>
                          <ValidatedInput
                            type="password"
                            value={accountForm.currentPassword}
                            onChange={(e) => setAccountForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                            placeholder="Enter current password"
                            valid={accountForm.currentPassword.length >= 6}
                          />
                        </div>
                        <div>
                          <label className="text-sm text-content-secondary mb-1 block">New Password</label>
                          <ValidatedInput
                            type="password"
                            value={accountForm.newPassword}
                            onChange={(e) => setAccountForm(prev => ({ ...prev, newPassword: e.target.value }))}
                            placeholder="Enter new password (min 6 characters)"
                            error={accountForm.newPassword && accountForm.newPassword.length < 6 ? 'Must be at least 6 characters' : undefined}
                            valid={accountForm.newPassword.length >= 6}
                          />
                        </div>
                        <div>
                          <label className="text-sm text-content-secondary mb-1 block">Confirm New Password</label>
                          <ValidatedInput
                            type="password"
                            value={accountForm.confirmPassword}
                            onChange={(e) => setAccountForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                            placeholder="Confirm new password"
                            error={accountForm.confirmPassword && accountForm.confirmPassword !== accountForm.newPassword ? 'Passwords do not match' : undefined}
                            valid={accountForm.confirmPassword.length >= 6 && accountForm.confirmPassword === accountForm.newPassword}
                          />
                        </div>
                        <Button
                          variant="outline"
                          disabled={accountLoading || !accountForm.currentPassword || !accountForm.newPassword}
                          onClick={async () => {
                            if (accountForm.newPassword.length < 6) {
                              setAccountMessage({ text: 'Password must be at least 6 characters.', type: 'error' });
                              return;
                            }
                            if (accountForm.newPassword !== accountForm.confirmPassword) {
                              setAccountMessage({ text: 'New passwords do not match.', type: 'error' });
                              return;
                            }
                            setAccountLoading(true);
                            setAccountMessage({ text: '', type: '' });
                            try {
                              await changePassword(accountForm.currentPassword, accountForm.newPassword);
                              setAccountMessage({ text: 'Password changed successfully.', type: 'success' });
                              setAccountForm(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
                            } catch (err) {
                              setAccountMessage({ text: err.message, type: 'error' });
                            } finally {
                              setAccountLoading(false);
                            }
                          }}
                        >
                          {accountLoading ? 'Updating...' : 'Update Password'}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Change Email */}
                  {hasPasswordProvider && (
                    <div className="bg-base-800/30 p-4 rounded-lg">
                      <h3 className="text-md font-semibold text-content-primary mb-3">Change Email</h3>
                      <p className="text-xs text-content-muted mb-3">Current email: {user?.email}</p>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm text-content-secondary mb-1 block">Current Password</label>
                          <Input
                            type="password"
                            value={accountForm.currentPassword}
                            onChange={(e) => setAccountForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                            placeholder="Enter current password"
                          />
                        </div>
                        <div>
                          <label className="text-sm text-content-secondary mb-1 block">New Email</label>
                          <Input
                            type="email"
                            value={accountForm.newEmail}
                            onChange={(e) => setAccountForm(prev => ({ ...prev, newEmail: e.target.value }))}
                            placeholder="Enter new email address"
                          />
                        </div>
                        <Button
                          variant="outline"
                          disabled={accountLoading || !accountForm.currentPassword || !accountForm.newEmail}
                          onClick={async () => {
                            setAccountLoading(true);
                            setAccountMessage({ text: '', type: '' });
                            try {
                              await changeEmail(accountForm.currentPassword, accountForm.newEmail);
                              setAccountMessage({ text: 'Email updated successfully.', type: 'success' });
                              setAccountForm(prev => ({ ...prev, currentPassword: '', newEmail: '' }));
                            } catch (err) {
                              setAccountMessage({ text: err.message, type: 'error' });
                            } finally {
                              setAccountLoading(false);
                            }
                          }}
                        >
                          {accountLoading ? 'Updating...' : 'Update Email'}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Auto-save indicator */}
        <div className="mt-6 sm:mt-8 flex justify-center sm:justify-end items-center lg:hidden">
          <div className="text-sm text-content-muted flex items-center gap-2">
            <span className="w-2 h-2 bg-success-500 rounded-full"></span>
            Settings auto-save when changed
          </div>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
