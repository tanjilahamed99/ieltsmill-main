"use client";
import React, { useState, useMemo } from "react";

// ─────────────────────────────────────────────────────────────────
//  GRAMMAR DATA
// ─────────────────────────────────────────────────────────────────

const grammarTopics = [
  {
    id: "tense",
    label: "Tense",
    bangla: "কাল",
    emoji: "⏱️",
    wordCount: "10 Tenses",
    difficulty: "Foundation",
    color: {
      tag: "bg-blue-50 text-blue-700 border-blue-200",
      icon: "bg-blue-50",
      chevron: "bg-blue-50 text-blue-600",
      tip: "bg-blue-50 border-blue-100 text-blue-900",
    },
    intro:
      "বাংলায় tense বোঝার সহজ উপায়: কাজটি কখন হয়েছে তা বোঝায়। IELTS Writing Task 1 ও 2-এ সঠিক tense ব্যবহার band score সরাসরি প্রভাবিত করে।",
    content: { type: "tense" },
  },
  {
    id: "sva",
    label: "Subject–Verb Agreement",
    bangla: "কর্তা-ক্রিয়া মিল",
    emoji: "🔗",
    wordCount: "8 Rules",
    difficulty: "Core",
    color: {
      tag: "bg-violet-50 text-violet-700 border-violet-200",
      icon: "bg-violet-50",
      chevron: "bg-violet-50 text-violet-600",
      tip: "bg-violet-50 border-violet-100 text-violet-900",
    },
    intro:
      "Subject খুঁজে বের করার নিয়ম: Verb-এর আগে প্রশ্ন করুন 'কে?' বা 'কী?'। যে উত্তর আসবে সেটাই Subject। তারপর Subject singular/plural বুঝে verb মেলান।",
    content: { type: "sva" },
  },
  {
    id: "voice",
    label: "Active & Passive Voice",
    bangla: "কর্তৃবাচ্য ও কর্মবাচ্য",
    emoji: "🔄",
    wordCount: "5 Patterns",
    difficulty: "Core",
    color: {
      tag: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: "bg-emerald-50",
      chevron: "bg-emerald-50 text-emerald-600",
      tip: "bg-emerald-50 border-emerald-100 text-emerald-900",
    },
    intro:
      "IELTS Academic Writing-এ passive voice প্রচুর ব্যবহার হয় কারণ এটি formal এবং objective শোনায়। Passive বানানোর সূত্র সহজে মনে রাখুন।",
    content: { type: "voice" },
  },
  {
    id: "articles",
    label: "Articles — a, an, the",
    bangla: "পদান্বয়ী অব্যয়",
    emoji: "📌",
    wordCount: "4 Rules",
    difficulty: "Tricky",
    color: {
      tag: "bg-rose-50 text-rose-700 border-rose-200",
      icon: "bg-rose-50",
      chevron: "bg-rose-50 text-rose-600",
      tip: "bg-rose-50 border-rose-100 text-rose-900",
    },
    intro:
      "বাংলায় article নেই, তাই এটি বাংলাভাষীদের জন্য সবচেয়ে কঠিন ক্ষেত্র। নিচের তিনটি প্রশ্ন মাথায় রাখলেই সহজ হয়।",
    content: { type: "articles" },
  },
  {
    id: "conditionals",
    label: "Conditionals",
    bangla: "শর্তমূলক বাক্য",
    emoji: "🔀",
    wordCount: "5 Types",
    difficulty: "Advanced",
    color: {
      tag: "bg-amber-50 text-amber-700 border-amber-200",
      icon: "bg-amber-50",
      chevron: "bg-amber-50 text-amber-600",
      tip: "bg-amber-50 border-amber-100 text-amber-900",
    },
    intro:
      "IELTS Writing Task 2 ও Speaking Part 3-এ conditionals ব্যবহার করলে sophisticated language দেখানো যায়। এটি Grammatical Range-এর প্রমাণ।",
    content: { type: "conditionals" },
  },
  {
    id: "modals",
    label: "Modal Verbs",
    bangla: "সহায়ক ক্রিয়া",
    emoji: "💬",
    wordCount: "9 Modals",
    difficulty: "Core",
    color: {
      tag: "bg-sky-50 text-sky-700 border-sky-200",
      icon: "bg-sky-50",
      chevron: "bg-sky-50 text-sky-600",
      tip: "bg-sky-50 border-sky-100 text-sky-900",
    },
    intro:
      "Modal verb-এর পরে সবসময় base form (V¹) আসে। Modal-এর সাথে কখনো -s/-es বা -ed যোগ হয় না। IELTS Writing-এ modal দিয়ে opinion express করা যায়।",
    content: { type: "modals" },
  },
  {
    id: "relative",
    label: "Relative Clauses",
    bangla: "সম্বন্ধসূচক উপবাক্য",
    emoji: "🔎",
    wordCount: "2 Types",
    difficulty: "Advanced",
    color: {
      tag: "bg-teal-50 text-teal-700 border-teal-200",
      icon: "bg-teal-50",
      chevron: "bg-teal-50 text-teal-600",
      tip: "bg-teal-50 border-teal-100 text-teal-900",
    },
    intro:
      "Complex sentence লেখার সবচেয়ে কার্যকর উপায় হলো relative clause। IELTS Writing-এ এটি Grammatical Range-এর প্রমাণ দেয়।",
    content: { type: "relative" },
  },
  {
    id: "reported",
    label: "Reported Speech",
    bangla: "পরোক্ষ উক্তি",
    emoji: "📢",
    wordCount: "Backshift",
    difficulty: "Core",
    color: {
      tag: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: "bg-indigo-50",
      chevron: "bg-indigo-50 text-indigo-600",
      tip: "bg-indigo-50 border-indigo-100 text-indigo-900",
    },
    intro:
      "IELTS Listening-এ reported speech note করতে হয়। Speaking Part 2-এ কাউকে quote করতে এই backshift rules ব্যবহার হয়।",
    content: { type: "reported" },
  },
];

