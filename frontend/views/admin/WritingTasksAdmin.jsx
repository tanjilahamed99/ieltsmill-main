"use client";

// Admin: Writing Part 2.
//  - Tests:  question + essay type + topic + the idea bank for both body paragraphs
//  - Types:  Both views, Problem solution… (add / rename / delete)
//  - Topics: Advertising, Online shopping… (add / rename / delete)
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Badge, Btn, Card, CardBody, CardHeader, Input, Label, Select, Textarea, Toast, Toggle,
} from "@/components/Shared/AdminUi";
import {
  adminWritingTypes, adminWritingTypeCreate, adminWritingTypeUpdate, adminWritingTypeDelete,
  adminWritingTopics, adminWritingTopicCreate, adminWritingTopicUpdate, adminWritingTopicDelete,
  adminWritingPart2List, adminWritingPart2Get, adminWritingPart2Create, adminWritingPart2Update,
  adminWritingPart2Status, adminWritingPart2Delete,
} from "@/action/admin";
import { getIdeaBankByTopic } from "@/data/writingTopics";
import { COLOR_KEYS, colorFor } from "@/lib/writingTypes";

const errMsg = (e, fallback) => e?.response?.data?.message || fallback;

function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);
  return [toast, (msg, type = "success") => setToast({ msg, type }), () => setToast(null)];
}

const TypeChip = ({ type }) => {
  const c = colorFor(type?.color);
  return (
    <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${c.bg} ${c.text} ${c.border}`}>
      {type?.label || "—"}
    </span>
  );
};

// ───────────────── idea bank (image 2: TS / EX / DEV / Example / CON) ─────────────────
const IDEA_ROWS = [
  ["ts", "TS", "Topic sentence", "bg-yellow-300"],
  ["ex", "EX", "Explanation", "bg-red-500 text-white"],
  ["dev", "DEV", "Development", "bg-rose-300"],
  ["example", "Example", "Example", "bg-orange-200"],
  ["con", "CON", "Conclusion", "bg-green-400"],
];
const emptyBody = (label = "") => ({ label, ts: "", ex: "", dev: "", example: "", con: "" });

function IdeaColumn({ body, onChange, tone }) {
  const set = (k, v) => onChange({ ...body, [k]: v });
  return (
    <div className={`rounded-xl border p-4 space-y-3 ${tone}`}>
      <div>
        <Label>Body paragraph name</Label>
        <Input value={body.label} onChange={(v) => set("label", v)} placeholder="Positive" />
      </div>
      {IDEA_ROWS.map(([k, short, long, chip]) => (
        <div key={k}>
          <div className="mb-1 flex items-center gap-2">
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${chip}`}>{short}</span>
            <span className="text-[11px] text-slate-400">{long}</span>
          </div>
          <Textarea rows={2} value={body[k]} onChange={(v) => set(k, v)}
            placeholder="Short notes separated by – (not a full sentence)" />
        </div>
      ))}
    </div>
  );
}

