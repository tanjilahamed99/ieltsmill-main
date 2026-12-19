"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
  FileText,
  ChevronDown,
  PlayCircle,
  Lightbulb,
} from "lucide-react";
import { writingById, getMyWritingAttempts } from "@/action/test";
import MainWritingPage from "@/components/Test/Writing/MainWritingPage";
import { getIdeaBankByTopic } from "@/data/writingTopics";

function countWords(text) {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
}

// "task1-5" → { part: 1, testNumber: 5 }
function parseSlug(slug) {
  const m = /^task([12])-(\d+)$/.exec(String(slug ?? ""));
  return m ? { part: Number(m[1]), testNumber: Number(m[2]) } : null;
}

function getChartProps(part) {
  const arr = part?.charts ?? [];
  const props = {
    WRITING_PROCESS: null, WRITING_CHANGE: null, WRITING_BAR: null,
    WRITING_MAP: null, WRITING_TABLE_COFFEE: null, WRITING_TABLE_TEA: null,
    WRITING_PIE_EMISSIONS: null, WRITING_PIE_ENERGY: null, WRITING_LINE: null,
  };
  for (const c of arr) {
    if (c.kind === "process") props.WRITING_PROCESS = c;
    else if (c.kind === "change_table") props.WRITING_CHANGE = c;
    else if (c.kind === "bar") props.WRITING_BAR = c;
    else if (c.kind === "map") props.WRITING_MAP = c;
    else if (c.kind === "table") {
      if (!props.WRITING_TABLE_COFFEE) props.WRITING_TABLE_COFFEE = c;
      else props.WRITING_TABLE_TEA = c;
    } else if (c.kind === "pie") {
      if (!props.WRITING_PIE_ENERGY) props.WRITING_PIE_ENERGY = c;
      else props.WRITING_PIE_EMISSIONS = c;
    } else if (c.kind === "line") props.WRITING_LINE = c;
  }
  return props;
}