// ─────────────────────────────────────────────────────────────────
//  CONTENT DATA
// ─────────────────────────────────────────────────────────────────

const tenseData = [
  { tense: "Simple Present", formula: "S + V(s/es)", signals: "always, usually, every day", example: "She writes reports daily." },
  { tense: "Present Continuous", formula: "S + am/is/are + V-ing", signals: "now, currently, at the moment", example: "The graph is showing a rise." },
  { tense: "Present Perfect", formula: "S + have/has + V³", signals: "since, for, already, yet, just", example: "Prices have increased since 2010." },
  { tense: "Present Perfect Cont.", formula: "S + have/has been + V-ing", signals: "for, since, how long", example: "She has been studying for 3 hours." },
  { tense: "Simple Past", formula: "S + V² / V-ed", signals: "yesterday, last year, ago, in 2005", example: "The population rose sharply in 1990." },
  { tense: "Past Continuous", formula: "S + was/were + V-ing", signals: "while, when, at that time", example: "They were discussing the issue." },
  { tense: "Past Perfect", formula: "S + had + V³", signals: "before, after, already, by the time", example: "She had finished before he arrived." },
  { tense: "Simple Future", formula: "S + will/shall + V¹", signals: "tomorrow, next year, soon", example: "The trend will continue next decade." },
  { tense: "Future Continuous", formula: "S + will be + V-ing", signals: "at this time tomorrow, next week", example: "They will be working on it tomorrow." },
  { tense: "Future Perfect", formula: "S + will have + V³", signals: "by + future time", example: "By 2030, it will have risen further." },
];

