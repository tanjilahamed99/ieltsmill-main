"use client";
import Link from "next/link";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  Suspense,
} from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { writingList, writingTypes } from "@/action/test";
import { colorFor } from "@/lib/writingTypes";

const PAGE_SIZE = 10;

const SearchIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4">
    <circle cx="9" cy="9" r="6" />
    <path d="M15 15l-3-3" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─────────────────────────────────────────────
//  PAGINATION
// ─────────────────────────────────────────────

function getPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("…");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("…");
  pages.push(total);
  return pages;
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const btn =
    "min-w-8 h-8 px-2.5 rounded-md text-[13px] font-medium border transition-colors";
  const idle = "bg-white border-slate-200 text-slate-600 hover:bg-slate-50";

  return (
    <nav className="flex items-center gap-1" aria-label="Pagination">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className={`${btn} ${idle} disabled:opacity-40 disabled:cursor-not-allowed`}>
        Prev
      </button>

      {getPageNumbers(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`dots-${i}`} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`${btn} ${
              p === page ? "bg-slate-900 text-white border-slate-900" : idle
            }`}>
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className={`${btn} ${idle} disabled:opacity-40 disabled:cursor-not-allowed`}>
        Next
      </button>
    </nav>
  );
}

// ─────────────────────────────────────────────
//  DATA (Part 1 + Part 2 merged into one list)
// ─────────────────────────────────────────────

// The type chips / dropdown come from the backend (admin → Writing Tasks → Types).
function usePartTypes(part) {
  const [types, setTypes] = useState([]);
  useEffect(() => {
    let cancelled = false;
    writingTypes(part)
      .then((res) => {
        const list = res?.data?.data;
        if (!cancelled && Array.isArray(list)) setTypes(list);
      })
      .catch((err) => console.error(`Could not load Task ${part} types`, err));
    return () => {
      cancelled = true;
    };
  }, [part]);
  return types;
}

const FETCH_LIMIT = 500;

// Loads both parts once per search, merges them and sorts Task 1 → Task 2.
// Part / type filters and pagination are applied on the merged list.
function useWritingTests(q) {
  const [state, setState] = useState({
    items: [],
    loading: true,
    error: "",
    partial: false,
  });
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: "" }));

    const request = (part) =>
      writingList({ part, type: "all", page: 1, limit: FETCH_LIMIT, q });
    Promise.allSettled([request(1), request(2)]).then(([r1, r2]) => {
      if (cancelled) return;
      if (r1.status === "rejected" && r2.status === "rejected") {
        setState({
          items: [],
          loading: false,
          partial: false,
          error:
            r1.reason?.response?.data?.message ||
            "Could not load tests. Please try again.",
        });
        return;
      }
      const pick = (r, part) =>
        r.status === "fulfilled"
          ? (r.value?.data?.data || []).map((it) => ({ ...it, part }))
          : [];
      const items = [...pick(r1, 1), ...pick(r2, 2)].sort(
        (a, b) => a.part - b.part || a.testNumber - b.testNumber,
      );
      setState({
        items,
        loading: false,
        error: "",
        partial: r1.status === "rejected" || r2.status === "rejected",
      });
    });

    return () => {
      cancelled = true;
    };
  }, [q, reload]);

  return { ...state, retry: () => setReload((n) => n + 1) };
}

// ─────────────────────────────────────────────
//  TESTS TABLE (one table for Part 1 and Part 2)
// ─────────────────────────────────────────────

const TASK_BADGE = {
  1: "bg-sky-50 text-sky-700 border-sky-200",
  2: "bg-orange-50 text-orange-700 border-orange-200",
};

function TaskBadge({ part }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${TASK_BADGE[part]}`}>
      Task {part}
    </span>
  );
}

function TypeBadge({ info, fallback }) {
  const tc = colorFor(info?.color);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${tc.bg} ${tc.text} ${tc.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${tc.dot}`} />
      {info?.label ?? fallback}
    </span>
  );
}

const TH =
  "px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider";

