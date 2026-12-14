import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { RotateCw, Brain, CheckCircle, X, Target, TrendingUp, Trophy, FileQuestion, HelpCircle, Printer, Sparkles, MinusCircle } from 'lucide-react';
import { Button, Card, Badge, Input } from '../ui/UIComponents';
import { createPageUrl } from '../../utils/helpers';
import { estimateForSavedTest, calculatorUrl } from '../../utils/testToScore';
import AnimatedCounter from '../ui/AnimatedCounter';
import MarkdownRenderer from '../MarkdownRenderer';
import LaTeXRenderer from '../LaTeXRenderer';
import { buildRubricItems, attachScoresToRubric } from '../../utils/testUtils';
import { buildWhyWrongPrompt, missFromResult, resultStatus, wasSkipped } from '../../utils/whyWrong';
import SourcePane, { hasSourceMaterial } from './SourcePane';
import { staggerContainer, staggerItem, shakeWrong, popCorrect } from '../../utils/animations';

const ResultsPanel = ({
  testResults,
  safeTestResults,
  questions,
  userAnswers,
  selectedSubject,
  selectedSection,
  resetTest,
  renderSafeValue,
  renderBreakdownSafely,
  askingTutor,
  setAskingTutor,
  tutorQuestion,
  setTutorQuestion,
  tutorResponse,
  setTutorResponse,
  tutorProcessing,
  setTutorProcessing,
  askTutorAboutQuestion,
  onRegrade,
}) => {
  const navigate = useNavigate();
  const [regrading, setRegrading] = useState(false);
  const [regradeNote, setRegradeNote] = useState('');
  // Hooks must run before the early return, so compute this here.
  // Wrong or partial credit; skipped questions aren't misses and aren't queued.
  const missedCount = (testResults?.questionResults || []).filter((r) => ['wrong', 'partial'].includes(resultStatus(r))).length;
  const ungradedCount = (testResults?.questionResults || []).filter((r) => r.ungraded).length;
  // Nothing was graded (e.g. an FRQ-only test during an AI outage). An
  // "Estimated AP Score" of 1 would be a verdict on work nobody read.
  const nothingGraded = ungradedCount > 0 && !(Number(testResults?.totalPoints) > 0);

  // Where the estimated AP score came from, for the calculator link. New
  // results carry it; tests saved before it existed are re-derived from their
  // questions with the same helper, so every result gets a working link.
  const estimate = estimateForSavedTest(selectedSubject, testResults, questions);
  const curveLink = estimate ? calculatorUrl(selectedSubject, estimate) : null;

  // Answer in place, reusing the same inline tutor as "Ask Tutor About This
  // Question". This used to navigate to the chat, which threw the student out
  // of their results to read one explanation — and landed them in the chat's
  // own delivery bug (A30).
  //
  // The visible prompt is the short label; the model receives the full
  // question/answer/stimulus context. Putting a 400-character prompt into a
  // single-line input would be unreadable and un-editable.
  const askWhyWrong = (question, result) => {
    const prompt = buildWhyWrongPrompt(missFromResult(question, result, selectedSubject));
    if (!prompt) return;
    setTutorResponse('');
    setTutorQuestion('Why was I wrong?');
    setAskingTutor(question.id);
    askTutorAboutQuestion(question.id, prompt);
  };

  if (!testResults) return null;

  // Older or trimmed saved tests can lack questionResults (that used to crash
  // this page); a question with no result shows as not graded.
  const qResults = Array.isArray(safeTestResults?.questionResults) ? safeTestResults.questionResults : [];
  const resultFor = (q) => qResults.find((r) => r.questionId === q.id)
    || { questionId: q.id, ungraded: true, score: 0, maxPoints: 0, userAnswer: userAnswers?.[q.id] };
  const answered = (r) => !wasSkipped(r?.userAnswer) || r?.photoCount > 0;

  return (
    <div className="min-h-screen bg-base-950 text-content-primary">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8 md:mb-12"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 md:mb-6">
            <div className="p-2 sm:p-3 md:p-4 bg-success-500 rounded-sm md:rounded-md shadow-raised">
              <Trophy strokeWidth={1.5} className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-base-950" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-success-400">
              Test Results
            </h1>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-content-secondary">
            {selectedSubject} • {selectedSection === 'mcq' ? 'Multiple Choice' : selectedSection === 'frq' ? 'Free Response' : 'Full Test'}
          </p>
        </motion.div>

        {/* Missed questions are already queued for spaced repetition by
            PracticeTests. Offer the queue here — right after a test is the
            moment of highest intent to fix what you got wrong. */}
        {missedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-6 md:mb-8"
          >
            <Card className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-h4 font-display text-content-primary">
                  {/* Misses are queued at submit; reopening an old test adds nothing. */}
                  {testResults?.fromHistory
                    ? `${missedCount} ${missedCount === 1 ? 'question' : 'questions'} from this test went to your review queue`
                    : `${missedCount} ${missedCount === 1 ? 'question' : 'questions'} added to your review queue`}
                </p>
                <p className="text-body-sm text-content-secondary mt-1">
                  They come back on a spaced schedule until you get them right.
                </p>
              </div>
              <Button
                variant="primary"
                className="flex-shrink-0"
                onClick={() => navigate(createPageUrl('Review'))}
              >
                <RotateCw className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Review now
              </Button>
            </Card>
          </motion.div>
        )}

        {ungradedCount > 0 && (
          <Card className="p-4 sm:p-5 mb-6 md:mb-8 border border-warning-500/40">
            <p className="text-body text-content-primary">
              {ungradedCount} {ungradedCount === 1 ? 'response' : 'responses'} couldn't be graded
            </p>
            <p className="text-body-sm text-content-secondary mt-1">
              The AI grader was unavailable, so {ungradedCount === 1 ? 'it was' : 'they were'} left out of your score instead of being marked wrong.
            </p>
            {onRegrade && (
              <Button
                variant="secondary"
                className="mt-3"
                disabled={regrading}
                onClick={async () => {
                  setRegrading(true); setRegradeNote('');
                  try {
                    const left = await onRegrade();
                    if (left) setRegradeNote('The grader still couldn\'t be reached. Try again in a minute.');
                  } finally { setRegrading(false); }
                }}
              >
                {regrading ? 'Grading…' : `Grade ${ungradedCount === 1 ? 'it' : 'them'} now`}
              </Button>
            )}
            {regradeNote && <p className="text-body-sm text-warning-400 mt-2" role="status">{regradeNote}</p>}
          </Card>
        )}

        {/* Score Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 md:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-3 sm:p-4 md:p-6 text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-content-primary mb-1 md:mb-2">
                {nothingGraded ? '—' : <AnimatedCounter value={estimate?.score ?? safeTestResults.apScore} duration={1000} />}
              </div>
              {/* Scored on this exam's own section weights and estimated cut
                  points (the calculator's model), but from one practice test,
                  so it is still labelled an estimate. */}
              <p className="text-content-secondary mb-1">Estimated AP Score</p>
              <p className="text-sm text-content-muted">
                Rough estimate — not a College Board score
              </p>
              {/* Opens the calculator on this subject with the sliders set from
                  this test, so the student can see how far they were from the
                  next score. Sections the test didn't include are predicted
                  from the parts it did, and the calculator marks them. */}
              {curveLink && (
                <>
                  <button
                    type="button"
                    onClick={() => navigate(curveLink)}
                    className="mt-2 text-sm text-primary-400 hover:underline"
                  >
                    Open in the score calculator →
                  </button>
                  {estimate.predicted?.length > 0 && (
                    <p className="text-caption text-content-muted mt-1">
                      Sections not on this test are predicted from your other answers.
                    </p>
                  )}
                </>
              )}
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-3 sm:p-4 md:p-6 text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-success-400 mb-1 md:mb-2">
                <AnimatedCounter value={safeTestResults.percentage} duration={1200} suffix="%" />
              </div>
              <p className="text-content-secondary mb-1">Overall Score</p>
              <p className="text-sm text-content-muted">
                {safeTestResults.score} / {safeTestResults.totalPoints} points
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-3 sm:p-4 md:p-6 text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-content-primary mb-1 md:mb-2">
                {safeTestResults.timeSpent}
              </div>
              <p className="text-content-secondary mb-1">Minutes Used</p>
              {safeTestResults.overtimeMinutes > 0
                ? <p className="text-sm text-warning-400">{safeTestResults.overtimeMinutes} min over the time limit</p>
                : <p className="text-sm text-content-muted">Time Management</p>}
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-3 sm:p-4 md:p-6 text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-warning-400 mb-1 md:mb-2">
                {questions.filter((q) => answered(resultFor(q))).length}
              </div>
              <p className="text-content-secondary mb-1">Questions Answered</p>
              <p className="text-sm text-content-muted">
                of {questions.length} total
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Section Breakdown */}
        {safeTestResults.breakdown && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Card className="p-6">
              <h2 className="text-xl font-bold text-content-primary mb-4 flex items-center gap-3">
                <TrendingUp strokeWidth={1.5} className="w-5 h-5 text-content-primary" />
                Section Performance
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(safeTestResults.breakdown).map(([section, data]) => (
                  data.total > 0 && (
                    <div key={section} className="p-4 bg-base-800 rounded-lg">
                      <h3 className="font-medium text-content-primary mb-2 capitalize">
                        {section === 'mcq' ? 'Multiple Choice' :
                         section === 'frq' ? 'Free Response' :
                         section === 'saq' ? 'Short Answer' :
                         section}
                      </h3>
                      <div className="text-2xl font-bold text-content-primary mb-1">
                        {data.percentage}%
                      </div>
                      <p className="text-sm text-content-muted">
                        {data.correct} / {data.total} points
                      </p>
                      <div className="w-full bg-base-750 rounded-full h-2 mt-2">
                        <div
                          className="bg-content-primary h-2 rounded-full"
                          style={{ width: `${data.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Question Review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-4 sm:p-8">
            <h2 className="text-2xl font-bold text-content-primary mb-6 flex items-center gap-3">
              <FileQuestion className="w-6 h-6 text-content-primary" />
              Question Review
            </h2>

            <motion.div
              className="space-y-6"
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              {questions.map((question, index) => {
                const result = resultFor(question);
                const status = resultStatus(result);
                // Skipped and partial credit are not "wrong": no red X, no shake.
                const look = {
                  correct: { box: 'bg-success-500', icon: <CheckCircle strokeWidth={1.5} className="w-5 h-5 text-base-950" /> },
                  partial: { box: 'bg-warning-500', icon: <CheckCircle strokeWidth={1.5} className="w-5 h-5 text-base-950" /> },
                  wrong: { box: 'bg-error-500', icon: <X strokeWidth={1.5} className="w-5 h-5 text-base-950" /> },
                  skipped: { box: 'bg-base-800', icon: <MinusCircle strokeWidth={1.5} className="w-5 h-5 text-content-muted" /> },
                  ungraded: { box: 'bg-base-800', icon: <HelpCircle strokeWidth={1.5} className="w-5 h-5 text-content-muted" /> },
                }[status];

                return (
                  <motion.div
                    key={question.id}
                    variants={staggerItem}
                    animate={status === 'correct' ? popCorrect : status === 'wrong' ? shakeWrong : undefined}
                    className="border border-border rounded-lg p-4 sm:p-6">
                    <div className="flex items-start gap-3 sm:gap-4 mb-4">
                      <div className={`p-2 rounded-lg shrink-0 ${look.box}`}>{look.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <h3 className="font-medium text-content-primary">Question {index + 1}</h3>
                          {status === 'ungraded' ? (
                            <Badge variant="warning">Not graded</Badge>
                          ) : status === 'skipped' ? (
                            <Badge variant="secondary">Not answered · 0 / {result?.maxPoints || 1} points</Badge>
                          ) : (
                            <Badge variant={status === 'correct' ? 'success' : status === 'partial' ? 'warning' : 'destructive'}>
                              {result?.score || 0} / {result?.maxPoints || 1} points{status === 'partial' ? ' · partial credit' : ''}
                            </Badge>
                          )}
                        </div>
                        {/* The source the question was asked about; collapsed so long
                            documents don't bury the review. */}
                        {hasSourceMaterial(question) && (
                          <details className="mb-4 rounded-lg border border-border-subtle bg-base-850 p-3">
                            <summary className="cursor-pointer text-sm font-medium text-content-secondary">Show the source</summary>
                            <div className="mt-3 text-sm text-content-secondary">
                              <SourcePane currentQuestion={question} tone="app" />
                            </div>
                          </details>
                        )}
                        <div className="text-content-secondary mb-4">
                          <MarkdownRenderer content={renderSafeValue(question.question)} />
                        </div>
                        {/* FRQ parts: feedback talks about "part (c)", so show what (c) asked. */}
                        {Array.isArray(question.parts) && question.parts.length > 0 && (
                          <ol className="mb-4 space-y-2 text-content-secondary">
                            {question.parts.map((part, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="font-semibold shrink-0">({String.fromCharCode(97 + i)})</span>
                                <div className="flex-1 min-w-0"><LaTeXRenderer content={renderSafeValue(part)} /></div>
                              </li>
                            ))}
                          </ol>
                        )}

                        {/* MCQ Review */}
                        {question.type === 'mcq' && (
                          <div className="space-y-2 mb-4">
                            {(question.options || []).map((option, i) => {
                              const isUserAnswer = result.userAnswer === i;
                              const isCorrectAnswer = result.correctAnswer === i || question.correctAnswer === i;

                              let borderColor = 'border-border-strong';
                              let bgColor = 'bg-base-800';
                              let textColor = 'text-content-primary';
                              let label = '';

                              if (isCorrectAnswer) {
                                borderColor = 'border-success-500';
                                bgColor = 'bg-success-900';
                                textColor = 'text-success-400';
                                label = ' \u2713 Correct Answer';
                              }
                              if (isUserAnswer && !isCorrectAnswer) {
                                borderColor = 'border-error-500';
                                bgColor = 'bg-error-900';
                                textColor = 'text-error-400';
                                label = ' \u2717 Your Answer';
                              }
                              if (isUserAnswer && isCorrectAnswer) {
                                label = ' \u2713 Your Correct Answer';
                              }

                              return (
                                <div
                                  key={i}
                                  className={`p-3 rounded-lg border-2 ${borderColor} ${bgColor} ${textColor} relative`}
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                                      <div className="prose prose-sm max-w-none inline"><LaTeXRenderer content={renderSafeValue(option)} /></div>
                                    </div>
                                    {label && (
                                      <span className="text-xs font-medium ml-2 px-2 py-1 rounded bg-black/20">
                                        {label}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                            {/* The explanation was stored but never shown; the only
                                way to read one was the "Why was I wrong?" AI call. */}
                            {(result?.feedback || question.explanation) && (
                              <div className="mt-3 p-4 bg-base-800 border border-border-strong rounded-lg text-content-secondary">
                                <h4 className="font-medium text-content-primary mb-1">Explanation</h4>
                                <LaTeXRenderer content={String(renderSafeValue(question.explanation || result.feedback)).replace(/^(Correct|Incorrect)[.!]\s*/, '')} />
                              </div>
                            )}
                          </div>
                        )}

                        {/* FRQ Review */}
                        {question.type !== 'mcq' && (
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium text-content-primary mb-2">Your Response:</h4>
                              <div className="p-4 bg-base-800 rounded-lg">
                                <p className="text-content-secondary whitespace-pre-wrap">
                                  {renderSafeValue(result?.userAnswer) || (result?.photoCount ? 'No typed text; your answer was in the photos.' : 'No response provided')}
                                </p>
                              </div>
                            </div>

                            {/* Photos are kept on the device; the result keeps what the grader read. */}
                            {result?.photoCount > 0 && (
                              <div>
                                <h4 className="font-medium text-content-primary mb-2">
                                  What the grader read from your {result.photoCount === 1 ? 'photo' : `${result.photoCount} photos`}:
                                </h4>
                                <div className="p-4 bg-base-800 rounded-lg">
                                  {result.transcript
                                    ? <div className="text-content-secondary whitespace-pre-line [&_p]:my-0"><LaTeXRenderer content={renderSafeValue(result.transcript).replace(/\n\s*\n+/g, '\n')} /></div>
                                    : <p className="text-content-muted text-sm">{result.ungraded ? 'Not read yet: this response is ungraded.' : 'The grader did not return a transcript.'}</p>}
                                  <p className="text-xs text-content-muted mt-2">If something here is misread, the score is based on the misreading. Clearer, closer photos help.</p>
                                </div>
                              </div>
                            )}

                            {/* AI Scoring Breakdown */}
                            {result?.breakdown && Object.keys(result.breakdown).length > 0 && (
                              <div>
                                <h4 className="font-medium text-content-primary mb-2">Score Breakdown:</h4>
                                <div className="p-4 bg-base-800 border border-border-strong rounded-lg">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3">
                                    {renderBreakdownSafely(result.breakdown)}
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* AI Feedback */}
                            {result?.feedback && (
                              <div>
                                <h4 className="font-medium text-content-primary mb-2">AI Feedback:</h4>
                                <div className="p-4 bg-success-900 border border-success-500/30 rounded-lg space-y-3">
                                  <LaTeXRenderer content={renderSafeValue(result.feedback)} />

                                  {/* Strengths and Improvements */}
                                  {(result.strengths?.length > 0 || result.improvements?.length > 0) && (
                                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                                      {result.strengths?.length > 0 && (
                                        <div>
                                          <h5 className="font-medium text-success-400 mb-2">Strengths:</h5>
                                          <ul className="text-sm text-content-secondary space-y-1">
                                            {result.strengths.map((strength, idx) => (
                                              <li key={idx} className="flex items-start gap-2">
                                                <CheckCircle strokeWidth={1.5} className="w-4 h-4 text-success-400 mt-0.5 flex-shrink-0" />
                                                {renderSafeValue(strength)}
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}

                                      {result.improvements?.length > 0 && (
                                        <div>
                                          <h5 className="font-medium text-warning-400 mb-2">Areas for Improvement:</h5>
                                          <ul className="text-sm text-content-secondary space-y-1">
                                            {result.improvements.map((improvement, idx) => (
                                              <li key={idx} className="flex items-start gap-2">
                                                <Target strokeWidth={1.5} className="w-4 h-4 text-warning-400 mt-0.5 flex-shrink-0" />
                                                {renderSafeValue(improvement)}
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {question.sampleAnswer && (
                              <div>
                                <h4 className="font-medium text-content-primary mb-2">Sample Answer:</h4>
                                <div className="p-4 bg-base-800 border border-border-strong rounded-lg">
                                  <MarkdownRenderer content={renderSafeValue(question.sampleAnswer)} />
                                </div>
                              </div>
                            )}

                            {(() => {
                              const qRubric = buildRubricItems(question);
                              const merged = attachScoresToRubric(qRubric, result?.breakdown, result?.score);
                              if (!merged || !merged.items || merged.items.length === 0) return null;
                              return (
                                <div>
                                  <h4 className="font-medium text-content-primary mb-2">Scoring Rubric:</h4>
                                  <div className="p-4 bg-base-800 border border-border-strong rounded-lg space-y-2">
                                    <div className="text-content-secondary text-sm mb-1">
                                      Total Points: {merged.totalPoints}
                                    </div>
                                    {merged.items.map((it, idx) => (
                                      <div key={idx} className={`flex items-center justify-between px-3 py-2 rounded-md ${it.earned > 0 ? 'bg-success-900 border border-success-500/30' : 'bg-base-800 border border-border-strong'}`}>
                                        <div className="text-content-primary text-sm font-medium">{it.label}</div>
                                        <div className={`text-xs font-semibold ${it.earned > 0 ? 'text-success-400' : 'text-content-muted'}`}>
                                          {result?.ungraded ? `${it.maxPoints} pts` : `${Math.round(it.earned)}/${it.maxPoints} pts`}
                                        </div>
                                      </div>
                                    ))}
                                    {question?.rubric?.scoringGuidelines && (
                                      <div className="text-content-muted text-xs mt-2 whitespace-pre-line"><LaTeXRenderer content={renderSafeValue(question.rubric.scoringGuidelines)} /></div>
                                    )}
                                    {Array.isArray(question?.rubric?.keyTerms) && question.rubric.keyTerms.length > 0 && (
                                      <div className="pt-2">
                                        <p className="text-content-secondary text-sm mb-1">Key Terms & Concepts:</p>
                                        <div className="flex flex-wrap gap-2">
                                          {question.rubric.keyTerms.map((term, termIndex) => (
                                            <Badge key={termIndex} variant="secondary">
                                              {renderSafeValue(term)}
                                            </Badge>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        )}

                        {/* Ask Tutor */}
                        <div className="mt-4 pt-4 border-t border-border">
                          {askingTutor === question.id ? (
                            <div className="space-y-3">
                              <Input
                                placeholder="Ask the AP tutor about this question..."
                                aria-label={`Ask the tutor about question ${index + 1}`}
                                value={tutorQuestion}
                                onChange={(e) => setTutorQuestion(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' && tutorQuestion.trim() && tutorProcessing !== question.id) askTutorAboutQuestion(question.id, tutorQuestion);
                                }}
                              />
                              <div className="flex gap-2">
                                <Button
                                  onClick={() => askTutorAboutQuestion(question.id, tutorQuestion)}
                                  disabled={!tutorQuestion.trim() || tutorProcessing === question.id}
                                  size="sm"
                                >
                                  {tutorProcessing === question.id ? (
                                    <>
                                      <div className="w-4 h-4 border-2 border-border-strong border-t-transparent rounded-full animate-spin mr-2"></div>
                                      Processing...
                                    </>
                                  ) : (
                                    'Ask Tutor'
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  onClick={() => {
                                    setAskingTutor(null);
                                    setTutorQuestion('');
                                    setTutorResponse('');
                                    setTutorProcessing(null);
                                  }}
                                  size="sm"
                                >
                                  Cancel
                                </Button>
                              </div>

                              {tutorResponse && (
                                <div className="p-4 bg-base-800 border border-border-strong rounded-lg">
                                  <h5 className="font-medium text-content-primary mb-2 flex items-center gap-2">
                                    <Brain strokeWidth={1.5} className="w-4 h-4" />
                                    AI Tutor Response:
                                  </h5>
                                  <MarkdownRenderer content={renderSafeValue(tutorResponse)} />
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="flex flex-wrap gap-2">
                              {(status === 'wrong' || status === 'partial') && (
                                <Button
                                  variant="outline"
                                  onClick={() => askWhyWrong(question, result)}
                                  size="sm"
                                >
                                  <Sparkles strokeWidth={1.5} className="w-4 h-4 mr-2" />
                                  Why was I wrong?
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                onClick={() => { setTutorResponse(''); setTutorQuestion(''); setAskingTutor(question.id); }}
                                size="sm"
                                className="text-content-secondary hover:text-content-primary"
                              >
                                <HelpCircle strokeWidth={1.5} className="w-4 h-4 mr-2" />
                                Ask Tutor About This Question
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <Button onClick={resetTest}>
            <RotateCw strokeWidth={1.5} className="w-5 h-5 mr-2" />
            Take Another Test
          </Button>

          {/* Was a raw JSON download. Printing (or "Save as PDF") gives a readable
              copy; index.css's print rules force light colours and hide app chrome. */}
          <Button variant="outline" className="print:hidden" onClick={() => window.print()}>
            <Printer strokeWidth={1.5} className="w-5 h-5 mr-2" />
            Print or save as PDF
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPanel;
