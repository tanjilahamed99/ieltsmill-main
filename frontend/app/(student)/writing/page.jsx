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
import { FALLBACK_TYPES, colorFor } from "@/lib/writingTypes";

const synonyms = [
  {
    no: 1,
    word: "Important",
    s1: "crucial",
    s2: "vital",
    s3: "essential",
    s4: "significant",
  },
  {
    no: 2,
    word: "Increase",
    s1: "rise",
    s2: "grow",
    s3: "escalate",
    s4: "surge",
  },
  {
    no: 3,
    word: "Decrease",
    s1: "decline",
    s2: "reduce",
    s3: "drop",
    s4: "diminish",
  },
  {
    no: 4,
    word: "Problem",
    s1: "issue",
    s2: "challenge",
    s3: "concern",
    s4: "drawback",
  },
  {
    no: 5,
    word: "Solution",
    s1: "remedy",
    s2: "measure",
    s3: "mitigate",
    s4: "approach",
  },
  {
    no: 6,
    word: "Advantage",
    s1: "benefit",
    s2: "merit",
    s3: "strength",
    s4: "positive aspect",
  },
  {
    no: 7,
    word: "Disadvantage",
    s1: "drawback",
    s2: "downside",
    s3: "limitation",
    s4: "negative aspect",
  },
  {
    no: 8,
    word: "Cause",
    s1: "reason",
    s2: "factor",
    s3: "source",
    s4: "trigger",
  },
  {
    no: 9,
    word: "Effect",
    s1: "impact",
    s2: "consequence",
    s3: "outcome",
    s4: "result",
  },
  {
    no: 10,
    word: "Society",
    s1: "community",
    s2: "population",
    s3: "public",
    s4: "general public",
  },
  {
    no: 11,
    word: "People",
    s1: "individuals",
    s2: "citizens",
    s3: "residents",
    s4: "members of society",
  },
  {
    no: 12,
    word: "Government",
    s1: "authorities",
    s2: "the state",
    s3: "policymakers",
    s4: "public sector",
  },
  {
    no: 13,
    word: "Help",
    s1: "assist",
    s2: "support",
    s3: "aid",
    s4: "facilitate",
  },
  {
    no: 14,
    word: "Develop",
    s1: "improve",
    s2: "enhance",
    s3: "advance",
    s4: "expand",
  },
  {
    no: 15,
    word: "Think",
    s1: "believe",
    s2: "argue",
    s3: "claim",
    s4: "maintain",
  },
  {
    no: 16,
    word: "Improve",
    s1: "enhance",
    s2: "boost",
    s3: "upgrade",
    s4: "strengthen",
  },
  {
    no: 17,
    word: "Reduce",
    s1: "minimize",
    s2: "lower",
    s3: "limit",
    s4: "cut down",
  },
  {
    no: 18,
    word: "Important role",
    s1: "key role",
    s2: "vital role",
    s3: "major role",
    s4: "significant role",
  },
  {
    no: 19,
    word: "Use",
    s1: "utilize",
    s2: "employ",
    s3: "apply",
    s4: "make use of",
  },
  {
    no: 20,
    word: "Need",
    s1: "require",
    s2: "demand",
    s3: "necessity",
    s4: "call for",
  },
  {
    no: 21,
    word: "Get",
    s1: "obtain",
    s2: "acquire",
    s3: "gain",
    s4: "receive",
  },
  {
    no: 22,
    word: "Change",
    s1: "alter",
    s2: "modify",
    s3: "transform",
    s4: "shift",
  },
  {
    no: 23,
    word: "Support (noun)",
    s1: "assistance",
    s2: "backing",
    s3: "aid",
    s4: "encouragement",
  },
  {
    no: 24,
    word: "Dangerous",
    s1: "harmful",
    s2: "risky",
    s3: "hazardous",
    s4: "unsafe",
  },
  {
    no: 25,
    word: "Safe",
    s1: "secure",
    s2: "harmless",
    s3: "protected",
    s4: "risk-free",
  },
  {
    no: 26,
    word: "Big",
    s1: "large",
    s2: "major",
    s3: "significant",
    s4: "considerable",
  },
  {
    no: 27,
    word: "Small",
    s1: "minor",
    s2: "limited",
    s3: "slight",
    s4: "minimal",
  },
  {
    no: 28,
    word: "Many",
    s1: "numerous",
    s2: "several",
    s3: "a large number of",
    s4: "plenty of",
  },
  {
    no: 29,
    word: "Few",
    s1: "limited",
    s2: "a small number of",
    s3: "scarce",
    s4: "minimal",
  },
  {
    no: 30,
    word: "Important Issue",
    s1: "major issue",
    s2: "serious problem",
    s3: "key concern",
    s4: "pressing issue",
  },
  {
    no: 31,
    word: "Solve",
    s1: "address",
    s2: "tackle",
    s3: "resolve",
    s4: "deal with",
  },
  {
    no: 32,
    word: "Encourage",
    s1: "promote",
    s2: "motivate",
    s3: "foster",
    s4: "support",
  },
  {
    no: 33,
    word: "Prevent",
    s1: "avoid",
    s2: "stop",
    s3: "restrict",
    s4: "hinder",
  },
  {
    no: 34,
    word: "Allow",
    s1: "permit",
    s2: "enable",
    s3: "let",
    s4: "give opportunity to",
  },
  {
    no: 35,
    word: "Improve",
    s1: "enhance living",
    s2: "raise quality of life",
    s3: "better lifestyle",
    s4: "improve wellbeing",
  },
  {
    no: 36,
    word: "Result in",
    s1: "lead to",
    s2: "cause",
    s3: "bring about",
    s4: "give rise to",
  },
  {
    no: 39,
    word: "Nowadays",
    s1: "these days",
    s2: "currently",
    s3: "at present",
    s4: "in modern times",
  },
  {
    no: 40,
    word: "In my opinion",
    s1: "I believe",
    s2: "I think",
    s3: "from my perspective",
    s4: "in my view",
  },
  {
    no: 41,
    word: "Important factor",
    s1: "key factor",
    s2: "major factor",
    s3: "significant factor",
    s4: "crucial element",
  },
  {
    no: 42,
    word: "Bad",
    s1: "negative",
    s2: "harmful",
    s3: "damaging",
    s4: "undesirable",
  },
  {
    no: 43,
    word: "Good",
    s1: "positive",
    s2: "beneficial",
    s3: "advantageous",
    s4: "favorable",
  },
  {
    no: 44,
    word: "Job",
    s1: "occupation",
    s2: "profession",
    s3: "career",
    s4: "employment",
  },
  {
    no: 45,
    word: "Study",
    s1: "education",
    s2: "learning",
    s3: "academic study",
    s4: "schooling",
  },
  {
    no: 47,
    word: "Environment",
    s1: "natural world",
    s2: "ecosystem",
    s3: "surroundings",
    s4: "environment",
  },
  {
    no: 48,
    word: "Health",
    s1: "wellbeing",
    s2: "physical health",
    s3: "mental health",
    s4: "fitness",
  },
  {
    no: 49,
    word: "Responsibility",
    s1: "duty",
    s2: "obligation",
    s3: "accountability",
    s4: "role",
  },
  {
    no: 50,
    word: "Future",
    s1: "coming years",
    s2: "long term",
    s3: "upcoming period",
    s4: "Long run",
  },
];

