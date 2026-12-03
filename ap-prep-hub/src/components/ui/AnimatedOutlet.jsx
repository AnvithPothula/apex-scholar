import React from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { pageVariants } from '../../utils/animations';
import useScrollTopOn from '../../hooks/useScrollTopOn';

/**
 * Drop-in replacement for <Outlet /> that fades each new page in. Keyed by
 * pathname so the fade replays on every route change.
 */
export default function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();
  // A new page starts at the top; the browser kept the old page's scroll offset.
  useScrollTopOn(location.pathname);

  return (
    // No exit animation: the new page fades straight in.
    <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate">
      {outlet}
    </motion.div>
  );
}
