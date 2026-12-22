// @/data/readingPracticeSets.js
// Answers / explanations / source quotes for Book 10,
// plus merges Book 11 and Book 12.

import { PRACTICE_SETS, PASSAGES } from "@/data/cambridgeReadingData";
import { PRACTICE_SETS11 } from "./cambridgeReadingData11";
import { PRACTICE_SETS12 } from "./cambridgeReadingData12";
import { PRACTICE_SETS13 } from "./cambridgeReadingData13";
import { findQuote } from "@/lib/readingPassage";

const A = (answer, location, explanation, quote) => ({
  answer,
  location,
  explanation,
  quote,
});

const TFNG_OPTS = ["TRUE", "FALSE", "NOT GIVEN"];
const TFNG_LABELS = {
  TRUE: "if the statement agrees",
  FALSE: "if it contradicts",
  "NOT GIVEN": "if there is no information",
};
const tfng = (heading, passageNo, items) => ({
  type: "tfng",
  heading,
  title: `Do the following statements agree with the information given in Reading Passage ${passageNo}?`,
  sub: "Write TRUE, FALSE or NOT GIVEN.",
  options: TFNG_OPTS,
  optionLabels: TFNG_LABELS,
  items,
});
const short = (heading, sub, items) => ({
  type: "short",
  heading,
  title: "Complete the sentences below.",
  sub,
  bulletPoint: true,
  items,
});
const opts = (a, b, c, d) => [
  { id: "A", text: a },
  { id: "B", text: b },
  { id: "C", text: c },
  { id: "D", text: d },
];
const mcq = (heading, items) => ({
  type: "mcq",
  heading,
  title: "Choose the correct letter, A, B, C or D.",
  sub: `Write the correct letter in boxes 1–${items.length} on your answer sheet.`,
  items,
});

