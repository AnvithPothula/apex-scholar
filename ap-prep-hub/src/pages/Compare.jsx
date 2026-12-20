/**
 * "Apex Scholar vs X", from constants/comparisons.js. Public, outside
 * GuestGate and not in the menu: it is here for people (and AI assistants)
 * who search for the comparison. Linked from About.
 */

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { COMPARISONS, CHECKED } from '../constants/comparisons';
import { createPageUrl } from '../utils/helpers';
import NotFound from './NotFound';

const link = 'text-primary-400 underline underline-offset-4';
const H2 = ({ children }) => <h2 className="text-h4 font-display text-content-primary mb-2">{children}</h2>;
const Bullets = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1 text-body-sm text-content-secondary leading-relaxed">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

export default function Compare() {
  const { slug } = useParams();
  const c = Object.hasOwn(COMPARISONS, slug) ? COMPARISONS[slug] : null;
  if (!c) return <NotFound />;
  const others = Object.entries(COMPARISONS).filter(([s]) => s !== slug);

  return (
    <div className="min-h-screen bg-base-950 text-content-primary">
      <div className="max-w-3xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8 space-y-8">
        <header>
          <div className="flex items-center gap-3 mb-4">
            <Scale className="w-6 h-6 text-content-primary shrink-0" strokeWidth={1.5} />
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-content-primary">Apex Scholar vs {c.name}</h1>
          </div>
          <p className="text-body text-content-secondary leading-relaxed">{c.short}</p>
          <p className="text-caption text-content-muted mt-3">
            Written by the maker of Apex Scholar. Prices and features are from {c.name}&apos;s own site, checked {CHECKED}.
          </p>
        </header>

        <section>
          <H2>Side by side</H2>
          {/* Each feature name is its own full-width row, so the two answers
              keep half the width each on a phone. */}
          <table className="w-full table-fixed text-body-sm">
            <thead>
              <tr className="border-b border-border-strong text-left text-content-primary">
                <th scope="col" className="py-2 pr-3 font-semibold">Apex Scholar</th>
                <th scope="col" className="py-2 pl-3 font-semibold">{c.name}</th>
              </tr>
            </thead>
            {c.rows.map(([feature, us, them]) => (
              <tbody key={feature} className="border-b border-border-subtle align-top text-content-secondary">
                <tr><th scope="rowgroup" colSpan={2} className="pt-3 text-left font-semibold text-content-primary">{feature}</th></tr>
                <tr>
                  <td className="pt-1 pb-3 pr-3 leading-relaxed">{us}</td>
                  <td className="pt-1 pb-3 pl-3 leading-relaxed">{them}</td>
                </tr>
              </tbody>
            ))}
          </table>
        </section>

        <section><H2>When {c.name} is the better choice</H2><Bullets items={c.themBetter} /></section>
        <section><H2>When Apex Scholar is the better choice</H2><Bullets items={c.usBetter} /></section>

        <section>
          <H2>Questions</H2>
          <div className="space-y-4">
            {c.faq.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-body-sm font-semibold text-content-primary">{q}</h3>
                <p className="text-body-sm text-content-secondary leading-relaxed mt-1">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-body-sm text-content-secondary">
          <p>
            Try it: <Link to={createPageUrl('AITutors')} className={link}>AI tutors</Link>,{' '}
            <Link to="/study" className={link}>unit lessons</Link>,{' '}
            <Link to={createPageUrl('Grader')} className={link}>FRQ grader</Link> and{' '}
            <Link to="/ap-score-calculator" className={link}>score calculators</Link>.
          </p>
          <p className="mt-2">
            Sources:{' '}
            {c.sources.map(([label, href], i) => (
              <React.Fragment key={href}>{i > 0 && ', '}<a href={href} target="_blank" rel="noopener noreferrer" className={link}>{label}</a></React.Fragment>
            ))}.
          </p>
        </section>

        <footer className="pt-5 border-t border-border">
          <p className="text-caption text-content-muted">
            AP® is a trademark registered by the College Board. Apex Scholar is not affiliated with the College Board or {c.name}.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-body-sm">
            {others.map(([s, o]) => <Link key={s} to={`/compare/${s}`} className="text-content-secondary hover:text-content-primary underline underline-offset-4">Apex Scholar vs {o.name}</Link>)}
            <Link to={createPageUrl('About')} className="text-content-secondary hover:text-content-primary underline underline-offset-4">About Apex Scholar</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