export default function WritingTestPage() {
  const { id } = useParams();

  const [test, setTest] = useState(null);
  const [myAttempt, setMyAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isTestMode, setIsTestMode] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!id) return;

      const slug = parseSlug(id);
      if (!slug) {
        setError("This writing test isn't available.");
        setLoading(false);
        return;
      }

      try {
        const res = await writingById(slug);
        if (cancelled) return;

        const doc = res?.data?.data;
        if (!doc) {
          setError("This writing test isn't available.");
          return;
        }

        setTest({
          testNumber: doc.testNumber,
          partNumber: slug.part,
          title: doc.title,
          type: doc.type,
          topic: doc.topic, 
          parts: [doc],
        });

        try {
          const attRes = await getMyWritingAttempts();
          if (cancelled) return;
          const list = attRes?.data?.data ?? [];
          // newest first; match this exact task ("task2-5")
          const mine = list.find((a) => a.refKey === id);
          setMyAttempt(mine ?? null);
        } catch {}
      } catch (err) {
        if (cancelled) return;
        const status = err?.response?.status;
        if (status === 403) setError("Your account is not approved yet.");
        else if (status === 401) setError("Please log in to continue.");
        else if (status === 404) setError("This writing test isn't available.");
        else setError(err?.response?.data?.message ?? "Failed to load the test.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-paper"><Loader2 className="h-6 w-6 animate-spin text-muted" /></div>;
  if (error || !test) return <div className="p-10 text-center">{error}</div>;

  const isMarked = myAttempt?.reviewStatus === "marked";
  const isPending = !!myAttempt && !isMarked;

  // ────────────────────────────────────────────────────────────
  // FULL-SCREEN TEST MODE
  // ────────────────────────────────────────────────────────────
  if (isTestMode) {
    const singlePart = test.parts[0];
    const chartProps = getChartProps(singlePart);
    
    // Look up ideas based on test.topic
    const matchedIdeas = test.partNumber === 2 ? getIdeaBankByTopic(test.topic) : null;

    return (
      <div className="fixed inset-0 z-[9999] bg-white overflow-hidden flex flex-col">
        <MainWritingPage
          testId={test.testNumber}
          singlePart={true}
          hideTopBar={true}
          recordMeta={{ slug: id, title: test.title, taskNumber: test.partNumber, prompt: singlePart.prompt }}
          onExit={() => setIsTestMode(false)}
          WRITING_PART={[
            {
              label: singlePart.label ?? `Task ${test.partNumber}`,
              subtitle: singlePart.subtitle ?? `Spend ~${test.partNumber === 2 ? 40 : 20} min. Write at least ${singlePart.minWords ?? 150} words.`,
              subtitleFull: singlePart.subtitleFull ?? `You should spend about ${test.partNumber === 2 ? 40 : 20} minutes on this task. Write at least ${singlePart.minWords ?? 150} words.`,
              prompt: singlePart.prompt ?? "",
              minWords: singlePart.minWords ?? (test.partNumber === 2 ? 250 : 150),
              hasCharts: !!singlePart.hasCharts,
              charts: singlePart.charts ?? [],
              ideas: matchedIdeas, 
            },
          ]}
          {...chartProps}
        />
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────
  // REVIEW SCREEN
  // ────────────────────────────────────────────────────────────
  if (myAttempt) {
    return (
      <div className="min-h-screen bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:px-8">
          <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Back to writing tests
          </Link>

          <h1 className="mt-6 font-display text-2xl text-ink sm:text-3xl">{test.title}</h1>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
            WT-{test.testNumber} · Part {test.partNumber}
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-paper-raised">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              {isMarked ? <CheckCircle2 className="h-5 w-5 shrink-0 text-sage" /> : <Clock className="h-5 w-5 shrink-0 text-gold" />}
              <div className="flex-1">
                <p className="font-display text-base text-ink">{isMarked ? "Marked by teacher" : "Awaiting review"}</p>
                <p className="mt-0.5 font-sans text-xs text-muted">
                  Submitted {new Date(myAttempt.submittedAt).toLocaleString()}
                </p>
              </div>
              {isMarked && myAttempt.overallBand != null && (
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Overall</p>
                  <p className="font-display text-2xl font-bold text-indigo-deep">{myAttempt.overallBand}</p>
                </div>
              )}
            </div>

            {isMarked && myAttempt.overallBand != null && (
              <div className="border-b border-line px-5 py-4">
                <div className="flex items-center gap-3 rounded-xl border border-sage-soft bg-sage-soft/40 p-4">
                  <Trophy className="h-6 w-6 shrink-0 text-sage" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-sage/80">Overall band score</p>
                    <p className="font-display text-2xl font-bold text-sage">{myAttempt.overallBand}</p>
                  </div>
                </div>
              </div>
            )}

            {isPending && (
              <div className="border-b border-line px-5 py-4">
                <p className="font-sans text-[13px] leading-relaxed text-muted">
                  Your answers are saved and waiting to be reviewed. You will see your band score and feedback on this page once a teacher marks them.
                </p>
              </div>
            )}

            {isMarked && myAttempt.generalFeedback && (
              <div className="border-b border-line bg-indigo-deep/5 px-5 py-4">
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-deep">Teacher's overall feedback</p>
                <p className="mt-2 whitespace-pre-line font-sans text-[13.5px] leading-relaxed text-ink">{myAttempt.generalFeedback}</p>
              </div>
            )}
          </div>

          <div className="mt-8 space-y-6">
            {test.parts?.map((part, i) => {
              const stored = myAttempt.answers?.find((a) => a.partIndex === i);
              const answerText = stored?.answer ?? myAttempt.writingTaskResults?.[i]?.responseText ?? "";
              const wordCount = countWords(answerText);
              const minWords = part.minWords ?? 150;
              const r = myAttempt.writingTaskResults?.[i];
              const mark =
                isMarked && r
                  ? {
                      overallBand: r.bandScore,
                      TA: { band: r.taskAchievement },
                      CC: { band: r.coherenceCohesion },
                      LR: { band: r.lexicalResource },
                      GRA: { band: r.grammaticalRange },
                      feedback: r.feedback,
                    }
                  : null;

              return (
                <div key={i} className="overflow-hidden rounded-2xl border border-line bg-paper-raised">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-deep/10 font-mono text-xs font-semibold text-indigo-deep">{test.partNumber}</span>
                      <span className="font-display text-base text-ink">{part.label}</span>
                      <span className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${wordCount >= minWords ? "bg-sage-soft text-sage" : "bg-gold-soft/40 text-gold"}`}>
                        {wordCount} / {minWords} words
                      </span>
                    </div>
                    {mark?.overallBand != null && (
                      <span className="rounded-full bg-indigo-deep/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-deep">Band {mark.overallBand}</span>
                    )}
                  </div>

                  <div className="grid gap-0 lg:grid-cols-[1fr_320px]">
                    <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
                      <details className="group mb-3 rounded-lg border border-line bg-paper px-3 py-2">
                        <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-muted">
                          <span className="inline-flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" />Show prompt</span>
                          <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="mt-2 whitespace-pre-line font-sans text-[12.5px] leading-relaxed text-ink-soft">{part.prompt}</p>
                      </details>

                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">Your answer</p>
                      <div className="rounded-lg border border-line bg-paper p-4">
                        {answerText.trim() ? (
                          <p className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-ink">{answerText}</p>
                        ) : (
                          <p className="italic font-sans text-[13px] text-muted">No answer submitted for this part.</p>
                        )}
                      </div>
                    </div>

                    <div className="bg-paper p-5">
                      {mark ? (
                        <>
                          <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted">Criteria</p>
                          <div className="grid grid-cols-2 gap-2">
                            {["TA", "CC", "LR", "GRA"].map((c) => (
                              <div key={c} className="rounded border border-line bg-paper-raised p-2 text-center">
                                <p className="font-mono text-[10px] uppercase text-muted">{c}</p>
                                <p className="mt-0.5 font-display text-lg text-ink">{mark[c]?.band ?? "—"}</p>
                              </div>
                            ))}
                          </div>

                          {["TA", "CC", "LR", "GRA"].some((c) => mark[c]?.comment) && (
                            <div className="mt-4 space-y-2">
                              {["TA", "CC", "LR", "GRA"].map((c) => mark[c]?.comment ? (
                                <p key={c} className="font-sans text-[12px] leading-relaxed text-ink-soft">
                                  <span className="font-mono text-[10px] uppercase text-muted">{c}:</span> {mark[c].comment}
                                </p>
                              ) : null)}
                            </div>
                          )}

                          {mark.feedback && (
                            <div className="mt-4 rounded-lg border border-line bg-paper-raised p-3">
                              <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted">Feedback</p>
                              <p className="whitespace-pre-line font-sans text-[12.5px] leading-relaxed text-ink">{mark.feedback}</p>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-6 text-center">
                          <Clock className="h-6 w-6 text-muted/60" />
                          <p className="mt-2 font-sans text-[12px] text-muted">Not marked yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <button onClick={() => setIsTestMode(true)} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-paper-raised px-5 py-2.5 font-sans text-sm font-medium text-ink transition hover:border-indigo-deep/40 hover:text-indigo-deep">
              <Sparkles className="h-4 w-4" /> Take this test again
            </button>
            <Link href="/writing" className="inline-flex items-center justify-center gap-1.5 rounded-full bg-indigo-deep px-5 py-2.5 font-sans text-sm font-medium text-paper transition hover:bg-ink">
              Back to writing tests
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────
  // FRESH TEST INTRO SCREEN
  // ────────────────────────────────────────────────────────────
  const matchedIdeas = test.partNumber === 2 ? getIdeaBankByTopic(test.topic) : null;

  return (
    <div className="min-h-screen bg-paper py-10 px-4">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="text-center">
          <h1 className="font-display text-3xl text-ink mb-2">{test.title}</h1>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            WT-{test.testNumber} · Part {test.partNumber} · {test.type}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-paper-raised p-6 shadow-sm">
          <h2 className="font-sans text-sm font-bold text-ink mb-3">Question</h2>
          <p className="font-sans text-[15px] leading-relaxed text-ink-soft">{test.parts[0].prompt}</p>
        </div>

        {matchedIdeas && (
          <div className="rounded-2xl border border-indigo-deep/20 bg-indigo-deep/5 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-indigo-deep" />
              <h2 className="font-sans text-sm font-bold text-indigo-deep uppercase tracking-wide">Idea Bank & Structure</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="font-bold text-emerald-700 text-sm mb-3 border-b border-emerald-200 pb-2">Positive</h3>
                <div className="space-y-2 text-[13px] text-ink-soft">
                  <p><strong className="text-emerald-800">TS:</strong> {matchedIdeas.pos.ts}</p>
                  <p><strong className="text-emerald-800">EX:</strong> {matchedIdeas.pos.ex}</p>
                  <p><strong className="text-emerald-800">DEV:</strong> {matchedIdeas.pos.dev}</p>
                  <p><strong className="text-emerald-800">EX:</strong> {matchedIdeas.pos.example}</p>
                  <p className="border-t border-emerald-200 pt-2 mt-2"><strong className="text-emerald-800">CON:</strong> {matchedIdeas.pos.con}</p>
                </div>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                <h3 className="font-bold text-rose-700 text-sm mb-3 border-b border-rose-200 pb-2">Negative</h3>
                <div className="space-y-2 text-[13px] text-ink-soft">
                  <p><strong className="text-rose-800">TS:</strong> {matchedIdeas.neg.ts}</p>
                  <p><strong className="text-rose-800">EX:</strong> {matchedIdeas.neg.ex}</p>
                  <p><strong className="text-rose-800">DEV:</strong> {matchedIdeas.neg.dev}</p>
                  <p><strong className="text-rose-800">EX:</strong> {matchedIdeas.neg.example}</p>
                  <p className="border-t border-rose-200 pt-2 mt-2"><strong className="text-rose-800">CON:</strong> {matchedIdeas.neg.con}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-center pt-4">
          <button
            onClick={() => setIsTestMode(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-deep px-8 py-3.5 font-sans text-base font-medium text-paper transition hover:bg-ink hover:shadow-lg focus:ring-4 focus:ring-indigo-300"
          >
            <PlayCircle className="h-5 w-5" />
            Start Writing Test
          </button>
        </div>
      </div>
    </div>
  );
}