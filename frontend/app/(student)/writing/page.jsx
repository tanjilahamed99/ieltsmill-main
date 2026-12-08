"use client";
import Link from "next/link";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  Suspense,
} from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { writingList } from "@/action/test"; // adjust to wherever your test API file lives

// ─────────────────────────────────────────────
//  SYNONYM DATA (static)
// ─────────────────────────────────────────────

const synonyms = [
  { no: 1, word: "Important", s1: "crucial", s2: "vital", s3: "essential", s4: "significant" },
  { no: 2, word: "Increase", s1: "rise", s2: "grow", s3: "escalate", s4: "surge" },
  { no: 3, word: "Decrease", s1: "decline", s2: "reduce", s3: "drop", s4: "diminish" },
  { no: 4, word: "Problem", s1: "issue", s2: "challenge", s3: "concern", s4: "drawback" },
  { no: 5, word: "Solution", s1: "remedy", s2: "measure", s3: "mitigate", s4: "approach" },
  { no: 6, word: "Advantage", s1: "benefit", s2: "merit", s3: "strength", s4: "positive aspect" },
  { no: 7, word: "Disadvantage", s1: "drawback", s2: "downside", s3: "limitation", s4: "negative aspect" },
  { no: 8, word: "Cause", s1: "reason", s2: "factor", s3: "source", s4: "trigger" },
  { no: 9, word: "Effect", s1: "impact", s2: "consequence", s3: "outcome", s4: "result" },
  { no: 10, word: "Society", s1: "community", s2: "population", s3: "public", s4: "general public" },
  { no: 11, word: "People", s1: "individuals", s2: "citizens", s3: "residents", s4: "members of society" },
  { no: 12, word: "Government", s1: "authorities", s2: "the state", s3: "policymakers", s4: "public sector" },
  { no: 13, word: "Help", s1: "assist", s2: "support", s3: "aid", s4: "facilitate" },
  { no: 14, word: "Develop", s1: "improve", s2: "enhance", s3: "advance", s4: "expand" },
  { no: 15, word: "Think", s1: "believe", s2: "argue", s3: "claim", s4: "maintain" },
  { no: 16, word: "Improve", s1: "enhance", s2: "boost", s3: "upgrade", s4: "strengthen" },
  { no: 17, word: "Reduce", s1: "minimize", s2: "lower", s3: "limit", s4: "cut down" },
  { no: 18, word: "Important role", s1: "key role", s2: "vital role", s3: "major role", s4: "significant role" },
  { no: 19, word: "Use", s1: "utilize", s2: "employ", s3: "apply", s4: "make use of" },
  { no: 20, word: "Need", s1: "require", s2: "demand", s3: "necessity", s4: "call for" },
  { no: 21, word: "Get", s1: "obtain", s2: "acquire", s3: "gain", s4: "receive" },
  { no: 22, word: "Change", s1: "alter", s2: "modify", s3: "transform", s4: "shift" },
  { no: 23, word: "Support (noun)", s1: "assistance", s2: "backing", s3: "aid", s4: "encouragement" },
  { no: 24, word: "Dangerous", s1: "harmful", s2: "risky", s3: "hazardous", s4: "unsafe" },
  { no: 25, word: "Safe", s1: "secure", s2: "harmless", s3: "protected", s4: "risk-free" },
  { no: 26, word: "Big", s1: "large", s2: "major", s3: "significant", s4: "considerable" },
  { no: 27, word: "Small", s1: "minor", s2: "limited", s3: "slight", s4: "minimal" },
  { no: 28, word: "Many", s1: "numerous", s2: "several", s3: "a large number of", s4: "plenty of" },
  { no: 29, word: "Few", s1: "limited", s2: "a small number of", s3: "scarce", s4: "minimal" },
  { no: 30, word: "Important Issue", s1: "major issue", s2: "serious problem", s3: "key concern", s4: "pressing issue" },
  { no: 31, word: "Solve", s1: "address", s2: "tackle", s3: "resolve", s4: "deal with" },
  { no: 32, word: "Encourage", s1: "promote", s2: "motivate", s3: "foster", s4: "support" },
  { no: 33, word: "Prevent", s1: "avoid", s2: "stop", s3: "restrict", s4: "hinder" },
  { no: 34, word: "Allow", s1: "permit", s2: "enable", s3: "let", s4: "give opportunity to" },
  { no: 35, word: "Improve", s1: "enhance living", s2: "raise quality of life", s3: "better lifestyle", s4: "improve wellbeing" },
  { no: 36, word: "Result in", s1: "lead to", s2: "cause", s3: "bring about", s4: "give rise to" },
  { no: 39, word: "Nowadays", s1: "these days", s2: "currently", s3: "at present", s4: "in modern times" },
  { no: 40, word: "In my opinion", s1: "I believe", s2: "I think", s3: "from my perspective", s4: "in my view" },
  { no: 41, word: "Important factor", s1: "key factor", s2: "major factor", s3: "significant factor", s4: "crucial element" },
  { no: 42, word: "Bad", s1: "negative", s2: "harmful", s3: "damaging", s4: "undesirable" },
  { no: 43, word: "Good", s1: "positive", s2: "beneficial", s3: "advantageous", s4: "favorable" },
  { no: 44, word: "Job", s1: "occupation", s2: "profession", s3: "career", s4: "employment" },
  { no: 45, word: "Study", s1: "education", s2: "learning", s3: "academic study", s4: "schooling" },
  { no: 47, word: "Environment", s1: "natural world", s2: "ecosystem", s3: "surroundings", s4: "environment" },
  { no: 48, word: "Health", s1: "wellbeing", s2: "physical health", s3: "mental health", s4: "fitness" },
  { no: 49, word: "Responsibility", s1: "duty", s2: "obligation", s3: "accountability", s4: "role" },
  { no: 50, word: "Future", s1: "coming years", s2: "long term", s3: "upcoming period", s4: "Long run" },
];

