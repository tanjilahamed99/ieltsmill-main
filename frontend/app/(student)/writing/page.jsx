"use client";
import Link from "next/link";
import React, { useState, useMemo } from "react";

const synonyms = [
  {
    no: 1,
    word: "Important",
    s1: "crucial",
    s2: "vital",
    s3: "essential",
    s4: "significant",
  },
  {
    no: 2,
    word: "Increase",
    s1: "rise",
    s2: "grow",
    s3: "escalate",
    s4: "surge",
  },
  {
    no: 3,
    word: "Decrease",
    s1: "decline",
    s2: "reduce",
    s3: "drop",
    s4: "diminish",
  },
  {
    no: 4,
    word: "Problem",
    s1: "issue",
    s2: "challenge",
    s3: "concern",
    s4: "drawback",
  },
  {
    no: 5,
    word: "Solution",
    s1: "remedy",
    s2: "measure",
    s3: "mitigate",
    s4: "approach",
  },
  {
    no: 6,
    word: "Advantage",
    s1: "benefit",
    s2: "merit",
    s3: "strength",
    s4: "positive aspect",
  },
  {
    no: 7,
    word: "Disadvantage",
    s1: "drawback",
    s2: "downside",
    s3: "limitation",
    s4: "negative aspect",
  },
  {
    no: 8,
    word: "Cause",
    s1: "reason",
    s2: "factor",
    s3: "source",
    s4: "trigger",
  },
  {
    no: 9,
    word: "Effect",
    s1: "impact",
    s2: "consequence",
    s3: "outcome",
    s4: "result",
  },
  {
    no: 10,
    word: "Society",
    s1: "community",
    s2: "population",
    s3: "public",
    s4: "general public",
  },
  {
    no: 11,
    word: "People",
    s1: "individuals",
    s2: "citizens",
    s3: "residents",
    s4: "members of society",
  },
  {
    no: 12,
    word: "Government",
    s1: "authorities",
    s2: "the state",
    s3: "policymakers",
    s4: "public sector",
  },
  {
    no: 13,
    word: "Help",
    s1: "assist",
    s2: "support",
    s3: "aid",
    s4: "facilitate",
  },
  {
    no: 14,
    word: "Develop",
    s1: "improve",
    s2: "enhance",
    s3: "advance",
    s4: "expand",
  },
  {
    no: 15,
    word: "Think",
    s1: "believe",
    s2: "argue",
    s3: "claim",
    s4: "maintain",
  },
  {
    no: 16,
    word: "Improve",
    s1: "enhance",
    s2: "boost",
    s3: "upgrade",
    s4: "strengthen",
  },
  {
    no: 17,
    word: "Reduce",
    s1: "minimize",
    s2: "lower",
    s3: "limit",
    s4: "cut down",
  },
  {
    no: 18,
    word: "Important role",
    s1: "key role",
    s2: "vital role",
    s3: "major role",
    s4: "significant role",
  },
  {
    no: 19,
    word: "Use",
    s1: "utilize",
    s2: "employ",
    s3: "apply",
    s4: "make use of",
  },
  {
    no: 20,
    word: "Need",
    s1: "require",
    s2: "demand",
    s3: "necessity",
    s4: "call for",
  },
  {
    no: 21,
    word: "Get",
    s1: "obtain",
    s2: "acquire",
    s3: "gain",
    s4: "receive",
  },
  {
    no: 22,
    word: "Change",
    s1: "alter",
    s2: "modify",
    s3: "transform",
    s4: "shift",
  },
  {
    no: 23,
    word: "Support (noun)",
    s1: "assistance",
    s2: "backing",
    s3: "aid",
    s4: "encouragement",
  },
  {
    no: 24,
    word: "Dangerous",
    s1: "harmful",
    s2: "risky",
    s3: "hazardous",
    s4: "unsafe",
  },
  {
    no: 25,
    word: "Safe",
    s1: "secure",
    s2: "harmless",
    s3: "protected",
    s4: "risk-free",
  },
  {
    no: 26,
    word: "Big",
    s1: "large",
    s2: "major",
    s3: "significant",
    s4: "considerable",
  },
  {
    no: 27,
    word: "Small",
    s1: "minor",
    s2: "limited",
    s3: "slight",
    s4: "minimal",
  },
  {
    no: 28,
    word: "Many",
    s1: "numerous",
    s2: "several",
    s3: "a large number of",
    s4: "plenty of",
  },
  {
    no: 29,
    word: "Few",
    s1: "limited",
    s2: "a small number of",
    s3: "scarce",
    s4: "minimal",
  },
  {
    no: 30,
    word: "Important Issue",
    s1: "major issue",
    s2: "serious problem",
    s3: "key concern",
    s4: "pressing issue",
  },
  {
    no: 31,
    word: "Solve",
    s1: "address",
    s2: "tackle",
    s3: "resolve",
    s4: "deal with",
  },
  {
    no: 32,
    word: "Encourage",
    s1: "promote",
    s2: "motivate",
    s3: "foster",
    s4: "support",
  },
  {
    no: 33,
    word: "Prevent",
    s1: "avoid",
    s2: "stop",
    s3: "restrict",
    s4: "hinder",
  },
  {
    no: 34,
    word: "Allow",
    s1: "permit",
    s2: "enable",
    s3: "let",
    s4: "give opportunity to",
  },
  {
    no: 35,
    word: "Improve",
    s1: "enhance living",
    s2: "raise quality of life",
    s3: "better lifestyle",
    s4: "improve wellbeing",
  },
  {
    no: 36,
    word: "Result in",
    s1: "lead to",
    s2: "cause",
    s3: "bring about",
    s4: "give rise to",
  },
  {
    no: 39,
    word: "Nowadays",
    s1: "these days",
    s2: "currently",
    s3: "at present",
    s4: "in modern times",
  },
  {
    no: 40,
    word: "In my opinion",
    s1: "I believe",
    s2: "I think",
    s3: "from my perspective",
    s4: "in my view",
  },
  {
    no: 41,
    word: "Important factor",
    s1: "key factor",
    s2: "major factor",
    s3: "significant factor",
    s4: "crucial element",
  },
  {
    no: 42,
    word: "Bad",
    s1: "negative",
    s2: "harmful",
    s3: "damaging",
    s4: "undesirable",
  },
  {
    no: 43,
    word: "Good",
    s1: "positive",
    s2: "beneficial",
    s3: "advantageous",
    s4: "favorable",
  },
  {
    no: 44,
    word: "Job",
    s1: "occupation",
    s2: "profession",
    s3: "career",
    s4: "employment",
  },
  {
    no: 45,
    word: "Study",
    s1: "education",
    s2: "learning",
    s3: "academic study",
    s4: "schooling",
  },
  {
    no: 47,
    word: "Environment",
    s1: "natural world",
    s2: "ecosystem",
    s3: "surroundings",
    s4: "environment",
  },
  {
    no: 48,
    word: "Health",
    s1: "wellbeing",
    s2: "physical health",
    s3: "mental health",
    s4: "fitness",
  },
  {
    no: 49,
    word: "Responsibility",
    s1: "duty",
    s2: "obligation",
    s3: "accountability",
    s4: "role",
  },
  {
    no: 50,
    word: "Future",
    s1: "coming years",
    s2: "long term",
    s3: "upcoming period",
    s4: "Long run",
  },
];

