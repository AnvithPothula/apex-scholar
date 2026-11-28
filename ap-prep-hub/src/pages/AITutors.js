import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  PanelLeftOpen
} from 'lucide-react';
import { Card, CardContent, Button, Input } from '../components/ui/UIComponents';
import MCQCard from '../components/tutors/MCQCard.jsx';
import CalculatorPad from '../components/tools/CalculatorPad.jsx';
import { cedSearch } from '../services/cedSearch';
import { extractPdfTextFromBase64 } from '../services/pdfUtils';
import SubjectSelector from '../components/tutors/SubjectSelector.jsx';
import MarkdownRenderer from '../components/MarkdownRenderer.jsx';
import ModelSelector, { getDefaultModel, saveSelectedModel, getModelLabel } from '../components/ui/ModelSelector.jsx';
import { scoringBriefFor, dropStrayScoreBlock } from '../utils/apScore';
import { dragWidth, releaseSidebar, SIDEBAR_MIN, SIDEBAR_DEFAULT, SIDEBAR_HIDE_AT } from '../utils/sidebarDrag';
import { apexSiteBrief } from '../constants/apexFeatures';
import { languageDirective } from '../constants/languageDirective';
import { getScoreModel } from '../constants/apScoreModels';
import { subjects, subjectSlug, shortSubjectName } from '../constants/subjects';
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
import { nextSessionNumber } from './conversationNaming';
import { promptBudget, briefCurriculum } from '../services/promptBudget';
import { parseSingleMcq } from '../services/ai/mcqGenerator';
import errorLogger from '../utils/errorLogger';
import { recordTutorMessage } from '../services/activityTracker';
import { widgetDirective, WALKTHROUGH_DIRECTIVE } from '../services/tutorWidgets';
import aiUsageLimiter from '../services/aiUsageLimiter';
import useAiUsage from '../hooks/useAiUsage';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { canonicalFor } from '../utils/pageMeta';
import { requiredMaterialsFor } from '../constants/requiredMaterials';

/**
 * Tutor answer modes.
 *
 * Previously four bare strings inline in the JSX plus a second copy in the
 * Cmd+1..4 shortcut map — two lists that could drift, and nothing told the
 * student what a mode did or that the shortcuts existed at all.
 */
