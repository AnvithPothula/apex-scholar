import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '../ui/UIComponents';
import { SimCard, Stats } from './plot';

const MAX = 9;

/** The H or OH a chain ends with: what the next join takes away. */
const End = ({ children }) => <span className="text-caption font-semibold text-info-400 px-1">{children}</span>;

/**
 * Dehydration synthesis vs hydrolysis, by doing it. Every join releases one
 * water; every split uses one. The counters make "n monomers, n − 1 bonds"
 * something the student sees rather than memorizes.
 */
export default function PolymerBuilder() {
  const still = useReducedMotion();
  // One state object so fast double-clicks can't desync the counters.
  const [s, setS] = useState({ n: 2, released: 1, used: 0, last: 'Two monomers joined by one covalent bond. One water was released to make it.' });
  const { n, released, used, last } = s;
  const moves = released + used;

  const join = () => setS((p) => (p.n >= MAX ? p : {
    n: p.n + 1, released: p.released + 1, used: p.used, water: 'out',
    last: 'Dehydration synthesis: an H from one monomer and an OH from the other left as H₂O, and a new covalent bond formed.',
  }));
  const split = () => setS((p) => (p.n <= 1 ? p : {
    n: p.n - 1, released: p.released, used: p.used + 1, water: 'in',
    last: 'Hydrolysis: a water molecule was split across the bond (H to one monomer, OH to the other) and the bond broke.',
  }));

  return (
    <SimCard title="build and break a polymer">
      <div className="relative rounded-lg bg-base-800 px-3 pt-9 pb-4 overflow-hidden">
        <div className="flex items-center flex-wrap gap-y-3 min-h-[44px]" aria-label={`Chain of ${n} monomers`}>
          <End>H</End>
          <AnimatePresence initial={false}>
            {Array.from({ length: n }).map((_, i) => (
              // Bond and monomer wrap together, so a wrapped row starts with the
              // bond that joins it instead of ending the row on a dangling bond.
              <motion.span key={i} className="flex items-center" initial={still ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                exit={still ? { opacity: 0 } : { opacity: 0, x: 40 }} transition={{ duration: 0.35, ease: 'easeOut' }}>
                {i > 0 && <span className="w-5 h-1 bg-primary-400" aria-hidden="true" />}
                <span className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-body-sm font-semibold text-base-950">{i + 1}</span>
              </motion.span>
            ))}
          </AnimatePresence>
          <End>OH</End>
        </div>
        {moves > 1 && !still && (
          <motion.span key={moves} aria-hidden="true" className="absolute right-6 top-2 px-2 py-0.5 rounded-full bg-info-900 text-info-400 text-caption font-semibold"
            initial={{ opacity: 0, y: s.water === 'out' ? 34 : -12 }} animate={{ opacity: [0, 1, 1, 0], y: s.water === 'out' ? [34, 10, 0, -14] : [-12, 0, 12, 34] }} transition={{ duration: 1.4 }}>
            H₂O {s.water === 'out' ? 'leaves' : 'goes in'}
          </motion.span>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        <Button size="sm" onClick={join} disabled={n >= MAX}>Join a monomer (dehydration)</Button>
        <Button size="sm" variant="secondary" onClick={split} disabled={n <= 1}>Break a bond (hydrolysis)</Button>
      </div>
      <Stats items={[['Monomers', n], ['Bonds', n - 1], ['H₂O released', released, 'text-info-400'], ['H₂O used', used, 'text-info-400']]} />
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">{last}</p>
    </SimCard>
  );
}
