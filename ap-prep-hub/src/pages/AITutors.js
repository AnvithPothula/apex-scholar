import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReplyFeedback from '../components/tutors/ReplyFeedback';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Send,
  Bot,
  User,
  BookOpen,
  ChevronLeft,
  TrendingUp,
  Plus,
  Paperclip,
  MoreVertical,
  Edit3,
  Trash2,
  Check,
  Copy,
  X,
  FileText,
  Image,
  // Subject-specific icons
  Beaker,
  Calculator,
  Code,
  Palette,
  Globe,
  Users,
  Landmark,
  Languages,
  Music,
  Atom,
  Brain,
  TrendingUp as Economics,
  BarChart3,
  Brush,
  Microscope,
  Zap,
  Earth,
  Scale,
  MapPin,
  Scroll,
  PenTool,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Square,
} from 'lucide-react';
import { Card, CardContent, Button, Input } from '../components/ui/UIComponents';
import MCQSet, { loadPicks } from '../components/tutors/MCQSet.jsx';
import RetryCountdown from '../components/tutors/RetryCountdown';
import TutorEmptyState from '../components/tutors/TutorEmptyState.jsx';
import { stoppedError } from '../services/ai/answerStream';
import CalculatorPad from '../components/tools/CalculatorPad.jsx';
import { cedSearch } from '../services/cedSearch';
import { extractPdfTextFromBase64 } from '../services/pdfUtils';
import SubjectSelector from '../components/tutors/SubjectSelector.jsx';
import MarkdownRenderer from '../components/LazyMarkdown.jsx';
import ModelSelector, { getDefaultModel, saveSelectedModel, getModelLabel } from '../components/ui/ModelSelector.jsx';
import { scoringBriefFor, dropStrayScoreBlock } from '../utils/apScore';
import { dragWidth, releaseSidebar, SIDEBAR_MIN, SIDEBAR_DEFAULT, SIDEBAR_HIDE_AT } from '../utils/sidebarDrag';
import { apexSiteBrief } from '../constants/apexFeatures';
import { languageDirective } from '../constants/languageDirective';
import { getScoreModel } from '../constants/apScoreModels';
import { subjectSlug, shortSubjectName, subjectName as officialName, subjectBlurb } from '../constants/subjects';
import { getCurriculumData, getSubjectName, resolveSubjectKey } from '../constants/comprehensiveCurriculum';
import {
  collection,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  getDoc,
  getDocs
} from 'firebase/firestore';
import { db } from '../config/firestore';
import {
  isGuestConversationId,
  subjectFromGuestId,
  guestConversationId,
  ensureGuestConversation,
  getGuestMessages,
  appendGuestMessage,
  clearGuestConversation,
} from '../services/guestStore';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useConfirm } from '../contexts/ConfirmContext';
import geminiService, { RateLimitError } from '../services/geminiService';
import { promptBudget, briefCurriculum, textsBrief } from '../services/promptBudget';
import { mcqCount, parseMcqArray, splitMcqReply, wantsNewQuestions } from '../services/ai/mcqGenerator';
import { fileParts, historyContents } from '../services/tutorHistory';
import errorLogger from '../utils/errorLogger';
import { widgetDirective, WALKTHROUGH_DIRECTIVE } from '../services/tutorWidgets';
import aiUsageLimiter from '../services/aiUsageLimiter';
import useAiUsage from '../hooks/useAiUsage';
import useDocumentMeta from '../hooks/useDocumentMeta';
import NotFound from './NotFound';
import { canonicalFor, tutorTitle, tutorDescription, INDEX_ROBOTS } from '../utils/pageMeta';
import { requiredMaterialsFor } from '../constants/requiredMaterials';
import { cedExclusionsFor } from '../constants/cedExclusions';
import { titleFromMessage, isDefaultName, chatPreview, lastMessageFor, streamingView, suggestSubject } from '../utils/chatText';
import { MCQ_RULES } from '../services/questionBank';

// A new chat that exists only on screen. It is saved (and named after the first
// question) when the first message is sent, so opening the tutor or pressing
// "New conversation" no longer leaves empty "Session N" threads behind.
const DRAFT_CONVERSATION = 'draft';
const NO_FILES = [];
// The chat's options menu as it opens: the last chat's was below the visible
// part of the list, and the keyboard stayed on the button.
const revealMenu = (el) => {
  el?.scrollIntoView({ block: 'nearest' });
  el?.querySelector('button')?.focus({ preventScroll: true });
};
// Old threads were seeded with a canned greeting message; it is no longer shown.
const isWelcome = (m) => /_welcome$/.test(String(m?.id || ''));

/**
 * Tutor answer modes.
 *
 * Previously four bare strings inline in the JSX plus a second copy in the
 * Cmd+1..4 shortcut map — two lists that could drift, and nothing told the
 * student what a mode did or that the shortcuts existed at all.
 */
const TUTOR_MODES = [
  { id: 'Explain', label: 'Explain', short: 'Explain', hint: 'Teach the concept step by step' },
  { id: 'Practice MCQ', label: 'Practice MCQ', short: 'MCQ', hint: 'Generate 10 exam-style multiple choice questions (or ask for a number)' },
  { id: 'Walkthrough', label: 'Walkthrough', short: 'Walkthrough', hint: 'Work through one problem line by line' },
  { id: 'Summarize Attachment', label: 'Summarize Attachment', short: 'Summarize', hint: 'Condense the file you attached', requiresAttachment: true },
];

// Mac shows the command glyph, everything else Ctrl. A tooltip promising
// "Ctrl+1" on a Mac is worse than no tooltip.
const metaKeyLabel = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '')
  ? '\u2318'
  : 'Ctrl+';

// Default conversation names start with the course ("AP United States History
// - Session 3", older ones with older names). The list is narrow, so it shows
// the course's fixed short form.
const conversationLabel = (name) => {
  const m = /^(.+?) - (Session \d+|Guest session)$/.exec(name || '');
  return m ? `${shortSubjectName(m[1])} - ${m[2]}` : (name || 'Conversation');
};