const TUTOR_MODES = [
  { id: 'Explain', label: 'Explain', short: 'Explain', hint: 'Teach the concept step by step' },
  { id: 'Practice MCQ', label: 'Practice MCQ', short: 'MCQ', hint: 'Generate an exam-style multiple choice question' },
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
    () => (urlSubject ? resolveSubjectKey(urlSubject) || urlSubject : null)
  );
  // Each subject's tutor page is titled with the course's official name.
  useDocumentMeta({
    title: selectedSubject ? `${getSubjectName(selectedSubject)} AI Tutor — Apex Scholar` : undefined,
    canonical: selectedSubject ? canonicalFor(`/ai-tutors/${subjectSlug(selectedSubject) || selectedSubject}`) : undefined,
  });
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  // Which conversation `messages` belongs to. When the active chat changes
  // there is one render where `messages` still holds the OLD thread; gating on
  // this keeps that thread off screen (it used to linger for seconds playing
  // exit animations) and out of the AI's conversation history.
  const [messagesOwner, setMessagesOwner] = useState(null);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const isTypingRef = useRef(false);
  isTypingRef.current = isTyping;
  const [editingConversationId, setEditingConversationId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [showConversationMenu, setShowConversationMenu] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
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
  const [subjectSuggestionsState, setSubjectSuggestionsState] = useState([]);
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
  // Consecutive AI failures, so the retry countdown backs off across messages
  // instead of promising the same 60 seconds after the fifth 502 in a row.
  const aiFailureStreak = useRef(0);
  // Guards double-clicks on "New chat" — see handleNewConversation.
  const newConversationInFlight = useRef(false);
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
    setCurrentMessage(prefill);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [activeConversationId]);

  // Load subject suggestions when selectedSubject changes
  useEffect(() => {
    let cancelled = false;
    if (selectedSubject) {
      getSubjectSuggestions(selectedSubject).then(suggestions => {
        if (!cancelled) setSubjectSuggestionsState(suggestions);
      });
    }
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  const cleanupEmptyConversation = useCallback(async (conversationId, totalConversations) => {
    if (!conversationId || totalConversations <= 1) {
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

  // Helper function to create the first conversation for a subject
  const createFirstConversation = useCallback(async (subjectId) => {
    if (!user) return;
    
    const curriculumData = await getCurriculumData(subjectId);
    const subjectName = curriculumData?.name || subjectId;
    const sessionNumber = 1;
    
    const newConversation = {
      name: `${subjectName} - Session ${sessionNumber}`,
      subject: subjectId,
      lastMessage: '',
      userId: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    try {
      // Save conversation to Firebase
      const docRef = await addDoc(collection(db, 'conversations'), newConversation);
      const conversationId = docRef.id;
      
      // Set this as the active conversation immediately
      setActiveConversationId(conversationId);
      
      // Create welcome message
      const welcomeMessage = {
        id: `${conversationId}_welcome`,
        type: 'ai',
        content: `Hello! I'm your specialized AI tutor for ${subjectName}. I'm here to help you master this AP subject with personalized explanations, practice problems, and study strategies tailored to the College Board curriculum. What would you like to learn about today?`,
        timestamp: new Date(),
        createdAt: serverTimestamp(),
        suggestions: await getSubjectSuggestions(subjectId)
      };

      // Save welcome message to Firebase
      await addDoc(collection(db, 'conversations', conversationId, 'messages'), welcomeMessage);
      
      console.log('Created new conversation and set as active:', conversationId);
      return conversationId;
    } catch (error) {
      console.error('Error creating first conversation:', error);
      return null;
    }
  }, [user]);

  // Load conversations from Firebase
  const loadConversations = useCallback(async (userId, subject) => {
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
        setConversations(conversationsList);

        // Open the most recent conversation only when nothing valid is open.
        // This listener fires on EVERY change to any conversation, and it used
        // to force-select the newest one each time — so renaming or deleting a
        // chat you weren't in yanked you into it, and the empty-chat cleanup
        // then deleted the chat you had just been in.
        if (conversationsList.length > 0) {
          setActiveConversationId((current) =>
            current && conversationsList.some((c) => c.id === current)
              ? current
              : conversationsList[0].id
          );
        } else {
          // No conversations exist, create a new one
          console.log('No conversations found, creating new one...');
          await createFirstConversation(subject);
        }
      }, (error) => {
        // Silently handle permission errors during auth transitions
        if (error.code === 'permission-denied') {
          errorLogger.debug('Conversations listener detached (auth transition)', { error: error.message });
        } else {
          console.error('Error in conversations listener:', error);
        }
      });

      return unsubscribe;
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  }, [createFirstConversation]);

  // Guest equivalent of createFirstConversation + loadConversations: a single
  // localStorage-backed conversation per subject, seeded with a welcome message.
  const initGuestConversation = useCallback(async (subjectId) => {
    const curriculumData = await getCurriculumData(subjectId);
    const subjectName = curriculumData?.name || subjectId;
    const convId = guestConversationId(subjectId);
    const welcomeMessage = {
      id: `${convId}_welcome`,
      type: 'ai',
      content: `Hello! I'm your specialized AI tutor for ${subjectName}. I'm here to help you master this AP subject with personalized explanations, practice problems, and study strategies tailored to the College Board curriculum. What would you like to learn about today?`,
      timestamp: new Date(),
      suggestions: await getSubjectSuggestions(subjectId),
    };
    // ensureGuestConversation only applies the welcome message when creating
    // the thread for the first time; an existing thread is returned untouched.
    const conv = ensureGuestConversation(subjectId, `${subjectName} - Guest session`, welcomeMessage);
    setConversations([{
      ...conv,
      createdAt: conv.createdAt ? new Date(conv.createdAt) : new Date(),
      updatedAt: conv.updatedAt ? new Date(conv.updatedAt) : new Date(),
    }]);
    setActiveConversationId(convId);
  }, []);

  const handleNewConversation = async () => {
    console.log('New conversation clicked, selectedSubject:', selectedSubject);

    if (!selectedSubject) {
      console.error('No subject selected');
      return;
    }

    // Guests have a single thread per subject — "new chat" just clears it.
    if (!user) {
      clearGuestConversation(selectedSubject);
      setMessages([]);
      await initGuestConversation(selectedSubject);
      return;
    }

    // This function awaits four round trips before the new conversation
    // exists. Two fast clicks therefore created TWO conversations, and the
    // second one usually stayed empty forever. A ref, not state, because the
    // guard has to hold within a single tick.
    if (newConversationInFlight.current) {
      console.log('New conversation already being created; ignoring click');
      return;
    }
    newConversationInFlight.current = true;
    try {

    // If the chat you are already looking at is empty, "New chat" has nothing
    // to do. Creating another one here is what produced the trail of empty
    // "Session N" threads: the old cleanup only ran when more than one
    // conversation existed, so the first empty was never collected.
    if (activeConversationId && await isConversationEmpty(activeConversationId)) {
      console.log('Current conversation is already empty; not creating another');
      return;
    }

    // Clean up current conversation if it's empty before creating a new one
    if (activeConversationId && conversations.length > 1) {
      console.log('Cleaning up current conversation before creating new one...');
      await cleanupEmptyConversation(activeConversationId, conversations.length);
    }
    
    const curriculumData = await getCurriculumData(selectedSubject);
    const subjectName = curriculumData?.name || selectedSubject;
    // Number from the HIGHEST existing session, not the count. After deleting a
    // conversation the count goes down and the next session reused a name that
    // was already on screen.
    const sessionNumber = nextSessionNumber(conversations);
    
    const newConversation = {
      name: `${subjectName} - Session ${sessionNumber}`,
      subject: selectedSubject,
      lastMessage: ''
    };
    
    // Save to Firebase (user is guaranteed to exist due to auth protection)
    const conversationId = await saveConversation(newConversation);
    if (!conversationId) {
      console.error('Failed to save conversation');
      return;
    }
    
    setActiveConversationId(conversationId);
    
    const welcomeMessage = {
      id: `${conversationId}_welcome`,
      type: 'ai',
      content: `Hello! I'm your specialized AI tutor for ${subjectName}. I'm here to help you master this AP subject with personalized explanations, practice problems, and study strategies tailored to the College Board curriculum. What would you like to learn about today?`,
      timestamp: new Date(),
      suggestions: await getSubjectSuggestions(selectedSubject)
    };

    // Save welcome message to Firebase
    await saveMessage(conversationId, welcomeMessage);
    } finally {
      newConversationInFlight.current = false;
    }
  };

  // Initialize conversations when user or subject changes
  useEffect(() => {
    let unsubscribe = null;
    let cancelled = false;
    if (user && selectedSubject) {
      loadConversations(user.uid, selectedSubject).then(unsub => {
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
  }, [user, selectedSubject, loadConversations, initGuestConversation]);

  // Load messages when active conversation changes.
  //
  // `messagesEpoch` exists purely so a dead listener can be revived: Firestore
  // terminates a listener that errors, and activeConversationId does not change
  // when that happens, so without this the effect would never re-run and the
  // chat would silently stop updating for the rest of the session (A30).
  useEffect(() => {
    let unsubscribe = null;
    let cancelled = false;

    if (activeConversationId) {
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

  // Keyboard-first shortcuts
  useEffect(() => {
    const handler = (e) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (meta && e.key.toLowerCase() === 'u') {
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
    // Deps intentionally empty: handler only uses stable refs (inputRef) and state
    // setters (setSelectedMode), which don't change between renders. Including
    // handleFileSelect would cause the listener to re-attach on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

    const onScroll = () => { stick = atBottom(); };
    el.addEventListener('scroll', onScroll, { passive: true });

    // A reply taller than the pane opens at its first line: pinned to the
    // bottom, a Practice MCQ showed only its options with the stem scrolled
    // off. Then it stops following so later reflows (KaTeX) don't drag it.
    const ro = new ResizeObserver(() => {
      if (awaitingReplyRef.current) stick = true;
      if (!stick) return;
      const last = content.lastElementChild;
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
    };
  }, [selectedSubject]);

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
  }, [activeConversationId]);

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
        errors.push(`Failed to process ${file.name}: ${error.message}`);
      }
    }
    
    if (errors.length > 0) {
      toast.error(`Some files could not be processed:\n${errors.join('\n')}`);
    }
    
    if (processedFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...processedFiles]);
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
          if (file.type.startsWith('image/')) {
            // For images, store as base64 for Gemini Vision
            processedFile.data = result.split(',')[1]; // Remove data:image/xxx;base64, prefix
            processedFile.mimeType = file.type;
            processedFile.category = 'image';
          } else if (file.type === 'application/pdf') {
            processedFile.data = result.split(',')[1];
            processedFile.mimeType = file.type;
            processedFile.category = 'document';
          } else if (isTextFile(file)) {
            // For text files, store as text content
            processedFile.content = result;
            processedFile.category = 'text';
          } else {
            // For other files, store as base64 and attempt text extraction
            processedFile.data = result.split(',')[1];
            processedFile.mimeType = file.type;
            processedFile.category = 'document';
          }

          resolve(processedFile);
        } catch (error) {
          reject(new Error(`Failed to process file content: ${error.message}`));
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
      setCurrentMessage('');
      setUploadedFiles([]);
      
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
      setCurrentMessage('');
      setUploadedFiles([]);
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
      setMessages(prev => [...prev, withTs]);
      const content = String(message.content || '');
      setConversations(prev => prev.map(c => c.id === conversationId
        ? { ...c, lastMessage: content.slice(0, 50) + (content.length > 50 ? '...' : ''), updatedAt: new Date() }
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
      // Persist suggestions for welcome messages so they survive page reload
      if (Array.isArray(message.suggestions) && message.suggestions.length > 0) {
        messageData.suggestions = message.suggestions;
      }
      // Persist MCQ data so it survives page reload
      if (message.responseType) {
        messageData.responseType = message.responseType;
      }
      if (message.mcq) {
        messageData.mcq = message.mcq;
      }
      // Which model answered — persisted so the attribution survives a reload
      // rather than silently vanishing from older messages.
      if (message.model) {
        messageData.model = message.model;
      }
      
      console.log('Saving message to Firebase...', { conversationId, messageId: messageData.id });
      const docRef = await addDoc(collection(db, 'conversations', conversationId, 'messages'), messageData);
      console.log('Message saved successfully with ID:', docRef.id);
      
      // Update conversation's last message and updated time. Not for the
      // student's own message: the reply a few seconds later overwrites both
      // fields, and each update is a Firestore write plus a read on every open
      // conversation list (free plan: 20,000 writes a day for the whole site).
      if (message.type !== 'user') {
        await updateDoc(doc(db, 'conversations', conversationId), {
          lastMessage: message.content.slice(0, 50) + (message.content.length > 50 ? '...' : ''),
          updatedAt: serverTimestamp()
        });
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
        name: newName.trim(),
        updatedAt: serverTimestamp()
      });
      
      setEditingConversationId(null);
      setEditingName('');
      console.log('Conversation renamed successfully');
    } catch (error) {
      console.error('Error renaming conversation:', error);
    }
  };

  const handleDeleteConversation = async (conversationId) => {
    if (!user || !conversationId) return;
    
    // Prevent deleting the last conversation
    if (conversations.length <= 1) {
      console.log('Cannot delete the last conversation');
      toast.warning('You must have at least one conversation. This is the last conversation for this subject.');
      setShowConversationMenu(null);
      return;
    }
    
    try {
      // Delete all messages in this conversation
      const messagesRef = collection(db, 'conversations', conversationId, 'messages');
      const messagesSnapshot = await getDocs(messagesRef);
      
      const deletePromises = messagesSnapshot.docs.map(messageDoc => 
        deleteDoc(messageDoc.ref)
      );
      await Promise.all(deletePromises);
      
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
          setActiveConversationId(null);
          setMessages([]);
        }
      }
      
      setShowConversationMenu(null);
      console.log('Conversation deleted successfully');
    } catch (error) {
      console.error('Error deleting conversation:', error);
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
    // Check if this is the last conversation
    if (conversations.length <= 1) {
      toast.warning('You must have at least one conversation. This is the last conversation for this subject.');
      setShowConversationMenu(null);
      return;
    }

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

  const getSubjectSuggestions = async (subjectId) => {
    console.log('Getting suggestions for subject:', subjectId);

    // Get curriculum-based suggestions for more accurate tutoring
    const curriculumData = await getCurriculumData(subjectId);
    console.log('Curriculum data:', curriculumData);
    
    if (curriculumData && curriculumData.units) {
      // Generate suggestions based on actual curriculum units
      const unitBasedSuggestions = curriculumData.units.slice(0, 3).map(unit => 
        `Explain ${unit.name.toLowerCase()}`
      );
      
      const topicSuggestions = curriculumData.units.slice(0, 2).flatMap(unit =>
        (Array.isArray(unit.topics) ? unit.topics : []).slice(0, 1).map(topic => `Help me understand ${String(topic).toLowerCase()}`)
      );

      // "Create a study schedule" used to be offered here, but a subject tutor
      // is told to refuse anything outside its subject, so clicking it got a
      // refusal. The scheduler lives on its own page.
      return [
        ...unitBasedSuggestions,
        ...topicSuggestions,
        `Show me the scoring rubric for the ${curriculumData.name} free-response questions`,
        `Prepare for the ${curriculumData.name} exam`,
      ].slice(0, 6);
    }
    
    // Fallback suggestions by subject
    const suggestions = {
      'biology': [
        'Explain cellular respiration',
        'How does DNA replication work?', 
        'What are the mechanisms of evolution?',
        'Help me understand photosynthesis',
        'Explain enzyme function and kinetics',
        'What is gene expression regulation?'
      ],
      'chemistry': [
        'Explain chemical bonding types',
        'How do I balance equations?',
        'What is thermodynamics in chemistry?',
        'Help with stoichiometry calculations',
        'Explain acids and bases',
        'What are reaction mechanisms?'
      ],
      'physics1': [
        'Explain Newton\'s laws clearly',
        'How do I solve kinematics problems?',
        'What is conservation of energy?',
        'Help with circular motion',
        'Explain momentum and collisions',
        'What are simple harmonic motion basics?'
      ],
      'calculusAB': [
        'Explain derivatives step-by-step',
        'How do I find limits?',
        'What is integration?',
        'Help with optimization problems',
        'Explain the Fundamental Theorem of Calculus',
        'What are related rates problems?'
      ],
      'usHistory': [
        'Explain the causes of the Civil War',
        'What was the significance of the New Deal?',
        'Help me understand the Progressive Era',
        'Explain Cold War foreign policy',
        'What were the effects of westward expansion?',
        'How did industrialization change America?'
      ]
    };
    
    // Try to match by subject ID or return generic suggestions
    const subjectKey = Object.keys(suggestions).find(key => 
      subjectId.toLowerCase().includes(key.toLowerCase()) || 
      key.toLowerCase().includes(subjectId.toLowerCase())
    );
    
    return suggestions[subjectKey] || suggestions[subjectId] || [
      'Explain key concepts',
      'Help with practice problems',
      'Create a study plan',
      'Prepare for the AP exam',
      'Review difficult topics',
      'Practice essay writing'
    ];
  };

  const generateAIResponse = async (userMessage, uploadedFiles = []) => {
    awaitingReplyRef.current = true;
    console.log('generateAIResponse called with:', userMessage, 'and files:', uploadedFiles);
    setIsTyping(true);
    
    try {
      const curriculumData = await getCurriculumData(selectedSubject);
      const subjectName = curriculumData?.name || selectedSubject;
      
      console.log('Generating real AI response for subject:', subjectName);
      
      // Always use the real AI for intelligent, contextual responses
  const response = await generateKnowledgeableResponse(selectedSubject, userMessage, curriculumData, uploadedFiles, { mode: selectedMode, checkMySteps, thinking: thinking && !isGuest });
      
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
        timestamp: new Date()
      };

      // Render as an MCQ card when EITHER the user is in Practice MCQ mode
      // OR the model emitted MCQ-shaped JSON anyway (e.g. the user asked for
      // a practice question in plain text while the mode chip was on Explain,
      // or prior MCQ turns primed the format). Without the content check the
      // JSON was rendered raw to the user. The block below is also made total:
      // if it looks like an MCQ but doesn't yield a valid card, we replace it
      // with a clean retry message — never raw JSON.
      const looksLikeMcqJson = typeof response === 'string'
        && /^\s*\{/.test(response)
        && /"question"\s*:/.test(response)
        && /"choices"\s*:/.test(response);
      if (selectedMode === 'Practice MCQ' || looksLikeMcqJson) {
        try {
          // Shared parse + normalize (services/ai/mcqGenerator). Handles the
          // JSON repair pipeline (LaTeX backslash escapes, truncation) and
          // returns null for unrecoverable/partial JSON. Throw on null so the
          // plain-text "A. B. C. D." fallback in the catch fires instead of
          // rendering raw JSON.
          const mcq = parseSingleMcq(response);
          if (mcq) {
            aiMessage.responseType = 'mcq';
            aiMessage.mcq = mcq;
            // Replace content with just the question text (hide raw JSON)
            aiMessage.content = mcq.question;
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
              const looksLikeMcqJson = trimmed.startsWith('{') && /"question"\s*:/.test(trimmed);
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
  await saveMessage(activeConversationId, aiMessage);
      
    } catch (error) {
      console.error('Error generating AI response:', error);
      // A usage-limit hit isn't a failure — show its (friendly) message as-is.
      // Not saved to the thread: a saved apology reloads later as if the
      // tutor had said it (an old "connectivity issues" fallback still shows
      // in a March conversation). Your question stays, so you can resend it.
      if (error?.code === 'ai_usage_limit') toast.warning(error.message);
      else toast.error("The tutor couldn't answer just now. Send your question again in a moment.");
    } finally {
      setIsTyping(false);
    }
  };

  // Remove all hardcoded response generators - we now use real AI

  // Input sanitization to prevent prompt injection - use centralized sanitizer
  const sanitizeUserInput = (input) => {
    return geminiService.sanitizeInput(input, { maxLength: 8000, allowMarkdown: true });
  };

  // Enhanced AI-powered response generator with markdown, LaTeX, and curriculum focus
  const generateKnowledgeableResponse = async (subject, userMessage, curriculumData, uploadedFiles = [], opts = {}) => {
    // geminiService is already imported at top of file
    const subjectName = curriculumData?.name || subject;
    const { mode = 'Explain', checkMySteps = false, thinking: think = false } = opts;
    
    // Build conversation history for context (last 6 messages for optimal performance)
    // IMPORTANT: Only include images from the LATEST message to save tokens.
    // Older images are replaced with text descriptions.
    const hasFiles = Array.isArray(uploadedFiles) && uploadedFiles.length > 0;
    // Outage notices ("I couldn't reach the AI service…" + a retry countdown)
    // and error placeholders are the app talking, not the tutor. Sent back as
    // model turns they taught the model to apologise for outages that were
    // over, and crowded real context out of the 6-message window.
    const isAppNotice = (msg) =>
      msg.responseType === 'error' || /```apex-retry/.test(String(msg.content || ''));
    const conversationHistory = activeMessages.filter((m) => !isAppNotice(m)).slice(-6).map((msg, idx, arr) => {
      const sanitizedContent = msg.type === 'user' ? sanitizeUserInput(msg.content) : msg.content;
      // Truncate older assistant responses to save input tokens
      const isOldMessage = idx < arr.length - 2;
      const truncatedContent = isOldMessage && msg.type === 'ai' && sanitizedContent.length > 500
        ? sanitizedContent.substring(0, 500) + '... [truncated for brevity]'
        : sanitizedContent;
      const parts = [{ text: truncatedContent }];
      
      // Only include inline image data for the most recent user message.
      // For older messages, include a text reference instead to save tokens.
      const isLatestUserMsg = idx === arr.length - 1 && msg.type === 'user';
      if (msg.files) {
        msg.files.forEach(file => {
          if (file.category === 'image' && file.data) {
            if (isLatestUserMsg) {
              parts.push({
                inline_data: {
                  mime_type: file.mimeType || file.type || 'image/png',
                  data: file.data
                }
              });
              parts.push({ text: `[Image: ${file.name}]` });
            } else {
              parts.push({ text: `[Previously uploaded image: ${file.name}]` });
            }
          } else if (file.category === 'text' && file.content) {
            // Truncate old text file content
            const content = isOldMessage ? file.content.substring(0, 500) + '...' : file.content;
            parts.push({ text: `[File: ${file.name}]\n${content}` });
          } else if (file.category === 'document') {
            parts.push({ text: `[Document: ${file.name}]` });
          }
        });
      }
      
      return {
        role: msg.type === 'user' ? 'user' : 'model',
        parts: parts
      };
    });

  // Get comprehensive curriculum information for deep subject knowledge
    const curriculumContext = curriculumData ? `
CURRICULUM: ${curriculumData.name}
${curriculumData.units?.map((unit, i) => `Unit ${i + 1}: ${unit.name} (${unit.weight || '~equal'}) — ${unit.topics?.slice(0, 5).join(', ') || 'Core concepts'}`).join('\n') || 'Multiple units covering all AP standards'}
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

    // Subject suggestion for boundary messaging
    const suggestSubject = (current, text) => {
      const t = (text || '').toLowerCase();
      const mapping = [
        { name: 'Biology', kws: ['cell', 'photosynthesis', 'mitosis', 'dna', 'genetics', 'evolution', 'ecology'] },
        { name: 'Chemistry', kws: ['mole', 'stoichiometry', 'acid', 'base', 'equilibrium', 'bond', 'organic', 'enthalpy', 'redox'] },
        { name: 'Physics', kws: ['force', 'velocity', 'acceleration', 'electric', 'magnetic', 'momentum', 'energy', 'wave', 'optics', 'quantum'] },
        { name: 'Calculus', kws: ['derivative', 'integral', 'limit', 'series', 'differential', 'optimization'] },
        { name: 'Statistics', kws: ['probability', 'regression', 'confidence', 'p-value', 'hypothesis', 'normal distribution', 'anova'] },
        { name: 'Computer Science', kws: ['algorithm', 'data structure', 'runtime', 'recursion', 'binary', 'sorting', 'coding', 'program', 'compile'] },
        { name: 'English Language', kws: ['rhetoric', 'argument', 'syntax', 'diction', 'tone', 'appeal'] },
        { name: 'English Literature', kws: ['poem', 'novel', 'metaphor', 'iambic', 'alliteration', 'sonnet'] },
        { name: 'World History', kws: ['empire', 'revolution', 'industrial', 'imperialism', 'silk road'] },
        { name: 'US History', kws: ['constitution', 'civil war', 'new deal', 'reconstruction', 'federalist'] },
        { name: 'Government & Politics', kws: ['congress', 'executive', 'judicial', 'federalism', 'policy'] },
        { name: 'Macroeconomics', kws: ['gdp', 'inflation', 'unemployment', 'fiscal', 'monetary', 'aggregate'] },
        { name: 'Microeconomics', kws: ['supply', 'demand', 'elasticity', 'utility', 'market', 'oligopoly'] },
        { name: 'Environmental Science', kws: ['ecosystem', 'biodiversity', 'sustainability', 'pollution', 'climate'] },
        { name: 'Psychology', kws: ['cognition', 'behavior', 'conditioning', 'memory', 'perception', 'personality'] },
        { name: 'Art History', kws: ['renaissance', 'baroque', 'impressionism', 'sculpture', 'architecture'] },
        { name: 'Music Theory', kws: ['chord', 'scale', 'harmony', 'interval', 'cadence', 'notation'] }
      ];
      const currentL = (current || '').toLowerCase();
      for (const m of mapping) {
        if (m.kws.some(k => t.includes(k))) {
          if (!m.name.toLowerCase().includes(currentL)) return m.name;
        }
      }
      return null;
    };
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
    .filter(m => m && m.responseType === 'mcq' && m.mcq && m.mcq.question)
    .map(m => String(m.mcq.question).replace(/\s+/g, ' ').trim().slice(0, 140))
    .filter(Boolean);
  const seenMcq = Array.from(new Set(priorMcqQuestions)).slice(-12);
  const mcqAsked = seenMcq.length
    ? `\nALREADY ASKED THIS SESSION — do NOT repeat or merely reword any of these. Ask a clearly DIFFERENT question testing a DIFFERENT concept:\n${seenMcq.map((q, i) => `${i + 1}. ${q}`).join('\n')}`
    : '';

  const modeDirective = mode === 'Practice MCQ'
    ? `MODE: Practice MCQ.
RESPOND WITH ONLY A JSON OBJECT. Start your response with { and end with }. No greetings, no markdown, no code fences, no explanation.
Example format:
{"question": "What is the molecule with hydrogen bonding? $\\\\text{CH}_3\\\\text{OH}$", "choices": ["$\\\\text{CH}_4$", "$\\\\text{CH}_3\\\\text{OH}$", "$\\\\text{CO}_2$", "$\\\\text{N}_2$"], "correctIndex": 1, "explanations": ["No H bonded to O/N/F", "Has O-H bond — hydrogen bonding", "No H atoms", "No H atoms"]}
Rules: "choices" must have exactly 4 strings. "correctIndex" is 0-3. "explanations" has 4 strings matching each choice. Randomize which choice is correct (do NOT always make index 0 correct).
Make the question AP exam-level difficulty. Include plausible distractors that test common misconceptions.${mcqAsked}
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
CED REFERENCE SNIPPETS (use to support your answer; cite page numbers):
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
  const curriculumBlock = budget.curriculum === 'full'
    ? curriculumContext
    : briefCurriculum(curriculumData);

  const systemPrompt = `You are an expert ${subjectName} tutor. You help with ${subjectName} and anything reasonably close to it (see SCOPE). Your goal: help the student score a 5.${studentName && (conversationHistory?.length || 0) < 2 ? `\nThe student's name is ${studentName}. You may greet them by name in this first reply only.` : ''}
${personalDirective ? `\n${personalDirective}` : ''}

${curriculumBlock}
${requiredMaterialsFor(subjectName, { compact: true })}
${scoringBrief && budget.scoringBrief ? `\n${scoringBrief}\n` : ''}
${budget.siteBrief ? siteBrief : ''}
${langDirective ? `\n${langDirective}\n` : ''}
${calculatorDirective}

${modeDirective}
${widgetDirective({ mode })}
${critiqueDirective}
${citationsBlock}

ATTACHMENTS: ${hasFiles ? 'Files attached — analyze them first, describe contents, then answer.' : 'None.'}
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

RESPONSE STRUCTURE (default, when the student hasn't asked for a length or format): Direct analysis → 2-3 key concepts → AP application → One follow-up question.`;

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
            for (const file of uploadedFiles) {
              if (file.category === 'image' && file.data) {
                messageParts.push({
                  inline_data: {
                    mime_type: file.mimeType || file.type || 'image/png',
                    data: file.data
                  }
                });
            messageParts.push({ text: `[Analyze this image in the context of ${subjectName}: ${file.name}]` });
          } else if (file.category === 'text' && file.content) {
            messageParts.push({ text: `[Analyze this text file content for ${subjectName}]\nFile: ${file.name}\nContent:\n${file.content}` });
          } else if (file.category === 'document' && file.data) {
            // Try to extract first pages for better context
            try {
              if ((file.mimeType || file.type) === 'application/pdf') {
                const extracted = await extractPdfTextFromBase64(file.data, { maxPages: 2, maxChars: 2000 });
                if (extracted) {
                  messageParts.push({ text: `[Extracted from PDF ${file.name}]:\n${extracted}` });
                }
              }
            } catch (e) { errorLogger.debug('PDF extraction failed', { file: file.name, error: e?.message }); }
            messageParts.push({ text: `[Document uploaded: ${file.name}. Analyze in the context of ${subjectName}.]` });
          }
        }
      }
      
      const payload = {
        contents: [
          {
            role: "user",
            parts: [{ text: systemPrompt }]
          },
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
          maxOutputTokens: mode === 'Practice MCQ' ? 1500 : 3200,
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
        timeoutMs: think ? 90000 : 45000,
        task: think ? 'tutorThink' : 'tutorChat',
        usageCategory: think ? (hasFiles ? 'tutorThinkFile' : 'tutorThink') : (hasFiles ? 'tutorFile' : 'tutor'),
      };
      console.log("Calling enhanced Gemini API with curriculum focus and file analysis...", {
        messagePartsCount: messageParts.length,
        conversationHistoryCount: conversationHistory.length,
        mode,
        hasFiles
      });
      const text = dropStrayScoreBlock(await geminiService.generateFromPayload(payload), userMessage);
      console.log("Received AI response, length:", text?.length || 0);
      aiFailureStreak.current = 0; // a success clears the backoff
      return text;
      
    } catch (error) {
      console.error('Error calling enhanced Gemini API:', error);
      
      // Consecutive failures raise the wait. Reset on any success (see the
      // success path above), so a one-off blip does not push the student to a
      // ten-minute wait.
      aiFailureStreak.current += 1;
      const httpCode = (String(error?.message || '').match(/\b(4\d\d|5\d\d)\b/) || [])[1] || '';
      const retrySpec = `attempt=${aiFailureStreak.current}`
        + (error?.retryAfter ? ` retryAfter=${error.retryAfter}` : '')
        + (httpCode ? ` reason=${httpCode}` : '');

      // Check for rate limit error and provide specific message
      if (error instanceof RateLimitError || error.isRateLimit || 
          (error.message && (error.message.includes('rate') || error.message.includes('quota') || error.message.includes('429')))) {
        return `The AI service is at capacity right now.

\`\`\`apex-retry
${retrySpec}
\`\`\``;
      }
      
      // Model overloaded / unreachable. Say that and stop.
      //
      // This used to emit a page of generic "Study Suggestions" built from a
      // fuzzy keyword match against the curriculum, presented as though it were
      // an answer to the question the student asked. Confidently generic filler
      // during an outage is worse than a plain outage notice.
      return `I couldn't reach the AI service for that message.

\`\`\`apex-retry
${retrySpec}
\`\`\``;
    }
  };

  const handleConversationSelect = async (conversationId) => {
    console.log('Switching to conversation:', conversationId);
    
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

  const handleSendMessage = async () => {
    console.log('Send message clicked, current message:', currentMessage);
    if ((!currentMessage.trim() && uploadedFiles.length === 0) || isTyping || !activeConversationId) {
      console.log('Message empty, already typing, or no active conversation, returning');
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
        toast.warning(isGuest ? `${e.message} Sign in for a bigger limit.` : e.message);
        return;
      }
    }

    const messageContent = currentMessage.trim();
    const filesToSend = [...uploadedFiles]; // Copy files before clearing
    console.log('Processing message:', messageContent);
    console.log('Uploaded files:', filesToSend);
    console.log('Active conversation ID:', activeConversationId);
    
    const userMessage = {
      id: `user_${Date.now()}`,
      type: 'user',
      content: messageContent || '[Files attached]',
      timestamp: new Date()
    };
    
    // Only add files property if there are files to send
    if (filesToSend.length > 0) {
      userMessage.files = filesToSend;
    }
    
    // Clear input and files immediately for better UX
    setCurrentMessage('');
    setUploadedFiles([]);
    
    try {
      // Save user message to Firebase first
      const savedMessageId = await saveMessage(activeConversationId, userMessage);
      
      if (savedMessageId) {
        // Feeds the tutor achievements, which nothing tracked before.
        if (user) recordTutorMessage(user.uid, selectedSubject || '');
        // Generate AI response with file data
        console.log('Generating AI response for:', messageContent, 'with files:', filesToSend);
        await generateAIResponse(messageContent, filesToSend);
      } else {
        // Restore input if save failed
        setCurrentMessage(messageContent);
        setUploadedFiles(filesToSend);
        console.error('Failed to save message');
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      // Restore input if error occurred
      setCurrentMessage(messageContent);
      setUploadedFiles(filesToSend);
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
        <SubjectSelector
          subjects={subjects}
          selectedSubject={selectedSubject}
          onSelectSubject={handleSubjectSelect}
        />
      </div>
    );
  }

  // Get computed values (these are simple lookups, no need for useMemo)
  const SubjectIcon = getSubjectIcon(selectedSubject);
  const subjectColor = getSubjectColor(selectedSubject);
  const subjectSuggestions = subjectSuggestionsState;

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
          className={`fixed lg:relative z-50 lg:z-10 h-full bg-base-850 lg:bg-base-850 border-r border-border flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:opacity-100 ${sidebarHidden ? 'lg:hidden' : ''} ${showMobileSidebar ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 lg:translate-x-0 lg:opacity-100'}`}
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
                  if (editingConversationId) return;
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
                          {conversation.lastMessage || 'New conversation'}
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
                        className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity h-6 w-6 p-0 text-content-muted hover:text-content-primary"
                      >
                        <MoreVertical strokeWidth={1.5} className="w-3 h-3" />
                      </Button>

                      {/* Dropdown Menu */}
                      {showConversationMenu === conversation.id && (
                        <motion.div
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
        {/* Enhanced Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-base-850 border-b border-border shadow-raised"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                {/* Mobile sidebar toggle */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileSidebar(true)}
                  className="text-content-secondary hover:text-content-primary lg:hidden flex-shrink-0 p-2"
                  aria-label="Show conversations"
                >
                  <BookOpen strokeWidth={1.5} className="w-5 h-5" />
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
                  onClick={async () => {
                    // Clean up current conversation if empty before navigating
                    if (activeConversationId && conversations.length > 1) {
                      console.log('Back button clicked, cleaning up empty conversation if needed...');
                      await cleanupEmptyConversation(activeConversationId, conversations.length);
                    }
                    navigate('/ai-tutors');
                  }}
                  className="text-content-secondary hover:text-content-primary hidden sm:flex"
                >
                  <ChevronLeft strokeWidth={1.5} className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden md:inline">Back to Subjects</span>
                  <span className="md:hidden">Back</span>
                </Button>
                
                <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                  <div className={`p-2 sm:p-3 bg-gradient-to-br ${subjectColor} rounded-lg sm:rounded-sm shadow-raised flex-shrink-0`}>
                    <SubjectIcon className="w-4 h-4 sm:w-6 sm:h-6 text-content-primary" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-base sm:text-xl md:text-2xl font-bold font-display text-content-primary truncate">
                      {/* Phones get the course's fixed short form; the official name was cut off. */}
                      <span className="sm:hidden">{shortSubjectName(selectedSubject)}</span>
                      <span className="hidden sm:inline">{getSubjectName(selectedSubject)}</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-content-secondary flex items-center gap-1 sm:gap-2">
                      <Bot strokeWidth={1.5} className="w-3 h-3 sm:w-4 sm:h-4 text-content-muted flex-shrink-0" />
                      <span className="hidden sm:inline">AI Tutor • Ready to help</span>
                      <span className="sm:hidden">AI Tutor</span>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-6 flex-shrink-0">
                {/* Mobile back button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/ai-tutors')}
                  aria-label="Back to subjects"
                  className="text-content-secondary hover:text-content-primary sm:hidden px-2 py-2 gap-0.5"
                >
                  <ChevronLeft strokeWidth={1.5} className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs">Subjects</span>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Diagnostics output removed */}

      {/* Mode Selector — sticky bar */}
      <div className="bg-base-850 border-b border-border z-10">
        <div className={`${chatWidth} mx-auto px-3 sm:px-4 md:px-6 py-2`}>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group" aria-label="Tutor modes">
            {TUTOR_MODES.map((mode, i) => {
              // Summarize is the one mode that cannot work alone: with nothing
              // attached it sent "summarize the attached files" and the tutor
              // dutifully summarized nothing. Disabled until a file exists, and
              // the tooltip says why instead of leaving a dead-looking button.
              const needsFile = mode.requiresAttachment && uploadedFiles.length === 0;
              return (
                <Button
                  key={mode.id}
                  variant={selectedMode === mode.id ? 'primary' : 'ghost'}
                  size="sm"
                  aria-pressed={selectedMode === mode.id}
                  aria-disabled={needsFile}
                  title={needsFile ? 'Attach a file first to summarize it' : `${mode.hint} (${metaKeyLabel}${i + 1})`}
                  // Not `disabled`: a disabled button swallows the tap, and
                  // phones never show the title, so it just looked broken.
                  onClick={() => (needsFile ? toast.info('Attach a file first, then Summarize condenses it.') : setSelectedMode(mode.id))}
                  className={`text-xs sm:text-sm px-1.5 sm:px-3 py-1.5 ${selectedMode === mode.id ? 'bg-base-800 text-content-primary border border-border-strong border-b-2 border-b-content-muted' : 'text-content-secondary hover:text-content-primary'} ${needsFile ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  <span className="hidden sm:inline">{mode.label}</span>
                  <span className="sm:hidden">{mode.short}</span>
                </Button>
              );
            })}
            <label
              className="sm:ml-2 inline-flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-content-secondary cursor-pointer"
              title="Paste your own work and the tutor critiques your reasoning instead of just solving it"
            >
              <input type="checkbox" checked={checkMySteps} onChange={(e) => setCheckMySteps(e.target.checked)} className="w-3 h-3 sm:w-4 sm:h-4" />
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
          {/* Welcome Message */}
          {activeMessages.length === 1 && activeMessages[0].suggestions && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <Card className="bg-base-850 border-border-strong">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <h3 className="font-semibold text-content-primary">Quick Start Suggestions</h3>
                  </div>
                  <div className="space-y-2">
                    {subjectSuggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-left justify-start h-auto p-3 text-sm text-content-secondary hover:bg-base-800 hover:text-content-primary w-full"
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Messages. Keyed by conversation so switching chats swaps the list
              outright; otherwise the old thread's messages lingered on screen
              playing exit animations after the new chat was already active. */}
          <AnimatePresence key={activeConversationId || 'none'}>
            {activeMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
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
                            <MCQCard
                              mcq={message.mcq}
                              onSelect={async (choiceIdx) => {
                                try {
                                  const correct = typeof message.mcq.correctIndex === 'number' ? (choiceIdx === message.mcq.correctIndex) : null;
                                  // Guests have no Firestore conversation to attach MCQ
                                  // analytics to — skip the write for them.
                                  if (user) {
                                    await addDoc(collection(db, 'conversations', activeConversationId, 'mcqResponses'), {
                                      question: message.mcq.question,
                                      choiceIndex: choiceIdx,
                                      correctIndex: message.mcq.correctIndex,
                                      correct,
                                      createdAt: serverTimestamp()
                                    });
                                  }
                                } catch (e) {
                                  console.error('Failed to save MCQ response', e);
                                }
                              }}
                            />
                          ) : (
                            <MarkdownRenderer 
                              content={message.content}
                              className={`text-sm leading-relaxed ${
                                message.type === 'user' ? 'text-base-950' : 'text-content-primary'
                              }`}
                            />
                          )
                        )}
                        
                        <div className="flex items-center justify-between gap-2 mt-2">
                          <div className="text-xs text-content-muted flex items-center gap-1.5 min-w-0">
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
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex gap-3"
              >
                <div className="w-10 h-10 rounded-sm bg-base-800 border border-border flex items-center justify-center">
                  <Bot strokeWidth={1.5} className="w-5 h-5 text-content-primary" />
                </div>
                <Card className="bg-base-850 border border-border-strong">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-content-secondary">Thinking...</span>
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
          </AnimatePresence>
        </div>
      </div>

      {/* Enhanced Input Area */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-base-850 border-t border-border shadow-raised pb-16 md:pb-0"
      >
        <div className={`${chatWidth} mx-auto p-3 sm:p-4 md:p-6`}>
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
          
          <div className="flex gap-2 sm:gap-3 items-end">
            <div className="flex-1">
              <Input
                ref={inputRef}
                placeholder={`Ask about ${getSubjectName(selectedSubject)}...`}
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                className="text-sm sm:text-base py-2.5 sm:py-3 pr-12 sm:pr-20 min-h-[2.5rem] sm:min-h-[3rem] max-h-24 sm:max-h-32 [field-sizing:content]"
                multiline={true}
                rows={1}
                aria-label={`Ask about ${getSubjectName(selectedSubject)}`}
              />
              {/* The composer is multiline, so Enter-sends vs Shift+Enter-newline
                  is not guessable. Desktop only — there is no Shift key to
                  mention on a phone keyboard. */}
              <p className="hidden md:block text-xs text-content-muted mt-1.5">
                <kbd className="px-1 py-0.5 rounded bg-base-800 border border-border-strong">Enter</kbd> to send ·{' '}
                <kbd className="px-1 py-0.5 rounded bg-base-800 border border-border-strong">Shift</kbd>
                {' + '}
                <kbd className="px-1 py-0.5 rounded bg-base-800 border border-border-strong">Enter</kbd> for a new line
              </p>
            </div>
            
            <div className="flex gap-1.5 sm:gap-2 items-center flex-shrink-0">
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
                  className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm transition-colors ${thinking ? 'border-primary-500/40 bg-primary-500/10 text-primary-400' : 'border-border bg-base-800 hover:bg-base-750 text-content-primary'}`}
                >
                  {thinking
                    ? <Brain className="w-3.5 h-3.5" strokeWidth={1.5} />
                    : <Zap className="w-3.5 h-3.5 text-content-muted" strokeWidth={1.5} />}
                  <span className="hidden lg:inline">{thinking ? 'Thinking' : 'Fast'}</span>
                </button>
              )}
              <ModelSelector
                value={selectedModel}
                onChange={(m) => { setSelectedModel(m); saveSelectedModel(m); }}
                compact
                dropUp
              />
              <Button
                variant="ghost" 
                size="sm"
                onClick={handleFileSelect}
                className="text-content-secondary hover:text-content-primary p-2 sm:p-2.5"
                title="Attach file"
              >
                <Paperclip strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSendMessage();
                }}
                disabled={(!currentMessage.trim() && uploadedFiles.length === 0) || isTyping || filesProcessing > 0 || !!usageBlock}
                aria-label="Send message"
                title="Send (Enter)"
                className="px-3 sm:px-6 py-2 sm:py-2.5 bg-content-primary text-base-950 hover:opacity-90"
              >
                <Send strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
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
      </motion.div>
      {showCalculator && (
        <CalculatorPad onClose={() => setShowCalculator(false)} />
      )}
      </div>
    </div>
  );
};

export default AITutors;
