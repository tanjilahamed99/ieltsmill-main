"use client";
// The reading practice layout:
//   passage excerpt  →  its question(s) right below  →  explanation (after "Check answers")
// Works for sets made in the admin panel and for the built-in Cambridge sets
// (both are turned into the same shape by lib/readingPractice.js).
import { useCallback, useMemo, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, XCircle, StickyNote, RotateCcw, Lightbulb } from "lucide-react";
import { recordAttempt } from "@/lib/recordAttempt";
import TextSizeControl, { useTextSize } from "@/components/Test/Reading/TextSizeControl";
import { findQuote, mergeRanges } from "@/lib/readingPassage";
import { isCorrect, answerLabel, verdictLine } from "@/lib/readingPractice";
import { PASSAGE_CSS } from "@/components/Test/Reading/PracticePassage";
import {
  HighlightRoot,
  SelectionPopup,
  NoteModal,
  NotesPanel,
  useHighlightsAndNotes,
} from "@/components/Test/Reading/ReadingAllComponents";

// ───────── passage excerpt (marks the answer source after checking) ─────────
function Excerpt({ block, vals, checked }) {
  const ranges = useMemo(() => {
    if (!checked) return [];
    const found = [];
    block.questions.forEach((q) => {
      if (!q.evidence) return;
      q.evidence
        .split(/\s*(?:\.{3}|\u2026)\s*/)
        .map((p) => p.trim())
        .filter(Boolean)
        .forEach((piece) => {
          const r = findQuote(block.passage, piece);
          if (r) found.push({ start: r[0], end: r[1], ns: [q.n] });
        });
    });
    return mergeRanges(found);
  }, [block, checked]);

  const text = block.passage;
  const parts = [];
  let cur = 0;
  ranges.forEach((r, i) => {
    if (r.start > cur) parts.push(text.slice(cur, r.start));
    const res = r.ns.map((n) => isCorrect(block.questions.find((q) => q.n === n), vals[n]));
    const state = res.every(Boolean) ? "ok" : res.some(Boolean) ? "mixed" : "bad";
    const badge = r.ns.map((n, k) => `Q${n} ${res[k] ? "✓" : "✕"}`).join("  ");
    parts.push(
      <span key={i} className="answer-src" data-state={state} data-badge={badge}>
        {text.slice(r.start, r.end)}
      </span>,
    );
    cur = r.end;
  });
  if (cur < text.length) parts.push(text.slice(cur));

  return <p className="whitespace-pre-line text-[16px] leading-[1.8] text-slate-900">{parts}</p>;
}

// ───────── answer controls ─────────
function ChoiceInput({ q, value, onChange, disabled }) {
  const opts = q.options || [];
  const compact = opts.length <= 3 && opts.every((o) => String(o.text).length <= 12);
  return (
    <div className={compact ? "flex flex-wrap gap-2" : "space-y-1.5"} role="radiogroup">
      {opts.map((o) => {
        const on = String(value ?? "").toLowerCase() === String(o.id).toLowerCase();
        const showId = o.text && o.text.toLowerCase() !== String(o.id).toLowerCase();
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={disabled}
            onClick={() => onChange(o.id)}
            className={`text-left rounded-lg border px-3.5 py-2 text-[14px] transition-all disabled:cursor-default ${
              on
                ? "border-blue-500 bg-blue-50 text-blue-800 font-semibold ring-1 ring-blue-200"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            } ${compact ? "" : "w-full flex gap-2.5"}`}>
            {showId ? (
              <>
                <span className="font-bold shrink-0 w-6">{o.id}</span>
                <span>{o.text}</span>
              </>
            ) : (
              o.id
            )}
          </button>
        );
      })}
    </div>
  );
}

function TextInput({ q, value, onChange, disabled }) {
  const input = (
    <input
      type="text"
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      autoComplete="off"
      spellCheck={false}
      placeholder={`${q.n}`}
      className="mx-1 w-44 max-w-full rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[14px] text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
    />
  );
  return input;
}

// text with a gap: "… largest ______ ." or "text [input] afterText"
function QuestionText({ q, value, onChange, disabled }) {
  if (q.format === "choice") {
    return <p className="text-[15px] leading-relaxed text-slate-800">{q.text}</p>;
  }
  const gap = /_{3,}/.exec(q.text);
  const input = <TextInput q={q} value={value} onChange={onChange} disabled={disabled} />;
  if (gap) {
    return (
      <p className="text-[15px] leading-loose text-slate-800">
        {q.text.slice(0, gap.index)}
        {input}
        {q.text.slice(gap.index + gap[0].length)}
        {q.afterText}
      </p>
    );
  }
  return (
    <p className="text-[15px] leading-loose text-slate-800">
      {q.text} {input} {q.afterText}
    </p>
  );
}

