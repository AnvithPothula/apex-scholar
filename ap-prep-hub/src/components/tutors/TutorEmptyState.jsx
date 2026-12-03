import React from 'react';
import { BookOpen, ListChecks, Shapes, Footprints, ClipboardList } from 'lucide-react';

const topicTitle = (topic) => String(topic || '').replace(/^\d+(\.\d+)*\s+/, '').trim();

/**
 * Starter cards for a blank chat, built from the course's own units so they
 * name real content. Each card sends `text` in `mode` straight away.
 * @returns {Array<{key, icon, title, detail, text, mode}>}
 */
export function starterPrompts(course) {
  const units = Array.isArray(course?.units) ? course.units : [];
  const name = course?.name || 'this course';
  const [u1, u2] = units;
  const firstTopic = topicTitle(u1?.topics?.[0]);
  const cards = [];
  if (u1) {
    cards.push({ key: 'explain1', icon: BookOpen, title: `Explain ${u1.name}`, detail: 'The big ideas and what the exam asks', text: `Explain ${u1.name}: the big ideas and what the exam asks about it.`, mode: 'Explain' });
    cards.push({ key: 'quiz', icon: ListChecks, title: `Quiz me on ${u1.name}`, detail: '10 exam-style questions, then a score', text: `10 questions on ${u1.name}`, mode: 'Practice MCQ' });
  }
  if (firstTopic) {
    cards.push({ key: 'visual', icon: Shapes, title: firstTopic, detail: 'See it as a diagram, chart or animation', text: `Show me a visual that explains ${firstTopic}.`, mode: 'Explain' });
  }
  const walkUnit = u2 || u1;
  cards.push({
    key: 'walk', icon: Footprints, title: 'Walk me through an exam question',
    detail: walkUnit ? walkUnit.name : 'One problem, step by step',
    text: `Give me one exam-style free-response question${walkUnit ? ` on ${walkUnit.name}` : ''} and walk me through solving it.`,
    mode: 'Walkthrough',
  });
  if (u2) {
    cards.push({ key: 'explain2', icon: BookOpen, title: `Explain ${u2.name}`, detail: 'The big ideas and what the exam asks', text: `Explain ${u2.name}: the big ideas and what the exam asks about it.`, mode: 'Explain' });
  }
  cards.push({ key: 'rubric', icon: ClipboardList, title: 'How is the exam scored?', detail: 'The free-response rubrics', text: `Show me the scoring rubric for the ${name} free-response questions.`, mode: 'Explain' });
  return cards.slice(0, 6);
}

/** What a blank chat shows instead of a canned greeting. */
export default function TutorEmptyState({ course, subjectName, onStart, disabled }) {
  const cards = starterPrompts(course);
  return (
    <div className="py-4 sm:py-8">
      <h2 className="text-xl sm:text-2xl font-display font-semibold text-content-primary">What do you want to work on?</h2>
      <p className="mt-1 text-sm text-content-muted">Ask anything about {subjectName}, or start with one of these.</p>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {cards.map(({ key, icon: Icon, title, detail, text, mode }) => (
          <button
            key={key}
            type="button"
            disabled={disabled}
            onClick={() => onStart({ text, mode })}
            className="group text-left rounded-md border border-border bg-base-850 hover:bg-base-800 hover:border-border-strong p-3 sm:p-4 transition-colors disabled:opacity-50 flex gap-3 items-start min-h-[64px]"
          >
            <Icon strokeWidth={1.5} className="w-5 h-5 mt-0.5 shrink-0 text-primary-400" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-sm font-medium text-content-primary">{title}</span>
              <span className="block text-xs text-content-muted mt-0.5">{detail}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
