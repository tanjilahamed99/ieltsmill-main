"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "../../components/Navbar/Navbar";
import { selfPracticeList } from "../../action/student";
const Footer = dynamic(() => import("../../components/Footer/Footer"));

// ─── Data Fetcher ─────────────────────────────────────────────────────────────
const fetchPractices = async (type, page = 1) => {
  const { data } = await selfPracticeList(type, page);
  return data;
};

// ─── Completion tracking (localStorage) ────────────────────────────────────
// Written from the detail page as localStorage["macron_completed_<type>"] =
// JSON array of completed ids. Read-only here, just to render the badge.
const COMPLETED_PREFIX = "macron_completed_";

function isPracticeCompleted(type, id) {
  if (typeof window === "undefined") return false;
  try {
    const raw = localStorage.getItem(COMPLETED_PREFIX + type);
    const ids = raw ? JSON.parse(raw) : [];
    return ids.includes(id);
  } catch {
    return false;
  }
}

// ─── Constants ────────────────────────────────────────────────────────────────
const LEVEL_COLORS = {
  Academic: { bg: "#EFF6FF", text: "#1D4ED8", border: "#BFDBFE" },
  General: { bg: "#F0FDF4", text: "#15803D", border: "#BBF7D0" },
  "Task 1": { bg: "#FFF7ED", text: "#C2410C", border: "#FED7AA" },
  "Task 2": { bg: "#FAF5FF", text: "#7E22CE", border: "#E9D5FF" },
};

const READING_CATEGORIES = [
  "Biography",
  "Process",
  "History",
  "Environment",
  "Business",
  "Single Theory",
  "Technology",
  "Education",
  "Psychology",
  "Science",
];

const WRITING_CATEGORIES = [
  "Task 1 – Academic",
  "Task 1 – General Training",
  "Task 2 – Essay",
  "Task 2 – Opinion",
  "Task 2 – Discussion",
  "Task 2 – Problem/Solution",
  "Task 2 – Advantage/Disadvantage",
];

const DIFFICULTIES = ["Easy", "Medium", "Hard", "Expert"];

// ─── Icons ────────────────────────────────────────────────────────────────────
const BookIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);
const PenIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round">
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
);
const ClockIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const ChevronRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const FilterIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);
const XIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const CheckIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ─── Filter Bar ───────────────────────────────────────────────────────────────
function FilterBar({ filters, onChange, activeType }) {
  const categories =
    activeType === "reading" ? READING_CATEGORIES : WRITING_CATEGORIES;
  const hasActive = filters.search || filters.category || filters.difficulty;
  const clear = () => onChange({ search: "", category: "", difficulty: "" });

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-400">
        <span className="flex shrink-0 items-center">
          <SearchIcon />
        </span>
        <input
          className="flex-1 border-none bg-transparent font-['DM_Sans',_sans-serif] text-[13px] text-slate-800 outline-none placeholder:text-slate-400"
          placeholder="Search by title…"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
        {filters.search && (
          <button
            className="flex items-center border-none bg-transparent p-0 text-slate-300 transition-colors hover:text-red-500"
            onClick={() => onChange({ ...filters, search: "" })}>
            <XIcon />
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
        <FilterIcon />
        <select
          className="min-w-[130px] cursor-pointer border-none bg-transparent font-['DM_Sans',_sans-serif] text-[13px] text-slate-700 outline-none"
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}>
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
        <FilterIcon />
        <select
          className="min-w-[130px] cursor-pointer border-none bg-transparent font-['DM_Sans',_sans-serif] text-[13px] text-slate-700 outline-none"
          value={filters.difficulty}
          onChange={(e) =>
            onChange({ ...filters, difficulty: e.target.value })
          }>
          <option value="">All Difficulties</option>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {hasActive && (
        <button
          className="flex items-center gap-1 whitespace-nowrap rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 font-['DM_Sans',_sans-serif] text-[13px] font-semibold text-red-600 transition-colors hover:bg-red-100"
          onClick={clear}>
          <XIcon /> Clear
        </button>
      )}
    </div>
  );
}