// ───────── one question + (after check) its explanation ─────────
function QuestionCard({ q, type, value, onChange, checked, hl }) {
  const answered = String(value ?? "").trim() !== "";
  const ok = checked && isCorrect(q, value);
  const tone = !checked
    ? "border-slate-200"
    : ok
      ? "border-emerald-300"
      : "border-rose-300";

  return (
    <div id={`q-${q.n}`} className={`rounded-xl border bg-white p-4 sm:p-5 ${tone} scroll-mt-16`}>
      <div className="flex gap-3">
        <span
          className={`mt-0.5 flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 text-[13px] font-bold ${
            !checked
              ? answered
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600"
              : ok
                ? "bg-emerald-500 text-white"
                : "bg-rose-500 text-white"
          }`}>
          {q.n}
        </span>
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <span className="mr-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Question</span>
            {/* own highlight zone per question, so students can highlight question text too */}
            <HighlightRoot
              zoneId={`pq-${q.n}`}
              highlightKey={`pq-${q.n}`}
              highlights={hl.highlights}
              onSelect={hl.handleSelect}>
              <QuestionText q={q} value={value} onChange={onChange} disabled={checked} />
            </HighlightRoot>
          </div>

          {q.format === "choice" && (
            <ChoiceInput q={q} value={value} onChange={onChange} disabled={checked} />
          )}

          {checked && (
            <div className="space-y-2.5 border-t border-slate-100 pt-3 text-[14px] leading-relaxed">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {ok ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 size={16} /> Correct — {answerLabel(q)}
                  </span>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
                      <XCircle size={16} /> {answered ? `Your answer: ${value}` : "Not answered"}
                    </span>
                    <span className="font-semibold text-emerald-700">Correct answer: {answerLabel(q)}</span>
                  </>
                )}
              </div>

              {q.keywords?.length > 0 && (
                <p className="text-slate-700">
                  <b className="text-slate-900">Keywords:</b> {q.keywords.join(", ")}
                </p>
              )}

              {(q.evidence || q.explanation) && (
                <div className="rounded-lg bg-sky-50/70 border border-sky-100 p-3 text-slate-800">
                  <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    <Lightbulb size={13} /> Explanation
                  </p>
                  {q.evidence && (
                    <p className="mb-1.5">
                      {q.location ? <span className="font-semibold">{q.location}: </span> : null}
                      <span className="italic">“{q.evidence}”</span>
                    </p>
                  )}
                  {q.explanation && <p className="whitespace-pre-line">{q.explanation}</p>}
                  <p className="mt-2 font-bold text-slate-900">{verdictLine(type, q)}</p>
                </div>
              )}
              {!q.evidence && !q.explanation && (
                <p className="font-bold text-slate-900">{verdictLine(type, q)}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ───────── the whole practice screen ─────────
export default function PracticeSetPlayer({ set, typeLabel, onExit, onComplete, preview = false }) {
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const hl = useHighlightsAndNotes();
  const startedAt = useRef(Date.now());
  const scroller = useRef(null);
  const size = useTextSize();

  const onChange = useCallback((n, v) => setVals((p) => ({ ...p, [n]: v })), []);

  const all = useMemo(() => set.blocks.flatMap((b) => b.questions), [set]);
  const total = all.length;
  const answered = all.filter((q) => String(vals[q.n] ?? "").trim() !== "").length;
  const score = useMemo(() => all.filter((q) => isCorrect(q, vals[q.n])).length, [all, vals]);

  const check = () => {
    if (checked) return;
    setChecked(true);
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
    if (preview) return; // an admin previewing a set must not save an attempt
    recordAttempt({
      kind: "reading_type",
      clientId: `reading_type:${set.id}:${Math.floor(startedAt.current / 1000)}`,
      refKey: set.id,
      title: `${typeLabel} — ${set.book ? set.book + " · " : ""}${set.title}`,
      score,
      totalQuestions: total,
      timeSpent: Math.round((Date.now() - startedAt.current) / 1000),
      answers: vals,
      meta: { typeLabel },
    });
  };

  // "Complete set": saves the set as done (the set list then shows it as completed).
  // An admin preview just closes.
  const complete = () => {
    if (preview || !onComplete) return onExit();
    onComplete({ score, total });
  };
  const retry = () => {
    startedAt.current = Date.now();
    setVals({});
    setChecked(false);
    scroller.current?.scrollTo({ top: 0 });
  };

  const heading = [set.book, set.testNo ? `Test ${set.testNo}` : "", set.passageNo ? `Passage ${set.passageNo}` : ""]
    .filter(Boolean)
    .join(" · ");
  const type = set.type;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col bg-slate-50">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3 sm:px-4">
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-[12px] font-semibold text-red-600 hover:bg-red-100">
          <ArrowLeft size={13} /> Exit
        </button>
        <span className="truncate text-sm font-bold text-slate-800">{typeLabel}</span>
        {preview && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">Preview</span>
        )}
        <span className="hidden text-xs text-slate-400 sm:inline">
          {checked ? `Score ${score}/${total}` : `${answered}/${total} answered`}
        </span>
        <TextSizeControl size={size} className="ml-auto" />
        <button
          onClick={() => hl.setShowNotesPanel(true)}
          className="flex items-center gap-1 rounded-md border border-slate-300 px-2 py-1 text-[12px] text-slate-600 hover:bg-slate-50">
          <StickyNote size={12} /> Notes{hl.notes.length ? ` (${hl.notes.length})` : ""}
        </button>
        {checked ? (
          <>
            <button onClick={retry} className="flex items-center gap-1.5 rounded-md bg-slate-700 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-slate-800">
              <RotateCcw size={12} /> Try again
            </button>
            <button onClick={complete} className="flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-emerald-700">
              <CheckCircle2 size={13} /> Complete set
            </button>
          </>
        ) : (
          <button onClick={check} className="rounded-md bg-blue-600 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-blue-700">
            Check answers
          </button>
        )}
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 pb-24" style={{ zoom: size.zoom }}>
          <div>
            {heading && <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400">{heading}</p>}
            <h1 className="mt-1 text-2xl font-bold text-slate-900">{set.title}</h1>
            {set.instruction && (
              <p className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13.5px] text-slate-600">
                {set.instruction}
              </p>
            )}
          </div>

          {checked && (
            <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-[14px] text-sky-900">
              You scored <b>{score}</b> out of <b>{total}</b>. The blue text in each passage is where the answer
              comes from. Read the explanation under every question.
            </div>
          )}

          {set.blocks.map((block, bi) => {
            const first = block.questions[0].n;
            const last = block.questions[block.questions.length - 1].n;
            return (
              <section key={bi} className="space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
                      Passage{block.label ? ` — ${block.label}` : ""}
                    </p>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {first === last ? `Question ${first}` : `Questions ${first}–${last}`}
                    </span>
                  </div>
                  <HighlightRoot
                    zoneId={`pp-${bi}`}
                    highlightKey={`pp-${bi}`}
                    highlights={hl.highlights}
                    onSelect={hl.handleSelect}>
                    <Excerpt block={block} vals={vals} checked={checked} />
                  </HighlightRoot>
                </div>

                {block.instruction && (
                  <p className="px-1 text-[13px] italic text-slate-500">{block.instruction}</p>
                )}

                {block.questions.map((q) => (
                  <QuestionCard
                    key={q.n}
                    q={q}
                    type={q.kind || type}
                    value={vals[q.n]}
                    onChange={(v) => onChange(q.n, v)}
                    checked={checked}
                    hl={hl}
                  />
                ))}
              </section>
            );
          })}

          <div className="flex justify-center pt-2">
            {checked ? (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button onClick={retry} className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50">
                  <RotateCcw size={14} /> Try this set again
                </button>
                <button onClick={complete} className="flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700">
                  <CheckCircle2 size={16} /> Complete set
                </button>
              </div>
            ) : (
              <button onClick={check} className="rounded-full bg-blue-600 px-8 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700">
                Check answers ({answered}/{total})
              </button>
            )}
          </div>
        </div>
      </div>

      {hl.selection && !hl.showNoteModal && (
        <SelectionPopup
          selection={hl.selection}
          isHighlighted={hl.isHighlighted}
          onHighlight={hl.handleHighlight}
          onClear={hl.handleClear}
          onNote={hl.handleNoteOpen}
          onDismiss={hl.dismiss}
        />
      )}
      {hl.showNoteModal && (
        <NoteModal
          selection={hl.pendingNoteSelection}
          existingNote=""
          onSave={hl.handleNoteSave}
          onClose={() => hl.setShowNoteModal(false)}
        />
      )}
      {hl.showNotesPanel && (
        <NotesPanel
          notes={hl.notes}
          onDelete={hl.handleNoteDelete}
          onClose={() => hl.setShowNotesPanel(false)}
        />
      )}

      <style>{`
        ${[
          ...set.blocks.map((_, i) => `::highlight(pp-${i})`),
          ...set.blocks.flatMap((b) => b.questions.map((q) => `::highlight(pq-${q.n})`)),
        ].join(",")}{background-color:#fef08a;color:#713f12}
        ${PASSAGE_CSS}
      `}</style>
    </div>
  );
}
