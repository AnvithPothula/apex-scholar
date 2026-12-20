import React from 'react';
import { Link } from 'react-router-dom';
import { practiceLink } from '../../services/mastery';

/** "Fix this earlier unit first", under a focus card. Nothing when there's no earlier unit to fix. */
export default function StartHere({ start }) {
  if (!start) return null;
  return (
    <p className="text-body-sm text-content-secondary mt-2">
      {start.untested
        ? <>It builds on {start.label}, which you haven’t practiced enough to measure. </>
        : <>It builds on {start.label}, where you’re at {start.accuracy}% across {start.count} questions. </>}
      <Link to={practiceLink(start)} className="text-primary-400 underline underline-offset-2 hover:text-primary-500">
        {start.untested ? 'Check that unit' : 'Start there'}
      </Link>
    </p>
  );
}