// ─────────────────────────────────────────────
// BOOK 10 PATCHES  (answers + fixed questions)
// ─────────────────────────────────────────────
const PATCHES = {
  // TFNG
  "tfng-test1-p1": {
    answers: {
      1: A(
        "FALSE",
        "Paragraph 3",
        "Stepwells are described as 'unique to the region'.",
        "Unique to the region",
      ),
      2: A(
        "TRUE",
        "Paragraph 3",
        "They were places of gathering, leisure, relaxation and worship.",
        "places of gathering, of leisure, of relaxation and of worship",
      ),
      3: A(
        "NOT GIVEN",
        "Paragraph 3",
        "Delhi is mentioned only as having a few stepwells.",
        "while a few also survive in Delhi",
      ),
      4: A(
        "NOT GIVEN",
        "Paragraph 4",
        "Nothing is said about how long they took to build.",
        "a series of stone steps descending from ground level to the water source",
      ),
      5: A(
        "TRUE",
        "Paragraph 4",
        "When the water was high only a few steps; when low, several levels.",
        "When the water level was high, the user needed only to descend a few steps to reach it",
      ),
    },
  },
  "tfng-test1-p2": {
    answers: {
      1: A(
        "TRUE",
        "Paragraph A",
        "Despite teleworking, transport requirement continues to increase.",
        "the requirement for transport continues to increase",
      ),
      2: A(
        "FALSE",
        "Paragraph B",
        "Industries were relocated far AWAY from users.",
        "even though the production site is hundreds or even thousands of kilometres away from the final assembly plant or away from users",
      ),
      3: A(
        "NOT GIVEN",
        "Paragraph C",
        "Car prices in candidate countries are never discussed.",
        "countries which are candidates for entry to the EU",
      ),
      4: A(
        "NOT GIVEN",
        "Paragraph D",
        "The Council's agreement is mentioned but not when it was set up.",
        "agreed by the Gothenburg European Council",
      ),
      5: A(
        "FALSE",
        "Paragraph E",
        "1,113 billion tonnes is the 2020 prediction; 739 billion was 1990.",
        "CO2 emissions from transport can be expected to increase by around 50% to 1,113 billion tonnes by 2020",
      ),
    },
  },
  "tfng-test2-p1": {
    questions: [
      tfng("Questions 1–6", 1, [
        {
          n: 1,
          text: "Macfarlane says around twenty different factors had to be in place before the Industrial Revolution could happen.",
        },
        {
          n: 2,
          text: "The Netherlands, France and Japan all industrialised before Britain.",
        },
        {
          n: 3,
          text: "The population of Britain grew rapidly between 1650 and 1740.",
        },
        {
          n: 4,
          text: "Macfarlane's theory has been confirmed by laboratory experiments.",
        },
        {
          n: 5,
          text: "Tea had become a common drink in Britain by the 1740s.",
        },
        { n: 6, text: "Tea was always cheap in Britain." },
      ]),
    ],
    answers: {
      1: A(
        "TRUE",
        "Paragraph B",
        "'About 20 different factors' must all be present.",
        "There are about 20 different factors and all of them need to be present",
      ),
      2: A(
        "FALSE",
        "Paragraph B",
        "They met some criteria but were NOT industrialising.",
        "also met some of these criteria but were not industrialising",
      ),
      3: A(
        "FALSE",
        "Paragraph D",
        "Population was static 1650–1740.",
        "Between about 1650 and 1740, the population in Britain was static",
      ),
      4: A(
        "NOT GIVEN",
        "Paragraph C",
        "Detective work mentioned, not lab experiments.",
        "The theory sounds eccentric but once he starts to explain the detective work",
      ),
      5: A(
        "TRUE",
        "Paragraph F",
        "By the 1740s the drink was common.",
        "By the 1740s, about the time that infant mortality was dipping, the drink was common",
      ),
      6: A(
        "FALSE",
        "Paragraph F",
        "Tea was relatively expensive until clipper trade.",
        "Tea was relatively expensive until Britain started a direct clipper trade with China",
      ),
    },
  },
  "tfng-test3-p1": {
    questions: [
      tfng("Questions 1–6", 1, [
        { n: 1, text: "Wealthy Romans sometimes travelled for pleasure." },
        {
          n: 2,
          text: "Historians believe mass tourism began in the United States.",
        },
        {
          n: 3,
          text: "Governments became interested in tourism partly because it earns foreign exchange.",
        },
        {
          n: 4,
          text: "The travel and tourism industry provides fewer than 100 million jobs worldwide.",
        },
        {
          n: 5,
          text: "Reliable figures on world-wide tourism participation are easy to obtain.",
        },
        {
          n: 6,
          text: "Tourism will continue to grow throughout the next decade.",
        },
      ]),
    ],
    answers: {
      1: A(
        "TRUE",
        "Paragraph A",
        "Roman aristocrats and officials travelled for pleasure.",
        "wealthy aristocrats and high government officials also travelled for pleasure",
      ),
      2: A(
        "FALSE",
        "Paragraph B",
        "Mass tourism began in England.",
        "the advent of mass tourism began in England",
      ),
      3: A(
        "TRUE",
        "Paragraph B",
        "Tourism earned foreign exchange.",
        "produced a means of earning foreign exchange",
      ),
      4: A(
        "FALSE",
        "Paragraph C",
        "Almost 130 million jobs.",
        "almost 130 million jobs",
      ),
      5: A(
        "FALSE",
        "Paragraph E",
        "Precise data is not possible.",
        "it is not possible with any degree of certainty to provide precise, valid or reliable data",
      ),
      6: A(
        "NOT GIVEN",
        "Paragraph C",
        "Past growth described, no prediction.",
        "Tourism today has grown significantly in both economic and social importance",
      ),
    },
  },
  "tfng-test4-p1": {
    questions: [
      tfng("Questions 1–6", 1, [
        {
          n: 1,
          text: "Megafires are far larger than the average forest fire of 20 years ago.",
        },
        {
          n: 2,
          text: "Stopping wildfires quickly has helped build up fuel for megafires.",
        },
        {
          n: 3,
          text: "California's population has grown by fewer than 600,000 people a year for a decade.",
        },
        { n: 4, text: "Fire seasons are shorter than they were 20 years ago." },
        {
          n: 5,
          text: "Firefighters' unions still complain about the state's equipment.",
        },
        {
          n: 6,
          text: "Most California residents have been evacuated because of a wildfire.",
        },
      ]),
    ],
    answers: {
      1: A(
        "TRUE",
        "Paragraph 2",
        "Megafires are 10 times the average fire 20 years ago.",
        "10 times the size of the average forest fire of 20 years ago",
      ),
      2: A(
        "TRUE",
        "Paragraph 3",
        "Policy halted underbrush eradication.",
        "halt the natural eradication of underbrush",
      ),
      3: A(
        "FALSE",
        "Paragraph 6",
        "Growth averaged MORE than 600,000 a year.",
        "averaged more than 600,000 a year",
      ),
      4: A(
        "FALSE",
        "Paragraph 4",
        "Seasons are 78 days LONGER.",
        "78 days longer than they were 20 years ago",
      ),
      5: A(
        "FALSE",
        "Paragraph 8",
        "Unions now praising the state.",
        "are now praising the state's commitment",
      ),
      6: A(
        "NOT GIVEN",
        "Paragraph 11",
        "Only one lawyer's evacuation is mentioned.",
        "has had to evacuate both his home and business",
      ),
    },
  },

  // SHORT
  "short-test1-p1": {
    answers: {
      1: A(
        ["pavilions", "pavilion"],
        "Paragraph 5",
        "Pavilions sheltered visitors from heat.",
        "pavilions that sheltered visitors from the relentless heat",
      ),
      2: A(
        "drought",
        "Paragraph 6",
        "An eight-year drought hit southern Rajasthan.",
        "southern Rajasthan suffered an eight-year drought",
      ),
      3: A(
        "tourists",
        "Last paragraph",
        "Tourists flock to the wells.",
        "Tourists flock to wells",
      ),
      4: A(
        "earthquake",
        "Paragraph 8",
        "Survived a 7.6 earthquake in 2001.",
        "survived a devastating earthquake",
      ),
      5: A(
        ["three", "3"],
        "Paragraph 12",
        "Steps run along three of its sides.",
        "steps that run along three of its sides",
      ),
      6: A(
        "tank",
        "Paragraph 9",
        "Resembles a tank rather than a well.",
        "It actually resembles a tank",
      ),
      7: A(
        "verandas",
        "Paragraph 12",
        "Verandas overlook the steps.",
        "verandas which are supported by ornate pillars overlook the steps",
      ),
      8: A(
        "underwater",
        "Paragraph 13",
        "Last two storeys are underwater.",
        "the last two being underwater",
      ),
    },
  },
  "short-test3-p1": {
    questions: [
      short(
        "Questions 1–4",
        "Choose NO MORE THAN THREE WORDS from the passage for each answer.",
        [
          {
            n: 1,
            text: "Wealthy Romans escaped the summer heat of Rome by going to their",
            afterText: ".",
          },
          {
            n: 2,
            text: "The development of the",
            afterText:
              "in the 1950s led to the rapid growth of international travel.",
          },
          {
            n: 3,
            text: "The travel and tourism industry provides almost",
            afterText: "jobs worldwide.",
          },
          {
            n: 4,
            text: "The industry's economic impact is hidden by the",
            afterText: "of the industry itself.",
          },
        ],
      ),
    ],
    answers: {
      1: A(
        "vacation villas",
        "Paragraph A",
        "Escaped to their vacation villas.",
        "escape to their vacation villas",
      ),
      2: A(
        "jet aircraft",
        "Paragraph B",
        "Jet aircraft developed in the 1950s.",
        "development of the jet aircraft in the 1950s",
      ),
      3: A(
        "130 million",
        "Paragraph C",
        "Almost 130 million jobs.",
        "almost 130 million jobs",
      ),
      4: A(
        "diversity and fragmentation",
        "Paragraph D",
        "Diversity and fragmentation.",
        "the diversity and fragmentation of the industry itself",
      ),
    },
  },
  "short-test4-p1": {
    questions: [
      short(
        "Questions 1–5",
        "Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        [
          { n: 1, text: "Another name for megafires is", afterText: "." },
          { n: 2, text: "The main fuel for megafires is", afterText: "." },
          {
            n: 3,
            text: "Fires in Southern California are fanned by the",
            afterText: ".",
          },
          {
            n: 4,
            text: "Fire seasons are now",
            afterText: "days longer than 20 years ago.",
          },
          {
            n: 5,
            text: "A commission revamped the state's",
            afterText: "to improve cooperation with other jurisdictions.",
          },
        ],
      ),
    ],
    answers: {
      1: A(
        "siege fires",
        "Paragraph 2",
        "Megafires also called 'siege fires'.",
        "also called 'siege fires'",
      ),
      2: A(
        "underbrush",
        "Paragraph 3",
        "Underbrush is now the primary fuel.",
        "now the primary fuel for megafires",
      ),
      3: A(
        "Santa Ana Winds",
        "Paragraph 1",
        "Fires fanned by Santa Ana Winds.",
        "fires fanned by the 'Santa Ana Winds'",
      ),
      4: A("78", "Paragraph 4", "78 days longer.", "78 days longer"),
      5: A(
        "communications procedures",
        "Paragraph 11",
        "Revamped communications procedures.",
        "examined and revamped communications procedures",
      ),
    },
  },

  // HEADINGS
  "headings-test1-p2": {
    passageMode: "paragraph",
    questions: [
      {
        ...PRACTICE_SETS.headings.find((s) => s.id === "headings-test1-p2")
          .questions[0],
        heading: "Questions 1–9",
        title:
          "Choose the correct heading for paragraphs A–I from the list of headings below.",
        sub: "Write the correct number, i–xi, in boxes 1–9 on your answer sheet.",
        items: "ABCDEFGHI"
          .split("")
          .map((l, i) => ({ n: i + 1, label: `Paragraph ${l}` })),
      },
    ],
    answers: {
      1: A(
        "viii",
        "Paragraph A",
        "Spectacular growth in car use.",
        "spectacular growth in car use",
      ),
      2: A(
        "iii",
        "Paragraph B",
        "EU moved from 'stock' to 'flow'.",
        "the EU has moved from a 'stock' economy to a 'flow' economy",
      ),
      3: A(
        "xi",
        "Paragraph C",
        "Candidate countries' growth.",
        "countries which are candidates for entry to the EU",
      ),
      4: A("x", "Paragraph D", "Sustainable development.", "a new imperative"),
      5: A(
        "v",
        "Paragraph E",
        "CO2 emissions from transport.",
        "energy consumption in the transport sector was to blame",
      ),
      6: A(
        "ii",
        "Paragraph F",
        "Modal shift.",
        "greater efforts must be made to achieve a modal shift",
      ),
      7: A(
        "vi",
        "Paragraph G",
        "The first approach.",
        "The first approach would consist of focusing on road transport solely through pricing",
      ),
      8: A(
        "vii",
        "Paragraph H",
        "The second approach.",
        "The second approach also concentrates on road transport pricing",
      ),
      9: A(
        "ix",
        "Paragraph I",
        "The third approach.",
        "The third approach, which is not new",
      ),
    },
  },
  "headings-test2-p1": {
    passageMode: "paragraph",
    questions: [
      {
        ...PRACTICE_SETS.headings.find((s) => s.id === "headings-test2-p1")
          .questions[0],
        headingsList: [
          { id: "i", text: "Search for reasons for population increase" },
          { id: "ii", text: "Industrialisation and fear of unemployment" },
          { id: "iii", text: "Development of cities in Japan" },
          { id: "iv", text: "Time and place of Industrial Revolution" },
          { id: "v", text: "Tea and the Industrial Revolution" },
          { id: "vi", text: "The role of the East India Company" },
          { id: "vii", text: "The introduction of tea to Japan" },
          { id: "viii", text: "Conditions required for industrialisation" },
          { id: "ix", text: "Comparisons with Japan lead to answer" },
          { id: "x", text: "The decline of coffee houses" },
          { id: "xi", text: "How beer protected the population from disease" },
        ],
      },
    ],
    answers: {
      1: A(
        "iv",
        "Paragraph A",
        "Why and when the Industrial Revolution happened.",
        "Why did this particular Big Bang",
      ),
      2: A(
        "viii",
        "Paragraph B",
        "Combination lock factors.",
        "There are about 20 different factors",
      ),
      3: A(
        "v",
        "Paragraph C",
        "Tea and beer fuelled the revolution.",
        "Tea and beer, two of the nation's favourite drinks, fuelled the revolution",
      ),
      4: A(
        "i",
        "Paragraph D",
        "Cause of population burst.",
        "the population in Britain was static",
      ),
      5: A(
        "xi",
        "Paragraph E",
        "Hops in beer protected against disease.",
        "We drank beer",
      ),
      6: A(
        "ix",
        "Paragraph F",
        "Comparison with Japan.",
        "Macfarlane looked to Japan",
      ),
      7: A(
        "ii",
        "Paragraph G",
        "Japan gave up labour-saving devices.",
        "afraid that they would put people out of work",
      ),
    },
  },
  "headings-test3-p1": {
    passageMode: "paragraph",
    questions: [
      {
        type: "headings",
        heading: "Questions 1–5",
        title:
          "Choose the correct heading for paragraphs A–E from the list of headings below.",
        sub: "Write the correct number, i–vi, in boxes 1–5 on your answer sheet.",
        items: "ABCDE"
          .split("")
          .map((l, i) => ({ n: i + 1, label: `Paragraph ${l}` })),
        headingsList: [
          { id: "i", text: "Why the size of the industry is hard to see" },
          { id: "ii", text: "Tourism's economic importance" },
          { id: "iii", text: "The arrival of mass tourism" },
          { id: "iv", text: "Tourism's ranking and the limits of the data" },
          { id: "v", text: "Early travel and its motives" },
          { id: "vi", text: "Governments and tourism policy" },
        ],
      },
    ],
    answers: {
      1: A(
        "v",
        "Paragraph A",
        "Travel since earliest times.",
        "Travel has existed since the beginning of time",
      ),
      2: A(
        "iii",
        "Paragraph B",
        "Mass tourism, airlines and jets.",
        "Tourism in the mass form as we know it today",
      ),
      3: A(
        "ii",
        "Paragraph C",
        "Figures on output, jobs and spending.",
        "Tourism today has grown significantly",
      ),
      4: A(
        "i",
        "Paragraph D",
        "Diversity and fragmentation hide the impact.",
        "the diversity and fragmentation of the industry itself",
      ),
      5: A(
        "iv",
        "Paragraph E",
        "Ranking in trade and employment, but data is unreliable.",
        "Once the exclusive province of the wealthy",
      ),
    },
  },

  // MATRIX MATCH
  "matrix-test1-p3": {
    questions: [
      {
        type: "matrix_match",
        heading: "Questions 1–5",
        title: "Match each statement with the correct person, A, B, C or D.",
        sub: "Write the correct letter in boxes 1–5. NB You may use any letter more than once.",
        optionsList: {
          heading: "List of People",
          options: [
            { id: "A", text: "Robert Cialdini" },
            { id: "B", text: "James Watson" },
            { id: "C", text: "Sam Phillips" },
            { id: "D", text: "Rosalind Franklin" },
          ],
        },
        items: [
          {
            n: 1,
            text: "wanted to change popular music by joining different styles",
          },
          {
            n: 2,
            text: "said success came from knowing he was not the cleverest person involved",
          },
          {
            n: 3,
            text: "was so intelligent that she seldom asked others for help",
          },
          {
            n: 4,
            text: "advises managers to explain what could be lost if an opportunity is missed",
          },
          {
            n: 5,
            text: "warns that an overbearing leader makes team members passive",
          },
        ],
      },
    ],
    answers: {
      1: A(
        "C",
        "Paragraph 3",
        "Phillips wanted to revolutionise popular music.",
        "wanted to revolutionise popular music with songs that fused black and white music",
      ),
      2: A(
        "B",
        "Paragraph 6",
        "Watson: not the most intelligent.",
        "they weren't the most intelligent of the scientists",
      ),
      3: A(
        "D",
        "Paragraph 6",
        "Franklin rarely sought advice.",
        "was so intelligent she rarely sought advice",
      ),
      4: A(
        "A",
        "Paragraph 4",
        "Cialdini: explain what stands to be lost.",
        "they should explain what stands to be lost",
      ),
      5: A(
        "A",
        "Paragraph 8",
        "Cialdini calls it 'captainitis'.",
        "captainitis, the regrettable tendency of team members to opt out",
      ),
    },
    title: "Test 1 - Passage 3: The Psychology of Innovation",
  },
  "matrix-test3-p2": {
    passageMode: "paragraph",
    questions: [
      {
        type: "matrix_match",
        heading: "Questions 1–5",
        title: "Which paragraph contains the following information?",
        sub: "Write the correct letter, A–I, in boxes 1–5. NB You may use any letter more than once.",
        optionsList: {
          heading: "List of Paragraphs",
          optionHide: true,
          options: "ABCDEFGHI".split("").map((id) => ({ id })),
        },
        items: [
          {
            n: 1,
            text: "an explanation of why many trees stop photosynthesising in autumn",
          },
          {
            n: 2,
            text: "a theory about deceiving insects that lacks supporting proof",
          },
          {
            n: 3,
            text: "a description of how chlorophyll can be damaged by too much light",
          },
          { n: 4, text: "the name of the pigment that produces red colouring" },
          {
            n: 5,
            text: "evidence from the way red colour varies with sun exposure and latitude",
          },
        ],
      },
    ],
    answers: {
      1: A(
        "B",
        "Paragraph B",
        "Abandons photosynthesis until spring.",
        "the best strategy is to abandon photosynthesis",
      ),
      2: A(
        "E",
        "Paragraph E",
        "No proof that insects choose by colour.",
        "The flaw in this theory lies in the lack of proof",
      ),
      3: A(
        "G",
        "Paragraph G",
        "Chlorophyll overwhelmed by sunlight.",
        "can sometimes be overwhelmed by it",
      ),
      4: A(
        "C",
        "Paragraph C",
        "Red created by anthocyanins.",
        "created by anthocyanins, water-soluble plant pigments",
      ),
      5: A(
        "H",
        "Paragraph H",
        "Reddest leaves on sunniest side.",
        "the leaves that are the reddest are those on the side of the tree which gets most sun",
      ),
    },
  },
  "matrix-test4-p2": {
    questions: [
      {
        type: "matrix_match",
        heading: "Questions 1–5",
        title: "Match each statement with the correct person, A–E.",
        sub: "Write the correct letter in boxes 1–5. NB You may use any letter more than once.",
        optionsList: {
          heading: "List of People",
          options: [
            { id: "A", text: "Christopher Peterson" },
            { id: "B", text: "David Fajgenbaum" },
            { id: "C", text: "Suzanne Segerstrom" },
            { id: "D", text: "Tanya Streeter" },
            { id: "E", text: "Cynthia Pury" },
          ],
        },
        items: [
          {
            n: 1,
            text: "changed an aspect of his own behaviour for professional reasons",
          },
          {
            n: 2,
            text: "set up a group to support people in a similar situation to his own",
          },
          {
            n: 3,
            text: "recommends keeping a daily record of good things that happen",
          },
          {
            n: 4,
            text: "found her limits were far beyond what she had believed",
          },
          {
            n: 5,
            text: "found that people try to reduce the danger when facing a risk",
          },
        ],
      },
    ],
    answers: {
      1: A(
        "A",
        "Paragraph B",
        "Peterson learned to be outgoing.",
        "So he learned to be more outgoing and to entertain his classes",
      ),
      2: A(
        "B",
        "Paragraph C",
        "Fajgenbaum launched a support group.",
        "launched a support group to help others",
      ),
      3: A(
        "C",
        "Paragraph D",
        "Segerstrom: write down three positive things.",
        "writing down three positive things that come about each day",
      ),
      4: A(
        "D",
        "Paragraph E",
        "Streeter's limit was beyond belief.",
        "it wasn't anywhere near what I thought it was",
      ),
      5: A(
        "E",
        "Paragraph H",
        "Pury's students calm down, reduce danger.",
        "first tried to calm themselves down",
      ),
    },
  },

  // MCQ
  "mcq-test1-p3": {
    passageKey: "T2_P3",
    title: "Test 2 - Passage 3: Museums of Fine Art",
    questions: [
      mcq("Questions 1–4", [
        {
          n: 1,
          text: "What point does the writer make by comparing the Mona Lisa with a famous novel?",
          options: opts(
            "Paintings have always been produced as unique objects, unlike novels.",
            "Novels are more culturally valuable than paintings.",
            "Manuscripts are more accurate than printed texts.",
            "Novel readers pay close attention to how a book is printed.",
          ),
        },
        {
          n: 2,
          text: "What does the writer say about 16th-century artists?",
          options: opts(
            "They refused to let others copy their work.",
            "They gave the copying of their work to workshop apprentices.",
            "They were unable to make accurate copies.",
            "They thought reproductions were worthless.",
          ),
        },
        {
          n: 3,
          text: "Why are visitors discouraged from forming their own views of the works?",
          options: opts(
            "The works have been given a huge value by powerful people or institutions.",
            "Guards prevent them from looking closely.",
            "The paintings are too small to see properly.",
            "Labels explain the meaning of every work.",
          ),
        },
        {
          n: 4,
          text: "What does the writer mean by the 'displacement effect'?",
          options: opts(
            "Exhibits are shown in a setting they were not created for.",
            "Reproductions are displayed beside originals.",
            "Visitors look at each work for too long.",
            "Works are arranged in the wrong order.",
          ),
        },
      ]),
    ],
    answers: {
      1: A(
        "A",
        "Paragraph 3",
        "Oil paintings are unique objects.",
        "oil paintings have always been produced as unique objects",
      ),
      2: A(
        "B",
        "Paragraph 4",
        "Reproduction given to workshop apprentices.",
        "assign the reproduction of their creations to their workshop apprentices",
      ),
      3: A(
        "A",
        "Paragraph 8",
        "Huge monetary value assigned by powerful people.",
        "they have been assigned a huge monetary value by some person or institution more powerful than themselves",
      ),
      4: A(
        "A",
        "Paragraph 9",
        "Art in an environment it wasn't created for.",
        "brought together in an environment for which they were not originally created",
      ),
    },
  },
  "mcq-test3-p3": {
    questions: [
      mcq("Questions 1–4", [
        {
          n: 1,
          text: "How was the Efate burial ground discovered?",
          options: opts(
            "After a long search by archaeologists.",
            "Accidentally, by a worker digging on a plantation.",
            "By the first Lapita site excavated in the Pacific.",
            "While looking for Lapita canoes.",
          ),
        },
        {
          n: 2,
          text: "According to Geoff Irwin, what may have helped the Lapita sail eastward?",
          options: opts(
            "Unusually frequent El Ninos.",
            "Trade winds that let them return home easily.",
            "Knowledge handed down by later Polynesians.",
            "Improved canoe designs.",
          ),
        },
        {
          n: 3,
          text: "What does Atholl Anderson say about the Lapita's sailing ability?",
          options: opts(
            "There is clear proof they could sail against the wind.",
            "There is no proof they could sail against the wind.",
            "They copied the sailing methods used in Fiji.",
            "Remains of their canoes show how they were rigged.",
          ),
        },
        {
          n: 4,
          text: "Why might the Lapita have stopped spreading eastward?",
          options: opts(
            "They had run out of canoes.",
            "They were possibly too thinly spread to go farther.",
            "El Nino winds ended.",
            "They were defeated by the people of Fiji.",
          ),
        },
      ]),
    ],
    answers: {
      1: A(
        "B",
        "Paragraph 1",
        "Site came to light only by chance.",
        "The site came to light only by chance",
      ),
      2: A(
        "B",
        "Paragraph 7",
        "Headwinds allowed a swift return.",
        "catch a swift ride back on the trade winds",
      ),
      3: A(
        "B",
        "Paragraph 9",
        "No proof they could sail against the wind.",
        "there's no proof they could do any such thing",
      ),
      4: A(
        "B",
        "Last paragraph",
        "Too thinly stretched to venture farther.",
        "perhaps they were too thinly stretched to venture farther",
      ),
    },
  },
  "mcq-test4-p3": {
    questions: [
      mcq("Questions 1–5", [
        {
          n: 1,
          text: "What did Louis Dollo propose in 1890?",
          options: opts(
            "Evolution cannot be reversed.",
            "Evolution regularly runs backwards.",
            "Criminals are evolutionary throwbacks.",
            "Genes are never lost.",
          ),
        },
        {
          n: 2,
          text: "Why was the 1919 humpback whale significant?",
          options: opts(
            "It may have been a throwback to a land-living ancestor.",
            "It was the largest whale ever caught.",
            "It proved that Dollo's law was correct.",
            "It had lost all its limbs.",
          ),
        },
        {
          n: 3,
          text: "According to Raff's team, how long can silent genes survive?",
          options: opts(
            "Up to about 10 million years.",
            "Indefinitely.",
            "Only a few thousand years.",
            "They can never be reactivated.",
          ),
        },
        {
          n: 4,
          text: "What does Wagner's work on Bachia lizards suggest?",
          options: opts(
            "The toed species re-evolved toes from toeless ancestors.",
            "The toed species never lost their toes.",
            "Snakes evolved from lizards.",
            "Silent genes last only 6 million years.",
          ),
        },
        {
          n: 5,
          text: "How may long-lost traits reappear over longer timescales?",
          options: opts(
            "Ancestral features in embryos sometimes fail to disappear.",
            "Mutations create entirely new genes.",
            "Fossil DNA is reactivated.",
            "Adult animals relearn old features.",
          ),
        },
      ]),
    ],
    answers: {
      1: A(
        "A",
        "Paragraph 4",
        "Dollo: evolution is irreversible.",
        "evolution was irreversible",
      ),
      2: A(
        "A",
        "Paragraph 5",
        "Throwback to a land-living ancestor.",
        "the whale must be a throwback to a land-living ancestor",
      ),
      3: A(
        "A",
        "Paragraph 8",
        "Some might survive as long as 10 million years.",
        "some might survive as long as 10 million years",
      ),
      4: A(
        "A",
        "Paragraph 10",
        "Toes re-evolved from toeless ancestors.",
        "the toed species re-evolved toes from toeless ancestors",
      ),
      5: A(
        "A",
        "Last paragraph",
        "Ancestral features may not disappear.",
        "the ancestral feature may not disappear",
      ),
    },
  },
};

