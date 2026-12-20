/**
 * Who makes Apex Scholar and where its content comes from. Search engines and
 * AI answer engines weigh exactly this for exam-score topics, and the site had
 * no page saying it. Public, outside GuestGate, like the legal pages.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { createPageUrl } from '../utils/helpers';
import { CONTACT_EMAIL } from '../constants/contact';
import { ALL_COURSES } from '../constants/subjects';

const Section = ({ title, children }) => (
  <section className="space-y-2">
    <h2 className="text-h4 font-display text-content-primary">{title}</h2>
    <div className="text-body-sm text-content-secondary space-y-2 leading-relaxed">{children}</div>
  </section>
);

const link = 'text-primary-400 underline underline-offset-4';

export default function About() {
  return (
    <div className="min-h-screen bg-base-950 text-content-primary">
      <div className="max-w-3xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        <div className="flex items-center gap-3 mb-6">
          <Info className="w-6 h-6 text-content-primary" strokeWidth={1.5} />
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-content-primary">About Apex Scholar</h1>
        </div>

        <div className="space-y-6">
          <Section title="What it is">
            <p>
              Apex Scholar is a free website for self-studying AP classes. Each of {ALL_COURSES.length} AP courses has
              its own AI tutor that follows that course&apos;s College Board framework. Around the tutors are the
              other things you need when you study for an AP exam on your own:{' '}
              <Link to="/practice-tests" className={link}>practice tests</Link>, an{' '}
              <Link to="/grader" className={link}>FRQ grader</Link>,{' '}
              <Link to="/study" className={link}>unit lessons</Link>, flashcards and a study scheduler.
              There are no ads, no paywall and no trial.
            </p>
          </Section>

          <Section title="Why I made it">
            <p>
              When I was self-studying for some of my AP exams, the free resources were scattered: notes on one
              site, practice questions on another, videos somewhere else, and nothing that checked an FRQ against
              the actual scoring guidelines. Paid prep sites filled those gaps, but they cost money that I
              didn&apos;t want to pay and a lot of students don&apos;t have. So I built one free place that does
              all of it. My school district has approved it on the school wifi, and students at my school and
              other schools use it.
            </p>
            <p className="text-content-primary">Anvith Pothula, creator</p>
          </Section>

          <Section title="Where the content comes from">
            <ul className="space-y-2">
              <li>
                <strong className="text-content-primary">
                  <Link to={createPageUrl('AITutors')} className={link}>Tutors</Link> and practice questions:
                </strong>{' '}
                written by Google
                Gemini, which is given each course&apos;s official framework. AI can be wrong, so answers cite the
                framework and answer keys are double-checked by a second model.
              </li>
              <li>
                <strong className="text-content-primary">
                  <Link to={createPageUrl('Grader')} className={link}>Grader</Link>:
                </strong>{' '}
                scores answers against the scoring
                guidelines the College Board released for each past exam, not against rules the AI made up.
              </li>
              <li>
                <strong className="text-content-primary">
                  <Link to="/study" className={link}>Study packs</Link>:
                </strong>{' '}
                written with AI from each
                course&apos;s official Course and Exam Description.
              </li>
              <li>
                <strong className="text-content-primary">
                  <Link to="/ap-score-calculator" className={link}>Score calculators</Link>:
                </strong>{' '}
                section weights are the College Board&apos;s. Cut points are estimates, and each calculator says
                how its estimate was made.
              </li>
              <li>
                <strong className="text-content-primary">The code:</strong> mostly written by AI coding
                assistants. I decide what to build, review the changes and test everything by hand.
              </li>
            </ul>
          </Section>

          <Section title="How it compares">
            <p>
              Deciding between this and something else? Here it is next to{' '}
              <Link to="/compare/fiveable" className={link}>Fiveable</Link> and{' '}
              <Link to="/compare/knowt" className={link}>Knowt</Link>, including where they&apos;re better.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Found a mistake or have an idea? Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a> or use the Feedback option
              on the site.
            </p>
          </Section>
        </div>

        <p className="text-caption text-content-muted mt-8">
          AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse,
          Apex Scholar.
        </p>
        <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-4 text-body-sm">
          <Link to={createPageUrl('Privacy')} className="text-content-secondary hover:text-content-primary underline underline-offset-4">Privacy Policy</Link>
          <Link to={createPageUrl('Terms')} className="text-content-secondary hover:text-content-primary underline underline-offset-4">Terms of Service</Link>
          <Link to={createPageUrl('AITutors')} className="text-content-muted hover:text-content-primary underline underline-offset-4">Back to Apex Scholar</Link>
        </div>
      </div>
    </div>
  );
}
