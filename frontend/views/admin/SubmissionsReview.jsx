"use client";

// Admin: list of student submissions (writing tasks or full mock tests) with a
// review panel where the teacher scores each task, writes feedback and emails
// the result to the student.
import { useCallback, useEffect, useState } from "react";
import {
  adminSubmissionList,
  adminSubmissionGet,
  adminSubmissionMark,
  adminSubmissionEmail,
} from "@/action/admin";

const CRITERIA = [
  ["taskAchievement", "Task achievement / response"],
  ["coherenceCohesion", "Coherence & cohesion"],
  ["lexicalResource", "Lexical resource"],
  ["grammaticalRange", "Grammar range & accuracy"],
];
const BANDS = Array.from({ length: 19 }, (_, i) => i / 2); // 0 … 9 step .5

const fmt = (iso) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : "—";

const roundHalf = (n) => Math.round(n * 2) / 2;
const taskBand = (t) => {
  const v = CRITERIA.map(([k]) => Number(t[k]) || 0);
  return v.every((x) => x > 0) ? roundHalf(v.reduce((a, b) => a + b, 0) / 4) : null;
};
const writingBandOf = (tasks) => {
  if (!tasks.length) return null; // panel renders once before the data has loaded
  const b = tasks.map((t) => ({ n: t.taskNumber, b: taskBand(t) }));
  if (b.some((x) => x.b == null)) return null;
  const t1 = b.find((x) => x.n === 1);
  const t2 = b.find((x) => x.n === 2);
  return t1 && t2 ? roundHalf((t1.b + 2 * t2.b) / 3) : b[0].b;
};

