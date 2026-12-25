/**
 * One color per subject: the dot on its Tutors card, its bar in the scheduler
 * and the exam countdown. Each area keeps to one hue, and the shades inside it
 * are spread as far apart as they go, so a student's own classes still differ.
 */

const SUBJECT_COLORS = {
  // Math: reds
  calculusAB:                 { accent: '#ee130f' },
  calculusBC:                 { accent: '#fa96a0' },
  precalculus:                { accent: '#af535f' },
  statistics:                 { accent: '#f25f76' },

  // English: blues
  englishLanguageAndComposition:   { accent: '#1e63fe' },
  englishLiteratureAndComposition: { accent: '#70b7fa' },

  // Science: greens
  biology:                    { accent: '#1cd189' },
  chemistry:                  { accent: '#4ab400' },
  environmentalScience:       { accent: '#a1cc93' },
  physics1:                   { accent: '#248510' },
  physics2:                   { accent: '#46e226' },
  'physicsC_Mechanics':       { accent: '#428b6a' },
  'physicsC_ElectricityMagnetism': { accent: '#54ad7f' },

  // Social studies: oranges
  usHistory:                  { accent: '#e55900' },
  worldHistory:               { accent: '#fa960b' },
  europeanHistory:            { accent: '#b5735c' },
  africanAmericanStudies:     { accent: '#ba4e25' },
  humanGeography:             { accent: '#eaba83' },
  usGovernmentPolitics:       { accent: '#fd9976' },
  comparativeGovernment:      { accent: '#c99065' },
  macroeconomics:             { accent: '#d07b00' },
  microeconomics:             { accent: '#966b34' },
  psychology:                 { accent: '#fb794a' },

  // Computer science: violets
  computerScienceA:           { accent: '#b073fd' },
  computerSciencePrinciples:  { accent: '#c9b7fe' },
  cybersecurity:              { accent: '#6e6cad' },

  // Languages: cyans
  spanishLanguage:            { accent: '#40d1f7' },
  spanishLiterature:          { accent: '#1f9bba' },
  frenchLanguage:             { accent: '#0dcbc3' },
  germanLanguage:             { accent: '#1d7a93' },
  italianLanguage:            { accent: '#88cdc8' },
  chineseLanguage:            { accent: '#498e89' },
  japaneseLanguage:           { accent: '#09b7dc' },
  latin:                      { accent: '#6eb3b1' },

  // Arts: pinks
  artHistory:                 { accent: '#f925ab' },
  musicTheory:                { accent: '#fca9f9' },
  studioArt:                  { accent: '#dc84b0' },
  studioArt2D:                { accent: '#fc5bfb' },
  studioArt3D:                { accent: '#c412c5' },
  studioArtDrawing:           { accent: '#a75480' },

  // Business: yellow. Research and Seminar: grays.
  businessPersonalFinance:    { accent: '#facc15' },
  research:                   { accent: '#64748b' },
  seminar:                    { accent: '#a3b0c2' },
};

// Default fallback for unknown subjects
const DEFAULT_COLOR = { accent: '#6b7280' };

/**
 * Get the accent color set for a subject key.
 * Falls back to a neutral gray if the subject is unknown.
 */
export function getSubjectColor(subjectKey) {
  return SUBJECT_COLORS[subjectKey] || DEFAULT_COLOR;
}

export default SUBJECT_COLORS;
