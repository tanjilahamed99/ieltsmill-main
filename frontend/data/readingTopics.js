export const READING_TYPES = [
  {
    id: "tfng",
    label: "True / False / Not Given",
    category: "判断 & Verification",
    description:
      "Determine whether statements agree with, contradict, or are not mentioned in the passage.",
    component: "TFNGBlock",
    icon: "CheckSquare",
  },
  {
    id: "ynng",
    label: "Yes / No / Not Given",
    category: "判断 & Verification",
    description:
      "Determine whether statements agree with, contradict, or are not mentioned in the writer's views or claims.",
    component: "YNNGBlock",
    icon: "CheckCircle2",
  },
  {
    id: "mcq",
    label: "Multiple Choice",
    category: "Selection",
    description: "Choose the correct answer from a list of options.",
    component: "MCQBlock",
    icon: "List",
  },
  {
    id: "headings",
    label: "Matching Headings",
    category: "Matching",
    description:
      "Choose the most suitable heading for each paragraph or section.",
    component: "HeadingsBlock",
    icon: "Type",
  },
  {
    id: "matching_information",
    label: "Matching Information",
    category: "Matching",
    description:
      "Identify which paragraph or section contains specific information.",
    component: "MatchingInformationBlock",
    icon: "Search",
  },
  {
    id: "matching_features",
    label: "Matching Features",
    category: "Matching",
    description:
      "Match statements with people, places, dates, theories, or other features.",
    component: "MatchingFeaturesBlock",
    icon: "Users",
  },
  {
    id: "sentence_endings",
    label: "Matching Sentence Endings",
    category: "Matching",
    description:
      "Complete sentence beginnings by selecting the correct endings.",
    component: "SentenceEndingsBlock",
    icon: "FileText",
  },
  {
    id: "sentence_completion",
    label: "Sentence Completion",
    category: "Completion",
    description: "Complete sentences using words taken from the passage.",
    component: "SentenceCompletionBlock",
    icon: "PenTool",
  },
  {
    id: "summary_completion",
    label: "Summary Completion",
    category: "Completion",
    description: "Complete a summary by filling in missing words.",
    component: "SummaryCompletionBlock",
    icon: "AlignLeft",
  },
  {
    id: "note_completion",
    label: "Note Completion",
    category: "Completion",
    description:
      "Complete notes containing missing information from the passage.",
    component: "NoteCompletionBlock",
    icon: "FileCheck",
  },
  {
    id: "table_completion",
    label: "Table Completion",
    category: "Completion",
    description: "Complete missing information in a table.",
    component: "TableCompletionBlock",
    icon: "Table",
  },
  {
    id: "flowchart_completion",
    label: "Flow-chart Completion",
    category: "Completion",
    description: "Complete a flow chart showing a process or sequence.",
    component: "FlowchartCompletionBlock",
    icon: "GitBranch",
  },
  {
    id: "diagram",
    label: "Diagram Label Completion",
    category: "Completion",
    description: "Label parts of a diagram using words from the passage.",
    component: "DiagramCompletionBlock",
    icon: "Image",
  },
  {
    id: "short_answer",
    label: "Short Answer Questions",
    category: "Completion",
    description:
      "Answer questions using a limited number of words from the passage.",
    component: "ShortAnswerBlock",
    icon: "BookOpen",
  },
];
