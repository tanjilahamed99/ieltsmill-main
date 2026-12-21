"use client";

// Admin: Reading practice sets.
// A set = one book / test / passage for ONE question type. It holds one or more
// "passage blocks": a passage excerpt plus the question(s) that belong to it.
// Students see: excerpt → questions → (after submit) keywords + explanation.
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Badge, Btn, Card, CardBody, CardHeader, Input, Label, Select, Textarea, Toast,
} from "@/components/Shared/AdminUi";
import {
  adminReadingPracticeList, adminReadingPracticeGet, adminReadingPracticeCreate,
  adminReadingPracticeUpdate, adminReadingPracticeStatus, adminReadingPracticeDelete,
} from "@/action/admin";
import { READING_TYPES } from "@/data/readingTopics";
import { TYPE_META, normaliseDbSet } from "@/lib/readingPractice";
import { findQuote } from "@/lib/readingPassage";
import PracticeSetPlayer from "@/components/Test/Reading/PracticeSetPlayer";

const TYPE_LABEL = Object.fromEntries(READING_TYPES.map((t) => [t.id, t.label]));
const TYPE_OPTIONS = READING_TYPES.map((t) => ({ value: t.id, label: t.label }));

const needsSharedOptions = (type) =>
  ["headings", "matching_information", "matching_features", "sentence_endings"].includes(type);
const needsOwnOptions = (type) => type === "mcq";

const emptyQuestion = () => ({
  text: "", afterText: "", options: [], answer: "", alternativesText: "",
  keywordsText: "", evidence: "", explanation: "",
});
const emptyBlock = () => ({ passage: "", instruction: "", options: [], questions: [emptyQuestion()] });
const emptyForm = () => ({
  type: "tfng", book: "", testNo: 1, passageNo: 1, title: "", status: "draft", blocks: [emptyBlock()],
});

const splitList = (s, sep) => String(s || "").split(sep).map((x) => x.trim()).filter(Boolean);

// API document → form state
const toForm = (doc) => ({
  type: doc.type, book: doc.book || "", testNo: doc.testNo ?? 1, passageNo: doc.passageNo ?? 1,
  title: doc.title || "", status: doc.status || "draft",
  blocks: (doc.blocks || []).map((b) => ({
    passage: b.passage || "", instruction: b.instruction || "",
    options: (b.options || []).map((o) => ({ id: o.id, text: o.text || "" })),
    questions: (b.questions || []).map((q) => ({
      text: q.text || "", afterText: q.afterText || "",
      options: (q.options || []).map((o) => ({ id: o.id, text: o.text || "" })),
      answer: q.answer || "", alternativesText: (q.alternatives || []).join(", "),
      keywordsText: (q.keywords || []).join(", "), evidence: q.evidence || "", explanation: q.explanation || "",
    })),
  })),
});

// form state → API body
const toBody = (f) => ({
  type: f.type, book: f.book, testNo: Number(f.testNo) || 1, passageNo: Number(f.passageNo) || 1,
  title: f.title, status: f.status,
  blocks: f.blocks.map((b) => ({
    passage: b.passage, instruction: b.instruction, options: b.options,
    questions: b.questions.map((q) => ({
      text: q.text, afterText: q.afterText, options: q.options, answer: q.answer,
      alternatives: splitList(q.alternativesText, ","), keywords: splitList(q.keywordsText, ","),
      evidence: q.evidence, explanation: q.explanation,
    })),
  })),
});

function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);
  return [toast, (msg, type = "success") => setToast({ msg, type }), () => setToast(null)];
}

const errMsg = (e, fallback) => e?.response?.data?.message || fallback;

// ───────────────── small editors ─────────────────
function OptionsEditor({ options, onChange, idPlaceholder = "A", title }) {
  const set = (i, patch) => onChange(options.map((o, k) => (k === i ? { ...o, ...patch } : o)));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>{title}</Label>
        <button type="button" onClick={() => onChange([...options, { id: "", text: "" }])}
          className="text-xs font-semibold text-red-500 hover:underline">+ Add option</button>
      </div>
      {options.length === 0 && <p className="text-xs text-slate-400">No options yet.</p>}
      {options.map((o, i) => (
        <div key={i} className="flex gap-2">
          <input value={o.id} onChange={(e) => set(i, { id: e.target.value })} placeholder={idPlaceholder}
            className="w-16 shrink-0 rounded-xl border border-slate-200 px-2.5 py-2 text-sm font-bold text-slate-800 outline-none focus:border-red-400" />
          <input value={o.text} onChange={(e) => set(i, { text: e.target.value })} placeholder="Option text"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-red-400" />
          <button type="button" onClick={() => onChange(options.filter((_, k) => k !== i))}
            className="rounded-lg border border-red-200 px-2.5 text-xs text-red-500 hover:bg-red-50">✕</button>
        </div>
      ))}
    </div>
  );
}