// ───────────────── Part 2 test form ─────────────────
function TestForm({ id, initial, types, topics, onDone, notify, reloadTopics }) {
  const [form, setForm] = useState(initial);
  const [newTopic, setNewTopic] = useState(false);
  const [saving, setSaving] = useState(false);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const type = types.find((t) => t.value === form.type);
  const labels = type?.bodyLabels || ["Body 1", "Body 2"];

  // New body names follow the type, until the admin writes their own.
  const changeType = (value) => {
    const next = types.find((t) => t.value === value);
    const prevLabels = type?.bodyLabels || [];
    const follow = (cur, i) => (!cur.label || cur.label === prevLabels[i] ? next?.bodyLabels?.[i] || cur.label : cur.label);
    setForm((f) => ({
      ...f, type: value,
      ideas: { body1: { ...f.ideas.body1, label: follow(f.ideas.body1, 0) }, body2: { ...f.ideas.body2, label: follow(f.ideas.body2, 1) } },
    }));
  };

  const suggestion = useMemo(() => getIdeaBankByTopic(form.topic), [form.topic]);
  const useSuggestion = () => {
    if (!suggestion) return;
    set({
      ideas: {
        body1: { ...emptyBody(labels[0]), ...suggestion.pos, label: form.ideas.body1.label || labels[0] },
        body2: { ...emptyBody(labels[1]), ...suggestion.neg, label: form.ideas.body2.label || labels[1] },
      },
    });
  };

  const save = async (status) => {
    if (!form.type) return notify("Choose an essay type.", "error");
    if (!form.topic.trim()) return notify("Choose or type a topic.", "error");
    if (!form.prompt.trim()) return notify("Write the question.", "error");
    setSaving(true);
    try {
      const body = { ...form, status: status || form.status, minWords: Number(form.minWords) || 250 };
      if (id) await adminWritingPart2Update(id, body);
      else await adminWritingPart2Create(body);
      if (newTopic) reloadTopics();
      notify(id ? "Writing test updated" : "Writing test created");
      onDone(true);
    } catch (e) {
      notify(errMsg(e, "Could not save the test."), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader title={id ? `Edit Part 2 test${form.testNumber ? ` #${form.testNumber}` : ""}` : "New Part 2 test"}
          subtitle="Pick the essay type and topic, write the question, then add the ideas for both body paragraphs." />
        <CardBody className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label required>Essay type</Label>
              <Select value={form.type} onChange={changeType} placeholder="Choose a type"
                options={types.map((t) => ({ value: t.value, label: t.label }))} />
              <p className="mt-1 text-[11px] text-slate-400">Body paragraphs: {labels.join(" & ")}</p>
            </div>
            <div>
              <Label required>Topic</Label>
              {newTopic ? (
                <div className="flex gap-2">
                  <Input value={form.topic} onChange={(v) => set({ topic: v })} placeholder="e.g. Advertising" />
                  <Btn variant="secondary" onClick={() => { setNewTopic(false); set({ topic: "" }); }}>Cancel</Btn>
                </div>
              ) : (
                <Select value={form.topic} onChange={(v) => (v === "__new__" ? (setNewTopic(true), set({ topic: "" })) : set({ topic: v }))}
                  placeholder="Choose a topic"
                  options={[...topics.map((t) => ({ value: t.name, label: t.name })), { value: "__new__", label: "＋ New topic…" }]} />
              )}
            </div>
          </div>

          <div>
            <Label required>Question</Label>
            <Textarea rows={5} value={form.prompt} onChange={(v) => set({ prompt: v })}
              placeholder="Some people think advertising is useful, while others think it encourages people to buy things they do not need. Discuss both views and give your own opinion." />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label>Title (optional)</Label>
              <Input value={form.title} onChange={(v) => set({ title: v })} placeholder="Auto: Topic — Task 2" />
            </div>
            <div>
              <Label>Minimum words</Label>
              <Input type="number" value={form.minWords} onChange={(v) => set({ minWords: v })} min={50} />
            </div>
            <div>
              <Label>Priority</Label>
              <Select value={form.priority} onChange={(v) => set({ priority: v || "main" })} placeholder="Main"
                options={[{ value: "main", label: "Main" }, { value: "extra", label: "Extra" }]} />
            </div>
          </div>
          <Toggle checked={form.isDemo} onChange={(v) => set({ isDemo: v })} label="Free demo test (everyone can open it)" />
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Idea bank — both body paragraphs"
          subtitle="Students see this after they open the test and while writing."
          action={suggestion && <Btn size="sm" variant="secondary" onClick={useSuggestion}>Fill from built-in “{form.topic}” ideas</Btn>} />
        <CardBody>
          <div className="grid gap-4 lg:grid-cols-2">
            <IdeaColumn body={form.ideas.body1} tone="border-emerald-200 bg-emerald-50/40"
              onChange={(b) => set({ ideas: { ...form.ideas, body1: b } })} />
            <IdeaColumn body={form.ideas.body2} tone="border-rose-200 bg-rose-50/40"
              onChange={(b) => set({ ideas: { ...form.ideas, body2: b } })} />
          </div>
        </CardBody>
      </Card>

      <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur">
        <Btn variant="ghost" onClick={() => onDone(false)}>← Back</Btn>
        <div className="flex-1" />
        <Btn variant="secondary" disabled={saving} onClick={() => save("draft")}>Save as draft</Btn>
        <Btn disabled={saving} onClick={() => save("published")}>{saving ? "Saving…" : "Save & publish"}</Btn>
      </div>
    </div>
  );
}

const blankTest = (types) => ({
  title: "", type: types[0]?.value || "", topic: "", prompt: "", minWords: 250,
  priority: "main", status: "draft", isDemo: false,
  ideas: { body1: emptyBody(types[0]?.bodyLabels?.[0] || "Body 1"), body2: emptyBody(types[0]?.bodyLabels?.[1] || "Body 2") },
});

const docToForm = (d, types) => {
  const t = types.find((x) => x.value === d.type);
  return {
    testNumber: d.testNumber, title: d.title || "", type: d.type, topic: d.topic || "", prompt: d.prompt || "",
    minWords: d.minWords || 250, priority: d.priority || "main", status: d.status || "draft", isDemo: !!d.isDemo,
    ideas: {
      body1: { ...emptyBody(t?.bodyLabels?.[0] || "Body 1"), ...(d.ideas?.body1 || {}) },
      body2: { ...emptyBody(t?.bodyLabels?.[1] || "Body 2"), ...(d.ideas?.body2 || {}) },
    },
  };
};

// ───────────────── tests tab ─────────────────
function TestsTab({ types, topics, reloadTopics, notify }) {
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ type: "all", topic: "all", status: "all", q: "" });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminWritingPart2List({ ...filters, page });
      setRows(res.data.data || []);
      setPagination(res.data.pagination);
    } catch (e) {
      notify(errMsg(e, "Could not load the tests."), "error");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page]);
  useEffect(() => { load(); }, [load]);

  const typeOf = (v) => types.find((t) => t.value === v);
  const setFilter = (patch) => { setPage(1); setFilters((f) => ({ ...f, ...patch })); };

  const openEdit = async (row) => {
    try {
      const res = await adminWritingPart2Get(row._id);
      setEditing({ id: row._id, initial: docToForm(res.data.data, types) });
    } catch (e) {
      notify(errMsg(e, "Could not open the test."), "error");
    }
  };
  const toggle = async (row) => {
    const next = row.status === "published" ? "draft" : "published";
    try {
      await adminWritingPart2Status(row._id, next);
      setRows((rs) => rs.map((r) => (r._id === row._id ? { ...r, status: next } : r)));
    } catch (e) { notify(errMsg(e, "Could not change the status."), "error"); }
  };
  const remove = async (row) => {
    if (!window.confirm(`Delete writing test #${row.testNumber} (${row.topic})? This cannot be undone.`)) return;
    try {
      await adminWritingPart2Delete(row._id);
      notify("Test deleted");
      load();
    } catch (e) { notify(errMsg(e, "Could not delete the test."), "error"); }
  };

  if (editing) {
    return <TestForm id={editing.id} initial={editing.initial} types={types} topics={topics} notify={notify}
      reloadTopics={reloadTopics} onDone={(changed) => { setEditing(null); if (changed) load(); }} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-52"><Select value={filters.type === "all" ? "" : filters.type} onChange={(v) => setFilter({ type: v || "all" })} placeholder="All types"
          options={types.map((t) => ({ value: t.value, label: t.label }))} /></div>
        <div className="w-52"><Select value={filters.topic === "all" ? "" : filters.topic} onChange={(v) => setFilter({ topic: v || "all" })} placeholder="All topics"
          options={topics.map((t) => ({ value: t.name, label: t.name }))} /></div>
        <div className="w-40"><Select value={filters.status === "all" ? "" : filters.status} onChange={(v) => setFilter({ status: v || "all" })} placeholder="Any status"
          options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft" }]} /></div>
        <div className="min-w-[180px] flex-1"><Input value={filters.q} onChange={(v) => setFilter({ q: v })} placeholder="Search question or topic…" /></div>
        <Btn onClick={() => setEditing({ id: null, initial: blankTest(types) })} disabled={!types.length}>+ New Part 2 test</Btn>
      </div>

      <Card>
        {loading ? (
          <p className="p-8 text-center text-sm text-slate-400">Loading…</p>
        ) : rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-400">No Part 2 tests found.</p>
        ) : rows.map((r) => (
          <div key={r._id} className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-3.5 last:border-0 hover:bg-slate-50">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
              {String(r.testNumber).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-800">
                {r.topic} <TypeChip type={typeOf(r.type) || { label: r.type }} />
                {!r.hasIdeas && <Badge color="yellow">No ideas</Badge>}
              </p>
              <p className="line-clamp-1 text-[12px] text-slate-400">{r.prompt}</p>
            </div>
            <button onClick={() => toggle(r)} title="Click to change"
              className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase ${r.status === "published" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
              {r.status}
            </button>
            <Btn size="sm" variant="secondary" onClick={() => openEdit(r)}>Edit</Btn>
            <Btn size="sm" variant="danger" onClick={() => remove(r)}>Delete</Btn>
          </div>
        ))}
      </Card>

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 text-sm">
          <Btn size="sm" variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</Btn>
          <span className="text-slate-500">Page {pagination.page} of {pagination.totalPages} · {pagination.total} tests</span>
          <Btn size="sm" variant="secondary" disabled={page >= pagination.totalPages} onClick={() => setPage(page + 1)}>Next</Btn>
        </div>
      )}
    </div>
  );
}

