/**
 * Every timeline, by Learn class slug (constants/subjects). To add one:
 *   1. Create src/data/timelines/<subject>.js (copy worldHistory.js)
 *   2. Import it here, and list it in ./catalog.js
 *   3. Add its route to constants/routeMeta.js so it gets a prerendered page
 */
import usHistory from './usHistory';
import worldHistory from './worldHistory';
import europeanHistory from './europeanHistory';

export const TIMELINES = {
  'ap-us-history': usHistory,
  'ap-world-history-modern': worldHistory,
  'ap-european-history': europeanHistory,
};

// Earlier links still resolve.
const OLD_SLUGS = { 'us-history': 'ap-us-history' };

export function getTimeline(slug) {
  return TIMELINES[OLD_SLUGS[slug] || slug] || null;
}

/** The current slug for an old one, or null. */
export const currentTimelineSlug = (slug) => OLD_SLUGS[slug] || null;