function TestsTable({
  data,
  types1,
  types2,
  part,
  type,
  page,
  onPart,
  onType,
  onPage,
}) {
  const router = useRouter();
  const { items, loading, error, partial, retry } = data;

  const typeMap = useMemo(
    () => Object.fromEntries([...types1, ...types2].map((t) => [t.value, t])),
    [types1, types2],
  );

  const counts = useMemo(() => {
    const n1 = items.filter((i) => i.part === 1).length;
    return { all: items.length, 1: n1, 2: items.length - n1 };
  }, [items]);

  // Types belong to one task, so "All tasks" has no type filter
  const activeType = part === "all" ? "all" : type;

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (part === "all" || String(i.part) === part) &&
          (activeType === "all" || i.type === activeType),
      ),
    [items, part, activeType],
  );

  const totalPages = Math.max(Math.ceil(filtered.length / PAGE_SIZE), 1);
  const safePage = Math.min(page, totalPages);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, filtered.length);
  const rows = filtered.slice(from === 0 ? 0 : from - 1, to);

  const segments = [
    { key: "all", label: "All tasks", count: counts.all },
    { key: "1", label: "Task 1", count: counts[1] },
    { key: "2", label: "Task 2", count: counts[2] },
  ];

  const partTypes = part === "1" ? types1 : part === "2" ? types2 : [];
  const partItems = items.filter((i) => String(i.part) === part);
  const chips = [
    { value: "all", label: "All types", count: partItems.length },
    ...partTypes.map((t) => ({
      ...t,
      count: partItems.filter((i) => i.type === t.value).length,
    })),
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* ── Toolbar ── */}
      <div className="flex flex-col gap-3 px-4 py-3 border-b border-slate-200 lg:flex-row lg:items-start">
        <div
          role="tablist"
          aria-label="Task"
          className="inline-flex self-start shrink-0 rounded-lg bg-slate-100 p-1">
          {segments.map((s) => {
            const active = part === s.key;
            return (
              <button
                key={s.key}
                role="tab"
                aria-selected={active}
                onClick={() => onPart(s.key)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors
                  ${active ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>
                {s.label}
                <span
                  className={`text-[11px] font-semibold ${active ? "text-orange-600" : "text-slate-400"}`}>
                  {s.count}
                </span>
              </button>
            );
          })}
        </div>

        {part !== "all" && (
          <div
            role="group"
            aria-label="Question type"
            className="flex flex-1 min-w-0 flex-wrap items-center gap-2 lg:py-1">
            {chips.map((c) => {
              const active = activeType === c.value;
              return (
                <button
                  key={c.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onType(active ? "all" : c.value)}
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-[12px] font-semibold whitespace-nowrap transition-colors
                    ${
                      active
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:text-orange-600"
                    }`}>
                  {c.value !== "all" && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${colorFor(c.color).dot}`}
                    />
                  )}
                  {c.label}
                  <span className={active ? "text-white/60" : "text-slate-400"}>
                    {c.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {partial && !loading && (
        <div className="px-4 py-2 text-xs text-amber-700 bg-amber-50 border-b border-amber-200">
          Some tests could not be loaded.{" "}
          <button onClick={retry} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className={`${TH} w-16`}>No.</th>
              <th className={`${TH} hidden sm:table-cell w-28`}>Task</th>
              <th className={TH}>Topic</th>
              <th className={`${TH} hidden md:table-cell w-60`}>Type</th>
              <th className={`${TH} hidden sm:table-cell w-28 text-right`}>
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-4">
                    <div className="h-4 w-7 rounded bg-slate-100 animate-pulse" />
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <div className="h-5 w-14 rounded bg-slate-100 animate-pulse" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="h-4 w-2/3 rounded bg-slate-100 animate-pulse" />
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <div className="h-5 w-32 rounded bg-slate-100 animate-pulse" />
                  </td>
                  <td className="px-4 py-4" />
                </tr>
              ))}

            {!loading && error && (
              <tr>
                <td colSpan={5} className="px-4 py-14 text-center">
                  <p className="text-sm font-semibold text-red-700 mb-3">
                    {error}
                  </p>
                  <button
                    onClick={retry}
                    className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700">
                    Retry
                  </button>
                </td>
              </tr>
            )}

            {!loading && !error && rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-14 text-center">
                  <p className="text-slate-900 font-semibold mb-1">
                    No tests found
                  </p>
                  <p className="text-slate-500 text-[13px]">
                    Try a different keyword, task or question type.
                  </p>
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              rows.map((item) => {
                const href = `/writing/task${item.part}-${item.testNumber}`;
                const info = typeMap[item.type];
                return (
                  <tr
                    key={`${item.part}-${item._id}`}
                    onClick={() => router.push(href)}
                    className="group cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-500">
                      {String(item.testNumber).padStart(2, "0")}
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <TaskBadge part={item.part} />
                    </td>
                    <td className="px-4 py-3.5 max-w-0 w-full">
                      <Link
                        href={href}
                        onClick={(e) => e.stopPropagation()}
                        className="block truncate text-[14px] font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                        {item.heading}
                      </Link>
                      {item.prompt && (
                        <p className="mt-0.5 text-[13px] text-slate-500 truncate">
                          {item.prompt}
                        </p>
                      )}
                      <div className="mt-2 flex items-center gap-2 sm:hidden">
                        <TaskBadge part={item.part} />
                        <TypeBadge info={info} fallback={item.type} />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <TypeBadge info={info} fallback={item.type} />
                    </td>
                    <td className="px-4 py-3.5 text-right hidden sm:table-cell">
                      <Link
                        href={href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white
                                   text-xs font-semibold text-slate-600 transition-colors
                                   group-hover:border-orange-300 group-hover:text-orange-600">
                        Start
                        <ArrowIcon />
                      </Link>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* ── Footer ── */}
      {!loading && !error && filtered.length > 0 && (
        <div className="flex flex-col gap-3 px-4 py-3 border-t border-slate-200 bg-slate-50/50 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {from}–{to}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {filtered.length}
            </span>{" "}
            tests
          </p>
          <Pagination
            page={safePage}
            totalPages={totalPages}
            onChange={onPage}
          />
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  MAIN CONTENT (reads filters from the URL)
// ─────────────────────────────────────────────

function WritingContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ── State that lives in the URL ──
  const isOldSynonymLink = searchParams.get("tab") === "synonyms";
  const partParam = searchParams.get("part");
  const part = partParam === "1" || partParam === "2" ? partParam : "all";
  const type = searchParams.get("type") || "all";
  const page = Math.max(parseInt(searchParams.get("page"), 10) || 1, 1);
  const q = searchParams.get("q") || "";

  const [searchInput, setSearchInput] = useState(q);
  const lastPushedQ = useRef(q);
  const types1 = usePartTypes(1);
  const types2 = usePartTypes(2);
  const data = useWritingTests(q);

  // Header / tab counts always show the full bank (not the current search result)
  const [overall, setOverall] = useState(0);
  useEffect(() => {
    if (!data.loading && !data.error && !q) setOverall(data.items.length);
  }, [data.loading, data.error, data.items, q]);

  // Update URL params. Default values are dropped to keep the URL clean.
  const updateParams = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        const isDefault =
          value === null ||
          value === undefined ||
          value === "" ||
          value === "all" ||
          (key === "page" && Number(value) === 1);
        if (isDefault) params.delete(key);
        else params.set(key, String(value));
      });
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [searchParams, pathname, router],
  );

  // Synonyms moved to Vocabulary, so old bookmarks are forwarded there
  useEffect(() => {
    if (isOldSynonymLink) router.replace("/vocabulary?tab=synonyms");
  }, [isOldSynonymLink, router]);

  // Debounce typing → URL
  useEffect(() => {
    const next = searchInput.trim();
    if (next === q) return;
    const t = setTimeout(() => {
      lastPushedQ.current = next;
      updateParams({ q: next, page: 1 });
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput, q, updateParams]);

  // URL → input (browser back/forward)
  useEffect(() => {
    if (q !== lastPushedQ.current) {
      lastPushedQ.current = q;
      setSearchInput(q);
    }
  }, [q]);

  // Changing the task resets the type (types belong to one task)
  const onPart = useCallback(
    (p) => updateParams({ part: p, type: "all", page: 1 }),
    [updateParams],
  );
  const onType = useCallback(
    (t) => updateParams({ type: t, page: 1 }),
    [updateParams],
  );
  const onPage = useCallback(
    (p) => {
      updateParams({ page: p });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [updateParams],
  );

  // Called as a function (not <SearchBox />) so the input never remounts while typing
  const renderSearchBox = () => (
    <div className="relative flex-1">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        <SearchIcon />
      </span>
      <input
        type="text"
        placeholder="Search topics or keywords…"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm
                   focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-300
                   text-slate-900 placeholder:text-slate-400 transition-all"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ═══════════ HEADER ═══════════ */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-6 lg:px-10 py-4">
          <div className="flex items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">W</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900">Writing</h1>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                  {overall} TESTS
                </span>
              </div>
              <p className="text-[13px] text-slate-500">
                Task 1 & Task 2 question banks with বাংলা-friendly idea
                structure
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              {renderSearchBox()}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile search */}
      <div className="md:hidden px-4 py-3 bg-white border-b border-slate-200 flex">
        {renderSearchBox()}
      </div>

      {/* ═══════════ CONTENT ═══════════ */}
      <div className="px-6 lg:px-0 py-6 max-w-[1400px] mx-auto">
        {/* ── Topics: one table for Task 1 and Task 2 ── */}
        <TestsTable
          data={data}
          types1={types1}
          types2={types2}
          part={part}
          type={type}
          page={page}
          onPart={onPart}
          onType={onType}
          onPage={onPage}
        />

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <span>
            Task 1 · Task 2 · Idea-based question structures
          </span>
          <span>Band 7+ resources</span>
        </div>
      </div>
    </div>
  );
}

export default function WritingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <WritingContent />
    </Suspense>
  );
}