// ─────────────────────────────────────────────
// WHICH QUESTION TYPE IS EACH SET?
// The type is read from the question blocks themselves, so a set shows up
// only on the page of its own type (no more "Yes/No/Not Given" page full of
// True/False sets, or the same sets repeated on 3 pages).
// ─────────────────────────────────────────────
function blockKinds(b) {
  switch (b.type) {
    case "tfng":
      return b.options?.some((o) => /^yes$/i.test(o)) ? ["ynng"] : ["tfng"];
    case "mcq":
    case "multiChoiceMCQ":
      return ["mcq"];
    case "headings":
      return ["headings"];
    case "matrix_match": {
      const info =
        b.optionsList?.optionHide ||
        /which paragraph|paragraph contains/i.test(b.title || "");
      return [
        info ? "matching_information" : "matching_features",
        "matrix_match",
      ];
    }
    case "sentence_ending":
      return ["sentence_endings"];
    case "short": {
      const t = b.title || "";
      if (/\bnotes?\b/i.test(t)) return ["note_completion", "short"];
      if (/sentences?/i.test(t)) return ["sentence_completion", "short"];
      return ["short_answer", "short"];
    }
    case "summary_complete":
    case "summary_complete_drag":
    case "complete_drag":
      return ["summary_completion"];
    case "table":
      return ["table_completion"];
    case "diagram":
      return [/flow/i.test(b.title || "") ? "flowchart_completion" : "diagram"];
    default:
      return [];
  }
}