function Pill({ children, tone }) {
  const tones = {
    pending: "bg-amber-50 text-amber-700",
    marked: "bg-emerald-50 text-emerald-700",
    gray: "bg-slate-100 text-slate-600",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tones[tone] || tones.gray}`}>
      {children}
    </span>
  );
}

// ─── Review panel ───────────────────────────────────────────────────────────
function ReviewPanel({ id, kind, onClose, onChanged }) {
  const [data, setData] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [general, setGeneral] = useState("");
  const [email, setEmail] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    let off = false;
    (async () => {
      try {
        const { data: res } = await adminSubmissionGet(id);
        if (off) return;
        setData(res.data);
        setTasks(
          res.data.tasks.map((t) => ({
            taskNumber: t.taskNumber,
            responseText: t.responseText,
            wordCount: t.wordCount,
            taskAchievement: t.taskAchievement || "",
            coherenceCohesion: t.coherenceCohesion || "",
            lexicalResource: t.lexicalResource || "",
            grammaticalRange: t.grammaticalRange || "",
            feedback: t.feedback || "",
          })),
        );
        setGeneral(res.data.generalFeedback || "");
      } catch (e) {
        setMsg({ type: "err", text: e?.response?.data?.message || "Could not load this submission" });
      }
    })();
    return () => { off = true; };
  }, [id]);

  const setTask = (i, k, v) => setTasks((ts) => ts.map((t, j) => (j === i ? { ...t, [k]: v } : t)));
  const wBand = writingBandOf(tasks);
  const overall =
    kind === "full" && wBand != null && data
      ? roundHalf(((data.listeningBand ?? 0) + (data.readingBand ?? 0) + wBand) / 3)
      : null;

  const save = async () => {
    if (wBand == null) return setMsg({ type: "err", text: "Give every task a score for all four criteria." });
    setBusy(true);
    setMsg(null);
    try {
      const { data: res } = await adminSubmissionMark(id, {
        tasks: tasks.map(({ responseText, wordCount, ...rest }) => rest),
        generalFeedback: general,
        sendEmail: email,
      });
      setMsg({
        type: res.emailError ? "warn" : "ok",
        text: res.emailSent
          ? "Saved and emailed to the student."
          : res.emailError
            ? `Saved, but the email failed: ${res.emailError}. Use "Resend email".`
            : "Saved.",
      });
      setData((d) => ({ ...d, reviewStatus: "marked", writingBand: res.data.writingBand, overallBand: res.data.overallBand }));
      onChanged();
    } catch (e) {
      setMsg({ type: "err", text: e?.response?.data?.message || "Could not save" });
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setBusy(true);
    setMsg(null);
    try {
      await adminSubmissionEmail(id);
      setMsg({ type: "ok", text: "Email sent." });
      onChanged();
    } catch (e) {
      setMsg({ type: "err", text: e?.response?.data?.message || "Could not send email" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-slate-900/40" onClick={onClose}>
      <div className="h-full w-full max-w-3xl overflow-y-auto bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4">
          <div className="min-w-0">
            <p className="truncate text-base font-bold text-slate-900">{data?.title || "Submission"}</p>
            <p className="truncate text-xs text-slate-500">
              {data?.student?.name} · {data?.student?.email} · {fmt(data?.submittedAt)}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-500 hover:bg-slate-100">
            Close
          </button>
        </div>

        {!data ? (
          <p className="p-6 text-sm text-slate-500">{msg ? msg.text : "Loading…"}</p>
        ) : (
          <div className="space-y-5 p-5">
            {kind === "full" && (
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["Listening", data.listeningBand, data.listeningScore != null ? `${data.listeningScore}/40` : ""],
                  ["Reading", data.readingBand, data.readingScore != null ? `${data.readingScore}/40` : ""],
                  ["Overall (live)", overall ?? data.overallBand, "with writing"],
                ].map(([l, b, s]) => (
                  <div key={l} className="rounded-xl bg-slate-50 p-3 text-center">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{l}</p>
                    <p className="text-2xl font-bold text-slate-800">{b ?? "—"}</p>
                    <p className="text-[11px] text-slate-400">{s}</p>
                  </div>
                ))}
              </div>
            )}

            {data.prompt && (
              <details className="rounded-xl border border-slate-200 px-4 py-3">
                <summary className="cursor-pointer text-sm font-semibold text-slate-600">Question prompt</summary>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-600">{data.prompt}</p>
              </details>
            )}

            {tasks.map((t, i) => (
              <section key={t.taskNumber} className="rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                  <p className="font-bold text-slate-800">Task {t.taskNumber}</p>
                  <div className="flex items-center gap-2">
                    <Pill tone="gray">{t.wordCount} words</Pill>
                    <Pill tone={taskBand(t) ? "marked" : "gray"}>Band {taskBand(t) ?? "—"}</Pill>
                  </div>
                </div>
                <div className="p-4">
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">Student answer</p>
                  <div className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-[14px] leading-relaxed text-slate-800">
                    {t.responseText || <em className="text-slate-400">Empty</em>}
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {CRITERIA.map(([k, label]) => (
                      <label key={k} className="block text-sm">
                        <span className="mb-1 block text-xs font-semibold text-slate-500">{label}</span>
                        <select
                          value={t[k]}
                          onChange={(e) => setTask(i, k, e.target.value === "" ? "" : Number(e.target.value))}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
                          <option value="">Score…</option>
                          {BANDS.slice(1).map((b) => (
                            <option key={b} value={b}>{b.toFixed(1)}</option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                  <label className="mt-3 block text-sm">
                    <span className="mb-1 block text-xs font-semibold text-slate-500">Feedback for this task</span>
                    <textarea
                      rows={4}
                      value={t.feedback}
                      onChange={(e) => setTask(i, "feedback", e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                      placeholder="What was good, what to fix…"
                    />
                  </label>
                </div>
              </section>
            ))}

            <label className="block text-sm">
              <span className="mb-1 block text-xs font-semibold text-slate-500">General feedback (optional)</span>
              <textarea
                rows={3}
                value={general}
                onChange={(e) => setGeneral(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Writing band</p>
                <p className="text-3xl font-bold text-slate-900">{wBand ?? "—"}</p>
                <p className="text-[11px] text-slate-400">Task 2 counts double</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} />
                  Email result to {data.student?.email || "student"}
                </label>
                <div className="flex gap-2">
                  {data.reviewStatus === "marked" && (
                    <button
                      onClick={resend}
                      disabled={busy}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 hover:border-slate-300 disabled:opacity-50">
                      Resend email
                    </button>
                  )}
                  <button
                    onClick={save}
                    disabled={busy}
                    className="rounded-full px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
                    style={{ background: "linear-gradient(135deg,#EF4444,#F97316)" }}>
                    {busy ? "Saving…" : data.reviewStatus === "marked" ? "Update marks" : "Save marks"}
                  </button>
                </div>
              </div>
            </div>

            {data.emailedAt && <p className="text-xs text-slate-400">Last emailed: {fmt(data.emailedAt)}</p>}
            {msg && (
              <p
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  msg.type === "ok" ? "bg-emerald-50 text-emerald-700" : msg.type === "warn" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-600"
                }`}>
                {msg.text}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── List page ──────────────────────────────────────────────────────────────
