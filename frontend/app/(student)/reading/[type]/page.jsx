"use client";
import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  StickyNote,
  Loader2,
} from "lucide-react";
import { READING_TYPES } from "@/data/readingTopics";
import { getPracticeSets } from "@/data/readingPracticeSets";
import { readingPracticeList, readingPracticeGet } from "@/action/student";
import { recordAttempt } from "@/lib/recordAttempt";
import { getProgress, markCompleted } from "@/lib/readingProgress";
import { checkAnswer } from "@/lib/readingPassage";
import {
  convertStaticSet,
  normaliseDbSet,
  groupByBook,
  parseSetTitle,
} from "@/lib/readingPractice";
import PracticePassage, {
  PASSAGE_CSS,
} from "@/components/Test/Reading/PracticePassage";
import PracticeSetPlayer from "@/components/Test/Reading/PracticeSetPlayer";
import TextSizeControl, {
  useTextSize,
} from "@/components/Test/Reading/TextSizeControl";
import {
  QuestionBlock,
  HighlightRoot,
  SelectionPopup,
  NoteModal,
  NotesPanel,
  useHighlightsAndNotes,
} from "@/components/Test/Reading/ReadingAllComponents";

/* Old split-screen practice. Only used for built-in sets whose question type the
   new passage → question → explanation layout does not cover yet (headings, matching, tables...). */