// ───────────────── types tab ─────────────────
function TypesTab({ types, reload, notify }) {
  const [draft, setDraft] = useState({ label: "", bodyLabels: ["", ""], color: "slate" });
  const [editId, setEditId] = useState(null);
  const [edit, setEdit] = useState(null);

  const startEdit = (t) => { setEditId(t._id); setEdit({ label: t.label, bodyLabels: [...t.bodyLabels], color: t.color }); };

  const add = async () => {
    if (!draft.label.trim()) return notify("Write a name for the type.", "error");
    try {
      await adminWritingTypeCreate(draft);
      setDraft({ label: "", bodyLabels: ["", ""], color: "slate" });
      notify("Type added");
      reload();
    } catch (e) { notify(errMsg(e, "Could not add the type."), "error"); }
  };
  const saveEdit = async () => {
    try {
      await adminWritingTypeUpdate(editId, edit);
      setEditId(null);
      notify("Type updated");
      reload();
    } catch (e) { notify(errMsg(e, "Could not update the type."), "error"); }
  };
  const remove = async (t) => {
    if (!window.confirm(`Delete the type "${t.label}"?`)) return;
    try {
      await adminWritingTypeDelete(t._id);
      notify("Type deleted");
      reload();
    } catch (e) { notify(errMsg(e, "Could not delete the type."), "error"); }
  };

  const Colors = ({ value, onChange }) => (
    <div className="flex flex-wrap gap-1.5">
      {COLOR_KEYS.map((k) => (
        <button key={k} type="button" title={k} onClick={() => onChange(k)}
          className={`h-6 w-6 rounded-full ${colorFor(k).dot} ${value === k ? "ring-2 ring-offset-2 ring-slate-800" : ""}`} />
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader title="Add an essay type" subtitle="e.g. “Two-part question”. Name the two body paragraphs for the idea bank." />
        <CardBody className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div><Label required>Type name</Label><Input value={draft.label} onChange={(v) => setDraft({ ...draft, label: v })} placeholder="Both Views" /></div>
            <div><Label>Body 1 name</Label><Input value={draft.bodyLabels[0]} onChange={(v) => setDraft({ ...draft, bodyLabels: [v, draft.bodyLabels[1]] })} placeholder="View 1" /></div>
            <div><Label>Body 2 name</Label><Input value={draft.bodyLabels[1]} onChange={(v) => setDraft({ ...draft, bodyLabels: [draft.bodyLabels[0], v] })} placeholder="View 2" /></div>
          </div>
          <div><Label>Colour</Label><Colors value={draft.color} onChange={(k) => setDraft({ ...draft, color: k })} /></div>
          <Btn onClick={add}>+ Add type</Btn>
        </CardBody>
      </Card>

      <Card>
        {types.length === 0 && <p className="p-8 text-center text-sm text-slate-400">No types yet.</p>}
        {types.map((t) => (
          <div key={t._id} className="border-b border-slate-100 px-5 py-3.5 last:border-0">
            {editId === t._id ? (
              <div className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div><Label>Type name</Label><Input value={edit.label} onChange={(v) => setEdit({ ...edit, label: v })} /></div>
                  <div><Label>Body 1 name</Label><Input value={edit.bodyLabels[0]} onChange={(v) => setEdit({ ...edit, bodyLabels: [v, edit.bodyLabels[1]] })} /></div>
                  <div><Label>Body 2 name</Label><Input value={edit.bodyLabels[1]} onChange={(v) => setEdit({ ...edit, bodyLabels: [edit.bodyLabels[0], v] })} /></div>
                </div>
                <Colors value={edit.color} onChange={(k) => setEdit({ ...edit, color: k })} />
                <div className="flex gap-2"><Btn size="sm" onClick={saveEdit}>Save</Btn><Btn size="sm" variant="ghost" onClick={() => setEditId(null)}>Cancel</Btn></div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <TypeChip type={t} />
                <span className="text-xs text-slate-400">{t.bodyLabels.join(" & ")}</span>
                <span className="text-xs text-slate-400">· {t.testCount} test{t.testCount === 1 ? "" : "s"}</span>
                <div className="flex-1" />
                <Btn size="sm" variant="secondary" onClick={() => startEdit(t)}>Edit</Btn>
                <Btn size="sm" variant="danger" onClick={() => remove(t)}>Delete</Btn>
              </div>
            )}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ───────────────── topics tab ─────────────────
function TopicsTab({ topics, reload, notify }) {
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const add = async () => {
    if (!name.trim()) return;
    try {
      await adminWritingTopicCreate(name.trim());
      setName("");
      notify("Topic added");
      reload();
    } catch (e) { notify(errMsg(e, "Could not add the topic."), "error"); }
  };
  const saveEdit = async () => {
    try {
      await adminWritingTopicUpdate(editId, editName.trim());
      setEditId(null);
      notify("Topic renamed");
      reload();
    } catch (e) { notify(errMsg(e, "Could not rename the topic."), "error"); }
  };
  const remove = async (t) => {
    if (!window.confirm(`Delete the topic "${t.name}"?`)) return;
    try {
      await adminWritingTopicDelete(t._id);
      notify("Topic deleted");
      reload();
    } catch (e) { notify(errMsg(e, "Could not delete the topic."), "error"); }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardBody className="flex gap-3">
          <div className="flex-1"><Input value={name} onChange={setName} placeholder="New topic, e.g. Online shopping"
            onKeyDown={(e) => e.key === "Enter" && add()} /></div>
          <Btn onClick={add}>+ Add topic</Btn>
        </CardBody>
      </Card>
      <Card>
        {topics.length === 0 && <p className="p-8 text-center text-sm text-slate-400">No topics yet.</p>}
        {topics.map((t) => (
          <div key={t._id} className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-3 last:border-0">
            {editId === t._id ? (
              <>
                <div className="min-w-[200px] flex-1"><Input value={editName} onChange={setEditName} onKeyDown={(e) => e.key === "Enter" && saveEdit()} /></div>
                <Btn size="sm" onClick={saveEdit}>Save</Btn>
                <Btn size="sm" variant="ghost" onClick={() => setEditId(null)}>Cancel</Btn>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm font-semibold text-slate-800">{t.name}</span>
                <span className="text-xs text-slate-400">{t.testCount} test{t.testCount === 1 ? "" : "s"}</span>
                <Btn size="sm" variant="secondary" onClick={() => { setEditId(t._id); setEditName(t.name); }}>Rename</Btn>
                <Btn size="sm" variant="danger" onClick={() => remove(t)}>Delete</Btn>
              </>
            )}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ───────────────── page ─────────────────
export default function WritingTasksAdmin() {
  const [tab, setTab] = useState("tests");
  const [types, setTypes] = useState([]);
  const [topics, setTopics] = useState([]);
  const [toast, notify, closeToast] = useToast();

  const loadTypes = useCallback(() => adminWritingTypes().then((r) => setTypes(r.data.data || [])).catch((e) => notify(errMsg(e, "Could not load types."), "error")), []); // eslint-disable-line react-hooks/exhaustive-deps
  const loadTopics = useCallback(() => adminWritingTopics().then((r) => setTopics(r.data.data || [])).catch((e) => notify(errMsg(e, "Could not load topics."), "error")), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { loadTypes(); loadTopics(); }, [loadTypes, loadTopics]);

  const TABS = [["tests", "Part 2 tests"], ["types", "Types"], ["topics", "Topics"]];

  return (
    <div className="mx-auto max-w-5xl space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Writing tasks — Part 2</h1>
        <p className="text-sm text-slate-500">Create essay questions, manage the essay types and topics students can filter by.</p>
      </div>

      <div className="flex gap-1 rounded-xl bg-slate-100 p-1 w-fit">
        {TABS.map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${tab === k ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === "tests" && <TestsTab types={types} topics={topics} reloadTopics={loadTopics} notify={notify} />}
      {tab === "types" && <TypesTab types={types} reload={loadTypes} notify={notify} />}
      {tab === "topics" && <TopicsTab topics={topics} reload={loadTopics} notify={notify} />}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={closeToast} />}
    </div>
  );
}
