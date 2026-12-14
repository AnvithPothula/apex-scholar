import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSubjectColor } from '../../constants/subjectColors';
import {
  getCurrentYearExamDates,
  SUBJECT_KEY_TO_EXAM_NAME,
  sittingFor,
} from '../../constants/apExamDates';

const FINAL_WEEK_DAYS = 7;
const FINAL_WEEK_MS = FINAL_WEEK_DAYS * 24 * 60 * 60 * 1000;

const formatExamDate = (d) =>
  d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

/**
 * ExamCountdown — displays a live countdown to the next AP exam for a given subject.
 *
 * Always states what it is counting down to; a bare number stack is unreadable
 * out of context. Shows days only until the final week, then adds hrs/min.
 *
 * Props:
 *   subjectKey  — curriculum subject key (e.g. "calculusAB")
 *   late        — the student ticked "taking the late exam" for this subject.
 *                 Without it the countdown targeted the main sitting while the
 *                 scheduler showed the late one, on the same screen.
 *   className   — optional extra classes for the outer wrapper
 */
export default function ExamCountdown({ subjectKey, late = false, className = '' }) {
  const [timeLeft, setTimeLeft] = useState(null); // { days, hours, minutes } | 'passed' | null
  const [exam, setExam] = useState(null); // { name, when } — what we're counting DOWN TO

  useEffect(() => {
    if (!subjectKey) return;

    const examName = SUBJECT_KEY_TO_EXAM_NAME[subjectKey];
    if (!examName) return;

    const examDates = getCurrentYearExamDates();
    const sitting = sittingFor(examDates[examName], late);
    if (!sitting) return;

    // Parse exam datetime in local time
    const [year, month, day] = sitting.date.split('-').map(Number);
    const [timePart, meridiem] = sitting.time.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);
    if (meridiem === 'PM' && hours !== 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
    const examDateTime = new Date(year, month - 1, day, hours, minutes, 0, 0);

    setExam({ name: examName, when: examDateTime, isLate: sitting.isLate });

    const compute = () => {
      const now = new Date();
      const diff = examDateTime - now;

      if (diff <= 0) {
        setTimeLeft('passed');
        return;
      }

      const totalMinutes = Math.floor(diff / 60_000);
      const mins = totalMinutes % 60;
      const totalHours = Math.floor(totalMinutes / 60);
      const hrs = totalHours % 24;
      const days = Math.floor(totalHours / 24);

      setTimeLeft({ days, hours: hrs, minutes: mins });
    };

    compute();
    // Ticking every minute only earns its keep in the final week. Months out,
    // the minutes column isn't even rendered, so a per-minute re-render is pure
    // waste — back off to hourly.
    const isFinalWeek = examDateTime - new Date() <= FINAL_WEEK_MS;
    const id = setInterval(compute, isFinalWeek ? 60_000 : 60 * 60_000);
    return () => clearInterval(id);
  }, [subjectKey, late]);

  // Render nothing when there is no data
  if (timeLeft === null) return null;

  const colors = getSubjectColor(subjectKey);

  if (timeLeft === 'passed') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`inline-flex items-center gap-2 rounded-xl border border-border bg-base-850 px-4 py-2 ${className}`}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: colors.accent }}
        />
        <span className="text-label text-content-muted">
          {exam ? `${exam.name} exam complete` : 'Exam complete'}
        </span>
      </motion.div>
    );
  }

  // Hours and minutes are meaningless detail when the exam is months away —
  // they only start mattering in the last week.
  const segments =
    timeLeft.days > FINAL_WEEK_DAYS
      ? [{ value: timeLeft.days, label: 'days' }]
      : [
          { value: timeLeft.days, label: 'days' },
          { value: timeLeft.hours, label: 'hrs' },
          { value: timeLeft.minutes, label: 'min' },
        ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`rounded-2xl border border-border bg-base-850 px-6 py-4 ${className}`}
      style={{ borderColor: `${colors.accent}33` }}
    >
      {/* Accent top bar */}
      <div
        className="mb-3 h-0.5 w-10 rounded-full"
        style={{ backgroundColor: colors.accent }}
      />

      {/* Say what the number IS. Without this the card is just a bare
          "279 DAYS | 13 HRS | 42 MIN" with no stated referent. */}
      {exam && (
        <p className="text-caption text-content-muted mb-2">
          Until the {exam.name} exam
          <span className="text-content-muted"> · {formatExamDate(exam.when)}</span>
        </p>
      )}

      <div className="flex items-end gap-0">
        {segments.map(({ value, label }, i) => (
          <div key={label} className="flex items-end gap-0">
            {/* Number + label pair */}
            <div className="flex flex-col items-center">
              {/* Plain number: the count-up animation waited to be scrolled
                  into view and read as "0 days" until then. Not in the subject
                  colour: several (emerald, cyan, pink) are ~2:1 on light mode. */}
              <span className="text-display font-bold leading-none tabular-nums text-content-primary">{value}</span>
              <span className="text-caption text-content-muted mt-0.5 uppercase tracking-widest">
                {label}
              </span>
            </div>

            {/* Separator — skip after last segment */}
            {i < segments.length - 1 && (
              <span className="mx-2 mb-3 text-h3 font-light text-content-muted select-none">
                |
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