function LegacySession({ set, typeLabel, onExit, onComplete }) {
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const [tab, setTab] = useState("passage");

  const hl = useHighlightsAndNotes();
  const size = useTextSize();
  const onChange = useCallback(
    (n, v) => setVals((p) => ({ ...p, [n]: v })),
    [],
  );

  const total = useMemo(() => Object.keys(set.answers).length, [set]);
  const score = useMemo(
    () =>
      Object.keys(set.answers).filter((n) =>
        checkAnswer(vals[n], set.answers[n]),
      ).length,
    [set, vals],
  );

  const startedAt = useRef(Date.now());
  const check = () => {
    hl.clearZone("practice-questions");
    setChecked(true);
    recordAttempt({
      kind: "reading_type",
      clientId: `reading_type:${set.id}:${Math.floor(startedAt.current / 1000)}`,
      refKey: set.id,
      title: `${typeLabel} — ${set.title}`,
      score,
      totalQuestions: total,
      timeSpent: Math.round((Date.now() - startedAt.current) / 1000),
      answers: vals,
      meta: { typeLabel },
    });
  };
  const retry = () => {
    startedAt.current = Date.now();
    setVals({});
    setChecked(false);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-white flex flex-col">
      <div className="flex items-center gap-2 border-b border-gray-200 px-3 h-[38px] shrink-0">
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 border border-red-200 text-red-600 bg-red-50 rounded text-[12px] px-2.5 py-[3px] hover:bg-red-100">
          <ArrowLeft size={13} /> Exit
        </button>
        <span className="font-bold text-sm text-slate-800 truncate">
          {typeLabel} — {set.title}
        </span>
        <TextSizeControl size={size} className="ml-auto" />
        <button
          onClick={() => hl.setShowNotesPanel(true)}
          className="flex items-center gap-1 border border-gray-300 rounded px-2 py-0.5 text-[12px] text-gray-600 hover:bg-gray-50">
          <StickyNote size={12} /> Notes
          {hl.notes.length ? ` (${hl.notes.length})` : ""}
        </button>
        {checked ? (
          <>
            <button
              onClick={retry}
              className="bg-slate-700 text-white text-[12px] font-bold rounded px-3 py-1 hover:bg-slate-800">
              Try again
            </button>
            <button
              onClick={() => onComplete({ score, total })}
              className="flex items-center gap-1 bg-emerald-600 text-white text-[12px] font-bold rounded px-3 py-1 hover:bg-emerald-700">
              <CheckCircle2 size={13} /> Complete set
            </button>
          </>
        ) : (
          <button
            onClick={check}
            className="bg-blue-600 text-white text-[12px] font-bold rounded px-3 py-1 hover:bg-blue-700">
            Check answers
          </button>
        )}
      </div>

      {checked && (
        <div className="shrink-0 bg-sky-50 border-b border-sky-200 px-4 py-1.5 text-sm text-sky-900">
          Score: <b>{score}</b> / {total}. The blue text in the passage is where
          each answer comes from. Press <b>Explain</b> under a question for the
          reason.
        </div>
      )}

      <div className="sm:hidden flex border-b border-gray-200 shrink-0">
        {["passage", "questions"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-1.5 text-sm font-semibold capitalize ${tab === t ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div
          className={`${tab === "passage" ? "block" : "hidden"} sm:block w-full sm:w-1/2 overflow-y-auto border-r border-gray-200 bg-white`}>
          <div style={{ zoom: size.zoom }}>
            <HighlightRoot
              zoneId="practice-passage"
              highlightKey="practice-passage"
              highlights={hl.highlights}
              onSelect={hl.handleSelect}>
              <PracticePassage
                passage={set.passage}
                answers={set.answers}
                vals={vals}
                mode={set.passageMode}
                isReviewMode={checked}
              />
            </HighlightRoot>
          </div>
        </div>

        <div
          className={`${tab === "questions" ? "block" : "hidden"} sm:block w-full sm:w-1/2 overflow-y-auto bg-gray-50`}>
          <div
            className="p-3 sm:p-4 pb-20 max-w-2xl"
            style={{ zoom: size.zoom }}>
            <HighlightRoot
              zoneId="practice-questions"
              highlightKey="practice-questions"
              highlights={hl.highlights}
              onSelect={hl.handleSelect}>
              {set.questions.map((block, i) => (
                <QuestionBlock
                  key={i}
                  block={block}
                  passage={{
                    ...set,
                    headingsList: block.headingsList ?? set.headingsList,
                  }}
                  vals={vals}
                  onChange={onChange}
                  submitted={checked}
                  isReviewMode={checked}
                  ANSWER_KEY={set.answers}
                  highlights={hl.highlights}
                  onSelect={hl.handleSelect}
                />
              ))}
            </HighlightRoot>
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
        ::highlight(practice-passage), ::highlight(practice-questions){background-color:#fef08a;color:#713f12}
        ${PASSAGE_CSS}
      `}</style>
    </div>
  );
}

export default function ReadingPracticePage() {
  const { type } = useParams();
  const typeData = READING_TYPES.find((t) => t.id === type);

  const [dbSets, setDbSets] = useState([]); // lite rows from the admin-made sets
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(null); // id of the DB set being opened
  const [openError, setOpenError] = useState("");
  const [selected, setSelected] = useState(null); // { kind: "new" | "legacy", set }
  const [progress, setProgress] = useState({}); // { [setId]: { score, total } } completed sets

  useEffect(() => {
    setProgress(getProgress());
  }, [type]);

  // "Complete set": remember it, then go back to the list where the set now shows as completed
  const completeSet = (set, result) => {
    setProgress(markCompleted(set.id, result));
    setSelected(null);
    window.scrollTo({ top: 0 });
  };

  // Built-in sets: the ones the new layout can show are converted, the rest stay as they were.
  const builtIn = useMemo(
    () =>
      getPracticeSets(type).map((s) => {
        const converted = convertStaticSet(s, type);
        const info = parseSetTitle(s);
        return converted
          ? {
              key: s.id,
              kind: "new",
              set: converted,
              ...info,
              title: converted.title,
            }
          : {
              key: s.id,
              kind: "legacy",
              set: s,
              ...info,
              title: info.name || s.title,
            };
      }),
    [type],
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    readingPracticeList(type)
      .then((res) => !cancelled && setDbSets(res?.data?.data ?? []))
      .catch(() => !cancelled && setDbSets([]))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [type]);

  const rows = useMemo(
    () => [
      ...dbSets.map((d) => ({
        key: `db-${d._id}`,
        kind: "db",
        dbId: d._id,
        book: d.book || "Other sets",
        testNo: d.testNo,
        passageNo: d.passageNo,
        title: d.title,
        count: d.questionCount,
      })),
      ...builtIn.map((b) => ({
        key: b.key,
        kind: b.kind,
        set: b.set,
        book: b.book,
        testNo: b.testNo,
        passageNo: b.passageNo,
        title: b.title,
        count:
          b.kind === "new"
            ? b.set.blocks.reduce((n, x) => n + x.questions.length, 0)
            : Object.keys(b.set.answers || {}).length,
      })),
    ],
    [dbSets, builtIn],
  );
  const groups = useMemo(() => groupByBook(rows), [rows]);

  const open = async (row) => {
    setOpenError("");
    if (row.kind === "legacy")
      return setSelected({ kind: "legacy", set: row.set });
    if (row.kind === "new") return setSelected({ kind: "new", set: row.set });
    setOpening(row.dbId);
    try {
      const res = await readingPracticeGet(row.dbId);
      setSelected({ kind: "new", set: normaliseDbSet(res.data.data) });
    } catch (err) {
      setOpenError(
        err?.response?.data?.message ||
          "Could not open this set. Please try again.",
      );
    } finally {
      setOpening(null);
    }
  };

  if (!typeData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500">Question type not found.</p>
      </div>
    );
  }

  if (selected?.kind === "new") {
    return (
      <PracticeSetPlayer
        key={selected.set.id}
        set={selected.set}
        typeLabel={typeData.label}
        onExit={() => setSelected(null)}
        onComplete={(r) => completeSet(selected.set, r)}
      />
    );
  }
  if (selected?.kind === "legacy") {
    return (
      <LegacySession
        key={selected.set.id}
        set={selected.set}
        typeLabel={typeData.label}
        onExit={() => setSelected(null)}
        onComplete={(r) => completeSet(selected.set, r)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/reading"
            className="p-2 bg-white rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {typeData.label} Practice
            </h1>
            <p className="text-sm text-slate-500">
              Pick a set. You read a passage excerpt, answer its questions, then
              see the explanation.
            </p>
          </div>
        </div>

        {openError && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            {openError}
          </p>
        )}

        <div className="columns-1 gap-5 md:columns-2 xl:columns-2">
          {groups.map(({ book, sets }) => (
            <section
              key={book}
              className="mb-5 break-inside-avoid space-y-2.5 rounded-2xl border border-slate-200 bg-white/60 p-3">
              <h2 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-slate-500">
                {book}
                <span className="rounded-md bg-slate-200/70 px-1.5 py-0.5 text-[10px] text-slate-500">
                  {sets.length}
                </span>
                {sets.some((r) => progress[r.key]) && (
                  <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] text-emerald-700">
                    {sets.filter((r) => progress[r.key]).length}/{sets.length}{" "}
                    completed
                  </span>
                )}
              </h2>
              {sets.map((row) => {
                const done = progress[row.key];
                return (
                <button
                  key={row.key}
                  onClick={() => open(row)}
                  disabled={opening === row.dbId}
                  className={`w-full flex items-center justify-between gap-2 p-3 rounded-xl border hover:shadow-sm transition-all group text-left disabled:opacity-60 ${
                    done
                      ? "bg-emerald-50/60 border-emerald-200 hover:border-emerald-400"
                      : "bg-white border-slate-200 hover:border-blue-300"
                  }`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 shrink-0 rounded-lg flex flex-col items-center justify-center leading-none ${
                        done
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-50 text-blue-600"
                      }`}>
                      <span
                        className={`text-[9px] font-bold uppercase ${done ? "text-emerald-500" : "text-blue-400"}`}>
                        Test
                      </span>
                      <span className="font-bold text-[15px]">
                        {row.testNo || "–"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-[14px] leading-snug text-slate-900 group-hover:text-blue-600 line-clamp-2">
                        {row.passageNo ? `Passage ${row.passageNo}: ` : ""}
                        {row.title}
                      </h3>
                      {done ? (
                        <p className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                          <CheckCircle2 size={12} /> Completed
                          {done.total ? ` · ${done.score}/${done.total}` : ""}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-400">
                          {row.count} question{row.count === 1 ? "" : "s"}
                        </p>
                      )}
                    </div>
                  </div>
                  {opening === row.dbId ? (
                    <Loader2 className="animate-spin text-blue-500" size={18} />
                  ) : done ? (
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                  ) : (
                    <ChevronRight className="text-slate-300 group-hover:text-blue-500 shrink-0" />
                  )}
                </button>
                );
              })}
            </section>
          ))}
        </div>

        {loading && groups.length === 0 && (
          <div className="flex justify-center py-10 text-slate-400">
            <Loader2 className="animate-spin" />
          </div>
        )}
        {!loading && groups.length === 0 && (
          <p className="text-slate-500">No sets available for this type yet.</p>
        )}
      </div>
    </div>
  );
}