// ─── Active Chips ─────────────────────────────────────────────────────────────
function ActiveChips({ filters, onChange, total, filtered }) {
  const chips = [];
  if (filters.search)
    chips.push({ label: `"${filters.search}"`, key: "search" });
  if (filters.category)
    chips.push({ label: filters.category, key: "category" });
  if (filters.difficulty)
    chips.push({ label: filters.difficulty, key: "difficulty" });
  if (!chips.length) return null;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-slate-400">
        {filtered} of {total} results
      </span>
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 py-1 pl-3 pr-2.5 text-xs font-semibold text-blue-700">
          {chip.label}
          <button
            className="flex items-center border-none bg-transparent p-0 text-blue-300 transition-colors hover:text-blue-700"
            onClick={() => onChange({ ...filters, [chip.key]: "" })}>
            <XIcon />
          </button>
        </span>
      ))}
    </div>
  );
}

// ─── Practice Card ────────────────────────────────────────────────────────────
function PracticeCard({ item, type }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDone(isPracticeCompleted(type, item._id));
  }, [type, item._id]);

  const levelStyle = LEVEL_COLORS[item.level] || {
    bg: "#F9FAFB",
    text: "#374151",
    border: "#E5E7EB",
  };
  return (
    <Link href={`/self-practice/${type}/${item._id}`} className="no-underline">
      <div className="relative flex cursor-pointer flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-[22px] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-700 hover:shadow-[0_8px_30px_rgba(29,78,216,0.12)]">
        {done && (
          <span className="absolute top-2.5 right-3.5 z-[2] flex items-center gap-1 rounded-full bg-green-700 px-2.5 py-1 text-[11px] font-bold text-white shadow-[0_2px_6px_rgba(21,128,61,0.35)]">
            <CheckIcon /> Completed
          </span>
        )}
        <div className="flex items-center justify-between">
          <span
            className="rounded-full px-2.5 py-[3px] text-[11px] font-semibold"
            style={{
              background: levelStyle.bg,
              color: levelStyle.text,
              border: `1px solid ${levelStyle.border}`,
            }}>
            {item.level}
          </span>
        </div>
        <h3 className="m-0 font-['Lora',_serif] text-base font-semibold leading-snug text-slate-900">
          {item.title}
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-slate-500">
            <ClockIcon /> {item.time} min
          </span>
          {item.difficulty && (
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              {item.difficulty}
            </span>
          )}
          {type === "writing" && (
            <span className="flex items-center gap-1.5 text-[13px] font-medium text-slate-500">
              ✍️ {item.words}+ words
            </span>
          )}
        </div>
        <div className="mt-auto border-t border-slate-100 pt-1">
          <span className="flex items-center gap-1 text-[13px] font-semibold text-blue-700">
            Start Practice <ChevronRight />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
function Pagination({ pagination, onPageChange }) {
  const { page, pages, total, limit } = pagination;
  if (pages <= 1) return null;
  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const getPageNumbers = () => {
    const nums = [];
    if (pages <= 7) {
      for (let i = 1; i <= pages; i++) nums.push(i);
    } else {
      nums.push(1);
      if (page > 3) nums.push("...");
      for (
        let i = Math.max(2, page - 1);
        i <= Math.min(pages - 1, page + 1);
        i++
      )
        nums.push(i);
      if (page < pages - 2) nums.push("...");
      nums.push(pages);
    }
    return nums;
  };

  const pageBtnBase =
    "flex min-w-9 h-9 items-center justify-center rounded-lg border px-2.5 font-['DM_Sans',_sans-serif] text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-[0.38]";

  return (
    <div className="mt-8 flex flex-col items-start gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-[13px] font-medium text-slate-500">
        Showing {from}–{to} of {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          className={`${pageBtnBase} border-slate-200 bg-white text-slate-700 hover:enabled:border-blue-700 hover:enabled:bg-blue-50 hover:enabled:text-blue-700`}
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}>
          ‹
        </button>
        {getPageNumbers().map((num, idx) =>
          num === "..." ? (
            <span
              key={`e-${idx}`}
              className="select-none px-1.5 text-sm text-slate-400">
              …
            </span>
          ) : (
            <button
              key={num}
              className={
                num === page
                  ? `${pageBtnBase} border-blue-700 bg-blue-700 text-white`
                  : `${pageBtnBase} border-slate-200 bg-white text-slate-700 hover:enabled:border-blue-700 hover:enabled:bg-blue-50 hover:enabled:text-blue-700`
              }
              onClick={() => onPageChange(num)}>
              {num}
            </button>
          ),
        )}
        <button
          className={`${pageBtnBase} border-slate-200 bg-white text-slate-700 hover:enabled:border-blue-700 hover:enabled:bg-blue-50 hover:enabled:text-blue-700`}
          onClick={() => onPageChange(page + 1)}
          disabled={page === pages}>
          ›
        </button>
      </div>
    </div>
  );
}

// ─── Practice Section ─────────────────────────────────────────────────────────
// `initialPage` comes from the URL (?page=) so a section re-mounted after
// navigating back from a detail page picks up where the user left off,
// instead of always starting over at page 1.
function PracticeSection({ type, icon, title, color, description, initialPage = 1 }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: 20,
    total: 0,
    pages: 0,
  });
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    difficulty: "",
  });

  const loadPage = useCallback(
    async (pageNum) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPractices(type, pageNum);
        setItems(data.data);
        setPagination(data.pagination);
      } catch (err) {
        setError("Failed to load. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [type],
  );

  // Load the page the URL says we were on, once, on mount — not always page 1.
  useEffect(() => {
    loadPage(initialPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePageChange = (pageNum) => {
    loadPage(pageNum);

    // Keep the URL in sync so returning from a detail page (via router.back())
    // lands back on this exact page instead of resetting to page 1.
    const params = new URLSearchParams(searchParams.toString());
    params.set("type", type);
    params.set("page", String(pageNum));
    router.replace(`/self-practice?${params.toString()}`, { scroll: false });

    document
      .getElementById(`section-${type}`)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const filtered = items.filter((item) => {
    const q = filters.search.toLowerCase();
    const matchSearch = !q || item.title?.toLowerCase().includes(q);
    const matchCat = !filters.category || item.category === filters.category;
    const matchDiff =
      !filters.difficulty || item.difficulty === filters.difficulty;
    return matchSearch && matchCat && matchDiff;
  });

  const isFiltering = filters.search || filters.category || filters.difficulty;

  return (
    <section className="mb-16" id={`section-${type}`}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
            style={{ background: color + "18", color }}>
            {icon}
          </span>
          <div>
            <h2
              className="m-0 mb-1 font-['Lora',_serif] text-2xl font-bold"
              style={{ color }}>
              {title}
            </h2>
            <p className="m-0 text-sm text-slate-500">{description}</p>
          </div>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} activeType={type} />
      <ActiveChips
        filters={filters}
        onChange={setFilters}
        total={items.length}
        filtered={filtered.length}
      />

      {error ? (
        <div className="flex flex-col items-center rounded-2xl border border-red-200 bg-red-50 px-6 py-[60px] text-center">
          <span className="mb-3 text-4xl">⚠️</span>
          <p className="mb-4 text-base font-semibold text-red-600">{error}</p>
          <button
            className="rounded-xl border-none bg-blue-700 px-5 py-2.25 font-['DM_Sans',_sans-serif] text-[13px] font-bold text-white transition-colors hover:bg-blue-800"
            onClick={() => loadPage(pagination.page)}>
            Retry
          </button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-40 animate-[shimmer_1.5s_infinite] rounded-2xl border border-slate-200 bg-[linear-gradient(90deg,#F1F5F9_25%,#E2E8F0_50%,#F1F5F9_75%)] bg-[length:200%_100%]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-[60px] text-center">
          <span className="mb-3 text-4xl">🔍</span>
          <p className="mb-1.5 text-base font-bold text-slate-900">
            No results found
          </p>
          <p className="mb-5 text-sm text-slate-400">
            Try adjusting your search or filters.
          </p>
          <button
            className="rounded-xl border-none bg-blue-700 px-5 py-2.25 font-['DM_Sans',_sans-serif] text-[13px] font-bold text-white transition-colors hover:bg-blue-800"
            onClick={() =>
              setFilters({ search: "", category: "", difficulty: "" })
            }>
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
            {filtered.map((item, idx) => (
              <PracticeCard key={item._id || idx} item={item} type={type} />
            ))}
          </div>
          {!isFiltering && (
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </section>
  );
}

// ─── Type Tab Switcher ────────────────────────────────────────────────────────
function TypeTabs({ active, onChange }) {
  const tabBase =
    "rounded-[10px] border-none px-5.5 py-2.25 font-['DM_Sans',_sans-serif] text-sm font-semibold transition-all duration-200 cursor-pointer";
  return (
    <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/20 bg-white/10 p-1.5">
      <button
        className={
          active === "reading"
            ? `${tabBase} bg-blue-700 text-white`
            : `${tabBase} bg-transparent text-slate-400 hover:bg-white/10 hover:text-white`
        }
        onClick={() => onChange("reading")}>
        📖 Reading
      </button>
      <button
        className={
          active === "writing"
            ? `${tabBase} bg-purple-700 text-white`
            : `${tabBase} bg-transparent text-slate-400 hover:bg-white/10 hover:text-white`
        }
        onClick={() => onChange("writing")}>
        ✍️ Writing
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
// Split into an inner component + Suspense wrapper: useSearchParams() opts
// the page out of static prerendering unless it's inside a <Suspense>
// boundary, which Next.js enforces at build time.
function SelfPracticeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read the active tab and page straight from the URL so a fresh mount
  // (e.g. after router.back() from a detail page) restores exactly where
  // the user was, instead of always defaulting to reading / page 1.
  const [activeType, setActiveType] = useState(
    searchParams.get("type") === "writing" ? "writing" : "reading",
  );
  const initialPage = parseInt(searchParams.get("page"), 10) || 1;

  const handleTypeChange = (type) => {
    setActiveType(type);
    // Switching tabs resets to page 1 for that tab.
    const params = new URLSearchParams();
    params.set("type", type);
    params.set("page", "1");
    router.replace(`/self-practice?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-['DM_Sans',_sans-serif]">
      <Navbar />
      <main>
        {/* Hero */}
        <div
          className="relative overflow-hidden bg-[linear-gradient(135deg,#0F172A_0%,#1E3A5F_60%,#1D4ED8_100%)] 
        px-4 pb-11 pt-15 text-center before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_70%_50%,rgba(99,102,241,0.2)_0%,transparent_70%)] before:content-[''] sm:px-6 sm:pb-14 sm:pt-20">
          <div>
            <div className="relative inline-block rounded-full border border-white/20 bg-[rgba(255,255,255,0.12)] px-4 py-1.5 text-xs font-semibold tracking-[2px] text-blue-300 uppercase mb-5">
              IELTS Preparation
            </div>
            <h1 className="relative m-0 mb-4 font-['Lora',_serif] text-[clamp(36px,6vw,64px)] font-bold text-white">
              Self Practice
            </h1>
            <p className="relative mx-auto mb-9 max-w-[540px] text-[clamp(15px,2.5vw,18px)] leading-[1.7] text-slate-400">
              Sharpen your IELTS skills with curated reading passages and
              writing tasks.
              <br />
              Track your progress and build exam confidence.
            </p>
            <div className="relative mb-8 inline-flex items-center gap-5 rounded-2xl border border-white/[0.12] bg-white/[0.08] px-5 py-4 sm:gap-8 sm:px-10 sm:py-5">
              <div className="text-center">
                <span className="block font-['Lora',_serif] text-[26px] font-bold text-white">
                  120+
                </span>
                <span className="text-xs font-medium tracking-wide text-slate-400">
                  Passages
                </span>
              </div>
              <div className="h-10 w-px bg-white/[0.15]" />
              <div className="text-center">
                <span className="block font-['Lora',_serif] text-[26px] font-bold text-white">
                  80+
                </span>
                <span className="text-xs font-medium tracking-wide text-slate-400">
                  Writing Tasks
                </span>
              </div>
              <div className="h-10 w-px bg-white/[0.15]" />
              <div className="text-center">
                <span className="block font-['Lora',_serif] text-[26px] font-bold text-white">
                  Free
                </span>
                <span className="text-xs font-medium tracking-wide text-slate-400">
                  Access
                </span>
              </div>
            </div>
          </div>
          <TypeTabs active={activeType} onChange={handleTypeChange} />
        </div>

        {/* Content */}
        <div className="mx-auto max-w-[1200px] px-4 pb-15 pt-10 sm:px-6 sm:pb-20 sm:pt-15">
          {activeType === "reading" && (
            <PracticeSection
              type="reading"
              icon={<BookIcon />}
              title="Reading"
              color="#1D4ED8"
              description="Academic & General Training passages with comprehension questions"
              initialPage={initialPage}
            />
          )}
          {activeType === "writing" && (
            <PracticeSection
              type="writing"
              icon={<PenIcon />}
              title="Writing"
              color="#7E22CE"
              description="Task 1 & Task 2 prompts with model answers and evaluation criteria"
              initialPage={initialPage}
            />
          )}
        </div>
      </main>
      <Footer />

      {/* Genuinely un-Tailwind-able bits only: the web font import and the
          shimmer keyframes referenced above via animate-[shimmer_1.5s_infinite].
          Both would disappear entirely if @font-face / a "shimmer" keyframe
          were registered in tailwind.config.js instead. */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
      `}</style>
    </div>
  );
}

export default function SelfPractice() {
  return (
    <Suspense fallback={null}>
      <SelfPracticeContent />
    </Suspense>
  );
}