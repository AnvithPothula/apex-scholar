import React, { lazy, Suspense } from 'react';

// MarkdownRenderer brings KaTeX and the markdown parser (~120 KB compressed).
// The tutor's subject list needs neither, so pages that only render markdown
// after an interaction load it on first use. Until it arrives, the raw text shows.
const MarkdownRenderer = lazy(() => import('./MarkdownRenderer.jsx'));

export default function LazyMarkdown(props) {
  return (
    <Suspense fallback={<div className={props.className} style={{ whiteSpace: 'pre-wrap' }}>{props.content}</div>}>
      <MarkdownRenderer {...props} />
    </Suspense>
  );
}