const svaRules = [
  { title: "Basic Singular Rule", bangla: "একক বিষয় → একক verb", formula: "She/He/It + V(s/es)", correct: "She writes well. / The student attends class.", wrong: "She write well. / The student attend class." },
  { title: "Plural Subject", bangla: "বহুবচন বিষয় → বহুবচন verb", formula: "They/Students + V (no -s)", correct: "They write reports. / Students study hard.", wrong: "They writes reports. / Students studies hard." },
  { title: "Collective Nouns", bangla: "দলবাচক বিশেষ্য → সাধারণত একক", formula: "team / group / committee + is / was", correct: "The team is ready. / The committee has decided.", wrong: "The team are ready. (informal only)" },
  { title: "There is / There are", bangla: "There-এর পরের noun দেখে verb ঠিক করুন", formula: "There is + singular | There are + plural", correct: "There is a problem. / There are many issues.", wrong: "There is many issues. / There are a problem." },
  { title: "Intervening Phrase", bangla: "মাঝের phrase উপেক্ষা করুন", formula: "S + [of the / with the...] + V (match to S)", correct: "The quality of the reports is poor. / One of the students is absent.", wrong: "The quality of the reports are poor. / One of the students are absent." },
  { title: "Either...or / Neither...nor", bangla: "কাছের subject অনুযায়ী verb", formula: "Neither X nor Y + V (match Y)", correct: "Neither the teacher nor the students are ready.", wrong: "Neither the students nor the teacher are ready." },
  { title: "Indefinite Pronouns", bangla: "everyone, each, no one → সবসময় একক", formula: "everyone / each / nobody + is / has / does", correct: "Everyone has a role. / Each student is responsible.", wrong: "Everyone have a role. / Each students are responsible." },
  { title: "Uncountable Nouns", bangla: "information, advice, news → সবসময় একক", formula: "Uncountable noun + is / was (never are/were)", correct: "The information is useful. / His advice was helpful.", wrong: "The information are useful. / His advice were helpful." },
];

const voiceData = [
  { tense: "Simple Present", active: "write(s)", passive: "am/is/are + written" },
  { tense: "Simple Past", active: "wrote", passive: "was/were + written" },
  { tense: "Present Perfect", active: "have/has written", passive: "have/has been + written" },
  { tense: "Simple Future", active: "will write", passive: "will be + written" },
  { tense: "Modal", active: "can/must write", passive: "can/must be + written" },
];

const articlesData = [
  { article: "a", use: "First mention of a singular countable noun", example: "She wrote a report.", bangla: "প্রথমবার উল্লেখ" },
  { article: "an", use: "Before a vowel sound (not vowel letter)", example: "an hour / an MBA / a university", bangla: "স্বরধ্বনির আগে" },
  { article: "the", use: "Specific / unique / previously mentioned noun", example: "The report was published in 2020.", bangla: "নির্দিষ্ট বস্তু" },
  { article: "Ø (zero)", use: "Plural general, uncountable general, proper nouns", example: "Water is essential. / Countries trade goods.", bangla: "সাধারণ অর্থে" },
];

const conditionalsData = [
  { type: "Zero", ifClause: "If + Simple Present", mainClause: "Simple Present", meaning: "Always true facts", example: "If water boils, it evaporates." },
  { type: "1st (Real)", ifClause: "If + Simple Present", mainClause: "will + V¹", meaning: "Likely future", example: "If you study, you will pass." },
  { type: "2nd (Unreal)", ifClause: "If + Simple Past", mainClause: "would + V¹", meaning: "Imaginary present/future", example: "If I were rich, I would travel." },
  { type: "3rd (Past unreal)", ifClause: "If + Past Perfect", mainClause: "would have + V³", meaning: "Impossible past", example: "If she had studied, she would have passed." },
  { type: "Mixed", ifClause: "If + Past Perfect", mainClause: "would + V¹", meaning: "Past cause, present result", example: "If I had slept, I wouldn't be tired now." },
];

const modalsData = [
  { modal: "must", bangla: "বাধ্যবাধকতা / নিশ্চিত অনুমান", strength: "100%", example: "Governments must invest in education." },
  { modal: "should", bangla: "পরামর্শ / প্রত্যাশা", strength: "90%", example: "Students should manage their time." },
  { modal: "will", bangla: "ভবিষ্যৎ / ইচ্ছা", strength: "90%", example: "This will have a positive impact." },
  { modal: "can", bangla: "সক্ষমতা / সম্ভাবনা", strength: "70%", example: "Technology can solve many problems." },
  { modal: "could", bangla: "অতীত সক্ষমতা / ভদ্র অনুরোধ", strength: "50%", example: "This could have a negative impact." },
  { modal: "would", bangla: "শর্তযুক্ত / অতীত অভ্যাস", strength: "50%", example: "I would argue that education is key." },
  { modal: "may", bangla: "আনুষ্ঠানিক সম্ভাবনা", strength: "40%", example: "The trend may continue next year." },
  { modal: "might", bangla: "অনিশ্চিত সম্ভাবনা", strength: "30%", example: "This might affect the result." },
  { modal: "need not", bangla: "প্রয়োজন নেই", strength: "—", example: "You needn't worry about minor errors." },
];

