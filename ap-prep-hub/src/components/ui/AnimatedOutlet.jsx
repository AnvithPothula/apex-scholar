import React from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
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
    // A fade in and no fade out: fading the old page out first left every tab
    // switch on a blank screen. Opacity only: a transform here re-anchors the
    // page's position:fixed children.
    <div key={location.pathname} className="animate-page-in">
      {outlet}
    </div>
  );
}