const PAGE_SIZE = 10;

const SYN_COLORS = [
  "bg-orange-50 text-orange-700",
  "bg-red-50 text-red-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
];

// ─────────────────────────────────────────────
//  ICONS
// ─────────────────────────────────────────────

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
//  SYNONYM TABLE
// ─────────────────────────────────────────────

function SynonymTable({ search }) {
  const filtered = search
    ? synonyms.filter((r) =>
        [r.word, r.s1, r.s2, r.s3, r.s4].some((v) =>
          v.toLowerCase().includes(search.toLowerCase()),
        ),
      )
    : synonyms;

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-12">
                No.
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Common Word
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 1
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 2
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 3
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 4
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filtered.map((row) => (
              <tr
                key={row.no}
                className="group border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors">
                <td className="px-4 py-3 text-xs text-slate-400 font-mono">
                  {String(row.no).padStart(2, "0")}
                </td>
                <td className="px-5 py-3">
                  <span className="font-semibold text-slate-900 text-[14px] group-hover:text-orange-600 transition-colors">
                    {row.word}
                  </span>
                </td>
                {[row.s1, row.s2, row.s3, row.s4].map((syn, si) => (
                  <td key={si} className="px-5 py-3">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-md text-[13px] font-medium ${SYN_COLORS[si]}`}>
                      {syn}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-slate-400 text-sm">
                  No results for{" "}
                  <span className="font-semibold text-slate-600">
                    "{search}"
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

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
  const [types, setTypes] = useState(FALLBACK_TYPES[part]);
  useEffect(() => {
    let cancelled = false;
    writingTypes(part)
      .then((res) => {
        const list = res?.data?.data;
        if (!cancelled && Array.isArray(list) && list.length) setTypes(list);
      })
      .catch(() => {}); // keep the built-in list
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

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (part === "all" || String(i.part) === part) &&
          (type === "all" || i.type === type),
      ),
    [items, part, type],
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

  const typeGroups =
    part === "1"
      ? [["Task 1", types1]]
      : part === "2"
        ? [["Task 2", types2]]
        : [
            ["Task 1", types1],
            ["Task 2", types2],
          ];
  const filtering = part !== "all" || type !== "all";

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* ── Toolbar ── */}
      <div className="flex flex-col gap-3 px-4 py-3 border-b border-slate-200 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Task"
          className="inline-flex self-start rounded-lg bg-slate-100 p-1">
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

        <div className="flex items-center gap-3">
          <label className="sr-only" htmlFor="writing-type">
            Question type
          </label>
          <select
            id="writing-type"
            value={type}
            onChange={(e) => onType(e.target.value)}
            className="h-9 min-w-[200px] rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-700
                       focus:outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-300">
            <option value="all">All question types</option>
            {typeGroups.map(([label, list]) =>
              typeGroups.length > 1 ? (
                <optgroup key={label} label={label}>
                  {list.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
              ) : (
                list.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))
              ),
            )}
          </select>
          {filtering && (
            <button
              onClick={() => onPart("all")}
              className="text-xs font-semibold text-slate-500 hover:text-orange-600 transition-colors whitespace-nowrap">
              Reset
            </button>
          )}
        </div>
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
  const tab = searchParams.get("tab") === "synonyms" ? "synonyms" : "topics";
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
          (key === "page" && Number(value) === 1) ||
          (key === "tab" && value === "topics");
        if (isDefault) params.delete(key);
        else params.set(key, String(value));
      });
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [searchParams, pathname, router],
  );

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

  const changeTab = (t) => {
    setSearchInput("");
    lastPushedQ.current = "";
    updateParams({ tab: t, q: "", page: 1 });
  };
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
        placeholder={
          tab === "topics"
            ? "Search topics or keywords…"
            : "Search words or synonyms…"
        }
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
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-200 text-[11px] font-semibold">
                  {synonyms.length} SYNONYMS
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
        {/* Tabs */}
        <div className="mb-5 flex items-center gap-1 border-b border-slate-200">
          {[
            { key: "topics", label: "Topics", count: overall },
            { key: "synonyms", label: "Synonyms", count: synonyms.length },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => changeTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold border-b-2 transition-all -mb-px
                ${
                  tab === t.key
                    ? "border-orange-500 text-slate-900"
                    : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                }`}>
              {t.label}
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold
                  ${tab === t.key ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500"}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* ── Topics: one table for Task 1 and Task 2 ── */}
        {tab === "topics" && (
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
        )}

        {/* ── Synonyms ── */}
        {tab === "synonyms" && <SynonymTable search={searchInput} />}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <span>
            Task 1 · Task 2 · Synonym bank · Idea-based question structures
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