// A set is shown only when it is READY: a real passage, no "PASTE ..." template
// text, and every question has an answer plus a source quote that exists in the
// passage (the quote powers the trimmed passage + "where the answer comes from").
// Anything else is hidden, and the reason is printed once in the dev console.
function notReadyReason(set) {
  const p = typeof set.passage === "string" ? set.passage.trim() : "";
  if (p.length < 600 || /(\.\.\.|\u2026)$/.test(p))
    return "passage is missing or a short stub";
  const blob = JSON.stringify([set.questions, set.answers]);
  if (/PASTE/i.test(blob)) return "still has PASTE placeholders";
  const answers = set.answers || {};
  const nums = Object.keys(answers);
  if (!nums.length) return "no answers";
  const bad = nums.filter((n) => {
    const q = answers[n] && answers[n].quote;
    if (!q) return true;
    return !q
      .split(/\s*(?:\.{3}|\u2026)\s*/)
      .filter(Boolean)
      .some((piece) => findQuote(p, piece.trim()));
  });
  if (bad.length) return `quote not found in passage for Q${bad.join(", Q")}`;
  return null;
}

function buildAllSets() {
  const byId = new Map();
  [PRACTICE_SETS, PRACTICE_SETS11, PRACTICE_SETS12, PRACTICE_SETS13].forEach(
    (book) =>
      Object.values(book || {}).forEach((list) =>
        list.forEach((set) => {
          if (!byId.has(set.id)) byId.set(set.id, set);
        }),
      ),
  );
  return [...byId.values()].map((set) => {
    const { passageKey, ...patch } = PATCHES[set.id] || {};
    const merged = {
      passageMode: "sentence",
      ...set,
      ...patch,
      passage: passageKey ? PASSAGES[passageKey] : set.passage,
    };
    merged.kinds = new Set(merged.questions.flatMap(blockKinds));
    return merged;
  });
}

const ALL_SETS = buildAllSets();

let reported = false;
function reportHidden() {
  if (reported || process.env.NODE_ENV === "production") return;
  reported = true;
  const hidden = ALL_SETS.map((s) => [s.id, notReadyReason(s)]).filter(
    (x) => x[1],
  );
  if (hidden.length) {
    console.info(
      `[practice] ${hidden.length} set(s) hidden because they are not finished:\n` +
        hidden.map(([id, why]) => `  ${id}: ${why}`).join("\n"),
    );
  }
}

const READY_SETS = ALL_SETS.filter((s) => !notReadyReason(s));

export function getPracticeSets(type) {
  return []; // built-in sets hidden; only sets made in the admin panel show
}