const AITutors = () => {
  const { subject: urlSubject } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, isGuest } = useAuth();
  const { toast } = useToast();
  const confirm = useConfirm();
  // Canonical key from the start: seeding with a raw display name ("AP
  // Biology") loaded that name's separate conversation list before the URL
  // redirect below could correct it.
  const [selectedSubject, setSelectedSubject] = useState(
    () => (urlSubject ? resolveSubjectKey(urlSubject) : null)
  );
  // Each subject's tutor page is titled with the course's official name.
  useDocumentMeta({
    // Same builders as the prerendered head, so the two never disagree.
    title: selectedSubject ? tutorTitle(officialName(getSubjectName(selectedSubject)), shortSubjectName(getSubjectName(selectedSubject))) : undefined,
    description: selectedSubject ? tutorDescription(officialName(getSubjectName(selectedSubject)), subjectBlurb(selectedSubject)) : undefined,
    canonical: selectedSubject ? canonicalFor(`/ai-tutors/${subjectSlug(selectedSubject) || selectedSubject}`) : undefined,
    robots: selectedSubject ? INDEX_ROBOTS : undefined,
  });
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  // Which conversation `messages` belongs to. When the active chat changes
  // there is one render where `messages` still holds the OLD thread; gating on
  // this keeps that thread off screen (it used to linger for seconds playing
  // exit animations) and out of the AI's conversation history.
  const [messagesOwner, setMessagesOwner] = useState(null);
  // What is typed and attached but not sent, per chat, so it doesn't follow the
  // student into another one: { [conversationId]: { text, files } }.
  const [composers, setComposers] = useState({});
  const composerKey = activeConversationId || DRAFT_CONVERSATION;
  const { text: currentMessage = '', files: uploadedFiles = NO_FILES } = composers[composerKey] || {};
  const setCurrentMessage = (text, key = composerKey) =>
    setComposers((c) => ({ ...c, [key]: { ...c[key], text } }));
  const setUploadedFiles = (next, key = composerKey) =>
    setComposers((c) => ({ ...c, [key]: { ...c[key], files: typeof next === 'function' ? next(c[key]?.files || NO_FILES) : next } }));
  // Files sent this visit, by id, with their data (saved messages keep only the
  // name), so a follow-up can send the file again.
  const sentFilesRef = useRef(new Map());
  const sendingRef = useRef(false); // a double click must not send twice
  // Answers being written, per chat: { [conversationId]: { mode, text } }. One
  // chat waiting for its answer must not lock the others.
  const [replies, setReplies] = useState({});
  const streaming = replies[composerKey] || null;
  const isTyping = Boolean(streaming);
  const stopRefs = useRef(new Map()); // conversationId -> AbortController
  const isTypingRef = useRef(false);
  isTypingRef.current = isTyping;
  const activeIdRef = useRef(null);
  activeIdRef.current = activeConversationId;
  const [editingConversationId, setEditingConversationId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [showConversationMenu, setShowConversationMenu] = useState(null);
  // >0 while FileReader is still working. Sending mid-read dropped the attachment.
  const [filesProcessing, setFilesProcessing] = useState(0);
  const [selectedMode, setSelectedMode] = useState('Explain'); // 'Explain' | 'Practice MCQ' | 'Walkthrough' | 'Summarize Attachment'
  const [checkMySteps, setCheckMySteps] = useState(false);
  const [selectedModel, setSelectedModel] = useState(getDefaultModel);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  // Desktop: the conversations list can be hidden so the chat uses the width.
  const [sidebarHidden, setSidebarHidden] = useState(() => {
    try { return localStorage.getItem('apex.tutorSidebarHidden') === '1'; } catch { return false; }
  });
  const setHidden = (hidden) => {
    setSidebarHidden(hidden);
    try { localStorage.setItem('apex.tutorSidebarHidden', hidden ? '1' : '0'); } catch { /* private mode */ }
  };
  const toggleSidebar = () => setHidden(!sidebarHidden);
  // Its width is the student's, set by dragging the right edge (desktop and
  // phone). Dragged narrow enough, it closes.
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    try {
      const w = Number(localStorage.getItem('apex.tutorSidebarWidth'));
      return w >= SIDEBAR_MIN && w <= 720 ? w : SIDEBAR_DEFAULT;
    } catch { return SIDEBAR_DEFAULT; }
  });
  const [liveWidth, setLiveWidth] = useState(null); // only while dragging
  const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;
  const sidebarMax = () => Math.min(560, Math.round(window.innerWidth * (isDesktop() ? 0.45 : 0.9)));
  const closeSidebar = () => (isDesktop() ? setHidden(true) : setShowMobileSidebar(false));
  const keepWidth = (w) => {
    setSidebarWidth(w);
    try { localStorage.setItem('apex.tutorSidebarWidth', String(w)); } catch { /* private mode */ }
  };
  const startSidebarDrag = (e) => {
    if (e.button > 0) return;
    e.preventDefault();
    const startX = e.clientX;
    const startW = e.currentTarget.parentElement.getBoundingClientRect().width;
    const max = sidebarMax();
    // Without this the drag paints a text selection across the chat.
    const { userSelect, cursor } = document.body.style;
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    const move = (ev) => setLiveWidth(dragWidth(startW, ev.clientX - startX, max));
    const end = (ev) => {
      document.body.style.userSelect = userSelect;
      document.body.style.cursor = cursor;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      setLiveWidth(null);
      const r = releaseSidebar(startW, (ev.clientX ?? startX) - startX, max);
      if (r.hide) closeSidebar(); else keepWidth(r.width);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };
  const nudgeSidebar = (e) => {
    const step = e.key === 'ArrowRight' ? 24 : e.key === 'ArrowLeft' ? -24 : 0;
    if (!step) return;
    e.preventDefault();
    const r = releaseSidebar(sidebarWidth, step, sidebarMax());
    if (r.hide || (step < 0 && sidebarWidth <= SIDEBAR_MIN)) closeSidebar(); else keepWidth(r.width);
  };
  const chatWidth = sidebarHidden ? 'max-w-6xl' : 'max-w-4xl';
  // Fast: the flash-lite models, about 2 s a reply. Thinking: the reasoning
  // -flash models, slower and scarcer (signed-in students only).
  const [thinking, setThinking] = useState(() => {
    try { return localStorage.getItem('apex.tutorThinking') === '1'; } catch { return false; }
  });
  const pickThinking = (on) => {
    setThinking(on);
    try { localStorage.setItem('apex.tutorThinking', on ? '1' : '0'); } catch { /* private mode */ }
  };
  const [isSwitchingSubjects, setIsSwitchingSubjects] = useState(false);
  const [course, setCourse] = useState(null);
  // Questions whose reply failed, per chat, for the inline "Try again".
  const [failedTurns, setFailedTurns] = useState({});
  const setFailedTurn = (convId, turn) => setFailedTurns((f) => ({ ...f, [convId]: turn }));
  // Live AI usage (% of the 5-hour and weekly limits), shared by every AI feature.
  const usage = useAiUsage();
  const usageGen = usage && !usage.bypassed ? usage.general : null;
  const usageBlock = usageGen && (usageGen.fiveHour.remaining <= 0 ? usageGen.fiveHour
    : usageGen.week.remaining <= 0 ? usageGen.week : null);
  const inputRef = useRef(null);
  // Which message currently shows "Copied" — resets on a timer so the button
  // doesn't stay stuck in the confirmed state.
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  // Bumping this re-attaches the messages listener after Firestore kills it (A30).
  const [messagesEpoch, setMessagesEpoch] = useState(0);
  const messagesRetryRef = useRef(0);
  // Same for the conversations list.
  const [listEpoch, setListEpoch] = useState(0);
  const listRetryRef = useRef(0);
  // Consecutive AI failures, so the retry countdown backs off across messages
  // instead of promising the same 60 seconds after the fifth 502 in a row.
  const aiFailureStreak = useRef(0);
  // Guards double-clicks on "New chat" — see handleNewConversation.
  // Removed diagnostics UI and state

  // One-shot prefill from a "Why was I wrong?" handoff (Review or test results).
  // Deliberately fills the composer instead of auto-sending: the student may want
  // to edit it, and auto-sending would spend an AI call they never asked for.
  //
  // Two steps on purpose. Setting currentMessage here does NOT work: the
  // URL-subject effect below calls handleSubjectSelect, which does
  // setCurrentMessage('') *after* an await, so it reliably clobbers anything set
  // during mount. So park it in a ref and apply it once a conversation exists —
  // which is also when the composer is mounted and can take focus.
  const pendingPrefillRef = useRef(null);
  useEffect(() => {
    const prefill = location.state?.prefill;
    if (!prefill) return;
    pendingPrefillRef.current = prefill;
    // Drop it from history so Back or a refresh doesn't refill the box.
    navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  useEffect(() => {
    if (!pendingPrefillRef.current || !activeConversationId) return;
    const prefill = pendingPrefillRef.current;
    pendingPrefillRef.current = null;
    setComposers((c) => ({ ...c, [activeConversationId]: { text: prefill } }));
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [activeConversationId]);

  // The course's units feed the starter cards on a blank chat.
  useEffect(() => {
    let cancelled = false;
    setCourse(null);
    if (selectedSubject) {
      getCurriculumData(selectedSubject).then((data) => { if (!cancelled) setCourse(data); });
    }
    return () => { cancelled = true; };
  }, [selectedSubject]);

  // Load messages for a specific conversation
  const loadConversationMessages = useCallback(async (conversationId, onDetach) => {
    // `onDetach` lets the caller re-attach: see the messages effect below.
    // Guest thread — read straight from localStorage, no Firestore listener.
    if (isGuestConversationId(conversationId)) {
      setMessages(getGuestMessages(subjectFromGuestId(conversationId)));
      setMessagesOwner(conversationId);
      return () => {};
    }
    try {
      console.log('Loading messages for conversation:', conversationId);
      const messagesRef = collection(db, 'conversations', conversationId, 'messages');
      const q = query(messagesRef, orderBy('timestamp', 'asc'));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const messagesList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate() || new Date()
        }));

        console.log('Messages loaded for conversation', conversationId, ':', messagesList.length, 'messages');
        setMessages(messagesList);
        setMessagesOwner(conversationId);
      }, (error) => {
        // A28/A30: Firestore TERMINATES a listener that errors. Previously this
        // branch only logged, so a transient permission-denied during an auth
        // token refresh killed the message stream for the rest of the session:
        // messages kept saving to Firestore and nothing ever rendered them.
        // The reply was there; the UI simply stopped listening. Recover.
        if (error.code === 'permission-denied') {
          errorLogger.debug('Messages listener detached (auth transition) — retrying', { error: error.message });
        } else {
          console.error('Error in messages listener:', error);
        }
        if (typeof onDetach === 'function') onDetach(error);
      });

      return unsubscribe;
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }, []);

  // Helper function to check if a conversation is empty (only has welcome message)
  const isConversationEmpty = useCallback(async (conversationId) => {
    try {
      const messagesRef = collection(db, 'conversations', conversationId, 'messages');
      const messagesSnapshot = await getDocs(messagesRef);
      
      // Count non-welcome messages (user messages and AI responses to user messages)
      const userMessages = messagesSnapshot.docs.filter(doc => {
        const data = doc.data();
        return data.type === 'user' || (data.type === 'ai' && !data.id?.includes('welcome'));
      });
      
      console.log(`Conversation ${conversationId} has ${userMessages.length} non-welcome messages`);
      
      // Extra safety: if conversation was just created (less than 5 seconds ago), don't consider it empty
      // Use single-doc getDoc (not a list query) so Firestore rules for owner-only reads apply correctly
      const conversationSnap = await getDoc(doc(db, 'conversations', conversationId));
      if (conversationSnap.exists()) {
        const conversationData = conversationSnap.data();
        const createdAt = conversationData.createdAt?.toDate();
        if (createdAt && (new Date() - createdAt) < 5000) {
          console.log(`Conversation ${conversationId} is too new to be considered empty`);
          return false;
        }
      }
      
      return userMessages.length === 0;
    } catch (error) {
      console.error('Error checking if conversation is empty:', error);
      return false; // If we can't check, assume it's not empty to be safe
    }
  }, []);

  // Helper function to clean up empty conversations when leaving
  const conversationsRef = useRef(conversations);
  conversationsRef.current = conversations;
  const cleanupEmptyConversation = useCallback(async (conversationId, totalConversations) => {
    // A last message means it isn't empty. Checking by downloading the whole
    // thread cost a read per message on every switch, and delayed the switch.
    if (conversationsRef.current.find((c) => c.id === conversationId)?.lastMessage) return;
    // A draft was never saved, so there is nothing to check or delete.
    if (!conversationId || conversationId === DRAFT_CONVERSATION || totalConversations <= 1) {
      console.log('Skipping cleanup: no conversation ID or only one conversation left');
      return;
    }

    try {
      const isEmpty = await isConversationEmpty(conversationId);
      
      if (isEmpty) {
        console.log('Cleaning up empty conversation:', conversationId);
        
        // Delete all messages in this conversation
        const messagesRef = collection(db, 'conversations', conversationId, 'messages');
        const messagesSnapshot = await getDocs(messagesRef);
        
        const deletePromises = messagesSnapshot.docs.map(messageDoc => 
          deleteDoc(messageDoc.ref)
        );
        await Promise.all(deletePromises);
        
        // Delete the conversation document
        await deleteDoc(doc(db, 'conversations', conversationId));
        
        console.log('Empty conversation deleted successfully:', conversationId);
      } else {
        console.log('Conversation is not empty, keeping it:', conversationId);
      }
    } catch (error) {
      console.error('Error cleaning up empty conversation:', error);
    }
  }, [isConversationEmpty]);


  // Load conversations from Firebase
  const loadConversations = useCallback(async (userId, subject, onDetach) => {
    try {
      const conversationsRef = collection(db, 'conversations');
      const q = query(
        conversationsRef,
        where('userId', '==', userId),
        where('subject', '==', subject),
        orderBy('updatedAt', 'desc')
      );

      const unsubscribe = onSnapshot(q, async (snapshot) => {
        const conversationsList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
          updatedAt: doc.data().updatedAt?.toDate() || new Date()
        }));

        console.log('Loaded conversations for subject:', subject, 'Count:', conversationsList.length);
        listRetryRef.current = 0;
        setConversations(conversationsList);

        // Opening a tutor starts on a blank chat (the starter cards); old
        // chats stay in the sidebar. Keep whatever valid chat is open: this
        // listener fires on EVERY change to any conversation, and
        // force-selecting one yanked you out of the chat you were in.
        setActiveConversationId((current) =>
          current && (current === DRAFT_CONVERSATION || conversationsList.some((c) => c.id === current))
            ? current
            : DRAFT_CONVERSATION
        );
      }, (error) => {
        // Silently handle permission errors during auth transitions
        if (error.code === 'permission-denied') {
          errorLogger.debug('Conversations listener detached (auth transition)', { error: error.message });
        } else {
          console.error('Error in conversations listener:', error);
        }
        // Firestore ends a listener that errors. Without a chat open, Send did
        // nothing until a reload: open a blank one and listen again.
        setActiveConversationId((current) => current || DRAFT_CONVERSATION);
        onDetach?.();
      });

      return unsubscribe;
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  }, []);

  // Guest equivalent of createFirstConversation + loadConversations: a single
  // localStorage-backed conversation per subject, seeded with a welcome message.
  const initGuestConversation = useCallback(async (subjectId) => {
    const curriculumData = await getCurriculumData(subjectId);
    const subjectName = curriculumData?.name || subjectId;
    const convId = guestConversationId(subjectId);
    // No seeded greeting: an empty thread shows the starter cards instead.
    const conv = ensureGuestConversation(subjectId, `${subjectName} - Guest session`, null);
    setConversations([{
      ...conv,
      createdAt: conv.createdAt ? new Date(conv.createdAt) : new Date(),
      updatedAt: conv.updatedAt ? new Date(conv.updatedAt) : new Date(),
    }]);
    setActiveConversationId(convId);
  }, []);

  // The chat is going away: stop its answer and don't save it anywhere.
  const dropReply = (convId) => {
    stopRefs.current.get(convId)?.abort('discard');
    setFailedTurn(convId, null);
  };

  const handleNewConversation = async () => {
    console.log('New conversation clicked, selectedSubject:', selectedSubject);

    if (!selectedSubject) {
      console.error('No subject selected');
      return;
    }

    setShowMobileSidebar(false);
    // Guests have a single thread per subject — "new chat" just clears it,
    // which deletes it for good, so ask first.
    if (!user) {
      if (activeMessages.some((m) => m.type === 'user') && !(await confirm({
        title: 'Start a fresh chat?',
        message: 'Guests keep one chat per subject, so this deletes the current one. Sign in to keep every chat.',
        confirmText: 'Start fresh',
      }))) return;
      dropReply(activeConversationId);
      clearGuestConversation(selectedSubject);
      setMessages([]);
      await initGuestConversation(selectedSubject);
      return;
    }

    // Already on a blank chat: nothing to do.
    if (activeConversationId === DRAFT_CONVERSATION) return;

    // Older empty threads (saved before chats became drafts) still get tidied.
    if (activeConversationId && conversations.length > 1) {
      cleanupEmptyConversation(activeConversationId, conversations.length);
    }
    setActiveConversationId(DRAFT_CONVERSATION);
  };

  // Initialize conversations when user or subject changes
  useEffect(() => {
    let unsubscribe = null;
    let cancelled = false;
    if (user && selectedSubject) {
      loadConversations(user.uid, selectedSubject, () => {
        if (cancelled || listRetryRef.current >= 4) return;
        listRetryRef.current += 1;
        setTimeout(() => { if (!cancelled) setListEpoch((e) => e + 1); }, 600 * listRetryRef.current);
      }).then(unsub => {
        if (cancelled) {
          // Effect already cleaned up — tear down the new listener immediately
          if (unsub) unsub();
        } else {
          unsubscribe = unsub;
        }
      });
    } else if (!user && selectedSubject) {
      // Guest: synthesize a single localStorage-backed conversation.
      initGuestConversation(selectedSubject);
    }
    return () => {
      cancelled = true;
      if (unsubscribe) unsubscribe();
    };
  }, [user, selectedSubject, loadConversations, initGuestConversation, listEpoch]);

  // Load messages when active conversation changes.
  //
  // `messagesEpoch` exists purely so a dead listener can be revived: Firestore
  // terminates a listener that errors, and activeConversationId does not change
  // when that happens, so without this the effect would never re-run and the
  // chat would silently stop updating for the rest of the session (A30).
  useEffect(() => {
    let unsubscribe = null;
    let cancelled = false;

    if (activeConversationId === DRAFT_CONVERSATION) {
      // A draft has no saved messages yet.
      setMessages([]);
      setMessagesOwner(DRAFT_CONVERSATION);
    } else if (activeConversationId) {
      const handleDetach = () => {
        // Bounded: an auth transition resolves in well under a second, so a
        // handful of tries is recovery. More than that is a real permission
        // problem and retrying forever would just spin.
        if (cancelled || messagesRetryRef.current >= 4) return;
        messagesRetryRef.current += 1;
        setTimeout(() => {
          if (!cancelled) setMessagesEpoch((e) => e + 1);
        }, 600 * messagesRetryRef.current);
      };

      loadConversationMessages(activeConversationId, handleDetach).then(unsub => {
        if (cancelled) {
          // Effect already cleaned up — tear down the new listener immediately
          if (unsub) unsub();
        } else {
          unsubscribe = unsub;
        }
      });
    } else {
      // Clear messages when no conversation is active
      setMessages([]);
    }

    // Cleanup function
    return () => {
      cancelled = true;
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [activeConversationId, loadConversationMessages, messagesEpoch]);

  // A successful switch to another conversation is a fresh start for the
  // retry budget, so one bad conversation can't exhaust it for the session.
  useEffect(() => {
    messagesRetryRef.current = 0;
  }, [activeConversationId]);

  const activeMessages = messagesOwner === activeConversationId ? messages : [];
  const visibleMessages = activeMessages.filter((m) => !isWelcome(m));
  const lastVisible = visibleMessages[visibleMessages.length - 1];
  // A question left without an answer (a failed reply, then a reload) can still
  // be asked again.
  const failedTurn = isTyping ? null : failedTurns[activeConversationId]
    || (lastVisible?.type === 'user' && !sendingRef.current ? {
      unanswered: true,
      text: lastVisible.content === '[Files attached]' ? '' : lastVisible.content,
      files: (lastVisible.files || []).map((f) => sentFilesRef.current.get(f.id) || f),
      mode: lastVisible.mode || 'Explain',
    } : null);
  // The streaming answer, minus any half-written block (shown as a status instead).
  const liveView = streaming?.text && streaming.mode !== 'Practice MCQ' ? streamingView(streaming.text) : null;
  const liveQuestions = streaming?.mode === 'Practice MCQ' ? (streaming.text.match(/"question"\s*:/g) || []).length : 0;
  const liveStatus = liveQuestions
    ? `Writing question ${liveQuestions}…`
    : liveView?.pendingBlock?.startsWith('apex-') ? 'Drawing a visual…'
      : liveView?.pendingBlock !== undefined && liveView?.pendingBlock !== null ? 'Writing…'
        : liveView?.text ? '' : 'Thinking…';

  // Keyboard-first shortcuts, only while a tutor is open: on the subject list
  // they took the browser's own (Cmd+1..4 switches tabs) and did nothing. No
  // Cmd+K here, it opens the site search everywhere.
  useEffect(() => {
    if (!selectedSubject) return undefined;
    const handler = (e) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        handleFileSelect();
      } else if (meta && ['1','2','3','4'].includes(e.key)) {
        e.preventDefault();
        // Derived from TUTOR_MODES so the shortcuts and the buttons cannot
        // point at different modes.
        const target = TUTOR_MODES[Number(e.key) - 1];
        if (target) setSelectedMode(target.id);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // handleFileSelect only uses a ref; listing it would re-attach every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSubject]);

  // Debug effect to track state changes (excludes currentMessage to avoid keystroke spam)
  useEffect(() => {
    console.log('Current state:', {
      selectedSubject,
      messageCount: messages.length,
      isTyping
    });
  }, [selectedSubject, messages, isTyping]);

  // Scroll to bottom only when user is already near the bottom
  const chatContainerRef = useRef(null);
  // Set when a reply is requested: the reply is followed even if the student
  // had scrolled up, and a tall one opens at its first line (see below).
  const awaitingReplyRef = useRef(false);

  // Keep the newest message in view while the list is still growing.
  //
  // Two things this deliberately does NOT do:
  //   - scrollIntoView. It walks up and scrolls EVERY scrollable ancestor,
  //     including the document, and its default block:'start' aligns the
  //     target to the top of the viewport. That dragged the whole page up
  //     behind the fixed header, so sending a message hid the conversation.
  //     Setting scrollTop moves exactly one element and cannot touch the page.
  //   - fire once per message. KaTeX typesets after paint and markdown
  //     reflows, so the list gains height after a [messages] effect has
  //     already run — leaving the end of a long answer below the fold.
  //     Observing the content box catches every late reflow instead.
  //
  // `stick` follows the user: scroll up to read history and new messages stop
  // yanking you back down; return to the bottom and it resumes.
  useEffect(() => {
    const el = chatContainerRef.current;
    const content = el?.firstElementChild;
    if (!el || !content || typeof ResizeObserver === 'undefined') return;

    const atBottom = () => el.scrollHeight - el.scrollTop - el.clientHeight < 200;
    let stick = atBottom();

    // A scroll fired by the page growing (a lazy widget loading below) is not
    // the student scrolling up; letting it unstick left a freshly opened chat
    // stranded mid-history. Only scrolls with the height unchanged count.
    let seenHeight = el.scrollHeight;
    const onScroll = () => { if (el.scrollHeight === seenHeight) stick = atBottom(); };
    el.addEventListener('scroll', onScroll, { passive: true });
    // The student touching the chat (scrolling, pressing a widget's Play or
    // Next) ends the follow: a widget growing as it steps is not a new reply.
    const onTouch = () => { awaitingReplyRef.current = false; stick = atBottom(); };
    const touchEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    touchEvents.forEach((t) => el.addEventListener(t, onTouch, { passive: true }));

    // A reply taller than the pane opens at its first line: pinned to the
    // bottom, a Practice MCQ showed only its options with the stem scrolled
    // off. Then it stops following so later reflows (KaTeX) don't drag it.
    const ro = new ResizeObserver(() => {
      seenHeight = el.scrollHeight;
      if (awaitingReplyRef.current) stick = true;
      if (!stick) return;
      // The reply itself, not the follow-up chips row after it: measuring the
      // chips (36 px) meant this never ran and the follow never ended.
      const replies = content.querySelectorAll(':scope > [data-msg]');
      const last = replies[replies.length - 1];
      if (awaitingReplyRef.current && !isTypingRef.current && last && last.offsetHeight > el.clientHeight) {
        awaitingReplyRef.current = false;
        el.scrollTop += last.getBoundingClientRect().top - el.getBoundingClientRect().top - 12;
        stick = false;
        return;
      }
      el.scrollTop = el.scrollHeight;
    });
    ro.observe(content);

    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', onScroll);
      touchEvents.forEach((t) => el.removeEventListener(t, onTouch));
    };
    // `loading`: on a direct visit the chat box only mounts after auth loads,
    // and selectedSubject doesn't change then, so the observer never attached.
  }, [selectedSubject, loading]);

  // Opening a conversation lands on the newest message, like every chat app.
  // The stick-to-bottom observer cannot do this on its own: a freshly loaded
  // history is thousands of pixels from the bottom, so it starts unstuck and
  // leaves the user staring at the oldest message.
  useEffect(() => {
    if (!activeConversationId) return;
    const el = chatContainerRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      const c = chatContainerRef.current;
      if (c) c.scrollTop = c.scrollHeight;
    });
    // `loading`: a guest's chat opens while auth is still loading, before the
    // chat box exists, so a direct visit landed mid-history.
  }, [activeConversationId, loading]);

  // A mode that requires an attachment must not survive the attachment going
  // away — otherwise removing the file strands the user in a mode whose button
  // is now disabled, with no way back except picking another. This one effect
  // covers every route in: the button, the Cmd+1..4 shortcut, and file removal.
  useEffect(() => {
    if (uploadedFiles.length > 0) return;
    const active = TUTOR_MODES.find((m) => m.id === selectedMode);
    if (active?.requiresAttachment) setSelectedMode('Explain');
  }, [uploadedFiles, selectedMode]);

  // Close conversation menu when clicking elsewhere
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only handle if menu is open
      if (!showConversationMenu) return;
      
      // Check if click is outside the menu
      const menuElement = document.querySelector('[data-conversation-menu]');
      if (menuElement && !menuElement.contains(event.target)) {
        setShowConversationMenu(null);
      }
    };

    // Only add listener when menu is open
    if (showConversationMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showConversationMenu]);

  // Escape closes what is open over the list, and hands the keyboard back.
  useEffect(() => {
    if (!showConversationMenu && !showMobileSidebar) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (showConversationMenu) {
        document.querySelector('[data-conversation-menu]')?.previousElementSibling?.focus();
        setShowConversationMenu(null);
      } else if (!editingConversationId) {
        setShowMobileSidebar(false);
        document.querySelector('[aria-label="Show conversations"]')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showConversationMenu, showMobileSidebar, editingConversationId]);

  // Cleanup empty conversation when component unmounts or user navigates away
  useEffect(() => {
    const currentActiveConversationId = activeConversationId;
    const currentConversationsLength = conversations.length;
    
    const handleBeforeUnload = async () => {
      // Don't cleanup if we're in the middle of switching subjects
      if (isSwitchingSubjects) return;
      
      // Cleanup function that runs when user is about to leave the page
      if (currentActiveConversationId && currentConversationsLength > 1) {
        console.log('Page unload detected, cleaning up empty conversation if needed...');
        // Use a fire-and-forget approach for page unload to avoid blocking
        cleanupEmptyConversation(currentActiveConversationId, currentConversationsLength).catch(console.error);
      }
    };

    // Add event listener for page unload
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      // Don't cleanup if we're in the middle of switching subjects
      if (isSwitchingSubjects) {
        console.log('Skipping cleanup during subject switch');
        window.removeEventListener('beforeunload', handleBeforeUnload);
        return;
      }
      
      // Cleanup function that runs when component unmounts
      if (currentActiveConversationId && currentConversationsLength > 1) {
        console.log('Component unmounting, cleaning up empty conversation if needed...');
        cleanupEmptyConversation(currentActiveConversationId, currentConversationsLength).catch(console.error);
      }
      
      // Remove event listener
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [activeConversationId, conversations.length, cleanupEmptyConversation, isSwitchingSubjects]);

  // Enhanced file upload handler with Gemini analysis support
  // Opens the persistent hidden <input> rendered below.
  //
  // This used to build a detached input, click it, and return — leaving NOTHING
  // holding a reference to the element. An input that is never in the document
  // can be garbage-collected before its `change` event fires, so the picker
  // opened, the user chose a file, and nothing happened. Intermittently. That
  // is the "sometimes it attaches, sometimes it doesn't" report; Safari is the
  // worst offender. A ref'd element in the tree cannot be collected.
  const fileInputRef = useRef(null);
  const handleFileSelect = () => {
    const el = fileInputRef.current;
    if (!el) return;
    el.value = ''; // so re-picking the SAME file still fires `change`
    el.click();
  };

  const handleFileInputChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length > 0) await processUploadedFiles(files);
  };

  // Process uploaded files and convert to base64 for Gemini API
  const processUploadedFiles = async (files) => {
    const processedFiles = [];
    const errors = [];
    const key = composerKey; // the chat they were picked in, even if it changes meanwhile
    setFilesProcessing((n) => n + files.length);
    try {
    
    for (const file of files) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        errors.push(`${file.name} is too large (max 10MB)`);
        continue;
      }
      
      try {
        const processedFile = await processFile(file);
        processedFiles.push(processedFile);
      } catch (error) {
        console.error(`Error processing file ${file.name}:`, error);
        errors.push(`${file.name}: ${error.message}`);
      }
    }
    
    if (errors.length > 0) {
      toast.error(`Couldn't attach ${errors.join('; ')}.`);
    }
    
    if (processedFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...processedFiles], key);
      console.log('Files uploaded successfully:', processedFiles.map(f => f.name));
    }
    } finally {
      setFilesProcessing((n) => Math.max(0, n - files.length));
    }
  };

  // Plain-text formats whose CONTENT should reach the tutor. JSON used to fall
  // through to the binary branch (its MIME type has no "text" in it), so the
  // tutor got "[Document uploaded: data.json]" and never saw a byte of it.
  const isTextFile = (file) =>
    file.type.startsWith('text/') ||
    file.type === 'application/json' ||
    /\.(txt|csv|json|md|markdown|tsv)$/i.test(file.name);

  // Process individual file based on type
  const processFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      // Set timeout to prevent hanging
      const timeout = setTimeout(() => {
        reader.abort();
        reject(new Error('File reading timeout'));
      }, 30000); // 30 seconds timeout
      
      reader.onload = (e) => {
        clearTimeout(timeout);
        
        try {
          const result = e.target.result;
          
          // Create file object with metadata
          const processedFile = {
            name: file.name,
            type: file.type,
            size: file.size,
            uploadedAt: new Date(),
            id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
          };

          // Handle different file types
          if (/^image\/(png|jpe?g|webp|heic|heif)$/.test(file.type)) {
            if (isGuest) throw new Error('sign in to ask about photos');
            // For images, store as base64 for Gemini Vision
            processedFile.data = result.split(',')[1]; // Remove data:image/xxx;base64, prefix
            processedFile.mimeType = file.type;
            processedFile.category = 'image';
          } else if (file.type === 'application/pdf') {
            processedFile.data = result.split(',')[1];
            processedFile.mimeType = file.type;
            processedFile.category = 'document';
            // Its text now, so the student hears at once if part was left out.
            // A scan has none: the PDF itself is sent and Gemini reads it.
            extractPdfTextFromBase64(processedFile.data).then(({ text, pagesRead, totalPages, cut }) => {
              if (!text && isGuest) { reject(new Error('it is a scan with no text in it. Sign in to ask about scans')); return; }
              if (text) {
                processedFile.content = text;
                delete processedFile.data;
                if (cut) {
                  processedFile.cutShort = `Only the first ${pagesRead} of ${totalPages} pages fit.`;
                  toast.warning(`${file.name} is long. The tutor can read the first ${pagesRead} of its ${totalPages} pages.`);
                }
              }
              resolve(processedFile);
            }).catch(() => reject(new Error('this PDF is damaged or password-protected')));
            return;
          } else if (isTextFile(file)) {
            // For text files, store as text content
            processedFile.content = result;
            processedFile.category = 'text';
          } else {
            // Word files and the like used to be accepted with only their name read.
            throw new Error('this file type can\'t be read. Use a PDF, a photo or a text file');
          }

          resolve(processedFile);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => {
        clearTimeout(timeout);
        reject(new Error(`Failed to read file: ${file.name}`));
      };

      reader.onabort = () => {
        clearTimeout(timeout);
        reject(new Error(`File reading was aborted: ${file.name}`));
      };

      // Read file based on type
      try {
        if (isTextFile(file)) {
          reader.readAsText(file);
        } else {
          reader.readAsDataURL(file);
        }
      } catch (error) {
        clearTimeout(timeout);
        reject(new Error(`Failed to start reading file: ${error.message}`));
      }
    });
  };

  // Remove uploaded file
  const handleFileRemove = (file) => {
    // By id. The old name+size+lastModified match compared lastModified, which
    // processed files never carry (undefined === undefined), so removing one
    // copy of a re-attached file removed every copy.
    setUploadedFiles(prev => prev.filter(f => f.id !== file.id));
  };

  const handleSubjectSelect = useCallback(async (subjectId) => {
    console.log('Subject selected:', subjectId);
    
    // Set flag to prevent cleanup during subject switching
    setIsSwitchingSubjects(true);
    
    try {
      // Store current state before clearing
      const currentActiveConversationId = activeConversationId;
      const currentConversationsLength = conversations.length;
      
      // Clean up the current conversation if it's empty before switching subjects
      // Only if we actually have conversations and an active one
      if (currentActiveConversationId && currentConversationsLength > 1) {
        console.log('Checking if current conversation is empty before switching subjects...');
        await cleanupEmptyConversation(currentActiveConversationId, currentConversationsLength);
      }
      
      // Reset state when switching subjects
      setActiveConversationId(null);
      setMessages([]);
      setConversations([]);
      setComposers({});
      
      // The [user, selectedSubject] effect attaches the conversations listener.
      // This used to call loadConversations too and discard the unsubscribe,
      // leaking a listener per switch that kept overwriting the conversation
      // list with the PREVIOUS subject's threads.
      setSelectedSubject(subjectId);
    } finally {
      // Clear the flag after subject switching is complete
      setTimeout(() => setIsSwitchingSubjects(false), 1000);
    }
  }, [activeConversationId, conversations.length, cleanupEmptyConversation]);

  // Handle URL subject parameter — sync selectedSubject with the route
  useEffect(() => {
    // One URL per subject. Links built from a display name ("/ai-tutors/AP
    // Biology", e.g. Diagnostics' "Ask a Tutor") opened conversations keyed
    // by that name — a separate history the subject picker never shows.
    // The URL uses Learn's slug ("/ai-tutors/ap-us-history"); keys
    // ("usHistory") and names redirect to it. State and saved conversations
    // stay keyed by the curriculum key.
    const key = urlSubject ? resolveSubjectKey(urlSubject) : null;
    const slug = key ? (subjectSlug(key) || key) : null;
    if (slug && slug !== urlSubject) {
      navigate(`/ai-tutors/${encodeURIComponent(slug)}`, { replace: true });
      return;
    }
    if (key && key !== selectedSubject) {
      handleSubjectSelect(key);
    } else if (!urlSubject && selectedSubject) {
      // Navigated back to /AITutors (no subject in URL) — show subject selector
      setSelectedSubject(null);
      setActiveConversationId(null);
      setMessages([]);
      setConversations([]);
      setComposers({});
    }
  }, [urlSubject, selectedSubject, handleSubjectSelect, navigate]);

  // Redirect to login if not authenticated
  if (loading) {
    return (
      <div className="min-h-screen bg-base-950 flex items-center justify-center">
        <div className="text-content-secondary">Loading...</div>
      </div>
    );
  }

  // No redirect for signed-out users — AI Tutors is open to guests.
  // Guest chat is persisted to localStorage (see guestStore); all the
  // Firestore conversation machinery below is skipped for guests via
  // the `guest-<subject>` conversation id namespace.

  // Save conversation to Firebase
  const saveConversation = async (conversation) => {
    if (!user) return null;
    
    try {
      const conversationData = {
        ...conversation,
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      const docRef = await addDoc(collection(db, 'conversations'), conversationData);
      return docRef.id;
    } catch (error) {
      console.error('Error saving conversation:', error);
      return null;
    }
  };

  // Save message to Firebase
  const saveMessage = async (conversationId, message) => {
    console.log('saveMessage called with:', { conversationId, messageType: message.type, content: message.content.substring(0, 50) });
    // Guest thread: persist to localStorage and update state directly (there's
    // no Firestore listener to echo the write back into `messages`).
    if (isGuestConversationId(conversationId)) {
      const subject = subjectFromGuestId(conversationId);
      const id = appendGuestMessage(subject, message);
      const withTs = { ...message, timestamp: message.timestamp || new Date() };
      if (activeIdRef.current === conversationId) setMessages(prev => [...prev, withTs]);
      setConversations(prev => prev.map(c => c.id === conversationId
        ? { ...c, lastMessage: lastMessageFor(String(message.content || '')), updatedAt: new Date() }
        : c));
      return id;
    }
    if (!user || !conversationId) {
      console.error('saveMessage failed: missing user or conversationId', { user: !!user, conversationId });
      return null;
    }
    
    try {
      // Sanitize files for Firestore (no base64 data/content, no functions/undefined)
      let sanitizedFiles = undefined;
      if (Array.isArray(message.files) && message.files.length > 0) {
        sanitizedFiles = message.files.map((f) => {
          const fileMeta = {
            id: f.id,
            name: f.name,
            size: typeof f.size === 'number' ? f.size : undefined,
            mimeType: f.mimeType || f.type || undefined,
            category: f.category || undefined,
            uploadedAt: f.uploadedAt instanceof Date ? f.uploadedAt.toISOString() : (typeof f.uploadedAt === 'string' ? f.uploadedAt : undefined)
          };
          // Remove undefined keys
          Object.keys(fileMeta).forEach((k) => fileMeta[k] === undefined && delete fileMeta[k]);
          return fileMeta;
        });
      }

      const messageData = {
        id: message.id,
        type: message.type,
        content: message.content,
        timestamp: message.timestamp || new Date(),
        createdAt: serverTimestamp()
      };
      if (sanitizedFiles && sanitizedFiles.length > 0) {
        messageData.files = sanitizedFiles;
      }
      // The rest of what the thread shows after a reload: the practice set and
      // the text above it, which model answered, and in which tutor mode.
      ['suggestions', 'responseType', 'mcq', 'mcqs', 'intro', 'model', 'mode'].forEach((k) => {
        if (message[k] && message[k].length !== 0) messageData[k] = message[k];
      });

      console.log('Saving message to Firebase...', { conversationId, messageId: messageData.id });
      const docRef = await addDoc(collection(db, 'conversations', conversationId, 'messages'), messageData);
      console.log('Message saved successfully with ID:', docRef.id);
      
      // Update conversation's last message and updated time. Not for the
      // student's own message: the reply a few seconds later overwrites both
      // fields, and each update is a Firestore write plus a read on every open
      // conversation list (free plan: 20,000 writes a day for the whole site).
      if (message.type !== 'user') {
        // Only the list preview: failing here must not report the message unsaved.
        await updateDoc(doc(db, 'conversations', conversationId), {
          lastMessage: lastMessageFor(message.content),
          updatedAt: serverTimestamp()
        }).catch((e) => errorLogger.debug('Conversation preview not updated', { error: e?.message }));
      }
      
      return docRef.id;
    } catch (error) {
      console.error('Error saving message:', error);
      return null;
    }
  };

  // Enhanced conversation management functions
  const handleRenameConversation = async (conversationId, newName) => {
    if (!user || !conversationId || !newName.trim()) return;
    
    try {
      await updateDoc(doc(db, 'conversations', conversationId), {
        name: newName.trim(), // no updatedAt: a rename isn't activity, so the chat keeps its place
      });
      
      setEditingConversationId(null);
      setEditingName('');
      console.log('Conversation renamed successfully');
    } catch (error) {
      console.error('Error renaming conversation:', error);
      toast.error("Couldn't rename that chat. Please try again.");
    }
  };

  const handleDeleteConversation = async (conversationId) => {
    if (!user || !conversationId) return;
    
    dropReply(conversationId);
    // Deleting the last conversation is fine now: you land on a blank draft.
    try {
      // Its messages and practice answers first: the rules for both read the chat.
      const parts = await Promise.all(['messages', 'mcqResponses'].map((name) =>
        getDocs(collection(db, 'conversations', conversationId, name))));
      await Promise.all(parts.flatMap((snap) => snap.docs).map((d) => deleteDoc(d.ref)));
      
      // Delete the conversation document
      await deleteDoc(doc(db, 'conversations', conversationId));
      
      // If we deleted the active conversation, switch to another one or clear
      if (activeConversationId === conversationId) {
        const remainingConversations = conversations.filter(c => c.id !== conversationId);
        if (remainingConversations.length > 0) {
          // The messages effect attaches the listener. Calling
          // loadConversationMessages here too leaked a second, never-unsubscribed
          // listener that kept overwriting `messages` after later switches.
          setActiveConversationId(remainingConversations[0].id);
        } else {
          setActiveConversationId(DRAFT_CONVERSATION);
        }
      }
      
      setShowConversationMenu(null);
      console.log('Conversation deleted successfully');
    } catch (error) {
      console.error('Error deleting conversation:', error);
      toast.error("Couldn't delete that chat. Please try again.");
    }
  };

  const startEditingConversation = (conversationId, currentName) => {
    setEditingConversationId(conversationId);
    setEditingName(currentName);
    setShowConversationMenu(null);
  };

  const cancelEditingConversation = () => {
    setEditingConversationId(null);
    setEditingName('');
  };

  const confirmDeleteConversation = async (conversationId) => {
    setShowConversationMenu(null);
    const ok = await confirm({
      title: 'Delete conversation?',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
    });
    if (ok) {
      handleDeleteConversation(conversationId);
    }
  };


  // `turn` pins the conversation and mode the question was asked in: a draft
  // becomes a saved conversation mid-send, and a starter card or a retry can
  // ask in a mode other than the one currently selected.
  const warnLimit = (e) => toast.warning(isGuest ? `${e.message} Sign in for a bigger limit.` : e.message);

  const generateAIResponse = async (userMessage, uploadedFiles = [], turn = {}) => {
    const convId = turn.conversationId || activeConversationId;
    const turnMode = turn.mode || selectedMode;
    awaitingReplyRef.current = true;
    const stop = new AbortController();
    stopRefs.current.set(convId, stop);
    const showReply = (text) => setReplies((all) => ({ ...all, [convId]: { mode: turnMode, text } }));
    // Stream the answer onto the screen at most ~16 times a second (each
    // update re-renders Markdown and KaTeX). A timer, not requestAnimationFrame:
    // frames stop in a background tab, which froze the answer on "Thinking…".
    let pending = null;
    let frame = 0;
    let streamedAny = false;
    const live = {
      signal: stop.signal,
      onDelta: (text) => {
        // Text is arriving, so follow it rather than jumping to the answer's
        // top once it ends (see the scroll observer).
        awaitingReplyRef.current = false;
        streamedAny = true;
        pending = text;
        if (!frame) frame = setTimeout(() => { frame = 0; showReply(pending); }, 60);
      },
    };
    setFailedTurn(convId, null);
    showReply('');
    console.log('generateAIResponse called with:', userMessage, 'and files:', uploadedFiles);
    
    try {
      const curriculumData = await getCurriculumData(selectedSubject);
      const subjectName = curriculumData?.name || selectedSubject;
      
      console.log('Generating real AI response for subject:', subjectName);
      
      // Always use the real AI for intelligent, contextual responses
  let response = await generateKnowledgeableResponse(selectedSubject, userMessage, curriculumData, uploadedFiles, { mode: turnMode, checkMySteps, thinking: thinking && !isGuest, live });
      if (stop.signal.reason === 'discard') return;
      if (stop.signal.aborted) {
        // Stopped part way through a streamed answer: keep what was written.
        // A route that can't stream (a connected Puter model) had nothing on
        // screen yet, so its late answer is dropped like any other stop.
        if (!streamedAny) throw stoppedError();
        if (turnMode !== 'Practice MCQ') response = `${response}\n\n*Stopped early.*`;
      }
      
      if (!response || response.trim().length === 0) {
        throw new Error('Empty response from AI');
      }
      // Stamp what ACTUALLY answered, not what the dropdown says. Puter can
      // fall through to Google, and the proxy substitutes models on 429 — so
      // the picker's value is a request, not a record.
      const resolved = geminiService.getLastResolvedModel();
      let aiMessage = {
        id: `ai_${Date.now()}`,
        type: 'ai',
        content: response,
        model: resolved ? getModelLabel(resolved.model) : null,
        mode: turnMode,
        timestamp: new Date()
      };

      // Render as an MCQ card when EITHER the user is in Practice MCQ mode
      // OR the model emitted MCQ-shaped JSON anyway (e.g. the user asked for
      // a practice question in plain text while the mode chip was on Explain,
      // or prior MCQ turns primed the format). Without the content check the
      // JSON was rendered raw to the user. The block below is also made total:
      // if it looks like an MCQ but doesn't yield a valid card, we replace it
      // with a clean retry message — never raw JSON.
      const mcqReply = splitMcqReply(response);
      if (turnMode === 'Practice MCQ' || mcqReply) {
        try {
          // Shared parse + normalize (services/ai/mcqGenerator). Handles the
          // JSON repair pipeline (LaTeX backslash escapes, truncation) and
          // returns null for unrecoverable/partial JSON. Throw on null so the
          // plain-text "A. B. C. D." fallback in the catch fires instead of
          // rendering raw JSON.
          const mcqs = parseMcqArray(mcqReply?.json || response);
          if (mcqs.length) {
            aiMessage.responseType = 'mcq';
            // An explanation that came with the question(s) stays above the card.
            if (turnMode !== 'Practice MCQ' && mcqReply?.prose) aiMessage.intro = mcqReply.prose;
            aiMessage.mcqs = mcqs;
            aiMessage.mcq = mcqs[0]; // older readers (and old messages) use the single field
            // Replace content with just the question text (hide raw JSON)
            aiMessage.content = mcqs[0].question;
          } else {
            throw new Error('Parsed MCQ missing question or choices');
          }
        } catch (_) {
          // JSON parse failed — try to parse plain text MCQ format (A. B. C. D.)
          try {
            const lines = response.replace(/```(?:json)?\s*[\s\S]*?```/g, '').trim().split('\n').map(l => l.trim()).filter(Boolean);
            const choicePattern = /^([A-D])[.)]\s*(.+)/i;
            const questionLines = [];
            const parsedChoices = [];
            for (const line of lines) {
              const m = line.match(choicePattern);
              if (m) {
                parsedChoices.push(m[2].trim());
              } else if (parsedChoices.length === 0) {
                questionLines.push(line);
              }
            }
            if (parsedChoices.length >= 2 && questionLines.length > 0) {
              // A plain-text question has no machine-readable answer key. It
              // used to become an MCQ card with correctIndex 0 ("unknown"), so
              // the card graded A as correct. Show it as text instead.
              aiMessage.content = response.replace(/```(?:json)?\s*[\s\S]*?```/g, '').trim() || response;
            } else {
              // Try to strip the JSON envelope. The previous regex required
              // both "question" AND "choices" keys to be present — but a
              // truncated MCQ response (Gemini Flash sometimes stops mid-
              // string with chemistry LaTeX) is missing "choices", so the
              // regex would fail and the user would see raw broken JSON
              // like `{"question": "Consider compounds: $\text{CH}_3\\...`
              // rendered as markdown. Detect any response that looks like
              // an attempted JSON MCQ and replace with a clean retry prompt.
              const trimmed = response.trim();
              const looksLikeMcqJson = /^[[{]/.test(trimmed) && /"question"\s*:/.test(trimmed);
              if (looksLikeMcqJson) {
                aiMessage.content = 'I started generating a practice question but the response was cut off. Please try again!';
              } else {
                aiMessage.content = response
                  .replace(/```(?:json)?\s*[\s\S]*?```/g, '')
                  .replace(/\{[\s\S]*"question"[\s\S]*"choices"[\s\S]*\}/g, '')
                  .trim() || 'I generated a practice question but had trouble formatting it. Please try again!';
              }
            }
          } catch (__) {
            aiMessage.content = 'I generated a practice question but had trouble formatting it. Please try again!';
          }
        }
      }
      
      console.log('Adding AI response:', aiMessage);
      
      // Save AI message to Firebase (user is guaranteed to exist due to auth protection)
      const saved = await saveMessage(convId, aiMessage) || await saveMessage(convId, aiMessage);
      // Never lose an answer the student waited for: show it with "Save again".
      if (!saved) setFailedTurn(convId, { unsaved: aiMessage });
      
    } catch (error) {
      console.error('Error generating AI response:', error);
      // A usage-limit hit isn't a failure — show its (friendly) message as-is.
      // Anything else gets a "Try again" under the question (failedTurn). Not
      // saved to the thread: a saved apology reloads later as if the tutor had
      // said it.
      if (stop.signal.reason === 'discard') return;
      if (error?.code === 'ai_usage_limit') warnLimit(error);
      setFailedTurn(convId, {
        text: userMessage, files: uploadedFiles, mode: turnMode,
        stopped: Boolean(error?.stopped), limited: error?.code === 'ai_usage_limit',
        refused: error?.refused, retrySpec: error?.retrySpec, busy: error?.busy, at: Date.now(),
      });
    } finally {
      clearTimeout(frame);
      if (stopRefs.current.get(convId) === stop) stopRefs.current.delete(convId);
      setReplies(({ [convId]: _done, ...rest }) => rest);
    }
  };

  // Remove all hardcoded response generators - we now use real AI

  // Input sanitization to prevent prompt injection - use centralized sanitizer
  const sanitizeUserInput = (input) => {
    return geminiService.sanitizeInput(input, { maxLength: 30000, allowMarkdown: true });
  };

  // Enhanced AI-powered response generator with markdown, LaTeX, and curriculum focus
  const generateKnowledgeableResponse = async (subject, userMessage, curriculumData, uploadedFiles = [], opts = {}) => {
    // geminiService is already imported at top of file
    const subjectName = curriculumData?.name || subject;
    const { mode = 'Explain', checkMySteps = false, thinking: think = false, live } = opts;
    
    const hasFiles = Array.isArray(uploadedFiles) && uploadedFiles.length > 0;
    // Outage notices ("I couldn't reach the AI service…" + a retry countdown)
    // and error placeholders are the app talking, not the tutor. Sent back as
    // model turns they taught the model to apologise for outages that were
    // over, and crowded real context out of the 6-message window.
    const isAppNotice = (msg) =>
      msg.responseType === 'error' || /```apex-retry/.test(String(msg.content || ''));
    const history = activeMessages.filter((m) => !isAppNotice(m));
    // "Try again" re-asks a question that is already saved in the thread; it
    // goes last below, so drop the saved copy instead of sending it twice.
    const lastSaved = history[history.length - 1];
    if (lastSaved?.type === 'user' && lastSaved.content === (userMessage || '[Files attached]')) history.pop();
    const { contents: conversationHistory, reusedFiles } = historyContents(history, {
      files: sentFilesRef.current, picksFor: loadPicks, clean: sanitizeUserInput,
    });

  // Get comprehensive curriculum information for deep subject knowledge
    const curriculumContext = curriculumData ? `
CURRICULUM: ${curriculumData.name}
${curriculumData.units?.map((unit, i) => `${/^(Unit|Period) /.test(unit.name) ? unit.name : `Unit ${i + 1}: ${unit.name}`} (${unit.weight || '~equal'}) — ${unit.topics?.slice(0, 5).join(', ') || 'Core concepts'}`).join('\n') || 'Multiple units covering all AP standards'}
${curriculumData.examFormat ? `EXAM: ${curriculumData.examFormat.duration} — ${curriculumData.examFormat.sections?.map(s => `${s.name}: ${s.questions}q, ${s.weight}`).join('; ') || 'MC + FRQ'}` : ''}
` : 'AP-level curriculum with comprehensive academic standards';

    // The exam's real section weights and composite cutoffs, so the tutor can
    // answer "how many can I miss and still get a 4?" with the same numbers the
    // score calculator shows. null for unmodelled subjects — better silent than
    // quoting the generic fallback as if it were that exam's curve.
    // subjectName, NOT subject: `subject` is the internal id (e.g. the curriculum
    // key), while the score models are keyed by display name ("AP Biology").
    // Passing the id here returned null every time, so the tutor kept inventing
    // its own section maxima — it told a student the Bio FRQ was worth 46 points
    // when the model says 36.
    const scoringBrief = scoringBriefFor(subjectName);

    // What this site can do, so the tutor recommends Apex Scholar's own free
    // tools (with inline links) instead of sending students to Khan Academy.
    const siteBrief = apexSiteBrief();
    // World-language tutors must teach IN ENGLISH by default (see above).
    const langDirective = languageDirective(subjectName);
    const scoreModel = getScoreModel(subjectName);
    const model_hint = (scoreModel && !scoreModel.generic)
      ? scoreModel.sections.map((sec) => `"${sec.id}": <raw out of ${sec.maxRaw}>`).join(', ')
      : '';

    // Only offer the live calculator widget for subjects that actually have a
    // model — otherwise the fence would render nothing and the tutor would be
    // promising a calculator the student never sees.
    const calculatorDirective = scoringBrief ? `
LIVE SCORE CALCULATOR:
ONLY when the student asks about their AP score, what they need for a 4 or 5, or what
a raw score works out to (never after a content question), answer in words FIRST and then emit this fenced block
so they get sliders they can drag:

\`\`\`apex-score
{"subject": "${subjectName}", ${model_hint}}
\`\`\`

Fill in each section id with the raw points under discussion; omit a section you
have no number for. Use the section ids exactly as listed in the scoring model
above. Emit at most one such block per reply, and never describe it as anything
other than an estimate.` : '';

    const recommendedSubject = suggestSubject(subjectName, userMessage);
    const boundaryLine = recommendedSubject
      ? `I don't know about that topic, but the ${recommendedSubject} tutor might be able to help you with that question.`
      : `I don't know about that topic, but another subject tutor might be able to help you with that question.`;

  // Fetch CED citations (best-effort, non-blocking)
  console.log('[AI] Fetching CED citations...');
  let citations = [];
  try {
    citations = await cedSearch(subjectName, userMessage);
    console.log('[AI] CED citations fetched:', citations.length);
  } catch (e) {
    console.warn('[AI] CED citations failed:', e);
    citations = [];
  }

  // Anti-repeat: feed the model the questions it already asked this session
  // so a vague follow-up ("continue") produces a NEW question instead of
  // reproducing the last one.
  const priorMcqQuestions = activeMessages
    .filter(m => m && m.responseType === 'mcq')
    .flatMap(m => m.mcqs || [m.mcq])
    .map(q => String(q?.question || '').replace(/\s+/g, ' ').trim().slice(0, 140))
    .filter(Boolean);
  const seenMcq = Array.from(new Set(priorMcqQuestions)).slice(-30);
  const mcqN = mcqCount(userMessage);
  const mcqSet = mode === 'Practice MCQ' && !isGuest;
  const mcqAsked = seenMcq.length
    ? `\nALREADY ASKED THIS SESSION — do NOT repeat or merely reword any of these. Ask a clearly DIFFERENT question testing a DIFFERENT concept:\n${seenMcq.map((q, i) => `${i + 1}. ${q}`).join('\n')}`
    : '';

  const modeDirective = mode === 'Practice MCQ'
    ? `MODE: Practice MCQ.
Write exactly ${mcqN} question${mcqN === 1 ? '' : 's'}, each testing a different concept.
RESPOND WITH ONLY A JSON ARRAY of ${mcqN} question object${mcqN === 1 ? '' : 's'}. Start your response with [ and end with ]. No greetings, no markdown, no code fences, no explanation.
Example format (one object shown):
[{"question": "What is the molecule with hydrogen bonding? $\\\\text{CH}_3\\\\text{OH}$", "choices": ["$\\\\text{CH}_4$", "$\\\\text{CH}_3\\\\text{OH}$", "$\\\\text{CO}_2$", "$\\\\text{N}_2$"], "correctIndex": 1, "explanations": ["No H bonded to O/N/F", "Has O-H bond — hydrogen bonding", "No H atoms", "No H atoms"], "topic": "Intermolecular forces"}]
Rules: "choices" must have exactly 4 strings. The app shows the choices in a random order, so never refer to a choice by its letter or position ("option B", "none of the above"). "topic" is the specific sub-concept the question tests, 1-4 words, narrower than what the student asked for (asked about the cell cycle: "Cell cycle checkpoints", "Cyclins and CDKs", "Phases of mitosis", never just "Cell cycle"). Spread the set over several sub-concepts; questions on the same sub-concept share the exact same topic text. "correctIndex" is 0-3. "explanations" has 4 strings matching each choice. Randomize which choice is correct (do NOT always make index 0 correct).
Make the question AP exam-level difficulty. Include plausible distractors that test common misconceptions. ${MCQ_RULES}${cedExclusionsFor(subjectName) ? `\n${cedExclusionsFor(subjectName)}` : ''}${mcqAsked}
NAMES ARE PLAIN TEXT: write molecules, enzymes and abbreviations as plain words (ATP, NADPH, DNA, CO2), never inside $ or \\text{}. Use $...$ only for formulas with subscripts or superscripts and for maths, and close every $ you open.
LATEX INSIDE JSON STRINGS: Every backslash in a LaTeX command MUST be doubled. Write \\\\text{CH}_3 not \\text{CH}_3. Write \\\\frac{a}{b} not \\frac{a}{b}. Use $...$ for math; never \\\\( or \\\\[. A single backslash inside a JSON string is interpreted as an escape (\\t → tab, \\n → newline), which corrupts LaTeX.
YOUR ENTIRE RESPONSE MUST BE VALID JSON. NO OTHER TEXT.`
    : mode === 'Walkthrough'
    ? WALKTHROUGH_DIRECTIVE
    : mode === 'Summarize Attachment'
    ? `MODE: Summarize the attached files.
First provide a structured summary:
- **Key Ideas**: Main concepts covered
- **Important Formulas/Facts**: Any equations, definitions, or key terms
- **AP Exam Relevance**: How this material connects to exam topics and common question types
Then answer the user's specific question if they asked one.`
    : `MODE: Clear explanation.
Explain the concept thoroughly with:
1. A clear definition or description
2. One or two concrete examples (use AP exam-style scenarios when possible)
3. How this connects to the AP exam — what types of questions test this concept
4. Common mistakes or misconceptions to avoid
Use $LaTeX$ for any mathematical expressions.`;

  const critiqueDirective = checkMySteps
    ? `Critique Mode ON: The student wants you to check their work.
1. Go through each step they provide and mark it as correct or incorrect
2. For incorrect steps, explain the specific error and show the correct approach
3. Point out any missing steps or logical gaps
4. Give an overall assessment: is their approach valid? Would they earn full marks on the AP exam?`
    : '';

  const citationsBlock = citations.length > 0
    ? `
CED REFERENCE SNIPPETS (use to support your answer). Cite a page only for what its snippet below actually says; never attach a page number to anything else:
${citations.map(c => `- Page ${c.page}: ${c.snippet}`).join('\n')}
`
    : '';

  // Enhanced system prompt — compact to reduce per-call token usage
  const studentName = user?.displayName || user?.fullName || '';
  const personalization = user?.aiPersonalization || {};
  const styleMap = {
    professional: 'Use formal, precise academic language.',
    friendly: 'Be warm, conversational, and approachable.',
    casual: 'Be relaxed and chill — like a friend who\'s good at the subject.',
    encouraging: 'Be supportive and motivating. Celebrate progress.',
    direct: 'Be concise. No filler. Get straight to the point.',
    balanced: ''
  };
  const personalDirective = [
    styleMap[personalization.style] || '',
    personalization.useEmoji ? 'Use emoji occasionally to make responses engaging.' : 'Do NOT use emoji.',
    personalization.useHeaders === false ? 'Avoid headers and bullet lists — use flowing prose instead.' : '',
    personalization.customInstructions ? `STUDENT INSTRUCTIONS: ${personalization.customInstructions}` : ''
  ].filter(Boolean).join('\n');

  // Trim the static blocks after the opening turn. See services/promptBudget.js:
  // the full curriculum, the site brief and the scoring brief were resent
  // verbatim on every message of a thread.
  const budget = promptBudget({ turn: (conversationHistory?.length || 0) < 2 ? 1 : 2, message: userMessage });
  const curriculumBlock = [budget.curriculum === 'full' ? curriculumContext : briefCurriculum(curriculumData), textsBrief(curriculumData)]
    .filter(Boolean).join('\n');

  const systemPrompt = `You are an expert ${subjectName} tutor. You help with ${subjectName} and anything reasonably close to it (see SCOPE). Your goal: help the student score a 5.${studentName && (conversationHistory?.length || 0) < 2 ? `\nThe student's name is ${studentName}. You may use their name once in this first reply, but answer their message in full; never reply with only a greeting.` : ''}
${personalDirective ? `\n${personalDirective}` : ''}

<course_reference>
Course reference for looking things up: the curriculum, required materials, scoring and CED pages. How to answer comes after it.
${[curriculumBlock, requiredMaterialsFor(subjectName, { compact: true }), scoringBrief && budget.scoringBrief ? scoringBrief : '', citationsBlock]
    .map((x) => String(x || '').trim()).filter(Boolean).join('\n\n')}
</course_reference>

${budget.siteBrief ? siteBrief : ''}
${langDirective ? `\n${langDirective}\n` : ''}
${calculatorDirective}

ATTACHMENTS: ${hasFiles ? 'Files attached — analyze them first, describe contents, then answer.' : reusedFiles ? 'The file from earlier in the chat is included again. Read it to answer, without describing it again.' : 'None.'}
- Only reference files if attached. Never ask user to upload unless they request it.

FORMATTING:
- Markdown: **bold**, *italics*, ## headers, bullet lists
- Tables: Use proper Markdown table syntax with | and --- when presenting data
- Keep responses under 400 words unless asked for more (an interactive block doesn't count toward this)
- If the student asks for a length or format ("in one sentence", "just the answer", "a list", "briefly"), give exactly that and nothing else: no extra sections, no follow-up question
- Answer only the newest message; don't re-answer earlier questions in the conversation
- No preambles ("Understood", "I'm ready", etc.) and no greetings ("Hello …!") after the first reply

MATH (LaTeX) — strict rules, no exceptions:
- Inline math: $x^2 + 1$  (single dollars)
- Display math: $$\\frac{a}{b}$$  (double dollars on their own line is best)
- NEVER use \\(...\\) or \\[...\\] — only $...$ and $$...$$
- NEVER wrap math in code fences (no \`\`\`latex … \`\`\`, no \`\`\`math … \`\`\`)
- NEVER nest $ inside $: write $\\sum_{n=0}^{\\infty}$, never $\\sum_{n=0}^{$\\infty$}$
- NEVER leave a $ unclosed; every opening $ needs a closing $ on the same line
- ALWAYS wrap any backslash command: $\\theta$, $\\frac{a}{b}$, $\\Rightarrow$, $\\int_a^b f(x)\\,dx$
- For chemistry, wrap formulas: $\\text{CH}_3\\text{OH}$, $\\text{H}_2\\text{O}$ — never bare CH_3 or H2O
- For Greek letters in prose, you can use Unicode (θ, π, α) OR LaTeX ($\\theta$) — pick one and be consistent within a response

SCOPE: be generous about what counts as ${subjectName}. Help with anything a ${subjectName} student would reasonably bring to this class: texts, works and examples commonly used in it even when the course framework doesn't name them (e.g. summarizing or analyzing a novel read in an English class), background knowledge, related skills, topics that overlap with other courses, study strategies, and the AP exam itself. Answer it, then connect it to the course where that fits. Never refuse a reading, homework or school question just because it isn't word-for-word in the curriculum.
Only redirect when a request has nothing to do with this course (e.g. a calculus problem in an English tutor): then say "${boundaryLine}"
If ambiguous: give a brief best-effort answer, then ask one clarifying question.

RESPONSE STRUCTURE (default, when the student hasn't asked for a length or format): Direct analysis → 2-3 key concepts → AP application → One follow-up question.

${widgetDirective({ mode, subject: subjectName })}
${critiqueDirective}

${modeDirective}

BEFORE YOU REPLY, CHECK:
- You followed the MODE section${mode === 'Practice MCQ' ? ': a JSON array and nothing else' : ''}.
- You answered only the newest message, and gave exactly the length or format it asked for, if it asked.
- Every $ you opened is closed on the same line; math uses only $...$ or $$...$$.
- Course facts, units, required documents, cases and works match the course reference; you invented none.${personalDirective ? `\n- You followed the student's style instructions at the top.` : ''}`;

    // A follow-up that sends the file again costs the same as the first look.
    const readsFile = hasFiles || reusedFiles;
    try {
  // API request with resilient Gemini service (handles retries, rotation, and discovery)
      
    // Prepare content for Gemini API including files
  const messageParts = [];
          
          // Add text if present (with sanitization)
          if (userMessage.trim()) {
            const sanitizedMessage = sanitizeUserInput(userMessage);
            messageParts.push({ text: sanitizedMessage });
          }

          // Add uploaded files to the current message
          if (uploadedFiles.length > 0) {
            for (const file of uploadedFiles) messageParts.push(...fileParts(file));
          }
      
      const payload = {
        // The rules go in Gemini's own system slot, not as the first chat
        // message, so they keep their weight as the thread grows. The router
        // and the Netlify proxy pass it through; Puter gets it as a prefix.
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [
          ...conversationHistory,
          {
            role: "user",
            parts: messageParts.length > 0 ? messageParts : [{ text: userMessage }]
          }
        ],
        generationConfig: {
          // MCQ: 0.6 (was 0.4) for question variety so "continue" doesn't
          // reproduce the same question; still low enough for correct answers.
          temperature: mode === 'Practice MCQ' ? 0.6 : 0.7,
          topK: 40,
          topP: 0.9,
          // MCQ JSON = question + 4 choices + 4 explanations + LaTeX. 800 was
          // too small and truncated mid-explanations (raw/cut-off JSON bug).
          // Explanations: room for an apex-sim block (6-10 scenes of JSON),
          // which cut off at 1600 and fell back to raw code.
          // A set of up to 20 MCQs at ~500 tokens each.
          maxOutputTokens: mode === 'Practice MCQ' ? 12000 : 3200,
          candidateCount: 1
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ],
        timeoutMs: think || mcqSet ? 90000 : 45000,
        // A 10-question set is a long JSON answer: the bulk chain's 60 s
        // attempts fit it, the chat chain's 15 s don't. Guests may only chat.
        task: think ? 'tutorThink' : mcqSet ? 'mcqGenerate' : 'tutorChat',
        // A Practice MCQ set is charged per question, so 10 cost more than 1.
        // Thinking doubles it, as the Thinking switch promises.
        usageCategory: mode === 'Practice MCQ' ? 'mcqQuestion' : think ? (readsFile ? 'tutorThinkFile' : 'tutorThink') : (readsFile ? 'tutorFile' : 'tutor'),
        usageUnits: mode === 'Practice MCQ' ? mcqN * (think ? 2 : 1) : 1,
      };
      console.log("Calling enhanced Gemini API with curriculum focus and file analysis...", {
        messagePartsCount: messageParts.length,
        conversationHistoryCount: conversationHistory.length,
        mode,
        hasFiles
      });
      const text = dropStrayScoreBlock(await geminiService.generateFromPayload(payload, live), userMessage);
      console.log("Received AI response, length:", text?.length || 0);
      aiFailureStreak.current = 0; // a success clears the backoff
      return text;
      
    } catch (error) {
      // Not outages: the student pressed Stop, used up their limit, or asked for
      // something that needs an account.
      if (error?.stopped || error?.refused || error?.code === 'ai_usage_limit') throw error;
      console.error('Error calling enhanced Gemini API:', error);
      
      // Consecutive failures raise the wait. Reset on any success (see the
      // success path above), so a one-off blip does not push the student to a
      // ten-minute wait.
      aiFailureStreak.current += 1;
      const httpCode = (String(error?.message || '').match(/\b(4\d\d|5\d\d)\b/) || [])[1] || '';
      error.retrySpec = `attempt=${aiFailureStreak.current}`
        + (error?.retryAfter ? ` retryAfter=${error.retryAfter}` : '')
        + (httpCode ? ` reason=${httpCode}` : '');
      error.busy = error instanceof RateLimitError || Boolean(error.isRateLimit) || /\b429\b|quota|rate.?limit/i.test(error.message || '');
      throw error;
    }
  };

  const handleConversationSelect = async (conversationId) => {
    console.log('Switching to conversation:', conversationId);
    setShowMobileSidebar(false);
    
    // Don't cleanup if we're switching subjects
    if (isSwitchingSubjects) {
      console.log('Skipping cleanup during subject switch');
      setActiveConversationId(conversationId);
      return;
    }
    
    // Clean up the current conversation if it's empty before switching
    if (activeConversationId && activeConversationId !== conversationId && conversations.length > 1) {
      console.log('Checking if current conversation is empty before switching...');
      await cleanupEmptyConversation(activeConversationId, conversations.length);
    }
    
    setActiveConversationId(conversationId);
    
    // Messages will be loaded automatically by useEffect when activeConversationId changes
  };

  // `ask` sends text other than the input box (a starter card) in a given mode.
  const handleSendMessage = async (ask) => {
    const askText = ask && typeof ask.text === 'string' ? ask.text : null;
    const draftText = askText ?? currentMessage;
    let turnMode = (askText !== null && ask.mode) || selectedMode;
    // Practice MCQ stays selected after a set; a question about the set gets an
    // answer, not another set.
    if (askText === null && turnMode === 'Practice MCQ'
      && activeMessages.some((m) => m.responseType === 'mcq') && (uploadedFiles.length > 0 || !wantsNewQuestions(draftText))) turnMode = 'Explain';
    if ((!draftText.trim() && uploadedFiles.length === 0) || isTyping || sendingRef.current) return;
    if (!activeConversationId) {
      toast.info('Your chats are still loading. Try again in a moment.');
      return;
    }

    // A large PDF can take seconds to read. Sending during that window shipped
    // the message with no attachment at all — silently.
    if (filesProcessing > 0) {
      toast.info('Still reading your file — it will be ready in a moment.');
      return;
    }

    // Refuse before saving the message, so a spent limit doesn't leave an
    // unanswered question in the thread.
    try {
      await aiUsageLimiter.assertGeneralAvailable();
    } catch (e) {
      // Anything else is a failed read; the limiter fails open on those too.
      if (e?.code === 'ai_usage_limit') {
        warnLimit(e);
        return;
      }
    }

    const messageContent = draftText.trim();
    if (turnMode === 'Practice MCQ' && mcqCount(messageContent, Infinity) > 20) {
      toast.info('A set can have up to 20 questions, so this one will have 20.');
    }
    if (askText !== null && ask.mode) setSelectedMode(ask.mode);
    const filesToSend = [...uploadedFiles]; // Copy files before clearing
    console.log('Processing message:', messageContent);
    console.log('Uploaded files:', filesToSend);
    console.log('Active conversation ID:', activeConversationId);
    
    const userMessage = {
      id: `user_${Date.now()}`,
      type: 'user',
      content: messageContent || '[Files attached]',
      mode: turnMode, // so an unanswered question can be asked again after a reload
      timestamp: new Date()
    };
    
    // Only add files property if there are files to send
    if (filesToSend.length > 0) {
      userMessage.files = filesToSend;
      filesToSend.forEach((f) => sentFilesRef.current.set(f.id, f));
    }
    
    // Clear input and files immediately for better UX
    if (askText === null) setCurrentMessage('');
    setUploadedFiles([]);

    sendingRef.current = true;
    let convId = activeConversationId;
    try {
      const title = titleFromMessage(
        messageContent || (filesToSend[0] ? `Summary of ${filesToSend[0].name}` : ''),
        `${getSubjectName(selectedSubject)} chat`,
      );
      if (convId === DRAFT_CONVERSATION) {
        // First message of a new chat: save the chat now, named after it.
        convId = await saveConversation({ name: title, subject: selectedSubject, lastMessage: '' });
        if (!convId) throw new Error('Could not create the conversation');
        const savedId = convId;
        setActiveConversationId((cur) => (cur === DRAFT_CONVERSATION ? savedId : cur));
      } else if (user && !activeMessages.some((m) => m.type === 'user')) {
        // An older empty "AP Biology - Session 3" thread gets a real name too.
        const conv = conversations.find((c) => c.id === convId);
        if (conv && isDefaultName(conv.name)) {
          updateDoc(doc(db, 'conversations', convId), { name: title }).catch(() => {});
        }
      }

      // Save user message to Firebase first
      setFailedTurn(convId, null);
      const savedMessageId = await saveMessage(convId, userMessage);
      sendingRef.current = false;
      
      if (savedMessageId) {
        // Generate AI response with file data
        console.log('Generating AI response for:', messageContent, 'with files:', filesToSend);
        await generateAIResponse(messageContent, filesToSend, { conversationId: convId, mode: turnMode });
      } else {
        // Restore input if save failed
        setCurrentMessage(messageContent, convId);
        setUploadedFiles(filesToSend, convId);
        console.error('Failed to save message');
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      // Restore input if error occurred
      sendingRef.current = false;
      setCurrentMessage(messageContent, convId);
      setUploadedFiles(filesToSend, convId);
      console.error('Error in handleSendMessage:', error);
      toast.error('An error occurred while sending your message. Please try again.');
    }
  };

  /**
   * Copy an AI answer to the clipboard.
   *
   * Falls back to a hidden textarea + execCommand because navigator.clipboard
   * is unavailable on insecure origins (plain-http localhost, which is exactly
   * where this gets developed) and in some in-app browsers.
   */
  const handleCopyMessage = async (messageId, content) => {
    const text = String(content || '');
    if (!text) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedMessageId(messageId);
      setTimeout(() => setCopiedMessageId((id) => (id === messageId ? null : id)), 2000);
    } catch (e) {
      errorLogger.debug('Copy failed', { error: e?.message });
      toast.error('Could not copy — select the text and copy manually.');
    }
  };

  const handleKeyPress = (e) => {
    // An Enter that confirms an IME composition (Chinese, Japanese, Korean
    // input) is choosing a character, not sending. Without this the Chinese and
    // Japanese tutors sent half-typed messages. keyCode 229 covers Safari,
    // which reports isComposing=false on that keydown.
    if (e.nativeEvent?.isComposing || e.keyCode === 229) return;

    if (e.key === 'Enter') {
      if (e.shiftKey) {
        // Allow Shift+Enter for new line (don't prevent default)
        return;
      } else {
        // Enter without Shift sends the message
        e.preventDefault();
        handleSendMessage();
      }
    }
  };

  const retryTurn = async () => {
    const t = failedTurn;
    const convId = activeConversationId;
    if (t.unsaved) {
      if (await saveMessage(convId, t.unsaved)) setFailedTurn(convId, null);
      else toast.error('Still not saved. Check your connection.');
      return;
    }
    generateAIResponse(t.text, t.files, { conversationId: convId, mode: t.mode });
  };

  const handleSuggestionClick = (suggestion) => {
    setCurrentMessage(suggestion);
    // Auto-focus the input after setting the message
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
  };

  const getSubjectIcon = (subjectId) => {
    // Create comprehensive mapping based on subject content
    const iconMap = {
      // Sciences
      'biology': Microscope,
      'chemistry': Beaker,
      'physics': Atom,
      'environmental': Earth,
      'psychology': Brain,
      
      // Math
      'calculus': Calculator,
      'statistics': BarChart3,
      'precalculus': Calculator,
      
      // Computer Science
      'computer': Code,
      'computerScience': Code,
      'programming': Code,
      
      // Languages & Literature
      'english': BookOpen,
      'literature': BookOpen,
      'language': Languages,
      'composition': PenTool,
      'chinese': Languages,
      'french': Languages,
      'german': Languages,
      'italian': Languages,
      'japanese': Languages,
      'spanish': Languages,
      'latin': Scroll,
      
      // History & Social Sciences
      'history': Landmark,
      'government': Scale,
      'politics': Users,
      'geography': MapPin,
      'humanGeography': Globe,
      'worldHistory': Globe,
      'usHistory': Landmark,
      'europeanHistory': Landmark,
      
      // Economics
      'economics': Economics,
      'macroeconomics': TrendingUp,
      'microeconomics': BarChart3,
      
      // Arts
      'art': Palette,
      'studio': Brush,
      'drawing': PenTool,
      'design': Palette,
      'music': Music,
      
      // Other
      'research': FileText,
      'seminar': Users
    };
    
    // Find matching icon by checking if subject ID contains key terms
    const subjectLower = subjectId?.toLowerCase() || '';
    
    for (const [key, icon] of Object.entries(iconMap)) {
      if (subjectLower.includes(key.toLowerCase())) {
        return icon;
      }
    }
    
    // Additional specific mappings for exact matches
    if (subjectLower.includes('ap physics 1')) return Microscope;
    if (subjectLower.includes('ap physics 2')) return Atom;
    if (subjectLower.includes('mechanics')) return Calculator;
    if (subjectLower.includes('electricity') || subjectLower.includes('magnetism')) return Zap;
    if (subjectLower.includes('comparative')) return Globe;
    
    // Default fallback
    return BookOpen;
  };

  const getSubjectColor = (subjectId) => {
    // Create thematic color mapping based on subject area
    const colorMap = {
      // Sciences - GREEN
      'biology': 'from-success-500 to-emerald-600',
      'chemistry': 'from-success-600 to-success-700',
      'physics': 'from-emerald-500 to-success-600',
      'environmental': 'from-success-400 to-emerald-500',
      'psychology': 'from-success-500 to-teal-600',
      
      // Math - RED
      'calculus': 'from-error-500 to-error-600',
      'statistics': 'from-error-600 to-error-700',
      'precalculus': 'from-error-400 to-error-500',
      
      // Computer Science - GREEN (as it's often considered STEM/Science)
      'computer': 'from-success-600 to-emerald-700',
      'programming': 'from-emerald-600 to-success-700',
      
      // English & Literature - BLUE
      'english': 'from-blue-500 to-blue-600',
      'literature': 'from-blue-600 to-blue-700',
      'language': 'from-blue-400 to-blue-500',
      'composition': 'from-blue-500 to-blue-600',
      'chinese': 'from-blue-500 to-blue-600',
      'french': 'from-blue-400 to-blue-500',
      'german': 'from-blue-600 to-blue-700',
      'italian': 'from-blue-500 to-blue-600',
      'japanese': 'from-blue-400 to-blue-500',
      'spanish': 'from-blue-500 to-blue-600',
      'latin': 'from-blue-600 to-blue-700',
      
      // History & Social Sciences - ORANGE
      'history': 'from-orange-500 to-orange-600',
      'government': 'from-orange-600 to-orange-700',
      'politics': 'from-orange-500 to-error-500',
      'geography': 'from-orange-400 to-orange-500',
      'humanGeography': 'from-orange-500 to-orange-600',
      'worldHistory': 'from-orange-600 to-error-600',
      'usHistory': 'from-orange-500 to-orange-600',
      'europeanHistory': 'from-orange-500 to-orange-600',
      
      // Economics - ORANGE (Social Studies)
      'economics': 'from-orange-500 to-orange-600',
      'macroeconomics': 'from-orange-600 to-orange-700',
      'microeconomics': 'from-orange-500 to-orange-600',
      
      // Arts - Keep creative colors (not in main 4 categories)
      'art': 'from-purple-500 to-purple-600',
      'studio': 'from-purple-500 to-purple-600',
      'drawing': 'from-gray-500 to-gray-600',
      'design': 'from-purple-500 to-purple-600',
      'music': 'from-purple-500 to-purple-600',

      // Other
      'research': 'from-gray-600 to-gray-700',
      'seminar': 'from-gray-500 to-gray-600'
    };
    
    // Find matching color by checking if subject ID contains key terms
    const subjectLower = subjectId?.toLowerCase() || '';
    
    for (const [key, color] of Object.entries(colorMap)) {
      if (subjectLower.includes(key.toLowerCase())) {
        return color;
      }
    }
    
    // Specific overrides for exact matches
    if (subjectLower.includes('ap physics 1')) return 'from-success-500 to-emerald-600';
    if (subjectLower.includes('ap physics 2')) return 'from-emerald-500 to-success-600';
    if (subjectLower.includes('mechanics')) return 'from-success-600 to-emerald-700';
    if (subjectLower.includes('electricity') || subjectLower.includes('magnetism')) return 'from-success-500 to-success-700';
    if (subjectLower.includes('comparative')) return 'from-orange-500 to-orange-600';
    
    // Default fallback
    return 'from-gray-500 to-gray-600';
  };

  // Early return for subject selection
  if (!selectedSubject) {
    return (
      <div className="min-h-screen bg-base-950">
        <SubjectSelector />
      </div>
    );
  }

  // Get computed values (these are simple lookups, no need for useMemo)
  const SubjectIcon = getSubjectIcon(selectedSubject);
  const subjectColor = getSubjectColor(selectedSubject);

  return (
    <div className="h-below-header flex bg-base-950 relative">
      {/* Mobile Sidebar Overlay */}
      {showMobileSidebar && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setShowMobileSidebar(false)}
        />
      )}

      {/* Conversation sidebar: a drawer until lg, inline above it.
          It docks at lg rather than md because it is 320px wide — on an iPad
          in portrait (768px) that is 42% of the screen, which squeezed the
          composer down to 118px. Below lg the chat gets the full width and the
          sidebar opens over it. lg:z-10 keeps its resize handle, which
          straddles the edge, above the chat column. */}
      {selectedSubject && (
        <div
          style={{ width: liveWidth ?? sidebarWidth, maxWidth: '90vw', opacity: liveWidth !== null && liveWidth < SIDEBAR_HIDE_AT ? 0.5 : undefined }}
          className={`fixed lg:relative z-50 lg:z-10 h-full bg-base-850 lg:bg-base-850 border-r border-border flex flex-col transition-[transform,opacity,visibility] duration-300 ease-in-out ${sidebarHidden ? 'lg:hidden' : ''} ${showMobileSidebar ? 'translate-x-0 opacity-100' : 'invisible -translate-x-full opacity-0 lg:visible lg:translate-x-0 lg:opacity-100'}`}
        >
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize conversations. Drag far left to close."
            aria-valuenow={Math.round(liveWidth ?? sidebarWidth)}
            tabIndex={0}
            onPointerDown={startSidebarDrag}
            onKeyDown={nudgeSidebar}
            className="group absolute top-0 -right-2 z-10 h-full w-4 cursor-col-resize touch-none focus:outline-none"
          >
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-transparent group-hover:bg-primary-500/50 group-focus-visible:bg-primary-500" />
            <span className="absolute left-1/2 top-1/2 h-10 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-border-strong lg:opacity-0 lg:group-hover:opacity-100" />
          </div>
          {/* Sidebar Header */}
          <div className="p-3 sm:p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-semibold text-content-primary">Conversations</h3>
              <div className="flex items-center gap-1">
                {/* Close button for mobile */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileSidebar(false)}
                  aria-label="Close conversations"
                  className="text-content-secondary hover:text-content-primary lg:hidden"
                >
                  <X strokeWidth={1.5} className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleNewConversation();
                  }}
                  className="text-content-secondary hover:text-content-primary"
                  title={isGuest ? 'Start a fresh chat' : 'New conversation'}
                >
                  <Plus strokeWidth={1.5} className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <p className="text-sm text-content-muted mt-1">
              {getSubjectName(selectedSubject)}
            </p>
            {isGuest && (
              <button
                type="button"
                onClick={() => navigate('/login', { state: { from: location } })}
                className="mt-2 w-full text-left text-xs text-content-muted hover:text-content-primary bg-base-800 border border-border rounded-md px-2.5 py-1.5 transition-colors"
              >
                You're browsing as a guest. <span className="text-content-primary font-medium">Sign in</span> to save &amp; sync your chats.
              </button>
            )}
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {activeConversationId === DRAFT_CONVERSATION && (
              <div className="p-3 rounded-lg bg-base-800 border border-border-strong" aria-current="true">
                <p className="text-sm font-medium text-content-primary">New chat</p>
                <p className="text-xs text-content-muted mt-1">Saved when you send your first message</p>
              </div>
            )}
            {conversations.map((conversation) => (
              <motion.div
                key={conversation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`group relative p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  activeConversationId === conversation.id
                    ? 'bg-base-800 border border-border-strong'
                    : 'border border-transparent hover:bg-base-800/60'
                }`}
                onClick={() => {
                  if (!editingConversationId) {
                    handleConversationSelect(conversation.id);
                  }
                }}
                // Selecting a conversation was mouse-only: a bare onClick div,
                // so keyboard users could not switch threads at all. It also
                // contains a real options button, so aria-current (not a nested
                // role=button) conveys which thread is open.
                role="button"
                tabIndex={0}
                aria-current={activeConversationId === conversation.id ? 'true' : undefined}
                aria-label={`Open ${conversationLabel(conversation.name)}`}
                onKeyDown={(e) => {
                  // Enter on the options button inside is its own, not "open".
                  if (editingConversationId || e.target !== e.currentTarget) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleConversationSelect(conversation.id);
                  }
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0 mr-2">
                    {editingConversationId === conversation.id ? (
                      <div className="space-y-2">
                        <Input
                          aria-label="Chat name"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleRenameConversation(conversation.id, editingName);
                            } else if (e.key === 'Escape') {
                              cancelEditingConversation();
                            }
                          }}
                          className="text-sm bg-base-750 border-border-strong text-content-primary"
                          autoFocus
                        />
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRenameConversation(conversation.id, editingName);
                            }}
                            aria-label="Save name"
                            className="h-6 px-2 text-success-400 hover:text-success-400"
                          >
                            <Check strokeWidth={1.5} className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              cancelEditingConversation();
                            }}
                            aria-label="Cancel renaming"
                            className="h-6 px-2 text-error-400 hover:text-error-400"
                          >
                            <X strokeWidth={1.5} className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h4 className="text-sm font-medium text-content-primary truncate">
                          {conversationLabel(conversation.name)}
                        </h4>
                        <p className="text-xs text-content-muted mt-1 line-clamp-2">
                          {chatPreview(conversation)}
                        </p>
                        <p className="text-xs text-content-muted mt-1">
                          {conversation.createdAt.toLocaleDateString()}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Conversation Menu — rename/delete is signed-in only;
                      guests have a single localStorage thread per subject. */}
                  {user && !editingConversationId && (
                    <div className="relative">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowConversationMenu(
                            showConversationMenu === conversation.id ? null : conversation.id
                          );
                        }}
                        aria-label={`Options for ${conversationLabel(conversation.name)}`}
                        aria-expanded={showConversationMenu === conversation.id}
                        className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity h-6 w-6 p-0 text-content-muted hover:text-content-primary"
                      >
                        <MoreVertical strokeWidth={1.5} className="w-3 h-3" />
                      </Button>

                      {/* Dropdown Menu */}
                      {showConversationMenu === conversation.id && (
                        <motion.div
                          ref={revealMenu}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute right-0 top-6 z-50 bg-base-850 border border-border-strong rounded-lg shadow-raised py-1 min-w-[120px]"
                          data-conversation-menu
                        >
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              startEditingConversation(conversation.id, conversation.name);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-content-primary hover:bg-base-800 transition-colors"
                          >
                            <Edit3 strokeWidth={1.5} className="w-3 h-3" />
                            Rename
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              confirmDeleteConversation(conversation.id);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-error-400 hover:bg-base-800 transition-colors"
                          >
                            <Trash2 strokeWidth={1.5} className="w-3 h-3" />
                            Delete
                          </button>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header: one compact bar. Course and back link on the left, modes on
            the right on wide screens and on their own row on phones and iPad
            portrait. (It used to be a tall header plus a separate mode bar,
            ~300px on a phone before any chat showed.) */}
        <div className="bg-base-850 border-b border-border">
          <div className="px-2 sm:px-4 py-1.5 sm:py-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1 lg:flex-none">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileSidebar(true)}
                className="text-content-secondary hover:text-content-primary lg:hidden flex-shrink-0 p-2"
                aria-label="Show conversations"
              >
                <PanelLeftOpen strokeWidth={1.5} className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebar}
                className="text-content-secondary hover:text-content-primary hidden lg:flex flex-shrink-0 p-2"
                aria-label={sidebarHidden ? 'Show conversations' : 'Hide conversations'}
                title={sidebarHidden ? 'Show conversations' : 'Hide conversations'}
              >
                {sidebarHidden
                  ? <PanelLeftOpen strokeWidth={1.5} className="w-5 h-5" />
                  : <PanelLeftClose strokeWidth={1.5} className="w-5 h-5" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  // Tidy an older empty thread on the way out (drafts need nothing).
                  if (activeConversationId && conversations.length > 1) {
                    cleanupEmptyConversation(activeConversationId, conversations.length);
                  }
                  navigate('/ai-tutors');
                }}
                className="text-content-secondary hover:text-content-primary flex-shrink-0 px-2 gap-0.5"
                aria-label="Back to subjects"
                title="Back to subjects"
              >
                <ChevronLeft strokeWidth={1.5} className="w-5 h-5" aria-hidden="true" />
                <span className="hidden md:inline text-sm">Subjects</span>
              </Button>
              <div className={`p-1.5 bg-gradient-to-br ${subjectColor} rounded-sm flex-shrink-0`} aria-hidden="true">
                <SubjectIcon className="w-4 h-4 text-content-primary" />
              </div>
              <h1 className="text-base sm:text-lg font-semibold font-display text-content-primary truncate">
                {/* Phones get the course's fixed short form; the official name was cut off. */}
                <span className="sm:hidden">{shortSubjectName(selectedSubject)}</span>
                <span className="hidden sm:inline">{getSubjectName(selectedSubject)}</span>
              </h1>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 w-full lg:w-auto lg:ml-auto [@media(max-height:500px)]:w-auto overflow-x-auto no-scrollbar" role="group" aria-label="Tutor modes">
              {TUTOR_MODES.map((mode, i) => {
                // Summarize only works on an attached file, so it only shows
                // once there is one (it used to sit greyed out all the time).
                if (mode.requiresAttachment && uploadedFiles.length === 0) return null;
                const on = selectedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={on}
                    title={`${mode.hint} (${metaKeyLabel}${i + 1})`}
                    onClick={() => setSelectedMode(mode.id)}
                    className={`shrink-0 rounded-sm px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm transition-colors ${on ? 'bg-base-800 text-content-primary border border-border-strong' : 'border border-transparent text-content-secondary hover:text-content-primary hover:bg-base-800/60'}`}
                  >
                    <span className="hidden sm:inline">{mode.label}</span>
                    <span className="sm:hidden">{mode.short}</span>
                  </button>
                );
              })}
              <label
                className="shrink-0 ml-1 inline-flex items-center gap-1.5 px-1 text-xs sm:text-sm text-content-secondary cursor-pointer"
                title="Paste your own work and the tutor critiques your reasoning instead of just solving it"
              >
                <input type="checkbox" aria-label="Check my steps" checked={checkMySteps} onChange={(e) => setCheckMySteps(e.target.checked)} className="w-4 h-4" />
                <span className="hidden sm:inline">Check my steps</span>
                <span className="sm:hidden">Check steps</span>
              </label>
            </div>
          </div>
        </div>

      {/* Chat Area */}
      {/* `relative` is load-bearing, not cosmetic. Rendered answers contain ~60
          absolutely-positioned KaTeX spans; with this container left static,
          their containing block was the page wrapper, so overflow could not
          clip them. They escaped the scroll box and stretched the document to
          ~3100px — the blank space under the tutor, and the reason sending a
          message scrolled the whole page instead of the message list. */}
      <div ref={chatContainerRef} className="relative flex-1 overflow-y-auto scroll-touch">
        <div className={`${chatWidth} mx-auto p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6`}>
          {/* A blank chat: starter cards built from the course's units. */}
          {visibleMessages.length === 0 && !isTyping && activeConversationId && (
            <TutorEmptyState
              course={course}
              subjectName={getSubjectName(selectedSubject)}
              disabled={isTyping}
              onStart={(ask) => handleSendMessage(ask)}
            />
          )}

          {/* Messages. Keyed by conversation so switching chats swaps the list
              outright; otherwise the old thread's messages lingered on screen
              playing exit animations after the new chat was already active. */}
          <AnimatePresence key={activeConversationId || 'none'}>
            {visibleMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                data-msg
              >
                <div className={`flex gap-3 ${chatWidth} min-w-0 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-sm flex items-center justify-center ${
                      message.type === 'user'
                        ? 'bg-base-750'
                        : 'bg-base-800 border border-border'
                    }`}>
                      {message.type === 'user' ? (
                        <User strokeWidth={1.5} className="w-5 h-5 text-content-primary" />
                      ) : (
                        <Bot strokeWidth={1.5} className="w-5 h-5 text-content-primary" />
                      )}
                    </div>
                  </div>

                  {/* Message Content */}
                  {/* min-w-0 is load-bearing. A flex item defaults to
                      min-width:auto, so this column refused to shrink below its
                      content's min-content width and the whole message row ran
                      ~30px past the viewport on a phone — giving the chat its
                      own horizontal scrollbar. */}
                  <div className={`flex-1 min-w-0 ${sidebarHidden ? 'max-w-4xl' : 'max-w-2xl'}`}>
                    <Card className={`${
                      message.type === 'user'
                        ? 'bg-base-750 text-content-primary border border-border'
                        : 'bg-base-850 border border-border-strong'
                    }`}>
                      <CardContent className="p-4">
                        {message.type === 'user' ? (
                          <div>
                            <p className="text-sm leading-relaxed whitespace-pre-wrap text-content-primary">
                              {message.content}
                            </p>
                            
                            {/* Display uploaded files */}
                            {message.files && message.files.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {message.files.map((file, index) => (
                                  <div key={index} className="flex items-center gap-2 p-2 bg-base-850/50 rounded-lg">
                                    {file.category === 'image' ? (
                                      <Image strokeWidth={1.5} className="w-4 h-4 text-content-muted" />
                                    ) : (
                                      <FileText strokeWidth={1.5} className="w-4 h-4 text-content-muted" />
                                    )}
                                    <span className="text-xs text-content-muted">{file.name}</span>
                                    <span className="text-xs text-content-muted">
                                      ({Math.round(file.size / 1024)}KB)
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          message.responseType === 'mcq' && message.mcq ? (
                            <>
                            {message.intro && <MarkdownRenderer content={message.intro} className="text-sm leading-relaxed text-content-primary mb-4" />}
                            <MCQSet
                              mcqs={message.mcqs || [message.mcq]}
                              saveKey={message.id}
                              onPractice={(topics) => { setSelectedMode('Practice MCQ'); handleSuggestionClick(`5 questions on ${topics.join(', ')}`); }}
                              onSelect={async (mcq, choiceIdx) => {
                                try {
                                  const correct = typeof mcq.correctIndex === 'number' ? (choiceIdx === mcq.correctIndex) : null;
                                  // Guests have no Firestore conversation to attach MCQ
                                  // analytics to — skip the write for them.
                                  if (user) {
                                    await addDoc(collection(db, 'conversations', activeConversationId, 'mcqResponses'), {
                                      question: mcq.question,
                                      choiceIndex: choiceIdx,
                                      correctIndex: mcq.correctIndex,
                                      correct,
                                      createdAt: serverTimestamp()
                                    });
                                  }
                                } catch (e) {
                                  console.error('Failed to save MCQ response', e);
                                }
                              }}
                            />
                            </>
                          ) : (
                            <MarkdownRenderer 
                              content={message.content}
                              className={`text-sm leading-relaxed ${
                                message.type === 'user' ? 'text-base-950' : 'text-content-primary'
                              }`}
                            />
                          )
                        )}
                        
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mt-2">
                          <div className="text-xs text-content-muted flex items-center gap-1.5 min-w-0 flex-1">
                            <span className="flex-shrink-0">
                              {message.timestamp.toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                            {/* Which model actually answered. Shown per-message
                                because it can differ from the picker (and from
                                the message above it) whenever a fallback fires. */}
                            {message.type === 'ai' && message.model && (
                              <span
                                className="truncate opacity-70"
                                title={`Answered by ${message.model}`}
                              >
                                · {message.model}
                              </span>
                            )}
                          </div>
                          {/* Copy an explanation without selecting it by hand —
                              students routinely want the worked steps in their
                              own notes, and dragging to select a long markdown
                              answer on mobile is close to impossible. */}
                          {message.type === 'ai' && !message.mcq && (
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(message.id, message.content)}
                              aria-label={copiedMessageId === message.id ? 'Copied' : 'Copy this answer'}
                              title={copiedMessageId === message.id ? 'Copied' : 'Copy'}
                              // min-h-[24px] meets the WCAG 2.5.8 target minimum. Unlike the inline
                              // prose links nearby (exempt as "in a sentence"), this is a
                              // standalone control, so the exception does not apply.
                              className="text-xs text-content-muted hover:text-content-primary transition-colors inline-flex items-center gap-1 px-1.5 py-0.5 min-h-[24px] rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-content-muted"
                            >
                              {copiedMessageId === message.id ? (
                                <><Check strokeWidth={1.5} className="w-3.5 h-3.5" /> Copied</>
                              ) : (
                                <><Copy strokeWidth={1.5} className="w-3.5 h-3.5" /> Copy</>
                              )}
                            </button>
                          )}
                          {/* Rate this reply: sends the whole chat and a note to us. */}
                          {message.type === 'ai' && (
                            <ReplyFeedback
                              reply={message}
                              messages={messages}
                              meta={{ subject: getSubjectName(selectedSubject), mode: selectedMode, conversationId: activeConversationId }}
                              user={user}
                            />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Follow-ups for the latest answer. They fill the box (and pick the
              mode) without sending, so the student can edit first. */}
          {!isTyping && !failedTurn && lastVisible?.type === 'ai' && !lastVisible.mcq && !/```apex-retry/.test(String(lastVisible.content || '')) && (
            <div className="flex flex-wrap gap-2 sm:pl-[52px]" role="group" aria-label="Follow-up ideas">
              {[
                { label: 'Quiz me on this', text: '5 questions on what you just explained', mode: 'Practice MCQ' },
                { label: 'Explain more simply', text: 'Explain that more simply, with an everyday example.', mode: 'Explain' },
                { label: 'Show me a visual', text: 'Show me that as a visual: a diagram, chart or animation, whichever fits best.', mode: 'Explain' },
              ].map((f) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={() => { setSelectedMode(f.mode); handleSuggestionClick(f.text); }}
                  className="rounded-full border border-border bg-base-850 hover:bg-base-800 hover:border-border-strong px-3 py-1.5 text-xs sm:text-sm text-content-secondary hover:text-content-primary transition-colors"
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}

          {/* A reply that failed: retry in place instead of retyping. */}
          {failedTurn && (failedTurn.retrySpec ? (
            <RetryCountdown spec={failedTurn.retrySpec} busy={failedTurn.busy} since={failedTurn.at} onRetry={retryTurn} className="sm:ml-[52px]" />
          ) : (
            <div role="alert" className={`flex flex-wrap items-center gap-3 rounded-md border px-3 py-2.5 sm:ml-[52px] ${failedTurn.stopped || failedTurn.unanswered ? 'border-border bg-base-850' : 'border-warning-500/40 bg-warning-900/20'}`}>
              <div className="text-sm text-content-secondary flex-1 min-w-[12rem]">
                {failedTurn.unsaved ? (
                  <>
                    <p className="mb-2 font-medium text-content-primary">This answer couldn't be saved. It will be gone if you leave this page.</p>
                    {failedTurn.unsaved.mcqs
                      ? <MCQSet mcqs={failedTurn.unsaved.mcqs} saveKey={failedTurn.unsaved.id} />
                      : <MarkdownRenderer content={failedTurn.unsaved.content} className="text-sm text-content-primary" />}
                  </>
                ) : failedTurn.refused ? failedTurn.refused
                  : failedTurn.limited ? "Your AI limit is used up, so this wasn't answered."
                    : failedTurn.stopped ? 'You stopped this answer.'
                      : failedTurn.unanswered ? "This question hasn't been answered."
                        : "The tutor couldn't answer that just now."}
              </div>
              {!failedTurn.refused && (
                <button
                  type="button"
                  onClick={retryTurn}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-base-800 hover:bg-base-750 px-3 py-1.5 text-sm text-content-primary"
                >
                  <RefreshCw strokeWidth={1.5} className="w-4 h-4" aria-hidden="true" /> {failedTurn.unsaved ? 'Save again' : 'Try again'}
                </button>
              )}
            </div>
          ))}

          {/* Typing indicator / the answer as it streams. No exit fade: the
              saved answer appears in the same frame, and a fading copy showed
              the answer twice for a moment. */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="w-10 h-10 rounded-sm bg-base-800 border border-border flex items-center justify-center">
                  <Bot strokeWidth={1.5} className="w-5 h-5 text-content-primary" />
                </div>
                <Card className="bg-base-850 border border-border-strong min-w-0 flex-1 max-w-2xl">
                  <CardContent className="p-4">
                    {liveView && (
                      <MarkdownRenderer content={liveView.text} className="text-sm leading-relaxed text-content-primary" />
                    )}
                    <div className={`flex items-center gap-1 ${liveView?.text ? 'mt-2' : ''}`} aria-live="polite">
                      <span className="text-sm text-content-secondary">{liveStatus}</span>
                      <div className="flex gap-1 ml-2">
                        <motion.div
                          className="w-1.5 h-1.5 bg-content-muted rounded-full"
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                        />
                        <motion.div
                          className="w-1.5 h-1.5 bg-content-muted rounded-full"
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.div
                          className="w-1.5 h-1.5 bg-content-muted rounded-full"
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
        </div>
      </div>

      {/* Enhanced Input Area */}
      <div className="bg-base-850 border-t border-border shadow-raised pb-16 md:pb-0">
        {/* Short screens (a phone on its side): header, modes and composer
            left 56px for the chat itself. */}
        <div className={`${chatWidth} mx-auto p-3 sm:p-4 md:p-6 [@media(max-height:500px)]:!p-2`}>
          {/* Display uploaded files */}
          {/* Persistent, ref'd file input. Must stay mounted — see handleFileSelect. */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            // No .doc/.docx: nothing here can read Word files, so the tutor only
            // ever saw the file name while the student assumed it read the essay.
            accept="image/*,.pdf,.txt,.csv,.tsv,.json,.md"
            onChange={handleFileInputChange}
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
          />
          {filesProcessing > 0 && (
            <div className="flex items-center gap-2 text-body-sm text-content-muted mb-2">
              <span className="w-3 h-3 border-2 border-content-muted border-t-transparent rounded-full animate-spin" />
              Reading {filesProcessing} file{filesProcessing === 1 ? '' : 's'}…
            </div>
          )}
          {uploadedFiles.length > 0 && (
            <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-base-800 rounded-lg border border-border-strong">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm text-content-secondary font-medium">Attached:</span>
                <button
                  onClick={() => setUploadedFiles([])}
                  className="text-xs text-content-muted hover:text-content-primary"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-base-750 rounded-lg border border-border-strong"
                  >
                    {file.category === 'image' ? (
                      <Image strokeWidth={1.5} className="w-3 h-3 sm:w-4 sm:h-4 text-content-muted" />
                    ) : (
                      <FileText strokeWidth={1.5} className="w-3 h-3 sm:w-4 sm:h-4 text-success-400" />
                    )}
                    <span className="text-xs sm:text-sm text-content-primary truncate max-w-[100px] sm:max-w-none">{file.name}</span>
                    <span className="text-xs text-content-muted hidden sm:inline">
                      ({Math.round(file.size / 1024)}KB)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleFileRemove(file)}
                      aria-label={`Remove ${file.name}`}
                      className="ml-1 sm:ml-2 text-content-muted hover:text-error-400"
                    >
                      <X strokeWidth={1.5} className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* One box: the text on top, controls underneath. The text gets the
              full width at every size (it was squeezed beside four controls,
              171px on a phone and 318px on an iPad in portrait). */}
          <div className="rounded-lg border border-border-strong bg-base-800 focus-within:border-content-muted transition-colors">
            <textarea
              ref={inputRef}
              placeholder={`Ask about ${getSubjectName(selectedSubject)}...`}
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              rows={1}
              aria-label={`Ask about ${getSubjectName(selectedSubject)}`}
              // 16px text on touch screens: smaller makes iOS Safari zoom in on focus.
              className="block w-full resize-none bg-transparent px-3 pt-3 pb-1 text-base md:text-sm lg:text-base text-content-primary placeholder:text-content-muted focus:outline-none min-h-[2.75rem] max-h-40 [field-sizing:content]"
            />
            <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 pb-1.5">
              <button
                type="button"
                onClick={handleFileSelect}
                className="p-2 rounded-md text-content-secondary hover:text-content-primary hover:bg-base-750"
                title="Attach file"
                aria-label="Attach file"
              >
                <Paperclip strokeWidth={1.5} className="w-5 h-5" />
              </button>
              {/* Puter models (vendor-prefixed ids) answer on the student's own
                  account, where Fast/Thinking means nothing. */}
              {!isGuest && !String(selectedModel || '').includes('/') && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={thinking}
                  aria-label="Thinking mode"
                  title={thinking ? 'Thinking: slower, reasons through harder problems, and uses twice as much of your AI limit. Click for Fast.' : 'Fast: answers in about 2 seconds. Click for Thinking (uses twice as much of your AI limit).'}
                  onClick={() => pickThinking(!thinking)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs sm:text-sm transition-colors ${thinking ? 'border-primary-500/40 bg-primary-500/10 text-primary-400' : 'border-border bg-base-850 hover:bg-base-750 text-content-secondary'}`}
                >
                  {thinking
                    ? <Brain className="w-3.5 h-3.5" strokeWidth={1.5} />
                    : <Zap className="w-3.5 h-3.5 text-content-muted" strokeWidth={1.5} />}
                  <span>{thinking ? 'Thinking' : 'Fast'}</span>
                </button>
              )}
              <ModelSelector
                value={selectedModel}
                onChange={(m) => { setSelectedModel(m); saveSelectedModel(m); }}
                compact
                dropUp
              />
              <div className="ml-auto flex items-center gap-2">
              <span className="hidden [@media(hover:hover)]:md:inline text-xs text-content-muted">
                Enter to send · Shift + Enter for a new line
              </span>
              {isTyping ? (
                <button
                  type="button"
                  onClick={() => stopRefs.current.get(activeConversationId)?.abort()}
                  aria-label="Stop the answer"
                  title="Stop"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-base-850 hover:bg-base-750 px-3 py-2 text-sm text-content-primary"
                >
                  <Square strokeWidth={1.5} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSendMessage();
                  }}
                  disabled={(!currentMessage.trim() && uploadedFiles.length === 0) || filesProcessing > 0 || !!usageBlock}
                  aria-label="Send message"
                  title="Send (Enter)"
                  className="inline-flex items-center justify-center rounded-md bg-content-primary text-base-950 hover:opacity-90 disabled:opacity-40 px-3.5 py-2"
                >
                  <Send strokeWidth={1.5} className="w-4 h-4" />
                </button>
              )}
              </div>
            </div>
          </div>

          {usageGen && (
            usageBlock ? (
              <div className="mt-2.5 p-2.5 rounded-md bg-base-800 border border-border flex items-center justify-between gap-3">
                <span className="text-xs text-content-secondary">
                  You've used 100% of your {usageBlock === usageGen.week ? 'weekly' : '5-hour'} AI limit. It resets in {aiUsageLimiter.humanizeUntil(usageBlock.resetAt || Date.now())}.
                </span>
                {isGuest && (
                  <Button onClick={() => navigate('/login', { state: { from: location } })} className="h-8 px-3 text-xs flex-shrink-0">
                    Sign in for more
                  </Button>
                )}
              </div>
            ) : (
              <div className="mt-2.5 text-xs text-content-muted flex items-center gap-1.5 flex-wrap">
                <span>
                  {usageGen.fiveHour.pct}% of your 5-hour AI limit used
                  {usageGen.week.pct > usageGen.fiveHour.pct ? ` · ${usageGen.week.pct}% of this week's` : ''}.
                </span>
                {isGuest && (
                  <button
                    type="button"
                    onClick={() => navigate('/login', { state: { from: location } })}
                    className="text-content-primary font-medium hover:underline"
                  >
                    Sign in for a bigger limit
                  </button>
                )}
              </div>
            )
          )}

        </div>
      </div>
      {showCalculator && (
        <CalculatorPad onClose={() => setShowCalculator(false)} />
      )}
      </div>
    </div>
  );
};

// "/ai-tutors/foo" opened a tutor called "foo" that search engines could list.
export default function AITutorsPage() {
  const { subject } = useParams();
  return subject && !resolveSubjectKey(subject) ? <NotFound /> : <AITutors />;
}
