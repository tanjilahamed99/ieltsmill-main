"use client";
import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import SynonymTable, { synonyms } from "@/components/Dashboard/SynonymTable";

// ─────────────────────────────────────────────────────────────────
//  VOCABULARY DATA  (word | Bengali meaning)
// ─────────────────────────────────────────────────────────────────

const categories = [
  {
    id: "days",
    label: "Days of the Week",
    emoji: "📅",
    color: {
      tag: "bg-red-100 text-red-700",
      accent: "from-red-500 to-orange-500",
      light: "bg-red-50 border-red-100",
    },
    words: [
      ["Monday", "সোমবার"],
      ["Tuesday", "মঙ্গলবার"],
      ["Wednesday", "বুধবার"],
      ["Thursday", "বৃহস্পতিবার"],
      ["Friday", "শুক্রবার"],
      ["Saturday", "শনিবার"],
      ["Sunday", "রবিবার"],
      ["weekdays", "সপ্তাহের কার্যদিন"],
      ["weekend", "সাপ্তাহিক ছুটি"],
    ],
  },
  {
    id: "months",
    label: "Months of the Year",
    emoji: "🗓️",
    color: {
      tag: "bg-orange-100 text-orange-700",
      accent: "from-orange-500 to-amber-500",
      light: "bg-orange-50 border-orange-100",
    },
    words: [
      ["January", "জানুয়ারি"],
      ["February", "ফেব্রুয়ারি"],
      ["March", "মার্চ"],
      ["April", "এপ্রিল"],
      ["May", "মে"],
      ["June", "জুন"],
      ["July", "জুলাই"],
      ["August", "আগস্ট"],
      ["September", "সেপ্টেম্বর"],
      ["October", "অক্টোবর"],
      ["November", "নভেম্বর"],
      ["December", "ডিসেম্বর"],
    ],
  },
  {
    id: "money",
    label: "Money Matters",
    emoji: "💰",
    color: {
      tag: "bg-amber-100 text-amber-700",
      accent: "from-amber-500 to-yellow-500",
      light: "bg-amber-50 border-amber-100",
    },
    words: [
      ["cash", "নগদ অর্থ"],
      ["debit", "ডেবিট"],
      ["credit card", "ক্রেডিট কার্ড"],
      ["cheque", "চেক"],
      ["in advance", "অগ্রিম"],
      ["annual fee", "বার্ষিক ফি"],
      ["monthly membership", "মাসিক সদস্যপদ"],
      ["interest rate", "সুদের হার"],
      ["deposit", "আমানত"],
      ["tuition fees", "টিউশন ফি"],
      ["poverty", "দারিদ্র্য"],
      ["bank statement", "ব্যাংক বিবরণী"],
      ["money management", "অর্থ ব্যবস্থাপনা"],
      ["current account", "চলতি হিসাব"],
      ["student account", "শিক্ষার্থী হিসাব"],
      ["withdraw", "উত্তোলন করা"],
      ["low-risk investment", "কম-ঝুঁকির বিনিয়োগ"],
      ["mortgage", "বন্ধক"],
      ["grace period", "ছাড়ের সময়"],
      ["budget deficit", "বাজেট ঘাটতি"],
      ["retail voucher", "খুচরা ভাউচার"],
      ["coupon", "কুপন"],
      ["counterfeit money", "জাল অর্থ"],
      ["public money", "জনগণের অর্থ"],
      ["taxpayers' money", "করদাতার অর্থ"],
      ["debt", "ঋণ"],
      ["interest-free credit", "সুদমুক্ত ক্রেডিট"],
      ["purchase", "ক্রয়"],
      ["partial refund", "আংশিক ফেরত"],
      ["annuity", "বার্ষিকী"],
      ["non-refundable", "অফেরতযোগ্য"],
      ["MasterCard", "মাস্টারকার্ড"],
      ["VISA", "ভিসা"],
      ["distribution costs", "বিতরণ খরচ"],
      ["income", "আয়"],
      ["finance department", "অর্থ বিভাগ"],
      ["family finances", "পারিবারিক আর্থিক বিষয়"],
      ["duty-free store", "শুল্কমুক্ত দোকান"],
    ],
  },
  {
    id: "subjects",
    label: "Academic Subjects",
    emoji: "📚",
    color: {
      tag: "bg-red-100 text-red-700",
      accent: "from-red-500 to-rose-500",
      light: "bg-red-50 border-red-100",
    },
    words: [
      ["science", "বিজ্ঞান"],
      ["politics", "রাজনীতি"],
      ["history", "ইতিহাস"],
      ["biology", "জীববিজ্ঞান"],
      ["architecture", "স্থাপত্য"],
      ["law", "আইন"],
      ["geography", "ভূগোল"],
      ["archaeology", "প্রত্নতত্ত্ব"],
      ["literature", "সাহিত্য"],
      ["business management", "ব্যবসা ব্যবস্থাপনা"],
      ["agriculture", "কৃষি"],
      ["statistics", "পরিসংখ্যান"],
      ["mathematics", "গণিত"],
      ["logic", "যুক্তিবিদ্যা"],
      ["physics", "পদার্থবিজ্ঞান"],
      ["psychology", "মনোবিজ্ঞান"],
      ["anthropology", "নৃবিজ্ঞান"],
      ["economics", "অর্থনীতি"],
      ["philosophy", "দর্শন"],
      ["performing arts", "সংগীত ও নাট্যকলা"],
      ["visual arts", "চিত্রকলা"],
      ["chemistry", "রসায়ন"],
      ["humanities", "মানবিক বিজ্ঞান"],
    ],
  },
  {
    id: "university",
    label: "Studying at College / University",
    emoji: "🎓",
    color: {
      tag: "bg-orange-100 text-orange-700",
      accent: "from-orange-500 to-red-500",
      light: "bg-orange-50 border-orange-100",
    },
    words: [
      ["course outline", "কোর্স রূপরেখা"],
      ["group discussion", "দলীয় আলোচনা"],
      ["handout", "হ্যান্ডআউট"],
      ["written work", "লিখিত কাজ"],
      ["report writing", "প্রতিবেদন লেখা"],
      ["research", "গবেষণা"],
      ["proofreading", "প্রুফ সংশোধন"],
      ["experiment", "পরীক্ষা-নিরীক্ষা"],
      ["experience", "অভিজ্ঞতা"],
      ["reference", "তথ্যসূত্র"],
      ["textbook", "পাঠ্যপুস্তক"],
      ["dictionary", "অভিধান"],
      ["laptop", "ল্যাপটপ"],
      ["printer", "প্রিন্টার"],
      ["student advisor", "শিক্ষার্থী উপদেষ্টা"],
      ["teamwork", "দলীয় কাজ"],
      ["module", "মডিউল"],
      ["topic", "বিষয়"],
      ["assessment", "মূল্যায়ন"],
      ["library", "গ্রন্থাগার"],
      ["department", "বিভাগ"],
      ["computer centre", "কম্পিউটার কেন্দ্র"],
      ["classroom", "শ্রেণিকক্ষ"],
      ["lecture", "বক্তৃতা"],
      ["tutor", "গৃহশিক্ষক"],
      ["main hall", "প্রধান হল"],
      ["attendance", "উপস্থিতি"],
      ["deadline", "সময়সীমা"],
      ["give a talk", "বক্তব্য দেওয়া"],
      ["speech", "ভাষণ"],
      ["computer laboratory", "কম্পিউটার ল্যাব"],
      ["certificate", "সনদ"],
      ["diploma", "ডিপ্লোমা"],
      ["placement test", "প্লেসমেন্ট পরীক্ষা"],
      ["overseas students", "বিদেশি শিক্ষার্থী"],
      ["full-time", "পূর্ণকালীন"],
      ["facilities", "সুযোগ-সুবিধা"],
      ["college", "কলেজ"],
      ["dining room", "ডাইনিং রুম"],
      ["specialist", "বিশেষজ্ঞ"],
      ["knowledge", "জ্ঞান"],
      ["international", "আন্তর্জাতিক"],
      ["accommodation", "আবাসন"],
      ["home stay", "হোমস্টে"],
      ["primary", "প্রাথমিক"],
      ["secondary", "মাধ্যমিক"],
      ["intermediate", "মধ্যবর্তী"],
      ["media room", "মিডিয়া রুম"],
      ["resources room", "রিসোর্স রুম"],
      ["staff", "কর্মীবৃন্দ"],
      ["commencement", "সমাপনী"],
      ["dissertation", "গবেষণাপত্র"],
      ["leaflet", "লিফলেট"],
      ["faculty", "অনুষদ"],
      ["pupils", "শিক্ষার্থী"],
      ["pencil", "পেনসিল"],
      ["feedback", "প্রতিক্রিয়া"],
      ["tasks", "কাজ"],
      ["outcomes", "ফলাফল"],
      ["advanced", "উন্নত"],
      ["introductory", "প্রারম্ভিক"],
      ["extra background", "অতিরিক্ত পটভূমি"],
      ["higher education", "উচ্চশিক্ষা"],
      ["guidelines", "নির্দেশিকা"],
      ["post-secondary", "মাধ্যমিক পরবর্তী"],
      ["supervisor", "তত্ত্বাবধায়ক"],
      ["bachelor's degree", "স্নাতক ডিগ্রি"],
      ["compound", "যৌগিক"],
      ["vocabulary", "শব্দভাণ্ডার"],
      ["student support services", "শিক্ষার্থী সহায়তা সেবা"],
      ["student retention", "শিক্ষার্থী ধারণ"],
      ["publication", "প্রকাশনা"],
      ["foreign students", "বিদেশি শিক্ষার্থী"],
      ["schedule", "সময়সূচি"],
      ["school reunion", "স্কুল পুনর্মিলনী"],
      ["registrar's office", "রেজিস্ট্রার অফিস"],
      ["stationery", "স্টেশনারি"],
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    emoji: "📢",
    color: {
      tag: "bg-rose-100 text-rose-700",
      accent: "from-rose-500 to-orange-500",
      light: "bg-rose-50 border-rose-100",
    },
    words: [
      ["catalogue", "ক্যাটালগ"],
      ["interview", "সাক্ষাৎকার"],
      ["newsletter", "নিউজলেটার"],
      ["competition", "প্রতিযোগিতা"],
      ["TV program", "টিভি প্রোগ্রাম"],
      ["strategies", "কৌশল"],
      ["research method", "গবেষণা পদ্ধতি"],
      ["entertainment industry", "বিনোদন শিল্প"],
      ["leadership", "নেতৃত্ব"],
      ["management", "ব্যবস্থাপনা"],
      ["display", "প্রদর্শন"],
      ["products", "পণ্য"],
      ["customer", "গ্রাহক"],
      ["special offer", "বিশেষ অফার"],
      ["collecting data", "তথ্য সংগ্রহ"],
      ["questionnaire", "প্রশ্নমালা"],
      ["survey", "জরিপ"],
      ["mass media", "গণমাধ্যম"],
      ["statistic", "পরিসংখ্যান"],
      ["profit margin", "মুনাফার মার্জিন"],
      ["poll", "জনমত জরিপ"],
      ["business card", "ব্যবসায়িক কার্ড"],
      ["training", "প্রশিক্ষণ"],
      ["trainee", "প্রশিক্ষণার্থী"],
      ["merchandise", "পণ্যসামগ্রী"],
      ["manufacture", "উৎপাদন"],
      ["recruitment", "নিয়োগ"],
    ],
  },
  {
    id: "health",
    label: "Health & Food",
    emoji: "🥗",
    color: {
      tag: "bg-amber-100 text-amber-700",
      accent: "from-amber-500 to-orange-500",
      light: "bg-amber-50 border-amber-100",
    },
    words: [
      ["yoga", "যোগব্যায়াম"],
      ["tai-chi", "তাই-চি"],
      ["keep-fit", "সুস্থ থাকা"],
      ["salad bar", "সালাদ বার"],
      ["vegetarian", "নিরামিষভোজী"],
      ["outdoor activities", "বাইরের কার্যক্রম"],
      ["leisure time", "অবসর সময়"],
      ["disease", "রোগ"],
      ["meal", "খাবার"],
      ["protein", "প্রোটিন"],
      ["balanced diet", "সুষম খাদ্য"],
      ["food pyramid", "খাদ্য পিরামিড"],
      ["vitamin", "ভিটামিন"],
      ["carbohydrates", "শর্করা"],
      ["rice", "ভাত"],
      ["pasta", "পাস্তা"],
      ["potatoes", "আলু"],
      ["pizza", "পিৎজা"],
      ["tomatoes", "টমেটো"],
      ["bread", "রুটি"],
      ["cereals", "সিরিয়াল"],
      ["minerals", "খনিজ"],
      ["zinc", "জিঙ্ক"],
      ["meat", "মাংস"],
      ["seafood", "সামুদ্রিক খাবার"],
      ["eggs", "ডিম"],
      ["beans", "বিনস"],
      ["milk", "দুধ"],
      ["cheese", "পনির"],
      ["yoghurt", "দই"],
      ["fruit", "ফল"],
      ["vegetables", "সবজি"],
      ["citrus fruits", "সাইট্রাস ফল"],
      ["green pepper", "সবুজ মরিচ"],
      ["blackcurrant", "কালো কারেন্ট"],
      ["nuts", "বাদাম"],
      ["egg yolk", "ডিমের কুসুম"],
      ["liver", "যকৃৎ"],
      ["medicine", "ওষুধ"],
      ["treatment", "চিকিৎসা"],
      ["remedy", "প্রতিকার"],
      ["nursing care", "নার্সিং যত্ন"],
      ["nursery", "শিশু পরিচর্যা কেন্দ্র"],
      ["regular exercise", "নিয়মিত ব্যায়াম"],
    ],
  },
  {
    id: "nature",
    label: "Nature & Geography",
    emoji: "🌿",
    color: {
      tag: "bg-red-100 text-red-700",
      accent: "from-red-600 to-orange-500",
      light: "bg-red-50 border-red-100",
    },
    words: [
      ["field", "মাঠ"],
      ["footbridge", "পথসেতু"],
      ["environment", "পরিবেশ"],
      ["waterfall", "জলপ্রপাত"],
      ["river", "নদী"],
      ["mountain", "পাহাড়"],
      ["forest", "বন"],
      ["village", "গ্রাম"],
      ["coast", "উপকূল"],
      ["reef", "প্রবালপ্রাচীর"],
      ["lake", "হ্রদ"],
      ["valley", "উপত্যকা"],
      ["hill", "টিলা"],
      ["cliff", "খাড়া পাড়"],
      ["island", "দ্বীপ"],
      ["peninsula", "উপদ্বীপ"],
      ["earthquake", "ভূমিকম্প"],
      ["avalanche", "তুষারধস"],
      ["tornado", "টর্নেডো"],
      ["typhoon", "টাইফুন"],
      ["desertification", "মরুকরণ"],
      ["volcano", "আগ্নেয়গিরি"],
      ["disaster", "দুর্যোগ"],
      ["catastrophe", "বিপর্যয়"],
      ["erosion", "ক্ষয়"],
      ["landslides", "ভূমিধস"],
      ["storm", "ঝড়"],
      ["flood", "বন্যা"],
      ["hurricane", "হারিকেন"],
      ["pond", "পুকুর"],
      ["jungle", "জঙ্গল"],
      ["oasis", "মরুদ্যান"],
      ["dam", "বাঁধ"],
      ["canyon", "গিরিখাত"],
    ],
  },
  {
    id: "environment",
    label: "The Environment",
    emoji: "🌍",
    color: {
      tag: "bg-orange-100 text-orange-700",
      accent: "from-orange-600 to-red-500",
      light: "bg-orange-50 border-orange-100",
    },
    words: [
      ["greenhouse effect", "গ্রিনহাউস প্রতিক্রিয়া"],
      ["acid rain", "অ্যাসিড বৃষ্টি"],
      ["global warming", "বৈশ্বিক উষ্ণতা"],
      ["carbon dioxide", "কার্বন ডাই-অক্সাইড"],
      ["burning fossil", "জীবাশ্ম জ্বালানো"],
      ["exhaust fumes", "গাড়ির ধোঁয়া"],
      ["deforestation", "বন উজাড়"],
      ["nitrogen oxide", "নাইট্রোজেন অক্সাইড"],
      ["smog", "ধোঁয়াশা"],
      ["climate", "জলবায়ু"],
      ["pollution", "দূষণ"],
      ["temperature", "তাপমাত্রা"],
      ["power plants", "বিদ্যুৎকেন্দ্র"],
      ["landfill", "ভূমিভরাট"],
      ["cattle", "গবাদি পশু"],
      ["wind turbine", "বায়ু টার্বাইন"],
      ["hydroelectric power", "জলবিদ্যুৎ"],
      ["renewable", "নবায়নযোগ্য"],
      ["source of energy", "শক্তির উৎস"],
      ["reliable", "নির্ভরযোগ্য"],
      ["solar panels", "সৌরপ্যানেল"],
      ["environmentally friendly", "পরিবেশবান্ধব"],
      ["oxygen", "অক্সিজেন"],
      ["chemical-free", "রাসায়নিকমুক্ত"],
      ["desert", "মরুভূমি"],
      ["degradation", "অবক্ষয়"],
      ["vegetation", "গাছপালা"],
      ["sea level", "সমুদ্রপৃষ্ঠ"],
      ["ocean currents", "সমুদ্র স্রোত"],
      ["soil conditioner", "মাটির কন্ডিশনার"],
      ["coal", "কয়লা"],
      ["fossil fuels", "জীবাশ্ম জ্বালানি"],
      ["firewood", "জ্বালানি কাঠ"],
      ["drought", "খরা"],
      ["contaminated", "দূষিত"],
    ],
  },
  {
    id: "animals",
    label: "The Animal Kingdom",
    emoji: "🦁",
    color: {
      tag: "bg-amber-100 text-amber-700",
      accent: "from-amber-600 to-orange-500",
      light: "bg-amber-50 border-amber-100",
    },
    words: [
      ["birds of prey", "শিকারি পাখি"],
      ["seabirds", "সামুদ্রিক পাখি"],
      ["poultry and game", "হাঁস-মুরগি ও শিকার"],
      ["mammals", "স্তন্যপায়ী প্রাণী"],
      ["cetacean", "তিমি জাতীয় প্রাণী"],
      ["whale", "তিমি"],
      ["primates", "প্রাইমেট"],
      ["rodents", "ইঁদুরজাতীয় প্রাণী"],
      ["fish", "মাছ"],
      ["amphibian", "উভচর"],
      ["reptile", "সরীসৃপ"],
      ["insects", "পোকামাকড়"],
      ["octopus", "অক্টোপাস"],
      ["phylum", "পর্ব"],
      ["class", "শ্রেণি"],
      ["order", "বর্গ"],
      ["family", "পরিবার"],
      ["genus", "গণ"],
      ["species", "প্রজাতি"],
      ["livestock", "গবাদি পশু"],
      ["creature", "প্রাণী"],
      ["lion", "সিংহ"],
      ["penguin", "পেঙ্গুইন"],
    ],
  },
  {
    id: "plants",
    label: "Plants & Continents",
    emoji: "🌱",
    color: {
      tag: "bg-red-100 text-red-700",
      accent: "from-red-500 to-amber-500",
      light: "bg-red-50 border-red-100",
    },
    words: [
      ["mushroom", "মাশরুম"],
      ["fungus", "ছত্রাক"],
      ["leaves", "পাতা"],
      ["seed", "বীজ"],
      ["core", "মূল অংশ"],
      ["bark", "বাকল"],
      ["trunk", "গাছের কাণ্ড"],
      ["twig", "ডালপালা"],
      ["branch", "শাখা"],
      ["flower", "ফুল"],
      ["stem", "কাণ্ড"],
      ["roots", "শিকড়"],
      ["cluster", "গুচ্ছ"],
      ["fertilizer", "সার"],
      ["South America", "দক্ষিণ আমেরিকা"],
      ["North America", "উত্তর আমেরিকা"],
      ["Africa", "আফ্রিকা"],
      ["Asia", "এশিয়া"],
      ["Europe", "ইউরোপ"],
      ["Australia", "অস্ট্রেলিয়া"],
      ["Antarctica", "অ্যান্টার্কটিকা"],
    ],
  },
  {
    id: "countries",
    label: "Countries & Languages",
    emoji: "🌐",
    color: {
      tag: "bg-orange-100 text-orange-700",
      accent: "from-orange-500 to-red-500",
      light: "bg-orange-50 border-orange-100",
    },
    words: [
      ["Egypt", "মিশর"],
      ["Mexico", "মেক্সিকো"],
      ["France", "ফ্রান্স"],
      ["Indonesia", "ইন্দোনেশিয়া"],
      ["Turkey", "তুরস্ক"],
      ["England", "ইংল্যান্ড"],
      ["Germany", "জার্মানি"],
      ["China", "চীন"],
      ["Greece", "গ্রিস"],
      ["Brazil", "ব্রাজিল"],
      ["India", "ভারত"],
      ["North Korea", "উত্তর কোরিয়া"],
      ["Malaysia", "মালয়েশিয়া"],
      ["New Zealand", "নিউজিল্যান্ড"],
      ["Nigeria", "নাইজেরিয়া"],
      ["Pakistan", "পাকিস্তান"],
      ["Singapore", "সিঙ্গাপুর"],
      ["United Kingdom", "যুক্তরাজ্য"],
      ["Italy", "ইতালি"],
      ["the Dominican Republic", "ডোমিনিকান রিপাবলিক"],
      ["the Philippines", "ফিলিপাইন"],
      ["linguistics", "ভাষাবিজ্ঞান"],
      ["bilingual", "দ্বিভাষিক"],
      ["trilingual", "ত্রিভাষিক"],
      ["polyglot", "বহুভাষী"],
      ["Portuguese", "পর্তুগিজ"],
      ["Mandarin", "ম্যান্ডারিন"],
      ["Bengali", "বাংলা"],
      ["Chinese", "চীনা"],
      ["Hindi", "হিন্দি"],
      ["Russian", "রুশ"],
      ["Japanese", "জাপানি"],
      ["German", "জার্মান"],
      ["Punjabi", "পাঞ্জাবি"],
      ["Thai", "থাই"],
      ["Persian", "ফার্সি"],
      ["Filipino", "ফিলিপিনো"],
      ["French", "ফরাসি"],
      ["Italian", "ইতালিয়ান"],
      ["Greek", "গ্রিক"],
    ],
  },
  {
    id: "architecture",
    label: "Architecture & Buildings",
    emoji: "🏛️",
    color: {
      tag: "bg-rose-100 text-rose-700",
      accent: "from-rose-600 to-orange-500",
      light: "bg-rose-50 border-rose-100",
    },
    words: [
      ["dome", "গম্বুজ"],
      ["palace", "প্রাসাদ"],
      ["fort", "দুর্গ"],
      ["castle", "কেল্লা"],
      ["glasshouse", "গ্রিনহাউস"],
      ["pyramid", "পিরামিড"],
      ["log cabin", "কাঠের কেবিন"],
      ["lighthouse", "বাতিঘর"],
      ["hut", "কুটির"],
      ["skyscraper", "গগনচুম্বী ইমারত"],
      ["sculpture", "ভাস্কর্য"],
      ["semi-detached house", "আধা-বিচ্ছিন্ন বাড়ি"],
      ["duplex", "দুই তলা বাসস্থান"],
      ["terraced house", "সারিবদ্ধ বাড়ি"],
      ["town house", "শহরের বাড়ি"],
      ["row house", "সারি বাড়ি"],
      ["bungalow", "বাংলো"],
      ["thatched cottage", "খড়ের ছাদের কুটির"],
      ["mobile home", "ভ্রাম্যমাণ বাড়ি"],
      ["houseboat", "ভাসমান বাড়ি"],
      ["block of flats", "ফ্ল্যাট ব্লক"],
      ["apartment building", "অ্যাপার্টমেন্ট ভবন"],
      ["condominium", "কনডোমিনিয়াম"],
      ["chimney", "চিমনি"],
      ["bedroom", "শোবার ঘর"],
      ["basement", "বেসমেন্ট"],
      ["landlord", "বাড়িওয়ালা"],
      ["tenant", "ভাড়াটে"],
      ["rent", "ভাড়া"],
      ["lease", "লিজ"],
      ["neighborhood", "প্রতিবেশী এলাকা"],
      ["suburb", "শহরতলি"],
      ["sofa", "সোফা"],
      ["coffee table", "কফি টেবিল"],
      ["studio", "স্টুডিও"],
      ["dormitory", "আবাসিক হল"],
      ["storey", "তলা"],
      ["kitchen", "রান্নাঘর"],
      ["refrigerator", "রেফ্রিজারেটর"],
      ["microwave", "মাইক্রোওয়েভ"],
      ["ground floor", "নিচতলা"],
      ["oven", "ওভেন"],
      ["hallway", "প্রবেশপথ"],
      ["insurance", "বিমা"],
    ],
  },
  {
    id: "city",
    label: "In the City",
    emoji: "🏙️",
    color: {
      tag: "bg-red-100 text-red-700",
      accent: "from-red-600 to-rose-500",
      light: "bg-red-50 border-red-100",
    },
    words: [
      ["cities", "শহরসমূহ"],
      ["street", "রাস্তা"],
      ["lane", "গলি"],
      ["city centre", "নগর কেন্দ্র"],
      ["central station", "কেন্দ্রীয় স্টেশন"],
      ["car park", "গাড়ি পার্কিং"],
      ["department store", "ডিপার্টমেন্ট স্টোর"],
      ["bridge", "সেতু"],
      ["temple", "মন্দির"],
      ["embassy", "দূতাবাস"],
      ["road system", "সড়ক ব্যবস্থা"],
      ["hospital", "হাসপাতাল"],
      ["garden", "বাগান"],
      ["avenue", "অ্যাভিনিউ"],
      ["clinic", "ক্লিনিক"],
      ["dentist", "দন্তচিকিৎসক"],
      ["reception", "অভ্যর্থনা"],
      ["appointment", "অ্যাপয়েন্টমেন্ট"],
      ["staff selection", "কর্মী নির্বাচন"],
      ["colleague", "সহকর্মী"],
      ["workshop", "কর্মশালা"],
      ["showroom", "শোরুম"],
      ["information desk", "তথ্য ডেস্ক"],
      ["employer", "নিয়োগকর্তা"],
      ["employment", "কর্মসংস্থান"],
      ["unemployed", "বেকার"],
      ["technical cooperation", "কারিগরি সহযোগিতা"],
      ["team leaders", "দলনেতা"],
      ["stress", "মানসিক চাপ"],
      ["ability", "দক্ষতা"],
      ["vision", "দৃষ্টিভঙ্গি"],
      ["confidence", "আত্মবিশ্বাস"],
      ["employee", "কর্মী"],
      ["internship", "ইন্টার্নশিপ"],
      ["reasonable", "যুক্তিসঙ্গত"],
      ["satisfactory", "সন্তোষজনক"],
      ["dangerous", "বিপজ্জনক"],
      ["safe", "নিরাপদ"],
      ["strongly recommended", "দৃঢ়ভাবে প্রস্তাবিত"],
      ["poor quality", "নিম্নমানের"],
      ["satisfied", "সন্তুষ্ট"],
      ["disappointed", "হতাশ"],
      ["efficient", "দক্ষ"],
      ["luxurious", "বিলাসবহুল"],
      ["colored", "রঙিন"],
      ["spotted", "দাগযুক্ত"],
      ["striped", "ডোরাকাটা"],
      ["expensive", "দামি"],
      ["cheap", "সস্তা"],
    ],
  },
  {
    id: "tourism",
    label: "Tourism",
    emoji: "✈️",
    color: {
      tag: "bg-orange-100 text-orange-700",
      accent: "from-orange-500 to-amber-500",
      light: "bg-orange-50 border-orange-100",
    },
    words: [
      ["tourist-guided tour", "গাইডসহ পর্যটন"],
      ["ticket office", "টিকেট অফিস"],
      ["souvenir", "স্মৃতিচিহ্ন"],
      ["trip", "ভ্রমণ"],
      ["guest", "অতিথি"],
      ["reservation", "সংরক্ষণ"],
      ["view", "দৃশ্য"],
      ["culture", "সংস্কৃতি"],
      ["memorable", "স্মরণীয়"],
      ["single double bedded room", "একক/দ্বৈত বেড রুম"],
      ["picnic", "পিকনিক"],
      ["tourist attraction", "পর্যটন আকর্ষণ"],
      ["hostel", "হোস্টেল"],
      ["suite", "স্যুট"],
      ["aquarium", "জলজ প্রাণিশালা"],
      ["train", "ট্রেন"],
      ["develop", "উন্নয়ন করা"],
      ["collect", "সংগ্রহ করা"],
      ["supervise", "তদারকি করা"],
      ["mark", "চিহ্নিত করা"],
      ["edit", "সম্পাদনা করা"],
      ["revise", "সংশোধন করা"],
      ["exhibit", "প্রদর্শন করা"],
      ["donate", "দান করা"],
      ["surpass", "ছাড়িয়ে যাওয়া"],
      ["register", "নিবন্ধন করা"],
      ["support", "সহায়তা করা"],
      ["hunt", "শিকার করা"],
      ["persuade", "বোঝানো"],
      ["concentrate", "মনোযোগ দেওয়া"],
      ["discuss", "আলোচনা করা"],
      ["suggest", "পরামর্শ দেওয়া"],
      ["arrange", "ব্যবস্থা করা"],
      ["borrow", "ধার করা"],
      ["immigrate", "অভিবাসন করা"],
      ["review", "পর্যালোচনা করা"],
      ["learn", "শেখা"],
      ["touch", "স্পর্শ করা"],
    ],
  },
  {
    id: "adjectives",
    label: "Adjectives",
    emoji: "✨",
    color: {
      tag: "bg-red-100 text-red-700",
      accent: "from-red-500 to-orange-500",
      light: "bg-red-50 border-red-100",
    },
    words: [
      ["energetic", "প্রাণবন্ত"],
      ["social", "সামাজিক"],
      ["ancient", "প্রাচীন"],
      ["necessary", "প্রয়োজনীয়"],
      ["fantastic", "অসাধারণ"],
      ["exciting", "উত্তেজনাপূর্ণ"],
      ["fabulous", "অভূতপূর্ব"],
      ["dull", "নিরস"],
      ["comfortable", "আরামদায়ক"],
      ["convenient", "সুবিধাজনক"],
      ["suitable", "উপযুক্ত"],
      ["affordable", "সাশ্রয়ী"],
      ["voluntary", "স্বেচ্ছামূলক"],
      ["mandatory", "বাধ্যতামূলক"],
      ["compulsory", "আবশ্যিক"],
      ["temporary", "অস্থায়ী"],
      ["permanent", "স্থায়ী"],
      ["immense", "বিশাল"],
      ["vast", "বিস্তৃত"],
      ["salty", "নোনতা"],
      ["extinct", "বিলুপ্ত"],
      ["vulnerable", "ক্ষতিগ্রস্ত হওয়ার আশঙ্কাযুক্ত"],
      ["pessimistic", "হতাশাবাদী"],
      ["optimistic", "আশাবাদী"],
      ["realistic", "বাস্তববাদী"],
      ["practical", "ব্যবহারিক"],
      ["knowledgeable", "জ্ঞানসম্পন্ন"],
      ["flexible", "নমনীয়"],
      ["confident", "আত্মবিশ্বাসী"],
      ["Western", "পশ্চিমা"],
      ["intensive", "নিবিড়"],
      ["tranquil", "শান্ত"],
      ["spectacular", "চমৎকার"],
      ["intact", "অক্ষত"],
      ["various", "বিভিন্ন"],
    ],
  },
  {
    id: "hobbies",
    label: "Hobbies & Activities",
    emoji: "🎯",
    color: {
      tag: "bg-amber-100 text-amber-700",
      accent: "from-amber-500 to-red-500",
      light: "bg-amber-50 border-amber-100",
    },
    words: [
      ["orienteering", "ওরিয়েন্টিয়ারিং"],
      ["caving", "গুহা অন্বেষণ"],
      ["spelunking", "গুহা অন্বেষণ"],
      ["archery", "তীরন্দাজি"],
      ["ice skating", "আইস স্কেটিং"],
      ["scuba-diving", "স্কুবা ডাইভিং"],
      ["snorkeling", "স্নোরকেলিং"],
      ["skateboarding", "স্কেটবোর্ডিং"],
      ["bowls", "বোলস খেলা"],
      ["darts", "ডার্টস খেলা"],
      ["golf", "গলফ"],
      ["billiards", "বিলিয়ার্ড"],
      ["photography", "ফটোগ্রাফি"],
      ["painting", "চিত্রাঙ্কন"],
      ["pottery", "মৃৎশিল্প"],
      ["woodcarving", "কাঠ খোদাই"],
      ["gardening", "বাগান করা"],
      ["stamp collection", "ডাকটিকিট সংগ্রহ"],
      ["embroidery", "সূচিকর্ম"],
      ["climbing", "পর্বতারোহণ"],
      ["chess", "দাবা"],
      ["parachute", "প্যারাশুট"],
    ],
  },
];

const totalWords = categories.reduce((s, c) => s + c.words.length, 0);

// ─────────────────────────────────────────────────────────────────
//  WORD CARD  — bigger text
// ─────────────────────────────────────────────────────────────────

function WordCard({ word, meaning, highlight }) {
  const [flipped, setFlipped] = useState(false);
  const w = word.toLowerCase();
  const h = (highlight || "").toLowerCase();
  const matches = h && (w.includes(h) || meaning.toLowerCase().includes(h));

  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      className={`
        group relative rounded-lg border cursor-pointer select-none
        transition-all duration-200 ease-out overflow-hidden
        ${
          matches && highlight
            ? "ring-2 ring-orange-400 border-orange-300"
            : "border-slate-200 hover:border-orange-300"
        }
        hover:shadow-sm hover:-translate-y-px
        ${
          flipped
            ? "bg-slate-900 border-slate-900"
            : "bg-white hover:bg-orange-50/30"
        }
      `}
      style={{ minHeight: 84 }}>
      <div className="px-4 py-3.5 flex flex-col gap-1 h-full justify-center">
        {!flipped ? (
          <>
            <span className="text-[15px] font-semibold text-slate-900 leading-snug group-hover:text-orange-600 transition-colors">
              {word}
            </span>
            <span className="text-[12px] text-slate-400 group-hover:text-slate-500 transition-colors">
              tap for বাংলা
            </span>
          </>
        ) : (
          <>
            <span className="text-[16px] font-bold text-white leading-snug">
              {meaning}
            </span>
            <span className="text-[12px] text-white/60">{word}</span>
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  CATEGORY ROW  — bigger title + badges
// ─────────────────────────────────────────────────────────────────

function CategoryRow({ cat, search, index }) {
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!search) return cat.words;
    const q = search.toLowerCase();
    return cat.words.filter(
      ([w, m]) => w.toLowerCase().includes(q) || m.toLowerCase().includes(q),
    );
  }, [cat.words, search]);

  const isOpen = search ? true : open;

  if (search && filtered.length === 0) return null;

  return (
    <div
      id={cat.id}
      className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-200
                 hover:border-slate-300 hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left group transition-colors duration-150">
        <div
          className={`w-11 h-11 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${cat.color.icon} border border-transparent group-hover:border-slate-200`}>
          {cat.emoji}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="text-[12px] font-mono text-slate-300 font-semibold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[17px] font-semibold text-slate-900 truncate group-hover:text-slate-700 transition-colors">
              {cat.label}
            </h3>
          </div>
        </div>

        <span
          className={`hidden md:inline-flex items-center px-3 py-1 rounded-md text-[12px] font-semibold ${cat.color.tag} border`}>
          {cat.difficulty || "Core"}
        </span>

        <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-[12px] font-medium">
          {filtered.length} {filtered.length === 1 ? "word" : "words"}
        </span>

        <div
          className={`w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200
          ${
            isOpen
              ? cat.color.chevron
              : "bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-500"
          }`}>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
            <path
              d="M4 6l4 4 4-4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </button>

      {!isOpen && (
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-100 to-transparent" />
      )}

      {isOpen && (
        <div className="px-5 pb-5 pt-1">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2.5">
            {filtered.map(([word, meaning]) => (
              <WordCard
                key={word}
                word={word}
                meaning={meaning}
                highlight={search}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  MAIN PAGE  — bigger header text
// ─────────────────────────────────────────────────────────────────

function VocabularyContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") === "synonyms" ? "synonyms" : "words";

  const [search, setSearch] = useState("");
  // Each tab starts with an empty search
  useEffect(() => setSearch(""), [tab]);

  const changeTab = (t) =>
    router.replace(t === "synonyms" ? `${pathname}?tab=synonyms` : pathname, {
      scroll: false,
    });

  const placeholder =
    tab === "words" ? "Search English or বাংলা…" : "Search words or synonyms…";
  const [activeDifficulty, setActiveDifficulty] = useState("All");

  const difficulties = ["All", "Foundation", "Core", "Advanced"];

  const filteredCategories = useMemo(() => {
    return categories.filter((c) => {
      const matchesDifficulty =
        activeDifficulty === "All" || c.difficulty === activeDifficulty;
      if (!matchesDifficulty) return false;
      if (!search) return true;
      const q = search.toLowerCase();
      return c.words.some(
        ([w, m]) => w.toLowerCase().includes(q) || m.toLowerCase().includes(q),
      );
    });
  }, [search, activeDifficulty]);

  const visibleWords = useMemo(() => {
    return filteredCategories.reduce((s, c) => {
      if (!search) return s + c.words.length;
      const q = search.toLowerCase();
      return (
        s +
        c.words.filter(
          ([w, m]) =>
            w.toLowerCase().includes(q) || m.toLowerCase().includes(q),
        ).length
      );
    }, 0);
  }, [filteredCategories, search]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ═══════════ HEADER ═══════════ */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-6 lg:px-10 py-4">
          <div className="flex items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">V</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900">Vocabulary</h1>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                  {categories.length} CATEGORIES
                </span>
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-200 text-[11px] font-semibold">
                  {totalWords} WORDS
                </span>
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-200 text-[11px] font-semibold">
                  {synonyms.length} SYNONYMS
                </span>
              </div>
              <p className="text-[13px] text-slate-500">
                IELTS vocabulary bank with বাংলা meanings — tap any card to flip
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-4 h-4">
                    <circle cx="9" cy="9" r="6" />
                    <path d="M15 15l-3-3" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder={placeholder}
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

        {tab === "words" && (
          <div className="px-6 lg:px-10 border-t border-slate-100">
            <div className="flex items-center gap-2 py-3 overflow-x-auto">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mr-1 shrink-0">
                Level:
              </span>
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setActiveDifficulty(d)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-all
                    ${
                      activeDifficulty === d
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}>
                  {d}
                </button>
              ))}
              <div className="flex-1" />
              <span className="text-[13px] text-slate-400 shrink-0">
                {visibleWords} of {totalWords} words
              </span>
            </div>
          </div>
        )}
      </header>

      {/* Mobile search */}
      <div className="md:hidden px-4 py-3 bg-white border-b border-slate-200">
        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-orange-300"
        />
      </div>

      {/* ═══════════ CONTENT ═══════════ */}
      <div className="px-6 lg:px-0 py-6 max-w-[1400px] mx-auto">
        {/* Tabs */}
        <div className="mb-5 flex items-center gap-1 border-b border-slate-200">
          {[
            { key: "words", label: "Words", count: totalWords },
            { key: "synonyms", label: "Synonyms", count: synonyms.length },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => changeTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-all -mb-px
                ${
                  tab === t.key
                    ? "border-orange-500 text-slate-900"
                    : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                }`}>
              {t.label}
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold
                  ${tab === t.key ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500"}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {tab === "synonyms" && <SynonymTable search={search.trim()} />}

        {tab === "words" && (
          <>
            {/* Progress strip */}
            <div className="mb-5 flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200">
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" fill="white" className="w-5 h-5">
                    <path d="M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L2.2 7.7l5.4-.8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Your vocabulary bank
                  </p>
                  <p className="text-xs text-slate-500">
                    Tap any category to expand · tap a card to flip বাংলা
                  </p>
                </div>
              </div>
              <div className="flex-1 flex items-center gap-2.5 min-w-0">
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full w-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full" />
                </div>
                <span className="text-xs font-medium text-slate-500 shrink-0">
                  0 / {totalWords} learned
                </span>
              </div>
            </div>

            {/* Category list */}
            <div className="space-y-3">
              {filteredCategories.map((cat) => (
                <CategoryRow
                  key={cat.id}
                  cat={cat}
                  search={search}
                  index={categories.indexOf(cat)}
                />
              ))}
            </div>

            {/* Empty state */}
            {filteredCategories.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-slate-200">
                <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mb-3 text-2xl">
                  🔍
                </div>
                <p className="text-slate-900 font-semibold text-base mb-1">
                  No words found
                </p>
                <p className="text-slate-500 text-sm mb-4">
                  Try searching in English or বাংলা, or change the level
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveDifficulty("All");
                  }}
                  className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">
                  Reset filters
                </button>
              </div>
            )}
          </>
        )}

        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <span>
            Tap-to-flip cards · বাংলা meanings · IELTS topic vocabulary
          </span>
          <span>Band 7+ resources</span>
        </div>
      </div>
    </div>
  );
}

export default function VocabularyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <VocabularyContent />
    </Suspense>
  );
}
