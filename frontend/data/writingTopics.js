// ─────────────────────────────────────────────────────────────────
//  @/data/writingTopics.js
//  Shared writing topic data for the index and detail pages
// ─────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────
//  TASK 1 TOPICS
// ─────────────────────────────────────────────

export const task1Topics = [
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
//  TASK 2 TOPICS  (your existing data — full)
// ─────────────────────────────────────────────

export const task2Topics = [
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
      examples: ["they can feel pain and suffer", "morally unacceptable and inhumane"],
    },
    ts2: {
      points: ["Meet essential needs"],
      examples: ["important source of nutrition", "medical research and medicine"],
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
      examples: [
        "education, job training",
        "address the root causes of crime",
      ],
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
      examples: [
        "invest in renewable energy",
        "adopting eco-friendly habits",
      ],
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
      examples: ["services improve living standards", "reduces social inequality"],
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

// ─────────────────────────────────────────────────────────────────
//  @/data/writingTopics.js
// ─────────────────────────────────────────────────────────────────

// 1. The Idea Bank mapped EXACTLY to your seed file's topics
export const IDEA_BANK = {
  // --- Matches exact seed topics ---
  "Advertising": {
    pos: { ts: "Useful information – products and services", ex: "Product features – prices – availability", dev: "Compare products – needs – budgets", example: "Smartphone – prices – specifications", con: "Informed decisions – unsuitable products" },
    neg: { ts: "Encourage – unnecessary purchases", ex: "Persuasive language – attractive visuals – artificial demand", dev: "Spend money – influenced – actual requirements", example: "Smartphone – newer model – advanced features", con: "Excessive advertising – unnecessary spending – financial difficulties" }
  },
  "Online shopping": {
    pos: { ts: "Hassle-free solution – managing everyday activities", ex: "Access services – from home - physical locations", dev: "Save time – avoid travelling – daily responsibilities", example: "Bank – transfer money – pay bills", con: "Convenient – reduce time and effort" },
    neg: { ts: "Victims of online fraud", ex: "Misleading pictures – counterfeit, damaged products", dev: "Financial loss", example: "Purchasing items that look different in reality", con: "Financial loss, trust issues" }
  },
  "Social media": {
    pos: { ts: "Makes communication easier and faster", ex: "Contact friends and family - messaging and video calls", dev: "Maintain close relationships – different countries", example: "People working abroad – communicate – video calls", con: "Save travelling costs – maintain relationships" },
    neg: { ts: "Addiction – reduced productivity", ex: "Excessive time – scrolling entertaining content – checking notifications", dev: "Neglecting important tasks – poor concentration", example: "Frequently checking Instagram during study time", con: "Poor academic performance – reduced productivity" }
  },
  "Artificial intelligence": {
    pos: { ts: "Improves efficiency – everyday activities", ex: "AI-powered systems – perform tasks automatically", dev: "Save valuable time – reduce human errors", example: "Businesses – AI software – analyse data – handle enquiries", con: "More efficient – reducing human effort" },
    neg: { ts: "Lead to widespread job losses", ex: "Perform repeated tasks – companies increasingly using AI", dev: "Lose jobs – limited technical skills", example: "Automated customer service – reducing human workers", con: "Serious employment challenges" }
  },
  "Working from home": {
    pos: { ts: "Allows to maintain a better work-life balance", ex: "Flexible working schedules – manage working hours", dev: "Spend quality time – reduce stress", example: "Working parents – look after children – office tasks", con: "Improves well-being – balance responsibilities" },
    neg: { ts: "Lack of motivation among employees", ex: "No direct supervision – limited interaction", dev: "Lose concentration – delay tasks – reduced productivity", example: "Distracted by household activities", con: "Lower work efficiency – negatively affect job performance" }
  },
  "Tourism": {
    pos: { ts: "Contributes significantly – economic growth", ex: "Spend money – accommodation – transportation", dev: "Generate higher profits – create employment", example: "Cox's Bazar – hotels – restaurants – shops", con: "Strengthening local economy" },
    neg: { ts: "Serious environmental pollution", ex: "Excessive waste – plastic bottles", dev: "Pollute beaches – damage ecosystems", example: "Plastic wrappers – unsafe for marine animals", con: "Damage environment – threaten wildlife" }
  },
  "Urbanisation": {
    pos: { ts: "Creates better employment opportunities", ex: "Move to cities – wider range of jobs", dev: "Earn higher salaries – improve living standards", example: "Dhaka – garment factories – service industries", con: "Improving financial conditions – better careers" },
    neg: { ts: "Overpopulation and traffic congestion", ex: "Demand for transportation and public services", dev: "Roads overcrowded – travel time wasted", example: "Dhaka – severe traffic congestion – peak hours", con: "Reduce quality of life – pressure on infrastructure" }
  },
  "Traffic congestion": {
    pos: { ts: "Reduce traffic congestion – urban areas", ex: "People use buses, trains – instead of private cars", dev: "Reach destinations – more quickly and comfortably", example: "Commuters travel by bus – roads less crowded", con: "Reducing traffic congestion" },
    neg: { ts: "Overcrowded – particularly during peak hours", ex: "Large number of passengers – bus or train", dev: "Stand for long periods – experience discomfort", example: "Commuters struggle to find a seat", con: "Overcrowding – reducing passengers' comfort" }
  },
  "Plastic waste": {
    pos: { ts: "Provide convenient and affordable solutions", ex: "Plastic containers – packaging materials", dev: "Save time – purchase essential goods affordably", example: "Supermarkets – use plastic packaging", con: "Improving convenience" },
    neg: { ts: "Cause serious environmental pollution", ex: "Disposable bags – plastic waste", dev: "Rivers and oceans polluted – wildlife harmed", example: "Plastic bags consumed by aquatic animals", con: "Damage natural environment" }
  },
  "Public health": {
    pos: { ts: "Create significant economic opportunities", ex: "Talented athletes – earn substantial income", dev: "Financial stability – generate revenue", example: "Football players – club contracts", con: "Valuable financial opportunities" },
    neg: { ts: "Can cause serious physical health problems", ex: "Intensive training – competitive matches", dev: "Long-term physical problems – injuries", example: "Professional footballers – knee injuries", con: "Threaten athletes' well-being" }
  },
  "Child discipline": {
    pos: { ts: "Helps children understand boundaries", ex: "Clear consequences for bad behaviour", dev: "Learn self-discipline and respect for rules", example: "Time-outs or loss of privileges", con: "Creates a safe and structured environment" },
    neg: { ts: "Can cause emotional and psychological harm", ex: "Physical punishment or harsh words", dev: "Low self-esteem, anxiety, and fear", example: "Hitting a child for misbehaving", con: "Damages parent-child relationship and trust" }
  },
  "Climate change": {
    pos: { ts: "Governments and large companies have the power to make a real difference", ex: "Implementing strict environmental laws", dev: "Investing in renewable energy and green infrastructure", example: "Factories required to reduce carbon emissions", con: "Large-scale impact on reducing global warming" },
    neg: { ts: "Individuals can also make a significant difference", ex: "Adopting eco-friendly habits", dev: "Reducing, reusing, and recycling waste", example: "Choosing public transport over private cars", con: "Collective small actions create a massive impact" }
  },

  // --- Generic fallbacks (if you add more topics later) ---
  "Genetically modified": {
    pos: { ts: "Increases agricultural productivity", ex: "Seeds resistant to pests and diseases", dev: "Produce larger quantities – ensure stable food supply", example: "Farmers cultivate GM crops surviving insect attacks", con: "Addressing food shortages" },
    neg: { ts: "May create potential health and environmental concerns", ex: "Introduced without sufficient research", dev: "Consumers concerned about food safety – affect biodiversity", example: "Uncontrolled cultivation affecting local plant varieties", con: "Careful scientific assessment needed" }
  },
  "Consumerism": {
    pos: { ts: "Contributes to economic growth", ex: "People purchase products regularly", dev: "Generate revenue – create employment", example: "Consumers purchase electronics – companies expand", con: "Supporting businesses – strengthening economy" },
    neg: { ts: "Encourages unnecessary spending", ex: "Continuously purchase new products for trends", dev: "Develop financial difficulties – struggle to save", example: "Frequently purchase expensive smartphones when existing is usable", con: "Create financial pressure – wasteful spending habits" }
  }
};

// 2. Helper function to find matching ideas
export function getIdeaBankByTopic(topicString) {
  if (!topicString) return null;
  
  // Try exact match
  if (IDEA_BANK[topicString]) return IDEA_BANK[topicString];
  
  // Try partial match (e.g., if backend says "Advertising trends")
  const key = Object.keys(IDEA_BANK).find((k) =>
    topicString.toLowerCase().includes(k.toLowerCase())
  );
  return key ? IDEA_BANK[key] : null;
}