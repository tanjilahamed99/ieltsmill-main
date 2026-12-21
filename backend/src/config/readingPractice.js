// Reading practice question types. Keep in sync with
// frontend/lib/readingPractice.js (the same ids are used by the student pages).
//
// "choice" types let the student pick one option (TRUE/FALSE/NOT GIVEN, A-D, headings...).
// "text" types let the student type a short answer (sentence / note / summary completion...).
const TYPES = {
  tfng: { format: "choice", preset: ["TRUE", "FALSE", "NOT GIVEN"] },
  ynng: { format: "choice", preset: ["YES", "NO", "NOT GIVEN"] },
  mcq: { format: "choice" },
  headings: { format: "choice" },
  matching_information: { format: "choice" },
  matching_features: { format: "choice" },
  sentence_endings: { format: "choice" },
  sentence_completion: { format: "text" },
  summary_completion: { format: "text" },
  note_completion: { format: "text" },
  table_completion: { format: "text" },
  flowchart_completion: { format: "text" },
  diagram: { format: "text" },
  short_answer: { format: "text" },
};

module.exports = { TYPES, TYPE_IDS: Object.keys(TYPES) };