const reportedData = [
  { direct: "Simple Present", reported: "Simple Past", directEx: '"I am tired," she said.', reportedEx: "She said she was tired." },
  { direct: "Present Continuous", reported: "Past Continuous", directEx: '"I am studying," he said.', reportedEx: "He said he was studying." },
  { direct: "Present Perfect", reported: "Past Perfect", directEx: '"I have finished," she said.', reportedEx: "She said she had finished." },
  { direct: "Simple Past", reported: "Past Perfect", directEx: '"I went there," he said.', reportedEx: "He said he had gone there." },
  { direct: "will → ", reported: "would", directEx: '"I will help," she said.', reportedEx: "She said she would help." },
  { direct: "can → ", reported: "could", directEx: '"I can do it," he said.', reportedEx: "He said he could do it." },
  { direct: "today → ", reported: "that day", directEx: '"I am busy today."', reportedEx: "She said she was busy that day." },
  { direct: "tomorrow → ", reported: "the next day", directEx: '"I will call tomorrow."', reportedEx: "He said he would call the next day." },
];

// ─────────────────────────────────────────────────────────────────
//  REUSABLE TABLE COMPONENT
// ─────────────────────────────────────────────────────────────────

function GrammarTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {headers.map((h) => (
              <th
                key={h}
                className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white">
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-3 text-slate-700 align-top text-[13px] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: cell }}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  EXAMPLE PAIR
// ─────────────────────────────────────────────────────────────────

function ExamplePair({ correct, wrong }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg px-4 py-3">
        <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
          <span className="text-emerald-500 text-sm">✓</span> Correct
        </p>
        <p className="text-[13px] text-slate-700 leading-relaxed whitespace-pre-line">{correct}</p>
      </div>
      <div className="bg-rose-50/70 border border-rose-200 rounded-lg px-4 py-3">
        <p className="text-[11px] font-semibold text-rose-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
          <span className="text-rose-500 text-sm">✗</span> Avoid
        </p>
        <p className="text-[13px] text-slate-700 leading-relaxed whitespace-pre-line">{wrong}</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  FORMULA BOX
// ─────────────────────────────────────────────────────────────────

function FormulaBox({ label, formula }) {
  return (
    <div className="bg-slate-900 rounded-lg px-4 py-3 mb-3 border border-slate-800">
      {label && (
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
          {label}
        </p>
      )}
      <p className="text-[13px] font-mono text-cyan-300 leading-relaxed">{formula}</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  TIP BOX
// ─────────────────────────────────────────────────────────────────

function TipBox({ color, label, children }) {
  return (
    <div className={`rounded-lg px-4 py-3 border mt-3 ${color}`}>
      <p className="text-xs font-semibold mb-1">{label}</p>
      <p className="text-[13px] leading-relaxed">{children}</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  SVA RULE CARD
// ─────────────────────────────────────────────────────────────────

function SVASection({ intro }) {
  const [active, setActive] = useState(null);
  const rule = active !== null ? svaRules[active] : null;

  return (
    <div>
      <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{intro}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 mb-4">
        {svaRules.map((r, i) => (
          <div
            key={i}
            onClick={() => setActive(active === i ? null : i)}
            className={`
              rounded-lg border cursor-pointer select-none transition-all duration-150 p-3
              ${active === i
                ? "bg-violet-600 border-violet-600 shadow-sm shadow-violet-200"
                : "bg-white border-slate-200 hover:border-violet-300 hover:shadow-sm"
              }
            `}>
            <p className={`text-[11px] font-semibold mb-1 ${active === i ? "text-violet-200" : "text-slate-400"}`}>
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className={`text-[13px] font-semibold leading-tight ${active === i ? "text-white" : "text-slate-800"}`}>
              {r.title}
            </p>
          </div>
        ))}
      </div>
      {rule && (
        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50">
          <h4 className="text-sm font-semibold text-slate-900 mb-2.5">{rule.title}</h4>
          <FormulaBox label="Formula" formula={rule.formula} />
          <ExamplePair correct={rule.correct} wrong={rule.wrong} />
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  TOPIC CONTENT RENDERER
// ─────────────────────────────────────────────────────────────────

function TopicContent({ topic }) {
  const c = topic.content;
  const tc = topic.color;

  if (c.type === "tense") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <GrammarTable
          headers={["Tense", "Formula", "Signal Words", "Example"]}
          rows={tenseData.map((r) => [
            `<strong class="text-slate-900">${r.tense}</strong>`,
            `<code class="text-blue-600 text-xs font-medium">${r.formula}</code>`,
            `<span class="text-slate-500">${r.signals}</span>`,
            `<em class="text-slate-600 not-italic">${r.example}</em>`,
          ])}
        />
        <TipBox color={tc.tip} label="⚡ IELTS Task 1 Strategy">
          Historical data → <strong>Simple Past</strong> · Recent trend →{" "}
          <strong>Present Perfect</strong> · Projection →{" "}
          <strong>Simple Future</strong>. Getting these three right lifts your
          Grammatical Range score.
        </TipBox>
      </div>
    );
  }

  if (c.type === "sva") {
    return <SVASection intro={topic.intro} />;
  }

  if (c.type === "voice") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <FormulaBox
          label="Active → Passive"
          formula="Object + be (correct tense) + V³ + (by + Subject)"
        />
        <ExamplePair
          correct={`Active: Scientists discovered a new vaccine.\nPassive: A new vaccine was discovered by scientists.`}
          wrong={`A new vaccine was discover by scientists.\nA new vaccine discovered by scientists.`}
        />
        <div className="mt-4">
          <GrammarTable
            headers={["Tense", "Active", "Passive Formula"]}
            rows={voiceData.map((r) => [
              `<strong class="text-slate-900">${r.tense}</strong>`,
              `<span class="text-slate-600">${r.active}</span>`,
              `<code class="text-emerald-600 text-xs font-medium">${r.passive}</code>`,
            ])}
          />
        </div>
        <TipBox color={tc.tip} label="📝 Writing Tip">
          Mix active ("The chart shows…") with passive ("It can be seen that…").
          For Task 2 opinions: "It is argued that…" sounds more academic than
          "I think…".
        </TipBox>
      </div>
    );
  }

  if (c.type === "articles") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
          {articlesData.map((a) => (
            <div key={a.article} className="border border-slate-200 rounded-lg p-3 bg-white">
              <p className="text-2xl font-bold text-rose-500 mb-1.5 leading-none">
                {a.article}
              </p>
              <p className="text-[11px] text-slate-500 leading-snug mb-1.5">{a.bangla}</p>
              <p className="text-[12px] text-slate-600 leading-snug mb-2">{a.use}</p>
              <p className="text-[11px] italic text-slate-500 bg-slate-50 rounded px-2 py-1">
                {a.example}
              </p>
            </div>
          ))}
        </div>
        <ExamplePair
          correct={`The graph shows a significant rise. The rise occurred in 2010.\n"an" hour / "an" MBA / "a" university`}
          wrong={`The information are useful. (should be "is")\nShe went to the school. (general → zero article)`}
        />
        <TipBox color={tc.tip} label="🔑 The 3-Question Test">
          Ask yourself: <strong>Which one?</strong> Specific → "the".{" "}
          <strong>First mention?</strong> → "a/an". <strong>General idea?</strong>{" "}
          → no article.
        </TipBox>
      </div>
    );
  }

  if (c.type === "conditionals") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <GrammarTable
          headers={["Type", "If-clause", "Main clause", "Meaning", "Example"]}
          rows={conditionalsData.map((r) => [
            `<strong class="text-slate-900">${r.type}</strong>`,
            `<code class="text-amber-600 text-xs font-medium">${r.ifClause}</code>`,
            `<code class="text-amber-600 text-xs font-medium">${r.mainClause}</code>`,
            `<span class="text-slate-500">${r.meaning}</span>`,
            `<em class="text-slate-600 not-italic">${r.example}</em>`,
          ])}
        />
        <TipBox color={tc.tip} label="🔑 Critical Rule">
          2nd Conditional uses <strong>"If I were"</strong> (not "was") — this
          formal subjunctive rule is tested in IELTS Writing.
        </TipBox>
      </div>
    );
  }

  if (c.type === "modals") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <FormulaBox
          label="Universal Formula"
          formula="Subject + Modal + V¹ (base form) — no 'mights', 'cans', or 'musted'"
        />
        <GrammarTable
          headers={["Modal", "Meaning", "Certainty", "IELTS Example"]}
          rows={modalsData.map((r) => [
            `<strong class="text-sky-600">${r.modal}</strong>`,
            `<span class="text-slate-600">${r.bangla}</span>`,
            `<span class="text-slate-400 font-mono text-xs">${r.strength}</span>`,
            `<em class="text-slate-600 not-italic">${r.example}</em>`,
          ])}
        />
        <TipBox color={tc.tip} label="📝 Writing Tip">
          In Task 2 opinions use: "I would argue…" (formal) or "It could be
          argued…" (impersonal) — signals sophisticated grammatical range.
        </TipBox>
      </div>
    );
  }

  if (c.type === "relative") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4">
          {[
            { word: "who", use: "person" },
            { word: "which", use: "thing" },
            { word: "that", use: "person/thing" },
            { word: "whose", use: "possession" },
            { word: "where", use: "place" },
          ].map((w) => (
            <div key={w.word} className="border border-slate-200 rounded-lg p-2.5 text-center bg-white">
              <p className="text-base font-bold text-teal-600 mb-1">{w.word}</p>
              <p className="text-[11px] text-slate-500 leading-snug">{w.use}</p>
            </div>
          ))}
        </div>
        <GrammarTable
          headers={["Type", "Commas?", "Can use 'that'?", "Example"]}
          rows={[
            [
              `<strong class="text-slate-900">Defining</strong>`,
              "No",
              "Yes",
              `<em class="not-italic text-slate-600">The student who studies hard succeeds.</em>`,
            ],
            [
              `<strong class="text-slate-900">Non-defining</strong>`,
              "Yes",
              "No — who/which only",
              `<em class="not-italic text-slate-600">The report, which was published in 2020, is key.</em>`,
            ],
          ]}
        />
        <ExamplePair
          correct={`The country that invested most grew fastest.\nLondon, which is the capital, is crowded.`}
          wrong={`London, that is the capital, is crowded. (non-defining can't use "that")\nThe student which studies hard… ("which" is for things)`}
        />
      </div>
    );
  }

  if (c.type === "reported") {
    return (
      <div>
        <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{topic.intro}</p>
        <GrammarTable
          headers={["Direct", "Reported", "Direct Example", "Reported Example"]}
          rows={reportedData.map((r) => [
            `<strong class="text-slate-900">${r.direct}</strong>`,
            `<code class="text-indigo-600 text-xs font-medium">${r.reported}</code>`,
            `<em class="text-slate-500 text-xs">${r.directEx}</em>`,
            `<em class="text-slate-700 text-xs">${r.reportedEx}</em>`,
          ])}
        />
        <TipBox color={tc.tip} label="📢 Reporting Verbs">
          <strong>said · told · explained · claimed · argued · suggested · admitted · denied</strong>{" "}
          — use "told" not "said to" when there's an object.
        </TipBox>
      </div>
    );
  }

  return null;
}

