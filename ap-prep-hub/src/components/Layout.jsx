import React, { useState, useEffect, useLayoutEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { overlayVariants, modalVariants } from '../utils/animations';
import { Brain, Calendar, Settings, LogOut, Award, Shield, X, MessageSquare, Bug, FileQuestion, ClipboardCheck, Star, Code2, Sun, Moon, Lock, LogIn, FileText, Info } from 'lucide-react';
import { Button, Avatar, AvatarFallback, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from './ui/UIComponents';
import { useAuth } from '../contexts/AuthContext';
import { createPageUrl, cn, avatarColor } from '../utils/helpers';
import { startLoadPolling } from '../services/aiLoad';
import ApexScholarLogo from './ui/ApexScholarLogo';
import CommandPalette, { CommandPaletteTrigger } from './ui/CommandPalette';
import PuterAuthPrompt from './auth/PuterAuthPrompt';
import { isAdmin } from '../constants/admins';
import { useTheme } from '../contexts/ThemeContext';
import VerifyEmailBanner from './VerifyEmailBanner';

// Modals, not first paint. Each of these pulled firebase/firestore into the
// eager bundle just by being imported at module scope.
const OnboardingWalkthrough = lazy(() => import('./OnboardingWalkthrough'));
const ReviewModal = lazy(() => import('./ReviewModal'));
const DeveloperSettings = lazy(() => import('./DeveloperSettings'));
const BugReportModal = lazy(() => import('./BugReportModal'));
const FeedbackModal = lazy(() => import('./FeedbackModal'));

// 4 destinations, shared by the top bar and the phone's bottom bar. Apple's HIG
// collapses iPhone tab bars past 5 and Material Design specifies 3-5, so
// tests, cards and review live under Practice, and Settings in the avatar menu.
const TABS = [
    { page: 'AITutors', label: 'Tutors', name: 'AI Tutors', Icon: Brain },
    { page: 'Practice', label: 'Practice', Icon: FileQuestion, locked: true },
    { page: 'Grader', label: 'Grader', Icon: ClipboardCheck, locked: true },
    { page: 'SmartScheduler', label: 'Schedule', name: 'Smart Scheduler', Icon: Calendar, locked: true },
];
// Fetch the other tabs' code once the page is quiet, so the first visit to each
// doesn't flash a skeleton. A failure is fine: the tab loads it when opened.
const preloadTabs = () => {
    if (navigator.connection?.saveData) return;
    [() => import('../pages/AITutors'), () => import('../pages/Practice'), () => import('../pages/Grader'), () => import('../pages/SmartScheduler')]
        .forEach((load) => load().catch(() => {}));
};

// The other pages' code starts loading when a link to them is pointed at or
// touched, a few hundred ms before the click lands. (Until a page's code is in,
// the old page stays up, so an uncached click looked like it did nothing.)
const PAGES = {
    study: () => import('../pages/StudyIndex'),
    'practice-tests': () => import('../pages/PracticeTests'),
    flashcards: () => import('../pages/Flashcards'),
    diagnostics: () => import('../pages/Diagnostics'),
    review: () => import('../pages/Review'),
    progress: () => import('../pages/Progress'),
    classes: () => import('../pages/Classes'),
    settings: () => import('../pages/Settings'),
    'ap-score-calculator': () => import('../pages/ScoreCalculator'),
};
const preloadLink = (e) => {
    const path = e.target.closest?.('a[href^="/"]')?.pathname.split('/');
    if (!path) return;
    (path[1] === 'study' && path[3] ? () => import('../pages/StudyPack') : PAGES[path[1]])?.().catch(() => {});
};

/** The line under (or over) the open tab. One line per bar, so it slides to the new tab. */
function TabLine({ active, className, barClassName = 'w-full' }) {
    const ref = useRef(null);
    const [box, setBox] = useState(null);
    useLayoutEffect(() => {
        const bar = ref.current.parentElement;
        const place = () => {
            const tab = bar.querySelector('[aria-current="page"]');
            setBox(tab && tab.offsetWidth ? { width: tab.offsetWidth, transform: `translateX(${tab.offsetLeft}px)` } : null);
        };
        place();
        if (typeof ResizeObserver === 'undefined') return undefined;
        const ro = new ResizeObserver(place); // the width changes with the window and when fonts load
        ro.observe(bar);
        return () => ro.disconnect();
    }, [active]);
    return (
        <span ref={ref} aria-hidden="true" className={cn('absolute left-0 h-0.5 pointer-events-none', className)}>
            {box && <span className="block h-full transition-[transform,width] duration-300 ease-out" style={box}><span className={cn('block h-full mx-auto bg-content-primary', barClassName)} /></span>}
        </span>
    );
}

export function Layout({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isGuest, logout } = useAuth();
    const [showCreditsModal, setShowCreditsModal] = useState(false);
    const [showFeedbackModal, setShowFeedbackModal] = useState(false);
    const [showBugModal, setShowBugModal] = useState(false);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [showDevSettings, setShowDevSettings] = useState(false);
    const { toggleTheme, isDark } = useTheme();
    const isActiveTab = (pageName) => location.pathname.startsWith(createPageUrl(pageName));
    // The Practice tab owns its three child destinations, so it stays lit while
    // the user is inside any of them.
    const isPracticeTab = ['Practice', 'PracticeTests', 'Flashcards', 'Review'].some(isActiveTab)
        || location.pathname.startsWith('/study');
    const isTabActive = (page) => (page === 'Practice' ? isPracticeTab : isActiveTab(page));
    const activeTab = TABS.find(({ page }) => isTabActive(page))?.page;
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => startLoadPolling(), []);
    useEffect(() => {
        // Guests get a sign-in card on the locked tabs, not these pages.
        if (!user || isGuest || process.env.NODE_ENV === 'test') return undefined;
        const t = setTimeout(preloadTabs, 2500);
        return () => clearTimeout(t);
    }, [user, isGuest]);
    useEffect(() => {
        document.addEventListener('pointerover', preloadLink, { passive: true }); // a touch fires it too
        document.addEventListener('focusin', preloadLink);
        return () => { document.removeEventListener('pointerover', preloadLink); document.removeEventListener('focusin', preloadLink); };
    }, []);
    // Escape closes the Credits dialog, like every other dialog in the app.
    useEffect(() => {
        if (!showCreditsModal) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') setShowCreditsModal(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [showCreditsModal]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="min-h-screen bg-base-950 text-content-primary">
            {/* Skip to main content link for keyboard/screen reader users */}
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:bg-base-800 focus:text-content-primary focus:rounded-md focus:border focus:border-border-strong">
                Skip to main content
            </a>
            <header className={`sticky top-0 z-50 border-b border-border transition-all duration-200 ${scrolled ? 'bg-base-900/98 backdrop-blur-md shadow-subtle' : 'bg-base-900/95 backdrop-blur-sm'}`}>
                <div className="max-w-screen-xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className={`flex items-center justify-between transition-all duration-200 ${scrolled ? 'h-12 sm:h-14' : 'h-14 sm:h-16'}`}>
                                                <Link
                                                        to="/"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            navigate('/');
                                                        }}
                                                        className="flex items-center space-x-2 group"
                                                        aria-label="Apex Scholar home"
                                                >
                            <div className="p-1 rounded-md group-hover:opacity-80 transition-opacity duration-150">
                                <ApexScholarLogo
                                    className="w-7 h-7 sm:w-8 sm:h-8"
                                />
                            </div>
                            {/* Logo only from md to lg: the four tabs need the room on a tablet. */}
                            <span className="text-base sm:text-lg font-display font-semibold text-content-primary truncate max-w-[120px] sm:max-w-none md:hidden lg:inline">Apex Scholar</span>
                        </Link>
                        
                        {/* Mobile-optimized navigation */}
                        <nav aria-label="Main navigation" className="relative hidden md:flex space-x-0.5 sm:space-x-1 md:space-x-1.5 lg:space-x-2">
                            {/* Practice covers tests, cards and review: they are one job,
                                and three tabs pushed the bar to 7 (HIG/Material cap at 5). */}
                            {TABS.map(({ page, label, name, Icon, locked }) => {
                                const active = page === activeTab;
                                return (
                                <Link
                                    key={page}
                                    to={createPageUrl(page)}
                                    aria-label={name || label}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "relative px-2 sm:px-2.5 lg:px-4 py-1.5 sm:py-2 flex items-center space-x-1 md:space-x-1.5 font-medium transition-colors duration-300 text-xs sm:text-sm",
                                        active ? "text-content-primary" : "text-content-muted hover:text-content-primary"
                                    )}
                                >
                                    <Icon strokeWidth={1.5} size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
                                    <span className="hidden md:inline">{label}</span>
                                    {isGuest && locked && <Lock strokeWidth={1.5} size={11} className="ml-0.5 flex-shrink-0 opacity-50" />}
                                </Link>
                                );
                            })}
                            <TabLine active={activeTab} className="bottom-0 !m-0" />
                        </nav>
                        
                        <div className="flex items-center space-x-1 sm:space-x-2">
                            <CommandPaletteTrigger />
                            <button
                                onClick={toggleTheme}
                                className="p-1.5 sm:p-2 rounded-lg text-content-muted hover:text-content-primary hover:bg-base-850 transition-all duration-200"
                                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            >
                                {isDark ? <Sun strokeWidth={1.5} size={16} className="sm:w-[18px] sm:h-[18px]" /> : <Moon strokeWidth={1.5} size={16} className="sm:w-[18px] sm:h-[18px]" />}
                            </button>
                            {!user ? (
                                <>
                                {/* Guests had no way to send feedback: the form was only in the account menu. */}
                                <button
                                    type="button"
                                    onClick={() => setShowFeedbackModal(true)}
                                    className="p-2 rounded-lg text-content-secondary hover:text-content-primary hover:bg-base-850 transition-colors"
                                    aria-label="Send feedback"
                                    title="Send feedback"
                                >
                                    <MessageSquare strokeWidth={1.5} size={16} className="sm:w-[18px] sm:h-[18px]" />
                                </button>
                                <Button
                                    onClick={() => navigate('/login', { state: { from: location } })}
                                    className="h-8 sm:h-9 px-3 sm:px-4 text-xs sm:text-sm whitespace-nowrap shrink-0"
                                >
                                    <LogIn strokeWidth={1.5} size={14} className="mr-1.5" />
                                    Sign in
                                </Button>
                                </>
                            ) : (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" aria-label="Account menu" className="flex items-center space-x-1 sm:space-x-2 p-0.5 sm:p-1 rounded-full hover:bg-base-850 transition-all duration-200">
                                        <Avatar className="w-7 h-7 sm:w-8 sm:h-8 ring-2 ring-border-strong">
                                            <AvatarFallback
                                                className="text-black font-semibold text-sm"
                                                style={{ background: avatarColor(user?.avatarGradient) }}
                                            >
                                                {/* Blank until the profile loads, so it doesn't flash the email's initial first. */}
                                                {(user?.displayName?.[0] || (user?.profileLoaded ? user?.fullName?.[0] || user?.email?.[0] || 'U' : '')).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-40 sm:w-48 bg-base-850 border-border">
                                    <DropdownMenuItem onSelect={() => navigate(createPageUrl('Settings'))} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <Settings strokeWidth={1.5} size={14} className="mr-2"/>Settings
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => setShowFeedbackModal(true)} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <MessageSquare strokeWidth={1.5} size={14} className="mr-2"/>Feedback
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => setShowBugModal(true)} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <Bug strokeWidth={1.5} size={14} className="mr-2"/>Report bug
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => setShowCreditsModal(true)} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <Award strokeWidth={1.5} size={14} className="mr-2"/>Credits
                                    </DropdownMenuItem>
                                    {/* Real pages in new tabs, so each has its own
                                        shareable link and the user doesn't lose
                                        their place in the app. */}
                                    <DropdownMenuItem onSelect={() => window.open(createPageUrl('About'), '_blank', 'noopener,noreferrer')} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <Info strokeWidth={1.5} size={14} className="mr-2"/>About
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => window.open(createPageUrl('Privacy'), '_blank', 'noopener,noreferrer')} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <Shield strokeWidth={1.5} size={14} className="mr-2"/>Privacy Policy
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => window.open(createPageUrl('Terms'), '_blank', 'noopener,noreferrer')} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <FileText strokeWidth={1.5} size={14} className="mr-2"/>Terms of Service
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => setShowReviewModal(true)} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                        <Star strokeWidth={1.5} size={14} className="mr-2"/>Rate Us
                                    </DropdownMenuItem>
                                    {isAdmin(user?.uid) && (
                                        <DropdownMenuItem onSelect={() => setShowDevSettings(true)} className="flex items-center text-content-primary hover:bg-base-800 hover:text-content-primary">
                                            <Code2 strokeWidth={1.5} size={14} className="mr-2"/>Developer Settings
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem onSelect={logout} className="flex items-center text-error-400 hover:text-error-300 hover:bg-base-800">
                                        <LogOut strokeWidth={1.5} size={14} className="mr-2"/>Log Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            )}
                        </div>
                    </div>
                </div>
            </header>
            <VerifyEmailBanner />
            <main id="main-content" className="relative pb-16 md:pb-0">{children}</main>

            {/* Mobile Bottom Tab Bar */}
            <nav aria-label="Mobile navigation" className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-base-900/95 backdrop-blur-md border-t border-border">
                <div className="relative flex items-stretch justify-around">
                    {TABS.map(({ page, label, Icon, locked }) => {
                        const active = page === activeTab;
                        return (
                        <Link
                            key={page}
                            to={createPageUrl(page)}
                            aria-label={label}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                                'relative flex flex-col items-center justify-center gap-0.5 py-2 px-1 flex-1 transition-colors duration-300',
                                active ? 'text-content-primary' : 'text-content-muted'
                            )}
                        >
                            <span className="relative">
                                <Icon strokeWidth={1.5} size={16} />
                                {isGuest && locked && (
                                    <Lock strokeWidth={2} size={9} className="absolute -top-1 -right-1.5 text-content-muted" />
                                )}
                            </span>
                            <span className="text-[11px] leading-tight">{label}</span>
                        </Link>
                        );
                    })}
                    <TabLine active={activeTab} className="top-0" barClassName="w-10 rounded-full" />
                </div>
            </nav>

            {showFeedbackModal && (
                <Suspense fallback={null}>
                    <FeedbackModal
                        user={user}
                        page={location.pathname}
                        onClose={() => setShowFeedbackModal(false)}
                        onReportBug={() => { setShowFeedbackModal(false); setShowBugModal(true); }}
                    />
                </Suspense>
            )}

            <AnimatePresence>
            {showBugModal && (
                <Suspense fallback={null}>
                    <BugReportModal user={user} page={location.pathname} onClose={() => setShowBugModal(false)} />
                </Suspense>
            )}
            </AnimatePresence>

            {/* Credits Modal */}
            <AnimatePresence>
            {showCreditsModal && (
                <motion.div variants={overlayVariants} initial="hidden" animate="visible" exit="exit" className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setShowCreditsModal(false)}>
                    <motion.div variants={modalVariants} initial="hidden" animate="visible" exit="exit" role="dialog" aria-modal="true" aria-labelledby="credits-title" onClick={(e) => e.stopPropagation()} className="bg-base-850 rounded-md p-6 max-w-md w-full border border-border shadow-floating">
                        <div className="flex items-center justify-between mb-4">
                            <h2 id="credits-title" className="text-base font-display font-semibold text-content-primary">
                                Credits
                            </h2>
                            <button
                                type="button"
                                autoFocus
                                aria-label="Close"
                                onClick={() => setShowCreditsModal(false)}
                                className="text-content-muted hover:text-content-primary transition-colors"
                            >
                                <X strokeWidth={1.5} className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-semibold text-content-primary mb-2">Creators & Developers:</h3>
                                <ul className="space-y-1 text-content-secondary">
                                    <li>• Anvith Pothula</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>

            {/* The Privacy Policy modal that lived here is gone — it is now a
                real page at /privacy (see pages/Legal.jsx), alongside /terms. */}

            {/* Review Modal — lazy, so null fallback (nothing should flash) */}
            {showReviewModal && (
                <Suspense fallback={null}>
                    <ReviewModal onClose={() => setShowReviewModal(false)} />
                </Suspense>
            )}

            {/* Developer Settings Modal */}
            {showDevSettings && (
                <Suspense fallback={null}>
                    <DeveloperSettings onClose={() => setShowDevSettings(false)} />
                </Suspense>
            )}

            {/* Puter AI auth prompt — shown once after login if not yet connected */}
            <PuterAuthPrompt />

            {/* Onboarding walkthrough — signed-in users only (it writes
                completion state to Firestore and tours member-only pages) */}
            {/* Not on Settings: someone who followed a link there came to change
                a setting. It opens on the next page they visit. */}
            {user && !location.pathname.startsWith(createPageUrl('Settings')) && (
                <Suspense fallback={null}>
                    <OnboardingWalkthrough />
                </Suspense>
            )}

            {/* Global command palette (Cmd+K) */}
            <CommandPalette />
        </div>
    );
}
