import { searchItems } from '../utils/subjectSearch';
import React, { useState, useEffect, useCallback } from 'react';
import useScrollTopOn from '../hooks/useScrollTopOn';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Play, Trash2, Clock, BookOpen, CheckCircle, X, Edit3, Save, ChevronDown, Globe, Lock, Copy, Users, User, Upload, Folder, FolderPlus } from 'lucide-react';
import QuizletImport from '../components/flashcards/QuizletImport';
import { recordFlashcardStudy } from '../services/activityTracker';
import { studyKey } from '../utils/studyKeys';
import { Button, Card, Input } from '../components/ui/UIComponents';
import ProgressIndicator from '../components/ui/ProgressIndicator';
import { useAuth } from '../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { AP_SUBJECTS, shortSubjectName, courseTitle } from '../constants/subjects';
import geminiService, { RateLimitError } from '../services/geminiService';
import dataService from '../services/dataService';
import srs from '../services/srs';
import MarkdownRenderer from '../components/MarkdownRenderer';
import ModelSelector, { getDefaultModel, saveSelectedModel } from '../components/ui/ModelSelector';
import { useToast } from '../contexts/ToastContext';
import { useConfirm } from '../contexts/ConfirmContext';

// Custom Dropdown Component
const CustomDropdown = ({ options, value, onChange, placeholder, className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(value ? options.find(opt => opt.value === value) : null);

  const handleSelect = (option) => {
    setSelectedOption(option);
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-base-800 border border-border-strong rounded-lg px-4 py-3 text-left text-content-primary focus:border-content-muted focus:outline-none transition-colors flex items-center justify-between"
      >
        <span className={selectedOption ? 'text-content-primary' : 'text-content-muted'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} strokeWidth={1.5} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-base-850 border border-border-strong rounded-lg shadow-raised max-h-60 overflow-y-auto"
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option)}
                className="w-full px-4 py-3 text-left text-content-primary hover:bg-base-800 transition-colors first:rounded-t-lg last:rounded-b-lg"
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};


const FlashcardsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const confirm = useConfirm();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showQuizletImport, setShowQuizletImport] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [showManualCreate, setShowManualCreate] = useState(false);
  const [editingDeck, setEditingDeck] = useState(null);
  const [editingCard, setEditingCard] = useState(null);
  const [createSubject, setCreateSubject] = useState('');
  const [createTopic, setCreateTopic] = useState('');
  const [createDescription, setCreateDescription] = useState('');
  const [manualTitle, setManualTitle] = useState('');
  const [manualCards, setManualCards] = useState([{ question: '', answer: '' }]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [studyingDeck, setStudyingDeck] = useState(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  useScrollTopOn(studyingDeck?.id);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studySession, setStudySession] = useState(null);
  const [selectedModel, setSelectedModel] = useState(getDefaultModel);

  const [userCollections, setUserCollections] = useState([]);
  
  // Public / Private tab state
  const [activeTab, setActiveTab] = useState('my'); // 'my' | 'public'
  const [publicDecks, setPublicDecks] = useState([]);
  const [publicSearchQuery, setPublicSearchQuery] = useState('');
  const [publicSubjectFilter, setPublicSubjectFilter] = useState('');
  const [isSearchingPublic, setIsSearchingPublic] = useState(false);
  const [copyingDeckId, setCopyingDeckId] = useState(null);
  const [isPublicDeck, setIsPublicDeck] = useState(false); // toggle for create forms
  // Folders: names on users/{uid}; each deck's `folder` is one of them or ''.
  const [folders, setFolders] = useState([]);
  const [activeFolder, setActiveFolder] = useState(null); // null = all decks
  const [newFolder, setNewFolder] = useState(null); // null = not adding one

  // Load user's flashcard decks
  const loadUserFlashcards = useCallback(async () => {
    if (!user) return;
    try {
      const [decks, savedFolders] = await Promise.all([
        dataService.getUserFlashcardDecks(user.uid),
        dataService.getFlashcardFolders(user.uid),
      ]);
      setFolders(savedFolders);
      setUserCollections(decks.map(deck => ({
        ...deck,
        lastStudied: deck.lastStudied ? new Date(deck.lastStudied.seconds * 1000).toLocaleDateString() : 'Never',
        createdAt: deck.createdAt ? new Date(deck.createdAt.seconds * 1000) : new Date()
      })));
    } catch (error) {
      console.error('Error loading flashcards:', error);
    }
  }, [user]);

  // Load user's flashcard decks on component mount
  useEffect(() => {
    loadUserFlashcards();
  }, [loadUserFlashcards]);

  /**
   * Save a pasted Quizlet export as a deck.
   *
   * Imported decks are private by default: the student didn't necessarily write
   * this content, and publishing someone else's set by default would be both
   * rude and a copyright problem.
   */
  const handleQuizletImport = async ({ title, cards }) => {
    if (!user || !cards?.length) return;
    setIsImporting(true);
    try {
      // The parser emits {front, back}; decks store {question, answer}.
      const deckCards = cards.map((c) => ({ question: c.front, answer: c.back }));
      const newCollection = {
        title,
        subject: '',
        topic: title,
        cards: deckCards,
        cardCount: deckCards.length,
        difficulty: 'Medium',
        description: `Imported from Quizlet · ${deckCards.length} cards`,
        progress: 0,
        isPublic: false,
        creatorName: user.displayName || 'Anonymous',
      };
      const deckId = await dataService.saveFlashcardDeck(user.uid, newCollection);
      setUserCollections((prev) => [
        { ...newCollection, id: deckId, lastStudied: 'Never', createdAt: new Date() },
        ...prev,
      ]);
      setShowQuizletImport(false);
      toast.success(`Imported ${deckCards.length} cards.`);
    } catch (error) {
      console.error('Error importing Quizlet deck:', error);
      toast.error("Couldn't import that deck. Please try again.");
    } finally {
      setIsImporting(false);
    }
  };

  const handleCreateCollection = async () => {
    if (!createSubject || !createTopic || !user) return;

    setIsGenerating(true);
    
    try {
      // Generate flashcards using Gemini AI
      const flashcards = await geminiService.generateFlashcards(
        AP_SUBJECTS[createSubject]?.name || createSubject,
        createTopic,
        20,
        'medium'
      );

      const newCollection = {
        title: `${shortSubjectName(createSubject)} - ${createTopic}`,
        subject: createSubject,
        topic: createTopic,
        cards: flashcards,
        cardCount: flashcards.length,
        difficulty: 'Medium',
        description: createDescription || `AI-generated flashcards for ${createTopic}`,
        progress: 0,
        isPublic: isPublicDeck,
        creatorName: user.displayName || 'Anonymous'
      };

      // Save to Firebase
      const deckId = await dataService.saveFlashcardDeck(user.uid, newCollection);
      
      // Add to local state
      setUserCollections(prev => [{
        ...newCollection,
        id: deckId,
        lastStudied: 'Never',
        createdAt: new Date()
      }, ...prev]);

      setShowCreateForm(false);
      setCreateSubject('');
      setCreateTopic('');
      setCreateDescription('');
      setIsPublicDeck(false);
    } catch (error) {
      console.error('Error creating flashcards:', error);
      if (error?.code === 'ai_usage_limit') {
        toast.warning(error.message);
      } else if (error instanceof RateLimitError || error?.isRateLimit) {
        toast.aiBusy(error.retryAfter, { reason: 'flashcards' });
      } else {
        toast.error('Failed to generate flashcards. Please try again.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStudyCollection = (collection) => {
    if (!collection.cards || collection.cards.length === 0) {
      toast.warning('This deck has no cards to study!');
      return;
    }
    
    setStudyingDeck(collection);
    setCurrentCardIndex(0);
    setShowAnswer(false);
    setStudySession({
      startTime: new Date(),
      deckId: collection.id,
      results: {}, // card index -> 1 (got it) or 0 (didn't know); skipped cards stay out
    });
  };

  // `result` is 1 for "Got It Right", 0 for "Didn't Know", undefined for Next
  // (a skip). Keyed by card, so going back and answering again replaces the
  // first answer instead of counting the card twice, and a skip isn't a miss.
  // Computing the next session from one value is what stops the LAST card's
  // answer being dropped (a 1-card deck used to report "Accuracy: 0%").
  const handleNextCard = (result) => {
    const next = result === undefined ? studySession
      : { ...studySession, results: { ...studySession.results, [currentCardIndex]: result } };
    setStudySession(next);
    if (currentCardIndex < studyingDeck.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
    } else {
      finishStudySession(next);
    }
  };

  const handlePreviousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setShowAnswer(false);
    }
  };

  // "Didn't Know" puts the card in the Review queue, which brings it back on a
  // spaced schedule — that is the spaced repetition this page promises.
  const handleCardAnswer = (isCorrect) => {
    const card = studyingDeck.cards[currentCardIndex];
    if (!isCorrect && user && card?.question) {
      srs.addMisses(user.uid, [{ question: card.question, correctAnswer: card.answer, subject: studyingDeck.subject || '' }]);
    }
    handleNextCard(isCorrect ? 1 : 0);
  };

  // Study-mode keys (utils/studyKeys). Re-bound each render so the handlers
  // always see the current card.
  useEffect(() => {
    if (!studyingDeck) return undefined;
    const onKey = (e) => {
      const action = studyKey(e, showAnswer);
      if (!action) return;
      e.preventDefault();
      if (action === 'flip') setShowAnswer(true);
      else if (action === 'miss') handleCardAnswer(false);
      else if (action === 'hit') handleCardAnswer(true);
      else if (action === 'prev') handlePreviousCard();
      else if (action === 'next') handleNextCard();
      else if (action === 'exit') setStudyingDeck(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const finishStudySession = async (sessionOverride) => {
    try {
      const session = sessionOverride || studySession;
      const endTime = new Date();
      const duration = Math.round((endTime - session.startTime) / 1000 / 60); // minutes
      const marks = Object.values(session.results || {});
      const cardsStudied = marks.length;
      const accuracy = cardsStudied > 0 ? Math.round((marks.filter(Boolean).length / cardsStudied) * 100) : 0;

      // Deck progress lives on the deck doc, which only its owner may write.
      // Studying someone else's PUBLIC deck used to attempt it anyway, hit
      // permission-denied, and skip everything below (the study log and the
      // success toast).
      // By membership, not userId: a deck made this visit has no userId locally.
      const ownsDeck = userCollections.some((d) => d.id === studyingDeck.id);
      const newProgress = Math.min(100, (Number(studyingDeck.progress) || 0) + 10);
      if (ownsDeck) {
        await dataService.updateFlashcardProgress(studyingDeck.id, {
          progress: newProgress
        });
        setUserCollections(prev => prev.map(deck => 
          deck.id === studyingDeck.id 
            ? { ...deck, progress: newProgress, lastStudied: 'Just now' }
            : deck
        ));
      }

      // One study-session record, written by the tracker. This page used to
      // write its own session AND call the tracker, which wrote a second one
      // (duration 0), so every run counted twice.
      await recordFlashcardStudy(user.uid, {
        subject: studyingDeck?.subject || '',
        cardsStudied,
        durationMinutes: duration,
        // All skipped: no accuracy, or it would drag the subject's average to 0.
        accuracy: cardsStudied ? accuracy : undefined,
        deckId: session.deckId,
      });

      toast.success(cardsStudied ? `Study session complete! Accuracy: ${accuracy}%` : 'Study session complete.');
    } catch (error) {
      console.error('Error finishing study session:', error);
      toast.error("Couldn't save this session's progress.");
    }

    setStudyingDeck(null);
    setStudySession(null);
  };

  // Manual flashcard creation functions
  const handleManualCreate = async () => {
    if (!manualTitle || manualCards.some(card => !card.question || !card.answer) || !user) {
      toast.warning('Please fill in all fields and ensure each card has both a question and answer.');
      return;
    }

    try {
      const newCollection = {
        title: manualTitle,
        subject: createSubject || 'General',
        cards: manualCards.filter(card => card.question && card.answer),
        cardCount: manualCards.filter(card => card.question && card.answer).length,
        difficulty: 'Custom',
        description: createDescription || `Manually created flashcards`,
        progress: 0,
        isManual: true,
        isPublic: isPublicDeck,
        creatorName: user.displayName || 'Anonymous'
      };

      // Save to Firebase
      const deckId = await dataService.saveFlashcardDeck(user.uid, newCollection);
      
      // Add to local state
      setUserCollections(prev => [{
        ...newCollection,
        id: deckId,
        lastStudied: 'Never',
        createdAt: new Date()
      }, ...prev]);

      // Reset form
      setShowManualCreate(false);
      setManualTitle('');
      setManualCards([{ question: '', answer: '' }]);
      setCreateSubject('');
      setCreateDescription('');
      setIsPublicDeck(false);
    } catch (error) {
      console.error('Error creating manual flashcards:', error);
      toast.error('Failed to create flashcards. Please try again.');
    }
  };

  const addCard = () => {
    setManualCards(prev => [...prev, { question: '', answer: '' }]);
  };

  // --- Public flashcard functions ---
  const searchPublicDecks = useCallback(async () => {
    setIsSearchingPublic(true);
    try {
      const decks = await dataService.searchPublicFlashcardDecks(publicSearchQuery, publicSubjectFilter);
      setPublicDecks(decks.map(deck => ({
        ...deck,
        createdAt: deck.createdAt ? new Date(deck.createdAt.seconds * 1000) : new Date()
      })));
    } catch (error) {
      console.error('Error searching public decks:', error);
    } finally {
      setIsSearchingPublic(false);
    }
  }, [publicSearchQuery, publicSubjectFilter]);

  // Load public decks when switching to public tab or changing filters
  useEffect(() => {
    if (activeTab === 'public') {
      searchPublicDecks();
    }
  }, [activeTab, searchPublicDecks]);

  const handleCopyPublicDeck = async (deck) => {
    if (!user) return;
    if (deck.userId === user.uid) return; // Can't copy your own deck
    setCopyingDeckId(deck.id);
    try {
      const newId = await dataService.copyPublicDeckToUser(user.uid, deck);
      // Add to local My Decks
      setUserCollections(prev => [{
        ...deck,
        id: newId,
        userId: user.uid,
        isPublic: false,
        progress: 0,
        lastStudied: 'Never',
        createdAt: new Date(),
        copiedFrom: deck.id
      }, ...prev]);
      toast.success('Deck copied to your flashcards!');
    } catch (error) {
      console.error('Error copying deck:', error);
      toast.error('Failed to copy deck. Please try again.');
    } finally {
      setCopyingDeckId(null);
    }
  };

  const handleToggleVisibility = async (deck) => {
    const newVisibility = !deck.isPublic;
    try {
      await dataService.toggleFlashcardVisibility(deck.id, newVisibility);
      setUserCollections(prev => prev.map(d =>
        d.id === deck.id ? { ...d, isPublic: newVisibility } : d
      ));
    } catch (error) {
      console.error('Error toggling visibility:', error);
      toast.error('Failed to update visibility.');
    }
  };

  const removeCard = (index) => {
    if (manualCards.length > 1) {
      setManualCards(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateCard = (index, field, value) => {
    setManualCards(prev => prev.map((card, i) => 
      i === index ? { ...card, [field]: value } : card
    ));
  };

  // Deck editing functions
  const startEditingDeck = (deck) => {
    setEditingDeck({
      ...deck,
      originalId: deck.id
    });
  };

  const saveEditedDeck = async () => {
    try {
      await dataService.updateFlashcardDeck(editingDeck.originalId, editingDeck);
      
      // Update local state
      setUserCollections(prev => prev.map(deck => 
        deck.id === editingDeck.originalId ? editingDeck : deck
      ));
      
      setEditingDeck(null);
    } catch (error) {
      console.error('Error updating deck:', error);
      toast.error('Failed to update deck. Please try again.');
    }
  };

  const cancelEditingDeck = () => {
    setEditingDeck(null);
  };

  // Card editing functions
  const startEditingCard = (deckId, cardIndex) => {
    const deck = userCollections.find(d => d.id === deckId);
    if (deck && deck.cards[cardIndex]) {
      setEditingCard({
        deckId,
        cardIndex,
        question: deck.cards[cardIndex].question,
        answer: deck.cards[cardIndex].answer
      });
    }
  };

  const saveEditedCard = async () => {
    try {
      const updatedDeck = userCollections.find(d => d.id === editingCard.deckId);
      const updatedCards = [...updatedDeck.cards];
      updatedCards[editingCard.cardIndex] = {
        question: editingCard.question,
        answer: editingCard.answer
      };

      await dataService.updateFlashcardDeck(editingCard.deckId, {
        ...updatedDeck,
        cards: updatedCards
      });

      // Update local state
      setUserCollections(prev => prev.map(deck => 
        deck.id === editingCard.deckId 
          ? { ...deck, cards: updatedCards }
          : deck
      ));
      
      setEditingCard(null);
    } catch (error) {
      console.error('Error updating card:', error);
      toast.error('Failed to update card. Please try again.');
    }
  };

  const cancelEditingCard = () => {
    setEditingCard(null);
  };

  const deleteDeck = async (deckId) => {
    const ok = await confirm({
      title: 'Delete deck?',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
    });
    if (!ok) return;

    try {
      await dataService.deleteFlashcardDeck(deckId);
      setUserCollections(prev => prev.filter(deck => deck.id !== deckId));
    } catch (error) {
      console.error('Error deleting deck:', error);
      toast.error('Failed to delete deck. Please try again.');
    }
  };

  const subjectOptions = Object.keys(AP_SUBJECTS).map(key => ({
    value: key,
    label: AP_SUBJECTS[key].name
  }));

  const filteredUserCollections = searchItems(
    searchQuery,
    userCollections.filter((c) => activeFolder === null || (c.folder || '') === activeFolder),
    (c) => [c.title, c.subject],
  );

  const addFolder = async () => {
    const name = (newFolder || '').trim();
    if (!name) { setNewFolder(null); return; }
    if (folders.includes(name)) { toast.warning('You already have a folder with that name.'); return; }
    const next = [...folders, name];
    try {
      await dataService.saveFlashcardFolders(user.uid, next);
      setFolders(next);
      setNewFolder(null);
      setActiveFolder(name);
    } catch {
      toast.error('Couldn\'t create the folder. Try again.');
    }
  };

  const moveDeck = async (deck, folder) => {
    setUserCollections(prev => prev.map(d => (d.id === deck.id ? { ...d, folder } : d)));
    try {
      await dataService.updateFlashcardDeck(deck.id, { folder });
    } catch {
      setUserCollections(prev => prev.map(d => (d.id === deck.id ? { ...d, folder: deck.folder || '' } : d)));
      toast.error('Couldn\'t move the deck. Try again.');
    }
  };

  const deleteFolder = async (name) => {
    const inside = userCollections.filter(d => d.folder === name);
    const ok = await confirm({
      title: `Delete the "${name}" folder?`,
      message: inside.length ? `Its ${inside.length} ${inside.length === 1 ? 'deck stays' : 'decks stay'} in My Flashcards, just outside any folder.` : 'It\'s empty.',
      confirmText: 'Delete folder',
    });
    if (!ok) return;
    try {
      await Promise.all(inside.map(d => dataService.updateFlashcardDeck(d.id, { folder: '' })));
      const next = folders.filter(f => f !== name);
      await dataService.saveFlashcardFolders(user.uid, next);
      setFolders(next);
      setUserCollections(prev => prev.map(d => (d.folder === name ? { ...d, folder: '' } : d)));
      setActiveFolder(null);
    } catch {
      toast.error('Couldn\'t delete the folder. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-base-950 text-content-primary">
      {studyingDeck ? (
        // Study Interface
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
          <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6 md:mb-8">
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-content-primary truncate">{courseTitle(studyingDeck.title)}</h1>
              <p className="text-xs sm:text-sm text-content-muted">
                Card {currentCardIndex + 1} of {studyingDeck.cards.length}
              </p>
              {/* Phones rarely have a keyboard; tablets and laptops do. */}
              <p className="hidden sm:block text-caption text-content-muted mt-1">
                Keys: <kbd>Space</kbd> show answer, <kbd>1</kbd> didn't know, <kbd>2</kbd> got it, <kbd>←</kbd> <kbd>→</kbd> previous / next, <kbd>Esc</kbd> exit
              </p>
            </div>
            <Button
              onClick={() => setStudyingDeck(null)}
              aria-keyshortcuts="Escape"
              variant="outline"
              className="flex-shrink-0 text-xs sm:text-sm px-2 sm:px-4"
            >
              <X className="w-4 h-4 sm:mr-2" strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Exit Study</span>
            </Button>
          </div>

          <div className="mb-6">
            <div className="w-full bg-base-800 rounded-full h-2">
              <div 
                className="bg-content-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${((currentCardIndex + 1) / studyingDeck.cards.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <Card className="p-4 sm:p-6 md:p-8 mb-4 sm:mb-6 min-h-[200px] flex flex-col justify-center">
            <div className="text-center">
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-content-primary mb-4 sm:mb-6">
                Question
              </h2>
              <div className={`leading-relaxed ${showAnswer ? 'text-sm sm:text-base text-content-secondary' : 'text-sm sm:text-base md:text-lg text-content-primary'}`}>
                <MarkdownRenderer content={studyingDeck.cards[currentCardIndex]?.question || 'No question available'} />
              </div>
              {showAnswer && (
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
                  <h2 className="text-base sm:text-lg md:text-xl font-bold text-content-primary mb-3">Answer</h2>
                  <div className="text-sm sm:text-base md:text-lg text-content-primary leading-relaxed">
                    <MarkdownRenderer content={studyingDeck.cards[currentCardIndex]?.answer || 'No answer available'} />
                  </div>
                </div>
              )}
              {!showAnswer && (
                <Button
                  onClick={() => setShowAnswer(true)}
                  aria-keyshortcuts="Space"
                  className="mt-4 sm:mt-6 bg-content-primary text-base-950 hover:opacity-90 text-sm sm:text-base"
                >
                  Show Answer
                </Button>
              )}
            </div>
          </Card>

          {showAnswer && (
            <div className="flex flex-col gap-3">
              <div className="text-center text-content-secondary">
                How well did you know this?
              </div>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => handleCardAnswer(false)}
                  aria-keyshortcuts="1"
                  variant="outline"
                  className="border-error-500 text-error-400 hover:bg-error-500/20"
                >
                  Didn't Know
                </Button>
                <Button
                  onClick={() => handleCardAnswer(true)}
                  aria-keyshortcuts="2"
                  className="bg-content-primary text-base-950 hover:opacity-90"
                >
                  <CheckCircle className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  Got It Right
                </Button>
              </div>
              <div className="flex gap-2 justify-center mt-4">
                <Button
                  onClick={handlePreviousCard}
                  aria-keyshortcuts="ArrowLeft"
                  disabled={currentCardIndex === 0}
                  variant="outline"
                  size="sm"
                >
                  Previous
                </Button>
                <Button
                  onClick={() => handleNextCard()}
                  aria-keyshortcuts="ArrowRight"
                  variant="outline"
                  size="sm"
                >
                  {currentCardIndex === studyingDeck.cards.length - 1 ? 'Finish' : 'Next'}
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        // Main Flashcards Interface
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <h1 className="text-2xl font-display font-semibold text-content-primary mb-2">Flashcards</h1>
          <p className="text-sm sm:text-base text-content-secondary">
            Create and study flashcard decks.
          </p>
          <div className="mt-3 flex justify-center">
            <ModelSelector
              value={selectedModel}
              onChange={(m) => { setSelectedModel(m); saveSelectedModel(m); }}
            />
          </div>
        </div>

        {/* Tabs: My Decks / Public */}
        <div className="mb-6 sm:mb-8">
          <div className="flex justify-center mb-6">
            <div className="flex bg-base-850 p-1 rounded-lg border border-border">
              <button
                onClick={() => setActiveTab('my')}
                className={`px-4 sm:px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  activeTab === 'my'
                    ? 'bg-content-primary text-base-950 shadow-sm'
                    : 'text-content-muted hover:text-content-primary'
                }`}
              >
                <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                My Decks
              </button>
              <button
                onClick={() => setActiveTab('public')}
                className={`px-4 sm:px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  activeTab === 'public'
                    ? 'bg-content-primary text-base-950 shadow-sm'
                    : 'text-content-muted hover:text-content-primary'
                }`}
              >
                <Globe className="w-4 h-4" strokeWidth={1.5} />
                Public Decks
              </button>
            </div>
          </div>

          {/* Search Bar (context-aware) */}
          {activeTab === 'my' ? (
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-content-muted" strokeWidth={1.5} />
              <Input
                placeholder="Search your flashcard collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 text-center"
              />
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-content-muted" strokeWidth={1.5} />
                  <Input
                    placeholder="Search public flashcards by topic, title, or description..."
                    value={publicSearchQuery}
                    onChange={(e) => setPublicSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') searchPublicDecks(); }}
                    className="pl-10"
                  />
                </div>
                <div className="w-full sm:w-48">
                  <CustomDropdown
                    options={[{ value: '', label: 'All Subjects' }, ...subjectOptions]}
                    value={publicSubjectFilter}
                    onChange={setPublicSubjectFilter}
                    placeholder="Filter by subject"
                  />
                </div>
                <Button
                  onClick={searchPublicDecks}
                  disabled={isSearchingPublic}
                  className="bg-content-primary text-base-950 hover:opacity-90 whitespace-nowrap"
                >
                  {isSearchingPublic ? (
                    <div className="w-4 h-4 border-2 border-base-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" strokeWidth={1.5} />
                  )}
                  <span className="ml-2 hidden sm:inline">Search</span>
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* My Flashcards Section */}
        {activeTab === 'my' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
            <h2 className="text-xl sm:text-2xl font-bold text-content-primary">My Flashcards</h2>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              <Button
                onClick={() => setShowManualCreate(true)}
                className="flex-1 sm:flex-none bg-content-primary text-base-950 hover:opacity-90 text-sm"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" strokeWidth={1.5} />
                <span className="sm:hidden">Manual</span>
                <span className="hidden sm:inline">Create Manual</span>
              </Button>
              <Button
                onClick={() => setShowCreateForm(true)}
                className="flex-1 sm:flex-none bg-content-primary text-base-950 hover:opacity-90 text-sm"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" strokeWidth={1.5} />
                <span className="sm:hidden">With AI</span>
                <span className="hidden sm:inline">Create with AI</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowQuizletImport(true)}
                className="flex-1 sm:flex-none text-sm"
              >
                <Upload className="w-4 h-4 mr-1 sm:mr-2" strokeWidth={1.5} />
                <span className="sm:hidden">Import</span>
                <span className="hidden sm:inline">Import from Quizlet</span>
              </Button>
            </div>
          </div>

          {showQuizletImport && (
            <QuizletImport
              onClose={() => setShowQuizletImport(false)}
              onImport={handleQuizletImport}
              isSaving={isImporting}
            />
          )}

          {/* Create Form */}
          {showCreateForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-content-primary mb-4">Create AI Flashcards</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-content-secondary mb-2">
                      Subject
                    </label>
                    <CustomDropdown
                      options={subjectOptions}
                      value={createSubject}
                      onChange={setCreateSubject}
                      placeholder="Select a subject..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-content-secondary mb-2">
                      Topic
                    </label>
                    <Input
                      placeholder="e.g., Cell Structure, Limits, French Revolution"
                      value={createTopic}
                      onChange={(e) => setCreateTopic(e.target.value)}
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-content-secondary mb-2">
                    Description (Optional)
                  </label>
                  <Input
                    placeholder="Additional details about what to include..."
                    value={createDescription}
                    onChange={(e) => setCreateDescription(e.target.value)}
                  />
                  <p className="text-xs text-content-muted mt-1">
                    💡 LaTeX math is supported! Use $x^2$ for inline math or $$x + y = z$$ for block math
                  </p>
                </div>
                {/* Visibility Toggle */}
                <div className="mb-4 flex items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isPublicDeck}
                    aria-label="Make this deck public"
                    onClick={() => setIsPublicDeck(!isPublicDeck)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      isPublicDeck ? 'bg-content-primary' : 'bg-base-750'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      isPublicDeck ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {isPublicDeck ? <Globe className="w-4 h-4 text-content-muted" strokeWidth={1.5} /> : <Lock className="w-4 h-4 text-content-muted" strokeWidth={1.5} />}
                    <span className="text-sm text-content-secondary">
                      {isPublicDeck ? 'Public — anyone can find and copy this deck' : 'Private — only you can see this deck'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleCreateCollection}
                    disabled={!createSubject || !createTopic || isGenerating}
                    className="bg-content-primary text-base-950 hover:opacity-90"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-content-muted border-t-transparent rounded-full animate-spin mr-2"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
                        Generate Flashcards
                      </>
                    )}
                  </Button>
                  {isGenerating && (
                    <ProgressIndicator
                      label="Writing your deck"
                      hint="Larger decks take proportionally longer."
                      className="mt-4"
                    />
                  )}
                  <Button
                    variant="outline"
                    onClick={() => setShowCreateForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Manual Create Form */}
          {showManualCreate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-content-primary mb-4">Create Manual Flashcards</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-content-secondary mb-2">
                      Deck Title
                    </label>
                    <Input
                      placeholder="e.g., Biology Chapter 5 Study Cards"
                      value={manualTitle}
                      onChange={(e) => setManualTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-content-secondary mb-2">
                      Subject (Optional)
                    </label>
                    <CustomDropdown
                      options={[{value: '', label: 'General'}, ...subjectOptions]}
                      value={createSubject}
                      onChange={setCreateSubject}
                      placeholder="Select a subject..."
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-content-secondary mb-2">
                    Description (Optional)
                  </label>
                  <Input
                    placeholder="Brief description of this deck..."
                    value={createDescription}
                    onChange={(e) => setCreateDescription(e.target.value)}
                  />
                </div>

                {/* Cards */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-md font-medium text-content-secondary">Cards</h4>
                    <Button
                      onClick={addCard}
                      variant="outline"
                      size="sm"
                    >
                      <Plus className="w-4 h-4 mr-1" strokeWidth={1.5} />
                      Add Card
                    </Button>
                  </div>
                  
                  {manualCards.map((card, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-base-800/30 rounded-lg border border-border-strong"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-content-secondary">Card {index + 1}</span>
                        {manualCards.length > 1 && (
                          <Button
                            onClick={() => removeCard(index)}
                            variant="ghost"
                            size="sm"
                            className="text-error-400 hover:text-error-300"
                          >
                            <X className="w-4 h-4" strokeWidth={1.5} />
                          </Button>
                        )}
                      </div>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-medium text-content-muted mb-1">
                            Question
                          </label>
                          <Input
                            placeholder="Enter your question..."
                            value={card.question}
                            onChange={(e) => updateCard(index, 'question', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-content-muted mb-1">
                            Answer
                          </label>
                          <textarea
                            placeholder="Enter the answer..."
                            value={card.answer}
                            onChange={(e) => updateCard(index, 'answer', e.target.value)}
                            className="w-full bg-base-800 border border-border-strong rounded-lg px-3 py-2 text-content-primary placeholder:text-content-muted focus:border-content-muted focus:outline-none transition-colors resize-none"
                            rows={3}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Visibility Toggle */}
                <div className="mb-4 flex items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isPublicDeck}
                    aria-label="Make this deck public"
                    onClick={() => setIsPublicDeck(!isPublicDeck)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                      isPublicDeck ? 'bg-content-primary' : 'bg-base-750'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      isPublicDeck ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {isPublicDeck ? <Globe className="w-4 h-4 text-content-muted" strokeWidth={1.5} /> : <Lock className="w-4 h-4 text-content-muted" strokeWidth={1.5} />}
                    <span className="text-sm text-content-secondary">
                      {isPublicDeck ? 'Public — anyone can find and copy this deck' : 'Private — only you can see this deck'}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handleManualCreate}
                    disabled={!manualTitle || manualCards.some(card => !card.question || !card.answer)}
                    className="bg-content-primary text-base-950 hover:opacity-90"
                  >
                    <Save className="w-4 h-4 mr-2" strokeWidth={1.5} />
                    Create Deck
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowManualCreate(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Folders */}
          {user && (
            <div className="flex flex-wrap items-center gap-2 mb-5" role="group" aria-label="Folders">
              {[[null, 'All decks', userCollections.length], ...folders.map(f => [f, f, userCollections.filter(d => d.folder === f).length])].map(([key, label, n]) => (
                <button key={label} type="button" onClick={() => setActiveFolder(key)} aria-pressed={activeFolder === key}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-colors ${
                    activeFolder === key ? 'border-content-primary bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary hover:text-content-primary'
                  }`}>
                  {key !== null && <Folder className="w-3.5 h-3.5" strokeWidth={1.5} />}
                  {label}<span className="text-content-muted">{n}</span>
                </button>
              ))}
              {newFolder === null ? (
                <button type="button" onClick={() => setNewFolder('')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-dashed border-border-strong text-sm text-content-muted hover:text-content-primary">
                  <FolderPlus className="w-3.5 h-3.5" strokeWidth={1.5} />New folder
                </button>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); addFolder(); }} className="inline-flex items-center gap-1.5">
                  <input autoFocus value={newFolder} onChange={(e) => setNewFolder(e.target.value)} maxLength={40}
                    onKeyDown={(e) => { if (e.key === 'Escape') setNewFolder(null); }}
                    placeholder="Folder name" aria-label="New folder name"
                    className="w-40 px-3 py-1.5 rounded-full bg-base-800 border border-border-strong text-sm text-content-primary placeholder:text-content-muted" />
                  <button type="submit" className="px-3 py-1.5 rounded-full bg-content-primary text-base-950 text-sm">Add</button>
                  <button type="button" onClick={() => setNewFolder(null)} className="px-2 py-1.5 text-sm text-content-muted">Cancel</button>
                </form>
              )}
              {activeFolder !== null && (
                <button type="button" onClick={() => deleteFolder(activeFolder)} className="ml-auto inline-flex items-center gap-1 text-xs text-content-muted hover:text-error-400">
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />Delete folder
                </button>
              )}
            </div>
          )}

          {/* User Collections */}
          {user ? (
            filteredUserCollections.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUserCollections.map((collection) => (
                  <motion.div
                    key={collection.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.02 }}
                    className="cursor-pointer"
                  >
                    <Card className="p-6 h-full hover:bg-base-850/50 transition-all duration-200 group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h3 className="text-lg font-bold text-content-primary group-hover:text-content-muted transition-colors truncate">
                              {courseTitle(collection.title)}
                            </h3>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleToggleVisibility(collection); }}
                              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${
                                collection.isPublic
                                  ? 'bg-base-800 text-content-muted hover:bg-content-primary hover:text-base-950'
                                  : 'bg-base-800 text-content-muted hover:bg-base-750'
                              }`}
                              title={collection.isPublic ? 'Click to make private' : 'Click to make public'}
                            >
                              {collection.isPublic ? <Globe className="w-3 h-3" strokeWidth={1.5} /> : <Lock className="w-3 h-3" strokeWidth={1.5} />}
                              {collection.isPublic ? 'Public' : 'Private'}
                            </button>
                          </div>
                          <p className="text-sm text-content-muted mb-3">
                            {collection.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-content-muted mb-4">
                            <div className="flex items-center gap-1">
                              <BookOpen className="w-3 h-3" strokeWidth={1.5} />
                              <span>{collection.cardCount} cards</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" strokeWidth={1.5} />
                              <span>{collection.lastStudied}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {folders.length > 0 && (
                        <label className="flex items-center gap-2 mb-3 text-xs text-content-muted" onClick={(e) => e.stopPropagation()}>
                          <Folder className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                          <span className="sr-only">Folder for {collection.title}</span>
                          <select value={collection.folder || ''} onChange={(e) => moveDeck(collection, e.target.value)}
                            className="flex-1 min-w-0 px-2 py-1 rounded-md bg-base-800 border border-border text-xs text-content-secondary">
                            <option value="">No folder</option>
                            {folders.map(f => <option key={f} value={f}>{f}</option>)}
                          </select>
                        </label>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleStudyCollection(collection)}
                          aria-label={`Study ${collection.title}`}
                          className="flex-1 bg-content-primary text-base-950 hover:opacity-90"
                        >
                          <Play className="w-4 h-4 mr-2" strokeWidth={1.5} />
                          Study
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => startEditingDeck(collection)}
                          aria-label={`Edit ${collection.title}`}
                          className="hover:bg-content-primary/20 hover:border-content-primary"
                        >
                          <Edit3 className="w-4 h-4" strokeWidth={1.5} />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteDeck(collection.id)}
                          aria-label={`Delete ${collection.title}`}
                          className="hover:bg-error-500/20 hover:border-error-500"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : activeFolder !== null || (searchQuery && userCollections.length) ? (
              <Card className="p-8 text-center">
                <Folder className="w-10 h-10 text-content-muted mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-content-secondary">
                  {searchQuery ? 'No decks match that search here.' : 'This folder is empty. Use the folder menu on any deck to move it here.'}
                </p>
              </Card>
            ) : (
              <Card className="p-8 text-center">
                <BookOpen className="w-16 h-16 text-content-muted mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-content-secondary mb-2">No flashcards yet</h3>
                <p className="text-content-muted mb-6">Create your first AI-powered flashcard collection to get started.</p>
                <Button
                  onClick={() => setShowCreateForm(true)}
                  className="bg-content-primary text-base-950 hover:opacity-90"
                >
                  <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  Create Flashcards
                </Button>
              </Card>
            )
          ) : (
            <Card className="p-8 text-center">
              <BookOpen className="w-16 h-16 text-content-muted mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-content-secondary mb-2">Sign up to create flashcards</h3>
              <p className="text-content-muted mb-6">Create a free account to build your own custom flashcard decks with AI assistance.</p>
              <Button
                onClick={() => navigate('/login', { state: { from: location } })}
                className="bg-content-primary text-base-950 hover:opacity-90"
              >
                Create Account
              </Button>
            </Card>
          )}
        </motion.div>
        )}

        {/* Public Flashcards Section */}
        {activeTab === 'public' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-content-muted" strokeWidth={1.5} />
            <h2 className="text-xl sm:text-2xl font-bold text-content-primary">Public Flashcards</h2>
          </div>

          {isSearchingPublic ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-content-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : publicDecks.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publicDecks.map((deck) => (
                <motion.div
                  key={deck.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="p-6 h-full hover:bg-base-850/50 transition-all duration-200 group">
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-content-primary group-hover:text-content-muted transition-colors truncate">
                          {courseTitle(deck.title)}
                        </h3>
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-base-800 text-content-muted whitespace-nowrap">
                          <Globe className="w-3 h-3" strokeWidth={1.5} />
                          Public
                        </span>
                      </div>
                      {deck.topic && (
                        <p className="text-xs text-content-muted mb-1">{shortSubjectName(deck.subject)}</p>
                      )}
                      <p className="text-sm text-content-muted mb-3 line-clamp-2">
                        {deck.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-content-muted flex-wrap">
                        {deck.creatorName && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setPublicSearchQuery(deck.creatorName);
                            }}
                            className="flex items-center gap-1 hover:text-content-primary transition-colors"
                            title={`View all decks by ${deck.creatorName}`}
                          >
                            <User className="w-3 h-3" strokeWidth={1.5} />
                            <span>{deck.creatorName}</span>
                          </button>
                        )}
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" strokeWidth={1.5} />
                          <span>{deck.cardCount || deck.cards?.length || 0} cards</span>
                        </div>
                        {deck.createdAt && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" strokeWidth={1.5} />
                            <span>{deck.createdAt instanceof Date ? deck.createdAt.toLocaleDateString() : 'Recently'}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {deck.userId !== user?.uid && (
                        <Button
                          size="sm"
                          onClick={() => handleCopyPublicDeck(deck)}
                          disabled={copyingDeckId === deck.id}
                          className="flex-1 bg-content-primary text-base-950 hover:opacity-90"
                        >
                          {copyingDeckId === deck.id ? (
                            <div className="w-4 h-4 border-2 border-base-950 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>
                              <Copy className="w-4 h-4 mr-2" strokeWidth={1.5} />
                              Copy to My Decks
                            </>
                          )}
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStudyCollection(deck)}
                        className="hover:bg-content-primary/20 hover:border-content-primary"
                      >
                        <Play className="w-4 h-4" strokeWidth={1.5} />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Globe className="w-16 h-16 text-content-muted mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-content-secondary mb-2">No public decks found</h3>
              <p className="text-content-muted mb-4">
                {publicSearchQuery || publicSubjectFilter
                  ? 'Try a different search term or clear your filters.'
                  : 'Be the first to share a flashcard deck! Create a deck and toggle it to Public.'}
              </p>
              {(publicSearchQuery || publicSubjectFilter) && (
                <Button
                  variant="outline"
                  onClick={() => { setPublicSearchQuery(''); setPublicSubjectFilter(''); }}
                >
                  Clear Filters
                </Button>
              )}
            </Card>
          )}
        </motion.div>
        )}
      </div>
      )}

      {/* Deck Editing Modal */}
      {editingDeck && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-base-850 rounded-lg border border-border w-full max-w-2xl max-h-[80vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-content-primary">Edit Deck</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-content-secondary mb-2">Title</label>
                <Input
                  value={editingDeck.title}
                  onChange={(e) => setEditingDeck(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-content-secondary mb-2">Description</label>
                <Input
                  value={editingDeck.description}
                  onChange={(e) => setEditingDeck(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-content-secondary mb-2">Visibility</label>
                <button
                  type="button"
                  role="switch"
                  aria-checked={!!editingDeck.isPublic}
                  aria-label="Public deck"
                  onClick={() => setEditingDeck(prev => ({ ...prev, isPublic: !prev.isPublic }))}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                    editingDeck.isPublic
                      ? 'border-content-muted bg-content-primary/10 text-content-muted'
                      : 'border-border bg-base-800/50 text-content-secondary'
                  }`}
                >
                  {editingDeck.isPublic ? (
                    <>
                      <Globe className="w-4 h-4" strokeWidth={1.5} />
                      <span className="text-sm font-medium">Public</span>
                      <span className="text-xs text-content-muted ml-1">— Anyone can find and copy this deck</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" strokeWidth={1.5} />
                      <span className="text-sm font-medium">Private</span>
                      <span className="text-xs text-content-muted ml-1">— Only you can see this deck</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-content-secondary mb-2">Cards</label>
                <div className="space-y-3">
                  {editingDeck.cards.map((card, index) => (
                    <div key={index} className="p-4 bg-base-800/30 rounded-lg border border-border-strong">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-content-secondary">Card {index + 1}</span>
                        <Button
                          onClick={() => startEditingCard(editingDeck.originalId, index)}
                          aria-label={`Edit card ${index + 1}`}
                          variant="ghost"
                          size="sm"
                        >
                          <Edit3 className="w-4 h-4" strokeWidth={1.5} />
                        </Button>
                      </div>
                      <div className="text-sm text-content-muted">
                        <div className="mb-1"><strong>Q:</strong> {card.question}</div>
                        <div><strong>A:</strong> {card.answer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-border flex gap-3">
              <Button onClick={saveEditedDeck} className="bg-content-primary text-base-950 hover:opacity-90">
                <Save className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Save Changes
              </Button>
              <Button variant="outline" onClick={cancelEditingDeck}>
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Card Editing Modal */}
      {editingCard && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-base-850 rounded-lg border border-border w-full max-w-lg"
          >
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-content-primary">Edit Card</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-content-secondary mb-2">Question</label>
                <textarea
                  value={editingCard.question}
                  onChange={(e) => setEditingCard(prev => ({ ...prev, question: e.target.value }))}
                  className="w-full bg-base-800 border border-border-strong rounded-lg px-3 py-2 text-content-primary placeholder:text-content-muted focus:border-content-muted focus:outline-none transition-colors resize-none"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-content-secondary mb-2">Answer</label>
                <textarea
                  value={editingCard.answer}
                  onChange={(e) => setEditingCard(prev => ({ ...prev, answer: e.target.value }))}
                  className="w-full bg-base-800 border border-border-strong rounded-lg px-3 py-2 text-content-primary placeholder:text-content-muted focus:border-content-muted focus:outline-none transition-colors resize-none"
                  rows={4}
                />
              </div>
            </div>
            <div className="p-6 border-t border-border flex gap-3">
              <Button onClick={saveEditedCard} className="bg-content-primary text-base-950 hover:opacity-90">
                <Save className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Save Card
              </Button>
              <Button variant="outline" onClick={cancelEditingCard}>
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default FlashcardsPage;