const task2Topics = [
  {
    no: 1,
    title: "Advertising",
    type: "Opinion",
    question:
      "Some people believe that advertising encourages people to buy things they do not need. To what extent do you agree or disagree?",
    ts1: {
      points: ["Manipulate consumer decisions"],
      examples: ["emotions beat logic", "celebrity endorsements"],
    },
    ts2: {
      points: ["Creates artificial needs"],
      examples: [
        "minor problems exaggerated",
        "presenting products as essential solutions",
      ],
    },
    lexical:
      "Target potential customers, promote products effectively, use celebrity endorsement, present products as essential solutions.",
  },
  {
    no: 2,
    title: "Animal Rights",
    type: "Discussion",
    question:
      "Many people believe that animals should have the same rights as humans, while others think humans must use animals for food and research. Discuss both views and give your opinion.",
    ts1: {
      points: ["Emotions and awareness"],
      examples: [
        "they can feel pain and suffer",
        "morally unacceptable and inhumane",
      ],
    },
    ts2: {
      points: ["Meet essential needs"],
      examples: [
        "important source of nutrition",
        "medical research and medicine",
      ],
    },
    lexical:
      "Use animals for research, raise ethical concerns, treat animals humanely, serve human purposes, morally unacceptable treatment, conduct medical research.",
  },
  {
    no: 3,
    title: "Cities",
    type: "Problem/Solution",
    question:
      "In many cities around the world, traffic congestion is becoming a major problem. What are the causes of this issue, and what solutions can you suggest?",
    ts1: {
      points: ["Rapid increase in private vehicles"],
      examples: ["populations grow", "more people can afford cars"],
    },
    ts2: {
      points: ["Improve and expand public transportation"],
      examples: ["affordable, reliable buses", "metro systems can encourage"],
    },
    lexical:
      "Rely on private vehicles, improve public transport systems, face daily commuting problems, reduce road traffic.",
  },
  {
    no: 4,
    title: "Crime",
    type: "Discussion",
    question:
      "Some people think that the best way to reduce crime is to give longer prison sentences. Others believe that there are better ways to reduce crime. Discuss both views and give your own opinion.",
    ts1: {
      points: ["Most effective way to reduce crime"],
      examples: ["creates fear", "discouraging potential criminals"],
    },
    ts2: {
      points: ["Rehabilitation"],
      examples: ["education, job training", "address the root causes of crime"],
    },
    lexical:
      "Commit serious crimes, prevent criminal behaviour, discourage potential offenders, focus on rehabilitation programs, address root causes of crime.",
  },
  {
    no: 5,
    title: "Education",
    type: "Discussion",
    question:
      "Some people think the main purpose of education is to prepare individuals to be useful members of society. Others believe education helps people achieve personal ambitions. Discuss both views and give your own opinion.",
    ts1: {
      points: ["Skilled and competitive workforce"],
      examples: ["schools and universities teach skills, discipline"],
    },
    ts2: {
      points: ["People achieve personal ambitions"],
      examples: [
        "develop talents and pursue careers that match their interests",
      ],
    },
    lexical:
      "Gain practical skills, achieve academic success, prepare for future careers, support personal development, improve the education system.",
  },
  {
    no: 6,
    title: "Environment",
    type: "Discussion",
    question:
      "Many people believe that individuals can do little to help protect the environment, while others think that individual actions can make a significant difference. Discuss both views and give your opinion.",
    ts1: {
      points: ["Individual efforts are ineffective"],
      examples: [
        "environmental damage driven mainly by governments and industries",
      ],
    },
    ts2: {
      points: ["Individual behaviour plays a crucial role"],
      examples: [
        "millions reducing waste creates a significant combined effect",
      ],
    },
    lexical:
      "Protect the environment, reduce carbon emissions, adopt a sustainable lifestyle, tackle environmental issues, raise public awareness.",
  },
  {
    no: 7,
    title: "Family",
    type: "Cause & Opinion",
    question:
      "In some countries, more adults are choosing to live with their parents after finishing education rather than moving out. Why is this happening, and do you think it is a positive or negative development?",
    ts1: {
      points: ["Increasing cost of housing"],
      examples: [
        "young people simply cannot afford rent",
        "financial problems after study",
      ],
    },
    ts2: {
      points: ["Negative despite financial advantages"],
      examples: ["limits independence", "hinders personal development"],
    },
    lexical:
      "Rely on financial support, become financially independent, face high living costs, follow cultural traditions, limit personal independence.",
  },
  {
    no: 8,
    title: "Gender",
    type: "Discussion",
    question:
      "Some people think that men and women should be paid equally when they do the same job. Others believe that pay should depend on performance rather than gender. Discuss both views and give your opinion.",
    ts1: {
      points: ["Promote gender equality"],
      examples: [
        "both performing the same role",
        "should receive identical salaries regardless of gender",
      ],
    },
    ts2: {
      points: ["Performance-based pay encourages efficiency"],
      examples: ["rewards strong output", "deserve good salary based on merit"],
    },
    lexical:
      "Face workplace discrimination, ensure fair opportunities, reward strong performance, improve workplace productivity.",
  },
  {
    no: 9,
    title: "Genetic Engineering",
    type: "Discussion",
    question:
      "Genetic engineering is an important issue in modern science. Some people think it will improve people's lives in many ways, while others are concerned about its risks. Discuss both views and give your opinion.",
    ts1: {
      points: ["Significantly improve human health"],
      examples: ["medicines and vaccines", "gene therapy"],
    },
    ts2: {
      points: ["Serious ethical and safety risks"],
      examples: [
        "misuse creating 'designer babies'",
        "threatens human existence",
      ],
    },
    lexical:
      "Bring medical benefits, raise ethical issues, pose potential risks, lead to misuse of technology.",
  },
  {
    no: 10,
    title: "Global Issues",
    type: "Problem/Solution",
    question:
      "Global warming is one of the biggest threats to our environment today. What are the causes of global warming, and what measures can governments and individuals take to tackle it?",
    ts1: {
      points: ["Human activities as main cause"],
      examples: ["burning of fossil fuels", "deforestation"],
    },
    ts2: {
      points: ["Governments and individuals can act"],
      examples: ["invest in renewable energy", "adopting eco-friendly habits"],
    },
    lexical:
      "Cause climate change, release greenhouse gases, reduce environmental damage, take effective measures, protect the planet.",
  },
  {
    no: 11,
    title: "Government & Society",
    type: "Opinion",
    question:
      "Some people believe that governments should spend more money on public services rather than on the arts. To what extent do you agree or disagree?",
    ts1: {
      points: ["Essential for people's daily lives"],
      examples: [
        "services improve living standards",
        "reduces social inequality",
      ],
    },
    ts2: {
      points: ["Arts necessary for a balanced society"],
      examples: ["create jobs and attract tourists"],
    },
    lexical:
      "Widen social inequality, maintain cultural identity, contribute to economic growth.",
  },
  {
    no: 12,
    title: "Guns and Weapons",
    type: "Discussion",
    question:
      "Some people believe that everyone has the right to own a gun for self-defense, while others think this leads to more violence and crime. Discuss both views and give your opinion.",
    ts1: {
      points: ["Provide personal protection"],
      examples: [
        "defend against criminals or intruders",
        "gives a sense of security",
      ],
    },
    ts2: {
      points: ["Increases violence and crime"],
      examples: [
        "criminals can obtain guns illegally",
        "more accidents, murders, and domestic violence",
      ],
    },
    lexical:
      "Ensure personal safety, reduce violent crime, regulate gun ownership, protect citizens, prevent misuse of weapons.",
  },
  {
    no: 13,
    title: "Health",
    type: "Problem/Solution",
    question:
      "Many people today are suffering from illnesses related to stress. What are the main causes of stress in modern life, and how can this problem be tackled?",
    ts1: {
      points: ["Work pressure and lifestyle demands"],
      examples: [
        "long working hours & job insecurity",
        "fast-paced lifestyles and financial problems",
      ],
    },
    ts2: {
      points: ["Personal strategies and government support"],
      examples: [
        "exercising, meditating",
        "promoting mental health programs, flexible work hours",
      ],
    },
    lexical:
      "Suffer from stress, face work pressure, affect mental health, maintain work-life balance, adopt healthy habits, receive government support.",
  },
  {
    no: 14,
    title: "Housing & Architecture",
    type: "Discussion",
    question:
      "Some people think new houses should be built in the same style as the older houses in the area. Others believe people should have the freedom to design their own houses. Discuss both views and give your opinion.",
    ts1: {
      points: ["Preserve the area's character"],
      examples: [
        "cultural heritage and traditional look",
        "more attractive for tourism",
      ],
    },
    ts2: {
      points: ["Suit modern needs and tastes"],
      examples: [
        "creativity, innovation, energy-efficient solutions",
        "meets personal needs and lifestyles",
      ],
    },
    lexical:
      "Follow local styles, improve living conditions, reflect cultural heritage.",
  },
  {
    no: 15,
    title: "Language",
    type: "Opinion",
    question:
      "In many countries, English has become the main language of communication. Do the advantages of having one common language outweigh the disadvantages?",
    ts1: {
      points: ["Communication and development"],
      examples: [
        "business, travel, and education",
        "promotes cultural exchange between nations",
      ],
    },
    ts2: {
      points: ["Local languages and identities may decline"],
      examples: [
        "prioritize English over mother tongues",
        "those who cannot learn English face difficulties",
      ],
    },
    lexical:
      "Facilitate global communication, lose cultural identity, face language barriers, connect globally, support international development.",
  },
  {
    no: 16,
    title: "Money",
    type: "Discussion",
    question:
      "Some people think that happiness can be achieved through wealth and material possessions. Others think that true happiness comes from relationships and experiences. Discuss both views and give your opinion.",
    ts1: {
      points: ["Wealth and material possessions bring happiness"],
      examples: [
        "provide comfort, security",
        "joy, status, and social recognition",
      ],
    },
    ts2: {
      points: ["Happiness from relationships and experiences"],
      examples: [
        "emotional support, love, and long-lasting joy",
        "traveling, learning, or hobbies",
      ],
    },
    lexical:
      "Achieve financial success, bring happiness, depend on relationships, improve quality of life, gain life satisfaction, bring financial security.",
  },
  {
    no: 17,
    title: "Personality",
    type: "Discussion",
    question:
      "Some people believe that personality is something people are born with, while others think it can be developed through experience. Discuss both views and give your opinion.",
    ts1: {
      points: ["Determined by genetics"],
      examples: [
        "depends on characteristics of parents",
        "family environment and inherited traits",
      ],
    },
    ts2: {
      points: ["Developed through experience and learning"],
      examples: [
        "life experiences, education, social interactions",
        "skills like confidence, leadership and communication",
      ],
    },
    lexical:
      "Depend on experiences, influence character, improve personal traits, build social skills, improve personal qualities.",
  },
  {
    no: 18,
    title: "Sports & Leisure",
    type: "Discussion",
    question:
      "Some people think that sports play an important role in society, while others believe they are only a form of entertainment. Discuss both views and give your opinion.",
    ts1: {
      points: ["Reducing health problems and building skills"],
      examples: [
        "improves physical and mental health",
        "teamwork, discipline, and leadership",
      ],
    },
    ts2: {
      points: ["Serve as a form of entertainment"],
      examples: [
        "relaxation and enjoyment",
        "revenue through broadcasting, sponsorships, tourism",
      ],
    },
    lexical:
      "Improve physical health, take part in sports, build team spirit, provide entertainment, play a social role.",
  },
  {
    no: 19,
    title: "Television, Internet, Phones",
    type: "Opinion",
    question:
      "Nowadays, more people spend their free time using smartphones, computers, and the internet instead of socializing in person. Do the advantages of this trend outweigh the disadvantages?",
    ts1: {
      points: ["Enhances communication"],
      examples: [
        "social media and messaging apps",
        "making free time more productive",
      ],
    },
    ts2: {
      points: ["Reduces face-to-face interaction"],
      examples: [
        "weakens real-life social relationships",
        "eye strain, stress, and poor sleep",
      ],
    },
    lexical:
      "Affect social relationships, increase screen time, enhance communication methods, damage social relationships.",
  },
  {
    no: 20,
    title: "Tourism",
    type: "Opinion",
    question:
      "Tourism brings many economic benefits to a country, but it can also cause environmental and cultural damage. To what extent do you agree or disagree?",
    ts1: {
      points: ["Country's economic development"],
      examples: [
        "jobs in hotels, transport, and local businesses",
        "taxes and foreign currency earnings",
      ],
    },
    ts2: {
      points: ["Harms environment and local culture"],
      examples: [
        "leads to pollution, damage to natural sites",
        "local traditions may be commercialized",
      ],
    },
    lexical:
      "Boost the economy, create job opportunities, damage the environment, affect local culture, attract foreign visitors.",
  },
  {
    no: 21,
    title: "Traditional vs Modern",
    type: "Discussion",
    question:
      "Some people believe it is important to preserve traditional culture, while others think modern life requires people to move away from traditions. Discuss both views and give your opinion.",
    ts1: {
      points: ["Protect cultural identity"],
      examples: [
        "preserve traditions",
        "helps people understand history and values",
      ],
    },
    ts2: {
      points: ["Difficult to follow all traditional customs"],
      examples: [
        "outdated and limits personal freedom",
        "modern lifestyles demand flexibility and innovation",
      ],
    },
    lexical:
      "Preserve cultural identity, maintain traditional values, understand historical roots, limit personal freedom, adapt to modern lifestyles.",
  },
  {
    no: 22,
    title: "Transport",
    type: "Problem/Solution",
    question:
      "The increasing number of cars in cities has led to serious pollution and traffic problems. What are the main causes of this, and how can governments encourage people to use public transport?",
    ts1: {
      points: ["Rapid growth in private car use"],
      examples: ["urban populations increase", "more people can afford cars"],
    },
    ts2: {
      points: ["Improve and expand public transportation"],
      examples: ["affordable, reliable buses", "metro systems can encourage"],
    },
    lexical:
      "Rely on private vehicles, improve public transport systems, face daily commuting problems, reduce road traffic.",
  },
  {
    no: 23,
    title: "Water",
    type: "Problem/Solution",
    question:
      "Water scarcity is becoming a major problem in many parts of the world. What are the causes of this problem, and what solutions can be implemented?",
    ts1: {
      points: ["Population growth & climate change"],
      examples: [
        "demand for clean water rises",
        "droughts reduce rainfall in many regions",
      ],
    },
    ts2: {
      points: ["Better management and conservation"],
      examples: [
        "improve water infrastructure and control wastage",
        "individuals can save water responsibly",
      ],
    },
    lexical:
      "Face water shortages, waste water resources, protect natural resources, improve water management.",
  },
  {
    no: 24,
    title: "Work",
    type: "Discussion",
    question:
      "Some people believe that job satisfaction is more important than job security, while others think having a permanent job is better. Discuss both views and give your opinion.",
    ts1: {
      points: ["Motivation and quality of life"],
      examples: ["more engaged, perform better", "suffer less stress"],
    },
    ts2: {
      points: ["Provides long-term financial stability"],
      examples: [
        "permanent job ensures a steady income",
        "plan for the future and meet family responsibilities",
      ],
    },
    lexical:
      "Find job satisfaction, work in good conditions, achieve career goals, gain professional experience, ensure financial stability, plan for the future.",
  },
];


