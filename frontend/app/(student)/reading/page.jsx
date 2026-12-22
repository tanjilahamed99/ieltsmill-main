"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  CheckSquare,
  HelpCircle,
  List,
  Type,
  PenTool,
  AlignLeft,
  Grid,
  CheckCircle2,
  FileText,
  Image,
  BookOpen,
  Table,
  GitBranch,
  Users,
  FileCheck,
  Move,
} from "lucide-react";
import { READING_TYPES } from "@/data/readingTopics";

const ICONS = {
  Search,
  CheckSquare,
  CheckCircle2,
  List,
  Type,
  PenTool,
  AlignLeft,
  FileText,
  Image,
  BookOpen,
  Table,
  GitBranch,
  Users,
  FileCheck,
  Move,
  HelpCircle,
};

// Fixed colours for the known categories. Any other category (a new one you add
// in data/readingTopics.js) gets a colour from FALLBACK_STYLES automatically.
const CATEGORY_STYLES = {
  "Gap fill": "bg-purple-50 text-purple-700 border-purple-200",
  Verification: "bg-blue-50 text-blue-700 border-blue-200",
  Selection: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Matching: "bg-amber-50 text-amber-700 border-amber-200",
};

const FALLBACK_STYLES = [
  "bg-rose-50 text-rose-700 border-rose-200",
  "bg-sky-50 text-sky-700 border-sky-200",
  "bg-orange-50 text-orange-700 border-orange-200",
  "bg-teal-50 text-teal-700 border-teal-200",
  "bg-indigo-50 text-indigo-700 border-indigo-200",
  "bg-lime-50 text-lime-700 border-lime-200",
];

// Trim stray spaces so "Matching " and "Matching" count as the same category
const catOf = (type) => (type.category || "Other").trim();

export default function ReadingIndexPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // The category chips come from the question types themselves (in the order they first
  // appear), so a category added to READING_TYPES shows up and filters with no other change.
  const categories = useMemo(() => {
    const seen = [];
    READING_TYPES.forEach((t) => {
      const c = catOf(t);
      if (!seen.includes(c)) seen.push(c);
    });
    return ["All", ...seen];
  }, []);

  const countByCategory = useMemo(() => {
    const counts = { All: READING_TYPES.length };
    READING_TYPES.forEach((t) => {
      const c = catOf(t);
      counts[c] = (counts[c] || 0) + 1;
    });
    return counts;
  }, []);

  const styleFor = (cat) =>
    CATEGORY_STYLES[cat] ||
    FALLBACK_STYLES[Math.max(categories.indexOf(cat) - 1, 0) % FALLBACK_STYLES.length];

  const filteredTypes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return READING_TYPES.filter((type) => {
      const matchSearch =
        !q ||
        type.label.toLowerCase().includes(q) ||
        (type.description || "").toLowerCase().includes(q);

      const matchCategory = activeCategory === "All" || catOf(type) === activeCategory;

      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HEADER */}

      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-6 lg:px-10 py-4">
          <div className="flex items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">R</span>
                </div>

                <h1 className="text-xl font-bold text-slate-900">
                  Reading Practice
                </h1>

                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                  {READING_TYPES.length} TYPES
                </span>
              </div>

              <p className="text-[13px] text-slate-500">
                Practice all IELTS Academic Reading question types.
              </p>
            </div>

            {/* DESKTOP SEARCH */}

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search className="w-4 h-4" />
                </span>

                <input
                  type="text"
                  placeholder="Search question types..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-300 text-slate-900 placeholder:text-slate-400 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORY FILTER */}

        <div className="px-6 lg:px-10 border-t border-slate-100">
          <div className="flex items-center gap-2 py-3 overflow-x-auto">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mr-1 shrink-0">
              Category:
            </span>

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}>
                {cat}
                <span className={`ml-1.5 text-[11px] ${activeCategory === cat ? "text-white/60" : "text-slate-400"}`}>
                  {countByCategory[cat]}
                </span>
              </button>
            ))}

            <div className="flex-1" />

            <span className="text-[13px] text-slate-400 shrink-0">
              {filteredTypes.length} of {READING_TYPES.length}
            </span>
          </div>
        </div>
      </header>

      {/* MOBILE SEARCH */}

      <div className="md:hidden px-4 py-3 bg-white border-b border-slate-200">
        <input
          type="text"
          placeholder="Search question types..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-blue-300"
        />
      </div>

      {/* QUESTION TYPE CARDS */}

      <main className="px-6 lg:px-10 py-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTypes.map((type) => {
            const Icon = ICONS[type.icon] || Search;

            const categoryStyle = styleFor(catOf(type));

            return (
              <button
                key={type.id}
                onClick={() => router.push(`/reading/${type.id}`)}
                className="group flex flex-col text-left bg-white rounded-xl border border-slate-200 p-5 transition-all duration-200 hover:border-slate-300 hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
                <div className="flex items-start justify-between w-full mb-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center border ${categoryStyle}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${categoryStyle}`}>
                    {catOf(type)}
                  </span>
                </div>

                <h3 className="text-[15px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                  {type.label}
                </h3>

                <p className="text-[13px] text-slate-500 leading-relaxed flex-1">
                  {type.description}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-blue-600 group-hover:text-blue-700 transition-colors">
                  <span>Start Practice</span>

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>

        {/* EMPTY STATE */}

        {filteredTypes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-slate-200">
            <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mb-3 text-2xl">
              🔍
            </div>

            <p className="text-slate-900 font-semibold text-base mb-1">
              No question types found
            </p>

            <p className="text-slate-500 text-sm">
              Try adjusting your search or category filter.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
