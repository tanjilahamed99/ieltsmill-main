// @/data/cambridgeReadingData.js

// ────────────────────────────────────────────────────────────
// CAMBRIDGE IELTS 10 - ACADEMIC READING TESTS 1-4
// Note: Passages are placeholders. Paste your full text here.
// ────────────────────────────────────────────────────────────

const PASSAGE_1_TEXT = "PASTE PASSAGE 1 TEXT HERE";
const PASSAGE_2_TEXT = "PASTE PASSAGE 2 TEXT HERE";
const PASSAGE_3_TEXT = "PASTE PASSAGE 3 TEXT HERE";

export const READING_TYPES = [
  {
    id: "tfng",
    label: "True / False / Not Given",
    category: "判断 & Verification",
    description:
      "Determine whether statements agree with, contradict, or are not mentioned in the passage.",
    component: "TFNGBlock",
    icon: "CheckSquare",
    interaction: "single_choice",
  },
  {
    id: "ynng",
    label: "Yes / No / Not Given",
    category: "判断 & Verification",
    description:
      "Determine whether statements agree with, contradict, or are not mentioned in the writer's views or claims.",
    component: "YNNGBlock",
    icon: "CheckCircle2",
    interaction: "single_choice",
  },
  {
    id: "mcq",
    label: "Multiple Choice",
    category: "Selection",
    description:
      "Choose the correct answer from a list of options. Questions may require one or more answers.",
    component: "MCQBlock",
    icon: "List",
    interaction: "single_choice",
  },
  {
    id: "headings",
    label: "Matching Headings",
    category: "Matching",
    description:
      "Choose the most suitable heading for each paragraph or section of the passage.",
    component: "HeadingsBlock",
    icon: "Type",
    interaction: "matching",
  },
  {
    id: "matching_information",
    label: "Matching Information",
    category: "Matching",
    description:
      "Identify which paragraph or section contains specific information.",
    component: "MatchingInformationBlock",
    icon: "Search",
    interaction: "matching",
  },
  {
    id: "matching_features",
    label: "Matching Features",
    category: "Matching",
    description:
      "Match statements or pieces of information with people, places, dates, theories, or other features.",
    component: "MatchingFeaturesBlock",
    icon: "Users",
    interaction: "matching",
  },
  {
    id: "sentence_endings",
    label: "Matching Sentence Endings",
    category: "Matching",
    description:
      "Complete sentence beginnings by selecting the correct endings from a list.",
    component: "SentenceEndingsBlock",
    icon: "FileText",
    interaction: "matching",
  },
  {
    id: "sentence_completion",
    label: "Sentence Completion",
    category: "Completion",
    description:
      "Complete sentences using words taken from the passage, following the stated word limit.",
    component: "SentenceCompletionBlock",
    icon: "PenTool",
    interaction: "text_input",
  },
  {
    id: "summary_completion",
    label: "Summary Completion",
    category: "Completion",
    description:
      "Complete a summary of the passage by filling in missing words using the passage or a word list.",
    component: "SummaryCompletionBlock",
    icon: "AlignLeft",
    interaction: "text_input",
  },
  {
    id: "note_completion",
    label: "Note Completion",
    category: "Completion",
    description:
      "Complete notes containing missing information from the passage.",
    component: "NoteCompletionBlock",
    icon: "FileCheck",
    interaction: "text_input",
  },
  {
    id: "table_completion",
    label: "Table Completion",
    category: "Completion",
    description:
      "Complete missing information in a table using details from the passage.",
    component: "TableCompletionBlock",
    icon: "Table",
    interaction: "text_input",
  },
  {
    id: "flowchart_completion",
    label: "Flow-chart Completion",
    category: "Completion",
    description:
      "Complete a flow chart showing a process or sequence of events using information from the passage.",
    component: "FlowchartCompletionBlock",
    icon: "GitBranch",
    interaction: "text_input",
  },
  {
    id: "diagram",
    label: "Diagram Label Completion",
    category: "Completion",
    description:
      "Label parts of a diagram, plan, or illustration using words from the passage.",
    component: "DiagramCompletionBlock",
    icon: "Image",
    interaction: "text_input",
  },
  {
    id: "short_answer",
    label: "Short Answer Questions",
    category: "Completion",
    description:
      "Answer questions using a limited number of words and/or numbers from the passage.",
    component: "ShortAnswerBlock",
    icon: "BookOpen",
    interaction: "text_input",
  },
];
export const PRACTICE_SETS = {
  // ═══════════════════════════════════════════════════════════
  // TEST 1 (Passage 1: Stepwells, Passage 2: European Transport, Passage 3: Museums)
  // ═══════════════════════════════════════════════════════════
  "tfng_test1": [
    {
      id: "tfng-test1-p1",
      title: "Test 1 - Passage 1: Stepwells",
      passage: PASSAGE_1_TEXT,
      questions: [
        {
          type: "tfng",
          heading: "Questions 1–5",
          title: "Do the following statements agree with the information given in Reading Passage 1?",
          sub: "In boxes 1–5 on your answer sheet, write TRUE if the statement agrees, FALSE if it contradicts, or NOT GIVEN if there is no information.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          optionLabels: { TRUE: "if the statement agrees", FALSE: "if it contradicts", "NOT GIVEN": "if there is no information" },
          items: [
            { n: 1, text: "Examples of stepwells can be found all over the world." },
            { n: 2, text: "Stepwells had a range of functions, in addition to those related to water collection." },
            { n: 3, text: "The few stepwells that remain in Delhi are more attractive than those elsewhere." },
            { n: 4, text: "It took workers many years to build the stone steps characteristic of stepwells." },
            { n: 5, text: "The number of steps above the water level in a stepwell altered during the course of a year." }
          ]
        }
      ]
    },
    {
      id: "tfng-test1-p2",
      title: "Test 1 - Passage 2: European Transport",
      passage: PASSAGE_2_TEXT,
      questions: [
        {
          type: "tfng",
          heading: "Questions 6–10",
          title: "Do the following statements agree with the information given in Reading Passage 2?",
          sub: "Write TRUE, FALSE or NOT GIVEN.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          optionLabels: { TRUE: "if the statement agrees", FALSE: "if it contradicts", "NOT GIVEN": "if there is no information" },
          items: [
            { n: 6, text: "The need for transport is growing, despite technological developments." },
            { n: 7, text: "To reduce production costs, some industries have been moved closer to their relevant consumers." },
            { n: 8, text: "Cars are prohibitively expensive in some EU candidate countries." },
            { n: 9, text: "The Gothenburg European Council was set up 30 years ago." },
            { n: 10, text: "By the end of this decade, CO2 emissions from transport are predicted to reach 739 billion tonnes." }
          ]
        }
      ]
    },
    {
      id: "tfng-test1-p3",
      title: "Test 1 - Passage 3: Museums",
      passage: PASSAGE_3_TEXT,
      questions: [
        {
          type: "tfng",
          heading: "Questions 11–15",
          title: "Do the following statements agree with the claims of the writer in Reading Passage 3?",
          sub: "Write YES, NO or NOT GIVEN.",
          options: ["YES", "NO", "NOT GIVEN"],
          optionLabels: { YES: "if the statement agrees with the claims", NO: "if the statement contradicts", "NOT GIVEN": "if it is impossible to say" },
          items: [
            { n: 11, text: "The writer believes that the public should be able to see original works of art in museums." },
            { n: 12, text: "The writer thinks that reproductions of art can be as valuable as the originals." },
            { n: 13, text: "The writer believes that the art establishment is resistant to change." },
            { n: 14, text: "The writer thinks that museums should display fewer works of art." },
            { n: 15, text: "The writer suggests that literature and music are more accessible than fine art." }
          ]
        }
      ]
    }
  ],

  "short_test1": [
    {
      id: "short-test1-p1",
      title: "Test 1 - Passage 1: Stepwells",
      passage: PASSAGE_1_TEXT,
      questions: [
        {
          type: "short",
          heading: "Questions 1–8",
          title: "Answer the questions below.",
          sub: "Choose ONE WORD ONLY from the passage for each answer.",
          bulletPoint: true,
          items: [
            { n: 1, text: "Which part of some stepwells provided shade for people?" },
            { n: 2, text: "What type of serious climatic event, which took place in southern Rajasthan, is mentioned in the article?" },
            { n: 3, text: "Who are frequent visitors to stepwells nowadays?" },
            { n: 4, text: "In 2001, which natural disaster did the Rani Ki Vav survive?" },
            { n: 5, text: "How many sides of the Chand Baori have steps?" },
            { n: 6, text: "What is the Surya Kund in Modhera actually described as, rather than a well?" },
            { n: 7, text: "What architectural features overlook the steps of the Chand Baori?" },
            { n: 8, text: "Where are the last two levels of the Neemrana Ki Baori located?" }
          ]
        }
      ]
    }
  ],

  "headings_test1": [
    {
      id: "headings-test1-p2",
      title: "Test 1 - Passage 2: European Transport",
      passage: PASSAGE_2_TEXT,
      questions: [
        {
          type: "headings",
          heading: "Questions 1–8",
          title: "Choose the correct heading for paragraphs A–H from the list of headings below.",
          sub: "Write the correct number, i–xi, in boxes 1–8 on your answer sheet.",
          items: [
            { n: 1, label: "Paragraph A" },
            { n: 2, label: "Paragraph B" },
            { n: 3, label: "Paragraph C" },
            { n: 4, label: "Paragraph D" },
            { n: 5, label: "Paragraph E" },
            { n: 6, label: "Paragraph F" },
            { n: 7, label: "Paragraph G" },
            { n: 8, label: "Paragraph H" }
          ],
          headingsList: [
            { id: "i", text: "A fresh and important perspective" },
            { id: "ii", text: "The need for a new approach" },
            { id: "iii", text: "A change in the economic structure of the EU" },
            { id: "iv", text: "The problem of road transport" },
            { id: "v", text: "The environmental cost of transport" },
            { id: "vi", text: "The first option" },
            { id: "vii", text: "The second option" },
            { id: "viii", text: "The growth of car use" },
            { id: "ix", text: "The third option" },
            { id: "x", text: "The need for a sustainable transport policy" },
            { id: "xi", text: "The candidate countries" }
          ]
        }
      ]
    }
  ],

  "matrix_match_test1": [
    {
      id: "matrix-test1-p3",
      title: "Test 1 - Passage 3: Museums",
      passage: PASSAGE_3_TEXT,
      questions: [
        {
          type: "matrix_match",
          heading: "Questions 1–5",
          title: "Match each statement with the correct person, A, B, C or D.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          note: "NB You may use any letter more than once.",
          optionsList: {
            heading: "List of People",
            options: [
              { id: "A", text: "Leonardo da Vinci" },
              { id: "B", text: "the writer" },
              { id: "C", text: "the art historian" },
              { id: "D", text: "the museum visitor" }
            ]
          },
          items: [
            { n: 1, text: "Art museums should encourage visitors to express their own views." },
            { n: 2, text: "The meaning of an artwork is discovered through academic study." },
            { n: 3, text: "People can appreciate art more when they are not intimidated by it." },
            { n: 4, text: "Reproductions of art can be culturally valuable." },
            { n: 5, text: "The value of an artwork is determined by its material worth." }
          ]
        }
      ]
    }
  ],

  "mcq_test1": [
    {
      id: "mcq-test1-p3",
      title: "Test 1 - Passage 3: Museums",
      passage: PASSAGE_3_TEXT,
      questions: [
        {
          type: "mcq",
          heading: "Questions 1–4",
          title: "Choose the correct letter, A, B, C or D.",
          sub: "Write the correct letter in boxes 1–4 on your answer sheet.",
          items: [
            { n: 1, text: "The writer mentions the Mona Lisa in the first paragraph to", options: [{ id: "A", text: "compare it with a famous novel." }, { id: "B", text: "show that people prefer originals to reproductions." }, { id: "C", text: "question the role of museums." }, { id: "D", text: "explain the history of reproductions." }] },
            { n: 2, text: "According to the writer, the main problem with museums is that they", options: [{ id: "A", text: "do not display enough works of art." }, { id: "B", text: "do not allow visitors to touch the exhibits." }, { id: "C", text: "present art in a way that discourages personal interpretation." }, { id: "D", text: "focus too much on the monetary value of art." }] },
            { n: 3, text: "The writer says that in the 16th century, artists", options: [{ id: "A", text: "were not interested in reproducing their work." }, { id: "B", text: "considered reproductions to be of low value." }, { id: "C", text: "were happy for their apprentices to reproduce their work." }, { id: "D", text: "did not have the technology to make accurate reproductions." }] },
            { n: 4, text: "The 'displacement effect' mentioned in paragraph 7 refers to", options: [{ id: "A", text: "the feeling of being overwhelmed by the number of exhibits." }, { id: "B", text: "the experience of seeing art in an unnatural environment." }, { id: "C", text: "the way museums arrange their collections." }, { id: "D", text: "the distance between the viewer and the artwork." }] }
          ]
        }
      ]
    }
  ],

  // ═══════════════════════════════════════════════════════════
  // TEST 2 (Passage 1: Tea and Industrial Revolution, Passage 2: The Lost City, Passage 3: Museums of Fine Art)
  // ═══════════════════════════════════════════════════════════
  "tfng_test2": [
    {
      id: "tfng-test2-p1",
      title: "Test 2 - Passage 1: Tea and the Industrial Revolution",
      passage: PASSAGE_1_TEXT, // Replace with Test 2 Passage 1
      questions: [
        {
          type: "tfng",
          heading: "Questions 1–6",
          title: "Do the following statements agree with the information given in Reading Passage 1?",
          sub: "Write TRUE, FALSE or NOT GIVEN.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          optionLabels: { TRUE: "if the statement agrees", FALSE: "if it contradicts", "NOT GIVEN": "if there is no information" },
          items: [
            { n: 1, text: "The Industrial Revolution began in Japan." },
            { n: 2, text: "Tea was first imported to Britain from India." },
            { n: 3, text: "The introduction of tea had a major impact on British society." },
            { n: 4, text: "Tea was initially more popular than coffee in Britain." },
            { n: 5, text: "The British government taxed tea heavily." },
            { n: 6, text: "Tea was responsible for a decline in alcohol consumption." }
          ]
        }
      ]
    }
  ],

  "headings_test2": [
    {
      id: "headings-test2-p1",
      title: "Test 2 - Passage 1: Tea and the Industrial Revolution",
      passage: PASSAGE_1_TEXT, // Replace with Test 2 Passage 1
      questions: [
        {
          type: "headings",
          heading: "Questions 1–7",
          title: "Choose the correct heading for paragraphs A–G from the list of headings below.",
          sub: "Write the correct number, i–xi, in boxes 1–7 on your answer sheet.",
          items: [
            { n: 1, label: "Paragraph A" },
            { n: 2, label: "Paragraph B" },
            { n: 3, label: "Paragraph C" },
            { n: 4, label: "Paragraph D" },
            { n: 5, label: "Paragraph E" },
            { n: 6, label: "Paragraph F" },
            { n: 7, label: "Paragraph G" }
          ],
          headingsList: [
            { id: "i", text: "Search for reasons for population increase" },
            { id: "ii", text: "Industrialisation and fear of unemployment" },
            { id: "iii", text: "Development of cities in Japan" },
            { id: "iv", text: "Time and place of Industrial Revolution" },
            { id: "v", text: "Tea and the Industrial Revolution" },
            { id: "vi", text: "The role of the East India Company" },
            { id: "vii", text: "The introduction of tea to Britain" },
            { id: "viii", text: "Conditions required for industrialisation" },
            { id: "ix", text: "Comparisons with Japan lead to answer" },
            { id: "x", text: "The decline of coffee houses" },
            { id: "xi", text: "The impact of tea on health" }
          ]
        }
      ]
    }
  ],

  "short_test2": [
    {
      id: "short-test2-p2",
      title: "Test 2 - Passage 2: The Lost City",
      passage: PASSAGE_2_TEXT, // Replace with Test 2 Passage 2
      questions: [
        {
          type: "short",
          heading: "Questions 1–5",
          title: "Answer the questions below.",
          sub: "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          bulletPoint: true,
          items: [
            { n: 1, text: "What was the name of the city that was lost?" },
            { n: 2, text: "Who discovered the lost city?" },
            { n: 3, text: "What was the city buried under?" },
            { n: 4, text: "What type of buildings were found in the city?" },
            { n: 5, text: "What was the main industry of the city?" }
          ]
        }
      ]
    }
  ],

  "matrix_match_test2": [
    {
      id: "matrix-test2-p3",
      title: "Test 2 - Passage 3: Museums of Fine Art",
      passage: PASSAGE_3_TEXT, // Replace with Test 2 Passage 3
      questions: [
        {
          type: "matrix_match",
          heading: "Questions 1–5",
          title: "Match each statement with the correct person, A, B, C or D.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          note: "NB You may use any letter more than once.",
          optionsList: {
            heading: "List of People",
            options: [
              { id: "A", text: "Leonardo da Vinci" },
              { id: "B", text: "the writer" },
              { id: "C", text: "the art historian" },
              { id: "D", text: "the museum visitor" }
            ]
          },
          items: [
            { n: 1, text: "Art museums should encourage visitors to express their own views." },
            { n: 2, text: "The meaning of an artwork is discovered through academic study." },
            { n: 3, text: "People can appreciate art more when they are not intimidated by it." },
            { n: 4, text: "Reproductions of art can be culturally valuable." },
            { n: 5, text: "The value of an artwork is determined by its material worth." }
          ]
        }
      ]
    }
  ],

  "mcq_test2": [
    {
      id: "mcq-test2-p3",
      title: "Test 2 - Passage 3: Museums of Fine Art",
      passage: PASSAGE_3_TEXT, // Replace with Test 2 Passage 3
      questions: [
        {
          type: "mcq",
          heading: "Questions 1–5",
          title: "Choose the correct letter, A, B, C or D.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          items: [
            { n: 1, text: "The writer mentions the Mona Lisa in the first paragraph to", options: [{ id: "A", text: "compare it with a famous novel." }, { id: "B", text: "show that people prefer originals to reproductions." }, { id: "C", text: "question the role of museums." }, { id: "D", text: "explain the history of reproductions." }] },
            { n: 2, text: "According to the writer, the main problem with museums is that they", options: [{ id: "A", text: "do not display enough works of art." }, { id: "B", text: "do not allow visitors to touch the exhibits." }, { id: "C", text: "present art in a way that discourages personal interpretation." }, { id: "D", text: "focus too much on the monetary value of art." }] },
            { n: 3, text: "The writer says that in the 16th century, artists", options: [{ id: "A", text: "were not interested in reproducing their work." }, { id: "B", text: "considered reproductions to be of low value." }, { id: "C", text: "were happy for their apprentices to reproduce their work." }, { id: "D", text: "did not have the technology to make accurate reproductions." }] },
            { n: 4, text: "The 'displacement effect' mentioned in paragraph 7 refers to", options: [{ id: "A", text: "the feeling of being overwhelmed by the number of exhibits." }, { id: "B", text: "the experience of seeing art in an unnatural environment." }, { id: "C", text: "the way museums arrange their collections." }, { id: "D", text: "the distance between the viewer and the artwork." }] }
          ]
        }
      ]
    }
  ],

  // ═══════════════════════════════════════════════════════════
  // TEST 3 (Passage 1: The Megafires of California, Passage 2: Autumn Leaves, Passage 3: The Ancient Voyagers)
  // ═══════════════════════════════════════════════════════════
  "tfng_test3": [
    {
      id: "tfng-test3-p1",
      title: "Test 3 - Passage 1: The Megafires of California",
      passage: PASSAGE_1_TEXT, // Replace with Test 3 Passage 1
      questions: [
        {
          type: "tfng",
          heading: "Questions 1–7",
          title: "Do the following statements agree with the information given in Reading Passage 1?",
          sub: "Write TRUE, FALSE or NOT GIVEN.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          optionLabels: { TRUE: "if the statement agrees", FALSE: "if it contradicts", "NOT GIVEN": "if there is no information" },
          items: [
            { n: 1, text: "The amount of open space in California has diminished over the last ten years." },
            { n: 2, text: "Many experts believe California has made little progress in preparing for fires." },
            { n: 3, text: "Firefighters are not adequately trained for megafires." },
            { n: 4, text: "The state's fire season has become longer." },
            { n: 5, text: "Climate change is a major factor in the increase of megafires." },
            { n: 6, text: "The government has done enough to prevent megafires." },
            { n: 7, text: "Megafires are a natural occurrence." }
          ]
        }
      ]
    }
  ],

  "headings_test3": [
    {
      id: "headings-test3-p2",
      title: "Test 3 - Passage 2: Autumn Leaves",
      passage: PASSAGE_2_TEXT, // Replace with Test 3 Passage 2
      questions: [
        {
          type: "headings",
          heading: "Questions 1–6",
          title: "Choose the correct heading for paragraphs A–F from the list of headings below.",
          sub: "Write the correct number, i–x, in boxes 1–6 on your answer sheet.",
          items: [
            { n: 1, label: "Paragraph A" },
            { n: 2, label: "Paragraph B" },
            { n: 3, label: "Paragraph C" },
            { n: 4, label: "Paragraph D" },
            { n: 5, label: "Paragraph E" },
            { n: 6, label: "Paragraph F" }
          ],
          headingsList: [
            { id: "i", text: "The changing colours of leaves" },
            { id: "ii", text: "The purpose of autumn leaves" },
            { id: "iii", text: "The impact of climate on leaf colour" },
            { id: "iv", text: "The chemical process of leaf colour change" },
            { id: "v", text: "The role of trees in the environment" },
            { id: "vi", text: "The lifecycle of a leaf" },
            { id: "vii", text: "The economics of autumn leaves" },
            { id: "viii", text: "The history of autumn leaf study" },
            { id: "ix", text: "The future of autumn leaves" },
            { id: "x", text: "The significance of autumn leaves" }
          ]
        }
      ]
    }
  ],

  "short_test3": [
    {
      id: "short-test3-p1",
      title: "Test 3 - Passage 1: The Megafires of California",
      passage: PASSAGE_1_TEXT, // Replace with Test 3 Passage 1
      questions: [
        {
          type: "short",
          heading: "Questions 1–6",
          title: "Answer the questions below.",
          sub: "Choose ONE WORD ONLY from the passage for each answer.",
          bulletPoint: true,
          items: [
            { n: 1, text: "What has caused a decline in the number of fires in California?" },
            { n: 2, text: "What type of fire is becoming more common in California?" },
            { n: 3, text: "What is the name of the agency that fights fires in California?" },
            { n: 4, text: "What has made firefighting more difficult?" },
            { n: 5, text: "What is the main cause of megafires?" },
            { n: 6, text: "What is the name of the plan to reduce fire risk?" }
          ]
        }
      ]
    }
  ],

  "matrix_match_test3": [
    {
      id: "matrix-test3-p2",
      title: "Test 3 - Passage 2: Autumn Leaves",
      passage: PASSAGE_2_TEXT, // Replace with Test 3 Passage 2
      questions: [
        {
          type: "matrix_match",
          heading: "Questions 1–5",
          title: "Match each statement with the correct paragraph, A–F.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          note: "NB You may use any letter more than once.",
          optionsList: {
            heading: "List of Paragraphs",
            optionHide: true,
            options: [{ id: "A" }, { id: "B" }, { id: "C" }, { id: "D" }, { id: "E" }, { id: "F" }]
          },
          items: [
            { n: 1, text: "The role of pigments in leaf colour" },
            { n: 2, text: "How climate change affects autumn colours" },
            { n: 3, text: "The economic impact of autumn tourism" },
            { n: 4, text: "The biological purpose of leaf colour change" },
            { n: 5, text: "The history of scientific study on leaves" }
          ]
        }
      ]
    }
  ],

  "mcq_test3": [
    {
      id: "mcq-test3-p3",
      title: "Test 3 - Passage 3: The Ancient Voyagers",
      passage: PASSAGE_3_TEXT, // Replace with Test 3 Passage 3
      questions: [
        {
          type: "mcq",
          heading: "Questions 1–5",
          title: "Choose the correct letter, A, B, C or D.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          items: [
            { n: 1, text: "According to the sixth paragraph, what was extraordinary about the Lapita?", options: [{ id: "A", text: "They were able to navigate the ocean." }, { id: "B", text: "They were skilled farmers." }, { id: "C", text: "They had a complex social structure." }, { id: "D", text: "They were the first to settle in the Pacific." }] },
            { n: 2, text: "What was the main reason for the Lapita migration?", options: [{ id: "A", text: "Population growth." }, { id: "B", text: "Climate change." }, { id: "C", text: "War." }, { id: "D", text: "Trade." }] },
            { n: 3, text: "What does the writer say about the Lapita's pottery?", options: [{ id: "A", text: "It was unique in design." }, { id: "B", text: "It was used for trade." }, { id: "C", text: "It was found in many locations." }, { id: "D", text: "It was made by skilled artisans." }] },
            { n: 4, text: "What was the significance of the Lapita's migration?", options: [{ id: "A", text: "It was the first human migration." }, { id: "B", text: "It was the longest migration in history." }, { id: "C", text: "It led to the settlement of the Pacific islands." }, { id: "D", text: "It was the first time humans crossed the ocean." }] },
            { n: 5, text: "What is the writer's main point in the passage?", options: [{ id: "A", text: "The Lapita were highly advanced." }, { id: "B", text: "The Lapita were the first people in the Pacific." }, { id: "C", text: "The Lapita migrated for unknown reasons." }, { id: "D", text: "The Lapita's history is still not fully understood." }] }
          ]
        }
      ]
    }
  ],

  // ═══════════════════════════════════════════════════════════
  // TEST 4 (Passage 1: The Megafires of California, Passage 3: When Evolution Runs Backwards)
  // ═══════════════════════════════════════════════════════════
  "tfng_test4": [
    {
      id: "tfng-test4-p1",
      title: "Test 4 - Passage 1: The Megafires of California",
      passage: PASSAGE_1_TEXT, // Replace with Test 4 Passage 1
      questions: [
        {
          type: "tfng",
          heading: "Questions 1–7",
          title: "Do the following statements agree with the information given in Reading Passage 1?",
          sub: "Write TRUE, FALSE or NOT GIVEN.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          optionLabels: { TRUE: "if the statement agrees", FALSE: "if it contradicts", "NOT GIVEN": "if there is no information" },
          items: [
            { n: 1, text: "The amount of open space in California has diminished over the last ten years." },
            { n: 2, text: "Many experts believe California has made little progress in preparing for fires." },
            { n: 3, text: "Firefighters are not adequately trained for megafires." },
            { n: 4, text: "The state's fire season has become longer." },
            { n: 5, text: "Climate change is a major factor in the increase of megafires." },
            { n: 6, text: "The government has done enough to prevent megafires." },
            { n: 7, text: "Megafires are a natural occurrence." }
          ]
        }
      ]
    }
  ],

  "headings_test4": [
    {
      id: "headings-test4-p1",
      title: "Test 4 - Passage 1: The Megafires of California",
      passage: PASSAGE_1_TEXT, // Replace with Test 4 Passage 1
      questions: [
        {
          type: "headings",
          heading: "Questions 1–7",
          title: "Choose the correct heading for paragraphs A–G from the list of headings below.",
          sub: "Write the correct number, i–xi, in boxes 1–7 on your answer sheet.",
          items: [
            { n: 1, label: "Paragraph A" },
            { n: 2, label: "Paragraph B" },
            { n: 3, label: "Paragraph C" },
            { n: 4, label: "Paragraph D" },
            { n: 5, label: "Paragraph E" },
            { n: 6, label: "Paragraph F" },
            { n: 7, label: "Paragraph G" }
          ],
          headingsList: [
            { id: "i", text: "The changing nature of fire" },
            { id: "ii", text: "The role of government in fire prevention" },
            { id: "iii", text: "The history of fires in California" },
            { id: "iv", text: "The impact of climate change" },
            { id: "v", text: "The need for better firefighting techniques" },
            { id: "vi", text: "The economics of fire prevention" },
            { id: "vii", text: "The future of fire management" },
            { id: "viii", text: "The danger of living near forests" },
            { id: "ix", text: "The importance of open space" },
            { id: "x", text: "The role of firefighters" },
            { id: "xi", text: "The causes of megafires" }
          ]
        }
      ]
    }
  ],

  "short_test4": [
    {
      id: "short-test4-p1",
      title: "Test 4 - Passage 1: The Megafires of California",
      passage: PASSAGE_1_TEXT, // Replace with Test 4 Passage 1
      questions: [
        {
          type: "short",
          heading: "Questions 1–6",
          title: "Answer the questions below.",
          sub: "Choose ONE WORD ONLY from the passage for each answer.",
          bulletPoint: true,
          items: [
            { n: 1, text: "What has caused a decline in the number of fires in California?" },
            { n: 2, text: "What type of fire is becoming more common in California?" },
            { n: 3, text: "What is the name of the agency that fights fires in California?" },
            { n: 4, text: "What has made firefighting more difficult?" },
            { n: 5, text: "What is the main cause of megafires?" },
            { n: 6, text: "What is the name of the plan to reduce fire risk?" }
          ]
        }
      ]
    }
  ],

  "matrix_match_test4": [
    {
      id: "matrix-test4-p3",
      title: "Test 4 - Passage 3: When Evolution Runs Backwards",
      passage: PASSAGE_3_TEXT, // Replace with Test 4 Passage 3
      questions: [
        {
          type: "matrix_match",
          heading: "Questions 1–5",
          title: "Match each statement with the correct paragraph, A–G.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          note: "NB You may use any letter more than once.",
          optionsList: {
            heading: "List of Paragraphs",
            optionHide: true,
            options: [{ id: "A" }, { id: "B" }, { id: "C" }, { id: "D" }, { id: "E" }, { id: "F" }, { id: "G" }]
          },
          items: [
            { n: 1, text: "An example of a creature that has evolved backwards" },
            { n: 2, text: "The role of silent genes in evolution" },
            { n: 3, text: "The impact of evolution on human health" },
            { n: 4, text: "The debate over the direction of evolution" },
            { n: 5, text: "The evidence for backward evolution" }
          ]
        }
      ]
    }
  ],

  "mcq_test4": [
    {
      id: "mcq-test4-p3",
      title: "Test 4 - Passage 3: When Evolution Runs Backwards",
      passage: PASSAGE_3_TEXT, // Replace with Test 4 Passage 3
      questions: [
        {
          type: "mcq",
          heading: "Questions 1–5",
          title: "Choose the correct letter, A, B, C or D.",
          sub: "Write the correct letter in boxes 1–5 on your answer sheet.",
          items: [
            { n: 1, text: "What is said about 'silent genes'?", options: [{ id: "A", text: "They are always harmful." }, { id: "B", text: "They can be reactivated." }, { id: "C", text: "They are only found in animals." }, { id: "D", text: "They are a recent discovery." }] },
            { n: 2, text: "What is the main idea of the passage?", options: [{ id: "A", text: "Evolution always moves forward." }, { id: "B", text: "Evolution can sometimes reverse." }, { id: "C", text: "Evolution is unpredictable." }, { id: "D", text: "Evolution is a myth." }] },
            { n: 3, text: "What does the writer say about the human tailbone?", options: [{ id: "A", text: "It is a useful adaptation." }, { id: "B", text: "It is evidence of backward evolution." }, { id: "C", text: "It is a result of mutation." }, { id: "D", text: "It is a silent gene." }] },
            { n: 4, text: "What is the significance of the stickleback fish?", options: [{ id: "A", text: "It shows how evolution can reverse." }, { id: "B", text: "It is a new species." }, { id: "C", text: "It is a silent gene." }, { id: "D", text: "It is a type of dinosaur." }] },
            { n: 5, text: "What is the writer's main point?", options: [{ id: "A", text: "Evolution is always beneficial." }, { id: "B", text: "Evolution can be complex and unpredictable." }, { id: "C", text: "Evolution is a linear process." }, { id: "D", text: "Evolution is a simple process." }] }
          ]
        }
      ]
    }
  ]
};