// ─────────────────────────────────────────────
//  CONFIG
// ─────────────────────────────────────────────

const PAGE_SIZE = 10;

const PART_TYPES = {
  1: [
    { value: "pie", label: "Pie Chart" },
    { value: "bar", label: "Bar Chart" },
    { value: "line", label: "Line Graph" },
    { value: "table", label: "Table" },
    { value: "process", label: "Process Diagram" },
    { value: "map", label: "Map" },
    { value: "change_table", label: "Change Table" },
  ],
  2: [
    { value: "agree_disagree", label: "Agree / Disagree" },
    { value: "both_view", label: "Discuss Both Views" },
    { value: "advantages_disadvantages", label: "Advantages / Disadvantages" },
    { value: "cause_effect", label: "Cause & Effect" },
    { value: "problem_solution", label: "Problem / Solution" },
  ],
};

const TYPE_LABEL = Object.fromEntries(
  Object.values(PART_TYPES)
    .flat()
    .map((t) => [t.value, t.label]),
);

const DEFAULT_CFG = {
  bg: "bg-slate-50",
  text: "text-slate-700",
  border: "border-slate-200",
  accent: "#64748b",
};

const TYPE_CFG = {
  // Part 1
  pie: { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", accent: "#14b8a6" },
  bar: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", accent: "#10b981" },
  line: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", accent: "#0ea5e9" },
  table: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", accent: "#6366f1" },
  process: { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200", accent: "#06b6d4" },
  map: { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200", accent: "#84cc16" },
  change_table: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", accent: "#3b82f6" },
  // Part 2
  agree_disagree: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", accent: "#f97316" },
  both_view: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", accent: "#ef4444" },
  advantages_disadvantages: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", accent: "#8b5cf6" },
  cause_effect: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", accent: "#f43f5e" },
  problem_solution: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", accent: "#d97706" },
};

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
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <circle cx="9" cy="9" r="6" />
    <path d="M15 15l-3-3" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─────────────────────────────────────────────
//  TOPIC ROW
// ─────────────────────────────────────────────

function TopicRow({ item, part }) {
  const tc = TYPE_CFG[item.type] ?? DEFAULT_CFG;

  return (
    <Link
      href={`/writing/task${part}-${item.testNumber}`}
      className="group block bg-white rounded-xl border border-slate-200 overflow-hidden
                 transition-all duration-200 hover:border-slate-300 hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]"
    >
      <div className="flex items-center gap-4 px-5 py-4">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0
                      ${tc.bg} ${tc.text} border ${tc.border}`}
        >
          {String(item.testNumber).padStart(2, "0")}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap mb-1">
            <h3 className="text-[15px] font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
              {item.heading}
            </h3>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${tc.bg} ${tc.text} ${tc.border}`}
            >
              {TYPE_LABEL[item.type] ?? item.type}
            </span>
          </div>
          <p className="text-[13px] text-slate-500 leading-relaxed line-clamp-1">
            {item.prompt}
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400 group-hover:text-orange-600 transition-colors shrink-0">
          <span>Write</span>
          <span className="group-hover:translate-x-0.5 transition-transform">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}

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
                className="group border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors"
              >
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
                      className={`inline-block px-2.5 py-1 rounded-md text-[13px] font-medium ${SYN_COLORS[si]}`}
                    >
                      {syn}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">
                  No results for{" "}
                  <span className="font-semibold text-slate-600">"{search}"</span>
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

  const btn = "min-w-9 h-9 px-3 rounded-lg text-[13px] font-semibold border transition-all";

  return (
    <nav
      className="mt-6 flex items-center justify-center gap-1.5 flex-wrap"
      aria-label="Pagination"
    >
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className={`${btn} bg-white border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed`}
      >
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
              p === page
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className={`${btn} bg-white border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        Next
      </button>
    </nav>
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
  const part = searchParams.get("part") === "2" ? 2 : 1;
  const type = searchParams.get("type") || "all";
  const page = Math.max(parseInt(searchParams.get("page"), 10) || 1, 1);
  const q = searchParams.get("q") || "";

  const [searchInput, setSearchInput] = useState(q);
  const lastPushedQ = useRef(q);

  const [state, setState] = useState({
    items: [],
    total: 0,
    totalPages: 1,
    loading: true,
    error: "",
  });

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
          (key === "part" && String(value) === "1") ||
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

  // Fetch from API whenever the URL filters change
  useEffect(() => {
    if (tab !== "topics") return;
    let cancelled = false;

    setState((s) => ({ ...s, loading: true, error: "" }));

    writingList({ part, type, page, limit: PAGE_SIZE, q })
      .then((res) => {
        if (cancelled) return;
        const { data = [], pagination = {} } = res.data;
        setState({
          items: data,
          total: pagination.total ?? 0,
          totalPages: pagination.totalPages ?? 1,
          loading: false,
          error: "",
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setState((s) => ({
          ...s,
          items: [],
          loading: false,
          error:
            err?.response?.data?.message ||
            "Could not load tests. Please try again.",
        }));
      });

    return () => {
      cancelled = true;
    };
  }, [tab, part, type, page, q]);

  // If the URL has a page past the end, jump to the last page
  useEffect(() => {
    if (!state.loading && !state.error && page > state.totalPages) {
      updateParams({ page: state.totalPages });
    }
  }, [state.loading, state.error, state.totalPages, page, updateParams]);

  // ── Handlers ──
  const changePart = (p) => updateParams({ part: p, type: "all", page: 1 });
  const changeType = (t) => updateParams({ type: t, page: 1 });
  const changePage = (p) => {
    updateParams({ page: p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const changeTab = (t) => {
    setSearchInput("");
    lastPushedQ.current = "";
    updateParams({ tab: t, q: "", page: 1 });
  };
  const resetFilters = () => {
    setSearchInput("");
    lastPushedQ.current = "";
    updateParams({ type: "all", q: "", page: 1 });
  };
  const retry = () => {
    // re-run the fetch effect
    setState((s) => ({ ...s, loading: true, error: "" }));
    writingList({ part, type, page, limit: PAGE_SIZE, q })
      .then((res) => {
        const { data = [], pagination = {} } = res.data;
        setState({
          items: data,
          total: pagination.total ?? 0,
          totalPages: pagination.totalPages ?? 1,
          loading: false,
          error: "",
        });
      })
      .catch((err) =>
        setState((s) => ({
          ...s,
          loading: false,
          error:
            err?.response?.data?.message ||
            "Could not load tests. Please try again.",
        })),
      );
  };

  const types = PART_TYPES[part];
  const hasFilters = type !== "all" || q !== "";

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
                  {state.total} TESTS
                </span>
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-200 text-[11px] font-semibold">
                  {synonyms.length} SYNONYMS
                </span>
              </div>
              <p className="text-[13px] text-slate-500">
                Task 1 & Task 2 question banks with বাংলা-friendly idea structure
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              {renderSearchBox()}
            </div>
          </div>
        </div>

        {/* Part switcher + type filters (topics tab only) */}
        {tab === "topics" && (
          <div className="px-6 lg:px-10 border-t border-slate-100">
            <div className="flex items-center gap-3 py-3 overflow-x-auto">
              <div className="flex items-center bg-slate-100 rounded-lg p-1 shrink-0">
                {[
                  { label: "Part 1", value: 1 },
                  { label: "Part 2", value: 2 },
                ].map((p) => (
                  <button
                    key={p.value}
                    onClick={() => changePart(p.value)}
                    className={`px-4 py-1.5 rounded-md text-[13px] font-semibold transition-all
                      ${
                        part === p.value
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-500 hover:text-slate-900"
                      }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="h-5 w-px bg-slate-200 shrink-0" />

              <button
                onClick={() => changeType("all")}
                className={`shrink-0 px-3.5 py-1.5 rounded-md text-[13px] font-medium border transition-all
                  ${
                    type === "all"
                      ? "bg-slate-900 text-white border-slate-900"
                      : "text-slate-600 border-transparent hover:bg-slate-100"
                  }`}
              >
                All
              </button>

              {types.map((t) => {
                const tc = TYPE_CFG[t.value] ?? DEFAULT_CFG;
                const active = type === t.value;
                return (
                  <button
                    key={t.value}
                    onClick={() => changeType(t.value)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-md text-[13px] font-medium border transition-all
                      ${
                        active
                          ? "bg-slate-900 text-white border-slate-900"
                          : `${tc.bg} ${tc.text} ${tc.border} hover:opacity-80`
                      }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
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
            { key: "topics", label: "Topics", count: state.total },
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
                }`}
            >
              {t.label}
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold
                  ${
                    tab === t.key
                      ? "bg-orange-100 text-orange-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* ── Topics ── */}
        {tab === "topics" && (
          <>
            <div className="mb-5 flex items-center gap-3 p-3.5 bg-white rounded-xl border border-slate-200">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4">
                  <path d="M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L2.2 7.7l5.4-.8z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  Part {part} — {part === 1 ? "Task 1" : "Task 2"} questions
                </p>
                <p className="text-xs text-slate-500">
                  Click any test to start writing
                  {!state.loading &&
                    state.total > 0 &&
                    ` · Showing page ${page} of ${state.totalPages}`}
                </p>
              </div>
              {hasFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-semibold text-slate-500 hover:text-orange-600 transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Loading skeleton */}
            {state.loading && (
              <div className="space-y-2.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-[74px] bg-white rounded-xl border border-slate-200 animate-pulse"
                  />
                ))}
              </div>
            )}

            {/* Error */}
            {!state.loading && state.error && (
              <div className="p-6 text-center bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm font-semibold text-red-700 mb-3">
                  {state.error}
                </p>
                <button
                  onClick={retry}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700"
                >
                  Retry
                </button>
              </div>
            )}

            {/* List */}
            {!state.loading && !state.error && state.items.length > 0 && (
              <>
                <div className="space-y-2.5">
                  {state.items.map((item) => (
                    <TopicRow key={item._id} item={item} part={part} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={state.totalPages}
                  onChange={changePage}
                />
              </>
            )}

            {/* Empty */}
            {!state.loading && !state.error && state.items.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-slate-200">
                <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mb-3 text-2xl">
                  🔍
                </div>
                <p className="text-slate-900 font-semibold text-base mb-1">
                  No tests found
                </p>
                <p className="text-slate-500 text-sm mb-4">
                  Try a different keyword or clear the filters
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Reset filters
                </button>
              </div>
            )}
          </>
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

// ─────────────────────────────────────────────
//  PAGE (Suspense is required for useSearchParams)
// ─────────────────────────────────────────────

export default function WritingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <WritingContent />
    </Suspense>
  );
}