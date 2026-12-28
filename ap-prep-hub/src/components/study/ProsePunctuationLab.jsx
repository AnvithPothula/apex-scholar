import React from 'react';
import PunctuationLab, { PROSE } from './PunctuationLab';

/** PunctuationLab with lines from speeches and an essay. AP English Language Unit 7. */
export default function ProsePunctuationLab() {
  return <PunctuationLab lines={PROSE} />;
}
