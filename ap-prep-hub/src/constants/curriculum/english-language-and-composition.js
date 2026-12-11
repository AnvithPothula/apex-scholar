// AP English Language and Composition curriculum data
const englishLanguageAndComposition = {
  name: "AP English Language and Composition",
  description: "Learn to read, analyze, and write texts as you explore issues that matter to you and others in our complex world.",
  examFormat: {
    duration: "3 hours 15 minutes",
    sections: [
      { name: "Multiple Choice", questions: 45, time: "60 minutes", weight: "45%" },
      { name: "Free Response", questions: 3, time: "135 minutes", weight: "55%" }
    ]
  },
  // Checked against the Fall 2024 CED. AP Lang units have no names and no exam
  // weighting (the skills spiral across all nine), so names summarise each
  // unit's essential knowledge and match the study packs where they exist.
  bigIdeas: [
    "Rhetorical Situation: Individuals write within a particular situation and make strategic writing choices based on that situation",
    "Claims and Evidence: Writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments",
    "Reasoning and Organization: Writers guide understanding of a text's lines of reasoning and claims through that text's organization and integration of evidence",
    "Style: The rhetorical situation informs the strategic stylistic choices that writers make"
  ],
  units: [
    {
      name: "Unit 1: Rhetorical Situation, Claims, and Evidence",
      weight: "no unit weighting",
      topics: [
        "The rhetorical situation: exigence, purpose, audience, writer, context, message",
        "Audience beliefs, values, needs and backgrounds",
        "Claims that require a defense vs. facts",
        "Types of evidence",
        "Embedding quoted, paraphrased or summarized evidence"
      ]
    },
    {
      name: "Unit 2: Audience, Appeals, Evidence, and Thesis",
      weight: "no unit weighting",
      topics: [
        "How writers adapt to an audience's values, beliefs and needs",
        "Appeals (modes of persuasion)",
        "Purposes of evidence: illustrate, clarify, set a mood, exemplify, associate, amplify",
        "Strategic and sufficient evidence",
        "Thesis vs. thesis statement"
      ]
    },
    {
      name: "Unit 3: Commentary, Line of Reasoning, and Synthesis",
      weight: "no unit weighting",
      topics: [
        "Commentary that connects evidence to a claim",
        "Line of reasoning and the sequence of paragraphs",
        "Synthesis and citing sources",
        "Flawed reasoning",
        "Methods of development: narration and cause-effect"
      ]
    },
    {
      name: "Unit 4: Introductions, Conclusions, and Methods of Development",
      weight: "no unit weighting",
      topics: [
        "Introductions that orient, engage or focus the audience",
        "Conclusions that explain significance or call to action",
        "Thesis statements that preview the argument's structure",
        "Methods of development: comparison-contrast, definition, description"
      ]
    },
    {
      name: "Unit 5: Coherence, Transitions, and Word Choice",
      weight: "no unit weighting",
      topics: [
        "Body paragraphs: claim, evidence, commentary",
        "Coherence through repetition, synonyms, pronoun reference and parallel structure",
        "Transitional elements",
        "Connotation, denotation and precise word choice"
      ]
    },
    {
      name: "Unit 6: Sources, Bias, and Tone",
      weight: "no unit weighting",
      topics: [
        "Synthesizing several sources",
        "Source credibility, position vs. perspective",
        "Bias and limitations of evidence",
        "Revising a thesis for new evidence",
        "Tone, connotation and shifts in tone"
      ]
    },
    {
      name: "Unit 7: Qualifying Claims, Syntax, and Punctuation",
      weight: "no unit weighting",
      topics: [
        "Avoiding absolutes; qualifying claims with modifiers",
        "Clauses, coordination and subordination",
        "Sentence arrangement for emphasis",
        "Punctuation and design for purpose"
      ]
    },
    {
      name: "Unit 8: Comparisons, Style, and Audience",
      weight: "no unit weighting",
      topics: [
        "Comparisons (similes, metaphors, analogies, anecdotes) the audience shares",
        "How syntax and diction shape credibility",
        "Style and irony",
        "Modifiers and parenthetical elements"
      ]
    },
    {
      name: "Unit 9: Counterarguments and Complexity",
      weight: "no unit weighting",
      topics: [
        "Entering an ongoing conversation",
        "Evidence that supports, complements or contradicts a thesis",
        "Conceding, rebutting and refuting",
        "Transitions that introduce counterarguments"
      ]
    }
  ],
  keySkills: [
    "Rhetorical Situation: explain how writers' choices reflect the rhetorical situation and an audience's beliefs, values or needs",
    "Claims and Evidence: identify and explain claims and evidence; write and qualify a defensible thesis",
    "Reasoning and Organization: explain lines of reasoning and methods of development; use commentary and transitions",
    "Style: explain how word choice, comparisons, syntax and punctuation serve a purpose; write with them strategically"
  ],
  freeResponseTypes: [
    {
      name: "Synthesis Essay",
      description: "Argue a position using at least three of six provided sources (two are visual, one or more quantitative)",
      timeAllocation: "15-minute reading period, then about 40 minutes",
      weight: "scored 0–6, one third of the essay section"
    },
    {
      name: "Rhetorical Analysis Essay", 
      description: "Analyze rhetorical choices in a provided text",
      timeAllocation: "about 40 minutes",
      weight: "scored 0–6, one third of the essay section"
    },
    {
      name: "Argument Essay",
      description: "Create an evidence-based argument on a given topic",
      timeAllocation: "about 40 minutes", 
      weight: "scored 0–6, one third of the essay section"
    }
  ],
  studyTips: [
    "Read widely from various time periods, genres, and perspectives",
    "Practice identifying and analyzing rhetorical devices and their effects",
    "Develop a sophisticated vocabulary for discussing rhetoric and style",
    "Practice writing under time constraints regularly",
    "Learn to quickly identify thesis statements and lines of reasoning",
    "Study model essays and understand what makes them effective",
    "Practice integrating quotations smoothly into your writing",
    "Develop complex thesis statements that acknowledge nuance",
    "Read current events and practice analyzing contemporary arguments",
    "Work on varying sentence structure and improving style"
  ],
  // Teachers pick their own texts; these are the ones students most often bring
  // to the tutor. Fed to the prompt by promptBudget.textsBrief.
  commonTexts: [
    "A Modest Proposal (Swift)", "Letter from Birmingham Jail (King)", "Narrative of the Life of Frederick Douglass",
    "\"What to the Slave Is the Fourth of July?\" (Douglass)", "Self-Reliance (Emerson)", "Civil Disobedience and Walden (Thoreau)",
    "\"Politics and the English Language\" and \"Shooting an Elephant\" (Orwell)", "\"Notes of a Native Son\" (Baldwin)",
    "A Room of One's Own (Woolf)", "Silent Spring (Carson)", "In Cold Blood (Capote)", "Into the Wild (Krakauer)",
    "Between the World and Me (Coates)", "Nickel and Dimed (Ehrenreich)", "Born a Crime (Noah)", "Educated (Westover)",
    "Just Mercy (Stevenson)", "Night (Wiesel)", "Frankenstein (Shelley)", "Hamlet and Julius Caesar (Shakespeare)",
    "The Great Gatsby (Fitzgerald)", "The Crucible (Miller)", "The Scarlet Letter (Hawthorne)", "Adventures of Huckleberry Finn (Twain)",
    "Their Eyes Were Watching God (Hurston)", "1984 (Orwell)", "Fahrenheit 451 (Bradbury)", "The Things They Carried (O'Brien)",
    "Famous speeches (Lincoln's Gettysburg Address and Second Inaugural, Kennedy's inaugural, Elizabeth I at Tilbury, Sojourner Truth)"
  ],
  textLens: "how the writer, or a speaker or character, persuades (rhetorical situation, purpose, audience, appeals, line of reasoning, style), and how the text could serve as evidence in an argument essay",
  commonTopics: [
    "Rhetorical analysis of speeches, essays, and articles",
    "Argument construction and thesis development",
    "Synthesis of multiple sources on contemporary issues",
    "Tone and diction analysis in various texts",
    "Comparison of rhetorical strategies across texts",
    "Evidence evaluation and commentary development",
    "Organization and methods of development",
    "Audience awareness and adaptation",
    "Counterargument acknowledgment and refutation",
    "Style analysis and imitation",
    "Current events and contemporary debates",
    "Historical and cultural context in argumentation"
  ]
};

export default englishLanguageAndComposition;