// ─────────────────────────────────────────────────────────────────
//  TOPIC ROW
// ─────────────────────────────────────────────────────────────────

function TopicRow({ topic, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      id={topic.id}
      className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-200
                 hover:border-slate-300 hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left group transition-colors duration-150">
        {/* Icon */}
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${topic.color.icon} border border-transparent group-hover:border-slate-200`}>
          {topic.emoji}
        </div>

        {/* Index + Title */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-mono text-slate-300 font-semibold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[15px] font-semibold text-slate-900 truncate group-hover:text-slate-700 transition-colors">
              {topic.label}
            </h3>
            <span className="text-[13px] text-slate-400 truncate hidden sm:inline">
              {topic.bangla}
            </span>
          </div>
        </div>

        {/* Difficulty badge */}
        <span
          className={`hidden md:inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${topic.color.tag} border`}>
          {topic.difficulty}
        </span>

        {/* Count badge */}
        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">
          {topic.wordCount}
        </span>

        {/* Chevron */}
        <div
          className={`w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200
          ${open ? topic.color.chevron : "bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-500"}`}>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
            <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {!open && (
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-100 to-transparent" />
      )}

      {open && (
        <div className="px-5 pb-5 pt-1">
          <TopicContent topic={topic} />
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
//  MAIN PAGE
// ─────────────────────────────────────────────────────────────────

export default function GrammarPage() {
  const [search, setSearch] = useState("");
  const [activeDifficulty, setActiveDifficulty] = useState("All");

  const difficulties = ["All", "Foundation", "Core", "Tricky", "Advanced"];

  const filtered = useMemo(() => {
    return grammarTopics.filter((t) => {
      const matchesSearch =
        !search ||
        t.label.toLowerCase().includes(search.toLowerCase()) ||
        t.bangla.toLowerCase().includes(search.toLowerCase()) ||
        t.intro.toLowerCase().includes(search.toLowerCase());
      const matchesDifficulty =
        activeDifficulty === "All" || t.difficulty === activeDifficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [search, activeDifficulty]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ═══════════ HEADER ═══════════ */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-6 lg:px-10 py-4">
          <div className="flex items-center justify-between gap-6">
            {/* Title block */}
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">G</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900">Grammar</h1>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                  {grammarTopics.length} TOPICS
                </span>
              </div>
              <p className="text-[13px] text-slate-500">
                Master IELTS grammar with formulas, tables &amp; বাংলা tips
              </p>
            </div>

            {/* Search */}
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
                  placeholder="Search grammar topics…"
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

        {/* Filter row */}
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
                  ${activeDifficulty === d
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}>
                {d}
              </button>
            ))}
            <div className="flex-1" />
            <span className="text-[13px] text-slate-400 shrink-0">
              {filtered.length} of {grammarTopics.length}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile search */}
      <div className="md:hidden px-4 py-3 bg-white border-b border-slate-200">
        <input
          type="text"
          placeholder="Search grammar topics…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-orange-300"
        />
      </div>

      {/* ═══════════ CONTENT ═══════════ */}
      <div className="px-6 lg:px-0 py-6 max-w-[1400px] mx-auto">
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
                Your grammar journey
              </p>
              <p className="text-xs text-slate-500">
                Tap any topic to expand formulas &amp; examples
              </p>
            </div>
          </div>
          <div className="flex-1 flex items-center gap-2.5 min-w-0">
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full" />
            </div>
            <span className="text-xs font-medium text-slate-500 shrink-0">
              0 / {grammarTopics.length} mastered
            </span>
          </div>
        </div>

        {/* Topic list */}
        <div className="space-y-3">
          {filtered.map((topic) => (
            <TopicRow
              key={topic.id}
              topic={topic}
              index={grammarTopics.indexOf(topic)}
            />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-slate-200">
            <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mb-3 text-2xl">
              🔍
            </div>
            <p className="text-slate-900 font-semibold text-base mb-1">
              No topics found
            </p>
            <p className="text-slate-500 text-sm mb-4">
              Try a different topic name or level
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

        {/* Footer note */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <span>Formulas · Tables · বাংলা explanations · IELTS strategies</span>
          <span>Band 7+ resources</span>
        </div>
      </div>
    </div>
  );
}