export default function SubmissionsReview({ kind, title }) {
  const [status, setStatus] = useState("pending");
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [counts, setCounts] = useState({ pending: 0, marked: 0 });
  const [pg, setPg] = useState({ totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openId, setOpenId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await adminSubmissionList({ kind, status, q: query, page });
      setRows(data.data);
      setCounts(data.counts);
      setPg(data.pagination);
    } catch (e) {
      setError(e?.response?.data?.message || "Could not load submissions");
    } finally {
      setLoading(false);
    }
  }, [kind, status, query, page]);

  useEffect(() => { load(); }, [load]);

  const tabs = [
    ["pending", `Needs marking (${counts.pending})`],
    ["marked", `Marked (${counts.marked})`],
    ["all", "All"],
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">
            Read the student's answer, score it, and email the result.
          </p>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setPage(1); setQuery(q.trim()); }}
          className="flex gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name or email"
            className="w-56 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
          <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600">Search</button>
        </form>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            onClick={() => { setStatus(k); setPage(1); }}
            className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
              status === k ? "bg-red-50 text-red-600" : "bg-white text-slate-500 hover:text-slate-800"
            }`}>
            {label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        {loading ? (
          <p className="p-8 text-center text-sm text-slate-400">Loading…</p>
        ) : error ? (
          <p className="p-8 text-center text-sm text-red-500">{error}</p>
        ) : rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">
            {status === "pending" ? "Nothing waiting to be marked." : "No submissions found."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Test</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3">Words</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">{kind === "full" ? "Overall" : "Band"}</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r._id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-800">{r.student?.name || "Deleted user"}</p>
                      <p className="text-xs text-slate-400">{r.student?.email}</p>
                    </td>
                    <td className="max-w-[220px] truncate px-4 py-3 text-slate-600">{r.title}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{fmt(r.submittedAt)}</td>
                    <td className="px-4 py-3 text-slate-500">{r.wordCounts.join(" / ")}</td>
                    <td className="px-4 py-3">
                      <Pill tone={r.reviewStatus}>{r.reviewStatus === "marked" ? "Marked" : "Pending"}</Pill>
                      {r.emailedAt && <p className="mt-0.5 text-[10px] text-slate-400">emailed</p>}
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-800">
                      {(kind === "full" ? r.overallBand : r.writingBand) ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setOpenId(r._id)}
                        className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-bold text-slate-600 hover:border-red-200 hover:text-red-500">
                        {r.reviewStatus === "marked" ? "View / edit" : "Review"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {pg.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 font-bold text-slate-600 disabled:opacity-40">Prev</button>
          <span className="text-slate-500">Page {page} of {pg.totalPages}</span>
          <button disabled={page >= pg.totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 font-bold text-slate-600 disabled:opacity-40">Next</button>
        </div>
      )}

      {openId && (
        <ReviewPanel id={openId} kind={kind} onClose={() => setOpenId(null)} onChanged={load} />
      )}
    </div>
  );
}