const task1Topics = [
  {
    no: 1,
    title: "Line Graph — Population Growth",
    type: "Line Graph",
    question:
      "The graph below shows population growth in four different countries between 1970 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  {
    no: 2,
    title: "Bar Chart — Energy Consumption",
    type: "Bar Chart",
    question:
      "The bar chart compares household energy consumption in five countries in 2019. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  {
    no: 3,
    title: "Pie Chart — Household Spending",
    type: "Pie Chart",
    question:
      "The pie charts show the average household expenditure in two countries in 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  {
    no: 4,
    title: "Table — University Enrolment",
    type: "Table",
    question:
      "The table below shows the number of students enrolled in five universities across four faculties. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  {
    no: 5,
    title: "Process Diagram — Water Cycle",
    type: "Process Diagram",
    question:
      "The diagram shows the water cycle. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  {
    no: 6,
    title: "Map — Town Development",
    type: "Map",
    question:
      "The maps show the changes that took place in a coastal town between 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
];

// ─────────────────────────────────────────────
//  WRITING TYPE CONFIG
// ─────────────────────────────────────────────

const TYPE_CFG = {
  // Task 2 types
  Opinion: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", accent: "#f97316" },
  Discussion: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", accent: "#ef4444" },
  "Problem/Solution": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", accent: "#d97706" },
  "Cause & Opinion": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", accent: "#f43f5e" },
  "Advantages/Disadvantages": { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", accent: "#8b5cf6" },

  // Task 1 types
  "Line Graph": { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", accent: "#0ea5e9" },
  "Bar Chart": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", accent: "#10b981" },
  "Pie Chart": { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", accent: "#14b8a6" },
  Table: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", accent: "#6366f1" },
  "Process Diagram": { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200", accent: "#06b6d4" },
  Map: { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200", accent: "#84cc16" },
};

const SYN_COLORS = [
  "bg-orange-50 text-orange-700",
  "bg-red-50 text-red-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
];

// ─────────────────────────────────────────────
//  ICONS
// ─────────────────────────────────────────────

const SearchIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <circle cx="9" cy="9" r="6" />
    <path d="M15 15l-3-3" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─────────────────────────────────────────────
//  TOPIC ROW
// ─────────────────────────────────────────────

function TopicRow({ topic, index, part }) {
  const tc = TYPE_CFG[topic.type] ?? TYPE_CFG["Opinion"];

  return (
    <Link
      href={`/writing/${part === 1 ? "task1" : "task2"}-${topic.no}`}
      className="group block bg-white rounded-xl border border-slate-200 overflow-hidden
                 transition-all duration-200 hover:border-slate-300 hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]"
    >
      <div className="flex items-center gap-4 px-5 py-4">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0
                      ${tc.bg} ${tc.text} border ${tc.border}`}
        >
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap mb-1">
            <h3 className="text-[15px] font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
              {topic.title}
            </h3>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${tc.bg} ${tc.text} ${tc.border}`}
            >
              {topic.type}
            </span>
          </div>
          <p className="text-[13px] text-slate-500 leading-relaxed line-clamp-1">
            {topic.question}
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400 group-hover:text-orange-600 transition-colors shrink-0">
          <span>Open</span>
          <span className="group-hover:translate-x-0.5 transition-transform">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─────────────────────────────────────────────
//  SYNONYM TABLE
// ─────────────────────────────────────────────

function SynonymTable({ search }) {
  const filtered = search
    ? synonyms.filter((r) =>
        [r.word, r.s1, r.s2, r.s3, r.s4].some((v) =>
          v.toLowerCase().includes(search.toLowerCase()),
        ),
      )
    : synonyms;

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-12">
                No.
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Common Word
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 1
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 2
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 3
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 4
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filtered.map((row, i) => (
              <tr
                key={row.no}
                className="group border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors"
              >
                <td className="px-4 py-3 text-xs text-slate-400 font-mono">
                  {String(row.no).padStart(2, "0")}
                </td>
                <td className="px-5 py-3">
                  <span className="font-semibold text-slate-900 text-[14px] group-hover:text-orange-600 transition-colors">
                    {row.word}
                  </span>
                </td>
                {[row.s1, row.s2, row.s3, row.s4].map((syn, si) => (
                  <td key={si} className="px-5 py-3">
                    <span className={`inline-block px-2.5 py-1 rounded-md text-[13px] font-medium ${SYN_COLORS[si]}`}>
                      {syn}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">
                  No results for <span className="font-semibold text-slate-600">"{search}"</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  MAIN PAGE
// ─────────────────────────────────────────────

export default function WritingPage() {
  const [activeTab, setActiveTab] = useState(0); // 0 = Topics, 1 = Synonyms
  const [activePart, setActivePart] = useState(1); // 1 = Task 1, 2 = Task 2  ← only ONE shown
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");

  // The single active topic array for the current part
  const activeTopics = activePart === 1 ? task1Topics : task2Topics;

  // Types available for the current part only
  const availableTypes = useMemo(() => {
    const set = new Set(activeTopics.map((t) => t.type));
    return ["All", ...Array.from(set)];
  }, [activeTopics]);

  // Reset type filter when part changes
  React.useEffect(() => {
    setTypeFilter("All");
  }, [activePart]);

  // Filter topics by type + search
  const filteredTopics = useMemo(() => {
    return activeTopics.filter((t) => {
      const matchType = typeFilter === "All" || t.type === typeFilter;
      const matchSearch =
        !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.question.toLowerCase().includes(search.toLowerCase());
      return matchType && matchSearch;
    });
  }, [activeTopics, typeFilter, search]);

  const totalTopics = task1Topics.length + task2Topics.length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ═══════════ HEADER ═══════════ */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-6 lg:px-10 py-4">
          <div className="flex items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">W</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900">Writing</h1>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                  {totalTopics} TOPICS
                </span>
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-200 text-[11px] font-semibold">
                  {synonyms.length} SYNONYMS
                </span>
              </div>
              <p className="text-[13px] text-slate-500">
                Task 1 & Task 2 question banks with বাংলা-friendly idea structure
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <SearchIcon />
                </span>
                <input
                  type="text"
                  placeholder={
                    activeTab === 0
                      ? "Search topics or keywords…"
                      : "Search words or synonyms…"
                  }
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm
                             focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-300
                             text-slate-900 placeholder:text-slate-400 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Part switcher (Task 1 / Task 2) — ONE AT A TIME */}
        <div className="px-6 lg:px-10 border-t border-slate-100">
          <div className="flex items-center gap-3 py-3 overflow-x-auto">
            {/* Part segmented control */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1 shrink-0">
              {[
                { label: "Part 1", value: 1 },
                { label: "Part 2", value: 2 },
              ].map((p) => (
                <button
                  key={p.value}
                  onClick={() => setActivePart(p.value)}
                  className={`px-4 py-1.5 rounded-md text-[13px] font-semibold transition-all
                    ${
                      activePart === p.value
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="h-5 w-px bg-slate-200 shrink-0" />

            {/* Type filters for the active part only */}
            {availableTypes.map((type) => {
              const tc = type === "All" ? null : TYPE_CFG[type];
              const active = typeFilter === type;
              return (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-md text-[13px] font-medium border transition-all
                    ${
                      active
                        ? "bg-slate-900 text-white border-slate-900"
                        : tc
                          ? `${tc.bg} ${tc.text} ${tc.border} hover:opacity-80`
                          : "text-slate-600 border-transparent hover:bg-slate-100"
                    }`}
                >
                  {type}
                </button>
              );
            })}

            <div className="flex-1" />

            <span className="text-[13px] text-slate-400 shrink-0">
              {filteredTopics.length} of {activeTopics.length}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile search */}
      <div className="md:hidden px-4 py-3 bg-white border-b border-slate-200">
        <input
          type="text"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-orange-300"
        />
      </div>

      {/* ═══════════ CONTENT ═══════════ */}
      <div className="px-6 lg:px-0 py-6 max-w-[1400px] mx-auto">
        {/* Tabs (Topics / Synonyms) */}
        <div className="mb-5 flex items-center gap-1 border-b border-slate-200">
          {[
            { label: "Topics", count: activeTopics.length },
            { label: "Synonyms", count: synonyms.length },
          ].map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => {
                setActiveTab(i);
                setSearch("");
              }}
              className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-all -mb-px
                ${
                  activeTab === i
                    ? "border-orange-500 text-slate-900"
                    : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                }`}
            >
              {tab.label}
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold
                  ${
                    activeTab === i
                      ? "bg-orange-100 text-orange-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* ── Topics Tab ── */}
        {activeTab === 0 && (
          <>
            {/* Helper strip */}
            <div className="mb-5 flex items-center gap-3 p-3.5 bg-white rounded-xl border border-slate-200">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4">
                  <path d="M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L2.2 7.7l5.4-.8z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  Part {activePart} — {activePart === 1 ? "Task 1" : "Task 2"} questions
                </p>
                <p className="text-xs text-slate-500">
                  Click any topic to open the full question
                </p>
              </div>
            </div>

            {/* Topic list */}
            <div className="space-y-2.5">
              {filteredTopics.map((topic) => (
                <TopicRow
                  key={`${activePart}-${topic.no}`}
                  topic={topic}
                  index={topic.no - 1}
                  part={activePart}
                />
              ))}
            </div>

            {/* Empty state */}
            {filteredTopics.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-slate-200">
                <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mb-3 text-2xl">
                  🔍
                </div>
                <p className="text-slate-900 font-semibold text-base mb-1">
                  No topics found
                </p>
                <p className="text-slate-500 text-sm mb-4">
                  Try a different keyword or clear the filters
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setTypeFilter("All");
                  }}
                  className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Reset filters
                </button>
              </div>
            )}
          </>
        )}

        {/* ── Synonyms Tab ── */}
        {activeTab === 1 && <SynonymTable search={search} />}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <span>
            Task 1 · Task 2 · Synonym bank · Idea-based question structures
          </span>
          <span>Band 7+ resources</span>
        </div>
      </div>
    </div>
  );
}