function QuestionEditor({ n, q, type, block, onChange, onRemove, canRemove }) {
  const meta = TYPE_META[type] || {};
  const set = (patch) => onChange({ ...q, ...patch });
  const optionsForAnswer = needsOwnOptions(type) ? q.options : block.options;

  // live check: do the evidence words really appear in the excerpt?
  const evidenceState = useMemo(() => {
    const pieces = splitList(q.evidence, /\.{3}|\u2026/);
    if (!pieces.length) return null;
    return pieces.every((p) => findQuote(block.passage || "", p)) ? "ok" : "bad";
  }, [q.evidence, block.passage]);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold text-white">Question {n}</span>
        {canRemove && (
          <button type="button" onClick={onRemove} className="text-xs font-semibold text-red-500 hover:underline">Remove question</button>
        )}
      </div>

      <div>
        <Label required>{meta.format === "text" ? "Sentence / question (use ______ for the gap)" : "Question / statement"}</Label>
        <Textarea rows={2} value={q.text} onChange={(v) => set({ text: v })}
          placeholder={meta.format === "text" ? "Stepwells were built with ______ that sheltered visitors." : "Examples of ancient stepwells can be found all over the world."} />
      </div>

      {meta.format === "text" && (
        <div>
          <Label>Text after the gap (optional)</Label>
          <Input value={q.afterText} onChange={(v) => set({ afterText: v })} placeholder="." />
        </div>
      )}

      {needsOwnOptions(type) && (
        <OptionsEditor title="Options (A, B, C, D…)" options={q.options} onChange={(o) => set({ options: o })} />
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label required>Correct answer</Label>
          {meta.preset ? (
            <div className="flex flex-wrap gap-2">
              {meta.preset.map((p) => (
                <button key={p} type="button" onClick={() => set({ answer: p })}
                  className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                    q.answer === p ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                  {p}
                </button>
              ))}
            </div>
          ) : meta.format === "choice" ? (
            <Select value={q.answer} onChange={(v) => set({ answer: v })} placeholder="Choose the right option"
              options={(optionsForAnswer || []).filter((o) => o.id).map((o) => ({ value: o.id, label: `${o.id}${o.text ? ` — ${o.text.slice(0, 40)}` : ""}` }))} />
          ) : (
            <Input value={q.answer} onChange={(v) => set({ answer: v })} placeholder="pavilions" />
          )}
        </div>
        {meta.format === "text" && (
          <div>
            <Label>Other accepted answers (comma separated)</Label>
            <Input value={q.alternativesText} onChange={(v) => set({ alternativesText: v })} placeholder="pavilion, the pavilions" />
          </div>
        )}
      </div>

      <div>
        <Label>Keywords (comma separated)</Label>
        <Input value={q.keywordsText} onChange={(v) => set({ keywordsText: v })} placeholder="ancient stepwells, all over the world" />
      </div>

      <div>
        <Label>Answer location — exact words from the passage excerpt</Label>
        <Input value={q.evidence} onChange={(v) => set({ evidence: v })} placeholder="Unique to the region" />
        <p className={`mt-1 text-[11px] ${evidenceState === "bad" ? "text-red-500" : evidenceState === "ok" ? "text-emerald-600" : "text-slate-400"}`}>
          {evidenceState === "ok" && "✓ Found in the passage. It is highlighted for the student after submit."}
          {evidenceState === "bad" && "Not found in the passage above. Copy the words exactly (use … to skip text)."}
          {!evidenceState && "Optional. These words are highlighted in the passage after the student submits."}
        </p>
      </div>

      <div>
        <Label>Explanation (shown after submit)</Label>
        <Textarea rows={3} value={q.explanation} onChange={(v) => set({ explanation: v })}
          placeholder={'At the beginning of paragraph 3, the author says "Unique to this region…". This means stepwells are typical of Gujarat and Rajasthan, so the statement is FALSE.'} />
      </div>
    </div>
  );
}

function BlockEditor({ index, b, type, onChange, onRemove, canRemove }) {
  const set = (patch) => onChange({ ...b, ...patch });
  const setQ = (qi, q) => set({ questions: b.questions.map((x, i) => (i === qi ? q : x)) });
  return (
    <Card>
      <CardHeader
        title={`Passage ${index + 1}`}
        subtitle="The excerpt students read, then the question(s) that belong to it."
        action={canRemove && <Btn size="sm" variant="danger" onClick={onRemove}>Remove passage</Btn>}
      />
      <CardBody className="space-y-4">
        <div>
          <Label required>Passage excerpt</Label>
          <Textarea rows={7} value={b.passage} onChange={(v) => set({ passage: v })}
            placeholder="Paste the paragraph (or part of the passage) these questions are about…" />
        </div>
        <div>
          <Label>Instruction for this passage (optional)</Label>
          <Input value={b.instruction} onChange={(v) => set({ instruction: v })} placeholder="Write TRUE, FALSE or NOT GIVEN." />
        </div>
        {needsSharedOptions(type) && (
          <OptionsEditor title="Shared options for every question in this passage (e.g. headings i, ii, iii… or paragraphs A, B, C…)"
            options={b.options} onChange={(o) => set({ options: o })} idPlaceholder="i" />
        )}
        <div className="space-y-3">
          {b.questions.map((q, qi) => (
            <QuestionEditor key={qi} n={qi + 1} q={q} type={type} block={b}
              onChange={(nq) => setQ(qi, nq)} canRemove={b.questions.length > 1}
              onRemove={() => set({ questions: b.questions.filter((_, i) => i !== qi) })} />
          ))}
        </div>
        <Btn variant="secondary" size="sm" onClick={() => set({ questions: [...b.questions, emptyQuestion()] })}>
          + Add another question for this passage
        </Btn>
      </CardBody>
    </Card>
  );
}

// ───────────────── the form ─────────────────
function SetForm({ id, initial, books, onDone, notify }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const meta = TYPE_META[form.type] || {};

  const changeType = (type) => {
    if (type === form.type) return;
    const m = TYPE_META[type] || {};
    setForm((f) => ({
      ...f, type,
      blocks: f.blocks.map((b) => ({
        ...b,
        options: needsSharedOptions(type) ? b.options : [],
        questions: b.questions.map((q) => ({
          ...q, answer: m.preset?.includes(q.answer) ? q.answer : "",
          options: needsOwnOptions(type) ? q.options : [],
        })),
      })),
    }));
  };

  const save = async (status) => {
    setSaving(true);
    try {
      const body = { ...toBody(form), status: status || form.status };
      if (id) await adminReadingPracticeUpdate(id, body);
      else await adminReadingPracticeCreate(body);
      notify(id ? "Set updated" : "Set created");
      onDone(true);
    } catch (e) {
      notify(errMsg(e, "Could not save the set."), "error");
    } finally {
      setSaving(false);
    }
  };

  const previewSet = useMemo(() => {
    if (!preview) return null;
    try {
      return normaliseDbSet({ _id: "preview", ...toBody(form) });
    } catch {
      return null;
    }
  }, [preview, form]);

  if (previewSet) {
    return <PracticeSetPlayer preview set={previewSet} typeLabel={TYPE_LABEL[form.type]} onExit={() => setPreview(false)} />;
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader title={id ? "Edit practice set" : "New practice set"}
          subtitle="Students will find it under Reading → the question type you pick." />
        <CardBody className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label required>Question type</Label>
              <Select value={form.type} onChange={changeType} options={TYPE_OPTIONS} placeholder="Choose a type" />
              <p className="mt-1 text-[11px] text-slate-400">{meta.hint}</p>
            </div>
            <div>
              <Label>Book</Label>
              <Input value={form.book} onChange={(v) => set({ book: v })} placeholder="Cambridge 14" list="book-list" />
              <datalist id="book-list">{books.map((b) => <option key={b} value={b} />)}</datalist>
            </div>
            <div>
              <Label>Test no.</Label>
              <Input type="number" value={form.testNo} onChange={(v) => set({ testNo: v })} min={1} />
            </div>
            <div>
              <Label>Passage no.</Label>
              <Input type="number" value={form.passageNo} onChange={(v) => set({ passageNo: v })} min={1} />
            </div>
          </div>
          <div>
            <Label required>Passage title</Label>
            <Input value={form.title} onChange={(v) => set({ title: v })} placeholder="Stepwells" />
          </div>
        </CardBody>
      </Card>

      {form.blocks.map((b, i) => (
        <BlockEditor key={i} index={i} b={b} type={form.type} canRemove={form.blocks.length > 1}
          onChange={(nb) => set({ blocks: form.blocks.map((x, k) => (k === i ? nb : x)) })}
          onRemove={() => set({ blocks: form.blocks.filter((_, k) => k !== i) })} />
      ))}

      <Btn variant="secondary" onClick={() => set({ blocks: [...form.blocks, emptyBlock()] })}>+ Add another passage</Btn>

      <div className="sticky bottom-0 z-10 -mx-1 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur">
        <Btn variant="ghost" onClick={() => onDone(false)}>← Back</Btn>
        <div className="flex-1" />
        <Btn variant="secondary" onClick={() => setPreview(true)}>Preview as student</Btn>
        <Btn variant="secondary" disabled={saving} onClick={() => save("draft")}>Save as draft</Btn>
        <Btn disabled={saving} onClick={() => save("published")}>{saving ? "Saving…" : "Save & publish"}</Btn>
      </div>
    </div>
  );
}

// ───────────────── list ─────────────────
export default function ReadingPracticeAdmin() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editing, setEditing] = useState(null); // { id, initial }
  const [toast, notify, closeToast] = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminReadingPracticeList(typeFilter, statusFilter);
      setRows(res.data.data || []);
    } catch (e) {
      notify(errMsg(e, "Could not load the sets."), "error");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeFilter, statusFilter]);

  useEffect(() => { load(); }, [load]);

  const books = useMemo(() => [...new Set(rows.map((r) => r.book).filter(Boolean))], [rows]);

  const openEdit = async (row) => {
    try {
      const res = await adminReadingPracticeGet(row._id);
      setEditing({ id: row._id, initial: toForm(res.data.data) });
    } catch (e) {
      notify(errMsg(e, "Could not open the set."), "error");
    }
  };
  const toggle = async (row) => {
    const next = row.status === "published" ? "draft" : "published";
    try {
      await adminReadingPracticeStatus(row._id, next);
      setRows((rs) => rs.map((r) => (r._id === row._id ? { ...r, status: next } : r)));
    } catch (e) {
      notify(errMsg(e, "Could not change the status."), "error");
    }
  };
  const remove = async (row) => {
    if (!window.confirm(`Delete "${row.title}" and all its questions? This cannot be undone.`)) return;
    try {
      await adminReadingPracticeDelete(row._id);
      setRows((rs) => rs.filter((r) => r._id !== row._id));
      notify("Set deleted");
    } catch (e) {
      notify(errMsg(e, "Could not delete the set."), "error");
    }
  };

  if (editing) {
    return (
      <div className="p-4 sm:p-6 max-w-4xl mx-auto">
        <SetForm id={editing.id} initial={editing.initial} books={books} notify={notify}
          onDone={(changed) => { setEditing(null); if (changed) load(); }} />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={closeToast} />}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Reading practice sets</h1>
          <p className="text-sm text-slate-500">Passage excerpt → questions → explanation. Add as many sets as you need.</p>
        </div>
        <Btn onClick={() => setEditing({ id: null, initial: emptyForm() })}>+ New set</Btn>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="w-60"><Select value={typeFilter === "all" ? "" : typeFilter} onChange={(v) => setTypeFilter(v || "all")} placeholder="All question types" options={TYPE_OPTIONS} /></div>
        <div className="w-44"><Select value={statusFilter === "all" ? "" : statusFilter} onChange={(v) => setStatusFilter(v || "all")} placeholder="Any status"
          options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft" }]} /></div>
      </div>

      <Card>
        {loading ? (
          <p className="p-8 text-center text-sm text-slate-400">Loading…</p>
        ) : rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-400">No sets yet. Press “New set” to add the first one.</p>
        ) : (
          rows.map((r) => (
            <div key={r._id} className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-3.5 last:border-0 hover:bg-slate-50">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {[r.book, r.testNo ? `Test ${r.testNo}` : "", r.passageNo ? `Passage ${r.passageNo}` : ""].filter(Boolean).join(" · ")}
                  {" — "}{r.title}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                  <Badge color="blue">{TYPE_LABEL[r.type] || r.type}</Badge>
                  {r.blockCount} passage{r.blockCount === 1 ? "" : "s"} · {r.questionCount} question{r.questionCount === 1 ? "" : "s"}
                </p>
              </div>
              <button onClick={() => toggle(r)} title="Click to change"
                className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${r.status === "published" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                {r.status}
              </button>
              <Btn size="sm" variant="secondary" onClick={() => openEdit(r)}>Edit</Btn>
              <Btn size="sm" variant="danger" onClick={() => remove(r)}>Delete</Btn>
            </div>
          ))
        )}
      </Card>
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={closeToast} />}
    </div>
  );
}
