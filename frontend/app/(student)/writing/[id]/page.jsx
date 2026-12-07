"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

// ─────────────────────────────────────────────
//  DATA  (import from a shared data file ideally)
// ─────────────────────────────────────────────

// For now, import from your existing writing index data
// Adjust the path to wherever you actually store task1Topics/task2Topics
import { task1Topics, task2Topics } from "@/data/writingTopics";
import MainWritingPage from "@/components/Test/Writing/MainWritingPage";

const TYPE_CFG = {
  Opinion: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", accent: "from-orange-500 to-amber-500" },
  Discussion: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", accent: "from-red-500 to-rose-500" },
  "Problem/Solution": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", accent: "from-amber-500 to-orange-500" },
  "Cause & Opinion": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", accent: "from-rose-500 to-red-500" },
  "Advantages/Disadvantages": { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", accent: "from-violet-500 to-purple-500" },
  "Line Graph": { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", accent: "from-sky-500 to-blue-500" },
  "Bar Chart": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", accent: "from-emerald-500 to-teal-500" },
  "Pie Chart": { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", accent: "from-teal-500 to-cyan-500" },
  Table: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", accent: "from-indigo-500 to-violet-500" },
  "Process Diagram": { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200", accent: "from-cyan-500 to-sky-500" },
  Map: { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200", accent: "from-lime-500 to-emerald-500" },
};

// ─────────────────────────────────────────────
//  ICONS
// ─────────────────────────────────────────────

const ArrowLeftIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path d="M13 8H3M7 4L3 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <circle cx="8" cy="8" r="6" />
    <path d="M8 4v4l3 2" strokeLinecap="round" />
  </svg>
);

const FileIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-4 h-4">
    <path d="M9 2H4a1 1 0 00-1 1v10a1 1 0 001 1h8a1 1 0 001-1V6z" strokeLinejoin="round" />
    <path d="M9 2v4h4" strokeLinejoin="round" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
    <path d="M4 2l10 6-10 6z" />
  </svg>
);

// ─────────────────────────────────────────────
//  TOPIC DETAIL PAGE
// ─────────────────────────────────────────────

export default function WritingTopicPage() {
  const params = useParams();
  const router = useRouter();
  const [testMounted, setTestMounted] = useState(false);

  const { part, topic } = useMemo(() => {
    const id = params?.id;
    if (!id) return { part: null, topic: null };

    // e.g. "task1-3" → part = 1, no = 3
    const m = String(id).match(/^task(\d)-(\d+)$/);
    if (!m) return { part: null, topic: null };

    const p = Number(m[1]);
    const n = Number(m[2]);
    const list = p === 1 ? task1Topics : task2Topics;
    const t = list.find((x) => x.no === n);

    return { part: p, topic: t || null };
  }, [params?.id]);

  // Not found
  if (!topic) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-xl border border-slate-200 p-8 max-w-md text-center">
          <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-4 text-2xl">
            📄
          </div>
          <h1 className="text-lg font-bold text-slate-900 mb-1">Topic not found</h1>
          <p className="text-sm text-slate-500 mb-5">
            The writing topic you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => router.push("/writing")}
            className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Back to Writing
          </button>
        </div>
      </div>
    );
  }

  const tc = TYPE_CFG[topic.type] ?? TYPE_CFG["Opinion"];
  const isTask2 = part === 2;

  return (
    <>
      <div className="min-h-screen bg-slate-50">
        {/* ═══════════ HEADER ═══════════ */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="px-6 lg:px-10 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <Link
                  href="/writing"
                  className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors shrink-0"
                >
                  <ArrowLeftIcon />
                </Link>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                      TASK {part}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${tc.bg} ${tc.text} ${tc.border}`}
                    >
                      {topic.type}
                    </span>
                  </div>
                  <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate mt-0.5">
                    {topic.title}
                  </h1>
                </div>
              </div>

              {/* Start test CTA */}
              <button
                onClick={() => setTestMounted(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-lg
                           bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold
                           hover:shadow-lg hover:shadow-orange-200 transition-all"
              >
                <PlayIcon />
                Start Timed Test
              </button>
            </div>
          </div>
        </header>

        {/* Mobile start test */}
        <div className="sm:hidden px-6 pt-4">
          <button
            onClick={() => setTestMounted(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg
                       bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold"
          >
            <PlayIcon />
            Start Timed Test
          </button>
        </div>

        {/* ═══════════ CONTENT ═══════════ */}
        <div className="px-6 lg:px-10 py-6 max-w-[900px] mx-auto space-y-5">
          {/* Question card */}
          <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className={`h-1 w-full bg-gradient-to-r ${tc.accent}`} />
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Question
                </span>
                <div className="flex-1 h-px bg-slate-100" />
              </div>
              <p className="text-[15px] text-slate-700 leading-relaxed">
                {topic.question}
              </p>

              {/* Meta row */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-[12px] text-slate-500">
                <span className="flex items-center gap-1.5">
                  <ClockIcon />
                  {isTask2 ? "40 minutes" : "20 minutes"}
                </span>
                <span className="flex items-center gap-1.5">
                  <FileIcon />
                  {isTask2 ? "250+ words" : "150+ words"}
                </span>
              </div>
            </div>
          </section>

          {/* Task 2 idea structure */}
          {isTask2 && topic.ts1 && topic.ts2 && (
            <>
              <section>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Idea Structure
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[topic.ts1, topic.ts2].map((ts, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-5 ${
                        idx === 0
                          ? "bg-red-50/60 border-red-100"
                          : "bg-orange-50/60 border-orange-100"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold text-white ${
                            idx === 0 ? "bg-red-500" : "bg-orange-500"
                          }`}
                        >
                          TS
                        </span>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            idx === 0 ? "text-red-700" : "text-orange-700"
                          }`}
                        >
                          Topic Sentence {idx + 1}
                        </span>
                      </div>

                      {ts.points.map((p, pi) => (
                        <p
                          key={pi}
                          className="text-[14px] font-semibold text-slate-900 mb-2 leading-snug"
                        >
                          {p}
                        </p>
                      ))}

                      <div className="space-y-1.5 mt-3">
                        {ts.examples.map((ex, ei) => (
                          <div key={ei} className="flex items-start gap-2">
                            <span
                              className={`text-[10px] font-bold mt-[3px] shrink-0 ${
                                idx === 0 ? "text-red-400" : "text-orange-400"
                              }`}
                            >
                              EX
                            </span>
                            <p className="text-[13px] text-slate-700 leading-relaxed">
                              {ex}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Lexical resource */}
              {topic.lexical && (
                <section className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 mt-0.5 w-6 h-6 rounded-md bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <svg
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="white"
                        strokeWidth={1.8}
                        className="w-3 h-3"
                      >
                        <path d="M2 4h8M2 7h5" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                        Lexical Resource
                      </p>
                      <p className="text-[13px] text-slate-700 leading-relaxed">
                        {topic.lexical}
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {/* Task 1 note */}
          {!isTask2 && (
            <section className="rounded-xl bg-sky-50 border border-sky-200 px-5 py-4">
              <div className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 w-6 h-6 rounded-md bg-sky-500 flex items-center justify-center text-white text-xs font-bold">
                  i
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-sky-700 mb-1">
                    Task 1 Strategy
                  </p>
                  <p className="text-[13px] text-sky-900 leading-relaxed">
                    Spend ~20 minutes. Write 150+ words in 4 paragraphs:
                    <strong> Introduction</strong> (paraphrase the question),{" "}
                    <strong>Overview</strong> (2–3 key trends),{" "}
                    <strong>Body 1 & 2</strong> (specific data comparisons). Do
                    not include opinions or reasons.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Final CTA */}
          <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white">
            <h2 className="text-lg font-bold mb-1">Ready to practise?</h2>
            <p className="text-sm text-slate-300 mb-4">
              Launch a 60-minute timed test for both Task 1 and Task 2. Your
              answers auto-save as you type.
            </p>
            <button
              onClick={() => setTestMounted(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg
                         bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold
                         hover:shadow-lg hover:shadow-orange-500/30 transition-all"
            >
              <PlayIcon />
              Start Timed Test
            </button>
          </section>

          <div className="pt-4 pb-2 text-center text-[11px] text-slate-400">
            Practice mode · Auto-saved · Timed 60 minutes
          </div>
        </div>
      </div>

      {/* ═══════════ FULL-SCREEN TEST OVERLAY ═══════════ */}
      {testMounted && (
        <div className="fixed inset-0 z-[100] bg-white overflow-hidden">
          <MainWritingPage
            testId={`practice-${topic.no}`}
            WRITING_PART={[
              {
                label: "Task 1",
                subtitle: "Write at least 150 words",
                subtitleFull:
                  "You should spend about 20 minutes on this task. Write at least 150 words.",
                prompt: task1Topics[topic.no - 1]?.question ?? "",
                minWords: 150,
                hasCharts: false,
              },
              {
                label: "Task 2",
                subtitle: "Write at least 250 words",
                subtitleFull:
                  "You should spend about 40 minutes on this task. Write at least 250 words.",
                prompt: topic.question,
                minWords: 250,
                hasCharts: false,
              },
            ]}
            WRITING_PROCESS={null}
            WRITING_CHANGE={null}
            WRITING_BAR={null}
            WRITING_MAP={null}
            WRITING_TABLE_COFFEE={null}
            WRITING_TABLE_TEA={null}
            WRITING_PIE_EMISSIONS={null}
            WRITING_PIE_ENERGY={null}
            WRITING_LINE={null}
          />
          {/* Exit button overlays everything */}
          <button
            onClick={() => setTestMounted(false)}
            className="fixed top-3 right-3 z-[200] px-3 py-1.5 rounded-md bg-white border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            Exit Practice
          </button>
        </div>
      )}
    </>
  );
}