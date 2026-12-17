"use client";
import { useMemo, useState, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ChevronRight, StickyNote } from "lucide-react";
import { READING_TYPES } from "@/data/readingTopics";
import { getPracticeSets } from "@/data/readingPracticeSets";
import { recordAttempt } from "@/lib/recordAttempt";
import { checkAnswer } from "@/lib/readingPassage";
import PracticePassage, { PASSAGE_CSS } from "@/components/Test/Reading/PracticePassage";
import {
  QuestionBlock,
  HighlightRoot,
  SelectionPopup,
  NoteModal,
  NotesPanel,
  useHighlightsAndNotes,
} from "@/components/Test/Reading/ReadingAllComponents";

/* One practice session. Keyed by set.id in the parent, so switching set resets everything. */
function PracticeSession({ set, typeLabel, onExit }) {
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const [tab, setTab] = useState("passage");

  const hl = useHighlightsAndNotes();
  const onChange = useCallback((n, v) => setVals((p) => ({ ...p, [n]: v })), []);

  const total = useMemo(() => Object.keys(set.answers).length, [set]);
  const score = useMemo(
    () =>
      Object.keys(set.answers).filter((n) => checkAnswer(vals[n], set.answers[n])).length,
    [set, vals],
  );

  const startedAt = useRef(Date.now());
  const check = () => {
    // Review mode adds chips / Explain text inside the question area,
    // so question highlights (stored as text offsets) would point to the wrong text.
    hl.clearZone("practice-questions");
    setChecked(true);
    // Save to the backend (idempotent per set: re-checking updates, never duplicates).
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
      {/* top bar */}
      <div className="flex items-center gap-2 border-b border-gray-200 px-3 h-[38px] shrink-0">
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 border border-red-200 text-red-600 bg-red-50 rounded text-[12px] px-2.5 py-[3px] hover:bg-red-100">
          <ArrowLeft size={13} /> Exit
        </button>
        <span className="font-bold text-sm text-slate-800 truncate">
          {typeLabel} — {set.title}
        </span>
        <button
          onClick={() => hl.setShowNotesPanel(true)}
          className="ml-auto flex items-center gap-1 border border-gray-300 rounded px-2 py-0.5 text-[12px] text-gray-600 hover:bg-gray-50">
          <StickyNote size={12} /> Notes{hl.notes.length ? ` (${hl.notes.length})` : ""}
        </button>
        {checked ? (
          <button onClick={retry} className="bg-slate-700 text-white text-[12px] font-bold rounded px-3 py-1 hover:bg-slate-800">
            Try again
          </button>
        ) : (
          <button onClick={check} className="bg-blue-600 text-white text-[12px] font-bold rounded px-3 py-1 hover:bg-blue-700">
            Check answers
          </button>
        )}
      </div>

      {checked && (
        <div className="shrink-0 bg-sky-50 border-b border-sky-200 px-4 py-1.5 text-sm text-sky-900">
          Score: <b>{score}</b> / {total}. The blue text in the passage is where each answer comes from. Press <b>Explain</b> under a question for the reason.
        </div>
      )}

      {/* mobile tabs */}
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
        <div className={`${tab === "passage" ? "block" : "hidden"} sm:block w-full sm:w-1/2 overflow-y-auto border-r border-gray-200 bg-white`}>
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

        <div className={`${tab === "questions" ? "block" : "hidden"} sm:block w-full sm:w-1/2 overflow-y-auto bg-gray-50`}>
          <div className="p-3 sm:p-4 pb-20 max-w-2xl">
            <HighlightRoot
              zoneId="practice-questions"
              highlightKey="practice-questions"
              highlights={hl.highlights}
              onSelect={hl.handleSelect}>
              {set.questions.map((block, i) => (
                <QuestionBlock
                  key={i}
                  block={block}
                  passage={{ ...set, headingsList: block.headingsList ?? set.headingsList }}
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
  const [selected, setSelected] = useState(null);

  const typeData = READING_TYPES.find((t) => t.id === type);
  const sets = useMemo(() => getPracticeSets(type), [type]);

  if (!typeData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500">Question type not found.</p>
      </div>
    );
  }

  if (selected) {
    return <PracticeSession key={selected.id} set={selected} typeLabel={typeData.label} onExit={() => setSelected(null)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/reading" className="p-2 bg-white rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{typeData.label} Practice</h1>
            <p className="text-sm text-slate-500">Select a set below to start practising.</p>
          </div>
        </div>
        <div className="space-y-3">
          {sets.map((set, idx) => (
            <button
              key={set.id}
              onClick={() => setSelected(set)}
              className="w-full flex items-center justify-between bg-white p-5 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all group text-left">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">{idx + 1}</div>
                <h3 className="font-bold text-slate-900 group-hover:text-blue-600">{set.title}</h3>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-blue-500" />
            </button>
          ))}
          {sets.length === 0 && <p className="text-slate-500">No sets available for this type.</p>}
        </div>
      </div>
    </div>
  );
}