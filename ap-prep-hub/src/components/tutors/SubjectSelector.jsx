import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '../../utils/helpers';
import {
  BookOpen,
  Brain,
  Search,
  TrendingUp,
  Zap,
  BarChart3,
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
  TrendingUp as Economics,
  Brush,
  Microscope,
  Earth,
  Scale,
  MapPin,
  Scroll,
  PenTool
} from 'lucide-react';
import { Card, CardContent, Input } from '../ui/UIComponents';
import { useAuth } from '../../contexts/AuthContext';
import { getAvailableSubjects, getSubjectName } from '../../constants/comprehensiveCurriculum';
import { searchSubjects } from '../../utils/subjectSearch';
import { getSubjectColor } from '../../constants/subjectColors';
import { doc, getDoc, disableNetwork, enableNetwork } from 'firebase/firestore';
import { db } from '../../config/firestore';
import { subjectSlug, subjectBlurb } from '../../constants/subjects';
import { withStallRecovery } from '../../utils/stallRecovery';
import errorLogger from '../../utils/errorLogger';

const SubjectSelector = ({ subjects, selectedSubject, onSelectSubject }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredSubject, setHoveredSubject] = useState(null);
  const searchRef = React.useRef(null);

  // "/" focuses the search, unless the student is already typing somewhere.
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  // The profile AuthContext already loaded shows at once; a fresh read then
  // picks up subjects changed in Settings since sign-in.
  const [freshSubjects, setFreshSubjects] = useState(null);
  const profileSubjects = user?.subjects;
  const userSubjects = React.useMemo(() => freshSubjects || profileSubjects || [], [freshSubjects, profileSubjects]);
  const uid = user?.uid;

  React.useEffect(() => {
    if (!uid) return undefined;
    let live = true;
    // Same stall as Settings: a getDoc on a wedged connection never settles,
    // and this section used to stay hidden until a reload.
    withStallRecovery(
      () => getDoc(doc(db, 'users', uid)),
      async () => { await disableNetwork(db); await enableNetwork(db); },
    )
      .then((snap) => { if (live && snap.exists()) setFreshSubjects(snap.data().subjects || []); })
      .catch((error) => errorLogger.warn('Could not load your subjects', { error: error?.message }));
    return () => { live = false; };
  }, [uid]);

  // Enhanced subject data with modern features - using comprehensive curriculum
  const enhancedSubjects = React.useMemo(() => {
    const comprehensiveSubjects = getAvailableSubjects();

    const allSubjects = comprehensiveSubjects.map(subjectKey => {
      const name = getSubjectName(subjectKey);
      return {
        id: subjectKey,
        name: name,
        description: subjectBlurb(subjectKey),
        icon: getSubjectIcon(subjectKey),
        color: getSubjectColor(subjectKey),
        isUserSubject: userSubjects.includes(subjectKey)
      };
    });

    // Sort: user subjects first (alphabetically), then other subjects (alphabetically)
    const userSelectedSubjects = allSubjects.filter(s => s.isUserSubject).sort((a, b) => a.name.localeCompare(b.name));
    const otherSubjects = allSubjects.filter(s => !s.isUserSubject).sort((a, b) => a.name.localeCompare(b.name));

    return [...userSelectedSubjects, ...otherSubjects];
  }, [userSubjects]);

  // Best match first; nicknames, initials and typos count (utils/subjectSearch).
  const filteredSubjects = React.useMemo(() => searchSubjects(searchTerm, enhancedSubjects), [searchTerm, enhancedSubjects]);

  // Separate filtered subjects into user subjects and others
  const filteredUserSubjects = filteredSubjects.filter(s => s.isUserSubject);
  const filteredOtherSubjects = filteredSubjects.filter(s => !s.isUserSubject);

  const handleSubjectSelect = (subjectId) => {
    onSelectSubject(subjectId);
    // Use createPageUrl so the URL stays consistent with the kebab-case
    // routing migration. Hardcoding "/AITutors/..." here previously caused
    // a 404 on subject click — React Router's client-side navigation
    // bypasses Netlify's PascalCase→kebab-case 301 redirects.
    navigate(createPageUrl('AITutors', subjectSlug(subjectId) || encodeURIComponent(subjectId)));
  };

  const hasUserSubjects = user && filteredUserSubjects.length > 0;

  return (
    <div className="min-h-screen bg-base-950">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
        {/* Page Header. No entrance fades here either (see the grid note
            below): the page itself already fades in once. */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-content-primary mb-2">
            AI Tutors
          </h1>
          <p className="text-sm sm:text-base text-content-muted">
            Choose a subject to start studying.
          </p>
        </div>

        {/* Search: full width; "/" jumps here from anywhere on the page. */}
        <div className="mb-8 sm:mb-10 relative">
          <Input
            ref={searchRef}
            type="search"
            icon={Search}
            placeholder="Search subjects..."
            aria-label="Search subjects"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') { setSearchTerm(''); e.currentTarget.blur(); } }}
            className="text-base md:text-lg py-4 md:py-5 pr-12"
          />
          {!searchTerm && <kbd aria-hidden="true" className="hidden [@media(hover:hover)]:flex absolute right-4 top-1/2 -translate-y-1/2 items-center justify-center w-6 h-6 rounded-sm border border-border text-xs text-content-muted pointer-events-none">/</kbd>}
        </div>

        {/* Subject Grid */}
        <div>
          {/* User's Selected Subjects Section */}
          {hasUserSubjects && (
            <div className="mb-10">
              <div className="mb-5">
                <h2 className="text-lg sm:text-xl md:text-2xl font-display font-semibold text-content-primary">
                  Your Subjects
                </h2>
              </div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
                // NO entrance animation on this grid, deliberately.
                //
                // It used to be `variants={staggerContainer()} initial="hidden"
                // whileInView="visible" viewport={{ once: true }}`. `once: true`
                // fires the hidden -> visible transition a single time, so cards
                // mounted later — after clearing a search — stayed at the
                // "hidden" variant (opacity 0) forever. They still occupied
                // their grid cells, so subjects vanished and left gaps behind.
                //
                // Switching to `animate` fixed that case, but the deeper problem
                // is that the subject list is the entry point to the whole app
                // and it was rendering at opacity 0 until JavaScript animated it
                // up. Anything that stops the animation loop — a backgrounded
                // tab (requestAnimationFrame is throttled and Framer never
                // leaves `initial`), a Framer error, an aggressive power saver —
                // leaves a student staring at an empty page.
                //
                // A decorative stagger is not worth that. The cards render
                // visible; `layout` still animates re-flow when filtering.
              >
                <AnimatePresence>
                  {filteredUserSubjects.map((subject, index) => (
                    <SubjectCard
                      key={subject.id}
                      subject={subject}
                      index={index}
                      hoveredSubject={hoveredSubject}
                      setHoveredSubject={setHoveredSubject}
                      handleSubjectSelect={handleSubjectSelect}
                      isUserSubject={true}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )}

          {filteredSubjects.length === 0 && (
            <p role="status" className="text-body text-content-muted text-center py-10">
              No subject matches “{searchTerm.trim()}”. Try a shorter word or a nickname like “apush” or “calc bc”.
            </p>
          )}

          {/* All Other Subjects Section */}
          {filteredOtherSubjects.length > 0 && (
            <div>
              {/* Always present so the cards' h3s sit under an h2; only shown beside "Your Subjects". */}
              <div className={hasUserSubjects ? 'mb-5' : 'sr-only'}>
                <h2 className="text-lg sm:text-xl md:text-2xl font-display font-semibold text-content-primary">
                  All Subjects
                </h2>
              </div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
                // NO entrance animation on this grid, deliberately.
                //
                // It used to be `variants={staggerContainer()} initial="hidden"
                // whileInView="visible" viewport={{ once: true }}`. `once: true`
                // fires the hidden -> visible transition a single time, so cards
                // mounted later — after clearing a search — stayed at the
                // "hidden" variant (opacity 0) forever. They still occupied
                // their grid cells, so subjects vanished and left gaps behind.
                //
                // Switching to `animate` fixed that case, but the deeper problem
                // is that the subject list is the entry point to the whole app
                // and it was rendering at opacity 0 until JavaScript animated it
                // up. Anything that stops the animation loop — a backgrounded
                // tab (requestAnimationFrame is throttled and Framer never
                // leaves `initial`), a Framer error, an aggressive power saver —
                // leaves a student staring at an empty page.
                //
                // A decorative stagger is not worth that. The cards render
                // visible; `layout` still animates re-flow when filtering.
              >
                <AnimatePresence>
                  {filteredOtherSubjects.map((subject, index) => (
                    <SubjectCard
                      key={subject.id}
                      subject={subject}
                      index={index}
                      hoveredSubject={hoveredSubject}
                      setHoveredSubject={setHoveredSubject}
                      handleSubjectSelect={handleSubjectSelect}
                      isUserSubject={false}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// SubjectCard Component
const SubjectCard = React.forwardRef(({ subject, index, hoveredSubject, setHoveredSubject, handleSubjectSelect, isUserSubject }, ref) => (
  <motion.div
    ref={ref}
    key={subject.id}
    layout
    exit={{ opacity: 0, y: -15 }}
    onHoverStart={() => setHoveredSubject(subject.id)}
    onHoverEnd={() => setHoveredSubject(null)}
  >
    <Card
      className={`cursor-pointer h-full bg-base-850/80 backdrop-blur-sm border transition-all duration-200 relative rounded-md overflow-hidden ${
        subject.color.border
      } ${
        hoveredSubject === subject.id
          ? `shadow-lg ${subject.color.glow}`
          : ''
      }`}
      onClick={() => handleSubjectSelect(subject.id)}
    >
      {/* Category color stripe at top for user subjects */}
      {isUserSubject && (
        <div className={`h-0.5 ${subject.color.bg}`} />
      )}

      <CardContent className="p-0">
        <div className={isUserSubject ? 'p-5' : 'p-4'}>
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-2.5 h-2.5 rounded-full ${subject.color.bg} flex-shrink-0`} />
            <h3 className={`font-semibold text-content-primary ${isUserSubject ? 'text-base' : 'text-sm'}`}>
              {subject.name}
            </h3>
          </div>

          <p className={`text-content-muted leading-relaxed ${isUserSubject ? 'text-sm ml-5.5' : 'text-xs ml-5.5'}`} style={{ marginLeft: '1.375rem' }}>
            {subject.description}
          </p>
        </div>
      </CardContent>
    </Card>
  </motion.div>
));

// Helper functions for dynamic styling - consistent with AITutors
function getSubjectIcon(subjectId) {
  const iconMap = {
    'biology': Microscope,
    'chemistry': Beaker,
    'physics': Atom,
    'environmental': Earth,
    'psychology': Brain,
    'calculus': Calculator,
    'statistics': BarChart3,
    'precalculus': Calculator,
    'computer': Code,
    'computerScience': Code,
    'programming': Code,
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
    'history': Landmark,
    'government': Scale,
    'politics': Users,
    'geography': MapPin,
    'humanGeography': Globe,
    'worldHistory': Globe,
    'usHistory': Landmark,
    'europeanHistory': Landmark,
    'economics': Economics,
    'macroeconomics': TrendingUp,
    'microeconomics': BarChart3,
    'art': Palette,
    'studio': Brush,
    'drawing': PenTool,
    'design': Palette,
    'music': Music,
    'research': BookOpen,
    'seminar': Users
  };

  const subjectLower = subjectId?.toLowerCase() || '';

  for (const [key, icon] of Object.entries(iconMap)) {
    if (subjectLower.includes(key.toLowerCase())) {
      return icon;
    }
  }

  if (subjectLower.includes('ap physics 1')) return Microscope;
  if (subjectLower.includes('ap physics 2')) return Atom;
  if (subjectLower.includes('mechanics')) return Calculator;
  if (subjectLower.includes('electricity') || subjectLower.includes('magnetism')) return Zap;
  if (subjectLower.includes('comparative')) return Globe;

  return BookOpen;
}


export default React.memo(SubjectSelector);
